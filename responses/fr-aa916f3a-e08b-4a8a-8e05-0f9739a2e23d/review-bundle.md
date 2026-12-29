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
  "seconds": 14.1,
  "detail": "run by the remote factory executor at 838e7c1a5e4e3b09f39ffc0ed1af35f2f7b16394"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.6,
  "detail": "run by the remote factory executor at 838e7c1a5e4e3b09f39ffc0ed1af35f2f7b16394"
 }
]
```

## lk-9e0d5d2f-2d72-4a4c-8673-045928ef8be1

- inputSha256: `0f319a6857112384f148eaf45f89314928313fc154fcd14e27fcba77df1613ec`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-dafb0c0057fcedeaa25e0c16 (context), employment-contracts-act-1978-recopy-2026-12/p-7ea041b52c64f0db64b696be (cited), employment-contracts-act-1978-recopy-2026-12/p-a0593b89c022db1d839e79c7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9e0d5d2f-2d72-4a4c-8673-045928ef8be1","kind":"reference","title":"Transition path during notice: dismissed worker placed with a user-employer via an agency or public employment service, under a written agreement","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7ea041b52c64f0db64b696be","quote":"kan de werkgever aan de werknemer een transitietraject aanbieden"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7ea041b52c64f0db64b696be","quote":"Dit geschrift moet worden opgesteld vóór het begin van de terbeschikkingstelling."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7ea041b52c64f0db64b696be","quote":"De werkgever-gebruiker staat tijdens de terbeschikkingstelling in voor de toepassing van de bepalingen van de wetgeving inzake de reglementering en de bescherming van de arbeid welke gelden op de plaats van het werk"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7ea041b52c64f0db64b696be","quote":"Indien het transitietraject voleindigd werd, dient de werkgever-gebruiker de werknemer in dienst te nemen met een arbeidsovereenkomst van onbepaalde duur."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7ea041b52c64f0db64b696be","quote":"<Ingevoegd bij W 2022-10-03/06, art. 22, 106; Inwerkingtreding : 20-11-2022>"},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7ea041b52c64f0db64b696be","quote":"betaalt de werkgever aan de werknemer het loon uit dat van toepassing is bij de werkgever-gebruiker voor de functie die hij daar uitoefent, of het lopend loon voor de functie bij de werkgever zelf indien dit meer bedraagt dan de verloning bij de werkgever-gebruiker"},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7ea041b52c64f0db64b696be","quote":"De werkgever-gebruiker dient evenwel een gedeelte van dit loon te compenseren door betaling aan de werkgever."},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7ea041b52c64f0db64b696be","quote":"Indien niet wordt voldaan aan deze verplichting, is de werkgever-gebruiker gehouden aan de werknemer een vergoeding te betalen die gelijk is aan het lopend loon dat overeenstemt met de helft van de termijn van het transitietraject."},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7ea041b52c64f0db64b696be","quote":"De werknemer en de werkgever-gebruiker hebben het recht om vervroegd een einde te stellen aan het transitietraject door middel van een schriftelijke kennisgeving aan elkaar en aan de werkgever van een opzeggingstermijn."}],"actor":{"text":"Employer dismissing with notice, the employee, a user-employer and an agency or regional public employment service.","evidenceIds":["e1"]},"action":{"text":"During notice the worker may be placed with another user-employer, by derogation from the ban on placing workers; conditions and duration in a writing signed by all four parties before the placement. The dismissing employer keeps paying the wage: the wage that applies at the user for the function performed there, or the worker's current wage with the dismissing employer if that is higher; the user must reimburse part of it to the dismissing employer. The user applies the workplace labour-protection rules and, once the path is completed, must hire the worker on an open-ended contract.","evidenceIds":["e1","e2","e3","e4","e6","e7"]},"exceptions":[{"text":"A user that does not hire the worker after a completed path owes the worker compensation equal to the current wage for half the duration of the path.","evidenceIds":["e8"]},{"text":"The worker and the user may end the path early by written notice to each other and to the dismissing employer, observing a notice period.","evidenceIds":["e9"]}],"limitations":["Research package rq-c40633f1c74f5c00fb08d289bf0d25dd; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted.","For Flie: a worker on a transition path works for the user-employer; attendance and site obligations then sit with the user (art. 19 of the 1987 Act). The minimum duration is set by royal decree (not read).","No executable rule; empty collections do not imply absence.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-20","evidenceIds":["e5"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 37/13. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-a63db3cc-dbc8-4edc-ac6d-055db10894d4

- inputSha256: `5ef7565d3dbdcd388ea51bab8e9f339761621384d9087cfd7368183948a0e084`
- dependencyDigests: `{}`
- passages: normal-wage-bad-weather-royal-decree-1999-05-03/p-35347c55252aeb07af5a9e2c (context), normal-wage-bad-weather-royal-decree-1999-05-03/p-8299b4540343c7ce4c2921ec (cited), normal-wage-bad-weather-royal-decree-1999-05-03/p-f9a720149dbb3562e262ba60 (cited), normal-wage-bad-weather-royal-decree-1999-05-03/p-7d58d48e9283405b15862a02 (context), normal-wage-bad-weather-royal-decree-1999-05-03/p-c7bf94eeb64e80ef78a8dd5e (cited), normal-wage-bad-weather-royal-decree-1999-05-03/p-a24ed7b704ece09c4bf9986e (context), employment-contracts-act-1978-recopy-2026-12/p-d493bc2161fbf74de7a68238 (context), employment-contracts-act-1978-recopy-2026-12/p-31d9ac01945dff6c62706898 (cited), employment-contracts-act-1978-recopy-2026-12/p-98724888ed0aa3d04568cd3d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a63db3cc-dbc8-4edc-ac6d-055db10894d4","kind":"financial","title":"Royal decree of 3 May 1999 (bad weather): \"normal wage\" owed under art. 50, last paragraph, Employment Contracts Act — 7 days full, then capped","actor":{"text":"Employer of a manual worker whose contract is suspended for bad weather (art. 50 of the Employment Contracts Act of 3 July 1978) and that owes the \"normal wage\" under art. 50, last paragraph, because it did not make, or made late, the monthly first-day communication to the RVA of art. 50, third paragraph. Not a wage owed on every bad-weather day.","evidenceIds":["e1","e4","e7","e8"]},"action":{"text":"The \"normal wage\" means: for seven days from the first day of actual suspension, the normal wage within the meaning of art. 56 of the Act; for the following period, for the days of actual suspension, the art. 56 normal wage capped at the wage ceiling used to calculate unemployment benefits.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Only for days on which execution of the contract is actually suspended under art. 50 of the Act of 3 July 1978.","evidenceIds":["e2","e3"]},{"text":"Trigger (art. 50, last paragraph): the employer did not comply with the third paragraph, i.e. did not communicate immediately and electronically to the RVA the first day of actual suspension for bad weather in each calendar month; the Act then makes the normal wage owed for the days actually suspended and leaves its definition to the King (this decree).","evidenceIds":["e7","e8","e11"]},{"text":"Late compliance: if the employer makes the communication late, the obligation to pay the wage covers only the period before the communication.","evidenceIds":["e9"]}],"exceptions":[{"text":"No art. 50 communication (and so no sanction for its absence) is required for a worker for whom a communication under art. 49, § 2, first paragraph, or art. 51, § 3quater, first paragraph, was already made in that calendar month.","evidenceIds":["e10"]}],"timing":[{"text":"In force from 1 January 1999 (art. 2), the date from which art. 50, last paragraph (inserted by the Act of 26 March 1999) applies according to the preamble.","evidenceIds":["e4","e5","e6"]}],"quantities":[{"text":"Seven days at the full art. 56 normal wage, counted from the first day of actual suspension; thereafter capped at the unemployment-benefit wage ceiling (amount not stated in this decree).","evidenceIds":["e2","e3"]}],"limitations":["Research package rq-93873222bd115482d6156fa72841be8d; archived Justel text of the royal decree of 3 May 1999 (NUMAC 1999012344, Gazette 23 June 1999), a generally binding royal decree. Evidence e6 (art. 2) is a context passage outside the package.","The trigger was read in art. 50 of the archived consolidated Act of 3 July 1978 (employment-contracts-act-1978); the third and last paragraphs (Act of 26 March 1999, art. 124, applicable from 1 January 1999; third paragraph replaced by the Act of 4 July 2011 from 1 October 2011) still refer to the King's definition of normal wage. The sentence on a training plan in the third paragraph (Act of 27 December 2012, art. 46) has entry into force 'onbepaald' and is not in force. The day and window of the communication are set by the royal decree of 14 November 2011, art. 1bis (record lk-56619d5f; obligation record lk-c158fddb).","The archived Justel text of this decree lists no amendments; art. 5 of the royal decree of 14 November 2011 repeals a different royal decree of 3 May 1999 (implementing art. 50, third paragraph), not this one. Whether \"seven days\" are calendar days is not stated, and the current unemployment-benefit wage ceiling is not archived (unknown). Flie computes no pay; no executable rule. Empty collections do not imply absence.","LR5 improvement 2026-12-16: The actor and conditions now state the art. 50 third and last paragraph trigger and the late-communication limit, and an exception adds the same-month exemption (e7 to e11 from the archived Act); the 'not verified' limitations were replaced.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"normal-wage-bad-weather-royal-decree-1999-05-03","passageId":"p-8299b4540343c7ce4c2921ec","quote":"Artikel 1. Voor de toepassing van artikel 50, laatste lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, dient onder normaal loon te worden verstaan :"},{"id":"e2","sourceId":"normal-wage-bad-weather-royal-decree-1999-05-03","passageId":"p-8299b4540343c7ce4c2921ec","quote":"- tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst krachtens artikel 50 van de wet van 3 juli 1978, het normaal loon in de zin van artikel 56 van dezelfde wet;"},{"id":"e3","sourceId":"normal-wage-bad-weather-royal-decree-1999-05-03","passageId":"p-8299b4540343c7ce4c2921ec","quote":"- in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens artikel 50 van de wet van 3 juli 1978 werkelijk geschorst is, het normaal loon in de zin van artikel 56 van dezelfde wet, met een maximum gelijk aan de grens tot beloop waarvan het loon in aanmerking wordt genomen voor de berekening van de werkloosheidsuitkeringen."},{"id":"e4","sourceId":"normal-wage-bad-weather-royal-decree-1999-05-03","passageId":"p-c7bf94eeb64e80ef78a8dd5e","quote":"Gelet op de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, inzonderheid op artikel 50, laatste lid, ingevoegd door de wet van 26 maart 1999;"},{"id":"e5","sourceId":"normal-wage-bad-weather-royal-decree-1999-05-03","passageId":"p-c7bf94eeb64e80ef78a8dd5e","quote":"daar deze bepaling sinds 1 januari 1999 van toepassing is."},{"id":"e6","sourceId":"normal-wage-bad-weather-royal-decree-1999-05-03","passageId":"p-f9a720149dbb3562e262ba60","quote":"Art. 2. Dit besluit treedt in werking met ingang van 1 januari 1999."},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-31d9ac01945dff6c62706898","quote":"De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mede te delen aan de Rijksdienst voor Arbeidsvoorziening."},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-31d9ac01945dff6c62706898","quote":"De werkgever die zich niet gedraagt naar de bepalingen van het derde lid is verplicht aan de werkman zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst ingevolge het eerste lid werkelijk geschorst is."},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-31d9ac01945dff6c62706898","quote":"Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling."},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-31d9ac01945dff6c62706898","quote":"De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing [2 van artikel 49, § 2, eerste lid, of]2 van artikel 51, § 3quater, eerste lid."},{"id":"e11","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-31d9ac01945dff6c62706898","quote":"Voor de toepassing van dit lid bepaalt de Koning wat dient te worden verstaan onder normaal loon."},{"id":"e12","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-31d9ac01945dff6c62706898","quote":"(5)<W 2013-12-26/08, art. 29, 080; Inwerkingtreding : 01-01-2014>"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e12"],"note":"Employment Contracts Act, art. 50: latest marker in force is the Act of 26 December 2013, from 1 January 2014. The definition in the royal decree of 3 May 1999 has applied since 1 January 1999; electronic notice dates from 1 October 2011 and the art. 49 exemption from 1 October 2012. Marker 3 (training plan) has no date and is not relied on."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a9bf747c-b5a0-440c-a329-e59e35c98e8c

- inputSha256: `944b345c99a395fbcb2b4b9164727c29abc81bc84e2cbb387e5a0138982b5519`
- dependencyDigests: `{}`
- passages: unemployment-royal-decree-1991/p-b9e0d9e7c15c333cbc355a35 (context), unemployment-royal-decree-1991/p-754a243ed6ab447205274a03 (cited), unemployment-royal-decree-1991/p-d7957e4052cbcde3a8e9c21c (context), unemployment-royal-decree-1991/p-27b97e15f0e3639db444a94f (context), unemployment-royal-decree-1991/p-84f2f66f75d40a683bcd6e10 (cited), unemployment-royal-decree-1991/p-3ea12490a08480f257e205d9 (context), bad-weather-wages-royal-decree-1981/p-dd8beaf8bb54f8208a2d809b (context), bad-weather-wages-royal-decree-1981/p-1c438d3f4110a625f0872ad3 (cited), bad-weather-wages-royal-decree-1981/p-5e7e9c625e2bc683e8b5e800 (context), bad-weather-wages-royal-decree-1981/p-33b326792f1b76db80fec3a9 (context), bad-weather-wages-royal-decree-1981/p-6399be20768115fc56b60dc5 (cited), bad-weather-wages-royal-decree-1981/p-5e650aede119fcc6f98fb07d (context), employment-contracts-act-1978-recopy-2026-12/p-c33380f4c2490d1594b31bcf (context), employment-contracts-act-1978-recopy-2026-12/p-06ba2f66911e030dbf9f8b2a (cited), employment-contracts-act-1978-recopy-2026-12/p-f069d740231f0176af28a1b3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a9bf747c-b5a0-440c-a329-e59e35c98e8c","kind":"exception","title":"Unemployment royal decree art. 46 § 2: the PC 124 mobility allowance is not wage for a day on which a construction worker who cannot start work has no right to wages","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-754a243ed6ab447205274a03","quote":"De mobiliteitsvergoeding die toegekend wordt aan de werkman die ressorteert onder het paritair comit"},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-754a243ed6ab447205274a03","quote":"bouwbedrijf, wordt niet als loon beschouwd, indien zij betrekking heeft op een dag waarvoor de werkman die het werk niet kan aanvatten"},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-754a243ed6ab447205274a03","quote":"krachtens de uitvoeringsbesluiten van artikel 27, tweede lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, geen recht heeft op loon."},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-84f2f66f75d40a683bcd6e10","quote":"Om uitkeringen te kunnen genieten moet de werkloze wegens omstandigheden onafhankelijk van zijn wil zonder arbeid en zonder loon zijn."},{"id":"e5","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-1c438d3f4110a625f0872ad3","quote":"In afwijking van artikel 27, eerste lid, 2° van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, heeft recht op het loon dat hem zou zijn toegekomen indien hij zijn dagtaak normaal had kunnen volbrengen, de werkman die, op het ogenblik dat hij zich naar het werk begeeft geschikt is om te werken en die, op het ogenblik dat hij zich op de bouwplaats aanbiedt, vaststelt dat hij zijn normale arbeidstaak kan aanvatten, maar die, buiten het geval van staking, wegens het slechte weder, de arbeid waaraan hij bezig was, niet kan verder zetten."},{"id":"e6","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-6399be20768115fc56b60dc5","quote":"Gelet op de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, inzonderheid op artikel 27, laatste lid;"},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-06ba2f66911e030dbf9f8b2a","quote":"hetzij de arbeid niet kan beginnen wanneer hij zich normaal op de plaats van het werk had begeven, hetzij de arbeid, waaraan hij bezig was, niet kan voortzetten."},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-06ba2f66911e030dbf9f8b2a","quote":"De Koning, kan, na eensluidend en eenparig advies van het bevoegde paritair comité of van de Nationale Arbeidsraad van de bepalingen van het vorige lid afwijken."},{"id":"e9","sourceId":"unemployment-royal-decree-1991","passageId":"p-754a243ed6ab447205274a03","quote":"Art. 46.<KB 2006-07-28/33, art. 3, 154; Inwerkingtreding : 01-08-2006>"}],"actor":{"text":"A blue-collar worker under Joint Committee 124 (construction) who receives the sector mobility allowance.","evidenceIds":["e1"]},"action":{"text":"The mobility allowance is not treated as wage for the 'without wage' condition of art. 44 when it relates to a day on which the worker, unable to start work, has no right to wages under the decrees implementing art. 27, second paragraph, of the Employment Contracts Act.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Applies only to days without a wage entitlement under those implementing decrees. Art. 27 of the Employment Contracts Act gives the guaranteed daily wage both to a worker who cannot start work and to one who cannot continue it, and lets the King derogate on the unanimous advice of the joint committee. For construction the royal decree of 16 December 1981 (taken under that power; art. 1bis inserted from 1 October 1999) derogates from art. 27, first paragraph, 2°: it gives the wage to the worker who, on arriving at the site, finds he can start his normal task but cannot continue it because of bad weather. It gives nothing to the worker who cannot start because of bad weather; read a contrario, that is the day without a right to wages that art. 46 § 2 means. Other days follow the general wage definition.","evidenceIds":["e2","e3","e5","e6","e7","e8"]}],"limitations":["Research package rq-76e886cae64e0bf6b79a52b2da500517 (p-754a243ed6ab447205274a03, p-84f2f66f75d40a683bcd6e10).","Consolidated Dutch text of the royal decree of 25 November 1991 on unemployment regulations (Justel, text updated to 14 October 2026) as archived; the ministerial decree of 26 November 1991, RVA instructions and later amendments were not read unless stated. Legislation.","9 December 2026 follow-up: the implementing decree is identified. The royal decree of 16 December 1981 on wages of construction workers for hours lost to bad weather (source bad-weather-wages-royal-decree-1981; amending decree source bad-weather-wages-amendment-royal-decree-1999-05-03) is taken under the derogation power of art. 27 of the Employment Contracts Act (its preamble says 'last paragraph', the paragraph art. 46 § 2 calls the second) and its art. 1bis derogates from art. 27, first paragraph, 2°. The decree does not say in so many words that the worker who cannot start has no wage; that follows a contrario from the derogation and is an interpretation, though the wording of art. 46 § 2 ('who cannot start work') points to the same case. The decree applies to the listed construction activities of its art. 1 only, and to bad weather only; no decree covering other causes was found. For Flie, a mobility allowance recorded for a trip to a site where work could not start because of bad weather does not by itself turn the day into a paid day.","Research proposition compared with the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from bad-weather-wages-royal-decree-1981 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-08-01","evidenceIds":["e9"],"note":"Art. 46 of the unemployment royal decree of 25 November 1991 was replaced by the royal decree of 28 July 2006 from 1 August 2006; the archived copy shows no later amendment mark in the quoted part of § 2. The construction wage rule that the record uses to explain it (royal decree of 16 December 1981, art. 1bis) is older, from 1 October 1999. An earlier wording may have applied before 1 August 2006."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ac46c8cb-a732-4f71-bf22-404980f5a7ac

- inputSha256: `45145cd593f4578f80a06861cdec8674db24e6d271b1c7ac892aa83c28d47561`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-919e14292599ce4d64ae846b (context), employment-contracts-act-1978-recopy-2026-12/p-47cdaeaaee240bbd957b2d1d (cited), employment-contracts-act-1978-recopy-2026-12/p-c36be5b4828df968126626c8 (cited), employment-contracts-act-1978-recopy-2026-12/p-901b432773c3a52aa4f4bd95 (context), employment-contracts-act-1978-recopy-2026-12/p-669c2d6be90903fcda456fca (cited), employment-contracts-act-1978-recopy-2026-12/p-4d64550fdfb3334a704e9c32 (cited), employment-contracts-act-1978-recopy-2026-12/p-b64de2e2abb64cbfdcdd3d87 (context), employment-contracts-act-1978-recopy-2026-12/p-f9e7512ff939c03552af734f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ac46c8cb-a732-4f71-bf22-404980f5a7ac","kind":"financial","title":"Bereavement leave days from the fourth day count towards the guaranteed-wage period when incapacity directly follows","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-47cdaeaaee240bbd957b2d1d","quote":"vanaf de vierde dag aangerekend op de periode van het gewaarborgd loon zoals bepaald in dit artikel, op voorwaarde dat deze vierde dag aansluit op een derde dag afwezigheid toegestaan op grond van artikel 2, 5°, van het voormelde koninklijk besluit."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-47cdaeaaee240bbd957b2d1d","quote":"In geval de arbeidsongeschiktheid aansluit op de afwezigheid wegens het overlijden van de echtgenoot of echtgenote of samenwonende partner, van een kind van de werknemer"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-669c2d6be90903fcda456fca","quote":"vanaf de vierde dag aangerekend op de periode van dertig dagen bedoeld in het eerste lid"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-669c2d6be90903fcda456fca","quote":"De aanrekening mag niet minder voordelig zijn dan deze bedoeld in de eerste zin."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-669c2d6be90903fcda456fca","quote":"<W 2022-11-28/01, art. 2, 109; Inwerkingtreding : 01-03-2023>"},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c36be5b4828df968126626c8","quote":"<W 2021-06-27/18, art. 6, 100; Inwerkingtreding : 25-07-2021>"},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-669c2d6be90903fcda456fca","quote":"In geval de arbeidsongeschiktheid ten gevolge van ziekte andere dan een beroepsziekte, of ten gevolge van een ongeval, ander dan een arbeidsongeval of een ongeval van of naar het werk aansluit op de afwezigheid wegens het overlijden"},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-47cdaeaaee240bbd957b2d1d","quote":"In geval van arbeidsongeschiktheid wegens ziekte, andere dan een beroepsziekte, of wegens ongeval, ander dan een arbeidsongeval of een ongeval op de weg naar of van het werk"},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4d64550fdfb3334a704e9c32","quote":"De bepalingen van de [3 artikelen 52, § § 1, 6, en 7,]3 en 53 gelden voor dat loon."},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4d64550fdfb3334a704e9c32","quote":"voor een bepaalde tijd van minder dan drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van minder dan drie maanden vergt"}],"actor":{"text":"Employer of a manual worker (art. 52 § 6) or white-collar employee (art. 70, or art. 71 with art. 52 § 6 for a fixed term of less than three months or defined work that normally takes less than three months) whose incapacity follows bereavement leave.","evidenceIds":["e2","e3","e9","e10"]},"action":{"text":"Counts the bereavement leave days granted under art. 2, 5°, of the royal decree of 28 August 1963, from the fourth day onward, against the guaranteed-wage period.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Incapacity caused by an illness other than an occupational disease, or by an accident other than an accident at work or on the way to or from work, directly follows absence for the death of the spouse or cohabiting partner, or of a child of the worker or of the spouse or partner. Art. 70 states this cause expressly; for manual workers it follows from art. 52 § 1, which sets the guaranteed wage concerned.","evidenceIds":["e2","e7","e8"]},{"text":"The fourth day directly follows a third day of absence allowed under art. 2, 5°, of the 1963 decree.","evidenceIds":["e1"]}],"exceptions":[{"text":"For workers outside the 1963 decree's scope the King sets the counting; it may not be less favourable.","evidenceIds":["e4"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Articles 52, paragraph 6, and 70, second paragraph (inserted by the Act of 27 June 2021, in force 25 July 2021 per footnotes), and article 71, second paragraph, which declares article 52, paragraph 6, applicable (footnotes: Acts of 27 June 2021 and 17 March 2022). The 1963 royal decree on short leave was not read.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-03-01","evidenceIds":["e5","e6"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 70, Art. 52, Art. 71. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-ac81ed72-edfd-432d-9177-a8d669016410

- inputSha256: `9cbe40a2ce204ba3f5f84f2426924194385cdd0179efd76ab4b9a1290d9ea87a`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-f069d740231f0176af28a1b3 (context), employment-contracts-act-1978-recopy-2026-12/p-69a0e5d305a2c00bac81c0b8 (cited), employment-contracts-act-1978-recopy-2026-12/p-7a62843a44a9ded1d72190ce (context), employment-contracts-act-1978-recopy-2026-12/p-045c7c94a290f9f00d18b0c7 (context), employment-contracts-act-1978-recopy-2026-12/p-3efe4ea3dd606134099805c9 (cited), employment-contracts-act-1978-recopy-2026-12/p-f0f3a4fa988681b7b50f1bcc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ac81ed72-edfd-432d-9177-a8d669016410","kind":"financial","title":"Art. 29 temporary-unemployment supplement: EUR 5 a day (index-linked) per day covered by a temporary-unemployment benefit, except force majeure, from the first day for a monthly wage not above the art. 29 threshold (EUR 4,000, adjusted yearly under art. 131) and from the 27th day otherwise, paid by the employer in addition to the art. 51, § 8 and art. 77/4, § 7 supplements unless a fund or an equivalent wage-percentage agreement covers it","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-69a0e5d305a2c00bac81c0b8","quote":"met uitzondering van de schorsing van de uitvoering van de arbeidsovereenkomst wegens overmacht"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-69a0e5d305a2c00bac81c0b8","quote":"heeft de werknemer waarvan het maandloon niet hoger is dan 4.000 euro, voor iedere dag die wordt gedekt door een tijdelijke werkloosheidsuitkering, recht op een toeslag van 5 euro"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-69a0e5d305a2c00bac81c0b8","quote":"meer dan 26 dagen tijdelijke werkloosheid telt"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-69a0e5d305a2c00bac81c0b8","quote":"Het bedrag van de in het eerste lid bedoelde toeslag is gekoppeld aan de spilindex geldend op 1 januari 2024"},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-69a0e5d305a2c00bac81c0b8","quote":"De werkgever is ertoe gehouden deze toeslag te betalen, tenzij de betaling daarvan door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst ten laste wordt gelegd van het Fonds voor Bestaanszekerheid."},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-69a0e5d305a2c00bac81c0b8","quote":"De werkgever is er niet toe gehouden deze toeslag te betalen indien de werknemer de toepassing geniet van een collectieve arbeidsovereenkomst"},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-69a0e5d305a2c00bac81c0b8","quote":"(1)<W 2023-11-05/04, art. 21, 113; Inwerkingtreding : 01-01-2024>"},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-69a0e5d305a2c00bac81c0b8","quote":"dit onverminderd de wettelijke of conventionele supplementen bedoeld in artikel 51, § 8, en artikel 77/4"},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-69a0e5d305a2c00bac81c0b8","quote":"en dit voor elke dag gedekt door een tijdelijke werkloosheidsuitkering vanaf de 27e dag"},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-69a0e5d305a2c00bac81c0b8","quote":"de dagen tijdelijke werkloosheid wegens overmacht buiten beschouwing gelaten."},{"id":"e11","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-69a0e5d305a2c00bac81c0b8","quote":"en alleen voor zover dit percentage de werknemer een bedrag waarborgt dat ten minste gelijkwaardig is aan datgene waarop hij krachtens het eerste lid recht zou hebben."},{"id":"e12","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3efe4ea3dd606134099805c9","quote":"de loonbedragen bepaald bij de artikelen 22bis, [3 29,]3"},{"id":"e13","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3efe4ea3dd606134099805c9","quote":"aangepast aan het indexcijfer van de conventionele lonen voor bedienden van het derde trimester overeenkomstig de volgende formule"},{"id":"e14","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3efe4ea3dd606134099805c9","quote":"De nieuwe bedragen worden in het Belgisch Staatsblad bekendgemaakt. Zij treden in werking op 1 januari van het jaar dat volgt op dat van hun aanpassing."},{"id":"e15","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3efe4ea3dd606134099805c9","quote":"(3)<W 2023-11-05/04, art. 22, 113; Inwerkingtreding : 01-01-2024>"},{"id":"e16","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-69a0e5d305a2c00bac81c0b8","quote":"(2)<W 2023-12-22/06, art. 100, 112; Inwerkingtreding : 01-01-2024>"},{"id":"e17","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-69a0e5d305a2c00bac81c0b8","quote":"(3)<W 2023-12-22/06, art. 101, 112; Inwerkingtreding : 01-01-2024>"}],"actor":{"text":"Employer of a worker whose employment contract is suspended and who is entitled to temporary-unemployment benefits, except where the suspension is due to force majeure.","evidenceIds":["e1","e5"]},"action":{"text":"Must pay the worker a supplement for each day covered by a temporary-unemployment benefit, in addition to (without prejudice to) the statutory or agreed supplements of art. 51, § 8 and art. 77/4, § 7.","evidenceIds":["e2","e5","e8"]},"conditions":[{"text":"Monthly wage not above the art. 29 threshold: the supplement is due for every covered day.","evidenceIds":["e2"]},{"text":"Monthly wage above the threshold: the supplement is due only once the worker counts more than 26 days of temporary unemployment with the same employer in the same year, and then for each covered day from the 27th day; days of temporary unemployment for force majeure are left out of the count.","evidenceIds":["e3","e9","e10"]}],"exceptions":[{"text":"Not for suspension of the contract due to force majeure.","evidenceIds":["e1"]},{"text":"The employer does not pay it if a collective agreement made generally binding by the King charges the payment to the subsistence-security fund.","evidenceIds":["e5"]},{"text":"The employer does not pay it if the worker is covered by a collective agreement that guarantees him, during temporary unemployment, a percentage of his wage, and only insofar as that percentage guarantees an amount at least equivalent to what he would receive under the first paragraph.","evidenceIds":["e6","e11"]}],"timing":[{"text":"Art. 29 in its current wording in force from 1 January 2024 (Act of 5 November 2023, art. 21; Act of 22 December 2023, arts. 100 and 101); its inclusion in the yearly adjustment of art. 131 also applies from 1 January 2024.","evidenceIds":["e7","e16","e17","e15"]}],"quantities":[{"text":"Supplement: EUR 5 per covered day, linked to the pivot index in force on 1 January 2024 and raised or lowered under the Act of 2 August 1971; the indexed amount is not in an archived legal text and is unknown here.","evidenceIds":["e2","e4"]},{"text":"Wage threshold: EUR 4,000 a month as written in art. 29. Under art. 131, the wage amounts of art. 29 are adjusted each year to the index of agreed wages for white-collar employees of the third quarter by the formula set there; the new amounts are published in the Belgian Official Gazette and apply from 1 January of the following year. The adjusted amount for the current year is not archived as a legal text and is unknown here (see limitations for the guidance figure).","evidenceIds":["e2","e12","e13","e14"]}],"limitations":["Research package rq-5a14abf0831c6c1f48774f3c820fd756; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted.","Guidance, not law: an FPS Employment news item (fod-waso-employment-contracts-amounts-2026-01-01, published 24 November 2025) says the monthly wage threshold of art. 29 is EUR 4,284 from 1 January 2026, citing a Gazette publication of 13 November 2025 that is not archived. Until that publication is archived the figure is guidance; Flie must not apply it as a legal threshold.","For PC 124: the agreement of 5 February 2026 on supplementary unemployment allowances and the statutory allowance (made generally binding by royal decree of 22 October 2026, published 12 November 2026; agreement in force from 1 October 2025 to 30 September 2027, while under art. 32 of the Act of 5 December 1968 the binding effect cannot go back more than one year before publication) charges to Constructiv only the statutory allowance of art. 51, § 8 and pays fixed daily allowances; it does not mention the art. 29 supplement and is not a wage-percentage agreement in the sense of art. 29, fourth paragraph. Whether another generally binding agreement charges the art. 29 supplement to Constructiv is unknown; the PC 126 notice of 2026 lists a sectoral takeover for that sector only.","No executable rule; empty collections do not imply absence.","LR5 improvement 2026-12-16: Verified in art. 29 and art. 131 of the archived Act and in the PC 124 agreement; the action now states the cumulation, the threshold quantity cites the art. 131 adjustment, the wage-percentage exception states its equivalence condition, and the PC 124 limitation reports what the archived agreement says.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e7","e16","e17","e15"],"note":"Start of the wording quoted in this record: the date that Justel shows for Art. 29 and for its inclusion in the yearly adjustment of Art. 131. The change of Art. 131 on 1 April 2025 concerns only the budget of art. 39ter and is not quoted."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b17259fe-1183-4441-9840-0b82273009de

- inputSha256: `7d6581e5aeab0df4e0abf564c44f1442cc9136bbddc5dd0af378042b4e71b34d`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-b8186e39b9cebdb0b56a2cce (context), employment-contracts-act-1978-recopy-2026-12/p-8c20bda94e5e192d46478809 (cited), employment-contracts-act-1978-recopy-2026-12/p-e2afb4d9bf3a8d3fc3bc6b72 (cited), employment-contracts-act-1978-recopy-2026-12/p-80661a834de5d1381d0c9210 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b17259fe-1183-4441-9840-0b82273009de","kind":"definition","title":"Undertaking in difficulty for white-collar economic suspension: 10% fall in turnover, production or orders, 10% blue-collar economic unemployment days, or ministerial recognition","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-8c20bda94e5e192d46478809","quote":"met een substantiële daling van minimum 10 % van de omzet of de productie in één van de vier kwartalen voorafgaand aan de aanvraag"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-8c20bda94e5e192d46478809","quote":"een aantal dagen tijdelijke werkloosheid wegens economische redenen voor werklieden kent van ten minste 10 % van het globaal aantal aan de Rijksdienst voor Sociale Zekerheid aangegeven dagen;"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-8c20bda94e5e192d46478809","quote":"met een substantiële daling van de bestellingen van minimum 10 % in één van de vier kwartalen voorafgaand aan de aanvraag"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-8c20bda94e5e192d46478809","quote":"de onderneming die door de minister van Werk wordt erkend als onderneming in moeilijkheden op basis van onvoorziene omstandigheden"},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-8c20bda94e5e192d46478809","quote":"Als bewijs van de daling in de omzetcijfers wordt de btw-aangifte van de betreffende kwartalen als bijlage toegevoegd."},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-8c20bda94e5e192d46478809","quote":"kan een onderneming die niet onderworpen is aan de btw het bewijs leveren dat haar omzet, productie of bestellingen zijn gedaald op basis van alle documenten of rechtvaardigingsstukken van boekhoudkundige aard, andere dan btw-aangiften."},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-8c20bda94e5e192d46478809","quote":"als deze daling niet voortvloeit uit het laatste kwartaal voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk, dan moet de dalende trend worden bevestigd in het of de daaropvolgende kwarta(a)l(en), voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk."},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-8c20bda94e5e192d46478809","quote":"van een van de twee kalenderjaren die de aanvraag voorafgaat"},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-8c20bda94e5e192d46478809","quote":"- betrekking hebben op de volledige productie van de onderneming;"},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-8c20bda94e5e192d46478809","quote":"- bekomen worden door een weging in functie van de belangrijkheid van de diverse producten in het productieproces en aanleiding geven tot een daaraan gerelateerde daling van de productieve arbeidsuren van de werknemers;"},{"id":"e11","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-8c20bda94e5e192d46478809","quote":"- bewezen worden door de indiening van een dossier dat, naast de btw-aangiften van alle betreffende kwartalen, ook documenten bevat die de vereiste daling inzake productie aantonen en die de gevolgde berekeningswijze toelichten, zoals boekhoudkundige stukken en verslagen overgemaakt aan de ondernemingsraad;"},{"id":"e12","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-8c20bda94e5e192d46478809","quote":"2° de onderneming, in de zin van de technische bedrijfseenheid bedoeld bij artikel 14 van de wet van 20 september 1948 houdende organisatie van het bedrijfsleven, of van de juridische entiteit of van de vestigingseenheid in de zin van de wet van 16 januari 2003 tot oprichting van een Kruispuntbank van Ondernemingen, die, tijdens het kwartaal voorafgaand aan het kwartaal tijdens het welke het formulier bedoeld bij artikel 77/3 wordt betekend"},{"id":"e13","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-8c20bda94e5e192d46478809","quote":"- betrekking hebben op alle bestellingen van de onderneming;"},{"id":"e14","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-8c20bda94e5e192d46478809","quote":"- bekomen worden door een weging in functie van de belangrijkheid van de diverse bestellingen en aanleiding geven tot een daaraan gerelateerde daling van de productieve arbeidsuren van de werknemers;"},{"id":"e15","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-8c20bda94e5e192d46478809","quote":"- bewezen worden door de indiening van een dossier dat, naast ten indicatieve titel de btw-aangiften van alle betreffende kwartalen, ook alle documenten bevat die de vereiste daling inzake bestellingen aantonen en die de gevolgde berekeningswijze toelichten, zoals boekhoudkundige stukken en verslagen overgemaakt aan de ondernemingsraad."},{"id":"e16","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-8c20bda94e5e192d46478809","quote":"moet zij het bewijs daarvan leveren door een verklaring op eer, daarbij gebruik makend van het formulier en zijn bijlagen, als bedoeld in artikel 77/3."},{"id":"e17","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-8c20bda94e5e192d46478809","quote":"moet zij het bewijs leveren dat zij voldoet aan één van de criteria van onderneming in moeilijkheden"},{"id":"e18","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-8c20bda94e5e192d46478809","quote":"De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de criteria tot erkenning van onderneming in moeilijkheden bedoeld in deze paragraaf wijzigen."},{"id":"e19","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e2afb4d9bf3a8d3fc3bc6b72","quote":"(5)<W 2023-11-05/04, art. 15, 113; Inwerkingtreding : 03-12-2023>"},{"id":"e20","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e2afb4d9bf3a8d3fc3bc6b72","quote":"<W 2023-11-05/04, art. 15, 113; Inwerkingtreding : 03-12-2023>"}],"actor":{"text":"Undertaking seeking to apply the white-collar economic suspension scheme.","evidenceIds":["e1"]},"action":{"text":"Qualifies as an undertaking in difficulty if it meets one of the four alternative criteria of art. 77/1, § 4 (1° turnover or production, 2° manual-worker economic unemployment, 3° orders, 4° ministerial recognition).","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Criterion 1° (undertaking as legal entity): a substantial fall of at least 10% in turnover or production in one of the four quarters before the request to introduce the scheme, compared with the same quarter of one of the two calendar years preceding the request. If the fall is not in the last quarter before the request, the downward trend must be confirmed in the following quarter or quarters before the request. A turnover fall is proven by attaching the VAT returns of the quarters concerned.","evidenceIds":["e1","e8","e7","e5"]},{"text":"For the production route of criterion 1°, the 10% fall must concern the whole production of the undertaking, be obtained by weighting the various products by their importance in the production process and lead to a related fall in the employees' productive working hours, and be proven by a dossier that contains, besides the VAT returns of all quarters concerned, documents showing the fall in production and explaining the calculation method (such as accounting documents and reports to the works council). VAT returns alone do not prove a fall in production.","evidenceIds":["e9","e10","e11"]},{"text":"Or criterion 2° (undertaking as technical business unit under art. 14 of the Act of 20 September 1948, legal entity, or establishment unit under the Act of 16 January 2003): during the quarter preceding the quarter in which the art. 77/3 form is served, days of temporary unemployment for economic reasons of manual workers amount to at least 10% of the total days declared to the RSZ; this is proven by a declaration on honour using the art. 77/3 form and annexes (§ 5, second paragraph).","evidenceIds":["e12","e2","e16"]},{"text":"Or criterion 3° (legal entity): a substantial fall of at least 10% in orders in one of the four quarters before the request, on the same comparison and with the same trend-confirmation rule as criterion 1°; the fall must concern all orders of the undertaking, be weighted by the importance of the various orders and lead to a related fall in productive working hours, and be proven by a dossier that contains, as an indication, the VAT returns of all quarters concerned and all documents showing the fall in orders and explaining the calculation method.","evidenceIds":["e3","e13","e14","e15"]},{"text":"Or criterion 4°: recognition by the Minister of Work as an undertaking in difficulty on the basis of unforeseen circumstances causing a substantial fall in turnover, production or orders in the short term.","evidenceIds":["e4"]},{"text":"An undertaking that sends a company plan must prove that it meets one of the criteria using the art. 77/3 form and its annexes, attached to the request (§ 5).","evidenceIds":["e17"]}],"exceptions":[{"text":"By derogation from the general rule, an undertaking not subject to VAT may prove the fall in turnover, production or orders with any accounting documents or supporting documents other than VAT returns.","evidenceIds":["e6"]}],"timing":[{"text":"The King may change the criteria (and the reference year) by a decree deliberated in the Council of Ministers; no such decree was found in the archive, so the statutory criteria are stated.","evidenceIds":["e18"]},{"text":"Last amendment marker of § 4 in the archived consolidated text: the Act of 5 November 2023 (VAT-exempt proof), in force 3 December 2023.","evidenceIds":["e19"]}],"quantities":[{"text":"Threshold: 10% (fall in turnover, production or orders; or share of manual-worker economic unemployment days in all days declared to the RSZ).","evidenceIds":["e1","e2","e3"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Article 77/1, §§ 4 and 5 (amended by the royal decree of 13 December 2015, the Acts of 16 May 2016 and 6 March 2020 and the Act of 5 November 2023, as footnoted in the archived consolidated text updated to 15 June 2026). The King may change the criteria and the reference year by a decree deliberated in the Council of Ministers; no such decree was found in the archive or checked.","Applicable collective agreements were not read. No executable rule; a 10% figure alone does not establish that an undertaking qualifies; empty collections do not imply absence.","LR5 improvement 2026-12-16: All four criteria and the § 5 proof rules are now stated from the archived text; timing added.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-12-03","evidenceIds":["e20"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 77/1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73

- inputSha256: `1e90d014c9fec2cc0ffc816ca5094425453705df9962a87033fd1a0b85f434b0`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-a30d4872bd4f01a2bd77d86d (context), employment-contracts-act-1978-recopy-2026-12/p-51fd8bacc14ff36e18cc996d (cited), employment-contracts-act-1978-recopy-2026-12/p-9f0fabf9dfadb2b93b7fe90e (context), employment-contracts-act-1978-recopy-2026-12/p-afab4b4a0761b5a329647668 (context), employment-contracts-act-1978-recopy-2026-12/p-de9fd65be2fb90befd11ddbb (cited), employment-contracts-act-1978-recopy-2026-12/p-9206c05e2de15eb75ff2a5ee (context), flexi-job-act-2015-11-16/p-769088125754519f89086873 (cited), flexi-job-act-2015-11-16/p-eb26e03cd475b85bf7f22b56 (cited), flexi-job-act-2015-11-16/p-484f8869d57f52545d8fc443 (cited), flexi-job-act-2015-11-16/p-38a6af6c8693b61a41b3aedb (cited), flexi-job-act-2015-11-16/p-aed1b12aafaf41b8b5c4a8df (context), flexi-job-act-2015-11-16/p-7a078f2e8fc904fcd4368fb3 (context), flexi-job-act-2015-11-16/p-303ced4ca7b4752238fddeef (cited), fod-waso-flexi-job-contract/p-fc929c8e20320e1c90ae2658 (context), fod-waso-flexi-job-contract/p-86dc2c61b0175bf32a27557a (cited), fod-waso-flexi-job-contract/p-744127048429e5d3882dfe63 (context), flexi-job-act-2015-11-16/p-aceca4e3bcc3b0310979d3a3 (context), flexi-job-act-2015-11-16/p-c1e140d997c865da3fc9c4f9 (cited), flexi-job-act-2015-11-16/p-c900990aa62751af051ab281 (context), flexi-job-amendment-act-2026-06-28/p-e8c2c4c81462d74c4d919076 (context), flexi-job-amendment-act-2026-06-28/p-0b37c0551110c6976e84df86 (cited), flexi-job-amendment-act-2026-06-28/p-333f981a6e34e58d16610be5 (context), pc124-cao-2026-10-15-flexi-jobs/p-6f96d149865dec9f0607a729 (context), pc124-cao-2026-10-15-flexi-jobs/p-7298866a6eadbe7abb337dc1 (cited), pc124-cao-2026-10-15-flexi-jobs/p-fd31282f00801ccb013ac038 (cited), pc124-cao-2026-10-15-flexi-jobs/p-3b75581616381826aee85d26 (context), pc124-cao-2026-10-15-flexi-jobs/p-8b0f6ed37977fcfbed76c1f2 (cited), pc124-cao-2026-10-15-flexi-jobs/p-d4e3db47c08c1d863046aa36 (cited), pc124-cao-2026-10-15-flexi-jobs/p-9e5fd1d257cf07c94ef1355c (context), pc124-cao-2026-10-15-flexi-jobs/p-b8fbfff853629a0e54116226 (context), pc124-cao-2026-10-15-flexi-jobs/p-43803c41e23c3814476710f5 (cited), pc124-cao-2026-10-15-flexi-jobs/p-f1240f4a203a0decb3b246ad (context), pc124-cao-2026-10-15-flexi-jobs/p-e94e3231a2fd2049aec1685c (cited), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), temporary-work-act-1987/p-5e6dd55c3438e9e5ac0e2235 (context), temporary-work-act-1987/p-d048651c742be8156407bc54 (cited), temporary-work-act-1987/p-3c05ae97a4d6be648e8c1bcb (context), temporary-work-act-1987/p-0bd06f56040565c07efd725f (context), temporary-work-act-1987/p-e04a92885deedab6ceea2b3f (cited), temporary-work-act-1987/p-004a668fe9eaa50f9aba4cb3 (context), employment-contracts-act-1978-recopy-2026-12/p-84cb47c1f964c71563711595 (context), employment-contracts-act-1978-recopy-2026-12/p-1479940fe2896f923ad29af6 (cited), employment-contracts-act-1978-recopy-2026-12/p-35846d3fa7b5fd11dd394afa (context), employment-contracts-act-1978-recopy-2026-12/p-4ae8aa2a281314333f6f349f (context), employment-contracts-act-1978-recopy-2026-12/p-a6120d8e02f04f2b12b849f6 (cited), employment-contracts-act-1978-recopy-2026-12/p-638bf1e82e5e03cc312039c9 (context), employment-contracts-act-1978-recopy-2026-12/p-ff344a3bcaea2f28763e27e1 (context), employment-contracts-act-1978-recopy-2026-12/p-0fba22ef30c84a2e4765b228 (cited), employment-contracts-act-1978-recopy-2026-12/p-dffcaf1c169ee4f877187075 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73","kind":"obligation","title":"Fixed-term or specific-work contracts must be in writing per worker by the start of employment, otherwise open-ended conditions apply (subject to exceptions, such as flexi-job contracts, which may be oral)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-51fd8bacc14ff36e18cc996d","quote":"De arbeidsovereenkomst voor een bepaalde tijd of voor een duidelijk omschreven werk moet voor iedere werknemer afzonderlijk schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop de werknemer in dienst treedt."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-51fd8bacc14ff36e18cc996d","quote":"dan gelden voor deze arbeidsovereenkomst dezelfde voorwaarden als voor de arbeidsovereenkomsten voor onbepaalde tijd."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-51fd8bacc14ff36e18cc996d","quote":"ingevolge een collectieve arbeidsovereenkomst die door de Koning algemeen verbindend is verklaard."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-de9fd65be2fb90befd11ddbb","quote":"Inwerkingtreding : 1 september 1978"},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-51fd8bacc14ff36e18cc996d","quote":"De schriftelijke vaststelling van een overeenkomst voor een bepaalde tijd of voor een duidelijk omschreven werk is niet vereist in de bedrijfstakken en voor de categorieën van werknemers waarvoor die vorm van arbeidsovereenkomst toegestaan is ingevolge een collectieve arbeidsovereenkomst die door de Koning algemeen verbindend is verklaard."},{"id":"e6","sourceId":"flexi-job-act-2015-11-16","passageId":"p-eb26e03cd475b85bf7f22b56","quote":"Art. 8. De flexi-jobarbeidsovereenkomst wordt gesloten voor een bepaalde tijd of voor een duidelijk omschreven werk."},{"id":"e7","sourceId":"flexi-job-act-2015-11-16","passageId":"p-484f8869d57f52545d8fc443","quote":"wordt geregeld door de bepalingen van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten behalve voor wat de bijzondere bepalingen in deze afdeling betreft."},{"id":"e8","sourceId":"flexi-job-act-2015-11-16","passageId":"p-38a6af6c8693b61a41b3aedb","quote":"Art. 10. De flexi-jobarbeidsovereenkomst kan schriftelijk of mondeling worden gesloten."},{"id":"e9","sourceId":"flexi-job-act-2015-11-16","passageId":"p-303ced4ca7b4752238fddeef","quote":"De werknemer en de werkgever sluiten voorafgaandelijk aan de aanvang van de eerste tewerkstelling een raamovereenkomst die ten minste de volgende vermeldingen bevat :"},{"id":"e10","sourceId":"flexi-job-act-2015-11-16","passageId":"p-303ced4ca7b4752238fddeef","quote":"Bij ontstentenis van een raamovereenkomst die voldoet aan de bepalingen van het eerste lid, kan de arbeidsovereenkomst die in dat kader wordt gesloten niet worden beschouwd als een flexi-jobarbeidsovereenkomst."},{"id":"e11","sourceId":"flexi-job-act-2015-11-16","passageId":"p-769088125754519f89086873","quote":"Wanneer de werknemer een uitzendkracht is, moet de in artikel 6 bedoelde raamovereenkomst niet worden opgemaakt. In dat geval worden de in artikel 6 opgesomde vermeldingen opgenomen in de overeenkomst"},{"id":"e12","sourceId":"fod-waso-flexi-job-contract","passageId":"p-86dc2c61b0175bf32a27557a","quote":"Deze overeenkomst moet schriftelijk worden vastgesteld en bepaalde vermeldingen bevatten:"},{"id":"e13","sourceId":"flexi-job-act-2015-11-16","passageId":"p-c1e140d997c865da3fc9c4f9","quote":"Dit hoofdstuk is van toepassing op werknemers en werkgevers die onderworpen zijn aan de wet van 27 juni 1969"},{"id":"e14","sourceId":"flexi-job-amendment-act-2026-06-28","passageId":"p-0b37c0551110c6976e84df86","quote":"Art. 17. Deze wet treedt in werking op 1 juli 2026."},{"id":"e15","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-7298866a6eadbe7abb337dc1","quote":"artikel 1 is uitgesloten voor het uitvoeren op een l'article 1er est exclue pour effectuer, sur un\ntijdelijke of mobiele bouwplaats van chantier temporaire ou mobile, des travaux liés"},{"id":"e16","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-fd31282f00801ccb013ac038","quote":"gehouden is een basisveiligheidsopleiding te"},{"id":"e17","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-8b0f6ed37977fcfbed76c1f2","quote":"artikel 3, 1e lid mogen gepensioneerden onder"},{"id":"e18","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-d4e3db47c08c1d863046aa36","quote":"voldoen aan de voorwaarden betreffende de relatives à la formation de base en sécurité"},{"id":"e19","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-43803c41e23c3814476710f5","quote":"Ze treedt in werking op 1juli 2026 en verstrijkt op entre en vigueur le 1er juillet 2026 et expire le 30\n30juni 2027. juin 2027."},{"id":"e20","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-e94e3231a2fd2049aec1685c","quote":"komst van 16juli 2026 betreffende de flexi-jobs"},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e22","sourceId":"temporary-work-act-1987","passageId":"p-d048651c742be8156407bc54","quote":"Bij ontstentenis van een geschrift overeenkomstig het eerste en tweede lid, gelden voor deze overeenkomst uitsluitend de regels inzake de voor onbepaalde tijd gesloten arbeidsovereenkomsten. In dat geval kan de werknemer echter binnen zeven dagen na de indiensttreding zonder opzegging noch vergoeding een einde maken aan de overeenkomst."},{"id":"e23","sourceId":"temporary-work-act-1987","passageId":"p-e04a92885deedab6ceea2b3f","quote":"In dat geval kan de uitzendkracht echter binnen zeven dagen na de indiensttreding, zonder opzegging noch vergoeding, een einde maken aan de overeenkomst.\nHet vorige lid is evenwel niet van toepassing wanneer de volgende voorwaarden cumulatief vervuld zijn:"},{"id":"e24","sourceId":"temporary-work-act-1987","passageId":"p-e04a92885deedab6ceea2b3f","quote":"het uitzendbureau heeft voorafgaand aan de indiensttreding een ontwerp van elektronische arbeidsovereenkomst ter ondertekening toegezonden aan de uitzendkracht"},{"id":"e25","sourceId":"temporary-work-act-1987","passageId":"p-e04a92885deedab6ceea2b3f","quote":"de uitzendkracht heeft zijn arbeidsprestaties bij de gebruiker aangevat op het tijdstip zoals bepaald in het ontwerp van arbeidsovereenkomst"},{"id":"e26","sourceId":"temporary-work-act-1987","passageId":"p-e04a92885deedab6ceea2b3f","quote":"het uitzendbureau heeft de indiensttreding van de uitzendkracht aangegeven"},{"id":"e27","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1479940fe2896f923ad29af6","quote":"moet voor ieder student afzonderlijk schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop hij in dienst treedt."},{"id":"e28","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a6120d8e02f04f2b12b849f6","quote":"dan gelden voor de werkgever inzake deze overeenkomst dezelfde voorwaarden als voor de arbeidsovereenkomst voor onbepaalde tijd"},{"id":"e29","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-0fba22ef30c84a2e4765b228","quote":"De reden, de identiteit van de vervangen werknemer(s) en de voorwaarden van die indienstneming moeten schriftelijk voor elke werknemer afzonderlijk worden vastgesteld uiterlijk op het tijdstip waarop deze werknemer in dienst treedt."}],"actor":{"text":"Employer concluding a fixed-term or clearly defined work contract.","evidenceIds":["e1"]},"action":{"text":"Must record it in writing for each worker individually, subject to the exceptions below.","evidenceIds":["e1"]},"conditions":[{"text":"Without such writing, and subject to the exceptions below, the contract is subject to the same conditions as an open-ended contract.","evidenceIds":["e2"]}],"exceptions":[{"text":"No writing is required in the sectors and for the categories of workers for which this form of employment contract is permitted under a collective agreement declared generally binding by the King; the agreement itself need not mention an exemption from writing.","evidenceIds":["e3","e5"]},{"text":"Flexi-job contracts (Act of 16 November 2015, arts. 6 to 10): they are always concluded for a fixed term or clearly defined work, but may be concluded in writing or orally, provided that a framework agreement with the mandatory particulars was concluded before the first employment (in writing according to the federal employment service, guidance; for an agency worker the particulars stand in the agency contract). Without it the contract is not a flexi-job contract and the general rule applies. In joint committee 124 flexi-jobs are open in principle since 1 July 2026. The sector agreement of 15 October 2026 (202768/CO/124, from 1 July 2026 to 30 June 2027, replacing that of 16 July 2026) excludes them for work on temporary or mobile construction sites to realise the structure for which the employer must provide basic safety training, except for pensioners who meet the basic safety training conditions (arts. 3, 4 and 8). No royal decree on that exclusion or making the agreement generally binding is archived; without one it binds the signatory organisations and their member employers (Act of 5 December 1968, art. 19).","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21"]},{"text":"Contracts for temporary work and agency work (Act of 24 July 1987, arts. 4 and 8): these must also be in writing by the start, failing which only the rules on open-ended contracts apply, but the worker may then end the contract within seven days of starting without notice or compensation. For agency work this sanction does not apply where the agency sent an electronic draft for signature before the start and the worker did not sign it in time, but started work at the user at the time stated in the draft and the agency declared the employment to social security at the latest at that moment (see lk-3d5fe835-508b-4c6f-b068-1dd0a3313a18).","evidenceIds":["e22","e23","e24","e25","e26"]},{"text":"Student contracts and replacement contracts have their own writing rules. For a student the open-ended conditions bind the employer only, and they also apply where the writing lacks the start and end dates or the work schedule (arts. 123 and 126; see lk-ff95a101-97b7-423b-ac4e-0a917e9acce0 and lk-de593022-dac8-4286-97ca-44c8d7b64efb). A replacement contract must also state the reason and the identity of the replaced worker (art. 11ter; see lk-4a87503f-a2c6-45c5-a806-049693287cd9).","evidenceIds":["e27","e28","e29"]}],"timing":[{"text":"At the latest when the worker enters service.","evidenceIds":["e1"]}],"limitations":["Research package rq-db5a08697a82ca50b51bb98d1b9cf0a0; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted.","No generally binding PC 124 agreement that permits this form of contract for particular categories of workers, and so removes the writing requirement, was found in the archive. Agreement 85650/CO/124 of 13 September 2007 on fixed-term and replacement contracts governs only seniority and the trial period (see lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1).","No executable rule; empty collections do not imply absence.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1978-09-01","evidenceIds":["e4"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 9."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-ba57cc98-1ef1-48df-97cb-13456a40cb43

- inputSha256: `88fb6d7b56493ac0e0dbaea89dbcef91234ac536951dee317b385286e335165b`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-5ec1a0b5eefe1f42daa5e418 (cited), employment-contracts-act-1978-recopy-2026-12/p-40b36279f31fd66a70b8f8a0 (cited), employment-contracts-act-1978-recopy-2026-12/p-935468092eba26ee8973c77b (cited), employment-contracts-act-1978-recopy-2026-12/p-d3fd3e69f84d33af01320aa9 (context), unified-status-act-2013-12-26/p-47141779587a13949be5ac3f (context), unified-status-act-2013-12-26/p-410555a40393beaa1a6aa1c1 (cited), unified-status-act-2013-12-26/p-03bcdd9e4ff062efd4da28e8 (context), unified-status-act-2013-12-26/p-47f88950b4c8709eaa6e7471 (context), unified-status-act-2013-12-26/p-3f64f6b79eb92a3933d93278 (cited), unified-status-act-2013-12-26/p-17be64f789f9aa7b9e503d9c (context), employment-contracts-act-1978-recopy-2026-12/p-ee8b2d0f85d835fb8bffbe51 (context), fod-waso-employment-contracts-amounts-2026-01-01/p-9fbb45708a37779d4e2f3352 (context), fod-waso-employment-contracts-amounts-2026-01-01/p-bd059509e72943d64bc8bb43 (cited), fod-waso-employment-contracts-amounts-2026-01-01/p-fc6f20bdce0ba7469bbdaf17 (context), employment-contracts-act-1978-recopy-2026-12/p-045c7c94a290f9f00d18b0c7 (context), employment-contracts-act-1978-recopy-2026-12/p-3efe4ea3dd606134099805c9 (cited), employment-contracts-act-1978-recopy-2026-12/p-f0f3a4fa988681b7b50f1bcc (context), pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06/p-5460b4850f86f3cada92aa4b (context), pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06/p-6f9764cc80371f7c767812fc (cited), pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06/p-0206dbd04986d6b0f2093e0f (cited), pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06/p-e96b99a6a9c5f01cb2632fb3 (context), pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06/p-e0b889600dfee82182a9b3c7 (context), pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06/p-25050c81814fcd11fbd2fb7b (cited), pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06/p-e7e33f61a660db31b622df1e (context), pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06/p-213e2bf76e10fa93ffd2f6e3 (cited), pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06/p-1e12845a83616471d792d1b4 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-92a00f778fd0a8e5a16bcb0a (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-3874b65e820b4486bed8247a (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-5b2d817a0ef729f2b1a03ed0 (context), work-transparency-directive-transposition-act-2022-10-07/p-d3499167eab41b78da56f173 (context), work-transparency-directive-transposition-act-2022-10-07/p-5586e368a5e669841a6ef211 (cited), work-transparency-directive-transposition-act-2022-10-07/p-b81dc7cad52b4da4f61a9c44 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-29cb04cc16e9964cbf6c29ff (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-c2b02aba753f12e84d37f0ee (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-68b43383ad0fca03262c0083 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ba57cc98-1ef1-48df-97cb-13456a40cb43","kind":"threshold","title":"Training repayment clause limits: at most three years, 80/50/20% by departure third, capped at 30% of annual pay; no effect in early or employer-caused terminations; subject to exceptions, including for lorry drivers' code 95 training in joint committee 124","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-40b36279f31fd66a70b8f8a0","quote":"De geldingsduur van het scholingsbeding mag niet meer dan drie jaar bedragen"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-40b36279f31fd66a70b8f8a0","quote":"- 80 % van de vormingskost ingeval van vertrek van de werknemer voor 1/3 van de overeengekomen periode;"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-40b36279f31fd66a70b8f8a0","quote":"- 50 % van de vormingskost ingeval van vertrek van de werknemer tussen 1/3 en uiterlijk 2/3 van de overeengekomen periode;"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-40b36279f31fd66a70b8f8a0","quote":"- 20 % van de vormingskost ingeval van vertrek van de werknemer na 2/3 van de overeengekomen periode."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-40b36279f31fd66a70b8f8a0","quote":"In elk geval mag dit bedrag nooit meer dan 30 % van het jaarlijks loon van de werknemer bedragen."},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-40b36279f31fd66a70b8f8a0","quote":"gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst"},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-40b36279f31fd66a70b8f8a0","quote":"hetzij na deze periode door de werkgever zonder dringende reden, of door de werknemer omwille van een dringende reden."},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-40b36279f31fd66a70b8f8a0","quote":"kunnen niet het voorwerp uitmaken van een scholingsbeding."},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-40b36279f31fd66a70b8f8a0","quote":"het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.221 EUR"},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-40b36279f31fd66a70b8f8a0","quote":"Het scholingsbeding heeft geen uitwerking wanneer de arbeidsovereenkomst wordt beëindigd in het kader van een herstructurering"},{"id":"e11","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-935468092eba26ee8973c77b","quote":"<W 2022-10-07/09, art. 22, 105; Inwerkingtreding : 10-11-2022>"},{"id":"e12","sourceId":"unified-status-act-2013-12-26","passageId":"p-410555a40393beaa1a6aa1c1","quote":"De artikelen 13, 18 tot 20, 22 en 74 zijn van toepassing op de arbeidsovereenkomsten waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf 1 januari 2014."},{"id":"e13","sourceId":"unified-status-act-2013-12-26","passageId":"p-3f64f6b79eb92a3933d93278","quote":"In artikel 22bis, § 6, eerste lid, van dezelfde wet"},{"id":"e14","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5ec1a0b5eefe1f42daa5e418","quote":"Het scholingsbeding wordt geacht onbestaande te zijn :\n- wanneer het jaarloon 16 100 euro niet overschrijdt;\n- wanneer het niet gaat om een specifieke vorming die toelaat om nieuwe professionele competenties te verwerven die desgevallend ook buiten de onderneming kunnen gevaloriseerd worden;\n[3 - wanneer de aan de werknemer gegeven vorming voortvloeit uit een wettelijke of reglementaire bepaling om het beroep waarvoor de werknemer werd aangeworven uit te oefenen;\n- wanneer de vorming geen duur van 80 uren bereikt of een waarde gelijk aan het dubbel van het gemiddeld minimum maandinkomen"},{"id":"e15","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-40b36279f31fd66a70b8f8a0","quote":"De voorwaarden in paragraaf 4, eerste en derde gedachtestreepje, zijn niet van toepassing]4 indien het scholingsbeding betrekking heeft op een opleiding voor een beroep dat of een functie die voorkomt op de lijsten van knelpuntberoepen of moeilijk in te vullen functies van de Gewesten."},{"id":"e16","sourceId":"fod-waso-employment-contracts-amounts-2026-01-01","passageId":"p-bd059509e72943d64bc8bb43","quote":"De nieuwe bedragen op 01/01/2026 zijn:\n44.447 euro,"},{"id":"e17","sourceId":"fod-waso-employment-contracts-amounts-2026-01-01","passageId":"p-bd059509e72943d64bc8bb43","quote":"de modaliteiten inzake toepassing van het scholingsbeding."},{"id":"e18","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3efe4ea3dd606134099805c9","quote":"[1 de loonbedragen bepaald bij de artikelen 22bis, [3 29,]3 [2 65, 69, 86 en 104]2 ]1)"},{"id":"e19","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3efe4ea3dd606134099805c9","quote":"Zij treden in werking op 1 januari van het jaar dat volgt op dat van hun aanpassing."},{"id":"e20","sourceId":"pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06","passageId":"p-6f9764cc80371f7c767812fc","quote":"Art. 7bis. De opleidingskosten, verplaatsingskosten, examenkosten"},{"id":"e21","sourceId":"pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06","passageId":"p-6f9764cc80371f7c767812fc","quote":"opleidingen van vakbekwaamheid chauffeurs (code 95), moeten gedra-"},{"id":"e22","sourceId":"pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06","passageId":"p-6f9764cc80371f7c767812fc","quote":"gen worden door de werkgever."},{"id":"e23","sourceId":"pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06","passageId":"p-0206dbd04986d6b0f2093e0f","quote":"Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op"},{"id":"e24","sourceId":"pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06","passageId":"p-0206dbd04986d6b0f2093e0f","quote":"1 september 2019."},{"id":"e25","sourceId":"pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06","passageId":"p-25050c81814fcd11fbd2fb7b","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e26","sourceId":"pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06","passageId":"p-213e2bf76e10fa93ffd2f6e3","quote":"BELGISCH STAATSBLAD — 13.05.2020 — MONITEUR BELGE"},{"id":"e27","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e28","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-3874b65e820b4486bed8247a","quote":"kost (pro rata temporis) terug te betalen."},{"id":"e29","sourceId":"work-transparency-directive-transposition-act-2022-10-07","passageId":"p-5586e368a5e669841a6ef211","quote":"De werkgever moet kosteloos aan zijn werknemer de opleidingen aanbieden wanneer die noodzakelijk zijn voor de werknemer om het werk waarvoor hij is aangeworven, uit te voeren en wanneer die moeten worden verstrekt door de werkgever in toepassing van een wettelijke regeling of een collectieve arbeidsovereenkomst"},{"id":"e30","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-c2b02aba753f12e84d37f0ee","quote":"dient de arbeider deze kosten terug te betalen indien hij tijdens het jaar"},{"id":"e31","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"},{"id":"e32","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5ec1a0b5eefe1f42daa5e418","quote":"algemeen verbindend verklaard door de Koning kunnen bepaalde"}],"actor":{"text":"Employer relying on a training repayment clause.","evidenceIds":["e1"]},"action":{"text":"May claim repayment only within the statutory limits and subject to the exceptions below.","evidenceIds":["e2","e3","e4","e5"]},"exceptions":[{"text":"The clause is deemed not to exist, so nothing can be claimed (art. 22bis, § 4), where annual pay does not exceed the indexed threshold; where the training is not a specific training giving new professional skills that can also be used outside the undertaking; where the training follows from a legal or regulatory provision for exercising the occupation for which the employee was hired; or where the training reaches neither 80 hours nor a value of twice the average minimum monthly income (reaching one of the two is enough). The first and third cases do not apply to training for an occupation or function on the regional lists of shortage occupations or hard-to-fill functions (§ 8).","evidenceIds":["e14","e15"]},{"text":"No effect if the contract ends in the first six months, after that by the employer without urgent reason or by the employee for urgent reason, or in a restructuring; trainings under art. 21 of the Act of 7 October 2022 (mandatory training) cannot be covered.","evidenceIds":["e6","e7","e8","e10"]},{"text":"Joint committee 124, drivers: the training, travel, examination and administrative costs of the training and further training for the professional competence of drivers (code 95) must be borne by the employer (agreement 123026/CO/124 of 12 June 2014, art. 7bis, inserted by agreement 155211/CO/124 of 30 September 2019; generally binding by the royal decree of 6 March 2020, Gazette of 13 May 2020, from 1 September 2019). Unlike art. 7 of that agreement on the tachograph card, art. 7bis provides for no repayment when the worker leaves. Read in this way these costs cannot be claimed back under a training clause, even where driver is on a regional list of shortage occupations; art. 7bis does not itself mention art. 22bis. The exclusion of training that the employer must provide free of charge under a statutory rule or a collective agreement (art. 22bis, § 9; Act of 7 October 2022, art. 21) can lead to the same result.","evidenceIds":["e20","e21","e22","e23","e24","e25","e26","e27","e28","e29"]},{"text":"Joint committee 124, certificate of acquired competences or VCA attestation: art. 59 of agreement 181689/CO/124 of 26 June 2023 (until 31 December 2026) makes the worker repay the whole cost on leaving voluntarily or being dismissed for serious cause within one year. Whether that repayment is limited by art. 22bis is unresolved (see lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07).","evidenceIds":["e30","e31"]},{"text":"A generally binding joint-committee agreement may exclude categories of workers or training from the training clause altogether (art. 22bis, § 1, second paragraph).","evidenceIds":["e32"]}],"timing":[{"text":"Clause term at most three years.","evidenceIds":["e1"]}],"quantities":[{"text":"Repayment cap: 80% (leaving before 1/3), 50% (1/3 to 2/3), 20% (after 2/3) of training cost; never above 30% of annual pay. The clause exists only where annual pay exceeds the § 4 threshold (EUR 16,100 base amount, indexed each 1 January; for shortage occupations, see the exceptions): EUR 44,447 from 1 January 2026 according to the federal employment service (FOD WASO; official information, not law). The last amount in the archived text of the Act itself is EUR 33,221, from 1 January 2016.","evidenceIds":["e2","e3","e4","e5","e9","e16","e17","e18","e19"]}],"limitations":["Research package rq-5a14abf0831c6c1f48774f3c820fd756; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted.","Threshold of § 4: the FOD WASO page does not say which amount belongs to which article; that EUR 44,447 is the indexed amount of EUR 16,100 follows from the size of the amounts and from the single indexation rule of art. 131. Reported by secondary sources, not verified in the archive: payroll service providers (websites checked on 24 December 2026) state EUR 45,692 from 1 January 2027, citing the Belgian Official Gazette of 30 November 2026.","No executable rule; empty collections do not imply absence.","Last case of § 4: the text reads 'geen duur van 80 uren bereikt of een waarde gelijk aan het dubbel van het gemiddeld minimum maandinkomen'. It is read here as 'neither ... nor'. The FOD WASO page on the training clause (website checked on 24 December 2026, not archived) reads it in the same way and gives EUR 4,467.22 as twice the average minimum monthly income from 1 July 2026. The form and contents of the clause (§§ 2 and 3) are stated in lk-c18c5e9e-272b-4bf7-8226-f8cbd3de1798.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-10","evidenceIds":["e11","e12","e13"],"note":"Start of the full wording quoted in this record; the latest change is the exclusion of mandatory training (Act of 7 October 2022, art. 22). The rule that the clause has no effect in the first six months applies only to contracts whose performance starts from 1 January 2014 (Act of 26 December 2013, arts. 13 and 112). An earlier wording applied before these dates."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c18c5e9e-272b-4bf7-8226-f8cbd3de1798

- inputSha256: `27b4177625a11960d425b22236c775dfd209e09410358c039281c0c1e27ebeed`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-ee8b2d0f85d835fb8bffbe51 (context), employment-contracts-act-1978-recopy-2026-12/p-5ec1a0b5eefe1f42daa5e418 (cited), employment-contracts-act-1978-recopy-2026-12/p-40b36279f31fd66a70b8f8a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c18c5e9e-272b-4bf7-8226-f8cbd3de1798","kind":"obligation","title":"Training repayment clause: written per worker by start of training, open-ended contracts only, with mandatory contents","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5ec1a0b5eefe1f42daa5e418","quote":"Onder scholingsbeding wordt verstaan het beding waarbij de werknemer"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5ec1a0b5eefe1f42daa5e418","quote":"Op straffe van nietigheid moet het beding schriftelijk worden vastgesteld, voor elke werknemer afzonderlijk ten laatste op het moment waarop de door het betrokken beding beoogde vorming een aanvang neemt."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5ec1a0b5eefe1f42daa5e418","quote":"Het kan enkel worden bepaald in het kader van een arbeidsovereenkomst gesloten voor onbepaalde duur."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5ec1a0b5eefe1f42daa5e418","quote":"een omschrijving van de overeengekomen vorming, de duur van de vorming en de plaats waar de vorming zal doorgaan;"},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5ec1a0b5eefe1f42daa5e418","quote":"kunnen bepaalde categorieën van werknemers en/of vormingen worden uitgesloten van de toepassing van het scholingsbeding."},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5ec1a0b5eefe1f42daa5e418","quote":"<Ingevoegd bij W 2006-12-27/32, art. 179; Inwerkingtreding : 07-01-2007>"}],"actor":{"text":"Employer and employee agreeing that the employee repays part of employer-paid training if leaving early.","evidenceIds":["e1"]},"action":{"text":"Must set the clause in writing per worker, on pain of nullity, stating the training, its duration and place, its cost, the start date and term of the clause, and the degressive repayment amount.","evidenceIds":["e2","e4"]},"conditions":[{"text":"Only within an open-ended employment contract.","evidenceIds":["e3"]}],"exceptions":[{"text":"A generally binding joint-committee agreement may exclude categories of workers or trainings.","evidenceIds":["e5"]}],"timing":[{"text":"At the latest when the training starts.","evidenceIds":["e2"]}],"limitations":["Research package rq-db5a08697a82ca50b51bb98d1b9cf0a0; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted.","Limits and cases without effect (§§ 4-9) are in passage p-a31121073cf382246b87969b (separate proposition). The income threshold of § 4 is shown in the archive only through indexation notes.","No executable rule; empty collections do not imply absence.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-01-07","evidenceIds":["e6"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 22bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff

- inputSha256: `cf5bdf008b7dda87959f78037af9e21352588c761f8eaf40075d022302b91bd5`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-b347b80d5d4aa0bf68482a0f (context), employment-contracts-act-1978-recopy-2026-12/p-3ab0087e69161397c2035a5f (cited), employment-contracts-act-1978-recopy-2026-12/p-3059d93f15fd968f86804121 (cited), employment-contracts-act-1978-recopy-2026-12/p-3be9e4e8ed77da626ecc1883 (context), nar-cao-109-dismissal-reasons/p-36859db499de89a68ad1d5b2 (context), nar-cao-109-dismissal-reasons/p-208e795a7c32474db21f15f4 (cited), nar-cao-109-dismissal-reasons/p-d39da17e794af514572cdda7 (context), nar-cao-109-dismissal-reasons/p-840ed908412a804d28794948 (context), nar-cao-109-dismissal-reasons/p-ae65c5808c6452481b27a4c6 (cited), nar-cao-109-dismissal-reasons/p-b73a39b9a5b6a5a186d632b4 (context), nar-cao-109-dismissal-reasons/p-a509baabd1c7420ec511d431 (context), nar-cao-109-dismissal-reasons/p-98689c7ea4e988a7caf6f0fe (cited), nar-cao-109-dismissal-reasons/p-8f5afe53e5d2c9cdd3e3ae91 (cited), unified-status-act-2013-12-26/p-6efb3adcc3ce869b178623ed (context), unified-status-act-2013-12-26/p-e82ddfc15d8441bdd1e2682b (cited), unified-status-act-2013-12-26/p-4c027d84e4578f15233aa089 (context), nar-cao-109-binding-royal-decree-2014/p-3a24d59f036d073436036dac (cited), nar-cao-109-binding-royal-decree-2014/p-da3b5e1e460203e411b387e7 (context), nar-cao-109-binding-royal-decree-2014/p-f2cb1514f2744d57181fc38c (cited), nar-cao-109-binding-royal-decree-2014/p-2ca2aaa81c304d77a957baaa (context), nar-cao-109-binding-royal-decree-2014/p-98c9e184f691e891dd0e6460 (context), nar-cao-109-binding-royal-decree-2014/p-a2dab88958050437ee185623 (cited), nar-cao-109-binding-royal-decree-2014/p-0e566c6a583f800a6c8993a7 (context), nar-cao-109-binding-royal-decree-2014/p-441fd2be0a1b3982a1d9788c (cited), nar-cao-109-binding-royal-decree-2014/p-90f332eff092f6f8dafae858 (context), nar-cao-109-binding-royal-decree-2014/p-6696a03341862c57c3549c1a (context), nar-cao-109-binding-royal-decree-2014/p-1b854b9991a4b249d511fe95 (cited), unified-status-act-2013-12-26/p-4d493570f69d3307b88bc988 (context), unified-status-act-2013-12-26/p-550aad9ed9b25c6984267dea (cited), unified-status-act-2013-12-26/p-c9cd0a92de19154975e37885 (cited), unified-status-act-2013-12-26/p-68cf02870ed91a1991a423aa (cited), unified-status-act-2013-12-26/p-2185028e0bced4241a3cb164 (context), unified-status-act-2013-12-26/p-edf99391c00c44c565054b5d (context), unified-status-act-2013-12-26/p-5c4a9b47f4d1d138bbea1eca (cited), unified-status-act-2013-12-26/p-47141779587a13949be5ac3f (context), constitutional-court-2015-116/p-88779b5e1217cd4d5e8ce74d (context), constitutional-court-2015-116/p-3041e85f02dd30bae228e576 (cited), constitutional-court-2015-116/p-32179704e45a5f775762fa7c (context), constitutional-court-2015-116/p-4b1ccc6a444fcf524d21d737 (cited), constitutional-court-2015-116/p-244a23eedb0ee4a2d1f06acf (context), constitutional-court-2015-116/p-b755c158de6423e079a6d212 (cited), constitutional-court-2015-116/p-e088739f40863104e812e940 (cited), constitutional-court-2015-116/p-04f2eac140e5506cc09c02e7 (context), constitutional-court-2015-116/p-ccad7cc2c821ba34e3fa8dcd (context), pc124-notice-periods-royal-decree-2012-12-10/p-1e057708ac0fd05e2eec56ea (context), pc124-notice-periods-royal-decree-2012-12-10/p-676732458d29506b6de052a1 (cited), pc124-notice-periods-royal-decree-2012-12-10/p-7c5f1fb00b86ec934fb4eb8d (context), pc124-notice-periods-royal-decree-2012-12-10/p-f06ab04bd63ccfcf82a88f9c (context), pc124-notice-periods-royal-decree-2012-12-10/p-e8d4f85cd8962edc7235f595 (cited), pc124-notice-periods-royal-decree-2012-12-10/p-af5aa594a086e68e700c36ca (context), pc124-notice-periods-royal-decree-2012-12-10/p-992ffe177a4a1bda34ca0446 (context), pc124-notice-periods-royal-decree-2012-12-10/p-29227defb532b364e6fda99e (cited), pc124-notice-periods-royal-decree-2012-12-10/p-2b23f06e9cb8cb77e06104d2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff","kind":"financial","title":"Arbitrary dismissal of a blue-collar worker: six months' wage, burden of proof on employer (art. 63; art. 63 itself no longer applies from 1 April 2014 under art. 38 of the Act of 26 December 2013 and NLC agreement no. 109, made binding by royal decree of 9 March 2014; art. 11 of the agreement kept the same rule for workers with a temporarily shortened notice under art. 70 § 1 of that Act until 31 December 2015 and for workers with a structurally shortened notice under its art. 70 § 4, which was annulled with effects until 31 December 2017)","jurisdiction":"BE","evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3ab0087e69161397c2035a5f","quote":"het ontslag van een werkman die is aangeworven voor een onbepaalde tijd, om redenen die geen verband houden met de geschiktheid of het gedrag van de werkman of die niet berusten op de noodwendigheden inzake de werking van de onderneming, de instelling of de dienst."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3ab0087e69161397c2035a5f","quote":"Bij betwisting behoort het aan de werkgever het bewijs te leveren van de voor het ontslag ingeroepen redenen."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3ab0087e69161397c2035a5f","quote":"een vergoeding moeten betalen die overeenstemt met het loon van zes maanden, behalve indien een andere vergoeding is vastgesteld door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3059d93f15fd968f86804121","quote":"1° voor wat betreft de werkgevers die onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités vallen en hun werknemers, vanaf de inwerkingtreding van een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad"},{"id":"e5","sourceId":"nar-cao-109-dismissal-reasons","passageId":"p-208e795a7c32474db21f15f4","quote":"wet van 3 juli 1978 met betrekking tot de willekeurige afdanking, dat alleen voor de werklieden gold, zal hier-"},{"id":"e6","sourceId":"nar-cao-109-dismissal-reasons","passageId":"p-208e795a7c32474db21f15f4","quote":"verkorte opzegging van toepassing is in het kader van artikel 70, § 4 van de wet van 26 december 2013, blijft de"},{"id":"e7","sourceId":"nar-cao-109-dismissal-reasons","passageId":"p-208e795a7c32474db21f15f4","quote":"inhoud van artikel 63 van de wet van 3 juli 1978 verder gelden."},{"id":"e8","sourceId":"nar-cao-109-dismissal-reasons","passageId":"p-ae65c5808c6452481b27a4c6","quote":"alleen hoofdstuk V van deze collectieve arbeidsovereenkomst van toepassing."},{"id":"e9","sourceId":"nar-cao-109-dismissal-reasons","passageId":"p-ae65c5808c6452481b27a4c6","quote":"70, § 1 van de wet van 26 december 2013 is tot 31 december 2015 alleen hoofdstuk V van deze collectie-"},{"id":"e10","sourceId":"nar-cao-109-dismissal-reasons","passageId":"p-98689c7ea4e988a7caf6f0fe","quote":"overeenstemt met het loon van 6 maanden, behalve indien een andere vergoeding is vastgesteld door een door de"},{"id":"e11","sourceId":"nar-cao-109-dismissal-reasons","passageId":"p-98689c7ea4e988a7caf6f0fe","quote":"Bij betwisting behoort het aan de werkgever het bewijs te leveren van de voor het ontslag ingeroepen redenen."},{"id":"e12","sourceId":"nar-cao-109-dismissal-reasons","passageId":"p-8f5afe53e5d2c9cdd3e3ae91","quote":"Deze collectieve arbeidsovereenkomst wordt gesloten voor onbepaalde duur. Zij treedt in werking op 1 april"},{"id":"e13","sourceId":"nar-cao-109-dismissal-reasons","passageId":"p-8f5afe53e5d2c9cdd3e3ae91","quote":"2014 voor de ontslagen gegeven of betekend vanaf die datum."},{"id":"e14","sourceId":"nar-cao-109-dismissal-reasons","passageId":"p-8f5afe53e5d2c9cdd3e3ae91","quote":"paritaire comités, vraagt de Nationale Arbeidsraad dat deze overeenkomst bij koninklijk besluit algemeen ver-"},{"id":"e15","sourceId":"unified-status-act-2013-12-26","passageId":"p-e82ddfc15d8441bdd1e2682b","quote":"Artikel 63 van dezelfde wet, gewijzigd bij de wet van 22 januari 1985 en het koninklijk besluit van 21 mei 1991, houdt op van toepassing te zijn :"},{"id":"e16","sourceId":"unified-status-act-2013-12-26","passageId":"p-e82ddfc15d8441bdd1e2682b","quote":"vanaf de inwerkingtreding van een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad, algemeen verbindend verklaard door de Koning, betreffende de motivering van het ontslag door de werkgever;"},{"id":"e17","sourceId":"nar-cao-109-binding-royal-decree-2014","passageId":"p-3a24d59f036d073436036dac","quote":"9 MAART 2014. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e18","sourceId":"nar-cao-109-binding-royal-decree-2014","passageId":"p-f2cb1514f2744d57181fc38c","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e19","sourceId":"nar-cao-109-binding-royal-decree-2014","passageId":"p-f2cb1514f2744d57181fc38c","quote":"overgenomen collectieve arbeidsovereenkomst nr. 109 van"},{"id":"e20","sourceId":"nar-cao-109-binding-royal-decree-2014","passageId":"p-3a24d59f036d073436036dac","quote":"BELGISCH STAATSBLAD — 20.03.2014 − Ed. 2 — MONITEUR BELGE"},{"id":"e21","sourceId":"nar-cao-109-binding-royal-decree-2014","passageId":"p-a2dab88958050437ee185623","quote":"onbepaalde duur. Zij treedt in werking op 1 april 2014 voor de"},{"id":"e22","sourceId":"nar-cao-109-binding-royal-decree-2014","passageId":"p-441fd2be0a1b3982a1d9788c","quote":"§ 5. Voor de werknemers waarvoor structureel een verkorte opzeg-"},{"id":"e23","sourceId":"nar-cao-109-binding-royal-decree-2014","passageId":"p-441fd2be0a1b3982a1d9788c","quote":"carenzdag en begeleidende maatregelen is alleen hoofdstuk V van deze"},{"id":"e24","sourceId":"nar-cao-109-binding-royal-decree-2014","passageId":"p-1b854b9991a4b249d511fe95","quote":"Art. 11. Voor de bij artikel 2, § 5, bedoelde werknemers waarop dit"},{"id":"e25","sourceId":"unified-status-act-2013-12-26","passageId":"p-550aad9ed9b25c6984267dea","quote":"In afwijking van paragraaf 1, zijn de opzeggingstermijnen bepaald in paragraaf 2 van toepassing, op de werkgevers en de werknemers, indien cumulatief aan de volgende voorwaarden is voldaan :"},{"id":"e26","sourceId":"unified-status-act-2013-12-26","passageId":"p-c9cd0a92de19154975e37885","quote":"de opzeggingstermijn werd op 31 december 2013 vastgesteld door de Koning op basis van de artikelen 61 of 65/3,"},{"id":"e27","sourceId":"unified-status-act-2013-12-26","passageId":"p-c9cd0a92de19154975e37885","quote":"de werknemer heeft geen vaste plaats van tewerkstelling;"},{"id":"e28","sourceId":"unified-status-act-2013-12-26","passageId":"p-c9cd0a92de19154975e37885","quote":"de werknemer voert gewoonlijk op tijdelijke en mobiele werkplaatsen"},{"id":"e29","sourceId":"unified-status-act-2013-12-26","passageId":"p-c9cd0a92de19154975e37885","quote":"h) bouwwerken;"},{"id":"e30","sourceId":"unified-status-act-2013-12-26","passageId":"p-68cf02870ed91a1991a423aa","quote":"bij arrest nr 116/2015 van 17-09-2015"},{"id":"e31","sourceId":"unified-status-act-2013-12-26","passageId":"p-68cf02870ed91a1991a423aa","quote":"handhaaft de gevolgen van de vernietigde bepalingen tot 31 december 2017"},{"id":"e32","sourceId":"unified-status-act-2013-12-26","passageId":"p-550aad9ed9b25c6984267dea","quote":"voor de opzeggingen ter kennis gebracht tussen 1 januari 2014 en 31 december 2017"},{"id":"e33","sourceId":"unified-status-act-2013-12-26","passageId":"p-5c4a9b47f4d1d138bbea1eca","quote":"Deze wet treedt in werking op 1 januari 2014, met uitzondering van artikel 96"},{"id":"e34","sourceId":"constitutional-court-2015-116","passageId":"p-3041e85f02dd30bae228e576","quote":"- vernietigt artikel 70, § 4, van de wet van 26 december 2013 betreffende de invoering"},{"id":"e35","sourceId":"constitutional-court-2015-116","passageId":"p-3041e85f02dd30bae228e576","quote":"- vernietigt in artikel 97 van dezelfde wet, het lid « De werknemer op wie artikel 70 van"},{"id":"e36","sourceId":"constitutional-court-2015-116","passageId":"p-3041e85f02dd30bae228e576","quote":"- handhaaft de gevolgen van de vernietigde bepalingen tot 31 december 2017."},{"id":"e37","sourceId":"constitutional-court-2015-116","passageId":"p-4b1ccc6a444fcf524d21d737","quote":"B.19. De gevolgen van het vernietigde artikel 70, § 4, moeten derhalve tot uiterlijk\n31 december 2017 worden gehandhaafd."},{"id":"e38","sourceId":"constitutional-court-2015-116","passageId":"p-e088739f40863104e812e940","quote":"Voor de arbeiders die ressorteerden uit de bouwsector (paritair comité nr. 124) waren er\ndus op 31 december 2013 opzeggingstermijnen die lager waren dan die welke zijn vastgesteld\nbij artikel 70, § 2, van de Wet Eenheidsstatuut."},{"id":"e39","sourceId":"constitutional-court-2015-116","passageId":"p-b755c158de6423e079a6d212","quote":"Bij koninklijk besluit van 10 december 2012 « tot vaststelling van de"},{"id":"e40","sourceId":"pc124-notice-periods-royal-decree-2012-12-10","passageId":"p-676732458d29506b6de052a1","quote":"10 DECEMBER 2012. - Koninklijk besluit tot vaststelling van de opzeggingstermijnen voor de werklieden, waarop artikel 65/1 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten van toepassing is, van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren (PC 124)"},{"id":"e41","sourceId":"pc124-notice-periods-royal-decree-2012-12-10","passageId":"p-676732458d29506b6de052a1","quote":"Inwerkingtreding : 1 januari 2013"},{"id":"e42","sourceId":"pc124-notice-periods-royal-decree-2012-12-10","passageId":"p-e8d4f85cd8962edc7235f595","quote":"Gelet op de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, de artikelen 61, § 1 en 64, genummerd bij de wet van 20 juli 1991;"},{"id":"e43","sourceId":"pc124-notice-periods-royal-decree-2012-12-10","passageId":"p-29227defb532b364e6fda99e","quote":"wanneer de opzegging van de werkgever uitgaat, de te geven opzeggingstermijn bij het beëindigen van de arbeidsovereenkomst voor werklieden, gesloten voor onbepaalde tijd, vastgesteld op :"},{"id":"e44","sourceId":"pc124-notice-periods-royal-decree-2012-12-10","passageId":"p-29227defb532b364e6fda99e","quote":"a) vier werkdagen wat de werklieden betreft die minder dan zes maanden anciënniteit in de onderneming tellen"},{"id":"e45","sourceId":"pc124-notice-periods-royal-decree-2012-12-10","passageId":"p-29227defb532b364e6fda99e","quote":"b) zestien dagen wat de werklieden betreft die tussen zes maanden en minder dan drie jaren anciënniteit in de onderneming tellen"},{"id":"e46","sourceId":"pc124-notice-periods-royal-decree-2012-12-10","passageId":"p-29227defb532b364e6fda99e","quote":"c) tweeëndertig dagen wat de werklieden betreft die tussen drie en minder dan twintig jaren anciënniteit in de onderneming tellen"},{"id":"e47","sourceId":"pc124-notice-periods-royal-decree-2012-12-10","passageId":"p-29227defb532b364e6fda99e","quote":"d) vierenzestig dagen wat de werklieden betreft die twintig of meer jaren anciënniteit in de onderneming tellen"},{"id":"e48","sourceId":"unified-status-act-2013-12-26","passageId":"p-550aad9ed9b25c6984267dea","quote":"- twee weken wat de werknemers betreft die minder dan drie maanden anciënniteit tellen;"},{"id":"e49","sourceId":"unified-status-act-2013-12-26","passageId":"p-550aad9ed9b25c6984267dea","quote":"- vier weken wat de werknemers betreft die tussen drie maanden en minder dan zes maanden anciënniteit tellen;"},{"id":"e50","sourceId":"unified-status-act-2013-12-26","passageId":"p-550aad9ed9b25c6984267dea","quote":"- vijf weken wat de werknemers betreft die tussen zes maanden en minder dan vijf jaar anciënniteit tellen;"},{"id":"e51","sourceId":"unified-status-act-2013-12-26","passageId":"p-550aad9ed9b25c6984267dea","quote":"- zestien weken wat de werknemers betreft die minstens twintig jaar anciënniteit tellen.\nDe na te leven opzeggingstermijnen in geval van kennisgeving van een opzegging door de werknemer in de omstandigheden bedoeld in paragraaf 1, zijn de volgende :\n- een week wat de werknemers betreft die minder dan drie maanden anciënniteit tellen;"},{"id":"e52","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3ab0087e69161397c2035a5f","quote":"om redenen die geen verband houden met de geschiktheid of het gedrag van de werkman of die niet berusten op de noodwendigheden inzake de werking van de onderneming, de instelling of de dienst."},{"id":"e53","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3ab0087e69161397c2035a5f","quote":"De in het derde lid bedoelde vergoeding is verschuldigd onafgezien van het feit of de werkman al dan niet met inachtneming van een opzeggingstermijn werd afgedankt; zij kan niet samen genoten worden met de vergoedingen bedoeld in artikel 39"}],"actor":{"text":"Employer that dismisses a manual worker hired for an indefinite period.","evidenceIds":["e1"]},"action":{"text":"Owes an indemnity equal to six months' wage when the dismissal is arbitrary, and bears the burden of proving the reasons in a dispute.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Arbitrary: dismissal for reasons unrelated to the worker's aptitude or conduct, or not based on the operational needs of the undertaking, institution or service. The text says \"or\" (of); how the two parts relate was not established from case law.","evidenceIds":["e1","e52"]},{"text":"Due whether or not notice was observed; it cannot be combined with the indemnities of art. 39 §§ 2 and 3 of the Act or the other protection indemnities that art. 63 lists.","evidenceIds":["e53"]}],"exceptions":[{"text":"Another amount may be set by a collective agreement made binding by royal decree.","evidenceIds":["e3"]},{"text":"Article 63 ceases to apply to employers within the 1968 collective agreements law, and their workers, from the entry into force of a binding National Labour Council agreement on the motivation of dismissal (Act of 26 December 2013, art. 38). NLC agreement no. 109 of 12 February 2014 says it implements that provision and that art. 63 will thereby cease to apply; it enters into force on 1 April 2014 for dismissals given or notified from that date. The royal decree of 9 March 2014 (Belgian Official Gazette of 20 March 2014, second edition) declared agreement no. 109 generally binding, before the agreement's start. The condition of art. 38, 1° was therefore met on 1 April 2014: for dismissals given or notified from that date art. 63 of the Employment Contracts Act itself no longer applies to employers under the 1968 Act and their workers, which includes the employers and manual workers of joint committee 124.","evidenceIds":["e4","e5","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21"]},{"text":"Agreement no. 109 keeps the content of art. 63 for two groups, through its chapter V (art. 11: same definition of arbitrary dismissal, burden of proof on the employer, six months' wage): workers to whom a structurally shortened notice applies under art. 70 § 4 of the Act of 26 December 2013, for whom only chapter V applies; and, until 31 December 2015 only, workers with a temporarily shortened notice under art. 70 § 1 of that Act, who fall under the rest of the agreement from 1 January 2016.","evidenceIds":["e6","e7","e8","e9","e10","e11"]},{"text":"Who has a structurally shortened notice under art. 70 § 4 of the Act of 26 December 2013 (the group for which art. 2 § 5 and art. 11 of agreement no. 109, as published with the royal decree, keep the art. 63 rule): three cumulative conditions. (1) On 31 December 2013 the notice period was fixed by royal decree under art. 61 or art. 65/3 § 2 of the Employment Contracts Act and was shorter than the periods of art. 70 § 2. (2) The worker has no fixed place of work. (3) The worker habitually carries out, on temporary and mobile work sites, one or more listed activities, among them excavation, earthworks, foundation works, road works, construction works ('bouwwerken'), assembly of prefabricated elements, renovation, repair, demolition, maintenance, painting and cleaning works. The Constitutional Court annulled art. 70 § 4 by judgment no. 116/2015 of 17 September 2015 (recorded in Justel's note under art. 70 and read in the archived judgment): the operative part annuls art. 70 § 4 and, in art. 97 of the same Act, the paragraph that excluded workers under art. 70 from the dismissal compensation indemnity, and keeps the effects of the annulled provisions until 31 December 2017. In its reasoning the Court finds that condition (1) was met for the manual workers of joint committee 124: their notice periods, fixed by the royal decrees of 13 January 1982 and 10 December 2012, were on 31 December 2013 lower than those of art. 70 § 2. The judgment decides on notice periods and the dismissal compensation indemnity only; it does not rule on art. 63, art. 38 of the Act or agreement no. 109. Art. 70 § 1 (temporarily shortened notice) only covers notices given between 1 January 2014 and 31 December 2017. The royal decree of 10 December 2012 (in force 1 January 2013), issued under art. 61 § 1 of the Employment Contracts Act, fixed the employer's notice for PC 124 manual workers to whom art. 65/1 of that Act applied at four working days (under six months of seniority), sixteen days (six months to under three years), thirty-two days (three to under twenty years) and sixty-four days (twenty years or more); each is shorter than the corresponding art. 70 § 2 period (two weeks under three months, four weeks from three to under six months, five weeks from six months to under five years, rising to sixteen weeks from twenty years).","evidenceIds":["e22","e23","e24","e25","e26","e27","e28","e29","e30","e31","e32","e34","e35","e36","e37","e38","e39","e40","e41","e42","e43","e44","e45","e46","e47","e48","e49","e50","e51"]}],"timing":[{"text":"NLC agreement no. 109 applies to dismissals given or notified from 1 April 2014.","evidenceIds":["e12","e13"]},{"text":"Art. 63 ceased to apply on 1 April 2014 to employers under the Act of 5 December 1968 and their workers: the Act of 26 December 2013 (in force 1 January 2014) ties the end of art. 63 to the entry into force of a generally binding National Labour Council agreement on the motivation of dismissal; agreement no. 109 was declared binding by the royal decree of 9 March 2014 and entered into force on 1 April 2014.","evidenceIds":["e15","e16","e17","e18","e19","e20","e21","e33"]}],"quantities":[{"text":"Six months' wage.","evidenceIds":["e3"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Article 63 and the note following it. The note is the only transitional rule on art. 63 in the archived text of the Act; it refers to art. 38 of the Act of 26 December 2013, which is archived since 9 December 2026 as unified-status-act-2013-12-26 and has the same wording.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Text update 2026-12-08: NLC collective agreement no. 109 of 12 February 2014 (nar-cao-109-dismissal-reasons, coordinated Dutch text with report and commentary) is now archived and was read. It settles that the agreement meant by the note under art. 63 exists, that it took effect on 1 April 2014, and that it does not simply end the art. 63 rule: its art. 2 § 5 and art. 11 keep the same definition, burden of proof and six months' wage for workers with a structurally shortened notice (art. 70 § 4 of the Act of 26 December 2013). Still open, and left as a legal judgement for the reviewer: the royal decree declaring agreement no. 109 binding is not in the copy, and the note makes the end of art. 63 depend on it; the Act of 26 December 2013 is not archived, so which employers and workers fall under art. 70 § 4 (in particular whether construction workers of joint committee 124 do) and whether art. 70 § 4 is still in force could not be checked; for other blue-collar workers the agreement's rules on manifestly unreasonable dismissal (chapters III and IV) apply instead and are not described here. Do not use this proposition to decide which regime applies to a given dismissal.","Update 2026-12-09: two texts are now archived and were read: the Act of 26 December 2013 (unified-status-act-2013-12-26, Justel consolidated text updated to 23 November 2023), the royal decree of 9 March 2014 declaring NLC agreement no. 109 generally binding with the agreement as annex (nar-cao-109-binding-royal-decree-2014, Gazette of 20 March 2014, second edition, pages 22613 and following). They settle the three points left open on 8 December. (1) The binding royal decree exists and predates 1 April 2014, so art. 38, 1° of the Act took effect on that date: art. 63 of the Employment Contracts Act as such no longer applies to joint committee 124 employers and workers for dismissals from 1 April 2014. (2) Art. 70 § 4 covers workers without a fixed place of work who habitually do listed works on temporary and mobile sites, construction works included, when their notice had been fixed by royal decree on 31 December 2013 below the art. 70 § 2 periods; for them agreement no. 109 kept the same rule as art. 63 in its own art. 11 (same definition, burden of proof on the employer, six months' wage), not art. 63 itself. (3) Art. 70 § 4 is no longer in force: Justel notes its annulment by the Constitutional Court (no. 116/2015) with effects kept until 31 December 2017. Title, exceptions and timing were updated with quotes. Still open, and left as a legal judgement for the reviewer: (a) [settled by the second update of 2026-12-09 below] the royal decree that fixed the notice periods of joint committee 124 on 31 December 2013 is not archived, so that construction workers in fact met condition (1) between 2014 and 2017 is likely from the activity list but not shown; (b) what applies to such workers dismissed from 1 January 2018: art. 2 § 5 of agreement no. 109 still refers to art. 70 § 4, and the archive holds neither an amended version of the agreement, nor case law (the judgment is archived since the second update below and is silent on this), so whether they now fall under the general regime of chapters III and IV (reasons on request, manifestly unreasonable dismissal, 3 to 17 weeks' wage) or still under art. 11 cannot be decided from the texts; (c) [settled by the second update below] Justel's note on the annulment is garbled in the archived copy and the judgment itself was not read. The earlier instruction stands: do not use this proposition to decide which regime applies to a given dismissal.","Update 2026-12-09 (second): Constitutional Court judgment no. 116/2015 of 17 September 2015 is now archived (constitutional-court-2015-116, Dutch text) and was read in full. It settles two of the three points left open earlier that day. Point (c): the operative part annuls art. 70 § 4 of the Act of 26 December 2013 and, in art. 97, only the paragraph excluding workers under art. 70 from the dismissal compensation indemnity, and keeps the effects of both until 31 December 2017 (B.19 and B.30); art. 70 § 1 was not challenged and is untouched. Point (a): the Court itself states (B.9) that the notice periods of joint committee 124 manual workers were fixed by the royal decrees of 13 January 1982 and 10 December 2012 and were lower on 31 December 2013 than those of art. 70 § 2, so condition (1) of art. 70 § 4 was met for them; conditions (2) and (3) (no fixed place of work, habitual work on temporary and mobile sites) remain facts of each case, and the Court notes that art. 70 § 1 will in any case apply to most construction workers. Quotes were added to the exception on art. 70 § 4. Point (b) is NOT settled and stays a legal judgement for the reviewer: the judgment says nothing on the motivation of dismissal. Art. 63, art. 38 of the Act and agreement no. 109 appear only once, in the summary of an intervening party's argument (A.9, page 13 of the judgment: workers under art. 70 § 4 keep the protection against arbitrary dismissal now in art. 11 of agreement no. 109; workers under art. 70 § 1 keep it until 31 December 2015 and then fall under the rules on manifestly unreasonable dismissal); the Court does not take this up in part B and neither annuls nor interprets art. 38 or the agreement. What follows for dismissals from 1 January 2018 is therefore an inference, not a finding in any archived text: once art. 70 § 4 has no effects, no worker has a shortened notice 'under art. 70 § 4', so on its wording art. 2 § 5 and art. 11 of agreement no. 109 would no longer cover anyone and the general regime of chapters III and IV would apply to construction workers as well; whether the National Labour Council amended the agreement, and how the labour courts read it, is not in the archive. The earlier instruction stands: do not use this proposition to decide which regime applies to a given dismissal.","LR5 improvement 2026-12-25: the title names both groups; the literal \"or\", the rule on notice and the ban on combination added.","Update 2026-12-10: the royal decree of 10 December 2012 fixing the notice periods of PC 124 manual workers (pc124-notice-periods-royal-decree-2012-12-10, Justel, numac 2012206733, Gazette of 2 January 2013, in force 1 January 2013) and the royal decree of 2 June 2013 (pc124-notice-periods-royal-decree-2013-06-02, in force 27 June 2013, which repeals art. 3 of the royal decree of 13 January 1982 fixing notice periods in PC 124) are now archived and were read. The 2012 decree confirms from the decree itself what the Constitutional Court stated in B.9 for condition (1) of art. 70 § 4: it is based on art. 61 § 1 of the Employment Contracts Act (one of the two bases art. 70 names) and each of its employer notice periods is below the art. 70 § 2 period for the same seniority; quotes were added to the exception on art. 70 § 4. Limits: the 2012 decree covers only manual workers to whom art. 65/1 of the Act applied (a provision inserted in 2011 and repealed from 1 January 2014; its wording is not archived, so which workers it covered is not shown here); the royal decree of 13 January 1982 for the other PC 124 manual workers is not archived, and the 2013 decree only repeals its art. 3 without stating its content; nothing in the archive shows a later amendment or repeal of the 2012 decree before 31 December 2013. Point (b) of the update of 9 December (which regime applies to such workers dismissed from 1 January 2018) is not touched by these decrees and remains a legal judgement for the reviewer.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from pc124-notice-periods-royal-decree-2012-12-10, unified-status-act-2013-12-26 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### employment-contracts-act-1978-recopy-2026-12 p-dafb0c0057fcedeaa25e0c16 (context by lk-9e0d5d2f-2d72-4a4c-8673-045928ef8be1)

```text
Art. 37/12. [1 Wanneer de werkgever in onderling akkoord met de werknemer deze laatste vrijstelt van het verrichten van arbeidsprestaties tijdens de opzeggingstermijn, is de werkgever verplicht om de werknemer schriftelijk op de hoogte te brengen van het feit dat de werknemer zich, binnen de maand nadat de vrijstelling is toegekend, moet inschrijven bij de gewestelijke arbeidsbemiddelingsdienst van het gewest waar hij zijn woonplaats heeft.]1
----------
(1)<Ingevoegd bij W 2019-04-07/06, art. 12, 094; Inwerkingtreding : 29-04-2019>
```

### employment-contracts-act-1978-recopy-2026-12 p-7ea041b52c64f0db64b696be (cited by lk-9e0d5d2f-2d72-4a4c-8673-045928ef8be1)

```text
Art. 37/13. [1 Wanneer de werkgever de werknemer ontslaat door middel van een opzeggingstermijn, kan de werkgever aan de werknemer een transitietraject aanbieden of kan de werknemer aan de werkgever vragen om een transitietraject aangeboden te krijgen.
Het in het eerste lid bedoelde transitietraject houdt in dat, in afwijking van het verbod op terbeschikkingstelling van werknemers als bepaald bij artikel 31 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, de werknemer tijdens de opzeggingstermijn wordt ter beschikking gesteld aan een andere werkgever-gebruiker door bemiddeling van een uitzendbureau of een gewestelijke openbare dienst voor arbeidsbemiddeling.
De voorwaarden en de duur van de in dit artikel bedoelde terbeschikkingstelling moeten worden vastgelegd in een geschrift ondertekend door de werkgever, de werknemer, de werkgever-gebruiker en het uitzendbureau of de gewestelijke openbare dienst voor arbeidsbemiddeling. Dit geschrift moet worden opgesteld vóór het begin van de terbeschikkingstelling.
Tijdens de periode van terbeschikkingstelling, waarvan de minimumduur door de Koning, bij een in Ministerraad overlegd koninklijk besluit, wordt bepaald, en die maximaal gelijk is aan de te presteren opzeggingstermijn, betaalt de werkgever aan de werknemer het loon uit dat van toepassing is bij de werkgever-gebruiker voor de functie die hij daar uitoefent, of het lopend loon voor de functie bij de werkgever zelf indien dit meer bedraagt dan de verloning bij de werkgever-gebruiker. De werkgever-gebruiker dient evenwel een gedeelte van dit loon te compenseren door betaling aan de werkgever.
De werknemer en de werkgever-gebruiker hebben het recht om vervroegd een einde te stellen aan het transitietraject door middel van een schriftelijke kennisgeving aan elkaar en aan de werkgever van een opzeggingstermijn. Deze opzeggingstermijn wordt vastgesteld volgens artikel 37/2, § 1, van deze wet als de beëindiging uitgaat van de werkgever-gebruiker en volgens artikel 37/2, § 2, van deze wet als de beëindiging uitgaat van de werknemer, en dit op basis van een anciënniteit berekend vanaf het begin van het transitietraject. Indien de werkgever-gebruiker vervroegd een einde stelt aan het transitietraject door middel van een opzeggingstermijn, heeft de werknemer het recht om bij wijze van tegenopzegging met onmiddellijke ingang een einde te maken aan het transitietraject.
De werkgever-gebruiker staat tijdens de terbeschikkingstelling in voor de toepassing van de bepalingen van de wetgeving inzake de reglementering en de bescherming van de arbeid welke gelden op de plaats van het werk, zoals bedoeld bij artikel 19 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers.
Indien het transitietraject voleindigd werd, dient de werkgever-gebruiker de werknemer in dienst te nemen met een arbeidsovereenkomst van onbepaalde duur. Indien niet wordt voldaan aan deze verplichting, is de werkgever-gebruiker gehouden aan de werknemer een vergoeding te betalen die gelijk is aan het lopend loon dat overeenstemt met de helft van de termijn van het transitietraject.
Wanneer de werknemer na de terbeschikkingstelling door de werkgever-gebruiker in dienst wordt genomen op grond van een arbeidsovereenkomst, wordt voor het berekenen van de opzegtermijn conform artikel 37/2 van deze wet, ook rekening gehouden met de anciënniteit opgebouwd gedurende het transitietraject.
Wanneer de werknemer na de terbeschikkingstelling door de werkgever-gebruiker wordt in dienst genomen op grond van een arbeidsovereenkomst, behoudt de werknemer de anciënniteit die hij heeft opgebouwd op grond van zijn vorige arbeidsovereenkomst, voor wat de toepassing betreft van de bepalingen die betrekking hebben op de loopbaanonderbreking en het tijdskrediet, met inbegrip van de thematische verloven.]1
----------
(1)<Ingevoegd bij W 2022-10-03/06, art. 22, 106; Inwerkingtreding : 20-11-2022>
```

### employment-contracts-act-1978-recopy-2026-12 p-a0593b89c022db1d839e79c7 (context by lk-9e0d5d2f-2d72-4a4c-8673-045928ef8be1)

```text
Art. 38.§ 1. De werknemer kan de overeenkomst opzeggen tijdens de schorsing van de uitvoering daarvan, als bedoeld in (de artikelen 28, 1°, 2° en 5°) [2 , 30, § 2, 30bis, 30ter]2 [1 ...]1 en 31. <W 1983-11-29/31, art. 2, 006>
Bij opzegging door de werknemer gegeven vóór of tijdens de schorsing, loopt de opzeggingstermijn tijdens die schorsing.
§ 2. Onverminderd het bepaalde in § 3 van dit artikel en in artikel 40 van de arbeidswet van 16 maart 1971, kan ook de werkgever in de in § 1 bedoelde gevallen de overeenkomst opzeggen tijdens de schorsing van de uitvoering daarvan.
Bij opzegging door de werkgever gegeven vóór of tijdens de schorsing, houdt de opzeggingstermijn op te lopen tijdens die schorsing.
(Bij opzegging door de werkgever gegeven vóór of tijdens de periode van acht weken, bedoeld in artikel 39, derde lid, van de arbeidswet van 16 maart 1971, gedurende dewelke de werkneemster haar verlofdagen van postnatale rust opneemt, houdt de opzeggingstermijn op te lopen tijdens de ganse periode van acht weken.) <W 2008-12-22/32, art. 131, 069; Inwerkingtreding : 01-04-2009; zie ook art. 132>
§ 3. [1 ...]1
----------
(1)<W 2013-12-26/08, art. 26, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2022-10-07/08, art. 9, 104; Inwerkingtreding : 10-11-2022>
```

### normal-wage-bad-weather-royal-decree-1999-05-03 p-35347c55252aeb07af5a9e2c (context by lk-a63db3cc-dbc8-4edc-ac6d-055db10894d4)

```text
Tekst
```

### normal-wage-bad-weather-royal-decree-1999-05-03 p-8299b4540343c7ce4c2921ec (cited by lk-a63db3cc-dbc8-4edc-ac6d-055db10894d4)

```text
Artikel 1. Voor de toepassing van artikel 50, laatste lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, dient onder normaal loon te worden verstaan :
- tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst krachtens artikel 50 van de wet van 3 juli 1978, het normaal loon in de zin van artikel 56 van dezelfde wet;
- in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens artikel 50 van de wet van 3 juli 1978 werkelijk geschorst is, het normaal loon in de zin van artikel 56 van dezelfde wet, met een maximum gelijk aan de grens tot beloop waarvan het loon in aanmerking wordt genomen voor de berekening van de werkloosheidsuitkeringen.
```

### normal-wage-bad-weather-royal-decree-1999-05-03 p-f9a720149dbb3562e262ba60 (cited by lk-a63db3cc-dbc8-4edc-ac6d-055db10894d4)

```text
Art. 2. Dit besluit treedt in werking met ingang van 1 januari 1999.
```

### normal-wage-bad-weather-royal-decree-1999-05-03 p-7d58d48e9283405b15862a02 (context by lk-a63db3cc-dbc8-4edc-ac6d-055db10894d4)

```text
Art. 3. Onze Minister van Tewerkstelling en Arbeid is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 3 mei 1999.
ALBERT
Van Koningswege :
De Minister van Tewerkstelling en Arbeid,
Mevr. M. SMET
```

### normal-wage-bad-weather-royal-decree-1999-05-03 p-c7bf94eeb64e80ef78a8dd5e (cited by lk-a63db3cc-dbc8-4edc-ac6d-055db10894d4)

```text
Aanhef
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, inzonderheid op artikel 50, laatste lid, ingevoegd door de wet van 26 maart 1999;
Gelet op de wetten op de Raad van State, gecoördineerd op 12 januari 1973, inzonderheid op artikel 3, § 1, vervangen door de wet van 4 juli 1989 en gewijzigd bij de wet van 4 augustus 1996;
Gelet op de dringende noodzakelijkheid;
Overwegende dat het noodzakelijk is de werkgevers en de werknemers die zij tewerkstellen onverwijld op de hoogte te brengen van wat, voor de toepassing van artikel 50, laatste lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, onder normaal loon moet worden verstaan, daar deze bepaling sinds 1 januari 1999 van toepassing is.
Op de voordracht van Onze Minister van Tewerkstelling en Arbeid,
Hebben Wij besloten en besluiten Wij :
```

### normal-wage-bad-weather-royal-decree-1999-05-03 p-a24ed7b704ece09c4bf9986e (context by lk-a63db3cc-dbc8-4edc-ac6d-055db10894d4)

```text
Links
https://www.ejustice.just.fgov.be/eli/besluit/1999/05/03/1999012344/justel Link kopiëren
Beeld van de officiële publicatie
```

### employment-contracts-act-1978-recopy-2026-12 p-d493bc2161fbf74de7a68238 (context by lk-a63db3cc-dbc8-4edc-ac6d-055db10894d4)

```text
Art. 49.[2 § 1.]2 In geval van technische stoornis in de onderneming wordt de uitvoering van de overeenkomst geschorst. Tijdens een periode van zeven dagen te rekenen vanaf de datum van deze technische stoornis, behoudt de werkman zijn recht op het normale loon.
De arbeidsdag die onderbroken werd wegens deze technische stoornis en die aan de werkman betaald wordt ingevolge het bepaalde in artikel 27, moet beschouwd worden als de eerste dag van de periode van zeven dagen.
De werkman verliest zijn recht op het bij het eerste lid vastgestelde loon, wanneer hij weigert elk vervangingswerk te aanvaarden dat overeenstemt met zijn lichamelijke en verstandelijke geschiktheden en verenigbaar is met zijn beroepskwalificatie. Nochtans is die weigering op zichzelf geen dringende reden die de beëindiging van de overeenkomst rechtvaardigt.
(([1 Uiterlijk de eerste werkdag na de dag van de technische stoornis deelt de werkgever op elektronische wijze, overeenkomstig de nadere regelen die door de Koning worden bepaald, het volgende mee aan de Rijksdienst voor Arbeidsvoorziening :
1° de datum en de aard van de technische stoornis;
2° de datum van het begin van de schorsing van de uitvoering van de arbeidsovereenkomst.
Binnen zes dagen na de dag van de technische stoornis deelt de werkgever op elektronische wijze, overeenkomstig de nadere regelen die door de Koning worden bepaald, aan de Rijksdienst voor Arbeidsvoorziening een lijst mee met de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werklieden van wie de arbeidsovereenkomst in haar uitvoering is geschorst.]1
De directeur van het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is betekent, binnen de door de Koning vastgestelde voorwaarden en nadere regelen, zijn weigering tot erkenning van de ingeroepen omstandigheden die een technische stoornis vormen in de zin van deze wet.) <W 2001-12-30/30, art. 69, 050; Inwerkingtreding : 18-11-2002>
In dat geval blijft het loon van de werknemer ten laste van de werkgever voor de volledige duur van de schorsing van de uitvoering van de arbeidsovereenkomst.) <W 1992-06-26/30, art. 97, 028; Inwerkingtreding : 10-07-1992>
(De werkgever die zich niet gedraagt naar de bepalingen van het vierde en het vijfde lid betreffende de formaliteiten van mededeling of die er zich te laat naar gedraagt, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zes dagen die aanvangt de eerste dag van het werkloos stellen.) <W 1992-06-26/30, art. 97, 028; Inwerkingtreding : 10-07-1992>
Uiterlijk de vierde dag die de datum van de technische stoornis volgt, deelt de werkgever aan de ondernemingsraad of, bij onstentenis van een ondernemingsraad aan de vakbondsafvaardiging de aard van de technische stoornis mee die deze periode van werkloosheid rechtvaardigt.) <KB254 1983-12-31/49, art. 1, 007>
[1 De Koning bepaalt de voorwaarden waaronder de elektronische mededeling, bedoeld in het vierde en het vijfde lid, vervangen kan worden door een mededeling bij een ter post aangetekende brief die verzonden wordt aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]1
[2 § 2. De werkgever is eveneens verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regels betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief of door een faxbericht verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.
[3 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 51ter beschikt.]3
De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing van artikel 50, derde lid, of artikel 51, § 3quater, eerste lid.
Als de werkgever zich niet naar de bepalingen van het eerste lid gedraagt of er zich te laat naar gedraagt, zijn de bepalingen van § 1, zevende lid, van toepassing.]2
----------
(1)<W 2011-07-04/03, art. 5, 073; Inwerkingtreding : 01-10-2011>
(2)<W 2012-06-22/02, art. 10, 076; Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1°)>
(3)<W 2012-12-27/06, art. 45, 077; Inwerkingtreding : onbepaald >
```

### employment-contracts-act-1978-recopy-2026-12 p-31d9ac01945dff6c62706898 (cited by lk-a63db3cc-dbc8-4edc-ac6d-055db10894d4)

```text
Art. 50.Het slechte weder schorst de uitvoering van de overeenkomst, voor zover het werk onmogelijk wordt en op voorwaarde dat de werkman werd verwittigd dat hij zich niet moet aanbieden.
(Voor de toepassing van dit artikel kan de Koning, na advies van het Beheerscomité van het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, opgericht bij artikel [4 27 van de wet van 26 juni 2002 betreffende de sluiting van ondernemingen]4, en van de Nationale Arbeidsraad, bepalen wat moet worden verstaan onder het slechte weer dat het werk onmogelijk maakt.) <W 1992-06-26/30, art. 98, 028; Inwerkingtreding : 10-07-1992>
([1 De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mede te delen aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regelen betreffende het bewijs van het slechte weder en betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief of door een faxbericht verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]1
[3 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 51ter beschikt.]3
De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing [2 van artikel 49, § 2, eerste lid, of]2 van artikel 51, § 3quater, eerste lid.) <W 1999-03-26/30, art. 124, 042; Inwerkingtreding : 01-01-1999>
Maakt het weder het werk opnieuw mogelijk, dan moet de werkman verwittigd worden dat het werk wordt hervat.
[5 ...]5
(De werkgever die zich niet gedraagt naar de bepalingen van het derde lid is verplicht aan de werkman zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst ingevolge het eerste lid werkelijk geschorst is. Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling. Voor de toepassing van dit lid bepaalt de Koning wat dient te worden verstaan onder normaal loon.) <W 1999-03-26/30, art. 124, 042; Inwerkingtreding : 01-01-1999>
----------
(1)<W 2011-07-04/03, art. 6, 073; Inwerkingtreding : 01-10-2011>
(2)<W 2012-06-22/02, art. 11, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1°)>
(3)<W 2012-12-27/06, art. 46, 077; Inwerkingtreding : onbepaald >
(4)<W 2013-12-26/08, art. 17, 080; Inwerkingtreding : 01-01-2014>
(5)<W 2013-12-26/08, art. 29, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-98724888ed0aa3d04568cd3d (context by lk-a63db3cc-dbc8-4edc-ac6d-055db10894d4)

