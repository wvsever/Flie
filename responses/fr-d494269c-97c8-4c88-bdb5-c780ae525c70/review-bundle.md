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
  "seconds": 10.0,
  "detail": "run by the remote factory executor at de9231dbdf0260bed10435ca1b1c6ae1a1c9d3c1"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.6,
  "detail": "run by the remote factory executor at de9231dbdf0260bed10435ca1b1c6ae1a1c9d3c1"
 }
]
```

## lk-76f0d7ef-7dd1-4e78-b995-4162e662d93b

- inputSha256: `bd861fef72954877d7ce3196c9daf861464038ccc5bbe527a5e77f96825a2e8d`
- dependencyDigests: `{}`
- passages: accident-declaration-royal-decree-2003/p-75248c1f962d00ee900c1108 (context), accident-declaration-royal-decree-2003/p-0bf58d79d257f0a87d521748 (cited), accident-declaration-royal-decree-2003/p-2ce63a16611b3a1427f7b643 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-76f0d7ef-7dd1-4e78-b995-4162e662d93b","kind":"deadline","title":"Royal decree of 12 March 2003, art. 6: when the base wage cannot be computed from the employer's social security (DmfA) declaration, the employer sends the insurer a detailed statement of gross pay earned in the year before the accident within 10 working days of a request by the insurer, the victim or an inspector; a copy of the individual account may replace it","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"accident-declaration-royal-decree-2003","passageId":"p-0bf58d79d257f0a87d521748","quote":"In de gevallen waar het basisloon niet kan berekend worden op basis van de aangifte bedoeld in artikel 21 van de wet van 27 juni 1969"},{"id":"e2","sourceId":"accident-declaration-royal-decree-2003","passageId":"p-0bf58d79d257f0a87d521748","quote":"maakt de werkgever een omstandige opgave van de bruto bezoldigingen verdiend tijdens het jaar dat het ongeval voorafgaat, over aan de verzekeringsonderneming en dit binnen 10 werkdagen :"},{"id":"e3","sourceId":"accident-declaration-royal-decree-2003","passageId":"p-0bf58d79d257f0a87d521748","quote":"a) na de ontvangst van het verzoek van de verzekeringsonderneming of van de getroffenen gericht aan de werkgever;"},{"id":"e4","sourceId":"accident-declaration-royal-decree-2003","passageId":"p-0bf58d79d257f0a87d521748","quote":"b) na de ontvangst van het verzoek van de in artikel 87 van de wet bedoelde ambtenaren."},{"id":"e5","sourceId":"accident-declaration-royal-decree-2003","passageId":"p-0bf58d79d257f0a87d521748","quote":"Deze opgave mag vervangen worden door een kopie van de individuele rekening."},{"id":"e6","sourceId":"accident-declaration-royal-decree-2003","passageId":"p-0bf58d79d257f0a87d521748","quote":"<KB 2004-06-22/31, art. 22, 003; Inwerkingtreding : 01-10-2004>"},{"id":"e7","sourceId":"accident-declaration-royal-decree-2003","passageId":"p-0bf58d79d257f0a87d521748","quote":"stelt het model van dit formulier vast."},{"id":"e8","sourceId":"accident-declaration-royal-decree-2003","passageId":"p-0bf58d79d257f0a87d521748","quote":"<KB 2017-11-23/22, art. 189, 007; Inwerkingtreding : 01-01-2017>"}],"actor":{"text":"Employer of a work-accident victim.","evidenceIds":["e2"]},"action":{"text":"Where the base wage cannot be calculated from the social security declaration (art. 21 of the law of 27 June 1969), sends the insurer a detailed statement of the gross pay earned in the year before the accident, on the model set by the management committee, or a copy of the individual account instead.","evidenceIds":["e1","e2","e5","e7"]},"timing":[{"text":"Within 10 working days after receiving the request of the insurer or of the victim(s), or of the officials referred to in art. 87 of the Act.","evidenceIds":["e2","e3","e4"]},{"text":"Wording in force since 1 October 2004 (royal decree of 22 June 2004).","evidenceIds":["e6"]}],"quantities":[{"text":"The statement covers gross pay earned during the year preceding the accident.","evidenceIds":["e2"]}],"limitations":["Research package rq-3a8c6ba091f804584aeede48fb4ecad6.","The 'individual account' is understood to be the employer's individual wage account per worker under the social documents rules; not verified in this batch. What counts as pay for this purpose follows art. 35 of the Act (separate proposition).","Source: royal decree of 12 March 2003 on the manner and time limit for declaring a work accident, Justel consolidated text as archived (accident-declaration-royal-decree-2003; text updated to 3 May 2024, last amendment by royal decree of 24 April 2024 in force 13 May 2024). The passages have no version ID; force on the research date (8 December 2026) and any later amendment were not verified.","The Justel extraction replaces accented characters and the degree and section signs with a replacement character; quotes are cut to avoid them.","For Flie: the declaration is the employer's (or its agent's) act towards its accident insurer, normally electronically; Flie can at most record an incident and remind the office of the deadline, and must not present a recorded incident as a filed declaration. Flie's current scope was not compared.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-01-01","evidenceIds":["e8"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 6. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fa5c9cd3-bb9d-4bdb-b6ef-4ad087f11d54

- inputSha256: `a756975dce5babc3c787cb756a938b0f0d9f3567b8a2bf95f68ed644f02e3868`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-e5672cab91f1014977e01cf8 (context), annual-holidays-royal-decree-1967/p-f3f42e3e4a06e79e0f13e73f (cited), annual-holidays-royal-decree-1967/p-713efade2b2108166422b111 (cited), annual-holidays-royal-decree-1967/p-4be42df2de7fbf5dae671720 (context), annual-holidays-royal-decree-1967/p-13448e5963882ccc56dcd0a6 (context), annual-holidays-royal-decree-1967/p-cf326c25c4ce9f8c0c8da0e1 (cited), annual-holidays-royal-decree-1967/p-9b5b3a3f2ffee5294af38ca8 (context), annual-holidays-royal-decree-1967/p-ac81728172f63823068fcd1c (context), annual-holidays-royal-decree-1967/p-0da397854cb62fbaab4e2f97 (cited), annual-holidays-royal-decree-1967/p-ce43c2d256dfac7a6f19a66a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fa5c9cd3-bb9d-4bdb-b6ef-4ad087f11d54","kind":"threshold","title":"Royal decree 30 March 1967 arts. 37undecies and 37duodecies: a manual worker's supplementary holiday length follows the art. 35 table, less the ordinary holiday days of art. 3; art. 16 interruption days and annual and supplementary holiday days count as work days","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-f3f42e3e4a06e79e0f13e73f","quote":"De duur van de aanvullende vakantie van een werknemer wordt bepaald overeenkomstig artikel 35, verminderd met de vakantiedagen bedoeld in artikel 3."},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-713efade2b2108166422b111","quote":"Voor de berekening van de duur van de aanvullende vakantie worden als arbeidsdagen beschouwd :"},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-713efade2b2108166422b111","quote":"de dagen arbeidsonderbreking bedoeld in artikel 16 volgens de modaliteiten bedoeld in artikelen 17 tot en met 21;"},{"id":"e4","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-713efade2b2108166422b111","quote":"de vakantiedagen bedoeld in artikel 35 alsook de aanvullende vakantie."},{"id":"e5","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-f3f42e3e4a06e79e0f13e73f","quote":"(1)<Ingevoegd bij KB 2012-06-19/03, art. 6, 048; Inwerkingtreding : 01-04-2012>"},{"id":"e6","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-cf326c25c4ce9f8c0c8da0e1","quote":"dat de vakantiedagen bedoeld in artikel 3 zijn opgebruikt."},{"id":"e7","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-0da397854cb62fbaab4e2f97","quote":"HOOFDSTUK V. [1 Aanvullende vakantie]1"},{"id":"e8","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-f3f42e3e4a06e79e0f13e73f","quote":"<Ingevoegd bij KB 2012-06-19/03, art. 6, 048; Inwerkingtreding : 01-04-2012>"},{"id":"e9","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-cf326c25c4ce9f8c0c8da0e1","quote":"<Ingevoegd bij KB 2012-06-19/03, art. 1, 048; Inwerkingtreding : 01-04-2012>"},{"id":"e10","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-0da397854cb62fbaab4e2f97","quote":"<KB 2012-06-19/03, art. 5, 048; Inwerkingtreding : 01-04-2012>"}],"actor":{"text":"A manual worker entitled to supplementary holiday under art. 3bis (title II, chapter V).","evidenceIds":["e7","e6"]},"action":{"text":"The supplementary holiday length is determined according to the art. 35 table, reduced by the ordinary holiday days of art. 3.","evidenceIds":["e1"]},"conditions":[{"text":"For that calculation, interruption days under art. 16 (on the terms of arts. 17 to 21) and annual holiday days of art. 35 and supplementary holiday days count as work days.","evidenceIds":["e2","e3","e4"]},{"text":"Supplementary holiday is available only once the ordinary art. 3 holiday days are used up (art. 3bis, see lk-d903f986-3746-4669-bc38-cacc8d055bae).","evidenceIds":["e6"]}],"timing":[{"text":"Inserted by the royal decree of 19 June 2012, in force 1 April 2012 according to the Justel annotation.","evidenceIds":["e5"]}],"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date and the authentic Gazette publication were not verified.","Which days are counted (those of the current year's activity or another period) is not stated in these two articles; art. 3bis (run-up period of three months in the same calendar year) and art. 17bis of the annual holidays laws (lk-cf94bf78, one week per three months of activity) suggest the current-year activity, but that is the agent's reading and was not verified against RJV guidance.","The amount of supplementary holiday pay is in a separate proposition (lk-714e98fc-fb82-4ab6-91a1-3952f34bbd92). The art. 35 table and its conversion are in lk-2d8cc420-cf7a-487d-b880-c3fef7f466ef.","For Flie: the length is set by the holiday fund on the worker's request; Flie can record supplementary holiday as an absence type requested by the worker, but must not compute an official balance (product inference).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-04-01","evidenceIds":["e8","e9","e10"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 37undecies, Art. 37duodecies, Art. 3bis, Art. 37quater. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-504ab0db-b3cd-4992-a3ab-babb82100402

- inputSha256: `368d0997757eb4fa50257302207a47cee95266df985b5f747a50cbf826fb7ff7`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-b8d00c6820f4e740a4088899 (context), employment-contracts-act-1978/p-79d7e5f02b18b8787d0530d2 (cited), employment-contracts-act-1978/p-fd994e92c6b8e4c23f983959 (cited), employment-contracts-act-1978/p-8bc7b51d1c3b2a050cdc2cdb (context), employment-contracts-act-1978/p-2fbf286b61b3b41a9aec17d4 (cited), employment-contracts-act-1978/p-0046eb510e0efb9291f79a08 (context), employment-contracts-act-1978/p-45afdad22fd4bd8305d241e2 (context), employment-contracts-act-1978/p-7624e41109c28d34f01f6afb (cited), employment-contracts-act-1978/p-f347f80fa509adfc5c59ed7e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-504ab0db-b3cd-4992-a3ab-babb82100402","kind":"threshold","title":"Commercial representative non-compete: void below an indexed wage threshold, otherwise limited, written, with a lump sum capped at three months' wage","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-79d7e5f02b18b8787d0530d2","quote":"In de overeenkomsten waarin het jaarlijks loon ((16.100) EUR) niet te boven gaat, wordt het concurrentiebeding als onbestaande beschouwd."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-79d7e5f02b18b8787d0530d2","quote":"(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.221 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-79d7e5f02b18b8787d0530d2","quote":"is de geldigheid van elk concurrentiebeding afhankelijk van de drievoudige voorwaarde dat het betrekking heeft op soortgelijke activiteiten, niet verder reikt dan twaalf maanden en beperkt is tot het gebied waarbinnen de handelsvertegenwoordiger zijn activiteit uitoefent."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-79d7e5f02b18b8787d0530d2","quote":"Het concurrentiebeding moet op straffe van nietigheid schriftelijk worden gesteld."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-2fbf286b61b3b41a9aec17d4","quote":"De forfaitaire vergoeding waarin de overeenkomst voorziet in geval van schending van het concurrentiebeding, mag niet hoger zijn dan een som gelijk aan drie maanden loon."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-2fbf286b61b3b41a9aec17d4","quote":"De werkgever kan evenwel een hogere vergoeding eisen, mits hij het bestaan en de omvang van het nadeel bewijst."},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-79d7e5f02b18b8787d0530d2","quote":"aan de overeenkomst een einde wordt gemaakt door de werkgever zonder dringende reden of door de handelsvertegenwoordiger om een dringende reden."},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-79d7e5f02b18b8787d0530d2","quote":"gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-fd994e92c6b8e4c23f983959","quote":"<W 2013-12-26/08, art. 20, 080; Inwerkingtreding : 01-01-2014>"},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-7624e41109c28d34f01f6afb","quote":"Inwerkingtreding : 1 september 1978"}],"actor":{"text":"Employer and commercial representative agreeing a non-compete clause.","evidenceIds":["e1"]},"action":{"text":"The clause is deemed non-existent at or below the threshold; above it, it is valid only for similar activities, at most twelve months and the representative's territory, and only in writing.","evidenceIds":["e1","e3","e4"]},"exceptions":[{"text":"No effect if the contract ends in the first six months, or later by the employer without urgent reason or by the representative for urgent reason.","evidenceIds":["e7","e8"]}],"quantities":[{"text":"Threshold EUR 16,100 a year (indexed; last archived note EUR 33,221 from 1 January 2016).","evidenceIds":["e1","e2"]},{"text":"Contractual lump sum for breach at most three months' wage; more only if the employer proves the damage.","evidenceIds":["e5","e6"]}],"limitations":["Research package rq-89fab2f93cdb1efc93503b82af4f507f. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). The extractor renders legacy-encoded characters as U+FFFD; quotes keep the extracted characters. Read the original with its declared encoding before independent review.","Articles 104 and 106. Current indexed threshold not verified.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Second-reader check 2026-12-08: added supporting quote(s) from the cited archived passage for claim details that were stated but not quoted (first six months). No claim text changed. Article 105 was not read.","Review 2026-12-10 (Opus, against the saved texts): the proposition carried no register entry; REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) was added because it concerns non-compete clauses of commercial representatives, part of the employment and payroll scope of that entry, as for the other propositions on this Act. Art. 105 was read at this review (a non-compete clause raises a rebuttable presumption that the representative brought in a clientele) and changes no claim. No claim or quote changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e9","e10"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 104, Art. 106. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03

- inputSha256: `5ca19605d1846a76d21906e8e8c3cfce5dc7f748386f55e48b1bbe54fa1599a4`
- dependencyDigests: `{"lk-f7cb768c-bbd0-4c04-a624-bc6afec56219": "c6080623cf2a6dbb9160245fd6c0c64445c1675e56cc331c37685deef1bd1cd8"}`
- passages: employment-contracts-act-1978/p-93573d772f2e6fac88e0339b (context), employment-contracts-act-1978/p-8be670a9a4bfd16086a6af7f (cited), employment-contracts-act-1978/p-14098c14dd502a9c0e98ccc2 (context), employment-contracts-act-1978/p-1b253d1764db47c90e70bbce (context), employment-contracts-act-1978/p-1480a7883b2375ca735b67a7 (cited), employment-contracts-act-1978/p-9de24ea6979143c8b227761a (context), employment-contracts-act-1978/p-107ace6e3c66c1f716109fd1 (context), employment-contracts-act-1978/p-c07aba28dc0d33e9d4439f3f (cited), employment-contracts-act-1978/p-13de1ec00a8c82ac093a302b (cited), employment-contracts-act-1978/p-1d0dee33366a42aeb74f36e9 (cited), employment-contracts-act-1978/p-072283fca7ba285c0ad65af6 (context), employment-contracts-act-1978/p-48eab8d35c32d2956da2dc21 (context), employment-contracts-act-1978/p-45afdad22fd4bd8305d241e2 (context), employment-contracts-act-1978/p-7624e41109c28d34f01f6afb (cited), employment-contracts-act-1978/p-f347f80fa509adfc5c59ed7e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03","kind":"financial","title":"Technical disruption in the undertaking suspends a manual worker's contract; the worker keeps the normal wage for seven days from the date of the disruption, the day interrupted and paid under art. 27 counting as the first, and loses it by refusing suitable replacement work (Employment Contracts Act art. 49, section 1, first to third paragraphs)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"In geval van technische stoornis in de onderneming wordt de uitvoering van de overeenkomst geschorst. Tijdens een periode van zeven dagen te rekenen vanaf de datum van deze technische stoornis, behoudt de werkman zijn recht op het normale loon."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"De arbeidsdag die onderbroken werd wegens deze technische stoornis en die aan de werkman betaald wordt ingevolge het bepaalde in artikel 27, moet beschouwd worden als de eerste dag van de periode van zeven dagen."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"De werkman verliest zijn recht op het bij het eerste lid vastgestelde loon, wanneer hij weigert elk vervangingswerk te aanvaarden dat overeenstemt met zijn lichamelijke en verstandelijke geschiktheden en verenigbaar is met zijn beroepskwalificatie."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"Nochtans is die weigering op zichzelf geen dringende reden"},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-1480a7883b2375ca735b67a7","quote":"De uitvoering van de arbeidsovereenkomst kan bij toepassing van de artikelen 49, 50 en 51 maar worden geschorst, wanneer de werknemer al zijn volledige dagen inhaalrust waarop hij recht heeft"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-c07aba28dc0d33e9d4439f3f","quote":"De bepalingen van deze titel gelden voor de arbeidsovereenkomst voor werklieden."},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-1d0dee33366a42aeb74f36e9","quote":"De arbeidsovereenkomst voor werklieden is de overeenkomst waarbij een werknemer, de werkman, zich verbindt, tegen loon, onder gezag"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-13de1ec00a8c82ac093a302b","quote":"Zij is niet van toepassing op de personen die onder de toepassing vallen van de wet van 24 december 2020 betreffende het verenigingswerk"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-13de1ec00a8c82ac093a302b","quote":"<W 2020-12-24/08, art. 44, 099; Inwerkingtreding : 01-01-2021>"},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"<W 2012-06-22/02, art. 10, 076; Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1�)>"},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-1480a7883b2375ca735b67a7","quote":"<W 2003-04-22/40, art. 3, 056; Inwerkingtreding : 13-05-2003>"},{"id":"e12","sourceId":"employment-contracts-act-1978","passageId":"p-7624e41109c28d34f01f6afb","quote":"Inwerkingtreding : 1 september 1978"}],"actor":{"text":"Employer of a manual worker whose contract is suspended because of a technical disruption in the undertaking.","evidenceIds":["e1","e6"]},"action":{"text":"The performance of the contract is suspended in case of a technical disruption in the undertaking; for a period of seven days from the date of the disruption the worker keeps the right to the normal wage (art. 49, section 1, first paragraph).","evidenceIds":["e1"]},"conditions":[{"text":"Scope: art. 49 belongs to the title of the Act whose provisions apply to the employment contract for manual workers (art. 47); that contract is one by which a worker undertakes, for wages and under an employer's authority, to perform mainly manual work (art. 2). The Act does not apply to persons covered by the Act of 24 December 2020 on association work where art. 42 of that Act is met (art. 1, third paragraph).","evidenceIds":["e6","e7","e8"]},{"text":"Art. 51bis (cumulative): a suspension under art. 49 is possible only once the worker has been granted all the full days of compensatory rest due (record lk-f7cb768c-bbd0-4c04-a624-bc6afec56219).","evidenceIds":["e5"]}],"exceptions":[{"text":"The worker loses the seven days' wage if he refuses any replacement work that matches his physical and intellectual abilities and is compatible with his professional qualification; that refusal is not in itself an urgent reason justifying termination of the contract (art. 49, section 1, third paragraph).","evidenceIds":["e3","e4"]}],"timing":[{"text":"The seven days run from the date of the technical disruption; the working day interrupted by the disruption and paid to the worker under art. 27 counts as the first of the seven days (art. 49, section 1, second paragraph).","evidenceIds":["e1","e2"]}],"limitations":["Text read in the archived Justel consolidation of the Employment Contracts Act of 3 July 1978 (employment-contracts-act-1978, Dutch; text updates to 15 June 2026); force on 16 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section and degree signs and some accented letters with U+FFFD, so quotes stop before them.","These paragraphs carry no amendment footnote in the consolidation (the section number '1' was added by the Act of 22 June 2012, in force 1 October 2012); their original entry into force was not read. Art. 49 does not say whether the seven days are calendar days or working days; that stays unknown here.","The notices to the RVA and their six-day wage sanction (record lk-9f951b8b-0e76-472d-a2ee-a0c01df27704), the director's refusal of recognition (lk-7823248d-f82c-451b-a357-277e5dd9182c), the works-council information (lk-3c3205df-d0b1-4d97-a559-66fc9e84750b) and the monthly first-day notice of section 2 (lk-5773e314-e4ff-483e-a247-4d7e4060ecfb; its sanction lk-fc92807d-2576-445a-a9fe-c919678c198a) are separate records. Sector agreements of PC 124 on technical disruption, if any, were not read.","LR5 improvement 2026-12-16: split from the compound record lk-5cc8baa7-45fa-4bec-b0ba-b8e393623055, which two blind Opus final reviews (run-lr5-opus-w14-g8-fa and -fb, package lp-4a689bbb35039915d1db2cc8) found to join several independently amendable rules of the same article. This successor states only the suspension and the seven days' normal wage with the art. 27 first day and the replacement-work exception; quotations checked against the archived texts.","Research proposition, not validated; not legal advice and not an executable rule; empty collections mean not recorded, not that none exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-5cc8baa7-45fa-4bec-b0ba-b8e393623055","evidenceIds":["e1"],"note":"Atomic successor: suspension and seven days' normal wage under art. 49, section 1, first to third paragraphs."},{"type":"DEPENDS_ON","target":"lk-f7cb768c-bbd0-4c04-a624-bc6afec56219","evidenceIds":["e5"],"note":"Art. 51bis: a suspension under art. 49 is possible only after all full compensatory rest days due have been granted (target record)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-01-01","evidenceIds":["e9","e10","e11","e12"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 1, Art. 49, Art. 51bis, Art. 47, Art. 2. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9f951b8b-0e76-472d-a2ee-a0c01df27704

- inputSha256: `52a1556237556c563edf87c48d552b1f69d5b9c03348830ef509b69f4d28fce7`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-93573d772f2e6fac88e0339b (context), employment-contracts-act-1978/p-8be670a9a4bfd16086a6af7f (cited), employment-contracts-act-1978/p-14098c14dd502a9c0e98ccc2 (context), rva-communications-royal-decree-2011/p-2f9920b1d692f59a3ec504fc (context), rva-communications-royal-decree-2011/p-f76744394b2b52d6650bacea (cited), rva-communications-royal-decree-2011/p-4dca780e033145e94c78620e (context), employment-contracts-act-1978/p-107ace6e3c66c1f716109fd1 (context), employment-contracts-act-1978/p-c07aba28dc0d33e9d4439f3f (cited), employment-contracts-act-1978/p-13de1ec00a8c82ac093a302b (cited), employment-contracts-act-1978/p-1d0dee33366a42aeb74f36e9 (cited), employment-contracts-act-1978/p-072283fca7ba285c0ad65af6 (context), employment-contracts-act-1978/p-48eab8d35c32d2956da2dc21 (context), employment-contracts-act-1978/p-45afdad22fd4bd8305d241e2 (context), employment-contracts-act-1978/p-7624e41109c28d34f01f6afb (cited), employment-contracts-act-1978/p-f347f80fa509adfc5c59ed7e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9f951b8b-0e76-472d-a2ee-a0c01df27704","kind":"deadline","title":"Technical disruption: the employer notifies the RVA electronically of the date and nature of the disruption and the start of the suspension by the first working day after it, and the list of suspended manual workers within six days; late or missing notices cost six days' normal wage (Employment Contracts Act art. 49, section 1, fourth, fifth and eighth paragraphs)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"Uiterlijk de eerste werkdag na de dag van de technische stoornis deelt de werkgever op elektronische wijze, overeenkomstig de nadere regelen die door de Koning worden bepaald, het volgende mee aan de Rijksdienst voor Arbeidsvoorziening :"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"de datum en de aard van de technische stoornis;"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"de datum van het begin van de schorsing van de uitvoering van de arbeidsovereenkomst."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"Binnen zes dagen na de dag van de technische stoornis deelt de werkgever op elektronische wijze, overeenkomstig de nadere regelen die door de Koning worden bepaald, aan de Rijksdienst voor Arbeidsvoorziening een lijst mee met de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werklieden van wie de arbeidsovereenkomst in haar uitvoering is geschorst."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"De werkgever die zich niet gedraagt naar de bepalingen van het vierde en het vijfde lid betreffende de formaliteiten van mededeling of die er zich te laat naar gedraagt, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zes dagen die aanvangt de eerste dag van het werkloos stellen."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"De Koning bepaalt de voorwaarden waaronder de elektronische mededeling, bedoeld in het vierde en het vijfde lid, vervangen kan worden door een mededeling bij een ter post aangetekende brief"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"(1)<W 2011-07-04/03, art. 5, 073; Inwerkingtreding : 01-10-2011>"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"<W 1992-06-26/30, art. 97, 028; Inwerkingtreding : 10-07-1992>"},{"id":"e9","sourceId":"rva-communications-royal-decree-2011","passageId":"p-f76744394b2b52d6650bacea","quote":"kan de mededeling bedoeld bij het eerste lid eveneens gelden als mededeling in de zin van artikel 49,"},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"In geval van technische stoornis in de onderneming wordt de uitvoering van de overeenkomst geschorst. Tijdens een periode van zeven dagen te rekenen vanaf de datum van deze technische stoornis, behoudt de werkman zijn recht op het normale loon."},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-c07aba28dc0d33e9d4439f3f","quote":"De bepalingen van deze titel gelden voor de arbeidsovereenkomst voor werklieden."},{"id":"e12","sourceId":"employment-contracts-act-1978","passageId":"p-1d0dee33366a42aeb74f36e9","quote":"De arbeidsovereenkomst voor werklieden is de overeenkomst waarbij een werknemer, de werkman, zich verbindt, tegen loon, onder gezag"},{"id":"e13","sourceId":"employment-contracts-act-1978","passageId":"p-13de1ec00a8c82ac093a302b","quote":"Zij is niet van toepassing op de personen die onder de toepassing vallen van de wet van 24 december 2020 betreffende het verenigingswerk"},{"id":"e14","sourceId":"employment-contracts-act-1978","passageId":"p-13de1ec00a8c82ac093a302b","quote":"<W 2020-12-24/08, art. 44, 099; Inwerkingtreding : 01-01-2021>"},{"id":"e15","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"<W 2012-06-22/02, art. 10, 076; Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1�)>"},{"id":"e16","sourceId":"rva-communications-royal-decree-2011","passageId":"p-f76744394b2b52d6650bacea","quote":"<KB 2012-09-20/23, art. 1, 002; Inwerkingtreding : 01-10-2012>"},{"id":"e17","sourceId":"employment-contracts-act-1978","passageId":"p-7624e41109c28d34f01f6afb","quote":"Inwerkingtreding : 1 september 1978"}],"actor":{"text":"Employer of manual workers whose contracts are suspended because of a technical disruption in the undertaking.","evidenceIds":["e1","e10","e11"]},"action":{"text":"Must communicate electronically to the National Employment Office (RVA), under the detailed rules set by the King: (1) by the first working day after the day of the disruption, the date and nature of the disruption and the date the suspension began; (2) within six days after the day of the disruption, a list with the name, first names and social-security identification number of the manual workers whose contracts are suspended (art. 49, section 1, fourth and fifth paragraphs).","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Scope: art. 49 belongs to the title of the Act whose provisions apply to the employment contract for manual workers (art. 47); that contract is one by which a worker undertakes, for wages and under an employer's authority, to perform mainly manual work (art. 2). The Act does not apply to persons covered by the Act of 24 December 2020 on association work where art. 42 of that Act is met (art. 1, third paragraph).","evidenceIds":["e11","e12","e13"]},{"text":"Sanction: an employer that does not comply with these two communication formalities, or complies late, must pay the worker his normal wage for six days starting on the first day of unemployment (art. 49, section 1, eighth paragraph). This sanction covers only the fourth- and fifth-paragraph communications.","evidenceIds":["e5"]},{"text":"The King sets the conditions under which these electronic communications may be replaced by a registered letter to the unemployment office of the place where the undertaking is established (art. 49, section 1, tenth paragraph); see record lk-3a59ab79-4eb5-4a28-91fa-f130da600156 for art. 3 of the royal decree of 14 November 2011.","evidenceIds":["e6"]}],"exceptions":[{"text":"For the first month of unemployment for technical disruption, the monthly first-day communication of art. 49, section 2, may also count as the fifth-paragraph list (royal decree of 14 November 2011, art. 1, second paragraph; record lk-5773e314-e4ff-483e-a247-4d7e4060ecfb).","evidenceIds":["e9"]}],"timing":[{"text":"First communication at the latest on the first working day after the day of the disruption; list within six days after the day of the disruption. Both paragraphs have their wording from the Act of 4 July 2011 (in force 1 October 2011); the six-day sanction dates from the Act of 26 June 1992 (in force 10 July 1992).","evidenceIds":["e1","e4","e7","e8"]}],"limitations":["Text read in the archived Justel consolidation of the Employment Contracts Act of 3 July 1978 (employment-contracts-act-1978, Dutch; text updates to 15 June 2026); force on 16 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section and degree signs and some accented letters with U+FFFD, so quotes stop before them.","Royal decree of 14 November 2011 (rva-communications-royal-decree-2011) read in the archived Justel consolidation with text updates to 20 July 2016; later amendments, if any, were not verified.","The detailed rules of the King on the content and channel of these communications beyond art. 1 and art. 3 of the royal decree of 14 November 2011 were not read for this record. Whether the six days of the list are calendar days is not stated in art. 49 and stays unknown.","For Flie: the RVA communications are official acts outside Flie; Flie never claims them made, and a missing communication is shown to the office as a warning, never as a block on a worker.","LR5 improvement 2026-12-16: split from the compound record lk-5cc8baa7-45fa-4bec-b0ba-b8e393623055, which two blind Opus final reviews (run-lr5-opus-w14-g8-fa and -fb, package lp-4a689bbb35039915d1db2cc8) found to join several independently amendable rules of the same article. This successor states only the first-working-day communication, the six-day list and their six-day wage sanction; quotations checked against the archived texts.","Research proposition, not validated; not legal advice and not an executable rule; empty collections mean not recorded, not that none exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-5cc8baa7-45fa-4bec-b0ba-b8e393623055","evidenceIds":["e1","e4","e5"],"note":"Atomic successor: the two communications of art. 49, section 1, fourth and fifth paragraphs, and their sanction (eighth paragraph)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-01-01","evidenceIds":["e14","e15","e16","e17"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 1, Art. 49, Art. 47, Art. 2. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fc92807d-2576-445a-a9fe-c919678c198a

- inputSha256: `87c8383eab9114795f370ba1f2ed5e4ca9ef6ed6fd9568dd767ebe72479177e3`
- dependencyDigests: `{"lk-5773e314-e4ff-483e-a247-4d7e4060ecfb": "a0162e8244fb2f8f8ec53191ed20c85f2e8cbd79f799e341e32cbb98ce51b9bc", "lk-7823248d-f82c-451b-a357-277e5dd9182c": "b2f6e371b157b2def379521afe788bf45e17a8c0372315c238380ab8b049e2ac"}`
- passages: employment-contracts-act-1978/p-93573d772f2e6fac88e0339b (context), employment-contracts-act-1978/p-8be670a9a4bfd16086a6af7f (cited), employment-contracts-act-1978/p-14098c14dd502a9c0e98ccc2 (context), employment-contracts-act-1978/p-107ace6e3c66c1f716109fd1 (context), employment-contracts-act-1978/p-c07aba28dc0d33e9d4439f3f (cited), employment-contracts-act-1978/p-13de1ec00a8c82ac093a302b (cited), employment-contracts-act-1978/p-1d0dee33366a42aeb74f36e9 (cited), employment-contracts-act-1978/p-072283fca7ba285c0ad65af6 (context), employment-contracts-act-1978/p-48eab8d35c32d2956da2dc21 (context), employment-contracts-act-1978/p-45afdad22fd4bd8305d241e2 (context), employment-contracts-act-1978/p-7624e41109c28d34f01f6afb (cited), employment-contracts-act-1978/p-f347f80fa509adfc5c59ed7e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fc92807d-2576-445a-a9fe-c919678c198a","kind":"financial","title":"Technical disruption: if the employer does not make, or makes late, the monthly first-day communication of art. 49, section 2, the seventh paragraph of section 1 applies, so the worker's wage stays with the employer for the whole suspension (Employment Contracts Act art. 49, section 2, last paragraph)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"De werkgever is eveneens verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"Als de werkgever zich niet naar de bepalingen van het eerste lid gedraagt of er zich te laat naar gedraagt, zijn de bepalingen van"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"1, zevende lid, van toepassing."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"In dat geval blijft het loon van de werknemer ten laste van de werkgever voor de volledige duur van de schorsing van de uitvoering van de arbeidsovereenkomst."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"De werkgever die zich niet gedraagt naar de bepalingen van het vierde en het vijfde lid betreffende de formaliteiten van mededeling of die er zich te laat naar gedraagt, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zes dagen die aanvangt de eerste dag van het werkloos stellen."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"De Koning bepaalt de nadere regels betreffende deze mededeling."},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing van artikel 50, derde lid, of artikel 51"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"(2)<W 2012-06-22/02, art. 10, 076; Inwerkingtreding : 01-10-2012"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-c07aba28dc0d33e9d4439f3f","quote":"De bepalingen van deze titel gelden voor de arbeidsovereenkomst voor werklieden."},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-1d0dee33366a42aeb74f36e9","quote":"De arbeidsovereenkomst voor werklieden is de overeenkomst waarbij een werknemer, de werkman, zich verbindt, tegen loon, onder gezag"},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-13de1ec00a8c82ac093a302b","quote":"Zij is niet van toepassing op de personen die onder de toepassing vallen van de wet van 24 december 2020 betreffende het verenigingswerk"},{"id":"e12","sourceId":"employment-contracts-act-1978","passageId":"p-13de1ec00a8c82ac093a302b","quote":"<W 2020-12-24/08, art. 44, 099; Inwerkingtreding : 01-01-2021>"},{"id":"e13","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"<W 2012-06-22/02, art. 10, 076; Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1�)>"},{"id":"e14","sourceId":"employment-contracts-act-1978","passageId":"p-7624e41109c28d34f01f6afb","quote":"Inwerkingtreding : 1 september 1978"}],"actor":{"text":"Employer of a manual worker whose contract is actually suspended for a technical disruption under art. 49 and that has to communicate the first day of actual suspension in each calendar month (art. 49, section 2, first paragraph).","evidenceIds":["e1","e9"]},"action":{"text":"If the employer does not comply with the monthly first-day communication duty, or complies late, the provisions of art. 49, section 1, seventh paragraph, apply: the worker's wage remains payable by the employer for the whole duration of the suspension of the contract.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"Scope: art. 49 belongs to the title of the Act whose provisions apply to the employment contract for manual workers (art. 47); that contract is one by which a worker undertakes, for wages and under an employer's authority, to perform mainly manual work (art. 2). The Act does not apply to persons covered by the Act of 24 December 2020 on association work where art. 42 of that Act is met (art. 1, third paragraph).","evidenceIds":["e9","e10","e11"]},{"text":"The duty sanctioned is the communication, immediately and electronically, to the RVA of the first day of actual suspension under art. 49 in each calendar month (section 2, first paragraph); its day, window and content are set by art. 1 of the royal decree of 14 November 2011 (record lk-5773e314-e4ff-483e-a247-4d7e4060ecfb).","evidenceIds":["e1","e6"]},{"text":"Paragraph count: section 1 reads (1) suspension and seven days' wage, (2) interrupted day, (3) refusal of replacement work, (4) first-working-day communication with points 1° and 2°, (5) six-day list, (6) director's refusal, (7) 'In dat geval blijft het loon ... voor de volledige duur van de schorsing', (8) six-day sanction, (9) works council, (10) registered letter. The eighth paragraph itself calls the two communications the fourth and fifth paragraphs, which confirms this count; the reference therefore imports the seventh paragraph's consequence, not the six-day sanction.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"No monthly communication (and so no sanction for its absence) is due for a worker for whom a communication was already made in that calendar month under art. 50, third paragraph, or art. 51, section 3quater, first paragraph (art. 49, section 2, exemption paragraph).","evidenceIds":["e7"]}],"timing":[{"text":"Section 2 was inserted by the Act of 22 June 2012, in force 1 October 2012.","evidenceIds":["e8"]}],"limitations":["Text read in the archived Justel consolidation of the Employment Contracts Act of 3 July 1978 (employment-contracts-act-1978, Dutch; text updates to 15 June 2026); force on 16 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section and degree signs and some accented letters with U+FFFD, so quotes stop before them.","The opening words of the seventh paragraph ('In dat geval') refer to the director's refusal; the cross-reference is read as importing only the consequence. The Belgian Official Gazette text of the Act of 22 June 2012 and its preparatory works are not archived; reading the reference as a drafting slip meaning the six-day sanction has no basis in the archived text. Art. 50 and art. 51, section 3quater, likewise sanction a missing monthly communication with wage for the days actually suspended.","The sentence of section 2 requiring the employer to state in the communication whether it has a training plan under art. 51ter (Act of 27 December 2012) is shown in the consolidation with an undetermined entry into force ('onbepaald') and is not stated here as in force.","The consequence itself is stated in record lk-7823248d-f82c-451b-a357-277e5dd9182c (art. 49, section 1, seventh paragraph).","For Flie: the RVA communications are official acts outside Flie; Flie never claims them made, and a missing communication is shown to the office as a warning, never as a block on a worker.","LR5 improvement 2026-12-16: split from the compound record lk-5cc8baa7-45fa-4bec-b0ba-b8e393623055, which two blind Opus final reviews (run-lr5-opus-w14-g8-fa and -fb, package lp-4a689bbb35039915d1db2cc8) found to join several independently amendable rules of the same article. This successor states only the wage consequence of a missing or late monthly first-day communication under section 2; quotations checked against the archived texts.","Research proposition, not validated; not legal advice and not an executable rule; empty collections mean not recorded, not that none exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-5cc8baa7-45fa-4bec-b0ba-b8e393623055","evidenceIds":["e1","e2"],"note":"Atomic successor: art. 49, section 2, last paragraph, with the exemption of section 2."},{"type":"DEPENDS_ON","target":"lk-5773e314-e4ff-483e-a247-4d7e4060ecfb","evidenceIds":["e1","e6"],"note":"Royal decree of 14 November 2011, art. 1, implementing section 2 ('De Koning bepaalt de nadere regels betreffende deze mededeling'): day and window of the monthly communication whose absence is sanctioned (target record)."},{"type":"DEPENDS_ON","target":"lk-7823248d-f82c-451b-a357-277e5dd9182c","evidenceIds":["e2","e3","e4"],"note":"The sanction applies the consequence of art. 49, section 1, seventh paragraph (target record)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-01-01","evidenceIds":["e12","e13","e14"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 1, Art. 49, Art. 47, Art. 2. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e8d59948-85fa-4a49-b327-117f35ca8130

- inputSha256: `00323bb3113bd7fa02e2af27b86de0cf6a36f5ee0025fff6a76d3f0678d8aca2`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-fb0232a8c155288ce2e38827 (context), employment-contracts-act-1978/p-3658082d7645ea8e83eb21e2 (cited), employment-contracts-act-1978/p-fa025020104bb5b9697c95c4 (cited), employment-contracts-act-1978/p-e7e3fe1de06796c2fbc7a4c4 (cited), employment-contracts-act-1978/p-6bf5409d86120884f90aaa59 (cited), employment-contracts-act-1978/p-f89a793ba392a82a1bbe6c59 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e8d59948-85fa-4a49-b327-117f35ca8130","kind":"prohibition","title":"Non-compete clause for blue-collar workers: wage thresholds, four validity conditions, written form, no effect in first six months","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-3658082d7645ea8e83eb21e2","quote":"Het concurrentiebeding wordt als niet-bestaande beschouwd in de arbeidsovereenkomsten waarin het jaarloon ((16 100) EUR) niet overschrijdt."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-3658082d7645ea8e83eb21e2","quote":"(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.221 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-e7e3fe1de06796c2fbc7a4c4","quote":"3� het mag niet langer lopen dan twaalf maanden vanaf de dag dat de dienstbetrekking een einde heeft genomen;"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-e7e3fe1de06796c2fbc7a4c4","quote":"4� het moet voorzien in de betaling van een enige en forfaitaire compensatoire vergoeding door de werkgever, tenzij hij binnen een termijn van vijftien dagen te rekenen vanaf het ogenblik van de stopzetting van de overeenkomst afziet van de werkelijke toepassing van het concurrentiebeding."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-e7e3fe1de06796c2fbc7a4c4","quote":"Het minimumbedrag van die vergoeding is gelijk aan de helft van het brutoloon van de werkman dat overeenstemt met de toepassingsduur van het beding."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-e7e3fe1de06796c2fbc7a4c4","quote":"Het beding moet, op straffe van nietigheid, worden vastgelegd in een geschrift dat de toepassingsmodaliteiten van de hierboven opgesomde voorwaarden bepaalt."},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-e7e3fe1de06796c2fbc7a4c4","quote":"heeft geen uitwerking wanneer aan de overeenkomst een einde wordt gemaakt, ofwel [1 gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst]1, ofwel na deze periode door de werkgever zonder dringende reden of door de werkman om dringende reden."},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-e7e3fe1de06796c2fbc7a4c4","quote":"1� het moet betrekking hebben op soortgelijke activiteiten;"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-e7e3fe1de06796c2fbc7a4c4","quote":"is hij ertoe gehouden aan de werkgever het bedrag terug te storten dat deze laatste ter toepassing van het in � 2, vijfde lid, 4�, van onderhavig artikel neergelegde beginsel heeft uitgekeerd en hij zal hem daarenboven een gelijkwaardig bedrag moeten betalen."},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-3658082d7645ea8e83eb21e2","quote":"Wanneer het jaarloon tussen ((16 100 EUR)) en ((32 200) EUR) ligt, mag het beding enkel worden toegepast op categorie�n van functies of op functies die bij een in paritair comit� of paritair subcomit� gesloten collectieve arbeidsovereenkomst zijn bepaald."},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-3658082d7645ea8e83eb21e2","quote":"Bij ontstentenis van een bij vorengenoemde paritaire organen gesloten overeenkomst, hetzij omdat die organen niet werken, hetzij omdat zij niet tot een akkoord konden komen en na mislukking van de verzoeningsprocedure"},{"id":"e12","sourceId":"employment-contracts-act-1978","passageId":"p-3658082d7645ea8e83eb21e2","quote":"ondernemingsniveau en op initiatief van de meest gerede partij bij akkoord tussen de werkgever en de representatieve werknemersorganisaties."},{"id":"e13","sourceId":"employment-contracts-act-1978","passageId":"p-fa025020104bb5b9697c95c4","quote":"Bij blijvend meningsverschil tussen de werkgever en de representatieve werknemersorganisaties, kan de meest gerede partij het advies inwinnen van de commissie van goede diensten"},{"id":"e14","sourceId":"employment-contracts-act-1978","passageId":"p-fa025020104bb5b9697c95c4","quote":"Wanneer het jaarloon ((32 200) EUR) overschrijdt, kan het concurrentiebeding rechtsgeldig in de arbeidsovereenkomsten worden ingeschreven, behalve voor de categorie"},{"id":"e15","sourceId":"employment-contracts-act-1978","passageId":"p-fa025020104bb5b9697c95c4","quote":"gesloten collectieve arbeidsovereenkomst zijn uitgesloten."},{"id":"e16","sourceId":"employment-contracts-act-1978","passageId":"p-e7e3fe1de06796c2fbc7a4c4","quote":"(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 66.441 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)"},{"id":"e17","sourceId":"employment-contracts-act-1978","passageId":"p-e7e3fe1de06796c2fbc7a4c4","quote":"het moet geografisch worden beperkt tot de plaatsen waar de werkman de werkgever werkelijk concurrentie kan aandoen, gelet op de aard van de onderneming en haar actieradius."},{"id":"e18","sourceId":"employment-contracts-act-1978","passageId":"p-e7e3fe1de06796c2fbc7a4c4","quote":"Het mag niet verder reiken dan 's lands grondgebied;"},{"id":"e19","sourceId":"employment-contracts-act-1978","passageId":"p-e7e3fe1de06796c2fbc7a4c4","quote":"De basis van dat bedrag wordt gevormd door het brutoloon dat de werkman heeft ontvangen gedurende de maand voorafgaand aan de dag waarop de dienstbetrekking een einde heeft genomen."},{"id":"e20","sourceId":"employment-contracts-act-1978","passageId":"p-e7e3fe1de06796c2fbc7a4c4","quote":"Voor de werklieden met een geheel of gedeeltelijk veranderlijk loon wordt dat bedrag voor het veranderlijke gedeelte berekend op het gemiddelde brutoloon van de twaalf maanden die de dag van de be"},{"id":"e21","sourceId":"employment-contracts-act-1978","passageId":"p-e7e3fe1de06796c2fbc7a4c4","quote":"Op verzoek van de werkman kan de rechter evenwel het bedrag van de conventioneel vastgestelde vergoeding verminderen"},{"id":"e22","sourceId":"employment-contracts-act-1978","passageId":"p-e7e3fe1de06796c2fbc7a4c4","quote":"De rechter kan eveneens, op verzoek van de werkgever een hogere schadeloosstelling toewijzen, onder de verplichting het bewijs te leveren van het bestaan en de omvang van de schade."},{"id":"e23","sourceId":"employment-contracts-act-1978","passageId":"p-6bf5409d86120884f90aaa59","quote":"<W 2013-12-26/08, art. 18, 080; Inwerkingtreding : 01-01-2014>"}],"actor":{"text":"Employer and manual worker agreeing a non-compete clause.","evidenceIds":["e1"]},"action":{"text":"A non-compete clause is deemed non-existent where the annual wage does not exceed the lower threshold and is otherwise valid only if it meets the statutory conditions and is in writing.","evidenceIds":["e1","e6"]},"conditions":[{"text":"Annual wage above EUR 16,100 (indexed; the last note in the archive gives EUR 33,221 from 1 January 2016). Between EUR 16,100 and EUR 32,200 (indexed): the clause may be applied only to categories of functions or functions determined by an agreement concluded in a joint committee or sub-committee; where there is no such agreement, because those bodies do not function or could not agree and the conciliation procedure failed, the categories or functions may be designated at company level, on the initiative of the most willing party, by agreement between the employer and the representative workers' organisations (in persistent disagreement the most willing party may seek the advice of the commission of good offices set up by the collective agreement of 12 February 1970). Above EUR 32,200 (indexed; EUR 66,441 from 1 January 2016 in the last archived note): the clause may be validly included, except for categories of functions or functions excluded by a joint-committee or sub-committee agreement or, failing such an agreement after a failed conciliation, set at company level under the same procedure. Current indexed amounts are not verified.","evidenceIds":["e1","e2","e10","e11","e12","e13","e14","e15","e16"]},{"text":"Similar activities, geographically limited to where the worker can really compete and never beyond Belgium, at most twelve months after the end of employment, and a single lump-sum compensation by the employer.","evidenceIds":["e8","e17","e18","e3","e4"]},{"text":"Written clause setting out the application of the conditions, on pain of nullity.","evidenceIds":["e6"]}],"exceptions":[{"text":"No effect if the contract ends in the first six months, or later by the employer without urgent reason or by the worker for urgent reason.","evidenceIds":["e7"]},{"text":"Employer may waive application within fifteen days of the end of the contract and then owes no compensation.","evidenceIds":["e4"]}],"timing":[{"text":"Waiver within 15 days of termination; clause runs at most 12 months.","evidenceIds":["e3","e4"]}],"quantities":[{"text":"Minimum compensation: half the gross wage for the period the clause applies, based on the last month's gross wage (variable pay: 12-month average).","evidenceIds":["e5","e19","e20"]},{"text":"On breach the worker repays the compensation received and pays an equivalent further amount; at the worker's request the court may reduce the contractually fixed amount, in particular having regard to the damage caused and the actual duration of compliance; at the employer's request the court may award higher damages, on proof of the existence and extent of the damage.","evidenceIds":["e9","e21","e22"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). The extractor renders legacy-encoded characters as U+FFFD; quotes keep the extracted characters. Read the original with its declared encoding before independent review.","Article 65 (passages p-3658082d… and p-e7e3fe1d…). The indexed thresholds in the archived notes stop at 2016; the amounts for the current year are published separately and were not read.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e23"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 65. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-33499f3f-cf77-478a-965e-f6251b246055

- inputSha256: `1158d44b640567de5c8580e74e4514bb274f044ee3410fa24b4c410cb1f87065`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-4cd7c04021223aecd74b5524 (context), employment-contracts-act-1978/p-c9caaca4f9d198e00dbe85e2 (cited), employment-contracts-act-1978/p-41a4f362b8056ac07e725614 (context), employment-contracts-act-1978/p-f1402f477e596ee006c5045d (context), employment-contracts-act-1978/p-e900bc22f5372b9d493768e1 (cited), employment-contracts-act-1978/p-08ecacc5661819c036aa87de (context), employment-contracts-act-1978/p-45afdad22fd4bd8305d241e2 (context), employment-contracts-act-1978/p-7624e41109c28d34f01f6afb (cited), employment-contracts-act-1978/p-f347f80fa509adfc5c59ed7e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-33499f3f-cf77-478a-965e-f6251b246055","kind":"threshold","title":"Arbitration clause valid only for senior employees above an indexed annual wage threshold","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-c9caaca4f9d198e00dbe85e2","quote":"In afwijking van artikel 13 is het scheidsrechterlijk beding geldig voor de bediende waarvan het jaarloon hoger is dan ((32 200) EUR) en die met het dagelijks beheer van de onderneming is belast"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-c9caaca4f9d198e00dbe85e2","quote":"(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 66.441 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-c9caaca4f9d198e00dbe85e2","quote":"of in een afdeling of bedrijfseenheid van de onderneming beheersverantwoordelijkheid heeft die kan worden vergeleken met die voor de gehele onderneming"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-e900bc22f5372b9d493768e1","quote":"De werknemers en hun werkgevers mogen zich niet vooraf verbinden geschillen die uit de overeenkomst kunnen ontstaan, aan scheidsrechters voor te leggen."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-c9caaca4f9d198e00dbe85e2","quote":"<KB 2000-07-20/66, art. 1, 046; Inwerkingtreding : 01-01-2002>"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-7624e41109c28d34f01f6afb","quote":"Inwerkingtreding : 1 september 1978"}],"actor":{"text":"Employer and white-collar employee.","evidenceIds":["e1"]},"action":{"text":"An arbitration clause, otherwise excluded by article 13, is valid only for an employee earning above the threshold who is in charge of day-to-day management or has comparable management responsibility for a division or business unit.","evidenceIds":["e1","e3","e4"]},"quantities":[{"text":"Annual wage above EUR 32,200 (indexed; last archived note EUR 66,441 from 1 January 2016).","evidenceIds":["e1","e2"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). The extractor renders legacy-encoded characters as U+FFFD; quotes keep the extracted characters. Read the original with its declared encoding before independent review.","Article 69. Article 13 was not read. Current indexed amount not verified.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Review 2026-12-10 (Opus, against the saved texts): the proposition carried no register entry; REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) was added because it concerns arbitration clauses in employment contracts of senior white-collar employees, part of the employment and payroll scope of that entry, as for the other propositions on this Act. Art. 13 (no prior agreement to arbitrate disputes arising from the contract) is saved and now quoted, and the division or business-unit management alternative of art. 69 is quoted."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2002-01-01","evidenceIds":["e5","e6"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 69, Art. 13. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3047e478-dc1b-4a4b-847f-7cc8b50f19b9

- inputSha256: `a6959872bbe4653739038016bdc7b96bcbb5f410ef6781b239dc0863cf5b40aa`
- dependencyDigests: `{}`
- passages: joint-committee-pc124-royal-decree-1975/p-c5ed7ba1b23ee2969a6c8b21 (context), joint-committee-pc124-royal-decree-1975/p-129ba479b0bc458ff2ed14b8 (cited), joint-committee-pc124-royal-decree-1975/p-16d4ad7389f19fed11c98005 (cited), joint-committee-pc124-royal-decree-1975/p-5091a6aa3e0cc6d2116837ba (cited), joint-committee-pc124-royal-decree-1975/p-8db58eaaf91773b388b60d71 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3047e478-dc1b-4a4b-847f-7cc8b50f19b9","kind":"definition","title":"PC 124: works carried out by construction undertakings or assimilated to them","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"Onder de door deze ondernemingen uitgevoerde of daarmee gelijkgestelde werken vallen :"},{"id":"e2","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"- metsel- en betonwerk, het metselen van ketels, nijverheidsovens en ander dergelijk werk, alsook het leggen van riolen en het bouwen van fabrieksschoorstenen;"},{"id":"e3","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"- werk aan wegen, vliegveldbanen, fietspaden, voegwerk, straatwerk en wegbebakening;"},{"id":"e4","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-16d4ad7389f19fed11c98005","quote":"- (slopings- en slechtingswerken met inbegrip van de afbraak en/of de verwijdering van asbest of van asbesthoudende materialen);"},{"id":"e5","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-16d4ad7389f19fed11c98005","quote":"- dakbedekkingen;"},{"id":"e6","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-16d4ad7389f19fed11c98005","quote":"- aanleggen van installaties voor verwarming, luchtverversing en klimaatregeling;"},{"id":"e7","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-16d4ad7389f19fed11c98005","quote":"- aanleggen van sanitaire installaties, met inbegrip van waterzuiveringsinstallaties;"},{"id":"e8","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-16d4ad7389f19fed11c98005","quote":"- schilderen, stofferen en behangen;"},{"id":"e9","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-16d4ad7389f19fed11c98005","quote":"- aanleggen van allerlei ondergrondse leidingen, zoals watervoorziening, elektrische kabels;"},{"id":"e10","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"- bekistings- en/of ontkistingswerkzaamheden;"},{"id":"e11","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"- het plaatsen van afsluitingen;"},{"id":"e12","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"- aanleggen van zwembaden;"},{"id":"e13","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"<KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>"}],"actor":{"text":"Joint Committee for construction.","evidenceIds":["e1"]},"action":{"text":"Its scope covers the works listed in art. 1 as carried out by, or assimilated to, construction undertakings; among others masonry and concrete, sewers, road and cycle-path works, demolition including asbestos removal, roofing, heating, ventilation and air-conditioning installation, sanitary installation including water treatment, painting and wallpapering, underground pipes and cables, formwork, fencing and swimming pools.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"]},"limitations":["Research package rq-73709c455b6a78baffa20f52bb4e9ea3; reading of the royal decree of 4 March 1975 setting up the Joint Committee for construction (Gazette 19 April 1975, numac 1975030401), Justel consolidated text updated to 21 August 2014.","Archived metadata: entry into force 29 April 1975; amendments shown up to the royal decree of 4 August 2014 (in force 1 July 2014). Whether art. 1 was amended after August 2014 was not verified; current applicability is unverified.","The committee number 124 does not appear in this text; it comes from other sources.","Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. Membership follows the undertaking's main activity and worker category, which this text alone cannot establish for a given company.","The list in art. 1 is longer than summarised here (dredging, foundations, tiling, plastering, insulation, glazing, scaffolding, railway works, concrete plants and others); read the full article. Being on the list does not settle the committee when the undertaking's main activity belongs elsewhere.","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-03-16","evidenceIds":["e13"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-67e95639-28d3-4660-bd83-c3159f4635fd

- inputSha256: `aec8e85138a2f8bdab0b48fdd561cb2f736930f2582f8d99732c17030c959f8b`
- dependencyDigests: `{}`
- passages: joint-committee-pc124-royal-decree-1975/p-16d4ad7389f19fed11c98005 (context), joint-committee-pc124-royal-decree-1975/p-5091a6aa3e0cc6d2116837ba (cited), joint-committee-pc124-royal-decree-1975/p-8db58eaaf91773b388b60d71 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-67e95639-28d3-4660-bd83-c3159f4635fd","kind":"definition","title":"PC 124 also covers wooden fixtures fitted in buildings and occasional builders who hire construction workers to build for sale","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"b) de ondernemingen die zich bezighouden met de fabricage en tevens het plaatsen van alle houten voorwerpen en produkten, die door bestemming onroerend worden, of enkel en alleen met het plaatsen ervan."},{"id":"e2","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"die normaal geen activiteiten in de bouwsector uitoefenen maar occasioneel toch bouwwerken in eigen beheer uitvoeren met daartoe speciaal in dienst genomen werklieden uit de bouwsector en met de bedoeling het gebouwde geheel of gedeeltelijk te verkopen."},{"id":"e3","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"De bevoegdheid van het paritair comit"},{"id":"e4","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"is beperkt tot de duur van die bouwwerken en tot voormelde werklieden."},{"id":"e5","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"<KB 1987-10-01/31, art. 1, 002; Inwerkingtreding : 26-10-1987>"}],"actor":{"text":"Joint Committee for construction.","evidenceIds":["e1"]},"action":{"text":"Is also competent for undertakings that both make and fit, or only fit, wooden objects and products that become immovable by destination; and for undertakings or private persons not normally active in construction that occasionally build under their own management with specially hired construction workers, intending to sell all or part of the building.","evidenceIds":["e1","e2"]},"conditions":[{"text":"For occasional builders the competence is limited to the duration of those works and to those workers.","evidenceIds":["e3","e4"]}],"limitations":["Research package rq-73709c455b6a78baffa20f52bb4e9ea3; reading of the royal decree of 4 March 1975 setting up the Joint Committee for construction (Gazette 19 April 1975, numac 1975030401), Justel consolidated text updated to 21 August 2014.","Archived metadata: entry into force 29 April 1975; amendments shown up to the royal decree of 4 August 2014 (in force 1 July 2014). Whether art. 1 was amended after August 2014 was not verified; current applicability is unverified.","The committee number 124 does not appear in this text; it comes from other sources.","Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. Membership follows the undertaking's main activity and worker category, which this text alone cannot establish for a given company.","Point b) interacts with art. 1, 3° of the royal decree of 18 May 1973 (woodworking committee): see the separate proposition on that border.","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1987-10-26","evidenceIds":["e5"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-78649ed2-bfa6-45ec-8e24-992c787ced06

- inputSha256: `b89dc683a9f7444ca57ad63801a5b30f5128ee817479a335451b060231f7e2df`
- dependencyDigests: `{}`
- passages: joint-committee-pc124-royal-decree-1975/p-129ba479b0bc458ff2ed14b8 (cited), joint-committee-pc124-royal-decree-1975/p-16d4ad7389f19fed11c98005 (cited), joint-committee-pc124-royal-decree-1975/p-5091a6aa3e0cc6d2116837ba (cited), joint-committee-pc124-royal-decree-1975/p-8db58eaaf91773b388b60d71 (context), joint-committee-pc124-royal-decree-1975/p-c5ed7ba1b23ee2969a6c8b21 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-78649ed2-bfa6-45ec-8e24-992c787ced06","kind":"exception","title":"PC 124 borders: chemical-product know-how, quarry stone-cutting, gardening, metal trusses, logistics and seagoing dredging staff","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-16d4ad7389f19fed11c98005","quote":"met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken"},{"id":"e2","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-16d4ad7389f19fed11c98005","quote":"- timmerwerk, met uitzondering van het monteren van metalen gebinten;"},{"id":"e3","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-16d4ad7389f19fed11c98005","quote":"tenzij zulks de bijkomstige activiteit is van een onderneming die onder het Paritair Comit"},{"id":"e4","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"- steenhouwersarbeid, met uitzondering van die arbeid welke onder het Paritair Comit"},{"id":"e5","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair Comit"},{"id":"e6","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"niet bevoegd voor het varend personeel van de ondernemingen die baggerwerken op zee uitvoeren."},{"id":"e7","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-16d4ad7389f19fed11c98005","quote":"- tegel- en mozaiekwerk en elke andere muur- en grondbekleding, met uitzondering van hout;"},{"id":"e8","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"<KB 2014-08-04/09, art. 1, 007; Inwerkingtreding : 01-07-2014>"}],"actor":{"text":"Joint Committee for construction.","evidenceIds":["e1"]},"action":{"text":"Its listed works carry stated exclusions that point to other committees.","evidenceIds":["e1","e4"]},"exceptions":[{"text":"Insulation, façade injection, joints, concrete repair, chemical-product processing and waterproofing exclude making the chemical products and their further application where it needs special knowledge of chemical processes or techniques.","evidenceIds":["e1"]},{"text":"Carpentry excludes assembling metal trusses; wall and floor covering excludes wood.","evidenceIds":["e2","e7"]},{"text":"Preparing playgrounds, sports grounds, parks and gardens is excluded when it is the side activity of an undertaking under the committee for horticulture.","evidenceIds":["e3"]},{"text":"Stone-cutting is excluded where it falls under the committee for quarrying.","evidenceIds":["e4"]},{"text":"Undertakings assimilated to those doing only logistics for third parties are excluded, unless the activities are an inseparable part of a trading activity.","evidenceIds":["e5"]},{"text":"Since 1 July 2014 the committee is not competent for seagoing staff of undertakings doing dredging at sea.","evidenceIds":["e6"]}],"limitations":["Research package rq-73709c455b6a78baffa20f52bb4e9ea3; reading of the royal decree of 4 March 1975 setting up the Joint Committee for construction (Gazette 19 April 1975, numac 1975030401), Justel consolidated text updated to 21 August 2014.","Archived metadata: entry into force 29 April 1975; amendments shown up to the royal decree of 4 August 2014 (in force 1 July 2014). Whether art. 1 was amended after August 2014 was not verified; current applicability is unverified.","The committee number 124 does not appear in this text; it comes from other sources.","Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. Membership follows the undertaking's main activity and worker category, which this text alone cannot establish for a given company.","The matching scope of the receiving committees (quarrying, merchant navy, chemicals) is in the royal decrees of 9 February 1971 and 5 July 1978, covered by separate propositions.","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-07-01","evidenceIds":["e8"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-54a13d0e-2324-4465-b1a9-44ce01c4e8c4

- inputSha256: `84834e4a762e80a834278203b62663b68aa69962785fa485280cc6b0592f8976`
- dependencyDigests: `{}`
- passages: joint-committee-royal-decree-1973-05-18/p-a74c224de0380077f9dbcac7 (context), joint-committee-royal-decree-1973-05-18/p-44b867ececa1090eb17ca268 (cited), joint-committee-royal-decree-1973-05-18/p-6053895cd1aba1a1757b0c7a (context), joint-committee-pc124-royal-decree-1975/p-16d4ad7389f19fed11c98005 (context), joint-committee-pc124-royal-decree-1975/p-5091a6aa3e0cc6d2116837ba (cited), joint-committee-pc124-royal-decree-1975/p-8db58eaaf91773b388b60d71 (context), joint-committee-pc124-royal-decree-1975/p-87150b8ed5571b7e039a88b9 (context), joint-committee-pc124-royal-decree-1975/p-0a9019546cbeccacc75dc80f (cited), joint-committee-pc124-royal-decree-1975/p-2fe60992d7820e45523daae8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-54a13d0e-2324-4465-b1a9-44ce01c4e8c4","kind":"exception","title":"Wooden building products: woodworking committee for makers, but construction working conditions for the workers who fit them","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-44b867ececa1090eb17ca268","quote":"het vervaardigen van houten voorwerpen bestemd voor het bouwbedrijf voor zover de hoofdactiviteit van de onderneming bestaat uit het vervaardigen van die voorwerpen"},{"id":"e2","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-44b867ececa1090eb17ca268","quote":"van toepassing zijn op de werklieden tewerkgesteld aan het plaatsen van voormelde houten voorwerpen;"},{"id":"e3","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"b) de ondernemingen die zich bezighouden met de fabricage en tevens het plaatsen van alle houten voorwerpen en produkten, die door bestemming onroerend worden, of enkel en alleen met het plaatsen ervan."},{"id":"e4","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-44b867ececa1090eb17ca268","quote":"<KB 1987-03-11/30, art. 1, 003; Inwerkingtreding : 29-03-1987>"},{"id":"e5","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-0a9019546cbeccacc75dc80f","quote":"Inwerkingtreding : 29 april 1975"}],"actor":{"text":"Undertakings whose main activity is making wooden objects for the construction industry.","evidenceIds":["e1"]},"action":{"text":"Fall under the woodworking committee (art. 1, 3°), but the working conditions valid for undertakings under the construction committee apply to their workers employed in fitting those wooden objects.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The royal decree of 4 March 1975 places under the construction committee undertakings that both make and fit, or only fit, wooden objects that become immovable by destination.","evidenceIds":["e3"]}],"limitations":["Research package rq-b48ea48076a510a70a6594ec40e4b48f; reading of the royal decree of 18 May 1973 setting up the Joint Committee for upholstery and woodworking (Gazette 25 July 1973, numac 1973051807), Justel consolidated text updated to 1 April 2021.","Archived metadata: entry into force 4 August 1973; latest amendment shown in force 1 April 2021. Later changes not verified; current applicability is unverified. The committee number does not appear in the text.","Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. Membership follows the undertaking's main activity and worker category, which this text alone cannot establish for a given company.","How 'main activity' is measured and how the two texts are reconciled for a joinery firm that also fits is not stated; ask the social secretariat or the FPS Employment scope service.","Also cites joint-committee-pc124-royal-decree-1975 (research package rq-73709c455b6a78baffa20f52bb4e9ea3).","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1987-03-29","evidenceIds":["e4","e5"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a4fcd50b-2407-458d-b015-1f6d79b44654

- inputSha256: `07d67d312832385ace16e619773b1aadceb45a635bb0c7dc7e021c40bf5a0522`
- dependencyDigests: `{}`
- passages: joint-committees-royal-decree-1971-02-09/p-8e206164221ad5974cb5c594 (context), joint-committees-royal-decree-1971-02-09/p-1efa65323f79994d3c7b4805 (cited), joint-committees-royal-decree-1971-02-09/p-2fa0354bc9dbc31022e7df61 (context), joint-committees-royal-decree-1971-02-09/p-29618799dc83ee81b364ccd3 (context), joint-committees-royal-decree-1971-02-09/p-10435762d4155c792932ce97 (cited), joint-committees-royal-decree-1971-02-09/p-e8ae0cc866ad5ae87b0a1f9c (context), joint-committees-royal-decree-1971-02-09/p-22cbb9da7165a6ebeec5af82 (context), joint-committees-royal-decree-1971-02-09/p-5feda3ab75ad2fc7d05b295a (cited), joint-committees-royal-decree-1971-02-09/p-a54b64c1db6b19002c7c7766 (context), joint-committees-royal-decree-1971-02-09/p-a995f59d0293ebe199f26c5b (cited), joint-committees-royal-decree-1971-02-09/p-0c3989b4673993f901ad34be (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a4fcd50b-2407-458d-b015-1f6d79b44654","kind":"definition","title":"Royal decree of 9 February 1971: committees grouped by manual workers, intellectual workers and workers in general","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-committees-royal-decree-1971-02-09","passageId":"p-1efa65323f79994d3c7b4805","quote":"Inwerkingtreding : 29 maart 1971"},{"id":"e2","sourceId":"joint-committees-royal-decree-1971-02-09","passageId":"p-10435762d4155c792932ce97","quote":"Voor de werknemers die hoofdzakelijk handenarbeid verrichten en hun werkgevers of, voor zover dit uitdrukkelijk bepaald wordt, voor de werknemers in het algemeen en hun werkgevers:]10"},{"id":"e3","sourceId":"joint-committees-royal-decree-1971-02-09","passageId":"p-5feda3ab75ad2fc7d05b295a","quote":"2. Voor de werknemers die hoofdzakelijk intellectuele arbeid verrichten en hun werkgevers :"},{"id":"e4","sourceId":"joint-committees-royal-decree-1971-02-09","passageId":"p-5feda3ab75ad2fc7d05b295a","quote":"3. Voor de werknemers in het algemeen en hun werkgevers :"},{"id":"e5","sourceId":"joint-committees-royal-decree-1971-02-09","passageId":"p-a995f59d0293ebe199f26c5b","quote":"<KB 2022-11-22/03, art. 1, 034; Inwerkingtreding : 01-01-2023>"}],"actor":{"text":"Art. 1 of the royal decree of 9 February 1971.","evidenceIds":["e2"]},"action":{"text":"Sets up joint committees in three groups: § 1 for employees who mainly do manual work (or, where expressly stated, employees in general), § 2 for employees who mainly do intellectual work, § 3 for employees in general.","evidenceIds":["e2","e3","e4"]},"timing":[{"text":"Decree in force 29 March 1971.","evidenceIds":["e1"]}],"limitations":["Research package rq-1e3be8de69376c7e4f07a5c94167581d; reading of the royal decree of 9 February 1971 setting up certain joint committees (Gazette 19 March 1971, numac 1971020903), Justel consolidated text updated to 29 June 2023.","Archived metadata: entry into force 29 March 1971; 34 archived versions. Later changes not verified; current applicability is unverified. Committee numbers do not appear in the text.","Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. Membership follows the undertaking's main activity and worker category, which this text alone cannot establish for a given company.","Most committees in this decree (iron and steel, ceramics, paper, tobacco, agriculture, banks, insurance, film, aviation, diamonds) are outside construction and were read only for structure and borders.","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e5"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-67137446-3b9f-4cc7-b013-f82e7ed287f9

- inputSha256: `3331010bcd075ffdb44b4523195f6db52e8a99ed8056be9df574b4ffe4780b95`
- dependencyDigests: `{}`
- passages: joint-committees-royal-decree-1971-02-09/p-10435762d4155c792932ce97 (context), joint-committees-royal-decree-1971-02-09/p-e8ae0cc866ad5ae87b0a1f9c (cited), joint-committees-royal-decree-1971-02-09/p-22cbb9da7165a6ebeec5af82 (cited), joint-committees-royal-decree-1971-02-09/p-5feda3ab75ad2fc7d05b295a (context), joint-committees-royal-decree-1971-02-09/p-8e206164221ad5974cb5c594 (context), joint-committees-royal-decree-1971-02-09/p-1efa65323f79994d3c7b4805 (cited), joint-committees-royal-decree-1971-02-09/p-2fa0354bc9dbc31022e7df61 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-67137446-3b9f-4cc7-b013-f82e7ed287f9","kind":"definition","title":"Joint Committee for cleaning: undertakings cleaning for third parties without repair work","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-committees-royal-decree-1971-02-09","passageId":"p-e8ae0cc866ad5ae87b0a1f9c","quote":"te weten de ondernemingen die voor rekening van derden hoofdzakelijk of met een duidelijk onderscheiden groep arbeiders schoonmaakactiviteiten verrichten."},{"id":"e2","sourceId":"joint-committees-royal-decree-1971-02-09","passageId":"p-e8ae0cc866ad5ae87b0a1f9c","quote":"alle activiteiten die tot finaliteit hebben schoon te maken, en waarbij geen herstellingsarbeid wordt verricht en/of stukken worden vervangen"},{"id":"e3","sourceId":"joint-committees-royal-decree-1971-02-09","passageId":"p-e8ae0cc866ad5ae87b0a1f9c","quote":"de binnen- of buitenschoonmaak van roerende of onroerende goederen of installaties;"},{"id":"e4","sourceId":"joint-committees-royal-decree-1971-02-09","passageId":"p-e8ae0cc866ad5ae87b0a1f9c","quote":"het verwijderen van graffiti."},{"id":"e5","sourceId":"joint-committees-royal-decree-1971-02-09","passageId":"p-e8ae0cc866ad5ae87b0a1f9c","quote":"het uitbaten van stortplaatsen, uitgezonderd het vervoer van de containers."},{"id":"e6","sourceId":"joint-committees-royal-decree-1971-02-09","passageId":"p-22cbb9da7165a6ebeec5af82","quote":"huis aan huis ophalen, inclusief de inontvangstneming, het laden en het wegbrengen tot het lospunt."},{"id":"e7","sourceId":"joint-committees-royal-decree-1971-02-09","passageId":"p-1efa65323f79994d3c7b4805","quote":"Inwerkingtreding : 29 maart 1971"}],"actor":{"text":"Joint Committee for cleaning (Paritair Comité voor de schoonmaak), under § 1 of art. 1.","evidenceIds":["e1"]},"action":{"text":"Covers undertakings that, for third parties, mainly or with a clearly distinct group of workers carry out cleaning activities: activities aimed at cleaning without repair work or replacing parts (other than dry technical filters or grids), nor repair, supervision, adjustment, assembly or disassembly, apart from subordinate pre- or after-treatment; examples are inside or outside cleaning of movable or immovable goods or installations, washing rolling stock, chimney sweeping and graffiti removal.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Also covered when it is the main activity: disinfection, pest control, running swimming pools and baths, keeping workplaces or hotel rooms in order (except on removals), running incinerators, container parks open to private persons and landfills (excluding container transport), and door-to-door waste collection on a public calendar.","evidenceIds":["e5","e6"]}],"limitations":["Research package rq-1e3be8de69376c7e4f07a5c94167581d; reading of the royal decree of 9 February 1971 setting up certain joint committees (Gazette 19 March 1971, numac 1971020903), Justel consolidated text updated to 29 June 2023.","Archived metadata: entry into force 29 March 1971; 34 archived versions. Later changes not verified; current applicability is unverified. Committee numbers do not appear in the text.","Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. Membership follows the undertaking's main activity and worker category, which this text alone cannot establish for a given company.","Relevant for façade cleaning and post-construction cleaning; the construction committee lists restoring, cleaning and washing of façades and monuments (see the PC 124 propositions), so the border depends on the undertaking's main activity.","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1971-03-29","evidenceIds":["e7"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 1."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b2072409-c6fe-4a83-93d1-021af40a2c79

- inputSha256: `314d6929a3cc9d2e40267abd1dae8c4a83b56d8c0427e1ce72ce1da4afceb157`
- dependencyDigests: `{}`
- passages: joint-committees-royal-decree-1971-02-09/p-e8ae0cc866ad5ae87b0a1f9c (context), joint-committees-royal-decree-1971-02-09/p-22cbb9da7165a6ebeec5af82 (cited), joint-committees-royal-decree-1971-02-09/p-5feda3ab75ad2fc7d05b295a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b2072409-c6fe-4a83-93d1-021af40a2c79","kind":"exception","title":"Cleaning committee excludes activities under the construction committee and container collection other than door-to-door","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-committees-royal-decree-1971-02-09","passageId":"p-22cbb9da7165a6ebeec5af82","quote":"De ophaling van andere dan hierboven bedoelde containers behoort niet tot de bevoegdheid van het Paritair Comit"},{"id":"e2","sourceId":"joint-committees-royal-decree-1971-02-09","passageId":"p-22cbb9da7165a6ebeec5af82","quote":"van het Paritair Comit"},{"id":"e3","sourceId":"joint-committees-royal-decree-1971-02-09","passageId":"p-22cbb9da7165a6ebeec5af82","quote":"voor het bouwbedrijf, van het Paritair Comit"},{"id":"e4","sourceId":"joint-committees-royal-decree-1971-02-09","passageId":"p-22cbb9da7165a6ebeec5af82","quote":"Onder huis-aan-huis ophaling wordt verstaan, een activiteit van ophaling die uitgevoerd wordt met een bepaalde frequentie, volgens een kalender die is vastgesteld door de Staat, een parastataal, een provincie, een intercommunale, een stad of een gemeente en dus niet op verzoek van de particulieren of ondernemingen."},{"id":"e5","sourceId":"joint-committees-royal-decree-1971-02-09","passageId":"p-22cbb9da7165a6ebeec5af82","quote":"<KB 2007-05-07/43, art. 1, 022; Inwerkingtreding : 10-06-2007>"}],"actor":{"text":"Joint Committee for cleaning.","evidenceIds":["e1"]},"action":{"text":"Is not competent for activities within the competence of the committees for textile care, metal, machine and electrical construction, garages, chemical industry, construction, transport, recovered raw materials and the socio-cultural sector; nor for collecting containers other than door-to-door collection.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Door-to-door collection means collection at a set frequency on a calendar fixed by a public authority, not at the request of private persons or undertakings.","evidenceIds":["e4"]}],"limitations":["Research package rq-1e3be8de69376c7e4f07a5c94167581d; reading of the royal decree of 9 February 1971 setting up certain joint committees (Gazette 19 March 1971, numac 1971020903), Justel consolidated text updated to 29 June 2023.","Archived metadata: entry into force 29 March 1971; 34 archived versions. Later changes not verified; current applicability is unverified. Committee numbers do not appear in the text.","Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. Membership follows the undertaking's main activity and worker category, which this text alone cannot establish for a given company.","The quotes are split around U+FFFD characters in 'Comité'; the full sentence is block 73 of the original. Container collection for construction sites at a customer's request is therefore outside this committee per the wording; which committee covers it is not stated here.","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-06-10","evidenceIds":["e5"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d867e537-11e1-4dff-b4f9-effeb267a46c

- inputSha256: `82cccf2d87885127ed7d99c46ee5c707758b475f999d27455cfdfc44944271fe`
- dependencyDigests: `{}`
- passages: joint-committees-royal-decree-1971-02-09/p-29618799dc83ee81b364ccd3 (context), joint-committees-royal-decree-1971-02-09/p-10435762d4155c792932ce97 (cited), joint-committees-royal-decree-1971-02-09/p-e8ae0cc866ad5ae87b0a1f9c (context), joint-committees-royal-decree-1971-02-09/p-5feda3ab75ad2fc7d05b295a (context), joint-committees-royal-decree-1971-02-09/p-a54b64c1db6b19002c7c7766 (cited), joint-committees-royal-decree-1971-02-09/p-a995f59d0293ebe199f26c5b (cited), joint-committee-pc124-royal-decree-1975/p-16d4ad7389f19fed11c98005 (context), joint-committee-pc124-royal-decree-1975/p-5091a6aa3e0cc6d2116837ba (cited), joint-committee-pc124-royal-decree-1975/p-8db58eaaf91773b388b60d71 (context), joint-committees-royal-decree-1971-02-09/p-0c3989b4673993f901ad34be (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d867e537-11e1-4dff-b4f9-effeb267a46c","kind":"reference","title":"1971 decree borders with construction: quarry stone-cutting and seagoing dredging staff","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-committees-royal-decree-1971-02-09","passageId":"p-10435762d4155c792932ce97","quote":"het steenkapperswerk verricht hetzij op de werven die in de onmiddellijke aanhorigheid van de ontginningen gelegen zijn, hetzij op de werven die er aan grenzen, hetzij in de ondernemingen die slechts steen bewerken en in een bepaalde straal van de plaats of plaatsen van ontginning gelegen zijn"},{"id":"e2","sourceId":"joint-committees-royal-decree-1971-02-09","passageId":"p-a54b64c1db6b19002c7c7766","quote":"b) het varend personeel van de ondernemingen die baggerwerken op zee uitvoeren.]4"},{"id":"e3","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"- steenhouwersarbeid, met uitzondering van die arbeid welke onder het Paritair Comit"},{"id":"e4","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"niet bevoegd voor het varend personeel van de ondernemingen die baggerwerken op zee uitvoeren."},{"id":"e5","sourceId":"joint-committees-royal-decree-1971-02-09","passageId":"p-a995f59d0293ebe199f26c5b","quote":"<KB 2014-08-04/08, art. 1, 029; Inwerkingtreding : 01-07-2014>"},{"id":"e6","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"<KB 2014-08-04/09, art. 1, 007; Inwerkingtreding : 01-07-2014>"}],"actor":{"text":"Joint committees for quarrying and for the merchant navy (royal decree of 9 February 1971).","evidenceIds":["e1","e2"]},"action":{"text":"The quarry committee covers stone-cutting on sites next to or adjoining the extraction, or in undertakings that only work stone within a certain radius of the extraction; the merchant navy committee covers seagoing staff of undertakings doing dredging at sea. Both are the counterparts of exclusions in the construction committee's scope.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Research package rq-1e3be8de69376c7e4f07a5c94167581d; reading of the royal decree of 9 February 1971 setting up certain joint committees (Gazette 19 March 1971, numac 1971020903), Justel consolidated text updated to 29 June 2023.","Archived metadata: entry into force 29 March 1971; 34 archived versions. Later changes not verified; current applicability is unverified. Committee numbers do not appear in the text.","Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. Membership follows the undertaking's main activity and worker category, which this text alone cannot establish for a given company.","The 'certain radius' is not quantified in the text.","Also cites joint-committee-pc124-royal-decree-1975 (research package rq-73709c455b6a78baffa20f52bb4e9ea3).","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-07-01","evidenceIds":["e5","e6"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-972c3047-b518-4d5f-8afe-192a94863fa6

- inputSha256: `41f429a0e9bf23664bd235ed3812c92ad0a805b2163ff98ac542605417240889`
- dependencyDigests: `{}`
- passages: joint-committees-royal-decree-1978-07-05/p-ab82b7d3c741c795ad0fdce5 (context), joint-committees-royal-decree-1978-07-05/p-cd252bf94ee90b30bcd5f586 (cited), joint-committees-royal-decree-1978-07-05/p-c93f1bff823d20c04497c800 (context), joint-committees-royal-decree-1978-07-05/p-2155914f90f631dbfe8fa142 (context), joint-committees-royal-decree-1978-07-05/p-2d256f3b52ab01cb9aee596a (cited), joint-committees-royal-decree-1978-07-05/p-7261c85e9c68e6560900f98c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-972c3047-b518-4d5f-8afe-192a94863fa6","kind":"exception","title":"Lifting work and hire of lifting services: metal committee, except undertakings under the construction committee","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-cd252bf94ee90b30bcd5f586","quote":"(de ondernemingen, met uitzondering van deze die ressorteren onder het Paritair Comit"},{"id":"e2","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-cd252bf94ee90b30bcd5f586","quote":"- het verhuren van diensten en/of materieel voor het uitvoeren van allerlei hijswerken;"},{"id":"e3","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-2d256f3b52ab01cb9aee596a","quote":"(de ondernemingen, met uitzondering van die waarvan de arbeiders ressorteren onder het Paritair Comit"},{"id":"e4","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-2d256f3b52ab01cb9aee596a","quote":"_ het uitvoeren van allerlei hijswerken.) <KB 1992-01-08/34, art. 1, 006; Inwerkingtreding : 31-01-1992>"},{"id":"e5","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-2d256f3b52ab01cb9aee596a","quote":"<KB 1992-01-08/34, art. 1, 006; Inwerkingtreding : 31-01-1992>"}],"actor":{"text":"Undertakings whose main activity is hiring out services or equipment for lifting work, or carrying out lifting work.","evidenceIds":["e2","e4"]},"action":{"text":"Fall under the metal committee (manual workers, added in force 30 December 1991) and the white-collar metal committee (added in force 31 January 1992).","evidenceIds":["e1","e2","e3","e4"]},"exceptions":[{"text":"Except undertakings under the construction committee (manual) or whose manual workers fall under it (white-collar).","evidenceIds":["e1","e3"]}],"limitations":["Research package rq-adbc522a470c8578829b5f68f15146aa; reading of the royal decree of 5 July 1978 setting up certain joint committees (Gazette 28 July 1978, numac 1978070501), Justel consolidated text updated to 17 March 2015.","Archived metadata: entry into force 7 August 1978; latest amendment shown in force 15 August 2014. Later changes not verified; current applicability is unverified. Committee numbers (111, 116, 207, 209) do not appear in the text.","Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. Membership follows the undertaking's main activity and worker category, which this text alone cannot establish for a given company.","The quotes break at U+FFFD in 'Comité voor het bouwbedrijf'; the full wording is in blocks 77 and 162 of the original.","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1992-01-31","evidenceIds":["e5"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### accident-declaration-royal-decree-2003 p-75248c1f962d00ee900c1108 (context by lk-76f0d7ef-7dd1-4e78-b995-4162e662d93b)

```text
Art. 5.Van zodra hij erover beschikt maakt de werkgever aan de verzekeringsonderneming onmiddellijk een medisch attest over met een beschrijving van de vastgestelde letsels en van de gevolgen van het ongeval. Het [1 beheerscomité voor de arbeidsongevallen]1 stelt dit model van attest vast.
----------
(1)<KB 2017-11-23/22, art. 189, 007; Inwerkingtreding : 01-01-2017>
```

### accident-declaration-royal-decree-2003 p-0bf58d79d257f0a87d521748 (cited by lk-76f0d7ef-7dd1-4e78-b995-4162e662d93b)

```text
Art. 6.(In de gevallen waar het basisloon niet kan berekend worden op basis van de aangifte bedoeld in artikel 21 van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, maakt de werkgever een omstandige opgave van de bruto bezoldigingen verdiend tijdens het jaar dat het ongeval voorafgaat, over aan de verzekeringsonderneming en dit binnen 10 werkdagen :
a) na de ontvangst van het verzoek van de verzekeringsonderneming of van de getroffenen gericht aan de werkgever;
b) na de ontvangst van het verzoek van de in artikel 87 van de wet bedoelde ambtenaren.) <KB 2004-06-22/31, art. 22, 003; Inwerkingtreding : 01-10-2004>
Het [1 beheerscomité voor de arbeidsongevallen]1 stelt het model van dit formulier vast. Deze opgave mag vervangen worden door een kopie van de individuele rekening.
----------
(1)<KB 2017-11-23/22, art. 189, 007; Inwerkingtreding : 01-01-2017>
```

### accident-declaration-royal-decree-2003 p-2ce63a16611b3a1427f7b643 (context by lk-76f0d7ef-7dd1-4e78-b995-4162e662d93b)

```text
Art. 7. Het koninklijk besluit van 28 december 1971 tot vaststelling van het model en de termijn van aangifte van een arbeidsongeval wordt opgeheven.
```

### annual-holidays-royal-decree-1967 p-e5672cab91f1014977e01cf8 (context by lk-fa5c9cd3-bb9d-4bdb-b6ef-4ad087f11d54)

```text
Art. 37decies. [1 Artikelen 22, 23, § 3 en § 4, 24, 33 en 34 zijn van toepassing op aanvullende vakantie.]1
----------
(1)<KB 2012-06-19/03, art. 5, 048; Inwerkingtreding : 01-04-2012>
Afdeling 2. [1 Duur van de aanvullende vakantie.]1
----------
(1)<Ingevoegd bij KB 2012-06-19/03, art. 6, 048; Inwerkingtreding : 01-04-2012>
```

### annual-holidays-royal-decree-1967 p-f3f42e3e4a06e79e0f13e73f (cited by lk-fa5c9cd3-bb9d-4bdb-b6ef-4ad087f11d54)

```text
Art. 37undecies. [1 De duur van de aanvullende vakantie van een werknemer wordt bepaald overeenkomstig artikel 35, verminderd met de vakantiedagen bedoeld in artikel 3.]1
----------
(1)<Ingevoegd bij KB 2012-06-19/03, art. 6, 048; Inwerkingtreding : 01-04-2012>
```

### annual-holidays-royal-decree-1967 p-713efade2b2108166422b111 (cited by lk-fa5c9cd3-bb9d-4bdb-b6ef-4ad087f11d54)

```text
Art. 37duodecies. [1 Voor de berekening van de duur van de aanvullende vakantie worden als arbeidsdagen beschouwd :
1° de dagen arbeidsonderbreking bedoeld in artikel 16 volgens de modaliteiten bedoeld in artikelen 17 tot en met 21;
2° de vakantiedagen bedoeld in artikel 35 alsook de aanvullende vakantie.]1
----------
(1)<Ingevoegd bij KB 2012-06-19/03, art. 6, 048; Inwerkingtreding : 01-04-2012>
TITEL III- BEDIENDEN EN LEERLING-BEDIENDEN. <KB 1995-05-15/48, art. 3, 019; Inwerkingtreding : 10-12-1995>
HOOFDSTUK I- Vakantiegeld.
Afdeling I- Gewone vakantie.
```

### annual-holidays-royal-decree-1967 p-4be42df2de7fbf5dae671720 (context by lk-fa5c9cd3-bb9d-4bdb-b6ef-4ad087f11d54)

```text
Art. 38. De werkgever betaalt aan de bediende (en aan de leerling-bediende) die vakantie neemt : <KB 1995-05-15/48, art. 4, 019; Inwerkingtreding : 10-12-1995>
1° de normale bezoldiging in overeenkomst met de vakantiedagen;
2° per maand in de loop van het vakantiedienstjaar gepresteerde of daarmede gelijkgestelde dienst, een toeslag die gelijk is aan (1/12 van 92 pct.) van de brutowedde der maand waarin de vakantie ingaat. <KB 2001-06-13/32, art. 4, 032; Inwerkingtreding : 01-01-2001>
```

### annual-holidays-royal-decree-1967 p-13448e5963882ccc56dcd0a6 (context by lk-fa5c9cd3-bb9d-4bdb-b6ef-4ad087f11d54)

```text
Art. 3.De duur van de (wettelijke vakantie) wordt vastgesteld naar rata van het aantal effectief gewerkte dagen, vervat in het vakantiedienstjaar en de in dit dienstjaar met (dagen normale werkelijke arbeid) gelijkgestelde dagen van arbeidsonderbreking. <KB 2001-06-10/60, art. 10, 034; Inwerkingtreding : 01-01-2003>
Onder vakantiedienstjaar wordt verstaan het kalenderjaar dat het jaar voorafgaat waarin de vakantie dient te worden toegekend. [1 Wat de toepassing betreft van de artikelen betreffende de overdracht van vakantie, laat de overdracht van vakantie de definities van de begrippen "vakantiedienstjaar" en "vakantiejaar" onverlet.]1
----------
(1)<KB 2023-02-08/08, art. 1, 063; Inwerkingtreding : 01-01-2023>
```

### annual-holidays-royal-decree-1967 p-cf326c25c4ce9f8c0c8da0e1 (cited by lk-fa5c9cd3-bb9d-4bdb-b6ef-4ad087f11d54)

```text
Art. 3bis.[3 § 1.]3 [1 De werknemers bedoeld in artikel 17bis van de gecoördineerde wetten genieten van aanvullende vakantie, op voorwaarde :
1° dat een activiteit in dienst van een of meerdere werkgevers wordt aangevat of hervat.
[2 Onder "aanvatten van een activiteit" moet worden verstaan, de situatie van een werknemer die voor het eerst wordt tewerkgesteld bij een of meerdere werkgevers in het algemeen werknemersstelsel, en dat tot wanneer de werknemer 4 weken vakantie heeft kunnen genieten, in verhouding tot zijn arbeidsstelsel op het tijdstip waarop hij zijn vakantiedagen opneemt. De aanvatting van een activiteit loopt tot het einde van het jaar dat volgt op het jaar tijdens hetwelk deze aanvatting heeft plaatsgevonden.]2
Onder " hervatten van een activiteit " moet worden verstaan, iedere activiteit van een werknemer die, vóór het hervatten van de activiteit, bedoeld was in :
- artikel 27, 1°, a) van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering;
- artikel 100 van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994 en de uitvoeringsbesluiten ervan, voor de dagen arbeidsonderbreking die niet gelijkgesteld zijn met dagen normale werkelijke arbeid;
- in de gevallen, voorzien in artikel 46, § 1;
- de schorsing van de uitvoering van de arbeidsovereenkomst in artikel 48 van het koninklijk besluit van 10 juni 2001 tot eenvormige definiëring van begrippen met betrekking tot arbeidstijdgegevens ten behoeve van de sociale zekerheid, met toepassing van artikel 39 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels heeft genomen;
[4 - artikel 2 van het koninklijk besluit van 29 oktober 1997 tot invoering van een recht op ouderschapsverlof in het kader van de onderbreking van de beroepsloopbaan.]4
[2 De hervatting van een activiteit loopt tot het einde van het jaar dat volgt op het jaar tijdens hetwelk deze hervatting heeft plaatsgevonden.]2
2° dat ze werkelijke arbeidsprestaties hebben verricht of een met arbeid gelijkgestelde onderbreking hebben gehad tijdens ten minste drie maanden al dan niet doorlopend gedurende eenzelfde kalenderjaar, bij een of meerdere werkgevers. Deze periode wordt " aanloopperiode " genoemd;
3° dat de vakantiedagen bedoeld in artikel 3 zijn opgebruikt.]1
[3 § 2. Wordt beschouwd als een werknemer die een activiteit hervat in de zin van de eerste paragraaf, 1° :
a) de deeltijdse werknemer die overschakelt naar een voltijds arbeidsstelsel tijdens het vakantiejaar;
b) de deeltijdse werknemer die, tijdens het vakantiejaar, zijn arbeidsstelsel verhoogt met ten minste 20 % van een voltijds arbeidsstelsel ten opzichte van het gemiddelde van zijn arbeidsstelsel(s) tijdens het vakantiedienstjaar. Deze regel geldt voor de toegang tot het stelsel van de aanvullende vakantie van de werknemers voor wie de berekening van de duur van de vakantie ten opzichte van zijn arbeidsstelsel tijdens het vakantiedienstjaar leidt tot een tekort van ten minste vier dagen vakantie om aanspraak te kunnen maken op vier weken vakantie.]3
----------
(1)<Ingevoegd bij KB 2012-06-19/03, art. 1, 048; Inwerkingtreding : 01-04-2012>
(2)<KB 2013-08-30/27, art. 1, 049; Inwerkingtreding : 01-01-2013>
(3)<KB 2013-08-30/27, art. 2, 049; Inwerkingtreding : 01-01-2013>
(4)<KB 2013-08-30/30, art. 1, 050; Inwerkingtreding : 01-04-2012>
```

### annual-holidays-royal-decree-1967 p-9b5b3a3f2ffee5294af38ca8 (context by lk-fa5c9cd3-bb9d-4bdb-b6ef-4ad087f11d54)

```text
Art. 3ter. [1 In geval van beroepsziekte en arbeidsongeval wordt, voor de berekening van de vakantieduur en het bedrag van het vakantiegeld, rekening gehouden met de niet-gepresteerde daggedeelten.
In geval van ziekte en ongeval, andere dan deze voorzien in het eerste lid, wordt voor de berekening van de vakantieduur en het bedrag van het vakantiegeld rekening gehouden met de niet-gepresteerde daggedeelten in geval van toepassing van artikel 100, § 2, eerste lid van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen gecoördineerd op 14 juli 1994.]1
----------
(1)<Ingevoegd bij KB 2018-06-07/05, art. 1, 056; Inwerkingtreding : 01-01-2018>
TITEL II_ ARBEIDERS EN LEERLING-ARBEIDERS. <KB 1995-05-15/48, art. 1, 019; Inwerkingtreding : 10-12-1995>
HOOFDSTUK I_ Bijdragen.
Afdeling I_ Sociaal verzekeringsplichtigen.
```

### annual-holidays-royal-decree-1967 p-ac81728172f63823068fcd1c (context by lk-fa5c9cd3-bb9d-4bdb-b6ef-4ad087f11d54)

```text
Art. 37ter. <Ingevoegd bij KB 1992-12-17/41, art. 3, 015; Inwerkingtreding : 01-04-1993> De informatiegegevens bedoeld bij artikel 37bis, verkregen bij het Rijksregister van de natuurlijke personen en opgetekend op een identificatiefiche toegevoegd aan het persoonlijk dossier of de individuele rekening van een werknemer, hebben bewijskracht tot bewijs van het tegendeel.
Deze identificatiefiche mag gedateerd en ondertekend worden om de herkomst van deze informatiegegevens en de datum van hun bewijskracht te waarmerken.
Wanneer het bevoegd orgaan van de Rijksdienst voor jaarlijkse vakantie of van het bijzonder vakantiefonds beslist om van deze mogelijkheid gebruik te maken, wijst het de personeelsleden aan die gemachtigd zijn tot het aanbrengen van deze waarmerking.
Wanneer het bewijs van het tegendeel, bedoeld in het eerste lid, aanvaard wordt door de Rijksdienst voor jaarlijkse vakantie of het betrokken bijzonder vakantiefonds, delen deze de inhoud van het aldus aanvaarde informatiegegeven, ten titel van inlichting, mee aan het Rijksregister en voegen er de bewijsstukken bij.
```

### annual-holidays-royal-decree-1967 p-0da397854cb62fbaab4e2f97 (cited by lk-fa5c9cd3-bb9d-4bdb-b6ef-4ad087f11d54)

```text
Art. 37quater. <Ingevoegd bij KB 1992-12-17/41, art. 4, 015; Inwerkingtreding : 01-10-1993> In alle gevallen waarin overeenkomstig dit besluit het toezenden van stukken of het doen van betalingen op de hoofdverblijfplaats gebeuren, moet gebruik worden gemaakt van het informatiegegeven betreffende de hoofdverblijfplaats bedoeld bij artikel 3, eerste lid, 5°, van de hogergenoemde wet van 8 augustus 1983.
Van deze verplichting kan evenwel afgeweken worden op schriftelijk verzoek van de betrokkene, gericht, naargelang van het geval, aan de Rijksdienst voor jaarlijkse vakantie of aan het betrokken bijzonder vakantiefonds.
HOOFDSTUK V. [1 Aanvullende vakantie]1
----------
(1)<Ingevoegd bij KB 2012-06-19/03, art. 4, 048; Inwerkingtreding : 01-04-2012>
Afdeling 1. - [1 Aanvullend vakantiegeld.]1
----------
(1)<KB 2012-06-19/03, art. 5, 048; Inwerkingtreding : 01-04-2012>
```

### annual-holidays-royal-decree-1967 p-ce43c2d256dfac7a6f19a66a (context by lk-fa5c9cd3-bb9d-4bdb-b6ef-4ad087f11d54)

```text
Art. 37quinquies. [1 Het bedrag van het aanvullend vakantiegeld van de werknemer is gelijk aan 7,69 pct. van de lonen van de periode die recht geeft op aanvullende vakantie gevraagd door de werknemer, eventueel vermeerderd met een fictief loon voor de met dagen normale werkelijke arbeid gelijkgestelde inactiviteitsdagen.]1
----------
(1)<KB 2012-06-19/03, art. 5, 048; Inwerkingtreding : 01-04-2012>
```

### employment-contracts-act-1978 p-b8d00c6820f4e740a4088899 (context by lk-504ab0db-b3cd-4992-a3ab-babb82100402)

```text
Art. 103. Wanneer de overeenkomst wordt be�indigd om een aan de werkgever te wijten dringende reden en het bedrag van de in artikel 101 bedoelde uitwinningsvergoeding het werkelijk geleden nadeel niet volledig vergoedt, kan de handelsvertegenwoordiger, mits hij de omvang van het beweerde nadeel bewijst, boven de in artikel 101 bedoelde vergoeding schadeloosstelling verkrijgen ten belope van het verschil tussen het bedrag van het werkelijk geleden nadeel en het bedrag van die vergoeding.
```

### employment-contracts-act-1978 p-79d7e5f02b18b8787d0530d2 (cited by lk-504ab0db-b3cd-4992-a3ab-babb82100402)

```text
Art. 104.In de overeenkomsten waarin het jaarlijks loon ((16.100) EUR) niet te boven gaat, wordt het concurrentiebeding als onbestaande beschouwd. <KB 1984-12-14/33, art. 7, 008> <KB 2000-07-20/66, art. 1, 046; Inwerkingtreding : 01-01-2002>
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 25.277 EUR <VARIA 2001-10-30/30, art. M, 048; Inwerkingtreding : 01-01-2002>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 25.921 EUR <VARIA 2002-11-07/30, art. M, 055; Inwerkingtreding : 01-01-2003>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 26.418 EUR <VARIA 2003-11-28/30, art. M, 057; Inwerkingtreding : 01-01-2004>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 26.912 EUR <VARIA 2004-12-10/30, art. M, 059; Inwerkingtreding : 01-01-2005>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 27.597 EUR <VARIA 2005-12-02/30, art. M, 061; Inwerkingtreding : 01-01-2006>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 28.093 EUR <VARIA 2006-12-07/31, art. M, 063; Inwerkingtreding : 01-01-2007>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 28.580 EUR <VARIA 2007-11-30/31, art. M, Inwerkingtreding : 01-01-2008>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 29.729 EUR <VARIA 2008-11-12/30, art. M, Inwerkingtreding : 01-01-2009>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 30.327 EUR <VARIA 2009-10-27/01, art. M; Inwerkingtreding : 01-01-2010>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 30.535 EUR)<VARIA 2010-11-12/14, art. M; Inwerkingtreding : 01-01-2011>
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 31.467 EUR <VARIA 2011-11-22/01, art. M, 075; Inwerkingtreding : 01-01-2012>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 32.254 EUR <VARIA 2012-10-23/04, art. M; Inwerkingtreding : 01-01-2013>
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 32.886 EUR <VARIA 2013-10-25/01, art. M; Inwerkingtreding : 01-01-2014>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.203 EUR <VARIA 2014-12-09/01, art. M; Inwerkingtreding : 01-01-2015>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.221 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)
In de overeenkomsten die in een jaarloon voorzien dat groter is dan dit bedrag, is de geldigheid van elk concurrentiebeding afhankelijk van de drievoudige voorwaarde dat het betrekking heeft op soortgelijke activiteiten, niet verder reikt dan twaalf maanden en beperkt is tot het gebied waarbinnen de handelsvertegenwoordiger zijn activiteit uitoefent.
Het concurrentiebeding heeft geen uitwerking wanneer hetzij [1 gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst]1, hetzij [1 na deze periode]1 aan de overeenkomst een einde wordt gemaakt door de werkgever zonder dringende reden of door de handelsvertegenwoordiger om een dringende reden.
Het concurrentiebeding moet op straffe van nietigheid schriftelijk worden gesteld.
----------
```

### employment-contracts-act-1978 p-fd994e92c6b8e4c23f983959 (cited by lk-504ab0db-b3cd-4992-a3ab-babb82100402)

```text
(1)<W 2013-12-26/08, art. 20, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-8bc7b51d1c3b2a050cdc2cdb (context by lk-504ab0db-b3cd-4992-a3ab-babb82100402)

