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
  "seconds": 12.4,
  "detail": "run by the remote factory executor at dbdafb79fd78d5c5ed55b97a1ac1f193f13b04f6"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.6,
  "detail": "run by the remote factory executor at dbdafb79fd78d5c5ed55b97a1ac1f193f13b04f6"
 }
]
```

## lk-2661e5c8-284c-4221-b5c9-821a9f479f04

- inputSha256: `6b386d4498e5ac528fc71767bf54650f79999fbf73c2aa4e4fb0278ce141d779`
- dependencyDigests: `{}`
- passages: flemish-chain-liability-page/p-2f76486c71fe7b3b3a3dc66e (context), flemish-chain-liability-page/p-a238f423b0536478a5aa5230 (cited), flemish-chain-liability-page/p-433c767615bfc25c251aabfd (context), flemish-chain-liability-page/p-d585e418e35e2c84c2c4023e (context), flemish-chain-liability-page/p-ef676b2ea64de4f81607ef58 (cited), flemish-chain-liability-page/p-d7d5f3c68138073aadf9aa48 (context), flemish-foreign-workers-government-decree-2018/p-77d8f49baec78312743d6538 (context), flemish-foreign-workers-government-decree-2018/p-d2d85550f04da41c7c3c66ad (cited), royal-decree-2007-12-27/p-247e9e1eca6f3df6fc129252 (context), royal-decree-2007-12-27/p-2846003fe10ab52a8ea7e457 (cited), royal-decree-2007-12-27/p-51f7cd8e1176127c7ea6cd78 (context), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context), social-security-act-1969/p-d256381376ae461ceb970f84 (context), social-security-act-1969/p-424476065e5497d5fae724d0 (cited), social-security-act-1969/p-1cb965b4c927929995ec5798 (context), foreign-workers-act-1999/p-ac4635f9c9cf11d58d29efa7 (context), foreign-workers-act-1999/p-8c702c801b37e52b62548619 (cited), foreign-workers-act-1999/p-17de30dafa592b7fe1c5fd10 (context), flemish-foreign-workers-amendment-2026-09-04/p-9947f33c55b16efd6543dbf0 (context), flemish-foreign-workers-amendment-2026-09-04/p-3bf9b0d4b847b8a67d89ca2b (cited), flemish-foreign-workers-amendment-2026-09-04/p-eb433e28e1afc5f13f6b8593 (context), flemish-foreign-workers-amendment-2025-10-24/p-1ff8ba31df6de1d43363d572 (context), flemish-foreign-workers-amendment-2025-10-24/p-df35b6ce57769d8b2c0785d8 (cited), flemish-foreign-workers-amendment-2025-10-24/p-24e2c76e5a7c6a910761d0bf (cited), flemish-foreign-workers-amendment-2025-10-24/p-61192a52ebb98aa7acc054ab (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2661e5c8-284c-4221-b5c9-821a9f479f04","kind":"threshold","title":"Flemish due diligence from 16 October 2026: construction works of art. 30bis, § 1, 1° and cleaning activities exempt from the art. 30bis, § 7 declaration (below EUR 30,000 excl. VAT without a subcontractor, below EUR 5,000 excl. VAT with a single subcontractor) are not a risk activity under art. 79/3, so the due-diligence condition does not apply; the written-declaration condition still does","actor":{"text":"Principal, contractor or intermediate contractor (art. 12/4, § 1 of the Act of 30 April 1999, Flemish Region) whose direct contractor or subcontractor carries out works of art. 30bis, § 1, 1° of the Act of 27 June 1969 or cleaning and maintenance activities of art. 22, 2° of the Programme Act (I) of 26 December 2022.","evidenceIds":["e5","e8","e11"]},"action":{"text":"Under art. 79/3, first paragraph, 1° of the Flemish Government decree of 7 December 2018 (version from 16 October 2026), such works are a risk activity only if they are subject to the declaration of works of art. 30bis, § 7, subject to the conditions of § 9 and its implementing decrees; the cleaning activities of 3° are by definition those subject to that declaration (Programme Act 2022, art. 22, 2°). Works that the amount limits exempt from the § 7 declaration are therefore not a risk activity: the due-diligence condition of art. 12/4, § 1, second paragraph, 2° does not apply to them, and the principal, contractor or intermediate contractor escapes the § 1 penalty for its direct (sub)contractor's infringement with the written declaration of 2°, 1° alone. The Flemish guidance page states the same small-works exemption (guidance, not law).","evidenceIds":["e5","e8","e9","e11","e12","e4"]},"conditions":[{"text":"Amount limits (royal decree of 27 December 2007, art. 31): art. 30bis, § 7 does not apply to a contractor that uses no subcontractor for works whose total amount entrusted to it, excluding VAT, is below EUR 30,000, nor to a contractor that uses one single subcontractor for entrusted works whose total amount excluding VAT is below EUR 5,000. With more than one subcontractor no amount limit applies.","evidenceIds":["e6","e7"]}],"exceptions":[{"text":"The amount limits do not apply to the works of art. 30bis, § 1, 1°, b) that must be the subject of a prior notice for the protection of workers' safety and health under the Act of 4 August 1996 (art. 30bis, § 9, third paragraph); those works stay subject to the § 7 declaration and so remain a risk activity whatever their amount.","evidenceIds":["e10"]}],"timing":[{"text":"The amount-based exclusion for construction works applies from 16 October 2026, the start date the Flemish Codex gives for art. 79/3 as amended by art. 2 of the Flemish Government decree of 4 September 2026 (publisher metadata; the archived decree has no own commencement article and its Belgian Official Gazette publication was not read). From 1 January 2026 to 15 October 2026, art. 79/3, 1° (inserted by art. 5 of the decree of 24 October 2025, in force on 1 January 2026 under its art. 6) covered all works of art. 30bis, § 1, 1° without reference to the § 7 declaration, so no amount threshold applied to construction works in that period. For cleaning, art. 79/3, 3° referred from 1 January 2026 to art. 22, 2° of the Programme Act 2022, which already required the § 7 declaration.","evidenceIds":["e5","e13","e14","e15","e8","e9"]}],"quantities":[{"text":"EUR 30,000 excluding VAT (total amount of the works entrusted to a contractor without subcontractor) and EUR 5,000 excluding VAT (contractor with one single subcontractor), below which the § 7 declaration does not apply; the Flemish guidance page gives the same amounts for construction and cleaning works.","evidenceIds":["e6","e7","e1","e2"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Flemish government web page (Vlaanderen.be / Department of Work and Social Economy): administrative guidance, not law; it is kept only as corroborating evidence. The rule is stated from art. 79/3 of the Flemish Government decree of 7 December 2018, art. 12/4, § 1 of the Act of 30 April 1999 (Flemish Region), art. 30bis, §§ 7 and 9 of the Act of 27 June 1969, art. 31 of the royal decree of 27 December 2007 and art. 22, 2° of the Programme Act (I) of 26 December 2022.","Regional rule (Flemish Region): applies according to the page to any Belgian or foreign enterprise directly or indirectly involved in activities carried out in the Flemish Region; the Brussels and Walloon regimes were not examined.","Cross-check 2026-12-08: flemish-foreign-workers-amendment-2026-09-04 (passage p-3bf9b0d4b847b8a67d89ca2b) added to art. 79/3, 1° of the 2018 decree the condition that the works are subject to the art. 30bis, § 7 declaration, subject to § 9; royal-decree-2007-12-27 art. 31 (p-2846003fe10ab52a8ea7e457, copy dated 18 February 2026) disapplies § 7 for contractors without a subcontractor for works under EUR 30,000 excluding VAT and for contractors with a single subcontractor for works under EUR 5,000 excluding VAT. The Flemish text therefore refers to the federal thresholds, so changes to them carry over. Cleaning is not art. 79/3, 2° (art. 30ter activities except guarding, the meat sector: royal-decree-2007-12-27 art. 2, p-01d0268de2b5560e05ca3ee9) but 3°, 'de activiteiten, vermeld in artikel 22, 2°, van de programmawet (I) van 26 december 2022' (flemish-foreign-workers-government-decree-2018 p-d2d85550f04da41c7c3c66ad), which that Act defines as cleaning or maintenance that is also work in immovable property and 'die onderworpen is aan een verklaring met toepassing van artikel 30bis, § 7' (programme-act-2022-12-26 art. 22, 2°, p-c5fc14d2c5c093cce4712085). The cleaning risk activity is therefore defined by the same § 7 declaration that royal-decree-2007-12-27 art. 31 disapplies below EUR 30,000 (no subcontractor) and EUR 5,000 (single subcontractor), so the page's thresholds for cleaning have an archived textual route through art. 79/3, 3°; what stays unsettled is the effect if art. 49 of the 2022 Programme Act is brought into force (next line). The commencement date of the 4 September 2026 decree was not found in the archived text. Current force not certified. (corrected after the Fable review of 2026-12-08)","Cross-check 2026-12-08: rsz-catena-chain-declaration-faq (RSZ guidance, not law; p-b6db50a680cb8d09b84670a7) says cleaning of immovable property under the Programme Act of 26 December 2022 is work in immovable state, declared under art. 30bis with the same thresholds (EUR 30,000 without subcontractor, EUR 5,000 with one, always with more than one). On that reading the page's application of the thresholds to such cleaning is consistent with the federal practice. programme-act-2022-12-26 art. 49 (p-27cb870173d7974c2e43d2a2) would remove the threshold limitation for this cleaning, but its entry into force is left to the King (art. 52, p-2751d491bbf7b924a6bd4afb) and it is absent from the consolidated art. 30bis, § 9 (social-security-act-1969 p-424476065e5497d5fae724d0, text updated to 2 July 2026); if it is brought into force, the thresholds would no longer cover cleaning.","LR5 improvement 2026-12-16 (Opus, after blind initial reviews run-lr5-opus-w12-d83b-a and -b): evidence rebased on the binding texts (art. 79/3, 1° and 3°; royal decree of 27 December 2007 art. 31; Programme Act 2022 art. 22, 2°; art. 30bis, § 9, third paragraph; art. 12/4, § 1, second paragraph); the guidance page is kept only as corroboration.","LR5 improvement 2026-12-16: removed the parcel-delivery tachograph exclusion (art. 79/3, 4°, added by the decree of 4 September 2026): it is a separate exclusion for another risk activity, not part of the construction and cleaning amount threshold, and is stated in the risk-sector definition record lk-81af1b60-17ac-432a-8eee-9c835fbd3900 and the amendment record lk-7775bc63-3f0b-4634-85dd-cd4c66f39246.","LR5 improvement 2026-12-16: added timing (from 16 October 2026 by Codex metadata; between 1 January and 15 October 2026 all art. 30bis, § 1, 1° works were a risk activity regardless of amount) and the art. 30bis, § 9, third paragraph exclusion for works subject to prior notice under the Act of 4 August 1996. Whether the amounts in art. 31 have since been changed was not checked beyond the Justel copy dated 18 February 2026."],"jurisdiction":"BE-VLG","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"flemish-chain-liability-page","passageId":"p-a238f423b0536478a5aa5230","quote":"de werken in de bouw- of schoonmaaksector minder dan 30.000 euro (excl. btw) bedragen én worden uitgevoerd door een aannemer zonder onderaannemer, of;"},{"id":"e2","sourceId":"flemish-chain-liability-page","passageId":"p-a238f423b0536478a5aa5230","quote":"de werken in de bouw- of schoonmaaksector minder dan 5.000 euro (excl. btw) bedragen én er slechts één onderaannemer is;"},{"id":"e4","sourceId":"flemish-chain-liability-page","passageId":"p-ef676b2ea64de4f81607ef58","quote":"Opgelet! De zorgvuldigheidsplicht is niet van toepassing wanneer:"},{"id":"e5","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-d2d85550f04da41c7c3c66ad","versionId":"1550948","versionStart":"2026-10-16","quote":"1° de werken, vermeld in artikel 30bis, §1, 1°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders die onderworpen zijn aan de aangifte, vermeld in artikel 30bis, §7, van de voormelde wet, en met behoud van de toepassing van de voorwaarden, vermeld in artikel 30bis, §9, van de voormelde wet en diens uitvoeringsbesluiten;"},{"id":"e6","sourceId":"royal-decree-2007-12-27","passageId":"p-2846003fe10ab52a8ea7e457","quote":"Voormeld artikel 30bis, § 7, is niet van toepassing op de aannemers die geen beroep doen op een\nonderaannemer, voor de werken waarvoor het totaal bedrag, exclusief de belasting over de toegevoegde\nwaarde, die aan hen zijn toevertrouwd, [1 lager is dan 30.000,00 EUR]1."},{"id":"e7","sourceId":"royal-decree-2007-12-27","passageId":"p-2846003fe10ab52a8ea7e457","quote":"Artikel 30bis, § 7 is ook niet van\ntoepassing op aannemers die een beroep doen op één enkel onderaannemer voor de hen toevertrouwde\nwerkzaamheden waarvan het totale bedrag zonder belasting op de toegevoegde waarde lager is dan 5.000,00\nEUR.]1"},{"id":"e8","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-d2d85550f04da41c7c3c66ad","versionId":"1550948","versionStart":"2026-10-16","quote":"3° de activiteiten, vermeld in artikel 22, 2°, van de programmawet (I) van 26 december 2022;"},{"id":"e9","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19, � 2, 2�, derde lid, van het Wetboek van de belasting over de toegevoegde waarde, die onderworpen is aan een verklaring met toepassing van artikel 30bis, � 7, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders"},{"id":"e10","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"De beperkingen bedoeld in het eerste en tweede lid zijn niet van toepassing op de werken bedoeld in � 1, 1�, b), die het voorwerp moeten zijn van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996."},{"id":"e11","sourceId":"foreign-workers-act-1999","passageId":"p-8c702c801b37e52b62548619","quote":"als hun rechtstreekse aannemer of onderaannemer behoort tot de risicosectoren [5 of -activiteiten]5, passen de opdrachtgever, de aannemer en de intermediaire aannemer bij de aanstelling van hun rechtstreekse aannemer of onderaannemer de gepaste zorgvuldigheid toe"},{"id":"e12","sourceId":"foreign-workers-act-1999","passageId":"p-8c702c801b37e52b62548619","quote":"hebben een schriftelijke verklaring waarin hun rechtstreekse [4 aannemer of]4 onderaannemer bevestigt dat hij geen illegaal verblijvende onderdanen van derde landen tewerkstelt en zal tewerkstellen"},{"id":"e13","sourceId":"flemish-foreign-workers-amendment-2026-09-04","passageId":"p-3bf9b0d4b847b8a67d89ca2b","versionId":"1550922","versionStart":"2026-10-16","quote":"In artikel 79/3, eerste lid, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 24 oktober 2025, worden de volgende wijzigingen aangebracht:"},{"id":"e14","sourceId":"flemish-foreign-workers-amendment-2025-10-24","passageId":"p-df35b6ce57769d8b2c0785d8","versionId":"1534516","versionStart":"2026-01-01","quote":"1° de werken, vermeld in artikel 30bis, §1, 1°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;"},{"id":"e15","sourceId":"flemish-foreign-workers-amendment-2025-10-24","passageId":"p-24e2c76e5a7c6a910761d0bf","versionId":"1534517","versionStart":"2025-12-12","quote":"Artikel 2 tot en met 5 van dit besluit treden in werking op 1 januari 2026."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-10-16","evidenceIds":["e5","e13"],"note":"Art. 79/3 of the Flemish government decree of 7 December 2018 excludes works that need no declaration under art. 30bis § 7 only in its version from 16 October 2026. The date comes from the Codex Vlaanderen version data; the archived amending decree of 4 September 2026 has no start clause of its own. The amount limits and the rule for cleaning are older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4f9e9e77-ed06-4b7b-91c6-f600c7b2609e

- inputSha256: `b31d11981827ce258ac906f94ce45a0f2153d37c7dac282110d12b34adec260a`
- dependencyDigests: `{}`
- passages: flemish-chain-liability-page/p-9bcaf61a978761fee51a94d9 (context), flemish-chain-liability-page/p-2f76486c71fe7b3b3a3dc66e (cited), flemish-chain-liability-page/p-a238f423b0536478a5aa5230 (cited), flemish-chain-liability-page/p-433c767615bfc25c251aabfd (context), flemish-chain-liability-page/p-f96f22644bdd902bb6d1be4d (context), flemish-chain-liability-page/p-8048b88b1fe9b1be568ec636 (cited), flemish-chain-liability-page/p-e5daacee392cb0136b01ba6b (context), flemish-chain-liability-tolerance-period-ends/p-417a0569b52892b1dab493fd (context), flemish-chain-liability-tolerance-period-ends/p-e1348218fa7fa61b9042e0b3 (cited), flemish-chain-liability-tolerance-period-ends/p-99a7a43b7f2312bb13699388 (context), flemish-chain-liability-page/p-d585e418e35e2c84c2c4023e (context), flemish-chain-liability-page/p-ef676b2ea64de4f81607ef58 (cited), flemish-chain-liability-page/p-d7d5f3c68138073aadf9aa48 (context), foreign-workers-act-1999-recopy-2026-12/p-641e02ebc1b9fee0abafb6a3 (context), foreign-workers-act-1999-recopy-2026-12/p-aa6658824a85dd3ab06c5467 (cited), foreign-workers-act-1999-recopy-2026-12/p-ba817bd23ce901aabde72907 (cited), foreign-workers-act-1999-recopy-2026-12/p-4013ee0ce472ff1674aa093f (context), flemish-foreign-workers-social-inspection-amendment-decree-2026-06-19/p-5f544342d50d21fece20ff34 (context), flemish-foreign-workers-social-inspection-amendment-decree-2026-06-19/p-b09067feb4c0bcbacd3f64e0 (cited), flemish-foreign-workers-social-inspection-amendment-decree-2026-06-19/p-9fc7e09db768841fb7e6fe44 (context), flemish-foreign-workers-government-decree-2018/p-77d8f49baec78312743d6538 (context), flemish-foreign-workers-government-decree-2018/p-d2d85550f04da41c7c3c66ad (cited), flemish-foreign-workers-amendment-2025-10-24/p-1ff8ba31df6de1d43363d572 (context), flemish-foreign-workers-amendment-2025-10-24/p-df35b6ce57769d8b2c0785d8 (cited), flemish-foreign-workers-amendment-2025-10-24/p-24e2c76e5a7c6a910761d0bf (context), royal-decree-2007-12-27/p-247e9e1eca6f3df6fc129252 (context), royal-decree-2007-12-27/p-2846003fe10ab52a8ea7e457 (cited), royal-decree-2007-12-27/p-51f7cd8e1176127c7ea6cd78 (context), foreign-workers-act-1999-recopy-2026-12/p-c2c756c4b11dc76feb528d18 (context), foreign-workers-act-1999-recopy-2026-12/p-ae35a3ed9507b2813d730353 (cited), foreign-workers-act-1999-recopy-2026-12/p-b00888ce3b0cfe04f2d1aa0e (context), criminal-code-book-1-introduction-act-2024-02-29/p-99df833b74d2e002d6d4276e (context), criminal-code-book-1-introduction-act-2024-02-29/p-9a6e1377e8647755f16c613a (cited), criminal-code-book-1-introduction-act-2024-02-29/p-2c025f9cf55afa75c207eb8e (cited), criminal-code-book-1-introduction-act-2024-02-29/p-106075a4d6f6db30207f0222 (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context), criminal-surcharges-act-1952-03-05/p-89eb1a6ac3e921f13e3a70a0 (context), criminal-surcharges-act-1952-03-05/p-ffcd467d4bd7204ab2e43494 (cited), criminal-surcharges-act-1952-03-05/p-6d0586e79d3bb6823797130b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4f9e9e77-ed06-4b7b-91c6-f600c7b2609e","kind":"exception","title":"Flemish art. 12/4, § 1 (from 1 January 2026): a principal, contractor or intermediate contractor is not punished for its direct (sub)contractor's illegal employment if it holds that contractor's written declaration and, where that contractor belongs to a risk sector or activity, applied due diligence; it is still punished if it knew beforehand","actor":{"text":"Principal (opdrachtgever), contractor or intermediate contractor whose direct contractor or subcontractor commits an infringement of art. 12/1, § 1 or art. 12/2 of the Act of 30 April 1999 or of art. 22, 1° of the decree of 15 October 2021 in the Flemish Region; not a natural-person principal that uses a contractor for exclusively private purposes (§ 1, last paragraph).","evidenceIds":["e10","e11","e16"]},"action":{"text":"In derogation from the § 1 penalty (prison of six months to three years and a criminal fine of EUR 600 to 6,000, or one of them, the fine multiplied by the number of foreign nationals concerned up to one hundred times the maximum; these are the nominal amounts of the special law, read for facts from 1 September 2026 under Criminal Code art. 78 as a level-2 penalty with fines of EUR 4,800 to 48,000 per foreign national, see quantities), is not punished if all of the following are met: (1°) it holds a written declaration in which its direct contractor or subcontractor confirms that it does not and will not employ illegally staying third-country nationals or carry on a self-employed activity without the required residence right; and (2°) where that direct contractor or subcontractor belongs to the risk sectors or activities, it applied appropriate due diligence when appointing it. Due diligence is a condition for this exoneration, not a separately sanctioned duty; the guidance page's statement that it 'is not mandatory but strongly recommended' reflects this. The guidance page and the department's news item describe the same two conditions (guidance, not law).","evidenceIds":["e10","e12","e13","e14","e23","e2","e3","e7","e8","e24","e27"]},"conditions":[{"text":"The risk sectors and activities are set by the Flemish Government after SERV advice (art. 12/4, § 1, second paragraph, 2°) in art. 79/3 of the decree of 7 December 2018: from 1 January 2026 the works of art. 30bis, § 1, 1° of the Act of 27 June 1969, the art. 30ter activities except guarding, the cleaning activities of art. 22, 2° of the Programme Act 2022 and parcel delivery services; from 16 October 2026 the works only where subject to the art. 30bis, § 7 declaration and parcel delivery except tachograph vehicles (separate records lk-81af1b60-17ac-432a-8eee-9c835fbd3900 and lk-2661e5c8-284c-4221-b5c9-821a9f479f04).","evidenceIds":["e14","e21","e20"]},{"text":"Where the direct (sub)contractor does not belong to a risk sector or activity, only the written declaration is required; the guidance page says the same.","evidenceIds":["e13","e14","e4","e5"]},{"text":"To meet the due-diligence condition (second paragraph, 2°), the principal, contractor and intermediate contractor have their direct contractor or subcontractor provide (1°) its identification and contact data and (2°) the personal data and the data on the residence situation and employment of the direct subcontractor's foreign workers and foreign self-employed persons (§ 1, third paragraph); the Flemish Government sets the concrete data and how they are requested (fourth paragraph). Where those data are missing they address the direct subcontractor and ask it to provide them; if it does not, the contractor and intermediate contractor inform the social-law inspectors immediately, in the way the Flemish Government determines (sixth paragraph; the text names the contractor and intermediate contractor for this notification, not the principal). The Flemish Government's implementing rules (art. 79/1 ff. of the decree of 7 December 2018) are not stated in this record.","evidenceIds":["e34","e35","e36","e37","e38","e39"]}],"exceptions":[{"text":"Even when the conditions (and the steps of the sixth paragraph) are met, the principal, contractor or intermediate contractor is still punished if, before the infringement, it knew that its direct subcontractor employs one or more illegally staying third-country nationals or carries on a self-employed activity without the required residence right; the social-law inspectors may prove that knowledge by any means (§ 1, seventh paragraph).","evidenceIds":["e15"]},{"text":"§ 1 does not apply to a natural-person principal that uses a contractor for exclusively private purposes; such a principal is punished only on prior knowledge under § 3 (record lk-2d87b730-d26c-4be5-90e3-dd942da75b56).","evidenceIds":["e16"]},{"text":"From 16 October 2026, construction works exempt from the art. 30bis, § 7 declaration (royal decree of 27 December 2007, art. 31: below EUR 30,000 excl. VAT without subcontractor; below EUR 5,000 excl. VAT with a single subcontractor) are not a risk activity under art. 79/3, 1°, so only the written declaration applies; the guidance page states the same amounts (record lk-2661e5c8-284c-4221-b5c9-821a9f479f04).","evidenceIds":["e20","e22","e9"]}],"timing":[{"text":"This wording of § 1 (principal added, due diligence limited to risk sectors, private-principal exclusion) applies from 1 January 2026 according to the Justel note on the decree of 27 June 2025, art. 3 (that decree is not archived); 'or activities' and the Flemish Government's power to add conditions were inserted by art. 2 of the decree of 19 June 2026, in force on 19 July 2026 according to the Justel note.","evidenceIds":["e17","e18","e19"]},{"text":"Book I of the Criminal Code (Act of 29 February 2024) entered into force on 1 September 2026 (art. 38), as did art. 1, third paragraph, of the Act of 5 March 1952 (Act of 16 March 2026); the level-2 reading and x8 fine multiplication apply to facts from that date, earlier facts keep the surcharge reading.","evidenceIds":["e30","e27","e28","e33"]}],"quantities":[{"text":"The penalty amounts of art. 12/4 (six months to three years and/or EUR 600 to 6,000) are the nominal amounts of the special law. For facts from 1 September 2026 Book I of the Criminal Code applies to this offence (Flemish art. 16 of the Act; Criminal Code art. 77), and art. 78, § 1, 7° reads the penalty (maximum three years' imprisonment) as a level-2 penalty; under its second paragraph the minimum and maximum fine are the statutory amounts multiplied by 8 (EUR 4,800 to 48,000, multiplied by the number of foreign nationals concerned), and under art. 78, § 6 the judge may not impose a heavier penalty than the special law provides. How the one-hundred-times cap combines with the x8 multiplication is not stated in the archived texts and stays unknown. Art. 1, third paragraph, of the Act of 5 March 1952 (added by art. 2 of the Act of 16 March 2026, in force 1 September 2026) sends special laws and regulations that set no penalty level to art. 78, § 1, second paragraph, of the Criminal Code, so the multiplication by 8 is the reading of these amounts; the explanatory memorandum of the Social Penal Code bill (Chamber 56-1373/001) reads the 2.5 surcharge decimes of art. 1, first paragraph, on top (a multiplication by 10), which is a parliamentary reading and not law (open question 49 in docs/open-questions-details.md, closed on 10 December 2026 on the value of the legal instruments, 8).","evidenceIds":["e24","e25","e26","e27","e29","e30","e31","e32","e33"]},{"text":"For facts before 1 September 2026 the statutory fine amounts are increased by the criminal surcharges (opdeciemen) applicable at the time of the facts (Criminal Code art. 78, § 1, second paragraph).","evidenceIds":["e27","e28"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Flemish government web page (Vlaanderen.be / Department of Work and Social Economy): administrative guidance, not law. Cross-check 2026-12-08: foreign-workers-act-1999 (Justel consolidation) art. 12/4_VLAAMS_GEWEST: § 1 (passage p-ac4635f9c9cf11d58d29efa7) punishes a contractor or intermediate contractor for an infringement by its direct subcontractor unless it holds the written declaration and applied due diligence, and still punishes it on proven prior knowledge; § 2 (p-8c702c801b37e52b62548619) punishes for an indirect subcontractor only on proven prior knowledge. The 'TOEKOMSTIG RECHT' version (p-8c702c801b37e52b62548619, p-17de30dafa592b7fe1c5fd10) adds the principal, limits due diligence to direct (sub)contractors in risk sectors (decree of 27 June 2025 art. 3, noted in force 1 January 2026; amended by decree of 19 June 2026, noted in force 19 July 2026) and excludes private natural-person principals from § 1. The decree of 19 June 2026 is archived (flemish-foreign-workers-social-inspection-amendment-decree-2026-06-19, art. 2, p-b09067feb4c0bcbacd3f64e0); the decree of 27 June 2025 is not archived and is known only through this consolidation. Current force not certified.","Regional rule (Flemish Region): applies according to the page to any Belgian or foreign enterprise directly or indirectly involved in activities carried out in the Flemish Region; the Brussels and Walloon regimes were not examined.","Flie could at most record that a declaration and documents were collected; it cannot judge residence status.","Cross-check 2026-12-08: flemish-foreign-workers-government-decree-2018 art. 79/3 (passage p-d2d85550f04da41c7c3c66ad, Codex consolidation including the decree of 4 September 2026) lists as risk sectors: 1° art. 30bis, § 1, 1° works subject to the declaration of works under art. 30bis, § 7, subject to the § 9 conditions; 2° art. 30ter activities except guarding/security; 3° the activities in art. 22, 2° of the Programme Act (I) of 26 December 2022; 4° parcel delivery services, except those with mandatory tachograph. Ready-mix concrete delivery is part of art. 30bis, § 1, 1°, a) (social-security-act-1969 p-e912ae67d2080c9e4ec2ce1c). The list is reviewed at least every two years. Current force not certified.","Note (Fable review 2026-12-08): the page's sectors map to art. 79/3 as follows: construction, including ready-mix concrete delivery, is 1°; the meat sector is 2° (art. 30ter activities, which royal-decree-2007-12-27 art. 2, p-01d0268de2b5560e05ca3ee9, ties to the meat sector); cleaning ('Schoonmaaksector') is 3°, the art. 22, 2° activities of the Programme Act (I) of 26 December 2022, defined as cleaning or maintenance that is also work in immovable property and subject to the art. 30bis, § 7 declaration (programme-act-2022-12-26 p-c5fc14d2c5c093cce4712085); parcel delivery is 4° (flemish-foreign-workers-government-decree-2018 p-d2d85550f04da41c7c3c66ad).","Cross-check 2026-12-09: flemish-foreign-workers-amendment-2024-04-26-gazette art. 2 (passage p-dfcdc5f09b1e6b0f24f24440, decree of 26 April 2024 as first published in the Gazette of 4 June 2024) brought into force on 1 January 2025 arts. 6 and 8, 2° of the Flemish decree of 27 October 2023 (art. 6 rewrote art. 12/4 of the Foreign Workers Act: written declaration and due diligence; flemish-social-supervision-amendment-decree-2023-10-27 p-0724e43c5aaba6361f3440eb) and the decree of 26 April 2024 itself (which inserted arts. 79/1 and 79/2 in the 2018 decree); flemish-foreign-workers-amendment-2024-12-20 art. 1 (p-84d487f67eab8f1fb546a962, recorded in force 31 December 2024) replaced '2025' by '2026' in that art. 2, so the commencement date became 1 January 2026; its motivation (p-4772b98c8efc917e6930d370) gives as reasons an urgent change of scope and that the reporting application ('meldapplicatie') would not be operational by 1 January 2025. The written-declaration and due-diligence conditions thus have an archived commencement of 1 January 2026, the same date noted for the decree of 27 June 2025. Current force not certified.","LR5 improvement 2026-12-16 (Opus, after blind initial reviews run-lr5-opus-w12-d83b-a and -b): rebased on art. 12/4, § 1 of the Act of 30 April 1999 (Flemish Region, version in force from 1 January 2026) and art. 79/3 of the 2018 decree; the guidance page and news item are kept only as corroboration. Kind changed from obligation to exception: the written declaration and due diligence are conditions for not being punished for the direct (sub)contractor's infringement, not free-standing duties. Added the prior-knowledge rule (§ 1, seventh paragraph), the exclusion of the natural-person principal acting for exclusively private purposes (§ 1, last paragraph), dated the small-works exclusion from 16 October 2026 and cited royal decree of 27 December 2007 art. 31 (archived; the earlier statement that it was not read is superseded).","LR5 improvement 2026-12-16: the penalty amounts are those of the consolidated art. 12/4 text; the administrative-fine alternative under the Flemish decree of 30 April 2004 was not established for this record and stays unknown (the statement first made here that the effect of Book I of the Criminal Code is unknown is superseded by the next line).","LR5 improvement 2026-12-16 (Opus, after blind final reviews run-lr5-opus-w12-d845-fa and -fb): the nominal penalty of art. 12/4 was presented without its in-force reading. Added the reading under Criminal Code Book I (Flemish art. 16 of the Act; Criminal Code arts. 77 and 78, § 1, 7°, second paragraph and § 6; Book I in force 1 September 2026, art. 38): level 2, fines x8 (EUR 4,800 to 48,000 per foreign national), no heavier penalty than the special law; surcharges for earlier facts. As in lk-117a0f69-e9a0-4bcc-b968-2650d1b4a468; other consequences of art. 78 and the interaction of the 100x cap with x8 are not stated.","LR5 improvement 2026-12-16 (Opus, after blind final review run-lr5-opus-w12-fin2-fb, minor COVERAGE finding): added how the due-diligence condition is met under § 1, third, fourth and sixth paragraphs (data to be provided by the direct (sub)contractor, request for missing data, notification of the inspectors).","LR5 improvement 2026-12-16 (Opus, after blind final reviews run-lr5-opus-w12-fin2-fa and -fb): cited art. 1, third paragraph, of the Act of 5 March 1952 (added by the Act of 16 March 2026, in force 1 September 2026; criminal-surcharges-act-1952-03-05, p-ffcd467d4bd7204ab2e43494) as the basis of the multiplication by 8 for facts from 1 September 2026, and recorded that the explanatory memorandum's reading of 2.5 surcharge decimes on top (x10) is a parliamentary reading, not law (open question 49, closed 10 December 2026). The final review's proposal to add x1.25 on top of x8 was dismissed on that paragraph and art. 78, § 1, second paragraph ('vermenigvuldigd met 8').","Evidence repair, 23 December 2026: the quotations from foreign-workers-act-1999 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"jurisdiction":"BE-VLG","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e2","sourceId":"flemish-chain-liability-page","passageId":"p-2f76486c71fe7b3b3a3dc66e","quote":"In het bezit zijn van een schriftelijke verklaring waarin uw rechtstreekse (onder)aannemer bevestigt dat deze geen illegaal verblijvende derdelanders als werknemer of zelfstandige tewerkstelt of zal tewerkstellen;"},{"id":"e3","sourceId":"flemish-chain-liability-page","passageId":"p-2f76486c71fe7b3b3a3dc66e","quote":"Voldoen aan de zorgvuldigheidsplicht."},{"id":"e4","sourceId":"flemish-chain-liability-page","passageId":"p-a238f423b0536478a5aa5230","quote":"Uw rechtstreekse (onder)aannemer behoort niet tot een van de risicosectoren"},{"id":"e5","sourceId":"flemish-chain-liability-page","passageId":"p-a238f423b0536478a5aa5230","quote":"De zorgvuldigheidsplicht is hier niet van toepassing."},{"id":"e7","sourceId":"flemish-chain-liability-page","passageId":"p-8048b88b1fe9b1be568ec636","quote":"Voldoen aan de zorgvuldigheidsplicht is niet verplicht, maar wordt sterk aangeraden."},{"id":"e8","sourceId":"flemish-chain-liability-tolerance-period-ends","passageId":"p-e1348218fa7fa61b9042e0b3","quote":"Ondernemingen moeten een schriftelijke verklaring voorzien en aan de zorgvuldigheidsplicht voldoen om ketenaansprakelijkheid bij illegale tewerkstelling uit te sluiten."},{"id":"e9","sourceId":"flemish-chain-liability-page","passageId":"p-ef676b2ea64de4f81607ef58","quote":"de werken in de bouw- of schoonmaaksector minder dan 30.000 euro (excl. btw) bedragen én worden uitgevoerd door een aannemer zonder onderaannemer, of;\nde werken in de bouw- of schoonmaaksector minder dan 5.000 euro (excl. btw) bedragen én er slechts één onderaannemer is."},{"id":"e10","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-aa6658824a85dd3ab06c5467","quote":"een aannemer, buiten het kader van een keten van onderaannemers, of een intermediaire aannemer, in het kader van een dergelijke keten, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als zijn rechtstreekse onderaannemer een inbreuk als vermeld in [3 artikel 12/1, § 1, en artikel 12/2 van deze wet en artikel 22, 1°, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt."},{"id":"e11","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-aa6658824a85dd3ab06c5467","quote":"[4 een opdrachtgever of]4 een aannemer"},{"id":"e12","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-aa6658824a85dd3ab06c5467","quote":"niet bestraft als aan al de volgende voorwaarden is voldaan:"},{"id":"e13","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-aa6658824a85dd3ab06c5467","quote":"hebben een schriftelijke verklaring waarin hun rechtstreekse [4 aannemer of]4 onderaannemer bevestigt dat hij geen illegaal verblijvende onderdanen van derde landen tewerkstelt en zal tewerkstellen"},{"id":"e14","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-aa6658824a85dd3ab06c5467","quote":"als hun rechtstreekse aannemer of onderaannemer behoort tot de risicosectoren [5 of -activiteiten]5, passen de opdrachtgever, de aannemer en de intermediaire aannemer bij de aanstelling van hun rechtstreekse aannemer of onderaannemer de gepaste zorgvuldigheid toe"},{"id":"e15","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ba817bd23ce901aabde72907","quote":"worden toch bestraft als ze voorafgaand aan de inbreuk, vermeld in het eerste lid, op de hoogte zijn van het feit dat hun rechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt"},{"id":"e16","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ba817bd23ce901aabde72907","quote":"Deze paragraaf is niet van toepassing op de opdrachtgever-natuurlijke persoon die een beroep doet op een aannemer voor uitsluitend privédoeleinden."},{"id":"e17","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ba817bd23ce901aabde72907","quote":"(4)<Ingevoegd bij DVR 2025-06-27/09, art. 3, 021; Inwerkingtreding : 01-01-2026>"},{"id":"e18","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ba817bd23ce901aabde72907","quote":"(5)<DVR 2026-06-19/09, art. 2, 025; Inwerkingtreding : 19-07-2026>"},{"id":"e19","sourceId":"flemish-foreign-workers-social-inspection-amendment-decree-2026-06-19","passageId":"p-b09067feb4c0bcbacd3f64e0","quote":"tussen het woord \"risicosectoren\" en de zinsnede \", passen\" worden de woorden \"of -activiteiten\" ingevoegd;"},{"id":"e20","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-d2d85550f04da41c7c3c66ad","versionId":"1550948","versionStart":"2026-10-16","quote":"1° de werken, vermeld in artikel 30bis, §1, 1°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders die onderworpen zijn aan de aangifte, vermeld in artikel 30bis, §7, van de voormelde wet, en met behoud van de toepassing van de voorwaarden, vermeld in artikel 30bis, §9, van de voormelde wet en diens uitvoeringsbesluiten;"},{"id":"e21","sourceId":"flemish-foreign-workers-amendment-2025-10-24","passageId":"p-df35b6ce57769d8b2c0785d8","versionId":"1534516","versionStart":"2026-01-01","quote":"1° de werken, vermeld in artikel 30bis, §1, 1°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;"},{"id":"e22","sourceId":"royal-decree-2007-12-27","passageId":"p-2846003fe10ab52a8ea7e457","quote":"Voormeld artikel 30bis, § 7, is niet van toepassing op de aannemers die geen beroep doen op een\nonderaannemer, voor de werken waarvoor het totaal bedrag, exclusief de belasting over de toegevoegde\nwaarde, die aan hen zijn toevertrouwd, [1 lager is dan 30.000,00 EUR]1."},{"id":"e23","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ba817bd23ce901aabde72907","quote":"De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen."},{"id":"e24","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ae35a3ed9507b2813d730353","quote":"Alle bepalingen van boek 1 van het Strafwetboek, met uitzondering van hoofdstuk V, zijn van toepassing op de inbreuken, vermeld in deze wet."},{"id":"e25","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-9a6e1377e8647755f16c613a","quote":"worden de bepalingen van dit boek toegepast op de misdrijven die bij boek II alsook bij die bijzondere wetten en verordeningen strafbaar zijn gesteld."},{"id":"e26","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"indien het maximum van de hoofdstraf bestaat uit een jaar gevangenisstraf tot ten hoogste drie jaar gevangenisstraf, moet dit worden gelezen als een straf van niveau 2"},{"id":"e27","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"bestaat het minimale en maximale bedrag van de geldboete uit het bedrag dat in de bijzondere strafwet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek."},{"id":"e28","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"In dat laatste geval wordt het bedrag van de geldboete verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen"},{"id":"e29","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"legt de rechter geen zwaardere straf op dan diegene die in de bijzondere strafwet is bepaald."},{"id":"e30","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e31","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"Voor de bijzondere wetten en reglementen die geen strafniveau bepalen, is artikel 78, "},{"id":"e32","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"tweede lid, van het Strafwetboek van 29 februari 2024 van toepassing."},{"id":"e33","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"(3)<W 2026-03-16/16, art. 2, 012; Inwerkingtreding : 01-09-2026>"},{"id":"e34","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-aa6658824a85dd3ab06c5467","quote":"Om te voldoen aan de voorwaarde, vermeld in het tweede lid, 2"},{"id":"e35","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-aa6658824a85dd3ab06c5467","quote":"de identificatie- en de contactgegevens van de rechtstreekse [4 aannemer of]4 onderaannemer;"},{"id":"e36","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-aa6658824a85dd3ab06c5467","quote":"de persoonlijke gegevens, de gegevens over de verblijfsrechtelijke situatie en de gegevens over de tewerkstelling van de buitenlandse werknemers en buitenlandse zelfstandigen van de rechtstreekse onderaannemer."},{"id":"e37","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-aa6658824a85dd3ab06c5467","quote":"De Vlaamse Regering bepaalt de concrete gegevens die moeten worden aangebracht, overeenkomstig het derde lid, en de nadere modaliteiten van het opvragen ervan."},{"id":"e38","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ba817bd23ce901aabde72907","quote":"hun rechtstreekse onderaannemer aan als blijkt dat de gegevens, vermeld in het derde lid, niet aanwezig zijn en verzoeken zij hem om deze alsnog aan te brengen."},{"id":"e39","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ba817bd23ce901aabde72907","quote":"brengen de aannemer en de intermediaire aannemer de sociaalrechtelijk inspecteurs daarvan onmiddellijk op de hoogte [4 op de wijze die de Vlaamse Regering bepaalt]4."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-10-16","evidenceIds":["e20"],"note":"Latest start among the parts this record states: Art. 79/3 of the Flemish Government Decree of 7 December 2018 in the version of 16 October 2026. The main rule in the Act of 30 April 1999 applies from 1 January 2026; other parts start on 19 July and 1 September 2026. It rests on the publisher's version start; the amending decree was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5836ab96-944c-4f00-8da7-069544cccaee

- inputSha256: `5bb37283142be76f89c11b554ff26a383f11b31c9ffd197ffb560f9a54f01dde`
- dependencyDigests: `{}`
- passages: flemish-chain-liability-page/p-f96f22644bdd902bb6d1be4d (context), flemish-chain-liability-page/p-8048b88b1fe9b1be568ec636 (cited), flemish-chain-liability-page/p-e5daacee392cb0136b01ba6b (context), foreign-workers-act-1999-recopy-2026-12/p-aa6658824a85dd3ab06c5467 (cited), foreign-workers-act-1999-recopy-2026-12/p-ba817bd23ce901aabde72907 (cited), foreign-workers-act-1999-recopy-2026-12/p-4013ee0ce472ff1674aa093f (context), flemish-foreign-workers-government-decree-2018/p-24c93b949bf46e1220630434 (context), flemish-foreign-workers-government-decree-2018/p-72f712f823b504f7509df339 (cited), flemish-foreign-workers-government-decree-2018/p-ee3570c683f925fa933305e7 (context), foreign-workers-act-1999-recopy-2026-12/p-641e02ebc1b9fee0abafb6a3 (context), flemish-foreign-workers-amendment-2025-10-24/p-df35b6ce57769d8b2c0785d8 (context), flemish-foreign-workers-amendment-2025-10-24/p-24e2c76e5a7c6a910761d0bf (cited), flemish-foreign-workers-amendment-2025-10-24/p-61192a52ebb98aa7acc054ab (context), flemish-foreign-workers-amendment-2025-10-24/p-4f291f190a193d62d74858cf (context), flemish-foreign-workers-amendment-2025-10-24/p-1ff8ba31df6de1d43363d572 (cited), flemish-foreign-workers-amendment-2024-04-26-gazette/p-79f0f7668a59f1d4c16af349 (context), flemish-foreign-workers-amendment-2024-04-26-gazette/p-dfcdc5f09b1e6b0f24f24440 (cited), flemish-foreign-workers-amendment-2024-04-26-gazette/p-f3650ac01364fd62518bbbc8 (context), flemish-foreign-workers-amendment-2024-12-20/p-4772b98c8efc917e6930d370 (context), flemish-foreign-workers-amendment-2024-12-20/p-84d487f67eab8f1fb546a962 (cited), flemish-foreign-workers-amendment-2024-12-20/p-2c7a94324071413467302c5e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5836ab96-944c-4f00-8da7-069544cccaee","kind":"exception","title":"Flemish art. 12/4, § 1, sixth paragraph (from 1 January 2026): to meet the due-diligence condition, the party asks its direct (sub)contractor to supply missing data and, if that contractor does not respond, informs the social-law inspectors immediately, in the manner the Flemish Government sets (the Flemish Social Inspection's electronic reporting desk, art. 79/2)","actor":{"text":"Principal, contractor or intermediate contractor that relies on the due-diligence condition of art. 12/4, § 1, second paragraph, 2° of the Act of 30 April 1999 (Flemish Region) because its direct contractor or subcontractor belongs to a risk sector or activity; not a natural-person principal that uses a contractor for exclusively private purposes (§ 1, last paragraph).","evidenceIds":["e8","e11","e12"]},"action":{"text":"To meet the due-diligence condition: where the data of § 1, third paragraph appear to be missing, address the direct (sub)contractor and ask it to supply them; if it does not respond to that request, inform the social-law inspectors immediately, in the manner the Flemish Government sets. Art. 79/2, second paragraph of the Flemish Government decree of 7 December 2018 sets that manner: a report to the Flemish Social Inspection through the electronic reporting desk it makes available, when the data are still missing after the request. Not doing so is not shown by the archived texts to be a separately sanctioned duty; it means the due-diligence condition for not being punished is not met. The guidance page describes the same step (guidance, not law).","evidenceIds":["e8","e9","e10","e1"]},"conditions":[{"text":"Applies only where due diligence is a condition, that is where the direct (sub)contractor belongs to the risk sectors or activities (art. 12/4, § 1, second paragraph, 2°; art. 79/3 of the 2018 decree).","evidenceIds":["e11"]}],"exceptions":[{"text":"§ 1, including this step, does not apply to a natural-person principal that uses a contractor for exclusively private purposes.","evidenceIds":["e12"]}],"timing":[{"text":"Immediately ('onmiddellijk') after the direct (sub)contractor fails to respond to the request. The sixth paragraph (inserted by art. 6 of the decree of 27 October 2023) applies from 1 January 2026 under art. 2 of the Flemish Government decree of 26 April 2024 as amended by art. 1 of the decree of 20 December 2024; the electronic-desk wording of art. 79/2 was inserted by art. 4 of the decree of 24 October 2025, in force on 1 January 2026 under its art. 6.","evidenceIds":["e9","e15","e16","e14","e13"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Flemish government web page (Vlaanderen.be / Department of Work and Social Economy): administrative guidance, not law. The page lists the Act of 30 April 1999 on the employment of foreign workers, the Flemish Government decree of 7 December 2018 and the decree of 30 April 2004 on social-law supervision; the Flemish implementing provisions (and the articles the register mentions, e.g. art. 12/4 and art. 79/2) must be read before relying on any element.","Regional rule (Flemish Region): applies according to the page to any Belgian or foreign enterprise directly or indirectly involved in activities carried out in the Flemish Region; the Brussels and Walloon regimes were not examined.","The register notes the desk is a general complaint form that promises no receipt or reference number. Flie must not submit reports itself (identification is personal, on behalf of the enterprise).","Cross-check 2026-12-08: flemish-foreign-workers-government-decree-2018 art. 79/2, second paragraph (passage p-72f712f823b504f7509df339) requires the principal, contractor or intermediate contractor to report to the Flemish Social Inspection through its electronic reporting desk when the data are still missing after the request; foreign-workers-act-1999 art. 12/4 (p-ac4635f9c9cf11d58d29efa7, p-17de30dafa592b7fe1c5fd10) requires immediate notice when the direct subcontractor does not respond, 'op de wijze die de Vlaamse Regering bepaalt' in the newer version. Reporting of clearly forged or invalid documents is not stated in these archived texts; it comes from the page. Current force not certified.","Cross-check 2026-12-09: flemish-foreign-workers-amendment-2024-04-26-gazette art. 2 (passage p-dfcdc5f09b1e6b0f24f24440, decree of 26 April 2024 as first published in the Gazette of 4 June 2024) brought into force on 1 January 2025 arts. 6 and 8, 2° of the Flemish decree of 27 October 2023 (art. 6 rewrote art. 12/4 of the Foreign Workers Act: written declaration and due diligence; flemish-social-supervision-amendment-decree-2023-10-27 p-0724e43c5aaba6361f3440eb) and the decree of 26 April 2024 itself (which inserted arts. 79/1 and 79/2 in the 2018 decree); flemish-foreign-workers-amendment-2024-12-20 art. 1 (p-84d487f67eab8f1fb546a962, recorded in force 31 December 2024) replaced '2025' by '2026' in that art. 2, so the commencement date became 1 January 2026; its motivation (p-4772b98c8efc917e6930d370) gives as reasons an urgent change of scope and that the reporting application ('meldapplicatie') would not be operational by 1 January 2025. The duty to inform the inspectors immediately (art. 12/4, § 1, sixth paragraph, of the Act, inserted by art. 6 of the 2023 decree) thus has an archived commencement of 1 January 2026. Art. 79/2 as inserted in 2024 contained no reporting duty (it required checking the data in 'de daartoe voorziene applicatie', flemish-foreign-workers-amendment-2024-04-26 p-cff6e523b84a916ed8bdb3dd); reporting through the electronic reporting desk of the Flemish Social Inspection was written into art. 79/2 by flemish-foreign-workers-amendment-2025-10-24 art. 4 (p-1ff8ba31df6de1d43363d572), in force 1 January 2026 under its art. 6 (p-24e2c76e5a7c6a910761d0bf); the archived texts still do not address reporting forged or invalid documents. Current force not certified. (Corrected after the Fable review of 9 December 2026.)","LR5 improvement 2026-12-16 (Opus, after blind initial reviews run-lr5-opus-w12-d83b-a and -b): the record previously stated from the guidance page and a news item, as a duty, that 'missing, clearly forged or invalid documents must be reported' with identification and access details. It now states only the binding step of art. 12/4, § 1, sixth paragraph of the Act and art. 79/2, second paragraph of the 2018 decree, as part of the due-diligence condition; kind changed from obligation to exception. The guidance page is kept as corroboration only.","LR5 improvement 2026-12-16: guidance only, not law (flemish-chain-liability-page p-8048b88b1fe9b1be568ec636 and p-e5daacee392cb0136b01ba6b; news item flemish-chain-liability-tolerance-period-ends p-e1348218fa7fa61b9042e0b3): the page and news item also ask for reports of 'duidelijk vervalste of ongeldige documenten'; say that the person reporting needs user rights from the enterprise's access manager and identifies with itsme or eID on behalf of the enterprise using RSZ data; that a social service provider currently cannot report on the enterprise's behalf; and that a foreign enterprise without a Belgian KBO number cannot use the desk and must request a PDF form from the Flemish Social Inspection by e-mail and return it. None of these practices has an archived legal basis; art. 79/2, fourth paragraph lets a social service provider or approved social secretariat assist only with the first-paragraph tasks (request, check, keep available), not with the report. These evidence items were removed from the claims.","LR5 improvement 2026-12-16: wording note: in the sixth paragraph the principal is added to the request step, but the sentence on informing the inspectors names only 'de aannemer en de intermediaire aannemer'; art. 79/2, second paragraph names the principal too. Whether the Act's sentence reaches the principal is not settled by the archived text; the record follows art. 79/2 for the reporting manner. Overlaps the art. 79/2 record lk-63e7d908-4aab-472d-a92b-fd156b86a1a9, which states the decree-level steps.","Evidence repair, 23 December 2026: the quotations from foreign-workers-act-1999 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"jurisdiction":"BE-VLG","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"flemish-chain-liability-page","passageId":"p-8048b88b1fe9b1be568ec636","quote":"Reageert uw (onder)aannemer niet op uw vraag? Meld dit dan bij de Vlaamse Sociale Inspectie via het meldloket. Enkel zo hebt u voldaan aan de zorgvuldigheidsplicht en kunt u niet langer aansprakelijk worden gesteld."},{"id":"e8","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ba817bd23ce901aabde72907","quote":"hun rechtstreekse onderaannemer aan als blijkt dat de gegevens, vermeld in het derde lid, niet aanwezig zijn en verzoeken zij hem om deze alsnog aan te brengen."},{"id":"e9","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ba817bd23ce901aabde72907","quote":"Als de rechtstreekse [4 aannemer of]4 onderaannemer niet ingaat op het verzoek om de informatiegegevens aan te brengen, brengen de aannemer en de intermediaire aannemer de sociaalrechtelijk inspecteurs daarvan onmiddellijk op de hoogte [4 op de wijze die de Vlaamse Regering bepaalt]4."},{"id":"e10","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-72f712f823b504f7509df339","versionId":"1504549","versionStart":"2026-01-01","quote":"Als de gegevens, vermeld in het eerste lid, niet aanwezig zijn na het verzoek om deze aan te brengen, meldt de opdrachtgever, de aannemer of de intermediaire aannemer dat aan de Vlaamse Sociale Inspectie, via het elektronische meldloket dat de Vlaamse Sociale Inspectie daarvoor ter beschikking stelt."},{"id":"e11","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-aa6658824a85dd3ab06c5467","quote":"als hun rechtstreekse aannemer of onderaannemer behoort tot de risicosectoren [5 of -activiteiten]5, passen de opdrachtgever, de aannemer en de intermediaire aannemer bij de aanstelling van hun rechtstreekse aannemer of onderaannemer de gepaste zorgvuldigheid toe"},{"id":"e12","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ba817bd23ce901aabde72907","quote":"Deze paragraaf is niet van toepassing op de opdrachtgever-natuurlijke persoon die een beroep doet op een aannemer voor uitsluitend privédoeleinden."},{"id":"e13","sourceId":"flemish-foreign-workers-amendment-2025-10-24","passageId":"p-24e2c76e5a7c6a910761d0bf","versionId":"1534517","versionStart":"2025-12-12","quote":"Artikel 2 tot en met 5 van dit besluit treden in werking op 1 januari 2026."},{"id":"e14","sourceId":"flemish-foreign-workers-amendment-2025-10-24","passageId":"p-1ff8ba31df6de1d43363d572","versionId":"1534515","versionStart":"2026-01-01","quote":"Artikel 79/2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 26 april 2024, wordt vervangen door wat volgt:"},{"id":"e15","sourceId":"flemish-foreign-workers-amendment-2024-04-26-gazette","passageId":"p-dfcdc5f09b1e6b0f24f24440","quote":"Art. 2. De volgende regelgevende teksten treden in werking op 1 januari 2025:"},{"id":"e16","sourceId":"flemish-foreign-workers-amendment-2024-12-20","passageId":"p-84d487f67eab8f1fb546a962","versionId":"1521432","versionStart":"2024-12-31","quote":"wordt het jaartal “2025” vervangen door het jaartal “2026”."},{"id":"e17","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ba817bd23ce901aabde72907","quote":"(5)<DVR 2026-06-19/09, art. 2, 025; Inwerkingtreding : 19-07-2026>"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-19","evidenceIds":["e17"],"note":"Start of the words \"of -activiteiten\" in Art. 12/4 of the Act of 30 April 1999 (Flemish Decree of 19 June 2026). The step itself applied from 1 January 2026 in an earlier wording. Flemish Region only."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-cceced12-5043-4f13-8c67-58632b23ab63

- inputSha256: `3fa0de480679d003f0b21957689cf935fd9a32f5c99aba500b4d96f9034942ec`
- dependencyDigests: `{}`
- passages: flemish-chain-liability-tolerance-period-ends/p-417a0569b52892b1dab493fd (cited), flemish-chain-liability-tolerance-period-ends/p-e1348218fa7fa61b9042e0b3 (cited), flemish-chain-liability-tolerance-period-ends/p-99a7a43b7f2312bb13699388 (context), flemish-chain-liability-tolerance-period-ends/p-941ec891cf6f6f2b3df6a34b (context), flemish-foreign-workers-amendment-2024-04-26-gazette/p-79f0f7668a59f1d4c16af349 (context), flemish-foreign-workers-amendment-2024-04-26-gazette/p-dfcdc5f09b1e6b0f24f24440 (cited), flemish-foreign-workers-amendment-2024-04-26-gazette/p-f3650ac01364fd62518bbbc8 (context), flemish-foreign-workers-amendment-2024-12-20/p-4772b98c8efc917e6930d370 (context), flemish-foreign-workers-amendment-2024-12-20/p-84d487f67eab8f1fb546a962 (cited), flemish-foreign-workers-amendment-2024-12-20/p-2c7a94324071413467302c5e (context), foreign-workers-act-1999-recopy-2026-12/p-aa6658824a85dd3ab06c5467 (cited), foreign-workers-act-1999-recopy-2026-12/p-ba817bd23ce901aabde72907 (cited), foreign-workers-act-1999-recopy-2026-12/p-4013ee0ce472ff1674aa093f (context), flemish-foreign-workers-amendment-2025-10-24/p-1ff8ba31df6de1d43363d572 (context), flemish-foreign-workers-amendment-2025-10-24/p-df35b6ce57769d8b2c0785d8 (cited), flemish-foreign-workers-amendment-2025-10-24/p-24e2c76e5a7c6a910761d0bf (cited), flemish-foreign-workers-amendment-2025-10-24/p-61192a52ebb98aa7acc054ab (context), flemish-foreign-workers-government-decree-2018/p-77d8f49baec78312743d6538 (context), flemish-foreign-workers-government-decree-2018/p-d2d85550f04da41c7c3c66ad (cited), foreign-workers-act-1999-recopy-2026-12/p-641e02ebc1b9fee0abafb6a3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cceced12-5043-4f13-8c67-58632b23ab63","kind":"deadline","title":"Flemish chain-liability conditions (art. 12/4 of the Act of 30 April 1999, written declaration and due diligence) apply in law from 1 January 2026; the department's announced tolerance period until 1 July 2026 is enforcement policy, not a legal deadline","actor":{"text":"Principal, contractor or intermediate contractor whose direct or indirect (sub)contractor employs third-country nationals in activities in the Flemish Region; due diligence concerns direct (sub)contractors in the risk sectors and activities of art. 79/3 of the decree of 7 December 2018 (from 1 January 2026: the works of art. 30bis, § 1, 1° of the Act of 27 June 1969, art. 30ter activities except guarding, cleaning activities of art. 22, 2° of the Programme Act 2022 and parcel delivery; narrowed from 16 October 2026). The news item summarises these as the construction, meat and cleaning sectors and parcel delivery.","evidenceIds":["e11","e8","e10","e2"]},"action":{"text":"From 1 January 2026 the art. 12/4 conditions apply and the penalties of art. 12/4 are legally available for infringements from that date. The department's news item of 26 June 2026 announced that a tolerance period ('gedoogperiode') would end on 1 July 2026, after which enterprises could be sanctioned (administrative fine up to criminal prosecution). That announcement is enforcement policy with no archived legal text: it does not move the legal commencement and does not mean that infringements before 1 July 2026 were not punishable in law.","evidenceIds":["e5","e6","e7","e1","e3","e4"]},"timing":[{"text":"Legal commencement: 1 January 2026. Art. 6 of the decree of 27 October 2023 (written declaration and due diligence) and the decree of 26 April 2024 (arts. 79/1-79/2) were to enter into force on 1 January 2025 (art. 2 of the decree of 26 April 2024); art. 1 of the decree of 20 December 2024 replaced '2025' by '2026'. The Justel note gives 1 January 2026 for the wording of the decree of 27 June 2025, and art. 79/3 (risk sectors) was inserted by art. 5 of the decree of 24 October 2025, in force on 1 January 2026 under its art. 6. Announced end of the tolerance period: 1 July 2026 (news item; enforcement policy, not law).","evidenceIds":["e5","e6","e7","e8","e9","e1","e3"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Flemish Department of Work and Social Economy news item of 26 June 2026: administrative communication, not law. A tolerance period is an enforcement policy, not a legal commencement; the instrument and commencement of the Flemish rules were not read.","Regional rule (Flemish Region): applies according to the page to any Belgian or foreign enterprise directly or indirectly involved in activities carried out in the Flemish Region; the Brussels and Walloon regimes were not examined.","Cross-check 2026-12-08: foreign-workers-act-1999 (Justel) notes the 'TOEKOMSTIG RECHT' version of art. 12/4_VLAAMS_GEWEST as inserted by the Flemish decree of 27 June 2025, art. 3, in force 1 January 2026, and amended by the decree of 19 June 2026, in force 19 July 2026 (passages p-8c702c801b37e52b62548619, p-17de30dafa592b7fe1c5fd10); the implementing articles 79/1-79/3 are in flemish-foreign-workers-government-decree-2018 and its amendments of 24 October 2025 and 4 September 2026. The 1 January 2026 date matches the Act's note; the decree of 19 June 2026 is archived (flemish-foreign-workers-social-inspection-amendment-decree-2026-06-19, art. 2, p-b09067feb4c0bcbacd3f64e0); the decree of 27 June 2025 is not archived and is known only through the Justel consolidation; no legal text for the tolerance period was found. Current force not certified.","Cross-check 2026-12-09: the earlier line said the instrument and commencement of the Flemish rules were not read. flemish-foreign-workers-amendment-2024-04-26-gazette art. 2 (passage p-dfcdc5f09b1e6b0f24f24440, decree of 26 April 2024 as first published in the Gazette of 4 June 2024) brought into force on 1 January 2025 arts. 6 and 8, 2° of the Flemish decree of 27 October 2023 (art. 6 rewrote art. 12/4 of the Foreign Workers Act: written declaration and due diligence; flemish-social-supervision-amendment-decree-2023-10-27 p-0724e43c5aaba6361f3440eb) and the decree of 26 April 2024 itself (which inserted arts. 79/1 and 79/2 in the 2018 decree); flemish-foreign-workers-amendment-2024-12-20 art. 1 (p-84d487f67eab8f1fb546a962, recorded in force 31 December 2024) replaced '2025' by '2026' in that art. 2, so the commencement date became 1 January 2026; its motivation (p-4772b98c8efc917e6930d370) gives as reasons an urgent change of scope and that the reporting application ('meldapplicatie') would not be operational by 1 January 2025. This archived text therefore confirms 1 January 2026 for the 2023 and 2024 rules; it matches the 1 January 2026 date the Act's note gives for the decree of 27 June 2025. The same Justel consolidation still annotates art. 6 of the 2023 decree with 'Inwerkingtreding : 01-01-2025' (foreign-workers-act-1999 p-8c702c801b37e52b62548619, note 3), the date before the postponement; that is an annotation and the amended art. 2 of the decree of 26 April 2024 is the legal instrument. The postponing decree states its own commencement as 31 December 2024 (flemish-foreign-workers-amendment-2024-12-20 art. 2, p-2c7a94324071413467302c5e) and Codex metadata give its Gazette date as 10 January 2025, after the original date; the position between 1 and 10 January 2025 is unsettled and not relevant to the claim. It says nothing about a tolerance period, which still has no archived legal text. Current force not certified. (Corrected after the Fable review of 9 December 2026.)","LR5 improvement 2026-12-16 (Opus, after blind initial reviews run-lr5-opus-w12-d83b-a and -b): the record presented the 1 July 2026 end of the tolerance period, from a news item, as the date after which sanctions can be imposed. It now states the legal commencement of 1 January 2026 from the binding commencement texts (decree of 26 April 2024 art. 2 as amended by the decree of 20 December 2024 art. 1; Justel note on the decree of 27 June 2025) as the operative timing and records the tolerance period only as the administration's announced enforcement practice. The sector list now follows art. 79/3 instead of the news item's summary.","LR5 improvement 2026-12-16: from 16 October 2026 (Codex date of the Flemish Government decree of 4 September 2026) construction works are a risk activity only where subject to the art. 30bis, § 7 declaration and tachograph parcel delivery is excluded (records lk-81af1b60-17ac-432a-8eee-9c835fbd3900, lk-2661e5c8-284c-4221-b5c9-821a9f479f04). Flie must never use 1 July 2026 as a legal start date.","Evidence repair, 23 December 2026: the quotations from foreign-workers-act-1999 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"jurisdiction":"BE-VLG","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"flemish-chain-liability-tolerance-period-ends","passageId":"p-e1348218fa7fa61b9042e0b3","quote":"Sinds 1 januari 2026 gelden er nieuwe regels over ketenaansprakelijkheid bij illegale tewerkstelling."},{"id":"e2","sourceId":"flemish-chain-liability-tolerance-period-ends","passageId":"p-e1348218fa7fa61b9042e0b3","quote":"die derdelanders tewerkstelt in de Vlaamse bouw-, vlees- of schoonmaaksector of als pakketbezorger in opdracht van postdiensten"},{"id":"e3","sourceId":"flemish-chain-liability-tolerance-period-ends","passageId":"p-417a0569b52892b1dab493fd","quote":"Op 1 juli 2026 loopt de gedoogperiode voor ketenaansprakelijkheid bij illegale tewerkstelling af. Vanaf dan kunnen ondernemingen gesanctioneerd worden als ze niet aan de voorwaarden voldoen."},{"id":"e4","sourceId":"flemish-chain-liability-tolerance-period-ends","passageId":"p-417a0569b52892b1dab493fd","quote":"De sancties kunnen oplopen van een administratieve geldboete tot een strafrechtelijke vervolging."},{"id":"e5","sourceId":"flemish-foreign-workers-amendment-2024-04-26-gazette","passageId":"p-dfcdc5f09b1e6b0f24f24440","quote":"Art. 2. De volgende regelgevende teksten treden in werking op 1 januari 2025:"},{"id":"e6","sourceId":"flemish-foreign-workers-amendment-2024-12-20","passageId":"p-84d487f67eab8f1fb546a962","versionId":"1521432","versionStart":"2024-12-31","quote":"wordt het jaartal “2025” vervangen door het jaartal “2026”."},{"id":"e7","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ba817bd23ce901aabde72907","quote":"(4)<Ingevoegd bij DVR 2025-06-27/09, art. 3, 021; Inwerkingtreding : 01-01-2026>"},{"id":"e8","sourceId":"flemish-foreign-workers-amendment-2025-10-24","passageId":"p-df35b6ce57769d8b2c0785d8","versionId":"1534516","versionStart":"2026-01-01","quote":"1° de werken, vermeld in artikel 30bis, §1, 1°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;"},{"id":"e9","sourceId":"flemish-foreign-workers-amendment-2025-10-24","passageId":"p-24e2c76e5a7c6a910761d0bf","versionId":"1534517","versionStart":"2025-12-12","quote":"Artikel 2 tot en met 5 van dit besluit treden in werking op 1 januari 2026."},{"id":"e10","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-d2d85550f04da41c7c3c66ad","versionId":"1550948","versionStart":"2026-10-16","quote":"1° de werken, vermeld in artikel 30bis, §1, 1°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders die onderworpen zijn aan de aangifte, vermeld in artikel 30bis, §7, van de voormelde wet, en met behoud van de toepassing van de voorwaarden, vermeld in artikel 30bis, §9, van de voormelde wet en diens uitvoeringsbesluiten;"},{"id":"e11","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-aa6658824a85dd3ab06c5467","quote":"een aannemer, buiten het kader van een keten van onderaannemers, of een intermediaire aannemer, in het kader van een dergelijke keten, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als zijn rechtstreekse onderaannemer een inbreuk als vermeld in [3 artikel 12/1, § 1, en artikel 12/2 van deze wet en artikel 22, 1°, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt."},{"id":"e12","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-d2d85550f04da41c7c3c66ad","versionId":"1550948","versionStart":"2026-10-16","quote":"Met toepassing van artikel 12/4, §1, tweede lid, 2°, van de wet van 30 april 1999, worden de volgende sectoren en activiteiten beschouwd als risicosectoren:"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-10-16","evidenceIds":["e7","e9","e10","e12"],"note":"Start of the latest wording stated here: the narrowed list of risk sectors in art. 79/3 of the decree of 7 December 2018, whose archived version starts on 16 October 2026. The conditions of art. 12/4 of the Act of 30 April 1999 themselves apply since 1 January 2026, with a wider list of sectors. The tolerance period that ended on 1 July 2026 was enforcement policy, not law."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-83095565-0069-4baf-8f81-9b74e200b3d9

- inputSha256: `add87d707597b7e632d20d655d66345d513424c12d248acb7310030e724586cb`
- dependencyDigests: `{"lk-5dbc1ec9-6f6b-497f-b7ea-8115bc1e526b": "c96772fca606ed8817b9bd7bcda5326177bcea343bca3e02bb08ca5333f1d0a6"}`
- passages: flemish-dabm-decree-1995/p-6a702f06902d2b58e7f37fa6 (context), flemish-dabm-decree-1995/p-499ac9397219a75b8466f424 (cited), flemish-dabm-decree-1995/p-b9009d272fb4fd9b48083387 (context), flemish-dabm-decree-1995/p-8396367cbb4965c960513e53 (context), flemish-dabm-decree-1995/p-7f75a1dcf9d75403cb114c4e (cited), flemish-dabm-decree-1995/p-41c7498fd8f9f15c46b534e6 (cited), flemish-dabm-decree-1995/p-a7fe0b220ca5fa2b96dcfd07 (context), flemish-dabm-amendment-decree-2026-07-10/p-1e61df1bab9a97b678c2c249 (context), flemish-dabm-amendment-decree-2026-07-10/p-b56c7a9d9ec2c19527654f9a (cited), flemish-dabm-amendment-decree-2026-07-10/p-8d406cff1cdef8f3bbb9c89b (context), flemish-dabm-amendment-decree-2026-07-10/p-ed5d33457c8a4da5b98b54c7 (context), flemish-dabm-amendment-decree-2026-07-10/p-4b8541450932728292c2c06f (cited), flemish-dabm-amendment-decree-2026-07-10/p-1617ea96699932cd15cd39db (context), flemish-industrial-emissions-decree-2026-10-01/p-95dd417bfc112566aac2abbb (context), flemish-industrial-emissions-decree-2026-10-01/p-0b38ace441c1329b577b77a9 (cited), flemish-industrial-emissions-decree-2026-10-01/p-4570b75ce20a367b3bf6f4f7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-83095565-0069-4baf-8f81-9b74e200b3d9","kind":"exception","title":"DABM art. 3.2.1 §§ 4-5 (version from 3 November 2026): where it does not harm proper, good-quality performance of the task, one joint environmental coordinator may be appointed for two or more classified installations or activities, and where several classified installations or activities form one environmental-technical unit the permitting authority may make the appointment of a joint coordinator compulsory","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-dabm-decree-1995","passageId":"p-499ac9397219a75b8466f424","versionStart":"2026-11-03","quote":"ART. 3.2.1. (vanaf 2026-11-03)"},{"id":"e2","sourceId":"flemish-dabm-decree-1995","passageId":"p-7f75a1dcf9d75403cb114c4e","versionStart":"2026-11-03","quote":"De milieucoördinator kan een werknemer zijn van de exploitant of een externe persoon.\nAls dat geen afbreuk doet aan een goede en kwaliteitsvolle taakvervulling, kan voor twee of meer ingedeelde inrichtingen of activiteiten een gezamenlijke milieucoördinator worden aangesteld."},{"id":"e3","sourceId":"flemish-dabm-decree-1995","passageId":"p-41c7498fd8f9f15c46b534e6","versionStart":"2026-11-03","quote":"Als verschillende ingedeelde inrichtingen of activiteiten een milieutechnische eenheid vormen, kan de vergunningverlenende overheid de aanstelling van een gezamenlijke milieucoördinator verplicht stellen."},{"id":"e4","sourceId":"flemish-dabm-amendment-decree-2026-07-10","passageId":"p-b56c7a9d9ec2c19527654f9a","quote":"Art. 5. Artikel 3.2.1 van hetzelfde decreet, ingevoegd bij het decreet van 19 april 1995 en gewijzigd bij de decreten van 27 maart 2009, 23 december 2010, 25 april 2014 en 26 april 2019, wordt vervangen door wat volgt:"},{"id":"e5","sourceId":"flemish-dabm-amendment-decree-2026-07-10","passageId":"p-4b8541450932728292c2c06f","quote":"Art. 23. Dit decreet treedt in werking op een datum die de Vlaamse Regering vaststelt en uiterlijk op 1 januari 2027."},{"id":"e6","sourceId":"flemish-industrial-emissions-decree-2026-10-01","passageId":"p-0b38ace441c1329b577b77a9","quote":"1° het decreet van 10 juli 2026 tot wijziging van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid"},{"id":"e7","sourceId":"flemish-industrial-emissions-decree-2026-10-01","passageId":"p-0b38ace441c1329b577b77a9","quote":"De volgende regelgevende teksten treden in werking op 3 november 2026:"}],"actor":{"text":"The operator of two or more classified installations or activities that must have an environmental coordinator, and the permitting authority (vergunningverlenende overheid), which may impose a joint coordinator where the installations form one environmental-technical unit.","evidenceIds":["e2","e3"]},"action":{"text":"The operator may appoint one joint environmental coordinator for two or more classified installations or activities where this does not harm proper, good-quality performance of the task; the permitting authority may require a joint coordinator for installations or activities that form one environmental-technical unit.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Joint appointment by the operator: only if it does not harm proper, good-quality performance of the coordinator's task.","evidenceIds":["e2"]},{"text":"Compulsory joint appointment: only where the installations or activities form one environmental-technical unit, and only if the permitting authority imposes it.","evidenceIds":["e3"]}],"timing":[{"text":"Art. 3.2.1 was replaced by art. 5 of the decree of 10 July 2026 amending the DABM, which enters into force on a date set by the Flemish Government and at the latest on 1 January 2027 (art. 23); art. 76, 1° of the government decree of 1 October 2026 on industrial emissions sets that date at 3 November 2026; the archived DABM shows this version from 3 November 2026.","evidenceIds":["e1","e4","e5","e6","e7"]}],"quantities":[{"text":"Two or more classified installations or activities.","evidenceIds":["e2"]}],"limitations":["Source: DABM (decree of 5 April 1995, flemish-dabm-decree-1995), art. 3.2.1 passages p-499ac9397219a75b8466f424, p-7f75a1dcf9d75403cb114c4e (§ 4) and p-41c7498fd8f9f15c46b534e6 (§ 5), version from 3 November 2026 with no end date; amendment chain from the decree of 10 July 2026 (flemish-dabm-amendment-decree-2026-07-10, arts. 5 and 23) and art. 76 of the government decree of 1 October 2026 (flemish-industrial-emissions-decree-2026-10-01). The authentic Official Gazette text was not compared beyond the archived copies.","Which installations need a coordinator at all is stated in lk-5dbc1ec9-6f6b-497f-b7ea-8115bc1e526b (DABM art. 3.2.1 §§ 1-3 and § 4, first sentence) and lk-3a982ea7-113f-4006-8d6f-d93051bd2e7a (column 5 letters A, B, N of VLAREM II art. 4.1.9.2.1). Until 1 January 2027 a coordinator who is not the operator's employee and is appointed for two or more installations that do not form one technical unit must be recognised under VLAREL (lk-35be9e40-1970-4c6e-a3ec-f18ab11a9fde). Which level a joint coordinator needs where the installations carry different letters is not stated in the texts read here; VLAREM II art. 4.1.9.2.2 § 8 (an A-installation added later) was not restated.","What 'environmental-technical unit' (milieutechnische eenheid) means was not traced to a definition in the archived texts read for this record. Negative scenario: a single classified installation, or several installations where the authority has imposed nothing and a joint appointment would harm proper performance, gives no basis for a joint coordinator under this article; an unknown permit condition is not a negative result.","For Flie: an administrator could record that one coordinator covers several depots or sites, with the permit reference as a document; Flie must not judge whether installations form a technical unit or whether a joint appointment is adequate.","LR5 improvement 2026-12-11 (Opus, run-lr5-opus-w1-dfc7-imp): narrowed successor of the compound record lk-22157659-3804-42da-99cf-3524c002f127, which two blind Opus initial reviews (run-lr5-opus-w1-dfc7-a and -b) found bundled at least five independently amendable rules; this record carries forward only the DABM art. 3.2.1 §§ 4-5 joint-coordinator rule, which no other record states. The original keeps its text and history.","LR5 improvement 2026-12-16: the DEPENDS_ON edge and the cross-reference for the appointment duty now target lk-5dbc1ec9-6f6b-497f-b7ea-8115bc1e526b (DABM art. 3.2.1 §§ 1-3), because the former target lk-6fc575bc-4dd4-40a6-a0f5-3886b473d1be was split into lk-5dbc1ec9-6f6b-497f-b7ea-8115bc1e526b (art. 3.2.1), lk-237e0aea-dd0a-4a86-af47-f9514ba536e4 (art. 3.2.4) and lk-2416242c-e4aa-4986-bc77-60236e74cf18 (art. 3.2.5); only the art. 3.2.1 successor holds the duty this rule presupposes.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-industrial-emissions-decree-2026-10-01 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SUPERSEDES","target":"lk-22157659-3804-42da-99cf-3524c002f127","evidenceIds":["e2","e3"],"note":"Narrowed successor carrying forward the joint-coordinator rule of the compound original, from the same archived DABM text."},{"type":"DEPENDS_ON","target":"lk-5dbc1ec9-6f6b-497f-b7ea-8115bc1e526b","evidenceIds":["e1","e2"],"note":"The joint appointment presupposes the duty to appoint an environmental coordinator of DABM art. 3.2.1 §§ 1-3 in the same article, recorded in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e7"],"note":"Art. 3.2.1 of the DABM decree of 5 April 1995 is archived in the version from 3 November 2026; art. 76 of the Flemish government decree on industrial emissions sets that date. An earlier wording applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1c0b2a14-f17b-46d5-8303-fb047a976144

- inputSha256: `87435d3255cf895e64d97aca185ebd4d087d09a197d6e54d3d6e416a7c458d15`
- dependencyDigests: `{}`
- passages: flemish-energy-ministerial-decision/p-b456d5c676ff61eda832eaa2 (context), flemish-energy-ministerial-decision/p-6360c7f32d5c28681fcadee9 (cited), flemish-energy-ministerial-decision/p-de27433c1db64ca22208715d (context), flemish-energy-decree-2010/p-5deac2a72663e3285c32b6ec (context), flemish-energy-decree-2010/p-51982e1c55cac822aa1c2207 (cited), flemish-energy-decree-2010/p-81420ea41c11bbcbad85f728 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1c0b2a14-f17b-46d5-8303-fb047a976144","kind":"reference","title":"Flemish ministerial decree of 28 December 2018, art. 49 (version from 1 January 2024): the minister authorises the temporary association RESCert as certification body to manage and issue the certificate of competence and the aspirant certificate for the installer categories of art. 8.5.1, § 1 of the Energy Order of 19 November 2010, and, by derogation, the VEKA for category 8° (interior wall insulation)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-energy-ministerial-decision","passageId":"p-6360c7f32d5c28681fcadee9","quote":"Artikel 49. ( 01/01/2024 - ... )"},{"id":"e2","sourceId":"flemish-energy-ministerial-decision","passageId":"p-6360c7f32d5c28681fcadee9","quote":"De tijdelijke vereniging RESCert wordt gemachtigd om als certificeringsorgaan het certificaat van bekwaamheid en het certificaat van bekwaamheid als aspirant te beheren en uit te reiken."},{"id":"e3","sourceId":"flemish-energy-ministerial-decision","passageId":"p-6360c7f32d5c28681fcadee9","quote":"In afwijking van het eerste lid wordt het VEKA gemachtigd om voor de categorie vermeld in artikel 8.5.1, § 1, 8° van het Energiebesluit van 19 november 2010, als certificeringsorgaan het certificaat van bekwaamheid en het certificaat van bekwaamheid als aspirant te beheren en uit te reiken."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-51982e1c55cac822aa1c2207","versionId":"1536406","versionStart":"2026-01-08","quote":"Het certificaat van bekwaamheid, vermeld in paragraaf 1, mogen alleen worden uitgereikt door een organisatie die daartoe door de minister is gemachtigd."}],"actor":{"text":"The Flemish minister, who authorises the certification bodies (art. 8.5.1, § 2 of the Energy Order); RESCert and, for category 8°, the VEKA as the authorised bodies.","evidenceIds":["e2","e3","e4"]},"action":{"text":"RESCert is authorised to manage and issue the certificate of competence and the aspirant certificate; by derogation the VEKA is authorised to do so for category 8° (interior wall insulation).","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Under art. 8.5.1, § 2 of the Energy Order (version from 8 January 2026), the certificate of competence may be issued only by an organisation authorised by the minister.","evidenceIds":["e4"]}],"limitations":["Source: Flemish ministerial decree of 28 December 2018 on energy performance, certificates, contractor and installer certification and renovation, Codex Vlaanderen consolidation (archived HTML, SHA-256 c6b1c52a…; linked annex files not acquired). The article version date shown in the Codex header is quoted; whether a later version exists after the archive date was not verified.","Art. 8.5.1, § 2, second paragraph of the Energy Order also treats certificates issued under Directive (EU) 2018/2001 by a body authorised by another region or member state as equivalent; that rule is not restated here.","Flie can record which body issued a worker's certificate as company data only; it cannot verify a certificate with RESCert or the VEKA.","Research proposition only, not validated, not legal advice and not an executable rule; it does not establish that a company or worker is covered or holds a valid certificate. Empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist.","LR5 improvement 2026-12-11: created as an atomic successor of lk-884cd71a-91c8-4413-bd5b-62d845624f71, split after two blind Opus initial reviews (run-lr5-opus-w1-54f7-a and -b) found that record bundled art. 49 and the separate rules of art. 50."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-08","evidenceIds":["e4"],"note":"Latest start among the parts this record states: Art. 8.5.1 of the Energy Order of 19 November 2010 in the version of 8 January 2026. Art. 49 of the Ministerial Decree of 28 December 2018 applies from 1 January 2024. It rests on the publisher's version start; the amending decree was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-884cd71a-91c8-4413-bd5b-62d845624f71","evidenceIds":["e1"],"note":"Atomic successor: the designation of the certification bodies in art. 49, which the original bundled with the candidate rules of art. 50."}]}
```

## lk-4f776419-81c0-4918-bfe4-8fea15da2a5e

- inputSha256: `1a6f7c59bbae0c9c5d9078e3df0cf014cad59aee36eb8150a309f6fe93661f74`
- dependencyDigests: `{}`
- passages: flemish-energy-ministerial-decision/p-0c0ad90f9c6bf221344a0bca (context), flemish-energy-ministerial-decision/p-8f989bb8f4641c0d2aa75c63 (cited), flemish-energy-ministerial-decision/p-b5a28813f070a88dd137bfbe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4f776419-81c0-4918-bfe4-8fea15da2a5e","kind":"obligation","title":"Flemish ministerial decree of 28 December 2018, art. 50/1 (version from 1 January 2024): the mandatory content of the refresher training of art. 8.5.1, § 7 of the Energy Order for installer categories 1° to 7° is published on the VEKA website and comprises at least 3 hours on changes in regulation and technology since 1 January 2014, good practice and site safety for the technology; for category 8° (interior wall insulation) at least 1 hour on changes since 1 January 2017 and good practice; a closed-book exam follows on which the participant must score at least 60% (for 8°, per module)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-energy-ministerial-decision","passageId":"p-8f989bb8f4641c0d2aa75c63","quote":"Artikel 50/1. ( 01/01/2024 - ... )"},{"id":"e2","sourceId":"flemish-energy-ministerial-decision","passageId":"p-8f989bb8f4641c0d2aa75c63","quote":"De verplichte inhoud voor de bijscholing zoals vermeld in artikel 8.5.1, § 7 van het Energiebesluit van 19 november 2010, voor de categorieën vermeld in artikel 8.5.1, § 1, 1° tot en met 7° van het Energiebesluit van 19 november 2010, wordt ter beschikking gesteld op de website van het Vlaams Energie en Klimaatagentschap."},{"id":"e3","sourceId":"flemish-energy-ministerial-decision","passageId":"p-8f989bb8f4641c0d2aa75c63","quote":"De verplichte inhoud zoals vermeld in lid 1, bestaat voor iedere categorie uit minstens 3 uur bijscholing over de volgende onderdelen:\n1° evolutie in de regelgeving in de betreffende categorie sinds 1 januari 2014;\n2° evolutie in de technologie in de betreffende categorie sinds 1 januari 2014;\n3° opfrissing goede praktijken in de technologie in de betreffende categorie;\n4° veiligheid op de werf voor de technologie in de betreffende categorie."},{"id":"e4","sourceId":"flemish-energy-ministerial-decision","passageId":"p-8f989bb8f4641c0d2aa75c63","quote":"De verplichte inhoud, zoals vermeld in het derde lid, bestaat uit minstens 1 uur bijscholing over de volgende onderdelen:\n1° evolutie in de regelgeving sinds 1 januari 2017;\n2° evolutie in de technologie sinds 1 januari 2017;\n3° opfrissing goede praktijken in de technologie."},{"id":"e5","sourceId":"flemish-energy-ministerial-decision","passageId":"p-8f989bb8f4641c0d2aa75c63","quote":"Over de verplichte inhoud, voor de categorieën vermeld in artikel 8.5.1, §1, 1° tot en met 7° van het Energiebesluit van 19 november 2010, wordt een gesloten boek examen afgelegd waarop de deelnemer minstens een score van 60% moet behalen. Bij dit examen is geen jury vereist."},{"id":"e6","sourceId":"flemish-energy-ministerial-decision","passageId":"p-8f989bb8f4641c0d2aa75c63","quote":"Over de verplichte inhoud, voor de categorieën vermeld in artikel 8.5.1, §1, 8° van het Energiebesluit van 19 november 2010, wordt een gesloten boek examen afgelegd waarop de deelnemer minstens een score van 60% moet behalen per module."}],"actor":{"text":"A certified installer following the refresher training (bijscholing) of art. 8.5.1, § 7 of the Energy Order.","evidenceIds":["e2"]},"action":{"text":"Follows the mandatory refresher content for the category and passes a closed-book exam with at least 60%.","evidenceIds":["e2","e3","e5"]},"conditions":[{"text":"Categories 1° to 7°: at least 3 hours on regulation and technology changes since 1 January 2014, good practice and site safety; no jury needed for the exam.","evidenceIds":["e3","e5"]},{"text":"Category 8°: at least 1 hour on regulation and technology changes since 1 January 2017 and good practice; at least 60% per module.","evidenceIds":["e4","e6"]}],"timing":[{"text":"Article version from 1 January 2024.","evidenceIds":["e1"]}],"quantities":[{"text":"Minimum 3 hours (1° to 7°) or 1 hour (8°); pass mark 60%.","evidenceIds":["e3","e4","e5","e6"]}],"limitations":["The certificate of competence is voluntary (Energiebesluit art. 8.5.1, § 1: \"op vrijwillige basis\"); the refresher and its exam are the conditions for extending it by seven years (art. 8.5.1, § 7), not a duty on every installer.","Package rq-5b6733f0ca5da640500377b16f408b09 (passage p-8f989bb8…). Source: Flemish ministerial decree of 28 December 2018 on energy performance, certificates, contractor and installer certification and renovation, Codex Vlaanderen consolidation (archived HTML, SHA-256 c6b1c52a…; linked annex files not acquired). The article version date shown in the Codex header is quoted; whether a later version exists after the archive date was not verified.","When the refresher training is due (art. 8.5.1, § 7 of the Energy Order, for example before the certificate's validity ends) and what happens if it is missed were not read; the categories 1° to 7° are defined there.","Flie could record the date of the last refresher and the exam result as the installer's own training record and remind the office; it must not present the certificate as valid on its own authority.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e1"],"note":"Start that the Flemish Codex shows for Art. 50/1 of the Ministerial Decree of 28 December 2018."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a564c093-0230-4da9-9a30-0441a5b38d3b

- inputSha256: `a47ddfcc992c9a9bc064b877c4abd4a8c82b98ced2e5897748bc98ebeff5d11c`
- dependencyDigests: `{}`
- passages: flemish-energy-ministerial-decision/p-de27433c1db64ca22208715d (context), flemish-energy-ministerial-decision/p-26fb8f571955b6a483e69d28 (cited), flemish-energy-ministerial-decision/p-0c0ad90f9c6bf221344a0bca (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a564c093-0230-4da9-9a30-0441a5b38d3b","kind":"obligation","title":"Flemish ministerial decree of 28 December 2018, art. 50, first and second paragraphs (version from 1 January 2019): to obtain a training-institution certificate (getuigschrift) for an installer category of art. 8.5.1, § 1 of the Energy Order, a candidate must have followed all modules of the training for that category; by derogation, for category 8° (interior wall insulation) at least the module on legal framework, subsidies and essential placement aspects (at least 1 teaching hour), and all modules in at least 7 teaching hours where the candidate must follow the training again before retaking the exam","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-energy-ministerial-decision","passageId":"p-26fb8f571955b6a483e69d28","quote":"Artikel 50. ( 01/01/2019 - ... )"},{"id":"e2","sourceId":"flemish-energy-ministerial-decision","passageId":"p-26fb8f571955b6a483e69d28","quote":"Om een getuigschrift van een opleidingsinstelling voor een bepaalde categorie, vermeld in artikel 8.5.1, § 1 van het Energiebesluit van 19 november 2010, te krijgen, moet de kandidaat alle modules van de voor die categorie van toepassing zijnde opleiding hebben gevolgd."},{"id":"e3","sourceId":"flemish-energy-ministerial-decision","passageId":"p-26fb8f571955b6a483e69d28","quote":"In afwijking van het eerste lid moet een kandidaat om een getuigschrift van een opleidingsinstelling voor de categorie, vermeld in artikel 8.5.1, § 1, 8° van het Energiebesluit van 19 november 2010, te krijgen, minstens volgende modules van de opleiding hebben gevolgd:"},{"id":"e4","sourceId":"flemish-energy-ministerial-decision","passageId":"p-26fb8f571955b6a483e69d28","quote":"1° module over wettelijk kader, subsidieregeling en essentiële aspecten bij de plaatsing van binnenmuurisolatie, in minimaal 1 lesuur;"},{"id":"e5","sourceId":"flemish-energy-ministerial-decision","passageId":"p-26fb8f571955b6a483e69d28","quote":"2° alle modules, indien een deelnemer de opleiding moet volgen alvorens opnieuw te kunnen deelnemen aan het examen, zoals vermeld in artikel 8.5.1, § 5, vijfde lid van het Energiebesluit van 19 november 2010, in minimaal 7 lesuren."}],"actor":{"text":"A candidate for a training-institution certificate for an installer category.","evidenceIds":["e2"]},"action":{"text":"Follow all modules of the training for the category before obtaining the training-institution certificate; for category 8° the reduced module rule of the second paragraph applies instead.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Category 8°: at least the module on legal framework, subsidy scheme and essential aspects of placing interior wall insulation, in at least 1 teaching hour.","evidenceIds":["e3","e4"]},{"text":"Category 8°: a participant who must follow the training before being allowed to retake the exam (art. 8.5.1, § 5, fifth paragraph of the Energy Order) must follow all modules, in at least 7 teaching hours.","evidenceIds":["e3","e5"]}],"exceptions":[{"text":"The second paragraph derogates from the all-modules rule for category 8° (interior wall insulation).","evidenceIds":["e3"]}],"quantities":[{"text":"Category 8°: module minimum 1 teaching hour; all modules minimum 7 teaching hours for a participant retaking the training.","evidenceIds":["e4","e5"]}],"limitations":["Source: Flemish ministerial decree of 28 December 2018 on energy performance, certificates, contractor and installer certification and renovation, Codex Vlaanderen consolidation (archived HTML, SHA-256 c6b1c52a…; linked annex files not acquired). The article version date shown in the Codex header is quoted; whether a later version exists after the archive date was not verified.","The exam-attendance rule (more than 60 % presence at the compulsory modules) and the retake rule are in art. 8.5.1, § 5 of the Energy Order and are not restated here.","Research proposition only, not validated, not legal advice and not an executable rule; it does not establish that a company or worker is covered or holds a valid certificate. Empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist.","LR5 improvement 2026-12-11: created as an atomic successor of lk-884cd71a-91c8-4413-bd5b-62d845624f71, split after two blind Opus initial reviews (run-lr5-opus-w1-54f7-a and -b) found that record bundled art. 49 and the separate rules of art. 50."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e1"],"note":"Start that the Flemish Codex shows for the present version of Art. 50 of the Ministerial Decree of 28 December 2018. An earlier version may have applied."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-884cd71a-91c8-4413-bd5b-62d845624f71","evidenceIds":["e1"],"note":"Atomic successor: the module requirements of art. 50, first and second paragraphs, which the original bundled with art. 49 and the category prerequisites."}]}
```

## lk-ee8072ce-6b8a-4170-81c9-3ca62fdfb31e

- inputSha256: `4a44db59db07d64c83a7d8f35b1c88b78ead67ee988b6649bc631e163f768451`
- dependencyDigests: `{}`
- passages: flemish-energy-ministerial-decision/p-de27433c1db64ca22208715d (context), flemish-energy-ministerial-decision/p-26fb8f571955b6a483e69d28 (cited), flemish-energy-ministerial-decision/p-0c0ad90f9c6bf221344a0bca (context), flemish-energy-decree-2010/p-51982e1c55cac822aa1c2207 (context), flemish-energy-decree-2010/p-81420ea41c11bbcbad85f728 (cited), flemish-energy-decree-2010/p-85daf17d88995287cf939e5b (cited), flemish-energy-decree-2010/p-53cc2d1c60b9a94265eddfb6 (context), flemish-energy-decree-2010/p-5deac2a72663e3285c32b6ec (cited), flemish-energy-decree-2010/p-7524295787e767f633acd72f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ee8072ce-6b8a-4170-81c9-3ca62fdfb31e","kind":"obligation","title":"Flemish ministerial decree of 28 December 2018, art. 50, third to fifth paragraphs (version from 1 January 2019): for the certificate of competence (the article still also names the aspirant certificate, which the archived current Energy Order art. 8.5.1 no longer provides for), a candidate for category 3° (combined solar thermal) must already hold the exam certificate for category 2°; category 6° (heat pumps) is open to the basic professions of electrotechnical activities, central heating/air-conditioning/gas/sanitary installation and refrigeration installer; and the relevant professional experience required by art. 8.5.1, § 3, 3° of the Energy Order is defined per category (1°, 2°, 3°, 5°, 6°, 7° and 8°; no entry for categories 1°/1 and 4°)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-energy-ministerial-decision","passageId":"p-26fb8f571955b6a483e69d28","quote":"Artikel 50. ( 01/01/2019 - ... )"},{"id":"e2","sourceId":"flemish-energy-ministerial-decision","passageId":"p-26fb8f571955b6a483e69d28","quote":"Om het certificaat van bekwaamheid of het certificaat van bekwaamheid als aspirant te verkrijgen voor de categorie, vermeld in artikel 8.5.1, § 1, 3° van het Energiebesluit van 19 november 2010, moet de kandidaat reeds een getuigschrift hebben behaald voor het slagen voor het examen voor de categorie, vermeld in artikel 8.5.1, § 1, 2° van het Energiebesluit van 19 november 2010."},{"id":"e3","sourceId":"flemish-energy-ministerial-decision","passageId":"p-26fb8f571955b6a483e69d28","quote":"Om het certificaat van bekwaamheid of het certificaat van bekwaamheid als aspirant voor de categorie, vermeld in artikel 8.5.1, § 1, 6° van het Energiebesluit van 19 november 2010, te verkrijgen, komen de volgende basisberoepen in aanmerking:\n1° Elektrotechnische activiteiten;\n2° Installatieactiviteiten voor centrale verwarming, klimaatregeling, gas en sanitair;\n3° Installateur-frigorist."},{"id":"e4","sourceId":"flemish-energy-ministerial-decision","passageId":"p-26fb8f571955b6a483e69d28","quote":"De beroepservaring, vermeld in artikel 8.5.1, § 3, 3° van het Energiebesluit van 19 november 2010, betreft volgende ervaring:"},{"id":"e5","sourceId":"flemish-energy-ministerial-decision","passageId":"p-26fb8f571955b6a483e69d28","quote":"1° voor de categorie vermeld in artikel 8.5.1, § 1, 1° : elektrotechnische activiteiten of dakdekkers- en waterdichtingsactiviteiten;"},{"id":"e6","sourceId":"flemish-energy-ministerial-decision","passageId":"p-26fb8f571955b6a483e69d28","quote":"2° voor de categorie vermeld in artikel 8.5.1, § 1, 2° : installatieactiviteiten voor centrale verwarming, klimaatregeling, gas en sanitair of dakdekkers- en waterdichtingsactiviteiten;"},{"id":"e7","sourceId":"flemish-energy-ministerial-decision","passageId":"p-26fb8f571955b6a483e69d28","quote":"3° voor de categorie vermeld in artikel 8.5.1, § 1, 3° : installatieactiviteiten voor centrale verwarming, klimaatregeling, gas en sanitair;"},{"id":"e8","sourceId":"flemish-energy-ministerial-decision","passageId":"p-26fb8f571955b6a483e69d28","quote":"4° voor de categorie vermeld in artikel 8.5.1, § 1, 5° : installatieactiviteiten voor centrale verwarming, klimaatregeling, gas en sanitair;"},{"id":"e9","sourceId":"flemish-energy-ministerial-decision","passageId":"p-26fb8f571955b6a483e69d28","quote":"5° voor de categorie vermeld in artikel 8.5.1, § 1, 6° : elektrotechnische activiteiten of installatieactiviteiten voor centrale verwarming, klimaatregeling, gas en sanitair of installateur-frigorist;"},{"id":"e10","sourceId":"flemish-energy-ministerial-decision","passageId":"p-26fb8f571955b6a483e69d28","quote":"6° voor de categorie vermeld in artikel 8.5.1, § 1, 7° : boorder of geologie;"},{"id":"e11","sourceId":"flemish-energy-ministerial-decision","passageId":"p-26fb8f571955b6a483e69d28","quote":"7° voor de categorie vermeld in artikel 8.5.1, § 1, 8° : binnenmuurisolatiewerkzaamheden."},{"id":"e12","sourceId":"flemish-energy-decree-2010","passageId":"p-81420ea41c11bbcbad85f728","versionId":"1536406","versionStart":"2026-01-08","quote":"De minister kan nadere regels bepalen betreffende de inhoud van de beroepservaring, vermeld in het eerste lid, 3°."},{"id":"e13","sourceId":"flemish-energy-decree-2010","passageId":"p-81420ea41c11bbcbad85f728","versionId":"1536406","versionStart":"2026-01-08","quote":"Het certificaat van bekwaamheid kan alleen op individuele basis worden toegekend aan een natuurlijke persoon."},{"id":"e14","sourceId":"flemish-energy-decree-2010","passageId":"p-5deac2a72663e3285c32b6ec","versionId":"1536406","versionStart":"2026-01-08","quote":"de installatie van een biomassakachel voor gedecentraliseerde verwarming;"},{"id":"e15","sourceId":"flemish-energy-decree-2010","passageId":"p-5deac2a72663e3285c32b6ec","versionId":"1536406","versionStart":"2026-01-08","quote":"met inbegrip van de opslag van energie, waaronder de opslag in thuisbatterijen, en oplaadpunten die vraagsturing mogelijk maken;"},{"id":"e16","sourceId":"flemish-energy-decree-2010","passageId":"p-81420ea41c11bbcbad85f728","versionId":"1536406","versionStart":"2026-01-08","quote":"3° voor de categorie waarvoor de aanvraag tot het verkrijgen van het certificaat van bekwaamheid wordt gedaan, beschikken over minstens één maand relevante beroepservaring;"},{"id":"e17","sourceId":"flemish-energy-decree-2010","passageId":"p-85daf17d88995287cf939e5b","versionId":"1536406","versionStart":"2026-01-08","quote":"§ 4. ..."}],"actor":{"text":"A natural person applying for the certificate of competence for an installer category. Art. 50 still names the 'certificaat van bekwaamheid als aspirant' as well, but the archived current Energy Order art. 8.5.1 (version from 8 January 2026) only provides for the certificate of competence and shows § 4 as repealed ('§ 4. ...'); the aspirant certificate is treated as an obsolete category, not a live application route.","evidenceIds":["e2","e3","e13","e17"]},"action":{"text":"Meet the category-specific prerequisite (category 3°: prior exam certificate for category 2°), basic-profession condition (category 6°) and the kind of professional experience listed for the category.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Category 3°: the candidate must already hold a certificate (getuigschrift) of passing the exam for category 2°.","evidenceIds":["e2"]},{"text":"Category 6°: eligible basic professions are electrotechnical activities; installation of central heating, air-conditioning, gas and sanitary; refrigeration installer (installateur-frigorist).","evidenceIds":["e3"]},{"text":"Professional experience per category: 1° electrotechnical or roofing and waterproofing; 2° central heating/air-conditioning/gas/sanitary installation or roofing and waterproofing; 3° and 5° central heating/air-conditioning/gas/sanitary installation; 6° electrotechnical, central heating/air-conditioning/gas/sanitary installation or refrigeration installer; 7° driller or geology; 8° interior wall insulation work. The Energy Order requires at least one month of relevant experience for the category (art. 8.5.1, § 3, 3°) and lets the minister set its content.","evidenceIds":["e4","e5","e6","e7","e8","e9","e10","e11","e12","e16"]},{"text":"Art. 50 has no experience entry for category 1°/1 (photovoltaic systems with energy storage and demand-responsive charge points) or category 4° (biomass stove for decentralised heating), both listed in art. 8.5.1, § 1 of the Energy Order; what experience counts for them is unknown, not 'none required'.","evidenceIds":["e4","e14","e15"]}],"limitations":["Source: Flemish ministerial decree of 28 December 2018 on energy performance, certificates, contractor and installer certification and renovation, Codex Vlaanderen consolidation (archived HTML, SHA-256 c6b1c52a…; linked annex files not acquired). The article version date shown in the Codex header is quoted; whether a later version exists after the archive date was not verified.","Energy Order of 19 November 2010 (source flemish-energy-decree-2010, Codex consolidation, art. 8.5.1 version from 8 January 2026) read for §§ 1 to 3: § 1 lists categories 1°, 1°/1 (photovoltaic systems with energy storage and demand-responsive charge points), 2° to 8°; § 3 requires a natural person, the training, an exam certificate not older than twelve months, at least one month of relevant professional experience and the minister's basic-profession conditions. Art. 50 (version from 2019) names no experience for category 1°/1 (added to § 1 later) or 4° (biomass stove). What experience counts for those categories is unknown: the archived text does not say, and this must not be read as 'no experience required'.","Flie could store a worker's certificate category and basic profession as company data and warn, for display only, when a premium-related job is planned without a recorded holder; it cannot verify the certificate.","Research proposition only, not validated, not legal advice and not an executable rule; it does not establish that a company or worker is covered or holds a valid certificate. Empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist.","LR5 improvement 2026-12-11: created as an atomic successor of lk-884cd71a-91c8-4413-bd5b-62d845624f71, split after two blind Opus initial reviews (run-lr5-opus-w1-54f7-a and -b) found that record bundled art. 49 and the separate rules of art. 50.","LR5 improvement 2026-12-15: following the GPT-6.2 final review of 13 December (CURRENCY), the title and actor no longer treat an applicant for an aspirant certificate as a live category. The archived current Energy Order art. 8.5.1 (version 1536406 from 8 January 2026) speaks only of the certificate of competence and shows § 4 as '...' (repealed), and no passage of the archived Energy Order mentions an aspirant certificate; the ministerial wording of art. 50 is quoted unchanged as historical provenance. The reviewer names the Flemish Government decree of 30 November 2018 (NUMAC 2018015561, arts. 39 and 72, from 1 January 2019) and a transitional conversion of existing aspirants as the repealing instrument; that decree is not archived here, so the exact repeal date and the transitional rule remain unknown and are not stated as fact. Categories 1°/1 and 4° stay unknown."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-08","evidenceIds":["e12"],"note":"Latest start among the parts this record states: Art. 8.5.1 of the Energy Order of 19 November 2010 in the version of 8 January 2026. Art. 50 of the Ministerial Decree of 28 December 2018 applies from 1 January 2019. It rests on the publisher's version start; the amending decree was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-884cd71a-91c8-4413-bd5b-62d845624f71","evidenceIds":["e1"],"note":"Atomic successor: the category prerequisites, basic professions and professional experience of art. 50, third to fifth paragraphs, which the original bundled with art. 49 and the module rule."}]}
```

## lk-b841c6e5-9df9-4338-9b62-546eee4fa1ad

- inputSha256: `3a7361ffd0fdd1b72ecd22e1fa21d4bf8d00053fca33a9f50f9e2f31cd1b9146`
- dependencyDigests: `{}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-2fa7ce98a7e12b02d507e30e (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-6613a4be49ceb79993dc5fac (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-d28623f96ffa02d76d29b474 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-6648b13f702164d72174f466 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-c5b80920468211aba5e8cc14 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-59659a2e4b5cd14d5a6e1bd4 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7a3b7d9c4ceabaf187d71e15 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-4c9897f575ba170c8670cff4 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-9821ac0879adc3b2676e99bd (context), flemish-vlarel-2010/p-e00d196c29741582874d3a6e (context), flemish-vlarel-2010/p-83cc2f4d52fb3f634ae36861 (cited), flemish-vlarel-2010/p-d952434149ff1c8eae488079 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b841c6e5-9df9-4338-9b62-546eee4fa1ad","kind":"reference","title":"Enforcement decree of 23 May 2025, art. 16: failure to meet the listed VLAREL obligations, such as signing documents and the recognition statement of a laboratory, is an infringement","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-6613a4be49ceb79993dc5fac","versionStart":"2026-11-03","quote":"Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu (VLAREL), wordt beschouwd als een inbreuk:"},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-6613a4be49ceb79993dc5fac","versionStart":"2026-11-03","quote":"34, §4, tweede zin | Die attesten, vaststellingen, verslagen en andere documenten worden ondertekend door de erkende persoon."},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-c5b80920468211aba5e8cc14","versionStart":"2026-11-03","quote":"49, eerste zin | Op de verslagen en andere documenten die afgeleverd worden door een erkend laboratorium, wordt een erkenningslogo aangebracht en wordt duidelijk vermeld voor welke uitgevoerde monsternemingen, metingen, beproevingen en analyses het laboratorium erkend is en voor welke niet."},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-4c9897f575ba170c8670cff4","versionStart":"2026-04-01","quote":"2° het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-83cc2f4d52fb3f634ae36861","versionStart":"2011-01-01","quote":"Aan hetzelfde besluit wordt een bijlage XXII toegevoegd, die als bijlage 11 bij dit besluit is gevoegd."},{"id":"e6","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-6613a4be49ceb79993dc5fac","versionStart":"2026-11-03","quote":"ART 16. (vanaf 2026-11-03)"}],"actor":{"text":"A recognised person or recognised laboratory on which VLAREL places one of the listed obligations.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Commits an infringement by not meeting a VLAREL obligation listed in art. 16 of the enforcement decree of 23 May 2025.","evidenceIds":["e1"]},"conditions":[{"text":"Listed is that the recognised person signs the certificates, findings, reports and other documents (VLAREL art. 34, § 4, second sentence).","evidenceIds":["e2"]},{"text":"Listed is that reports and other documents of a recognised laboratory carry a recognition logo and state clearly for which samplings, measurements, tests and analyses it is recognised and for which not (VLAREL art. 49, first sentence).","evidenceIds":["e3"]}],"timing":[{"text":"The decree of 12 December 2008, whose annex XXII held the earlier list, is repealed by art. 20, 2°, in the version from 1 April 2026.","evidenceIds":["e4","e5"]},{"text":"The version of art. 16 quoted here is dated from 3 November 2026.","evidenceIds":["e6"]}],"limitations":["The two obligations are examples. Art. 16 lists many others, which are not restated here.","The earlier list in annex XXII, added from 1 January 2011, did not mention the recognition logo. Its text is kept in the split record.","Sanctions and the procedure are not covered.","The obligation rests on the recognised person or laboratory, not on a company that hires it.","Read in the archived text of Codex Vlaanderen. The Official Gazette text and later amendments were not read.","Split on 23 December 2026 from lk-631d9121-aeec-4d2e-9507-653e896cea07; this record states only the current list of VLAREL obligations whose breach is an infringement.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-631d9121-aeec-4d2e-9507-653e896cea07","evidenceIds":["e1"],"note":"Atomic successor: the current list of VLAREL obligations whose breach is an infringement."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e6"],"note":"The archived text of article 16 of the Flemish Government Decree of 23 May 2025 on environmental enforcement is headed as applying from 3 November 2026. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882

- inputSha256: `1413ac474730a6c8bb4ca20eba0532a4bb41a4001e4696e682e182ad92146d9e`
- dependencyDigests: `{}`
- passages: flemish-foreign-workers-amendment-2024-04-26/p-cff6e523b84a916ed8bdb3dd (context), flemish-foreign-workers-amendment-2024-04-26/p-94695c74fea9c5629d42f6c6 (cited), flemish-foreign-workers-amendment-2024-04-26/p-e17a667ea6a931b334f1d51f (context), flemish-social-supervision-amendment-decree-2023-10-27/p-8095ef04504b79054e1ff000 (context), flemish-social-supervision-amendment-decree-2023-10-27/p-4850a00d0dfa9caa77eaaab2 (cited), flemish-social-supervision-amendment-decree-2023-10-27/p-386eb0535ffd1a70e846ea91 (context), flemish-social-supervision-amendment-decree-2023-10-27/p-7cced9f068becbbf3c6c634d (context), flemish-social-supervision-amendment-decree-2023-10-27/p-466ae65c68eba9c12bcd3c72 (cited), flemish-social-supervision-amendment-decree-2023-10-27/p-548b2ce54fac4d2c47aa8152 (context), flemish-foreign-workers-amendment-2024-04-26-gazette/p-79f0f7668a59f1d4c16af349 (context), flemish-foreign-workers-amendment-2024-04-26-gazette/p-dfcdc5f09b1e6b0f24f24440 (cited), flemish-foreign-workers-amendment-2024-04-26-gazette/p-f3650ac01364fd62518bbbc8 (context), flemish-foreign-workers-amendment-2024-04-26-gazette/p-4cb7e19a25de7e73d296a709 (context), flemish-foreign-workers-amendment-2024-04-26-gazette/p-9bd465e8d6ac9df0f73e5c74 (cited), flemish-foreign-workers-amendment-2024-04-26-gazette/p-f55da3ffd7c936379c4113ff (context), flemish-foreign-workers-amendment-2024-12-20/p-4772b98c8efc917e6930d370 (cited), flemish-foreign-workers-amendment-2024-12-20/p-84d487f67eab8f1fb546a962 (cited), flemish-foreign-workers-amendment-2024-12-20/p-2c7a94324071413467302c5e (cited), flemish-foreign-workers-amendment-2024-12-20/p-dd93c4d1190dfdc98c4752b3 (context), foreign-workers-act-1999/p-ac4635f9c9cf11d58d29efa7 (context), foreign-workers-act-1999/p-8c702c801b37e52b62548619 (cited), foreign-workers-act-1999/p-17de30dafa592b7fe1c5fd10 (cited), foreign-workers-act-1999/p-5a3b1dfa4c688a1d5462a504 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882","kind":"deadline","title":"Entry into force of the Flemish due-diligence duty: 1 January 2026 after the decree of 20 December 2024 postponed the 1 January 2025 of the decree of 26 April 2024","jurisdiction":"BE-VLG","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"flemish-foreign-workers-amendment-2024-04-26","passageId":"p-94695c74fea9c5629d42f6c6","versionId":"1504348","versionStart":"2026-01-01","quote":"De volgende regelgevende teksten treden in werking op 1 januari 2026:"},{"id":"e2","sourceId":"flemish-foreign-workers-amendment-2024-04-26","passageId":"p-94695c74fea9c5629d42f6c6","versionId":"1504348","versionStart":"2026-01-01","quote":"1° de artikelen 6 en 8, 2°, van het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers"},{"id":"e3","sourceId":"flemish-social-supervision-amendment-decree-2023-10-27","passageId":"p-4850a00d0dfa9caa77eaaab2","quote":"Art. 15. Artikel 6, 8, 2°, en artikel 14 treden in werking op een datum die de Vlaamse Regering vaststelt."},{"id":"e4","sourceId":"flemish-social-supervision-amendment-decree-2023-10-27","passageId":"p-466ae65c68eba9c12bcd3c72","quote":"Besluit Vlaamse Regering van 26-04-2024 gepubliceerd op 04-06-2024"},{"id":"e6","sourceId":"flemish-foreign-workers-amendment-2024-04-26-gazette","passageId":"p-dfcdc5f09b1e6b0f24f24440","quote":"De volgende regelgevende teksten treden in werking op 1 januari 2025"},{"id":"e7","sourceId":"flemish-foreign-workers-amendment-2024-04-26-gazette","passageId":"p-9bd465e8d6ac9df0f73e5c74","quote":"Les textes réglementaires suivants entrent en vigueur le 1er janvier 2025"},{"id":"e8","sourceId":"flemish-foreign-workers-amendment-2024-04-26-gazette","passageId":"p-dfcdc5f09b1e6b0f24f24440","quote":"de artikelen 6 en 8, 2°, van het decreet van 27 oktober 2023"},{"id":"e9","sourceId":"flemish-foreign-workers-amendment-2024-12-20","passageId":"p-84d487f67eab8f1fb546a962","versionId":"1521432","versionStart":"2024-12-31","quote":"wordt het jaartal “2025” vervangen door het jaartal “2026”"},{"id":"e10","sourceId":"flemish-foreign-workers-amendment-2024-12-20","passageId":"p-2c7a94324071413467302c5e","versionId":"1521433","versionStart":"2024-12-31","quote":"Dit besluit treedt in werking op 31 december 2024."},{"id":"e11","sourceId":"flemish-foreign-workers-amendment-2024-12-20","passageId":"p-4772b98c8efc917e6930d370","versionId":"1521431","quote":"wordt uitgesteld naar 1 januari 2026"},{"id":"e12","sourceId":"foreign-workers-act-1999","passageId":"p-8c702c801b37e52b62548619","quote":"een opdrachtgever of]4 een aannemer, buiten het kader van een keten van onderaannemers, of een intermediaire aannemer, in het kader van een dergelijke keten"},{"id":"e13","sourceId":"foreign-workers-act-1999","passageId":"p-17de30dafa592b7fe1c5fd10","quote":"Deze paragraaf is niet van toepassing op de opdrachtgever-natuurlijke persoon die een beroep doet op een aannemer voor uitsluitend"},{"id":"e14","sourceId":"foreign-workers-act-1999","passageId":"p-8c702c801b37e52b62548619","quote":"als hun rechtstreekse aannemer of onderaannemer behoort tot de risicosectoren [5 of -activiteiten]5, passen de opdrachtgever, de aannemer en de intermediaire aannemer bij de aanstelling van hun rechtstreekse aannemer of onderaannemer de gepaste zorgvuldigheid toe"},{"id":"e15","sourceId":"foreign-workers-act-1999","passageId":"p-17de30dafa592b7fe1c5fd10","quote":"(4)<Ingevoegd bij DVR 2025-06-27/09, art. 3, 021; Inwerkingtreding : 01-01-2026>"},{"id":"e16","sourceId":"foreign-workers-act-1999","passageId":"p-17de30dafa592b7fe1c5fd10","quote":"(5)<DVR 2026-06-19/09, art. 2, 025; Inwerkingtreding : 19-07-2026>"}],"actor":{"text":"Contractors and intermediate contractors in a chain (Act of 30 April 1999, Flemish art. 12/4 as amended by art. 6 of the decree of 27 October 2023) and, from the same 1 January 2026, principals (opdrachtgevers), added by art. 3 of the decree of 27 June 2025.","evidenceIds":["e2","e12","e15"]},"action":{"text":"The amended art. 12/4 (written statement plus due diligence, request and report) and the art. 8, 2° amendment enter into force on the date the Flemish Government set in art. 2 of its decree of 26 April 2024: originally 1 January 2025, replaced by 1 January 2026 by the decree of 20 December 2024 before that date arrived.","evidenceIds":["e6","e9","e10","e1"]},"conditions":[{"text":"The decree of 27 October 2023, art. 15, leaves the entry into force of arts. 6, 8, 2° and 14 to the Flemish Government; the Vlaamse Codex record names the government decree of 26 April 2024 (published 4 June 2024) for arts. 6 and 8.","evidenceIds":["e3","e4"]},{"text":"In the wording that applies from 1 January 2026 the due diligence is required where the direct contractor or subcontractor belongs to the risk sectors; since 19 July 2026 (decree of 19 June 2026, art. 2) the text refers to risk sectors or risk activities, which the Flemish Government determines.","evidenceIds":["e14","e15","e16"]}],"exceptions":[{"text":"Art. 12/4, § 1 does not apply to a principal who is a natural person and uses a contractor only for private purposes.","evidenceIds":["e13","e15"]}],"timing":[{"text":"Originally 1 January 2025 under art. 2, 1° of the decree of 26 April 2024 as published in the Gazette of 4 June 2024 (Dutch and French).","evidenceIds":["e6","e7","e8"]},{"text":"Postponed to 1 January 2026 by art. 1 of the decree of 20 December 2024, in force 31 December 2024, because the reporting application would not be operational on 1 January 2025; the Vlaamse Codex shows the amended art. 2 from 1 January 2026.","evidenceIds":["e9","e10","e11","e1","e2"]},{"text":"Art. 12/4 was amended again by art. 3 of the decree of 27 June 2025, in force on 1 January 2026, the same day as the amendment of 2023. The wording of 2023, addressed to contractors only, therefore never applied unchanged.","evidenceIds":["e15"]}],"limitations":["Research package rq-86d1d8da2fa8068fd8c5cd4c953a9e5f; Flemish government decree of 26 April 2024, art. 2 (version 1504348), read with the decree of 27 October 2023 (Vlaamse Codex HTML), art. 15 and its amendment record, and Justel's consolidated Act of 30 April 1999.","Two archived texts give 1 January 2025: art. 2 of the government decree of 26 April 2024 as first published (Gazette of 4 June 2024) and Justel's note to the consolidated Act for art. 6 of the decree of 27 October 2023. That date never took effect: art. 1 of the decree of 20 December 2024 (Gazette of 10 January 2025), in force 31 December 2024, replaced 2025 by 2026. The date is 1 January 2026; Justel's note does not show the postponement.","The wording quoted for the principal and the risk sectors comes from the version of art. 12/4 that the archived consolidation prints under the heading 'Toekomstig recht'. The decrees of 27 June 2025 and 19 June 2026 were read only through that consolidation.","No executable rule; empty collections do not imply absence of conditions, exceptions or timing.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-social-supervision-amendment-decree-2023-10-27 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the principal, the exclusion for private purposes and the risk sectors were added from the wording in force on 1 January 2026; superseded remarks on the date were replaced by the settled explanation."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-19","evidenceIds":["e16","e1","e9"],"note":"Date of the full wording only: the record also states the words \"risk sectors or risk activities\" in art. 12/4 of the Act of 30 April 1999, which apply from 19 July 2026 (Flemish decree of 19 June 2026, art. 2). The due-diligence duty itself started earlier, on 1 January 2026 (Flemish government decree of 26 April 2024, art. 2, as amended by the decree of 20 December 2024)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-63e7d908-4aab-472d-a92b-fd156b86a1a9

- inputSha256: `3d9747c8873e6749e8e9609288f255a3c3c69287dfaa9b2b2d33f19339d5eb52`
- dependencyDigests: `{}`
- passages: flemish-foreign-workers-government-decree-2018/p-24c93b949bf46e1220630434 (context), flemish-foreign-workers-government-decree-2018/p-72f712f823b504f7509df339 (cited), flemish-foreign-workers-government-decree-2018/p-ee3570c683f925fa933305e7 (context), flemish-foreign-workers-amendment-2025-10-24/p-4f291f190a193d62d74858cf (cited), flemish-foreign-workers-amendment-2025-10-24/p-1ff8ba31df6de1d43363d572 (cited), flemish-foreign-workers-amendment-2025-10-24/p-df35b6ce57769d8b2c0785d8 (context), flemish-foreign-workers-amendment-2025-10-24/p-93b5afb094bb53ead2422728 (cited), flemish-foreign-workers-amendment-2025-10-24/p-51bf827e066fae7a8796759e (context), flemish-foreign-workers-government-decree-2018/p-7f882754dde995e535a26d74 (context), flemish-foreign-workers-government-decree-2018/p-77d8f49baec78312743d6538 (cited), flemish-foreign-workers-government-decree-2018/p-d2d85550f04da41c7c3c66ad (cited), flemish-foreign-workers-amendment-2025-10-24/p-f0288165fbfaeb1d607c4a55 (context), foreign-workers-act-1999-recopy-2026-12/p-641e02ebc1b9fee0abafb6a3 (context), foreign-workers-act-1999-recopy-2026-12/p-aa6658824a85dd3ab06c5467 (cited), foreign-workers-act-1999-recopy-2026-12/p-ba817bd23ce901aabde72907 (cited), foreign-workers-act-1999-recopy-2026-12/p-4013ee0ce472ff1674aa093f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-63e7d908-4aab-472d-a92b-fd156b86a1a9","kind":"exception","title":"Art. 79/2 of the Flemish decree of 7 December 2018 (from 1 January 2026): to show the due-diligence condition of art. 12/4, § 1 is met, the principal, contractor and intermediate contractor request and check the art. 79/1 data from a risk-sector direct (sub)contractor, keep them available and report data still missing after the request to the Flemish Social Inspection's electronic desk","jurisdiction":"BE-VLG","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-72f712f823b504f7509df339","versionId":"1504549","versionStart":"2026-01-01","quote":"De opdrachtgever, de aannemer en de intermediaire aannemer vragen de gegevens, vermeld in artikel 79/1, op bij hun rechtstreekse aannemer of onderaannemer en gaan na of die gegevens aanwezig zijn. Ze houden de gegevens, vermeld in artikel 79/1, ter beschikking van de sociale inspectiediensten."},{"id":"e2","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-72f712f823b504f7509df339","versionId":"1504549","versionStart":"2026-01-01","quote":"Als de gegevens, vermeld in het eerste lid, niet aanwezig zijn na het verzoek om deze aan te brengen, meldt de opdrachtgever, de aannemer of de intermediaire aannemer dat aan de Vlaamse Sociale Inspectie, via het elektronische meldloket dat de Vlaamse Sociale Inspectie daarvoor ter beschikking stelt."},{"id":"e3","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-72f712f823b504f7509df339","versionId":"1504549","versionStart":"2026-01-01","quote":"De opdrachtgever, de aannemer en de intermediaire aannemer kunnen zich voor de taken, vermeld in het eerste lid, laten bijstaan door een sociale dienstverrichter of erkend sociaal secretariaat"},{"id":"e4","sourceId":"flemish-foreign-workers-amendment-2025-10-24","passageId":"p-1ff8ba31df6de1d43363d572","versionId":"1534515","versionStart":"2026-01-01","quote":"Artikel 79/2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 26 april 2024, wordt vervangen door wat volgt:"},{"id":"e5","sourceId":"flemish-foreign-workers-amendment-2025-10-24","passageId":"p-93b5afb094bb53ead2422728","versionId":"1534511","quote":"wordt bepaald hoe de melding aan inspectie moet gebeuren."},{"id":"e6","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-77d8f49baec78312743d6538","versionId":"1550946","versionStart":"2026-10-16","quote":"Om aan te tonen dat de voorwaarde, vermeld in artikel 12/4, §1, tweede lid, 2°, van de wet van 30 april 1999, is vervuld, laten de opdrachtgever, de aannemer en de intermediaire aannemer de volgende gegevens aanbrengen door de rechtstreekse aannemer of onderaannemer, die behoort tot de risicosectoren:"},{"id":"e7","sourceId":"flemish-foreign-workers-amendment-2025-10-24","passageId":"p-4f291f190a193d62d74858cf","versionId":"1534514","versionStart":"2026-01-01","quote":"“de opdrachtgever, de aannemer en de intermediaire aannemer de volgende gegevens aanbrengen door de rechtstreekse aannemer of onderaannemer, die behoort tot de risicosectoren”"},{"id":"e8","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-aa6658824a85dd3ab06c5467","quote":"niet bestraft als aan al de volgende voorwaarden is voldaan:"},{"id":"e9","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ba817bd23ce901aabde72907","quote":"Deze paragraaf is niet van toepassing op de opdrachtgever-natuurlijke persoon die een beroep doet op een aannemer voor uitsluitend privédoeleinden."},{"id":"e10","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-d2d85550f04da41c7c3c66ad","versionId":"1550948","versionStart":"2026-10-16","quote":"1° de werken, vermeld in artikel 30bis, §1, 1°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders die onderworpen zijn aan de aangifte, vermeld in artikel 30bis, §7, van de voormelde wet, en met behoud van de toepassing van de voorwaarden, vermeld in artikel 30bis, §9, van de voormelde wet en diens uitvoeringsbesluiten;"}],"actor":{"text":"Principal (opdrachtgever), contractor and intermediate contractor whose direct contractor or subcontractor belongs to the risk sectors (art. 79/1, first paragraph, as amended from 1 January 2026; listed in art. 79/3), and that rely on the due-diligence condition of art. 12/4, § 1 of the Act of 30 April 1999 to avoid being punished for that contractor's infringement; not a natural-person principal that uses a contractor for exclusively private purposes (art. 12/4, § 1, last paragraph).","evidenceIds":["e1","e6","e7","e9","e10"]},"action":{"text":"Request the art. 79/1 data from the direct (sub)contractor, check that they are present, keep them available for the social inspection services, and report to the Flemish Social Inspection via its electronic reporting desk if they are still missing after the request. Art. 79/1 frames these steps as the way to show that the due-diligence condition of art. 12/4, § 1, second paragraph, 2° is met: not taking them means the condition for not being punished for the direct (sub)contractor's infringement is not met; the archived texts do not attach a separate sanction to the steps themselves.","evidenceIds":["e1","e2","e4","e5","e6","e8"]},"conditions":[{"text":"Reporting applies when the data are not present after the request to supply them.","evidenceIds":["e2"]},{"text":"Permission: for the tasks of the first paragraph (request, check, keep available) they may be assisted by a social service provider or approved social secretariat (art. 31ter, § 2, 1° and 2° of the Act of 29 June 1981); the fourth paragraph does not extend this to the report.","evidenceIds":["e3"]}],"exceptions":[{"text":"Art. 12/4, § 1, including the due-diligence condition, does not apply to a natural-person principal that uses a contractor for exclusively private purposes.","evidenceIds":["e9"]}],"timing":[{"text":"Replaced wording in force from 1 January 2026 (consolidated version 1504549).","evidenceIds":["e1","e4"]}],"limitations":["Research package rq-f45469d2661a56697e949dfe64edfe24; Flemish government decree of 7 December 2018, consolidated art. 79/2 (version 1504549 from 1 January 2026), as replaced by the decree of 24 October 2025, art. 4, and that decree's preamble.","Current applicability and effective period are unverified beyond the publisher's version metadata cited here; the authentic publication (Belgisch Staatsblad) was not read.","No deadline for the report is stated beyond 'after the request'; the Act's art. 12/4, §1, sixth paragraph, says 'onmiddellijk' (separate proposition). The project notes record that the electronic desk is a general complaint form; no receipt is promised. Never claim a report succeeded without confirmation.","No executable rule; empty collections do not imply absence of conditions, exceptions or timing.","LR5 improvement 2026-12-16 (Opus, after blind initial reviews run-lr5-opus-w12-d83b-a and -b): kind changed from obligation to exception and the action reframed: art. 79/1 opens 'Om aan te tonen dat de voorwaarde, vermeld in artikel 12/4, §1, tweede lid, 2° ... is vervuld', so the steps are the way to meet the due-diligence condition for not being punished, not a free-standing duty. The social-service-provider assistance moved from exceptions to conditions as a permission limited to the first-paragraph tasks. Added the risk-sector scope (art. 79/1 as amended by art. 3 of the decree of 24 October 2025) and the private natural-person principal exclusion.","LR5 improvement 2026-12-16: the risk sectors are listed in art. 79/3; from 16 October 2026 (Codex date of the decree of 4 September 2026) construction works are a risk activity only where subject to the art. 30bis, § 7 declaration, so works below EUR 30,000 excl. VAT without a subcontractor or below EUR 5,000 excl. VAT with a single subcontractor fall outside (records lk-81af1b60-17ac-432a-8eee-9c835fbd3900 and lk-2661e5c8-284c-4221-b5c9-821a9f479f04). The quoted art. 79/1 opening is the Codex version from 16 October 2026; its wording on the principal and risk sectors is the same as inserted from 1 January 2026.","Evidence repair, 23 December 2026: the quotations from foreign-workers-act-1999 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-10-16","evidenceIds":["e10"],"note":"Latest start among the parts this record states: Art. 79/3, 1° of the Flemish Government Decree of 7 December 2018 in the version of 16 October 2026. Art. 79/2 applies from 1 January 2026. It rests on the publisher's version start; the amending decree was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6eb2b105-6b63-4789-91b1-6568a98c72a6

- inputSha256: `0e66e12909def8e3ac5d0997876a1a9e30c78684e12a0709a7d1431ff1e916ed`
- dependencyDigests: `{}`
- passages: flemish-foreign-workers-government-decree-2018/p-203c8bd2208d55c4e00a2641 (context), flemish-foreign-workers-government-decree-2018/p-137c4f67df64ff1ee7ea98da (cited), flemish-foreign-workers-government-decree-2018/p-8a3c4496ec3b91ffe39abfd2 (context), flemish-foreign-workers-amendment-2025-11-28/p-f3bd110eb5969adf722977c0 (context), flemish-foreign-workers-amendment-2025-11-28/p-019cd8e06bc0c52c2d6def8e (cited), flemish-foreign-workers-amendment-2025-11-28/p-a6d9b17eab3295adc1b1eaa4 (context), flemish-foreign-workers-amendment-2025-11-28/p-88847a971819fdff33d935a8 (context), flemish-foreign-workers-amendment-2025-11-28/p-616c26cb9ca9badcb08aaee4 (cited), flemish-foreign-workers-amendment-2025-11-28/p-1cb06ef3ec676e4edf2e9a00 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6eb2b105-6b63-4789-91b1-6568a98c72a6","kind":"reference","title":"Grounds on which a Flemish work authorisation may be withdrawn, including chain-liability sanctions and non-compliance with tax, social or company law","jurisdiction":"BE-VLG","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-137c4f67df64ff1ee7ea98da","versionId":"1535531","versionStart":"2026-01-01","quote":"§2. De toelating tot arbeid kan ingetrokken worden als:"},{"id":"e2","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-137c4f67df64ff1ee7ea98da","versionId":"1535531","versionStart":"2026-01-01","quote":"1° tegen de werkgever, de gastentiteit of hun bestuurders een sanctie uitgesproken is op grond van een van de volgende bepalingen:"},{"id":"e3","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-137c4f67df64ff1ee7ea98da","versionId":"1535531","versionStart":"2026-01-01","quote":"a) artikel 12/1, §1, artikel 12/3, §1, of artikel 12/4 van de wet van 30 april 1999;"},{"id":"e4","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-137c4f67df64ff1ee7ea98da","versionId":"1535531","versionStart":"2026-01-01","quote":"3° de werkgever of de gastentiteit zich niet houdt aan de verplichtingen die zijn opgelegd door fiscale, sociaalrechtelijke of vennootschapsrechtelijke wetgeving;"},{"id":"e5","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-137c4f67df64ff1ee7ea98da","versionId":"1535531","versionStart":"2026-01-01","quote":"4° de werkgever of de gastentiteit onvoldoende economische of maatschappelijke activiteiten uitoefent die de tewerkstelling van buitenlandse werknemers verantwoordt."},{"id":"e6","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-137c4f67df64ff1ee7ea98da","versionId":"1535531","versionStart":"2026-01-01","quote":"Bij de beoordeling van de toelating houdt het personeelslid van de bevoegde overheid dat conform artikel 2, §4, is aangewezen rekening met de specifieke omstandigheden die eigen zijn aan de aanvraag"},{"id":"e7","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-137c4f67df64ff1ee7ea98da","versionId":"1535531","versionStart":"2026-01-01","quote":"De intrekkingsgrond, vermeld in het eerste lid, 2°, is niet van toepassing op de aanvragen van personen als vermeld in artikel 17, eerste lid, 3°."},{"id":"e8","sourceId":"flemish-foreign-workers-amendment-2025-11-28","passageId":"p-019cd8e06bc0c52c2d6def8e","versionId":"1535456","versionStart":"2026-01-01","quote":"1° in het eerste lid, 1°, inleidende zin, worden de woorden “werkgever of de gastentiteit” vervangen door de zinsnede “werkgever, de gastentiteit of hun bestuurders”"},{"id":"e9","sourceId":"flemish-foreign-workers-amendment-2025-11-28","passageId":"p-616c26cb9ca9badcb08aaee4","versionId":"1535470","versionStart":"2026-01-01","quote":"Dit besluit treedt in werking op 1 januari 2026, met uitzondering van de artikelen 9, 13 en 15"}],"actor":{"text":"The competent Flemish authority; the employer or host entity holding authorisations for third-country nationals.","evidenceIds":["e1","e2"]},"action":{"text":"May withdraw the authorisation where a sanction was imposed under the Act's arts. 12/1, §1, 12/3, §1 or 12/4 or listed penal provisions, in bankruptcy or judicial reorganisation, on non-compliance with tax, social or company law, or insufficient economic activity.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"The authority weighs the specific circumstances and proportionality.","evidenceIds":["e6"]}],"exceptions":[{"text":"Ground 2° not for Blue Card applications; 1° e) and f) and 4° not for some art. 17 categories and seasonal workers.","evidenceIds":["e7"]}],"limitations":["Research package rq-eb7cff99f1b4eef8fbf4409ebd2bfd0c; Flemish government decree of 7 December 2018 implementing the Act of 30 April 1999 on the employment of foreign workers (Codex Vlaanderen consolidated), art. 13, §2 (version 1535531 from 1 January 2026).","Current applicability and effective period are unverified beyond the publisher's version metadata cited here; the authentic publication (Belgisch Staatsblad) was not read.","Art. 13, §1 (mandatory withdrawal) was not read. Discretionary; not a rule for Flie.","No executable rule; empty collections do not imply absence of conditions, exceptions or timing."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e1","e8","e9"],"note":"Start of the present wording of Art. 13 § 2 of the Flemish Government Decree of 7 December 2018, changed by Art. 3 of the Decree of 28 November 2025. An earlier wording applied before. Under Art. 16 of that Decree applications filed by 31 December 2025 follow the old rules."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b3b8422c-4edf-4698-9e51-db878f51130a

- inputSha256: `68a2596454fe7174a9eef6fd4d3e24da9a5e9e07faf0c05c902069d040016dca`
- dependencyDigests: `{}`
- passages: flemish-foreign-workers-government-decree-2018/p-7f882754dde995e535a26d74 (context), flemish-foreign-workers-government-decree-2018/p-77d8f49baec78312743d6538 (cited), flemish-foreign-workers-government-decree-2018/p-d2d85550f04da41c7c3c66ad (context), flemish-foreign-workers-amendment-2026-09-04/p-2c799f37a2e86833777f1ccb (cited), flemish-foreign-workers-amendment-2026-09-04/p-9947f33c55b16efd6543dbf0 (cited), flemish-foreign-workers-amendment-2026-09-04/p-3bf9b0d4b847b8a67d89ca2b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b3b8422c-4edf-4698-9e51-db878f51130a","kind":"obligation","title":"Art. 79/1 (from 16 October 2026): evidence a risk-sector direct contractor or subcontractor must supply about third-country nationals; passport no longer required","jurisdiction":"BE-VLG","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-77d8f49baec78312743d6538","versionId":"1550946","versionStart":"2026-10-16","quote":"laten de opdrachtgever, de aannemer en de intermediaire aannemer de volgende gegevens aanbrengen door de rechtstreekse aannemer of onderaannemer, die behoort tot de risicosectoren:"},{"id":"e2","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-77d8f49baec78312743d6538","versionId":"1550946","versionStart":"2026-10-16","quote":"a) het bewijs van het recht op verblijf of de verblijfsvergunning van meer dan drie maanden in de lidstaat van de Europese Economische ruimte of de Zwitserse bondsstaat waar de voormelde onderdanen van derde landen verblijven;"},{"id":"e3","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-77d8f49baec78312743d6538","versionId":"1550946","versionStart":"2026-10-16","quote":"b) het bewijs van de inschrijving in het Limosakadaster als de activiteiten kaderen binnen een detachering binnen het toepassingsgebied, vermeld in artikel 138 van de programmawet (I) van 27 december 2006;"},{"id":"e4","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-77d8f49baec78312743d6538","versionId":"1550946","versionStart":"2026-10-16","quote":"c) het bewijs van het document dat is afgegeven door de buitenlandse instelling, en dat verklaart dat de socialezekerheidswetgeving van dat land van toepassing blijft tijdens de tewerkstelling op het Belgische grondgebied;"},{"id":"e5","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-77d8f49baec78312743d6538","versionId":"1550946","versionStart":"2026-10-16","quote":"a) het bewijs van het wettig verblijf;"},{"id":"e6","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-77d8f49baec78312743d6538","versionId":"1550946","versionStart":"2026-10-16","quote":"b) het bewijs van een geldige Belgische toelating tot arbeid of beroepskaart van de voormelde onderdanen van derde landen;"},{"id":"e7","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-77d8f49baec78312743d6538","versionId":"1550946","versionStart":"2026-10-16","quote":"volstaat het dat het ontvangstbewijs van de aanvraag van het document, vermeld in het eerste lid, 1°, c), aangebracht wordt door de rechtstreekse aannemer of onderaannemer."},{"id":"e8","sourceId":"flemish-foreign-workers-amendment-2026-09-04","passageId":"p-2c799f37a2e86833777f1ccb","versionId":"1550920","versionStart":"2026-10-16","quote":"Het paspoort of de reistitel van de buitenlandse werknemer betreft één van de aan te brengen gegevens in het kader van de naleving van de zorgvuldigheidsplicht bij ketenaansprakelijkheid."},{"id":"e9","sourceId":"flemish-foreign-workers-amendment-2026-09-04","passageId":"p-2c799f37a2e86833777f1ccb","versionId":"1550920","versionStart":"2026-10-16","quote":"Om verwarring en onnodige meldingen te voorkomen, wordt dit gegeven met voorliggend besluit geschrapt."},{"id":"e10","sourceId":"flemish-foreign-workers-amendment-2026-09-04","passageId":"p-9947f33c55b16efd6543dbf0","versionId":"1550921","versionStart":"2026-10-16","quote":"1° het eerste lid, punt 1° wordt vervangen door wat volgt:"},{"id":"e11","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-77d8f49baec78312743d6538","versionId":"1550946","versionStart":"2026-10-16","quote":"in voorkomend geval, het bewijs van onmiddellijke aangifte van tewerkstelling van de onderdanen van derde landen"}],"actor":{"text":"Principal, contractor and intermediate contractor (requesting) and the direct contractor or subcontractor belonging to a risk sector (supplying).","evidenceIds":["e1"]},"action":{"text":"Have the direct (sub)contractor supply evidence to show due diligence under Act of 30 April 1999, art. 12/4, §1, second paragraph, 2°.","evidenceIds":["e1"]},"conditions":[{"text":"Posted service provision (art. 16, §2, first paragraph, 2°): proof of EEA/Swiss right of residence or residence permit of more than three months, Limosa registration where the posting falls within art. 138 of the Programme Act (I) of 27 December 2006, and the foreign institution's document that its social-security law keeps applying.","evidenceIds":["e2","e3","e4"]},{"text":"Employment by a Belgian employer or user of third-country nationals needing a work authorisation (or a professional card): proof of lawful residence, a valid Belgian work authorisation or professional card, and where applicable Dimona or Limosa registration.","evidenceIds":["e5","e6","e11"]}],"exceptions":[{"text":"If the foreign social-security document is not available at the start of the service, the receipt of its application suffices.","evidenceIds":["e7"]},{"text":"The passport or travel document was removed from the list because not every lawfully employed worker (for example asylum seekers in procedure) can produce one.","evidenceIds":["e8","e9","e10"]}],"timing":[{"text":"Consolidated art. 79/1 version from 16 October 2026; between 1 January and 15 October 2026 a passport proof was still required.","evidenceIds":["e1","e10"]}],"limitations":["Research package rq-9687116c62a96a466457517022eef2ff; Flemish government decree of 7 December 2018, consolidated art. 79/1 (version 1550946 from 16 October 2026), as amended by the decree of 4 September 2026 (preamble and art. 1).","Current applicability and effective period are unverified beyond the publisher's version metadata cited here; the authentic publication (Belgisch Staatsblad) was not read.","The text does not use the name 'A1'; mapping the foreign institution's document to a PD A1 is an interpretation. What counts as lawful residence is defined in art. 1, 21° (separate proposition). The data minimisation and 10-year maximum retention of the Act's art. 12/4 apply.","No executable rule; empty collections do not imply absence of conditions, exceptions or timing."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-10-16","evidenceIds":["e1","e10"],"note":"Start of the version of 16 October 2026 of Art. 79/1 of the Flemish Government Decree of 7 December 2018. An earlier version applied from 1 January 2026. It rests on the publisher's version start; the amending decree was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-15b39bcf-5a46-4eb3-84f3-fe171b875d84

- inputSha256: `2df63974ef144a441053e6404f954b0461931ea0ba5c080ab0bd58ac63e887cd`
- dependencyDigests: `{}`
- passages: flemish-lez-annex-gazette-2017-05-09/p-40c1ff13a12ce02ad833b7b4 (context), flemish-lez-annex-gazette-2017-05-09/p-a4e7d44ded83f8c6020da1c7 (cited), flemish-lez-annex-gazette-2017-05-09/p-2d84a96420e4d1ef2cb90ed0 (context), public-procurement-award-royal-decree-2017-04-18/p-b5c4b8d30a2df40d58b77908 (context), public-procurement-award-royal-decree-2017-04-18/p-aef13f29d4e06ee3940a841a (cited), public-procurement-award-royal-decree-2017-04-18/p-6cfa39dc41e3f81151c43f23 (context), public-procurement-award-royal-decree-2017-04-18/p-3e020e9246d73532d5aa7a5f (context), public-procurement-award-royal-decree-2017-04-18/p-fdf16eb5138a13f1a6b9b87a (cited), public-procurement-award-royal-decree-2017-04-18/p-43a3f1a50a59e506f191d8ce (context), public-procurement-award-royal-decree-2017-04-18/p-7e3b8c2acc112715b69d320d (context), public-procurement-award-royal-decree-2017-04-18/p-75eaaf94e46e3ca9e5eb684e (cited), public-procurement-award-royal-decree-2017-04-18/p-bd3872d580ca33f148430de1 (context), public-procurement-act-2016/p-83af246847663cbd56876e01 (context), public-procurement-act-2016/p-a87745043ee071a5a07da9ba (cited), public-procurement-act-2016/p-199e7ee7728e013c1e9386d0 (context), public-procurement-award-royal-decree-2017-04-18/p-bd5f373e33eabc4f9caef8d0 (context), public-procurement-award-royal-decree-2017-04-18/p-9f3d2d98d91bc5050790b0f1 (cited), public-procurement-award-royal-decree-2017-04-18/p-044948be79411f54376923de (context)

```json
{"schemaVersion":"1.2.0","id":"lk-15b39bcf-5a46-4eb3-84f3-fe171b875d84","kind":"financial","title":"Public contracts awarded by open or restricted procedure, item left unpriced in the bill of quantities (royal decree of 18 April 2017 on award in the classic sectors, art. 86 § 2): where a tenderer has stated no price for an item of the summary bill of quantities or inventory, the contracting authority may either reject the tender as irregular or keep it and fill the gap with the formula P = L x Y / X (L: average price of that item in the tenders that priced it; Y: total of the tenderer concerned; X: average total of the tenderers that priced the item, without that item), disregarding, where it so decides, tenders with an abnormal price for the item; not for low-value contracts","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-a4e7d44ded83f8c6020da1c7","quote":"indiqué aucun prix. Dans ce cas, le pouvoir adjudicateur peut au choix,"},{"id":"e2","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-aef13f29d4e06ee3940a841a","quote":"kan de aanbestedende overheid hetzij de offerte als onregelmatig weren, hetzij ze behouden door de leemte aan te vullen met behulp van de volgende formule"},{"id":"e3","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-aef13f29d4e06ee3940a841a","quote":"Wanneer een inschrijver voor een willekeurige post van de samenvattende opmeting of de inventaris geen prijs heeft vermeld"},{"id":"e4","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-aef13f29d4e06ee3940a841a","quote":"P : de prijs van de post waarvoor de inschrijver geen prijs heeft vermeld;"},{"id":"e5","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-aef13f29d4e06ee3940a841a","quote":"de verkregen waarde op basis van het rekenkundig gemiddelde van de prijs, desgevallend verbeterd door de aanbestedende overheid volgens artikel 34 en paragraaf 1 van dit artikel, die voor die post werd aangegeven door de inschrijvers die de prijs in hun samenvattende opmeting of inventaris hebben vermeld;"},{"id":"e6","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-aef13f29d4e06ee3940a841a","quote":"het totale bedrag van de opmeting of de inventaris van de inschrijver die voor de betrokken post geen prijs heeft vermeld"},{"id":"e7","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-aef13f29d4e06ee3940a841a","quote":"de verkregen waarde op basis van het rekenkundig gemiddelde van het totale bedrag van de opmeting of inventaris van alle inschrijvers die de prijs voor de betrokken post hebben vermeld"},{"id":"e8","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-aef13f29d4e06ee3940a841a","quote":"Indien de inschrijver voor verschillende posten geen prijs heeft vermeld, wordt voor de berekening van de waarde van X geen rekening gehouden met de prijs die de andere inschrijvers voor die posten hebben vermeld."},{"id":"e9","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-aef13f29d4e06ee3940a841a","quote":"Voor de berekening van de waarden L en X kan de aanbestedende overheid beslissen geen rekening te houden met de offertes die voor de betrokken post een abnormale prijs vermelden."},{"id":"e10","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-fdf16eb5138a13f1a6b9b87a","quote":"TITEL 2. - Gunning bij openbare of niet-openbare procedure"},{"id":"e11","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-75eaaf94e46e3ca9e5eb684e","quote":"Dit besluit is uitsluitend toepasselijk op de overheidsopdrachten die onder het toepassingsgebied van titel 2 van de wet vallen."},{"id":"e12","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-75eaaf94e46e3ca9e5eb684e","quote":"Overeenkomstig artikel 92 van de wet zijn alleen de artikelen 6, 7 en 124 van dit besluit van toepassing op de in hoofdstuk 7 van titel 2 van de wet bedoelde overheidsopdrachten van beperkte waarde."},{"id":"e13","sourceId":"public-procurement-act-2016","passageId":"p-a87745043ee071a5a07da9ba","quote":"De overheidsopdrachten waarvan de geraamde waarde lager is dan 30.000 euro zijn uitsluitend onderworpen aan"},{"id":"e14","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-9f3d2d98d91bc5050790b0f1","quote":"Dit besluit, met uitzondering van artikel 126, treedt in werking op 30 juni 2017."}],"actor":{"text":"The contracting authority, where a tenderer (for example a construction company) has stated no price for an item of the summary bill of quantities or inventory.","evidenceIds":["e3","e2"]},"action":{"text":"Either rejects the tender as irregular or keeps it by filling the gap with the formula P = L x Y / X, where P is the price of the unpriced item, L the arithmetic average of the prices stated for that item by the tenderers that priced it (as corrected under art. 34 and § 1), Y the total of the bill or inventory of the tenderer concerned (as corrected), and X the arithmetic average of the totals of all tenderers that priced the item, without the price of that item (as corrected).","evidenceIds":["e2","e4","e5","e6","e7"]},"conditions":[{"text":"Only for public contracts within the scope of Title 2 of the Act of 17 June 2016 (classic sectors), art. 4 § 1 of the decree, and only in the open or restricted procedure (Title 2 of the decree, in which art. 86 stands).","evidenceIds":["e11","e10"]},{"text":"Where the tenderer left several items unpriced, the prices the other tenderers stated for those items are disregarded in calculating X; the authority may decide to disregard tenders stating an abnormal price for the item when calculating L and X.","evidenceIds":["e8","e9"]},{"text":"The Report to the King (explanatory, not binding) confirms that the authority chooses between rejecting the tender as irregular and repairing the omission with the formula.","evidenceIds":["e1"]}],"exceptions":[{"text":"Low-value contracts (estimated value below EUR 30,000, art. 92 of the Act of 17 June 2016) are subject only to arts. 6, 7 and 124 of the decree, so art. 86 does not apply to them (art. 4 § 3).","evidenceIds":["e12","e13"]}],"timing":[{"text":"The decree, except art. 126, entered into force on 30 June 2017 (art. 133).","evidenceIds":["e14"]}],"limitations":["The operative text is quoted from the Justel consolidated Dutch text of the royal decree of 18 April 2017 on the award of public contracts in the classic sectors (public-procurement-award-royal-decree-2017-04-18, text updated to 14 January 2026; art. 86 carries no amendment marker) and the Act of 17 June 2016 (public-procurement-act-2016). The archive holds no version dates; force on 16 December 2026 and any amendment after the consolidation date were not verified against the Belgian Official Gazette. The Report to the King (archived in the Official Gazette issue of 9 May 2017, registered as flemish-lez-annex-gazette-2017-05-09) is explanatory, not binding.","Scope: art. 86 stands in Title 2 of the decree (award in the open or restricted procedure), chapter 5 (correction of tenders); its own terms do not cover the negotiated procedures of Title 3, where art. 95 refers to correction under art. 34, and whether contract documents apply art. 86 there was not researched. Art. 4 § 2 (social and other specific services) is not relevant to works. Private works for private clients are outside it. Not legal advice.","Transition: the decree entered into force on 30 June 2017 (art. 133); art. 131 brings the provisions of the Act not yet in force into force on that date for contracts published, or for which tenders are invited, from that date. Contracts published earlier fell under the royal decree of 15 July 2011 (arts. 97 and 98, merged into art. 86; repealed by art. 127 except chapter 10); which rules govern such a contract was not researched.","Not covered: gaps in the bill itself that tenderers filled under art. 79 § 2, 3° (§ 3, formula S = L x Y / X and award without the item where no normal price was offered). The lump-sum rule (§ 1) is in lk-5e23c5a5-d981-47fb-953f-310a8be6c499; the ranking rule (§ 4) in lk-cddd4a6c-e4b9-42a8-bd6c-228bc8e9437a. The § 2 rule is a separate rule with its own trigger, not an exception to the lump-sum rule. The fraction is rendered in the extracted text as 'P = L x Y X'; the reading as L x Y divided by X is inferred from the definitions of the terms (the extraction loses the layout of the fraction).","Negative scenario: in a negotiated procedure without prior publication art. 86 § 2 does not apply by its own terms (Title 3).","LR5 improvement 2026-12-16: split from the compound record lk-ae93570c-ac8a-493a-81d2-38d25835c325, which two blind Opus initial reviews (run-lr5-opus-w10-931b-a and -b, package lp-931b0ad05d4c438eb9fc010f) found joined three rules of art. 86 with different triggers (§ 1 lump sum, § 4 ranking, § 2 unpriced item) and lacked the Title 2 scope; this record states the § 2 unpriced-item rule, with the open or restricted procedure scope, the low-value exclusion and the entry into force. Quotations re-checked against the archived text.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e14"],"note":"Start of the Royal Decree of 18 April 2017 on awarding public contracts (Art. 133). The quoted parts carry no amendment marker in the archived consolidation. Under Art. 131 the decree applies to contracts published, or for which tenders are invited, from that date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-ae93570c-ac8a-493a-81d2-38d25835c325","evidenceIds":["e2"],"note":"Atomic successor: art. 86 § 2 (unpriced item: rejection or formula)."}]}
```

## lk-46f93450-2161-4571-ae98-b1e7d7436053

- inputSha256: `6cbb34cca173b9fed7fc9042b0f8cdadbfd9e5cff903da7b1807a25b31147025`
- dependencyDigests: `{}`
- passages: flemish-lez-annex-gazette-2017-05-09/p-e6d7a51edcc3fa4369de8802 (context), flemish-lez-annex-gazette-2017-05-09/p-0301210d17a517658b3ae347 (cited), flemish-lez-annex-gazette-2017-05-09/p-12c7fb09e2b81de2b392dd10 (context), flemish-lez-annex-gazette-2017-05-09/p-88da1fa39e3e3476f7dbdaa5 (context), flemish-lez-annex-gazette-2017-05-09/p-932fa6f41f13f017f18a57fd (cited), flemish-lez-annex-gazette-2017-05-09/p-d8f1908b26b2c0b4e13bbd70 (context), public-procurement-award-royal-decree-2017-04-18/p-7e1eff995420e17f4edc2de4 (cited), public-procurement-award-royal-decree-2017-04-18/p-f83a5ffc4f008b41a1c90a60 (cited), public-procurement-award-royal-decree-2017-04-18/p-c1c6268f7de6dbcc907edb18 (context), public-procurement-award-royal-decree-2017-04-18/p-c8751efddf98a2ae60a79ee7 (context), public-procurement-award-royal-decree-2017-04-18/p-b5c0e98fdb7893931b1a52a4 (cited), public-procurement-award-royal-decree-2017-04-18/p-a45b6c5197432dda2f1bfa26 (cited), public-procurement-award-royal-decree-2017-04-18/p-c2394f7d41549179996835cd (context), public-procurement-award-royal-decree-2017-04-18/p-1c36bd65f56b84144fed0294 (cited), public-procurement-award-royal-decree-2017-04-18/p-4dab62561b6c58ca8b8de1f5 (cited), public-procurement-award-royal-decree-2017-04-18/p-9ebc52a36c1a8b08d9ddf42f (context), public-procurement-award-royal-decree-2017-04-18/p-7e3b8c2acc112715b69d320d (context), public-procurement-award-royal-decree-2017-04-18/p-75eaaf94e46e3ca9e5eb684e (cited), public-procurement-award-royal-decree-2017-04-18/p-bd3872d580ca33f148430de1 (context), public-procurement-act-2016/p-83af246847663cbd56876e01 (context), public-procurement-act-2016/p-a87745043ee071a5a07da9ba (cited), public-procurement-act-2016/p-199e7ee7728e013c1e9386d0 (context), public-procurement-award-royal-decree-2017-04-18/p-bd5f373e33eabc4f9caef8d0 (context), public-procurement-award-royal-decree-2017-04-18/p-9f3d2d98d91bc5050790b0f1 (cited), public-procurement-award-royal-decree-2017-04-18/p-044948be79411f54376923de (context)

```json
{"schemaVersion":"1.2.0","id":"lk-46f93450-2161-4571-ae98-b1e7d7436053","kind":"obligation","title":"Public contracts, who signs the submission report (royal decree of 18 April 2017 on award in the classic sectors, arts. 41 to 44 § 1, first paragraph and second paragraph, first sentence): the signatures referred to in art. 43, that is the signature of the submission report (indieningsrapport) on the electronic platform, normally a qualified electronic signature, are given by the person or persons competent or mandated to bind the tenderer; where a group of economic operators submits the tender, this applies to each participant; in procedures using the electronic platforms of art. 14 § 7 of the Act of 17 June 2016; not for low-value contracts","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-0301210d17a517658b3ae347","quote":"Art. 44. § 1. De in artikel 43 bedoelde handtekeningen worden"},{"id":"e2","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-0301210d17a517658b3ae347","quote":"afgeleverd door de perso(o)n(en) die bevoegd of gemachtigd is/zijn om"},{"id":"e3","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-0301210d17a517658b3ae347","quote":"Het eerste lid is van toepassing op elke deelnemer aan een"},{"id":"e4","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-0301210d17a517658b3ae347","quote":"combinatie van ondernemers wanneer de offerte wordt neergelegd"},{"id":"e5","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-932fa6f41f13f017f18a57fd","quote":"Dit besluit, met uitzondering van artikel 126, treedt in"},{"id":"e6","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-932fa6f41f13f017f18a57fd","quote":"werking op 30 juni 2017."},{"id":"e7","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-f83a5ffc4f008b41a1c90a60","quote":"De in artikel 43 bedoelde handtekeningen worden afgeleverd door de perso(o)n(en) die bevoegd of gemachtigd is/zijn om de inschrijver te verbinden."},{"id":"e8","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-b5c0e98fdb7893931b1a52a4","quote":"is van toepassing bij alle plaatsingsprocedures waarbij gebruik wordt gemaakt van de in artikel 14, "},{"id":"e9","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-7e1eff995420e17f4edc2de4","quote":"Behoudens andersluidende bepaling in de opdrachtdocumenten, moet het in artikel 42 bedoelde indieningsrapport ondertekend worden door middel van een gekwalificeerde elektronische handtekening."},{"id":"e10","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-7e1eff995420e17f4edc2de4","quote":"Dit artikel is niet van toepassing op elektronische veiling, overeenkomstig artikel 109, "},{"id":"e11","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-a45b6c5197432dda2f1bfa26","quote":"In geval van een onderhandelingsprocedure zonder voorafgaande bekendmaking, preciseert de aanbestedende overheid of een handtekening vereist is, het type van handtekening, alsook de te ondertekenen documenten."},{"id":"e12","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-1c36bd65f56b84144fed0294","quote":"mag de aanbestedende overheid tot en met 17 oktober 2018 ervoor kiezen om in een plaatsingsprocedure niet, of niet uitsluitend, gebruik te maken van de elektronische communicatiemiddelen."},{"id":"e13","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-4dab62561b6c58ca8b8de1f5","quote":"mag de aanbestedende overheid nog tot en met 31 december 2019 ervoor kiezen om in een plaatsingsprocedure niet, of niet uitsluitend, gebruik te maken van de elektronische communicatiemiddelen."},{"id":"e14","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-75eaaf94e46e3ca9e5eb684e","quote":"Dit besluit is uitsluitend toepasselijk op de overheidsopdrachten die onder het toepassingsgebied van titel 2 van de wet vallen."},{"id":"e15","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-75eaaf94e46e3ca9e5eb684e","quote":"Overeenkomstig artikel 92 van de wet zijn alleen de artikelen 6, 7 en 124 van dit besluit van toepassing op de in hoofdstuk 7 van titel 2 van de wet bedoelde overheidsopdrachten van beperkte waarde."},{"id":"e16","sourceId":"public-procurement-act-2016","passageId":"p-a87745043ee071a5a07da9ba","quote":"De overheidsopdrachten waarvan de geraamde waarde lager is dan 30.000 euro zijn uitsluitend onderworpen aan"},{"id":"e17","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-9f3d2d98d91bc5050790b0f1","quote":"Dit besluit, met uitzondering van artikel 126, treedt in werking op 30 juni 2017."}],"actor":{"text":"A tenderer, and each participant in a group (combinatie) of economic operators submitting a tender, for example a construction company, in a procedure using the electronic platforms.","evidenceIds":["e1","e3","e4","e7"]},"action":{"text":"Has the submission report signed by the person or persons competent or mandated to bind it; in a group, each participant signs through such persons.","evidenceIds":["e1","e2","e3","e4","e7"]},"conditions":[{"text":"Only for public contracts within the scope of Title 2 of the Act of 17 June 2016 (classic sectors), art. 4 § 1 of the decree.","evidenceIds":["e14"]},{"text":"Chapter 7 (arts. 41 to 47) applies to all award procedures in which the electronic platforms of art. 14 § 7 of the Act are used.","evidenceIds":["e8"]},{"text":"Unless the contract documents provide otherwise, the submission report of art. 42 is signed with a qualified electronic signature (art. 43 § 1); in the negotiated procedure without prior publication the authority specifies whether a signature is required, its type and the documents to be signed (art. 42 § 3).","evidenceIds":["e9","e11"]}],"exceptions":[{"text":"Art. 43 does not apply to an electronic auction under art. 109 § 1 (art. 43 § 3).","evidenceIds":["e10"]},{"text":"Low-value contracts (estimated value below EUR 30,000, art. 92 of the Act of 17 June 2016) are subject only to arts. 6, 7 and 124 of the decree, so this article does not apply to them (art. 4 § 3).","evidenceIds":["e15","e16"]}],"timing":[{"text":"The decree, except art. 126, entered into force on 30 June 2017 (art. 133).","evidenceIds":["e5","e6","e17"]},{"text":"Transitional rules (expired): until 17 October 2018 for contracts at or above the EU thresholds (art. 128) and until 31 December 2019 for contracts below them (art. 129), the authority could choose not to use, or not only use, electronic means of communication, in which case certain articles of the royal decree of 15 July 2011 continued to apply.","evidenceIds":["e12","e13"]}],"limitations":["Quoted from the original publication of the royal decree of 18 April 2017 on the award of public contracts in the classic sectors in the Belgian Official Gazette of 9 May 2017, archived as source flemish-lez-annex-gazette-2017-05-09 (SHA-256 2788a896…; the archive is the whole Gazette issue, although the source is named after the Flemish low-emission-zone annex). The page is set in two columns, French and Dutch, extracted line by line, so each quotation is a fragment of one column line; the other language version was read alongside. Passage labels such as 'Art. 164' or 'Art. 50' are mechanical and sometimes name a cross-reference rather than the article.","Compared with the Justel consolidation archived as public-procurement-award-royal-decree-2017-04-18 (text updated to 14 January 2026, no amendment marker in arts. 40 to 44): the wording quoted from the 2017 publication is the same as in the consolidation. The archive holds no version dates; force on 16 December 2026 and any amendment after the consolidation date were not verified against the Belgian Official Gazette.","Not covered: signature by a proxy holder (art. 44 § 2: naming the principal and attaching or referring to the power of attorney, deposit of a power for later contracts, no further power for a report signed with a certificate in the name of the legal person), the global signature of the tender and ESPD through the submission report (art. 42 §§ 1-2), and the nullity of an unsigned amendment or withdrawal report (art. 43 § 2). The joint and several liability of group participants is in lk-e489909a-8156-41e2-92ce-6751b24e87be; the designation of a representative in lk-fe8b2b49-1c6a-4ecf-951e-4e6fe5d99442.","Transition: the decree entered into force on 30 June 2017 (art. 133); art. 131 brings the provisions of the Act of 17 June 2016 not yet in force into force on that date for contracts published, or for which tenders are invited, from that date. Contracts published earlier fell under the royal decree of 15 July 2011 (repealed by art. 127 except chapter 10); which rules govern such a contract was not researched.","Negative scenario: in a negotiated procedure without prior publication where the authority states that no signature is required, this rule does not require one (art. 42 § 3); it does not apply to a contract below EUR 30,000 (art. 4 § 3).","LR5 improvement 2026-12-16: split from the compound record lk-8caeeb73-5f58-47b5-babf-2ba5eab45ae0, which two blind Opus initial reviews (run-lr5-opus-w10-931b-a and -b, package lp-931b0ad05d4c438eb9fc010f) found combined the art. 40 designation of a representative, the art. 44 § 1 signature rule and the joint and several liability of group members; this record states the art. 44 § 1 signature rule, now limited to the submission report of art. 43 with the chapter 7 scope of art. 41, with the Title 2 scope of the Act, the low-value exclusion and the entry into force. Quotations re-checked against the archived 2017 publication and the consolidation.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e17"],"note":"Start of the Royal Decree of 18 April 2017 on awarding public contracts (Art. 133). The quoted parts carry no amendment marker in the archived consolidation. Under Art. 131 the decree applies to contracts published, or for which tenders are invited, from that date. Until 17 October 2018 or 31 December 2019, depending on the authority, contracting authorities could still opt out of electronic means (Arts. 128 and 129)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-8caeeb73-5f58-47b5-babf-2ba5eab45ae0","evidenceIds":["e1"],"note":"Atomic successor: art. 44 § 1, first paragraph and second paragraph, first sentence (signature of the submission report, also by each group participant)."}]}
```

## lk-5e23c5a5-d981-47fb-953f-310a8be6c499

- inputSha256: `32d043bea835d92c8a4bea1236716e623e96c22bad874c6c4c4ffe3aad4e6b48`
- dependencyDigests: `{}`
- passages: flemish-lez-annex-gazette-2017-05-09/p-4b2bd6798811c1eb1e45e773 (context), flemish-lez-annex-gazette-2017-05-09/p-40c1ff13a12ce02ad833b7b4 (cited), flemish-lez-annex-gazette-2017-05-09/p-a4e7d44ded83f8c6020da1c7 (cited), flemish-lez-annex-gazette-2017-05-09/p-2d84a96420e4d1ef2cb90ed0 (context), public-procurement-award-royal-decree-2017-04-18/p-b5c4b8d30a2df40d58b77908 (context), public-procurement-award-royal-decree-2017-04-18/p-aef13f29d4e06ee3940a841a (cited), public-procurement-award-royal-decree-2017-04-18/p-6cfa39dc41e3f81151c43f23 (context), public-procurement-award-royal-decree-2017-04-18/p-d9f5a5b765ecb7394c2e5e14 (context), public-procurement-award-royal-decree-2017-04-18/p-f36d9c0f56e935158f68afe9 (cited), public-procurement-award-royal-decree-2017-04-18/p-090569e22b364bda5a499fc2 (context), public-procurement-award-royal-decree-2017-04-18/p-3e020e9246d73532d5aa7a5f (context), public-procurement-award-royal-decree-2017-04-18/p-fdf16eb5138a13f1a6b9b87a (cited), public-procurement-award-royal-decree-2017-04-18/p-43a3f1a50a59e506f191d8ce (context), public-procurement-award-royal-decree-2017-04-18/p-7e3b8c2acc112715b69d320d (context), public-procurement-award-royal-decree-2017-04-18/p-75eaaf94e46e3ca9e5eb684e (cited), public-procurement-award-royal-decree-2017-04-18/p-bd3872d580ca33f148430de1 (context), public-procurement-act-2016/p-83af246847663cbd56876e01 (context), public-procurement-act-2016/p-a87745043ee071a5a07da9ba (cited), public-procurement-act-2016/p-199e7ee7728e013c1e9386d0 (context), public-procurement-award-royal-decree-2017-04-18/p-bd5f373e33eabc4f9caef8d0 (context), public-procurement-award-royal-decree-2017-04-18/p-9f3d2d98d91bc5050790b0f1 (cited), public-procurement-award-royal-decree-2017-04-18/p-044948be79411f54376923de (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5e23c5a5-d981-47fb-953f-310a8be6c499","kind":"financial","title":"Public contracts awarded by open or restricted procedure, accepted reduction of a presumed quantity becomes a lump sum (royal decree of 18 April 2017 on award in the classic sectors, art. 86 § 1): the contracting authority checks a tenderer's corrections of quantities in the summary bill of quantities or inventory and corrects them where needed; for a tenderer that proposed a reduction of a presumed quantity under art. 79 § 2, 2° (allowed by the contract documents, at least ten percent more or less of the item), the total price for the reduced quantity becomes a lump sum provided and to the extent that the authority accepts the correction; a change it cannot check by its own calculations is brought back to the original quantity; the Report to the King adds that the tenderer then alone bears the risk of underestimating the quantity; not for low-value contracts","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-40c1ff13a12ce02ad833b7b4","quote":"quantité ainsi réduite devient forfaitaire. Ce caractère forfaitaire peut"},{"id":"e2","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-40c1ff13a12ce02ad833b7b4","quote":"soumissionnaire supportera également seul le risque lié à son éven-"},{"id":"e3","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-a4e7d44ded83f8c6020da1c7","quote":"dans ce cas exécuter la quantité réelle contre un prix devenu forfaitaire."},{"id":"e4","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-aef13f29d4e06ee3940a841a","quote":"wordt de totale prijs die overeenstemt met de aldus verminderde hoeveelheid een forfaitaire prijs, op voorwaarde en in de mate dat de aanbestedende overheid deze verbetering aanvaardt."},{"id":"e5","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-aef13f29d4e06ee3940a841a","quote":"Wanneer een inschrijver, overeenkomstig de artikelen 34 en 79, "},{"id":"e6","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-aef13f29d4e06ee3940a841a","quote":"ziet de aanbestedende overheid die wijzigingen na, verbetert ze zo nodig volgens eigen berekeningen en wijzigt desgevallend de opmetingen of inventarissen gevoegd bij de offertes."},{"id":"e7","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-aef13f29d4e06ee3940a841a","quote":"Wanneer de aanbestedende overheid de wijzigingen van een post met vermoedelijke hoeveelheden niet door eigen berekeningen kan nazien, brengt zij de voorgestelde verhoging of verlaging van de hoeveelheid terug tot de oorspronkelijke hoeveelheid van de opmeting of inventaris."},{"id":"e8","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-f36d9c0f56e935158f68afe9","quote":"de fouten die hij ontdekt in de vermoedelijke hoeveelheden waarvoor de opdrachtdocumenten een dergelijke verbetering toelaten en op voorwaarde dat de voorgestelde verbetering minstens tien percent in meer of in min van de hoeveelheid van de post in kwestie bedraagt"},{"id":"e9","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-f36d9c0f56e935158f68afe9","quote":"Hij voegt bij zijn offerte een nota ter verantwoording van deze verbeteringen."},{"id":"e10","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-fdf16eb5138a13f1a6b9b87a","quote":"TITEL 2. - Gunning bij openbare of niet-openbare procedure"},{"id":"e11","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-75eaaf94e46e3ca9e5eb684e","quote":"Dit besluit is uitsluitend toepasselijk op de overheidsopdrachten die onder het toepassingsgebied van titel 2 van de wet vallen."},{"id":"e12","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-75eaaf94e46e3ca9e5eb684e","quote":"Overeenkomstig artikel 92 van de wet zijn alleen de artikelen 6, 7 en 124 van dit besluit van toepassing op de in hoofdstuk 7 van titel 2 van de wet bedoelde overheidsopdrachten van beperkte waarde."},{"id":"e13","sourceId":"public-procurement-act-2016","passageId":"p-a87745043ee071a5a07da9ba","quote":"De overheidsopdrachten waarvan de geraamde waarde lager is dan 30.000 euro zijn uitsluitend onderworpen aan"},{"id":"e14","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-9f3d2d98d91bc5050790b0f1","quote":"Dit besluit, met uitzondering van artikel 126, treedt in werking op 30 juni 2017."}],"actor":{"text":"A tenderer (for example a construction company) that proposed a reduction of a presumed quantity (vermoedelijke hoeveelheid) in the bill of quantities or inventory, and the contracting authority that checks it.","evidenceIds":["e5","e4"]},"action":{"text":"The contracting authority checks the corrected quantities and corrects them by its own calculations where needed; where it accepts a tenderer's proposed reduction of a presumed quantity, the total price for the reduced quantity becomes a lump-sum price (forfaitaire prijs), to the extent of the acceptance.","evidenceIds":["e5","e6","e4"]},"conditions":[{"text":"Only for public contracts within the scope of Title 2 of the Act of 17 June 2016 (classic sectors), art. 4 § 1 of the decree, and only in the open or restricted procedure (Title 2 of the decree, in which art. 86 stands).","evidenceIds":["e11","e10"]},{"text":"The tenderer may propose such a correction only where the contract documents allow corrections of presumed quantities and the proposed correction is at least ten percent more or less of the quantity of the item; it attaches a note justifying its corrections (art. 79 § 2, 2°).","evidenceIds":["e8","e9"]},{"text":"Where the authority cannot check the change of a presumed-quantity item by its own calculations, it brings the proposed increase or reduction back to the original quantity, so no lump sum arises.","evidenceIds":["e7"]},{"text":"According to the Report to the King (explanatory, not binding), the lump sum may benefit the tenderer for ranking, but it alone bears the risk of underestimating the quantity of the reduced item, since it must then perform the real quantity for a price that has become a lump sum.","evidenceIds":["e1","e2","e3"]}],"exceptions":[{"text":"Low-value contracts (estimated value below EUR 30,000, art. 92 of the Act of 17 June 2016) are subject only to arts. 6, 7 and 124 of the decree, so art. 86 does not apply to them (art. 4 § 3).","evidenceIds":["e12","e13"]}],"timing":[{"text":"The decree, except art. 126, entered into force on 30 June 2017 (art. 133).","evidenceIds":["e14"]}],"limitations":["The operative text is quoted from the Justel consolidated Dutch text of the royal decree of 18 April 2017 on the award of public contracts in the classic sectors (public-procurement-award-royal-decree-2017-04-18, text updated to 14 January 2026; art. 86 carries no amendment marker) and the Act of 17 June 2016 (public-procurement-act-2016). The archive holds no version dates; force on 16 December 2026 and any amendment after the consolidation date were not verified against the Belgian Official Gazette. The Report to the King (archived in the Official Gazette issue of 9 May 2017, registered as flemish-lez-annex-gazette-2017-05-09) is explanatory, not binding.","Scope: art. 86 stands in Title 2 of the decree (award in the open or restricted procedure), chapter 5 (correction of tenders); its own terms do not cover the negotiated procedures of Title 3, where art. 95 refers to correction under art. 34, and whether contract documents apply art. 86 there was not researched. Art. 4 § 2 (social and other specific services) is not relevant to works. Private works for private clients are outside it. Not legal advice.","Transition: the decree entered into force on 30 June 2017 (art. 133); art. 131 brings the provisions of the Act not yet in force into force on that date for contracts published, or for which tenders are invited, from that date. Contracts published earlier fell under the royal decree of 15 July 2011 (arts. 97 and 98, merged into art. 86; repealed by art. 127 except chapter 10); which rules govern such a contract was not researched.","The ranking treatment of accepted increases and reductions (§ 4) is in lk-cddd4a6c-e4b9-42a8-bd6c-228bc8e9437a; the unpriced item (§ 2) in lk-15b39bcf-5a46-4eb3-84f3-fe171b875d84. Gaps filled under art. 79 § 2, 3° (§ 3) are not covered. How the lump sum is settled during performance under the general implementing rules (royal decree of 14 January 2013) was not researched.","Negative scenario: a reduction of five percent of a presumed quantity, or one proposed where the contract documents do not allow corrections of presumed quantities, is not a correction under art. 79 § 2, 2°, and no lump sum arises under § 1.","LR5 improvement 2026-12-16: split from the compound record lk-ae93570c-ac8a-493a-81d2-38d25835c325, which two blind Opus initial reviews (run-lr5-opus-w10-931b-a and -b, package lp-931b0ad05d4c438eb9fc010f) found joined three rules of art. 86 with different triggers (§ 1 lump sum, § 4 ranking, § 2 unpriced item) and lacked the Title 2 scope; this record states the § 1 rule (check of corrections, lump sum for an accepted reduction, return to the original quantity where unverifiable), with the open or restricted procedure scope, the low-value exclusion and the entry into force. Quotations re-checked against the archived text.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e14"],"note":"Start of the Royal Decree of 18 April 2017 on awarding public contracts (Art. 133). The quoted parts carry no amendment marker in the archived consolidation. Under Art. 131 the decree applies to contracts published, or for which tenders are invited, from that date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-ae93570c-ac8a-493a-81d2-38d25835c325","evidenceIds":["e4"],"note":"Atomic successor: art. 86 § 1 (check of quantity corrections and lump sum for an accepted reduction)."}]}
```

## lk-5e70cf8a-9726-48f0-932a-58a519136e87

- inputSha256: `7abb15eb32c2358bdb84c1ea8748fd4c7609543014ca66201aa47fefbbc00889`
- dependencyDigests: `{}`
- passages: flemish-lez-annex-gazette-2017-05-09/p-e496148cece36bb3a32a4e05 (context), flemish-lez-annex-gazette-2017-05-09/p-cfe9eaf5af3ebbd5f0cdfb07 (cited), flemish-lez-annex-gazette-2017-05-09/p-3fff27285f88a81cfe82a800 (context), public-procurement-award-royal-decree-2017-04-18/p-0cedc954591dea5e4c684349 (context), public-procurement-award-royal-decree-2017-04-18/p-e5b32ba2f098e43d29a5b0b5 (cited), public-procurement-award-royal-decree-2017-04-18/p-7f62cb142563280bd9a692ef (context), public-procurement-award-royal-decree-2017-04-18/p-bd5f373e33eabc4f9caef8d0 (context), public-procurement-award-royal-decree-2017-04-18/p-9f3d2d98d91bc5050790b0f1 (cited), public-procurement-award-royal-decree-2017-04-18/p-044948be79411f54376923de (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5e70cf8a-9726-48f0-932a-58a519136e87","kind":"obligation","title":"Public tenders, options (royal decree of 18 April 2017, art. 48, and Report to the King): options are set out in a separate part of the tender; failing the minimum requirements of a required option makes both the option and the base tender substantially irregular, whereas for a permitted option only the option is irregular; where the tender is evaluated on price or cost alone, tenderers may not attach a price supplement or other consideration to free or permitted options","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-cfe9eaf5af3ebbd5f0cdfb07","quote":"d’une option exigée entraîne l’irrégularité de l’option"},{"id":"e2","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-cfe9eaf5af3ebbd5f0cdfb07","quote":"base du prix ou des coûts, les soumissionnaires ne peuvent attacher ni"},{"id":"e3","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-e5b32ba2f098e43d29a5b0b5","quote":"Opties worden in een afzonderlijk gedeelte van de offerte vermeld."},{"id":"e4","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-e5b32ba2f098e43d29a5b0b5","quote":"Indien de optie wordt toegestaan, brengt de niet-inachtneming van de minimale vereisten op zich niet de onregelmatigheid van de basisofferte met zich mee."},{"id":"e5","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-e5b32ba2f098e43d29a5b0b5","quote":"mogen de inschrijvers aan de vrije of toegestane opties geen meerprijs of een andere tegenprestatie verbinden."},{"id":"e6","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-9f3d2d98d91bc5050790b0f1","quote":"Dit besluit, met uitzondering van artikel 126, treedt in werking op 30 juni 2017."}],"actor":{"text":"Tenderers pricing options in a public tender.","evidenceIds":["e3"]},"action":{"text":"Put options in a separate part of the tender, meet the minimum requirements of required options, and attach no price supplement to free or permitted options in a price-only award.","evidenceIds":["e1","e2","e3","e5"]},"conditions":[{"text":"A required option that fails the minimum requirements makes the base tender substantially irregular too; a permitted option that fails them does not.","evidenceIds":["e1","e4"]}],"limitations":["Research batch P1-110 (packages on source flemish-lez-annex-gazette-2017-05-09). That archived Official Gazette edition of 9 May 2017 is registered as the Flemish low-emission-zone annex, but the assigned passages are the Report to the King on the royal decree of 18 April 2017 on the award of public contracts in the classic sectors; the LEZ annex itself was not part of these passages.","The Report to the King is explanatory, not binding, and explains the 2017 original wording. The operative wording quoted as context comes from the Justel consolidated Dutch text of the decree (no version dates in the archive); amendments after 2017 and the wording in force for a given contract notice were not verified beyond what the consolidated text shows.","Applies only to public contracts within the classic-sector award rules (contracting authority, procedure and estimated value of the specific tender decide); private works for private clients are outside it. The contract documents of each tender can deviate where the decree allows. Not legal advice.","Report passage p-cfe9eaf5af3ebbd5f0cdfb07; operative text p-e5b32ba2f098e43d29a5b0b5."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e6"],"note":"Start of the Royal Decree of 18 April 2017 on awarding public contracts (Art. 133). The quoted parts carry no amendment marker in the archived consolidation. Under Art. 131 the decree applies to contracts published, or for which tenders are invited, from that date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8d699a05-4cbb-4b5b-b043-57811aca4c8e

- inputSha256: `8642a1cebfaa5c5b63cc481018effb2b528d73f84f488cadfcfb9f4f6ff64d00`
- dependencyDigests: `{}`
- passages: flemish-lez-annex-gazette-2017-05-09/p-fa84dbb76f5018cdb458cdb7 (context), flemish-lez-annex-gazette-2017-05-09/p-27051a7527239ce6572d4fc8 (cited), flemish-lez-annex-gazette-2017-05-09/p-768208048036857c46665923 (cited), flemish-lez-annex-gazette-2017-05-09/p-50e829ef0c59987cc964af58 (cited), flemish-lez-annex-gazette-2017-05-09/p-065273c38984cff16b50b61c (context), flemish-lez-annex-gazette-2017-05-09/p-25d8b57b78fe783c12fca593 (cited), flemish-lez-annex-gazette-2017-05-09/p-7e118850de06db6f3f36bf95 (context), public-procurement-award-royal-decree-2017-04-18/p-fcf5b45a82d29e2e529e5cdc (context), public-procurement-award-royal-decree-2017-04-18/p-192d808ca745b0c4706b5b08 (cited), public-procurement-award-royal-decree-2017-04-18/p-552e2b0f3068709d0ce9e77e (cited), public-procurement-award-royal-decree-2017-04-18/p-7e3b8c2acc112715b69d320d (context), public-procurement-award-royal-decree-2017-04-18/p-75eaaf94e46e3ca9e5eb684e (cited), public-procurement-award-royal-decree-2017-04-18/p-bd3872d580ca33f148430de1 (context), public-procurement-act-2016/p-83af246847663cbd56876e01 (context), public-procurement-act-2016/p-a87745043ee071a5a07da9ba (cited), public-procurement-act-2016/p-199e7ee7728e013c1e9386d0 (context), public-procurement-award-royal-decree-2017-04-18/p-bd5f373e33eabc4f9caef8d0 (context), public-procurement-award-royal-decree-2017-04-18/p-9f3d2d98d91bc5050790b0f1 (cited), public-procurement-award-royal-decree-2017-04-18/p-044948be79411f54376923de (context), public-procurement-award-royal-decree-2017-04-18/p-d960735d9bbfe41437723566 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8d699a05-4cbb-4b5b-b043-57811aca4c8e","kind":"obligation","title":"Public contracts, abnormally low or high prices or costs (royal decree of 18 April 2017 on award in the classic sectors, art. 36 §§ 1-2, and Report to the King): where the price or cost examination shows prices or costs that seem abnormally low or high, the contracting authority questions the tenderer, who must justify in writing the composition of the price or cost within twelve days unless the invitation sets a longer period, including justification of compliance with the environmental, social and labour law obligations of art. 7, first paragraph, of the Act of 17 June 2016 (welfare, wages and social security), and bears the burden of proving it sent the justification; the Report to the King (explanatory) gives examples (wage costs, social contributions, a global prevention plan, decent lodging not on the site, working time, explaining a subcontractor's price) and treats a bare confirmation or vague justification as insufficient; unless the contract documents provide otherwise, not in the negotiated procedures of § 6 for works below EUR 500,000, and not for low-value contracts","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-27051a7527239ce6572d4fc8","quote":"l’examen des prix est obligatoire, indépendamment de la base sur"},{"id":"e2","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-768208048036857c46665923","quote":"soumissionnaire dispose d’un délai de douze jours pour se justifier."},{"id":"e3","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-768208048036857c46665923","quote":"produire des justifications ayant trait au respect des règles en matière"},{"id":"e4","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-50e829ef0c59987cc964af58","quote":"calcul des coûts salariaux, le paiement correct des cotisations sociales"},{"id":"e5","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-50e829ef0c59987cc964af58","quote":"ou l’existence d’un plan global de prévention (lorsqu’il en faut un)"},{"id":"e6","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-50e829ef0c59987cc964af58","quote":"peuvent être cités les conditions de logement respectueuses (pas sur le"},{"id":"e7","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-50e829ef0c59987cc964af58","quote":"son prix. Une explication du prix du sous-traitant est alors nécessaire."},{"id":"e8","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-25d8b57b78fe783c12fca593","quote":"comme insuffisantes la simple confirmation du prix sans explication, la"},{"id":"e9","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-192d808ca745b0c4706b5b08","quote":"binnen een termijn van twaalf dagen, tenzij de uitnodiging een langere termijn bepaalt"},{"id":"e10","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-192d808ca745b0c4706b5b08","quote":"De inschrijver draagt de bewijslast van de verzending van de verantwoording."},{"id":"e11","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-192d808ca745b0c4706b5b08","quote":"met inbegrip van de verplichtingen die van toepassing zijn op het vlak van welzijn, lonen en sociale zekerheid."},{"id":"e12","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-192d808ca745b0c4706b5b08","quote":"Indien uit het prijs- of kostenonderzoek overeenkomstig artikel 35 blijkt dat er prijzen of kosten worden aangeboden die abnormaal laag of hoog lijken, voert de aanbestedende overheid een bevraging van deze laatste uit."},{"id":"e13","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-192d808ca745b0c4706b5b08","quote":"verzoekt de aanbestedende overheid de inschrijver om de nodige schriftelijke verantwoording over de samenstelling van de abnormaal geachte prijs of kost te verstrekken"},{"id":"e14","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-192d808ca745b0c4706b5b08","quote":"verzoekt de aanbestedende overheid de inschrijver om de schriftelijke verantwoordingen over te maken inzake de eerbiediging van de verplichtingen bedoeld in artikel 7, eerste lid, van de wet"},{"id":"e15","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-192d808ca745b0c4706b5b08","quote":"De aanbestedende overheid is er echter niet toe gehouden om verantwoordingen te vragen voor prijzen voor verwaarloosbare posten."},{"id":"e16","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-192d808ca745b0c4706b5b08","quote":"kan de aanbestedende overheid, mits uitdrukkelijk gemotiveerde bepaling in de opdrachtdocumenten, in een kortere termijn voorzien."},{"id":"e17","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-192d808ca745b0c4706b5b08","quote":"Zo nodig ondervraagt de aanbestedende overheid de inschrijver opnieuw. Dit gebeurt schriftelijk. In dit geval kan de termijn van twaalf dagen worden ingekort."},{"id":"e18","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-75eaaf94e46e3ca9e5eb684e","quote":"Dit besluit is uitsluitend toepasselijk op de overheidsopdrachten die onder het toepassingsgebied van titel 2 van de wet vallen."},{"id":"e19","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-75eaaf94e46e3ca9e5eb684e","quote":"Overeenkomstig artikel 92 van de wet zijn alleen de artikelen 6, 7 en 124 van dit besluit van toepassing op de in hoofdstuk 7 van titel 2 van de wet bedoelde overheidsopdrachten van beperkte waarde."},{"id":"e20","sourceId":"public-procurement-act-2016","passageId":"p-a87745043ee071a5a07da9ba","quote":"De overheidsopdrachten waarvan de geraamde waarde lager is dan 30.000 euro zijn uitsluitend onderworpen aan"},{"id":"e21","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-9f3d2d98d91bc5050790b0f1","quote":"Dit besluit, met uitzondering van artikel 126, treedt in werking op 30 juni 2017."},{"id":"e22","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-552e2b0f3068709d0ce9e77e","quote":"Behoudens andersluidende bepaling in de opdrachtdocumenten is het onderhavige artikel niet toepasselijk op de mededingingsprocedure met onderhandeling"},{"id":"e23","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-552e2b0f3068709d0ce9e77e","quote":"noch op de vereenvoudigde onderhandelingsprocedure met voorafgaande bekendmaking, noch op de onderhandelingsprocedure zonder voorafgaande bekendmaking"},{"id":"e24","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-552e2b0f3068709d0ce9e77e","quote":"dan wel een opdracht voor werken waarvan de geraamde waarde lager is dan 500.000 euro."},{"id":"e25","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-552e2b0f3068709d0ce9e77e","quote":"voor zover het een opdracht voor leveringen of diensten betreft waarvan de geraamde waarde lager is dan de drempels voor de Europese bekendmaking"}],"actor":{"text":"A tenderer (for example a construction company) whose price or cost the contracting authority considers abnormally low or high, and the contracting authority that questions it.","evidenceIds":["e12","e13"]},"action":{"text":"The contracting authority questions the tenderer; the tenderer answers in writing with the justification of the composition of the price or cost, including justification of compliance with the art. 7, first paragraph, obligations of the Act in environmental, social and labour law, including welfare, wages and social security.","evidenceIds":["e12","e13","e14","e3","e9","e11"]},"conditions":[{"text":"Only for public contracts within the scope of Title 2 of the Act of 17 June 2016 (classic sectors), art. 4 § 1 of the decree.","evidenceIds":["e18"]},{"text":"The inquiry is triggered where the price or cost examination under art. 35 shows prices or costs that seem abnormally low or high; the Report to the King (explanatory) adds that the examination of prices is mandatory whatever the award basis. The authority need not ask for justification of prices of negligible items, and may question the tenderer again in writing.","evidenceIds":["e12","e1","e15","e17"]},{"text":"According to the Report to the King (explanatory, not binding), the social-law justification may concern for example the calculation of wage costs, correct payment of social contributions, a global prevention plan where one is required, decent lodging (not on the site) and working time; where the tenderer relies on a subcontractor's price, that price must itself be explained; a bare confirmation of the price, or a confused, vague or imprecise justification, is regarded as insufficient. The decree itself requires only the written justification described in the action.","evidenceIds":["e4","e5","e6","e7","e8"]}],"exceptions":[{"text":"Unless the contract documents provide otherwise, art. 36 does not apply in the competitive procedure with negotiation, the simplified negotiated procedure with prior publication or the negotiated procedure without prior publication, for a works contract with an estimated value below EUR 500,000, or a supplies or services contract below the thresholds for European publication (art. 36 § 6).","evidenceIds":["e22","e23","e24","e25"]},{"text":"Low-value contracts (estimated value below EUR 30,000, art. 92 of the Act of 17 June 2016) are subject only to arts. 6, 7 and 124 of the decree, so art. 36 does not apply to them (art. 4 § 3).","evidenceIds":["e19","e20"]}],"timing":[{"text":"Twelve days to justify, unless the invitation sets a longer period; in the negotiated procedure without prior publication the contract documents may set a shorter period with express reasons, and a period for a renewed question may be shortened; the tenderer bears the burden of proving it sent the justification.","evidenceIds":["e2","e9","e10","e16","e17"]},{"text":"The decree, except art. 126, entered into force on 30 June 2017 (art. 133).","evidenceIds":["e21"]}],"quantities":[{"text":"Twelve days.","evidenceIds":["e2","e9"]}],"limitations":["Research batch P1-110 (packages on source flemish-lez-annex-gazette-2017-05-09). That archived Official Gazette edition of 9 May 2017 is registered as the Flemish low-emission-zone annex, but the assigned passages are the Report to the King on the royal decree of 18 April 2017 on the award of public contracts in the classic sectors; the LEZ annex itself was not part of these passages.","The Report to the King is explanatory, not binding, and explains the 2017 original wording. The operative wording quoted as context comes from the Justel consolidated Dutch text of the decree (no version dates in the archive); amendments after 2017 and the wording in force for a given contract notice were not verified beyond what the consolidated text shows.","Scope: art. 36 stands in Title 1, chapter 5 of the decree and covers works, supplies and services contracts within Title 2 of the Act of 17 June 2016 (art. 4 § 1); art. 4 § 2 (social and other specific services) and § 4 (appointment of a lawyer) are not relevant to works and not covered. The automatic inquiry for tenders at least fifteen percent below the average (art. 36 § 4) is lk-dd3dc444-744b-493e-bb82-4221acdd1193; the outcome of the inquiry is lk-fae204c6-f737-4ed5-b6c0-b7ca3dbe79c8; the § 6 exclusion is also lk-4bb0ca0d-63fe-48b4-ab75-47435e5b0e62. Private works for private clients are outside it. Not legal advice.","Report passages cited: p-27051a7527239ce6572d4fc8, p-768208048036857c46665923, p-50e829ef0c59987cc964af58, p-25d8b57b78fe783c12fca593; operative text p-192d808ca745b0c4706b5b08 and p-552e2b0f3068709d0ce9e77e (art. 36 §§ 1, 2 and 6), p-75eaaf94e46e3ca9e5eb684e (art. 4), p-9f3d2d98d91bc5050790b0f1 (art. 133); Act of 17 June 2016 art. 92 (p-a87745043ee071a5a07da9ba).","Transition: the decree entered into force on 30 June 2017 (art. 133); art. 131 brings the provisions of the Act not yet in force into force on that date for contracts published, or for which tenders are invited, from that date. Contracts published earlier fell under the royal decree of 15 July 2011 (repealed by art. 127 except chapter 10); which rules govern such a contract was not researched.","Negative scenario: a works contract with an estimated value of EUR 300,000 awarded by negotiated procedure without prior publication, whose contract documents do not apply art. 36, does not oblige the authority to run this inquiry (§ 6), although the Report notes that general principles on abnormal prices still apply; a contract below EUR 30,000 is outside art. 36 altogether (art. 4 § 3).","LR5 improvement 2026-12-16: two blind Opus initial reviews (run-lr5-opus-w10-931b-a and -b, package lp-931b0ad05d4c438eb9fc010f) found the § 6 exclusion only referenced and the Report's examples stated as content of the rule. The § 6 exclusion (procedures, EUR 500,000 works boundary, contract-document override) and the art. 4 § 3 low-value exclusion are now stated as exceptions with the operative text, the Report's examples and the insufficiency of a bare confirmation are attributed to the Report, the § 1 trigger, the negligible-items rule, the shorter periods and the entry into force are added from the operative text, and the title no longer limits the rule to works."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e21"],"note":"Start of the Royal Decree of 18 April 2017 on awarding public contracts (Art. 133). The quoted parts carry no amendment marker in the archived consolidation. Under Art. 131 the decree applies to contracts published, or for which tenders are invited, from that date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-945dc821-e21e-4d9e-a57f-d6aaa5e154d3

- inputSha256: `b933bbe77c19a06a25a36345cfc7f889eca4ef425b28ab001a65057d3e2859ab`
- dependencyDigests: `{}`
- passages: flemish-lez-annex-gazette-2017-05-09/p-e033ff3a78bbab69439c528f (context), flemish-lez-annex-gazette-2017-05-09/p-8d0a79ef8df813a3b235427f (cited), flemish-lez-annex-gazette-2017-05-09/p-36e690942c4c9f4da7d91f97 (context), public-procurement-award-royal-decree-2017-04-18/p-a45b6c5197432dda2f1bfa26 (cited), public-procurement-award-royal-decree-2017-04-18/p-7e1eff995420e17f4edc2de4 (cited), public-procurement-award-royal-decree-2017-04-18/p-f83a5ffc4f008b41a1c90a60 (context), public-procurement-award-royal-decree-2017-04-18/p-b5c0e98fdb7893931b1a52a4 (context), public-procurement-award-royal-decree-2017-04-18/p-bd5f373e33eabc4f9caef8d0 (context), public-procurement-award-royal-decree-2017-04-18/p-9f3d2d98d91bc5050790b0f1 (cited), public-procurement-award-royal-decree-2017-04-18/p-044948be79411f54376923de (context)

```json
{"schemaVersion":"1.2.0","id":"lk-945dc821-e21e-4d9e-a57f-d6aaa5e154d3","kind":"obligation","title":"Public tenders, signature of electronic tenders (royal decree of 18 April 2017, arts. 42-43, and Report to the King): the tender and its annexes are signed globally on the deposit report generated by the e-procurement platform, which must be signed with a qualified electronic signature unless the contract documents provide otherwise; a modification or withdrawal after signature needs a new deposit report signed the same way, and if that report lacks the required signature the modification or withdrawal (not the tender itself) is null","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-8d0a79ef8df813a3b235427f","quote":"signé par le biais d’une signature électronique qualifiée. Le pouvoir"},{"id":"e2","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-8d0a79ef8df813a3b235427f","quote":"qu’à la modification ou au retrait et non à l’offre elle-même."},{"id":"e3","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-7e1eff995420e17f4edc2de4","quote":"moet het in artikel 42 bedoelde indieningsrapport ondertekend worden door middel van een gekwalificeerde elektronische handtekening."},{"id":"e4","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-7e1eff995420e17f4edc2de4","quote":"Deze nietigheid slaat slechts op de wijzigingen of de intrekking en niet op de offerte zelf."},{"id":"e5","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-a45b6c5197432dda2f1bfa26","quote":"Deze documenten worden op een globale manier ondertekend op het erbij horende indieningsrapport."},{"id":"e6","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-7e1eff995420e17f4edc2de4","quote":"De intrekking moet onvoorwaardelijk zijn."},{"id":"e7","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-9f3d2d98d91bc5050790b0f1","quote":"Dit besluit, met uitzondering van artikel 126, treedt in werking op 30 juni 2017."}],"actor":{"text":"Tenderers submitting tenders electronically, for example construction companies using the federal e-procurement platform.","evidenceIds":["e3","e5"]},"action":{"text":"Sign the deposit report with a qualified electronic signature (unless the documents allow another form), and sign a new deposit report the same way for any later modification or (unconditional) withdrawal.","evidenceIds":["e1","e3","e5","e6"]},"exceptions":[{"text":"An unsigned deposit report for a modification or withdrawal makes only that modification or withdrawal null, not the tender.","evidenceIds":["e2","e4"]}],"limitations":["Research batch P1-110 (packages on source flemish-lez-annex-gazette-2017-05-09). That archived Official Gazette edition of 9 May 2017 is registered as the Flemish low-emission-zone annex, but the assigned passages are the Report to the King on the royal decree of 18 April 2017 on the award of public contracts in the classic sectors; the LEZ annex itself was not part of these passages.","The Report to the King is explanatory, not binding, and explains the 2017 original wording. The operative wording quoted as context comes from the Justel consolidated Dutch text of the decree (no version dates in the archive); amendments after 2017 and the wording in force for a given contract notice were not verified beyond what the consolidated text shows.","Applies only to public contracts within the classic-sector award rules (contracting authority, procedure and estimated value of the specific tender decide); private works for private clients are outside it. The contract documents of each tender can deviate where the decree allows. Not legal advice.","Report passage p-8d0a79ef8df813a3b235427f; operative text p-a45b6c5197432dda2f1bfa26 (art. 42), p-7e1eff995420e17f4edc2de4 (art. 43). The Report passages on art. 42 (p-9d515201f7317f35c8f18995, p-0f59776cc03911ddd4e5fb9f) were read but not quoted."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e7"],"note":"Start of the Royal Decree of 18 April 2017 on awarding public contracts (Art. 133). The quoted parts carry no amendment marker in the archived consolidation. Under Art. 131 the decree applies to contracts published, or for which tenders are invited, from that date. Until 17 October 2018 or 31 December 2019, depending on the authority, contracting authorities could still opt out of electronic means (Arts. 128 and 129)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-chain-liability-page p-2f76486c71fe7b3b3a3dc66e (cited by lk-2661e5c8-284c-4221-b5c9-821a9f479f04, lk-4f9e9e77-ed06-4b7b-91c6-f600c7b2609e)

```text
Uw rechtstreekse (onder)aannemer behoort tot een van de risicosectoren
Die risicosectoren zijn:
De bouwsector (werken in onroerende staat, levering van stortklaar beton);
De schoonmaaksector;
De vleessector (slachten, snijden, vleesbereiding);
Pakketbezorgers in opdracht van postdiensten (open definitie) .
Voldoe aan twee voorwaarden om aansprakelijkheid uit te sluiten:
In het bezit zijn van een schriftelijke verklaring waarin uw rechtstreekse (onder)aannemer bevestigt dat deze geen illegaal verblijvende derdelanders als werknemer of zelfstandige tewerkstelt of zal tewerkstellen;
Voldoen aan de zorgvuldigheidsplicht.
```

### flemish-chain-liability-page p-a238f423b0536478a5aa5230 (cited by lk-2661e5c8-284c-4221-b5c9-821a9f479f04, lk-4f9e9e77-ed06-4b7b-91c6-f600c7b2609e)

```text
Uw rechtstreekse (onder)aannemer behoort niet tot een van de risicosectoren
Voldoe aan één voorwaarde om aansprakelijkheid uit te sluiten:
In het bezit zijn van een schriftelijke verklaring waarin uw rechtstreekse (onder)aannemer bevestigt dat deze geen illegaal verblijvende derdelanders als werknemer of zelfstandige tewerkstelt of zal tewerkstellen.
De zorgvuldigheidsplicht is hier niet van toepassing.
De zorgvuldigheidsplicht is niet van toepassing wanneer:
de werken in de bouw- of schoonmaaksector minder dan 30.000 euro (excl. btw) bedragen én worden uitgevoerd door een aannemer zonder onderaannemer, of;
de werken in de bouw- of schoonmaaksector minder dan 5.000 euro (excl. btw) bedragen én er slechts één onderaannemer is;
de pakketbezorger een tachograafplichtig voertuig gebruikt (voor vervoer van pakketten tot maximaal 31,5 kg).
```

### flemish-chain-liability-page p-433c767615bfc25c251aabfd (context by lk-2661e5c8-284c-4221-b5c9-821a9f479f04, lk-4f9e9e77-ed06-4b7b-91c6-f600c7b2609e)

```text
Voldoen aan zorgvuldigheidsplicht
Naast een schriftelijke verklaring moet u ook voldoen aan de zorgvuldigheidsplicht om uw aansprakelijkheid te vermijden. Dat houdt in dat u een aantal documenten moet laten aanbrengen door uw rechtstreekse (onder)aannemer. Deze documenten tonen aan dat uw rechtstreekse (onder)aannemer geen illegaal verblijvende derdelanders als werknemer of als zelfstandige tewerkstelt. Afhankelijk van de tewerkstellingssituatie vraagt u telkens andere documenten op.
Volg daarvoor deze stappen.
Stap 1
```

### flemish-chain-liability-page p-d585e418e35e2c84c2c4023e (context by lk-2661e5c8-284c-4221-b5c9-821a9f479f04, lk-4f9e9e77-ed06-4b7b-91c6-f600c7b2609e)

```text
Ga na of u (on)rechtstreeks betrokken bent bij activiteiten in het Vlaamse Gewest
Deze regelgeving is van toepassing op alle ondernemingen, zowel Belgisch als buitenlands, die rechtstreeks of onrechtstreeks betrokken zijn bij activiteiten die uitgevoerd worden in het Vlaamse Gewest (open definitie) .
Stap 2
```

### flemish-chain-liability-page p-ef676b2ea64de4f81607ef58 (cited by lk-2661e5c8-284c-4221-b5c9-821a9f479f04, lk-4f9e9e77-ed06-4b7b-91c6-f600c7b2609e)

```text
Ga na of uw rechtstreekse (onder)aannemer actief is in een risicosector
De risicosectoren zijn:
Bouwsector (werken in onroerende staat, levering van stortklaar beton);
Schoonmaaksector;
Vleessector (slachten, uitsnijden, vleesbereiding);
Pakketbezorgers in opdracht van postdiensten (open definitie) .
Opgelet! De zorgvuldigheidsplicht is niet van toepassing wanneer:
de werken in de bouw- of schoonmaaksector minder dan 30.000 euro (excl. btw) bedragen én worden uitgevoerd door een aannemer zonder onderaannemer, of;
de werken in de bouw- of schoonmaaksector minder dan 5.000 euro (excl. btw) bedragen én er slechts één onderaannemer is.
de pakketbezorger een tachograafplichtig voertuig gebruikt (voor vervoer van pakketten tot maximaal 31,5 kg).
Lees meer over het toepassingsgebied van de bouw-, schoonmaak- en vleessectoropent in nieuw venster
Lees meer over het toepassingsgebied van de bouw-, schoonmaak- en vleessectorLees meer over het toepassingsgebied van de bouw-, schoonmaak- en vleessector
Lees meer over het toepassingsgebied voor pakketbezorgers in opdracht van postdienstenopent in nieuw venster
Lees meer over het toepassingsgebied voor pakketbezorgers in opdracht van postdienstenLees meer over het toepassingsgebied voor pakketbezorgers in opdracht van postdiensten
Stap 3
```

### flemish-chain-liability-page p-d7d5f3c68138073aadf9aa48 (context by lk-2661e5c8-284c-4221-b5c9-821a9f479f04, lk-4f9e9e77-ed06-4b7b-91c6-f600c7b2609e)

```text
Ga na of uw rechtstreekse (onder)aannemer derdelanders tewerkstelt
Derdelanders zijn personen met een nationaliteit van buiten de EER en Zwitserland. Wanneer zij als werknemer of zelfstandige activiteiten verrichten in Vlaanderen, moet worden nagegaan of ze hier (il)legaal verblijven.
Stap 4
```

### flemish-foreign-workers-government-decree-2018 p-77d8f49baec78312743d6538 (cited by lk-2661e5c8-284c-4221-b5c9-821a9f479f04, lk-4f9e9e77-ed06-4b7b-91c6-f600c7b2609e, lk-cceced12-5043-4f13-8c67-58632b23ab63, lk-63e7d908-4aab-472d-a92b-fd156b86a1a9, lk-b3b8422c-4edf-4698-9e51-db878f51130a)

```text
Om aan te tonen dat de voorwaarde, vermeld in artikel 12/4, §1, tweede lid, 2°, van de wet van 30 april 1999, is vervuld, laten de opdrachtgever, de aannemer en de intermediaire aannemer de volgende gegevens aanbrengen door de rechtstreekse aannemer of onderaannemer, die behoort tot de risicosectoren:
1° in geval van de dienstverrichting, vermeld in artikel 16, § 2, eerste lid, 2°, van dit besluit, of artikel 2, § 2, 5°, van het besluit van de Vlaamse Regering van 17 december 2021 tot uitvoering van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen:
a) het bewijs van het recht op verblijf of de verblijfsvergunning van meer dan drie maanden in de lidstaat van de Europese Economische ruimte of de Zwitserse bondsstaat waar de voormelde onderdanen van derde landen verblijven;
b) het bewijs van de inschrijving in het Limosakadaster als de activiteiten kaderen binnen een detachering binnen het toepassingsgebied, vermeld in artikel 138 van de programmawet (I) van 27 december 2006;
c) het bewijs van het document dat is afgegeven door de buitenlandse instelling, en dat verklaart dat de socialezekerheidswetgeving van dat land van toepassing blijft tijdens de tewerkstelling op het Belgische grondgebied;
2° in geval van de tewerkstelling bij een werkgever die in België gevestigd is of bij een gebruiker van een dienstverrichting die in België gevestigd is van onderdanen van derde landen voor wie een toelating tot arbeid vereist is, of, in geval van een zelfstandige beroepsactiviteit waarvoor een beroepskaart vereist is met toepassing van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen en de uitvoeringsbesluiten ervan, worden de volgende gegevens aangebracht door de rechtstreekse aannemer of onderaannemer, die behoort tot de risicosectoren:
a) het bewijs van het wettig verblijf;
b) het bewijs van een geldige Belgische toelating tot arbeid of beroepskaart van de voormelde onderdanen van derde landen;
c) in voorkomend geval, het bewijs van onmiddellijke aangifte van tewerkstelling van de onderdanen van derde landen als vermeld in het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, of het bewijs van de inschrijving in het Limosakadaster als de activiteiten kaderen binnen een detachering binnen het toepassingsgebied, vermeld in artikel 138 van de programmawet (I) van 27 december 2006.
In het geval het document, vermeld in het eerste lid, 1°, c), niet aanwezig is bij de aanvang van de dienstverrichting, vermeld in het eerste lid, 1°, volstaat het dat het ontvangstbewijs van de aanvraag van het document, vermeld in het eerste lid, 1°, c), aangebracht wordt door de rechtstreekse aannemer of onderaannemer.
```

### flemish-foreign-workers-government-decree-2018 p-d2d85550f04da41c7c3c66ad (cited by lk-2661e5c8-284c-4221-b5c9-821a9f479f04, lk-4f9e9e77-ed06-4b7b-91c6-f600c7b2609e, lk-cceced12-5043-4f13-8c67-58632b23ab63, lk-63e7d908-4aab-472d-a92b-fd156b86a1a9, lk-b3b8422c-4edf-4698-9e51-db878f51130a)

```text
Met toepassing van artikel 12/4, §1, tweede lid, 2°, van de wet van 30 april 1999, worden de volgende sectoren en activiteiten beschouwd als risicosectoren:
1° de werken, vermeld in artikel 30bis, §1, 1°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders die onderworpen zijn aan de aangifte, vermeld in artikel 30bis, §7, van de voormelde wet, en met behoud van de toepassing van de voorwaarden, vermeld in artikel 30bis, §9, van de voormelde wet en diens uitvoeringsbesluiten;
2° de activiteiten, vermeld in artikel 30ter van de voormelde wet, met uitzondering van de activiteiten, vermeld in artikel 1 van het koninklijk besluit van 7 november 1983 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor de bewakings- en/of toezichtsdiensten en tot vaststelling van het aantal leden ervan;
3° de activiteiten, vermeld in artikel 22, 2°, van de programmawet (I) van 26 december 2022;
4° de diensten van de pakketbezorgers, vermeld in artikel 2, 34°, van de wet van 26 januari 2018 betreffende de postdiensten, met uitzondering van de pakketdistributiediensten die verricht worden met een voertuig waarop het verplicht gebruik van een tachograaf en de naleving van de rij- en rusttijden van toepassing zijn conform verordening (EG) nr. 561/2006 van het Europees Parlement en de Raad van 15 maart 2006 tot harmonisatie van bepaalde voorschriften van sociale aard voor het wegvervoer, tot wijziging van Verordeningen (EEG) nr. 3821/85 en (EG) nr. 2135/98 van de Raad en tot intrekking van Verordening (EEG) nr. 3820/85 van de Raad.
Het Departement Werk, Economie, Wetenschap, Innovatie en Sociale Economie, vermeld in artikel 29/1, eerste lid, van het besluit van de Vlaamse Regering van 3 juni 2005 met betrekking tot de organisatie van de Vlaamse administratie, evalueert de lijst van sectoren en activiteiten, vermeld in het eerste lid, uiterlijk om de twee jaar.
```

### royal-decree-2007-12-27 p-247e9e1eca6f3df6fc129252 (context by lk-2661e5c8-284c-4221-b5c9-821a9f479f04, lk-4f9e9e77-ed06-4b7b-91c6-f600c7b2609e)

```text
§ 2. Onder einddatum van de werken wordt verstaan : de datum waarop de aanwezigheid van de aannemer en
de eventuele onderaannemers op de werf niet langer gerechtvaardigd is, omdat de bestelde werken zijn
beëindigd, het materiaal en de werknemers van de betrokken aannemer(s) zich niet langer gerechtvaardigd op
de werf bevinden en de werf is opgekuist.
Onder begindatum van de werken van een onderaannemer wordt verstaan : de datum waarop de
onderaannemer voor het eerst fysiek aanwezig is op de werf om met de uitvoering van het contract met de
aannemer een aanvang te nemen.
Onder einddatum van de werken van een onderaannemer wordt verstaan : de datum waarop de aanwezigheid
van de bedoelde onderaannemer op de werf niet langer gerechtvaardigd is omdat de bestelde werken zijn
beëindigd omdat de bestelde werken zijn beëindigd, het materiaal en de werknemers van de betrokken
aannemer(s) zich niet langer gerechtvaardigd op de werf bevinden en de werf is opgekuist.
----------
(1)<KB 2013-10-22/01, art. 3, 006; Inwerkingtreding : 01-11-2013>
(2)<KB 2013-12-21/07, art. 2, 007; Inwerkingtreding : 01-01-2014>
```

### royal-decree-2007-12-27 p-2846003fe10ab52a8ea7e457 (cited by lk-2661e5c8-284c-4221-b5c9-821a9f479f04, lk-4f9e9e77-ed06-4b7b-91c6-f600c7b2609e)

```text
Art. 31.Voormeld artikel 30bis, § 7, is niet van toepassing op de aannemers die geen beroep doen op een
onderaannemer, voor de werken waarvoor het totaal bedrag, exclusief de belasting over de toegevoegde
waarde, die aan hen zijn toevertrouwd, [1 lager is dan 30.000,00 EUR]1. [1 Artikel 30bis, § 7 is ook niet van
toepassing op aannemers die een beroep doen op één enkel onderaannemer voor de hen toevertrouwde
werkzaamheden waarvan het totale bedrag zonder belasting op de toegevoegde waarde lager is dan 5.000,00
EUR.]1
----------
(1)<KB 2013-12-21/07, art. 3, 007; Inwerkingtreding : 01-01-2014>
Pagina 7 van 9 Copyright Belgisch S taatsblad 18-02-2026
HOOFDSTUK VI. - Overgangsbepalingen.
```

### royal-decree-2007-12-27 p-51f7cd8e1176127c7ea6cd78 (context by lk-2661e5c8-284c-4221-b5c9-821a9f479f04, lk-4f9e9e77-ed06-4b7b-91c6-f600c7b2609e)

```text
Art. 32. In afwijking van artikel 3, § 1, en § 2, tweede lid, moeten de aannemers de aanvragen tot registratie
rechtstreeks bij de bevoegde registratiecommissie of bij de centrale registratiecommissie indienen tot en met de
laatste dag van het trimester binnen hetwelk het in die bepaling vermelde centraal informaticaplatform
operationeel is geworden.
```

### programme-act-2022-12-26 p-a7d96bbf0b5867d464604d0e (context by lk-2661e5c8-284c-4221-b5c9-821a9f479f04)

```text
Art. 21. Dit hoofdstuk treedt in werking de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt.
TITEL 4. - Werk
HOOFDSTUK 1. - Aanwezigheidsregistratie voor onderhouds- en/of reinigingsactiviteiten
Afdeling 1. - Definities
```

### programme-act-2022-12-26 p-c5fc14d2c5c093cce4712085 (cited by lk-2661e5c8-284c-4221-b5c9-821a9f479f04)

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

### programme-act-2022-12-26 p-b4dba33c250c01ca9294a416 (context by lk-2661e5c8-284c-4221-b5c9-821a9f479f04)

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

### social-security-act-1969 p-d256381376ae461ceb970f84 (context by lk-2661e5c8-284c-4221-b5c9-821a9f479f04)

```text
[9 De]9 aannemer die de in § 4, tweede lid, bedoelde storting niet verricht heeft, [9 is,]9 benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag.
[13 De opdrachtgever bedoeld in het eerste lid of de aannemer bedoeld in het tweede lid kan zijn verweermiddelen indienen binnen dertig dagen na de kennisgeving van de beslissing.
De Rijksdienst voor Sociale Zekerheid kan in functie van de elementen van het dossier een vermindering tot 20 procent van het oorspronkelijke bedrag van de bijslag verlenen.
De Rijksdienst voor Sociale Zekerheid kan gehele vrijstelling van de bijslag verlenen ingeval van overmacht of wanneer de opdrachtgever en de aannemer of de aannemer en de onderaannemer geen sociale schulden hebben op het ogenblik van de toepassing van de bijslag.
Het beroep tegen de beslissing van de Rijksdienst voor Sociale Zekerheid dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]13
§ 6. De vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap zijn onderling hoofdelijk aansprakelijk voor de betaling van de sommen die in uitvoering van dit artikel door de tijdelijke handelsvennootschap, de stille handelsvennootschap of de maatschap verschuldigd zijn.
§ 7. Alvorens de werken aan te vatten, moet de aannemer, op wie de opdrachtgever beroep heeft gedaan, volgens de door de Koning bepaalde modaliteiten, aan voormelde Rijksdienst alle juiste inlichtingen verstrekken die nodig zijn om de aard en de belangrijkheid van de werken te ramen en er de opdrachtgever en, in voorkomend geval, in welk stadium ook, de onderaannemers van te identificeren. Indien tijdens de uitvoering van de werken andere onderaannemers tussenkomen, moet deze aannemer voorafgaandelijk de voormelde Rijksdienst hiervan verwittigen.
Daartoe moet iedere onderaannemer die op zijn beurt een beroep doet op een andere onderaannemer, voorafgaandelijk de aannemer daarvan schriftelijk in kennis stellen en hem alle juiste inlichtingen verstrekken, zoals bepaald door de Koning, die nodig zijn om de voormelde Rijksdienst in te lichten.
[1 De aannemer licht de voormelde Rijksdienst in over de begin- en einddatum van de werken. De Koning bepaalt wat moet worden verstaan onder begin- en einddatum van de werken.]1
Op dezelfde wijze, wanneer de aan de voormelde Rijksdienst gemelde tussenkomst van een onderaannemer wordt afgezegd, licht de aannemer de voormelde Rijksdienst hiervan in [1 ...]1.
[7 Voor de toepassing van deze paragraaf, wordt met de aannemer gelijkgesteld :
a) iedere aannemer die zijn eigen opdrachtgever is, dat wil zeggen de in § 1, 1°, a) bedoelde werken zelf uitvoert of laat uitvoeren voor eigen rekening om daarna dat onroerend goed geheel of gedeeltelijk te vervreemden;
b) iedere aannemer [14 , met uitzondering van de Staat, de federale instellingen van openbaar nut, de Gewesten, de Gemeenschappen, de provincies, de gemeenten, de openbare instellingen van sociale zekerheid en andere publiekrechtelijke rechtspersonen die geen enkele economische activiteit uitoefenen,]14 die de in § 1, 1°, a), bedoelde werken voor eigen rekening uitvoert [14 , met uitzondering van de activiteiten van reiniging en/of onderhoud in de zin van artikel 1, § 1, zesde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comités en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat zijn in de zin van artikel 19, § 2, 2°, derde lid, van het Wetboek van de belasting over de toegevoegde waarde.]14;
c) voor de werken bedoeld in § 1, 1°, b), de persoon die een voorafgaande aangifte moet doen met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.]7
De voormelde Rijksdienst stelt een elektronische kopie van de ontvangen meldingen ter beschikking van de bevoegde diensten van de Federale overheidsdienst Financiën.
Deze meldingen worden ter beschikking gesteld van de inspectiediensten, bedoeld in [2 artikel 16, 1°, van het Sociaal Strafwetboek]2, die er om vragen.
§ 8. De aannemer of diegene die met hem wordt gelijkgesteld, die zich niet schikt naar de verplichtingen van § 7, eerste lid, is aan voormelde Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die niet aan de Rijksdienst werden gemeld. De som die bij de aannemer gevorderd wordt, wordt verminderd met het bedrag dat daadwerkelijk werd betaald aan de Rijksdienst door de onderaannemer met toepassing van de bepaling van het hierna volgende lid.
De onderaannemer die zich niet schikt naar de bepalingen van § 7, tweede lid, is aan de Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die hij heeft toevertrouwd aan zijn onderaannemer of aan zijn onderaannemers.
[1 ...]1
§ 9. [7 De Koning kan de toepassing van de §§ 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor geen beroep is gedaan op een onderaannemer.
```

### social-security-act-1969 p-424476065e5497d5fae724d0 (cited by lk-2661e5c8-284c-4221-b5c9-821a9f479f04)

```text
De Koning kan eveneens de toepassing van de §§ 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor er beroep is gedaan op één enkele onderaannemer.
De beperkingen bedoeld in het eerste en tweede lid zijn niet van toepassing op de werken bedoeld in § 1, 1°, b), die het voorwerp moeten zijn van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.
De Koning kan bepalen onder welke voorwaarden de som die verschuldigd is ingevolge § 8 kan worden verminderd of vrijstelling van betaling kan worden verleend.]7 [9 Het beroep tegen de beslissing inzake vermindering of vrijstelling dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]9
§ 10. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken uitsluitend voor privé-doeleinden laat uitvoeren.
§ 11. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 1798 van het Burgerlijk Wetboek bedoelde rechtstreekse vordering [3 ...]3.
----------
(1)<W 2009-12-23/04, art. 67, 039; Inwerkingtreding : 01-04-2014, zie KB 2014-02-11/05, art. 18, L1>
(2)<W 2010-06-06/06, art. 51, 041; Inwerkingtreding : 01-07-2011>
(3)<W 2013-05-27/15, art. 47, 047; Inwerkingtreding : 01-08-2013>
(4)<W 2011-11-07/02, art. 19, 043; Inwerkingtreding : 01-09-2012>
(5)<W 2012-03-29/08, art. 61, 044; Inwerkingtreding : 16-04-2012>
(6)<W 2012-12-27/06, art. 38, 046; Inwerkingtreding : 10-01-2013>
(7)<W 2013-12-08/07, art. 2, 049; Inwerkingtreding : 01-01-2014>
(8)<W 2015-08-10/03, art. 18, 057; Inwerkingtreding : 28-08-2015>
(9)<W 2015-07-20/13, art. 7, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>
(10)<W 2016-12-01/22, art. 3, 065; Inwerkingtreding : 01-01-2017>
(11)<W 2018-12-21/49, art. 45, 072; Inwerkingtreding : 01-04-2019>
(12)<W 2019-04-13/09, art. 125, 075; Inwerkingtreding : 01-01-2020>
(13)<W 2022-02-28/04, art. 20, 081; Inwerkingtreding : 12-11-2020>
(14)<W 2024-05-15/19, art. 205, 092; Inwerkingtreding : 01-04-2022>
```

### social-security-act-1969 p-1cb965b4c927929995ec5798 (context by lk-2661e5c8-284c-4221-b5c9-821a9f479f04)

```text
Art. 30bis TOEKOMSTIG RECHT.
<W 2007-04-27/35, art. 55, 031; Inwerkingtreding : 01-01-2008> § 1. Voor de toepassing van dit artikel wordt verstaan onder :
1° [7 werken :
a) de werkzaamheden die zijn vermeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de [11 toegevoegde waarde en de levering van stortklaar beton als bedoeld in artikel 1, a, vierde lid, achtentwintigste streepje, van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal leden ervan, met uitzondering van de volgende werkzaamheden :
1) teelt van granen (met uitzondering van rijst), peulgewassen en oliehoudende zaden;
2) teelt van rijst;
3) teelt van groenten, meloenen en wortel- en knolgewassen;
4) teelt van suikerriet;
5) teelt van tabak;
6) teelt van vezelgewassen;
7) teelt van bloemen;
8) teelt van andere eenjarige gewassen;
9) teelt van druiven;
10) teelt van tropisch en subtropisch fruit;
11) teelt van citrusvruchten;
12) teelt van pit- en steenvruchten;
13) teelt van andere boomvruchten, kleinfruit en noten;
14) teelt van oliehoudende vruchten;
15) teelt van gewassen bestemd voor de vervaardiging van dranken;
16) teelt van specerijgewassen en van aromatische en medicinale gewassen;
```

### foreign-workers-act-1999 p-ac4635f9c9cf11d58d29efa7 (context by lk-2661e5c8-284c-4221-b5c9-821a9f479f04, lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882)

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

### foreign-workers-act-1999 p-8c702c801b37e52b62548619 (cited by lk-2661e5c8-284c-4221-b5c9-821a9f479f04, lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882; excerpt; retrieve the complete passage with source.passages)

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

### foreign-workers-act-1999 p-17de30dafa592b7fe1c5fd10 (cited by lk-2661e5c8-284c-4221-b5c9-821a9f479f04, lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882; excerpt; retrieve the complete passage with source.passages)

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

### flemish-foreign-workers-amendment-2026-09-04 p-9947f33c55b16efd6543dbf0 (cited by lk-2661e5c8-284c-4221-b5c9-821a9f479f04, lk-b3b8422c-4edf-4698-9e51-db878f51130a)

```text
In artikel 79/1 van het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, ingevoegd bij het besluit van de Vlaamse Regering van 26 april 2024 en gewijzigd bij het besluit van de Vlaamse Regering van 24 oktober 2025, worden de volgende wijzigingen aangebracht:
1° het eerste lid, punt 1° wordt vervangen door wat volgt:
“1° in geval van de dienstverrichting, vermeld in artikel 16, § 2, eerste lid, 2°, van dit besluit, of artikel 2, § 2, 5°, van het besluit van de Vlaamse Regering van 17 december 2021 tot uitvoering van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen:
a) het bewijs van het recht op verblijf of de verblijfsvergunning van meer dan drie maanden in de lidstaat van de Europese Economische ruimte of de Zwitserse bondsstaat waar de voormelde onderdanen van derde landen verblijven;
b) het bewijs van de inschrijving in het Limosakadaster als de activiteiten kaderen binnen een detachering binnen het toepassingsgebied, vermeld in artikel 138 van de programmawet (I) van 27 december 2006;
c) het bewijs van het document dat is afgegeven door de buitenlandse instelling, en dat verklaart dat de socialezekerheidswetgeving van dat land van toepassing blijft tijdens de tewerkstelling op het Belgische grondgebied;”;
2° het eerste lid, punt 2° wordt vervangen door wat volgt:
“2° in geval van de tewerkstelling bij een werkgever die in België gevestigd is of bij een gebruiker van een dienstverrichting die in België gevestigd is van onderdanen van derde landen voor wie een toelating tot arbeid vereist is, of, in geval van een zelfstandige beroepsactiviteit waarvoor een beroepskaart vereist is met toepassing van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen en de uitvoeringsbesluiten ervan, worden de volgende gegevens aangebracht door de rechtstreekse aannemer of onderaannemer, die behoort tot de risicosectoren:
a) het bewijs van het wettig verblijf;
b) het bewijs van een geldige Belgische toelating tot arbeid of beroepskaart van de voormelde onderdanen van derde landen;
c) in voorkomend geval, het bewijs van onmiddellijke aangifte van tewerkstelling van de onderdanen van derde landen als vermeld in het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, of het bewijs van de inschrijving in het Limosakadaster als de activiteiten kaderen binnen een detachering binnen het toepassingsgebied, vermeld in artikel 138 van de programmawet (I) van 27 december 2006.”;
3° in het tweede lid, wordt het letterpunt “d)” telkens vervangen door het letterpunt “c)”.
```

### flemish-foreign-workers-amendment-2026-09-04 p-3bf9b0d4b847b8a67d89ca2b (cited by lk-2661e5c8-284c-4221-b5c9-821a9f479f04, lk-b3b8422c-4edf-4698-9e51-db878f51130a)

```text
In artikel 79/3, eerste lid, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 24 oktober 2025, worden de volgende wijzigingen aangebracht:
1° aan punt 1° wordt de zinsnede “die onderworpen zijn aan de aangifte, vermeld in artikel 30bis, §7, van de voormelde wet, en met behoud van de toepassing van de voorwaarden, vermeld in artikel 30bis, §9, van de voormelde wet en diens uitvoeringsbesluiten” toegevoegd;
2° aan punt 4° wordt de zinsnede “, met uitzondering van de pakketdistributiediensten die verricht worden met een voertuig waarop het verplicht gebruik van een tachograaf en de naleving van de rij- en rusttijden van toepassing zijn conform verordening (EG) nr. 561/2006 van het Europees Parlement en de Raad van 15 maart 2006 tot harmonisatie van bepaalde voorschriften van sociale aard voor het wegvervoer, tot wijziging van Verordeningen (EEG) nr. 3821/85 en (EG) nr. 2135/98 van de Raad en tot intrekking van Verordening (EEG) nr. 3820/85 van de Raad” toegevoegd.
```

### flemish-foreign-workers-amendment-2026-09-04 p-eb433e28e1afc5f13f6b8593 (context by lk-2661e5c8-284c-4221-b5c9-821a9f479f04)

```text
De Vlaamse minister, bevoegd voor werk, is belast met de uitvoering van dit besluit.
```

### flemish-foreign-workers-amendment-2025-10-24 p-1ff8ba31df6de1d43363d572 (cited by lk-2661e5c8-284c-4221-b5c9-821a9f479f04, lk-4f9e9e77-ed06-4b7b-91c6-f600c7b2609e, lk-5836ab96-944c-4f00-8da7-069544cccaee, lk-cceced12-5043-4f13-8c67-58632b23ab63, lk-63e7d908-4aab-472d-a92b-fd156b86a1a9)

```text
Artikel 79/2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 26 april 2024, wordt vervangen door wat volgt:
“Art. 79/2. De opdrachtgever, de aannemer en de intermediaire aannemer vragen de gegevens, vermeld in artikel 79/1, op bij hun rechtstreekse aannemer of onderaannemer en gaan na of die gegevens aanwezig zijn. Ze houden de gegevens, vermeld in artikel 79/1, ter beschikking van de sociale inspectiediensten.
Als de gegevens, vermeld in het eerste lid, niet aanwezig zijn na het verzoek om deze aan te brengen, meldt de opdrachtgever, de aannemer of de intermediaire aannemer dat aan de Vlaamse Sociale Inspectie, via het elektronische meldloket dat de Vlaamse Sociale Inspectie daarvoor ter beschikking stelt.
In het tweede lid wordt verstaan onder Vlaamse Sociale Inspectie: de sociaalrechtelijke inspecteurs, vermeld in artikel 2, §1, van het decreet houdende sociaalrechtelijk toezicht van 30 april 2004.
De opdrachtgever, de aannemer en de intermediaire aannemer kunnen zich voor de taken, vermeld in het eerste lid, laten bijstaan door een sociale dienstverrichter of erkend sociaal secretariaat als vermeld in artikel 31ter, §2, 1° en 2°, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.”.
```

### flemish-foreign-workers-amendment-2025-10-24 p-df35b6ce57769d8b2c0785d8 (cited by lk-2661e5c8-284c-4221-b5c9-821a9f479f04, lk-4f9e9e77-ed06-4b7b-91c6-f600c7b2609e, lk-5836ab96-944c-4f00-8da7-069544cccaee, lk-cceced12-5043-4f13-8c67-58632b23ab63, lk-63e7d908-4aab-472d-a92b-fd156b86a1a9)

```text
Aan hoofdstuk 11/1 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 26 april 2024, wordt een artikel 79/3 toegevoegd, dat luidt als volgt:
“Art. 79/3. Met toepassing van artikel 12/4, §1, tweede lid, 2°, van de wet van 30 april 1999, worden de volgende sectoren en activiteiten beschouwd als risicosectoren:
1° de werken, vermeld in artikel 30bis, §1, 1°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
2° de activiteiten, vermeld in artikel 30ter van de voormelde wet, met uitzondering van de activiteiten, vermeld in artikel 1 van het koninklijk besluit van 7 november 1983 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor de bewakings- en/of toezichtsdiensten en tot vaststelling van het aantal leden ervan;
3° de activiteiten, vermeld in artikel 22, 2°, van de programmawet (I) van 26 december 2022;
4° de diensten van de pakketbezorgers, vermeld in artikel 2, 34°, van de wet van 26 januari 2018 betreffende de postdiensten.
Het Departement Werk, Economie, Wetenschap, Innovatie en Sociale Economie, vermeld in artikel 29/1, eerste lid, van het besluit van de Vlaamse Regering van 3 juni 2005 met betrekking tot de organisatie van de Vlaamse administratie, evalueert de lijst van sectoren en activiteiten, vermeld in het eerste lid, uiterlijk om de twee jaar.”.
```

### flemish-foreign-workers-amendment-2025-10-24 p-24e2c76e5a7c6a910761d0bf (cited by lk-2661e5c8-284c-4221-b5c9-821a9f479f04, lk-4f9e9e77-ed06-4b7b-91c6-f600c7b2609e, lk-5836ab96-944c-4f00-8da7-069544cccaee, lk-cceced12-5043-4f13-8c67-58632b23ab63)

```text
Artikel 2 tot en met 5 van dit besluit treden in werking op 1 januari 2026.
```

### flemish-foreign-workers-amendment-2025-10-24 p-61192a52ebb98aa7acc054ab (context by lk-2661e5c8-284c-4221-b5c9-821a9f479f04, lk-5836ab96-944c-4f00-8da7-069544cccaee, lk-cceced12-5043-4f13-8c67-58632b23ab63)

```text
De Vlaamse minister, bevoegd voor werk, is belast met de uitvoering van dit besluit.
```

### flemish-chain-liability-page p-9bcaf61a978761fee51a94d9 (context by lk-4f9e9e77-ed06-4b7b-91c6-f600c7b2609e)

```text
Voorwaarden
Naargelang u een rechtstreekse of onrechtstreekse relatie hebt met uw (onder)aannemer (open definitie) , gelden er andere voorwaarden om aansprakelijk te kunnen worden gesteld. Weet dat u, ongeacht uw rol in de keten of uw (on)rechtstreekse relatie met uw (onder)aannemer, sowieso aansprakelijk bent als de inspectiediensten kunnen aantonen dat u vooraf op de hoogte was van de tewerkstelling van illegaal verblijvende derdelanders.
U hebt een onrechtstreekse relatie met de (onder)aannemer
U bent als opdrachtgever, hoofdaannemer of intermediaire aannemer enkel aansprakelijk als u vooraf op de hoogte was van de tewerkstelling van illegaal verblijvende derdelanders door uw onrechtstreekse (onder)aannemer. De inspectiediensten moeten dit aantonen.
U hebt een rechtstreekse relatie met uw (onder)aannemer
U bent als opdrachtgever, hoofdaannemer of intermediaire aannemer mogelijk aansprakelijk wanneer uw rechtstreekse (onder)aannemer illegaal verblijvende derdelanders tewerkstelt. Er zijn twee mogelijke situaties:
```

### flemish-chain-liability-page p-f96f22644bdd902bb6d1be4d (context by lk-4f9e9e77-ed06-4b7b-91c6-f600c7b2609e, lk-5836ab96-944c-4f00-8da7-069544cccaee)

```text
Bewaar de documenten tot vijf jaar na samenwerking
U houdt de documenten bij voor inzage door de inspectiediensten, en dit tot vijf jaar na de samenwerking.
Stap 7
```

### flemish-chain-liability-page p-8048b88b1fe9b1be568ec636 (cited by lk-4f9e9e77-ed06-4b7b-91c6-f600c7b2609e, lk-5836ab96-944c-4f00-8da7-069544cccaee)

```text
Meld ontbrekende, duidelijk vervalste of ongeldige documenten
Ontbreken bepaalde documenten of gaat het om duidelijk vervalste of ongeldige documenten? Neem dan contact op met uw (onder)aannemer om de correcte documenten te bezorgen.
Reageert uw (onder)aannemer niet op uw vraag? Meld dit dan bij de Vlaamse Sociale Inspectie via het meldloket. Enkel zo hebt u voldaan aan de zorgvuldigheidsplicht en kunt u niet langer aansprakelijk worden gesteld.
Voldoen aan de zorgvuldigheidsplicht is niet verplicht, maar wordt sterk aangeraden. Wanneer u erop vertrouwt dat uw (onder)aannemer geen inbreuken zal plegen, kunt u ervoor kiezen om niets op te vragen. U bent dan wel aansprakelijk als uw rechtstreekse (onder)aannemer wordt betrapt op het tewerkstellen van illegaal verblijvende derdelanders. In dat geval riskeert u een strafrechtelijke vervolging of een administratieve geldboete.
Voldoen aan de zorgvuldigheidsplicht heeft als voordeel dat u uw aansprakelijkheid vermijdt, de eerlijke concurrentie wordt bevorderd en u uw steentje bijdraagt in de strijd tegen illegale tewerkstelling.
```

### flemish-chain-liability-page p-e5daacee392cb0136b01ba6b (context by lk-4f9e9e77-ed06-4b7b-91c6-f600c7b2609e, lk-5836ab96-944c-4f00-8da7-069544cccaee)

```text
Meldloket
Om ontbrekende of duidelijk vervalst documenten te melden via het meldloket, moet u (1) de juiste gebruikersrechten hebben en (2) zich identificeren.
De juiste gebruikersrechten krijgt u via de toegangsbeheerder van uw onderneming. Hoe dat verloopt, leest u in deze handleiding.
U identificeert zich met itsme of uw eID in naam van uw onderneming en niet als natuurlijke persoon. Daarvoor gebruikt het meldloket gegevens van de Rijksdienst voor Sociale Zekerheid (RSZ). Is uw onderneming (nog) niet geregistreerd bij de RSZ? Dan moet u eerst de registratieprocedure doorlopen. Elke onderneming met een Belgisch KBO-nummer kan zich registreren bij de RSZ. Meer informatie over deze registratieprocedure vindt u op de website van de RSZ. Het is momenteel niet mogelijk om een sociale dienstverrichter een melding te laten doen in naam van uw onderneming.
Maak een melding opent in nieuw venster
Annuleer een melding opent in nieuw venster
Handleiding toegangsbeheer meldloket
Bekijk de instructievideo en ontdek hoe u correct een melding maakt.
Hebt u geen toegang tot het meldloket? Dan hebt u waarschijnlijk nog geen juiste gebruikersrechten. De toegangsbeheerder van uw onderneming kan u deze rechten geven. Raadpleeg daarvoor de handleiding.
Krijgt u een foutmelding wanneer u klikt op de link ‘Maak een melding’? Dan kan het helpen om de browser volledig af te sluiten en nadien nog eens te proberen.
Privacyverklaring meldloket
Lees de privacyverklaring om te weten hoe het meldloket uw persoonsgegevens verwerkt.
Het meldloket gebruiken als buitenlandse onderneming zonder Belgisch KBO-nummer
Om een melding te doen via het meldloket moet u zich identificeren, zodat uw aanmelding in naam van uw organisatie gebeurt (en niet als natuurlijke persoon). Daarvoor worden gegevens gebruikt van de Rijksdienst voor Sociale Zekerheid (RSZ).
Als buitenlandse onderneming zonder Belgisch KBO-nummer kunt u zich niet registreren bij de RSZ. U kunt het meldloket dan ook niet gebruiken.
Wilt u een inbreuk melden? Vraag dan een PDF-formulier aan bij de Vlaamse Sociale Inspectie via ketenaansprakelijkheid.wewis@vlaanderen.be(opent in uw e-mail applicatie). U vult vervolgens het PDF-formulier in en bezorgt het terug aan de Vlaamse Sociale Inspectie via e-mail. Pas dan hebt u voldaan aan de zorgvuldigheidsplicht en kunt u niet langer aansprakelijk worden gesteld.
Technische problemen of problemen met toegangsbeheer
Technische problemen: neem contact op met het contactcenter van Smals op 02 511 51 51 of via mail(opent in uw e-mail applicatie).
Problemen met toegangsbeheer: neem contact op met de Rijksdienst voor Sociale Zekerheid.
```

### flemish-chain-liability-tolerance-period-ends p-417a0569b52892b1dab493fd (cited by lk-4f9e9e77-ed06-4b7b-91c6-f600c7b2609e, lk-cceced12-5043-4f13-8c67-58632b23ab63)

```text
Gedoogperiode ketenaansprakelijkheid bij illegale tewerkstelling loopt af
Nieuwsbericht
•
26 juni 2026
Op 1 juli 2026 loopt de gedoogperiode voor ketenaansprakelijkheid bij illegale tewerkstelling af. Vanaf dan kunnen ondernemingen gesanctioneerd worden als ze niet aan de voorwaarden voldoen.
De sancties kunnen oplopen van een administratieve geldboete tot een strafrechtelijke vervolging. Ondernemingen kunnen deze sancties vermijden door aan de zorgvuldigheidsplicht te voldoen wanneer ze samenwerken met (onder)aannemers in de risicosectoren.
```

### flemish-chain-liability-tolerance-period-ends p-e1348218fa7fa61b9042e0b3 (cited by lk-4f9e9e77-ed06-4b7b-91c6-f600c7b2609e, lk-cceced12-5043-4f13-8c67-58632b23ab63)

```text
Ketenaansprakelijkheid bij illegale tewerkstelling sinds 1 januari 2026
Sinds 1 januari 2026 gelden er nieuwe regels over ketenaansprakelijkheid bij illegale tewerkstelling. Wanneer ondernemingen een beroep doen op een (onder)aannemer die derdelanders tewerkstelt in de Vlaamse bouw-, vlees- of schoonmaaksector of als pakketbezorger in opdracht van postdiensten, dan zijn ze mogelijk aansprakelijk wanneer deze derdelanders illegaal verblijven in België. Ondernemingen moeten een schriftelijke verklaring voorzien en aan de zorgvuldigheidsplicht voldoen om ketenaansprakelijkheid bij illegale tewerkstelling uit te sluiten.
Wanneer de gevraagde documentatie voor de zorgvuldigheidsplicht ontbreekt of duidelijk vervalst is, moeten ondernemingen dat melden bij het meldloket. Enkel zo voldoen ze aan de zorgvuldigheidsplicht en kunnen ze niet langer aansprakelijk worden gesteld.
```

### flemish-chain-liability-tolerance-period-ends p-99a7a43b7f2312bb13699388 (context by lk-4f9e9e77-ed06-4b7b-91c6-f600c7b2609e, lk-cceced12-5043-4f13-8c67-58632b23ab63)

```text
Meer info over ketenaansprakelijkheid
Ketenaansprakelijkheid bij illegale tewerkstelling
Ketenaansprakelijkheid bij illegale tewerkstellingKetenaansprakelijkheid bij illegale tewerkstelling
Sluit definitie
Zoekterm
Zoeken
ZOEKEN OP WERK & SOCIALE ECONOMIE
Er zijn geen resultaten gevonden voor uw zoekopdracht
Controleer de schrijfwijze van uw zoekopdracht
Probeer uw zoekopdracht anders te verwoorden
Sluiten
```

### foreign-workers-act-1999-recopy-2026-12 p-641e02ebc1b9fee0abafb6a3 (context by lk-4f9e9e77-ed06-4b7b-91c6-f600c7b2609e, lk-5836ab96-944c-4f00-8da7-069544cccaee, lk-cceced12-5043-4f13-8c67-58632b23ab63, lk-63e7d908-4aab-472d-a92b-fd156b86a1a9)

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

### foreign-workers-act-1999-recopy-2026-12 p-aa6658824a85dd3ab06c5467 (cited by lk-4f9e9e77-ed06-4b7b-91c6-f600c7b2609e, lk-5836ab96-944c-4f00-8da7-069544cccaee, lk-cceced12-5043-4f13-8c67-58632b23ab63, lk-63e7d908-4aab-472d-a92b-fd156b86a1a9; excerpt; retrieve the complete passage with source.passages)

```text
[... 1713 characters before]
andse onderdanen]3, pleegt, en als de opdrachtgever, voorafgaand aan de door hem gepleegde inbreuk, op de hoogte is van het feit dat zijn aannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. [3 Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.]3;
2° de opdrachtgever, binnen het kader van een onderaanneming, als de na zijn aannemer rechtstreeks of onrechtstreeks komende onderaannemer een inbreuk als vermeld in artikel 12/2 van deze wet, pleegt, en als de opdrachtgever, voorafgaand aan de door hem gepleegde inbreuk, op de hoogte is van het feit dat de na zijn aannemer rechtstreeks of onrechtstreeks komende onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de kennisgeving, vermeld in artikel 12/7 van deze wet, zijn.
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 31, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 11, 016; Inwerkingtreding : 01-01-2024>
(3)<DVR 2023-10-27/17, art. 6, 017; Inwerkingtreding : 01-01-2025>
Art. 12/4_VLAAMS_GEWEST. TOEKOMSTIG RECHT.
[1 § 1. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt [4 een opdrachtgever of]4 een aannemer, buiten het kader van een keten van onderaannemers, of een intermediaire aannemer, in het kader van een dergelijke keten, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als zijn rechtstreekse onderaannemer een inbreuk als vermeld in [3 artikel 12/1, § 1, en artikel 12/2 van deze wet en artikel 22, 1°, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt.
[3 In afwijking van het eerste lid worden [4 de opdrachtgever, de aannemer en de intermediaire aannemer]4 niet bestraft als aan al de volgende voorwaarden is voldaan:
1° [4 de opdrachtgever, de aannemer en de intermediaire aannemer]4 hebben een schriftelijke verklaring waarin hun rechtstreekse [4 aannemer of]4 onderaannemer bevestigt dat hij geen illegaal verblijvende onderdanen van derde landen tewerkstelt en zal tewerkstellen of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in België;
2° [4 als hun rechtstreekse aannemer of onderaannemer behoort tot de risicosectoren [5 of -activiteiten]5, passen de opdrachtgever, de aannemer en de intermediaire aannemer bij de aanstelling van hun rechtstreekse aannemer of onderaannemer de gepaste zorgvuldigheid toe om te voorkomen dat hun rechtstreekse aannemer of onderaannemer illegaal verblijvende onderdanen van derde landen tewerkstelt of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in België. [5 De Vlaamse Regering bepaalt, na advies van de SERV, de risicosectoren en -activiteiten. De Vlaamse Regering kan ook de toepasselijkheid van de zorgvuldigheidsplicht aan bijkomende voorwaarden onderwerpen.]5]4.
Om te voldoen aan de voorwaarde, vermeld in het tweede lid, 2°, laten [4 de opdrachtgever, de aannemer en de intermediaire aannemer]4 de volgende categorieën van gegevens aanbrengen door de rechtstreekse [4 aannemer of]4 onderaannemer:
1° de identificatie- en de contactgegevens van de rechtstreekse [4 aannemer of]4 onderaannemer;
2° de persoonlijke gegevens, de gegevens over de verblijfsrechtelijke situatie en de gegevens over de tewerkstelling van de buitenlandse werknemers en buitenlandse zelfstandigen van de rechtstreekse onderaannemer.
De Vlaamse Regering bepaalt de concrete gegevens die moeten worden aangebracht, overeenkomstig het derde lid, en de nadere modaliteiten van het opvragen ervan.
In het tweede en het derde lid wordt verstaan onder buitenlandse zelfstandigen: buitenlandse onderdanen als vermeld in artikel 2, 3°, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen, die een zelfstandige beroepsactiviteit uitoefenen als vermeld in artikel 2, 8°, van het voormelde decreet.]3
```

### foreign-workers-act-1999-recopy-2026-12 p-ba817bd23ce901aabde72907 (cited by lk-4f9e9e77-ed06-4b7b-91c6-f600c7b2609e, lk-5836ab96-944c-4f00-8da7-069544cccaee, lk-cceced12-5043-4f13-8c67-58632b23ab63, lk-63e7d908-4aab-472d-a92b-fd156b86a1a9)

```text
[3 Om te voldoen aan de voorwaarde, vermeld in het tweede lid, 2°, spreken [4 de opdrachtgever, de aannemer en de intermediaire aannemer]4 hun rechtstreekse onderaannemer aan als blijkt dat de gegevens, vermeld in het derde lid, niet aanwezig zijn en verzoeken zij hem om deze alsnog aan te brengen. Als de rechtstreekse [4 aannemer of]4 onderaannemer niet ingaat op het verzoek om de informatiegegevens aan te brengen, brengen de aannemer en de intermediaire aannemer de sociaalrechtelijk inspecteurs daarvan onmiddellijk op de hoogte [4 op de wijze die de Vlaamse Regering bepaalt]4.
[4 De opdrachtgever, de aannemer en de intermediaire aannemer]4 die voldoen aan de voorwaarden, vermeld in het tweede lid, 1° en 2°, en in het zesde lid, worden toch bestraft als ze voorafgaand aan de inbreuk, vermeld in het eerste lid, op de hoogte zijn van het feit dat hun rechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in België. Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.
De geldboete wordt vermenigvuldigd met het aantal buitenlandse onderdanen op wie de inbreuk betrekking heeft. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
[4 De opdrachtgever, de aannemer, de intermediaire aannemer en de rechtstreekse aannemer of onderaannemer treden elk op als verwerkingsverantwoordelijken als vermeld in artikel 4, 7), van verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming), voor de verwerking van de persoonsgegevens, vermeld in het derde lid, in het kader van de vervulling van de voorwaarde, vermeld in het eerste tot en met het derde lid]4.
De persoonsgegevens, vermeld in het derde lid, worden bewaard gedurende de noodzakelijke duur voor de doeleinden, vermeld in artikel 12/4, § 1, tweede, derde en zesde lid, van deze wet, met een maximale bewaartermijn die niet meer mag bedragen dan tien jaar na de beëindiging van de aanstelling van de [4 aannemer of]4 onderaannemer.]3
[4 Deze paragraaf is niet van toepassing op de opdrachtgever-natuurlijke persoon die een beroep doet op een aannemer voor uitsluitend privédoeleinden.]4
§ 2. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek worden [4 een opdrachtgever, een hoofdaannemer en een intermediaire aannemer]4, in het kader van een keten van onderaannemers, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als hun onrechtstreekse onderaannemer een inbreuk als vermeld in [3 artikel 12/1, § 1, en 12/2 van deze wet en artikel 22, 1°, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt, als ze, voorafgaand aan de door hen gepleegde inbreuk, op de hoogte zijn van het feit dat hun onrechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. [3 Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.]3.
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
§ 3. [4 Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt een opdrachtgever-natuurlijke persoon die een beroep doet op een aannemer voor uitsluitend privédoeleinden, buiten het kader van een onderaanneming, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als zijn aannemer een van de inbreuken, vermeld in artikel 12/1, § 1, en artikel 12/2 van deze wet, en in artikel 22, 1°, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen, pleegt en als de opdrachtgever-natuurlijke persoon, voorafgaand aan de door hem gepleegde inbreuk, op de hoogte is van het feit dat zijn aannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt]4.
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

### foreign-workers-act-1999-recopy-2026-12 p-4013ee0ce472ff1674aa093f (context by lk-4f9e9e77-ed06-4b7b-91c6-f600c7b2609e, lk-5836ab96-944c-4f00-8da7-069544cccaee, lk-cceced12-5043-4f13-8c67-58632b23ab63, lk-63e7d908-4aab-472d-a92b-fd156b86a1a9)

```text
Art. 12/5_VLAAMS_GEWEST.[1 § 1. Voor de inbreuken, vermeld in artikel 12/1 tot en met 12/3, kan de rechter de veroordeelde het verbod opleggen om gedurende een periode van één maand tot drie jaar, zelf of via een tussenpersoon, de onderneming of inrichting waar de inbreuk is begaan, geheel of gedeeltelijk uit te baten of er onder gelijk welke hoedanigheid ook in dienst te worden genomen.
Voor de inbreuken, vermeld in artikel 12/1 tot en met 12/3, kan de rechter bovendien, als hij zijn beslissing ter zake met redenen omkleedt, de gehele of gedeeltelijke sluiting van de onderneming of inrichting waar de inbreuken zijn begaan, bevelen voor de duur van één maand tot drie jaar.
§ 2. De duur van de straf die wordt uitgesproken met toepassing van paragraaf 1, gaat in vanaf de dag waarop de veroordeelde zijn straf heeft ondergaan of waarop zijn straf verjaard is, en, bij voorwaardelijke vrijlating, vanaf de dag van de invrijheidstelling, als die laatste niet ingetrokken wordt.
De gevolgen van de straf die wordt uitgesproken met toepassing van paragraaf 1 zullen evenwel een aanvang nemen zodra de veroordeling op tegenspraak of bij verstek definitief is.
§ 3. De rechter kan de straffen, vermeld in paragraaf 1, alleen opleggen als dat noodzakelijk is om de inbreuken te doen stoppen of om te voorkomen dat ze zich herhalen, op voorwaarde dat de veroordeling tot die straffen in verhouding staat tot het geheel van de betrokken sociaal-economische belangen.
De straffen doen geen afbreuk aan de rechten van derden.
§ 4. Elke inbreuk op de beschikking van het vonnis of van het arrest waarbij een verbod of sluiting wordt opgelegd met toepassing van paragraaf 1, wordt met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek gestraft met een [2 ...]2 strafrechtelijke geldboete van [2 100 tot 1000 euro]2 [2 ...]2.]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 32, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 12, 016; Inwerkingtreding : 01-01-2024>
Art. 12/6_VLAAMS_GEWEST.[1 § 1. Voor de inbreuken, vermeld in artikel 12/1 tot en met 12/3, kan de rechter, bij de veroordeling van de werkgever, voor eigen rekening of als bestuurder, lid of bediende van een of andere vennootschap, vereniging, organisatie of onderneming, die werkgever verbieden gedurende een periode van één maand tot drie jaar het voormelde beroep rechtstreeks of onrechtstreeks en in welke hoedanigheid ook uit te oefenen.
Voor de inbreuken, vermeld in artikel 12/1 tot en met 12/3, kan de rechter bovendien, als hij zijn beslissing ter zake met redenen omkleedt, de gehele of gedeeltelijke sluiting van de onderneming of van de vestigingen van de vennootschap, vereniging, organisatie of onderneming van de veroordeelde of waarvan de veroordeelde bestuurder is, bevelen voor een duur van één maand tot drie jaar.
§ 2. De duur van de straf die wordt uitgesproken met toepassing van paragraaf 1, gaat in vanaf de dag waarop de veroordeelde zijn straf heeft ondergaan of waarop zijn straf verjaard is en, bij voorwaardelijke vrijlating, vanaf de dag van de invrijheidstelling, als die laatste niet ingetrokken wordt.
Ze wordt evenwel van kracht vanaf de dag waarop de veroordeling, op tegenspraak of bij verstek, definitief geworden is.
§ 3. De rechter kan de straffen, vermeld in paragraaf 1, alleen opleggen als dat noodzakelijk is om de inbreuken te doen stoppen of om te voorkomen dat ze zich herhalen, op voorwaarde dat de veroordeling tot die straffen in verhouding staat tot het geheel van de betrokken sociaal-economische belangen.
De straffen doen geen afbreuk aan de rechten van derden.
§ 4. Elke inbreuk op de beschikking van het vonnis of van het arrest waarbij een verbod of sluiting wordt opgelegd met toepassing van paragraaf 1, wordt met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek gestraft met een [2 ...]2 strafrechtelijke geldboete van [2 100 tot 1000 euro]2 [2 ...]2. ]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 33, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 13, 016; Inwerkingtreding : 01-01-2024>
```

### flemish-foreign-workers-social-inspection-amendment-decree-2026-06-19 p-5f544342d50d21fece20ff34 (context by lk-4f9e9e77-ed06-4b7b-91c6-f600c7b2609e)

```text
Artikel 1. Dit decreet regelt een gemeenschaps- en gewestaangelegenheid.
HOOFDSTUK 2. - Wijzigingen van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers
```

### flemish-foreign-workers-social-inspection-amendment-decree-2026-06-19 p-b09067feb4c0bcbacd3f64e0 (cited by lk-4f9e9e77-ed06-4b7b-91c6-f600c7b2609e)

```text
Art. 2. In artikel 12/4, § 1, tweede lid, 2°, van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, ingevoegd bij het decreet van 27 oktober 2023 en vervangen bij het decreet van 27 juni 2025, worden de volgende wijzigingen aangebracht:
1° tussen het woord "risicosectoren" en de zinsnede ", passen" worden de woorden "of -activiteiten" ingevoegd;
2° de zin "De Vlaamse Regering bepaalt de risicosectoren na het advies van de SERV." wordt vervangen door de zinnen "De Vlaamse Regering bepaalt, na advies van de SERV, de risicosectoren en -activiteiten. De Vlaamse Regering kan ook de toepasselijkheid van de zorgvuldigheidsplicht aan bijkomende voorwaarden onderwerpen.".
HOOFDSTUK 3. - Wijziging van de wet van 20 juli 2001 tot bevordering van buurtdiensten en -banen
```

### flemish-foreign-workers-social-inspection-amendment-decree-2026-06-19 p-9fc7e09db768841fb7e6fe44 (context by lk-4f9e9e77-ed06-4b7b-91c6-f600c7b2609e)

```text
Art. 3. In artikel 10quinquies, eerste lid, van de wet van 20 juli 2001 tot bevordering van buurtdiensten en -banen, ingevoegd bij het decreet van 27 oktober 2023, wordt punt 10° vervangen door wat volgt:
"10° de werkgever, zijn lasthebbers of de aangestelden die de gebruiker vertegenwoordigen voor de toepassing van artikel 3, § 2, eerste lid, van het koninklijk besluit van 12 december 2001 betreffende de dienstencheques, of die de gebruiker of werknemer onrechtmatig vertegenwoordigen bij de validatie van geleverde prestaties;".
HOOFDSTUK 4. - Wijzigingen van het decreet houdende sociaalrechtelijk toezicht van 30 april 2004
```

### foreign-workers-act-1999-recopy-2026-12 p-c2c756c4b11dc76feb528d18 (context by lk-4f9e9e77-ed06-4b7b-91c6-f600c7b2609e)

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

### foreign-workers-act-1999-recopy-2026-12 p-ae35a3ed9507b2813d730353 (cited by lk-4f9e9e77-ed06-4b7b-91c6-f600c7b2609e)

```text
Art. 16.[1 opgeheven]1
----------
(1)<W 2010-06-06/06, art. 109, 47°, 003; Inwerkingtreding : 01-07-2011>
Art. 16_VLAAMS_GEWEST.[1 Alle bepalingen van boek 1 van het Strafwetboek, met uitzondering van hoofdstuk V, zijn van toepassing op de inbreuken, vermeld in deze wet.]1
----------
(1)<DVR 2023-10-27/21, art. 14, 016; Inwerkingtreding : 01-01-2024>
```

### foreign-workers-act-1999-recopy-2026-12 p-b00888ce3b0cfe04f2d1aa0e (context by lk-4f9e9e77-ed06-4b7b-91c6-f600c7b2609e)

```text
Art. 17.[1 opgeheven]1
----------
(1)<W 2010-06-06/06, art. 109, 47°, 003; Inwerkingtreding : 01-07-2011>
Art. 17_VLAAMS_GEWEST.[1 De rechtsvorderingen die ontstaan uit de toepassing van deze wet en de uitvoeringsbesluiten ervan, verjaren na verloop van vijf jaar na het feit waaruit de vordering is ontstaan.]1
----------
(1)<DVR 2016-12-23/67, art. 38, 009; Inwerkingtreding : 01-01-2017>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-99df833b74d2e002d6d4276e (context by lk-4f9e9e77-ed06-4b7b-91c6-f600c7b2609e)

```text
Art. 76. Gevolgen van de veroordelingen uitgesproken in een andere lidstaat van de Europese Unie
De veroordelingen uitgesproken door de strafgerechten van een andere lidstaat van de Europese Unie worden in aanmerking genomen onder dezelfde voorwaarden als de veroordelingen uitgesproken door de Belgische strafgerechten en hebben dezelfde rechtsgevolgen als deze veroordelingen. Indien de wet bepaalde vereisten stelt aan de door deze veroordeling opgelegde straf, wordt elke gelijkwaardige straf in aanmerking genomen.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-9a6e1377e8647755f16c613a (cited by lk-4f9e9e77-ed06-4b7b-91c6-f600c7b2609e)

```text
Art. 77. Toepassing van de bepalingen van dit boek op boek II en de bijzondere wetten
Bij gebreke van andersluidende bepalingen in boek II en in de bijzondere wetten en verordeningen, worden de bepalingen van dit boek toegepast op de misdrijven die bij boek II alsook bij die bijzondere wetten en verordeningen strafbaar zijn gesteld.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-2c025f9cf55afa75c207eb8e (cited by lk-4f9e9e77-ed06-4b7b-91c6-f600c7b2609e)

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

### criminal-code-book-1-introduction-act-2024-02-29 p-106075a4d6f6db30207f0222 (context by lk-4f9e9e77-ed06-4b7b-91c6-f600c7b2609e)

```text
§ 8. Behoudens indien de wet anders bepaalt, moet in de wettelijke bepalingen die voor hun toepassing verwijzen naar een strafdrempel van een gevangenisstraf van minimum een jaar, deze verwijzing worden gelezen als een verwijzing naar een gevangenisstraf van niveau 2, bepaald door artikel 36."
HOOFDSTUK 3. - Wijzigingsbepalingen
Afdeling 1.
<Opgeheven bij W 2026-03-16/08, art. 125, 003; Inwerkingtreding : 31-08-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-fb028193f1b787890a08092b (context by lk-4f9e9e77-ed06-4b7b-91c6-f600c7b2609e)

```text
Art. 37/1. [1 De verjaring van de bijzondere verbeurdverklaringen, die in kracht van gewijsde zijn getreden voor de inwerkingtreding van deze wet en niet zijn verjaard voor die datum, blijft onderworpen aan de bepalingen van het Strafwetboek van 6 juni 1867, die van kracht waren voor de inwerkingtreding van deze wet.]1
----------
(1)<Ingevoegd bij W 2026-03-30/02, art. 106, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-f0803676ea34e8a468ce19c1 (cited by lk-4f9e9e77-ed06-4b7b-91c6-f600c7b2609e)

```text
Art. 38.Deze wet treedt in werking [1 op 1 september 2026]1, met uitzondering van de artikelen 42 en 46 van het Strafwetboek [2 ...]2 die in werking treden op 1 januari 2035 [3 en met uitzondering van artikelen 47, zesde lid, 48, vierde lid, 49, zesde lid, en 57, derde lid, van het Strafwetboek, die in werking treden op een door de Koning te bepalen datum en uiterlijk op 30 juni 2029]3.
De Koning kan voor de artikelen 42 en 46 van het Strafwetboek en artikel 25 van deze wet een datum van inwerkingtreding bepalen voorafgaand aan de datum vermeld in het eerste lid.
----------
(1)<W 2026-03-30/01, art. 252, 002; Inwerkingtreding : 03-04-2026>
(2)<W 2026-03-16/08, art. 25, 003; Inwerkingtreding : 01-09-2026>
(3)<W 2026-03-30/02, art. 107, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-c6839a807225a75185772b38 (context by lk-4f9e9e77-ed06-4b7b-91c6-f600c7b2609e)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-3374 (2023-2024) Integraal verslag: 22 februari 2024.
```

### criminal-surcharges-act-1952-03-05 p-89eb1a6ac3e921f13e3a70a0 (context by lk-4f9e9e77-ed06-4b7b-91c6-f600c7b2609e)

```text
Tekst
```

### criminal-surcharges-act-1952-03-05 p-ffcd467d4bd7204ab2e43494 (cited by lk-4f9e9e77-ed06-4b7b-91c6-f600c7b2609e)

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

### criminal-surcharges-act-1952-03-05 p-6d0586e79d3bb6823797130b (context by lk-4f9e9e77-ed06-4b7b-91c6-f600c7b2609e)

```text
Art. 1bis. [1 opgeheven]1
----------
(1)<W 2010-06-06/06, art. 109, 13°, 008; Inwerkingtreding : 01-07-2011>
```

### flemish-foreign-workers-government-decree-2018 p-24c93b949bf46e1220630434 (context by lk-5836ab96-944c-4f00-8da7-069544cccaee, lk-63e7d908-4aab-472d-a92b-fd156b86a1a9)

```text
De aanvraag door de werkgever wordt ingediend door een natuurlijke persoon die daarvoor beschikt over de vereiste rechtsbekwaamheid. Dat kan de werkgever zelf zijn, of een natuurlijke persoon die op regelmatige wijze in België verblijft en die in naam en voor rekening van de werkgever handelt. Als de werkgever in het buitenland gevestigd is, kan alleen de natuurlijke persoon voor hem optreden.
De natuurlijke persoon die optreedt in naam en voor rekening van de werkgever en tevens bemiddelt tussen werkgever en werknemer, voldoet aan de wettelijke verplichtingen inzake private arbeidsbemiddeling, vermeld in hoofdstuk 2 van het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling.
```

### flemish-foreign-workers-government-decree-2018 p-72f712f823b504f7509df339 (cited by lk-5836ab96-944c-4f00-8da7-069544cccaee, lk-63e7d908-4aab-472d-a92b-fd156b86a1a9)

```text
De opdrachtgever, de aannemer en de intermediaire aannemer vragen de gegevens, vermeld in artikel 79/1, op bij hun rechtstreekse aannemer of onderaannemer en gaan na of die gegevens aanwezig zijn. Ze houden de gegevens, vermeld in artikel 79/1, ter beschikking van de sociale inspectiediensten.
Als de gegevens, vermeld in het eerste lid, niet aanwezig zijn na het verzoek om deze aan te brengen, meldt de opdrachtgever, de aannemer of de intermediaire aannemer dat aan de Vlaamse Sociale Inspectie, via het elektronische meldloket dat de Vlaamse Sociale Inspectie daarvoor ter beschikking stelt.
In het tweede lid wordt verstaan onder Vlaamse Sociale Inspectie: de sociaalrechtelijke inspecteurs, vermeld in artikel 2, §1, van het decreet houdende sociaalrechtelijk toezicht van 30 april 2004.
De opdrachtgever, de aannemer en de intermediaire aannemer kunnen zich voor de taken, vermeld in het eerste lid, laten bijstaan door een sociale dienstverrichter of erkend sociaal secretariaat als vermeld in artikel 31ter, §2, 1° en 2°, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.
```

### flemish-foreign-workers-government-decree-2018 p-ee3570c683f925fa933305e7 (context by lk-5836ab96-944c-4f00-8da7-069544cccaee, lk-63e7d908-4aab-472d-a92b-fd156b86a1a9)

```text
§1. Een arbeidsvergunning en een arbeidskaart worden uitgereikt voor de tewerkstelling van de onderdaan van een derde land die aan een van de volgende voorwaarden voldoet:
1° hij wordt toegelaten tot arbeid voor een aaneengesloten periode van maximaal negentig dagen, of voor een periode van maximaal negentig dagen binnen een periode van honderdtachtig dagen, berekend conform artikel 6, tweede en derde lid, van de wet van 15 december 1980 betreffende de toegang tot het grondgebied, het verblijf, de vestiging en de verwijdering van vreemdelingen;
2° hij wordt toegelaten tot arbeid voor een bepaalde duur als grensarbeider;
3° hij wordt toegelaten als au pair op grond van hoofdstuk VI, afdeling 2, van het koninklijk besluit van 9 juni 1999 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers.
In het eerste lid, 2°, wordt verstaan onder grensarbeider: de werknemer die op het grondgebied van het Vlaamse Gewest werkt, maar die zijn verblijfplaats heeft op het grondgebied van een aangrenzend land en daarheen in principe dagelijks of ten minste een keer per week terugkeert.
De bepalingen van hoofdstuk 10 zijn van toepassing op de aanvragen van toelating tot arbeid als vermeld in het eerste lid.
```

### flemish-foreign-workers-amendment-2025-10-24 p-4f291f190a193d62d74858cf (cited by lk-5836ab96-944c-4f00-8da7-069544cccaee, lk-63e7d908-4aab-472d-a92b-fd156b86a1a9)

```text
In artikel 79/1 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 26 april 2024, worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden de woorden “de aannemer en de intermediaire aannemer de volgende gegevens aanbrengen door de rechtstreekse onderaannemer” vervangen door de zinsnede “de opdrachtgever, de aannemer en de intermediaire aannemer de volgende gegevens aanbrengen door de rechtstreekse aannemer of onderaannemer, die behoort tot de risicosectoren”;
2° in het eerste lid, punt 1°, wordt de zinsnede “artikel 16, §1, eerste lid, 7°” vervangen door de zinsnede “artikel 16, §2, eerste lid, 2°”;
3° in het eerste lid, punt 1°, a) wordt het woord “onderaannemer” telkens vervangen door de woorden “aannemer of onderaannemer”;
4° in het eerste lid, punt 2°, worden tussen het woord ‘tewerkstelling’ en het woord ‘van’ de woorden ‘bij een werkgever die in België gevestigd is of bij een gebruiker van een dienstverrichting die in België gevestigd is’ ingevoegd;
5° in het eerste lid, punt 2°, wordt het woord “onderaannemer” vervangen door de zinsnede “aannemer of onderaannemer, die behoort tot de risicosectoren”;
6° aan het eerste lid, punt 2°, d), wordt de zinsnede “, of het bewijs van de inschrijving in het Limosakadaster als de activiteiten kaderen binnen een detachering binnen het toepassingsgebied, vermeld in artikel 138 van de programmawet (I) van 27 december 2006.” toegevoegd.
7° het tweede lid wordt vervangen door wat volgt:
“In het geval het document, vermeld in het eerste lid, 1°, d), niet aanwezig is bij de aanvang van de dienstverrichting, vermeld in het eerste lid, 1°, volstaat het dat het ontvangstbewijs van de aanvraag van het document, vermeld in het eerste lid, 1°, d), aangebracht wordt door de rechtstreekse aannemer of onderaannemer.”.
```

### flemish-foreign-workers-amendment-2024-04-26-gazette p-79f0f7668a59f1d4c16af349 (context by lk-5836ab96-944c-4f00-8da7-069544cccaee, lk-cceced12-5043-4f13-8c67-58632b23ab63, lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882)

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

### flemish-foreign-workers-amendment-2024-04-26-gazette p-dfcdc5f09b1e6b0f24f24440 (cited by lk-5836ab96-944c-4f00-8da7-069544cccaee, lk-cceced12-5043-4f13-8c67-58632b23ab63, lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882)

```text
Art. 2. De volgende regelgevende teksten treden in werking op 1 januari 2025:
1° de artikelen 6 en 8, 2°, van het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende
de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het
decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te
stimuleren en het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling;
2° dit besluit.
```

### flemish-foreign-workers-amendment-2024-04-26-gazette p-f3650ac01364fd62518bbbc8 (context by lk-5836ab96-944c-4f00-8da7-069544cccaee, lk-cceced12-5043-4f13-8c67-58632b23ab63, lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882)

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

### flemish-foreign-workers-amendment-2024-12-20 p-4772b98c8efc917e6930d370 (cited by lk-5836ab96-944c-4f00-8da7-069544cccaee, lk-cceced12-5043-4f13-8c67-58632b23ab63, lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882)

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

### flemish-foreign-workers-amendment-2024-12-20 p-84d487f67eab8f1fb546a962 (cited by lk-5836ab96-944c-4f00-8da7-069544cccaee, lk-cceced12-5043-4f13-8c67-58632b23ab63, lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882)

```text
In artikel 2 van het besluit van de Vlaamse Regering van 26 april 2024 tot wijziging van het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, wat betreft de aan te brengen gegevens bij onderaanneming wordt het jaartal “2025” vervangen door het jaartal “2026”.
```

### flemish-foreign-workers-amendment-2024-12-20 p-2c7a94324071413467302c5e (cited by lk-5836ab96-944c-4f00-8da7-069544cccaee, lk-cceced12-5043-4f13-8c67-58632b23ab63, lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882)

```text
Dit besluit treedt in werking op 31 december 2024.
```

### flemish-chain-liability-tolerance-period-ends p-941ec891cf6f6f2b3df6a34b (context by lk-cceced12-5043-4f13-8c67-58632b23ab63)

```text
Departement WEWIS Werk & Sociale Economie
Vacatures
Publicaties
Nieuwsberichten
Start
Overzicht dienstverlening
Werking en beleid
Onderzoek
Cijfers
Agenda
Contact
Gedaan met laden. U bevindt zich op: Gedoogperiode ketenaansprakelijkheid bij illegale tewerkstelling loopt af Werk & Sociale Economie
```

### flemish-dabm-decree-1995 p-6a702f06902d2b58e7f37fa6 (context by lk-83095565-0069-4baf-8f81-9b74e200b3d9)

```text
ART. 3.1.2. (vanaf 2026-11-03)
De definities van de verordening, vermeld in artikel 3.1.1, derde lid, zijn van toepassing voor deze titel van het decreet.
In deze titel van het decreet wordt verstaan onder:
1° inrichtingen: de inrichtingen, vermeld in artikel 5.1.1, 9°;
2° activiteiten: de activiteiten, vermeld in artikel 5.1.1, 1°;
3° ingedeelde inrichting of activiteit: de ingedeelde inrichting of activiteit, vermeld in artikel 5.1.1, 8°;
4° vergunningverlenende overheid: de overheid die de omgevingsvergunning, vermeld in het decreet van 25 april 2014 betreffende de omgevingsvergunning, kan afleveren;
5° exploitant: de exploitant, vermeld in artikel 5.1.1, 4°;
6° certificatie: een bevestiging door een onafhankelijke derde partij, op basis van een conformiteitsbeoordeling, dat aan de eisen van internationale normen, industriële specificaties of technische regels wordt voldaan;
7° milieuaudit: een beheersinstrument dat een systematische, gedocumenteerde, periodieke en objectieve evaluatie omvat van de wijze van functioneren van de ingedeelde inrichting of activiteit, van het beheersysteem en van de werkwijzen en processen die voor de milieubescherming bedoeld zijn, om:
a) de beheerscontrole op de activiteiten die van invloed kunnen zijn op het milieu, te vergemakkelijken;
b) erop toe te zien dat het milieubeleid van de ingedeelde inrichting of activiteit wordt nageleefd;
8° milieubeheersysteem: het gedeelte van het algemene beheersysteem dat de organisatiestructuur, planning, verantwoordelijkheden, praktijken, procedures, processen en middelen omvat die nodig zijn voor het ontwikkelen, uitvoeren, realiseren, toetsen en continu verbeteren van het milieubeleid en het beheren van de milieuaspecten;
9° milieubeleid: de algemene plannen en het beleid van een ingedeelde inrichting of activiteit met betrekking tot haar milieuprestatie, zoals officieel vastgesteld door het hoogste leidinggevende niveau van de ingedeelde inrichting of activiteit, met inbegrip van de naleving van alle toepasselijke wettelijke milieuvoorschriften en ook van een verbintenis tot voortdurende verbetering van de milieuprestaties. Dat beleid biedt een kader voor maatregelen en de vaststelling van milieudoelstellingen en streefcijfers;
10° milieudoelstelling: de door een ingedeelde inrichting of activiteit voor zichzelf vastgestelde algemene, uit het milieubeleid voortvloeiende, doelstelling ten aanzien van de met milieubewust handelen te behalen resultaten, die een ingedeelde inrichting of activiteit nastreeft en die waar mogelijk wordt gekwantificeerd.
```

### flemish-dabm-decree-1995 p-499ac9397219a75b8466f424 (cited by lk-83095565-0069-4baf-8f81-9b74e200b3d9)

```text
ART. 3.2.1. (vanaf 2026-11-03)
```

### flemish-dabm-decree-1995 p-b9009d272fb4fd9b48083387 (context by lk-83095565-0069-4baf-8f81-9b74e200b3d9)

```text
§1. De exploitant van een ingedeelde inrichting of activiteit van de eerste klasse stelt een milieucoördinator aan. De Vlaamse Regering kan een vrijstelling verlenen voor bepaalde categorieën van inrichtingen of activiteiten.
```

### flemish-dabm-decree-1995 p-8396367cbb4965c960513e53 (context by lk-83095565-0069-4baf-8f81-9b74e200b3d9)

```text
§3. De vergunningverlenende overheid kan de exploitant van een ingedeelde inrichting of activiteit die niet vermeld is in paragraaf 1 of 2, opleggen een milieucoördinator aan te stellen als de aard van de ingedeelde inrichting of activiteit, de
milieueffecten of milieuaspecten dat verantwoorden. Ze bepaalt daarbij ook het vereiste niveau van de milieucoördinator.
```

### flemish-dabm-decree-1995 p-7f75a1dcf9d75403cb114c4e (cited by lk-83095565-0069-4baf-8f81-9b74e200b3d9)

```text
§4. De milieucoördinator kan een werknemer zijn van de exploitant of een externe persoon.
Als dat geen afbreuk doet aan een goede en kwaliteitsvolle taakvervulling, kan voor twee of meer ingedeelde inrichtingen of activiteiten een gezamenlijke milieucoördinator worden aangesteld.
```

### flemish-dabm-decree-1995 p-41c7498fd8f9f15c46b534e6 (cited by lk-83095565-0069-4baf-8f81-9b74e200b3d9)

```text
§5. Als verschillende ingedeelde inrichtingen of activiteiten een milieutechnische eenheid vormen, kan de vergunningverlenende overheid de aanstelling van een gezamenlijke milieucoördinator verplicht stellen.
```

### flemish-dabm-decree-1995 p-a7fe0b220ca5fa2b96dcfd07 (context by lk-83095565-0069-4baf-8f81-9b74e200b3d9)

```text
ART. 3.2.2. (vanaf 2026-11-03)
De aanstelling van een milieucoördinator heeft onder meer als doel:
1° te waken over de naleving van de milieuwetgeving binnen de ingedeelde inrichting of activiteit en eventuele vastgestelde tekortkomingen te rapporteren aan de exploitant en voorstellen te doen om deze te verhelpen;
2° bij te dragen aan de ontwikkeling, uitvoering en evaluatie van het milieubeleid van de ingedeelde inrichting of activiteit;
3° advies te verlenen aan de exploitant over milieuaspecten en de impact ervan op de milieuprestaties van de ingedeelde inrichting of activiteit;
4° aan de exploitant te adviseren en te rapporteren over de milieueffecten van de ingedeelde inrichting of activiteit;
5° bij te dragen aan de interne en externe communicatie van het milieubeleid en het beheer van de milieuaspecten van de ingedeelde inrichting of activiteit;
6° medewerking te verlenen aan evaluaties door de overheid in het kader van milieu.
De Vlaamse Regering bepaalt de nadere regels met betrekking tot de opdracht van de milieucoördinator om de doelen, vermeld in het eerste lid, te vervullen.
```

### flemish-dabm-amendment-decree-2026-07-10 p-1e61df1bab9a97b678c2c249 (context by lk-83095565-0069-4baf-8f81-9b74e200b3d9)

```text
Art. 4. Artikel 3.1.2 van hetzelfde decreet, ingevoegd bij het decreet van 19 april 1995 en gewijzigd bij de decreten van 18 december 2002, 21 december 2007 en 25 april 2014, wordt vervangen door wat volgt:
"Art. 3.1.2. De definities van de verordening, vermeld in artikel 3.1.1, derde lid, zijn van toepassing voor deze titel van het decreet.
In deze titel van het decreet wordt verstaan onder:
1° inrichtingen: de inrichtingen, vermeld in artikel 5.1.1, 9° ;
2° activiteiten: de activiteiten, vermeld in artikel 5.1.1, 1° ;
3° ingedeelde inrichting of activiteit: de ingedeelde inrichting of activiteit, vermeld in artikel 5.1.1, 8° ;
4° vergunningverlenende overheid: de overheid die de omgevingsvergunning, vermeld in het decreet van 25 april 2014 betreffende de omgevingsvergunning, kan afleveren;
5° exploitant: de exploitant, vermeld in artikel 5.1.1, 4° ;
6° certificatie: een bevestiging door een onafhankelijke derde partij, op basis van een conformiteitsbeoordeling, dat aan de eisen van internationale normen, industriële specificaties of technische regels wordt voldaan;
7° milieuaudit: een beheersinstrument dat een systematische, gedocumenteerde, periodieke en objectieve evaluatie omvat van de wijze van functioneren van de ingedeelde inrichting of activiteit, van het beheersysteem en van de werkwijzen en processen die voor de milieubescherming bedoeld zijn, om:
a) de beheerscontrole op de activiteiten die van invloed kunnen zijn op het milieu, te vergemakkelijken;
b) erop toe te zien dat het milieubeleid van de ingedeelde inrichting of activiteit wordt nageleefd;
8° milieubeheersysteem: het gedeelte van het algemene beheersysteem dat de organisatiestructuur, planning, verantwoordelijkheden, praktijken, procedures, processen en middelen omvat die nodig zijn voor het ontwikkelen, uitvoeren, realiseren, toetsen en continu verbeteren van het milieubeleid en het beheren van de milieuaspecten;
9° milieubeleid: de algemene plannen en het beleid van een ingedeelde inrichting of activiteit met betrekking tot haar milieuprestatie, zoals officieel vastgesteld door het hoogste leidinggevende niveau van de ingedeelde inrichting of activiteit, met inbegrip van de naleving van alle toepasselijke wettelijke milieuvoorschriften en ook van een verbintenis tot voortdurende verbetering van de milieuprestaties. Dat beleid biedt een kader voor maatregelen en de vaststelling van milieudoelstellingen en streefcijfers;
10° milieudoelstelling: de door een ingedeelde inrichting of activiteit voor zichzelf vastgestelde algemene, uit het milieubeleid voortvloeiende, doelstelling ten aanzien van de met milieubewust handelen te behalen resultaten, die een ingedeelde inrichting of activiteit nastreeft en die waar mogelijk wordt gekwantificeerd.".
```

### flemish-dabm-amendment-decree-2026-07-10 p-b56c7a9d9ec2c19527654f9a (cited by lk-83095565-0069-4baf-8f81-9b74e200b3d9)

```text
Art. 5. Artikel 3.2.1 van hetzelfde decreet, ingevoegd bij het decreet van 19 april 1995 en gewijzigd bij de decreten van 27 maart 2009, 23 december 2010, 25 april 2014 en 26 april 2019, wordt vervangen door wat volgt:
"Art. 3.2.1. § 1. De exploitant van een ingedeelde inrichting of activiteit van de eerste klasse stelt een milieucoördinator aan. De Vlaamse Regering kan een vrijstelling verlenen voor bepaalde categorieën van inrichtingen of activiteiten.
§ 2. De Vlaamse Regering wijst de ingedeelde inrichtingen of activiteiten van de tweede klasse aan waarvoor de exploitant een milieucoördinator aanstelt.
§ 3. De vergunningverlenende overheid kan de exploitant van een ingedeelde inrichting of activiteit die niet vermeld is in paragraaf 1 of 2, opleggen een milieucoördinator aan te stellen als de aard van de ingedeelde inrichting of activiteit, de milieueffecten of milieuaspecten dat verantwoorden. Ze bepaalt daarbij ook het vereiste niveau van de milieucoördinator.
§ 4. De milieucoördinator kan een werknemer zijn van de exploitant of een externe persoon.
Als dat geen afbreuk doet aan een goede en kwaliteitsvolle taakvervulling, kan voor twee of meer ingedeelde inrichtingen of activiteiten een gezamenlijke milieucoördinator worden aangesteld.
§ 5. Als verschillende ingedeelde inrichtingen of activiteiten een milieutechnische eenheid vormen, kan de vergunningverlenende overheid de aanstelling van een gezamenlijke milieucoördinator verplicht stellen.".
```

### flemish-dabm-amendment-decree-2026-07-10 p-8d406cff1cdef8f3bbb9c89b (context by lk-83095565-0069-4baf-8f81-9b74e200b3d9)

```text
Art. 6. Artikel 3.2.2 van hetzelfde decreet, ingevoegd bij het decreet van 19 april 1995 en gewijzigd bij de decreten van 23 december 2011 en 25 april 2014, wordt vervangen door wat volgt:
"Art. 3.2.2. De aanstelling van een milieucoördinator heeft onder meer als doel:
1° te waken over de naleving van de milieuwetgeving binnen de ingedeelde inrichting of activiteit en eventuele vastgestelde tekortkomingen te rapporteren aan de exploitant en voorstellen te doen om deze te verhelpen;
2° bij te dragen aan de ontwikkeling, uitvoering en evaluatie van het milieubeleid van de ingedeelde inrichting of activiteit;
3° advies te verlenen aan de exploitant over milieuaspecten en de impact ervan op de milieuprestaties van de ingedeelde inrichting of activiteit;
4° aan de exploitant te adviseren en te rapporteren over de milieueffecten van de ingedeelde inrichting of activiteit;
5° bij te dragen aan de interne en externe communicatie van het milieubeleid en het beheer van de milieuaspecten van de ingedeelde inrichting of activiteit;
6° medewerking te verlenen aan evaluaties door de overheid in het kader van milieu.
De Vlaamse Regering bepaalt de nadere regels met betrekking tot de opdracht van de milieucoördinator om de doelen, vermeld in het eerste lid, te vervullen.".
```

### flemish-dabm-amendment-decree-2026-07-10 p-ed5d33457c8a4da5b98b54c7 (context by lk-83095565-0069-4baf-8f81-9b74e200b3d9)

```text
Art. 22. In artikel 2, eerste lid, 1°, van het decreet van 25 april 2014 betreffende de omgevingsvergunning, wordt de zinsnede "die zich voor milieubescherming inzetten," vervangen door de zinsnede "die zich inzetten voor de bescherming van de menselijke gezondheid of milieubescherming,".
HOOFDSTUK 4. - Slotbepaling
```

### flemish-dabm-amendment-decree-2026-07-10 p-4b8541450932728292c2c06f (cited by lk-83095565-0069-4baf-8f81-9b74e200b3d9)

```text
Art. 23. Dit decreet treedt in werking op een datum die de Vlaamse Regering vaststelt en uiterlijk op 1 januari 2027.
```

### flemish-dabm-amendment-decree-2026-07-10 p-1617ea96699932cd15cd39db (context by lk-83095565-0069-4baf-8f81-9b74e200b3d9)

```text
Parlementaire werkzaamheden
Zitting 2025-2026 Documenten: - Ontwerp van decreet : 876 - Nr. 1 - Amendementen : 876 - Nr. 2 - Verslag : 876 - Nr. 3 - Tekst aangenomen door de plenaire vergadering : 876 - Nr. 4 Handelingen - Bespreking en aanneming: Vergadering van 8 juli 2026.
```

### flemish-industrial-emissions-decree-2026-10-01 p-95dd417bfc112566aac2abbb (context by lk-83095565-0069-4baf-8f81-9b74e200b3d9)

```text
Art. 75. Artikel 51 tot en met 56, 58 tot en met 60 en 64 treden in werking op 1 januari 2027.
```

### flemish-industrial-emissions-decree-2026-10-01 p-0b38ace441c1329b577b77a9 (cited by lk-83095565-0069-4baf-8f81-9b74e200b3d9)

```text
Art. 76. De volgende regelgevende teksten treden in werking op 3 november 2026:
1° het decreet van 10 juli 2026 tot wijziging van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat betreft de omzetting van richtlijn (EU) 2024/1785 van het Europees Parlement en de Raad van 24 april 2024 tot wijziging van Richtlijn 2010/75/EU van het Europees Parlement en de Raad inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) en Richtlijn 1999/31/EG van de Raad betreffende het storten van afvalstoffen en andere diverse wijzigingen ter optimalisatie;
2° dit besluit, met uitzondering van artikel 51 tot en met 56, 58 tot en met 60 en 64.
```

### flemish-industrial-emissions-decree-2026-10-01 p-4570b75ce20a367b3bf6f4f7 (context by lk-83095565-0069-4baf-8f81-9b74e200b3d9)

```text
Art. 77. De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
Bijlage 1 bij het besluit van de Vlaamse Regering tot wijziging van diverse besluiten inzake leefmilieu wat betreft de omzetting van richtlijn 2024/1785 van het Europees Parlement en de Raad van 24 april 2024 tot wijziging van Richtlijn 2010/75/EU van het Europees Parlement en de Raad inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) en Richtlijn 1999/31/EG van de Raad betreffende het storten van afvalstoffen
Bijlage 4.1.9.2.2 bij het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne
Bijlage 4.1.9.2.2: Studierichtingen zoals bedoeld in artikel 4.1.9.2.2, § 2 en § 3 van dit besluit en artikel 42, 2° van het VLAREL van 19 november 2010
Masteropleidingen:
- opleidingen die verbonden zijn aan de studiegebieden Biotechniek, Industriële Wetenschappen en Technologie, Wetenschappen, Toegepaste Wetenschappen, Toegepaste Biologische Wetenschappen;
- de afstudeerrichting master of science in het milieu- en preventiemanagement verbonden aan het studiegebied Sociale Gezondheidswetenschappen;
- manama-opleidingen met als toelatingsvoorwaarden opleidingen uit de studiegebieden Biotechniek, Industriële Wetenschappen en Technologie, Wetenschappen, Toegepaste Wetenschappen, Toegepaste Biologische Wetenschappen.
Bacheloropleidingen:
-voor de professionele bachelor:
o opleidingen die verbonden zijn aan de studiegebieden Biotechniek en Industriële Wetenschappen en Technologie;
o de afstudeerrichting "Milieu- en Duurzaamheidsmanagement", behorend tot de opleiding Bedrijfsmanagement, verbonden aan het studiegebied Handelswetenschappen en Bedrijfskunde;
o De afstudeerrichting "Integrale Veiligheid", behorend tot de opleiding Integrale Veiligheid, verbonden aan het studiegebied Industrie en Omgeving;
-voor de academische bachelor:
o opleidingen die verbonden zijn aan de studiegebieden Biotechniek, Industriële Wetenschappen en Technologie, Wetenschappen, Toegepaste Wetenschappen, Toegepaste Biologische Wetenschappen;
o de afstudeerrichting bachelor of science in het milieu- en preventiemanagement verbonden aan het studiegebied Sociale Gezondheidswetenschappen;
-voor de banaba:
o opleidingen met als toelatingsvoorwaarden opleidingen uit de studiegebieden Biotechniek en Industriële Wetenschappen en Technologie.
Graduaatsopleidingen:
- opleidingen die verbonden zijn aan de studiegebieden Biotechniek en Industriële Wetenschappen en Technologie.
```

### flemish-energy-ministerial-decision p-b456d5c676ff61eda832eaa2 (context by lk-1c0b2a14-f17b-46d5-8303-fb047a976144)

```text
Onderafdeling 1. Certificeringsorgaan (... - ...)
```

### flemish-energy-ministerial-decision p-6360c7f32d5c28681fcadee9 (cited by lk-1c0b2a14-f17b-46d5-8303-fb047a976144)

```text
Artikel 49. ( 01/01/2024 - ... )
De tijdelijke vereniging RESCert wordt gemachtigd om als certificeringsorgaan het certificaat van bekwaamheid en het certificaat van bekwaamheid als aspirant te beheren en uit te reiken.
In afwijking van het eerste lid wordt het VEKA gemachtigd om voor de categorie vermeld in artikel 8.5.1, § 1, 8° van het Energiebesluit van 19 november 2010, als certificeringsorgaan het certificaat van bekwaamheid en het certificaat van bekwaamheid als aspirant te beheren en uit te reiken.
```

### flemish-energy-ministerial-decision p-de27433c1db64ca22208715d (context by lk-1c0b2a14-f17b-46d5-8303-fb047a976144, lk-a564c093-0230-4da9-9a30-0441a5b38d3b, lk-ee8072ce-6b8a-4170-81c9-3ca62fdfb31e)

```text
Onderafdeling 2. Certificering van aannemers en installateurs (... - ...)
```

### flemish-energy-decree-2010 p-5deac2a72663e3285c32b6ec (cited by lk-1c0b2a14-f17b-46d5-8303-fb047a976144, lk-ee8072ce-6b8a-4170-81c9-3ca62fdfb31e)

```text
§1. Om de kwaliteit van aannemers en installateurs te garanderen wordt er op vrijwillige basis respectievelijk een certificaat van bekwaamheid ingevoerd voor de volgende categorieën van werken:
1° de installatie van fotovoltaïsche zonne-energiesystemen, inclusief de integratie in en op dakbedekkingen;
1°/1 de installatie van fotovoltaïsche zonne-energiesystemen, inclusief de integratie in en op dakbedekkingen en met inbegrip van de opslag van energie, waaronder de opslag in thuisbatterijen, en oplaadpunten die vraagsturing mogelijk maken;
2° de installatie van thermische zonne-energiesystemen voor de productie van sanitair warm water, inclusief de integratie in en op dakbedekkingen;
3° de installatie van thermische zonne-energiesystemen voor de gecombineerde productie van sanitair warm water en verwarming, inclusief de integratie in en op dakbedekkingen;
4° de installatie van een biomassakachel voor gedecentraliseerde verwarming;
5° de installatie van een biomassaketel voor de productie van sanitair warm water of verwarming;
6° de installatie van warmtepompen, met uitzondering van ondiepe geothermische systemen, als vermeld in 7°;
7° de installatie van systemen voor de warmteterugwinning door ondiepe geothermische systemen op voorwaarde dat boringen zoals vermeld in artikel 6, 7°, van het VLAREL worden uitgevoerd door een erkend boorbedrijf;
8° de plaatsing van binnenmuurisolatie.
```

### flemish-energy-decree-2010 p-51982e1c55cac822aa1c2207 (cited by lk-1c0b2a14-f17b-46d5-8303-fb047a976144, lk-ee8072ce-6b8a-4170-81c9-3ca62fdfb31e)

```text
§ 2. Het certificaat van bekwaamheid, vermeld in paragraaf 1, mogen alleen worden uitgereikt door een organisatie die daartoe door de minister is gemachtigd.
De certificaten die overeenkomstig de criteria van de richtlijn (EU) 2018/2001 werden uitgevaardigd door een door een ander gewest of een andere Europese lidstaat daarvoor gemachtigde instantie, zijn gelijkwaardig aan een certificaat van bekwaamheid dat werd afgeleverd door de instantie, vermeld in het eerste lid.
```

### flemish-energy-decree-2010 p-81420ea41c11bbcbad85f728 (cited by lk-1c0b2a14-f17b-46d5-8303-fb047a976144, lk-ee8072ce-6b8a-4170-81c9-3ca62fdfb31e)

```text
§ 3. Het certificaat van bekwaamheid kan alleen op individuele basis worden toegekend aan een natuurlijke persoon. Om te worden gecertificeerd voldoet de aanvrager die het certificaat wil verkrijgen aan de volgende voorwaarden :
1° voor die categorie de opleiding gevolgd hebben bij een door het VEKA erkende opleidingsinstelling;
2° beschikken over een getuigschrift waaruit blijkt dat hij voor die categorie geslaagd is voor het examen, vermeld in artikel 8.4.1, § 2, 1°, en dat niet ouder is dan twaalf maanden;
3° voor de categorie waarvoor de aanvraag tot het verkrijgen van het certificaat van bekwaamheid wordt gedaan, beschikken over minstens één maand relevante beroepservaring;
4° ...;
5° voldoen aan de door de minister vastgestelde voorwaarden betreffende basisopleiding of beroepsopleiding voor een basisberoep.
De minister kan nadere regels bepalen betreffende de inhoud van de beroepservaring, vermeld in het eerste lid, 3°.
```

### flemish-energy-ministerial-decision p-0c0ad90f9c6bf221344a0bca (context by lk-4f776419-81c0-4918-bfe4-8fea15da2a5e, lk-a564c093-0230-4da9-9a30-0441a5b38d3b, lk-ee8072ce-6b8a-4170-81c9-3ca62fdfb31e)

```text
[Onderafdeling 3. Verlenging (ing. MB 10 december 2020, art. 4, I: 1 januari 2021)] (... - ...)
```

### flemish-energy-ministerial-decision p-8f989bb8f4641c0d2aa75c63 (cited by lk-4f776419-81c0-4918-bfe4-8fea15da2a5e)

```text
Artikel 50/1. ( 01/01/2024 - ... )
De verplichte inhoud voor de bijscholing zoals vermeld in artikel 8.5.1, § 7 van het Energiebesluit van 19 november 2010, voor de categorieën vermeld in artikel 8.5.1, § 1, 1° tot en met 7° van het Energiebesluit van 19 november 2010, wordt ter beschikking gesteld op de website van het Vlaams Energie en Klimaatagentschap.
De verplichte inhoud zoals vermeld in lid 1, bestaat voor iedere categorie uit minstens 3 uur bijscholing over de volgende onderdelen:
1° evolutie in de regelgeving in de betreffende categorie sinds 1 januari 2014;
2° evolutie in de technologie in de betreffende categorie sinds 1 januari 2014;
3° opfrissing goede praktijken in de technologie in de betreffende categorie;
4° veiligheid op de werf voor de technologie in de betreffende categorie.
De verplichte inhoud voor de bijscholing, zoals vermeld in artikel 8.5.1, § 7, van het Energiebesluit van 19 november 2010, voor de categorie vermeld in artikel 8.5.1, § 1, 8°, van het Energiebesluit van 19 november 2010, wordt ter beschikking gesteld aan de erkende opleidings- en exameninstellingen.
De verplichte inhoud, zoals vermeld in het derde lid, bestaat uit minstens 1 uur bijscholing over de volgende onderdelen:
1° evolutie in de regelgeving sinds 1 januari 2017;
2° evolutie in de technologie sinds 1 januari 2017;
3° opfrissing goede praktijken in de technologie.
Over de verplichte inhoud, voor de categorieën vermeld in artikel 8.5.1, §1, 1° tot en met 7° van het Energiebesluit van 19 november 2010, wordt een gesloten boek examen afgelegd waarop de deelnemer minstens een score van 60% moet behalen. Bij dit examen is geen jury vereist.
Over de verplichte inhoud, voor de categorieën vermeld in artikel 8.5.1, §1, 8° van het Energiebesluit van 19 november 2010, wordt een gesloten boek examen afgelegd waarop de deelnemer minstens een score van 60% moet behalen per module.
```

### flemish-energy-ministerial-decision p-b5a28813f070a88dd137bfbe (context by lk-4f776419-81c0-4918-bfe4-8fea15da2a5e)

```text
Afdeling 3. Exameninstellingen (... - ...)
```

### flemish-energy-ministerial-decision p-26fb8f571955b6a483e69d28 (cited by lk-a564c093-0230-4da9-9a30-0441a5b38d3b, lk-ee8072ce-6b8a-4170-81c9-3ca62fdfb31e)

```text
Artikel 50. ( 01/01/2019 - ... )
Om een getuigschrift van een opleidingsinstelling voor een bepaalde categorie, vermeld in artikel 8.5.1, § 1 van het Energiebesluit van 19 november 2010, te krijgen, moet de kandidaat alle modules van de voor die categorie van toepassing zijnde opleiding hebben gevolgd.
In afwijking van het eerste lid moet een kandidaat om een getuigschrift van een opleidingsinstelling voor de categorie, vermeld in artikel 8.5.1, § 1, 8° van het Energiebesluit van 19 november 2010, te krijgen, minstens volgende modules van de opleiding hebben gevolgd:
1° module over wettelijk kader, subsidieregeling en essentiële aspecten bij de plaatsing van binnenmuurisolatie, in minimaal 1 lesuur;
2° alle modules, indien een deelnemer de opleiding moet volgen alvorens opnieuw te kunnen deelnemen aan het examen, zoals vermeld in artikel 8.5.1, § 5, vijfde lid van het Energiebesluit van 19 november 2010, in minimaal 7 lesuren.
Om het certificaat van bekwaamheid of het certificaat van bekwaamheid als aspirant te verkrijgen voor de categorie, vermeld in artikel 8.5.1, § 1, 3° van het Energiebesluit van 19 november 2010, moet de kandidaat reeds een getuigschrift hebben behaald voor het slagen voor het examen voor de categorie, vermeld in artikel 8.5.1, § 1, 2° van het Energiebesluit van 19 november 2010.
Om het certificaat van bekwaamheid of het certificaat van bekwaamheid als aspirant voor de categorie, vermeld in artikel 8.5.1, § 1, 6° van het Energiebesluit van 19 november 2010, te verkrijgen, komen de volgende basisberoepen in aanmerking:
1° Elektrotechnische activiteiten;
2° Installatieactiviteiten voor centrale verwarming, klimaatregeling, gas en sanitair;
3° Installateur-frigorist.
De beroepservaring, vermeld in artikel 8.5.1, § 3, 3° van het Energiebesluit van 19 november 2010, betreft volgende ervaring:
1° voor de categorie vermeld in artikel 8.5.1, § 1, 1° : elektrotechnische activiteiten of dakdekkers- en waterdichtingsactiviteiten;
2° voor de categorie vermeld in artikel 8.5.1, § 1, 2° : installatieactiviteiten voor centrale verwarming, klimaatregeling, gas en sanitair of dakdekkers- en waterdichtingsactiviteiten;
3° voor de categorie vermeld in artikel 8.5.1, § 1, 3° : installatieactiviteiten voor centrale verwarming, klimaatregeling, gas en sanitair;
4° voor de categorie vermeld in artikel 8.5.1, § 1, 5° : installatieactiviteiten voor centrale verwarming, klimaatregeling, gas en sanitair;
5° voor de categorie vermeld in artikel 8.5.1, § 1, 6° : elektrotechnische activiteiten of installatieactiviteiten voor centrale verwarming, klimaatregeling, gas en sanitair of installateur-frigorist;
6° voor de categorie vermeld in artikel 8.5.1, § 1, 7° : boorder of geologie;
7° voor de categorie vermeld in artikel 8.5.1, § 1, 8° : binnenmuurisolatiewerkzaamheden.
```

### flemish-energy-decree-2010 p-85daf17d88995287cf939e5b (cited by lk-ee8072ce-6b8a-4170-81c9-3ca62fdfb31e)

```text
§ 4. ...
```

### flemish-energy-decree-2010 p-53cc2d1c60b9a94265eddfb6 (context by lk-ee8072ce-6b8a-4170-81c9-3ca62fdfb31e)

```text
§6. Voor de controle op de voorwaarden tot deelname aan het centraal examen en de erkenningsvoorwaarden voor energiedeskundigen worden de volgende categorieën van persoonsgegevens verwerkt in de energieprestatiecertificatendatabank:
1° de identificatiegegevens van de energiedeskundige;
2° de datum van betaling van de retributie voor deelname aan het centraal examen;
3° de inschrijvingsdatum voor het centraal examen;
4° de datum van het examenresultaat;
5° het examenresultaat.
Het VEKA is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming, van de gegevens die opgenomen worden in de Energieprestatiecertificatendatabank.
Bij de verwerking van de persoonsgegevens van de betrokkenen worden passende technische en organisatorische maatregelen gehandhaafd zodat de verwerking voldoet aan de vereisten van de algemene verordening gegevensbescherming en de bescherming van de rechten van de betrokkenen wordt gewaarborgd. Daarbij worden de passende technische en organisatorische maatregelen genomen om een overeenkomstig het risico afgestemd beveiligingsniveau te waarborgen conform artikel 32 van de algemene verordening gegevensbescherming.
Voor de verwerkingen van de persoonsgegevens van de betrokkenen worden de gepaste technische en organisatorische maatregelen tegen onbevoegde of onrechtmatige verwerking genomen en wordt op regelmatige basis de geschiktheid van die veiligheidsmaatregelen geëvalueerd en waar nodig aangepast.
Het VEKA neemt passende maatregelen opdat de betrokkenen overeenkomstig artikel 12 van de algemene verordening gegevensbescherming in een beknopte, transparante, begrijpelijke en gemakkelijk toegankelijke vorm en in duidelijke en eenvoudige taal toegang heeft tot de noodzakelijke informatie en communicatie in verband met de verwerking van zijn persoonsgegevens.
Bij de verwerking van de persoonsgegevens van de betrokkenen worden alle redelijke maatregelen genomen om ervoor te zorgen dat de persoonsgegevens juist zijn en indien nodig geactualiseerd worden. Onjuiste persoonsgegevens worden onmiddellijk gewist of verbeterd.
De betrokkenen bij de verwerking van de persoonsgegevens in het kader van het centraal examen zijn de energiedeskundigen.
Voor de verwerking van de persoonsgegevens, vermeld in het eerste lid, geldt een bewaartermijn van vijf jaar na het einde van de erkenning als energiedeskundige.
```

### flemish-energy-decree-2010 p-7524295787e767f633acd72f (context by lk-ee8072ce-6b8a-4170-81c9-3ca62fdfb31e)

```text
§ 5. Om te mogen deelnemen aan het examen, vermeld in artikel 8.4.1, § 2, 1°, moet de kandidaat meer dan 60 % aanwezig zijn tijdens de verplichte opleidingsmodules.
De minister kan bepalen welke opleidingsmodules in elk geval verplicht te volgen zijn.
Om te slagen op het examen, vermeld in artikel 8.4.1, § 2, 1°, moet de kandidaat op elk deel van het examen een score van minstens 60 % halen, en mogen er geen zware fouten zijn gemaakt op de vereiste basiscompetenties, waarbij de fout aanleiding kan geven tot het niet correct of inefficiënt functioneren van de installatie of een risico inhoudt voor de installateur of de gebruiker.
De erkende exameninstelling verstrekt de geslaagde kandidaat een getuigschrift.
Kandidaten die niet voor het examen slagen, kunnen zich voor die categorie maar eenmaal opnieuw inschrijven voor een nieuw examen, op voorwaarde dat ze nog steeds voldoen aan de voorwaarden, vermeld in paragraaf 3 of 4. Kandidaten die niet slagen voor een deel van het examen, hebben de mogelijkheid enkel dit deel te hernemen. Als ze voor dat nieuwe examen niet slagen, kunnen ze pas opnieuw deelnemen aan een volgend examen nadat ze voor die categorie de opleiding, vermeld in paragraaf 3, eerste lid, 1° of paragraaf 4, eerste lid, 1° opnieuw gevolgd hebben.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-2fa7ce98a7e12b02d507e30e (context by lk-b841c6e5-9df9-4338-9b62-546eee4fa1ad)

```text
Art. 6.10.3.1, §2 | Operatoren van bestaande vast opgestelde zendantennes die kennisgevingsplichtig zijn geworden vanaf 31 juli 2022, dienen een kennisgeving in vóór 31 juli 2023. In afwijking van artikel 6.10.2.2bis, § 1, mag de exploitatie worden voortgezet. Een conformiteitsattest vermeld in artikel 6.10.2.2., afgeleverd voor 31 juli 2022 geldt als kennisgeving vermeld in artikel 6.10.2.2bis.
6.14.3, eerste lid | De netbeheerder van een hoogspanningsverbinding houdt een register bij dat de stroombelasting van de hoogspanningsverbindingen in kwartierwaarden bevat. Het voormelde register wordt actueel gehouden en bevat de belastingscijfers voor een periode van minstens één jaar. Als de hoogspanningsverbinding nog geen volledig jaar in gebruik is genomen, bevat het voormelde register alle beschikbare belastingscijfers vanaf de ingebruikname.
6.14.3, tweede lid | De netbeheerder houdt het register, vermeld in het eerste lid, ter beschikking van de toezichthouder of het departement. Op verzoek van de toezichthouder of het departement, bezorgt de netbeheerder een kopie van het register, vermeld in het eerste lid, dat is bijgewerkt tot en met de dag van het voormelde verzoek.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-6613a4be49ceb79993dc5fac (cited by lk-b841c6e5-9df9-4338-9b62-546eee4fa1ad)

```text
ART 16. (vanaf 2026-11-03)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu (VLAREL), wordt beschouwd als een inbreuk:
Algemene gebruikseisen
artikel | wettelijke verplichting
34, §2 | De erkende persoon past de normen en codes van goed praktijk toe die voor het gebruik van de erkenning in het Vlaamse Gewest van toepassing zijn.
34, §3 | De erkende persoon beschikt over een verzekering tot dekking van de burgerrechtelijke aansprakelijkheid, inclusief de beroepsaansprakelijkheid, ten gevolge van het gebruik van de erkenning. In afwijking hiervan zijn de opleidingscentra verzekerd voor de ongevallen, schade en de burgerrechtelijke aansprakelijkheid van leraren en studenten.
34, §4, eerste zin | De attesten, vaststellingen, verslagen en andere documenten die door een erkende persoon worden afgeleverd, zijn voldoende duidelijk en uitgebreid zodat het uit de lezing ervan mogelijk is om na te gaan of aan de reglementaire voorschriften is voldaan.
34, §4, tweede zin | Die attesten, vaststellingen, verslagen en andere documenten worden ondertekend door de erkende persoon.
34, §5, eerste lid | De erkende persoon deelt elke wijziging in de identificatiegegevens, elke wijziging van de gegevens waardoor hij niet meer voldoet aan de erkenningsvoorwaarden of de gebruikseisen, of de definitieve stopzetting van het gebruik van de erkenning onverwijld mee aan de bevoegde afdeling.
34, §5, tweede lid | De erkende persoon stelt aan de bevoegde afdeling alle inlichtingen en documenten ter beschikking waar ze om vraagt met betrekking tot de erkenning en richt zich naar de instructies die door de bevoegde afdeling en de toezichthouders worden gegeven.
34, §6 | Het is de erkende persoon, zelfs na het beëindigen van zijn functie, verboden vertrouwelijke gegevens kenbaar te maken, waarvan hij ten gevolge van zijn opdrachten kennis heeft gekregen.
34, §7 | Overheidspersoneel kan zijn erkenning niet gebruiken als het met betrekking tot de erkenning of de taken van de erkenninghouder een adviserende, toezichthoudende of beslissende functie uitoefent.
34, §8 | De erkende persoon verleent zijn medewerking aan periodieke evaluaties die door de bevoegde afdeling worden opgezet.
34, §9 | De erkende persoon legt jaarlijks en dit ten laatste op 31 mei van het betreffende jaar een bewijs van betaling van de retributie, vermeld in artikel 54/1, §2, voor aan de bevoegde afdeling.
34, §10 | De erkende natuurlijke persoon toont op verzoek van de klant een geldig identiteitsbewijs.
Bijzondere gebruikseisen voor deskundigen
artikel | wettelijke verplichting
35, 1° | De erkende milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, vermeld in artikel 6, 1°, a): 1° beschikt over het behoorlijk onderhouden materiaal dat voldoet aan alle reglementaire eisen en dat noodzakelijk is voor de uitvoering van de taken waarvoor de erkenning werd verkregen;
35, 2° | De erkende milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, vermeld in artikel 6, 1°, a): 2° beschikt over de nodige vakliteratuur en technische gegevens over de uit te voeren taken met betrekking tot de erkenning;
35, 3° | De erkende milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, vermeld in artikel 6, 1°, a): 3° bezorgt uiterlijk één maand na het opstellen van het attest van prototypekeuring van een houder, een permanent lekdetectiesysteem of een overvulbeveiliging als vermeld in respectievelijk bijlage 5.17.2, bijlage 5.17.3 en bijlage 5.17.7 van titel II van het VLAREM, een kopie van het attest of verslag dat hij opmaakt naar aanleiding van de prototypekeuring aan het departement;
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-d28623f96ffa02d76d29b474 (context by lk-b841c6e5-9df9-4338-9b62-546eee4fa1ad)

```text
36, 1° | De erkende milieudeskundige in de discipline bodemcorrosie, vermeld in artikel 6, 1°, b): 1° beschikt over het behoorlijk onderhouden materiaal dat voldoet aan alle reglementaire eisen en dat noodzakelijk is voor de uitvoering van de taken waarvoor de erkenning werd verkregen;
36, 2° | De erkende milieudeskundige in de discipline bodemcorrosie, vermeld in artikel 6, 1°, b): 2° beschikt over de nodige vakliteratuur en technische gegevens over de uit te voeren taken met betrekking tot de erkenning;
37, 1° | De erkende milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 6, 1°, c), 1) en 2): 1° beschikt minstens over de apparatuur, vermeld in bijlage 8, die bij dit besluit is gevoegd;
37, 2° | De erkende milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 6, 1°, c), 1) en 2): 2° kan de nodige software voor het uitvoeren van zijn taken hanteren en de resultaten ervan correct interpreteren;
37, 3° | De erkende milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 6, 1°, c), 1) en 2): 3° houdt een kwaliteitshandboek bij dat minstens de inhoud, vermeld in bijlage 7, die bij dit besluit is gevoegd, bevat;
37, 4° | De erkende milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 6, 1°, c), 1) en 2): 4° beschikt over de nodige vakliteratuur en gegevens over de uit te voeren taken met betrekking tot de erkenning;
37, 5° | De erkende milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 6, 1°, c), 1) en 2): 5° blijft op de hoogte van de recentste ontwikkelingen en wetgeving inzake de discipline geluid en trillingen door jaarlijks een bijscholing van minstens acht uur te volgen;
37, 6° | De erkende milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 6, 1°, c), 1) en 2): 6° keurt de sonometers die door de overheden, belast met de controle op de toepassing van de wet Geluidshinder en de uitvoeringsbesluiten ervan, worden aangeboden, en levert daarvan een attest af dat de deugdelijkheid en de nauwkeurigheid van de apparatuur waarborgt voor een periode van twaalf maanden;
37, 7° | De erkende milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 6, 1°, c), 1) en 2): 7° heeft geen rechtstreeks belang in een bedrijf dat apparaten, toestellen of andere akoestische producten die met geluidsmeting of lawaaibestrijding te maken hebben, fabriceert of verhandelt;
37, 8° | De erkende milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 6, 1°, c), 1) en 2): 8° houdt de logboeken en de procedures, vermeld in bijlage 7/1, die bij dit besluit is gevoegd, ten minste vijf jaar bij;
37, 9° | De erkende milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 6, 1°, c), 1) en 2): 9° kalibreert de meetapparatuur op de tijdstippen die hieronder aangegeven worden, en houdt de resultaten daarvan bij in een logboek: a) eerstelijnskalibratie: ijking van meetapparatuur voor en na elke meting; b) tweedelijnskalibratie: jaarlijkse reciproque ijking van meetapparatuur met behulp van een extern gekalibreerd referentiemeetapparaat; c) derdelijnskalibratie: tweejaarlijkse externe ijking van een referentiemeetapparaat;
37, 10° | De erkende milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 6, 1°, c), 1) en 2): 10° houdt de meetgegevens van onderzoeken in het kader van de erkenning ten minste vijf jaar bij.
38, 1°, eerste 18 woorden | De erkende MER-deskundige, vermeld in artikel 6, 1°, d): 1° beschikt over de nodige software voor het voorspellen van effecten van plannen en projecten op mens en milieu ...
38, 1°, laatste 9 woorden | De erkende MER-deskundige, vermeld in artikel 6, 1°, d): 1° ... kan die hanteren en de resultaten ervan correct interpreteren;
38, 2° | De erkende MER-deskundige, vermeld in artikel 6, 1°, d): 2° beschikt over de nodige vakliteratuur en gegevens over de uit te voeren taken met betrekking tot de erkenning;
38, 3° | De erkende MER-deskundige, vermeld in artikel 6, 1°, d): 3° blijft op de hoogte van de recentste ontwikkelingen en wetgeving inzake de discipline waarvoor hij erkend is, door daarvoor jaarlijks een bijscholing van minstens acht uur te volgen per discipline;
39, 1°, eerste 22 woorden | De erkende VR-deskundige, vermeld in artikel 6, 1°, e): 1° beschikt over de nodige software voor het berekenen van risico's voor mens en milieu bij industriële ongevallen waarbij gevaarlijke stoffen betrokken zijn ...
39, 1°, laatste 9 woorden | De erkende VR-deskundige, vermeld in artikel 6, 1°, e): 1° ... kan die hanteren en de resultaten ervan correct interpreteren;
39, 2° | De erkende VR-deskundige, vermeld in artikel 6, 1°, e): 2° beschikt over de nodige vakliteratuur en gegevens over de uit te voeren taken met betrekking tot de erkenning;
39, 3° | De erkende VR-deskundige, vermeld in artikel 6, 1°, e): 3° blijft op de hoogte van de recentste ontwikkelingen en wetgeving inzake veiligheidsrapportage door daarvoor jaarlijks een bijscholing van minstens acht uur te volgen;
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-6648b13f702164d72174f466 (context by lk-b841c6e5-9df9-4338-9b62-546eee4fa1ad)

```text
43/9, §8 | Het erkende opleidingscentrum, vermeld in paragraaf 1, behandelt en onderzoekt klachten, ingediend door de bevoegde afdeling.
43/9, §9 | Het erkende opleidingscentrum, vermeld in paragraaf 1, zorgt ervoor dat de examenjuryleden goed op de hoogte zijn van de relevante examenmethoden en examendocumenten.
43/10, §1, eerste lid | Het erkende opleidingscentrum voor het uitreiken van het certificaat van bekwaamheid en bijscholing voor klimaatregelingsapparatuur in bepaalde motorvoertuigen, vermeld in artikel 6, 4°, l), organiseert de opleiding met het bijhorende examen voor personen die het certificaat van bekwaamheid voor klimaatregelingsapparatuur in bepaalde motorvoertuigen willen behalen en organiseert, in voorkomend geval, de bijscholing en het bijscholingsexamen of, in voorkomend geval, het bijscholingsexamen voor personen die het certificaat van bijscholing voor klimaatregelingsapparatuur in bepaalde motorvoertuigen willen behalen. Het erkende opleidingscentrum bepaalt de inhoud van de opleiding en de bijscholing en het examen aan de hand van de onderwerpen, vermeld in de bijlage bij verordening nr. 307/2008.
43/10, §1, derde lid | Het examen bestaat uit twee onderdelen: 1° een theoretisch onderdeel; 2° een praktisch onderdeel.
43/10, §1, vijfde lid | Het erkende opleidingscentrum verifieert de identiteit van de deelnemer bij het examen aan de hand van een geldig identiteitsbewijs.
43/10, §2, eerste lid | Het erkende opleidingscentrum, vermeld in paragraaf 1, reikt binnen een maand na een examen een certificaat van bekwaamheid of, in voorkomend geval, van bijscholing voor klimaatregelingsapparatuur in bepaalde motorvoertuigen uit nadat een persoon de opleiding of, in voorkomend geval, de bijscholing gevolgd heeft en geslaagd is voor het bijhorende examen, of, in voorkomend geval, het bijscholingsexamen vermeld in paragraaf 1.
43/10, §2, tweede lid, eerste zin | Het certificaat bevat minstens de gegevens, vermeld in bijlage 14, die bij dit besluit is gevoegd.
43/10, §2, tweede lid, tweede zin | Voor de opmaak van het certificaat volgt het opleidingscentrum de instructies van de bevoegde afdeling.
43/10, §2, tweede lid, derde zin | Een kopie van het uitgereikte certificaat wordt gedurende ten minste vijf jaar bewaard en ter beschikking gehouden van de bevoegde afdeling en de toezichthouder.
43/10, §2, derde lid | Het erkende opleidingscentrum, vermeld in paragraaf 1, registreert binnen de maand na elk examen het certificaat via de elektronische weg die de bevoegde afdeling vastlegt, waarbij minstens de gegevens, vermeld in bijlage 15, 5° en 10°, die bij dit besluit is gevoegd, aan de bevoegde afdeling worden bezorgd.
43/10, §3, eerste zin | Het erkende opleidingscentrum, vermeld in paragraaf 1, stelt binnen de maand na elk examen een verslag van de examenzitting op.
43/10, §3, tweede zin | Dat verslag wordt ondertekend door de aanwezige examenjuryleden en bevat minstens de gegevens, vermeld in bijlage 15, die bij dit besluit is gevoegd.
43/10, §3, derde zin | Het verslag wordt gedurende ten minste vijf jaar bewaard en ter beschikking gehouden van de bevoegde afdeling en de toezichthouder.
43/10, §5 | Het erkende opleidingscentrum, vermeld in paragraaf 1, beschikt over de nodige infrastructuur, apparatuur, instrumenten en materialen om de opleiding, de bijscholing en de examens, vermeld in paragraaf 1, te organiseren.
43/10, §6 | Het erkende opleidingscentrum, vermeld in paragraaf 1, houdt een register bij met de resultaten van de examens van de voorbije vijf jaar.
43/10, §7, eerste zin | Het erkende opleidingscentrum, vermeld in paragraaf 1, brengt de bevoegde afdeling, minstens een maand voor een opleiding of bijscholing van start gaat , op de hoogte van de plaats en het tijdstip van de geplande opleiding en het bijhorend examen, bijscholing en het bijscholingsexamen of, in voorkomend geval, het bijscholingsexamen.
43/10, §7, tweede zin | Het erkende opleidingscentrum moet, als daarom wordt verzocht door de bevoegde afdeling, personeelsleden de mogelijkheid bieden om de opleidingen, bijscholingen en examens bij te wonen.
43/10, §8 | Het erkende opleidingscentrum, vermeld in paragraaf 1, behandelt en onderzoekt klachten, ingediend door de bevoegde afdeling.
Bijzondere gebruikseisen voor laboratoria
artikel | wettelijke verplichting
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-c5b80920468211aba5e8cc14 (cited by lk-b841c6e5-9df9-4338-9b62-546eee4fa1ad; excerpt; retrieve the complete passage with source.passages)

```text
[... 3029 characters before]
cumenten ter beschikking die ze vragen in het kader van de audit.
46, §3, tweede zin | Het erkende laboratorium geeft op verzoek van de bevoegde afdeling het nodige gevolg aan het auditverslag en legt in voorkomend geval een plan van aanpak met corrigerende maatregelen en termijnen van uitvoering voor aan de bevoegde afdeling en het referentielaboratorium van het Vlaamse Gewest.
46, §3, vierde zin | Het erkende laboratorium voert de corrigerende maatregelen uit binnen de termijn die is opgenomen in het goedgekeurde plan van aanpak.
47, eerste zin | Het erkende laboratorium verleent op elk moment toegang tot het laboratorium aan de bevoegde afdeling en de bevoegde personeelsleden van het referentielaboratorium van het Vlaamse Gewest.
47, tweede zin | Het erkende laboratorium, vermeld in artikel 6, 5°, c), verleent bovendien op elk moment toegang tot het laboratorium aan de subentiteit van het Departement Omgeving, bevoegd voor bodembescherming.
48, eerste lid | Het erkende laboratorium beschikt voor ten minste één parameter per discipline waarvoor het erkend is, over een ISO/IEC 17025-accreditatie met betrekking tot de te volgen methoden, vermeld in artikel 45. Voor de overige parameters waarvoor het laboratorium erkend is, wordt ISO/IEC 17025 met betrekking tot de te volgen methoden, vermeld in artikel 45, toegepast.
48, tweede lid, 17e tot en met 34e woord | ... op voorwaarde dat het ISO/IEC 17025 met betrekking tot de te volgen methoden, vermeld in artikel 45, toepast: ...
49, eerste zin | Op de verslagen en andere documenten die afgeleverd worden door een erkend laboratorium, wordt een erkenningslogo aangebracht en wordt duidelijk vermeld voor welke uitgevoerde monsternemingen, metingen, beproevingen en analyses het laboratorium erkend is en voor welke niet.
49, tweede zin | De verslagen en andere documenten worden gedurende ten minste vijf jaar bewaard en ter beschikking gehouden van de bevoegde afdeling en het referentielaboratorium van het Vlaamse Gewest.
50, §1, eerste zin | Alle gegevens van de monsternemingen, metingen, beproevingen en analyses die nuttig kunnen zijn, worden bijgehouden en blijven op dusdanige wijze bewaard dat een controle mogelijk is, zowel op het verloop van de verrichtingen als op de wijze waarop de resultaten verkregen zijn.
50, §1, tweede zin | Die gegevens blijven gedurende ten minste drie jaar bewaard en worden ter beschikking gehouden van de bevoegde afdeling en het referentielaboratorium van het Vlaamse Gewest.
50, §2, eerste lid | Het erkende laboratorium stelt over de uitgevoerde monsternemingen, metingen, beproevingen en analyses telkens een verslag op dat op zijn minst de volgende gegevens bevat: 1° de naam en hoedanigheid van de persoon die de monsters genomen heeft, de volledige identificatie van de monsters en de datum van de monsterneming; 2° het resultaat van de uitgevoerde monsternemingen, metingen, beproevingen en analyses, met vermelding van de gebruikte methode, de meet- en analyseomstandigheden en, in voorkomend geval, de afwijkingen van de monsternemingsmethode, de meet- en analysemethode en de reden daarvoor.
50, §2, tweede lid, eerste zin | Als een erkend laboratorium als vermeld in artikel 6, 5°, e) of f), analyses heeft uitbesteed aan andere erkende laboratoria, vermeldt het an
[... 322 characters after]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-59659a2e4b5cd14d5a6e1bd4 (context by lk-b841c6e5-9df9-4338-9b62-546eee4fa1ad)

```text
52 | Het erkende laboratorium, vermeld in artikel 6, 5°, c), stelt de adviezen met betrekking tot het besluit van de Vlaamse Regering van 24 oktober 2014 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van de steunregelingen van het gemeenschappelijk landbouwbeleid op, conform de Code van goede praktijk bodembescherming.
53/1, §1, eerste zin | Voor bepaalde door de minister vastgestelde monsternemingen en analyses die uitgevoerd worden in het kader van het Mestdecreet of de uitvoeringsbesluiten ervan, wordt een aanmelding gedaan door het erkende laboratorium, vermeld in artikel 6, 5°, d), aan de Mestbank via een webapplicatie die de Mestbank ter beschikking stelt.
53/1, §2, eerste zin | Het erkende laboratorium, vermeld in artikel 6, 5°, d), bezorgt van elke aangemelde monsterneming de analyseresultaten aan de Mestbank.
53/1, §3, eerste lid | Het erkende laboratorium, vermeld in artikel 6, 5°, d), zorgt dat er een gps-datalogger gebruikt wordt bij de monsternemingen.
53/1, §3, tweede lid, eerste zin | Voor bepaalde door de minister vastgestelde monsternemingen worden de dataloggegevens in gps exchange format (gpx) bezorgd aan de Mestbank via een webapplicatie die de Mestbank ter beschikking stelt.
53/1, §4 | Het erkende laboratorium, vermeld in artikel 6, 5°, d), bewaart de resultaten van de kwaliteitscontrole als vermeld in het BAM gedurende ten minste vijf jaar en houdt deze ter beschikking van de Mestbank en het referentielaboratorium van het Vlaamse Gewest.
53/1, §5 | Het erkende laboratorium, vermeld in artikel 6, 5°, d), bewaart het gpx-bestand met de dataloggegevens en het monsternameformulier die de monsternemer aanlevert gedurende ten minste vijf jaar en houdt dat bestand en formulier ter beschikking van de Mestbank en het referentielaboratorium van het Vlaamse Gewest.
53/1, §6, eerste lid | Het erkende laboratorium, vermeld in artikel 6, 5°, d), organiseert een opleiding voor een monsternemer die geregistreerd wil worden. De onderdelen van de inhoud van de opleiding zijn opgenomen in bijlage 23, die bij dit besluit is gevoegd.
53/1, §6, tweede lid | Het erkende laboratorium reikt een bevoegdheidsverklaring uit aan een monsternemer nadat hij de opleiding gevolgd heeft en voldoet aan de eisen die het laboratorium vastgelegd heeft in de procedure voor de opleiding die in het kwaliteitssysteem van het erkende laboratorium opgenomen is.
53/1, §6, derde lid | Als het erkende laboratorium een monsternemer die het geregistreerd heeft, niet langer bevoegd acht, meldt het laboratorium dat onmiddellijk aan de Mestbank, met opgave van de reden waarom het de bevoegdheidsverklaring heeft ingetrokken.
53/1, §8 | Het erkende laboratorium, vermeld in artikel 6, 5°, d), zorgt dat bij de monsternemingen van de bodem de geregistreerde monsternemer conform het kwaliteitssysteem van het erkende laboratorium en het BAM werkt.
53/1, §9 | Het erkende laboratorium, vermeld in artikel 6, 5°, d), zorgt dat de geregistreerde monsternemer gedurende de monsternemingen over het nodige materiaal, vermeld in het BAM, beschikt.
53/2, eerste lid, eerste zin | Voor bepaalde door de minister vastgelegde monsternemingen en analyses die uitgevoerd worden in het kader van het besluit van de Vlaamse Regering van 24 oktober 2014 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van de steunregelingen van het gemeenschappelijk landbouwbeleid, moet het erkende laboratorium, vermeld in artikel 6, 5°, c), een rapportering van de analyseresultaten bezorgen aan de subentiteit van het Departement Omgeving, bevoegd voor bodembescherming.
53/2, §1, eerste en tweede zin | Voor alle monsternemingen die uitgevoerd worden in het kader van het besluit van de Vlaamse Regering van 24 oktober 2014 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van de steunregelingen van het gemeenschappelijk landbouwbeleid doet het erkende laboratorium, vermeld in artikel 6, 5°, c), een aanmelding bij de subentiteit van het Departement Omgeving, bevoegd voor bodembescherming. De aanmelding wordt gedaan via een webapplicatie.
53/2, §2, eerste lid | Het erkende laboratorium, vermeld in artikel 6, 5°, c), zorgt dat er een gps-datalogger gebruikt wordt bij de monsternemingen.
53/2, §2, tweede lid, eerste zin | Het gpx-bestand met de dataloggegevens wordt bezorgd aan de subentiteit van het Departement Omgeving, bevoegd voor bodembescherming, via een webapplicatie.
53/2, §3 | Het erkende laboratorium, vermeld in artikel 6, 5°, c), bewaart de resultaten van de kwaliteitscontrole als vermeld in het BOC gedurende ten minste vijf jaar en houdt deze ter beschikking van het departement en het referentielaboratorium van het Vlaamse Gewest.
53/2, §4 | Het erkende laboratorium, vermeld in artikel 6, 5°, c), bewaart het gpx-bestand met de dataloggegevens en het monsternameformulier die de monsternemer aanlevert, en het advies als vermeld in de Code van goede praktijk bodembescherming gedurende ten minste vijf jaar en houdt dat bestand, formulier en advies ter beschikking van het departement en het referentielaboratorium van het Vlaamse Gewest.
53/2, §5, eerste lid | Het erkende laboratorium, vermeld in artikel 6, 5°, c), organiseert een opleiding voor een monsternemer die geregistreerd wil worden. De onderdelen van de inhoud van de opleiding zijn opgenomen in bijlage 23, die bij dit besluit is gevoegd.
53/2, §5, tweede lid | Het erkende laboratorium reikt een bevoegdheidsverklaring uit aan een monsternemer nadat hij de opleiding gevolgd heeft en voldoet aan de eisen die het laboratorium vastgelegd heeft in de procedure voor de opleiding die in het kwaliteitssysteem van het erkende laboratorium opgenomen is.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-7a3b7d9c4ceabaf187d71e15 (context by lk-b841c6e5-9df9-4338-9b62-546eee4fa1ad)

```text
ART 25. (vanaf 2026-04-01)
De volgende regelgevende teksten treden in werking op 1 april 2026:
1° hoofdstuk 2 tot en met 10, 12 tot en met 14, 16 tot en met 22, 24, 28 en 29 van het decreet van 26 april 2024 tot wijziging van diverse decreten, wat betreft de implementatie van het kaderdecreet Vlaamse Handhaving van 14 juli 2023;
2° artikel 57ter van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, ingevoegd bij decreet van 26 april 2019;
3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-4c9897f575ba170c8670cff4 (cited by lk-b841c6e5-9df9-4338-9b62-546eee4fa1ad)

```text
ART 20. (vanaf 2026-04-01)
De volgende regelingen worden opgeheven:
1° het besluit van de Vlaamse regering van 28 april 2000 betreffende de administratieve geldboete voor het overtreden van een stakingsbevel, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 7 juli 2023;
2° het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het laatst gewijzigd bij besluit van de Vlaamse Regering van 31 januari 2025;
3° het besluit van de Vlaamse Regering van 4 september 2009 betreffende de selectiecriteria en de vergoedings-, presentie- en reiskostenregeling van de leden van de Hoge Raad voor de Handhavingsuitvoering, gewijzigd bij het besluit van de Vlaamse Regering van 9 februari 2018;
4° het Handhavingsbesluit Ruimtelijke Ordening van 9 februari 2018, gewijzigd bij het besluit van 7 juli 2023;
5° het ministerieel besluit van 23 juli 2020 over het model tot aanvraag van een minnelijke schikking inzake ruimtelijke ordening;
6° het ministerieel besluit van 11 februari 2022 over het model tot aanvraagformulier en herstelattest inzake ruimtelijke ordening.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-9821ac0879adc3b2676e99bd (context by lk-b841c6e5-9df9-4338-9b62-546eee4fa1ad)

```text
ART 1. (vanaf 2026-04-01)
Dit besluit wordt aangehaald als: het Omgevingshandhavingsbesluit van 23 mei 2025.
```

### flemish-vlarel-2010 p-e00d196c29741582874d3a6e (context by lk-b841c6e5-9df9-4338-9b62-546eee4fa1ad)

```text
ART. 85. (vanaf 2011-01-01)
Bijlage IV, V, VI en de regel met de woorden « artikel 1.3.3.1, 3° » en de woorden « De erkende milieudeskundige moet verder over een kwaliteitshandboek beschikken » van bijlage VII van hetzelfde besluit worden opgeheven.
De regels met de volgende woorden van bijlage IX van hetzelfde besluit worden opgeheven :
19, derde zin | De technicus is ertoe gehouden binnen de 14 kalenderdagen na datum van de beslissing tot intrekking van de erkenning het origineel van zijn erkenningsbewijs ervan aan de afdeling te bezorgen.
20, § 1 | Verplichtingen van een erkende technicus § 1. De erkende technicus verstrekt aan de afdeling of aan de toezichthoudende ambtenaar alle inlichtingen en documenten die gevraagd worden, en toont het materiaal dat hij gebruikt bij het uitvoeren van de keuring, de onderhoudsbeurt of de verwarmingsaudit.
20, § 2 | Verplichtingen van een erkende technicus § 2. De erkende technicus stelt de afdeling binnen een maand per aangetekend schrijven in kennis van elke wijziging in de gegevens die verband houden met zijn erkenning.
21, § 1, tweede zin | Het certificaat wordt opgemaakt volgens het model in bijlage V bij dit besluit.
27, § 1 | Verplichtingen van een erkend opleidingscentrum § 1. Het erkende opleidingscentrum meldt tijdens de erkenningsperiode zonder verwijl elke wijziging in de gegevens die tot de erkenning geleid hebben aan de afdeling.
27, § 2 | Verplichtingen van een erkend opleidingscentrum § 2. Het erkende opleidingscentrum licht de afdeling vooraf en tijdig in over de geplande lessen en examens.
27, § 3 | Verplichtingen van een erkend opleidingscentrum § 3. Het erkende opleidingscentrum deelt de afdeling al de inlichtingen mee en stelt aan de afdeling alle documenten ter beschikking waar ze om vraagt.
```

### flemish-vlarel-2010 p-83cc2f4d52fb3f634ae36861 (cited by lk-b841c6e5-9df9-4338-9b62-546eee4fa1ad)

```text
ART. 86. (vanaf 2011-01-01)
Aan hetzelfde besluit wordt een bijlage XXII toegevoegd, die als bijlage 11 bij dit besluit is gevoegd.
```

### flemish-vlarel-2010 p-d952434149ff1c8eae488079 (context by lk-b841c6e5-9df9-4338-9b62-546eee4fa1ad)

```text
ART. 87. (vanaf 2011-01-01)
De volgende regelingen worden opgeheven :
1° het koninklijk besluit van 2 april 1974 houdende de voorwaarden en modaliteiten voor de erkenning van de laboratoria en lichamen die, in het kader van de bestrijding van de geluidshinder, belast zijn met het beproeven van en de controle op apparaten en inrichtingen, gewijzigd bij het koninklijk besluit van 15 april 1977 en de besluiten van de Vlaamse Regering van 12 december 2008 en 29 mei 2009;
2° het besluit van de Vlaamse Regering van 22 maart 1984 tot vaststelling van de voorwaarden voor de erkenning van laboratoria ter uitvoering van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer, gewijzigd bij de besluiten van de Vlaamse Regering van 7 januari 1992, 29 juni 1994 en 29 mei 2009;
3° het besluit van de Vlaamse Regering van 23 maart 1989 houdende organisatie van de milieueffectbeoordeling van bepaalde categorieën van hinderlijke inrichtingen, gewijzigd bij de besluiten van de Vlaamse Regering van 27 april 1994, 25 januari 1995, 24 mei 1995, 4 februari 1997, 10 maart 1998, 23 april 2004, 10 december 2004, 7 maart 2008 en 4 december 2009;
4° het besluit van de Vlaamse Regering van 23 maart 1989 houdende bepaling voor het Vlaamse Gewest van de categorieën van werken en handelingen, andere dan hinderlijke inrichtingen, waarvoor een milieueffectrapport is vereist voor de volledigheid van de aanvraag om bouwvergunning, gewijzigd bij de besluiten van de Vlaamse Regering van 25 januari 1995, 4 februari 1997, 10 maart 1998, 10 december 2004, 7 maart 2008 en 4 december 2009;
5° het besluit van de Vlaamse Regering van 29 juni 1994 tot vaststelling van de voorwaarden voor de erkenning van laboratoria voor wateranalyse, gewijzigd bij de besluiten van de Vlaamse Regering van 23 april 2004 en 7 maart 2008.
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

### flemish-foreign-workers-amendment-2024-12-20 p-dd93c4d1190dfdc98c4752b3 (context by lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882)

```text
De Vlaamse minister, bevoegd voor werk, is belast met de uitvoering van dit besluit.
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

### flemish-foreign-workers-amendment-2025-10-24 p-93b5afb094bb53ead2422728 (cited by lk-63e7d908-4aab-472d-a92b-fd156b86a1a9)

```text
Rechtsgronden
Dit besluit is gebaseerd op:
- de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, artikel 12/4, §1, tweede lid, 2°, ingevoegd bij het decreet van 27 oktober 2023 en vervangen bij het decreet van 27 juni 2025, vierde lid, ingevoegd bij het decreet van 23 december 2016 en vervangen bij het decreet van 27 oktober 2023, en zesde lid, ingevoegd bij het decreet van 27 oktober 2023 en gewijzigd bij het decreet van 27 juni 2025;
- het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling, artikel 5, 15°.
Vormvereisten
De volgende vormvereisten zijn vervuld:
- De Vlaamse minister, bevoegd voor het budgettair beleid, heeft zijn akkoord gegeven op 8 juli 2025.
- De SERV heeft advies gegeven op 24 juli 2025 en 28 juli 2025.
- De Raad van State heeft advies nr. 78.161/16 gegeven op 1 oktober 2025.
Motivering
Dit besluit is gebaseerd op de volgende motieven:
- Het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004 en het decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te stimuleren voorziet in een optimalisering van de bepalingen over ketenaansprakelijkheid, om constructies die als doel hebben de verantwoordelijkheid bij illegale tewerkstelling van buitenlandse werknemers te ontlopen, tegen te gaan. Met het voormelde decreet is een zorgvuldigheidsplicht ingevoerd, waarbij een onderneming een aantal documenten moet laten aanbrengen door zijn rechtstreekse (onder)aannemer. Met het decreet van 27 juni 2025 tot wijziging van artikel 12/3 en 12/4 van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers en artikel 13/6 van het decreet houdende sociaalrechtelijk toezicht van 30 april 2004 is bepaald om het toepassingsgebied van die zorgvuldigheidsplicht initieel te beperken tot de risicosectoren, en ook uit te breiden naar de professionele opdrachtgever.
Met dit besluit worden de bepalingen in het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers daarmee in overeenstemming gebracht en worden de risicosectoren bepaald. Daarnaast worden er wijzigingen aangebracht over de bepalingen over de wijze waarop de gegevens moeten worden aangebracht en wordt bepaald hoe de melding aan inspectie moet gebeuren.
- Op verzoek van de sectorfederatie worden er ook een aantal bepalingen toegevoegd aan de gedragscode uitzendactiviteiten, die is opgenomen als bijlage 4 in het besluit van de Vlaamse Regering van 10 december 2010 tot uitvoering van het decreet betreffende de private arbeidsbemiddeling. De sectorfederatie had in het verleden haar eigen gedragscode, maar deze is momenteel niet meer geldig. In de plaats van opnieuw de gelijkwaardigheid aan te vragen voor een eigen gedragscode, wordt de vraag gesteld om enkele bepalingen toe te voegen aan de algemene gedragscode, opgenomen in voormeld besluit. Na de goedkeuring van voorliggend ontwerp van besluit dat deze gedragscode wijzigt, zal de sectorfederatie dan ook met de algemene gedragscode werken.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Onderwijs, Justitie en Werk.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-foreign-workers-amendment-2025-10-24 p-51bf827e066fae7a8796759e (context by lk-63e7d908-4aab-472d-a92b-fd156b86a1a9)

```text
In bijlage 4 van het besluit van de Vlaamse Regering van 10 december 2010 tot uitvoering van het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling, gewijzigd bij het besluit van de Vlaamse Regering van 25 januari 2019, worden de volgende wijzigingen aangebracht:
1° in punt 14° worden de woorden “moet daarbij gesloten worden” opgeheven;
2° in punt 15° worden de woorden “dient daarvan vooraf op de hoogte gebracht” vervangen door de woorden “wordt de uitzendkracht daarvan vooraf op de hoogte gebracht”;
3° punt 17° wordt vervangen door wat volgt:
“17° Als het uitzendbureau ook andere vormen van arbeidsbemiddelingsactiviteiten uitoefent, is het voor uitzendkrachten, kandidaat-uitzendkrachten en werkgevers duidelijk welke activiteit wordt aangeboden. Dat impliceert dat juiste, tijdige en volledige informatie verstrekt wordt over welke activiteit, namelijk arbeidsbemiddeling of terbeschikkingstelling, aangeboden wordt.”;
4° er worden een punt 22° tot en met 26° toegevoegd, die luiden als volgt:
“22° Het bureau verbindt zich ertoe alle personeelsleden een degelijke vorming over de toepasselijke regelgeving aan te bieden en geregeld te controleren of ze op de hoogte zijn van de verplichtingen die uit de reglementering voortvloeien.
23° Het bureau beoogt een dienstverlening van hoogstaande kwaliteit ten aanzien van de gebruiker en brengt de belangen van de personeelsleden van de gebruiker niet in het gedrang.
24° Het bureau selecteert zijn uitzendkrachten rekening houdend met hun vorming, beroepsbekwaamheid, beroepsverleden, eventuele referenties in overeenstemming met de geldende regelgeving, en attitude, zodat hun profiel aansluit bij de behoefte en bedrijfscultuur van de gebruiker.
25° Het bureau waakt erover dat al zijn personeelsleden op geen enkele manier misbruik maken van vertrouwelijke informatie waarvan ze kennis krijgen als gevolg van de relatie tussen het bureau en de gebruiker.
26° Het bureau gedraagt zich loyaal, open en respectvol ten aanzien van andere bureaus en concurreert op een eerlijke manier. Het bureau onthoudt er zich van om de reputatie van andere bureaus aan te tasten en om foutieve informatie te verstrekken over die andere bureaus ten aanzien van de gebruiker. Het bureau leeft hierbij de regels uit hoofdstuk 2 van Titel 4 van Boek IV van het Wetboek van economisch recht na.".
```

### flemish-foreign-workers-government-decree-2018 p-7f882754dde995e535a26d74 (context by lk-63e7d908-4aab-472d-a92b-fd156b86a1a9, lk-b3b8422c-4edf-4698-9e51-db878f51130a)

```text
18° stage: het opleidingsprogramma bij een werkgever om kennis, praktijk en ervaring in de beroepswereld op te doen, dat leidt tot een diploma van het hoger onderwijs of dat dient als voortzetting van de voorafgaande studie;
19° uitvoerend samenwerkingsakkoord van 6 december 2018: het samenwerkingsakkoord van 6 december 2018 tussen de Federale Staat, het Waals Gewest, het Vlaams Gewest, het Brussels-Hoofdstedelijk Gewest en de Duitstalige Gemeenschap houdende uitvoering van het samenwerkingsakkoord van 2 februari 2018 tussen de Federale Staat, het Waals Gewest, het Vlaams Gewest, het Brussels-Hoofdstedelijk Gewest en de Duitstalige Gemeenschap met betrekking tot de coördinatie tussen het beleid inzake de toelatingen tot arbeid en het beleid inzake de verblijfsvergunningen en inzake de normen betreffende de tewerkstelling en het verblijf van buitenlandse arbeidskrachten;
19°/1 VDAB: de Vlaamse Dienst voor Arbeidsbemiddeling en Beroepsopleiding, opgericht bij het decreet van 7 mei 2004 tot oprichting van het publiekrechtelijk vormgegeven extern verzelfstandigd agentschap “Vlaamse Dienst voor Arbeidsbemiddeling en Beroepsopleiding”;
20° wet van 30 april 1999: de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers;
21° wettig verblijf: de verblijfssituatie van de vreemdeling die toegelaten of gemachtigd is om op het grondgebied van het Rijk te verblijven voor een periode die negentig dagen niet overschrijdt conform titel I, hoofdstuk II, of titel II, van de wet van 15 december 1980 betreffende de toegang tot het grondgebied, het verblijf, de vestiging en de verwijdering van vreemdelingen, of voor een periode van meer dan negentig dagen conform titel I, hoofdstuk III, van de voormelde wet.
```

### flemish-foreign-workers-amendment-2025-10-24 p-f0288165fbfaeb1d607c4a55 (context by lk-63e7d908-4aab-472d-a92b-fd156b86a1a9)

```text
In hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 27 maart 2020, 8 januari 2021, 8 maart 2024 en 26 april 2024, wordt het opschrift van hoofdstuk 11/1 vervangen door wat volgt:
“Hoofdstuk 11/1. Bepalingen over de zorgvuldigheidsplicht in het kader van ketenaansprakelijkheid”.
```

### flemish-foreign-workers-government-decree-2018 p-203c8bd2208d55c4e00a2641 (context by lk-6eb2b105-6b63-4789-91b1-6568a98c72a6)

```text
§1. De toelating tot arbeid wordt ingetrokken als:
1° voor de aanvraag gebruikgemaakt is van bedrieglijke praktijken, onvolledige, onjuiste of vervalste verklaringen, of als onrechtmatig verkregen gegevens werden bezorgd of onrechtmatig aanpassingen werden verricht;
2° de onderneming of de gastentiteit is opgericht of opereert met als belangrijkste doel de binnenkomst van buitenlandse werknemers te vergemakkelijken, of geen economische of maatschappelijke activiteiten uitvoert;
3° de tewerkstelling strijdig is met de openbare orde of openbare veiligheid, met de wetten en reglementen, of met de internationale overeenkomsten en akkoorden over de indienstneming en tewerkstelling van werknemers van buitenlandse nationaliteit;
4° de werkgever of de gastentiteit de wettelijke en reglementaire verplichtingen voor de tewerkstelling van werknemers niet nakomt, met inbegrip van de loon- en andere arbeidsvoorwaarden die gelden voor de werknemers;
5° de werkgever, de gastentiteit of de werknemer zich niet houdt aan de bijzondere voorwaarden, vermeld in artikel 10.
```

### flemish-foreign-workers-government-decree-2018 p-137c4f67df64ff1ee7ea98da (cited by lk-6eb2b105-6b63-4789-91b1-6568a98c72a6)

```text
§2. De toelating tot arbeid kan ingetrokken worden als:
1° tegen de werkgever, de gastentiteit of hun bestuurders een sanctie uitgesproken is op grond van een van de volgende bepalingen:
a) artikel 12/1, §1, artikel 12/3, §1, of artikel 12/4 van de wet van 30 april 1999;
b) artikel 13/5, artikel 13/6, §2, §4, of §5, van het decreet van 30 april 2004 houdende sociaalrechtelijk toezicht;
c) artikel 22 van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen;
d) artikel 175/1, §1, artikel 181, §1, of artikel 181/1 van het Sociaal Strafwetboek;
e) artikel 229, 232, 233, 234 of 235 van het Sociaal Strafwetboek;
f) artikel 433quinquies tot en met artikel 433octies van het Strafwetboek;
2° de werkgever, de gastentiteit of diens bestuurders in staat van faillissement of van kennelijk onvermogen verkeren, het voorwerp uitmaken van een procedure tot faillietverklaring, of de voorbije vijf jaar failliet zijn verklaard, of een gerechtelijke reorganisatie hebben aangevraagd of verkregen;
3° de werkgever of de gastentiteit zich niet houdt aan de verplichtingen die zijn opgelegd door fiscale, sociaalrechtelijke of vennootschapsrechtelijke wetgeving;
4° de werkgever of de gastentiteit onvoldoende economische of maatschappelijke activiteiten uitoefent die de tewerkstelling van buitenlandse werknemers verantwoordt.
De intrekkingsgrond, vermeld in het eerste lid, 2°, is niet van toepassing op de aanvragen van personen als vermeld in artikel 17, eerste lid, 3°.
De intrekkingsgrond, vermeld in het eerste lid, 1°, e) en f), en 4°, is niet van toepassing op aanvragen van personen als vermeld in artikel 17, eerste lid, 3°, 6°, 7°, 8° en 18°, of op aanvragen van seizoenarbeiders als vermeld in afdeling 2 van hoofdstuk 8.
Bij de beoordeling van de toelating houdt het personeelslid van de bevoegde overheid dat conform artikel 2, §4, is aangewezen rekening met de specifieke omstandigheden die eigen zijn aan de aanvraag, de belangen van de buitenlandse werknemer, het economische belang van de werkgever en het evenredigheidsbeginsel.
```

### flemish-foreign-workers-government-decree-2018 p-8a3c4496ec3b91ffe39abfd2 (context by lk-6eb2b105-6b63-4789-91b1-6568a98c72a6)

```text
§1. Met behoud van de toepassing van de bepalingen van internationale akkoorden zijn de volgende categorieën van personen van rechtswege toegelaten tot arbeid als ze voldoen aan de voorafgaande Limosa-aangifte conform titel IV, hoofdstuk 8, afdeling 2, van de programmawet (I) van 27 december 2006 tot voorafgaande melding voor gedetacheerde werknemers en zelfstandigen, en als hun arbeidsprestaties beperkt zijn tot maximaal negentig dagen binnen een periode van honderdtachtig dagen, berekend conform artikel 6, tweede en derde lid, van de wet van 15 december 1980:
1° de onderdanen van derde landen die geen hoofdverblijfplaats hebben in België en die een van de volgende tijdelijke handelsactiviteiten verrichten die verband houden met de zakelijke belangen van de werkgever, waarbij geen diensten of goederen worden geleverd:
a) het bijwonen van:
1) conferenties en seminaries;
2) interne en externe zakelijke bijeenkomsten;
3) beurzen en tentoonstellingen;
b) het onderhandelen over zakelijke overeenkomsten;
c) het ondernemen van verkoops- of marketingactiviteiten;
d) het uitvoeren van interne audits of klantenaudits;
e) het verkennen van bedrijfsopportuniteiten;
f) het geven of volgen van opleidingen;
2° de personen die naar België gekomen zijn om, voor rekening van een onderneming die in het buitenland gevestigd is, goederen in ontvangst te nemen die door de Belgische nijverheid geleverd zijn;
3° de journalisten die in het buitenland verblijven en die verbonden zijn aan dagbladen die in het buitenland uitgegeven worden of persagentschappen of radio- of televisiestations die in het buitenland gevestigd zijn, en die naar België komen voor de uitoefening van hun opdracht;
4° de werknemers die worden tewerkgesteld in een buitenlandse onderneming en die naar België komen om een opleiding te geven of te volgen in de Belgische zetel van de groep van ondernemingen waartoe hun onderneming behoort, in het kader van een opleidingsovereenkomst tussen de zetels van de groep van ondernemingen;
5° de leidinggevende-ICT, specialist-ICT of stagiair-werknemer-ICT die zijn recht op kortetermijnmobiliteit uitoefent, op voorwaarde dat de bezoldiging niet minder gunstig is dan die van vergelijkbare functies overeenkomstig toepasselijke wetten, collectieve overeenkomsten of praktijken, conform artikel 79;
6° de onderdanen van derde landen die als vertegenwoordigers van hotels, reisbureaus of reisorganisaties, of die als gidsen een congres of beurs bijwonen of daaraan deelnemen of een rondreis begeleiden die is begonnen op het grondgebied van een derde land;
7° vertalers en tolken: de onderdanen van derde landen die als vertalers of tolken diensten verlenen als werknemers van een rechtspersoon die op het grondgebied van een derde land gevestigd is.
In het eerste lid, 5°, wordt onder het recht op kortetermijnmobiliteit verstaan: het recht waarover de onderdaan van een derde land die in het bezit is van een geldige vergunning voor een persoon die binnen een onderneming overgeplaatst is, die afgegeven is door een andere lidstaat, beschikt om op het Belgische grondgebied te verblijven en te werken in elke entiteit die in België is gevestigd en die tot de onderneming of dezelfde groep van ondernemingen behoort, gedurende een maximale periode van negentig dagen binnen een periode van honderdtachtig dagen.
```

### flemish-foreign-workers-amendment-2025-11-28 p-f3bd110eb5969adf722977c0 (context by lk-6eb2b105-6b63-4789-91b1-6568a98c72a6)

```text
In artikel 12, §2, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 8 januari 2021, vervangen bij het besluit van de Vlaamse Regering van 8 maart 2024 en gewijzigd bij het besluit van de Vlaamse Regering van 12 september 2025 worden de volgende wijzigingen aangebracht:
1° punt 1° en 2° worden vervangen door wat volgt:
“1° tegen de werkgever, de gastentiteit, of hun bestuurders of tegen de mandataris gedurende drie jaar voor de aanvraag een sanctie uitgesproken is op grond van een van de volgende bepalingen:
a) artikel 12/1, §1, artikel 12/3, §1, of artikel 12/4 van de wet van 30 april 1999;
b) artikel 13/5, en 13/6, §2, §4, of §5, van het decreet houdende sociaalrechtelijk toezicht van 30 april 2004;
c) artikel 22 van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen;
d) artikel 175/1, §1, artikel 181, §1, of artikel 181/1 van het Sociaal Strafwetboek;
e) artikel 229, 232, 233, 234 of 235 van het Sociaal Strafwetboek;
f) artikel 433quinquies tot en met artikel 433octies van het Strafwetboek;
2° de werkgever, de gastentiteit, de mandataris of de werknemer gedurende drie jaar voor de aanvraag onjuiste, vervalste of onrechtmatig verkregen gegevens, verklaringen of onrechtmatig verrichte aanpassingen heeft gebruikt bij een aanvraag van een toelating tot arbeid;”;
2° er wordt een punt 10° toegevoegd, dat luidt als volgt:
“10° het personeelsbestand van de onderneming of de gastentiteit voor meer dan 80% bestaat uit buitenlandse arbeidskrachten met een toelating tot arbeid van bepaalde duur.”;
3° in het derde lid wordt de zinsnede “eerste lid, 7° tot en met 9°” vervangen door de zinsnede “eerste lid, 1°, e) en f), en 7° tot en met 10°”.
```

### flemish-foreign-workers-amendment-2025-11-28 p-019cd8e06bc0c52c2d6def8e (cited by lk-6eb2b105-6b63-4789-91b1-6568a98c72a6)

```text
In artikel 13, §2, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 8 januari 2021, vervangen bij het besluit van de Vlaamse Regering van 8 maart 2024 en gewijzigd bij het besluit van de Vlaamse Regering van 12 september 2025, worden de volgende wijzigingen aangebracht:
1° in het eerste lid, 1°, inleidende zin, worden de woorden “werkgever of de gastentiteit” vervangen door de zinsnede “werkgever, de gastentiteit of hun bestuurders”;
2° aan het eerste lid, 1°, worden een punt e) en f) toegevoegd, die luiden als volgt:
“e) artikel 229, 232, 233, 234 of 235 van het Sociaal Strafwetboek;
f) artikel 433quinquies tot en met artikel 433octies van het Strafwetboek;”;
3° in het derde lid wordt de zinsnede “eerste lid, 4°” vervangen door de zinsnede “eerste lid, 1°, e) en f), en 4°”.
```

### flemish-foreign-workers-amendment-2025-11-28 p-a6d9b17eab3295adc1b1eaa4 (context by lk-6eb2b105-6b63-4789-91b1-6568a98c72a6)

```text
In artikel 16, §2, eerste lid, 2°, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 8 maart 2024, worden de woorden “een van” vervangen door het woord “al”.
```

### flemish-foreign-workers-amendment-2025-11-28 p-88847a971819fdff33d935a8 (context by lk-6eb2b105-6b63-4789-91b1-6568a98c72a6)

```text
De aanvragen voor een toelating tot arbeid die zijn ingediend uiterlijk op 31 december 2025, worden beoordeeld conform de bepalingen van het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, zoals van kracht vóór 1 januari 2026.
De toelatingen tot arbeid die toegekend zijn met toepassing van artikel 18, §1, van het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers vóór 1 januari 2026, blijven geldig totdat ze verstrijken. Aanvragen tot hernieuwing van die toelating die zijn ingediend door dezelfde werkgever voor dezelfde functie, worden beoordeeld op basis van de bepalingen zoals van kracht vóór 1 januari 2026.
```

### flemish-foreign-workers-amendment-2025-11-28 p-616c26cb9ca9badcb08aaee4 (cited by lk-6eb2b105-6b63-4789-91b1-6568a98c72a6)

```text
Dit besluit treedt in werking op 1 januari 2026, met uitzondering van de artikelen 9, 13 en 15, die in werking treden op een datum die de Vlaamse minister, bevoegd voor werk, bepaalt.
```

### flemish-foreign-workers-amendment-2025-11-28 p-1cb06ef3ec676e4edf2e9a00 (context by lk-6eb2b105-6b63-4789-91b1-6568a98c72a6)

```text
De Vlaamse minister, bevoegd voor werk, is belast met de uitvoering van dit besluit.
```

### flemish-foreign-workers-amendment-2026-09-04 p-2c799f37a2e86833777f1ccb (cited by lk-b3b8422c-4edf-4698-9e51-db878f51130a)

```text
Rechtsgrond
Dit besluit is gebaseerd op:
- de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, artikel 12/4, §1, tweede lid, 2°, ingevoegd bij het decreet van 27 oktober 2023, vervangen bij het decreet van 27 juni 2025 en gewijzigd bij het decreet van 19 juni 2026, en vierde lid, ingevoegd bij het decreet van 27 oktober 2023.
Vormvereisten
De volgende vormvereisten zijn vervuld:
- De Inspectie van Financiën heeft advies gegeven op 20 januari 2026.
- De SERV heeft advies gegeven op 27 februari 2026.
- De Raad van State heeft advies nr. 79.626/16 gegeven op 13 juli 2026.
Motivering
Dit besluit is gebaseerd op de volgende motieven:
- Het paspoort of de reistitel van de buitenlandse werknemer betreft één van de aan te brengen gegevens in het kader van de naleving van de zorgvuldigheidsplicht bij ketenaansprakelijkheid. Dit gegeven kan echter niet voor alle werknemers worden voorgelegd, bv. asielzoekers in procedure, terwijl zij wel legaal kunnen worden tewerkgesteld. Om verwarring en onnodige meldingen te voorkomen, wordt dit gegeven met voorliggend besluit geschrapt.
- Met het decreet van van 19 juni 2026 tot wijziging van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, de wet van 20 juli 2001 tot bevordering van buurtdiensten en -banen, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het decreet van 7 mei 2004 tot oprichting van het publiekrechtelijk vormgegeven extern verzelfstandigd agentschap “Vlaamse Dienst voor Arbeidsbemiddeling en Beroepsopleiding” en het decreet van 10 juni 2016 tot regeling van bepaalde aspecten van alternerende opleidingen wordt de delegatie aan de Vlaamse Regering, vermeld in artikel 12/4 van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, uitgebreid, waardoor de Vlaamse Regering ook bijkomende voorwaarden kan vaststellen waaraan moet zijn voldaan om als risicosector of -activiteit in het kader van ketenaansprakelijkheid te worden beschouwd. Met dit besluit wordt bepaald dat werken in onroerende staat, inclusief de schoonmaaksector, niet als risicoactiviteit worden beschouwd als de werken bepaalde grensbedragen niet overschrijden. Zo wordt het toepassingsgebied gelijkgesteld met dat van de Aangifte van Werken en tegemoetgekomen aan de vraag van de sociale partners om de wetgeving zoveel als mogelijk af te stemmen op bestaande verplichtingen. Daarnaast wordt ook in een uitzondering voorzien voor pakketbezorgers die activiteiten verrichten met een voertuig dat onderworpen is aan de tachograafplicht. Door de mogelijkheid van het uitlezen van tachograafgegevens kunnen sociale inspectiediensten illegale tewerkstelling immers eenvoudiger opsporen dan in sommige andere sectoren waar de illegale tewerkstelling vluchtiger is.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Onderwijs, Justitie en Werk.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-lez-annex-gazette-2017-05-09 p-40c1ff13a12ce02ad833b7b4 (cited by lk-15b39bcf-5a46-4eb3-84f3-fe171b875d84, lk-5e23c5a5-d981-47fb-953f-310a8be6c499)

```text
Art. 86. Cet article reprend, en les fusionnant les articles 97 et 98 de Art. 86. Dit artikel herneemt en versmelt de artikelen 97 en 98 van
l’arrêté royal du 15 juillet 2011. Il porte sur la correction définitive des het koninklijk besluit van 15 juli 2011. Het slaat op de definitieve
quantités qui est effectuée par le pouvoir adjudicateur lorsqu’un verbetering van de hoeveelheden die door de aanbestedende overheid
soumissionnaire a corrigé la quantité d’un ou de plusieurs postes du wordt uitgevoerd wanneer de inschrijver de hoeveelheid heeft aange-
métré récapitulatif ou de l’inventaire. past van een of meerdere posten van de samenvattende opmeting of
van de inventaris.
Puisque les soumissionnaires sont invités à corriger la quantité d’un Gezien de inschrijvers uitgenodigd worden om de hoeveelheid van
ou de plusieurs postes du métré récapitulatif ou de l’inventaire, il een of meerdere posten van de samenvattende opmeting of van de
semble évident que le présent article prescrive au pouvoir adjudicateur inventaris te verbeteren, lijkt het vanzelfsprekend dat dit artikel de
l’obligation de contrôler les corrections et le cas échéant leur rectifica- aanbestedende overheid een verplichting voorschrijft om de verbete-
tion. ringen na te zien en zo nodig recht te zetten.
Selon le paragraphe 1er, alinéa 2, lorsque le soumissionnaire a Wanneer de inschrijver een vermindering van de vermoedelijke
proposé une réduction des quantités présumées et que celle-ci est hoeveelheden heeft voorgesteld en deze door de aanbestedende
acceptée par le pouvoir adjudicateur, le prix total correspondant à la overheid werden aanvaard, wordt de totale prijs die overeenstemt met
quantité ainsi réduite devient forfaitaire. Ce caractère forfaitaire peut de verminderde hoeveelheid volgens paragraaf 1, tweede lid, een
constituer un avantage dans le chef du soumissionnaire concerné forfaitaire prijs. Dit forfaitair karakter kan een voordeel betekenen in
puisqu’il sera le seul à bénéficier de la réduction de la quantité, et donc hoofde van de betrokken inschrijver gezien hij de enige zal zijn die van
d’un prix final réduit pour le classement de son offre. Toutefois, ce deze vermindering van hoeveelheid zal genieten en bijgevolg ook van
soumissionnaire supportera également seul le risque lié à son éven- een lagere eindprijs voor de rangschikking van zijn offerte. Deze
tuelle sous-estimation de la quantité du poste réduit, puisqu’il devra inschrijver zal echter ook alleen het risico dragen dat verbonden is aan
```

### flemish-lez-annex-gazette-2017-05-09 p-a4e7d44ded83f8c6020da1c7 (cited by lk-15b39bcf-5a46-4eb3-84f3-fe171b875d84, lk-5e23c5a5-d981-47fb-953f-310a8be6c499)

```text
dans ce cas exécuter la quantité réelle contre un prix devenu forfaitaire. een eventuele onderschatting van de hoeveelheid van de verminderde
post, want in dit geval zal hij de reële hoeveelheid moeten uitvoeren
tegen een forfaitaire prijs.
L’alinéa 3 dispose que lorsqu’il n’est pas possible pour le pouvoir Het derde lid bepaalt dat, indien het onmogelijk is voor de
adjudicateur de vérifier les modifications d’un poste à quantité aanbestedende overheid om de wijzigingen van een post met vermoe-
présumée, ce dernier maintient la quantité initiale du métré ou de delijke hoeveelheid na te zien, deze laatste de initiële hoeveelheid van
l’inventaire. de opmeting of inventaris behoudt.
Le paragraphe 2 porte sur le calcul du prix d’un poste du métré De tweede paragraaf slaat op de berekening van de prijs van een post
récapitulatif ou de l’inventaire pour lequel un soumissionnaire n’a van de samenvattende opmeting waarvoor de inschrijver geen enkele
indiqué aucun prix. Dans ce cas, le pouvoir adjudicateur peut au choix, prijs aangaf. In dit geval kan de aanbestedende overheid naar eigen
soit écarter l’offre comme étant irrégulière, soit réparer l’omission en keuze ofwel de offerte weren als onregelmatig, ofwel de leemte invullen
appliquant la formule reprise dans le présent projet. met toepassing van de formule die in dit ontwerp is opgenomen.
Dans le dernier alinéa du paragraphe 2, il est précisé que pour le Het laatste lid van paragraaf 2 bepaalt dat de aanbestedende
calcul des valeurs L et X, le pouvoir adjudicateur peut ne pas tenir overheid, voor de berekening van de waarden L en X, gerechtigd is
compte des offres dans lesquelles le prix offert pour le poste concerné geen rekening te houden met de offertes die voor de betrokken post een
est anormal et ce, afin d’éviter qu’un tel prix influence indûment la abnormale prijs vermelden, en dit om te vermijden dat een dergelijke
moyenne. prijs ten onrechte het gemiddelde zou beïnvloeden.
Le paragraphe 3 porte sur le calcul des postes omis par le pouvoir Paragraaf 3 slaat op de berekening van de leemten die de aanbested-
adjudicateur dans le métré récapitulatif ou dans l’inventaire et qui ont ende overheid in de samenvattende opmeting of in de inventaris heeft
été corrigés conformément à l’article 79, § 2. laten staan en die verbeterd werden overeenkomstig het artikel 79, § 2.
```

### flemish-lez-annex-gazette-2017-05-09 p-2d84a96420e4d1ef2cb90ed0 (context by lk-15b39bcf-5a46-4eb3-84f3-fe171b875d84, lk-5e23c5a5-d981-47fb-953f-310a8be6c499)

```text
Selon le 1°, le pouvoir adjudicateur s’assure du bien-fondé de cette Volgens het punt 1° verzekert de aanbestedende overheid zich van de
réparation et la rectifie si nécessaire en fonction de ses propres juistheid van deze rechtzetting en verbetert zij die zo nodig in functie
constatations. van haar eigen vaststellingen.
Lorsque les autres soumissionnaires n’ont pas proposé de prix pour Wanneer de overige inschrijvers geen prijzen hebben voorgesteld
les postes omis, ces prix sont, pour chacun de ces postes, calculés sur la voor de leemten, zullen deze prijzen voor elke post berekend worden
base de la formule reprise dans le présent projet en vue du classe-ment op basis van de formule hernomen in dit ontwerp met het oog op de
des offres et sont maintenus lors de la correction définitive des offres. rangschikking van de offertes en deze blijven aangehouden bij de
definitieve verbetering van de offertes.
Le 2° préconise l’adaptation des facteurs de la formule lorsque Het punt 2° beveelt de aanpassing van de factoren van de formule
plusieurs soumissionnaires ont signalé la même omission. aan wanneer meerdere inschrijvers dezelfde leemte hebben gesigna-
leerd.
Le 3° précise que le prix unitaire d’un poste omis est obtenu en Het punt 3° verduidelijkt dat de eenheidsprijs van een leemte
divisant la somme S par la quantité correspondante, telle qu’elle a été bekomen wordt door de som S te delen door de overeenstemmende
éventuellement rectifiée par le pouvoir adjudicateur. hoeveelheid, zoals deze eventueel werd rechtgezet door de aanbested-
ende overheid.
Le 4° offre la faculté au pouvoir adjudicateur de ne pas tenir compte Het punt 4° biedt de mogelijkheid aan de aanbestedende overheid
d’une offre dans laquelle le prix offert pour ce poste omis est anormal. om geen rekening te houden met een offerte waarin de voor deze
leemte (ontbrekende post) aangeboden prijs abnormaal is.
Le dernier alinéa du paragraphe 3 précise que si aucun soumission- Het laatste lid van paragraaf 3 verduidelijkt dat, indiengeen enkele
naire n’a proposé de prix normal pour le poste omis, le pouvoir inschrijver een normale prijs heeft geboden voor die leemte, de
```

### public-procurement-award-royal-decree-2017-04-18 p-b5c4b8d30a2df40d58b77908 (context by lk-15b39bcf-5a46-4eb3-84f3-fe171b875d84, lk-5e23c5a5-d981-47fb-953f-310a8be6c499)

```text
Art. 85. Wat betreft de plaatsingsprocedures waarvoor de aanbestedende overheid geen gebruik maakt van de in artikel 14, § 7, van de wet bedoelde elektronische communicatiemiddelen bepaalt zij de regels voor de indiening en opening van de offertes in de opdrachtdocumenten.
HOOFDSTUK 5. - Verbetering van de offertes
```

### public-procurement-award-royal-decree-2017-04-18 p-aef13f29d4e06ee3940a841a (cited by lk-15b39bcf-5a46-4eb3-84f3-fe171b875d84, lk-5e23c5a5-d981-47fb-953f-310a8be6c499)

```text
Art. 86. § 1. Wanneer een inschrijver, overeenkomstig de artikelen 34 en 79, § 2, de hoeveelheid van één of meer posten van de samenvattende opmeting of inventaris heeft verbeterd, ziet de aanbestedende overheid die wijzigingen na, verbetert ze zo nodig volgens eigen berekeningen en wijzigt desgevallend de opmetingen of inventarissen gevoegd bij de offertes.
Voor de inschrijver die een vermindering heeft voorgesteld met toepassing van artikel 79, § 2, 2°, wordt de totale prijs die overeenstemt met de aldus verminderde hoeveelheid een forfaitaire prijs, op voorwaarde en in de mate dat de aanbestedende overheid deze verbetering aanvaardt.
Wanneer de aanbestedende overheid de wijzigingen van een post met vermoedelijke hoeveelheden niet door eigen berekeningen kan nazien, brengt zij de voorgestelde verhoging of verlaging van de hoeveelheid terug tot de oorspronkelijke hoeveelheid van de opmeting of inventaris.
§ 2. Wanneer een inschrijver voor een willekeurige post van de samenvattende opmeting of de inventaris geen prijs heeft vermeld, kan de aanbestedende overheid hetzij de offerte als onregelmatig weren, hetzij ze behouden door de leemte aan te vullen met behulp van de volgende formule :
P = L x Y
X
waarbij dient te worden begrepen onder :
- P : de prijs van de post waarvoor de inschrijver geen prijs heeft vermeld;
- L : de verkregen waarde op basis van het rekenkundig gemiddelde van de prijs, desgevallend verbeterd door de aanbestedende overheid volgens artikel 34 en paragraaf 1 van dit artikel, die voor die post werd aangegeven door de inschrijvers die de prijs in hun samenvattende opmeting of inventaris hebben vermeld;
- Y : het totale bedrag van de opmeting of de inventaris van de inschrijver die voor de betrokken post geen prijs heeft vermeld, eventueel verbeterd op grond van de juist bevonden hoeveelheden voor elke post van de opmeting of de inventaris en overeenkomstig artikel 34 en paragraaf 1 van dit artikel;
- X : de verkregen waarde op basis van het rekenkundig gemiddelde van het totale bedrag van de opmeting of inventaris van alle inschrijvers die de prijs voor de betrokken post hebben vermeld, eventueel verbeterd op grond van de juist bevonden hoeveelheden voor elke post van de opmeting of de inventaris en overeenkomstig artikel 34, en paragraaf 1 van dit artikel zonder rekening te houden met de prijs die voor die post werd aangegeven.
Indien de inschrijver voor verschillende posten geen prijs heeft vermeld, wordt voor de berekening van de waarde van X geen rekening gehouden met de prijs die de andere inschrijvers voor die posten hebben vermeld.
Voor de berekening van de waarden L en X kan de aanbestedende overheid beslissen geen rekening te houden met de offertes die voor de betrokken post een abnormale prijs vermelden.
§ 3. Telkens er met toepassing van artikel 79, § 2, een leemte in de samenvattende opmeting of in de inventaris is aangevuld, gaat de aanbestedende overheid als volgt te werk :
1° ze onderzoekt de gegrondheid van die aanvulling en verbetert ze zo nodig volgens haar eigen bevindingen.
Indien de andere inschrijvers geen prijzen voor deze leemten hebben voorgesteld, worden deze prijzen, voor elke post, met het oog op de rangschikking van de offertes, volgens de onderstaande formule berekend en blijven ze behouden bij de definitieve verbetering van de offertes :
S = L x Y
X
waarbij dient te worden begrepen onder :
- S : de prijs van de leemte;
```

### public-procurement-award-royal-decree-2017-04-18 p-6cfa39dc41e3f81151c43f23 (context by lk-15b39bcf-5a46-4eb3-84f3-fe171b875d84, lk-5e23c5a5-d981-47fb-953f-310a8be6c499)

```text
- L : het eventueel door de aanbestedende overheid verbeterde bedrag voor de leemte in de samenvattende opmeting of de inventaris van de inschrijver die op de leemte heeft gewezen;
- X : het totale offertebedrag van dezelfde inschrijver, desgevallend verbeterd op grond van de juist bevonden hoeveelheden voor elke post van de samenvattende opmeting of inventaris en overeen-komstig artikel 34 en paragraaf 1 van dit artikel, zonder met de leemten rekening te houden;
- Y : het totale offertebedrag van de betrokken inschrijver die de leemte niet heeft vermeld, even-tueel verbeterd op grond van de juist bevonden hoeveelheden voor elke post van de samenvattende opmeting of de inventaris en overeenkomstig artikel 34 en paragraaf 1 van dit artikel, zonder met de leemte rekening te houden;
2° wanneer verscheidene inschrijvers dezelfde leemte hebben vermeld, worden L en X in de voormelde formule verkregen door het rekenkundig gemiddelde te nemen van de waarden L en X in de samenvattende opmeting of inventaris van die inschrijvers;
3° in de gevallen bedoeld in 1° en 2° wordt de eenheidsprijs van de leemte verkregen door het bedrag S te delen door de overeenstemmende hoeveelheid, zoals die eventueel door de aanbestedende overheid is verbeterd;
4° voor de berekening van de prijzen van een leemte overeenkomstig 1° en 2° kan de aanbestedende overheid beslissen geen rekening te houden met de offerte waarin voor die leemtepost een abnormale prijs is geboden.
Als geen enkele inschrijver een normale prijs heeft geboden voor die leemte, kan de aanbestedende overheid de opdracht gunnen zonder die post.
§ 4. Enkel voor de rangschikking van de offertes worden de hoeveelheden aanvaard door de aanbestedende overheid die groter zijn dan of gelijk zijn aan de hoeveelheden van de oorspronkelijke opmeting of inventaris, zonder onderscheid naar alle opmetingen of inventarissen gebracht.
Daarentegen spelen de wijzigingen die door de aanbestedende overheid aanvaard worden en die een vermindering van de hoeveelheden tot gevolg hebben, enkel in het voordeel van de inschrijvers die ze gemeld hebben en enkel in de mate dat hun verantwoording is aanvaard. Aldus :
1° wordt, indien de hoeveelheid voorgesteld door de inschrijver kleiner is dan de hoeveelheid aanvaard door de aanbestedende overheid, deze laatste hoeveelheid in de opmeting of inventaris gebracht;
2° wordt, indien de hoeveelheid voorgesteld door de inschrijver ligt tussen de hoeveelheid aanvaard door de aanbestedende overheid en de hoeveelheid van de oorspronkelijke opmeting of inventaris, de hoeveelheid voorgesteld door de inschrijver in de opmeting of inventaris gebracht;
3° wordt, indien de hoeveelheid voorgesteld door de inschrijver, groter is dan de hoeveelheid van de oorspronkelijke opmeting of inventaris, de door de inschrijver voorgestelde hoeveelheid teruggebracht tot de hoeveelheid van de oorspronkelijke opmeting of inventaris.
§ 5. Voor de toepassing van dit artikel houdt de aanbestedende overheid rekening met de verbeteringen die zijn voorgesteld in al dan niet regelmatige offertes die door geselecteerde of voorlopig geselecteerde inschrijvers overeenkomstig artikel 66, § 2, van de wet zijn ingediend.
HOOFDSTUK 6. - Gunning van de opdracht
```

### public-procurement-award-royal-decree-2017-04-18 p-3e020e9246d73532d5aa7a5f (context by lk-15b39bcf-5a46-4eb3-84f3-fe171b875d84, lk-5e23c5a5-d981-47fb-953f-310a8be6c499)

```text
Art. 75. Overeenkomstig de modaliteiten bepaald in artikel 66, § 2, van de wet, kan de aanbestedende overheid, wanneer zij gebruik maakt van de openbare procedure, voor een opdracht waarvan het geraamd bedrag gelijk is aan of hoger ligt dan de drempels voor de Europese bekendmaking, overgaan tot het nazicht van de offertes na verificatie van de afwezigheid van uitsluitingsgronden en eerbiediging van de selectiecriteria op basis van het UEA. De aanbestedende overheid moet niettemin, alvorens hij van deze mogelijkheid gebruik maakt, de afwezigheid nagaan van fiscale en sociale schulden overeenkomstig artikel 68 van de wet en van de artikelen 62 en 63 van dit besluit alsook, in voorkomend geval, de in artikel 70 van de wet bedoelde corrigerende maatregelen evalueren.
Wat betreft de opdrachten waarvan de geraamde waarde lager ligt dan deze van de drempels voor de Europese bekendmaking kan de aanbestedende overheid in een openbare procedure of in een vereenvoudigde onderhandelingsprocedure met voorafgaande bekendmaking, overgaan tot het nazicht van de offertes. Vooraleer hij van deze mogelijkheid gebruikt maakt, moet de aanbestedende overheid :
1° de afwezigheid nagaan van fiscale en sociale schulden overeenkomstig artikel 68 van de wet en van de artikelen 62 en 63 van dit besluit;
2° in voorkomend geval, de in artikel 70 van de wet bedoelde corrigerende maatregelen evalueren.
In de overige gevallen slaat het nazicht van de regelmatigheid van de offertes slechts op de offertes van de geselecteerde inschrijvers.
```

### public-procurement-award-royal-decree-2017-04-18 p-fdf16eb5138a13f1a6b9b87a (cited by lk-15b39bcf-5a46-4eb3-84f3-fe171b875d84, lk-5e23c5a5-d981-47fb-953f-310a8be6c499)

```text
Art. 76. § 1. De aanbestedende overheid gaat na of de offertes regelmatig zijn.
De offerte kan substantieel of niet substantieel onregelmatig zijn.
Een offerte is substantieel onregelmatig wanneer ze van aard is de inschrijver een discriminerend voordeel te bieden, tot concurrentievervalsing te leiden, de beoordeling van de offerte van de inschrijver of de vergelijking ervan met de andere offertes te verhinderen, of de verbintenis van de inschrijver om de opdracht onder de gestelde voorwaarden uit te voeren onbestaande, onvolledig of onzeker te maken.
De volgende onregelmatigheden worden met name als substantieel beschouwd :
1° de niet-naleving van het milieu-, sociaal of arbeidsrecht, voor zover deze niet-naleving strafrechtelijk gesanctioneerd wordt;
2° de niet-naleving van de vereisten bedoeld in de artikelen 38, 42, 43, § 1, 44, 48, § 2, eerste lid, 54, § 2, 55, 83 en 92 van dit besluit en in artikel 14 van de wet, voor zover zij verplichtingen bevatten ten aanzien van de inschrijvers;
3° de niet-naleving van de minimale eisen en de vereisten die als substantieel worden aangemerkt in de opdrachtdocumenten.
§ 2. De offerte die slechts een of meer niet-substantiële onregelmatigheden bevat die, zelfs gecumuleerd of gecombineerd, niet de in paragraaf 1, derde lid, bedoelde gevolgen teweeg brengen, wordt niet nietig verklaard.
§ 3. Wanneer gebruik wordt gemaakt van een openbare of niet-openbare procedure, verklaart de aanbestedende overheid de substantieel onregelmatige offerte nietig. Dit is ook het geval voor een offerte die meerdere niet-substantiële onregelmatigheden bevat wanneer de cumulatie of combinatie ervan de in paragraaf 1, derde lid, bedoelde gevolgen teweeg brengt.
§ 4. De onderhavige paragraaf is van toepassing op het regelmatigheidsonderzoek van de offertes die geen finale offertes zijn bij de opdrachten met een geraamde waarde gelijk aan of hoger dan de drempel voor de Europese bekendmaking waarbij gebruik wordt gemaakt van een procedure waarin onderhandelingen toegelaten zijn en onverminderd artikel 39, § 7, tweede lid, van de wet. Wanneer het een finale offerte betreft is paragraaf 3 van toepassing.
Wanneer een offerte die meerdere niet substantiële onregelmatigheden bevat die door hun cumulatie of combinatie de in paragraaf 1, derde lid, bedoelde gevolgen teweeg brengen, verschaft de aanbestedende overheid de inschrijver de mogelijkheid om deze onregelmatigheden te regulariseren vóór de onderhandelingen worden aangevat.
De aanbestedende overheid verklaart de offerte die een substantiële onregelmatigheid bevat nietig, behalve indien anders is bepaald in de opdrachtdocumenten. In dat laatste geval verschaft zij de inschrijver de mogelijkheid om een substantiële onregelmatigheid te regulariseren vóór de onderhandelingen worden aangevat, tenzij de aanbestedende overheid ten aanzien van de betreffende onregelmatigheid heeft aangegeven dat deze geen voorwerp kan uitmaken van regularisatie.
§ 5. De onderhavige paragraaf is van toepassing op het regelmatigheidsonderzoek van de offertes bij de opdrachten met een geraamde waarde lager dan de drempel voor de Europese bekendmaking waarbij gebruik wordt gemaakt van een procedure waarin onderhandelingen toegelaten zijn en onverminderd paragraaf 2 en artikel 39, § 7, tweede lid, van de wet. De aanbestedende overheid beslist om hetzij de substantieel onregelmatige offerte nietig te verklaren, hetzij om deze onregelmatigheid te laten regulariseren. Hetzelfde geldt indien de offerte meerdere niet-substantiële onregelmatigheden bevat, wanneer de cumulatie of combinatie ervan de in paragraaf 1, derde lid, bedoelde gevolgen teweeg brengt.
TITEL 2. - Gunning bij openbare of niet-openbare procedure
HOOFDSTUK 1. - Vorm en inhoud van de offerte
```

### public-procurement-award-royal-decree-2017-04-18 p-43a3f1a50a59e506f191d8ce (context by lk-15b39bcf-5a46-4eb3-84f3-fe171b875d84, lk-5e23c5a5-d981-47fb-953f-310a8be6c499)

```text
Art. 77. Als bij de opdrachtdocumenten een formulier is gevoegd voor het opmaken van de offerte en het invullen van de samenvattende opmeting of de inventaris, maakt de inschrijver daarvan gebruik. Doet hij dit niet, dan draagt hij de volle verantwoordelijkheid voor de volledige overeenstemming van de door hem aangewende documenten met het formulier.
```

### public-procurement-award-royal-decree-2017-04-18 p-7e3b8c2acc112715b69d320d (context by lk-15b39bcf-5a46-4eb3-84f3-fe171b875d84, lk-46f93450-2161-4571-ae98-b1e7d7436053, lk-5e23c5a5-d981-47fb-953f-310a8be6c499, lk-8d699a05-4cbb-4b5b-b043-57811aca4c8e)

```text
Art. 3. Tenzij indien anders wordt vermeld in onderhavig besluit is elk bedrag vermeld in dit besluit een bedrag zonder belasting over de toegevoegde waarde.
Afdeling 4. - Toepassingsgebied
```

### public-procurement-award-royal-decree-2017-04-18 p-75eaaf94e46e3ca9e5eb684e (cited by lk-15b39bcf-5a46-4eb3-84f3-fe171b875d84, lk-46f93450-2161-4571-ae98-b1e7d7436053, lk-5e23c5a5-d981-47fb-953f-310a8be6c499, lk-8d699a05-4cbb-4b5b-b043-57811aca4c8e)

```text
Art. 4. § 1. Dit besluit is uitsluitend toepasselijk op de overheidsopdrachten die onder het toepassingsgebied van titel 2 van de wet vallen.
§ 2. De volgende artikelen zijn van toepassing op de overheidsopdrachten voor sociale en andere specifieke diensten opgesomd in bijlage III van de wet :
1° alleen de artikelen 6 tot 10, 11, 18, 24, 25, 38 tot 50, 54, 57, 59 tot 74, 128 en 129 wanneer de aanbestedende overheid beslist de vereenvoudigde onderhandelingsprocedure met voorafgaande bekendmaking te gebruiken overeenkomstig artikel 89, § 1, eerste lid, 1°, van de wet;
2° alleen de artikelen 6 tot 8, 10, 11, 18, § 2, 25, 38 tot 50, 54, 57, 59 tot 64, 73, 74, 128 en 129 wanneer de aanbestedende overheid beslist de onderhandelingsprocedure zonder voorafgaande bekendmaking te gebruiken overeenkomstig artikel 89, § 1, eerste lid, 2°, van de wet;
3° alleen de artikelen 6 tot 10, 11, 18, 24, 25, 38 tot 50, 54, 57, 59 tot 64, 73, 74, 128 en 129 wanneer de aanbestedende overheid beslist de procedure sui generis met voorafgaande bekendmaking te gebruiken overeenkomstig artikel 89, § 1, eerste lid, 4°, van de wet;
4° alle artikelen die van toepassing zijn op de gekozen plaatsingsprocedure of aankooptechniek wanneer de aanbestedende overheid beslist artikel 89, § 1, eerste lid, 3°, van de wet toe te passen.
De aanbestedende overheid kan andere bepalingen van dit besluit toepasselijk maken op de overheidsopdrachten inzake sociale en andere specifieke diensten. Daartoe vermeldt zij de bedoelde andere bepalingen in de opdrachtdocumenten.
§ 3. Overeenkomstig artikel 92 van de wet zijn alleen de artikelen 6, 7 en 124 van dit besluit van toepassing op de in hoofdstuk 7 van titel 2 van de wet bedoelde overheidsopdrachten van beperkte waarde.
§ 4. Alleen artikel 125, en de artikelen die door deze bepaling van toepassing worden verklaard, zijn van toepassing op de in artikel 28, § 1, 4°, a) en b), van de wet bedoelde opdrachten tot aanstelling van een advocaat in het kader van een vertegenwoordiging in rechte of ter voorbereiding van een procedure in rechte.
```

### public-procurement-award-royal-decree-2017-04-18 p-bd3872d580ca33f148430de1 (context by lk-15b39bcf-5a46-4eb3-84f3-fe171b875d84, lk-46f93450-2161-4571-ae98-b1e7d7436053, lk-5e23c5a5-d981-47fb-953f-310a8be6c499, lk-8d699a05-4cbb-4b5b-b043-57811aca4c8e)

```text
Art. 5. Een niet-limitatieve lijst van publiekrechtelijke instellingen in de zin van artikel 2, 1°, c, van de wet is opgenomen in bijlage 1 van dit besluit.
HOOFDSTUK 2. - Raming van het bedrag van de opdracht
```

### public-procurement-act-2016 p-83af246847663cbd56876e01 (context by lk-15b39bcf-5a46-4eb3-84f3-fe171b875d84, lk-46f93450-2161-4571-ae98-b1e7d7436053, lk-5e23c5a5-d981-47fb-953f-310a8be6c499, lk-8d699a05-4cbb-4b5b-b043-57811aca4c8e)

```text
Art. 91. De Federale Staat, de gemeenschappen en de gewesten, alsook de door hen bepaalde aanbestedende overheden, kunnen de deelname aan hun respectieve plaatsingsprocedures voor overheidsopdrachten voor diensten die uitsluitend betrekking hebben op diensten op het gebied van gezondheid, sociale en culturele diensten als bedoeld in artikel 88 en die vallen onder de CPV-codes 75121000-0, 75122000-7, 75123000-4, 79622000-0, 79624000-4, 79625000-1, 80110000-8, 80300000-7, 80420000-4, 80430000-7, 80511000-9, 80520000-5, 80590000-6, van 85000000-9 tot en met 85323000-9, 92500000-6, 92600000-7, 98133000-4, 98133110-8, aan bepaalde organisaties voorbehouden.
Een organisatie als bedoeld in het eerste lid moet aan alle hierna volgende voorwaarden voldoen :
1° haar doel is het vervullen van een opdracht van algemeen belang die verband houdt met de in het eerste lid bedoelde diensten;
2° winsten worden opnieuw geïnvesteerd met het oogmerk het doel van de organisatie te behartigen. Wanneer winsten worden uitgekeerd of herverdeeld, dan moet dit op grond van participatieve overwegingen geschieden;
3° de beheers- of eigendomsstructuren van de organisatie die de opdracht uitvoert, zijn gebaseerd op werknemersaandeelhouderschap of beginselen van participatie, of vergen de actieve participatie van werknemers, gebruikers of belanghebbenden, en
4° door de betrokken aanbestedende overheid is uit hoofde van dit artikel in de laatste drie jaar aan de organisatie geen opdracht voor de diensten in kwestie gegund.
De opdracht heeft een maximale looptijd van drie jaar.
In de aankondiging van een opdracht of de vooraankondiging wordt naar dit artikel verwezen.
HOOFDSTUK 7. - Overheidsopdrachten van beperkte waarde
Bepalingen die van toepassing zijn op overheidsopdrachten van beperkte waarde - Aanvaarde factuur
```

### public-procurement-act-2016 p-a87745043ee071a5a07da9ba (cited by lk-15b39bcf-5a46-4eb3-84f3-fe171b875d84, lk-46f93450-2161-4571-ae98-b1e7d7436053, lk-5e23c5a5-d981-47fb-953f-310a8be6c499, lk-8d699a05-4cbb-4b5b-b043-57811aca4c8e)

```text
Art. 92. De overheidsopdrachten waarvan de geraamde waarde lager is dan 30.000 euro zijn uitsluitend onderworpen aan :
1° de bepalingen van titel 1, met uitzondering van de artikelen 12 [2 tot 12/8]2 en 14;
2° de bepalingen inzake het personeel en materieel toepassingsgebied bedoeld in hoofdstuk 1 van titel 2;
[1 3° artikel 165, § 2.]1
Deze opdrachten kunnen tot stand komen via een aanvaarde factuur.
----------
(1)<W 2023-02-08/01, art. 6, 004; Inwerkingtreding : 01-01-2025>
(2)<W 2023-12-22/14, art. 7, 005; Inwerkingtreding : 01-01-2024>
TITEL 3. - Overheidsopdrachten in de speciale sectoren
HOOFDSTUK I. - Toepassingsgebied
Afdeling 1. - Toepassingsgebied ratione personae
Toepassingsgebied - Algemeen
```

### public-procurement-act-2016 p-199e7ee7728e013c1e9386d0 (context by lk-15b39bcf-5a46-4eb3-84f3-fe171b875d84, lk-46f93450-2161-4571-ae98-b1e7d7436053, lk-5e23c5a5-d981-47fb-953f-310a8be6c499, lk-8d699a05-4cbb-4b5b-b043-57811aca4c8e)

```text
Art. 93. De aanbestedende entiteiten bedoeld in artikel 2, 4°, zijn onderworpen aan de toepassing van deze titel, indien ze één van de in de artikelen 96 tot 102 bedoelde activiteiten uitoefenen.
Een niet-limitatieve lijst van de overheidsbedrijven wordt opgesteld door de Koning.
Toepassingsgebied in functie van de geraamde waarde van de opdracht
```

### public-procurement-award-royal-decree-2017-04-18 p-bd5f373e33eabc4f9caef8d0 (context by lk-15b39bcf-5a46-4eb3-84f3-fe171b875d84, lk-46f93450-2161-4571-ae98-b1e7d7436053, lk-5e23c5a5-d981-47fb-953f-310a8be6c499, lk-5e70cf8a-9726-48f0-932a-58a519136e87, lk-8d699a05-4cbb-4b5b-b043-57811aca4c8e, lk-945dc821-e21e-4d9e-a57f-d6aaa5e154d3)

```text
Art. 132.Voor de overheidsopdrachten die onder het toepassingsveld van titel 2 van de wet vallen, [1 treedt artikel 14, § 1, eerste lid, van de wet]1 in werking op een van de volgende data voor de opdrachten die vanaf die datum worden bekendgemaakt of hadden moeten worden bekendgemaakt, alsook voor de opdrachten waarvoor, bij ontstentenis van een verplichting tot voorafgaande bekendmaking, vanaf de desbetreffende datum wordt uitgenodigd tot het indienen van een offerte :
1° 30 juni 2017, wanneer deze bepalingen worden toegepast door aankoopcentrales;
2° 30 juni 2017 voor de opdrachten waarbij gebruik wordt gemaakt van dynamische aankoopsystemen, elektronische veilingen of elektronische catalogi;
3° 18 oktober 2018 voor de opdrachten, andere dan onder 1° of 2°, waarvan de geraamde waarde gelijk is aan of hoger is dan de drempel voor de Europese bekendmaking;
4° 1 januari 2020 voor de opdrachten, andere dan onder 1° of 2°, waarvan de geraamde waarde lager is dan de drempel voor de Europese bekendmaking.
[1 Voor de overheidsopdrachten die onder het toepassingsgebied van titel 2 van de wet vallen, treedt artikel 73, § 2, van de wet in werking op 18 april 2018 voor de opdrachten die vanaf die datum worden bekendgemaakt of hadden moeten worden bekendgemaakt, alsook voor de opdrachten waarvoor, bij ontstentenis van een verplichting tot voorafgaande bekendmaking, vanaf die datum wordt uitgenodigd tot het indienen van een offerte.]1
----------
(1)<KB 2018-04-15/01, art. 44, 003; Inwerkingtreding : 18-04-2018>
```

### public-procurement-award-royal-decree-2017-04-18 p-9f3d2d98d91bc5050790b0f1 (cited by lk-15b39bcf-5a46-4eb3-84f3-fe171b875d84, lk-46f93450-2161-4571-ae98-b1e7d7436053, lk-5e23c5a5-d981-47fb-953f-310a8be6c499, lk-5e70cf8a-9726-48f0-932a-58a519136e87, lk-8d699a05-4cbb-4b5b-b043-57811aca4c8e, lk-945dc821-e21e-4d9e-a57f-d6aaa5e154d3)

```text
Art. 133. Dit besluit, met uitzondering van artikel 126, treedt in werking op 30 juni 2017.
```

### public-procurement-award-royal-decree-2017-04-18 p-044948be79411f54376923de (context by lk-15b39bcf-5a46-4eb3-84f3-fe171b875d84, lk-46f93450-2161-4571-ae98-b1e7d7436053, lk-5e23c5a5-d981-47fb-953f-310a8be6c499, lk-5e70cf8a-9726-48f0-932a-58a519136e87, lk-8d699a05-4cbb-4b5b-b043-57811aca4c8e, lk-945dc821-e21e-4d9e-a57f-d6aaa5e154d3)

```text
Artikel 126 treedt in werking op 1 mei 2018.
Slotbepaling
```

### flemish-lez-annex-gazette-2017-05-09 p-e6d7a51edcc3fa4369de8802 (context by lk-46f93450-2161-4571-ae98-b1e7d7436053)

```text
§ 3. Le présent article n’est pas d’application aux enchères électroni- § 3. Dit artikel is niet van toepassing op elektronische veiling,
ques et ce, conformément à l’article 109, § 1er. overeenkomstig artikel 109, § 1.
```

### flemish-lez-annex-gazette-2017-05-09 p-0301210d17a517658b3ae347 (cited by lk-46f93450-2161-4571-ae98-b1e7d7436053)

```text
Art. 44. § 1er. Les signatures visées à l’article 43 sont émises par la ou Art. 44. § 1. De in artikel 43 bedoelde handtekeningen worden
les personne(s) compétente(s) ou mandatée(s) à engager le soumission- afgeleverd door de perso(o)n(en) die bevoegd of gemachtigd is/zijn om
naire. de inschrijver te verbinden.
L’alinéa 1er s’applique à chaque participant lorsque l’offre est déposée Het eerste lid is van toepassing op elke deelnemer aan een
par un groupement d’opérateurs économiques. Ces participants sont combinatie van ondernemers wanneer de offerte wordt neergelegd
solidairement responsables door een dergelijke combinatie. Deze deelnemers zijn hoofdelijk
aansprakelijk.
La responsabilité solidaire visée à l’alinéa 2 ne s’applique pas à un De in het tweede lid bedoelde hoofdelijke aansprakelijkheid is niet
architecte qui constituerait un groupement au sein duquel il y a un van toepassing op een architect die zou behoren tot een combinatie
entrepreneur. waarin eveneens een aannemer aanwezig is.
```

### flemish-lez-annex-gazette-2017-05-09 p-12c7fb09e2b81de2b392dd10 (context by lk-46f93450-2161-4571-ae98-b1e7d7436053)

```text
§ 2. Lorsque le rapport de dépôt est signé par un mandataire, celui-ci § 2. Als de ondertekening van het indieningsrapport gebeurt door
mentionne clairement son (ses) mandant(s). Le mandataire joint l’acte een gemachtigde, vermeldt hij duidelijk zijn volmachtgever of volmacht-
électronique authentique ou sous seing privé qui lui accorde ses gevers. De gemachtigde voegt de elektronische authentieke of onder-
pouvoirs ou une copie scannée de la procuration. handse akte toe waaruit zijn bevoegdheid blijkt of een scan van het
afschrift van zijn volmacht.
Il fait, le cas échéant, référence au numéro de l’annexe du Moniteur In voorkomend geval verwijst hij naar het nummer van de bijlage
belge qui a publié l’extrait de l’acte concerné, en mentionnant la/les van het Belgisch Staatsblad waarin de akte bij uittreksel is bekendge-
page(s) et/ou le passage concernés. maakt, waarbij ook de betreffende bladzijde(n) en/of passage worden
opgegeven.
En vue de marchés ultérieurs, un mandant peut déposer la procura- Een volmachtgever kan met het oog op latere opdrachten de
tion donnée à cet effet à un ou plusieurs mandataires. Cette procuration volmacht deponeren die hij aan een of meer gemachtigden heeft
ne vaut que pour les marchés du pouvoir adjudicateur auquel elle est gegeven. Deze volmacht geldt alleen voor de opdrachten van de
remise. Le mandataire prévoit, dans chaque offre, une référence à ce aanbestedende overheid waarbij zij is gedeponeerd. De gemachtigde
dépôt. verwijst in iedere offerte naar die deponering.
Le rapport de dépôt signé électroniquement au nom d’une personne Het indieningsrapport dat namens een rechtspersoon elektronisch
morale, à l’aide d’un certificat attribué au nom de cette personne morale wordt ondertekend door middel van een certificaat op naam van deze
qui s’engage uniquement en son nom propre et pour son compte, ne rechtspersoon, die daarbij enkel een verbintenis aangaat in eigen naam
requiert pas de mandat supplémentaire. en voor eigen rekening, vereist geen bijkomende volmacht.
```

### flemish-lez-annex-gazette-2017-05-09 p-88da1fa39e3e3476f7dbdaa5 (context by lk-46f93450-2161-4571-ae98-b1e7d7436053)

```text
MONITEUR BELGE — 09.05.2017 — BELGISCH STAATSBLAD 55451
```

### flemish-lez-annex-gazette-2017-05-09 p-932fa6f41f13f017f18a57fd (cited by lk-46f93450-2161-4571-ae98-b1e7d7436053)

```text
Art. 133. Le présent arrêté, à l’exception de l’article 126, entre en Art. 133. Dit besluit, met uitzondering van artikel 126, treedt in
vigueur le 30 juin 2017. werking op 30 juni 2017.
L’article 126 entre en vigueur le 1er mai 2018. Artikel 126 treedt in werking op 1 mei 2018.
Disposition finale Slotbepaling
```

### flemish-lez-annex-gazette-2017-05-09 p-d8f1908b26b2c0b4e13bbd70 (context by lk-46f93450-2161-4571-ae98-b1e7d7436053)

```text
Art. 134. Le Premier Ministre est chargé de l’exécution du présent Art. 134. De Eerste Minister is belast met de uitvoering van dit
arrêté. besluit.
Donné à Bruxelles, le 18 avril 2017. Gegeven te Brussel, 18 april 2017.
PHILIPPE FILIP
Par le Roi : Van Koningswege :
Le Premier Ministre, De Eerste Minister,
Ch. MICHEL Ch. MICHEL
Annexe 1re à l’arrête royal du 18 avril 2017 relatif à la passation des marchés publics dans les secteurs classiques
Organismes et personnes au sens de l’article 5, de l’arrêté royal
- Académie royale de Langue et de Littérature française
- Académie royale de Médicine de Belgique
- Académie royale des Sciences d’Outre-Mer
- Académie royale des Sciences, des Lettres et des Beaux-Arts de Belgique
- Agence bruxelloise de l’Energie ASBL
- Agence bruxelloise pour l’Entreprise
- Agence de Développement territorial pour la Région de Bruxelles-Capitale
- Agence de Stimulation économique
- Agence de Stimulation technologique
- Agence des Appels aux Services de Secours
- Agence fédérale de Contrôle nucléaire
```

### public-procurement-award-royal-decree-2017-04-18 p-7e1eff995420e17f4edc2de4 (cited by lk-46f93450-2161-4571-ae98-b1e7d7436053, lk-945dc821-e21e-4d9e-a57f-d6aaa5e154d3)

```text
Art. 43. § 1. Behoudens andersluidende bepaling in de opdrachtdocumenten, moet het in artikel 42 bedoelde indieningsrapport ondertekend worden door middel van een gekwalificeerde elektronische handtekening.
§ 2. Voor de wijzigingen aan een offerte die tussenkomen na de ondertekening van het indieningsrapport, alsook voor de intrekking van de offerte, wordt een nieuw indieningsrapport opgemaakt dat overeenkomstig de eerste paragraaf getekend wordt.
Het voorwerp en de draagwijdte van de wijzigingen moeten nauwkeurig worden vermeld.
De intrekking moet onvoorwaardelijk zijn.
Wanneer het indieningsrapport dat opgesteld wordt ingevolge de wijzigingen of de intrekking bedoeld in het eerste lid, niet voorzien is van de in de eerste paragraaf bedoelde handtekening, brengt dit van rechtswege de nietigheid van de wijziging of intrekking met zich mee. Deze nietigheid slaat slechts op de wijzigingen of de intrekking en niet op de offerte zelf.
§ 3. Dit artikel is niet van toepassing op elektronische veiling, overeenkomstig artikel 109, § 1.
```

### public-procurement-award-royal-decree-2017-04-18 p-f83a5ffc4f008b41a1c90a60 (cited by lk-46f93450-2161-4571-ae98-b1e7d7436053, lk-945dc821-e21e-4d9e-a57f-d6aaa5e154d3)

```text
Art. 44. § 1. De in artikel 43 bedoelde handtekeningen worden afgeleverd door de perso(o)n(en) die bevoegd of gemachtigd is/zijn om de inschrijver te verbinden.
Het eerste lid is van toepassing op elke deelnemer aan een combinatie van ondernemers wanneer de offerte wordt neergelegd door een dergelijke combinatie. Deze deelnemers zijn hoofdelijk aansprakelijk.
De in het tweede lid bedoelde hoofdelijke aansprakelijkheid is niet van toepassing op een architect die zou behoren tot een combinatie waarin eveneens een aannemer aanwezig is.
§ 2. Als de ondertekening van het indieningsrapport gebeurt door een gemachtigde, vermeldt hij duidelijk zijn volmachtgever of volmachtgevers. De gemachtigde voegt de elektronische authentieke of onderhandse akte toe waaruit zijn bevoegdheid blijkt of een scan van het afschrift van zijn volmacht.
In voorkomend geval verwijst hij naar het nummer van de bijlage van het Belgisch Staatsblad waarin de akte bij uittreksel is bekendgemaakt, waarbij ook de betreffende bladzijde(n) en/of passage worden opgegeven.
Een volmachtgever kan met het oog op latere opdrachten de volmacht deponeren die hij aan een of meer gemachtigden heeft gegeven. Deze volmacht geldt alleen voor de opdrachten van de aanbestedende overheid waarbij zij is gedeponeerd. De gemachtigde verwijst in iedere offerte naar die deponering.
Het indieningsrapport dat namens een rechtspersoon elektronisch wordt ondertekend door middel van een certificaat op naam van deze rechtspersoon, die daarbij enkel een verbintenis aangaat in eigen naam en voor eigen rekening, vereist geen bijkomende volmacht.
```

### public-procurement-award-royal-decree-2017-04-18 p-c1c6268f7de6dbcc907edb18 (context by lk-46f93450-2161-4571-ae98-b1e7d7436053)

```text
Art. 45. Elk schriftelijk stuk dat met elektronische middelen werd opgesteld en dat in de ontvangen versie een macro, computervirus of andere schadelijke instructie vertoont, kan in een veiligheidsarchief worden opgenomen.
Voor zover dit technisch noodzakelijk is, kan elke aanvraag tot deelneming of offerte met een in het eerste lid bedoelde macro, computervirus of schadelijke instructie, als niet ontvangen worden beschouwd. De aanvraag tot deelneming of de offerte wordt in dat geval geweerd en de kandidaat of inschrijver wordt hiervan op de hoogte gebracht volgens de bepalingen die van toepassing zijn op de informatie aan de kandidaten en inschrijvers.
Indien het in het eerste lid bedoelde stuk geen aanvraag tot deelneming of offerte betreft, kan het, voor zover dit technisch noodzakelijk is, als niet ontvangen worden beschouwd. In dit geval wordt de afzender daarvan onverwijld op de hoogte gebracht.
```

### public-procurement-award-royal-decree-2017-04-18 p-c8751efddf98a2ae60a79ee7 (context by lk-46f93450-2161-4571-ae98-b1e7d7436053)

```text
Art. 40. De deelnemers aan een combinatie van ondernemers zijn gehouden tot het aanduiden van diegene onder hen die de combinatie zal vertegenwoordigen ten opzichte van de aanbestedende overheid. Wanneer het UEA moet worden ingevuld is deze vermelding opgenomen in het deel II.B van het UEA.
HOOFDSTUK 7. - Regels van toepassing op de handtekeningen en op de communicatiemiddelen
```

### public-procurement-award-royal-decree-2017-04-18 p-b5c0e98fdb7893931b1a52a4 (cited by lk-46f93450-2161-4571-ae98-b1e7d7436053, lk-945dc821-e21e-4d9e-a57f-d6aaa5e154d3)

```text
Art. 41. Dit hoofdstuk bevat de regels inzake de elektronische handtekeningen en de communicatiemiddelen en is van toepassing bij alle plaatsingsprocedures waarbij gebruik wordt gemaakt van de in artikel 14, § 7, van de wet bedoelde elektronische platformen.
```

### public-procurement-award-royal-decree-2017-04-18 p-a45b6c5197432dda2f1bfa26 (cited by lk-46f93450-2161-4571-ae98-b1e7d7436053, lk-945dc821-e21e-4d9e-a57f-d6aaa5e154d3)

```text
Art. 42. § 1. In het kader van de openbare procedure of de vereenvoudigde onderhandelingsprocedure met voorafgaande bekendmaking, is de individuele handtekening van de inschrijver niet vereist op het ogenblik van het opladen op het elektronisch platform bedoeld in artikel 14, § 7, van de wet, wat betreft de offerte en haar bijlagen en, wanneer dit voorgelegd moet worden, het UEA. Deze documenten worden op een globale manier ondertekend op het erbij horende indieningsrapport.
In het kader van de vereenvoudigde onderhandelingsprocedure met voorafgaande bekendmaking, moeten alleen de indieningsrapporten die betrekking hebben op de initiële offerte en de definitieve offerte ondertekend zijn.
§ 2. In het kader van een niet-openbare procedure, een mededingingsprocedure met onderhandeling, een concurrentiegerichte dialoog en een innovatiepartnerschap, is de individuele handtekening van de kandidaat, wat betreft de aanvraag tot deelneming, niet vereist. Dit is evenmin het geval, wanneer dit voorgelegd moet worden, voor het UEA. Beide voormelde documenten kunnen niettemin, op het ogenblik van het opladen op het elektronisch platform bedoeld in artikel 14, § 7, van de wet, op een globale manier getekend worden op het indieningsrapport dat samen gaat met de aanvraag tot deelneming. Als de ondernemer van deze mogelijkheid geen gebruik maakt, moet het UEA, wanneer dit voorgelegd moet worden, opnieuw worden bijgevoegd en globaal ondertekend naar aanleiding van het in het tweede lid bedoelde indieningsrapport.
Wanneer in een volgende fase offertes en hun bijlagen worden ingediend in één van de in het eerste lid bedoelde procedures, wordt evenmin een individuele handtekening vereist op het ogenblik van het opladen op het elektronisch platform bedoeld in artikel 14, § 7, van de wet. Deze documenten worden op een globale manier getekend op het erbij horende indieningsrapport.
In het kader van de mededingingsprocedure met onderhandeling en het innovatiepartnerschap, moeten evenwel alleen de indieningsrapporten die betrekking hebben op de initiële offerte en de definitieve offerte ondertekend zijn.
§ 3. In geval van een onderhandelingsprocedure zonder voorafgaande bekendmaking, preciseert de aanbestedende overheid of een handtekening vereist is, het type van handtekening, alsook de te ondertekenen documenten.
```

### public-procurement-award-royal-decree-2017-04-18 p-c2394f7d41549179996835cd (context by lk-46f93450-2161-4571-ae98-b1e7d7436053)

```text
Art. 127. Het koninklijk besluit plaatsing overheidsopdrachten klassieke sectoren van 15 juli 2011, gewijzigd bij koninklijk besluit van 7 februari 2014 en bij het ministerieel besluit van 22 december 2015, wordt opgeheven, met uitzondering van Hoofdstuk 10.
Overgangsbepalingen
```

### public-procurement-award-royal-decree-2017-04-18 p-1c36bd65f56b84144fed0294 (cited by lk-46f93450-2161-4571-ae98-b1e7d7436053)

```text
Art. 128. Voor de opdrachten waarvan de geraamde waarde gelijk is aan of hoger is dan de drempel voor de Europese bekendmaking, mag de aanbestedende overheid tot en met 17 oktober 2018 ervoor kiezen om in een plaatsingsprocedure niet, of niet uitsluitend, gebruik te maken van de elektronische communicatiemiddelen. In dat geval geeft zij in de opdrachtdocumenten aan van welk communicatiemiddel gebruik mag worden gemaakt voor het uitwisselen van informatie, te weten :
1° per post of via een andere geschikte vervoerder;
2° per fax;
3° via communicatie door middel van elektronische middelen, maar zonder gebruik, voor de indiening van de aanvragen tot deelneming of offertes, van de in artikel 14, § 7, van de wet bedoelde elektronische platformen;
4° door een combinatie van deze middelen.
Wanneer de aanbestedende overheid ervoor kiest om de in dit artikel bedoelde overgangsmaatregel toe te passen, blijven de artikelen 45, 90, §§ 1 en 2, eerste en tweede lid, 91, § 1, eerste en tweede lid, 92, eerste tot derde lid, 93 en 94 van het koninklijk besluit plaatsing overheidsopdrachten klassieke sectoren van 15 juli 2011, van toepassing. Echter :
1° behoudens andersluidend beding in de opdrachtdocumenten, zijn de artikelen 90, § 1 en § 2, eerste en tweede lid, 91, § 1, eerste en tweede lid, 92, eerste tot derde lid, 93 en 94 van het voormelde koninklijk besluit van 15 juli 2011 slechts van toepassing wanneer gebruik wordt gemaakt van de openbare of niet-openbare procedure;
2° kan de intrekking van een offerte, bij een openbare of niet-openbare procedure, ook per fax of via een ander elektronisch middel meegedeeld worden, voor zover deze toekomt bij de voorzitter van de openingszitting alvorens deze de zitting opent, en de intrekking wordt bevestigd door middel van een aangetekende zending verzonden ten laatste de dag vóór de openingszitting;
3° kan artikel 90, § 1, van het voormelde koninklijk besluit van 15 juli 2011, slechts worden toegepast voor zover gebruik mag worden gemaakt van post of via een andere geschikte vervoerder als communicatiemiddel.
Wanneer gebruik wordt gemaakt van de onderhavige overgangsbepaling voor een andere plaatsingsprocedure dan de openbare of de niet-openbare procedure, geeft de aanbestedende overheid in de opdrachtdocumenten aan welke bijkomende regels op het vlak van communicatiemiddelen van toepassing zijn.
De onderhavige overgangsbepaling blijft van kracht zelfs na de in het eerste lid vermelde datum, ten aanzien van de opdrachten die tot aan deze datum worden bekendgemaakt of hadden moeten worden bekendgemaakt, alsook voor de overheidsopdrachten waarvoor, bij ontstentenis van een verplichting tot voorafgaande bekendmaking, tot aan die datum wordt uitgenodigd tot het indienen van een offerte.
Het onderhavige artikel is niet van toepassing wanneer gebruikt wordt gemaakt van dynamische aankoopsystemen, elektronische veilingen of elektronische catalogi. Het onderhavige artikel mag niet worden toegepast in het kader van de bekendmakingsvoorschriften, de terbeschikkingstelling van opdrachtdocumenten en mag evenmin worden aangewend door aankoopcentrales.
```

### public-procurement-award-royal-decree-2017-04-18 p-4dab62561b6c58ca8b8de1f5 (cited by lk-46f93450-2161-4571-ae98-b1e7d7436053)

```text
Art. 129. Onverminderd artikel 14, § 2, eerste lid, 5°, van de wet en voor de opdrachten waarvan de geraamde waarde lager is dan de drempel voor de Europese bekendmaking, mag de aanbestedende overheid nog tot en met 31 december 2019 ervoor kiezen om in een plaatsingsprocedure niet, of niet uitsluitend, gebruik te maken van de elektronische communicatiemiddelen. In dat geval geeft zij in de opdrachtdocumenten aan van welk communicatiemiddele gebruik mag worden gemaakt voor het uitwisselen van informatie, te weten :
1° per post of via een andere geschikte vervoerder;
2° per fax;
3° via communicatie door middel van elektronische middelen, maar zonder gebruik, voor de indiening van de aanvragen tot deelneming of offertes, van de in artikel 14, § 7, van de wet bedoelde elektronische platformen;
4° door een combinatie van deze middelen.
Wanneer de aanbestedende overheid ervoor kiest om de in dit artikel bedoelde overgangsmaatregel toe te passen, blijven de artikelen 45, 90, § 1 en § 2, eerste en tweede lid, 91, § 1, eerste en tweede lid, 92, eerste tot derde lid, 93 en 94 van het koninklijk besluit plaatsing overheidsopdrachten klassieke sectoren van 15 juli 2011, van toepassing. Echter :
1° behoudens andersluidend beding in de opdrachtdocumenten, zijn de artikelen 90, § 1 en § 2, eerste en tweede lid, 91, § 1, eerste en tweede lid, 92, eerste tot derde lid, 93 en 94 van het voormelde koninklijk besluit van 15 juli 2011 slechts van toepassing wanneer gebruik wordt gemaakt van de openbare of niet-openbare procedure;
2° kan de intrekking van een offerte, bij een openbare of niet-openbare procedure, ook per fax of via een ander elektronisch middel meegedeeld worden, voor zover deze toekomt bij de voorzitter van de openingszitting alvorens deze de zitting opent, en de intrekking wordt bevestigd door middel van een aangetekende zending verzonden ten laatste de dag vóór de openingszitting;
3° kan artikel 90, § 1, van het voormelde koninklijk besluit van 15 juli 2011, slechts worden toegepast voor zover gebruik mag worden gemaakt van post of via een andere geschikte vervoerder als communicatiemiddel.
Wanneer gebruik wordt gemaakt van de onderhavige overgangsbepaling voor een andere plaatsingsprocedure dan de openbare of de niet-openbare procedure, geeft de aanbestedende overheid in de opdrachtdocumenten aan welke bijkomende regels op het vlak van communicatiemiddelen van toepassing zijn.
De onderhavige overgangsbepaling blijft van kracht zelfs na de in het eerste lid vermelde datum, ten aanzien van de overheidsopdrachten die tot aan deze datum worden bekendgemaakt of hadden moeten worden bekendgemaakt, alsook voor de opdrachten waarvoor, bij ontstentenis van een verplichting tot voorafgaande bekendmaking, tot aan die datum wordt uitgenodigd tot het indienen van een offerte.
Het onderhavige artikel is niet van toepassing wanneer gebruikt wordt gemaakt van dynamische aankoopsystemen, elektronische veilingen of elektronische catalogi. Het onderhavige artikel mag niet worden toegepast in het kader van de bekendmakingsvoorschriften en mag evenmin worden aangewend door aankoopcentrales.
Het onderhavige artikel kan wel worden toegepast in het kader van het ter beschikking stellen van opdrachtdocumenten.
```

### public-procurement-award-royal-decree-2017-04-18 p-9ebc52a36c1a8b08d9ddf42f (context by lk-46f93450-2161-4571-ae98-b1e7d7436053)

```text
Art. 130. De aanbestedende overheid die gebruikt maakt van de overgangsmaatregelen vervat in de artikelen 128 of 129 maakt hier melding van in de opdrachtdocumenten. Zij geeft aan welke vereisten gelden, desgevallend, op het vlak van de ondertekening van het UEA, de aanvraag tot deelneming of de offertes.
Inwerkingtredingsbepalingen
```

### flemish-lez-annex-gazette-2017-05-09 p-4b2bd6798811c1eb1e45e773 (context by lk-5e23c5a5-d981-47fb-953f-310a8be6c499)

```text
Art. 85. Le présent article s’applique aux cas visés à l’article 14, § 2, Art. 85. Dit artikel is van toepassing op de gevallen bedoeld in
de la loi et plus précisément, aux cas dans lesquels le pouvoir artikel 14, § 2, van de wet en meer bepaald op de gevallen waarin de
adjudicateur ne doit pas obligatoirement avoir recours aux moyens de aanbestedende overheid niet verplicht onderworpen is aan het gebruik
communication électroniques. Dans une telle hypothèse, une grande van elektronische communicatiemiddelen. In een dergelijke hypothese
liberté est conférée au pouvoir adjudicateur auquel il appartient wordt aan de aanbestedende overheden een grote vrijheid gelaten om
désormais de déterminer au cas par cas les modalités additionnelles de voortaan geval per geval te bepalen welke de bijkomende modaliteiten
dépôt et d’ouverture des offres. zijn voor de indiening en opening van de offertes.
CHAPITRE 5. — Correction des offres HOOFDSTUK 5. — Verbetering van de offertes
```

### public-procurement-award-royal-decree-2017-04-18 p-d9f5a5b765ecb7394c2e5e14 (context by lk-5e23c5a5-d981-47fb-953f-310a8be6c499)

```text
Art. 78. De offerte vermeldt :
1° de naam, voornamen, hoedanigheid of beroep, nationaliteit en woonplaats van de inschrijver of voor een rechtspersoon, de handelsnaam of benaming, rechtsvorm, nationaliteit, maatschappelijke zetel, het e-mailadres en, desgevallend, het ondernemingsnummer;
2° a) het totale offertebedrag, belasting over de toegevoegde waarde desgevallend inbegrepen, zoals eventueel gedetailleerd in de samenvattende opmeting of de inventaris;
b) de prijstoeslagen;
c) in voorkomend geval, de prijskortingen of verbeteringen voor het geheel of een deel van de offerte;
d) de prijskorting of verbetering in geval van toepassing van artikel 50;
e) elk ander prijsgegeven zoals voorzien door de opdrachtdocumenten;
3° het nummer en de benaming van de rekening bij een financiële instelling waarop de betaling van de opdracht moet gebeuren;
4° wat de onderaanneming betreft, de eventuele inlichtingen overeenkomstig artikel 74;
5° voor zover de opdrachtdocumenten zulks opleggen, de oorsprong van de te leveren producten en de te verwerken materialen die afkomstig zijn van buiten de Europese Unie, met vermelding per land van oorsprong van de waarde exclusief douanerechten die zij in de offerte vertegenwoordigen. Als de producten of materialen op het grondgebied van de Europese Unie worden afgewerkt of verwerkt, wordt enkel de waarde van deze grondstoffen vermeld;
6° in geval van offertes voor meerdere percelen, overeenkomstig artikel 49 de voorkeurvolgorde van de percelen.
Als de offerte wordt ingediend door een combinatie van ondernemers, zijn de bepalingen van het eerste lid, 1°, van toepassing op elke deelnemer aan de combinatie.
HOOFDSTUK 2. - Samenvattende opmeting en inventaris
```

### public-procurement-award-royal-decree-2017-04-18 p-f36d9c0f56e935158f68afe9 (cited by lk-5e23c5a5-d981-47fb-953f-310a8be6c499)

```text
Art. 79. § 1. Indien bij de opdrachtdocumenten een samenvattende opmeting of inventaris is gevoegd, vult de inschrijver deze in en maakt hij de nodige berekeningen.
§ 2. De inschrijver voert, rekening houdende met de opdrachtdocumenten, zijn beroepskennis of persoonlijke vaststellingen, verbeteringen door voor :
1° de fouten die hij ontdekt in de forfaitaire hoeveelheden;
2° de fouten die hij ontdekt in de vermoedelijke hoeveelheden waarvoor de opdrachtdocumenten een dergelijke verbetering toelaten en op voorwaarde dat de voorgestelde verbetering minstens tien percent in meer of in min van de hoeveelheid van de post in kwestie bedraagt;
3° de leemten in de samenvattende opmeting of inventaris.
Hij voegt bij zijn offerte een nota ter verantwoording van deze verbeteringen.
HOOFDSTUK 3. - Interpretatie, fouten en leemten
```

### public-procurement-award-royal-decree-2017-04-18 p-090569e22b364bda5a499fc2 (context by lk-5e23c5a5-d981-47fb-953f-310a8be6c499)

```text
Art. 80. Behoudens andersluidende bepaling in de opdrachtdocumenten is de volgende voorrangsorde bepalend voor de interpretatie in geval van tegenspraak tussen de opdrachtdocumenten :
1° de plannen;
2° het bestek;
3° de samenvattende opmeting of de inventaris.
Als de plannen tegenspraak vertonen, kan de inschrijver zich op de voor hem meest gunstige hypothese steunen, tenzij de andere opdrachtdocumenten daarover uitsluitsel geven.
```

### flemish-lez-annex-gazette-2017-05-09 p-e496148cece36bb3a32a4e05 (context by lk-5e70cf8a-9726-48f0-932a-58a519136e87)

```text
Art. 47. Cette disposition reprend l’article 52, § 2, alinéa 4, de l’arrêté Art. 47. Dit artikel neemt artikel 52, § 2, vierde lid, van het koninklijk
royal du 15 juillet 2011. Elle reste nécessaire car il s’avère indispensable besluit van 15 juli 2011 over. Deze bepaling blijft nodig omdat de
d’enregistrer les activités du dispositif de réception des demandes de registratie van de activiteiten van het ontvangstsysteem van de
participation ou des offres. Cet article permet notamment de respecter aanvragen tot deelneming of van de offertes onontbeerlijk is. Dit
le prescrit de la loi du 8 décembre 1992 relative à la protection de la vie artikel laat onder meer toe de voorschriften van de wet van 8 decem-
privée. ber 1992 tot bescherming van de persoonlijke levenssfeer na te leven.
CHAPITRE 8. — Options HOOFDSTUK 8. — De opties
er er
```

### flemish-lez-annex-gazette-2017-05-09 p-cfe9eaf5af3ebbd5f0cdfb07 (cited by lk-5e70cf8a-9726-48f0-932a-58a519136e87)

```text
Art. 48. Le paragraphe 1 reprend l’article 10, § 2, alinéa 1 , de Art. 48. Paragraaf 1 herneemt artikel 10, § 2, eerste lid, van het
l’arrêté royal du 15 juillet 2011. Les options doivent clairement être koninklijk besluit van 15 juli 2011. De opties moeten duidelijk
distinguées de l’offre de base, raison pour laquelle elles doivent être onderscheiden zijn van de basisofferte, reden waarom deze moeten
reprises dans une partie séparée de l’offre. opgenomen worden in een afzonderlijk deel van de offerte.
En vertu du paragraphe 2, le non-respect des exigences minimales Krachtens paragraaf 2 brengt de niet-eerbiediging van de minimale
d’une option exigée entraîne l’irrégularité de l’option ainsi que celle de eisen van een vereiste optie de onregelmatigheid van deze optie alsook
l’offre de base. Par contre, le non-respect des exigences minimales d’une van de basisofferte mee. De niet-eerbiediging van de minimale eisen
option autorisée n’entraîne pas l’irrégularité de l’offre mais seulement van een toegestane optie brengt niet de onregelmatigheid van de offerte
l’irrégularité de l’option. mee, maar enkel van de optie zelf.
Le paragraphe 3 reprend le contenu de l’article 10, § 2, alinéa 2, de Paragraaf 3 herneemt, mits enige wijziging, de inhoud van artikel 10,
l’arrêté royal du 15 juillet 2011, légèrement modifié. Lorsque l’offre § 2, tweede lid van het koninklijk besluit van 15 juli 2011. Wanneer de
économiquement la plus avantageuse est uniquement évaluée sur la economisch meest voordelige offerte enkel geëvalueerd wordt op basis
base du prix ou des coûts, les soumissionnaires ne peuvent attacher ni van de prijs of de kosten, mogen de inschrijvers aan de indiening van
supplément de prix, ni contrepartie à la présentation d’une option libre een vrije of toegelaten optie geen meerprijs of andere tegenprestatie
ou d’une option autorisée. Dès lors, en permettant dans un tel cas la verbinden. Een aanbestedende overheid mag bijgevolg normaliter een
prise en considération d’options libres, un pouvoir adjudicateur pourra voordeel halen uit de in aanmerkingneming van vrije opties in een
normalement en tirer un avantage puisqu’aucun supplément de prix ne dergelijk geval, gezien er geen prijssupplement aan deze optie mag
peut être lié à la levée de cette option. verbonden worden.
CHAPITRE 9. — Lots HOOFDSTUK 9. — Percelen
```

### flemish-lez-annex-gazette-2017-05-09 p-3fff27285f88a81cfe82a800 (context by lk-5e70cf8a-9726-48f0-932a-58a519136e87)

```text
Art. 49. Le présent article reprend les articles 58, § 4, et 89, alinéa 2, Art. 49. Onderhavig artikel neemt de artikelen 58, § 4, en 89, tweede
de l’arrêté royal du 15 juillet 2011. lid, van het koninklijk besluit van 15 juli 2011 over.
```

### public-procurement-award-royal-decree-2017-04-18 p-0cedc954591dea5e4c684349 (context by lk-5e70cf8a-9726-48f0-932a-58a519136e87)

```text
Art. 47. Door zijn aanvraag tot deelneming of offerte via elektronische communicatiemiddelen over te leggen, aanvaardt de kandidaat of inschrijver dat bepaalde gegevens van zijn aanvraag tot deelneming of offerte worden geregistreerd door het ontvangstsysteem.
HOOFDSTUK 8. - Opties
```

### public-procurement-award-royal-decree-2017-04-18 p-e5b32ba2f098e43d29a5b0b5 (cited by lk-5e70cf8a-9726-48f0-932a-58a519136e87)

```text
Art. 48. § 1. Opties worden in een afzonderlijk gedeelte van de offerte vermeld.
§ 2. Indien de optie wordt verplicht gesteld, brengt de niet-inachtneming van de minimale vereisten de substantiële onregelmatigheid met zich mee van zowel de optie als van de basisofferte.
Indien de optie wordt toegestaan, brengt de niet-inachtneming van de minimale vereisten op zich niet de onregelmatigheid van de basisofferte met zich mee.
§ 3. Indien de economisch meest voordelige offerte enkel geëvalueerd wordt op basis van de prijs of de kosten, mogen de inschrijvers aan de vrije of toegestane opties geen meerprijs of een andere tegenprestatie verbinden.
HOOFDSTUK 9. - Percelen
```

### public-procurement-award-royal-decree-2017-04-18 p-7f62cb142563280bd9a692ef (context by lk-5e70cf8a-9726-48f0-932a-58a519136e87)

```text
Art. 49. Bij opdrachten verdeeld in percelen kan de aanbestedende overheid, onverminderd artikel 58, § 1, van de wet, het minimale niveau bepalen dat vereist is voor de kwalitatieve selectie :
1° voor elk perceel afzonderlijk;
2° in geval van gunning van meerdere percelen aan dezelfde inschrijver.
Wanneer de aanbestedende overheid toepassing maakt van het eerste lid, 2°, onderzoekt ze bij de gunning van de percelen in kwestie, of er is voldaan aan het vereiste minimale niveau.
Voor zover de opdrachtdocumenten het opleggen en de aanbestedende overheid toepassing maakt van het eerste lid, 2°, vermeldt de inschrijver die offertes voor meerdere percelen indient, zijn voorkeurvolgorde voor de gunning van deze percelen.
```

### flemish-lez-annex-gazette-2017-05-09 p-fa84dbb76f5018cdb458cdb7 (context by lk-8d699a05-4cbb-4b5b-b043-57811aca4c8e)

```text
Art. 35. Le présent article reprend en le modifiant l’article 21 de Art. 35. Dit artikel herneemt met een wijziging het artikel 21 van het
l’arrêté royal du 15 juillet 2011. Il prévoit une vérification des prix ou koninklijk besluit van 15 juli 2011. Het voorziet in een prijs- of
des coûts et permet au pouvoir adjudicateur d’inviter le soumission- kostenonderzoek, en laat de aanbestedende overheid toe de inschrijver
naire à fournir toutes les informations nécessaires. te vragen alle nodige inlichtingen te verstrekken.
```

### flemish-lez-annex-gazette-2017-05-09 p-27051a7527239ce6572d4fc8 (cited by lk-8d699a05-4cbb-4b5b-b043-57811aca4c8e)

```text
Art. 36. Cet article reprend en les modifiant les articles 21, § 3, et 99 Art. 36. Dit artikel herneemt in een gewijzigde vorm de artikelen 21,
de l’arrêté royal du 15 juillet 2011 et transpose l’article 69 de la directive § 3 en 99 van het koninklijk besluit van 15 juli 2011 en voorziet in de
2014/24/UE dont il étend le champ d’application. Il est important de omzetting van artikel 69 van richtlijn 2014/24/EU maar verruimt het
souligner que la présente disposition ne se limite pas aux prix ou coûts toepassingsgebied ervan. Het is van belang te onderstrepen dat deze
anormalement bas mais inclut également les prix ou les coûts bepaling zich niet beperkt tot de abnormaal lage prijzen of kosten, maar
anormalement élevés. ook de abnormaal hoge prijzen of kosten omvat.
Selon le paragraphe 1er, lorsque, lors de la vérification dont question Volgens paragraaf 1, wanneer de aanbestedende overheid vaststelt
à l’article 35, le pouvoir adjudicateur constate qu’un prix ou un coût dat een prijs of kost abnormaal laag of hoog lijkt tijdens het nazicht
parait anormalement bas ou élevé, il examine ledit prix ou coût. waarvan sprake in artikel 35, onderzoekt zij verder de betrokken prijs
Lorsqu’il est fait usage d’une des procédures mentionnée au paragra- of kost. Wanneer gebruik wordt gemaakt van de in paragraaf 1
phe 1er, l’examen ne doit être fait que sur la base des dernières offres vermelde procedures, moet de bevraging slechts worden uitgevoerd op
introduites. Cela n’empêche nullement que le pouvoir adjudicateur de laatst ingediende offertes. Dit belet geenszins dat de aanbestedende
puisse déjà procéder à cet examen à un stade antérieur de la procédure. overheid deze bevraging reeds kan verrichten in een vroeger stadium
van de procedure.
Lorsque les prix ou les coûts semblent anormalement bas ou élevés, Wanneer blijkt dat er prijzen of kosten worden aangeboden die
l’examen des prix est obligatoire, indépendamment de la base sur abnormaal laag of hoog lijken, is de prijzenbevraging verplicht
laquelle le marché public est attribué à l’offre économiquement la plus ongeacht de basis waarop de overheidsopdracht aan de economisch
avantageuse, sauf pour les exceptions énumérées au paragraphe 6. meest voordelige offerte wordt gegund, tenzij in uitzonderingsgevallen
opgelijst in paragraaf 6.
Le paragraphe 2 prévoit que le pouvoir adjudicateur doit interroger, Paragraaf 2 voorziet dat de aanbestedende overheid de betrokken
```

### flemish-lez-annex-gazette-2017-05-09 p-768208048036857c46665923 (cited by lk-8d699a05-4cbb-4b5b-b043-57811aca4c8e)

```text
lors de l’examen prévu au paragraphe 1er, le soumissionnaire concerné inschrijver tijdens het nazicht bedoeld in de eerste paragraaf, moet
et lui donner l’occasion de se justifier sur la composition de son prix ou ondervragen en hem de gelegenheid moet bieden om een rechtvaardi-
de son coût. Le pouvoir adjudicateur doit interroger les soumissionnai- ging te geven van de samenstelling van zijn prijs of kost. De
res concernant tous les postes qui semblent anormaux sous réserve de aanbestedende overheid moet de inschrijvers ondervragen over alle
l’exception prévue au dernier alinéa (prix des postes d’une importance posten die abnormaal lijken onder voorbehoud van de uitzondering
négligeable). Il y a lieu de souligner que les justifications qui peuvent voorzien in het laatste lid (prijs van de verwaarloosbare posten). De
entrer en considération pour démontrer le caractère normal de l’offre et aandacht wordt gevestigd op het feit dat de in het ontwerp opgesomde
qui sont énumérées dans le projet n’ont pas de caractère limitatif. Le rechtvaardigingen, , die in aanmerking kunnen genomen worden om
soumissionnaire dispose d’un délai de douze jours pour se justifier. Le het normaal karakter van de offerte aan te tonen geen limitatief karakter
pouvoir adjudicateur peut toujours accorder un délai plus long, à hebben. De inschrijver beschikt over een termijn van twaalf dagen om
condition de le mentionner dans l’invitation. Il peut déterminer un de verantwoording te verschaffen. De aanbestedende overheid kan
délai plus court, à condition de le motiver dans les documents du steeds een langere termijn geven, mits dit aangegeven is in de
marché, et uniquement dans le cadre d’une procédure négociée sans uitnodiging. Enkel in de onderhandelingsprocedure zonder vooraf-
publication préalable. gaande bekendmaking kan hij een kortere termijn bepalen, die hij moet
motiveren in de opdrachtdocumenten.
L’attention est également attirée sur le fait qu’il est demandé au De aandacht wordt er eveneens op gevestigd dat aan de aanbested-
pouvoir adjudicateur d’inviter systématiquement le soumissionnaire à ende overheid wordt gevraagd de inschrijver systematisch te verzoe-
produire des justifications ayant trait au respect des règles en matière ken de verantwoordingen te geven die betrekking hebben op de
de droit environnemental, de droit social et de droit du travail, en ce eerbieding van de regels inzake milieu-, sociaal en arbeidsrecht, met
compris les obligations applicables sur le plan du bien-être, des salaires inbegrip van de verplichtingen die gelden op het vlak van welzijn,
```

### flemish-lez-annex-gazette-2017-05-09 p-50e829ef0c59987cc964af58 (cited by lk-8d699a05-4cbb-4b5b-b043-57811aca4c8e)

```text
et de la sécurité sociale. Doivent ainsi être vérifiés le caractère correct du lonen en sociale zekerheid. Moeten aldus nagezien worden : de juiste
calcul des coûts salariaux, le paiement correct des cotisations sociales berekening van de loonkosten, de correcte betaling van de sociale
ou l’existence d’un plan global de prévention (lorsqu’il en faut un) dans bijdragen of het bestaan van een globaal preventieplan (wanneer dit
le chef du soumissionnaire. A titre d’exemples en matière de bien-être, vereist is) in hoofde van de inschrijver. Als voorbeelden in het domein
peuvent être cités les conditions de logement respectueuses (pas sur le van het welzijn kan het volgende aangehaald worden : correcte
chantier), le temps de travail, le repos hebdomadaire,... logementsvoorwaarden (niet op de werf), de arbeidstijd, de wekelijkse
rusttijd,...
A noter qu’un soumissionnaire ne peut simplement référer au prix Ook dient aangestipt dat een inschrijver zich niet eenvoudigweg kan
d’un sous-traitant augmenté d’une marge bénéficiaire afin d’expliquer beroepen op de met een winstmarge verhoogde prijs van een onder-
son prix. Une explication du prix du sous-traitant est alors nécessaire. aannemer om zijn prijs uit te leggen. In dit geval is verdere informatie
over de prijs van de onderaannemer vereist.
De plus, l’alinéa 5 du paragraphe 2 prévoit expressément que le Bovendien bepaalt het vijfde lid van paragraaf 2 uitdrukkelijk dat de
pouvoir adjudicateur n’est pas tenu d’inviter formellement à fournir aanbestedende overheid niet verplicht is om formeel verantwoording te
des justifications concernant les prix pour des postes d’une importance vragen voor prijzen voor verwaarloosbare posten. Er kan immers van
négligeable. Il peut en effet être présumé que ceux-ci n’auront aucune worden uitgegaan dat deze geen invloed zullen hebben gezien hun
influence, en raison de leur caractère négligeable. Dans le cas où le verwaarloos-bare aard. In het geval waarin de aanbestedende overheid
pouvoir adjudicateur procéderait malgré tout à un examen des prix des ondanks alles toch zou overgaan tot bevraging van de prijzen voor
postes négligeables dans le cadre de marchés qui contiennent par verwaarloosbare posten, bij opdrachten bijvoorbeeld die meerdere
exemple plusieurs prix considérés comme anormaux et qu’il apparaî- abnormaal geachte prijzen in verwaarloosbare posten bevatten, en na
trait que les prix constatés sont anormaux pour un nombre de postes onderzoek zou blijken dat de abnormaal bevonden prijzen van de
```

### flemish-lez-annex-gazette-2017-05-09 p-065273c38984cff16b50b61c (context by lk-8d699a05-4cbb-4b5b-b043-57811aca4c8e)

```text
négligeables très limité, l’offre pourrait toujours être considérée comme verwaarloosbare posten heel beperkt in aantal zijn, kan de offerte toch
régulière. En effet, il est clarifié au paragraphe 3 que l’offre doit nog beschouwd worden als zijnde regelmatig. Inderdaad is in de derde
uniquement être rejetée dans deux hypothèses : en raison du caractère paragraaf verduidelijkt dat de offerte slechts geweerd wordt in twee
anormal du montant total de l’offre et/ou en raison du caractère hypothesen : omwille van het abnormaal karakter van het totale
anormal d’un ou de plusieurs poste(s) non négligeable(s). offertebedrag en/of vanwege een abnormaal karakter bij een of
meerdere niet-verwaarloosbare posten.
Il n’a pas été donné suite à la remarque du Conseil d’Etat d’insérer Er werd geen gevolg gegeven worden aan de opmerking van de
des exemples pratiques dans le rapport au Roi. Le caractère négligea- Raad van State om in het verslag aan de Koning praktijkvoorbeelden op
bles ou non d’un poste déterminé doit toujours être jugé dans le cadre te geven. Het al dan niet verwaarloosbare karakter van een bepaalde
du marché public concerné. post moet altijd beoordeeld worden in het kader van de betrokken
overheidsopdracht.
55356 MONITEUR BELGE — 09.05.2017 — BELGISCH STAATSBLAD
Le dernier alinéa du paragraphe 2 précise que le pouvoir adjudica- Het laatste lid van paragraaf 2 verduidelijkt dat de aanbestedende
teur peut au besoin réinterroger le soumissionnaire dans un délai de overheid zo nodig de inschrijver opnieuw kan ondervragen binnen een
douze jours, délai qui peut, le cas échéant, être réduit. Le paragraphe 3 termijn van twaalf dagen, die desgevallend kan verminderd worden.
explique qu’au terme de cette étape, le pouvoir adjudicateur constate Paragraaf 3 verduidelijkt tot welke vaststellingen de aanbestedende
que : overheid vervolgens kan komen :
- soit le montant d’un ou de plusieurs poste(s) non négligeable(s) - ofwel dat het bedrag van een of meer niet-verwaarloosbare posten
présente(nt) un caractère anormal. Dans un tel cas, l’offre est également een abnormaal karakter vertoont. Ook in dat geval is de offerte behept
entachée d’une irrégularité substantielle et doit être écartée; met een substantiële onregelmatigheid en dient deze bijgevolg geweerd
```

### flemish-lez-annex-gazette-2017-05-09 p-25d8b57b78fe783c12fca593 (cited by lk-8d699a05-4cbb-4b5b-b043-57811aca4c8e)

```text
te worden;
- soit que le montant total de l’offre présente un caractère anormal. - ofwel dat het totaal bedrag van de offerte een abnormaal karakter
Une telle offre est ainsi entachée d’une irrégularité substantielle et doit vertoont. Een dergelijke offerte is behept met een substantiële onregel-
être écartée; matigheid en dient bijgevolg geweerd te worden;
- soit que le montant total de l’offre ne présente pas de caractère - ofwel dat het totaal bedrag van de offerte geen abnormaal karakter
anormal. Une motivation en ce sens doit dès lors être insérée dans la vertoont. In dit geval zal een motivering in die zin ingelast worden in
décision d’attribution. de gunningsbeslissing.
Il convient de souligner que le pouvoir adjudicateur peut constater, Er wordt tevens op gewezen dat de aanbestedende overheid voor één
dans une seule et même offre, qu’un (ou plusieurs) poste(s) non en dezelfde offerte kan vaststellen dat een of meer niet-verwaarloosbare
négligeable(s) présente(nt) un caractère anormal, de même que le posten een abnormaal karakter vertonen en dat dit eveneens het geval
montant total de l’offre. is wat het totale offertebedrag betreft.
Il convient également de souligner que le soumissionnaire peut Het past er de aandacht op te vestigen dat de inschrijver moeilijkhe-
éprouver des difficultés à donner les informations nécessaires à la den kan ondervinden om de nodige rechtvaardiging van zijn prijs of
justification de son prix ou de son coût. Seraient ainsi considérées kost te verstrekken. Worden aldus als onvoldoende beschouwd de
comme insuffisantes la simple confirmation du prix sans explication, la simpele bevestiging van de prijs zonder uitleg, een verwarde, vage of
justification confuse, vague ou imprécise,... Le pouvoir adjudicateur onduidelijke rechtvaardiging,... De aanbestedende overheid kan in een
peut, dans un tel cas, justifier ledit prix ou coût en tenant compte de ses dergelijk geval deze prijs of kost zelf rechtvaardigen rekening hou-
connaissances propres ou d’autres d’informations qui ne provien- dende met haar eigen kennis of met andere informatie die niet van de
draient pas du soumissionnaire. Il devra également soumettre ces inschrijver komt. Zij zal evenwel de gegevens moeten voorleggen aan
données au soumissionnaire afin de lui donner la possibilité d’y réagir de inschrijver teneinde hem de kans te geven hierop te reageren,
```

### flemish-lez-annex-gazette-2017-05-09 p-7e118850de06db6f3f36bf95 (context by lk-8d699a05-4cbb-4b5b-b043-57811aca4c8e)

```text
et ce, avant qu’il ne prenne sa décision. Cette obligation découle de vooraleer hij zijn beslissing neemt. Deze verplichting vloeit voort uit
l’article 69.3 de la directive 2014/24/UE, dans lequel il est prévu que le artikel 69.3 van richtlijn 2014/24/EU, waarin is bepaald dat de
pouvoir adjudicateur doive organiser une consultation avec le soumis- aanbestedende overheid bij de beoordeling in overleg moet treden met
sionnaire. De cette manière, il est garanti que les droits de la défense de inschrijver. Op die wijze wordt daarenboven gegarandeerd dat de
seront respectés. En outre, il est rappelé que le principe de l’égalité est rechten van de verdediging worden nageleefd. Er wordt aan herinnerd
également d’application dans ce contexte. dat het gelijkheidsbeginsel ook in deze context van toepassing is.
A noter que le rejet de l’offre est obligatoire dans les cas où le pouvoir Er wordt op gewezen dat het weigeren van een offerte verplicht is
adjudicateur constate que le prix ou le coût anormalement bas est dû à indien de aanbestedende overheid vaststelt dat de abnormaal lage prijs
des manquements aux obligations en matière de droit environnemen- of kost te wijten is aan het niet nakomen van de verplichtingen op het
tal, social ou du travail visées à l’article 7, alinéa 1er, de la loi. vlak van het milieu-, sociaal of arbeidsrecht zoals bedoeld in artikel 7,
eerste lid, van de wet.
En outre, lorsque le pouvoir adjudicateur constate qu’une offre parait Bovendien kan een aanbestedende overheid, die vaststelt dat een
anormalement basse du fait de l’obtention d’une aide d’État, il ne peut abnormaal lage offerte werd ingediend ingevolge het bekomen van
rejeter cette offre pour cette seule raison sauf si, en réinterrogeant le overheidssteun, deze offerte niet verwerpen om die enige reden,
soumissionnaire, ce dernier ne peut démontrer, dans un délai suffisant behalve wanneer de inschrijver, na herondervraging, niet kan aantonen,
fixé par le pouvoir adjudicateur, que l’aide reçue est compatible avec le binnen een redelijke termijn die door de aanbestedende overheid wordt
Traité sur le fonctionnement de l’Union européenne. La présente toegekend, dat de verkregen steun verenigbaar is met het Verdrag over
disposition n’est toutefois pas applicable aux marchés dont le montant de werking van de Europese Unie. Deze bepaling is echter niet van
estimé est inférieur aux seuils européens. toepassing op de opdrachten waarvan het geraamd bedrag lager ligt
dan de drempels voor de Europese bekendmaking.
```

### public-procurement-award-royal-decree-2017-04-18 p-fcf5b45a82d29e2e529e5cdc (context by lk-8d699a05-4cbb-4b5b-b043-57811aca4c8e)

```text
Art. 35. De aanbestedende overheid onderwerpt de ingediende offertes aan een prijs-of kostenonderzoek. Daartoe kan de aanbestedende overheid, overeenkomstig artikel 84, tweede lid, van de wet, de inschrijvers verzoeken alle nodige inlichtingen te verstrekken.
```

### public-procurement-award-royal-decree-2017-04-18 p-192d808ca745b0c4706b5b08 (cited by lk-8d699a05-4cbb-4b5b-b043-57811aca4c8e)

```text
Art. 36. § 1. Indien uit het prijs- of kostenonderzoek overeenkomstig artikel 35 blijkt dat er prijzen of kosten worden aangeboden die abnormaal laag of hoog lijken, voert de aanbestedende overheid een bevraging van deze laatste uit. Wanneer gebruik wordt gemaakt van de mededingingsprocedure met onderhandeling, de vereenvoudigde onderhandelingsprocedure met voorafgaande bekendmaking en de onderhandelingsprocedure zonder voorafgaande bekendmaking, wordt de bevraging uitgevoerd op de laatst ingediende offertes. Dit belet niet dat de aanbestedende overheid deze bevraging reeds kan verrichten in een vroeger stadium van de procedure.
§ 2. Bij de prijzen- of kostenbevraging verzoekt de aanbestedende overheid de inschrijver om de nodige schriftelijke verantwoording over de samenstelling van de abnormaal geachte prijs of kost te verstrekken binnen een termijn van twaalf dagen, tenzij de uitnodiging een langere termijn bepaalt. Wanneer echter gebruik wordt gemaakt van de onderhandelingsprocedure zonder voorafgaande bekendmaking, kan de aanbestedende overheid, mits uitdrukkelijk gemotiveerde bepaling in de opdrachtdocumenten, in een kortere termijn voorzien.
De inschrijver draagt de bewijslast van de verzending van de verantwoording.
De verantwoording houdt met name verband met :
1° de doelmatigheid van het bouwproces, van het productieproces van de producten of van de dienstverlening;
2° de gekozen technische oplossingen of de uitzonderlijk gunstige omstandigheden waarvan de inschrijver kan profiteren bij de uitvoering van de werken, de levering van de producten of het verlenen van de diensten;
3° de originaliteit van de door de inschrijver aangeboden werken, producten of diensten;
4° de eventuele ontvangst van rechtmatig toegekende overheidssteun door de inschrijver.
In het kader van de in het eerste lid bedoelde prijzen- of kostenbevraging verzoekt de aanbestedende overheid de inschrijver om de schriftelijke verantwoordingen over te maken inzake de eerbiediging van de verplichtingen bedoeld in artikel 7, eerste lid, van de wet, die van toepassing zijn in de domeinen van het sociaal, arbeids- en milieurecht, met inbegrip van de verplichtingen die van toepassing zijn op het vlak van welzijn, lonen en sociale zekerheid.
De aanbestedende overheid is er echter niet toe gehouden om verantwoordingen te vragen voor prijzen voor verwaarloosbare posten.
Zo nodig ondervraagt de aanbestedende overheid de inschrijver opnieuw. Dit gebeurt schriftelijk. In dit geval kan de termijn van twaalf dagen worden ingekort.
§ 3. De aanbestedende overheid beoordeelt de ontvangen verantwoordingen en :
1° stelt ofwel vast dat het bedrag van een of meer niet-verwaarloosbare posten een abnormaal karakter vertoont en weert de offerte omwille van de substantiële onregelmatigheid waarmee deze behept is;
2° ofwel, stelt vast dat het totale offertebedrag een abnormaal karakter vertoont en weert de offerte omwille van de substantiële onregelmatigheid waarmee deze behept is;
3° ofwel, motiveert in de gunningsbeslissing dat het totale offertebedrag geen abnormaal karakter vertoont.
De aanbestedende overheid wijst de offerte eveneens af wanneer zij heeft vastgesteld dat het totale offertebedrag abnormaal laag is omdat de offerte niet voldoet aan de in artikel 7, eerste lid, van de wet, bedoelde verplichtingen op het gebied van het milieu-, sociaal- of arbeidsrecht omwille van de substantiële onregelmatigheid waarmee deze behept is. Wanneer de offerte niet voldoet aan de verplichtingen op het gebied van het federaal sociaal- of het arbeidsrecht, deelt de aanbestedende overheid dit mee overeenkomstig paragraaf 5, tweede lid.
In het kader van beoordeling kan de aanbestedende overheid ook rekening houden met inlichtingen die niet afkomstig zijn van de inschrijver. Deze gegevens worden voorgelegd aan de inschrijver teneinde hem de kans te geven hierop te reageren.
Wanneer een aanbestedende overheid vaststelt dat een offerte abnormaal laag lijkt ten gevolge van door de inschrijver verkregen overheidssteun, kan de offerte alleen op die grond worden afgewezen na overleg met de inschrijver en deze niet binnen een door de aanbestedende overheid gestelde toereikende termijn kan aantonen dat de betrokken steun verenigbaar is met de interne markt, in de zin van artikel 107 van het Verdrag betreffende de Werking van de Europese Unie. Wanneer de aanbestedende overheid in een dergelijke situatie een offerte afwijst, deelt zij dit mee overeenkomstig paragraaf 5, derde lid. Onderhavig lid is enkel van toepassing voor de opdrachten waarvan het geraamd bedrag gelijk is aan of hoger dan de drempels voor de Europese bekendmaking.
§ 4. Als bij een opdracht voor werken of voor een opdracht voor diensten in een fraudegevoelige sector, geplaatst bij openbare of niet-openbare procedure de economisch meest voordelige offerte enkel geëvalueerd wordt op basis van de prijs, en voor zover minstens vier offertes in aanmerking genomen werden overeenkomstig de derde en vierde leden, voert de aanbestedende overheid een prijzen- of kostenbevraging uit overeenkomstig de paragrafen 2 en 3, voor elke offerte waarvan het totale offertebedrag minstens vijftien procent onder het gemiddelde bedrag van de door de inschrijvers ingediende offertes ligt. Hetzelfde geldt voor de opdrachten voor werken en voor de opdrachten voor diensten in een fraudegevoelige sector, geplaatst bij openbare of niet-openbare procedure wanneer de economisch meest voordelige offerte geëvalueerd wordt op basis van de beste prijs-kwaliteitsverhouding waarbij het prijscriterium ten minste vijftig procent uitmaakt van het totaal gewicht van de gunningscriteria. In dit laatste geval kan de aanbestedende overheid echter in de opdrachtdocumenten een hoger percentage voorzien dan vijftien procent.
Het gemiddelde van de bedragen wordt als volgt berekend :
```

### public-procurement-award-royal-decree-2017-04-18 p-552e2b0f3068709d0ce9e77e (cited by lk-8d699a05-4cbb-4b5b-b043-57811aca4c8e)

```text
1° indien het aantal offertes gelijk is aan of groter dan zeven, door zowel de laagste offerte uit te sluiten als de hoogste offertes die samen een vierde van het aantal ingediende offertes vormen. Indien dit aantal niet deelbaar is door vier, wordt het vierde naar de hogere eenheid afgerond;
2° indien het aantal offertes lager ligt dan zeven, door de laagste en de hoogste offerte uit te sluiten.
De berekening van het gemiddelde van de bedragen is gebaseerd op alle offertes van de geselecteerde inschrijvers. Wat de openbare procedure betreft mag deze berekening eveneens gebeuren op basis van de offertes van de voorlopig geselecteerde inschrijvers overeenkomstig artikel 75.
In het kader van deze berekening kan de aanbestedende overheid echter beslissen om geen rekening te houden met de manifest onregelmatige offertes.
De opdrachtdocumenten kunnen deze paragraaf toepasselijk maken voor opdrachten voor leveringen of opdrachten voor andere diensten dan deze bedoeld in artikel 2, 13°, geplaatst bij openbare of niet-openbare procedure en waarbij de economisch meest voordelige offerte enkel geëvalueerd wordt op basis van de prijs.
§ 5. Wanneer de offerte in het kader van een overheidsopdracht voor werken, leveringen of diensten wordt geweerd op basis van een abnormale prijs dan wel kost, deelt de aanbestedende overheid dat onverwijld mee aan de Auditeur-generaal van de Belgische Mededingingsautoriteit. Deze mededeling bevat minstens de volgende inlichtingen : de identificatiegegevens van de betreffende inschrijvers, het voorwerp van de opdracht, alsook de abnormaal hoge of lage prijs dan wel kost.
Wanneer de offerte in het kader van een overheidsopdracht voor werken, leveringen of diensten wordt geweerd omwille van de vaststelling dat deze abnormaal laag is omdat zij niet voldoet aan de in artikel 7, eerste lid, van de wet, bedoelde verplichtingen op het gebied van het federaal sociaal- of het arbeidsrecht, deelt de aanbestedende overheid dit onverwijld mee aan de Sociale inlichtingen- en opsporingsdienst, met opgave van de in het eerste lid bedoelde inlichtingen.
Wanneer de offerte in het kader van een overheidsopdracht voor werken, leveringen of diensten wordt geweerd omwille van de vaststelling dat deze abnormaal laag is ingevolge niet met de interne markt verenigbare overheidssteun, stelt de aanbestedende overheid de Europese Commissie daarvan onverwijld in kennis. Een kopij van deze kennisgeving wordt eveneens onverwijld doorgestuurd naar het in artikel 163, § 2, van de wet, bedoelde aanspreekpunt.
Wanneer een offerte in het kader van een overheidsopdracht voor werken wordt geweerd op basis van een abnormaal lage prijs dan wel kost, wordt ook de Commissie voor de erkenning van aannemers onverwijld daarvan op de hoogte gebracht.
§ 6. Behoudens andersluidende bepaling in de opdrachtdocumenten is het onderhavige artikel niet toepasselijk op de mededingingsprocedure met onderhandeling, noch op de vereenvoudigde onderhandelingsprocedure met voorafgaande bekendmaking, noch op de onderhandelingsprocedure zonder voorafgaande bekendmaking, voor zover het een opdracht voor leveringen of diensten betreft waarvan de geraamde waarde lager is dan de drempels voor de Europese bekendmaking dan wel een opdracht voor werken waarvan de geraamde waarde lager is dan 500.000 euro.
```

### public-procurement-award-royal-decree-2017-04-18 p-d960735d9bbfe41437723566 (context by lk-8d699a05-4cbb-4b5b-b043-57811aca4c8e)

```text
Art. 37. De aanbestedende overheid kan personen aanwijzen voor het uitvoeren van alle verificaties van de boekhoudkundige stukken en alle onderzoeken ter plaatse, teneinde de juistheid na te gaan van de gegevens verstrekt in het kader van het in de artikelen 35 of 36 bedoelde onderzoek of bevraging.
De aanbestedende overheid mag de aldus ingewonnen inlichtingen voor andere doeleinden gebruiken dan voor het onderzoek van de prijzen of kosten in de loop van de betrokken plaatsingsprocedure. Zij mag deze inlichtingen zo nodig ook gebruiken tijdens de uitvoeringsfase van de betrokken opdracht.
HOOFDSTUK 6. - Het Uniform Europees Aanbestedingsdocument (UEA) en de impliciete verklaring op erewoord
```

### flemish-lez-annex-gazette-2017-05-09 p-e033ff3a78bbab69439c528f (context by lk-945dc821-e21e-4d9e-a57f-d6aaa5e154d3)

```text
ces procédures, il est prévu que tous les rapports de dépôt adjoints à deze procedures is voorzien dat niet alle aan een offerte gehechte
une offre ne doivent pas être signés. En effet, seuls les rapports de indieningsrapporten dienen ondertekend te worden. Immers moeten
dépôts adjoints à l’offre initiale et à l’offre finale doivent être signés. Il enkel de indieningsrapporten betreffende de initiële en de finale offerte
convient toutefois de rappeler que cet alinéa ne porte pas préjudice à la ondertekend te zijn. Dit lid geldt onverminderd de mogelijkheid voor
possibilité pour l’opérateur économique de signer sa demande de de ondernemer om zijn aanvraag tot deelneming te ondertekenen
participation conformément à l’alinéa 1er du paragraphe 2. overeenkomstig het eerste lid van paragraaf 2.
Le paragraphe 3 prévoit une certaine souplesse pour la procédure Paragraaf 3 voorziet een zekere soepelheid voor de onderhandelings-
négociée sans publication préalable. Cette disposition laisse en effet procedure zonder voorafgaande bekendmaking. Deze bepaling laat
énormément de liberté au pouvoir adjudicateur. Sont ainsi laissés à son inderdaad een zeer grote vrijheid aan de aanbestedende overheid.
entière appréciation : les documents sur lesquels il souhaite voir Aldus kan deze laatste volledig vrij beslissen : op welke documenten zij
apposer une signature, le type de signature souhaité et même la een handtekening wenst te zien, welk type van handtekening gewenst
nécessité d’apposer une signature. is en zelfs of het nodig is te ondertekenen.
```

### flemish-lez-annex-gazette-2017-05-09 p-8d0a79ef8df813a3b235427f (cited by lk-945dc821-e21e-4d9e-a57f-d6aaa5e154d3)

```text
Art. 43. L’alinéa 1er du paragraphe 1er concerne la manière dont les Art. 43. Het eerste lid van paragraaf 1 heeft betrekking op de manier
offres doivent être signées. En principe, le rapport de dépôt doit être waarop de offertes moeten worden ondertekend. In principe gebeurt
signé par le biais d’une signature électronique qualifiée. Le pouvoir dit door middel van een gekwalificeerde elektronische handtekening.
adjudicateur a toutefois la possibilité de déroger à ce principe dans les De aanbestedende overheid mag in de opdrachtdocumenten evenwel
documents du marché et d’imposer une autre forme de signature. Il est afwijken van dat principe en een andere wijze van ondertekening
néanmoins important d’insister sur le fait que la signature électronique opleggen. Het is evenwel belangrijk aan te dringen op het feit dat een
qualifiée offre une plus grande garantie en termes de sécurité que les gekwalificeerde elektronische handtekening een grotere waarborg biedt
autres signatures. in termen van veiligheid dan de overige handtekeningen.
Le paragraphe 2 vise les modifications qui interviennent après la Paragraaf 2 behandelt de wijzigingen na ondertekening van het
signature du rapport de dépôt et le retrait d’une offre. Il est ici précisé indieningsrapport en de intrekking van een offerte. In dat geval moet
que dans un tel cas de figure, un nouveau rapport de dépôt doit être een nieuw indieningsrapport worden ondertekend overeen-komstig
signé conformément au paragraphe 1er. Le pouvoir adjudicateur peut paragraaf 1. De aanbestedende overheid kan aldus afwijkende regels
ainsi prévoir des règles dérogatoires en ce qui concerne la catégorie de voorzien wat betreft de categorie van handtekening maar niet wat
signature mais non en ce qui concerne l’exigence d’une signature. betreft het de ondertekeningsvereiste.
Dans son dernier alinéa, le paragraphe 2 précise que si le rapport de Paragraaf 2, laatste lid verduidelijkt dat als het indieningsrapport
dépôt n’est pas assorti de la signature requise, la nullité ne s’applique niet voorzien is van de vereiste handtekening, de nietigheid slechts van
qu’à la modification ou au retrait et non à l’offre elle-même. toepassing is op de wijziging of op de intrekking en niet op de offerte
zelf.
A toutes fins utiles, il est précisé qu’il est possible que plusieurs Voor zover nuttig wordt herhaald dat het mogelijk is om meerdere
modifications soient introduites électroniquement et reprises dans un wijzigingen in te dienen op elektronische wijze en op te nemen in één
```

### flemish-lez-annex-gazette-2017-05-09 p-36e690942c4c9f4da7d91f97 (context by lk-945dc821-e21e-4d9e-a57f-d6aaa5e154d3)

```text
seul rapport de dépôt qui sera généré par une plateforme électronique enkel indieningsrapport dat door een elektronisch platform wordt
et ensuite signé. aangemaakt en nadien wordt ondertekend.
Enfin, le dernier paragraphe rappelle que les enchères électroniques Tenslotte herinnert de laatste paragraaf er aan dat de biedingen bij
ne doivent pas être signées. Un tel procédé serait trop compliqué. elektronische veilingen niet hoeven ondertekend te worden. Dit zou
inderdaad te omslachtig zijn.
```