```text
Art. 51.§ 1. (Op advies van het paritair comité of van de Nationale Arbeidsraad, kan de Koning de voorwaarden bepalen waaronder bij gebrek aan werk wegens economische oorzaken, de uitvoering van de overeenkomst geheel wordt geschorst of een regeling van gedeeltelijke arbeid wordt ingevoerd.
Het koninklijk besluit vermeldt :
1° de wijze waarop en de termijn waarbinnen de nieuwe arbeidsregeling wordt ter kennis gebracht;
2° de duur van de nieuwe regeling;
3° het maximum aantal werkloosheidsdagen.
[2 Mededeling van de aanplakking of van de individuele kennisgeving moet de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever op elektronische wijze worden meegedeeld aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regelen betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief, verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]2.
De Koning kan, na advies van het Beheerscomité van het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers en de Nationale Arbeidsraad, de minimale termijn bepalen waarbinnen de nieuwe arbeidsregeling wordt ter kennis gebracht.
[2 De in het tweede lid, 1°, bedoelde kennisgeving en de in het derde lid bedoelde mededeling vermelden :
1° de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan en de datum waarop die schorsing of die regeling een einde zal nemen;
2° de data waarop de werklieden werkloos zullen zijn. De in het derde lid bedoelde mededeling aan de Rijksdienst voor Arbeidsvoorziening bevat evenwel slechts de voorziene regeling inzake schorsing van de uitvoering van de arbeidsovereenkomst.]2
[2 De in het derde lid bedoelde mededeling vermeldt daarenboven :
1° de economische redenen die de volledige schorsing van de uitvoering van de overeenkomst of het instellen van een regeling van gedeeltelijke arbeid rechtvaardigen;
2° hetzij de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werkloos gestelde werklieden, hetzij de afdeling(en) van de onderneming waar de arbeid wordt geschorst;]2) <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
[6 3° De verbintenis van de werkgever om de bepalingen van artikel 30quinquies, tweede lid, na te leven.]6
§ 2. Bij ontstentenis van de bij § 1 getroffen regeling kan bij gebrek aan werk wegens economische oorzaken de uitvoering van de overeenkomst ten hoogste vier weken geheel worden geschorst of kan een regeling van gedeeltelijke arbeid worden ingevoerd. Wanneer de volledige schorsing van de uitvoering van de overeenkomst de maximumduur van vier weken heeft bereikt, moet de werkgever gedurende een volledige arbeidsweek de regeling van volledige arbeid opnieuw invoeren, alvorens een nieuwe volledige schorsing of een regeling van gedeeltelijke arbeid kan ingaan.
Van de in het eerste lid geboden mogelijkheid mag enkel gebruik worden gemaakt, mits kennisgeving wordt gedaan door aanplakking op een goed zichtbare plaats in de lokalen van de onderneming, ten minste zeven dagen vooraf, de dag van aanplakking niet inbegrepen.
[2 De kennisgeving moet vermelden :
1° hetzij de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werkloos gestelde werklieden, hetzij de afdeling(en) van de onderneming waar de arbeid wordt geschorst;
2° het aantal werkloosheidsdagen en de data waarop elke werkman werkloos zal zijn; de in het vijfde lid bedoelde mededeling aan de Rijksdienst voor Arbeidsvoorziening bevat evenwel slechts de voorziene regeling inzake schorsing van de uitvoering van de arbeidsovereenkomst;
3° de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan, en de datum waarop die schorsing of die regeling een einde zal nemen;]2
```

