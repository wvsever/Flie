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
  "seconds": 13.0,
  "detail": "run by the remote factory executor at c0b04d2bca33431c6f4c749c39a62bdf65973fb1"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.5,
  "detail": "run by the remote factory executor at c0b04d2bca33431c6f4c749c39a62bdf65973fb1"
 }
]
```

## lk-03457308-3e95-4256-86b9-7162b3060927

- inputSha256: `1223072f38ad1db4cc7c06152ddc0e857e6024174d14c2bd07b098c7d58d86bc`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-ad623f544f59068205dde56b (context), labour-act-1971/p-3187d811727ce7eb439c21fa (cited), labour-act-1971/p-66070b577cdd04f21eae9bf8 (cited), labour-act-1971/p-c3741880a08baa1469c4a2ee (context), labour-act-1971/p-30572a674f52503287340477 (context), labour-act-1971/p-486dd6ab912ed2a5e57e6811 (cited), labour-act-1971/p-cc64248a0e5facaae025e8a0 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-fdb0b025ce4eb15762f41169 (context), labour-act-1971/p-5159e3ed5a47f964ed97d39d (cited), labour-act-1971/p-267d9e455235e379c9137f5f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-03457308-3e95-4256-86b9-7162b3060927","kind":"exception","title":"Labour Act art. 20bis/1: four-day full-time week with up to 9.5 hours a day on the worker's written request and a written agreement (max 6 months, renewable); not for young workers, whose limit is 8 hours a day (art. 31)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"kan toestaan dat de dagelijkse grens van de arbeidsduur van een voltijdse werknemer op 9 en een half uur wordt gebracht indien hij zijn normale voltijdse prestaties verricht gedurende vier dagen per week."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"De afwijking op de dagelijkse grens van de arbeidsduur bedoeld in het eerste lid kan slechts worden toegepast na het voorafgaandelijke schriftelijke verzoek van de werknemer en na het sluiten van de overeenkomst bedoeld in het vierde lid. Het verzoek heeft betrekking op een periode van maximum zes maanden en is hernieuwbaar."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"Na akkoord van de werkgever bepaalt een overeenkomst tussen werkgever en werknemer de aanvang en het einde van de arbeidsdag, het tijdstip en de duur van de rusttijden en de dagen van regelmatige onderbreking van de arbeid"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"Deze overeenkomst wordt schriftelijk gesloten, ten laatste op het ogenblik waarop de werknemer begint te werken in de arbeidsregeling die op grond van dit artikel wordt ingevoerd."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"Indien de normale voltijdse arbeidsprestaties georganiseerd zijn op een manier waarbij de effectieve wekelijkse arbeidsduur 38 uren te boven gaat met een maximum van 40 uren, kan uitsluitend een collectieve arbeidsovereenkomst"},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-66070b577cdd04f21eae9bf8","quote":"kan geen vrijwillige overuren presteren overeenkomstig artikel 25bis van deze wet op de andere dagen van de week."},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-66070b577cdd04f21eae9bf8","quote":"<Ingevoegd bij W 2022-10-03/06, art. 5, 047; Inwerkingtreding : 20-11-2022>"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-66070b577cdd04f21eae9bf8","quote":"<Ingevoegd bij W 2022-10-03/06, art. 5, 047; Inwerkingtreding : 20-11-2022>"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"De overeenkomst vermeldt eveneens de begin- en einddatum van de periode gedurende dewelke de arbeidsregeling, bedoeld in dit artikel, wordt toegepast"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"toestaan dat voormelde dagelijkse grens gebracht wordt op een aantal uren gelijk aan de effectieve wekelijkse arbeidsduur gedeeld door vier voor de werknemer die zijn normale voltijdse prestaties verricht gedurende vier dagen per week."},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-486dd6ab912ed2a5e57e6811","quote":"Afdeling 2. - Arbeidsduur."},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;\n2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;\n3° de handelsvertegenwoordigers."},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e24","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e25","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar."},{"id":"e26","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"De arbeidsduur voor jeugdige werknemers mag niet meer bedragen dan acht uren per dag en veertig uren per week."},{"id":"e27","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"De Koning kan op eensluidend advies van het paritair orgaan bedoeld in artikel 47, een hogere dagelijkse en wekelijkse grens vaststellen tot een maximum van tien uren per dag en vijftig uren per week bij toepassing van artikel 26."},{"id":"e28","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"<W 1995-03-21/32, art. 7, 012; Inwerkingtreding : 01-05-1995>"}],"actor":{"text":"Full-time employee who asks to work the normal full-time hours over four days a week, and the employer who accepts, within the scope of chapter III, section 2 of the Labour Act (see exceptions; young workers fall under the lower limit of art. 31).","evidenceIds":["e1","e2","e11","e26"]},"action":{"text":"Where the work rules allow it, the daily limit may be raised to 9.5 hours, applied only after the worker's prior written request and a written agreement fixing start and end of the working day, rest breaks and regular days off, and the period's start and end dates.","evidenceIds":["e1","e2","e3","e9"]},"conditions":[{"text":"Written agreement concluded at the latest when the worker starts working in the regime.","evidenceIds":["e4"]},{"text":"Where the effective weekly working time exceeds 38 hours (max 40), only a collective agreement can allow a daily limit equal to weekly hours divided by four.","evidenceIds":["e5","e10"]}],"exceptions":[{"text":"A worker in this four-day regime cannot perform voluntary overtime under art. 25bis on the other days of the week.","evidenceIds":["e6"]},{"text":"Chapter III, sections 1, 2 and 4 to 7 (art. 20bis/1 is in section 2) do not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e11","e12","e13","e14","e15","e16","e17","e18"]},{"text":"Sections 2 and 4 to 7 of chapter III also do not apply to employees designated by the King who hold a managerial post or a position of trust, domestic workers and commercial representatives (art. 3, § 3).","evidenceIds":["e11","e19","e20"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e21","e22","e23"]},{"text":"Young workers (art. 2: minor workers aged 15 or over who are no longer subject to full-time compulsory schooling; the King may make the youth provisions applicable to workers aged 18 to 21) have their own limit in chapter III, section 3: at most eight hours a day and forty hours a week. The King may set a higher daily and weekly limit, up to ten hours a day and fifty hours a week, only where art. 26 applies (art. 31, in this wording since 1 May 1995; see lk-70c8b821-a27d-49c7-8788-86fe44aad10c). The 9.5-hour day of art. 20bis/1, and the longer day that a collective agreement may allow under it, therefore cannot be used for them.","evidenceIds":["e24","e25","e26","e27","e28"]}],"timing":[{"text":"Request covers at most six months and is renewable; agreement signed no later than the start of the regime; provision inserted with effect from 20 November 2022.","evidenceIds":["e2","e4","e7"]}],"quantities":[{"text":"9.5 hours per day; four days per week; maximum six months per request; for young workers at most eight hours a day (art. 31).","evidenceIds":["e1","e2","e26"]}],"limitations":["Research package rq-d10b393bac42c9a3d738159922fdc88e. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","Quotes are exact extracted text of the archived HTML; some were cut.","Document-retention, refusal and protection duties of the same article are in a separate proposition.","For PC 124 construction workers, sector collective agreements and royal decree no. 213 (construction) may set specific working-time, overtime and catch-up-rest rules; those texts are not cited here and must be checked separately. No executable rule; empty collections do not imply absence.","The royal decrees that designate managerial posts and positions of trust, or that extend or limit the exclusions, were not read for this record.","Whether a royal decree sets a higher limit for young workers under art. 31 was not checked."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-20","evidenceIds":["e8"],"note":"Start date that Justel shows for art. 20bis/1, inserted by the Act of 3 October 2022, art. 5; it shows no later amendment of that article."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-1559ffd5-a45e-4195-b03e-a346a35ea557

- inputSha256: `5ab42c1f32e9fff80eff4f6713c43d8fd3f9e62dbed8818a37b7ee2062170ed8`
- dependencyDigests: `{}`
- passages: circular-2018-c-73-withholding-exemption-construction-shift-work/p-4529c306344d95b0fb5d1df8 (context), circular-2018-c-73-withholding-exemption-construction-shift-work/p-e3caac336d74bbadc9ab94ee (cited), circular-2018-c-73-withholding-exemption-construction-shift-work/p-d113a8a680a544027efd127c (context), circular-2020-c-38-withholding-exemption-construction-teams/p-6490e9c4b767e939e1318d64 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-4378bc5f9a5a0216fceb0c33 (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-78e3f990d86dfb99d9e909a6 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-8f331ef9ded151e3365c2e05 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-89d32cf1a1c6ec516fdee619 (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-2a93c42ba04f64b9e369ae16 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-74576ec6720b900045a6828d (context), circular-2020-c-38-withholding-exemption-construction-teams/p-fb683b4f81c4023ebf6ee731 (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-50068e189c17fd06c144ced6 (context), income-tax-code-art-275-5-income-2026/p-4500cac5b5f4a47e21e163d6 (context), income-tax-code-art-275-5-income-2026/p-8e67ee0e9ea68f8ac2f18d59 (cited), income-tax-code-art-275-5-income-2026/p-5df3128b5bbbadbb8420ed5f (context), labour-charges-reduction-act-2022-03-28/p-943f579cb25197a054d3a7a0 (context), labour-charges-reduction-act-2022-03-28/p-8ee59ea2849ecd2a10535bf0 (cited), labour-charges-reduction-act-2022-03-28/p-672fc47719ba69b5ba8196ff (context), labour-charges-reduction-act-2022-03-28/p-2f063f58156e46bcdaf8b45b (cited), labour-charges-reduction-act-2022-03-28/p-5125036e2e6fad014319bce3 (context), agency-agreement-team-work-royal-decree-2024-09-16/p-6fe2a00225364278eca4cabd (context), agency-agreement-team-work-royal-decree-2024-09-16/p-891e7b192044f67c52e647e4 (cited), agency-agreement-team-work-royal-decree-2024-09-16/p-572a05b3e164d7fb6793e897 (cited), agency-agreement-team-work-royal-decree-2024-09-16/p-3058c4c742a1c9db7fdc8eda (cited), agency-agreement-team-work-royal-decree-2024-09-16/p-5d888860d67a6632312d46d2 (context), various-fiscal-provisions-act-2022-12-21/p-2a5a30e9cecc3477a0f0e8d4 (context), various-fiscal-provisions-act-2022-12-21/p-ccf12a835df92647c7290ca6 (cited), various-fiscal-provisions-act-2022-12-21/p-a42c9244ff3dead8efe5a3c6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1559ffd5-a45e-4195-b03e-a346a35ea557","kind":"exception","title":"Recognised temporary work agencies assimilated to the user undertaking for the construction team-work exemption (art. 275/5, § 5, WIB 92), on condition of proof and, from 1 October 2022, the user's agreement","actor":{"text":"Temporary work agency recognised for temporary work that makes temporary workers available to an undertaking within art. 275/5, § 5, first paragraph, WIB 92 (construction team work on site).","evidenceIds":["e1","e2","e3","e5"]},"action":{"text":"Is assimilated to that user undertaking for the exemption from paying over withholding tax on the taxable remuneration of the temporary workers it places there, but only if it can prove that all conditions of art. 275/5 are met and, for remuneration paid or granted from 1 October 2022, only if it has also obtained, in the manner set by the King, the agreement of that undertaking to apply the exemption.","evidenceIds":["e5","e6"]},"conditions":[{"text":"The agency can prove that all conditions of art. 275/5 WIB 92 are met (remuneration paid or granted from 1 April 2022).","evidenceIds":["e5","e7","e8"]},{"text":"For remuneration paid or granted from 1 October 2022, the agency has also obtained the agreement of the undertaking where the temporary workers are employed to apply the exemption, in the manner set by the King (the words on the manner were added by the Act of 21 December 2022, art. 30, 4°).","evidenceIds":["e6","e16"]},{"text":"Manner of that agreement, for remuneration paid or granted from 1 January 2025 (art. 95⁴/2 KB/WIB 92, printed '954/2' in the archived text): agency and user conclude a written agreement, or put clauses in their commercial agreement, on how the exemption is applied and proved. It must at least provide that the agency applies the exemption only for work for which the user, after the work, has drawn up a declaration that the worker actually did team works in immovable property on location and that the user can prove the conditions; how the agency can show the tax administration in writing that the declaration exists and when it was made; the user's cooperation in giving proof; and the user's liability to the agency for the damage if it made such a declaration but does not give the proof. If the administration finds that the agreed procedure is not actually applied, the user's agreement is deemed not obtained.","evidenceIds":["e9","e10","e11","e12","e13","e14"]},{"text":"The agency keeps the agreement and the user's declarations available to the administration (annex IIIter KB/WIB 92, remuneration paid or granted from 1 January 2025).","evidenceIds":["e15","e14"]},{"text":"Per circular 2020/C/38, the user undertaking employs the temporary workers in a team-work system and complies with all other legal conditions.","evidenceIds":["e4"]}],"timing":[{"text":"The proof condition applies to remuneration paid or granted from 1 April 2022 (Act of 28 March 2022, art. 10, 8°, and art. 11), the user's agreement to remuneration paid or granted from 1 October 2022, and the manner set by art. 95⁴/2 KB/WIB 92 to remuneration paid or granted from 1 January 2025.","evidenceIds":["e7","e8","e6","e14"]},{"text":"Historical: for remuneration paid or granted before 1 April 2022 the assimilation had neither condition; circulars 2018/C/73 and 2020/C/38 (guidance) reproduce § 5 in that form.","evidenceIds":["e1","e2","e8"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","FOD Financien circulars 2018/C/73 (11.06.2018) and 2020/C/38 (02.03.2020) are administrative guidance (FisconetPlus), not law; they bind the administration's interpretation only and do not bind courts. The operative rule is article 275/5 WIB 92 (extracted as 'Artikel 2755'): the action and the proof and agreement conditions follow its § 5 as in force for income 2026, and the circulars are cited for the first form of § 5, inserted by article 74 of the law of 26.03.2018 and amended by article 5 of the law of 28.04.2019. Cross-check 2026-12-08: FisconetPlus consolidated versions of art. 275/5 for income 2026 and income 2027 are now archived (income-tax-code-art-275-5-income-2026, income-tax-code-art-275-5-income-2027; see the consolidated-text cross-check below); the 2018 and 2019 amending acts are archived as Justel texts only, not as authentic Belgian Official Gazette images.","For a user company, temporary workers in its teams matter for team composition and proof. From 1 January 2025 the agency must keep the agreement and the user's declarations available to the administration (see conditions); the archived texts do not say who keeps the other records.","Cross-check 2026-12-08: consolidated art. 275/5 WIB 92 is now archived in two FisconetPlus versions (administrative publication, not the authentic Gazette text): income-tax-code-art-275-5-income-2026 (indexed amounts for income 2026; § 5 at p-8e67ee0e9ea68f8ac2f18d59) and income-tax-code-art-275-5-income-2027 (version with the paragraphs in force from 1 January 2027; § 5 at p-42491392f68060728172f5e4). In both, § 5 treats as undertakings where shift work is performed those that owe the withholding tax under art. 270, first paragraph, 1°, withhold it in full, work in one or more teams of at least two persons (students under title VII of the Act of 3 July 1978 and alternating-training learners not counted) doing the same or complementary work in content and extent, carry out works within art. 20, § 2, of VAT royal decree no. 1 that, where art. 30bis of the Act of 27 June 1969 applies, were declared to RSZ, and pay the team members a gross hourly wage, before personal social security contribution, of at least the § 5 amount, which is deemed a shift premium. The exemption is 18 pct. of the total taxable remuneration of the workers concerned, applies only to remuneration of workers doing team works in immovable property on location, and only where those workers spend at least one third of their working time in the month on such work; it cannot be granted where another art. 275/5 exemption is applied to the same remuneration. The hourly amount reads EUR 17.64 (indexed amount) in the income 2026 version and EUR 13.75 (base amount) in the income 2027 version; it is linked to the smoothed health index of September 2017 (103.42) and adjusted each 1 January, and the King may raise it by at most 10 pct. at a time, subject to confirmation by law. The circulars' EUR 13.75 (2018), 13.99 (2019) and 14.19 (2020) and their 18 pct. match this base amount and percentage; the indexed amount for income 2027 is not in the archive. The income 2027 version adds (Programme Act 2026 arts. 24 and 33) that the amount not paid over, which may in no case exceed the withholding tax withheld on the remuneration of the workers concerned, is reduced in proportion to the correction factor of art. 275/0/2. The Act of 21 December 2022 is now archived: various-fiscal-provisions-act-2022-12-21 art. 30, 4° (p-ccf12a835df92647c7290ca6) only requires agencies to obtain the user's agreement 'in the manner set by the King' and does not change the § 5 percentage or amount. Current force not certified.","Cross-check 2026-12-08: circular-2021-c-99-one-third-norm FAQ 10 (guidance, not law; p-160812207d8973a7ffd2f535) treats the recognised agency as an undertaking doing team work in immovable property only for the period in which it places the worker with such an undertaking, and requires the one-third norm to be computed separately for each user undertaking in the month.","History of the wording of § 5 on agencies: the 2020 circular's reproduction of § 5 has neither the proof nor the agreement condition (circular-2020-c-38-withholding-exemption-construction-teams, p-4378bc5f9a5a0216fceb0c33), because both were introduced later, by the Act of 28 March 2022. various-fiscal-provisions-act-2022-12-21 art. 30, 4° (p-ccf12a835df92647c7290ca6), applicable to remuneration from the first day of the month after its publication (p-8a973d72eaf3434e15de1e4b; published on 29 December 2022), only inserts 'op de door de Koning bepaalde wijze' into the agreement words already there, and calls the paragraph 'zesde lid' of § 5. The royal decree of 16 September 2024 sets that manner only for remuneration paid or granted from 1 January 2025; no archived text was found that sets a manner for remuneration paid or granted between 1 October 2022 and 31 December 2024. The consolidated text is an administrative publication (FisconetPlus). Current force not certified.","Cross-check 2026-12-09: the act that introduced the proof and user's-agreement conditions is archived as labour-charges-reduction-act-2022-03-28 (Act of 28 March 2022 lowering charges on labour, archived Justel text). Its art. 10, 8° (p-8ee59ea2849ecd2a10535bf0) replaces § 5, sixth paragraph, so that recognised temporary work agencies placing agency workers with undertakings within § 5, first paragraph, are assimilated to those undertakings for the exemption on those workers' taxable remuneration on condition that they can prove they meet all conditions of the article, and, for agency workers' remuneration paid or granted from 1 October 2022, only if they have obtained the agreement of the undertaking where the agency workers are employed to apply the exemption; art. 11 (p-2f063f58156e46bcdaf8b45b) applies the section to remuneration paid or granted from 1 April 2022. The words 'op de door de Koning bepaalde wijze' were inserted later by various-fiscal-provisions-act-2022-12-21 art. 30, 4°, as stated above. The manner is set by the royal decree of 16 September 2024 (see the line on that decree below). Current force not certified.","Cross-check 2026-12-09: this answers in part the statement above that the 2018 and 2019 amending acts are not archived: both are now archived as Justel texts (consolidated database, text updated by Justel); the authentic Gazette images are still not archived. economic-growth-social-cohesion-act-2018-03-26 (Act of 26 March 2018, published 30 March 2018, p-6b5533515547a569f75a1064) art. 74, 4° (p-2a1735492197e926af86c112) added § 5 to art. 275/5 WIB 92 in its first form: undertakings working in one or more teams of at least two persons doing the same or complementary work in content and extent, for works within art. 20, § 2, of VAT royal decree no. 1; a gross hourly wage of at least EUR 13.75 assimilated to a shift premium, indexed yearly under art. 178, § 4; an exemption of 3 pct. of the total taxable remuneration of all workers concerned, 6 pct. from 1 January 2019 and 18 pct. from 1 January 2020; only for the taxable remuneration of workers doing team works in immovable property on location, determined under art. 31, second paragraph, 1° and 2°, shift premiums included but premiums, holiday pay, end-of-year bonus and arrears excluded; and recognised temporary work agencies assimilated to the user undertakings without further condition. Its art. 75 (p-3e5318dd317914cb8317a67e) applies that chapter to remuneration paid or granted from 1 January 2018. various-tax-provisions-act-2019-04-28 (Act of 28 April 2019, published 6 May 2019, p-2931da5a3843555110e48b38) art. 5, 6° to 11° (p-4fad49bc37918d611a6e22f7, p-0c953f93306c3908c6670e80) leaves students and alternating-training learners out of the team count, adds the indent requiring a gross hourly wage, before personal social security contribution, of at least EUR 13.75, rewrites the second paragraph on the deemed shift premium, links the amount to the smoothed health index of September 2017 (103.42) adjusted each 1 January, and lets the King raise it by at most 10 pct. at a time, the decree lapsing if not confirmed by law within twelve months; its art. 7 (p-95f24975b37324cb2eb091f1, p-7b184f43cf9283808e2336ab) applies art. 5, 5° to 9°, to remuneration paid or granted from 1 January 2018 (and art. 4 and art. 5, 1° to 4°, which concern art. 275/1 and § 2 of art. 275/5, from 1 January 2017; art. 7 gives no earlier date for art. 5, 10° and 11°, the King's power to raise the amount). Neither act contains the RSZ-declaration condition, the agency proof and user's-agreement conditions or the bar on applying another art. 275/5 exemption to the same remuneration, and neither puts a one-third norm of its own in § 5; these appear only in later versions. The 2018 § 5 does set 'de vrijstelling bedoeld in paragraaf 1' at 3 pct., and art. 74, 3° amends § 1, fourth paragraph ('wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die'), the paragraph that holds the one-third norm in the 2022 replacement of § 1 (labour-charges-reduction-act-2022-03-28, p-943f579cb25197a054d3a7a0). The version of § 1 for remuneration from 1 January 2018 (income-tax-code-art-275-5-historical, FisconetPlus administrative publication, p-de48088fafd7c76cc789f292, p-c4950aafd65aada4a1129a34) already holds the norm in its fourth paragraph ('tenminste een derde van hun arbeidstijd in ploegen- of nachtarbeid'). That is consistent with the circulars' reading that the § 1 norm applied to construction team work from 2018. The one-third paragraph of § 5 itself was inserted by art. 50, 4° of the Act of 20 November 2022 (tax-financial-provisions-act-2022-11-20, p-0aa0eaf49c8a3796dbdc04f4), published on 30 November 2022 and in force on 10 December 2022 (Justel header, p-5fc6eecc39d4fc0066e4fe66; the FisconetPlus note gives the same date, income-tax-code-art-275-5-income-2022, p-b6a18067a114c33bf0161af8). The archived Act of 28 March 2022 (art. 10, 7° to 9°) accounts for the other three items. Before 10 December 2022 circular 2021/C/99 applied the norm to § 5 on the basis of circular 2020/C/38 (guidance). The 'wet van 2 mei 2019' that the Act of 28 March 2022 names as the last amendment of art. 275/5 is a different act: various-tax-provisions-act-2019-05-02 (published 15 May 2019, p-d129f24acb3f24d0fe739ce5) art. 16 (p-f03f8dc0b5c26ac55cb7b962) only replaces 'règlement de travail' by 'régime de travail' in the French text of § 2, 2°, and does not touch § 5. Current force not certified.","Cross-check 2026-12-09: the royal decree of 16 September 2024 is archived as agency-agreement-team-work-royal-decree-2024-09-16 (Justel text; published 23 September 2024, p-4a6f1f98a93ea61d9f329ce0). Its art. 2 (p-891e7b192044f67c52e647e4) inserts art. 954/2 KB/WIB 92: a recognised temporary work agency placing agency workers with an undertaking within art. 275/5, § 5, that has them do team works in immovable property on location shows, for the work they do, that it has obtained that undertaking's agreement to apply the exemption. The agency and the user conclude a written agreement, or clauses in their commercial agreement, setting the procedure; it must at least provide that the agency applies the exemption only for work for which the user, after the work, has drawn up a declaration stating unambiguously that the agency worker actually did team works in immovable property on location and confirming that the user can prove the conditions are met; how the agency can show the tax administration in writing that the declaration exists and when it was made; the user's cooperation in providing proof; and the user's liability to the agency for damage where it declared such work but does not prove it. If the administration finds the procedure is not actually applied, the agreement is deemed not obtained. Art. 3 (p-572a05b3e164d7fb6793e897) adds to annex IIIter KB/WIB 92 that an agency keeps the agreement and the declarations available to the administration. Art. 4 (p-3058c4c742a1c9db7fdc8eda) applies arts. 2 and 3 to remuneration paid or granted from 1 January 2025 (art. 1, which amends art. 95² KB/WIB 92, applies from 1 April 2022: its points a) to d) correct the Dutch text only, replacing 'vakantiegeld' by 'dubbel vakantiegeld' in § 3, first paragraph, c), 7° to 7°/3; its point e), p-6fe2a00225364278eca4cabd, is not limited to the Dutch text and makes the exclusions in 7°/4, the return item for § 5, premiums, double holiday pay, the end-of-year bonus and arrears). Flie could at most prepare such a post-work declaration for the user company to review; it must not issue it as proof. Current force not certified.","Cross-check 2026-12-09: the first form of § 5 assimilated agencies without conditions: economic-growth-social-cohesion-act-2018-03-26 art. 74, 4° (p-2a1735492197e926af86c112) assimilated recognised agencies placing agency workers with the undertakings concerned, for the exemption on those workers' taxable remuneration, without a proof or agreement condition; those conditions were added later (labour-charges-reduction-act-2022-03-28, see conditions and timing). Current force not certified.","Register entries: 'Employment, PC 124 and mobility' applies because this is a payroll withholding-tax measure that depends on wages and hours worked on site; the entry 'Invoice withholding and joint liability' concerns withholding on payments to contractors, a different mechanism."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"circular-2018-c-73-withholding-exemption-construction-shift-work","passageId":"p-e3caac336d74bbadc9ab94ee","quote":"De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van die ondernemingen, zijn voor wat betreft de vrijstelling van doorstorting van bedrijfsvoorheffing voor ploegenarbeid op de belastbare bezoldigingen van deze uitzendkrachten gelijkgesteld met die ondernemingen."},{"id":"e2","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-4378bc5f9a5a0216fceb0c33","quote":"De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van ondernemingen bedoeld in het eerste lid, zijn voor wat betreft de vrijstelling van doorstorting van bedrijfsvoorheffing op de belastbare bezoldigingen van deze uitzendkrachten, gelijkgesteld met die ondernemingen."},{"id":"e3","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-89d32cf1a1c6ec516fdee619","quote":"De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van ondernemingen bedoeld in het eerste lid"},{"id":"e4","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-fb683b4f81c4023ebf6ee731","quote":"- deze onderneming stelt de uitzendkrachten tewerk in een systeem van ploegenarbeid en leeft alle andere wettelijke voorwaarden na."},{"id":"e5","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-8e67ee0e9ea68f8ac2f18d59","quote":"zijn voor wat betreft de vrijstelling van doorstorting van bedrijfsvoorheffing op de belastbare bezoldigingen van deze uitzendkrachten, gelijkgesteld met die ondernemingen, op voorwaarde dat zij het bewijs kunnen leveren dat zij aan al de toepassingsvoorwaarden van dit artikel voldoen."},{"id":"e6","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-8e67ee0e9ea68f8ac2f18d59","quote":"wordt voor de belastbare bezoldigingen van uitzendkrachten die vanaf 1 oktober 2022 worden betaald of toegekend bovendien enkel toegestaan op voorwaarde dat zij op de door de Koning bepaalde wijze het akkoord hebben gekregen van de onderneming waarin de uitzendkrachten zijn tewerkgesteld om de in deze paragraaf bedoelde vrijstelling toe te passen."},{"id":"e7","sourceId":"labour-charges-reduction-act-2022-03-28","passageId":"p-8ee59ea2849ecd2a10535bf0","quote":"8° paragraaf 5, zesde lid, wordt vervangen als volgt:\n\"De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van ondernemingen bedoeld in het eerste lid, zijn voor wat betreft de vrijstelling van doorstorting van bedrijfsvoorheffing op de belastbare bezoldigingen van deze uitzendkrachten, gelijkgesteld met die ondernemingen, op voorwaarde dat zij het bewijs kunnen leveren dat zij aan al de toepassingsvoorwaarden van dit artikel voldoen."},{"id":"e8","sourceId":"labour-charges-reduction-act-2022-03-28","passageId":"p-2f063f58156e46bcdaf8b45b","quote":"Art. 11. Deze afdeling is van toepassing op de bezoldigingen die worden betaald of toegekend vanaf 1 april 2022."},{"id":"e9","sourceId":"agency-agreement-team-work-royal-decree-2024-09-16","passageId":"p-891e7b192044f67c52e647e4","quote":"sluiten op schriftelijke wijze een overeenkomst, of nemen bepalingen op in de commerciële overeenkomst die beide partijen met elkaar sluiten"},{"id":"e10","sourceId":"agency-agreement-team-work-royal-decree-2024-09-16","passageId":"p-891e7b192044f67c52e647e4","quote":"enkel kan toepassen voor zover het prestaties betreft waarvoor de in het eerste lid bedoelde onderneming die de uitzendkracht tewerkstelt, na de uitvoering van de prestatie, een verklaring heeft opgemaakt"},{"id":"e11","sourceId":"agency-agreement-team-work-royal-decree-2024-09-16","passageId":"p-891e7b192044f67c52e647e4","quote":"- de wijze wordt vastgelegd waarop de in het eerste lid bedoelde onderneming die erkend is voor uitzendarbeid schriftelijk en ondubbelzinnig aan de fiscale administratie het bestaan en het tijdstip kan aantonen van de in het eerste streepje bedoelde verklaring;\n- er wordt overeengekomen dat de medewerking wordt gegarandeerd"},{"id":"e12","sourceId":"agency-agreement-team-work-royal-decree-2024-09-16","passageId":"p-891e7b192044f67c52e647e4","quote":"- de aansprakelijkheid wordt vastgelegd van de in het eerste lid bedoelde onderneming die de uitzendkracht tewerkstelt ten aanzien van de in het eerste lid bedoelde onderneming die erkend is voor uitzendarbeid voor de schade die wordt geleden"},{"id":"e13","sourceId":"agency-agreement-team-work-royal-decree-2024-09-16","passageId":"p-891e7b192044f67c52e647e4","quote":"niet daadwerkelijk worden toegepast, wordt het in het eerste lid bedoelde akkoord geacht niet te zijn verkregen."},{"id":"e14","sourceId":"agency-agreement-team-work-royal-decree-2024-09-16","passageId":"p-3058c4c742a1c9db7fdc8eda","quote":"De overige artikelen van dit koninklijk besluit zijn van toepassing op de vanaf 1 januari 2025 betaalde of toegekende bezoldigingen."},{"id":"e15","sourceId":"agency-agreement-team-work-royal-decree-2024-09-16","passageId":"p-572a05b3e164d7fb6793e897","quote":"houdt deze de in artikel 954/2, tweede lid, bedoelde overeenkomst evenals de in artikel 954/2, tweede lid, eerste streepje bedoelde verklaringen ter beschikking van de administratie."},{"id":"e16","sourceId":"various-fiscal-provisions-act-2022-12-21","passageId":"p-ccf12a835df92647c7290ca6","quote":"4° in paragraaf 5, zesde lid, worden de woorden \"op voorwaarde dat zij het akkoord hebben gekregen\" vervangen door de woorden \"op voorwaarde dat zij op de door de Koning bepaalde wijze het akkoord hebben gekregen\"."}]}
```

## lk-1fc2838a-c7e0-4a48-b80e-6456fb6c3ce3

- inputSha256: `da795d56a6fbc96a11033d94479043fad0b09999bf8d8d4da0fd9777647ec441`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-a6e78a280b8b4f7b594cffef (context), labour-act-1971/p-56896541c7333c44d793c993 (cited), labour-act-1971/p-30572a674f52503287340477 (context), labour-act-1971/p-63a66554b15e01dd15b1e5db (context), labour-act-1971/p-ba68551f3619e2bbedddbe16 (cited), labour-act-1971/p-f35053acdc31aa97756e2642 (context), labour-act-1971/p-c41018141022578d322ead46 (context), labour-act-1971/p-436105e921b38c5a30d79880 (cited), labour-act-1971/p-c7f7c64dcd1660ca97aed747 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-267d9e455235e379c9137f5f (cited), labour-act-1971/p-d4ab5a3e7943bd6840216d67 (cited), labour-act-1971/p-eb6a6fa9842a591b0eed81f4 (context), labour-act-1971/p-5159e3ed5a47f964ed97d39d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1fc2838a-c7e0-4a48-b80e-6456fb6c3ce3","kind":"obligation","title":"Labour Act art. 16: catch-up rest within six days after Sunday work (full day above four hours, at least half a day otherwise; at least 36 consecutive hours for young workers, art. 33)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-56896541c7333c44d793c993","quote":"De werknemers die zondagsarbeid verrichten met toepassing van de artikelen 12, 13, 14 en 15, hebben recht op inhaalrust in de loop van de zes dagen die op de bewuste zondag volgen."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-56896541c7333c44d793c993","quote":"De rusttijd bedraagt een volle dag, indien de zondagsarbeid langer dan vier uren heeft geduurd en ten minste een halve dag indien hij niet langer dan vier uren heeft geduurd"},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-56896541c7333c44d793c993","quote":"en op die dag mag niet langer dan vijf uur arbeid worden verricht."},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-56896541c7333c44d793c993","quote":"De Koning kan een andere regeling voor inhaalrust voorschrijven. Hij mag evenwel de in het tweede lid bepaalde duur van de inhaalrust niet wijzigen, tenzij om deze vast te stellen op de werkelijke duur van de verrichte zondagsarbeid."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-ba68551f3619e2bbedddbe16","quote":"Inwerkingtreding : 9 april 1971"},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-56896541c7333c44d793c993","quote":"in dit laatste geval moet de inhaalrust worden verleend vóór of na 13 uur"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-436105e921b38c5a30d79880","quote":"Afdeling 1. - Zondagsrust."},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 2. De bepalingen van hoofdstuk III, afdeling 1, die de zondagsrust betreffen, zijn bovendien niet van toepassing op:\n1° het varend personeel tewerkgesteld aan werken van vervoer te water, met uitzondering van de werknemers die verbonden zijn door een arbeidsovereenkomst voor binnenschippers;\n2° de werknemers tewerkgesteld in onderwijsinstellingen."},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar."},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-d4ab5a3e7943bd6840216d67","quote":"Wanneer jeugdige werknemers op zondagen of op bijkomende rustdagen tewerkgesteld worden, mag de inhaalrust niet minder bedragen dan zesendertig opeenvolgende uren."},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-d4ab5a3e7943bd6840216d67","quote":"hebben recht op inhaalrust overeenkomstig het bepaalde respectievelijk in artikel 16 van deze wet wat betreft de zondagsrust"},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-d4ab5a3e7943bd6840216d67","quote":"<W 1995-03-21/32, art. 9, 012; Inwerkingtreding : 01-05-1995>"},{"id":"e24","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3° en 4°, en 26."},{"id":"e25","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Bovendien kan de Koning, binnen de grenzen bepaald door of krachtens afdeling I en de wetgeving op de betaalde feestdagen, toestaan dat arbeid op zon- en feestdag, zo nodig onder door Hem te stellen voorwaarden, wordt verricht in bepaalde bedrijfstakken, bedrijven of beroepen, voor het uitvoeren van bepaalde werken of voor bepaalde categorieën van jeugdige werknemers."}],"actor":{"text":"Employee who performs Sunday work under arts. 12 to 15 of the Labour Act (and the employer granting the rest), within the scope of chapter III, section 1 of the Labour Act (see exceptions).","evidenceIds":["e1","e7"]},"action":{"text":"Is entitled to catch-up rest within the six days following that Sunday.","evidenceIds":["e1"]},"conditions":[{"text":"Sunday work performed under one of the derogations of arts. 12, 13, 14 or 15.","evidenceIds":["e1"]}],"exceptions":[{"text":"The King may prescribe a different catch-up rest arrangement, but may not change the duration except to align it with the actual duration of the Sunday work.","evidenceIds":["e4"]},{"text":"Section 1 of chapter III, which holds art. 16, does not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); crews on water transport, except workers with an employment contract for inland navigation, and workers in educational institutions (art. 3, § 2); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e7","e8","e9","e10","e11","e15","e12","e13","e14"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e16","e17","e18"]},{"text":"Young workers (art. 2: minor workers aged 15 or over who are no longer subject to full-time compulsory schooling; the King may make the youth provisions applicable to workers aged 18 to 21): when they work on a Sunday or on an additional rest day, the catch-up rest is at least thirty-six consecutive hours, whatever the duration of the work (art. 33, § 2, first paragraph, in this wording since 1 May 1995; see lk-9159858f-fae9-474e-9543-e38d9e618a83). For the rest their catch-up rest for Sunday work follows art. 16 (art. 33, § 2, second paragraph). They may work on Sunday only in the cases of art. 12, 3° and 4°, or where the King allows it (art. 32, §§ 1 and 2; see lk-06622683-8fe8-435f-9497-52d3f0bf22d9).","evidenceIds":["e19","e20","e21","e22","e23","e24","e25"]}],"timing":[{"text":"Within the six days following the Sunday concerned.","evidenceIds":["e1"]}],"quantities":[{"text":"A full day of rest if the Sunday work lasted more than four hours; at least half a day if it lasted four hours or less, in which case the half day is granted before or after 13:00 and no more than five hours of work may be performed on that day. For young workers at least thirty-six consecutive hours (art. 33, § 2).","evidenceIds":["e2","e6","e3","e21"]}],"limitations":["Research package rq-d10b393bac42c9a3d738159922fdc88e. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","Quotes are exact extracted text of the archived HTML; some were cut.","Arts. 11 to 15 (Sunday rest and its derogations) are not in this package and were not cited; whether a given Sunday work falls under them must be checked.","For PC 124 construction workers, sector collective agreements and royal decree no. 213 (construction) may set specific working-time, overtime and catch-up-rest rules; those texts are not cited here and must be checked separately. No executable rule; empty collections do not imply absence.","The royal decrees that extend or limit the exclusions of arts. 3 to 3quater were not read for this record.","The same article is also recorded in lk-f8d9a6bc-36a0-4f2e-b843-ada67357febd.","\"Whatever the duration of the work\" is read from art. 33, § 2, which makes no distinction by the length of the Sunday work."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1971-04-09","evidenceIds":["e5"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 16."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e

- inputSha256: `ffa46deced0a048510e4177e34c2e3dec9f8cec4af7d8bab2e874452d195385b`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-22b95f25081e7fc30208f2da (cited), fps-employment-posting-sheet-pc124-en/p-6f195a710def9d1c0ab605dd (cited), fps-employment-posting-sheet-pc124-en/p-3c1444c69cc4a3119acd70e8 (cited), fps-employment-posting-sheet-pc124-fr/p-564f3c452a33c68f9761aa2c (context), fps-employment-posting-sheet-pc124-fr/p-b2d961c6fef18176a4f06daa (cited), fps-employment-posting-sheet-pc124-fr/p-2e11a8c0aefc76448c6aa7ae (context), fps-employment-posting-sheet-pc124-en/p-9a5c92581bc185db0efa7d86 (context), royal-decree-213-1983/p-14076ff1293f4eedae72d238 (context), royal-decree-213-1983/p-20dca576856104e5d0c74265 (cited), royal-decree-213-1983/p-e9fbc1d0454f447ff2b0bcef (context), fps-employment-posting-sheet-pc124-en/p-64807aaa6661ed3ad0e1451c (context), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (context), labour-act-1971/p-fdb0b025ce4eb15762f41169 (context), labour-act-1971/p-5159e3ed5a47f964ed97d39d (cited), labour-act-1971/p-267d9e455235e379c9137f5f (cited), labour-act-1971/p-d4ab5a3e7943bd6840216d67 (context), royal-decree-213-1983/p-260db1982738258eb4f75030 (context), royal-decree-213-1983/p-5ba80df940dd8236e42b830c (cited), royal-decree-213-1983/p-6db6d9cfe8a30502780155aa (context)

```json
{"schemaVersion":"1.1.0","id":"lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e","kind":"obligation","title":"PC 124 (royal decree no. 213, art. 7 § 1): up to 180 extra hours a year in summer or peak periods, max 1h30 a day at normal pay, with compensatory rest or a 20% supplement at the worker's choice; not for young workers (Labour Act, art. 31)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-6f195a710def9d1c0ab605dd","quote":"Art. 7. § 1. In companies, the working time limits laid down by art.19 of the Labour Act of 16/03/1971,"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-6f195a710def9d1c0ab605dd","quote":"may be exceeded by 180 hours per calendar year during the summer period or a period of intense"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-6f195a710def9d1c0ab605dd","quote":"activity, to the extent of up to 1 hour and 30 minutes per day, paid at the normal wage."},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-6f195a710def9d1c0ab605dd","quote":"For each additional hour compensatory rest days may be allocated or a wage supplement of 20% may"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-6f195a710def9d1c0ab605dd","quote":"In the absence of choice referred to in the preceding paragraph before the end of the payment period,"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-6f195a710def9d1c0ab605dd","quote":"following the period in which the limits were exceeded, in proportion to one day of rest per 8 additional"},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-b2d961c6fef18176a4f06daa","quote":"du 16/03/1971 sur le travail peuvent être dépassées à concurrence de 180 heures par année civile"},{"id":"e8","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-22b95f25081e7fc30208f2da","quote":"R.D.213 on working in companies governed by the JBC 124 (R.D. 26/09/1983 – B.O.G. 07/10/1983)"},{"id":"e9","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"Voor de eerste 130 uren van de in het eerste lid bedoelde overschrijding van de grenzen van de arbeidsduur dient de werkgever vooraf het akkoord van de meerderheid van de vakbondsafvaardiging te verkrijgen. Bij ontstentenis van een vakbondsafvaardiging wordt de voorzitter van het paritair"},{"id":"e10","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"Voor de 50 uren die bovenop de eerste 130 uren bedoeld in het vorig lid gepresteerd worden, dienen de bepalingen van paragraaf 2, vierde tot zesde lid, te worden nageleefd."},{"id":"e11","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"Het aantal uren gepresteerd op zaterdag komt in mindering van het aantal uren bepaald in"},{"id":"e12","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-3c1444c69cc4a3119acd70e8","quote":"compensatory rest. The number of hours worked on Saturday shall be deducted of the number of\nhours specified in § 1, 1st paragraph."},{"id":"e13","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"<W 2021-12-12/11, art. 2, 015; Inwerkingtreding : 20-01-2022>"},{"id":"e14","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"<W 2010-04-28/01, art. 113, 012; Inwerkingtreding : 20-05-2010>"},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar."},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"De arbeidsduur voor jeugdige werknemers mag niet meer bedragen dan acht uren per dag en veertig uren per week."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"De Koning kan op eensluidend advies van het paritair orgaan bedoeld in artikel 47, een hogere dagelijkse en wekelijkse grens vaststellen tot een maximum van tien uren per dag en vijftig uren per week bij toepassing van artikel 26."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"<W 1995-03-21/32, art. 7, 012; Inwerkingtreding : 01-05-1995>"},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3° en 4°, en 26."},{"id":"e21","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"kunnen de grenzen van de arbeidsduur, vastgesteld bij artikel 19 van de arbeidswet van 16 maart 1971, overschreden worden"},{"id":"e22","sourceId":"royal-decree-213-1983","passageId":"p-5ba80df940dd8236e42b830c","quote":"Dit besluit is van toepassing op de werkgevers die onder het paritair comité voor het bouwbedrijf ressorteren en op de werklieden door hen tewerkgesteld."}],"actor":{"text":"PC 124 companies and the manual workers they employ (royal decree no. 213 of 26 September 1983, art. 1; for young workers, see the exception).","evidenceIds":["e1","e8","e22"]},"action":{"text":"May exceed the Labour Act article 19 limits by up to 180 hours per calendar year during summer or a period of intense activity, at most 1 hour 30 minutes per day, paid at the normal wage.","evidenceIds":["e1","e2","e3","e7"]},"conditions":[{"text":"For each extra hour the worker chooses, before the end of the pay period, compensatory rest days or a 20% wage supplement; without a choice, rest days are granted.","evidenceIds":["e4","e5"]},{"text":"Not shown on the posting sheet, but in the archived consolidated text of royal decree no. 213, art. 7 § 1 (legislation): for the first 130 hours the employer must first obtain the agreement of the majority of the union delegation (without a union delegation, the chairman of the joint committee is informed); for the 50 hours above the first 130, the rules of § 2, fourth to sixth paragraphs (union-delegation agreement or accession protocol, as for Saturday work) must be followed.","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"Young workers (art. 2 of the Labour Act: minor workers aged 15 or over who are no longer subject to full-time compulsory schooling; the King may make the youth provisions applicable to workers aged 18 to 21) have their own limit in chapter III, section 3, of the Labour Act: at most eight hours a day and forty hours a week. The King may set a higher daily and weekly limit, up to ten hours a day and fifty hours a week, only where art. 26 applies (art. 31, in this wording since 1 May 1995; see lk-70c8b821-a27d-49c7-8788-86fe44aad10c), and they may do overtime only in the cases of art. 26 (art. 32, § 1). Art. 7, § 1, lets only the limits of art. 19 be exceeded, so the extra hours cannot be used for them.","evidenceIds":["e15","e16","e17","e18","e19","e20","e21"]}],"timing":[{"text":"Rest days are agreed within twelve months after the period in which the limits were exceeded, one day per 8 extra hours; the extra hours are then paid when the rest is taken.","evidenceIds":["e6"]},{"text":"The current wording of art. 7 § 1 (the 'up to 1 hour 30 minutes a day' proportion and the twelve-month window for rest days) results from the Act of 12 December 2021, in force 20 January 2022, according to the Justel footnote; the 180 hours and the 130 + 50 hour procedure come from the Act of 28 April 2010, in force 20 May 2010.","evidenceIds":["e13","e14"]}],"quantities":[{"text":"180 h/year; 1 h 30 min/day; 20%; 1 rest day per 8 hours. For young workers at most 8 hours a day and 40 hours a week (Labour Act, art. 31).","evidenceIds":["e2","e3","e4","e6","e17"]},{"text":"The 180 hours are a shared quota: hours worked on Saturday under art. 7 § 2 (up to 96 hours per calendar year per worker, a separate derogation) are deducted from the 180 hours of § 1, first paragraph, so the hours still available under § 1 are 180 minus the Saturday hours already worked in that calendar year.","evidenceIds":["e11","e12"]}],"limitations":["Research package rq-0853f8fa53cce28e580ed95798aeb8c8 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-22b95f25081e7fc30208f2da, p-b2d961c6fef18176a4f06daa.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Royal decree no. 213 (amended by Acts of 28 April 2010, 23 April 2015 and 12 December 2021) is legislation; this is the sheet's summary. Read the decree itself. FR p-b2d961c6fef18176a4f06daa (RD 213 art. 7 § 1) and EN header passage p-22b95f25081e7fc30208f2da are context outside the packages.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","The posting sheet (EN and FR) leaves out the prior union-delegation agreement for the first 130 hours and the procedure for the further 50 hours; both are taken from the archived Justel text of royal decree no. 213, art. 7 § 1, fifth and sixth paragraphs. The version date of that consolidated text was not checked.","The in-force dates of the current § 1 wording are those of the Justel footnotes. The 20 May 2010 date is the footnote of the inserted 180-hour and 130 + 50-hour text in the same passage.","That art. 7, § 1, does not raise the limit of young workers is read from its words, which name only art. 19 of the Labour Act; the decree does not mention young workers. Whether a royal decree sets a higher limit for young workers under art. 31 was not checked."]}
```

## lk-2375598e-871e-4bff-9d72-627d3a613591

- inputSha256: `6ce1f670459ac43973d566e3cef7a7e852cbcd4a9b9842cafeb16f2b0ea52653`
- dependencyDigests: `{}`
- passages: fod-withholding-summary/p-7d275ac1bae4cd3b1dfdf15d (context), fod-withholding-summary/p-bb3016ab7e89cad74bd79a03 (cited), fod-withholding-summary/p-2fbf3cbd2e44a7e37db5de97 (cited), fod-withholding-summary/p-39168b501d50d68e112c51c8 (cited), fod-withholding-summary/p-59fec9d82d85eaa7892ee225 (context), fod-withholding-summary/p-b369cdfc92fec052536787f2 (cited), fod-withholding-summary/p-e68feaa3cde47573efd4cb06 (context), recovery-code-art-58/p-82386ce7af8b966824855dbc (context), recovery-code-art-58/p-54dfe4105857b24085801843 (cited), recovery-code-art-55/p-09cd636441a49a7fcd17daae (context), recovery-code-art-55/p-0092b24d6492a5a0f04cfbbd (cited), recovery-code-art-55/p-0efd8e5d3aecc5d521db4e14 (cited), recovery-code-art-55/p-bb3b7b39b51fa15c5cb201df (context), recovery-code-art-55/p-2bba2ae34f1f7d38f95a79c2 (cited), recovery-code-art-55/p-ca666b97bb201a4a20e8cb9b (cited), recovery-code-art-53/p-d6e0acba46cb3ad2b05c47d9 (context), recovery-code-art-53/p-8bce7cf4f3abf43d13f95723 (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-2375598e-871e-4bff-9d72-627d3a613591","kind":"obligation","title":"Tax withholding (FOD Financiën): principals and contractors in construction (incl. ready-mix concrete), security and meat sectors check tax debts of contractors and withhold and pay a percentage of the invoice","actor":{"text":"Principals, contractors and subcontractors who carry out or have carried out activities in construction (including delivery of ready-mix concrete), security/surveillance services or the meat sector.","evidenceIds":["e1","e2"]},"action":{"text":"Per the FOD Financiën page (guidance): check whether their contractors or subcontractors have tax and non-tax debts (via checkinhoudingsplicht.be) and, if so, withhold a percentage of the invoice amount and pay it to FOD Financiën. The statute (art. 55 WMGI) imposes the withholding where the co-contractor has debts at the moment of payment, limits it where applicable to the amount of those debts (§ 3), and makes the FOD Financiën public database evidential for arts. 54 and 55; it does not itself state a separate duty to check. The page notes that a separate social security withholding obligation also exists.","evidenceIds":["e3","e4","e5","e6","e7","e9","e10","e15"]},"conditions":[{"text":"The contractor or subcontractor has tax or non-tax debts at the moment of payment (art. 55, § 1, WMGI; the page does not state the moment). Sums covered by a correctly observed payment plan, and debts under suspension during a judicial reorganisation, do not count as debts (art. 53, second paragraph, WMGI).","evidenceIds":["e4","e9","e16"]}],"exceptions":[{"text":"Per the FOD Financiën page (guidance): certain agriculture, horticulture and forestry activities are excluded from the construction scope. The page gives no legal basis here; the scope of the works is set by art. 53, first paragraph, 1°, WMGI (see limitations).","evidenceIds":["e1"]},{"text":"Arts. 54 and 55 WMGI do not apply to a natural-person principal in so far as he has the works of art. 53, first paragraph, 1°, carried out for purely private purposes (art. 58 WMGI).","evidenceIds":["e8"]}],"quantities":[{"text":"Law (art. 55, §§ 1 to 3, WMGI): 15 percent of the amount owed, excluding VAT, limited where applicable to the amount of the contractor's or subcontractor's debts at the moment of payment (§ 3), whatever the invoice amount. Where the invoice presented is equal to or above EUR 7,143, § 5 has the payer who finds through the FOD Financiën database that he must withhold invite the co-contractor to produce a certificate showing the amount of the debt; if the co-contractor confirms that the debts are higher than the withholding, or does not produce the certificate within one month of the request, the payer must withhold and pay the 15 percent (see lk-a720aeae-8271-4660-a27d-9f77632bcf5e). The page itself speaks only of 'een bepaald percentage van het factuurbedrag'.","evidenceIds":["e11","e12","e15","e13","e4","e14"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","FOD Financiën web page: administrative guidance, not law. The underlying law is arts. 53 to 55 of the Recovery Code (WMGI) of 13 April 2019, art. 393 of the Income Tax Code 1992 and the royal decree of 27 December 2007; read those texts, archived as recovery-code-art-53 to recovery-code-art-55, income-tax-code-art-393 (version 'inkomsten 2027') and royal-decree-2007-12-27.","The page does not state the rate; the 15% rate is in recovery-code-art-55 § 1 and § 2 (p-0092b24d6492a5a0f04cfbbd, p-0efd8e5d3aecc5d521db4e14), with the limit to the debts in § 3 (p-ca666b97bb201a4a20e8cb9b). A separate social security withholding exists (RSZ, RSVZ); the footnote cites art. 55 WMGI and former art. 403 WIB 92.","Cross-check 2026-12-08: the social 35 percent withholding is in social-security-act-1969 art. 30bis § 4 (p-07a31f6a647d23be01194a45). The sectors on the page match recovery-code-art-53 (works under art. 20 § 2 of VAT royal decree no. 1 and ready-mix concrete, p-8e32324d6420a081a27645cc) and royal-decree-2007-12-27 arts. 1 and 2 (security and meat sectors, p-e66fe06fdaeab2b70c6c0a6d, p-01d0268de2b5560e05ca3ee9). Current force not certified.","Cross-check 2026-12-08: check-inhoudingsplicht-service (p-da377294603a9bb0e83d0da3, p-cdd7d06a747d6d00ebdd8a10), the FOD Financiën and RSZ check-service page (not law, undated), gives the same three areas (works in immovable property, guarding and surveillance services, certain meat-sector activities) and says the tax withholding covers non-fiscal debts whose collection is entrusted by law to FOD Financiën.","Cross-check 2026-12-08: dlpa-withholding-self-employed-2026-10-01 (private-sector commentary, not law and not an official RSVZ, RSZ or FOD Financiën position; it carries less weight than their guidance and none against the law text; p-a1c29d4f3fec3af9eb3cc400, p-234261845802ecc2b5a7d0f5) confirms that the RSVZ withholding comes on top of the existing tax and RSZ withholding, that an enterprise designated for both RSZ and tax debts is not also designated for RSVZ debts, and that total withholding across all regimes never exceeds 50% of the invoice excluding VAT; its table of combined percentages is an image not in the archived text, so it gives no tax percentage. securex-withholding-construction-cleaning-faq covers only the RSVZ part. Neither settles a point of the tax regime; the tax rate remains as in recovery-code-art-55.","LR5 improvement 2026-12-10: Art. 58 WMGI exclusion of a natural-person principal acting for purely private purposes added as an exception; the checking step labelled as the page's practical instruction and the condition tied to the moment of payment (art. 55, §§ 1 and 5, WMGI).","LR5 improvement 2026-12-10 (round 26): the 15% rate of art. 55, §§ 1 and 2, WMGI (e11, e12) and the EUR 7,143 certificate route of § 5 (e13) moved from the limitations into a quantity; the agriculture, horticulture and forestry exclusion labelled as the page's statement."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"fod-withholding-summary","passageId":"p-bb3016ab7e89cad74bd79a03","quote":"in de bouwsector, met inbegrip van de levering van stortklaar beton1"},{"id":"e2","sourceId":"fod-withholding-summary","passageId":"p-bb3016ab7e89cad74bd79a03","quote":"in de sector van de bewakings- en/of toezichtsdiensten2,"},{"id":"e3","sourceId":"fod-withholding-summary","passageId":"p-2fbf3cbd2e44a7e37db5de97","quote":"Die opdrachtgevers, aannemers en onderaannemers moeten nagaan of hun aannemers of onderaannemers fiscale en niet-fiscale schulden hebben."},{"id":"e4","sourceId":"fod-withholding-summary","passageId":"p-2fbf3cbd2e44a7e37db5de97","quote":"Als dat het geval is, moeten zij een bepaald percentage van het factuurbedrag inhouden en doorstorten aan de FOD Financiën4."},{"id":"e5","sourceId":"fod-withholding-summary","passageId":"p-2fbf3cbd2e44a7e37db5de97","quote":"Opgelet: ook voor de Sociale Zekerheid bestaat er een inhoudingsplicht."},{"id":"e6","sourceId":"fod-withholding-summary","passageId":"p-39168b501d50d68e112c51c8","quote":"Ga na of de aannemer of de onderaannemer fiscale of niet-fiscale (of sociale) schulden heeft via checkinhoudingsplicht.be(externe link)."},{"id":"e7","sourceId":"fod-withholding-summary","passageId":"p-b369cdfc92fec052536787f2","quote":"4 Artikel 55 WMGI en/of het artikel 403 WIB 92, oud."},{"id":"e8","sourceId":"recovery-code-art-58","passageId":"p-54dfe4105857b24085801843","quote":"De artikelen 54 en 55 zijn niet van toepassing op de opdrachtgever-natuurlijke persoon in de mate dat hij voor louter privédoeleinden"},{"id":"e9","sourceId":"recovery-code-art-55","passageId":"p-0092b24d6492a5a0f04cfbbd","quote":"een aannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft"},{"id":"e10","sourceId":"recovery-code-art-55","passageId":"p-2bba2ae34f1f7d38f95a79c2","quote":"een gegevensbank ter beschikking van het publiek die bewijskracht heeft voor de toepassing van de artikelen 54 en 55"},{"id":"e11","sourceId":"recovery-code-art-55","passageId":"p-0092b24d6492a5a0f04cfbbd","quote":"is verplicht bij die betaling 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde"},{"id":"e12","sourceId":"recovery-code-art-55","passageId":"p-0efd8e5d3aecc5d521db4e14","quote":"is verplicht bij die betaling 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde"},{"id":"e13","sourceId":"recovery-code-art-55","passageId":"p-2bba2ae34f1f7d38f95a79c2","quote":"wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7.143 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft"},{"id":"e14","sourceId":"recovery-code-art-55","passageId":"p-2bba2ae34f1f7d38f95a79c2","quote":"Indien zijn medecontractant bevestigt dat de fiscale en niet-fiscale schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het attest niet binnen de maand na de aanvraag overlegt, is de opdrachtgever of de aannemer ertoe gehouden 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde, in te houden en te storten."},{"id":"e15","sourceId":"recovery-code-art-55","passageId":"p-ca666b97bb201a4a20e8cb9b","quote":"§ 3. De in dit artikel bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling."},{"id":"e16","sourceId":"recovery-code-art-53","passageId":"p-8bce7cf4f3abf43d13f95723","quote":"De sommen waarvoor een correct nageleefd afbetalingsplan bestaat en de schulden in de opschorting tijdens de periode van opschorting die wordt bedoeld in het Wetboek van economisch recht, boek XX, titel V, met betrekking tot de gerechtelijke reorganisatie, worden niet beschouwd als schulden in de zin van de artikelen 54 tot 59."}]}
```

## lk-2faf3176-51fd-49de-aea1-860f1411fcf1

- inputSha256: `70390c60a6cb3fd77e01fd7bd0763cc35a1b2010b53dee1776c4cda79c6c17f0`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-9a274f2adab4901f1697823c (context), employment-contracts-act-1978/p-5790a50c273391848dfa73b1 (cited), employment-contracts-act-1978/p-2c0fc8ccebccaa5327cf0782 (cited), employment-contracts-act-1978/p-feb3ba863fa5dda3151d40d2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2faf3176-51fd-49de-aea1-860f1411fcf1","kind":"obligation","title":"Adoption leave: six weeks plus additional weeks phased in to 2027, written notice one month ahead, protection against dismissal","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"recht op een adoptieverlof gedurende een aaneengesloten periode van maximum zes weken"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"met vijf weken vanaf 1 januari 2027."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"moet dit verlof een aanvang nemen binnen twee maanden volgend op de inschrijving van het kind"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"dient zijn werkgever ten minste ��n maand v��r de opname van het verlof hiervan schriftelijk op de hoogte te brengen."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-2c0fc8ccebccaa5327cf0782","quote":"gedurende een periode die ingaat twee maanden v��r de opname van dit verlof en eindigt ��n maand na het einde ervan"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-2c0fc8ccebccaa5327cf0782","quote":"wordt deze niet-hernieuwing geacht verband te houden met de opname van het adoptieverlof."},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"De maximumduur van het adoptieverlof wordt verdubbeld wanneer het kind getroffen is door een lichamelijke of geestelijke ongeschiktheid van ten minste 66 pct"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"De maximumduur van het adoptieverlof wordt met twee weken per adoptieouder verlengd bij de gelijktijdige adoptie van meerdere minderjarige kinderen."},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-2c0fc8ccebccaa5327cf0782","quote":"zal de werkgever aan de werknemer een forfaitaire vergoeding betalen die gelijk is aan het brutoloon voor drie maanden."},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"Tijdens het adoptieverlof geniet de werknemer een uitkering, waarvan het bedrag wordt bepaald door de Koning, en die de werknemer wordt uitbetaald in het raam van de verzekering voor geneeskundige verzorging en uitkeringen."},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"Niettemin, in geval van een interlandelijke adoptie, kan het adoptieverlof al een aanvang nemen vanaf de dag na de goedkeuring van de beslissing door de bevoegde centrale autoriteit van de gemeenschap om het kind aan de adoptant toe te vertrouwen"},{"id":"e12","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"teneinde het kind op te halen in de Staat van herkomst met het oog op zijn daadwerkelijke onthaal in het gezin."},{"id":"e13","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"Het adoptieverlof van zes weken per adoptieouder wordt als volgt opgetrokken voor de adoptieouder of voor beide adoptieouders samen :\n1� met ��n week vanaf 1 januari 2019;\n2� met twee weken vanaf 1 januari 2021;\n3� met drie weken vanaf 1 januari 2023;\n4� met vier weken vanaf 1 januari 2025;\n5� met vijf weken vanaf 1 januari 2027."},{"id":"e14","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"Het tweede lid is enkel van toepassing op aanvragen gebeurd overeenkomstig paragraaf 3 vanaf de inwerkingtreding van de betrokken optrekking en voor zover het adoptieverlof ten vroegste aanvangt vanaf diezelfde datum van inwerkingtreding."},{"id":"e15","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"De Koning kan een vroegere datum van inwerkingtreding vastleggen voor het recht op de bijkomende weken"},{"id":"e16","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"Deze termijn kan in overeenstemming tussen de werkgever en de werknemer worden ingekort."},{"id":"e17","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"De Koning kan evenwel bepalen dat de werknemer voor een gedeelte van het adoptieverlof zijn recht op loon blijft behouden ten laste van de werkgever."},{"id":"e18","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"Indien de werknemer ervoor kiest om niet het toegestane maximum aantal weken adoptieverlof op te nemen, dient het verlof ten minste een week of een veelvoud van een week te bedragen."},{"id":"e19","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"De kennisgeving gebeurt door middel van een aangetekend schrijven of door overhandiging van een geschrift, waarvan het duplicaat voor ontvangst wordt ondertekend door de werkgever. De kennisgeving dient de begin- en einddatum van het adoptieverlof te vermelden."},{"id":"e20","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"dient uiterlijk op het ogenblik waarop het adoptieverlof ingaat, aan de werkgever de documenten te verstrekken ter staving van de gebeurtenis die het recht op adoptieverlof doet ontstaan."},{"id":"e21","sourceId":"employment-contracts-act-1978","passageId":"p-2c0fc8ccebccaa5327cf0782","quote":"moet de werkgever aan de werknemer een forfaitaire vergoeding betalen gelijk aan het [6 brutoloon voor zes maanden]6"},{"id":"e22","sourceId":"employment-contracts-act-1978","passageId":"p-2c0fc8ccebccaa5327cf0782","quote":"De werkgever dient te bewijzen dat de niet-hernieuwing van de betrokken arbeidsovereenkomst vreemd is aan de opname van het adoptieverlof."}],"actor":{"text":"Employee welcoming a minor child through adoption.","evidenceIds":["e1"]},"action":{"text":"May take continuous adoption leave, notifying the employer in writing at least one month ahead (employer and employee may agree on a shorter period) with start and end dates. During the leave the worker receives a health-insurance benefit, except for any part for which the King keeps the right to wages at the employer's expense (art. 30ter, § 2; see the exception and the limitations). The employer may not dismiss for reasons linked to the leave.","evidenceIds":["e1","e4","e5","e10","e16","e17","e19"]},"conditions":[{"text":"The notice is given by registered letter or by handing over a document whose duplicate the employer signs for receipt; at the latest when the leave starts, the worker gives the employer the documents proving the event that gives the right to the leave (art. 30ter, § 3).","evidenceIds":["e19","e20"]}],"exceptions":[{"text":"Non-renewal of a fixed-term or agency contract after notice is presumed linked to the leave; unless the employer proves that it is unrelated, the employer pays a lump sum of three months' gross pay.","evidenceIds":["e6","e9","e22"]},{"text":"The benefit does not necessarily cover the whole leave: the King may decide that the worker keeps the right to wages for part of the leave at the employer's expense (art. 30ter, § 2, second paragraph).","evidenceIds":["e17"]}],"timing":[{"text":"Start within two months after the child's registration in the population or aliens register as part of the employee's family; protection from two months before until one month after the leave.","evidenceIds":["e3","e5"]},{"text":"Intercountry adoption: the leave may already start from the day after the competent central authority of the community approves the decision to entrust the child to the adopter, in order to collect the child in the State of origin.","evidenceIds":["e11","e12"]}],"quantities":[{"text":"Six weeks per adoptive parent, plus extra weeks for the adoptive parent or for both together (shared between them): one from 1 January 2019, two from 1 January 2021, three from 1 January 2023, four from 1 January 2025 and five from 1 January 2027; the maximum is doubled for a disabled child; +2 weeks per adoptive parent for the simultaneous adoption of several minor children.","evidenceIds":["e1","e2","e7","e8","e13"]},{"text":"Each increase applies only to requests made from its start date and only to leave that starts on or after that date; the fifth extra week therefore needs both a request and a start on or after 1 January 2027. The King may set an earlier start date for the second to fifth extra week.","evidenceIds":["e14","e15","e13"]},{"text":"A worker who does not take the maximum number of weeks takes at least one week or a multiple of a week.","evidenceIds":["e18"]},{"text":"Dismissal during the protected period without a reason unrelated to the leave: a lump sum of six months' gross pay (art. 30ter, § 4).","evidenceIds":["e21"]}],"limitations":["Research package rq-5a14abf0831c6c1f48774f3c820fd756; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","Wages paid by the employer during the leave: reported by secondary sources, not verified in the archive: the FOD WASO page on adoption leave (read on its website on 24 December 2026) states that the worker keeps the normal wage at the employer's expense during the first three calendar days and that a health-insurance benefit is paid for the rest; it lists a royal decree of 21 September 2004 on that wage. That royal decree is not archived and was not read. An employer must therefore check this duty before treating the whole leave as paid by health insurance.","No executable rule; empty collections do not imply absence.","The doubling also applies on the medico-social scale criteria (at least 4 points in pillar 1 or 9 points in all three pillars), not only at 66% incapacity.","Whether a royal decree set an earlier start date for one of the extra weeks was not checked."]}
```

## lk-3494d022-062a-4e4d-89a4-df65c02cabec

- inputSha256: `4dcb543de7e2ac88018ab249c68a1b8c446953e11391d1fe7aa80505432508ba`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-fc1c4325b62d3bf7b7bdc380 (context), labour-act-1971/p-a6e78a280b8b4f7b594cffef (cited), labour-act-1971/p-56896541c7333c44d793c993 (context), labour-act-1971/p-63a66554b15e01dd15b1e5db (context), labour-act-1971/p-ba68551f3619e2bbedddbe16 (cited), labour-act-1971/p-f35053acdc31aa97756e2642 (context), labour-act-1971/p-c41018141022578d322ead46 (context), labour-act-1971/p-436105e921b38c5a30d79880 (cited), labour-act-1971/p-c7f7c64dcd1660ca97aed747 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-5159e3ed5a47f964ed97d39d (context), labour-act-1971/p-267d9e455235e379c9137f5f (cited), labour-act-1971/p-d4ab5a3e7943bd6840216d67 (context), labour-act-1971/p-cb2041321b97f068b281ac6e (cited), labour-act-1971/p-a78e32927b256e29166ba5f4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3494d022-062a-4e4d-89a4-df65c02cabec","kind":"exception","title":"Labour Act art. 15: the King may allow Sunday work twelve times a year, at most four consecutive weeks, in seasonal undertakings and in open-air undertakings hampered by bad weather; narrower for young workers (art. 32)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-a6e78a280b8b4f7b594cffef","quote":"Art. 15. De Koning kan toestaan dat de werknemers twaalf maal per jaar 's zondags tewerkgesteld worden, zonder dat evenwel meer dan vier opeenvolgende weken van dit recht mag gebruik worden gemaakt :"},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-a6e78a280b8b4f7b594cffef","quote":"in bedrijven die gedurende slechts een gedeelte van het jaar werken of waarin gedurende zekere seizoenen van het jaar intenser wordt gewerkt;"},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-a6e78a280b8b4f7b594cffef","quote":"in bedrijven die in openlucht worden uitgeoefend en waarin de arbeid kan worden belemmerd door ongunstig weder."},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-ba68551f3619e2bbedddbe16","quote":"Inwerkingtreding : 9 april 1971"},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-436105e921b38c5a30d79880","quote":"Afdeling 1. - Zondagsrust."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 2. De bepalingen van hoofdstuk III, afdeling 1, die de zondagsrust betreffen, zijn bovendien niet van toepassing op:\n1° het varend personeel tewerkgesteld aan werken van vervoer te water, met uitzondering van de werknemers die verbonden zijn door een arbeidsovereenkomst voor binnenschippers;\n2° de werknemers tewerkgesteld in onderwijsinstellingen."},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3° en 4°, en 26."},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-cb2041321b97f068b281ac6e","quote":"3° arbeid verricht om het hoofd te bieden aan een voorgekomen of dreigend ongeval;\n4° dringende arbeid aan machines of materieel en arbeid die door een onvoorziene noodzakelijkheid wordt vereist;"},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"De werkgever die arbeid met toepassing van deze paragraaf doet verrichten, brengt dit binnen drie dagen schriftelijk ter kennis van de door de Koning aangewezen ambtenaar."},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Bovendien kan de Koning, binnen de grenzen bepaald door of krachtens afdeling I en de wetgeving op de betaalde feestdagen, toestaan dat arbeid op zon- en feestdag, zo nodig onder door Hem te stellen voorwaarden, wordt verricht in bepaalde bedrijfstakken, bedrijven of beroepen, voor het uitvoeren van bepaalde werken of voor bepaalde categorieën van jeugdige werknemers."},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"In geen geval mogen jeugdige werknemers meer dan één zondag op twee arbeid verrichten, behalve met voorafgaande toelating van de in § 1, tweede lid, bedoelde ambtenaar."},{"id":"e24","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"<W 1995-03-21/32, art. 8, 012; Inwerkingtreding : 01-05-1995>"}],"actor":{"text":"The King (by royal decree); the permission then covers employers in the undertakings named, within the scope of chapter III, section 1 of the Labour Act (see exceptions).","evidenceIds":["e1","e5"]},"action":{"text":"May allow employees to be employed on Sunday, as an exception to the art. 11 Sunday-work prohibition.","evidenceIds":["e1"]},"conditions":[{"text":"Only in undertakings that work only part of the year or work more intensely in certain seasons (1°), or undertakings carried on in the open air where work can be hampered by bad weather (2°).","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"Section 1 of chapter III, which holds art. 15, does not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); crews on water transport, except workers with an employment contract for inland navigation, and workers in educational institutions (art. 3, § 2); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e5","e6","e7","e8","e9","e13","e10","e11","e12"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e14","e15","e16"]},{"text":"Young workers (art. 2: minor workers aged 15 or over who are no longer subject to full-time compulsory schooling; the King may make the youth provisions applicable to workers aged 18 to 21) may work on Sunday only in the cases of art. 12, 3° (work to deal with an accident that happened or threatens) and 4° (urgent work on machines or equipment and work required by an unforeseen necessity), with written notice within three days to the official designated by the King (art. 32, § 1, in this wording since 1 May 1995), or where the King allows it (§ 2). They may in no case work more than one Sunday in two, except with that official's prior authorisation (§ 3; see lk-06622683-8fe8-435f-9497-52d3f0bf22d9). A permission under art. 15 therefore covers them only if the King allows the Sunday work for them.","evidenceIds":["e17","e18","e19","e20","e21","e22","e23","e24"]}],"timing":[{"text":"The right may not be used for more than four consecutive weeks.","evidenceIds":["e1"]}],"quantities":[{"text":"Twelve times (Sundays) per year.","evidenceIds":["e1"]}],"limitations":["Reading of the Labour Act of 16 March 1971 (numac 1971031602), Justel consolidated text updated to 1 June 2026; the consolidation, which includes the two Acts of 18 May 2026 that amend the Act (2026-05-18/09 on arts. 25bis and 26bis; 2026-05-18/10 on the night-work section), shows no amendment note at art. 15.","Art. 15 does not itself permit Sunday work: it needs a royal decree. No royal decree under art. 15 for construction (PC 124) or open-air work is archived, so whether construction employers may use these twelve Sundays is unverified. Flie may warn but must not treat a Sunday entry as permitted on this basis.","The link to the art. 11 prohibition is drawn from the Act's structure (chapter III, section 1); art. 11 is in proposition lk-5546fcc4-5703-4e5b-9f81-4a9fe4bdd9b1. Catch-up rest under art. 16 is a separate proposition, and so is the notice of the Sunday work to the official designated by the King within twenty-four hours (art. 15, second paragraph; see lk-b4159235-6dac-4d6b-8f77-d98ebb17eaf6).","No PC 124 agreement allowing Sunday work was found in the archive. For construction two archived texts stand next to art. 15 and are not part of this proposition. The Act of 6 April 1960 on the execution of construction works forbids the listed works on Sunday (construction-works-act-1960, art. 4, 3°); it leaves the working-time and rest-day derogations intact, but work outside those limits must be notified to the Minister unless the schedule is in the work rules, and an employer without work rules available on site cannot rely on the derogations (art. 5). The PC 124 working-time agreement of 22 December 2005 (78810/CO/124, pc124-cao-2005-12-22-working-time) spreads the week over the first five days with compulsory rest on Saturday and Sunday (art. 8); it was made generally binding by the royal decree of 24 September 2006 (Gazette of 15 December 2006), from 1 January 2006. The archived later agreements that amend it (of 8 October 2009, 1 July 2011, 12 June 2014 and 26 June 2023) do not change art. 8.","Quotes are exact extracted text of the archived HTML; some were cut. Consult the original before relying on them.","Two royal decrees on Sunday work are archived, and neither implements art. 15. The royal decree of 3 December 1987 (sunday-work-distribution-royal-decree-1987-12-03) cites arts. 13 and 14, § 1 and covers five distribution-sector joint committees; the royal decree of 9 November 1979 (sunday-work-education-boarding-royal-decree-1979-11-09) cites arts. 13, 19 and 23 and covers the joint committee for education and boarding homes. Neither covers construction (PC 124).","No executable rule; empty collections do not imply absence of further conditions or exceptions.","The royal decrees that extend or limit the exclusions of arts. 3 to 3quater were not read for this record.","Whether a royal decree allows Sunday work for young workers under art. 32, § 2, was not checked."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1971-04-09","evidenceIds":["e4"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 15."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-475ffa10-60fa-4a64-b10c-aa9f1985f58b

- inputSha256: `84415e28992cc0be87857b6a7efe618b34fec6bade8a5780d8c4e6edd08851e5`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-9489352f5707f2246a382bf7 (context), labour-act-1971/p-ad623f544f59068205dde56b (cited), labour-act-1971/p-3187d811727ce7eb439c21fa (context), labour-act-1971/p-63a66554b15e01dd15b1e5db (context), labour-act-1971/p-ba68551f3619e2bbedddbe16 (cited), labour-act-1971/p-f35053acdc31aa97756e2642 (context), labour-act-1971/p-30572a674f52503287340477 (context), labour-act-1971/p-486dd6ab912ed2a5e57e6811 (cited), labour-act-1971/p-cc64248a0e5facaae025e8a0 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-fdb0b025ce4eb15762f41169 (context), labour-act-1971/p-5159e3ed5a47f964ed97d39d (cited), labour-act-1971/p-267d9e455235e379c9137f5f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-475ffa10-60fa-4a64-b10c-aa9f1985f58b","kind":"exception","title":"Labour Act art. 20: daily limit may be raised to 9 hours (at least a half rest day a week besides Sunday) or 10 hours for workers who cannot return home every day; not for young workers, whose limit is 8 hours a day (art. 31)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-ad623f544f59068205dde56b","quote":"De dagelijkse grens van de arbeidsduur kan op negen uren worden gebracht wanneer de arbeidstijdregeling per week een halve, een hele of meer dan een rustdag behalve de zondag, omvat."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-ad623f544f59068205dde56b","quote":"Ze kan op tien uren worden gebracht voor de werknemers die wegens de afstand van de werkplaats niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-ad623f544f59068205dde56b","quote":"Onder werknemers die niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren, wordt verstaan degenen die gedurende meer dan veertien uren moeten van huis zijn."},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-ad623f544f59068205dde56b","quote":"De berekening van de uren afwezigheid geschiedt vanaf de woon- of verblijfplaats op basis van de dienstregelingen der gemeenschappelijke vervoermiddelen die de werknemer ter beschikking staan."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-ad623f544f59068205dde56b","quote":"De Koning kan de dagelijkse grens waarvan sprake in het eerste lid van deze paragraaf wijzigen. Hij kan eveneens de erin bepaalde regeling uitbreiden tot alle werknemers van een werf of van een werkplaats wanneer de meerderheid van de aldaar tewerkgestelde werknemers niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-ba68551f3619e2bbedddbe16","quote":"Inwerkingtreding : 9 april 1971"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-486dd6ab912ed2a5e57e6811","quote":"Afdeling 2. - Arbeidsduur."},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;\n2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;\n3° de handelsvertegenwoordigers."},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar."},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"De arbeidsduur voor jeugdige werknemers mag niet meer bedragen dan acht uren per dag en veertig uren per week."},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"De Koning kan op eensluidend advies van het paritair orgaan bedoeld in artikel 47, een hogere dagelijkse en wekelijkse grens vaststellen tot een maximum van tien uren per dag en vijftig uren per week bij toepassing van artikel 26."},{"id":"e24","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"<W 1995-03-21/32, art. 7, 012; Inwerkingtreding : 01-05-1995>"}],"actor":{"text":"Employees (and their employers) whose weekly schedule includes a half, a full or more than one rest day besides Sunday, or who cannot return home every day because of the distance to the workplace, within the scope of chapter III, section 2 of the Labour Act (see exceptions; young workers fall under the lower limit of art. 31).","evidenceIds":["e1","e2","e7","e22"]},"action":{"text":"The daily working-time limit of art. 19 may be raised to nine hours, or to ten hours for workers who cannot return home daily.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Nine hours: the weekly schedule includes a half, a full or more than one rest day besides Sunday.","evidenceIds":["e1"]},{"text":"Ten hours: the worker must be away from home for more than fourteen hours, calculated from the home on the basis of public transport timetables available to the worker.","evidenceIds":["e2","e3","e4"]}],"exceptions":[{"text":"The King may change the ten-hour limit and extend the arrangement to all workers of a site (werf) or workshop where the majority cannot return home every day.","evidenceIds":["e5"]},{"text":"Chapter III, sections 1, 2 and 4 to 7 (art. 20 is in section 2) do not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e7","e8","e9","e10","e11","e12","e13","e14"]},{"text":"Sections 2 and 4 to 7 of chapter III also do not apply to employees designated by the King who hold a managerial post or a position of trust, domestic workers and commercial representatives (art. 3, § 3).","evidenceIds":["e7","e15","e16"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e17","e18","e19"]},{"text":"Young workers (art. 2: minor workers aged 15 or over who are no longer subject to full-time compulsory schooling; the King may make the youth provisions applicable to workers aged 18 to 21) have their own limit in chapter III, section 3: at most eight hours a day and forty hours a week. The King may set a higher daily and weekly limit, up to ten hours a day and fifty hours a week, only where art. 26 applies (art. 31, in this wording since 1 May 1995; see lk-70c8b821-a27d-49c7-8788-86fe44aad10c). The nine-hour and ten-hour limits of art. 20 do not raise that limit.","evidenceIds":["e20","e21","e22","e23","e24"]}],"quantities":[{"text":"9 hours; 10 hours; absence of more than 14 hours; for young workers at most 8 hours a day (art. 31).","evidenceIds":["e1","e2","e3","e22"]}],"limitations":["Research package rq-d10b393bac42c9a3d738159922fdc88e. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","Quotes are exact extracted text of the archived HTML; some were cut.","Relevant to construction sites far from home; whether a royal decree extends it to a particular site was not checked.","For PC 124 construction workers, sector collective agreements and royal decree no. 213 (construction) may set specific working-time, overtime and catch-up-rest rules; those texts are not cited here and must be checked separately. No executable rule; empty collections do not imply absence.","The royal decrees that designate managerial posts and positions of trust, or that extend or limit the exclusions, were not read for this record.","Whether a royal decree sets a higher limit for young workers under art. 31 was not checked."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1971-04-09","evidenceIds":["e6"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 20."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-4d4df839-871a-46bc-9d47-8934e505843d

- inputSha256: `df8b3a3efcea5de6e60488a054a0a35976ab920abd674f7654a0d8fab6927ad0`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-a78e32927b256e29166ba5f4 (context), labour-act-1971/p-fc1c4325b62d3bf7b7bdc380 (cited), labour-act-1971/p-a6e78a280b8b4f7b594cffef (context), labour-act-1971/p-c41018141022578d322ead46 (context), labour-act-1971/p-436105e921b38c5a30d79880 (cited), labour-act-1971/p-c7f7c64dcd1660ca97aed747 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-5159e3ed5a47f964ed97d39d (context), labour-act-1971/p-267d9e455235e379c9137f5f (cited), labour-act-1971/p-d4ab5a3e7943bd6840216d67 (context), labour-act-1971/p-cb2041321b97f068b281ac6e (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-4d4df839-871a-46bc-9d47-8934e505843d","kind":"exception","title":"Labour Act art. 14, § 2: in seaside resorts, health resorts and tourist centres workers may work on Sunday in retail shops and hairdressing salons, at most 39 Sundays per calendar year per worker; narrower for young workers (art. 32)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-fc1c4325b62d3bf7b7bdc380","quote":"In badplaatsen, luchtkuuroorden en toeristische centra mogen de werknemers 's zondags tewerkgesteld worden in kleinhandelszaken en kapperssalons, op voorwaarde dat de tewerkstelling op zondag in toepassing van deze paragraaf voor elke individuele werknemer wordt beperkt tot 39 zondagen per kalenderjaar."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-fc1c4325b62d3bf7b7bdc380","quote":"De Koning bepaalt wat moet worden verstaan onder badplaatsen, luchtkuuroorden en toeristische centra, met inbegrip van de voorwaarden en de procedure voor erkenning van badplaatsen, luchtkuuroorden en toeristische centra.]1"},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-fc1c4325b62d3bf7b7bdc380","quote":"(1)<W 2018-10-11/19, art. 2, 041; Inwerkingtreding : 10-11-2018>"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-436105e921b38c5a30d79880","quote":"Afdeling 1. - Zondagsrust."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 2. De bepalingen van hoofdstuk III, afdeling 1, die de zondagsrust betreffen, zijn bovendien niet van toepassing op:\n1° het varend personeel tewerkgesteld aan werken van vervoer te water, met uitzondering van de werknemers die verbonden zijn door een arbeidsovereenkomst voor binnenschippers;\n2° de werknemers tewerkgesteld in onderwijsinstellingen."},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3° en 4°, en 26."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-cb2041321b97f068b281ac6e","quote":"3° arbeid verricht om het hoofd te bieden aan een voorgekomen of dreigend ongeval;\n4° dringende arbeid aan machines of materieel en arbeid die door een onvoorziene noodzakelijkheid wordt vereist;"},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"De werkgever die arbeid met toepassing van deze paragraaf doet verrichten, brengt dit binnen drie dagen schriftelijk ter kennis van de door de Koning aangewezen ambtenaar."},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Bovendien kan de Koning, binnen de grenzen bepaald door of krachtens afdeling I en de wetgeving op de betaalde feestdagen, toestaan dat arbeid op zon- en feestdag, zo nodig onder door Hem te stellen voorwaarden, wordt verricht in bepaalde bedrijfstakken, bedrijven of beroepen, voor het uitvoeren van bepaalde werken of voor bepaalde categorieën van jeugdige werknemers."},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"In geen geval mogen jeugdige werknemers meer dan één zondag op twee arbeid verrichten, behalve met voorafgaande toelating van de in § 1, tweede lid, bedoelde ambtenaar."},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"<W 1995-03-21/32, art. 8, 012; Inwerkingtreding : 01-05-1995>"}],"actor":{"text":"Employers of retail shops and hairdressing salons in seaside resorts, health resorts and tourist centres, within the scope of chapter III, section 1 of the Labour Act (see exceptions).","evidenceIds":["e1","e4"]},"action":{"text":"May employ workers on Sunday.","evidenceIds":["e1"]},"conditions":[{"text":"Sunday work under this paragraph is limited to 39 Sundays per calendar year for each individual worker.","evidenceIds":["e1"]},{"text":"The King determines what counts as a seaside resort, health resort or tourist centre, including the conditions and procedure for recognition.","evidenceIds":["e2"]}],"exceptions":[{"text":"Section 1 of chapter III, which holds art. 14, does not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); crews on water transport, except workers with an employment contract for inland navigation, and workers in educational institutions (art. 3, § 2); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e4","e5","e6","e7","e8","e12","e9","e10","e11"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e13","e14","e15"]},{"text":"Young workers (art. 2: minor workers aged 15 or over who are no longer subject to full-time compulsory schooling; the King may make the youth provisions applicable to workers aged 18 to 21) may work on Sunday only in the cases of art. 12, 3° (work to deal with an accident that happened or threatens) and 4° (urgent work on machines or equipment and work required by an unforeseen necessity), with written notice within three days to the official designated by the King (art. 32, § 1, in this wording since 1 May 1995), or where the King allows it (§ 2). They may in no case work more than one Sunday in two, except with that official's prior authorisation (§ 3; see lk-06622683-8fe8-435f-9497-52d3f0bf22d9). The Sunday work of art. 14, § 2, is therefore not open to them unless the King allows it.","evidenceIds":["e16","e17","e18","e19","e20","e21","e22","e23"]}],"timing":[{"text":"In this wording in force from 10 November 2018 (Act of 11 October 2018, art. 2).","evidenceIds":["e3"]}],"quantities":[{"text":"39 Sundays per calendar year per worker.","evidenceIds":["e1"]}],"limitations":["Research package rq-20e643e5175f2231c924e4357ca54307; reading of the Labour Act of 16 March 1971 (numac 1971031602), Justel consolidated text updated to 1 June 2026 (archived copy saved from Chrome).","The consolidation is dated 1 June 2026; amendments after that date (for example any further changes by the Act of 18 May 2026 or later acts) were not checked. The effective date of each quoted wording is only as shown in the inline Justel amendment notes; current applicability is unverified.","Not relevant to construction sites; relevant only to a building-materials shop, which is retail only if it sells to the public (not verified).","The royal decrees on recognition were not read.","Split on 23 December 2026 from lk-24edc851-3593-404e-9177-f4367515f921; this record states only the scheme for seaside resorts, health resorts and tourist centres (Labour Act art. 14, § 2).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines.","The royal decrees that extend or limit the exclusions of arts. 3 to 3quater were not read for this record.","Whether a royal decree allows Sunday work for young workers under art. 32, § 2, was not checked."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-24edc851-3593-404e-9177-f4367515f921","evidenceIds":["e1"],"note":"Atomic successor: the scheme for seaside resorts, health resorts and tourist centres (Labour Act art. 14, § 2)."}]}
```

## lk-510c865b-c1e9-480f-b076-0cf8d9f5900f

- inputSha256: `2bc44049d1ed1d929ec2eb119fb34684c885524a42c86c6286ef42dbe2888e00`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-477c493de4364d36d50e2b60 (cited), fps-employment-posting-sheet-pc124-en/p-b42c5c5e1624312c1f06590e (cited), fps-employment-posting-sheet-pc124-en/p-5667e278739321fae39d34b3 (context), fps-employment-posting-sheet-pc124-en/p-d3e6aa8505422bb9cbdec621 (context), fps-employment-posting-sheet-pc124-fr/p-9465024ee3ca76d85f4b172c (context), fps-employment-posting-sheet-pc124-fr/p-96fb8e07d1421538dc84a3f1 (cited), fps-employment-posting-sheet-pc124-fr/p-a870c1b45e7d3a0799c769cc (context), fps-employment-posting-sheet-pc124-en/p-f7e1aa2f4aacb1961feeb337 (context), fps-employment-posting-sheet-pc124-en/p-0f121f79560c13055d43ef34 (cited), fps-employment-posting-sheet-pc124-en/p-5de34b6f9f8ab9ab550d87ac (context), pc124-cao-2014-06-12-worker-categories/p-4450e199c96195c8fbfb7918 (cited), pc124-cao-2014-06-12-worker-categories/p-217e707b42c30b48cca0c5cc (cited), pc124-cao-2014-06-12-worker-categories/p-eb71579dab24306c596eab3f (context), pc124-cao-2014-06-12-worker-categories/p-f7c24ccf32523a0794b6c081 (context), pc124-cao-2014-06-12-worker-categories/p-0b3f3f55c4cf977d0fece055 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-56365ba80b77603adfd856eb (context), pc124-worker-categories-cao-binding-2015-04-10/p-643781e84eff6d4a22698310 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-11b8609f9cb61900f1cfb7d0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-f027bc07e4321f64ce4aee15 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d2909e4e07183525c5114f89 (context), pc124-worker-categories-cao-binding-2015-04-10/p-efaeb3e59ae2406a53feeb19 (context), pc124-worker-categories-cao-binding-2015-04-10/p-e0e0d220b057ce1e1d426af6 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d5a322884fb004722f7e3360 (context), pc124-worker-categories-cao-binding-2015-04-10/p-84506925f001df52996d2eb0 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-24e406a644ff851ff24c1896 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-4962b864d41cbe12267d8ccc (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), fps-employment-posting-sheet-pc124-nl/p-f8c1742789f3c973337305d5 (context), fps-employment-posting-sheet-pc124-nl/p-c3ae467862c992d21a3236fe (cited), fps-employment-posting-sheet-pc124-nl/p-7887b7561a443442f336a316 (context), pc124-worker-categories-cao-binding-2015-04-10/p-0fc211e347dba439be36ab2a (context), pc124-wage-scales-cao-binding-2015-04-10/p-372a1a2ae52f30f5b81e6fbd (cited), pc124-wage-scales-cao-binding-2015-04-10/p-d5eba4aea34d80da9eaa7685 (cited), pc124-wage-scales-cao-binding-2015-04-10/p-efd654be7d561dbf05b1eae7 (context), pc124-wage-scales-cao-binding-2015-04-10/p-39ac4e92aa0e38a268a17fbc (cited), pc124-wage-scales-cao-binding-2015-04-10/p-91216db11f3c844809c0464c (context), pc124-wage-scales-cao-binding-2015-04-10/p-99713c8655cb1befaf26bedd (context), pc124-wage-scales-cao-binding-2015-04-10/p-069a7d65cf9989efc6ed0de6 (cited), pc124-wage-scales-cao-binding-2015-04-10/p-6926ea9932cf28451ca813cd (context), pc124-wage-scales-cao-binding-2015-04-10/p-8434fbfd7071750e6c344477 (context), pc124-wage-scales-cao-binding-2015-04-10/p-5872aa79f2686d24bb20b939 (cited), pc124-wage-scales-cao-binding-2015-04-10/p-e2b8c5b88e47eeee9a034075 (context), pc124-wage-scales-cao-binding-2022-06-26/p-dce33af843210f7f8a82fe78 (cited), pc124-wage-scales-cao-binding-2022-06-26/p-25154a729133bc0b02244d12 (cited), pc124-wage-scales-cao-binding-2022-06-26/p-09d75c42e1e96ef92fe2846d (context), pc124-wage-scales-cao-binding-2022-06-26/p-a90602765f170b64dab9f219 (cited), pc124-wage-scales-cao-binding-2022-06-26/p-86ff8fcd7b4920358855000e (context), pc124-wage-scales-cao-binding-2022-06-26/p-40a19888b24ca0e8a707c694 (context), pc124-wage-scales-cao-binding-2022-06-26/p-e9c98a354ead7d5e1d9c9af9 (cited), pc124-wage-scales-cao-binding-2022-06-26/p-5e0243256b29c7ef4865a0ed (cited), pc124-wage-scales-cao-binding-2022-06-26/p-96ca72e06051364ecfa27a67 (context), programme-act-2026/p-f213934d6810efc081cd4681 (cited), programme-act-2026/p-4706fdcae1579d7590d21e03 (cited), programme-act-2026/p-d42c6588c92330adc657a591 (cited), programme-act-2026/p-92c633ae72c8adfefd68aa51 (context), programme-act-2026/p-7112f73158e086df0f18ea08 (context), programme-act-2026/p-da9119f4a57261d0a5799a49 (cited), programme-act-2026/p-385220488e8a6cbcf6a31f8f (context), programme-act-2026/p-b6ccf84820ed6d103e96b3a9 (cited), programme-act-2026/p-385d25ca99d1d9232e71ebd3 (context), pc124-minimum-wages-2026/p-725db387d7dcc078637b1cec (context), pc124-minimum-wages-2026/p-f05d945692af1c368dbca72d (cited), pc124-minimum-wages-2026/p-535ece6e007827b015d42115 (context), fps-economy-wage-social-charges-s-values-2026/p-a1ef46b9b24693149edc97a2 (context), fps-economy-wage-social-charges-s-values-2026/p-3c8cfff94825cab20ffe5b69 (cited), fps-economy-wage-social-charges-s-values-2026/p-361e3183357ddd20032b37fa (context), fps-economy-wage-social-charges-s-values-2026/p-8cd45b78874af2c2b06b70f4 (context), fps-economy-wage-social-charges-s-values-2026/p-e55303fa54d43eea150fd575 (cited), fps-economy-wage-social-charges-s-values-2026/p-40bf4812c7361a7329469bbb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-510c865b-c1e9-480f-b076-0cf8d9f5900f","kind":"financial","title":"PC 124 team leader pay: at least 10% above the wage of his own category (or of the highest-qualified team member); the posting sheet's euro amounts are guidance, and its team leader (IV) amount is lower and corresponds, by calculation, to that 10% amount after the statutory wage moderation in force since 1 June 2026 (Programme Act of 30 May 2026)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b42c5c5e1624312c1f06590e","quote":"The hourly wage of the Head of a team has to be at least 10% higher than the wage."},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b42c5c5e1624312c1f06590e","quote":"wage paid to the head of a team may not be inferior to the conventional wage of the blue collar"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b42c5c5e1624312c1f06590e","quote":"This CLA comes into effect on 1 July 2014 for an indefinite period"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-477c493de4364d36d50e2b60","quote":"Hourly schedule (on weekly basis) 40 hours/week – (Last update: 01/10/2026)"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-96fb8e07d1421538dc84a3f1","quote":"Le chef d'équipe a droit à un salaire horaire dépassant d'au moins 10% celui correspondant à sa"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-96fb8e07d1421538dc84a3f1","quote":"Cette CCT entre en vigueur le 1er janvier 2009 pour une durée indéterminée."},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-96fb8e07d1421538dc84a3f1","quote":"Cat. IA (Cat. I + 5%) 19,680 €"},{"id":"e8","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-96fb8e07d1421538dc84a3f1","quote":"Chef d'équipe (III) (Cat. III + 10%) 23,379 €"},{"id":"e9","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-96fb8e07d1421538dc84a3f1","quote":"Contremaître (Cat. IV + 20%) 27,003 €"},{"id":"e10","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-96fb8e07d1421538dc84a3f1","quote":"Cat. IV 22,561 €"},{"id":"e11","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-0f121f79560c13055d43ef34","quote":"Art. 14.. Under “team-leader” is to be understood: the blue-collar worker who is assisted by various"},{"id":"e12","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-217e707b42c30b48cca0c5cc","quote":"Artikel 15. Deze CAO treedt in werking op 1 juli 2014"},{"id":"e13","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-217e707b42c30b48cca0c5cc","quote":"l er juillet 2014 et remplace les chapitres 3, 4 et 9 de"},{"id":"e14","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-4450e199c96195c8fbfb7918","quote":"professionnelle la plus élevée, majoré de 10%."},{"id":"e15","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-4450e199c96195c8fbfb7918","quote":"Le chef d'équipe est celui qui est aidé de plusieurs"},{"id":"e16","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-0b3f3f55c4cf977d0fece055","quote":"op een uurloon dat ten minste 20% hoger ligt dan het"},{"id":"e17","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e18","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e19","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f027bc07e4321f64ce4aee15","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD"},{"id":"e20","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e0e0d220b057ce1e1d426af6","quote":"onder het nummer 123570/CO/124)"},{"id":"e21","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve"},{"id":"e22","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-84506925f001df52996d2eb0","quote":"De ploegbaas heeft recht op een uurloon dat ten minste 10 pct. hoger"},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e24","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e25","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-4450e199c96195c8fbfb7918","quote":"ouvriers et qui surveille un travail requérant sa parti-"},{"id":"e26","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-4450e199c96195c8fbfb7918","quote":"handenarbeid pleegt te verrichten."},{"id":"e27","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-c3ae467862c992d21a3236fe","quote":"Deze CAO treedt in werking op 1 juli 2014 voor een onbepaalde duur"},{"id":"e28","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-c3ae467862c992d21a3236fe","quote":"De Ploegbaas heeft recht op een uurloon dat ten minste 10% hoger ligt dan datgene wat overeenkomt"},{"id":"e29","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-96fb8e07d1421538dc84a3f1","quote":"Cat. III 21,254 €"},{"id":"e30","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-96fb8e07d1421538dc84a3f1","quote":"Chef d'équipe (IV) (Cat. IV + 10%) 24,790 €"},{"id":"e31","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-4962b864d41cbe12267d8ccc","quote":"moins 20 p.c. le salaire de l’ouvrier de la catégorie IV. 20 pct. hoger ligt dan het loon van de arbeider van de categorie IV."},{"id":"e32","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-d5eba4aea34d80da9eaa7685","quote":"10 APRIL 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014"},{"id":"e33","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-39ac4e92aa0e38a268a17fbc","quote":"(Overeenkomst geregistreerd op 19 augustus 2014 onder het nummer 123027/CO/124)"},{"id":"e34","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-372a1a2ae52f30f5b81e6fbd","quote":"Inhoudstafel van 6 mei 2015"},{"id":"e35","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-069a7d65cf9989efc6ed0de6","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2014"},{"id":"e36","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-5872aa79f2686d24bb20b939","quote":"De in artikel 4 opgenomen minimumlonen worden per kwartaal aangepast aan de evolutie van het gezondheidsindexcijfer"},{"id":"e37","sourceId":"pc124-wage-scales-cao-binding-2022-06-26","passageId":"p-25154a729133bc0b02244d12","quote":"26 JUNI 2022. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 1 december 2021"},{"id":"e38","sourceId":"pc124-wage-scales-cao-binding-2022-06-26","passageId":"p-dce33af843210f7f8a82fe78","quote":"Inhoudstafel van 23 november 2022"},{"id":"e39","sourceId":"pc124-wage-scales-cao-binding-2022-06-26","passageId":"p-a90602765f170b64dab9f219","quote":"onder het nummer 170263/CO/124)"},{"id":"e40","sourceId":"pc124-wage-scales-cao-binding-2022-06-26","passageId":"p-e9c98a354ead7d5e1d9c9af9","quote":"zijn de minimumlonen van de arbeiders tewerkgesteld in de ondernemingen bedoeld in artikel 1, per 1 december 2021 als volgt vastgesteld :"},{"id":"e41","sourceId":"pc124-wage-scales-cao-binding-2022-06-26","passageId":"p-5e0243256b29c7ef4865a0ed","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2021."},{"id":"e42","sourceId":"programme-act-2026","passageId":"p-4706fdcae1579d7590d21e03","quote":"Vanaf 1 juni 2026 hebben de wettelijke, reglementaire en statutaire bepalingen evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten en eenzijdige beslissingen, die voorzien in de koppeling van de baremieke en reële basislonen aan een indexeringsmechanisme, slechts uitwerking ten belope van 2 procent van het referteloon begrensd tot een bedrag van 4000 euro."},{"id":"e43","sourceId":"programme-act-2026","passageId":"p-f213934d6810efc081cd4681","quote":"Art. 58. De bepalingen van dit hoofdstuk zijn van toepassing op de personen bedoeld in artikel 57 wiens referteloon het bedrag van 4000 euro overschrijdt.\nOm de in het eerste lid bedoelde overschrijding te bepalen, wordt het referteloon beoordeeld op het moment waarop het indexeringsmechanisme wordt toegepast."},{"id":"e44","sourceId":"programme-act-2026","passageId":"p-f213934d6810efc081cd4681","quote":"Dit hoofdstuk is eveneens van toepassing op de loonschalen, bedragen en barema's vastgesteld op sectoraal of ondernemingsniveau"},{"id":"e45","sourceId":"programme-act-2026","passageId":"p-da9119f4a57261d0a5799a49","quote":"of wanneer het contractueel loon hoger is dan het baremiek basisloon."},{"id":"e46","sourceId":"programme-act-2026","passageId":"p-da9119f4a57261d0a5799a49","quote":"bepaald door het uurloon te vermenigvuldigen met de voltijdse wekelijkse arbeidsduur voor de functie, vermenigvuldigd met dertien en gedeeld door drie."},{"id":"e47","sourceId":"programme-act-2026","passageId":"p-4706fdcae1579d7590d21e03","quote":"door de optelling van de indexpercentages die sinds de aanvang van de matigingsperiode van toepassing zijn, zou zijn geïndexeerd tot een totaal van 2 procent."},{"id":"e48","sourceId":"programme-act-2026","passageId":"p-4706fdcae1579d7590d21e03","quote":"hoger is dan 2 procent, wordt het volledige referteloon geïndexeerd ten belope van het verschil tussen dit reële indexeringspercentage en 2 procent.\n§ 5. Vanaf het ogenblik waarop het effect van de loonmatiging overeenkomstig paragrafen 2 en 3 is bereikt, hebben de in paragraaf 1 bedoelde indexeringsmechanismen opnieuw volledige uitwerking."},{"id":"e49","sourceId":"programme-act-2026","passageId":"p-b6ccf84820ed6d103e96b3a9","quote":"toe te passen overeenkomstig de bepalingen van deze wet. Elk tegenstrijdig beding wordt als niet-bestaande beschouwd."},{"id":"e50","sourceId":"programme-act-2026","passageId":"p-d42c6588c92330adc657a591","quote":"Art. 60. § 1. Vanaf 1 januari 2028 hebben de wettelijke, reglementaire en statutaire bepalingen evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten en eenzijdige beslissingen"},{"id":"e51","sourceId":"programme-act-2026","passageId":"p-da9119f4a57261d0a5799a49","quote":"5° tweede matigingsperiode: periode die aanvangt op 1 januari 2028 of op de dag vastgesteld door de Koning in toepassing van artikel 60, § 7"},{"id":"e52","sourceId":"pc124-minimum-wages-2026","passageId":"p-f05d945692af1c368dbca72d","quote":"Indexatie met 0,834833% in 10/2026."},{"id":"e53","sourceId":"fps-economy-wage-social-charges-s-values-2026","passageId":"p-3c8cfff94825cab20ffe5b69","quote":"De minimumlonen in de bouwnijverheid zijn op 01/04/2026 vastgesteld als volgt :"},{"id":"e54","sourceId":"fps-economy-wage-social-charges-s-values-2026","passageId":"p-3c8cfff94825cab20ffe5b69","quote":"Categorie III 20,849\nCategorie IV 22,131"},{"id":"e55","sourceId":"fps-economy-wage-social-charges-s-values-2026","passageId":"p-e55303fa54d43eea150fd575","quote":"De minimumlonen in de bouwnijverheid zijn op 01/07/2026 vastgesteld als volgt :"},{"id":"e56","sourceId":"fps-economy-wage-social-charges-s-values-2026","passageId":"p-e55303fa54d43eea150fd575","quote":"Categorie III 21,078\nCategorie IV 22,374"}],"actor":{"text":"Employer of a PC 124 manual worker acting as team leader (\"chef d'équipe\").","evidenceIds":["e1","e5","e11"]},"action":{"text":"Must pay the team leader an hourly wage at least 10% above the wage of his own qualification; for a team of workers with different qualifications, at least the conventional wage of the highest-qualified worker plus 10%.","evidenceIds":["e1","e2","e5","e14","e28"]},"conditions":[{"text":"A team leader is a manual worker who is assisted by several workers and supervises work in which he himself takes part manually (FR: 'requérant sa participation manuelle'; NL: 'waarbij hij handenarbeid pleegt te verrichten').","evidenceIds":["e11","e15","e25","e26"]}],"exceptions":[{"text":"Since 1 June 2026 the index adjustment of these wages is limited for workers whose reference wage exceeds EUR 4,000 a month at the moment the index is applied (Programme Act of 30 May 2026, arts. 56 to 61; see lk-9c245777-4bd8-40a0-b16b-6098eb3df50e). A clause of a collective agreement that links scale and real basic wages to an index then has effect only up to 2 percent of the reference wage capped at EUR 4,000, until, for that worker, the index percentages since the start of the moderation period add up to 2 percent; any part above 2 percent is then applied to the whole reference wage, and indexation again has full effect. The contractual wage is the reference wage where it is higher than the scale wage; for hourly wages it is the hourly wage multiplied by the full-time weekly working time for the function, multiplied by thirteen and divided by three (at 40 hours a week, EUR 4,000 is about EUR 23.08 an hour). Contrary clauses are treated as non-existent. The chapter also applies to wage scales and amounts set at sector level (art. 58, third paragraph). On the sheet's amounts the reference wages of categories III and IV stay below EUR 4,000 (22.561 x 40 x 13 / 3 = 3,910.57), those of the team leaders and the foreman exceed it. How the moderation affects the 10% floor of art. 14 is not settled by an archived text (see limitations).","evidenceIds":["e42","e43","e44","e45","e46","e47","e48","e49","e4","e8","e9","e10","e29","e30"]}],"timing":[{"text":"Agreement 123570 of 12 June 2014 enters into force on 1 July 2014 (art. 15) and replaces chapters 3, 4 and 9 of the agreement of 13 October 2011 on working conditions (106851); the EN and NL sheets give the same date. The FR sheet gives 1 January 2009 for the same CLA reference, which the agreement does not support.","evidenceIds":["e3","e6","e12","e13","e27"]},{"text":"Binding force: agreement 123570/CO/124 was made generally binding by the royal decree of 10 April 2015 (Gazette of 29 April 2015), which reproduces the agreement as annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement starts on 1 July 2014, less than a year before 29 April 2015, so it binds all PC 124 employers and workers from 1 July 2014.","evidenceIds":["e17","e18","e19","e20","e21","e22","e23","e24"]},{"text":"Statutory wage moderation: first period from 1 June 2026 until the end date set by the King; a second period, with the EUR 4,000 limit first adjusted to the index, from 1 January 2028 or a later date set by the King (Programme Act of 30 May 2026, arts. 56, 59 and 60).","evidenceIds":["e42","e50","e51"]}],"quantities":[{"text":"Binding minimum (art. 14 of agreement 123570): the team leader's hourly wage is at least 1.10 x the wage of his own category, and in a team of workers with different qualifications at least 1.10 x the conventional wage of the highest-qualified worker. The category minimum wages and their quarterly indexation are set by archived binding instruments: agreement 123027/CO/124 of 12 June 2014 (arts. 4 and 5; royal decree of 10 April 2015, Gazette of 6 May 2015, generally binding from 1 July 2014) and its amendment 170263/CO/124 of 1 December 2021 (art. 3: art. 4, § 5, with the minimums on 1 December 2021; royal decree of 26 June 2022, Gazette of 23 November 2022, generally binding from 1 December 2021). None of them prints the amounts resulting from the indexation of 1 October 2026, so the minimum in euro is not calculated from them here. For index adjustments since 1 June 2026, see the exceptions.","evidenceIds":["e1","e2","e5","e14","e22","e28","e32","e33","e34","e35","e36","e37","e38","e39","e40","e41","e23","e24","e42"]},{"text":"Guidance only (FPS posting sheet, 40-hour week, last update 01/10/2026; it never sets the value): cat. IA EUR 19.680, cat. III EUR 21.254, cat. IV EUR 22.561, team leader (III) EUR 23.379 (= 1.10 x 21.254), team leader (IV) EUR 24.790. Ten percent above the sheet's category IV amount would be 22.561 x 1.10 = 24.8171. The lower amount corresponds, as a calculation, to the wage moderation: starting from category IV on 1 April 2026 (22.131, so 24.344), only the July increase (about 1.1%, 22.131 to 22.374) and the October increase (0.834833%) on EUR 4,000 a month, that is EUR 23.077 an hour, are added: 24.790. The sheet itself does not mention the moderation. The difference is listed as documentation only in Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d row 65.","evidenceIds":["e4","e7","e8","e10","e29","e30","e22","e52","e53","e54","e55","e56","e42","e44","e46"]},{"text":"Context, a separate rule (foreman, art. 13, recorded in lk-97bd6450-8ae7-420f-bd35-e9bff2754e74 and not part of this proposition): at least 20% above the category IV wage. The sheet's foreman amount is EUR 27.003, while 22.561 x 1.20 = 27.0732. The lower amount corresponds to the same calculation: 22.131 x 1.20 = 26.557 on 1 April 2026, plus the July and October increases on EUR 4,000 a month: 27.003 (same register row 65).","evidenceIds":["e9","e10","e16","e31","e52","e53","e54","e55","e56","e42","e44","e46"]}],"limitations":["Research packages rq-71b508a05695838280846127844d2d4f, rq-7ced6afe4056f7cb5631b0145eae8fc5 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-477c493de4364d36d50e2b60.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Sheet error: EN p-b42c5c5e1624312c1f06590e says the CLA of 12 June 2014 (123570) \"comes into effect on 1 July 2014\"; FR p-96fb8e07d1421538dc84a3f1 says \"entre en vigueur le 1er janvier 2009\" for the same CLA. Art. 15 of the agreement says 1 July 2014 in Dutch and French, so the French sheet is wrong on this point. Hourly amounts are indexed (index January 2026 noted on the sheet) and change; read the current wage-scale CLA and indexation rather than these figures. EN wage table passage p-477c493de4364d36d50e2b60 is context outside the packages.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","Text update 2026-12-08: checked against the deposited text of agreement 123570/CO/124 (pc124-cao-2014-06-12-worker-categories). Art. 15 settles the start date (1 July 2014); art. 14 confirms the team-leader definition and the two 10% rules, and art. 13 the foreman's 20% above category IV. The royal decree declaring 123570 binding is archived separately (see the update of 9 December). The archived 2019 amendment (pc124-cao-2019-09-30-worker-categories-amendment) changes art. 5 only; for the 2020 and 2022 amendments see the second text update. The hourly amounts come from the sheet only.","Text update 2026-12-08 (second): the 2020 and 2022 amending agreements are now archived and were read. Neither touches the subject of this proposition: The agreement of 9 January 2020 (157427/CO/124, pc124-cao-2020-01-09-worker-categories-amendment) replaces only the last indent of art. 5 (category IA, workers hired after an individual vocational training), and the agreement of 20 January 2022 (172483/CO/124, pc124-cao-2022-01-20-worker-categories-amendment) replaces only the asbestos indent of art. 6 and adds art. 11bis. Arts. 13, 14 and 15 of 123570 are unchanged by the 2019, 2020 and 2022 amendments; no claim changed. The binding royal decrees are archived separately (see the update of 9 December).","Update 2026-12-09: the royal decree of 10 April 2015 is now archived as pc124-worker-categories-cao-binding-2015-04-10 (Gazette of 29 April 2015, Dutch and French in two columns) and was read. Agreement 123570 is generally binding from 1 July 2014, and the Gazette annex contains art. 14 (team leader, 10%) and art. 13 (foreman, 20% above category IV) as read here. A timing entry with quotes from the decree and art. 32 of the Act of 5 December 1968 was added. The effective dates follow from applying art. 32 to the dates in the decrees; the decrees do not state them. The decrees binding the amendments of 9 January 2020 and 20 January 2022 are archived as pc124-worker-categories-amendment-cao-binding-2020-06-22 and pc124-worker-categories-amendment-cao-binding-2022-10-14; neither amendment touches the subject of this proposition. The royal decree of 6 March 2020 (Gazette of 13 May 2020) binding the amendment of 30 September 2019 (155214/CO/124) is archived as pc124-cao-binding-2020-03-06-worker-categories-155214; its art. 3 only adds an indent to art. 5 (category IA) and does not touch arts. 13 to 15. Amendments after 2022 were not searched for.","Update 2026-12-10: the Dutch posting sheet (fps-employment-posting-sheet-pc124-nl, passage p-c3ae467862c992d21a3236fe) is now archived and was read. Under the heading 'CAO van 12 juni 2014 (123570) K.B. 10/04/2015 - B.S. 29/04/2015' it says 'Deze CAO treedt in werking op 1 juli 2014', as the English sheet and art. 15 of the agreement do, which confirms that the French sheet's 1 January 2009 is an error of that version only; the team-leader rules and the hourly amounts read the same.","LR5 improvement 2026-12-11: the value recorded here is the binding percentage rule of art. 14; the posting-sheet amounts are guidance only. The category wages after the indexation of 1 October 2026 are not printed in an archived binding instrument; the binding agreements 123027/CO/124 and 170263/CO/124 give the earlier amounts and the indexation formula. The foreman rule is given only as context, since it is recorded in lk-97bd6450.","Which amount is the minimum for a category IV team leader and a foreman is not settled by an archived text: arts. 13 and 14 of the worker-categories agreement set floors of 20% and 10% above the category wage and contain no index clause of their own, while the Programme Act of 30 May 2026 limits the effect of index links on wages above EUR 4,000 a month, also for sector scales (art. 58, third paragraph), and treats contrary clauses as non-existent (art. 61). That the sheet applied this moderation is inferred from the calculation in the quantities, not stated by the sheet; the minimum-wage database page gives the same two amounts (see lk-9cf39851-dd75-45ad-a20b-92193a11f351). The team-leader (III) amount 23.379 equals 21.254 x 1.10. No royal decree under art. 62, and none ending the first period, was found in the archive. Have the social secretariat confirm these two amounts. Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d row 65 (docs/open-questions-details.md, under D-047877e9-2593-41f5-8123-bc55b8264a28) lists the difference as documentation only, without this calculation; guidance never sets the value.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-7db51bae-ff03-4731-b900-6f2ce2975612

- inputSha256: `7b26a94b305f2ae1123f694d3837c2118466b085571ff6f53b7b24eede638119`
- dependencyDigests: `{}`
- passages: chamber-55-3697-016/p-059090954e39b48ec5ed646a (context), chamber-55-3697-016/p-bd4844c9e4edad93d06c6c83 (cited), chamber-55-3697-016/p-e7f5ea724aa03a6d17323d7a (cited), chamber-55-3697-016/p-a0846ef8020a4e561844be32 (context), flexi-job-act-2015-11-16/p-c900990aa62751af051ab281 (context), flexi-job-act-2015-11-16/p-d088062295acde267cf1a236 (cited), flexi-job-act-2015-11-16/p-f6d788e72396472b37b7e3fc (cited), flexi-job-act-2015-11-16/p-f8eae5c28d960c8654cbb1c3 (context), programme-act-2023-12-22/p-80f36cd2ea2f1237dc3aaffc (context), programme-act-2023-12-22/p-16aab71845c2bb6471a5eab9 (cited), programme-act-2023-12-22/p-4fa31a2eeb171420f8845766 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7db51bae-ff03-4731-b900-6f2ce2975612","kind":"prohibition","title":"Flexi-job Act 2015 art. 4, § 1: no flexi-job with the same employer, with an undertaking affiliated to the 4/5 employer, or in T and T+1 after going from full-time in T-4 to 4/5 in T-3, with two exceptions from 1 July 2026","actor":{"text":"Employer considering engaging a worker as a flexi-job worker (Act of 16 November 2015, art. 4, § 1).","evidenceIds":["e1","e8"]},"action":{"text":"May not employ the person as a flexi-job worker in quarter T if any one of three alternative exclusions applies (each suffices on its own), subject to the exceptions below: (a) the person is employed before or in addition under another employment contract or statutory appointment with that same employer; or (b) the person is employed by a company affiliated (article 1.20 Companies and Associations Code) to the company where the person holds the at least 4/5 employment; or (c) the person worked 4/5 of a full-time job of a reference person of the sector in T-3 after working full-time in T-4, in which case no flexi-job may be exercised in T and T+1.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e10","e12"]},"exceptions":[{"text":"Since 1 July 2026, exclusion (a) does not apply to agency workers, as long as the agency does not place them with the same user both as agency worker and as flexi-job worker.","evidenceIds":["e9","e14"]},{"text":"Since 1 July 2026, exclusion (b) does not apply if the worker employed by an affiliated undertaking already has a regular full-time job with that affiliated undertaking or with one or more other undertakings, affiliated or not.","evidenceIds":["e11","e14"]}],"timing":[{"text":"Quarter-based reference periods T-4, T-3, T and T+1 as stated in art. 4, § 1.","evidenceIds":["e5","e7","e12"]},{"text":"The three exclusions apply in this wording from 1 January 2024 (Act of 22 December 2023, art. 183); the two exceptions from 1 July 2026 (Act of 28 June 2026, art. 6).","evidenceIds":["e13","e14"]},{"text":"Exclusions (b) and (c) do not apply to flexi-job contracts concluded before the publication of the Act of 22 December 2023 in the Belgian Official Gazette: the Constitutional Court annulled art. 194 of that Act to that extent (judgments 8/2025 of 30 January 2025 and 66/2025 of 24 April 2025, as noted by Justel).","evidenceIds":["e15","e16"]}],"quantities":[{"text":"At least 4/5 of a full-time reference person of the sector.","evidenceIds":["e4","e5","e10"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Sources: art. 4, § 1, of the Act of 16 November 2015 as archived (Justel consolidated text), which this record follows, and DOC 55 3697/016, the draft Programme Act text (2023-2024 session), which is preparatory works, not the act itself. Cross-check 2026-12-08: the adopted Programme Act of 22 December 2023 is archived as programme-act-2023-12-22 (Justel Dutch text, text updated to 2 July 2026); its art. 183 (p-9154f1ffffa8fa4dca85ce1d) has the bill's wording, in force 1 January 2024 (art. 194, p-16aab71845c2bb6471a5eab9). Current force not certified.","Cross-check 2026-12-08: art. 4 of the 2015 Act is archived (flexi-job-act-2015-11-16, text updated to 2 July 2026, p-d088062295acde267cf1a236). § 1 requires employment of at least 4/5 of a full-time reference person of the sector with one or more other employers in 'het referentiekwartaal T-3' and states the exclusions for 'het kwartaal T', so T, T-3, T-4 and T+1 are quarters. In quarter T the worker must also not be covered by a termination indemnity paid by the flexi employer, not be in a notice period, and not have an employment contract with the user to whom an agency places him for the flexi-job. § 2 sets what counts toward the 4/5 in T-3 (paid periods and listed suspensions, but not flexi-job work, apprenticeships, the declared 50 student days, art. 5bis workers or occasional agricultural or horeca work); § 3 lifts the 4/5 condition for pensioners in reference quarter T. Construction (PC 124) is within the flexi-job scope from 1 July 2026 on the archived texts (see the companion sector-authorisation proposition), but the PC 124 agreement of 15 October 2026 limits it. That agreement asks for a partial exclusion; under art. 2, § 2, of the Act an exclusion takes effect only by royal decree deliberated in the Council of Ministers (p-c1e140d997c865da3fc9c4f9), and the archived decrees of 30 August 2026 (flexi-job-scope-royal-decree-2026-08-30, p-00a79072881f01be5483358c) and 29 November 2026 (flexi-job-scope-amendment-royal-decree-2026-11-29, p-1bd715d5b2304011c02794fe) do not list PC 124. The agreement's own restriction covers flexi-job work as a manual worker only for work to realise the structure on a temporary or mobile site within art. 50bis of the royal decree of 25 January 2001 for which the employer must provide basic safety training, except for pensioners meeting the basic safety training conditions; flexi-job contracts for all other activities remain possible (pc124-cao-2026-10-15-flexi-jobs arts. 3 and 4, p-6f96d149865dec9f0607a729, p-7298866a6eadbe7abb337dc1, p-fd31282f00801ccb013ac038, p-8b0f6ed37977fcfbed76c1f2, p-d4e3db47c08c1d863046aa36). Its art. 2 states that this restriction is meant to apply as a collective agreement even without such a decree (p-2e2a59ea9e9e8f7313ec3eae, p-b58bca995ffbbcec12fc3f6e); whether the agreement has been made generally binding was not verified. Current force not certified.","Constitutional Court (see timing): the Justel notes under programme-act-2023-12-22 art. 194 (p-16aab71845c2bb6471a5eab9) record that Constitutional Court judgment 8/2025 of 30 January 2025 annulled art. 194 insofar as it makes art. 183, 2° (affiliated-company exclusion) apply to flexi-job contracts concluded before the Act's publication in the Belgian Official Gazette (29 December 2023), and judgment 66/2025 of 24 April 2025 did the same for art. 183, 3° (the T-3/T-4 rule). The judgments themselves are not archived.","The bill lacked the two exceptions that the statute has had since 1 July 2026; this record follows the statute. flexi-job-act-2015-11-16 art. 4, § 1 (p-d088062295acde267cf1a236; amendments marked as from the Act of 28 June 2026 art. 6, in force 1 July 2026, p-f6d788e72396472b37b7e3fc; confirmed by flexi-job-amendment-act-2026-06-28 art. 6, p-15ae8ac41759c97e83b5db08, which also replaces 'T-2' by 'T' in art. 4, § 3) adds them: the same-employer exclusion does not apply to agency workers as long as the agency does not place them with the same user both as agency worker and as flexi-job worker, and the affiliated-company exclusion does not apply where the worker already has a regular full-time job with that affiliated company or with one or more other companies.","Cross-check 2026-12-08 (guidance, not law): fod-waso-flexi-job-contract (p-b8f789237b07cf1cb8cb899f) describes the conditions as amended from 1 July 2026 in the same terms as flexi-job-act-2015-11-16 art. 4: 4/5 employment with one or more other employers in reference quarter T-3 (not required for pensioners, p-7148357db7f06282180cde17); in quarter T no flexi-job with an employer already employing the worker under another contractual or statutory relationship, except agency workers not placed with the same user both as agency worker and as flexi-job worker; no flexi-job in an undertaking affiliated with a company where the worker has a contract of 4/5 or more of a sector reference person, unless the worker is already employed full-time with one or more other undertakings; no flexi-job through an agency with a user where the worker already has an ordinary contract; no notice period or period covered by a termination or dismissal-compensation indemnity paid by the flexi employer; and no flexi-job in quarters T and T+1 after a reduction from full-time in T-4 to 4/5 in T-3. This agrees with the two exceptions stated in this record. The page's worked example still speaks of 'toegelaten sectoren' and the third quarter of 2023 and is outdated on scope. rsz-dmfa-flexi-scope (p-370723642dec6a3e1d4aba54) does not list PC 124 among the opt-outs; for PC 124 site work see the PC 124 agreement noted above. Current force not certified.","Cross-check 2026-12-08 (parliamentary procedure page, not law): chamber-dossier-56k1526-flexi-jobs-act-2026 records the government bill on various flexi-job provisions as Chamber document 56K1526/001, filed 8 May 2026 under the art. 74 unicameral procedure (p-278dc5ace3cc1fd22fd571e4), urgency granted 13 May 2026 and adopted in plenary on 18 June 2026 (p-368910e35beffac6bab3f6af; adopted text 56K1526/009, p-307e6574642d962e9335739c), with the law dated 28 June 2026 and published in the Belgian Official Gazette of 2 July 2026, no. 144 (p-278dc5ace3cc1fd22fd571e4). This matches the archived Justel header of flexi-job-amendment-act-2026-06-28 (publication 2 July 2026, entry into force 1 July 2026, p-340eec42def611541c272f09). Current force not certified.","Cross-check 2026-12-09 (explanatory memorandum and Council of State opinion, not law; chamber-doc-56-1526-001-flexi-job-bill p-87fddcd19e273ad6d024676e, p-7a7d65efdf7f72550d1bbf95): the bill's art. 6 has the wording of art. 6 of the Act of 28 June 2026 (agency-worker exception, full-time exception to the affiliated-company exclusion, 'T-2' replaced by 'T'), and amendments 1 and 4 (a new art. 6/1 on persons receiving incapacity benefits) were rejected. The memorandum explains 'reguliere voltijdse tewerkstelling' as employment with one or more other employers at least equal to a full-time job of a reference person of the sector, and says the exception also covers agency workers already placed full-time by the agency. The Council of State advised putting that meaning in the text; the Act did not, so the definition rests on preparatory works only and the term is unsettled in the statute itself. Current force not certified.","Cross-check 2026-12-10 (Chamber documents, not law, and the French Justel text): chamber-doc-56-1526-008-flexi-job-plenary-amendment holds plenary amendments nos. 5 to 13 (e.g. no. 5 on art. 7, passage p-2c66aab763b6653acfce34c7), and chamber-doc-56-1526-009-flexi-job-text-plenary (passage p-0e1ad64bc585d4ec8cc1dd22) states that the text adopted by the plenary on 18 June 2026 'is dezelfde als de artikelen aangenomen in eerste lezing door de commissie (DOC 56 1526/004)', so none of those amendments changed the adopted text (an inference: 009 does not mention the amendments). This agrees with the 2026-12-09 line above, which found art. 6 of the bill to be art. 6 of the Act of 28 June 2026; the comparison of the Dutch text of 004 with the Act is recorded in lk-da1ed738-1dc5-438b-9676-17b76ec29844, not in this file. The French text of the Act (flexi-job-amendment-act-2026-06-28-fr) has the same art. 9 ('électronique', passage p-210a60781a586bdcc912e095), art. 14 ('sur la base trimestrielle', passage p-d273d0aadd11f816970ce730) and art. 17 (in force on 1 July 2026, passage p-4a7a012a6f054270c79469b0). Current force not certified.","LR5 improvement 2026-12-11 (Boolean logic): the T-3/T-4 rule ('Personen die in T-3 4/5de van een voltijdse job van een referentiepersoon van de sector waarin de 4/5de tewerkstelling wordt gepresteerd werkten en in T-4 voltijds werkten, kunnen geen flexi-job uitoefenen in T en T+1', as consolidated in flexi-job-act-2015-11-16 p-d088062295acde267cf1a236; bill wording in chamber-55-3697-016 p-e7f5ea724aa03a6d17323d7a, e5 to e7) was filed under conditions, which made the same-employer and affiliated-company exclusions apply only after that history. The bill adds it as a separate sub-paragraph of art. 4, § 1 (bill art. 183, 3°; flexi-job-act-2015-11-16 art. 4, § 1, last sub-paragraph, p-d088062295acde267cf1a236), so it is now the third alternative exclusion in the action (a OR b OR c) and the conditions array is empty. The baseline 4/5 employment in T-3 required for any flexi-job is a separate eligibility condition of art. 4, § 1, recorded in the cross-check line above, not a condition of these exclusions. The record was not split: the three exclusions share one source passage pair and one annulment/amendment history already noted per exclusion."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"chamber-55-3697-016","passageId":"p-bd4844c9e4edad93d06c6c83","quote":"“a) n’est pas employé auparavant ou en plus dans le"},{"id":"e2","sourceId":"chamber-55-3697-016","passageId":"p-bd4844c9e4edad93d06c6c83","quote":"tutaire avec l’employeur pour lequel il exerce le flexi-job;”;"},{"id":"e3","sourceId":"chamber-55-3697-016","passageId":"p-bd4844c9e4edad93d06c6c83","quote":"“e) n’est pas employé par une entreprise affiliée,"},{"id":"e4","sourceId":"chamber-55-3697-016","passageId":"p-bd4844c9e4edad93d06c6c83","quote":"de travail pour un emploi d’au moins 4/5e d’un temps de"},{"id":"e5","sourceId":"chamber-55-3697-016","passageId":"p-e7f5ea724aa03a6d17323d7a","quote":"“Personen die in T-3 4/5de van een voltijdse job van"},{"id":"e6","sourceId":"chamber-55-3697-016","passageId":"p-e7f5ea724aa03a6d17323d7a","quote":"et ont travaillé à temps plein en T-4 ne peuvent pas"},{"id":"e7","sourceId":"chamber-55-3697-016","passageId":"p-e7f5ea724aa03a6d17323d7a","quote":"werkten, kunnen geen flexi-job uitoefenen in T en T+1.”."},{"id":"e8","sourceId":"flexi-job-act-2015-11-16","passageId":"p-d088062295acde267cf1a236","quote":"niet voorafgaandelijk, noch bijkomend is tewerkgesteld onder een andere arbeidsovereenkomst of statutaire aanstelling bij de werkgever bij wie hij de flexi-job uitoefent."},{"id":"e9","sourceId":"flexi-job-act-2015-11-16","passageId":"p-d088062295acde267cf1a236","quote":"Deze voorwaarde is niet van toepassing op uitzendkrachten voor zover het uitzendkantoor hen niet aan dezelfde gebruiker ter beschikking stelt als uitzendkracht en als flexi-jobwerknemer."},{"id":"e10","sourceId":"flexi-job-act-2015-11-16","passageId":"p-d088062295acde267cf1a236","quote":"niet is tewerkgesteld bij een onderneming die verbonden is, zoals gedefinieerd in artikel 1.20 van het Wetboek van Vennootschappen en Verenigingen, aan de onderneming waarbij men een arbeidsovereenkomst heeft voor een tewerkstelling van minimaal 4/5e van een voltijdse job van een referentiepersoon van de sector."},{"id":"e11","sourceId":"flexi-job-act-2015-11-16","passageId":"p-d088062295acde267cf1a236","quote":"De bepaling voorzien in het eerste lid, e), is evenwel niet van toepassing indien de werknemer die tewerkgesteld is bij een verbonden onderneming reeds een reguliere voltijdse tewerkstelling heeft bij die verbonden onderneming of bij één of meer andere, al dan niet verbonden ondernemingen."},{"id":"e12","sourceId":"flexi-job-act-2015-11-16","passageId":"p-d088062295acde267cf1a236","quote":"Personen die in T-3 4/5de van een voltijdse job van een referentiepersoon van de sector waarin de 4/5de tewerkstelling wordt gepresteerd werkten en in T-4 voltijds werkten, kunnen geen flexi-job uitoefenen in T en T+1."},{"id":"e13","sourceId":"flexi-job-act-2015-11-16","passageId":"p-f6d788e72396472b37b7e3fc","quote":"(3)<W 2023-12-22/06, art. 183, 014; Inwerkingtreding : 01-01-2024>"},{"id":"e14","sourceId":"flexi-job-act-2015-11-16","passageId":"p-f6d788e72396472b37b7e3fc","quote":"(4)<W 2026-06-28/03, art. 6, 019; Inwerkingtreding : 01-07-2026>"},{"id":"e15","sourceId":"programme-act-2023-12-22","passageId":"p-16aab71845c2bb6471a5eab9","quote":"in zoverre het ertoe leidt dat de artikelen 183, 2°, en 184 van die wet van toepassing zijn op flexi-jobarbeidsovereenkomsten gesloten vóór de bekendmaking van die wet in het Belgisch Staatsblad;"},{"id":"e16","sourceId":"programme-act-2023-12-22","passageId":"p-16aab71845c2bb6471a5eab9","quote":"in zoverre het ertoe leidt dat artikel 183, 3°, van die wet van toepassing is op flexi-jobarbeidsovereenkomsten gesloten vóór de bekendmaking van die wet in het Belgisch Staatsblad)"}]}
```

## lk-94810186-055a-4d8a-a7c7-746f658d6a32

- inputSha256: `308c592ae4e27c34c83950079c16ba2b234d5e78b76b54b52109edbfc786e6c7`
- dependencyDigests: `{}`
- passages: annual-holidays-laws-1971/p-854a518a695a7dc0d9d63e83 (context), annual-holidays-laws-1971/p-236b7dc551bd03967a8ef356 (cited), annual-holidays-laws-1971/p-117e1743ebdb58517a591beb (context), decree-law-1944-12-28-social-security-workers-fr/p-12b2555e2867fd05ad9698a0 (context), decree-law-1944-12-28-social-security-workers-fr/p-cf85679bcf39073977dd561e (cited), decree-law-1944-12-28-social-security-workers-fr/p-0ab24d4b209466e0e18d27b6 (context), social-security-principles-act-1981/p-06b89f17a6307951b405bd32 (context), social-security-principles-act-1981/p-ad8c4ad75043c7a378639488 (cited), social-security-principles-act-1981/p-b887e2b013bf7a148b829bc9 (cited), social-security-principles-act-1981/p-860b323202ab71e1337e612e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-94810186-055a-4d8a-a7c7-746f658d6a32","kind":"financial","title":"Annual holidays laws art. 65, para. 2: the 10.27% part of the holiday contribution may be disapplied by the King for employers paying into the construction workers' subsistence fund, which then transfers the amounts to the holiday-pay institution","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-laws-1971","passageId":"p-236b7dc551bd03967a8ef356","quote":"De Koning kan beslissen dat het deel van 10,27 %"},{"id":"e2","sourceId":"annual-holidays-laws-1971","passageId":"p-236b7dc551bd03967a8ef356","quote":"op de werkgevers die bijdrageplichtig zijn aan het Fonds voor bestaanszekerheid voor de arbeiders van de bouwnijverheid niet toepasselijk is, wanneer de aan dat fonds verschuldigde bijdrage bestemd is voor de toekenning van het dubbel vakantiegeld voor de tweede vakantieweek, het gewoon en het dubbel vakantiegeld voor de derde vakantieweek, het gewoon en het dubbel vakantiegeld voor de vierde vakantieweek"},{"id":"e3","sourceId":"annual-holidays-laws-1971","passageId":"p-236b7dc551bd03967a8ef356","quote":"In dat geval stort het fonds voor bestaanszekerheid aan de instelling die belast is met het betalen van het vakantiegeld aan de werknemers die bij de aan dit fonds bijdrageplichtige werkgevers waren tewerkgesteld, het bedrag van de werkelijk ge"},{"id":"e4","sourceId":"annual-holidays-laws-1971","passageId":"p-236b7dc551bd03967a8ef356","quote":"De Koning kan beslissen dat een deel van 8 % of van 6 %, begrepen in de jaarlijkse bijdrage van 10,27 %"},{"id":"e5","sourceId":"decree-law-1944-12-28-social-security-workers-fr","passageId":"p-cf85679bcf39073977dd561e","quote":"Une part de 10,27 p.c. comprise dans la cotisation de 16,27 p.c."},{"id":"e6","sourceId":"decree-law-1944-12-28-social-security-workers-fr","passageId":"p-cf85679bcf39073977dd561e","quote":"c) de 6 p.c. dans le cas vis"},{"id":"e7","sourceId":"decree-law-1944-12-28-social-security-workers-fr","passageId":"p-cf85679bcf39073977dd561e","quote":"relatif aux employeurs devant cotiser au Fonds de s"},{"id":"e8","sourceId":"decree-law-1944-12-28-social-security-workers-fr","passageId":"p-cf85679bcf39073977dd561e","quote":"(1)<L 2023-11-05/04, art. 13, 069; En vigueur : 01-04-2015>"},{"id":"e9","sourceId":"decree-law-1944-12-28-social-security-workers-fr","passageId":"p-cf85679bcf39073977dd561e","quote":"§ 2. Par dérogation au § 1er, le pourcentage de 16,27 p.c. est toutefois:"},{"id":"e10","sourceId":"decree-law-1944-12-28-social-security-workers-fr","passageId":"p-cf85679bcf39073977dd561e","quote":"d) de 16,10 p.c. à partir du second trimestre 2015; 15,92 p.c. à partir du 1er trimestre 2016; 15,88 p.c. à partir du 1er trimestre 2017; 15,84 p.c. à partir du 1er trimestre 2018."},{"id":"e11","sourceId":"social-security-principles-act-1981","passageId":"p-ad8c4ad75043c7a378639488","quote":"Het bijdragepercentage van 16,27 pct., bedoeld in de eerste zin, wordt vervangen als volgt :\n- 16,10 pct. vanaf het 2de kwartaal 2015;\n- 15,92 pct. vanaf het 1ste kwartaal 2016;\n- 15,88 pct. vanaf het 1ste kwartaal 2017;"},{"id":"e12","sourceId":"social-security-principles-act-1981","passageId":"p-b887e2b013bf7a148b829bc9","quote":"- 15,84 pct. vanaf het 1ste kwartaal 2018."},{"id":"e13","sourceId":"annual-holidays-laws-1971","passageId":"p-236b7dc551bd03967a8ef356","quote":"<W 2001-05-22/36, art. 8, 019; Inwerkingtreding : 01-01-2001>"},{"id":"e14","sourceId":"annual-holidays-laws-1971","passageId":"p-236b7dc551bd03967a8ef356","quote":"<KB 2002-11-05/43, art. 12, 022; Inwerkingtreding : 01-01-2003>"}],"actor":{"text":"The King; employers liable to contribute to the Subsistence Security Fund for construction workers (Fonds voor bestaanszekerheid voor de arbeiders van de bouwnijverheid).","evidenceIds":["e1","e2"]},"action":{"text":"The King may decide that the 10.27% contribution part (as a whole) does not apply to those employers; the subsistence fund then transfers the contributions actually collected for that part to the institution that pays holiday pay to their workers.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Only when the contribution owed to the construction fund is intended to grant the double holiday pay for the second week, ordinary and double pay for the third and fourth weeks and pay for other assimilated days (other than military service and strike).","evidenceIds":["e2"]}],"timing":[{"text":"Art. 65 has its wording from the Act of 22 May 2001 (art. 8, in force 1 January 2001); § 2 was amended by the royal decree of 5 November 2002 (art. 12, in force 1 January 2003), as shown in the Justel notes.","evidenceIds":["e13","e14"]}],"quantities":[{"text":"The annual holiday contribution is 10.27%; para. 1 contains a parallel general mechanism for parts of 8% or 6% for employers contributing to any subsistence fund.","evidenceIds":["e1","e4"]},{"text":"Art. 3, § 1, of the decree-law of 28 December 1944 (French consolidated text) places the 10.27% share within the contribution of art. 38, § 3, 8°, of the Act of 29 June 1981, which § 1 still names as 16.27%. By derogation, art. 3, § 2, d), brings that percentage to 16.10% from the second quarter of 2015, 15.92% from the first quarter of 2016, 15.88% from the first quarter of 2017 and 15.84% from the first quarter of 2018; art. 38, § 3, 8°, contains the same series. 16.27% is therefore no longer the general rate. By a separate derogation, art. 3, § 2, c), sets the percentage at 6% in the case of art. 65, § 2, of the holiday laws, for employers who must contribute to the construction workers' subsistence fund. Art. 3 in this wording was replaced by the Act of 5 November 2023 with effect from 1 April 2015.","evidenceIds":["e5","e9","e10","e11","e12","e6","e7","e8"]}],"limitations":["Justel consolidated Dutch text of the coordinated laws of 28 June 1971 as archived (text updated to 26 February 2026). Current consolidated version, later amendments, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Enabling provision: whether the King has used this power, by which royal decree and from when, is unknown here, and so is whether construction employers currently owe the 10.27% share to the RSZ in the ordinary way. Art. 3, § 2, c), of the decree-law of 28 December 1944 sets a 6% rate for the art. 65, § 2, case, but it is not itself the royal decree. The text does not say how the reductions of art. 3, § 2, d), affect that 6%, so the rate that applies to construction employers is not established here. The construction holiday fund's collection arrangements were not read. Contribution figures are those of the archived consolidations (decree-law: Justel French text updated to 9 June 2026; Dutch text not obtained). For Flie: the payroll export passes worked and absence days, not holiday pay amounts (product choice, not a conclusion from art. 65).","Art. 65 refers to the 10.27% share in art. 3, § 4, fourth paragraph, of the decree-law of 28 December 1944; in the archived text (decree-law-1944-12-28-social-security-workers-fr, French consolidated text updated to 9 June 2026) that share is in art. 3, § 1, as replaced by the Act of 5 November 2023 with effect from 1 April 2015.","A royal decree of 9 December 2026 (Belgian Official Gazette of 16 December 2026) that temporarily raises the general holiday contribution for manual workers from 1 January 2027, to 16.11% until 31 December 2033 and with the 10.27% share unchanged, is reported by secondary sources, not verified in the archive. Its effect on construction employers is unknown."]}
```

## lk-973f8ede-2f38-43e8-ab1d-c1164f78f106

- inputSha256: `2173b5e43a0bb33a1deec84cf40b82321bace878877b71603e0db834b8e75c3f`
- dependencyDigests: `{}`
- passages: cash-wage-payment-royal-decree-2015-12-26/p-c9377d0c3df0ab2ba98e7426 (cited), cash-wage-payment-royal-decree-2015-12-26/p-b293c82364029c9befa72259 (cited), cash-wage-payment-royal-decree-2015-12-26/p-71e84d16370dda74282c0e05 (cited), cash-wage-payment-royal-decree-2015-12-26/p-e99ab5c9a81a95298db07760 (cited), cash-wage-payment-royal-decree-2015-12-26/p-034f54f9117333a529829fbf (context), cash-wage-payment-royal-decree-2015-12-26/p-8495c8a99acb297e84839ffd (cited), cash-wage-payment-royal-decree-2015-12-26/p-b68f46e658f13d2b70ebc568 (context), cash-wage-payment-royal-decree-2015-12-26/p-abe1e10fe9a8f102dd41c3a6 (context), cash-wage-payment-royal-decree-2015-12-26/p-0d7fe93b1330172fe6517217 (cited), cash-wage-payment-royal-decree-2015-12-26/p-9762e98d70dd671202b612a6 (context), wage-protection-act-1965/p-9a4f50267df86829d05e29a9 (context), wage-protection-act-1965/p-5353c20c22bdd94021f8c712 (cited), wage-protection-act-1965/p-2fcae48411fa97c50374d329 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-973f8ede-2f38-43e8-ab1d-c1164f78f106","kind":"obligation","title":"Royal decree of 26 December 2015: a sectoral implicit agreement or custom on cash payment of wages counts only if notified in time (the notification period ended around 1 October 2016), not contested and published under that decree; cash payment ends two months after a published contestation or termination","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"cash-wage-payment-royal-decree-2015-12-26","passageId":"p-b293c82364029c9befa72259","quote":"Elke in het bevoegde paritair orgaan vertegenwoordigde organisatie beschikt over een termijn van twaalf maanden na de bekendmaking van de voornoemde wet van 23 augustus 2015"},{"id":"e2","sourceId":"cash-wage-payment-royal-decree-2015-12-26","passageId":"p-71e84d16370dda74282c0e05","quote":"beschikt over een termijn van zes maanden na de kennisgeving bedoeld in artikel 2 om het sectoraal impliciet akkoord te betwisten of het sectoraal gebruik te verwerpen"},{"id":"e3","sourceId":"cash-wage-payment-royal-decree-2015-12-26","passageId":"p-b293c82364029c9befa72259","quote":"De kennisgeving gebeurt aan de voorzitter van het paritair orgaan bij aangetekend schrijven."},{"id":"e4","sourceId":"cash-wage-payment-royal-decree-2015-12-26","passageId":"p-c9377d0c3df0ab2ba98e7426","quote":"Een impliciet akkoord of gebruik inzake de uitbetaling van het loon van hand tot hand in de sector dient te worden vastgesteld en bekendgemaakt overeenkomstig de procedure en de nadere regels als bepaald bij dit besluit."},{"id":"e5","sourceId":"cash-wage-payment-royal-decree-2015-12-26","passageId":"p-e99ab5c9a81a95298db07760","quote":"Bij gebrek aan een gemotiveerde negatieve reactie in de vorm en binnen de termijn als bedoeld in artikel 3"},{"id":"e6","sourceId":"cash-wage-payment-royal-decree-2015-12-26","passageId":"p-e99ab5c9a81a95298db07760","quote":"Het sectoraal impliciet akkoord of het sectoraal gebruik, evenals de beschrijving ervan, worden bekendgemaakt op de website van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg."},{"id":"e7","sourceId":"cash-wage-payment-royal-decree-2015-12-26","passageId":"p-c9377d0c3df0ab2ba98e7426","quote":"Het loon kan echter van hand tot hand worden uitbetaald, voor zover deze modaliteit is bepaald bij een in een paritair orgaan gesloten collectieve arbeidsovereenkomst, of door een impliciet akkoord of gebruik in de sector."},{"id":"e8","sourceId":"cash-wage-payment-royal-decree-2015-12-26","passageId":"p-71e84d16370dda74282c0e05","quote":"De uitbetaling van het loon van hand tot hand is niet meer toegestaan na verloop van een termijn van twee maanden te rekenen vanaf de dag van deze bekendmaking."},{"id":"e9","sourceId":"cash-wage-payment-royal-decree-2015-12-26","passageId":"p-8495c8a99acb297e84839ffd","quote":"kan een overeenkomstig artikel 4 vastgesteld en bekendgemaakt sectoraal impliciet akkoord of sectoraal gebruik opzeggen."},{"id":"e10","sourceId":"cash-wage-payment-royal-decree-2015-12-26","passageId":"p-8495c8a99acb297e84839ffd","quote":"De uitbetaling van het loon van hand tot hand is niet meer toegestaan na verloop van een termijn van twee maanden te rekenen vanaf de dag van deze bekendmaking."},{"id":"e11","sourceId":"cash-wage-payment-royal-decree-2015-12-26","passageId":"p-0d7fe93b1330172fe6517217","quote":"Inwerkingtreding : 29 januari 2016"},{"id":"e12","sourceId":"wage-protection-act-1965","passageId":"p-5353c20c22bdd94021f8c712","quote":"Wet van 23-08-2015 gepubliceerd op 01-10-2015\nGewijzigd artikel :5"}],"actor":{"text":"Organisations represented in the competent joint body, and its chair.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Within the notification period (now expired, see timing), an organisation represented in the joint body notifies the implicit agreement or custom, with a description, to the chair by registered letter; without a reasoned negative reaction the joint body takes note of it and it is published, with its description, on the website of the FOD WASO.","evidenceIds":["e4","e1","e5","e6","e3","e12"]},"conditions":[{"text":"A collective agreement concluded in a joint body does not need this procedure; it applies to an implicit agreement or a custom.","evidenceIds":["e7","e4"]}],"exceptions":[{"text":"Contestation: each represented organisation may contest the implicit agreement or reject the custom by a reasoned reaction within six months of the notification. That is published, and cash payment is no longer allowed two months after the day of publication.","evidenceIds":["e2","e8"]},{"text":"Termination: a represented organisation may later terminate a published implicit agreement or custom, with reasons. That is published, and cash payment is no longer allowed two months after the day of publication.","evidenceIds":["e9","e10"]}],"timing":[{"text":"Notification was possible only during twelve months after the publication of the Act of 23 August 2015. That Act was published on 1 October 2015 (amendment list of the archived Wage Protection Act of 12 April 1965), so the notification period ended around 1 October 2016; an implicit agreement or custom not notified by then can no longer be notified under this decree.","evidenceIds":["e1","e12"]},{"text":"In force since 29 January 2016 (Justel header).","evidenceIds":["e11"]}],"limitations":["Archived Justel text of the royal decree of 26 December 2015 (legislation; Belgian Official Gazette of 19 January 2016), arts. 1 to 5, read and cited. It implements art. 5, § 1, of the Act of 12 April 1965 on the protection of workers' wages, whose archived consolidation is cited only for the publication date of the Act of 23 August 2015. The text of the Act of 23 August 2015 itself is not archived. The passages have no recorded versionId. Later amendments, the authentic Belgian Official Gazette wording and current applicability were not verified.","The notices on the FOD WASO website are not archived, so whether an implicit agreement or custom was published for joint committee 124 is UNKNOWN.","Split on 23 December 2026 from lk-c20d2f0c-a3dc-4076-8657-4621c6776516; this record states only the procedure for a sectoral implicit agreement or custom on cash payment.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-c20d2f0c-a3dc-4076-8657-4621c6776516","evidenceIds":["e4"],"note":"Atomic successor: the procedure for a sectoral implicit agreement or custom on cash payment."}]}
```

## lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa

- inputSha256: `689588c5f5e27a10f3ba08f514f00ec4a6a7984d6aafd7dc8e85d398e7e622ac`
- dependencyDigests: `{"lk-46b2da9b-92ec-4930-9baa-4b136ed4cab9": "5b3da5bb56f23e40c00f44296e84088661a13d4cc20f1d28a51ca3c0f84c6799", "lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209": "741d90b5fc69f40bc1ccb0a2e806b5e5d018b20c88ed00632488414ab49c21c8"}`
- passages: fps-employment-basic-safety-training-faq/p-f9c63edca8bf0522ed2c58ea (context), fps-employment-basic-safety-training-faq/p-d8594a10ac16e820cd511150 (cited), fps-employment-basic-safety-training-faq/p-ac1a001ed672470a87c056fc (context), royal-decree-2001-01-25/p-919cede66e6cf5a677f21423 (context), royal-decree-2001-01-25/p-c991d05c6ff8dd53b9f60246 (cited), royal-decree-2001-01-25/p-7d9f59110285e28a51b491d7 (context), royal-decree-2001-01-25/p-17981b81b30bf843149fd866 (cited), royal-decree-2001-01-25/p-33cb258f1f8e074dfe7b2d65 (context), pc124-cao-2026-03-19-safety-refresher/p-c9c1dbb72ed187b97a391bc1 (context), pc124-cao-2026-03-19-safety-refresher/p-38c8db9108822a7fc4463fa5 (cited), pc124-cao-2026-03-19-safety-refresher/p-eb5fee3748cd0d2f04168e9f (context), pc124-cao-2026-03-19-safety-refresher/p-5493d6dd668d969204b44ab9 (cited), pc124-cao-2026-03-19-safety-refresher/p-9e1d23ab0625e152f92765f6 (cited), pc124-cao-2026-03-19-safety-refresher/p-0a46e497f255a8a6d76c7e5d (context), pc124-cao-2026-03-19-safety-refresher/p-0de4de82c43787c4fa7cfe2a (cited), pc124-cao-2026-03-19-safety-refresher/p-0456e8ae4afacef362f6435f (context), pc124-cao-2022-05-12-basic-safety/p-08c5b326d37ea8a81584a5f9 (cited), pc124-cao-2022-05-12-basic-safety/p-91124188e214001beb8fd084 (context), pc124-safety-cao-binding-2026-09-03/p-580f556e467b26436cc9acf9 (context), pc124-safety-cao-binding-2026-09-03/p-0ab7eb48116467c2e3840ec6 (cited), pc124-safety-cao-binding-2026-09-03/p-a794b47587c4b1359a0ba1e0 (context), pc124-safety-cao-binding-2026-09-03/p-09950557de83032859c83924 (cited), pc124-safety-cao-binding-2026-09-03/p-5dabd3bbccf46c2a792afb9f (context), pc124-safety-cao-binding-2026-09-03/p-c5490138f5b76d2b59951341 (cited), pc124-safety-cao-binding-2026-09-03/p-49ad5a807ce57d98bbe5bb28 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa","kind":"reference","title":"Basic safety training FAQ (guidance, not law) on repetition: art. 50bis § 3 of the royal decree of 25 January 2001 has the training repeated at regular intervals unless the employer shows that its workers' knowledge stays current, without a fixed rhythm; per the FAQ, a company that regularly trains its workers in safety (toolbox meetings, a yearly safety day or other trainings) need not repeat the basic module as such; for manual workers (arbeiders) of PC 124 employers the CAO of 19 March 2026 (declared generally binding) adds a refresher every 10 years from 1 April 2026, for which a new VCA diploma is an alternative","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-d8594a10ac16e820cd511150","quote":"Een ritme of termijn wordt daar niet expliciet opgeplakt maar het KB bepaalt wel het volgende: “De"},{"id":"e2","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-d8594a10ac16e820cd511150","quote":"werknemers regelmatig bijschoolt op het vlak van veiligheid (bv. via toolboxmeetings, een jaarlijkse"},{"id":"e3","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-d8594a10ac16e820cd511150","quote":"per se te laten herhalen."},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-c991d05c6ff8dd53b9f60246","quote":"De basisveiligheidsopleiding wordt op regelmatige tijdstippen herhaald, tenzij de werkgever kan aantonen dat de"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-17981b81b30bf843149fd866","quote":"De bepaling van artikel 50bis doet geen afbreuk aan de strengere regels of praktijken die van"},{"id":"e6","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-38c8db9108822a7fc4463fa5","quote":"\"Artil<el 11/1. § 1. Vanaf 1 april 2026 zijn de"},{"id":"e7","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-5493d6dd668d969204b44ab9","quote":"(basis)veiligheidsopleiding moet elke 10 jaar"},{"id":"e8","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-9e1d23ab0625e152f92765f6","quote":"van de (basis) veiligheidsopleiding uiterlijk op 31"},{"id":"e9","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-9e1d23ab0625e152f92765f6","quote":"december 2035 plaatsvinden. Vervolgens"},{"id":"e10","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-0de4de82c43787c4fa7cfe2a","quote":"§ 4. Het behalen van een nieuw VCA-diploma"},{"id":"e11","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-0de4de82c43787c4fa7cfe2a","quote":"geldt eveneens als alternatief voor de verplichte"},{"id":"e12","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-9e1d23ab0625e152f92765f6","quote":"paragraaf die na 31 maart 2026 in de sector"},{"id":"e13","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-9e1d23ab0625e152f92765f6","quote":"uiterlijk 10 jaar na hun intrede in de sector."},{"id":"e14","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-08c5b326d37ea8a81584a5f9","quote":"het Bouwbedrijf ressorteren en op de arbeiders die"},{"id":"e15","sourceId":"pc124-safety-cao-binding-2026-09-03","passageId":"p-0ab7eb48116467c2e3840ec6","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 mei 2022 over de basisveiligheidsopleidingen."},{"id":"e16","sourceId":"pc124-safety-cao-binding-2026-09-03","passageId":"p-09950557de83032859c83924","quote":"Publicatie van 28 september 2026"},{"id":"e17","sourceId":"pc124-safety-cao-binding-2026-09-03","passageId":"p-c5490138f5b76d2b59951341","quote":"Zij treedt in werking op 1 april 2026."},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"Employers of workers who followed the basic safety training.","evidenceIds":["e1","e4"]},"action":{"text":"Per the FAQ, the decree sets no fixed rhythm or term for repeating the training; a company that regularly trains its workers in safety (for example toolbox meetings or a yearly safety day) need not repeat the basic module as such. Binding text (art. 50bis § 3, second paragraph): the training is repeated at regular intervals unless the employer can show that its workers' knowledge stays current through regular or continuous training and information and practical experience.","evidenceIds":["e1","e2","e3","e4"]},"exceptions":[{"text":"Art. 50ter keeps stricter sector rules in force. For manual workers (arbeiders) within art. 1 of the PC 124 basic safety training agreement of 12 May 2022, art. 11/1 inserted by the CAO of 19 March 2026 requires a refresher of the (basic) safety training every 10 years from 1 April 2026; obtaining a new VCA diploma also counts as an alternative to the mandatory refresher (art. 11/1 § 4). Workers exempted under art. 6 of the 2022 agreement have their first refresher by 31 December 2035 at the latest if they entered the sector before 1 April 2026, and at the latest 10 years after entering the sector if they enter after 31 March 2026 (details in the target record). The FAQ version of 2 June 2026 does not mention it, so the FAQ's 'no fixed rhythm' does not hold for these PC 124 workers.","evidenceIds":["e5","e6","e7","e8","e9","e10","e11","e12","e13","e14"]}],"timing":[{"text":"PC 124: a refresher every 10 years from the date on the training attestation, or a new VCA diploma instead; art. 6 workers: first refresher by 31 December 2035 at the latest if they entered the sector before 1 April 2026, at the latest 10 years after entry if they enter after 31 March 2026.","evidenceIds":["e7","e8","e9","e10","e11","e12","e13"]},{"text":"General binding force: the agreement (199090/CO/124) was made generally binding by the royal decree of 3 September 2026 (Belgian Official Gazette of 28 September 2026), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 April 2026, less than a year before 28 September 2026, so it is generally binding from 1 April 2026.","evidenceIds":["e15","e16","e17","e18"]}],"limitations":["Source of the repetition answer: FOD WASO 'Vragen en antwoorden in verband met het KB basisveiligheidsopleiding', version of 2 June 2026 (archived PDF). This is guidance by the federal public service, not law and not a legal duty in itself; it interprets arts. 50bis to 50septies of the royal decree of 25 January 2001 (inserted by the royal decree of 7 April 2023, in force 15 April 2023; see the P1-059 propositions on those articles). Current force on 8 December 2026 not certified.","The PC 124 agreement of 19 March 2026 (199090/CO/124) was declared generally binding by royal decree of 3 September 2026 (archived as pc124-safety-cao-binding-2026-09-03, Official Gazette 28 September 2026); quotes come from the deposited copy, whose extraction keeps OCR errors such as 'Artil<el'. The start of the general binding force is in the timing claims.","For Flie: toolbox meetings and safety days could be recorded as training events per worker, and for PC 124 workers the attestation date could drive a refresher reminder for the office; Flie does not decide whether the evidence suffices and never blocks check-in on it.","The composite record lk-8b0159bb-0596-4ddf-a20c-7eb2dc38bf74, from which this claim is split, is history only.","The PC 124 exception covers manual workers ('arbeiders', art. 1 of the 2022 agreement), including the new-VCA-diploma alternative of art. 11/1 § 4 and the first-refresher rule for art. 6 workers who enter after 31 March 2026. The refresher's content and minimum duration (art. 11/2) are recorded in lk-56637bd9-12f9-4482-8997-b5c8009cb75e, not here.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8b0159bb-0596-4ddf-a20c-7eb2dc38bf74","evidenceIds":["e1","e2","e3"],"note":"Independently amendable claim taken out of the historical composite record, with its original evidence."},{"type":"DEPENDS_ON","target":"lk-46b2da9b-92ec-4930-9baa-4b136ed4cab9","evidenceIds":["e4"],"note":"The binding repetition rule of art. 50bis § 3, second paragraph, is recorded in the target; this record holds the FAQ's reading of it."},{"type":"DEPENDS_ON","target":"lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13"],"note":"The PC 124 ten-yearly refresher, its start date and transitional deadline are recorded in the target."}]}
```

## lk-a19ef8e2-a0e9-4ec5-80e2-8b6f7c025204

- inputSha256: `34bbbbd2b3627ea2c05e45abc47a3d058ea754ea836ade2ec0691f5790ea00d2`
- dependencyDigests: `{}`
- passages: joint-committees-royal-decree-1978-07-05/p-4fce7332db1b891ec9638fa3 (context), joint-committees-royal-decree-1978-07-05/p-099029947e73c2df4240957d (cited), joint-committees-royal-decree-1978-07-05/p-330d24306aef1e574e5d64db (context), joint-committees-royal-decree-1978-07-05/p-99f071de0f1f3e4e2a77b531 (context), joint-committees-royal-decree-1978-07-05/p-c4853f5050fa1c3503282af3 (cited), joint-committees-royal-decree-1978-07-05/p-ab82b7d3c741c795ad0fdce5 (context), joint-committees-royal-decree-1978-07-05/p-cd252bf94ee90b30bcd5f586 (cited), joint-committees-royal-decree-1978-07-05/p-c93f1bff823d20c04497c800 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a19ef8e2-a0e9-4ec5-80e2-8b6f7c025204","kind":"definition","title":"Joint Committee for metal, machine and electrical construction: manual workers of undertakings mainly working metal and similar materials where this requires techniques or knowledge specific to that industry","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-099029947e73c2df4240957d","quote":"Inwerkingtreding : 7 augustus 1978"},{"id":"e2","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"1. Voor de werknemers die hoofdzakelijk handarbeid verrichten en hun werkgevers :"},{"id":"e3","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"fabriceren, verwerken, bewerken, ineenzetten of slechts"},{"id":"e4","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"dezer verrichtingen uitvoeren wanneer de aanwending van deze materialen, technieken of kennis vereist eigen aan de metaal-, machine- en elektrische bouw, alsook de studiebureaus die hiermee verband houden"},{"id":"e5","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"_ bouw, montage en controle van bruggen, gebinten en liften;"},{"id":"e6","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-cd252bf94ee90b30bcd5f586","quote":"_ fabricage van elementen voor verluchtings- en luchtbehandelingsinstallaties;"},{"id":"e7","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-cd252bf94ee90b30bcd5f586","quote":"_ installaties voor waterbehandeling, inbegrepen de waterzuiveringsinstallaties (het elektromechanisch gedeelte);"},{"id":"e8","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"en de ondernemingen waarvan de hoofdactiviteit bestaat uit opslag en/of distributie van grondstoffen, goederen of producten"},{"id":"e9","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"wanneer deze logistieke activiteiten een onlosmakelijk onderdeel vormen van een productieactiviteit"},{"id":"e10","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"In tegenstelling tot vorig lid, behoren niet tot het bevoegdheidsgebied van het Paritair Comité voor de metaal-, machine- en elektrische bouw, (...), de ondernemingen die onder de bevoegdheid vallen van het Paritair Comité voor het havenbedrijf, de ondernemingen die als hoofdactiviteit de metaalhandel hebben en de ondernemingen behorend tot het bevoegdheidsgebied van het Paritair Comité van de scheikundige nijverheid en wiens activiteit bestaat in distributie van scheikundige producten."},{"id":"e11","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"<KB 2003-01-10/33, art. 1, 008; Inwerkingtreding : 01-02-2003>"},{"id":"e12","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"<KB 2007-05-07/38, art. 1, 1°, 010; Inwerkingtreding : 10-06-2007>"},{"id":"e13","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"<KB 2007-05-07/38, art. 1, 2°, 010; Inwerkingtreding : 10-06-2007>"},{"id":"e14","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"en in elke andere vervangingsstof"},{"id":"e15","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-cd252bf94ee90b30bcd5f586","quote":"(de ondernemingen, met uitzondering van deze die ressorteren onder het Paritair Comité voor het bouwbedrijf, waarvan de hoofdactiviteit bestaat uit :\n- het verhuren van diensten en/of materieel voor het uitvoeren van allerlei hijswerken;\n- het uitvoeren van allerlei hijswerken.)"},{"id":"e16","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"(- de fabricage en tevens het plaatsen van metalen schrijnwerk , met uitzondering van de ondernemingen die met eigen personeel de plaatsing van meer dan de helft van hun jaarlijkse productie verrichten en op voorwaarde dat die plaatsing op de werven meer dan 35 pct. van de door het geheel van de werklieden van de onderneming gewerkte uren vereist;)"},{"id":"e17","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-cd252bf94ee90b30bcd5f586","quote":"<KB 1991-12-12/32, art. 1, 005; Inwerkingtreding : 30-12-1991>"}],"actor":{"text":"Joint Committee for metal, machine and electrical construction (art. 1, § 1, 1).","evidenceIds":["e2"]},"action":{"text":"Covers manual workers of undertakings that mainly make, process, work or assemble elements in ferrous and non-ferrous metal, precious metal, plastics, composites or any other substitute material (or carry out only one of these operations) where the use of these materials requires techniques or knowledge specific to metal, machine and electrical construction, and related design offices, and also undertakings whose main activity is storage or distribution of raw materials, goods or products on behalf of undertakings under this committee or of foreign-based manufacturers of metal products, machines, electrical or electronic equipment or means of transport, when these logistics activities are an inseparable part of a production activity, and undertakings whose main activity is hiring out services or equipment for lifting work or carrying out lifting work; examples include making and fitting metal joinery, building, assembling and inspecting bridges, trusses and lifts, making ventilation and air-treatment elements, and the electromechanical part of water-treatment installations.","evidenceIds":["e3","e4","e5","e6","e7","e8","e9","e14","e15","e16"]},"exceptions":[{"text":"Contrary to the definition, the committee does not cover undertakings under the joint committee for the port sector, undertakings whose main activity is metal trade, or undertakings under the joint committee for the chemical industry whose activity is the distribution of chemical products.","evidenceIds":["e10"]},{"text":"Lifting undertakings that fall under the Joint Committee for construction (see lk-972c3047-b518-4d5f-8afe-192a94863fa6).","evidenceIds":["e15"]},{"text":"Making and fitting metal joinery is not covered for undertakings whose own staff fit more than half of the yearly production, where fitting on sites takes more than 35% of the hours worked by all the undertaking's manual workers (see lk-957d083e-260c-4089-bbe2-5cffb2587554).","evidenceIds":["e16"]}],"timing":[{"text":"Decree in force 7 August 1978.","evidenceIds":["e1"]},{"text":"The logistics extension and the exclusion paragraph of art. 1, § 1, 1 carry amendment markers of the royal decree of 10 January 2003 (art. 1, in force 1 February 2003) and of the royal decree of 7 May 2007 (art. 1, 1° and 2°, in force 10 June 2007); the consolidation does not say which words each decree inserted.","evidenceIds":["e11","e12","e13"]},{"text":"The lifting clause carries the marker of the royal decree of 12 December 1991, in force 30 December 1991.","evidenceIds":["e17"]}],"limitations":["Research package rq-adbc522a470c8578829b5f68f15146aa; reading of the royal decree of 5 July 1978 setting up certain joint committees (Gazette 28 July 1978, numac 1978070501), Justel consolidated text updated to 17 March 2015.","Archived metadata: entry into force 7 August 1978; latest amendment shown in force 15 August 2014. Later changes not verified; current applicability is unverified. Committee numbers (111, 116, 207, 209) do not appear in the text.","Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. For this committee the text looks at what the undertaking mainly does ('hoofdzakelijk') and at the worker category, which this text alone cannot establish for a given company; other scope decrees can use another test. The main activity alone does not settle the border with PC 124: art. 1 of the royal decree of 4 March 1975 attaches PC 124 to an undertaking's 'normal' (gewone) activities and does not define that term; according to the FOD WASO page on the competent joint committee (guidance, not law; see lk-32ead0a0-8118-493b-ad1b-e234c970064b) a normal activity excludes an occasional activity but need not be the main activity.","The example list is long; only construction-adjacent items are summarised.","Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions.","LR5 improvement 2026-12-11: added the express exclusion of port-committee undertakings, metal traders and chemical-committee distributors as an exception, the storage and distribution extension to the action, and the 2003 and 2007 amendment dates to the timing, all from p-c4853f5050fa1c3503282af3. The '(...)' in the exclusion paragraph marks words removed by an amendment that the consolidation does not show. Amendments after the archived consolidation (updated to 17 March 2015) are unverified.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from joint-committees-royal-decree-1978-07-05 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","The lifting clause, the metal-joinery boundary and \"any other substitute material\" are part of the archived text of art. 1, § 1, 1; the lifting clause is also recorded in lk-972c3047-b518-4d5f-8afe-192a94863fa6 and the metal-joinery boundary in lk-957d083e-260c-4089-bbe2-5cffb2587554."]}
```

## lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45

- inputSha256: `d131d036c7a046754cff51519d04e6064428980e8aee07da9587ea427183aa48`
- dependencyDigests: `{}`
- passages: constructiv-statutes-cao-2016/p-cb8c96eaf2c2fdf5a73fa4d2 (context), constructiv-statutes-cao-2016/p-fd789a0d37a62ef7fddcb624 (cited), constructiv-statutes-cao-2016/p-2a871ff6d1e2bc50489419c8 (cited), constructiv-statutes-cao-2016/p-a87b4e59f736235def3aa39f (context), pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution/p-bd6e71ea3892b096e1166bd2 (cited), pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution/p-47fd283ef72a6d1286e832cb (cited), pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution/p-e6e090a2fe34a6d408c84186 (cited), pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution/p-18c4f2daec81123e2e6acfac (cited), pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution/p-61ed627d52f6cd5d0651970d (cited), constructiv-statutes-cao-2016/p-684397030b681d19795b0ccb (context), constructiv-statutes-cao-2016/p-e5a147b874f611703a4082a7 (cited), constructiv-statutes-cao-2016/p-6a63f2ab013b8268ceac5ef5 (context), constructiv-statutes-cao-2016/p-9038edb5d8182f1d4d83f28b (context), constructiv-statutes-cao-2016/p-2fdfba92833b0ebbe21c9624 (cited), constructiv-statutes-cao-2016/p-4f97826d90cc980fe9736584 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-6ee9b98ca4e33f7e140a7fb4 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-ad41b42967da3c1081679444 (cited), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-dbcd90176cb96568fdda19c1 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-709f2f04ea5fa5326245041c (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-47214855143fd3676d202ff0 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-b6560837f44889b97e619711 (cited), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-4e7c30784d3b74ed24b6d0ab (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-513fbebe137d3401f59a5072 (cited), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-6b5a167b51b51c7924a42bb4 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-8ff9d35300c0a405aa66fdd8 (cited), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-bcd089dfdbbc01f8287841ea (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-90e1cd85c384c02939c518f5 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-e1b32dab4b0c2f889f679ca8 (cited), pc124-cao-2026-07-02-constructiv-quarterly-contribution/p-d40e8a15300180b0b00efc1b (cited), pc124-cao-2026-07-02-constructiv-quarterly-contribution/p-a356c9a92c141a3ac4a71af0 (cited), pc124-cao-2026-07-02-constructiv-quarterly-contribution/p-9ff6ca824a03ef8812c10586 (cited), pc124-cao-2026-07-02-constructiv-quarterly-contribution/p-10a9a851e82505ae44d8c3c3 (cited), pc124-cao-2026-07-02-constructiv-quarterly-contribution/p-6068a94df33a27ffa5b1bbd4 (cited), pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment/p-38a56466fc65fbb00296653d (context), pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment/p-0233d0f860b963e638b68827 (cited), pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment/p-997f6c83a77691569a1ea9dd (context), pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment/p-605b714affdd3ccb5f8e105a (context), pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment/p-372f921645dd7555416b39d1 (cited), pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment-binding-royal-decree-2018-06-27/p-4b9072ab2add3a4118dd8be5 (context), pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment-binding-royal-decree-2018-06-27/p-3888a896ddacec7966480d4b (cited), pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment-binding-royal-decree-2018-06-27/p-6387241a269c4787a409ddcc (context), pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05/p-1c03b2465496a3f867e6b7fd (context), pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05/p-54a45c9dc22841b49021946f (cited), pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05/p-afa9a84d7aecffce3f4adb75 (cited), pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05/p-73028e25d3470d107b9f827f (cited), pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05/p-9a01d73c435a55d7399d46ee (context), pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05/p-3298a2af99686c98c6c4200a (context), pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05/p-8206f6ad6663c1d3fcea4358 (cited), pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05/p-91bac9621be7294ddc7e3267 (context), pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05/p-f6bf56e29a45eb6bc72129e8 (context), pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05/p-276cbb6470dfe3c3ab7bc5dc (cited), pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05/p-fb5620e5abe2f0012dcc7640 (context), pc124-cao-2006-02-09-fbz-contribution/p-a62aae002e3b01b86450b873 (context), pc124-cao-2006-02-09-fbz-contribution/p-e2ae9596a79c95bbe4ce20b7 (cited), pc124-cao-2006-02-09-fbz-contribution/p-4d18492c68a21af2dc5df3ff (context), pc124-cao-2016-06-30-constructiv-safety-contribution/p-658393c52a655724b3ef3091 (context), pc124-cao-2016-06-30-constructiv-safety-contribution/p-e5838106bfbd8fb683759b34 (cited), pc124-cao-2016-06-30-constructiv-safety-contribution/p-acf4ef56f163ec57aaf8c09c (cited), pc124-cao-2016-06-30-constructiv-safety-contribution/p-8effa67031887c851425994d (context), pc124-cao-2016-06-30-constructiv-safety-contribution/p-13426106ac224b727c8a9f15 (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45","kind":"financial","title":"Constructiv contribution amounts are set by generally binding agreements and fund listed benefits","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"constructiv-statutes-cao-2016","passageId":"p-fd789a0d37a62ef7fddcb624","quote":"koninklijk besluit algemeen verbindend verklaarde"},{"id":"e2","sourceId":"constructiv-statutes-cao-2016","passageId":"p-fd789a0d37a62ef7fddcb624","quote":"Het gaat om het bedrag van:"},{"id":"e3","sourceId":"constructiv-statutes-cao-2016","passageId":"p-2a871ff6d1e2bc50489419c8","quote":"4a de bijdrage ter financiering van de bij artikel 4 § 4 des cotisations servant au financement de"},{"id":"e4","sourceId":"constructiv-statutes-cao-2016","passageId":"p-2a871ff6d1e2bc50489419c8","quote":"50 de bijdrage ter financiering van het bij artikel 4 § 50 des cotisations servant au financement des"},{"id":"e5","sourceId":"constructiv-statutes-cao-2016","passageId":"p-2a871ff6d1e2bc50489419c8","quote":"6 de forfaitaire bijdrage ter financiering van de"},{"id":"e6","sourceId":"pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution","passageId":"p-bd6e71ea3892b096e1166bd2","quote":"Neerlegging-Dépôt: 20/05/2026\n' Regist.-Enregistr.: 11/06/2026\nN°: 200169/CO/124"},{"id":"e7","sourceId":"pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution","passageId":"p-47fd283ef72a6d1286e832cb","quote":"Ze stelt, in uitvoering van artikel 4 van de Elle fixe, en exécution de l’article 4 de la\ncollectieve arbeidsovereenkomst van 3 juni convention collective de travail du 3 juin 2004\n2004 tôt vaststelling van de forfaitaire bijdrage fixant la cotisation forfaitaire due au fonds de\naan het fonds voor bestaanszekerheid Con­ sécurité d'existence Constructiv (numéro\nstructiv (registratienummer: 72150/CO/124), d’enregistrement: 72150/CO/124), le montant\nhet kwartaalbedrag vast van de forfaitaire trimestriel de la cotisation forfaitaire pour le 3ième\nbijdrage voor het 3e kwartaal van 2026."},{"id":"e8","sourceId":"pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution","passageId":"p-e6e090a2fe34a6d408c84186","quote":"Artikel 2. Het kwartaalbedrag van de forfaitaire Article 2. Le montant trimestriel de la cotisation\nbijdrage is voor het 3e kwartaal van 2026 forfaitaire pour le 3ième trimestre de 2026 est fixé\nvastgesteld op: à:\nCategorie A B C D Catégorie\nKengetal-bouw 024 / 224 054 / 254 044 / 244 026 / 226 Indice-construction\n644,00 633,00 633,00 553,00\n3e kwartaal 2026 3ième trimestre 2026\nEUR EUR EUR EUR"},{"id":"e9","sourceId":"pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution","passageId":"p-18c4f2daec81123e2e6acfac","quote":"Artikel 3. In afwijking op artikel 2 gelden de Article 3. Par dérogation à l'article 2, les\nvolgende bedragen voor de arbeiders die na 30 montants suivants sont d'application pour les\njuni 2007 in dienst getreden zijn en die op het ouvriers engagés après le 30 juin 2007 et qui, au\nogenblik van de eerste indiensttreding bij de moment du premier engagement chez\nbetrokken werkgever de leeftijd van 25 jaar nog l'employeur concerné, n'ont pas encore atteint\nniet hebben bereikt: l'âge de 25 ans:\nCategorie A B C D Catégorie\nKengetal-bouw 024 / 224 054 / 254 044 / 244 026 / 226 Indice-construction\n444,00 433,00 433,00 353,00\n3e kwartaal 2026 3ième trimestre 2026\nEUR EUR EUR EUR\nDe bedragen vermeld in dit artikel zijn enkel van Les montants mentionnés au présent article\ntoepassing in het kwartaal van de eerste sont uniquement d'application pour le trimestre\nindiensttreding bij de betrokken werkgever en de du premier engagement chez l'employeur\ndaaropvolgende 7 kwartalen. Daarna gelden de concerné et les 7 trimestres qui suivent. Ensuite\nbedragen vermeld in artikel 2. les montants mentionnés à l'article 2 sont\nd'application."},{"id":"e10","sourceId":"pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution","passageId":"p-61ed627d52f6cd5d0651970d","quote":"Artikel 4. Deze collectieve arbeidsovereen- Article 4. La présente convention collective de\nkomst is gesloten voor een bepaalde duur. Ze travail est conclue pour une durée déterminée.\ntreedt in werking op 1 juli 2026 en houdt op van Elle entre en vigueur le 1er juillet 2026 et expire le\nkracht te zijn op 30 september 2026. 30 septembre 2026."},{"id":"e11","sourceId":"constructiv-statutes-cao-2016","passageId":"p-e5a147b874f611703a4082a7","quote":"§ 2. De inning en de invordering van de bijdrage § 2. La perception et le recouvrement de la\nbedoeld in artikel 29, 6 wordt verricht volgens de\n0\ncotisation visée à l'article 29, 6 est effectuée selon\n0\nmodaliteiten vastgesteld bij een bij koninklijk besluit les modalités fixées par une convention collective\nalgemeen verbindend verklaarde collectieve de travail rendue obligatoire par arrêté royal fixant\narbeidsovereenkomst tot vaststelling van de la cotisation forfaitaire due au Fonds de sécurité"},{"sourceId":"constructiv-statutes-cao-2016","passageId":"p-2fdfba92833b0ebbe21c9624","quote":"treedt in werking op 1 oktober 2016 en wordt entre en vigueur le 1er octobre 2016 et est conclue","id":"e12"},{"id":"e13","sourceId":"constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11","passageId":"p-ad41b42967da3c1081679444","quote":"Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage\ndu 30 juin 2016, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 30 juni 2016,\nparitaire de la construction, relative à la modification et la coordination gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de\ndes statuts du ″Fonds de sécurité d’existence des ouvriers de la wijziging en de coördinatie van de statuten van het ″Fonds voor\nconstruction - fbz-fse Constructiv″ dans le cadre de l’intégration des bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse\nfonds sectoriels. Constructiv″ in het kader van de integratie van de sectorfondsen."},{"id":"e14","sourceId":"constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11","passageId":"p-709f2f04ea5fa5326245041c","quote":"MONITEUR BELGE — 07.09.2017 — BELGISCH STAATSBLAD 82473"},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e16","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-b6560837f44889b97e619711","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de statuten van het fonds voor bestaanszekerheid \"Constructiv\"."},{"id":"e17","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-513fbebe137d3401f59a5072","quote":"Inhoudstafel van 18 december 2026"},{"id":"e18","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-8ff9d35300c0a405aa66fdd8","quote":"Artikel 4, § 1 van de statuten van Constructiv wordt aangevuld met een punt 16° dat als volgt luidt :\n\"16° een aanvullende vergoeding ten voordele van de arbeiders in een landingsbaan.\""},{"id":"e19","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-e1b32dab4b0c2f889f679ca8","quote":"De als bijlage opgenomen wijziging treedt in werking op 1 januari 2026."},{"sourceId":"pc124-cao-2026-07-02-constructiv-quarterly-contribution","passageId":"p-d40e8a15300180b0b00efc1b","quote":"Neerlegging-Dépôt: 09/07/2026\nRegist-Enregistr.: 16/07/2026\nN°: 200905/CO/124","id":"e20"},{"sourceId":"pc124-cao-2026-07-02-constructiv-quarterly-contribution","passageId":"p-9ff6ca824a03ef8812c10586","quote":"Artikel 2. Het kwartaalbedrag van de forfaitaire Article 2. Le montant trimestriel de la cotisation\nbijdrage is voor het 4e kwartaal van 2026 forfaitaire pour le 4ième trimestre de 2026 est fixé\nvastgesteld op: à:\nCategorie A B C D Catégorie\nKengetal-bouw 024 / 224 054 / 254 044 / 244 026 / 226 Indice-construction\n644,00 633,00 633,00 553,00\n4e kwartaal 2026 4ième trimestre 2026\nEUR EUR EUR EUR","id":"e21"},{"sourceId":"pc124-cao-2026-07-02-constructiv-quarterly-contribution","passageId":"p-10a9a851e82505ae44d8c3c3","quote":"Artikel 3. In afwijking op artikel 2 gelden de Article 3. Par dérogation à l'article 2, les\nvolgende bedragen voor de arbeiders die na 30 montants suivants sont d'application pour les\njuni 2007 in dienst getreden zijn en die op het ouvriers engagés après le 30 juin 2007 et qui, au\nogenblik van de eerste indiensttreding bij de moment du premier engagement chez\nbetrokken werkgever de leeftijd van 25 jaar nog l'employeur concerné, n'ont pas encore atteint\nniet hebben bereikt: l'âge de 25 ans:\nCategorie A B C D Catégorie\nKengetal-bouw 024 / 224 054 / 254 044 / 244 026 / 226 Indice-construction\n444,00 433,00 433,00 353,00\n4e kwartaal 2026 4ième trimestre 2026\nEUR EUR EUR EUR\nDe bedragen vermeld in dit artikel zijn enkel van Les montants mentionnés au présent article\ntoepassing in het kwartaal van de eerste sont uniquement d'application pour le trimestre\nindiensttreding bij de betrokken werkgever en de du premier engagement chez l'employeur\ndaaropvolgende 7 kwartalen. Daarna gelden de concerné et les 7 trimestres qui suivent. Ensuite\nbedragen vermeld in artikel 2. les montants mentionnés à l'article 2 sont\nd'application.","id":"e22"},{"sourceId":"pc124-cao-2026-07-02-constructiv-quarterly-contribution","passageId":"p-6068a94df33a27ffa5b1bbd4","quote":"Artikel 4. Deze collectieve arbeidsovereen- Article 4. La présente convention collective de\nkomst is gesloten voor een bepaalde duur. Ze travail est conclue pour une durée déterminée.\ntreedt in werking op 1 oktober 2026 en houdt op Elle entre en vigueur le 1er octobre 2026 et expire\nvan kracht te zijn op 31 december 2026. Le 31 décembre 2026.","id":"e23"},{"sourceId":"pc124-cao-2026-07-02-constructiv-quarterly-contribution","passageId":"p-a356c9a92c141a3ac4a71af0","quote":"en op de paritaire de la Construction et aux ouvriers qu'ils\narbeiders die zij tewerkstellen, alsook op de occupent, ainsi qu'aux agences d'intérim pour\nuitzendkantoren voor de arbeiders die zij ter les ouvriers qu’elles mettent à la disposition des\nbeschikking stellen van de werkgevers die onder employeurs qui ressortissent à la Commission\nhet Paritair Comité voor het Bouwbedrijf paritaire de la Construction.\nressorteren.","id":"e24"},{"sourceId":"pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment","passageId":"p-0233d0f860b963e638b68827","quote":"2003, worden voor de berekening van de forfaitaire formules pour le calcul de la fraction des\nbijdrage de formules voor de berekening van de prestations IJ sont, pour le calcul de la cotisation\nprestatiebreuk IJ als volgt aangepast: forfaitaire, adaptées comme suit:\nVoor de tewerkstellingen die uitsluitend in Pour les occupations qui sont exclusivement\ndagen worden aangegeven, wordt de factor 'X' déclarées en jours, le facteur 'X' de la formule\nin de formule voor de berekening van de pour le calcul de la fraction des prestations IJ,\nprestatiebreuk IJ verhoogd met alle andere est augmenté de tous les autres jours déclarés\ndagen aangegeven als prestatiegegeven in de comme données relatives aux prestations dans\nDmfA, met inbegrip van de dagen gedekt door","id":"e25"},{"sourceId":"pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment","passageId":"p-372f921645dd7555416b39d1","quote":"Artikel 5. Met uitzondering van de bepalingen van Article 5. A l'exception des dispositions du\nhoofdstuk 3, wordt deze cao gesloten voor een chapitre 3, la présente CCT est conclue pour une\nonbepaalde duur en treedt in werking op 1 januari . durée indéterminée et entre en vigueur le t'\"\n2017. Ze heeft dezelfde opzeggingsmodaliteiten janvier 2017. Elle a des modalités de préavis\nals de cao die ze wijzigt. identiques à la CCT qu'elle modifie.","id":"e26"},{"sourceId":"pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment-binding-royal-decree-2018-06-27","passageId":"p-3888a896ddacec7966480d4b","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bij- Article 1er. Est rendue obligatoire la convention collective de travail\nlage overgenomen collectieve arbeidsovereenkomst van 12 okto- du 12 octobre 2017, reprise en annexe, conclue au sein de la\nber 2017, gesloten in het Paritair Comité voor het bouwbedrijf, tot Commission paritaire de la construction, fixant la cotisation forfaitaire\nvaststelling van de forfaitaire bijdrage aan het ″Fonds voor bestaans- due au ″Fonds de sécurité d’existence des ouvriers de la construction″\nzekerheid van de werklieden uit het bouwbedrijf″ en tot vaststelling et fixant le montant trimestriel de cette cotisation forfaitaire.\nvan het kwartaalbedrag van die forfaitaire bijdrage.\nBELGISCH STAATSBLAD — 27.07.2018 — MONITEUR BELGE 59507","id":"e27"},{"id":"e28","sourceId":"pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05","passageId":"p-54a45c9dc22841b49021946f","quote":"gelijk is aan 024, 026, 044, 054, 224, 226, 244 of 254 en met uitzondering pour lesquelles la caractéristique ″type de contrat d’apprentissage″\nvan de tewerkstellingen waarvoor het kenmerk ″type leercontract″ is est mentionnée, comme suit :\naangeduid, als volgt berekend :\nF x u (c) F x u (c)"},{"id":"e29","sourceId":"pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05","passageId":"p-afa9a84d7aecffce3f4adb75","quote":"- u (c) = de som, per werkgeverscategorie, van alle tewerkstellingen - u (c) = la somme, par catégorie d’employeur, de toutes les\nbedoeld in dit artikel u (c) kan niet groter zijn dan 1. occupations visées au présent article, u (c) ne peut être supérieure à 1."},{"id":"e30","sourceId":"pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05","passageId":"p-73028e25d3470d107b9f827f","quote":"Per arbeider mag de som van de resultaten van de per werkgevers- Par ouvrier, la somme des résultats de la formule visée au 1er alinéa\ncategorie toegepaste formule bedoeld in het 1e lid, niet hoger zijn dan et appliquée par catégorie d’employeur, ne peut être supérieure au\nhet hoogste kwartaalbedrag dat voor het kwartaal van toepassing is montant trimestriel le plus élevé qui est d’application pour le trimestre"},{"id":"e31","sourceId":"pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05","passageId":"p-8206f6ad6663c1d3fcea4358","quote":"overgenomen collectieve arbeidsovereenkomst van 9 februari 2006, du 9 février 2006, reprise en annexe, conclue au sein de la Commission"},{"id":"e32","sourceId":"pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05","passageId":"p-8206f6ad6663c1d3fcea4358","quote":"BELGISCH STAATSBLAD — 18.09.2006 − Ed. 2 — MONITEUR BELGE 47393"},{"id":"e33","sourceId":"pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05","passageId":"p-276cbb6470dfe3c3ab7bc5dc","quote":"wijzigt, treedt in werking op 1 april 2006 en heeft dezelfde geldigheids- construction″, entre en vigueur le 1er avril 2006 et a une durée et des"},{"id":"e34","sourceId":"pc124-cao-2006-02-09-fbz-contribution","passageId":"p-e2ae9596a79c95bbe4ce20b7","quote":"226, 244 of 254 en met uitzondering van de caractéristique 'type de contrat d'apprentissage'\ntewerkstellingen waarvoor het kenmerk 'type est mentionnée, comme suit :\nleerovereenkomst' is aangeduid, als volgt"},{"id":"e35","sourceId":"pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment","passageId":"p-0233d0f860b963e638b68827","quote":"Artikel 2. Artikel 3, 2e lid, van de voormelde cao Article 2. L'article 3, alinéa 2 de la CCT du 3 juin\nvan 3 juni 2004 wordt vervangen door de volgende 2004 précitée, est remplacé par la disposition\nbepaling: suivante:"},{"id":"e36","sourceId":"pc124-cao-2016-06-30-constructiv-safety-contribution","passageId":"p-e5838106bfbd8fb683759b34","quote":"a) 10,27% van het bedrag van het loon, a) 10,27% du montant du salaire, tel que fixé\nvastgesteld zoals in artikel 7, ter à l'article 7, pour financer une partie du\nfinanciering van een deel van het wettelijk pécule de vacances légal\nvakantiegeld\nb) 0,40% van het bedrag van het loon, b) 0,40% du montant du salaire tel que fixé à\nvastgesteld zoals in artikel 7, ter l'article 7, pour financer des missions dans"},{"id":"e37","sourceId":"pc124-cao-2016-06-30-constructiv-safety-contribution","passageId":"p-acf4ef56f163ec57aaf8c09c","quote":"Artikel 9. De in artikel 8 vastgestelde bedragen Article 9. Les taux fixés à l'article 8 sont majorés\nworden met 1,5% vermeerderd voor de de 1,5% pour les employeurs occupant moins de\nwerkgevers die minder dan twintig werknemers vingt travailleurs.\ntewerkstellen."},{"id":"e38","sourceId":"pc124-cao-2016-06-30-constructiv-safety-contribution","passageId":"p-13426106ac224b727c8a9f15","quote":"Artikel 11. Deze cao treedt in werking op 1 Article 11. La présente CCT entre en vigueur le\noktober 2016. 1er octobre 2016."}],"actor":{"text":"Employers referred to in art. 27 (PC 124 employers) owing contributions to Constructiv.","evidenceIds":["e1"]},"action":{"text":"The amount of contributions due is fixed by collective agreements made generally binding by royal decree; art. 29 lists separate numbered contributions, each financing benefits referred to in art. 4, and a flat-rate contribution financing the other art. 4 benefits.","evidenceIds":["e1","e2","e3","e4","e5"]},"exceptions":[{"text":"Employments for which the DmfA characteristic 'type of apprenticeship contract' ('type leercontract' in the binding annex, 'type leerovereenkomst' in the deposited agreement) is indicated are left out of the flat-rate contribution: art. 3, first paragraph, of the agreement of 3 June 2004, as replaced by art. 2 of the agreement of 9 February 2006 (78902/CO/124).","evidenceIds":["e28","e34"]}],"timing":[{"text":"The agreement is generally binding under the royal decree of 11 August 2017 (Gazette 7 September 2017), with effect from 1 October 2016: under art. 32 of the Act of 5 December 1968 such a decree takes effect on the day the agreement enters into force, but never more than one year before its publication.","evidenceIds":["e13","e14","e15","e12"]},{"text":"The agreement of 19 March 2026, made generally binding by the royal decree of 3 December 2026 (Gazette 18 December 2026), only adds point 16° (a supplementary allowance for workers in an end-of-career job) to art. 4, § 1, of the statutes from 1 January 2026; it does not change art. 29.","evidenceIds":["e16","e17","e18","e19"]}],"quantities":[{"text":"Example rate (third quarter of 2026 only): agreement 200169/CO/124 of 7 May 2026 (deposited 20 May 2026, registered 11 June 2026), implementing art. 4 of the agreement of 3 June 2004 fixing the flat-rate contribution to Constructiv (72150/CO/124), sets the quarterly flat-rate contribution at EUR 644.00, 633.00, 633.00 and 553.00 for categories A, B, C and D (construction index codes 024/224, 054/254, 044/244 and 026/226); for workers hired after 30 June 2007 who were under 25 at their first hiring by the employer, EUR 444.00, 433.00, 433.00 and 353.00 in the quarter of first hiring and the 7 following quarters. It applies to PC 124 employers and to temporary-work agencies for workers placed with them, from 1 July to 30 September 2026. Art. 32, § 2 of the statutes refers the collection of the art. 29, 6° contribution to a binding agreement fixing the flat-rate contribution.","evidenceIds":["e6","e7","e8","e9","e10","e11"]},{"text":"Fourth quarter of 2026: agreement 200905/CO/124 of 2 July 2026 (deposited 9 July 2026, registered 16 July 2026) sets the same amounts, in force from 1 October to 31 December 2026: EUR 644.00, 633.00, 633.00 and 553.00 for categories A, B, C and D, and EUR 444.00, 433.00, 433.00 and 353.00 for workers hired after 30 June 2007 who were under 25 at their first hiring by the employer, in the quarter of first hiring and the 7 following quarters. It too covers PC 124 employers and temporary-work agencies for workers placed with them.","evidenceIds":["e20","e21","e22","e23","e24"]},{"text":"Calculation of the quarterly flat-rate contribution (art. 3 of the agreement of 3 June 2004, as replaced by art. 2 of the agreement of 9 February 2006): per employer category it is F x μ(c), where F is the quarterly amount and μ(c) the sum of the performance fractions (prestatiebreuk) of the worker's employments in that category, at most 1. Per worker, the sum over the categories may not exceed the highest quarterly amount that applies for the quarter; where needed the highest result is reduced to that end. The fraction is based on the days or hours declared for the worker in the DmfA, so the amount due for a worker can be lower than the full quarterly amount; its formulas, in the second paragraph of that art. 3, were last replaced in the archived texts by art. 2 of the agreement of 12 October 2017 (142822/CO/124), for an indefinite period. Binding force: the agreement of 9 February 2006 is generally binding under the royal decree of 5 August 2006 (Gazette 18 September 2006), art. 2 from its entry into force on 1 April 2006; that of 12 October 2017 under the royal decree of 27 June 2018 (Gazette 27 July 2018), where art. 32 of the Act of 5 December 1968 limits the retroactive effect to one year before publication, so from 27 July 2017.","evidenceIds":["e28","e29","e30","e35","e25","e26","e31","e32","e33","e27","e15"]},{"text":"Wage-based contributions, next to the flat-rate one: agreement 134503/CO/124 of 30 June 2016 (from 1 October 2016, indefinite), art. 8, sets 10.27% of the wage to finance part of the statutory holiday pay and 0.40% for tasks in competence management, career guidance, inflow and well-being at work; art. 9 increases these by 1.5% ('met 1,5% vermeerderd'; 'bijkomende bijdrage van 1,5%') for employers with fewer than twenty workers.","evidenceIds":["e36","e37","e38"]}],"limitations":["Research package rq-e929ab12b9da432196f0751d6e640ea5; reading of the deposited PC 124 collective agreement of 30 June 2016 (134501/CO/124, deposited 6 July 2016, registered 10 August 2016) amending and coordinating the statutes of the subsistence-security fund fbz-fse Constructiv (CAO text with annexes; bilingual two-column PDF, Dutch quoted).","The agreement entered into force on 1 October 2016 for an indefinite period and is generally binding from that date (royal decree of 11 August 2017, archived as constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11). The agreement of 19 March 2026 (199672/CO/124, archived as constructiv-statutes-cao-2026) states in its art. 2 that the statutes were last amended by the agreement of 30 June 2016; amendments after 19 March 2026 were not checked.","Two-column extraction interleaves Dutch and French on each line and has OCR errors (e.g. '9°' rendered as 'go', '1°' as 't,'); quotes keep the extracted characters.","Art. 29 passage p-2a871ff6d1e2bc50489419c8 is badly extracted (numbering split over lines, OCR '4a', '50' for 4°, 5°); the mapping of each contribution to an art. 4 item is read from fragments and must be checked against the original PDF. Passage p-fd789a0d37a62ef7fddcb624 read as neighbouring context. Flat-rate amounts: only those for the third and fourth quarters of 2026 are stated.","Rates: evidence e6-e11 are agreement 200169/CO/124 of 7 May 2026 (pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution, bilingual FOD WASO PDF) for the third quarter of 2026; that rate expired on 30 September 2026. Agreement 200905/CO/124 of 2 July 2026 (pc124-cao-2026-07-02-constructiv-quarterly-contribution) covers the fourth quarter and expires on 31 December 2026; rates from 1 January 2027 need a new agreement. Not archived: a royal decree making 200169 or 200905 generally binding, and the original agreement of 3 June 2004 (72150/CO/124) they implement. Its calculation rule (art. 3) is archived as replaced by the agreement of 9 February 2006 (pc124-cao-2006-02-09-fbz-contribution) and amended by that of 12 October 2017. The activities of categories A (index 24), B (54), C (44) and D (26) are listed, not exhaustively ('onder meer'), in art. 6 of agreement 134503/CO/124 of 30 June 2016 (pc124-cao-2016-06-30-constructiv-safety-contribution, p-a47b22687a78f24f2fc904b6, p-7dd61f137c45625004635435, p-4d4d4aca91b26b8b74889527, p-be9067242cae9414e4c1d12f); that the flat-rate agreements use the same categories is read from the matching letters and index codes. That this flat-rate contribution is the art. 29, 6° contribution is read from the matching wording in art. 32, § 2, not stated in either text.","Wage-based contributions: no royal decree making agreement 134503/CO/124 generally binding was found in the archive, so its general binding force is not established here. Later agreements of the sector still refer to its 0.40% contribution (pc124-training-financing-cao-binding-2024-01-08); whether the rates were changed after 2016 was not checked.","No executable rule; empty collections do not imply absence."]}
```

## lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3

- inputSha256: `44cca991b34e3f45e63271c1cf158b08451a7a10386bed8bca4b96e57f1a5636`
- dependencyDigests: `{}`
- passages: fin-overtime-immovable-works-page/p-b36aaa47aea0a5d474855dda (cited), fin-overtime-immovable-works-page/p-9bc4512cc320f1ecef0b991e (context), fin-overtime-immovable-works-page/p-8fc56c2d4632a9cabd5da48f (context), fin-overtime-immovable-works-page/p-05f37d00ace24f299db3e7ed (cited), fin-overtime-immovable-works-page/p-655e2ee3d4fe417a3224b0ed (context), fin-overtime-immovable-works-page/p-6c6316fc57e1164af723150e (context), fin-overtime-immovable-works-page/p-fa9de019f89d3f1fb77d21ee (cited), fin-overtime-immovable-works-page/p-2d62a36f754d2aabe5ce5161 (context), fin-overtime-immovable-works-page/p-4f9183293d5896f9a4b57c65 (context), fin-overtime-immovable-works-page/p-b992be0994d592688fa8c107 (cited), fin-overtime-immovable-works-page/p-135c8b9f9b35237a7197fc1c (context), fin-overtime-immovable-works-page/p-5d6b3b3716d71cb1b0d4a142 (context), fin-overtime-immovable-works-page/p-dceaefc2d5de6a0ee74fc554 (cited), personal-income-tax-reform-act-2026-07-15/p-d8667bfabf2ab633b8052b27 (context), personal-income-tax-reform-act-2026-07-15/p-6e409bb31c9deec5af3084c8 (cited), personal-income-tax-reform-act-2026-07-15/p-37e6893031054149d376ced9 (cited), personal-income-tax-reform-act-2026-07-15/p-7a782c83d8bbe0f03aaf18e5 (context), income-tax-code-art-275-1-historical/p-b1ca695592cb0ae9d1e9a940 (context), income-tax-code-art-275-1-historical/p-0550529dd339d4094583f07d (cited), income-tax-code-art-275-1-historical/p-328394a86a3ae9478b4af5b5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3","kind":"threshold","title":"Guidance (undated FOD Financien page on overtime for works in immovable property, written for the rule from 1 April 2014), for overtime performed before 1 January 2026 and outside the general temporary 180-hour ceiling: hours 131 to 180 qualified only for sites and periods where the employer used an electronic presence registration system (EARS) and the presence was registered","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fin-overtime-immovable-works-page","passageId":"p-b36aaa47aea0a5d474855dda","quote":"vanaf 1 april 2014 wordt uitgebreid tot 180 overuren"},{"id":"e2","sourceId":"fin-overtime-immovable-works-page","passageId":"p-05f37d00ace24f299db3e7ed","quote":"Indien de werkgever daarentegen slechts een EARS gebruikt voor sommige bouwplaatsen waarop hij actief is dan komen enkel de overuren die effectief op die specifieke bouwplaatsen worden gepresteerd in het kader van een geregistreerde aanwezigheid in aanmerking voor de verhoging."},{"id":"e3","sourceId":"fin-overtime-immovable-works-page","passageId":"p-fa9de019f89d3f1fb77d21ee","quote":"moet de schuldenaar van de bedrijfsvoorheffing bovendien aantonen dat hij een EARS heeft gebruikt voor de bouwplaatsen waar en in de periode waarin de 50 overuren werden gepresteerd"},{"id":"e4","sourceId":"fin-overtime-immovable-works-page","passageId":"p-b992be0994d592688fa8c107","quote":"Individuele werkgevers kunnen op dergelijke bouwplaatsen toch vrijwillig gebruik maken van een EARS"},{"id":"e5","sourceId":"fin-overtime-immovable-works-page","passageId":"p-dceaefc2d5de6a0ee74fc554","quote":"indien deze werden gepresteerd in een periode voorafgaand aan het effectieve gebruik van een EARS"},{"sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-6e409bb31c9deec5af3084c8","quote":"in het zesde lid worden de woorden \"eerste 130 uren\" vervangen door de woorden \"eerste 180 uren\"","id":"e6"},{"sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-6e409bb31c9deec5af3084c8","quote":"het achtste lid, dat het zevende lid wordt, wordt vervangen als volgt:\n\"Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren overwerk:\n- voor de werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of `s nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem","id":"e7"},{"sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-37e6893031054149d376ced9","quote":"Dit hoofdstuk heeft uitwerking op 1 januari 2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd.","id":"e8"},{"sourceId":"income-tax-code-art-275-1-historical","passageId":"p-0550529dd339d4094583f07d","quote":"wordt opgetrokken tot 180 uren voor de bezoldigingen die vanaf 1 januari 2019 tot en met 31 december 2020 en vanaf 1 januari 2022 tot en met 31 december 2025 worden betaald of toegekend.","id":"e9"},{"id":"e10","sourceId":"income-tax-code-art-275-1-historical","passageId":"p-0550529dd339d4094583f07d","quote":"Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt eveneens opgetrokken tot 180 uren voor de bezoldigingen die in 2021 worden betaald of toegekend voor zover dat die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 juli 2021 tot en met 31 december 2021"},{"id":"e11","sourceId":"income-tax-code-art-275-1-historical","passageId":"p-0550529dd339d4094583f07d","quote":"worden voor de uren overwerk gepresteerd in de periode van 1 januari 2021 tot 30 juni 2021 voor maximum 130 uren in rekening gebracht."}],"actor":{"text":"Withholding-tax debtors (employers) doing work on immovable property that claim, for overtime performed before 1 January 2026, the extra 50 overtime hours above the first 130 under the separate 180-hour ceiling for works in immovable property, in cases not covered by the general temporary 180-hour ceiling (see timing).","evidenceIds":["e1","e3","e9"]},"action":{"text":"Guidance on the separate ceiling for works in immovable property, for overtime performed before 1 January 2026 to which the general temporary 180-hour ceiling did not apply (see timing): only overtime worked on construction sites where the employer used an EARS, within a registered presence, counted towards hours 131 to 180; the employer had to show that it used an EARS for the sites where and the period in which those hours were worked.","evidenceIds":["e2","e3","e9","e10"]},"conditions":[{"text":"Under this separate ceiling: if the employer used an EARS on only some of its sites, only the hours worked on those sites within a registered presence counted towards hours 131 to 180.","evidenceIds":["e2"]},{"text":"Hours above 130 worked in a period before the employer effectively used an EARS for the sites concerned did not count under this separate ceiling.","evidenceIds":["e5"]},{"text":"An employer could use an EARS voluntarily on sites where it was not compulsory, and then qualified under this separate ceiling for the extra hours worked there within a registered presence.","evidenceIds":["e4"]}],"timing":[{"text":"The page describes the rule as extending the 130 hours to 180 for employers doing work on immovable property from 1 April 2014; it is undated and does not reflect the 2024 and 2026 changes to the ceilings.","evidenceIds":["e1"]},{"text":"For overtime performed from 1 January 2026 the condition no longer applies: the exemption covers the first 180 hours for every eligible employer without an EARS condition, and the use of an EARS matters only for the 280-hour ceiling for road and rail works (Act of 15 July 2026, arts. 48 and 49; see lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7).","evidenceIds":["e6","e7","e8"]},{"text":"Before that, a temporary paragraph of art. 275/1 WIB 92 also raised the ceiling to 180 hours in general, without an EARS condition, for remuneration paid or granted from 1 January 2019 to 31 December 2020 and from 1 January 2022 to 31 December 2025, and for remuneration paid or granted in 2021 in so far as the extra 50 hours were worked from 1 July 2021 to 31 December 2021 (hours worked from 1 January to 30 June 2021 then count for at most 130). Where that paragraph applied, hours 131 to 180 could qualify without an EARS (see lk-dce3d43b-2196-4423-9978-b7db8309f0fb); the page does not mention it.","evidenceIds":["e9","e10","e11"]}],"quantities":[{"text":"50 extra hours above the first 130 per worker per calendar year (overtime performed before 1 January 2026).","evidenceIds":["e3"]}],"limitations":["LR5 improvement 2026-12-10: split from the compound record lk-e927961f-d556-4427-b16d-c83243629466 (report to the King on the 180- and 280-hour overtime ceilings), which bundled rules from several instruments and periods and left out the statutory exclusion of laying underground pipes and cables. The original keeps its text, evidence and history.","The page is guidance (INSTRUCTION), not law; only the timing entries on the 2026 change and on the temporary paragraph rest on legislation. The page does not say which systems count as an EARS. Whether the administration still applies it to overtime under the 2024 text (the 2024 rule, lk-22fcf66f-7d6f-4b7c-9b3a-be728e04d9db) is not stated; for overtime performed from 1 January 2026 the separate immovable-works ceiling no longer exists because the general ceiling is itself 180 hours, so hours 131 to 180 are not lost (lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7). How overtime performed in 2025 but paid in 2026 is treated is not settled by the archived texts (same record).","Research proposition, not validated, not legal advice and not an executable rule; empty claim arrays do not establish the absence of conditions or exceptions."],"authorityType":"MIXED","legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"Undated guidance; it describes the rule as applying from 1 April 2014, but the page itself carries no validity date."},"applicationUntil":{"status":"UNKNOWN","note":"Not stated by the page; the legal ceiling it explains ends for overtime performed from 1 January 2026."},"verifiedOn":"2026-12-10"},"relationships":[{"type":"SPLIT_FROM","target":"lk-e927961f-d556-4427-b16d-c83243629466","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Atomic successor: the guidance of the FOD Financien page on per-site counting, which the original recorded as a condition."}]}
```

## lk-f8e1751c-6f67-4cce-9523-082ce148c825

- inputSha256: `0e7850e9b5a4ef871c30a847d1cc2e0a7fe8b43db2cfbe47e84c5504cb6cb785`
- dependencyDigests: `{}`
- passages: circular-2020-c-38-withholding-exemption-construction-teams/p-c4bf7784f5dbe85ee5e355b7 (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-d8e185b8e10a58ba4ad6e96a (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-58148b924d12bd322ea905a8 (context), income-tax-code-art-275-5-income-2026/p-4500cac5b5f4a47e21e163d6 (context), income-tax-code-art-275-5-income-2026/p-8e67ee0e9ea68f8ac2f18d59 (cited), income-tax-code-art-275-5-income-2026/p-5df3128b5bbbadbb8420ed5f (context), circular-2020-c-38-withholding-exemption-construction-teams/p-7c4da57482dac34c321a12f2 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-47ba75e2fcb0b5b5a7c9aba1 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-3283763616e650de594f425d (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-8d20b50cacc897b59edaa19f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f8e1751c-6f67-4cce-9523-082ce148c825","kind":"definition","title":"Employees covered by the construction team-work exemption (circular 2020/C/38, FAQ 10, guidance): not limited to category 1 employees, but only workers who meet the hourly-wage and one-third conditions of art. 275/5, § 5; frontier workers excluded according to the circular","actor":{"text":"Employer claiming the exemption.","evidenceIds":["e1"]},"action":{"text":"Per circular 2020/C/38, FAQ 10 (guidance, not law), the exemption is not limited to category 1 employees of article 330 of the Programme Law (I) of 24 December 2002: employees of categories 2 and 3 and statutory and contractual public-sector staff can also qualify, if they perform works in immovable property in a team on location and meet the conditions below.","evidenceIds":["e1","e2","e9"]},"conditions":[{"text":"The worker concerned is paid a gross hourly wage, before deduction of the personal social security contribution, of at least the indexed § 5 amount (EUR 17.64 for income 2026, adjusted each 1 January). A team member who is paid less counts for the team, but the exemption does not apply to that worker's remuneration (art. 275/5, § 5, first paragraph, third indent; circular 2020/C/38, FAQ 9, guidance).","evidenceIds":["e4","e5","e6"]},{"text":"The worker spends, under the applicable working-time arrangement, at least one third of the working time in the month concerned on team works in immovable property on location (art. 275/5, § 5; circular 2020/C/38, FAQ 13, guidance).","evidenceIds":["e7","e8"]}],"exceptions":[{"text":"According to circular 2020/C/38, FAQ 10 (guidance, not law), frontier workers do not qualify; § 5 itself does not mention them.","evidenceIds":["e3"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","FOD Financien circulars 2018/C/73 (11.06.2018) and 2020/C/38 (02.03.2020) are administrative guidance (FisconetPlus), not law; they bind the administration's interpretation only and do not bind courts. The operative rule is article 275/5 WIB 92 (extracted as 'Artikel 2755'), as inserted by article 74 of the law of 26.03.2018 and amended by article 5 of the law of 28.04.2019; Cross-check 2026-12-08: FisconetPlus consolidated versions of art. 275/5 for income 2026 and income 2027 are now archived (income-tax-code-art-275-5-income-2026, income-tax-code-art-275-5-income-2027; see the consolidated-text cross-check below); the authentic Belgian Official Gazette texts of the 2018 and 2019 amending acts are still not archived.","The categories of employees covered and the exclusion of frontier workers rest on an administrative FAQ interpretation; the hourly-wage and one-third conditions are statutory (art. 275/5, § 5). The other conditions of § 5 for the undertaking and the works (team of at least two persons, works within art. 20, § 2, of VAT royal decree no. 1, RSZ declaration, withholding tax withheld in full) are summarised below and are not repeated as conditions here.","Cross-check 2026-12-08: consolidated art. 275/5 WIB 92 is now archived in two FisconetPlus versions (administrative publication, not the authentic Gazette text): income-tax-code-art-275-5-income-2026 (indexed amounts for income 2026; § 5 at p-8e67ee0e9ea68f8ac2f18d59) and income-tax-code-art-275-5-income-2027 (version with the paragraphs in force from 1 January 2027; § 5 at p-42491392f68060728172f5e4). In both, § 5 treats as undertakings where shift work is performed those that owe the withholding tax under art. 270, first paragraph, 1°, withhold it in full, work in one or more teams of at least two persons (students under title VII of the Act of 3 July 1978 and alternating-training learners not counted) doing the same or complementary work in content and extent, carry out works within art. 20, § 2, of VAT royal decree no. 1 that, where art. 30bis of the Act of 27 June 1969 applies, were declared to RSZ, and pay the team members a gross hourly wage, before personal social security contribution, of at least the § 5 amount, which is deemed a shift premium. The exemption is 18 pct. of the total taxable remuneration of the workers concerned, applies only to remuneration of workers doing team works in immovable property on location, and only where those workers spend at least one third of their working time in the month on such work; it cannot be granted where another art. 275/5 exemption is applied to the same remuneration. The hourly amount reads EUR 17.64 (indexed amount) in the income 2026 version and EUR 13.75 (base amount) in the income 2027 version; it is linked to the smoothed health index of September 2017 (103.42) and adjusted each 1 January, and the King may raise it by at most 10 pct. at a time, subject to confirmation by law. The circulars' EUR 13.75 (2018), 13.99 (2019) and 14.19 (2020) and their 18 pct. match this base amount and percentage; the indexed amount for income 2027 is not in the archive. The income 2027 version adds (Programme Act 2026 arts. 24 and 33) that the amount not paid over, which may in no case exceed the withholding tax withheld on the remuneration of the workers concerned, is reduced in proportion to the correction factor of art. 275/0/2. The Act of 21 December 2022 is now archived: various-fiscal-provisions-act-2022-12-21 art. 30, 4° (p-ccf12a835df92647c7290ca6) only requires agencies to obtain the user's agreement 'in the manner set by the King' and does not change the § 5 percentage or amount. Current force not certified.","Cross-check 2026-12-08: consolidated § 5 (income-tax-code-art-275-5-income-2026, p-8e67ee0e9ea68f8ac2f18d59) does not mention frontier workers (search for 'grensarbeider' found nothing); it requires the employer to owe and fully withhold the withholding tax on the remuneration, so the exclusion of frontier workers rests on the FAQ and on whether Belgian withholding tax is due.","Cross-check 2026-12-09: this answers in part the statement above that the 2018 and 2019 amending acts are not archived: both are now archived as Justel texts (consolidated database, text updated by Justel); the authentic Gazette images are still not archived. economic-growth-social-cohesion-act-2018-03-26 (Act of 26 March 2018, published 30 March 2018, p-6b5533515547a569f75a1064) art. 74, 4° (p-2a1735492197e926af86c112) added § 5 to art. 275/5 WIB 92 in its first form: undertakings working in one or more teams of at least two persons doing the same or complementary work in content and extent, for works within art. 20, § 2, of VAT royal decree no. 1; a gross hourly wage of at least EUR 13.75 assimilated to a shift premium, indexed yearly under art. 178, § 4; an exemption of 3 pct. of the total taxable remuneration of all workers concerned, 6 pct. from 1 January 2019 and 18 pct. from 1 January 2020; only for the taxable remuneration of workers doing team works in immovable property on location, determined under art. 31, second paragraph, 1° and 2°, shift premiums included but premiums, holiday pay, end-of-year bonus and arrears excluded; and recognised temporary work agencies assimilated to the user undertakings without further condition. Its art. 75 (p-3e5318dd317914cb8317a67e) applies that chapter to remuneration paid or granted from 1 January 2018. various-tax-provisions-act-2019-04-28 (Act of 28 April 2019, published 6 May 2019, p-2931da5a3843555110e48b38) art. 5, 6° to 11° (p-4fad49bc37918d611a6e22f7, p-0c953f93306c3908c6670e80) leaves students and alternating-training learners out of the team count, adds the indent requiring a gross hourly wage, before personal social security contribution, of at least EUR 13.75, rewrites the second paragraph on the deemed shift premium, links the amount to the smoothed health index of September 2017 (103.42) adjusted each 1 January, and lets the King raise it by at most 10 pct. at a time, the decree lapsing if not confirmed by law within twelve months; its art. 7 (p-95f24975b37324cb2eb091f1, p-7b184f43cf9283808e2336ab) applies art. 5, 5° to 9°, to remuneration paid or granted from 1 January 2018 (and art. 4 and art. 5, 1° to 4°, which concern art. 275/1 and § 2 of art. 275/5, from 1 January 2017; art. 7 gives no earlier date for art. 5, 10° and 11°, the King's power to raise the amount). Neither act contains the RSZ-declaration condition, the agency proof and user's-agreement conditions or the bar on applying another art. 275/5 exemption to the same remuneration, and neither puts a one-third norm of its own in § 5; these appear only in later versions. The 2018 § 5 does set 'de vrijstelling bedoeld in paragraaf 1' at 3 pct., and art. 74, 3° amends § 1, fourth paragraph ('wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die'), the paragraph that holds the one-third norm in the 2022 replacement of § 1 (labour-charges-reduction-act-2022-03-28, p-943f579cb25197a054d3a7a0). The version of § 1 for remuneration from 1 January 2018 (income-tax-code-art-275-5-historical, FisconetPlus administrative publication, p-de48088fafd7c76cc789f292, p-c4950aafd65aada4a1129a34) already holds the norm in its fourth paragraph ('tenminste een derde van hun arbeidstijd in ploegen- of nachtarbeid'). That is consistent with the circulars' reading that the § 1 norm applied to construction team work from 2018. The one-third paragraph of § 5 itself was inserted by art. 50, 4° of the Act of 20 November 2022 (tax-financial-provisions-act-2022-11-20, p-0aa0eaf49c8a3796dbdc04f4), published on 30 November 2022 and in force on 10 December 2022 (Justel header, p-5fc6eecc39d4fc0066e4fe66; the FisconetPlus note gives the same date, income-tax-code-art-275-5-income-2022, p-b6a18067a114c33bf0161af8). The archived Act of 28 March 2022 (art. 10, 7° to 9°) accounts for the other three items. Before 10 December 2022 circular 2021/C/99 applied the norm to § 5 on the basis of circular 2020/C/38 (guidance). The 'wet van 2 mei 2019' that the Act of 28 March 2022 names as the last amendment of art. 275/5 is a different act: various-tax-provisions-act-2019-05-02 (published 15 May 2019, p-d129f24acb3f24d0fe739ce5) art. 16 (p-f03f8dc0b5c26ac55cb7b962) only replaces 'règlement de travail' by 'régime de travail' in the French text of § 2, 2°, and does not touch § 5. Current force not certified.","Register entries: 'Employment, PC 124 and mobility' applies because this is a payroll withholding-tax measure that depends on wages and hours worked on site; the entry 'Invoice withholding and joint liability' concerns withholding on payments to contractors, a different mechanism."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-d8e185b8e10a58ba4ad6e96a","quote":"De werkgever kan aanspraak maken op deze steunmaatregel voor al de werknemers die werken in onroerende staat in ploegverband verrichten op locatie."},{"id":"e2","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-d8e185b8e10a58ba4ad6e96a","quote":"Zo komen ook o.m. de werknemers behorende tot categorie 2 en 3 bedoeld in artikel 330 van de programmawet (I) van 24.12.2002 alsook de statutaire en contractuele personeelsleden van de openbare sector in aanmerking."},{"id":"e3","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-d8e185b8e10a58ba4ad6e96a","quote":"Grensarbeiders komen, daarentegen, niet in aanmerking voor deze steunmaatregel."},{"id":"e4","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-8e67ee0e9ea68f8ac2f18d59","quote":"en in zover deze ondernemingen aan de betrokken werknemers in de voormelde ploeg een bruto-uurloon toekennen of betalen, voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 17,64 euro (geïndexeerd bedrag)."},{"id":"e5","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-c4bf7784f5dbe85ee5e355b7","quote":"De steunmaatregel kan evenwel enkel toegepast worden op de bezoldigingen van die werknemers van de ploeg van wie het bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage, minstens 13,75 euro (voor indexering) bedraagt."},{"id":"e6","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-8e67ee0e9ea68f8ac2f18d59","quote":"Op 1 januari van elk jaar wordt dat bedrag, desgevallend verhoogd bij toepassing van het achtste lid, aangepast"},{"id":"e7","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-8e67ee0e9ea68f8ac2f18d59","quote":"over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in ploegverband werken in onroerende staat verrichten op locatie."},{"id":"e8","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-3283763616e650de594f425d","quote":"over de betrokken maand tenminste één derde van hun arbeidstijd in ploegenarbeid werken in onroerende staat op locatie verrichten."},{"id":"e9","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-8e67ee0e9ea68f8ac2f18d59","quote":"De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing geldt enkel voor de belastbare bezoldigingen van de werknemers die in ploegverband werken in onroerende staat verrichten op locatie."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### labour-act-1971 p-ad623f544f59068205dde56b (cited by lk-03457308-3e95-4256-86b9-7162b3060927, lk-475ffa10-60fa-4a64-b10c-aa9f1985f58b)

```text
Art. 20. § 1. De dagelijkse grens van de arbeidsduur kan op negen uren worden gebracht wanneer de arbeidstijdregeling per week een halve, een hele of meer dan een rustdag behalve de zondag, omvat.
§ 2. Ze kan op tien uren worden gebracht voor de werknemers die wegens de afstand van de werkplaats niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren.
Onder werknemers die niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren, wordt verstaan degenen die gedurende meer dan veertien uren moeten van huis zijn.
De berekening van de uren afwezigheid geschiedt vanaf de woon- of verblijfplaats op basis van de dienstregelingen der gemeenschappelijke vervoermiddelen die de werknemer ter beschikking staan.
De Koning kan de dagelijkse grens waarvan sprake in het eerste lid van deze paragraaf wijzigen. Hij kan eveneens de erin bepaalde regeling uitbreiden tot alle werknemers van een werf of van een werkplaats wanneer de meerderheid van de aldaar tewerkgestelde werknemers niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren.
```

### labour-act-1971 p-3187d811727ce7eb439c21fa (cited by lk-03457308-3e95-4256-86b9-7162b3060927, lk-475ffa10-60fa-4a64-b10c-aa9f1985f58b; excerpt; retrieve the complete passage with source.passages)

```text
[... 1551 characters before]
we uurroosters die voortvloeien uit de toepassing van het eerste lid moeten het voorwerp uitmaken van een aanpassing van het arbeidsreglement overeenkomstig de beginselen van het tweede lid volgens de bepalingen van artikel 6, 1°, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.) <W 1994-12-21/31, art. 78, 011; Inwerkingtreding : 02-01-1995>
§ 2. De rustdagen bepaald bij de wet van 4 januari 1974 betreffende de feestdagen en de periodes van schorsing van de uitvoering van de arbeidsovereenkomsten voorzien in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten komen als arbeidsduur in aanmerking voor de berekening van de arbeidsduur die over een jaar moet worden nageleefd.
§ 3. Bij de berekening van de jaarlijkse arbeidsduur wordt geen rekening gehouden met de overschrijdingen van de bij artikel 19 vastgestelde grenzen die voortvloeien uit de toepassing van artikel 26, § 1, 1° en 2°.
(§ 4. Het aantal arbeidsuren dat over een jaar moet worden gepresteerd kan ten belope van 65 uren per kalenderjaar worden overschreden in geval van toepassing van de artikelen 25 en 26, § 1, 3°.
Deze overschrijding kan enkel toegestaan worden door een in het paritair comité gesloten collectieve arbeidsovereenkomst, wanneer het niet mogelijk is om over te gaan tot bijkomende aanwervingen.) <W 1993-06-10/32, art. 10, 009; Inwerkingtreding : 10-07-1993>
----------
(1)<W 2017-03-05/03, art. 2, 038; Inwerkingtreding : 01-02-2017>
Art. 20bis/1. [1 § 1. Het arbeidsreglement, kan toestaan dat de dagelijkse grens van de arbeidsduur van een voltijdse werknemer op 9 en een half uur wordt gebracht indien hij zijn normale voltijdse prestaties verricht gedurende vier dagen per week. Indien de normale voltijdse arbeidsprestaties georganiseerd zijn op een manier waarbij de effectieve wekelijkse arbeidsduur 38 uren te boven gaat met een maximum van 40 uren, kan uitsluitend een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, toestaan dat voormelde dagelijkse grens gebracht wordt op een aantal uren gelijk aan de effectieve wekelijkse arbeidsduur gedeeld door vier voor de werknemer die zijn normale voltijdse prestaties verricht gedurende vier dagen per week.
De afwijking op de dagelijkse grens van de arbeidsduur bedoeld in het eerste lid kan slechts worden toegepast na het voorafgaandelijke schriftelijke verzoek van de werknemer en na het sluiten van de overeenkomst bedoeld in het vierde lid. Het verzoek heeft betrekking op een periode van maximum zes maanden en is hernieuwbaar.
Het verzoek van de werknemer, bedoeld in het tweede lid, of een afschrift ervan, moet zich, gedurende de periode waarop het betrekking heeft, bevinden op de plaats waar het arbeidsreglement kan worden geraadpleegd met toepassing van artikel 15 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen. Nadien moet het door de werkgever worden bewaard gedurende een periode van 5 jaar te rekenen vanaf het einde van de periode waarop het betrekking heeft.
Na akkoord van de werkgever bepaalt een overeenkomst tussen werkgever en werknemer de aanvang en het einde van de arbeidsdag, het tijdstip en de duur van de rusttijden en de dagen van regelmatige onderbreking van de arbeid die tijdens de arbeidsregeling, bedoeld in dit artikel, van toepassing zijn. De overeenkomst vermeldt eveneens de begin- en einddatum van de periode gedurende dewelke de arbeidsregeling, bedoeld in dit artikel, wordt toegepast zonder de maximale duur van zes maanden bedoeld in het tweede lid te overschrijden. Deze overeenkomst wordt schriftelijk gesloten, ten laatste op het ogenblik waarop de werknemer begint te werken in de arbeidsregeling die op grond van dit artikel wordt ingevoerd.
Een afschrift van de overeenkomst bedoeld in het vierde lid wordt overgemaakt aan de werknemer. Wanneer het Comité voor preventie en bescherming op het werk, of, bij ontstentenis daarvan, de vakbondsafvaardiging, hierom verzoekt, wordt hen eveneens een afschrift van deze overeenkomst overgemaakt.
De overeenkomst, bedoeld in het vierde lid, of een afschrift ervan, moet zich, gedurende de periode waarop ze betrekking heeft, bevinden op de plaats waar het arbeidsreglement kan worden geraadpleegd met toepassing van artikel 15 van voormelde wet van 8 april 1965. Nadien moet ze gedurende een periode van 5 jaar worden bewaard, te rekenen vanaf de erin vermelde einddatum.
De werkgever die weigert in te gaan op het verzoek, bedoeld in het tweede lid, moet deze weigering binnen de maand schriftelijk motiveren en aan de werknemer bezorgen.
§ 2. Het verzoek van de werknemer, bedoeld in § 1, tweede lid, kan geen aanleiding geven tot een nadelige behandeling vanwege de werkgever.
```

### labour-act-1971 p-66070b577cdd04f21eae9bf8 (cited by lk-03457308-3e95-4256-86b9-7162b3060927)

```text
De werkgever stelt geen handelingen die ertoe strekken eenzijdig een einde te maken aan de dienstbetrekking van de werknemer die een verzoek verricht bedoeld in § 1, tweede lid, behalve om redenen die vreemd zijn aan het verzoek.
§ 3. De werknemer die in toepassing van dit artikel zijn normale voltijdse prestaties verricht gedurende vier dagen per week kan geen vrijwillige overuren presteren overeenkomstig artikel 25bis van deze wet op de andere dagen van de week.
§ 4. In afwijking van de artikelen 11 en 12 van voormelde wet van 8 april 1965, worden de bepalingen van de collectieve arbeidsovereenkomst, gesloten ter invoering van een arbeidsregeling bedoeld in dit artikel, die het arbeidsreglement wijzigen, in het arbeids-reglement ingevoegd vanaf de registratie van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.]1
----------
(1)<Ingevoegd bij W 2022-10-03/06, art. 5, 047; Inwerkingtreding : 20-11-2022>
```

### labour-act-1971 p-c3741880a08baa1469c4a2ee (context by lk-03457308-3e95-4256-86b9-7162b3060927)

```text
Art. 20ter. [1 § 1. Een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, of het arbeidsreglement kan de invoering toelaten van een glijdend uurrooster dat de overschrijding van de bij artikel 19 vastgestelde grenzen toestaat.
Het glijdend uurrooster bevat vaste periodes waarbinnen de werknemer verplicht aanwezig en ter beschikking van de werkgever moet zijn in de zin van artikel 19 en variabele periodes waarbinnen de werknemer zelf het begin en het einde van zijn werkdag en van zijn pauzes kiest, zonder afbreuk te doen aan een effectieve arbeidsorganisatie.
§ 2. De collectieve arbeidsovereenkomst of, in voorkomend geval, het arbeidsreglement vermelden minstens :
1° de gemiddelde wekelijkse arbeidsduur die moet worden nageleefd binnen de referteperiode die drie kalendermaanden bedraagt tenzij de collectieve arbeidsovereenkomst of het arbeidsreglement een andere duur bepaalt zonder evenwel een jaar te mogen overschrijden;
2° de uren van verplichte aanwezigheid van de werknemer in de onderneming, hierna genoemd de stamtijd;
3° de uren van de variabele periodes, hierna genoemd glijtijd, waarbinnen de werknemer zelf zijn aankomst, vertrek en pauzes bepaalt. De dagelijkse arbeidsduur kan negen uur niet overschrijden;
4° het aantal uren dat kan worden gepresteerd onder of boven de grens van de gemiddelde wekelijkse arbeidsduur vastgelegd in de onderneming zonder dat de wekelijkse arbeidsduur 45 uren mag overschrijden;
5° het aantal uren dat meer of minder werd gepresteerd dan de gemiddelde wekelijkse arbeidsduur en dat op het einde van de referteperiode het voorwerp kan uitmaken van een overdracht, zonder dat dit aantal hoger mag zijn dan twaalf uren.
De twaalf uren bedoeld in de bepaling onder 5° kunnen worden verhoogd bij collectieve arbeidsovereenkomst.
§ 3. De rustdagen bepaald bij de wet van 4 januari 1974 betreffende de feestdagen en de periodes van schorsing van de uitvoering van de arbeidsovereenkomst bepaald in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, gelden als arbeidsduur voor de berekening van de arbeidsduur die moet worden gerespecteerd binnen de referteperiode; deze dagen worden gelijkgesteld rekening houdend met de gemiddelde dagelijkse arbeidsduur vermeld in het arbeidsreglement;
§ 4. De grenzen vastgesteld in § 2, 3° en 4°, kunnen worden overschreden in geval van toepassing van de artikelen 25, 25bis en 26.
Als de werknemer op het einde van de referteperiode meer of minder uren heeft gepresteerd dan de gemiddelde wekelijkse arbeidsduur als gevolg van het zich voordoen van een geval van overmacht die de werknemer verhindert om tijdens een deel van de referteperiode te werken, zal de recuperatie van deze uren kunnen gebeuren binnen de drie maanden die volgen op het einde van de referteperiode.
§ 5. Bij de toepassing van een glijdend uurrooster voorziet de werkgever in een systeem van tijdsopvolging dat voor elke betrokken werknemer volgende gegevens bevat :
- de identiteit van de werknemer;
- per dag de duur van zijn arbeidsprestaties;
- en wanneer het een deeltijdse werknemer met een vast werkrooster betreft, het begin en einde van zijn prestaties alsook zijn rustpauzes.
Het systeem van tijdsopvolging houdt deze gegevens bij gedurende de lopende referteperiode en kan worden geconsulteerd door elke werknemer die wordt tewerkgesteld op basis van een glijdend rooster, evenals door de ambtenaar aangewezen door de Koning.
De gegevens die opgetekend worden door het systeem van tijdsopvolging moeten bewaard worden gedurende een periode van vijf jaar na afloop van de dag waarop de gegevens betrekking hebben.
De werkgever zorgt ervoor dat de werknemer kennis kan nemen van het precieze aantal uren dat hij binnen de referteperiode bedoeld in § 2, 1°, op basis van een glijdend rooster, meer of minder heeft gepresteerd dan de gemiddelde wekelijkse arbeidsduur van het glijdend rooster.]1
----------
```

### labour-act-1971 p-30572a674f52503287340477 (context by lk-03457308-3e95-4256-86b9-7162b3060927, lk-1fc2838a-c7e0-4a48-b80e-6456fb6c3ce3, lk-475ffa10-60fa-4a64-b10c-aa9f1985f58b)

```text
Art. 17. <W 1987-03-17/33, art. 19, 002; Inwerkingtreding : 01-07-1987> De werknemers die (arbeid verrichten in opeenvolgende ploegen) kunnen op zondag worden tewerkgesteld op voorwaarde dat hun arbeid een keer per week wordt onderbroken gedurende een periode van vierentwintig opeenvolgende uren waarvan er ten minste achttien op de zondag vallen. <W 1997-02-17/47, art. 2, 017; Inwerkingtreding : 08-04-1998>
```

### labour-act-1971 p-486dd6ab912ed2a5e57e6811 (cited by lk-03457308-3e95-4256-86b9-7162b3060927, lk-475ffa10-60fa-4a64-b10c-aa9f1985f58b)

```text
Art. 18. De rusttijdregeling wordt bij verordening vastgesteld :
1° voor de door het Rijk beheerde bedrijven;
2° voor de spoor- en buurtspoorwegbedrijven; deze verordeningen behoeven goedkeuring van de Minister tot wiens bevoegdheid het Verkeerswezen behoort.
Afdeling 2. - Arbeidsduur.
```

### labour-act-1971 p-cc64248a0e5facaae025e8a0 (context by lk-03457308-3e95-4256-86b9-7162b3060927, lk-475ffa10-60fa-4a64-b10c-aa9f1985f58b)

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

### labour-act-1971 p-d0b525ae0915dfbbda2ec0e4 (cited by lk-03457308-3e95-4256-86b9-7162b3060927, lk-1fc2838a-c7e0-4a48-b80e-6456fb6c3ce3, lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e, lk-3494d022-062a-4e4d-89a4-df65c02cabec, lk-475ffa10-60fa-4a64-b10c-aa9f1985f58b, lk-4d4df839-871a-46bc-9d47-8934e505843d)

```text
Art. 2. <W 1992-08-05/42, art. 6, 008; Inwerkingtreding : 01-02-1993> Voor de toepassing van deze wet wordt verstaan onder " jeugdige werknemers " : minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht.
De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar.
```

### labour-act-1971 p-a4d828ee38eeebc38b66f114 (cited by lk-03457308-3e95-4256-86b9-7162b3060927, lk-1fc2838a-c7e0-4a48-b80e-6456fb6c3ce3, lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e, lk-3494d022-062a-4e4d-89a4-df65c02cabec, lk-475ffa10-60fa-4a64-b10c-aa9f1985f58b, lk-4d4df839-871a-46bc-9d47-8934e505843d)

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

### labour-act-1971 p-652c3ddbd48a1e971a078a4a (cited by lk-03457308-3e95-4256-86b9-7162b3060927, lk-1fc2838a-c7e0-4a48-b80e-6456fb6c3ce3, lk-3494d022-062a-4e4d-89a4-df65c02cabec, lk-475ffa10-60fa-4a64-b10c-aa9f1985f58b, lk-4d4df839-871a-46bc-9d47-8934e505843d)

```text
Art. 3bis. <Ingevoegd bij W 1996-12-06/30, art. 6; Inwerkingtreding : 03-01-1997> De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders. <W 1998-12-04/31, art. 3, 019; Inwerkingtreding : 27-12-1998>
De Koning kan, op voorstel van het bevoegd paritair orgaan, en onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders.
Bij ontstentenis van het in het tweede lid bedoeld voorstel en na advies van de Nationale Arbeidsraad, kan de Koning, onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders.
```

### labour-act-1971 p-f7e82da32a5c0b51abd959f6 (cited by lk-03457308-3e95-4256-86b9-7162b3060927, lk-1fc2838a-c7e0-4a48-b80e-6456fb6c3ce3, lk-3494d022-062a-4e4d-89a4-df65c02cabec, lk-475ffa10-60fa-4a64-b10c-aa9f1985f58b, lk-4d4df839-871a-46bc-9d47-8934e505843d)

```text
Art. 3ter.<W 2002-08-02/45, art. 93, 022 Inwerkingtreding : 29-08-2002> De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts.
[1 ...]1
----------
(1)<W 2010-12-12/05, art. 12, 031; Inwerkingtreding : 01-02-2011>
```

### labour-act-1971 p-f1b8c62efd02123abf4c32cf (cited by lk-03457308-3e95-4256-86b9-7162b3060927, lk-1fc2838a-c7e0-4a48-b80e-6456fb6c3ce3, lk-3494d022-062a-4e4d-89a4-df65c02cabec, lk-475ffa10-60fa-4a64-b10c-aa9f1985f58b, lk-4d4df839-871a-46bc-9d47-8934e505843d)

```text
Art. 3quater. <Ingevoegd bij W 2006-07-20/39, art. 250; Inwerkingtreding : 07-08-2006> De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, en volgens de voorwaarden en nadere regelen die Hij bepaalt, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht. De Koning kan eveneens specifieke bepalingen voor deze categorie van werknemers invoeren.
```

### labour-act-1971 p-0a57ed0212a3f3bb5ba3e222 (cited by lk-03457308-3e95-4256-86b9-7162b3060927, lk-1fc2838a-c7e0-4a48-b80e-6456fb6c3ce3, lk-3494d022-062a-4e4d-89a4-df65c02cabec, lk-475ffa10-60fa-4a64-b10c-aa9f1985f58b, lk-4d4df839-871a-46bc-9d47-8934e505843d)

```text
Art. 4. De Koning kan op voorstel van de bevoegde paritaire comités en na advies van de Nationale Arbeidsraad, de in artikel 3 genoemde bepalingen zo nodig onder door Hem te stellen voorwaarden, geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen.
Wanneer de Nationale Arbeidsraad de functie vervult die door het eerste lid aan de paritaire comités is opgedragen, beraadslaagt en beslist hij alleen dan geldig wanneer ten minste de helft van de leden die de werkgevers vertegenwoordigen en de helft van de leden die de werknemers vertegenwoordigen aanwezig zijn. Alleen de vertegenwoordigers van de werkgevers en de vertegenwoordigers van de werknemers hebben beslissende stem. Het voorstel moet bovendien worden genomen met eenparigheid van stemmen.
```

### labour-act-1971 p-dc7862084523992b76d447dc (context by lk-03457308-3e95-4256-86b9-7162b3060927, lk-1fc2838a-c7e0-4a48-b80e-6456fb6c3ce3, lk-3494d022-062a-4e4d-89a4-df65c02cabec, lk-475ffa10-60fa-4a64-b10c-aa9f1985f58b, lk-4d4df839-871a-46bc-9d47-8934e505843d)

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

### labour-act-1971 p-e91eee8a8c761096426c99ac (context by lk-03457308-3e95-4256-86b9-7162b3060927, lk-1fc2838a-c7e0-4a48-b80e-6456fb6c3ce3, lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e, lk-3494d022-062a-4e4d-89a4-df65c02cabec, lk-475ffa10-60fa-4a64-b10c-aa9f1985f58b, lk-4d4df839-871a-46bc-9d47-8934e505843d)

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

### labour-act-1971 p-fdb0b025ce4eb15762f41169 (context by lk-03457308-3e95-4256-86b9-7162b3060927, lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e, lk-475ffa10-60fa-4a64-b10c-aa9f1985f58b)

```text
Art. 30. Voor de toepassing van deze afdeling wordt verstaan onder :
1° feestdagen : de feestdagen vastgesteld met toepassing van de wetgeving op de betaalde feestdagen;
2° overwerk : arbeid verricht boven het aantal arbeidsuren bepaald door of krachtens artikel 31, alsmede de arbeid die als overwerk wordt aangemerkt overeenkomstig artikel 29, § 2, ongeacht of de jeugdige werknemer al dan niet onder de toepassing van afdeling II valt.
(3° Arbeidsduur : de tijd gedurende welke de jeugdige werknemer ter beschikking is van één of meer werkgevers.) <W 1995-03-21/32, art. 6, 012; Inwerkingtreding : 01-05-1995>
```

### labour-act-1971 p-5159e3ed5a47f964ed97d39d (cited by lk-03457308-3e95-4256-86b9-7162b3060927, lk-1fc2838a-c7e0-4a48-b80e-6456fb6c3ce3, lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e, lk-3494d022-062a-4e4d-89a4-df65c02cabec, lk-475ffa10-60fa-4a64-b10c-aa9f1985f58b, lk-4d4df839-871a-46bc-9d47-8934e505843d)

```text
Art. 31. <W 1995-03-21/32, art. 7, 012; Inwerkingtreding : 01-05-1995> De arbeidsduur voor jeugdige werknemers mag niet meer bedragen dan acht uren per dag en veertig uren per week. De Koning kan op eensluidend advies van het paritair orgaan bedoeld in artikel 47, een hogere dagelijkse en wekelijkse grens vaststellen tot een maximum van tien uren per dag en vijftig uren per week bij toepassing van artikel 26.
```

### labour-act-1971 p-267d9e455235e379c9137f5f (cited by lk-03457308-3e95-4256-86b9-7162b3060927, lk-1fc2838a-c7e0-4a48-b80e-6456fb6c3ce3, lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e, lk-3494d022-062a-4e4d-89a4-df65c02cabec, lk-475ffa10-60fa-4a64-b10c-aa9f1985f58b, lk-4d4df839-871a-46bc-9d47-8934e505843d)

```text
Art. 32. § 1. (Buiten de zondagsrust moet aan jeugdige werknemers een bijkomende rustdag worden toegekend, onmiddellijk volgend op of voorafgaand aan de zondag.
Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3° en 4°, en 26.) <W 1995-03-21/32, art. 8, 012; Inwerkingtreding : 01-05-1995>
De werkgever die arbeid met toepassing van deze paragraaf doet verrichten, brengt dit binnen drie dagen schriftelijk ter kennis van de door de Koning aangewezen ambtenaar.
§ 2. Bovendien kan de Koning, binnen de grenzen bepaald door of krachtens afdeling I en de wetgeving op de betaalde feestdagen, toestaan dat arbeid op zon- en feestdag, zo nodig onder door Hem te stellen voorwaarden, wordt verricht in bepaalde bedrijfstakken, bedrijven of beroepen, voor het uitvoeren van bepaalde werken of voor bepaalde categorieën van jeugdige werknemers.
§ 3. In geen geval mogen jeugdige werknemers meer dan één zondag op twee arbeid verrichten, behalve met voorafgaande toelating van de in § 1, tweede lid, bedoelde ambtenaar.
```

### circular-2018-c-73-withholding-exemption-construction-shift-work p-4529c306344d95b0fb5d1df8 (context by lk-1559ffd5-a45e-4195-b03e-a346a35ea557)

```text
2. Welke werkgevers zijn door de maatregel beoogd?
Om in aanmerking te komen voor de toepassing van de nieuwe steunmaatregel, moeten de werkgevers voldoen aan de volgende voorwaarden:
1. de werkgever moet een onderneming zijn waar ploegenarbeid wordt verricht volgens de definitie hiervan voor ondernemingen waarvan de werknemers werken in onroerende staat verrichten ;
2. de werkgever moet een ploegenpremie betalen of toekennen. Voor werknemers die werken in onroerende staat uitvoeren is een bruto-uurloon van minstens 13,75 euro (geïndexeerd overeenkomstig artikel 178, § 4, WIB 92) gelijkgesteld met een ploegenpremie ;
3. de werkgever moet schuldenaar van de bedrijfsvoorheffing zijn op die premie overeenkomstig art. 270, 1°, WIB 92 ;
4. de werkgever moet de volledige bedrijfsvoorheffing op de betrokken bezoldigingen en ploegenpremies inhouden.
```

### circular-2018-c-73-withholding-exemption-construction-shift-work p-e3caac336d74bbadc9ab94ee (cited by lk-1559ffd5-a45e-4195-b03e-a346a35ea557)

```text
3. Wat betekent een 'onderneming waar ploegenarbeid verricht wordt' wanneer het gaat om werken in onroerende staat?
De definitie van dit begrip voor ondernemingen waarvan werknemers werken in onroerende staat verrichten verschilt van die voor andere activiteiten en is minder restrictief. Zo is de voorwaarde dat de ploegen elkaar niet mogen overlappen ter zake niet van toepassing.
Voor wat werken in onroerende staat betreft, zijn 'ondernemingen waar ploegenarbeid wordt verricht' ondernemingen waar:
- het werk wordt verricht in één of meerdere ploegen;
- de ploegen minstens twee personen omvatten;
- de ploegen hetzelfde of complementair werk doen zowel qua inhoud als qua omvang;
- de ploegen het werk verrichten op locatie, d.w.z. op de werf;
- de ploegen werk in onroerende staat verrichten zoals bedoeld in punt 4.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van die ondernemingen, zijn voor wat betreft de vrijstelling van doorstorting van bedrijfsvoorheffing voor ploegenarbeid op de belastbare bezoldigingen van deze uitzendkrachten gelijkgesteld met die ondernemingen.
```

### circular-2018-c-73-withholding-exemption-construction-shift-work p-d113a8a680a544027efd127c (context by lk-1559ffd5-a45e-4195-b03e-a346a35ea557)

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

### circular-2020-c-38-withholding-exemption-construction-teams p-6490e9c4b767e939e1318d64 (context by lk-1559ffd5-a45e-4195-b03e-a346a35ea557)

```text
§ 1. De ondernemingen waarin ploegenarbeid of nachtarbeid wordt verricht, die een ploegenpremie betalen of toekennen en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die premie, worden ervan vrijgesteld een bedrag aan bedrijfsvoorheffing gelijk aan 22,8 pct. van het totaal van de belastbare bezoldigingen van al de werknemers op wie deze paragraaf van toepassing is samen waarin die ploegenpremies zijn begrepen, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen en premies wordt ingehouden.
De in het vorige lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
Om de in het eerste lid bedoelde vrijstelling van storting van de bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers voor wie de vrijstelling voorzien in dit artikel wordt gevraagd ploegenarbeid hebben verricht tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs.
Deze vrijstelling van doorstorting van de bedrijfsvoorheffing wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in ploegen- of nachtarbeid zijn tewerkgesteld. Voor de toepassing van deze norm worden, naast de effectieve arbeidsprestaties, ook de schorsingen van de uitvoering van de arbeidsovereenkomst waarvoor het loon wordt doorbetaald, mee in de teller opgenomen. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet meegerekend in de noemer.
…
```

### circular-2020-c-38-withholding-exemption-construction-teams p-4378bc5f9a5a0216fceb0c33 (cited by lk-1559ffd5-a45e-4195-b03e-a346a35ea557)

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

### circular-2020-c-38-withholding-exemption-construction-teams p-78e3f990d86dfb99d9e909a6 (context by lk-1559ffd5-a45e-4195-b03e-a346a35ea557)

```text
V. Commentaar
```

### circular-2020-c-38-withholding-exemption-construction-teams p-8f331ef9ded151e3365c2e05 (context by lk-1559ffd5-a45e-4195-b03e-a346a35ea557)

```text
II. Wet van 26.03.2018 betreffende de versterking van de economische groei en de sociale cohesie (BS 30.03.2018 - Ed. 2)
```

### circular-2020-c-38-withholding-exemption-construction-teams p-89d32cf1a1c6ec516fdee619 (cited by lk-1559ffd5-a45e-4195-b03e-a346a35ea557)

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

### circular-2020-c-38-withholding-exemption-construction-teams p-2a93c42ba04f64b9e369ae16 (context by lk-1559ffd5-a45e-4195-b03e-a346a35ea557)

```text
Artikel 75
Dit hoofdstuk is van toepassing op de bezoldigingen die vanaf 1 januari 2018 worden betaald of toegekend.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-74576ec6720b900045a6828d (context by lk-1559ffd5-a45e-4195-b03e-a346a35ea557)

```text
15. Is er voor eenzelfde werknemer een cumul mogelijk tussen de 'klassieke' vrijstelling van doorstorting van de bedrijfsvoorheffing voor ploegen- en nachtarbeid (22,8 %) of de 'verhoogde' vrijstelling van doorstorting van de bedrijfsvoorheffing voor een volcontinu arbeidssysteem (25 %), en de 'nieuwe' vrijstelling van doorstorting van de bedrijfsvoorheffing voor ondernemingen die werken in onroerende staat, in ploegenarbeid op locatie verrichten?
Neen. Er is geen cumul mogelijk in hoofde van eenzelfde werknemer.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-fb683b4f81c4023ebf6ee731 (cited by lk-1559ffd5-a45e-4195-b03e-a346a35ea557)

```text
16. Kunnen de uitzendkantoren deze steunmaatregel toepassen?
Een uitzendkantoor kan aanspraak maken op de steunmaatregel onder de volgende voorwaarden:
- het uitzendkantoor is een onderneming die erkend is voor uitzendarbeid
- het uitzendkantoor stelt één of meerdere uitzendkrachten ter beschikking van een onderneming waar ploegenarbeid wordt verricht (zie FAQ 1)
- deze onderneming stelt de uitzendkrachten tewerk in een systeem van ploegenarbeid en leeft alle andere wettelijke voorwaarden na.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-50068e189c17fd06c144ced6 (context by lk-1559ffd5-a45e-4195-b03e-a346a35ea557)

```text
17. Hoeveel bedraagt deze vrijstelling van doorstorting van de bedrijfsvoorheffing?
De vrijstelling van doorstorting van de bedrijfsvoorheffing is gelijk aan 3 % van de belastbare bezoldigingen van al de werknemers die in aanmerking komen voor deze steunmaatregel.
Vanaf 01.01.2019 bedraagt dit percentage 6 % en vanaf 01.01.2020 bedraagt dit percentage 18 %.
```

### income-tax-code-art-275-5-income-2026 p-4500cac5b5f4a47e21e163d6 (context by lk-1559ffd5-a45e-4195-b03e-a346a35ea557, lk-f8e1751c-6f67-4cce-9523-082ce148c825)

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

### income-tax-code-art-275-5-income-2026 p-8e67ee0e9ea68f8ac2f18d59 (cited by lk-1559ffd5-a45e-4195-b03e-a346a35ea557, lk-f8e1751c-6f67-4cce-9523-082ce148c825)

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

### income-tax-code-art-275-5-income-2026 p-5df3128b5bbbadbb8420ed5f (context by lk-1559ffd5-a45e-4195-b03e-a346a35ea557, lk-f8e1751c-6f67-4cce-9523-082ce148c825)

```text
§ 6. De Koning bepaalt de formaliteiten die moeten worden vervuld voor de toepassing van dit artikel. Hij bepaalt inzonderheid de nadere regels en modaliteiten voor het indienen van de in paragraaf 4, zevende lid, bedoelde verklaring.
```

### labour-charges-reduction-act-2022-03-28 p-943f579cb25197a054d3a7a0 (context by lk-1559ffd5-a45e-4195-b03e-a346a35ea557; excerpt; retrieve the complete passage with source.passages)

```text
Art. 10. In artikel 2755 van hetzelfde Wetboek, laatstelijk gewijzigd bij de wet van 2 mei 2019, worden de volgende wijzigingen aangebracht:
1° paragraaf 1 wordt vervangen als volgt:
" § 1. De ondernemingen waarin ploegenarbeid wordt verricht, die een ploegenpremie betalen of toekennen en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die premie, worden ervan vrijgesteld een bedrag aan bedrijfsvoorheffing gelijk aan 22,8 pct. van het totaal van de belastbare bezoldigingen van al de werknemers op wie deze paragraaf van toepassing is samen waarin die ploegenpremies zijn begrepen, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen en premies wordt ingehouden.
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
Voor de toepassing van deze paragraaf en paragraaf 3 wordt onder ploegenpremie, een premie verstaan die wordt toegekend naar aanleiding van de uitoefening van ploegenarbeid of nachtarbeid en die de bezoldiging die aan de werknemer wordt toegekend voor een in ploegen- of nachtarbeid gepresteerd uur ten minste 2 pct. doet toenemen. Een premie die vanaf 1 april 2024 wordt betaald of toegekend, kan bovendien voor de toepassing van deze paragraaf enkel als ploegenpremie worden aangemerkt indien deze bij cao, in het arbeidsreglement of in een arbeidsovereenkomst tussen de werkgever en de werknemer is vastgelegd.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van de in deze paragraaf bedoelde ondernemingen die deze uitzendkrachten tewerkstellen in een systeem van ploegenarbeid in de functie van een werknemer van categorie 1, worden, wat de vrijstelling van doorstorting van bedrijfsvoorheffing op de belastbare bezoldigingen van die uitzendkrachten waarin ploegenpremies zijn begrepen, betreft, gelijkgesteld met die ondernemingen, op voorwaarde dat zij het bewijs kunnen leveren dat zij aan al de toepassingsvoorwaarden van dit artikel voldoen. De in dit lid bedoelde gelijkstelling van de ondernemingen die erkend zijn voor uitzendarbeid wordt voor de belastbare bezoldigingen van uitzendkrachten die vanaf 1 oktober 2022 worden betaald of toegekend bovendien enkel toegestaan op voorwaarde dat zij het akkoord hebben gekregen van de onderneming waarin de uitzendkrachten zijn tewerkgesteld om de in deze paragraaf bedoelde vrijstelling toe te passen.
Om de in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers voor wie de vrijstelling wordt gevraagd ploegenarbeid hebben verricht en voor deze prestaties ploegenpremies hebben verkregen tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs.";
2° paragraaf 2 wordt vervangen als volgt:
" § 2. De ondernemingen waarin nachtarbeid wordt verricht, die een nachtpremie betalen of toekennen en die krachtens artikel
[... 991 more characters]
```

### labour-charges-reduction-act-2022-03-28 p-8ee59ea2849ecd2a10535bf0 (cited by lk-1559ffd5-a45e-4195-b03e-a346a35ea557; excerpt; retrieve the complete passage with source.passages)

```text
[... 4887 characters before]
ing stellen van ondernemingen die voldoen aan de in het eerste lid bedoelde voorwaarden, worden voor wat betreft de vrijstelling van doorstorting van bedrijfsvoorheffing op de in het derde lid bedoelde belastbare bezoldigingen van deze uitzendkrachten gelijkgesteld met de in het eerste lid bedoelde ondernemingen waarvoor zij uitzendkrachten ter beschikking stellen op voorwaarde dat zij het bewijs kunnen leveren dat zij aan al de toepassingsvoorwaarden van dit artikel voldoen. De in dit lid bedoelde gelijkstelling van de ondernemingen die erkend zijn voor uitzendarbeid wordt voor de belastbare bezoldigingen van uitzendkrachten die vanaf 1 oktober 2022 worden betaald of toegekend bovendien enkel toegestaan op voorwaarde dat zij het akkoord hebben gekregen van de onderneming waarin de uitzendkrachten zijn tewerkgesteld om de in deze paragraaf bedoelde vrijstelling toe te passen.";
6° paragraaf 4 wordt aangevuld met een lid, luidende:
"De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een andere in dit artikel bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast.";
7° paragraaf 5, eerste lid, tweede streepje wordt aangevuld met de woorden "die, indien ze onder het toepassingsgebied van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders vallen, overeenkomstig dat artikel bij de Rijksdienst van Sociale Zekerheid werden aangemeld;";
8° paragraaf 5, zesde lid, wordt vervangen als volgt:
"De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van ondernemingen bedoeld in het eerste lid, zijn voor wat betreft de vrijstelling van doorstorting van bedrijfsvoorheffing op de belastbare bezoldigingen van deze uitzendkrachten, gelijkgesteld met die ondernemingen, op voorwaarde dat zij het bewijs kunnen leveren dat zij aan al de toepassingsvoorwaarden van dit artikel voldoen. De in dit lid bedoelde gelijkstelling van de ondernemingen die erkend zijn voor uitzendarbeid wordt voor de belastbare bezoldigingen van uitzendkrachten die vanaf 1 oktober 2022 worden betaald of toegekend bovendien enkel toegestaan op voorwaarde dat zij het akkoord hebben gekregen van de onderneming waarin de uitzendkrachten zijn tewerkgesteld om de in deze paragraaf bedoelde vrijstelling toe te passen.";
```

### labour-charges-reduction-act-2022-03-28 p-672fc47719ba69b5ba8196ff (context by lk-1559ffd5-a45e-4195-b03e-a346a35ea557)

```text
9° paragraaf 5 wordt aangevuld met een lid, luidende:
"De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een andere in dit artikel bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast.".
```

### labour-charges-reduction-act-2022-03-28 p-2f063f58156e46bcdaf8b45b (cited by lk-1559ffd5-a45e-4195-b03e-a346a35ea557)

```text
Art. 11. Deze afdeling is van toepassing op de bezoldigingen die worden betaald of toegekend vanaf 1 april 2022.
Afdeling 4. - Wijzigingen aan de overige vrijstellingsstelsels van doorstorting
```

### labour-charges-reduction-act-2022-03-28 p-5125036e2e6fad014319bce3 (context by lk-1559ffd5-a45e-4195-b03e-a346a35ea557)

```text
Art. 12. Artikel 2753, § 1, van hetzelfde Wetboek, laatstelijk gewijzigd bij de wet van 20 december 2020, wordt aangevuld met een lid, luidende:
"De in dit artikel bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing kan niet worden toegepast op de bedrijfsvoorheffing die aanvullend bovenop de bedrijfsvoorheffing die reglementair minimaal verschuldigd is, wordt ingehouden.".
```

### agency-agreement-team-work-royal-decree-2024-09-16 p-6fe2a00225364278eca4cabd (context by lk-1559ffd5-a45e-4195-b03e-a346a35ea557)

```text
Artikel 1. In artikel 952 van het KB/WIB 92, laatstelijk gewijzigd bij het koninklijk besluit van 9 april 2024, worden de volgende wijzigingen aangebracht:
a) in paragraaf 3, eerste lid, c, 7°, eerste streepje, worden in de Nederlandstalige tekst de woorden "met uitsluiting van het vakantiegeld" vervangen door de woorden "met uitsluiting van het dubbel vakantiegeld";
b) in paragraaf 3, eerste lid, c, 7° /1, eerste streepje worden in de Nederlandstalige tekst de woorden "met uitsluiting van het vakantiegeld" vervangen door de woorden "met uitsluiting van het dubbel vakantiegeld";
c) in paragraaf 3, eerste lid, c, 7° /2, eerste streepje, worden in de Nederlandstalige tekst de woorden "met uitsluiting van het vakantiegeld" vervangen door de woorden "met uitsluiting van het dubbel vakantiegeld";
d) in paragraaf 3, eerste lid, c, 7° /3, eerste streepje, worden in de Nederlandstalige tekst de woorden "met uitsluiting van het vakantiegeld" vervangen door de woorden "met uitsluiting van het dubbel vakantiegeld";
e) in paragraaf 3, eerste lid, c, 7° /4, eerste streepje, worden de woorden "met uitsluiting van het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen" vervangen door de woorden "met uitsluiting van de premies, het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen".
```

### agency-agreement-team-work-royal-decree-2024-09-16 p-891e7b192044f67c52e647e4 (cited by lk-1559ffd5-a45e-4195-b03e-a346a35ea557)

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

### agency-agreement-team-work-royal-decree-2024-09-16 p-572a05b3e164d7fb6793e897 (cited by lk-1559ffd5-a45e-4195-b03e-a346a35ea557)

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

### agency-agreement-team-work-royal-decree-2024-09-16 p-3058c4c742a1c9db7fdc8eda (cited by lk-1559ffd5-a45e-4195-b03e-a346a35ea557)

```text
Art. 4. Artikel 1 is van toepassing op de vanaf 1 april 2022 betaalde of toegekende bezoldigingen.
De overige artikelen van dit koninklijk besluit zijn van toepassing op de vanaf 1 januari 2025 betaalde of toegekende bezoldigingen.
```

### agency-agreement-team-work-royal-decree-2024-09-16 p-5d888860d67a6632312d46d2 (context by lk-1559ffd5-a45e-4195-b03e-a346a35ea557)

```text
Art. 5. De minister die bevoegd is voor Financiën is belast met de uitvoering van dit besluit.
```

### various-fiscal-provisions-act-2022-12-21 p-2a5a30e9cecc3477a0f0e8d4 (context by lk-1559ffd5-a45e-4195-b03e-a346a35ea557)

```text
Art. 29. In artikel 246, tweede lid, tweede streepje, van hetzelfde Wetboek, vervangen bij de wet van 3 augustus 2016, worden de woorden "door de Autoriteit voor financiële Diensten en Markten erkende" ingevoegd tussen de woorden "in een" en het woord "beleggingsvennootschap" en worden de woorden "of in een gereglementeerde vastgoedvennootschap" vervangen door de woorden ", gereglementeerde vastgoedvennootschap, Europese langetermijnbeleggingsinstelling of in een bij de FOD Financiën op de lijst van de gespecialiseerde vastgoedbeleggingsfondsen ingeschreven vennootschap".
```

### various-fiscal-provisions-act-2022-12-21 p-ccf12a835df92647c7290ca6 (cited by lk-1559ffd5-a45e-4195-b03e-a346a35ea557)

```text
Art. 30. In artikel 2755 van hetzelfde Wetboek, laatstelijk gewijzigd bij de wet van 28 maart 2022, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1, achtste lid, worden de woorden "op voorwaarde dat zij het akkoord hebben gekregen" vervangen door de woorden "op voorwaarde dat zij op de door de Koning bepaalde wijze het akkoord hebben gekregen";
2° in paragraaf 2, zevende lid, worden de woorden "op voorwaarde dat zij het akkoord hebben gekregen" vervangen door de woorden "op voorwaarde dat zij op de door de Koning bepaalde wijze het akkoord hebben gekregen";
3° in paragraaf 4, zesde lid, worden de woorden "op voorwaarde dat zij het akkoord hebben gekregen" vervangen door de woorden "op voorwaarde dat zij op de door de Koning bepaalde wijze het akkoord hebben gekregen";
4° in paragraaf 5, zesde lid, worden de woorden "op voorwaarde dat zij het akkoord hebben gekregen" vervangen door de woorden "op voorwaarde dat zij op de door de Koning bepaalde wijze het akkoord hebben gekregen".
```

### various-fiscal-provisions-act-2022-12-21 p-a42c9244ff3dead8efe5a3c6 (context by lk-1559ffd5-a45e-4195-b03e-a346a35ea557)

```text
Art. 31. In artikel 289ter/1, derde lid, van hetzelfde Wetboek, ingevoegd bij de wet van 29 juni 2011 en laatstelijk gewijzigd bij de wet van 5 juli 2022, worden de woorden "530 euro" vervangen door de woorden "540 euro".
```

### labour-act-1971 p-a6e78a280b8b4f7b594cffef (cited by lk-1fc2838a-c7e0-4a48-b80e-6456fb6c3ce3, lk-3494d022-062a-4e4d-89a4-df65c02cabec, lk-4d4df839-871a-46bc-9d47-8934e505843d)

```text
Art. 15. De Koning kan toestaan dat de werknemers twaalf maal per jaar 's zondags tewerkgesteld worden, zonder dat evenwel meer dan vier opeenvolgende weken van dit recht mag gebruik worden gemaakt :
1° in bedrijven die gedurende slechts een gedeelte van het jaar werken of waarin gedurende zekere seizoenen van het jaar intenser wordt gewerkt;
2° in bedrijven die in openlucht worden uitgeoefend en waarin de arbeid kan worden belemmerd door ongunstig weder.
De werkgever die zondagsarbeid met toepassing van het eerste lid doet verrichten, brengt dit binnen vierentwintig uur ter kennis van de door de Koning aangewezen ambtenaar.
```

### labour-act-1971 p-56896541c7333c44d793c993 (cited by lk-1fc2838a-c7e0-4a48-b80e-6456fb6c3ce3, lk-3494d022-062a-4e4d-89a4-df65c02cabec)

```text
Art. 16. De werknemers die zondagsarbeid verrichten met toepassing van de artikelen 12, 13, 14 en 15, hebben recht op inhaalrust in de loop van de zes dagen die op de bewuste zondag volgen.
De rusttijd bedraagt een volle dag, indien de zondagsarbeid langer dan vier uren heeft geduurd en ten minste een halve dag indien hij niet langer dan vier uren heeft geduurd; in dit laatste geval moet de inhaalrust worden verleend vóór of na 13 uur en op die dag mag niet langer dan vijf uur arbeid worden verricht.
De Koning kan een andere regeling voor inhaalrust voorschrijven. Hij mag evenwel de in het tweede lid bepaalde duur van de inhaalrust niet wijzigen, tenzij om deze vast te stellen op de werkelijke duur van de verrichte zondagsarbeid.
```

### labour-act-1971 p-63a66554b15e01dd15b1e5db (context by lk-1fc2838a-c7e0-4a48-b80e-6456fb6c3ce3, lk-3494d022-062a-4e4d-89a4-df65c02cabec, lk-475ffa10-60fa-4a64-b10c-aa9f1985f58b)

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
Dossiernummer : 1971031602
Naar boven
Naar boven
```

### labour-act-1971 p-ba68551f3619e2bbedddbe16 (cited by lk-1fc2838a-c7e0-4a48-b80e-6456fb6c3ce3, lk-3494d022-062a-4e4d-89a4-df65c02cabec, lk-475ffa10-60fa-4a64-b10c-aa9f1985f58b)

```text
Titel
1971031602
16 MAART 1971. - Arbeidswet(NOTA : Raadpleging van vroegere versies vanaf 24-01-1985 en tekstbijwerking tot 01-06-2026)
Bron: Tewerkstelling en Arbeid
Publicatie: 30 maart 1971
Nummer: 1971031602
bladzijde: 3931
Dossiernummer: 1971-03-16/02
Inwerkingtreding : 9 april 1971
Erratum :Publicatie van 12 oktober 1971, nummer 1971031605, ERRATUM
50 gearchiveerde versies
586 uitvoeringbesluiten
```

### labour-act-1971 p-f35053acdc31aa97756e2642 (context by lk-1fc2838a-c7e0-4a48-b80e-6456fb6c3ce3, lk-3494d022-062a-4e4d-89a4-df65c02cabec, lk-475ffa10-60fa-4a64-b10c-aa9f1985f58b)

```text
Inhoudstafel
HOOFDSTUK I. - Toepassingsgebied.
```

### labour-act-1971 p-c41018141022578d322ead46 (context by lk-1fc2838a-c7e0-4a48-b80e-6456fb6c3ce3, lk-3494d022-062a-4e4d-89a4-df65c02cabec, lk-4d4df839-871a-46bc-9d47-8934e505843d)

```text
Art. 10.De Koning kan het verrichten van gevaarlijke of ongezonde arbeid aan [1 ...]1 jeugdige werknemers verbieden of afhankelijk maken van de inachtneming van bepaalde beschermingsmaatregelen.
----------
(1)<W 2010-04-28/01, art. 116, 029; Inwerkingtreding : 20-05-2010>
```

### labour-act-1971 p-436105e921b38c5a30d79880 (cited by lk-1fc2838a-c7e0-4a48-b80e-6456fb6c3ce3, lk-3494d022-062a-4e4d-89a4-df65c02cabec, lk-4d4df839-871a-46bc-9d47-8934e505843d)

```text
Art. 10bis. <W 24-02-1978, art. 12> De personen die de leeftijdsgrens, bepaald in of in uitvoering van artikel 6 van de wet van 24 februari 1978, betreffende de arbeidsovereenkomst voor betaalde sportbeoefenaars niet bereikt hebben, mogen niet worden tewerkgesteld krachtens een arbeidsovereenkomst voor betaalde sportbeoefenaars.
HOOFDSTUK III. - Arbeids- en rusttijden.
Afdeling 1. - Zondagsrust.
```

### labour-act-1971 p-c7f7c64dcd1660ca97aed747 (context by lk-1fc2838a-c7e0-4a48-b80e-6456fb6c3ce3, lk-3494d022-062a-4e4d-89a4-df65c02cabec, lk-4d4df839-871a-46bc-9d47-8934e505843d)

```text
Art. 11. Het is verboden werknemers 's zondags tewerk te stellen.
```

### labour-act-1971 p-d4ab5a3e7943bd6840216d67 (cited by lk-1fc2838a-c7e0-4a48-b80e-6456fb6c3ce3, lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e, lk-3494d022-062a-4e4d-89a4-df65c02cabec, lk-4d4df839-871a-46bc-9d47-8934e505843d)

```text
Art. 33. § 1. Jeugdige werknemers die overwerk verrichten, hebben recht op inhaalrust, waarvan de duur gelijk is aan die van het verrichte overwerk. De inhaalrust wordt op de arbeidsduur aangerekend.
Behoudens afwijking toegestaan door de in artikel 32, § 1, tweede lid, bedoelde ambtenaar wordt de inhaalrust ineens genomen vóór het einde van de week welke volgt op die waarin het overwerk is verricht.
§ 2. (Wanneer jeugdige werknemers op zondagen of op bijkomende rustdagen tewerkgesteld worden, mag de inhaalrust niet minder bedragen dan zesendertig opeenvolgende uren.
Jeugdige werknemers die arbeid op zondagen, bijkomende rustdagen of feestdagen verrichten, hebben recht op inhaalrust overeenkomstig het bepaalde respectievelijk in artikel 16 van deze wet wat betreft de zondagsrust en in de artikelen 11 en 12 van de wet van 4 januari 1974 betreffende de feestdagen.) <W 1995-03-21/32, art. 9, 012; Inwerkingtreding : 01-05-1995>
```

### labour-act-1971 p-eb6a6fa9842a591b0eed81f4 (context by lk-1fc2838a-c7e0-4a48-b80e-6456fb6c3ce3)

```text
Art. 34. Jeugdige werknemers mogen niet meer dan vier en een half uur ononderbroken arbeid verrichten.
Wanneer de arbeidstijd op een dag meer dan vier en een half uur bedraagt, wordt een half uur rust gegeven. Bedraagt hij meer dan zes uur, dan duurt de rusttijd een uur, waarvan een half uur ineens moet worden genomen.
De Koning kan bijzondere regelingen ten aanzien van de voorgeschreven rust treffen, zonder de duur ervan te verminderen. Hij kan niettemin, met instemming van het bevoegde paritair comité, de rusttijd van een uur tot een half uur verminderen, wanneer zulks om technische redenen noodzakelijk is, inzonderheid wanneer ploegenarbeid wordt verricht.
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

### fod-withholding-summary p-7d275ac1bae4cd3b1dfdf15d (context by lk-2375598e-871e-4bff-9d72-627d3a613591)

```text
Samenvatting inhoudingsplicht voor FOD Financiën
```

### fod-withholding-summary p-bb3016ab7e89cad74bd79a03 (cited by lk-2375598e-871e-4bff-9d72-627d3a613591)

```text
Wie is betrokken?
De opdrachtgevers, ondernemers en onderaaannemers die bepaalde activiteiten uitvoeren (of laten uitvoeren):
in de bouwsector, met inbegrip van de levering van stortklaar beton1 (let op: bepaalde activiteiten in de landbouw-, tuinbouw- en bosbouwsector zijn uitgesloten (This hyperlink opens a new window)),
in de sector van de bewakings- en/of toezichtsdiensten2,
in de vleessector3.
Voor meer informatie over de bedoelde activiteiten: MyMinfin(externe link) (pagina 'Interactieve diensten').
```

### fod-withholding-summary p-2fbf3cbd2e44a7e37db5de97 (cited by lk-2375598e-871e-4bff-9d72-627d3a613591)

```text
Wat moet men doen?
Die opdrachtgevers, aannemers en onderaannemers moeten nagaan of hun aannemers of onderaannemers fiscale en niet-fiscale schulden hebben.
Als dat het geval is, moeten zij een bepaald percentage van het factuurbedrag inhouden en doorstorten aan de FOD Financiën4.
Opgelet: ook voor de Sociale Zekerheid bestaat er een inhoudingsplicht. Voor meer informatie: socialsecurity.be(externe link) (Onderneming > Inhoudingsplicht ).
```

### fod-withholding-summary p-39168b501d50d68e112c51c8 (cited by lk-2375598e-871e-4bff-9d72-627d3a613591)

```text
Hoe schulden nagaan?
Ga na of de aannemer of de onderaannemer fiscale of niet-fiscale (of sociale) schulden heeft via checkinhoudingsplicht.be(externe link).
Voor meer informatie over deze dienst en over het doorstorten van de inhouding kunt u terecht in de FAQ onder deze samenvatting.
```

### fod-withholding-summary p-59fec9d82d85eaa7892ee225 (context by lk-2375598e-871e-4bff-9d72-627d3a613591)

```text
Wat gebeurt er bij het niet naleven van de inhoudingsplicht?
De opdrachtgevers, aannemers en onderaannemers riskeren:
een administratieve geldboete gelijk aan het dubbel van het bedrag dat had moeten worden ingehouden en doorgestort5,
hoofdelijk aansprakelijk gesteld te worden (in zekere mate) voor de betaling van de fiscale en niet-fiscale schulden van hun medecontractant6.
Voor meer informatie: MyMinfin(externe link) (pagina 'Interactievediensten').
```

### fod-withholding-summary p-b369cdfc92fec052536787f2 (cited by lk-2375598e-871e-4bff-9d72-627d3a613591)

```text
Voetnoten
1 Artikel 20, §2 van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de btw.
2 Artikel 1 van het koninklijk besluit van 27 december 2007 tot uitvoering van artikel 53 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen, hierna WMGI, en/of de artikelen 400, 403, 404 en 406 van het Wetboek van de inkomstenbelastingen 1992, hierna WIB 92, oud, en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, zoals gewijzigd bij het koninklijk besluit van 20.12.2019 tot uitvoering van het WMGI, en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk.
3 Artikel 2 van het voornoemde koninklijk besluit van 27 december 2007.
4 Artikel 55 WMGI en/of het artikel 403 WIB 92, oud.
5 Artikel 393, §1 en 2 WIB 92 en/of artikel 404 WIB 92, oud.
6 Artikel 54 WMGI en/of artikel 402 WIB 92, oud.
```

### fod-withholding-summary p-e68feaa3cde47573efd4cb06 (context by lk-2375598e-871e-4bff-9d72-627d3a613591)

```text
Bouwsector
Lees Meer
```

### recovery-code-art-58 p-82386ce7af8b966824855dbc (context by lk-2375598e-871e-4bff-9d72-627d3a613591)

```text
<span id="ms-rterangecursor-start" RteNodeId="1"></span><span id="ms-rterangecursor-end"></span>Artikel 58, Wetboek Invordering
```

### recovery-code-art-58 p-54dfe4105857b24085801843 (cited by lk-2375598e-871e-4bff-9d72-627d3a613591)

```text
Art. 58 treedt in werking op 01.01.2020 (art. 2 en 139, 1ste lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)
[De Koning kan voor iedere categorie van schuldvordering een vroegere datum van inwerkingtreding bepalen (art. 139, 2de lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)]
De artikelen 54 en 55 zijn niet van toepassing op de opdrachtgever-natuurlijke persoon in de mate dat hij voor louter privédoeleinden de in artikel 53, eerste lid, 1°, vermelde werken laat uitvoeren.
```

### recovery-code-art-55 p-09cd636441a49a7fcd17daae (context by lk-2375598e-871e-4bff-9d72-627d3a613591)

```text
Art. 55 treedt in werking op 01.01.2020 (art. 2 en 139, 1ste lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)
[De Koning kan voor iedere categorie van schuldvordering een vroegere datum van inwerkingtreding bepalen (art. 139, 2de lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)]
```

### recovery-code-art-55 p-0092b24d6492a5a0f04cfbbd (cited by lk-2375598e-871e-4bff-9d72-627d3a613591)

```text
§ 1. De opdrachtgever die voor de in artikel 53, eerste lid, 1°, vermelde werken, een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, is verplicht bij die betaling 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde, in te houden en te storten aan de door de Koning aangewezen ambtenaar volgens de door Hem bepaalde modaliteiten.
```

### recovery-code-art-55 p-0efd8e5d3aecc5d521db4e14 (cited by lk-2375598e-871e-4bff-9d72-627d3a613591)

```text
§ 2. De aannemer die voor de in artikel 53, eerste lid, 1°, vermelde werken, een deel of het geheel van de prijs betaalt aan een onderaannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, is verplicht bij die betaling 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde, in te houden en te storten aan de door de Koning aangewezen ambtenaar volgens de door Hem bepaalde modaliteiten.
```

### recovery-code-art-55 p-bb3b7b39b51fa15c5cb201df (context by lk-2375598e-871e-4bff-9d72-627d3a613591)

```text
§ 4. Wanneer de in de paragrafen 1 en 2 bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs van de werken aan een aannemer of onderaannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, wordt de in artikel 54, §§ 1 en 2, bedoelde hoofdelijke aansprakelijkheid niet toegepast.
Wanneer de in paragrafen 1 en 2 bedoelde inhouding en storting niet correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs van de werken aan een aannemer of onderaannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, worden bij de toepassing van de in artikel 54, §§ 1 en 2, bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld.
```

### recovery-code-art-55 p-2bba2ae34f1f7d38f95a79c2 (cited by lk-2375598e-871e-4bff-9d72-627d3a613591)

```text
§ 5. Teneinde het bestaan van fiscale en niet-fiscale schulden in hoofde van de medecontractant te kunnen vaststellen, stelt de Federale Overheidsdienst Financiën een gegevensbank ter beschikking van het publiek die bewijskracht heeft voor de toepassing van de artikelen 54 en 55.
Wanneer de opdrachtgever of aannemer met behulp van die gegevensbank vaststelt dat hij de in de paragrafen 1 en 2 vermelde inhoudingen moet doen, en wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7.143 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft. Dit attest houdt rekening met de schuld op de dag waarop het is opgesteld. De Koning bepaalt de geldigheidstermijn van dit attest. Indien zijn medecontractant bevestigt dat de fiscale en niet-fiscale schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het attest niet binnen de maand na de aanvraag overlegt, is de opdrachtgever of de aannemer ertoe gehouden 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde, in te houden en te storten.
```

### recovery-code-art-55 p-ca666b97bb201a4a20e8cb9b (cited by lk-2375598e-871e-4bff-9d72-627d3a613591)

```text
§ 3. De in dit artikel bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling.
```

### recovery-code-art-53 p-d6e0acba46cb3ad2b05c47d9 (context by lk-2375598e-871e-4bff-9d72-627d3a613591)

```text
17) teelt van andere meerjarige gewassen;
18) boomkwekerijen, met uitzondering van bosboomkwekerijen;
19) overige plantenvermeerdering;
20) ondersteunende activiteiten in verband met de teelt van gewassen;
21) voorbereiden van landbouwvelden;
22) opzetten van een teelt;
23) besproeien van gewassen ook vanuit de lucht;
24) snoeien van fruitbomen en van wijnstokken;
25) overplanten van rijst en uitdunnen van bieten;
26) verhuur van landbouwmachines en -werktuigen met bedieningspersoneel;
27) ongediertebestrijding (ook konijnen) met betrekking tot de landbouw;
28) exploitatie van irrigatiesystemen voor de landbouw;
29) bosbouw en andere bosbouwactiviteiten;
30) exploitatie van bossen;
31) verzamelen van in het wild groeiende producten met uitzondering van hout;
32) ondersteunende diensten in verband met de bosbouw;
33) landschapsverzorging.
b) de door de Koning bepaalde activiteiten of werkzaamheden;
2° ‘opdrachtgever’: eenieder die de opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;
3° ‘aannemer’:
```

### recovery-code-art-53 p-8bce7cf4f3abf43d13f95723 (cited by lk-2375598e-871e-4bff-9d72-627d3a613591)

```text
a) eenieder die zich er toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten uitvoeren;
b) iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
c) wanneer de Koning gebruik heeft gemaakt van de delegatie die hem is gegeven in het derde lid, de aannemer die gelijkgesteld wordt met de opdrachtgever.
4° ‘onderaannemer’: eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen;
5° ‘fiscale en niet-fiscale schulden’:
a) de sommen verschuldigd uit hoofde van fiscale en niet-fiscale schuldvorderingen, met inbegrip van de niet-betaalde bedragen in het kader van de hoofdelijke aansprakelijkheid bedoeld in artikel 54;
b) de sommen verschuldigd uit hoofde van buitenlandse fiscale schuldvorderingen waarvoor invorderingsbijstand is gevraagd in het kader van internationale en communautaire rechtsinstrumenten.
De sommen waarvoor een correct nageleefd afbetalingsplan bestaat en de schulden in de opschorting tijdens de periode van opschorting die wordt bedoeld in het Wetboek van economisch recht, boek XX, titel V, met betrekking tot de gerechtelijke reorganisatie, worden niet beschouwd als schulden in de zin van de artikelen 54 tot 59.
De Koning kan, voor de in het eerste lid, 1°, b, bedoelde activiteiten of werkzaamheden, na het eenparig advies van de bevoegde paritaire comités of subcomités, de aannemer gelijkstellen met de opdrachtgever. In dat geval neemt de aannemer alle rechten en verplichtingen van de opdrachtgever bedoeld in de artikelen 54 tot 59 over.
```

### employment-contracts-act-1978 p-9a274f2adab4901f1697823c (context by lk-2faf3176-51fd-49de-aea1-860f1411fcf1)

```text
Art. 30bis.<Ingevoegd bij W 1991-05-29/31, art. 1, 023; Inwerkingtreding : 20-07-1991> [1 � 1.]1 De werknemer heeft het recht om van het werk afwezig te zijn om dwingende redenen.
De nadere regelen voor de uitoefening van dat recht en inzonderheid de duur van de afwezigheid, de ervoor in aanmerking komende gebeurtenissen en gebeurlijk het aantal dagen van die afwezigheid worden vastgesteld bij een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad en, wat de werknemers betreft waarop voornoemde collectieve arbeidsovereenkomst niet van toepassing is door de Koning. [1 De aldus vastgestelde duur van de afwezigheid bedraagt minstens tien arbeidsdagen per kalenderjaar.]1
Onverminderd gunstiger bepalingen kan de Koning voor de werknemers die niet worden bedoeld door de collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad het aantal dagen vaststellen gedurende welke de werknemer van het werk mag wegblijven met behoud van loon.
[1 � 2. De werknemer heeft het recht om, in het kader van paragraaf 1, van het werk afwezig te zijn gedurende maximaal vijf, al dan niet aaneensluitende, dagen per kalenderjaar, met het oog op het verlenen van persoonlijke zorg of steun aan een gezinslid of een familielid dat om een ernstige medische reden behoefte heeft aan aanzienlijke zorg of steun, volgens de voorwaarden en regels waarin deze paragraaf voorziet.
Voor de toepassing van deze paragraaf wordt verstaan onder:
1� gezinslid: elke persoon die samenwoont met de werknemer;
2� familielid: de echtgenoot van de werknemer of de persoon met wie de werknemer wettelijk samenwoont, zoals geregeld door de artikelen 1475 en volgende van het oud Burgerlijk Wetboek, alsook de bloedverwanten tot de eerste graad van de werknemer;
3� een ernstige medische reden als gevolg waarvan men behoefte heeft aan aanzienlijke zorg of steun: elke gezondheidstoestand, al dan niet het gevolg van een ziekte of medische ingreep, die door de behandelende arts als dusdanig wordt beschouwd en waarbij de arts oordeelt dat er behoefte is aan aanzienlijke zorg of steun;
4� zorg of steun: elke vorm van sociale, familiale of emotionele bijstand of verzorging.
De werknemer die gebruik wenst te maken van het recht op zorgverlof, zoals bedoeld in deze paragraaf, stelt zijn werkgever hier vooraf van in kennis.
De werknemer bezorgt de werkgever ter staving van zijn afwezigheid zo spoedig mogelijk een attest dat in het kalenderjaar waarin het zorgverlof wordt opgenomen door de behandelend arts van het betrokken gezinslid of familielid is afgeleverd en waaruit blijkt dat dit gezinslid of familielid om een ernstige medische reden behoefte heeft aan aanzienlijke zorg of steun. Dit attest mag de medische reden zelf niet vermelden.
Het recht op zorgverlof dat op basis van deze paragraaf wordt opgenomen, wordt aangerekend op het verlof om dwingende redenen bedoeld in paragraaf 1.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, een uitkering toekennen voor elke dag zorgverlof, als bedoeld in deze paragraaf, waarvoor de werknemer niet gerechtigd is op loon in het kader van paragraaf 1, het bedrag van deze uitkering bepalen, alsmede de nadere voorwaarden en regelen tot toekenning ervan.
De werkgever stelt geen handelingen die ertoe strekken eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer die gebruik maakt van zijn recht op zorgverlof, zoals bedoeld in deze paragraaf, gedurende een periode die ingaat op het ogenblik van de kennisgeving aan de werkgever, en uiterlijk op de dag van de opname van dit zorgverlof, en eindigt een maand na de opname ervan, behalve om redenen die vreemd zijn aan de opname van het zorgverlof.
De werkgever dient te bewijzen dat zulke redenen voorhanden zijn. Op verzoek van de werknemer stelt de werkgever hem er schriftelijk van in kennis.
Zo de ingeroepen reden tot staving van het ontslag niet beantwoordt aan het bepaalde in het zevende lid, of bij ontstentenis van reden, betaalt de werkgever aan de werknemer een forfaitaire vergoeding gelijk aan het brutoloon voor zes maanden, onverminderd de vergoedingen verschuldigd in geval van verbreking van de arbeidsovereenkomst.
Voor de toepassing van het zevende tot en met het negende lid wordt gelijkgesteld met een ontslag door de werkgever tijdens de periode van bescherming zoals bedoeld in het zevende lid, elke handeling van de werkgever na afloop van deze periode die ertoe strekt eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer en waarvoor tijdens deze periode enige voorbereiding werd getroffen. Onder het treffen van enige voorbereiding wordt eveneens begrepen, het nemen van de ontslagbeslissing.]1
----------
(1)<W 2022-10-07/08, art. 7, 104; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-5790a50c273391848dfa73b1 (cited by lk-2faf3176-51fd-49de-aea1-860f1411fcf1)

```text
Art. 30ter.<Ingevoegd bij W 2004-07-09/30, art. 293; Inwerkingtreding : 25-07-2004> � 1. De werknemer die in het kader van een adoptie een [3 minderjarig]3 kind in zijn gezin onthaalt, heeft, met het oog op de zorg voor dit kind, recht op een adoptieverlof gedurende een aaneengesloten periode van maximum zes weken [3 ...]3. Indien de werknemer ervoor kiest om niet het toegestane maximum aantal weken adoptieverlof op te nemen, dient het verlof ten minste een week of een veelvoud van een week te bedragen.
[3 Het adoptieverlof van zes weken per adoptieouder wordt als volgt opgetrokken voor de adoptieouder of voor beide adoptieouders samen :
1� met ��n week vanaf 1 januari 2019;
2� met twee weken vanaf 1 januari 2021;
3� met drie weken vanaf 1 januari 2023;
4� met vier weken vanaf 1 januari 2025;
5� met vijf weken vanaf 1 januari 2027.]3
[3 De Koning kan een vroegere datum van inwerkingtreding vastleggen voor het recht op de bijkomende weken als bedoeld in het tweede lid, 2� tot en met 5�.
Het tweede lid is enkel van toepassing op aanvragen gebeurd overeenkomstig paragraaf 3 vanaf de inwerkingtreding van de betrokken optrekking en voor zover het adoptieverlof ten vroegste aanvangt vanaf diezelfde datum van inwerkingtreding.
In geval van twee adoptieouders worden de bijkomende weken bedoeld in het tweede lid onderling tussen hen verdeeld, waarbij er, in voorkomend geval, rekening wordt gehouden met het recht op adoptieverlof van de andere adoptieouder bedoeld in artikel 18bis, � 2, van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen. De Koning kan bepalen op welke wijze de werknemer hiervan het bewijs levert.]3
De maximumduur van het adoptieverlof wordt verdubbeld wanneer het kind getroffen is door een lichamelijke of geestelijke ongeschiktheid van ten minste 66 pct of een aandoening heeft die tot gevolg heeft dat ten minste 4 punten toegekend worden in pijler 1 van de medisch-sociale schaal in de zin van de regelgeving betreffende de kinderbijslag [4 of dat ten minste 9 punten toegekend worden in alle drie de pijlers samen van de medisch-sociale schaal in de zin van de regelgeving betreffende de kinderbijslag]4.
[3 De maximumduur van het adoptieverlof wordt met twee weken per adoptieouder verlengd bij de gelijktijdige adoptie van meerdere minderjarige kinderen.]3
[5 � 1/1. Om het recht op adoptieverlof te kunnen uitoefenen, moet dit verlof een aanvang nemen binnen twee maanden volgend op de inschrijving van het kind als deel uitmakend van het gezin van de werknemer in het bevolkingsregister of in het vreemdelingenregister van de gemeente waar hij zijn verblijfplaats heeft.
Niettemin, in geval van een interlandelijke adoptie, kan het adoptieverlof al een aanvang nemen vanaf de dag na de goedkeuring van de beslissing door de bevoegde centrale autoriteit van de gemeenschap om het kind aan de adoptant toe te vertrouwen overeenkomstig artikel 361-3, 5� of artikel 361-5, 4� van het Burgerlijk Wetboek, teneinde het kind op te halen in de Staat van herkomst met het oog op zijn daadwerkelijke onthaal in het gezin.
Met betrekking tot de interlandelijke adoptie kan de Koning bepalen in welke gevallen en onder welke voorwaarden en nadere regels er kan worden afgeweken van het aaneengesloten karakter van het adoptieverlof zoals bepaald bij � 1, eerste lid.]5
� 2. Tijdens het adoptieverlof geniet de werknemer een uitkering, waarvan het bedrag wordt bepaald door de Koning, en die de werknemer wordt uitbetaald in het raam van de verzekering voor geneeskundige verzorging en uitkeringen.
De Koning kan evenwel bepalen dat de werknemer voor een gedeelte van het adoptieverlof zijn recht op loon blijft behouden ten laste van de werkgever.
� 3. De werknemer die gebruik wenst te maken van het recht op adoptieverlof dient zijn werkgever ten minste ��n maand v��r de opname van het verlof hiervan schriftelijk op de hoogte te brengen. [5 Deze termijn kan in overeenstemming tussen de werkgever en de werknemer worden ingekort.]5
De kennisgeving gebeurt door middel van een aangetekend schrijven of door overhandiging van een geschrift, waarvan het duplicaat voor ontvangst wordt ondertekend door de werkgever. De kennisgeving dient de begin- en einddatum van het adoptieverlof te vermelden.
De werknemer dient uiterlijk op het ogenblik waarop het adoptieverlof ingaat, aan de werkgever de documenten te verstrekken ter staving van de gebeurtenis die het recht op adoptieverlof doet ontstaan.
```

### employment-contracts-act-1978 p-2c0fc8ccebccaa5327cf0782 (cited by lk-2faf3176-51fd-49de-aea1-860f1411fcf1)

```text
� 4. De werkgever mag geen handeling stellen die tot ertoe strekt eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer die gebruik maakt van zijn recht op adoptieverlof, gedurende een periode die ingaat twee maanden v��r de opname van dit verlof en eindigt ��n maand na het einde ervan, behalve om redenen die vreemd zijn aan de opname van het adoptieverlof.
De werkgever dient te bewijzen dat zulke redenen voorhanden zijn.
Zo de ingeroepen reden tot staving van het ontslag niet beantwoordt aan het bepaalde in het eerste lid of bij ontstentenis van reden, moet de werkgever aan de werknemer een forfaitaire vergoeding betalen gelijk aan het [6 brutoloon voor zes maanden]6, onverminderd de vergoedingen verschuldigd in geval van verbreking van de arbeidsovereenkomst.
Deze vergoeding mag evenwel niet worden samen genoten met andere vergoedingen die zijn bepaald in het kader van een bijzondere beschermingsprocedure tegen ontslag.
[6 � 5. Wanneer de werknemer die zijn werkgever overeenkomstig paragraaf 3, eerste en tweede lid, op de hoogte heeft gebracht van de opname van het adoptieverlof, zijn arbeidsovereenkomst voor uitvoering van tijdelijke arbeid of zijn arbeidsovereenkomst voor een bepaalde tijd niet hernieuwd ziet, wordt deze niet-hernieuwing geacht verband te houden met de opname van het adoptieverlof.
Op verzoek van de werknemer stelt de werkgever hem schriftelijk in kennis van de redenen voor de niet-hernieuwing. De werkgever dient te bewijzen dat de niet-hernieuwing van de betrokken arbeidsovereenkomst vreemd is aan de opname van het adoptieverlof.
Zo de ingeroepen reden tot staving van de niet-hernieuwing van de betrokken arbeidsovereenkomst niet vreemd is aan de opname van het adoptieverlof, of bij ontstentenis van reden, zal de werkgever aan de werknemer een forfaitaire vergoeding betalen die gelijk is aan het brutoloon voor drie maanden.
Voor de toepassing van deze paragraaf wordt de gebruiker van een uitzendkracht beschouwd als de werkgever.]6
----------
(3)<W 2018-09-06/12, art. 2, 092; Inwerkingtreding : 01-01-2019>
(4)<W 2018-12-14/02, art. 2, 093; Inwerkingtreding : 31-12-2018>
(5)<W 2018-09-06/12, art. 2/1, 092; Inwerkingtreding : 01-01-2019>
(6)<W 2022-10-07/08, art. 8, 104; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-feb3ba863fa5dda3151d40d2 (context by lk-2faf3176-51fd-49de-aea1-860f1411fcf1)

```text
Art. 30quater.<Ingevoegd bij W 2007-04-27/35, art. 57, Inwerkingtreding : 08-05-2007> � 1. De werknemer die is aangesteld als pleegouder door de rechtbank, door een door de gemeenschap erkende dienst voor pleegzorg, door de diensten van l'Aide � la Jeunesse of door het Comit� Bijzondere Jeugdbijstand heeft het recht om van het werk afwezig te zijn voor de vervulling van verplichtingen en opdrachten of om het hoofd te bieden aan situaties die voortvloeien uit de plaatsing in zijn gezin van ��n of meerdere personen die in het kader van die pleegzorg aan hem zijn toevertrouwd. De duur van de afwezigheid mag 5 dagen per jaar niet overschrijden. Indien het pleeggezin bestaat uit twee werknemers, die beiden zijn aangesteld als pleegouder, dienen deze dagen onder hen te worden verdeeld.
� 2. Onverminderd gunstiger regelingen kan de Koning, na advies van de Nationale Arbeidsraad, op algemene wijze, het aantal dagen, bedoeld in � 1, verhogen.
Vanaf 1 januari 2008 verhoogt de Koning, na advies van de Nationale Arbeidsraad, het aantal dagen, bedoeld in � 1, tot maximum 10 per kalenderjaar en per gezin.
De Koning bepaalt tevens, na advies van de Nationale Arbeidsraad, wat moet worden begrepen onder pleegouder en pleeggezin en stelt de nadere regelen vast voor de uitoefening van het recht op afwezigheid van het werk, inzonderheid de soort plaatsing, de soort verplichtingen, opdrachten en situaties die voortvloeien uit de plaatsing in zijn gezin en de wijze en het tijdstip waarop de werkgever moet verwittigd worden. De Koning kan eveneens het in � 1 bedoelde aantal dagen aanpassen ten aanzien van sommige categorie�n van werknemers.
```

### labour-act-1971 p-fc1c4325b62d3bf7b7bdc380 (cited by lk-3494d022-062a-4e4d-89a4-df65c02cabec, lk-4d4df839-871a-46bc-9d47-8934e505843d)

```text
Art. 14.§ 1.In de andere kleinhandelszaken dan die waarin de zondagsarbeid toegelaten werd in uitvoering van artikel 13, mogen de werknemers 's zondags van 8 uur 's morgens tot 's middags worden tewerkgesteld.
Nochtans kan de Koning in bepaalde gemeenten :
1° deze tewerkstelling op zondag verbieden of de duur ervan beperken;
2° deze tewerkstelling op zondag gedurende ten hoogste zes weken per jaar toelaten op andere uren of gedurende een groter aantal uren dan bepaald in het eerste lid, wanneer bijzondere omstandigheden dit vorderen.
§ 2. [1 In badplaatsen, luchtkuuroorden en toeristische centra mogen de werknemers 's zondags tewerkgesteld worden in kleinhandelszaken en kapperssalons, op voorwaarde dat de tewerkstelling op zondag in toepassing van deze paragraaf voor elke individuele werknemer wordt beperkt tot 39 zondagen per kalenderjaar.
De Koning bepaalt wat moet worden verstaan onder badplaatsen, luchtkuuroorden en toeristische centra, met inbegrip van de voorwaarden en de procedure voor erkenning van badplaatsen, luchtkuuroorden en toeristische centra.]1
----------
(1)<W 2018-10-11/19, art. 2, 041; Inwerkingtreding : 10-11-2018>
```

### labour-act-1971 p-cb2041321b97f068b281ac6e (cited by lk-3494d022-062a-4e4d-89a4-df65c02cabec, lk-4d4df839-871a-46bc-9d47-8934e505843d)

```text
Art. 12. Volgende werkzaamheden mogen 's zondags worden uitgevoerd in zoverre de normale exploitatie van het bedrijf het niet mogelijk maakt ze op een andere dag van de week uit te voeren :
1° toezicht op de bedrijfsruimte;
2° schoonmaken, herstellen en onderhouden, in zover deze werkzaamheden voor de regelmatige voortzetting van het bedrijf nodig zijn, alsmede de werkzaamheden buiten de produktie, die nodig zijn voor de regelmatige hervatting van het bedrijf de volgende dag;
3° arbeid verricht om het hoofd te bieden aan een voorgekomen of dreigend ongeval;
4° dringende arbeid aan machines of materieel en arbeid die door een onvoorziene noodzakelijkheid wordt vereist;
5° arbeid om beschadiging van grondstoffen of voortbrengselen te voorkomen.
De werkzaamheden bedoeld in het eerste lid mogen zowel door de werknemers van het bedrijf als door andere werknemers worden uitgevoerd.
De bepalingen van dit artikel doen geen afbreuk aan die van de artikelen 76 en 77 van de wetten op de mijnen, groeven en graverijen, gecoördineerd bij koninklijk besluit van 15 september 1919.
```

### labour-act-1971 p-a78e32927b256e29166ba5f4 (context by lk-3494d022-062a-4e4d-89a4-df65c02cabec, lk-4d4df839-871a-46bc-9d47-8934e505843d)

```text
Art. 13. De werknemers mogen 's zondags tewerkgesteld worden in de bedrijven of voor het uitvoeren van werken aangewezen door de Koning.
```

### labour-act-1971 p-9489352f5707f2246a382bf7 (context by lk-475ffa10-60fa-4a64-b10c-aa9f1985f58b)

```text
Art. 19bis. <W 1985-01-22/30, art. 145, 002> De tijd, door een jeugdige werknemer die nog onderworpen is aan de deeltijdse leerplicht zoals bedoeld bij artikel 1, § 1, van de wet van 29 juni 1983 betreffende de leerplicht besteed aan het volgen van onderwijs met beperkt leerplan of aan een voor de vervulling van de leerplicht erkende vorming, wordt als arbeidsduur beschouwd.
```

### fps-employment-posting-sheet-pc124-en p-477c493de4364d36d50e2b60 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
January 2026: indexation%: 0.2185875
For companies where the payment periods do not begin to run on the first day of the month, the rule is
that wage adjustments resulting from the linking to the index apply with effect from the next payment
period onwards after the change.
CLA of 12 June 2014 (123 027) (R.D. 10/04/2015 – B.O.G. 06/05/2015)
This CLA comes into effect on 1 July 2014 for an indefinite period.
CLA of 1 December 2021 (170263) R.D. 26/06/2022 – B.O.G. 23/11/2022
This CLA comes into effect on 1 December 2021 for an indefinite period
2.1.1 Adults
Hourly schedule (on weekly basis) 40 hours/week – (Last update: 01/10/2026)
Category Hourly wage
Cat. I 18,747 €
Cat. IA (Cat. I + 5%) 19,680 €
Cat. II 19,985 €
Cat. IIA (Cat. II + 5%) 20,984 €
Cat. III 21,254 €
Cat. IV 22,561 €
Head of team (III) (Cat. III + 10%) 23,379 €
Head of team (IV) (Cat. IV + 10%) 24,790 €
Foreman (Cat. IV + 20%) 27,003 €
```

### fps-employment-posting-sheet-pc124-en p-b42c5c5e1624312c1f06590e (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
The hourly wage of the Head of a team has to be at least 10% higher than the wage.
For the head of a team consisting of blue collar workers with different professional qualifications, the
wage paid to the head of a team may not be inferior to the conventional wage of the blue collar
workers with the highest professional qualifications, plus 10 %.
CLA of 12 June 2014 (123570) (R.D. 10/04/2015 – B.O.G. 29/04/2015)
This CLA comes into effect on 1 July 2014 for an indefinite period
The seniority of a manual worker who, after a fixed-term contract or a replacement contract, is hired
by the same employer with an open-ended contract, is taken into account for the determination of the
salary scale and the notice period.
No new probationary period can be agreed upon if, after several fixed-term or replacement contracts
of at least 6 months, a manual worker is hired for the same job with an open-ended contract.
CLA of 13 September 2007 (85650) R.D. 18/05/2008 – B.O.G. 03/07/2008
This CLA comes into effect on 1 November 2007 for an indefinite period.
JC 124 7
Latest modification: 13/10/2026
2.1.2 Job classification
CLA of 12 June 2014 (123570) (R.D. 10/04/2015 - B.O.G.29/04/2015)
amended by CLA of 30 September 2019 (155 214) (R.D. 06/03/2020 - B.O.G.13/05/2020)
amended by CLA of 9 January 2020 (157.427) (R.D. 22/06/2020 - B.O.G.03/08/2020)
amended by CLA of 20 January 2022 (172.483) (R.D.14/10/2022 - B.O.G.22/12/2022)
```

### fps-employment-posting-sheet-pc124-en p-5667e278739321fae39d34b3 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
art.5 is amended by CLA 155214 et CLA 157427
Art.6, 3rd paragraph, 3rd indent is amended by CLA 172483
Art.11bis added by CLA 172483
2.1.2.1 Scope
```

### fps-employment-posting-sheet-pc124-en p-d3e6aa8505422bb9cbdec621 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
necessary chemical products and their subsequent application provided that the application
of these products requires a particular knowledge of chemical processes or techniques;
• Soil remediation works, which do not imply the use of specific chemical processes, including
ex situ and in situ cleaning, the storage and/or treatment of the removed and transported
earth;
• Treatment of inert and non-hazardous waste in plants especially used for the treatment of
waste resulting from construction works;
b) Enterprises whose activity is the manufacture and installation or the installation only of all
kinds of wooden objects and products meant to become immovable by their intended use.
Also fall within the scope of this joint committee: the enterprises (in other words, natural or legal
persons or individuals) which usually do not perform any activity in the construction sector but
occasionally carry out construction works for their own account, by appealing to construction workers
specially hired for that purpose, in order to sell the building, in full or in part. The competence of the
joint committee is restricted to the duration of the works and to the aforementioned workers.
This joint committee is not responsible for the seagoing personnel of enterprises performing activities
of dredging at sea.
JC 124 6
Latest modification: 13/10/2026
2 Remuneration
2.1 Wage scale (gross)
```

### fps-employment-posting-sheet-pc124-fr p-9465024ee3ca76d85f4b172c (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
leur propre compte avec des ouvriers du bâtiment spécialement engagés à cet effet et en vue de
CP 124 6
Dernière adaptation: 13/10/2026
vendre cette construction en tout ou en partie. La compétence de la commission paritaire se limite à
la durée de ces travaux de construction et aux ouvriers précités.
La commission paritaire n’est pas compétente pour le personnel navigant des entreprises qui
effectuent des travaux de dragage sur mer.
2 Rémunération
2.1 Barème salarial (brut)
Pour les entreprises où les périodes de paiement ne prennent pas cours le premier jour du mois, les
adaptations salariales découlant de la liaison à l’index prennent cours à la première période de
paiement suivant la modification.
CCT du 12 juin 2014 (123027) (A.R. 10/04/2015 – M.B. 06/05/2015)
Cette CCT entre en vigueur le 1er juillet 2014 pour une durée indéterminée.
CCT du 1er décembre 2021 (170263) (A.R. 26/06/2022 – M.B. 23/11/2022)
Cette CCT entre en vigueur le 1er décembre 2021 pour une durée indéterminée
2.1.1 Majeurs
Régime (sur base hebdomadaire) 40 heures/semaine – (Dernière indexation : 01/10/2026)
Catégorie Salaire horaire
Cat. I 18,747 €
```

### fps-employment-posting-sheet-pc124-fr p-96fb8e07d1421538dc84a3f1 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Cat. IA (Cat. I + 5%) 19,680 €
Cat. II 19,985 €
Cat. IIA (Cat. II + 5%) 20,984 €
Cat. III 21,254 €
Cat. IV 22,561 €
Chef d'équipe (III) (Cat. III + 10%) 23,379 €
Chef d'équipe (IV) (Cat. IV + 10%) 24,790 €
Contremaître (Cat. IV + 20%) 27,003 €
Le chef d'équipe a droit à un salaire horaire dépassant d'au moins 10% celui correspondant à sa
propre qualification professionnelle.
Dans le cas du chef d'une équipe composée d'ouvriers de qualifications professionnelles différentes,
le salaire dû à ce chef d'équipe ne peut être inférieur au salaire conventionnel de l'ouvrier de la
qualification professionnelle la plus élevée, majoré de 10%.
CCT du 12 juin 2014 (123570) (A.R. 10/04/2015 – M.B. 29/04/2015)
Cette CCT entre en vigueur le 1er janvier 2009 pour une durée indéterminée.
CP 124 7
Dernière adaptation: 13/10/2026
L'ancienneté d'un ouvrier qui, à l'issue d'un contrat à durée déterminée ou d'un contrat de
remplacement, est engagé chez le même employeur dans le cadre d'un contrat à durée indéterminée,
est prise en considération pour la fixation du barème salarial et du délai de préavis.
```

### fps-employment-posting-sheet-pc124-fr p-a870c1b45e7d3a0799c769cc (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Une nouvelle période d'essai ne peut être convenue, si à l'issue de plusieurs contrats à durée
déterminée ou de remplacement de 6 mois au moins, un ouvrier est engagé pour la même fonction
avec un contrat à durée indéterminée.
CCT du 13 septembre 2007 (85650) (A.R. 18/05/2008 – M.B. 03/07/2008)
Cette CCT entre en vigueur le 1er novembre 2007 pour une durée indéterminée
2.1.2 Classification des fonctions
CCT du 12 juin 2014 (123570) (A.R. 10/04/2015 - M.B. 29/04/2015)
modifiée par la CCT du 30 septembre 2019 (155214) (A.R. 06/03/2020 - M.B. 13/05/2020)
modifiée par la CCT du 9 janvier 2020 (157427) (A.R 22/06/2020 – M.B. 03/08/2020)
modifiée par la CCT du 20 janvier 2022 (172483) (A.R.14/10/2022 – M.B. 22/12/2022)
```

### fps-employment-posting-sheet-pc124-en p-f7e1aa2f4aacb1961feeb337 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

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

### fps-employment-posting-sheet-pc124-en p-0f121f79560c13055d43ef34 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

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

### fps-employment-posting-sheet-pc124-en p-5de34b6f9f8ab9ab550d87ac (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
art 1§3 is added by CLA 151099
2.2.1.1 Scope of application
```

### pc124-cao-2014-06-12-worker-categories p-4450e199c96195c8fbfb7918 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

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

### pc124-cao-2014-06-12-worker-categories p-217e707b42c30b48cca0c5cc (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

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

### pc124-cao-2014-06-12-worker-categories p-eb71579dab24306c596eab3f (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Arbeiderscategorieên — CAO — 12/06/2014 — CCT — Catégories d'ouvriers —9
...feede/e" ..efeilier.e.e.OEMffeeffffeeleMeNgWeee,
SY ./.4.ffeeffle Me:Z.7 /Are
```

### pc124-cao-2014-06-12-worker-categories p-f7c24ccf32523a0794b6c081 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Artikel 12. Alleen de werkgever oordeelt de graad Article 12. Il appartient au seul employeur d'appré-
van beroepsbekwaamheid van ieder bij hem in dienst cier le degré de qualification professionnelle de cha-
zijnde arbeider. De werkgever bepaalt ook het hier- que ouvrier qu'il occupe. C'est également l'employeur
mee overeenstemmende loon op grond van de qui fixe la rémunération correspondante d'après les
schaal der regelingslonen. taux du barème conventionnel.
Hoofdstuk 4- Lager leidinggevend Chapitre 4- Personnel subalterne de
personeel maîtrise
```

### pc124-cao-2014-06-12-worker-categories p-0b3f3f55c4cf977d0fece055 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-56365ba80b77603adfd856eb (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-643781e84eff6d4a22698310 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-11b8609f9cb61900f1cfb7d0 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### pc124-worker-categories-cao-binding-2015-04-10 p-f027bc07e4321f64ce4aee15 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
23728 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
```

### pc124-worker-categories-cao-binding-2015-04-10 p-d2909e4e07183525c5114f89 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 7. L’employeur prend à sa charge les frais liés à la carte Art. 7. De werkgever neemt de kosten op zich die verbonden zijn
personnelle pour l’utilisation du tachygraphe. Si l’ouvrier concerné aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de
quitte volontairement l’entreprise ou est licencié pour motif grave dans betrokken arbeider binnen de 5 jaar de onderneming verlaat of
les 5 ans, il doit alors rembourser une partie de ces frais à l’employeur ontslagen wordt om dringende redenen, dan dient hij een deel van deze
(proportionnellement au temps écoulé). kost (pro rata temporis) terug te betalen.
CHAPITRE VI. — Durée de validité HOOFDSTUK VI. — Geldigheidsduur
```

### pc124-worker-categories-cao-binding-2015-04-10 p-efaeb3e59ae2406a53feeb19 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative aux catégories d’ouvriers. ten in het Paritair Comité voor het bouwbedrijf, betreffende de
arbeiderscategorieën.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-e0e0d220b057ce1e1d426af6 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-d5a322884fb004722f7e3360 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-84506925f001df52996d2eb0 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-24e406a644ff851ff24c1896 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-4962b864d41cbe12267d8ccc (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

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

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f, lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f, lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f, lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa, lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### fps-employment-posting-sheet-pc124-nl p-f8c1742789f3c973337305d5 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
PC 124 6
Laatste aanpassing: 13/10/2026
of gedeeltelijk te verkopen. De bevoegdheid van het paritair comité is beperkt tot de duur van die
bouwwerken en tot voormelde werklieden.
Het paritair comité is niet bevoegd voor het varend personeel van de ondernemingen die
baggerwerken op zee uitvoeren.
2 Beloning
2.1 Loonbarema (bruto)
Voor de ondernemingen waar de betaalperioden niet op de eerste dag van de maand beginnen te
lopen, geldt de regel dat de loonaanpassingen ten gevolge van de koppeling aan het indexcijfer van
kracht worden met ingang van de eerstkomende betaalperiode na de wijziging.
CAO van 12 juni 2014 (123027) (K.B. 10/04/2015 – B.S. 06/05/2015)
Deze CAO treedt in werking op 1 juli 2014 voor onbepaalde duur.
CAO van 1 december 2021 (170263) (K.B. 26/06/2022 – B.S. 23/11/2022)
Deze CAO treedt in werking op 1 december 2021 voor onbepaalde duur.
2.1.1 Meerderjarigen
Uurstelsel (op weekbasis) 40 uur/week (Laatste indexering: 01/10/2026)
Categorie Uurloon
Cat. I 18,747 €
Cat. IA (Cat. I + 5%) 19,680 €
```

### fps-employment-posting-sheet-pc124-nl p-c3ae467862c992d21a3236fe (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Cat. II 19,985 €
Cat. IIA (Cat. II + 5%) 20,984 €
Cat. III 21,254 €
Cat. IV 22,561 €
Ploegbaas (III) (Cat. III + 10%) 23,379 €
Ploegbaas (IV) (Cat. IV + 10%) 24,790 €
Meestergast (Cat. IV + 20%) 27,003 €
De Ploegbaas heeft recht op een uurloon dat ten minste 10% hoger ligt dan datgene wat overeenkomt
met zijn eigen beroepsbekwaamheid.
Wanneer het een ploegbaas betreft die aan het hoofd staat van een ploeg bestaande uit arbeiders met
verschillende beroepsbekwaamheden, dan mag het aan deze ploegbaas verschuldigde loon niet lager
liggen dan het conventioneel loon van de arbeider met de hoogste beroepsbekwaamheid, verhoogd
met 10%.
CAO van 12 juni 2014 (123570) K.B. 10/04/2015 - B.S. 29/04/2015
Deze CAO treedt in werking op 1 juli 2014 voor een onbepaalde duur
PC 124 7
Laatste aanpassing: 13/10/2026
De anciënniteit van een arbeider die bij eenzelfde werkgever, na afloop van een contract van bepaalde
duur of een vervangingsovereenkomst, wordt aangeworven met een contract van onbepaalde duur,
wordt mee in rekening genomen voor de vaststelling van het loonbarema.
```

### fps-employment-posting-sheet-pc124-nl p-7887b7561a443442f336a316 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Er kan geen nieuwe proefperiode worden overeengekomen indien een arbeider na afloop van
opeenvolgende contracten van bepaalde duur of vervangingsovereenkomsten van telkens minstens 6
maanden, voor dezelfde functie wordt aangeworven in een contract van onbepaalde duur.
CAO van 13 september 2007 (85650) (K.B. 18/05/2008 - B.S. 03/07/2008)
Deze CAO treedt in werking op 1 november 2007 voor een onbepaalde duur
2.1.2 Functieclassificatie
CAO van 12 juni 2014 (123570) (K.B. 10/04/2015 - B.S. 29/04/2015)
gewijzigd door CAO van 30 september 2019 (155.214) (K.B. 06/03/2020 - B.S 13/05/2020)
gewijzigd door CAO van 9 januari 2020 (157.427) (K.B. 22/06/2020 - B.S. 03/08/2020)
gewijzigd door CAO van 20 januari 2022 (172.483) (K.B.14/10/2022 - B.S 22/12/2022)
Art.5. is gewijzigd door CAO 155214 en door CAO 157427
Art.6 3de lid 3de streepje is gewijzigd door CAO 172483
```

### pc124-worker-categories-cao-binding-2015-04-10 p-0fc211e347dba439be36ab2a (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 12. Il appartient au seul employeur d’apprécier le degré de Art. 12. Alleen de werkgever oordeelt de graad van beroepsbekwaam-
qualification professionnelle de chaque ouvrier qu’il occupe. C’est éga- heid van ieder bij hem in dienst zijnde arbeider. De werkgever bepaalt
lement l’employeur qui fixe la rémunération correspondante d’après les ook het hier- mee overeenstemmende loon op grond van de schaal der
taux du barème conventionnel. regelingslonen.
CHAPITRE IV. — Personnel subalterne de maîtrise HOOFDSTUK IV. — Lager leidinggevend personeel
```

### pc124-wage-scales-cao-binding-2015-04-10 p-372a1a2ae52f30f5b81e6fbd (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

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

### pc124-wage-scales-cao-binding-2015-04-10 p-d5eba4aea34d80da9eaa7685 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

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

### pc124-wage-scales-cao-binding-2015-04-10 p-efd654be7d561dbf05b1eae7 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de sectorale loonschalen.
```

### pc124-wage-scales-cao-binding-2015-04-10 p-39ac4e92aa0e38a268a17fbc (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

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

### pc124-wage-scales-cao-binding-2015-04-10 p-91216db11f3c844809c0464c (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" verstaat men : de arbeiders en arbeidsters tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
```

### pc124-wage-scales-cao-binding-2015-04-10 p-99713c8655cb1befaf26bedd (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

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

### pc124-wage-scales-cao-binding-2015-04-10 p-069a7d65cf9989efc6ed0de6 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 11. Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2014 en vervangt de hoofdstukken 2, 5, 6, 7 en 8 van de collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoorwaarden (registratienummer : 106851/CO/124).
Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat ze te allen tijde kan worden aangepast aan bepalingen van andere in het Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsovereenkomsten.
Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-wage-scales-cao-binding-2015-04-10 p-6926ea9932cf28451ca813cd (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 12. In afwijking op artikel 11, 1ste lid heeft artikel 8, 3de lid van deze overeenkomst pas uitwerking nadat een koninklijk besluit in uitvoering van artikel 19 van de arbeidswet van 16 maart 1971 werd genomen op verzoek van het paritair comité.
Gezien om te worden gevoegd bij het koninklijk besluit van 10 april 2015.
De Minister van Werk,
K. PEETERS
```

### pc124-wage-scales-cao-binding-2015-04-10 p-8434fbfd7071750e6c344477 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 4. De minimumlonen van de arbeiders tewerkgesteld in de ondernemingen bedoeld in artikel 1, zijn per 1 juli 2014 als volgt vastgesteld :
Categorie/Catégorie I : 13,379 EUR
Categorie/Catégorie I A : 14,045 EUR
Categorie/Catégorie II : 14,261 EUR
Categorie/Catégorie II A : 14,973 EUR
Categorie/Catégorie III : 15,168 EUR
Categorie/Catégorie IV : 16,099 EUR
HOOFDSTUK III. - Koppeling aan het gezondheidsindexcijfer
```

### pc124-wage-scales-cao-binding-2015-04-10 p-5872aa79f2686d24bb20b939 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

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

### pc124-wage-scales-cao-binding-2015-04-10 p-e2b8c5b88e47eeee9a034075 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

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

### pc124-wage-scales-cao-binding-2022-06-26 p-dce33af843210f7f8a82fe78 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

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
Inhoudstafel van 23 november 2022
Numac : 2022041493
2022041493
```

### pc124-wage-scales-cao-binding-2022-06-26 p-25154a729133bc0b02244d12 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
26 JUNI 2022. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 1 december 2021, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de sectorale loonschalen (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-wage-scales-cao-binding-2022-06-26 p-09d75c42e1e96ef92fe2846d (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 1 december 2021, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de sectorale loonschalen.
```

### pc124-wage-scales-cao-binding-2022-06-26 p-a90602765f170b64dab9f219 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 26 juni 2022.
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
Collectieve arbeidsovereenkomst van 1 december 2021
Wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de sectorale loonschalen (Overeenkomst geregistreerd op 16 februari 2022 onder het nummer 170263/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-wage-scales-cao-binding-2022-06-26 p-86ff8fcd7b4920358855000e (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" verstaat men : de arbeiders en arbeidsters tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
```

### pc124-wage-scales-cao-binding-2022-06-26 p-40a19888b24ca0e8a707c694 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 2. Deze collectieve arbeidsovereenkomst wordt gesloten in het kader en met naleving van het koninklijk besluit van 30 juli 2021 dat de maximale marge voor de loonkostontwikkeling bepaalt voor de periode 2021-2022.
Zij heeft tot doel de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de sectorale loonschalen (registratienummer : 123027/CO/124) te wijzigen.
HOOFDSTUK II. - Wijzigende bepalingen
```

### pc124-wage-scales-cao-binding-2022-06-26 p-e9c98a354ead7d5e1d9c9af9 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 3. Artikel 4 van de voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de sectorale loonschalen wordt aangevuld met de volgende paragraaf :
" § 5. De minimumlonen en de effectieve lonen van de arbeiders tewerkgesteld in de ondernemingen bedoeld in artikel 1, worden per 1 december 2021 met 0,4 pct. verhoogd.
Ingevolge de verhoging bepaald in het vorige lid, zijn de minimumlonen van de arbeiders tewerkgesteld in de ondernemingen bedoeld in artikel 1, per 1 december 2021 als volgt vastgesteld :
Categorie I : 14,994 EUR Catégorie I : 14,994 EUR
Categorie I A : 15,740 EUR Catégorie I A : 15,740 EUR
Categorie II : 15,985 EUR Catégorie II : 15,985 EUR
Categorie II A : 16,782 EUR Catégorie II A : 16,782 EUR
Categorie III : 16,999 EUR Catégorie III : 16,999 EUR
Categorie IV : 18,044 EUR Catégorie IV : 18,044 EUR
HOOFDSTUK III. - Geldigheidsduur
```

### pc124-wage-scales-cao-binding-2022-06-26 p-5e0243256b29c7ef4865a0ed (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2021.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de sectorale loonschalen die zij wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 26 juni 2022.
De Minister van Werk,
P.-Y. DERMAGNE
```

### pc124-wage-scales-cao-binding-2022-06-26 p-96ca72e06051364ecfa27a67 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2022-11-23&lg_txt=n&numac_search=2022041493 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 23 november 2022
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

### programme-act-2026 p-f213934d6810efc081cd4681 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 58. De bepalingen van dit hoofdstuk zijn van toepassing op de personen bedoeld in artikel 57 wiens referteloon het bedrag van 4000 euro overschrijdt.
Om de in het eerste lid bedoelde overschrijding te bepalen, wordt het referteloon beoordeeld op het moment waarop het indexeringsmechanisme wordt toegepast.
Dit hoofdstuk is eveneens van toepassing op de loonschalen, bedragen en barema's vastgesteld op sectoraal of ondernemingsniveau Binnen sectoren en ondernemingen die onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités vallen.
```

### programme-act-2026 p-4706fdcae1579d7590d21e03 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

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

### programme-act-2026 p-d42c6588c92330adc657a591 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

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

### programme-act-2026 p-92c633ae72c8adfefd68aa51 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
§ 4. De Koning kan het toepassingsgebied van deze bepaling nader bepalen bij een besluit vastgesteld na overleg in de Ministerraad.
```

### programme-act-2026 p-7112f73158e086df0f18ea08 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 55. In dezelfde wet wordt een artikel 28/1 ingevoegd, luidende:
"Art. 28/1. In afwijking van artikel 22 worden de in bewaring gegeven goederen waarvan de in artikel 22, eerste lid, 1° en 2° bedoelde verjaringstermijnen op het moment van de inwerkingtreding van dit artikel zijn verstreken, onmiddellijk aan de Schatkist toegewezen.".
TITEL 3. - Maatregelen met betrekking tot de index
HOOFDSTUK 1. - Loonmatiging door tijdelijke beperking van de aanpassing van de lonen overeenkomstig een indexeringsmechanisme
```

### programme-act-2026 p-da9119f4a57261d0a5799a49 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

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

### programme-act-2026 p-385220488e8a6cbcf6a31f8f (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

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

### programme-act-2026 p-b6ccf84820ed6d103e96b3a9 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 61. De in artikel 57 bedoelde werkgevers worden voor de toepassing van dit hoofdstuk geacht de wettelijke en reglementaire bepalingen, evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten, waardoor baremieke en reële basislonen gekoppeld worden aan een indexmechanisme, toe te passen overeenkomstig de bepalingen van deze wet. Elk tegenstrijdig beding wordt als niet-bestaande beschouwd.
```

### programme-act-2026 p-385d25ca99d1d9232e71ebd3 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 62. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels en voorwaarden voor de loonmatiging bepalen.
```

### pc124-minimum-wages-2026 p-725db387d7dcc078637b1cec (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
NL
FR
Andere informatie en diensten van de overheid: www.belgium.be
Databank minimumlonen
Info
Bevoegdheidsgebied
CAO Zoeken
Detachering
Contact
```

### pc124-minimum-wages-2026 p-f05d945692af1c368dbca72d (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Paritair Comité 1240000: BOUWBEDRIJF
afdrukken
Inwerkingtreding 01/10/2026 Toon historiek Paritair Comité.
( Laatst bewerkt: 08/10/2026 )
Indexatie met 0,834833% in 10/2026.
In geval van indexatie in toepassing van de sectorale CAO’s worden enkel de minimumlonen geïndexeerd.
Afschaffing specifiek studentenbarema op 1/2024. Het minimumloon voor studenten wordt vastgesteld op basis van het uurloon van cat.I. De indexatie van de loontoeslag voor gepresteerde uren binnen de sector van de petrochemische bedrijven, van de huisvestings- en voedingskostenvergoeding.
Voor de ondernemingen waar de betalingsperioden niet op de eerste dag van de maand beginnen te lopen, geldt de regel dat de loonaanpassingen ten gevolge van de koppeling aan het indexcijfer van kracht worden met ingang van de eerstkomende betaalperiode na de wijziging.
Onderstaande minimumlonen gelden voor arbeiders tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten. Voor arbeiders onderworpen aan de deeltijdse leerplicht gelden andere bepalingen.
De lonen van de arbeiders die tewerkgesteld zijn aan boord van het baggermaterieel, van de arbeiders die na het aanleggen van de dijken op het stort zijn tewerkgesteld (met uitzondering van diegenen die tewerkgesteld zijn aan de voorbereiding van het stort en aan het ophogen van de dijken), en van de arbeiders tewerkgesteld in de betoncentrales die stortklaar beton produceren en leveren aan derden, worden geregeld in andere overeenkomsten dan die waarvan de lonen hier worden vermeld.
```

### pc124-minimum-wages-2026 p-535ece6e007827b015d42115 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Inhoudstafel
1. LONEN : MEERDERJARIGEN
2. LONEN : JONGEREN ONDERWORPEN AAN DE DEELTIJDSE LEERPLICHT
4. LONEN : PREMIES
5. LONEN : VERGOEDINGEN KOST EN HUISVESTING
6. LONEN : Studenten
```

### fps-economy-wage-social-charges-s-values-2026 p-a1ef46b9b24693149edc97a2 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
categorie D : Andere werken [RSZ-kencijfer 26].
5/5
* Voor de aanbestedingen gehouden voor 27/04/1964 , gelieve contact
op te nemen met de Dienst Erkenning van Aannemers in de bouw – e-
mail: erkenning.aannemers@economie.fgov.be - fax. 02/277.54.45.
Opmerking: Wanneer het in de tekst gaat over "contracten gesloten" dient
men onder deze term te verstaan :
contracten gesloten voor de gestelde datum of gesloten op
grond van ingediende vaste of onherroepelijke offerten
neergelegd voor dezelfde datum.
1000 Brussel,
E6
Aannemingen van werken die onder het Paritair Comité voor het
Bouwbedrijf ressorteren.
Herziening van de prijs der aannemingen. Wijziging van de lonen en
sociale lasten van 01/04/2026 tot 30/06/2026.
Waarden S en s.
OMZENDBRIEF nr. 544.897 [samenvatting]
E6/BOCOEA/26/ Aan de Diensthoofden
De omzendbrief nr. 544-897 van heden geeft de nodige aanwijzigingen omtrent de
```

### fps-economy-wage-social-charges-s-values-2026 p-3c8cfff94825cab20ffe5b69 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
met ingang van 01/04/2026 voor het bouwbedrijf geldende loonschalen en
percentages van sociale lasten en verzekeringen.
LONEN
De minimumlonen in de bouwnijverheid zijn op 01/04/2026 vastgesteld als volgt :
Kwalificatie Bedrag
Categorie I 18,390
Categorie I A 19,305
Categorie II 19,605
Categorie II A 20,584
Categorie III 20,849
Categorie IV 22,131
De waarden S en s (voor de werken aanbesteed na 26/04/1964*), berekend op
grond van de nieuwe gegevens vindt U hieronder.
NG II - 2de verdieping
Koning Albert II – laan 16 erkenning.aannemers@economie.fgov.be
1000 BRUSSEL http://economie.fgov.be/bouw
2/5
Waarden kleine "s" op 01/04/2026 voor de offerten neergelegd vanaf
11/06/2007 en grote "S" voor de aanbestedingen vanaf 11/04/2026.
a) voor werkgevers die minder dan 10 werklieden tewerkstellen.
```

### fps-economy-wage-social-charges-s-values-2026 p-361e3183357ddd20032b37fa (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Gemiddeld Sociale lasten Datum Gemiddeld loon vermeerderd met de
loon en sociale lasten en verzekeringen
verzekeringen
%
A B C D
20,14400 A= 90,76% s op 38,427 38,396 37,538 37,041
B= 90,61% 01/04/2026
C= 86,35% S vanaf
D= 83,88% 11/04/2026
b) voor werkgevers die 10 tot 20 werklieden tewerkstellen.
Gemiddeld Sociale lasten Datum Gemiddeld loon vermeerderd met de
loon en sociale lasten en verzekeringen
verzekeringen
%
A B C D
20,14400 A= 96,31% s op 39,545 39,514 38,656 38,159
B= 96,16% 01/04/2026
C= 91,90% S vanaf
D= 89,43% 11/04/2026
c) voor werkgevers die meer dan 20 werklieden tewerkstellen.
```

### fps-economy-wage-social-charges-s-values-2026 p-8cd45b78874af2c2b06b70f4 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
betonwerken, baggerwerken, asfalterings-en bitumenwerken [RSZ-
kencijfer 24].
categorie B : Dakbedekkingswerken en opvoegen van gevels [RSZ-kencijfer 54].
categorie C : Bevloerings-, plafonnerings-en bepleisteringswerken [RSZ-kencijfer
44].
categorie D : Andere werken [RSZ-kencijfer 26].
5/5
* Voor de aanbestedingen gehouden voor 27/04/1964 , gelieve contact
op te nemen met de Dienst Erkenning van Aannemers in de bouw – e-
mail: erkenning.aannemers@economie.fgov.be - fax. 02/277.54.45.
Opmerking: Wanneer het in de tekst gaat over "contracten gesloten" dient
men onder deze term te verstaan :
contracten gesloten voor de gestelde datum of gesloten op
grond van ingediende vaste of onherroepelijke offerten
neergelegd voor dezelfde datum.
1000 Brussel,
E6
Aannemingen van werken die onder het Paritair Comité voor het
Bouwbedrijf ressorteren.
Herziening van de prijs der aannemingen. Wijziging van de lonen en
```

### fps-economy-wage-social-charges-s-values-2026 p-e55303fa54d43eea150fd575 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
sociale lasten van 01/07/2026 tot 30/09/2026.
Waarden S en s.
OMZENDBRIEF nr. 544.899 [samenvatting]
E6/BOCOEA/26/ Aan de Diensthoofden
De omzendbrief nr. 544-899 van heden geeft de nodige aanwijzigingen omtrent de
met ingang van 01/07/2026 voor het bouwbedrijf geldende loonschalen en
percentages van sociale lasten en verzekeringen.
LONEN
De minimumlonen in de bouwnijverheid zijn op 01/07/2026 vastgesteld als volgt :
Kwalificatie Bedrag
Categorie I 18,592
Categorie I A 19,517
Categorie II 19,820
Categorie II A 20,810
Categorie III 21,078
Categorie IV 22,374
De waarden S en s (voor de werken aanbesteed na 26/04/1964*), berekend op
grond van de nieuwe gegevens vindt U hieronder.
NG II - 2de verdieping
Koning Albert II – laan 16 erkenning.aannemers@economie.fgov.be
```

### fps-economy-wage-social-charges-s-values-2026 p-40bf4812c7361a7329469bbb (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
1000 BRUSSEL http://economie.fgov.be/bouw
2/5
Waarden kleine "s" op 01/07/2026 voor de offerten neergelegd vanaf
11/06/2007 en grote "S" voor de aanbestedingen vanaf 11/07/2026.
a) voor werkgevers die minder dan 10 werklieden tewerkstellen.
Gemiddeld Sociale lasten Datum Gemiddeld loon vermeerderd met de
loon en sociale lasten en verzekeringen
verzekeringen
%
A B C D
20,36517 A= 91,00% s op 38,897 38,867 37,999 37,496
B= 90,85% 01/07/2026
C= 86,59% S vanaf
D= 84,12% 11/07/2026
b) voor werkgevers die 10 tot 20 werklieden tewerkstellen.
Gemiddeld Sociale lasten Datum Gemiddeld loon vermeerderd met de
loon en sociale lasten en verzekeringen
verzekeringen
%
A B C D
```

### chamber-55-3697-016 p-059090954e39b48ec5ed646a (context by lk-7db51bae-ff03-4731-b900-6f2ce2975612)

```text
pondantes seront incluses dans l’arrêté royal et entreront op 1 januari van het volgende kalenderjaar;
en vigueur le 1er janvier de l’année civile suivante;
3° un arrêté royal regroupe plusieurs autorisations et 3° het koninklijk besluit groepeert alle toelatingen en
exclusions qui entrent en vigueur l’année civile suivante.”. uitsluitingen die het volgende kalenderjaar in werking
treden.”.
```

### chamber-55-3697-016 p-bd4844c9e4edad93d06c6c83 (cited by lk-7db51bae-ff03-4731-b900-6f2ce2975612)

```text
Art. 183 (ancien art. 180) Art. 183 (vroeger art. 180)
À l’article 4, § 1er, de la même loi, modifié en dernier In artikel 4, § 1, van dezelfde wet, laatstelijk gewijzigd
lieu par la loi du 1er avril 2022, les modifications suivantes door de wet van 1 april 2022, worden de volgende wij-
sont apportées: zigingen aangebracht:
1° le a) est remplacé par ce qui suit: 1° de bepaling onder a) wordt vervangen als volgt:
CHAMBRE 6 e S E S S I O N D E L A 55 e L É G I S L AT U R E 2023 2024 K A M E R • 6 e Z I T T I N G VA N D E 5 5 e Z I T T I N G S P E R I O D E
DOC 55 3697/016 125
“a) n’est pas employé auparavant ou en plus dans le “a) niet voorafgaandelijk, noch bijkomend is tewerk-
cadre d’un autre contrat de travail ou une affectation sta- gesteld onder een andere arbeidsovereenkomst of
tutaire avec l’employeur pour lequel il exerce le flexi-job;”; statutaire aanstelling bij de werkgever bij wie hij de
flexi-job uitoefent;”;
2° il est complété par le e), rédigé comme suit: 2° er wordt aangevuld met de bepaling onder e),
luidende:
“e) n’est pas employé par une entreprise affiliée, “e) niet is tewerkgesteld bij een onderneming die
au sens de l’article 1.20 du Code des sociétés et des verbonden is, zoals gedefinieerd in artikel 1.20 van het
associations, à l’entreprise avec laquelle il a un contrat Wetboek van Vennootschappen en Verenigingen, aan
de travail pour un emploi d’au moins 4/5e d’un temps de onderneming waarbij men een arbeidsovereenkomst
plein d’une personne de référence du secteur.”; heeft voor een tewerkstelling van minimaal 4/5e van een
voltijdse job van een referentiepersoon van de sector.”;
3° Le paragraphe 1er est complété par un alinéa rédigé 3° Paragraaf 1 wordt aangevuld met één lid, luidende:
```

### chamber-55-3697-016 p-e7f5ea724aa03a6d17323d7a (cited by lk-7db51bae-ff03-4731-b900-6f2ce2975612)

```text
comme suit:
“Les personnes qui ont occupé les 4/5es d’un emploi “Personen die in T-3 4/5de van een voltijdse job van
à temps plein en T-3 d’une personne de référence du een referentiepersoon van de sector waarin de 4/5de te-
secteur dans lequel sont effectués les 4/5es de l’emploi werkstelling wordt gepresteerd werkten en in T-4 voltijds
et ont travaillé à temps plein en T-4 ne peuvent pas werkten, kunnen geen flexi-job uitoefenen in T en T+1.”.
exercer un flexi-job en T et T+1.”.
```

### chamber-55-3697-016 p-a0846ef8020a4e561844be32 (context by lk-7db51bae-ff03-4731-b900-6f2ce2975612)

```text
Art. 184 (ancien art. 181) Art. 184 (vroeger art. 181)
À l’article 5 de la même loi, modifié en dernier lieu par In artikel 5 van dezelfde wet, laatstelijk gewijzigd
la loi du 16 octobre 2023, les modifications suivantes bij de wet van 16 oktober 2023, worden de volgende
sont apportées: wijzigingen aangebracht:
1° le paragraphe 1er est complété par la phrase suivante: 1° paragraaf 1 wordt aangevuld met de volgende zin:
“Il ne peut excéder 150 pourcents du salaire minimum “Het mag niet meer bedragen dan 150 procent van
de base visé au paragraphe 2, sauf si un plafond différent het minimale basisloon zoals bepaald in paragraaf 2,
est fixé par une convention collective de travail rendue tenzij een ander maximum is vastgesteld bij een door
obligatoire par le Roi.”; de Koning algemeen verbindend verklaarde collectieve
arbeidsovereenkomst.”;
2° le paragraphe 2 est remplacé par ce qui suit: 2° paragraaf 2 wordt vervangen als volgt:
“§ 2. Le salaire de base visé à l’article 3, 2°, est au “§ 2. Het basisloon als bedoeld in artikel 3, 2°, is
moins égal au salaire horaire déterminé sur base du minimaal gelijk aan het uurloon bepaald op basis van
salaire barémique applicable à la fonction exercée par le het baremieke loon dat geldt voor de door de flexi-
travailleur exerçant un flexi-job et fixé par une convention jobwerknemer uitgeoefende functie en dat is bepaald
collective de travail. door een collectieve arbeidsovereenkomst.
Pour les travailleurs exerçant un flexi-job qui ne sont Voor de flexi-jobwerknemers die niet onderworpen zijn
pas soumis à la loi du 5 décembre 1968 sur les conven- aan de wet van 5 december 1968 betreffende de col-
tions collectives de travail et les commissions paritaires, lectieve arbeidsovereenkomsten en de paritaire comités
le salaire de base est au moins égal au salaire horaire is het basisloon minimaal gelijk aan het uurloon bepaald
```

### flexi-job-act-2015-11-16 p-c900990aa62751af051ab281 (context by lk-7db51bae-ff03-4731-b900-6f2ce2975612)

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

### flexi-job-act-2015-11-16 p-d088062295acde267cf1a236 (cited by lk-7db51bae-ff03-4731-b900-6f2ce2975612)

```text
Art. 4.§ 1. Een tewerkstelling in het kader van een flexi-job is mogelijk wanneer de betrokken werknemer bij één of meerdere andere werkgever(s) al een tewerkstelling heeft die minimaal gelijk is aan 4/5e van een voltijdse job van een referentiepersoon van de sector waarin de 4/5e tewerkstelling wordt gepresteerd, gedurende het referentiekwartaal T-3, en voor zover de werknemer gedurende dezelfde periode in het kwartaal T:
a) [3 niet voorafgaandelijk, noch bijkomend is tewerkgesteld onder een andere arbeidsovereenkomst of statutaire aanstelling bij de werkgever bij wie hij de flexi-job uitoefent. [4 Deze voorwaarde is niet van toepassing op uitzendkrachten voor zover het uitzendkantoor hen niet aan dezelfde gebruiker ter beschikking stelt als uitzendkracht en als flexi-jobwerknemer.]4;]3
b) zich niet in een periode bevindt gedekt door een verbrekingsvergoeding of ontslagcompensatievergoeding ten laste van de werkgever bij wie hij de flexi-job uitoefent;
c) zich niet bevindt in een opzeggingstermijn;
[2 d) niet is tewerkgesteld met een arbeidsovereenkomst bij de gebruiker aan wie hij door een uitzendkantoor ter beschikking wordt gesteld om een flexi-job uit te oefenen;]2
[3 e) niet is tewerkgesteld bij een onderneming die verbonden is, zoals gedefinieerd in artikel 1.20 van het Wetboek van Vennootschappen en Verenigingen, aan de onderneming waarbij men een arbeidsovereenkomst heeft voor een tewerkstelling van minimaal 4/5e van een voltijdse job van een referentiepersoon van de sector.]3
[4 De bepaling voorzien in het eerste lid, e), is evenwel niet van toepassing indien de werknemer die tewerkgesteld is bij een verbonden onderneming reeds een reguliere voltijdse tewerkstelling heeft bij die verbonden onderneming of bij één of meer andere, al dan niet verbonden ondernemingen.]4
[3 Personen die in T-3 4/5de van een voltijdse job van een referentiepersoon van de sector waarin de 4/5de tewerkstelling wordt gepresteerd werkten en in T-4 voltijds werkten, kunnen geen flexi-job uitoefenen in T en T+1.]3
§ 2. Om te voldoen aan de minimale tewerkstelling van 4/5e van een voltijdse job van een referentiepersoon wordt voor de berekening in het kwartaal T-3 rekening gehouden met alle door de werkgever betaalde periodes en alle niet door de werkgever betaalde periodes van schorsing van de arbeidsovereenkomst, als bedoeld in de artikelen 30, 31, 33, 34, 34bis, 34ter, 39, 40, 45, 47 en 51 tot en met 60 van het koninklijk besluit van 10 juni 2001 tot eenvormige definiëring van begrippen met betrekking tot arbeidstijdgegevens ten behoeve van de sociale zekerheid, met toepassing van artikel 39 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels.
Voor de berekening van de geleverde arbeidsprestaties in het kwartaal T-3 wordt geen rekening gehouden met prestaties :
a) geleverd in het kader van een flexi-job als bedoeld in artikel 3, 1°;
b) als leerling als bedoeld in artikel 1 van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
c) als student als bedoeld bij titel VII van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, voor de aangegeven 50 dagen van tewerkstelling van een kalenderjaar overeenkomstig artikel 7 van het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels;
d) van werknemers als bedoeld in artikel 5bis van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
e) van gelegenheidswerknemers in land- en tuinbouw als bedoeld in artikel 2/1 van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
f) als gelegenheidswerknemer in de horeca als bedoeld bij artikel 31ter van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
[1 § 3. De voorwaarde van 4/5 tewerkstelling in het referentiekwartaal T-3, bedoeld in § 1, is niet van toepassing indien de werknemer in het referentiekwartaal [4 T]4 een gepensioneerde is als bedoeld in artikel 3, 7°.
§ 4. Worden met gewerkte dagen gelijkgesteld, de dagen gedekt door uitgestelde bezoldiging betaald door de departementen onderwijs van de Gemeenschappen voor tijdelijke werknemers of, voor degenen die hier niet van kunnen genieten, door de werkloosheidsuitkeringen betaald door de RVA met vrijstelling van het zoeken naar werk gedurende de zomervakantie.]1
----------
(1)<W 2017-12-25/01, art. 36, 005; Inwerkingtreding : 01-01-2018>
```

### flexi-job-act-2015-11-16 p-f6d788e72396472b37b7e3fc (cited by lk-7db51bae-ff03-4731-b900-6f2ce2975612)

```text
(2)<W 2022-04-01/09, art. 2, 009; Inwerkingtreding : 07-05-2022>
(3)<W 2023-12-22/06, art. 183, 014; Inwerkingtreding : 01-01-2024>
(4)<W 2026-06-28/03, art. 6, 019; Inwerkingtreding : 01-07-2026>
```

### flexi-job-act-2015-11-16 p-f8eae5c28d960c8654cbb1c3 (context by lk-7db51bae-ff03-4731-b900-6f2ce2975612)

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

### programme-act-2023-12-22 p-80f36cd2ea2f1237dc3aaffc (context by lk-7db51bae-ff03-4731-b900-6f2ce2975612)

```text
Art. 193. Voor het jaar 2024 is een gehele of gedeeltelijke toelating (of uitsluiting) van sectoren mogelijk op kwartaalbasis.
Afdeling 8. - Inwerkingtreding
```

### programme-act-2023-12-22 p-16aab71845c2bb6471a5eab9 (cited by lk-7db51bae-ff03-4731-b900-6f2ce2975612)

```text
Art. 194.Dit hoofdstuk treedt in werking op 1 januari 2024.
(NOTA : bij arrest nr. 8/2025 van 30 januari 2025 (<AGH 2025-01-30/17, art. M; Inwerkingtreding : 22-12-2023> , p. 50496), het Grondwettelijk Hof vernietigt artikel 194 van de programmawet van 22 december 2023, in zoverre het ertoe leidt dat de artikelen 183, 2°, en 184 van die wet van toepassing zijn op flexi-jobarbeidsovereenkomsten gesloten vóór de bekendmaking van die wet in het Belgisch Staatsblad;
- verwerpt het beroep voor het overige.
(NOTA : bij arrest nr. 66/2025 van 24 april 2025 (<AGH 2025-04-24/04, art. 1; Inwerkingtreding : 22-12-2023> , p. 50496), het Grondwettelijk Hof vernietigt artikel 194 van de programmawet van 22 december 2023, in zoverre het ertoe leidt dat artikel 183, 3°, van die wet van toepassing is op flexi-jobarbeidsovereenkomsten gesloten vóór de bekendmaking van die wet in het Belgisch Staatsblad)
TITEL 11. - Justitie
ENIG HOOFDSTUK. - Wijziging van de wet van 3 april 1953 betreffende de rechterlijke inrichting
```

### programme-act-2023-12-22 p-4fa31a2eeb171420f8845766 (context by lk-7db51bae-ff03-4731-b900-6f2ce2975612)

```text
Art. 195. In de tabel "III. Rechtbanken van eerste aanleg" gevoegd bij de wet van 3 april 1953 betreffende de rechterlijke inrichting, vervangen bij de wet van 1 december 2013 en gewijzigd bij de wetten van 6 januari 2014, 25 april 2014 en 1 juli 2016, worden in de kolom met als opschrift "Kader Parket Substituten" de volgende wijzigingen aangebracht:
1° het cijfer "21" dat voorkomt tegenover "Brussel Nederlandstalig" wordt vervangen door het cijfer "22";
2° het cijfer "98" dat voorkomt tegenover "Brussel Franstalig" wordt vervangen door het cijfer "102".
(Beeld niet opgenomen om technische redenen, zie B.St. van 29-12-2023, p. 124044)
```

### annual-holidays-laws-1971 p-854a518a695a7dc0d9d63e83 (context by lk-94810186-055a-4d8a-a7c7-746f658d6a32)

```text
Art. 64. (Opgeheven) <W. 27-12-1973, art. 1>
```

### annual-holidays-laws-1971 p-236b7dc551bd03967a8ef356 (cited by lk-94810186-055a-4d8a-a7c7-746f658d6a32)

```text
Art. 65. <W 2001-05-22/36, art. 8, 019; Inwerkingtreding : 01-01-2001> § 1. De Koning kan beslissen dat een deel van 8 % of van 6 %, begrepen in de jaarlijkse bijdrage van 10,27 % bedoeld bij artikel 3, § 4, vierde lid, van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, niet verschuldigd is door de werkgevers die dienen bij te dragen in een fonds voor bestaanszekerheid, zo de aan dat fonds verschuldigde bijdrage respectievelijk dient tot het toekennen hetzij van het dubbel vakantiegeld voor de tweede week, het gewoon en het dubbel vakantiegeld voor de derde vakantieweek en het gewoon vakantiegeld voor de vierde week, hetzij van het dubbel vakantiegeld voor de tweede week, het gewoon of het dubbel vakantiegeld voor de derde week en het gewoon en het dubbel vakantiegeld voor de vierde vakantieweek.
In dat geval stort het fonds voor bestaanszekerheid aan de instelling belast met de uitbetaling van het vakantiegeld aan de werknemers die tijdens het vakantiedienstjaar tewerkgesteld waren bij de werkgevers die dienen bij te dragen tot het Fonds, een bedrag gelijk aan het bij het eerste lid bedoelde deel van 8 % of van 6 %.
§ 2. De Koning kan beslissen dat het deel van 10,27 % bedoeld bij artikel 3, § 4, vierde lid, van voornoemde besluitwet van 28 december 1944 op de werkgevers die bijdrageplichtig zijn aan het Fonds voor bestaanszekerheid voor de arbeiders van de bouwnijverheid niet toepasselijk is, wanneer de aan dat fonds verschuldigde bijdrage bestemd is voor de toekenning van het dubbel vakantiegeld voor de tweede vakantieweek, het gewoon en het dubbel vakantiegeld voor de derde vakantieweek, het gewoon en het dubbel vakantiegeld voor de vierde vakantieweek en het gewoon en dubbel vakantiegeld voor (de andere gelijkgestelde dagen dan de dagen ingevolge militieverplichtingen en staking). In dat geval stort het fonds voor bestaanszekerheid aan de instelling die belast is met het betalen van het vakantiegeld aan de werknemers die bij de aan dit fonds bijdrageplichtige werkgevers waren tewerkgesteld, het bedrag van de werkelijk geïnde bijdragen van het in het eerste lid bedoelde gedeelte van 10,27 %. <KB 2002-11-05/43, art. 12, 022; Inwerkingtreding : 01-01-2003>
```

### annual-holidays-laws-1971 p-117e1743ebdb58517a591beb (context by lk-94810186-055a-4d8a-a7c7-746f658d6a32)

```text
Art. 65bis. <ingevoegd bij W 1996-04-29/32, art. 137, Inwerkingtreding : 01-01-1999> De Rijksdienst voor Jaarlijkse vakantie neemt de bevoegdheden en taken over van het Nationaal Pensioenfonds voor mijnwerkers inzake de toepassing van de bepalingen betreffende de jaarlijkse vakantie, de bijkomende vakantie, het vakantiegeld en de kosteloze reisbiljetten van de mijnwerkers en gelijkgestelden.
```

### decree-law-1944-12-28-social-security-workers-fr p-12b2555e2867fd05ad9698a0 (context by lk-94810186-055a-4d8a-a7c7-746f658d6a32)

```text
Art. 2. (abrogé) <L 27-06-1969, art. 50, 1°>
```

### decree-law-1944-12-28-social-security-workers-fr p-cf85679bcf39073977dd561e (cited by lk-94810186-055a-4d8a-a7c7-746f658d6a32)

```text
Art. 3.[1 § 1er. Une part de 10,27 p.c. comprise dans la cotisation de 16,27 p.c. visée par l'article 38, § 3, 8°, de la loi du 29 juin 1981 établissant les principes généraux de la sécurité sociale des travailleurs salariés, n'est versée à l'Office national de sécurité sociale qu'annuellement, et ce dans le cours de l'année qui suit l'exercice de vacances, à la date fixée par le Roi. Toutefois, le Roi peut, sur proposition de la commission paritaire compétente, prévoir d'autres modalités de versement pour une part de 8 p.c. comprise dans ces 10,27 p.c.
Il peut aussi, sur proposition de la commission paritaire compétente, décider que cette part de 8 p.c. de la cotisation sera versée à un organisme autre que l'Office national de sécurité sociale.
La cotisation de 16,27 p.c. susvisée est versée directement par l'employeur à la Caisse nationale de vacances pour l'industrie diamantaire pour ce qui concerne les travailleurs de l'industrie et du commerce du diamant.
§ 2. Par dérogation au § 1er, le pourcentage de 16,27 p.c. est toutefois:
a) de 8,27 p.c. lorsqu'une part de 8 p.c. est versée par l'employeur à un organisme autre que l'Office national de sécurité sociale conformément à un autre arrêté royal pris en exécution de l'article 3, § 1er, alinéa 2;
b) de 10,27 p.c. ou de 8,27 p.c. dans le cas visé à l'article 65, § 1er, des lois relatives aux vacances annuelles des travailleurs salariés coordonnées le 28 juin 1971, suivant l'affectation donnée selon cet article, à la cotisation versée au Fonds de sécurité d'existence;
c) de 6 p.c. dans le cas visé à l'article 65, § 2, desdites lois relatives aux vacances annuelles, relatif aux employeurs devant cotiser au Fonds de sécurité d'existence des ouvriers de la construction;
d) de 16,10 p.c. à partir du second trimestre 2015; 15,92 p.c. à partir du 1er trimestre 2016; 15,88 p.c. à partir du 1er trimestre 2017; 15,84 p.c. à partir du 1er trimestre 2018.
§ 3. Le Roi peut, par arrêté délibéré en Conseil des ministres, réduire le taux des cotisations visées aux § § 1er et 2, selon les modalités qu'Il détermine.]1
----------
(1)<L 2023-11-05/04, art. 13, 069; En vigueur : 01-04-2015>
```

### decree-law-1944-12-28-social-security-workers-fr p-0ab24d4b209466e0e18d27b6 (context by lk-94810186-055a-4d8a-a7c7-746f658d6a32)

```text
Art. 4.
<Abrogé par L 2023-11-05/04, art. 14, 069; En vigueur : 01-04-2015>
```

### social-security-principles-act-1981 p-06b89f17a6307951b405bd32 (context by lk-94810186-055a-4d8a-a7c7-746f658d6a32)

```text
Art. 38.<KBN96 28-09-1982, art. 1>
§ 1.
De sociale zekerheidsbijdragen worden berekend op grond van het volledig loon van de werknemer, bedoeld bij artikel 23.
[60 De bijdragen bedoeld in artikel 38, § 3, 1° of 2° of 3°, en § 3bis, zijn niet verschuldigd op het deel van het basisloon dat een grensbedrag per kwartaal overschrijdt. Dit grensbedrag wordt verhoogd met 2 % voor elke verhoging van de loongrenzen bedoeld in artikel 2 van de wet van 20 december 1999 tot toekenning van een werkbonus aan werknemers met lage lonen en van andere verminderingen van de persoonlijke bijdragen van sociale zekerheid, ten gevolge van de koppeling aan de index zoals bedoeld in artikel 2, § 2, derde lid, van voornoemde wet van 20 december 1999, met ingang van het kwartaal dat volgt op het kwartaal waarin deze loongrenzen verhoogd worden of, indien deze verhoging samenvalt met het begin van een kwartaal, met ingang van dat kwartaal.
De Koning bepaalt, bij een in Ministerraad overlegd besluit, wat wordt begrepen onder het begrip basisloon en legt eveneens het grensbedrag vast.
In geval voornoemde overschrijding een gevolg is van meerdere tewerkstellingen, zoals bepaald in artikel 2, eerste lid, 1°, van het koninklijk besluit van 16 mei 2003 tot uitvoering van het Hoofdstuk 7 van Titel IV van de programmawet van 24 december 2002 (I), betreffende de harmonisering en vereenvoudiging van de regelingen inzake verminderingen van de sociale zekerheidsbijdragen, bij eenzelfde werkgever, wordt het grensbedrag evenredig verdeeld over de tewerkstellingen volgens de verhouding van het basisloon van de tewerkstelling in het kwartaal en het totale basisloon van al de tewerkstellingen van de werknemer samen over het kwartaal.]60
[63 De bepalingen van het tweede tot en met vierde lid zijn niet van toepassing op het loon van betaalde sportbeoefenaars of beroepswielrenners tewerkgesteld door de werkgevers bedoeld in artikel 353bis/16 van de programmawet (I) van 24 december 2002.]63
§ 2.
De bijdragevoeten van de werknemersbijdragen worden vastgesteld als volgt :
1° (7,5 pct.) van het bedrag van zijn loon, (voor de werknemers onderworpen aan de) rust- en overlevingspensioenregeling van de werknemers; (Voor mijnwerkers en ermee gelijkgestelden tewerkgesteld in de ondergrond van de mijnen of steengroeven met ondergrondse winning wordt deze bijdragevoet op 8,50 pct. gebracht;) <KBN214. 30-9-1983, art. 1, 1°> <W 1994-03-30/31, art. 7, 027; Inwerkingtreding : onbepaald > <W 2002-12-24/31, art. 153, 052; Inwerkingtreding : 01-01-2003>
2° 1,15 pct. van het bedrag van zijn loon, (voor de werknemers onderworpen aan de) regeling voor verplichte ziekte- en invaliditeitsverzekering (sector van de uitkeringen); (Voor mijnwerkers en ermee gelijkgestelden wordt deze bijdragevoet op 0,15 pct. gebracht;) <W 1994-03-30/31, art. 7, 027; Inwerkingtreding : onbepaald > <W 2002-12-24/31, art. 153, 052; Inwerkingtreding : 01-01-2003>
3° 0,87 pct. van het bedrag van zijn loon, (voor de werknemers onderworpen aan de) regeling inzake arbeidsvoorziening en werkloosheid; <W 1994-03-30/31, art. 7, 027; Inwerkingtreding : onbepaald >
4° (3,55 pct.) van het bedrag van zijn loon, (voor de werknemers onderworpen aan de) regeling voor verplichte ziekte- en invaliditeitsverzekering (sector van de geneeskundige verzorging). <W 1992-06-26/30, art. 11, 023; Inwerkingtreding : 01-07-1992> <W 1994-03-30/31, art. 7, 027; Inwerkingtreding : onbepaald >
(5° 1,00 pct. van het bedrag van het loon van de werknemers onderworpen aan de regeling van de invaliditeitspensioenen voor de mijnwerkers en ermee gelijkgestelden;) <W 2002-12-24/31, art. 153, 052; Inwerkingtreding : 01-01-2003>
§ 3.
De bijdragevoeten van de werkgeversbijdragen worden vastgesteld als volgt :
1° [22 Een basiswerkgeversbijdrage van 24,92 % is verschuldigd voor alle werknemers met uitzondering van de werknemers bedoeld in de bepalingen onder 2° en 3° hieronder.
Voor de categorieën van werknemers voor wie de toepassing van de wet beperkt is op basis van artikel 2, § 1, 2° van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, wordt de verschuldigde werkgeversbijdrage berekend door voor elke niet toepasselijke regeling de overeenkomstige bijdragevoet opgesomd in de bepaling onder 4° hieronder af te trekken.]22
2° [22 Voor de werknemers die tewerkgesteld zijn door een private persoon die een instelling voor onderwijs, een dienst voor school- en beroepsoriëntering of een psycho-medisch-sociaal centrum inricht en die niet met eigen middelen worden betaald, of die deel uitmaken van het academisch personeel van een universiteit, of die tewerkgesteld zijn door het Rijk, de Gemeenschappen, de Gewesten, alsmede de instellingen van openbaar nut en de autonome overheidsbedrijven die er van afhangen, met uitzondering van de autonome overheidsbedrijven bedoeld in artikel 1, § 4, van de wet van 21 maart 1991 betreffende de hervorming van sommige economische overheidsbedrijven, is een basiswerkgeversbijdrage van 24,82 % verschuldigd.
Indien zij evenwel vallen onder de toepassing van de artikelen 7, 8, 9 of 11 tot 14 van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, en zij vastbenoemd zijn of in sta-tutair verband werken, is een basiswerkgeversbijdrage verschuldigd van 17,82 % .
```

### social-security-principles-act-1981 p-ad8c4ad75043c7a378639488 (cited by lk-94810186-055a-4d8a-a7c7-746f658d6a32)

```text
Hetzelfde percentage is van toepassing voor de personen die voldoen aan de voorwaarden van artikel 4 van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
Voor de categorieën van werknemers voor wie de toepassing van de wet beperkt is op basis van artikel 2, § 1, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, wordt de verschuldigde werkgeversbijdrage berekend door voor elke niet toepasselijke regeling de overeenkomstige bijdragevoet opgesomd in de bepaling onder 4° hieronder af te trekken;]22
3° [22 Voor de werknemers die tewerkgesteld zijn door de provinciale en plaatselijke besturen die [34 ...]34, is een ba-siswerkgeversbijdrage van 23,07 % verschuldigd.
Voor de categorieën van werknemers voor wie de toepassing van de wet beperkt is op basis van artikel 2, § 1, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, wordt de verschuldigde werkgeversbijdrage berekend door voor elke niet toepasselijke regeling de overeenkomstige bijdragevoet opgesomd in de bepaling onder 4° hieronder af te trekken;]22
4° [22 Voor de toepassing van de bepalingen onder 1°, 2° en 3° in fine worden de overeenkomstige bijdragevoeten als volgt bepaald :
Pensioenen : 8,86 %
ZIV-uitkeringen : 2,35 %
Werkloosheid : 1,46 %
Gezondheidszorg : 3,80 %
Beroepsziekten : 1,00 %
Arbeidsongevallen : 0,30 %;]22
5° [34 0,17 % van het bedrag van het loon van de werknemer bestemd voor de regeling van de beroepsziekten in de overheidssector; deze bijdrage bedoeld bij artikel 56, 3°, van de wetten betreffende de preventie van beroepsziekten en de vergoeding van de schade die uit die ziekten voortvloeit, gecoördineerd op 3 juni 1970, is verschuldigd door elke werkgever bedoeld bij artikel 1, § 1, derde lid, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
De door het eerste lid bedoelde werkgeversbijdrage is niet verschuldigd voor de personen, bedoeld bij de artikelen 17 en 17bis van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.]34
6° [22 ...]22;
7° [22 ...]22;
8° wat de handarbeiders (en de personen onderworpen aan de sociale zekerheidsregeling voor werknemers ingevolge de door hen geleverde artistieke prestaties en/of de door hen geproduceerde artistieke werken) betreft, (16,27) pct. van hun loon, bestemd voor de (wettelijke vakantie) van de handarbeiders. Een gedeelte van (10,27) pct. begrepen in deze bijdrage wordt slechts jaarlijks gestort in de loop van het jaar dat volgt op het vakantiedienstjaar op de datum vastgesteld door de Koning en volgens de modaliteiten die Hij bepaalt. <W 2001-05-22/36, art. 9, 050; Inwerkingtreding : 01-01-2001> <KB 2001-06-10/58, art. 9, 052; Inwerkingtreding : 01-01-2003> <W 2002-12-04/31, art. 174, 058; Inwerkingtreding : 01-07-2003>
[26 Het bijdragepercentage van 16,27 pct., bedoeld in de eerste zin, wordt vervangen als volgt :
- 16,10 pct. vanaf het 2de kwartaal 2015;
- 15,92 pct. vanaf het 1ste kwartaal 2016;
- 15,88 pct. vanaf het 1ste kwartaal 2017;
```

### social-security-principles-act-1981 p-b887e2b013bf7a148b829bc9 (cited by lk-94810186-055a-4d8a-a7c7-746f658d6a32)

```text
- 15,84 pct. vanaf het 1ste kwartaal 2018.]26
[11 De Koning kan bij een besluit vastgesteld na overleg in de Ministerraad de in het eerste lid bedoelde bijdragevoet verminderen op de door Hem bepaalde wijze [49 mits aan de volgende cumulatieve voorwaarden is voldaan:
1° de totale nominale waarde van de maatregelen die zijn aangemeld als beperkt steunbedrag in de zin van de mededeling van de Commissie van 19 maart 2020 betreffende de tijdelijke kaderregeling inzake staatssteun ter ondersteuning van de economie vanwege de huidige COVID-19-uitbraak, laatstelijk gewijzigd op 28 januari 2021, onder het algemene plafond van 1,8 miljoen euro per onderneming blijft;
2° de onderneming is op 31 december 2019 geen "onderneming in moeilijkheden" in de zin van artikel 2, punt 18, van Verordening (EU) nr. 651/2014 van de Commissie van 17 juni 2014 waarbij bepaalde categorieën steun op grond van de artikelen 107 en 108 van het Verdrag met de interne markt verenigbaar worden verklaard.]49.]11
[49 In afwijking van paragraaf 3, 2°, kan de vervanging van het bijdragepercentage worden toegekend aan micro- of kleine ondernemingen in de zin van bijlage I bij Verordening (EU) nr. 651/2014 van de Commissie van 17 juni 2014 die op 31 december 2019 reeds in moeilijkheden verkeerden, op voorwaarde dat zij niet het voorwerp uitmaken van een collectieve insolventieprocedure overeenkomstig boek XX van het Wetboek van economisch recht en geen reddingssteun hebben ontvangen waarvoor de lening niet is terugbetaald of de garantie niet is vrijgegeven tegen 15 juni 2021, noch herstructureringssteun waarvoor het plan niet is voltooid tegen 15 juni 2021.
Voor de werkgevers voor wie de toepassing van het derde lid leidt tot een vermindering van de bijdragen met een bedrag dat, opgeteld bij de bedragen van de maatregelen die reeds zijn aangemeld als beperkt steunbedrag in de zin van de mededeling van de Commissie van 19 maart 2020, gelijk is aan of groter is dan het algemene plafond bedoeld in het derde lid, 1°, worden de percentages van 5,57 p. c. en 0,00 p.c. verhoogd tot respectievelijk 15,84 p.c. en 10,27 p.c. voor de beloningen die, indien de in het eerste en tweede lid bedoelde bijdragepercentages waren toegepast, hoger zouden liggen dan de loonmassa waarvan is uitgegaan voor de berekening van het algemene maximum van 1,8 miljoen euro.
De krachtens het vorige lid verschuldigde bedragen worden aan de Rijksdienst betaald uiterlijk op de dertigste dag na de bekendmaking in het Belgisch Staatsblad van de wet van 23 november 2021 houdende wijziging van de wetten betreffende de preventie van beroepsziekten en de vergoeding van de schade die uit die ziekten voorvloeit, gecoördineerd op 3 juni 1970 en tot wijziging van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.]49
9° [12 1,60 procent van het bedrag van het loon van de werknemer; deze bijdrage is verschuldigd door elke werkgever met betrekking tot de werknemers voor wie hij onder de toepassing van de wetten betreffende de jaarlijkse vakantie van de werknemers, gecoördineerd op 28 juni 1971, valt [13 , met uitzondering van :
1° de gesubsidieerde contractuelen bedoeld in hoofdstuk II van titel III van de programmawet van 30 december 1988;
2° de gesubsidieerde contractuelen bedoeld in het koninklijk besluit nr. 474 van 28 oktober 1986 tot opzetting van een stelsel van door de Staat gesubsidieerde contractuelen bij sommige plaatselijke besturen;
3° de contractuele werknemers ter vervanging van ambtenaren die genieten van de onderbreking van de beroepsloopbaan ingevoerd door de artikelen 99 tot 107 van de herstelwet van 22 januari 1985 houdende sociale bepalingen;
4° de contractuele werknemers bedoeld in artikel 9, § 1, artikel 10quater, § 1, en artikel 12, § 1, van de wet van 10 april 1995 betreffende de herverdeling van de arbeid in de openbare sector;
5° de contractuele werknemers tewerkgesteld ter vervanging van de personeelsleden bedoeld in artikel 4 van de wet van 19 juli 2012 betreffende de vierdagenweek en het halftijds werken vanaf 50 of 55 jaar in de openbare sector;
6° de werknemers tewerkgesteld met toepassing van artikel 60, § 7, van de organieke wet van 8 juli 1976 betreffende de openbare centra voor maatschappelijk welzijn.]13
Van deze bijdrage zijn vrijgesteld de werkgevers die gemiddeld minder dan 10 werknemers tewerkstelden gedurende een te bepalen referteperiode
Deze referteperiode en de wijze waarop het gemiddelde van de tijdens deze referteperiode tewerkgestelde werknemers wordt berekend, worden bepaald door de Koning.
Evenmin is de bijdrage van 1,60 procent van het bedrag van het loon van de werknemers, verschuldigd door de Fondsen voor bestaanszekerheid die, vóór 30 september 1983, lonen uitbetaalden als derde betalers in toepassing van artikel 43 van de wet van 27 juni 1969 en die het voordeel, voorzien in artikel 35 van de wet van 29 juni 1981, niet genoten.
De opbrengst van de bijdrage van 1,60 procent wordt aangewend voor de financiering van de regelingen van het Globaal Beheer, bedoeld in artikel 21, § 2.
Voor de toepassing van dit punt van het huidige lid, wordt onder werknemers verstaan de werknemers verbonden door een arbeidsovereenkomst alsmede de erkende leerlingen en de werknemers die uitsluitend aan de sector der geneeskundige verzorging onderworpen zijn. Bij het bepalen van het aantal werknemers dienen ook begrepen te worden de werknemers wiens arbeid geschorst is om een wettige oorzaak overeenkomstig de bepalingen van titel I, hoofdstuk III van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, met uitzondering van de werknemers in volledige beroepsloopbaanonderbreking.
10° 1,00 procent van het bedrag van het loon van de werknemers onderworpen aan de regeling van de invaliditeitspensioenen voor de mijnwerkers en ermee gelijkgestelden.
```

### social-security-principles-act-1981 p-860b323202ab71e1337e612e (context by lk-94810186-055a-4d8a-a7c7-746f658d6a32)

```text
[22 11° 1,40 % van het bedrag van het loon van de werknemer; deze bijzondere bijdrage is verschuldigd door elke werkgever voor de werknemers die beantwoorden aan de criteria van de bepaling onder 2°, lid 2.]22
Met uitzondering van 9° bepaalt de Koning voor de toepassing van lid 1 wat onder " werknemers " wordt verstaan.]12
[18 ...]18
(§ 3bis.
(Er wordt een loonmatigingsbijdrage ingevoerd die gelijk is aan de som van 5,67 % van het bedrag van het loon van de werknemer en 5,67 % van het bedrag van de [31 verschuldigde basiswerkgeversbijdrage]31.) <W 1988-12-30/31, art. 12, 014; Inwerkingtreding : 01-01-1989>
[31 Het percentage verkregen overeenkomstig het eerste lid wordt verhoogd met 0,40 pct. indien de werknemer [45 die niet valt onder categorie 1 of categorie 3 zoals bepaald bij artikel 330 van de programmawet (I) van 24 december 2002]45 onder de toepassing valt van de wetten op de jaarlijkse vakantie van de werknemers, gecoördineerd op 28 juni 1971.]31
[45 Voor de categorieën 1 en 3 zoals bepaald in artikel 330 van de programmawet (I) van 24 december 2002 wordt de loonmatigingsbijdrage vastgesteld op de som van 4,27 % van het bedrag van het loon van de werknemer en 4,27 % van het bedrag van de verschuldigde basiswerkgeversbijdrage vanaf 1 januari 2018.]45
(De loonmatigingsbijdrage is verschuldigd door elke werkgever met betrekking tot de werknemers op wie één van de onder § 2, 1° tot 4°, vermelde bijdragen van toepassing is, met uitsluiting evenwel van de werknemers of personeelsleden die rechtstreeks ten laste van de Rijksbegroting worden bezoldigd. De Koning kan bij in Ministerraad overlegd besluit, en na advies van het Beheerscomité van de Rijksdienst voor Sociale Zekerheid, ook andere werknemers uitsluiten onder de voorwaarden die Hij bepaalt of in bijzondere berekeningsmodaliteiten voorzien van de bijdrage die door de werkgevers voor bepaalde werknemers verschuldigd is.) <W 1988-12-30/31, art. 13, 014; Inwerkingtreding : 01-01-1989>
(In afwijking van het [45 vierde]45 lid, is de loonmatigingsbijdrage eveneens verschuldigd door de universitaire instellingen bedoeld in artikel 25 van de wet van 27 juli 1971 op de financiering en de controle van de universitaire instellingen, en door de instellingen bedoeld in artikel 46 van dezelfde wet, voor al hun personeelsleden.
(De Koning stelt, bij in Ministerraad overlegd besluit en, na advies van het Beheerscomité van de Rijksdienst voor Sociale Zekerheid, de bijzondere berekeningsmodaliteiten van de loonmatigingsbijdrage vast, verschuldigd aan de Rijksdienst voor Sociale Zekerheid voor het personeel bedoeld in het vorige lid.)) <W 1988-12-30/31, art. 14, 014; Inwerkingtreding : 01-01-1989> <KBN501 1986-12-31/48, art. 2, 011>
De loonmatigingsbijdrage is eveneens verschuldigd door [20 HR Rail]20 voor haar personeelsleden die niet beoogd worden bij het vorige lid. <KB 2004-10-18/32, art. 23, 062 ; Inwerkingtreding : 01-01-2005>
(De opbrengst van de loonmatigingsbijdrage wordt aangewend voor de financiering van de regelingen van het Globaal Beheer, bedoeld in artikel 21, § 2.) <KB 1997-08-08/42, art. 10, 037; Inwerkingtreding : 01-07-1997>
(Voor de aangeslotenen bij de Rijksdienst voor sociale zekerheid van de provinciale en plaatselijke overheidsdiensten worden onder de verschuldigde werkgeversbijdragen eveneens begrepen [23 ...]23 de bijdrage voor beroepsziekten, bedoeld bij artikel 18bis van [23 het koninklijk besluit van 25 oktober 1985, tot uitvoering van hoofdstuk I, sectie 1, van de wet van 1 augustus 1985 houdende sociale bepalingen]23.) <W 1989-07-06/30, art. 6, 016; Inwerkingtreding : 01-01-1987>
[31 Voor de toepassing van deze paragraaf worden de bijdrage als bedoeld in § 3, eerste lid, 9°, en de bijdrage voor de sluiting van ondernemingen toegevoegd aan de basiswerkgeversbijdrage.]31 [45 Het verminderde percentage als bedoeld in het derde lid is niet van toepassing op deze bijdragen.]45
[23 ...]23.
(...) <Lid opgeheveben bij W 2001-07-19/38, art. 12, 051; Inwerkingtreding : 28-07-2001>
(§ 3ter.
[16 A.]16 (Met ingang van 1 januari 1989 wordt een bijzondere bijdrage ingevoerd, die gelijk is aan (8,86) pct. en berekend wordt op alle stortingen die door de werkgevers worden verricht om aan hun personeelsleden of aan hun rechtverkrijgende(n) buitenwettelijke voordelen inzake ouderdom of vroegtijdige dood te verlenen. <W 1992-06-26/30, art. 57, 023; Inwerkingtreding : 01-07-1992>
Worden van de inningsgrondslag van de bijzondere bijdrage van [17 8,86 pct]17 uitgesloten :
1° het persoonlijk aandeel dat door de werknemer wordt betaald voor de samenstelling van buitenwettelijke voordelen inzake ouderdom of vroegtijdige dood;
```

### cash-wage-payment-royal-decree-2015-12-26 p-c9377d0c3df0ab2ba98e7426 (cited by lk-973f8ede-2f38-43e8-ab1d-c1164f78f106)

```text
Artikel 1. Het loon wordt in giraal geld uitbetaald vanaf de inwerkingtreding van de wet van 23 augustus 2015 tot wijziging van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers wat de uitbetaling van het loon betreft.
Het loon kan echter van hand tot hand worden uitbetaald, voor zover deze modaliteit is bepaald bij een in een paritair orgaan gesloten collectieve arbeidsovereenkomst, of door een impliciet akkoord of gebruik in de sector.
Een impliciet akkoord of gebruik inzake de uitbetaling van het loon van hand tot hand in de sector dient te worden vastgesteld en bekendgemaakt overeenkomstig de procedure en de nadere regels als bepaald bij dit besluit.
```

### cash-wage-payment-royal-decree-2015-12-26 p-b293c82364029c9befa72259 (cited by lk-973f8ede-2f38-43e8-ab1d-c1164f78f106)

```text
Art. 2. Elke in het bevoegde paritair orgaan vertegenwoordigde organisatie beschikt over een termijn van twaalf maanden na de bekendmaking van de voornoemde wet van 23 augustus 2015, om het sectoraal impliciet akkoord of het sectoraal gebruik inzake de uitbetaling van het loon van hand tot hand, evenals een beschrijving ervan, ter kennis te brengen van het paritair orgaan. De beschrijving dient, desgevallend, een specifiëring omtrent het toepassingsgebied van het akkoord of gebruik binnen de sector te omvatten.
De kennisgeving gebeurt aan de voorzitter van het paritair orgaan bij aangetekend schrijven. Terzelfdertijd zendt de betrokken organisatie een afschrift van deze kennisgeving naar alle andere organisaties vertegenwoordigd in dit paritair orgaan.
Een ontvangstbewijs dat de datum van deze kennisgeving vermeldt, wordt bekendgemaakt op de website van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
```

### cash-wage-payment-royal-decree-2015-12-26 p-71e84d16370dda74282c0e05 (cited by lk-973f8ede-2f38-43e8-ab1d-c1164f78f106)

```text
Art. 3. Elke in het bevoegde paritair orgaan vertegenwoordigde organisatie beschikt over een termijn van zes maanden na de kennisgeving bedoeld in artikel 2 om het sectoraal impliciet akkoord te betwisten of het sectoraal gebruik te verwerpen door een gemotiveerde negatieve reactie ter kennis te brengen van het paritair orgaan. Deze negatieve reactie wordt gericht aan de voorzitter van het paritair orgaan bij aangetekend schrijven. Terzelfdertijd zendt de betrokken organisatie een afschrift van deze negatieve reactie naar alle andere organisaties vertegenwoordigd in dit paritair orgaan.
De voorzitter plaatst dit punt op de agenda van de eerstvolgende vergadering. In het proces-verbaal van deze vergadering neemt het paritair orgaan akte van de betwisting van het sectoraal impliciet akkoord of de verwerping van het sectoraal gebruik.
Het bestaan van een betwisting van het sectoraal impliciet akkoord of de verwerping van het sectoraal gebruik wordt bekendgemaakt op de website van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg. De uitbetaling van het loon van hand tot hand is niet meer toegestaan na verloop van een termijn van twee maanden te rekenen vanaf de dag van deze bekendmaking.
```

### cash-wage-payment-royal-decree-2015-12-26 p-e99ab5c9a81a95298db07760 (cited by lk-973f8ede-2f38-43e8-ab1d-c1164f78f106)

```text
Art. 4. Bij gebrek aan een gemotiveerde negatieve reactie in de vorm en binnen de termijn als bedoeld in artikel 3, plaatst de voorzitter de kennisgeving van het sectoraal impliciet akkoord of van het sectoraal gebruik op de agenda van de eerstvolgende vergadering van het paritair orgaan. In het proces-verbaal van de vergadering neemt het paritair orgaan akte van het sectoraal impliciet akkoord of het sectoraal gebruik, eventueel verduidelijkt, evenals de beschrijving ervan. Het sectoraal impliciet akkoord of het sectoraal gebruik, evenals de beschrijving ervan, worden bekendgemaakt op de website van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
```

### cash-wage-payment-royal-decree-2015-12-26 p-034f54f9117333a529829fbf (context by lk-973f8ede-2f38-43e8-ab1d-c1164f78f106)

```text
Tekst
```

### cash-wage-payment-royal-decree-2015-12-26 p-8495c8a99acb297e84839ffd (cited by lk-973f8ede-2f38-43e8-ab1d-c1164f78f106)

```text
Art. 5. Elke in het bevoegde paritair orgaan vertegenwoordigde organisatie kan een overeenkomstig artikel 4 vastgesteld en bekendgemaakt sectoraal impliciet akkoord of sectoraal gebruik opzeggen. Deze opzegging wordt gemotiveerd en ter kennis gebracht van de voorzitter van het paritair orgaan bij aangetekend schrijven. Terzelfdertijd zendt de betrokken organisatie een afschrift van deze opzegging naar alle andere organisaties vertegenwoordigd in dit paritair orgaan.
De opzegging wordt bekendgemaakt op de website van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg. De uitbetaling van het loon van hand tot hand is niet meer toegestaan na verloop van een termijn van twee maanden te rekenen vanaf de dag van deze bekendmaking.
```

### cash-wage-payment-royal-decree-2015-12-26 p-b68f46e658f13d2b70ebc568 (context by lk-973f8ede-2f38-43e8-ab1d-c1164f78f106)

```text
Art. 6. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
```

### cash-wage-payment-royal-decree-2015-12-26 p-abe1e10fe9a8f102dd41c3a6 (context by lk-973f8ede-2f38-43e8-ab1d-c1164f78f106)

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
Dossiernummer : 2015122634
Naar boven
Naar boven
```

### cash-wage-payment-royal-decree-2015-12-26 p-0d7fe93b1330172fe6517217 (cited by lk-973f8ede-2f38-43e8-ab1d-c1164f78f106)

```text
Titel
2015205796
26 DECEMBER 2015. - Koninklijk besluit tot vaststelling van de nadere regels voor het vaststellen en bekendmaken van een sectoraal impliciet akkoord of een sectoraal gebruik inzake de uitbetaling van het loon van hand tot hand
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 19 januari 2016
Nummer: 2015205796
bladzijde: 1890
Dossiernummer: 2015-12-26/34
Inwerkingtreding : 29 januari 2016
```

### cash-wage-payment-royal-decree-2015-12-26 p-9762e98d70dd671202b612a6 (context by lk-973f8ede-2f38-43e8-ab1d-c1164f78f106)

```text
Inhoudstafel
```

### wage-protection-act-1965 p-9a4f50267df86829d05e29a9 (context by lk-973f8ede-2f38-43e8-ab1d-c1164f78f106)

```text
Wijziging(en)
Wet van 02-04-2026 gepubliceerd op 14-04-2026
Gewijzigd artikel :5
Wet van 15-05-2024 gepubliceerd op 21-06-2024
Gewijzigde artikelen :
35/6/6; 35/6/7; 35/6/8; 35/6/9; 35/6/10; 35/6/11; 35/6/12; 35/8; 35/14; 35/15
Wet van 26-12-2022 gepubliceerd op 15-02-2023
Gewijzigd artikel :30
Wet van 19-06-2022 gepubliceerd op 11-07-2022
Gewijzigde artikelen :
15bis; 15ter
Wet van 21-02-2022 gepubliceerd op 21-03-2022
Gewijzigd artikel :47
Wet van 24-12-2020 gepubliceerd op 31-12-2020
Gewijzigd artikel :1bis
Wet van 14-12-2018 gepubliceerd op 21-12-2018
Gewijzigd artikel :2
Wet van 18-07-2018 gepubliceerd op 26-07-2018
Gewijzigd artikel :1bis
Wet van 15-01-2018 gepubliceerd op 05-02-2018
```

### wage-protection-act-1965 p-5353c20c22bdd94021f8c712 (cited by lk-973f8ede-2f38-43e8-ab1d-c1164f78f106)

```text
Gewijzigd artikel :23
Wet van 05-03-2017 gepubliceerd op 15-03-2017
Gewijzigde artikelen :
9sexies; 23
Wet van 11-12-2016 gepubliceerd op 20-12-2016
Gewijzigde artikelen :
15bis; 35/6/1; 35/6/2; 35/6/3; 35/6/4; 35/6/5; 35/8;
Wet van 07-03-2016 gepubliceerd op 21-03-2016
Gewijzigde artikelen :
28; 30
Wet van 23-08-2015 gepubliceerd op 01-10-2015
Gewijzigd artikel :5
Wet van 17-08-2013 gepubliceerd op 05-03-2014
Gewijzigd artikel :35/13
Wet van 11-02-2013 gepubliceerd op 22-02-2013
Gewijzigd artikel :5
Gewijzigde artikelen :
35/1; 35/2; 35/5; 35/7; 35/8; 35/9; 35/10; 35/11; 35/12; 35/13
Wet van 29-03-2012 gepubliceerd op 06-04-2012
Gewijzigd artikel :35/1-35/6
```

### wage-protection-act-1965 p-2fcae48411fa97c50374d329 (context by lk-973f8ede-2f38-43e8-ab1d-c1164f78f106)

```text
Wet van 06-06-2010 gepubliceerd op 01-07-2010
Gewijzigd artikel :47bis
Gewijzigd artikel :37
Gewijzigde artikelen :
38; 42; 43-44; 45; 46
Wet van 27-03-2009 gepubliceerd op 07-04-2009
Gewijzigd artikel :15
Wet van 03-06-2007 gepubliceerd op 23-07-2007
Gewijzigde artikelen :
9QUATER; 15
Wet van 27-12-2006 gepubliceerd op 28-12-2006
Gewijzigd artikel :15BIS
Wet van 20-07-2006 gepubliceerd op 28-07-2006
Gewijzigde artikelen :
29; 31BIS; 34; 34BIS
Wet van 27-12-2005 gepubliceerd op 30-12-2005
Gewijzigd artikel :5
Wet van 23-12-2005 gepubliceerd op 30-12-2005
Gewijzigd artikel :2
Wet van 27-12-2004 gepubliceerd op 31-12-2004
```

### fps-employment-basic-safety-training-faq p-f9c63edca8bf0522ed2c58ea (context by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
Art. 50quater van het KB TMB bepaalt dat de aannemers ervoor zorgen dat de
basisveiligheidsopleiding wordt gevolgd bij organisatoren die een kwaliteitsborgingssysteem
toepassen.
In het PC 124 wordt geëist dat het gaat om een fysieke opleiding. Dit is verkieslijk, omdat een fysieke
opleiding beter kan inspelen op de specifieke behoeften van de deelnemers. Het is echter wel
mogelijk om de opleiding online te volgen, voor zover een deel van de opleiding bestaat uit fysieke
contacturen.
Moet het opleidingsprogramma dat via een CAO in andere paritaire comités wordt vastgelegd
gelijk zijn aan het opleidingsprogramma vastgesteld in het paritair comité 124?
Elk paritair comité kan door middel van een CAO vorm geven aan het concrete opleidingsprogramma.
Het is immers mogelijk dat in een ander paritair comité andere accenten moeten worden gelegd en
andere risico’s en preventiemaatregelen moeten aan bod komen dan deze vastgesteld in de CAO van
het PC 124. Wel moet dit programma beantwoorden aan de vijf doelstellingen die werden
opgenomen in artikel 50bis van het KB TMB en moet de opleiding tenminste 8 uur omvatten.
Hoe kan de basisveiligheidsopleiding gevolgd worden door werknemers die een vreemde taal
spreken bv. Russisch, Albanees, Chinees etc…?
De bouwdirectie belast met de uitvoering of de aannemer moeten erover waken dat de werknemers
van (buitenlandse) aannemers wel degelijk over de kennis beschikken die voorzien is in de
basisveiligheidsopleiding. Indien dat niet het geval is moeten zij de (buitenlandse) aannemer weren.
Het is de verantwoordelijkheid van elke aannemer om ervoor te zorgen dat zijn werknemers over de
```

### fps-employment-basic-safety-training-faq p-d8594a10ac16e820cd511150 (cited by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
kennis bedoeld in de basisveiligheidsopleiding beschikken, ook als deze werknemers een vreemde
taal spreken.
Pagina 5 van 10
Versie 2/6/2026
De bij Constructiv uitgewerkte basisveiligheidsopleiding is momenteel beschikbaar in 8 talen:
Nederlands, Frans, Duits, Engels, Pools, Roemeens, Russisch en Oekraïens.
Geldt hier ook een jaarlijkse bijscholingsplicht?
Een ritme of termijn wordt daar niet expliciet opgeplakt maar het KB bepaalt wel het volgende: “De
basisveiligheidsopleiding wordt op regelmatige tijdstippen herhaald, tenzij de werkgever kan
aantonen dat de kennis van de werknemers actueel blijft d.m.v. regelmatige of continue opleiding en
informatieverstrekking en door praktijkervaring”. Met andere woorden: een bedrijf dat zijn
werknemers regelmatig bijschoolt op het vlak van veiligheid (bv. via toolboxmeetings, een jaarlijkse
veiligheidsdag of hen bepaalde opleidingen laat volgen, hoeft de basisveiligheidsmodule op zich niet
per se te laten herhalen.
OPLEIDINGSINSTITUUT EN INTERNE OPLEIDING
Kunnen enkel de bij CAO opgerichte sectorale opleidingsinstituten de basisveiligheidsopleiding
verstrekken?
De opleiding kan verstrekt worden door elke instelling die een kwaliteitsborgingssysteem toepast en
daardoor aantoont dat de opleiding een hoog kwalitatief niveau heeft. Ze is niet voorbehouden aan
de sectorale vormingsinstellingen.
```

### fps-employment-basic-safety-training-faq p-ac1a001ed672470a87c056fc (context by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
Aan welke voorwaarden moet een opleidingscentrum voldoen, om de basisveiligheidsopleiding te
organiseren?
Het opleidingscentrum moet voor de organisatie van deze opleiding een kwaliteitsborgingssysteem
toepassen, waardoor het centrum kan aantonen dat de opleiding van een kwalitatief hoogstaand
niveau is. Dergelijk kwaliteitsborgingssysteem zal ook voorwaarden bevatten waaraan opleiders
moeten beantwoorden. In elk geval dienen deze opleiders vertrouwd te zijn met de regelgeving in
verband met tijdelijke of mobiele bouwplaatsen en de praktische toepassing ervan evenals met de
risico’s en preventiemaatregelen van toepassing op tijdelijke of mobiele bouwplaatsen. De
regelgeving voorziet enkel dat dergelijk kwaliteitsborgingssysteem moet worden toegepast, maar
voorziet noch in een certificering noch in een erkenning. De inhoud van de cursus moet ook niet
gevalideerd worden door de overheid of een andere instantie.
Kan de basisveiligheidsopleiding in de onderneming zelf worden gevolgd?
Het KB tijdelijke of mobiele bouwplaatsen maakt geen onderscheid tussen bouwplaatsen met
verplichte veiligheidscoördinatie en deze zonder coördinatie zoals in de CAO van PC 124 wordt
voorzien. Dit betekent dat de opleiding steeds dient gevolgd te worden bij een extern
opleidingsinstituut. Een bedrijfsinterne opleiding is slechts mogelijk voor zover de werkgever
gecertificeerd is volgens een kwaliteitsmanagementsnorm, zoals de ISO 9001.
Pagina 6 van 10
Versie 2/6/2026
GELIJKGESTELDE OPLEIDINGEN
```

### royal-decree-2001-01-25 p-919cede66e6cf5a677f21423 (context by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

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

### royal-decree-2001-01-25 p-c991d05c6ff8dd53b9f60246 (cited by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
§ 3. De in § 1 bedoelde opleiding wordt aan de werknemer verstrekt, indien mogelijk vooraleer de
werkzaamheden op de tijdelijke of mobiele bouwplaats aan te vatten, en in elk geval, binnen een termijn van één
maand nadat deze werknemer de werkzaamheden heeft aangevat.
De basisveiligheidsopleiding wordt op regelmatige tijdstippen herhaald, tenzij de werkgever kan aantonen dat de
kennis van de werknemers actueel blijft, door middel van regelmatige of continue opleiding en
informatieverstrekking, en door praktijkervaring.
```

### royal-decree-2001-01-25 p-7d9f59110285e28a51b491d7 (context by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
§ 4. In elk geval zorgt de werkgever ervoor dat de werknemers, voorafgaand aan de tewerkstelling op de
bouwplaats, de nodige informatie over de risico's en preventiemaatregelen verbonden aan het werken op een
tijdelijke of mobiele bouwplaats hebben ontvangen en kan hij aantonen dat de werknemers deze informatie wel
degelijk hebben ontvangen en begrepen.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-17981b81b30bf843149fd866 (cited by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
Art. 50ter. [1 De bepaling van artikel 50bis doet geen afbreuk aan de strengere regels of praktijken die van
toepassing zijn:
1° in een bepaalde sector of onderneming;
2° op de werknemers van een opdrachtgever die werkzaamheden verrichten op een tijdelijke of mobiele
bouwplaats die zich bevindt in de inrichting van de opdrachtgever.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-33cb258f1f8e074dfe7b2d65 (context by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
Art. 50quater. [1 De aannemers zorgen ervoor dat de basisveiligheidsopleiding wordt gevolgd bij organisatoren
die een kwaliteitsborgingssysteem toepassen.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### pc124-cao-2026-03-19-safety-refresher p-c9c1dbb72ed187b97a391bc1 (context by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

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

### pc124-cao-2026-03-19-safety-refresher p-38c8db9108822a7fc4463fa5 (cited by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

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

### pc124-cao-2026-03-19-safety-refresher p-eb5fee3748cd0d2f04168e9f (context by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
arbeiders bedoeld in artikel 1 van deze ouvriers visés à l'article 1er de cette convention
collectieve overeenkomst verplicht orn, naar collective sont tenus, à l'instar du
analogie met de verplichte hernieuwing van renouvellement obligatoire des diplômes VCA,
VCA-diploma's, een opfrissing van de de suivre une remise à jour de la formation (de
(basis)veiligheidsopleiding te volgen. base) en sécurité.
```

### pc124-cao-2026-03-19-safety-refresher p-5493d6dd668d969204b44ab9 (cited by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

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

### pc124-cao-2026-03-19-safety-refresher p-9e1d23ab0625e152f92765f6 (cited by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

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

### pc124-cao-2026-03-19-safety-refresher p-0a46e497f255a8a6d76c7e5d (context by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
Vervolgens moeten zij elke 10 jaar een nieuwe leur entrée dans le secteur. Ils doivent ensuite
suivre tous les 10 ans une nouvelle remise à
Opfrissing basisveiligheidsopleiding - cao -19/03/2026 - CCT - Remise à jour formation à la sécurité de base - 2
verplichte opfrissing van de (basis) jour obligatoire de la formation (de base) en
veiligheidsopleiding volgen. sécurité.
```

### pc124-cao-2026-03-19-safety-refresher p-0de4de82c43787c4fa7cfe2a (cited by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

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

### pc124-cao-2026-03-19-safety-refresher p-0456e8ae4afacef362f6435f (context by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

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

### pc124-cao-2022-05-12-basic-safety p-08c5b326d37ea8a81584a5f9 (cited by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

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

### pc124-cao-2022-05-12-basic-safety p-91124188e214001beb8fd084 (context by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
Artikel 2. § 1. Deze overeenkomst heeft tot doel de Article 2. § 1er. Cette convention a pour but de
bijzondere regelgevingsbepalingen vast te stellen fixer les dispositions réglementaires particulières
betreffende de basisveiligheidsopleidingen voor de relatives aux formations à la sécurité de base pour
arbeiders bedoeld bij artikel 1 van deze les ouvriers visés à l'article 1er de cette convention.
overeenkomst.
```

### pc124-safety-cao-binding-2026-09-03 p-580f556e467b26436cc9acf9 (context by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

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

### pc124-safety-cao-binding-2026-09-03 p-0ab7eb48116467c2e3840ec6 (cited by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 mei 2022 over de basisveiligheidsopleidingen.
```

### pc124-safety-cao-binding-2026-09-03 p-a794b47587c4b1359a0ba1e0 (context by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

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

### pc124-safety-cao-binding-2026-09-03 p-09950557de83032859c83924 (cited by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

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

### pc124-safety-cao-binding-2026-09-03 p-5dabd3bbccf46c2a792afb9f (context by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
Art. 11/3. Het beheerscomité bedoeld in artikel 23 van de statuten van Constructiv is belast met de taak om te analyseren hoe gedetacheerde werknemers kunnen worden geïntegreerd in deze verplichte bijscholings- of opfrissingscursus.".
```

### pc124-safety-cao-binding-2026-09-03 p-c5490138f5b76d2b59951341 (cited by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

```text
Art. 5. Deze overeenkomst wordt gesloten voor onbepaalde duur. Zij treedt in werking op 1 april 2026. Zij is onderworpen aan dezelfde opzeggingsmodaliteiten als de collectieve arbeidsovereenkomst die zij wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 3 september 2026.
De Minister van Werk,
D. CLARINVAL
```

### pc124-safety-cao-binding-2026-09-03 p-49ad5a807ce57d98bbe5bb28 (context by lk-9d3be4d3-4973-4d47-9a2d-03ad3811effa)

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

### joint-committees-royal-decree-1978-07-05 p-4fce7332db1b891ec9638fa3 (context by lk-a19ef8e2-a0e9-4ec5-80e2-8b6f7c025204)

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
Dossiernummer : 1978070501
Naar boven
Naar boven
```

### joint-committees-royal-decree-1978-07-05 p-099029947e73c2df4240957d (cited by lk-a19ef8e2-a0e9-4ec5-80e2-8b6f7c025204)

```text
Titel
1978070501
5 JULI 1978. - Koninklijk besluit tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van sommige paritaire comités en tot vaststelling van het aantal leden ervan. (NOTA : Raadpleging van vroegere versies vanaf 02-07-1981 en tekstbijwerking tot 17-03-2015)
Publicatie: 28 juli 1978
Nummer: 1978070501
bladzijde: 8608
Dossiernummer: 1978-07-05/01
Inwerkingtreding : 7 augustus 1978
12 gearchiveerde versies
7 uitvoeringbesluiten
```

### joint-committees-royal-decree-1978-07-05 p-330d24306aef1e574e5d64db (context by lk-a19ef8e2-a0e9-4ec5-80e2-8b6f7c025204)

```text
Inhoudstafel
```

### joint-committees-royal-decree-1978-07-05 p-99f071de0f1f3e4e2a77b531 (context by lk-a19ef8e2-a0e9-4ec5-80e2-8b6f7c025204)

```text
Tekst
```

### joint-committees-royal-decree-1978-07-05 p-c4853f5050fa1c3503282af3 (cited by lk-a19ef8e2-a0e9-4ec5-80e2-8b6f7c025204)

```text
Artikel 1.Er worden paritaire comités opgericht van werkgevers en werknemers, waarvan de benaming en de bevoegdheid hieronder worden vastgesteld :
§ 1. Voor de werknemers die hoofdzakelijk handarbeid verrichten en hun werkgevers :
1. Paritair Comité voor de metaal-, machine- en elektrische bouw, te weten :
de ondernemingen welke hoofdzakelijk elementen in ijzerhoudend en non-ferrometaal, edelmetaal, thermoplastische en thermoverhardende kunststoffen of hieruit samengestelde materialen en in elke andere vervangingsstof fabriceren, verwerken, bewerken, ineenzetten of slechts één dezer verrichtingen uitvoeren wanneer de aanwending van deze materialen, technieken of kennis vereist eigen aan de metaal-, machine- en elektrische bouw, alsook de studiebureaus die hiermee verband houden (en de ondernemingen waarvan de hoofdactiviteit bestaat uit opslag en/of distributie van grondstoffen, goederen of producten voor rekening van ondernemingen die vallen onder de bevoegdheid van het Paritair Comité voor de metaal-, machine- en elektrische bouw of voor rekening van in het buitenland gevestigde ondernemingen die behoren tot de bedrijfstakken van de vervaardiging van producten van metaal, van machines, apparaten of werktuigen, van elektrische of elektronische apparaten of instrumenten of van transportmiddelen) (wanneer deze logistieke activiteiten een onlosmakelijk onderdeel vormen van een productieactiviteit). <KB 2003-01-10/33, art. 1, 008; Inwerkingtreding : 01-02-2003> <KB 2007-05-07/38, art. 1, 1°, 010; Inwerkingtreding : 10-06-2007>
(In tegenstelling tot vorig lid, behoren niet tot het bevoegdheidsgebied van het Paritair Comité voor de metaal-, machine- en elektrische bouw, (...), de ondernemingen die onder de bevoegdheid vallen van het Paritair Comité voor het havenbedrijf, de ondernemingen die als hoofdactiviteit de metaalhandel hebben en de ondernemingen behorend tot het bevoegdheidsgebied van het Paritair Comité van de scheikundige nijverheid en wiens activiteit bestaat in distributie van scheikundige producten.) <KB 2003-01-10/33, art. 1, 008; Inwerkingtreding : 01-02-2003> <KB 2007-05-07/38, art. 1, 2°, 010; Inwerkingtreding : 10-06-2007>
De volgende bedrijfssectors worden bij wijze van voorbeeld geacht aan deze definitie te beantwoorden :
- ijzer- en staalvormgieterijen;
- draadtrekkerij, metaaltrekkerij, koudwalsen, profileren, kalanderen en de technieken die eraan verwant zijn;
- smeden, persen, indrijven van grote stukken, vormgeving na verwarming, en aanverwante bedrijven waaronder profielijzers, kettingen en buizen, de ongelaste stalen buizen uitgezonderd;
- plaatijzerbewerking en verschillende fabricages, zoals lichte en zware verpakkingen, plaatijzeren artikelen met industriële of niet-industriële bestemming, huishoudelijke toestellen, onderdelen voor het bouwbedrijf, metalen schrijnwerk, metalen meubelen, bedden, metale ondermatrassen en matrassen;
(- de fabricage en tevens het plaatsen van metalen schrijnwerk , met uitzondering van de ondernemingen die met eigen personeel de plaatsing van meer dan de helft van hun jaarlijkse productie verrichten en op voorwaarde dat die plaatsing op de werven meer dan 35 pct. van de door het geheel van de werklieden van de onderneming gewerkte uren vereist;) <KB 1982-05-10/02, art. 1, 003>
_ bouw, montage en controle van bruggen, gebinten en liften;
_ ketelmakerij en ketels;
_ bouw van schepen en boten en de herstelling van zee- en binnenschepen, (...) <KB 1995-09-19/32, art. 4, 007; Inwerkingtreding : 27-10-1995>
_ spoorweg- en trammateriaal;
_ auto's, fietsen, vliegwezen en aanverwante bedrijven, waaronder de industriéele fabricages van koetswerk, caravans, aanhangwagens en opleggers, alsmede de kinderwagens; de industriële fabricage veronderstelt de toepassing van industriëele technieken zoals de produktie aan de lopende band of in serie, met uitsluiting van kleine series of buiten series, en in tegenstelling met de ambachtelijke technieken;
_ drijfkrachtmachines, pneumatische en hydraulische machines, compressors, pompen, ventilators, werktuigmachines, textielmachines, machines en werktuigen voor het vormen van thermoplastische en thermohardende kunststoffen of hieruit samengestelde materialen, diverse machines en al de onderdelen ervan, gereedschap;
_ diverse mechaniekconstructies zoals voor raderwerk, kranenmakerij, algemene mechaniek, bandwerk;
_ hef-, behandeling- en weegtoestellen;
_ machines, toestellen en installaties voor verschillende nijverheidstakken , lichte machinebouw;
```

### joint-committees-royal-decree-1978-07-05 p-ab82b7d3c741c795ad0fdce5 (context by lk-a19ef8e2-a0e9-4ec5-80e2-8b6f7c025204)

```text
_ materieel voor landbouw, tuinbouw en veeteelt;
_ (herstellen, onderhouden en controle van machines, apparaten, installaties en voertuigen voortgebracht door ondernemingen die afhangen van de metaal-, machine- en elektrische bouw, met uitzondering van die welke ressorteren onder het Paritair Comité voor het garagebedrijf of het Paritair Comité voor de handelsluchtvaart); <KB 2008-02-10/32, art. 1, 011; Inwerkingtreding : 28-02-2008>
_ werken voor verbetering;
_ revisie van benzine- en dieselmotoren;
_ messenmakerij;
_ kroonluchterfabricage;
_ fabricage van alle verlichtings- en signalisatieapparatuur, inclusief hun plaatsing wanneer de onderneming het materieel dat zij installeert zelf geheel of gedeeltelijk vervaardigt;
_ industrieel elektrisch materieel, klein installatiematerieel, elektrische huishoudtoestellen, fabricage, zonder plaatsing, van gloei, fluor-, neon-, kwikdamp- en straallampen, lampbuizen en andere lampen;
_ het aanleggen van elektrische installaties, met inbegrip van de neonisten, wanneer de onderneming het materieel dat zij installeert zelf, geheel of gedeeltelijk industrieel vervaardigt;
_ batterijen, accumulatoren;
_ telecommunicaties, electronica voor industrieel of algemeen gebruik;
_ radio- en televisietoestellen en de onderdelen ervan;
_ meet- en laboratoriumtoestellen en soortgelijke toestellen;
_ optiektoestellen;
_ speciale medische uitrustingen, met uitzondering van die welke ressorteren onder het Paritair Comité voor de scheikundige nijverheid;
_ ritssluitingen;
_ metalen speelgoed;
_ fabricage van muziekinstrumenten;
_ galvanisatie, vernikkelen, chromeren, polijsten, emailleren, schilderen van machines, metalen stukken of elementen; metaalkleuren, overschilderen en verlakken in de oven; bedekken van metaal door indompeling, omvlechten, plastificeren en de technieken die daarvan zijn afgeleid;
_ verwerking en/of bewerking van plastische stoffen en aanverwante materialen voor het vervaardigen van produkten voor de metaal-, machine- en elektrische bouw volgens technieken eigen aan de metaalverwerking;
```

### joint-committees-royal-decree-1978-07-05 p-cd252bf94ee90b30bcd5f586 (cited by lk-a19ef8e2-a0e9-4ec5-80e2-8b6f7c025204)

```text
_ fabricage van gewapende plastiek;
_ fabricage van elementen voor verluchtings- en luchtbehandelingsinstallaties;
_ installaties voor waterbehandeling, inbegrepen de waterzuiveringsinstallaties (het elektromechanisch gedeelte);
_ installaties voor afvalbehandeling (het elektromechanisch gedeelte);
_ industriële uurwerkmakerij en goudsmederij;
_ [1 wapens en munitie]1;
_ studiebureaus betreffende voornoemde bedrijfssectors.
(de ondernemingen, met uitzondering van deze die ressorteren onder het Paritair Comité voor het bouwbedrijf, waarvan de hoofdactiviteit bestaat uit :
- het verhuren van diensten en/of materieel voor het uitvoeren van allerlei hijswerken;
- het uitvoeren van allerlei hijswerken.) <KB 1991-12-12/32, art. 1, 005; Inwerkingtreding : 30-12-1991>
(2. Paritair Comité voor de scheikundige nijverheid te weten :
met uitzondering van de ondernemingen die ressorteren onder het Paritair Comité voor de apotheken en de tarificatiediensten of onder het Paritair Comité voor de groothandelaars-verdelers in geneesmiddelen, de ondernemingen die voor eigen rekening of voor rekening van derden zich bezighouden met de produktie, de verwerking, de bewerking, de verpakking, de handel en de distributie van scheikundige produkten, alsmede met de produktie van synthetische produkten en de verwerking en bewerking van deze produkten wanneer geen aan een andere bedrijfstak eigen techniek of vakkundigheid noodzakelijk is, alsook de studiebureaus die hiermee verband houden.) <KB 1981-06-05/02, art. 1, 002>
De volgende bedrijfssectors worden bij wijze van voorbeeld geacht aan deze definitie te beantwoorden :
_ fabricage, verwerking, bewerking, verpakking en opslaan van alle chemische produkten, inbegrepen deze bekomen door het vergassen;
_ anorganische chemie : elementen, zuren, zouten en basen, anorganische meststoffen, alkaliën en hun derivaten;
_ stikstofhoudende meststoffen en produkten evenals de ervan afgeleide produkten;
_ elektrochemie, elektrothermie;
_ organische chemie en petrochemie;
_ produktie, synthese, biosynthese, cultuur van werkende stoffen voor therapeutisch gebruik;
_ produktie van geneesmiddelen voor de mensen- en dierengeneeskunde, met inbegrip van de produktie tegen maakloon en de verpakking;
```

### joint-committees-royal-decree-1978-07-05 p-c93f1bff823d20c04497c800 (context by lk-a19ef8e2-a0e9-4ec5-80e2-8b6f7c025204)

```text
_ produktie van pesticiden, met inbegrip van de produktie tegen maakloon en van de verpakking;
_ kleurstoffen, pigmenten, verglaasde brandverf;
_ verf, vernis, email, plamuur, stopverf, drukinkt, afdichtingsmassa's, produkten voor de bescherming van hout en van metalen, produkten voor het bouwbedrijf;
_ vluchtige oliën, extracten, aromaten, essences, additieprodukten voor de menselijke voeding en voor het veevoeder, voor zover zij het aanwenden van een scheikundig procédé noodzaken;
_ reukwerk, extracten van toiletwater, kosmetische produkten, produkten voor de hygiëne en toiletprodukten, met inbegrip van de produktie tegen maakloon en van de verpakking;
_ zeep, tensioactieva, reinigingsmiddelen, logen, huishoud- en onderhoudsprodukten;
_ lijm, gelatine, hechtingsmiddelen, kleefmiddelen;
_ kruit, springstoffen, vuurwerk, met inbegrip van de bijbenodigdheden, lucifers;
_ fotografische produkten en produkten voor films, lichtgevoelige oppervlakten, beeld- en klankdragers;
_ produktie van kunstmatige en synthetische plastische stoffen, met inbegrip van de cellulosederivaten, doch met uitzondering van kunstmatige en synthetische vezels;
_ produktie van synthetische rubber, de vulkanisatie en het verzolen van autobanden, zo deze activiteiten niet geintegreerd zijn in een garagebedrijf;
_ verwerking en bewerking van natuurlijk en synthetisch rubber en van de verbindingen ervan met de plastische stoffen;
_ distillatie van hout;
_ distillatie van steenkolenteer en van de derivaten van de carbonisatie van steenkolen;
_ verwerking van vetstoffen, andere dan voedingsstoffen;
_ samengeperste, vloeibaar gemaakte en opgeloste gassen, met uitzondering van petroleumprodukten;
_ kantoorprodukten en -benodigdheden;
_ extractie van plantaardige en dierlijke derivaten;
_ fabricage van minerale oliën en vetten, met uitzondering van de bedrijven welke onder de bevoegdheid van het Paritair Comité voor de petroleumnijverheid en -handel ressorteren;
_ laboratoria voor industriële analyse van produkten, van de hinder en de verontreiniging;
```

### constructiv-statutes-cao-2016 p-cb8c96eaf2c2fdf5a73fa4d2 (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 29. Het bedrag van de bijdragen die de bij Article 29. Le montant des cotisations dues à
```

### constructiv-statutes-cao-2016 p-fd789a0d37a62ef7fddcb624 (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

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

### constructiv-statutes-cao-2016 p-2a871ff6d1e2bc50489419c8 (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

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

### constructiv-statutes-cao-2016 p-a87b4e59f736235def3aa39f (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
0
andere bij artikel 4 § i, § 2 en § 3 bedoelde financement des autres avantages et
voordelen en tegemoetkomingen. interventions visés à l'article 4 § t, § 2 en § 3.
```

### pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution p-bd6e71ea3892b096e1166bd2 (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Neerlegging-Dépôt: 20/05/2026
' Regist.-Enregistr.: 11/06/2026
N°: 200169/CO/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
Collectieve arbeidsovereenkomst Convention collective de travail
van 7 mei 2026 du 7 mai 2026
Vaststelling van het Fixation du montant trimestriel de
kwartaalbedragvan de forfaitaire la cotisation forfaitaire due au
bijdrage aan het fonds voor fonds de sécurité d’existence
bestaanszekerheid Constructiv Constructiv
Hoofdstukl -Toepassingsgebied Chapitre 1er-Champ d'application
```

### pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution p-47fd283ef72a6d1286e832cb (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 1. Deze collectieve arbeidsovereen­ Article 1er. La présente convention collective de
komst is van toepassing op de werkgevers van de travail est applicable aux employeurs des
ondernemingen die onder het Paritair Comité entreprises ressortissant à la Commission
voor het Bouwbedrijf ressorteren en op de paritaire de la Construction et aux ouvriers qu'ils
arbeiders die zij tewerkstellen, alsook op de occupent, ainsi qu'aux agences d'intérim pour
uitzendkantoren voor de arbeiders die zij ter les ouvriers qu’elles mettent à la disposition des
beschikking stellen van de werkgevers die onder employeurs qui ressortissent à la Commission
het Paritair Comité voor het Bouwbedrijf paritaire de la Construction.
ressorteren.
Onder “arbeiders’ wordt verstaan de arbeiders L'on entend par "ouvriers", les ouvriers et les
en de arbeidsters. ouvrières.
Ze stelt, in uitvoering van artikel 4 van de Elle fixe, en exécution de l’article 4 de la
collectieve arbeidsovereenkomst van 3 juni convention collective de travail du 3 juin 2004
2004 tôt vaststelling van de forfaitaire bijdrage fixant la cotisation forfaitaire due au fonds de
aan het fonds voor bestaanszekerheid Con­ sécurité d'existence Constructiv (numéro
structiv (registratienummer: 72150/CO/124), d’enregistrement: 72150/CO/124), le montant
het kwartaalbedrag vast van de forfaitaire trimestriel de la cotisation forfaitaire pour le 3ième
bijdrage voor het 3e kwartaal van 2026. trimestre de 2026.
Hoofdstuk 2 - Vaststelling bedrag Chapitre 2 - Fixation du taux de la
forfaitaire bijdrage cotisation forfaitaire
```

### pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution p-e6e090a2fe34a6d408c84186 (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 2. Het kwartaalbedrag van de forfaitaire Article 2. Le montant trimestriel de la cotisation
bijdrage is voor het 3e kwartaal van 2026 forfaitaire pour le 3ième trimestre de 2026 est fixé
vastgesteld op: à:
Categorie A B C D Catégorie
Kengetal-bouw 024 / 224 054 / 254 044 / 244 026 / 226 Indice-construction
644,00 633,00 633,00 553,00
3e kwartaal 2026 3ième trimestre 2026
EUR EUR EUR EUR
Forfaitaire bijdrage trim 3 2026- CAO - 07.05.2026 - CCT - Cotisation forfaitaire trim. 3 2026 -1
```

### pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution p-18c4f2daec81123e2e6acfac (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 3. In afwijking op artikel 2 gelden de Article 3. Par dérogation à l'article 2, les
volgende bedragen voor de arbeiders die na 30 montants suivants sont d'application pour les
juni 2007 in dienst getreden zijn en die op het ouvriers engagés après le 30 juin 2007 et qui, au
ogenblik van de eerste indiensttreding bij de moment du premier engagement chez
betrokken werkgever de leeftijd van 25 jaar nog l'employeur concerné, n'ont pas encore atteint
niet hebben bereikt: l'âge de 25 ans:
Categorie A B C D Catégorie
Kengetal-bouw 024 / 224 054 / 254 044 / 244 026 / 226 Indice-construction
444,00 433,00 433,00 353,00
3e kwartaal 2026 3ième trimestre 2026
EUR EUR EUR EUR
De bedragen vermeld in dit artikel zijn enkel van Les montants mentionnés au présent article
toepassing in het kwartaal van de eerste sont uniquement d'application pour le trimestre
indiensttreding bij de betrokken werkgever en de du premier engagement chez l'employeur
daaropvolgende 7 kwartalen. Daarna gelden de concerné et les 7 trimestres qui suivent. Ensuite
bedragen vermeld in artikel 2. les montants mentionnés à l'article 2 sont
d'application.
Hoofdstuk 3 - Geldigheidsduur Chapitre 3 - Durée de validité
```

### pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution p-61ed627d52f6cd5d0651970d (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 4. Deze collectieve arbeidsovereen- Article 4. La présente convention collective de
komst is gesloten voor een bepaalde duur. Ze travail est conclue pour une durée déterminée.
treedt in werking op 1 juli 2026 en houdt op van Elle entre en vigueur le 1er juillet 2026 et expire le
kracht te zijn op 30 september 2026. 30 septembre 2026.
Forfaitaire bijdrage trim 3 2026- CAO - 07.05.2026 - CCT - Cotisation forfaitaire trim. 3 2026 - 2
```

### constructiv-statutes-cao-2016 p-684397030b681d19795b0ccb (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
vakantiegeld van de arbeiders, conform de wetten conformément aux lois relatives aux vacances
in verband met de jaarlijkse vakantie van de annuelles des travailleurs salariés.
loontrekkenden.
```

### constructiv-statutes-cao-2016 p-e5a147b874f611703a4082a7 (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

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

### constructiv-statutes-cao-2016 p-6a63f2ab013b8268ceac5ef5 (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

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

### constructiv-statutes-cao-2016 p-9038edb5d8182f1d4d83f28b (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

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

### constructiv-statutes-cao-2016 p-2fdfba92833b0ebbe21c9624 (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 5. Deze collectieve arbeidsovereenkomst Article 5. La présente convention collective de travail
treedt in werking op 1 oktober 2016 en wordt entre en vigueur le 1er octobre 2016 et est conclue
gesloten voor onbepaalde duur. pour une durée indéterminée.
```

### constructiv-statutes-cao-2016 p-4f97826d90cc980fe9736584 (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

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

### constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11 p-6ee9b98ca4e33f7e140a7fb4 (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11 p-ad41b42967da3c1081679444 (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 30 juin 2016, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 30 juni 2016,
paritaire de la construction, relative à la modification et la coordination gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de
des statuts du ″Fonds de sécurité d’existence des ouvriers de la wijziging en de coördinatie van de statuten van het ″Fonds voor
construction - fbz-fse Constructiv″ dans le cadre de l’intégration des bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse
fonds sectoriels. Constructiv″ in het kader van de integratie van de sectorfondsen.
```

### constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11 p-dbcd90176cb96568fdda19c1 (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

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

### constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11 p-709f2f04ea5fa5326245041c (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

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

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-47214855143fd3676d202ff0 (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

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

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-b6560837f44889b97e619711 (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de statuten van het fonds voor bestaanszekerheid "Constructiv".
```

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-4e7c30784d3b74ed24b6d0ab (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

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

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-513fbebe137d3401f59a5072 (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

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

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-6b5a167b51b51c7924a42bb4 (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2026 en wordt gesloten voor onbepaalde duur en kan slechts opgezegd worden volgens de modaliteiten voorzien bij de initiële beslissing tot oprichting van het fonds voor bestaanszekerheid.
Gezien om te worden gevoegd bij het koninklijk besluit van 3 december 2026.
De Minister van Werk,
D. CLARINVAL
Bijlage aan de collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de statuten van het fonds voor bestaanszekerheid "Constructiv"
```

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-8ff9d35300c0a405aa66fdd8 (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 1. Artikel 4, § 1 van de statuten van Constructiv wordt aangevuld met een punt 16° dat als volgt luidt :
"16° een aanvullende vergoeding ten voordele van de arbeiders in een landingsbaan."
Gezien om te worden gevoegd bij het koninklijk besluit van 3 december 2026.
De Minister van Werk,
D. CLARINVAL
```

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-bcd089dfdbbc01f8287841ea (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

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

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-90e1cd85c384c02939c518f5 (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de statuten te wijzigen van het fonds voor bestaanszekerheid "Constructiv". Het voornoemde fonds voor bestaanszekerheid werd opgericht bij beslissing van 29 september 1960 van het Nationaal Paritair Comité voor het bouwbedrijf, algemeen verbindend verklaard bij koninklijk besluit van 25 oktober 1960. Zijn statuten werden het laatst gewijzigd en gecoördineerd bij de collectieve arbeidsovereenkomst van 30 juni 2016 tot wijziging en coördinatie van de statuten van het "Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse Constructiv" in het kader van de integratie van de sectorfondsen (registratienummer : 134501/CO/124). Deze statuten worden nu gewijzigd zoals opgenomen als bijlage tot deze collectieve arbeidsovereenkomst.
```

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-e1b32dab4b0c2f889f679ca8 (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Art. 3. De als bijlage opgenomen wijziging treedt in werking op 1 januari 2026.
```

### pc124-cao-2026-07-02-constructiv-quarterly-contribution p-d40e8a15300180b0b00efc1b (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Neerlegging-Dépôt: 09/07/2026
Regist-Enregistr.: 16/07/2026
N°: 200905/CO/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
Collectieve arbeidsovereenkomst Convention collective de travail
van 2 juli 2026 du 2 juillet 2026
Vaststelling van het Fixation du montant trimestriel de
kwartaalbedrag van de forfaitaire la cotisation forfaitaire due au
bijdrage aan het fonds voor fonds de sécurité d’existence
bestaanszekerheid Constructiv Constructiv
Hoofdstuk 1 - Toepassingsgebied Chapitre 1er- Champ d'application
```

### pc124-cao-2026-07-02-constructiv-quarterly-contribution p-a356c9a92c141a3ac4a71af0 (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 1. Deze collectieve arbeidsovereen­ Article 1er. La présente convention collective de
komst is van toepassing op de werkgevers van de travail est applicable aux employeurs des
ondernemingen die onder het Paritair Comité entreprises ressortissant à la Commission
voor het Bouwbedrijf ressorteren en op de paritaire de la Construction et aux ouvriers qu'ils
arbeiders die zij tewerkstellen, alsook op de occupent, ainsi qu'aux agences d'intérim pour
uitzendkantoren voor de arbeiders die zij ter les ouvriers qu’elles mettent à la disposition des
beschikking stellen van de werkgevers die onder employeurs qui ressortissent à la Commission
het Paritair Comité voor het Bouwbedrijf paritaire de la Construction.
ressorteren.
Onder “arbeiders’ wordt verstaan de arbeiders L'on entend par "ouvriers", les ouvriers et les
en de arbeidsters. ouvrières.
Ze stelt, in uitvoering van artikel 4 van de Elle fixe, en exécution de l’article 4 de la
collectieve arbeidsovereenkomst van 3 juni convention collective de travail du 3 juin 2004
2004 tôt vaststelling van de forfaitaire bijdrage fixant la cotisation forfaitaire due au fonds de
aan het fonds voor bestaanszekerheid Con­ sécurité d'existence Constructiv (numéro
structiv (registratienummer: 72150/CO/124), d’enregistrement: 72150/CO/124), le montant
het kwartaalbedrag vast van de forfaitaire trimestriel de la cotisation forfaitaire pour le 4ième
bijdrage voor het 4e kwartaal van 2026. trimestre de 2026.
Hoofdstuk 2 - Vaststelling bedrag Chapitre 2 - Fixation du taux de la
forfaitaire bijdrage cotisation forfaitaire
```

### pc124-cao-2026-07-02-constructiv-quarterly-contribution p-9ff6ca824a03ef8812c10586 (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 2. Het kwartaalbedrag van de forfaitaire Article 2. Le montant trimestriel de la cotisation
bijdrage is voor het 4e kwartaal van 2026 forfaitaire pour le 4ième trimestre de 2026 est fixé
vastgesteld op: à:
Categorie A B C D Catégorie
Kengetal-bouw 024 / 224 054 / 254 044 / 244 026 / 226 Indice-construction
644,00 633,00 633,00 553,00
4e kwartaal 2026 4ième trimestre 2026
EUR EUR EUR EUR
Forfaitaire bijdrage trim 4 2026- CAO - 02.07.2026 - CCT - Cotisation forfaitaire trim. 4 2026 -1
```

### pc124-cao-2026-07-02-constructiv-quarterly-contribution p-10a9a851e82505ae44d8c3c3 (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 3. In afwijking op artikel 2 gelden de Article 3. Par dérogation à l'article 2, les
volgende bedragen voor de arbeiders die na 30 montants suivants sont d'application pour les
juni 2007 in dienst getreden zijn en die op het ouvriers engagés après le 30 juin 2007 et qui, au
ogenblik van de eerste indiensttreding bij de moment du premier engagement chez
betrokken werkgever de leeftijd van 25 jaar nog l'employeur concerné, n'ont pas encore atteint
niet hebben bereikt: l'âge de 25 ans:
Categorie A B C D Catégorie
Kengetal-bouw 024 / 224 054 / 254 044 / 244 026 / 226 Indice-construction
444,00 433,00 433,00 353,00
4e kwartaal 2026 4ième trimestre 2026
EUR EUR EUR EUR
De bedragen vermeld in dit artikel zijn enkel van Les montants mentionnés au présent article
toepassing in het kwartaal van de eerste sont uniquement d'application pour le trimestre
indiensttreding bij de betrokken werkgever en de du premier engagement chez l'employeur
daaropvolgende 7 kwartalen. Daarna gelden de concerné et les 7 trimestres qui suivent. Ensuite
bedragen vermeld in artikel 2. les montants mentionnés à l'article 2 sont
d'application.
Hoofdstuk 3 - Geldigheidsduur Chapitre 3 - Durée de validité
```

### pc124-cao-2026-07-02-constructiv-quarterly-contribution p-6068a94df33a27ffa5b1bbd4 (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 4. Deze collectieve arbeidsovereen- Article 4. La présente convention collective de
komst is gesloten voor een bepaalde duur. Ze travail est conclue pour une durée déterminée.
treedt in werking op 1 oktober 2026 en houdt op Elle entre en vigueur le 1er octobre 2026 et expire
van kracht te zijn op 31 december 2026. Le 31 décembre 2026.
Forfaitaire bijdrage trim 4 2026- CAO - 02.07.2026 - CCT - Cotisation forfaitaire trim. 4 2026 - 2
```

### pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment p-38a56466fc65fbb00296653d (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
van 2018. trimestres de 2018.
Hoofdstuk 2 - Wijziging basiscao forfait Chapitre 2 - Modification de la CGT de
van 3 juni 2004 base du forfait du 3 juin 2004
```

### pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment p-0233d0f860b963e638b68827 (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 2. Artikel 3, 2e lid, van de voormelde cao Article 2. L'article 3, alinéa 2 de la CCT du 3 juin
van 3 juni 2004 wordt vervangen door de volgende 2004 précitée, est remplacé par la disposition
bepaling: suivante:
"In afwijking echter op de bepalingen van het "Toutefois, par dérogation aux dispositions de
Forfaitaire bijdrage Constructiv- CAO -12/10/2017 - CCT - Cotisation forfaitaire Constructiv-1
voormelde artikel 2, 2° van het KB van 16 mei l'article 2, 2° de l'AR du 16 mai 2003 précité, les
2003, worden voor de berekening van de forfaitaire formules pour le calcul de la fraction des
bijdrage de formules voor de berekening van de prestations IJ sont, pour le calcul de la cotisation
prestatiebreuk IJ als volgt aangepast: forfaitaire, adaptées comme suit:
Voor de tewerkstellingen die uitsluitend in Pour les occupations qui sont exclusivement
dagen worden aangegeven, wordt de factor 'X' déclarées en jours, le facteur 'X' de la formule
in de formule voor de berekening van de pour le calcul de la fraction des prestations IJ,
prestatiebreuk IJ verhoogd met alle andere est augmenté de tous les autres jours déclarés
dagen aangegeven als prestatiegegeven in de comme données relatives aux prestations dans
DmfA, met inbegrip van de dagen gedekt door la DmfA, y compris les jours couverts par une
een verbrekingsvergoeding, maar met indemnité de rupture, mais à l'exception des
uitzondering van de dagen die in jours déclarés, conformément à la codification
overeenstemming met de codificatie van de des données de temps de travail, sous les
arbeidstijdgegevens worden aangegeven codes 10 \
(rémunération garantie 2e semaine
```

### pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment p-997f6c83a77691569a1ea9dd (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
onder de codes 10 (gewaarborgd loon 2e week et autres), 11 (incapacité de travail avec
e.a.), 11 (arbeidsongeschiktheid met aanvul- complément ou avance conformément à la
ling of voorschot overeenkomstig de CAO CCT 12bis/13bis), 50 (maladie), 51 (protection
. 12bis/13bis), 50 (ziekte), 51 (moederschaps- de la maternité), 53 (congé prophylactique), 60
bescherming), 5.3 (profylactisch verlof), 60 (accident du travail) et 61 (maladie
(arbeidsongeval) en 61 (beroepsziekte); professionnelle);
Voor de tewerkstellingen die in dagen en uren Pour les occupations qui sont déclarées en
worden aangegeven, wordt de factor 'Z' in de jours et en heures, le facteur 'Z' de la formule
formule voor de berekening van de pour le calcul de la fraction des prestations IJ,
prestatiebreuk IJ verhoogd met alle andere est augmenté de toutes les autres heures
uren aangegeven als prestatiegegeven in de déclarées comme données relatives aux
DmfA, met inbegrip van de uren gedekt door prestations dans la DmfA, y compris les
een verbrekingsvergoeding, maar met heures couvertes par une indemnité de
uitzondering van de uren die in rupture, mais à l'exception des heures
overeenstemming met de codificatie van de déclarées, conformément à la codification des
arbeidstijdgegevens worden aangegeven données de temps de travail, sous les codes
onder de codes 10 (gewaarborgd loon 2e week 10 (rémunération garantie 2e semaine et
e.a.), 11 (arbeidsongeschiktheid met aanvul- autres), 11 (incapacité de travail avec
ling of voorschot overeenkomstig de CAO complément ou avance conformément à la
12bis/13bis), 50 (ziekte), 51 (moederschaps- CCT 12bis/13bis), 50 (maladie), 51 (protection
```

### pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment p-605b714affdd3ccb5f8e105a (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Hoofdstuk 4 - Geldigheidsduur Chapitre 4 - Durée de validité
```

### pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment p-372f921645dd7555416b39d1 (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 5. Met uitzondering van de bepalingen van Article 5. A l'exception des dispositions du
hoofdstuk 3, wordt deze cao gesloten voor een chapitre 3, la présente CCT est conclue pour une
onbepaalde duur en treedt in werking op 1 januari . durée indéterminée et entre en vigueur le t'"
2017. Ze heeft dezelfde opzeggingsmodaliteiten janvier 2017. Elle a des modalités de préavis
als de cao die ze wijzigt. identiques à la CCT qu'elle modifie.
De bepalingen van hoofdstuk 3 treden in werking Les dispositions du chapitre 3 entrent en vigueur le
op 1 januari 2018 en houden op van kracht te zijn t" janvier 2018 et expirent le 31 décembre 2018.
op 31 december 2018.
Forfaitaire bijdrage Constructiv - CAO -12/10/2017 - CCT - Cotisation forfaitaire Constructiv- 3
```

### pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment-binding-royal-decree-2018-06-27 p-4b9072ab2add3a4118dd8be5 (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition du Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment-binding-royal-decree-2018-06-27 p-3888a896ddacec7966480d4b (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bij- Article 1er. Est rendue obligatoire la convention collective de travail
lage overgenomen collectieve arbeidsovereenkomst van 12 okto- du 12 octobre 2017, reprise en annexe, conclue au sein de la
ber 2017, gesloten in het Paritair Comité voor het bouwbedrijf, tot Commission paritaire de la construction, fixant la cotisation forfaitaire
vaststelling van de forfaitaire bijdrage aan het ″Fonds voor bestaans- due au ″Fonds de sécurité d’existence des ouvriers de la construction″
zekerheid van de werklieden uit het bouwbedrijf″ en tot vaststelling et fixant le montant trimestriel de cette cotisation forfaitaire.
van het kwartaalbedrag van die forfaitaire bijdrage.
BELGISCH STAATSBLAD — 27.07.2018 — MONITEUR BELGE 59507
```

### pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment-binding-royal-decree-2018-06-27 p-6387241a269c4787a409ddcc (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de
van dit besluit. l’exécution du présent arrêté.
Gegeven te Brussel, 27 juni 2018. Donné à Bruxelles, le 27 juin 2018.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre de l’Emploi,
K. PEETERS K. PEETERS
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 12 oktober 2017 Convention collective de travail du 12 octobre 2017
Vaststelling van de forfaitaire bijdrage aan het ″Fonds voor bestaans- Fixation de la cotisation forfaitaire due au ″Fonds de sécurité d’exis-
zekerheid van de werklieden uit het bouwbedrijf″ en vaststelling van tence des ouvriers de la construction″ et fixation du montant
het kwartaalbedrag van die forfaitaire bijdrage (Overeenkomst trimestriel de cette cotisation forfaitaire (Convention enregistrée le
geregistreerd op 24 november 2017 onder het nummer 24 novembre 2017 sous le numéro 142822/CO/124)
142822/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
er
```

### pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05 p-1c03b2465496a3f867e6b7fd (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op Article 1er. La présente convention collective de travail est applicable
de ondernemingen die onder het Paritair Comité voor het bouwbedrijf aux employeurs des entreprises ressortissant à la Commission paritaire
ressorteren en op de arbeiders die zij tewerkstellen, alsook op de de la construction et aux ouvriers qu’ils occupent, ainsi qu’aux agences
uitzendkantoren voor de arbeiders die zij ter beschikking stellen van de d’intérim qui mettent des intérimaires à la disposition des entreprises
bouwbedrijven. de construction.
Ze heeft tot doel de berekeningswijze van de forfaitaire bijdrage, Elle a pour but de modifier le mode de calcul de la cotisation
bepaald in artikel 3 van de collectieve arbeidsovereenkomst van forfaitaire, défini par l’article 3 de la convention collective de travail du
3 juni 2004 tot vaststelling van de forfaitaire bijdrage aan het ″Fonds 3 juin 2004 fixant la cotisation forfaitaire due au ″Fonds de sécurité
voor bestaanszekerheid van de werklieden uit het bouwbedrijf″ te d’existence des ouvriers de la construction″.
wijzigen.
Ze stelt eveneens in uitvoering van artikel 4 van vermelde collectieve Elle fixe également, en exécution de l’article 4 de la convention
arbeidsovereenkomst van 3 juni 2004, het kwartaalbedrag vast van de collective de travail du 3 juin 2004 précitée, le montant trimestriel de la
forfaitaire bijdrage aan het ″Fonds voor bestaanszekerheid van de cotisation forfaitaire due au ″Fonds de sécurité d’existence des ouvriers
werklieden uit het bouwbedrijf″ voor het 2e, 3e, en 4e kwartaal de la construction″ pour les 2e, 3e et 4e trimestres de 2006.
van 2006.
```

### pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05 p-54a45c9dc22841b49021946f (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Art. 2. Artikel 3 van de collectieve arbeidsovereenkomst van Art. 2. L’article 3 de la convention collective de travail du 3 juin 2004
3 juni 2004 tot vaststelling van de forfaitaire bijdrage aan het ″Fonds fixant la cotisation forfaitaire due au ″Fonds de sécurité d’existence des
voor bestaanszekerheid van de werklieden uit het bouwbedrijf″ wordt ouvriers de la construction″ est remplacé par les dispositions suivantes :
vervangen door de volgende bepalingen :
″De verschuldigde bijdrage wordt voor het geheel van de tewerk- ″La cotisation due est calculée pour l’ensemble des occupations, au
stellingen, in de zin van artikel 2, 1o, van het koninklijk besluit van sens de l’article 2, 1o, de l’arrêté royal du 16 mai 2003 pris en exécution
16 mei 2003 tot uitvoering van hoofdstuk VII van titel IV van de du chapitre VII du titre IV de la loi-programme du 24 décembre 2002 (I),
programmawet van 24 november 2002 (I), betreffende de harmonise- visant à harmoniser et à simplifier les régimes de réductions de
ring en vereenvoudiging van de regelingen inzake verminderingen van cotisations de sécurité sociale, dont la catégorie d’employeur est égale
de sociale zekerheidsbijdragen, waarvoor de werkgeverscategorie à 024, 026, 044, 054, 224, 226, 244 ou 254 et à l’exception des occupations
gelijk is aan 024, 026, 044, 054, 224, 226, 244 of 254 en met uitzondering pour lesquelles la caractéristique ″type de contrat d’apprentissage″
van de tewerkstellingen waarvoor het kenmerk ″type leercontract″ is est mentionnée, comme suit :
aangeduid, als volgt berekend :
F x u (c) F x u (c)
waarbij : dont :
- F = het kwartaalbedrag van de forfaitaire bijdrage bedoeld in - F = le montant trimestriel de la cotisation forfaitaire, visé à l’article 4
```

### pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05 p-afa9a84d7aecffce3f4adb75 (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
artikel 4 van deze overeenkomst; de la présente convention;
- u = de prestatiebreuk bedoeld in artikel 2, 2o, van het koninklijk - u = la fraction des prestations visée à l’article 2, 2o, de l’arrêté royal
besluit van 16 mei 2003 tot uitvoering van hoofdstuk VII van titel IV du 16 mai 2003 pris en exécution du chapitre VII du titre IV de la
van de programmawet van 24 december 2002 (I), betreffende de loi-programme du 24 décembre 2002 (I), visant à harmoniser et à
harmonisering en vereenvoudiging van de regelingen inzake vermin- simplifier les régimes de réductions de cotisations de sécurité sociale;
deringen van de sociale zekerheidsbijdragen;
- u (c) = de som, per werkgeverscategorie, van alle tewerkstellingen - u (c) = la somme, par catégorie d’employeur, de toutes les
bedoeld in dit artikel u (c) kan niet groter zijn dan 1. occupations visées au présent article, u (c) ne peut être supérieure à 1.
In afwijking echter op de bepalingen van voormeld artikel 2, 2o, van Toutefois, par dérogation aux dispositions de l’article 2, 2o, de l’arrêté
het koninklijk besluit van 16 mei 2003, worden voor de berekening van royal du 16 mai 2003 précité, les formules pour le calcul de la fraction
de forfaitaire bijdrage de formules voor de berekening van de des prestations ″u″ sont, pour le calcul de la cotisation forfaitaire,
prestatiebreuk ″u″ als volgt aangepast : adaptées comme suit :
- voor de tewerkstellingen die uitsluitend in dagen worden aange- - pour les occupations qui sont exclusivement déclarées en jours, le
geven, wordt de factor ″X″ in de formule voor de berekening van de facteur ″X″ de la formule pour le calcul de la fraction des prestations
prestatiebreuk ″u″ verhoogd met alle andere dagen aangegeven als ″u″, est augmenté de tous les autres jours déclarés comme données
prestatiegegeven in de DmfA, met inbegrip van de dagen gedekt door relatives aux prestations dans la DmfA, y compris les jours couverts par
een verbrekingsvergoeding, maar met uitzondering van de dagen die une indemnité de rupture, mais à l’exception des jours déclarés,
in overeenstemming met de codificatie van de arbeidstijdgegevens conformément à la codification des données de temps de travail sous
worden aangegeven onder de codes 10 (gewaarborgd loon 2e week en les codes 10 (rémunération garantie 2e semaine et autres), 11 (incapacité
47394 BELGISCH STAATSBLAD — 18.09.2006 − Ed. 2 — MONITEUR BELGE
```

### pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05 p-73028e25d3470d107b9f827f (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
andere), 11 (arbeidsongeschiktheid met aanvulling of voorschot over- de travail avec complément ou avance conformément à la convention
eenkomstig de collectieve arbeidsovereenkomst 12bis/13bis), 50 (ziek- collective de travail 12bis/13bis), 50 (maladie), 51 (protection de la
te), 51 (moederschapsbescherming), 60 (arbeidsongeval) en 61 (beroeps- maternité), 60 (accident du travail) et 61 (maladie professionnelle);
ziekte);
- voor de tewerkstellingen die in dagen en uren worden aangegeven, - pour les occupations qui sont déclarées en jours et en heures, le
wordt de factor ″Z″ in de formule van de berekening van de facteur ″Z″ de la formule pour le calcul de la fraction des prestations
prestatiebreuk ″u″ verhoogd met alle andere uren aangegeven als ″u″, est augmenté de toutes les autres heures déclarées comme données
prestatiegegeven in de DmfA, met inbegrip van de uren gedekt door relatives aux prestations dans la DmfA, y compris les heures couvertes
een verbrekingsvergoeding, maar met uitzondering van de uren die in par une indemnité de rupture, mais à l’exception des heures déclarées,
overeenstemming met de codificatie van de arbeidstijdgegevens wor- conformément à la codification des données de temps de travail, sous
den aangegeven onder de codes 10 (gewaarborgd loon 2e week en les codes 10 (rémunération garantie 2e semaine et autres), 11 (incapacité
andere), 11 (arbeidsongeschiktheid met aanvulling of voorschot over- de travail avec complément ou avance conformément à la convention
eenkomstig de collectieve arbeidsovereenkomst 12bis/13bis), 50 (ziek- collective de travail 12bis/13bis), 50 (maladie), 51 (protection de la
te), 51 (moederschapsbescherming), 60 (arbeidsongeval) en 61 beroeps- maternité), 60 (accident du travail) et 61 (maladie professionnelle).
ziekte).
Per arbeider mag de som van de resultaten van de per werkgevers- Par ouvrier, la somme des résultats de la formule visée au 1er alinéa
categorie toegepaste formule bedoeld in het 1e lid, niet hoger zijn dan et appliquée par catégorie d’employeur, ne peut être supérieure au
het hoogste kwartaalbedrag dat voor het kwartaal van toepassing is montant trimestriel le plus élevé qui est d’application pour le trimestre
overeenkomstig artikel 4 van deze overeenkomst. In voorkomend conformément à l’article 4 de la présente convention. Le cas échéant,
geval, wordt het hoogste bekomen resultaat zodanig gereduceerd dat le plus élevé des résultats obtenus est réduit afin que la somme visée
```

### pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05 p-9a01d73c435a55d7399d46ee (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
de bedoelde som gelijk wordt aan het hoogste van toepassing zijnde devienne égale au montant le plus élevé d’application pour le
kwartaalbedrag. ». trimestre. ».
```

### pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05 p-3298a2af99686c98c6c4200a (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van Onze Minister van Werk, Sur la proposition de Notre Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05 p-8206f6ad6663c1d3fcea4358 (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 9 februari 2006, du 9 février 2006, reprise en annexe, conclue au sein de la Commission
gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van paritaire de la construction, modifiant la convention collective de
de collectieve arbeidsovereenkomst van 3 juni 2004 tot vaststelling van travail du 3 juin 2004 fixant la cotisation forfaitaire due au ″Fonds
de forfaitaire bijdrage aan het ″Fonds voor bestaanszekerheid van de de sécurité d’existence des ouvriers de la construction″.
werklieden uit het bouwbedrijf″.
BELGISCH STAATSBLAD — 18.09.2006 − Ed. 2 — MONITEUR BELGE 47393
```

### pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05 p-91bac9621be7294ddc7e3267 (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Art. 2. Onze Minister van Werk is belast met de uitvoering van dit Art. 2. Notre Ministre de l’Emploi est chargé de l’exécution du
besluit. présent arrêté.
Gegeven te Brussel, 5 augustus 2006. Donné à Bruxelles, le 5 août 2006.
ALBERT ALBERT
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre de l’Emploi,
P. VANVELTHOVEN P. VANVELTHOVEN
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 9 februari 2006 Convention collective de travail du 9 février 2006
Wijziging van de collectieve arbeidsovereenkomst van 3 juni 2004 tot Modification de la convention collective de travail du 3 juin 2004 fixant
vaststelling van de forfaitaire bijdrage aan het ″Fonds voor bestaans- la cotisation forfaitaire due au ″Fonds de sécurité d’existence des
zekerheid van de werklieden uit het bouwbedrijf″ (Overeenkomst ouvriers de la construction″ (Convention enregistrée le 7 mars 2006
geregistreerd op 7 maart 2006 onder het nummer 78902/CO/124) sous le numéro 78902/CO/124)
```

### pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05 p-f6bf56e29a45eb6bc72129e8 (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Art. 4. Deze collectieve arbeidsovereenkomst wordt gesloten voor Art. 4. La présente convention collective de travail est conclue pour
een bepaalde duur, met uitzondering van artikel 2. Ze houdt op une durée déterminée, à l’exception de l’article 2. Elle entre en vigueur
uitwerking te hebben op 31 december 2006. le 1er avril 2006 et expire le 31 décembre 2006.
```

### pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05 p-276cbb6470dfe3c3ab7bc5dc (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 2 van deze overeenkomst dat de collectieve arbeidsovereen- L’article 2 de la présente convention collective qui modifie la
komst van 3 juni 2004 tot vaststelling van de forfaitaire bijdrage aan het convention collective de travail du 3 juin 2004 fixant la cotisation
″Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf″ forfaitaire due au ″Fonds de sécurité d’existence des ouvriers de la
wijzigt, treedt in werking op 1 april 2006 en heeft dezelfde geldigheids- construction″, entre en vigueur le 1er avril 2006 et a une durée et des
duur en opzeggingsmodaliteiten als de collectieve arbeidsovereen- modalités de préavis identiques à la convention collective de travail
komst dat het wijzigt. qu’il modifie.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 5 août 2006.
5 augustus 2006.
De Minister van Werk, Le Ministre de l’Emploi,
P. VANVELTHOVEN P. VANVELTHOVEN
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
N. 2006 — 3631 [2006/202435] F. 2006 — 3631 [2006/202435]
5 AUGUSTUS 2006. — Koninklijk besluit waarbij algemeen verbin- 5 AOUT 2006. — Arrêté royal rendant obligatoire la convention
dend wordt verklaard de collectieve arbeidsovereenkomst van collective de travail du 6 octobre 2005, conclue au sein de la
6 oktober 2005, gesloten in het Paritair Comité voor het bouwbe- Commission paritaire de la construction, prolongeant la conven-
drijf, tot verlenging van de collectieve arbeidsovereenkomst van tion collective de travail du 18 avril 2002 relative à la mise en
18 april 2002 betreffende de uitwerking van nieuwe arbeidsrege- œuvre de nouveaux régimes de travail dans certaines entreprises
lingen voor bepaalde ondernemingen die ressorteren onder het ressortissant à la Commission paritaire de la construction (1)
```

### pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05 p-fb5620e5abe2f0012dcc7640 (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Paritair Comité voor het bouwbedrijf (1)
ALBERT II, Koning der Belgen, ALBERT II, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de
arbeidsovereenkomsten en de paritaire comités, inzonderheid op travail et les commissions paritaires, notamment l’article 28;
```

### pc124-cao-2006-02-09-fbz-contribution p-a62aae002e3b01b86450b873 (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 1. Deze CAO is van toepassing op de Article 1 e r . La présente CCT est applicable aux
werkgevers van de ondernemingen die onder het employeurs des entreprises ressortissant à la
Paritair Comité voor het Bouwbedrijf ressorteren Commission paritaire de la construction et aux
en op de arbeiders die zij tewerkstellen, alsook op ouvriers qu'ils occupent, ainsi qu'aux agences
de uitzendkantoren voor de arbeiders die zij ter d'intérim qui mettent des intérimaires à la
beschikking stellen van bouwbedrijven. disposition des entreprises de construction.
Ze heeft tôt doel de berekeningswijze van de Elle a pour but de modifier le mode de calcul de la
forfaitaire bijdrage, bepaald in artikel 3 van de CAO cotisation forfaitaire, défini par l'article 3 de la CCT
van 3 juni 2004 tôt vaststelling van de forfaitaire du 3 juin 2004 fixant la cotisation forfaitaire due au
bijdrage aan het Fonds voor bestaanszekerheid Fonds de sécurité d'existence des ouvriers de la
van de werklieden uit het bouwbedrijf, te wijzigen. construction.
Ze stelt tevens, in uitvoering van artikel 4 van de Elle fixe également, en exécution de l'article 4 de
voormelde CAO van 3 juni 2004, het la CCT du 3 juin 2004 précitée, le montant
kwartaalbedrag vast van de forfaitaire bijdrage aan trimestriel de la cotisation forfaitaire due au Fonds
het Fonds voor bestaanszekerheid van de de sécurité d'existence des ouvriers de la
werklieden uit het bouwbedrijf voor het 2 e , 3e en 4e construction pour les 2e, 3e et 4e trimestres de
kwartaal van 2006. 2006.
```

### pc124-cao-2006-02-09-fbz-contribution p-e2ae9596a79c95bbe4ce20b7 (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 2. Artikel 3 van de CAO van 3 juni 2004 tôt Article 2. L'article 3 de la CCT du 3 juin 2004
vaststelling van de forfaitaire bijdrage aan het fixant la cotisation forfaitaire au Fonds de sécurité
Fonds voor bestaanszekerheid van de werklieden d'existence des ouvriers de la construction est
uit het bouwbedrijf wordt vervangen door de remplacé par les dispositions suivantes:
volgende bepalingen:
"De verschuldigde bijdrage wordt voor het geheel "La cotisation due est calculée pour l'ensemble des
van de tewerkstellingen, in de zin van artikel 2, 1° occupations, au sens de l'article 2, 1° de l'AR du
van het KB van 16 mei 2003 tôt uitvoering van 16 mai 2003 pris en exécution du Chapitre 7 du
hoofdstuk 7 van titel IV van de programmawet van Titre IV de la loi-programme du 24 décembre 2002
24 december 2002 (I), betreffende de (I), visant à harmoniser et à simplifier les régimes
harmonisering en vereenvoudiging van de de réductions de cotisations de sécurité sociale,
regelingen inzake verminderingen van de sociale dont la catégorie d'employeur est égale à 024,
zekerheidsbijdragen, waarvoor de werkgevers- 026, 044, 054, 224, 226, 244 ou 254 et à
categorie gelijk is aan 024, 026, 044, 054, 224, l'exception des occupations pour lesquelles la
226, 244 of 254 en met uitzondering van de caractéristique 'type de contrat d'apprentissage'
tewerkstellingen waarvoor het kenmerk 'type est mentionnée, comme suit :
leerovereenkomst' is aangeduid, als volgt
BEGISTR.-ENREGiSTR.
CAO 09/02/2006
Forfaitaire bijdrage FBZ
```

### pc124-cao-2006-02-09-fbz-contribution p-4d18492c68a21af2dc5df3ff (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
0 7 -03- 2006 CCT 09/02/2006
otisation forfaitaire FSE
1 3 -02- 200$, N°
berekend:
F x u (c) F x |J
Waarbij: Dont:
F = net kwartaalbedrag van de forfaitaire F = le montant trimestriel de la cotisation
bijdrage bedoeld in artikel 4 van deze forfaitaire, visé à l'article 4 de la présente
overeenkomst; convention;
|j = de prestatiebreuk bedoeld in artikel 2, 2° u = la fraction des prestations visée à l'article
van het KB van 16 mei 2003 tôt uitvoering van 2, 2° de l'AR du 16 mai 2003 pris en exécution
hoofdstuk 7 van titel IV van de programmawet du Chapitre 7 du Titre IV de la loi-programme
van 24 december 2002 (I), betreffende de du 24 décembre 2002 (I), visant à harmoniser
harmonisering en vereenvoudiging van de et à simplifier les régimes de réductions de
regelingen inzake verminderingen van de cotisations de sécurité sociale;
sociale zekerheidsbijdragen;
u (C) = de som, per werkgeverscategorie, van u (c) = la somme, par catégorie d'employeur, de
aile tewerkstellingen bedoeld in dit artikel. |j (c) toutes les occupations visées au présent
kan nietgroterzijn dan 1. article, u (C) ne peut être supérieur à 1.
In afwijking echter op de bepalingen van het Toutefois, par dérogation aux dispositions de
```

### pc124-cao-2016-06-30-constructiv-safety-contribution p-658393c52a655724b3ef3091 (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 7. De bijdragen die door de in artikel 2 Article 7. Les cotisations dues à Constructiv par
bedoelde werkgevers verschuldigd zijn aan les employeurs visés à l'article 2 sont calculées sur
Constructiv worden berekend op basis van het la base de la rémunération des ouvriers prise en
loon der werklieden, dat in aanmerking genomen considération pour le calcul de la cotisation
wordt voor de berekening van de bijdrage ter destinée à la constitution du pécule de vacances
financiering van het vakantiegeld van de des ouvriers conformément aux lois relatives aux
werklieden overeenkomstig de wetten betreffende vacances annuelles des travailleurs salariés,
de jaarlijkse vakantie van de werknemers, coordonnées le 28 juin 1971.
gecoördineerd op 28 juni 1971.
```

### pc124-cao-2016-06-30-constructiv-safety-contribution p-e5838106bfbd8fb683759b34 (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 8. Het bedrag van de bijdrage wordt Article 8. Le taux de la cotisation est fixé à :
vastgesteld op :
a) 10,27% van het bedrag van het loon, a) 10,27% du montant du salaire, tel que fixé
vastgesteld zoals in artikel 7, ter à l'article 7, pour financer une partie du
financiering van een deel van het wettelijk pécule de vacances légal
vakantiegeld
b) 0,40% van het bedrag van het loon, b) 0,40% du montant du salaire tel que fixé à
vastgesteld zoals in artikel 7, ter l'article 7, pour financer des missions dans
financiering van opdrachten in het kader le cadre de la gestion de compétences,
van competentiebeheer, loopbaan- soutien de la carrière, insertion et bien-être
begeleiding, instroom, en welzijn op het au travail
werk
```

### pc124-cao-2016-06-30-constructiv-safety-contribution p-acf4ef56f163ec57aaf8c09c (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 9. De in artikel 8 vastgestelde bedragen Article 9. Les taux fixés à l'article 8 sont majorés
worden met 1,5% vermeerderd voor de de 1,5% pour les employeurs occupant moins de
werkgevers die minder dan twintig werknemers vingt travailleurs.
tewerkstellen.
De bijkomende bijdrage van 1,5% is eveneens La cotisation complémentaire d'1,5% est
verschuldigd door de erkende uitzendkantoren également due par les agences d'intérim agréées
voor de arbeiders die zij ter beschikking stellen van pour les ouvriers qu'elles mettent à la disposition
bouwbedrijven die minder dan twintig werknemers d'entreprises de construction qui occupent moins
tewerkstellen. de vingt travailleurs.
Het aantal tewerkgestelde werknemers wordt Le nombre de travailleurs occupés est fixé de la
bepaald op dezelfde wijze als voorzien in artikel même manière que prévue à l'article 38, § 3, 9°, de
38, § 3,9°, van de wet van 29 juni 1981 houdende la loi du 29 juin 1981 établissant les principes
de algemene beginselen van sociale zekerheid généraux de la sécurité sociale des travailleurs
voor werknemers. salariés.
```

### pc124-cao-2016-06-30-constructiv-safety-contribution p-8effa67031887c851425994d (context by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 10. Deze cao vervangt de cao van 9 Article 10. La présente CCT remplace la CCT du 9
februari 2012 tot vaststelling van het bedrag van février 2012 fixant le taux de la cotisation au Fonds
de bijdrage aan het Fonds voor Bestaanszekerheid de sécurité d'existence des ouvriers de la
voor de arbeiders van de bouwnijverheid - fbz-fse construction fbz-fse Constructiv (n°
Constructiv (registratienummer: 108938/CO/124). d'enregistrement: 108938/CO/124).
```

### pc124-cao-2016-06-30-constructiv-safety-contribution p-13426106ac224b727c8a9f15 (cited by lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45)

```text
Artikel 11. Deze cao treedt in werking op 1 Article 11. La présente CCT entre en vigueur le
oktober 2016. 1er octobre 2016.
Ze wordt gesloten voor een onbepaalde tijd, met Elle est conclue pour une durée indéterminée,
dien verstande dat ze ten allen tijde in overeen- étant entendu qu'elle peut, en tout temps, être
stemming mag worden gebracht met de bepa- mise en concordance avec les dispositions
lingen van andere door het Paritair Comité voor het d'autres CCT conclues au sein de la Commission
Bouwbedrijf gesloten cao's. paritaire de la Construction.
Mits eenparig akkoord van de partijen mag ze Elle peut être dénoncée de l'accord unanime des
Vaststelling bijdrage Constructiv - CAO - 30/06/2016 - CCT - Fixation de la cotisation à Constructiv - 8
cl
worden opgezegd mits een opzeggingstermijn van parties, moyennant un préavis de six mois, signifié
zes maanden, bij een ter post aangetekende brief par lettre recommandée au Président de la
aan de Voorzitter van het Paritair Comité voor het Commission paritaire de la Construction.
Bouwbedrijf.
Vaststelling bijdrage Constructiv - CAO - 30/06/2016 - CCT - Fixation de la cotisation à Constructiv - 9
```

### fin-overtime-immovable-works-page p-b36aaa47aea0a5d474855dda (cited by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3)

```text
Overwerk - werken in onroerende staat
Het relanceplan 2013 van de Regering voorziet verschillende maatregelen ten voordele van de werkgevers die werken in onroerende staat uitvoeren.
Zo ook onder meer een gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk waarbij de bestaande maatregel die geldt voor de eerste 130 overuren, voor de werkgevers die werken in onroerende staat uitvoeren vanaf 1 april 2014 wordt uitgebreid tot 180 overuren.
```

### fin-overtime-immovable-works-page p-9bc4512cc320f1ecef0b991e (context by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3)

```text
Gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing – werkgevers die werken in onroerende staat uitvoeren
```

### fin-overtime-immovable-works-page p-8fc56c2d4632a9cabd5da48f (context by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3)

```text
Welke overuren komen in aanmerking voor de gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing (Algemene maatregel – eerste 130 overuren)?
Het betreft overuren waarop een wettelijke overwerktoeslag van 20%, 50% of 100% van toepassing is. Deze overuren moeten effectief worden gepresteerd door de werknemers waarvoor de vrijstelling wordt ingeroepen.
Overuren die niet werden uitbetaald, maar die werden omgezet in inhaalrust komen eveneens in aanmerking voor de bepaling van de berekeningsgrondslag voor de gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing.
Indien de werkgever geen EARS heeft gebruikt voor de bouwplaatsen waar de overuren worden gepresteerd waarvoor een vrijstelling van doorstorting van bedrijfsvoorheffing wordt gevraagd, komen enkel de eerste 130 overuren, die per werknemer in één jaar worden gepresteerd in aanmerking voor de berekening van de vrijstelling van doorstorting van bedrijfsvoorheffing.
```

### fin-overtime-immovable-works-page p-05f37d00ace24f299db3e7ed (cited by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3)

```text
Welke overuren komen in aanmerking voor de verhoging van 130 tot 180 overuren inzake de gedeeltelijk vrijstelling van doorstorting van bedrijfsvoorheffing?
Indien de werkgever aantoont dat hij een EARS gebruikt voor al de bouwplaatsen waarop hij actief is dan komen al de overuren die op die bouwplaatsen zijn gepresteerd in het kader van een geregistreerde aanwezigheid in aanmerking voor de verhoging.
Indien de werkgever daarentegen slechts een EARS gebruikt voor sommige bouwplaatsen waarop hij actief is dan komen enkel de overuren die effectief op die specifieke bouwplaatsen worden gepresteerd in het kader van een geregistreerde aanwezigheid in aanmerking voor de verhoging.
De overuren moeten gepresteerd worden op een bouwplaats waar werken in onroerende staat worden verricht. Overuren gepresteerd op de hoofdzetel van een werkgever of op een andere administratieve locatie waar geen werken in onroerende staat worden verricht, zijn uitgesloten.
```

### fin-overtime-immovable-works-page p-655e2ee3d4fe417a3224b0ed (context by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3)

```text
Hoe wordt de berekeningsgrondslag voor de gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing vastgesteld?
Die berekeningsgrondslag bestaat uit de bezoldigingen met betrekking tot de werkelijk gepresteerde overuren die recht geven op een wettelijke overwerktoeslag van 20, 50 of 100%, ongeacht of deze effectief werden uitbetaald, dan wel omgezet in inhaalrust.
Het betreft bruto bezoldigingen, dus voor de inhouding van de sociale bijdragen.
```

### fin-overtime-immovable-works-page p-6c6316fc57e1164af723150e (context by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3)

```text
Hoe moet deze gedeeltelijke vrijstelling van doorstorting worden verwerkt in de aangifte bedrijfsvoorheffing?
Er moeten twee aangiftes BV worden opgesteld:
1steaangifte In de eerste aangifte die betrekking heeft op alle werknemers komt in de rubriek "Belastbare inkomsten" het bruto belastbaar inkomen en in de rubriek “Verschuldigde BV”, de aanvankelijk verschuldigde BV.
2de aangifte De tweede aangifte heeft betrekking op de werknemers waarvoor vrijstelling gevraagd wordt. In de rubriek "belastbare inkomsten" komt de berekeningsgrondslag die heeft gediend voor de berekening van de overwerktoeslag van de werkelijk gepresteerde overuren in die periode.
In de rubriek "verschuldigde BV" komt een negatief bedrag, gelijk aan 32,19 of 41,25% van het bruto bedrag van de bezoldigingen, dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag.
Naargelang de situatie varieert de te gebruiken code in de rubriek “aard inkomen”.
Voor de vrijstelling m.b.t. tot de eerste 130 overuren, komt in deze rubriek de code 45 (overwerktoeslag 20%) of de code 44 (overwerktoeslag 50% of 100%). Het bedrag in de rubriek "belastbare inkomsten" moet worden beperkt tot de bezoldigingen m.b.t. de eerste 130 overuren.
Voor de vrijstelling m.b.t. de bijkomende 50 overuren, komt in deze rubriek, de code 52 (overwerktoeslag 20%) of de code 51 (overwerktoeslag 50% of 100%). In dit geval zal de rubriek “belastbare inkomsten” worden beperkt tot maximaal 50 bijkomende overuren.
Wanneer de werkgever voldoet aan de gestelde voorwaarden voor de toepassing van de verhoging van 130 uur naar 180 uur in dezelfde aangifteperiode waarin het contingent van de eerste 130 uren wordt opgebruikt, zullen er dus drie aangiftes in de bedrijfsvoorheffing worden ingediend voor die periode. De tweede aangifte zal dan de code 45 of 44 dragen naargelang de overwerktoeslag 20, dan wel 50 of 100% bedraagt en betrekking hebben op de eerste 130 overuren, terwijl de derde aangifte de code 52 of 51 zal dragen naargelang de overwerktoeslag 20, dan wel 50 of 100% bedraagt en betrekking hebben op de uren bovenop de eerste 130 met een maximum van 50.
Vanaf de daaropvolgende aangifteperiode zal de tweede aangifte enkel de codes 52 of 51 bevatten tot het contingent van de 50 bijkomende overuren is opgebruikt.
```

### fin-overtime-immovable-works-page p-fa9de019f89d3f1fb77d21ee (cited by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3)

```text
Welke bewijzen moet de schuldenaar van de bedrijfsvoorheffing voorleggen om toepassing te mogen maken van de gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk?
De schuldenaar van de bedrijfsvoorheffing moet een nominatieve lijst ter beschikking van de administratie houden met daarin, voor elke werknemer, de volledige identiteit, het aantal uren overwerk, de berekeningsgrondslag van de overwerktoeslag en de periode van het jaar gedurende dewelke die werknemer overwerk heeft gepresteerd.
Wat de 50 overuren betreft bovenop de eerste 130 gepresteerde overuren per werknemer per kalenderjaar, moet de schuldenaar van de bedrijfsvoorheffing bovendien aantonen dat hij een EARS heeft gebruikt voor de bouwplaatsen waar en in de periode waarin de 50 overuren werden gepresteerd in het kader van een geregistreerde aanwezigheid.
```

### fin-overtime-immovable-works-page p-2d62a36f754d2aabe5ce5161 (context by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3)

```text
Kan de schuldenaar van de bedrijfsvoorheffing nog gebruik maken van de gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing nadat hij reeds de totaliteit van de bedrijfsvoorheffing heeft doorgestort?
Wanneer de schuldenaar van de bedrijfsvoorheffing de volledige bedrijfsvoorheffing reeds heeft gestort terwijl hij in de voorwaarde verkeerde om aanspraak te maken op een gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing, kan hij tot 31 augustus van het jaar volgend op het inkomstenjaar deze situatie nog steeds rechtzetten via het indienen van een tweede (negatieve) aangifte bedrijfsvoorheffing.
Vanaf 1 september van het jaar volgend op het inkomstenjaar is een regularisatie enkel mogelijk via een bezwaarschrift in te dienen bij de bevoegde directeur der belastingen en wel binnen de 3 jaar te rekenen vanaf 1 januari van het jaar vanaf wanneer de bedrijfsvoorheffing verschuldigd is.
```

### fin-overtime-immovable-works-page p-4f9183293d5896f9a4b57c65 (context by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3)

```text
Op welke manier moeten de overuren toegerekend worden ingeval een werknemer gedurende het jaar op verschillende bouwplaatsen werkt waarvan voor sommige wel en voor andere geen gebruik wordt gemaakt van een EARS?
Voor de eerste 130 overuren moet steeds worden gebruik gemaakt van de codes 44 of 45, ongeacht of een werknemer deze overuren presteert op bouwplaatsen waarvoor al dan niet gebruik wordt gemaakt van een EARS.
Het is pas nadat deze eerste 130 uren zijn ‘opgebruikt’, dat bijkomend 50 overuren in aanmerking mogen worden genomen vooropgesteld dat die gepresteerd worden op bouwplaatsen waarvoor een EARS gebruikt wordt en in het kader van een geregistreerde aanwezigheid.
Het is dus belangrijk om te noteren dat er geen sprake is van twee contingenten van overuren, die door elkaar kunnen worden gebruikt naargelang de voorwaarden inzake het gebruik van een EARS al dan niet vervuld zijn.
Voorbeeld 1 Een werknemer presteert in de maanden januari en februari telkens 40 overuren op een bouwplaats waarvoor een EARS wordt gebruikt en waar zijn aanwezigheid is geregistreerd (verder "met EARS"). In de maand maart presteert hij 30 overuren en in april 20 overuren telkens op bouwplaatsen zonder EARS. In mei presteert hij 20 overuren op een bouwplaats met EARS. In juni presteert hij 30 uur op een bouwplaats zonder EARS en 10 uur op een bouwplaats met EARS. In september presteert hij 30 overuren op een bouwplaats met EARS.
De overuren van de maanden januari (40), februari (40), maart (30) en april (20) zullen in een code 44 of 45 moeten worden vermeld aangezien deze binnen de eerste 130 overuren vallen. De 20 overuren van de maand mei komen in aanmerking voor de bijkomende 50 uren en mogen dus in de code 51 of 52 worden vermeld. De 30 uren in juni, gepresteerd op een bouwplaats zonder EARS komen niet meer in aanmerking, want voldoen niet aan de voorwaarden voor de bijkomende 50 uren en vallen buiten de eerste 130 uren. De 10 uren op de bouwplaats met EARS komen wel in aanmerking, evenals 20 van de 30 uur van september (het saldo van 10 uren komt niet meer in aanmerking aangezien het contingent van 50 uren is opgebruikt).
Voorbeeld 2 Een werknemer presteert in de maanden januari, februari en maart telkens 40 overuren op een bouwplaats waarvoor een EARS wordt gebruikt. In de maand april presteert hij 30 overuren op bouwplaatsen zonder EARS. In mei presteert hij 20 overuren op een bouwplaats met EARS. Voor de rest van het jaar presteert hij enkel nog overuren op bouwplaatsen zonder EARS.
De overuren van januari (40), februari (40) en maart (40) komen in een code 44 of 45, aangezien zij nog steeds behoren tot de eerste 130 uren. Van de 30 overuren van april komen er nog 10 in aanmerking voor de eerste 130 overuren. De overuren van mei mogen worden vermeld in de code 51 of 52 aangezien zij voldoen aan de voorwaarden voor de bijkomende 50 uren. Alle andere overuren van dat jaar voldoen evenwel niet aan de voorwaarden voor de bijkomende overuren en vallen ook buiten het contingent van de eerste 130 overuren.
```

### fin-overtime-immovable-works-page p-b992be0994d592688fa8c107 (cited by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3)

```text
Beoogt de fiscale maatregel enkel het verplichte gebruik van een EARS of kan een werkgever ook vrijwillig een EARS gebruiken enkel en alleen met het oog op de toepassing van het belastingvoordeel voor 50 bijkomende uren overwerk?
Ingevolge de sociale wetgeving is het gebruik van een EARS verplicht voor bouwplaatsen waar werken worden uitgevoerd voor een bedrag vanaf 800.000,- euro exclusief BTW. In dergelijke gevallen zal de bouwdirectie alle op de bouwplaats aanwezige werkgevers daarvan op de hoogte brengen.
Voor bouwplaatsen waar werken worden uitgevoerd onder die grens is een EARS principieel niet verplicht. Individuele werkgevers kunnen op dergelijke bouwplaatsen toch vrijwillig gebruik maken van een EARS voor hun werknemers die op die bouwplaats tewerkgesteld zijn. In dergelijk geval hebben zij fiscaal recht op de gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing voor de bijkomende 50 overuren die op die bouwplaats gepresteerd worden in het kader van een geregistreerde aanwezigheid.
```

### fin-overtime-immovable-works-page p-135c8b9f9b35237a7197fc1c (context by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3)

```text
Kan de werknemer die overuren presteert ook zelf aanspraak maken op een belastingvoordeel?
Aan de werknemer wordt inderdaad een belastingvermindering verleend voor de overuren waarvoor bij de werkgever de gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing geldt.
Die belastingvermindering wordt ook in de bedrijfsvoorheffing toegepast. Dat betekent dat een werknemer in principe netto meer zal ontvangen in de maand waarin hij het betreffende overwerk heeft gepresteerd omdat er voor die maand minder bedrijfsvoorheffing op zijn loon zal worden ingehouden.
Regels om de verschuldigde bedrijfsvoorheffing vast te stellen
```

### fin-overtime-immovable-works-page p-5d6b3b3716d71cb1b0d4a142 (context by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3)

```text
Op welke bedrijfsvoorheffing mag de gedeeltelijke vrijstelling van doorstorting worden toegepast?
De gedeeltelijke vrijstelling van doorstorting mag worden toegepast op de bedrijfsvoorheffing die verschuldigd is op de belastbare bezoldigingen waarin de bezoldigingen zijn begrepen die betrekking hebben op het gepresteerde overwerk op voorwaarde dat die bedrijfsvoorheffing volledig op de bezoldigingen wordt ingehouden.
Het bedrag van de niet te storten bedrijfsvoorheffing moet dus niet worden beperkt tot de bedrijfsvoorheffing op de bezoldigingen die daadwerkelijk betrekking hebben op het door de werknemer gepresteerde overwerk, maar kan ook worden aangerekend op de andere (gewone) bezoldigingen van de werknemer die in dezelfde aangifte-bedrijfsvoorheffing is opgenomen.
```

### fin-overtime-immovable-works-page p-dceaefc2d5de6a0ee74fc554 (cited by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3)

```text
Vanaf wanneer heeft een schuldenaar van de bedrijfsvoorheffing recht op de gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing voor de 50 bijkomende overuren bovenop de 130 eerste overuren?
Vanaf 1 april 2014 en vanaf het ogenblik dat de werkgever voor de betrokken bouwplaats een EARS gebruikt voor de periode waarin de 50 bijkomende overuren worden gepresteerd, kunnen de schuldenaars van de bedrijfsvoorheffing aanspraak maken op een gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing voor 50 bijkomende overuren bovenop de eerste 130 overuren.
Dit betekent dat geen enkele vrijstelling van doorstorting van bedrijfsvoorheffing kan worden verleend voor de overuren die boven de 130 eerste overuren worden gepresteerd indien deze werden gepresteerd in een periode voorafgaand aan het effectieve gebruik van een EARS door de betrokken werkgever voor de bouwplaatsen waar de overuren werden gepresteerd.
```

### personal-income-tax-reform-act-2026-07-15 p-d8667bfabf2ab633b8052b27 (context by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3)

```text
Art. 47. In artikel 154bis van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005 en laatstelijk gewijzigd bij artikel 44 van deze wet, worden de volgende wijzigingen aangebracht:
1° het eerste lid wordt aangevuld met een streepje, luidende:
"- hetzij als uitzendkrachten tewerkgesteld zijn en ter beschikking worden gesteld van de in het eerste streepje bedoelde werkgevers.";
2° in het tweede lid worden de woorden "130 uren" telkens vervangen door de woorden "180 uren";
3° het derde lid wordt opgeheven;
4° het vierde lid, dat het derde lid wordt, wordt vervangen als volgt:
"Het in het tweede lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren voor de werknemers en de uitzendkrachten die respectievelijk tewerkgesteld zijn bij of ter beschikking gesteld zijn van werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren en waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of `s nachts te werken, op voorwaarde dat die werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en in de mate dat die werknemers en uitzendkrachten daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens de overuren die voor die werkgevers worden gepresteerd. De Koning kan de nadere regels bepalen voor de toepassing van dit lid.";
5° in het vijfde lid, dat het vierde lid wordt, worden de woorden "130 uren" vervangen door de woorden "180 uren" en worden de woorden "voor de werknemers tewerkgesteld bij werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf" vervangen door de woorden "voor de werknemers en de uitzendkrachten die respectievelijk tewerkgesteld zijn bij of ter beschikking gesteld zijn van werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf".
```

### personal-income-tax-reform-act-2026-07-15 p-6e409bb31c9deec5af3084c8 (cited by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3)

```text
Art. 48. In artikel 2751, van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005 en laatstelijk gewijzigd bij artikel 45 van deze wet, worden de volgende wijzigingen aangebracht:
1° in het zesde lid worden de woorden "eerste 130 uren" vervangen door de woorden "eerste 180 uren";
2° het zevende lid wordt opgeheven;
3° het achtste lid, dat het zevende lid wordt, wordt vervangen als volgt:
"Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren overwerk:
- voor de werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of `s nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd;
- voor de ondernemingen die erkend zijn voor uitzendarbeid op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de uitzendkrachten die ter beschikking zijn gesteld van de in het eerste streepje bedoelde werkgevers en die daadwerkelijk de in het eerste streepje bedoelde wegenwerken of spoorwegwerken, hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd.";
4° in het negende lid, dat het achtste lid wordt, worden de woorden "maximum van 130 uren overwerk" vervangen door de woorden "maximum van 180 uren overwerk" en worden de woorden "of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf" vervangen door de woorden "en voor de ondernemingen die erkend zijn voor uitzendarbeid voor de uitzendkrachten die ter beschikking gesteld zijn aan de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf";
5° het tiende lid, dat het negende lid wordt, wordt aangevuld met de zin "De Koning kan eveneens de nadere modaliteiten bepalen voor de toepassing van het zevende lid."
```

### personal-income-tax-reform-act-2026-07-15 p-37e6893031054149d376ced9 (cited by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3)

```text
Art. 49. Dit hoofdstuk heeft uitwerking op 1 januari 2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd.
TITEL 8. - BEZOLDIGINGEN VAN JONGE SPORTERS
```

### personal-income-tax-reform-act-2026-07-15 p-7a782c83d8bbe0f03aaf18e5 (context by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3)

```text
Art. 50. In artikel 171, 4°, j), van hetzelfde Wetboek, ingevoegd bij de wet van 4 mei 2007 en laatstelijk gewijzigd bij de programmawet van 27 december 2021, worden de woorden "16 jaar" vervangen door de woorden "15 jaar".
```

### income-tax-code-art-275-1-historical p-b1ca695592cb0ae9d1e9a940 (context by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3)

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

### income-tax-code-art-275-1-historical p-0550529dd339d4094583f07d (cited by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3; excerpt; retrieve the complete passage with source.passages)

```text
[... 1743 characters before]
iek recht Proximus en de naamloze vennootschap van publiek recht bpost;
- de naamloze vennootschap van publiek recht HR Rail met uitzondering van het door haar ter beschikking gesteld personeel aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening.
De niet te storten bedrijfsvoorheffing bedraagt 24,75 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het derde lid bedoelde percentage verhogen tot maximaal:
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de in uitvoering van het vorige lid genomen besluiten. Deze besluiten worden geacht geen uitwerking te hebben gehad indien ze niet bij wet zijn bekrachtigd binnen de 12 maanden na de datum van hun bekendmaking in het Belgisch Staatsblad.
De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 130 uren die hij als overwerk presteert.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de bezoldigingen die vanaf 1 januari 2019 tot en met 31 december 2020 en vanaf 1 januari 2022 tot en met 31 december 2025 worden betaald of toegekend. Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt eveneens opgetrokken tot 180 uren voor de bezoldigingen die in 2021 worden betaald of toegekend voor zover dat die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 juli 2021 tot en met 31 december 2021 (...). Om te bepalen of het om de eerste 180 uren gaat die als overwerk worden gepresteerd in 2021, worden voor de uren overwerk gepresteerd in de periode van 1 januari 2021 tot 30 juni 2021 voor maximum 130 uren in rekening gebracht.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot:
- 180 uren voor de werkgevers die werken in onroerende staat verrichten op voorwaarde dat deze werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem;
- 280 uren voor de werkgevers die hoofdzakelijk wegenwerken uitvoeren, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken en voor wie de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk wegenwerken of spoorwegwerken waarvoor de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken, hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd De Koning kan de nadere modaliteiten bepalen voor de toepassing van dit streepje.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 360 uren voor de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker 
[... 745 characters after]
```

### income-tax-code-art-275-1-historical p-328394a86a3ae9478b4af5b5 (context by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3; excerpt; retrieve the complete passage with source.passages)

```text
Art. 2751, achtste lid (vervangen), treedt in werking op de eerste dag van de maand die volgt op de maand waarin de wet in het Belgisch Staatsblad wordt bekendgemaakt en is van toepassing op het overwerk dat vanaf die datum wordt gepresteerd (01.06.2024) (art. 66 en 67, W 12.05.2024 - B.S. 29.05.2024; Numac: 2024004641)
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
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot:
- 180 uren voor de werkgevers die werken in onroerende staat verrichten op voorwaarde dat deze werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem;
- 280 uren voor de werkgevers die hoofdzakelijk wegenwerken uitvoeren, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken en voor wie de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk wegenwerken of spoorwegwerken waarvoor de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken, hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd De Koning kan de nadere modaliteiten bepalen voor de toepassing van dit streepje.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 360 uren voor de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf.
Om de in het eerste lid bedoelde vrijstelling van storting van de bedr
[... 614 more characters]
```

### circular-2020-c-38-withholding-exemption-construction-teams p-c4bf7784f5dbe85ee5e355b7 (cited by lk-f8e1751c-6f67-4cce-9523-082ce148c825)

```text
9. Moet het bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage van elke werknemer die deel uitmaakt van de ploeg minstens 13,75 euro zijn?
Neen. Het bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage hoeft niet voor elke werknemer die deel uitmaakt van de ploeg minstens 13,75 euro (voor indexering) te zijn. De steunmaatregel kan evenwel enkel toegepast worden op de bezoldigingen van die werknemers van de ploeg van wie het bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage, minstens 13,75 euro (voor indexering) bedraagt.
Voorbeeld
De ploeg bestaat uit een werknemer A met een bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van 15,00 euro, een werknemer B met hetzelfde bruto-uurloon en een werknemer C met een bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van 10,00 euro. De ploeg verricht werken in onroerende staat op locatie.
In de veronderstelling dat aan alle andere voorwaarden voldaan is, vormen de werknemers A, B en C een ploeg van minstens 2 personen.
De vrijstelling van doorstorting van de bedrijfsvoorheffing geldt enkel voor de bezoldigingen van de werknemers A en B. Deze vrijstelling kan niet worden toegepast op de bezoldigingen van werknemer C, vermits zijn uurloon minder dan 13,75 euro bedraagt.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-d8e185b8e10a58ba4ad6e96a (cited by lk-f8e1751c-6f67-4cce-9523-082ce148c825)

```text
10. Voor welke werknemers kan de werkgever aanspraak maken op deze steunmaatregel?
De werkgever kan aanspraak maken op deze steunmaatregel voor al de werknemers die werken in onroerende staat in ploegverband verrichten op locatie.
Het begrip 'werknemer' is hier niet beperkt tot de werknemers behorende tot categorie 1 bedoeld in artikel 330 van de programmawet (I) van 24.12.2002. Zo komen ook o.m. de werknemers behorende tot categorie 2 en 3 bedoeld in artikel 330 van de programmawet (I) van 24.12.2002 alsook de statutaire en contractuele personeelsleden van de openbare sector in aanmerking.
Grensarbeiders komen, daarentegen, niet in aanmerking voor deze steunmaatregel.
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

### circular-2020-c-38-withholding-exemption-construction-teams p-7c4da57482dac34c321a12f2 (context by lk-f8e1751c-6f67-4cce-9523-082ce148c825)

```text
8. Indien het bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage, minder is dan 13,75 euro, maar de werkgever betaalt een ploegenpremie, kan deze dan aanspraak maken op deze steunmaatregel?
Neen. Om aanspraak te maken op deze steunmaatregel, moet de werkgever een bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 13,75 euro (voor indexering) betalen.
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

