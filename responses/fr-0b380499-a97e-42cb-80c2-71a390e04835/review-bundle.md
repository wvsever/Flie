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
  "seconds": 11.9,
  "detail": "run by the remote factory executor at 726c20695c3f1d61bc45541da464e5dbe41ed2e1"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.5,
  "detail": "run by the remote factory executor at 726c20695c3f1d61bc45541da464e5dbe41ed2e1"
 }
]
```

## lk-24e3a3e8-e539-47f7-9341-dda506ab58ba

- inputSha256: `e76bc58a1567da33aa1460c6fc84032c9151e6d0f1b1c3e0fe2a9afaef815d32`
- dependencyDigests: `{}`
- passages: foreign-workers-act-1999-recopy-2026-12/p-8f2b641ec1a17d694867de27 (context), foreign-workers-act-1999-recopy-2026-12/p-ebf497603a6cd8f44afff39e (cited), foreign-workers-act-1999-recopy-2026-12/p-ede3dbbbe203290b12f48f77 (cited), foreign-workers-act-1999-recopy-2026-12/p-a5dbcd0c8a5d9c5ce7dc15e8 (cited), foreign-workers-act-1999-recopy-2026-12/p-a8838de8ea287504881aafcc (context), foreign-workers-act-1999-recopy-2026-12/p-86197da7b4d90aaf8448822e (context), foreign-workers-act-1999-recopy-2026-12/p-c857e2895f30e7eb51a8ef94 (cited), foreign-workers-act-1999-recopy-2026-12/p-c2c756c4b11dc76feb528d18 (context), special-act-institutional-reform-1980-08-08/p-dab5007acdd555dfc8cf9560 (context), special-act-institutional-reform-1980-08-08/p-7b56c866e068f62df50747eb (cited), special-act-institutional-reform-1980-08-08/p-c22e3b59151beee3b2beeb62 (context), criminal-code-book-1-introduction-act-2024-02-29/p-99df833b74d2e002d6d4276e (context), criminal-code-book-1-introduction-act-2024-02-29/p-9a6e1377e8647755f16c613a (cited), criminal-code-book-1-introduction-act-2024-02-29/p-2c025f9cf55afa75c207eb8e (cited), criminal-code-book-1-introduction-act-2024-02-29/p-106075a4d6f6db30207f0222 (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context), criminal-surcharges-act-1952-03-05/p-89eb1a6ac3e921f13e3a70a0 (context), criminal-surcharges-act-1952-03-05/p-ffcd467d4bd7204ab2e43494 (cited), criminal-surcharges-act-1952-03-05/p-6d0586e79d3bb6823797130b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-24e3a3e8-e539-47f7-9341-dda506ab58ba","kind":"obligation","title":"Walloon art. 12, § 2: an employer of a third-country national who does not check the residence permit beforehand, keep a copy or its data available for inspection during the employment, or declare start and end is punished like § 1 (6 months to 3 years and/or EUR 600-6,000, or an administrative fine of EUR 300-3,000, per worker; level 2 with criminal fines x8 for facts from 1 September 2026); a forged permit counts only if the employer knew","jurisdiction":"BE-WAL","evidence":[{"id":"e1","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ebf497603a6cd8f44afff39e","quote":"Art. 12_WAALS_GEWEST."},{"id":"e2","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ebf497603a6cd8f44afff39e","quote":"Wordt gestraft hetzij met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6.000 euro of met"},{"id":"e3","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ebf497603a6cd8f44afff39e","quote":"hetzij met een administratieve geldboete van 300 tot 3000 euro, de werkgever, zijn aangestelde of zijn lasthebber die"},{"id":"e4","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ebf497603a6cd8f44afff39e","quote":"die tijdens de tewerkstelling van een onderdaan van een derde land:"},{"id":"e5","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ebf497603a6cd8f44afff39e","quote":"1° niet vooraf heeft nagegaan of laatstgenoemde over een geldige verblijfsvergunning dan wel over een andere machtiging tot verblijf beschikt;"},{"id":"e6","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ebf497603a6cd8f44afff39e","quote":"niet ten minste voor de duur van de tewerkstelling een afschrift of de gegevens van de verblijfsvergunning of een andere machtiging tot verblijf beschikbaar heeft gehouden voor de bevoegde inspectiediensten;"},{"id":"e7","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ebf497603a6cd8f44afff39e","quote":"die niet aangifte heeft gedaan van de aanvang en de be"},{"id":"e8","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ebf497603a6cd8f44afff39e","quote":"van zijn tewerkstelling overeenkomstig de wettelijke en reglementaire bepalingen."},{"id":"e9","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ebf497603a6cd8f44afff39e","quote":"In het geval dat de verblijfsvergunning of de andere machtiging tot verblijf die door de buitenlandse onderdaan wordt voorgelegd een vervalsing is, is de in het eerste lid bedoelde sanctie van toepassing wanneer het bewezen is dat de werkgever op de hoogte was dat dit document een vervalsing was."},{"id":"e10","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ebf497603a6cd8f44afff39e","quote":"uitgezonderd de normen betreffende de arbeidskaart verstrekt in functie van de bijzondere verblijfstoestand van betrokkenen"},{"id":"e11","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ede3dbbbe203290b12f48f77","quote":"De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers."},{"id":"e12","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ede3dbbbe203290b12f48f77","quote":"Voor de inbreuken als bedoeld in §§ 1, 2 en 4, kan de rechter bovendien de veroordeelde het verbod opleggen om gedurende een periode van"},{"id":"e13","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ede3dbbbe203290b12f48f77","quote":"Voor de inbreuken als bedoeld in §§ 1, 2 en 4, kan de rechter bovendien, mits hij zijn beslissing ter zake met redenen omkleedt, de gehele of gedeeltelijke sluiting van de onderneming of inrichting waar de inbreuken werden begaan, bevelen"},{"id":"e14","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ede3dbbbe203290b12f48f77","quote":"straffen slechts opleggen wanneer dit noodzakelijk is om de inbreuken te doen stoppen of om te voorkomen dat zij zich herhalen, op voorwaarde dat de veroordeling tot deze straffen in verhouding staat tot het geheel van de betrokken sociaal-economische belangen."},{"id":"e15","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-a5dbcd0c8a5d9c5ce7dc15e8","quote":"Elke inbreuk op de beschikking van het vonnis of van het arrest waarbij een verbod of sluiting wordt opgelegd met toepassing van"},{"id":"e16","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-a5dbcd0c8a5d9c5ce7dc15e8","quote":"(1)<DWG 2019-02-28/25, art. 113, 013; Inwerkingtreding : 01-07-2019>"},{"id":"e17","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-c857e2895f30e7eb51a8ef94","quote":"De bepalingen van hoofdstuk 9 van het decreet van 28 februari 2019 betreffende de controle van de wetgevingen en reglementeringen inzake het economisch beleid"},{"id":"e18","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-7b56c866e068f62df50747eb","quote":"de bepalingen van Boek I van het Strafwetboek zijn hierop van toepassing, behoudens de uitzonderingen die voor bijzondere inbreuken door een decreet kunnen worden gesteld"},{"id":"e19","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-9a6e1377e8647755f16c613a","quote":"worden de bepalingen van dit boek toegepast op de misdrijven die bij boek II alsook bij die bijzondere wetten en verordeningen strafbaar zijn gesteld."},{"id":"e20","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"indien het maximum van de hoofdstraf bestaat uit een jaar gevangenisstraf tot ten hoogste drie jaar gevangenisstraf, moet dit worden gelezen als een straf van niveau 2"},{"id":"e21","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"bestaat het minimale en maximale bedrag van de geldboete uit het bedrag dat in de bijzondere strafwet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek."},{"id":"e22","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"In dat laatste geval wordt het bedrag van de geldboete verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen"},{"id":"e23","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"legt de rechter geen zwaardere straf op dan diegene die in de bijzondere strafwet is bepaald."},{"id":"e24","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e25","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"Voor de bijzondere wetten en reglementen die geen strafniveau bepalen, is artikel 78, "},{"id":"e26","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"tweede lid, van het Strafwetboek van 29 februari 2024 van toepassing."},{"id":"e27","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"(3)<W 2026-03-16/16, art. 2, 012; Inwerkingtreding : 01-09-2026>"},{"id":"e28","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-a5dbcd0c8a5d9c5ce7dc15e8","quote":"wordt bestraft met een sanctie van § 3."}],"actor":{"text":"Employer, its appointee (aangestelde) or agent (lasthebber) that employs a third-country national (onderdaan van een derde land), in the Walloon Region.","evidenceIds":["e1","e3","e4"]},"action":{"text":"During the employment of a third-country national, in breach of the Act of 30 April 1999 and its implementing measures (other than the norms on the work card issued because of the special residence situation of the persons concerned), the employer must (1°) check beforehand that the national holds a valid residence permit or another authorisation to stay, (2°) keep a copy or the data of that permit or authorisation available to the competent inspection services for at least the duration of the employment, and (3°) declare the start and end of the employment in accordance with the statutory and regulatory provisions; failing any of these is punished (Walloon art. 12, § 2).","evidenceIds":["e4","e5","e6","e7","e8","e10"]},"conditions":[{"text":"The court may in addition ban the convicted person, for one month to three years, from operating the undertaking or establishment where the offence was committed, in whole or in part, or from being employed there (§ 5), or, with reasons, order its whole or partial closure for one month to three years (§ 6); it may do so only where necessary to stop the offences or prevent their repetition and in proportion to the socio-economic interests concerned (§ 8). A breach of such a ban or closure is punished with the sanction of § 3 (§ 9).","evidenceIds":["e12","e13","e14","e15","e28"]}],"exceptions":[{"text":"If the residence permit or other authorisation to stay presented by the foreign national is a forgery, the sanction of § 2, first paragraph, applies only when it is proven that the employer knew the document was forged.","evidenceIds":["e9"]}],"timing":[{"text":"Walloon wording of art. 12 in force from 1 July 2019 (decree of 28 February 2019, art. 113, per the Justel note).","evidenceIds":["e16"]},{"text":"Book I of the Criminal Code (Act of 29 February 2024) entered into force on 1 September 2026 (art. 38), as did art. 1, third paragraph, of the Act of 5 March 1952 (Act of 16 March 2026); the level-2 reading and the multiplication by 8 apply to facts from that date, earlier facts keep the surcharges applicable at the time of the facts.","evidenceIds":["e24","e21","e22","e27"]}],"quantities":[{"text":"Statutory penalty (§ 2): either imprisonment of six months to three years and a criminal fine of EUR 600 to 6,000, or one of these, or an administrative fine of EUR 300 to 3,000; the fine is multiplied by the number of workers concerned. The criminal amounts are the nominal amounts of the special law, not the payable amounts.","evidenceIds":["e2","e3","e11"]},{"text":"Facts from 1 September 2026: Book I of the Criminal Code applies (Special Act of 8 August 1980, art. 11; Criminal Code art. 77) and art. 78, § 1, 7° reads the penalty (maximum three years' imprisonment) as a level-2 penalty; under art. 78, § 1, second paragraph, the minimum and maximum criminal fine are the statutory amounts multiplied by 8, i.e. EUR 4,800 to 48,000 per worker concerned (arithmetic on the quoted rule), and the judge imposes no heavier penalty than the special law sets. Art. 1, third paragraph, of the Act of 5 March 1952 (added by art. 2 of the Act of 16 March 2026, in force 1 September 2026) sends special laws and regulations that set no penalty level to art. 78, § 1, second paragraph, of the Criminal Code, so the multiplication by 8 is the reading of these amounts; the explanatory memorandum of the Social Penal Code bill (Chamber 56-1373/001) reads the 2.5 surcharge decimes of art. 1, first paragraph, on top (a multiplication by 10), which is a parliamentary reading and not law (open question 49 in docs/open-questions-details.md, closed on 10 December 2026 on the value of the legal instruments, 8).","evidenceIds":["e18","e19","e20","e21","e23","e24","e25","e26","e27"]},{"text":"Facts before 1 September 2026: the statutory criminal fine amounts are increased by the criminal surcharges (opdeciemen) applicable at the time of the facts.","evidenceIds":["e21","e22"]},{"text":"The administrative fine follows chapter 9 of the Walloon decree of 28 February 2019 (Walloon art. 14); whether art. 78 or any surcharge affects it is not stated in the archived texts and stays unknown.","evidenceIds":["e3","e17"]}],"limitations":["Research package rq-a10f6cc08d0d2c3bf99a7bd81385e6f3; Act of 30 April 1999 on the employment of foreign workers, Justel consolidated text (updated to 9 July 2026) with regional variants, Walloon variant of art. 12, § 2, with §§ 5, 6, 8 and 9.","Current applicability and effective period are unverified beyond the publisher's version metadata cited here; the authentic publication (Belgisch Staatsblad) was not read.","Walloon text, recorded because Flie targets Belgian companies generally. The German-speaking Community variant of art. 12 at the start of p-c4241f98c545c711df590188 is not used.","Book I of the Criminal Code applies to penalties set by decree unless a decree makes an exception for specific offences (Special Act of 8 August 1980, art. 11; Criminal Code art. 77); unlike the Flemish variant there is no Walloon art. 16 in the archived Act, and the Walloon decree of 28 February 2019 (possible exceptions for specific offences; the rules on administrative fines applied by Walloon art. 14) was not read, so a Walloon exception would not show. Other consequences of art. 78 (attempt, mitigating circumstances) and arts. 2 and 36 of the Code are not stated. Walloon amendments after the archived Justel copy (updated to 9 July 2026) were not verified.","The 'statutory and regulatory provisions' on declaring the start and end of employment (3°) were not read for this record; the declaration channel and its content stay unknown. Who is a third-country national is not defined in the passages read. The illegal-stay offence of § 1 is in lk-c48bbb15-d70e-41e8-9c09-71df020b3b32; the permit and card offences of § 3 are in lk-a78f2e6e-096e-4f33-a2d5-97ba32b57932.","Second-reader check 2026-12-08 (on the original record): added the forged-document exception of § 2, last paragraph.","LR5 improvement 2026-12-16 (Opus, after blind final reviews run-lr5-opus-w12-fin2-fa and -fb): split from lk-1ab5e1e5-8abc-4877-a0d4-f3fe91edfcc0, which joined the three separately sanctioned offences of Walloon art. 12 (§§ 1, 2 and 3) with different penalties and court measures; this record states only § 2 (residence check, copy or data kept available and start/end declaration for a third-country national, with the forged-document rule), with its own penalty, its art. 78 reading from 1 September 2026 and the basis of the multiplication by 8 in art. 1, third paragraph, of the Act of 5 March 1952. The other offences are in lk-c48bbb15-d70e-41e8-9c09-71df020b3b32 (§ 1) and lk-a78f2e6e-096e-4f33-a2d5-97ba32b57932 (§ 3); § 4 (bringing in foreign nationals, fees, misleading intermediation; applies to anyone) is not stated in any record of this split.","Research proposition, not validated; empty collections do not imply absence of conditions, exceptions or timing. Not legal advice and no executable rule; Flie never assesses residence status or permits.","Evidence repair, 23 December 2026: the quotations from foreign-workers-act-1999 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1ab5e1e5-8abc-4877-a0d4-f3fe91edfcc0","evidenceIds":["e5"],"note":"Walloon art. 12, § 2 (residence-check, copy and declaration duties), split from the record that joined §§ 1, 2 and 3."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e24","e27"],"note":"Latest start of the parts stated: the application of the new Criminal Code to these penalties, from 1 September 2026 (art. 38 of the Act of 29 February 2024; Justel note 3 to the surcharges Act of 5 March 1952). The offence in art. 12 § 2 of the Act of 30 April 1999, Walloon version, dates from 1 July 2019."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6b20fd77-5549-41d7-9344-2cfa2aa9e855

- inputSha256: `6c94853e82ef7d8028390add7bb5ad6e4bb94252a6bf981919653211169bd967`
- dependencyDigests: `{}`
- passages: foreign-workers-act-1999-recopy-2026-12/p-9e76b93edec94ee440358e3d (context), foreign-workers-act-1999-recopy-2026-12/p-171dfe97c465ce2b81781add (cited), foreign-workers-act-1999-recopy-2026-12/p-641e02ebc1b9fee0abafb6a3 (context), foreign-workers-act-1999-recopy-2026-12/p-c2c756c4b11dc76feb528d18 (context), foreign-workers-act-1999-recopy-2026-12/p-ae35a3ed9507b2813d730353 (cited), foreign-workers-act-1999-recopy-2026-12/p-b00888ce3b0cfe04f2d1aa0e (context), criminal-code-book-1-introduction-act-2024-02-29/p-99df833b74d2e002d6d4276e (context), criminal-code-book-1-introduction-act-2024-02-29/p-9a6e1377e8647755f16c613a (cited), criminal-code-book-1-introduction-act-2024-02-29/p-2c025f9cf55afa75c207eb8e (cited), criminal-code-book-1-introduction-act-2024-02-29/p-106075a4d6f6db30207f0222 (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context), foreign-workers-act-1999-recopy-2026-12/p-86197da7b4d90aaf8448822e (context), foreign-workers-act-1999-recopy-2026-12/p-c857e2895f30e7eb51a8ef94 (cited), criminal-surcharges-act-1952-03-05/p-89eb1a6ac3e921f13e3a70a0 (context), criminal-surcharges-act-1952-03-05/p-ffcd467d4bd7204ab2e43494 (cited), criminal-surcharges-act-1952-03-05/p-6d0586e79d3bb6823797130b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6b20fd77-5549-41d7-9344-2cfa2aa9e855","kind":"prohibition","title":"Flemish penalties (art. 12/3) for bringing in foreign nationals for work, charging fees for jobs or formalities, and misleading intermediation: statutory 6 months to 3 years and/or EUR 600 to 6,000 per foreign national, read as a level-2 penalty with fines x8 for facts from 1 September 2026","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-171dfe97c465ce2b81781add","quote":"een buitenlandse onderdaan België hebben laten binnenkomen om er te worden tewerkgesteld, of daaraan hebben bijgedragen, tenzij de buitenlandse onderdaan in het bezit is van een geldige arbeidskaart"},{"id":"e2","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-171dfe97c465ce2b81781add","quote":"een buitenlandse onderdaan hebben beloofd, tegen betaling van welke vergoeding ook, hetzij een betrekking voor hem te zoeken, hetzij hem een betrekking te bezorgen, hetzij formaliteiten te vervullen voor zijn tewerkstelling in België;"},{"id":"e3","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-171dfe97c465ce2b81781add","quote":"zijn opgetreden tussen de volgende personen en autoriteiten en er daden zijn gesteld die die personen of autoriteiten op een dwaalspoor kunnen brengen:"},{"id":"e4","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-171dfe97c465ce2b81781add","quote":"worden personen gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen"},{"id":"e5","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-171dfe97c465ce2b81781add","quote":"De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen."},{"id":"e6","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ae35a3ed9507b2813d730353","quote":"Alle bepalingen van boek 1 van het Strafwetboek, met uitzondering van hoofdstuk V, zijn van toepassing op de inbreuken, vermeld in deze wet."},{"id":"e7","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-9a6e1377e8647755f16c613a","quote":"worden de bepalingen van dit boek toegepast op de misdrijven die bij boek II alsook bij die bijzondere wetten en verordeningen strafbaar zijn gesteld."},{"id":"e8","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"indien het maximum van de hoofdstraf bestaat uit een jaar gevangenisstraf tot ten hoogste drie jaar gevangenisstraf, moet dit worden gelezen als een straf van niveau 2"},{"id":"e9","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"bestaat het minimale en maximale bedrag van de geldboete uit het bedrag dat in de bijzondere strafwet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek."},{"id":"e10","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"In dat laatste geval wordt het bedrag van de geldboete verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen"},{"id":"e11","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"legt de rechter geen zwaardere straf op dan diegene die in de bijzondere strafwet is bepaald."},{"id":"e12","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e13","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-c857e2895f30e7eb51a8ef94","quote":"In geval van herhaling binnen vijf jaar kan de maximale straf, vermeld in artikel 12 tot en met 12/4, op het dubbele van het maximum worden gebracht."},{"id":"e14","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"Voor de bijzondere wetten en reglementen die geen strafniveau bepalen, is artikel 78, "},{"id":"e15","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"tweede lid, van het Strafwetboek van 29 februari 2024 van toepassing."},{"id":"e16","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"(3)<W 2026-03-16/16, art. 2, 012; Inwerkingtreding : 01-09-2026>"}],"actor":{"text":"Any person (not only employers) in the Flemish Region.","evidenceIds":["e4"]},"action":{"text":"Must not bring or help a foreign national into Belgium to work without a valid work card (unless a permit can be obtained after arrival), promise or charge any fee for finding a job or doing formalities, or act as a misleading intermediary between a foreign national, an employer and the authorities.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"The new Book I of the Criminal Code (Act of 29 February 2024) entered into force on 1 September 2026 (art. 38), as did art. 1, third paragraph, of the Act of 5 March 1952 (Act of 16 March 2026); the level-2 reading and x8 multiplication apply to facts from that date, earlier facts keep the surcharge reading.","evidenceIds":["e9","e10","e12","e16"]}],"quantities":[{"text":"Statutory penalty in Flemish art. 12/3, § 1: 6 months to 3 years and/or EUR 600 to 6,000, the fine multiplied by the number of foreign nationals concerned and capped at 100 times the maximum fine. These are the nominal amounts of the special law, not the payable amounts.","evidenceIds":["e4","e5"]},{"text":"For facts from 1 September 2026 the new Book I of the Criminal Code applies to this offence (Flemish art. 16 of the Act; Criminal Code art. 77) and art. 78 reads the penalty (maximum three years' imprisonment) as a level-2 penalty; the minimum and maximum fine are the statutory amounts multiplied by 8 (EUR 4,800 to 48,000 per foreign national, arithmetic on the quoted rule), and the judge may not impose a heavier penalty than the special law provides. How the 100x cap combines with the x8 multiplication is not stated in the archived texts and stays unknown. Art. 1, third paragraph, of the Act of 5 March 1952 (added by art. 2 of the Act of 16 March 2026, in force 1 September 2026) sends special laws and regulations that set no penalty level to art. 78, § 1, second paragraph, of the Criminal Code, so the multiplication by 8 is the reading of these amounts; the explanatory memorandum of the Social Penal Code bill (Chamber 56-1373/001) reads the 2.5 surcharge decimes of art. 1, first paragraph, on top (a multiplication by 10), which is a parliamentary reading and not law (open question 49 in docs/open-questions-details.md, closed on 10 December 2026 on the value of the legal instruments, 8).","evidenceIds":["e6","e7","e8","e9","e11","e12","e14","e15","e16"]},{"text":"For facts before 1 September 2026 the statutory fine amounts are increased by the criminal surcharges (opdeciemen) applicable at the time of the facts.","evidenceIds":["e9","e10"]},{"text":"On a repeat offence within five years the maximum penalty may be doubled (Flemish art. 14).","evidenceIds":["e13"]}],"limitations":["Research package rq-a10f6cc08d0d2c3bf99a7bd81385e6f3; Act of 30 April 1999 on the employment of foreign workers, Justel consolidated text (updated to 9 July 2026) with regional variants, Flemish variant of art. 12/3.","Current applicability and effective period are unverified beyond the publisher's version metadata cited here; the authentic publication (Belgisch Staatsblad) was not read.","The Flemish Region variant (Art. X_VLAAMS_GEWEST) is the text read; federal, Walloon and German-speaking variants differ. Relevant to recruitment of foreign workers through agents. The 2025 amendment of point 4° (decree of 27 June 2025) is reflected in this copy.","LR5 improvement 2026-12-16: the nominal amounts were presented without the in-force reading (twin of lk-117a0f69-e9a0-4bcc-b968-2650d1b4a468). Added the reading under Criminal Code Book I art. 78 from 1 September 2026 (level 2, fines x8, no heavier penalty than the special law), the surcharges for earlier facts and Flemish art. 14 (recidivism doubling). Art. 12/3 applies without prejudice to arts. 269 to 274 of the Criminal Code (not read); art. 12/3, § 2 (special confiscation) and arts. 12/5 and 12/6 were not analysed. Other consequences of art. 78 (attempt, mitigating circumstances) and how the 100x cap combines with x8 are not stated here; how art. 16's reference to Book 1 is read after the new Book I is addressed in lk-ab43e406-813f-435f-b551-730099501a93.","No executable rule; empty collections do not imply absence of conditions, exceptions or timing.","LR5 improvement 2026-12-16 (Opus, after blind final reviews run-lr5-opus-w12-fin2-fa and -fb): cited art. 1, third paragraph, of the Act of 5 March 1952 (added by the Act of 16 March 2026, in force 1 September 2026; criminal-surcharges-act-1952-03-05, p-ffcd467d4bd7204ab2e43494) as the basis of the multiplication by 8 for facts from 1 September 2026, and recorded that the explanatory memorandum's reading of 2.5 surcharge decimes on top (x10) is a parliamentary reading, not law (open question 49, closed 10 December 2026). The final review's proposal to add x1.25 on top of x8 was dismissed on that paragraph and art. 78, § 1, second paragraph ('vermenigvuldigd met 8').","Evidence repair, 23 December 2026: the quotations from foreign-workers-act-1999 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e12","e16"],"note":"Latest start of the parts stated: the application of the new Criminal Code to these penalties, from 1 September 2026 (art. 38 of the Act of 29 February 2024; Justel note 3 to the surcharges Act of 5 March 1952). The offence in art. 12/3 of the Act of 30 April 1999, Flemish version, applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-842279bd-850a-4375-a146-ceba09eb904b

- inputSha256: `63ccc551aefc1c83bc9822e77b9d1f24f1459921b7b7c9e2d9e105b697f363f3`
- dependencyDigests: `{}`
- passages: foreign-workers-act-1999-recopy-2026-12/p-dec522fca0e66c93a5707fad (context), foreign-workers-act-1999-recopy-2026-12/p-4594972da054853359396096 (cited), foreign-workers-act-1999-recopy-2026-12/p-49e98d93287c3eaf2b61b0dc (context), flemish-foreign-workers-government-decree-2018/p-13ebbbbe1f5eb66517b2b217 (context), flemish-foreign-workers-government-decree-2018/p-b31f4a643ff5b5be15228409 (cited), flemish-foreign-workers-government-decree-2018/p-7183f99049c5bc4a8e593de3 (cited), flemish-foreign-workers-government-decree-2018/p-6bd4a50fcc4d1aa1a226334c (cited), flemish-foreign-workers-government-decree-2018/p-9095e199873daac2cc1033a8 (context), flemish-foreign-workers-amendment-2025-11-28/p-88847a971819fdff33d935a8 (context), flemish-foreign-workers-amendment-2025-11-28/p-616c26cb9ca9badcb08aaee4 (cited), flemish-foreign-workers-amendment-2025-11-28/p-1cb06ef3ec676e4edf2e9a00 (context), flemish-foreign-workers-amendment-2025-11-28/p-5533ae5c89863ea47011bbd6 (context), flemish-foreign-workers-amendment-2025-11-28/p-47b1d0ee248eade9acd388ac (cited), flemish-foreign-workers-amendment-2025-11-28/p-1eb848b5d239b28d6db44e24 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-842279bd-850a-4375-a146-ceba09eb904b","kind":"financial","title":"Flemish fee for work authorisation applications in the combined procedure: due for every application under chapter 9 of the decree of 7 December 2018 (art. 81/1, from 1 September 2026), at most EUR 250 before indexation; the application is closed if the fee is not fully paid within 15 days","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-4594972da054853359396096","quote":"De administratieve kosten voor de behandeling van de aanvragen van de arbeidskaarten en de arbeidsvergunningen in het kader van de gecombineerde aanvraagprocedure kunnen het voorwerp uitmaken van een forfaitaire vergoeding die de aanvrager betaalt aan de bevoegde overheid."},{"id":"e2","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-4594972da054853359396096","quote":"Het bedrag mag niet hoger zijn dan 250 euro per aanvraag."},{"id":"e3","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-4594972da054853359396096","quote":"wordt jaarlijks op 1 januari aangepast, op basis van het gemiddelde indexcijfer van de consumptieprijsindex van het voorafgaande jaar, met als basisindex de index die van toepassing is op 1 januari 2026. Het resultaat van de aanpassing wordt naar boven op de euro afgerond."},{"id":"e4","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-4594972da054853359396096","quote":"(1)<DVR 2025-12-19/56, art. 125, 023; Inwerkingtreding : 01-01-2026>"},{"id":"e5","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-4594972da054853359396096","quote":"De Vlaamse Regering legt het bedrag van de forfaitaire vergoeding, vermeld in het eerste lid, vast, de wijze waarop de forfaitaire vergoeding wordt geïnd en de gevolgen van niet-betaling of onvolledige betaling."},{"id":"e6","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-b31f4a643ff5b5be15228409","versionId":"1535543","versionStart":"2026-09-01","quote":"Voor elke aanvraag voor een toelating tot arbeid die is ingediend conform hoofdstuk 9, wordt een retributie betaald."},{"id":"e7","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-7183f99049c5bc4a8e593de3","versionId":"1535543","versionStart":"2026-09-01","quote":"Als de betaling van de retributie, vermeld in paragraaf 1, niet of onvolledig is uitgevoerd binnen de termijn van 15 dagen conform artikel 19, §2, van het samenwerkingsakkoord van 2 februari 2018, wordt de aanvraag afgesloten zonder gevolg."},{"id":"e8","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-7183f99049c5bc4a8e593de3","versionId":"1535543","versionStart":"2026-09-01","quote":"Geen enkele terugbetaling van de retributie, vermeld in paragraaf 1, is mogelijk."},{"id":"e9","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-6bd4a50fcc4d1aa1a226334c","versionId":"1535543","versionStart":"2026-09-01","quote":"De minister legt het bedrag van de retributie, vermeld in paragraaf 1, vast."},{"id":"e10","sourceId":"flemish-foreign-workers-amendment-2025-11-28","passageId":"p-616c26cb9ca9badcb08aaee4","versionId":"1535470","versionStart":"2026-01-01","quote":"met uitzondering van de artikelen 9, 13 en 15, die in werking treden op een datum die de Vlaamse minister, bevoegd voor werk, bepaalt."},{"id":"e11","sourceId":"flemish-foreign-workers-amendment-2025-11-28","passageId":"p-47b1d0ee248eade9acd388ac","versionId":"1535468","versionStart":"2026-09-01","quote":"wordt een hoofdstuk 12/1, dat bestaat uit artikel 81/1, ingevoegd"},{"id":"e12","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-7183f99049c5bc4a8e593de3","versionId":"1535543","versionStart":"2026-09-01","quote":"Een aanvraag zonder of met onvolledige betaling van de retributie, vermeld in paragraaf 1, kan aangevuld worden conform artikel 19, §2, van het samenwerkingsakkoord van 2 februari 2018."}],"actor":{"text":"Applicant (employer or third-country national) for a work authorisation in the combined application procedure in Flanders.","evidenceIds":["e1"]},"action":{"text":"Pays a fee for every application for a work authorisation filed under chapter 9 (the combined procedure) of the Flemish Government decree of 7 December 2018. The Act allows a flat-rate fee and lets the Flemish Government set its amount, collection and the consequences of non-payment; art. 81/1 of the decree makes the fee due and has the minister set the amount.","evidenceIds":["e1","e5","e6","e9"]},"conditions":[{"text":"An application without payment or with incomplete payment can be completed under art. 19, § 2 of the cooperation agreement of 2 February 2018. If the fee is not paid, or not fully paid, within the 15-day period of that article, the application is closed without effect.","evidenceIds":["e12","e7"]},{"text":"No refund of the fee is possible.","evidenceIds":["e8"]}],"timing":[{"text":"The Flemish wording of art. 8, § 3 of the Act applies from 1 January 2026 (decree of 19 December 2025).","evidenceIds":["e4"]},{"text":"Art. 81/1 was inserted by art. 15 of the decree of 28 November 2025, which takes effect on a date set by the Flemish minister for work. The archived Codex text dates art. 81/1 from 1 September 2026.","evidenceIds":["e6","e10","e11"]},{"text":"A missing or incomplete payment must be put right within 15 days under art. 19, § 2 of the cooperation agreement of 2 February 2018.","evidenceIds":["e7"]}],"quantities":[{"text":"At most EUR 250 per application, indexed every 1 January on the average consumer price index of the previous year (base 1 January 2026), rounded up to the euro.","evidenceIds":["e2","e3"]}],"limitations":["Research package rq-a10f6cc08d0d2c3bf99a7bd81385e6f3; Act of 30 April 1999 on the employment of foreign workers, Justel consolidated text (updated to 9 July 2026) with regional variants, Flemish variant of art. 8 (§1 to §3).","Current applicability and effective period are unverified beyond the publisher's version metadata cited here; the authentic publication (Belgisch Staatsblad) was not read.","The Flemish Region variant (Art. X_VLAAMS_GEWEST) of the Act is the text read; federal, Walloon and German-speaking variants differ. The federal variant's EUR 12 cap does not apply in Flanders.","The amount set by the minister is UNKNOWN here: no ministerial decree on the fee or on the start date of art. 81/1 is among the texts read. The start of the 15-day period follows from the cooperation agreement of 2 February 2018, which was not read for this record.","No executable rule; empty collections do not imply absence of conditions, exceptions or timing.","Evidence repair, 23 December 2026: the quotations from foreign-workers-act-1999 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e6","e7","e9","e10"],"note":"Start of art. 81/1 of the Flemish Government decree of 7 December 2018 in the Flemish Codex: 1 September 2026. The amending decree of 28 November 2025 leaves the start of this article to a date still to be set; the decision that set it is not archived. The legal basis in art. 8 of the Act of 30 April 1999 dates from 1 January 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a78f2e6e-096e-4f33-a2d5-97ba32b57932

- inputSha256: `48236a5e700f41677757950b04d4a8b80bf269762e73cfd227140bbbb3f39ecf`
- dependencyDigests: `{}`
- passages: foreign-workers-act-1999-recopy-2026-12/p-8f2b641ec1a17d694867de27 (context), foreign-workers-act-1999-recopy-2026-12/p-ebf497603a6cd8f44afff39e (cited), foreign-workers-act-1999-recopy-2026-12/p-ede3dbbbe203290b12f48f77 (cited), foreign-workers-act-1999-recopy-2026-12/p-a5dbcd0c8a5d9c5ce7dc15e8 (cited), foreign-workers-act-1999-recopy-2026-12/p-a8838de8ea287504881aafcc (context), foreign-workers-act-1999-recopy-2026-12/p-86197da7b4d90aaf8448822e (context), foreign-workers-act-1999-recopy-2026-12/p-c857e2895f30e7eb51a8ef94 (cited), foreign-workers-act-1999-recopy-2026-12/p-c2c756c4b11dc76feb528d18 (context), special-act-institutional-reform-1980-08-08/p-dab5007acdd555dfc8cf9560 (context), special-act-institutional-reform-1980-08-08/p-7b56c866e068f62df50747eb (cited), special-act-institutional-reform-1980-08-08/p-c22e3b59151beee3b2beeb62 (context), criminal-code-book-1-introduction-act-2024-02-29/p-99df833b74d2e002d6d4276e (context), criminal-code-book-1-introduction-act-2024-02-29/p-9a6e1377e8647755f16c613a (cited), criminal-code-book-1-introduction-act-2024-02-29/p-2c025f9cf55afa75c207eb8e (cited), criminal-code-book-1-introduction-act-2024-02-29/p-106075a4d6f6db30207f0222 (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context), criminal-surcharges-act-1952-03-05/p-89eb1a6ac3e921f13e3a70a0 (context), criminal-surcharges-act-1952-03-05/p-ffcd467d4bd7204ab2e43494 (cited), criminal-surcharges-act-1952-03-05/p-6d0586e79d3bb6823797130b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a78f2e6e-096e-4f33-a2d5-97ba32b57932","kind":"prohibition","title":"Walloon art. 12, § 3: an employer, its appointee or agent who has a foreign national work without a work permit or card, beyond its limits or duration or after withdrawal, or does not hand over the permit, is punished with a criminal fine of EUR 100-1,000 or an administrative fine of EUR 50-500 per worker; for facts from 1 September 2026 read as level 1 with criminal fines x8 (EUR 800-8,000)","jurisdiction":"BE-WAL","evidence":[{"id":"e1","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ebf497603a6cd8f44afff39e","quote":"Art. 12_WAALS_GEWEST."},{"id":"e2","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ede3dbbbe203290b12f48f77","quote":"Wordt bestraft hetzij met een strafrechtelijke geldboete van 100 tot 1.000 euro, hetzij met een administratieve geldboete van 50 tot 500 euro"},{"id":"e3","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ede3dbbbe203290b12f48f77","quote":"de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met deze wet en haar uitvoeringsmaatregelen, met uitzondering van de normen betreffende de arbeidskaart afgeleverd in het kader van de specifieke verblijfssituatie van de betrokken personen:"},{"id":"e4","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ede3dbbbe203290b12f48f77","quote":"a) zonder een arbeidsvergunning te hebben verkregen van de bevoegde overheid en/of die niet over een arbeidskaart beschikt;"},{"id":"e5","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ede3dbbbe203290b12f48f77","quote":"zonder de grenzen van deze arbeidsvergunning en/of arbeidskaart te respecteren;"},{"id":"e6","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ede3dbbbe203290b12f48f77","quote":"voor een duur welke de duur van de arbeidsvergunning en van de arbeidskaart overschrijdt;"},{"id":"e7","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ede3dbbbe203290b12f48f77","quote":"na de intrekking van de arbeidsvergunning of de arbeidskaart;"},{"id":"e8","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ede3dbbbe203290b12f48f77","quote":"de arbeidsvergunning niet heeft teruggegeven aan de buitenlandse werknemer of hem die heeft bezorgd tegen betaling van een bedrag of vergoeding in welke vorm ook."},{"id":"e9","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ede3dbbbe203290b12f48f77","quote":"De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers."},{"id":"e10","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ede3dbbbe203290b12f48f77","quote":"Voor de inbreuken als bedoeld in §§ 1, 2 en 4, kan de rechter bovendien de veroordeelde het verbod opleggen om gedurende een periode van"},{"id":"e11","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ede3dbbbe203290b12f48f77","quote":"Voor de inbreuken van § 3 kunnen de in § 5 of § 6 bedoelde straffen bovendien slechts worden opgelegd voor zover de gezondheid of de veiligheid van personen door deze inbreuken in gevaar wordt gebracht."},{"id":"e12","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-a5dbcd0c8a5d9c5ce7dc15e8","quote":"Elke inbreuk op de beschikking van het vonnis of van het arrest waarbij een verbod of sluiting wordt opgelegd met toepassing van"},{"id":"e13","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-a5dbcd0c8a5d9c5ce7dc15e8","quote":"wordt bestraft met een sanctie van § 3."},{"id":"e14","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-a5dbcd0c8a5d9c5ce7dc15e8","quote":"(1)<DWG 2019-02-28/25, art. 113, 013; Inwerkingtreding : 01-07-2019>"},{"id":"e15","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-c857e2895f30e7eb51a8ef94","quote":"De bepalingen van hoofdstuk 9 van het decreet van 28 februari 2019 betreffende de controle van de wetgevingen en reglementeringen inzake het economisch beleid"},{"id":"e16","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-7b56c866e068f62df50747eb","quote":"de bepalingen van Boek I van het Strafwetboek zijn hierop van toepassing, behoudens de uitzonderingen die voor bijzondere inbreuken door een decreet kunnen worden gesteld"},{"id":"e17","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-9a6e1377e8647755f16c613a","quote":"worden de bepalingen van dit boek toegepast op de misdrijven die bij boek II alsook bij die bijzondere wetten en verordeningen strafbaar zijn gesteld."},{"id":"e18","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"indien het maximum van de hoofdstraf bestaat uit een geldboete van meer dan 25 euro, moet dit worden gelezen als een straf van niveau 1"},{"id":"e19","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"bestaat het minimale en maximale bedrag van de geldboete uit het bedrag dat in de bijzondere strafwet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek."},{"id":"e20","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"In dat laatste geval wordt het bedrag van de geldboete verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen"},{"id":"e21","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"legt de rechter geen zwaardere straf op dan diegene die in de bijzondere strafwet is bepaald."},{"id":"e22","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e23","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"Voor de bijzondere wetten en reglementen die geen strafniveau bepalen, is artikel 78, "},{"id":"e24","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"tweede lid, van het Strafwetboek van 29 februari 2024 van toepassing."},{"id":"e25","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"(3)<W 2026-03-16/16, art. 2, 012; Inwerkingtreding : 01-09-2026>"}],"actor":{"text":"Employer, its appointee (aangestelde) or agent (lasthebber), in the Walloon Region.","evidenceIds":["e1","e3"]},"action":{"text":"Must not, in breach of the Act of 30 April 1999 and its implementing measures (other than the norms on the work card issued in the context of the specific residence situation of the persons concerned), (1°) have a foreign national perform work (a) without having obtained a work permit from the competent authority and/or where the national holds no work card, (b) beyond the limits of the work permit and/or work card, (c) for longer than the duration of the work permit and work card, or (d) after the work permit or work card has been withdrawn; or (2°) fail to hand the work permit over to the foreign worker, or hand it over against payment of an amount or compensation in any form (Walloon art. 12, § 3).","evidenceIds":["e3","e4","e5","e6","e7","e8"]},"conditions":[{"text":"§§ 5 and 6 (ban on operating and closure, one month to three years) name only the offences of §§ 1, 2 and 4; § 8, second paragraph, adds that for § 3 offences those penalties may be imposed only where the offences endanger the health or safety of persons. Whether a ban or closure can be ordered for a § 3 offence is therefore not clear from the archived text and stays unknown.","evidenceIds":["e10","e11"]},{"text":"A breach of a ban or closure ordered under § 5 or § 6 (for any offence) is punished with the sanction of § 3 (§ 9).","evidenceIds":["e12","e13"]}],"timing":[{"text":"Walloon wording of art. 12 in force from 1 July 2019 (decree of 28 February 2019, art. 113, per the Justel note).","evidenceIds":["e14"]},{"text":"Book I of the Criminal Code (Act of 29 February 2024) entered into force on 1 September 2026 (art. 38), as did art. 1, third paragraph, of the Act of 5 March 1952 (Act of 16 March 2026); the level-1 reading and the multiplication by 8 apply to facts from that date, earlier facts keep the surcharges applicable at the time of the facts.","evidenceIds":["e22","e19","e20","e25"]}],"quantities":[{"text":"Statutory penalty (§ 3): either a criminal fine of EUR 100 to 1,000 or an administrative fine of EUR 50 to 500; the fine is multiplied by the number of workers concerned. No imprisonment. The criminal amounts are the nominal amounts of the special law, not the payable amounts.","evidenceIds":["e2","e9"]},{"text":"Facts from 1 September 2026: Book I of the Criminal Code applies (Special Act of 8 August 1980, art. 11; Criminal Code art. 77) and art. 78, § 1, 9° reads the penalty (a fine only, with a maximum above EUR 25) as a level-1 penalty; under art. 78, § 1, second paragraph, the minimum and maximum criminal fine are the statutory amounts multiplied by 8, i.e. EUR 800 to 8,000 per worker concerned (arithmetic on the quoted rule), and the judge imposes no heavier penalty than the special law sets. Art. 1, third paragraph, of the Act of 5 March 1952 (added by art. 2 of the Act of 16 March 2026, in force 1 September 2026) sends special laws and regulations that set no penalty level to art. 78, § 1, second paragraph, of the Criminal Code, so the multiplication by 8 is the reading of these amounts; the explanatory memorandum of the Social Penal Code bill (Chamber 56-1373/001) reads the 2.5 surcharge decimes of art. 1, first paragraph, on top (a multiplication by 10), which is a parliamentary reading and not law (open question 49 in docs/open-questions-details.md, closed on 10 December 2026 on the value of the legal instruments, 8).","evidenceIds":["e16","e17","e18","e19","e21","e22","e23","e24","e25"]},{"text":"Facts before 1 September 2026: the statutory criminal fine amounts are increased by the criminal surcharges (opdeciemen) applicable at the time of the facts.","evidenceIds":["e19","e20"]},{"text":"The administrative fine follows chapter 9 of the Walloon decree of 28 February 2019 (Walloon art. 14); whether art. 78 or any surcharge affects it is not stated in the archived texts and stays unknown.","evidenceIds":["e2","e15"]}],"limitations":["Research package rq-a10f6cc08d0d2c3bf99a7bd81385e6f3; Act of 30 April 1999 on the employment of foreign workers, Justel consolidated text (updated to 9 July 2026) with regional variants, Walloon variant of art. 12, § 3, with §§ 5, 6, 8 and 9.","Current applicability and effective period are unverified beyond the publisher's version metadata cited here; the authentic publication (Belgisch Staatsblad) was not read.","Walloon text, recorded because Flie targets Belgian companies generally. The German-speaking Community variant of art. 12 at the start of p-c4241f98c545c711df590188 is not used.","Book I of the Criminal Code applies to penalties set by decree unless a decree makes an exception for specific offences (Special Act of 8 August 1980, art. 11; Criminal Code art. 77); unlike the Flemish variant there is no Walloon art. 16 in the archived Act, and the Walloon decree of 28 February 2019 (possible exceptions for specific offences; the rules on administrative fines applied by Walloon art. 14) was not read, so a Walloon exception would not show. Other consequences of art. 78 (attempt, mitigating circumstances) and arts. 2 and 36 of the Code are not stated. Walloon amendments after the archived Justel copy (updated to 9 July 2026) were not verified.","Which foreign nationals need a work permit or work card, and the Walloon rules that now govern single permits, were not read for this record and stay unknown. The illegal-stay offence of § 1 is in lk-c48bbb15-d70e-41e8-9c09-71df020b3b32; the residence-check duties of § 2 are in lk-24e3a3e8-e539-47f7-9341-dda506ab58ba.","LR5 improvement 2026-12-16 (Opus, after blind final reviews run-lr5-opus-w12-fin2-fa and -fb): split from lk-1ab5e1e5-8abc-4877-a0d4-f3fe91edfcc0, which joined the three separately sanctioned offences of Walloon art. 12 (§§ 1, 2 and 3) with different penalties and court measures; this record states only § 3 (work permit and work card offences, fine only), with its own penalty, its art. 78 reading from 1 September 2026 and the basis of the multiplication by 8 in art. 1, third paragraph, of the Act of 5 March 1952. The other offences are in lk-c48bbb15-d70e-41e8-9c09-71df020b3b32 (§ 1) and lk-24e3a3e8-e539-47f7-9341-dda506ab58ba (§ 2); § 4 (bringing in foreign nationals, fees, misleading intermediation; applies to anyone) is not stated in any record of this split.","Research proposition, not validated; empty collections do not imply absence of conditions, exceptions or timing. Not legal advice and no executable rule; Flie never assesses residence status or permits.","Evidence repair, 23 December 2026: the quotations from foreign-workers-act-1999 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1ab5e1e5-8abc-4877-a0d4-f3fe91edfcc0","evidenceIds":["e4"],"note":"Walloon art. 12, § 3 (permit and card offences), split from the record that joined §§ 1, 2 and 3."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e22","e25"],"note":"Latest start of the parts stated: the application of the new Criminal Code to these penalties, from 1 September 2026 (art. 38 of the Act of 29 February 2024; Justel note 3 to the surcharges Act of 5 March 1952). The offence in art. 12 § 3 of the Act of 30 April 1999, Walloon version, dates from 1 July 2019."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c48bbb15-d70e-41e8-9c09-71df020b3b32

- inputSha256: `9f3b0464b0387bddbbe5917afa46b8cb699f629bd979dc11ca5bef805120f296`
- dependencyDigests: `{}`
- passages: foreign-workers-act-1999-recopy-2026-12/p-8f2b641ec1a17d694867de27 (context), foreign-workers-act-1999-recopy-2026-12/p-ebf497603a6cd8f44afff39e (cited), foreign-workers-act-1999-recopy-2026-12/p-ede3dbbbe203290b12f48f77 (cited), foreign-workers-act-1999-recopy-2026-12/p-a5dbcd0c8a5d9c5ce7dc15e8 (cited), foreign-workers-act-1999-recopy-2026-12/p-a8838de8ea287504881aafcc (context), foreign-workers-act-1999-recopy-2026-12/p-86197da7b4d90aaf8448822e (context), foreign-workers-act-1999-recopy-2026-12/p-c857e2895f30e7eb51a8ef94 (cited), foreign-workers-act-1999-recopy-2026-12/p-c2c756c4b11dc76feb528d18 (context), special-act-institutional-reform-1980-08-08/p-dab5007acdd555dfc8cf9560 (context), special-act-institutional-reform-1980-08-08/p-7b56c866e068f62df50747eb (cited), special-act-institutional-reform-1980-08-08/p-c22e3b59151beee3b2beeb62 (context), criminal-code-book-1-introduction-act-2024-02-29/p-99df833b74d2e002d6d4276e (context), criminal-code-book-1-introduction-act-2024-02-29/p-9a6e1377e8647755f16c613a (cited), criminal-code-book-1-introduction-act-2024-02-29/p-2c025f9cf55afa75c207eb8e (cited), criminal-code-book-1-introduction-act-2024-02-29/p-106075a4d6f6db30207f0222 (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context), criminal-surcharges-act-1952-03-05/p-89eb1a6ac3e921f13e3a70a0 (context), criminal-surcharges-act-1952-03-05/p-ffcd467d4bd7204ab2e43494 (cited), criminal-surcharges-act-1952-03-05/p-6d0586e79d3bb6823797130b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c48bbb15-d70e-41e8-9c09-71df020b3b32","kind":"prohibition","title":"Walloon art. 12, § 1: an employer, its appointee or agent who has a foreign national work who is not allowed to stay more than three months or to settle in Belgium is punished with 6 months to 3 years and/or a criminal fine of EUR 600-6,000, or an administrative fine of EUR 300-3,000, per worker; for facts from 1 September 2026 read as level 2 with criminal fines x8 (EUR 4,800-48,000)","jurisdiction":"BE-WAL","evidence":[{"id":"e1","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ebf497603a6cd8f44afff39e","quote":"Art. 12_WAALS_GEWEST."},{"id":"e2","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ebf497603a6cd8f44afff39e","quote":"Wordt gestraft hetzij met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6.000 euro of met"},{"id":"e3","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ebf497603a6cd8f44afff39e","quote":"hetzij met een administratieve geldboete van 300 tot 3.000 euro, de werkgever, zijn aangestelde of zijn lasthebber die, in overtreding van deze wet"},{"id":"e4","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ebf497603a6cd8f44afff39e","quote":"een buitenlandse onderdaanheeft doen of laten werken die niet toegelaten of gemachtigd is om meer dan drie maanden in België te verblijven of zich er te vestigen."},{"id":"e5","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ebf497603a6cd8f44afff39e","quote":"uitgezonderd de normen betreffende de arbeidskaart verstrekt in functie van de bijzondere verblijfstoestand van betrokkenen"},{"id":"e6","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ebf497603a6cd8f44afff39e","quote":"De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers."},{"id":"e7","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ede3dbbbe203290b12f48f77","quote":"Voor de inbreuken als bedoeld in §§ 1, 2 en 4, kan de rechter bovendien de veroordeelde het verbod opleggen om gedurende een periode van"},{"id":"e8","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ede3dbbbe203290b12f48f77","quote":"Voor de inbreuken als bedoeld in §§ 1, 2 en 4, kan de rechter bovendien, mits hij zijn beslissing ter zake met redenen omkleedt, de gehele of gedeeltelijke sluiting van de onderneming of inrichting waar de inbreuken werden begaan, bevelen"},{"id":"e9","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ede3dbbbe203290b12f48f77","quote":"straffen slechts opleggen wanneer dit noodzakelijk is om de inbreuken te doen stoppen of om te voorkomen dat zij zich herhalen, op voorwaarde dat de veroordeling tot deze straffen in verhouding staat tot het geheel van de betrokken sociaal-economische belangen."},{"id":"e10","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-a5dbcd0c8a5d9c5ce7dc15e8","quote":"Elke inbreuk op de beschikking van het vonnis of van het arrest waarbij een verbod of sluiting wordt opgelegd met toepassing van"},{"id":"e11","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-a5dbcd0c8a5d9c5ce7dc15e8","quote":"(1)<DWG 2019-02-28/25, art. 113, 013; Inwerkingtreding : 01-07-2019>"},{"id":"e12","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-c857e2895f30e7eb51a8ef94","quote":"De bepalingen van hoofdstuk 9 van het decreet van 28 februari 2019 betreffende de controle van de wetgevingen en reglementeringen inzake het economisch beleid"},{"id":"e13","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-7b56c866e068f62df50747eb","quote":"de bepalingen van Boek I van het Strafwetboek zijn hierop van toepassing, behoudens de uitzonderingen die voor bijzondere inbreuken door een decreet kunnen worden gesteld"},{"id":"e14","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-9a6e1377e8647755f16c613a","quote":"worden de bepalingen van dit boek toegepast op de misdrijven die bij boek II alsook bij die bijzondere wetten en verordeningen strafbaar zijn gesteld."},{"id":"e15","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"indien het maximum van de hoofdstraf bestaat uit een jaar gevangenisstraf tot ten hoogste drie jaar gevangenisstraf, moet dit worden gelezen als een straf van niveau 2"},{"id":"e16","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"bestaat het minimale en maximale bedrag van de geldboete uit het bedrag dat in de bijzondere strafwet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek."},{"id":"e17","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"In dat laatste geval wordt het bedrag van de geldboete verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen"},{"id":"e18","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"legt de rechter geen zwaardere straf op dan diegene die in de bijzondere strafwet is bepaald."},{"id":"e19","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e20","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"Voor de bijzondere wetten en reglementen die geen strafniveau bepalen, is artikel 78, "},{"id":"e21","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"tweede lid, van het Strafwetboek van 29 februari 2024 van toepassing."},{"id":"e22","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"(3)<W 2026-03-16/16, art. 2, 012; Inwerkingtreding : 01-09-2026>"},{"id":"e23","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-a5dbcd0c8a5d9c5ce7dc15e8","quote":"wordt bestraft met een sanctie van § 3."}],"actor":{"text":"Employer, its appointee (aangestelde) or agent (lasthebber), in the Walloon Region.","evidenceIds":["e1","e3"]},"action":{"text":"Must not, in breach of the Act of 30 April 1999 and its implementing measures (other than the norms on the work card issued because of the special residence situation of the persons concerned), have a foreign national work who is not allowed or authorised to stay in Belgium for more than three months or to settle there (Walloon art. 12, § 1).","evidenceIds":["e4","e5","e3"]},"conditions":[{"text":"The court may in addition ban the convicted person, for one month to three years, from operating the undertaking or establishment where the offence was committed, in whole or in part, or from being employed there (§ 5), or, with reasons, order its whole or partial closure for one month to three years (§ 6); it may do so only where necessary to stop the offences or prevent their repetition and in proportion to the socio-economic interests concerned (§ 8). A breach of such a ban or closure is punished with the sanction of § 3 (§ 9).","evidenceIds":["e7","e8","e9","e10","e23"]}],"timing":[{"text":"Walloon wording of art. 12 in force from 1 July 2019 (decree of 28 February 2019, art. 113, per the Justel note).","evidenceIds":["e11"]},{"text":"Book I of the Criminal Code (Act of 29 February 2024) entered into force on 1 September 2026 (art. 38), as did art. 1, third paragraph, of the Act of 5 March 1952 (Act of 16 March 2026); the level-2 reading and the multiplication by 8 apply to facts from that date, earlier facts keep the surcharges applicable at the time of the facts.","evidenceIds":["e19","e16","e17","e22"]}],"quantities":[{"text":"Statutory penalty (§ 1): either imprisonment of six months to three years and a criminal fine of EUR 600 to 6,000, or one of these, or an administrative fine of EUR 300 to 3,000; the fine is multiplied by the number of workers concerned. The criminal amounts are the nominal amounts of the special law, not the payable amounts.","evidenceIds":["e2","e3","e6"]},{"text":"Facts from 1 September 2026: Book I of the Criminal Code applies (Special Act of 8 August 1980, art. 11; Criminal Code art. 77) and art. 78, § 1, 7° reads the penalty (maximum three years' imprisonment) as a level-2 penalty; under art. 78, § 1, second paragraph, the minimum and maximum criminal fine are the statutory amounts multiplied by 8, i.e. EUR 4,800 to 48,000 per worker concerned (arithmetic on the quoted rule), and the judge imposes no heavier penalty than the special law sets. Art. 1, third paragraph, of the Act of 5 March 1952 (added by art. 2 of the Act of 16 March 2026, in force 1 September 2026) sends special laws and regulations that set no penalty level to art. 78, § 1, second paragraph, of the Criminal Code, so the multiplication by 8 is the reading of these amounts; the explanatory memorandum of the Social Penal Code bill (Chamber 56-1373/001) reads the 2.5 surcharge decimes of art. 1, first paragraph, on top (a multiplication by 10), which is a parliamentary reading and not law (open question 49 in docs/open-questions-details.md, closed on 10 December 2026 on the value of the legal instruments, 8).","evidenceIds":["e13","e14","e15","e16","e18","e19","e20","e21","e22"]},{"text":"Facts before 1 September 2026: the statutory criminal fine amounts are increased by the criminal surcharges (opdeciemen) applicable at the time of the facts.","evidenceIds":["e16","e17"]},{"text":"The administrative fine follows chapter 9 of the Walloon decree of 28 February 2019 (Walloon art. 14); whether art. 78 or any surcharge affects it is not stated in the archived texts and stays unknown.","evidenceIds":["e3","e12"]}],"limitations":["Research package rq-a10f6cc08d0d2c3bf99a7bd81385e6f3; Act of 30 April 1999 on the employment of foreign workers, Justel consolidated text (updated to 9 July 2026) with regional variants, Walloon variant of art. 12, § 1, with §§ 5, 6, 8 and 9.","Current applicability and effective period are unverified beyond the publisher's version metadata cited here; the authentic publication (Belgisch Staatsblad) was not read.","Walloon text, recorded because Flie targets Belgian companies generally. The German-speaking Community variant of art. 12 at the start of p-c4241f98c545c711df590188 is not used.","Book I of the Criminal Code applies to penalties set by decree unless a decree makes an exception for specific offences (Special Act of 8 August 1980, art. 11; Criminal Code art. 77); unlike the Flemish variant there is no Walloon art. 16 in the archived Act, and the Walloon decree of 28 February 2019 (possible exceptions for specific offences; the rules on administrative fines applied by Walloon art. 14) was not read, so a Walloon exception would not show. Other consequences of art. 78 (attempt, mitigating circumstances) and arts. 2 and 36 of the Code are not stated. Walloon amendments after the archived Justel copy (updated to 9 July 2026) were not verified.","Which foreign nationals are allowed or authorised to stay more than three months or to settle follows the residence legislation, which was not read for this record. The residence-check, copy and declaration duties of § 2 are in lk-24e3a3e8-e539-47f7-9341-dda506ab58ba; the permit and card offences of § 3 are in lk-a78f2e6e-096e-4f33-a2d5-97ba32b57932.","LR5 improvement 2026-12-16 (Opus, after blind final reviews run-lr5-opus-w12-fin2-fa and -fb): split from lk-1ab5e1e5-8abc-4877-a0d4-f3fe91edfcc0, which joined the three separately sanctioned offences of Walloon art. 12 (§§ 1, 2 and 3) with different penalties and court measures; this record states only § 1 (employing a foreign national not allowed to stay more than three months or to settle), with its own penalty, its art. 78 reading from 1 September 2026 and the basis of the multiplication by 8 in art. 1, third paragraph, of the Act of 5 March 1952. The other offences are in lk-24e3a3e8-e539-47f7-9341-dda506ab58ba (§ 2) and lk-a78f2e6e-096e-4f33-a2d5-97ba32b57932 (§ 3); § 4 (bringing in foreign nationals, fees, misleading intermediation; applies to anyone) is not stated in any record of this split.","Research proposition, not validated; empty collections do not imply absence of conditions, exceptions or timing. Not legal advice and no executable rule; Flie never assesses residence status or permits.","Evidence repair, 23 December 2026: the quotations from foreign-workers-act-1999 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1ab5e1e5-8abc-4877-a0d4-f3fe91edfcc0","evidenceIds":["e4"],"note":"Walloon art. 12, § 1 (illegal-stay employment), split from the record that joined §§ 1, 2 and 3."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e19","e22"],"note":"Latest start of the parts stated: the application of the new Criminal Code to these penalties, from 1 September 2026 (art. 38 of the Act of 29 February 2024; Justel note 3 to the surcharges Act of 5 March 1952). The offence in art. 12 § 1 of the Act of 30 April 1999, Walloon version, dates from 1 July 2019."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c9d1660e-b82c-4df5-8607-a93484c6fab9

- inputSha256: `46253114e344a868f8e6d916aac9882264c1c29ed300a510a3445993659b3eb7`
- dependencyDigests: `{}`
- passages: foreign-workers-act-1999-recopy-2026-12/p-b0ec70c77ebd700de12cfd8d (cited), foreign-workers-act-1999-recopy-2026-12/p-2ac97c80e3da8df41e7829e8 (cited), foreign-workers-act-1999-recopy-2026-12/p-0edc0b7bbdbb39abde47daa2 (context), foreign-workers-act-1999-recopy-2026-12/p-49e98d93287c3eaf2b61b0dc (context), flemish-social-supervision-amendment-decree-2023-10-27/p-fa1d542ac38580a180ce8b8c (context), flemish-social-supervision-amendment-decree-2023-10-27/p-c607e6fe65e626959511db39 (cited), flemish-social-supervision-amendment-decree-2023-10-27/p-9f4c27cd412b82bfefc07df0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c9d1660e-b82c-4df5-8607-a93484c6fab9","kind":"deadline","title":"Appeal against refusal or withdrawal of a Flemish work authorisation: by the worker for an authorisation of indefinite duration, by the employer for one of fixed duration; within one month, by registered letter or electronic platform, reasoned, on pain of nullity","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-2ac97c80e3da8df41e7829e8","quote":"[1 Het beroep wordt ingesteld bij ter post aangetekende brief of via het elektronisch platform binnen een maand na kennisgeving van de aangetekende brief of na kennisgeving via het elektronisch platform waarbij de beslissing tot weigering of intrekking wordt betekend]1."},{"id":"e2","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-2ac97c80e3da8df41e7829e8","quote":"De voorschriften uit de voorgaande leden zijn voorzien op straffe van nietigheid."},{"id":"e3","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-2ac97c80e3da8df41e7829e8","quote":"(1)<DVR 2023-10-27/17, art. 3, 017; Inwerkingtreding : 10-12-2023>"},{"id":"e4","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-2ac97c80e3da8df41e7829e8","quote":"Het moet gemotiveerd zijn en opgesteld in één van de drie landstalen."},{"id":"e5","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-b0ec70c77ebd700de12cfd8d","quote":"Tegen een beslissing tot weigering of intrekking van de toelating tot arbeid kunnen, op straffe van onontvankelijkheid, de volgende personen beroep aantekenen bij de bevoegde overheid:"},{"id":"e6","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-b0ec70c77ebd700de12cfd8d","quote":"1° de buitenlandse werknemer of diens mandataris als de beslissing tot weigering of intrekking betrekking heeft op een toelating tot arbeid van onbepaalde duur;"},{"id":"e7","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-b0ec70c77ebd700de12cfd8d","quote":"2° de werkgever of diens mandataris als de beslissing tot weigering of intrekking betrekking heeft op een toelating tot arbeid van bepaalde duur."},{"id":"e8","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-b0ec70c77ebd700de12cfd8d","quote":"(1)<DVR 2023-10-27/17, art. 2, 017; Inwerkingtreding : 10-12-2023>"},{"id":"e9","sourceId":"flemish-social-supervision-amendment-decree-2023-10-27","passageId":"p-c607e6fe65e626959511db39","quote":"Inwerkingtreding : 10 december 2023"}],"actor":{"text":"In the Flemish Region: the foreign worker or an authorised agent where the refusal or withdrawal concerns a work authorisation of indefinite duration; the employer or an authorised agent where it concerns a work authorisation of fixed duration.","evidenceIds":["e5","e6","e7"]},"action":{"text":"May appeal by registered post or via the electronic platform of the cooperation agreement of 2 February 2018; the appeal must be reasoned and drafted in one of the three national languages.","evidenceIds":["e1","e4"]},"conditions":[{"text":"An appeal by anyone else is inadmissible (Flemish art. 9). The worker therefore cannot appeal against a decision on an authorisation of fixed duration, nor the employer against one on an authorisation of indefinite duration.","evidenceIds":["e5","e6","e7"]}],"exceptions":[{"text":"Form and time requirements are on pain of nullity.","evidenceIds":["e2"]}],"timing":[{"text":"Within one month of notification of the registered letter or of notification via the electronic platform.","evidenceIds":["e1"]},{"text":"The Flemish wording of arts. 9 and 10 applies from 10 December 2023.","evidenceIds":["e3","e8"]}],"limitations":["Research package rq-a10f6cc08d0d2c3bf99a7bd81385e6f3; Act of 30 April 1999 on the employment of foreign workers, Justel consolidated text (updated to 9 July 2026) with regional variants, Flemish variants of arts. 9 and 10.","Current applicability and effective period are unverified beyond the publisher's version metadata cited here; the authentic publication (Belgisch Staatsblad) was not read.","The Flemish Region variants (Art. X_VLAAMS_GEWEST) of arts. 9 and 10 are the texts read; federal, Walloon and German-speaking variants differ. Art. 9 names the competent authority as the body to appeal to. How the month is counted was not read.","No executable rule; empty collections do not imply absence of conditions, exceptions or timing.","Evidence repair, 23 December 2026: the quotations from foreign-workers-act-1999 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-12-10","evidenceIds":["e3","e8","e9"],"note":"Start of the Flemish wording of arts. 9 and 10 of the Act of 30 April 1999, replaced or amended by arts. 2 and 3 of the decree of 27 October 2023 (Justel notes and header). Art. 15 of that decree does not postpone these articles."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f83b6408-acd2-46d5-8d23-a0a96c390bdb

- inputSha256: `96f4d3b5b15f93f2d3be05e7b82ed6f70bdb2e713ec386565aeec21c04e8a9ee`
- dependencyDigests: `{}`
- passages: foreign-workers-act-1999-recopy-2026-12/p-bbf3ecfa50fbea22b71ef998 (context), foreign-workers-act-1999-recopy-2026-12/p-1764289d15457280d71c2d61 (cited), foreign-workers-act-1999-recopy-2026-12/p-b73cf61f936f7c85e56da364 (cited), foreign-workers-act-1999-recopy-2026-12/p-6046419608ca4a7175ee8239 (context), foreign-workers-act-1999-recopy-2026-12/p-be80bf939ec0633bff4ee6ac (context), foreign-workers-act-1999-recopy-2026-12/p-3a08cf6df33510f06aa11d66 (cited), foreign-workers-act-1999-recopy-2026-12/p-2fddd9f5fc0dcdf94d5123ef (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f83b6408-acd2-46d5-8d23-a0a96c390bdb","kind":"definition","title":"Foreign Workers Act of 30 April 1999 arts. 2 and 3, for the regional variants still in force (not the Brussels-Capital Region since 1 October 2024): foreign national, third-country national, and assimilation of foreign nationals who work under another's authority without an employment contract","jurisdiction":"BE","evidence":[{"id":"e1","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-1764289d15457280d71c2d61","quote":"1° buitenlandse onderdanen en werknemers : de onderdanen en werknemers die niet de Belgische nationaliteit bezitten;"},{"id":"e2","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-1764289d15457280d71c2d61","quote":"4° onderdaan van een derde land : eenieder die geen burger van de Unie is in de zin van artikel 17, § 1, van het Verdrag tot oprichting van Europese Gemeenschap"},{"id":"e3","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-b73cf61f936f7c85e56da364","quote":"Art. 3. Deze wet is van toepassing op de buitenlandse werknemers en op de werkgevers."},{"id":"e4","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-b73cf61f936f7c85e56da364","quote":"met buitenlandse werknemers : de buitenlandse onderdanen die anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon;"},{"id":"e5","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-b73cf61f936f7c85e56da364","quote":"met werkgevers : de personen die de onder 1° genoemde personen tewerkstellen."},{"id":"e6","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-3a08cf6df33510f06aa11d66","quote":"Opgeheven voor Brussels Hoofdstedelijk Gewest door <ORD 2024-02-01/18, art. 25, 018; Inwerkingtreding : 01-10-2024>"},{"id":"e7","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-3a08cf6df33510f06aa11d66","quote":"opgeheven behalve wat de jonge au pairs betreft, voor wie het artikel 4, § 1 en § 2, alsook de artikelen 5, 8, 9, 10, 11 en 13 van toepassing blijven, bij W 2018-05-09/09, art. 11, 012; Inwerkingtreding : 24-12-2018"},{"id":"e8","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-b73cf61f936f7c85e56da364","quote":"Voor de toepassing van deze wet worden de schouwspelartiesten vermoed te zijn aangeworven met een arbeidsovereenkomst voor bedienden, tenzij het tegendeel wordt bewezen."}],"actor":{"text":"Employers and foreign workers within the Act's scope, where the Act still applies.","evidenceIds":["e3"]},"action":{"text":"\"Foreign nationals and workers\" are those without Belgian nationality; a \"third-country national\" is anyone who is not an EU citizen and does not enjoy EU free-movement rights; foreign nationals who work under another person's authority other than under an employment contract count as foreign workers, and those who employ them count as employers.","evidenceIds":["e1","e2","e4","e5"]},"conditions":[{"text":"The Act is repealed for the Brussels-Capital Region from 1 October 2024 (ordinance of 1 February 2024, art. 25), so these definitions do not apply there from that date.","evidenceIds":["e6"]},{"text":"The Act of 9 May 2018, art. 11, repealed the Act from 24 December 2018 except for young au pairs, for whom only arts. 4, §§ 1 and 2, 5, 8, 9, 10, 11 and 13 stay applicable. Arts. 2 and 3 are not on that list. The archived consolidation nevertheless still shows Flemish and German-speaking variants that were amended after that date. How far the federal repeal reaches is UNKNOWN from this text.","evidenceIds":["e7"]},{"text":"Performing artists are presumed to be engaged under an employment contract for white-collar workers, unless the contrary is proven (art. 3, last paragraph).","evidenceIds":["e8"]}],"timing":[{"text":"Repeal dates given by the publisher: 24 December 2018 (Act of 9 May 2018, with the exception for young au pairs) and 1 October 2024 (Brussels-Capital Region).","evidenceIds":["e6","e7"]}],"limitations":["Research package rq-a10f6cc08d0d2c3bf99a7bd81385e6f3; Act of 30 April 1999 on the employment of foreign workers, Justel consolidated text (updated to 9 July 2026) with regional variants, arts. 2 and 3 (no Flemish variant shown for these articles).","Current applicability and effective period are unverified beyond the publisher's version metadata cited here; the authentic publication (Belgisch Staatsblad) was not read.","The jurisdiction field stays BE because it cannot name several regions together. It does not mean that arts. 2 and 3 apply in the whole of Belgium: read it with the conditions. Whether arts. 2 and 3 apply in the Walloon Region, the Flemish Region and the German-speaking Community today was not confirmed in regional legislation, and neither the Act of 9 May 2018 nor the ordinance of 1 February 2024 was read for this record.","The German-speaking variant of art. 2 was not used.","No executable rule; empty collections do not imply absence of conditions, exceptions or timing.","Evidence repair, 23 December 2026: the quotations from foreign-workers-act-1999 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-10-01","evidenceIds":["e6"],"note":"Latest start of the parts stated: the repeal of these articles of the Act of 30 April 1999 for the Brussels-Capital Region on 1 October 2024 (Justel note). The definitions themselves are older and may have applied elsewhere before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a

- inputSha256: `0d484744d594e836f8915ab2a4602a5636abfcef079683341527e41bbd78d060`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-9456c4936951d8bfa76902fd (context), social-penal-code-2010/p-e88ae434c4427dac8975636b (cited), social-penal-code-2010/p-849d25b0853d5228ebf286ab (context), social-penal-code-2010/p-2c9274340d5d4490480358f1 (context), social-penal-code-2010/p-ff956e1f5040ea3564f20762 (cited), social-penal-code-2010/p-a82d57cfa4ba78d7371d4f6a (cited), social-penal-code-2010/p-6542167a0c20fcb63ebddfd8 (context), social-criminal-law-amendment-act-2026-03-16/p-30f7408518c075f230eb2b24 (context), social-criminal-law-amendment-act-2026-03-16/p-7718f8c9c18de88e0b38507e (cited), social-criminal-law-amendment-act-2026-03-16/p-7dc71b1cc1831547e73bfbe0 (context), social-criminal-law-amendment-act-2026-03-16/p-b6b3771e06703926feb5c48b (context), social-criminal-law-amendment-act-2026-03-16/p-439bc5a4d1330db3b847801d (cited), social-criminal-law-amendment-act-2026-03-16/p-4411f702b33e46aecdc7e7e4 (context), subcontracting-act-2024-05-15/p-c879b15785bfd6e695a37a1d (context), subcontracting-act-2024-05-15/p-d65a1f4731be8238e6669c1e (cited), subcontracting-act-2024-05-15/p-ea19893cef3279d9efdff27b (context), social-criminal-law-amendment-act-2026-03-16/p-77d9dbf6581a389801c339c1 (context), social-criminal-law-amendment-act-2026-03-16/p-5ed616d21d3cf9c0e780426d (cited), social-criminal-law-amendment-act-2026-03-16/p-f4811a4c5cfef356930d93b3 (context), criminal-surcharges-act-1952-03-05/p-89eb1a6ac3e921f13e3a70a0 (context), criminal-surcharges-act-1952-03-05/p-ffcd467d4bd7204ab2e43494 (cited), criminal-surcharges-act-1952-03-05/p-6d0586e79d3bb6823797130b (context), social-criminal-law-amendment-act-2026-03-16/p-5914a66e502a7134388b09ac (context), social-criminal-law-amendment-act-2026-03-16/p-c5d5cfd0758a573963a998bf (cited), social-criminal-law-amendment-act-2026-03-16/p-2af3c7ea6c46fcd72dd5ed20 (context), social-penal-code-2010/p-18e6e5f2c74ca7c2aeed4e4a (context), social-penal-code-2010/p-739c3b86722262f5c7dc1e2f (cited), social-penal-code-2010/p-1fa7b17269a71bb96f79837b (context), criminal-code-book-1-introduction-act-2024-02-29/p-718f24a32bc3e2508c2ff4bd (context), criminal-code-book-1-introduction-act-2024-02-29/p-e009e042cd21ea934f66fddb (cited), criminal-code-book-1-introduction-act-2024-02-29/p-81309e8beab4b58f7ec212df (context), criminal-code-book-1-introduction-act-2024-02-29/p-99df833b74d2e002d6d4276e (context), criminal-code-book-1-introduction-act-2024-02-29/p-9a6e1377e8647755f16c613a (cited), criminal-code-book-1-introduction-act-2024-02-29/p-2c025f9cf55afa75c207eb8e (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context), criminal-code-harmonisation-act-ii-2026-03-30/p-d393b8e0105220cbd08e9584 (context), criminal-code-harmonisation-act-ii-2026-03-30/p-fec251b6d4ba6ab18f130cd2 (cited), criminal-code-harmonisation-act-ii-2026-03-30/p-45d3115ff5c697601d5570b1 (context), criminal-code-book-1-introduction-act-2024-02-29/p-aacf61062e4819fb2ca9069c (context), criminal-code-book-1-introduction-act-2024-02-29/p-dfc34090c97f54c48e6d52ac (cited), criminal-code-book-1-introduction-act-2024-02-29/p-2c9922a455045150e2f31e77 (context), social-penal-code-aggravation-act-2025-12-19/p-9d842bef04e5e17bfe606056 (context), social-penal-code-aggravation-act-2025-12-19/p-bb94911432f8080c435524d0 (cited), social-penal-code-aggravation-act-2025-12-19/p-44dbff1e5c209965abbb82c7 (context), social-penal-code-aggravation-act-2025-12-19/p-9cbd76465c29c156a7cc8ea1 (context), social-penal-code-aggravation-act-2025-12-19/p-896b7e4c44bf199b92deda4b (cited), social-penal-code-aggravation-act-2025-12-19/p-8b974c2a2c46cc29a7b78252 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-dc91535363a859ccc5657335 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-12fe0c0cad775cd933962218 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-cf1ed301404a73ca32a7f939 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-8b2b9918da3c6d18f783084c (context), chamber-doc-56-1373-001-social-penal-code-bill/p-cea0d2f18e3456d586e6a3f6 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-d408216015168477b40adbda (context), chamber-doc-56-1373-001-social-penal-code-bill/p-236dd8ad99820ff0e4142145 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-4bb460c053f8b886c60e501a (context), chamber-doc-56-1373-001-social-penal-code-bill/p-1bce43449a6eb63f8a16f497 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-2234b6e075b7b51a1fe55cc3 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-4e777d6e08874120257c81d8 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-49bb14ca968181cc21ae7d51 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-b989d40f4018b0580352cce5 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-137607982e6acc6e6ac2bd77 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-9fd076c2139ca964584af954 (context), subcontracting-act-2024-05-15/p-70b20d3fbbe2e189be1bd630 (context), subcontracting-act-2024-05-15/p-1c1034a374b5e7dd7bf7ee48 (cited), subcontracting-act-2024-05-15/p-c4b939e401c34ba675154bfe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a","kind":"prohibition","title":"Social Penal Code art. 233 §§ 2-3: intentionally failing to declare that one is no longer (fully) entitled to a social benefit is a level 3 offence, unless the institution already excluded the person","jurisdiction":"BE","evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-e88ae434c4427dac8975636b","quote":"§ 2. Met een sanctie van niveau 3 wordt bestraft eenieder die [2 opzettelijk]2 nagelaten heeft te verklaren dat hij"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-e88ae434c4427dac8975636b","quote":"niet langer recht heeft op een sociaal voordeel, zelfs indien dit slechts gedeeltelijk is, om ten onrechte een sociaal"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-e88ae434c4427dac8975636b","quote":"§ 3. De paragrafen 1 en 2 zijn niet van toepassing wanneer de in deze paragrafen bedoelde inbreuken"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-e88ae434c4427dac8975636b","quote":"toekende, reeds werd uitgesloten van dit sociaal voordeel waarop hij geen recht heeft, en die bovendien werd"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-e88ae434c4427dac8975636b","quote":"uitgesloten van het recht op dat voordeel gedurende een bepaalde periode.]1"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-e88ae434c4427dac8975636b","quote":"(1)<W 2024-05-15/19, art. 127, 068; Inwerkingtreding : 01-07-2024>"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-e88ae434c4427dac8975636b","quote":"(2)<W 2026-03-16/16, art. 56, 073; Inwerkingtreding : 01-09-2026>"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-ff956e1f5040ea3564f20762","quote":"1° een strafrechtelijke geldboete van 1600 tot 16.000 euro;"},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"5° een administratieve geldboete van 800 tot 8000 euro."},{"id":"e10","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-7718f8c9c18de88e0b38507e","quote":"In artikel 233 van hetzelfde Wetboek, gewijzigd bij de wet van 15 mei 2024, worden de volgende wijzigingen aangebracht:\n1° in de inleidende zin van paragraaf 1 worden de woorden \"wetens en willens\" vervangen door het woord \"opzettelijk\";"},{"id":"e11","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-7718f8c9c18de88e0b38507e","quote":"in paragraaf 2 worden de woorden \"wetens en willens\" vervangen door het woord \"opzettelijk\"."},{"id":"e12","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-439bc5a4d1330db3b847801d","quote":"treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt."},{"id":"e13","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"De sanctie van niveau 3 bestaat uit hetzij een strafrechtelijke geldboete van 200 tot 2.000 euro, hetzij een administratieve geldboete van 100 tot 1.000 euro."},{"id":"e14","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-5ed616d21d3cf9c0e780426d","quote":"Artikel 101 van hetzelfde Wetboek, vervangen door de wet van 15 mei 2024, wordt vervangen als volgt:"},{"id":"e15","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"wordt met [3 2,5 opdecimes]3 verhoogd"},{"id":"e16","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-c5d5cfd0758a573963a998bf","quote":"in het eerste lid, worden de woorden \"negentig decimes\" vervangen door de woorden \"2,5 opdecimes\""},{"id":"e17","sourceId":"social-penal-code-2010","passageId":"p-739c3b86722262f5c7dc1e2f","quote":"zijn eveneens van toepassing op de administratieve geldboeten bedoeld bij dit"},{"id":"e18","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"1° opzet, voor de opzettelijke misdrijven;"},{"id":"e19","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"Het algemeen opzet bestaat uit het voornemen om met kennis van zaken het door de wet strafbaar gestelde gedrag aan te nemen."},{"id":"e20","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"Er is sprake van het met kennis van zaken aannemen van het gedrag indien een persoon zich er bewust van is dat een omstandigheid bestaat of kan bestaan in de normale gang van zaken"},{"id":"e21","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"Het bijzonder opzet bestaat, naast de vereisten gesteld aan het algemeen opzet, uit het voornemen om het door de wet bepaalde resultaat te bereiken of uit een door de wet bepaalde bijzondere geestesgesteldheid bij de dader."},{"id":"e22","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-9a6e1377e8647755f16c613a","quote":"worden de bepalingen van dit boek toegepast op de misdrijven die bij boek II alsook bij die bijzondere wetten en verordeningen strafbaar zijn gesteld."},{"id":"e23","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e24","sourceId":"criminal-code-harmonisation-act-ii-2026-03-30","passageId":"p-fec251b6d4ba6ab18f130cd2","quote":"vervangen door de woorden \"op 1 september 2026\"."},{"id":"e25","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-dfc34090c97f54c48e6d52ac","quote":"Evenmin kan een zwaardere hoofd- of bijkomende straf worden opgelegd dan die waarin ten tijde van het plegen van het misdrijf bij wet was voorzien."},{"id":"e26","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-dfc34090c97f54c48e6d52ac","quote":"In geval van wijziging van de strafwet na het plegen van het misdrijf gelden de voor de dader meest gunstige bepalingen."},{"id":"e27","sourceId":"social-penal-code-aggravation-act-2025-12-19","passageId":"p-bb94911432f8080c435524d0","quote":"wordt het woord \"zeventig\" telkens vervangen door het woord \"negentig\"."},{"id":"e28","sourceId":"social-penal-code-aggravation-act-2025-12-19","passageId":"p-896b7e4c44bf199b92deda4b","quote":"Inwerkingtreding : 1 februari 2026"},{"id":"e29","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-12fe0c0cad775cd933962218","quote":"geldboeten worden met 8 vermenigvuldigd) en de wet"},{"id":"e30","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-12fe0c0cad775cd933962218","quote":"ficiënt van 2,5, waardoor de bedragen met 1,25 worden"},{"id":"e31","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-cea0d2f18e3456d586e6a3f6","quote":"feiten die dateren van voor deze inwerkingtreding indien"},{"id":"e32","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-cea0d2f18e3456d586e6a3f6","quote":"het nieuwe systeem in concreto tot een mildere straf leidt."},{"id":"e33","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-236dd8ad99820ff0e4142145","quote":"moet het algemeen opzet worden"},{"id":"e34","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-236dd8ad99820ff0e4142145","quote":"terminologie (wetens en willens) te vervangen door het"},{"id":"e35","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-2234b6e075b7b51a1fe55cc3","quote":"Dit artikel wijzigt artikel 233 van het Sociaal Straf-"},{"id":"e36","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-4e777d6e08874120257c81d8","quote":"artikel 31 van het wetsontwerp werd ontwikkeld, kan"},{"id":"e37","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-137607982e6acc6e6ac2bd77","quote":"duiden dat voor die misdrijven een algemeen opzet volstaat"},{"id":"e38","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1c1034a374b5e7dd7bf7ee48","quote":"Inwerkingtreding : 1 juli 2024"},{"id":"e39","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"Artikel 101 van hetzelfde Wetboek wordt vervangen als volgt:"}],"actor":{"text":"Anyone receiving a social benefit, for example a worker receiving unemployment benefits.","evidenceIds":["e1","e2"]},"action":{"text":"Commits a level 3 offence by intentionally failing to declare that he is no longer, even partly, entitled to a social benefit, in order to keep it wrongly.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Meaning of 'opzettelijk' from 1 September 2026: art. 7 of the Penal Code (Book I, Act of 29 February 2024) lets the law require intent ('opzet') for intentional offences. General intent is the purpose of adopting, with knowledge of the facts, the conduct the law makes punishable; a person acts with knowledge when aware that a circumstance exists or can exist in the ordinary course of things. Special intent adds the purpose of reaching the result the law names, or a particular state of mind the law names. Art. 77 applies Book I to offences in special laws and regulations unless they provide otherwise. These legal texts do not classify art. 233. The explanatory memorandum of the bill behind the Act of 16 March 2026 (Chamber document 56 1373/001; a parliamentary document, not law) does: for art. 56, which amends art. 233, it refers to its commentary on the moral element under art. 31, which says that under the scheme of the new Penal Code the general intent must be named in the description of the offence, by replacing the present wording 'wetens en willens' with 'opzettelijk'. The Council of State's advice printed with the bill says the new Penal Code uses 'opzettelijk' to show that general intent suffices for those offences. On that reading art. 233 asks for general intent and the amendment restates the same mental element in new words. Whether purpose wording in the article itself (such as acting in order to obtain or keep an advantage) amounts to a special intent is a question for the courts and is not decided here.","evidenceIds":["e18","e19","e20","e21","e22","e33","e34","e35","e36","e37"]}],"exceptions":[{"text":"§§ 1 and 2 do not apply to a social insured person whom the granting institution has already excluded from the benefit for those reasons and also excluded from entitlement for a set period.","evidenceIds":["e3","e4","e5"]}],"timing":[{"text":"§ 3 was inserted with effect from 1 July 2024. Until 31 August 2026 the § 2 of art. 233 read 'wetens en willens' (knowingly and wilfully). Art. 56 of the Act of 16 March 2026 replaced those words by 'opzettelijk' (intentionally), in force on the day the new Penal Code entered into force (art. 64); that day is 1 September 2026 under art. 38 of the Act of 29 February 2024 introducing Book I, as amended by art. 252 of the Act of 30 March 2026. The offence therefore already had a mental element before that date; the amendment changed the word, not whether intent is required. The definition of intent in the new Penal Code is recorded as a condition.","evidenceIds":["e6","e7","e10","e11","e12","e23","e24"]},{"text":"For offences from 1 July 2024 to 31 August 2026 art. 101 applies as replaced by art. 45 of the Act of 15 May 2024, in force 1 July 2024, subject to the rule on the most favourable provision in the next claim: level 3 was a criminal fine of EUR 200 to 2,000 or an administrative fine of EUR 100 to 1,000, before surcharge. The Act of 16 March 2026 replaced that article. The wording of art. 101 before 1 July 2024 is not archived, so the amounts for earlier offences are UNKNOWN here; § 3 of art. 233 also dates from 1 July 2024.","evidenceIds":["e13","e14","e39","e38"]},{"text":"Change of penalty regime on 1 September 2026: under art. 2 of the Penal Code (Book I, in force 1 September 2026) no heavier penalty may be imposed than the one provided by law when the offence was committed, and where the penal law changes after the offence the provisions most favourable to the offender apply; art. 77 applies Book I to offences in special laws unless they provide otherwise. For an act wholly before 1 September 2026 the penalty cannot exceed the one then in force; which regime is more favourable in a given case is not decided here, and the text does not say how an offence continuing across that date is treated. The same memorandum (not law) quotes point 9 of the Council of State's advice 78.472/16: the rules of Book I of the new Penal Code apply to acts committed from its entry into force, and to earlier acts if the new arrangement leads in concreto to a milder penalty; the memorandum answers that the bill does not aim to combine old and new rules to obtain the most favourable regime. Neither passage addresses an offence that continues across the date.","evidenceIds":["e25","e26","e22","e31","e32"]}],"quantities":[{"text":"Level 3 fines: criminal EUR 1,600-16,000 or administrative EUR 800-8,000 (probation, community service or benefit-based fines are alternatives).","evidenceIds":["e8","e9"]},{"text":"Surcharge decimes come on top of the art. 101 amounts, for administrative fines too (art. 102). The Act of 5 March 1952 now increases fines by '2,5 opdecimes'; the Act of 16 March 2026 put those words in place of 'negentig decimes' (ninety decimes). 'Negentig' itself replaced 'zeventig' (seventy) from 1 February 2026 (Act of 19 December 2025, art. 2). Read arithmetically (a decime is one tenth) this is a factor 1.25 on the amounts in force from 1 September 2026, a factor 10 on the earlier amounts from 1 February to 31 August 2026, which gives the same totals, and a factor 8 on the earlier amounts from 1 July 2024 to 31 January 2026; the legal texts state the number of decimes, not the factor. The explanatory memorandum of the bill behind the Act of 16 March 2026 (Chamber document 56 1373/001; a parliamentary document, not law) states two of these factors itself: the new Penal Code multiplies the fines by 8 to set the decimes counter to zero, and the coefficient of 2,5 multiplies the amounts by 1.25 ((0.025 + 0.1) x 10). The factor 10 for ninety decimes remains arithmetic.","evidenceIds":["e15","e16","e17","e27","e28","e29","e30","e38"]}],"limitations":["Research package rq-4e59aa7e336914429df59c6fc40b9841 (p-e88ae434c4427dac8975636b). Context passages: p-ff956e1f5040ea3564f20762 and p-a82d57cfa4ba78d7371d4f6a (art. 101).","Consolidated Dutch text of the Social Penal Code (Act of 6 June 2010) from the Belgian Official Gazette (Justel) PDF as archived, page footer dated 10-09-2026; later amendments and case law were not verified. Legislation.","Sanction amounts come from art. 101 as replaced with effect from 1 September 2026 (context passages p-ff956e1f5040ea3564f20762 and p-a82d57cfa4ba78d7371d4f6a). They exclude the surcharge decimes (opdeciemen) that art. 102 also applies to administrative fines (see the quantity claim on the surcharge); art. 103 caps a fine multiplied by the number of workers at 100 times the maximum fine (context passages p-739c3b86722262f5c7dc1e2f, p-1fa7b17269a71bb96f79837b). Whether a criminal or administrative route is taken is decided by the prosecutor and administration, not modelled here.","The archived Act of 15 May 2024 delays only art. 101/1 (art. 138); art. 101 itself follows the general start of 1 July 2024 in the Justel header.","9 December 2026 follow-up: the wording before 1 September 2026 is settled from the archived Act of 16 March 2026 (art. 56): 'wetens en willens' was replaced by 'opzettelijk', so intent was already an element. The earlier art. 101 (Act of 15 May 2024, art. 45, source subcontracting-act-2024-05-15) and the surcharge rule (Act of 5 March 1952, art. 1, source criminal-surcharges-act-1952-03-05, as amended by art. 2 of the Act of 16 March 2026, source social-criminal-law-amendment-act-2026-03-16) are archived and are now cited.","9 December 2026, archived texts: Book I of the Penal Code (source criminal-code-book-1-introduction-act-2024-02-29, arts. 2, 7, 38 and 77) and the Act of 30 March 2026 (source criminal-code-harmonisation-act-ii-2026-03-30, art. 252) were read. 'Opzettelijk' now has a statutory definition (art. 7 § 2: general or special intent) and the date of 1 September 2026 rests on a legal text. The Act of 30 March 2026 amends Justice legislation and holds no provision on the Social Penal Code. Not settled by these legal texts (the parliamentary documents read later are recorded in the next line): whether art. 233 asks for general or special intent, and whether the earlier words 'wetens en willens' meant the same in practice (case law not read). Art. 2 of the Penal Code (source criminal-code-book-1-introduction-act-2024-02-29) is recorded for the change of penalty regime on 1 September 2026; how it applies to an offence that continues across that date, and whether art. 2 reaches administrative fines, is not said in the text read. The Act of 19 December 2025 (source social-penal-code-aggravation-act-2025-12-19) was also read: it raised the surcharge from seventy to ninety decimes from 1 February 2026, so three surcharge periods exist, not two; the earlier statement of a single factor 10 before 1 September 2026 was too broad and is corrected.","9 December 2026, later saved texts: the parliamentary documents of the bill behind the Act of 16 March 2026 are archived (sources chamber-doc-56-1373-001-social-penal-code-bill, -002 report, -003 text adopted in committee, -004 text adopted in plenary on 12 March 2026; parliamentary documents, not law) and were read. On intent, the memorandum's commentary on art. 56 (amending art. 233) and the Council of State's general remark 14 are now recorded in the condition on 'opzettelijk': the drafters meant general intent and a change of wording only. This is the legislature's stated intention, not a court's reading; case law on 'wetens en willens' was still not read. The memorandum states the surcharge factors 8 and 1.25, which were recorded before as arithmetic only, and reproduces the Council of State's remark on the application of Book I in time; both are added to existing claims. The memorandum still names 8 April 2026 as the day the new Penal Code enters into force; the Act of 30 March 2026 moved that day to 1 September 2026, so the memorandum's date is outdated and the legal date stands. Its Dutch text speaks of replacing 'zeventig opdecimes' where the Act as adopted replaces 'negentig decimes'; the Act is the legal text. The documents are printed in two columns and the extraction interleaves Dutch and French, so quotes are short fragments of single lines. Still not said in the texts read: how an offence continuing across 1 September 2026 is treated, and whether art. 2 of the Penal Code reaches administrative fines.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from criminal-code-book-1-introduction-act-2024-02-29, social-criminal-law-amendment-act-2026-03-16 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the earlier amounts and the factor 8 now start on 1 July 2024, and the rule on the most favourable provision is named."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e7","e12","e23"],"note":"Start of the present wording ('opzettelijk') of art. 233 § 2 of the Social Penal Code: art. 56 of the Act of 16 March 2026, which its art. 64 starts on the day the new Criminal Code starts, 1 September 2026. The stated amounts also follow from that Act. An earlier wording ('wetens en willens') applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7cf34716-000a-41f7-89d3-638e066372a6

- inputSha256: `743dfcdd9263ac706dc3833b91c7fd4d42611fd2a81c2f9ccf4087aad921dbef`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-a16320018968adeabedc8c48 (context), social-penal-code-2010/p-9456c4936951d8bfa76902fd (cited), social-penal-code-2010/p-e88ae434c4427dac8975636b (cited), social-penal-code-2010/p-c8dc74f40e8243c3b57e74a7 (context), social-penal-code-2010/p-4c3bdc6889985bcf36129f53 (cited), social-penal-code-2010/p-7ce9a3031f0ce58a2010394a (context), social-penal-code-2010/p-849d25b0853d5228ebf286ab (context), social-penal-code-2010/p-ff956e1f5040ea3564f20762 (context), social-penal-code-2010/p-a82d57cfa4ba78d7371d4f6a (cited), social-penal-code-2010/p-6542167a0c20fcb63ebddfd8 (cited), social-criminal-law-amendment-act-2026-03-16/p-30f7408518c075f230eb2b24 (context), social-criminal-law-amendment-act-2026-03-16/p-7718f8c9c18de88e0b38507e (cited), social-criminal-law-amendment-act-2026-03-16/p-7dc71b1cc1831547e73bfbe0 (context), social-criminal-law-amendment-act-2026-03-16/p-b6b3771e06703926feb5c48b (context), social-criminal-law-amendment-act-2026-03-16/p-439bc5a4d1330db3b847801d (cited), social-criminal-law-amendment-act-2026-03-16/p-4411f702b33e46aecdc7e7e4 (context), subcontracting-act-2024-05-15/p-c879b15785bfd6e695a37a1d (context), subcontracting-act-2024-05-15/p-d65a1f4731be8238e6669c1e (cited), subcontracting-act-2024-05-15/p-ea19893cef3279d9efdff27b (context), social-criminal-law-amendment-act-2026-03-16/p-77d9dbf6581a389801c339c1 (context), social-criminal-law-amendment-act-2026-03-16/p-5ed616d21d3cf9c0e780426d (cited), social-criminal-law-amendment-act-2026-03-16/p-f4811a4c5cfef356930d93b3 (context), criminal-surcharges-act-1952-03-05/p-89eb1a6ac3e921f13e3a70a0 (context), criminal-surcharges-act-1952-03-05/p-ffcd467d4bd7204ab2e43494 (cited), criminal-surcharges-act-1952-03-05/p-6d0586e79d3bb6823797130b (context), social-criminal-law-amendment-act-2026-03-16/p-5914a66e502a7134388b09ac (context), social-criminal-law-amendment-act-2026-03-16/p-c5d5cfd0758a573963a998bf (cited), social-criminal-law-amendment-act-2026-03-16/p-2af3c7ea6c46fcd72dd5ed20 (context), social-penal-code-2010/p-18e6e5f2c74ca7c2aeed4e4a (context), social-penal-code-2010/p-739c3b86722262f5c7dc1e2f (cited), social-penal-code-2010/p-1fa7b17269a71bb96f79837b (context), criminal-code-book-1-introduction-act-2024-02-29/p-718f24a32bc3e2508c2ff4bd (context), criminal-code-book-1-introduction-act-2024-02-29/p-e009e042cd21ea934f66fddb (cited), criminal-code-book-1-introduction-act-2024-02-29/p-81309e8beab4b58f7ec212df (context), criminal-code-book-1-introduction-act-2024-02-29/p-99df833b74d2e002d6d4276e (context), criminal-code-book-1-introduction-act-2024-02-29/p-9a6e1377e8647755f16c613a (cited), criminal-code-book-1-introduction-act-2024-02-29/p-2c025f9cf55afa75c207eb8e (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context), criminal-code-harmonisation-act-ii-2026-03-30/p-d393b8e0105220cbd08e9584 (context), criminal-code-harmonisation-act-ii-2026-03-30/p-fec251b6d4ba6ab18f130cd2 (cited), criminal-code-harmonisation-act-ii-2026-03-30/p-45d3115ff5c697601d5570b1 (context), criminal-code-book-1-introduction-act-2024-02-29/p-aacf61062e4819fb2ca9069c (context), criminal-code-book-1-introduction-act-2024-02-29/p-dfc34090c97f54c48e6d52ac (cited), criminal-code-book-1-introduction-act-2024-02-29/p-2c9922a455045150e2f31e77 (context), social-penal-code-aggravation-act-2025-12-19/p-9d842bef04e5e17bfe606056 (context), social-penal-code-aggravation-act-2025-12-19/p-bb94911432f8080c435524d0 (cited), social-penal-code-aggravation-act-2025-12-19/p-44dbff1e5c209965abbb82c7 (context), social-penal-code-aggravation-act-2025-12-19/p-9cbd76465c29c156a7cc8ea1 (context), social-penal-code-aggravation-act-2025-12-19/p-896b7e4c44bf199b92deda4b (cited), social-penal-code-aggravation-act-2025-12-19/p-8b974c2a2c46cc29a7b78252 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-dc91535363a859ccc5657335 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-12fe0c0cad775cd933962218 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-cf1ed301404a73ca32a7f939 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-8b2b9918da3c6d18f783084c (context), chamber-doc-56-1373-001-social-penal-code-bill/p-cea0d2f18e3456d586e6a3f6 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-d408216015168477b40adbda (context), chamber-doc-56-1373-001-social-penal-code-bill/p-236dd8ad99820ff0e4142145 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-4bb460c053f8b886c60e501a (context), chamber-doc-56-1373-001-social-penal-code-bill/p-1bce43449a6eb63f8a16f497 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-2234b6e075b7b51a1fe55cc3 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-4e777d6e08874120257c81d8 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-49bb14ca968181cc21ae7d51 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-b989d40f4018b0580352cce5 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-137607982e6acc6e6ac2bd77 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-9fd076c2139ca964584af954 (context), social-penal-code-2010/p-3f91a00b79a77682a359f6b3 (context), social-penal-code-2010/p-e883483edb6eb643587bd161 (cited), social-penal-code-2010/p-ccdc2aa03a0518de161c4b2a (context), social-penal-code-2010/p-d5a23f2f5a12f32e12046dec (context), social-penal-code-2010/p-90ffbba0fe38bf8907e94c54 (cited), social-penal-code-2010/p-ea0f0eb783e909530305d0ec (context), social-penal-code-2010/p-adddcd9d69ae5f908379cd55 (context), subcontracting-act-2024-05-15/p-34adafa647783ac63b78aaa4 (context), subcontracting-act-2024-05-15/p-1ae8874e7bd71226e0701f79 (cited), subcontracting-act-2024-05-15/p-cb1643e119db2f18ea0fb3c0 (context), subcontracting-act-2024-05-15/p-70b20d3fbbe2e189be1bd630 (context), subcontracting-act-2024-05-15/p-1c1034a374b5e7dd7bf7ee48 (cited), subcontracting-act-2024-05-15/p-c4b939e401c34ba675154bfe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7cf34716-000a-41f7-89d3-638e066372a6","kind":"prohibition","title":"Social Penal Code art. 233 § 1: intentionally false, incomplete or withheld declarations to obtain or keep a social benefit are a level 4 offence; fine multiplied per worker when the employer acts for its workers; not for an insured person already excluded from the benefit (§ 3)","jurisdiction":"BE","evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-9456c4936951d8bfa76902fd","quote":"§ 1. Met een sanctie van niveau 4 wordt bestraft, eenieder die [2 opzettelijk]2 :"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-9456c4936951d8bfa76902fd","quote":"1° een onjuiste of onvolledige verklaring heeft afgelegd om ten onrechte een sociaal voordeel te bekomen of te"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-9456c4936951d8bfa76902fd","quote":"2° heeft nagelaten of geweigerd om een verplichte verklaring af te leggen of de inlichtingen te verstrekken die"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-9456c4936951d8bfa76902fd","quote":"3° een sociaal voordeel heeft bekomen waarop hij geen of slechts gedeeltelijk recht heeft ingevolge een"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-9456c4936951d8bfa76902fd","quote":"Wanneer de inbreuken bedoeld in het eerste lid begaan zijn door de werkgever, zijn aangestelde of zijn"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-9456c4936951d8bfa76902fd","quote":"lasthebber om een sociaal voordeel waarop de werknemer geen recht heeft te doen bekomen of te doen"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-9456c4936951d8bfa76902fd","quote":"behouden, wordt de geldboete vermenigvuldigd met het aantal betrokken werknemers."},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-4c3bdc6889985bcf36129f53","quote":"een subsidie, een vergoeding, een uitkering of iedere andere financiële tegemoetkoming"},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-4c3bdc6889985bcf36129f53","quote":"die vallen onder de bevoegdheid van de arbeidsgerechten;"},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-e88ae434c4427dac8975636b","quote":"(2)<W 2026-03-16/16, art. 56, 073; Inwerkingtreding : 01-09-2026>"},{"id":"e11","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"5° een strafrechtelijke geldboete van 4800 tot 56.000 euro;"},{"id":"e12","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"7° een administratieve geldboete van 2400 tot 28.000 euro.]1"},{"id":"e13","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-7718f8c9c18de88e0b38507e","quote":"In artikel 233 van hetzelfde Wetboek, gewijzigd bij de wet van 15 mei 2024, worden de volgende wijzigingen aangebracht:\n1° in de inleidende zin van paragraaf 1 worden de woorden \"wetens en willens\" vervangen door het woord \"opzettelijk\";"},{"id":"e14","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-439bc5a4d1330db3b847801d","quote":"treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt."},{"id":"e15","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"hetzij uit een administratieve geldboete van 300 tot 3.500 euro."},{"id":"e16","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 7.000 euro"},{"id":"e17","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-5ed616d21d3cf9c0e780426d","quote":"Artikel 101 van hetzelfde Wetboek, vervangen door de wet van 15 mei 2024, wordt vervangen als volgt:"},{"id":"e18","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"wordt met [3 2,5 opdecimes]3 verhoogd"},{"id":"e19","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-c5d5cfd0758a573963a998bf","quote":"in het eerste lid, worden de woorden \"negentig decimes\" vervangen door de woorden \"2,5 opdecimes\""},{"id":"e20","sourceId":"social-penal-code-2010","passageId":"p-739c3b86722262f5c7dc1e2f","quote":"zijn eveneens van toepassing op de administratieve geldboeten bedoeld bij dit"},{"id":"e21","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"1° opzet, voor de opzettelijke misdrijven;"},{"id":"e22","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"Het algemeen opzet bestaat uit het voornemen om met kennis van zaken het door de wet strafbaar gestelde gedrag aan te nemen."},{"id":"e23","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"Er is sprake van het met kennis van zaken aannemen van het gedrag indien een persoon zich er bewust van is dat een omstandigheid bestaat of kan bestaan in de normale gang van zaken"},{"id":"e24","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"Het bijzonder opzet bestaat, naast de vereisten gesteld aan het algemeen opzet, uit het voornemen om het door de wet bepaalde resultaat te bereiken of uit een door de wet bepaalde bijzondere geestesgesteldheid bij de dader."},{"id":"e25","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-9a6e1377e8647755f16c613a","quote":"worden de bepalingen van dit boek toegepast op de misdrijven die bij boek II alsook bij die bijzondere wetten en verordeningen strafbaar zijn gesteld."},{"id":"e26","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e27","sourceId":"criminal-code-harmonisation-act-ii-2026-03-30","passageId":"p-fec251b6d4ba6ab18f130cd2","quote":"vervangen door de woorden \"op 1 september 2026\"."},{"id":"e28","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-dfc34090c97f54c48e6d52ac","quote":"Evenmin kan een zwaardere hoofd- of bijkomende straf worden opgelegd dan die waarin ten tijde van het plegen van het misdrijf bij wet was voorzien."},{"id":"e29","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-dfc34090c97f54c48e6d52ac","quote":"In geval van wijziging van de strafwet na het plegen van het misdrijf gelden de voor de dader meest gunstige bepalingen."},{"id":"e30","sourceId":"social-penal-code-aggravation-act-2025-12-19","passageId":"p-bb94911432f8080c435524d0","quote":"wordt het woord \"zeventig\" telkens vervangen door het woord \"negentig\"."},{"id":"e31","sourceId":"social-penal-code-aggravation-act-2025-12-19","passageId":"p-896b7e4c44bf199b92deda4b","quote":"Inwerkingtreding : 1 februari 2026"},{"id":"e32","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-12fe0c0cad775cd933962218","quote":"geldboeten worden met 8 vermenigvuldigd) en de wet"},{"id":"e33","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-12fe0c0cad775cd933962218","quote":"ficiënt van 2,5, waardoor de bedragen met 1,25 worden"},{"id":"e34","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-cea0d2f18e3456d586e6a3f6","quote":"feiten die dateren van voor deze inwerkingtreding indien"},{"id":"e35","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-cea0d2f18e3456d586e6a3f6","quote":"het nieuwe systeem in concreto tot een mildere straf leidt."},{"id":"e36","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-236dd8ad99820ff0e4142145","quote":"moet het algemeen opzet worden"},{"id":"e37","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-236dd8ad99820ff0e4142145","quote":"terminologie (wetens en willens) te vervangen door het"},{"id":"e38","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-2234b6e075b7b51a1fe55cc3","quote":"Dit artikel wijzigt artikel 233 van het Sociaal Straf-"},{"id":"e39","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-4e777d6e08874120257c81d8","quote":"artikel 31 van het wetsontwerp werd ontwikkeld, kan"},{"id":"e40","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-137607982e6acc6e6ac2bd77","quote":"duiden dat voor die misdrijven een algemeen opzet volstaat"},{"id":"e41","sourceId":"social-penal-code-2010","passageId":"p-e883483edb6eb643587bd161","quote":"Wanneer de inbreuk bestraft wordt met een sanctie van niveau 4, maakt de omstandigheid dat hij [3\nopzettelijk]3 gepleegd werd, een verzwarende factor uit die de rechter in overweging moet nemen bij de keuze\nvan de sanctie onder de sancties van niveau 4 en bij de keuze van de bijzondere strafsancties."},{"id":"e42","sourceId":"social-penal-code-2010","passageId":"p-e883483edb6eb643587bd161","quote":"Als een strafrechtelijke geldboete opgelegd wordt, mag het bedrag ervan niet lager zijn dan de helft van het\nmaximumbedrag van de strafrechtelijke geldboete voorzien in de sanctie van niveau 4 in artikel 101 van dit\nWetboek."},{"id":"e43","sourceId":"social-penal-code-2010","passageId":"p-e883483edb6eb643587bd161","quote":"(1)<Ingevoegd bij W 2024-05-15/19, art. 52, 068; Inwerkingtreding : 01-07-2024>"},{"id":"e44","sourceId":"social-penal-code-2010","passageId":"p-e883483edb6eb643587bd161","quote":"(2)<W 2025-12-19/18, art. 3, 071; Inwerkingtreding : 01-02-2026>"},{"id":"e45","sourceId":"social-penal-code-2010","passageId":"p-90ffbba0fe38bf8907e94c54","quote":"Wanneer de inbreuk bestraft wordt met een sanctie van niveau 4, maakt de omstandigheid dat hij [3\nopzettelijk]3 gepleegd werd, een verzwarende factor uit die de bevoegde administratie in overweging moet\nnemen bij de keuze van het bedrag van de administratieve geldboete van de sanctie van niveau 4."},{"id":"e46","sourceId":"social-penal-code-2010","passageId":"p-90ffbba0fe38bf8907e94c54","quote":"Het bedrag van de opgelegde administratieve geldboete mag niet lager zijn dan de helft van het\nmaximumbedrag van de administratieve geldboete voorzien in de sanctie van niveau 4 in artikel 101 van dit\nWetboek."},{"id":"e47","sourceId":"social-penal-code-2010","passageId":"p-90ffbba0fe38bf8907e94c54","quote":"(1)<Ingevoegd bij W 2024-05-15/19, art. 56, 068; Inwerkingtreding : 01-07-2024>"},{"id":"e48","sourceId":"social-penal-code-2010","passageId":"p-90ffbba0fe38bf8907e94c54","quote":"(2)<W 2025-12-19/18, art. 4, 071; Inwerkingtreding : 01-02-2026>"},{"id":"e49","sourceId":"social-penal-code-2010","passageId":"p-e883483edb6eb643587bd161","quote":"De voorgaande leden zijn niet van toepassing op inbreuken waarbij het feit dat deze wetens en willens gepleegd\nwerden reeds als verzwarend bestanddeel in aanmerking werd genomen om het toepasselijke sanctieniveau te\nverhogen van een lager sanctieniveau naar de sanctie van niveau 4."},{"id":"e50","sourceId":"social-penal-code-2010","passageId":"p-90ffbba0fe38bf8907e94c54","quote":"De voorgaande leden zijn niet van toepassing op inbreuken waarbij het feit dat deze wetens en willens gepleegd\nwerden reeds als verzwarend bestanddeel in aanmerking werd genomen om het toepasselijke sanctieniveau te\nverhogen van een lager sanctieniveau naar de sanctie van niveau 4."},{"id":"e51","sourceId":"social-penal-code-2010","passageId":"p-e88ae434c4427dac8975636b","quote":"§ 3. De paragrafen 1 en 2 zijn niet van toepassing wanneer de in deze paragrafen bedoelde inbreuken\nwerden gepleegd door een sociaal verzekerde die, om die redenen, door de instelling die hem een voordeel\ntoekende, reeds werd uitgesloten van dit sociaal voordeel waarop hij geen recht heeft, en die bovendien werd\nuitgesloten van het recht op dat voordeel gedurende een bepaalde periode."},{"id":"e52","sourceId":"social-penal-code-2010","passageId":"p-e88ae434c4427dac8975636b","quote":"(1)<W 2024-05-15/19, art. 127, 068; Inwerkingtreding : 01-07-2024>"},{"id":"e53","sourceId":"social-penal-code-2010","passageId":"p-6542167a0c20fcb63ebddfd8","quote":"De strafrechtelijke geldboeten toepasselijk op inbreuken gepleegd door rechtspersonen, zijn:\n- voor niveau 4: [2 geldboete van minimum 4000 euro]2 vermenigvuldigd met het getal van de maanden van de\nminimumvrijheidsstraf, doch niet lager dan de minimumgeldboete op het feit gesteld; [2 met als maximum 16.000\neuro]2 vermenigvuldigd met het getal van de maanden van de maximumvrijheidsstraf, doch niet lager dan het\ndubbele van de maximumgeldboete op het feit gesteld;"},{"id":"e54","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1ae8874e7bd71226e0701f79","quote":"Art. 138. Artikel 101/1, ingevoegd bij artikel 46 van deze wet, treedt in werking op de dag van de inwerkingtreding van de wet tot invoering van boek 1 van het Strafwetboek."},{"id":"e55","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1c1034a374b5e7dd7bf7ee48","quote":"Inwerkingtreding : 1 juli 2024"},{"id":"e56","sourceId":"social-penal-code-2010","passageId":"p-6542167a0c20fcb63ebddfd8","quote":"(2)<W 2026-03-16/16, art. 22, 073; Inwerkingtreding : 01-09-2026>"}],"actor":{"text":"Anyone, including an employer, its appointees or agents acting so that a worker obtains or keeps a social benefit to which the worker has no right.","evidenceIds":["e1","e5","e6"]},"action":{"text":"Commits a level 4 offence by intentionally making a false or incomplete declaration, or omitting or refusing a mandatory declaration or information, to wrongly obtain or keep a social benefit, or by obtaining a benefit not (fully) due as a result.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"'Social benefit' (art. 230, 1°) means a subsidy, allowance, benefit or other financial support granted under the laws and decrees on one of the matters within the competence of the labour courts; which benefits that covers (for example unemployment benefits such as temporary unemployment) depends on that competence, which was not read.","evidenceIds":["e8","e9"]},{"text":"Meaning of 'opzettelijk' from 1 September 2026: art. 7 of the Penal Code (Book I, Act of 29 February 2024) lets the law require intent ('opzet') for intentional offences. General intent is the purpose of adopting, with knowledge of the facts, the conduct the law makes punishable; a person acts with knowledge when aware that a circumstance exists or can exist in the ordinary course of things. Special intent adds the purpose of reaching the result the law names, or a particular state of mind the law names. Art. 77 applies Book I to offences in special laws and regulations unless they provide otherwise. These legal texts do not classify art. 233. The explanatory memorandum of the bill behind the Act of 16 March 2026 (Chamber document 56 1373/001; a parliamentary document, not law) does: for art. 56, which amends art. 233, it refers to its commentary on the moral element under art. 31, which says that under the scheme of the new Penal Code the general intent must be named in the description of the offence, by replacing the present wording 'wetens en willens' with 'opzettelijk'. The Council of State's advice printed with the bill says the new Penal Code uses 'opzettelijk' to show that general intent suffices for those offences. On that reading art. 233 asks for general intent and the amendment restates the same mental element in new words. Whether purpose wording in the article itself (such as acting in order to obtain or keep an advantage) amounts to a special intent is a question for the courts and is not decided here.","evidenceIds":["e21","e22","e23","e24","e25","e36","e37","e38","e39","e40"]},{"text":"Aggravating factor for level 4 offences (arts. 110/1 and 115/1, since 1 July 2024): that the offence was committed intentionally is an aggravating factor that the court must consider when choosing the level 4 penalty and the special penalties, and the administration when setting the administrative fine. Art. 233 already makes intent an element of the offence; the text does not say how the factor works in that case, so its effect on art. 233 is UNKNOWN.","evidenceIds":["e41","e43","e45","e47","e11","e12","e1"]}],"exceptions":[{"text":"Art. 233 § 3 (since 1 July 2024): §§ 1 and 2 do not apply where the offences were committed by a socially insured person whom the institution granting the benefit has, for those reasons, already excluded from the benefit to which the person has no right and has also excluded from the right to that benefit for a certain period. The exception names the insured person, not the employer.","evidenceIds":["e51","e52"]},{"text":"Arts. 110/1 and 115/1 (the aggravating factor and the minimum fines) do not apply to offences where the fact that they were committed knowingly and wilfully was already taken into account as an aggravating element to raise the penalty from a lower level to level 4. Whether an offence under art. 233 falls under this exclusion is not stated and is UNKNOWN.","evidenceIds":["e49","e50"]}],"timing":[{"text":"Until 31 August 2026 the introductory sentence of § 1 of art. 233 read 'wetens en willens' (knowingly and wilfully). Art. 56 of the Act of 16 March 2026 replaced those words by 'opzettelijk' (intentionally), in force on the day the new Penal Code entered into force (art. 64); that day is 1 September 2026 under art. 38 of the Act of 29 February 2024 introducing Book I, as amended by art. 252 of the Act of 30 March 2026. The offence therefore already had a mental element before that date; the amendment changed the word, not whether intent is required. The definition of intent in the new Penal Code is recorded as a condition.","evidenceIds":["e10","e13","e14","e26","e27"]},{"text":"For offences from 1 July 2024 to 31 August 2026 the earlier art. 101 applies (as replaced by art. 45 of the Act of 15 May 2024, which Justel dates from 1 July 2024): level 4 was imprisonment of six months to three years and a criminal fine of EUR 600-7,000, or one of those penalties alone, or an administrative fine of EUR 300-3,500, before surcharge. The Act of 16 March 2026 replaced that article. The amounts for offences before 1 July 2024 are UNKNOWN here, because the still earlier wording of art. 101 is not archived.","evidenceIds":["e15","e16","e17","e55"]},{"text":"Change of penalty regime on 1 September 2026: under art. 2 of the Penal Code (Book I, in force 1 September 2026) no heavier penalty may be imposed than the one provided by law when the offence was committed, and where the penal law changes after the offence the provisions most favourable to the offender apply; art. 77 applies Book I to offences in special laws unless they provide otherwise. For an act wholly before 1 September 2026 the penalty cannot exceed the one then in force; which regime is more favourable in a given case is not decided here, and the text does not say how an offence continuing across that date is treated. The same memorandum (not law) quotes point 9 of the Council of State's advice 78.472/16: the rules of Book I of the new Penal Code apply to acts committed from its entry into force, and to earlier acts if the new arrangement leads in concreto to a milder penalty; the memorandum answers that the bill does not aim to combine old and new rules to obtain the most favourable regime. Neither passage addresses an offence that continues across the date.","evidenceIds":["e28","e29","e25","e34","e35"]}],"quantities":[{"text":"When the employer, its appointee or agent commits the offence so that a worker obtains or keeps an undue benefit, the fine is multiplied by the number of workers concerned.","evidenceIds":["e5","e6","e7"]},{"text":"Level 4 fines for natural persons from 1 September 2026: criminal EUR 4,800-56,000 or administrative EUR 2,400-28,000 (other level 4 penalties exist).","evidenceIds":["e11","e12"]},{"text":"Criminal fine for legal persons at level 4 (art. 101/1): at least EUR 4,000 times the number of months of the minimum prison sentence, and not below the minimum fine set for the offence; at most EUR 16,000 times the number of months of the maximum prison sentence, and not below double the maximum fine. These amounts apply from 1 September 2026. Art. 101/1 entered into force together with the Act introducing Book I of the Penal Code (art. 138 of the Act of 15 May 2024).","evidenceIds":["e53","e54","e56"]},{"text":"Surcharge decimes come on top of the art. 101 amounts, for administrative fines too (art. 102). The Act of 5 March 1952 now increases fines by '2,5 opdecimes'; the Act of 16 March 2026 put those words in place of 'negentig decimes' (ninety decimes). 'Negentig' itself replaced 'zeventig' (seventy) from 1 February 2026 (Act of 19 December 2025, art. 2). Read arithmetically (a decime is one tenth) this is a factor 1.25 on the amounts in force from 1 September 2026, a factor 10 on the earlier amounts from 1 February to 31 August 2026, which gives the same totals, and a factor 8 on the earlier amounts from 1 July 2024 to 31 January 2026 (the factor for older offences was not established); the legal texts state the number of decimes, not the factor. The explanatory memorandum of the bill behind the Act of 16 March 2026 (Chamber document 56 1373/001; a parliamentary document, not law) states two of these factors itself: the new Penal Code multiplies the fines by 8 to set the decimes counter to zero, and the coefficient of 2,5 multiplies the amounts by 1.25 ((0.025 + 0.1) x 10). The factor 10 for ninety decimes remains arithmetic.","evidenceIds":["e18","e19","e20","e30","e31","e32","e33"]},{"text":"Minimum fines since 1 February 2026 (Act of 19 December 2025, arts. 3 and 4), where arts. 110/1 and 115/1 apply: a criminal fine may not be lower than half of the level 4 maximum of art. 101, and an administrative fine not lower than half of its level 4 maximum. On the ranges in force from 1 September 2026 that is EUR 28,000 (half of EUR 56,000) and EUR 14,000 (half of EUR 28,000), before the surcharge.","evidenceIds":["e42","e44","e46","e48","e11","e12","e1"]}],"limitations":["The rule for legal persons before 1 September 2026 was not read. The Justel note on art. 101/1 dates it from 8 April 2026, the date first set for the new Penal Code; the Act introducing Book I now gives 1 September 2026.","Research package rq-4e59aa7e336914429df59c6fc40b9841 (p-9456c4936951d8bfa76902fd, p-4c3bdc6889985bcf36129f53, p-e88ae434c4427dac8975636b). Context passage: p-a82d57cfa4ba78d7371d4f6a (art. 101).","Consolidated Dutch text of the Social Penal Code (Act of 6 June 2010) from the Belgian Official Gazette (Justel) PDF as archived, page footer dated 10-09-2026; later amendments and case law were not verified. Legislation.","Sanction amounts come from art. 101 as replaced with effect from 1 September 2026 (context passages p-ff956e1f5040ea3564f20762 and p-a82d57cfa4ba78d7371d4f6a). They exclude the surcharge decimes (opdeciemen) that art. 102 also applies to administrative fines (see the quantity claim on the surcharge); art. 103 caps a fine multiplied by the number of workers at 100 times the maximum fine (context passages p-739c3b86722262f5c7dc1e2f, p-1fa7b17269a71bb96f79837b). Whether a criminal or administrative route is taken is decided by the prosecutor and administration, not modelled here.","Whether a particular employer statement (for example temporary-unemployment communications or forms) is a 'declaration' under art. 233 was not analysed. For Flie, records feeding such declarations should match actual attendance.","9 December 2026 follow-up: the wording before 1 September 2026 is settled from the archived Act of 16 March 2026 (art. 56): 'wetens en willens' was replaced by 'opzettelijk', so intent was already an element. The earlier art. 101 (Act of 15 May 2024, art. 45, source subcontracting-act-2024-05-15) and the surcharge rule (Act of 5 March 1952, art. 1, source criminal-surcharges-act-1952-03-05, as amended by art. 2 of the Act of 16 March 2026, source social-criminal-law-amendment-act-2026-03-16) are archived and are now cited.","9 December 2026, archived texts: Book I of the Penal Code (source criminal-code-book-1-introduction-act-2024-02-29, arts. 2, 7, 38 and 77) and the Act of 30 March 2026 (source criminal-code-harmonisation-act-ii-2026-03-30, art. 252) were read. 'Opzettelijk' now has a statutory definition (art. 7 § 2: general or special intent) and the date of 1 September 2026 rests on a legal text. The Act of 30 March 2026 amends Justice legislation and holds no provision on the Social Penal Code. Not settled by these legal texts (the parliamentary documents read later are recorded in the next line): whether art. 233 asks for general or special intent, and whether the earlier words 'wetens en willens' meant the same in practice (case law not read). Art. 2 of the Penal Code (source criminal-code-book-1-introduction-act-2024-02-29) is recorded for the change of penalty regime on 1 September 2026; how it applies to an offence that continues across that date, and whether art. 2 reaches administrative fines, is not said in the text read. The Act of 19 December 2025 (source social-penal-code-aggravation-act-2025-12-19) was also read: it raised the surcharge from seventy to ninety decimes from 1 February 2026, so three surcharge periods exist, not two; the earlier statement of a single factor 10 before 1 September 2026 was too broad and is corrected.","9 December 2026, later saved texts: the parliamentary documents of the bill behind the Act of 16 March 2026 are archived (sources chamber-doc-56-1373-001-social-penal-code-bill, -002 report, -003 text adopted in committee, -004 text adopted in plenary on 12 March 2026; parliamentary documents, not law) and were read. On intent, the memorandum's commentary on art. 56 (amending art. 233) and the Council of State's general remark 14 are now recorded in the condition on 'opzettelijk': the drafters meant general intent and a change of wording only. This is the legislature's stated intention, not a court's reading; case law on 'wetens en willens' was still not read. The memorandum states the surcharge factors 8 and 1.25, which were recorded before as arithmetic only, and reproduces the Council of State's remark on the application of Book I in time; both are added to existing claims. The memorandum still names 8 April 2026 as the day the new Penal Code enters into force; the Act of 30 March 2026 moved that day to 1 September 2026, so the memorandum's date is outdated and the legal date stands. Its Dutch text speaks of replacing 'zeventig opdecimes' where the Act as adopted replaces 'negentig decimes'; the Act is the legal text. The documents are printed in two columns and the extraction interleaves Dutch and French, so quotes are short fragments of single lines. Still not said in the texts read: how an offence continuing across 1 September 2026 is treated, and whether art. 2 of the Penal Code reaches administrative fines.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from criminal-code-book-1-introduction-act-2024-02-29, social-criminal-law-amendment-act-2026-03-16 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the exception of art. 233 § 3 and the rules of arts. 110/1 and 115/1 on intentional level 4 offences were added."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e10","e14","e26","e56"],"note":"Start of the present wording ('opzettelijk') of art. 233 § 1 of the Social Penal Code: art. 56 of the Act of 16 March 2026, which its art. 64 starts on the day the new Criminal Code starts, 1 September 2026. The stated amounts also follow from that Act. An earlier wording ('wetens en willens') applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-851e9ada-270b-439c-be92-ee9afbffd5ba

- inputSha256: `00c826e68fc3c2531c50383d7eba8b2706bfbb1e64fa7b27d5db0d12e2b58648`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-849d25b0853d5228ebf286ab (context), social-penal-code-2010/p-2898e3d7faa38ec84176ed98 (cited), social-penal-code-2010/p-0e276246fe7c45c8c4a29448 (cited), social-penal-code-2010/p-c8dc74f40e8243c3b57e74a7 (context), social-penal-code-2010/p-4c3bdc6889985bcf36129f53 (cited), social-penal-code-2010/p-7ce9a3031f0ce58a2010394a (context), social-penal-code-2010/p-aec54f8ae180164c752c5cfe (context), social-penal-code-2010/p-ff956e1f5040ea3564f20762 (context), social-penal-code-2010/p-a82d57cfa4ba78d7371d4f6a (cited), social-penal-code-2010/p-6542167a0c20fcb63ebddfd8 (context), social-criminal-law-amendment-act-2026-03-16/p-7718f8c9c18de88e0b38507e (context), social-criminal-law-amendment-act-2026-03-16/p-7dc71b1cc1831547e73bfbe0 (cited), social-criminal-law-amendment-act-2026-03-16/p-44befc4c0baa93133152845c (context), social-criminal-law-amendment-act-2026-03-16/p-b6b3771e06703926feb5c48b (context), social-criminal-law-amendment-act-2026-03-16/p-439bc5a4d1330db3b847801d (cited), social-criminal-law-amendment-act-2026-03-16/p-4411f702b33e46aecdc7e7e4 (context), subcontracting-act-2024-05-15/p-c879b15785bfd6e695a37a1d (context), subcontracting-act-2024-05-15/p-d65a1f4731be8238e6669c1e (cited), subcontracting-act-2024-05-15/p-ea19893cef3279d9efdff27b (context), social-criminal-law-amendment-act-2026-03-16/p-77d9dbf6581a389801c339c1 (context), social-criminal-law-amendment-act-2026-03-16/p-5ed616d21d3cf9c0e780426d (cited), social-criminal-law-amendment-act-2026-03-16/p-f4811a4c5cfef356930d93b3 (context), criminal-surcharges-act-1952-03-05/p-89eb1a6ac3e921f13e3a70a0 (context), criminal-surcharges-act-1952-03-05/p-ffcd467d4bd7204ab2e43494 (cited), criminal-surcharges-act-1952-03-05/p-6d0586e79d3bb6823797130b (context), social-criminal-law-amendment-act-2026-03-16/p-5914a66e502a7134388b09ac (context), social-criminal-law-amendment-act-2026-03-16/p-c5d5cfd0758a573963a998bf (cited), social-criminal-law-amendment-act-2026-03-16/p-2af3c7ea6c46fcd72dd5ed20 (context), social-penal-code-2010/p-18e6e5f2c74ca7c2aeed4e4a (context), social-penal-code-2010/p-739c3b86722262f5c7dc1e2f (cited), social-penal-code-2010/p-1fa7b17269a71bb96f79837b (context), criminal-code-book-1-introduction-act-2024-02-29/p-718f24a32bc3e2508c2ff4bd (context), criminal-code-book-1-introduction-act-2024-02-29/p-e009e042cd21ea934f66fddb (cited), criminal-code-book-1-introduction-act-2024-02-29/p-81309e8beab4b58f7ec212df (context), criminal-code-book-1-introduction-act-2024-02-29/p-99df833b74d2e002d6d4276e (context), criminal-code-book-1-introduction-act-2024-02-29/p-9a6e1377e8647755f16c613a (cited), criminal-code-book-1-introduction-act-2024-02-29/p-2c025f9cf55afa75c207eb8e (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context), criminal-code-harmonisation-act-ii-2026-03-30/p-d393b8e0105220cbd08e9584 (context), criminal-code-harmonisation-act-ii-2026-03-30/p-fec251b6d4ba6ab18f130cd2 (cited), criminal-code-harmonisation-act-ii-2026-03-30/p-45d3115ff5c697601d5570b1 (context), criminal-code-book-1-introduction-act-2024-02-29/p-aacf61062e4819fb2ca9069c (context), criminal-code-book-1-introduction-act-2024-02-29/p-dfc34090c97f54c48e6d52ac (cited), criminal-code-book-1-introduction-act-2024-02-29/p-2c9922a455045150e2f31e77 (context), social-penal-code-aggravation-act-2025-12-19/p-9d842bef04e5e17bfe606056 (context), social-penal-code-aggravation-act-2025-12-19/p-bb94911432f8080c435524d0 (cited), social-penal-code-aggravation-act-2025-12-19/p-44dbff1e5c209965abbb82c7 (context), social-penal-code-aggravation-act-2025-12-19/p-9cbd76465c29c156a7cc8ea1 (context), social-penal-code-aggravation-act-2025-12-19/p-896b7e4c44bf199b92deda4b (cited), social-penal-code-aggravation-act-2025-12-19/p-8b974c2a2c46cc29a7b78252 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-dc91535363a859ccc5657335 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-12fe0c0cad775cd933962218 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-cf1ed301404a73ca32a7f939 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-8b2b9918da3c6d18f783084c (context), chamber-doc-56-1373-001-social-penal-code-bill/p-cea0d2f18e3456d586e6a3f6 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-d408216015168477b40adbda (context), chamber-doc-56-1373-001-social-penal-code-bill/p-236dd8ad99820ff0e4142145 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-4bb460c053f8b886c60e501a (context), chamber-doc-56-1373-001-social-penal-code-bill/p-4e777d6e08874120257c81d8 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-49bb14ca968181cc21ae7d51 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-63c2af98375ccb0579620aed (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-8d4b7826c8e5a96d23688418 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-b989d40f4018b0580352cce5 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-137607982e6acc6e6ac2bd77 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-9fd076c2139ca964584af954 (context), social-penal-code-2010/p-3f91a00b79a77682a359f6b3 (context), social-penal-code-2010/p-e883483edb6eb643587bd161 (cited), social-penal-code-2010/p-ccdc2aa03a0518de161c4b2a (context), social-penal-code-2010/p-d5a23f2f5a12f32e12046dec (context), social-penal-code-2010/p-90ffbba0fe38bf8907e94c54 (cited), social-penal-code-2010/p-ea0f0eb783e909530305d0ec (context)

```json
{"schemaVersion":"1.2.0","id":"lk-851e9ada-270b-439c-be92-ee9afbffd5ba","kind":"prohibition","title":"Social Penal Code art. 234 § 1: intentionally false, incomplete or withheld declarations to pay no or lower social contributions are a level 4 offence; fine multiplied per worker for employers","jurisdiction":"BE","evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-2898e3d7faa38ec84176ed98","quote":"§ 1. Met een sanctie van niveau 4 wordt bestraft eenieder die [1 opzettelijk]1 :"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-2898e3d7faa38ec84176ed98","quote":"1° een onjuiste of onvolledige verklaring heeft afgelegd om geen of minder bijdragen te betalen of te doen"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-2898e3d7faa38ec84176ed98","quote":"2° heeft nagelaten of geweigerd om een verplichte verklaring af te leggen of de inlichtingen te verstrekken die"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-2898e3d7faa38ec84176ed98","quote":"3° geen of minder bijdragen heeft betaald dan die welke hij verschuldigd is ingevolge een verklaring bedoeld in"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-2898e3d7faa38ec84176ed98","quote":"lasthebber, wordt de geldboete vermenigvuldigd met het aantal betrokken werknemers."},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-4c3bdc6889985bcf36129f53","quote":"een bijdrage die verschuldigd of betaald is op grond van de wetten en besluiten"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-0e276246fe7c45c8c4a29448","quote":"(1)<W 2026-03-16/16, art. 57, 073; Inwerkingtreding : 01-09-2026>"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"5° een strafrechtelijke geldboete van 4800 tot 56.000 euro;"},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"7° een administratieve geldboete van 2400 tot 28.000 euro."},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"1° een gevangenisstraf van zes maanden tot drie jaar;"},{"id":"e11","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-7dc71b1cc1831547e73bfbe0","quote":"In artikel 234 van hetzelfde Wetboek, worden de volgende wijzigingen aangebracht:\n1° in de inleidende zin van paragraaf 1 worden de woorden \"wetens en willens\" vervangen door het woord \"opzettelijk\";"},{"id":"e12","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-439bc5a4d1330db3b847801d","quote":"treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt."},{"id":"e13","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"hetzij uit een administratieve geldboete van 300 tot 3.500 euro."},{"id":"e14","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 7.000 euro"},{"id":"e15","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-5ed616d21d3cf9c0e780426d","quote":"Artikel 101 van hetzelfde Wetboek, vervangen door de wet van 15 mei 2024, wordt vervangen als volgt:"},{"id":"e16","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"wordt met [3 2,5 opdecimes]3 verhoogd"},{"id":"e17","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-c5d5cfd0758a573963a998bf","quote":"in het eerste lid, worden de woorden \"negentig decimes\" vervangen door de woorden \"2,5 opdecimes\""},{"id":"e18","sourceId":"social-penal-code-2010","passageId":"p-739c3b86722262f5c7dc1e2f","quote":"zijn eveneens van toepassing op de administratieve geldboeten bedoeld bij dit"},{"id":"e19","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"1° opzet, voor de opzettelijke misdrijven;"},{"id":"e20","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"Het algemeen opzet bestaat uit het voornemen om met kennis van zaken het door de wet strafbaar gestelde gedrag aan te nemen."},{"id":"e21","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"Er is sprake van het met kennis van zaken aannemen van het gedrag indien een persoon zich er bewust van is dat een omstandigheid bestaat of kan bestaan in de normale gang van zaken"},{"id":"e22","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"Het bijzonder opzet bestaat, naast de vereisten gesteld aan het algemeen opzet, uit het voornemen om het door de wet bepaalde resultaat te bereiken of uit een door de wet bepaalde bijzondere geestesgesteldheid bij de dader."},{"id":"e23","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-9a6e1377e8647755f16c613a","quote":"worden de bepalingen van dit boek toegepast op de misdrijven die bij boek II alsook bij die bijzondere wetten en verordeningen strafbaar zijn gesteld."},{"id":"e24","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e25","sourceId":"criminal-code-harmonisation-act-ii-2026-03-30","passageId":"p-fec251b6d4ba6ab18f130cd2","quote":"vervangen door de woorden \"op 1 september 2026\"."},{"id":"e26","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-dfc34090c97f54c48e6d52ac","quote":"Evenmin kan een zwaardere hoofd- of bijkomende straf worden opgelegd dan die waarin ten tijde van het plegen van het misdrijf bij wet was voorzien."},{"id":"e27","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-dfc34090c97f54c48e6d52ac","quote":"In geval van wijziging van de strafwet na het plegen van het misdrijf gelden de voor de dader meest gunstige bepalingen."},{"id":"e28","sourceId":"social-penal-code-aggravation-act-2025-12-19","passageId":"p-bb94911432f8080c435524d0","quote":"wordt het woord \"zeventig\" telkens vervangen door het woord \"negentig\"."},{"id":"e29","sourceId":"social-penal-code-aggravation-act-2025-12-19","passageId":"p-896b7e4c44bf199b92deda4b","quote":"Inwerkingtreding : 1 februari 2026"},{"id":"e30","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-12fe0c0cad775cd933962218","quote":"geldboeten worden met 8 vermenigvuldigd) en de wet"},{"id":"e31","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-12fe0c0cad775cd933962218","quote":"ficiënt van 2,5, waardoor de bedragen met 1,25 worden"},{"id":"e32","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-cea0d2f18e3456d586e6a3f6","quote":"feiten die dateren van voor deze inwerkingtreding indien"},{"id":"e33","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-cea0d2f18e3456d586e6a3f6","quote":"het nieuwe systeem in concreto tot een mildere straf leidt."},{"id":"e34","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-236dd8ad99820ff0e4142145","quote":"moet het algemeen opzet worden"},{"id":"e35","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-236dd8ad99820ff0e4142145","quote":"terminologie (wetens en willens) te vervangen door het"},{"id":"e36","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-49bb14ca968181cc21ae7d51","quote":"Dit artikel wijzigt artikel 234 van het Sociaal Straf-"},{"id":"e37","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-63c2af98375ccb0579620aed","quote":"artikel 31 van het wetsontwerp werd ontwikkeld, kan"},{"id":"e38","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-137607982e6acc6e6ac2bd77","quote":"duiden dat voor die misdrijven een algemeen opzet volstaat"},{"id":"e39","sourceId":"social-penal-code-2010","passageId":"p-e883483edb6eb643587bd161","quote":"Wanneer de inbreuk bestraft wordt met een sanctie van niveau 4, maakt de omstandigheid dat hij [3\nopzettelijk]3 gepleegd werd, een verzwarende factor uit die de rechter in overweging moet nemen bij de keuze\nvan de sanctie onder de sancties van niveau 4 en bij de keuze van de bijzondere strafsancties."},{"id":"e40","sourceId":"social-penal-code-2010","passageId":"p-e883483edb6eb643587bd161","quote":"Als een strafrechtelijke geldboete opgelegd wordt, mag het bedrag ervan niet lager zijn dan de helft van het\nmaximumbedrag van de strafrechtelijke geldboete voorzien in de sanctie van niveau 4 in artikel 101 van dit\nWetboek."},{"id":"e41","sourceId":"social-penal-code-2010","passageId":"p-e883483edb6eb643587bd161","quote":"(1)<Ingevoegd bij W 2024-05-15/19, art. 52, 068; Inwerkingtreding : 01-07-2024>"},{"id":"e42","sourceId":"social-penal-code-2010","passageId":"p-e883483edb6eb643587bd161","quote":"(2)<W 2025-12-19/18, art. 3, 071; Inwerkingtreding : 01-02-2026>"},{"id":"e43","sourceId":"social-penal-code-2010","passageId":"p-90ffbba0fe38bf8907e94c54","quote":"Wanneer de inbreuk bestraft wordt met een sanctie van niveau 4, maakt de omstandigheid dat hij [3\nopzettelijk]3 gepleegd werd, een verzwarende factor uit die de bevoegde administratie in overweging moet\nnemen bij de keuze van het bedrag van de administratieve geldboete van de sanctie van niveau 4."},{"id":"e44","sourceId":"social-penal-code-2010","passageId":"p-90ffbba0fe38bf8907e94c54","quote":"Het bedrag van de opgelegde administratieve geldboete mag niet lager zijn dan de helft van het\nmaximumbedrag van de administratieve geldboete voorzien in de sanctie van niveau 4 in artikel 101 van dit\nWetboek."},{"id":"e45","sourceId":"social-penal-code-2010","passageId":"p-90ffbba0fe38bf8907e94c54","quote":"(1)<Ingevoegd bij W 2024-05-15/19, art. 56, 068; Inwerkingtreding : 01-07-2024>"},{"id":"e46","sourceId":"social-penal-code-2010","passageId":"p-90ffbba0fe38bf8907e94c54","quote":"(2)<W 2025-12-19/18, art. 4, 071; Inwerkingtreding : 01-02-2026>"},{"id":"e47","sourceId":"social-penal-code-2010","passageId":"p-e883483edb6eb643587bd161","quote":"De voorgaande leden zijn niet van toepassing op inbreuken waarbij het feit dat deze wetens en willens gepleegd\nwerden reeds als verzwarend bestanddeel in aanmerking werd genomen om het toepasselijke sanctieniveau te\nverhogen van een lager sanctieniveau naar de sanctie van niveau 4."},{"id":"e48","sourceId":"social-penal-code-2010","passageId":"p-90ffbba0fe38bf8907e94c54","quote":"De voorgaande leden zijn niet van toepassing op inbreuken waarbij het feit dat deze wetens en willens gepleegd\nwerden reeds als verzwarend bestanddeel in aanmerking werd genomen om het toepasselijke sanctieniveau te\nverhogen van een lager sanctieniveau naar de sanctie van niveau 4."}],"actor":{"text":"Anyone, in particular an employer, its appointee or agent, who must declare or pay social security contributions.","evidenceIds":["e1","e5"]},"action":{"text":"Commits a level 4 offence by intentionally making a false or incomplete declaration, or omitting or refusing a mandatory declaration or information, in order to pay (or have paid) no or lower contributions than he or another person owes, or by paying no or lower contributions than due as a result of such a declaration or omission or of an act referred to in arts. 232 and 235.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"'Contribution' (art. 230, 2°) means a contribution due or paid under laws on matters within the competence of the labour courts.","evidenceIds":["e6"]},{"text":"Meaning of 'opzettelijk' from 1 September 2026: art. 7 of the Penal Code (Book I, Act of 29 February 2024) lets the law require intent ('opzet') for intentional offences. General intent is the purpose of adopting, with knowledge of the facts, the conduct the law makes punishable; a person acts with knowledge when aware that a circumstance exists or can exist in the ordinary course of things. Special intent adds the purpose of reaching the result the law names, or a particular state of mind the law names. Art. 77 applies Book I to offences in special laws and regulations unless they provide otherwise. These legal texts do not classify art. 234. The explanatory memorandum of the bill behind the Act of 16 March 2026 (Chamber document 56 1373/001; a parliamentary document, not law) does: for art. 57, which amends art. 234, it refers to its commentary on the moral element under art. 31, which says that under the scheme of the new Penal Code the general intent must be named in the description of the offence, by replacing the present wording 'wetens en willens' with 'opzettelijk'. The Council of State's advice printed with the bill says the new Penal Code uses 'opzettelijk' to show that general intent suffices for those offences. On that reading art. 234 asks for general intent and the amendment restates the same mental element in new words. Whether purpose wording in the article itself (such as acting in order to obtain or keep an advantage) amounts to a special intent is a question for the courts and is not decided here.","evidenceIds":["e19","e20","e21","e22","e23","e34","e35","e36","e37","e38"]},{"text":"Aggravating factor for level 4 offences (arts. 110/1 and 115/1, since 1 July 2024): that the offence was committed intentionally is an aggravating factor that the court must consider when choosing the level 4 penalty and the special penalties, and the administration when setting the administrative fine. Art. 234 already makes intent an element of the offence; the text does not say how the factor works in that case, so its effect on art. 234 is UNKNOWN.","evidenceIds":["e39","e41","e43","e45","e8","e9","e1"]}],"exceptions":[{"text":"Arts. 110/1 and 115/1 (the aggravating factor and the minimum fines) do not apply to offences where the fact that they were committed knowingly and wilfully was already taken into account as an aggravating element to raise the penalty from a lower level to level 4. Whether an offence under art. 234 falls under this exclusion is not stated and is UNKNOWN.","evidenceIds":["e47","e48"]}],"timing":[{"text":"Until 31 August 2026 the introductory sentence of § 1 of art. 234 read 'wetens en willens' (knowingly and wilfully). Art. 57 of the Act of 16 March 2026 replaced those words by 'opzettelijk' (intentionally), in force on the day the new Penal Code entered into force (art. 64); that day is 1 September 2026 under art. 38 of the Act of 29 February 2024 introducing Book I, as amended by art. 252 of the Act of 30 March 2026. The offence therefore already had a mental element before that date; the amendment changed the word, not whether intent is required. The definition of intent in the new Penal Code is recorded as a condition.","evidenceIds":["e7","e11","e12","e24","e25"]},{"text":"For offences before 1 September 2026 the earlier art. 101 applies (as replaced by art. 45 of the Act of 15 May 2024): level 4 was imprisonment of six months to three years and a criminal fine of EUR 600-7,000, or one of those penalties alone, or an administrative fine of EUR 300-3,500, before surcharge. The Act of 16 March 2026 replaced that article.","evidenceIds":["e13","e14","e15"]},{"text":"Change of penalty regime on 1 September 2026: under art. 2 of the Penal Code (Book I, in force 1 September 2026) no heavier penalty may be imposed than the one provided by law when the offence was committed, and where the penal law changes after the offence the provisions most favourable to the offender apply; art. 77 applies Book I to offences in special laws unless they provide otherwise. For an act wholly before 1 September 2026 the penalty cannot exceed the one then in force; which regime is more favourable in a given case is not decided here, and the text does not say how an offence continuing across that date is treated. The same memorandum (not law) quotes point 9 of the Council of State's advice 78.472/16: the rules of Book I of the new Penal Code apply to acts committed from its entry into force, and to earlier acts if the new arrangement leads in concreto to a milder penalty; the memorandum answers that the bill does not aim to combine old and new rules to obtain the most favourable regime. Neither passage addresses an offence that continues across the date.","evidenceIds":["e26","e27","e23","e32","e33"]}],"quantities":[{"text":"When committed by the employer, its appointee or agent, the fine is multiplied by the number of workers concerned. Level 4 is one of several penalties, among them imprisonment of six months to three years, a criminal fine of EUR 4,800-56,000 or an administrative fine of EUR 2,400-28,000.","evidenceIds":["e5","e8","e9","e10"]},{"text":"Surcharge decimes come on top of the art. 101 amounts, for administrative fines too (art. 102). The Act of 5 March 1952 now increases fines by '2,5 opdecimes'; the Act of 16 March 2026 put those words in place of 'negentig decimes' (ninety decimes). 'Negentig' itself replaced 'zeventig' (seventy) from 1 February 2026 (Act of 19 December 2025, art. 2). Read arithmetically (a decime is one tenth) this is a factor 1.25 on the amounts in force from 1 September 2026, a factor 10 on the earlier amounts from 1 February to 31 August 2026, which gives the same totals, and a factor 8 on the earlier amounts before 1 February 2026; the legal texts state the number of decimes, not the factor. The explanatory memorandum of the bill behind the Act of 16 March 2026 (Chamber document 56 1373/001; a parliamentary document, not law) states two of these factors itself: the new Penal Code multiplies the fines by 8 to set the decimes counter to zero, and the coefficient of 2,5 multiplies the amounts by 1.25 ((0.025 + 0.1) x 10). The factor 10 for ninety decimes remains arithmetic.","evidenceIds":["e16","e17","e18","e28","e29","e30","e31"]},{"text":"Minimum fines since 1 February 2026 (Act of 19 December 2025, arts. 3 and 4), where arts. 110/1 and 115/1 apply: a criminal fine may not be lower than half of the level 4 maximum of art. 101, and an administrative fine not lower than half of its level 4 maximum. On the ranges in force from 1 September 2026 that is EUR 28,000 (half of EUR 56,000) and EUR 14,000 (half of EUR 28,000), before the surcharge.","evidenceIds":["e40","e42","e44","e46","e8","e9","e1"]}],"limitations":["Research package rq-4e59aa7e336914429df59c6fc40b9841 (p-2898e3d7faa38ec84176ed98, p-4c3bdc6889985bcf36129f53, p-0e276246fe7c45c8c4a29448). Context passage: p-a82d57cfa4ba78d7371d4f6a (art. 101).","Consolidated Dutch text of the Social Penal Code (Act of 6 June 2010) from the Belgian Official Gazette (Justel) PDF as archived, page footer dated 10-09-2026; later amendments and case law were not verified. Legislation.","Sanction amounts come from art. 101 as replaced with effect from 1 September 2026 (context passages p-ff956e1f5040ea3564f20762 and p-a82d57cfa4ba78d7371d4f6a). They exclude the surcharge decimes (opdeciemen) that art. 102 also applies to administrative fines (see the quantity claim on the surcharge); art. 103 caps a fine multiplied by the number of workers at 100 times the maximum fine (context passages p-739c3b86722262f5c7dc1e2f, p-1fa7b17269a71bb96f79837b). Whether a criminal or administrative route is taken is decided by the prosecutor and administration, not modelled here.","For Flie, payroll exports and DmfA-relevant hours come from the payroll provider; Flie's records should not be presented as declarations.","9 December 2026 follow-up: the wording before 1 September 2026 is settled from the archived Act of 16 March 2026 (art. 57): 'wetens en willens' was replaced by 'opzettelijk', so intent was already an element. The earlier art. 101 (Act of 15 May 2024, art. 45, source subcontracting-act-2024-05-15) and the surcharge rule (Act of 5 March 1952, art. 1, source criminal-surcharges-act-1952-03-05, as amended by art. 2 of the Act of 16 March 2026, source social-criminal-law-amendment-act-2026-03-16) are archived and are now cited.","9 December 2026, archived texts: Book I of the Penal Code (source criminal-code-book-1-introduction-act-2024-02-29, arts. 2, 7, 38 and 77) and the Act of 30 March 2026 (source criminal-code-harmonisation-act-ii-2026-03-30, art. 252) were read. 'Opzettelijk' now has a statutory definition (art. 7 § 2: general or special intent) and the date of 1 September 2026 rests on a legal text. The Act of 30 March 2026 amends Justice legislation and holds no provision on the Social Penal Code. Not settled by these legal texts (the parliamentary documents read later are recorded in the next line): whether art. 234 asks for general or special intent, and whether the earlier words 'wetens en willens' meant the same in practice (case law not read). Art. 2 of the Penal Code (source criminal-code-book-1-introduction-act-2024-02-29) is recorded for the change of penalty regime on 1 September 2026; how it applies to an offence that continues across that date, and whether art. 2 reaches administrative fines, is not said in the text read. The Act of 19 December 2025 (source social-penal-code-aggravation-act-2025-12-19) was also read: it raised the surcharge from seventy to ninety decimes from 1 February 2026, so three surcharge periods exist, not two; the earlier statement of a single factor 10 before 1 September 2026 was too broad and is corrected.","9 December 2026, later saved texts: the parliamentary documents of the bill behind the Act of 16 March 2026 are archived (sources chamber-doc-56-1373-001-social-penal-code-bill, -002 report, -003 text adopted in committee, -004 text adopted in plenary on 12 March 2026; parliamentary documents, not law) and were read. On intent, the memorandum's commentary on art. 57 (amending art. 234) and the Council of State's general remark 14 are now recorded in the condition on 'opzettelijk': the drafters meant general intent and a change of wording only. This is the legislature's stated intention, not a court's reading; case law on 'wetens en willens' was still not read. The memorandum states the surcharge factors 8 and 1.25, which were recorded before as arithmetic only, and reproduces the Council of State's remark on the application of Book I in time; both are added to existing claims. The memorandum still names 8 April 2026 as the day the new Penal Code enters into force; the Act of 30 March 2026 moved that day to 1 September 2026, so the memorandum's date is outdated and the legal date stands. Its Dutch text speaks of replacing 'zeventig opdecimes' where the Act as adopted replaces 'negentig decimes'; the Act is the legal text. The documents are printed in two columns and the extraction interleaves Dutch and French, so quotes are short fragments of single lines. Still not said in the texts read: how an offence continuing across 1 September 2026 is treated, and whether art. 2 of the Penal Code reaches administrative fines.","Related records: lk-b34a8f94-b021-48b9-94d3-96c0f2f93230, lk-3e76496f-de19-4f4b-acdc-c935174bee28 and lk-9635572e-12a1-4bf8-bc25-4dc94c96966e concern the aggravating factor and the minimum fines of arts. 110/1 and 115/1.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from criminal-code-book-1-introduction-act-2024-02-29, social-criminal-law-amendment-act-2026-03-16 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the rules of arts. 110/1 and 115/1 on intentional level 4 offences were added."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e7","e12","e24"],"note":"Start of the present wording ('opzettelijk') of art. 234 of the Social Penal Code: art. 57 of the Act of 16 March 2026, which its art. 64 starts on the day the new Criminal Code starts, 1 September 2026. The stated amounts also follow from that Act. An earlier wording ('wetens en willens') applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50

- inputSha256: `4433e5f0565e3760c53b61d5626735b7fa2391ba8fdeab97b48486c71a72657e`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-2898e3d7faa38ec84176ed98 (context), social-penal-code-2010/p-0e276246fe7c45c8c4a29448 (cited), social-penal-code-2010/p-aec54f8ae180164c752c5cfe (context), social-penal-code-2010/p-2c9274340d5d4490480358f1 (context), social-penal-code-2010/p-ff956e1f5040ea3564f20762 (cited), social-penal-code-2010/p-a82d57cfa4ba78d7371d4f6a (cited), social-penal-code-2010/p-6542167a0c20fcb63ebddfd8 (context), social-criminal-law-amendment-act-2026-03-16/p-7718f8c9c18de88e0b38507e (context), social-criminal-law-amendment-act-2026-03-16/p-7dc71b1cc1831547e73bfbe0 (cited), social-criminal-law-amendment-act-2026-03-16/p-44befc4c0baa93133152845c (context), social-criminal-law-amendment-act-2026-03-16/p-b6b3771e06703926feb5c48b (context), social-criminal-law-amendment-act-2026-03-16/p-439bc5a4d1330db3b847801d (cited), social-criminal-law-amendment-act-2026-03-16/p-4411f702b33e46aecdc7e7e4 (context), subcontracting-act-2024-05-15/p-c879b15785bfd6e695a37a1d (context), subcontracting-act-2024-05-15/p-d65a1f4731be8238e6669c1e (cited), subcontracting-act-2024-05-15/p-ea19893cef3279d9efdff27b (context), social-criminal-law-amendment-act-2026-03-16/p-77d9dbf6581a389801c339c1 (context), social-criminal-law-amendment-act-2026-03-16/p-5ed616d21d3cf9c0e780426d (cited), social-criminal-law-amendment-act-2026-03-16/p-f4811a4c5cfef356930d93b3 (context), criminal-surcharges-act-1952-03-05/p-89eb1a6ac3e921f13e3a70a0 (context), criminal-surcharges-act-1952-03-05/p-ffcd467d4bd7204ab2e43494 (cited), criminal-surcharges-act-1952-03-05/p-6d0586e79d3bb6823797130b (context), social-criminal-law-amendment-act-2026-03-16/p-5914a66e502a7134388b09ac (context), social-criminal-law-amendment-act-2026-03-16/p-c5d5cfd0758a573963a998bf (cited), social-criminal-law-amendment-act-2026-03-16/p-2af3c7ea6c46fcd72dd5ed20 (context), social-penal-code-2010/p-18e6e5f2c74ca7c2aeed4e4a (context), social-penal-code-2010/p-739c3b86722262f5c7dc1e2f (cited), social-penal-code-2010/p-1fa7b17269a71bb96f79837b (context), criminal-code-book-1-introduction-act-2024-02-29/p-718f24a32bc3e2508c2ff4bd (context), criminal-code-book-1-introduction-act-2024-02-29/p-e009e042cd21ea934f66fddb (cited), criminal-code-book-1-introduction-act-2024-02-29/p-81309e8beab4b58f7ec212df (context), criminal-code-book-1-introduction-act-2024-02-29/p-99df833b74d2e002d6d4276e (context), criminal-code-book-1-introduction-act-2024-02-29/p-9a6e1377e8647755f16c613a (cited), criminal-code-book-1-introduction-act-2024-02-29/p-2c025f9cf55afa75c207eb8e (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context), criminal-code-harmonisation-act-ii-2026-03-30/p-d393b8e0105220cbd08e9584 (context), criminal-code-harmonisation-act-ii-2026-03-30/p-fec251b6d4ba6ab18f130cd2 (cited), criminal-code-harmonisation-act-ii-2026-03-30/p-45d3115ff5c697601d5570b1 (context), criminal-code-book-1-introduction-act-2024-02-29/p-aacf61062e4819fb2ca9069c (context), criminal-code-book-1-introduction-act-2024-02-29/p-dfc34090c97f54c48e6d52ac (cited), criminal-code-book-1-introduction-act-2024-02-29/p-2c9922a455045150e2f31e77 (context), social-penal-code-aggravation-act-2025-12-19/p-9d842bef04e5e17bfe606056 (context), social-penal-code-aggravation-act-2025-12-19/p-bb94911432f8080c435524d0 (cited), social-penal-code-aggravation-act-2025-12-19/p-44dbff1e5c209965abbb82c7 (context), social-penal-code-aggravation-act-2025-12-19/p-9cbd76465c29c156a7cc8ea1 (context), social-penal-code-aggravation-act-2025-12-19/p-896b7e4c44bf199b92deda4b (cited), social-penal-code-aggravation-act-2025-12-19/p-8b974c2a2c46cc29a7b78252 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-dc91535363a859ccc5657335 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-12fe0c0cad775cd933962218 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-cf1ed301404a73ca32a7f939 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-8b2b9918da3c6d18f783084c (context), chamber-doc-56-1373-001-social-penal-code-bill/p-cea0d2f18e3456d586e6a3f6 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-d408216015168477b40adbda (context), chamber-doc-56-1373-001-social-penal-code-bill/p-236dd8ad99820ff0e4142145 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-4bb460c053f8b886c60e501a (context), chamber-doc-56-1373-001-social-penal-code-bill/p-4e777d6e08874120257c81d8 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-49bb14ca968181cc21ae7d51 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-63c2af98375ccb0579620aed (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-8d4b7826c8e5a96d23688418 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-b989d40f4018b0580352cce5 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-137607982e6acc6e6ac2bd77 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-9fd076c2139ca964584af954 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50","kind":"prohibition","title":"Social Penal Code art. 234 § 2: intentionally failing to declare loss of a contribution exemption or reduction is a level 3 offence","jurisdiction":"BE","evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-0e276246fe7c45c8c4a29448","quote":"§ 2. Met een sanctie van niveau 3 wordt bestraft eenieder die [1 opzettelijk]1 heeft nagelaten te verklaren dat hij"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-0e276246fe7c45c8c4a29448","quote":"niet langer recht heeft op een bijdragevrijstelling of -vermindering, zelfs indien dit slechts gedeeltelijk is, om geen"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-0e276246fe7c45c8c4a29448","quote":"(1)<W 2026-03-16/16, art. 57, 073; Inwerkingtreding : 01-09-2026>"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-ff956e1f5040ea3564f20762","quote":"1° een strafrechtelijke geldboete van 1600 tot 16.000 euro;"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"5° een administratieve geldboete van 800 tot 8000 euro."},{"id":"e6","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-7dc71b1cc1831547e73bfbe0","quote":"In artikel 234 van hetzelfde Wetboek, worden de volgende wijzigingen aangebracht:\n1° in de inleidende zin van paragraaf 1 worden de woorden \"wetens en willens\" vervangen door het woord \"opzettelijk\";"},{"id":"e7","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-7dc71b1cc1831547e73bfbe0","quote":"in paragraaf 2 worden de woorden \"wetens en willens\" vervangen door het woord \"opzettelijk\"."},{"id":"e8","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-439bc5a4d1330db3b847801d","quote":"treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt."},{"id":"e9","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"De sanctie van niveau 3 bestaat uit hetzij een strafrechtelijke geldboete van 200 tot 2.000 euro, hetzij een administratieve geldboete van 100 tot 1.000 euro."},{"id":"e10","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-5ed616d21d3cf9c0e780426d","quote":"Artikel 101 van hetzelfde Wetboek, vervangen door de wet van 15 mei 2024, wordt vervangen als volgt:"},{"id":"e11","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"wordt met [3 2,5 opdecimes]3 verhoogd"},{"id":"e12","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-c5d5cfd0758a573963a998bf","quote":"in het eerste lid, worden de woorden \"negentig decimes\" vervangen door de woorden \"2,5 opdecimes\""},{"id":"e13","sourceId":"social-penal-code-2010","passageId":"p-739c3b86722262f5c7dc1e2f","quote":"zijn eveneens van toepassing op de administratieve geldboeten bedoeld bij dit"},{"id":"e14","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"1° opzet, voor de opzettelijke misdrijven;"},{"id":"e15","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"Het algemeen opzet bestaat uit het voornemen om met kennis van zaken het door de wet strafbaar gestelde gedrag aan te nemen."},{"id":"e16","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"Er is sprake van het met kennis van zaken aannemen van het gedrag indien een persoon zich er bewust van is dat een omstandigheid bestaat of kan bestaan in de normale gang van zaken"},{"id":"e17","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"Het bijzonder opzet bestaat, naast de vereisten gesteld aan het algemeen opzet, uit het voornemen om het door de wet bepaalde resultaat te bereiken of uit een door de wet bepaalde bijzondere geestesgesteldheid bij de dader."},{"id":"e18","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-9a6e1377e8647755f16c613a","quote":"worden de bepalingen van dit boek toegepast op de misdrijven die bij boek II alsook bij die bijzondere wetten en verordeningen strafbaar zijn gesteld."},{"id":"e19","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e20","sourceId":"criminal-code-harmonisation-act-ii-2026-03-30","passageId":"p-fec251b6d4ba6ab18f130cd2","quote":"vervangen door de woorden \"op 1 september 2026\"."},{"id":"e21","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-dfc34090c97f54c48e6d52ac","quote":"Evenmin kan een zwaardere hoofd- of bijkomende straf worden opgelegd dan die waarin ten tijde van het plegen van het misdrijf bij wet was voorzien."},{"id":"e22","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-dfc34090c97f54c48e6d52ac","quote":"In geval van wijziging van de strafwet na het plegen van het misdrijf gelden de voor de dader meest gunstige bepalingen."},{"id":"e23","sourceId":"social-penal-code-aggravation-act-2025-12-19","passageId":"p-bb94911432f8080c435524d0","quote":"wordt het woord \"zeventig\" telkens vervangen door het woord \"negentig\"."},{"id":"e24","sourceId":"social-penal-code-aggravation-act-2025-12-19","passageId":"p-896b7e4c44bf199b92deda4b","quote":"Inwerkingtreding : 1 februari 2026"},{"id":"e25","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-12fe0c0cad775cd933962218","quote":"geldboeten worden met 8 vermenigvuldigd) en de wet"},{"id":"e26","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-12fe0c0cad775cd933962218","quote":"ficiënt van 2,5, waardoor de bedragen met 1,25 worden"},{"id":"e27","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-cea0d2f18e3456d586e6a3f6","quote":"feiten die dateren van voor deze inwerkingtreding indien"},{"id":"e28","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-cea0d2f18e3456d586e6a3f6","quote":"het nieuwe systeem in concreto tot een mildere straf leidt."},{"id":"e29","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-236dd8ad99820ff0e4142145","quote":"moet het algemeen opzet worden"},{"id":"e30","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-236dd8ad99820ff0e4142145","quote":"terminologie (wetens en willens) te vervangen door het"},{"id":"e31","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-49bb14ca968181cc21ae7d51","quote":"Dit artikel wijzigt artikel 234 van het Sociaal Straf-"},{"id":"e32","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-63c2af98375ccb0579620aed","quote":"artikel 31 van het wetsontwerp werd ontwikkeld, kan"},{"id":"e33","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-137607982e6acc6e6ac2bd77","quote":"duiden dat voor die misdrijven een algemeen opzet volstaat"}],"actor":{"text":"Anyone benefiting from a social security contribution exemption or reduction, typically an employer.","evidenceIds":["e1","e2"]},"action":{"text":"Commits a level 3 offence by intentionally failing to declare that he is no longer, even partly, entitled to a contribution exemption or reduction, in order to pay no or lower contributions than due.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Meaning of 'opzettelijk' from 1 September 2026: art. 7 of the Penal Code (Book I, Act of 29 February 2024) lets the law require intent ('opzet') for intentional offences. General intent is the purpose of adopting, with knowledge of the facts, the conduct the law makes punishable; a person acts with knowledge when aware that a circumstance exists or can exist in the ordinary course of things. Special intent adds the purpose of reaching the result the law names, or a particular state of mind the law names. Art. 77 applies Book I to offences in special laws and regulations unless they provide otherwise. These legal texts do not classify art. 234. The explanatory memorandum of the bill behind the Act of 16 March 2026 (Chamber document 56 1373/001; a parliamentary document, not law) does: for art. 57, which amends art. 234, it refers to its commentary on the moral element under art. 31, which says that under the scheme of the new Penal Code the general intent must be named in the description of the offence, by replacing the present wording 'wetens en willens' with 'opzettelijk'. The Council of State's advice printed with the bill says the new Penal Code uses 'opzettelijk' to show that general intent suffices for those offences. On that reading art. 234 asks for general intent and the amendment restates the same mental element in new words. Whether purpose wording in the article itself (such as acting in order to obtain or keep an advantage) amounts to a special intent is a question for the courts and is not decided here.","evidenceIds":["e14","e15","e16","e17","e18","e29","e30","e31","e32","e33"]}],"timing":[{"text":"Until 31 August 2026 the § 2 of art. 234 read 'wetens en willens' (knowingly and wilfully). Art. 57 of the Act of 16 March 2026 replaced those words by 'opzettelijk' (intentionally), in force on the day the new Penal Code entered into force (art. 64); that day is 1 September 2026 under art. 38 of the Act of 29 February 2024 introducing Book I, as amended by art. 252 of the Act of 30 March 2026. The offence therefore already had a mental element before that date; the amendment changed the word, not whether intent is required. The definition of intent in the new Penal Code is recorded as a condition.","evidenceIds":["e3","e6","e7","e8","e19","e20"]},{"text":"For offences before 1 September 2026 the earlier art. 101 applies (as replaced by art. 45 of the Act of 15 May 2024): level 3 was criminal EUR 200-2,000 or administrative EUR 100-1,000, before surcharge. The Act of 16 March 2026 replaced that article.","evidenceIds":["e9","e10"]},{"text":"Change of penalty regime on 1 September 2026: under art. 2 of the Penal Code (Book I, in force 1 September 2026) no heavier penalty may be imposed than the one provided by law when the offence was committed, and where the penal law changes after the offence the provisions most favourable to the offender apply; art. 77 applies Book I to offences in special laws unless they provide otherwise. For an act wholly before 1 September 2026 the penalty cannot exceed the one then in force; which regime is more favourable in a given case is not decided here, and the text does not say how an offence continuing across that date is treated. The same memorandum (not law) quotes point 9 of the Council of State's advice 78.472/16: the rules of Book I of the new Penal Code apply to acts committed from its entry into force, and to earlier acts if the new arrangement leads in concreto to a milder penalty; the memorandum answers that the bill does not aim to combine old and new rules to obtain the most favourable regime. Neither passage addresses an offence that continues across the date.","evidenceIds":["e21","e22","e18","e27","e28"]}],"quantities":[{"text":"Level 3 fines: criminal EUR 1,600-16,000 or administrative EUR 800-8,000.","evidenceIds":["e4","e5"]},{"text":"Surcharge decimes come on top of the art. 101 amounts, for administrative fines too (art. 102). The Act of 5 March 1952 now increases fines by '2,5 opdecimes'; the Act of 16 March 2026 put those words in place of 'negentig decimes' (ninety decimes). 'Negentig' itself replaced 'zeventig' (seventy) from 1 February 2026 (Act of 19 December 2025, art. 2). Read arithmetically (a decime is one tenth) this is a factor 1.25 on the amounts in force from 1 September 2026, a factor 10 on the earlier amounts from 1 February to 31 August 2026, which gives the same totals, and a factor 8 on the earlier amounts before 1 February 2026; the legal texts state the number of decimes, not the factor. The explanatory memorandum of the bill behind the Act of 16 March 2026 (Chamber document 56 1373/001; a parliamentary document, not law) states two of these factors itself: the new Penal Code multiplies the fines by 8 to set the decimes counter to zero, and the coefficient of 2,5 multiplies the amounts by 1.25 ((0.025 + 0.1) x 10). The factor 10 for ninety decimes remains arithmetic.","evidenceIds":["e11","e12","e13","e23","e24","e25","e26"]}],"limitations":["Research package rq-4e59aa7e336914429df59c6fc40b9841 (p-0e276246fe7c45c8c4a29448). Context passages: p-ff956e1f5040ea3564f20762 and p-a82d57cfa4ba78d7371d4f6a (art. 101).","Consolidated Dutch text of the Social Penal Code (Act of 6 June 2010) from the Belgian Official Gazette (Justel) PDF as archived, page footer dated 10-09-2026; later amendments and case law were not verified. Legislation.","Sanction amounts come from art. 101 as replaced with effect from 1 September 2026 (context passages p-ff956e1f5040ea3564f20762 and p-a82d57cfa4ba78d7371d4f6a). They exclude the surcharge decimes (opdeciemen) that art. 102 also applies to administrative fines (see the quantity claim on the surcharge); art. 103 caps a fine multiplied by the number of workers at 100 times the maximum fine (context passages p-739c3b86722262f5c7dc1e2f, p-1fa7b17269a71bb96f79837b). Whether a criminal or administrative route is taken is decided by the prosecutor and administration, not modelled here.","9 December 2026 follow-up: the wording before 1 September 2026 is settled from the archived Act of 16 March 2026 (art. 57): 'wetens en willens' was replaced by 'opzettelijk', so intent was already an element. The earlier art. 101 (Act of 15 May 2024, art. 45, source subcontracting-act-2024-05-15) and the surcharge rule (Act of 5 March 1952, art. 1, source criminal-surcharges-act-1952-03-05, as amended by art. 2 of the Act of 16 March 2026, source social-criminal-law-amendment-act-2026-03-16) are archived and are now cited.","9 December 2026, archived texts: Book I of the Penal Code (source criminal-code-book-1-introduction-act-2024-02-29, arts. 2, 7, 38 and 77) and the Act of 30 March 2026 (source criminal-code-harmonisation-act-ii-2026-03-30, art. 252) were read. 'Opzettelijk' now has a statutory definition (art. 7 § 2: general or special intent) and the date of 1 September 2026 rests on a legal text. The Act of 30 March 2026 amends Justice legislation and holds no provision on the Social Penal Code. Not settled by these legal texts (the parliamentary documents read later are recorded in the next line): whether art. 234 asks for general or special intent, and whether the earlier words 'wetens en willens' meant the same in practice (case law not read). Art. 2 of the Penal Code (source criminal-code-book-1-introduction-act-2024-02-29) is recorded for the change of penalty regime on 1 September 2026; how it applies to an offence that continues across that date, and whether art. 2 reaches administrative fines, is not said in the text read. The Act of 19 December 2025 (source social-penal-code-aggravation-act-2025-12-19) was also read: it raised the surcharge from seventy to ninety decimes from 1 February 2026, so three surcharge periods exist, not two; the earlier statement of a single factor 10 before 1 September 2026 was too broad and is corrected.","9 December 2026, later saved texts: the parliamentary documents of the bill behind the Act of 16 March 2026 are archived (sources chamber-doc-56-1373-001-social-penal-code-bill, -002 report, -003 text adopted in committee, -004 text adopted in plenary on 12 March 2026; parliamentary documents, not law) and were read. On intent, the memorandum's commentary on art. 57 (amending art. 234) and the Council of State's general remark 14 are now recorded in the condition on 'opzettelijk': the drafters meant general intent and a change of wording only. This is the legislature's stated intention, not a court's reading; case law on 'wetens en willens' was still not read. The memorandum states the surcharge factors 8 and 1.25, which were recorded before as arithmetic only, and reproduces the Council of State's remark on the application of Book I in time; both are added to existing claims. The memorandum still names 8 April 2026 as the day the new Penal Code enters into force; the Act of 30 March 2026 moved that day to 1 September 2026, so the memorandum's date is outdated and the legal date stands. Its Dutch text speaks of replacing 'zeventig opdecimes' where the Act as adopted replaces 'negentig decimes'; the Act is the legal text. The documents are printed in two columns and the extraction interleaves Dutch and French, so quotes are short fragments of single lines. Still not said in the texts read: how an offence continuing across 1 September 2026 is treated, and whether art. 2 of the Penal Code reaches administrative fines.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from criminal-code-book-1-introduction-act-2024-02-29, social-criminal-law-amendment-act-2026-03-16 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e3","e8","e19"],"note":"Start of the present wording ('opzettelijk') of art. 234 of the Social Penal Code: art. 57 of the Act of 16 March 2026, which its art. 64 starts on the day the new Criminal Code starts, 1 September 2026. The stated amounts also follow from that Act. An earlier wording ('wetens en willens') applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c22859ae-a81d-499a-98d7-278a0f046960

- inputSha256: `d647d6275fdb8bb9a2692829bba4cd25b597f223f12eee145a5377a5e5757806`
- dependencyDigests: `{}`
- passages: unemployment-royal-decree-1991/p-3c0b92def43f006596ace872 (cited), unemployment-royal-decree-1991/p-091f2ff427eb51c8ffb3598b (cited), unemployment-royal-decree-1991/p-89d8ac88c232e05d48a5d32e (cited), unemployment-royal-decree-1991/p-95b2a045c1ace91ab0ac2159 (context), unemployment-royal-decree-1991/p-e6700de650fb39b7273ac7e5 (cited), unemployment-royal-decree-1991/p-a647ea1a1e91a46448a73b9c (context), unemployment-royal-decree-1991/p-d13d23dfb8956ebdd57e2157 (cited), unemployment-royal-decree-1991/p-cd5f4f8f8fbce15c7439fc8c (context), unemployment-royal-decree-1991/p-0cec444a09157796a2c4b234 (cited), special-act-institutional-reform-1980-08-08/p-752970ddee3515a20a7e4605 (context), special-act-institutional-reform-1980-08-08/p-118839aca43a2b1cecc96324 (cited), special-act-institutional-reform-1980-08-08/p-ea40487da96632fac0ac0c86 (context), special-act-institutional-reform-1980-08-08/p-b3248eb598da08206257e4ba (context), special-act-institutional-reform-1980-08-08/p-9ed12691025f1ef4842e925e (cited), special-act-institutional-reform-1980-08-08/p-b3f1fe098bf4bb0cefced2dc (context), special-act-institutional-reform-1980-08-08/p-e02b7174e90fe374a8ba8bc9 (context), special-act-institutional-reform-1980-08-08/p-10523f7b748b47e05a62ce8e (cited), special-act-institutional-reform-1980-08-08/p-a50af655735d41e6da80f3f0 (context), unemployment-royal-decree-1991/p-b601f9541df3cbfb722e0b31 (cited), unemployment-royal-decree-1991/p-088208e625982219994a010b (context), unemployment-royal-decree-1991/p-d84d08fe56beb722c4968b11 (context), unemployment-royal-decree-1991/p-4c67212e28dac5cbc92fcfdb (cited), unemployment-royal-decree-1991/p-841bfaf8ad349f84ad6b06ca (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c22859ae-a81d-499a-98d7-278a0f046960","kind":"definition","title":"Unemployment royal decree art. 79bis § 3: local employment agency (PWA) work is limited to listed users and activities (households, local authorities, schools and non-profits, horticulture and agriculture); commercial undertakings such as construction companies are not in the list (Walloon Region version quoted; Flemish Region version repealed from 2018)","jurisdiction":"BE","evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-091f2ff427eb51c8ffb3598b","quote":"De volgende activiteiten mogen in toepassing van artikel 79 worden verricht :"},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-091f2ff427eb51c8ffb3598b","quote":"ten behoeve van natuurlijke personen"},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-091f2ff427eb51c8ffb3598b","quote":"hulp voor klein tuinonderhoud;"},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-091f2ff427eb51c8ffb3598b","quote":"activiteiten beantwoordend aan de noden waaraan niet tegemoet gekomen wordt door de reguliere arbeidscircuits"},{"id":"e8","sourceId":"unemployment-royal-decree-1991","passageId":"p-e6700de650fb39b7273ac7e5","quote":"De aanschafprijs bedraagt minstens (5,95 EUR) en ten hoogste (7,45 EUR)"},{"id":"e9","sourceId":"unemployment-royal-decree-1991","passageId":"p-d13d23dfb8956ebdd57e2157","quote":"De aanschafprijs van een PWA-cheque bedraagt 7,00 euro."},{"id":"e10","sourceId":"unemployment-royal-decree-1991","passageId":"p-89d8ac88c232e05d48a5d32e","quote":"<Opgeheven bij DVR 2017-07-07/30, art. 58, 273; Inwerkingtreding : 01-01-2018>"},{"id":"e11","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-118839aca43a2b1cecc96324","quote":"11° de plaatselijke werkgelegenheidsagentschappen (PWA)."},{"id":"e12","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-118839aca43a2b1cecc96324","quote":"Zolang de gewesten een PWA-systeem behouden, zet de federale overheid de bestaande betaling van de werkloosheidsuitkeringen van de werknemers tewerkgesteld in het kader van een plaatselijk werkgelegenheidsagentschap voort."},{"id":"e13","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-9ed12691025f1ef4842e925e","quote":"(12)<W 2014-01-06/54, art. 22, 046; Inwerkingtreding : 01-07-2014>"},{"id":"e14","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-10523f7b748b47e05a62ce8e","quote":"blijven de overheden die door de wetten en verordeningen met bevoegdheden belast zijn die onder de Gemeenschappen en de Gewesten ressorteren, die bevoegdheden uitoefenen volgens de procedures door de bestaande regels bepaald, zolang"},{"id":"e15","sourceId":"unemployment-royal-decree-1991","passageId":"p-091f2ff427eb51c8ffb3598b","quote":"5° ten behoeve van de tuinbouwsektor, de activiteiten uitgeoefend binnen het Paritair Comité voor het tuinbouwbedrijf, met uitsluiting van de champignonteelt en het aanplanten en onderhouden van parken en tuinen en ten behoeve van de landbouwsector, de seizoensgebonden activiteiten overeenstemmend met arbeidspieken bij het planten en het oogsten en de andere tijdelijke activiteiten"},{"id":"e16","sourceId":"unemployment-royal-decree-1991","passageId":"p-091f2ff427eb51c8ffb3598b","quote":"4° ten behoeve van onderwijsinstellingen, verenigingen zonder winstoogmerk en andere niet-commerciële verenigingen, activiteiten die door hun aard of hun omvang of door hun occasioneel karakter gewoonlijk verricht worden door vrijwilligers"},{"id":"e17","sourceId":"unemployment-royal-decree-1991","passageId":"p-091f2ff427eb51c8ffb3598b","quote":"2° ten behoeve van de lokale overheden, de activiteiten van \" stadswacht \""},{"id":"e18","sourceId":"unemployment-royal-decree-1991","passageId":"p-091f2ff427eb51c8ffb3598b","quote":"De activiteiten bedoeld [6 in het eerste lid 3°, 4° en 6°]6 kunnen uitgeoefend worden wanneer het plaatselijk werkgelegenheidsagentschap niet heeft vastgesteld dat ze in de betreffende gemeente worden aangetroffen in de reguliere arbeidscircuits."},{"id":"e19","sourceId":"unemployment-royal-decree-1991","passageId":"p-e6700de650fb39b7273ac7e5","quote":"Voor activiteiten ten behoeve van de land- en tuinbouwsector bedraagt de aanschafprijs een bedrag dat niet lager mag zijn dan (5,95 EUR) en niet hoger dan (6,20 EUR). In afwijking van het eerste lid kan dit bedrag vastgesteld worden door de Minister van Tewerkstelling en Arbeid, na advies van het bevoegd Paritair Comité."},{"id":"e20","sourceId":"unemployment-royal-decree-1991","passageId":"p-3c0b92def43f006596ace872","quote":"De activiteiten bedoeld in het eerste lid 1, 3° en 4° kunnen uitgeoefend worden wanneer het plaatselijk werkgelegenheidsagentschap niet heeft vastgesteld dat ze in de betreffende gemeente worden aangetroffen in de reguliere arbeidscircuits."},{"id":"e21","sourceId":"unemployment-royal-decree-1991","passageId":"p-0cec444a09157796a2c4b234","quote":"[5 e) kleine onderhouds- en reparatiewerken op de woonplaats van de gebruiker die op grond van hun geringe omvang niet door vaklui worden uitgevoerd;\nf) het toezicht op en de verzorging van huisdieren in afwezigheid van hun eigenaar, als er geen dierenpension in de nabije omgeving is;]5\n2° [5 ...]5"},{"id":"e22","sourceId":"unemployment-royal-decree-1991","passageId":"p-0cec444a09157796a2c4b234","quote":"volgens de modaliteiten en formaliteiten vastgesteld door [5 de Gemeenschapsminister]5.\n[5 ...]5\n§ 4."},{"id":"e23","sourceId":"unemployment-royal-decree-1991","passageId":"p-b601f9541df3cbfb722e0b31","quote":"(5)<BDG 2017-06-08/21, art. 3, 272; Inwerkingtreding : 01-01-2018>"},{"id":"e24","sourceId":"unemployment-royal-decree-1991","passageId":"p-3c0b92def43f006596ace872","quote":"De aanschafprijs bedraagt minstens (5,95 EUR) en ten hoogste (7,45 EUR)"},{"id":"e25","sourceId":"unemployment-royal-decree-1991","passageId":"p-3c0b92def43f006596ace872","quote":"Voor activiteiten ten behoeve van de land- en tuinbouwsector bedraagt de aanschafprijs een bedrag dat niet lager mag zijn dan (5,95 EUR) en niet hoger dan (6,20 EUR). In afwijking van het eerste lid kan dit bedrag vastgesteld worden door de Minister van Tewerkstelling en Arbeid, na advies van het bevoegd Paritair Comité."},{"id":"e26","sourceId":"unemployment-royal-decree-1991","passageId":"p-89d8ac88c232e05d48a5d32e","quote":"(7)<DWG 2023-12-13/13, art. 214, 325; Inwerkingtreding : 01-01-2024>"},{"id":"e27","sourceId":"unemployment-royal-decree-1991","passageId":"p-4c67212e28dac5cbc92fcfdb","quote":"(9)<BDG 2022-12-22/32, art. 1, 324; Inwerkingtreding : 01-01-2023>"}],"actor":{"text":"Users of local employment agency (PWA) workers and the agencies.","evidenceIds":["e1"]},"action":{"text":"PWA activities are limited to: help for natural persons (supervising the sick or children, administrative formalities, small garden maintenance, and household help only for legacy cases); city-watch and unmet-needs activities for local authorities; volunteer-type activities for schools, non-profits and non-commercial associations; in horticulture, the activities within the Joint Committee for horticulture, except mushroom growing and the planting and upkeep of parks and gardens; and in agriculture, seasonal activities at planting and harvest peaks and other temporary activities. This is the list of the Walloon Region version, which adds a pilot-project category (6°), and of the federal base text, where items 1° to 5° read the same; the condition on the regular labour circuits differs between the two. The version for the German-speaking Community has another list: it adds small maintenance and repair work at the user's home that professionals do not carry out because of its small size, and the care of pets in their owner's absence, and it no longer has the city-watch item (2°).","evidenceIds":["e1","e2","e3","e4","e17","e16","e15","e20","e21"]},"conditions":[{"text":"Walloon Region: the activities of items 3° (unmet needs, for local authorities), 4° (schools, non-profits and non-commercial associations) and 6° (pilot project) may be performed only where the agency has not found them in the regular labour circuits in the municipality. The activities of items 1° (natural persons), 2° (city watch) and 5° (horticulture and agriculture) are not subject to this condition.","evidenceIds":["e18"]},{"text":"Federal base text: the same condition covers items 1 (natural persons), 3° and 4°. Items 2° and 5° are not subject to it.","evidenceIds":["e20"]},{"text":"German-speaking Community: the paragraph with this condition no longer appears; the archived text shows a deletion mark in its place after item 5°.","evidenceIds":["e22"]},{"text":"Local employment agencies (PWA) are a regional matter of employment policy (Special Act of 8 August 1980, art. 6 § 1, IX, 11°, as inserted with effect from 1 July 2014). As long as the regions keep a PWA system, the federal authority continues the existing payment of unemployment benefits of the workers employed through an agency. Under art. 94 § 1 of the Special Act the authorities charged under existing rules keep exercising those competences under those rules as long as the regional parliament and government have not amended or repealed them. Read together, each regional version of art. 79bis is that region's own rule and the federal base text counts only where a region has not replaced it; this is a reading, see limitations.","evidenceIds":["e11","e12","e13","e14"]}],"exceptions":[{"text":"Planting and maintaining parks and gardens for the horticultural sector is expressly excluded, as is mushroom growing; small garden maintenance for natural persons is a separate, allowed activity (item 1°, d).","evidenceIds":["e15","e3"]}],"timing":[{"text":"The Flemish Region version of art. 79bis was repealed by the Flemish decree of 7 July 2017 with effect from 1 January 2018.","evidenceIds":["e10"]},{"text":"The changes to the list for the German-speaking Community with note mark 5 apply from 1 January 2018.","evidenceIds":["e21","e23"]}],"quantities":[{"text":"Purchase price of a PWA cheque under art. 79bis § 2, with the same amounts in the federal base text and in the Walloon Region version: between EUR 5.95 and 7.45, but for activities for agriculture and horticulture between EUR 5.95 and 6.20, an amount the Minister of Employment and Labour may set after advice of the competent joint committee; the German-speaking Community version of art. 79 states a price of EUR 7.00 per PWA cheque. All are recorded; which one a user pays follows from the regional allocation described in the limitations, which is a reading and not a quoted rule.","evidenceIds":["e8","e9","e19","e24","e25"]}],"limitations":["Research package rq-32c892b1b7b95e539427218f8745aac9 (p-091f2ff427eb51c8ffb3598b, p-e6700de650fb39b7273ac7e5, p-d13d23dfb8956ebdd57e2157). Context passage: p-89d8ac88c232e05d48a5d32e (repeal of the Flemish Region version).","Consolidated Dutch text of the royal decree of 25 November 1991 on unemployment regulations (Justel, text updated to 14 October 2026) as archived; the ministerial decree of 26 November 1991, RVA instructions and later amendments were not read unless stated. Legislation.","9 December 2026, archived texts: the Special Act of 8 August 1980 is archived (source special-act-institutional-reform-1980-08-08) and its art. 6 § 1, IX, 11° and art. 94 § 1 are recorded: PWA is a regional matter from 1 July 2014 and existing rules stay until the region changes them. The archived royal decree holds a federal base text of art. 79bis, a Walloon Region version (quoted here, last amended with effect from 1 January 2026), a repealed Flemish Region version and a German-speaking Community version; art. 79 also has Walloon, Brussels, German-speaking Community and Flemish versions. On that basis the Walloon version applies in the Walloon Region, the rule no longer applies in the Flemish Region, and the German-speaking Community version (with the EUR 7.00 cheque) is that Community's own; no Brussels-Capital Region version of art. 79bis is in the archived text, so there the federal base text would still be the rule. This allocation is a reading of the Special Act and the version labels, not a quoted rule: that the German-speaking Community exercises this regional competence rests on a transfer that is not archived, and the Special Act as read holds no rule in art. 6 § 1, IX on which region is competent for a given undertaking or person (place of residence, establishment or work). The listed user categories do not include commercial construction undertakings, so PWA workers do not appear usable for a construction company's site work; this is a reading of the list, not a verified exclusion.","The version for the German-speaking Community is only compared here on the points named. Its item 1°, b) (care of children, the sick, the elderly and persons in need of support) and the list of public bodies in its item 3° also differ from the base text.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from special-act-institutional-reform-1980-08-08 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e23","e26","e27"],"note":"Latest start of the parts stated: the pilot-project item 6° in the Walloon version of art. 79bis § 3 of the unemployment royal decree, from 1 January 2024 (Justel note 7). The German-speaking Community list dates from 1 January 2018 and its cheque price in art. 79 from 1 January 2023. The amending decrees were not read. The change of 1 January 2026 concerns § 4, not stated here."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c8aef8b9-2806-47b0-b57d-6d5b0b8ea6a0

- inputSha256: `59a0699cde0b07e5764e92b48ccab7ce02cf81cab3f78e671f54d7033360db52`
- dependencyDigests: `{}`
- passages: unemployment-royal-decree-1991/p-add60e56b7bf423fbb068397 (context), unemployment-royal-decree-1991/p-1035a3c8d3a022af52494d40 (cited), unemployment-royal-decree-1991/p-07e06e180e74d67176f1586a (cited), unemployment-royal-decree-1991/p-b925974fee29a22ec4043a19 (cited), unemployment-royal-decree-1991/p-963d2a1eedd8c5199dbdfcf7 (cited), unemployment-royal-decree-1991/p-d34b96d371323ae958f715d4 (cited), unemployment-royal-decree-1991/p-da61ad052a841dc53f8a322d (context), special-act-institutional-reform-1980-08-08/p-752970ddee3515a20a7e4605 (context), special-act-institutional-reform-1980-08-08/p-118839aca43a2b1cecc96324 (cited), special-act-institutional-reform-1980-08-08/p-ea40487da96632fac0ac0c86 (context), special-act-institutional-reform-1980-08-08/p-b3248eb598da08206257e4ba (context), special-act-institutional-reform-1980-08-08/p-9ed12691025f1ef4842e925e (cited), special-act-institutional-reform-1980-08-08/p-b3f1fe098bf4bb0cefced2dc (context), special-act-institutional-reform-1980-08-08/p-e02b7174e90fe374a8ba8bc9 (context), special-act-institutional-reform-1980-08-08/p-10523f7b748b47e05a62ce8e (cited), special-act-institutional-reform-1980-08-08/p-a50af655735d41e6da80f3f0 (context), special-act-institutional-reform-1980-08-08/p-f4013586abdf1771693945a7 (context), special-act-institutional-reform-1980-08-08/p-34046fd5a0905744b0857258 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-c8aef8b9-2806-47b0-b57d-6d5b0b8ea6a0","kind":"financial","title":"Unemployment royal decree art. 36quater: a host company of a young job seeker's 'instapstage' pays a monthly EUR 200 allowance for hours actually spent there; stage lasts 3 to 6 months (federal and German-speaking Community versions; Flemish, Walloon and Brussels versions repealed)","jurisdiction":"BE","evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-1035a3c8d3a022af52494d40","quote":"maandelijkse vergoeding van 200 euro, ten laste van de in"},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-1035a3c8d3a022af52494d40","quote":"Als stagegever komt in aanmerking, de vertegenwoordiger van elke onderneming, vereniging zonder winstoogmerk of administratieve overheid."},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-1035a3c8d3a022af52494d40","quote":"de instapstage is voltijds"},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-1035a3c8d3a022af52494d40","quote":"de instapstage wordt geregeld door een overeenkomst, gesloten door de stagiair, de in"},{"id":"e5","sourceId":"unemployment-royal-decree-1991","passageId":"p-07e06e180e74d67176f1586a","quote":"De voorziene duurtijd van een instapstage van een stagiair bedraagt minstens 3 en hoogstens 6 maanden."},{"id":"e6","sourceId":"unemployment-royal-decree-1991","passageId":"p-07e06e180e74d67176f1586a","quote":"enkel verschuldigd voor de uren die de stagiair effectief in de onderneming, instelling, organisatie of dienst van de stagegever doorbrengt in het kader van zijn instapstage."},{"id":"e7","sourceId":"unemployment-royal-decree-1991","passageId":"p-07e06e180e74d67176f1586a","quote":"dan moet deze aan de stagiair de vergoeding betalen die hij overeenkomstig"},{"id":"e8","sourceId":"unemployment-royal-decree-1991","passageId":"p-07e06e180e74d67176f1586a","quote":"Art. 36quater_VLAAMS_GEWEST."},{"id":"e9","sourceId":"unemployment-royal-decree-1991","passageId":"p-963d2a1eedd8c5199dbdfcf7","quote":"(3)<BDG 2026-04-30/19, art. 1, 334; Inwerkingtreding : 01-07-2026>"},{"id":"e10","sourceId":"unemployment-royal-decree-1991","passageId":"p-b925974fee29a22ec4043a19","quote":"Art. 36quater_DUITSTALIGE_GEMEENSCHAP."},{"id":"e11","sourceId":"unemployment-royal-decree-1991","passageId":"p-963d2a1eedd8c5199dbdfcf7","quote":"Als stagegever komt in aanmerking, de vertegenwoordiger van elke onderneming, vereniging zonder winstoogmerk of administratieve overheid."},{"id":"e12","sourceId":"unemployment-royal-decree-1991","passageId":"p-d34b96d371323ae958f715d4","quote":"<Opgeheven door DWG 2017-02-02/22, art. 18, 264; Inwerkingtreding : 01-07-2017>"},{"id":"e13","sourceId":"unemployment-royal-decree-1991","passageId":"p-b925974fee29a22ec4043a19","quote":"(2)<DVR 2016-12-09/06, art. 24, 260; Inwerkingtreding : 01-09-2019>"},{"id":"e14","sourceId":"unemployment-royal-decree-1991","passageId":"p-d34b96d371323ae958f715d4","quote":"<Opgeheven door ORD 2016-03-10/16, art. 19, 250; Inwerkingtreding : 01-01-2017>"},{"id":"e15","sourceId":"unemployment-royal-decree-1991","passageId":"p-07e06e180e74d67176f1586a","quote":"(1)<KB 2012-11-10/03, art. 1, 210; Inwerkingtreding : 01-01-2013>"},{"id":"e16","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-118839aca43a2b1cecc96324","quote":"b) de activering van de uitkeringen toegekend door de werkloosheidsverzekering of van de financiële maatschappelijke bijstand"},{"id":"e17","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-9ed12691025f1ef4842e925e","quote":"(12)<W 2014-01-06/54, art. 22, 046; Inwerkingtreding : 01-07-2014>"},{"id":"e18","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-10523f7b748b47e05a62ce8e","quote":"blijven de overheden die door de wetten en verordeningen met bevoegdheden belast zijn die onder de Gemeenschappen en de Gewesten ressorteren, die bevoegdheden uitoefenen volgens de procedures door de bestaande regels bepaald, zolang"},{"id":"e19","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-34046fd5a0905744b0857258","quote":"2° (de programma's voor wedertewerkstelling van de niet-werkende werkzoekenden, "}],"actor":{"text":"A company acting as host (stagegever) of an entry traineeship for a young non-working job seeker.","evidenceIds":["e2","e11"]},"action":{"text":"Pays the trainee a monthly allowance of EUR 200 on top of the RVA traineeship benefit, under a three-party agreement between trainee, host and the competent regional service.","evidenceIds":["e1","e4"]},"conditions":[{"text":"The traineeship is full-time (at most half may take place outside the company in an approved training project) and lasts 3 to 6 months.","evidenceIds":["e3","e5"]},{"text":"The allowance is due only for hours the trainee actually spends at the host.","evidenceIds":["e6"]},{"text":"Competence: the Special Act of 8 August 1980, art. 6 § 1, IX, as amended with effect from 1 July 2014, makes employment policy a regional matter, including programmes for re-employing non-working job seekers (2°) and the activation of unemployment benefits (7°, b); it does not name the entry traineeship. Under art. 94 § 1 existing rules keep applying as long as the region has not amended or repealed them. The Flemish, Walloon and Brussels versions of art. 36quater were emptied or repealed by regional decree or ordinance (see timing).","evidenceIds":["e19","e16","e17","e18"]}],"exceptions":[{"text":"If the traineeship ends early for insufficiently justified reasons attributable to the host, as attested by the training service, the host pays the allowance for the remaining agreed duration on a full-time basis.","evidenceIds":["e7"]}],"timing":[{"text":"The article was inserted with effect from 1 January 2013. The Flemish Region version is empty: its text was removed by the Flemish decree of 9 December 2016 with effect from 1 September 2019. The Walloon Region version was repealed from 1 July 2017 and the Brussels-Capital Region version from 1 January 2017. The German-speaking Community version was amended with effect from 1 July 2026.","evidenceIds":["e15","e8","e13","e12","e14","e10","e9"]}],"quantities":[{"text":"EUR 200 per month (adjustable yearly by the Minister); duration 3-6 months.","evidenceIds":["e1","e5"]}],"limitations":["Research package rq-02c424b01aca8784044125388dc7007f (p-1035a3c8d3a022af52494d40, p-07e06e180e74d67176f1586a, p-b925974fee29a22ec4043a19, p-963d2a1eedd8c5199dbdfcf7). Context passage: p-d34b96d371323ae958f715d4 (Walloon and Brussels repeals).","Consolidated Dutch text of the royal decree of 25 November 1991 on unemployment regulations (Justel, text updated to 14 October 2026) as archived; the ministerial decree of 26 November 1991, RVA instructions and later amendments were not read unless stated. Legislation.","9 December 2026, archived texts: the Special Act of 8 August 1980 is archived (source special-act-institutional-reform-1980-08-08) and art. 6 § 1, IX and art. 94 § 1 were read. They do not mention the entry traineeship by name, so under which item it was transferred (2°, 7° or another) is a reading; the regions and the German-speaking Community did legislate on art. 36quater, which presupposes a transferred competence. If so, the federal base text has no host company left to bind in the Flemish, Walloon and Brussels-Capital Regions, where the regional version is repealed, and the German-speaking Community version is the only one still carrying the rule; this is a reading, not a quoted rule, and jurisdiction stays recorded as BE with that doubt. The Special Act as read holds no rule in art. 6 § 1, IX on which region is competent for a given undertaking or person (place of residence, establishment or work). The German-speaking Community version replaced condition 4° (start between the 156th and 310th day of the integration period) by a condition that the trainee receives no other allowance under the decree. No regulatory register entry covers traineeships.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from special-act-institutional-reform-1980-08-08 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e9","e15"],"note":"Latest start of the versions compared: art. 36quater of the unemployment royal decree, German-speaking Community version, last amended from 1 July 2026 (Justel note 3; amending decree not read). The federal wording dates from 1 January 2013 and an earlier wording may have applied in the Community before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-cc8ee435-4894-407d-942e-a2125643734b

- inputSha256: `54f7a7db5400170fb71e70b294ff330723c88129ffdfa68bbf968e32f4853a72`
- dependencyDigests: `{}`
- passages: unemployment-royal-decree-1991/p-9db4da0c8c6f2efbb0728340 (context), unemployment-royal-decree-1991/p-bd23f0e5275d4015ed91024a (cited), unemployment-royal-decree-1991/p-bda56b4668a578b4f09f46c6 (cited), unemployment-royal-decree-1991/p-6d035117cfc1fabf4bf70f88 (context), unemployment-royal-decree-1991/p-3522d3b158d4ae868d796e01 (context), unemployment-royal-decree-1991/p-f160718850a5fbc60d2b2d9e (cited), unemployment-royal-decree-1991/p-022fba141e97389b000c39a9 (context), programme-act-2025-07-18/p-3c5cee74ff3fcd54e58f86b9 (cited), programme-act-2025-07-18/p-8349ff01b7b8f63703482921 (cited), programme-act-2025-07-18/p-4de7135462e293a6ead7e7a4 (context), programme-act-2025-07-18/p-1cfe11039c3103b368e30d37 (context), programme-act-2025-07-18/p-04b99fcf9255da731af3644c (cited), programme-act-2025-07-18/p-a987f09d0f8c94e4846be11d (context), programme-act-2025-07-18/p-30cb69966f4b709c4988641b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cc8ee435-4894-407d-942e-a2125643734b","kind":"threshold","title":"Unemployment royal decree art. 52bis: leaving a job, refusing work or outplacement can exclude benefits for 4 to 52 weeks; with 3,120 working days a worker leaving a job may once choose a six-month benefit limit instead","jurisdiction":"BE","evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-bd23f0e5275d4015ed91024a","quote":"De werknemer kan uitgesloten worden van het genot van de uitkeringen gedurende ten minste 4 weken en ten hoogste 52 weken indien hij werkloos is of wordt in de zin van artikel 51"},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-bd23f0e5275d4015ed91024a","quote":"2° een werkweigering of het zich niet aanmelden bij een werkgever;"},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-bd23f0e5275d4015ed91024a","quote":"het feit als werknemer van 45 jaar of meer te weigeren mee te werken aan of in te gaan op een aanbod tot outplacement georganiseerd door de werkgever"},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-bd23f0e5275d4015ed91024a","quote":"De werknemer moet daartoe op het ogenblik van de werkverlating een beroepsverleden van minstens 3120 arbeidsdagen en gelijkgestelde dagen aantonen."},{"id":"e5","sourceId":"unemployment-royal-decree-1991","passageId":"p-bd23f0e5275d4015ed91024a","quote":"gedurende een periode van maximaal zes maanden"},{"id":"e6","sourceId":"unemployment-royal-decree-1991","passageId":"p-bd23f0e5275d4015ed91024a","quote":"dient door het werkloosheidsbureau te worden ontvangen binnen een termijn van dertig dagen"},{"id":"e7","sourceId":"unemployment-royal-decree-1991","passageId":"p-bd23f0e5275d4015ed91024a","quote":"een werkverlating in de zin van artikel 51, "},{"id":"e8","sourceId":"unemployment-royal-decree-1991","passageId":"p-bda56b4668a578b4f09f46c6","quote":"De werknemer verliest het recht op uitkeringen wanneer hij opnieuw werkloos wordt in de zin van"},{"id":"e9","sourceId":"unemployment-royal-decree-1991","passageId":"p-f160718850a5fbc60d2b2d9e","quote":"het werk heeft hervat als loontrekkende bij een nieuwe werkgever of als zelfstandige voor rekening van een opdrachtgever gedurende een ononderbroken periode van minstens twee maanden"},{"id":"e10","sourceId":"unemployment-royal-decree-1991","passageId":"p-bda56b4668a578b4f09f46c6","quote":"(6)<W 2025-07-18/06, art. 118, 329; Inwerkingtreding : 01-03-2026>"},{"id":"e11","sourceId":"unemployment-royal-decree-1991","passageId":"p-bd23f0e5275d4015ed91024a","quote":"met het opzet uitkeringen aan te vragen;"},{"id":"e12","sourceId":"unemployment-royal-decree-1991","passageId":"p-bda56b4668a578b4f09f46c6","quote":"De uitsluiting bedoeld in de voorgaande leden eindigt pas wanneer de werknemer opnieuw voldoet aan de toelaatbaarheidsvoorwaarden voorzien in de artikelen 30 of 33."},{"id":"e13","sourceId":"programme-act-2025-07-18","passageId":"p-8349ff01b7b8f63703482921","quote":"is van toepassing in geval van het verlaten van een passende dienstbetrekking na 28 februari 2026."},{"id":"e14","sourceId":"programme-act-2025-07-18","passageId":"p-04b99fcf9255da731af3644c","quote":"De beslissing tot uitsluiting voorzien in het eerste lid, 1°, kan, op vraag van de werknemer eenmalig worden vervangen door een beperking van het recht op uitkeringen."},{"id":"e15","sourceId":"unemployment-royal-decree-1991","passageId":"p-bd23f0e5275d4015ed91024a","quote":"Die periode van zes maanden wordt, in voorkomend geval, beperkt tot de periode waarvoor in toepassing van de artikelen 63, § 2, of 114, § 1, het recht op uitkeringen is verworven."},{"id":"e16","sourceId":"unemployment-royal-decree-1991","passageId":"p-bd23f0e5275d4015ed91024a","quote":"Voor de werkloze die gedurende de eerste drie maanden van de periode waarvoor de uitkeringen in toepassing van het voorgaande lid werden toegekend, een opleiding in een knelpuntberoep heeft aangevat, en onder de voorwaarde dat deze opleiding succesvol wordt voleindigd, wordt het recht op uitkeringen éénmalig met maximaal zes maanden verlengd."},{"id":"e17","sourceId":"unemployment-royal-decree-1991","passageId":"p-bd23f0e5275d4015ed91024a","quote":"gedurende een periode van maximaal zes maanden, te rekenen vanaf de datum waarop na de werkverlating het recht op uitkeringen wordt gevraagd"},{"id":"e18","sourceId":"programme-act-2025-07-18","passageId":"p-3c5cee74ff3fcd54e58f86b9","quote":"In afwijking van het vorige lid, treden de afdelingen 1 tot 3 slechts in werking vanaf 1 maart 2026."}],"actor":{"text":"A worker unemployed after leaving a job, refusing suitable work or failing to report to an employer, or (aged 45+) refusing employer-organised outplacement.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Can be excluded from benefits for 4 to 52 weeks (§ 1, which lists further grounds such as not reporting to the employment service or the failure of an individual action plan). Under § 2 he can lose the right to benefits when the job leaving or refusal was done with the intent to claim or keep benefits, and he loses it when he again becomes unemployed in the sense of § 1 within a year of the event that led to an earlier § 1 decision.","evidenceIds":["e1","e7","e11","e8"]},"conditions":[{"text":"For job leaving, the worker may once request that the exclusion be replaced by keeping benefits for at most six months, if he shows at least 3,120 working and assimilated days when leaving; the irrevocable request must reach the unemployment office within thirty days of notification.","evidenceIds":["e4","e5","e6"]},{"text":"The period of at most six months runs from the date on which benefits are claimed after leaving the job and is, where applicable, limited to the period for which the right to benefits was acquired under art. 63, § 2, or art. 114, § 1.","evidenceIds":["e17","e15"]},{"text":"The loss of the right under § 2 ends only when the worker again meets the admission conditions of art. 30 or 33.","evidenceIds":["e12"]}],"exceptions":[{"text":"For failing to put the employer on notice to offer outplacement (art. 51 § 1, 9°), a worker who immediately resumed work for a new employer or principal for at least two uninterrupted months is not regarded as voluntarily unemployed.","evidenceIds":["e9"]},{"text":"An unemployed person who starts training for a shortage occupation in the first three months of that period, and completes it successfully, gets one extension of at most six months, with the same limit of arts. 63, § 2, and 114, § 1.","evidenceIds":["e16","e15"]}],"timing":[{"text":"The six-month option (§ 1) and the rule that the § 2 exclusion ends only on new admission under art. 30 or 33 are the wording in force from 1 March 2026 (Act of 18 July 2025).","evidenceIds":["e10"]},{"text":"Transitional rule: the six-month option (inserted in § 1 by art. 118, 1° of the Programme Act of 18 July 2025) applies where the suitable job is left after 28 February 2026 (art. 208 of that Act).","evidenceIds":["e13","e14"]}],"quantities":[{"text":"Exclusion 4-52 weeks; option threshold 3,120 days; six-month benefit limit, once extended by at most six months for completed shortage-occupation training; 30-day request deadline.","evidenceIds":["e1","e4","e5","e6","e16"]}],"limitations":["Research package rq-76e886cae64e0bf6b79a52b2da500517 (p-bd23f0e5275d4015ed91024a, p-bda56b4668a578b4f09f46c6, p-f160718850a5fbc60d2b2d9e).","Consolidated Dutch text of the royal decree of 25 November 1991 on unemployment regulations (Justel, text updated to 14 October 2026) as archived; the ministerial decree of 26 November 1991, RVA instructions and later amendments were not read unless stated. Legislation.","Outplacement obligations of employers (CAO no. 82, Act of 5 September 2001) were not read. Low direct relevance to Flie.","The record states § 1 (temporary exclusion) and § 2 (loss of the right) together because § 2 builds on an earlier § 1 decision; each clause names its paragraph. § 3 (four weeks for the case of art. 51, § 1, second paragraph, 11°) is not stated.","9 December 2026 follow-up: art. 208 of the Programme Act of 18 July 2025 (source programme-act-2025-07-18) was read and recorded. Outplacement duties of employers (National Labour Council agreement no. 82 of 10 July 2002 and the Act of 5 September 2001) remain unread and are not archived.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from programme-act-2025-07-18, unemployment-royal-decree-1991 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the single extension for training in a shortage occupation and the limit of arts. 63 and 114 are now stated."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e10","e13","e18"],"note":"Start of the present wording of art. 52bis of the unemployment royal decree: art. 118 of the Programme Act of 18 July 2025, which art. 207 starts on 1 March 2026. For leaving a job it covers jobs left after 28 February 2026. An earlier wording applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c1b77fef-a360-4e2d-8f71-e555e5558a05

- inputSha256: `0f3171c3745ee0be715cc06a218d7733a33b69e4ce53f0539d909445acbdaa17`
- dependencyDigests: `{}`
- passages: walloon-gas-distribution-technical-regulation-2007/p-95a74b485ddf6f0a386e5a9e (context), walloon-gas-distribution-technical-regulation-2007/p-af5a13140ca2359189496037 (cited), walloon-gas-distribution-technical-regulation-2007/p-e687cbb9a8da0abcfae7fb38 (context), walloon-gas-distribution-technical-regulation-2007/p-ad42a56c0659fab59dd9e1fd (cited), walloon-gas-distribution-technical-regulation-2007/p-6cd70462400670c5012fb18f (cited), walloon-gas-distribution-technical-regulation-2007/p-f443b0cd4173d649f7cbee85 (cited), walloon-gas-distribution-technical-regulation-2007/p-263c0b51e916e4f7cb7fca87 (context), walloon-gas-distribution-technical-regulation-2007/p-cb06f21f46cc69c17760c92f (context), walloon-gas-distribution-technical-regulation-2007/p-f4a1d964c898aff9ed9a0a95 (cited), walloon-gas-distribution-technical-regulation-2007/p-bb5aaed3bbdf1c65eb3ec1e0 (context), walloon-gas-distribution-technical-regulation-2007/p-d0b44c2ac00e4b53732993be (context), walloon-gas-distribution-technical-regulation-2007/p-5cb545f752aeec27fe2d2753 (cited), walloon-gas-distribution-technical-regulation-2007/p-3c3d1613e4cb53e568b5cfec (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c1b77fef-a360-4e2d-8f71-e555e5558a05","kind":"obligation","title":"Walloon gas distribution technical regulation (R.T. GAZ, 2007) arts. 100 and 99, § 1: a network user's installation that does not conform to the R.T. GAZ and causes damage or nuisance to the GRD's or other users' installations must be brought into conformity within a period the GRD sets according to the damage or nuisance; the user bears the adaptations if its installations are the direct cause; if the period is missed the GRD sends a registered formal notice and, subject to other agreements, may interrupt access ten working days after notifying it; installations from before 1 December 2004 may be used as they are if safe and not actually harmful","actor":{"text":"The network user (URD) whose installation does not conform to the R.T. GAZ; the GRD sets the period and may act on non-compliance.","evidenceIds":["e1","e4"]},"action":{"text":"Brings the installation into conformity within the period the GRD sets according to the nature and extent of the damage or nuisance; the adaptations are at the URD's cost if it is proven that its installations are the direct cause of the damage or nuisance.","evidenceIds":["e1","e3"]},"conditions":[{"text":"The installation does not conform to the R.T. GAZ and its non-conformity causes damage or nuisance to the installations of the GRD or of one or more other URDs.","evidenceIds":["e1"]}],"exceptions":[{"text":"Art. 99, § 1: an installation dating from before 1 December 2004 that does not meet the R.T. GAZ may be used as it is, provided it poses no safety problem and its non-conformity does not actually harm the GRD's installations or the installations or supply quality of another URD.","evidenceIds":["e6"]}],"timing":[{"text":"Period set by the GRD; injured URDs may ask the GRD to shorten it, and the parties concerned negotiate an acceptable period in good faith (§ 1).","evidenceIds":["e1","e2"]},{"text":"If the adaptations are not made within the period, the GRD gives formal notice by registered letter (§ 4); subject to other agreements between the parties, it may interrupt access if the adaptations have not been made ten working days after notification of that notice (§ 5).","evidenceIds":["e4","e5"]}],"limitations":["Source: the Walloon technical regulation for gas distribution (R.T. GAZ, Walloon government decree of 12 July 2007), archived as walloon-gas-distribution-technical-regulation-2007 (Wallex web text; whether it includes all later amendments was not verified). Binding regional legislation; it prevails over the operator's connection regulation.","Art. 100, § 2 (GRD not liable during the period for damage directly resulting from a URD's non-conformity) and art. 99, § 2 were read as context and are not recorded as claims. How this regime relates to the operator connection regulation (IV.c, IV.k, VIII.c; see lk-0acfdf22-3c6e-4598-9c73-03c32d8da3bb and the sibling successor) was not settled; the R.T. GAZ is the binding instrument.","LR5 improvement 2026-12-12: split from the compound record lk-ae17c398-4419-4c09-a0b3-60d657af0ef7, which two independent blind reviews found joined provisions of two instruments of different authority and recorded R.T. GAZ art. 100 as a condition of the contractual duty, with art. 99, § 1 attached to that duty. This successor holds art. 100 as its own binding obligation with art. 99, § 1 as its exception and adds the § 1 shortening and good-faith negotiation. The original keeps its text, evidence and history.","Research proposition only, not validated, not legal advice and not an executable rule; empty claim arrays do not establish the absence of further conditions, exceptions or deadlines."],"jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-af5a13140ca2359189496037","quote":"Toute installation de l'URD qui n'est pas conforme aux prescriptions du présent R.T.GAZ et dont la non-conformité occasionne des dégâts ou des nuisances aux installations du GRD ou d'un ou plusieurs URD, doit être mise en conformité endéans un délai défini par le GRD en fonction de la nature et de l'ampleur des dégâts ou de la nuisance."},{"id":"e2","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-af5a13140ca2359189496037","quote":"Les URD lésés peuvent intervenir auprès du GRD pour que ce délai soit raccourci. Les parties concernées négocient de bonne foi un délai acceptable."},{"id":"e3","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-ad42a56c0659fab59dd9e1fd","quote":"Les adaptations visées dans le présent article sont à la charge de l'URD, s'il est prouvé que les installations de l'URD sont la cause directe du dégât ou de la nuisance."},{"id":"e4","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-6cd70462400670c5012fb18f","quote":"Si l'URD n'a pas exécuté les adaptations visées dans le présent article dans le délai imposé, le GRD le met en demeure par lettre recommandée."},{"id":"e5","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-f443b0cd4173d649f7cbee85","quote":"Sous réserve d'autres accords entre les parties concernées, le GRD a le droit d'interrompre l'accès, si les adaptations n'ont pas été exécutées dix jours ouvrables après la notification de cette mise en demeure."},{"id":"e6","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-f4a1d964c898aff9ed9a0a95","quote":"Une installation d'un URD antérieure au 1er décembre 2004 et qui ne correspond pas aux prescriptions du présent R.T.GAZ peut être utilisée dans l'état dans lequel elle se trouve, à condition de ne poser aucun problème de sécurité, et dans la mesure où cette non-conformité ne nuit pas effectivement aux installations du GRD ou aux installations et/ou à la qualité de la fourniture de gaz naturel chez un autre URD."},{"id":"e7","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-5cb545f752aeec27fe2d2753","quote":"Le présent arrêté entre en vigueur le jour de sa publication au Moniteur belge"},{"id":"e8","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-5cb545f752aeec27fe2d2753","quote":"M.B. du 21/08/2007, p. 43787"}],"relationships":[{"type":"SPLIT_FROM","target":"lk-ae17c398-4419-4c09-a0b3-60d657af0ef7","evidenceIds":["e1"],"note":"Atomic successor: the binding R.T. GAZ art. 100 regime with its art. 99, § 1 exception."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-08-21","evidenceIds":["e7","e8"],"note":"Art. 202 of the Walloon Government decree of 12 July 2007 (technical regulation for gas distribution) starts the decree on the day of its publication, 21 August 2007. The archived Wallex text shows no amendment of arts. 99 and 100; later changes were not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### foreign-workers-act-1999-recopy-2026-12 p-8f2b641ec1a17d694867de27 (context by lk-24e3a3e8-e539-47f7-9341-dda506ab58ba, lk-a78f2e6e-096e-4f33-a2d5-97ba32b57932, lk-c48bbb15-d70e-41e8-9c09-71df020b3b32)

```text
Art. 12. [1 opgeheven]1
----------
(1)<W 2010-06-06/06, art. 109, 47°, 003; Inwerkingtreding : 01-07-2011>
Art. 12_DUITSTALIGE_GEMEENSCHAP. [1 § 1 - Wordt bestraft hetzij met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6.000 euro of met &#1097;&#1097;n van die straffen alleen, hetzij met een administratieve geldboete van 300 tot 3.000 euro: de werkgever, zijn aangestelde of zijn lasthebber die, in overtreding van deze wet en de uitvoeringsbesluiten ervan, uitgezonderd de normen betreffende de arbeidskaart verstrekt in functie van de bijzondere verblijfstoestand van de betrokkenen, een buitenlandse onderdaan heeft doen of laten werken die niet toegelaten of gemachtigd is om meer dan drie maanden in Belgi&#1099; te verblijven of zich er te vestigen.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
§ 2 - Wordt bestraft hetzij met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6.000 euro of met &#1097;&#1097;n van die straffen alleen, hetzij met een administratieve geldboete van 300 tot 3.000 euro: de werkgever, zijn aangestelde of zijn lasthebber die, in overtreding van deze wet en de uitvoeringsbesluiten ervan, uitgezonderd de normen betreffende de arbeidskaart verstrekt in functie van de bijzondere verblijfstoestand van betrokkenen, die tijdens de tewerkstelling van een onderdaan van een derde land niet:
1&#1040; vooraf heeft nagegaan of laatstgenoemde over een geldige verblijfsvergunning dan wel over een andere machtiging tot verblijf beschikt;
2&#1040; ten minste voor de duur van de tewerkstelling een afschrift of de gegevens van de verblijfsvergunning of een andere machtiging tot verblijf heeft bewaard voor de bevoegde inspectiediensten;
3&#1040; aangifte heeft gedaan van de aanvang en de be&#1099;indiging van zijn tewerkstelling overeenkomstig de wettelijke, decretale en reglementaire bepalingen.
In het geval dat de verblijfsvergunning of de andere machtiging tot verblijf die door de buitenlandse onderdaan wordt voorgelegd een vervalsing is, is de in het eerste lid bedoelde sanctie van toepassing wanneer het bewezen is dat de werkgever op de hoogte was dat dit document een vervalsing was.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
§ 3 - Wordt bestraft hetzij met een strafrechtelijke geldboete van 100 tot 1.000 euro, hetzij met een administratieve geldboete van 50 tot 500 euro: de werkgever, zijn aangestelde of zijn lasthebber die, in overtreding van deze wet en de uitvoeringsmaatregelen ervan, uitgezonderd de normen betreffende de arbeidskaart verstrekt in functie van de bijzondere verblijfstoestand van de betrokkenen:
1&#1040; een buitenlandse onderdaan heeft doen of laten werken:
a) ofwel zonder een arbeidsvergunning te hebben verkregen van de bevoegde overheid en/of zonder dat betrokkene over een arbeidskaart beschikt;
b) ofwel zonder de grenzen van deze arbeidsvergunning en/of arbeidskaart te respecteren;
c) ofwel voor een duur welke de duur van de arbeidsvergunning of van de arbeidskaart overschrijdt;
d) ofwel na de intrekking van de arbeidsvergunning of de arbeidskaart;
2&#1040; de arbeidskaart niet heeft gegeven aan de buitenlandse werknemer of hem die heeft gegeven tegen betaling van een bedrag of vergoeding in welke vorm ook.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
§ 4 - Wordt bestraft hetzij met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6.000 euro of met &#1097;&#1097;n van die straffen alleen, hetzij met een administratieve geldboete van 300 tot 3.000 euro: eenieder die in overtreding van deze wet en de uitvoeringsbesluiten ervan, uitgezonderd de normen betreffende de arbeidskaart verstrekt in functie van de bijzondere verblijfstoestand van betrokkenen:
```

### foreign-workers-act-1999-recopy-2026-12 p-ebf497603a6cd8f44afff39e (cited by lk-24e3a3e8-e539-47f7-9341-dda506ab58ba, lk-a78f2e6e-096e-4f33-a2d5-97ba32b57932, lk-c48bbb15-d70e-41e8-9c09-71df020b3b32)

```text
1&#1040; een buitenlandse onderdaan Belgi&#1099; heeft laten binnenkomen om er te worden tewerkgesteld of daartoe heeft bijgedragen, tenzij de buitenlandse onderdaan in het bezit is van een geldige arbeidskaart en met uitzondering van de buitenlandse onderdaan voor wie de werkgever na diens aankomst in Belgi&#1099; een arbeidsvergunning kan verkrijgen om er te worden tewerkgesteld;
2&#1040; een buitenlandse onderdaan heeft beloofd, tegen betaling van welke vergoeding ook, hetzij een betrekking voor hem te zoeken, hetzij hem een betrekking te bezorgen, hetzij formaliteiten te vervullen met het oog op diens tewerkstelling in Belgi&#1099;;
3&#1040; van een buitenlandse onderdaan een vergoeding in welke vorm ook heeft ge&#1099;ist of aangenomen, hetzij om voor hem een betrekking te zoeken, hetzij om hem een betrekking te bezorgen, hetzij om formaliteiten te vervullen met het oog op diens tewerkstelling in Belgi&#1099;;
4&#1040; als tussenpersoon is opgetreden tussen een buitenlandse onderdaan en een werkgever of de autoriteiten die zijn belast met de toepassing van de bepalingen van deze wet en de uitvoeringsbesluiten ervan of tussen een werkgever en diezelfde autoriteiten, waarbij daden zijn gesteld die hetzij die buitenlandse onderdaan, hetzij de werkgever, hetzij de genoemde autoriteiten op een dwaalspoor kunnen brengen.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
§ 5 - Voor de inbreuken als bedoeld in &#1031; &#1031; 1, 2 en 4, kan de rechter bovendien de veroordeelde het verbod opleggen om gedurende een periode van &#1097;&#1097;n maand tot drie jaar, zelf of via een tussenpersoon, de onderneming of inrichting waar de inbreuk werd begaan geheel of gedeeltelijk uit te baten of er onder gelijk welke hoedanigheid dan ook in dienst te worden genomen.
§ 6 - Voor de inbreuken als bedoeld in &#1031; &#1031; 1, 2 en 4, kan de rechter bovendien, mits hij zijn beslissing ter zake met redenen omkleedt, de gehele of gedeeltelijke sluiting van de onderneming of inrichting waar de inbreuken werden begaan, bevelen voor de duur van &#1097;&#1097;n maand tot drie jaar.
§ 7 - De duur van de straf die wordt uitgesproken met toepassing van &#1031; 5 of &#1031; 6 gaat in vanaf de dag waarop de veroordeelde zijn straf heeft ondergaan of waarop zijn straf verjaard is en, bij voorwaardelijke vrijlating, vanaf de dag van de invrijheidstelling, voor zover deze laatste niet ingetrokken wordt. Ze wordt evenwel van kracht vanaf de dag waarop de veroordeling op tegenspraak of bij verstek definitief is geworden.
§ 8 - De rechter kan de in &#1031; 5 of &#1031; 6 vermelde straffen slechts opleggen wanneer dit noodzakelijk is om de inbreuken te doen stoppen of om te voorkomen dat zij zich herhalen, op voorwaarde dat de veroordeling tot deze straffen in verhouding staat tot het geheel van de betrokken sociaal-economische belangen.
Voor de inbreuken van &#1031; 3 kunnen de in &#1031; 5 of &#1031; 6 vermelde straffen bovendien slechts worden opgelegd voor zover de gezondheid of de veiligheid van personen door deze inbreuken in gevaar wordt gebracht. Deze straffen doen geen afbreuk aan de rechten van derden.
§ 9 - Elke inbreuk op de beschikking van het vonnis of van het arrest waarbij een verbod of sluiting wordt opgelegd met toepassing van &#1031; 1 wordt bestraft met een sanctie vermeld in paragraaf 3.]1
----------
(1)<DDG 2023-03-27/17, art. 100, 015; Inwerkingtreding : 01-07-2023>
Art. 12_WAALS_GEWEST. [1 § 1. Wordt gestraft hetzij met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6.000 euro of met één van die straffen alleen, hetzij met een administratieve geldboete van 300 tot 3.000 euro, de werkgever, zijn aangestelde of zijn lasthebber die, in overtreding van deze wet en de uitvoeringsmaatregelen ervan, uitgezonderd de normen betreffende de arbeidskaart verstrekt in functie van de bijzondere verblijfstoestand van betrokkenen, een buitenlandse onderdaanheeft doen of laten werken die niet toegelaten of gemachtigd is om meer dan drie maanden in België te verblijven of zich er te vestigen.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
§ 2. Wordt gestraft hetzij met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6.000 euro of met één van die straffen alleen, hetzij met een administratieve geldboete van 300 tot 3000 euro, de werkgever, zijn aangestelde of zijn lasthebber die, in overtreding van deze wet en de uitvoeringsmaatregelen ervan, uitgezonderd de normen betreffende de arbeidskaart verstrekt in functie van de bijzondere verblijfstoestand van betrokkenen, die tijdens de tewerkstelling van een onderdaan van een derde land:
1° niet vooraf heeft nagegaan of laatstgenoemde over een geldige verblijfsvergunning dan wel over een andere machtiging tot verblijf beschikt;
2° niet ten minste voor de duur van de tewerkstelling een afschrift of de gegevens van de verblijfsvergunning of een andere machtiging tot verblijf beschikbaar heeft gehouden voor de bevoegde inspectiediensten;
3° die niet aangifte heeft gedaan van de aanvang en de beëindiging van zijn tewerkstelling overeenkomstig de wettelijke en reglementaire bepalingen.
In het geval dat de verblijfsvergunning of de andere machtiging tot verblijf die door de buitenlandse onderdaan wordt voorgelegd een vervalsing is, is de in het eerste lid bedoelde sanctie van toepassing wanneer het bewezen is dat de werkgever op de hoogte was dat dit document een vervalsing was.
```

### foreign-workers-act-1999-recopy-2026-12 p-ede3dbbbe203290b12f48f77 (cited by lk-24e3a3e8-e539-47f7-9341-dda506ab58ba, lk-a78f2e6e-096e-4f33-a2d5-97ba32b57932, lk-c48bbb15-d70e-41e8-9c09-71df020b3b32)

```text
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
§ 3. Wordt bestraft hetzij met een strafrechtelijke geldboete van 100 tot 1.000 euro, hetzij met een administratieve geldboete van 50 tot 500 euro, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met deze wet en haar uitvoeringsmaatregelen, met uitzondering van de normen betreffende de arbeidskaart afgeleverd in het kader van de specifieke verblijfssituatie van de betrokken personen:
1° een buitenlandse onderdaan arbeid heeft doen of laten verrichten ofwel :
a) zonder een arbeidsvergunning te hebben verkregen van de bevoegde overheid en/of die niet over een arbeidskaart beschikt;
b) zonder de grenzen van deze arbeidsvergunning en/of arbeidskaart te respecteren;
c) voor een duur welke de duur van de arbeidsvergunning en van de arbeidskaart overschrijdt;
d) na de intrekking van de arbeidsvergunning of de arbeidskaart;
2° de arbeidsvergunning niet heeft teruggegeven aan de buitenlandse werknemer of hem die heeft bezorgd tegen betaling van een bedrag of vergoeding in welke vorm ook.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
§ 4. Wordt bestraft hetzij met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6.000 euro of één van die straffen alleen, hetzij met een administratieve geldboete van 300 tot 3.000 euro, eenieder die, in strijd met deze wet en haar uitvoeringsmaatregelen, met uitzondering van de normen betreffende de arbeidskaart afgeleverd in het kader van de specifieke verblijfssituatie van de betrokken personen:
1° een buitenlandse onderdaan België heeft laten binnenkomen om er te worden tewerkgesteld of daartoe heeft bijgedragen, tenzij de buitenlandse onderdaan in het bezit is van een geldige arbeidskaart en met uitzondering van de buitenlandse onderdaan voor wie de werkgever na diens aankomst in België een arbeidsvergunning kan verkrijgen om er te worden tewerkgesteld;
2° een buitenlandse onderdaan heeft beloofd, tegen betaling van welke vergoeding ook, hetzij een betrekking voor hem te zoeken, hetzij hem een betrekking te bezorgen, hetzij formaliteiten te vervullen met het oog op diens tewerkstelling in België;
3° van een buitenlandse onderdaan een vergoeding in welke vorm ook heeft geëist of aangenomen, hetzij om voor hem een betrekking te zoeken, hetzij om hem een betrekking te bezorgen, hetzij om formaliteiten te vervullen met het oog op diens tewerkstelling in België;
4° als tussenpersoon is opgetreden tussen een buitenlandse onderdaan en een werkgever of de autoriteiten die zijn belast met de toepassing van de bepalingen van deze wet en haar uitvoeringsmaatregelen, met uitzondering van de normen betreffende de arbeidskaart afgeleverd in het kader van de specifieke verblijfssituatie van de betrokken personen, of nog tussen een werkgever en diezelfde autoriteiten, waarbij daden zijn gesteld die hetzij die buitenlandse onderdaan, hetzij de werkgever, hetzij de genoemde autoriteiten op een dwaalspoor kunnen brengen.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
§ 5. Voor de inbreuken als bedoeld in §§ 1, 2 en 4, kan de rechter bovendien de veroordeelde het verbod opleggen om gedurende een periode van één maand tot drie jaar, zelf of via een tussenpersoon, de onderneming of inrichting waar de inbreuk werd begaan geheel of gedeeltelijk uit te baten of er onder gelijk welke hoedanigheid dan ook in dienst te worden genomen.
§ 6. Voor de inbreuken als bedoeld in §§ 1, 2 en 4, kan de rechter bovendien, mits hij zijn beslissing ter zake met redenen omkleedt, de gehele of gedeeltelijke sluiting van de onderneming of inrichting waar de inbreuken werden begaan, bevelen voor de duur van één maand tot drie jaar.
§ 7. De duur van de straf die wordt uitgesproken met toepassing van § 5 of § 6 gaat in vanaf de dag waarop de veroordeelde zijn straf heeft ondergaan of waarop zijn straf verjaard is en, bij voorwaardelijke vrijlating, vanaf de dag van de invrijheidstelling, voor zover deze laatste niet ingetrokken wordt. De gevolgen zullen evenwel een aanvang nemen zodra de veroordeling op tegenspraak of bij verstek definitief is.
§ 8. De rechter kan de in § 5 of § 6 bedoelde straffen slechts opleggen wanneer dit noodzakelijk is om de inbreuken te doen stoppen of om te voorkomen dat zij zich herhalen, op voorwaarde dat de veroordeling tot deze straffen in verhouding staat tot het geheel van de betrokken sociaal-economische belangen.
Voor de inbreuken van § 3 kunnen de in § 5 of § 6 bedoelde straffen bovendien slechts worden opgelegd voor zover de gezondheid of de veiligheid van personen door deze inbreuken in gevaar wordt gebracht. Deze straffen doen geen afbreuk aan de rechten van derden.
```

### foreign-workers-act-1999-recopy-2026-12 p-a5dbcd0c8a5d9c5ce7dc15e8 (cited by lk-24e3a3e8-e539-47f7-9341-dda506ab58ba, lk-a78f2e6e-096e-4f33-a2d5-97ba32b57932, lk-c48bbb15-d70e-41e8-9c09-71df020b3b32)

```text
§ 9. Elke inbreuk op de beschikking van het vonnis of van het arrest waarbij een verbod of sluiting wordt opgelegd met toepassing van § 5 of § 6 wordt bestraft met een sanctie van § 3.]1
----------
(1)<DWG 2019-02-28/25, art. 113, 013; Inwerkingtreding : 01-07-2019>
Art. 12_VLAAMS_GEWEST. [1 § 1. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt een werkgever, zijn lasthebber of een aangestelde gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van [2 300 tot 3000 euro]2, of met een van die straffen alleen, als hij in strijd met de bepalingen van deze wet en de uitvoeringsbesluiten ervan :
1° een buitenlandse onderdaan arbeid heeft doen of laten verrichten zonder dat hij een arbeidsvergunning heeft verkregen of als de buitenlandse onderdaan niet over een arbeidskaart beschikt;
2° een buitenlandse onderdaan arbeid heeft doen of laten verrichten zonder de grenzen of de voorwaarden van de arbeidsvergunning of arbeidskaart te respecteren;
3° de arbeidskaart niet heeft teruggegeven aan de buitenlandse werknemer of als hij hem die arbeidskaart heeft bezorgd tegen betaling van een bedrag of tegen vergoeding in welke vorm ook.
[2 Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt een werkgever, zijn lasthebber of een aangestelde gestraft met een strafrechtelijke geldboete van 100 euro tot 1000 euro als hij de arbeids- overeenkomst van de buitenlandse onderdaan verbreekt of een betekenisvolle wijziging aan de arbeidsvoorwaarden doorvoert en moedwillig nalaat de bevoegde overheid hiervan schriftelijk te verwittigen.]2
[2 De geldboete die opgelegd wordt met toepassing van het eerste lid, 1° tot en met 3°, en het tweede lid, wordt vermenigvuldigd met het aantal buitenlandse onderdanen op wie de inbreuk betrekking heeft. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.]2
§ 2. In afwijking van artikel 42, 1°, van het Strafwetboek kan de bijzondere verbeurdverklaring, die wordt opgelegd door de rechter, ook worden toegepast op de roerende goederen en op de onroerende goederen door incorporatie of door bestemming, die het voorwerp hebben uitgemaakt van een inbreuk op dit artikel of die gediend hebben tot of bestemd waren voor het plegen van de inbreuk, zelfs als die goederen niet behoren tot de eigendom van de overtreder.]1
----------
(1)<DVR 2016-12-23/67, art. 27, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/17, art. 4, 017; Inwerkingtreding : 10-12-2023>
Art. 12_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
<Opgeheven bij ORD 2024-02-01/18, art. 25, 018; Inwerkingtreding : 01-10-2024>
Art. 12/1_DUITSTALIGE_GEMEENSCHAP. [1 &#1031; 1 - Wordt bestraft hetzij met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 euro tot 6.000 euro of met &#1097;&#1097;n van die straffen alleen, hetzij met een administratieve geldboete van 300 euro tot 3.000 euro: de aannemer, bij ontstentenis van een keten van onderaannemers, of de intermediaire aannemer, in geval van het voorhandenzijn van een dergelijke keten, wanneer hun rechtstreekse onderaannemer een inbreuk bedoeld in artikel 12, &#1031; 2, pleegt.
In afwijking van het eerste lid worden de aannemer en de intermediaire aannemer niet bestraft met &#1097;&#1097;n van de straffen vermeld in het eerste lid, als ze in het bezit zijn van een schriftelijke verklaring waarin hun rechtstreekse onderaannemer bevestigt dat hij geen illegaal verblijvende onderdanen van derde landen tewerkstelt en zal tewerkstellen.
In afwijking van het tweede lid worden de aannemer en de intermediaire aannemer die in het bezit zijn van de schriftelijke verklaring bestraft ofwel met een gevangenisstraf van zes maanden tot drie jaar en met een strafrechtelijke geldboete van 600 euro tot 6.000 euro of met enkel &#1097;&#1097;n van die straffen ofwel met een administratieve geldboete van 300 euro tot 3.000 euro, als ze, voorafgaand aan de inbreuk vermeld in het eerste lid, op de hoogte waren van het feit dat hun rechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de kennisgeving vermeld in artikel 12.2 zijn.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
&#1031; 2 - Wordt bestraft hetzij met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 euro tot 6.000 euro of met &#1097;&#1097;n van die straffen alleen, hetzij met een administratieve geldboete van 300 euro tot 3.000 euro: de hoofdaannemer en de intermediaire aannemer, in geval van het voorhandenzijn van een keten van onderaannemers, wanneer hun onrechtstreekse onderaannemer een inbreuk vermeld in artikel 12, &#1031; 2, pleegt en zij op de hoogte zijn van het feit dat hun onrechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de kennisgeving vermeld in artikel 12.2 zijn.
```

### foreign-workers-act-1999-recopy-2026-12 p-a8838de8ea287504881aafcc (context by lk-24e3a3e8-e539-47f7-9341-dda506ab58ba, lk-a78f2e6e-096e-4f33-a2d5-97ba32b57932, lk-c48bbb15-d70e-41e8-9c09-71df020b3b32)

```text
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
&#1031; 3 - Wordt bestraft met een gevangenisstraf van zes maanden tot drie jaar en met een strafrechtelijke geldboete van 600 tot 6.000 euro of met &#1097;&#1097;n van deze straffen alleen, of met een administratieve geldboete van 300 tot 3.000 euro:
1&#1040; de opdrachtgever, bij ontstentenis van een onderaanneming, wanneer zijn aannemer een van de inbreuken vermeld in artikel 12, &#1031; 2, pleegt, als de opdrachtgever reeds v&#1107;&#1107;r de inbreuk op de hoogte was van het feit dat zijn aannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de kennisgeving vermeld in artikel 12.2 zijn;
2&#1040; de opdrachtgever, bij het voorhandenzijn van een onderaanneming, wanneer de na zijn aannemer rechtstreeks of onrechtstreeks komende onderaannemer een inbreuk als vermeld in artikel 12, &#1031; 2, pleegt, als de opdrachtgever reeds v&#1107;&#1107;r de inbreuk op de hoogte was van het feit dat de na zijn aannemer rechtstreeks of onrechtstreeks komende onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de kennisgeving vermeld in artikel 12.2 zijn.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.]1
----------
(1)<Ingevoegd bij DDG 2023-03-27/17, art. 101, 015; Inwerkingtreding : 01-07-2023>
Art. 12/1_VLAAMS_GEWEST.[1 § 1. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt de werkgever, zijn lasthebber of een aangestelde gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als hij in strijd met de bepalingen van deze wet en de uitvoeringsbesluiten ervan arbeid heeft doen of laten verrichten door een buitenlandse onderdaan die niet is toegelaten of gemachtigd tot een verblijf van meer dan drie maanden of tot vestiging in België.
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
De rechter kan bovendien de straffen, vermeld in artikel 12/5 en 12/6, uitspreken.
§ 2. In afwijking van artikel 42, 1°, van het Strafwetboek kan de bijzondere verbeurdverklaring, die wordt opgelegd door de rechter, ook worden toegepast op de roerende goederen en op de onroerende goederen door incorporatie of door bestemming, die het voorwerp hebben uitgemaakt van een inbreuk op dit artikel of die gediend hebben tot of bestemd waren voor het plegen van de inbreuk, zelfs als die goederen niet behoren tot de eigendom van de overtreder.]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 28, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 8, 016; Inwerkingtreding : 01-01-2024>
Art. 12/1_WAALS_GEWEST. [1 § 1.Wordt bestraft hetzij met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6.000 euro of één van die straffen alleen, hetzij met een administratieve geldboete van 300 tot 3.000 euro, de aannemer, bij ontstentenis van een keten van onderaannemers, of de intermediaire aannemer, in geval van het voorhandenzijn van een dergelijke keten, wanneer hun rechtstreekse onderaannemer een inbreuk bedoeld in artikel 12, § 2, pleegt.
In afwijking van het eerste lid worden de aannemer en de intermediaire aannemer niet bestraft met de straf bedoeld in het eerste lid als ze in het bezit zijn van een schriftelijke verklaring waarin hun rechtstreekse onderaannemer bevestigt dat hij geen illegaal verblijvende onderdanen van derde landen tewerkstelt en zal tewerkstellen.
In afwijking van het tweede lid worden de aannemer en de intermediaire aannemer die in het bezit zijn van de schriftelijke verklaring bestraft ofwel met een gevangenisstraf van zes maanden tot drie jaar en met een strafrechtelijke geldboete van 600 tot 6.000 euro of met enkel één van die straffen ofwel met een administratieve geldboete van 300 tot 3.000 euro, als ze, voorafgaand aan de inbreuk, vermeld in het eerste lid, op de hoogte zijn van het feit dat hun rechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de kennisgeving, vermeld in artikel 49/2 van het Sociaal Strafwetboek, zijn.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
§ 2. Wordt bestraft hetzij met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6.000 euro of één van die straffen alleen, hetzij met een administratieve geldboete van 300 tot 3.000 euro, de hoofdaannemer en de intermediaire aannemer, in geval van het voorhandenzijn van een keten van onderaannemers, wanneer hun onrechtstreekse onderaannemer een inbreuk, vermeld in artikel 12, § 2, op de hoogte is van het feit dat hun onrechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de kennisgeving, vermeld in artikel 49/2 van het Sociaal Strafwetboek, zijn.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
```

### foreign-workers-act-1999-recopy-2026-12 p-86197da7b4d90aaf8448822e (context by lk-24e3a3e8-e539-47f7-9341-dda506ab58ba, lk-6b20fd77-5549-41d7-9344-2cfa2aa9e855, lk-a78f2e6e-096e-4f33-a2d5-97ba32b57932, lk-c48bbb15-d70e-41e8-9c09-71df020b3b32)

```text
Art. 13.[2 Eenieder die zich schuldig maakt aan een misdrijf bedoeld in artikel 175 van het Sociaal Strafwetboek, is hoofdelijk aansprakelijk voor de betaling van de kosten van repatriëring, alsmede van een forfaitaire vergoeding voor de kosten van huisvesting, verblijf en gezondheidszorg van de betrokken buitenlandse werknemers en van de leden van hun gezin die onwettig in België verblijven.]2
De Koning bepaalt jaarlijks [2 deze vergoeding]2 op basis van de gemiddelde kostprijs van twee jaar voordien, aangepast aan het indexcijfer der consumptieprijzen.
Wanneer de minister die de toegang tot het grondgebied, het verblijf, de vestiging en de verwijdering van vreemdelingen tot zijn bevoegdheid heeft, de in het eerste lid bedoelde kosten heeft betaald in de plaats van de persoon die krachtens het eerste lid instaat voor deze kosten, vordert hij van deze persoon bij een ter post aangetekend schrijven de terugbetaling daarvan. Als deze persoon verzuimt het door hem verschuldigde bedrag van de kosten te betalen, draagt de bij dit lid bedoelde minister de invordering van die kosten op aan de administratie van de Belasting over de toegevoegde waarde, der Registratie en Domeinen, die optreedt overeenkomstig artikel 3 van de domaniale wet van 22 december 1949.
De ingevorderde sommen worden in de Schatkist gestort.
De Koning kan de nadere regelen van uitvoering van de bepalingen van dit artikel vastleggen.
----------
(1)<W 2010-06-06/06, art. 90, 003; Inwerkingtreding : 01-07-2011>
(2)<W 2013-02-11/13, art. 15, 004; Inwerkingtreding : 04-03-2013>
Art. 13_DUITSTALIGE_GEMEENSCHAP. [2 Eenieder die zich schuldig maakt aan een misdrijf bedoeld in artikel 175 van het Sociaal Strafwetboek, is hoofdelijk aansprakelijk voor de betaling van de kosten van repatriëring, alsmede van een forfaitaire vergoeding voor de kosten van huisvesting, verblijf en gezondheidszorg van de betrokken buitenlandse werknemers en van de leden van hun gezin die onwettig in België verblijven.]2
[3 De Regering]3 bepaalt jaarlijks [2 deze vergoeding]2 op basis van de gemiddelde kostprijs van twee jaar voordien, aangepast aan het indexcijfer der consumptieprijzen.
Wanneer de minister die de toegang tot het grondgebied, het verblijf, de vestiging en de verwijdering van vreemdelingen tot zijn bevoegdheid heeft, de in het eerste lid bedoelde kosten heeft betaald in de plaats van de persoon die krachtens het eerste lid instaat voor deze kosten, vordert hij van deze persoon bij een ter post aangetekend schrijven de terugbetaling daarvan. Als deze persoon verzuimt het door hem verschuldigde bedrag van de kosten te betalen, draagt de bij dit lid bedoelde minister de invordering van die kosten op aan de administratie van de Belasting over de toegevoegde waarde, der Registratie en Domeinen, die optreedt overeenkomstig artikel 3 van de domaniale wet van 22 december 1949.
De ingevorderde sommen worden in de Schatkist gestort.
[3 De Regering]3 kan de nadere regelen van uitvoering van de bepalingen van dit artikel vastleggen.
----------
(1)<W 2010-06-06/06, art. 90, 003; Inwerkingtreding : 01-07-2011>
(2)<W 2013-02-11/13, art. 15, 004; Inwerkingtreding : 04-03-2013>
(3)<DDG 2016-04-25/10, art. 40, 006; Inwerkingtreding : 01-01-2016>
```

### foreign-workers-act-1999-recopy-2026-12 p-c857e2895f30e7eb51a8ef94 (cited by lk-24e3a3e8-e539-47f7-9341-dda506ab58ba, lk-6b20fd77-5549-41d7-9344-2cfa2aa9e855, lk-a78f2e6e-096e-4f33-a2d5-97ba32b57932, lk-c48bbb15-d70e-41e8-9c09-71df020b3b32)

```text
Art. 14.[1 opgeheven]1
----------
(1)<W 2010-06-06/06, art. 109, 47°, 003; Inwerkingtreding : 01-07-2011>
Art. 14_DUITSTALIGE_GEMEENSCHAP. [1 Hoofdstuk 5 van het decreet van 27 maart 2023 betreffende de controle en de procedure voor het opleggen van administratieve geldboeten in het kader van het tewerkstellingsbeleid is van toepassing op de administratieve geldboeten vermeld in de artikelen 12 en 12.1.]1
----------
(1)<DDG 2023-03-27/17, art. 103, 015; Inwerkingtreding : 01-07-2023>
Art. 14_WAALS_GEWEST. [1 De bepalingen van hoofdstuk 9 van het decreet van 28 februari 2019 betreffende de controle van de wetgevingen en reglementeringen inzake het economisch beleid, het tewerkstellingsbeleid en het wetenschappelijk onderzoek alsook de invoering van administratieve geldboeten toepasselijk in geval van inbreuk op deze wetgevingen en reglementeringen zijn van toepassing op de administratieve geldboeten bepaald bij dit hoofdstuk.]1
----------
(1)<DWG 2019-02-28/25, art. 115, 013; Inwerkingtreding : 01-07-2019>
Art. 14_VLAAMS_GEWEST. [1In geval van herhaling binnen vijf jaar kan de maximale straf, vermeld in artikel 12 tot en met 12/4, op het dubbele van het maximum worden gebracht.]1
----------
(1)<DVR 2016-12-23/67, art. 35, 009; Inwerkingtreding : 01-01-2017>
Art. 14_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
<Opgeheven bij ORD 2024-02-01/18, art. 25, 018; Inwerkingtreding : 01-10-2024>
```

### foreign-workers-act-1999-recopy-2026-12 p-c2c756c4b11dc76feb528d18 (context by lk-24e3a3e8-e539-47f7-9341-dda506ab58ba, lk-6b20fd77-5549-41d7-9344-2cfa2aa9e855, lk-a78f2e6e-096e-4f33-a2d5-97ba32b57932, lk-c48bbb15-d70e-41e8-9c09-71df020b3b32)

```text
Art. 15.[1 opgeheven]1
----------
(1)<W 2010-06-06/06, art. 109, 47°, 003; Inwerkingtreding : 01-07-2011>
Art. 15_WAALS_GEWEST. [1 In overeenstemming met artikel 17, § 2, van richtlijn 2014/36/EU van 26 februari 2014 betreffende de voorwaarden voor toegang en verblijf van onderdanen van derde landen met het oog op tewerkstelling als seizoenarbeider, dient de werkgever, indien de vergunning met het oog op seizoenarbeid is ingetrokken overeenkomstig voor de betaling van een vergoeding te zorgen aan de seizoenarbeider volgens de bepalingen vastgesteld door de Regering. De aansprakelijkheid dekt iedere verplichting die de werkgever niet heeft nageleefd en die hij had moeten nakomen indien de vergunning met het oog op seizoenarbeid niet was ingetrokken.]1
----------
(1)<DWG 2019-02-28/25, art. 116, 013; Inwerkingtreding : 01-07-2019>
Art. 15_VLAAMS_GEWEST.[1 De werkgever is burgerrechtelijk aansprakelijk voor de betaling van de geldboetes waartoe zijn lasthebbers of aangestelden zijn veroordeeld.]1
----------
(1)<DVR 2016-12-23/67, art. 36, 009; Inwerkingtreding : 01-01-2017>
```

### special-act-institutional-reform-1980-08-08 p-dab5007acdd555dfc8cf9560 (context by lk-24e3a3e8-e539-47f7-9341-dda506ab58ba, lk-a78f2e6e-096e-4f33-a2d5-97ba32b57932, lk-c48bbb15-d70e-41e8-9c09-71df020b3b32)

```text
Art. 10. De decreten kunnen rechtsbepalingen bevatten in aangelegenheden waarvoor de Raden niet bevoegd zijn, voor zover die bepalingen (noodzakelijk) zijn voor de uitoefening van hun bevoegdheid. <W 1988-08-08/30, art. 8, 002; Inwerkingtreding : 1989-01-01>
```

### special-act-institutional-reform-1980-08-08 p-7b56c866e068f62df50747eb (cited by lk-24e3a3e8-e539-47f7-9341-dda506ab58ba, lk-a78f2e6e-096e-4f33-a2d5-97ba32b57932, lk-c48bbb15-d70e-41e8-9c09-71df020b3b32)

```text
Art. 11. <W 1993-07-16/30, art. 5, 006; Inwerkingtreding : 1993-07-30> Binnen de grenzen van de bevoegdheden van de Gemeenschappen en de Gewesten kunnen de decreten de niet-naleving van hun bepalingen strafbaar stellen en de straffen wegens die niet-naleving bepalen; de bepalingen van Boek I van het Strafwetboek zijn hierop van toepassing, behoudens de uitzonderingen die voor bijzondere inbreuken door een decreet kunnen worden gesteld.
Het eensluidend advies van de Ministerraad is vereist voor iedere beraadslaging in de Gemeenschaps- of Gewestregering over een voorontwerp van decreet waarin een straf of een strafbaarstelling is opgenomen waarin Boek I van het Strafwetboek niet voorziet.
Binnen de grenzen vermeld in het eerste lid, kunnen de decreten :
1° de hoedanigheid van agent of officier van gerechtelijke politie toekennen aan de beëdigde ambtenaren van de Gemeenschaps- of Gewestregering of van instellingen die onder het gezag of het toezicht van de Gemeenschaps- of Gewestregering ressorteren;
2° de bewijskracht regelen van processen-verbaal;
3° de gevallen bepalen waarin een huiszoeking kan plaatshebben.
```

### special-act-institutional-reform-1980-08-08 p-c22e3b59151beee3b2beeb62 (context by lk-24e3a3e8-e539-47f7-9341-dda506ab58ba, lk-a78f2e6e-096e-4f33-a2d5-97ba32b57932, lk-c48bbb15-d70e-41e8-9c09-71df020b3b32)

```text
Art. 11bis. [1 Indien het daartoe aangewezen lid van de gemeenschaps- of gewestregering de in artikel 151, § 1, eerste lid, van de Grondwet bedoelde minister verzoekt om vervolgingen te bevelen, beveelt hij deze vervolgingen zonder verwijl en zendt hij het verzoek over aan het openbaar ministerie.
Voor de aangelegenheden die onder hun bevoegdheden vallen, nemen de regeringen van de gemeenschappen en de gewesten, elk wat hen betreft, deel aan de uitwerking van de bindende richtlijnen van het strafrechtelijk beleid, met inbegrip van die van het opsporings- en vervolgingsbeleid, alsook aan de uitwerking van de Kadernota Integrale veiligheid en het Nationaal Veiligheidsplan.
De gemeenschappen en de gewesten nemen, voor de aangelegenheden die tot hun bevoegdheid behoren, deel aan de vergaderingen van het College van procureurs-generaal, met inbegrip van de prioritisering van de richtlijnen van het strafrechtelijk beleid in het algemeen.]1
----------
(1)<Ingevoegd bij W 2014-01-06/54, art. 38, 046; Inwerkingtreding : 01-07-2014>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-99df833b74d2e002d6d4276e (context by lk-24e3a3e8-e539-47f7-9341-dda506ab58ba, lk-6b20fd77-5549-41d7-9344-2cfa2aa9e855, lk-a78f2e6e-096e-4f33-a2d5-97ba32b57932, lk-c48bbb15-d70e-41e8-9c09-71df020b3b32, lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 76. Gevolgen van de veroordelingen uitgesproken in een andere lidstaat van de Europese Unie
De veroordelingen uitgesproken door de strafgerechten van een andere lidstaat van de Europese Unie worden in aanmerking genomen onder dezelfde voorwaarden als de veroordelingen uitgesproken door de Belgische strafgerechten en hebben dezelfde rechtsgevolgen als deze veroordelingen. Indien de wet bepaalde vereisten stelt aan de door deze veroordeling opgelegde straf, wordt elke gelijkwaardige straf in aanmerking genomen.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-9a6e1377e8647755f16c613a (cited by lk-24e3a3e8-e539-47f7-9341-dda506ab58ba, lk-6b20fd77-5549-41d7-9344-2cfa2aa9e855, lk-a78f2e6e-096e-4f33-a2d5-97ba32b57932, lk-c48bbb15-d70e-41e8-9c09-71df020b3b32, lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 77. Toepassing van de bepalingen van dit boek op boek II en de bijzondere wetten
Bij gebreke van andersluidende bepalingen in boek II en in de bijzondere wetten en verordeningen, worden de bepalingen van dit boek toegepast op de misdrijven die bij boek II alsook bij die bijzondere wetten en verordeningen strafbaar zijn gesteld.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-2c025f9cf55afa75c207eb8e (cited by lk-24e3a3e8-e539-47f7-9341-dda506ab58ba, lk-6b20fd77-5549-41d7-9344-2cfa2aa9e855, lk-a78f2e6e-096e-4f33-a2d5-97ba32b57932, lk-c48bbb15-d70e-41e8-9c09-71df020b3b32, lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 78. Omzetting en bepaling van de strafmaat in bijzondere wetten die geen strafniveau bepalen
§ 1. Indien de hoofdstraf in de bijzondere strafwet of in de uitvoering van de bijzondere strafwetten niet is omschreven als een straf van niveau 1 tot 8, moet de in de wet bepaalde straf als volgt worden gelezen:
1° indien het maximum van de hoofdstraf bestaat uit levenslange opsluiting of levenslange hechtenis, moet dit worden gelezen als een straf van niveau 8;
2° indien het maximum van de hoofdstraf bestaat uit meer dan twintig jaar opsluiting of hechtenis tot ten hoogste dertig jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 7;
3° indien het maximum van de hoofdstraf bestaat uit meer dan vijftien jaar opsluiting of hechtenis tot ten hoogste twintig jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 5;
4° indien het maximum van de hoofdstraf bestaat uit meer dan tien jaar opsluiting of hechtenis tot ten hoogste vijftien jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 4;
5° indien het maximum van de hoofdstraf bestaat uit vijf jaar opsluiting of hechtenis tot ten hoogste tien jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 3;
6° indien het maximum van de hoofdstraf bestaat uit meer dan drie jaar gevangenisstraf tot ten hoogste vijf jaar gevangenisstraf, moet dit worden gelezen als een straf van niveau 3;
7° indien het maximum van de hoofdstraf bestaat uit een jaar gevangenisstraf tot ten hoogste drie jaar gevangenisstraf, moet dit worden gelezen als een straf van niveau 2;
8° indien het maximum van de hoofdstraf bestaat uit acht dagen gevangenisstraf tot ten hoogste twaalf maanden gevangenisstraf, moet dit worden gelezen als een straf van niveau 1;
9° indien het maximum van de hoofdstraf bestaat uit een geldboete van meer dan 25 euro, moet dit worden gelezen als een straf van niveau 1.
In afwijking van artikel 36, achtste lid, 1°, en artikel 38, negende lid, 1°, bestaat het minimale en maximale bedrag van de geldboete uit het bedrag dat in de bijzondere strafwet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek. In dat laatste geval wordt het bedrag van de geldboete verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen zoals bepaald in artikel 1 van de wet van 5 maart 1952 betreffende de opdécimes op de strafrechtelijke geldboeten.
Indien het maximum van de hoofdstraf bestaat uit een gevangenisstraf van ten hoogste zeven dagen of een geldboete van ten hoogste 25 euro, moet de strafbaarstelling als opgeheven worden beschouwd.
§ 2. Indien naast de hoofdstraffen bedoeld in paragraaf 1, eerste lid, 1° tot 8°, de bijzondere wet voorziet in een geldboete als bijkomende straf, bestaat het minimale en maximale bedrag van de geldboete, in afwijking van artikel 52, § 1, uit het bedrag dat in de bijzondere wet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek. In dat laatste geval wordt het bedrag van de geldboete dat in de bijzondere wet respectievelijk is bepaald, verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen zoals bepaald in artikel 1 van de wet van 5 maart 1952 betreffende de opdécimes op de strafrechtelijke geldboeten.
§ 3. De poging tot het plegen van het misdrijf bestraft met een straf bedoeld in paragraaf 1, eerste lid, 6° tot 9°, is niet strafbaar.
§ 4. Behoudens indien de bijzondere strafwet een bepaling bevat die hoofdstuk VII van boek 1 van het Strafwetboek van 8 juni 1867 van toepassing verklaart, is artikel 19 niet van toepassing op de misdrijven bestraft met een straf omschreven in paragraaf 1, eerste lid, 1° tot 8°.
§ 5. Behoudens indien de bijzondere strafwet een bepaling bevat die artikel 85 van het Strafwetboek van 8 juni 1867 van toepassing verklaart, kunnen geen verzachtende omstandigheden worden aangenomen voor de misdrijven bestraft met een straf bedoeld in paragraaf 1, eerste lid, 6° tot 9°.
§ 6. Bij de keuze van de straf en de strafmaat binnen het na de toepassing van deze bepaling verkregen strafniveau legt de rechter geen zwaardere straf op dan diegene die in de bijzondere strafwet is bepaald.
§ 7. Indien de bijzondere strafwet verwijst naar "misdaden", zonder dat hierbij enige verwijzing wordt gemaakt naar een concrete strafmaat, moet dit worden gelezen als "misdrijven waarop een straf van niveau 4, 5, 6, 7 of 8 is gesteld".
Indien de bijzondere strafwet verwijst naar "wanbedrijven", zonder dat hierbij enige verwijzing wordt gemaakt naar een concrete strafmaat, moet dit worden gelezen als "misdrijven waarop een straf van niveau 1, 2 of 3 is gesteld".
```

### criminal-code-book-1-introduction-act-2024-02-29 p-106075a4d6f6db30207f0222 (context by lk-24e3a3e8-e539-47f7-9341-dda506ab58ba, lk-6b20fd77-5549-41d7-9344-2cfa2aa9e855, lk-a78f2e6e-096e-4f33-a2d5-97ba32b57932, lk-c48bbb15-d70e-41e8-9c09-71df020b3b32)

```text
§ 8. Behoudens indien de wet anders bepaalt, moet in de wettelijke bepalingen die voor hun toepassing verwijzen naar een strafdrempel van een gevangenisstraf van minimum een jaar, deze verwijzing worden gelezen als een verwijzing naar een gevangenisstraf van niveau 2, bepaald door artikel 36."
HOOFDSTUK 3. - Wijzigingsbepalingen
Afdeling 1.
<Opgeheven bij W 2026-03-16/08, art. 125, 003; Inwerkingtreding : 31-08-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-fb028193f1b787890a08092b (context by lk-24e3a3e8-e539-47f7-9341-dda506ab58ba, lk-6b20fd77-5549-41d7-9344-2cfa2aa9e855, lk-a78f2e6e-096e-4f33-a2d5-97ba32b57932, lk-c48bbb15-d70e-41e8-9c09-71df020b3b32, lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 37/1. [1 De verjaring van de bijzondere verbeurdverklaringen, die in kracht van gewijsde zijn getreden voor de inwerkingtreding van deze wet en niet zijn verjaard voor die datum, blijft onderworpen aan de bepalingen van het Strafwetboek van 6 juni 1867, die van kracht waren voor de inwerkingtreding van deze wet.]1
----------
(1)<Ingevoegd bij W 2026-03-30/02, art. 106, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-f0803676ea34e8a468ce19c1 (cited by lk-24e3a3e8-e539-47f7-9341-dda506ab58ba, lk-6b20fd77-5549-41d7-9344-2cfa2aa9e855, lk-a78f2e6e-096e-4f33-a2d5-97ba32b57932, lk-c48bbb15-d70e-41e8-9c09-71df020b3b32, lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 38.Deze wet treedt in werking [1 op 1 september 2026]1, met uitzondering van de artikelen 42 en 46 van het Strafwetboek [2 ...]2 die in werking treden op 1 januari 2035 [3 en met uitzondering van artikelen 47, zesde lid, 48, vierde lid, 49, zesde lid, en 57, derde lid, van het Strafwetboek, die in werking treden op een door de Koning te bepalen datum en uiterlijk op 30 juni 2029]3.
De Koning kan voor de artikelen 42 en 46 van het Strafwetboek en artikel 25 van deze wet een datum van inwerkingtreding bepalen voorafgaand aan de datum vermeld in het eerste lid.
----------
(1)<W 2026-03-30/01, art. 252, 002; Inwerkingtreding : 03-04-2026>
(2)<W 2026-03-16/08, art. 25, 003; Inwerkingtreding : 01-09-2026>
(3)<W 2026-03-30/02, art. 107, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-c6839a807225a75185772b38 (context by lk-24e3a3e8-e539-47f7-9341-dda506ab58ba, lk-6b20fd77-5549-41d7-9344-2cfa2aa9e855, lk-a78f2e6e-096e-4f33-a2d5-97ba32b57932, lk-c48bbb15-d70e-41e8-9c09-71df020b3b32, lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-3374 (2023-2024) Integraal verslag: 22 februari 2024.
```

### criminal-surcharges-act-1952-03-05 p-89eb1a6ac3e921f13e3a70a0 (context by lk-24e3a3e8-e539-47f7-9341-dda506ab58ba, lk-6b20fd77-5549-41d7-9344-2cfa2aa9e855, lk-a78f2e6e-096e-4f33-a2d5-97ba32b57932, lk-c48bbb15-d70e-41e8-9c09-71df020b3b32, lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Tekst
```

### criminal-surcharges-act-1952-03-05 p-ffcd467d4bd7204ab2e43494 (cited by lk-24e3a3e8-e539-47f7-9341-dda506ab58ba, lk-6b20fd77-5549-41d7-9344-2cfa2aa9e855, lk-a78f2e6e-096e-4f33-a2d5-97ba32b57932, lk-c48bbb15-d70e-41e8-9c09-71df020b3b32, lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Artikel 1.Het bedrag der strafrechtelijke geldboeten uitgesproken door de hoven en rechtbanken krachtens het Strafwetboek en de bijzondere, zelfs van na deze wet daterende wetten en reglementen, wordt met [3 2,5 opdecimes]3 verhoogd, zonder dat die verhoging het juridisch karakter van die boeten wijzigt. <W 2000-06-26/42, art. 4, 006; Inwerkingtreding : 01-01-2002> <W 2003-02-07/38, art. 36, 007; Inwerkingtreding : 01-03-2004>
De hoven en rechtbanken stellen in hun arresten of vonnissen vast, dat de geldboeten ten laste van de beklaagde uitgesproken bij toepassing van het Strafwetboek, [3 wetten en]3 van de bijzondere reglementen, met [3 2,5 opdecimes]3 is verhoogd bij toepassing van deze wet; tevens wordt het uit die verhoging voortvloeiende cijfer vermeld. <W 2000-06-26/42, art. 4, 006; Inwerkingtreding : 01-01-2002> <W 2003-02-07/38, art. 36, 007; Inwerkingtreding : 01-03-2004>
[3 Voor de bijzondere wetten en reglementen die geen strafniveau bepalen, is artikel 78, § 1, tweede lid, van het Strafwetboek van 29 februari 2024 van toepassing.]3
De opdecimes worden terzelfdertijd en door dezelfde middelen als de hoofdsom geïnd, overeenkomstig de wet en het vonnis van veroordeling.
(NOTA : de opdecimes werden in het veleden verhoogd als volgt :
- 190 opdecimes bij W 1952-03-05/30, Inwerkingtreding : 13-04-1952 (oorspronkelijk aantal)
- 290 opdecimes bij W 22-12-1969, art. 1, Inwerkingtreding : 10-01-1970
- 390 opdecimes bij W 25-06-1975, art. 1, Inwerkingtreding : 03-08-1975
- 590 opdecimes bij W 02-07-1981, art. 36, Inwerkingtreding : 08-07-1981
- 790 opdecimes bij W 1989-12-22/31, art. 326, Inwerkingtreding : 09-01-1990
- 890 opdecimes bij W 1991-07-20/30, art. 48, Inwerkingtreding : 11-07-1991
- 990 opdecimes bij W 1996-06-26/30, art. 162, Inwerkingtreding : 10-07-1992
- 1490 opdecimes bij W 1993-12-24/33, art. 1, 1°, Inwerkingtreding : 01-01-1994)
----------
(1)<W 2016-12-25/01, art. 59, 010; Inwerkingtreding : 01-01-2017>
(2)<W 2025-12-19/18, art. 2, 011; Inwerkingtreding : 01-02-2026>
(3)<W 2026-03-16/16, art. 2, 012; Inwerkingtreding : 01-09-2026>
```

### criminal-surcharges-act-1952-03-05 p-6d0586e79d3bb6823797130b (context by lk-24e3a3e8-e539-47f7-9341-dda506ab58ba, lk-6b20fd77-5549-41d7-9344-2cfa2aa9e855, lk-a78f2e6e-096e-4f33-a2d5-97ba32b57932, lk-c48bbb15-d70e-41e8-9c09-71df020b3b32, lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 1bis. [1 opgeheven]1
----------
(1)<W 2010-06-06/06, art. 109, 13°, 008; Inwerkingtreding : 01-07-2011>
```

### foreign-workers-act-1999-recopy-2026-12 p-9e76b93edec94ee440358e3d (context by lk-6b20fd77-5549-41d7-9344-2cfa2aa9e855)

```text
§ 3. Met een gevangenisstraf van zes maanden tot drie jaar en met een strafrechtelijke geldboete van 600 tot 1.000 euro of met één van deze straffen alleen, of met een administratieve geldboete van 300 tot 3.000 euro worden gestraft:
1° de opdrachtgever, bij ontstentenis van een onderaanneming, wanneer zijn aannemer een van de inbreuken, vermeld in artikel 12, § 2, pleegt, als de opdrachtgever, voorafgaand aan de door hem gepleegde inbreuk, op de hoogte is van het feit dat zijn aannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de kennisgeving, vermeld in artikel 49/2 van het Sociaal Strafwetboek, zijn;
2° de opdrachtgever, bij het voorhandenzijn van een onderaanneming, wanneer de na zijn aannemer rechtstreeks of onrechtstreeks komende onderaannemer een inbreuk als vermeld in artikel 12, § 2, pleegt, als de opdrachtgever, voorafgaand aan de door hem gepleegde inbreuk, op de hoogte is van het feit dat de na zijn aannemer rechtstreeks of onrechtstreeks komende onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de kennisgeving, vermeld in artikel 49/2 van het Sociaal Strafwetboek, zijn.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.]1
----------
(1)<Ingevoegd bij DWG 2019-02-28/25, art. 114, 013; Inwerkingtreding : 01-07-2019>
Art. 12/2_VLAAMS_GEWEST.[1 § 1. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt de werkgever, zijn lasthebber of een aangestelde gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als hij in strijd met de bepalingen van deze wet en de uitvoeringsbesluiten ervan op het ogenblik van de tewerkstelling van een onderdaan van een derde land :
1° niet vooraf nagegaan heeft of die over een geldige verblijfsvergunning of een andere machtiging tot verblijf beschikt;
2° niet, ten minste voor de duur van de tewerkstelling, een afschrift of de gegevens van zijn verblijfsvergunning of van zijn andere machtiging tot verblijf beschikbaar gehouden heeft voor de bevoegde inspectiediensten.
Als de verblijfsvergunning of de andere machtiging tot verblijf die de buitenlandse onderdaan voorlegt, een vervalsing is, is de sanctie, vermeld in het eerste lid, van toepassing als de werkgever ervan op de hoogte was dat het document vervalst was.
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
De rechter kan bovendien de straffen, vermeld in artikel 12/5 en 12/6, uitspreken.
§ 2. In afwijking van artikel 42, 1°, van het Strafwetboek kan de bijzondere verbeurdverklaring, die wordt opgelegd door de rechter, ook worden toegepast op de roerende goederen en op de onroerende goederen door incorporatie of door bestemming, die het voorwerp hebben uitgemaakt van een inbreuk op dit artikel of die gediend hebben tot of bestemd waren voor het plegen van de inbreuk, zelfs als die goederen niet behoren tot de eigendom van de overtreder.]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 29, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 9, 016; Inwerkingtreding : 01-01-2024>
Art. 12/2_DUITSTALIGE_GEMEENSCHAP. [1 De sociaal inspecteurs kunnen de aannemers bedoeld in de artikelen 35/9 en 35/10 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, schriftelijk in kennis stellen van de omstandigheid dat hun rechtstreekse of onrechtstreekse onderaannemer, een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt.
De sociaal inspecteurs kunnen de opdrachtgevers bedoeld in artikel 35/11 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, schriftelijk in kennis stellen van de omstandigheid dat hun aannemer of onderaannemer, een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt.
Deze kennisgeving vermeldt:
1&#1040; het aantal en de identiteit van de illegaal verblijvende onderdanen van derde landen waarvan de inspectie heeft vastgesteld dat zij prestaties hebben geleverd in het raam van de activiteiten die de bestemmeling van de kennisgeving laat uitvoeren;
```

### foreign-workers-act-1999-recopy-2026-12 p-171dfe97c465ce2b81781add (cited by lk-6b20fd77-5549-41d7-9344-2cfa2aa9e855)

```text
2&#1040; de identiteit en het adres van de werkgever die de illegaal verblijvende onderdanen van derde landen bedoeld in 1&#1040; heeft tewerkgesteld;
3&#1040; de plaats waar de illegaal verblijvende onderdanen van derde landen de prestaties bedoeld in 1&#1040; hebben geleverd;
4&#1040; de identiteit en het adres van de bestemmeling van de kennisgeving.
Een afschrift van deze kennisgeving wordt door de sociaal inspecteurs overgezonden aan de werkgever die de illegaal verblijvende onderdanen van derde landen bedoeld in het derde lid, 1&#1040;, heeft tewerkgesteld.]1
----------
(1)<Ingevoegd bij DDG 2023-03-27/17, art. 102, 015; Inwerkingtreding : 01-07-2023>
Art. 12/3_VLAAMS_GEWEST. [1 § 1. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek worden personen gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als ze [3 ...]3 :
1° een buitenlandse onderdaan België hebben laten binnenkomen om er te worden tewerkgesteld, of daaraan hebben bijgedragen, tenzij de buitenlandse onderdaan in het bezit is van een geldige arbeidskaart en met uitzondering van een buitenlandse onderdaan voor wie de werkgever na zijn aankomst in België een arbeidsvergunning kan verkrijgen om er te worden tewerkgesteld;
2° een buitenlandse onderdaan hebben beloofd, tegen betaling van welke vergoeding ook, hetzij een betrekking voor hem te zoeken, hetzij hem een betrekking te bezorgen, hetzij formaliteiten te vervullen voor zijn tewerkstelling in België;
3° van een buitenlandse onderdaan een vergoeding in welke vorm ook hebben [3 gevraagd]3 of aangenomen, hetzij om voor hem een betrekking te zoeken, hetzij om hem een betrekking te bezorgen, hetzij om formaliteiten te vervullen voor zijn tewerkstelling in België;
4° [5 zijn opgetreden tussen de volgende personen en autoriteiten en er daden zijn gesteld die die personen of autoriteiten op een dwaalspoor kunnen brengen:
a) een buitenlandse onderdaan en een werkgever;
b) een buitenlandse onderdaan en de autoriteiten die zijn belast met de toepassing van deze wet of de uitvoeringsbesluiten ervan of met de controle en het toezicht op deze wet of de uitvoeringsbesluiten ervan;
c) een werkgever en de autoriteiten, vermeld in punt b)]5.
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
De rechter kan bovendien de straffen, vermeld in artikel 12/5 en 12/6, uitspreken.
§ 2. In afwijking van artikel 42, 1°, van het Strafwetboek kan de bijzondere verbeurdverklaring, die wordt opgelegd door de rechter, ook worden toegepast op de roerende goederen en op de onroerende goederen door incorporatie of door bestemming, die het voorwerp hebben uitgemaakt van een inbreuk op dit artikel of die gediend hebben tot of bestemd waren voor het plegen van de inbreuk, zelfs als die goederen niet behoren tot de eigendom van de overtreder.]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 30, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 10, 016; Inwerkingtreding : 01-01-2024>
```

### foreign-workers-act-1999-recopy-2026-12 p-641e02ebc1b9fee0abafb6a3 (context by lk-6b20fd77-5549-41d7-9344-2cfa2aa9e855)

```text
(3)<DVR 2023-10-27/17, art. 5, 017; Inwerkingtreding : 10-12-2023>
(4)<DVR 2024-04-19/46, art. 22, 019; Inwerkingtreding : 01-08-2024>
(5)<DVR 2025-06-27/09, art. 2, 021; Inwerkingtreding : 26-07-2025>
Art. 12/3_DUITSTALIGE_GEMEENSCHAP. [1 Wordt bestraft hetzij met een strafrechtelijke geldboete van 50 tot 500 euro hetzij met een administratieve geldboete van 25 tot 250 euro, de werkgever, zijn aangestelde of zijn lasthebber die wettelijk verplicht is een woning ter beschikking te stellen van de werknemer of die deze verplichting zelf is aangegaan in het kader van de arbeidsovereenkomst, en die zich niet houdt aan de wettelijke verplichtingen die daarop van toepassing zijn.]1
----------
(1)<Ingevoegd bij DDG 2023-12-14/58, art. 72, 020; Inwerkingtreding : 16-04-2024>
Art. 12/4_VLAAMS_GEWEST.[1 § 1. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt een aannemer, buiten het kader van een keten van onderaannemers, of een intermediaire aannemer, in het kader van een dergelijke keten, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als zijn rechtstreekse onderaannemer een inbreuk als vermeld in [3 artikel 12/1, § 1, en artikel 12/2 van deze wet en artikel 22, 1°, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt.
[3 In afwijking van het eerste lid worden de aannemer en de intermediaire aannemer niet bestraft als aan al de volgende voorwaarden is voldaan:
1° de aannemer en de intermediaire aannemer hebben een schriftelijke verklaring waarin hun rechtstreekse onderaannemer bevestigt dat hij geen illegaal verblijvende onderdanen van derde landen tewerkstelt en zal tewerkstellen of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in België;
2° de aannemer en de intermediaire aannemer betrachten bij de aanstelling van hun rechtstreekse onderaannemer de gepaste zorgvuldigheid om te voorkomen dat hun rechtstreekse onderaannemer illegaal verblijvende onderdanen van derde landen tewerkstelt of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in België.
Om te voldoen aan de voorwaarde, vermeld in het tweede lid, 2°, laten de aannemer en de intermediaire aannemer de volgende categorieën van gegevens aanbrengen door de rechtstreekse onderaannemer:
1° de identificatie- en de contactgegevens van de rechtstreekse onderaannemer;
2° de persoonlijke gegevens, de gegevens over de verblijfsrechtelijke situatie en de gegevens over de tewerkstelling van de buitenlandse werknemers en buitenlandse zelfstandigen van de rechtstreekse onderaannemer.
De Vlaamse Regering bepaalt de concrete gegevens die moeten worden aangebracht, overeenkomstig het derde lid, en de nadere modaliteiten van het opvragen ervan.
In het tweede en het derde lid wordt verstaan onder buitenlandse zelfstandigen: buitenlandse onderdanen als vermeld in artikel 2, 3°, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen, die een zelfstandige beroepsactiviteit uitoefenen als vermeld in artikel 2, 8°, van het voormelde decreet.]3
[3 Om te voldoen aan de voorwaarde, vermeld in het tweede lid, 2°, spreken de aannemer en de intermediaire aannemer hun rechtstreekse onderaannemer aan als blijkt dat de gegevens, vermeld in het derde lid, niet aanwezig zijn en verzoeken zij hem om deze alsnog aan te brengen. Als de rechtstreekse onderaannemer niet ingaat op het verzoek om de informatiegegevens aan te brengen, brengen de aannemer en de intermediaire aannemer de sociaalrechtelijk inspecteurs daarvan onmiddellijk op de hoogte.
De aannemer en de intermediaire aannemer die voldoen aan de voorwaarden, vermeld in het tweede lid, 1° en 2°, en in het zesde lid, worden toch bestraft als ze voorafgaand aan de inbreuk, vermeld in het eerste lid, op de hoogte zijn van het feit dat hun rechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in België. Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.
De geldboete wordt vermenigvuldigd met het aantal buitenlandse onderdanen op wie de inbreuk betrekking heeft. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
De aannemer, de intermediaire aannemer en de rechtstreekse onderaannemer treden op als verwerkingsverantwoordelijken als vermeld in artikel 4, 7), van verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming), voor de verwerking van persoonsgegevens in het kader van de vervulling van de voorwaarde, vermeld in het eerste tot en met het derde lid.
De persoonsgegevens, vermeld in het derde lid, worden bewaard gedurende de noodzakelijke duur voor de doeleinden, vermeld in artikel 12/4, § 1, tweede, derde en zesde lid, van deze wet, met een maximale bewaartermijn die niet meer mag bedragen dan tien jaar na de beëindiging van de aanstelling van de onderaannemer.]3
```

### foreign-workers-act-1999-recopy-2026-12 p-ae35a3ed9507b2813d730353 (cited by lk-6b20fd77-5549-41d7-9344-2cfa2aa9e855)

```text
Art. 16.[1 opgeheven]1
----------
(1)<W 2010-06-06/06, art. 109, 47°, 003; Inwerkingtreding : 01-07-2011>
Art. 16_VLAAMS_GEWEST.[1 Alle bepalingen van boek 1 van het Strafwetboek, met uitzondering van hoofdstuk V, zijn van toepassing op de inbreuken, vermeld in deze wet.]1
----------
(1)<DVR 2023-10-27/21, art. 14, 016; Inwerkingtreding : 01-01-2024>
```

### foreign-workers-act-1999-recopy-2026-12 p-b00888ce3b0cfe04f2d1aa0e (context by lk-6b20fd77-5549-41d7-9344-2cfa2aa9e855)

```text
Art. 17.[1 opgeheven]1
----------
(1)<W 2010-06-06/06, art. 109, 47°, 003; Inwerkingtreding : 01-07-2011>
Art. 17_VLAAMS_GEWEST.[1 De rechtsvorderingen die ontstaan uit de toepassing van deze wet en de uitvoeringsbesluiten ervan, verjaren na verloop van vijf jaar na het feit waaruit de vordering is ontstaan.]1
----------
(1)<DVR 2016-12-23/67, art. 38, 009; Inwerkingtreding : 01-01-2017>
```

### foreign-workers-act-1999-recopy-2026-12 p-dec522fca0e66c93a5707fad (context by lk-842279bd-850a-4375-a146-ceba09eb904b)

```text
Art. 7. De Koning kan, bij een in Ministerraad overlegd besluit de categorieën van buitenlandse werknemers die Hij bepaalt, vrijstellen van de verplichting een arbeidskaart te verkrijgen.
De werkgevers van de buitenlandse werknemers bedoeld in het voorgaande lid worden vrijgesteld van de verplichting een arbeidsvergunning te verkrijgen.
Art. 7_DUITSTALIGE_GEMEENSCHAP.
[1 De Regering kan de door haar bepaalde categorieën van buitenlandse werknemers vrijstellen van de verplichting een arbeidskaart te verkrijgen.]1
De werkgevers van de buitenlandse werknemers bedoeld in het voorgaande lid worden vrijgesteld van de verplichting een arbeidsvergunning te verkrijgen.
----------
(1)<DDG 2016-04-25/10, art. 50,1°, 006; Inwerkingtreding : 01-01-2016>
HOOFDSTUK IV. - Voorwaarden en nadere regelen tot verkrijging van de arbeidsvergunningen en de arbeidskaarten.
```

### foreign-workers-act-1999-recopy-2026-12 p-4594972da054853359396096 (cited by lk-842279bd-850a-4375-a146-ceba09eb904b)

```text
Art. 8. § 1. De Koning bepaalt, bij een in Ministerraad overlegd besluit, de categorieën alsmede de voorwaarden tot toekenning, geldigheid, verlenging, vernieuwing, weigering en intrekking van de arbeidsvergunningen en de arbeidskaarten.
Hij kan een geneeskundig onderzoek opleggen en, in voorkomend geval, een onderzoek naar de professionele bekwaamheid, voorafgaand aan de toekenning van de arbeidsvergunningen en de arbeidskaarten.
§ 2. De Koning stelt de nadere regelen vast voor de indiening van de aanvragen om de arbeidsvergunningen en de arbeidskaarten en voor de verlenging of de vernieuwing ervan.
Hij stelt eveneens de nadere regelen vast tot toekenning, weigering en intrekking van de arbeidsvergunningen en van de arbeidskaarten.
§ 3. Het bedrag van de kosten met betrekking tot de behandeling van de aanvragen van de arbeidskaarten en de arbeidsvergunningen alsmede het bedrag van de kosten met betrekking tot hun aflevering kunnen het voorwerp uitmaken van forfaitaire vergoedingen te betalen door de aanvrager aan de overheden die respectievelijk belast zijn met de verrichtingen van behandeling en aflevering.
De bedragen van deze forfaitaire vergoedingen worden bepaald door de Koning zonder dat elk van deze bedragen meer mag bedragen dan maximum (12 EUR). <KB 2000-07-20/66, art. 2, 002; Inwerkingtreding : 01-01-2002>
Art. 8_VLAAMS_GEWEST.
§ 1. De Koning bepaalt, bij een in Ministerraad overlegd besluit, de categorieën alsmede de voorwaarden tot toekenning, geldigheid, verlenging, vernieuwing, weigering en intrekking van de arbeidsvergunningen en de arbeidskaarten.
Hij kan een geneeskundig onderzoek opleggen en, in voorkomend geval, een onderzoek naar de professionele bekwaamheid, voorafgaand aan de toekenning van de arbeidsvergunningen en de arbeidskaarten.
§ 2. De Koning stelt de nadere regelen vast voor de indiening van de aanvragen om de arbeidsvergunningen en de arbeidskaarten en voor de verlenging of de vernieuwing ervan.
Hij stelt eveneens de nadere regelen vast tot toekenning, weigering en intrekking van de arbeidsvergunningen en van de arbeidskaarten.
§ 3. [1 De administratieve kosten voor de behandeling van de aanvragen van de arbeidskaarten en de arbeidsvergunningen in het kader van de gecombineerde aanvraagprocedure kunnen het voorwerp uitmaken van een forfaitaire vergoeding die de aanvrager betaalt aan de bevoegde overheid.
De Vlaamse Regering legt het bedrag van de forfaitaire vergoeding, vermeld in het eerste lid, vast, de wijze waarop de forfaitaire vergoeding wordt geïnd en de gevolgen van niet-betaling of onvolledige betaling. Het bedrag mag niet hoger zijn dan 250 euro per aanvraag.
Het bedrag van 250 euro, vermeld in het tweede lid, wordt jaarlijks op 1 januari aangepast, op basis van het gemiddelde indexcijfer van de consumptieprijsindex van het voorafgaande jaar, met als basisindex de index die van toepassing is op 1 januari 2026. Het resultaat van de aanpassing wordt naar boven op de euro afgerond.
In het eerste lid wordt onder gecombineerde aanvraagprocedure verstaan: elke procedure op basis van een gecombineerde aanvraag die door een onderdaan van een derde land of zijn werkgever wordt ingediend om te worden gemachtigd om op het Belgische grondgebied te verblijven en er te werken, en die tot een beslissing in verband met deze aanvraag leidt]1.
----------
(1)<DVR 2025-12-19/56, art. 125, 023; Inwerkingtreding : 01-01-2026>
Art. 8_DUITSTALIGE_GEMEENSCHAP.
§ 1. [1 De Regering bepaalt]1 de categorieën alsmede de voorwaarden tot toekenning, geldigheid, verlenging, vernieuwing, weigering en intrekking van de arbeidsvergunningen en de arbeidskaarten.
[3 Zij]3 kan een geneeskundig onderzoek opleggen en, in voorkomend geval, een onderzoek naar de professionele bekwaamheid, voorafgaand aan de toekenning van de arbeidsvergunningen en de arbeidskaarten.
```

### foreign-workers-act-1999-recopy-2026-12 p-49e98d93287c3eaf2b61b0dc (context by lk-842279bd-850a-4375-a146-ceba09eb904b, lk-c9d1660e-b82c-4df5-8607-a93484c6fab9)

```text
§ 2. [3 De Regering]3 stelt de nadere regelen vast voor de indiening van de aanvragen om de arbeidsvergunningen en de arbeidskaarten en voor de verlenging of de vernieuwing ervan.
[3 Zij]3 stelt eveneens de nadere regelen vast tot toekenning, weigering en intrekking de arbeidsvergunningen en van de arbeidskaarten.
§ 3. Het bedrag van de kosten met betrekking tot de behandeling van de aanvragen van de arbeidskaarten en de arbeidsvergunningen alsmede het bedrag van de kosten met betrekking tot hun aflevering kunnen het voorwerp uitmaken van forfaitaire vergoedingen te betalen door de aanvrager aan de overheden die respectievelijk belast zijn met de verrichtingen van behandeling en aflevering.
De bedragen van deze forfaitaire vergoedingen worden bepaald door [3 de Regering]3 zonder dat elk van deze bedragen meer mag bedragen dan maximum [1 200 euro]1.
----------
(1)<DDG 2016-04-25/10, art. 52,1°,7°, 006; Inwerkingtreding : 01-01-2016>
(3)<DDG 2016-04-25/10, art. 41, 006; Inwerkingtreding : 01-01-2016>
HOOFDSTUK V. - Beroep.
```

### flemish-foreign-workers-government-decree-2018 p-13ebbbbe1f5eb66517b2b217 (context by lk-842279bd-850a-4375-a146-ceba09eb904b)

```text
§ 3. De bezoldiging van de buitenlandse werknemer die met toepassing van artikel 8, § 1, tweede lid, toegelaten wordt tot arbeid voor een periode langer dan een jaar, wordt jaarlijks aangepast conform paragraaf 1, eerste lid, of artikel 17, eerste lid, 1° en 2°, artikel 21, 2°, of artikel 26, 4°.
```

### flemish-foreign-workers-government-decree-2018 p-b31f4a643ff5b5be15228409 (cited by lk-842279bd-850a-4375-a146-ceba09eb904b)

```text
§1. Voor elke aanvraag voor een toelating tot arbeid die is ingediend conform hoofdstuk 9, wordt een retributie betaald.
```

### flemish-foreign-workers-government-decree-2018 p-7183f99049c5bc4a8e593de3 (cited by lk-842279bd-850a-4375-a146-ceba09eb904b)

```text
§2. Een aanvraag zonder of met onvolledige betaling van de retributie, vermeld in paragraaf 1, kan aangevuld worden conform artikel 19, §2, van het samenwerkingsakkoord van 2 februari 2018.
Als de betaling van de retributie, vermeld in paragraaf 1, niet of onvolledig is uitgevoerd binnen de termijn van 15 dagen conform artikel 19, §2, van het samenwerkingsakkoord van 2 februari 2018, wordt de aanvraag afgesloten zonder gevolg.
Geen enkele terugbetaling van de retributie, vermeld in paragraaf 1, is mogelijk.
```

### flemish-foreign-workers-government-decree-2018 p-6bd4a50fcc4d1aa1a226334c (cited by lk-842279bd-850a-4375-a146-ceba09eb904b)

```text
§3. De minister legt het bedrag van de retributie, vermeld in paragraaf 1, vast. Dat bedrag wordt jaarlijks op 1 januari aangepast, op basis van het gemiddelde indexcijfer van de consumptieprijsindex van het voorafgaande jaar met als basisindex de index die van toepassing is op 1 januari 2026. Het resultaat van de aanpassing wordt naar boven op de euro afgerond.
De minister deelt het bedrag van de retributie mee aan de Vlaamse Regering.
```

### flemish-foreign-workers-government-decree-2018 p-9095e199873daac2cc1033a8 (context by lk-842279bd-850a-4375-a146-ceba09eb904b)

```text
In dit besluit wordt verstaan onder:
1/1° aangetekend schrijven: een schrijven dat door de bevoegde overheid of de minister ter beschikking wordt gesteld via analoge dragers of via het gemeenschappelijk elektronisch platform als bedoeld in artikel 40 van het samenwerkingsakkoord van 2 februari 2018;
1° arbeidsmarkt: de arbeidsmarkt van het Vlaamse Gewest, het Waalse Gewest en het Brusselse Hoofdstedelijke Gewest, alsook de markt van de lidstaten van de Europese Economische Ruimte;
2° beroepssporters: de sportlui die aangeworven zijn met een arbeidsovereenkomst voor betaalde sportbeoefenaars conform de wet van 24 februari 1978 betreffende de arbeidsovereenkomst voor betaalde sportbeoefenaars;
3° bevoegde overheid: de dienst economische migratie van het Departement Werk, Economie, Wetenschap, Innovatie en Sociale Economie, vermeld in artikel 29/1 van het besluit van de Vlaamse Regering van 3 juni 2005 met betrekking tot de organisatie van de Vlaamse administratie;
4° detacheren: het tijdelijk uitzenden van de werknemer voor het verrichten van arbeidsprestaties in opdracht van de buitenlandse werkgever voor een gebruiker gevestigd in het Vlaamse Gewest, overeenkomstig artikel 2 van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan;
5° diploma van het hoger onderwijs: alle diploma's, getuigschriften of andere opleidingstitels die uitgereikt zijn door een bevoegde overheid, waarbij het succesvol beëindigen van een postsecundair programma voor hogere studies wordt aangetoond. Het postsecundair programma omvat een geheel van lessen, verstrekt door een onderwijsinstituut dat erkend is als hoger onderwijsinstelling door de staat waarin het instituut is gevestigd, op voorwaarde dat de studies die nodig zijn om het diploma van hoger onderwijs te behalen minstens geleid hebben tot kwalificatie niveau 5;
5° /1 internationaal docent: een persoon met ten minste kwalificatieniveau 7 die onderwijsactiviteiten uitvoert in een erkende hoger onderwijsinstelling;
6° erkende onderzoeksinstelling: de onderzoeksinstelling die erkend is conform titel II van het koninklijk besluit van 8 juni 2007 houdende de voorwaarden voor erkenning van de onderzoeksinstellingen die in het kader van onderzoeksprojecten gastovereenkomsten met onderzoekers uit niet-EU-landen willen afsluiten en tot vaststelling van de voorwaarden waaronder dergelijke gastovereenkomsten kunnen worden afgesloten;
7° gastovereenkomst: een overeenkomst die wordt afgesloten tussen een in België erkende onderzoeksinstelling en een onderzoeker, waarin de onderzoeker zich ertoe verbindt een onderzoeksproject uit te voeren en de onderzoeksinstelling zich ertoe verplicht de onderzoeker als gast te ontvangen;
8° gemiddeld bruto jaarloon: het twaalfvoud van het gemiddeld maandloon van een voltijds tewerkgestelde bediende in België, jaarlijks berekend op basis van gegevens van de Algemene Directie Statistiek van de FOD Economie, en bekendgemaakt door de bevoegde overheid;
9° groep van ondernemingen: het geheel van verbonden en/of geassocieerde vennootschappen als vermeld in artikel 11 en 12 van het Wetboek van vennootschappen;
10° kwalificatie: onderwijskwalificatie en/of beroepskwalificatie zoals bedoeld in hoofdstuk III, afdeling II van het decreet van 30 april 2009 betreffende de kwalificatiestructuur, ingeschaald van niveau 1 tot en met 8 volgens het kwalificatieraamwerk overeenkomstig hoofdstuk IV, afdeling II, II/1 en III van dit decreet, of een kwalificatie uitgereikt na het succesvol beëindigen van een programma ingeschaald in de niveaus van de International Standard Classification of Education 2011;
11° leidinggevend personeel: een lid van het hogere personeel dat belast is met het dagelijks bestuur van de onderneming en gemachtigd is om de werkgever te vertegenwoordigen en te verbinden, en dat tevens leiding geeft aan de onderneming en toezicht houdt op de werkzaamheden van ondergeschikte werknemers;
12° minister: de Vlaamse minister, bevoegd voor het tewerkstellingsbeleid;
13° ...
14° opleiding: het onderricht waardoor kennis en vaardigheden worden verkregen met de bedoeling de brede inzetbaarheid van de werknemer op de arbeidsmarkt rechtstreeks of onrechtstreeks te verbeteren;
15° organisatie: de organisatie vermeld in artikel 3, eerste lid, 3° van de wet van 3 juli 2005 betreffende de rechten van vrijwilligers;
16° samenwerkingsakkoord van 2 februari 2018: het samenwerkingsakkoord van 2 februari 2018 tussen de Federale Staat, het Waals Gewest, het Vlaams Gewest, het Brussels-Hoofdstedelijk Gewest en de Duitstalige Gemeenschap met betrekking tot de coördinatie tussen het beleid inzake de toelatingen tot arbeid en het beleid inzake de verblijfsvergunningen en inzake de normen betreffende de tewerkstelling en het verblijf van buitenlandse arbeidskrachten;
17° schouwspelartiest: de persoon die het beroep, vermeld in artikel 1bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, uitoefent;
```

### flemish-foreign-workers-amendment-2025-11-28 p-88847a971819fdff33d935a8 (context by lk-842279bd-850a-4375-a146-ceba09eb904b)

```text
De aanvragen voor een toelating tot arbeid die zijn ingediend uiterlijk op 31 december 2025, worden beoordeeld conform de bepalingen van het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, zoals van kracht vóór 1 januari 2026.
De toelatingen tot arbeid die toegekend zijn met toepassing van artikel 18, §1, van het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers vóór 1 januari 2026, blijven geldig totdat ze verstrijken. Aanvragen tot hernieuwing van die toelating die zijn ingediend door dezelfde werkgever voor dezelfde functie, worden beoordeeld op basis van de bepalingen zoals van kracht vóór 1 januari 2026.
```

### flemish-foreign-workers-amendment-2025-11-28 p-616c26cb9ca9badcb08aaee4 (cited by lk-842279bd-850a-4375-a146-ceba09eb904b)

```text
Dit besluit treedt in werking op 1 januari 2026, met uitzondering van de artikelen 9, 13 en 15, die in werking treden op een datum die de Vlaamse minister, bevoegd voor werk, bepaalt.
```

### flemish-foreign-workers-amendment-2025-11-28 p-1cb06ef3ec676e4edf2e9a00 (context by lk-842279bd-850a-4375-a146-ceba09eb904b)

```text
De Vlaamse minister, bevoegd voor werk, is belast met de uitvoering van dit besluit.
```

### flemish-foreign-workers-amendment-2025-11-28 p-5533ae5c89863ea47011bbd6 (context by lk-842279bd-850a-4375-a146-ceba09eb904b)

```text
Aan artikel 76, §2, van hetzelfde besluit wordt een tweede lid toegevoegd, dat luidt als volgt:
“Met toepassing van het eerste lid wordt een toelating tot arbeid voor een middengeschoolde functie uitgereikt op basis van artikel 18, als de werknemer niet ingeschaald wordt als ongeschoolde arbeidskracht.”.
```

### flemish-foreign-workers-amendment-2025-11-28 p-47b1d0ee248eade9acd388ac (cited by lk-842279bd-850a-4375-a146-ceba09eb904b)

```text
In hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 26 april 2024, wordt een hoofdstuk 12/1, dat bestaat uit artikel 81/1, ingevoegd, dat luidt als volgt:
“Hoofdstuk 12/1. Retributie
Art. 81/1. §1. Voor elke aanvraag voor een toelating tot arbeid die is ingediend conform hoofdstuk 9, wordt een retributie betaald.
```

### flemish-foreign-workers-amendment-2025-11-28 p-1eb848b5d239b28d6db44e24 (context by lk-842279bd-850a-4375-a146-ceba09eb904b)

```text
§2. Een aanvraag zonder of met onvolledige betaling van de retributie, vermeld in paragraaf 1, kan aangevuld worden conform artikel 19, §2, van het samenwerkingsakkoord van 2 februari 2018.
Als de betaling van de retributie, vermeld in paragraaf 1, niet of onvolledig is uitgevoerd binnen de termijn van 15 dagen conform artikel 19, §2, van het samenwerkingsakkoord van 2 februari 2018, wordt de aanvraag afgesloten zonder gevolg.
Geen enkele terugbetaling van de retributie, vermeld in paragraaf 1, is mogelijk.
```

### foreign-workers-act-1999-recopy-2026-12 p-b0ec70c77ebd700de12cfd8d (cited by lk-c9d1660e-b82c-4df5-8607-a93484c6fab9)

```text
Art. 9. De buitenlandse werknemer die wettig in België verblijft en wiens arbeidskaart wordt geweigerd of ingetrokken, alsmede de werkgever wiens arbeidsvergunning wordt geweigerd of ingetrokken, kunnen in beroep gaan bij de bevoegde overheid.
Art. 9_VLAAMS_GEWEST. [1 Tegen een beslissing tot weigering of intrekking van de toelating tot arbeid kunnen, op straffe van onontvankelijkheid, de volgende personen beroep aantekenen bij de bevoegde overheid:
1° de buitenlandse werknemer of diens mandataris als de beslissing tot weigering of intrekking betrekking heeft op een toelating tot arbeid van onbepaalde duur;
2° de werkgever of diens mandataris als de beslissing tot weigering of intrekking betrekking heeft op een toelating tot arbeid van bepaalde duur.]1
----------
(1)<DVR 2023-10-27/17, art. 2, 017; Inwerkingtreding : 10-12-2023>
```

### foreign-workers-act-1999-recopy-2026-12 p-2ac97c80e3da8df41e7829e8 (cited by lk-c9d1660e-b82c-4df5-8607-a93484c6fab9)

```text
Art. 10. Het beroep wordt ingesteld bij ter post aangetekende brief binnen een maand na kennisgeving van de aangetekende brief waarbij de beslissing tot weigering of intrekking wordt betekend.
Het moet gemotiveerd zijn en opgesteld in één van de drie landstalen.
De voorschriften uit de voorgaande leden zijn voorzien op straffe van nietigheid.
De Koning kan de andere nadere regelen van de beroepsprocedure bepalen.
Art. 10_VLAAMS_GEWEST.
[1 Het beroep wordt ingesteld bij ter post aangetekende brief of via het elektronisch platform binnen een maand na kennisgeving van de aangetekende brief of na kennisgeving via het elektronisch platform waarbij de beslissing tot weigering of intrekking wordt betekend]1.
Het moet gemotiveerd zijn en opgesteld in één van de drie landstalen.
De voorschriften uit de voorgaande leden zijn voorzien op straffe van nietigheid.
De [1 Vlaamse Regering]1 kan de andere nadere regelen van de beroepsprocedure bepalen.
[1 In het eerste lid wordt verstaan onder elektronisch platform: het elektronisch platform, vermeld in artikel 40 van het samenwerkingsakkoord van 2 februari 2018 tussen de Federale Staat, het Waalse Gewest, het Vlaamse Gewest, het Brusselse Hoofdstedelijke Gewest en de Duitstalige Gemeenschap over de coördinatie van het beleid voor de toekenning van arbeidsvergunningen en voor de toekenning van de verblijfsvergunning, alsook de normen betreffende de tewerkstelling en het verblijf van buitenlandse werknemers en de samenwerkingsakkoorden in uitvoering van voormeld artikel 40.]1
----------
(1)<DVR 2023-10-27/17, art. 3, 017; Inwerkingtreding : 10-12-2023>
Art. 10_DUITSTALIGE_GEMEENSCHAP.
Het beroep wordt ingesteld [2 per aangetekend schrijven of tegen afgifte van een gedagtekend ontvangstbewijs binnen een maand te rekenen vanaf de kennisgeving van het aangetekend schrijven]2 waarbij de beslissing tot weigering of intrekking wordt betekend.
Het moet gemotiveerd zijn en opgesteld in één van de drie landstalen.
De voorschriften uit de voorgaande leden zijn voorzien op straffe van nietigheid.
[1 De Regering]1 kan de andere nadere regelen van de beroepsprocedure bepalen.
----------
(1)<DDG 2016-04-25/10, art. 40, 006; Inwerkingtreding : 01-01-2016>
(2)<DDG 2023-03-27/17, art. 98, 015; Inwerkingtreding : 01-07-2023>
```

### foreign-workers-act-1999-recopy-2026-12 p-0edc0b7bbdbb39abde47daa2 (context by lk-c9d1660e-b82c-4df5-8607-a93484c6fab9)

```text
HOOFDSTUK VI. - Toezicht.
```

### flemish-social-supervision-amendment-decree-2023-10-27 p-fa1d542ac38580a180ce8b8c (context by lk-c9d1660e-b82c-4df5-8607-a93484c6fab9)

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
Dossiernummer : 2023102717
Naar boven
Naar boven
```

### flemish-social-supervision-amendment-decree-2023-10-27 p-c607e6fe65e626959511db39 (cited by lk-c9d1660e-b82c-4df5-8607-a93484c6fab9)

```text
Titel
2023047351
27 OKTOBER 2023. - Decreet tot wijziging van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te stimuleren en het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling
Bron: Vlaamse Overheid
Publicatie: 30 november 2023
Nummer: 2023047351
bladzijde: 111569
Dossiernummer: 2023-10-27/17
Inwerkingtreding : 10 december 2023
Deze tekst heeft de volgende teksten gewijzigd:
2018010227 1999012338 2010036022 2004036200
2 uitvoeringbesluiten
```

### flemish-social-supervision-amendment-decree-2023-10-27 p-9f4c27cd412b82bfefc07df0 (context by lk-c9d1660e-b82c-4df5-8607-a93484c6fab9)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepaling
```

### foreign-workers-act-1999-recopy-2026-12 p-bbf3ecfa50fbea22b71ef998 (context by lk-f83b6408-acd2-46d5-8d23-a0a96c390bdb)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 78 van de Grondwet.
HOOFDSTUK II. - Definities en toepassingsgebied.
```

### foreign-workers-act-1999-recopy-2026-12 p-1764289d15457280d71c2d61 (cited by lk-f83b6408-acd2-46d5-8d23-a0a96c390bdb)

```text
Art. 2.Voor de toepassing van deze wet, dient te worden verstaan onder :
1° buitenlandse onderdanen en werknemers : de onderdanen en werknemers die niet de Belgische nationaliteit bezitten;
2° de minister : de minister van Tewerkstelling en Arbeid;
3° de bevoegde overheid : de overheid bevoegd krachtens artikel 6, § 1, IX, 3°, van de bijzondere wet van 8 augustus 1980 tot hervorming van de instellingen.
[1 4° onderdaan van een derde land : eenieder die geen burger van de Unie is in de zin van artikel 17, § 1, van het Verdrag tot oprichting van Europese Gemeenschap, en die geen persoon is die onder het Gemeenschapsrecht inzake vrij verkeer valt, als bepaald in artikel 2, punt 5, van de Schengengrenscode.]1
----------
(1)<W 2013-02-11/13, art. 12, 004; Inwerkingtreding : 04-03-2013>
Art. 2_DUITSTALIGE_GEMEENSCHAP.
Voor de toepassing van deze wet, dient te worden verstaan onder :
1° buitenlandse onderdanen en werknemers : de onderdanen en werknemers die niet de Belgische nationaliteit bezitten;
2° [2 ...]2
3° de bevoegde overheid : de overheid bevoegd krachtens artikel 6, § 1, IX, 3°, van de bijzondere wet van 8 augustus 1980 tot hervorming van de instellingen.
[1 4° onderdaan van een derde land : eenieder die geen burger van de Unie is in de zin van [2 artikel 20, lid 1, van het Verdrag betreffende de werking van de Europese Unie]2, en die geen persoon is die onder het Gemeenschapsrecht inzake vrij verkeer valt, als bepaald in artikel 2, punt 5, van de Schengengrenscode.]1
----------
(1)<W 2013-02-11/13, art. 12, 004; Inwerkingtreding : 04-03-2013>
(2)<DDG 2016-04-25/10, art. 42,1°,2°, 006; Inwerkingtreding : 01-01-2016>
```

### foreign-workers-act-1999-recopy-2026-12 p-b73cf61f936f7c85e56da364 (cited by lk-f83b6408-acd2-46d5-8d23-a0a96c390bdb)

```text
Art. 3. Deze wet is van toepassing op de buitenlandse werknemers en op de werkgevers.
Voor de toepassing van deze wet worden gelijkgesteld :
1° met buitenlandse werknemers : de buitenlandse onderdanen die anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon;
2° met werkgevers : de personen die de onder 1° genoemde personen tewerkstellen.
Voor de toepassing van deze wet worden de schouwspelartiesten vermoed te zijn aangeworven met een arbeidsovereenkomst voor bedienden, tenzij het tegendeel wordt bewezen.
HOOFDSTUK III. - Arbeidsvergunning en arbeidskaart.
```

### foreign-workers-act-1999-recopy-2026-12 p-6046419608ca4a7175ee8239 (context by lk-f83b6408-acd2-46d5-8d23-a0a96c390bdb)

```text
Art. 4. § 1. De werkgever die een buitenlandse werknemer wenst tewerk te stellen moet vooraf een arbeidsvergunning hebben verkregen van de bevoegde overheid.
De werkgever mag de diensten van deze werknemer enkel gebruiken binnen de perken van deze vergunning.
De Koning kan, in de gevallen door Hem bepaald, afwijken van het eerste lid.
§ 2. De arbeidsvergunning wordt niet toegekend wanneer de buitenlandse onderdaan België is binnengekomen om er te worden tewerkgesteld vooraleer de werkgever de arbeidsvergunning heeft bekomen.
De Koning kan, in de gevallen door Hem bepaald, afwijken van het voorgaande lid.
§ 3. De Koning kan bepalen op welke voorwaarden een gemeenschappelijke arbeidsvergunning aan een werkgever kan worden toegekend. Deze gemeenschappelijke arbeidsvergunning mag de drie maanden niet overschrijden.
Onder " gemeenschappelijke arbeidsvergunning " dient te worden verstaan een arbeidsvergunning die aan een werkgever kan worden toegekend voor de tewerkstelling van meerdere buitenlandse werknemers tegelijk voor arbeidsprestaties van korte duur.
§ 4. De Koning kan, bij een in Ministerraad overlegd besluit, bepalen op welke voorwaarden een voorlopige arbeidsvergunning kan worden toegekend aan een werkgever.
Art. 4_VLAAMS_GEWEST.
§ 1. De werkgever die een buitenlandse werknemer wenst tewerk te stellen moet vooraf een arbeidsvergunning hebben verkregen van [1 de personeelsleden die de bevoegde overheid daartoe aanwijst]1.
De werkgever mag de diensten van deze werknemer enkel gebruiken binnen de perken van deze vergunning.
De Koning kan, in de gevallen door Hem bepaald, afwijken van het eerste lid.
§ 2. De arbeidsvergunning wordt niet toegekend wanneer de buitenlandse onderdaan België is binnengekomen om er te worden tewerkgesteld vooraleer de werkgever de arbeidsvergunning heeft bekomen.
De Koning kan, in de gevallen door Hem bepaald, afwijken van het voorgaande lid.
§ 3. De Koning kan bepalen op welke voorwaarden een gemeenschappelijke arbeidsvergunning aan een werkgever kan worden toegekend. Deze gemeenschappelijke arbeidsvergunning mag de drie maanden niet overschrijden.
Onder " gemeenschappelijke arbeidsvergunning " dient te worden verstaan een arbeidsvergunning die aan een werkgever kan worden toegekend voor de tewerkstelling van meerdere buitenlandse werknemers tegelijk voor arbeidsprestaties van korte duur.
§ 4. De Koning kan, bij een in Ministerraad overlegd besluit, bepalen op welke voorwaarden een voorlopige arbeidsvergunning kan worden toegekend aan een werkgever.
----------
(1)<DVR 2024-03-22/15, art. 3, 022; Inwerkingtreding : 01-10-2025>
Art. 4_DUITSTALIGE_GEMEENSCHAP.
```

### foreign-workers-act-1999-recopy-2026-12 p-be80bf939ec0633bff4ee6ac (context by lk-f83b6408-acd2-46d5-8d23-a0a96c390bdb)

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
Dossiernummer : 1999043045
Naar boven
Naar boven
```

### foreign-workers-act-1999-recopy-2026-12 p-3a08cf6df33510f06aa11d66 (cited by lk-f83b6408-acd2-46d5-8d23-a0a96c390bdb)

```text
Titel
1999012338
30 APRIL 1999. - Wet betreffende de tewerkstelling van buitenlandse werknemers. (NOTA: Opgeheven voor Brussels Hoofdstedelijk Gewest door <ORD 2024-02-01/18, art. 25, 018; Inwerkingtreding : 01-10-2024> ) (NOTA : opgeheven behalve wat de jonge au pairs betreft, voor wie het artikel 4, § 1 en § 2, alsook de artikelen 5, 8, 9, 10, 11 en 13 van toepassing blijven, bij W 2018-05-09/09, art. 11, 012; Inwerkingtreding : 24-12-2018) (NOTA : Raadpleging van vroegere versies vanaf 21-05-1999 en tekstbijwerking tot 09-07-2026)
Bron: Tewerkstelling en Arbeid
Publicatie: 21 mei 1999
Nummer: 1999012338
bladzijde: 17800
Dossiernummer: 1999-04-30/45
Inwerkingtreding : 1 juli 1999 (ART. A22)
Deze tekst wijzigt de volgende tekst:
1967072003
24 gearchiveerde versies
89 uitvoeringbesluiten
```

### foreign-workers-act-1999-recopy-2026-12 p-2fddd9f5fc0dcdf94d5123ef (context by lk-f83b6408-acd2-46d5-8d23-a0a96c390bdb)

```text
Inhoudstafel
HOOFDSTUK I. - Algemene bepaling.
```

### social-penal-code-2010 p-9456c4936951d8bfa76902fd (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
§ 1. Met een sanctie van niveau 4 wordt bestraft, eenieder die [2 opzettelijk]2 :
1° een onjuiste of onvolledige verklaring heeft afgelegd om ten onrechte een sociaal voordeel te bekomen of te
doen bekomen, te behouden of te doen behouden;
2° heeft nagelaten of geweigerd om een verplichte verklaring af te leggen of de inlichtingen te verstrekken die
hij gehouden is te verstrekken om ten onrechte een sociaal voordeel te bekomen of te doen bekomen, te
behouden of te doen behouden;
3° een sociaal voordeel heeft bekomen waarop hij geen of slechts gedeeltelijk recht heeft ingevolge een
verklaring bedoeld bij het eerste lid, 1°, het nalaten of het weigeren van het afleggen van een verklaring of van
het verstrekken van inlichtingen bedoeld bij het eerste lid, 2°, of met een akte bedoeld bij de artikelen 232 en 235.
Wanneer de inbreuken bedoeld in het eerste lid begaan zijn door de werkgever, zijn aangestelde of zijn
lasthebber om een sociaal voordeel waarop de werknemer geen recht heeft te doen bekomen of te doen
behouden, wordt de geldboete vermenigvuldigd met het aantal betrokken werknemers.
Pagina 127 van 130 Copyright Belgisch S taatsblad 10-09-2026
```

### social-penal-code-2010 p-e88ae434c4427dac8975636b (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
§ 2. Met een sanctie van niveau 3 wordt bestraft eenieder die [2 opzettelijk]2 nagelaten heeft te verklaren dat hij
niet langer recht heeft op een sociaal voordeel, zelfs indien dit slechts gedeeltelijk is, om ten onrechte een sociaal
voordeel te behouden.
[1 § 3. De paragrafen 1 en 2 zijn niet van toepassing wanneer de in deze paragrafen bedoelde inbreuken
werden gepleegd door een sociaal verzekerde die, om die redenen, door de instelling die hem een voordeel
toekende, reeds werd uitgesloten van dit sociaal voordeel waarop hij geen recht heeft, en die bovendien werd
uitgesloten van het recht op dat voordeel gedurende een bepaalde periode.]1
----------
(1)<W 2024-05-15/19, art. 127, 068; Inwerkingtreding : 01-07-2024>
(2)<W 2026-03-16/16, art. 56, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-849d25b0853d5228ebf286ab (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 234. Onjuiste of onvolledige verklaringen betreffende de bijdragen
```

### social-penal-code-2010 p-2c9274340d5d4490480358f1 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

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

### social-penal-code-2010 p-ff956e1f5040ea3564f20762 (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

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

### social-penal-code-2010 p-a82d57cfa4ba78d7371d4f6a (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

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

### social-penal-code-2010 p-6542167a0c20fcb63ebddfd8 (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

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

### social-criminal-law-amendment-act-2026-03-16 p-30f7408518c075f230eb2b24 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 55. In artikel 231 van hetzelfde Wetboek, worden de woorden "de artikelen 196, 197, 210bis en 496 van het Strafwetboek en van de bepalingen van het koninklijk besluit van 31 mei 1933 betreffende de verklaringen af te leggen in verband met subsidies, vergoedingen en toelagen" vervangen door de woorden "de artikelen 451, 479, 480 en 691 van het Strafwetboek".
```

### social-criminal-law-amendment-act-2026-03-16 p-7718f8c9c18de88e0b38507e (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 56. In artikel 233 van hetzelfde Wetboek, gewijzigd bij de wet van 15 mei 2024, worden de volgende wijzigingen aangebracht:
1° in de inleidende zin van paragraaf 1 worden de woorden "wetens en willens" vervangen door het woord "opzettelijk";
2° in paragraaf 2 worden de woorden "wetens en willens" vervangen door het woord "opzettelijk".
```

### social-criminal-law-amendment-act-2026-03-16 p-7dc71b1cc1831547e73bfbe0 (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 57. In artikel 234 van hetzelfde Wetboek, worden de volgende wijzigingen aangebracht:
1° in de inleidende zin van paragraaf 1 worden de woorden "wetens en willens" vervangen door het woord "opzettelijk";
2° in paragraaf 2 worden de woorden "wetens en willens" vervangen door het woord "opzettelijk".
```

### social-criminal-law-amendment-act-2026-03-16 p-b6b3771e06703926feb5c48b (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 63. In artikel 17, 2°, van dezelfde wet worden de woorden "als dader, mededader of medeplichtige, in België of in het buitenland, tot een correctionele of criminele hoofdstraf, zelfs met uitstel, bestaande uit een gevangenisstraf, een geldboete, een werkstraf, een elektronisch toezicht of een autonome probatie" vervangen door de woorden "als dader of deelnemer, in België of in het buitenland, tot een in artikel 36 van het Strafwetboek bedoelde hoofdstraf, zelfs met uitstel, bestaande uit een gevangenisstraf, een geldboete, een werkstraf, een straf onder elektronisch toezicht of een probatiestraf".
HOOFDSTUK 9. - Inwerkingtreding
```

### social-criminal-law-amendment-act-2026-03-16 p-439bc5a4d1330db3b847801d (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 64. De artikelen 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 37, 39, 40, 42, 43, 45, 1°, 46, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 61, 62, 63 en 64 van deze wet treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt.
```

### social-criminal-law-amendment-act-2026-03-16 p-4411f702b33e46aecdc7e7e4 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 56-1373 Integraal Verslag : 10 maart 2026
```

### subcontracting-act-2024-05-15 p-c879b15785bfd6e695a37a1d (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 44. In artikel 100 van hetzelfde Wetboek worden de woorden "artikel 15" vervangen door de woorden "artikel 15/1" en de woorden "in de procedures met betrekking tot illegale arbeid en sociale fraude" worden vervangen door de woorden "in de procedures met betrekking tot sociale fraude, illegale arbeid, en sociale dumping".
```

### subcontracting-act-2024-05-15 p-d65a1f4731be8238e6669c1e (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 45. Artikel 101 van hetzelfde Wetboek wordt vervangen als volgt:
"Art. 101. De sanctieniveaus
De inbreuken bedoeld in Boek 2 worden bestraft met een sanctie van niveau 1, niveau 2, niveau 3 of niveau 4.
De sanctie van niveau 1 bestaat uit een administratieve geldboete van 10 tot 100 euro.
De sanctie van niveau 2 bestaat uit hetzij een strafrechtelijke geldboete van 50 tot 500 euro, hetzij een administratieve geldboete van 25 tot 250 euro.
De sanctie van niveau 3 bestaat uit hetzij een strafrechtelijke geldboete van 200 tot 2.000 euro, hetzij een administratieve geldboete van 100 tot 1.000 euro.
De sanctie van niveau 4 bestaat uit hetzij een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 7.000 euro of uit één van die straffen alleen, hetzij uit een administratieve geldboete van 300 tot 3.500 euro.".
```

### subcontracting-act-2024-05-15 p-ea19893cef3279d9efdff27b (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 46. In hetzelfde Wetboek wordt een artikel 101/1 ingevoegd, luidende:
"Art. 101/1. De strafrechtelijke geldboeten op rechtspersonen toepasselijk
De strafrechtelijke geldboeten toepasselijk op inbreuken gepleegd door rechtspersonen, zijn:
- voor niveau 4: geldboete van minimum vijfhonderd euro vermenigvuldigd met het getal van de maanden van de minimumvrijheidsstraf, doch niet lager dan de minimumgeldboete op het feit gesteld; met als maximum tweeduizend euro vermenigvuldigd met het getal van de maanden van de maximumvrijheidsstraf, doch niet lager dan het dubbele van de maximumgeldboete op het feit gesteld;
- voor niveau 2 en 3: minimum en maximum als door het boek 2 van dit Wetboek op het feit gesteld.".
```

### social-criminal-law-amendment-act-2026-03-16 p-77d9dbf6581a389801c339c1 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 20. In artikel 100/13, § 2, tweede lid, van hetzelfde Wetboek, ingevoegd bij de wet van 29 maart 2012 en vervangen door de wet van 13 mei 2023, worden de woorden "artikel 458" vervangen door de woorden "artikel 352".
```

### social-criminal-law-amendment-act-2026-03-16 p-5ed616d21d3cf9c0e780426d (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 21. Artikel 101 van hetzelfde Wetboek, vervangen door de wet van 15 mei 2024, wordt vervangen als volgt:
"Art. 101. De sanctieniveaus
De in Boek 2 bedoelde inbreuken worden bestraft met een sanctie van niveau 1, niveau 2, niveau 3 of niveau 4.
De sanctie van niveau 1 bestaat uit een administratieve geldboete van 80 tot 800 euro.
De sanctie van niveau 2 bestaat uit een van de volgende straffen:
1° een strafrechtelijke geldboete van 400 tot 4000 euro;
2° een probatiestraf van zes maanden tot ten hoogste twaalf maanden zoals bedoeld in artikel 44 van het Strafwetboek;
3° een werkstraf van twintig uur tot ten hoogste honderdtwintig uur zoals bedoeld in artikel 45 van het Strafwetboek;
4° een geldstraf vastgesteld op basis van het verwachte of uit het misdrijf behaalde voordeel bedoeld in artikel 55 van het Strafwetboek;
5° een administratieve geldboete van 200 tot 2000 euro.
De sanctie van niveau 3 bestaat uit een van de volgende straffen:
1° een strafrechtelijke geldboete van 1600 tot 16.000 euro;
2° een probatiestraf van zes maanden tot ten hoogste twaalf maanden zoals bedoeld in artikel 44 van het Strafwetboek;
3° een werkstraf van twintig uur tot ten hoogste honderdtwintig uur zoals bedoeld in artikel 45 van het Strafwetboek;
4° een geldstraf vastgesteld op basis van het verwachte of uit het misdrijf behaalde voordeel bedoeld in artikel 55 van het Strafwetboek;
5° een administratieve geldboete van 800 tot 8000 euro.
De sanctie van niveau 4 bestaat uit een van de volgende straffen:
1° een gevangenisstraf van zes maanden tot drie jaar;
2° een straf onder elektronisch toezicht van een maand tot ten hoogste een jaar zoals bedoeld in artikel 43 van het Strafwetboek;
3° de probatiestraf van meer dan twaalf maanden tot ten hoogste twee jaar zoals bedoeld in artikel 44 van het Strafwetboek;
```

### social-criminal-law-amendment-act-2026-03-16 p-f4811a4c5cfef356930d93b3 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
4° een werkstraf van meer dan honderdtwintig uur tot ten hoogste driehonderd uur zoals bedoeld in artikel 45 van het Strafwetboek;
5° een strafrechtelijke geldboete van 4800 tot 56.000 euro;
6° een cumulatie van een straf bedoeld in 1° tot en met 4° met een straf bedoeld in 5° ;
7° een administratieve geldboete van 2400 tot 28.000 euro.".
```

### social-criminal-law-amendment-act-2026-03-16 p-5914a66e502a7134388b09ac (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
HOOFDSTUK 2. - Wijziging van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten
```

### social-criminal-law-amendment-act-2026-03-16 p-c5d5cfd0758a573963a998bf (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 2. In artikel 1 van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten, laatstelijk gewijzigd door de wet van 19 december 2025, worden de volgende wijzigingen aangebracht:
1° in het eerste lid, worden de woorden "negentig decimes" vervangen door de woorden "2,5 opdecimes";
2° in het tweede lid, worden de woorden "wet of van de bijzondere" vervangen door de woorden "wetten en" en worden de woorden "negentig decimes" vervangen door de woorden "2,5 opdecimes";
3° tussen het tweede en het derde lid wordt er een lid ingevoegd, luidende:
"Voor de bijzondere wetten en reglementen die geen strafniveau bepalen, is artikel 78, § 1, tweede lid, van het Strafwetboek van 29 februari 2024 van toepassing.".
HOOFDSTUK 3. - Wijziging van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### social-criminal-law-amendment-act-2026-03-16 p-2af3c7ea6c46fcd72dd5ed20 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 3. In artikel 32quinquiesdecies, eerste lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, ingevoegd bij de wet van 10 januari 2007 en vervangen bij de wet van 28 februari 2014 worden de woorden "artikel 458" vervangen door de woorden "artikel 352".
HOOFDSTUK 4. - Wijziging van de wet van 10 augustus 2005 houdende begeleidende maatregelen met betrekking tot de instelling van een bijzondere onderhandelingsgroep, een vertegenwoordigingsorgaan en procedures betreffende de rol van de werknemers in de Europese Vennootschap
```

### social-penal-code-2010 p-18e6e5f2c74ca7c2aeed4e4a (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 101/3. [1 De gelijkstelling van sancties van het Sociaal Strafwetboek met de straffen van het Strafwetboek
Voor de toepassing van de bepalingen van Boek I van het Strafwetboek worden de straffen van de niveaus 2
en 3 bepaald in artikel 101 gelijkgesteld met een straf van niveau 1 van het Strafwetboek en de straf van niveau 4
wordt gelijkgesteld met een straf van niveau 3 van het Strafwetboek.]1
----------
(1)<Ingevoegd bij W 2026-03-16/16, art. 24, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-739c3b86722262f5c7dc1e2f (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 102. Opdeciemen
De opdeciemen bedoeld in artikel 1, eerste lid, van de wet van 5 maart 1952 betreffende de opdeciemen op
strafrechtelijke geldboeten zijn eveneens van toepassing op de administratieve geldboeten bedoeld bij dit
Wetboek.
De bevoegde administratie maakt in haar beslissing melding van de vermenigvuldiging ingevolge de voormelde
wet van 5 maart 1952 en vermeldt het getal dat het gevolg is van deze verhoging.
```

### social-penal-code-2010 p-1fa7b17269a71bb96f79837b (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 103.Vermenigvuldiging van de geldboete
Wanneer de geldboete wordt vermenigvuldigd met het aantal betrokken werknemers, kandidaat-werknemers,
kinderen, [2 stagiairs, zelfstandigen, minderjarigen of sekswerkers]2 geldt de regel zowel voor de strafrechtelijke
als voor de administratieve geldboete.
De vermenigvuldigde geldboete mag niet meer dan het honderdvoud van de maximumgeldboete bedragen.
----------
(1)<W 2013-11-11/03, art. 9, 011; Inwerkingtreding : 01-07-2013>
(2)<W 2024-05-03/26, art. 20, 069; Inwerkingtreding : 01-12-2024>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-718f24a32bc3e2508c2ff4bd (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 6. Materieel bestanddeel
Elk misdrijf vereist het bestaan van een materieel bestanddeel. Dit bestanddeel bestaat uit een handeling of een nalaten.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-e009e042cd21ea934f66fddb (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 7. Moreel bestanddeel
§ 1. Elk misdrijf vereist het bestaan van een moreel bestanddeel bij de dader. Dit moreel bestanddeel houdt voor alle misdrijven in, het in staat zijn bewust en uit vrije wil te handelen.
Het in staat zijn van de dader om bewust en uit vrije wil te handelen, wordt vermoed zolang dit het bestaan van een schuldontheffingsgrond, zoals bedoeld in artikel 21, niet aannemelijk maakt.
Naast de vereisten bedoeld in het eerste lid kan de wet voor een bepaald misdrijf volgende bijkomende vereisten stellen opdat aan het moreel bestanddeel zou zijn voldaan:
1° opzet, voor de opzettelijke misdrijven;
2° zware fout, voor de onopzettelijke misdrijven.
§ 2. Het opzet kan bestaan uit een algemeen opzet of een bijzonder opzet.
Het algemeen opzet bestaat uit het voornemen om met kennis van zaken het door de wet strafbaar gestelde gedrag aan te nemen. Er is sprake van het met kennis van zaken aannemen van het gedrag indien een persoon zich er bewust van is dat een omstandigheid bestaat of kan bestaan in de normale gang van zaken of dat een gevolg zich zal voordoen of zou kunnen voordoen binnen het normale verloop van de gebeurtenissen.
Het bijzonder opzet bestaat, naast de vereisten gesteld aan het algemeen opzet, uit het voornemen om het door de wet bepaalde resultaat te bereiken of uit een door de wet bepaalde bijzondere geestesgesteldheid bij de dader. Indien het bijzonder opzet bestaat uit het voornemen om een bepaald resultaat te bereiken, wordt dit resultaat geacht te zijn nagestreefd door de dader wanneer hij dit resultaat als doel van zijn gedrag had of wanneer hij dit heeft aanvaard als een gevolg dat zich zou voordoen binnen het normale verloop van de gebeurtenissen.
§ 3. De zware fout bestaat uit een ernstig gebrek aan voorzorg of voorzichtigheid.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-81309e8beab4b58f7ec212df (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 8. Verzwarend bestanddeel
De wet kan voorzien in elementen, verzwarende bestanddelen genoemd, die tot gevolg hebben dat het misdrijf met een straf van één of meer niveaus hoger wordt bestraft.
Afdeling 2. Strafbare poging
```

### criminal-code-harmonisation-act-ii-2026-03-30 p-d393b8e0105220cbd08e9584 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
HOOFDSTUK 44. - Wijziging van de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek
```

### criminal-code-harmonisation-act-ii-2026-03-30 p-fec251b6d4ba6ab18f130cd2 (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 252. In artikel 38, eerste lid, van de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek, worden de woorden "twee jaar na de dag van de bekendmaking van deze wet in het Belgisch Staatsblad" vervangen door de woorden "op 1 september 2026".
HOOFDSTUK 45. - Wijziging van de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek
```

### criminal-code-harmonisation-act-ii-2026-03-30 p-45d3115ff5c697601d5570b1 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 253. In artikel 119 van de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek, worden de woorden "twee jaar na de dag van de bekendmaking ervan in het Belgisch Staatsblad" vervangen door de woorden "op 1 september 2026".
HOOFDSTUK 46. - Wijziging van de wet van 3 maart 2026 houdende harmonisatie van de geldende wetsbepalingen van Justitie met het Strafwetboek van 29 februari 2024
```

### criminal-code-book-1-introduction-act-2024-02-29 p-aacf61062e4819fb2ca9069c (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 2. De hiernavolgende bepalingen vormen boek I van het Strafwetboek:
"Boek 1. Algemene regels van het strafrecht
Hoofdstuk 1. Strafwet Artikel 1. Legaliteitsbeginsel
Niemand kan worden gestraft voor een misdrijf waarvan de bestanddelen niet in de wet worden omschreven.
Niemand kan worden gestraft met een straf waarin de wet niet voorziet.
Dit artikel staat niet in de weg aan de berechting en bestraffing van iemand die schuldig is aan een handelen of nalaten dat, ten tijde van het handelen of nalaten, een misdrijf was overeenkomstig de algemene beginselen die door de internationale volkerengemeenschap worden erkend.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-dfc34090c97f54c48e6d52ac (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 2. Toepassing van de strafwet in de tijd
Niemand kan worden bestraft voor een handelen of nalaten dat niet bij wet strafbaar was ten tijde van dat handelen of nalaten.
Evenmin kan een zwaardere hoofd- of bijkomende straf worden opgelegd dan die waarin ten tijde van het plegen van het misdrijf bij wet was voorzien.
In geval van wijziging van de strafwet na het plegen van het misdrijf gelden de voor de dader meest gunstige bepalingen.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-2c9922a455045150e2f31e77 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 3. Toepassing van de strafwet in de ruimte
Behoudens de bij wet bepaalde uitzonderingen wordt het misdrijf, op Belgisch grondgebied door Belgen of vreemdelingen gepleegd, bestraft overeenkomstig de bepalingen van de Belgische wetten.
Het misdrijf, buiten het Belgisch grondgebied door Belgen of vreemdelingen gepleegd, wordt in België niet bestraft, behoudens in de bij wet bepaalde gevallen.
Het misdrijf is op het grondgebied van het Rijk gepleegd wanneer een van de constitutieve of verzwarende bestanddelen ervan materieel op dat grondgebied heeft plaatsgevonden.
```

### social-penal-code-aggravation-act-2025-12-19 p-9d842bef04e5e17bfe606056 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
HOOFDSTUK 2. - Verhoging van opdecimes
```

### social-penal-code-aggravation-act-2025-12-19 p-bb94911432f8080c435524d0 (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 2. In artikel 1, eerste en tweede lid, van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten, laatstelijk gewijzigd bij de wet van 25 december 2016, wordt het woord "zeventig" telkens vervangen door het woord "negentig".
HOOFDSTUK 3. - Geldboete voor inbreuk op het Sociaal Strafwetboek met een verzwarende factor
```

### social-penal-code-aggravation-act-2025-12-19 p-44dbff1e5c209965abbb82c7 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 3. Artikel 110/1 van het Sociaal Strafwetboek, ingevoegd bij de wet van 15 mei 2024, wordt aangevuld met twee leden, luidende:
"Als een strafrechtelijke geldboete opgelegd wordt, mag het bedrag ervan niet lager zijn dan de helft van het maximumbedrag van de strafrechtelijke geldboete voorzien in de sanctie van niveau 4 in artikel 101 van dit Wetboek.
De voorgaande leden zijn niet van toepassing op inbreuken waarbij het feit dat deze wetens en willens gepleegd werden reeds als verzwarend bestanddeel in aanmerking werd genomen om het toepasselijke sanctieniveau te verhogen van een lager sanctieniveau naar de sanctie van niveau 4.".
```

### social-penal-code-aggravation-act-2025-12-19 p-9cbd76465c29c156a7cc8ea1 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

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
Dossiernummer : 2025121918
Naar boven
Naar boven
```

### social-penal-code-aggravation-act-2025-12-19 p-896b7e4c44bf199b92deda4b (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Titel
2025009854
19 DECEMBER 2025. - Wet betreffende de verhoging van opdecimes en de verzwaring van de geldboete voor inbreuk op het Sociaal Strafwetboek met een verzwarende factor
Bron: Sociale Zekerheid
Publicatie: 30 december 2025
Nummer: 2025009854
bladzijde: 98735
Dossiernummer: 2025-12-19/18
Inwerkingtreding : 1 februari 2026
Deze tekst heeft de volgende teksten gewijzigd:
1952030505 2010A09589
```

### social-penal-code-aggravation-act-2025-12-19 p-8b974c2a2c46cc29a7b78252 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Inhoudstafel
HOOFDSTUK 1. - Voorafgaande bepaling
```

### chamber-doc-56-1373-001-social-penal-code-bill p-dc91535363a859ccc5657335 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
de opdecimes als die betreffende de toepassing van décimes additionnels et celles concernant l’application
de strafwet in de tijd. Het is echter niet de bedoeling de la loi pénale dans le temps. Cependant, l’intention
om de oude en nieuwe regels te combineren om zo n’est pas d’envisager de combiner les règles anciennes
het meest gunstige regime te verkrijgen. Het doel is et nouvelles afin d’obtenir le régime le plus favorable.
om de situatie te verduidelijken, aangezien er op korte L’objectif est de clarifier la situation, car deux changements
tijd twee wijzigingen plaatsvinden: enerzijds worden de interviennent en peu de temps: d’une part, les décimes
opdecimes verhoogd bij wet van 19 december 2025 be- sont augmentés par la loi du 19 décembre 2025 relative à
treffende de verhoging van de bijkomende opdecimes la majoration des décimes additionnels et à l’aggravation
en de verzwaring van de geldboeten in geval van een des amendes en cas d’infraction au Code pénal social
inbreuk op het Sociaal Strafwetboek begaan met een commise avec un facteur aggravant, et d’autre part, le
verzwarende omstandigheid, en anderzijds integreert het nouveau Code pénal intègre les décimes actuels dans
nieuwe Strafwetboek de huidige decimes in het bedrag le montant des amendes pénales.
van de strafrechtelijke geldboeten.
De tekst die aan de Raad van State ter advies werd Le texte soumis au Conseil d’État pour avis a été
voorgelegd, is volledig herwerkt om rekening te houden entièrement remanié afin de tenir compte des obser-
met de opmerkingen die in zijn advies zijn geformuleerd. vations formulées dans son avis.
De wijzigingen die op de wet van 5 maart 1952 worden Les modifications qui sont apportées à la loi
aangebracht, zijn als volgt: du 5 mars 1952 sont les suivantes:
In het eerste lid van de wet van 5 maart 1952 vervangt Dans l’alinéa 1er de la loi du 5 mars 1952, le projet de
het wetsontwerp de woorden “zeventig opdecimes” door loi remplace les mots “septante décimes” par les mots
```

### chamber-doc-56-1373-001-social-penal-code-bill p-12fe0c0cad775cd933962218 (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
de woorden “2,5 opdecimes”. Met de inwerkingtreding “2,5 décimes”. Avec l’entrée en vigueur du nouveau
van het nieuwe Strafwetboek (8 april 2026) worden alle Code pénal (8 avril 2026), toutes les amendes pénales
strafrechtelijke geldboeten die worden opgelegd op basis prononcées sur la base du nouveau Code pénal ainsi
van het nieuwe Strafwetboek en bijzondere wetten en que des lois et règlements particuliers sont augmentées
reglementen verhoogd met 2,5 opdecimes, zonder dat de 2,5 décimes, sans que cela ne change le caractère
dit het juridisch karakter van deze straffen wijzigt. juridique de la peine.
Het bedrag van de opdecimes wordt vastgesteld op 2,5, Le montant des décimes additionnels est fixé à 2,5, dès
aangezien het nieuwe Strafwetboek alle strafrechtelijke lors que le nouveau Code pénal augmente l’ensemble
geldboeten verhoogt om de teller van de opdecimes des amendes pénales afin de remettre le compteur des
op nul te zetten ten opzichte van de huidige situatie (de décimes additionnels à zéro par rapport à la situation
geldboeten worden met 8 vermenigvuldigd) en de wet actuelle (les amendes sont multipliées par 8) et que la
van 19 december 2025 betreffende de verhoging van loi du 19 décembre 2025 relative à la majoration des
opdecimes en de verzwaring van de geldboete voor in- décimes additionnels et à l’aggravation des amendes en
breuk op het Sociaal Strafwetboek met een verzwarende cas d’infraction au Code pénal social commise avec un
factor, de opdecimes verhoogt tot 90. De combinatie van facteur aggravant augmente les décimes additionnels
deze twee elementen leidt tot een toepasselijke coëf- à 90. La combinaison de ces deux éléments conduit
ficiënt van 2,5, waardoor de bedragen met 1,25 worden à fixer le coefficient applicable à 2,5, ce qui amène à
vermenigvuldigd ((0,025 + 0,1) × 10). multiplier les montants par 1,25 ((0,025 + 0,1) × 10).
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
14 DOC 56 1373/001
```

### chamber-doc-56-1373-001-social-penal-code-bill p-cf1ed301404a73ca32a7f939 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Het wetsontwerp wijzigt ook het tweede lid van de Le projet de loi modifie également l’alinéa 2 de la loi
wet van 5 maart 1952. De wijziging heeft tot doel niet du 5 mars 1952. La modification vise à se référer non plus
langer te verwijzen naar de bijzondere wet of naar bij- à la loi spéciale ou à des règlements particuliers mais
zondere reglementen, maar naar de bijzondere wetten aux lois et règlements particuliers. Ce changement est
en reglementen. Deze wijziging wordt voorgesteld in ad- proposé par l’avis 2025/008 du 19 novembre 2025 que
vies 2025/008 van 19 november 2025 dat de Adviesraad le Conseil consultatif a rendu sur le présent projet de
heeft uitgebracht over dit wetsontwerp. De Raad vraagt loi. Le Conseil se demande s’il ne conviendrait pas
zich af of het niet aangewezen is om na te gaan of het d’examiner s’il y a réellement lieu de mentionner les
werkelijk nodig is de term “loi spéciale” te vermelden, termes “loi spéciale”, compte tenu de la définition donnée
gelet op de definitie die aan dit begrip in het Belgische à cette notion en droit belge. De plus, il est opportun
recht wordt gegeven. Bovendien is het wenselijk om de d’utiliser la notion de “lois et règlements particuliers”
term “bijzondere wetten en reglementen” te gebruiken om afin d’assurer l’harmonisation avec le reste de l’article.
de harmonisatie met de rest van het artikel te waarbor- Les termes utilisés correspondent aussi à ceux qui sont
gen. De gebruikte termen stemmen eveneens overeen repris à l’article 77 du nouveau Code pénal qui stipule
met de termen die zijn opgenomen in artikel 77 van het ce qui suit: “À défaut de dispositions contraires dans
nieuwe Strafwetboek, dat als volgt luidt: “Bij gebreke van le livre II ainsi que dans les lois et règlements particu-
andersluidende bepalingen in boek II en in de bijzondere liers, les dispositions du présent livre s’appliquent aux
wetten en verordeningen, worden de bepalingen van dit infractions prévues au livre II ainsi que dans les lois et
boek toegepast op de misdrijven die bij boek II alsook règlements particuliers.”.
bij die bijzondere wetten en verordeningen strafbaar
```

### chamber-doc-56-1373-001-social-penal-code-bill p-8b2b9918da3c6d18f783084c (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
artikel 78, § 1, tweede lid, van het nieuwe Strafwetboek nouveau Code pénal s’applique. Or, cet article distingue
van toepassing is. Dit artikel maakt echter een onder- selon que les faits sont antérieurs ou postérieurs à
scheid naargelang de feiten vóór of na de inwerkingtreding l’entrée en vigueur du nouveau Code pénal. L’exposé
van het nieuwe Strafwetboek hebben plaatsgevonden. des motifs indique pourtant que les amendes doivent
De memorie van toelichting geeft nochtans aan dat de être augmentées de nonante décimes additionnels,
geldboeten moeten worden verhoogd met negentig sans modifier l’article 78 précité. Le Conseil d’État
opdecimes, zonder artikel 78 zelf te wijzigen. De Raad recommande d’adapter directement l’article 78, § 1er,
van State beveelt aan artikel 78, § 1, tweede lid, van het alinéa 2, du nouveau Code pénal en prévoyant une
nieuwe Strafwetboek rechtstreeks aan te passen door multiplication par dix.
een vermenigvuldiging met tien te voorzien.
De opmerking van de Raad van State kan als volgt Il peut être répondu à la remarque du Conseil d’État
worden beantwoord: De aanpassing van artikel 78 van comme suit: L’adaptation de l’article 78 du nouveau Code
het nieuwe Strafwetboek is niet opgenomen in het huidige pénal ne figure pas dans le présent projet, dès lors qu’elle
ontwerp, aangezien zij zal worden uitgevoerd via een sera réalisée par voie d’amendement au projet de la loi
amendement op het wetsontwerp tot wijziging van de modifiant la loi du 29 février 2024 introduisant le livre Ier
wet van 29 februari 2024 tot invoering van Boek I van du Code pénal et la loi du 29 février 2024 introduisant
het Strafwetboek en de wet van 29 februari 2024 tot le livre II du Code pénal (Doc. parl., DOC 56 1160/002).
invoering van Boek II van het Strafwetboek (Parl. St.,
DOC 56 1160/002).
Volgens het derde lid in ontwerp blijven de feiten die Selon l’alinéa 3 en projet, les faits antérieurs à l’entrée
```

### chamber-doc-56-1373-001-social-penal-code-bill p-cea0d2f18e3456d586e6a3f6 (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
dateren van vóór de inwerkingtreding van het nieuwe en vigueur du nouveau Code pénal restent soumis à
Strafwetboek onderworpen aan het oude Strafwetboek l’ancien Code pénal et aux lois applicables au moment
en aan de wetten die van toepassing waren op het des faits. Pour le Conseil d’État, cette approche n’est pas
moment van de feiten. Voor de Raad van State is deze correcte: “Les règles énoncées au Livre Ier du nouveau
aanpak niet correct: “De regels van Boek I van het nieuw Code pénal s’appliquent aux faits commis à partir de
Strafwetboek zijn van toepassing op feiten gepleegd vanaf l’entrée en vigueur de ce nouveau code, ainsi qu’aux
de inwerkingtreding van dit nieuwe wetboek, alsook voor faits antérieurs à cette entrée en vigueur si le nouveau
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
DOC 56 1373/001 13
feiten die dateren van voor deze inwerkingtreding indien dispositif donne concrètement lieu à une peine moins
het nieuwe systeem in concreto tot een mildere straf leidt. sévère. Ni les mécanismes de conversion du nouveau
De conversiemechanismes uit het nieuw Strafwetboek Code pénal ni les dispositions de la loi du 5 mars 1952 ne
noch de bepalingen in de wet van 5 maart 1952, kunnen peuvent porter atteinte au principe de la non-rétroactivité
afbreuk doen aan het in artikel 2 nieuw Sw. bevestigde de la loi pénale, consacré par l’article 2 du nouveau C.
principe van de niet-retroactiveit van de strafwet, onder pén., sous réserve de l’application rétroactive des lois
voorbehoud van de retroactieve toepassing van de mil- pénales plus clémentes. (point 9)”.
dere strafwetten” (punt 9).
Deze opmerking van de Raad van State kan als Il peut être répondu à cette observation du Conseil
volgt worden beantwoord: De voorgestelde bepalingen d’État de la manière suivante: Les dispositions proposées
combineren zowel de regels inzake de toepassing van combinent à la fois les règles relatives à l’application des
```

### chamber-doc-56-1373-001-social-penal-code-bill p-d408216015168477b40adbda (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
derde lid van artikel 110 van het Sociaal Strafwetboek différentes, un 3° est inséré dans cet article modificatif
echter verschillend zijn, wordt in een bepaling onder 3° au lieu d’insérer les deux modifications dans le 2°.
ingevoegd in dit artikel in plaats van beide wijzigingen
in de bepaling onder 2° op te nemen.
```

### chamber-doc-56-1373-001-social-penal-code-bill p-236dd8ad99820ff0e4142145 (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 31 Art. 31
Deze bepaling wijzigt artikel 110/1 van het Sociaal Cette disposition modifie l’article 110/1 du Code pénal
Strafwetboek. Het moreel bestanddeel wordt in dit social. La composante morale est adaptée dans cet
artikel aangepast. Overeenkomstig het opzet van het article. Conformément à l’économie du nouveau Code
nieuwe Strafwetboek moet het algemeen opzet worden pénal, l’intention générale doit être mentionnée dans
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
36 DOC 56 1373/001
vermeld in de beschrijving van de inbreukdoor de huidige la description de l’infraction par le remplacement de la
terminologie (wetens en willens) te vervangen door het terminologie actuelle (sciemment et volontairement) par
woord “opzettelijk”. le mot “délibérément”.
```

### chamber-doc-56-1373-001-social-penal-code-bill p-4bb460c053f8b886c60e501a (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 32 Art. 32
Deze bepaling wijzigt artikel 113 van het Sociaal Cette disposition modifie l’article 113 du Code pénal
Strafwetboek. Het nieuwe Strafwetboek maakt een social. Le nouveau Code pénal met fin à la division
einde aan de driedeling tussen overtreding/wanbedrijf/ tripartite entre contravention/délit/crime. Dès lors, les
misdaad. Daarom worden de verwijzingen naar deze références à ces notions sont remplacées. Pour être en
begrippen vervangen. Om in overeenstemming te zijn concordance avec le nouveau Code pénal, il est proposé
met het nieuwe Strafwetboek, wordt voorgesteld om het de supprimer le mot “délictueuse” dans l’article 113.
woord “misdadig” in artikel 113 te schrappen.
Overeenkomstig advies nr. 78.472/16 van 24 decem- Conformément à l’avis n° 78.472/16 du 24 dé-
ber 2025 (punt 23) van de Raad van State worden de cembre 2025 (point 23) du Conseil d’État, les mots “à
woorden “driemaal” vervangen door de woorden “telkens”. trois reprises” sont remplacés par les mots “chaque fois”.
```

### chamber-doc-56-1373-001-social-penal-code-bill p-1bce43449a6eb63f8a16f497 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
artikel 9, eerste lid van het wetsontwerp betreffende de de loi relatif à la numérotation du nouveau Code pénal.
nummering van het nieuwe Strafwetboek.
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
46 DOC 56 1373/001
```

### chamber-doc-56-1373-001-social-penal-code-bill p-2234b6e075b7b51a1fe55cc3 (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 56 Art. 56
Dit artikel wijzigt artikel 233 van het Sociaal Straf- Cet article modifie l’article 233 du Code pénal social.
wetboek.
De toelichting over het moreel bestanddeel die in Le commentaire portant sur l’élément moral développé
```

### chamber-doc-56-1373-001-social-penal-code-bill p-4e777d6e08874120257c81d8 (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
artikel 31 van het wetsontwerp werd ontwikkeld, kan à l’article 31 du projet de loi peut être repris ici.
hier worden hernomen.
Naar aanleiding van advies nr. 78.472/16 van 24 de- Suite à l’avis n° 78.472/16 du 24 décembre 2025
cember 2025 (punt 23) van de Raad van State worden de (point 23) du Conseil d’État, les mots “à trois reprises”
woorden “driemaal” geschrapt omdat hun aanwezigheid sont supprimés car leur présence ne se justifie pas.
niet gerechtvaardigd is.
```

### chamber-doc-56-1373-001-social-penal-code-bill p-49bb14ca968181cc21ae7d51 (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 57 Art. 57
Dit artikel wijzigt artikel 234 van het Sociaal Straf- Cet article modifie l’article 234 du Code pénal social.
wetboek.
De toelichting over het moreel bestanddeel die in Le commentaire portant sur l’élément moral développé
```

### chamber-doc-56-1373-001-social-penal-code-bill p-b989d40f4018b0580352cce5 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
maken van het ondoorzichtige systeem van opdeciemen.
12. In dezelfde geest valt niet te begrijpen dat de artikelen 19 12. Dans le même ordre d’idées, il est incompréhensible que
en 20 van het voorontwerp voorzien in een actualisering van de les articles 19 et 20 de l’avant-projet prévoient une actualisa-
bedragen van de geldboeten (strafrechtelijk en administratief) tion des montants des amendes (pénales et administratives)
in het Sociaal Strafwetboek, gelijk aan de actualisering in het dans le Code pénal social, équivalente à l’actualisation dans
Strafwetboek (namelijk een vermenigvuldiging met acht) en le Code pénal (à savoir une multiplication par huit) et que les
de stellers tegelijkertijd uitgaan van een bijkomende actua- auteurs se fondent en même temps sur une actualisation
lisering aan de hand van de wet van 5 maart 1952 (namelijk supplémentaire en s’appuyant sur la loi du 5 mars 1952 (à
de verhoging met 2,5 deciemen, zoals opgenomen in artikel 2 savoir une majoration de 2,5 décimes, telle qu’elle est inscrite
van het voorontwerp). à l’article 2 de l’avant-projet).
Het ligt immers voor de hand de bedragen van de sanctie- Il va en effet de soi qu’il faut multiplier par dix (plutôt que
niveaus in de artikelen 101 en 101/1 Soc.Sw. onmiddellijk in par huit), immédiatement dans l’avant-projet, les montants des
het voorontwerp te vermenigvuldigen met tien (in de plaats niveaux de peine fixés aux articles 101 et 101/1 du C. pén.
van met acht), en dit met ingang van de datum van inwer- soc., et ce à partir de la date d’entrée en vigueur du nouveau
kingtreding van het nieuw Strafwetboek (namelijk de datum Code pénal (à savoir la date d’entrée en vigueur de la loi dont
van inwerkingtreding van de thans aan te nemen wet). Dit l’adoption est actuellement envisagée). Cela suppose l’abro-
veronderstelt de opheffing van artikel 102 Soc.Sw. Ook hier gation de l’article 102 du C. pén. soc. Sur ce point également,
staat het aan de toekomstige wetgever om te beslissen of hij il appartiendra au législateur futur de décider s’il procédera à
een actualisering van de geldboeten zal doorvoeren door een une actualisation des amendes en adaptant les articles 101 et
aanpassing van de artikelen 101 en 101/1 Soc.Sw., of door 101/1 du C. pén. soc. ou en recourant à nouveau au système
```

### chamber-doc-56-1373-001-social-penal-code-bill p-137607982e6acc6e6ac2bd77 (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
opnieuw gebruik te maken van het ondoorzichtige systeem opaque des décimes additionnels.
van opdeciemen.
HOOFDSTUK 3 - WIJZIGING VAN DE WET VAN 2 JUNI 2010 CHAPITRE 3 - MODIFICATION DE LA LOI DU 2 JUIN 2010
HOUDENDE BEPALINGEN VAN HET SOCIAAL STRAFRECHT COMPORTANT DES DISPOSITIONS DE DROIT PÉNAL
SOCIAL
13. Bij dit hoofdstuk worden geen opmerkingen gemaakt. 13. Ce chapitre n’appelle aucune observation.
HOOFDSTUK 4 - WIJZIGINGEN VAN HET SOCIAAL CHAPITRE 4 - MODIFICATIONS DU CODE PÉNAL SOCIAL
STRAFWETBOEK
Algemene opmerking Observation générale
14. In het nieuw Strafwetboek wordt het begrip “wetens 14. Dans le nouveau Code pénal, la notion de “sciemment
en willens” vervangen door het begrip “opzettelijk” om aan te et volontairement” est remplacée par la notion de “délibéré-
duiden dat voor die misdrijven een algemeen opzet volstaat ment” pour indiquer qu’en ce qui concerne ces infractions,
voor de strafbaarstelling. Eenzelfde werkwijze wordt gevolgd une intention générale suffit pour leur incrimination. Un même
voor onder andere het ontworpen artikel 110/1 Soc.Sw. (arti- procédé est suivi, entre autres, pour l’article 110/1, en projet,
kel 28 van het voorontwerp). du C. pén. soc. (article 28 de l’avant-projet).
Het voorontwerp brengt deze wijziging evenwel niet aan in L’avant-projet n’apporte toutefois pas cette modification
```

### chamber-doc-56-1373-001-social-penal-code-bill p-9fd076c2139ca964584af954 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
artikel 237 Soc.Sw. waar het begrip “wetens en willens” ook à l’article 237 du C. pén. soc. où la notion de “sciemment et
voorkomt. Dit moet worden verholpen. volontairement” apparaît également. Il y a lieu d’y remédier.
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
80 DOC 56 1373/001
```

### subcontracting-act-2024-05-15 p-70b20d3fbbe2e189be1bd630 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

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
Dossiernummer : 2024051519
Naar boven
Naar boven
```

### subcontracting-act-2024-05-15 p-1c1034a374b5e7dd7bf7ee48 (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Titel
2024202958
15 MEI 2024. - Wet houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 21 juni 2024
Nummer: 2024202958
bladzijde: 77739
Dossiernummer: 2024-05-15/19
Inwerkingtreding : 1 juli 2024
Erratum :Publicatie van 19 juli 2024, nummer 2024007195, bladzijde 86567, Erratum. beeld van de officiële publicatie
Deze tekst heeft de volgende teksten gewijzigd:
2002012847 1981001359 2007002098 2007002099 1967070305 2010009590 1965041207 1981001048 1987012597 1944122850 1978070303 1969062710 2015205102 2010A09589
2 uitvoeringbesluiten
```

### subcontracting-act-2024-05-15 p-c4b939e401c34ba675154bfe (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepaling
```

### social-penal-code-2010 p-a16320018968adeabedc8c48 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 233. Onjuiste of onvolledige verklaringen betreffende de sociale voordelen
```

### social-penal-code-2010 p-c8dc74f40e8243c3b57e74a7 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 229. Tewerkstelling van een werkloze of van een persoon die een uitkeringsverzekering geniet
Met een sanctie van niveau 4 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die een persoon
doet werken of laat werken van wie hij weet dat deze uitkeringen wegens primaire ongeschiktheid of invaliditeit
geniet krachtens de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen,
gecoördineerd op 14 juli 1994, of dat die werkloosheidsuitkeringen geniet waarop hij geen recht heeft uit hoofde
van die tewerkstelling.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
HOOFDSTUK 10. - De inbreuken van valsheid, van het gebruik van valse stukken, van onjuiste of onvolledige
verklaringen en van oplichting in het sociaal strafrecht
```

### social-penal-code-2010 p-4c3bdc6889985bcf36129f53 (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 230. Definities
Voor de toepassing van dit hoofdstuk wordt verstaan onder :
1° " sociaal voordeel " : een subsidie, een vergoeding, een uitkering of iedere andere financiële tegemoetkoming
die verleend of toegekend wordt op grond van de wetten en besluiten betreffende één van de aangelegenheden
die vallen onder de bevoegdheid van de arbeidsgerechten;
2° " bijdrage " : een bijdrage die verschuldigd of betaald is op grond van de wetten en besluiten betreffende één
van de aangelegenheden die vallen onder de bevoegdheid van de arbeidsgerechten.
```

### social-penal-code-2010 p-7ce9a3031f0ce58a2010394a (context by lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 231. Uitsluitingen
De in de artikelen 232 tot 235 bedoelde sancties worden toegepast met uitsluiting van de toepassing van [1 de
artikelen 451, 479, 480 en 691 van het Strafwetboek]1.
----------
(1)<W 2026-03-16/16, art. 55, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-3f91a00b79a77682a359f6b3 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
, loon- en tewerkstellingsvoorwaarden, wordt er rekening gehouden met dit gebrek aan informatie bij het bepalen
van de sanctie overeenkomstig het eerste en derde lid van dit artikel.]1
Pagina 62 van 130 Copyright Belgisch S taatsblad 10-09-2026
----------
(1)<W 2020-06-12/05, art. 18, 046; Inwerkingtreding : 30-07-2020>
(2)<W 2026-03-16/16, art. 1, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-e883483edb6eb643587bd161 (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 110/1. [1 Verzwarende factor
Wanneer de inbreuk bestraft wordt met een sanctie van niveau 4, maakt de omstandigheid dat hij [3
opzettelijk]3 gepleegd werd, een verzwarende factor uit die de rechter in overweging moet nemen bij de keuze
van de sanctie onder de sancties van niveau 4 en bij de keuze van de bijzondere strafsancties.]1
[2 Als een strafrechtelijke geldboete opgelegd wordt, mag het bedrag ervan niet lager zijn dan de helft van het
maximumbedrag van de strafrechtelijke geldboete voorzien in de sanctie van niveau 4 in artikel 101 van dit
Wetboek.
De voorgaande leden zijn niet van toepassing op inbreuken waarbij het feit dat deze wetens en willens gepleegd
werden reeds als verzwarend bestanddeel in aanmerking werd genomen om het toepasselijke sanctieniveau te
verhogen van een lager sanctieniveau naar de sanctie van niveau 4.]2
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 52, 068; Inwerkingtreding : 01-07-2024>
(2)<W 2025-12-19/18, art. 3, 071; Inwerkingtreding : 01-02-2026>
(3)<W 2026-03-16/16, art. 31, 073; Inwerkingtreding : 01-09-2026>
HOOFDSTUK 4. - De op de administratieve geldboeten toepasselijke regels
```

### social-penal-code-2010 p-ccdc2aa03a0518de161c4b2a (context by lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 111.Herhaling
[1 In geval van herhaling binnen de drie jaar die volgen op een administratieve of gerechtelijke beslissing tot
schuldigverklaring, op een administratieve beslissing tot oplegging van een administratieve geldboete van niveau
1, 2, 3 of 4 of op een gerechtelijke beslissing tot veroordeling tot een sanctie van niveau 1, 2, 3 of 4, kan het
bedrag van de administratieve geldboete op het dubbele van het maximum worden gebracht.
Deze termijn van drie jaar gaat in op de dag waarop de administratieve beslissing niet meer vatbaar is voor
beroep of op de dag waarop de gerechtelijke beslissing in kracht van gewijsde is gegaan.
De termijn wordt van de zoveelste tot de dag vóór de zoveelste berekend, vanaf de dag na de handeling of
gebeurtenis die er aanleiding toe geeft.
Deze regels zijn ook van toepassing in geval van herhaling binnen de voormelde termijn van drie jaar die volgt
op een administratieve beslissing tot schuldigverklaring of tot het opleggen van een administratieve geldboete
van een overheid die afhangt van de gefedereerde entiteiten, voor inbreuken van sociaal strafrecht, of op
gerechtelijke beslissingen tot veroordeling of tot schuldigverklaring met betrekking tot deze inbreuken.]1
----------
(1)<W 2024-05-15/19, art. 53, 068; Inwerkingtreding : 01-07-2024>
```

### social-penal-code-2010 p-d5a23f2f5a12f32e12046dec (context by lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
----------
(1)<W 2020-06-12/05, art. 19, 046; Inwerkingtreding : 30-07-2020>
```

### social-penal-code-2010 p-90ffbba0fe38bf8907e94c54 (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 115/1. [1 Verzwarende factor
Wanneer de inbreuk bestraft wordt met een sanctie van niveau 4, maakt de omstandigheid dat hij [3
opzettelijk]3 gepleegd werd, een verzwarende factor uit die de bevoegde administratie in overweging moet
nemen bij de keuze van het bedrag van de administratieve geldboete van de sanctie van niveau 4.]1
[2 Het bedrag van de opgelegde administratieve geldboete mag niet lager zijn dan de helft van het
maximumbedrag van de administratieve geldboete voorzien in de sanctie van niveau 4 in artikel 101 van dit
Wetboek.
De voorgaande leden zijn niet van toepassing op inbreuken waarbij het feit dat deze wetens en willens gepleegd
werden reeds als verzwarend bestanddeel in aanmerking werd genomen om het toepasselijke sanctieniveau te
verhogen van een lager sanctieniveau naar de sanctie van niveau 4.]2
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 56, 068; Inwerkingtreding : 01-07-2024>
(2)<W 2025-12-19/18, art. 4, 071; Inwerkingtreding : 01-02-2026>
(3)<W 2026-03-16/16, art. 33, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-ea0f0eb783e909530305d0ec (context by lk-7cf34716-000a-41f7-89d3-638e066372a6, lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 116. Uitstel
```

### social-penal-code-2010 p-adddcd9d69ae5f908379cd55 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 101/2. [1 De vervangende straffen bij niet-uitvoering van de probatiestraffen en werkstraffen
Wanneer de rechter een probatiestraf of een werkstraf van niveau 2 of 3 uitspreekt, legt hij een geldboete van
minstens 200 euro en ten hoogste 20.000 euro, of een gevangenisstraf van minstens één maand en ten
hoogste zes maanden op.
Wanneer hij een probatiestraf of een werkstraf van niveau 4 uitspreekt, legt de rechter een geldboete van
minstens 200 euro en ten hoogste 20.000 euro, of een gevangenisstraf van minstens één maand en ten
hoogste één jaar op.
Deze vervangende straffen kunnen worden toegepast in geval van de niet-uitvoering van de probatiestraf of
van de werkstraf.]1
----------
(1)<Ingevoegd bij W 2026-03-16/16, art. 23, 073; Inwerkingtreding : 01-09-2026>
```

### subcontracting-act-2024-05-15 p-34adafa647783ac63b78aaa4 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 137. In artikel 3 van de wet van 2 juni 2010 houdende bepalingen van het sociaal strafrecht worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden de woorden "of de beslissing tot schuldigverklaring" ingevoegd tussen het woord "Strafwetboek" en het woord "betwist";
2° tussen het eerste en het tweede lid wordt een lid ingevoegd, luidende:
"Wanneer de overtreder in België noch een woonplaats, noch een verblijfplaats, noch een gekozen woonplaats heeft, wordt de hem verleende termijn verlengd als volgt:
1° vijftien dagen, wanneer hij in een aangrenzend land of in het Verenigd Koninkrijk verblijft;
2° dertig dagen, wanneer hij in een ander land van Europa verblijft;
3° tachtig dagen, wanneer hij in een ander werelddeel verblijft.".
HOOFDSTUK 9. - Inwerkingtreding
```

### subcontracting-act-2024-05-15 p-1ae8874e7bd71226e0701f79 (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 138. Artikel 101/1, ingevoegd bij artikel 46 van deze wet, treedt in werking op de dag van de inwerkingtreding van de wet tot invoering van boek 1 van het Strafwetboek.
HOOFDSTUK 10. - Bevordering van de inzetbaarheid van de ontslagen werknemer bedoeld in artikel 39ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten
```

### subcontracting-act-2024-05-15 p-cb1643e119db2f18ea0fb3c0 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 139. Artikel 39ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, laatstelijk gewijzigd bij de wet van 3 oktober 2022, wordt vervangen als volgt:
"Art. 39ter. § 1. Wanneer een werknemer bij ontslag gegeven door de werkgever recht heeft op een opzeggingstermijn die, berekend overeenkomstig de bepalingen van deze wet, theoretisch minstens 30 weken bedraagt op het ogenblik van het door de werkgever gegeven ontslag, heeft hij recht op een eenmalig forfaitair budget van 1.800 euro met het oog op het volgen en bekostigen van inzetbaarheidsbevorderende maatregelen.
Onder inzetbaarheidsbevorderende maatregelen verstaat men elke maatregel, inzonderheid de opleiding en de begeleiding waaraan de werknemer deelneemt, die wordt verstrekt door een professionele dienstverlener en die bedoeld is om de werknemer in staat te stellen zelf binnen een zo kort mogelijke termijn een betrekking bij een nieuwe werkgever te vinden of een beroepsbezigheid als zelfstandige te ontplooien. Tot die maatregelen behoren met name doch niet uitsluitend: bijkomend outplacement bovenop het outplacement waarop de werknemer reeds recht heeft op grond van de bepalingen van de wet van 5 september 2001 tot verbetering van de werkgelegenheidsgraad van de werknemers, een door de bevoegde overheden erkende opleiding of omscholing, loopbaancoaching of -begeleiding.
De Koning kan bij een besluit, vastgesteld na overleg in de Ministerraad, het bedrag van het in het eerste lid bedoelde budget verhogen of verlagen.
§ 2. Het in dit artikel bedoelde budget wordt gefinancierd door middel van de werkgeversbijdragen die verschuldigd zijn op het theoretische gedeelte van de opzeggingstermijn dat meer bedraagt dan twee derden van de opzeggingstermijn, met een minimum evenwel van 26 weken, of op de met dat gedeelte overeenstemmende opzeggingsvergoeding. De Rijksdienst voor Sociale Zekerheid houdt deze werkgeversbijdragen in en stort deze door naar de Rijksdienst voor Arbeidsvoorziening overeenkomstig artikel 38, § 3vicies bis van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.
In geval een opzeggingstermijn wordt toegepast, worden de werkgeversbijdragen die overeenstemmen met het theoretische gedeelte van de opzeggingstermijn dat meer bedraagt dan twee derden van de opzeggingstermijn, met een minimum evenwel van 26 weken, vanaf het begin van de lopende opzeggingstermijn ingehouden op het loon.
§ 3. De werknemer die het budget wil opnemen waarop hij overeenkomstig dit artikel recht heeft, dient daartoe een aanvraag in bij de Rijksdienst voor Arbeidsvoorziening overeenkomstig de door de Koning vastgestelde modaliteiten.
Wanneer de werknemer is ontslagen met toepassing van een opzeggingstermijn heeft hij vanaf het begin van de opzeggingstermijn het recht om, met behoud van loon, van het werk afwezig te zijn om de inzetbaarheidsverhogende maatregelen te volgen waarop hij overeenkomstig dit artikel recht heeft.
In afwijking van het tweede lid, heeft de werknemer die in toepassing van artikel 37/13 een transitietraject volgt, tijdens de duurtijd van dit transitietraject niet het recht om met behoud van loon van het werk afwezig te zijn om inzetbaarheidsbevorderende maatregelen te volgen.
Wanneer de werknemer is ontslagen met toepassing van een opzeggingsvergoeding, dient hij zich beschikbaar te houden om de inzetbaarheidsbevorderende maatregelen te volgen die hem worden voorgesteld. Deze verplichting voor de werknemer vervalt van zodra de werknemer een nieuwe arbeidsrelatie aangaat of een zelfstandige beroepsbezigheid ontplooit.
§ 4. De bepalingen van dit artikel zijn niet van toepassing op de werknemers die worden ontslagen in het kader van een herstructurering, bedoeld bij artikel 31 van de wet van 23 december 2005 betreffende het generatiepact.
§ 5. De bepalingen van dit artikel maken het voorwerp uit van een evaluatie door de Nationale Arbeidsraad en door het Beheerscomité van de Rijksdienst voor Arbeidsvoorziening binnen een termijn van twee jaar te rekenen vanaf de inwerkingtreding ervan.".
```

### social-penal-code-2010 p-2898e3d7faa38ec84176ed98 (cited by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
§ 1. Met een sanctie van niveau 4 wordt bestraft eenieder die [1 opzettelijk]1 :
1° een onjuiste of onvolledige verklaring heeft afgelegd om geen of minder bijdragen te betalen of te doen
betalen dan die welke hij of een ander verschuldigd is;
2° heeft nagelaten of geweigerd om een verplichte verklaring af te leggen of de inlichtingen te verstrekken die
hij gehouden is te verstrekken om geen of minder bijdragen te betalen of te doen betalen dan die welk hij of een
ander verschuldigd is;
3° geen of minder bijdragen heeft betaald dan die welke hij verschuldigd is ingevolge een verklaring bedoeld in
het 1°, het nalaten of het weigeren om een verklaring af te leggen of inlichtingen te verstrekken bedoeld in het
2°, of een akte bedoeld in de artikelen 232 en 235.
Wanneer de inbreuken bedoeld in het eerste lid begaan zijn door de werkgever, zijn aangestelde of zijn
lasthebber, wordt de geldboete vermenigvuldigd met het aantal betrokken werknemers.
```

### social-penal-code-2010 p-0e276246fe7c45c8c4a29448 (cited by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
§ 2. Met een sanctie van niveau 3 wordt bestraft eenieder die [1 opzettelijk]1 heeft nagelaten te verklaren dat hij
niet langer recht heeft op een bijdragevrijstelling of -vermindering, zelfs indien dit slechts gedeeltelijk is, om geen
of minder bijdragen te betalen dan die welke hij verschuldigd is.
----------
(1)<W 2026-03-16/16, art. 57, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-aec54f8ae180164c752c5cfe (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 235. Oplichting in sociaal strafrecht
Met een sanctie van niveau 4 wordt bestraft eenieder die, met het oogmerk ofwel ten onrechte een sociaal
voordeel te bekomen of te doen bekomen, te behouden of te doen behouden, ofwel geen of minder bijdragen te
betalen of te doen betalen dan die welk hij of een ander verschuldigd is, gebruik heeft gemaakt van valse namen,
valse hoedanigheden of valse adressen, [1 constructies van ondernemingen]1 of enige andere frauduleuze
handeling aangewend heeft om te doen geloven aan het bestaan van een valse persoon, een valse onderneming,
een fictief ongeval of enige andere fictieve gebeurtenis of om op andere wijze misbruik te maken van het
vertrouwen.
Wanneer de in het eerste lid bedoelde inbreuk begaan is door de werkgever, zijn aangestelde of zijn lasthebber
om een sociaal voordeel waarop de werknemer geen recht heeft te doen bekomen of te doen behouden, wordt
de geldboete vermenigvuldigd met het aantal betrokken werknemers.
[2 De rechter kan bovendien de straffen bepaald in de artikelen 106 en 107 uitspreken.
De rechter kan enkel een exploitatieverbod, een beroepsverbod of een bedrijfssluiting opleggen indien de
inbreuk werd begaan door de werkgever, zijn aangestelde of zijn lasthebber.]2
----------
(1)<W 2024-05-15/19, art. 128, 068; Inwerkingtreding : 01-07-2024>
(2)<W 2026-03-16/16, art. 58, 073; Inwerkingtreding : 01-09-2026>
```

### social-criminal-law-amendment-act-2026-03-16 p-44befc4c0baa93133152845c (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 58. Artikel 235 van hetzelfde Wetboek, gewijzigd bij de wet van 15 mei 2024, wordt aangevuld met twee leden luidende als volgt:
"De rechter kan bovendien de straffen bepaald in de artikelen 106 en 107 uitspreken.
De rechter kan enkel een exploitatieverbod, een beroepsverbod of een bedrijfssluiting opleggen indien de inbreuk werd begaan door de werkgever, zijn aangestelde of zijn lasthebber.".
```

### chamber-doc-56-1373-001-social-penal-code-bill p-63c2af98375ccb0579620aed (cited by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
artikel 31 van het wetsontwerp werd ontwikkeld, kan à l’article 31 du projet de loi peut être repris ici.
hier worden hernomen.
Naar aanleiding van advies nr. 78.472/16 van 24 de- Suite à l’avis n° 78.472/16 du 24 décembre 2025
cember 2025 (punt 23) van de Raad van State worden de (point 23) du Conseil d’État, les mots “à trois reprises”
woorden “driemaal” geschrapt omdat hun aanwezigheid sont supprimés car leur présence ne se justifie pas.
niet gerechtvaardigd is.
```

### chamber-doc-56-1373-001-social-penal-code-bill p-8d4b7826c8e5a96d23688418 (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 58 Art. 58
Dit artikel beoogt artikel 235 van het Sociaal Straf- Cet article vise à compléter l’article 235 du Code
wetboek aan te vullen met twee leden. Het houdt ver- pénal social par deux alinéas. Il est lié au contenu de la
band met de inhoud van de wijziging die door artike- modification apportée aux articles 106 et 107 du même
len 25 en 26 van het wetsontwerp wordt aangebracht in Code par les articles 25 et 26 du projet de loi.
de artikelen 106 en 107 van hetzelfde Wetboek.
De wijzigingen van de artikelen 106, 107 en 235 van Les modifications des articles 106, 107 et 235 du
voormeld Wetboek worden aanbevolen door de Code précité sont recommandées par le Conseil consul-
Adviesraad van het sociaal strafrecht in zijn ad- tatif du droit pénal social dans son avis n° 2025/001
vies nr. 2025/001 van 29 april 2025, dat op eigen initiatief du 29 avril 2025 rendu d’initiative concernant des modi-
werd uitgebracht, betreffende de noodzakelijk door te fications nécessaires à apporter au droit pénal social à
voeren wijzigingen in het sociaal strafrecht als gevolg la suite de modifications législatives antérieures.
van eerdere wetswijzigingen.
De artikelen 106 en 107 van het Sociaal Strafwetboek Les articles 106 et 107 du Code pénal social relatifs
over bijkomende straffen, nl. het exploitatieverbod, het aux peines accessoires que sont l’interdiction d’exploiter,
beroepsverbod en de sluiting van de onderneming, l’interdiction professionnelle et la fermeture de l’entreprise,
zijn enkel van toepassing als bedoeld in boek 2 van s’appliquent uniquement si l’incrimination prévue dans
het Sociaal Strafwetboek opgenomen strafbaarstelling le livre 2 du Code pénal social le prévoit.
daarin voorziet.
Sinds hun wijziging door de wet van 15 mei 2024 hou- Depuis leur modification par la loi du 15 mai 2024 mo-
```

### unemployment-royal-decree-1991 p-3c0b92def43f006596ace872 (cited by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
Kunnen inzonderheid als dergelijke activiteiten worden beschouwd, de bescherming van het leefmilieu, de buurtveiligheid en het tegemoetkomen aan buurtnoden, de begeleiding van kinderen, jongeren en van sociaal zwakkeren, alsmede socio-culturele activiteiten die van occasionele aard of van beperkte omvang zijn;
4° ten behoeve van onderwijsinstellingen, verenigingen zonder winstoogmerk en andere niet-commerciële verenigingen, activiteiten die door hun aard of hun omvang of door hun occasioneel karakter gewoonlijk verricht worden door vrijwilligers, inzonderheid de activiteiten van personen die hulp verlenen ter gelegenheid van sociale, culturele, sportieve, caritatieve of levensbeschouwelijke manifestaties;
5° ten behoeve van de tuinbouwsektor, de activiteiten uitgeoefend binnen het Paritair Comité voor het tuinbouwbedrijf, met uitsluiting van de champignonteelt en het aanplanten en onderhouden van parken en tuinen en ten behoeve van de landbouwsector, de seizoensgebonden activiteiten overeenstemmend met arbeidspieken bij het planten en het oogsten en de andere tijdelijke activiteiten, volgens de modaliteiten en formaliteiten vastgesteld door de Ministers van Tewerkstelling en Arbeid en van Landbouw.
De activiteiten bedoeld in het eerste lid 1, 3° en 4° kunnen uitgeoefend worden wanneer het plaatselijk werkgelegenheidsagentschap niet heeft vastgesteld dat ze in de betreffende gemeente worden aangetroffen in de reguliere arbeidscircuits.) <KB 1997-07-16/36, art. 1, 062; Inwerkingtreding : 01-09-1997>
§ 4.[3 De activiteiten verricht in het kader van het plaatselijk werkgelegenheidsagentschap mogen in hoofde van de PWA-werknemer 630 activiteitsuren per kalenderjaar en 70 activiteitsuren per kalendermaand niet overschrijden.
In afwijking van het vorige lid mag de PWA-werknemer per kalendermaand evenwel slechts ten hoogste 45 activiteitsuren verrichten die betrekking hebben op de activiteiten ten behoeve van natuurlijke personen, bedoeld in § 3, eerste lid, 1°, a) en/of c) en/of ten behoeve van de lokale overheden, bedoeld in § 3, eerste lid, 3°, en/of ten behoeve van verenigingen zonder winstoogmerk, andere dan onderwijsinstellingen, en andere niet-commerciële verenigingen bedoeld in § 3, eerste lid, 4°.
In afwijking van het eerste lid mag de PWA-werknemer die seizoens- en gelegenheidsgebonden activiteiten verricht in de land- en tuinbouwsector, bedoeld in § 3, eerste lid, 5°, ten hoogste 150 activiteitsuren per kalendermaand verrichten, waarvan ten hoogste 70 activiteitsuren die geen seizoens- en gelegenheidsgebonden activiteiten in de land- en tuinbouwsector zijn, waarvan ten hoogste 45 activiteitsuren die betrekking hebben op de activiteiten bedoeld in het vorige lid.
De Minister kan, in noodsituaties en omwille van het algemeen belang, afwijkingen voorzien op de grenzen bedoeld in de vorige leden.]3
----------
(1)<KB 2009-02-13/31, art. 1, 180; Inwerkingtreding : 01-07-2009>
(2)<KB 2010-02-21/05, art. 1, 189; Inwerkingtreding : 01-07-2009>
(3)<KB 2010-02-21/05, art. 1, 189; Inwerkingtreding : 01-03-2010>
(4)<KB 2012-07-23/01, art. 11, 206; Inwerkingtreding : 01-11-2012>
(5)<DWG 2023-12-13/13, art. 214, 325; Inwerkingtreding : 01-01-2024>
Art. 79bis_WAALS_GEWEST.
<ingevoegd bij KB 1997-01-27/32, art. 1, Inwerkingtreding : 1994-06-01> (NOTA : een eerste vorm van onderhavig artikel 79bis, die bij KB 1994-05-10/31, art. 1, ingevoegd was, werd door de Raad van State vernietigd; zie preambule van KB 1997-01-27/32 ) § 1. (Het plaatselijk werkgelegenheidsagentschap bepaalt het bedrag van het inschrijvingsrecht jaarlijks of per type activiteit te betalen door de kandidaat-gebruiker bedoeld in artikel 79, zonder dat dit (7,45 EUR) per kalenderjaar, per kandidaat-gebruiker mag overschrijden. Het agentschap mag evenwel beslissen geen inschrijvingsrecht te eisen. Het mag bij het bepalen van het verschuldigde bedrag onder meer onderscheid maken naargelang de kandidaat-gebruiker een natuurlijk persoon of een rechtspersoon is.) <KB 1999-06-13/49, art. 1, A), 086; Inwerkingtreding : 01-01-2000> <KB 2001-07-13/58, art. 8, 100; Inwerkingtreding : 01-01-2002>
§ 2. (Het plaatselijk werkgelegenheidsagentschap bepaalt, binnen de in het derde lid vastgestelde grenzen, het bedrag van de aanschafprijs die de gebruiker verschuldigd is.
Het bedrag van de aanschafprijs kan variëren per soort activiteit en volgens het loonniveau in de streek. Een onderscheid kan bovendien gemaakt worden naargelang de gebruiker een natuurlijke persoon of een rechtpersoon is. Er kan eveneens een voorkeurtarief voor bepaalde categorieën van gebruikers voorzien worden.
De aanschafprijs bedraagt minstens (5,95 EUR) en ten hoogste (7,45 EUR) en dient een veelvoud van (0,25 EUR) te zijn. <KB 2001-07-13/58, art. 8, 100; Inwerkingtreding : 01-01-2002> <KB 2008-12-23/31, art. 1, 176; Inwerkingtreding : 01-01-2009 ; zie ook art. 3>
Voor activiteiten ten behoeve van de land- en tuinbouwsector bedraagt de aanschafprijs een bedrag dat niet lager mag zijn dan (5,95 EUR) en niet hoger dan (6,20 EUR). In afwijking van het eerste lid kan dit bedrag vastgesteld worden door de Minister van Tewerkstelling en Arbeid, na advies van het bevoegd Paritair Comité.) <KB 1999-06-13/49, art. 1, B), 086; Inwerkingtreding : 01-01-2000> <KB 2001-07-13/58, art. 8, 100; Inwerkingtreding : 01-01-2002> <KB 2008-12-23/31, art. 1, 176; Inwerkingtreding : 01-01-2009 ; zie ook art. 3>
```

### unemployment-royal-decree-1991 p-091f2ff427eb51c8ffb3598b (cited by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
(§ 3. De volgende activiteiten mogen in toepassing van artikel 79 worden verricht :
1° ten behoeve van natuurlijke personen
a) [1 thuishulp met huishoudelijk karakter.
Deze activiteit mag slechts uitgeoefend worden indien de volgende voorwaarden gelijktijdig vervuld zijn :
- de werkloze was op 1 maart 2004 verbonden met een PWA- arbeidsovereenkomst;
- de werkloze heeft de activiteit thuishulp met huishoudelijk karakter daadwerkelijk bij een gebruiker uitgeoefend in de loop van de periode van 18 kalendermaanden die voorafgaan aan de maand waarin hij de activiteit wil uitoefenen;
- de werkloze was na 1 maart 2004 niet gedurende een ononderbroken periode van acht maanden of meer verbonden met een arbeidsovereenkomst;
- de kandidaat-gebruiker was op 1 maart 2004 in het bezit van een in de zin van artikel 79, § 2, derde lid, gevalideerd gebruikersformulier voor het verrichten van voormelde activiteit;
- [2 [4 de werkloze is 50 jaar of ouder op 1 juli 2009 of heeft een blijvende graad van arbeidsongeschiktheid van ten minste 33 pct. heeft, vastgesteld overeenkomstig de procedure voorzien in artikel 141.]4 ]2
De voormelde periode van 18 kalendermaanden bedoeld in het vorig lid wordt verlengd met de duur van de vergoede periodes van arbeidsongeschiktheid, voor zover het volledige, ononderbroken maanden betreft en/of door overmacht.]1
b) hulp voor de bewaking of de begeleiding van zieken of kinderen;
c) hulp voor het verrichten van administratieve formaliteiten;
d) hulp voor klein tuinonderhoud;
2° ten behoeve van de lokale overheden, de activiteiten van " stadswacht " volgens de bepaling van artikel 79ter;
3° ten behoeve van de lokale overheden, activiteiten beantwoordend aan de noden waaraan niet tegemoet gekomen wordt door de reguliere arbeidscircuits, inzonderheid ingevolge het tijdelijke en exceptionele karakter van de nood of ingevolge het feit dat deze nood door recente maatschappelijke evoluties ontstaan of merkelijk toegenomen is.
Kunnen inzonderheid als dergelijke activiteiten worden beschouwd, de bescherming van het leefmilieu, de buurtveiligheid en het tegemoetkomen aan buurtnoden, de begeleiding van kinderen, jongeren en van sociaal zwakkeren, alsmede socio-culturele activiteiten die van occasionele aard of van beperkte omvang zijn;
4° ten behoeve van onderwijsinstellingen, verenigingen zonder winstoogmerk en andere niet-commerciële verenigingen, activiteiten die door hun aard of hun omvang of door hun occasioneel karakter gewoonlijk verricht worden door vrijwilligers, inzonderheid de activiteiten van personen die hulp verlenen ter gelegenheid van sociale, culturele, sportieve, caritatieve of levensbeschouwelijke manifestaties;
5° ten behoeve van de tuinbouwsektor, de activiteiten uitgeoefend binnen het Paritair Comité voor het tuinbouwbedrijf, met uitsluiting van de champignonteelt en het aanplanten en onderhouden van parken en tuinen en ten behoeve van de landbouwsector, de seizoensgebonden activiteiten overeenstemmend met arbeidspieken bij het planten en het oogsten en de andere tijdelijke activiteiten, volgens de modaliteiten en formaliteiten vastgesteld door de Ministers van Tewerkstelling en Arbeid en van Landbouw.
[7 6° ten behoeve van de personen bedoeld in 1° tot 4°, de activiteiten die een structuur, actief op het grondgebied van het betrokken PWA en geselecteerd in het kader van de door FOREm gelanceerde oproep tot het indienen van projecten in het kader van het proefproject "Territoire zéro chômeur de longue durée", voornemens is uit te voeren in het kader van het proefproject.]7
De activiteiten bedoeld [6 in het eerste lid 3°, 4° en 6°]6 kunnen uitgeoefend worden wanneer het plaatselijk werkgelegenheidsagentschap niet heeft vastgesteld dat ze in de betreffende gemeente worden aangetroffen in de reguliere arbeidscircuits.) <KB 1997-07-16/36, art. 1, 062; Inwerkingtreding : 01-09-1997>
```

### unemployment-royal-decree-1991 p-89d8ac88c232e05d48a5d32e (cited by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
§ 4.[3 De activiteiten verricht in het kader van het plaatselijk werkgelegenheidsagentschap mogen in hoofde van de PWA-werknemer 630 activiteitsuren per kalenderjaar [8 ...]8 niet overschrijden.
[8 ...]8
De Minister kan, in noodsituaties en omwille van het algemeen belang, afwijkingen voorzien op de grenzen bedoeld [8 in het vorige lid]8.]3
----------
(1)<KB 2009-02-13/31, art. 1, 180; Inwerkingtreding : 01-07-2009>
(2)<KB 2010-02-21/05, art. 1, 189; Inwerkingtreding : 01-07-2009>
(3)<KB 2010-02-21/05, art. 1, 189; Inwerkingtreding : 01-03-2010>
(4)<KB 2012-07-23/01, art. 11, 206; Inwerkingtreding : 01-11-2012>
(5)<DWG 2021-12-22/21, art. 244, 304; Inwerkingtreding : 01-01-2022>
(6)<DWG 2022-12-21/67, art. 237, 314; Inwerkingtreding : 01-01-2023>
(7)<DWG 2023-12-13/13, art. 214, 325; Inwerkingtreding : 01-01-2024>
(8)<BWG 2026-01-22/04, art. 2, 331; Inwerkingtreding : 01-01-2026>
Art. 79bis_VLAAMS_GEWEST.
<Opgeheven bij DVR 2017-07-07/30, art. 58, 273; Inwerkingtreding : 01-01-2018>
Art. 79bis_DUITSTALIGE_GEMEENSCHAP.
<ingevoegd bij KB 1997-01-27/32, art. 1, Inwerkingtreding : 1994-06-01> (NOTA : een eerste vorm van onderhavig artikel 79bis, die bij KB 1994-05-10/31, art. 1, ingevoegd was, werd door de Raad van State vernietigd; zie preambule van KB 1997-01-27/32 )
§ 1. [6 ...]6
§ 2. [6 ...]6
(§ 3. De volgende activiteiten mogen in toepassing van artikel 79 worden verricht :
1° ten behoeve van natuurlijke personen
```

### unemployment-royal-decree-1991 p-95b2a045c1ace91ab0ac2159 (context by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
(3)<KB 2012-07-23/01, art. 10, 206; Inwerkingtreding : 01-11-2012>
(4)<DVR 2016-12-09/06, art. 25, 260; Inwerkingtreding : 18-01-2017>
(5)<DVR 2017-07-07/30, art. 57, 273; Inwerkingtreding : 01-01-2018>
```

### unemployment-royal-decree-1991 p-e6700de650fb39b7273ac7e5 (cited by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
Art. 79bis.<ingevoegd bij KB 1997-01-27/32, art. 1, Inwerkingtreding : 1994-06-01> (NOTA : een eerste vorm van onderhavig artikel 79bis, die bij KB 1994-05-10/31, art. 1, ingevoegd was, werd door de Raad van State vernietigd; zie preambule van KB 1997-01-27/32 ) § 1. (Het plaatselijk werkgelegenheidsagentschap bepaalt het bedrag van het inschrijvingsrecht jaarlijks of per type activiteit te betalen door de kandidaat-gebruiker bedoeld in artikel 79, zonder dat dit (7,45 EUR) per kalenderjaar, per kandidaat-gebruiker mag overschrijden. Het agentschap mag evenwel beslissen geen inschrijvingsrecht te eisen. Het mag bij het bepalen van het verschuldigde bedrag onder meer onderscheid maken naargelang de kandidaat-gebruiker een natuurlijk persoon of een rechtspersoon is.) <KB 1999-06-13/49, art. 1, A), 086; Inwerkingtreding : 01-01-2000> <KB 2001-07-13/58, art. 8, 100; Inwerkingtreding : 01-01-2002>
§ 2. (Het plaatselijk werkgelegenheidsagentschap bepaalt, binnen de in het derde lid vastgestelde grenzen, het bedrag van de aanschafprijs die de gebruiker verschuldigd is.
Het bedrag van de aanschafprijs kan variëren per soort activiteit en volgens het loonniveau in de streek. Een onderscheid kan bovendien gemaakt worden naargelang de gebruiker een natuurlijke persoon of een rechtpersoon is. Er kan eveneens een voorkeurtarief voor bepaalde categorieën van gebruikers voorzien worden.
De aanschafprijs bedraagt minstens (5,95 EUR) en ten hoogste (7,45 EUR) en dient een veelvoud van (0,25 EUR) te zijn. <KB 2001-07-13/58, art. 8, 100; Inwerkingtreding : 01-01-2002> <KB 2008-12-23/31, art. 1, 176; Inwerkingtreding : 01-01-2009 ; zie ook art. 3>
Voor activiteiten ten behoeve van de land- en tuinbouwsector bedraagt de aanschafprijs een bedrag dat niet lager mag zijn dan (5,95 EUR) en niet hoger dan (6,20 EUR). In afwijking van het eerste lid kan dit bedrag vastgesteld worden door de Minister van Tewerkstelling en Arbeid, na advies van het bevoegd Paritair Comité.) <KB 1999-06-13/49, art. 1, B), 086; Inwerkingtreding : 01-01-2000> <KB 2001-07-13/58, art. 8, 100; Inwerkingtreding : 01-01-2002> <KB 2008-12-23/31, art. 1, 176; Inwerkingtreding : 01-01-2009 ; zie ook art. 3>
(§ 3. De volgende activiteiten mogen in toepassing van artikel 79 worden verricht :
1° ten behoeve van natuurlijke personen
a) [1 thuishulp met huishoudelijk karakter.
Deze activiteit mag slechts uitgeoefend worden indien de volgende voorwaarden gelijktijdig vervuld zijn :
- de werkloze was op 1 maart 2004 verbonden met een PWA- arbeidsovereenkomst;
- de werkloze heeft de activiteit thuishulp met huishoudelijk karakter daadwerkelijk bij een gebruiker uitgeoefend in de loop van de periode van 18 kalendermaanden die voorafgaan aan de maand waarin hij de activiteit wil uitoefenen;
- de werkloze was na 1 maart 2004 niet gedurende een ononderbroken periode van acht maanden of meer verbonden met een arbeidsovereenkomst;
- de kandidaat-gebruiker was op 1 maart 2004 in het bezit van een in de zin van artikel 79, § 2, derde lid, gevalideerd gebruikersformulier voor het verrichten van voormelde activiteit;
- [2 [4 de werkloze is 50 jaar of ouder op 1 juli 2009 of heeft een blijvende graad van arbeidsongeschiktheid van ten minste 33 pct. heeft, vastgesteld overeenkomstig de procedure voorzien in artikel 141.]4 ]2
De voormelde periode van 18 kalendermaanden bedoeld in het vorig lid wordt verlengd met de duur van de vergoede periodes van arbeidsongeschiktheid, voor zover het volledige, ononderbroken maanden betreft en/of door overmacht.]1
b) hulp voor de bewaking of de begeleiding van zieken of kinderen;
c) hulp voor het verrichten van administratieve formaliteiten;
d) hulp voor klein tuinonderhoud;
2° ten behoeve van de lokale overheden, de activiteiten van " stadswacht " volgens de bepaling van artikel 79ter;
3° ten behoeve van de lokale overheden, activiteiten beantwoordend aan de noden waaraan niet tegemoet gekomen wordt door de reguliere arbeidscircuits, inzonderheid ingevolge het tijdelijke en exceptionele karakter van de nood of ingevolge het feit dat deze nood door recente maatschappelijke evoluties ontstaan of merkelijk toegenomen is.
```

### unemployment-royal-decree-1991 p-a647ea1a1e91a46448a73b9c (context by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
De in deze paragraaf voorziene beslissingen worden genomen door een College van directeurs of hun plaatsvervangers, samengesteld uit drie leden die aangewezen worden door de Rijksdienst onder zijn ambtenaren die titularis zijn van de graad van directeur van het werkloosheidsbureau of titularis zijn van een graad van minstens rang 13, en worden met een aangetekend schrijven aan het agentschap ter kennis gebracht.
Het agentschap kan binnen een termijn van 30 kalenderdagen volgend op de ontvangst van de beslissing bij het beheerscomité beroep aantekenen. De termijn van 30 kalenderdagen is een vervaltermijn. Het beheerscomité beslist binnen een termijn van (zestig kalenderdagen) te rekenen vanaf de ontvangst van het beroepschrift.) <KB 2002-06-05/32, art. 1, 114; Inwerkingtreding : 28-06-2002, maar zie ook artikel 2 van KB 2002-06-05/32> <KB 2007-01-10/31, art. 2, 3°, 159; Inwerkingtreding : 22-01-2007; zie ook art. 3>
(§ 13. De Minister kan, op voorstel van het beheerscomité, de bedragen vermeld in § 8, eerste en derde lid, § 9, eerste lid en § 10, vierde lid, 3° elk jaar met ingang van 1 maart aanpassen, rekening houdende met de evolutie van het netto-inkomen uit laagbetaalde arbeid als loontrekkende tijdens het voorgaande kalenderjaar.
De PWA-werknemer is gerechtigd op het bedrag dat in toepassing van het vorig lid geldt op het tijdstip van de uitbetaling van de PWA-cheque door de uitbetalingsinstelling of dat geldt voor de maand waarvoor de verzekeringmaatschappij de toeslag bedoeld in § 10, vierde lid, 3°, betaalt.) <KB 2003-02-28/33, art. 1, 123; Inwerkingtreding : 01-03-2003>
----------
(1)<KB 2010-08-26/03, art. 1, 194; Inwerkingtreding : 01-09-2010; zie ook art. 2>
(2)<KB 2011-12-28/29, art. 10, 203; Inwerkingtreding : 01-01-2012>
(3)<KB 2012-07-23/01, art. 10, 206; Inwerkingtreding : 01-11-2012>
(4)<BESL 2026-02-21/01, art. 1, 330; Inwerkingtreding : 01-03-2026>
(5)<BESL 2026-10-01/03, art. 1, 335; Inwerkingtreding : 01-09-2026>
Art. 79_DUITSTALIGE_GEMEENSCHAP.
<KB 1996-11-28/36, art. 1, 055; Inwerkingtreding : 01-06-1994> § 1. [4 ...]4
§ 2. [4 Op een gebruikersformulier dat ter beschikking wordt gesteld door het plaatselijk werkgelegenheidsagentschap bedoeld in artikel 8, § 1, van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, omschrijft de kandidaat-gebruiker de door de PWA-werknemer te verrichten activiteit die men niet aantreft in de reguliere arbeidscircuits en die in het Duitse taalgebied verricht wordt.
De kandidaat-gebruiker biedt het ingevulde gebruikersformulier ter validering aan bij het plaatselijk werkgelegenheidsagentschap bedoeld in het eerste lid [9 ...]9.
Het plaatselijk werkgelegenheidsagentschap valideert het gebruikersformulier [9 ...]9 indien de aangegeven activiteit overeenkomstig 79bis, § 3, verricht mag worden en bezorgt één exemplaar aan de gebruiker. Het plaatselijk werkgelegenheidsagentschap behoudt het tweede exemplaar. [9 ...]9
[9 De gebruiker die over een gevalideerd gebruikersformulier beschikt, krijgt toegang tot een persoonlijke zone van een elektronisch portaal dat ter beschikking wordt gesteld door de Dienst voor arbeidsbemiddeling.]9
De kandidaat-gebruiker mag de activiteit slechts laten verrichten indien hij in het bezit is van een gevalideerd gebruikersformulier.
De [6 Gemeenschapsminister]6 bepaalt de inhoud en het model van het gebruikersformulier.]4
§ 3. [9 De gebruiker die over een gevalideerd gebruikersformulier beschikt, kan PWA-cheques kopen als hij:
1° die PWA-cheques bestelt via zijn persoonlijke zone op het elektronische portaal. Hij maakt aan het plaatselijk werkgelegenheidsagentschap een bedrag over dat overeenstemt met het gewenste aantal PWA-cheques vermenigvuldigd met de aanschafprijs van een PWA-cheque;
```

### unemployment-royal-decree-1991 p-d13d23dfb8956ebdd57e2157 (cited by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
2° zich de PWA-cheques ter plaatse aanschaft bij het plaatselijk werkgelegenheidsagentschap.
De aanschafprijs van een PWA-cheque bedraagt 7,00 euro. Na advies van het beheerscomité van de Dienst voor arbeidsbemiddeling kan de Gemeenschapsminister dat bedrag aanpassen.
Met een PWA-cheque wordt één activiteitsuur betaald overeenkomstig § § 5 tot 6.
Een PWA-cheque staat op naam van de gebruiker die hem heeft gekocht en kan niet aan andere gebruikers worden overgedragen.]9
(§ 4. [9 Onverminderd de voorwaarden bepaald in de wet van 14 juli 1994 betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen en de uitvoeringsbesluiten ervan, worden de volgende personen beschouwd als werkzoekenden die activiteiten kunnen uitoefenen in het kader van het plaatselijk werkgelegenheidsagentschap overeenkomstig artikel 8, § 3, van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, voor zover zij hun hoofdverblijfplaats in België hebben, niet langer onderworpen zijn aan de deeltijdse leerplicht en de wettelijke pensioenleeftijd niet hebben bereikt:
1° de werkzoekende die de leeftijd van 45 jaar nog niet heeft bereikt en al minstens één jaar als niet-werkende werkzoekende bij de Dienst voor arbeidsbemiddeling is ingeschreven;
2° de werkzoekende die de leeftijd van 45 jaar heeft bereikt en al minstens zes maanden als niet-werkende werkzoekende bij de Dienst voor arbeidsbemiddeling is ingeschreven.
In afwijking van het eerste lid kunnen werkzoekenden vanaf de eerste dag dat ze als niet-werkende werkzoekende bij de Dienst voor arbeidsbemiddeling zijn ingeschreven, activiteiten verrichten in het kader van het plaatselijk werkgelegenheidsagentschap, voor zover zij niet direct aan het werk kunnen op de primaire arbeidsmarkt en PWA-activiteiten zinvol kunnen zijn voor hun integratie op de arbeidsmarkt. Die werkzoekenden hebben een grote achterstand op de arbeidsmarkt door sociale of gezondheidsgerelateerde problemen of door een gebrek aan kwalificaties of taalkennis. In geval van sociale of gezondheidsgerelateerde problemen zijn ze bovendien niet in staat minstens halftijds te werken.
In afwijking van het eerste en het tweede lid mogen werklozen die als deeltijdse werknemers tewerkgesteld zijn en werklozen die het stelsel van werkloosheid met bedrijfstoeslag genieten of een aanvullende vergoeding voor ontslagen oudere grensarbeiders ontvangen, geen activiteit verrichten overeenkomstig dit artikel.
De Gemeenschapsminister kan, in noodsituaties en omwille van het algemeen belang, afwijkingen voorzien van de voorwaarden inzake de duur van de inschrijving bij de Dienst voor arbeidsbemiddeling als niet-werkende werkzoekende.
De periodes bepaald in artikel 3, 1°, 2°, 3°, 6° en 9°, van het besluit van 28 september 2018 tot uitvoering van het decreet van 28 mei 2018 betreffende de AktiF- en AktiF PLUS-maatregel ter bevordering van de werkgelegenheid, worden gelijkgesteld met de in het eerste, tweede en vijfde lid vermelde duur van de inschrijving bij de Dienst voor arbeidsbemiddeling als niet-werkende werkzoekende.
Het plaatselijk werkgelegenheidsagentschap bezorgt de PWA-arbeidsovereenkomst vermeld in de wet van 7 april 1999 betreffende de PWA-arbeidsovereenkomst, vóór de aanvang van de prestaties, aan de werkzoekende die prestaties verricht in het kader van een plaatselijk werkgelegenheidsagentschap.
Het plaatselijk werkgelegenheidsagentschap bezorgt aan de PWA-werknemer maandelijks een prestatieformulier waaruit blijkt dat de PWA-werknemer aan de vereisten voldoet om activiteiten te verrichten met toepassing van dit artikel. Die activiteiten mogen alleen verricht worden door PWA-werknemers die in het bezit zijn van een geldig prestatieformulier. Een PWA-werknemer kan voor verschillende gebruikers werken.
Voor elk aangevangen activiteitsuur noteert de PWA-werknemer, vóór de aanvang van de prestaties, de datum, het uur en de naam of benaming van de gebruiker op zijn prestatieformulier.]9
(§ 4bis. [4 ...]4
§ 5. [9 Op het einde van elke maand vullen de gebruiker en de PWA-werknemer samen een attest in waaruit blijkt hoeveel aangevangen activiteitsuren de PWA-werknemer bij de gebruiker heeft verricht. Dat prestatieattest wordt opgemaakt in twee exemplaren en wordt ondertekend door beide partijen.
De gebruiker bewaart zijn exemplaar gedurende één jaar.
De PWA-werknemer dient zijn prestatieattesten samen met zijn prestatieformulier maandelijks in bij de Dienst voor arbeidsbemiddeling.
De Dienst voor arbeidsbemiddeling verklaart de door de PWA-werknemer ingediende activiteitsuren ongeldig, als betrokkene niet voldoet aan de voorwaarden vermeld in paragraaf 4 of als het aantal activiteitsuren hoger is dan de grenzen vermeld in artikel 79bis, § 4.
De Dienst voor arbeidsbemiddeling betaalt aan de PWA-werknemer maandelijks een bedrag van 6,00 euro per niet ongeldig verklaard activiteitsuur dat betrokkene heeft ingediend.]9
```

### unemployment-royal-decree-1991 p-cd5f4f8f8fbce15c7439fc8c (context by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
§ 6. [9 De gebruiker heeft een PWA-tegoed dat gelijk is aan de som van de overeenkomstig § 3 aangekochte PWA-cheques, verminderd met de som van de overeenkomstig § 5 ingediende activiteitsuren die PWA-werknemers bij de gebruiker hebben verricht. De Dienst voor arbeidsbemiddeling trekt deze activiteitsuren maandelijks af van het PWA-tegoed van de gebruiker, waarbij de activiteitsuren eerst in mindering worden gebracht van de PWA-cheques die het langst geleden zijn aangekocht.
De gebruiker mag alleen activiteiten laten verrichten, als hij een positief saldo op zijn PWA-tegoed heeft. Als in een maand de door PWA-werknemers overeenkomstig § 5 ingediende, bij de gebruiker verrichte activiteitsuren het PWA-tegoed overschrijden, vordert de Dienst voor arbeidsbemiddeling het verschil, vermenigvuldigd met de in § 3, tweede lid, bepaalde aanschafprijs, terug van de gebruiker.
De gebruiker kan zijn resterende PWA-tegoed te allen tijde op verzoek en zonder opgave van redenen door de Dienst voor arbeidsbemiddeling laten terugbetalen. Het terug te betalen bedrag wordt berekend door het in het eerste lid omschreven PWA-tegoed te vermenigvuldigen met de betaalde aanschafprijs van de overeenkomstig § 3 aangekochte PWA-cheques.
In afwijking van het derde lid wordt het bedrag dat de Dienst voor arbeidsbemiddeling aan de gebruiker terugbetaalt voor de PWA-cheques die aanleiding geven tot een fiscaal attest en waarvoor de terugbetaling na het kalenderjaar van de aankoop wordt gevraagd, berekend door de aanschafprijs te vermenigvuldigen met het verschil tussen 100% en het percentage bepaald in artikel 145/21, tweede lid, van het Wetboek van de Inkomstenbelastingen 1992. Het verschil tussen de aanschafprijs en het bedrag dat de Dienst voor arbeidsbemiddeling aan de gebruiker terugbetaalt, wordt in dit geval aan het Waals Gewest betaald.]9
§ 7. [4 De Dienst voor arbeidsbemiddeling verklaart het gebruikersformulier van de gebruiker ongeldig als de gebruiker :
1° een activiteit laat verrichten die niet beantwoordt aan de activiteit vermeld op zijn overeenkomstig § 2 gevalideerd gebruikersformulier;
2° zijn verplichtingen niet nakomt die vastgelegd zijn in de wet van 7 april 1999 betreffende de PWA-arbeidsovereenkomst;
3° [9 het in paragraaf 5 vermelde maandelijkse prestatieattest niet binnen de gestelde termijn invult en ondertekent;]9
4° de in § 9, tweede lid, bedoelde tegemoetkoming in de verplaatsingskosten van de PWA-werknemer niet binnen de gestelde termijn uitbetaalt;
5° de tegemoetkoming in de verplaatsingskosten van de PWA-werknemer, vermeld in artikel 5 [9 ...]9 van het koninklijk besluit van 17 december 1999 betreffende de PWA-werknemers van wie het loon betaald wordt door de openbare centra voor maatschappelijk welzijn, niet binnen de gestelde termijn uitbetaalt;
[9 6° een negatief saldo op zijn PWA-tegoed heeft en geen gevolg geeft aan de in § 6, tweede lid, vermelde terugvordering door de Dienst voor arbeidsbemiddeling binnen een maand nadat hij daarvan schriftelijk in kennis is gesteld door de Dienst voor arbeidsbemiddeling.]9
In de gevallen vermeld in het eerste lid kan de gebruiker gedurende een periode van twaalf maanden geen activiteiten laten verrichten met toepassing van dit artikel. Tijdens die periode kan de gebruiker geen PWA-cheques aankopen en kan het plaatselijk werkgelegenheidsagentschap geen gebruikersformulier valideren dat door die gebruiker ingediend wordt.
De Dienst voor arbeidsbemiddeling bezorgt die beslissing binnen een termijn van dertig kalenderdagen aan de betrokken gebruikers.
Binnen een termijn van dertig kalenderdagen die ingaat vanaf de kennisneming van de beslissing, kan de betrokken gebruiker bij de Gemeenschapsminister beroep instellen tegen de beslissing van de Dienst voor arbeidsbemiddeling.
De Gemeenschapsminister neemt een beslissing en brengt die beslissing binnen twee maanden na ontvangst van het beroep ter kennis van de indiener van het beroep en van de Dienst voor arbeidsbemiddeling.
Indien de Gemeenschapsminister geen beslissing neemt binnen de termijn vermeld in het vijfde lid worden de straffen bepaald in het eerste en het tweede lid toegepast.
De activiteiten worden, wat de werkloze betreft, niet beschouwd als verricht in het kader van een plaatselijk werkgelegenheidsagentschap indien de werkloze te kwader trouw heeft gehandeld, inzonderheid als hij niet toegelaten activiteiten uitoefent.]4
§ 8. [9 De Dienst voor arbeidsbemiddeling bezorgt de gebruiker die een natuurlijke persoon is, elk jaar vóór 1 april een fiscaal attest waarin de bedragen worden vermeld die de gebruiker in het voorgaande kalenderjaar heeft gebruikt voor de aankoop van PWA-cheques overeenkomstig § 3.
[10 Van die bedragen worden de bedragen afgetrokken die de Dienst voor arbeidsbemiddeling aan de gebruikers heeft terugbetaald en die betrekking hebben op de PWA-cheques die in het vorige kalenderjaar overeenkomstig paragraaf 3 zijn aangekocht en waarvoor de terugbetaling overeenkomstig § 6, derde lid, ook in het vorige kalenderjaar heeft plaatsgevonden]10.
De Dienst voor arbeidsbemiddeling geeft de gegevens vermeld in de fiscale attesten elk jaar vóór 1 maart door aan de Federale Overheidsdienst Financiën.]9
```

### unemployment-royal-decree-1991 p-0cec444a09157796a2c4b234 (cited by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
a) [1 thuishulp met huishoudelijk karakter.
Deze activiteit mag slechts uitgeoefend worden indien de volgende voorwaarden gelijktijdig vervuld zijn :
- de werkloze was op 1 maart 2004 verbonden met een PWA- arbeidsovereenkomst;
- de werkloze heeft de activiteit thuishulp met huishoudelijk karakter daadwerkelijk bij een gebruiker uitgeoefend in de loop van de periode van 18 kalendermaanden die voorafgaan aan de maand waarin hij de activiteit wil uitoefenen;
- de werkloze was na 1 maart 2004 niet gedurende een ononderbroken periode van acht maanden of meer verbonden met een arbeidsovereenkomst;
- de kandidaat-gebruiker was op 1 maart 2004 in het bezit van een in de zin van artikel 79, § 2, derde lid, gevalideerd gebruikersformulier voor het verrichten van voormelde activiteit;
- [2 [4 de werkloze is 50 jaar of ouder op 1 juli 2009 of heeft een blijvende graad van arbeidsongeschiktheid van ten minste 33 pct. heeft, vastgesteld overeenkomstig de procedure voorzien in artikel 141.]4 ]2
De voormelde periode van 18 kalendermaanden bedoeld in het vorig lid wordt verlengd met de duur van de vergoede periodes van arbeidsongeschiktheid, voor zover het volledige, ononderbroken maanden betreft en/of door overmacht.]1
b) [6 hulp bij toezicht op, opvang, begeleiding of ondersteuning van kinderen, zieken, ouderen of personen met ondersteuningsbehoefte;]6
c) hulp voor het verrichten van administratieve formaliteiten;
d) hulp voor klein tuinonderhoud;
[5 e) kleine onderhouds- en reparatiewerken op de woonplaats van de gebruiker die op grond van hun geringe omvang niet door vaklui worden uitgevoerd;
f) het toezicht op en de verzorging van huisdieren in afwezigheid van hun eigenaar, als er geen dierenpension in de nabije omgeving is;]5
2° [5 ...]5
3° [6 ten behoeve van het Ministerie, de instellingen van openbaar nut, het Parlement en de Sociaal-Economische Raad van de Duitstalige Gemeenschap, alsook ten behoeve van de lokale besturen van het Duitse taalgebied]6, activiteiten beantwoordend aan de noden waaraan niet tegemoet gekomen wordt door de reguliere arbeidscircuits, inzonderheid ingevolge het tijdelijke en exceptionele karakter van de nood of ingevolge het feit dat deze nood door recente maatschappelijke evoluties ontstaan of merkelijk toegenomen is.
Kunnen inzonderheid als dergelijke activiteiten worden beschouwd, de bescherming van het leefmilieu, de buurtveiligheid en het tegemoetkomen aan buurtnoden, de begeleiding van kinderen, jongeren en van sociaal zwakkeren, alsmede socio-culturele activiteiten die van occasionele aard of van beperkte omvang zijn;
4° ten behoeve van onderwijsinstellingen, verenigingen zonder winstoogmerk en andere niet-commerciële verenigingen, activiteiten die door hun aard of hun omvang of door hun occasioneel karakter gewoonlijk verricht worden door vrijwilligers, inzonderheid de activiteiten van personen die hulp verlenen ter gelegenheid van sociale, culturele, sportieve, caritatieve of levensbeschouwelijke manifestaties;
5° ten behoeve van de tuinbouwsektor, de activiteiten uitgeoefend binnen het Paritair Comité voor het tuinbouwbedrijf, met uitsluiting van de champignonteelt en het aanplanten en onderhouden van parken en tuinen en ten behoeve van de landbouwsector, de seizoensgebonden activiteiten overeenstemmend met arbeidspieken bij het planten en het oogsten en de andere tijdelijke activiteiten, volgens de modaliteiten en formaliteiten vastgesteld door [5 de Gemeenschapsminister]5.
[5 ...]5
§ 4. [5 De activiteiten vermeld in het kader van het plaatselijk werkgelegenheidsagentschap mogen, voor de PWA-werknemer met [6 hoofdverblijfplaats]6 in het Duitse taalgebied, 630 activiteitsuren per kalenderjaar en 70 activiteitsuren per maand niet overschrijden.
```

### special-act-institutional-reform-1980-08-08 p-752970ddee3515a20a7e4605 (context by lk-c22859ae-a81d-499a-98d7-278a0f046960, lk-c8aef8b9-2806-47b0-b57d-6d5b0b8ea6a0)

```text
[12 ...]12
[12 ...]12
[12 ...]12
[12 2°/1 de tewerkstelling van personen die het recht op maatschappelijke integratie of het recht op financiële maatschappelijke hulp genieten;]12
3° [12 3° de tewerkstelling van buitenlandse arbeidskrachten, met uitzondering van de normen betreffende de arbeidskaart afgeleverd in het kader van de specifieke verblijfssituatie van de betrokken personen en de vrijstellingen van beroepskaarten verbonden aan de specifieke verblijfssituatie van de betrokken personen.
De vaststelling van de inbreuken kan eveneens worden verricht door de daartoe door de federale overheid gemachtigde ambtenaren.]12
[12 4° de toepassing van de normen betreffende de arbeidskaart afgeleverd in het kader van de specifieke verblijfssituatie van de betrokken personen. Het toezicht op de naleving van deze normen behoort tot de bevoegdheid van de federale overheid. De vaststelling van de inbreuken kan eveneens worden verricht door de daartoe door de gewesten gemachtigde ambtenaren;
5° de beslissings- en uitvoeringsbevoegdheid om de actieve en passieve beschikbaarheid van de werklozen te controleren en het opleggen van sancties dienaangaande.
De federale overheid blijft bevoegd voor het normatief kader voor de regelgeving inzake passende betrekking, actief zoekgedrag, administratieve controle en sancties, en voor de materiële uitvoering van de sancties, en dit zonder afbreuk te doen aan de gewestelijke bevoegdheid bedoeld in 6°.
Het gewest kan de uitoefening van zijn bevoegdheid inzake de controle op de actieve beschikbaarheid delegeren aan de federale overheid tegen betaling. In dat geval sluiten de gewestregering en de federale overheid voorafgaandelijk een overeenkomst om de kost van deze dienst te bepalen;
6° het bepalen van de voorwaarden waaronder vrijstellingen van beschikbaarheid voor de arbeidsmarkt voor uitkeringsgerechtigde werklozen met behoud van de uitkeringen in geval van studiehervatting, het volgen van een beroepsopleiding of een stage kunnen worden toegekend en de beslissing om deze vrijstelling al dan niet toe te kennen.
Voor het bepalen van de soort rechthebbende werkzoekende die voor de in eerste lid bedoelde vrijstelling in aanmerking komt, is het eensluidend advies van de Ministerraad vereist.
De gewesten kennen een financiële tegemoetkoming toe aan de federale overheid voor de in het eerste lid bedoelde vrijstellingen wanneer het percentage van vrijgestelde dagen in de loop van één jaar omwille van beroepsopleiding, studiehervatting of stage in verhouding tot het totaal aantal vergoede dagen werkloosheid van hetzelfde jaar, 12 % overschrijdt in dit gewest. De vrijstellingen voor beroepsopleidingen die voorbereiden op een knelpuntberoep en de vrijstellingen toegekend in het kader van een activiteitencoöperatie worden niet in aanmerking genomen in dit mechanisme;
7° het doelgroepenbeleid :
a) de verminderingen van de werkgeversbijdragen voor de sociale zekerheid die vastgesteld worden in functie van de eigen kenmerken van de werknemers.
De federale overheid is niet bevoegd om vermindering van werkgeversbijdragen in te voeren die vastgesteld worden in functie van de eigen kenmerken van de werknemers.
De federale overheid blijft echter bevoegd voor de structurele verminderingen van werkgeversbijdragen voor de sociale zekerheid, voor de verminderingen van werknemersbijdragen alsook voor de vermindering van werkgeversbijdragen voor de sociale zekerheid die vastgesteld worden in functie van de eigen kenmerken van de werkgever of in functie van de activiteitensector.
Evenwel zijn de gewesten bevoegd voor :
- de verminderingen voor de bagger- en sleepvaartsector en voor de koopvaardij, met uitzondering van de vermindering van werknemersbijdragen voor de sociale zekerheid voor de bagger- en sleepvaartsector;
- de verminderingen voor de sector van de sociale economie;
```

### special-act-institutional-reform-1980-08-08 p-118839aca43a2b1cecc96324 (cited by lk-c22859ae-a81d-499a-98d7-278a0f046960, lk-c8aef8b9-2806-47b0-b57d-6d5b0b8ea6a0)

```text
- de verminderingen voor onthaalouders;
- de verminderingen voor huispersoneel;
- de verminderingen voor kunstenaars.
De federale instellingen bevoegd voor de socialezekerheidsbijdragen, zijn de enige administratieve en technische operatoren.
b) de activering van de uitkeringen toegekend door de werkloosheidsverzekering of van de financiële maatschappelijke bijstand, in geval van werkhervatting, met het behoud van een uitkering die door de werkgever in mindering wordt gebracht van het loon.
De federale instellingen bevoegd voor werkloosheidsuitkeringen of bevoegd voor financiële maatschappelijke bijstand, zijn de enige administratieve en technische operatoren.
c) de toekenning van premies aan uitkeringsgerechtigde werklozen die het werk hervatten of die een beroepsopleiding hebben gevolgd;
d) de toekenning van premies aan de werkgevers en de leerlingen in het kader van stelsels van alternerend leren;
8° de bevordering van de buurtdiensten en -banen;
9° de toekenning van toelagen die tot doel hebben de bevordering van de arbeidsmogelijkheden van de oudere werknemers, de kwaliteit van de arbeidsvoorwaarden van de oudere werknemers en de organisatie van de arbeid van oudere werknemers;
10° het stelsel waarbij werknemers het recht hebben om op het werk afwezig te zijn met behoud van hun loon voor het volgen van erkende opleidingen;
11° de plaatselijke werkgelegenheidsagentschappen (PWA).
Zolang de gewesten een PWA-systeem behouden, zet de federale overheid de bestaande betaling van de werkloosheidsuitkeringen van de werknemers tewerkgesteld in het kader van een plaatselijk werkgelegenheidsagentschap voort. Indien het aantal personen dat in het PWA-systeem is tewerkgesteld gemiddeld over het jaar hoger is dan 7 291 gerechtigden wat betreft het Vlaamse Gewest en 7 466 gerechtigden wat betreft het Waalse Gewest, dan is het betrokken gewest een responsabiliseringsbijdrage verschuldigd overeenkomstig artikel 35nonies, § 3, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de gemeenschappen en gewesten;
12° in de aangelegenheid van de outplacement, de terugbetaling van de outplacementkosten aan de werkgevers, het opleggen van sancties aan de werkgevers bij gebrek aan outplacement en het opleggen van andere vereisten dan deze die het voorwerp uitmaken van de collectieve arbeidsovereenkomst nr. 51 van 10 februari 1992 betreffende outplacement, gesloten in de schoot van de Nationale Arbeidsraad, en bindend verklaard bij het koninklijk besluit van 10 april 1992 en de collectieve arbeidsovereenkomst nr. 82 van 10 juli 2002 betreffende outplacement voor werknemers van vijfenveertig jaar en ouder die worden ontslagen, bindend verklaard bij het koninklijk besluit van 20 september 2002, zoals gewijzigd bij de collectieve arbeidsovereenkomst nr. 82bis, gesloten in de schoot van de Nationale Arbeidsraad op 17 juli 2007 en bindend verklaard bij het koninklijk besluit van 3 oktober 2007;
13° de voorwaarden volgens dewelke gebruik kan worden gemaakt van uitzendarbeid in het kader van tewerkstellingstrajecten.]12
X. (Wat de openbare werken en het vervoer betreft :
1° de wegen en hun aanhorigheden;
2° de waterwegen en hun aanhorigheden;
(2°bis het juridisch stelsel van de land- en waterwegenis, welke ook de beheerder ervan zij, met uitzondering van de spoorwegen beheerd door de Nationale Maatschappij der Belgische Spoorwegen.) <W 1993-07-16/30, art. 2, § 9, 006; Inwerkingtreding : 1993-07-30>
3° de havens en hun aanhorigheden;
```

### special-act-institutional-reform-1980-08-08 p-ea40487da96632fac0ac0c86 (context by lk-c22859ae-a81d-499a-98d7-278a0f046960, lk-c8aef8b9-2806-47b0-b57d-6d5b0b8ea6a0)

```text
4° de zeewering;
5° de dijken;
6° de veerdiensten;
7° de uitrusting en de uitbating van de luchthavens en de openbare vliegvelden, met uitzondering van de luchthaven Brussel-Nationaal;
8° het gemeenschappelijk stads- en streekvervoer, met inbegrip van de bijzondere vormen van geregeld vervoer(, het taxivervoer en het verhuren van auto's met chauffeur;) <W 1993-07-16/30, art. 2, § 10, 006; Inwerkingtreding : 1993-07-30>
9° de loodsdiensten en de bebakeningsdiensten van en naar de havens, evenals de reddings- en sleepdiensten op zee.
[13 10° de regels van politie over het verkeer op waterwegen, met uitsluiting van de regelgeving inzake het vervoer van dierlijke stoffen die een gevaar vormen voor de bevolking, het vervoer van radioactieve stoffen en het vervoer van ontplofbare stoffen;
11° de regels met betrekking tot de bemanningsvoorschriften inzake de binnenvaart en de regels inzake de veiligheid van binnenschepen en binnenschepen die ook voor niet-internationale reizen op zee worden gebruikt;
12° de minimale technische veiligheidsnormen inzake het bouwen en onderhouden van wegen en hun aanhorigheden, en van waterwegen en hun aanhorigheden;
13° de reglementering inzake het vervoer van gevaarlijke goederen en uitzonderlijk vervoer over de weg, met uitsluiting van de regelgeving inzake nucleair vervoer, het vervoer van explosieven en het vervoer van dierlijke stoffen die een gevaar vormen voor de bevolking;
14° onder de voorwaarde van het afsluiten van een samenwerkingsakkoord overeenkomstig artikel 92bis, § 4nonies, en voor een periode die beperkt is tot de duur ervan, de bijkomende financiering voor investeringen in de aanleg, aanpassing of modernisering van de spoorlijnen, alsook van de bijkomende uitrusting op de onbewaakte stopplaatsen, om hun zichtbaarheid en intermodaliteit met openbaar vervoer, actieve vervoerswijzen, taxi's en autodelen te verbeteren voor zover deze verder gaan dan de investeringen die voorzien zijn in een meerjareninvesteringsplan dat effectief in voldoende financiering door de federale overheid voorziet teneinde een aantrekkelijk en performant aanbod voor het spoorvervoer dat goed aansluit op de andere vervoermiddelen te verzekeren op het gehele grondgebied, en in een door het bovengenoemde samenwerkingsakkoord vastgelegde evenredigheid ten opzichte van de federale financiering.]13
De bevoegdheden bedoeld in 2°, 3°, 4° en 9°, houden het recht in om in de territoriale wateren en op het continentaal plat de werken en aktiviteiten uit te voeren, met inbegrip van het baggeren, die noodzakelijk zijn voor de uitoefening van deze bevoegdheden.) <W 1988-08-08/30, art. 4, § 11, 002; Inwerkingtreding : 1989-01-01>
[14 XI. Het dierenwelzijn.]14
[15 XII. Wat het verkeersveiligheidsbeleid betreft :
1° het bepalen van de snelheidsbeperkingen op de openbare wegen, met uitzondering van de autosnelwegen zoals gedefinieerd in artikel 1, j), van het verdrag inzake het wegverkeer, gedaan te Wenen op 8 november 1968;
2° de regelgeving inzake het plaatsen en de technische eisen, evenals de controle op de verkeerstekens, met uitzondering van de verkeerstekens met betrekking tot douanestroken, aan overwegen en kruisingen met spoorwegen en op de militaire wegen;
3° de regelgeving inzake maximaal toegelaten massa en massa's over de assen van de voertuigen die gebruik maken van de openbare wegen, evenals de ladingzekering en de afmetingen en de signalisatie van de lading;
4° het toezicht op de naleving van de technische federale voorschriften voor voertuigen met het oog op hun inverkeerstelling en de technische keuring van voertuigen die op de weg rijden in toepassing van de federale normen, met dien verstande dat de natuurlijke en rechtspersonen gevestigd in een gewest vrij zijn om hun voertuig te laten controleren in een centrum voor technische keuring dat in een ander gewest is gelegen;
5° de homologatie van radars en andere instrumenten die gelinkt zijn met de gewestelijke bevoegdheden;
6° de reglementering inzake de scholing en examens betreffende de kennis en de vaardigheid die nodig zijn voor het besturen van voertuigen van elke categorie, met inbegrip van de organisatie en erkenningsvoorwaarden van rijscholen en examencentra en met inbegrip van het toezicht op de rijgeschiktheid van de bestuurders en de kandidaat-bestuurders die lijden aan een vermindering van hun functionele vaardigheden, met uitzondering van de federale bevoegdheid inzake het bepalen van de kennis en de vaardigheden die nodig zijn voor het besturen van voertuigen, met dien verstande dat de inwoners van een gewest vrij zijn om een rijschool te kiezen die, of examen af te leggen in een centrum dat in een ander gewest is gelegen en met dien verstande dat een in een bepaald gewest erkende rijschool eveneens in de andere gewesten werkzaam mag zijn;
```

### special-act-institutional-reform-1980-08-08 p-b3248eb598da08206257e4ba (context by lk-c22859ae-a81d-499a-98d7-278a0f046960, lk-c8aef8b9-2806-47b0-b57d-6d5b0b8ea6a0)

```text
3° de samenwerking tussen de spoorwegen, enerzijds, en de maatschappijen voor stads- en streekvervoer, anderzijds, met het oog op de coördinatie en de bevordering van het openbaar vervoer;) <W 1988-08-08/30, art. 4, § 15, 002; Inwerkingtreding : 1989-01-01
4° [18 de wijziging van de opdrachten bedoeld in artikel 5, § 1, III, tweede lid;]18
(5° de maatregelen die een weerslag hebben op het landbouwbeleid.) <W 1993-07-16/30, art. 2, § 12, 006; Inwerkingtreding : 1993-07-30>
[18 6° het vaststellen van de regels van politie over het verkeer op waterwegen.]18
§ 4. (De (Regeringen) worden betrokken bij : <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
1° (het ontwerpen van de federale regelingen inzake produktnormen [19 ...]19 , bedoeld in § 1, II, tweede lid, 1° [19 ...]19 .) <W 1993-07-16/30, art. 2, § 13, 006; Inwerkingtreding : 1994-05-07>
2° (opgeheven) <W 1993-07-16/30, art. 64, § 1, 006; Inwerkingtreding : 1993-07-30>
3° het ontwerpen van de regels van de algemene politie [19 met uitzondering van de regels van politie over het verkeer op waterwegen bedoeld in § 1, X, 10°,]19 en de reglementering op het verkeer en vervoer, alsook van de technische voorschriften inzake verkeers- en vervoermiddelen;
[19 Indien, wat de opstelling van de politieregels voor het wegverkeer betreft, in het kader van deze betrokkenheid een ongunstig advies wordt uitgebracht door een van de betrokken regeringen, organiseert de bevoegde federale overheid een interministeriële conferentie alvorens een beslissing te nemen. Bij gebrek aan een akkoord, neemt de federale Ministerraad de uiteindelijke beslissing.
Elke gewestregering kan wijzigingen aan de politieregels voor het wegverkeer voorstellen. De bevoegde federale overheid legt die ter overleg voor aan de regeringen van de drie gewesten. In geval van een consensus over die wijzigingen, neemt de Koning ze aan of dient Hij ze in de Kamer van volksvertegenwoordigers.]19
4° het ontwerpen van de regels betreffende de organisatie en de uitwerking van de veiligheid van het luchtverkeer op de regionale luchthavens en de openbare vliegvelden;
5° de uitwerking van [19 de studies over de perspectieven van energiebevoorrading]19 bedoeld in artikel 6, § 1, VII, tweede lid.) <W 1988-08-08/30, art. 4, § 16, 002; Inwerkingtreding : 1989-01-01>
(6° het ontwerpen van de federale algemene bepalingen bedoeld in artikel 9, § 1, tweede lid, van de wet van 31 december 1963 betreffende de civiele bescherming;
7° het ontwerpen van federale algemene bepalingen bedoeld in artikel 189 van de nieuwe gemeentewet.) <W 1993-07-16/30, art. 2, § 13, b), 006; Inwerkingtreding : 1993-07-30>
[19 8° het ontwerpen van de regels betreffende de organisatie en de werking van het nationaal crisiscentrum.]19
[20 § 4bis. De federale overheid wordt betrokken bij het sluiten van het samenwerkingsakkoord bedoeld in artikel 92bis, § 2, i).]20
§ 5. (De federale overheid en de betrokken Gewestregeringen bepalen in overleg de wijze waarop het beleid inzake in-, uit-, en doorvoer van afvalstoffen kan worden gecoördineerd.) <W 1993-07-16/30, art. 2, § 14, 006; Inwerkingtreding : 1993-07-30>
[21 § 5bis. Alvorens de toestemming kan worden gegeven voor een handelsvestiging, bedoeld in artikel 6, § 1, VI, eerste lid, 6°, met een netto-handelsoppervlakte van meer dan 20 000 m2 gelegen op een afstand van minder dan twintig kilometer van een ander gewest of van verschillende andere gewesten, geeft de regering van het gewest op het grondgebied waar de handelsvestiging gelegen is, kennis van het ontwerp van handelsvestiging aan de regering van elk betrokken gewest.
Indien de regering van een betrokken gewest hierom verzoekt, wordt er tussen de betrokken regeringen overleg gepleegd.]21
§ 6. De (Regeringen) geven inlichtingen : <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
```

### special-act-institutional-reform-1980-08-08 p-9ed12691025f1ef4842e925e (cited by lk-c22859ae-a81d-499a-98d7-278a0f046960, lk-c8aef8b9-2806-47b0-b57d-6d5b0b8ea6a0)

```text
1° Aan de Minister tot wiens bevoegdheid de energie behoort, over het beheer van de verenigingen van gemeenten voor gas- en electriciteitsvoorziening;
2° (opgeheven) <W 1993-07-16/30, art. 64, § 1, 006; Inwerkingtreding : 1993-07-30>
[22 § 6bis. In de aangelegenheden die tot de bevoegdheid van de federale overheid behoren, vereisen de individuele erkenning of de erkenning van rechtswege van één of meer plaatsen als toeristisch of gelijkaardig centrum, en de wijziging van de desbetreffende normering, het eensluidend advies van het betrokken gewest of de betrokken gewesten.]22
§ 7. De (Regeringen) bedoeld in de § 2 tot 6 zijn de (Regeringen) bepaald in deze wet alsmede de overheid die bevoegd is voor het andere grondgebied dan dat van het Vlaamse Gewest of het Waalse Gewest.
§ 8. (Indien een voorstel van wet, decreet of ordonnantie een materie betreft, bedoeld in de §§ 2, 2bis, 3, 3bis, 4, 5, en in artikel 11, tweede lid, vindt het overleg, de betrokkenheid of de adviesverlening van de federale overheid en de betrokken Gemeenschaps- of Gewestregeringen plaats volgens de regelen bepaald in het reglement van de Wetgevende Kamer of (het Parlement) waarbij het voorstel van wet, decreet of ordonnantie wordt ingediend.) <W 1993-07-16/30, art. 2, § 15, 006; Inwerkingtreding : 1993-07-30> <W 2006-03-27/33, art. 2, B, 032; Inwerkingtreding : 21-04-2006>
----------
(1)<W 2010-02-21/01, art. 2, 037; Inwerkingtreding : 08-03-2010>
(2)<W 2012-07-19/27, art. 5, 042; Inwerkingtreding : 14-10-2012>
(3)<W 2012-07-19/27, art. 6, 042; Inwerkingtreding : 14-10-2012>
(4)<W 2014-01-06/54, art. 14, 046; Inwerkingtreding : 01-07-2014>
(5)<W 2014-01-06/54, art. 15, 046; Inwerkingtreding : 01-07-2014>
(6)<W 2014-01-06/54, art. 16, 046; Inwerkingtreding : 01-07-2014>
(7)<W 2014-01-06/54, art. 17, 046; Inwerkingtreding : 01-07-2014>
(8)<W 2014-01-06/54, art. 18, 046; Inwerkingtreding : 01-07-2014>
(9)<W 2014-01-06/54, art. 19, 046; Inwerkingtreding : 01-07-2014>
(10)<W 2014-01-06/54, art. 20, 046; Inwerkingtreding : 01-07-2014>
(11)<W 2014-01-06/54, art. 21, 046; Inwerkingtreding : 01-07-2014>
(12)<W 2014-01-06/54, art. 22, 046; Inwerkingtreding : 01-07-2014>
(13)<W 2014-01-06/54, art. 23, 046; Inwerkingtreding : 01-07-2014>
(14)<W 2014-01-06/54, art. 24, 046; Inwerkingtreding : 01-07-2014>
```

### special-act-institutional-reform-1980-08-08 p-b3f1fe098bf4bb0cefced2dc (context by lk-c22859ae-a81d-499a-98d7-278a0f046960, lk-c8aef8b9-2806-47b0-b57d-6d5b0b8ea6a0)

```text
(15)<W 2014-01-06/54, art. 25, 046; Inwerkingtreding : 01-07-2014>
(16)<W 2014-01-06/54, art. 26, 046; Inwerkingtreding : 01-07-2014>
(17)<W 2014-01-06/54, art. 27, 046; Inwerkingtreding : 01-07-2014>
(18)<W 2014-01-06/54, art. 28, 046; Inwerkingtreding : 01-07-2014>
(19)<W 2014-01-06/54, art. 29, 046; Inwerkingtreding : 01-07-2014>
(20)<W 2014-01-06/54, art. 30, 046; Inwerkingtreding : 01-07-2014>
(21)<W 2014-01-06/54, art. 31, 046; Inwerkingtreding : 01-07-2014>
(22)<W 2014-01-06/54, art. 32, 046; Inwerkingtreding : 01-07-2014>
(23)<W 2014-01-06/54, art. 46, 046; Inwerkingtreding : 01-07-2014>
(24)<W 2018-07-30/32, art. 2, 050; Inwerkingtreding : 06-09-2018>
```

### special-act-institutional-reform-1980-08-08 p-e02b7174e90fe374a8ba8bc9 (context by lk-c22859ae-a81d-499a-98d7-278a0f046960, lk-c8aef8b9-2806-47b0-b57d-6d5b0b8ea6a0)

```text
Art. 93.De wet van 21 juli 1971 betreffende de bevoegdheid en de werking van de Cultuurraden voor de Nederlandse Cultuurgemeenschap en voor de Franse Cultuurgemeenschap, met uitzondering van de artikelen 4 en 5, en de wet van 20 januari 1978 houdende organisatie van de vormen van internationale culturele samenwerking, in toepassing van artikel [1 127, § 1]1 , van de Grondwet, worden opgeheven.
----------
(1)<W 2014-01-06/54, art. 46, 046; Inwerkingtreding : 01-07-2014>
```

### special-act-institutional-reform-1980-08-08 p-10523f7b748b47e05a62ce8e (cited by lk-c22859ae-a81d-499a-98d7-278a0f046960, lk-c8aef8b9-2806-47b0-b57d-6d5b0b8ea6a0)

```text
Art. 94.(§ 1.) Onverminderd het bepaalde in artikel 83, § 2 en 3, blijven de overheden die door de wetten en verordeningen met bevoegdheden belast zijn die onder de Gemeenschappen en de Gewesten ressorteren, die bevoegdheden uitoefenen volgens de procedures door de bestaande regels bepaald, zolang (hun Parlementen) en hun ((Regeringen)) die regels niet hebben gewijzigd of opgeheven. <W 1989-01-16/30, art. 67, § 2, 004; Inwerkingtreding : 1989-01-01> <<W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>> <W 2006-03-27/33, art. 2, C, 034; Inwerkingtreding : 21-04-2006>
[1 § 1bis. In afwijking van paragraaf 1 en uiterlijk tot 31 december 2019, blijven de instellingen die belast zijn met het administratief beheer en de uitbetaling van de gezinsbijslagen, tegen volledige vergoeding, belast met hun taken.
Zolang deze instellingen belast blijven met hun taken, kan noch een gemeenschap noch de Gemeenschappelijke Gemeenschapscommissie wijzigingen aan de essentiële elementen van dit administratief beheer en van deze uitbetaling of aan de regels ten gronde die een significante impact hebben op het administratief beheer of de uitbetaling, in werking laten treden.
Tussen de inwerkingtreding van onderhavige paragraaf en het ogenblik dat alle gemeenschappen en de Gemeenschappelijke Gemeenschapscommissie overeenkomstig het vierde lid instaan voor het administratief beheer en de uitbetalingen van de gezinsbijslagen, kunnen wijzigingen aangebracht worden aan de essentiële elementen van de modaliteiten van het administratief beheer en van deze uitbetaling of aan de regels ten gronde die een significante impact hebben op het administratief beheer of de betaling van de gezinsbijslagen, gezamenlijk door de gemeenschappen en de gemeenschappelijke gemeenschapscommissie via een samenwerkingsakkoord na overleg met de in het eerste lid bedoelde instellingen. Deze wijzigingen zijn toepasselijk ten aanzien van de gemeenschappen en de Gemeenschappelijke Gemeenschapscommissie die nog niet zelf instaan voor het administratief beheer en de uitbetaling.
Elke gemeenschap en de Gemeenschappelijke Gemeenschapscommissie staan vanaf 1 januari 2020, zelf of door middel van instellingen die zij oprichten of erkennen, volledig in voor het administratief beheer en de uitbetaling van de gezinsbijslagen. Een gemeenschap of de Gemeenschappelijke Gemeenschapscommissie kan evenwel, elk wat haar betreft, beslissen om het administratief beheer en de uitbetaling van de gezinsbijslagen eerder te verzekeren door haarzelf of door instellingen die zij opricht of erkent. In dit geval notificeert de gemeenschap of de Gemeenschappelijke Gemeenschapscommissie deze beslissing aan de Federale Staat ten minste negen maanden vóór de overname. De overname gebeurt per 1 januari en ten vroegste op 1 januari 2016.
De gemeenschappen en de Gemeenschappelijke Gemeenschapscommissie sluiten een samenwerkingsakkoord over de uitwisseling van gegevens of de centralisering ervan. In zoverre het samenwerkingsakkoord betrekking heeft op de periode vóór 1 januari 2020 is de federale overheid eveneens partij. Zolang dit samenwerkingsakkoord, niet afgesloten is, blijven de openbare instellingen bedoeld in het eerst lid instaan voor het administratief beheer van de uitwisseling en de centralisering van de gegevens.
In geval van toepassing van de derde zin van het vijfde lid, kan een koninklijk besluit, vastgesteld na overleg in de Ministerraad, bepalen welke overheidsinstelling het administratief beheer van de uitwisseling en de centralisering van de gegevens verderzet.]1
[2 § 1ter. In afwijking van § 1 en uiterlijk tot 31 december 2019, blijft de federale overheid belast, om tegen vergoeding, de persoonlijke aandelen van de rechthebbenden voor de prestaties die betrekking hebben op de bevoegdheden van de gemeenschappen op een geplafonneerde wijze te integreren in zijn maximumfactuur, behoudens wanneer één of meerdere gemeenschappen of de Gemeenschappelijke Gemeenschapscommissie het anders beslissen.
Wanneer een gemeenschap of de Gemeenschappelijke Gemeenschapscommissie beslist om niet langer een beroep te doen op deze dienst, notificeert zij deze beslissing aan de federale overheid uiterlijk tien maanden op voorhand. Deze stopzetting gebeurt op 1 januari.
In 2014 zal deze beslissing echter genotificeerd kunnen worden aan de federale overheid tot 1 oktober.]2
(§ 2. Onverminderd het bepaalde in artikel 83, §§ 2 en 3, blijven de procedures, regelingen en feitelijke toestanden die bestaan op 1 januari 1989 voor iedere aangelegenheid bedoeld in artikel 92bis, §§ 2, 3 en 4, van kracht totdat een samenwerkingsakkoord voor die aangelegenheid is gesloten.
§ 3. De procedures bedoeld in artikel 32, §§ 1 tot 4, van de gewone wet van 9 augustus 1980 tot hervorming der instellingen, zijn van toepassing wanneer er een geschil ontstaat tengevolge van de uitlegging of de toepassing van § 2 van dit artikel. Bij gebreke van consensus in het Overlegcomité bedoeld in artikel 31 van dezelfde wet, worden de partijen geacht akkoord te gaan om hun geschil te laten beslechten door het rechtscollege bedoeld bij artikel 92bis, § 5.) <W 1989-01-16/30, art. 67, § 1, 004; Inwerkingtreding : 1989-01-01>
----------
(1)<W 2014-01-06/54, art. 44, 046; Inwerkingtreding : 01-07-2014>
(2)<W 2014-01-06/54, art. 45, 046; Inwerkingtreding : 01-07-2014>
```

### special-act-institutional-reform-1980-08-08 p-a50af655735d41e6da80f3f0 (context by lk-c22859ae-a81d-499a-98d7-278a0f046960, lk-c8aef8b9-2806-47b0-b57d-6d5b0b8ea6a0)

```text
Art. 95. Deze wet treedt in werking op 1 oktober 1980.
(TITEL VI. - OVERGANGSBEPALING.) <W 1988-08-08/30, art. 17, 002; Inwerkingtreding : 1988-08-23>
```

### unemployment-royal-decree-1991 p-b601f9541df3cbfb722e0b31 (cited by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
[6 ...]6
De Gemeenschapsminister kan, in noodsituaties en omwille van het algemeen belang, afwijkingen voorzien van de grenzen bepaald in [6 het eerste lid]6.]5
----------
(1)<KB 2009-02-13/31, art. 1, 180; Inwerkingtreding : 01-07-2009>
(2)<KB 2010-02-21/05, art. 1, 189; Inwerkingtreding : 01-07-2009>
(3)<KB 2010-02-21/05, art. 1, 189; Inwerkingtreding : 01-03-2010>
(4)<KB 2012-07-23/01, art. 11, 206; Inwerkingtreding : 01-11-2012>
(5)<BDG 2017-06-08/21, art. 3, 272; Inwerkingtreding : 01-01-2018>
(6)<BDG 2022-12-22/32, art. 2, 324; Inwerkingtreding : 01-01-2023>
```

### unemployment-royal-decree-1991 p-088208e625982219994a010b (context by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
Art. 79ter.<ingevoegd bij KB 1995-11-22/31, art. 16, 051; Inwerkingtreding : 01-01-1996> § 1. De lokale overheden die met de Minister van Binnenlandse Zaken een overeenkomst afsluiten zoals bedoeld in artikel 69, eerste lid, 1°, van de wet van 30 maart 1994 houdende sociale bepalingen, kunnen ter ondersteuning van het veiligheidsbeleid voor de uitoefening van activiteiten die men niet aantreft in de reguliere arbeidscircuits, een beroep doen op bij het plaatselijk werkgelegenheidsagentschap ingeschreven werklozen. De lokale overheid moet daartoe in zijn overeenkomst met de Minister van Binnenlandse Zaken een apart hoofdstuk voorzien onder de titel "stadswacht". De werkloze die in dit kader wordt tewerkgesteld wordt "stadswachter" genoemd.
De toepassing van dit artikel kan op voordracht van de Minister van Binnenlandse Zaken uitgebreid worden tot de lokale overheden die met de bevoegde gewestregering een overeenkomst afsluiten met betrekking tot het stedelijk beleid.
De Minister van Binnenlandse Zaken bepaalt voor elke lokale overheid, bedoeld in de vorige leden, het maximaal aantal stadswachters.
Behoudens de in de volgende paragrafen voorziene afwijkingen zijn de artikelen 79 en 79bis van toepassing op de activiteiten als stadswachter.
§ 2. De lokale overheid omschrijft op het gebruikersformulier bedoeld in artikel 79, § 2 de te verrichten activiteiten, alsook het gevraagd aantal stadswachters.
§ 3. (In afwijking van de bepalingen van artikel 79, § 4, eerste lid, worden de werklozen bedoeld in voormeld artikel 79, § 4, niet ambtshalve ingeschreven voor de activiteit als stadswachter. De inschrijving voor deze activiteit gebeurt op vrijwillige basis. De bepalingen van artikel 79, § 5, zijn niet van toepassing op deze activiteit.
Het agentschap verleent voor de toewijzing van de activiteit van stadswachter voorrang aan de kandidaat stadswachters die minstens 40 jaar oud zijn.
Vóór de aanvang van de activiteit als stadswachter sluit de lokale overheid met het plaatselijk werkgelegenheidsagentschap een overeenkomst, waarin tevens bepalingen worden opgenomen aangaande de inhoud van de taak van de stadswachter, de plaats en tijdstippen van activiteit, waarbij, in afwijking van artikel 79bis, § 4, [1 eerste lid]1, de activiteit per maand gemiddeld 53 activiteitsuren omvat. De lokale overheid kan deze overeenkomst slechts beëindigen om redenen die vooraf door de gemeenteraad als voldoende erkend zijn.) <KB 1999-06-13/49, art. 2, A), 086; Inwerkingtreding : 01-01-2000> <KB 2002-09-18/32, art. 1, 118; Inwerkingtreding : 01-09-2002>
§ 4. (In afwijking van artikel 79bis, § 2, eerste lid, wordt het maandloon voor de activiteiten als stadswachter forfaitair vastgesteld op (374,18 EUR). In afwijking van artikel 79, § 3, overhandigt de lokale overheid voor het einde van de kalendermaand aan de stadswachter een PWA-chequeboekje, bevattende 53 PWA-uurcheques, elk met een aanschafprijs van (5,95 EUR). Voor de maanden waarin de stadswachter omwille van arbeidsongeschiktheid geen enkele prestatie verrichtte, wordt geen PWA-chequeboekje toegekend. Wanneer het aantal activiteitsuren in de beschouwde maand ingevolge de arbeidsongeschiktheid van de stadswachter minder dan 53 bedraagt, dienen de ontbrekende uren in de daaropvolgende maanden gepresteerd te worden. <KB 2001-07-13/58, art. 8, 100; Inwerkingtreding : 01-01-2002> <KB 2003-02-28/33, art. 2, 123; Inwerkingtreding : 01-03-2003> <KB 2008-12-23/31, art. 2, 176; Inwerkingtreding : 01-01-2009 ; zie ook art. 3>
De stadswachter heeft per PWA-cheque recht op (7,06 EUR) en hij kan, overeenkomstig artikel 79, § 8, aanspraak maken op de PWA-inkomensgarantie-uitkering.) <KB 1999-06-13/49, art. 2, B), 086; Inwerkingtreding : 01-01-2000> <KB 2001-07-13/58, art. 8, 100; Inwerkingtreding : 01-01-2002> <KB 2003-02-28/33, art. 2, 123; Inwerkingtreding : 01-03-2003>
§ 5. De werkloze wordt tijdens de maanden, waarin hij de activiteit van stadswachter uitoefent, vrijgesteld van de toepassing van de artikelen 51, § 1, tweede lid, 3° tot 6°, 56 en 58.
(§ 6. Na afloop van de overeenkomst bedoeld in § 1, eerste of tweede lid, van dit artikel, mag hetzelfde aantal PWA-werknemers gedurende maximum één jaar activiteiten blijven uitoefenen die voorheen door stadswachters werden verricht onder de voorwaarden bepaald in §§ 2, 3, 4 en 5 van dit artikel.) <KB 2002-01-28/30, art. 1, 107; Inwerkingtreding : 01-01-2002>
(§ 7. Het bedrag van euro 374,18 bedoeld in § 4, eerste lid en het bedrag van euro 7,06 bedoeld in § 4, tweede lid, kunnen jaarlijks aangepast worden overeenkomstig de regels bepaald in artikel 79, § 13.) <KB 2003-02-28/33, art. 2, 123; Inwerkingtreding : 01-03-2003>
----------
(1)<KB 2010-02-21/05, art. 2, 189; Inwerkingtreding : 01-07-2009>
Art. 79ter_VLAAMS_GEWEST.
<Opgeheven bij DVR 2017-07-07/30, art. 59, 273; Inwerkingtreding : 01-01-2018>
Art. 79ter_DUITSTALIGE_GEMEENSCHAP.
<Opgeheven bij BDG 2017-06-08/21, art. 4, 272; Inwerkingtreding : 01-01-2018>
Afdeling 8. - Langdurige werkloosheid.
```

### unemployment-royal-decree-1991 p-d84d08fe56beb722c4968b11 (context by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
§ 9. [9 De gebruiker betaalt een tegemoetkoming in de kosten die de PWA-werknemer maakt om zich te verplaatsen tussen de plaats waar de woonplaats van de PWA-werknemer zich bevindt en de plaats waar de activiteiten in het kader van het plaatselijk werkgelegenheidsagentschap worden uitgeoefend, op voorwaarde dat die afstand minstens 3,5 km bedraagt.
In afwijking van het eerste lid betaalt de gebruiker ook een tegemoetkoming in de verplaatsingskosten als de woonplaats van de PWA-werknemer en de plaats waar hij de activiteiten in het kader van het plaatselijk werkgelegenheidsagentschap uitoefent, in dezelfde plaats gevestigd zijn, maar minstens 3,5 km uit elkaar liggen.
De afstanden worden berekend op basis van de kortste route tussen het centrum van de plaats van vertrek en het centrum van de plaats van bestemming, uitgedrukt in kilometer. Zowel de heenreis als de terugreis worden in aanmerking genomen.
De tegemoetkoming van de gebruiker in de verplaatsingskosten van de PWA-werknemer die ontstaan bij het afleggen van de afstand berekend op basis van het eerste tot het derde lid, [11 bedraagt 0,45 euro per kilometer]11.
[11 De Minister kan het bedrag vermeld in het vierde lid per 1 januari van elk jaar aanpassen door het indexcijfer van de maand maart van het vorige kalenderjaar te delen door het indexcijfer van de maand maart van het voorlaatste kalenderjaar en te vermenigvuldigen met het bedrag dat op het tijdstip van de indexering geldt]11.
[11 Het bedrag dat in het vierde lid wordt vermeld en overeenkomstig het vijfde lid is geïndexeerd, wordt tot een veelvoud van 0,01 euro afgerond en dit naar boven of naar beneden, naargelang de derde decimaal al dan niet 0,005 bereikt.
Als basis voor de vergelijking van de indexcijfers dient de gezondheidsindex ingevoerd bij het koninklijk besluit van 24 december 1993 ter uitvoering van de wet van 6 januari 1989 tot vrijwaring van 's lands concurrentievermogen.]11
De gebruiker betaalt die tegemoetkoming na beëindiging van de activiteit en uiterlijk vóór het einde van de maand.]9
§ 10. (De PWA-werknemer wordt verzekerd tegen arbeidsongevallen.
[4 De Dienst voor arbeidsbemiddeling sluit, bij een erkende verzekeringsmaatschappij met vaste premies of bij een erkende gemeenschappelijke verzekeringskas, een polis af die de PWA-werknemer dezelfde voordelen waarborgt als deze die ten laste vallen van de verzekeraar door de wet van 10 april 1971 op de arbeidsongevallen.]4
[9 In geval van tijdelijke arbeidsongeschiktheid ten gevolge van een ongeval in het kader van een activiteit bedoeld in dit artikel, betaalt de verzekeringsmaatschappij, in afwijking van de artikelen 22 tot 23bis en 34 tot 39 van de voormelde wet, aan de PWA-werknemer een PWA-loon ten belope van 6,00 euro per dag arbeidsongeschiktheid, met uitsluiting van de zondag.]9
In geval van blijvende arbeidsongeschiktheid of overlijden betaalt de verzekeringsmaatschappij aan de [9 PWA-werknemer]9 een bedrag dat, in afwijking van de artikelen 34 tot 39 van de voornoemde wet, berekend wordt op een jaarlijks basisloon gelijk aan 13,85 maal het bedrag van het gemiddeld minimum maandinkomen gewaarborgd aan de werknemers die 21 jaar oud zijn en geen anciënniteit hebben in de onderneming die hen tewerkstelt, bepaald bij collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad, betreffende de waarborg van een gemiddeld minimum maandinkomen, algemeen verbindend verklaard bij koninklijk besluit.
De regeling inzake burgerlijke aansprakelijkheid voorzien in de artikelen 46, 47 en 48 van de voormelde wet van 10 april 1971 is toepasselijk op de in het eerste lid bedoelde ongevallen. Voor de toepassing van deze artikelen worden zowel de gebruiker als het plaatselijk werkgelegenheidsagentschap als werkgever aangemerkt.) <KB 1999-06-13/48, art. 2, I), 085; Inwerkingtreding : 01-01-2000>
§ 11. [4 ...]4
(§ 12.[4 ...]4
(§ 13. [4 De Gemeenschapsminister kan [6 ...]6 [9 het bedrag vermeld in § 5, vijfde lid, en § 10, derde lid,]9 aanpassen.
De PWA-werknemer heeft recht op het bedrag dat met toepassing van het eerste lid geldt op het tijdstip van de uitbetaling [9 van de ingediende, niet ongeldig verklaarde activiteitsuren]9 door de Dienst voor arbeidsbemiddeling of dat geldt voor de maand waarvoor de verzekeringmaatschappij het PWA-loon bedoeld in [9 § 10, derde lid,]9 betaalt.]4
----------
(1)<KB 2010-08-26/03, art. 1, 194; Inwerkingtreding : 01-09-2010; zie ook art. 2>
(2)<KB 2011-12-28/29, art. 10, 203; Inwerkingtreding : 01-01-2012>
```

### unemployment-royal-decree-1991 p-4c67212e28dac5cbc92fcfdb (cited by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
(3)<KB 2012-07-23/01, art. 10, 206; Inwerkingtreding : 01-11-2012>
(4)<BDG 2017-06-08/21, art. 2, 272; Inwerkingtreding : 01-01-2018>
(5)<BDG 2017-11-30/11, art. 4,1°, 280; Inwerkingtreding : 01-01-2018>
(6)<BDG 2023-12-21/41, art. 5, 317; Inwerkingtreding : 01-01-2024>
(7)<BDG 2024-06-06/25, art. 1,1°, 323; Inwerkingtreding : 01-01-2023>
(8)<BDG 2024-06-06/25, art. 1,2°-1,4°, 323; Inwerkingtreding : 01-07-2024>
(9)<BDG 2022-12-22/32, art. 1, 324; Inwerkingtreding : 01-01-2023>
(10)<BDG 2024-06-06/25, art. 1,1°, 323; Inwerkingtreding : 01-01-2023>
(11)<BDG 2024-06-06/25, art. 1,2°-1,4°, 323; Inwerkingtreding : 01-07-2024>
Art. 79_VLAAMS_GEWEST.
<KB 1996-11-28/36, art. 1, 055; Inwerkingtreding : 01-06-1994>
§ 1. [5 ...]5
§ 2. [5 ...]5
§ 3. [5 ...]5
§ 4. [5 ...]5
(§ 4bis. (De werkloze kan overeenkomstig artikel 80, 3°, vrijstelling genieten van de toepassing van afdeling 8, indien hij aantoont dat hij ten minste 180 activiteitsuren in het kader van een plaatselijk werkgelegenheidsagentschap gepresteerd heeft in de loop van een referteperiode van zes kalendermaanden vóór de maand vanaf dewelke de vrijstelling wordt gevraagd. De vrijstelling geldt voor een periode van ten hoogste zes kalendermaanden, doch kan op vraag van de werkloze opnieuw worden toegekend indien hij opnieuw de voormelde voorwaarden vervult.) <KB 2006-03-05/36, art. 10, 145; Inwerkingtreding : 15-12-2005>
[3 De werkloze die in toepassing van het eerste lid is vrijgesteld en die een blijvende graad van arbeidsongeschiktheid van ten minste 33 pct. heeft, vastgesteld overeenkomstig de procedure voorzien in artikel 141, wordt bovendien vrijgesteld van de toepassing van de artikelen 51, § 1, tweede lid, 3° tot 6°, 56 en 58.]3
De referteperiode bedoeld in het eerste lid wordt verlengd met de duur van de periodes van arbeid in loondienst, van de vergoede periodes van arbeidsongeschiktheid en van de periodes tijdens dewelke een toeslag werd toegekend in toepassing van artikel 131octies. Bij de vaststelling van de duur van deze gebeurtenissen wordt slechts rekening gehouden met volledige ononderbroken maanden.
De periode van vrijstelling van zes maanden bedoeld in het eerste lid, kan op vraag van de werknemer verlengd worden met een aantal volledige kalendermaanden gelijk aan het aantal maanden dat bekomen wordt door samenvoeging van de dagen waarvoor de werkloze een uitkering met toepassing van de wetgeving op de verplichte ziekte- en invaliditeitsverzekering of een toeslag met toepassing van artikel 131octies, ontving. Hierbij wordt evenwel slechts rekening gehouden met ziekteperiodes en periodes waarin een toeslag met toepassing van artikel 131octies werd toegekend, die gelegen zijn in de periode van vrijstelling of die daar aansluitend op volgen.) <KB 2004-02-16/32, art. 1, 130; Inwerkingtreding : 01-10-2004; voor de modaliteiten van de toepassing, zie artikel 3 van KB 2004-02-16/32>
§ 5. [5 ...]5
```

### unemployment-royal-decree-1991 p-841bfaf8ad349f84ad6b06ca (context by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
§ 6. [5 ...]5
§ 7. [5 ...]5
§ 8. (In afwijking van artikel 44 en onverminderd de bepalingen van dit besluit, kan de PWA-werknemer voor de inactiviteitsuren aanspraak maken op een PWA-inkomensgarantie-uitkering die overeenstemt met de uitkering waarop hij in toepassing van dit besluit recht heeft voor de beschouwde maand, verminderd met (2,96 EUR) per niet-ontwaarde PWA-cheque waarop hij aanspraak kan maken voor de beschouwde maand. De eventueel aan de PWA-werknemer betaalde vergoeding om zijn reële verplaatsingskosten te dekken wordt niet als loon beschouwd. <KB 2003-02-28/33, art. 1, 123; Inwerkingtreding : 01-03-2003>
[5 ...]5
De PWA-werknemer heeft per niet-ontwaarde PWA-cheque recht op (7,06 EUR). De betaling geschiedt door de uitbetalingsinstelling. Die betaalt een bedrag van (4,10 EUR) per PWA-cheque die de werknemer bij haar heeft ingediend. De uitbetalingsinstelling vordert dit bedrag, te verhogen met een bedrag tot dekking van haar administratiekosten, terug van de uitgever van de PWA-cheques. Het resterende bedrag wordt uitbetaald tesamen met de PWA-inkomensgarantie-uitkering. <KB 2003-02-28/33, art. 1, 123; Inwerkingtreding : 01-03-2003>
[5 ...]5
[5 ...]5
§ 9. [5 ...]5
§ 10. [5 ...]5
[5 ...]5
[5 ...]5
[5 ...]5
[5 ...]5
De regeling inzake burgerlijke aansprakelijkheid voorzien in de artikelen 46, 47 en 48 van de voormelde wet van 10 april 1971 is toepasselijk op de in het eerste lid bedoelde ongevallen. Voor de toepassing van deze artikelen worden zowel de gebruiker als het plaatselijk werkgelegenheidsagentschap als werkgever aangemerkt.) <KB 1999-06-13/48, art. 2, I), 085; Inwerkingtreding : 01-01-2000>
§ 11. [5 ...]5
(§ 12. [5 ...]5
(§ 13. [5 ...]5
----------
(1)<KB 2010-08-26/03, art. 1, 194; Inwerkingtreding : 01-09-2010; zie ook art. 2>
(2)<KB 2011-12-28/29, art. 10, 203; Inwerkingtreding : 01-01-2012>
```

### unemployment-royal-decree-1991 p-add60e56b7bf423fbb068397 (context by lk-c8aef8b9-2806-47b0-b57d-6d5b0b8ea6a0)

```text
----------
(1)<KB 2011-12-28/29, art. 3, 203; Inwerkingtreding : 01-01-2012>
(2)<DVR 2016-12-09/06, art. 24, 260; Inwerkingtreding : 01-09-2019>
Art. 36ter_WAALS_GEWEST.
<Opgeheven bij DWG 2017-02-02/24, art. 28, 268; Inwerkingtreding : 01-07-2017>
Art. 36ter_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
<Opgeheven door ORD 2016-03-10/16, art. 19, 250; Inwerkingtreding : 01-01-2018>
```

### unemployment-royal-decree-1991 p-1035a3c8d3a022af52494d40 (cited by lk-c8aef8b9-2806-47b0-b57d-6d5b0b8ea6a0)

```text
Art. 36quater.[1 § 1. De jonge niet-werkend werkzoekende, hierna "stagiair" genoemd, kan toegelaten worden tot het recht op stage-uitkeringen tijdens de duur van de instapstage, bedoeld in § 2, wanneer gelijktijdig voldaan wordt aan de volgende voorwaarden :
1° de stagiair is ingeschreven als niet-werkend werkzoekende bij de gewestelijke dienst voor arbeidsbemiddeling;
2° de stagiair heeft hoogstens een diploma of getuigschrift van het hoger secundair onderwijs;
3° de stagiair mag tussen zijn eerste inschrijving als werkzoekende en de dag voorafgaand aan de aanvang van de instapstage niet het voorwerp zijn geweest van een gegevenstransmissie van het bevoegde Gewest naar de Rijksdienst zoals bedoeld in Deel 1 van bijlage 2 bij het samenwerkingsakkoord van 30 april 2004 tussen de federale Staat, de Gewesten en de Gemeenschappen betreffende de actieve begeleiding en opvolging van werklozen, voor zover het gaat om een gegevenstransmissie met betrekking tot
a) de weigering van elke medewerking voor een diagnosegesprek, zoals bedoeld in 1.1 van Deel 1 van bijlage 2 van voornoemd samenwerkingsakkoord van 30 april 2004;
b) de weigering om aan een traject, een actie of een module deel te nemen, zoals bedoeld in 1.2, vierde lid, van Deel 1 van bijlage 2 van voornoemd samenwerkingsakkoord van 30 april 2004;
c) de vroegtijdige beëindiging van een traject, een actie of een module, zoals bedoeld in 1.2, vierde lid, van Deel 1 van bijlage 2 van voornoemd samenwerkingsakkoord van 30 april 2004;
d) de weigering om aan een beroepsopleiding, een vooropleiding, een sollicitatietraining, een persoonsgerichte vorming, een individuele beroepsopleiding in een onderneming, een stage op de werkvloer of een werkervaring deel te nemen, zoals bedoeld in 1.3, tweede lid, van Deel 1 van bijlage 2 van voornoemd samenwerkingsakkoord van 30 april 2004;
e) de vroegtijdige beëindiging van een beroepsopleiding, een vooropleiding, een sollicitatietraining, een persoonsgerichte vorming, een individuele beroepsopleiding in een onderneming, een stage op de werkvloer of een werkervaring, zoals bedoeld in 1.3, tweede lid, van Deel 1 van bijlage 2 van voornoemd samenwerkingsakkoord van 30 april 2004;
f) de weigering om zich aan te bieden bij een werkgever, zoals bedoeld in 1.4 van Deel 1 van bijlage 2 van voornoemd samenwerkingsakkoord van 30 april 2004;
g) de weigering om deel te nemen aan een collectieve informatiesessie, zoals bedoeld in 1.5 van Deel 1 van bijlage 2 van voornoemd samenwerkingsakkoord van 30 april 2004;
4° de instapstage begint ten vroegste op de 156e dag van de beroepsinschakelingstijd zoals bedoeld in artikel 36, § 1, 4°, en ten laatste op de 310e dag daarvan;
5° de instapstage is voltijds; onder "voltijds" wordt verstaan, het aantal uren in beslag nemend dat in de onderneming gepresteerd wordt door de maatman die de functie uitoefent waarop de instapstage betrekking heeft. Hoogstens de helft van de duur van de stage kan doorgaan buiten de onderneming in een door de betrokken dienst van de bevoegde gefedereerde entiteit aanvaard opleidings- of begeleidingsproject;
6° de voorziene duurtijd van de instapstage beantwoordt aan de bepalingen van § 3;
7° de instapstage wordt geregeld door een overeenkomst, gesloten door de stagiair, de in § 2 bedoelde stagegever en de betrokken dienst van de bevoegde gefedereerde entiteit deze overeenkomst voorziet een regeling geïnspireerd op deze voorzien in geval van individuele beroepsopleiding in een onderneming, zoals bedoeld in artikel 27, 6°;
8° de stagiair krijgt, ter aanvulling van de in § 4 bedoelde stage-uitkering, een maandelijkse vergoeding van 200 euro, ten laste van de in § 2 bedoelde stagegever;
9° de stagiair dient maandelijks via zijn uitbetalingsinstelling een getuigschrift van aanwezigheid in de instapstage, waarvan het model werd vastgesteld door het beheerscomité, in.
De stage-uitkering kan niet toegekend worden voor de dagen waarop de stagiair volgens het getuigschrift, bedoeld in het eerste lid, 9°, ongewettigd afwezig is.
§ 2. De instapstage biedt de jongere een kennismaking met de arbeidsmarkt bij een stagegever.
Als stagegever komt in aanmerking, de vertegenwoordiger van elke onderneming, vereniging zonder winstoogmerk of administratieve overheid.
```

### unemployment-royal-decree-1991 p-07e06e180e74d67176f1586a (cited by lk-c8aef8b9-2806-47b0-b57d-6d5b0b8ea6a0)

```text
§ 3. Elke stagiair kan slechts voor een totale duur van hoogstens 6 maanden één of meer instapstages doorlopen.
De voorziene duurtijd van een instapstage van een stagiair bedraagt minstens 3 en hoogstens 6 maanden.
Wanneer de instapstage voortijdig beëindigd wordt, hetzij om redenen onafhankelijk van de wil van de stagiair, hetzij omdat de stagiair de overeenkomst beëindigt om een dringende reden, hetzij omdat de stagiair de overeenkomst beëindigt in geval van faillissement, overname of fusie van de onderneming van de stagegever, hetzij omdat de stagiair de overeenkomst beëindigt omdat de stagegever het opleidingsplan niet naleeft, komt de stagiair, onverminderd het vijfde lid, in aanmerking voor een volgende instapstage indien het verschil tussen het maximum van 6 maanden en de reeds doorlopen duurtijd van alle vorige instapstages samen minstens 90 dagen bedraagt.
De voorziene duurtijd van elke andere instapstage dan de eerste mag niet minder bedragen dan het verschil bedoeld in het vorig lid.
§ 4. Het dagbedrag van de stage-uitkering wordt vastgesteld op 26,82 euro. De Minister kan dit bedrag jaarlijks aanpassen op basis van het gemiddeld dagbedrag van de inschakelingsuitkeringen.
De stagiair is verplicht om overeenkomstig artikel 133 via zijn uitbetalingsinstelling een uitkeringsaanvraag in te dienen, bij de aanvang van de stage, en een dossier in te dienen die een exemplaar van de in § 1, eerste lid, 7°, bedoelde overeenkomst bevat. De aanvraag moet toekomen op het werkloosheidsbureau binnen een termijn van vier maanden volgend op de maand waarin de stage een aanvang neemt.
Indien de stagiair recht heeft op inschakelingsuitkeringen in toepassing van artikel 36 en het dagbedrag van die inschakelingsuitkeringen, vastgesteld overeenkomstig artikel 124, hoger is dan het bedrag, bepaald in het eerste lid, dan heeft de stagiair, in afwijking van het eerste lid, recht op een stage-uitkering waarvan het dagbedrag gelijk is aan dat van die inschakelingsuitkeringen.
De stage-uitkering verschuldigd voor het deel van de instapstage dat voorafgaat aan het tijdstip waarop de jonge werknemer in voorkomend geval voldoet aan de voorwaarden om overeenkomstig artikel 36 gerechtigd te zijn op een inschakelingsuitkering, wordt voor de toepassing van dit besluit, met uitzondering van de artikelen 38, § 1, eerste lid, 1°, 42 en 138, 1° tot en met 3° gelijkgesteld met een inschakelingsuitkering.
De stage-uitkering verschuldigd voor het deel van de instapstage dat ligt vanaf het tijdstip waarop de jonge werknemer voldoet aan de voorwaarden om overeenkomstig artikel 36 gerechtigd te zijn op een inschakelingsuitkering, wordt voor de toepassing van dit besluit, gelijkgesteld met een inschakelingsuitkering.
De stage-uitkering wordt toegekend overeenkomstig het uitkeringsstelsel voorzien in artikel 100.
In afwijking van de artikelen 44, 45 en 46, 48, 49, 74bis, 109 en 130, leidt arbeid of inkomen niet tot de vermindering van het aantal uitkeringen of tot de verlaging van het dagbedrag van de uitkering.
§ 5. Onverminderd het derde lid, is de vergoeding, bedoeld in § 1, eerste lid, 8°, enkel verschuldigd voor de uren die de stagiair effectief in de onderneming, instelling, organisatie of dienst van de stagegever doorbrengt in het kader van zijn instapstage.
De minister kan het bedrag van de vergoeding, bedoeld in § 1, eerste lid, 8°, jaarlijks aanpassen.
Wanneer de instapstage voortijdig beëindigd wordt en de bevoegde dienst voor beroepsopleiding attesteert dat deze beëindiging onvoldoende gerechtvaardigd is en te wijten is aan de stagegever, dan moet deze aan de stagiair de vergoeding betalen die hij overeenkomstig § 1, eerste lid, 8°, verschuldigd is, voor de resterende, niet-uitgevoerde overeengekomen duurtijd van de instapstage op voltijdse basis.]1
----------
(1)<KB 2012-11-10/03, art. 1, 210; Inwerkingtreding : 01-01-2013>
Art. 36quater_VLAAMS_GEWEST.
[2 ...]2
----------
(1)<KB 2012-11-10/03, art. 1, 210; Inwerkingtreding : 01-01-2013>
```

### unemployment-royal-decree-1991 p-b925974fee29a22ec4043a19 (cited by lk-c8aef8b9-2806-47b0-b57d-6d5b0b8ea6a0)

```text
(2)<DVR 2016-12-09/06, art. 24, 260; Inwerkingtreding : 01-09-2019>
Art. 36quater_DUITSTALIGE_GEMEENSCHAP.
[1 § 1. De jonge niet-werkend werkzoekende, hierna "stagiair" genoemd, kan toegelaten worden tot het recht op stage-uitkeringen tijdens de duur van de instapstage, bedoeld in § 2, wanneer gelijktijdig voldaan wordt aan de volgende voorwaarden :
1° de stagiair is ingeschreven als niet-werkend werkzoekende bij de gewestelijke dienst voor arbeidsbemiddeling;
2° de stagiair heeft hoogstens een diploma of getuigschrift van het hoger secundair onderwijs;
3° de stagiair mag tussen zijn eerste inschrijving als werkzoekende en de dag voorafgaand aan de aanvang van de instapstage niet het voorwerp zijn geweest van een gegevenstransmissie van het bevoegde Gewest naar de Rijksdienst zoals bedoeld in Deel 1 van bijlage 2 bij het samenwerkingsakkoord van 30 april 2004 tussen de federale Staat, de Gewesten en de Gemeenschappen betreffende de actieve begeleiding en opvolging van werklozen, voor zover het gaat om een gegevenstransmissie met betrekking tot
a) de weigering van elke medewerking voor een diagnosegesprek, zoals bedoeld in 1.1 van Deel 1 van bijlage 2 van voornoemd samenwerkingsakkoord van 30 april 2004;
b) de weigering om aan een traject, een actie of een module deel te nemen, zoals bedoeld in 1.2, vierde lid, van Deel 1 van bijlage 2 van voornoemd samenwerkingsakkoord van 30 april 2004;
c) de vroegtijdige beëindiging van een traject, een actie of een module, zoals bedoeld in 1.2, vierde lid, van Deel 1 van bijlage 2 van voornoemd samenwerkingsakkoord van 30 april 2004;
d) de weigering om aan een beroepsopleiding, een vooropleiding, een sollicitatietraining, een persoonsgerichte vorming, een individuele beroepsopleiding in een onderneming, een stage op de werkvloer of een werkervaring deel te nemen, zoals bedoeld in 1.3, tweede lid, van Deel 1 van bijlage 2 van voornoemd samenwerkingsakkoord van 30 april 2004;
e) de vroegtijdige beëindiging van een beroepsopleiding, een vooropleiding, een sollicitatietraining, een persoonsgerichte vorming, een individuele beroepsopleiding in een onderneming, een stage op de werkvloer of een werkervaring, zoals bedoeld in 1.3, tweede lid, van Deel 1 van bijlage 2 van voornoemd samenwerkingsakkoord van 30 april 2004;
f) de weigering om zich aan te bieden bij een werkgever, zoals bedoeld in 1.4 van Deel 1 van bijlage 2 van voornoemd samenwerkingsakkoord van 30 april 2004;
g) de weigering om deel te nemen aan een collectieve informatiesessie, zoals bedoeld in 1.5 van Deel 1 van bijlage 2 van voornoemd samenwerkingsakkoord van 30 april 2004;
4° [3 de stagiair ontvangt bij het begin van de instapstage geen andere toelage op grond van dit besluit]3;
5° de instapstage is voltijds; onder "voltijds" wordt verstaan, het aantal uren in beslag nemend dat in de onderneming gepresteerd wordt door de maatman die de functie uitoefent waarop de instapstage betrekking heeft. Hoogstens de helft van de duur van de stage kan doorgaan buiten de onderneming in een door de betrokken dienst van de bevoegde gefedereerde entiteit aanvaard opleidings- of begeleidingsproject;
6° de voorziene duurtijd van de instapstage beantwoordt aan de bepalingen van § 3;
7° de instapstage wordt geregeld door een overeenkomst, gesloten door de stagiair, de in § 2 bedoelde stagegever en de betrokken dienst van de bevoegde gefedereerde entiteit deze overeenkomst voorziet een regeling geïnspireerd op deze voorzien in geval van individuele beroepsopleiding in een onderneming, zoals bedoeld in artikel 27, 6°;
8° de stagiair krijgt, ter aanvulling van de in § 4 bedoelde stage-uitkering, een maandelijkse vergoeding van 200 euro, ten laste van de in § 2 bedoelde stagegever;
9° de stagiair dient maandelijks via zijn uitbetalingsinstelling een getuigschrift van aanwezigheid in de instapstage, waarvan het model werd vastgesteld door het beheerscomité, in.
De stage-uitkering kan niet toegekend worden voor de dagen waarop de stagiair volgens het getuigschrift, bedoeld in het eerste lid, 9°, ongewettigd afwezig is.
```

### unemployment-royal-decree-1991 p-963d2a1eedd8c5199dbdfcf7 (cited by lk-c8aef8b9-2806-47b0-b57d-6d5b0b8ea6a0)

```text
§ 2. De instapstage biedt de jongere een kennismaking met de arbeidsmarkt bij een stagegever.
Als stagegever komt in aanmerking, de vertegenwoordiger van elke onderneming, vereniging zonder winstoogmerk of administratieve overheid.
§ 3. Elke stagiair kan slechts voor een totale duur van hoogstens 6 maanden één of meer instapstages doorlopen.
De voorziene duurtijd van een instapstage van een stagiair bedraagt minstens 3 en hoogstens 6 maanden.
Wanneer de instapstage voortijdig beëindigd wordt, hetzij om redenen onafhankelijk van de wil van de stagiair, hetzij omdat de stagiair de overeenkomst beëindigt om een dringende reden, hetzij omdat de stagiair de overeenkomst beëindigt in geval van faillissement, overname of fusie van de onderneming van de stagegever, hetzij omdat de stagiair de overeenkomst beëindigt omdat de stagegever het opleidingsplan niet naleeft, komt de stagiair, onverminderd het vijfde lid, in aanmerking voor een volgende instapstage indien het verschil tussen het maximum van 6 maanden en de reeds doorlopen duurtijd van alle vorige instapstages samen minstens 90 dagen bedraagt.
De voorziene duurtijd van elke andere instapstage dan de eerste mag niet minder bedragen dan het verschil bedoeld in het vorig lid.
§ 4. Het dagbedrag van de stage-uitkering wordt vastgesteld op 26,82 euro. De Minister kan dit bedrag jaarlijks aanpassen op basis van het gemiddeld dagbedrag van de inschakelingsuitkeringen.
De stagiair is verplicht om overeenkomstig artikel 133 via zijn uitbetalingsinstelling een uitkeringsaanvraag in te dienen, bij de aanvang van de stage, en een dossier in te dienen die een exemplaar van de in § 1, eerste lid, 7°, bedoelde overeenkomst bevat. De aanvraag moet toekomen op het werkloosheidsbureau binnen een termijn van vier maanden volgend op de maand waarin de stage een aanvang neemt.
Indien de stagiair recht heeft op inschakelingsuitkeringen in toepassing van artikel 36 en het dagbedrag van die inschakelingsuitkeringen, vastgesteld overeenkomstig artikel 124, hoger is dan het bedrag, bepaald in het eerste lid, dan heeft de stagiair, in afwijking van het eerste lid, recht op een stage-uitkering waarvan het dagbedrag gelijk is aan dat van die inschakelingsuitkeringen.
De stage-uitkering verschuldigd voor het deel van de instapstage dat voorafgaat aan het tijdstip waarop de jonge werknemer in voorkomend geval voldoet aan de voorwaarden om overeenkomstig artikel 36 gerechtigd te zijn op een inschakelingsuitkering, wordt voor de toepassing van dit besluit, met uitzondering van de artikelen 38, § 1, eerste lid, 1°, 42 en 138, 1° tot en met 3° gelijkgesteld met een inschakelingsuitkering.
De stage-uitkering verschuldigd voor het deel van de instapstage dat ligt vanaf het tijdstip waarop de jonge werknemer voldoet aan de voorwaarden om overeenkomstig artikel 36 gerechtigd te zijn op een inschakelingsuitkering, wordt voor de toepassing van dit besluit, gelijkgesteld met een inschakelingsuitkering.
De stage-uitkering wordt toegekend overeenkomstig het uitkeringsstelsel voorzien in artikel 100.
In afwijking van de artikelen 44, 45 en 46, 48, 49, 74bis, 109 en 130, leidt arbeid of inkomen niet tot de vermindering van het aantal uitkeringen of tot de verlaging van het dagbedrag van de uitkering.
§ 5. Onverminderd het derde lid, is de vergoeding, bedoeld in § 1, eerste lid, 8°, enkel verschuldigd voor de uren die de stagiair effectief in de onderneming, instelling, organisatie of dienst van de stagegever doorbrengt in het kader van zijn instapstage.
De minister kan het bedrag van de vergoeding, bedoeld in § 1, eerste lid, 8°, jaarlijks aanpassen.
Wanneer de instapstage voortijdig beëindigd wordt en de bevoegde dienst voor beroepsopleiding attesteert dat deze beëindiging onvoldoende gerechtvaardigd is en te wijten is aan de stagegever, dan moet deze aan de stagiair de vergoeding betalen die hij overeenkomstig § 1, eerste lid, 8°, verschuldigd is, voor de resterende, niet-uitgevoerde overeengekomen duurtijd van de instapstage op voltijdse basis.]1
----------
(1)<KB 2012-11-10/03, art. 1, 210; Inwerkingtreding : 01-01-2013>
(2)<BDG 2018-12-13/18, art. 51, 288; Inwerkingtreding : 31-12-2018>
(3)<BDG 2026-04-30/19, art. 1, 334; Inwerkingtreding : 01-07-2026>
```

### unemployment-royal-decree-1991 p-d34b96d371323ae958f715d4 (cited by lk-c8aef8b9-2806-47b0-b57d-6d5b0b8ea6a0)

```text
Art. 36quater_WAALS_GEWEST.
<Opgeheven door DWG 2017-02-02/22, art. 18, 264; Inwerkingtreding : 01-07-2017>
Art. 36quater_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
<Opgeheven door ORD 2016-03-10/16, art. 19, 250; Inwerkingtreding : 01-01-2017>
```

### unemployment-royal-decree-1991 p-da61ad052a841dc53f8a322d (context by lk-c8aef8b9-2806-47b0-b57d-6d5b0b8ea6a0)

```text
Art. 36quinquies.<Ingevoegd bij KB 2006-03-13/39, art. 3; Inwerkingtreding : 01-04-2006> Het voordeel voorzien bij artikel 36ter en het voordeel voorzien bij artikel 36quater kunnen niet gelijktijdig worden toegekend.
[2 ...]2
[2 ...]2
[2 ...]2
----------
(1)<KB 2010-04-19/07, art. 2, 191; Inwerkingtreding : 01-02-2010>
(2)<KB 2012-11-10/03, art. 2, 210; Inwerkingtreding : 01-01-2013>
Art. 36quinquies_VLAAMS_GEWEST.
[3 ...]3
----------
(1)<KB 2010-04-19/07, art. 2, 191; Inwerkingtreding : 01-02-2010>
(2)<KB 2012-11-10/03, art. 2, 210; Inwerkingtreding : 01-01-2013>
(3)<DVR 2016-12-09/06, art. 24, 260; Inwerkingtreding : 01-09-2019>
Art. 36quinquies_WAALS_GEWEST.
<Opgeheven door DWG 2017-02-02/22, art. 18, 264; Inwerkingtreding : 01-07-2017>
Art. 36quinquies_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
<Opgeheven door ORD 2016-03-10/16, art. 19, 250; Inwerkingtreding : 01-01-2018>
```

### special-act-institutional-reform-1980-08-08 p-f4013586abdf1771693945a7 (context by lk-c8aef8b9-2806-47b0-b57d-6d5b0b8ea6a0)

```text
d) De netten voor warmtevoorziening op afstand;
e) De valorisatie van steenbergen;
f) (De nieuwe energiebronnen met uitzondering van deze die verband houden met de kernenergie;) <W 1988-08-08/30, art. 4, § 9, lid 3, 002; Inwerkingtreding : 1989-01-01>
g) De terugwinning van energie door de nijverheid en andere gebruikers;
(h) Het rationeel energieverbruik.) <W 1988-08-08/30, art. 4, § 9, lid 4, 002; Inwerkingtreding : 1989-01-01>
(De ( (federale overheid) ) is echter bevoegd voor de aangelegenheden die wegens hun technische en economische ondeelbaarheid een gelijke behandeling op nationaal vlak behoeven, te weten : <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
a) [9 De studies over de perspectieven van energiebevoorrading;]9
b) De kernbrandstofcyclus;
c) De grote infrastructuren voor de stockering; het vervoer en de produktie van energie;
d) [9 de tarieven, met inbegrip van het prijsbeleid, onverminderd de gewestelijke bevoegdheid inzake de tarieven bedoeld in het eerste lid, a) en b)]9 .) <W 1988-08-08/30, art. 4, § 10, 002; Inwerkingtreding : 1989-01-01>
VIII. (Wat de ondergeschikte besturen betreft :
1° de samenstelling, organisatie, bevoegdheid en werking van de provinciale en gemeentelijke instellingen [10 en van de bovengemeentelijke besturen]10 , met uitzondering van :
- de regelingen die krachtens de wet van 9 augustus 1988 [2 tot wijziging van de gemeentewet, de nieuwe gemeentewet, de gemeentekieswet, de organieke wet betreffende de openbare centra voor maatschappelijk welzijn, de provinciewet, het Kieswetboek, de wet tot regeling van de provincieraadsverkiezingen en de wet tot regeling van de gelijktijdige parlements- en provincieraadsverkiezingen, zoals gewijzigd door de bijzondere wet van 19 juli 2012]2 en de wet tot regeling van de gelijktijdige parlements- en provincieraadsverkiezingen opgenomen zijn in de gemeentewet, [3 de nieuwe gemeentewet,]3 de gemeentekieswet, de organieke wet betreffende de openbare centra voor maatschappelijk welzijn, de provinciewet, het Kieswetboek, de wet tot regeling van de provincieraadsverkiezingen en de wet tot regeling van de gelijktijdige parlements- en provincieraadsverkiezingen;
- de regelingen die opgenomen zijn in de artikelen 5, 5bis, 70, 3° en 8°, 126, tweede en derde lid, en titel XI van de provinciewet;
- de regelingen die opgenomen zijn in de artikelen 125, 126, 127 en 132 van de nieuwe gemeentewet, voor zover zij de registers van de burgerlijke stand betreffen;
- de organisatie van en het beleid inzake de politie, met inbegrip van artikel 135, § 2, van de nieuwe gemeentewet, en de brandweer;
- de pensioenstelsels van het personeel en de mandatarissen.
De gewesten oefenen deze bevoegdheid uit, onverminderd de artikelen 279 en 280 van de nieuwe gemeentewet.
[10 De gemeenteraden en, in de mate dat deze bestaan, de provincieraden of de raden van bovengemeentelijke besturen, regelen respectievelijk alles wat van gemeentelijk, provinciaal of bovengemeentelijk belang is; zij beraadslagen en besluiten over elk onderwerp dat hen door de federale overheid of door de gemeenschappen is voorgelegd.]10
De provinciegouverneurs, [10 ...]10 de vice-gouverneur van het administratief arrondissement Brussel-Hoofdstad, de adjunct van de gouverneur van de provincie Vlaams-Brabant, de arrondissementscommissarissen en de adjunct-arrondissementscommissarissen worden benoemd en afgezet door de betrokken gewestregering, op eensluidend advies van de Ministerraad. [10 Wanneer de provinciale instellingen worden afgeschaft, gebeurt dit zonder afbreuk te doen aan de functie van de provinciegouverneurs. Als een gewest de provinciale instellingen afschaft, heeft de gouverneur, binnen zijn ambtsgebied, de hoedanigheid van commissaris van de regering van de Staat, de gemeenschap of het gewest.]10
```

### special-act-institutional-reform-1980-08-08 p-34046fd5a0905744b0857258 (cited by lk-c8aef8b9-2806-47b0-b57d-6d5b0b8ea6a0; excerpt; retrieve the complete passage with source.passages)

```text
[... 4878 characters before]
nten [10 , de bovengemeentelijke besturen]10 en de provincies;
(9°bis. [10 ...]10 ) <W 2004-09-13/69, art. 2, 031; Inwerkingtreding : 01-05-2004>
10° de financiering van de opdrachten uit te voeren door de gemeenten, de agglomeraties en federaties van gemeenten, [10 de bovengemeentelijke besturen,]10 de provincies en door andere publiekrechtelijke rechtspersonen in de tot de bevoegdheid van de gewesten behorende aangelegenheden, behalve wanneer die opdrachten betrekking hebben op een aangelegenheid waarvoor de federale overheid of de gemeenschappen bevoegd zijn;
11° de voorwaarden waaronder en de wijze waarop binnengemeentelijke territoriale organen, bedoeld in artikel 41 van de Grondwet, kunnen worden opgericht.
De handelingen, reglementen en verordeningen van de overheden van de provincies, [11 de bovengemeentelijke besturen,]11 de gemeenten, de agglomeraties en federaties van gemeenten en andere bestuursoverheden mogen niet in strijd zijn met de wetten en de besluiten van de federale overheid of de decreten en besluiten van de gemeenschappen, welke in elk geval die overheden met de uitvoering daarvan en met andere opdrachten, met inbegrip van het geven van advies, kunnen belasten, alsook met het op de begroting brengen van alle uitgaven die zij aan deze overheden opleggen.) <W 2001-07-13/34, art. 4, 019; Inwerkingtreding : 01-01-2002>
IX. (Wat het tewerkstellingsbeleid betreft :
1° De arbeidsbemiddeling;) <W 1988-08-08/30, art. 4, § 13, 002; Inwerkingtreding : 1989-01-01>
2° (de programma's voor wedertewerkstelling van de niet-werkende werkzoekenden, [12 daarin begrepen inzake de sociale economie,]12 met uitsluiting van de programma's voor wedertewerkstelling in de besturen en de diensten van de federale overheid of die onder het toezicht van deze overheid ressorteren en met uitsluiting van de overeenkomsten bedoeld in afdeling 5 van hoofdstuk II van het koninklijk besluit nr. 25 van 24 maart 1982 tot opzetting van een programma ter bevordering van de werkgelegenheid in de niet-commerciële sector.) <W 2001-07-13/35, art. 49, 016; Inwerkingtreding : 01-01-2001>
```

### unemployment-royal-decree-1991 p-9db4da0c8c6f2efbb0728340 (context by lk-cc8ee435-4894-407d-942e-a2125643734b)

```text
Art. 52.<KB 1992-10-02/30, art. 4, 011; Inwerkingtreding : 01-10-1992> § 1. (De werknemer die werkloos is of wordt ingevolge een ontslag in de zin van artikel 51, § 1, tweede lid, 2°, kan uitgesloten worden van het genot van de uitkeringen gedurende ten minste 4 en ten hoogste 26 weken.
§ 2. De werknemer die, binnen het jaar na de gebeurtenis die aanleiding heeft gegeven tot een beslissing in toepassing van § 1 of van artikel 52bis, § 1, genomen voor de datum van de nieuwe gebeurtenis opnieuw werkloos wordt in de zin van § 1, wordt uitgesloten van het genot van de uitkeringen gedurende ten minste 8 en ten hoogste 52 weken.) <KB 2000-06-29/32, art. 2, 089; Inwerkingtreding : 01-08-2000>
§ 3. De werknemer die van het genot van uitkeringen werd uitgesloten overeenkomstig § 2, verliest het recht op uitkeringen indien hij nogmaals werkloos wordt in de zin van § 1 binnen de twee jaar na de gebeurtenis die aanleiding heeft gegeven tot de toepassing van § 1 of van artikel 52bis, § 1.
[2 De uitsluiting eindigt pas wanneer de werknemer opnieuw voldoet aan de toelaatbaarheidsvoorwaarden voorzien in de artikelen 30 of 33.]2
[2 Voor de toepassing van het tweede lid wordt nochtans geen rekening gehouden met de arbeidsdagen en gelijkgestelde dagen, die voorafgaan aan de gebeurtenis die tot de toepassing van deze paragraaf aanleiding gaf.]2
----------
(1)<KB 2018-01-18/19, art. 2, 276; Inwerkingtreding : 19-02-2018>
(2)<W 2025-07-18/06, art. 117, 329; Inwerkingtreding : 01-03-2026>
```

### unemployment-royal-decree-1991 p-bd23f0e5275d4015ed91024a (cited by lk-cc8ee435-4894-407d-942e-a2125643734b)

```text
Art. 52bis.<KB 2000-06-29/32, art. 3, 089; Inwerkingtreding : 01-08-2000> § 1. De werknemer kan uitgesloten worden van het genot van de uitkeringen gedurende ten minste 4 weken en ten hoogste 52 weken indien hij werkloos is of wordt in de zin van artikel 51, § 1, tweede lid, ten gevolge van :
1° een werkverlating;
2° een werkweigering of het zich niet aanmelden bij een werkgever;
3° het zich niet aanmelden bij de bevoegde Dienst voor Arbeidsbemiddeling en/of beroepsopleiding;
4° [2 de stopzetting of de mislukking van een individueel actieplan in de zin van artikel 51, § 1, tweede lid, 6°;]2
(5° het feit als werknemer van 45 jaar of meer te weigeren mee te werken aan of in te gaan op een aanbod tot outplacement georganiseerd door de werkgever [1 ...]1;
6° [1 het feit als werknemer zich niet in te schrijven, wanneer hij daartoe verplicht is, binnen de termijnen bepaald krachtens artikel 34 van de voormelde wet van 23 december 2005, bij een tewerkstellingscel waaraan de werkgever deelneemt of niet ingeschreven te zijn gebleven in die tewerkstellingscel gedurende de periode bepaald krachtens hetzelfde artikel 34 van de voormelde wet van 23 december 2005;]1
7° (het feit als werknemer van 45 jaar of meer, geen outplacementbegeleiding te vragen waarop hij recht heeft in toepassing van artikel 13 van de wet van 5 september 2001 tot verbetering van de werkgelegenheidsgraad van de werknemers, binnen de termijnen en conform de procedure bepaald in de CAO nr. 82 gesloten in de Nationale Arbeidsraad op 10 juli 2002.)) <KB 2006-03-09/42, art. 3, 147; Inwerkingtreding : 31-03-2006> <KB 2007-03-28/30, art. 15, B), 162; Inwerkingtreding : 06-04-2007; zie ook art. 18>
[1 het feit te weigeren mee te werken aan of in te gaan op een aanbod tot outplacementbegeleiding georganiseerd door een tewerkstellingscel waaraan de werkgever deelneemt.]1
[6 De beslissing tot uitsluiting voorzien in het eerste lid, 1°, kan, op vraag van de werknemer eenmalig worden vervangen door een beperking van het recht op uitkeringen. De werknemer moet daartoe op het ogenblik van de werkverlating een beroepsverleden van minstens 3120 arbeidsdagen en gelijkgestelde dagen aantonen. De beperking van het recht bestaat erin dat de werknemer enkel nog gedurende een periode van maximaal zes maanden, te rekenen vanaf de datum waarop na de werkverlating het recht op uitkeringen wordt gevraagd, het recht op de uitkeringen behoudt. Die periode van zes maanden wordt, in voorkomend geval, beperkt tot de periode waarvoor in toepassing van de artikelen 63, § 2, of 114, § 1, het recht op uitkeringen is verworven.
Voor de werkloze die gedurende de eerste drie maanden van de periode waarvoor de uitkeringen in toepassing van het voorgaande lid werden toegekend, een opleiding in een knelpuntberoep heeft aangevat, en onder de voorwaarde dat deze opleiding succesvol wordt voleindigd, wordt het recht op uitkeringen éénmalig met maximaal zes maanden verlengd. Die periode van zes maanden wordt, in voorkomend geval, beperkt tot de periode waarvoor in toepassing van de artikelen 63, § 2, of 114, § 1, het recht op uitkeringen is verworven.
De in het tweede lid bedoelde vraag is onherroepelijk en dient door het werkloosheidsbureau te worden ontvangen binnen een termijn van dertig dagen, ingaand de dag volgend op de dag waarop de beslissing tot uitsluiting in toepassing van het eerste lid, 1°, in toepassing van artikel 146, vierde lid, 1°, ter kennis van de werkloze is gebracht.]6
§ 2. De werknemer kan het recht op uitkeringen verliezen indien hij werkloos is of wordt ten gevolge van :
1° een werkverlating in de zin van artikel 51, § 1, tweede lid, 1°, met het opzet uitkeringen aan te vragen;
2° een werkweigering of het zich niet aanmelden bij een werkgever, in de zin van artikel 51, § 1, tweede lid, 3°, met het opzet uitkeringen te blijven genieten;
3° [2 de weigering deel te nemen of mee te werken aan een individueel actieplan in de zin van artikel 51, § 1, tweede lid, 5°]2
(4° het feit als werknemer van 45 jaar of meer te weigeren mee te werken aan of in te gaan op een aanbod tot outplacement georganiseerd door de werkgever [1 ...]1, in de zin van artikel 51, § 1, tweede lid, 7°, met het opzet uitkeringen te kunnen genieten of te kunnen blijven genieten;
5° [1 het feit als werknemer zich niet in te schrijven, wanneer hij daartoe verplicht is, binnen de termijnen bepaald krachtens artikel 34 van de voormelde wet van 23 december 2005, bij een tewerkstellingscel waaraan de werkgever deelneemt of niet ingeschreven te zijn gebleven in die tewerkstellingscel gedurende de periode bepaald krachtens hetzelfde artikel 34 van de voormelde wet van 23 december 2005, in de zin van artikel 51, § 1, tweede lid, 8°, met het opzet uitkeringen te kunnen genieten of te kunnen blijven genieten;]1
6° (het feit als werknemer van 45 jaar of meer, geen outplacementbegeleiding te vragen waarop hij recht heeft in toepassing van artikel 13 van de wet van 5 september 2001 tot verbetering van de werkgelegenheidsgraad van de werknemers, binnen de termijnen en conform de procedure bepaald in de CAO nr. 82 gesloten in de Nationale Arbeidsraad op 10 juli 2002, in de zin van artikel 51, § 1, tweede lid, 9°, met het opzet uitkeringen te kunnen genieten of te kunnen blijven genieten.)) <KB 2006-03-09/42, art. 4, 147; Inwerkingtreding : 31-03-2006> <KB 2007-03-28/30, art. 15, D), 162; Inwerkingtreding : 06-04-2007; zie ook art. 18>
[1 7° het feit te weigeren mee te werken aan of in te gaan op een aanbod tot outplacementbegeleiding georganiseerd door een tewerkstellingscel waaraan de werkgever deelneemt, in de zin van artikel 51, § 1, tweede lid, 10°, met het opzet uitkeringen te kunnen genieten of te kunnen blijven genieten;]1
```

### unemployment-royal-decree-1991 p-bda56b4668a578b4f09f46c6 (cited by lk-cc8ee435-4894-407d-942e-a2125643734b)

```text
[5 8° het feit dat de niet-toeleidbare werkzoekende in de zin van artikel 27, 19°, die werkloosheidsuitkeringen of inschakelingsuitkeringen krijgt, weigert om op een positieve manier mee te werken aan de specifieke begeleidingsacties die zijn aangepast aan zijn statuut van niet-toeleidbare werkzoekende en die de bevoegde gewestelijke dienst voor arbeidsbemiddeling hem voorstelt.]5
De werknemer verliest het recht op uitkeringen wanneer hij opnieuw werkloos wordt in de zin van § 1 binnen het jaar na de gebeurtenis die aanleiding heeft gegeven tot een beslissing in toepassing van § 1, genomen voor de datum van de nieuwe gebeurtenis.
(De werknemer die gerechtigd is op of in aanmerking komt voor het brugpensioen en die beschikbaar moet zijn voor de algemene arbeidsmarkt verliest eveneens het recht op uitkeringen wanneer hij opnieuw werkloos wordt ingevolge de weigering van een passende dienstbetrekking in de zin van § 1, 2°, nadat reeds een beslissing werd genomen in toepassing van § 1, 2°, zonder dat daarbij artikel 53bis, § 1 werd toegepast, ongeacht de duur van de periode gelegen tussen de twee gebeurtenissen die aanleiding geven tot die beslissingen.) <KB 2006-03-09/42, art. 4, 147; Inwerkingtreding : 31-03-2006>
[6 De uitsluiting bedoeld in de voorgaande leden eindigt pas wanneer de werknemer opnieuw voldoet aan de toelaatbaarheidsvoorwaarden voorzien in de artikelen 30 of 33.]6
[6 Voor de toepassing van het vierde lid wordt nochtans geen rekening gehouden met de arbeidsdagen en gelijkgestelde dagen, die voorafgaan aan de gebeurtenis die tot de toepassing van deze paragraaf aanleiding gaf.]6
[4 § 3. De werknemer kan uitgesloten worden van het genot van de uitkeringen gedurende 4 weken indien hij werkloos is of wordt in de zin van artikel 51, § 1, tweede lid, 11°.]4
----------
(1)<KB 2009-04-22/02, art. 20, 181; Inwerkingtreding : 07-04-2009>
(2)<KB 2014-06-26/02, art. 4, 229; Inwerkingtreding : 01-07-2014>
(3)<KB 2018-01-18/19, art. 3, 276; Inwerkingtreding : 19-02-2018>
(4)<KB 2019-04-07/08, art. 2, 284; Inwerkingtreding : 29-04-2019>
(5)<KB 2019-05-06/04, art. 4, 286; Inwerkingtreding : 01-07-2019>
(6)<W 2025-07-18/06, art. 118, 329; Inwerkingtreding : 01-03-2026>
```

### unemployment-royal-decree-1991 p-6d035117cfc1fabf4bf70f88 (context by lk-cc8ee435-4894-407d-942e-a2125643734b)

```text
Art. 53.[1 § 1. De beslissing genomen in toepassing van de artikelen 52 of 52bis door de directeur ingevolge een ontslag of werkverlating in de zin van artikel 51, heeft uitwerking vanaf de dag waarop het werkloosheidsbureau kennis kreeg van dit feit. In geval van ontslag of werkverlating gevolgd door een uitkeringsaanvraag, wordt de datum van de uitkeringsaanvraag beschouwd als de dag waarop het werkloosheidsbureau kennis kreeg van het feit.
De beslissing heeft echter maar uitwerking te rekenen vanaf de maandag die volgt op de afgifte ter post van de brief waarbij zij ter kennis gegeven wordt aan de werkloze, wanneer deze beslissing niet genomen is binnen een termijn van één maand en tien dagen die ingaat de dag volgend op deze waarop het werkloosheidsbureau kennis kreeg van het feit, of in geval van een feit gevolgd door een uitkeringsaanvraag, bedoeld in het eerste lid, de dag volgend op deze waarop het werkloosheidsbureau het volledig dossier ontving.
In afwachting van de beslissing bedoeld in de vorige leden, kan de directeur opdracht geven tot de schorsing van de betaling van de uitkeringen vanaf de voornoemde dag van uitwerking, indien de schorsing aan de uitbetalingsinstelling ter kennis wordt gegeven in de loop van de maand waarin het werkloosheidsbureau kennis heeft gekregen van de feiten en vóór de derde werkdag die voorafgaat aan "de theoretische betaaldatum". De schorsing wordt evenwel ambtshalve opgeheven indien er geen beslissing genomen is binnen de termijn bedoeld in het tweede lid.
In afwijking tot het derde lid, indien de schorsing niet is ter kennis gegeven vóór de derde werkdag die voorafgaat aan "de theoretische betaaldatum", gaat de schorsing in :
1° indien de kennisgeving plaatsvindt binnen de drie laatste werkdagen, die voorafgaan aan "de theoretische betaaldatum" : de eerste dag van de maand die volgt op de kennisgeving;
2° indien de kennisgeving plaatsvindt buiten de periode bedoeld in punt 1° : de eerste dag van de maand van de kennisgeving.
Voor de toepassing van het derde en vierde lid geldt het volgende :
1° "de theoretische betaaldatum" is de eerste kalenderdag van de maand die volgt op de maand van de kennisgeving van de beslissing. In voorkomend geval wordt deze dag vervangen door de dag waarop de vervroegde betaling is toegelaten in toepassing van artikel 161, vierde lid;
2° de termijn van drie werkdagen omvat alle dagen behalve de zaterdagen, zondagen, feestdagen en hun vervangingsdagen.
Wanneer de werkloze, die van mening is lichamelijk of mentaal niet of niet meer geschikt te zijn voor het uitoefenen van een bepaalde dienstbetrekking, in de zin van artikel 33 van het ministerieel besluit van 26 november 1991 houdende de toepassingsregelen van de werkloosheidsreglementering, opgeroepen wordt voor een medisch onderzoek in de zin van artikel 141, wordt de termijn van één maand en tien dagen verlengd met tien dagen. Indien het medisch onderzoek in toepassing van artikel 141, tweede lid, wordt uitgesteld, wordt de termijn van één maand en tien dagen ten belope van de duur van het uitstel verlengd.
Indien het verhoor van de werkloze wordt verdaagd, wordt de termijn van één maand en tien dagen op evenredige wijze verlengd.
De beslissing bedoeld in de voorgaande leden heeft evenwel ten vroegste uitwerking na het verstrijken van de periode van zes maanden bedoeld in artikel 55, 2° of 4°, of de periode van drie maanden bedoeld in artikel 131bis, § 4.
§ 2. De beslissing, genomen in toepassing van de artikelen 52 of 52bis door de gewestinstelling die ingevolge artikel 6, § 1, IX, 5°, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen bevoegd is voor het controleren van de passieve beschikbaarheid van werklozen, heeft uitwerking vanaf de eerste dag van de vierde week volgend op de week waarin de gewestinstelling de beslissing meedeelt aan de werkloze en aan de Rijksdienst.
§ 3. Wanneer meerdere in dit artikel bedoelde beslissingen, terzelfder tijd moeten ingaan, wordt de totale duur van de uitsluiting bekomen door samentelling van de periodes van uitsluiting. Wanneer een periode van uitsluiting zou moeten ingaan tijdens een andere periode van uitsluiting, gaat ze in nadat deze laatste verstreken is.
De ziekteperiode verlengt op evenredige wijze de duur van de uitsluiting op grond van de artikelen 52 en 52bis.
In afwijking van het vorige lid wordt de verlenging met de ziekteperiode evenwel beperkt tot een periode van maximaal 3 jaar berekend van datum tot datum.
De gewestinstelling bedoeld in § 2 maakt in zijn beslissing die zij aan de werkloze meedeelt, melding van de principes vermeld in het eerste en het tweede lid.]1
----------
(1)<KB 2015-07-17/06, art. 3, 242; Inwerkingtreding : 01-08-2015>
```

### unemployment-royal-decree-1991 p-3522d3b158d4ae868d796e01 (context by lk-cc8ee435-4894-407d-942e-a2125643734b)

```text
Art. 51.<KB 2000-06-29/32, art. 1, 089; Inwerkingtreding : 01-08-2000> § 1. De werknemer die werkloos is of wordt wegens omstandigheden afhankelijk van zijn wil kan uitgesloten worden van het genot van de uitkeringen overeenkomstig de artikelen 52 tot 54.
Onder " werkloosheid wegens omstandigheden afhankelijk van de wil van de werknemer " wordt verstaan :
1° het verlaten van een passende dienstbetrekking zonder wettige reden;
2° het ontslag dat het redelijke gevolg is van een foutieve houding van de werknemer;
3° het zich zonder voldoende rechtvaardiging niet aanmelden bij een werkgever, indien de werkloze door de bevoegde Dienst voor Arbeidsbemiddeling opgeroepen werd zich bij de werkgever aan te melden, of de weigering van een passende dienstbetrekking;
4° het zich zonder voldoende rechtvaardiging niet aanmelden bij de bevoegde Dienst voor Arbeidsbemiddeling en/of beroepsopleiding, indien de [7 volledig]7 werkloze door deze dienst werd opgeroepen om zich aan te melden;
5° [2 de weigering van de werkloze deel te nemen of mee te werken aan een individueel actieplan bedoeld in artikel 27, eerste lid, 14°, hem voorgesteld door de bevoegde gewestelijke dienst voor arbeidsbemiddeling;]2
6° [2 de stopzetting of de mislukking van het in 5° bedoelde individuele actieplan ten gevolge van een foutieve houding van de werkloze;]2
(7° het feit als werknemer van 45 jaar of meer te weigeren mee te werken aan of in te gaan op een aanbod tot outplacementbegeleiding georganiseerd door de werkgever [1 ...]1 (, voor zover het aanbod geschiedt op grond van een reglementaire verplichting); <KB 2008-07-13/32, art. 1, 1°, 174; Inwerkingtreding : 01-01-2008>
8° [1 het feit als werknemer zich niet in te schrijven, wanneer hij daartoe verplicht is, binnen de termijnen bepaald krachtens artikel 34 van de wet van 23 december 2005 betreffende het generatiepact, bij een tewerkstellingscel waaraan de werkgever deelneemt of niet ingeschreven te zijn gebleven in die tewerkstellingscel gedurende de periode bepaald krachtens hetzelfde artikel 34 van de voormelde wet van 23 december 2005;]1
9° (het feit als werknemer van 45 jaar of meer, zijn werkgever niet schriftelijk in gebreke te stellen wanneer deze geen outplacementbegeleiding heeft aangeboden in toepassing van artikel 13 van de wet van 5 september 2001 tot verbetering van de werkgelegenheidsgraad van de werknemers, binnen de termijnen en conform de procedure bepaald in de CAO nr. 82 gesloten in de Nationale Arbeidsraad op 10 juli 2002;)) <KB 2006-03-09/42, art. 1, 147; Inwerkingtreding : 31-03-2006> <KB 2007-03-28/30, art. 14, B), 162; Inwerkingtreding : 06-04-2007; zie ook art. 18> <KB 2008-07-13/32, art. 1, 2°, 174; Inwerkingtreding : 01-01-2008>
[1 10° het feit te weigeren mee te werken aan of in te gaan op een aanbod tot outplacementbegeleiding georganiseerd door een tewerkstellingscel waaraan de werkgever deelneemt;]1
[5 11° - het zich niet hebben ingeschreven als werkzoekende binnen een periode van twee maand te rekenen vanaf :
a) de dag waarop de werknemer gedurende de opzeggingstermijn minstens gedeeltelijk vrijgesteld werd van prestaties;
b) de dag van aanvang van de periode, gedekt door de vergoeding die in toepassing van artikel 46, § 1, eerste lid, 5° of 7°, als loon wordt beschouwd;]5
[6 12° het feit dat de niet-toeleidbare werkzoekende in de zin van artikel 27, 19°, die werkloosheidsuitkeringen of inschakelingsuitkeringen krijgt, weigert om op een positieve manier mee te werken aan de specifieke begeleidingsacties die zijn aangepast aan zijn statuut van niet-toeleidbare werkzoekende en die de bevoegde gewestelijke dienst voor arbeidsbemiddeling hem voorstelt.]6
De bepalingen inzake werkverlating en ontslag zijn niet van toepassing :
1° wanneer de werknemer vóór zijn uitkeringsaanvraag een nieuwe dienstbetrekking heeft uitgeoefend gedurende ten minste [4 dertien]4 weken;
2° [9 wanneer de werknemer een passende dienstbetrekking heeft verlaten en hem in toepassing van artikel 55, 2° of 4°, gedurende een periode van ten minste zes maanden geen uitkering werd toegekend]9, op voorwaarde dat de werknemer aantoont dat zijn voormalige werkgever niet bereid is hem opnieuw tewerk te stellen.
[1 ...]1.
```

### unemployment-royal-decree-1991 p-f160718850a5fbc60d2b2d9e (cited by lk-cc8ee435-4894-407d-942e-a2125643734b)

```text
(Voor de toepassing van het tweede lid, 8° worden tewerkstellingsperiodes gelijkgesteld met een periode van inschrijving in de tewerkstellingscel.) <KB 2007-03-28/30, art. 14, D), 162; Inwerkingtreding : 06-04-2007; zie ook art. 18>
(In afwijking van het tweede lid, 9° [1 ...]1 wordt de werknemer niet beschouwd als werkloos afhankelijk van zijn wil indien hij het bewijs levert dat hij onmiddellijk na het einde van zijn arbeidsovereenkomst het werk heeft hervat als loontrekkende bij een nieuwe werkgever of als zelfstandige voor rekening van een opdrachtgever gedurende een ononderbroken periode van minstens twee maanden, gerekend van datum tot datum.
Voor de toepassing van het vorige lid wordt verstaan onder :
1° nieuwe werkgever : iedere werkgever andere dan de werkgever die de vorige arbeidsovereenkomst heeft beëindigd of dan een werkgever behorend tot de technische bedrijfseenheid, zoals bedoeld in artikel 14 van de wet van 20 september 1948 houdende organisatie van het bedrijfsleven en in de uitvoeringsbesluiten van deze wet, waartoe die werkgever behoort die de vorige arbeidsovereenkomst heeft beëindigd;
2° opdrachtgever : iedere opdrachtgever andere dan de werkgever die de vorige arbeidsovereenkomst heeft beëindigd of dan een werkgever behorend tot de technische bedrijfseenheid, zoals bedoeld in artikel 14 van de wet van 20 september 1948 houdende organisatie van het bedrijfsleven en in de uitvoeringsbesluiten van deze wet, waartoe die werkgever behoort die de vorige arbeidsovereenkomst heeft beëindigd.) <KB 2007-03-28/30, art. 14, E), 162; Inwerkingtreding : 06-04-2007; zie ook art. 18>
(Achtste lid opgeheven) <KB 2008-07-13/32, art. 1, 3°, 174; Inwerkingtreding : 01-01-2008>
Voor de toepassing van het tweede lid, 7° en 9° [1 ...]1 wordt onder outplacementbegeleiding verstaan de outplacementbegeleiding op kosten van de onderneming die minstens voldoet aan de normen van de collectieve arbeidsovereenkomst nr. 82 van 10 juli 2002, gesloten in de Nationale Arbeidsraad en algemeen verbindend verklaard bij koninklijk besluit van 20 september 2002.
[1 Voor de toepassing van het tweede lid, 10° wordt onder outplacementbegeleiding verstaan de outplacementbegeleiding bedoeld in artikel 6 van het koninklijk besluit van 9 maart 2006 betreffende het activerend beleid bij herstructureringen.]1
Voor de toepassing van het tweede lid, 8° [1 en 10°, en het achtste]1 en het laatste lid wordt onder tewerkstellingscel verstaan de tewerkstellingscel zoals bedoeld in Titel IV, hoofdstuk 5, activerend beleid bij herstructureringen, van de wet van 23 december 2005 betreffende het generatiepact.
[5 De in het tweede lid, 11°, bedoelde periode van twee maanden wordt verlengd met het aantal dagen dat begrepen is in :
1° een werkhervatting als loontrekkende of in een beroep waardoor de werknemer niet onder de sociale zekerheid, sector werkloosheid, valt;
2° een arbeidsongeschiktheid in de zin van de wetgeving op de verplichte verzekering voor geneeskundige verzorging en uitkeringen;
3° een uitputting van betaalde vakantie waarop de werknemer aanspraak kan maken;
4° een voorlopige hechtenis of vrijheidsberoving.]5
(...) <KB 2008-07-13/32, art. 1, 3°, 174; Inwerkingtreding : 01-01-2008>
(...) <KB 2008-07-13/32, art. 1, 3°, 174; Inwerkingtreding : 01-01-2008>
(...) <KB 2008-07-13/32, art. 1, 3°, 174; Inwerkingtreding : 01-01-2008>
[2 Een opleiding voorgesteld in de tewerkstellingscel, een beroepsopleiding [8 , de uitnodiging om deel te nemen aan een informatiesessie over de Samenlevingsdienst bedoeld in de wet van 15 mei 2024 tot invoering van een Samenlevingsdienst, door de bevoegde dienst voor arbeidsbemiddeling aan de jongere die, op het tijdstip van de uitnodiging, tussen de 18 en de 25 jaar oud is en is ingeschreven als werkzoekende sinds minstens 2 kalenderjaren]8 en een opleiding in een andere landstaal worden voor de toepassing van dit artikel gelijkgesteld met een betrekking.]2
§ 2. [3 Na advies van het beheerscomité bepaalt de Minister :
1° de criteria van de passende dienstbetrekking;
```

### unemployment-royal-decree-1991 p-022fba141e97389b000c39a9 (context by lk-cc8ee435-4894-407d-942e-a2125643734b)

```text
2° de procedure welke door de Rijksdienst dient te worden gevolgd in geval van betwisting over de lichamelijke of mentale geschiktheid van de werknemer om een dienstbetrekking uit te oefenen.
De werknemer die geschikt wordt verklaard conform de procedure bedoeld in 2°, of conform de procedure die toepasselijk is bij de gewestinstelling die ingevolge artikel 6, § 1, IX, 5°, van de bijzondere wet van 8 augustus 1980 tot hervorming der instelling bevoegd is voor het controleren van de passieve beschikbaarheid van werklozen, wordt naargelang het geval beschouwd als werkloze wegens omstandigheden afhankelijk van zijn wil in de zin van § 1, tweede lid, 1° of 3°.
De werknemer die conform de procedure die toepasselijk is bij de gewestinstelling die ingevolge artikel 6, § 1, IX, 5°, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen bevoegd is voor het controleren van de passieve beschikbaarheid van werklozen als arbeidsgeschikt wordt beschouwd in de zin van artikel 60, wordt beschouwd als werkloze wegens omstandigheden afhankelijk van zijn wil in de zin van § 1, tweede lid, 7°.]3
----------
(1)<KB 2009-04-22/02, art. 19, 181; Inwerkingtreding : 07-04-2009>
(2)<KB 2014-06-26/02, art. 3, 229; Inwerkingtreding : 01-07-2014>
(3)<KB 2015-07-17/06, art. 2, 242; Inwerkingtreding : 01-08-2015>
(4)<KB 2018-01-18/19, art. 1, 276; Inwerkingtreding : 19-02-2018>
(5)<KB 2019-04-07/08, art. 1, 284; Inwerkingtreding : 29-04-2019>
(6)<KB 2019-05-06/04, art. 3, 286; Inwerkingtreding : 01-07-2019>
(7)<KB 2022-09-18/01, art. 1, 307; Inwerkingtreding : 01-09-2022>
(8)<KB 2024-07-09/13, art. 1, 322; Inwerkingtreding : 02-08-2024>
(9)<W 2025-07-18/06, art. 116, 329; Inwerkingtreding : 01-03-2026>
```

### programme-act-2025-07-18 p-3c5cee74ff3fcd54e58f86b9 (cited by lk-cc8ee435-4894-407d-942e-a2125643734b)

```text
Art. 207. Dit hoofdstuk heeft uitwerking met ingang van 1 juli 2025.
In afwijking van het vorige lid, treden de afdelingen 1 tot 3 slechts in werking vanaf 1 maart 2026.
In afwijking van de vorige leden, treedt artikel 151 in werking vanaf 1 januari 2026.
```

### programme-act-2025-07-18 p-8349ff01b7b8f63703482921 (cited by lk-cc8ee435-4894-407d-942e-a2125643734b)

```text
Art. 208. Artikel 118, 1°, is van toepassing in geval van het verlaten van een passende dienstbetrekking na 28 februari 2026.
```

### programme-act-2025-07-18 p-4de7135462e293a6ead7e7a4 (context by lk-cc8ee435-4894-407d-942e-a2125643734b)

```text
Art. 209. De jonge werknemer die is toegelaten tot het recht op inschakelingsuitkeringen vóór 1 maart 2026 en wiens einddatum van het recht op inschakelingsuitkeringen gelegen is na 30 juni 2025, behoudt zijn recht tot de einddatum zoals vastgesteld overeenkomstig artikel 63 van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing tot 28 februari 2026.
Voor de jonge werknemer bedoeld in het eerste lid en in afwijking van dat lid, dooft het recht op inschakelingsuitkeringen uit ten laatste op 31 december 2025.
Wanneer voor de jonge werknemer bedoeld in het eerste lid, als gevolg van de toepassing van het tweede lid, de periode tussen de datum van de eerste toelating tot het recht op inschakelingsuitkeringen en de datum waarop het recht eindigt, minder dan 12 maanden bedraagt, dooft het recht evenwel uit 12 maanden na de datum van de eerste toelating.
```

### programme-act-2025-07-18 p-1cfe11039c3103b368e30d37 (context by lk-cc8ee435-4894-407d-942e-a2125643734b)

```text
Art. 117. In artikel 52, § 3, van hetzelfde koninklijk besluit, vervangen bij koninklijk besluit van 2 oktober 1992 en gewijzigd bij koninklijk besluit van 18 januari 2018, worden de volgende wijzingen aangebracht:
1° het tweede lid wordt vervangen als volgt:
"De uitsluiting eindigt pas wanneer de werknemer opnieuw voldoet aan de toelaatbaarheidsvoorwaarden voorzien in de artikelen 30 of 33.";
2° het derde lid wordt vervangen als volgt:
"Voor de toepassing van het tweede lid wordt nochtans geen rekening gehouden met de arbeidsdagen en gelijkgestelde dagen, die voorafgaan aan de gebeurtenis die tot de toepassing van deze paragraaf aanleiding gaf.".
```

### programme-act-2025-07-18 p-04b99fcf9255da731af3644c (cited by lk-cc8ee435-4894-407d-942e-a2125643734b)

```text
Art. 118. In artikel 52bis van hetzelfde koninklijk besluit, ingevoegd bij koninklijk besluit van 2 oktober 1992, vervangen bij koninklijk besluit van 29 juni 2000, en laatstelijk gewijzigd bij koninklijk besluit van 6 mei 2019, worden de volgende wijzigingen aangebracht:
1° paragraaf 1 wordt aangevuld met drie leden die luiden als volgt:
"De beslissing tot uitsluiting voorzien in het eerste lid, 1°, kan, op vraag van de werknemer eenmalig worden vervangen door een beperking van het recht op uitkeringen. De werknemer moet daartoe op het ogenblik van de werkverlating een beroepsverleden van minstens 3120 arbeidsdagen en gelijkgestelde dagen aantonen. De beperking van het recht bestaat erin dat de werknemer enkel nog gedurende een periode van maximaal zes maanden, te rekenen vanaf de datum waarop na de werkverlating het recht op uitkeringen wordt gevraagd, het recht op de uitkeringen behoudt. Die periode van zes maanden wordt, in voorkomend geval, beperkt tot de periode waarvoor in toepassing van de artikelen 63, § 2, of 114, § 1, het recht op uitkeringen is verworven.
Voor de werkloze die gedurende de eerste drie maanden van de periode waarvoor de uitkeringen in toepassing van het voorgaande lid werden toegekend, een opleiding in een knelpuntberoep heeft aangevat, en onder de voorwaarde dat deze opleiding succesvol wordt voleindigd, wordt het recht op uitkeringen éénmalig met maximaal zes maanden verlengd. Die periode van zes maanden wordt, in voorkomend geval, beperkt tot de periode waarvoor in toepassing van de artikelen 63, § 2, of 114, § 1, het recht op uitkeringen is verworven.
De in het tweede lid bedoelde vraag is onherroepelijk en dient door het werkloosheidsbureau te worden ontvangen binnen een termijn van dertig dagen, ingaand de dag volgend op de dag waarop de beslissing tot uitsluiting in toepassing van het eerste lid, 1°, in toepassing van artikel 146, vierde lid, 1°, ter kennis van de werkloze is gebracht.";
2° in paragraaf 2 wordt het vierde lid vervangen als volgt:
"De uitsluiting bedoeld in de voorgaande leden eindigt pas wanneer de werknemer opnieuw voldoet aan de toelaatbaarheidsvoorwaarden voorzien in de artikelen 30 of 33.";
3° in paragraaf 2 wordt het vijfde lid vervangen als volgt:
"Voor de toepassing van het vierde lid wordt nochtans geen rekening gehouden met de arbeidsdagen en gelijkgestelde dagen, die voorafgaan aan de gebeurtenis die tot de toepassing van deze paragraaf aanleiding gaf.".
```

### programme-act-2025-07-18 p-a987f09d0f8c94e4846be11d (context by lk-cc8ee435-4894-407d-942e-a2125643734b)

```text
Art. 119. In artikel 53bis van hetzelfde koninklijk besluit, ingevoegd bij koninklijk besluit van 29 juni 2000 en gewijzigd bij koninklijk besluit van 17 juli 2015, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1, eerste lid, worden de woorden "en voor zover artikel 52bis, § 2, niet van toepassing is" ingevoegd tussen de woorden "artikel 51" en het woord "kan";
2° in paragraaf 2, worden de woorden "en voor zover artikel 52bis, § 2, niet van toepassing is," ingevoegd tussen de woorden "artikel 51" en het woord "kan".
```

### programme-act-2025-07-18 p-30cb69966f4b709c4988641b (context by lk-cc8ee435-4894-407d-942e-a2125643734b)

```text
Art. 206. In artikel 92, § 2, van hetzelfde ministerieel besluit, laatstelijk gewijzigd bij ministerieel besluit van 20 juni 2024, wordt het vierde lid opgeheven.
Afdeling 4. - Inwerkingtreding en overgangsbepalingen
```

### walloon-gas-distribution-technical-regulation-2007 p-95a74b485ddf6f0a386e5a9e (context by lk-c1b77fef-a360-4e2d-8f71-e555e5558a05)

```text
Art. 100.
```

### walloon-gas-distribution-technical-regulation-2007 p-af5a13140ca2359189496037 (cited by lk-c1b77fef-a360-4e2d-8f71-e555e5558a05)

```text
§1er. Toute installation de l'URD qui n'est pas conforme aux prescriptions du présent R.T.GAZ et dont la non-conformité occasionne des dégâts ou des nuisances aux installations du GRD ou d'un ou plusieurs URD, doit être mise en conformité endéans un délai défini par le GRD en fonction de la nature et de l'ampleur des dégâts ou de la nuisance. Les URD lésés peuvent intervenir auprès du GRD pour que ce délai soit raccourci. Les parties concernées négocient de bonne foi un délai acceptable.
```

### walloon-gas-distribution-technical-regulation-2007 p-e687cbb9a8da0abcfae7fb38 (context by lk-c1b77fef-a360-4e2d-8f71-e555e5558a05)

```text
§2. Le GRD ne peut pendant ce délai, être tenu pour responsable d'éventuels dégâts occasionnés à des URD s'il peut établir qu'ils résultent directement d'une non-conformité, des installations d'un URD, au présent R.T.GAZ.
```

### walloon-gas-distribution-technical-regulation-2007 p-ad42a56c0659fab59dd9e1fd (cited by lk-c1b77fef-a360-4e2d-8f71-e555e5558a05)

```text
§3. Les adaptations visées dans le présent article sont à la charge de l'URD, s'il est prouvé que les installations de l'URD sont la cause directe du dégât ou de la nuisance.
```

### walloon-gas-distribution-technical-regulation-2007 p-6cd70462400670c5012fb18f (cited by lk-c1b77fef-a360-4e2d-8f71-e555e5558a05)

```text
§4. Si l'URD n'a pas exécuté les adaptations visées dans le présent article dans le délai imposé, le GRD le met en demeure par lettre recommandée.
```

### walloon-gas-distribution-technical-regulation-2007 p-f443b0cd4173d649f7cbee85 (cited by lk-c1b77fef-a360-4e2d-8f71-e555e5558a05)

```text
§5. Sous réserve d'autres accords entre les parties concernées, le GRD a le droit d'interrompre l'accès, si les adaptations n'ont pas été exécutées dix jours ouvrables après la notification de cette mise en demeure.
```

### walloon-gas-distribution-technical-regulation-2007 p-263c0b51e916e4f7cb7fca87 (context by lk-c1b77fef-a360-4e2d-8f71-e555e5558a05)

```text
Art. 101.
Dans l'attente de l'élaboration de nouveaux contrats de raccordement entre le GRD et l'URD, leurs éventuelles conventions antérieures à l'entrée en vigueur du présent R.T.GAZ peuvent rester en vigueur, pour autant que leur éventuelle incompatibilité avec le présent R.T.GAZ ne constitue pas un risque pour la sécurité ou la continuité du fonctionnement du réseau de distribution. Si tel n'est pas le cas, les parties se concertent en vue de les adapter dans les plus brefs délais aux dispositions du présent R.T.GAZ.
Section 3.2
Adaptation d'un ouvrage de raccordement
```

### walloon-gas-distribution-technical-regulation-2007 p-cb06f21f46cc69c17760c92f (context by lk-c1b77fef-a360-4e2d-8f71-e555e5558a05)

```text
Art. 99.
```

### walloon-gas-distribution-technical-regulation-2007 p-f4a1d964c898aff9ed9a0a95 (cited by lk-c1b77fef-a360-4e2d-8f71-e555e5558a05)

```text
§1er. Une installation d'un URD antérieure au 1er décembre 2004 et qui ne correspond pas aux prescriptions du présent R.T.GAZ peut être utilisée dans l'état dans lequel elle se trouve, à condition de ne poser aucun problème de sécurité, et dans la mesure où cette non-conformité ne nuit pas effectivement aux installations du GRD ou aux installations et/ou à la qualité de la fourniture de gaz naturel chez un autre URD.
```

### walloon-gas-distribution-technical-regulation-2007 p-bb5aaed3bbdf1c65eb3ec1e0 (context by lk-c1b77fef-a360-4e2d-8f71-e555e5558a05)

```text
§2. Le GRD ne peut être rendu responsable de dégâts chez l'URD occasionnés par le mauvais fonctionnement des installations de l'URD lorsqu'elles ne sont pas conformes au présent R.T.GAZ ou font l'objet de manipulations inadéquates par l'URD ou des tiers.
```

### walloon-gas-distribution-technical-regulation-2007 p-d0b44c2ac00e4b53732993be (context by lk-c1b77fef-a360-4e2d-8f71-e555e5558a05)

```text
Art. 201.
Le Ministre qui a l'Energie dans ses attributions est chargé de l'exécution du présent arrêté.
```

### walloon-gas-distribution-technical-regulation-2007 p-5cb545f752aeec27fe2d2753 (cited by lk-c1b77fef-a360-4e2d-8f71-e555e5558a05)

```text
Art. 202.
Le présent arrêté entre en vigueur le jour de sa publication au Moniteur belge .
Namur, le 12 juillet 2007.
Le Ministre-Président,
E. DI RUPO
Le Ministre du Logement, des Transports et du Développement territorial,
A. ANTOINE
Annexe Ire
Conseil d’Etat
M.B. du 21/08/2007, p. 43787
(Numac : 2007202552)
En vigueur du 21/08/2007 au ...
Du 21/08/2007 au ...
Thème(s)
Mon compte
Nom d'utilisateur
Mot de passe
Nom d'utilisateur et/ou mot de passe invalide
Mot de passe oublié ?
Inscrivez-vous dès maintenant !
```

### walloon-gas-distribution-technical-regulation-2007 p-3c3d1613e4cb53e568b5cfec (context by lk-c1b77fef-a360-4e2d-8f71-e555e5558a05)

```text
Accès rapides
Gallilex
```