```text
Art. 105. Het concurrentiebeding schept ten gunste van de handelsvertegenwoordiger een vermoeden dat hij een cli�nteel heeft aangebracht; de werkgever kan eventueel het tegenbewijs leveren.
```

### employment-contracts-act-1978 p-2fbf286b61b3b41a9aec17d4 (cited by lk-504ab0db-b3cd-4992-a3ab-babb82100402)

```text
Art. 106. De forfaitaire vergoeding waarin de overeenkomst voorziet in geval van schending van het concurrentiebeding, mag niet hoger zijn dan een som gelijk aan drie maanden loon.
De werkgever kan evenwel een hogere vergoeding eisen, mits hij het bestaan en de omvang van het nadeel bewijst.
```

### employment-contracts-act-1978 p-0046eb510e0efb9291f79a08 (context by lk-504ab0db-b3cd-4992-a3ab-babb82100402)

```text
Art. 107. Behoudens in geval van zware fout of van bedrog, kan een beding waardoor de handelsvertegenwoordiger aansprakelijk wordt gesteld voor het onvermogen van de klant, maar uitwerking hebben ten belope van een som gelijk aan het commissieloon dat verband houdt met onverhaalbare vorderingen ten laste van de klant.
Elk delcrederebeding moet geschreven zijn.
TITEL V. _ DE ARBEIDSOVEREENKOMST VOOR DIENSTBODEN.
HOOFDSTUK I. _ Algemene bepalingen.
```