### unemployment-royal-decree-1991 p-b9e0d9e7c15c333cbc355a35 (context by lk-a9bf747c-b5a0-440c-a329-e59e35c98e8c)

```text
Art. 45bis. <Ingevoegd bij KB 2006-07-28/33, art. 2; Inwerkingtreding : 01-08-2006> § 1. Een uitkeringsgerechtigde werkloze kan, in afwijking van de artikelen 44, 45 en 46 met behoud van uitkeringen vrijwilligerswerk in de zin van de wet van 3 juli 2005 betreffende de rechten van vrijwilligers uitoefenen, op voorwaarde dat hij dit voorafgaandelijk schriftelijk aangeeft bij het werkloosheidsbureau.
De voorafgaandelijke aangifte vermeldt de identiteit van de werkloze en van de organisatie, de aard, de duur, de frequentie en de plaats van het werk en de toegekende materiële of financiële voordelen. Zij wordt door beide partijen ondertekend.
Deze voorafgaandelijke aangifte kan terzijde geschoven worden wanneer zij door ernstige, nauwkeurige en overeenstemmende vermoedens wordt tegengesproken.
§ 2. De directeur kan de uitoefening van de activiteit verbieden of slechts aanvaarden binnen bepaalde perken indien hij vaststelt dat één of meer van de volgende punten vervuld is :
1° de activiteit niet of niet langer de kenmerken vertoont van vrijwilligerswerk als bedoeld in de voormelde wet;
2° de activiteit gezien haar aard, omvang en frequentie of gezien het kader waarin zij wordt uitgeoefend, niet of niet langer de kenmerken vertoont van een activiteit die in het verenigingsleven gewoonlijk door vrijwilligers wordt verricht;
3° de toegekende materiële of financiële voordelen, overeenkomstig de voormelde wet van 3 juli 2005, of van de fiscale wetgeving, niet geneutraliseerd kunnen worden;
4° de beschikbaarheid voor de arbeidsmarkt van de werkloze beduidend zou verminderen, behalve indien de werkloze vrijgesteld is van de verplichting beschikbaar te zijn voor de arbeidsmarkt.5
Het akkoord van de directeur geldt voor onbepaalde duur, behalve indien :
1° de activiteit volgens de aangifte slechts uitgeoefend wordt gedurende een bepaalde duur, in welk geval het akkoord voor een bepaalde duur geldt;
2° de directeur het noodzakelijk acht na verloop van 12 maanden in functie van de criteria opgenomen in het eerste lid opnieuw na te gaan of de activiteit nog als vrijwilligerswerk kan beschouwd worden, in welk geval de aangifte geldt voor een periode van twaalf maanden. In geval van verdere uitoefening van het vrijwilligerswerk na deze twaalf maanden moet de werkloze een nieuwe aangifte indienen overeenkomstig § 1.
Bij gebrek aan beslissing binnen een termijn van 12 werkdagen na de ontvangst van een volledige aangifte, wordt de uitoefening van de onbezoldigde activiteit met behoud van uitkeringen, geacht aanvaard te zijn.
Een eventuele beslissing houdende een verbod of een beperking, heeft slechts gevolgen voor de toekomst, behalve indien de activiteit niet onbezoldigd was.
De directeur maakt een kopie van zijn beslissing over aan de werkloze en aan de organisatie bedoeld in § 1, tweede lid.
§ 3. Indien de Rijksdienst op eigen initiatief of op vraag van een belanghebbende, op algemene wijze vaststelt dat de betreffende activiteiten beantwoorden aan de definitie van vrijwilligerswerk, dat de uitoefening van de activiteit de beschikbaarheid voor de arbeidsmarkt niet in de weg staat en dat de toegekende materiële of financiële voordelen geen beletsel vormen voor de toekenning van werkloosheidsuitkeringen, dan kan hij op algemene voorafgaandelijke wijze de uitoefening van het vrijwilligerswerk toelaten en vrijstelling van aangifte van de betreffende activiteiten overeenkomstig § 1 verlenen.
```

