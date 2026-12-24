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
  "seconds": 9.4,
  "detail": "run by the remote factory executor at 998796909882ec5698edeb161bcc020234751c1d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.1,
  "detail": "run by the remote factory executor at 998796909882ec5698edeb161bcc020234751c1d"
 }
]
```

## lk-e97c56f9-e876-40c1-8b41-72296f86874f

- inputSha256: `219a0d881c5db8abf12a88f007badd7daad644f75006932ad919fc8859bb3589`
- dependencyDigests: `{}`
- passages: social-documents-royal-decree-5-1978/p-c847b606b0b0e2a774767360 (context), social-documents-royal-decree-5-1978/p-4895e13181969609dff5a391 (cited), social-documents-royal-decree-5-1978/p-99dc3c419a78aaf744b81134 (cited), social-documents-royal-decree-5-1978/p-1701321579b8bfee4dbd8c17 (cited), social-documents-royal-decree-5-1978/p-b766be45c2b4e56bcf23d7ee (context), social-documents-royal-decree-5-1978/p-ec874f21bc42eb6baa4901f7 (context), social-documents-royal-decree-5-1978/p-e13a2ba62fd61918ac4d298c (cited), social-documents-royal-decree-5-1978/p-069be02c28ce966915df1223 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e97c56f9-e876-40c1-8b41-72296f86874f","kind":"definition","title":"Royal decree No. 5 of 23 October 1978, articles 1 to 3: scope of the social documents rules","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-4895e13181969609dff5a391","quote":"Dit besluit is van toepassing op de werkgevers en op de werknemers"},{"id":"e2","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-4895e13181969609dff5a391","quote":"a) de personen die, anders dan krachtens een arbeidsovereenkomst arbeid verrichten onder het gezag van een ander persoon"},{"id":"e3","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-4895e13181969609dff5a391","quote":"b) de personen die geen arbeid verrichten onder het gezag van een ander persoon maar die geheel of gedeeltelijk onderworpen zijn aan de sociale zekerheidswetgeving van de werknemers;"},{"id":"e4","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-4895e13181969609dff5a391","quote":"c) de leerlingen."},{"id":"e5","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-4895e13181969609dff5a391","quote":"werkgevers: de personen die de onder 1"},{"id":"e6","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-4895e13181969609dff5a391","quote":"behoudens de personen die prestaties verrichten in de zin van hoofdstuk 1 en 2 van titel 2 van de wet van 18 juli 2018"},{"id":"e7","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-1701321579b8bfee4dbd8c17","quote":"Dit besluit is niet van toepassing op de aan een statuut onderworpen werknemers die zijn tewerkgesteld door het Rijk, de provincies, de agglomeraties, de federaties van gemeenten en de gemeenten."},{"id":"e8","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-1701321579b8bfee4dbd8c17","quote":"De Koning kan, na advies van de Nationale Arbeidsraad, hetzij eenvoudigweg, hetzij met inachtneming van bepaalde regels, sommige categorie"},{"id":"e9","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-99dc3c419a78aaf744b81134","quote":"De personen die de hoedanigheid van werkgever in de zin van artikel 1 hebben gehad, blijven onderworpen aan de hen betreffende bepalingen van dit besluit."},{"id":"e10","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-4895e13181969609dff5a391","quote":"behoudens de personen die worden tewerkgesteld in toepassing van artikel 17"},{"id":"e11","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-4895e13181969609dff5a391","quote":"voor zover is voldaan aan de voorwaarden van artikel 26 van voormelde wet of de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1"},{"id":"e12","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-4895e13181969609dff5a391","quote":"(1)<W 2018-07-18/03, art. 35, 018; Inwerkingtreding : 20-02-2018>"},{"id":"e13","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-4895e13181969609dff5a391","quote":"(3)<W 2022-03-17/11, art. 10, 022; Inwerkingtreding : 01-01-2022>"},{"id":"e14","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-4895e13181969609dff5a391","quote":"alsmede op de personen bepaald door de Koning in uitvoering van artikel 4,"},{"id":"e15","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-4895e13181969609dff5a391","quote":"of die met werkgevers worden gelijkgesteld in de gevallen en onder de voorwaarden bepaald bij de sociale zekerheidswetgeving."},{"id":"e16","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-4895e13181969609dff5a391","quote":"<W 2022-03-17/11, art. 10, 022; Inwerkingtreding : 01-01-2022>"},{"id":"e17","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-e13a2ba62fd61918ac4d298c","quote":"Inwerkingtreding : 1 januari 1981"}],"actor":{"text":"Employers and workers.","evidenceIds":["e1"]},"action":{"text":"The decree applies to employers and workers and to the persons designated by the King under article 4, § 2. Assimilated to workers are persons working under another's authority other than under an employment contract, persons not working under another's authority but wholly or partly subject to workers' social-security legislation, and apprentices; assimilated to employers are the persons who employ them or who are assimilated to employers under social-security legislation.","evidenceIds":["e1","e14","e2","e3","e4","e5","e15"]},"conditions":[{"text":"Persons who were employers remain subject to the provisions concerning them.","evidenceIds":["e9"]}],"exceptions":[{"text":"Not assimilated to workers under item a): persons performing services within chapters 1 and 2 of title 2 of the Act of 18 July 2018 where the conditions of its article 26 are met, persons providing services for the allowance under article 90, first paragraph, 1°bis of the Income Tax Code 1992 (footnote: Act of 18 July 2018, in force 20 February 2018), and persons employed under article 17, § 1, of the royal decree of 28 November 1969 in compliance with all conditions of that article (footnote: Act of 17 March 2022, in force 1 January 2022; the item numbers of article 17 are in the passage).","evidenceIds":["e6","e11","e10","e12","e13"]},{"text":"Statutory staff of the State, provinces, agglomerations, federations of municipalities and municipalities are excluded; the King may exempt further categories after advice of the National Labour Council.","evidenceIds":["e7","e8"]}],"limitations":["Research package rq-b0c18e728742a4cc86f09533901e19bb (p-1701321579b8bfee4dbd8c17, p-4895e13181969609dff5a391). Context passages outside the package: p-99dc3c419a78aaf744b81134.","Footnote (2) of article 1 (Act of 24 December 2020, in force 1 January 2021) has no marker in the extracted text; what it changed was not established. The Acts and the royal decree named in the exclusions were not read.","Flie relevance: a construction company employing workers is within scope; former employers remain subject, which matters for retention after a company stops using Flie.","9 December 2026, archived texts: Justel's page of royal decree No. 5 as retrieved on 9 December 2026 (social-documents-royal-decree-5-1978-justel-2026-12-09) is byte-identical to the saved copy used here (same SHA-256), so Justel shows no amendment after the text update to 11 July 2022; an amendment Justel has not yet processed would not appear. Source: Justel consolidated text of royal decree No. 5 of 23 October 1978 on keeping social documents (Gazette 2 December 1978, text update to 11 July 2022); legislation. The extraction renders the section sign, the degree sign and some accented letters as a replacement character; quotes avoid those characters.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-01-01","evidenceIds":["e16","e17"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 1, Art. 3, Art. 2. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-04962908-1428-44b4-9c82-48a8430488b0

- inputSha256: `fc0aa2925fa1b62ec4da6c84be6e2f3cb64f656eb8ad5a926f393a014c8e60c0`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-c568ebabe89c7b8a7b5118f0 (context), social-penal-code-2010/p-c094245ae73cb7cce723c8ab (cited), social-penal-code-2010/p-dbd6932a9b57f52753c0be8d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-04962908-1428-44b4-9c82-48a8430488b0","kind":"deadline","title":"Social Penal Code, article 143: notice of public holiday replacement days before 15 December (level 1)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-c094245ae73cb7cce723c8ab","quote":"Met een sanctie [1 van niveau 1]1 wordt bestraft :"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-c094245ae73cb7cce723c8ab","quote":"a) niet vóór 15 december van elk jaar in de lokalen van zijn onderneming een ondertekend en gedagtekend"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-c094245ae73cb7cce723c8ab","quote":"bericht heeft aangeplakt met vermelding van de vervangingsdagen van de feestdagen bepaald bij beslissing van"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-c094245ae73cb7cce723c8ab","quote":"b) geen afschrift van het in a) bedoelde bericht bij het arbeidsreglement heeft gevoegd;"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-c094245ae73cb7cce723c8ab","quote":"2° de werkgever die er niet toe verplicht is om een arbeidsreglement op te stellen, zijn aangestelde of"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-c094245ae73cb7cce723c8ab","quote":"De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers."},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-c094245ae73cb7cce723c8ab","quote":"(1)<W 2024-05-15/19, art. 65, 068; Inwerkingtreding : 01-07-2024>"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-c094245ae73cb7cce723c8ab","quote":"1° de werkgever die ertoe verplicht is een arbeidsreglement op te stellen [1 ...]1 die, in strijd met de wet van 4"},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-c094245ae73cb7cce723c8ab","quote":"toepassingsregels inzake inhaalrust;"},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-c094245ae73cb7cce723c8ab","quote":"lasthebber die, in strijd met voornoemde wet van 4 januari 1974, niet vóór 15 december van elk jaar in de lokalen"},{"id":"e11","sourceId":"social-penal-code-2010","passageId":"p-c094245ae73cb7cce723c8ab","quote":"koninklijk besluit bepaalde feestdagen, van de bij beslissing van de paritaire organen, door de Koning algemeen"},{"id":"e12","sourceId":"social-penal-code-2010","passageId":"p-c094245ae73cb7cce723c8ab","quote":"<W 2024-05-15/19, art. 65, 068; Inwerkingtreding : 01-07-2024>"}],"actor":{"text":"The employer required to draw up work rules (item 1°); the employer not required to draw up work rules, its appointee or agent (item 2°).","evidenceIds":["e8","e5"]},"action":{"text":"Under item 1°, is punished with a level 1 sanction for, contrary to the Public Holidays Act of 4 January 1974, not posting in the company premises before 15 December of each year a signed and dated notice stating the replacement days for public holidays (set by a generally binding decision of the joint bodies, by decision of the works council, by company agreement or by individual agreement) and the rules for applying compensatory rest, or not attaching a copy of that notice to the work rules.","evidenceIds":["e1","e8","e2","e3","e9","e4"]},"conditions":[{"text":"Under item 2°, an employer not required to draw up work rules, its appointee or agent is punished for not posting before 15 December of each year a signed and dated notice stating the public holidays fixed by royal decree, the replacement days and the rules for applying compensatory rest.","evidenceIds":["e5","e10","e11"]}],"timing":[{"text":"The level 1 wording and the deletion marked \"[1 ...]1\" in item 1° (which now names only the employer) date from the Act of 15 May 2024, in force 1 July 2024.","evidenceIds":["e7","e8"]}],"quantities":[{"text":"The fine is multiplied by the number of workers concerned.","evidenceIds":["e6"]}],"limitations":["Research package rq-2c6827f28e5e656fd4c1c2e4a220cdd0 (p-c094245ae73cb7cce723c8ab).","Statutory dates come from the Justel amendment footnotes as extracted; they were not checked against the Belgian Official Gazette.","Flie relevance: Flie's holiday calendar could hold replacement days once set; the posting duty stays with the employer.","Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e12"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 143. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-6d162466-df3d-4e21-9845-6769164a077a

- inputSha256: `60ae38006244cbed2b5c08641a31b86712696bd6db1c19fd818d5d9f5bb2fc55`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-5b47b27ed0d27e5284536f9d (context), social-penal-code-2010/p-dde65a1ad62c83b30afffae9 (cited), social-penal-code-2010/p-be5f0ccb31b15b8d34897b36 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6d162466-df3d-4e21-9845-6769164a077a","kind":"prohibition","title":"Social Penal Code, article 149: refusing career break or reduced working time (level 2)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-dde65a1ad62c83b30afffae9","quote":"Met een sanctie van niveau 2 wordt bestraft, de werkgever, zijn aangestelde of lasthebber die, in strijd met de"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-dde65a1ad62c83b30afffae9","quote":"werknemer het recht op loopbaanonderbreking of het recht op een vermindering van de arbeidsprestaties"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-dde65a1ad62c83b30afffae9","quote":"ontzegt [1 of die de duur of de voorwaarden ervan niet in acht heeft genomen]1."},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-dde65a1ad62c83b30afffae9","quote":"De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers."},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-dde65a1ad62c83b30afffae9","quote":"(1)<W 2022-10-07/08, art. 33, 055; Inwerkingtreding : 10-11-2022>"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-dde65a1ad62c83b30afffae9","quote":"herstelwet van 22 januari 1985 houdende sociale bepalingen, met de koninklijke besluiten die ter uitvoering van"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-dde65a1ad62c83b30afffae9","quote":"de voornoemde wet zijn genomen, alsmede met de terzake geldende collectieve arbeidsovereenkomsten, de"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-dde65a1ad62c83b30afffae9","quote":"Art. 149.Verhindering van het recht op tijdskrediet en loopbaanonderbreking"},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-dde65a1ad62c83b30afffae9","quote":"<W 2022-10-07/08, art. 33, 055; Inwerkingtreding : 10-11-2022>"}],"actor":{"text":"The employer, its appointee or agent.","evidenceIds":["e1"]},"action":{"text":"Is punished with a level 2 sanction for denying a worker the right to a career break or reduced working performance, or not respecting its duration or conditions.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The denial (or the failure to respect the duration or conditions) must be contrary to the rules that grant the right: the Recovery Act of 22 January 1985 containing social provisions, the royal decrees implementing it or the applicable collective labour agreements; article 149 names these together as the body of rules whose breach is punished, so a denial contrary to any one of them suffices (the article heading names time credit and career break). The content of the right is set in those instruments, not in article 149.","evidenceIds":["e1","e6","e7","e8"]}],"timing":[{"text":"The limb on not respecting the duration or the conditions of the right was added by the Act of 7 October 2022, in force 10 November 2022 according to the Justel footnote.","evidenceIds":["e3","e5"]}],"quantities":[{"text":"The fine is multiplied by the number of workers concerned.","evidenceIds":["e4"]}],"limitations":["Research package rq-2c6827f28e5e656fd4c1c2e4a220cdd0 (p-dde65a1ad62c83b30afffae9).","Statutory dates come from the Justel amendment footnotes as extracted; they were not checked against the Belgian Official Gazette.","Flie relevance: Flie absence requests must not be used to refuse statutory leave rights; the decision stays with the employer under the applicable law.","Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.","LR5 improvement 2026-12-11: a condition now records the legal basis of the offence quoted from article 149 (Recovery Act of 22 January 1985, its implementing royal decrees and the applicable collective labour agreements). The Recovery Act and its implementing royal decrees are not archived and were not read; the archived time-credit collective agreements (CLA No. 103 and its amendments) were not read for this proposition. Who is entitled, for how long and on what conditions therefore remains unknown here.","LR5 improvement 2026-12-12: the condition now states that the instruments named in article 149 are alternatives (a denial contrary to the Recovery Act, its implementing royal decrees or an applicable collective labour agreement suffices), not cumulative requirements.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-10","evidenceIds":["e9"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 149. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-d8af65ba-abd8-488a-a836-92173f22648a

- inputSha256: `6ff942cda0c3d000cd2ca197948e4416c074ce5627d7fc7a4806de5d9baa5e8f`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-dde65a1ad62c83b30afffae9 (context), social-penal-code-2010/p-be5f0ccb31b15b8d34897b36 (cited), social-penal-code-2010/p-74e9e8b777383a4e838dd80f (context), social-penal-code-2010/p-cf172df9f62b1f56735e4528 (cited), social-penal-code-2010/p-720647969289972a6c2edd04 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d8af65ba-abd8-488a-a836-92173f22648a","kind":"prohibition","title":"Social Penal Code, article 150: incorrect or missing data to the National Employment Office about a worker on career break or reduced working time (level 1)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-be5f0ccb31b15b8d34897b36","quote":"Met een sanctie van niveau 1, wordt bestraft de werkgever die, in strijd met de herstelwet van 22 januari 1985"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-be5f0ccb31b15b8d34897b36","quote":"alsmede met de terzake geldende collectieve arbeidsovereenkomsten, de Rijksdienst voor arbeidsvoorziening"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-be5f0ccb31b15b8d34897b36","quote":"onjuiste gegevens verstrekt of nalaat de noodzakelijke gegevens te verstrekken over één van zijn werknemers"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-be5f0ccb31b15b8d34897b36","quote":"De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers."},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-be5f0ccb31b15b8d34897b36","quote":"die loopbaanonderbreking of vermindering van de arbeidsprestaties geniet."},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-be5f0ccb31b15b8d34897b36","quote":"Art. 150. Verstrekking van onjuiste gegevens inzake het tijdskrediet en loopbaanonderbreking"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-be5f0ccb31b15b8d34897b36","quote":"houdende sociale bepalingen, met de koninklijke besluiten die ter uitvoering van voornoemde wet zijn genomen,"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-cf172df9f62b1f56735e4528","quote":"Inwerkingtreding : 01-07-2011"}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"Is punished with a level 1 sanction for giving the National Employment Office incorrect data, or failing to give the necessary data, about one of its workers who is on career break or has reduced working time, contrary to the Recovery Act of 22 January 1985, its implementing royal decrees and the applicable collective agreements.","evidenceIds":["e1","e7","e2","e3","e5","e6"]},"quantities":[{"text":"The fine is multiplied by the number of workers concerned.","evidenceIds":["e4"]}],"limitations":["Research package rq-2c6827f28e5e656fd4c1c2e4a220cdd0 (p-be5f0ccb31b15b8d34897b36).","Statutory dates come from the Justel amendment footnotes as extracted; they were not checked against the Belgian Official Gazette.","The article concerns data on time credit and career break (its heading) about a worker on career break or reduced working time; which forms carry these data was not mapped. It does not concern temporary unemployment. Flie relevance: Flie sends nothing to the National Employment Office.","Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-07-01","evidenceIds":["e8"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 150."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-ed1a7b40-1029-4e8b-ab91-8960e6f431c5

- inputSha256: `e30fdeb720092c8cb1c3b0f365cca3d5f1e6ba0ae03e47f309afdac05dd79efb`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-f4655a331c9706d5497f381e (context), social-penal-code-2010/p-2f3cf7a65a691c3402f999da (cited), social-penal-code-2010/p-23188aa46b3355190fdeb038 (context), social-penal-code-2010/p-2c9274340d5d4490480358f1 (context), social-penal-code-2010/p-ff956e1f5040ea3564f20762 (cited), social-penal-code-2010/p-a82d57cfa4ba78d7371d4f6a (cited), royal-decree-213-1983/p-6db6d9cfe8a30502780155aa (context), royal-decree-213-1983/p-a6b99715eb9397849c7d7684 (cited), royal-decree-213-1983/p-ec7a6f5d7af3d6827faa1955 (context), social-penal-code-2010/p-6542167a0c20fcb63ebddfd8 (context), social-penal-code-2010/p-cf172df9f62b1f56735e4528 (cited), social-penal-code-2010/p-720647969289972a6c2edd04 (context), royal-decree-213-1983/p-e6a960a2b8d164dbc8397e32 (context), royal-decree-213-1983/p-e6abca1e49b4b060d49b716c (cited), royal-decree-213-1983/p-011b65d5711e77fdf19fa14b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ed1a7b40-1029-4e8b-ab91-8960e6f431c5","kind":"prohibition","title":"Social Penal Code art. 156: an employer who, in breach of royal decree no. 213, has a worker work on a rest day outside the legally permitted cases, or grants no compensatory rest day within the prescribed period, is punished with a level 2 sanction","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-2f3cf7a65a691c3402f999da","quote":"Art. 156.Werkverbod op rustdagen"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-2f3cf7a65a691c3402f999da","quote":"Met een sanctie van niveau 2 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-2f3cf7a65a691c3402f999da","quote":"koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-2f3cf7a65a691c3402f999da","quote":"een werknemer heeft laten werken op een rustdag, behalve in de wettelijke toegestane gevallen;"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-2f3cf7a65a691c3402f999da","quote":"geen inhaalrustdag binnen de voorgeschreven termijn heeft toegekend aan de arbeider die op een rustdag"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-2f3cf7a65a691c3402f999da","quote":"(1)<W 2016-02-29/09, art. 61, 017; Inwerkingtreding : 01-05-2016>"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-ff956e1f5040ea3564f20762","quote":"De sanctie van niveau 2 bestaat uit een van de volgende straffen:"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-ff956e1f5040ea3564f20762","quote":"1° een strafrechtelijke geldboete van 400 tot 4000 euro;"},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-ff956e1f5040ea3564f20762","quote":"5° een administratieve geldboete van 200 tot 2000 euro."},{"id":"e10","sourceId":"royal-decree-213-1983","passageId":"p-a6b99715eb9397849c7d7684","quote":"Het is verboden de bij artikel 1 bedoelde werklieden gedurende de bij artikel 2, tweede lid, vastgestelde dagen tewerk te stellen."},{"id":"e11","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"<W 2026-03-16/16, art. 21, 073; Inwerkingtreding : 01-09-2026>"},{"id":"e12","sourceId":"social-penal-code-2010","passageId":"p-cf172df9f62b1f56735e4528","quote":"Inwerkingtreding : 01-07-2011"},{"id":"e13","sourceId":"royal-decree-213-1983","passageId":"p-e6abca1e49b4b060d49b716c","quote":"Inwerkingtreding : 1 januari 1983"}],"actor":{"text":"An employer within the scope of royal decree no. 213 of 26 September 1983 (undertakings under the Joint Committee for construction), or its appointee or agent.","evidenceIds":["e2","e3"]},"action":{"text":"Is punished with a level 2 sanction if, in breach of royal decree no. 213, it has a worker work on a rest day except in the legally permitted cases, or does not grant a compensatory rest day within the prescribed period to a manual worker who worked on a rest day.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"The offence is defined by reference to royal decree no. 213: art. 3 of that decree prohibits employing the workers on the days fixed under its art. 2, second paragraph (the 1987-1992 dates), so whether the offence covers the rest days fixed for later years depends on the open question of the scope of art. 3 (see limitations).","evidenceIds":["e3","e4","e10"]}],"timing":[{"text":"A third point of the article was repealed from 1 May 2016 (Act of 29 February 2016, art. 61).","evidenceIds":["e6"]}],"quantities":[{"text":"Level 2 sanction: one of a criminal fine of EUR 400 to 4,000, probation, community service, a fine based on the gain, or an administrative fine of EUR 200 to 2,000 (art. 101).","evidenceIds":["e7","e8","e9"]}],"limitations":["Source: Justel consolidated Dutch text of the Social Penal Code of 6 June 2010, amendments published up to 1 June 2026 (social-penal-code-2010). Art. 156 and art. 101 (sanction levels) were read; the rules on multiplying fines per worker, the surcharges (opdeciemen) and the other parts of art. 101 were not checked, so the amounts are the base amounts as written.","Scope question: art. 156 speaks of 'een rustdag' without restriction, which presupposes a general ban, but it criminalises only a breach of royal decree no. 213, and arts. 3-4 of that decree refer literally to the days fixed under art. 2, second paragraph (1987-1992); the post-2000 entitlement was inserted by the Act of 12 August 2000 without amending arts. 3-4 (see lk-c9bcbdb4-8936-4522-8434-3b2cf0e07ba1). Penal provisions are read strictly. Whether the statutory construction rest days of later years are covered is therefore not settled by the texts and is for the company's advisor. The six rest days of the PC 124 working-time agreements have their own express ban in those agreements and are not covered by this article.","For Flie: supports an office-side warning (never a block) when a PC 124 manual worker is planned or checks in on a statutory construction rest day, worded as 'may be prohibited'; Flie does not decide whether the offence applies.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e11","e12","e13"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 101, Art. 156, Art. 3. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-39fb0d38-5c12-4477-b459-56f132054553

- inputSha256: `a665ac2a8760408bfd8f6d428300dbb3d4fd69a94a992e5a90bf15037e85305c`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-979223ca757177a52820d1d2 (context), social-penal-code-2010/p-257b04d0de4d21d197c9162a (cited), social-penal-code-2010/p-814574f54593a52254b3c360 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-39fb0d38-5c12-4477-b459-56f132054553","kind":"prohibition","title":"Social Penal Code, article 174/1: prohibiting work for other employers outside the schedule (level 2)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-257b04d0de4d21d197c9162a","quote":"Wordt bestraft met een sanctie van niveau 2, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-257b04d0de4d21d197c9162a","quote":"Europese Unie, aan zijn werknemer verbiedt om, behoudens de wettelijk voorziene gevallen, buiten zijn"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-257b04d0de4d21d197c9162a","quote":"werkrooster te werken voor één of meerdere andere werkgevers of hem om die reden onderwerpt aan een"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-257b04d0de4d21d197c9162a","quote":"De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.]1"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-257b04d0de4d21d197c9162a","quote":"(1)<Ingevoegd bij W 2022-10-07/09, art. 39, 056; Inwerkingtreding : 10-11-2022>"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-257b04d0de4d21d197c9162a","quote":"<Ingevoegd bij W 2022-10-07/09, art. 41, 056; Inwerkingtreding : 10-11-2022>"}],"actor":{"text":"The employer, its appointee or agent.","evidenceIds":["e1"]},"action":{"text":"Is punished with a level 2 sanction for forbidding a worker, except in cases provided by law, to work for one or more other employers outside the work schedule, or subjecting the worker to unfavourable treatment for that reason.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Inserted by the Act of 7 October 2022, in force 10 November 2022.","evidenceIds":["e5"]}],"quantities":[{"text":"The fine is multiplied by the number of workers concerned.","evidenceIds":["e4"]}],"limitations":["Research package rq-2c6827f28e5e656fd4c1c2e4a220cdd0 (p-257b04d0de4d21d197c9162a).","Statutory dates come from the Justel amendment footnotes as extracted; they were not checked against the Belgian Official Gazette.","Flie relevance (product inference, not stated in article 174/1): Flie should offer no means to forbid a worker to work for other employers outside the schedule or to treat a worker unfavourably for doing so. The article does not regulate whether an employer asks about or records other employment; that is a separate data-minimisation choice.","Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.","LR5 improvement 2026-12-11: the Flie relevance note no longer says Flie should not ask about or record other employment, which article 174/1 does not state; the article penalises forbidding such work, except in cases provided by law, and unfavourable treatment for it. The cases provided by law are set in texts not read here and remain unknown.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-10","evidenceIds":["e6"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 174/1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-821f32b2-3562-4429-b7e9-448d63b90c84

- inputSha256: `265318996f3de16b4b7f42a4fb53df1d895b8a589b86121203da851f1daae184`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-1d011a9824134d693136fb56 (context), social-penal-code-2010/p-66cb644169763ff6b3575d7a (cited), social-penal-code-2010/p-1cac397b365a49aade154be8 (context), social-penal-code-2010/p-cf172df9f62b1f56735e4528 (cited), social-penal-code-2010/p-720647969289972a6c2edd04 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-821f32b2-3562-4429-b7e9-448d63b90c84","kind":"obligation","title":"Social Penal Code, article 40, 1°: social inspectors may order that documents required to be posted under the legislation they supervise are actually posted and stay posted","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-66cb644169763ff6b3575d7a","quote":"De sociaal inspecteurs mogen :"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-66cb644169763ff6b3575d7a","quote":"1° bevelen dat de documenten die moeten worden aangeplakt ingevolge de wetgevingen waarop zij toezicht"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-66cb644169763ff6b3575d7a","quote":"uitoefenen, daadwerkelijk aangeplakt worden en blijven, binnen een termijn die zij bepalen of zonder uitstel;"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-cf172df9f62b1f56735e4528","quote":"Inwerkingtreding : 01-07-2011"}],"actor":{"text":"Social inspectors.","evidenceIds":["e1"]},"action":{"text":"May order that the documents which must be posted under the legislation they supervise are actually posted and remain posted.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Within a term the social inspectors set, or without delay.","evidenceIds":["e3"]}],"limitations":["Split from lk-a85f8103-e75d-4a7c-beca-cfdf1c3719eb (LR5 improvement 2026-12-10, review package lp-aaa04c225a7c6a2d3141bcd3). The original record stated the 1° posting order as the action and filed the separate 2° power, addressed to social security institutions, as its condition; it stays as history and its earlier review binds only that original. This record states art. 40, 1° only.","Research package rq-a87ad2671d202bd1ea743e7d12625dd6 (p-66cb644169763ff6b3575d7a).","Article 40 grants social inspectors a power ('De sociaal inspecteurs mogen'), not a duty to act. The schema has no 'power' kind; 'obligation' is kept as the closest fit, as for the other inspector powers of the Code, and must not be read as a duty of the inspectors to give an order.","The order concerns documents another law requires to be posted; art. 40, 1° does not itself say which documents must be posted, for whom or where. Non-compliance with an order given under art. 40, 1° is sanctioned by art. 210, § 2 of the Code (passage p-1b43e771fcb0daa52f02e4f5), which is not stated or quoted here.","Flie relevance: the posting order can concern documents an employer must display on its premises or sites; Flie does not decide which documents must be posted.","Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.","Research proposition only, not validated: not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a85f8103-e75d-4a7c-beca-cfdf1c3719eb","evidenceIds":["e1","e2","e3"],"note":"Atomic successor: art. 40, 1° only (the order to post required documents)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-07-01","evidenceIds":["e4"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 40."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-902015b6-faaa-461f-b8fd-f20bcf61e44e

- inputSha256: `060d07c5d394dc4c79d08a7eaeacbcbdd9e634e3f5df92bba93315669b0e86d1`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-1d011a9824134d693136fb56 (context), social-penal-code-2010/p-66cb644169763ff6b3575d7a (cited), social-penal-code-2010/p-1cac397b365a49aade154be8 (context), social-penal-code-2010/p-cf172df9f62b1f56735e4528 (cited), social-penal-code-2010/p-720647969289972a6c2edd04 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-902015b6-faaa-461f-b8fd-f20bcf61e44e","kind":"obligation","title":"Social Penal Code, article 40, 2°: social inspectors may instruct social security institutions to communicate personal social data to the persons concerned or to correct, erase or stop using incorrect or superfluous social data","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-66cb644169763ff6b3575d7a","quote":"De sociaal inspecteurs mogen :"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-66cb644169763ff6b3575d7a","quote":"2° indien ze zulks nodig achten in het belang van de rechthebbenden van de sociale zekerheid of van hen die er"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-66cb644169763ff6b3575d7a","quote":"aanspraak op maken, opdracht geven aan de instellingen van sociale zekerheid om aan voormelde personen,"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-66cb644169763ff6b3575d7a","quote":"binnen de termijn die ze vaststellen, de sociale gegevens van persoonlijke aard mee te delen die op hen"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-66cb644169763ff6b3575d7a","quote":"betrekking hebben of om, eveneens binnen de termijn die ze vaststellen, de onjuiste, onvolledige, onnauwkeurige"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-66cb644169763ff6b3575d7a","quote":"of overbodige sociale gegevens die ze bewaren, te verbeteren, uit te wissen of niet te gebruiken."},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-cf172df9f62b1f56735e4528","quote":"Inwerkingtreding : 01-07-2011"}],"actor":{"text":"Social inspectors.","evidenceIds":["e1"]},"action":{"text":"May instruct the social security institutions to communicate to persons entitled to social security, or claiming it, the personal social data concerning them, or to correct, erase or not use the incorrect, incomplete, inaccurate or superfluous social data those institutions keep. The instruction is addressed to the social security institutions, not to the employer.","evidenceIds":["e1","e3","e4","e5","e6"]},"conditions":[{"text":"Where the social inspectors consider it necessary in the interest of the persons entitled to social security or of those claiming it.","evidenceIds":["e2","e3"]}],"timing":[{"text":"Within the term the social inspectors set, both for communicating the data and for correcting, erasing or not using it.","evidenceIds":["e4","e5"]}],"limitations":["Split from lk-a85f8103-e75d-4a7c-beca-cfdf1c3719eb (LR5 improvement 2026-12-10, review package lp-aaa04c225a7c6a2d3141bcd3). The original record filed this 2° power as a condition of the 1° posting order, a condition the text does not set; it stays as history and its earlier review binds only that original. This record states art. 40, 2° only.","Research package rq-a87ad2671d202bd1ea743e7d12625dd6 (p-66cb644169763ff6b3575d7a).","Article 40 grants social inspectors a power ('De sociaal inspecteurs mogen'), not a duty to act. The schema has no 'power' kind; 'obligation' is kept as the closest fit, as for the other inspector powers of the Code, and must not be read as a duty of the inspectors to give an order.","The Code sanctions social security institutions, their appointees or agents that intentionally do not carry out an instruction given under art. 40, 2° (art. 215, § 3, 2°, passage p-7819339e720fba8fc6d5d724), which is not stated or quoted here. 'Social security institutions' and 'social data of a personal nature' are not defined in this record.","Flie relevance: the instruction is addressed to social security institutions, so it gives no basis for a Flie feature on correcting or blocking stored data and imposes nothing on the employer.","Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.","Research proposition only, not validated: not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a85f8103-e75d-4a7c-beca-cfdf1c3719eb","evidenceIds":["e1","e2","e3","e4","e5","e6"],"note":"Atomic successor: art. 40, 2° only (the instruction to social security institutions on personal social data)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-07-01","evidenceIds":["e7"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 40."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-816f1422-2226-4581-b106-cc291c5ab98b

- inputSha256: `a139c72951bc53a94324bf3d143d805e1de2b308033fa7a242c4213b0e9eab24`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-95ae83724ad7d7243f275b1f (context), social-security-act-1969/p-b0d297c1dd06f51a184825ca (cited), social-security-act-1969/p-a8b14b157371f09d0516f504 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-816f1422-2226-4581-b106-cc291c5ab98b","kind":"financial","title":"Missing Dimona: RSZ charges a solidarity contribution of three times basic contributions on the minimum income, at least EUR 2,500 (art. 22quater)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-b0d297c1dd06f51a184825ca","quote":"vaststelt dat een werkgever de onmiddellijke aangifte van tewerkstelling bedoeld bij het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling"},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-b0d297c1dd06f51a184825ca","quote":"het bedrag van een solidariteitsbijdrage berekend op een forfaitaire basis gelijk aan het drievoud van de basisbijdragen op het gemiddeld minimum maandinkomen"},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-b0d297c1dd06f51a184825ca","quote":"Het aldus berekend bedrag mag niet kleiner zijn dan 2 500 euro. Dit bedrag is gekoppeld aan het gezondheidsindexcijfer van de maand september 2008 (111,15)."},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-b0d297c1dd06f51a184825ca","quote":"de elementen overleggen die het mogelijk maken de door de werknemer werkelijk uitgevoerde prestaties vast te stellen. Het bedrag van de solidariteitsbijdrage wordt dan verhoudingsgewijs verminderd."},{"id":"e5","sourceId":"social-security-act-1969","passageId":"p-b0d297c1dd06f51a184825ca","quote":"Het bedrag van de solidariteitsbijdrage wordt verminderd met de bijdragen verschuldigd voor de daadwerkelijk aangegeven prestaties van de betrokken werknemer."},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-b0d297c1dd06f51a184825ca","quote":"Dit bedrag moet worden aangerekend op het kwartaal tijdens hetwelk de prestaties van de werknemer werden vastgesteld."},{"id":"e7","sourceId":"social-security-act-1969","passageId":"p-b0d297c1dd06f51a184825ca","quote":"<W 2009-12-23/04, art. 63, 039; Inwerkingtreding : 01-01-2010>"}],"actor":{"text":"An employer found by a social controller, inspector or judicial police officer not to have made the immediate employment declaration (Dimona) for a worker.","evidenceIds":["e1"]},"action":{"text":"RSZ sets ex officio, as a correction, a solidarity contribution on a flat basis of three times the basic contributions on the average minimum monthly income (CAO no. 43).","evidenceIds":["e2"]},"conditions":[{"text":"If the employer invokes material impossibility of full-time work, it must produce elements establishing the work actually performed; the contribution is then reduced proportionally.","evidenceIds":["e4"]}],"exceptions":[{"text":"The contribution is reduced by the contributions due for the work actually declared for that worker.","evidenceIds":["e5"]}],"timing":[{"text":"Charged to the quarter in which the worker's work was established.","evidenceIds":["e6"]}],"quantities":[{"text":"At least EUR 2,500, linked to the health index of September 2008 (111.15).","evidenceIds":["e3"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","The current indexed amount and the CAO no. 43 minimum income were not verified.","Relevant to Flie's onboarding warnings about missing Dimona; Flie does not file Dimona."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-01-01","evidenceIds":["e7"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 22quater. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-c4ab9a63-bd18-429e-872e-edd801514b85

- inputSha256: `81386b28857604690a824687a435203ef6f55b36c2454879865910d41db413b9`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-6b2cc2930a5bc682b64a5828 (context), social-security-act-1969/p-81c700faff01c9b309822f48 (cited), social-security-act-1969/p-b93fb53b5a53c168e799bf4d (cited), social-security-act-1969/p-8c9f78a1be2ed37592eeb856 (cited), social-security-act-1969-fr/p-bf14d67d8b7ed3f1028b4608 (context), social-security-act-1969-fr/p-996bf4ebdcc372e5be6e62b7 (cited), social-security-act-1969-fr/p-92618feb80904d44f7981383 (context), social-security-act-1969/p-be8ae4754fdba27d0e122e9f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c4ab9a63-bd18-429e-872e-edd801514b85","kind":"obligation","title":"Art. 30ter: 35% withholding, EUR 7,143 debt certificate and surcharge for designated activities","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-81c700faff01c9b309822f48","quote":"een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst"},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-81c700faff01c9b309822f48","quote":"De in deze paragraaf bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling."},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-81c700faff01c9b309822f48","quote":"en wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7 143,00 euro"},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-81c700faff01c9b309822f48","quote":"zijn de inhoudingen, bedoeld in deze paragraaf, niet van toepassing op de aan hem verschuldigde betaling."},{"id":"e5","sourceId":"social-security-act-1969","passageId":"p-b93fb53b5a53c168e799bf4d","quote":"is bovenop de betaling van het te storten bedrag, aan de voornoemde Rijksdienst een bijslag verschuldigd gelijk aan het te betalen bedrag."},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-b93fb53b5a53c168e799bf4d","quote":"mogen de gevorderde bedragen in het kader van deze hoofdelijke aansprakelijkheid en de bijslagen niet hoger zijn dan het bedrag van de schuld van de medecontractant"},{"id":"e7","sourceId":"social-security-act-1969","passageId":"p-b93fb53b5a53c168e799bf4d","quote":"De Rijksdienst voor Sociale Zekerheid kan in functie van de elementen van het dossier een vermindering tot 20 procent van het oorspronkelijke bedrag van de bijslag verlenen."},{"id":"e8","sourceId":"social-security-act-1969-fr","passageId":"p-996bf4ebdcc372e5be6e62b7","quote":"20 pourcent du montant originel de la majorations"},{"id":"e9","sourceId":"social-security-act-1969","passageId":"p-b93fb53b5a53c168e799bf4d","quote":"Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in"},{"id":"e10","sourceId":"social-security-act-1969","passageId":"p-b93fb53b5a53c168e799bf4d","quote":"vermelde activiteiten uitsluitend voor priv"},{"id":"e11","sourceId":"social-security-act-1969","passageId":"p-81c700faff01c9b309822f48","quote":"Wanneer de opdrachtgever of de aannemer vaststelt, met behulp van de in artikel 12 van deze wet bedoelde databanken, dat hij inhoudingen moet verrichten op de door zijn medecontractant voorgelegde facturen"},{"id":"e12","sourceId":"social-security-act-1969","passageId":"p-81c700faff01c9b309822f48","quote":"Indien zijn medecontractant bevestigt dat de schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het bedoelde attest niet binnen de maand na de aanvraag overlegt, houdt de opdrachtgever of de aannemer 35 pct. van het factuurbedrag in en stort het aan de voormelde Rijksdienst."},{"id":"e13","sourceId":"social-security-act-1969","passageId":"p-b93fb53b5a53c168e799bf4d","quote":"kan zijn verweermiddelen indienen binnen dertig dagen na de kennisgeving van de beslissing."},{"id":"e14","sourceId":"social-security-act-1969","passageId":"p-b93fb53b5a53c168e799bf4d","quote":"De Rijksdienst voor Sociale Zekerheid kan gehele vrijstelling van de bijslag verlenen ingeval van overmacht of wanneer de opdrachtgever en de aannemer of de aannemer en de onderaannemer geen sociale schulden hebben op het ogenblik van de toepassing van de bijslag."},{"id":"e15","sourceId":"social-security-act-1969","passageId":"p-b93fb53b5a53c168e799bf4d","quote":"Het beroep tegen de beslissing van de Rijksdienst voor Sociale Zekerheid dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing."},{"id":"e16","sourceId":"social-security-act-1969","passageId":"p-8c9f78a1be2ed37592eeb856","quote":"<W 2022-02-28/04, art. 21, 081; Inwerkingtreding : 12-11-2020>"}],"actor":{"text":"A principal or contractor paying for art. 30ter activities a party that has social debts at the moment of payment, except a natural-person principal that has the activities carried out exclusively for private purposes (§ 10).","evidenceIds":["e1","e9","e10"]},"action":{"text":"Withholds 35% of the amount owed excluding VAT at each payment and pays it to RSZ, limited to the debts. Where it finds through the databases of art. 12 that it must withhold on the invoices its co-contractor presents and the invoice is EUR 7,143 or more, it invites the co-contractor to provide a debt certificate; if the co-contractor confirms that its debts exceed the withholdings to be made, or does not produce the certificate within the month after the request, it withholds 35% of the invoice amount and pays it to RSZ (§ 4, sixth paragraph).","evidenceIds":["e1","e2","e3","e11","e12"]},"conditions":[{"text":"Failure to pay over the withholding incurs a surcharge equal to the amount; RSZ may, on the elements of the file, grant 'een vermindering tot 20 procent van het oorspronkelijke bedrag van de bijslag', wording that can be read as a reduction down to 20% of the original surcharge or as a reduction of at most 20% of it; where joint liability is applied, the sums claimed and surcharges may not exceed the co-contractor's debt. The French text reads 'une réduction jusqu'à 20 pourcent du montant originel de la majorations appliquée'.","evidenceIds":["e5","e6","e7","e8"]},{"text":"Against a surcharge decision the principal or contractor may submit its defence within thirty days of notification of the decision; RSZ may grant full exemption from the surcharge in case of force majeure or where the principal and contractor, or contractor and subcontractor, have no social debts when the surcharge is applied; an appeal against an RSZ decision must be lodged, on pain of forfeiture, within three months of notification of the decision (§ 5).","evidenceIds":["e13","e14","e15"]}],"exceptions":[{"text":"No withholding on payments to a non-established employer without Belgian social debts whose workers all hold a valid posting certificate.","evidenceIds":["e4"]},{"text":"Art. 30ter does not apply to a natural-person principal that has the activities referred to in § 1 carried out exclusively for private purposes (§ 10; the archived text reads 'uitsluitend voor priv[é]doeleinden', the quotes stop at the damaged characters).","evidenceIds":["e9","e10"]}],"quantities":[{"text":"35%; EUR 7,143.00 invoice threshold; 35% of the invoice amount where the co-contractor confirms higher debts or produces no certificate within a month; surcharge 100%, with a possible reduction 'tot 20 procent' of the original amount (reading not settled by the text, see the condition); defence within 30 days; appeal within 3 months.","evidenceIds":["e1","e3","e5","e7","e12","e13","e15"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","Art. 30ter applies only to activities designated by royal decree (the royal decree of 27 December 2007 is archived as royal-decree-2007-12-27 and was read on 9 December 2026, see the follow-up below; later decrees were not read); whether any Flie company's activity falls under it was not assessed.","The implementing royal decrees (amounts, time limits, modalities, lists of debts) are not part of this source and were not verified here.","Second-reader check 2026-12-08: the action said the payer 'may obtain' a debt certificate; art. 30ter, § 4, sixth paragraph says it invites ('nodigt ... uit') the co-contractor to provide one, as in art. 30bis, § 4, so the wording was corrected.","Follow-up 2026-12-09: the royal decree of 27 December 2007 is archived as `royal-decree-2007-12-27` (consolidated) and was read now. In its current text the activities designated for art. 30ter are those of the security and/or surveillance services sector as described for joint committee 317 (art. 1) and, in the meat sector, listed stages of cutting, meat preparation and slaughter in establishments that need an approval of the food safety agency (arts. 2 and 3); arts. 4 to 18 were repealed in 2012. Construction is not among them: construction works fall under art. 30bis. Art. 23 requires the withheld sums to be paid to RSZ at the same time as the payment to the contractor, with the listed references, and makes the certificate of arts. 30bis, § 4, and 30ter, § 4, sixth paragraph, valid for twenty days. Consistent with the claims; claims unchanged.","Follow-up 2026-12-10: the French text of art. 30ter, § 5 (`social-security-act-1969-fr`, Justel, LEGISLATION) was read now: 'une réduction jusqu'à 20 pourcent du montant originel de la majorations appliquée' (sic, plural), with full exemption for force majeure or absence of social debts. It uses the same construction as the Dutch 'vermindering tot 20 procent' [Fable review 2026-12-10: this follow-up read both as a reduction down to 20% of the original surcharge; neither text settles that, see the last limitation]. The saved French page replaces accented characters, so the quote stops before them. Claims unchanged apart from the added French evidence.","Fable review 2026-12-10: the claims said the surcharge is 'reducible to 20%'. The Dutch 'een vermindering tot 20 procent van het oorspronkelijke bedrag' and the French 'une réduction jusqu'à 20 pourcent du montant originel' can each be read as a reduction down to 20% of the original surcharge or as a reduction of at most 20% of it, and no saved text (law, decree or RSZ instruction) says which; the condition and the quantity now quote the wording and give both readings. Art. 30bis, § 5 has the same wording (conflict 38 of Q-e694eb3e reads it as a reduction to 20%). Flie computes no surcharge.","LR5 improvement 2026-12-11 (package lp-f2e7c1a808facfc72a21b190, reviews run-lr5-opus-n74-a and -b): added from the archived Dutch art. 30ter the § 10 exclusion of a natural-person principal acting exclusively for private purposes (exception and narrowed actor), the database trigger and the one-month certificate consequence of § 4, sixth paragraph (35% of the invoice amount), and the 30-day defence, full exemption and 3-month appeal of § 5. The surcharge reduction wording and its two readings (conflict 38 of Q-e694eb3e) are unchanged; Flie sets no default from guidance.","LR5 improvement 2026-12-11: a construction company is itself a principal under art. 30ter when it orders, for a price, activities designated under § 1, 1° (§ 1, 2°: 'eenieder die opdracht geeft om tegen een prijs activiteiten uit te voeren of te doen uitvoeren', passage p-6b2cc2930a5bc682b64a5828), for example site guarding by a firm whose services fall within the security and/or surveillance services described for joint committee 317 (royal decree of 27 December 2007, art. 1, passage p-e66fe06fdaeab2b70c6c0a6d and its continuation). Its own construction works fall under art. 30bis. Whether a given guarding contract falls within that description was not assessed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-11-12","evidenceIds":["e16"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 30ter. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-f0e8b51a-2ffe-42a1-a785-579d82ffe94a

- inputSha256: `3463aca6ae6e7210a4ae743ffa27cfe6c0956cb326a4dc686711d7711655c38f`
- dependencyDigests: `{}`
- passages: temporary-work-act-1987/p-ba96bb98f8443433652f15a9 (context), temporary-work-act-1987/p-0ba87e970b395ec11e450e76 (cited), temporary-work-act-1987/p-323d5df780bff8dff53baf94 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f0e8b51a-2ffe-42a1-a785-579d82ffe94a","kind":"obligation","title":"Temporary Work Act art. 10bis: during the assignment the agency worker has access to the user's facilities and services (canteen, childcare, transport) on the same terms as permanent staff","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"temporary-work-act-1987","passageId":"p-0ba87e970b395ec11e450e76","quote":"Gedurende de periode waarin de uitzendkracht bij de gebruiker werkt, heeft hij, onder dezelfde voorwaarden als de vaste werknemers van die gebruiker"},{"id":"e2","sourceId":"temporary-work-act-1987","passageId":"p-0ba87e970b395ec11e450e76","quote":"recht op toegang tot de bedrijfsvoorzieningen of diensten die in de onderneming van de gebruiker aanwezig zijn, zoals kantines, kinderopvang- en vervoerfaciliteiten"},{"id":"e3","sourceId":"temporary-work-act-1987","passageId":"p-0ba87e970b395ec11e450e76","quote":"tenzij het verschil in behandeling om objectieve redenen gerechtvaardigd is."},{"id":"e4","sourceId":"temporary-work-act-1987","passageId":"p-0ba87e970b395ec11e450e76","quote":"(1)<Ingevoegd bij W 2012-07-09/04, art. 3, 016; Inwerkingtreding : 05-08-2012>"},{"id":"e5","sourceId":"temporary-work-act-1987","passageId":"p-0ba87e970b395ec11e450e76","quote":"<Ingevoegd bij W 2012-07-09/04, art. 3, 016; Inwerkingtreding : 05-08-2012>"}],"actor":{"text":"User company where an agency worker works.","evidenceIds":["e1"]},"action":{"text":"Gives the agency worker access to the collective facilities or services in its undertaking, such as canteens, childcare and transport facilities, on the same conditions as its permanent workers.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"A difference in treatment justified on objective grounds.","evidenceIds":["e3"]}],"timing":[{"text":"In force from 5 August 2012.","evidenceIds":["e4"]}],"limitations":["Research package rq-01ebf463cc33d7775baa532330acd88d (p-0ba87e970b395ec11e450e76).","Consolidated Dutch text of the Act of 24 July 1987 on temporary work, temporary agency work and making workers available to users (Justel, text updated to 1 June 2026) as archived; implementing royal decrees, further National Labour Council and Joint Committee 322 collective agreements the Act refers to, and case law were not read unless stated below. Legislation. The archived extraction replaces characters such as §, ° and accented letters with U+FFFD; quotes keep the text exactly as extracted.","9 December 2026, archived texts: the Joint Committee 322 agreement of 10 December 2001 on agency work in the construction sector (60752/CO/322, source pc322-construction-agency-work-cao-2001-12-10) is archived as a scan without a text layer; it has no machine-readable passages, so it cannot be quoted as evidence and was read by eye. As read, it applies to agencies recognised to operate within Joint Committee 124 and their agency workers, obliges the agency to register with the construction Fund for Existence Security, to file a quarterly declaration there for weather and loyalty stamps and for the contributions to that Fund and to the vocational training fund, and to make a yearly activity report for the construction joint committee; it runs from 1 January 2002 for an indefinite period. It sets no wage. It says nothing on access to the user's facilities or on mobility allowances. For a construction user, company transport to sites may be such a facility; whether PC 124 mobility rules extend to agency workers was not analysed.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-08-05","evidenceIds":["e5"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 10bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-ea436308-d21d-412c-b7c0-ca986c576a60

- inputSha256: `f8b64b096a157080aa116c5ba3b4e1919ea912a08569e912cfb92bbc2868333a`
- dependencyDigests: `{}`
- passages: temporary-work-act-1987/p-62420e9099e0ecae7918c12e (context), temporary-work-act-1987/p-ffc08a41b12d86683d6c14e1 (cited), temporary-work-act-1987/p-ec9736e0e062a0560d9ca04b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ea436308-d21d-412c-b7c0-ca986c576a60","kind":"obligation","title":"Temporary Work Act art. 17: the agency-user contract must be in writing within seven working days of the start with minimum content; the agency worker receives the details within two working days","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"temporary-work-act-1987","passageId":"p-ffc08a41b12d86683d6c14e1","quote":"De overeenkomst gesloten tussen het uitzendbureau en de gebruiker wordt schriftelijk vastgesteld binnen zeven werkdagen te rekenen vanaf het tijdstip waarop de tewerkstelling van de uitzendkracht een aanvang neemt"},{"id":"e2","sourceId":"temporary-work-act-1987","passageId":"p-ffc08a41b12d86683d6c14e1","quote":"de reden van de tewerkstelling van de uitzendkracht;"},{"id":"e3","sourceId":"temporary-work-act-1987","passageId":"p-ffc08a41b12d86683d6c14e1","quote":"de plaats en de duur van de tewerkstelling;"},{"id":"e4","sourceId":"temporary-work-act-1987","passageId":"p-ffc08a41b12d86683d6c14e1","quote":"de arbeidstijdregeling in de onderneming van de gebruiker;"},{"id":"e5","sourceId":"temporary-work-act-1987","passageId":"p-ffc08a41b12d86683d6c14e1","quote":"het loon van de vaste werknemer met dezelfde kwalificatie in de onderneming van de gebruiker;"},{"id":"e6","sourceId":"temporary-work-act-1987","passageId":"p-ffc08a41b12d86683d6c14e1","quote":"de specifieke kenmerken van de in te nemen arbeidsplaats."},{"id":"e7","sourceId":"temporary-work-act-1987","passageId":"p-ffc08a41b12d86683d6c14e1","quote":"De uitzendkracht moet ten laatste binnen twee werkdagen te rekenen vanaf het tijdstip waarop zijn tewerkstelling een aanvang nam een geschreven mededeling ontvangen"},{"id":"e8","sourceId":"temporary-work-act-1987","passageId":"p-ffc08a41b12d86683d6c14e1","quote":"In het onder het tweede lid bedoelde geval geniet de uitzendkracht de gunstigste bepalingen."},{"id":"e9","sourceId":"temporary-work-act-1987","passageId":"p-ffc08a41b12d86683d6c14e1","quote":"het inschrijvingsnummer van het uitzendbureau bij de Rijksdienst voor Sociale Zekerheid;"},{"id":"e10","sourceId":"temporary-work-act-1987","passageId":"p-ffc08a41b12d86683d6c14e1","quote":"dan moet de uitzendkracht uiterlijk binnen zeven werkdagen te rekenen vanaf het tijdstip waarop zijn tewerkstelling een aanvang nam, een afschrift ontvangen van dat deel van de overeenkomst"},{"id":"e11","sourceId":"temporary-work-act-1987","passageId":"p-ffc08a41b12d86683d6c14e1","quote":"<W 1994-03-30/31, art. 76, 004; Inwerkingtreding : 01-05-1994>"}],"actor":{"text":"Temporary work agency and user company.","evidenceIds":["e1"]},"action":{"text":"Record their contract in writing with the minimum content of § 1, including the agency's NSSO registration number, the reason, place and duration of employment, the user's working-time schedule, the wage of a comparable permanent worker in the user's undertaking and the specific characteristics of the workstation (the list also covers the recognition number, the user's joint committee, the qualification and the payment method).","evidenceIds":["e1","e9","e2","e3","e4","e5","e6"]},"conditions":[{"text":"If the agency-user contract differs from the details given to the agency worker, the worker receives a copy of that part of the contract within seven working days of the start of the assignment and benefits from the most favourable terms.","evidenceIds":["e10","e8"]}],"timing":[{"text":"Agency-user contract within seven working days of the start of the assignment; written information to the agency worker within two working days.","evidenceIds":["e1","e7"]}],"limitations":["Research package rq-01ebf463cc33d7775baa532330acd88d (p-ffc08a41b12d86683d6c14e1).","Consolidated Dutch text of the Act of 24 July 1987 on temporary work, temporary agency work and making workers available to users (Justel, text updated to 1 June 2026) as archived; implementing royal decrees, the National Labour Council and Joint Committee 322 collective agreements the Act refers to, and case law were not read. Legislation. The archived extraction replaces characters such as §, ° and accented letters with U+FFFD; quotes keep the text exactly as extracted.","For Flie, the user's site address, schedule and workstation risks could be exported to support this contract; Flie does not create it.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1994-05-01","evidenceIds":["e11"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 17. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-133d59f1-62ad-4916-9fea-162b34de40c2

- inputSha256: `267ea2ab2900bca915b70ebb94233a875532af4edb58659a251963a0abb54dfa`
- dependencyDigests: `{}`
- passages: wage-protection-act-1965/p-e34ea3dbf9bf6a18984deb67 (context), wage-protection-act-1965/p-0825a276545db2d160f51212 (cited), wage-protection-act-1965/p-884bfd70ec0612316e6a6395 (cited), wage-protection-act-1965/p-433d4c863fb9dd2bd1537b1d (context), joint-liability-construction-royal-decree-2013-08-17/p-434a30c22d22821c1eb07926 (context), joint-liability-construction-royal-decree-2013-08-17/p-120f6559aab1deded16c9559 (cited), joint-liability-construction-royal-decree-2013-08-17/p-d9f7cc291904d3bd1a2dce65 (context), joint-liability-construction-royal-decree-2013-08-17/p-da27e6aa3bdbf33fe16372f8 (context), joint-liability-construction-royal-decree-2013-08-17/p-2fc8f4ce92b65fa1747b88b6 (cited), joint-liability-construction-royal-decree-2013-08-17/p-8aa2b635b43ec2060672ff7c (context), wage-protection-act-1965/p-477ee77ee1ebe7f5952ea077 (context), wage-protection-act-1965/p-08cfdeda32c2e168b23f75e1 (cited), wage-protection-act-1965/p-d547d9837a930b09b7cb8436 (context), joint-liability-construction-royal-decree-2013-08-17/p-00f67f60fe9ea0b1d7dcd3a6 (context), joint-liability-construction-royal-decree-2013-08-17/p-5b4d24ed97a4e2b2c0e96332 (cited), joint-liability-construction-royal-decree-2013-08-17/p-515dc08a8c6c9ccecd28a31a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-133d59f1-62ad-4916-9fea-162b34de40c2","kind":"obligation","title":"Wage Protection Act art. 35/4: an employer named in an inspection notice of serious late wage payment posts a copy at every place where it employs workers; notified principals post it on their worksite","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"wage-protection-act-1965","passageId":"p-0825a276545db2d160f51212","quote":"De betrokken werkgever stelt alle betrokken werknemers in kennis van de door de inspectie conform artikel 49/1 van het Sociaal Strafwetboek verrichte kennisgeving"},{"id":"e2","sourceId":"wage-protection-act-1965","passageId":"p-0825a276545db2d160f51212","quote":"door op iedere plaats waar hij werknemers tewerkstelt een afschrift van deze kennisgeving aan te plakken."},{"id":"e3","sourceId":"wage-protection-act-1965","passageId":"p-0825a276545db2d160f51212","quote":"dienen een afschrift van de ontvangen kennisgeving aan te plakken op de plaats van de uitvoering van de activiteiten"},{"id":"e4","sourceId":"wage-protection-act-1965","passageId":"p-0825a276545db2d160f51212","quote":"(1)<Ingevoegd bij W 2012-03-29/08, art. 70, 022; Inwerkingtreding : 16-04-2012>"},{"id":"e5","sourceId":"wage-protection-act-1965","passageId":"p-884bfd70ec0612316e6a6395","quote":"is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in artikel 35/1 vermelde activiteiten uitsluitend voor priv"},{"id":"e6","sourceId":"joint-liability-construction-royal-decree-2013-08-17","passageId":"p-120f6559aab1deded16c9559","quote":"zijn de werken of diensten die zijn vermeld in het koninklijk besluit dat de bevoegdheid regelt van het Paritair Comit"},{"id":"e7","sourceId":"joint-liability-construction-royal-decree-2013-08-17","passageId":"p-2fc8f4ce92b65fa1747b88b6","quote":"Dit besluit treedt in werking op 1 september 2013."},{"id":"e8","sourceId":"wage-protection-act-1965","passageId":"p-08cfdeda32c2e168b23f75e1","quote":"wordt de hoofdelijke aansprakelijkheid van de rechtstreekse contractant in geval van activiteiten in de bouwsector bedoeld in artikel 35/6/3 uitsluitend geregeld door deze afdeling."},{"id":"e9","sourceId":"wage-protection-act-1965","passageId":"p-08cfdeda32c2e168b23f75e1","quote":"<Ingevoegd bij W 2016-12-11/03, art. 14, 027; Inwerkingtreding : 30-12-2016>"},{"id":"e10","sourceId":"wage-protection-act-1965","passageId":"p-0825a276545db2d160f51212","quote":"<Ingevoegd bij W 2012-03-29/08, art. 70, 022; Inwerkingtreding : 16-04-2012>"},{"id":"e11","sourceId":"wage-protection-act-1965","passageId":"p-884bfd70ec0612316e6a6395","quote":"<W 2013-02-11/13, art. 19, 023; Inwerkingtreding : 04-03-2013>"},{"id":"e12","sourceId":"joint-liability-construction-royal-decree-2013-08-17","passageId":"p-5b4d24ed97a4e2b2c0e96332","quote":"Inwerkingtreding : 1 september 2013"}],"actor":{"text":"The employer concerned by the inspection notice (art. 49/1 Social Criminal Code), and the principals and contractors who received it.","evidenceIds":["e1","e3"]},"action":{"text":"The employer informs all its workers concerned by posting a copy of the notice at every place where it employs workers; recipients post a copy at the place where they have the activities carried out.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Section 1 covers only activities the King designates under art. 35/1, § 1, 1°. For construction the royal decree of 17 August 2013, in force 1 September 2013, designates the works or services listed in the royal decree on the competence of the Joint Committee for Construction (PC 124), so an inspection notice under this section can concern a construction employer.","evidenceIds":["e6","e7"]},{"text":"Art. 35/6/2 takes only the joint liability of the direct contracting party in construction out of section 1 and into section 1/1; it does not mention the posting duty of art. 35/4.","evidenceIds":["e8"]}],"exceptions":[{"text":"Art. 35/5: the section does not apply to a principal who is a natural person and has the activities carried out solely for private purposes.","evidenceIds":["e5"]}],"timing":[{"text":"Inserted by the Act of 29 March 2012, in force 16 April 2012.","evidenceIds":["e4"]}],"limitations":["Research package rq-59e05b1e3dc5ec1312d0a7346129545a; passages cited: p-0825a276545db2d160f51212, p-884bfd70ec0612316e6a6395; p-884bfd70ec0612316e6a6395 (art. 35/5) is context.","Read together, the 2013 decree and art. 35/6/2 leave section 1, with the posting duty of art. 35/4, applicable in construction for the relations that section 1/1 does not govern (beyond the direct contracting party); section 1/1 has its own posting rule in art. 35/6/4 (see lk-11c370e7-2006-40c7-83fa-e2c76c81b333). This is a reading of the texts; no case law or official guidance on the overlap was checked.","For Flie: a site notice board feature could show such a notice, but posting on the physical site is the legal act; Flie must not claim it satisfies the posting duty.","Archived consolidated Justel text of the Act of 12 April 1965 on the protection of workers' wages (legislation; Justel text updated to 14 April 2026). The passages have no recorded versionId. Later amendments, implementing royal decrees, the authentic Belgian Official Gazette wording and current applicability were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-12-30","evidenceIds":["e9","e10","e11","e12"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 35/6/2, Art. 35/4, Art. 35/5, Art. 1, Art. 4. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-11c370e7-2006-40c7-83fa-e2c76c81b333

- inputSha256: `011c66445aab2ff63197fd842f1adde04db91fe9c94c3aa8ca841a2394eb47b2`
- dependencyDigests: `{}`
- passages: wage-protection-act-1965/p-433d4c863fb9dd2bd1537b1d (context), wage-protection-act-1965/p-477ee77ee1ebe7f5952ea077 (cited), wage-protection-act-1965/p-08cfdeda32c2e168b23f75e1 (cited), wage-protection-act-1965/p-d547d9837a930b09b7cb8436 (cited), wage-protection-act-1965/p-eca5808de5888934ed7d9daf (cited), wage-protection-act-1965/p-86e701ad5c57d198f3e831a4 (context), wage-protection-act-1965/p-76657260942f455ee2aa99c3 (context), wage-protection-act-1965/p-71ad8c03c400db214f5238df (cited), wage-protection-act-1965/p-e372d16a9321f75c2874ce2b (cited), wage-protection-act-1965/p-daf4d9b19afc56b01a79c150 (context), wage-protection-act-1965/p-3c7653b30a5a60bb8d515d90 (cited), wage-protection-act-1965/p-777fb6514578df9cc50e45a4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-11c370e7-2006-40c7-83fa-e2c76c81b333","kind":"obligation","title":"Wage Protection Act arts. 35/6/1 to 35/6/4: in construction (PC 124 and related works), a principal or contractor is jointly liable for the wages owed to its direct contractor's workers for the work done for it, unless a signed declaration exists; liability returns 14 working days after knowledge of non-payment; not for illegally staying third-country nationals (art. 35/8)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"wage-protection-act-1965","passageId":"p-477ee77ee1ebe7f5952ea077","quote":"activiteiten in de bouwsector : de werken of diensten vermeld :"},{"id":"e2","sourceId":"wage-protection-act-1965","passageId":"p-477ee77ee1ebe7f5952ea077","quote":"in het koninklijk besluit dat de bevoegdheid bepaalt van het Paritair Comit"},{"id":"e3","sourceId":"wage-protection-act-1965","passageId":"p-477ee77ee1ebe7f5952ea077","quote":"die tevens worden beschouwd als werken in onroerende staat in de zin van artikel 20,"},{"id":"e4","sourceId":"wage-protection-act-1965","passageId":"p-477ee77ee1ebe7f5952ea077","quote":"rechtstreekse contractant : de opdrachtgever, de aannemer en de intermediaire aannemer"},{"id":"e5","sourceId":"wage-protection-act-1965","passageId":"p-477ee77ee1ebe7f5952ea077","quote":"verschuldigd loon : het loon dat verschuldigd is aan de werknemer maar dat nog niet werd betaald"},{"id":"e6","sourceId":"wage-protection-act-1965","passageId":"p-d547d9837a930b09b7cb8436","quote":"De opdrachtgever die voor activiteiten in de bouwsector een beroep doet op een aannemer is hoofdelijk aansprakelijk voor de betaling van het loon dat verschuldigd is aan de werknemer die tewerkgesteld wordt door deze aannemer en dat overeenstemt met de arbeidsprestaties die deze werknemer heeft verricht voor die opdrachtgever."},{"id":"e7","sourceId":"wage-protection-act-1965","passageId":"p-d547d9837a930b09b7cb8436","quote":"indien hij in het bezit is van een schriftelijke verklaring, ondertekend door hem en door zijn aannemer, waarin :"},{"id":"e8","sourceId":"wage-protection-act-1965","passageId":"p-d547d9837a930b09b7cb8436","quote":"van de internetsite van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg waarin de inlichtingen betreffende het verschuldigd loon zijn opgenomen, en;"},{"id":"e9","sourceId":"wage-protection-act-1965","passageId":"p-d547d9837a930b09b7cb8436","quote":"de aannemer van genoemde opdrachtgever bevestigt dat hij het verschuldigd loon aan de werknemers van deze aannemer betaalt en zal betalen."},{"id":"e10","sourceId":"wage-protection-act-1965","passageId":"p-d547d9837a930b09b7cb8436","quote":"vanaf het verstrijken van een termijn van 14 werkdagen die aanvangt op het ogenblik waarop deze opdrachtgever kennis heeft van het feit dat zijn aannemer niet het volledig of gedeeltelijk loon betaalt"},{"id":"e11","sourceId":"wage-protection-act-1965","passageId":"p-d547d9837a930b09b7cb8436","quote":"Deze paragraaf is niet van toepassing op de opdrachtgever die een natuurlijke persoon is en die activiteiten in de bouwsector uitsluitend voor priv"},{"id":"e12","sourceId":"wage-protection-act-1965","passageId":"p-d547d9837a930b09b7cb8436","quote":"De aannemer, bij gebrek aan keten van onderaannemers, of de intermediaire aannemer, in geval van een dergelijke keten, die voor activiteiten in de bouwsector een beroep doen op een onderaannemer zijn hoofdelijk aansprakelijk"},{"id":"e13","sourceId":"wage-protection-act-1965","passageId":"p-d547d9837a930b09b7cb8436","quote":"Dergelijke kennis is, onder andere, bewezen wanneer de aannemer en de intermediaire aannemer in kennis gesteld worden door de inspectie overeenkomstig artikel 49/3 van het Sociaal Strafwetboek."},{"id":"e14","sourceId":"wage-protection-act-1965","passageId":"p-08cfdeda32c2e168b23f75e1","quote":"De artikelen 1200 tot 1216 van het Burgerlijk Wetboek zijn van toepassing"},{"id":"e15","sourceId":"wage-protection-act-1965","passageId":"p-d547d9837a930b09b7cb8436","quote":"(1)<Ingevoegd bij W 2016-12-11/03, art. 15, 027; Inwerkingtreding : 30-12-2016>"},{"id":"e16","sourceId":"wage-protection-act-1965","passageId":"p-eca5808de5888934ed7d9daf","quote":"De gemelde werkgever plakt een afschrift van de in artikel 49/3 van het Sociaal Strafwetboek bedoelde schriftelijke kennisgeving aan op de plaats bedoeld in genoemd artikel 49/3."},{"id":"e17","sourceId":"wage-protection-act-1965","passageId":"p-477ee77ee1ebe7f5952ea077","quote":"Paritair Subcomit"},{"id":"e18","sourceId":"wage-protection-act-1965","passageId":"p-d547d9837a930b09b7cb8436","quote":"Voor de toepassing van de artikelen 3 tot 6, 10, 13 tot 16, 18 en 23, worden de hoofdelijk aansprakelijke personen, bedoeld in dit artikel, gelijkgesteld met de werkgever."},{"id":"e19","sourceId":"wage-protection-act-1965","passageId":"p-71ad8c03c400db214f5238df","quote":"In afwijking van de afdelingen 1, 1/1 en 1/2 van dit hoofdstuk, wordt de hoofdelijke aansprakelijkheid in geval van tewerkstelling van een illegaal verblijvende onderdaan van een derde land in Belgi"},{"id":"e20","sourceId":"wage-protection-act-1965","passageId":"p-71ad8c03c400db214f5238df","quote":"W 2024-05-15/19, art. 158, 036; Inwerkingtreding : 01-07-2025"},{"id":"e21","sourceId":"wage-protection-act-1965","passageId":"p-e372d16a9321f75c2874ce2b","quote":"indien zij in het bezit zijn van een schriftelijke verklaring waarin hun rechtstreekse onderaannemer bevestigt dat hij geen illegaal verblijvende onderdanen van derde landen tewerkstelt en zal tewerkstellen."},{"id":"e22","sourceId":"wage-protection-act-1965","passageId":"p-3c7653b30a5a60bb8d515d90","quote":"De opdrachtgever die op de hoogte is van het feit dat zijn aannemer een of meerdere illegaal verblijvende onderdanen van derde landen tewerkstelt"},{"id":"e23","sourceId":"wage-protection-act-1965","passageId":"p-71ad8c03c400db214f5238df","quote":"<W 2024-05-15/19, art. 158, 036; Inwerkingtreding : 01-07-2025>"},{"id":"e24","sourceId":"wage-protection-act-1965","passageId":"p-477ee77ee1ebe7f5952ea077","quote":"<Ingevoegd bij W 2016-12-11/03, art. 13, 027; Inwerkingtreding : 30-12-2016>"},{"id":"e25","sourceId":"wage-protection-act-1965","passageId":"p-d547d9837a930b09b7cb8436","quote":"<Ingevoegd bij W 2016-12-11/03, art. 15, 027; Inwerkingtreding : 30-12-2016>"},{"id":"e26","sourceId":"wage-protection-act-1965","passageId":"p-08cfdeda32c2e168b23f75e1","quote":"<Ingevoegd bij W 2016-12-11/03, art. 14, 027; Inwerkingtreding : 30-12-2016>"},{"id":"e27","sourceId":"wage-protection-act-1965","passageId":"p-eca5808de5888934ed7d9daf","quote":"<Ingevoegd bij W 2016-12-11/03, art. 16, 027; Inwerkingtreding : 30-12-2016>"},{"id":"e28","sourceId":"wage-protection-act-1965","passageId":"p-e372d16a9321f75c2874ce2b","quote":"<Ingevoegd bij W 2013-02-11/13, art. 23, 023; Inwerkingtreding : 04-03-2013>"},{"id":"e29","sourceId":"wage-protection-act-1965","passageId":"p-3c7653b30a5a60bb8d515d90","quote":"<Ingevoegd bij W 2013-02-11/13, art. 25, 023; Inwerkingtreding : 04-03-2013>"}],"actor":{"text":"The direct contracting party in construction activities: the principal towards its contractor, and the contractor or intermediate contractor towards its direct subcontractor.","evidenceIds":["e4","e6","e12"]},"action":{"text":"Is jointly and severally liable for the wage owed (not yet paid, excluding termination indemnities) to the workers of its direct contractor or subcontractor, for the work those workers performed for it. For arts. 3 to 6, 10 (interest on wages), 13 to 16, 18 and 23 of the Act the liable persons are treated as the employer (art. 35/6/3, para. 3).","evidenceIds":["e5","e6","e12","e14","e18"]},"conditions":[{"text":"Context (art. 35/6/4): the employer named in the art. 49/3 notice posts a copy at the place named in that article; the liable parties post it if the employer does not.","evidenceIds":["e16"]},{"text":"Construction activities are the works and services within the scope of the joint committee for construction, and certain works of the metal, cleaning, upholstery and woodworking committees and the electricians' subcommittee that are works on immovable property for VAT purposes.","evidenceIds":["e1","e2","e3","e17"]}],"exceptions":[{"text":"No liability if the party holds a written declaration, signed by both, in which it gives the contractor the address of the FPS Employment website with wage information and the contractor confirms that it pays and will pay the wage owed.","evidenceIds":["e7","e8","e9"]},{"text":"Paragraph 1 (the principal's liability) does not apply to a principal who is a natural person and has construction activities carried out solely for private purposes.","evidenceIds":["e11"]},{"text":"Art. 35/8 (wording replaced by the Act of 15 May 2024, art. 158, in force 1 July 2025): in derogation from sections 1, 1/1 and 1/2, joint liability where an illegally staying third-country national is employed in Belgium is governed by section 2 (arts. 35/7 to 35/13), not by this section. There the contractor or intermediate contractor is exempt only with a written declaration from its direct subcontractor that it does not and will not employ such nationals (art. 35/9), and the principal is liable only from when it knows of such employment (art. 35/11); see lk-4189f158-e208-4aa3-81af-86896a052397.","evidenceIds":["e19","e20","e21","e22"]}],"timing":[{"text":"Despite the declaration, liability applies to work performed from 14 working days after the party knows that its contractor does not pay all or part of the wages; an inspection notice under art. 49/3 of the Social Criminal Code proves such knowledge.","evidenceIds":["e10","e13"]},{"text":"Section 1/1 inserted by the Act of 11 December 2016, in force 30 December 2016.","evidenceIds":["e15"]}],"quantities":[{"text":"14 working days.","evidenceIds":["e10"]}],"limitations":["Research package rq-59e05b1e3dc5ec1312d0a7346129545a; passages cited: p-08cfdeda32c2e168b23f75e1, p-477ee77ee1ebe7f5952ea077, p-d547d9837a930b09b7cb8436, p-eca5808de5888934ed7d9daf; p-eca5808de5888934ed7d9daf is context.","Related registers: invoice withholding and joint liability for social and tax debts (art. 30bis of the Act of 27 June 1969) are separate regimes; see lk-30c9c4b6-29a3-4843-9381-1ef4c8bd567d.","For Flie: the signed declaration with each subcontractor and the date the company learned of unpaid wages are records a company may want to keep per subcontract; Flie does not hold them today and must not claim exemption from liability.","Art. 35/6/5 (organisations may sue with the workers' consent) was read but not proposed: it confers procedural standing only.","Archived consolidated Justel text of the Act of 12 April 1965 on the protection of workers' wages (legislation; Justel text updated to 14 April 2026). The passages have no recorded versionId. Later amendments, implementing royal decrees, the authentic Belgian Official Gazette wording and current applicability were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-12: added the art. 35/8 derogation (illegally staying third-country nationals are governed by section 2, arts. 35/7 to 35/13, recorded in lk-4189f158-e208-4aa3-81af-86896a052397); the wording of art. 35/8 before 1 July 2025, and whether it then also derogated from section 1/1, was not verified in the archive. Added the art. 35/6/3, para. 3 equation with the employer (including art. 10 interest) and reworded the title to the wages owed to the direct contractor's workers."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e23","e24","e25","e26","e27","e28","e29"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 35/8, Art. 35/6/1, Art. 35/6/3, Art. 35/6/2, Art. 35/6/4, Art. 35/9, Art. 35/11. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-35dba91e-200a-4627-ae4d-00bff61477f4

- inputSha256: `36d32b59a78087373cbd96544966d19d24384aeda8f2dae73c5ec26a38488683`
- dependencyDigests: `{}`
- passages: welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context), welfare-act-1996/p-95ec4dea753830ad44beb6ad (context), welfare-act-1996/p-39fcd8bccb18fe1c8f5a7e0f (cited), welfare-act-1996/p-f78f250008fe7a10c8500c44 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-35dba91e-200a-4627-ae4d-00bff61477f4","kind":"threshold","title":"Welfare Act presence-registration section applies to temporary or mobile sites with works of at least EUR 500,000 excluding VAT (amount changeable by the King), and to the listed employers, workers, self-employed contractors, project managements and coordinators (Welfare Act art. 31bis, consolidated text)","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"de zelfstandigen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;"},{"id":"e2","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"wordt, voor de toepassing van deze afdeling, gelijkgesteld met de bouwdirectie belast met de uitvoering."},{"id":"e3","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro."},{"id":"e4","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"elke plaats waar de werken bedoeld in artikel 30bis"},{"id":"e5","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"<Ingevoegd bij W 2013-12-08/07, art. 7, 026; Inwerkingtreding : 01-04-2014>"},{"id":"e6","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"<KB 2016-02-15/04, art. 1, 033; Inwerkingtreding : 01-03-2016>"},{"id":"e7","sourceId":"welfare-act-1996","passageId":"p-39fcd8bccb18fe1c8f5a7e0f","quote":"31bis tot en met 31septies gewijzigd in de toekomst bij W 2012-12-27/12, art. 2 tot en met 10, 026; Inwerkingtreding : onbepaald"},{"id":"e8","sourceId":"welfare-act-1996","passageId":"p-39fcd8bccb18fe1c8f5a7e0f","quote":"Artikelen 2 tot en met 10 ingetrokken door W 2013-12-08/07, art. 15; Inwerkingtreding : 20-12-2013"},{"id":"e9","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"De Koning kan het bedrag bedoeld in het eerste lid wijzigen."},{"id":"e10","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"<KB 2016-02-15/04, art. 1, 033; Inwerkingtreding : 01-03-2016>"}],"actor":{"text":"Employers and assimilated persons acting as contractor or subcontractor, their workers, self-employed contractors and subcontractors, the project managements for design, execution and control of execution, and both safety coordinators; the contractor that must make the art. 30bis declaration of works is assimilated to the project management in charge of execution.","evidenceIds":["e1","e2"]},"action":{"text":"The presence-registration rules of the section (arts. 31bis ff.) apply to temporary or mobile sites where works are executed whose total amount excluding VAT is equal to or higher than EUR 500,000.","evidenceIds":["e3"]},"conditions":[{"text":"For this section a temporary or mobile site is any place where the works of art. 30bis, § 1, 1°, a) of the Act of 27 June 1969 are executed.","evidenceIds":["e4"]}],"timing":[{"text":"Inserted by the Act of 8 December 2013 from 1 April 2014; the amount 500,000 results from the royal decree of 15 February 2016, in force 1 March 2016; no later amendment of art. 31bis appears in the consolidated text.","evidenceIds":["e5","e6"]},{"text":"Amendments to arts. 31bis to 31septies made by the Act of 27 December 2012, with undetermined commencement, were withdrawn by the Act of 8 December 2013 from 20 December 2013.","evidenceIds":["e7","e8"]}],"quantities":[{"text":"EUR 500,000 excluding VAT, total amount of the works on the site; the King may change it.","evidenceIds":["e3","e9"]}],"limitations":["Text read in the archived Justel consolidation of the Welfare Act of 4 August 1996 (welfare-act-1996, Dutch), whose title note gives text updates to 1 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign and the degree sign with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Earlier propositions cover the original EUR 800,000 threshold of the Act of 8 December 2013 (lk-6df412f6-e660-42d0-a5d9-636afcb042d9) and the preamble of the 2016 decree (lk-0b368dc0-484d-4dcb-b7a1-ec681cc72079); this one records the consolidated wording. The consolidated text, updated to 1 June 2026, already shows the 2027 changes of arts. 31ter to 31sexies but no 2026 footnote on art. 31bis; whether the Programme Act of 30 May 2026 or its implementing decree changes the scope or threshold was not checked in this batch, and RSZ guidance on IN/OUT registration from 2027 describes works in immovable property without naming the threshold (see lk-967f1df8-7ac8-4563-b2f0-690eba381d53). Keep the threshold a validated, dated value; do not infer it from guidance.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-03-01","evidenceIds":["e10"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 31bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-abe9260f-9ebf-4edb-a146-28a8d02c5460

- inputSha256: `e983f98c26a32e8626537370e1b77f4299ea4d7eedf73a3d423d8be72e774170`
- dependencyDigests: `{}`
- passages: welfare-act-1996/p-d36f570791911ad6de31d364 (context), welfare-act-1996/p-5e717e14219e1bcf5d6c37db (cited), welfare-act-1996/p-bb4e7f7beed70527d71dfcf8 (context), wellbeing-at-work-code-2017/p-d51a0a5d995708aa67049f5a (context), wellbeing-at-work-code-2017/p-290dd9dc39ebb8138a69925a (cited), wellbeing-at-work-code-2017/p-46964683efc83e029d17e7af (context)

```json
{"schemaVersion":"1.2.0","id":"lk-abe9260f-9ebf-4edb-a146-28a8d02c5460","kind":"obligation","title":"Employer must identify and assess psychosocial risks at work, take prevention measures and set up internal procedures giving workers direct access to an informal or formal psychosocial intervention, agreed with the committee (Welfare Act art. 32/2; Code art. I.3-9)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"welfare-act-1996","passageId":"p-5e717e14219e1bcf5d6c37db","quote":"De werkgever identificeert de situaties die aanleiding kunnen geven tot psychosociale risico's op het werk en hij bepaalt en evalueert de risico's ervan."},{"id":"e2","sourceId":"welfare-act-1996","passageId":"p-5e717e14219e1bcf5d6c37db","quote":"Hij houdt inzonderheid rekening met situaties die aanleiding kunnen geven tot stress op het werk, geweld, pesterijen of ongewenst seksueel gedrag op het werk."},{"id":"e3","sourceId":"welfare-act-1996","passageId":"p-5e717e14219e1bcf5d6c37db","quote":"stelt de werkgever procedures vast die rechtstreeks toegankelijk zijn voor de werknemer"},{"id":"e4","sourceId":"welfare-act-1996","passageId":"p-5e717e14219e1bcf5d6c37db","quote":"een informele psychosociale interventie kan vragen aan de vertrouwenspersoon of aan de preventieadviseur"},{"id":"e5","sourceId":"welfare-act-1996","passageId":"p-5e717e14219e1bcf5d6c37db","quote":"een formele psychosociale interventie kan vragen aan de preventieadviseur"},{"id":"e6","sourceId":"welfare-act-1996","passageId":"p-5e717e14219e1bcf5d6c37db","quote":"Deze procedures worden vastgesteld, na akkoord van het Comit"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-290dd9dc39ebb8138a69925a","quote":"Indien geen akkoord wordt bereikt, vraagt de werkgever het advies van de met het toezicht belaste ambtenaar."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-290dd9dc39ebb8138a69925a","quote":"binnen een termijn van dertig dagen vanaf de kennisgeving"},{"id":"e9","sourceId":"welfare-act-1996","passageId":"p-5e717e14219e1bcf5d6c37db","quote":"en voor zover hij een impact heeft op het gevaar"},{"id":"e10","sourceId":"welfare-act-1996","passageId":"p-5e717e14219e1bcf5d6c37db","quote":"Deze procedures doen geen afbreuk aan de mogelijkheid voor de werknemers om zich rechtstreeks te wenden tot de werkgever"},{"id":"e11","sourceId":"welfare-act-1996","passageId":"p-5e717e14219e1bcf5d6c37db","quote":"<Ingevoegd bij W 2014-02-28/21, art. 9, 029; Inwerkingtreding : 01-09-2014>"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-290dd9dc39ebb8138a69925a","quote":"<KB 2024-05-12/20, art. 9, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e13","sourceId":"welfare-act-1996","passageId":"p-5e717e14219e1bcf5d6c37db","quote":"<Ingevoegd bij W 2014-02-28/21, art. 9, 029; Inwerkingtreding : 01-09-2014>"}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"Identify situations that can give rise to psychosocial risks (in particular stress, violence, harassment and unwanted sexual behaviour), determine and assess those risks, take prevention measures under the general prevention principles, and set procedures directly accessible to a worker who believes he suffers harm, through which he can ask an informal intervention (confidential person or prevention adviser) or a formal intervention (specialised prevention adviser).","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"The procedures are set after agreement of the Committee; if no agreement is reached the employer asks the supervising official's advice and informs the Committee of it within thirty days of notification before deciding.","evidenceIds":["e6","e7","e8"]},{"text":"Prevention measures are required only in so far as the employer has an impact on the danger; the procedures do not prevent workers from going directly to the employer, the hierarchical line, a Committee member or the union delegation.","evidenceIds":["e9","e10"]}],"timing":[{"text":"Inserted by the Act of 28 February 2014, in force 1 September 2014.","evidenceIds":["e11"]}],"limitations":["Text read in the archived Justel consolidation of the Welfare Act of 4 August 1996 (welfare-act-1996, Dutch), whose title note gives text updates to 1 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign and the degree sign with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Where there is no Committee its tasks pass to the union delegation (Welfare Act art. 52) or, for small firms without either, to direct worker participation under the Code (not read). Flie should not host psychosocial requests; this matters only for what an HR feature must not collect.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-20","evidenceIds":["e12","e13"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. I.3-9, Art. 32/2. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-ad39a87c-0b17-4b3e-ac57-3137e00f823a

- inputSha256: `4be5ec5854364edfdf786d04c68b0301d6e708474dea99759816b8ecb321f037`
- dependencyDigests: `{}`
- passages: welfare-act-1996/p-47d32bb0be6942b3ad2b5560 (context), welfare-act-1996/p-a75689f3439282e2db48e93c (cited), welfare-act-1996/p-7539432177eda8ac7b5ef42b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ad39a87c-0b17-4b3e-ac57-3137e00f823a","kind":"obligation","title":"Employer must determine, on a risk analysis and considering the activity and company size, measures to prevent violence, harassment and unwanted sexual behaviour, including material and organisational measures, reporting procedures, protection of workers in contact with third parties, hierarchical-line duties and worker training (Welfare Act art. 32quater)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"welfare-act-1996","passageId":"p-a75689f3439282e2db48e93c","quote":"De werkgever bepaalt in toepassing van de algemene preventiebeginselen bedoeld in artikel 5 welke maatregelen moeten getroffen worden om geweld, pesterijen en ongewenst seksueel gedrag op het werk te voorkomen."},{"id":"e2","sourceId":"welfare-act-1996","passageId":"p-a75689f3439282e2db48e93c","quote":"Hij stelt deze preventiemaatregelen vast op grond van een risicoanalyse en rekening houdend met de aard van de activiteiten en de grootte van de onderneming."},{"id":"e3","sourceId":"welfare-act-1996","passageId":"p-a75689f3439282e2db48e93c","quote":"de specifieke maatregelen ter bescherming van de werknemers die bij de uitvoering van hun werk in contact komen met de andere dan de bij artikel 2"},{"id":"e4","sourceId":"welfare-act-1996","passageId":"p-a75689f3439282e2db48e93c","quote":"de voorlichting en de opleiding van de werknemers;"},{"id":"e5","sourceId":"welfare-act-1996","passageId":"p-a75689f3439282e2db48e93c","quote":"die worden vastgesteld na akkoord van het comit"},{"id":"e6","sourceId":"welfare-act-1996","passageId":"p-a75689f3439282e2db48e93c","quote":"voor zover ten minste twee derden van de leden-vertegenwoordigers van de personeelsleden binnen het comit"},{"id":"e7","sourceId":"welfare-act-1996","passageId":"p-a75689f3439282e2db48e93c","quote":"<W 2007-01-10/33, art. 5, 015; Inwerkingtreding : 16-06-2007>"},{"id":"e8","sourceId":"welfare-act-1996","passageId":"p-a75689f3439282e2db48e93c","quote":"<W 2014-02-28/21, art. 15, 029; Inwerkingtreding : 01-09-2014>"},{"id":"e9","sourceId":"welfare-act-1996","passageId":"p-a75689f3439282e2db48e93c","quote":"en organisatorische maatregelen waardoor geweld, pesterijen en ongewenst seksueel gedrag op het werk, kunnen worden voorkomen;"},{"id":"e10","sourceId":"welfare-act-1996","passageId":"p-a75689f3439282e2db48e93c","quote":"de procedures van toepassing, wanneer er een melding gebeurt van feiten en die inzonderheid betrekking hebben op :"},{"id":"e11","sourceId":"welfare-act-1996","passageId":"p-a75689f3439282e2db48e93c","quote":"in de voorkoming van feiten van geweld, pesterijen en ongewenst seksueel gedrag op het werk;"},{"id":"e12","sourceId":"welfare-act-1996","passageId":"p-a75689f3439282e2db48e93c","quote":"De in het derde lid bedoelde maatregelen worden getroffen, na advies van het comit"},{"id":"e13","sourceId":"welfare-act-1996","passageId":"p-a75689f3439282e2db48e93c","quote":"Indien geen akkoord wordt bereikt vraagt de werkgever, onder de voorwaarden en volgens de nadere regels bepaald door de Koning, het advies van de met het toezicht belaste ambtenaar bedoeld in artikel 80."},{"id":"e14","sourceId":"welfare-act-1996","passageId":"p-a75689f3439282e2db48e93c","quote":"<W 2014-02-28/21, art. 15, 029; Inwerkingtreding : 01-09-2014>"}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"Set prevention measures on the basis of a risk analysis, including at least: material and organisational measures; procedures for reported facts (reception and advice, access to the prevention adviser and confidential person, fast and impartial intervention, re-employment and support of the persons concerned); specific measures protecting workers who meet third parties at work; duties of the hierarchical line; information and training of workers; information of the Committee.","evidenceIds":["e2","e3","e4","e9","e10","e11"]},"conditions":[{"text":"The measures are taken after the Committee's advice, except the procedures, which need its agreement; without agreement the employer asks the supervising official's advice and may then act with the agreement of at least two thirds of the worker representatives.","evidenceIds":["e5","e6","e12","e13"]}],"timing":[{"text":"Wording of the Act of 10 January 2007 (in force 16 June 2007) as amended by the Act of 28 February 2014 (in force 1 September 2014).","evidenceIds":["e7","e8"]}],"limitations":["Text read in the archived Justel consolidation of the Welfare Act of 4 August 1996 (welfare-act-1996, Dutch), whose title note gives text updates to 1 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign and the degree sign with U+FFFD, so quotes stop before those characters and some end mid-phrase.","The Code's register of facts caused by third parties (art. I.3-3) implements the third-party point; see the separate proposition. The two-thirds route is a general rule: its opening words ('Onverminderd de toepassing van de bepalingen tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel') only leave the public-sector union rules intact and do not limit it to public employers.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-09-01","evidenceIds":["e14"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 32quater. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-dfb19eb9-ba4a-42c9-9c81-237b8a10471d

- inputSha256: `48954c09fbc6400f8fbbfb919b6dbb6ccbe8dbfdc711a92bd91ed3af2442b8b5`
- dependencyDigests: `{}`
- passages: welfare-act-1996/p-57dd32c82ed377bc09aa8948 (context), welfare-act-1996/p-36c57e24d53232c2e5a06e3f (cited), welfare-act-1996/p-4488061399b91062782ce324 (cited), welfare-act-1996/p-bf0c3515befbaf1c2ba7af1f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dfb19eb9-ba4a-42c9-9c81-237b8a10471d","kind":"prohibition","title":"Employer may not end the employment or take adverse measures for reasons linked to a formal psychosocial request, complaint, legal action or testimony about violence or harassment; reinstatement may be asked by registered letter within 30 days, and otherwise six months' gross pay or proven damage is due (Welfare Act art. 32terdecies)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"welfare-act-1996","passageId":"p-36c57e24d53232c2e5a06e3f","quote":"De werkgever mag noch de arbeidsverhouding van de werknemer bedoeld in paragraaf 1/1"},{"id":"e2","sourceId":"welfare-act-1996","passageId":"p-36c57e24d53232c2e5a06e3f","quote":"om redenen die verband houden met de indiening of de inhoud van het verzoek tot formele psychosociale interventie voor feiten van geweld of pesterijen op het werk, de klacht, de rechtsvordering of de getuigenverklaring."},{"id":"e3","sourceId":"welfare-act-1996","passageId":"p-36c57e24d53232c2e5a06e3f","quote":"binnen twaalf maanden"},{"id":"e4","sourceId":"welfare-act-1996","passageId":"p-36c57e24d53232c2e5a06e3f","quote":"behalve wanneer het gaat om een preventiemaatregel die, overeenkomstig artikel 32/2"},{"id":"e5","sourceId":"welfare-act-1996","passageId":"p-4488061399b91062782ce324","quote":"De bescherming bedoeld in dit artikel geldt niet in geval van misbruik van de procedures."},{"id":"e6","sourceId":"welfare-act-1996","passageId":"p-4488061399b91062782ce324","quote":"Deze werknemers genieten de bescherming van de wetgeving betreffende de strijd tegen discriminatie."},{"id":"e7","sourceId":"welfare-act-1996","passageId":"p-4488061399b91062782ce324","quote":"Het verzoek moet met een aangetekende brief gebeuren binnen dertig dagen volgend op de datum van de kennisgeving van de opzegging"},{"id":"e8","sourceId":"welfare-act-1996","passageId":"p-4488061399b91062782ce324","quote":"De werkgever moet zich binnen dertig dagen volgend op de kennisgeving van de brief over het verzoek uitspreken."},{"id":"e9","sourceId":"welfare-act-1996","passageId":"p-4488061399b91062782ce324","quote":"<W 2023-04-07/29, art. 14, 045; Inwerkingtreding : 01-06-2023>"},{"id":"e10","sourceId":"welfare-act-1996","passageId":"p-4488061399b91062782ce324","quote":"hetzij een forfaitair bedrag dat overeenstemt met het brutoloon voor zes maanden, hetzij aan de werkelijk door de werknemer geleden schade."},{"id":"e11","sourceId":"welfare-act-1996","passageId":"p-4488061399b91062782ce324","quote":"De schadevergoeding bedoeld in paragraaf 4 kan worden gecumuleerd met de schadevergoeding bedoeld in artikel 32decies"},{"id":"e12","sourceId":"welfare-act-1996","passageId":"p-36c57e24d53232c2e5a06e3f","quote":"bedoelde redenen en rechtvaardiging berust bij de werkgever"},{"id":"e13","sourceId":"welfare-act-1996","passageId":"p-36c57e24d53232c2e5a06e3f","quote":"en dit tot drie maanden"},{"id":"e14","sourceId":"welfare-act-1996","passageId":"p-36c57e24d53232c2e5a06e3f","quote":"en voor zover deze een proportioneel en redelijk karakter heeft."},{"id":"e15","sourceId":"welfare-act-1996","passageId":"p-4488061399b91062782ce324","quote":"De bescherming van dit artikel is niet van toepassing op de werknemers die de stappen ondernemen bedoeld in paragaaf 1/1 voor feiten van geweld of pesterijen op het werk die verband houden met een discriminatiegrond zoals bedoeld in artikel 32ter, tweede lid, of ongewenst seksueel gedrag op het werk."},{"id":"e16","sourceId":"welfare-act-1996","passageId":"p-36c57e24d53232c2e5a06e3f","quote":"of de werknemersorganisatie waarbij hij is aangesloten, verzoeken hem opnieuw in de onderneming of de instelling op te nemen"},{"id":"e17","sourceId":"welfare-act-1996","passageId":"p-4488061399b91062782ce324","quote":"moet het wegens ontslag of wijziging van de arbeidsvoorwaarden gederfde loon betalen alsmede de werkgevers- en werknemersbijdragen op dat loon storten."},{"id":"e18","sourceId":"welfare-act-1996","passageId":"p-4488061399b91062782ce324","quote":"en de rechter geoordeeld heeft dat het ontslag of de eenzijdige wijziging van de arbeidsvoorwaarden indruist tegen de bepalingen van"},{"id":"e19","sourceId":"welfare-act-1996","passageId":"p-4488061399b91062782ce324","quote":"bedoelde verzoek niet heeft ingediend en de rechter geoordeeld heeft dat het ontslag of [1 de door de werkgever getroffen maatregel]1 indruist tegen de bepalingen van"},{"id":"e20","sourceId":"welfare-act-1996","passageId":"p-4488061399b91062782ce324","quote":"<W 2023-04-07/29, art. 14, 045; Inwerkingtreding : 01-06-2023>"}],"actor":{"text":"The employer of a protected worker.","evidenceIds":["e1"]},"action":{"text":"Not terminate the employment relationship, and not take any adverse measure during or after it, for reasons connected with the filing or content of a formal psychosocial intervention request for violence or harassment, a complaint, a legal action or a testimony.","evidenceIds":["e2"]},"conditions":[{"text":"The employer bears the burden of proving other reasons when the termination or measure occurs within twelve months after it knew or could know of the request, complaint or testimony, or after a legal action until three months after the judgment became final.","evidenceIds":["e3","e12","e13"]},{"text":"The indemnity is due only where the court has held that the dismissal, unilateral change or measure breaches § 1, and the worker either was not reinstated after asking or did not ask for reinstatement.","evidenceIds":["e18","e19"]}],"exceptions":[{"text":"A proportionate and reasonable prevention measure under art. 32/2, § 4 is allowed during the relationship; the protection does not apply in case of abuse of procedures; facts linked to a discrimination ground or unwanted sexual behaviour are protected by anti-discrimination law instead.","evidenceIds":["e4","e5","e6","e14","e15"]}],"timing":[{"text":"The worker (or union) asks reinstatement by registered letter within thirty days of notice of dismissal, termination or unilateral change; the employer answers within thirty days of the letter's notification and, if it reinstates, pays the lost wages and contributions.","evidenceIds":["e7","e8","e16","e17"]},{"text":"§§ 6 to 8 were added by the Act of 7 April 2023, in force 1 June 2023.","evidenceIds":["e9"]}],"quantities":[{"text":"Indemnity, at the worker's choice: six months' gross pay or the damage actually suffered (to be proven); cumulable with the damages of art. 32decies, § 1/1.","evidenceIds":["e10","e11"]}],"limitations":["Text read in the archived Justel consolidation of the Welfare Act of 4 August 1996 (welfare-act-1996, Dutch), whose title note gives text updates to 1 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign and the degree sign with U+FFFD, so quotes stop before those characters and some end mid-phrase.","§§ 1 to 3 are in passage p-36c57e24d53232c2e5a06e3f, read as context. Under art. 32terdecies/1 the prevention adviser tells the employer when a worker is protected, so an HR record of the protection period may be needed; Flie should not store the underlying request.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-06-01","evidenceIds":["e20"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 32terdecies. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-20cffc52-5887-45ff-84c7-ec9fce35f550

- inputSha256: `afe1b786c71de1e49cdcbc9ddd607150f3f6d804fe3a06699a9d5c247ba840fd`
- dependencyDigests: `{}`
- passages: welfare-act-1996/p-9980687cec1f2040c117d7ca (context), welfare-act-1996/p-4ebbb5d030129a22cc5405a5 (cited), welfare-act-1996/p-a9b5ab0a6dfc922d600c3bd7 (cited), welfare-act-1996/p-38800c82a51751affcca50c9 (context), welfare-act-1996/p-d69d4f9dff0449e2d535919f (context), welfare-act-1996/p-b5b30a3430e48f925edb56d3 (cited), welfare-act-1996/p-caf16be21a8675f3b111cbbd (context), welfare-act-1996/p-e2ae8ef631628a7b1a0b7977 (context), welfare-act-1996/p-a347347c8f07235fd9b73c56 (cited), welfare-act-1996/p-34dec4539801f05026207b0c (context), welfare-act-1996/p-95ec4dea753830ad44beb6ad (context), welfare-act-1996/p-39fcd8bccb18fe1c8f5a7e0f (cited), welfare-act-1996/p-f78f250008fe7a10c8500c44 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-20cffc52-5887-45ff-84c7-ec9fce35f550","kind":"threshold","title":"A Committee for prevention and protection at work is required in every technical business unit, and every legal entity, normally employing on average at least 50 workers; without a Committee the union delegation performs its tasks; elections every four years (Welfare Act arts. 49, 50, 52 and 58)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"welfare-act-1996","passageId":"p-4ebbb5d030129a22cc5405a5","quote":"s worden ingesteld in al de ondernemingen die gewoonlijk gemiddeld ten minste 50 werknemers tewerkstellen."},{"id":"e2","sourceId":"welfare-act-1996","passageId":"p-a9b5ab0a6dfc922d600c3bd7","quote":"wanneer ze als juridische entiteit ten minste 50 werknemers tewerkstelt, welke ook het aantal werknemers is tewerkgesteld in ieder van de zetels."},{"id":"e3","sourceId":"welfare-act-1996","passageId":"p-b5b30a3430e48f925edb56d3","quote":"is de vakbondsafvaardiging ermee belast de opdrachten van de Comit"},{"id":"e4","sourceId":"welfare-act-1996","passageId":"p-4ebbb5d030129a22cc5405a5","quote":"onderneming : de technische bedrijfseenheid, bepaald (in het kader van deze wet) op grond van de economische en sociale criteria; in geval van twijfel primeren de sociale criteria;"},{"id":"e5","sourceId":"welfare-act-1996","passageId":"p-a347347c8f07235fd9b73c56","quote":"s worden om de vier jaar gehouden."},{"id":"e6","sourceId":"welfare-act-1996","passageId":"p-a347347c8f07235fd9b73c56","quote":"moeten de verkiezingen slechts worden gehouden in de loop van de eerstvolgende periode vastgesteld door de Koning"},{"id":"e7","sourceId":"welfare-act-1996","passageId":"p-4ebbb5d030129a22cc5405a5","quote":"In de mijnen, graverijen en ondergrondse groeven worden deze Comit"},{"id":"e8","sourceId":"welfare-act-1996","passageId":"p-4ebbb5d030129a22cc5405a5","quote":"ingesteld, zodra zij gewoonlijk gemiddeld 20 werknemers tewerkstellen."},{"id":"e9","sourceId":"welfare-act-1996","passageId":"p-a9b5ab0a6dfc922d600c3bd7","quote":"Meerdere juridische entiteiten worden vermoed, tot het tegendeel wordt bewezen, een technische bedrijfseenheid te vormen, indien het bewijs kan worden geleverd :"},{"id":"e10","sourceId":"welfare-act-1996","passageId":"p-b5b30a3430e48f925edb56d3","quote":"(Het eerste lid is niet van toepassing op hoofdstuk VIII, afdeling 4, onderafdeling 2, van deze wet.)"},{"id":"e11","sourceId":"welfare-act-1996","passageId":"p-b5b30a3430e48f925edb56d3","quote":"<L 2008-04-23/31, art. 2, 018; Inwerkingtreding : 16-05-2008>"},{"id":"e12","sourceId":"welfare-act-1996","passageId":"p-4ebbb5d030129a22cc5405a5","quote":"<W 2003-05-03/37, art. 6, 009; Inwerkingtreding : 01-06-2003>"},{"id":"e13","sourceId":"welfare-act-1996","passageId":"p-39fcd8bccb18fe1c8f5a7e0f","quote":"Inwerkingtreding : 1 oktober 1996"}],"actor":{"text":"Undertakings (technical business units) and legal entities normally employing on average at least 50 workers.","evidenceIds":["e1","e2"]},"action":{"text":"Set up a Committee; where none is set up, the union delegation carries out the Committee's tasks.","evidenceIds":["e3"]},"conditions":[{"text":"'Undertaking' means the technical business unit defined on economic and social criteria, social criteria prevailing in case of doubt; several legal entities are presumed to form one unit under the conditions of art. 50, § 3.","evidenceIds":["e4","e9"]}],"exceptions":[{"text":"The union delegation's substitute role does not extend to chapter VIII, section 4, subsection 2 of the Act (the subsection headed 'Bijzondere bevoegdheden', the Committee's special powers).","evidenceIds":["e10"]}],"timing":[{"text":"Committee elections are held every four years; an undertaking that reaches the threshold between two periods holds elections only in the next period set by the King, if it still has the required average then.","evidenceIds":["e5","e6"]}],"quantities":[{"text":"At least 50 workers on average (20 in mines, quarries and underground pits).","evidenceIds":["e1","e7","e8"]}],"limitations":["Text read in the archived Justel consolidation of the Welfare Act of 4 August 1996 (welfare-act-1996, Dutch), whose title note gives text updates to 1 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign and the degree sign with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Many Code provisions in this batch require the Committee's advice or agreement; for small construction firms without Committee or union delegation, the Code's rules on direct worker participation apply (not read). The averaging method and the social elections law of 4 December 2007 were not read. Arts. 56, 59 to 62, 65bis to 65octies, 68, 70 to 76bis (composition, eligibility, mandates, economic information, transfers) were read and not proposed.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-05-16","evidenceIds":["e11","e12","e13"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 52, Art. 49, Art. 50, Art. 58. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-0bbbee60-3d35-464b-b883-64106c39d2f8

- inputSha256: `29b916457bb32b6b5c8e49331d67abc9144b7d7f25c55aa7ab14802a9648e8a3`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-9548939a016bd318fac66902 (cited), brussels-air-climate-energy-code-2013/p-9c63b938fd01460c91772054 (cited), brussels-air-climate-energy-code-2013/p-96c25bc039f1a61bd5adcbd2 (context), brussels-air-climate-energy-code-2013/p-5312be34b6f182cdafe1106a (context), brussels-air-climate-energy-code-2013/p-4f2064ac05f420f5837e3ff6 (context), brussels-air-climate-energy-code-2013/p-c4e081732cb1019a5445fade (cited), brussels-air-climate-energy-code-2013/p-5369be22c8aada4a914f7689 (cited), brussels-air-climate-energy-code-2013/p-5ec4ac65c5f1e8d077a3f5cf (context), brussels-air-climate-energy-code-2013/p-e429e9799c94a226938d932b (cited), brussels-air-climate-energy-code-2013/p-97c4c86e8bb8712b1f6f278e (context), brussels-air-climate-energy-code-2013/p-c0d15aa179e2104c5b1ce900 (context), brussels-air-climate-energy-code-2013/p-8230b467ff4b6eb6a6b4466e (cited), brussels-air-climate-energy-code-2013/p-cc6b6b5e6ab53b9cbd7c32c8 (cited), brussels-air-climate-energy-code-2013/p-21e0361630066555ee7d9d86 (context), brussels-air-climate-energy-code-2013/p-4c6b368c2336eddcb6e1385f (context), brussels-air-climate-energy-code-2013-fr/p-265199e5891336f119908fbb (context), brussels-air-climate-energy-code-2013-fr/p-b9624af50e97b094757a5d41 (cited), brussels-air-climate-energy-code-2013-fr/p-440a7abdd1dc5ac721240cee (cited), brussels-air-climate-energy-code-2013-fr/p-0d34d72a15d66319d23b62ae (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0bbbee60-3d35-464b-b883-64106c39d2f8","kind":"exception","title":"Brussels environmental permits, art. 13ter, §§ 2 to 4 (inserted by CoBrACE): excess parking spaces may be kept through an extension, or through a new permit after expiry (Dutch and French texts differ on the moment), against payment of the yearly charge of art. 2.3.55","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9c63b938fd01460c91772054","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de aan te leggen parkings in het Brussels Hoofdstedelijk Gewest, evenals op de bestaande parkings die minstens drie overtollige plaatsen tellen in de zin van de artikel 2.3.51, 4°."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9c63b938fd01460c91772054","quote":"1° op de parkeerplaatsen bestemd voor een woonfunctie;"},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9c63b938fd01460c91772054","quote":"2° op de parkeerplaatsen die fungeren als publieke parking;"},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9c63b938fd01460c91772054","quote":"3° op de parkeerplaatsen die exclusief bestemd zijn voor ambachts-, nijverheids-, logistieke, opslagactiviteiten of voor activiteiten voor de vervaardiging van materiële diensten, voor handelszaken, voor groothandel, voor grote speciaalzaken, voor voorzieningen van collectief belang of van openbare dienst en voor hotelinrichtingen."},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9c63b938fd01460c91772054","quote":"4° op de parkeerplaatsen die exclusief bestemd zijn voor taxidiensten"},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9548939a016bd318fac66902","quote":"die het aantal toegestane plaatsen, zoals bepaald krachtens de artikelen 2.3.53 en 2.3.54, met inbegrip van § 4 van artikel 2.3.54 overschrijdt;"},{"id":"e7","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-c4e081732cb1019a5445fade","quote":"Zolang hij niet heeft afgezien van de overtollige parkeerplaatsen, mag de houder van een milieuvergunning bedoeld in § 1 echter de verlenging ervan aanvragen mits behoud van alle toegestane of overtollige parkeerplaatsen op voorwaarde dat hij de belasting bedoeld in artikel 2.3.55 van het Brussels Wetboek van lucht, klimaat en energiebeheersing betaalt."},{"id":"e8","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-c4e081732cb1019a5445fade","quote":"kan de bevoegde overheid, bij het verstrijken van de vergunning en als de exploitant daarom verzoekt, een nieuwe milieuvergunning uitreiken die betrekking heeft op bestaande en voordien toegekende overtollige plaatsen, mits betaling van de belasting bedoeld in artikel 2.3.55"},{"id":"e9","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-c4e081732cb1019a5445fade","quote":"In zover ze betrekking heeft op overtollige plaatsen in de zin van dit Wetboek, kan de Regering de duur van deze vergunning beperken vanaf de uitreiking ervan."},{"id":"e10","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-c4e081732cb1019a5445fade","quote":"De houders van vergunningen bedoeld in §§ 2 en 3 hiervoor mogen, naar aanleiding van hun vraag tot verlenging of aanvraag van een nieuwe milieuvergunning, de bepalingen van artikel 2.3.54, § 4"},{"id":"e11","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-c4e081732cb1019a5445fade","quote":"het aantal parkeerplaatsen opgeven dat opnieuw moet worden aangewend voor de functies bepaald in artikel 2.3.52, § 3, punt 3°,"},{"id":"e12","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-c4e081732cb1019a5445fade","quote":"is de duur van de nieuwe vergunning niet beperkt in toepassing van § 3 van onderhavig artikel."},{"id":"e13","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-e429e9799c94a226938d932b","quote":"In dat geval, worden de parkeerplaatsen niet beschouwd als overtollige parkeerplaatsen."},{"id":"e14","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-e429e9799c94a226938d932b","quote":"Deze afwijking mag slechts worden verleend als ze afdoende gerechtvaardigd is"},{"id":"e15","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-e429e9799c94a226938d932b","quote":"Indien die afwijking verband houdt met een overschrijding van meer dan tien bijkomende plaatsen ten opzichte van het aantal dat voortvloeit uit de toepassing van § 1 tot § 3, voegt de aanvrager die om een dergelijke afwijking verzoekt, bij zijn aanvraag van milieucertificaat of -vergunning een raming van de impact van de gevraagde overschrijding op het milieu."},{"id":"e16","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-e429e9799c94a226938d932b","quote":"Deze beoordeling wordt onafhankelijk opgemaakt door een daartoe geregistreerde of erkende persoon"},{"id":"e17","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-5369be22c8aada4a914f7689","quote":"§ 6 wordt aangevuld met een nieuw tweede lid dat als volgt luidt : \" Onverminderd artikel 13ter, § 2 weigert de bevoegde overheid deels de verlenging voor het gedeelte van de milieuvergunning dat betrekking heeft op overtollige parkeerplaatsen in de zin van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing. \"."},{"id":"e18","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-cc6b6b5e6ab53b9cbd7c32c8","quote":"(NOTA : Inwerkingtreding van art. 2.3.51 tot en met 2.3.61 en 2.5.1 vastgesteld op 05-02-2014, door BESL 2014-01-16/14, art. 13)"},{"id":"e19","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-8230b467ff4b6eb6a6b4466e","quote":"zijn slechts van toepassing op de aanvragen van milieuvergunning of -certificaat of op de aanvragen tot verlenging van vergunning waarvan de datum van het indieningsattest dat aan de aanvrager uitgereikt werd, na hun inwerkingtreding valt."},{"id":"e20","sourceId":"brussels-air-climate-energy-code-2013-fr","passageId":"p-b9624af50e97b094757a5d41","quote":"l'autorité compétente peut délivrer, à l'expiration du permis et de sa prolongation et si l'exploitant en fait la demande, un nouveau permis d'environnement portant sur des emplacements de parcage excédentaires existants et précédemment autorisés"},{"id":"e21","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-5369be22c8aada4a914f7689","quote":"Indien de aanvraag een afwijking krachtens artikel 2.3.54, § 4 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing behelst, bevat ze ook een effectenrapport opgemaakt door een daartoe erkende of geregistreerde persoon."},{"id":"e22","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-5369be22c8aada4a914f7689","quote":"4° in voorkomend geval, een evaluatie opgemaakt door een daartoe erkende of geregistreerde persoon dat een gedetailleerde en nauwkeurige beschrijving bevat van de redenen die een afwijking krachtens artikel 2.3.54, § 4"},{"id":"e23","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-5369be22c8aada4a914f7689","quote":"Als de aanvraag een afwijking behelst die verband houdt met meer dan tien bijkomende plaatsen, moet de effectenevaluatie worden opgesteld door een te dien einde geregistreerd of erkend persoon."},{"id":"e24","sourceId":"brussels-air-climate-energy-code-2013-fr","passageId":"p-440a7abdd1dc5ac721240cee","quote":"elle contient également un rapport d'incidences établi par une personne enregistrée ou agréée à cet effet."},{"id":"e25","sourceId":"brussels-air-climate-energy-code-2013-fr","passageId":"p-440a7abdd1dc5ac721240cee","quote":"4° le cas échéant, une évaluation, établie par une personne enregistrée ou agréée à cet effet, comportant une description et une évaluation détaillées et précises des raisons justifiant une dérogation"}],"actor":{"text":"The holder of an environmental permit that was running on the day arts. 2.3.53 and 2.3.54 of the Code entered into force and that allows excess parking spaces, and the authority that decides on the permit.","evidenceIds":["e7","e8"]},"action":{"text":"As long as the holder has not given up the excess spaces, the holder may ask for an extension that keeps all allowed or excess spaces. After expiry, at the moment described under timing, the authority may, at the operator's request, issue a new permit for existing excess spaces that were granted before.","evidenceIds":["e7","e8","e20"]},"conditions":[{"text":"Scope of the chapter (art. 2.3.52, § 1): car parks still to be built in the Brussels-Capital Region, and existing car parks with at least three excess spaces.","evidenceIds":["e1"]},{"text":"An excess space is a parking space above the number allowed under arts. 2.3.53 and 2.3.54, including a derogation under art. 2.3.54, § 4 (art. 2.3.51, 4°).","evidenceIds":["e6"]},{"text":"Both routes require payment of the charge of art. 2.3.55 of the Code.","evidenceIds":["e7","e8"]},{"text":"Without prejudice to art. 13ter, § 2, the authority partly refuses the extension for the part of the permit that concerns excess spaces (art. 62, § 6).","evidenceIds":["e17"]},{"text":"With the extension or new-permit application the holder may ask for the derogation of art. 2.3.54, § 4, and then states how many spaces will be used again for the functions of art. 2.3.52, § 3, 3°. The derogation needs sufficient justification.","evidenceIds":["e10","e11","e14"]},{"text":"Impact assessment in the permit file, without a minimum number of spaces: under the inserted art. 48, § 1, second paragraph, an application that includes a derogation under art. 2.3.54, § 4, also contains an impact report by a recognised or registered person; under the inserted art. 62, § 3, first paragraph, 4°, an extension application contains, where applicable, an evaluation by such a person that describes the reasons for the derogation.","evidenceIds":["e21","e22","e24","e25"]},{"text":"More than ten additional spaces compared with art. 2.3.54, §§ 1 to 3: under art. 2.3.54, § 4, the applicant adds an assessment of the environmental impact, drawn up independently by a registered or recognised person; art. 62, § 3, 4°, repeats that such a person draws up the evaluation.","evidenceIds":["e15","e16","e23"]}],"exceptions":[{"text":"Outside the chapter (art. 2.3.52, § 3): spaces for housing; spaces that serve as a public car park; spaces exclusively for craft, industry, logistics, storage or the production of material services, shops, wholesale, large specialised stores, facilities of collective interest or public service and hotels; and spaces exclusively for taxis, hire with driver or car sharing.","evidenceIds":["e2","e3","e4","e5"]},{"text":"Spaces allowed by the derogation of art. 2.3.54, § 4, are not excess spaces, and the duration of the new permit is not limited under § 3 for them.","evidenceIds":["e13","e12"]}],"timing":[{"text":"New permit, moment (art. 13ter, § 3): the Dutch text says when the permit expires (\"bij het verstrijken van de vergunning\"); the French text says on expiry of the permit and of its extension (\"à l'expiration du permis et de sa prolongation\"). The difference is unresolved and no reading is chosen. For excess spaces the Government may limit the duration of the new permit from its issue.","evidenceIds":["e8","e20","e9"]},{"text":"Arts. 2.3.51 to 2.3.61 of the Code entered into force on 5 February 2014 (Justel note).","evidenceIds":["e18"]},{"text":"Under art. 4.3.1, § 3, arts. 2.3.51 to 2.3.62 and art. 4.1.1, §§ 4 to 9, apply only to applications whose filing certificate is dated after their entry into force.","evidenceIds":["e19"]}],"quantities":[{"text":"More than ten additional spaces: art. 2.3.54, § 4, expressly requires an independent impact assessment. The inserted arts. 48, § 1, and 62, § 3, 4°, ask for a report or evaluation with a derogation request without stating this threshold for the duty itself.","evidenceIds":["e15","e16","e21","e22"]}],"limitations":["Archived Justel consolidations of the Brussels ordinance of 2 May 2013 (CoBrACE), Dutch and French text, the Dutch text updated to 28 March 2025. Later amendments were not checked.","Art. 13ter is quoted from the provision of the Code (art. 4.1.1) that inserts it into the ordinance of 5 June 1997 on environmental permits. The consolidated ordinance is not archived, so whether the inserted text still stands unchanged was not verified.","The Dutch and French texts of art. 13ter, § 3, differ on the moment from which a new permit is possible. Both are quoted; which one prevails is not settled by a text read here.","How the general duty of the inserted arts. 48, § 1, and 62, § 3, 4°, relates to the threshold of more than ten spaces is not explained in the texts read here: both provisions name a recognised or registered person in the general sentence and again above ten spaces. Whether a lighter form or another author is accepted up to ten spaces is not established.","The grounds that can justify a derogation are listed in art. 2.3.54, § 4, and are not repeated here.","Giving up the spaces: lk-6e6bba0c-c7b6-4e82-baac-59dde68d66f6. The yearly charge: lk-478cb13e-325a-4d0c-8934-898d5b272530.","Relevance to a construction company is indirect: an office car park of its own or of a client. The zone rules and the number of allowed spaces (arts. 2.3.53 and 2.3.54, §§ 1 to 3) are not worked out here.","LR7-D correction 2026-12-23: split from lk-d5db7dd0-bca5-4dee-ba8f-707ea9123bae. Keeping excess parking spaces through an extension or a new permit (art. 13ter, §§ 2 to 4).","Research proposition only, not validated, not legal advice and not an executable rule; it does not establish that a company, building or product is covered or that anyone complies. Empty arrays do not establish the absence of further conditions or exceptions."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-02-05","evidenceIds":["e18"],"note":"Entry into force of the parking chapter of the Code as shown by Justel."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"},"relationships":[{"type":"SPLIT_FROM","target":"lk-d5db7dd0-bca5-4dee-ba8f-707ea9123bae","evidenceIds":["e1"],"note":"Keeping excess parking spaces through an extension or a new permit (art. 13ter, §§ 2 to 4)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### social-documents-royal-decree-5-1978 p-c847b606b0b0e2a774767360 (context by lk-e97c56f9-e876-40c1-8b41-72296f86874f)

```text
Tekst
Hoofdstuk I_ Toepassingsgebied.
```

### social-documents-royal-decree-5-1978 p-4895e13181969609dff5a391 (cited by lk-e97c56f9-e876-40c1-8b41-72296f86874f)

```text
Artikel 1.Dit besluit is van toepassing op de werkgevers en op de werknemers, alsmede op de personen bepaald door de Koning in uitvoering van artikel 4, § 2.
Voor de toepassing van dit besluit worden gelijkgesteld met:
1° werknemers: a) de personen die, anders dan krachtens een arbeidsovereenkomst arbeid verrichten onder het gezag van een ander persoon [1 , behoudens de personen die prestaties verrichten in de zin van hoofdstuk 1 en 2 van titel 2 van de wet van 18 juli 2018 betreffende de economische relance en de versterking van de sociale cohesie, voor zover is voldaan aan de voorwaarden van artikel 26 van voormelde wet of de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1° bis, van het Wetboek van de inkomstenbelastingen 1992]1 [3 , behoudens de personen die worden tewerkgesteld in toepassing van artikel 17, § 1, eerste lid, 1° en 3° tot 7°, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en met naleving van alle voorwaarden bepaald in artikel 17 van voormeld koninklijk besluit van 28 november 1969]3;
b) de personen die geen arbeid verrichten onder het gezag van een ander persoon maar die geheel of gedeeltelijk onderworpen zijn aan de sociale zekerheidswetgeving van de werknemers;
c) de leerlingen.
2° werkgevers: de personen die de onder 1° genoemde personen tewerkstellen of die met werkgevers worden gelijkgesteld in de gevallen en onder de voorwaarden bepaald bij de sociale zekerheidswetgeving.
----------
(1)<W 2018-07-18/03, art. 35, 018; Inwerkingtreding : 20-02-2018>
(2)<W 2020-12-24/08, art. 51, 021; Inwerkingtreding : 01-01-2021>
(3)<W 2022-03-17/11, art. 10, 022; Inwerkingtreding : 01-01-2022>
```

### social-documents-royal-decree-5-1978 p-99dc3c419a78aaf744b81134 (cited by lk-e97c56f9-e876-40c1-8b41-72296f86874f)

```text
Art. 2. De personen die de hoedanigheid van werkgever in de zin van artikel 1 hebben gehad, blijven onderworpen aan de hen betreffende bepalingen van dit besluit.
```

### social-documents-royal-decree-5-1978 p-1701321579b8bfee4dbd8c17 (cited by lk-e97c56f9-e876-40c1-8b41-72296f86874f)

```text
Art. 3. Dit besluit is niet van toepassing op de aan een statuut onderworpen werknemers die zijn tewerkgesteld door het Rijk, de provincies, de agglomeraties, de federaties van gemeenten en de gemeenten.
De Koning kan, na advies van de Nationale Arbeidsraad, hetzij eenvoudigweg, hetzij met inachtneming van bepaalde regels, sommige categorieën van personen waarvoor dit besluit geldt aan de toepassing van het geheel of een gedeelte ervan onttrekken.
Hoofdstuk II- Sociale documenten.
```

### social-documents-royal-decree-5-1978 p-b766be45c2b4e56bcf23d7ee (context by lk-e97c56f9-e876-40c1-8b41-72296f86874f)

```text
Art. 4. § 1. De sociale documenten waarvan het bijhouden door dit besluit is opgelegd, zijn de volgende:
1. (het algemeen personeelsregister en het speciaal personeelsregister;) <W 2003-01-24/33, art. 2, 011; Inwerkingtreding : 01-01-2003>soneelsregister;
2. de individuele rekening (, hetzij in papieren vorm, hetzij in elektronische vorm " ingevoegd na " rekening). <W 2007-06-03/81, art. 23, 014; Inwerkingtreding : 02-08-2007>
(§ 1bis. De Koning kan de werkgevers, die de gegevens zoals door Hem bepaald krachtens artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, moeten mededelen aan de instelling, die belast is met de inning van de sociale zekerheidsbijdragen, overeenkomstig de door de Koning bepaalde nadere regelen, vrijstellen van de verplichting om een algemeen personeelsregister bij te houden voor de werknemers wier gegevens medegedeeld worden.) <W 2003-01-24/33, art. 2, 011; Inwerkingtreding : 01-01-2003>
(§ 2. Wordt bovendien beschouwd als sociaal document waarvan het bijhouden voorgeschreven is door dit besluit, het aanwezigheidsregister dat moet worden bijgehouden in de bedrijfstakken of de categorieën van ondernemingen bepaald door de Koning bij een in Ministerraad overlegd besluit.
De Koning bepaalt eveneens bij een in Ministerraad overlegd besluit welke personen ertoe gehouden zijn een aanwezigheidsregister bij te houden, alsmede de werknemers die erin vermeld zullen moeten worden.) <W 1999-03-26/30, art. 79, 008; Inwerkingtreding : 01-01-1999>
§ 3. (Wordt eveneens beschouwd als sociaal document waarvan het bijhouden voorgeschreven is door dit besluit, het register voor werktijdregeling dat moet worden bijgehouden in de bedrijfstakken of de categorieën van ondernemingen bepaald door de Koning bij een besluit vastgesteld na overleg in de Ministerraad.
De Koning bepaalt eveneens bij een besluit vastgesteld na overleg in de Ministerraad welke personen ertoe gehouden zijn een register voor werktijdregeling bij te houden, alsmede de werknemers die erin vermeld zullen moeten worden.) <Hersteld bij W 2007-03-01/37, art. 77, 013; Inwerkingtreding : 24-03-2007>
(§ 4. De Koning bepaalt de sociale documenten die moeten worden bijgehouden in het kader van de tewerkstelling van werknemers die verbonden zijn door een PWA-arbeidsovereenkomst alsook de persoon die deze documenten zal moeten bijhouden.) <W 1999-04-07/32, art. 26, 009; Inwerkingtreding : 01-01-2000>
```

### social-documents-royal-decree-5-1978 p-ec874f21bc42eb6baa4901f7 (context by lk-e97c56f9-e876-40c1-8b41-72296f86874f)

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
Dossiernummer : 1978102301
Naar boven
Naar boven
```

### social-documents-royal-decree-5-1978 p-e13a2ba62fd61918ac4d298c (cited by lk-e97c56f9-e876-40c1-8b41-72296f86874f)

```text
Titel
1978102310
23 OKTOBER 1978. - Koninklijk besluit nr. 5 betreffende het bijhouden van sociale documenten. (NOTA : Raadpleging van vroegere versies vanaf 08-07-1989 en tekstbijwerking tot 11-07-2022)
Publicatie: 2 december 1978
Nummer: 1978102310
bladzijde: 14952
Dossiernummer: 1978-10-23/01
Inwerkingtreding : 1 januari 1981
22 gearchiveerde versies
60 uitvoeringbesluiten
```

### social-documents-royal-decree-5-1978 p-069be02c28ce966915df1223 (context by lk-e97c56f9-e876-40c1-8b41-72296f86874f)

```text
Inhoudstafel
Hoofdstuk I_ Toepassingsgebied.
```

### social-penal-code-2010 p-c568ebabe89c7b8a7b5118f0 (context by lk-04962908-1428-44b4-9c82-48a8430488b0)

```text
Art. 142. Feestdagen
Met een sanctie van niveau 2 wordt bestraft, de werkgever, zijn aangestelde of lasthebber die, in strijd met de
wet van 4 januari 1974 betreffende de feestdagen :
1° werknemers of jeugdige werknemers heeft tewerkgesteld of laten tewerkstellen op een feestdag, behalve in
de bij wet toegestane gevallen;
2° niet-gepresteerde arbeidsuren heeft laten inhalen tijdens andere dagen, om ingevolge de toekenning van de
feestdagen verloren arbeidsuren te compenseren, behalve in de door de Koning bepaalde gevallen;
3° een feestdag die met een zondag of een gewone inactiviteitsdag samenvalt, niet door een gewone
activiteitsdag heeft vervangen;
4° de werknemer of jonge werknemer die op een feestdag werd tewerkgesteld geen inhaalrust heeft toegekend
volgens de bij wet voorgeschreven of door de Koning vastgestelde regeling.
Pagina 78 van 130 Copyright Belgisch S taatsblad 10-09-2026
Voor de in het eerste lid bedoelde inbreuken wordt de geldboete vermenigvuldigd met het aantal betrokken
werknemers.
```

### social-penal-code-2010 p-c094245ae73cb7cce723c8ab (cited by lk-04962908-1428-44b4-9c82-48a8430488b0)

```text
Art. 143.Openbaarmakingsformaliteiten inzake de feestdagen
Met een sanctie [1 van niveau 1]1 wordt bestraft :
1° de werkgever die ertoe verplicht is een arbeidsreglement op te stellen [1 ...]1 die, in strijd met de wet van 4
januari 1974 betreffende de feestdagen :
a) niet vóór 15 december van elk jaar in de lokalen van zijn onderneming een ondertekend en gedagtekend
bericht heeft aangeplakt met vermelding van de vervangingsdagen van de feestdagen bepaald bij beslissing van
de paritaire organen die door de Koning algemeen verbindend werd verklaard, bij beslissing van de
ondernemingsraad, bij akkoord van de onderneming of bij individueel akkoord, alsmede met vermelding van de
toepassingsregels inzake inhaalrust;
b) geen afschrift van het in a) bedoelde bericht bij het arbeidsreglement heeft gevoegd;
2° de werkgever die er niet toe verplicht is om een arbeidsreglement op te stellen, zijn aangestelde of
lasthebber die, in strijd met voornoemde wet van 4 januari 1974, niet vóór 15 december van elk jaar in de lokalen
van zijn onderneming een ondertekend en gedagtekend bericht heeft aangeplakt met vermelding van de bij
koninklijk besluit bepaalde feestdagen, van de bij beslissing van de paritaire organen, door de Koning algemeen
verbindend verklaard, bij beslissing van de ondernemingsraad, bij akkoord van de onderneming of bij individueel
akkoord bepaalde vervangingsdagen van de feestdagen en van de toepassingsregels voor de inhaalrust.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
----------
(1)<W 2024-05-15/19, art. 65, 068; Inwerkingtreding : 01-07-2024>
```

### social-penal-code-2010 p-dbd6932a9b57f52753c0be8d (context by lk-04962908-1428-44b4-9c82-48a8430488b0)

```text
Art. 144. Rusttijden en pauzes
Met een sanctie van niveau 2 wordt bestraft, de werkgever, zijn aangestelde of lasthebber die, in strijd met de
arbeidswet van 16 maart 1971 :
1° een werknemer of een jeugdige werknemer werk heeft doen of laten verrichten zonder hem de rustperiodes
toe te kennen waarin de wet tussen twee arbeidsperiodes voorziet;
2° een werknemer of een jeugdige werknemer werk heeft doen of laten verrichten zonder hem de pauzes toe
te kennen waarin de wet voorziet.
Voor de in het eerste lid bedoelde inbreuken wordt de geldboete vermenigvuldigd met het aantal betrokken
werknemers.
```

### social-penal-code-2010 p-5b47b27ed0d27e5284536f9d (context by lk-6d162466-df3d-4e21-9845-6769164a077a)

```text
Art. 148/1. [1 Het zorgverlof
Met een sanctie van niveau 2 wordt bestraft, de werkgever, zijn aangestelde of lasthebber die, in strijd met de
wet van 3 juli 1978 betreffende de arbeidsovereenkomsten:
1° het verlof met het oog op het verlenen van persoonlijke zorg of steun aan een gezinslid of een familielid dat
om een ernstige medische reden behoefte heeft aan aanzienlijke zorg of steun niet toegekend heeft aan de
werknemer die er recht op heeft;
2° de duur of de voorwaarden van het in de voornoemde wet van 3 juli 1978 bedoelde zorgverlof niet in acht
heeft genomen.
Voor de in het eerste lid bedoelde inbreuken wordt de geldboete vermenigvuldigd met het aantal betrokken
werknemers.]1
----------
(1)<Ingevoegd bij W 2022-10-07/08, art. 32, 055; Inwerkingtreding : 10-11-2022>
```

### social-penal-code-2010 p-dde65a1ad62c83b30afffae9 (cited by lk-6d162466-df3d-4e21-9845-6769164a077a, lk-d8af65ba-abd8-488a-a836-92173f22648a)

```text
Art. 149.Verhindering van het recht op tijdskrediet en loopbaanonderbreking
Met een sanctie van niveau 2 wordt bestraft, de werkgever, zijn aangestelde of lasthebber die, in strijd met de
herstelwet van 22 januari 1985 houdende sociale bepalingen, met de koninklijke besluiten die ter uitvoering van
Pagina 80 van 130 Copyright Belgisch S taatsblad 10-09-2026
de voornoemde wet zijn genomen, alsmede met de terzake geldende collectieve arbeidsovereenkomsten, de
werknemer het recht op loopbaanonderbreking of het recht op een vermindering van de arbeidsprestaties
ontzegt [1 of die de duur of de voorwaarden ervan niet in acht heeft genomen]1.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
----------
(1)<W 2022-10-07/08, art. 33, 055; Inwerkingtreding : 10-11-2022>
```

### social-penal-code-2010 p-be5f0ccb31b15b8d34897b36 (cited by lk-6d162466-df3d-4e21-9845-6769164a077a, lk-d8af65ba-abd8-488a-a836-92173f22648a)

```text
Art. 150. Verstrekking van onjuiste gegevens inzake het tijdskrediet en loopbaanonderbreking
Met een sanctie van niveau 1, wordt bestraft de werkgever die, in strijd met de herstelwet van 22 januari 1985
houdende sociale bepalingen, met de koninklijke besluiten die ter uitvoering van voornoemde wet zijn genomen,
alsmede met de terzake geldende collectieve arbeidsovereenkomsten, de Rijksdienst voor arbeidsvoorziening
onjuiste gegevens verstrekt of nalaat de noodzakelijke gegevens te verstrekken over één van zijn werknemers
die loopbaanonderbreking of vermindering van de arbeidsprestaties geniet.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
Afdeling 3. - Deeltijdse arbeid
```

### social-penal-code-2010 p-74e9e8b777383a4e838dd80f (context by lk-d8af65ba-abd8-488a-a836-92173f22648a)

```text
Art. 151.Maatregelen inzake bekendmaking van de werkroosters van de deeltijdse werknemers
[1 § 1. Met een sanctie van niveau 3 wordt bestraft, de werkgever, zijn aangestelde of lasthebber die, in strijd
met de programmawet van 22 december 1989:
1° de individuele werkroosters, in geval van een variabel deeltijds werkrooster, niet ter kennis heeft gebracht
van de werknemers middels een schriftelijk en gedateerd bericht, op de door het arbeidsreglement bepaalde
betrouwbare, geschikte en toegankelijke wijze en binnen de door het arbeidsreglement vermelde termijn;
2° de individuele werkroosters, in geval van een variabel deeltijds werkrooster, niet ter kennis heeft gebracht
van de werknemers die tewerkgesteld zijn op grond van een variabel werkrooster bedoeld in artikel 11bis, derde
lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, en die niet vallen onder het
toepassingsgebied van de wet van 8 april 1965 tot instelling van de arbeidsreglementenmiddels een schriftelijk en
gedateerd bericht, ten minste zeven werkdagen vooraf op een betrouwbare, geschikte en toegankelijke wijze of
binnen de termijn die is vastgesteld door een door de Koning besluit algemeen verbindend verklaarde collectieve
arbeidsovereenkomst;
3° niet de nodige maatregelen heeft genomen opdat het onder 1° of 2° bedoelde bericht met de individuele
werkroosters of een afschrift ervan, zich, hetzij in elektronische vorm, hetzij in papieren vorm, bevindt op de
plaats waar het arbeidsreglement kan worden geraadpleegd, van zodra en zolang het werkrooster van kracht is.
Voor de in het eerste lid bedoelde inbreuken, wordt de geldboete vermenigvuldigd met het aantal betrokken
werknemers.
```

### social-penal-code-2010 p-cf172df9f62b1f56735e4528 (cited by lk-d8af65ba-abd8-488a-a836-92173f22648a, lk-ed1a7b40-1029-4e8b-ab91-8960e6f431c5, lk-821f32b2-3562-4429-b7e9-448d63b90c84, lk-902015b6-faaa-461f-b8fd-f20bcf61e44e)

```text
JUSTEL - Geconsolideerde wetgeving
http://www.ejustice.just.fgov.be/eli/wet/2010/06/06/2010A09589/justel
Dossiernummer : 2010-06-06/07
Titel
6 JUNI 2010. - Sociaal Strafwetboek
Situatie : De van kracht zijnde wijzigingen, gepubliceerd tot en met 01-06-2026, zijn verwerkt.
Bron : JUSTITIE
Publicatie : Belgisch Staatsblad van 01-07-2010 bladzijde : 43712
Inwerkingtreding : 01-07-2011
Inhoudstafel
BOEK 1. - De preventie, de vaststelling en de vervolging van de inbreuken en hun bestraffing in het algemeen
TITEL 1. - Beleid inzake preventie en toezicht
HOOFDSTUK 1. - Algemene bepalingen
```

### social-penal-code-2010 p-720647969289972a6c2edd04 (context by lk-d8af65ba-abd8-488a-a836-92173f22648a, lk-ed1a7b40-1029-4e8b-ab91-8960e6f431c5, lk-821f32b2-3562-4429-b7e9-448d63b90c84, lk-902015b6-faaa-461f-b8fd-f20bcf61e44e)

```text
Art. 1, 1/1, 2
HOOFDSTUK 2. - De Sociale Inlichtingen- en Opsporingsdienst
```

### social-penal-code-2010 p-f4655a331c9706d5497f381e (context by lk-ed1a7b40-1029-4e8b-ab91-8960e6f431c5)

```text
Art. 155. Minimale arbeidsduur
Met een sanctie van niveau 2 wordt bestraft, de werkgever, zijn aangestelde of lasthebber die een werknemer
nachtarbeid heeft doen of laten verrichten volgens een dagelijks werkrooster dat minder werkuren telt dan een
volledig werkrooster in de onderneming of dat minder dan zes uur telt.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
Afdeling 5. - Bouwsector
```

### social-penal-code-2010 p-2f3cf7a65a691c3402f999da (cited by lk-ed1a7b40-1029-4e8b-ab91-8960e6f431c5)

```text
Art. 156.Werkverbod op rustdagen
Met een sanctie van niveau 2 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met
koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het
paritair comité voor het bouwbedrijf ressorteren :
1° een werknemer heeft laten werken op een rustdag, behalve in de wettelijke toegestane gevallen;
2° geen inhaalrustdag binnen de voorgeschreven termijn heeft toegekend aan de arbeider die op een rustdag
was tewerkgesteld;
3° [1 ...]1
----------
(1)<W 2016-02-29/09, art. 61, 017; Inwerkingtreding : 01-05-2016>
```

### social-penal-code-2010 p-23188aa46b3355190fdeb038 (context by lk-ed1a7b40-1029-4e8b-ab91-8960e6f431c5)

```text
Art. 157.Dagelijks en wekelijks werkverbod
Met een sanctie van niveau 2 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met
de wet van 6 april 1960 betreffende de uitvoering van bouwwerken :
1° [1 ...]1;
2° bouwwerken heeft doen of laten uitvoeren op zaterdag of gedurende het gedeelte van de zaterdag tijdens
hetwelk aan de werknemers van de bouwnijverheid of een tak ervan rust is toegestaan, behalve in de wettelijk
toegestane gevallen.
Voor de in het eerste lid bedoelde inbreuken, wordt de geldboete vermenigvuldigd met het aantal betrokken
werknemers.
----------
(1)<W 2026-05-18/09, art. 11, 074; Inwerkingtreding : 01-06-2026>
Afdeling 6.
<Opgeheven bij W 2024-05-15/19, art. 71, 068; Inwerkingtreding : 01-07-2024>
```

### social-penal-code-2010 p-2c9274340d5d4490480358f1 (context by lk-ed1a7b40-1029-4e8b-ab91-8960e6f431c5)

```text
uitzonderingsregel onmiddellijk opgeheven na de afsluiting van de controle of van het onderzoek. De functionaris
voor gegevensbescherming van de verwerkingsverantwoordelijke brengt de betrokkene hiervan onverwijld op de
hoogte.
Wanneer een dossier wordt overgemaakt aan de gerechtelijke overheid, worden de rechten van de betrokkene
pas hersteld na machtiging door de gerechtelijke overheid of nadat de gerechtelijke fase is beëindigd en, in
voorkomend geval, nadat de bevoegde dienst voor administratieve geldboeten een beslissing heeft genomen.
Evenwel mogen inlichtingen die werden ingewonnen tijdens de uitoefening van plichten voorgeschreven door de
rechterlijke overheid slechts worden meegedeeld mits uitdrukkelijke machtiging van deze laatste.
Wanneer een dossier wordt overgemaakt aan de administratie waarvan de inspectiedienst afhangt, of aan de
bevoegde instelling om over de bevindingen van het onderzoek te beslissen, worden de rechten pas hersteld
nadat de bevoegde administratie of instelling heeft beslist over het resultaat van het onderzoek.]1
----------
(1)<Ingevoegd bij W 2018-09-05/01, art. 67, 030; Inwerkingtreding : 10-09-2018>
(2)<W 2023-05-13/17, art. 36, 060; Inwerkingtreding : 22-06-2023>
TITEL 6. - Bestraffing van de inbreuken in het algemeen
HOOFDSTUK 1. - Algemeen
```

### social-penal-code-2010 p-ff956e1f5040ea3564f20762 (cited by lk-ed1a7b40-1029-4e8b-ab91-8960e6f431c5)

```text
Art. 101.[1 De sanctieniveaus
De in Boek 2 bedoelde inbreuken worden bestraft met een sanctie van niveau 1, niveau 2, niveau 3 of niveau 4.
De sanctie van niveau 1 bestaat uit een administratieve geldboete van 80 tot 800 euro.
De sanctie van niveau 2 bestaat uit een van de volgende straffen:
1° een strafrechtelijke geldboete van 400 tot 4000 euro;
2° een probatiestraf van zes maanden tot ten hoogste twaalf maanden zoals bedoeld in artikel 44 van het
Strafwetboek;
3° een werkstraf van twintig uur tot ten hoogste honderdtwintig uur zoals bedoeld in artikel 45 van het
Strafwetboek;
4° een geldstraf vastgesteld op basis van het verwachte of uit het misdrijf behaalde voordeel bedoeld in artikel
55 van het Strafwetboek;
5° een administratieve geldboete van 200 tot 2000 euro.
De sanctie van niveau 3 bestaat uit een van de volgende straffen:
1° een strafrechtelijke geldboete van 1600 tot 16.000 euro;
2° een probatiestraf van zes maanden tot ten hoogste twaalf maanden zoals bedoeld in artikel 44 van het
Strafwetboek;
3° een werkstraf van twintig uur tot ten hoogste honderdtwintig uur zoals bedoeld in artikel 45 van het
Strafwetboek;
4° een geldstraf vastgesteld op basis van het verwachte of uit het misdrijf behaalde voordeel bedoeld in artikel
55 van het Strafwetboek;
```

### social-penal-code-2010 p-a82d57cfa4ba78d7371d4f6a (cited by lk-ed1a7b40-1029-4e8b-ab91-8960e6f431c5)

```text
5° een administratieve geldboete van 800 tot 8000 euro.
De sanctie van niveau 4 bestaat uit een van de volgende straffen:
1° een gevangenisstraf van zes maanden tot drie jaar;
2° een straf onder elektronisch toezicht van een maand tot ten hoogste een jaar zoals bedoeld in artikel 43 van
het Strafwetboek;
3° de probatiestraf van meer dan twaalf maanden tot ten hoogste twee jaar zoals bedoeld in artikel 44 van het
Strafwetboek;
4° een werkstraf van meer dan honderdtwintig uur tot ten hoogste driehonderd uur zoals bedoeld in artikel 45
van het Strafwetboek;
5° een strafrechtelijke geldboete van 4800 tot 56.000 euro;
6° een cumulatie van een straf bedoeld in 1° tot en met 4° met een straf bedoeld in 5° ;
7° een administratieve geldboete van 2400 tot 28.000 euro.]1
Pagina 59 van 130 Copyright Belgisch S taatsblad 10-09-2026
----------
(1)<W 2026-03-16/16, art. 21, 073; Inwerkingtreding : 01-09-2026>
```

### royal-decree-213-1983 p-6db6d9cfe8a30502780155aa (context by lk-ed1a7b40-1029-4e8b-ab91-8960e6f431c5)

```text
Art. 2. <L 1990-12-29/30, art. 166, 006; Inwerkingtreding : 1991-01-01> De in artikel 1 bedoelde werklieden hebben voor 1983 recht op vier rustdagen en voor de jaren 1984 tot 1992 op zes rustdagen.
De Koning bepaalt, na advies van het paritair comité, de data waarop deze rustdagen in 1987, 1988, 1989, 1990, 1991 en 1992 genomen moeten worden.
De Koning kan, na advies van het paritair comité, bij een in Ministerraad overlegd besluit en onder de voorwaarden en volgens de nadere regelen die Hij bepaalt, het recht op een aantal rustdagen vaststellen voor ieder jaar na 1992 (tot 2000). <W 2000-08-12/62, art. 169, 1°, 008; Inwerkingtreding : 10-09-2000>
Hij bepaalt in voorkomend geval, na advies van het paritair comité, de data waarop deze rustdagen genomen moeten worden in het betrokken jaar.
(Voor ieder jaar na 2000, hebben de in artikel 1 bedoelde werklieden recht op zes rustdagen.
De Koning bepaalt, na advies van het paritair comité, de data waarop deze rustdagen in ieder jaar na 2000 genomen moeten worden.) <W 2000-08-12/62, art. 169, 2°, 008; Inwerkingtreding : 10-09-2000>
De in dit artikel bedoelde rustdagen zijn, wat de sociale zekerheid betreft, gelijkgesteld met arbeidsdagen.
```

### royal-decree-213-1983 p-a6b99715eb9397849c7d7684 (cited by lk-ed1a7b40-1029-4e8b-ab91-8960e6f431c5)

```text
Art. 3. Het is verboden de bij artikel 1 bedoelde werklieden gedurende de bij artikel 2, tweede lid, vastgestelde dagen tewerk te stellen.
In afwijking van het eerste lid mogen de werklieden gedurende deze rustdagen worden tewerkgesteld :
1° wanneer arbeid 's zondags toegestaan is bij artikel 12 van de arbeidswet van 16 maart 1971;
2° wanneer zij belast zijn met de klantendienst bij handelaars in bouwmaterialen.
```

### royal-decree-213-1983 p-ec7a6f5d7af3d6827faa1955 (context by lk-ed1a7b40-1029-4e8b-ab91-8960e6f431c5)

```text
Art. 4. De werklieden die in toepassing van artikel 3, tweede lid, gedurende de bij artikel 2, tweede lid, bedoelde rustdagen, worden tewerkgesteld, hebben recht op inhaalrust. Deze dagen inhaalrust moeten worden toegekend binnen zes weken die volgen op de dag waarop arbeid werd verricht.
```

### social-penal-code-2010 p-6542167a0c20fcb63ebddfd8 (context by lk-ed1a7b40-1029-4e8b-ab91-8960e6f431c5)

```text
Art. 101/1. [1 De strafrechtelijke geldboeten op rechtspersonen toepasselijk
De strafrechtelijke geldboeten toepasselijk op inbreuken gepleegd door rechtspersonen, zijn:
- voor niveau 4: [2 geldboete van minimum 4000 euro]2 vermenigvuldigd met het getal van de maanden van de
minimumvrijheidsstraf, doch niet lager dan de minimumgeldboete op het feit gesteld; [2 met als maximum 16.000
euro]2 vermenigvuldigd met het getal van de maanden van de maximumvrijheidsstraf, doch niet lager dan het
dubbele van de maximumgeldboete op het feit gesteld;
- voor niveau 2 en 3: minimum en maximum als door het boek 2 van dit Wetboek op het feit gesteld.]1
----------
(1)<W 2024-05-15/19, art. 46, 068; Inwerkingtreding : 08-04-2026>
(2)<W 2026-03-16/16, art. 22, 073; Inwerkingtreding : 01-09-2026>
```

### royal-decree-213-1983 p-e6a960a2b8d164dbc8397e32 (context by lk-ed1a7b40-1029-4e8b-ab91-8960e6f431c5)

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
Dossiernummer : 1983092631
Naar boven
Naar boven
```

### royal-decree-213-1983 p-e6abca1e49b4b060d49b716c (cited by lk-ed1a7b40-1029-4e8b-ab91-8960e6f431c5)

```text
Titel
1983021152
26 SEPTEMBER 1983. - Koninklijk besluit nr. 213 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren. - (NOTA : Raadpleging van vroegere versies vanaf 24-01-1985 en tekstbijwerking tot 10-01-2022)
Bron: Tewerkstelling en Arbeid - Sociale Voorzorg
Publicatie: 7 oktober 1983
Nummer: 1983021152
bladzijde: 12496
Dossiernummer: 1983-09-26/31
Inwerkingtreding : 1 januari 1983
14 gearchiveerde versies
40 uitvoeringbesluiten
```

### royal-decree-213-1983 p-011b65d5711e77fdf19fa14b (context by lk-ed1a7b40-1029-4e8b-ab91-8960e6f431c5)

```text
Inhoudstafel
HOOFDSTUK 1. _ Toepassingsgebied.
```

### social-penal-code-2010 p-979223ca757177a52820d1d2 (context by lk-39fb0d38-5c12-4477-b459-56f132054553)

```text
Art. 174.
<Opgeheven bij W 2024-05-15/19, art. 90, 068; Inwerkingtreding : 01-07-2024>
Afdeling 6. [1 - Meerdere banen.]1
----------
(1)<Ingevoegd bij W 2022-10-07/09, art. 38, 056; Inwerkingtreding : 10-11-2022>
```

### social-penal-code-2010 p-257b04d0de4d21d197c9162a (cited by lk-39fb0d38-5c12-4477-b459-56f132054553)

```text
Art. 174/1. [1 Meerdere banen
Wordt bestraft met een sanctie van niveau 2, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met
de wet van 7 oktober 2022 houdende gedeeltelijke omzetting van Richtlijn (EU) 2019/1152 van het Europees
Parlement en van de Raad van 20 juni 2019 betreffende transparante en voorspelbare arbeidsvoorwaarden in de
Europese Unie, aan zijn werknemer verbiedt om, behoudens de wettelijk voorziene gevallen, buiten zijn
werkrooster te werken voor één of meerdere andere werkgevers of hem om die reden onderwerpt aan een
nadelige behandeling.
Pagina 92 van 130 Copyright Belgisch S taatsblad 10-09-2026
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.]1
----------
(1)<Ingevoegd bij W 2022-10-07/09, art. 39, 056; Inwerkingtreding : 10-11-2022>
Afdeling 7. [1 - Een andere vorm van werk.]1
----------
(1)<Ingevoegd bij W 2022-10-07/09, art. 41, 056; Inwerkingtreding : 10-11-2022>
```

### social-penal-code-2010 p-814574f54593a52254b3c360 (context by lk-39fb0d38-5c12-4477-b459-56f132054553)

```text
Art. 174/2. [1 Een andere vorm van werk
Wordt bestraft met een sanctie van niveau 2, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met
de wet van 7 oktober 2022 houdende gedeeltelijke omzetting van Richtlijn (EU) 2019/1152 van het Europees
Parlement en de Raad van 20 juni 2019 betreffende transparante en voorspelbare arbeidsvoorwaarden in de
Europese Unie, de werknemer die aan de voorwaarden voldoet en die een meer zekere en meer voorspelbare
vorm van werk vraagt op basis van artikel 23 van voormelde wet van 7 oktober 2022, niet op schriftelijke of
elektronische wijze, met redenen omkleed en binnen de voorziene termijn te rekenen vanaf de datum van
ontvangst van het verzoek beantwoordt.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.]1
----------
(1)<Ingevoegd bij W 2022-10-07/09, art. 41, 056; Inwerkingtreding : 10-11-2022>
HOOFDSTUK 4. - Illegale arbeid
Afdeling 1. - Buitenlandse arbeidskrachten
```

### social-penal-code-2010 p-1d011a9824134d693136fb56 (context by lk-821f32b2-3562-4429-b7e9-448d63b90c84, lk-902015b6-faaa-461f-b8fd-f20bcf61e44e)

```text
§ 3. Voor de toepassing van dit Wetboek gelden de vaststellingen die de sociaal inspecteurs hebben gedaan
Pagina 24 van 130 Copyright Belgisch S taatsblad 10-09-2026
door middel van het door hen gemaakte beeldmateriaal tot bewijs van het tegendeel, voor zover voldaan is aan
de hierna vermelde voorwaarden :
1° de vaststellingen moeten het voorwerp uitmaken van een proces-verbaal tot vaststelling van een inbreuk
door middel van beeldmateriaal, dat naast de in artikel 64 vermelde gegevens ook nog de volgende gegevens
moet bevatten :
- de identiteit van de ambtenaar die het beeldmateriaal heeft gemaakt;
- de dag, de datum, het uur waarop en de exacte beschrijving van de plaats waar het beeldmateriaal is
gemaakt;
- de volledige identificatie van het technisch hulpmiddel waarmee het beeldmateriaal is gemaakt;
- een beschrijving van wat op dat beeldmateriaal is te zien, alsmede het verband met de vastgestelde inbreuk;
- wanneer het gaat om een detailopname, een aanduiding op het beeldmateriaal waaruit de schaal blijkt;
[1 - het beeldmateriaal als bijlage bij het proces-verbaal]1;
[1 - wanneer er meerdere beelden of meerdere dragers zijn, een nummering van dit beelden of deze dragers,
die eveneens moet voorkomen in de ermee overeenstemmende beschrijving, in het proces-verbaal, van wat op
de beelden is te zien]1;
2° [1 ...]1
----------
(1)<W 2024-05-15/19, art. 23, 068; Inwerkingtreding : 01-07-2024>
```

### social-penal-code-2010 p-66cb644169763ff6b3575d7a (cited by lk-821f32b2-3562-4429-b7e9-448d63b90c84, lk-902015b6-faaa-461f-b8fd-f20bcf61e44e)

```text
Art. 40. De bevoegdheid maatregelen te bevelen
De sociaal inspecteurs mogen :
1° bevelen dat de documenten die moeten worden aangeplakt ingevolge de wetgevingen waarop zij toezicht
uitoefenen, daadwerkelijk aangeplakt worden en blijven, binnen een termijn die zij bepalen of zonder uitstel;
2° indien ze zulks nodig achten in het belang van de rechthebbenden van de sociale zekerheid of van hen die er
aanspraak op maken, opdracht geven aan de instellingen van sociale zekerheid om aan voormelde personen,
binnen de termijn die ze vaststellen, de sociale gegevens van persoonlijke aard mee te delen die op hen
betrekking hebben of om, eveneens binnen de termijn die ze vaststellen, de onjuiste, onvolledige, onnauwkeurige
of overbodige sociale gegevens die ze bewaren, te verbeteren, uit te wissen of niet te gebruiken.
```

### social-penal-code-2010 p-1cac397b365a49aade154be8 (context by lk-821f32b2-3562-4429-b7e9-448d63b90c84, lk-902015b6-faaa-461f-b8fd-f20bcf61e44e)

```text
Art. 41. Opmaak of overhandiging van documenten
De sociaal inspecteurs mogen, als zij zulks in het belang van de werknemers, de gerechtigden of de sociaal
verzekerden nodig achten, elk document opmaken of overhandigen ter vervanging van de documenten bedoeld
in de wetgeving waarop zij toezicht uitoefenen.
```

### social-security-act-1969 p-95ae83724ad7d7243f275b1f (context by lk-816f1422-2226-4581-b106-cc291c5ab98b)

```text
Art. 22ter.[1 Bij ontstentenis van inschrijving in de documenten bedoeld bij de artikelen 160, 162, 163 en 165 van de programmawet van 22 december 1989 of bij gebrek aan gebruik van de apparaten bedoeld bij artikel 164 van dezelfde wet, worden de deeltijdse werknemers vermoed, behoudens bewijs van het tegendeel, hun prestaties te hebben geleverd in uitvoering van een arbeidsovereenkomst, in de hoedanigheid van voltijdse werknemer.
Bij ontstentenis van openbaarmaking van de deeltijdse werkroosters bedoeld bij de artikelen 157 tot 159 van dezelfde wet, worden de deeltijdse werknemers vermoed, behoudens bewijs van het tegendeel, hun prestaties te hebben geleverd in uitvoering van een arbeidsovereenkomst, in de hoedanigheid van voltijdse werknemer.]1
----------
(1)<W 2012-03-29/08, art. 79, 044; Inwerkingtreding : 16-04-2012>
```

### social-security-act-1969 p-b0d297c1dd06f51a184825ca (cited by lk-816f1422-2226-4581-b106-cc291c5ab98b)

```text
Art. 22quater.<ingevoegd bijW 2008-12-22/32, art. 71; Inwerkingtreding : 01-01-2009> [1 Wanneer een sociaal controleur, inspecteur of een officier van gerechtelijke politie]1 vaststelt dat een werkgever de onmiddellijke aangifte van tewerkstelling bedoeld bij het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, voor een bepaalde werknemer niet heeft gedaan, brengt hij de Rijksdienst voor sociale zekerheid daarvan in kennis, volgens de nadere regels bepaald door de Rijksdienst.
Op deze basis bepaalt de Rijksdienst voor sociale zekerheid ambtshalve, in de vorm van een rechtzetting, het bedrag van een solidariteitsbijdrage berekend op een forfaitaire basis gelijk aan het drievoud van de basisbijdragen op het gemiddeld minimum maandinkomen bedoeld in artikel 3, eerste lid, van de collectieve arbeidsovereenkomst nr. 43 van 2 mei 1988 houdende wijziging en coördinatie van de collectieve arbeidsovereenkomsten nr. 21 van 15 mei 1975 en nr. 23 van 25 juli 1975 betreffende de waarborg van een gemiddeld minimum maandinkomen.
Het aldus berekend bedrag mag niet kleiner zijn dan 2 500 euro. Dit bedrag is gekoppeld aan het gezondheidsindexcijfer van de maand september 2008 (111,15).
In afwijking van het tweede lid, moet de werkgever die de materiële onmogelijkheid om de voltijdse arbeidsprestaties uit te voeren inroept, de elementen overleggen die het mogelijk maken de door de werknemer werkelijk uitgevoerde prestaties vast te stellen. Het bedrag van de solidariteitsbijdrage wordt dan verhoudingsgewijs verminderd.
Het bedrag van de solidariteitsbijdrage wordt verminderd met de bijdragen verschuldigd voor de daadwerkelijk aangegeven prestaties van de betrokken werknemer.
Dit bedrag moet worden aangerekend op het kwartaal tijdens hetwelk de prestaties van de werknemer werden vastgesteld.
Het bedrag van de aldus vastgestelde schuldvordering wordt aan de werkgever meegedeeld per aangetekende brief.
----------
(1)<W 2009-12-23/04, art. 63, 039; Inwerkingtreding : 01-01-2010>
```

### social-security-act-1969 p-a8b14b157371f09d0516f504 (context by lk-816f1422-2226-4581-b106-cc291c5ab98b)

```text
Art. 23. § 1.De bijdrage van de werknemer wordt door de werkgever bij iedere betaling van het loon ingehouden.
Deze is aan de Rijksdienst voor maatschappelijke zekerheid die bijdrage verschuldigd, samen met de zijne.
§ 2. Die bijdragen moet de werkgever binnen de door de Koning vastgestelde termijnen, om de drie maanden aan gezegde Rijksdienst overmaken, onder voorbehoud van het bepaalde bij § 3. (De Koning kan de werkgevers of bepaalde categorieën van werkgevers verplichten een deel van de verschuldigde bijdragen, op een door Hem te bepalen wijze, als voorschot te storten vóór de driemaandelijkse vervaldag. De modaliteiten van berekening van het voorschot kunnen verschillen volgens de categorie waartoe de werkgevers behoren of volgens hun activiteit.) <W 1989-07-06/30, art. 20, 003; Inwerkingtreding : 01-04-1990>
§ 3.(Een gedeelte van (8,75 pct.) begrepen in de bij letter f, 1°, van § 2 van artikel 17 bedoelde bijdrage van (14,75 pct.) wordt slechts jaarlijks op de door de Koning bepaalde datum gestort. <M.B. 9-03-1977, art. 2>
De Koning kan echter de driemaandelijkse betaling van het geheel of van een deel van dit gedeelte voorschrijven:
a) voor alle werkgevers, na advies van de Nationale Arbeidsraad;
b) voor bepaalde bedrijfssectoren op voorstel van de betrokken paritaire comités.) <W 26-03-1970, art. 23>
```

### social-security-act-1969 p-6b2cc2930a5bc682b64a5828 (context by lk-c4ab9a63-bd18-429e-872e-edd801514b85)

```text
Art. 30ter.[1 § 1. Voor de toepassing van dit artikel wordt verstaan onder :
1° activiteiten : de werken of diensten bepaald door de Koning na eenparig advies van de bevoegde paritaire comités of subcomités. Dit advies kan echter gegeven worden door de Nationale Arbeidsraad wanneer de activiteiten behoren tot de bevoegdheid van verschillende paritaire comités. Bij ontstentenis van bevoegd of werkend paritair comité of subcomité wordt dit advies gegeven door de Nationale Arbeidsraad. Het geraadpleegde orgaan deelt zijn advies mee binnen twee maanden nadat hem het verzoek is gedaan door de bevoegde minister. Bij ontstentenis van een eenparig advies bepaalt de Koning de werken of diensten bij een besluit vastgesteld na overleg in de Ministerraad.
2° opdrachtgever : eenieder die opdracht geeft om tegen een prijs activiteiten uit te voeren of te doen uitvoeren;
[4 De Koning kan, na eenparig advies van de bevoegde paritaire comités of subcomités, de aannemer gelijkstellen met de opdrachtgever. In dat geval neemt deze aannemer alle rechten en plichten als bedoeld in dit artikel over van de opdrachtgever.]4
3° aannemer :
- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever activiteiten uit te voeren of te doen uitvoeren;
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
[4 - wanneer de Koning gebruik heeft gemaakt van de delegatie die hem werd toevertrouwd in de bepaling onder 2°, de aannemer die gelijkgesteld werd met de opdrachtgever;]4
4° onderaannemer : eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, tegen een prijs de aan de aannemer toevertrouwde activiteit of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen.
§ 2. De opdrachtgever die voor de in § 1, 1°, vermelde activiteiten een beroep doet op een aannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De aannemer die voor de in § 1, 1°, vermelde activiteiten een beroep doet op een onderaannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De artikelen 1200 tot en met 1216 van het Burgerlijk Wetboek zijn toepasselijk op de in de vorige leden bedoelde hoofdelijke aansprakelijkheid.
De hoofdelijke aansprakelijkheid wordt beperkt tot de totale prijs van de activiteiten toevertrouwd aan de aannemer of onderaannemer, exclusief belasting over de toegevoegde waarde.
De aannemer zonder personeel, die hoofdelijk aansprakelijk wordt gesteld bij toepassing van §§ 2 en 3, wordt gelijkgesteld met een werkgever schuldenaar en is als dusdanig aangegeven in de databanken bedoeld in artikel 12 van deze wet, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
De aannemer die bij de Rijksdienst voor Sociale Zekerheid als werkgever zonder eigen sociale schulden is geïdentificeerd en die hoofdelijk aansprakelijk wordt gesteld bij toepassing van §§ 2 en 3, is aangegeven als schuldenaar in de databanken bedoeld in artikel 12 van deze wet, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
Men verstaat onder eigen sociale schulden, [3 de sommen]3 die verschuldigd kunnen zijn aan de Rijksdienst voor de Sociale Zekerheid of aan een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid in zijn hoedanigheid van werkgever. [5 Wordt beschouwd een schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die niet alle vereiste aangiften tot en met de aangiften betreffende het voorlaatste verlopen kwartaal heeft toegezonden aan de Rijksdienst voor Sociale Zekerheid. Wordt beschouwd een schuldenaar te zijn ten overstaan van een Fonds voor Bestaanszekerheid de werkgever voor wie niet alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van het Fonds voor Bestaanszekerheid.]5 De Koning stelt hiervan een lijst op. [3 Hij kan een bedrag bepalen in bijdragen, opslagen, vaste vergoedingen, verwijlintresten of gerechtskosten onder hetwelk de werkgever niet wordt beschouwd als schuldenaar. Eveneens verduidelijkt Hij welke de gegevens zijn die in het bezit moeten zijn van de Rijksdienst voor Sociale Zekerheid en/of het Fonds voor bestaanszekerheid om het bestaan te beoordelen van de betreffende schuld.]3
Als sociale schulden worden ook beschouwd de sommen die opgeëist worden in het kader van de hoofdelijke aansprakelijkheid in de situaties bedoeld in het vijfde en het zesde lid.
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid geldt ook voor de sociale schulden van de vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap die optreedt als aannemer of onderaannemer.
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid is eveneens van toepassing op de sociale schulden van de aannemer of de onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst.
De hier bedoelde hoofdelijke aansprakelijkheid in hoofde van de opdrachtgever of de aannemer wordt beperkt tot 65 pct. wanneer de [6 in artikel 54, § 4, van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen]6 bedoelde hoofdelijke aansprakelijkheid is toegepast in hoofde van dezelfde opdrachtgever of aannemer.
```

### social-security-act-1969 p-81c700faff01c9b309822f48 (cited by lk-c4ab9a63-bd18-429e-872e-edd801514b85)

```text
§ 3. Wanneer de betaling van de sommen die van een onderaannemer worden gevorderd bij toepassing van de hoofdelijke aansprakelijkheid bedoeld in § 2, eerste en tweede lid, niet of niet volledig werd verricht, zullen de aannemer bedoeld in § 7, eerste lid, alsook iedere tussenkomende onderaannemer hiervoor hoofdelijk aansprakelijk zijn.
De hoofdelijke aansprakelijkheid wordt in de eerste plaats toegepast in hoofde van de aannemer die een beroep heeft gedaan op de onderaannemer die de sommen die van hem in toepassing van § 2, eerste en tweede lid worden gevorderd, niet of niet volledig heeft betaald.
Vervolgens wordt een getrapte aansprakelijkheid toegepast ten opzichte van de in een voorafgaand stadium tussenkomende aannemers, wanneer de in het vorige lid vermelde aannemer nagelaten heeft de bij hem gevorderde sommen binnen dertig dagen [2 na de verzending van een aangetekende ingebrekestelling ]2 te vereffenen.
[5 § 3/1. Voor de toepassing van paragraaf 2, zevende lid wordt beschouwd geen schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die :
- aan de genoemde Rijksdienst alle vereiste aangiften heeft toegezonden tot en met de aangiften betreffende het voorlaatste verlopen kwartaal;
- niet meer dan 2500,00 EUR verschuldigd is als bijdragen, vermeerderingen, vaste vergoedingen, verwijlinteresten of gerechtskosten;
Voor de toepassing van diezelfde bepaling wordt niet beschouwd als schuldenaar ten overstaan van een Fonds voor bestaanszekerheid, de werkgever :
- die onder de bevoegdheid valt van het paritair comité voor de bewakings- en/of toezichtsdiensten (PC 317), ongeacht of hij al dan niet door de minister van Binnenlandse Zaken gemachtigd is om op te treden;
- waarvan alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van het Fonds, doordat die gegevens ter beschikking zijn via de Kruispuntbank voor Sociale Zekerheid nadat ze door de werkgever via de Multifunctionele Aangifte (DmfA) aan de RSZ zijn toegezonden en door deze laatste gevalideerd;
- die niet meer dan 900,00 EUR verschuldigd is als bijdrage aan dit Fonds.]5
§ 4. De opdrachtgever die voor de in § 1, 1°, vermelde activiteiten een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De aannemer die, voor de in § 1, 1°, vermelde activiteiten een deel of het geheel van de prijs betaalt aan een onderaannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De in deze paragraaf bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling.
Wanneer de in deze paragraaf bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs van de activiteiten aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, wordt de in § 2 bedoelde hoofdelijke aansprakelijkheid niet toegepast.
Wanneer de in deze paragraaf bedoelde inhouding en storting niet correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, worden bij de toepassing van de in § 2 bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld.
Wanneer de opdrachtgever of de aannemer vaststelt, met behulp van de in artikel 12 van deze wet bedoelde databanken, dat hij inhoudingen moet verrichten op de door zijn medecontractant voorgelegde facturen, en wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7 143,00 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft als bijdrage, verhoging van bijdrage, burgerlijke sancties, nalatigheidsinteresten en gerechtelijke kosten. Het bedoelde attest houdt rekening met de schuld op de dag waarop het is opgesteld. De Koning bepaalt de geldigheidstermijn van dit attest. Indien zijn medecontractant bevestigt dat de schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het bedoelde attest niet binnen de maand na de aanvraag overlegt, houdt de opdrachtgever of de aannemer 35 pct. van het factuurbedrag in en stort het aan de voormelde Rijksdienst.
De Koning kan het bedrag van 7.143 euro, bedoeld in het voorgaande lid, aanpassen.
Wanneer de aannemer een niet in België gevestigde werkgever is, die geen sociale schulden in België heeft en waarvan alle werknemers in het bezit zijn van een geldig detacheringsbewijs, zijn de inhoudingen, bedoeld in deze paragraaf, niet van toepassing op de aan hem verschuldigde betaling.
De Koning bepaalt de inhoud en de voorwaarden en nadere regels inzake toezending van de inlichtingen die de personen, bedoeld in deze paragraaf, moeten verstrekken aan voormelde Rijksdienst.
De Koning bepaalt de nadere regels volgens welke de voormelde Rijksdienst de in toepassing van het eerste en tweede lid gestorte bedragen verdeelt, ter betaling aan de Rijksdienst of aan een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid, van zowel de bijdragen als de gerechtskosten, de bijdrageopslagen, de vaste vergoedingen en de verwijlintresten.
```

### social-security-act-1969 p-b93fb53b5a53c168e799bf4d (cited by lk-c4ab9a63-bd18-429e-872e-edd801514b85)

```text
De Koning bepaalt binnen welke termijn dit bedrag kan worden aangerekend, alsook de modaliteiten van terugbetaling of aanwending van het eventueel saldo.
De Koning bepaalt binnen welke termijn de medecontractant het gestorte bedrag recupereert in de mate dat de stortingen het bedrag van de schulden overschrijden.
§ 5. De opdrachtgever die de storting bedoeld in § 4, eerste lid, niet verricht heeft, is bovenop de betaling van het te storten bedrag, aan de voornoemde Rijksdienst een bijslag verschuldigd gelijk aan het te betalen bedrag.
De aannemer die de storting bedoeld in § 4, tweede lid, niet verricht heeft, is bovenop de betaling van het te storten bedrag, aan de voornoemde Rijksdienst een bijslag verschuldigd gelijk aan het te betalen bedrag.
In geval van toepassing van de hoofdelijke aansprakelijkheid bedoeld in paragraaf 2, mogen de gevorderde bedragen in het kader van deze hoofdelijke aansprakelijkheid en de bijslagen niet hoger zijn dan het bedrag van de schuld van de medecontractant voor dewelke de hoofdelijke aansprakelijkheid werd ingeroepen.
[7 De opdrachtgever bedoeld in het eerste lid of de aannemer bedoeld in het tweede lid kan zijn verweermiddelen indienen binnen dertig dagen na de kennisgeving van de beslissing.
De Rijksdienst voor Sociale Zekerheid kan in functie van de elementen van het dossier een vermindering tot 20 procent van het oorspronkelijke bedrag van de bijslag verlenen.
De Rijksdienst voor Sociale Zekerheid kan gehele vrijstelling van de bijslag verlenen ingeval van overmacht of wanneer de opdrachtgever en de aannemer of de aannemer en de onderaannemer geen sociale schulden hebben op het ogenblik van de toepassing van de bijslag.
Het beroep tegen de beslissing van de Rijksdienst voor Sociale Zekerheid dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]7
§ 6. De vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap zijn onderling hoofdelijk aansprakelijk voor de betaling van de sommen die in uitvoering van dit artikel door de tijdelijke handelsvennootschap, de stille handelsvennootschap of de maatschap verschuldigd zijn.
§ 7. In de sectoren en voor de activiteiten bepaald door de Koning moet de aannemer, op wie de opdrachtgever beroep heeft gedaan, alvorens de activiteiten aan te vatten, volgens de door de Koning bepaalde modaliteiten aan voormelde Rijksdienst alle juiste inlichtingen verstrekken die nodig zijn om de aard en de belangrijkheid van de activiteiten te ramen en er de opdrachtgever en, in voorkomend geval, in welk stadium ook, de onderaannemers van te identificeren. Indien tijdens de uitvoering van de activiteiten andere onderaannemers tussenkomen, moet deze aannemer voorafgaandelijk de voormelde Rijksdienst hiervan verwittigen. [4 Wanneer de Koning gebruik heeft gemaakt van de delegatie als bedoeld in § 1, 2°, rust de verplichting tot melding op de met de opdrachtgever gelijkgestelde aannemer.]4
Daartoe moet iedere onderaannemer die op zijn beurt een beroep doet op een andere onderaannemer, voorafgaandelijk de aannemer daarvan schriftelijk in kennis stellen en hem alle juiste inlichtingen verstrekken, zoals bepaald door de Koning, die nodig zijn om de voormelde Rijksdienst in te lichten.
De voormelde Rijksdienst stelt een elektronische kopie van de ontvangen meldingen ter beschikking van de bevoegde dienst van de Federale Overheidsdienst Financiën.
Deze meldingen worden ter beschikking gesteld van de inspectiediensten bedoeld in artikel 16, 1°, van het Sociaal Strafwetboek, die erom vragen.
§ 8. De aannemer of diegene die met hem wordt gelijkgesteld, die zich niet schikt naar de verplichtingen van § 7, eerste lid, is aan voormelde Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de activiteiten, exclusief de belasting over de toegevoegde waarde, die niet aan de Rijksdienst werden gemeld. De som die bij de aannemer gevorderd wordt, wordt verminderd met het bedrag dat daadwerkelijk werd betaald aan de Rijksdienst door de onderaannemer met toepassing van de bepaling van het tweede lid.
De onderaannemer die zich niet schikt naar de bepalingen van § 7, tweede lid, is aan de Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de activiteiten, exclusief de belasting over de toegevoegde waarde, die hij heeft toevertrouwd aan zijn onderaannemer of aan zijn onderaannemers.
§ 9. De Koning kan de toepassing van de §§ 7 en 8 beperken tot de activiteiten waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor geen beroep is gedaan op een onderaannemer.
De Koning kan bepalen onder welke voorwaarden de som die verschuldigd is ingevolge § 8 kan worden verminderd of vrijgesteld. [3 Het beroep tegen de beslissing inzake vermindering of vrijstelling dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]3
§ 10. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde activiteiten uitsluitend voor privédoeleinden laat uitvoeren.
§ 11. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 1798 van het Burgerlijk Wetboek bedoelde rechtstreekse vordering of een procedure van gerechtelijke reorganisatie.]1
```

### social-security-act-1969 p-8c9f78a1be2ed37592eeb856 (cited by lk-c4ab9a63-bd18-429e-872e-edd801514b85)

```text
----------
(1)<Hersteld bij W 2012-03-29/08, art. 62, 044; Inwerkingtreding : 16-04-2012>
(2)<W 2012-12-27/06, art. 39, 046; Inwerkingtreding : 10-01-2013>
(3)<W 2015-07-20/13, art. 8, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>
(4)<W 2015-11-16/05, art. 39, 059; Inwerkingtreding : 01-07-2015>
(5)<W 2018-12-21/49, art. 46, 072; Inwerkingtreding : 01-04-2019>
(6)<W 2019-04-13/09, art. 126, 075; Inwerkingtreding : 01-01-2020>
(7)<W 2022-02-28/04, art. 21, 081; Inwerkingtreding : 12-11-2020>
```

### social-security-act-1969-fr p-bf14d67d8b7ed3f1028b4608 (context by lk-c4ab9a63-bd18-429e-872e-edd801514b85)

```text
§ 3. Lorsque le paiement des sommes réclamées auprès d'un sous-traitant en application de la responsabilité solidaire visée au § 2, alinéas 1er et 2, n'a pas ou pas totalement été effectué, l'entrepreneur visé au § 7, alinéa 1er, ainsi que chaque sous-traitant intervenant sont solidairement responsables de celui-ci.
La responsabilité solidaire, s'exerce d'abord dans le chef de l'entrepreneur qui a fait appel au sous-traitant qui n'a pas ou pas totalement payé les sommes exigé de lui en application du § 2, alinéas 1er et 2.
Elle s'exerce ensuite successivement à l'égard des entrepreneurs intervenant à un stade précédent, lorsque l'entrepreneur visé à l'alinéa précédent, s'est abstenu d'acquitter les sommes qui lui sont réclamées, dans les trente jours [2 de l'envoi d'une mise en demeure recommandée ]2.
[5 § 3/1. Pour l'application du paragraphe 2, alinéa 7, est considéré comme n'étant pas débiteur auprès de l'Office national de sécurité sociale, l'employeur qui :
- a transmis à l'Office précité toutes les déclarations requises jusque et y compris celles relatives à l'avant-dernier trimestre écoulé;
- n'est pas redevable de plus de 2500,00 EUR en cotisations, majorations, indemnités forfaitaires, intérêts de retard ou frais judiciaires;
Pour l'application de cette même disposition, n'est pas considéré, comme débiteur auprès d'un Fonds de sécurité d'existence, l'employeur :
- qui ressortit à la commission paritaire pour les services de gardiennages et/ou de surveillance (CP 317) qu'il soit ou non autorisé à fonctionner par le Ministère de l'Intérieur;
- pour lequel toutes les données relatives aux rémunérations brutes des travailleurs jusque et y compris l'avant-dernier trimestre écoulé sont à disposition du Fonds du fait même que ces données sont à disposition via la Banque-carrefour de la sécurité sociale après qu'elles aient été transmises par l'employeur à l'ONSS via sa déclaration multifonctionnelle (DmfA) et validées par celui-ci;
- n'est pas redevable de plus de 900,00 EUR de cotisations audit Fonds.]5
§ 4. Le donneur d'ordre qui effectue le paiement de tout ou partie du prix des activités visées au § 1er, 1°, à un entrepreneur qui, au moment du paiement, a des dettes sociales, est tenu, lors du paiement, de retenir et de verser 35 p.c. du montant dont il est redevable, non compris la taxe sur la valeur ajoutée, à l'Office national précité, selon les modalités déterminées par le Roi.
L'entrepreneur qui effectue le paiement de tout ou partie du prix des activités visées au § 1er, 1°, à un sous-traitant qui, au moment du paiement, a des dettes sociales, est tenu, lors du paiement, de retenir et de verser 35 p.c. du montant dont il est redevable, non compris la taxe sur la valeur ajoutée, à l'Office national précité, selon les modalités déterminées par le Roi.
Le cas échéant, les retenues et versements visés au présent paragraphe sont limités au montant des dettes de l'entrepreneur ou sous-traitant au moment du paiement.
Lorsque la retenue et le versement visés au présent paragraphe ont été effectués correctement lors de chaque paiement de tout ou partie du prix des activités à un entrepreneur ou un sous-traitant qui, au moment du paiement, a des dettes sociales, la responsabilité solidaire visée au § 2 n'est pas appliquée.
Lorsque la retenue et le versement visés au présent paragraphe n'ont pas été effectués correctement lors de chaque paiement de tout ou partie du prix des travaux à un entrepreneur ou un sous-traitant qui, au moment du paiement, a des dettes sociales, les montants éventuellement versés sont déduits, lors de l'application de la responsabilité solidaire visée au § 2, du montant pour lequel le [3 donneur d'ordre]3 ou l'entrepreneur est rendu responsable.
Lorsque le [3 donneur d'ordre]3 ou l'entrepreneur constate, à l'aide des banques de données visées à l'article 12 de la présente loi, qu'il est dans l'obligation de faire des retenues sur les factures présentées par son cocontractant, et que le montant de la facture qui lui est présentée est supérieur ou égal à 7 143,00 euros, il invite son cocontractant à lui produire une attestation établissant le montant de sa dette en cotisations, majorations de cotisations, sanctions civiles, intérêts de retard et frais judiciaires. L'attestation en question tient compte de la dette à la date du jour à laquelle elle est établie. Le Roi détermine la durée de validité de ladite attestation. Si son cocontractant affirme que les dettes sont supérieures aux retenues à effectuer ou ne lui produit pas l'attestation en question dans le mois de la demande, le [3 donneur d'ordre]3 ou l'entrepreneur retient et verse à l'Office national précité 35 p.c. du montant de la facture.
Le Roi peut adapter le montant de 7.143 euros visé à l'alinéa précédent.
Lorsque l'entrepreneur est un employeur non établi en Belgique, qui n'a pas de dettes sociales en Belgique et dont tous les travailleurs sont en possession d'un certificat de détachement valable, les retenues visées au présent paragraphe, ne s'appliquent pas au paiement qui lui est dû.
Le Roi détermine le contenu et les conditions et modalités d'envoi des renseignements que doivent fournir les personnes visées au présent paragraphe à l'Office national précité.
Le Roi fixe les modalités selon lesquelles l'Office national précité répartit les montants versés en application des alinéas 1er et 2, afin de payer à l'Office national ou à un Fonds de sécurité d'existence au sens de la loi du 7 janvier 1958 concernant les Fonds de sécurité d'existence, tant en ce qui concerne les cotisations que les frais judiciaires, majorations de cotisations, indemnités forfaitaires et intérêts de retard.
```

### social-security-act-1969-fr p-996bf4ebdcc372e5be6e62b7 (cited by lk-c4ab9a63-bd18-429e-872e-edd801514b85)

```text
Le Roi détermine le délai dans lequel ce montant peut être imputé, ainsi que les modalités de remboursement ou d'affectation du solde éventuel.
Le Roi détermine le délai dans lequel le cocontractant récupère le montant versé dans la mesure où les versements dépasseraient le montant des dettes.
§ 5. Le donneur d'ordre qui n'a pas effectué le versement visé au § 4, alinéa 1er, est redevable à l'Office national précité, outre le montant à verser, d'une majoration égale au montant à payer.
L'entrepreneur qui n'a pas effectué le versement visé au § 4, alinéa 2, est redevable à l'Office national précité, outre le montant à verser, d'une majoration égale au montant à payer.
En cas d'application de la responsabilité solidaire visée au paragraphe 2, les sommes réclamées au titre de ladite responsabilité solidaire et des majorations ne peuvent excéder le montant de la dette du cocontractant pour lequel la responsabilité solidaire a été engagée.
[7 Le donneur d'ordre visé au premier alinéa ou l'entrepreneur visé au deuxième alinéa peut faire part de ses moyens de défense dans les trente jours de la notification de la décision.
L'Office national de sécurité sociale peut sur la base des éléments du dossier accorder une réduction jusqu'à 20 pourcent du montant originel de la majorations appliquée.
L'Office national de sécurité sociale peut accorder une exonération totale des majorations en cas de force majeure ou lorsque le donneur d'ordre et l'entrepreneur ou l'entrepreneur et le sous-traitant n'a pas de dettes sociales au moment de l'application de la majoration.
Le recours contre la décision de l'Office national de sécurité sociale doit, à peine de déchéance, être introduit dans les trois mois de la notification de la décision.]7
§ 6. Les associés d'une société momentanée, d'une société interne ou d'une société de droit commun sont solidairement responsables entre eux pour le paiement des sommes dont la société momentanée, la société interne ou la société de droit commun est redevable en exécution de cet article.
§ 7. Dans les secteurs et pour les activités déterminées par le Roi, l'entrepreneur à qui le donneur d'ordre a fait appel doit, avant de commencer les activités, communiquer, selon les modalités à fixer par le Roi, à l'Office national précité toutes les informations exactes nécessaires destinées à en évaluer la nature et l'importance ainsi qu'à en identifier le donneur d'ordre et, le cas échéant, les sous-traitants, à quelque stade que ce soit. Si, au cours de l'exécution des activités, d'autres sous-traitants interviennent, cet entrepreneur doit en avertir l'Office national précité au préalable. [4 Lorsque le Roi a fait usage de la délégation visée au § 1er, 2°, l'obligation de déclaration incombe à l'entrepreneur assimilé au donneur d'ordre.]4
A cette fin, chaque sous-traitant, qui fait à son tour appel à un autre sous-traitant, doit préalablement en avertir, par écrit, l'entrepreneur et lui fournir les informations exactes nécessaires destinées à l'Office national précité, telles que définies par le Roi.
L'Office national précité met une copie électronique des déclarations reçues à la disposition du service compétent du Service public fédéral Finances.
Ces déclarations sont mises à la disposition des services d'inspection visés à l'article 16, 1°, du Code pénal social, qui le demandent.
§ 8. L'entrepreneur ou celui qui y est assimilé qui ne se conforme pas aux obligations du § 7, alinéa 1er, est redevable à l'Office national précité d'une somme équivalente à 5 p.c. du montant total des activités, non compris la taxe sur la valeur ajoutée, qui n'ont pas été déclarées à l'Office national. La somme qui est réclamée à l'entrepreneur est diminuée à concurrence du montant qui a été payé effectivement à l'Office national par le sous-traitant en application de la disposition de l'alinéa 2.
Le sous-traitant qui ne se conforme pas aux dispositions du § 7, alinéa 2, est redevable à l'Office national d'une somme égale à 5 p.c. du montant total des activités, non compris la taxe sur la valeur ajoutée, qu'il a confiés à son ou à ses sous-traitant(s).
§ 9. Le Roi peut limiter l'application des §§ 7 et 8 aux activités dont le montant total dépasse une limite qu'Il détermine et pour lesquelles il n'a pas été fait appel à un sous-traitant.
Le Roi peut déterminer sous quelles conditions la somme due en vertu du § 8 peut être réduite ou exonérée. [3 Le recours contre la décision concernant la réduction ou l'exonération doit, à peine de déchéance, être introduit dans les trois mois de la notification de la décision.]3
§ 10. Le présent article ne s'applique pas au donneur d'ordre-personne physique qui fait exécuter des activités visées au § 1er, à des fins strictement privées.
§ 11. Le présent article reste applicable en cas de faillite ou de tout autre concours de créanciers de même qu'en cas de cession, saisie-arrêt, nantissement, dation en paiement ou d'action directe visée à l'article 1798 du Code Civil ou de procédure en réorganisation judiciaire.]1
```

### social-security-act-1969-fr p-92618feb80904d44f7981383 (context by lk-c4ab9a63-bd18-429e-872e-edd801514b85)

```text
----------
(1)<Rétabli par L 2012-03-29/08, art. 62, 044; En vigueur : 16-04-2012>
(2)<L 2012-12-27/06, art. 39, 046; En vigueur : 10-01-2013>
(3)<L 2015-07-20/13, art. 8, 058; En vigueur : 01-09-2015; voir aussi L 2015-07-20/13, art. 9>
(4)<L 2015-11-16/05, art. 39, 059; En vigueur : 01-07-2015>
(5)<L 2018-12-21/49, art. 46, 072; En vigueur : 01-04-2019>
(6)<L 2019-04-13/09, art. 126, 075; En vigueur : 01-01-2020>
(7)<L 2022-02-28/04, art. 21, 081; En vigueur : 12-11-2020>
```

### social-security-act-1969 p-be8ae4754fdba27d0e122e9f (context by lk-c4ab9a63-bd18-429e-872e-edd801514b85)

```text
Art. 30quater. <W 1990-12-29/30, art. 14, 006; Inwerkingtreding : onbepaald > § 1. Onverminderd de verplichtingen die door deze wet worden opgelegd aan elke werkgever, is de persoon die, met het oog op het ontsnappen aan de sociale zekerheidswetgeving voor werknemers, in de hoedanigheid van werkend vennoot van een coöperatieve vennootschap ten onrechte is toegetreden tot het sociaal statuut der zelfstandigen ingericht door het koninklijk besluit nr. 38 van 27 juli 1967, hoofdelijk aansprakelijk voor de betaling van het werknemersaandeel in de sociale-zekerheidsbijdragen, verhoogd met de bijdrageopslagen en de intresten die betrekking hebben op de door hem uitgeoefende activiteiten vanaf de toetreding tot het voormeld sociaal statuut voor zelfstandigen.
§ 2. De Koning kan bepaalde categorieën van personen uitsluiten uit het toepassingsgebied van § 1.
§ 3. De Koning bepaalt de datum van inwerkingtreding van deze bepaling.
```

### temporary-work-act-1987 p-ba96bb98f8443433652f15a9 (context by lk-f0e8b51a-2ffe-42a1-a785-579d82ffe94a)

```text
Art. 10. Het loon van de uitzendkracht mag niet lager zijn dan datgene waarop hij recht zou hebben gehad, indien hij onder dezelfde voorwaarden als vast werknemer door de gebruiker was in dienst genomen.
Van het eerste lid kan worden afgeweken, indien gelijkwaardige voordelen worden toegekend door een collectieve arbeidsovereenkomst gesloten in het paritair comit� voor de uitzendarbeid en algemeen verbindend verklaard door de Koning.
```

### temporary-work-act-1987 p-0ba87e970b395ec11e450e76 (cited by lk-f0e8b51a-2ffe-42a1-a785-579d82ffe94a)

```text
Art. 10bis. [1 Gedurende de periode waarin de uitzendkracht bij de gebruiker werkt, heeft hij, onder dezelfde voorwaarden als de vaste werknemers van die gebruiker, recht op toegang tot de bedrijfsvoorzieningen of diensten die in de onderneming van de gebruiker aanwezig zijn, zoals kantines, kinderopvang- en vervoerfaciliteiten, tenzij het verschil in behandeling om objectieve redenen gerechtvaardigd is.]1
----------
(1)<Ingevoegd bij W 2012-07-09/04, art. 3, 016; Inwerkingtreding : 05-08-2012>
```

### temporary-work-act-1987 p-323d5df780bff8dff53baf94 (context by lk-f0e8b51a-2ffe-42a1-a785-579d82ffe94a)

```text
Art. 11. Het uitzendbureau kan geheel of gedeeltelijk worden vrijgesteld van de verplichtingen inzake het behoud van het normale loon, zoals bepaald in geval van schorsing van de uitvoering der arbeidsovereenkomst, voor zover een collectieve arbeidsovereenkomst, gesloten in het paritair comit� voor de uitzendarbeid en algemeen verbindend verklaard door de Koning die verplichting ten laste heeft gelegd van het Fonds voor bestaanszekerheid voor de uitzendkrachten.
```

### temporary-work-act-1987 p-62420e9099e0ecae7918c12e (context by lk-ea436308-d21d-412c-b7c0-ca986c576a60)

```text
Art. 16. De contractuele bedingen waarbij het de uitzendkracht verboden is zich bij een gebruiker te verbinden, worden als niet bestaande beschouwd.
Afdeling 2. - Overeenkomst gesloten tussen het uitzendbureau en de gebruiker.
```

### temporary-work-act-1987 p-ffc08a41b12d86683d6c14e1 (cited by lk-ea436308-d21d-412c-b7c0-ca986c576a60)

```text
Art. 17. � 1. De overeenkomst gesloten tussen het uitzendbureau en de gebruiker wordt schriftelijk vastgesteld binnen zeven werkdagen te rekenen vanaf het tijdstip waarop de tewerkstelling van de uitzendkracht een aanvang neemt en bevat ten minste de volgende vermeldingen :
1� zo de erkenning voorgeschreven is, het erkenningsnummer van het uitzendbureau;
2� het inschrijvingsnummer van het uitzendbureau bij de Rijksdienst voor Sociale Zekerheid;
3� de benaming van het paritair comit� of eventueel van het paritair subcomit� waaronder de gebruiker ressorteert;
4� de reden van de tewerkstelling van de uitzendkracht;
5� de plaats en de duur van de tewerkstelling;
6� de arbeidstijdregeling in de onderneming van de gebruiker;
7� de beroepskwalificatie van de uitzendkracht;
8� het loon van de vaste werknemer met dezelfde kwalificatie in de onderneming van de gebruiker;
9� de wijze van betaling van het loon.
(10� de specifieke kenmerken van de in te nemen arbeidsplaats.) <W 1994-03-30/31, art. 76, 004; Inwerkingtreding : 01-05-1994>
� 2. De uitzendkracht moet ten laatste binnen twee werkdagen te rekenen vanaf het tijdstip waarop zijn tewerkstelling een aanvang nam een geschreven mededeling ontvangen met de in � 1 bedoelde vermeldingen.
Indien de overeenkomst, gesloten tussen het uitzendbureau en de gebruiker, wijzigingen bevat ten aanzien van die vermeldingen, dan moet de uitzendkracht uiterlijk binnen zeven werkdagen te rekenen vanaf het tijdstip waarop zijn tewerkstelling een aanvang nam, een afschrift ontvangen van dat deel van de overeenkomst tussen het uitzendbureau en de gebruiker waarin de in � 1 bedoelde vermeldingen zijn opgenomen.
In het onder het tweede lid bedoelde geval geniet de uitzendkracht de gunstigste bepalingen.
```

### temporary-work-act-1987 p-ec9736e0e062a0560d9ca04b (context by lk-ea436308-d21d-412c-b7c0-ca986c576a60)

```text
Art. 18.[1 Wanneer de uitzendkracht vanuit een ander land ter beschikking wordt gesteld aan een gebruiker gevestigd in Belgi�, informeert de gebruiker het uitzendkantoor, via geschrift op papier of op elektronische wijze, van de arbeids-, en tewerkstellingsvoorwaarden die van toepassing zijn in zijn onderneming en die betrekking hebben op de arbeidstijd, overwerk, pauze, rusttijden, nachtarbeid, vakantie, feestdagen, loon, bescherming van zwangere vrouwen en moeders tijdens de lactatie, bescherming van kinderen en jongeren, gelijke behandeling van mannen en vrouwen en alle maatregelen ter bestrijding van discriminatie op grond van geslacht, ras of etnische afstamming, godsdienst of overtuiging, handicap, leeftijd of seksuele geaardheid.]1
----------
(1)<W 2020-06-12/05, art. 13, 030; Inwerkingtreding : 30-07-2020>
Afdeling 3. - Verplichtingen van de gebruiker.
```

### wage-protection-act-1965 p-e34ea3dbf9bf6a18984deb67 (context by lk-133d59f1-62ad-4916-9fea-162b34de40c2)

```text
Art. 35/3. [1 § 1. De in artikel 35/2 bedoelde hoofdelijk aansprakelijkheid houdt in dat de hoofdelijk aansprakelijke gehouden is om onverwijld over te gaan tot betaling aan de betrokken werknemers, van het in § 2 bepaalde loon, wanneer hij hiertoe door middel van een aangetekend schrijven wordt aangemaand, hetzij door één der betrokken werknemers, hetzij door de inspectie.
§ 2. Wanneer de hoofdelijk aansprakelijke rechtstreeks door één der betrokken werknemers wordt aangesproken, heeft de hoofdelijke aansprakelijkheid steeds betrekking op het nog niet betaalde gedeelte van het verschuldigd loon.
Indien de hoofdelijk aansprakelijke bewijst dat de arbeidstijd die de betrokken werknemer heeft besteed in het raam van de activiteiten die hij hetzij rechtstreeks, hetzij via intermediaire aannemers of onderaannemers laat uitvoeren, beperkt is tot een welbepaald aantal uren, dan heeft de hoofdelijke aansprakelijkheid slechts betrekking op het met deze prestaties overeenstemmend niet-betaalde gedeelte van het verschuldigd loon.
Indien de hoofdelijke aansprakelijke bewijst dat de betrokken werknemer geen prestaties heeft geleverd in het raam van de activiteiten die hij, hetzij rechtstreeks, hetzij via intermediaire aannemers of onderaannemers, laat uitvoeren, is hij niet hoofdelijk gehouden tot betaling van het loon van de betrokken werknemer.
§ 3. Wanneer de hoofdelijk aansprakelijke wordt aangesproken tot betaling van het loon, door de inspectie, dan heeft de hoofdelijke aansprakelijkheid enkel betrekking op het niet betaalde gedeelte van het verschuldigd loon dat overeenstemt met de prestaties geleverd in het raam van de activiteiten die hij, hetzij rechtstreeks, hetzij via intermediaire aannemers of onderaannemers, laat uitvoeren.
Wanneer echter niet kan vastgesteld worden welke prestaties de betrokken werknemers hebben geleverd in het raam van de werken die de hoofdelijk aansprakelijke, hetzij rechtstreeks, hetzij via intermediaire aannemers of onderaannemers laat uitvoeren, dan heeft de hoofdelijke aansprakelijkheid betrekking op de betaling aan elke betrokken werknemer die is vermeld op een lijst die samen met de in § 1 bedoelde aanmaning wordt overgemaakt door de inspectie, van een percentage van een door de Koning bepaald minimumloon. Dit percentage is gelijk aan het aandeel, die de activiteiten die door de betrokken werkgever worden uitgevoerd in het raam van de opdracht die de hoofdelijk aansprakelijke, hetzij rechtstreeks, hetzij via intermediaire aannemers of onderaannemers, laat uitvoeren, vertegenwoordigen in de omzet van de betrokken werkgever gedurende een door de Koning bepaalde referteperiode.
§ 4. De periode gedurende dewelke de hoofdelijke aansprakelijkheid geldt, wordt door de inspectie bepaald in de in artikel 35/2 van deze wet bedoelde kennisgeving. Deze periode vangt aan na het verstrijken van 14 werkdagen na de kennisgeving en kan niet langer zijn dan één jaar.
§ 5. De artikelen 1200 tot 1216 van het Burgerlijk Wetboek zijn van toepassing op de in de vorige paragrafen bedoelde hoofdelijke aansprakelijkheid.]1
----------
(1)<Ingevoegd bij W 2012-03-29/08, art. 69, 022; Inwerkingtreding : 16-04-2012>
```

### wage-protection-act-1965 p-0825a276545db2d160f51212 (cited by lk-133d59f1-62ad-4916-9fea-162b34de40c2)

```text
Art. 35/4. [1 De betrokken werkgever stelt alle betrokken werknemers in kennis van de door de inspectie conform artikel 49/1 van het Sociaal Strafwetboek verrichte kennisgeving, door op iedere plaats waar hij werknemers tewerkstelt een afschrift van deze kennisgeving aan te plakken.
De personen aan wie de in het eerste lid bedoelde kennisgeving wordt gericht, dienen een afschrift van de ontvangen kennisgeving aan te plakken op de plaats van de uitvoering van de activiteiten die zij, hetzij rechtstreeks, hetzij via intermediaire aannemers of onderaannemers, laten uitvoeren.]1
----------
(1)<Ingevoegd bij W 2012-03-29/08, art. 70, 022; Inwerkingtreding : 16-04-2012>
```

### wage-protection-act-1965 p-884bfd70ec0612316e6a6395 (cited by lk-133d59f1-62ad-4916-9fea-162b34de40c2)

```text
Art. 35/5.[1 [2 deze afdeling]2 is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in artikel 35/1 vermelde activiteiten uitsluitend voor privédoeleinden laat uitvoeren.]1
----------
(1)<Ingevoegd bij W 2012-03-29/08, art. 71, 022; Inwerkingtreding : 16-04-2012>
(2)<W 2013-02-11/13, art. 19, 023; Inwerkingtreding : 04-03-2013>
```

### wage-protection-act-1965 p-433d4c863fb9dd2bd1537b1d (context by lk-133d59f1-62ad-4916-9fea-162b34de40c2, lk-11c370e7-2006-40c7-83fa-e2c76c81b333)

```text
Art. 35/6. [1 Voor de toepassing van de artikelen 3 tot 6, 13 tot 16, 18 en 23 van deze wet wordt de hoofdelijk aansprakelijke voor zover en in de mate waarin deze overeenkomstig het in artikel 35/3, § 1, werd aangemaand tot betaling van het loon, gelijkgesteld met de werkgever. Vanaf de vijfde werkdag na verzending van de aanmaning zijn de in artikel 10 van deze wet bedoelde intresten verschuldigd.]1
----------
(1)<Ingevoegd bij W 2012-03-29/08, art. 72, 022; Inwerkingtreding : 16-04-2012>
Afdeling 1/1. [1 - Bijzondere regeling die uitsluitend betrekking heeft op de hoofdelijke aansprakelijkheid van de rechtstreekse contractant, in geval van activiteiten in de bouwsector]1
----------
(1)<Ingevoegd bij W 2016-12-11/03, art. 12, 027; Inwerkingtreding : 30-12-2016>
```

### joint-liability-construction-royal-decree-2013-08-17 p-434a30c22d22821c1eb07926 (context by lk-133d59f1-62ad-4916-9fea-162b34de40c2)

```text
Tekst
```

### joint-liability-construction-royal-decree-2013-08-17 p-120f6559aab1deded16c9559 (cited by lk-133d59f1-62ad-4916-9fea-162b34de40c2)

```text
Artikel 1. De activiteiten bedoeld in artikel 35/1, § 1, 1°, van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, zijn de werken of diensten die zijn vermeld in het koninklijk besluit dat de bevoegdheid regelt van het Paritair Comité voor het bouwbedrijf.
```

### joint-liability-construction-royal-decree-2013-08-17 p-d9f7cc291904d3bd1a2dce65 (context by lk-133d59f1-62ad-4916-9fea-162b34de40c2)

```text
Art. 2. Het minimumloon bedoeld in artikel 35/3, § 3, tweede lid, van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers is het loon waarop de werknemer, bedoeld in hetzelfde artikel 35/3, § 3, tweede lid, recht heeft op basis van de collectieve arbeidsovereenkomst gesloten in het paritair comité of subcomité waaronder hij ressorteert.
```

### joint-liability-construction-royal-decree-2013-08-17 p-da27e6aa3bdbf33fe16372f8 (context by lk-133d59f1-62ad-4916-9fea-162b34de40c2)

```text
Art. 3. De referteperiode bedoeld in artikel 35/3, § 3, tweede lid, van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, is één jaar voorafgaand aan de kennisgeving bedoeld in artikel 49/1 van het Sociaal Strafwetboek, zonder echter verder te kunnen teruggaan dan de aanvang van de werken die de hoofdelijke aansprakelijke, hetzij rechtstreeks, hetzij via intermediaire aannemers of onderaannemers, heeft laten uitvoeren.
```

### joint-liability-construction-royal-decree-2013-08-17 p-2fc8f4ce92b65fa1747b88b6 (cited by lk-133d59f1-62ad-4916-9fea-162b34de40c2)

```text
Art. 4. Dit besluit treedt in werking op 1 september 2013.
```

### joint-liability-construction-royal-decree-2013-08-17 p-8aa2b635b43ec2060672ff7c (context by lk-133d59f1-62ad-4916-9fea-162b34de40c2)

```text
Art. 5. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 17 augustus 2013.
FILIP
Van Koningswege :
De Minister van Werk,
Mevr. M. DE CONINCK
```

### wage-protection-act-1965 p-477ee77ee1ebe7f5952ea077 (cited by lk-133d59f1-62ad-4916-9fea-162b34de40c2, lk-11c370e7-2006-40c7-83fa-e2c76c81b333)

```text
Art. 35/6/1. [1 Voor de toepassing van deze afdeling wordt verstaan onder :
1° activiteiten in de bouwsector : de werken of diensten vermeld :
- in het koninklijk besluit dat de bevoegdheid bepaalt van het Paritair Comité voor het bouwbedrijf;
- in het koninklijk besluit dat de bevoegdheid bepaalt van respectievelijk het Paritair Comité voor de metaal-, machine- en elektrische bouw, het Paritair Comité voor de schoonmaak, het Paritair Comité voor de stoffering en de houtbewerking en het Paritair Subcomité voor de elektriciens : installatie en distributie, en die tevens worden beschouwd als werken in onroerende staat in de zin van artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde;
2° rechtstreekse contractant : de opdrachtgever, de aannemer en de intermediaire aannemer, hoofdelijk aansprakelijk binnen de beperkingen en voorwaarden vastgesteld door deze afdeling;
3° opdrachtgever : eenieder die aan een aannemer opdracht geeft om tegen een prijs activiteiten in de bouwsector uit te voeren of te doen uitvoeren;
4° aannemer : eenieder die er zich jegens een opdrachtgever rechtstreeks toe verbindt om tegen een prijs activiteiten in de bouwsector uit te voeren of te doen uitvoeren ten voordele van deze opdrachtgever;
5° intermediaire aannemer : iedere onderaannemer ten overstaan van de na hem komende onderaannemer;
6° onderaannemer : eenieder die er zich jegens, naargelang het geval, een aannemer of een intermediaire aannemer rechtstreeks toe verbindt, in welk stadium ook, tegen een prijs activiteiten in de bouwsector uit te voeren of te doen uitvoeren die toevertrouwd zijn aan deze aannemer of deze intermediaire aannemer;
7° inspectie : de ambtenaren die zijn aangewezen om toezicht uit te oefenen op de naleving van deze wet;
8° gemelde werkgever : de tewerkstellende aannemer of de tewerkstellende onderaannemer op wie de in artikel 49/3 van het Sociaal Strafwetboek bedoelde schriftelijke kennisgeving betrekking heeft;
9° verschuldigd loon : het loon dat verschuldigd is aan de werknemer maar dat nog niet werd betaald, noch door zijn werkgever, noch door degene die gehouden is om het te betalen voor rekening van deze werkgever, met uitzondering van de vergoedingen waarop de werknemer recht heeft ingevolge de beëindiging van zijn arbeidsovereenkomst.]1
----------
(1)<Ingevoegd bij W 2016-12-11/03, art. 13, 027; Inwerkingtreding : 30-12-2016>
```

### wage-protection-act-1965 p-08cfdeda32c2e168b23f75e1 (cited by lk-133d59f1-62ad-4916-9fea-162b34de40c2, lk-11c370e7-2006-40c7-83fa-e2c76c81b333)

```text
Art. 35/6/2. [1 In afwijking van afdeling 1 wordt de hoofdelijke aansprakelijkheid van de rechtstreekse contractant in geval van activiteiten in de bouwsector bedoeld in artikel 35/6/3 uitsluitend geregeld door deze afdeling.
De artikelen 1200 tot 1216 van het Burgerlijk Wetboek zijn van toepassing op de door deze afdeling bedoelde hoofdelijke aansprakelijkheid.]1
----------
(1)<Ingevoegd bij W 2016-12-11/03, art. 14, 027; Inwerkingtreding : 30-12-2016>
```

### wage-protection-act-1965 p-d547d9837a930b09b7cb8436 (cited by lk-133d59f1-62ad-4916-9fea-162b34de40c2, lk-11c370e7-2006-40c7-83fa-e2c76c81b333)

```text
Art. 35/6/3. [1 § 1. De opdrachtgever die voor activiteiten in de bouwsector een beroep doet op een aannemer is hoofdelijk aansprakelijk voor de betaling van het loon dat verschuldigd is aan de werknemer die tewerkgesteld wordt door deze aannemer en dat overeenstemt met de arbeidsprestaties die deze werknemer heeft verricht voor die opdrachtgever.
In afwijking van het eerste lid is de opdrachtgever niet hoofdelijk aansprakelijk, indien hij in het bezit is van een schriftelijke verklaring, ondertekend door hem en door zijn aannemer, waarin :
- genoemde opdrachtgever aan zijn aannemer de coördinaten meedeelt van de internetsite van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg waarin de inlichtingen betreffende het verschuldigd loon zijn opgenomen, en;
- de aannemer van genoemde opdrachtgever bevestigt dat hij het verschuldigd loon aan de werknemers van deze aannemer betaalt en zal betalen.
In afwijking van het tweede lid is de opdrachtgever, die voor activiteiten in de bouwsector een beroep doet op een aannemer, hoofdelijk aansprakelijk voor de betaling van het loon dat verschuldigd is aan de werknemer die tewerkgesteld wordt door deze aannemer en dat overeenstemt met de arbeidsprestaties die deze werknemer heeft verricht voor die opdrachtgever en dat overeenstemt met de arbeidsprestaties verricht vanaf het verstrijken van een termijn van 14 werkdagen die aanvangt op het ogenblik waarop deze opdrachtgever kennis heeft van het feit dat zijn aannemer niet het volledig of gedeeltelijk loon betaalt dat verschuldigd is aan de werknemers van dezelfde aannemer. Dergelijke kennis is, onder andere, bewezen wanneer de opdrachtgever in kennis gesteld wordt door de inspectie overeenkomstig artikel 49/3 van het Sociaal Strafwetboek.
Deze paragraaf is niet van toepassing op de opdrachtgever die een natuurlijke persoon is en die activiteiten in de bouwsector uitsluitend voor privédoeleinden laat uitvoeren.
§ 2. De aannemer, bij gebrek aan keten van onderaannemers, of de intermediaire aannemer, in geval van een dergelijke keten, die voor activiteiten in de bouwsector een beroep doen op een onderaannemer zijn hoofdelijk aansprakelijk voor de betaling van het loon dat verschuldigd is aan de werknemer die tewerkgesteld wordt door deze onderaannemer en dat overeenstemt met de arbeidsprestaties die de betrokken werknemer heeft verricht, naargelang het geval, voor die aannemer of voor die intermediaire aannemer.
In afwijking van het eerste lid zijn de aannemer en de intermediaire aannemer niet hoofdelijk aansprakelijk indien zij in het bezit zijn van een schriftelijke verklaring, ondertekend door hen en door hun onderaannemer, waarin :
- naargelang het geval, genoemde aannemer en genoemde intermediaire aannemer aan hun onderaannemer de coördinaten meedelen van de internetsite van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg waarin de inlichtingen betreffende het verschuldigd loon zijn opgenomen, en;
- de onderaannemer van genoemde aannemer of genoemde intermediaire aannemer bevestigt dat hij het verschuldigd loon aan zijn werknemers betaalt en zal betalen.
In afwijking van het tweede lid zijn de aannemer, bij gebrek aan een keten van onderaannemers, en de intermediaire aannemer, in geval van een dergelijke keten, die voor activiteiten in de bouwsector een beroep doen op een onderaannemer, hoofdelijk aansprakelijk voor de betaling van het loon dat verschuldigd is aan de werknemer die tewerkgesteld wordt door deze onderaannemer en dat overeenstemt met de arbeidsprestaties die deze werknemer heeft verricht, naargelang het geval, voor die aannemer of voor die intermediaire aannemer en dat overeenstemt met de arbeidsprestaties verricht vanaf het verstrijken van een termijn van 14 werkdagen die aanvangt op het ogenblik waarop zij kennis hebben van het feit dat hun onderaannemer niet het volledige of gedeeltelijke loon betaalt dat verschuldigd is aan deze werknemer. Dergelijke kennis is, onder andere, bewezen wanneer de aannemer en de intermediaire aannemer in kennis gesteld worden door de inspectie overeenkomstig artikel 49/3 van het Sociaal Strafwetboek.
§ 3. Voor de toepassing van de artikelen 3 tot 6, 10, 13 tot 16, 18 en 23, worden de hoofdelijk aansprakelijke personen, bedoeld in dit artikel, gelijkgesteld met de werkgever.]1
----------
(1)<Ingevoegd bij W 2016-12-11/03, art. 15, 027; Inwerkingtreding : 30-12-2016>
```

### joint-liability-construction-royal-decree-2013-08-17 p-00f67f60fe9ea0b1d7dcd3a6 (context by lk-133d59f1-62ad-4916-9fea-162b34de40c2)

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
Dossiernummer : 2013081718
Naar boven
Naar boven
```

### joint-liability-construction-royal-decree-2013-08-17 p-5b4d24ed97a4e2b2c0e96332 (cited by lk-133d59f1-62ad-4916-9fea-162b34de40c2)

```text
Titel
2013204386
17 AUGUSTUS 2013. - Koninklijk besluit tot uitvoering van de artikelen 35/1 en 35/3 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers met betrekking tot de hoofdelijke aansprakelijkheid voor de betaling van het loon in het kader van bepaalde activiteiten uitgevoerd in de bouwsector
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 28 augustus 2013
Nummer: 2013204386
bladzijde: 56750
Dossiernummer: 2013-08-17/18
Inwerkingtreding : 1 september 2013
```

### joint-liability-construction-royal-decree-2013-08-17 p-515dc08a8c6c9ccecd28a31a (context by lk-133d59f1-62ad-4916-9fea-162b34de40c2)

```text
Inhoudstafel
```

### wage-protection-act-1965 p-eca5808de5888934ed7d9daf (cited by lk-11c370e7-2006-40c7-83fa-e2c76c81b333)

```text
Art. 35/6/4. [1 De gemelde werkgever plakt een afschrift van de in artikel 49/3 van het Sociaal Strafwetboek bedoelde schriftelijke kennisgeving aan op de plaats bedoeld in genoemd artikel 49/3.
De hoofdelijk aansprakelijke personen bedoeld in de artikelen 35/6/1 tot 35/6/3 plakken, op de plaats bedoeld in artikel 49/3 van hetzelfde Wetboek, een afschrift van de ontvangen kennisgeving aan, indien de gemelde werkgever de aanplakking bedoeld in het eerste lid van dit artikel niet heeft verricht.]1
----------
(1)<Ingevoegd bij W 2016-12-11/03, art. 16, 027; Inwerkingtreding : 30-12-2016>
```

### wage-protection-act-1965 p-86e701ad5c57d198f3e831a4 (context by lk-11c370e7-2006-40c7-83fa-e2c76c81b333)

```text
Art. 35/6/5. [1 De volgende organisaties kunnen in de rechtsgeschillen waartoe de toepassing van deze afdeling aanleiding kan geven, in rechte optreden ter verdediging van de rechten van de werknemers, met toestemming van deze laatsten :
1° de representatieve werknemers- en werkgeversorganisaties, bedoeld in artikel 3 van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
2° de representatieve vakorganisaties bedoeld in de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel;
3° de representatieve vakorganisaties in het aangewezen orgaan van vakbondsoverleg voor de administraties, diensten of instellingen waarop de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel niet van toepassing is;
Het optreden van deze organisaties doet geen afbreuk aan het recht van de werknemers om zelf op te treden, zich bij de vordering aan te sluiten of in het geding tussen te komen.]1
----------
(1)<Ingevoegd bij W 2016-12-11/03, art. 17, 027; Inwerkingtreding : 30-12-2016>
Afdeling 1/2. [1 - Bijzondere regeling die uitsluitend betrekking heeft op de hoofdelijke aansprakelijkheid in geval van werkzaamheden in de verhuissector]1
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 149, 036; Inwerkingtreding : 01-07-2025>
```

### wage-protection-act-1965 p-76657260942f455ee2aa99c3 (context by lk-11c370e7-2006-40c7-83fa-e2c76c81b333)

```text
Art. 35/7. [1 Voor de toepassing van deze afdeling wordt verstaan onder :
1° onderdaan van een derde land : eenieder die geen burger van de Unie is in de zin van artikel 17, § 1, van het Verdrag tot oprichting van de Europese Gemeenschap, en die geen persoon is die onder het Gemeenschapsrecht inzake vrij verkeer valt, als bepaald in artikel 2, punt 5, van de Schengengrenscode;
2° illegaal verblijf : de aanwezigheid op het grondgebied van een vreemdeling die niet of niet langer voldoet aan de voorwaarden voor de toegang tot en het verblijf op het grondgebied;
3° opdrachtgever : elke natuurlijke persoon of rechtspersoon die opdracht geeft om tegen een prijs activiteiten uit te voeren of te laten uitvoeren;
4° aannemer : elke natuurlijke persoon of rechtspersoon die er zich toe verbindt om tegen een prijs voor een opdrachtgever activiteiten uit te voeren of te laten uitvoeren;
5° hoofdaannemer : de aannemer die, in een keten van onderaannemers, geen intermediaire aannemer is;
6° intermediaire aannemer : iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
7° onderaannemer : elke natuurlijke persoon of rechtspersoon die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, de aan de aannemer toevertrouwde activiteit of een onderdeel ervan tegen een prijs uit te voeren of te laten uitvoeren;
8° inspectie : de sociaal inspecteurs bedoeld in artikel 17 van het Sociaal Strafwetboek;
9° gemelde werkgever : de tewerkstellende aannemer of onderaannemer, waarop de in artikel 49/2 van het Sociaal Strafwetboek bedoelde schriftelijke kennisgeving in de zin van artikel 49/2 van het Sociaal Strafwetboek betrekking heeft;
10° nog verschuldigd loon : het loon dat verschuldigd is aan de illegaal verblijvende onderdaan van een derde land door zijn werkgever maar die nog niet door deze werkgever werd betaald, met uitzondering van de vergoedingen waarop deze illegaal verblijvende onderdaan van een derde land recht heeft ingevolge de beëindiging van de arbeidsovereenkomst.]1
----------
(1)<Ingevoegd bij W 2013-02-11/13, art. 21, 023; Inwerkingtreding : 04-03-2013>
```

### wage-protection-act-1965 p-71ad8c03c400db214f5238df (cited by lk-11c370e7-2006-40c7-83fa-e2c76c81b333)

```text
Art. 35/8.[1 In afwijking van de afdelingen 1, 1/1 en 1/2 van dit hoofdstuk, wordt de hoofdelijke aansprakelijkheid in geval van tewerkstelling van een illegaal verblijvende onderdaan van een derde land in België door deze afdeling geregeld.
De artikelen 5.160 tot 5.165 van het Burgerlijk Wetboek zijn van toepassing op de door deze afdeling bedoelde hoofdelijke aansprakelijkheid.
Voor de toepassing van de artikelen 3 tot 6, 10, 13 tot 15, 16, 18 en 23 van deze wet wordt de hoofdelijk aansprakelijke gelijkgesteld met de werkgever.
De post- of banktaks mag door de hoofdelijk aansprakelijke bedoeld in deze afdeling niet worden afgetrokken van het nog verschuldigd loon.]1
----------
(1)<W 2024-05-15/19, art. 158, 036; Inwerkingtreding : 01-07-2025>
Afdeling 3. [1 - Databank voor de controle op loonschulden]1
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 159, 036; Inwerkingtreding : 01-07-2025>
```

### wage-protection-act-1965 p-e372d16a9321f75c2874ce2b (cited by lk-11c370e7-2006-40c7-83fa-e2c76c81b333)

```text
Art. 35/9. [1 De aannemer, buiten het kader van een keten van onderaannemers, of de intermediaire aannemer, in het kader van dergelijke keten, zijn hoofdelijk aansprakelijk voor de betaling van het door hun rechtstreekse onderaannemer nog verschuldigd loon.
In afwijking van het eerste lid zijn de aannemer en de intermediaire aannemer niet hoofdelijk aansprakelijk, indien zij in het bezit zijn van een schriftelijke verklaring waarin hun rechtstreekse onderaannemer bevestigt dat hij geen illegaal verblijvende onderdanen van derde landen tewerkstelt en zal tewerkstellen.
In afwijking van het tweede lid zijn de aannemer en de intermediaire aannemer hoofdelijk aansprakelijk vanaf het ogenblik dat zij op de hoogte zijn van het feit dat hun rechtstreekse onderaannemer een of meerdere illegaal verblijvende onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de in artikel 49/2 van het Sociaal Strafwetboek bedoelde kennisgeving zijn.]1
----------
(1)<Ingevoegd bij W 2013-02-11/13, art. 23, 023; Inwerkingtreding : 04-03-2013>
```

### wage-protection-act-1965 p-daf4d9b19afc56b01a79c150 (context by lk-11c370e7-2006-40c7-83fa-e2c76c81b333)

```text
Art. 35/10. [1 In geval van een keten van onderaannemers zijn de hoofdaannemer en intermediaire aannemer die op de hoogte zijn van het feit dat hun onrechtstreekse onderaannemer een of meerdere illegaal verblijvende onderdanen van derde landen tewerkstelt, hoofdelijk aansprakelijk voor de betaling van het door hun onrechtstreekse onderaannemer nog verschuldigd loon dat betrekking heeft op de arbeidsprestaties verricht in hun voordeel vanaf het ogenblik dat zij op de hoogte waren van voormeld feit. Het bewijs van dergelijke kennis kan de in artikel 49/2 van het Sociaal Strafwetboek bedoelde kennisgeving zijn.]1
----------
(1)<Ingevoegd bij W 2013-02-11/13, art. 24, 023; Inwerkingtreding : 04-03-2013>
```

### wage-protection-act-1965 p-3c7653b30a5a60bb8d515d90 (cited by lk-11c370e7-2006-40c7-83fa-e2c76c81b333)

```text
Art. 35/11. [1 § 1. De opdrachtgever die op de hoogte is van het feit dat zijn aannemer een of meerdere illegaal verblijvende onderdanen van derde landen tewerkstelt, is, buiten het kader van een onderaanneming, hoofdelijk aansprakelijk voor de betaling van het door zijn aannemer nog verschuldigd loon dat betrekking heeft op de arbeidsprestaties verricht vanaf het ogenblik dat hij op de hoogte was van voormeld feit en gepresteerd in het kader van zijn overeenkomst met deze aannemer. Het bewijs van dergelijke kennis kan de in artikel 49/2 van het Sociaal Strafwetboek bedoelde kennisgeving zijn.
De opdrachtgever die op de hoogte is van het feit dat de na zijn aannemer rechtstreeks of onrechtstreeks komende onderaannemer een of meerdere illegaal verblijvende onderdanen van derde landen tewerkstelt, is, in het kader van een onderaanneming, hoofdelijk aansprakelijk voor de betaling van het door voormelde onderaannemer nog verschuldigd loon dat betrekking heeft op de arbeidsprestaties verricht in zijn voordeel vanaf het ogenblik dat hij op de hoogte was van voormeld feit. Het bewijs van dergelijke kennis kan de in artikel 49/2 van het Sociaal Strafwetboek bedoelde kennisgeving zijn.
§ 2. Paragraaf 1 is niet van toepassing op de opdrachtgever - natuurlijke persoon die activiteiten uitsluitend voor privédoeleinden laat uitvoeren.]1
----------
(1)<Ingevoegd bij W 2013-02-11/13, art. 25, 023; Inwerkingtreding : 04-03-2013>
```

### wage-protection-act-1965 p-777fb6514578df9cc50e45a4 (context by lk-11c370e7-2006-40c7-83fa-e2c76c81b333)

```text
Art. 35/12. [1 De gemelde werkgever plakt een afschrift van de in artikel 49/2 van het Sociaal Strafwetboek bedoelde schriftelijke kennisgeving aan op de plaats bedoeld in artikel 49/2, vierde lid, 3°.
De hoofdelijk aansprakelijke bedoeld in de artikelen 35/9 tot 35/11 plakt, op de plaats bedoeld in artikel 49/2 van hetzelfde Wetboek, een afschrift van de ontvangen kennisgeving aan, indien de gemelde werkgever de aanplakking bedoeld in het eerste lid niet heeft verricht.]1
----------
(1)<Ingevoegd bij W 2013-02-11/13, art. 26, 023; Inwerkingtreding : 04-03-2013>
```

### welfare-act-1996 p-339778fe3192c901481f11f3 (context by lk-35dba91e-200a-4627-ae4d-00bff61477f4)

```text
Art. 31. De werkgever is er toe gehouden alle maatregelen vastgesteld ter uitvoering van de artikelen 23,5° en 24 na te leven en te doen naleven door zijn werknemers.
Afdeling 4. [1 - Aanwezigheidsregistratiesysteem]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 6, 026; Inwerkingtreding : 01-01-2014
```

### welfare-act-1996 p-d03fc06e3dd6188a0260f476 (cited by lk-35dba91e-200a-4627-ae4d-00bff61477f4)

```text
Art. 31bis.[1 § 1. Deze afdeling is van toepassing op :
1° de werkgevers bedoeld in artikel 2, § 1, en de daarmee gelijkgestelde personen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;
2° de werknemers en de daarmee gelijkgestelde personen bedoeld in artikel 2, § 1, tweede lid, die opdrachten uitvoeren voor de in 1° bedoelde werkgevers;
3° de zelfstandigen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;
4° de bouwdirectie belast met het ontwerp, zoals gedefinieerd in artikel 3, § 1, 8° ;
5° de bouwdirectie belast met de uitvoering, zoals gedefinieerd in artikel 3, § 1, 9° ;
6° de bouwdirectie belast met de controle op de uitvoering, zoals gedefinieerd in artikel 3, § 1, 10° ;
7° de coördinator inzake veiligheid en gezondheid tijdens de uitwerkingsfase van het ontwerp van het bouwwerk, zoals gedefinieerd in artikel 3, § 1, 12° ;
8° de coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk, zoals gedefinieerd in artikel 3, § 1, 13°.
De aannemer die de aangifte moet doen met toepassing van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, wordt, voor de toepassing van deze afdeling, gelijkgesteld met de bouwdirectie belast met de uitvoering.
§ 2. Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro.
Voor de toepassing van deze afdeling wordt onder tijdelijke of mobiele bouwplaats verstaan : elke plaats waar de werken bedoeld in artikel 30bis, § 1, 1°, a) van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden uitgevoerd.
De Koning kan het bedrag bedoeld in het eerste lid wijzigen.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 7, 026; Inwerkingtreding : 01-04-2014>
(2)<KB 2016-02-15/04, art. 1, 033; Inwerkingtreding : 01-03-2016>
```

### welfare-act-1996 p-fee3bfac3d569f2235fc79c7 (context by lk-35dba91e-200a-4627-ae4d-00bff61477f4)

```text
Art. 31ter.[1 § 1. Voor elke tijdelijke of mobiele bouwplaats wordt de aanwezigheid van elke natuurlijke persoon, zoals bepaald in artikel 31bis, § 1, eerste lid, geregistreerd :
1° door middel van een elektronisch aanwezigheidsregistratiesysteem, hierna het registratiesysteem genoemd, of;
2° door een andere automatische registratiewijze te gebruiken of ter beschikking te stellen van hun onderaannemers, indien dit apparaat gelijkwaardige waarborgen biedt als het registratiesysteem bedoeld in 1° en het bewijs geleverd wordt dat de personen die zich aanbieden op de tijdelijke of mobiele bouwplaats daadwerkelijk worden geregistreerd.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de gelijkwaardige waarborgen waaraan de in het eerste lid, 2° bedoelde registratie ten minste moet beantwoorden.
Het registratiesysteem, bedoeld in het eerste lid, 1°, omvat :
1° een gegevensbank : de gegevensbank beheerd door de overheid die bepaalde gegevens verzamelt met het oog op de controle en de exploitatie van deze gegevens;
2° een registratieapparaat : het apparaat waarin de gegevens kunnen geregistreerd worden en dat toelaat om deze gegevens door te zenden naar de gegevensbank of een systeem dat toelaat om de voormelde gegevens te registreren en door te zenden naar de gegevensbank;
3° een registratiemiddel : het middel dat elke natuurlijke persoon moet gebruiken om zijn identiteit te bewijzen bij de registratie.
§ 2. Het registratiesysteem bedoeld in § 1, eerste lid, 1°, en de registratiewijze, bedoeld in § 1, eerste lid, 2°, geeft de volgende gegevens weer :
1° de identificatiegegevens van de natuurlijke persoon;
2° al naargelang het geval, het adres of de geografische omschrijving van de ligging van de tijdelijke of mobiele bouwplaats;
3° de hoedanigheid waarin een natuurlijke persoon prestaties verricht op de tijdelijke of mobiele bouwplaats;
4° de identificatiegegevens van de werkgever, wanneer de natuurlijke persoon een werknemer is;
5° [4 wanneer de natuurlijke persoon een zelfstandige of een helper is, het ondernemingsnummer van diens onderneming of van de onderneming die hij helpt;]4
6° [4 het tijdstip van de registratie van elke aankomst op de tijdelijke of mobiele bouwplaats en dat van elk vertrek van de tijdelijke of mobiele bouwplaats;]4
[4 7° het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007 tot uitvoering van het artikel 53 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk.]4
De gegevens bedoeld in dit artikel zijn sociale gegevens van persoonlijke aard als bedoeld in artikel 2, eerste lid, 6°, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid.
De gegevens worden doorgestuurd naar een gegevensbank die bijgehouden wordt door de door de Koning aangeduide overheid.
De Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg is de [2 verwerkingsverantwoordelijke zoals bedoeld in artikel 4, 7), van de verordening 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG (algemene verordening gegevensbescherming)]2.
Het registratiesysteem waarborgt dat de gegevens niet meer onmerkbaar gewijzigd kunnen worden na het doorsturen ervan en dat hun integriteit gehandhaafd wordt.
```

### welfare-act-1996 p-95ec4dea753830ad44beb6ad (context by lk-35dba91e-200a-4627-ae4d-00bff61477f4, lk-20cffc52-5887-45ff-84c7-ec9fce35f550)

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
Dossiernummer : 1996080400
Naar boven
Naar boven
```

### welfare-act-1996 p-39fcd8bccb18fe1c8f5a7e0f (cited by lk-35dba91e-200a-4627-ae4d-00bff61477f4, lk-20cffc52-5887-45ff-84c7-ec9fce35f550)

```text
Titel
1996012650
4 AUGUSTUS 1996. - Wet betreffende het welzijn van de werknemers bij de uitvoering van hun werk. (NOTA 1 : art. 3; 31bis tot en met 31septies gewijzigd in de toekomst bij W 2012-12-27/12, art. 2 tot en met 10, 026; Inwerkingtreding : onbepaald . Artikelen 2 tot en met 10 ingetrokken door W 2013-12-08/07, art. 15; Inwerkingtreding : 20-12-2013)(NOTA : Raadpleging van vroegere versies vanaf 18-09-1996 en tekstbijwerking tot 01-06-2026)
Bron: Tewerkstelling en Arbeid
Publicatie: 18 september 1996
Nummer: 1996012650
bladzijde: 24309
Dossiernummer: 1996-08-04/00
Inwerkingtreding : 1 oktober 1996
Deze tekst heeft de volgende teksten gewijzigd:
1971063001 1952061001 1919091501
50 gearchiveerde versies
276 uitvoeringbesluiten
```

### welfare-act-1996 p-f78f250008fe7a10c8500c44 (context by lk-35dba91e-200a-4627-ae4d-00bff61477f4, lk-20cffc52-5887-45ff-84c7-ec9fce35f550)

```text
Inhoudstafel
```

### welfare-act-1996 p-d36f570791911ad6de31d364 (context by lk-abe9260f-9ebf-4edb-a146-28a8d02c5460)

```text
Art. 32/1. [1 Voor de toepassing van deze wet wordt verstaan onder psychosociale risico's op het werk : de kans dat een of meerdere werknemers psychische schade ondervinden die al dan niet kan gepaard gaan met lichamelijke schade, ten gevolge van een blootstelling aan de elementen van de arbeidsorganisatie, de arbeidsinhoud, de arbeidsvoorwaarden, de arbeidsomstandigheden en de interpersoonlijke relaties op het werk, waarop de werkgever een impact heeft en die objectief een gevaar inhouden.]1
----------
(1)<Ingevoegd bij W 2014-02-28/21, art. 7, 029; Inwerkingtreding : 01-09-2014>
Onderafdeling 2. [1 - Preventiemaatregelen.]1
----------
(1)<Ingevoegd bij W 2014-02-28/21, art. 8, 029; Inwerkingtreding : 01-09-2014>
```

### welfare-act-1996 p-5e717e14219e1bcf5d6c37db (cited by lk-abe9260f-9ebf-4edb-a146-28a8d02c5460)

```text
Art. 32/2. [1 § 1. De werkgever identificeert de situaties die aanleiding kunnen geven tot psychosociale risico's op het werk en hij bepaalt en evalueert de risico's ervan.
Hij houdt inzonderheid rekening met situaties die aanleiding kunnen geven tot stress op het werk, geweld, pesterijen of ongewenst seksueel gedrag op het werk.
§ 2. De werkgever neemt, met toepassing van de algemene preventiebeginselen bedoeld in artikel 5 en voor zover hij een impact heeft op het gevaar, de nodige preventiemaatregelen om de situaties en handelingen die aanleiding kunnen geven tot psychosociale risico's op het werk te voorkomen, om de schade te voorkomen of om deze te beperken.
De preventiemaatregelen die minimaal toegepast worden op psychosociale risico's op het werk zijn deze bepaald bij artikel 32quater, derde lid. Met uitzondering van de procedures worden zij vastgesteld na advies van het Comité.
In het kader van de maatregelen bedoeld in het tweede lid stelt de werkgever procedures vast die rechtstreeks toegankelijk zijn voor de werknemer die meent schade te ondervinden in de zin van artikel 32/1, en waardoor hij :
a) een informele psychosociale interventie kan vragen aan de vertrouwenspersoon of aan de preventieadviseur bedoeld in artikel 32sexies die er in bestaat op een informele wijze te zoeken naar een oplossing door middel van gesprekken, een interventie bij een derde of een verzoening;
b) een formele psychosociale interventie kan vragen aan de preventieadviseur bedoeld in artikel 32sexies, § 1, die er in bestaat aan de werkgever te vragen om de gepaste collectieve en individuele maatregelen te nemen op basis van een analyse van de specifieke arbeidssituatie van de verzoeker en op basis van de voorstellen van maatregelen, die werden gedaan door deze preventieadviseur en die opgenomen zijn in een advies waarvan de inhoud wordt bepaald door de Koning.
Deze procedures worden vastgesteld, na akkoord van het Comité overeenkomstig artikel 32quater, vierde tot zesde lid, en zijn, in voorkomend geval, in overeenstemming met collectieve arbeidsovereenkomsten die algemeen verbindend zijn verklaard bij koninklijk besluit.
Deze procedures doen geen afbreuk aan de mogelijkheid voor de werknemers om zich rechtstreeks te wenden tot de werkgever, een lid van de hiërarchische lijn, een lid van het Comité of de vakbondsafvaardiging met het oog op het bekomen van een interventie van deze personen.
§ 3. De preventieadviseur bedoeld in artikel 32sexies, § 1, weigert de indiening van het verzoek tot formele psychosociale interventie bedoeld in § 2, derde lid, b), wanneer de toestand die de werknemer beschrijft kennelijk geen psychosociale risico's op het werk inhoudt zoals gedefinieerd in artikel 32/1.
Wanneer een verzoek tot formele psychosociale interventie die geen betrekking heeft op feiten van geweld, pesterijen of ongewenst seksueel gedrag op het werk hoofdzakelijk betrekking heeft op risico's die een collectief karakter vertonen, brengt de preventieadviseur de werkgever hiervan, na overleg met de werknemer, op de hoogte opdat deze werkgever de nodige collectieve maatregelen zou treffen.
Bij de werkgevers waar er een Comité is opgericht of een vakbondsafvaardiging aanwezig is, treft de werkgever deze maatregelen na overleg in deze organen.
Indien de werkgever geen collectieve maatregelen treft binnen de termijn bepaald door de Koning of indien de werknemer meent dat deze niet aangepast zijn aan zijn individuele situatie, onderzoekt de preventieadviseur het verzoek en verstrekt hij aan de werkgever het advies bedoeld in § 2, derde lid, b).
De bepalingen van het tweede tot vierde lid doen geen afbreuk aan de verplichting voor de preventieadviseur om aan de werkgever maatregelen, die een bewarend karakter kunnen hebben, voor te stellen die tot doel hebben de risico's die een individueel karakter vertonen te ondervangen met het oog op het beperken van schade aan de fysieke en psychische integriteit van de werknemer die het verzoek heeft ingediend.
§ 4. De werkgever neemt de geschikte preventiemaatregelen om het gevaar dat voortvloeit uit een specifieke arbeidssituatie uit te schakelen en om de schade die hieruit voortvloeit te voorkomen of te beperken voor zover hij een impact heeft op het gevaar.
§ 5. De Koning kan de voorwaarden en de nadere regels betreffende de risicoanalyse, de preventiemaatregelen en de procedures vaststellen.]1
----------
(1)<Ingevoegd bij W 2014-02-28/21, art. 9, 029; Inwerkingtreding : 01-09-2014>
Afdeling 2. [1 - Bijzondere bepalingen betreffende geweld, pesterijen en ongewenst seksueel gedrag op het werk.]1
----------
```

### welfare-act-1996 p-bb4e7f7beed70527d71dfcf8 (context by lk-abe9260f-9ebf-4edb-a146-28a8d02c5460)

```text
(1)<Ingevoegd bij W 2014-02-28/21, art. 10, 029; Inwerkingtreding : 01-09-2014>
Onderafdeling 1. [1 - Algemene bepaling en definitie.]1
----------
(1)<Ingevoegd bij W 2014-02-28/21, art. 11, 029; Inwerkingtreding : 01-09-2014>
```

### wellbeing-at-work-code-2017 p-d51a0a5d995708aa67049f5a (context by lk-abe9260f-9ebf-4edb-a146-28a8d02c5460)

```text
Art. I.3-8. Naast de mogelijkheid zich rechtstreeks te wenden tot de werkgever, de leden van de hi�rarchische lijn, een lid van het Comit� of een vakbondsafgevaardigde, kan de werknemer die meent psychische schade te ondervinden, die al dan niet kan gepaard gaan met lichamelijke schade, ten gevolge van psychosociale risico's op het werk, waaronder inzonderheid geweld, pesterijen of ongewenst seksueel gedrag op het werk, een beroep doen op de interne procedure bedoeld in dit hoofdstuk.
In het kader van deze procedure treft de werkgever, voor zover hij een impact heeft op het gevaar, de geschikte preventiemaatregelen om een einde te maken aan de schade, in toepassing van de algemene preventiebeginselen bedoeld in artikel 5, � 1 van de wet.
```

### wellbeing-at-work-code-2017 p-290dd9dc39ebb8138a69925a (cited by lk-abe9260f-9ebf-4edb-a146-28a8d02c5460)

```text
Art. I.3-9.De interne procedure maakt het mogelijk dat de werknemer bij de vertrouwenspersoon of de preventieadviseur psychosociale aspecten, volgens de nadere regels bepaald bij dit hoofdstuk, een verzoek indient tot :
a) hetzij een informele psychosociale interventie;
b) hetzij een formele psychosociale interventie.
De preventieadviseur psychosociale aspecten en de vertrouwenspersoon kunnen betrokken worden bij de concrete uitwerking van deze procedure.
Deze nadere regels dienen binnen de onderneming of de instelling het voorwerp uit te maken van een akkoord van het Comit� overeenkomstig artikel 32/2, � 2, vierde lid van de wet. Indien geen akkoord wordt bereikt, vraagt de werkgever het advies van de met het toezicht belaste ambtenaar.
De ambtenaar hoort de betrokken partijen en poogt de standpunten met elkaar te verzoenen. Indien geen verzoening wordt bereikt, verstrekt deze ambtenaar een advies waarvan [1 bij aangetekende zending]1 kennis wordt gegeven aan de werkgever. De werkgever stelt het Comit� in kennis van het advies van deze ambtenaar binnen een termijn van dertig dagen vanaf de kennisgeving en neemt een beslissing overeenkomstig artikel 32/2, � 2, vierde lid van de wet.
----------
(1)<KB 2024-05-12/20, art. 9, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-46964683efc83e029d17e7af (context by lk-abe9260f-9ebf-4edb-a146-28a8d02c5460)

```text
Art. I.3-10. � 1. De werknemers moeten de mogelijkheid hebben om de vertrouwenspersoon of de preventieadviseur psychosociale aspecten te kunnen raadplegen tijdens de werkuren.
Indien de gewone arbeidstijdregeling die van toepassing is bij de werkgever het onmogelijk maakt dat de werknemer de vertrouwenspersoon of de preventieadviseur psychosociale aspecten kan raadplegen tijdens de werkuren, mag deze raadpleging ook buiten deze werkuren gebeuren, indien dit wordt voorzien door een collectieve arbeidsovereenkomst of, bij ontstentenis, het arbeidsreglement.
In beide gevallen wordt de tijd besteed aan de raadpleging van de vertrouwenspersoon of de preventieadviseur psychosociale aspecten beschouwd als arbeidstijd.
� 2. De verplaatsingskosten die werden gemaakt om zich te begeven naar de vertrouwenspersoon of de preventieadviseur psychosociale aspecten zijn ten laste van de werkgever, ongeacht het moment waarop de raadpleging plaatsvond.
Afdeling 2. - Fase voorafgaand aan een verzoek tot psychosociale interventie
```

### welfare-act-1996 p-47d32bb0be6942b3ad2b5560 (context by lk-ad39a87c-0b17-4b3e-ac57-3137e00f823a)

```text
Art. 32ter.<ingevoegd bij W 2002-06-11/31, art. 5; Inwerkingtreding : 01-07-2002> Voor de toepassing van deze wet wordt verstaan onder :
1° (geweld op het werk : elke feitelijkheid waarbij een werknemer of een andere persoon waarop [1 deze afdeling]1 van toepassing is psychisch of fysiek wordt bedreigd of aangevallen bij de uitvoering van het werk); <W 2007-01-10/33, art. 4, a), 015; Inwerkingtreding : 16-06-2007>
2° (pesterijen op het werk [1 een onrechtmatig geheel van meerdere gelijkaardige of uiteenlopende gedragingen]1, buiten of binnen de onderneming of instelling, die plaats hebben gedurende een bepaalde tijd, die tot doel of gevolg hebben dat de persoonlijkheid, de waardigheid of de fysieke of psychische integriteit van een werknemer of een andere persoon waarop [1 deze afdeling]1 van toepassing is bij de uitvoering van zijn werk wordt aangetast, dat zijn betrekking in gevaar wordt gebracht of dat een bedreigende, vijandige, beledigende, vernederende of kwetsende omgeving wordt gecreëerd en die zich inzonderheid uiten in woorden, bedreigingen, handelingen, gebaren of eenzijdige geschriften [2 ...]2; <W 2007-01-10/33, art. 4, b, 015; Inwerkingtreding : 16-06-2007>
3° [2 ongewenst seksueel gedrag op het werk: elke vorm van ongewenst verbaal, non-verbaal of fysiek gedrag met een seksuele connotatie dat als doel of gevolg heeft dat de waardigheid van een persoon wordt aangetast, in het bijzonder wanneer een bedreigende, vijandige, beledigende, vernederende of kwetsende omgeving wordt gecreëerd.]2
[2 Geweld op het werk en pesterijen op het werk kunnen inzonderheid verband houden met leeftijd, burgerlijke staat, geboorte, vermogen, geloof of levensbeschouwing, politieke overtuiging, syndicale overtuiging, taal, huidige of toekomstige gezondheidstoestand, een handicap, een fysieke of genetische eigenschap, sociale afkomst, nationaliteit, zogenaamd ras, huidskleur, afkomst, nationale of etnische afstamming, geslacht, seksuele geaardheid, genderidentiteit, genderexpressie, sekse-kenmerken, zwangerschap, bevalling, geven van borstvoeding, moederschap, adoptie, medisch begeleide voortplanting, geslachtsverandering, vader- en meemoederschap.]2
Alle functiebenamingen die gebruikt worden in dit hoofdstuk, zoals die van preventieadviseur of vertrouwenspersoon hebben zowel op vrouwen als op mannen betrekking.
(Voor zover de [1 pesterijen of het geweld op het werk verband houden met]1 godsdienst of overtuiging, handicap, leeftijd, seksuele geaardheid, geslacht, ras of etnische afstamming zijn de bepalingen van dit hoofdstuk de omzetting in Belgisch recht van :
1° de richtlijn 2000/78/EG van 27 november 2000 tot instelling van een algemeen kader voor gelijke behandeling in arbeid en beroep;
2° de richtlijn 2000/43/EG van 29 juni 2000 houdende toepassing van het beginsel van gelijke behandeling van personen ongeacht ras of etnische afstamming;
3° [1 de Richtlijn 2006/54/EG van het Europees Parlement en de Raad van 5 juli 2006 betreffende de toepassing van het beginsel van gelijke kansen en gelijke behandeling van mannen en vrouwen in arbeid en beroep.]1
----------
(1)<W 2014-02-28/21, art. 13, 029; Inwerkingtreding : 01-09-2014>
(2)<W 2023-04-07/29, art. 12, 045; Inwerkingtreding : 01-06-2023>
Onderafdeling 2. [1 Bijzondere preventiemaatregelen.]1
----------
(1)<W 2014-02-28/21, art. 14, 029; Inwerkingtreding : 01-09-2014>
```

### welfare-act-1996 p-a75689f3439282e2db48e93c (cited by lk-ad39a87c-0b17-4b3e-ac57-3137e00f823a)

```text
Art. 32quater.<ingevoegd bij W 2002-06-11/31, art. 5; Inwerkingtreding : 01-07-2002> [1 ...]1 (De werkgever bepaalt in toepassing van de algemene preventiebeginselen bedoeld in artikel 5 welke maatregelen moeten getroffen worden om geweld, pesterijen en ongewenst seksueel gedrag op het werk te voorkomen.
Hij stelt deze preventiemaatregelen vast op grond van een risicoanalyse en rekening houdend met de aard van de activiteiten en de grootte van de onderneming.
De in het tweede lid bedoelde maatregelen zijn ten minste :
1° materiële en organisatorische maatregelen waardoor geweld, pesterijen en ongewenst seksueel gedrag op het werk, kunnen worden voorkomen;
2° de procedures van toepassing, wanneer er een melding gebeurt van feiten en die inzonderheid betrekking hebben op :
a) het onthaal en de adviesverlening aan de personen die verklaren het voorwerp te zijn van geweld, pesterijen of ongewenst seksueel gedrag op het werk;
b) de nadere regels volgens welke deze personen een beroep kunnen doen op de preventieadviseur [1 bedoeld in artikel 32sexies, § 1 en de vertrouwenspersoon;]1
c) de snelle en volledig onpartijdige interventie van de vertrouwenspersoon en de preventieadviseur;
d) de wedertewerkstelling van de werknemers die verklaard hebben het voorwerp te zijn geweest van geweld, pesterijen of ongewenst seksueel gedrag op het werk en de begeleiding van deze personen naar aanleiding van hun wedertewerkstelling.
3° de specifieke maatregelen ter bescherming van de werknemers die bij de uitvoering van hun werk in contact komen met de andere dan de bij artikel 2, § 1 bedoelde personen [1 ...]1;
4° de verplichtingen van de hiërarchische lijn in de voorkoming van feiten van geweld, pesterijen en ongewenst seksueel gedrag op het werk;
5° de voorlichting en de opleiding van de werknemers;
6° de voorlichting van het comité.
De in het derde lid bedoelde maatregelen worden getroffen, na advies van het comité, met uitzondering van de maatregelen bedoeld in 2°, die worden vastgesteld na akkoord van het comité.
Indien geen akkoord wordt bereikt vraagt de werkgever, onder de voorwaarden en volgens de nadere regels bepaald door de Koning, het advies van de met het toezicht belaste ambtenaar bedoeld in artikel 80.
Onverminderd de toepassing van de bepalingen tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel, kan de werkgever, indien ingevolge het in het vijfde lid bedoelde advies, nog geen akkoord wordt bereikt, de maatregelen treffen, voor zover ten minste twee derden van de leden-vertegenwoordigers van de personeelsleden binnen het comité hun akkoord geven.) <W 2007-01-10/33, art. 5, 015; Inwerkingtreding : 16-06-2007>
§ 2. [1 ...]1
----------
(1)<W 2014-02-28/21, art. 15, 029; Inwerkingtreding : 01-09-2014>
```

### welfare-act-1996 p-7539432177eda8ac7b5ef42b (context by lk-ad39a87c-0b17-4b3e-ac57-3137e00f823a)

```text
Art. 32quinquies. <W 2007-01-10/33, art. 6, 015; Inwerkingtreding : 16-06-2007> De werkgever waakt er over dat de werknemers die, bij de uitvoering van hun werk, het voorwerp zijn geweest van een daad van geweld, gepleegd door andere personen dan deze bedoeld in artikel 2, § 1, van de wet en die zich op de arbeidsplaats bevinden, een passende psychologische ondersteuning krijgen van gespecialiseerde diensten of instellingen.
Onverminderd de toepassing van andere wettelijke bepalingen, draagt de werkgever de kosten van de in het eerste lid bedoelde maatregel.
De Koning kan de grenzen bepalen waarbinnen de in het tweede lid bedoelde kosten ten laste zijn van de werkgever.
```

### welfare-act-1996 p-57dd32c82ed377bc09aa8948 (context by lk-dfb19eb9-ba4a-42c9-9c81-237b8a10471d)

```text
Art. 32duodecies.<ingevoegd bij W 2002-06-11/31, art. 5; Inwerkingtreding : 01-07-2002> Ter verdediging van de rechten van de personen op wie [2 deze afdeling]2 van toepassing is, kunnen in alle geschillen waartoe de toepassing [2 van deze afdeling]2 aanleiding zou kunnen geven, in rechte optreden :
1° de representatieve werknemers- en werkgeversorganisaties, zoals die bij artikel 3 van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en paritaire comités zijn bepaald;
2° de representatieve vakorganisaties in de zin van artikel 7 van de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel;
3° de representatieve vakorganisaties in het aangewezen orgaan van vakbondsoverleg voor de administraties, diensten en instellingen waarop de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel niet van toepassing is;
4° de [3 rechtspersonen die de voorwaarden voorzien in artikel 17, tweede lid, 1° tot 3°, van het Gerechtelijk Wetboek vervullen]3, wanneer door de feiten van geweld, pesterijen of ongewenst seksueel gedrag afbreuk is gedaan aan hetgeen zij statutair nastreven.
5° [1 het interfederaal Centrum voor gelijke kansen en bestrijding van discriminatie en racisme opgericht door het samenwerkingsakkoord van 12 juni 2013]1
6° het Instituut voor de gelijkheid van vrouwen en mannen, opgericht door de wet van 16 december 2002 in de geschillen die betrekking hebben op het geslacht.) <W 2007-01-10/33, art. 12, 1°, 015; Inwerkingtreding : 16-06-2007>
(De bevoegdheid van de in het eerste lid bedoelde organisaties doet geen afbreuk aan het recht van de persoon die meent het voorwerp te zijn van geweld, pesterijen of ongewenst seksueel gedrag op het werk om zelf op te treden of in het geding tussen te komen ".
De in het eerste lid, (...), bedoelde organisaties kunnen hun bevoegdheid evenwel enkel uitoefenen mits (de persoon die meent het voorwerp te zijn van geweld, pesterijen of ongewenst seksueel gedrag op het werk) ermee akkoord gaat. <W 2007-01-10/33, art. 12, 3° en 4°, 015; Inwerkingtreding : 16-06-2007>
----------
(1)<W 2013-08-17/43, art. 14, 028; Inwerkingtreding : 15-03-2014>
(2)<W 2014-03-28/21, art. 3, 030; Inwerkingtreding : 01-09-2014>
(3)<W 2018-12-21/09, art. 144, 038; Inwerkingtreding : 10-01-2019>
```

### welfare-act-1996 p-36c57e24d53232c2e5a06e3f (cited by lk-dfb19eb9-ba4a-42c9-9c81-237b8a10471d)

```text
Art. 32terdecies.<ingevoegd bij W 2002-06-11/31, art. 5; Inwerkingtreding : 01-07-2002> § 1. [2 De werkgever mag noch de arbeidsverhouding van de werknemer bedoeld in paragraaf 1/1 beëindigen, noch een nadelige maatregel treffen ten aanzien van dezelfde werknemer na de beëindiging van de arbeidsverhoudingen, om redenen die verband houden met de indiening of de inhoud van het verzoek tot formele psychosociale interventie voor feiten van geweld of pesterijen op het werk, de klacht, de rechtsvordering of de getuigenverklaring.
Bovendien mag de werkgever tijdens de arbeidsverhouding, ten aanzien van dezelfde werknemer en om dezelfde redenen als deze bedoeld in het eerste lid, geen nadelige maatregel treffen, behalve wanneer het gaat om een preventiemaatregel die, overeenkomstig artikel 32/2, § 4, wordt genomen om het gevaar uit te schakelen, de schade te voorkomen of te beperken, en voor zover deze een proportioneel en redelijk karakter heeft.]2
[1 § 1/1. [2 Genieten de bescherming bedoeld in paragraaf 1, de werknemers die, voor feiten van geweld of pesterijen op het werk die geen verband houden met een discriminatiegrond zoals bedoeld in artikel 32ter, tweede lid, de volgende stappen ondernemen :]2
1° de werknemer die op het vlak van de onderneming of instelling die hem tewerkstelt, overeenkomstig de geldende procedures, een verzoek tot formele psychosociale interventie heeft ingediend [2 voor feiten van geweld of pesterijen op het werk]2;
2° de werknemer die een klacht heeft ingediend bij de met het toezicht belaste ambtenaar bedoeld in artikel 80, waarbij hij de tussenkomst van deze ambtenaar verzoekt om één van de volgende redenen :
a) de werkgever heeft geen preventieadviseur gespecialiseerd in de psychosociale aspecten van het werk aangeduid;
b) de werkgever heeft niet voorzien in procedures die in overeenstemming zijn met afdeling 2 van dit hoofdstuk;
c) volgens de werknemer heeft het verzoek tot formele psychosociale interventie [2 voor feiten van geweld of pesterijen op het werk]2 er niet toe geleid dat een einde werd gesteld aan de feiten [2 ...]2;
d) volgens de werknemer werden de procedures van afdeling 2 van dit hoofdstuk niet wettig toegepast;
3° de werknemer die een klacht heeft ingediend bij de politiediensten, bij het openbaar ministerie of bij de onderzoeksrechter, waarbij hij hun tussenkomst verzoekt om één van de volgende redenen :
a) de werkgever heeft geen preventieadviseur gespecialiseerd in de psychosociale aspecten van het werk aangeduid;
b) de werkgever heeft niet voorzien in procedures die in overeenstemming zijn met afdeling 2 van dit hoofdstuk;
c) volgens de werknemer heeft het verzoek tot formele psychosociale interventie [2 voor feiten van geweld of pesterijen op het werk]2 er niet toe geleid dat een einde werd gesteld aan de feiten [2 ...]2;
d) volgens de werknemer werden de procedures van afdeling 2 van dit hoofdstuk niet wettig toegepast;
e) de interne procedure is niet geschikt, gelet op de ernst van de feiten waarvan hij het voorwerp is geweest;
4° de werknemer die een rechtsvordering instelt of voor wie een rechtsvordering wordt ingesteld met het oog op het doen naleven van de bepalingen van afdeling 2 van dit hoofdstuk;
5° de werknemer die optreedt als getuige doordat hij, in het kader van het onderzoek van een verzoek tot formele psychosociale interventie [2 voor feiten van geweld of pesterijen op het werk]2, in een ondertekend en gedateerd document de feiten die hij zelf heeft gezien of gehoord en die betrekking hebben op de toestand die het voorwerp is van het verzoek, ter kennis brengt van de preventieadviseur bedoeld in artikel 32sexies, § 1, of doordat hij optreedt als getuige in rechte.]1
§ 2. [1 De bewijslast van de in § 1 bedoelde redenen en rechtvaardiging berust bij de werkgever, wanneer de arbeidsverhouding werd beëindigd of de maatregelen werden getroffen binnen twaalf maanden [2 die volgen op het moment waarop de werkgever kennis heeft genomen of redelijkerwijs kennis kon hebben van de indiening van het verzoek tot formele psychosociale interventie voor feiten van geweld of pesterijen op het werk, van de klacht of van het afleggen van de getuigenverklaring]2.
Deze bewijslast berust eveneens bij de werkgever wanneer deze beëindiging plaatsvond of deze maatregel werd getroffen nadat een rechtsvordering werd ingesteld, en dit tot drie maanden [2 na de dag waarop de gerechtelijke beslissing in kracht van gewijsde is getreden]2.]1
§ 3. Wanneer de werkgever de arbeidsverhouding beëindigt of de arbeidsvoorwaarden eenzijdig wijzigt in strijd met de bepalingen van § 1, kan de werknemer, of de werknemersorganisatie waarbij hij is aangesloten, verzoeken hem opnieuw in de onderneming of de instelling op te nemen onder de voorwaarden die bestonden [1 voor de beëindiging of de wijziging]1.
```

### welfare-act-1996 p-4488061399b91062782ce324 (cited by lk-dfb19eb9-ba4a-42c9-9c81-237b8a10471d)

```text
Het verzoek moet met een aangetekende brief gebeuren binnen dertig dagen volgend op de datum van de kennisgeving van de opzegging, van de beëindiging zonder opzegging of van de eenzijdige wijziging van de arbeidsvoorwaarden. De werkgever moet zich binnen dertig dagen volgend op de kennisgeving van de brief over het verzoek uitspreken.
De werkgever die de werknemer opnieuw in de onderneming of de instelling opneemt of hem zijn functie onder de voorwaarden die bestonden [1 voor de beëindiging of de wijziging]1 laat uitoefenen, moet het wegens ontslag of wijziging van de arbeidsvoorwaarden gederfde loon betalen alsmede de werkgevers- en werknemersbijdragen op dat loon storten.
§ 4. (De werkgever moet in de volgende gevallen een vergoeding betalen aan de werknemer :
1° wanneer de werknemer na het in § 3, eerste lid bedoelde verzoek niet opnieuw wordt opgenomen of zijn functie niet kan uitoefenen onder de voorwaarden die bestonden [1 voor de beëindiging of de wijziging]1 en de rechter geoordeeld heeft dat het ontslag of de eenzijdige wijziging van de arbeidsvoorwaarden indruist tegen de bepalingen van § 1;
2° wanneer de werknemer het in § 3, eerste lid bedoelde verzoek niet heeft ingediend en de rechter geoordeeld heeft dat het ontslag of [1 de door de werkgever getroffen maatregel]1 indruist tegen de bepalingen van § 1.
Deze vergoeding is, naar keuze van de werknemer, gelijk aan hetzij een forfaitair bedrag dat overeenstemt met het brutoloon voor zes maanden, hetzij aan de werkelijk door de werknemer geleden schade. In laatstgenoemd geval moet de werknemer de omvang van deze schade bewijzen.) <W 2007-01-10/33, art. 13, c), 015; Inwerkingtreding : 16-06-2007>
§ 5. (...). <W 2007-01-10/33, art. 13, d), 015; Inwerkingtreding : 16-06-2007>
[2 § 6. De schadevergoeding bedoeld in paragraaf 4 kan worden gecumuleerd met de schadevergoeding bedoeld in artikel 32decies, § 1/1.
§ 7. De bescherming bedoeld in dit artikel geldt niet in geval van misbruik van de procedures. Dit misbruik kan aanleiding geven tot het betalen van een schadevergoeding.
§ 8. De bescherming van dit artikel is niet van toepassing op de werknemers die de stappen ondernemen bedoeld in paragaaf 1/1 voor feiten van geweld of pesterijen op het werk die verband houden met een discriminatiegrond zoals bedoeld in artikel 32ter, tweede lid, of ongewenst seksueel gedrag op het werk. Deze werknemers genieten de bescherming van de wetgeving betreffende de strijd tegen discriminatie.]2
----------
(1)<W 2014-02-28/21, art. 21, 029; Inwerkingtreding : 01-09-2014>
(2)<W 2023-04-07/29, art. 14, 045; Inwerkingtreding : 01-06-2023>
Art. 32terdecies/1. [1 Wanneer een procedure op grond van een verzoek tot formele psychosociale interventie voor feiten van geweld, pesterijen of ongewenst seksueel gedrag op het werk wordt aangevat op het niveau van de onderneming of instelling, brengt de preventieadviseur bedoeld in artikel 32sexies, § 1, de werkgever op de hoogte :
1° van zodra het verzoek werd aanvaard overeenkomstig de nadere regels vastgesteld door de Koning, van het feit dat de werknemer die dit verzoek heeft ingediend een bescherming tegen nadelige maatregelen geniet;
2° van het feit dat de werknemer die optreedt als getuige doordat hij, in het kader van het onderzoek van het verzoek, in een ondertekend en gedateerd document de feiten die hij zelf heeft gezien of gehoord en die betrekking hebben op de toestand die het voorwerp is van het verzoek, ter kennis brengt van de preventieadviseur bedoeld in artikel 32sexies, § 1, een bescherming tegen nadelige maatregelen geniet, voor zover deze werknemer heeft ingestemd met deze mededeling.
De getuige in rechte deelt zelf aan de werkgever mee dat er een bescherming tegen nadelige maatregelen op hem van toepassing is. In de oproeping en de dagvaarding wordt vermeld dat het aan de werknemer toekomt zijn werkgever op de hoogte te brengen van zijn bescherming.
In de andere gevallen dan deze bedoeld in het eerste en tweede lid, is de persoon die de klacht, waarbij de werknemer zijn tussenkomst verzoekt voor de redenen vermeld in artikel 32terdecies, § 1/1, 2° en 3°, in ontvangst neemt ertoe gehouden zo snel mogelijk de werkgever op de hoogte te brengen van het feit dat een klacht werd ingediend en dat de betrokken persoon derhalve een bescherming tegen nadelige maatregelen geniet.
Wanneer een werknemer of een organisatie bedoeld in artikel 32duodecies, eerste lid, een rechtsvordering instelt met het oog op het doen naleven van de bepalingen van deze afdeling, komt het aan de werknemer toe om zijn werkgever op de hoogte te brengen van het feit dat hij een bescherming tegen nadelige maatregelen geniet.]1
----------
```

### welfare-act-1996 p-bf0c3515befbaf1c2ba7af1f (context by lk-dfb19eb9-ba4a-42c9-9c81-237b8a10471d)

```text
(1)<Ingevoegd bij W 2023-04-07/29, art. 15, 045; Inwerkingtreding : 01-06-2023>
Afdeling 3. [1 - Mededeling van informatie en toegang tot documenten.]1
----------
(1)<W 2014-02-28/21, art. 22, 029; Inwerkingtreding : 01-09-2014>
```

### welfare-act-1996 p-9980687cec1f2040c117d7ca (context by lk-20cffc52-5887-45ff-84c7-ec9fce35f550)

```text
Art. 48. De bepalingen van dit hoofdstuk zijn niet toepasselijk op de inrichtingen en instellingen waarvan het personeel onderworpen is aan wettelijke of reglementaire bepalingen die hun syndicaal statuut vaststellen en die in maatregelen betreffende overleg inzake veiligheid, gezondheid en verfraaiing van de werkplaatsen voorzien.
Afdeling 2. - Oprichting.
```

### welfare-act-1996 p-4ebbb5d030129a22cc5405a5 (cited by lk-20cffc52-5887-45ff-84c7-ec9fce35f550)

```text
Art. 49.Comités worden ingesteld in al de ondernemingen die gewoonlijk gemiddeld ten minste 50 werknemers tewerkstellen. In de mijnen, graverijen en ondergrondse groeven worden deze Comités ingesteld, zodra zij gewoonlijk gemiddeld 20 werknemers tewerkstellen.
Onverminderd de bepalingen van artikel 69 [1 en van artikel 76bis]1, dient voor de toepassing van deze afdeling te worden verstaan onder :
1° onderneming : de technische bedrijfseenheid, bepaald (in het kader van deze wet) op grond van de economische en sociale criteria; in geval van twijfel primeren de sociale criteria; <W 2003-05-03/37, art. 6, 009; Inwerkingtreding : 01-06-2003>
(2° werknemers : de personen die tewerkgesteld zijn krachtens een arbeidsovereenkomst of leerovereenkomst; de Koning kan, in de gevallen die Hij bepaalt, bepaalde categorieën van personen die, zonder verbonden te zijn door een arbeids- of een leerovereenkomst, arbeidsprestaties leveren onder het gezag van een andere persoon, gelijkstellen met werknemers; de onderzoekers aangeworven door het Nationaal Fonds voor Wetenschappelijk Onderzoek alsmede door de Fondsen geassocieerd met het Nationaal Fonds voor Wetenschappelijk Onderzoek, worden beschouwd als werknemers van de instelling waar zij hun onderzoeksopdracht uitoefenen.) <W 2003-05-03/37, art. 6, 009; Inwerkingtreding : 01-06-2003>
De Koning schrijft een procedure voor die moet worden gevolgd om het begrip technische bedrijfseenheid paritair te bepalen.
(Om het aantal werknemers, bedoeld in deze afdeling, vast te stellen, kan de Koning bepaalde categorieën van werknemers die tijdelijk werknemers van de onderneming vervangen, uitsluiten.) <W 1999-03-05/32, art. 15, 2°, 004; Inwerkingtreding : 28-03-1999>
----------
(1)<W 2013-05-27/15, art. 52, 024; Inwerkingtreding : 01-08-2013>
```

### welfare-act-1996 p-a9b5ab0a6dfc922d600c3bd7 (cited by lk-20cffc52-5887-45ff-84c7-ec9fce35f550)

```text
Art. 50. § 1. De onderneming is er ook toe verplicht een Comité op te richten wanneer ze als juridische entiteit ten minste 50 werknemers tewerkstelt, welke ook het aantal werknemers is tewerkgesteld in ieder van de zetels.
Voor de toepassing van het eerste lid worden in de mijnen, graverijen en ondergrondse groeven ten minste 20 werknemers in aanmerking genomen.
§ 2. De Koning kan alle maatregelen treffen om voor alle werknemers van de betrokken technische bedrijfseenheden de deelneming aan de verkiezingen en de werking van de Comités te waarborgen.
§ 3. (Meerdere juridische entiteiten worden vermoed, tot het tegendeel wordt bewezen, een technische bedrijfseenheid te vormen, indien het bewijs kan worden geleverd :
(1) dat ofwel deze juridische entiteiten deel uitmaken van eenzelfde economische groep of beheerd worden door eenzelfde persoon of door personen die onderling een economische band hebben,
ofwel dat deze juridische entiteiten éénzelfde activiteit hebben of activiteiten die op elkaar afgestemd zijn;
(2) en dat er elementen bestaan die wijzen op een sociale samenhang tussen deze juridische entiteiten, zoals met name een gemeenschap van mensen verzameld in dezelfde gebouwen of in nabije gebouwen, een gemeenschappelijk personeelsbeheer, een gemeenschappelijk personeelsbeleid, een arbeidsreglement of collectieve arbeidsovereenkomsten die gemeenschappelijk zijn of die gelijkaardige bepalingen bevatten.
Wanneer het bewijs wordt geleverd van één van de voorwaarden bedoeld in (1) en het bewijs van bepaalde elementen bedoeld in (2), zullen de betrokken juridische entiteiten beschouwd worden als vormend een enkele technische bedrijfseenheid behalve indien de werkgever(s) het bewijs levert(en) dat het personeelsbeheer en -beleid geen sociale criteria aan het licht brengen, kenmerkend voor het bestaan van een technische bedrijfseenheid in de zin van artikel 49.) <W 1999-03-05/32, art. 16, 004; Inwerkingtreding : 28-03-1999>
(Dat vermoeden mag geen weerslag hebben op de continuïteit, de werking en de bevoegdheidssfeer van de nu bestaande organen en mag enkel worden ingeroepen door de werknemers en de organisaties die hen vertegenwoordigen in de zin van artikel 3, § 2, eerste lid.) <W 2003-05-03/37, art. 7, 009; Inwerkingtreding : 01-06-2003>
```

### welfare-act-1996 p-38800c82a51751affcca50c9 (context by lk-20cffc52-5887-45ff-84c7-ec9fce35f550)

```text
Art. 51. De Koning kan, bij een in Ministerraad overlegd besluit, de verplichting om een Comité op te richten uitbreiden tot de werkgevers die gewoonlijk gemiddeld minder dan 50 werknemers tewerkstellen. Hij bepaalt de bevoegdheid van voornoemde Comités en regelt er de werkingsmodaliteiten van.
```

### welfare-act-1996 p-d69d4f9dff0449e2d535919f (context by lk-20cffc52-5887-45ff-84c7-ec9fce35f550)

```text
Art. 51bis.[1 De berekening van het gemiddeld aantal gewoonlijk tewerkgestelde werknemers, bedoeld in de artikelen 49, 50 en 51, wordt uitgevoerd op basis van een door de Koning vastgestelde referentieperiode; in geval van overgang van onderneming krachtens overeenkomst, in de zin van afdeling 6 van dit hoofdstuk of in geval van overdracht onder gerechtelijk gezag, in de zin van afdeling 7 van dit hoofdstuk, tijdens deze referentieperiode, wordt er enkel rekening gehouden met het deel van de referentieperiode na de overgang krachtens overeenkomst of na de overdracht onder gerechtelijk gezag.]1
----------
(1)<W 2013-05-27/15, art. 53, 024; Inwerkingtreding : 01-08-2013>
```

### welfare-act-1996 p-b5b30a3430e48f925edb56d3 (cited by lk-20cffc52-5887-45ff-84c7-ec9fce35f550)

```text
Art. 52. Wanneer in de onderneming geen Comité is opgericht, is de vakbondsafvaardiging ermee belast de opdrachten van de Comités uit te oefenen.
In dat geval genieten de leden van de vakbondsafvaardiging, onverminderd de bepalingen van de collectieve arbeidsovereenkomsten die voor hen gelden, dezelfde bescherming als de personeelsafgevaardigden in de Comités, zoals die wordt bepaald in de wet van 19 maart 1991 houdende bijzondere ontslagregeling voor de personeelsafgevaardigden in de ondernemingsraden en in de comités voor veiligheid, gezondheid en verfraaiing van de werkplaatsen alsmede voor de kandidaat-personeelsafgevaardigden. Deze bescherming vangt aan op de datum van het begin van hun opdracht en eindigt op de datum waarop de bij de volgende verkiezingen verkozen kandidaten worden aangesteld als lid van het Comité.
(Het eerste lid is niet van toepassing op hoofdstuk VIII, afdeling 4, onderafdeling 2, van deze wet.) <L 2008-04-23/31, art. 2, 018; Inwerkingtreding : 16-05-2008>
```

### welfare-act-1996 p-caf16be21a8675f3b111cbbd (context by lk-20cffc52-5887-45ff-84c7-ec9fce35f550)

```text
Art. 53. In de ondernemingen waar noch een Comité, noch een vakbondsafvaardiging bestaat, nemen de werknemers zelf rechtstreeks deel aan de behandeling van vraagstukken die betrekking hebben op het welzijn van de werknemers bij de uitvoering van hun werk.
De Koning bepaalt, bij een in Ministerraad overlegd besluit, op welke wijze deze deelneming gebeurt.
```

### welfare-act-1996 p-e2ae8ef631628a7b1a0b7977 (context by lk-20cffc52-5887-45ff-84c7-ec9fce35f550)

```text
Art. 57.<W 1999-03-05/32, art. 18, 004; Inwerkingtreding : 28-03-1999> De preventieadviseur [1 of de vertrouwenspersoon]1 die deel uitmaakt van het personeel van de onderneming waar hij zijn functie uitoefent kan noch werkgevers-, noch personeelsafgevaardigde zijn.
----------
(1)<W 2015-06-02/09, art. 31, 031; Inwerkingtreding : 22-06-2015>
```

### welfare-act-1996 p-a347347c8f07235fd9b73c56 (cited by lk-20cffc52-5887-45ff-84c7-ec9fce35f550)

```text
Art. 58. (Deze organisaties zijn gerechtigd om een volmacht te geven voor de neerlegging van deze kandidatenlijsten. Ze mogen slechts een volmacht geven voor één enkele kandidatenlijst per werknemerscategorie waaraan éen of meerdere mandaten werden toegekend.) (Deze organisaties zijn gerechtigd om een volmacht te geven voor de neerlegging van deze kandidatenlijsten. Ze mogen slechts een volmacht geven voor één enkele kandidatenlijst per werknemerscategorie waaraan éen of meerdere mandaten werden toegekend.) <W 2003-05-03/37, art. 9, 009; Inwerkingtreding : 01-06-2003>
De Koning bepaalt de voorwaarden van kiesrecht, alsmede de verkiezingsprocedure.
De verkiezingen voor de Comités worden om de vier jaar gehouden.
De Koning stelt de periode vast waarin die verkiezingen zullen plaats hebben, alsmede de verplichtingen van de werkgevers op dit vlak.
Wanneer een onderneming tussen twee van deze periodes het gemiddelde aantal tewerkgestelde werknemers bereikt, zoals bepaald bij artikel 49 of krachtens artikel 51, moeten de verkiezingen slechts worden gehouden in de loop van de eerstvolgende periode vastgesteld door de Koning en voor zover de onderneming op dat ogenblik nog steeds gemiddeld het vereiste aantal werknemers tewerkstelt.
```

### welfare-act-1996 p-34dec4539801f05026207b0c (context by lk-20cffc52-5887-45ff-84c7-ec9fce35f550)

```text
Art. 59.§ 1. Om als personeelsafgevaardigde bij de Comités verkiesbaar te zijn, moeten de werknemers op de datum van de verkiezingen aan de volgende voorwaarden voldoen :
1° ten minste 18 jaar oud zijn. De afgevaardigden van de jonge werknemers moeten evenwel ten minste 16 jaar oud zijn en mogen de leeftijd van 25 jaar niet hebben bereikt;
(2° geen deel uitmaken van het leidinggevend personeel, noch de hoedanigheid hebben van preventieadviseur van de interne dienst voor preventie en bescherming op het werk [1 of vertrouwenspersoon]1. De Koning bepaalt wat onder leidinggevend personeel moet worden verstaan;) <W 2003-05-03/37, art. 10, 009; Inwerkingtreding : 01-06-2003>
3° ofwel minstens zes maanden ononderbroken tewerkgesteld zijn in de juridische entiteit waar de onderneming toe behoort of in de technische bedrijfseenheid, gevormd door verschillende juridische entiteiten in de zin van artikel 50;
ofwel tewerkgesteld geweest zijn in een juridische entiteit waartoe de onderneming behoort of in de technische bedrijfseenheid, gevormd door verschillende juridische entiteiten in de zin van artikel 50 in het jaar dat voorafgaat aan dit waarin de verkiezingen plaatsvinden, gedurende in totaal minstens negen maanden tijdens verscheidene periodes; voor de berekening van deze periode van negen maanden, wordt rekening gehouden met alle periodes gedurende welke de werknemer tewerkgesteld is geweest, hetzij krachtens een arbeids- of een leerovereenkomst, hetzij onder gelijkaardige voorwaarden als bedoeld in artikel 49, vierde lid.;
4° de leeftijd van vijfenzestig jaar niet hebben bereikt.
(Voor de berekening van de anciënniteit bedoeld in het eerste lid, 3°, wordt er rekening gehouden met de periodes gedurende welke de onderzoeker van het Nationaal Fonds voor Wetenschappelijk Onderzoek of van de Fondsen geassocieerd met het Nationaal Fonds voor Wetenschappelijk Onderzoek, zijn onderzoeksopdracht heeft uitgeoefend in de instelling, alsmede met de periodes gedurende welke een werknemer voor een beroepsopleiding in de onderneming geplaatst is door de gemeenschapsinstellingen bevoegd voor de beroepsopleiding.) <W 2003-05-03/37, art. 10, 009; Inwerkingtreding : 01-06-2003>
De oorzaken van schorsing van de uitvoering van de overeenkomst hebben geen invloed op de anciënniteitsvoorwaarden.
§ 2. Het is verboden eenzelfde kandidatuur op meer dan één lijst voor te dragen.
§ 3. De werknemer die in strijd met de bepalingen van de wet van 19 maart 1991 werd ontslagen, mag als kandidaat worden voorgedragen.
§ 4. (opgeheven) <W 2006-12-27/32, art. 187, 014; Inwerkingtreding : 07-01-2007>
----------
(1)<W 2014-02-28/21, art. 32, 029; Inwerkingtreding : 01-09-2014>
```

### brussels-air-climate-energy-code-2013 p-9548939a016bd318fac66902 (cited by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
Art. 2.3.51. Met het oog op de toepassing van dit hoofdstuk, verstaat men onder :
1° " Aanvraag " : een aanvraag om milieuvergunning in de zin van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen, een aanvraag om milieucertificaat in de zin van artikel 8 van dezelfde ordonnantie of een aanvraag tot verlenging van een milieuvergunning in de zin van artikel 62 van dezelfde ordonnantie;
2° " Aanvrager " : elke publieke of privépersoon die een aanvraag indient;
3° " Parkeerplaats " : een plaats buiten de openbare weg voor het stationeren van een autovoertuig op twee tot vier wielen en waarvan de toegang voorbehouden is aan sommige gebruikers, in tegenstelling tot de openbare parking;
4° " Overtollige parkeerplaats " : een parkeerplaats zoals gedefinieerd in punt 3° die het aantal toegestane plaatsen, zoals bepaald krachtens de artikelen 2.3.53 en 2.3.54, met inbegrip van § 4 van artikel 2.3.54 overschrijdt;
5° " Woning " : geheel van lokalen bestemd voor bewoning, die samen een wooneenheid vormen;
6° " Parking " : elke ingedeelde inrichting in de zin van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen die parkeerplaatsen of overtollige parkeerplaatsen behelst in de zin van punten 3° en 4° van onderhavig artikel;
7° " Openbare parking " : elke parking die, gratis of tegen betaling, toegankelijk is voor het publiek en die voldoet aan de voorwaarden van de ordonnantie van 22 januari 2009 houdende de organisatie van het parkeerbeleid en de oprichting van het Brussels Hoofdstedelijk Parkeeragentschap, of als dusdanig erkend is in de milieuvergunning waaraan ze onderworpen is, met inbegrip van die welke aan het Gewest of elke andere publiekrechtelijke rechtspersoon toebehoren, met inbegrip van de transitparkings;
8° " Milieuvergunning " of " milieucertificaat " : de vergunning of het certificaat uitgereikt met toepassing van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen;
9° " Vloeroppervlakte " : som van de overdekte vloeren met een vrije hoogte van minstens 2,20 meter in alle lokalen, met uitsluiting van de lokalen gelegen onder het terreinniveau die voor parkeerplaatsen, kelders, technische voorzieningen en opslagplaatsen bestemd zijn;
10° " Dienstvoertuig " : voertuig bestemd voor leveringen of diensten of een ander voertuig nodig voor de technische activiteiten van een onderneming, met uitsluiting van dienstwagens met chauffeur en van de ter beschikking van het personeel gestelde wagens, zoals de bedrijfswagens.
Afdeling 2. - Toepassingsgebied
```

### brussels-air-climate-energy-code-2013 p-9c63b938fd01460c91772054 (cited by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
Art. 2.3.52.§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de aan te leggen parkings in het Brussels Hoofdstedelijk Gewest, evenals op de bestaande parkings die minstens drie overtollige plaatsen tellen in de zin van de artikel 2.3.51, 4°.
§ 2. Het aantal toegestane parkeerplaatsen in een parking wordt bepaald volgens de regels waarin voorzien in de artikelen 2.3.53 en 2.3.54 rekening houdend met :
- enerzijds, de bereikbaarheidszone gedefinieerd in artikel 2.3.53 waarin het gebouw of deel van het gebouw gelegen is dat de inrichting moet bedienen waarvoor een milieuvergunning, een milieucertificaat of een verlenging van milieuvergunning wordt aangevraagd;
- en anderzijds, de vloeroppervlakte van dat gebouw of deel van gebouw.
§ 3. Die bepalingen zijn echter niet van toepassing :
1° op de parkeerplaatsen bestemd voor een woonfunctie;
2° op de parkeerplaatsen die fungeren als publieke parking;
3° op de parkeerplaatsen die exclusief bestemd zijn voor ambachts-, nijverheids-, logistieke, opslagactiviteiten of voor activiteiten voor de vervaardiging van materiële diensten, voor handelszaken, voor groothandel, voor grote speciaalzaken, voor voorzieningen van collectief belang of van openbare dienst en voor hotelinrichtingen. Al deze begrippen moeten worden verstaan in de zin van het Gewestelijk Bestemmingsplan;
4° op de parkeerplaatsen die exclusief bestemd zijn voor taxidiensten zoals gedefinieerd onder artikel 2, 1° van de ordonnantie van 27 april 1995 betreffende de taxidiensten, voor de diensten voor het verhuren van voertuigen met chauffeur of voor een autodeeldienst. In voorkomend geval, zal de aanvrager, in zijn aanvraag, het aantal parkeerplaatsen vermelden die voor deze functies gebruikt moeten worden.
De Regering kan een begeleidingsdienst aanstellen voor aanvragers die al hun parkeerplaatsen of een deel daarvan wensen te herbestemmen als parkeerplaatsen bestemd voor een woonfunctie, openbare parking in de zin van artikel 2.3.51, 7° of andere bestemmingen dan parkeerplaatsen voor voertuigen.
Om de vergunningsaanvrager te garanderen dat hij zich slechts tot één instantie moet richten tijdens de aanvraagprocedure van de milieuvergunning, zal [1 Leefmilieu Brussel]1 de contactinstantie voor de aanvrager zijn voor alles wat die milieuvergunning betreft (van de aanvraag van de vergunning tot de aflevering ervan). Deze opdracht zal worden uitgevoerd met de steun van het Parkeeragentschap voor wat de aspecten betreft die betrekking hebben op de terbeschikkingstelling van parkeerplaatsen als " openbare parking ".
Na de aflevering van de vergunning zal het Parkeeragentschap de taak hebben om voor de milieuvergunningshouder de instantie te worden voor wat de aspecten betreft die betrekking hebben op de terbeschikkingstelling van parkeerplaatsen als " openbare parkings " (eventuele bijstand, controle van de naleving van de voorwaarden verbonden aan de toekenning van het label " openbaar gebouw ", bijwerking van het kadaster, eventuele exploitatie van plaatsen enz.).
Op verzoek van de milieuvergunningshouder zal het Parkeeragentschap het beheer van de overtollige parkeerplaatsen in de zin van artikel 2.3.51,4° met een herbestemming als openbare parking in de zin van artikel 2.3.51, 7° op zich kunnen nemen.
----------
(1)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
Afdeling 3. - Aantal toegestane parkeerplaatsen
```

### brussels-air-climate-energy-code-2013 p-96c25bc039f1a61bd5adcbd2 (context by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
Art. 2.3.53. § 1. Met het oog op de toepassing van de bepalingen van onderhavig hoofdstuk, wordt het gewestelijk grondgebied opgedeeld in drie zones op grond van de bereikbaarheid met het openbaar vervoer :
1° zone A, met een zeer goede bediening door het openbaar vervoer;
2° zone B, met een goede bediening door het openbaar vervoer;
3° zone C, met een matige bediening door het openbaar vervoer.
§ 2. Zone A omvat de terreinen grenzend aan de wegen of delen van wegen gelegen :
1° op een wandelafstand van minder dan 500 meter van een IC/IR-spoorwegstation waar, op weekdagen, beide richtingen samengeteld, minstens tien reizigerstreinen per uur stoppen, tijdens minstens een volledig uur en dit twee keer per dag;
2° op een wandelafstand van minder dan 400 meter :
- van een metrostation waar, op weekdagen, beide richtingen samengeteld, minstens vijfendertig metrostellen per uur stoppen, tijdens minstens een volledig uur en dit twee keer per dag;
- of van een premetrostation, vanaf het Zuidstation tot en met het Noordstation, waar, op weekdagen, beide richtingen samengeteld, minstens vijfendertig tramstellen per uur stoppen, tijdens minstens een volledig uur en dit twee keer per dag.
§ 3. Zone B omvat de terreinen grenzend aan de wegen of delen van wegen gelegen :
1° op een wandelafstand van minder dan 400 meter :
- van een spoorwegstation of -halte die niet bedoeld is in § 2 en waar, op weekdagen, beide richtingen samengeteld, minstens zes reizigerstreinen per uur stoppen, tijdens minstens een volledig uur en dit twee keer per dag;
- of van een metrostation dat niet wordt bedoeld in § 2;
- of van een premetrostation dat niet wordt bedoeld in § 2;
- of van een tramhalte voor zover deze op weekdagen bediend wordt, beide richtingen samengeteld, door minstens vijftien tramstellen per uur, tijdens minstens een volledig uur en dit twee keer per dag;
2° op een wandelafstand tussen 500 meter en 800 meter van een spoorwegstation dat wordt bedoeld in § 2, 1° ;
3° op een wandelafstand tussen 400 meter en 700 meter van een metro- of een premetrostation dat wordt bedoeld in § 2, 2°.
§ 4. Zone C omvat de terreinen grenzend aan de wegen of delen van wegen die niet vallen onder de zones bepaald in § 2 en § 3.
§ 5. De volgende regels zijn van toepassing op de bereikbaarheidszones bedoeld in § 1 tot 4 :
1° de afstanden worden berekend vanaf de as van de weg;
```

### brussels-air-climate-energy-code-2013 p-5312be34b6f182cdafe1106a (context by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
Art. 2.3.50. § 1. De Regering definieert milieuprestatie-eisen die van toepassing zijn voor de aan te kopen of te leasen voertuigen van natuurlijke of rechtspersonen die op het grondgebied van het Gewest één of meer van de volgende activiteiten uitoefenen :
1° een taxidienst;
2° een dienst voor het verhuren van voertuigen met of zonder chauffeur of voor autodelen;
3° een toeristische busdienst.
§ 2. De Regering kan premies toekennen om de aankoop van voertuigen die beantwoorden aan de milieudoelstellingen gedefinieerd krachtens § 1 aan te moedigen.
HOOFDSTUK 3. - Parkings buiten de openbare weg
Afdeling 1. - Algemeenheden
```

### brussels-air-climate-energy-code-2013 p-4f2064ac05f420f5837e3ff6 (context by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
Art. 4.1.1. § 1. In artikel 10 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen wordt punt 5° " indien het project onderworpen is aan de bepalingen van de ordonnantie betreffende de energieprestatie en het binnenklimaat van gebouwen, een exemplaar van het EPB-voorstel " opgeheven.
§ 2. In artikel 18, § 2, 3° van dezelfde ordonnantie worden de woorden " en de elementen van het EPB-voorstel " opgeheven.
§ 3. In artikel 37, 4° worden de woorden " en het EPB-voorstel, met inbegrip van de haalbaarheidsstudie, indien die vereist is " opgeheven.
§ 4. Aan dezelfde ordonnantie wordt een artikel 13bis alsook een artikel 13ter toegevoegd die als volgt luiden :
" Artikel 13bis. Parkeerplaatsen
Een milieucertificaat of -vergunning voor parkeerplaatsen bij een gebouw of deel van een gebouw mag slechts worden uitgereikt binnen de grens van het aantal plaatsen voortvloeiend uit de toepassing van artikelen 2.3.53 en 2.3.54 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing.
```

### brussels-air-climate-energy-code-2013 p-c4e081732cb1019a5445fade (cited by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
Art. 13ter. § 1. De houder van een lopende milieuvergunning op de dag van de inwerkingtreding van artikelen 2.3.53 en 2.3.54 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing die overtollige parkeerplaatsen in de zin van dat Wetboek toestaat kan, te allen tijde, volledig of gedeeltelijk afzien van het behoud van deze overtollige parkeerplaatsen.
Deze verzaking neemt de vorm aan, hetzij van een volledige of gedeeltelijke afschaffing van die plaatsen, of van een omzetting van alle of een deel van die plaatsen in parkeerplaatsen die exclusief ter beschikking gesteld worden van de buurtbewoners, via verhuur, verkoop of enig ander mechanisme dat hun een exclusief gebruiksrecht verleent, of een combinatie van beide, of van hun herbestemming voor de andere doeleinden beschreven in artikel 2.3.52, § 3, punt 4°, van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing.
De gevolgen van die verzaking zijn definitief en onherroepbaar.
De verzaking wordt betekend overeenkomstig artikel 7bis.
§ 2. Zolang hij niet heeft afgezien van de overtollige parkeerplaatsen, mag de houder van een milieuvergunning bedoeld in § 1 echter de verlenging ervan aanvragen mits behoud van alle toegestane of overtollige parkeerplaatsen op voorwaarde dat hij de belasting bedoeld in artikel 2.3.55 van het Brussels Wetboek van lucht, klimaat en energiebeheersing betaalt.
§ 3. Voor de installaties die gedekt zijn door een milieuvergunning bedoeld in § 1 kan de bevoegde overheid, bij het verstrijken van de vergunning en als de exploitant daarom verzoekt, een nieuwe milieuvergunning uitreiken die betrekking heeft op bestaande en voordien toegekende overtollige plaatsen, mits betaling van de belasting bedoeld in artikel 2.3.55 van het Brussels Wetboek van lucht, klimaat en energiebeheersing. In zover ze betrekking heeft op overtollige plaatsen in de zin van dit Wetboek, kan de Regering de duur van deze vergunning beperken vanaf de uitreiking ervan.
§ 4. De houders van vergunningen bedoeld in §§ 2 en 3 hiervoor mogen, naar aanleiding van hun vraag tot verlenging of aanvraag van een nieuwe milieuvergunning, de bepalingen van artikel 2.3.54, § 4 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing inroepen.
In voorkomend geval zal de persoon die om de verlenging of de nieuwe milieuvergunning verzoekt, in zijn aanvraag, het aantal parkeerplaatsen opgeven dat opnieuw moet worden aangewend voor de functies bepaald in artikel 2.3.52, § 3, punt 3°, van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing.
In zover ze op toegestane parkeerplaatsen in toepassing van de voorgaande leden betrekking heeft, is de duur van de nieuwe vergunning niet beperkt in toepassing van § 3 van onderhavig artikel. ".
§ 5. Aan artikel 18, § 2, van dezelfde ordonnantie, zoals gewijzigd door de ordonnantie van 7 juni 2007, wordt het volgende punt toegevoegd :
" 5° in voorkomend geval, de vermelding van een afwijkingsaanvraag krachtens artikel 2.3.54, § 4 van het Brussels Wetboek van Lucht, Klimaat en energiebeheersing alsook van de redenen die tot staving ervan worden ingeroepen; ".
Punten 5°, 6° en 7° van deze bepaling worden respectievelijk punten 6°, 7° en 8°.
§ 6. Aan artikel 26, eerste lid van dezelfde ordonnantie, wordt het volgende punt toegevoegd :
" 7° in voorkomend geval, de gedetailleerde en nauwkeurige beschrijving en beoordeling van de redenen die een afwijking krachtens artikel 2.3.54, § 4 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing rechtvaardigen; ".
Punten 7° en 8° van deze bepaling worden respectievelijk punten 8° en 9°.
§ 7. Artikel 37 van dezelfde ordonnantie wordt als volgt gewijzigd.
a) Aan het tweede lid wordt de volgende bepaling toegevoegd :
" 7° in voorkomend geval, de gedetailleerde en nauwkeurige beschrijving en beoordeling van de redenen die een afwijking krachtens artikel 2.3.54, § 4 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing rechtvaardigen; ".
Punten 7° en 8° van deze bepaling worden respectievelijk punten 8° en 9°.
b) Er wordt een nieuw derde lid toegevoegd dat als volgt luidt : " Conform artikel 2.3.54, § 4, van het Brussels Wetboek voor Lucht, Klimaat en Energiebeheersing en als de aanvraag een afwijking behelst die verband houdt met meer dan tien bijkomende plaatsen, moet het in het vorige lid bedoelde effectenrapport worden opgemaakt door een daartoe erkende persoon. ".
```

### brussels-air-climate-energy-code-2013 p-5369be22c8aada4a914f7689 (cited by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
Het huidige derde lid wordt het vierde lid.
§ 8. Aan artikel 48, § 1, van dezelfde ordonnantie wordt een nieuw tweede lid toegevoegd dat als volgt luidt :
" Indien de aanvraag een afwijking krachtens artikel 2.3.54, § 4 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing behelst, bevat ze ook een effectenrapport opgemaakt door een daartoe erkende of geregistreerde persoon. Conform artikel 2.3.54, § 4, van het Brussels Wetboek voor Lucht, Klimaat en Energiebeheersing en als de aanvraag een afwijking behelst die verband houdt met meer dan tien bijkomende plaatsen, moet het effectenrapport worden opgesteld door een te dien einde geregistreerd of erkend persoon. Dat effectenrapport bevat een gedetailleerde en nauwkeurige beschrijving van de redenen die deze afwijking rechtvaardigen, van haar gevolgen voor het milieu en de mobiliteit en van de maatregelen om ze te vermijden, te verwijderen of te verminderen. ".
Het huidige tweede lid wordt het derde lid.
§ 9. Artikel 62 van dezelfde ordonnantie wordt als volgt gewijzigd.
§ 3, eerste lid, wordt als volgt aangevuld :
" 4° in voorkomend geval, een evaluatie opgemaakt door een daartoe erkende of geregistreerde persoon dat een gedetailleerde en nauwkeurige beschrijving bevat van de redenen die een afwijking krachtens artikel 2.3.54, § 4 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing rechtvaardigen, van haar gevolgen voor het milieu en de mobiliteit en van de maatregelen om ze te vermijden, te verwijderen of te verminderen. Als de aanvraag een afwijking behelst die verband houdt met meer dan tien bijkomende plaatsen, moet de effectenevaluatie worden opgesteld door een te dien einde geregistreerd of erkend persoon. ".
De tweede zin van § 6, eerste lid, wordt als volgt aangevuld : " en zich, in voorkomend geval, uitspreken over de rechtvaardiging van het aantal parkeerplaatsen toegestaan in toepassing van artikel 2.3.54, § 4 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing in afwijking van artikelen 2.3.53 en 2.3.54, §§ 1 tot 3 van datzelfde Wetboek. ".
§ 6 wordt aangevuld met een nieuw tweede lid dat als volgt luidt : " Onverminderd artikel 13ter, § 2 weigert de bevoegde overheid deels de verlenging voor het gedeelte van de milieuvergunning dat betrekking heeft op overtollige parkeerplaatsen in de zin van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing. ".
De tweede zin van § 6, tweede lid (nieuw derde lid) wordt als volgt aangevuld :
" In zover ze verband houdt met het gedeelte van de milieuvergunning dat betrekking heeft op parkeerplaatsen die de normen vastgelegd in artikelen 2.3.53 en 2.3.54, §§ 1 tot 3 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing overschrijden, wordt de vergunning verlengd volgens de voorwaarden die in de verlengingsaanvraag zijn vermeld, onverminderd artikel 13ter, § 2. ".
HOOFDSTUK 2. - Wijzigingen van de ordonnantie van 25 maart 1999 betreffende de opsporing, de vaststelling, de vervolging en de bestraffing van misdrijven inzake leefmilieu
```

### brussels-air-climate-energy-code-2013 p-5ec4ac65c5f1e8d077a3f5cf (context by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
2° in het bijzondere geval van een ingesloten terrein geldt de regeling van het terrein dat dit ingesloten terrein de voornaamste voetgangerstoegang verschaft tot de openbare weg;
3° de afstanden worden berekend vanaf de as van de weg die het dichtst ligt bij elke toegang tot een spoorweghalte of -station, tot een metro-, premetro- of tramstation zoals bedoeld in § 2 en § 3;
§ 6. In het geval van gebouwen met meerdere ingangen die uitgeven op verschillende wegen, wordt de regeling van de meest restrictieve zone toegepast.
§ 7. De Regering maakt en publiceert om de twee jaar een kaart die door het Ministerie van het Brussels Hoofdstedelijk Gewest wordt bijgewerkt.
```

### brussels-air-climate-energy-code-2013 p-e429e9799c94a226938d932b (cited by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
Art. 2.3.54. § 1. Onverminderd § 4 van onderhavig artikel, laat een milieucertificaat, een milieuvergunning of een verlenging van milieuvergunning maximum het volgend aantal parkeerplaatsen bij gebouwen of delen van gebouwen toe :
1° voor de gebouwen gelegen in zone A : 2 parkeerplaatsen voor de eerste schijf van 250 m2 vloeroppervlakte plus 1 parkeerplaats per bijkomende schijf van 200 m2 vloeroppervlakte;
2° voor de gebouwen gelegen in zone B : 1 parkeerplaats per schijf van 100 m2 vloeroppervlakte;
3° voor de gebouwen gelegen in zone C : 1 parkeerplaats per schijf van 60 m2 vloeroppervlakte.
§ 2. Het aantal toegestane parkeerplaatsen dat overeenkomstig de vorige paragraaf wordt bepaald, wordt naar de hogere eenheid afgerond.
§ 3. Het aantal toegestane parkeerplaatsen wordt bepaald rekening houdend met het gebied waarin het gebouw of deel van het gebouw zich bevindt op het ogenblik dat de vergunningsaanvraag wordt ingediend. De wijziging van de gebieden in de loop van de daaropvolgende jaren doet geen afbreuk aan de geldigheid van de lopende milieuvergunning.
§ 4. In afwijking van §§ 1 tot 3 van onderhavig artikel, mag de bevoegde overheid, op verzoek van de aanvrager, een milieucertificaat of een milieuvergunning of een verlenging van milieuvergunning uitreiken die een hoger aantal parkeerplaatsen toestaat dan dat wat voortvloeit uit de toepassing van §§ 1 en 3. In dat geval, worden de parkeerplaatsen niet beschouwd als overtollige parkeerplaatsen.
Deze afwijking mag slechts worden verleend als ze afdoende gerechtvaardigd is door de noodzaak om over bijkomende plaatsen te beschikken voor de dienstvoertuigen, de bezoekers of de klanten, door de economische of sociale noodwendigheden eigen aan de beoogde activiteit in het gebouw of deel van het gebouw dat door de parking bediend wordt of door zijn beperkte bereikbaarheid gelet op de algemene kenmerken van de zone, gedefinieerd in toepassing van artikel 2.3.53 van onderhavig Wetboek, waarin dat gebouw of deel van gebouw gelegen is.
Indien die afwijking verband houdt met een overschrijding van meer dan tien bijkomende plaatsen ten opzichte van het aantal dat voortvloeit uit de toepassing van § 1 tot § 3, voegt de aanvrager die om een dergelijke afwijking verzoekt, bij zijn aanvraag van milieucertificaat of -vergunning een raming van de impact van de gevraagde overschrijding op het milieu.
Deze beoordeling wordt onafhankelijk opgemaakt door een daartoe geregistreerde of erkende persoon, in overeenstemming met titel 5.
De houders van de erkenning die vereist is om een effectenbeoordeling uit te voeren, worden geacht erkend of geregistreerd te zijn met toepassing van deze bepaling.
De kosten van de effectenbeoordeling vallen ten laste van de aanvrager.
Afdeling 4. - Milieubelasting
```

### brussels-air-climate-energy-code-2013 p-97c4c86e8bb8712b1f6f278e (context by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
Art. 2.3.55. § 1. Er bestaat een jaarlijkse belasting, " milieubelasting " genoemd, verschuldigd door de houders van de milieuvergunningen die, bij een aanvraag tot verlenging krachtens artikel 62 van de verordening van 5 juni 1997 betreffende de milieuvergunningen of van een nieuwe vergunning voor een bestaande installatie die voordien toegestaan was overeenkomstig artikel 13ter, § 2 of § 3 van dezelfde ordonnantie, ervoor gekozen hebben één of meer overtollige parkeerplaatsen te behouden, alsook door de personen die dergelijke plaatsen zonder vergunning of in strijd met de voorwaarden van hun milieuvergunning behouden of ingericht hebben.
§ 2. Deze belasting is verschuldigd op 1 januari van het jaar volgend op het ogenblik van de beslissing tot verlenging of vernieuwing van de milieuvergunning waarbij de schuldenaar heeft gekozen voor de toepassing van artikel 13ter, § 2 of § 3, van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen.
De belasting is ook verschuldigd op 1 januari van het jaar volgend op de verjaardag van de verlenging of de uitreiking van een nieuwe milieuvergunning die aanleiding gaf tot de belasting die in het vorige lid vermeld wordt.
```

### brussels-air-climate-energy-code-2013 p-c0d15aa179e2104c5b1ce900 (context by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
Art. 4.1.2.§ 1. In artikel 2 van de ordonnantie van 25 maart 1999 betreffende de opsporing, de vaststelling, de vervolging en de bestraffing van misdrijven inzake leefmilieu worden de volgende wijzigingen aangebracht :
1° punt 4° wordt als volgt vervangen : " 4° het Brussels Wetboek van lucht, klimaat en energiebeheersing ";
2° punt 19° wordt opgeheven;
3° punt 20° wordt opgeheven;
4° punten 21°, 22°, 23°, 24°, 25°, 26°, 27°, 28° en 29° worden respectievelijk punten 19°, 20°, 21°, 22°, 23°, 24°, 25°, 26° en 27°.
§ 2. In artikel 4 van dezelfde ordonnantie worden de woorden " en van hoofdstuk 1 van titel 2 van boek 2 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing " toegevoegd na de woorden " de wet van 26 maart 1971 op de bescherming van de grondwateren ".
§ 3. In artikel 32, 1°, van dezelfde ordonnantie worden de woorden " de ordonnantie van 25 maart 1999 betreffende de beoordeling en de verbetering van de luchtkwaliteit " vervangen door de woorden " het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing ".
§ 4. Artikel 32, 13°, van dezelfde ordonnantie wordt vervangen als volgt :
" 13° in de zin van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing, hij die :
a) als aangever nalaat de wijziging te betekenen van de aangever, EPB-adviseur of architect overeenkomstig de voorschriften van artikel 2.2.9 § 2;
b) als architect de verplichtingen waarin artikel 2.2.10 voorziet of die vastgelegd werden door de Regering krachtens artikel 2.2.10 niet nakomt;
c) als aangever de verplichtingen opgelegd door artikel 2.2.9, § 4 en artikel 2.2.10, § 6 niet nakomt. ".
§ 5. Artikel 33, 14°, van dezelfde ordonnantie wordt als volgt vervangen :
" 14° in de zin van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing, hij die :
a) als aangever nalaat een EPB-adviseur aan te wijzen overeenkomstig het voorschrift van artikel 2.2.9, § 1;
b) als aangever de kennisgeving van het begin van de werkzaamheden niet bezorgt overeenkomstig de voorschriften van artikel 2.2.8;
c) als architect of aangever respectievelijk het rekenbestand of de EPB-aangifte niet bezorgt in de vormen en binnen de termijnen voorzien in artikel 2.2.11;
d) als de persoon die de verplichtingen volgens de voorwaarden vastgesteld door de Regering krachtens artikel 2.2.17 niet naleeft;
e) zijnde onderworpen aan de erkenning bedoeld in artikel 2.5.1. zonder erkenning werkt;
f) zijnde onderworpen aan de verplichting opgelegd in artikel 2.2.14, § 1, 1° deze niet naleeft;
```

### brussels-air-climate-energy-code-2013 p-8230b467ff4b6eb6a6b4466e (cited by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
Art. 4.3.1.§ 1. Artikel 2.2.3, artikelen 2.2.5 tot 2.2.11 en artikel 2.2.13, § 1 zijn niet van toepassing op de aanvragen ingediend vóór de inwerkingtreding van deze artikelen of afdelingen, zoals zal worden bepaald door de Regering.
§ 2. Artikel 2.2.13, § 2 is van toepassing :
1° op de overeenkomsten gesloten na de inwerkingtreding van deze bepaling;
2° op de openbare verkopen waarvan de verkoopvoorwaarden worden bepaald na de inwerkingtreding van deze bepaling en op voorwaarde dat de eerste zitting ten minste veertig dagen na de inwerkingtreding van deze bepaling plaatsvindt.
§ 3. Artikelen 2.3.51 tot 2.3.62 en paragrafen 4 tot 9 van artikel 4.1.1 zijn slechts van toepassing op de aanvragen van milieuvergunning of -certificaat of op de aanvragen tot verlenging van vergunning waarvan de datum van het indieningsattest dat aan de aanvrager uitgereikt werd, na hun inwerkingtreding valt.
[1 § 4. De artikelen 33 en 34, f) van de ordonnantie van 7 juni 2007 betreffende de energieprestatie en het binnenklimaat van de gebouwen blijven van toepassing zolang de artikelen 20 en 21 van dezelfde ordonnantie van kracht zijn.
De punten h) en l) van artikel 34 van de voornoemde ordonnantie van 7 juni 2007 blijven van toepassing zolang respectievelijk de artikelen 25 en 26 van dezelfde ordonnantie van kracht zijn.
De definities in artikel 3 van de voornoemde ordonnantie van 7 juni 2007, evenals de artikelen 4 en 5, blijven van toepassing op bepalingen van dezelfde ordonnantie die nog van kracht zijn.
§ 5. De artikelen 11 tot en met 16, 30, 33 en 34, a), b), c), d), e), j) en m) van de voornoemde ordonnantie van 7 juni 2007 blijven van toepassing voor de aanvragen zoals bedoeld in artikel 3, 15° en ingediend vóór de dag van de inwerkingtreding van artikel 4.2.2 van dit wetboek.
§ 6. De artikelen van de voornoemde ordonnantie van 7 juni 2007, bedoeld in de paragrafen 4 en 5, zijn onderworpen aan het Wetboek van inspectie, preventie, vaststelling en bestraffing van milieumisdrijven, en milieuaansprakelijkheid.
§ 7. De artikelen 2.5.2, 2.5.3, 2.5.4 en 2.5.5. van dit wetboek zijn van toepassing op personen onderworpen aan de toekenning van een erkenning op grond van de bepalingen van de voornoemde ordonnantie van 7 juni 2007 die nog van kracht zijn.]1
----------
(1)<ORD 2015-12-18/51, art. 17, 004; Inwerkingtreding : 23-01-2016>
TITEL 4. - Inwerkingtreding
```

### brussels-air-climate-energy-code-2013 p-cc6b6b5e6ab53b9cbd7c32c8 (cited by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
Art. 4.4.1.(vroeger artikel 4.4.2)
De Regering bepaalt de datum waarop de bepalingen van boek 2 in werking treden. Artikel 4.2.4. treedt in werking samen met de bepaling van boek 2, titel 3. De Regering bepaalt ook de datum van inwerkingtreding van artikelen 4.1.2, § 1, 2°, § 2, § 4, § 5, § 6, en 4.2.2.
(NOTA : Inwerkingtreding van art. 2.3.51 tot en met 2.3.61 en 2.5.1 vastgesteld op 05-02-2014, door BESL 2014-01-16/14, art. 13)
(NOTA : Inwerkingtreding van art. 2.1.1 tem 2.2.12, 2.2.13, § 1, 2.2.18, 2.5.1 tem 2.5.5, 2.6.1, 2.6.4, 2.6.5, 4.1.2, § 1, 2°, 4.1.2, § 2, 4.1.2, § 4, 4.1.2, § 5 en bijlagen 2.1 en 2.2 vastgesteld op 01-01-2015, door BESL 2014-04-03/35, art. 37, L1)
(NOTA : Inwerkingtreding van Artikel 4.2.2 vastgesteld op 01-01-2015, , behalve wat de volgende artikelen van de ordonnantie van 7 juni 2007 betreffende de energieprestatie en het binnenklimaat van gebouwen betreft :
1° artikelen 18, §§ 2 tem 5, 25 en 26;
2° artikelen 19, 20, 21 en 32,
door BESL 2014-04-03/35, art. 37, L2)
(NOTA : Inwerkingtreding van artikel 2.5.6 vastgesteld op 30-05-2014 door BESL 2014-04-24/36, art. 20)
(NOTA : Inwerkingtreding van art. 2.4.5 en 2.4.7 vastgesteld op 01-08-2014 door BESL 2014-05-15/60, art. 16)
(NOTA : Inwerkingtreding van art. 2.2.13, § 2 en § 4; 2.2.14, § 1 en § 3 vastgesteld op 01-01-2017 door BESL 2016-10-06/14, art. 50, eerste lid)
(NOTA : Inwerkingtreding van art. 2.2.13, § 3 en 2.2.14, § 2 vastgesteld op 01-07-2015 door BESL 2016-10-06/14, art. 50, tweede lid)
(NOTA : Inwerkingtreding van art. 4.2.2 vastgesteld op 01-01-2017 - in wat betreft art. 18, §§ 2 tot en met 5; 25 van ORD 2007-06-07/70 - door BESL 2016-10-06/14, art. 50, derde lid, 1°)
(NOTA : Inwerkingtreding van art. 4.2.2 vastgesteld op 01-07-2015 - in wat betreft art. 26 van ORD 2007-06-07/70 - door BESL 2016-10-06/14, art. 50, derde lid, 2°)
(NOTA : Inwerkingtreding van artikelen 2.2.21 tot 2.2.25 ; 2.4.3 ; 2.6.3 ; 2.6.6 vastgesteld op 01-07-2019 door BESL 2018-06-14/19, art. 27)
(NOTA : Inwerkingtreding van artikelen 2.2.15 ; 2.2.16 ; 2.6.2 vastgesteld op 01-01-2019 door BESL 2018-06-21/16, art. 6.2.2)
(NOTA : Inwerkingtreding van artikel 4.2.2 vastgesteld op 01-01-2019 door BESL 2018-06-21/15, art. 7.3.2, voor wat artikelen 20 en 21 van de ordonnantie van 7 juni 2007 houdende de energieprestatie en het binnenklimaat van gebouwen betreft.)
(NOTA : Inwerkingtreding van artikel 4.2.2 vastgesteld op 01-01-2019 door BESL 2018-06-21/16, art. 6.2.2, voor wat artikelen 32 en 19 van de ordonnantie van 7 juni 2007 houdende de energieprestatie en het binnenklimaat van gebouwen betreft.)TITEL 5. - Algemene coördinatie
```

### brussels-air-climate-energy-code-2013 p-21e0361630066555ee7d9d86 (context by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
Art. 4.5.1. § 1. De Regering kan de bepalingen coördineren van onderhavig Wetboek met de bepalingen die ze uitdrukkelijk of impliciet zouden hebben gewijzigd.
§ 2. Daartoe kan zij :
1° de volgorde, de nummering en, meer in het algemeen, de voorstelling van de te coördineren bepalingen wijzigen;
2° de verwijzingen opgenomen in de te coördineren bepalingen wijzigen teneinde ze overeen te laten stemmen met de nieuwe nummering;
3° de redactie van de te coördineren bepalingen wijzigen ten einde de overeenstemming ervan te verzekeren en de terminologie ervan eenvormig te maken zonder dat afbreuk kan worden gedaan aan de beginselen ingeschreven in deze bepalingen;
4° de voorstelling aanpassen van de verwijzingen naar de bepalingen opgenomen in de coördinatie door andere bepalingen die er niet in opgenomen zijn.
```

### brussels-air-climate-energy-code-2013 p-4c6b368c2336eddcb6e1385f (context by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
Art. 4.2.4. De ordonnantie van 14 mei 2009 betreffende de vervoerplannen wordt opgeheven.
TITEL 3. - Overgangsbepalingen
```

### brussels-air-climate-energy-code-2013-fr p-265199e5891336f119908fbb (context by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
Art. 4.1.1. § 1er. A l'article 10 de l'ordonnance du 5 juin 1997 relative aux permis d'environnement, le point 5° " en cas de projet soumis aux dispositions de l'ordonnance relative à la performance énergétique et au climat intérieur des bâtiments, un exemplaire de la proposition PEB " est abrogé.
§ 2. A l'article 18, § 2, 3°, de la même ordonnance, les mots " et les éléments de la proposition PEB " sont abrogés.
§ 3. A l'article 37, 4°, de la même ordonnance, les mots " et la proposition PEB, en ce compris l'étude de faisabilité, si elle est requise " sont abrogés.
§ 4. Dans la même ordonnance, il est inséré un article 13bis, ainsi qu'un article 13ter rédigés comme suit :
" Article 13bis. - Emplacements de parcage
Un permis ou un certificat d'environnement portant sur des emplacements de parcage accessoires à un immeuble ou à une partie d'immeuble ne pourra être délivré que dans la limite du nombre d'emplacements résultant de l'application des articles 2.3.53 et 2.3.54 du Code bruxellois de l'Air, du Climat et de la maîtrise de l'énergie.
```

### brussels-air-climate-energy-code-2013-fr p-b9624af50e97b094757a5d41 (cited by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
Art. 13ter. § 1er. Le titulaire d'un permis d'environnement en cours au jour de l'entrée en vigueur des articles 2.3.53 et 2.3.54 du Code bruxellois de l'Air, du Climat et de la maîtrise de l'énergie autorisant des emplacements de parcage excédentaires au sens de ce Code, peut, à tout moment, renoncer en tout ou en partie au maintien de ces emplacements de parcage excédentaires.
Cette renonciation prend la forme soit d'une suppression totale ou partielle de ces emplacements, soit d'une conversion de tout ou partie de ces emplacements en places de parkings mises à disposition exclusive des riverains, par voie de location, de vente ou de tout autre mécanisme conférant à ceux-ci un droit d'utilisation exclusive, soit d'une combinaison de ces deux procédés, soit de leur réaffectation aux autres fins décrites à l'article 2.3.52, § 3, point 4°, du Code bruxellois de l'Air, du Climat et de la maîtrise de l'Energie.
Les effets de cette renonciation sont définitifs et irrévocables.
La renonciation est notifiée conformément à l'article 7bis.
§ 2. Tant qu'il n'a pas renoncé aux emplacements de parcage excédentaires, le titulaire d'un permis d'environnement visé au paragraphe 1er peut cependant en demander la prolongation en conservant l'ensemble de ces emplacements de parcage, même excédentaires, moyennant le paiement de la charge visée à l'article 2.3.55 du Code bruxellois de l'Air, du Climat et de la maîtrise de l'énergie.
§ 3. Pour les installations couvertes par un permis d'environnement visé au § 1er, l'autorité compétente peut délivrer, à l'expiration du permis et de sa prolongation et si l'exploitant en fait la demande, un nouveau permis d'environnement portant sur des emplacements de parcage excédentaires existants et précédemment autorisés, moyennant le paiement de la charge visée à l'article 2.3.55 du Code bruxellois de l'Air, du Climat et de la maîtrise de l'énergie. Le Gouvernement peut limiter la durée de ce permis à dater de sa délivrance en tant qu'il vise des emplacements de parcage excédentaires au sens de ce Code.
§ 4. Les titulaires de permis visés aux paragraphes 2 et 3 sont admis, à l'occasion de leur demande de prolongation ou de demande d'un nouveau permis d'environnement, à invoquer les dispositions de l'article 2.3.54, § 4 du Code bruxellois de l'air, du climat et de la maîtrise de l'énergie.
Le cas échéant, la personne qui sollicite la prolongation ou le nouveau permis d'environnement déterminera, dans sa demande, le nombre d'emplacements de parcage devant être réaffectés aux fonctions déterminées à l'article 2.3.52, § 3, point 3°, du Code bruxellois de l'air, du climat et de la maîtrise de l'énergie.
En tant qu'il porte sur des emplacements de parcage autorisés par application des alinéas qui précèdent, la durée du nouveau permis n'est pas limitée en application du paragraphe 3 du présent article. ".
§ 5. A l'article 18, § 2, de la même ordonnance, tel que modifié par l'ordonnance du 7 juin 2007, est inséré le point suivant :
" 5° le cas échéant, la mention d'une demande de dérogation en vertu de l'article 2.3.54, § 4, du Code bruxellois de l'air, du climat et de la maîtrise de l'énergie, ainsi que des raisons invoquées à l'appui de celle-ci; ".
Les points 5°, 6° et 7° de cette disposition deviennent respectivement les points 6°, 7° et 8°.
§ 6. A l'article 26, alinéa 1er, de la même ordonnance, est inséré le point suivant :
" 7° le cas échéant, la description et l'évaluation détaillées et précises des raisons justifiant une dérogation en vertu de l'article 2.3.54, § 4, du Code bruxellois de l'Air, du Climat et de la maîtrise de l'énergie; ".
Les points 7° et 8° de cette disposition deviennent respectivement les points 8° et 9°.
§ 7. L'article 37 de la même ordonnance est modifié comme suit :
a) A l'alinéa 2 est insérée la disposition suivante :
" 7° le cas échéant, la description et l'évaluation détaillées et précises des raisons justifiant une dérogation en vertu de l'article 2.3.54, § 4, du Code bruxellois de l'air, du climat et de la maîtrise de l'énergie; ".
Les points 7° et 8° de cette disposition deviennent respectivement les points 8° et 9°.
b) Il est inséré un nouvel alinéa 3, rédigé comme suit : " Conformément à l'article 2.3.54, § 4, du Code bruxellois de l'Air, du Climat et de la maîtrise de l'Energie, si la demande implique une dérogation qui concerne plus de dix emplacements supplémentaires, le rapport d'incidences visé à l'alinéa précédent doit être établi par une personne agréée à cet effet. ".
```

### brussels-air-climate-energy-code-2013-fr p-440a7abdd1dc5ac721240cee (cited by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
L'actuel alinéa 3 devient l'alinéa 4.
§ 8. Dans l'article 48, § 1er, de la même ordonnance est inséré un nouvel alinéa 2 rédigé comme suit :
" Si la demande implique une dérogation en vertu de l'article 2.3.54, § 4, du Code bruxellois de l'Air, du Climat et de la maîtrise de l'Energie, elle contient également un rapport d'incidences établi par une personne enregistrée ou agréée à cet effet. Conformément à l'article 2.3.54, § 4, du Code bruxellois de l'Air, du Climat et de la maîtrise de l'Energie, si la demande implique une dérogation qui concerne plus de dix emplacements supplémentaires, le rapport d'incidences doit être établi par une personne enregistrée ou agréée à cet effet. Ce rapport d'incidences comporte une description et une évaluation détaillées et précises des raisons justifiant cette dérogation, de ses incidences sur l'environnement et la mobilité et ainsi que des mesures visant à éviter, supprimer ou réduire celles-ci. ".
L'actuel alinéa 2 devient l'alinéa 3.
§ 9. L'article 62 de la même ordonnance est modifié comme suit.
Le paragraphe 3, alinéa 1er, est complété comme suit :
" 4° le cas échéant, une évaluation, établie par une personne enregistrée ou agréée à cet effet, comportant une description et une évaluation détaillées et précises des raisons justifiant une dérogation en vertu de l'article 2.3.54, § 4, du Code bruxellois de l'Air, du Climat et de la maîtrise de l'Energie, de ses incidences sur l'environnement et la mobilité ainsi que des mesures visant à éviter, supprimer ou réduire celles-ci. Si la demande implique une dérogation qui concerne plus de dix emplacements supplémentaires, l'évaluation des incidences est établie par une personne enregistrée ou agréée à cet effet. ".
La seconde phrase du paragraphe 6, alinéa 1er, est complétée comme suit : ", et statue le cas échéant sur la justification du nombre d'emplacements de parcage autorisé en application de l'article 2.3.54, § 4 du Code bruxellois de l'Air, du Climat et de la maîtrise de l'Energie, en dérogation aux articles 2.3.53 et 2.3.54, §§ 1er à 3 du même Code. ".
Un nouvel alinéa 2, rédigé comme suit, est ajouté au paragraphe 6 : " Sans préjudice de l'article 13ter, § 2, l'autorité compétente refuse partiellement la prolongation pour la partie du permis d'environnement qui concerne des emplacements de parcage excédentaires au sens du Code bruxellois de l'Air, du Climat et de la maîtrise de l'énergie. ".
La seconde phrase du paragraphe 6, alinéa 2 (devenu alinéa 3), est complétée comme suit :
" Toutefois, en tant qu'elle porte sur la partie du permis d'environnement qui concerne des emplacements de parcage excédant les normes fixées par les articles 2.3.53 et 2.3.54, §§ 1er à 3, du Code bruxellois de l'Air, du Climat et de la maîtrise de l'énergie, le permis est prolongé aux conditions contenues dans la demande de prolongation, sans préjudice de l'article 13ter, § 2. ".
CHAPITRE 2. - Modifications de l'ordonnance du 25 mars 1999 relative à la recherche, la constatation, la poursuite et la répression des infractions en matière d'environnement
```

### brussels-air-climate-energy-code-2013-fr p-0d34d72a15d66319d23b62ae (context by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
Art. 4.1.2.§ 1er. A l'article 2 de l'ordonnance du 25 mars 1999 relative à la recherche, la constatation, la poursuite et la répression des infractions en matière d'environnement, sont apportées les modifications suivantes :
1° le point 4° est remplacé par ce qui suit : " 4° le Code bruxellois de l'air, du climat et de la maîtrise de l'énergie ";
2° le point 19° est abrogé;
3° le point 20° est abrogé;
4° les points 21°, 22°, 23°, 24°, 25°, 26°, 27°, 28° et 29° deviennent respectivement les points 19°, 20°, 21°, 22°, 23°, 24°, 25°, 26° et 27°.
§ 2. A l'article 4 de la même ordonnance, les mots " et du chapitre 1er du titre 2 du livre 2 du Code bruxellois de l'Air, du Climat et de la maîtrise de l'Energie " sont insérés après les mots " la loi du 26 mars 1971 sur la protection des eaux souterraines ".
§ 3. A l'article 32, 1°, de la même ordonnance, les mots " de l'ordonnance du 25 mars 1999 relative à l'évaluation et l'amélioration de la qualité de l'air ambiant " sont remplacés par les termes " du Code bruxellois de l'Air, du Climat et de la maîtrise de l'énergie ".
§ 4. L'article 32, 13°, de la même ordonnance est remplacé par ce qui suit :
" 13° au sens du Code bruxellois de l'Air, du Climat et de la maîtrise de l'énergie, celui qui :
a) étant déclarant, omet de notifier le changement de déclarant, de conseiller PEB ou de l'architecte chargé du contrôle de l'exécution des travaux conformément au prescrit de l'article 2.2.9, § 2;
b) étant architecte, ne respecte pas les obligations imposées par l'article 2.2.10 ou arrêtées par le Gouvernement en vertu de l'article 2.2.10;
c) étant déclarant, ne respecte pas les obligations imposées par l'article 2.2.9, § 4 et l'article 2.2.10, § 6. ".
§ 5. L'article 33, 14°, de la même ordonnance est remplacé par ce qui suit :
" 14° au sens du Code bruxellois de l'Air, du Climat et de maîtrise de l'énergie :
a) étant déclarant, omet de désigner un conseiller PEB conformément au prescrit de l'article 2.2.9, § 1er;
b) étant déclarant, ne transmet pas la notification de début des travaux conformément au prescrit de l'article 2.2.8;
c) étant architecte ou déclarant, ne notifie pas respectivement le fichier de calcul ou la déclaration PEB dans les formes et délais prévus à l'article 2.2.11;
d) étant la personne à qui il incombe de respecter les obligations dans les conditions arrêtées par le Gouvernement en vertu de l'article 2.2.17, ne les respecte pas;
e) étant la personne soumise à agrément visée à l'article 2.5.1, exerce sans être agréée;
f) étant soumis à l'obligation imposée à l'article 2.2.14, § 1er, 1°, ne la respecte pas;
```