### employment-contracts-act-1978 p-45afdad22fd4bd8305d241e2 (context by lk-504ab0db-b3cd-4992-a3ab-babb82100402, lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704, lk-fc92807d-2576-445a-a9fe-c919678c198a, lk-33499f3f-cf77-478a-965e-f6251b246055)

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
Dossiernummer : 1978070301
Naar boven
Naar boven
```

### employment-contracts-act-1978 p-7624e41109c28d34f01f6afb (cited by lk-504ab0db-b3cd-4992-a3ab-babb82100402, lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704, lk-fc92807d-2576-445a-a9fe-c919678c198a, lk-33499f3f-cf77-478a-965e-f6251b246055)

```text
Titel
1978070303
3 JULI 1978. - Wet betreffende de arbeidsovereenkomsten. (NOTA : art. 3bis-3ter gewijzigd met ingang op een onbepaalde datum bij W 2018-01-15/02, art. 11 en 18; Inwerkingtreding : onbepaald )(NOTA : Raadpleging van vroegere versies vanaf 28-04-1981 en tekstbijwerking tot 15-06-2026)
Publicatie: 22 augustus 1978
Nummer: 1978070303
bladzijde: 9277
Dossiernummer: 1978-07-03/01
Inwerkingtreding : 1 september 1978
119 gearchiveerde versies
1786 uitvoeringbesluiten
```

### employment-contracts-act-1978 p-f347f80fa509adfc5c59ed7e (context by lk-504ab0db-b3cd-4992-a3ab-babb82100402, lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704, lk-fc92807d-2576-445a-a9fe-c919678c198a, lk-33499f3f-cf77-478a-965e-f6251b246055)

```text
Inhoudstafel
TITEL I. _ DE ARBEIDSOVEREENKOMST IN HET ALGEMEEN.
HOOFDSTUK I. _ Algemene bepalingen.
```

### employment-contracts-act-1978 p-93573d772f2e6fac88e0339b (context by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704, lk-fc92807d-2576-445a-a9fe-c919678c198a)

```text
Art. 48.
<Opgeheven bij W 2013-12-26/08, art. 28, 080; Inwerkingtreding : 01-01-2014>
HOOFDSTUK II. _ Loonregeling bij schorsing van de uitvoering van de overeenkomst.
```

### employment-contracts-act-1978 p-8be670a9a4bfd16086a6af7f (cited by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704, lk-fc92807d-2576-445a-a9fe-c919678c198a)

```text
Art. 49.[2 � 1.]2 In geval van technische stoornis in de onderneming wordt de uitvoering van de overeenkomst geschorst. Tijdens een periode van zeven dagen te rekenen vanaf de datum van deze technische stoornis, behoudt de werkman zijn recht op het normale loon.
De arbeidsdag die onderbroken werd wegens deze technische stoornis en die aan de werkman betaald wordt ingevolge het bepaalde in artikel 27, moet beschouwd worden als de eerste dag van de periode van zeven dagen.
De werkman verliest zijn recht op het bij het eerste lid vastgestelde loon, wanneer hij weigert elk vervangingswerk te aanvaarden dat overeenstemt met zijn lichamelijke en verstandelijke geschiktheden en verenigbaar is met zijn beroepskwalificatie. Nochtans is die weigering op zichzelf geen dringende reden die de be�indiging van de overeenkomst rechtvaardigt.
(([1 Uiterlijk de eerste werkdag na de dag van de technische stoornis deelt de werkgever op elektronische wijze, overeenkomstig de nadere regelen die door de Koning worden bepaald, het volgende mee aan de Rijksdienst voor Arbeidsvoorziening :
1� de datum en de aard van de technische stoornis;
2� de datum van het begin van de schorsing van de uitvoering van de arbeidsovereenkomst.
Binnen zes dagen na de dag van de technische stoornis deelt de werkgever op elektronische wijze, overeenkomstig de nadere regelen die door de Koning worden bepaald, aan de Rijksdienst voor Arbeidsvoorziening een lijst mee met de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werklieden van wie de arbeidsovereenkomst in haar uitvoering is geschorst.]1
De directeur van het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is betekent, binnen de door de Koning vastgestelde voorwaarden en nadere regelen, zijn weigering tot erkenning van de ingeroepen omstandigheden die een technische stoornis vormen in de zin van deze wet.) <W 2001-12-30/30, art. 69, 050; Inwerkingtreding : 18-11-2002>
In dat geval blijft het loon van de werknemer ten laste van de werkgever voor de volledige duur van de schorsing van de uitvoering van de arbeidsovereenkomst.) <W 1992-06-26/30, art. 97, 028; Inwerkingtreding : 10-07-1992>
(De werkgever die zich niet gedraagt naar de bepalingen van het vierde en het vijfde lid betreffende de formaliteiten van mededeling of die er zich te laat naar gedraagt, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zes dagen die aanvangt de eerste dag van het werkloos stellen.) <W 1992-06-26/30, art. 97, 028; Inwerkingtreding : 10-07-1992>
Uiterlijk de vierde dag die de datum van de technische stoornis volgt, deelt de werkgever aan de ondernemingsraad of, bij onstentenis van een ondernemingsraad aan de vakbondsafvaardiging de aard van de technische stoornis mee die deze periode van werkloosheid rechtvaardigt.) <KB254 1983-12-31/49, art. 1, 007>
[1 De Koning bepaalt de voorwaarden waaronder de elektronische mededeling, bedoeld in het vierde en het vijfde lid, vervangen kan worden door een mededeling bij een ter post aangetekende brief die verzonden wordt aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]1
[2 � 2. De werkgever is eveneens verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regels betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief of door een faxbericht verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.
[3 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 51ter beschikt.]3
De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing van artikel 50, derde lid, of artikel 51, � 3quater, eerste lid.
Als de werkgever zich niet naar de bepalingen van het eerste lid gedraagt of er zich te laat naar gedraagt, zijn de bepalingen van � 1, zevende lid, van toepassing.]2
----------
(1)<W 2011-07-04/03, art. 5, 073; Inwerkingtreding : 01-10-2011>
(2)<W 2012-06-22/02, art. 10, 076; Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1�)>
(3)<W 2012-12-27/06, art. 45, 077; Inwerkingtreding : onbepaald >
```

### employment-contracts-act-1978 p-14098c14dd502a9c0e98ccc2 (context by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704, lk-fc92807d-2576-445a-a9fe-c919678c198a)

```text
Art. 50.Het slechte weder schorst de uitvoering van de overeenkomst, voor zover het werk onmogelijk wordt en op voorwaarde dat de werkman werd verwittigd dat hij zich niet moet aanbieden.
(Voor de toepassing van dit artikel kan de Koning, na advies van het Beheerscomit� van het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, opgericht bij artikel [4 27 van de wet van 26 juni 2002 betreffende de sluiting van ondernemingen]4, en van de Nationale Arbeidsraad, bepalen wat moet worden verstaan onder het slechte weer dat het werk onmogelijk maakt.) <W 1992-06-26/30, art. 98, 028; Inwerkingtreding : 10-07-1992>
([1 De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mede te delen aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regelen betreffende het bewijs van het slechte weder en betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief of door een faxbericht verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]1
[3 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 51ter beschikt.]3
De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing [2 van artikel 49, � 2, eerste lid, of]2 van artikel 51, � 3quater, eerste lid.) <W 1999-03-26/30, art. 124, 042; Inwerkingtreding : 01-01-1999>
Maakt het weder het werk opnieuw mogelijk, dan moet de werkman verwittigd worden dat het werk wordt hervat.
[5 ...]5
(De werkgever die zich niet gedraagt naar de bepalingen van het derde lid is verplicht aan de werkman zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst ingevolge het eerste lid werkelijk geschorst is. Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling. Voor de toepassing van dit lid bepaalt de Koning wat dient te worden verstaan onder normaal loon.) <W 1999-03-26/30, art. 124, 042; Inwerkingtreding : 01-01-1999>
----------
(1)<W 2011-07-04/03, art. 6, 073; Inwerkingtreding : 01-10-2011>
(2)<W 2012-06-22/02, art. 11, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1�)>
(3)<W 2012-12-27/06, art. 46, 077; Inwerkingtreding : onbepaald >
(4)<W 2013-12-26/08, art. 17, 080; Inwerkingtreding : 01-01-2014>
(5)<W 2013-12-26/08, art. 29, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-1b253d1764db47c90e70bbce (context by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03)