### unemployment-royal-decree-1991 p-754a243ed6ab447205274a03 (cited by lk-a9bf747c-b5a0-440c-a329-e59e35c98e8c)

```text
Art. 46.<KB 2006-07-28/33, art. 3, 154; Inwerkingtreding : 01-08-2006> § 1. Wordt voor de toepassing van artikel 44 inzonderheid als loon beschouwd :
1° het loon gewaarborgd door de wetgeving met betrekking tot de arbeidsovereenkomsten, door een collectieve arbeidsovereenkomst die de onderneming bindt en door de wetgeving betreffende de bezoldiging door een openbare overheid;
2° het loon voor feestdagen, vervangingsdagen van een feestdag en feestdagen of vervangingsdagen tijdens een periode van tijdelijke werkloosheid;
3° het vakantiegeld;
4° de bezoldiging voor een schoolvakantieperiode, ontvangen door de leerkracht, tewerkgesteld in een onderwijsinstelling, opgericht of gesubsidieerd door een Gemeenschap;
5° de vergoeding waarop de werknemer aanspraak kan maken uit hoofde van de beëindiging van de arbeidsovereenkomst, [4 met inbegrip van de vergoedingen in het kader van het niet-concurrentiebeding en van de uitwinningsvergoeding,]4 met uitzondering van de vergoeding wegens morele schade en de vergoeding die toegekend wordt ter aanvulling van de werkloosheidsuitkering;
6° [5 de voordelen die worden toegekend aan de werknemer in het kader van, tijdens of ten gevolge van een opleiding, studies, een stage of een leertijd, ongeacht de betalingswijze en het tijdstip waarop deze voordelen worden toegekend;]5
[3 7° de vergoeding bedoeld in artikel 19, § 1, vijfde lid, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.]3
De Minister kan na advies van het beheerscomité bepalen :
1° het tijdstip waarop de werkloze de dagen gedekt door vakantiegeld of door de bezoldiging bedoeld in het eerste lid, 3° en 4° moet uitputten alsmede de wijze waarop het aantal dagen dat door deze bezoldiging gedekt is wordt berekend;
2° in welke gevallen en onder welke voorwaarden het voordeel bedoeld in het eerste lid, 6°, niet als loon wordt beschouwd.
Voor de toepassing van het eerste lid, 5°, wordt beschouwd als een vergoeding voor morele schade, de vergoeding toegekend ter compensatie van de extra-patrimoniale schade die het gevolg is van een foutief gedrag in hoofde van de gewezen werkgever, en die dus niet in de plaats kan treden van de voordelen toegekend in het kader van een normale ontslagregeling.
Voor de toepassing van het eerste lid, 5°, wordt beschouwd als een vergoeding die toegekend wordt ter aanvulling van de werkloosheidsuitkering, de vergoeding of het gedeelte van de vergoeding, toegekend ingevolge de uitdiensttreding van een onvrijwillig werkloze, indien de navermelde voorwaarden vervuld zijn :
- de vergoeding werd door de partijen niet als opzeggingsvergoeding aangemerkt;
- de vergoeding of het gedeelte van de vergoeding kan niet in de plaats treden van de voordelen toegekend in het kader van een normale ontslagregeling, aangezien deze laatste voordelen daadwerkelijk werden toegekend.
[4 ...]4
§ 2. Voor de toepassing van artikel 44 wordt de werknemer geacht een loon te hebben ontvangen voor de dagen inhaalrust.
De mobiliteitsvergoeding die toegekend wordt aan de werkman die ressorteert onder het paritair comité van het bouwbedrijf, wordt niet als loon beschouwd, indien zij betrekking heeft op een dag waarvoor de werkman die het werk niet kan aanvatten, krachtens de uitvoeringsbesluiten van artikel 27, tweede lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, geen recht heeft op loon.
§ 3. Worden voor de toepassing van artikel 44 niet beschouwd als loon, de inkomsten voortvloeiend uit :
1° een mandaat van gemeenteraadslid of een mandaat van provincieraadslid;
```

### unemployment-royal-decree-1991 p-d7957e4052cbcde3a8e9c21c (context by lk-a9bf747c-b5a0-440c-a329-e59e35c98e8c)

```text
2° een mandaat van lid van een openbaar centrum voor maatschappelijk welzijn;
3° een functie van rechter in sociale zaken;
4° [8 ...]8
5° de voogdij over niet-begeleide minderjarige vreemdelingen zoals bedoeld in het koninklijk besluit van 22 december 2003 tot uitvoering van Titel XIII, Hoofdstuk 6 " Voogdij over niet-begeleide minderjarige vreemdelingen " van de programmawet van 24 december 2002, voor zover de voogdij beperkt blijft tot het equivalent van twee voltijdse voogdijschappen;
[6 6° een mandaat van lid van het bijzonder comité voor de sociale dienst, krachtens het Vlaams decreet over het lokaal bestuur van 22 december 2017;]6
[7 7° een mandaat als lid van een adviesorgaan in de culturele sectoren aangewezen door de gemeenschappen krachtens de decreten die die sectoren regelen, of een mandaat als lid van de Commissie Kunstenaars ingesteld bij de programmawet (I) van 24 december 2002, tot een totaalbedrag van 1225,32 euro per jaar toegekend voor één of meerdere mandaten.
Het mandaat wordt aangegeven volgens de regels bepaald door de Rijksdienst op het ogenblik van de uitkeringsaanvraag of later, uiterlijk op de laatste dag van de kalendermaand die volgt op deze van de eerste uitoefening van het mandaat in de loop van een maand waarvoor een werkloosheidsuitkering wordt gevraagd.
Het bedrag van 1225,32 euro wordt gekoppeld aan de spilindex 103,14, geldend op 1 juni 1999 (basis 1996 = 100), volgens de regels bepaald in artikel 113.]7
[1 § 4. Voor de toepassing van § 1, eerste lid, 5°, wordt de vergoeding waarop de werknemer aanspraak kan maken uit hoofde van de beëindiging van de arbeidsovereenkomst, met uitzondering van de vergoeding wegens morele schade en de vergoeding toegekend ter aanvulling van de werkloosheidsuitkering, geacht een aantal maanden te dekken dat wordt vastgesteld overeenkomstig deze paragraaf.
[3 De door de werkgever verschuldigde bedragen, in voorkomend geval samengeteld]3, exclusief het bedrag dat in voorkomend geval toegekend wordt aan de werknemer in toepassing van de wetgeving inzake jaarlijkse vakantie, en exclusief het bedrag dat betrekking heeft op een eindejaarspremie, wordt gedeeld door het normale loon waarop de werknemer gerechtigd zou zijn voor een tewerkstelling gedurende één maand.
Het voormelde resultaat wordt geproportioneerd indien het bedrag betrekking heeft op een periode waarvoor de werknemer normaal recht zou gehad hebben op één van de hierna vermelde uitkeringen, indien de arbeidsovereenkomst niet ware beëindigd :
1° een onderbrekingsuitkering ingevolge een vermindering van de arbeidsprestaties, voor zover de vergoeding die aan de werknemer verschuldigd is, niet werd berekend op het loon dat vooraf gaat aan de vermindering;
2° de deeltijdse werknemer met behoud van rechten die een inkomensgarantie-uitkering geniet;
3° [2 de vrijwillig deeltijdse werknemer die gedurende de werkhervatting in toepassing van artikel 104, § 1bis, gerechtigd is op een inkomensgarantie-uitkering;]2
4° de deeltijdse werknemer bedoeld in het koninklijk besluit van 30 juli 1994 betreffende het halftijds brugpensioen.
De proportionering geschiedt door het voormelde resultaat :
1° te vermenigvuldigen met de factor Q, zoals bedoeld in artikel 99, 1°, en te delen door de wekelijkse arbeidsduur die voorafging aan de vermindering, in de hypothese bedoeld in het vorige lid, 1°;
2° te vermenigvuldigen met de tewerkstellingsbreuk Q/S, zoals bedoeld in artikel 99, 1° en 2°, die geldt op het tijdstip van de uitdiensttreding in de hypotheses bedoeld in het vorige lid, 2° en 4°;
3° te vermenigvuldigen met Q/(S x n/12), in functie van de tewerkstellingsbreuk Q/S, zoals bedoeld in artikel 99, 1° en 2°, die geldt op het tijdstip van de uitdiensttreding, in de hypotheses bedoeld in het vorige lid, 3°. In dit geval correspondeert "n" met het aantal halve uitkeringen waarop de werknemer gerechtigd is overeenkomstig artikel 103.
De rest van het resultaat van de berekening overeenkomstig de vorige leden wordt omgezet naar een aantal kalenderdagen door vermenigvuldiging met 30, waarbij het resultaat van deze laatste berekening wordt afgerond naar de hogere eenheid.]1
```

### unemployment-royal-decree-1991 p-27b97e15f0e3639db444a94f (context by lk-a9bf747c-b5a0-440c-a329-e59e35c98e8c)

```text
Art. 43.§ 1. Onverminderd de voorgaande bepalingen wordt de vreemde of staatloze werknemer slechts toegelaten tot het recht op uitkeringen indien hij voldoet aan de wetgeving die betrekking heeft op de vreemdelingen en op deze die betrekking heeft op de tewerkstelling van vreemde arbeidskrachten.
De in België verrichte arbeid komt slechts in aanmerking indien hij verricht werd overeenkomstig de wetgeving die betrekking heeft op de tewerkstelling van vreemde arbeidskrachten.
De artikelen 35, 36, 37, § 2 en 38, § 2, zijn slechts toepasselijk binnen de grenzen van een internationale overeenkomst. Nochtans zijn de artikelen 35 en 36 eveneens van toepassing op de onderdanen van de landen opgesomd in de wet van 13 december 1976 houdende goedkeuring van de bilaterale akkoorden betreffende de tewerkstelling in België van buitenlandse werknemers.
§ 2. [1 De vreemde of staatloze werknemer wiens arbeidsvergunning vervallen is en die na een termijn van 90 dagen de arbeid krachtens een nieuwe vergunning hervat heeft, moet op het ogenblik van de uitkeringsaanvraag opnieuw voldoen aan de voorwaarden van artikel 30 of 33 om tot het recht op uitkeringen te kunnen worden toegelaten.]1
Het voorgaande lid is niet toepasselijk op:
1° de werknemer die de toelating heeft zich met zijn gezin in België te vestigen;
2° de werknemer aan wie, in toepassing van de wetgeving die betrekking heeft op het in dienst hebben van vreemde arbeidskrachten, de arbeidsvergunning niet mag worden geweigerd;
3° de persoon die krachtens de toepasselijke wetgeving de hoedanigheid van vluchteling bezit.
----------
(1)<W 2025-07-18/06, art. 114, 329; Inwerkingtreding : 01-03-2026>
HOOFDSTUK III. - Toekenningsvoorwaarden.
Afdeling 1. - Onvrijwillig zonder arbeid en zonder loon zijn.
```

### unemployment-royal-decree-1991 p-84f2f66f75d40a683bcd6e10 (cited by lk-a9bf747c-b5a0-440c-a329-e59e35c98e8c)

```text
Art. 44. Om uitkeringen te kunnen genieten moet de werkloze wegens omstandigheden onafhankelijk van zijn wil zonder arbeid en zonder loon zijn.
```

### unemployment-royal-decree-1991 p-3ea12490a08480f257e205d9 (context by lk-a9bf747c-b5a0-440c-a329-e59e35c98e8c)

```text
Art. 45.<KB 2006-07-28/33, art. 1, 154; Inwerkingtreding : 01-08-2006> Wordt voor de toepassing van artikel 44 als arbeid beschouwd :
1° de activiteit verricht voor zichzelf die ingeschakeld kan worden in het economische ruilverkeer van goederen en diensten en die niet beperkt is tot het gewone beheer van het eigen bezit;
2° de activiteit verricht voor een derde, waarvoor de werknemer enig loon of materieel voordeel ontvangt dat tot zijn levensonderhoud of dat van zijn gezin kan bijdragen.
Tot bewijs van het tegendeel wordt elke activiteit verricht voor een derde geacht een loon of een materieel voordeel op te leveren.
De Minister bepaalt na advies van het beheerscomité :
1° de voorwaarden en de modaliteiten die dienen vervuld te worden, zowel door de werkloze als door de begunstigde privé-persoon, opdat een vrijwillige en gratis activiteit voor een privé-persoon zou kunnen uitgeoefend worden met behoud van het recht op uitkeringen;
2° de gevallen waarin een vergoeding of een materieel voordeel dat aan een werkloze wordt toegekend in het kader van activiteiten die de werkloze verricht ten bate van een privé persoon of van sportieve activiteiten als amateuristische sportbeoefenaar, voor de toepassing van het eerste lid, 2° en van artikel 46 buiten beschouwing worden gelaten.
Wordt inzonderheid, voor de toepassing van artikel 44, niet als arbeid beschouwd :
1° [3 de niet bezoldigde activiteit in het kader van een artistieke vorming;]3
2° [3 de artistieke activiteit die als hobby wordt verricht;]3
3° [3 de aanwezigheid van de kunstenaar bij een publieke tentoonstelling van zijn artistieke creaties, niet bedoeld in artikel 188, § 1, tweede lid, 4°;]3
4° de voogdij over niet-begeleide minderjarige vreemdelingen zoals bedoeld in het koninklijk besluit van 22 december 2003 tot uitvoering van Titel XIII, Hoofdstuk 6 " Voogdij over niet-begeleide minderjarige vreemdelingen " van de programmawet van 24 december 2002, voor zover de voogdij beperkt blijft tot het equivalent van twee voltijdse voogdijschappen;
5° de vrijetijdsbesteding, indien de volgende voorwaarden gelijktijdig vervuld worden :
a) de activiteit kan gezien zijn aard en omvang niet ingeschakeld worden in het economische ruilverkeer van goederen en diensten;
b) de werkloze bewijst dat de activiteit geen commercieel karakter heeft;
6° de activiteiten als vrijwillige brandweerman of als vrijwilliger bij de civiele bescherming indien zij, overeenkomstig een door de Minister vastgestelde lijst, beschouwd worden als activiteiten waaraan levensgevaar verbonden is of indien geen enkel voordeel toegekend wordt [2 of indien zij verricht zijn tijdens een periode waarin tijdelijke maatregelen van toepassing zijn genomen op basis van de wet van 15 mei 2007 betreffende de civiele veiligheid of van de wet van 14 augustus 2021 betreffende de maatregelen van bestuurlijke politie tijdens een epidemische noodsituatie]2.
In afwijking van het eerste lid, 1°, mag de werkloze die zich voorbereidt op de vestiging als zelfstandige of op een oprichting van een onderneming en die terzake een voorafgaandelijke verklaring aflegt bij het bevoegde werkloosheidsbureau met behoud van uitkeringen de volgende activiteiten verrichten :
1° studies betreffende de haalbaarheid van het vooropgestelde project;
2° het inrichten van lokalen en het aanleggen van het materiaal;
3° het leggen van contacten nodig voor de inwerkingstelling van het project.
```

### bad-weather-wages-royal-decree-1981 p-dd8beaf8bb54f8208a2d809b (context by lk-a9bf747c-b5a0-440c-a329-e59e35c98e8c)

```text
_ voegwerken;
_ dakbedekkingen.
```

### bad-weather-wages-royal-decree-1981 p-1c438d3f4110a625f0872ad3 (cited by lk-a9bf747c-b5a0-440c-a329-e59e35c98e8c)

```text
Art. 1bis. (Ingevoegd bij <KB 1999-05-03/63, art. 1, Inwerkingtreding : 01-10-1999>) In afwijking van artikel 27, eerste lid, 2° van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, heeft recht op het loon dat hem zou zijn toegekomen indien hij zijn dagtaak normaal had kunnen volbrengen, de werkman die, op het ogenblik dat hij zich naar het werk begeeft geschikt is om te werken en die, op het ogenblik dat hij zich op de bouwplaats aanbiedt, vaststelt dat hij zijn normale arbeidstaak kan aanvatten, maar die, buiten het geval van staking, wegens het slechte weder, de arbeid waaraan hij bezig was, niet kan verder zetten.
```

### bad-weather-wages-royal-decree-1981 p-5e7e9c625e2bc683e8b5e800 (context by lk-a9bf747c-b5a0-440c-a329-e59e35c98e8c)

```text
Art. 2. <KB 1999-05-03/63, art. 2, 002; Inwerkingtreding : 01-10-1999> Wanneer de werkman die, op het ogenblik dat hij zich op het werk aanbiedt, geschikt is om te werken, tengevolge van slecht weder het werk waaraan hij bezig was niet kan verder zetten, mag de werkgever, in afwijking van de bepalingen van artikel 27, eerste lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, het normaal loon voor de niet gepresteerde arbeidsuren voor de helft betalen, indien het complement ervan door het Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf uitgekeerd wordt.
```

### bad-weather-wages-royal-decree-1981 p-33b326792f1b76db80fec3a9 (context by lk-a9bf747c-b5a0-440c-a329-e59e35c98e8c)

```text
Art. 7. Onze Minister van Tewerkstelling en Arbeid is belast met de uitvoering van dit besluit:
```

### bad-weather-wages-royal-decree-1981 p-6399be20768115fc56b60dc5 (cited by lk-a9bf747c-b5a0-440c-a329-e59e35c98e8c)

```text
Aanhef
Gelet op de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, inzonderheid op artikel 27, laatste lid;
Gelet op het eensluidend en eenparig advies van het Paritair Comité voor het bouwbedrijf;
Gelet op het advies van de Raad van State;
Op de voordracht van Onze Minister van Tewerkstelling en Arbeid,
.....
```

### bad-weather-wages-royal-decree-1981 p-5e650aede119fcc6f98fb07d (context by lk-a9bf747c-b5a0-440c-a329-e59e35c98e8c)

```text
Wijziging(en)
Koninklijk Besluit van 03-05-1999 gepubliceerd op 23-06-1999
Gewijzigde artikelen :
1BIS; 2
```

### employment-contracts-act-1978-recopy-2026-12 p-c33380f4c2490d1594b31bcf (context by lk-a9bf747c-b5a0-440c-a329-e59e35c98e8c)

```text
Art. 26. De door overmacht ontstane gebeurtenissen hebben de beëindiging van de overeenkomst niet tot gevolg wanneer zij slechts tijdelijk de uitvoering van de overeenkomst schorsen.
Het faillissement of het kennelijk onvermogen van de werkgever, evenals de tijdelijke of definitieve sluiting van een onderneming die voortvloeit uit de maatregelen getroffen bij toepassing van de wetgeving op de reglementering betreffende de vrijwaring van het leefmilieu [1 of met toepassing van het Sociaal Strafwetboek]1, zijn op zichzelf geen gevallen van overmacht die een einde maken aan de verplichtingen der partijen.
----------
(1)<W 2010-06-06/06, art. 18, 070; Inwerkingtreding : 07-2011>
```

### employment-contracts-act-1978-recopy-2026-12 p-06ba2f66911e030dbf9f8b2a (cited by lk-a9bf747c-b5a0-440c-a329-e59e35c98e8c)

```text
Art. 27.[1 § 1.]1 Recht op het loon dat hem zou zijn toegekomen indien hij zijn dagtaak normaal had kunnen volbrengen, heeft de werknemer die (op het ogenblik dat hij zich naar het werk begeeft), geschikt is om te werken en : <W 1978-07-18/33, art. 4, 011>
1° die, zich normaal naar zijn werk begevend, met vertraging of niet op de plaats van het werk aankomt, op voorwaarde dat die vertraging of die afwezigheid te wijten is aan een oorzaak die overkomen is op de weg naar het werk en die onafhankelijk is van zijn wil;
2° die, buiten het geval van staking, wegens een oorzaak die onafhankelijk is van zijn wil, hetzij de arbeid niet kan beginnen wanneer hij zich normaal op de plaats van het werk had begeven, hetzij de arbeid, waaraan hij bezig was, niet kan voortzetten.
(3° die, zo hij niet voldoet aan de voorwaarden om bij volmacht te stemmen, afwezig is van het werk gedurende de tijd die noodzakelijk is om zijn plicht als kiezer op het Belgische grondgebied te vervullen.) <W 1985-07-18/33, art. 4, 011>
De Koning, kan, na eensluidend en eenparig advies van het bevoegde paritair comité of van de Nationale Arbeidsraad van de bepalingen van het vorige lid afwijken.
[1 § 2. In geval van toepassing van een glijdend rooster zoals bepaald bij artikel 20ter van de arbeidswet van 16 maart 1971, zal het loon dat verschuldigd is op basis van § 1 worden berekend op basis van de gemiddelde dagelijkse arbeidsduur.]1
----------
(1)<W 2017-03-05/03, art. 71, 085; Inwerkingtreding : 01-02-2017>
```

### employment-contracts-act-1978-recopy-2026-12 p-f069d740231f0176af28a1b3 (context by lk-a9bf747c-b5a0-440c-a329-e59e35c98e8c, lk-ac81ed72-edfd-432d-9177-a8d669016410)

```text
Art. 28. De uitvoering van de overeenkomst wordt geschorst :
1° de dagen waarop de onderneming wegens jaarlijkse vakantie is gesloten alsook de dagen waarop de werknemer buiten die periode jaarlijkse vakantie neemt;
2° (tijdens de periodes van verlof en arbeidsonderbreking bedoeld in de artikelen 39 en 42 tot 43bis, van de arbeidswet van 16 maart 1971.) <W 1995-04-03/44, art. 11, 035; Inwerkingtreding : onbepaald >
(2°bis. tijdens de duur van de afwezigheid bedoeld in artikel 39bis van de arbeidswet van 16 maart 1971.) <W 1995-04-03/44, art. 11, 035; Inwerkingtreding : 10-05-1995>
3° (gedurende de tijd dat de werknemer als raadsheer of rechter in sociale zaken moet zetelen in de arbeidshoven en -rechtbanken;) <W 1985-07-17/41, art. 4, 010>
4° gedurende de tijd dat de werknemer op het werk afwezig is bij toepassing van :
a) de wet van 1 juli 1963 houdende toekenning van een vergoeding voor sociale promotie;
b) (de afdeling 6 van hoofdstuk IV van de herstelwet van 22 januari 1985 houdende sociale bepalingen;) <W 1985-01-22/30, art. 139, § 1, 009>
c) de wet van 19 juli 1976 tot instelling van een verlof voor de uitoefening van een politiek mandaat.
(5° gedurende de tijd dat de werknemer afwezig is wegens maatregelen van voorlopige vrijheidsberoving waarvan hij het voorwerp is.) <W 1983-11-29/31, art. 1, 006>
```

### employment-contracts-act-1978-recopy-2026-12 p-919e14292599ce4d64ae846b (context by lk-ac46c8cb-a732-4f71-bf22-404980f5a7ac)

```text
Art. 51ter. [1 De Koning bepaalt de vorm en de inhoud van het opleidingsplan bedoeld in de artikelen 49, § 2, tweede lid, 50, vierde lid, en 51, § 3quater, tweede lid, evenals de nadere regelen van de bewaring of de verzending ervan aan de Rijksdienst voor Arbeidsvoorziening.
De Koning bepaalt het type van opleidingen die moeten verleend worden in uitvoering van het opleidingsplan.]1
----------
(1)<Ingevoegd bij W 2012-12-27/06, art. 48, 077; Inwerkingtreding : onbepaald >
```

### employment-contracts-act-1978-recopy-2026-12 p-47cdaeaaee240bbd957b2d1d (cited by lk-ac46c8cb-a732-4f71-bf22-404980f5a7ac)