```text
(De werkgever die zich niet gedraagt naar de bepalingen van � 3quater is verplicht aan de werkman zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is. Leeft de werkgever de in � 3quater bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling. Voor de toepassing van dit lid bepaalt de Koning wat dient te worden verstaan onder normaal loon.
De werkgever die zich niet gedraagt naar de in het eerste en het derde lid bedoelde bepalingen, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst; hij is tevens gehouden aan de werkman, in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is, een normaal loon te betalen waarvan de Koning het bedrag bepaalt. Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling.) <W 1999-03-26/30, art. 125, 042; Inwerkingtreding : 01-01-1999>
[1 � 8. De werkman heeft recht op een supplement bovenop de werkloosheidsuitkeringen wegens schorsing van de uitvoering van zijn overeenkomst, voor elke dag waarop hij niet heeft gewerkt in toepassing van dit artikel.
Het minimumbedrag van het supplement wordt bepaald op 2 euro per dag waarop hij niet heeft gewerkt in toepassing van dit artikel.
De werkgever is ertoe gehouden dit supplement te betalen, tenzij de betaling daarvan door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst ten laste wordt gelegd van het Fonds voor Bestaanszekerheid.
De Koning kan, bij een in Ministerraad overlegd besluit, het minimumbedrag van het supplement bedoeld in het tweede lid verhogen.
Dit supplement is eveneens verschuldigd in geval van toepassing van artikel 49 en artikel 50.]1
[4De werkgever moet aan de werkman minstens het dubbele betalen van het minimumbedrag van het supplement bedoeld in het tweede en het vijfde lid voor elke werkloosheidsdag in toepassing van de artikelen 49, 50 of dit artikel tijdens de welke de werkman geen recht heeft gehad uit hoofde van de werkgever op de in artikel 51ter, tweede lid, bedoelde opleiding]4
----------
(1)<W 2011-04-12/05, art. 9, 071; Inwerkingtreding : 01-01-2012>
(2)<W 2011-07-04/03, art. 7, 073; Inwerkingtreding : 01-10-2011>
(3)<W 2012-06-22/02, art. 12, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1�)>
(4)<W 2012-12-27/06, art. 47, 077; Inwerkingtreding : onbepaald >
(5)<W 2013-12-26/08, art. 30, 080; Inwerkingtreding : 01-01-2014>
(6)<W 2018-01-15/02, art. 9, 086; Inwerkingtreding : 15-02-2018>
```

### employment-contracts-act-1978 p-1480a7883b2375ca735b67a7 (cited by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03)

```text
Art. 51bis. <KB225 1983-12-07/32, art. 16, 005> De uitvoering van de arbeidsovereenkomst kan bij toepassing van de artikelen 49, 50 en 51 maar worden geschorst, wanneer de werknemer al zijn volledige dagen inhaalrust waarop hij recht heeft ingevolge de artikelen 16 en 26bis van de Arbeidswet van 16 maart 1971 (, de artikelen 7, � 3 en 8, � 3 van de wet van 14 december 2000 tot vaststelling van sommige aspecten van de organisatie van de arbeidstijd in de openbare sector) en artikel 11 van de wet van 4 januari 1974 betreffende de feestdagen reeds heeft toegekend gekregen. <W 2003-04-22/40, art. 3, 056; Inwerkingtreding : 13-05-2003>
(De in het eerste lid bedoelde schorsing moet eveneens worden verdaagd zolang, in geval van toepassing van artikel 20bis van de arbeidswet van 16 maart 1971, de prestaties van de werknemer de gemiddelde wekelijkse arbeidsduur over de periode die de schorsing van de uitvoering van de arbeidsovereenkomst voorafgaat, overschrijden.
De werkgever mag volledige rustdagen toekennen om deze gemiddelde wekelijkse arbeidsduur na te leven.) <W 1985-01-22/30, art. 61, 009>
```

### employment-contracts-act-1978 p-9de24ea6979143c8b227761a (context by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03)

```text
Art. 51ter. [1 De Koning bepaalt de vorm en de inhoud van het opleidingsplan bedoeld in de artikelen 49, � 2, tweede lid, 50, vierde lid, en 51, � 3quater, tweede lid, evenals de nadere regelen van de bewaring of de verzending ervan aan de Rijksdienst voor Arbeidsvoorziening.
De Koning bepaalt het type van opleidingen die moeten verleend worden in uitvoering van het opleidingsplan.]1
----------
(1)<Ingevoegd bij W 2012-12-27/06, art. 48, 077; Inwerkingtreding : onbepaald >
```

### employment-contracts-act-1978 p-107ace6e3c66c1f716109fd1 (context by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704, lk-fc92807d-2576-445a-a9fe-c919678c198a)

```text
Art. 46bis. <W 1985-07-17/41, art. 8, 010> De bepalingen van dit hoofdstuk zijn ook toepasselijk op de andere minderjarige werknemers dan die welke in deze wet beoogd zijn.
TITEL II. _ DE ARBEIDSOVEREENKOMST VOOR WERKLIEDEN.
HOOFDSTUK I. _ Algemene bepalingen.
```

### employment-contracts-act-1978 p-c07aba28dc0d33e9d4439f3f (cited by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704, lk-fc92807d-2576-445a-a9fe-c919678c198a)

```text
Art. 47. De bepalingen van deze titel gelden voor de arbeidsovereenkomst voor werklieden.
```

### employment-contracts-act-1978 p-13de1ec00a8c82ac093a302b (cited by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704, lk-fc92807d-2576-445a-a9fe-c919678c198a)

```text
Artikel 1.Deze wet regelt de arbeidsovereenkomsten voor werklieden, bedienden, handelsvertegenwoordigers en dienstboden.
Zij is ook van toepassing op de bij het eerste lid bedoelde werknemers, tewerkgesteld door het Rijk, de provincies, de agglomeraties, de federaties van gemeenten, de gemeenten, de openbare instellingen welke eronder ressorteren, de instellingen van openbaar nut en de door het Rijk gesubsidieerde inrichtingen van het vrij onderwijs, en wier toestand niet statutair geregeld is.
[2 Zij is niet van toepassing op de personen die onder de toepassing vallen van de wet van 24 december 2020 betreffende het verenigingswerk, voor zover is voldaan aan de voorwaarden van artikel 42 van voormelde wet.]2
----------
(1)<W 2018-07-18/03, art. 28, 088; Inwerkingtreding : 20-02-2018>
(2)<W 2020-12-24/08, art. 44, 099; Inwerkingtreding : 01-01-2021>
```

### employment-contracts-act-1978 p-1d0dee33366a42aeb74f36e9 (cited by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704, lk-fc92807d-2576-445a-a9fe-c919678c198a)

```text
Art. 2. De arbeidsovereenkomst voor werklieden is de overeenkomst waarbij een werknemer, de werkman, zich verbindt, tegen loon, onder gezag (...) van een werkgever in hoofdzaak handarbeid te verrichten. <W 1985-07-17/41, art. 1, 010>
```

### employment-contracts-act-1978 p-072283fca7ba285c0ad65af6 (context by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704, lk-fc92807d-2576-445a-a9fe-c919678c198a)

```text
Art. 2bis.<Ingevoegd bij W 2001-05-22/33, art. 34; Inwerkingtreding : 29-12-2001, met dien verstande dat de eerste verdeelbare winst deze is van het boekjaar met afsluitdatum ten vroegste op 31 december 2001> Voor de toepassing van deze wet, moeten niet als loon worden beschouwd : de uitkeringen in speci�n of in aandelen, of deelbewijzen die aan de werknemers, overeenkomstig de toepassing van de wet van 22 mei 2001 [1 betreffende de werknemersparticipatie in het kapitaal van de vennootschappen en tot instelling van een winstpremie voor de werknemers]1, worden toegekend.
----------
(1)<W 2018-12-14/02, art. 11, 093; Inwerkingtreding : 01-01-2018>
```

### employment-contracts-act-1978 p-48eab8d35c32d2956da2dc21 (context by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704, lk-fc92807d-2576-445a-a9fe-c919678c198a)

```text
Tekst
TITEL I. _ DE ARBEIDSOVEREENKOMST IN HET ALGEMEEN.
HOOFDSTUK I. _ Algemene bepalingen.
```

### rva-communications-royal-decree-2011 p-2f9920b1d692f59a3ec504fc (context by lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

```text
Tekst
```

### rva-communications-royal-decree-2011 p-f76744394b2b52d6650bacea (cited by lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

```text
Artikel 1.[1 [2 De mededeling aan de Rijksdienst voor Arbeidsvoorziening bedoeld bij artikel 49, § 2, eerste lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, moet verricht worden de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst in geval van technische stoornis, na de periode van zeven dagen bedoeld bij artikel 49, § 1, eerste lid, van deze wet, in elke kalendermaand of de werkdag die daarop volgt of, indien de werkgever met zekerheid weet dat de uitvoering van de arbeidsovereenkomst werkelijk geschorst zal worden, op de werkdag die voorafgaat aan de voormelde eerste dag.]2
Voor wat betreft de eerste maand waarin de werknemer werkloos wordt gesteld in geval van technische stoornis, kan de mededeling bedoeld bij het eerste lid eveneens gelden als mededeling in de zin van artikel 49, § 1, vijfde lid, van de voornoemde wet van 3 juli 1978.
De mededeling bedoeld bij het eerste lid vermeldt de volgende gegevens :
1° de naam, het adres en het ondernemingsnummer van de werkgever of de onderneming;
2° de naam, de voornaam, het identificatienummer van de sociale zekerheid van de werkloos gestelde werknemer;
3° de eerste dag waarop de arbeidsovereenkomst in de beschouwde maand geschorst wordt in geval van technische stoornis, in voorkomend geval na de periode van zeven dagen bedoeld bij artikel 49, § 1, eerste lid, van de voornoemde wet van 3 juli 1978;
4° het volledig adres van de plaats waar de werkloos gestelde werknemer die dag normaal zou gewerkt hebben;
5° de aard van de technische stoornis.]1
----------
(1)<KB 2012-09-20/23, art. 1, 002; Inwerkingtreding : 01-10-2012>
(2)<KB 2014-02-03/20, art. 1, 003; Inwerkingtreding : 23-03-2014>
```