```text
Art. 52.§ 1. (In geval van arbeidsongeschiktheid wegens ziekte, andere dan een beroepsziekte, of wegens ongeval, ander dan een arbeidsongeval of een ongeval op de weg naar of van het werk, heeft de werkman ten laste van zijn werkgever recht op zijn normaal loon gedurende een periode van zeven dagen (en op 60 pct. van het gedeelte van dat loon dat de loongrens die in aanmerking komt voor de berekening van de uitkeringen van de ziekte- en invaliditeitsverzekering niet overschrijdt, gedurende de zeven daaropvolgende dagen). <KB465 1986-10-01/30, art. 1, a, 013> <nota: de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
[1 lid 2 opgeheven]1
[1 lid 3 opgeheven]1
[1 lid 4 opgeheven, met oude lid 4 al opgeheven]1
Het recht op loon gaat in wanneer de werkman zonder onderbreking gedurende ten minste één maand in dienst van dezelfde onderneming is gebleven.
Wanneer de werkman die anciënniteit bereikt tijdens (de periode van gewaarborgd loon), kan hij op het eerste lid bedoelde loon aanspraak maken voor de overblijvende dagen. <KB465 1986-10-01/30, art. 1, c, 013> <nota : de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
§ 2. Het in § 1 bedoelde loon is niet opnieuw verschuldigd, wanneer zich een nieuwe arbeidsongeschiktheid voordoet binnen de eerste [7 acht weken]7 die volgen op het einde van de periode van arbeidsongeschiktheid welke aanleiding heeft gegeven tot de uitbetaling van het bij § 1 voorgeschreven loon.
Het in § 1 bedoelde loon is echter verschuldigd:
1° voor het nog te lopen gedeelte van de periode van (veertien) dagen, indien de eerste periode van arbeidsongeschiktheid geen aanleiding heeft gegeven tot de uitbetaling van het bij § 1 voorgeschreven loon gedurende een periode van (veertien) dagen; <KB465 1986-10-01/30, art. 1, d, 013> <nota : de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
2° wanneer de werkman door middel van een geneeskundig getuigschrift bewijst dat deze nieuwe arbeidsongeschiktheid te wijten is aan een andere ziekte of aan een ander ongeval.
§ 3. Het in § 1 bedoelde loon is niet verschuldigd aan de werkman :
1° die een ongeval heeft opgelopen naar aanleiding van een lichaamsoefening uitgevoerd tijdens een sportcompetitie of -exhibitie waarvoor de inrichter toegangsgeld ontvangt en waarvoor de deelnemers in om het even welke vorm een loon ontvangen;
2° wiens arbeidsongeschiktheid voortspruit uit een door hem gepleegde zware fout.
§ 4. De werkgever kan tegen derden die aansprakelijk zijn voor het in § 1 bedoelde ongeval, een rechtsvordering instellen tot terugbetaling van het loon dat aan het slachtoffer werd betaald en van de sociale bijdragen waartoe de werkgever door de wet of door een individuele of collectieve arbeidsovereenkomst is gehouden.
[2 § 5. In afwijking van de voorgaande paragrafen, is [8 tijdens de periode van uitvoering]8 van een aangepast of ander werk met toepassing van artikel 100, § 2, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994, geen loon ten laste van de werkgever in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, die is opgetreden tijdens deze periode, of wegens een ongeval dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, dat is opgetreden tijdens dezelfde periode.]2
[3 § 6. In geval de arbeidsongeschiktheid aansluit op de afwezigheid wegens het overlijden van de echtgenoot of echtgenote of samenwonende partner, van een kind van de werknemer of van zijn echtgeno(o)t(e) of samenwonende partner, worden de dagen van afwezigheid die op grond van artikel 2, 5°, van het koninklijk besluit van 28 augustus 1963 betreffende het behoud van het normaal loon van werknemers voor afwezigheidsdagen ter gelegenheid van familiegebeurtenissen of voor de vervulling van staatsburgerlijke verplichtingen of van burgerlijke opdrachten worden toegekend, vanaf de vierde dag aangerekend op de periode van het gewaarborgd loon zoals bepaald in dit artikel, op voorwaarde dat deze vierde dag aansluit op een derde dag afwezigheid toegestaan op grond van artikel 2, 5°, van het voormelde koninklijk besluit.]3
[6 Met betrekking tot de werknemers die niet onder het toepassingsgebied vallen van het voormelde koninklijk besluit, bepaalt de Koning de aanrekening op de periode van het gewaarborgd loon, alsook de nadere regelen van de betrokken aanrekening. De aanrekening mag niet minder voordelig zijn dan deze bedoeld in het eerste lid.]6
[4 § 7. In afwijking van de voorgaande paragrafen heeft de werkman die wordt tewerkgesteld in toepassing van artikel 17, § 1, eerste lid, 1° en 3° tot 7°, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en met naleving van alle voorwaarden bepaald in artikel 17 van voormeld koninklijk besluit van 28 november 1969, geen recht op loon verschuldigd in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, of wegens een ongeval, dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, tenzij dit loon wordt voorzien door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.]4
----------
(1)<W 2013-12-26/08, art. 62, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-c36be5b4828df968126626c8 (cited by lk-ac46c8cb-a732-4f71-bf22-404980f5a7ac)

```text
(2)<W 2016-12-20/03, art. 4, 084; Inwerkingtreding : 09-01-2017>
(3)<W 2021-06-27/18, art. 6, 100; Inwerkingtreding : 25-07-2021>
(4)<W 2022-03-17/11, art. 5, 102; Inwerkingtreding : 01-01-2022>
(5)<W 2022-10-30/03, art. 4, 107; Inwerkingtreding : 28-11-2022>
(6)<W 2022-11-28/01, art. 1, 109; Inwerkingtreding : 01-03-2023>
(7)<W 2025-12-19/20, art. 37, 118; Inwerkingtreding : 01-01-2026>
(8)<W 2025-12-19/20, art. 40, 118; Inwerkingtreding : 01-01-2026>
```

### employment-contracts-act-1978-recopy-2026-12 p-901b432773c3a52aa4f4bd95 (context by lk-ac46c8cb-a732-4f71-bf22-404980f5a7ac)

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

### employment-contracts-act-1978-recopy-2026-12 p-669c2d6be90903fcda456fca (cited by lk-ac46c8cb-a732-4f71-bf22-404980f5a7ac)

```text
Art. 70.De bediende die is aangeworven voor onbepaalde tijd, voor een bepaalde tijd van ten minste drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van ten minste drie maanden vergt, behoudt het recht op zijn loon gedurende de eerste dertig dagen van arbeidsongeschiktheid wegens ziekte of ongeval.
[1 In geval de arbeidsongeschiktheid ten gevolge van ziekte andere dan een beroepsziekte, of ten gevolge van een ongeval, ander dan een arbeidsongeval of een ongeval van of naar het werk aansluit op de afwezigheid wegens het overlijden van de echtgenoot of echtgenote of samenwonende partner, van een kind van de werknemer of van zijn echtgeno(o)t(e) of samenwonende partner, worden deze dagen van afwezigheid die op grond van artikel 2, 5°, van het koninklijk besluit van 28 augustus 1963 betreffende het behoud van het normaal loon van werknemers voor afwezigheidsdagen ter gelegenheid van familiegebeurtenissen of voor de vervulling van staatsburgerlijke verplichtingen of van burgerlijke opdrachtenartikel worden toegekend, vanaf de vierde dag aangerekend op de periode van dertig dagen bedoeld in het eerste lid, op voorwaarde dat deze vierde dag aansluit op een derde dag afwezigheid toegestaan op grond van artikel 2, 5°, van het voormelde koninklijk besluit.]1 [3 Met betrekking tot de werknemers die niet onder het toepassingsgebied vallen van het voormelde koninklijk besluit, bepaalt de Koning de aanrekening op de periode van het gewaarborgd loon, alsook de nadere regelen van de betrokken aanrekening. De aanrekening mag niet minder voordelig zijn dan deze bedoeld in de eerste zin.]3
[2 In afwijking van de voorgaande leden heeft de bediende die wordt tewerkgesteld in toepassing van artikel 17, § 1, eerste lid, 1° en 3° tot 7°, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en met naleving van alle voorwaarden bepaald in artikel 17 van voormeld koninklijk besluit van 28 november 1969, geen recht op loon verschuldigd in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, of wegens een ongeval dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, tenzij dit loon wordt voorzien door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.]2
----------
(1)<W 2021-06-27/18, art. 7, 100; Inwerkingtreding : 25-07-2021>
(2)<W 2022-03-17/11, art. 6, 102; Inwerkingtreding : 01-01-2022>
(3)<W 2022-11-28/01, art. 2, 109; Inwerkingtreding : 01-03-2023>
```

### employment-contracts-act-1978-recopy-2026-12 p-4d64550fdfb3334a704e9c32 (cited by lk-ac46c8cb-a732-4f71-bf22-404980f5a7ac)

```text
Art. 71.De bediende die is aangeworven [1 ...]1 voor een bepaalde tijd van minder dan drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van minder dan drie maanden vergt, heeft recht, in geval van arbeidsongeschiktheid wegens ziekte ander dan een beroepsziekte of wegens ongeval ander dan een arbeidsongeval of een ongeval op de weg naar of van het werk, op (...) zijn loon voor een periode van zeven dagen (en op 60 pct. van het gedeelte van dat loon dat de loongrens die in aanmerking komt voor de berekening van de uitkeringen van de ziekte- en invaliditeitsverzekering niet overschrijdt, gedurende de zeven daaropvolgende dagen). <KB465 1986-10-01/30, art. 3, 013> <nota : de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
De bepalingen van de [3 artikelen 52, § § 1, 6, en 7,]3 en 53 gelden voor dat loon.
----------
(1)<W 2013-12-26/08, art. 42, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2021-06-27/18, art. 8, 100; Inwerkingtreding : 25-07-2021>
(3)<W 2022-03-17/11, art. 7, 102; Inwerkingtreding : 01-01-2022>
```

### employment-contracts-act-1978-recopy-2026-12 p-b64de2e2abb64cbfdcdd3d87 (context by lk-ac46c8cb-a732-4f71-bf22-404980f5a7ac)

```text
Art. 53. De Koning kan, na advies van het bevoegde paritair comité en bij een in Ministerraad overlegd besluit :
1° de anciënniteit, bepaald bij artikel 52, § 1, laatste lid, wijzigen;
2° de voorwaarde van anciënniteit in de onderneming door andere voorwaarden vervangen;
3° bijkomende voorwaarden buiten die gesteld in de artikelen 31 en 52 opleggen.
Het paritair comité deelt zijn advies mede binnen twee maanden na verzoek daartoe; na het verstrijken van deze termijn mag een beslissing worden genomen.
```

### employment-contracts-act-1978-recopy-2026-12 p-f9e7512ff939c03552af734f (context by lk-ac46c8cb-a732-4f71-bf22-404980f5a7ac)

```text
Art. 72. De bediende als bedoeld in artikel 71 heeft, in geval van arbeidsongeschiktheid wegens beroepsziekte, arbeidsongeval of ongeval op de weg naar of van het werk, recht op zijn (...) loon voor een periode van zeven dagen die aanvangt met de eerste dag van de arbeidsongeschiktheid. <W 1985-07-17/41, art. 12, 010>
De arbeidsdag die onderbroken wordt wegens beroepsziekte, arbeidsongeval of ongeval op de weg naar of van het werk en die aan de bediende wordt uitbetaald krachtens de bepalingen van artikel 27, moet worden beschouwd als de eerste dag van die periode.
De bepalingen van artikel 54, § 2, eerste en tweede lid, gelden voor dat loon.
```

### employment-contracts-act-1978-recopy-2026-12 p-69a0e5d305a2c00bac81c0b8 (cited by lk-ac81ed72-edfd-432d-9177-a8d669016410)

```text
Art. 29.[1 In alle gevallen waarin de uitvoering van de arbeidsovereenkomst wordt geschorst en de werknemer recht heeft op uitkeringen wegens tijdelijke werkloosheid, met uitzondering van de schorsing van de uitvoering van de arbeidsovereenkomst wegens overmacht, heeft de werknemer waarvan het maandloon niet hoger is dan 4.000 euro, voor iedere dag die wordt gedekt door een tijdelijke werkloosheidsuitkering, recht op een toeslag van 5 euro, dit onverminderd de wettelijke of conventionele supplementen bedoeld in artikel 51, § 8, en artikel 77/4, § 7. De werknemer waarvan het maandloon hoger is dan 4.000 euro heeft recht op die toeslag van zodra hij in hetzelfde jaar bij dezelfde werkgever meer dan 26 dagen tijdelijke werkloosheid telt, [2 en dit voor elke dag gedekt door een tijdelijke werkloosheidsuitkering vanaf de 27e dag]2, de dagen tijdelijke werkloosheid wegens overmacht buiten beschouwing gelaten.
Het bedrag van de in het eerste lid bedoelde toeslag is gekoppeld aan de spilindex geldend op 1 januari 2024 en wordt verhoogd of verminderd overeenkomstig de bepalingen van de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de openbare schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmee rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld.
De werkgever is ertoe gehouden deze toeslag te betalen, tenzij de betaling daarvan door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst ten laste wordt gelegd van het Fonds voor Bestaanszekerheid.
[3 De werkgever is er niet toe gehouden deze toeslag te betalen indien de werknemer de toepassing geniet van een collectieve arbeidsovereenkomst die hem, in geval van tijdelijke werkloosheid, de betaling van een percentage van zijn loon waarborgt en alleen voor zover dit percentage de werknemer een bedrag waarborgt dat ten minste gelijkwaardig is aan datgene waarop hij krachtens het eerste lid recht zou hebben.]3]1
----------
(1)<W 2023-11-05/04, art. 21, 113; Inwerkingtreding : 01-01-2024>
(2)<W 2023-12-22/06, art. 100, 112; Inwerkingtreding : 01-01-2024>
(3)<W 2023-12-22/06, art. 101, 112; Inwerkingtreding : 01-01-2024>
```

### employment-contracts-act-1978-recopy-2026-12 p-7a62843a44a9ded1d72190ce (context by lk-ac81ed72-edfd-432d-9177-a8d669016410)

```text
Art. 30.(§ 1.) De werknemer heeft het recht om van het werk afwezig te zijn, met behoud van zijn normaal loon, ter gelegenheid van familiegebeurtenissen, voor de vervulling van staatsburgerlijke verplichtingen of van burgerlijke opdrachten en in geval van (verschijning voor het gerecht). <W 1985-07-18/33, art. 6, 011> <W 2001-08-10/59, art. 27, 047; Inwerkingtreding : 01-07-2002>
Om gerechtigd te zijn op het loon moet de werknemer de werkgever vooraf verwittigen; indien dit hem niet mogelijk is, moet hij de werkgever zo spoedig mogelijk verwittigen; hij moet het verlof gebruiken voor het doel waarvoor het is toegestaan.
Onverminderd gunstiger bepalingen van individuele of collectieve arbeidsovereenkomsten, bepaalt de Koning, na advies van de Nationale Arbeidsraad welke familiegebeurtenissen, staatsburgerlijke verplichtingen en burgerlijke opdrachten alsmede welke verschijningen voor het gerecht in aanmerking komen voor de toepassing van het eerste lid. Onder dezelfde voorwaarden stelt de Koning voor alle werknemers het aantal dagen vast gedurende welke de werknemer van het werk mag wegblijven met behoud van loon. Daarenboven kan Hij de vereisten inzake de regelmatige aanwezigheid vaststellen.
[§ 2. [4 De werknemer heeft het recht om van het werk afwezig te zijn, ter gelegenheid van de geboorte van een kind waarvan de afstamming langs zijn zijde vaststaat, gedurende vijftien dagen, door hem te kiezen binnen vier maanden te rekenen vanaf de dag van de bevalling.
Het recht op vijftien dagen geboorteverlof, zoals bedoeld in het eerste lid, wordt opgetrokken tot twintig dagen voor de geboortes die plaatsvinden vanaf 1 januari 2023.]4
[1 Bij ontstentenis van een werknemer bedoeld in het [3 eerste lid]3, komt datzelfde recht toe aan de werknemer die op het ogenblik van geboorte :
1° [4 ...]4
2° wettelijk samenwoont met diegene ten aanzien van wie de afstamming vaststaat en bij wie het kind zijn hoofdverblijfplaats heeft, en niet is verbonden door een band van bloedverwantschap die leidt tot een huwelijksverbod waarvoor de Koning geen ontheffing kan verlenen;
3° sedert een onafgebroken periode van drie jaar voorafgaand aan de geboorte op permanente en affectieve wijze samenwoont met diegene ten aanzien van wie de afstamming vaststaat en bij wie het kind zijn hoofdverblijfplaats heeft, en niet is verbonden door een band van bloedverwantschap die leidt tot een huwelijksverbod waarvoor de Koning geen ontheffing kan verlenen. Het bewijs van samenwoning en hoofdverblijf wordt geleverd aan de hand van een uittreksel uit het bevolkingsregister. [4 De voorwaarde onder 2° en 3° inzake de hoofdverblijfplaats van het kind is niet van toepassing wanneer het kind levenloos wordt geboren.]4
Slechts één werknemer heeft het recht op [4 geboorteverlof]4, zoals bedoeld in het vorige lid, ter gelegenheid van de geboorte van eenzelfde kind. De werknemers, die recht op [4 geboorteverlof]4 openen door het [3 derde lid]3 respectievelijk [4 ...]4 2° en 3°, hebben achtereenvolgens voorrang op elkaar.
Het recht op moederschapsverlof, zoals bedoeld in artikel 39 van de arbeidswet van 16 maart 1971, sluit, in voorkomend geval, voor een zelfde ouder het recht op [4 geboorteverlof]4 uit, dat wordt geopend door de vorige leden.
Het recht op [4 geboorteverlof]4, dat wordt geopend door het [3 derde lid]3, wordt, in voorkomend geval, in mindering gebracht van het recht op adoptieverlof, zoals bedoeld in artikel 30ter. Het brengt in voorkomend geval, evenmin andere burgerlijke, sociale of economische rechten met zich mee.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels inzake de toekenning van [4 geboorteverlof]4, bij voldoen aan de voorwaarden zoals omschreven in het [3 derde lid]3.]1
Gedurende de eerste drie dagen afwezigheid geniet de werknemer het behoud van zijn loon. <W 2008-12-22/32, art. 131, 069; Inwerkingtreding : 01-04-2009; zie ook art. 135>
Gedurende de volgende [4 twaalf dagen]4 [3 en de bijkomende dagen als bedoeld in het tweede lid, [4 ...]4]3 geniet de werknemer een uitkering waarvan het bedrag wordt bepaald door de Koning en die hem wordt uitbetaald in het raam van de verzekering voor geneeskundige verzorging en uitkeringen.] <W 2001-08-10/59, art. 27, 047; Inwerkingtreding : 01-07-2002>
§ 3. (oude § 3) (...) <W 2004-07-09/30, art. 292, 058; Inwerkingtreding : 25-07-2004>
(§ 3. (oude § 4) De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, (nadere regels vastleggen) inzake toepassing van het in (§ 2) bedoelde recht ten aanzien van bepaalde werknemers die niet worden tewerkgesteld in een arbeidsregeling gespreid over 5 dagen per week. In dit geval kan de Koning de bepaling van artikel 4, § 2 van de wet van 17 maart 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen niet toepasselijk verklaren. <Erratum, zie B.St. 04.10.2002, p. 45091>) <W 2002-08-02/45, art. 95, 054 Inwerkingtreding : 29-08-2002> <W 2004-07-09/30, art. 292, 058; Inwerkingtreding : 25-07-2004>
[4 § 3/1. De werknemer die gebruik wenst te maken van het recht op geboorteverlof, zoals bedoeld in paragraaf 2, stelt zijn werkgever hier vooraf van in kennis.]4
[2 § 4. De werkgever stelt geen handelingen die ertoe strekken eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer die gebruik maakt van zijn recht op [4 geboorteverlof]4, gedurende een periode die ingaat op het ogenblik [4 van de kennisgeving aan de werkgever en uiterlijk op de eerste dag van het geboorteverlof en eindigt vijf maanden te rekenen vanaf de dag van de bevalling]4, behalve om redenen die vreemd zijn aan de opname van het [4 geboorteverlof]4.
De werkgever levert het bewijs dat zulke redenen voorhanden zijn. [4 Op verzoek van de werknemer stelt de werkgever hem er schriftelijk van in kennis.]4
```

### employment-contracts-act-1978-recopy-2026-12 p-045c7c94a290f9f00d18b0c7 (context by lk-ac81ed72-edfd-432d-9177-a8d669016410, lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 130ter. <W 1985-07-17/41, art. 19, 010> De studenten beoogd in deze titel behouden ten aanzien van de verschillende regelingen inzake sociale zekerheid, hun hoedanigheid van personen ten laste.
TITEL VIII. _ (oude TITEL VII) SLOTBEPALINGEN. <W 1996-12-06/30, art. 3, 039; Inwerkingtreding : 1997-03-01>
```

### employment-contracts-act-1978-recopy-2026-12 p-3efe4ea3dd606134099805c9 (cited by lk-ac81ed72-edfd-432d-9177-a8d669016410, lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 131.Voor de toepassing van [1 de artikelen 65, [2 69, 86 en 104]2 ]1 worden de commissielonen en veranderlijke verdiensten berekend naar het loon van de twaalf voorafgaande maanden.
((Jaarlijks worden [1 de loonbedragen bepaald bij de artikelen 22bis, [3 29,]3 [2 65, 69, 86 en 104]2 ]1) [4 , evenals het budget bepaald door of krachtens artikel 39ter, § 1,]4 aangepast aan het indexcijfer van de conventionele lonen voor bedienden van het derde trimester overeenkomstig de volgende formule : het nieuwe bedrag is gelijk aan het basisbedrag vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het aanvangsindexcijfer. Het resultaat wordt afgerond (op de euro). <KB 2001-11-28/30, art. 1, 049; Inwerkingtreding : 01-01-2002 en bevestigd door W 2002-06-26/47, art. 9, 053; Inwerkingtreding : 01-01-2002> <W 2006-12-27/32, art. 180, 064; Inwerkingtreding : 07-01-2007>
De nieuwe bedragen worden in het Belgisch Staatsblad bekendgemaakt. Zij treden in werking op 1 januari van het jaar dat volgt op dat van hun aanpassing.
Voor de toepassing van het tweede lid wordt begrepen onder :
1° het indexcijfer van de conventionele lonen voor bedienden : het indexcijfer zoals vastgesteld door [2 de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg]2 op basis van de berekening van het gemiddelde van de lonen, zoals vastgesteld bij collectieve arbeidsovereenkomst van de volwassen bedienden van de particuliere sector;
2° het basisbedrag : het bedrag dat op 1 januari 1985 van kracht is;
3° het nieuwe indexcijfer : het indexcijfer van het derde trimester van 1985 en van de volgende jaren;
4° het aanvangsindexcijfer : het indexcijfer van het derde trimester van 1984.) <W 1985-01-22/30, art. 64, 009>
----------
(1)<W 2011-04-12/05, art. 31, 071; Inwerkingtreding : 01-01-2012>
(2)<W 2013-12-26/08, art. 24, 080; Inwerkingtreding : 01-01-2014>
(3)<W 2023-11-05/04, art. 22, 113; Inwerkingtreding : 01-01-2024>
(4)<W 2024-05-15/19, art. 140, 116; Inwerkingtreding : 01-04-2025>
```

### employment-contracts-act-1978-recopy-2026-12 p-f0f3a4fa988681b7b50f1bcc (context by lk-ac81ed72-edfd-432d-9177-a8d669016410, lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 131bis. <Ingevoegd bij W 1992-06-26/30, art. 100, 028; Inwerkingtreding : 10-07-1992> Het orgaan dat met toepassing van deze wet werd geraadpleegd, deelt zijn advies mee binnen twee maanden nadat het verzoek is gedaan; zoniet, wordt er niet op gewacht.
```

### employment-contracts-act-1978-recopy-2026-12 p-b8186e39b9cebdb0b56a2cce (context by lk-b17259fe-1183-4441-9840-0b82273009de)

```text
Art. 77/1.[1 § 1. Dit hoofdstuk is van toepassing op de bedienden en de werkgevers die onder het toepassingsgebied vallen van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.
§ 2. De toepassing van de regeling voorzien in dit hoofdstuk is evenwel beperkt tot de ondernemingen in moeilijkheden bedoeld in § 4 die gebonden zijn door :
1° een collectieve arbeidsovereenkomst, gesloten in het paritair comité en neergelegd ter griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg;
2° bij ontstentenis van een collectieve arbeidsovereenkomst bedoeld in 1°, voor de ondernemingen met een vakbondsafvaardiging, een collectieve arbeidsovereenkomst gesloten op het niveau van de onderneming. Indien binnen de twee weken na het opstarten van de onderhandelingen, via de formele uitnodiging van de vakbondsafvaardiging, om te komen tot het sluiten van een collectieve arbeidsovereenkomst op het niveau van de onderneming, geen resultaten worden bereikt, kan de werkgever de regeling bedoeld in dit hoofdstuk vooralsnog toepassen voor zover hij gebonden is door een ondernemingsplan bedoeld in dit artikel, dat is goedgekeurd overeenkomstig de procedure voorzien in § 3;
3° bij ontstentenis van een collectieve arbeidsovereenkomst als bedoeld in 1°, voor de ondernemingen zonder vakbondsafvaardiging, een ondernemingsplan als bedoeld in dit artikel, dat is goedgekeurd overeenkomstig de procedure voorzien in § 3;
4° bij ontstentenis van een collectieve arbeidsovereenkomst bedoeld in 1°, voor de ondernemingen zonder vakbondsafvaardiging, een collectieve arbeidsovereenkomst.
Het bij 2° en 3° bepaalde ondernemingsplan heeft bindende kracht ten aanzien van de bedienden en de werkgever in de onderneming.
De collectieve arbeidsovereenkomsten en de ondernemingsplannen bepaald in de punten 1° tot 4° moeten :
- uitdrukkelijk vermelden dat ze gesloten zijn in het kader van dit hoofdstuk;
- worden neergelegd ter griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg;
- maatregelen bevatten tot maximaal behoud van de tewerkstelling;
- het bedrag van het supplement bedoeld in artikel 77/4, § 7 vermelden;
- de duurtijd van de volledige schorsing van de overeenkomst of van de regeling van de gedeeltelijke arbeid bepalen, zonder dat die duurtijd de maximale duurtijd bepaald in artikel 77/7 mag overschrijden.
§ 3. Het ondernemingsplan bedoeld in § 2, eerste lid, 2° en 3°, moet door de onderneming samen met een gemotiveerde aanvraag bij aangetekend schrijven worden overgemaakt aan de Directeur-generaal van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
De Directeur-generaal legt het betrokken ondernemingsplan onmiddellijk ter beslissing voor aan de Commissie " Ondernemingsplannen " bedoeld in het hoofdstuk 3 van Titel 1 van de wet van 1 februari 2011 houdende verlenging van de crisismaatregelen en uitvoering van het interprofessioneel akkoord.
De Commissie neemt binnen de twee weken na ontvangst van het ondernemingsplan een gemotiveerde beslissing op basis van volgende criteria :
- de onderneming voldoet aan de voorwaarden tot erkenning als onderneming in moeilijkheden overeenkomstig de bepalingen van § 4;
- het ondernemingsplan voldoet aan de bepalingen van § 2;
- er wordt aangetoond dat de toepassing van de regeling voorzien in het ondernemingsplan leidt tot het vermijden van ontslagen.
De gemotiveerde beslissingen van deze Commissie worden door de Directeur-generaal van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg overgemaakt aan de betrokken ondernemingen [4 en aan de Rijksdienst voor Arbeidsvoorziening]4.
```

### employment-contracts-act-1978-recopy-2026-12 p-8c20bda94e5e192d46478809 (cited by lk-b17259fe-1183-4441-9840-0b82273009de)

```text
§ 4. Onder onderneming in moeilijkheden wordt begrepen :
1° de onderneming, in de zin van de juridische entiteit, met een substantiële daling van minimum 10 % van de omzet of de productie in één van de vier kwartalen voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk, vergeleken met hetzelfde kwartaal [2 [3 [4 ...]4 van een van de twee kalenderjaren die de aanvraag voorafgaat]3 ]2; als deze daling niet voortvloeit uit het laatste kwartaal voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk, dan moet de dalende trend worden bevestigd in het of de daaropvolgende kwarta(a)l(en), voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk. Als bewijs van de daling in de omzetcijfers wordt de btw-aangifte van de betreffende kwartalen als bijlage toegevoegd.
De substantiële daling van 10 % van de productie moet :
- betrekking hebben op de volledige productie van de onderneming;
- bekomen worden door een weging in functie van de belangrijkheid van de diverse producten in het productieproces en aanleiding geven tot een daaraan gerelateerde daling van de productieve arbeidsuren van de werknemers;
- bewezen worden door de indiening van een dossier dat, naast de btw-aangiften van alle betreffende kwartalen, ook documenten bevat die de vereiste daling inzake productie aantonen en die de gevolgde berekeningswijze toelichten, zoals boekhoudkundige stukken en verslagen overgemaakt aan de ondernemingsraad;
2° de onderneming, in de zin van de technische bedrijfseenheid bedoeld bij artikel 14 van de wet van 20 september 1948 houdende organisatie van het bedrijfsleven, of van de juridische entiteit of van de vestigingseenheid in de zin van de wet van 16 januari 2003 tot oprichting van een Kruispuntbank van Ondernemingen, die, tijdens het kwartaal voorafgaand aan het kwartaal tijdens het welke het formulier bedoeld bij artikel 77/3 wordt betekend, een aantal dagen tijdelijke werkloosheid wegens economische redenen voor werklieden kent van ten minste 10 % van het globaal aantal aan de Rijksdienst voor Sociale Zekerheid aangegeven dagen;
3° de onderneming, in de zin van de juridische entiteit, met een substantiële daling van de bestellingen van minimum 10 % in één van de vier kwartalen voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk, vergeleken met hetzelfde kwartaal [2 [3 [4 ...]4 van een van de twee kalenderjaren die de aanvraag voorafgaat]3 ]2; als deze daling niet voortvloeit uit het laatste kwartaal voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk, dan moet de dalende trend worden bevestigd in het of de daaropvolgende kwarta(a)l(en) voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk.
[3 4° de onderneming die door de minister van Werk wordt erkend als onderneming in moeilijkheden op basis van onvoorziene omstandigheden die op korte termijn een substantiële daling van de omzet, de productie of het aantal bestellingen tot gevolg hebben.]3
De substantiële daling van 10 % van de bestellingen moet :
- betrekking hebben op alle bestellingen van de onderneming;
- bekomen worden door een weging in functie van de belangrijkheid van de diverse bestellingen en aanleiding geven tot een daaraan gerelateerde daling van de productieve arbeidsuren van de werknemers;
- bewezen worden door de indiening van een dossier dat, naast ten indicatieve titel de btw-aangiften van alle betreffende kwartalen, ook alle documenten bevat die de vereiste daling inzake bestellingen aantonen en die de gevolgde berekeningswijze toelichten, zoals boekhoudkundige stukken en verslagen overgemaakt aan de ondernemingsraad.
[5 In afwijking op het algemene principe voorzien in deze paragraaf, kan een onderneming die niet onderworpen is aan de btw het bewijs leveren dat haar omzet, productie of bestellingen zijn gedaald op basis van alle documenten of rechtvaardigingsstukken van boekhoudkundige aard, andere dan btw-aangiften.]5
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de criteria tot erkenning van onderneming in moeilijkheden bedoeld in deze paragraaf wijzigen.
De Koning kan eveneens, bij een besluit vastgesteld na overleg in de Ministerraad, het referentiejaar bedoeld in deze paragraaf wijzigen.
§ 5. Wanneer de onderneming haar ondernemingsplan overmaakt bij aangetekend schrijven aan de Directeur-generaal van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg, moet zij het bewijs leveren dat zij voldoet aan één van de criteria van onderneming in moeilijkheden zoals bepaald in § 4, daarbij gebruik makend van het formulier en zijn bijlagen als bedoeld in artikel 77/3.
Wanneer de onderneming voor de periode bepaald in § 4, eerste lid, 2°, de toepassing van de regelingen voorzien in artikel 51 voor werklieden van ten minste 10 % van het globaal aantal aan de Rijksdienst voor Sociale Zekerheid aangegeven dagen inroept, moet zij het bewijs daarvan leveren door een verklaring op eer, daarbij gebruik makend van het formulier en zijn bijlagen, als bedoeld in artikel 77/3.
De bovenvermelde documenten en formulieren moeten gevoegd worden bij de aanvraag bepaald in § 3.
§ 6. De Commissie bedoeld in § 3, staat voor de ondernemingsplannen bedoeld in § 2, eerste lid, 3°, een afwijking toe op het bedrag van het supplement bedoeld in artikel 77/4, § 7, indien aan volgende voorwaarden is voldaan :
```

### employment-contracts-act-1978-recopy-2026-12 p-e2afb4d9bf3a8d3fc3bc6b72 (cited by lk-b17259fe-1183-4441-9840-0b82273009de)

```text
1° de onderneming heeft daartoe een akkoord gesloten met alle bedienden uit de onderneming;
2° de onderneming toont aan dat er effectief overleg geweest is met alle bedienden uit de onderneming.
De Commissie bedoeld in § 3, kan voor de ondernemingsplannen bedoeld in § 2, eerste lid, 2° en 3°, een afwijking toestaan op het bedrag bedoeld in artikel 77/4, § 7, indien de Commissie dit verantwoord acht. Deze beslissing moet bij unanimiteit genomen worden.
Het bedrag van het supplement vastgesteld in toepassing van deze paragraaf mag niet minder dan 2 euro zijn.]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 17, 071; Inwerkingtreding : 01-01-2012>
(2)<KB 2015-12-13/01, art. 1, 081; Inwerkingtreding : 01-01-2016>
(3)<W 2016-05-16/01, art. 28, 082; Inwerkingtreding : 02-06-2016>
(4)<W 2020-03-06/04, art. 25, 096; Inwerkingtreding : 01-05-2020>
(5)<W 2023-11-05/04, art. 15, 113; Inwerkingtreding : 03-12-2023>
Afdeling 2. - [1 Regeling van volledige schorsing van de uitvoering van de overeenkomst en regeling van gedeeltelijke arbeid]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 18, 071; Inwerkingtreding : 01-01-2012>
```

### employment-contracts-act-1978-recopy-2026-12 p-80661a834de5d1381d0c9210 (context by lk-b17259fe-1183-4441-9840-0b82273009de)

```text
Art. 77/2. [1 De werkgever waarvan de onderneming voldoet aan één van de voorwaarden bedoeld in artikel 77/1, § 4, en die gebonden is door een collectieve arbeidsovereenkomst of een ondernemingsplan bedoeld in afdeling 1 van dit hoofdstuk, kan gebruik maken van de bepalingen van deze afdeling.]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 19, 071; Inwerkingtreding : 01-01-2012>
```

### employment-contracts-act-1978-recopy-2026-12 p-a30d4872bd4f01a2bd77d86d (context by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
Art. 8. Wanneer werknemers, aangeworven onder de in de artikelen 2, 3, 4 en 5 gestelde voorwaarden, verplicht zijn, met het oog op de uitvoering van de overeengekomen arbeid, groepen of ploegen van werknemers te organiseren of te leiden, wordt van rechtswege vermoed dat zij handelen als gevolmachtigde van de werkgever in hun betrekkingen met de werknemers die de groepen of ploegen vormen.
Het tegenbewijs is niet toegelaten.
```

### employment-contracts-act-1978-recopy-2026-12 p-51fd8bacc14ff36e18cc996d (cited by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
Art. 9. De arbeidsovereenkomst voor een bepaalde tijd of voor een duidelijk omschreven werk moet voor iedere werknemer afzonderlijk schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop de werknemer in dienst treedt.
Is er geen geschrift waaruit blijkt dat de arbeidsovereenkomst voor een bepaalde tijd of voor een duidelijk omschreven werk is gesloten, dan gelden voor deze arbeidsovereenkomst dezelfde voorwaarden als voor de arbeidsovereenkomsten voor onbepaalde tijd.
De schriftelijke vaststelling van een overeenkomst voor een bepaalde tijd of voor een duidelijk omschreven werk is niet vereist in de bedrijfstakken en voor de categorieën van werknemers waarvoor die vorm van arbeidsovereenkomst toegestaan is ingevolge een collectieve arbeidsovereenkomst die door de Koning algemeen verbindend is verklaard.
```

### employment-contracts-act-1978-recopy-2026-12 p-9f0fabf9dfadb2b93b7fe90e (context by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
Art. 10. Wanneer de partijen verscheidene opeenvolgende arbeidsovereenkomsten voor een bepaalde tijd hebben afgesloten zonder dat er een onderbreking is, toe te schrijven aan de werknemer, worden zij verondersteld een overeenkomst voor onbepaalde tijd te hebben aangegaan, behalve wanneer de werkgever het bewijs levert dat deze overeenkomsten gerechtvaardigd waren wegens de aard van het werk of wegens andere wettige redenen.
(De Koning kan de gevallen bepalen waarin de werkgever dit bewijs niet mag leveren.
De bepalingen van dit artikel zijn ook van toepassing op de overeenkomsten voor een duidelijk omschreven werk.) <W 1989-12-22/31, art. 188, 019; Inwerkingtreding : 09-01-1990>
```

### employment-contracts-act-1978-recopy-2026-12 p-afab4b4a0761b5a329647668 (context by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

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

### employment-contracts-act-1978-recopy-2026-12 p-de9fd65be2fb90befd11ddbb (cited by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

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

### employment-contracts-act-1978-recopy-2026-12 p-9206c05e2de15eb75ff2a5ee (context by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
Inhoudstafel
TITEL I. _ DE ARBEIDSOVEREENKOMST IN HET ALGEMEEN.
HOOFDSTUK I. _ Algemene bepalingen.
```

### flexi-job-act-2015-11-16 p-769088125754519f89086873 (cited by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
Art. 7.Wanneer de werknemer een uitzendkracht is, moet de in artikel 6 bedoelde raamovereenkomst niet worden opgemaakt. In dat geval worden de in artikel 6 opgesomde vermeldingen opgenomen in de overeenkomst als bedoeld [1 in artikel 7, 2°, van de wet]1 van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers.
Bij ontstentenis van de in artikel 6 opgesomde vermeldingen in de betrokken overeenkomst, kunnen de arbeidsovereenkomsten die in dat kader worden gesloten niet worden beschouwd als een flexi-jobarbeidsovereenkomst.
----------
(1)<W 2018-12-21/49, art. 44, 008; Inwerkingtreding : 27-01-2019>
Onderafdeling 2. - De arbeidsovereenkomst
```

### flexi-job-act-2015-11-16 p-eb26e03cd475b85bf7f22b56 (cited by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
Art. 8. De flexi-jobarbeidsovereenkomst wordt gesloten voor een bepaalde tijd of voor een duidelijk omschreven werk.
```

### flexi-job-act-2015-11-16 p-484f8869d57f52545d8fc443 (cited by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
Art. 9. De flexi-jobarbeidsovereenkomst wordt geregeld door de bepalingen van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten behalve voor wat de bijzondere bepalingen in deze afdeling betreft.
```

### flexi-job-act-2015-11-16 p-38a6af6c8693b61a41b3aedb (cited by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
Art. 10. De flexi-jobarbeidsovereenkomst kan schriftelijk of mondeling worden gesloten.
```

### flexi-job-act-2015-11-16 p-aed1b12aafaf41b8b5c4a8df (context by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
Art. 11.In geval van een variabel werkrooster, zijn [1 ...]1 onderafdeling 2 van afdeling 2 van hoofdstuk 4 van titel II van de programmawet van 22 december 1989 en artikel 38bis van de arbeidswet van 16 maart 1971 niet van toepassing.
----------
(1)<W 2022-10-07/09, art. 29, 010; Inwerkingtreding : 10-11-2022>
Onderafdeling 3. - Gemeenschappelijke bepalingen
```

### flexi-job-act-2015-11-16 p-7a078f2e8fc904fcd4368fb3 (context by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
----------
(1)<W 2017-12-25/01, art. 37, 005; Inwerkingtreding : 01-01-2018>
Onderafdeling 1. - De raamovereenkomst.
```

### flexi-job-act-2015-11-16 p-303ced4ca7b4752238fddeef (cited by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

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

### fod-waso-flexi-job-contract p-fc929c8e20320e1c90ae2658 (context by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
Welke afwijkende bepalingen zijn van toepassing in het arbeidsrecht?
In het kader van een flexi-job moeten twee overeenkomsten gesloten worden: een voorafgaandelijke raamovereenkomst en een flexi-jobarbeidsovereenkomst. Na het sluiten van de raamovereenkomst wordt een flexi-jobarbeidsovereenkomst gesloten voor elke tewerkstelling van de werknemer.
```

### fod-waso-flexi-job-contract p-86dc2c61b0175bf32a27557a (cited by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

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

### fod-waso-flexi-job-contract p-744127048429e5d3882dfe63 (context by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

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

### flexi-job-act-2015-11-16 p-aceca4e3bcc3b0310979d3a3 (context by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
HOOFDSTUK 2. - Nieuw beleid [1 ...]1
----------
(1)<W 2017-12-25/01, art. 32, 005; Inwerkingtreding : 01-01-2018>
Afdeling 1. - Toepassingsgebied en definities
```

### flexi-job-act-2015-11-16 p-c1e140d997c865da3fc9c4f9 (cited by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73; excerpt; retrieve the complete passage with source.passages)

```text
Art. 2.[1 § 1. Dit hoofdstuk is van toepassing op werknemers en werkgevers die onderworpen zijn aan de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, met uitzondering van artikel 1ter, behoudens gehele of gedeeltelijke uitsluiting zoals bepaald in dit artikel.
§ 2. Voor wat de in paragraaf 1 bedoelde werknemers en werkgevers betreft die ressorteren onder de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, kunnen de sociale partners overeenkomen om flexi-job tewerkstelling geheel of gedeeltelijk uit te sluiten of geheel of gedeeltelijk opnieuw toe te laten.
De gehele of gedeeltelijke uitsluiting of toelating gebeurt bij in Ministerraad overlegd koninklijk besluit op unanieme vraag van het bevoegde paritair comité of subcomité en op voorwaarde dat de sociale partners hierover een collectieve arbeidsovereenkomst hebben afgesloten op het niveau van het paritair comité of subcomité.
§ 3. Voor wat de in paragraaf 1 bedoelde werknemers en werkgevers betreft die opgenomen zijn in artikel 1, § 1 en § 3, 1°, van de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel of in de wet van 21 maart 1991 betreffende de hervorming van sommige economische overheidsbedrijven, kunnen de bevoegde ministers van de federale of gefedereerde entiteiten vragen om flexi-job tewerkstelling geheel of gedeeltelijk uit te sluiten of geheel of gedeeltelijk opnieuw toe te laten.
De gehele of gedeeltelijke uitsluiting of toelating gebeurt bi
[... 4466 characters after]
```

### flexi-job-act-2015-11-16 p-c900990aa62751af051ab281 (context by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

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

### flexi-job-amendment-act-2026-06-28 p-e8c2c4c81462d74c4d919076 (context by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
Art. 16. De bezoldigingen betaald of toegekend voor prestaties die vóór 1 juli 2026 worden geleverd in uitvoering van een flexi-jobarbeidsovereenkomst, blijven onderworpen aan artikel 38, § 1, eerste lid, 29°, en § 5/1, van het Wetboek van de inkomstenbelastingen 1992, zoals van toepassing vóór 1 juli 2026.
HOOFDSTUK 8. - Inwerkingtreding
```

### flexi-job-amendment-act-2026-06-28 p-0b37c0551110c6976e84df86 (cited by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
Art. 17. Deze wet treedt in werking op 1 juli 2026.
```

### flexi-job-amendment-act-2026-06-28 p-333f981a6e34e58d16610be5 (context by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken. - 56K1526/009 Integraal Verslag : 17 juni 2026
```

### pc124-cao-2026-10-15-flexi-jobs p-6f96d149865dec9f0607a729 (context by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
Artikel 3. Een flexi-job tewerkstelling als Article 3. L'occupation dans le cadre d'un flexi-
arbeider door een onderneming bedoeld in job en tant qu'ouvrier par une entreprise visée à
```

### pc124-cao-2026-10-15-flexi-jobs p-7298866a6eadbe7abb337dc1 (cited by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
artikel 1 is uitgesloten voor het uitvoeren op een l'article 1er est exclue pour effectuer, sur un
tijdelijke of mobiele bouwplaats van chantier temporaire ou mobile, des travaux liés
werkzaamheden met betrekking tot het à la réalisation de l'ouvrage, tels que visés à
realiseren van het bouwwerk, zoals bedoeld in l'article 50bis de l'arrêté royal du 25 janvier 2001
```

### pc124-cao-2026-10-15-flexi-jobs p-fd31282f00801ccb013ac038 (cited by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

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

### pc124-cao-2026-10-15-flexi-jobs p-3b75581616381826aee85d26 (context by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
Artikel 4. In afwijking op de uitsluiting bepaald in Article 4. Par dérogation à l'exclusion prévue à
```

### pc124-cao-2026-10-15-flexi-jobs p-8b0f6ed37977fcfbed76c1f2 (cited by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
artikel 3, 1e lid mogen gepensioneerden onder l'article 3, alinéa 1er, les pensionnés peuvent,
bepaalde voorwaarden wel met een flexi-job sous certaines conditions, être engagés sous
overeenkomst worden aangeworven door een contrat flexi-job par une entreprise visée à
onderneming bedoeld in artikel 1 voor de in l'article 1er pour les travaux visés à l'article 3,
```

### pc124-cao-2026-10-15-flexi-jobs p-d4e3db47c08c1d863046aa36 (cited by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
artikel 3, 1 e lid bedoelde werkzaamheden: alinéa 1er:
Om een flexi-job overeenkomst te kunnen Pour pouvoir conclure un contrat flexi-job pour
aangaan voor de in artikel 3, 1e lid bedoelde les travaux visés à l'article 3, alinéa 1er, le
werkzaamheden moet de gepensioneerde pensionné doit satisfaire aux conditions
voldoen aan de voorwaarden betreffende de relatives à la formation de base en sécurité
basisveiligheidsopleiding zoals bepaald in prévues à l'article 50bis de l'arrêté royal du 25
```

### pc124-cao-2026-10-15-flexi-jobs p-9e5fd1d257cf07c94ef1355c (context by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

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

### pc124-cao-2026-10-15-flexi-jobs p-b8fbfff853629a0e54116226 (context by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
Artikel 7. In de ondernemingen met een Article 7. Dans les entreprises disposant d'une
syndicale afvaardiging, wordt deze afvaardiging délégation syndicale, cette délégation est
geïnformeerd over het inzetten van flexi-jobs in informée du recours aux flexi-jobs dans
de onderneming. l'entreprise.
Hoofdstuk 4 - Geldigheidsduur Chapitre 4- Durée de validité
```

### pc124-cao-2026-10-15-flexi-jobs p-43803c41e23c3814476710f5 (cited by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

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

### pc124-cao-2026-10-15-flexi-jobs p-f1240f4a203a0decb3b246ad (context by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
overeenkomst bepaalde uitsluitingen in elk convention cessent en tout état de cause de
gevalte vervallen. produire leurs effets.
```

### pc124-cao-2026-10-15-flexi-jobs p-e94e3231a2fd2049aec1685c (cited by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
Artikel 9. Deze collectieve arbeidsovereen­ Article 9. La présente convention collective de
komst vervangt de collectieve arbeidsovereen­ travail remplace la convention collective de
komst van 16juli 2026 betreffende de flexi-jobs travail du 16 juillet 2026 relative aux flexi-jobs
(registratienummer: 201194/CO/1240000). (numéro d'enregistrement : 201194/CO/
1240000).
CAO flexi-jobs -15/10/2026 — CCT flexi-jobs - 5
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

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

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### temporary-work-act-1987 p-5e6dd55c3438e9e5ac0e2235 (context by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
Art. 3. Wanneer de partijen, met inachtneming van de bepalingen van dit hoofdstuk, opeenvolgende arbeidsovereenkomsten sluiten voor de uitvoering van tijdelijke arbeid in de zin van deze wet, worden zij niet verondersteld een overeenkomst voor onbepaalde tijd te hebben aangegaan.
```

### temporary-work-act-1987 p-d048651c742be8156407bc54 (cited by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73; excerpt; retrieve the complete passage with source.passages)

```text
Art. 4.(� 1.) Deze overeenkomst moet schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop de werknemer in dienst treedt. <W 2007-06-03/81, art. 8, 014; Inwerkingtreding : 02-08-2007>
De reden, alsmede in voorkomend geval, de duur van de overeenkomst en de reden van de vervanging moeten in de bij het eerste lid bedoelde overeenkomst worden opgenomen. [2 Deze overeenkomst vermeldt ook de duur en de nadere regels betreffende de proeftijd.]2
Bij ontstentenis van een geschrift overeenkomstig het eerste en tweede lid, gelden voor deze overeenkomst uitsluitend de regels inzake de voor onbepaalde tijd gesloten arbeidsovereenkomsten. In dat geval kan de werknemer echter binnen zeven dagen na de indiensttreding zonder opzegging noch vergoeding een einde maken aan de overeenkomst.
(� 2. De arbeidsovereenkomst voor uitvoering van tijdelijke arbeid ondertekend met behulp van de elektronische handtekening die wordt gecre�erd door de elektronische identiteitskaart of door middel van een elektronische handtekening die voldoet aan dezelfde veiligheidswaarborgen als de elektronische handtekening die door de elektronische identiteitskaart wordt gecre�erd, wordt gelijkgesteld met de papieren arbeidsovereenkomst voor uitvoering van tijdelijke arbeid ondertekend door middel van een handgeschreven handtekening.
De Koning kan bij een besluit vastgesteld na overleg in de Ministerraad en na advies van de Nationale Arbeidsraad bepalen aan welke veiligheidswaarborgen andere systemen van elektronische handtekening dan de elektronische handtekening die door de elektronische identiteitskaart wordt gecre�erd dienen te voldoen.
Alle aanbieders van een systeem voor het gebruik van de elektronische handtekening kunnen door het Beheerscomit� van de Kruispuntbank voor Sociale Zekerheid laten vaststellen dat hun systeem beantwoordt aan de voorwaarden gesteld door het in het vorige lid genoemd koninklijk besluit. Een lijst van aanbieders van een systeem voor het gebruik van de elektronische handtekening die hun vrijwillige aangifte voor een opname op deze lijst hebben gedaan en wier aangifte aanvaard is wordt door het Beheerscomit� van de Kruispuntbank voor Sociale Zekerheid opgemaakt en ter bekrachtiging doorgestuurd naar de minister die Werk onder zijn bevoegdheid heeft. Indie
[... 3975 characters after]
```

### temporary-work-act-1987 p-3c05ae97a4d6be648e8c1bcb (context by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
Art. 5.Behoudens strijdige overeenkomst worden de eerste drie arbeidsdagen als proeftijd beschouwd. Tot bij het verstrijken van die tijdsduur mag ieder van de partijen de overeenkomst be�indigen, zonder opzegging noch vergoeding.
[2 De overeenkomst bedoeld in het eerste lid kan een afwijkende proeftijd voorzien op voorwaarde dat de duur van de overeengekomen proeftijd in verhouding staat tot de verwachte duur van de overeenkomst en de aard van het werk.]2
[1 Ingeval een uitzendkracht, via opeenvolgende arbeidsovereenkomsten voor uitzendarbeid, in dezelfde functie [2 ...]2 en bij dezelfde gebruiker tewerkgesteld wordt, zijn opeenvolgende proeftermijnen verboden.]1
[2 Wanneer een werknemer via opeenvolgende arbeidsovereenkomsten voor uitvoering van tijdelijke arbeid in dezelfde functie wordt tewerkgesteld, zijn opeenvolgende proefperiodes verboden.]2
----------
(1)<W 2013-12-26/08, art. 74, 019; Inwerkingtreding : 01-01-2014>
(2)<W 2022-10-07/09, art. 24, 032; Inwerkingtreding : 10-11-2022>
```

### temporary-work-act-1987 p-0bd06f56040565c07efd725f (context by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
Art. 7. Voor de toepassing van deze wet, wordt verstaan onder :
1� uitzendbureau : de onderneming waarvan de activiteit erin bestaat uitzendkrachten in dienst te nemen om hen ter beschikking van gebruikers te stellen met het oog op de uitvoering van een bij of krachtens hoofdstuk I van deze wet toegelaten tijdelijke arbeid;
2� arbeidsovereenkomst voor uitzendarbeid : de overeenkomst waarbij een uitzendkracht zich tegenover een uitzendbureau verbindt om, tegen loon, een bij of krachtens hoofdstuk I van deze wet toegelaten tijdelijke arbeid bij een gebruiker te verrichten;
3� uitzendkracht : de werknemer die zich door een arbeidsovereenkomst voor uitzendarbeid verbindt om ter beschikking van ��n of meer gebruikers te worden gesteld.
```

### temporary-work-act-1987 p-e04a92885deedab6ceea2b3f (cited by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
Art. 8.[1 � 1. Geen bewijs wordt toegelaten tegen het vermoeden dat de overeenkomst bedoeld onder artikel 7, 2�, een arbeidsovereenkomst is.
De bepalingen van de artikelen 2, 3 en 5 zijn van toepassing op de arbeidsovereenkomst voor uitzendarbeid.
� 2.[2 ...]2
De arbeidsovereenkomst voor uitzendarbeid moet schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop de uitzendkracht in dienst treedt.
Voor de toepassing van [2 het eerste lid]2 wordt de elektronisch ondertekende overeenkomst beschouwd als een schriftelijke overeenkomst, op voorwaarde dat de elektronische ondertekening gebeurt :
- door een gekwalificeerde elektronische handtekening of een gekwalificeerd elektronisch zegel, bedoeld in respectievelijk artikel 3.12. en 3.27. van Verordening (EU) nr. 910/2014 van het Europees Parlement en de Raad van 23 juli 2014 betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/EG,
- of door een andere elektronische handtekening die toelaat de identiteit van de partijen, hun instemming met de inhoud van de overeenkomst en het behoud van de integriteit van die overeenkomst te verzekeren. In geval van betwisting is het aan het uitzendbureau om aan te tonen dat deze elektronische handtekening daadwerkelijk deze functies verzekert.
� 3. Bij ontstentenis van een geschrift overeenkomstig de bepalingen van paragraaf 2 gelden voor de arbeidsovereenkomst voor uitzendarbeid uitsluitend de regels inzake de voor onbepaalde tijd gesloten arbeidsovereenkomsten. In dat geval kan de uitzendkracht echter binnen zeven dagen na de indiensttreding, zonder opzegging noch vergoeding, een einde maken aan de overeenkomst.
Het vorige lid is evenwel niet van toepassing wanneer de volgende voorwaarden cumulatief vervuld zijn:
1� [2 ...]2
2� het uitzendbureau heeft voorafgaand aan de indiensttreding een ontwerp van elektronische arbeidsovereenkomst ter ondertekening toegezonden aan de uitzendkracht, doch de uitzendkracht heeft dat ontwerp van elektronische arbeidsovereenkomst niet ondertekend uiterlijk op het tijdstip waarop hij in dienst treedt;
3� de uitzendkracht heeft zijn arbeidsprestaties bij de gebruiker aangevat op het tijdstip zoals bepaald in het ontwerp van arbeidsovereenkomst als bedoeld in de bepaling onder 2�;
4� het uitzendbureau heeft de indiensttreding van de uitzendkracht aangegeven, in overeenstemming met het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling en met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, uiterlijk op het tijdstip waarop de uitzendkracht zijn arbeidsprestaties bij de gebruiker heeft aangevat.
� 4. Een exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst voor uitzendarbeid wordt opgeslagen bij een verlener van een elektronische archiveringsdienst die of bij een uitzendbureau dat voor eigen rekening dergelijke dienst verleent. Deze elektronische opslag is kosteloos in hoofde van de uitzendkracht en dient ten minste gewaarborgd te worden totdat een termijn van vijf jaar te rekenen vanaf het einde van de arbeidsovereenkomst voor uitzendarbeid is verstreken. De toegang van de uitzendkracht tot het bewaarde exemplaar wordt op elk moment gewaarborgd. Drie maanden voor het verstrijken van deze periode vraagt de verlener van de elektronische archiveringsdienst of het uitzendbureau aan de uitzendkracht, via aangetekende zending, wat er dient te gebeuren met het bij hem bewaarde exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst voor uitzendarbeid.
Wanneer de uitzendkracht dit wenst, maakt de verlener van de elektronische archiveringsdienst of het uitzendbureau dit document, in een leesbare en gebruiksklare vorm, over aan de vzw SIGeDIS, opgericht overeenkomstig artikel 12 van het koninklijk besluit van 12 juni 2006 tot uitvoering van Titel III, hoofdstuk II, van de wet van 23 december 2005 betreffende het generatiepact, met het oog op een overname van de elektronische archiveringsdienst.
Indien de door de Koning aangewezen ambtenaren erom verzoeken, dan moet het uitzendbureau onmiddellijk het exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst aan hen kunnen voorleggen dat opgeslagen wordt bij de verlener van een elektronische archiveringsdienst die aangewezen is conform artikel 6, � 1, 17�, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen, of bij haarzelf.
Voor de toepassing van deze paragraaf wordt onder "elektronische archiveringsdienst" verstaan: een dienst zoals bepaald bij artikel I.18.17� en 18�, van het Wetboek van economisch recht.
De elektronische archiveringsdienst dient te voldoen aan de voorwaarden inzake gekwalificeerde elektronische archivering die vastgesteld worden door boek XII, titel 2, van het Wetboek van economisch recht.]1
----------
(1)<W 2016-08-30/10, art. 2, 025; Inwerkingtreding : 01-10-2016>
```

### temporary-work-act-1987 p-004a668fe9eaa50f9aba4cb3 (context by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
(2)<W 2026-05-18/10, art. 26, 035; Inwerkingtreding : 11-06-2026>
```

### employment-contracts-act-1978-recopy-2026-12 p-84cb47c1f964c71563711595 (context by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
Art. 122. De Koning kan, op voorstel van de bevoegde paritaire comités en na advies van de Nationale Arbeidsraad of, bij ontstentenis van voorstellen van paritaire comités, op voorstel van de Nationale Arbeidsraad, sommige categorieën studenten, hetzij zonder meer, hetzij mits bepaalde regelen uit het toepassingsgebied van deze wet sluiten.
```

### employment-contracts-act-1978-recopy-2026-12 p-1479940fe2896f923ad29af6 (cited by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
Art. 123. De overeenkomst voor een tewerkstelling van studenten welke onder de toepassing van deze titel valt, moet voor ieder student afzonderlijk schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop hij in dienst treedt.
```

### employment-contracts-act-1978-recopy-2026-12 p-35846d3fa7b5fd11dd394afa (context by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
Art. 124.Het in artikel 123 bedoelde geschrift moet vermelden :
1° de identiteit, de geboortedatum, de woonplaats en eventueel de verblijfplaats van de partijen;
2° de datum van het begin en het einde van de uitvoering van de overeenkomst;
3° de plaats van de uitvoering van de overeenkomst;
(4° een beknopte beschrijving van de uit te oefenen functie of functies;) <W 1995-03-21/32, art. 1, 034; Inwerkingtreding : 01-05-1995>
(5°) de arbeidsduur per dag en per week;
(6°) de toepasselijkheid van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers;
(7°) het overeengekomen loon, en ingeval dit niet vooraf kan vastgesteld worden, de wijze en de basis van berekening van het loon;
(8°) het tijdstip waarop het loon wordt uitbetaald;
(9°) [2 ...]2
(10°) de plaats van huisvesting wanneer de werkgever er zich toe verbonden heeft de student te huisvesten;
(11°) het bevoegde paritair comité.
(12° de aanvang en het einde van de gewone arbeidsdag, het tijdstip en de duur van de rusttijden, de dagen van regelmatige onderbreking van de arbeid;
13° de plaats waar en de manier waarop de persoon te bereiken is, die overeenkomstig het Algemeen Reglement voor de Arbeidsbescherming is aangewezen om de eerste hulp te verlenen;
14° de plaats waar de bij hetzelfde reglement vereiste verbandkist zich bevindt;
15° in voorkomend geval, de namen en contactmogelijkheden van de werknemersvertegenwoordigers in de ondernemingsraad;
16° in voorkomend geval, de namen en de contactmogelijkheden van de werknemersvertegenwoordigers in het comité [1 voor preventie en bescherming op het werk]1;
17° in voorkomend geval, de namen en contactmogelijkheden van de leden van de vakbondsafvaardiging;
18° het adres en het telefoonnummer van de bedrijfs- of interbedrijfsgeneeskundige dienst;
19° het adres en het telefoonnummer van de Inspectie van de sociale wetten van het district waarin de student wordt tewerkgesteld;
```

### employment-contracts-act-1978-recopy-2026-12 p-4ae8aa2a281314333f6f349f (context by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
Art. 125. (Een afschrift van de in artikel 123 bedoelde overeenkomst wordt binnen zeven dagen, volgend op het begin van de uitvoering van de overeenkomst, door de werkgever meegedeeld aan de door de Koning aangewezen ambtenaar, samen met het afschrift van het bewijsschrift van ontvangst door de student van het arbeidsreglement bedoeld in artikel 15 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.) <W 1995-03-21/32, art. 2, 034; Inwerkingtreding : 01-05-1995>
Na advies van het bevoegde paritair comité kan de Koning bijzondere modaliteiten vaststellen voor de mededeling van het afschrift van de overeenkomst.
(De werkgever die de gegevens zoals door de Koning bepaald krachtens artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, heeft medegedeeld aan de instelling, die belast is met de inning van de sociale zekerheidsbijdragen, overeenkomstig de door de Koning bepaalde nadere regelen, is vrijgesteld van de verplichting tot het meedelen aan de overeenkomstig het eerste lid door de Koning aangewezen ambtenaar van de afschriften bedoeld in hetzelfde lid.) <W 2002-02-21/39, art. 2, 051; Inwerkingtreding : 01-10-2001>
```

### employment-contracts-act-1978-recopy-2026-12 p-a6120d8e02f04f2b12b849f6 (cited by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
Art. 126. <W 1995-03-21/32, art. 3, 034; Inwerkingtreding : 01-05-1995> (Wanneer er geen geschrift is overeenkomstig de bepalingen van de artikelen 123 en 124, of geen mededeling van de gegevens zoals door de Koning bepaald krachtens artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, aan de instelling, die belast is met de inning van de sociale zekerheidsbijdragen, overeenkomstig de door de Koning bepaalde nadere regelen, dan kunnen de overeenkomsten voor een tewerkstelling welke bij deze wet is bedoeld, door de studenten te allen tijde worden beëindigd zonder naleving van een opzeggingstermijn en zonder vergoeding.) <W 2002-02-21/39, art. 4, 052; Inwerkingtreding : onbepaald >
Wanneer er geen geschrift is overeenkomstig de bepalingen van artikel 123, of wanneer in het opgestelde geschrift de vermeldingen ontbreken inzake de datum van het begin en van het einde van de uitvoering van de overeenkomst, het werkrooster of inzake de verwijzing naar het toepasselijke werkrooster in het arbeidsreglement, dan gelden voor de werkgever inzake deze overeenkomst dezelfde voorwaarden als voor de arbeidsovereenkomst voor onbepaalde tijd.
Het vorige lid is niet van toepassing wanneer de werkgever kan bewijzen dat het ontbreken van de vermelding van het werkrooster of van de verwijzing naar het toepasselijk werkrooster in het arbeidsreglement de student geen enkele schade berokkent.
```

### employment-contracts-act-1978-recopy-2026-12 p-638bf1e82e5e03cc312039c9 (context by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
Art. 127.[1 De eerste drie arbeidsdagen worden als proeftijd beschouwd. Tot bij het verstrijken van die tijdsduur mag ieder van de partijen de overeenkomst beëindigen, zonder opzegging noch vergoeding.]1
[2 Wanneer een student via opeenvolgende arbeidsovereenkomsten voor tewerkstelling van studenten in dezelfde functie wordt tewerkgesteld, zijn opeenvolgende proefperiodes verboden.]2
----------
(1)<W 2013-12-26/08, art. 22, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2022-10-07/09, art. 25, 105; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978-recopy-2026-12 p-ff344a3bcaea2f28763e27e1 (context by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
Art. 11bis.<W 1981-06-23/04, art. 1, 003> De arbeidsovereenkomst gesloten voor deeltijdse arbeid moet voor iedere werknemer afzonderlijk schriftelijk worden vastgesteld, uiterlijk op het tijdstip waarop de werknemer de uitvoering van zijn overeenkomst aanvangt.
Dit geschrift moet de overeengekomen deeltijdse arbeidsregeling en werkrooster vermelden.
Het werkrooster van deeltijdse arbeid kan variabel zijn. [2 In dat geval wordt het vastgesteld volgens de regels bepaald in het arbeidsreglement. Dit moet blijken uit de in het eerste lid bedoelde overeenkomst, die daarnaast, in afwijking van het tweede lid, slechts de overeengekomen deeltijdse arbeidsregeling moet vermelden.]2 (De wekelijkse arbeidsduur, berekend overeenkomstig de bepalingen vastgesteld door artikel 26bis, § 1, [1 zevende lid]1, van de arbeidswet van 16 maart 1971, moet echter gemiddeld worden gerespecteerd over een periode van maximum één trimester. Een collectieve arbeidsovereenkomst, gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités (of, bij ontstentenis, het arbeidsreglement) kan de periode verlengen tot maximum één jaar. Ze kan verlengd worden door de Koning voor de werknemers en de werkgevers die niet onderworpen zijn aan de wet van 5 december 1968.) <W 1989-12-22/31, art. 182, 019; Inwerkingtreding : 30-03-1990> <W 1996-07-26/32, art. 40, 038; Inwerkingtreding : onbepaald > <W 1998-12-04/31, art. 10, 041; Inwerkingtreding : 27-12-1998>
[2 Zo er geen overeenkomstig de voorgaande leden gesteld geschrift is, kan de werknemer de deeltijdse arbeidsregeling en werkrooster kiezen die hem het meest gunstig zijn onder dewelke die worden toegepast in de onderneming.]2
(De wekelijkse arbeidsduur van de deeltijds tewerkgestelde werknemer die in de bij het eerste lid bedoelde overeenkomst is overeengekomen, mag niet lager liggen dan een [3 tiende]3 van de wekelijkse arbeidsduur van de voltijds tewerkgestelde werknemers die in de onderneming tot dezelfde categorie behoren. Bij ontstentenis van voltijds tewerkgestelde werknemers die in de onderneming tot dezelfde categorie behoren moet men zich houden aan de arbeidsduur die in dezelfde bedrijfssector van toepassing is.
De Koning kan, bij in Ministerraad overlegd besluit, en onder de voorwaarden die Hij vaststelt, toestaan dat afgeweken wordt van de grens van een [3 tiende]3 in de bedrijfstakken, de bedrijfscategorieën of de ondernemingstakken of voor de categorieën van werknemers of werken waarop deze grens niet kan toegepast worden.
(Een zelfde afwijking kan eveneens worden vastgesteld in een collectieve arbeidsovereenkomst, gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.
Indien deze collectieve arbeidsovereenkomst wordt afgesloten buiten het bevoegd paritair orgaan, dient zij te worden goedgekeurd door dit paritair orgaan.) <W 2005-07-20/41, art. 96, 060; Inwerkingtreding : 08-08-2005>
Wanneer de overeenkomst prestaties vastlegt die lager liggen dan de grenzen die door of krachtens deze wet zijn vastgesteld, is het loon nochtans verschuldigd op basis van deze minimumgrenzen.) <W 1989-12-22/31, art. 182, 019; Inwerkingtreding : 30-03-1990>
----------
(1)<W 2013-08-17/26, art. 5, 079; Inwerkingtreding : 01-10-2013 (zie KB 2013-09-11/02, art. 8 >
(2)<W 2017-03-05/03, art. 57, 085; Inwerkingtreding : 01-10-2017>
(3)<W 2026-05-18/10, art. 5, 119; Inwerkingtreding : 01-06-2026>
```

### employment-contracts-act-1978-recopy-2026-12 p-0fba22ef30c84a2e4765b228 (cited by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
Art. 11ter.(§ 1.) <W 1985-01-22/30,art. 58, 009> Hij die een werknemer vervangt wiens arbeidsovereenkomst is geschorst om een andere reden dan gebrek aan werk wegens economische oorzaken, slecht weer, staking of lock-out, kan in dienst worden genomen onder voorwaarden die afwijken van deze wet, wat de duur van de overeenkomst en de opzeggingstermijn betreft.
De reden, de identiteit van de vervangen werknemer(s) en de voorwaarden van die indienstneming moeten schriftelijk voor elke werknemer afzonderlijk worden vastgesteld uiterlijk op het tijdstip waarop deze werknemer in dienst treedt.
De duur van de overeenkomstig de bepalingen van dit artikel gesloten vervangingsovereenkomst mag niet langer zijn dan twee jaar.
Wanneer de partijen verschillende opeenvolgende vervangingsovereenkomsten hebben gesloten, zonder dat er een onderbreking is, toe te schrijven aan de werknemer, mag de totale duur van die opeenvolgende overeenkomsten niet langer zijn dan twee jaar.
Is er geen geschrift of werd de door het derde en het vierde lid bepaalde termijn van twee jaar overschreden, dan gelden voor die overeenkomst dezelfde voorwaarden als voor de overeenkomst voor onbepaalde tijd.
(§ 2. De bepalingen van § 1 kunnen eveneens toegepast worden wanneer een werknemer wordt in dienst genomen ter vervanging van een persoon wiens rechtspositie eenzijdig door de overheid is geregeld en die zijn ambt niet of slechts deeltijds uitoefent.) <W 1991-07-20/31, art. 114, 025; Inwerkingtreding : 1991-08-11>
[1 § 3. De bepalingen van paragraaf 1 kunnen eveneens worden toegepast wanneer een werknemer wordt in dienst genomen om een arbeidsongeschikte werknemer, die met toepassing van artikel 31/1 van deze wet tijdelijk met akkoord van de werkgever een aangepast of ander werk uitvoert, te vervangen voor de arbeidsuren uit zijn normale arbeidsregeling waarop die arbeidsongeschikte werknemer geen arbeidsprestaties levert.]1
----------
(1)<W 2018-01-15/02, art. 25, 086; Inwerkingtreding : 15-02-2018>
```

### employment-contracts-act-1978-recopy-2026-12 p-dffcaf1c169ee4f877187075 (context by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
Art. 11quater. [1 Onverminderd de artikelen 10, 10bis en 11ter, en onverminderd artikel 104 van de Herstelwet van 22 januari 1985 houdende sociale bepalingen, mag de totale duur van de opeenvolging van één of meerdere arbeidsovereenkomsten voor een bepaalde tijd of voor een duidelijk omschreven werk en één of meerdere vervangingsovereenkomsten zonder dat er een onderbreking is, toe te schrijven aan de werknemer, niet langer zijn dan twee jaar. Wordt deze duur overschreden, dan gelden voor die overeenkomst dezelfde voorwaarden als voor de overeenkomst voor onbepaalde tijd.
Voor de toepassing van het eerste lid wordt eenmalig buiten beschouwing gelaten, de vervangingsovereenkomst die volgt op verschillende opeenvolgende arbeidsovereenkomsten voor een bepaalde tijd of voor een duidelijk omschreven werk die gerechtvaardigd zijn wegens de aard van het werk of wegens andere wettige redenen zoals bedoeld in artikel 10, zonder dat evenwel de totale duur van deze opeenvolging van overeenkomsten langer mag zijn dan drie jaar.]1
----------
(1)<Ingevoegd bij W 2023-03-20/08, art. 2, 111; Inwerkingtreding : 08-05-2023>
```

### employment-contracts-act-1978-recopy-2026-12 p-5ec1a0b5eefe1f42daa5e418 (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43, lk-c18c5e9e-272b-4bf7-8226-f8cbd3de1798)

```text
Art. 22bis.<Ingevoegd bij W 2006-12-27/32, art. 179; Inwerkingtreding : 07-01-2007> § 1. Onder scholingsbeding wordt verstaan het beding waarbij de werknemer, die gedurende de uitvoering van zijn arbeidsovereenkomst een vorming volgt op kosten van de werkgever, zich ertoe verbindt om aan deze laatste een gedeelte van de vormingskosten terug te betalen ingeval hij de onderneming verlaat voor het einde van de overeengekomen periode.
Bij collectieve arbeidsovereenkomst gesloten in het bevoegde paritair comité en algemeen verbindend verklaard door de Koning kunnen bepaalde categorieën van werknemers en/of vormingen worden uitgesloten van de toepassing van het scholingsbeding.
§ 2. Op straffe van nietigheid moet het beding schriftelijk worden vastgesteld, voor elke werknemer afzonderlijk ten laatste op het moment waarop de door het betrokken beding beoogde vorming een aanvang neemt.
Het kan enkel worden bepaald in het kader van een arbeidsovereenkomst gesloten voor onbepaalde duur.
§ 3. Het geschrift moet het volgende bevatten :
1° een omschrijving van de overeengekomen vorming, de duur van de vorming en de plaats waar de vorming zal doorgaan;
2° de kost van deze vorming of in het geval waarin de kost niet kan worden bepaald in zijn geheel, de kostenelementen die toelaten om de waarde te schatten van de vorming; de vergoeding verschuldigd aan de werknemer in het kader van de uitvoering van de arbeidsovereenkomst evenals verplaatsings- of verblijfskosten kunnen geen onderdeel vormen van de vormingskost;
3° de begindatum en de geldingsduur van het scholingsbeding vastgesteld overeenkomstig paragraaf 5. Indien de vorming aanleiding geeft tot het afleveren van een attest, valt de begindatum van de gelding van het scholingsbeding samen met de aflevering daarvan;
4° het terug te betalen bedrag van een gedeelte van de scholingskosten dat ten laste is genomen door de werkgever met betrekking tot dewelke de werknemer zich ertoe verbindt deze te betalen na afloop van de vorming, dit bedrag wordt op degressieve wijze uitgedrukt in functie van de geldingsduur van het scholingsbeding; dit bedrag mag niet hoger liggen dan de grenzen vastgesteld door paragraaf 5.
De Koning kan, op voorstel van het bevoegde paritair orgaan, voormelde bepalingen wijzigen of vervolledigen.
§ 4. Het scholingsbeding wordt geacht onbestaande te zijn :
- wanneer het jaarloon 16 100 euro niet overschrijdt;
- wanneer het niet gaat om een specifieke vorming die toelaat om nieuwe professionele competenties te verwerven die desgevallend ook buiten de onderneming kunnen gevaloriseerd worden;
[3 - wanneer de aan de werknemer gegeven vorming voortvloeit uit een wettelijke of reglementaire bepaling om het beroep waarvoor de werknemer werd aangeworven uit te oefenen;
- wanneer de vorming geen duur van 80 uren bereikt of een waarde gelijk aan het dubbel van het gemiddeld minimum maandinkomen, zoals vastgesteld, voor de werknemers van [5 18 jaar of meer]5, bij collectieve arbeidsovereenkomst gesloten door de Nationale Arbeidsraad.]3
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 28.580 EUR <VARIA 2007-11-30/31, art. M, Inwerkingtreding : 01-01-2008>>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 29.729 EUR <VARIA 2008-11-12/30, art. M, Inwerkingtreding : 01-01-2009>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 30.327 EUR <VARIA 2009-10-27/01, art. M; Inwerkingtreding : 01-01-2010>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 30.535 EUR )<VARIA 2010-11-12/14, art. M; Inwerkingtreding : 01-01-2011>
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 31.467 EUR <VARIA 2011-11-22/01, art. M, 075; Inwerkingtreding : 01-01-2012>)
```

### employment-contracts-act-1978-recopy-2026-12 p-40b36279f31fd66a70b8f8a0 (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43, lk-c18c5e9e-272b-4bf7-8226-f8cbd3de1798)

```text
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 32.254 EUR <VARIA 2012-10-23/04, art. M; Inwerkingtreding : 01-01-2013>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 32.886 EUR <VARIA 2013-10-25/01, art. M; Inwerkingtreding : 01-01-2014>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.203 EUR <VARIA 2014-12-09/01, art. M; Inwerkingtreding : 01-01-2015>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.221 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)
§ 5. De geldingsduur van het scholingsbeding mag niet meer dan drie jaar bedragen en moet worden vastgesteld rekening houdend met de kost en de duur van de vorming.
Het bedrag van terugbetaling verschuldigd door de werknemer ingeval de duur overeengekomen in het scholingsbeding niet wordt gerespecteerd mag niet meer bedragen dan :
- 80 % van de vormingskost ingeval van vertrek van de werknemer voor 1/3 van de overeengekomen periode;
- 50 % van de vormingskost ingeval van vertrek van de werknemer tussen 1/3 en uiterlijk 2/3 van de overeengekomen periode;
- 20 % van de vormingskost ingeval van vertrek van de werknemer na 2/3 van de overeengekomen periode.
In elk geval mag dit bedrag nooit meer dan 30 % van het jaarlijks loon van de werknemer bedragen.
§ 6. Het scholingsbeding heeft geen uitwerking wanneer een einde wordt gesteld aan de overeenkomst, hetzij [1 gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst]1, hetzij na deze periode door de werkgever zonder dringende reden, of door de werknemer omwille van een dringende reden.
Het scholingsbeding heeft geen uitwerking wanneer de arbeidsovereenkomst wordt beëindigd in het kader van een herstructurering zoals bedoeld door de wet van 23 december 2005 betreffende het generatiepact en zijn uitvoeringsbesluiten.
§ 7. De werknemer blijft de bezitter van zijn diploma's of certificaten en moet beschikken over het origineel of een door de opleidingsinstantie gewaarmerkt afschrift of het scholingsbeding al dan niet uitwerking heeft.
[2 § 8. [4 De voorwaarden in paragraaf 4, eerste en derde gedachtestreepje, zijn niet van toepassing]4 indien het scholingsbeding betrekking heeft op een opleiding voor een beroep dat of een functie die voorkomt op de lijsten van knelpuntberoepen of moeilijk in te vullen functies van de Gewesten. De plaats van tewerkstelling bepaalt welke van deze lijsten van toepassing is.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad en na advies van de Nationale Arbeidsraad, een lijst opmaken die afwijkt van de lijsten zoals vermeld in het eerste lid.]2
[6 § 9. De opleidingen voorzien in artikel 21 van de wet van 7 oktober 2022 houdende gedeeltelijke omzetting van Richtlijn (EU) 2019/1152 van het Europees Parlement en van de Raad van 20 juni 2019 betreffende transparante en voorspelbare arbeidsvoorwaarden in de Europese Unie kunnen niet het voorwerp uitmaken van een scholingsbeding.]6
----------
(1)<W 2013-12-26/08, art. 13, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2018-10-14/15, art. 2, 091; Inwerkingtreding : 10-11-2018>
(3)<W 2019-04-07/06, art. 13, 094; Inwerkingtreding : 29-04-2019>
```

### employment-contracts-act-1978-recopy-2026-12 p-935468092eba26ee8973c77b (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
(4)<W 2019-04-07/06, art. 14, 094; Inwerkingtreding : 29-04-2019>
(5)<W 2022-05-08/02, art. 17, 103; Inwerkingtreding : 01-04-2022; Opheffing : 30-06-2022>
(6)<W 2022-10-07/09, art. 22, 105; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978-recopy-2026-12 p-d3fd3e69f84d33af01320aa9 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 23. (Van de werknemer mag een borgtocht alleen worden gevraagd overeenkomstig de bepalingen voorzien in een collectieve arbeidsovereenkomst, of, bij gebrek aan een dergelijke overeenkomst, in een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad en bij koninklijk besluit algemeen verbindend verklaard.) <W 1985-07-18/33, art. 2, 011>
Elke borgtocht, bestemd om de nakoming van de verplichtingen van de werknemer te waarborgen moet in bewaring worden gegeven bij de Nationale Bank van België, bij de Deposito- en Consignatiekas, bij de Algemene Spaar- en Lijfrentekas, bij het Gemeentekrediet van België, bij een bank of bij een private spaarkas beheerd volgens de bepalingen van het koninklijk besluit van 23 juni 1967.
De inbewaringgeving geschiedt op naam van de werknemer, met vermelding van de bestemming.
De werkgever geeft de borgtocht in bewaring binnen vijftien dagen na de datum, waarop zij door de werknemer is gestort of op zijn loon ingehouden.
Door het feit alleen van de inbewaringgeving verkrijgt de werkgever voor elke schuldvordering wegens de gehele of gedeeltelijke niet-nakoming van de verplichtingen van de werknemer een voorrecht op de borgtocht.
Het bedrag van de borgtocht kan alleen dan aan de werknemer terugbetaald of in handen van de werkgever gestort worden, wanneer partijen het eens zijn of een uittreksel uit een in kracht van gewijsde gegane rechterlijke beslissing wordt overgelegd.
De omvang van de borgtocht mag het bedrag van zes maanden loon niet overschrijden.
```

### unified-status-act-2013-12-26 p-47141779587a13949be5ac3f (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43, lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 111. De opzeggingen betekend vóór de inwerkingtreding van deze wet blijven al hun gevolgen behouden.
```

### unified-status-act-2013-12-26 p-410555a40393beaa1a6aa1c1 (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 112. De artikelen 13, 18 tot 20, 22 en 74 zijn van toepassing op de arbeidsovereenkomsten waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf 1 januari 2014.
```

### unified-status-act-2013-12-26 p-03bcdd9e4ff062efd4da28e8 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 113. De mogelijkheid van opzegging van een arbeidsovereenkomst voor een bepaalde tijd of voor een duidelijk omschreven werk, bepaald bij artikel 40, § 2, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, gewijzigd door artikel 15, is slechts van toepassing op dergelijke overeenkomsten gesloten vanaf 1 januari 2014.
```

### unified-status-act-2013-12-26 p-47f88950b4c8709eaa6e7471 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 12. In dezelfde wet wordt een artikel 37/11 ingevoegd, luidende :
"Art. 37/11. In geval van opzegging door de werkgever met het oog op een stelsel van werkloosheid met bedrijfstoeslag, kunnen de opzeggingstermijnen worden verkort tot minimaal 26 weken als de onderneming erkend is als onderneming in moeilijkheden of in herstructurering overeenkomstig hoofdstuk VII van het koninklijk besluit van 3 mei 2007 tot regeling van het stelsel van werkloosheid met bedrijfstoeslag.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels en voorwaarden van deze mogelijkheid.".
Afdeling 2. - Wijzigingsbepalingen
```

### unified-status-act-2013-12-26 p-3f64f6b79eb92a3933d93278 (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 13. In artikel 22bis, § 6, eerste lid, van dezelfde wet, ingevoegd bij de wet van 27 december 2006, worden de woorden "tijdens de proefperiode" vervangen door de woorden "gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst".
```

### unified-status-act-2013-12-26 p-17be64f789f9aa7b9e503d9c (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 14. In artikel 39, § 1, van dezelfde wet worden de volgende wijzigingen aangebracht :
1° in het eerste lid worden de woorden "59, 82, 83, 84 en 115" vervangen door de woorden "37/2, 37/5, 37/6 en 37/11";
2° na het tweede lid worden de volgende twee leden ingevoegd :
"Wanneer het lopend loon of de voordelen verworven krachtens de overeenkomst geheel of gedeeltelijk veranderlijk zijn, wordt voor het veranderlijke gedeelte het gemiddelde genomen van de twaalf voorafgaande maanden of, in voorkomend, geval het gedeelte van die twaalf maanden tijdens hetwelk de werknemer in dienst was.
Voor de werknemers die forfaitair worden betaald, wordt het weekloon dat nodig is om de opzeggingsvergoeding te berekenen, verkregen door het maandloon te vermenigvuldigen met drie en te delen door dertien.".
```

### employment-contracts-act-1978-recopy-2026-12 p-ee8b2d0f85d835fb8bffbe51 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43, lk-c18c5e9e-272b-4bf7-8226-f8cbd3de1798)

```text
Art. 22. De werkgever is aansprakelijk voor het gebrekkig werk, te wijten aan de slechte hoedanigheid van de door hem geleverde grondstoffen, gegevens, gereedschappen of apparatuur.
```

### fod-waso-employment-contracts-amounts-2026-01-01 p-9fbb45708a37779d4e2f3352 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Deel deze pagina via...
Printen
```

### fod-waso-employment-contracts-amounts-2026-01-01 p-bd059509e72943d64bc8bb43 (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Aanpassing op 1 januari 2026 van de loonbedragen bepaald bij de wet van 3 juli 1978
Gepubliceerd op
24 november 2025
in
Theme
Arbeidsovereenkomsten
Vanaf 1 januari 2026 worden de loonbedragen bepaald bij de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten aangepast aan het algemene indexcijfer van de conventionele lonen voor bedienden (B.S. 13/11/2025).
De nieuwe bedragen op 01/01/2026 zijn:
44.447 euro,
88.895 euro.
Deze bedragen van jaarlijkse verloning van de werknemers bepalen:
de wettelijkheid van het niet-concurrentiebeding van arbeiders en bedienden;
de wettelijkheid van het arbitragebeding van bedienden;
de modaliteiten inzake toepassing van het scholingsbeding.
Het maandelijks loonbedrag, dat als drempel dient in het kader van de extra toeslag bij tijdelijke werkloosheid buiten het geval van overmacht (artikel 29 WAO), wordt op 01/01/2026 op 4.284 EUR gebracht.
Het bedrag van het eenmalig forfaitair budget met het oog op het volgen en bekostigen van inzetbaarheidsbevorderende maatregelen (artikel 39ter WAO), wordt op 01/01/2026 op 1.840 EUR gebracht
```

### fod-waso-employment-contracts-amounts-2026-01-01 p-fc6f20bdce0ba7469bbdaf17 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Nieuwsbrief
Schrijf u in voor onze nieuwsbrief!
E-mail
GDPR
Ik bevestig hierbij dat de informatie die in dit formulier is ingevuld, kan worden gebruikt voor het versturen van de nieuwsbrief (zie onze privacyverklaring)
Laat dit veld leeg
Home
Nieuws
```

### pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06 p-5460b4850f86f3cada92aa4b (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 3. In de voormelde collectieve arbeidsovereenkomst van Art. 3. Dans la convention collective de travail précitée du 12 juin 2014
12 juni 2014 betreffende diverse arbeidsvoorwaarden wordt na hoofd- relative aux conditions de travail diverses, un nouveau chapitre Vbis est
stuk V (Kosten verbonden aan medische schifting en tachograaf) een inséré après le chapitre V (Frais liés à la sélection médicale et au
nieuw hoofdstuk Vbis ingevoerd dat als volgt luidt : tachygraphe), qui est rédigé comme suit :
″HOOFDSTUK Vbis. — Kosten verbonden aan de opleidingen vakbekwaam- ″CHAPITRE Vbis. — Coûts liés aux formations aptitude professionnelle
heid chauffeurs (code 95) des chauffeurs (code 95)
```

### pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06 p-6f9764cc80371f7c767812fc (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 7bis. De opleidingskosten, verplaatsingskosten, examenkosten Art. 7bis. Les coûts de formation, de déplacement, d’examen et
en administratieve kosten van de opleidingen en de bijkomende administratifs des formations et des formations complémentaires
opleidingen van vakbekwaamheid chauffeurs (code 95), moeten gedra- d’aptitude professionnelle des chauffeurs (code 95), doivent être
gen worden door de werkgever.″. supportés par l’employeur.″.
HOOFDSTUK III. — Geldigheidsduur CHAPITRE III. — Durée de validité
```

### pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06 p-0206dbd04986d6b0f2093e0f (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 4. La présente convention collective de travail entre en vigueur
1 september 2019. Degene die deze opleiding in 2019 heeft gevolgd, kan le 1er septembre 2019. Celui qui a suivi cette formation en 2019 peut
een aanvraag tot terugbetaling vanaf 1 oktober indienen. introduire une demande de remboursement du coût à partir du
1er octobre.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de Sa durée de validité et ses modalités de dénonciation sont identiques
voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betref- à celles de la convention collective de travail précitée du 12 juin 2014
fende diverse arbeidsvoorwaarden die zij wijzigt. relative aux conditions de travail diverses qu’elle modifie.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 6 mars 2020.
6 maart 2020.
De Minister van Werk, La Ministre de l’Emploi,
N. MUYLLE N. MUYLLE
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2020/201008] [2020/201008]
6 MAART 2020. — Koninklijk besluit waarbij algemeen verbindend 6 MARS 2020. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 30 sep- collective de travail du 30 septembre 2019, conclue au sein de la
tember 2019, gesloten in het Paritair Comité voor het bouwbedrijf, Commission paritaire de la construction, modifiant la convention
tot wijziging van de collectieve arbeidsovereenkomst van collective de travail du 12 juin 2014 relative aux catégories
12 juni 2014 betreffende de arbeiderscategorieën (1) d’ouvriers (1)
```

### pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06 p-e96b99a6a9c5f01cb2632fb3 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06 p-e0b889600dfee82182a9b3c7 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition de la Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06 p-25050c81814fcd11fbd2fb7b (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 30 september 2019, du 30 septembre 2019, reprise en annexe, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de Commission paritaire de la construction, relative à la modification de la
wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 convention collective de travail du 12 juin 2014 relative aux conditions
betreffende diverse arbeidsvoorwaarden. de travail diverses.
```

### pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06 p-e7e33f61a660db31b622df1e (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de
van dit besluit. l’exécution du présent arrêté.
Gegeven te Brussel, 6 maart 2020. Donné à Bruxelles, le 6 mars 2020.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, La Ministre de l’Emploi,
N. MUYLLE N. MUYLLE
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
BELGISCH STAATSBLAD — 13.05.2020 — MONITEUR BELGE 33849
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 30 september 2019 Convention collective de travail du 30 septembre 2019
Wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 Modification de la convention collective de travail du 12 juin 2014
betreffende diverse arbeidsvoorwaarden (Overeenkomst geregis- relative aux conditions de travail diverses (Convention enregistrée le
treerd op 14 november 2019 onder het nummer 155211/CO/124) 14 novembre 2019 sous le numéro 155211/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06 p-213e2bf76e10fa93ffd2f6e3 (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
33848 BELGISCH STAATSBLAD — 13.05.2020 — MONITEUR BELGE
HOOFDSTUK IV. — Diverse bepalingen CHAPITRE IV. — Dispositions diverses
```

### pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06 p-1e12845a83616471d792d1b4 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 4. De bijzondere aanvullende vorstvergoeding wordt aan de Art. 4. L’indemnité-gel complémentaire spéciale est payée aux ayants
gerechtigden respectievelijk in de loop van de maanden juni 2020 droit respectivement pendant le mois de juin 2020 et de juin 2021 par
en juni 2021 uitbetaald door Constructiv, op basis van de inlichtingen Constructiv, sur la base des renseignements fournis par les organismes
verstrekt door de bij artikel 8 van de statuten van Constructiv beoogde de paiement, visés à l’article 8 des statuts de Constructiv.
uitbetalingsinstellingen.
De vergoeding wordt slechts uitbetaald wanneer ze minimum L’indemnité n’est payée que lorsqu’elle s’élève à minimum 15 EUR.
15 EUR bedraagt. In voorkomend geval wordt ze samen met de Le cas échéant, elle est payée ensemble avec l’indemnité pour l’exercice
vergoeding voor het volgende dienstjaar uitbetaald indien het totaal suivant lorsque le montant total des indemnités s’élève à minimum
van de vergoedingen minimum 15 EUR bedraagt. 15 EUR.
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-92a00f778fd0a8e5a16bcb0a (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 6. Les frais liés à la sélection et à la surveillance médicale des Art. 6. De kosten die verbonden zijn aan de geneeskundige schifting
conducteurs de véhicules à moteur, tel qu’instauré par l’arrêté royal en het geneeskundig toezicht op de bestuurders van motorvoertuigen,
du 23 mars 1998 (Moniteur belge du 30 avril 1998), sont pris en charge ingesteld door het koninklijk besluit van 23 maart 1998 (Belgisch
par l’employeur. Le coût administratif est remboursé par le travailleur Staatsblad van 30 april 1998), worden gedragen door de werkgever. De
s’il quitte volontairement l’entreprise ou est licencié pour motif grave administratieve kost wordt terugbetaald door de werknemer, indien hij
dans l’année d’obtention du permis. de onderneming vrijwillig verlaat of ontslagen wordt omwille van
dringende reden binnen het jaar van het bekomen van het bewijs.
23728 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-3874b65e820b4486bed8247a (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 7. L’employeur prend à sa charge les frais liés à la carte Art. 7. De werkgever neemt de kosten op zich die verbonden zijn
personnelle pour l’utilisation du tachygraphe. Si l’ouvrier concerné aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de
quitte volontairement l’entreprise ou est licencié pour motif grave dans betrokken arbeider binnen de 5 jaar de onderneming verlaat of
les 5 ans, il doit alors rembourser une partie de ces frais à l’employeur ontslagen wordt om dringende redenen, dan dient hij een deel van deze
(proportionnellement au temps écoulé). kost (pro rata temporis) terug te betalen.
CHAPITRE VI. — Durée de validité HOOFDSTUK VI. — Geldigheidsduur
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-5b2d817a0ef729f2b1a03ed0 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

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

### work-transparency-directive-transposition-act-2022-10-07 p-d3499167eab41b78da56f173 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 20. De werkgever kan zijn werknemer niet verbieden om buiten zijn werkrooster te werken voor een of meerdere andere werkgevers of hem om die reden te onderwerpen aan een nadelige behandeling, behalve indien dit wettelijk is toegelaten.
Afdeling 3. - Verplichte opleidingen
```

### work-transparency-directive-transposition-act-2022-10-07 p-5586e368a5e669841a6ef211 (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 21. De werkgever moet kosteloos aan zijn werknemer de opleidingen aanbieden wanneer die noodzakelijk zijn voor de werknemer om het werk waarvoor hij is aangeworven, uit te voeren en wanneer die moeten worden verstrekt door de werkgever in toepassing van een wettelijke regeling of een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.
De tijd gedurende dewelke de werknemer de opleiding volgt bedoeld in het eerste lid moet worden beschouwd als arbeidstijd.
De opleidingen bedoeld in het eerste lid vinden plaats tijdens de werkuren, tenzij kan worden aangetoond dat het organiseren ervan tijdens de werkuren onmogelijk is.
```

### work-transparency-directive-transposition-act-2022-10-07 p-b81dc7cad52b4da4f61a9c44 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 22. Artikel 22bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 27 december 2006 en laatstelijk gewijzigd bij de wet van 8 mei 2022, wordt aangevuld met een paragraaf 9, luidende:
" § 9. De opleidingen voorzien in artikel 21 van de wet van 7 oktober 2022 houdende gedeeltelijke omzetting van Richtlijn (EU) 2019/1152 van het Europees Parlement en van de Raad van 20 juni 2019 betreffende transparante en voorspelbare arbeidsvoorwaarden in de Europese Unie kunnen niet het voorwerp uitmaken van een scholingsbeding.".
Afdeling 4. - Overgang naar een andere vorm van werk
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-29cb04cc16e9964cbf6c29ff (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 58. Het beheerscomité bedoeld in artikel 23 van de statuten van Art. 58. Le comité de gestion prévu à l’article 23 des statuts de
Constructiv stelt jaarlijks een evaluatieverslag op met de volgende Constructiv établira un rapport d’évaluation annuel qui contiendra les
gegevens : données suivantes :
- de deelname van alle looncategorieën en leeftijdscategorieën aan de - la participation de toutes les catégories salariales et de toutes les
opleidingen; catégories d’âge aux formations;
- de VCA-opleidingen; - les formations VCA;
- een actieprogramma voor het volgende jaar. - un programme d’action pour l’année suivante.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-c2b02aba753f12e84d37f0ee (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 59. Indien de werkgever de kosten heeft betaald voor het Art. 59. Si, à l’occasion de l’obtention d’un certificat de compétences
behalen van een certificaat van verworven competenties of VCA-attest, acquises ou d’une attestation VCA, le coût de ce certificat ou de cette
dient de arbeider deze kosten terug te betalen indien hij tijdens het jaar attestation a été pris en charge par l’employeur, l’ouvrier est tenu de
na het behalen van het certificaat of attest de onderneming vrijwillig rembourser ce coût si, dans l’année à compter à partir de l’obtention de
verlaat of ontslagen wordt wegens dringende redenen. ce certificat ou de cette attestation, il quitte volontairement l’entreprise
ou est licencié pour motif grave.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-68b43383ad0fca03262c0083 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 60. Op het ogenblik dat de arbeider een opleiding volgt, kan Art. 60. Au moment où l’ouvrier suit une formation, une clause
een scholingsbeding bij de arbeidsovereenkomst worden gevoegd d’écolage peut être ajoutée au contrat de travail conformément à
overeenkomstig artikel 22bis in de wet op de arbeidsovereenkomsten l’article 22bis dans la loi du 3 juillet 1978 sur les contrats de travail.
van 3 juli 1978.
TITEL IV. — Aanvullende stelsels en maatregelen ter bevordering TITRE IV. — Régimes et mesures complémentaires de promotion
van de tewerkstelling de l’emploi
HOOFDSTUK I. — Ontwikkeling van specifieke opleidingsprogramma’s CHAPITRE Ier. — Développement de programmes spécifiques de formation
Afdeling 1. — De opleiding van ongeschoolde arbeiders Section 1re. — Formation des travailleurs non qualifiés
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-e18c42587ddaa2f9ade6ebe8 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 4. § 1. In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124), waarvan de geldigheidsduur werd verlengd door de collectieve arbeidsovereenkomsten van 3 juli 2025 en 11 december 2025 (registratienummers : 194542/CO/124 en 197114/CO/124), wordt in hoofdstuk III (De regeling van de winteropleidingen) van titel III (Opleidings- en tewerkstellingsregelingen voor arbeiders) een artikel 42/1 toegevoegd dat als volgt luidt :
"Art. 42/1. Het Beheerscomité Building on People, bedoeld in artikel 23 van de statuten van Constructiv, is belast met de regelmatige monitoring van de winteropleidingen en met de kwaliteitscontrole van deze winteropleidingen. Binnen drie maanden na afloop van de toepassingsperiode van de winteropleidingen wordt verslag uitgebracht aan het voormelde Beheerscomité over de evolutie van het gebruik, de inhouden en de kwaliteit, de verhouding tot de andere opleidingsstelsels van deze winteropleidingen.".
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-6e3e2857f626a447929f0a1b (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
§ 2. In de voormelde collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels, wordt artikel 82, § 1, vervangen door de volgende bepaling :
"Onder voorbehoud van artikel 1 en van hoofdstuk I van titel III die worden onderworpen aan afzonderlijke bepalingen met betrekking tot hun geldigheidsduur, wordt deze collectieve arbeidsovereenkomst gesloten voor bepaalde duur. Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026.".
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-c54ba54530c301a1630269e6 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 5. In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de financiering van de sectorale opleidingsregelingen (registratienummer : 181690/CO/124), waarvan de geldigheidsduur werd verlengd door de collectieve arbeidsovereenkomsten van 3 juli 2025 en 11 december 2025 (registratienummers : 194542/CO/124 en 197114/CO/124), wordt artikel 5 vervangen door de volgende bepaling :
"Art. 5. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026.".
```

### employment-contracts-act-1978-recopy-2026-12 p-b347b80d5d4aa0bf68482a0f (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 62.
<Opgeheven bij W 2013-12-26/08, art. 37, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-3ab0087e69161397c2035a5f (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 63.Onder willekeurige afdanking wordt, voor de toepassing van dit artikel, verstaan, het ontslag van een werkman die is aangeworven voor een onbepaalde tijd, om redenen die geen verband houden met de geschiktheid of het gedrag van de werkman of die niet berusten op de noodwendigheden inzake de werking van de onderneming, de instelling of de dienst.
Bij betwisting behoort het aan de werkgever het bewijs te leveren van de voor het ontslag ingeroepen redenen.
Onverminderd artikel 39, § 1, zal de werkgever die een voor een onbepaalde tijd aangeworven werkman op willekeurige wijze afdankt, aan deze werkman een vergoeding moeten betalen die overeenstemt met het loon van zes maanden, behalve indien een andere vergoeding is vastgesteld door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
De in het derde lid bedoelde vergoeding is verschuldigd onafgezien van het feit of de werkman al dan niet met inachtneming van een opzeggingstermijn werd afgedankt; zij kan niet samen genoten worden met de vergoedingen bedoeld in artikel 39, §§ 2 en 3, van deze wet, (in de artikelen 16 tot 18 van de wet van 19 maart 1991 houdende bijzondere ontslagregeling voor de personeelsafgevaardigden in de ondernemingsraden en in de comités voor veiligheid, gezondheid en verfraaiing van de werkplaatsen alsmede voor de kandidaat-personeelsafgevaardigden,) (of in artikel 118,§3, van de herstelwet van 22 januari 1985 houdende sociale bepalingen). <KB 1991-05-21/31, art. 7, 022; Inwerkingtreding : 01-05-1991> <W 1985-01-22/30, art. 139, § 2, 009>
(NOTA :
```

### employment-contracts-act-1978-recopy-2026-12 p-3059d93f15fd968f86804121 (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Artikel 63 , gewijzigd bij de wet van 22 januari 1985 en het koninklijk besluit van 21 mei 1991, houdt op van toepassing te zijn :
1° voor wat betreft de werkgevers die onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités vallen en hun werknemers, vanaf de inwerkingtreding van een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad, algemeen verbindend verklaard door de Koning, betreffende de motivering van het ontslag door de werkgever;
2° voor wat betreft de werkgevers die niet onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités vallen en hun werknemers, vanaf de inwerkingtreding van een regeling vergelijkbaar met deze bepaald bij de collectieve arbeidsovereenkomst bedoeld in 1°;
zie <W 2013-12-26/08, art. 38, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-3be9e4e8ed77da626ecc1883 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 64.
<Opgeheven bij W 2013-12-26/08, art. 39, 080; Inwerkingtreding : 01-01-2014>
```

### nar-cao-109-dismissal-reasons p-36859db499de89a68ad1d5b2 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
De sociale partners menen dat het recht voor een werknemer om de concrete redenen die geleid hebben tot zijn
ontslag te kennen een preventief effect kan hebben ten aanzien van procedures ter betwisting van een ontslag.
Wanneer de werknemer immers geïnformeerd wordt over de concrete redenen die aan de grondslag liggen van
zijn ontslag, zal hij kunnen beoordelen of hij dit ontslag kan aanvechten op basis van de ervoor gegeven redenen
of dat hij vrede kan nemen met de ontslagbeslissing van de werkgever. De werkgever wordt er toe aangezet om
zijn beweegredenen te verduidelijken en de werknemer zal zich een geïnformeerd oordeel kunnen vormen,
waardoor gerechtelijke procedures kunnen vermeden worden.
Het recht voor een werknemer om de concrete redenen die geleid hebben tot zijn ontslag te kennen, zal er tevens
voor zorgen dat hij meer concrete elementen in handen kan hebben wanneer hij zijn ontslag aanvecht. Het zal
zodoende voor de werknemer die zijn recht geactiveerd heeft door een verzoek aan de werkgever te richten de
rechtstoegang voor een betwisting van zijn ontslag vergemakkelijken.
Het kennelijk onredelijk ontslag
De tweede krachtlijn van onderhavige collectieve arbeidsovereenkomst bestaat er in dat een schadevergoeding
wordt voorzien voor een werknemer die het slachtoffer is van een kennelijk onredelijk ontslag.
Een kennelijk onredelijk ontslag is een ontslag van een werknemer die is aangeworven voor onbepaalde tijd, dat
gebaseerd is op redenen die geen verband houden met de geschiktheid, of het gedrag van de werknemer, of die
niet berusten op de noodwendigheden inzake de werking van de onderneming, de instelling of de dienst en waar-
toe nooit beslist zou zijn door een normale en redelijke werkgever.
Bovendien wordt de uitoefening van het ontslagrecht van de werkgever afgetoetst aan hetgeen de uitoefening
ervan zou zijn door een normale en redelijke werkgever. De werkgever heeft een beleidsvrijheid wat betreft de
```

### nar-cao-109-dismissal-reasons p-208e795a7c32474db21f15f4 (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
leiding van zijn onderneming en kan een keuze maken tussen redelijke beleidsalternatieven. De toevoeging van
het woord “kennelijk” aan de notie “onredelijk” wil precies wijzen op de beleidsvrijheid van de werkgever en de
toetsing in de marge.
Door de notie kennelijk onredelijk ontslag tonen de sociale partners hun wil om te innoveren, daarbij evenwel
aansluitend bij begrippen die reeds in rechtspraak en rechtsleer ingang hadden gevonden. Het artikel 63 van de
wet van 3 juli 1978 met betrekking tot de willekeurige afdanking, dat alleen voor de werklieden gold, zal hier-
mee ophouden van toepassing te zijn. Evenwel blijft de inhoud van artikel 63 van de wet van 3 juli 1978 behou-
den tot 31 december 2015 voor de werknemers waarvoor tijdelijk een verkorte opzegging van toepassing is in
het kader van artikel 70, § 1 van de wet van 26 december 2013. Vanaf 1 januari 2016 zijn de bepalingen van
deze collectieve arbeidsovereenkomst op hen van toepassing. Voor de werknemers waarvoor structureel een
verkorte opzegging van toepassing is in het kader van artikel 70, § 4 van de wet van 26 december 2013, blijft de
inhoud van artikel 63 van de wet van 3 juli 1978 verder gelden.
cao 109/2. 12.02.2014
De werknemer kan evenwel nog steeds misbruik van het ontslagrecht door de werkgever inroepen als toepassing
van de burgerrechtelijke theorie van het rechtsmisbruik indien hij de bestanddelen ervan kan bewijzen. Eveneens
moet de werknemer dan het verband tussen de wijze van het ontslag en de schade en de omvang van de geleden
schade bewijzen.
De collectieve arbeidsovereenkomst is niet van toepassing op de werknemers die het voorwerp uitmaken van een
ontslag waarvoor de werkgever een bijzondere ontslagprocedure vastgelegd bij de wet of een collectieve ar-
beidsovereenkomst moet naleven. Voor de andere ontslagbeschermingen (bv. moederschapsbescherming) geldt
```

### nar-cao-109-dismissal-reasons p-d39da17e794af514572cdda7 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
dat de vergoedingen niet kunnen gecumuleerd worden met de schadevergoeding toegekend voor een kennelijk
onredelijk ontslag. Deze collectieve arbeidsovereenkomst raakt dus uiteraard niet aan de bestaande ontslagbe-
schermingen voorzien in specifieke wetgevingen.
Aangezien de toetsing van de kennelijke onredelijkheid van het ontslag enkel betrekking heeft op de redenen die
geleid hebben tot het ontslag, maakt het recht van de werknemer om de redenen die tot het ontslag hebben geleid
te kennen hier onlosmakelijk deel van uit.
Een aantal specifieke regels ondersteunen, naast de burgerlijke boete die de collectieve arbeidsovereenkomst
hiervoor voorziet, dat de werknemer ook werkelijk kennis krijgt van de redenen die geleid hebben tot zijn ont-
slag, zij het op eigen initiatief van de werkgever of in antwoord op een verzoek van de werknemer.
Bij een betwisting of het ontslag al dan niet kennelijk onredelijk is, wordt een regeling voorzien inzake de be-
wijslast.
Indien de werkgever de redenen van het ontslag heeft meegedeeld met inachtneming van de betreffende bepalin-
gen van de collectieve arbeidsovereenkomst, dan draagt de partij die iets aanvoert daarvan de bewijslast.
Evenwel behoort het aan de werkgever om het bewijs te leveren van de voor het ontslag ingeroepen redenen die
hij niet aan de werknemer heeft meegedeeld met inachtneming van de betreffende bepalingen van de collectieve
arbeidsovereenkomst en die aantonen dat het ontslag niet kennelijk onredelijk is.
Daarnaast behoort het aan de werknemer om het bewijs te leveren van elementen die wijzen op de kennelijke
onredelijkheid van het ontslag wanneer hij geen verzoek heeft ingediend om de redenen van zijn ontslag te ken-
nen met inachtneming van de betreffende bepalingen van de collectieve arbeidsovereenkomst.
x x x
```

### nar-cao-109-dismissal-reasons p-840ed908412a804d28794948 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
§ 5. Voor de werknemers waarvoor structureel een verkorte opzegging van toepassing is in het kader van
```

### nar-cao-109-dismissal-reasons p-ae65c5808c6452481b27a4c6 (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
artikel 70, § 4 van de wet van 26 december 2013 betreffende de invoering van een eenheidsstatuut tussen
arbeiders en bedienden inzake de opzeggingstermijnen en de carenzdag en begeleidende maatregelen is
alleen hoofdstuk V van deze collectieve arbeidsovereenkomst van toepassing.
Voor de werknemers waarvoor tijdelijk een verkorte opzegging van toepassing is in het kader van artikel
70, § 1 van de wet van 26 december 2013 is tot 31 december 2015 alleen hoofdstuk V van deze collectie-
ve arbeidsovereenkomst van toepassing. Vanaf 1 januari 2016 vallen deze werknemers onder de toepas-
sing van deze collectieve arbeidsovereenkomst, met uitzondering van hoofdstuk V.
Commentaar
De uitsluiting van ontslagen met het oog op werkloosheid met bedrijfstoeslag en in het kader van een collectief
ontslag voorzien in § 2 doet geen afbreuk aan de gebruikelijke procedures die terzake voorzien zijn in de toepas-
selijke collectieve arbeidsovereenkomsten en regelgeving.
Met “bijzondere ontslagprocedures vastgelegd bij wet” in § 3 worden bijvoorbeeld bedoeld: de procedure die
dient gevolgd te worden voor een ontslag van de werknemersvertegenwoordigers in de ondernemingsraad of in
het Comité voor Preventie en Bescherming op het Werk of de niet-verkozen kandidaten voor deze organen op
basis van de wet van 19 maart 1991 houdende bijzondere ontslagregeling voor de personeelsafgevaardigden van
de ondernemingsraden en in de comités voor veiligheid, gezondheid en verfraaiing van de werkplaatsen alsmede
voor de kandidaat-personeelsafgevaardigden of de procedure die dient gevolgd te worden voor een ontslag van
de preventieadviseurs op basis van de wet van 20 december 2002 betreffende de bescherming van de preventie-
adviseurs.
HOOFDSTUK III – HET RECHT OM DE CONCRETE REDENEN DIE TOT HET ONTSLAG HEBBEN
```

### nar-cao-109-dismissal-reasons p-b73a39b9a5b6a5a186d632b4 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
GELEID TE KENNEN
```

### nar-cao-109-dismissal-reasons p-a509baabd1c7420ec511d431 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Artikel 10
Bij betwisting wordt de bewijslast tussen de werkgever en de werknemer als volgt geregeld:
- Indien de werkgever de redenen van het ontslag heeft meegedeeld met inachtneming van artikel 5 of 6, draagt
de partij die iets aanvoert daarvan de bewijslast.
- Het behoort aan de werkgever om het bewijs te leveren van de voor het ontslag ingeroepen redenen die hij
niet aan de werknemer heeft meegedeeld met inachtneming van artikel 5 of 6 en die aantonen dat het ontslag
niet kennelijk onredelijk is.
- Het behoort aan de werknemer om het bewijs te leveren van elementen die wijzen op de kennelijke onrede-
lijkheid van het ontslag wanneer hij geen verzoek heeft ingediend om de redenen van zijn ontslag te kennen
met inachtneming van artikel 4.
cao 109/7. 12.02.2014
HOOFDSTUK V – OVERIGE BEPALINGEN
```

### nar-cao-109-dismissal-reasons p-98689c7ea4e988a7caf6f0fe (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Artikel 11
Voor de bij artikel 2, § 5 bedoelde werknemers waarop dit hoofdstuk van toepassing is wordt onder willekeurige
afdanking verstaan een ontslag van een werknemer die is aangeworven voor een onbepaalde tijd, om redenen die
geen verband houden met de geschiktheid of het gedrag van de werknemer of die niet berusten op de noodwen-
digheden inzake de werking van de onderneming, de instelling of de dienst.
Bij betwisting behoort het aan de werkgever het bewijs te leveren van de voor het ontslag ingeroepen redenen.
Onverminderd artikel 39, § 1 van de wet van 3 juli 1978, zal de werkgever die een voor een onbepaalde tijd
aangeworven werknemer op willekeurige wijze afdankt, aan deze werknemer een vergoeding moeten betalen die
overeenstemt met het loon van 6 maanden, behalve indien een andere vergoeding is vastgesteld door een door de
Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
De in het derde lid bedoelde vergoeding is verschuldigd onafgezien van het feit of de werknemer al dan niet met
inachtneming van een opzeggingstermijn werd afgedankt; zij kan niet samen genoten worden met de vergoeding
voorzien in artikel 40 van de Arbeidswet van 16 maart 1971, in de artikelen 16 tot 18 van de wet van 19 maart
1991 houdende bijzondere ontslagregeling voor de personeelsafgevaardigden in de ondernemingsraden en in de
comités voor veiligheid, gezondheid en verfraaiing van de werkplaatsen alsmede voor de kandidaat-
personeelsafgevaardigden of in artikel 118, § 3, van de herstelwet van 22 januari 1985 houdende sociale bepa-
lingen.
HOOFDSTUK VI – INWERKINGTREDING
```

### nar-cao-109-dismissal-reasons p-8f5afe53e5d2c9cdd3e3ae91 (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Artikel 12
Deze collectieve arbeidsovereenkomst wordt gesloten voor onbepaalde duur. Zij treedt in werking op 1 april
2014 voor de ontslagen gegeven of betekend vanaf die datum.
Zij kan op verzoek van de meest gerede ondertekenende partij worden herzien of opgezegd met inachtneming
van een opzeggingstermijn van zes maanden.
De organisatie die het initiatief tot herziening of opzegging neemt, moet in een gewone brief aan de Voorzitter
van de Nationale Arbeidsraad de redenen ervan aangeven en amendementsvoorstellen indienen. De andere orga-
nisaties verbinden zich ertoe deze binnen een maand na ontvangst ervan in de Nationale Arbeidsraad te bespre-
ken.
Gedaan te Brussel, op twaalf februari tweeduizend veertien.
x x x
Gelet op artikel 28 van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de
paritaire comités, vraagt de Nationale Arbeidsraad dat deze overeenkomst bij koninklijk besluit algemeen ver-
bindend wordt verklaard.
-----------------------------
cao 109/8. 12.02.2014
```

### unified-status-act-2013-12-26 p-6efb3adcc3ce869b178623ed (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 37. Artikel 62 van dezelfde wet, gewijzigd bij de wet van 17 juli 1985, wordt opgeheven.
```

### unified-status-act-2013-12-26 p-e82ddfc15d8441bdd1e2682b (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 38. Artikel 63 van dezelfde wet, gewijzigd bij de wet van 22 januari 1985 en het koninklijk besluit van 21 mei 1991, houdt op van toepassing te zijn :
1° voor wat betreft de werkgevers die onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités vallen en hun werknemers, vanaf de inwerkingtreding van een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad, algemeen verbindend verklaard door de Koning, betreffende de motivering van het ontslag door de werkgever;
2° voor wat betreft de werkgevers die niet onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités vallen en hun werknemers, vanaf de inwerkingtreding van een regeling vergelijkbaar met deze bepaald bij de collectieve arbeidsovereenkomst bedoeld in 1°.
```

### unified-status-act-2013-12-26 p-4c027d84e4578f15233aa089 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 39. Artikel 64 van dezelfde wet, gewijzigd bij de wet van 18 juli 1985, wordt opgeheven.
```

### nar-cao-109-binding-royal-decree-2014 p-3a24d59f036d073436036dac (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
BELGISCH STAATSBLAD — 20.03.2014 − Ed. 2 — MONITEUR BELGE 22613
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2014/201545] [2014/201545]
9 MAART 2014. — Koninklijk besluit waarbij algemeen verbindend 9 MARS 2014. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst nr. 109 van collective de travail n° 109 du 12 février 2014, conclue au sein du
12 februari 2014, gesloten in de Nationale Arbeidsraad, betreffende Conseil national du Travail, concernant la motivation du licencie-
de motivering van het ontslag (1) ment (1)
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### nar-cao-109-binding-royal-decree-2014 p-da3b5e1e460203e411b387e7 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
artikel 28;
Gelet op het verzoek van de Nationale Arbeidsraad; Vu la demande du Conseil national du Travail;
Op de voordracht van de Minister van Werk, Sur la proposition de la Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### nar-cao-109-binding-royal-decree-2014 p-f2cb1514f2744d57181fc38c (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst nr. 109 van no 109 du 12 février 2014, reprise en annexe, conclue au sein du Conseil
12 februari 2014, gesloten in de Nationale Arbeidsraad, betreffende de national du Travail, concernant la motivation du licenciement.
motivering van het ontslag.
```

### nar-cao-109-binding-royal-decree-2014 p-2ca2aaa81c304d77a957baaa (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé
van dit besluit. de l’exécution du présent arrêté.
Gegeven te Brussel, 9 maart 2014. Donné à Bruxelles, le 9 mars 2014.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, La Ministre de l’Emploi,
Mevr. M. DE CONINCK Mme M. DE CONINCK
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Nationale Arbeidsraad Conseil national du Travail
Collectieve arbeidsovereenkomst nr. 109 van 12 februari 2014 Convention collective de travail no 109 du 12 février 2014
Motivering van het ontslag Motivation du licenciement
(Overeenkomst geregistreerd op 18 februari 2014 (Convention enregistrée le 18 février 2014
onder het nummer 119415/CO/300) sous le numéro 119415/CO/300)
VERSLAG RAPPORT
Tengevolge van het arrest van het Grondwettelijk Hof van 7 juli 2011 A la suite de l’arrêt de la Cour constitutionnelle du 7 juillet 2011
inzake de opzeggingstermijnen en de carenzdag startten onderhande- relatif aux délais de préavis et au jour de carence, les partenaires
lingen tussen de sociale partners en de regering over het wegwerken sociaux et le gouvernement ont entamé des négociations concernant la
```

### nar-cao-109-binding-royal-decree-2014 p-98c9e184f691e891dd0e6460 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
houdende bijzondere ontslagregeling voor de personeelsafgevaardig- délégués du personnel aux conseils d’entreprise et aux comités de
den in de ondernemingsraden en in de comités voor veiligheid, sécurité, d’hygiène et d’embellissement des lieux de travail, ainsi que
gezondheid en verfraaiing van de werkplaatsen alsmede voor de pour les candidats-délégués du personnel, ou à l’article 118, § 3, de
kandidaat-personeelsafgevaardigden of in artikel 118, § 3, van de la loi de redressement du 22 janvier 1985 portant des dispositions
herstelwet van 22 januari 1985 houdende sociale bepalingen. sociales.
HOOFDSTUK VI. — Inwerkingstreding CHAPITRE VI. — Entrée en vigueur
```

### nar-cao-109-binding-royal-decree-2014 p-a2dab88958050437ee185623 (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 12. Deze collectieve arbeidsovereenkomst wordt gesloten voor Art. 12. La présente convention collective de travail est conclue
onbepaalde duur. Zij treedt in werking op 1 april 2014 voor de pour une durée indéterminée. Elle entre en vigueur le 1er avril 2014
ontslagen gegeven of betekend vanaf die datum pour les congés donnés ou notifiés à partir de cette date.
Zij kan op verzoek van de meest gerede ondertekenende partij Elle pourra être révisée ou dénoncée à la demande de la partie
worden herzien of opgezegd met inachtneming van een opzeggingster- signataire la plus diligente, moyennant un préavis de six mois.
mijn van zes maanden.
De organisatie die het initiatief tot herziening of opzegging neemt, L’organisation qui prend l’initiative de la révision ou de la dénon-
moet in een gewone brief aan de Voorzitter van de Nationale ciation doit indiquer, par lettre ordinaire adressée au Président du
Arbeidsraad de redenen ervan aangeven en amendementsvoorstellen Conseil national du Travail, les motifs et déposer des propositions
indienen. De andere organisaties verbinden zich ertoe deze binnen een d’amendements que les autres organisations s’engagent à discuter
maand na ontvangst ervan in de Nationale Arbeidsraad te bespreken. au sein du Conseil national du Travail dans le délai d’un mois de
leur réception.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 9 mars 2014.
9 maart 2014.
De Minister van Werk, La Ministre de l’Emploi,
Mevr. M. DE CONINCK Mme M. DE CONINCK
```

### nar-cao-109-binding-royal-decree-2014 p-0e566c6a583f800a6c8993a7 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
§ 4. Hoofdstuk III van deze collectieve arbeidsovereenkomst is niet § 4. Le chapitre III de la présente convention collective de travail
van toepassing wanneer toepassing wordt gemaakt van artikel 35 van ne s’applique pas lorsque l’article 35 de la loi du 3 juillet 1978 relative
de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten. aux contrats de travail est appliqué.
```

### nar-cao-109-binding-royal-decree-2014 p-441fd2be0a1b3982a1d9788c (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
§ 5. Voor de werknemers waarvoor structureel een verkorte opzeg- § 5. Pour les travailleurs auxquels s’applique structurellement un
ging van toepassing is in het kader van artikel 70, § 4, van de wet van préavis réduit dans le cadre de l’article 70, § 4, de la loi du
26 december 2013 betreffende de invoering van een eenheidsstatuut 26 décembre 2013 concernant l’introduction d’un statut unique entre
tussen arbeiders en bedienden inzake de opzeggingstermijnen en de ouvriers et employés en ce qui concerne les délais de préavis et le jour
carenzdag en begeleidende maatregelen is alleen hoofdstuk V van deze de carence ainsi que de mesures d’accompagnement, seul le chapitre V
collectieve arbeidsovereenkomst van toepassing. de la présente convention collective de travail s’applique.
Voor de werknemers waarvoor tijdelijk een verkorte opzegging van Pour les travailleurs auxquels s’applique temporairement un préavis
toepassing is in het kader van artikel 70, § 1, van de wet van réduit dans le cadre de l’article 70, § 1er, de la loi du 26 décembre 2013,
26 december 2013 is tot 31 december 2015 alleen hoofdstuk V van deze seul le chapitre V de la présente convention collective de travail
collectieve arbeidsovereenkomst van toepassing. Vanaf 1 januari 2016 s’applique jusqu’au 31 décembre 2015. A partir du 1er janvier 2016,
vallen deze werknemers onder de toepassing van deze collectieve ces travailleurs tombent sous l’application de la présente convention
arbeidsovereenkomst, met uitzondering van hoofdstuk V. collective de travail, à l’exception du chapitre V.
Commentaar Commentaire
De uitsluiting van ontslagen met het oog op werkloosheid met L’exclusion des licenciements en vue du chômage avec complément
bedrijfstoeslag en in het kader van een collectief ontslag voorzien in § 2 d’entreprise et dans le cadre d’un licenciement collectif qui est prévue
doet geen afbreuk aan de gebruikelijke procedures die terzake voorzien au § 2 ne porte pas préjudice aux procédures habituelles prévues en la
zijn in de toepasselijke collectieve arbeidsovereenkomsten en regelge- matière dans les conventions collectives de travail et la réglementation
ving. applicables.
Met ″bijzondere ontslagprocedures vastgelegd bij wet″ in § 3 worden Par « procédure spéciale de licenciement fixée par la loi » au § 3,
bijvoorbeeld bedoeld: de procedure die dient gevolgd te worden voor on entend par exemple : la procédure qui doit être suivie pour le
```

### nar-cao-109-binding-royal-decree-2014 p-90f332eff092f6f8dafae858 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
een ontslag van de werknemersvertegenwoordigers in de onderne- licenciement des représentants des travailleurs au conseil d’entreprise
mingsraad of in het Comité voor Preventie en Bescherming op het Werk et au comité pour la prévention et la protection au travail ainsi que des
of de niet-verkozen kandidaten voor deze organen op basis van de wet candidats non élus à ces organes sur la base de la loi du 19 mars 1991
van 19 maart 1991 houdende bijzondere ontslagregeling voor de portant un régime de licenciement particulier pour les délégués du
personeelsafgevaardigden van de ondernemingsraden en in de comités personnel aux conseils d’entreprise et aux comités de sécurité, d’hygiène
voor veiligheid, gezondheid en verfraaiing van de werkplaatsen et d’embellissement des lieux de travail, ainsi que pour les candidats
alsmede voor de kandidaat-personeelsafgevaardigden of de procedure délégués du personnel, ou la procédure qui doit être suivie pour le
die dient gevolgd te worden voor een ontslag van de preventieadvi- licenciement des conseillers en prévention sur la base de la loi du
seurs op basis van de wet van 20 december 2002 betreffende de 20 décembre 2002 portant protection des conseillers en prévention.
bescherming van de preventieadviseurs.
HOOFDSTUK III. — Het recht om de concrete redenen CHAPITRE III. — Le droit de connaître les motifs concrets
die tot het ontslag hebben geleid te kennen qui ont conduit au licenciement
```

### nar-cao-109-binding-royal-decree-2014 p-6696a03341862c57c3549c1a (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 10. Bij betwisting wordt de bewijslast tussen de werkgever en Art. 10. En cas de contestation, la charge de la preuve entre
de werknemer als volgt geregeld : l’employeur et le travailleur est réglée de la manière suivante :
- Indien de werkgever de redenen van het ontslag heeft meegedeeld - Si l’employeur a communiqué les motifs du licenciement dans le
met inachtneming van artikel 5 of 6, draagt de partij die iets aanvoert respect de l’article 5 ou de l’article 6, la partie qui allègue des faits
daarvan de bewijslast. en assume la charge de la preuve.
- Het behoort aan de werkgever om het bewijs te leveren van de voor - Il appartient à l’employeur de fournir la preuve des motifs du
het ontslag ingeroepen redenen die hij niet aan de werknemer heeft licenciement invoqués qu’il n’a pas communiqués au travailleur dans
meegedeeld met inachtneming van artikel 5 of 6 en die aantonen dat het le respect de l’article 5 ou de l’article 6 et qui démontrent que le
ontslag niet kennelijk onredelijk is. licenciement n’est pas manifestement déraisonnable.
- Het behoort aan de werknemer om het bewijs te leveren van - Il appartient au travailleur de fournir la preuve d’éléments qui
elementen die wijzen op de kennelijke onredelijkheid van het ontslag indiquent le caractère manifestement déraisonnable du licenciement
wanneer hij geen verzoek heeft ingediend om de redenen van zijn lorsqu’il n’a pas introduit de demande visant à connaître les motifs
ontslag te kennen met inachtneming van artikel 4. de son licenciement dans le respect de l’article 4.
HOOFDSTUK V. — Overige bepalingen CHAPITRE V. — Autres dispositions
```

### nar-cao-109-binding-royal-decree-2014 p-1b854b9991a4b249d511fe95 (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 11. Voor de bij artikel 2, § 5, bedoelde werknemers waarop dit Art. 11. Pour les travailleurs visés à l’article 2, § 5, auxquels le
hoofdstuk van toepassing is wordt onder willekeurige afdanking présent chapitre s’applique, on entend par licenciement abusif le
verstaan een ontslag van een werknemer die is aangeworven voor een licenciement d’un travailleur engagé pour une durée indéterminée
onbepaalde tijd, om redenen die geen verband houden met de pour des motifs qui n’ont aucun lien avec l’aptitude ou la conduite
geschiktheid of het gedrag van de werknemer of die niet berusten op de du travailleur ou qui ne sont pas fondés sur les nécessités du
noodwendigheden inzake de werking van de onderneming, de instel- fonctionnement de l’entreprise, de l’établissement ou du service.
ling of de dienst.
Bij betwisting behoort het aan de werkgever het bewijs te leveren van En cas de contestation, il appartient à l’employeur de fournir la
de voor het ontslag ingeroepen redenen. preuve des motifs invoqués pour le licenciement.
Onverminderd artikel 39, § 1, van de wet van 3 juli 1978, zal de Sans préjudice de l’article 39, § 1er, de la loi du 3 juillet 1978,
werkgever die een voor een onbepaalde tijd aangeworven werknemer l’employeur qui licencie abusivement un travailleur engagé pour une
op willekeurige wijze afdankt, aan deze werknemer een vergoeding durée indéterminée est tenu de payer à ce travailleur une indemnité
moeten betalen die overeenstemt met het loon van 6 maanden, behalve correspondant à six mois de rémunération, sauf si une autre indemni-
indien een andere vergoeding is vastgesteld door een door de Koning sation est prévue par une convention collective de travail rendue
algemeen verbindend verklaarde collectieve arbeidsovereenkomst. obligatoire par le Roi.
De in het derde lid bedoelde vergoeding is verschuldigd onafgezien L’indemnité visée au troisième alinéa est due indépendamment
van het feit of de werknemer al dan niet met inachtneming van een du fait que le travailleur a été licencié avec ou sans préavis; elle ne
opzeggingstermijn werd afgedankt; zij kan niet samen genoten worden peut être cumulée avec l’indemnité prévue à l’article 40 de la loi
met de vergoeding voorzien in artikel 40 van de Arbeidswet van du 16 mars 1971 sur le travail, aux articles 16 à 18 de la loi du
16 maart 1971, in de artikelen 16 tot 18 van de wet van 19 maart 1991 19 mars 1991 portant un régime de licenciement particulier pour les
```

### unified-status-act-2013-12-26 p-4d493570f69d3307b88bc988 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 69.Het tweede deel wordt berekend in functie van de ononderbroken dienstanciënniteit verworven vanaf 1 januari 2014.
De termijn wordt vastgesteld volgens de wettelijke of reglementaire regels die gelden op het ogenblik van de kennisgeving van de opzegging.
[1 ...]1
----------
(1)<W 2023-03-20/07, art. 4, 003; Inwerkingtreding : 28-10-2023>
```

### unified-status-act-2013-12-26 p-550aad9ed9b25c6984267dea (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 70.§ 1. In afwijking van artikel 37/2, §§ 1 en 2, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en artikel 67, moeten, voor de opzeggingen ter kennis gebracht tussen 1 januari 2014 en 31 december 2017, de opzeggingstermijnen bepaald in paragraaf 2 worden nageleefd, indien de opzeggingstermijn, in geval van opzegging gegeven door de werkgever, op 31 december 2013 werd vastgesteld door de Koning op basis van de artikelen 61 of 65/3, § 2, van voornoemde wet van 3 juli 1978 en op die datum lager was dan de termijn bepaald in paragraaf 2, eerste lid.
Het eerste lid is niet van toepassing wanneer de opzeggingstermijn, vastgesteld door de Koning op basis van de artikelen 61 of 65/3, § 2, van voornoemde wet van 3 juli 1978 en lager dan paragraaf 2, eerste lid, slechts betrekking heeft op een anciënniteit beperkt tot één jaar.
Dit artikel is evenwel niet van toepassing op de bij koninklijk besluit vastgestelde opzeggingstermijnen in het kader van een herstructurering, met het oog op een rustpensioen of in het kader van een stelsel van werkloosheid met bedrijfstoeslag.
§ 2. De na te leven opzeggingstermijnen in geval van kennisgeving van een opzegging door de werkgever in de omstandigheden bedoeld in paragraaf 1, zijn de volgende :
- twee weken wat de werknemers betreft die minder dan drie maanden anciënniteit tellen;
- vier weken wat de werknemers betreft die tussen drie maanden en minder dan zes maanden anciënniteit tellen;
- vijf weken wat de werknemers betreft die tussen zes maanden en minder dan vijf jaar anciënniteit tellen;
- zes weken wat de werknemers betreft die tussen vijf jaar en minder dan tien jaar anciënniteit tellen;
- acht weken wat de werknemers betreft die tussen tien jaar en minder dan vijftien jaar anciënniteit tellen;
- twaalf weken wat de werknemers betreft die tussen vijftien jaar en minder dan twintig jaar anciënniteit tellen;
- zestien weken wat de werknemers betreft die minstens twintig jaar anciënniteit tellen.
De na te leven opzeggingstermijnen in geval van kennisgeving van een opzegging door de werknemer in de omstandigheden bedoeld in paragraaf 1, zijn de volgende :
- een week wat de werknemers betreft die minder dan drie maanden anciënniteit tellen;
- twee weken wat de werknemers betreft die tussen drie maanden en minder dan vijf jaar anciënniteit tellen;
- drie weken wat de werknemers betreft die tussen vijf jaar en minder dan tien jaar anciënniteit tellen;
- vier weken wat de werknemers betreft die tussen tien jaar en minder dan vijftien jaar anciënniteit tellen;
- zes weken wat de werknemers betreft die tussen vijftien jaar en minder dan twintig jaar anciënniteit tellen;
- acht weken wat de werknemers betreft die minstens twintig jaar anciënniteit tellen.
§ 3. Bij collectieve arbeidsovereenkomst gesloten in een paritair comité of een paritair subcomité kunnen de bij paragraaf 2 bepaalde opzeggingstermijnen sneller evolueren in de richting van de opzeggingstermijnen bepaald in artikel 37/2, §§ 1 en 2 van voornoemde wet van 3 juli 1978.
§ 4. In afwijking van paragraaf 1, zijn de opzeggingstermijnen bepaald in paragraaf 2 van toepassing, op de werkgevers en de werknemers, indien cumulatief aan de volgende voorwaarden is voldaan :
```

### unified-status-act-2013-12-26 p-c9cd0a92de19154975e37885 (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
1° de opzeggingstermijn werd op 31 december 2013 vastgesteld door de Koning op basis van de artikelen 61 of 65/3, § 2, van voornoemde wet van 3 juli 1978 en was op die datum lager dan de termijn bepaald in de tweede paragraaf;
2° de werknemer heeft geen vaste plaats van tewerkstelling;
3° de werknemer voert gewoonlijk op tijdelijke en mobiele werkplaatsen één of meer van volgende activiteiten uit :
a) graafwerken;
b) grondwerken;
c) funderings- en verstevigingswerken;
d) waterbouwkundige werken;
e) wegenwerken;
f) landbouwwerken;
g) plaatsing van nutsleidingen;
h) bouwwerken;
i) montage en demontage van, inzonderheid geprefabriceerde elementen, liggers en kolommen;
j) inrichtings- of uitrustingswerken;
k) verbouwingswerken;
l) vernieuwbouw;
m) herstellingswerken;
n) ontmantelingswerken;
o) sloopwerken;
p) instandhoudingswerken;
q) onderhouds-, schilder- en reinigingswerken;
```

### unified-status-act-2013-12-26 p-68cf02870ed91a1991a423aa (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
r) saneringswerken;
s) afwerkingswerkzaamheden behorende bij één of meer werken bedoeld in de punten a) tot r).
(NOTA : bij arrest nr 116/2015 van 17-09-2015 (B.St. 13-11-2015,p. 68497), heeft het Grondwettelijk Hof dit artikel 70,§4 vernietigd en bediende inzake de opzegginstermijnen en de carenzdag en handhaaft de gevolgen van de vernietigde bepalingen tot 31 december 2017)
Afdeling 2. - Begeleidende maatregelen
```