### rva-communications-royal-decree-2011 p-4dca780e033145e94c78620e (context by lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

```text
Art. 1bis.[1 [2 De mededeling aan de Rijksdienst voor Arbeidsvoorziening bedoeld in artikel 50, derde lid van de voornoemde wet van 3 juli 1978, moet verricht worden de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst wegens het slechte weder in elke kalendermaand of de werkdag die daarop volgt of, indien de werkgever met zekerheid weet dat de uitvoering van de arbeidsovereenkomst werkelijk geschorst zal worden, op de werkdag die voorafgaat aan de voormelde eerste dag.]2
De mededeling vermeldt de volgende gegevens :
1° de naam, het adres en het ondernemingsnummer van de werkgever of de onderneming;
2° de naam, de voornaam, het identificatienummer van de sociale zekerheid van de werkloos gestelde werknemer;
3° de eerste dag waarop de arbeidsovereenkomst in de beschouwde maand geschorst wordt wegens het slechte weder;
4° het volledig adres van de plaats waar de werkloos gestelde werkman die dag normaal zou gewerkt hebben;
5° de aard van het slechte weder op dat ogenblik;
6° de aard van het op dat ogenblik in uitvoering zijnde werk;
7° de reden waarom de uitvoering van het werk onmogelijk is, gezien de aard van het slechte weder en van het werk dat moet uitgevoerd worden.]1
----------
(1)<Ingevoegd bij KB 2012-09-20/23, art. 2, 002; Inwerkingtreding : 01-10-2012>
(2)<KB 2014-02-03/20, art. 2, 003; Inwerkingtreding : 23-03-2014>
```

### employment-contracts-act-1978 p-fb0232a8c155288ce2e38827 (context by lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Art. 64.
<Opgeheven bij W 2013-12-26/08, art. 39, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-3658082d7645ea8e83eb21e2 (cited by lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Art. 65.� 1. Onder concurrentiebeding wordt verstaan het beding waarbij de werkman de verbintenis aangaat bij zijn vertrek uit de onderneming geen soortgelijke activiteiten uit te oefenen, hetzij door zelf een onderneming uit te baten, hetzij door in dienst te treden bij een concurrerende werkgever, waardoor hij de mogelijkheid heeft de onderneming, die hij heeft verlaten, nadeel te berokkenen door de kennis, die eigen is aan die onderneming en die hij op industrieel of op handelsgebied in die onderneming heeft verworven, voor zichzelf of ten voordele van een concurrerende onderneming aan te wenden.
� 2. Het concurrentiebeding wordt als niet-bestaande beschouwd in de arbeidsovereenkomsten waarin het jaarloon ((16 100) EUR) niet overschrijdt. <KB 1984-12-14/33, art. 1, 008> <KB 2000-07-20/66, art. 1, 046; Inwerkingtreding : 01-01-2002>
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 25.277 EUR <VARIA 2001-10-30/30, art. M, 048; Inwerkingtreding : 01-01-2002>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 25.921 EUR <VARIA 2002-11-07/30, art. M, 055; Inwerkingtreding : 01-01-2003>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 26.418 EUR <VARIA 2003-11-28/30, art. M, 057; Inwerkingtreding : 01-01-2004>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 26.912 EUR <VARIA 2004-12-10/30, art. M, 059; Inwerkingtreding : 01-01-2005>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 27.597 EUR <VARIA 2005-12-02/30, art. M, 061; Inwerkingtreding : 01-01-2006>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 28.093 EUR <VARIA 2006-12-07/31, art. M, 063; Inwerkingtreding : 01-01-2007>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 28.580 EUR <VARIA 2007-11-30/31, art. M, Inwerkingtreding : 01-01-2008>>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 29.729 EUR <VARIA 2008-11-12/30, art. M, Inwerkingtreding : 01-01-2009>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 30.327 EUR <VARIA 2009-10-27/01, art. M; Inwerkingtreding : 01-01-2010>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 30.535 EUR )<VARIA 2010-11-12/14, art. M; Inwerkingtreding : 01-01-2011>
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 31.467 EUR <VARIA 2011-11-22/01, art. M, 075; Inwerkingtreding : 01-01-2012>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 32.254 EUR <VARIA 2012-10-23/04, art. M; Inwerkingtreding : 01-01-2013>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 32.886 EUR <VARIA 2013-10-25/01, art. M; Inwerkingtreding : 01-01-2014>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.203 EUR <VARIA 2014-12-09/01, art. M; Inwerkingtreding : 01-01-2015>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.221 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)
Wanneer het jaarloon tussen ((16 100 EUR)) en ((32 200) EUR) ligt, mag het beding enkel worden toegepast op categorie�n van functies of op functies die bij een in paritair comit� of paritair subcomit� gesloten collectieve arbeidsovereenkomst zijn bepaald. Bij ontstentenis van een bij vorengenoemde paritaire organen gesloten overeenkomst, hetzij omdat die organen niet werken, hetzij omdat zij niet tot een akkoord konden komen en na mislukking van de verzoeningsprocedure, mogen de categorie�n van functies of de functies worden aangeduid op ondernemingsniveau en op initiatief van de meest gerede partij bij akkoord tussen de werkgever en de representatieve werknemersorganisaties. <KB 1984-12-14/33, art. 1, 008> <KB 2000-07-20/66, art. 1, 046; Inwerkingtreding : 01-01-2002>
(NOTA : de bedragen van 16 100 EUR en 32 200 EUR worden bij indexering respectievelijk gebracht op 25.277 EUR) en op 50.554 EUR <VARIA 2001-10-30/30, art. M, 048; Inwerkingtreding : 01-01-2002>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 25.921 EUR en op 51.842 EUR <VARIA 2002-11-07/30, art. M, 055; Inwerkingtreding : 01-01-2003>)
```

### employment-contracts-act-1978 p-fa025020104bb5b9697c95c4 (cited by lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 26.418 EUR en op 52.836 EUR <VARIA 2003-11-28/30, art. M, 057; Inwerkingtreding : 01-01-2004>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 26.912 EUR en 53.825 EUR <VARIA 2004-12-10/30, art. M, 059; Inwerkingtreding : 01-01-2005>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 27.597 EUR en 55.193 EUR <VARIA 2005-12-02/30, art. M, 061; Inwerkingtreding : 01-01-2006>)
(NOTA : de bedragen van 16.100 EUR en van 32.200 EUR worden bij indexering gebracht op 28.093 EUR en op 56.187 EUR <VARIA 2006-12-07/31, art. M, 063; Inwerkingtreding : 01-01-2007>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 28.580 EUR en 57.162 EUR <VARIA 2007-11-30/31, art. M, Inwerkingtreding : 01-01-2008>>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 29.729 EUR en 59.460 EUR <VARIA 2008-11-12/30, art. M, Inwerkingtreding : 01-01-2009>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 30.327 EUR en 60.654 EUR <VARIA 2009-10-27/01, art. M; Inwerkingtreding : 01-01-2010>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 30.535 EUR en 61.071 EUR)<VARIA 2010-11-12/14, art. M; Inwerkingtreding : 01-01-2011>
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 31.467 EUR en 62.934 EUR <VARIA 2011-11-22/01, art. M, 075; Inwerkingtreding : 01-01-2012>
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 32.254 EUR en 64.508 EUR <VARIA 2012-10-23/04, art. M; Inwerkingtreding : 01-01-2013>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 32.886 EUR en 65.771 EUR <VARIA 2013-10-25/01, art. M; Inwerkingtreding : 01-01-2014>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 33.203 EUR en 66.406 EUR <VARIA 2014-12-09/01, art. M; Inwerkingtreding : 01-01-2015>)
(NOTA : het bedrag van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 33.221 EUR en 66.441 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)
Bij blijvend meningsverschil tussen de werkgever en de representatieve werknemersorganisaties, kan de meest gerede partij het advies inwinnen van de commissie van goede diensten, opgericht bij de collectieve arbeidsovereenkomst van 12 februari 1970 betreffende het afwijkingsbeding van niet-mededinging.
Wanneer het jaarloon ((32 200) EUR) overschrijdt, kan het concurrentiebeding rechtsgeldig in de arbeidsovereenkomsten worden ingeschreven, behalve voor de categorie�n van functies of voor de functies die bij een in paritair comit� of paritair subcomit� gesloten collectieve arbeidsovereenkomst zijn uitgesloten. Bij ontstentenis van bij vorengenoemde paritaire organen gesloten overeenkomst en na mislukking van de verzoeningsprocedure, kunnen deze categorie�n van functies of deze functies worden vastgesteld op ondernemingsniveau volgens de in � 2, tweede en derde lid, van onderhavig artikel bepaalde procedure. <KB 1984-12-14/33, art. 1, 008> <KB 2000-07-20/66, art. 1, 046; Inwerkingtreding : 01-01-2002>
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 50.554 EUR <VARIA 2001-10-30/30, art. M, 048; Inwerkingtreding : 01-01-2002>)
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 51 842 EUR <VARIA 2002-11-07/30, art. M, 055; Inwerkingtreding : 01-01-2003>)
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 52.836 EUR <VARIA 2003-11-28/30, art. M, 057; Inwerkingtreding : 01-01-2004>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 53.825 EUR <VARIA 2004-12-10/30, art. M, 059; Inwerkingtreding : 01-01-2005>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 55.193 EUR <VARIA 2005-12-02/30, art. M, 061; Inwerkingtreding : 01-01-2006>)
```

### employment-contracts-act-1978 p-e7e3fe1de06796c2fbc7a4c4 (cited by lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 56.187 EUR <VARIA 2006-12-07/31, art. M, 063; Inwerkingtreding : 01-01-2007>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 57.162 EUR <VARIA 2007-11-30/31, art. M, Inwerkingtreding : 01-01-2008>
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 59.460 EUR <VARIA 2008-11-12/30, art. M, Inwerkingtreding : 01-01-2009>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 60.654 EUR <VARIA 2009-10-27/01, art. M; Inwerkingtreding : 01-01-2010>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 61.071 EUR )<VARIA 2010-11-12/14, art. M; Inwerkingtreding : 01-01-2011>
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 62.934 EUR <VARIA 2011-11-22/01, art. M, 075; Inwerkingtreding : 01-01-2012>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 64.508 EUR <VARIA 2012-10-23/04, art. M; Inwerkingtreding : 01-01-2013>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 65.771 EUR <VARIA 2013-10-25/01, art. M; Inwerkingtreding : 01-01-2014>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 66.406 EUR <VARIA 2014-12-09/01, art. M; Inwerkingtreding : 01-01-2015>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 66.441 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)
De geldigheid van elk concurrentiebeding is bovendien ondergeschikt aan de navolgende voorwaarden :
1� het moet betrekking hebben op soortgelijke activiteiten;
2� het moet geografisch worden beperkt tot de plaatsen waar de werkman de werkgever werkelijk concurrentie kan aandoen, gelet op de aard van de onderneming en haar actieradius. Het mag niet verder reiken dan 's lands grondgebied;
3� het mag niet langer lopen dan twaalf maanden vanaf de dag dat de dienstbetrekking een einde heeft genomen;
4� het moet voorzien in de betaling van een enige en forfaitaire compensatoire vergoeding door de werkgever, tenzij hij binnen een termijn van vijftien dagen te rekenen vanaf het ogenblik van de stopzetting van de overeenkomst afziet van de werkelijke toepassing van het concurrentiebeding.
Het minimumbedrag van die vergoeding is gelijk aan de helft van het brutoloon van de werkman dat overeenstemt met de toepassingsduur van het beding. De basis van dat bedrag wordt gevormd door het brutoloon dat de werkman heeft ontvangen gedurende de maand voorafgaand aan de dag waarop de dienstbetrekking een einde heeft genomen.
Voor de werklieden met een geheel of gedeeltelijk veranderlijk loon wordt dat bedrag voor het veranderlijke gedeelte berekend op het gemiddelde brutoloon van de twaalf maanden die de dag van de be�indiging van de overeenkomst voorafgaan.
Het beding moet, op straffe van nietigheid, worden vastgelegd in een geschrift dat de toepassingsmodaliteiten van de hierboven opgesomde voorwaarden bepaalt. De paritaire comit�s of de paritaire subcomit�s kunnen deze modaliteiten nader bepalen in het licht van de voorwaarden die eigen zijn aan hun bedrijfstak.
Het beding dat aan de bepalingen van onderhavig artikel voldoet, heeft geen uitwerking wanneer aan de overeenkomst een einde wordt gemaakt, ofwel [1 gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst]1, ofwel na deze periode door de werkgever zonder dringende reden of door de werkman om dringende reden.
Indien de werkman het concurrentiebeding overtreedt, is hij ertoe gehouden aan de werkgever het bedrag terug te storten dat deze laatste ter toepassing van het in � 2, vijfde lid, 4�, van onderhavig artikel neergelegde beginsel heeft uitgekeerd en hij zal hem daarenboven een gelijkwaardig bedrag moeten betalen. Op verzoek van de werkman kan de rechter evenwel het bedrag van de conventioneel vastgestelde vergoeding verminderen, inzonderheid rekening houdend met de veroorzaakte schade en met de werkelijke duur van de periode tijdens welke het beding werd nagekomen. De rechter kan eveneens, op verzoek van de werkgever een hogere schadeloosstelling toewijzen, onder de verplichting het bewijs te leveren van het bestaan en de omvang van de schade.
```

### employment-contracts-act-1978 p-6bf5409d86120884f90aaa59 (cited by lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
----------
(1)<W 2013-12-26/08, art. 18, 080; Inwerkingtreding : 01-01-2014>
Afdeling 2.
<Opgeheven bij W 2013-12-26/08, art. 40, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-f89a793ba392a82a1bbe6c59 (context by lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Art. 65/1.
<Opgeheven bij W 2013-12-26/08, art. 40, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-4cd7c04021223aecd74b5524 (context by lk-33499f3f-cf77-478a-965e-f6251b246055)

```text
Art. 68. (opgeheven) <W 1985-01-22/30, art. 63, 009>
```

### employment-contracts-act-1978 p-c9caaca4f9d198e00dbe85e2 (cited by lk-33499f3f-cf77-478a-965e-f6251b246055)

```text
Art. 69.In afwijking van artikel 13 is het scheidsrechterlijk beding geldig voor de bediende waarvan het jaarloon hoger is dan ((32 200) EUR) en die met het dagelijks beheer van de onderneming is belast of in een afdeling of bedrijfseenheid van de onderneming beheersverantwoordelijkheid heeft die kan worden vergeleken met die voor de gehele onderneming. <KB 1984-12-14/33, art. 3, 008> <KB 2000-07-20/66, art. 1, 046; Inwerkingtreding : 01-01-2002>
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 50 554 EUR <VARIA 2001-10-30/30, art. M, 048; Inwerkingtreding : 01-01-2002>)
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 51 842 EUR <VARIA 2002-11-07/30, art. M, 055; Inwerkingtreding : 01-01-2003>)
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 52 836 EUR <VARIA 2003-11-28/30, art. M, 057; Inwerkingtreding : 01-01-2004>)
(NOTA : het bedrag 32.200 EUR worden bij indexering gebracht op 53.825 EUR <VARIA 2004-12-10/30, art. M, 059; Inwerkingtreding : 01-01-2005>)
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 55 193 EUR <VARIA 2005-12-02/30, art. M, 061; Inwerkingtreding : 01-01-2006>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 56.187 EUR <VARIA 2006-12-07/31, art. M, 063; Inwerkingtreding : 01-01-2007>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 57.162 EUR <VARIA 2007-11-30/31, art. M, Inwerkingtreding : 01-01-2008>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 59.460 EUR <VARIA 2008-11-12/30, art. M, Inwerkingtreding : 01-01-2009>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 60.654 EUR <VARIA 2009-10-27/01, art. M; Inwerkingtreding : 01-01-2010>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 61.071 EUR )<VARIA 2010-11-12/14, art. M; Inwerkingtreding : 01-01-2011>
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 62.934 EUR <VARIA 2011-11-22/01, art. M, 075; Inwerkingtreding : 01-01-2012>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 64.508 EUR<VARIA 2012-10-23/04, art. M, 079; Inwerkingtreding : 01-01-2013>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 65.771 EUR <VARIA 2013-10-25/01, art. M; Inwerkingtreding : 01-01-2014>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 66.406 EUR <VARIA 2014-12-09/01, art. M; Inwerkingtreding : 01-01-2015>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 66.441 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)
HOOFDSTUK II. _ Loonregeling bij schorsing van de uitvoering van de overeenkomst.
```

### employment-contracts-act-1978 p-41a4f362b8056ac07e725614 (context by lk-33499f3f-cf77-478a-965e-f6251b246055)

```text
Art. 70.De bediende die is aangeworven voor onbepaalde tijd, voor een bepaalde tijd van ten minste drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van ten minste drie maanden vergt, behoudt het recht op zijn loon gedurende de eerste dertig dagen van arbeidsongeschiktheid wegens ziekte of ongeval.
[1 In geval de arbeidsongeschiktheid ten gevolge van ziekte andere dan een beroepsziekte, of ten gevolge van een ongeval, ander dan een arbeidsongeval of een ongeval van of naar het werk aansluit op de afwezigheid wegens het overlijden van de echtgenoot of echtgenote of samenwonende partner, van een kind van de werknemer of van zijn echtgeno(o)t(e) of samenwonende partner, worden deze dagen van afwezigheid die op grond van artikel 2, 5�, van het koninklijk besluit van 28 augustus 1963 betreffende het behoud van het normaal loon van werknemers voor afwezigheidsdagen ter gelegenheid van familiegebeurtenissen of voor de vervulling van staatsburgerlijke verplichtingen of van burgerlijke opdrachtenartikel worden toegekend, vanaf de vierde dag aangerekend op de periode van dertig dagen bedoeld in het eerste lid, op voorwaarde dat deze vierde dag aansluit op een derde dag afwezigheid toegestaan op grond van artikel 2, 5�, van het voormelde koninklijk besluit.]1 [3 Met betrekking tot de werknemers die niet onder het toepassingsgebied vallen van het voormelde koninklijk besluit, bepaalt de Koning de aanrekening op de periode van het gewaarborgd loon, alsook de nadere regelen van de betrokken aanrekening. De aanrekening mag niet minder voordelig zijn dan deze bedoeld in de eerste zin.]3
[2 In afwijking van de voorgaande leden heeft de bediende die wordt tewerkgesteld in toepassing van artikel 17, � 1, eerste lid, 1� en 3� tot 7�, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en met naleving van alle voorwaarden bepaald in artikel 17 van voormeld koninklijk besluit van 28 november 1969, geen recht op loon verschuldigd in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, of wegens een ongeval dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, tenzij dit loon wordt voorzien door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.]2
----------
(1)<W 2021-06-27/18, art. 7, 100; Inwerkingtreding : 25-07-2021>
(2)<W 2022-03-17/11, art. 6, 102; Inwerkingtreding : 01-01-2022>
(3)<W 2022-11-28/01, art. 2, 109; Inwerkingtreding : 01-03-2023>
```

### employment-contracts-act-1978 p-f1402f477e596ee006c5045d (context by lk-33499f3f-cf77-478a-965e-f6251b246055)

```text
Art. 12.Bij ontstentenis van een geschrift, is het getuigenbewijs toegelaten ongeacht de waarde van het geschil.
[1 Het document of de documenten bedoeld in artikel 4 van de wet van 7 oktober 2022 houdende gedeeltelijke omzetting van Richtlijn (EU) 2019/1152 van het Europees Parlement en van de Raad van 20 juni 2019 betreffende transparante en voorspelbare arbeidsvoorwaarden in de Europese Unie kunnen niet dienen als bewijs voor het bestaan van andere arbeidsvoorwaarden dan die welke zijn voorzien in de arbeidsovereenkomst gesloten tussen de werkgever en de werknemer.]1
----------
(1)<W 2022-10-07/09, art. 9, 105; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-e900bc22f5372b9d493768e1 (cited by lk-33499f3f-cf77-478a-965e-f6251b246055)

```text
Art. 13. De werknemers en hun werkgevers mogen zich niet vooraf verbinden geschillen die uit de overeenkomst kunnen ontstaan, aan scheidsrechters voor te leggen.
```

### employment-contracts-act-1978 p-08ecacc5661819c036aa87de (context by lk-33499f3f-cf77-478a-965e-f6251b246055)

```text
Art. 14.De nietigheid van de overeenkomst kan niet worden ingeroepen ten aanzien van de rechten van de werknemer die voortvloeien uit de toepassing van deze wet wanneer arbeid wordt verricht :
1� ingevolge een overeenkomst nietig wegens inbreuk op de bepalingen die de regelen van de arbeidsverhoudingen tot voorwerp hebben;
2� in de speelzalen;
[1 3� door een werknemer die zich prostitueert.]1
----------
(1)<W 2022-02-21/06, art. 7, 101; Inwerkingtreding : 31-03-2022>
```

### joint-committee-pc124-royal-decree-1975 p-c5ed7ba1b23ee2969a6c8b21 (context by lk-3047e478-dc1b-4a4b-847f-7cc8b50f19b9, lk-78649ed2-bfa6-45ec-8e24-992c787ced06)

```text
Tekst
```

### joint-committee-pc124-royal-decree-1975 p-129ba479b0bc458ff2ed14b8 (cited by lk-3047e478-dc1b-4a4b-847f-7cc8b50f19b9, lk-78649ed2-bfa6-45ec-8e24-992c787ced06)

```text
Artikel 1.Er wordt een paritair comité opgericht, genaamd "Paritair Comité voor het bouwbedrijf", dat bevoegd is voor de werknemers die hoofdzakelijk handarbeid verrichten en hun werkgevers, te weten :
a) de ondernemingen waarvan de gewone activiteiten bestaan in de opbouw, de verbouwing, de afbouw, het onderhoud, de herstelling of het slopen van bouwwerken :
- de ondernemingen en de particulieren, die geregeld gebouwen optrekken voor eigen rekening of voor de verkoop ervan;
- de ondernemingen waarvan de gewone activiteiten bestaan in het verhuren van materieel aan de voornoemde ondernemingen;
(- de ondernemingen voor zee- en stroomonderzoek , voor zover zij van geen ander paritair comité afhangen; (Het paritair comité is niet bevoegd voor de ondernemingen gelijkgesteld met ondernemingen die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair Comité voor het vervoer en de logistiek, behalve als deze activiteiten een onlosmakelijk onderdeel vormen van een handelsactiviteit;) <KB 2007-05-07/46, art. 1, 006; Inwerkingtreding : 10-06-2007>
- de ondernemingen in onroerende goederen). <KB 15-10-1982>
(- de ondernemingen waarvan de gewone activiteiten bestaan in de groothandel in nieuwe en/of gerecupereerde bouwmaterialen, met uitzondering van die ondernemingen waarvan de aldaar tewerkgestelde arbeiders omwille van de specifieke aard van de verhandelde bouwmaterialen onder een ander Paritair Comité ressorteren.
Onder groothandel in bouwmaterialen wordt verstaan : aankopen, verkopen, vervoeren, op voorraad houden, verpakken en alle andere activiteiten die met handeldrijven in bouwmaterialen verband houden.
Onder bouwmaterialen wordt verstaan : de grondstoffen, afgewerkte materialen, benodigdheden voor het optrekken, onderhouden of herstellen van bouwwerken;
- de ondernemingen waarvan de gewone activiteiten bestaan in het behandelen, opslaan, sorteren en verwerken van afvalstoffen, andere reststoffen en grond die bij deze bouwwerken vrijkomen; en dit ongeacht de gebruikte technieken en ongeacht de gebruikte producten, met uitzondering van de terugwinning en/of de verwerking van afval van kunststoffen of andere scheikundige producten alsook de exploitatie, de industriële behandeling en terugwinning van afvalstoffen, nevenproducten en bezinksels door fysico-chemische en/of chemische procédés;
- de studiebureaus voor grondonderzoek en stabiliteitsstudies;) <KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>
Onder de door deze ondernemingen uitgevoerde of daarmee gelijkgestelde werken vallen :
- zee- en rivierwerken, met inbegrip van het vlot trekken van boten en schepen, alsmede het opruimen van wrakken;
- baggerwerken;
- (grondwerk en/of graafwerk, met inbegrip van boren, diepboren, uitgraven van putten, draineren en verlagen van de grondwaterstand, reinigen van het grondwater dat ontstaat naar aanleiding van grond- en/of graafwerken); <KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>
- funderingswerken, met inbegrip van heipalen, paalplanken en grondverbeteringswerken door welk systeem ook;
- werk aan wegen, vliegveldbanen, fietspaden, voegwerk, straatwerk en wegbebakening;
- metsel- en betonwerk, het metselen van ketels, nijverheidsovens en ander dergelijk werk, alsook het leggen van riolen en het bouwen van fabrieksschoorstenen;
- de fabricage en tevens het plaatsen van prefabelementen, zo deze activiteiten hoofdzakelijk door de onderneming worden uitgevoerd;
- het plaatsen van prefabelementen;
```

### joint-committee-pc124-royal-decree-1975 p-16d4ad7389f19fed11c98005 (cited by lk-3047e478-dc1b-4a4b-847f-7cc8b50f19b9, lk-67e95639-28d3-4660-bd83-c3159f4635fd, lk-78649ed2-bfa6-45ec-8e24-992c787ced06, lk-54a13d0e-2324-4465-b1a9-44ce01c4e8c4, lk-d867e537-11e1-4dff-b4f9-effeb267a46c)

```text
- het restaureren, reinigen en wassen van gevels en monumenten;
- (slopings- en slechtingswerken met inbegrip van de afbraak en/of de verwijdering van asbest of van asbesthoudende materialen); <KB 1995-03-16/32, art. 1, 004; Inwerkingtreding : 29-03-1995>
- asfalteren en bitumeren;
- tegel- en mozaiekwerk en elke andere muur- en grondbekleding, met uitzondering van hout;
- stukadoors- en pleisterwerk;
- voegwerk;
- stuc- en staffwerk;
- (thermische en/of akoestische isoleringen, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken); <KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>
- dakbedekkingen;
- timmerwerk, met uitzondering van het monteren van metalen gebinten;
- glas-, spiegel- en glas-in-loodwerk en het verwerken van alle doorschijnende of doorzichtige materialen (benevens het inzetten van vensterglas, veiligheidsglas, spiegels, glas in lood en alle andere doorschijnende of doorzichtige materialen, het bouwen van wanden en daken van glasbeton, het voorbereidend en bijkomend werk dat voor de uitvoering ervan nodig is);
- schilderen, stofferen en behangen;
- marmerwerk;
- aanleggen van installaties voor verwarming, luchtverversing en klimaatregeling;
- aanleggen van sanitaire installaties, met inbegrip van waterzuiveringsinstallaties;
- aanleggen en onderhoud van spoorwegen;
- oprichten van steigers;
- het geschikt maken voor de aanleg van speelpleinen, sportterreinen, parken, tuinen, tenzij zulks de bijkomstige activiteit is van een onderneming die onder het Paritair Comité voor het tuinbouwbedrijf ressorteert;
- aanleggen van allerlei ondergrondse leidingen, zoals watervoorziening, elektrische kabels;
- (...) <KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>
```

### joint-committee-pc124-royal-decree-1975 p-5091a6aa3e0cc6d2116837ba (cited by lk-3047e478-dc1b-4a4b-847f-7cc8b50f19b9, lk-67e95639-28d3-4660-bd83-c3159f4635fd, lk-78649ed2-bfa6-45ec-8e24-992c787ced06, lk-54a13d0e-2324-4465-b1a9-44ce01c4e8c4, lk-d867e537-11e1-4dff-b4f9-effeb267a46c)

```text
- (de betonbereiding in daartoe speciaal uitgeruste centrales en/of de levering van beton aan de verbruikers); <KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>
- het maken en/of het plaatsen van sierschoorstenen;
- het plaatsen van afsluitingen;
- steenhouwersarbeid, met uitzondering van die arbeid welke onder het Paritair Comité voor het groefbedrijf ressorteert;
- het vervoer te water eventueel door een der hiervoren genoemde ondernemingen ter uitvoering van de gewone activiteit van deze onderneming;
(- aanmaak van asfalt uitsluitend voor wegenbouw in daartoe speciaal uitgeruste centrales;
- bekistings- en/of ontkistingswerkzaamheden;
- aanleggen van zwembaden;
- injecteren van gevels en/of wanden, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken;
- aanbrengen van voegen aan bruggen en/of wegen, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken;
- betonherstelling en/of betonhars, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken;
- verwerking van scheikundige producten in het bouwproces en/of in het onderhoud of restauratie van gebouwen, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken;
- bedekken en/of waterdichtmaken van bouwwerken en kunstwerken, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken;
- bodemsaneringswerken, waarvoor geen specifieke chemische procédés worden gebruikt, met inbegrip van ex situ en in situ reiniging, opslaan en/of behandelen van uitgegraven en getransporteerde grond;
- de verwerking van inerte en niet-gevaarlijke afvalstoffen in installaties die overwegend dienen voor afvalstoffen afkomstig van bouwwerken;) <KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>
b) de ondernemingen die zich bezighouden met de fabricage en tevens het plaatsen van alle houten voorwerpen en produkten, die door bestemming onroerend worden, of enkel en alleen met het plaatsen ervan.
(Tot de bevoegdheid van het paritair comité behoren eveneens, de ondernemingen, met name de natuurlijke personen of de rechtspersonen, of de particulieren, die normaal geen activiteiten in de bouwsector uitoefenen maar occasioneel toch bouwwerken in eigen beheer uitvoeren met daartoe speciaal in dienst genomen werklieden uit de bouwsector en met de bedoeling het gebouwde geheel of gedeeltelijk te verkopen. De bevoegdheid van het paritair comité is beperkt tot de duur van die bouwwerken en tot voormelde werklieden.) <KB 1987-10-01/31, art. 1, 002; Inwerkingtreding : 26-10-1987>
[1 Het paritair comité is niet bevoegd voor het varend personeel van de ondernemingen die baggerwerken op zee uitvoeren.]1
----------
(1)<KB 2014-08-04/09, art. 1, 007; Inwerkingtreding : 01-07-2014>
```

### joint-committee-pc124-royal-decree-1975 p-8db58eaaf91773b388b60d71 (context by lk-3047e478-dc1b-4a4b-847f-7cc8b50f19b9, lk-67e95639-28d3-4660-bd83-c3159f4635fd, lk-78649ed2-bfa6-45ec-8e24-992c787ced06, lk-54a13d0e-2324-4465-b1a9-44ce01c4e8c4, lk-d867e537-11e1-4dff-b4f9-effeb267a46c)

```text
Art. 2. Het Paritair Comité voor het bouwbedrijf bestaat uit (vierendertig) gewone en (vierendertig) plaatsvervangende leden. <KB 07-05-1975>
```

### joint-committee-royal-decree-1973-05-18 p-a74c224de0380077f9dbcac7 (context by lk-54a13d0e-2324-4465-b1a9-44ce01c4e8c4)

```text
Tekst
```

### joint-committee-royal-decree-1973-05-18 p-44b867ececa1090eb17ca268 (cited by lk-54a13d0e-2324-4465-b1a9-44ce01c4e8c4)

```text
Artikel 1.<KB 1987-03-11/30, art. 1, 003; Inwerkingtreding : 29-03-1987> Er wordt een paritair comité opgericht "Paritair Comité voor de stoffering en de houtbewerking" genaamd, [1 bevoegd voor de werknemers in het algemeen en de werkgevers uit volgende bedrijfstakken of ondernemingen]1 :
1° het vervaardigen en afwerken van meubelen en van hun versiering, ongeacht de aangewende techniek, metalen meubelen uitgezonderd;
onder "meubelen" wordt verstaan elk voorwerp dat of elke toerusting die deel uitmaakt van een woning of van om het even welk ander gebouw, ondermeer :
a) zetels,
b) kinder-, tuin-, school-, strand-, kampeer-, laboratorium-, kliniek-, kerk-, keuken-, kantoor-, radio- en T.V.-meubelen,
c) isothermische meubelen,
d) hakborden en meubelen voor slagerijen,
e) toonbanken,
f) piano's, orgels, harmoniums en andere houten muziekinstrumenten,
2° het ineenzetten en het afwerken van matrassen uit rubber of uit soortgelijke vervangingsstoffen wanneer deze activiteiten verricht worden in ondernemingen waar meubelen vervaardigd worden;
3° het vervaardigen van houten voorwerpen bestemd voor het bouwbedrijf voor zover de hoofdactiviteit van de onderneming bestaat uit het vervaardigen van die voorwerpen en met dien verstande dat de arbeidsvoorwaarden, geldig voor de ondernemingen die tot het ressort van het Paritair Comité voor het bouwbedrijf behoren, van toepassing zijn op de werklieden tewerkgesteld aan het plaatsen van voormelde houten voorwerpen;
(4° het vervaardigen van panelen en parkettegels, het vervaardigen van triplex, multiplex en strookhout en het vervaardigen van panelen uit veredeld hout;) <KB 1991-06-19/31, art. 1, 004; Inwerkingtreding : 1991-07-20>
5° het vervaardigen van lijkkisten;
(6° het verhuren en/of het plaatsen van alle materieel, met uitzondering van geluids-, beeld-, signalisatie- en belichtingsinstallaties, voor het inrichten van beurzen, tentoonstellingen, feestelijkheden;) <KB 1991-06-19/31, art. 1, 004; Inwerkingtreding : 1991-07-20>
(7° het vervaardigen, ongeacht de aangewende techniek, het verhuren en/of het plaatsen van stands, toneel-, feest- of televisiedecors, tribunes;) <KB 1991-06-19/31, art. 1, 004; Inwerkingtreding : 1991-07-20>
8° de kistenmakerijen, de klompenmakerijen, de kuiperijen, het vaatwerk en de wagenmakerijen;
9° de mandenmakerijen, met inbegrip van elke vervaardiging uit teenwilg, rotan, riet of uit enig andere vervangingsstof;
10° het vervaardigen van brandhout;
11° het vervaardigen van voorwerpen uit kurk of uit kurkagglomeraat;
12° het vervaardigen van, de handel in en het plaatsen van lijsten en van lijstwerk;
```

### joint-committee-royal-decree-1973-05-18 p-6053895cd1aba1a1757b0c7a (context by lk-54a13d0e-2324-4465-b1a9-44ce01c4e8c4)

```text
13° het vervaardigen van borstels en van penselen, met inbegrip van het bereiden van de vezels en van het haar;
14° het vervaardigen van sportartikelen, met inbegrip van duivensportartikelen, van turn- en visgereedschap, uit hout, rotan of uit enig andere vervangingsstof;
(15° de groot- en/of kleinhandel, met inbegrip van de in- en uitvoer, in niet-metalen meubelen, met of zonder verdere afwerking, levering, plaatsing, onderhoud, herstelling en voor zover de onderneming niet ressorteert onder het Paritair Comité voor de grote kleinhandelszaken of het Paritair Comité voor de warenhuizen.) <KB 1991-06-19/31, art. 1, 004; Inwerkingtreding : 1991-07-20>
16° het vervaardigen van speelgoed en van kinderwagens tenzij het geraamte hiervan uit metaal, plastiek of uit enig andere vervangingsstof is vervaardigd en de bewerking of de montage van voormelde voorwerpen een techniek of een vakkennis vereisen eigen aan de metaal-, machine- en electrische bouw;
17° de houtdraaierijen, ondermeer het vervaardigen van :
a) hakken en schoenleesten uit hout of uit vervangingsstoffen,
b) onderdelen uit hout of uit vervangingsstoffen voor de textielnijverheid,
c) houten pijpen,
d) ladders,
e) kapstokken,
f) houten modellen,
g) riemschijven,
h) andere kleine voorwerpen uit hout, houtmeel of uit enig andere vervangingsstof wanneer de bewerking hiervan een techniek of een vakkennis vereist eigen aan de houtbewerking,
18° het vervaardigen van stoppen, met uitzondering van deze in metaal of in plastiek;
19° het opslaan van meubelen, op voorwaarde dat die activiteit in ondergeschikte orde niet tot een vervoersactiviteit behoort (en deze activiteit een onlosmakelijk onderdeel vormt van een productie- of handelsactiviteit); <KB 2007-05-07/45, art. 1, 1°, 005; Inwerkingtreding : 10-06-2007>
20° het vervaardigen van houtvezels en houtwol;
21° het vervaardigen of het laten vervaardigen, ongeacht de aangewende techniek, of het verhandelen, en dit in alle stadia van de afwerking, van verpakkingen in hoofdzaak bestaande uit hout, houtvezelplaten, spaanderplaten of uit multiplex, ondermeer van kisten en kratten, fruit- en groentenkisten, laadborden, kabelhaspels, vaten, schotten en van enig ander voorwerp dat rechtstreeks of onrechtstreeks betrekking heeft op voormelde voorbeelden van verpakking;
voor de toepassing van het eerste lid wordt onder "ondernemingen die verpakkingen laten vervaardigen" verstaan, de ondernemingen waarvan de hoofdactiviteit bestaat in het vervaardigen van verpakkingen maar die daarvoor gedeeltelijk een beroep doen op onderaannemers;
het terugwinnen, het opslaan (op voorwaarde dat deze activiteit een onlosmakelijk onderdeel vormt van een productie- of handelsactiviteit), het herstellen [1 , het verhuren]1 of het verhandelen van de in het eerste lid bedoelde verpakkingen of het laten verrichten van voormelde activiteiten door derden; <KB 2007-05-07/45, art. 1, 2°, 005; Inwerkingtreding : 10-06-2007>
de ondernemingen, met uitsluiting van deze die tot het ressort van het Paritair Comité voor het havenbedrijf behoren, waarvan de werklieden in hoofdzaak tewerkgesteld zijn aan het vervaardigen, ongeacht de aangewende techniek en dit in alle stadia van de afwerking, van industriële verpakkingen, in hoofdzaak bestaande uit hout, houtvezelplaten, spaanderplaten of uit multiplex, met het oog op de opslag, het vervoer of de distributie van goederen.
```

### joint-committee-pc124-royal-decree-1975 p-87150b8ed5571b7e039a88b9 (context by lk-54a13d0e-2324-4465-b1a9-44ce01c4e8c4)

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
Dossiernummer : 1975030401
Naar boven
Naar boven
```

### joint-committee-pc124-royal-decree-1975 p-0a9019546cbeccacc75dc80f (cited by lk-54a13d0e-2324-4465-b1a9-44ce01c4e8c4)

```text
Titel
1975030401
4 MAART 1975. - Koninklijk besluit tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal leden ervan. (NOTA : Raadpleging van vroegere versies vanaf 16-10-1987 en tekstbijwerking tot 21-08-2014)
Publicatie: 19 april 1975
Nummer: 1975030401
bladzijde: 4844
Dossiernummer: 1975-03-04/01
Inwerkingtreding : 29 april 1975
6 gearchiveerde versies
4 uitvoeringbesluiten
```

### joint-committee-pc124-royal-decree-1975 p-2fe60992d7820e45523daae8 (context by lk-54a13d0e-2324-4465-b1a9-44ce01c4e8c4)

```text
Inhoudstafel
```

### joint-committees-royal-decree-1971-02-09 p-8e206164221ad5974cb5c594 (context by lk-a4fcd50b-2407-458d-b015-1f6d79b44654, lk-67137446-3b9f-4cc7-b013-f82e7ed287f9)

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
Dossiernummer : 1971020902
Naar boven
Naar boven
```

### joint-committees-royal-decree-1971-02-09 p-1efa65323f79994d3c7b4805 (cited by lk-a4fcd50b-2407-458d-b015-1f6d79b44654, lk-67137446-3b9f-4cc7-b013-f82e7ed287f9)

```text
Titel
1971020903
9 FEBRUARI 1971. - Koninklijk besluit tot oprichting van sommige paritaire comités en tot vaststelling van hun benaming en bevoegdheid. (NOTA : Raadpleging van vroegere versies vanaf 09-02-1983 en tekstbijwerking tot 29-06-2023)
Publicatie: 19 maart 1971
Nummer: 1971020903
bladzijde: 3461
Dossiernummer: 1971-02-09/02
Inwerkingtreding : 29 maart 1971
34 gearchiveerde versies
40 uitvoeringbesluiten
```

### joint-committees-royal-decree-1971-02-09 p-2fa0354bc9dbc31022e7df61 (context by lk-a4fcd50b-2407-458d-b015-1f6d79b44654, lk-67137446-3b9f-4cc7-b013-f82e7ed287f9)

```text
Inhoudstafel
```

### joint-committees-royal-decree-1971-02-09 p-29618799dc83ee81b364ccd3 (context by lk-a4fcd50b-2407-458d-b015-1f6d79b44654, lk-d867e537-11e1-4dff-b4f9-effeb267a46c)

```text
Tekst
```

### joint-committees-royal-decree-1971-02-09 p-10435762d4155c792932ce97 (cited by lk-a4fcd50b-2407-458d-b015-1f6d79b44654, lk-67137446-3b9f-4cc7-b013-f82e7ed287f9, lk-d867e537-11e1-4dff-b4f9-effeb267a46c)

```text
Artikel 1.Er worden paritaire comités opgericht van werkgevers en werknemers waarvan de benaming en de bevoegdheid hieronder worden vastgesteld :
§ 1. [10 Voor de werknemers die hoofdzakelijk handenarbeid verrichten en hun werkgevers of, voor zover dit uitdrukkelijk bepaald wordt, voor de werknemers in het algemeen en hun werkgevers:]10
[Paritair Comité voor het groefbedrijf, te weten de leisteengroeven, coticulegroeven en groeven van slijpsteen voor scheermessen; marmergroeven en -zagerijen; hardsteengroeven en groeven van uit te houwen kalksteen; porfiergroeven; zandsteen- en kwartsietgroeven; graverijen en groeven van niet uit te houwen kalksteen; bitterspaatsteengroeven en bitterspaatovens; porseleinaardegroeven; steengroeven, cementfabrieken en kalkovens van het administratief arrondissement Doornik met uitzondering van de cementfabrieken die deel uitmaken van ondernemingen uit het cementbedrijf waarvan de activiteiten en de tewerkstelling hoofdzakelijk buiten het administratief arrondissement Doornik plaatsgrijpen; exploitaties van grint en van zand; exploitaties van vuurstenen, uitgenomen de vuursteengroeven afhangende van en gelegen in de onmiddellijke nabijheid van een ceramiekbedrijf; het steenkapperswerk verricht hetzij op de werven die in de onmiddellijke aanhorigheid van de ontginningen gelegen zijn, hetzij op de werven die er aan grenzen, hetzij in de ondernemingen die slechts steen bewerken en in een bepaalde straal van de plaats of plaatsen van ontginning gelegen zijn; de ondernemingen waar steenkoolafval wordt teruggewonnen, die niet ressorteren onder een ander paritair comité] <KB 1992-01-08/32, art. 1, 012; Inwerkingtreding : 31-01-1992>
Paritair Comité voor de ijzernijverheid, te weten voor de ondernemingen die als hoofdactiviteit een of meerdere van volgende bedrijvigheden uitoefenen :
klaarmaken en agglomereren van ijzererts;
voortbrenging van gietijzer;
voortbrenging van ruw staal en ruw ijzer in staven of in half-fabrikaten door middel van voortdurend gieten;
warmwalsen;
koudwalsen van plaatijzer;
koudwalsen van bandijzer voor de fabricage van blik;
fabricage van ongelaste buizen;
laboratoria voor controle en navorsing op het gebied van de ijzernijverheid.
De bevoegdheid van het comité strekt zich eveneens uit tot al de bedrijvigheden uitgeoefend door ondernemingen, zowel optredend afzonderlijk als onderling gegroepeerd, en die het bijkomstig uitmaken van een van die welke in het eerste lid werden beoogd. Maken dergelijke nevenbedrijvigheden uit :
de voortbrenging van cokes, elektrische drijfkracht en zuurstof;
de behandeling van bijprodukten der cokesfabrieken, hoogovens, staalfabrieken en walserijen;
de onderhoudswerkplaatsen van de ijzernijverheidsinstallaties;
fabricage van vormen in gietijzer en van vormen in staal;
het smeden, persen en fabricage van schroefdraadartikelen;
het koudwalsen en het plooien van ander bandijzer dan dat wat voor de blikfabricage is bestemd;
de metallieke of chemische bekleding van plaatijzer en van bandijzer;
```

### joint-committees-royal-decree-1971-02-09 p-e8ae0cc866ad5ae87b0a1f9c (cited by lk-a4fcd50b-2407-458d-b015-1f6d79b44654, lk-67137446-3b9f-4cc7-b013-f82e7ed287f9, lk-b2072409-c6fe-4a83-93d1-021af40a2c79, lk-d867e537-11e1-4dff-b4f9-effeb267a46c)

```text
het draadtrekken van machinedraad en de aanverwante bedrijvigheden;
fabricage van gelaste buizen.
[Paritair Comité voor de non-ferro metalen, te weten voor de ondernemingen die als hoofdactiviteit hebben , de voortbrenging van non-ferro metalen of de eerste activiteiten van hun verwerking tot half-fabrikaten.] <KB 1984-07-09/31, art. 1, 005>
[Paritair Comité voor het ceramiekbedrijf, te weten de volgende bedrijfssectoren : vaatwerk in faience en in porselein of in andere ceramiekprodukten; fantasieartikelen in ceramiek; elektrotechnisch en industrieel porseleinwerk; ceramiekbekleding in faience en in zandsteen; vloertegels in fijn aardwerk en in half-zandsteen; sanitaire artikelen in ceramiek, vuurvaste bakstenen in kiezelachtige aluinaarde, in silicium en andere vuurvaste produkten, de isolerende vuurvaste produkten inbegrepen; smeltkroezen in grafiet- en potlooderts; vloerstenen voor fabrieken; pannen en bijprodukten; slijpstenen, schuurlinnen en schuurpapier; [...]; bouwkundige stukken voor de bekleding van binnen- en buitenmuren, muurbekleding; [...]; emaillering op een steunmiddel in ceramiek, daarin het steunmiddel in gebakken aarde begrepen; ontginning van grondstoffen voor het ceramiekbedrijf zoals potaarde, kwarts, strandkeitjes, veldspaat; veldsteengroeven afhangend van en gelegen in de onmiddellijke nabijheid van een ceramiekbedrijf; ondergrondse ontginningen van vormaarde van het Condrozgebied en openluchtexploitaties tussen Samber en Maas en van de oude gemeenten Baudour, Hautrage, Sirault en Villerot die thans van de stad Saint-Ghislain afhangen;] [de versiering van ceramiekprodukten;] [potten als gebruiks- en siervoorwerp.] [1 NOTA : het KB 2010-02-10/07 tot wijziging van onderhavig besluit wat betreft het Paritair Comité voor gewoon pottengoed in potaarde, art. 1, beschikt dat in onderhavig § 1, gewijzigd bij KB van 20 september 2009 (wijziging waarvan Justel geen kennis heeft), het lid 6 opgeheven wordt.]1 <KB 20-12-1978> <KB 1983-07-06/32, art. 1, 003> <KB 1993-08-27, art. 1, 014; Inwerkingtreding : 24-09-1993>
[Het Paritair Comité voor de schoonmaak, te weten de ondernemingen die voor rekening van derden hoofdzakelijk of met een duidelijk onderscheiden groep arbeiders schoonmaakactiviteiten verrichten.
Onder schoonmaakactiviteiten worden verstaan : alle activiteiten die tot finaliteit hebben schoon te maken, en waarbij geen herstellingsarbeid wordt verricht en/of stukken worden vervangen (met uitzondering van droge technische filters (filterdoeken) en/of roosters), noch herstellings-, toezichts- of regelarbeid, noch montage of demontage, met uitzondering van de activiteiten die in een voorbehandeling of nabehandeling noodzakelijk zijn om machines toestellen of installaties schoon te maken of na de schoonmaak opnieuw bedrijfsklaar te maken en voor zover dat de voor- en nabehandelingstijd ondergeschikt is aan de behandelingstijd die aan schoonmaak besteed wordt.
Worden, bij wijze van voorbeeld, als schoonmaakactiviteiten beschouwd, de volgende activiteiten :
1° de binnen- of buitenschoonmaak van roerende of onroerende goederen of installaties;
2° het wassen van rollend materieel;
3° het schoorsteenvegen;
4° het verwijderen van graffiti.
Onder de bevoegdheid van het Paritair Comité voor de schoonmaak vallen eveneens de ondernemingen die hoofdzakelijk een van de volgende activiteiten uitoefenen :
1° de ontsmetting van roerende of onroerende goederen;
2° de verdelging van ratten of ander ongedierte;
3° de uitbating van zwembaden, met uitzondering van bijkomstige hotel-, restaurant- en café-activiteiten, de uitbating van baden, douches of toiletten;
4° de activiteiten inzake het in orde of bedrijfsklaar houden of de optimalisatie van de werkomgeving in ondernemingen, scholen, ziekenhuizen, overheidsinstellingen en gelijksoortige inrichtingen, behalve wanneer voornoemde activiteiten worden uitgeoefend naar aanleiding van een verhuizing;
5° de activiteiten inzake het in orde of bedrijfsklaar houden van kamers of publieke ruimten in hotels, restaurants en gelijksoortige inrichtingen, behalve wanneer voornoemde activiteiten worden uitgeoefend naar aanleiding van een verhuizing;
6° het uitbaten van afvalverbrandingsinstallaties;
7° het uitbaten van voor particulieren toegankelijke containerparken, uitgezonderd het vervoer van de containers;
8° het uitbaten van stortplaatsen, uitgezonderd het vervoer van de containers.
```