### unified-status-act-2013-12-26 p-2185028e0bced4241a3cb164 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 71. De proefbedingen opgenomen in een arbeidsovereenkomst waarvan de uitvoering een aanvang heeft genomen vóór 1 januari 2014, blijven hun gevolgen behouden tot het verstrijken van deze bedingen en de regels die gelden tot 31 december 2013 worden toegepast op deze proefbedingen tot het verstrijken van deze bedingen.
```

### unified-status-act-2013-12-26 p-edf99391c00c44c565054b5d (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 109. Artikel 103, § 1, 3°, van dezelfde wet, gewijzigd bij het koninklijk besluit van 5 november 2002, wordt aangevuld met de woorden ", of op een ontslagcompensatievergoeding bedoeld in artikel 7, § 1, derde lid, zf), van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.".
HOOFDSTUK 6. - Inwerkingtreding en slotbepalingen
```

### unified-status-act-2013-12-26 p-5c4a9b47f4d1d138bbea1eca (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 110.Deze wet treedt in werking op 1 januari 2014, met uitzondering van artikel 96, dat in werking treedt op een datum bepaald door de Koning.
(NOTA : Inwerkingtreding van art. 96 vastgesteld op 01-01-2016 door KB 2014-04-24/47, art. 6, 1°)
```

### constitutional-court-2015-116 p-88779b5e1217cd4d5e8ce74d (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
ertoe strekt de niet-toepassing van de nieuwe termijnen voor de periode die aan die datum
voorafgaat, te compenseren.
B.26.4. De Ministerraad voert nog aan dat de arbeiders die vallen onder de afwijkende
regeling van artikel 70 van de Wet Eenheidsstatuut bepaalde voordelen blijven genieten, zoals
de bij de wet van 12 april 2011 ingevoerde ontslaguitkering (artikel 98 van de Wet
Eenheidsstatuut) en eventuele aanvullende vergoedingen (artikel 94 van de Wet
Eenheidsstatuut). Het volstaat evenwel niet om te wijzen op een aantal maatregelen die in
45
bepaalde omstandigheden in het voordeel kunnen zijn van die werknemers om te dezen het
verschil in behandeling wat de ontslagcompensatievergoeding betreft te kunnen
verantwoorden.
B.27. De bestreden maatregel berust derhalve niet op een redelijke verantwoording.
Het tweede middel is gegrond in zoverre het de schending aanvoert van de artikelen 10 en
11 van de Grondwet. In artikel 97 van de Wet Eenheidsstatuut dient het volgende lid te
worden vernietigd : « De werknemer op wie artikel 70 van voormelde wet van toepassing is,
is uitgesloten van het toepassingsgebied van de ontslagcompensatievergoeding ».
B.28. Nu een onderzoek van de overige in het tweede middel aangehaalde
referentienormen niet kan leiden tot een ruimere vernietiging, is er geen aanleiding om het
middel in dat opzicht te onderzoeken.
B.29. De Ministerraad en de tussenkomende partij vragen dat het Hof, indien het zou
```

### constitutional-court-2015-116 p-3041e85f02dd30bae228e576 (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
besluiten tot de vernietiging van de bestreden bepaling, de gevolgen ervan zou handhaven
gedurende een zekere tijd.
B.30. Rekening houdend met het feit dat de gevolgen van artikel 70, § 4, van de Wet
Eenheidsstatuut worden gehandhaafd tot 31 december 2017, dienen de gevolgen van het
vernietigde lid van artikel 97 tot die datum te worden gehandhaafd.
46
Om die redenen,
het Hof
- vernietigt artikel 70, § 4, van de wet van 26 december 2013 betreffende de invoering
van een eenheidsstatuut tussen arbeiders en bedienden inzake de opzeggingstermijnen en de
carenzdag en begeleidende maatregelen;
- vernietigt in artikel 97 van dezelfde wet, het lid « De werknemer op wie artikel 70 van
voormelde wet van toepassing is, is uitgesloten van het toepassingsgebied van de
ontslagcompensatievergoeding. »;
- handhaaft de gevolgen van de vernietigde bepalingen tot 31 december 2017.
Aldus gewezen in het Nederlands, het Frans en het Duits, overeenkomstig artikel 65 van
de bijzondere wet van 6 januari 1989 op het Grondwettelijk Hof, op 17 september 2015.
De griffier, De voorzitter,
P.-Y. Dutilleux A. Alen
```

### constitutional-court-2015-116 p-32179704e45a5f775762fa7c (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
gesloten in een paritair comité of in een paritair subcomité « sneller [kunnen] evolueren in de
richting van de opzeggingstermijnen bepaald in artikel 37/2, §§ 1 en 2 van voornoemde wet
van 3 juli 1978 », maar met die loutere mogelijkheid wordt de discriminatie van de overige
arbeiders nochtans niet verholpen.
B.16. De bestreden maatregel van artikel 70, § 4, van de Wet Eenheidsstatuut – die een
permanent verschil in behandeling laat voortbestaan tussen arbeiders en bedienden wat de
opzeggingstermijnen betreft – berust niet op een redelijke verantwoording.
Het eerste middel is gegrond in zoverre het de schending aanvoert van de artikelen 10 en
11 van de Grondwet. Artikel 70, § 4, van de Wet Eenheidsstatuut dient te worden vernietigd.
B.17. Nu een onderzoek van de overige in het eerste middel aangehaalde
referentienormen niet kan leiden tot een ruimere vernietiging, is er geen aanleiding om het
middel in dat opzicht te onderzoeken.
38
B.18.1. De Ministerraad en de tussenkomende partij vragen dat het Hof, indien het zou
besluiten tot de vernietiging van de bestreden bepaling, de gevolgen ervan zou handhaven
gedurende een zekere tijd.
B.18.2. Er blijft krachtens de huidige regeling van artikel 70, § 1, van de Wet
Eenheidsstatuut nog altijd een substantieel verschil bestaan tussen arbeiders en bedienden wat
hun opzeggingstermijnen betreft, maar dat verschil houdt ten minste op te bestaan op
1 januari 2018. De regeling van dat artikel zal in ieder geval op de meeste arbeiders uit de
```