### joint-committees-royal-decree-1971-02-09 p-22cbb9da7165a6ebeec5af82 (cited by lk-a4fcd50b-2407-458d-b015-1f6d79b44654, lk-67137446-3b9f-4cc7-b013-f82e7ed287f9, lk-b2072409-c6fe-4a83-93d1-021af40a2c79)

```text
Onder de bevoegdheid van het Paritair Comité voor de schoonmaak vallen eveneens de ondernemingen die hoofdzakelijk of met een duidelijk onderscheiden groep arbeiders, al dan niet gesorteerd afval in bulk of in recipiënt, zoals huishoudelijk afval, grof huisvuil, papier, karton, Plastieken / Metalen / Drankkartons verpakkingen, organisch en ander afval, huis aan huis ophalen, inclusief de inontvangstneming, het laden en het wegbrengen tot het lospunt.
Onder huis-aan-huis ophaling wordt verstaan, een activiteit van ophaling die uitgevoerd wordt met een bepaalde frequentie, volgens een kalender die is vastgesteld door de Staat, een parastataal, een provincie, een intercommunale, een stad of een gemeente en dus niet op verzoek van de particulieren of ondernemingen.
De ophaling van andere dan hierboven bedoelde containers behoort niet tot de bevoegdheid van het Paritair Comité voor de schoonmaak.
Het Paritair Comité voor de schoonmaak is niet bevoegd voor de activiteiten die vallen onder de bevoegdheid van het Paritair Comité voor het textielverzorging, van het Paritair Comité voor de metaal-, machine- en elektrische bouw, van het Paritair Comité voor het garagebedrijf, van het Paritair Comité voor de scheikundige nijverheid, van het Paritair Comité voor het bouwbedrijf, van het Paritair Comité voor het vervoer, van het Paritair Comité voor de ondernemingen waar teruggewonnen grondstoffen opnieuw ter waarde worden gebracht en van het Paritair Comité voor de socio-culturele sector.] <KB 2007-05-07/43, art. 1, 022; Inwerkingtreding : 10-06-2007>
Paritair Comité voor gewoon pottengoed in potaarde, voor gewoon pottengoed in potaarde.
[Lid 7 opgeheven] <KB 1999-06-04/58, art. 2, 018; Inwerkingtreding : 01-01-2000>
Paritair Comité voor de voortbrenging van papierpap, papier en karton, te weten volgende bedrijfssectoren : de papierpap-, papier- en kartonfabricage.
Paritair Comité voor het tabaksbedrijf, te weten het sigaren-, sigarillos- en sigarettenbedrijf, alsmede het rook-, kauw- en snuiftabakbedrijf.
[.....] <KB 1985-06-17/30, art. 3, 006>
De elektrische centrales en de gasfabrieken, welke aan een onderneming gehecht zijn, die een andere hoofdbedrijvigheid heeft dan het produceren van gas en elektriciteit, ressorteren onder het paritair comité waarvan de onderneming afhangt.
[elfde lid opgeheven] <KB 1995-09-19/32, art. 1, 017; Inwerkingtreding : 27-10-1995>
[Lid 12 opgeheven] <KB 1999-06-04/58, art. 2, 018; Inwerkingtreding : 01-01-2000>
[lid opgeheven.] <KB 1992-12-15/32, art. 2, 013; Inwerkingtreding : onbepaald >
[5 Paritair Comité voor de landbouw, [11 bevoegd voor de werknemers in het algemeen en hun werkgevers,]11 te weten :
1. de eigenlijke landbouwondernemingen;
2. de grasteelt en weideboomgaarden, de tabaksteelt en -drogerij, de hopteelt en -drogerij, de teelt van geneeskrachtige kruiden, de teelt van suikerbieten, de teelt van cichoreiwortels, de teelt van landbouwzaad en pootaardappelen, de teelt van teenwilg;
3. de fokkerij, de pluimveeteelt, de bijenteelt, de visteelt, de mosselteelt, de oesterteelt, de kunstmatige bevruchting, met inbegrip van de geheel of gedeeltelijk uitgeoefende activiteiten voor rekening van derden;
4. het onderhouden en verzorgen van paarden, het verhuren van paardenboxen, stallingen en het onderhoud ervan, het geven van instructies in verband met paardrijden, met uitzondering van de werknemers tewerkgesteld aan activiteiten ressorterende onder de bevoegdheid van het Paritair Comité voor het hotelbedrijf;
5. de door de bevoegde overheid erkende diensten voor bedrijfsverzorging in de landbouw;]5
[9 6. de vlasteelt, de hennepteelt, de eerste verwerking van vlas en/of hennep. Onder eerste verwerking wordt verstaan: het scheiden van de verschillende onderdelen van de plant.]9
```

### joint-committees-royal-decree-1971-02-09 p-5feda3ab75ad2fc7d05b295a (cited by lk-a4fcd50b-2407-458d-b015-1f6d79b44654, lk-67137446-3b9f-4cc7-b013-f82e7ed287f9, lk-b2072409-c6fe-4a83-93d1-021af40a2c79, lk-d867e537-11e1-4dff-b4f9-effeb267a46c)

```text
[12 Het Paritair Comité voor de landbouw is niet bevoegd voor de bedienden die ressorteren onder een specifiek bevoegd paritair comité of onder het Aanvullend Paritair Comité voor de non-profitsector.]12
[3 ...]3
Paritair Comité voor het bont en kleinvel, te weten het bereiden en verven der konijnenvellen en andere vellen; de haarsnijderijen, de fabricage van industrieel bontwerk, het ambachtelijk bontwerk; het bereiden en verven tegen maakloon van pelterijen.
[.....] <KB 1983-01-04/30, art. 2, 002>
§ 2. Voor de werknemers die hoofdzakelijk intellectuele arbeid verrichten en hun werkgevers :
Paritair Comité voor de bedienden uit de hardsteengroeven, te weten de ondernemingen voor exploitatie van hardsteengroeven.
[2 ...]2
[.....] <KB 1985-06-17/30, art. 3, 006>
[Lid opgeheven.] <KB 1992-12-15/32, art. 2, 013; Inwerkingtreding : onbepaald >
[Vijfde lid opgeheven] <KB 1995-04-06/36, art. 2, 016; Inwerkingtreding : 07-05-1995>
Paritair Comité voor de notarisbedienden, alsmede voor degenen die tewerkgesteld zijn in elk organisme met eigen notarieel karakter zoals :
Koninklijke Federatie van Belgische Notarissen en de diensten ervan;
Tuchtkamers;
Huizen van notarissen.
§ 3. Voor de werknemers in het algemeen en hun werkgevers :
Paritair Comité voor het filmbedrijf, [te weten de ondernemingen voor de productie of de verdeling van langspeelfilms, de bioscoopzalen en de ondernemingen voor de technische filmbedrijvigheid]. <KB 2001-05-31/40, art. 1, 020; Inwerkingtreding : onbepaald >
Paritair Comité voor het verzekeringswezen, te weten de verzekeringsmaatschappijen met vaste premie en de onderlinge verzekeringsmaatschappijen, zowel de in België gevestigde zetels van buitenlandse maatschappijen als de Belgische maatschappijen.
Paritair Comité voor de makelarij en verzekeringsagentschappen, voor de makelarij en de verzekeringsagentschappen.
[8 ...]8
[13 ...]13
```

### joint-committees-royal-decree-1971-02-09 p-a54b64c1db6b19002c7c7766 (cited by lk-a4fcd50b-2407-458d-b015-1f6d79b44654, lk-d867e537-11e1-4dff-b4f9-effeb267a46c)

```text
Paritair Comité voor de banken, [14 voor de banken, de spaarbanken en de beursvennootschappen]14.
Paritair Comité voor de apotheken en tarificatiediensten, voor de apotheken en tarificatiediensten.
Paritair Comité voor de handelsluchtvaart, voor de handelsluchtvaart.
[Maken deel uit van de handelsluchtvaart, de luchtvaartmaatschappijen en de ondernemingen waarvan de hoofdactiviteit gericht is op de handelsluchtvaart en voor zover een luchtvaartmaatschappij in deze ondernemingen een meerderheidsparticipatie heeft [, alsmede de ondernemingen die een van de volgende activiteiten uitoefenen :
1° herstelling, technische bijstand, technisch onderhoud of revisie van luchtvaartuigen indien de activiteit hoofdzakelijk wordt uitgevoerd voor rekening van luchtvaartmaatschappijen;
2° herstelling of revisie van componenten of motoren van luchtvaartuigen indien de activiteit hoofdzakelijk wordt uitgevoerd voor rekening van luchtvaartmaatschappijen;
3° opleiding voor onderhoud, herstelling, revisie, besturing of dienstverlening aan boord van luchtvaartuigen volgens de internationale luchtvaartvoorschriften en binnen de vooropgestelde kwaliteitsnormen].] <KB 1983-08-11/31, art. 1, 004> <KB 2008-02-10/33, art. 1, 024; Inwerkingtreding : 28-02-2008>
[4° Ondernemingen die luchthavens beheren, uitgezonderd de activiteit voor de grondafhandeling, ongeacht of de grondafhandeling al dan niet de hoofdactiviteit is van de onderneming.
Onder luchthavens wordt begrepen elk bepaald grond- of wateroppervlak [met gebouwen, installaties en materiaal] in hoofdzaak bestemd om, geheel of gedeeltelijk, door derden te worden gebruikt voor de aankomst, het vertrek en de bewegingen van vliegtuigen op het oppervlak.] <KB 2008-10-28/32, art. 1, 025; Inwerkingtreding : 01-06-2008>
[4 Paritair Comité voor de koopvaardij, te weten voor :
a) het varend personeel en het personeel dat werk aan boord van de schepen verricht gedurende de aanwezigheid in een Belgische haven (shoregangers), met uitzondering van de werknemers wier activiteit ressorteert onder het Paritair Comité voor de zeevisserij of onder het Paritair Comité voor de bedienden uit de internationale handel, het vervoer en de logistiek;
b) het varend personeel van de ondernemingen die baggerwerken op zee uitvoeren.]4
[Paritair comité voor de diamantnijverheid en -handel, te weten voor de ondernemingen die als hoofdzakelijke of als bijkomstige activiteit :
1° ofwel diamant bewerken onder welke vorm ook, ongeacht de toegepaste techniek, en voor hun werklieden, leerlingen en technische bedienden;
2° ofwel gekleurde edelstenen bewerken en voor hun werklieden, leerlingen en technische bedienden;
3° ofwel handel drijven in diamant, en voor hun werklieden en leerlingen.]
Voor de toepassing van vorenstaande bepalingen wordt verstaan onder :
_ "onderneming" : de natuurlijke of de rechtspersoon die één of meer werknemers tewerkstelt;
_ "technische bedienden" : de bedienden die tewerkgesteld worden aan het bewerken van diamant onder welke vorm ook en aan het bewerken van gekleurde edelstenen;
_ "bewerken van diamant onder welke vorm ook" : zowel het eigenlijk bewerken van diamant, zijnde het klieven, het zagen, het snijden, het slijpen, het verstellen van diamant, het schijvenschuren als de met de voornoemde bewerkingen in verband staande handelingen zoals het tekenen van diamant, het afkoken van diamant, het sorteren van diamant en dergelijke;
```

### joint-committees-royal-decree-1971-02-09 p-a995f59d0293ebe199f26c5b (cited by lk-a4fcd50b-2407-458d-b015-1f6d79b44654, lk-d867e537-11e1-4dff-b4f9-effeb267a46c)

```text
_ "bewerken van gekleurde edelstenen" : alle handelingen tijdens de fabrikatie van ruw tot afgewerkt produkt;
_ "handel drijven in diamant" : de invoer en de uitvoer van ruwe en geslepen diamant, de verkoop zowel in het groot als in het klein en dit zowel voor eigen rekening als voor rekening van derden;
_ "gekleurde edelstenen" : robijnen, safieren en smaragden.
[Het paritair comité is niet bevoegd voor de ondernemingen gelijkgesteld met ondernemingen die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair Comité voor het vervoer en de logistiek en in het Paritair Comité voor de bedienden uit de internationale handel, het vervoer en de logistiek, behalve als deze activiteiten een onlosmakelijk onderdeel vormen van een productie- of handelsactiviteit.] <KB 2007-05-07/42, art. 1, 023; Inwerkingtreding : 10-06-2007>
----------
(1)<KB 2010-02-10/07, art. 1, 026; Inwerkingtreding : 01-01-2010>
(2)<KB 2011-03-13/24, art. 1, 027; Inwerkingtreding : 11-04-2011>
(3)<KB 2014-07-21/08, art. 1, 028; Inwerkingtreding : 15-08-2014>
(4)<KB 2014-08-04/08, art. 1, 029; Inwerkingtreding : 01-07-2014>
(5)<KB 2015-09-03/05, art. 1, 030; Inwerkingtreding : 02-10-2015>
(6)<KB 2017-06-08/11, art. 1, 031; Inwerkingtreding : 01-07-2017>
(7)<KB 2017-06-08/11, art. 2, 031; Inwerkingtreding : 01-07-2017>
(8)<KB 2017-09-14/07, art. 1, 032; Inwerkingtreding : 01-10-2017>
(9)<KB 2019-06-23/10, art. 1, 033; Inwerkingtreding : 01-07-2019>
(10)<KB 2022-11-22/03, art. 1, 034; Inwerkingtreding : 01-01-2023>
(11)<KB 2022-11-22/03, art. 2, 034; Inwerkingtreding : 01-01-2023>
(12)<KB 2022-11-22/03, art. 3, 034; Inwerkingtreding : 01-01-2023>
(13)<KB 2023-06-18/01, art. 1, 035; Inwerkingtreding : 01-07-2023>
(14)<KB 2023-06-18/01, art. 2, 035; Inwerkingtreding : 01-07-2023>
```

### joint-committees-royal-decree-1971-02-09 p-0c3989b4673993f901ad34be (context by lk-a4fcd50b-2407-458d-b015-1f6d79b44654, lk-d867e537-11e1-4dff-b4f9-effeb267a46c)

```text
Art. 2. <Wijzigingsbepaling>
```

### joint-committees-royal-decree-1978-07-05 p-ab82b7d3c741c795ad0fdce5 (context by lk-972c3047-b518-4d5f-8afe-192a94863fa6)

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

### joint-committees-royal-decree-1978-07-05 p-cd252bf94ee90b30bcd5f586 (cited by lk-972c3047-b518-4d5f-8afe-192a94863fa6)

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

### joint-committees-royal-decree-1978-07-05 p-c93f1bff823d20c04497c800 (context by lk-972c3047-b518-4d5f-8afe-192a94863fa6)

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

### joint-committees-royal-decree-1978-07-05 p-2155914f90f631dbfe8fa142 (context by lk-972c3047-b518-4d5f-8afe-192a94863fa6)

```text
_ auto's, fietsen, vliegwezen en aanverwante bedrijven, waaronder de industriële fabricage van koetswerk, caravans, aanhangwagens en opleggers, alsmede de kinderwagens; de industriële fabricage veronderstelt de toepassing van industriële technieken zoals de produktie aan de lopende band of in serie, met uitsluiting van kleine series of buiten series, en in tegenstelling met de ambachtelijke technieken;
_ drijfkrachtmachines, pneumatische en hydraulische machines, compressors, pompen, ventilators, werktuigmachines, textielmachines, machines en werktuigen voor het vormen van thermoplastische en thermohardende kunststoffen of hieruit samengestelde materialen, diverse machines en al de onderdelen ervan, gereedschap;
_ diverse mechaniekconstructies zoals voor raderwerk, kranenmakerij, algemene mechaniek, bandwerk;
_ hef-, behandeling- en weegtoestellen;
_ machines, toestellen en installaties voor verschillende nijverheidstakken, lichte machinebouw;
_ materieel voor landbouw, tuinbouw en veeteelt;
_ (herstellen, onderhouden en controle van machines, apparaten, installaties en voertuigen voortgebracht door ondernemingen die afhangen van de metaal-, machine- en elektrische bouw, met uitzondering van die welke ressorteren onder het Paritair Comité voor het garagebedrijf of het Paritair Comité voor de handelsluchtvaart); <KB 2008-02-10/32, art. 2, 011; Inwerkingtreding : 28-02-2008>
_ werken voor verbetering;
_ revisie van benzine- en dieselmotoren;
_ messenmakerij;
_ kroonluchterfabricage;
_ fabricage van alle verlichtings- en signalisatieapparatuur, inclusief hun plaatsing wanneer de onderneming het materieel dat zij installeert zelf geheel of gedeeltelijk vervaardigt;
_ industrieel elektrische materieel, klein installatiematerieel, elektrische huishoudtoestellen, fabricage, zonder plaatsing van gloei-, fluor-, neon-, kwikdamp- en straallampen, lampbuizen en andere lampen;
_ het aanleggen van elektrische installaties, met inbegrip van de neonisten, wanneer de onderneming het materieel dat zij installeert zelf geheel of gedeeltelijk industrieel vervaardigt;
_ batterijen, accumulatoren;
_ telecommunicaties, elektronica voor industrieel of algemeen gebruik;
_ radio- en televisietoestellen en de onderdelen ervan;
_ meet- en laboratoriumtoestellen en soortgelijke toestellen;
_ optiektoestellen;
_ speciale medische uitrustingen, met uitzondering van die welke ressorteren onder het Paritair Comité voor de scheikundige nijverheid;
```

### joint-committees-royal-decree-1978-07-05 p-2d256f3b52ab01cb9aee596a (cited by lk-972c3047-b518-4d5f-8afe-192a94863fa6)

```text
_ ritssluitingen;
_ metalen speelgoed;
_ fabricage van muziekinstrumenten;
_ galvanisatie, vernikkelen, chromeren, polijsten, emailleren, schilderen van machines, metalen stukken of elementen, metaalkleuren, overschilderen en verlakken in de oven, bedekken van metaal door indompeling, omvlechten, plastificeren en de technieken die daarvan zijn afgeleid;
_ verwerking en/of bewerking van plastische stoffen en aanverwante materialen voor het vervaardigen van produkten voor de metaal-, machine en elektrische bouw volgens technieken eigen aan de metaalverwerking;
_ fabricage van gewapende plastiek;
_ fabricage van elementen voor verluchtings- en luchtbehandelingsinstallaties;
_ installaties voor waterbehandeling, inbegrepen de waterzuiveringsinstallaties (het elektromechanisch gedeelte);
_ installaties voor afvalbehandeling (het elektromechanisch gedeelte);
_ industriële uurwerkmakerij en goudsmederij;
_ [2 wapens en munitie]2;
_ studiebureaus betreffende voornoemde bedrijfssectoren). <KB 1987-03-23/30, art. 1, 004; Inwerkingtreding : 25-04-1987>
(de ondernemingen, met uitzondering van die waarvan de arbeiders ressorteren onder het Paritair Comité voor het bouwbedrijf, waarvan de hoofdactiviteit bestaat uit :
_ het verhuren van diensten en/of matrieel voor het uitvoeren van allerlei hijswerken;
_ het uitvoeren van allerlei hijswerken.) <KB 1992-01-08/34, art. 1, 006; Inwerkingtreding : 31-01-1992>
(2. Paritair Comité voor de bedienden uit de scheikundige nijverheid, te weten :
met uitzondering van de ondernemingen die ressorteren onder het Paritair Comité voor de grote kleinhandelszaken, het Paritair Comité voor de warenhuizen, of het Paritair Comité voor de levensmiddelenbedrijven met talrijke bijhuizen, de ondernemingen die voor eigen rekening of voor rekening van derden zich bezighouden met de produktie, de verwerking, de bewerking, de verpakking, de handel en de distributie van scheikundige produkten, geneesmiddelen voor mens of dier uitgesloten, alsmede met de produktie van synthetische produkten en de verwerking en bewerking van deze produkten wanneer geen aan een andere bedrijfstak eigen techniek of vakkundigheid noodzakelijk is, alsook de studiebureaus die hiermee verband houden.
De volgende bedrijfssectoren worden bij wijze van voorbeeld geacht aan deze definitie te beantwoorden;
_ fabricage, verwerking, bewerking, verpakking en opslaan van alle scheikundige produkten, inbegrepen deze bekomen door het vergassen;
_ anorganische scheikunde : elementen, zuren, zouten en basen, anorganische meststoffen, alkaliën en hun derivaten;
```

### joint-committees-royal-decree-1978-07-05 p-7261c85e9c68e6560900f98c (context by lk-972c3047-b518-4d5f-8afe-192a94863fa6)

```text
_ stikstofhoudende meststoffen en produkten evenals de ervan afgeleide produkten;
_ elektrochemie en elektrothermie;
_ organische scheikunde en petrochemie;
_ produktie, synthese, biosynthese en cultuur van werkende stoffen voor therapeutisch gebruik;
_ produktie van geneesmiddelen voor de mensen- en dierengeneeskunde met inbegrip van de produktie tegen maakloon en van de verpakking;
_ produktie van pesticiden met inbegrip van de produktie tegen maakloon en van de verpakking;
_ kleurstoffen, pigmenten en verglaasde brandverf;
_ verf, vernis, email, plamuur, stofverf, drukinkt, afdichtingsmassa's, produkten voor de bescherming van hout en van metalen en produkten voor het bouwbedrijf;
_ vluchtige oliën, extracten, aromaten, essences en additieprodukten voor de menselijke voeding en voor het veevoeder voor zover zij het aanwenden van een scheikundig procédé noodzaken;
_ reukwerk, extracten van toiletwaters, kosmetische produkten, produkten voor de hygiëne en toiletprodukten met inbegrip van de produktie tegen maakloon en van de verpakking;
_ zeep, tensioactieva, reinigingsmiddelen, waspoeders, huishoud- en onderhoudsprodukten;
_ lijm, gelatine, hechtingsmiddelen en kleefmiddelen;
_ kruit, springstoffen, vuurwerk met inbegrip van de bijbenodigdheden en lucifers;
_ fotografische produkten en produkten voor films, lichtgevoelige oppervlakten, beeld- en klankdragers;
_ produktie van kunstmatige en synthetische plastische stoffen met inbegrip van de cellulosederivaten, maar met uitzondering van kunstmatige en synthetische vezels;
_ produktie van synthetische rubber, de vulkanisatie en het verzolen van autobanden zo deze activiteiten niet geintegreerd zijn in een garagebedrijf;
_ verwerking en bewerking van natuurlijk en synthetisch rubber en van de verbindingen ervan met de plastische stoffen;
_ distillatie van hout;
_ distillatie van steenkolenteer en van de derivaten van de carbonisatie van steenkolen;
_ verwerking van vetstoffen, andere dan voedingsstoffen;
```