### constitutional-court-2015-116 p-4b1ccc6a444fcf524d21d737 (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
bouwsector van toepassing zijn.
Wat het voorliggende verschil in behandeling betreft, zou een niet-gemoduleerde
vernietiging van het bestreden artikel 70, § 4, leiden tot een aanzienlijke rechtsonzekerheid en
een groot aantal werkgevers die, door die vernietiging, onmiddellijk zouden worden
geconfronteerd met de verplichting om heel wat langere opzeggingstermijnen dan die welke
bij de bestreden bepaling zijn vastgesteld in acht te nemen, in ernstige financiële
moeilijkheden kunnen brengen.
B.19. De gevolgen van het vernietigde artikel 70, § 4, moeten derhalve tot uiterlijk
31 december 2017 worden gehandhaafd.
Ten aanzien van artikel 97 van de wet van 26 december 2013
Wat de bestreden bepaling betreft
B.20. In het tweede middel, gericht tegen artikel 97 van de Wet Eenheidsstatuut, klagen
de verzoekende partijen aan dat zowel de werknemers die vallen onder de regeling van
```

### constitutional-court-2015-116 p-244a23eedb0ee4a2d1f06acf (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
artikel 70, § 4, van die wet als de werknemers die vallen onder de regeling van artikel 70, § 1
ervan worden uitgesloten van de ontslagcompensatievergoeding die krachtens de bestreden
bepaling aan andere werknemers wordt toegekend. Werknemers die vallen onder de regeling
van artikel 70, § 1, van de Wet Eenheidsstatuut, blijven tot 31 december 2017 verstoken van
die vergoeding, terwijl werknemers die vallen onder de regeling van artikel 70, § 4, van die
wet voor onbepaalde tijd worden uitgesloten.
39
De verzoekende partijen voeren een schending aan van de artikelen 10, 11 en 23 van de
Grondwet, al dan niet in samenhang gelezen met artikel 26 van het Internationaal Verdrag
inzake burgerrechten en politieke rechten, met artikel 4, lid 4, van het herziene Europees
Sociaal Handvest, met artikel 31 van het Handvest van de grondrechten van de Europese Unie
en met artikel 7 van het Internationaal Verdrag inzake economische, sociale en culturele
rechten.
B.21. Artikel 97 van de Wet Eenheidsstatuut bepaalt :
« In artikel 7 van de besluitwet van 28 december 1944 betreffende de maatschappelijke
zekerheid der arbeiders, laatstelijk gewijzigd bij de wet van 1 februari 2011, worden de
volgende wijzigingen aangebracht :
1° § 1, derde lid, wordt aangevuld met de bepalingen onder zf), luidende :
‘ zf) met behulp van de instellingen opgericht krachtens punt i), onder de voorwaarden
en de nadere regels die door de Koning worden vastgesteld, de uitbetaling verzekeren van een
```

### constitutional-court-2015-116 p-b755c158de6423e079a6d212 (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Artikel 2 van het koninklijk besluit van 13 januari 1982 « tot vaststelling van de
opzeggingstermijnen in de ondernemingen die onder het Paritair Comité voor het bouwbedrijf
ressorteren » bepaalde :
« Is de overeenkomst voor onbepaalde tijd gesloten, dan heeft ieder der partijen het recht
om die te beëindigen door opzegging aan de andere onder de volgende voorwaarden :
a) wanneer het werklieden betreft die minder dan zes maand ononderbroken in dienst
van dezelfde onderneming zijn, is de door de werkgever in acht te nemen opzeggingstermijn
op drie dagen en deze welke door de werkman dient nageleefd, op één werkdag vastgesteld;
b) wanneer het werklieden betreft die van zes maand tot minder dan drie jaar
ononderbroken in dienst van dezelfde onderneming zijn, is de door de werkgever in acht te
nemen opzeggingstermijn op veertien dagen en deze welke door de werkman dient nageleefd,
op zeven dagen vastgesteld.
[…] ».
Bij koninklijk besluit van 10 december 2012 « tot vaststelling van de
opzeggingstermijnen voor de werklieden, waarop artikel 65/1 van de wet van 3 juli 1978
betreffende de arbeidsovereenkomsten van toepassing is, van de ondernemingen die onder het
Paritair Comité voor het bouwbedrijf ressorteren (PC 124) », dat in werking is getreden op
1 januari 2013, werden de opzeggingstermijnen voor die arbeiders bepaald als volgt :
« Art. 3. In afwijking van de bepalingen van artikel 59, tweede en derde lid, van de wet
van 3 juli 1978 betreffende de arbeidsovereenkomsten wordt, wanneer de opzegging van de
```

### constitutional-court-2015-116 p-e088739f40863104e812e940 (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
werkgever uitgaat, de te geven opzeggingstermijn bij het beëindigen van de
arbeidsovereenkomst voor werklieden, gesloten voor onbepaalde tijd, vastgesteld op :
a) vier werkdagen wat de werklieden betreft die minder dan zes maanden anciënniteit in
de onderneming tellen;
b) zestien dagen wat de werklieden betreft die tussen zes maanden en minder dan drie
jaren anciënniteit in de onderneming tellen;
c) tweeëndertig dagen wat de werklieden betreft die tussen drie en minder dan twintig
jaren anciënniteit in de onderneming tellen;
33
d) vierenzestig dagen wat de werklieden betreft die twintig of meer jaren anciënniteit in
de onderneming tellen. Voor de toepassing van dit artikel wordt als werkdag beschouwd,
iedere kalenderdag, met uitzondering van de zondagen, feestdagen en dagen waarop,
krachtens de voor de bouwnijverheid geldende reglementering, niet mag worden gewerkt ».
Voor de arbeiders die ressorteerden uit de bouwsector (paritair comité nr. 124) waren er
dus op 31 december 2013 opzeggingstermijnen die lager waren dan die welke zijn vastgesteld
bij artikel 70, § 2, van de Wet Eenheidsstatuut.
B.10. De toepassing van het eerste criterium van artikel 70, § 4, van de Wet
Eenheidsstatuut heeft betrekking op werknemers die ressorteren onder een van de paritaire
comités in sectoren waarvoor opzeggingstermijnen zijn vastgesteld die op 31 december 2013
lager waren dan die van de sectoren waarvoor de op 10 februari 2000 bij koninklijk besluit
```

### constitutional-court-2015-116 p-04f2eac140e5506cc09c02e7 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
algemeen bindend verklaarde collectieve arbeidsovereenkomst nr. 75, gesloten in de
Nationale Arbeidsraad, betreffende de opzeggingstermijnen van de werklieden (Belgisch
Staatsblad, 26 februari 2000), van toepassing was, nu de opzeggingstermijnen van die cao
nr. 75 bij ontslag door de werkgever voor een arbeider met een anciënniteit van zes maanden
of meer, dezelfde zijn als die van artikel 70, § 2, van de Wet Eenheidsstatuut alsook van het
vroegere artikel 59 van de Arbeidsovereenkomstenwet, zoals aangevuld bij artikel 4 van de
wet van 22 april 2003, wanneer de opzegging uitging van een werkgever die niet onder het
toepassingsgebied valt van de wet van 5 december 1968 betreffende de collectieve
arbeidsovereenkomsten en de paritaire comités.
Die regelingen hebben alle gemeen dat zij betrekking hebben op de situatie van arbeiders
(werklieden), niet van bedienden, wat de opzeggingstermijnen betreft.
Het door de wetgever gekozen eerste criterium van artikel 70, § 4, van de Wet
Eenheidsstatuut blijft derhalve, zij het onrechtstreeks, gebaseerd op het onderscheid tussen
arbeiders en bedienden.
B.11. Het eerste criterium van artikel 70, § 4, van de Wet Eenheidsstatuut, in de
hypothese van een opzegging door de werkgever, is hetzelfde als dat voor de toepassing van
```

### constitutional-court-2015-116 p-ccad7cc2c821ba34e3fa8dcd (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
van de artikelen 61 of 65/3, § 2, van de Arbeidsovereenkomstenwet een opzeggingstermijn
was bepaald die lager was dan de termijn bepaald in artikel 70, § 2, van de Wet
Eenheidsstatuut.
32
Op basis van artikel 61 van de Arbeidsovereenkomstenwet waren voor de arbeiders uit de
bouwsector specifieke, van artikel 59, tweede en derde lid, van die wet afwijkende
opzeggingstermijnen vastgesteld.
```

### pc124-notice-periods-royal-decree-2012-12-10 p-1e057708ac0fd05e2eec56ea (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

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
Dossiernummer : 2012121009
Naar boven
Naar boven
```

### pc124-notice-periods-royal-decree-2012-12-10 p-676732458d29506b6de052a1 (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Titel
2012206733
10 DECEMBER 2012. - Koninklijk besluit tot vaststelling van de opzeggingstermijnen voor de werklieden, waarop artikel 65/1 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten van toepassing is, van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren (PC 124)
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 2 januari 2013
Nummer: 2012206733
bladzijde: 4
Dossiernummer: 2012-12-10/09
Inwerkingtreding : 1 januari 2013
```

### pc124-notice-periods-royal-decree-2012-12-10 p-7c5f1fb00b86ec934fb4eb8d (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Inhoudstafel
```

### pc124-notice-periods-royal-decree-2012-12-10 p-f06ab04bd63ccfcf82a88f9c (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 7. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 10 december 2012.
ALBERT
Van Koningswege :
De Minister van Werk,
Mevr. M. DE CONINCK
```

### pc124-notice-periods-royal-decree-2012-12-10 p-e8d4f85cd8962edc7235f595 (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Aanhef
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, de artikelen 61, § 1 en 64, genummerd bij de wet van 20 juli 1991;
Gelet op het voorstel van het Paritair Comité voor het bouwbedrijf;
Gelet op advies 52.017/1 van de Raad van State, gegeven op 4 oktober 2012 met toepassing van artikel 84, § 1, eerste lid, 1°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-notice-periods-royal-decree-2012-12-10 p-af5aa594a086e68e700c36ca (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Links
https://www.ejustice.just.fgov.be/eli/besluit/2012/12/10/2012206733/justel Link kopiëren
Beeld van de officiële publicatie
```

### pc124-notice-periods-royal-decree-2012-12-10 p-992ffe177a4a1bda34ca0446 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 2. Voor de toepassing van dit besluit, verstaat men onder werklieden, de werklieden en de werksters waarop artikel 65/1 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten van toepassing is.
```

### pc124-notice-periods-royal-decree-2012-12-10 p-29227defb532b364e6fda99e (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 3. In afwijking van de bepalingen van artikel 59, tweede en derde lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten wordt, wanneer de opzegging van de werkgever uitgaat, de te geven opzeggingstermijn bij het beëindigen van de arbeidsovereenkomst voor werklieden, gesloten voor onbepaalde tijd, vastgesteld op :
a) vier werkdagen wat de werklieden betreft die minder dan zes maanden anciënniteit in de onderneming tellen;
b) zestien dagen wat de werklieden betreft die tussen zes maanden en minder dan drie jaren anciënniteit in de onderneming tellen;
c) tweeëndertig dagen wat de werklieden betreft die tussen drie en minder dan twintig jaren anciënniteit in de onderneming tellen;
d) vierenzestig dagen wat de werklieden betreft die twintig of meer jaren anciënniteit in de onderneming tellen. Voor de toepassing van dit artikel wordt als werkdag beschouwd, iedere kalenderdag, met uitzondering van de zondagen, feestdagen en dagen waarop, krachtens de voor de bouwnijverheid geldende reglementering, niet mag worden gewerkt.
```

### pc124-notice-periods-royal-decree-2012-12-10 p-2b23f06e9cb8cb77e06104d2 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 4. In de gevallen bedoeld onder artikel 3, a., mag de werknemer met behoud van loon van het werk wegblijven gedurende een halve arbeidsdag om een nieuwe dienstbetrekking te zoeken.
```

