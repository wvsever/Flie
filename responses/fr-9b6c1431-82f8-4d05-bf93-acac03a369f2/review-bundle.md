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
  "seconds": 11.2,
  "detail": "run by the remote factory executor at 1d035a24fa1671eda5893490c31375f70af9b6a3"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.5,
  "detail": "run by the remote factory executor at 1d035a24fa1671eda5893490c31375f70af9b6a3"
 }
]
```

## lk-a5bb68c1-4028-4e89-96b0-b049cb98868c

- inputSha256: `881c3295bfa4415d2221028fb12a592871caaf99f1617b5cc85d3925f4f25b90`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-fabf00aeff98e132c05b5dc8 (context), employment-contracts-act-1978/p-3c34db15efbda775644131ac (cited), employment-contracts-act-1978/p-cfbcf3cb7046b79a69839825 (context), employment-contracts-act-1978/p-45afdad22fd4bd8305d241e2 (context), employment-contracts-act-1978/p-7624e41109c28d34f01f6afb (cited), employment-contracts-act-1978/p-f347f80fa509adfc5c59ed7e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a5bb68c1-4028-4e89-96b0-b049cb98868c","kind":"obligation","title":"Employer duties: provide work, tools and materials; safe conditions with a first-aid kit; pay wages as agreed; time for civic duties; welcome","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-3c34db15efbda775644131ac","quote":"de werknemer te doen arbeiden op de wijze, tijd en plaats zoals is overeengekomen"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-3c34db15efbda775644131ac","quote":"Te dien einde moet een verbandkist voortdurend ter beschikking van het personeel zijn;"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-3c34db15efbda775644131ac","quote":"het loon te betalen op de wijze, tijd en plaats zoals is overeengekomen;"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-3c34db15efbda775644131ac","quote":"de werknemer de nodige tijd te geven om zijn geloofsplichten, alsmede zijn burgerlijke verplichtingen die uit de wet voortvloeien te vervullen;"},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-3c34db15efbda775644131ac","quote":"de nodige zorg en aandacht te wijden aan het onthaal van de werknemers en van de jeugdige werknemers in het bijzonder;"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-3c34db15efbda775644131ac","quote":"in geen geval mag de werkgever dat arbeidsgereedschap of die persoonlijke voorwerpen weigeren terug te geven."},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-7624e41109c28d34f01f6afb","quote":"Inwerkingtreding : 1 september 1978"}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"Must have the employee work as agreed, providing needed help, tools and materials; ensure safe and healthy conditions with first aid and a first-aid kit permanently available; pay wages as agreed; give time for religious and civic duties; welcome new and young workers; care for the worker's own tools and deposited belongings and return them.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"limitations":["Research package rq-db5a08697a82ca50b51bb98d1b9cf0a0; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","The first-aid-kit duty is general; detailed site first-aid rules are in the well-being code (not read).","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1978-09-01","evidenceIds":["e7"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 20."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-ac16d17a-5a40-4e3e-bf15-72269f4e045d

- inputSha256: `a1cd0489634195c3f203706cc6c8c4b229c0855cf66cdce8c0739fc45b261f27`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-cfbcf3cb7046b79a69839825 (context), employment-contracts-act-1978/p-716c1f815dffb732a083133e (cited), employment-contracts-act-1978/p-35f0a8a41e4a3be370ccacd2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ac16d17a-5a40-4e3e-bf15-72269f4e045d","kind":"obligation","title":"At contract end the employer hands over social documents and a certificate stating only start and end dates and nature of work","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-716c1f815dffb732a083133e","quote":"een getuigschrift te overhandigen"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-716c1f815dffb732a083133e","quote":"waarop enkel de begin- en de einddatum van de overeenkomst en de aard van de verrichte arbeid worden vermeld."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-716c1f815dffb732a083133e","quote":"Dat getuigschrift mag geen enkel andere vermelding bevatten, tenzij op uitdrukkelijk verzoek van de werknemer."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-716c1f815dffb732a083133e","quote":"<W 2007-06-03/81, art. 20, 068; Inwerkingtreding : 02-08-2007>"}],"actor":{"text":"The employer at the end of the contract.","evidenceIds":["e1"]},"action":{"text":"Must hand the worker all social documents and a certificate, on paper or electronically, stating only the start and end dates and the nature of the work.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Other statements only at the worker's express request.","evidenceIds":["e3"]}],"limitations":["Research package rq-db5a08697a82ca50b51bb98d1b9cf0a0; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","The phrase 'alle sociale bescheiden' and electronic form appear as parenthetical amendments (1985, 2007).","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-08-02","evidenceIds":["e4"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 21. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73

- inputSha256: `f11f9b1b7ad15c3fae0e0308d93af4ccdb345f3d93d48fe0745702378572062c`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-843c0aaa7c8cd9222253362a (context), employment-contracts-act-1978/p-2b08e756e6df44a641e37579 (cited), employment-contracts-act-1978/p-444497f8c536a59fe5c208af (context), employment-contracts-act-1978/p-45afdad22fd4bd8305d241e2 (context), employment-contracts-act-1978/p-7624e41109c28d34f01f6afb (cited), employment-contracts-act-1978/p-f347f80fa509adfc5c59ed7e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73","kind":"obligation","title":"Fixed-term or specific-work contracts must be in writing per worker by the start of employment, otherwise open-ended conditions apply","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-2b08e756e6df44a641e37579","quote":"De arbeidsovereenkomst voor een bepaalde tijd of voor een duidelijk omschreven werk moet voor iedere werknemer afzonderlijk schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop de werknemer in dienst treedt."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-2b08e756e6df44a641e37579","quote":"dan gelden voor deze arbeidsovereenkomst dezelfde voorwaarden als voor de arbeidsovereenkomsten voor onbepaalde tijd."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-2b08e756e6df44a641e37579","quote":"ingevolge een collectieve arbeidsovereenkomst die door de Koning algemeen verbindend is verklaard."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-7624e41109c28d34f01f6afb","quote":"Inwerkingtreding : 1 september 1978"}],"actor":{"text":"Employer concluding a fixed-term or clearly defined work contract.","evidenceIds":["e1"]},"action":{"text":"Must record it in writing for each worker individually.","evidenceIds":["e1"]},"conditions":[{"text":"Without such writing, the contract is subject to the same conditions as an open-ended contract.","evidenceIds":["e2"]}],"exceptions":[{"text":"No writing required in sectors and categories where a generally binding collective agreement allows that form without writing.","evidenceIds":["e3"]}],"timing":[{"text":"At the latest when the worker enters service.","evidenceIds":["e1"]}],"limitations":["Research package rq-db5a08697a82ca50b51bb98d1b9cf0a0; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","Whether PC 124 has such a generally binding agreement is not verified.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1978-09-01","evidenceIds":["e4"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 9."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-ba57cc98-1ef1-48df-97cb-13456a40cb43

- inputSha256: `0f5d20a7f1864d93ef69d89c3fe16cde3c1a4ba790ea6c00ab4116bce3f8cd93`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-038e741e60ed092ad4665868 (context), employment-contracts-act-1978/p-a31121073cf382246b87969b (cited), employment-contracts-act-1978/p-94cb15ee6fa1a523e8d43bef (cited), employment-contracts-act-1978/p-f2fc1327a56c258ea13bdc39 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ba57cc98-1ef1-48df-97cb-13456a40cb43","kind":"threshold","title":"Training repayment clause limits: at most three years, 80/50/20% by departure third, capped at 30% of annual pay; no effect in early or employer-caused terminations","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"De geldingsduur van het scholingsbeding mag niet meer dan drie jaar bedragen"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"- 80 % van de vormingskost ingeval van vertrek van de werknemer voor 1/3 van de overeengekomen periode;"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"- 50 % van de vormingskost ingeval van vertrek van de werknemer tussen 1/3 en uiterlijk 2/3 van de overeengekomen periode;"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"- 20 % van de vormingskost ingeval van vertrek van de werknemer na 2/3 van de overeengekomen periode."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"In elk geval mag dit bedrag nooit meer dan 30 % van het jaarlijks loon van de werknemer bedragen."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"hetzij na deze periode door de werkgever zonder dringende reden, of door de werknemer omwille van een dringende reden."},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"kunnen niet het voorwerp uitmaken van een scholingsbeding."},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.221 EUR"},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"Het scholingsbeding heeft geen uitwerking wanneer de arbeidsovereenkomst wordt be�indigd in het kader van een herstructurering"},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-94cb15ee6fa1a523e8d43bef","quote":"<W 2022-10-07/09, art. 22, 105; Inwerkingtreding : 10-11-2022>"}],"actor":{"text":"Employer relying on a training repayment clause.","evidenceIds":["e1"]},"action":{"text":"May claim repayment only within the statutory limits.","evidenceIds":["e2","e3","e4","e5"]},"exceptions":[{"text":"No effect if the contract ends in the first six months, after that by the employer without urgent reason or by the employee for urgent reason, or in a restructuring; trainings under art. 21 of the Act of 7 October 2022 (mandatory training) cannot be covered.","evidenceIds":["e6","e7","e8","e10"]}],"timing":[{"text":"Clause term at most three years.","evidenceIds":["e1"]}],"quantities":[{"text":"Repayment cap: 80% (leaving before 1/3), 50% (1/3 to 2/3), 20% (after 2/3) of training cost; never above 30% of annual pay. The § 4 wage threshold (EUR 16,100 base) appears only through indexation notes, the last shown being EUR 33,221 from 1 January 2016.","evidenceIds":["e2","e3","e4","e5","e9"]}],"limitations":["Research package rq-5a14abf0831c6c1f48774f3c820fd756; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","§ 4 (the wage threshold above which the clause is allowed) starts in a passage outside this package; the current indexed threshold is not shown in the archive. § 8 disapplies some § 4 conditions for regional shortage occupations.","No executable rule; empty collections do not imply absence.","Second-reader check 2026-12-08: added supporting quote(s) from the cited archived passage for claim details that were stated but not quoted (restructuring). No claim text changed. § 4 is archived in neighbouring passage p-038e741e60ed092ad4665868: the clause is deemed non-existent when annual pay does not exceed EUR 16,100 (base amount), when the training is not specific, when it is required by law or regulation for the occupation, or when it is under 80 hours or under twice the average minimum monthly income."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-10","evidenceIds":["e11"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 22bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-c18c5e9e-272b-4bf7-8226-f8cbd3de1798

- inputSha256: `f9abb261036860d27da193e3877b70f5525aa839de14d333878ba3be09a91873`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-a851ebcda6c7c46f0e521e57 (context), employment-contracts-act-1978/p-038e741e60ed092ad4665868 (cited), employment-contracts-act-1978/p-a31121073cf382246b87969b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c18c5e9e-272b-4bf7-8226-f8cbd3de1798","kind":"obligation","title":"Training repayment clause: written per worker by start of training, open-ended contracts only, with mandatory contents","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-038e741e60ed092ad4665868","quote":"Onder scholingsbeding wordt verstaan het beding waarbij de werknemer"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-038e741e60ed092ad4665868","quote":"Op straffe van nietigheid moet het beding schriftelijk worden vastgesteld, voor elke werknemer afzonderlijk ten laatste op het moment waarop de door het betrokken beding beoogde vorming een aanvang neemt."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-038e741e60ed092ad4665868","quote":"Het kan enkel worden bepaald in het kader van een arbeidsovereenkomst gesloten voor onbepaalde duur."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-038e741e60ed092ad4665868","quote":"een omschrijving van de overeengekomen vorming, de duur van de vorming en de plaats waar de vorming zal doorgaan;"},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-038e741e60ed092ad4665868","quote":"kunnen bepaalde categorie�n van werknemers en/of vormingen worden uitgesloten van de toepassing van het scholingsbeding."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-038e741e60ed092ad4665868","quote":"<Ingevoegd bij W 2006-12-27/32, art. 179; Inwerkingtreding : 07-01-2007>"}],"actor":{"text":"Employer and employee agreeing that the employee repays part of employer-paid training if leaving early.","evidenceIds":["e1"]},"action":{"text":"Must set the clause in writing per worker, on pain of nullity, stating the training, its duration and place, its cost, the start date and term of the clause, and the degressive repayment amount.","evidenceIds":["e2","e4"]},"conditions":[{"text":"Only within an open-ended employment contract.","evidenceIds":["e3"]}],"exceptions":[{"text":"A generally binding joint-committee agreement may exclude categories of workers or trainings.","evidenceIds":["e5"]}],"timing":[{"text":"At the latest when the training starts.","evidenceIds":["e2"]}],"limitations":["Research package rq-db5a08697a82ca50b51bb98d1b9cf0a0; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","Limits and cases without effect (§§ 4-9) are in passage p-a31121073cf382246b87969b (separate proposition). The income threshold of § 4 is shown in the archive only through indexation notes.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-01-07","evidenceIds":["e6"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 22bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-c464def0-e706-4cdf-84d5-4f9ed4f34bc6

- inputSha256: `22ff405e3411bf744f371816b00d93586eca5f45eab9b5da146a93e4652cb672`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-eca1716041c4fb19970a9bd4 (context), employment-contracts-act-1978/p-2b10fc13a6f64d1d363ca44e (cited), employment-contracts-act-1978/p-32c9c58e199dddc19d845599 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c464def0-e706-4cdf-84d5-4f9ed4f34bc6","kind":"obligation","title":"Short leave with pay for family events, civic duties and court appearances, with prior notice","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-2b10fc13a6f64d1d363ca44e","quote":"De werknemer heeft het recht om van het werk afwezig te zijn, met behoud van zijn normaal loon, ter gelegenheid van familiegebeurtenissen"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-2b10fc13a6f64d1d363ca44e","quote":"Om gerechtigd te zijn op het loon moet de werknemer de werkgever vooraf verwittigen; indien dit hem niet mogelijk is, moet hij de werkgever zo spoedig mogelijk verwittigen"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-2b10fc13a6f64d1d363ca44e","quote":"bepaalt de Koning, na advies van de Nationale Arbeidsraad welke familiegebeurtenissen"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-2b10fc13a6f64d1d363ca44e","quote":"<W 2001-08-10/59, art. 27, 047; Inwerkingtreding : 01-07-2002>"}],"actor":{"text":"Employee.","evidenceIds":["e1"]},"action":{"text":"May be absent with normal pay for family events, civic duties, civil assignments and court appearances, and must use the leave for its purpose.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Prior notice to the employer, or as soon as possible if impossible.","evidenceIds":["e2"]}],"quantities":[{"text":"Events and number of days are set by royal decree (not in this source), without prejudice to more favourable agreements.","evidenceIds":["e3"]}],"limitations":["Research package rq-5a14abf0831c6c1f48774f3c820fd756; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","The royal decree listing events and days is not read.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2002-07-01","evidenceIds":["e4"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 30. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-dc990591-30f9-409d-8015-ea42ce9b4218

- inputSha256: `dbb3673cf8f5f8bd721868650a0efd22a5c050f32e14aa5e226d9cf5da10411e`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-39e2e9df92a433190e7978c6 (context), employment-contracts-act-1978/p-f1402f477e596ee006c5045d (cited), employment-contracts-act-1978/p-e900bc22f5372b9d493768e1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dc990591-30f9-409d-8015-ea42ce9b4218","kind":"reference","title":"Without a written contract, witness evidence is admissible; transparency-directive documents do not prove other conditions","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-f1402f477e596ee006c5045d","quote":"Bij ontstentenis van een geschrift, is het getuigenbewijs toegelaten ongeacht de waarde van het geschil."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-f1402f477e596ee006c5045d","quote":"kunnen niet dienen als bewijs voor het bestaan van andere arbeidsvoorwaarden dan die welke zijn voorzien in de arbeidsovereenkomst gesloten tussen de werkgever en de werknemer."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-f1402f477e596ee006c5045d","quote":"<W 2022-10-07/09, art. 9, 105; Inwerkingtreding : 10-11-2022>"}],"actor":{"text":"Parties proving the terms of an employment contract.","evidenceIds":["e1"]},"action":{"text":"May use witness evidence whatever the value of the dispute when there is no writing; documents under art. 4 of the Act of 7 October 2022 (EU Directive 2019/1152) cannot prove conditions other than those in the contract.","evidenceIds":["e1","e2"]},"limitations":["Research package rq-db5a08697a82ca50b51bb98d1b9cf0a0; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","Evidence rules only.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-10","evidenceIds":["e3"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 12. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-e53ded3a-6476-4e41-b038-181dc63802c4

- inputSha256: `7a7d0c90f5f01acd1bbd9be05cb99c676b0170bfcca80a12dd1b4e6098b576f6`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-de9dc74577365114457ab1a0 (context), employment-contracts-act-1978/p-c275dc6a28bdc368696469ea (cited), employment-contracts-act-1978/p-c86ff20ac22c38d41a6b4147 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e53ded3a-6476-4e41-b038-181dc63802c4","kind":"threshold","title":"Student contract: first three working days are probation; successive probation periods in the same function are prohibited","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-c275dc6a28bdc368696469ea","quote":"De eerste drie arbeidsdagen worden als proeftijd beschouwd. Tot bij het verstrijken van die tijdsduur mag ieder van de partijen de overeenkomst be�indigen, zonder opzegging noch vergoeding."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-c275dc6a28bdc368696469ea","quote":"Wanneer een student via opeenvolgende arbeidsovereenkomsten voor tewerkstelling van studenten in dezelfde functie wordt tewerkgesteld, zijn opeenvolgende proefperiodes verboden."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-c275dc6a28bdc368696469ea","quote":"<W 2022-10-07/09, art. 25, 105; Inwerkingtreding : 10-11-2022>"}],"actor":{"text":"Employer and student.","evidenceIds":["e1"]},"action":{"text":"Either party may end the contract without notice or indemnity during the first three working days.","evidenceIds":["e1"]},"exceptions":[{"text":"Successive probation periods are prohibited when the student is employed in the same function under successive student contracts.","evidenceIds":["e2"]}],"quantities":[{"text":"Three working days.","evidenceIds":["e1"]}],"limitations":["Research package rq-2c7ae41437f72dc1f2aca14bba1af72c. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). The extractor renders legacy-encoded characters as U+FFFD; quotes keep the extracted characters. Read the original with its declared encoding before independent review.","Article 127 (replaced 2013; second paragraph Act of 7 October 2022, in force 10 November 2022).","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-10","evidenceIds":["e3"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 127. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-e8d59948-85fa-4a49-b327-117f35ca8130

- inputSha256: `00323bb3113bd7fa02e2af27b86de0cf6a36f5ee0025fff6a76d3f0678d8aca2`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-fb0232a8c155288ce2e38827 (context), employment-contracts-act-1978/p-3658082d7645ea8e83eb21e2 (cited), employment-contracts-act-1978/p-fa025020104bb5b9697c95c4 (cited), employment-contracts-act-1978/p-e7e3fe1de06796c2fbc7a4c4 (cited), employment-contracts-act-1978/p-6bf5409d86120884f90aaa59 (cited), employment-contracts-act-1978/p-f89a793ba392a82a1bbe6c59 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e8d59948-85fa-4a49-b327-117f35ca8130","kind":"prohibition","title":"Non-compete clause for blue-collar workers: wage thresholds, four validity conditions, written form, no effect in first six months","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-3658082d7645ea8e83eb21e2","quote":"Het concurrentiebeding wordt als niet-bestaande beschouwd in de arbeidsovereenkomsten waarin het jaarloon ((16 100) EUR) niet overschrijdt."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-3658082d7645ea8e83eb21e2","quote":"(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.221 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-e7e3fe1de06796c2fbc7a4c4","quote":"3� het mag niet langer lopen dan twaalf maanden vanaf de dag dat de dienstbetrekking een einde heeft genomen;"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-e7e3fe1de06796c2fbc7a4c4","quote":"4� het moet voorzien in de betaling van een enige en forfaitaire compensatoire vergoeding door de werkgever, tenzij hij binnen een termijn van vijftien dagen te rekenen vanaf het ogenblik van de stopzetting van de overeenkomst afziet van de werkelijke toepassing van het concurrentiebeding."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-e7e3fe1de06796c2fbc7a4c4","quote":"Het minimumbedrag van die vergoeding is gelijk aan de helft van het brutoloon van de werkman dat overeenstemt met de toepassingsduur van het beding."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-e7e3fe1de06796c2fbc7a4c4","quote":"Het beding moet, op straffe van nietigheid, worden vastgelegd in een geschrift dat de toepassingsmodaliteiten van de hierboven opgesomde voorwaarden bepaalt."},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-e7e3fe1de06796c2fbc7a4c4","quote":"heeft geen uitwerking wanneer aan de overeenkomst een einde wordt gemaakt, ofwel [1 gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst]1, ofwel na deze periode door de werkgever zonder dringende reden of door de werkman om dringende reden."},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-e7e3fe1de06796c2fbc7a4c4","quote":"1� het moet betrekking hebben op soortgelijke activiteiten;"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-e7e3fe1de06796c2fbc7a4c4","quote":"is hij ertoe gehouden aan de werkgever het bedrag terug te storten dat deze laatste ter toepassing van het in � 2, vijfde lid, 4�, van onderhavig artikel neergelegde beginsel heeft uitgekeerd en hij zal hem daarenboven een gelijkwaardig bedrag moeten betalen."},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-3658082d7645ea8e83eb21e2","quote":"Wanneer het jaarloon tussen ((16 100 EUR)) en ((32 200) EUR) ligt, mag het beding enkel worden toegepast op categorie�n van functies of op functies die bij een in paritair comit� of paritair subcomit� gesloten collectieve arbeidsovereenkomst zijn bepaald."},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-3658082d7645ea8e83eb21e2","quote":"Bij ontstentenis van een bij vorengenoemde paritaire organen gesloten overeenkomst, hetzij omdat die organen niet werken, hetzij omdat zij niet tot een akkoord konden komen en na mislukking van de verzoeningsprocedure"},{"id":"e12","sourceId":"employment-contracts-act-1978","passageId":"p-3658082d7645ea8e83eb21e2","quote":"ondernemingsniveau en op initiatief van de meest gerede partij bij akkoord tussen de werkgever en de representatieve werknemersorganisaties."},{"id":"e13","sourceId":"employment-contracts-act-1978","passageId":"p-fa025020104bb5b9697c95c4","quote":"Bij blijvend meningsverschil tussen de werkgever en de representatieve werknemersorganisaties, kan de meest gerede partij het advies inwinnen van de commissie van goede diensten"},{"id":"e14","sourceId":"employment-contracts-act-1978","passageId":"p-fa025020104bb5b9697c95c4","quote":"Wanneer het jaarloon ((32 200) EUR) overschrijdt, kan het concurrentiebeding rechtsgeldig in de arbeidsovereenkomsten worden ingeschreven, behalve voor de categorie"},{"id":"e15","sourceId":"employment-contracts-act-1978","passageId":"p-fa025020104bb5b9697c95c4","quote":"gesloten collectieve arbeidsovereenkomst zijn uitgesloten."},{"id":"e16","sourceId":"employment-contracts-act-1978","passageId":"p-e7e3fe1de06796c2fbc7a4c4","quote":"(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 66.441 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)"},{"id":"e17","sourceId":"employment-contracts-act-1978","passageId":"p-e7e3fe1de06796c2fbc7a4c4","quote":"het moet geografisch worden beperkt tot de plaatsen waar de werkman de werkgever werkelijk concurrentie kan aandoen, gelet op de aard van de onderneming en haar actieradius."},{"id":"e18","sourceId":"employment-contracts-act-1978","passageId":"p-e7e3fe1de06796c2fbc7a4c4","quote":"Het mag niet verder reiken dan 's lands grondgebied;"},{"id":"e19","sourceId":"employment-contracts-act-1978","passageId":"p-e7e3fe1de06796c2fbc7a4c4","quote":"De basis van dat bedrag wordt gevormd door het brutoloon dat de werkman heeft ontvangen gedurende de maand voorafgaand aan de dag waarop de dienstbetrekking een einde heeft genomen."},{"id":"e20","sourceId":"employment-contracts-act-1978","passageId":"p-e7e3fe1de06796c2fbc7a4c4","quote":"Voor de werklieden met een geheel of gedeeltelijk veranderlijk loon wordt dat bedrag voor het veranderlijke gedeelte berekend op het gemiddelde brutoloon van de twaalf maanden die de dag van de be"},{"id":"e21","sourceId":"employment-contracts-act-1978","passageId":"p-e7e3fe1de06796c2fbc7a4c4","quote":"Op verzoek van de werkman kan de rechter evenwel het bedrag van de conventioneel vastgestelde vergoeding verminderen"},{"id":"e22","sourceId":"employment-contracts-act-1978","passageId":"p-e7e3fe1de06796c2fbc7a4c4","quote":"De rechter kan eveneens, op verzoek van de werkgever een hogere schadeloosstelling toewijzen, onder de verplichting het bewijs te leveren van het bestaan en de omvang van de schade."},{"id":"e23","sourceId":"employment-contracts-act-1978","passageId":"p-6bf5409d86120884f90aaa59","quote":"<W 2013-12-26/08, art. 18, 080; Inwerkingtreding : 01-01-2014>"}],"actor":{"text":"Employer and manual worker agreeing a non-compete clause.","evidenceIds":["e1"]},"action":{"text":"A non-compete clause is deemed non-existent where the annual wage does not exceed the lower threshold and is otherwise valid only if it meets the statutory conditions and is in writing.","evidenceIds":["e1","e6"]},"conditions":[{"text":"Annual wage above EUR 16,100 (indexed; the last note in the archive gives EUR 33,221 from 1 January 2016). Between EUR 16,100 and EUR 32,200 (indexed): the clause may be applied only to categories of functions or functions determined by an agreement concluded in a joint committee or sub-committee; where there is no such agreement, because those bodies do not function or could not agree and the conciliation procedure failed, the categories or functions may be designated at company level, on the initiative of the most willing party, by agreement between the employer and the representative workers' organisations (in persistent disagreement the most willing party may seek the advice of the commission of good offices set up by the collective agreement of 12 February 1970). Above EUR 32,200 (indexed; EUR 66,441 from 1 January 2016 in the last archived note): the clause may be validly included, except for categories of functions or functions excluded by a joint-committee or sub-committee agreement or, failing such an agreement after a failed conciliation, set at company level under the same procedure. Current indexed amounts are not verified.","evidenceIds":["e1","e2","e10","e11","e12","e13","e14","e15","e16"]},{"text":"Similar activities, geographically limited to where the worker can really compete and never beyond Belgium, at most twelve months after the end of employment, and a single lump-sum compensation by the employer.","evidenceIds":["e8","e17","e18","e3","e4"]},{"text":"Written clause setting out the application of the conditions, on pain of nullity.","evidenceIds":["e6"]}],"exceptions":[{"text":"No effect if the contract ends in the first six months, or later by the employer without urgent reason or by the worker for urgent reason.","evidenceIds":["e7"]},{"text":"Employer may waive application within fifteen days of the end of the contract and then owes no compensation.","evidenceIds":["e4"]}],"timing":[{"text":"Waiver within 15 days of termination; clause runs at most 12 months.","evidenceIds":["e3","e4"]}],"quantities":[{"text":"Minimum compensation: half the gross wage for the period the clause applies, based on the last month's gross wage (variable pay: 12-month average).","evidenceIds":["e5","e19","e20"]},{"text":"On breach the worker repays the compensation received and pays an equivalent further amount; at the worker's request the court may reduce the contractually fixed amount, in particular having regard to the damage caused and the actual duration of compliance; at the employer's request the court may award higher damages, on proof of the existence and extent of the damage.","evidenceIds":["e9","e21","e22"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). The extractor renders legacy-encoded characters as U+FFFD; quotes keep the extracted characters. Read the original with its declared encoding before independent review.","Article 65 (passages p-3658082d… and p-e7e3fe1d…). The indexed thresholds in the archived notes stop at 2016; the amounts for the current year are published separately and were not read.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e23"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 65. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ec41c572-d5bc-4838-b92a-8226f2a8fd04

- inputSha256: `2d2e0204ad65ecd2cea7f3cd43f33a6e7edfdbb452562b634a2b90e392545e78`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-8fe4466eb53fb568518d1c74 (context), employment-contracts-act-1978/p-b0ad2db6e5d8a0cebf925fca (cited), employment-contracts-act-1978/p-8c81ac5a2bc15b9ad8c438b6 (context), employment-contracts-act-1978/p-45afdad22fd4bd8305d241e2 (context), employment-contracts-act-1978/p-7624e41109c28d34f01f6afb (cited), employment-contracts-act-1978/p-f347f80fa509adfc5c59ed7e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ec41c572-d5bc-4838-b92a-8226f2a8fd04","kind":"obligation","title":"Mutual respect and decency between employer and employee","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-b0ad2db6e5d8a0cebf925fca","quote":"Werkgever en werknemer zijn elkander eerbied en achting verschuldigd."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-b0ad2db6e5d8a0cebf925fca","quote":"moeten zij de welvoeglijkheid en de goede zeden in acht nemen en doen in acht nemen."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-7624e41109c28d34f01f6afb","quote":"Inwerkingtreding : 1 september 1978"}],"actor":{"text":"Employer and employee.","evidenceIds":["e1"]},"action":{"text":"Owe each other respect and must observe and enforce propriety and good morals during performance of the contract.","evidenceIds":["e1","e2"]},"limitations":["Research package rq-db5a08697a82ca50b51bb98d1b9cf0a0; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","General clause.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1978-09-01","evidenceIds":["e3"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 16."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-f3301f6f-5024-499a-a2ca-7d4023749638

- inputSha256: `afbc0a3723c3de3f50958a10fb4110b04fe20a8adaf8f0c03aa78294ed3f3354`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-80a6efc2a312b2e2dc3efff5 (context), employment-contracts-act-1978/p-aac0d29a697e9e01706c77e5 (cited), employment-contracts-act-1978/p-68b0e3a6a809e35a3f9f86e6 (context), employment-contracts-act-1978/p-45afdad22fd4bd8305d241e2 (context), employment-contracts-act-1978/p-7624e41109c28d34f01f6afb (cited), employment-contracts-act-1978/p-f347f80fa509adfc5c59ed7e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f3301f6f-5024-499a-a2ca-7d4023749638","kind":"definition","title":"A contract between an employer and a student is presumed to be an employment contract","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-aac0d29a697e9e01706c77e5","quote":"Niettegenstaande elke uitdrukkelijke bepaling, wordt de overeenkomst die tussen een werkgever en een student is gesloten, welke benaming daaraan ook is gegeven, vermoed een arbeidsovereenkomst te zijn, tenzij het tegendeel wordt bewezen."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-7624e41109c28d34f01f6afb","quote":"Inwerkingtreding : 1 september 1978"}],"actor":{"text":"Employer contracting with a student.","evidenceIds":["e1"]},"action":{"text":"The contract, whatever its name, is presumed to be an employment contract (blue-collar, white-collar, representative or domestic) unless the contrary is proven.","evidenceIds":["e1"]},"limitations":["Research package rq-89fab2f93cdb1efc93503b82af4f507f. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). The extractor renders legacy-encoded characters as U+FFFD; quotes keep the extracted characters. Read the original with its declared encoding before independent review.","Article 121 (title VII, student employment). Social-security treatment of students (contingent hours, solidarity contribution) is outside this source.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1978-09-01","evidenceIds":["e2"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 121."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-f412646f-964f-4f50-bfb7-511af6a0f6c9

- inputSha256: `3026e585818748167c0b8c5015d66fccac5215932f735003f9781228be8fc986`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-b0ad2db6e5d8a0cebf925fca (context), employment-contracts-act-1978/p-8c81ac5a2bc15b9ad8c438b6 (cited), employment-contracts-act-1978/p-eb7fcbc704b29d2f528c793a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f412646f-964f-4f50-bfb7-511af6a0f6c9","kind":"obligation","title":"Employee duties: careful work at agreed time and place, follow instructions, confidentiality, safety, return tools","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-8c81ac5a2bc15b9ad8c438b6","quote":"zijn werk zorgvuldig, eerlijk en nauwkeurig te verrichten, op tijd, plaats en wijze zoals is overeengekomen;"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-8c81ac5a2bc15b9ad8c438b6","quote":"te handelen volgens de bevelen en de instructies die hem worden gegeven door de werkgever"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-8c81ac5a2bc15b9ad8c438b6","quote":"daden van oneerlijke concurrentie te verrichten of daaraan mede te werken;"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-8c81ac5a2bc15b9ad8c438b6","quote":"zich te onthouden van al wat schade kan berokkenen hetzij aan zijn eigen veiligheid"},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-8c81ac5a2bc15b9ad8c438b6","quote":"het hem toevertrouwde arbeidsgereedschap en de ongebruikte grondstoffen in goede staat aan de werkgever terug te geven."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-8c81ac5a2bc15b9ad8c438b6","quote":"<W 2018-07-30/18, art. 43, 089; Inwerkingtreding : 24-08-2018>"}],"actor":{"text":"The employee.","evidenceIds":["e1"]},"action":{"text":"Must work carefully, honestly and accurately at the agreed time, place and manner; follow the employer's instructions; refrain from misusing trade secrets and unfair competition (also after the contract); avoid harm to own and others' safety; return tools and unused materials in good condition.","evidenceIds":["e1","e2","e3","e4","e5"]},"limitations":["Research package rq-db5a08697a82ca50b51bb98d1b9cf0a0; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","For Flie: 'on time and at the agreed place' underlies attendance records, but this article gives no recording obligation.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-08-24","evidenceIds":["e6"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 17. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-f7cb768c-bbd0-4c04-a624-bc6afec56219

- inputSha256: `c6080623cf2a6dbb9160245fd6c0c64445c1675e56cc331c37685deef1bd1cd8`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-1b253d1764db47c90e70bbce (context), employment-contracts-act-1978/p-1480a7883b2375ca735b67a7 (cited), employment-contracts-act-1978/p-9de24ea6979143c8b227761a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f7cb768c-bbd0-4c04-a624-bc6afec56219","kind":"obligation","title":"Suspension for technical disruption, bad weather or economic reasons only after all compensatory rest days have been granted","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-1480a7883b2375ca735b67a7","quote":"De uitvoering van de arbeidsovereenkomst kan bij toepassing van de artikelen 49, 50 en 51 maar worden geschorst, wanneer de werknemer al zijn volledige dagen inhaalrust waarop hij recht heeft"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-1480a7883b2375ca735b67a7","quote":"moet eveneens worden verdaagd zolang"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-1480a7883b2375ca735b67a7","quote":"De werkgever mag volledige rustdagen toekennen om deze gemiddelde wekelijkse arbeidsduur na te leven."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-1480a7883b2375ca735b67a7","quote":"<W 2003-04-22/40, art. 3, 056; Inwerkingtreding : 13-05-2003>"}],"actor":{"text":"Employer intending to suspend under arts. 49, 50 or 51.","evidenceIds":["e1"]},"action":{"text":"May suspend only after the worker has been granted all full compensatory rest days due under arts. 16 and 26bis of the Labour Act and art. 11 of the public holidays Act.","evidenceIds":["e1"]},"conditions":[{"text":"Suspension is also postponed while the worker's hours exceed the average weekly limit under art. 20bis of the Labour Act; the employer may grant full rest days to restore it.","evidenceIds":["e2","e3"]}],"limitations":["Research package rq-c40633f1c74f5c00fb08d289bf0d25dd; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","For Flie: catch-up rest balances must be cleared before an unemployment day is planned; Flie can warn, the employer decides. PC 124 sector rules on catch-up rest (royal decree of 10 June 2001) are covered in the register, not here.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2003-05-13","evidenceIds":["e4"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 51bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-fc92807d-2576-445a-a9fe-c919678c198a

- inputSha256: `87c8383eab9114795f370ba1f2ed5e4ca9ef6ed6fd9568dd767ebe72479177e3`
- dependencyDigests: `{"lk-5773e314-e4ff-483e-a247-4d7e4060ecfb": "a0162e8244fb2f8f8ec53191ed20c85f2e8cbd79f799e341e32cbb98ce51b9bc", "lk-7823248d-f82c-451b-a357-277e5dd9182c": "b2f6e371b157b2def379521afe788bf45e17a8c0372315c238380ab8b049e2ac"}`
- passages: employment-contracts-act-1978/p-93573d772f2e6fac88e0339b (context), employment-contracts-act-1978/p-8be670a9a4bfd16086a6af7f (cited), employment-contracts-act-1978/p-14098c14dd502a9c0e98ccc2 (context), employment-contracts-act-1978/p-107ace6e3c66c1f716109fd1 (context), employment-contracts-act-1978/p-c07aba28dc0d33e9d4439f3f (cited), employment-contracts-act-1978/p-13de1ec00a8c82ac093a302b (cited), employment-contracts-act-1978/p-1d0dee33366a42aeb74f36e9 (cited), employment-contracts-act-1978/p-072283fca7ba285c0ad65af6 (context), employment-contracts-act-1978/p-48eab8d35c32d2956da2dc21 (context), employment-contracts-act-1978/p-45afdad22fd4bd8305d241e2 (context), employment-contracts-act-1978/p-7624e41109c28d34f01f6afb (cited), employment-contracts-act-1978/p-f347f80fa509adfc5c59ed7e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fc92807d-2576-445a-a9fe-c919678c198a","kind":"financial","title":"Technical disruption: if the employer does not make, or makes late, the monthly first-day communication of art. 49, section 2, the seventh paragraph of section 1 applies, so the worker's wage stays with the employer for the whole suspension (Employment Contracts Act art. 49, section 2, last paragraph)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"De werkgever is eveneens verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"Als de werkgever zich niet naar de bepalingen van het eerste lid gedraagt of er zich te laat naar gedraagt, zijn de bepalingen van"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"1, zevende lid, van toepassing."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"In dat geval blijft het loon van de werknemer ten laste van de werkgever voor de volledige duur van de schorsing van de uitvoering van de arbeidsovereenkomst."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"De werkgever die zich niet gedraagt naar de bepalingen van het vierde en het vijfde lid betreffende de formaliteiten van mededeling of die er zich te laat naar gedraagt, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zes dagen die aanvangt de eerste dag van het werkloos stellen."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"De Koning bepaalt de nadere regels betreffende deze mededeling."},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing van artikel 50, derde lid, of artikel 51"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"(2)<W 2012-06-22/02, art. 10, 076; Inwerkingtreding : 01-10-2012"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-c07aba28dc0d33e9d4439f3f","quote":"De bepalingen van deze titel gelden voor de arbeidsovereenkomst voor werklieden."},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-1d0dee33366a42aeb74f36e9","quote":"De arbeidsovereenkomst voor werklieden is de overeenkomst waarbij een werknemer, de werkman, zich verbindt, tegen loon, onder gezag"},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-13de1ec00a8c82ac093a302b","quote":"Zij is niet van toepassing op de personen die onder de toepassing vallen van de wet van 24 december 2020 betreffende het verenigingswerk"},{"id":"e12","sourceId":"employment-contracts-act-1978","passageId":"p-13de1ec00a8c82ac093a302b","quote":"<W 2020-12-24/08, art. 44, 099; Inwerkingtreding : 01-01-2021>"},{"id":"e13","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"<W 2012-06-22/02, art. 10, 076; Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1�)>"},{"id":"e14","sourceId":"employment-contracts-act-1978","passageId":"p-7624e41109c28d34f01f6afb","quote":"Inwerkingtreding : 1 september 1978"}],"actor":{"text":"Employer of a manual worker whose contract is actually suspended for a technical disruption under art. 49 and that has to communicate the first day of actual suspension in each calendar month (art. 49, section 2, first paragraph).","evidenceIds":["e1","e9"]},"action":{"text":"If the employer does not comply with the monthly first-day communication duty, or complies late, the provisions of art. 49, section 1, seventh paragraph, apply: the worker's wage remains payable by the employer for the whole duration of the suspension of the contract.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"Scope: art. 49 belongs to the title of the Act whose provisions apply to the employment contract for manual workers (art. 47); that contract is one by which a worker undertakes, for wages and under an employer's authority, to perform mainly manual work (art. 2). The Act does not apply to persons covered by the Act of 24 December 2020 on association work where art. 42 of that Act is met (art. 1, third paragraph).","evidenceIds":["e9","e10","e11"]},{"text":"The duty sanctioned is the communication, immediately and electronically, to the RVA of the first day of actual suspension under art. 49 in each calendar month (section 2, first paragraph); its day, window and content are set by art. 1 of the royal decree of 14 November 2011 (record lk-5773e314-e4ff-483e-a247-4d7e4060ecfb).","evidenceIds":["e1","e6"]},{"text":"Paragraph count: section 1 reads (1) suspension and seven days' wage, (2) interrupted day, (3) refusal of replacement work, (4) first-working-day communication with points 1° and 2°, (5) six-day list, (6) director's refusal, (7) 'In dat geval blijft het loon ... voor de volledige duur van de schorsing', (8) six-day sanction, (9) works council, (10) registered letter. The eighth paragraph itself calls the two communications the fourth and fifth paragraphs, which confirms this count; the reference therefore imports the seventh paragraph's consequence, not the six-day sanction.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"No monthly communication (and so no sanction for its absence) is due for a worker for whom a communication was already made in that calendar month under art. 50, third paragraph, or art. 51, section 3quater, first paragraph (art. 49, section 2, exemption paragraph).","evidenceIds":["e7"]}],"timing":[{"text":"Section 2 was inserted by the Act of 22 June 2012, in force 1 October 2012.","evidenceIds":["e8"]}],"limitations":["Text read in the archived Justel consolidation of the Employment Contracts Act of 3 July 1978 (employment-contracts-act-1978, Dutch; text updates to 15 June 2026); force on 16 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section and degree signs and some accented letters with U+FFFD, so quotes stop before them.","The opening words of the seventh paragraph ('In dat geval') refer to the director's refusal; the cross-reference is read as importing only the consequence. The Belgian Official Gazette text of the Act of 22 June 2012 and its preparatory works are not archived; reading the reference as a drafting slip meaning the six-day sanction has no basis in the archived text. Art. 50 and art. 51, section 3quater, likewise sanction a missing monthly communication with wage for the days actually suspended.","The sentence of section 2 requiring the employer to state in the communication whether it has a training plan under art. 51ter (Act of 27 December 2012) is shown in the consolidation with an undetermined entry into force ('onbepaald') and is not stated here as in force.","The consequence itself is stated in record lk-7823248d-f82c-451b-a357-277e5dd9182c (art. 49, section 1, seventh paragraph).","For Flie: the RVA communications are official acts outside Flie; Flie never claims them made, and a missing communication is shown to the office as a warning, never as a block on a worker.","LR5 improvement 2026-12-16: split from the compound record lk-5cc8baa7-45fa-4bec-b0ba-b8e393623055, which two blind Opus final reviews (run-lr5-opus-w14-g8-fa and -fb, package lp-4a689bbb35039915d1db2cc8) found to join several independently amendable rules of the same article. This successor states only the wage consequence of a missing or late monthly first-day communication under section 2; quotations checked against the archived texts.","Research proposition, not validated; not legal advice and not an executable rule; empty collections mean not recorded, not that none exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-5cc8baa7-45fa-4bec-b0ba-b8e393623055","evidenceIds":["e1","e2"],"note":"Atomic successor: art. 49, section 2, last paragraph, with the exemption of section 2."},{"type":"DEPENDS_ON","target":"lk-5773e314-e4ff-483e-a247-4d7e4060ecfb","evidenceIds":["e1","e6"],"note":"Royal decree of 14 November 2011, art. 1, implementing section 2 ('De Koning bepaalt de nadere regels betreffende deze mededeling'): day and window of the monthly communication whose absence is sanctioned (target record)."},{"type":"DEPENDS_ON","target":"lk-7823248d-f82c-451b-a357-277e5dd9182c","evidenceIds":["e2","e3","e4"],"note":"The sanction applies the consequence of art. 49, section 1, seventh paragraph (target record)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-01-01","evidenceIds":["e12","e13","e14"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 1, Art. 49, Art. 47, Art. 2. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ff95a101-97b7-423b-ac4e-0a917e9acce0

- inputSha256: `fe7fed1bd5c153e5936c340deb058f0f2dba245c7c30e1850c4f2dd224c2e0db`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-68b0e3a6a809e35a3f9f86e6 (context), employment-contracts-act-1978/p-2f037d3b3e6ba41e0e443398 (cited), employment-contracts-act-1978/p-5ad197333388febbdcc13622 (cited), employment-contracts-act-1978/p-b5b566e37a26b625bfd37818 (cited), employment-contracts-act-1978/p-07d92cd5d30ad2ceba99e8f4 (context), employment-contracts-act-1978/p-45afdad22fd4bd8305d241e2 (context), employment-contracts-act-1978/p-7624e41109c28d34f01f6afb (cited), employment-contracts-act-1978/p-f347f80fa509adfc5c59ed7e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ff95a101-97b7-423b-ac4e-0a917e9acce0","kind":"obligation","title":"Student employment contract in writing per student by the start of work, with mandatory particulars including hours, wage and first-aid information","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-2f037d3b3e6ba41e0e443398","quote":"De overeenkomst voor een tewerkstelling van studenten welke onder de toepassing van deze titel valt, moet voor ieder student afzonderlijk schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop hij in dienst treedt."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-5ad197333388febbdcc13622","quote":"2� de datum van het begin en het einde van de uitvoering van de overeenkomst;"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-5ad197333388febbdcc13622","quote":"(5�) de arbeidsduur per dag en per week;"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-5ad197333388febbdcc13622","quote":"(7�) het overeengekomen loon, en ingeval dit niet vooraf kan vastgesteld worden, de wijze en de basis van berekening van het loon;"},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-5ad197333388febbdcc13622","quote":"(12� de aanvang en het einde van de gewone arbeidsdag, het tijdstip en de duur van de rusttijden, de dagen van regelmatige onderbreking van de arbeid;"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-5ad197333388febbdcc13622","quote":"13� de plaats waar en de manier waarop de persoon te bereiken is, die overeenkomstig het Algemeen Reglement voor de Arbeidsbescherming is aangewezen om de eerste hulp te verlenen;"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-b5b566e37a26b625bfd37818","quote":"[3 20� de duur en de nadere regels betreffende de proeftijd.]3"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-b5b566e37a26b625bfd37818","quote":"Wanneer de in de nummers 12� tot 19� bedoelde vermeldingen voorkomen in het arbeidsreglement, volstaat het in het in artikel 123 bedoelde geschrift uitdrukkelijk daarnaar te verwijzen."},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-5ad197333388febbdcc13622","quote":"(11�) het bevoegde paritair comit�."},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-b5b566e37a26b625bfd37818","quote":"<W 2022-10-07/09, art. 10, 105; Inwerkingtreding : 10-11-2022>"},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-7624e41109c28d34f01f6afb","quote":"Inwerkingtreding : 1 september 1978"}],"actor":{"text":"Employer of a student under title VII.","evidenceIds":["e1"]},"action":{"text":"Records each student's contract separately in writing at the latest when the student starts, with the particulars listed in article 124.","evidenceIds":["e1"]},"conditions":[{"text":"Particulars include start and end dates, place, function, daily and weekly working time, wage, payment time, joint committee, start and end of the normal working day and breaks, first-aid contact and kit location, representatives, occupational health service, inspection address, and probation terms.","evidenceIds":["e2","e3","e4","e9","e5","e6","e7"]}],"exceptions":[{"text":"For items 12° to 19°, an express reference to the work rules suffices when they contain them.","evidenceIds":["e8"]}],"timing":[{"text":"Written at the latest when the student enters service.","evidenceIds":["e1"]}],"limitations":["Research package rq-2c7ae41437f72dc1f2aca14bba1af72c. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). The extractor renders legacy-encoded characters as U+FFFD; quotes keep the extracted characters. Read the original with its declared encoding before independent review.","Articles 123 and 124 (item 20° added by Act of 7 October 2022, in force 10 November 2022). Students in construction have sector rules (PC 124 agreements on Saturday work and safety training) recorded under the employment register entry; not read here.","The particulars include personal data (identity, birth date, residence) of the student; Flie templates must use only synthetic data.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-10","evidenceIds":["e10","e11"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 124, Art. 123. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-77734de2-92af-49e6-aedd-deb219a641f5

- inputSha256: `3ecba17f5711fcad3aa74fbaf073213dc14b291fbe04ec5ddd424906c8af1f0a`
- dependencyDigests: `{}`
- passages: flemish-dabm-decree-1995/p-1d7c8baa63ed9f7ada6a20f2 (context), flemish-dabm-decree-1995/p-e8b01becaf2553d9287108a7 (cited), flemish-dabm-decree-1995/p-f9fbb0d354857f43ed9384a5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-77734de2-92af-49e6-aedd-deb219a641f5","kind":"financial","title":"DABM art. 9.5.1 (from 11 December 2026): by way of derogation from title XVI, the Flemish Energy and Climate Agency (VEKA) imposes an administrative fine of at least EUR 500 and at most EUR 10,000 on a recognised technician who does not comply with the notification duties on the inspection and maintenance of a central heating appliance","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-dabm-decree-1995","passageId":"p-e8b01becaf2553d9287108a7","versionStart":"2026-12-11","quote":"In afwijking van de regels bepaald in titel XVI, legt het VEKA, vermeld in artikel 8.1.2, 18°/1, aan de erkende technicus een administratieve geldboete op wegens het niet naleven van de meldingsplichten inzake de keuring en het onderhoud van een centraal stooktoestel. Deze administratieve geldboete bedraagt minimaal 500 euro en maximaal 10.000 euro."},{"id":"e2","sourceId":"flemish-dabm-decree-1995","passageId":"p-e8b01becaf2553d9287108a7","versionStart":"2026-12-11","quote":"ART 9.5.1. (vanaf 2026-12-11)"},{"id":"e3","sourceId":"flemish-dabm-decree-1995","passageId":"p-e8b01becaf2553d9287108a7","versionStart":"2026-12-11","quote":"ART 9.5.1. (vanaf 2026-12-11)"}],"actor":{"text":"A recognised technician (erkende technicus) who inspects or maintains central heating appliances.","evidenceIds":["e1"]},"action":{"text":"Must comply with the notification duties on the inspection and maintenance of central heating appliances; a breach is fined by VEKA.","evidenceIds":["e1"]},"timing":[{"text":"Applies from 11 December 2026.","evidenceIds":["e2"]}],"quantities":[{"text":"Administrative fine: minimum EUR 500, maximum EUR 10,000.","evidenceIds":["e1"]}],"limitations":["Source: decree of 5 April 1995 containing general provisions on environmental policy (DABM, Numac 1995035716, Belgian Official Gazette 3 June 1995), Codex Vlaanderen consolidated text as archived on 9 December 2026 (SHA-256 a2208b62…0428eb), plain text without version IDs; the article headings carry Codex validity dates ('vanaf …'), and later versions are listed under 'TOEKOMSTIGE ARTIKELVERSIES'. The authentic Gazette texts of the amending decrees were not checked.","The notification duties themselves (what must be reported, to whom and when) are in the Flemish rules on central heating appliances and VLAREL, which were not read for this proposition; see lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13 and any proposition on the heating-appliance decree. The procedure for this fine 'in derogation from title XVI' was not established.","Relevant to field-service companies whose employees are recognised heating technicians; whether the fine falls on the individual technician or can be imposed on the employer was not established from this text.","Title IX was archived as a future version on 9 December 2026 (in force 11 December 2026).","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-11","evidenceIds":["e3"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 9.5.1. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8b3dc49e-d8e9-4854-bd0e-5cb076d51b8d

- inputSha256: `5d9fb354ae4f91b95d4b4b44917ba938b489dac4ab81eee3271dd7c2926c6437`
- dependencyDigests: `{}`
- passages: flemish-dabm-decree-1995/p-2c8785fde196dba4f47142bd (context), flemish-dabm-decree-1995/p-71f7f6df70b2203e6550cf65 (cited), flemish-dabm-decree-1995/p-3ed60f5b80ec685665f1dbf1 (cited), flemish-dabm-decree-1995/p-cadcb4ef24060d0919d3c5c9 (context), flemish-dabm-decree-1995/p-63926f6b8b0224cd970744d4 (cited), flemish-dabm-decree-1995/p-b0af5e0be8fdb9e0bc281699 (context), flemish-dabm-decree-1995/p-5a70f3660003d05e0d625ff5 (context), flemish-dabm-decree-1995/p-cfaeb37f8537af256ae14861 (cited), flemish-dabm-decree-1995/p-805b790b2ffef5b48bc3904c (context), flemish-dabm-decree-1995/p-7950317de3b2456da592c15c (context), flemish-dabm-decree-1995/p-ef0d34c90e1997abca39df62 (cited), flemish-dabm-decree-1995/p-944d153f18540b5d0f6089fb (context), flemish-dabm-decree-1995/p-826e0833971cdbe1a7bf5392 (context), flemish-dabm-decree-1995/p-7bf2b35b462e17c915591770 (cited), flemish-dabm-decree-1995/p-1ca063fda6455827c2822ef1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8b3dc49e-d8e9-4854-bd0e-5cb076d51b8d","kind":"obligation","title":"DABM art. 6.1.4 with arts. 6.1.1 and 6.1.2 (from 1 January 2013): an environmental policy agreement concluded between the Flemish Region and a representative organisation of companies binds the parties and, as the agreement provides, all members of the organisation or a defined group of them; companies joining the organisation later are bound automatically and members cannot escape their commitments by leaving; the agreement cannot replace legislation or relax it","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-dabm-decree-1995","passageId":"p-71f7f6df70b2203e6550cf65","versionStart":"2013-01-01","quote":"Een milieubeleidsovereenkomst is verbindend voor de partijen. Naargelang van wat bepaald is in de overeenkomst, is ze tevens verbindend voor al de leden van de organisatie of voor een in het algemeen omschreven groep ervan."},{"id":"e2","sourceId":"flemish-dabm-decree-1995","passageId":"p-71f7f6df70b2203e6550cf65","versionStart":"2013-01-01","quote":"De ondernemingen die na het sluiten van de overeenkomst tot de organisatie toetreden, worden van rechtswege verbonden. De leden van een verbonden organisatie kunnen zich niet aan hun verbintenissen onttrekken door uit de organisatie te treden."},{"id":"e3","sourceId":"flemish-dabm-decree-1995","passageId":"p-63926f6b8b0224cd970744d4","versionStart":"2013-01-01","quote":"Een milieubeleidsovereenkomst kan de geldende wetgeving of reglementering niet vervangen, noch in minder strenge zin ervan afwijken."},{"id":"e4","sourceId":"flemish-dabm-decree-1995","passageId":"p-cfaeb37f8537af256ae14861","versionStart":"2013-01-01","quote":"In geval van overtreding van de voorschriften van een milieubeleidsovereenkomst kan iedereen die erdoor verbonden is, de dwanguitvoering in natura of bij equivalent vorderen van de overtreder."},{"id":"e5","sourceId":"flemish-dabm-decree-1995","passageId":"p-71f7f6df70b2203e6550cf65","versionStart":"2013-01-01","quote":"ART. 6.1.4. (vanaf 2013-01-01)"},{"id":"e6","sourceId":"flemish-dabm-decree-1995","passageId":"p-ef0d34c90e1997abca39df62","versionStart":"2013-01-01","quote":"Een milieubeleidsovereenkomst wordt gesloten voor een bepaalde termijn, die in geen geval langer mag zijn dan acht jaar."},{"id":"e7","sourceId":"flemish-dabm-decree-1995","passageId":"p-7bf2b35b462e17c915591770","versionStart":"2013-01-01","quote":"Een milieubeleidsovereenkomst wordt, na ondertekening door de partijen, integraal bekendgemaakt in het Belgisch Staatsblad."},{"id":"e8","sourceId":"flemish-dabm-decree-1995","passageId":"p-71f7f6df70b2203e6550cf65","versionStart":"2013-01-01","quote":"ART. 6.1.4. (vanaf 2013-01-01)"},{"id":"e9","sourceId":"flemish-dabm-decree-1995","passageId":"p-63926f6b8b0224cd970744d4","versionStart":"2013-01-01","quote":"ART. 6.1.2. (vanaf 2013-01-01)"},{"id":"e10","sourceId":"flemish-dabm-decree-1995","passageId":"p-cfaeb37f8537af256ae14861","versionStart":"2013-01-01","quote":"ART. 6.3.1. (vanaf 2013-01-01)"},{"id":"e11","sourceId":"flemish-dabm-decree-1995","passageId":"p-ef0d34c90e1997abca39df62","versionStart":"2013-01-01","quote":"ART. 6.2.3. (vanaf 2013-01-01)"},{"id":"e12","sourceId":"flemish-dabm-decree-1995","passageId":"p-3ed60f5b80ec685665f1dbf1","versionStart":"2013-01-01","quote":"ART. 6.2.1. (vanaf 2013-01-01)"}],"actor":{"text":"A company that is a member of an organisation of companies that has concluded or joined an environmental policy agreement with the Flemish Region.","evidenceIds":["e1","e2"]},"action":{"text":"Is bound by the agreement as it provides, including when it joined the organisation after conclusion; cannot escape by leaving the organisation; anyone bound may claim enforcement in kind or by equivalent against a member in breach.","evidenceIds":["e1","e2","e4"]},"exceptions":[{"text":"The agreement cannot replace legislation or deviate from it in a less strict sense.","evidenceIds":["e3"]}],"timing":[{"text":"Title VI applies in this version from 1 January 2013; agreements last at most eight years and are published in the Belgian Official Gazette (art. 6.2.3 and 6.2.1, § 5).","evidenceIds":["e5","e6","e7"]}],"limitations":["Source: decree of 5 April 1995 containing general provisions on environmental policy (DABM, Numac 1995035716, Belgian Official Gazette 3 June 1995), Codex Vlaanderen consolidated text as archived on 9 December 2026 (SHA-256 a2208b62…0428eb), plain text without version IDs; the article headings carry Codex validity dates ('vanaf …'), and later versions are listed under 'TOEKOMSTIGE ARTIKELVERSIES'. The authentic Gazette texts of the amending decrees were not checked.","No specific environmental policy agreement covering construction or field-service companies was identified or archived; whether one is in force, and whether a company's federation is party to it, must be checked by the company.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2013-01-01","evidenceIds":["e8","e9","e10","e11","e12"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 6.1.4, Art. 6.1.2, Art. 6.3.1, Art. 6.2.3, Art. 6.2.1. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### employment-contracts-act-1978 p-fabf00aeff98e132c05b5dc8 (context by lk-a5bb68c1-4028-4e89-96b0-b049cb98868c)

```text
Art. 19. De werknemer is niet verantwoordelijk voor de beschadigingen of de sleet toe te schrijven aan het regelmatig gebruik van het voorwerp, noch voor het toevallig verlies ervan.
Is het werk eenmaal in ontvangst genomen dan is hij niet meer aansprakelijk voor het gebrekkig werk.
```

### employment-contracts-act-1978 p-3c34db15efbda775644131ac (cited by lk-a5bb68c1-4028-4e89-96b0-b049cb98868c)

```text
Art. 20. De werkgever is verplicht :
1� de werknemer te doen arbeiden op de wijze, tijd en plaats zoals is overeengekomen, inzonderheid, zo de omstandigheden dit vereisen en behoudens strijdige bepaling, door de voor de uitvoering van het werk nodige hulp, hulpmiddelen en materialen ter beschikking te stellen;
2� als een goed huisvader te zorgen dat de arbeid wordt verricht in behoorlijke omstandigheden met betrekking tot de veiligheid en de gezondheid van de werknemer en dat hem bij een ongeval de eerste hulpmiddelen verstrekt kunnen worden. Te dien einde moet een verbandkist voortdurend ter beschikking van het personeel zijn;
3� het loon te betalen op de wijze, tijd en plaats zoals is overeengekomen;
4� de werknemer behoorlijk te huisvesten en gezond en voldoende voedsel te verstrekken, ingeval hij de verbintenis heeft aangegaan om hem kost en inwoning te verschaffen;
5� de werknemer de nodige tijd te geven om zijn geloofsplichten, alsmede zijn burgerlijke verplichtingen die uit de wet voortvloeien te vervullen;
6� de nodige zorg en aandacht te wijden aan het onthaal van de werknemers en van de jeugdige werknemers in het bijzonder;
7� als een goed huisvader te zorgen voor het arbeidsgereedschap dat aan de werknemer toebehoort alsmede voor de persoonlijke voorwerpen welke door deze laatste in bewaring moeten worden gegeven; in geen geval mag de werkgever dat arbeidsgereedschap of die persoonlijke voorwerpen weigeren terug te geven.
```

### employment-contracts-act-1978 p-cfbcf3cb7046b79a69839825 (context by lk-a5bb68c1-4028-4e89-96b0-b049cb98868c, lk-ac16d17a-5a40-4e3e-bf15-72269f4e045d)

```text
Art. 20bis.
<Opgeheven bij W 2022-10-07/09, art. 18, 105; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-45afdad22fd4bd8305d241e2 (context by lk-a5bb68c1-4028-4e89-96b0-b049cb98868c, lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73, lk-ec41c572-d5bc-4838-b92a-8226f2a8fd04, lk-f3301f6f-5024-499a-a2ca-7d4023749638, lk-fc92807d-2576-445a-a9fe-c919678c198a, lk-ff95a101-97b7-423b-ac4e-0a917e9acce0)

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

### employment-contracts-act-1978 p-7624e41109c28d34f01f6afb (cited by lk-a5bb68c1-4028-4e89-96b0-b049cb98868c, lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73, lk-ec41c572-d5bc-4838-b92a-8226f2a8fd04, lk-f3301f6f-5024-499a-a2ca-7d4023749638, lk-fc92807d-2576-445a-a9fe-c919678c198a, lk-ff95a101-97b7-423b-ac4e-0a917e9acce0)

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

### employment-contracts-act-1978 p-f347f80fa509adfc5c59ed7e (context by lk-a5bb68c1-4028-4e89-96b0-b049cb98868c, lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73, lk-ec41c572-d5bc-4838-b92a-8226f2a8fd04, lk-f3301f6f-5024-499a-a2ca-7d4023749638, lk-fc92807d-2576-445a-a9fe-c919678c198a, lk-ff95a101-97b7-423b-ac4e-0a917e9acce0)

```text
Inhoudstafel
TITEL I. _ DE ARBEIDSOVEREENKOMST IN HET ALGEMEEN.
HOOFDSTUK I. _ Algemene bepalingen.
```

### employment-contracts-act-1978 p-716c1f815dffb732a083133e (cited by lk-ac16d17a-5a40-4e3e-bf15-72269f4e045d)

```text
Art. 21. Bij het einde van de overeenkomst is de werkgever verplicht de werknemer (...) (alle sociale bescheiden en) een getuigschrift te overhandigen (, hetzij in papieren vorm, hetzij in elektronische vorm,) waarop enkel de begin- en de einddatum van de overeenkomst en de aard van de verrichte arbeid worden vermeld. <W 1985-07-18/33, art. 1, 011> <W 2007-06-03/81, art. 20, 068; Inwerkingtreding : 02-08-2007>
Dat getuigschrift mag geen enkel andere vermelding bevatten, tenzij op uitdrukkelijk verzoek van de werknemer.
```

### employment-contracts-act-1978 p-35f0a8a41e4a3be370ccacd2 (context by lk-ac16d17a-5a40-4e3e-bf15-72269f4e045d)

```text
Art. 21/1. [1 Bij het einde van de overeenkomst heeft de werknemer het recht om binnen de termijn van een maand vanaf de datum van be�indiging van de overeenkomst het gebruiksrecht terug te vragen van het mobiele nummer waarvan hijzelf voor het sluiten van de arbeidsovereenkomst het gebruiksrecht bezat, maar dat bij de aanvang of tijdens de uitvoering van de arbeidsovereenkomst werd overgedragen aan de werkgever. Om zijn recht te doen gelden, dient de werknemer zijn verzoek schriftelijk en met vermelding van de datum in te dienen. De werkgever kan de teruggave van het gebruiksrecht niet weigeren wanneer het verzoek conform de nadere voorwaarden is ingediend.]1
----------
(1)<Ingevoegd bij W 2023-12-18/08, art. 2, 115; Inwerkingtreding : 01-01-2024>
```

### employment-contracts-act-1978 p-843c0aaa7c8cd9222253362a (context by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
Art. 8. Wanneer werknemers, aangeworven onder de in de artikelen 2, 3, 4 en 5 gestelde voorwaarden, verplicht zijn, met het oog op de uitvoering van de overeengekomen arbeid, groepen of ploegen van werknemers te organiseren of te leiden, wordt van rechtswege vermoed dat zij handelen als gevolmachtigde van de werkgever in hun betrekkingen met de werknemers die de groepen of ploegen vormen.
Het tegenbewijs is niet toegelaten.
```

### employment-contracts-act-1978 p-2b08e756e6df44a641e37579 (cited by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
Art. 9. De arbeidsovereenkomst voor een bepaalde tijd of voor een duidelijk omschreven werk moet voor iedere werknemer afzonderlijk schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop de werknemer in dienst treedt.
Is er geen geschrift waaruit blijkt dat de arbeidsovereenkomst voor een bepaalde tijd of voor een duidelijk omschreven werk is gesloten, dan gelden voor deze arbeidsovereenkomst dezelfde voorwaarden als voor de arbeidsovereenkomsten voor onbepaalde tijd.
De schriftelijke vaststelling van een overeenkomst voor een bepaalde tijd of voor een duidelijk omschreven werk is niet vereist in de bedrijfstakken en voor de categorie�n van werknemers waarvoor die vorm van arbeidsovereenkomst toegestaan is ingevolge een collectieve arbeidsovereenkomst die door de Koning algemeen verbindend is verklaard.
```

### employment-contracts-act-1978 p-444497f8c536a59fe5c208af (context by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
Art. 10. Wanneer de partijen verscheidene opeenvolgende arbeidsovereenkomsten voor een bepaalde tijd hebben afgesloten zonder dat er een onderbreking is, toe te schrijven aan de werknemer, worden zij verondersteld een overeenkomst voor onbepaalde tijd te hebben aangegaan, behalve wanneer de werkgever het bewijs levert dat deze overeenkomsten gerechtvaardigd waren wegens de aard van het werk of wegens andere wettige redenen.
(De Koning kan de gevallen bepalen waarin de werkgever dit bewijs niet mag leveren.
De bepalingen van dit artikel zijn ook van toepassing op de overeenkomsten voor een duidelijk omschreven werk.) <W 1989-12-22/31, art. 188, 019; Inwerkingtreding : 09-01-1990>
```

### employment-contracts-act-1978 p-038e741e60ed092ad4665868 (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43, lk-c18c5e9e-272b-4bf7-8226-f8cbd3de1798)

```text
Art. 22bis.<Ingevoegd bij W 2006-12-27/32, art. 179; Inwerkingtreding : 07-01-2007> � 1. Onder scholingsbeding wordt verstaan het beding waarbij de werknemer, die gedurende de uitvoering van zijn arbeidsovereenkomst een vorming volgt op kosten van de werkgever, zich ertoe verbindt om aan deze laatste een gedeelte van de vormingskosten terug te betalen ingeval hij de onderneming verlaat voor het einde van de overeengekomen periode.
Bij collectieve arbeidsovereenkomst gesloten in het bevoegde paritair comit� en algemeen verbindend verklaard door de Koning kunnen bepaalde categorie�n van werknemers en/of vormingen worden uitgesloten van de toepassing van het scholingsbeding.
� 2. Op straffe van nietigheid moet het beding schriftelijk worden vastgesteld, voor elke werknemer afzonderlijk ten laatste op het moment waarop de door het betrokken beding beoogde vorming een aanvang neemt.
Het kan enkel worden bepaald in het kader van een arbeidsovereenkomst gesloten voor onbepaalde duur.
� 3. Het geschrift moet het volgende bevatten :
1� een omschrijving van de overeengekomen vorming, de duur van de vorming en de plaats waar de vorming zal doorgaan;
2� de kost van deze vorming of in het geval waarin de kost niet kan worden bepaald in zijn geheel, de kostenelementen die toelaten om de waarde te schatten van de vorming; de vergoeding verschuldigd aan de werknemer in het kader van de uitvoering van de arbeidsovereenkomst evenals verplaatsings- of verblijfskosten kunnen geen onderdeel vormen van de vormingskost;
3� de begindatum en de geldingsduur van het scholingsbeding vastgesteld overeenkomstig paragraaf 5. Indien de vorming aanleiding geeft tot het afleveren van een attest, valt de begindatum van de gelding van het scholingsbeding samen met de aflevering daarvan;
4� het terug te betalen bedrag van een gedeelte van de scholingskosten dat ten laste is genomen door de werkgever met betrekking tot dewelke de werknemer zich ertoe verbindt deze te betalen na afloop van de vorming, dit bedrag wordt op degressieve wijze uitgedrukt in functie van de geldingsduur van het scholingsbeding; dit bedrag mag niet hoger liggen dan de grenzen vastgesteld door paragraaf 5.
De Koning kan, op voorstel van het bevoegde paritair orgaan, voormelde bepalingen wijzigen of vervolledigen.
� 4. Het scholingsbeding wordt geacht onbestaande te zijn :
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

### employment-contracts-act-1978 p-a31121073cf382246b87969b (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43, lk-c18c5e9e-272b-4bf7-8226-f8cbd3de1798)

```text
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 32.254 EUR <VARIA 2012-10-23/04, art. M; Inwerkingtreding : 01-01-2013>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 32.886 EUR <VARIA 2013-10-25/01, art. M; Inwerkingtreding : 01-01-2014>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.203 EUR <VARIA 2014-12-09/01, art. M; Inwerkingtreding : 01-01-2015>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.221 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)
� 5. De geldingsduur van het scholingsbeding mag niet meer dan drie jaar bedragen en moet worden vastgesteld rekening houdend met de kost en de duur van de vorming.
Het bedrag van terugbetaling verschuldigd door de werknemer ingeval de duur overeengekomen in het scholingsbeding niet wordt gerespecteerd mag niet meer bedragen dan :
- 80 % van de vormingskost ingeval van vertrek van de werknemer voor 1/3 van de overeengekomen periode;
- 50 % van de vormingskost ingeval van vertrek van de werknemer tussen 1/3 en uiterlijk 2/3 van de overeengekomen periode;
- 20 % van de vormingskost ingeval van vertrek van de werknemer na 2/3 van de overeengekomen periode.
In elk geval mag dit bedrag nooit meer dan 30 % van het jaarlijks loon van de werknemer bedragen.
� 6. Het scholingsbeding heeft geen uitwerking wanneer een einde wordt gesteld aan de overeenkomst, hetzij [1 gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst]1, hetzij na deze periode door de werkgever zonder dringende reden, of door de werknemer omwille van een dringende reden.
Het scholingsbeding heeft geen uitwerking wanneer de arbeidsovereenkomst wordt be�indigd in het kader van een herstructurering zoals bedoeld door de wet van 23 december 2005 betreffende het generatiepact en zijn uitvoeringsbesluiten.
� 7. De werknemer blijft de bezitter van zijn diploma's of certificaten en moet beschikken over het origineel of een door de opleidingsinstantie gewaarmerkt afschrift of het scholingsbeding al dan niet uitwerking heeft.
[2 � 8. [4 De voorwaarden in paragraaf 4, eerste en derde gedachtestreepje, zijn niet van toepassing]4 indien het scholingsbeding betrekking heeft op een opleiding voor een beroep dat of een functie die voorkomt op de lijsten van knelpuntberoepen of moeilijk in te vullen functies van de Gewesten. De plaats van tewerkstelling bepaalt welke van deze lijsten van toepassing is.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad en na advies van de Nationale Arbeidsraad, een lijst opmaken die afwijkt van de lijsten zoals vermeld in het eerste lid.]2
[6 � 9. De opleidingen voorzien in artikel 21 van de wet van 7 oktober 2022 houdende gedeeltelijke omzetting van Richtlijn (EU) 2019/1152 van het Europees Parlement en van de Raad van 20 juni 2019 betreffende transparante en voorspelbare arbeidsvoorwaarden in de Europese Unie kunnen niet het voorwerp uitmaken van een scholingsbeding.]6
----------
(1)<W 2013-12-26/08, art. 13, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2018-10-14/15, art. 2, 091; Inwerkingtreding : 10-11-2018>
(3)<W 2019-04-07/06, art. 13, 094; Inwerkingtreding : 29-04-2019>
```

### employment-contracts-act-1978 p-94cb15ee6fa1a523e8d43bef (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
(4)<W 2019-04-07/06, art. 14, 094; Inwerkingtreding : 29-04-2019>
(5)<W 2022-05-08/02, art. 17, 103; Inwerkingtreding : 01-04-2022; Opheffing : 30-06-2022>
(6)<W 2022-10-07/09, art. 22, 105; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-f2fc1327a56c258ea13bdc39 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 23. (Van de werknemer mag een borgtocht alleen worden gevraagd overeenkomstig de bepalingen voorzien in een collectieve arbeidsovereenkomst, of, bij gebrek aan een dergelijke overeenkomst, in een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad en bij koninklijk besluit algemeen verbindend verklaard.) <W 1985-07-18/33, art. 2, 011>
Elke borgtocht, bestemd om de nakoming van de verplichtingen van de werknemer te waarborgen moet in bewaring worden gegeven bij de Nationale Bank van Belgi�, bij de Deposito- en Consignatiekas, bij de Algemene Spaar- en Lijfrentekas, bij het Gemeentekrediet van Belgi�, bij een bank of bij een private spaarkas beheerd volgens de bepalingen van het koninklijk besluit van 23 juni 1967.
De inbewaringgeving geschiedt op naam van de werknemer, met vermelding van de bestemming.
De werkgever geeft de borgtocht in bewaring binnen vijftien dagen na de datum, waarop zij door de werknemer is gestort of op zijn loon ingehouden.
Door het feit alleen van de inbewaringgeving verkrijgt de werkgever voor elke schuldvordering wegens de gehele of gedeeltelijke niet-nakoming van de verplichtingen van de werknemer een voorrecht op de borgtocht.
Het bedrag van de borgtocht kan alleen dan aan de werknemer terugbetaald of in handen van de werkgever gestort worden, wanneer partijen het eens zijn of een uittreksel uit een in kracht van gewijsde gegane rechterlijke beslissing wordt overgelegd.
De omvang van de borgtocht mag het bedrag van zes maanden loon niet overschrijden.
```

### employment-contracts-act-1978 p-a851ebcda6c7c46f0e521e57 (context by lk-c18c5e9e-272b-4bf7-8226-f8cbd3de1798)

```text
Art. 22. De werkgever is aansprakelijk voor het gebrekkig werk, te wijten aan de slechte hoedanigheid van de door hem geleverde grondstoffen, gegevens, gereedschappen of apparatuur.
```

### employment-contracts-act-1978 p-eca1716041c4fb19970a9bd4 (context by lk-c464def0-e706-4cdf-84d5-4f9ed4f34bc6)

```text
Art. 29.[1 In alle gevallen waarin de uitvoering van de arbeidsovereenkomst wordt geschorst en de werknemer recht heeft op uitkeringen wegens tijdelijke werkloosheid, met uitzondering van de schorsing van de uitvoering van de arbeidsovereenkomst wegens overmacht, heeft de werknemer waarvan het maandloon niet hoger is dan 4.000 euro, voor iedere dag die wordt gedekt door een tijdelijke werkloosheidsuitkering, recht op een toeslag van 5 euro, dit onverminderd de wettelijke of conventionele supplementen bedoeld in artikel 51, � 8, en artikel 77/4, � 7. De werknemer waarvan het maandloon hoger is dan 4.000 euro heeft recht op die toeslag van zodra hij in hetzelfde jaar bij dezelfde werkgever meer dan 26 dagen tijdelijke werkloosheid telt, [2 en dit voor elke dag gedekt door een tijdelijke werkloosheidsuitkering vanaf de 27e dag]2, de dagen tijdelijke werkloosheid wegens overmacht buiten beschouwing gelaten.
Het bedrag van de in het eerste lid bedoelde toeslag is gekoppeld aan de spilindex geldend op 1 januari 2024 en wordt verhoogd of verminderd overeenkomstig de bepalingen van de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de openbare schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmee rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld.
De werkgever is ertoe gehouden deze toeslag te betalen, tenzij de betaling daarvan door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst ten laste wordt gelegd van het Fonds voor Bestaanszekerheid.
[3 De werkgever is er niet toe gehouden deze toeslag te betalen indien de werknemer de toepassing geniet van een collectieve arbeidsovereenkomst die hem, in geval van tijdelijke werkloosheid, de betaling van een percentage van zijn loon waarborgt en alleen voor zover dit percentage de werknemer een bedrag waarborgt dat ten minste gelijkwaardig is aan datgene waarop hij krachtens het eerste lid recht zou hebben.]3]1
----------
(1)<W 2023-11-05/04, art. 21, 113; Inwerkingtreding : 01-01-2024>
(2)<W 2023-12-22/06, art. 100, 112; Inwerkingtreding : 01-01-2024>
(3)<W 2023-12-22/06, art. 101, 112; Inwerkingtreding : 01-01-2024>
```

### employment-contracts-act-1978 p-2b10fc13a6f64d1d363ca44e (cited by lk-c464def0-e706-4cdf-84d5-4f9ed4f34bc6)

```text
Art. 30.(� 1.) De werknemer heeft het recht om van het werk afwezig te zijn, met behoud van zijn normaal loon, ter gelegenheid van familiegebeurtenissen, voor de vervulling van staatsburgerlijke verplichtingen of van burgerlijke opdrachten en in geval van (verschijning voor het gerecht). <W 1985-07-18/33, art. 6, 011> <W 2001-08-10/59, art. 27, 047; Inwerkingtreding : 01-07-2002>
Om gerechtigd te zijn op het loon moet de werknemer de werkgever vooraf verwittigen; indien dit hem niet mogelijk is, moet hij de werkgever zo spoedig mogelijk verwittigen; hij moet het verlof gebruiken voor het doel waarvoor het is toegestaan.
Onverminderd gunstiger bepalingen van individuele of collectieve arbeidsovereenkomsten, bepaalt de Koning, na advies van de Nationale Arbeidsraad welke familiegebeurtenissen, staatsburgerlijke verplichtingen en burgerlijke opdrachten alsmede welke verschijningen voor het gerecht in aanmerking komen voor de toepassing van het eerste lid. Onder dezelfde voorwaarden stelt de Koning voor alle werknemers het aantal dagen vast gedurende welke de werknemer van het werk mag wegblijven met behoud van loon. Daarenboven kan Hij de vereisten inzake de regelmatige aanwezigheid vaststellen.
[� 2. [4 De werknemer heeft het recht om van het werk afwezig te zijn, ter gelegenheid van de geboorte van een kind waarvan de afstamming langs zijn zijde vaststaat, gedurende vijftien dagen, door hem te kiezen binnen vier maanden te rekenen vanaf de dag van de bevalling.
Het recht op vijftien dagen geboorteverlof, zoals bedoeld in het eerste lid, wordt opgetrokken tot twintig dagen voor de geboortes die plaatsvinden vanaf 1 januari 2023.]4
[1 Bij ontstentenis van een werknemer bedoeld in het [3 eerste lid]3, komt datzelfde recht toe aan de werknemer die op het ogenblik van geboorte :
1� [4 ...]4
2� wettelijk samenwoont met diegene ten aanzien van wie de afstamming vaststaat en bij wie het kind zijn hoofdverblijfplaats heeft, en niet is verbonden door een band van bloedverwantschap die leidt tot een huwelijksverbod waarvoor de Koning geen ontheffing kan verlenen;
3� sedert een onafgebroken periode van drie jaar voorafgaand aan de geboorte op permanente en affectieve wijze samenwoont met diegene ten aanzien van wie de afstamming vaststaat en bij wie het kind zijn hoofdverblijfplaats heeft, en niet is verbonden door een band van bloedverwantschap die leidt tot een huwelijksverbod waarvoor de Koning geen ontheffing kan verlenen. Het bewijs van samenwoning en hoofdverblijf wordt geleverd aan de hand van een uittreksel uit het bevolkingsregister. [4 De voorwaarde onder 2� en 3� inzake de hoofdverblijfplaats van het kind is niet van toepassing wanneer het kind levenloos wordt geboren.]4
Slechts ��n werknemer heeft het recht op [4 geboorteverlof]4, zoals bedoeld in het vorige lid, ter gelegenheid van de geboorte van eenzelfde kind. De werknemers, die recht op [4 geboorteverlof]4 openen door het [3 derde lid]3 respectievelijk [4 ...]4 2� en 3�, hebben achtereenvolgens voorrang op elkaar.
Het recht op moederschapsverlof, zoals bedoeld in artikel 39 van de arbeidswet van 16 maart 1971, sluit, in voorkomend geval, voor een zelfde ouder het recht op [4 geboorteverlof]4 uit, dat wordt geopend door de vorige leden.
Het recht op [4 geboorteverlof]4, dat wordt geopend door het [3 derde lid]3, wordt, in voorkomend geval, in mindering gebracht van het recht op adoptieverlof, zoals bedoeld in artikel 30ter. Het brengt in voorkomend geval, evenmin andere burgerlijke, sociale of economische rechten met zich mee.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels inzake de toekenning van [4 geboorteverlof]4, bij voldoen aan de voorwaarden zoals omschreven in het [3 derde lid]3.]1
Gedurende de eerste drie dagen afwezigheid geniet de werknemer het behoud van zijn loon. <W 2008-12-22/32, art. 131, 069; Inwerkingtreding : 01-04-2009; zie ook art. 135>
Gedurende de volgende [4 twaalf dagen]4 [3 en de bijkomende dagen als bedoeld in het tweede lid, [4 ...]4]3 geniet de werknemer een uitkering waarvan het bedrag wordt bepaald door de Koning en die hem wordt uitbetaald in het raam van de verzekering voor geneeskundige verzorging en uitkeringen.] <W 2001-08-10/59, art. 27, 047; Inwerkingtreding : 01-07-2002>
� 3. (oude � 3) (...) <W 2004-07-09/30, art. 292, 058; Inwerkingtreding : 25-07-2004>
(� 3. (oude � 4) De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, (nadere regels vastleggen) inzake toepassing van het in (� 2) bedoelde recht ten aanzien van bepaalde werknemers die niet worden tewerkgesteld in een arbeidsregeling gespreid over 5 dagen per week. In dit geval kan de Koning de bepaling van artikel 4, � 2 van de wet van 17 maart 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen niet toepasselijk verklaren. <Erratum, zie B.St. 04.10.2002, p. 45091>) <W 2002-08-02/45, art. 95, 054 Inwerkingtreding : 29-08-2002> <W 2004-07-09/30, art. 292, 058; Inwerkingtreding : 25-07-2004>
[4 � 3/1. De werknemer die gebruik wenst te maken van het recht op geboorteverlof, zoals bedoeld in paragraaf 2, stelt zijn werkgever hier vooraf van in kennis.]4
[2 � 4. De werkgever stelt geen handelingen die ertoe strekken eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer die gebruik maakt van zijn recht op [4 geboorteverlof]4, gedurende een periode die ingaat op het ogenblik [4 van de kennisgeving aan de werkgever en uiterlijk op de eerste dag van het geboorteverlof en eindigt vijf maanden te rekenen vanaf de dag van de bevalling]4, behalve om redenen die vreemd zijn aan de opname van het [4 geboorteverlof]4.
De werkgever levert het bewijs dat zulke redenen voorhanden zijn. [4 Op verzoek van de werknemer stelt de werkgever hem er schriftelijk van in kennis.]4
```

### employment-contracts-act-1978 p-32c9c58e199dddc19d845599 (context by lk-c464def0-e706-4cdf-84d5-4f9ed4f34bc6)

```text
Zo de ingeroepen reden tot staving van het ontslag niet beantwoordt aan het bepaalde in het eerste lid of bij ontstentenis van reden, betaalt de werkgever aan de werknemer een forfaitaire vergoeding gelijk aan het [4 brutoloon voor zes maanden]4, onverminderd de vergoedingen verschuldigd in geval van verbreking van de arbeidsovereenkomst.
Deze vergoeding wordt evenwel niet samen genoten met andere vergoedingen die zijn bepaald in het kader van een bijzondere beschermingsprocedure tegen ontslag.]2
[4 Voor de toepassing van deze paragraaf wordt gelijkgesteld met een ontslag door de werkgever tijdens de periode van bescherming zoals bedoeld in het eerste lid, elke handeling van de werkgever na afloop van deze periode die ertoe strekt eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer en waarvoor tijdens deze periode enige voorbereiding werd getroffen. Onder het treffen van enige voorbereiding wordt eveneens begrepen, het nemen van de ontslagbeslissing.]4
[4 � 5. Wanneer de werknemer wiens werkgever op de hoogte is van de geboorte van een kind voor wie de werknemer gerechtigd is op geboorteverlof als bedoeld in paragraaf 2, zijn arbeidsovereenkomst voor uitvoering van tijdelijke arbeid of zijn arbeidsovereenkomst voor een bepaalde tijd niet hernieuwd ziet, wordt deze niet-hernieuwing geacht verband te houden met de geboorte van het kind.
Op verzoek van de werknemer stelt de werkgever hem schriftelijk in kennis van de redenen voor de niet-hernieuwing. De werkgever dient te bewijzen dat de niet-hernieuwing van de betrokken arbeidsovereenkomst vreemd is aan de geboorte van het kind.
Zo de ingeroepen reden tot staving van de niet-hernieuwing van de betrokken arbeidsovereenkomst niet vreemd is aan de geboorte van het kind, of bij ontstentenis van reden, zal de werkgever aan de werknemer een forfaitaire vergoeding betalen die gelijk is aan het brutoloon voor drie maanden.
Voor de toepassing van deze paragraaf wordt de gebruiker van een uitzendkracht beschouwd als de werkgever.]4
----------
(1)<W 2011-04-13/09, art. 5, 072; Inwerkingtreding : 20-05-2011>
(2)<W 2011-06-11/17, art. 2, 074; Inwerkingtreding : 30-07-2011>
(3)<W 2020-12-20/09, art. 63, 098; Inwerkingtreding : 01-01-2021>
(4)<W 2022-10-07/08, art. 6, 104; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-39e2e9df92a433190e7978c6 (context by lk-dc990591-30f9-409d-8015-ea42ce9b4218)

```text
Art. 11quater. [1 Onverminderd de artikelen 10, 10bis en 11ter, en onverminderd artikel 104 van de Herstelwet van 22 januari 1985 houdende sociale bepalingen, mag de totale duur van de opeenvolging van ��n of meerdere arbeidsovereenkomsten voor een bepaalde tijd of voor een duidelijk omschreven werk en ��n of meerdere vervangingsovereenkomsten zonder dat er een onderbreking is, toe te schrijven aan de werknemer, niet langer zijn dan twee jaar. Wordt deze duur overschreden, dan gelden voor die overeenkomst dezelfde voorwaarden als voor de overeenkomst voor onbepaalde tijd.
Voor de toepassing van het eerste lid wordt eenmalig buiten beschouwing gelaten, de vervangingsovereenkomst die volgt op verschillende opeenvolgende arbeidsovereenkomsten voor een bepaalde tijd of voor een duidelijk omschreven werk die gerechtvaardigd zijn wegens de aard van het werk of wegens andere wettige redenen zoals bedoeld in artikel 10, zonder dat evenwel de totale duur van deze opeenvolging van overeenkomsten langer mag zijn dan drie jaar.]1
----------
(1)<Ingevoegd bij W 2023-03-20/08, art. 2, 111; Inwerkingtreding : 08-05-2023>
```

### employment-contracts-act-1978 p-f1402f477e596ee006c5045d (cited by lk-dc990591-30f9-409d-8015-ea42ce9b4218)

```text
Art. 12.Bij ontstentenis van een geschrift, is het getuigenbewijs toegelaten ongeacht de waarde van het geschil.
[1 Het document of de documenten bedoeld in artikel 4 van de wet van 7 oktober 2022 houdende gedeeltelijke omzetting van Richtlijn (EU) 2019/1152 van het Europees Parlement en van de Raad van 20 juni 2019 betreffende transparante en voorspelbare arbeidsvoorwaarden in de Europese Unie kunnen niet dienen als bewijs voor het bestaan van andere arbeidsvoorwaarden dan die welke zijn voorzien in de arbeidsovereenkomst gesloten tussen de werkgever en de werknemer.]1
----------
(1)<W 2022-10-07/09, art. 9, 105; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-e900bc22f5372b9d493768e1 (context by lk-dc990591-30f9-409d-8015-ea42ce9b4218)

```text
Art. 13. De werknemers en hun werkgevers mogen zich niet vooraf verbinden geschillen die uit de overeenkomst kunnen ontstaan, aan scheidsrechters voor te leggen.
```

### employment-contracts-act-1978 p-de9dc74577365114457ab1a0 (context by lk-e53ded3a-6476-4e41-b038-181dc63802c4)

```text
Art. 126. <W 1995-03-21/32, art. 3, 034; Inwerkingtreding : 01-05-1995> (Wanneer er geen geschrift is overeenkomstig de bepalingen van de artikelen 123 en 124, of geen mededeling van de gegevens zoals door de Koning bepaald krachtens artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, aan de instelling, die belast is met de inning van de sociale zekerheidsbijdragen, overeenkomstig de door de Koning bepaalde nadere regelen, dan kunnen de overeenkomsten voor een tewerkstelling welke bij deze wet is bedoeld, door de studenten te allen tijde worden be�indigd zonder naleving van een opzeggingstermijn en zonder vergoeding.) <W 2002-02-21/39, art. 4, 052; Inwerkingtreding : onbepaald >
Wanneer er geen geschrift is overeenkomstig de bepalingen van artikel 123, of wanneer in het opgestelde geschrift de vermeldingen ontbreken inzake de datum van het begin en van het einde van de uitvoering van de overeenkomst, het werkrooster of inzake de verwijzing naar het toepasselijke werkrooster in het arbeidsreglement, dan gelden voor de werkgever inzake deze overeenkomst dezelfde voorwaarden als voor de arbeidsovereenkomst voor onbepaalde tijd.
Het vorige lid is niet van toepassing wanneer de werkgever kan bewijzen dat het ontbreken van de vermelding van het werkrooster of van de verwijzing naar het toepasselijk werkrooster in het arbeidsreglement de student geen enkele schade berokkent.
```

### employment-contracts-act-1978 p-c275dc6a28bdc368696469ea (cited by lk-e53ded3a-6476-4e41-b038-181dc63802c4)

```text
Art. 127.[1 De eerste drie arbeidsdagen worden als proeftijd beschouwd. Tot bij het verstrijken van die tijdsduur mag ieder van de partijen de overeenkomst be�indigen, zonder opzegging noch vergoeding.]1
[2 Wanneer een student via opeenvolgende arbeidsovereenkomsten voor tewerkstelling van studenten in dezelfde functie wordt tewerkgesteld, zijn opeenvolgende proefperiodes verboden.]2
----------
(1)<W 2013-12-26/08, art. 22, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2022-10-07/09, art. 25, 105; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-c86ff20ac22c38d41a6b4147 (context by lk-e53ded3a-6476-4e41-b038-181dc63802c4)

```text
Art. 128. De werkgever moet aan de inwonende student die arbeidsongeschikt is, een behoorlijke huisvesting en passende verzorging verstrekken, zolang zulks nodig is.
De kosten van dokter, chirurg, apotheker en ziekenhuisverpleging komen niet ten laste van de werkgever, onverminderd de bepalingen van de wetgeving op de arbeidsongevallen.
Indien de student hierom vraagt, is de werkgever gehouden bij ziekte of ongeval van de student de door deze aangewezen persoon daarvan in kennis te stellen; indien de student een niet-ontvoogde minderjarige is, moet de werkgever de persoon verwittigen die de student gewoonlijk onder zijn hoede heeft.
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

### employment-contracts-act-1978 p-8fe4466eb53fb568518d1c74 (context by lk-ec41c572-d5bc-4838-b92a-8226f2a8fd04)

```text
Art. 15ter. [1 De schuldvorderingen van de aan boord van een schip tewerkgestelde werknemer die voortvloeien uit de arbeidsovereenkomst zijn op het schip bevoorrecht onder de voorwaarden bepaald in hoofdstuk 5 van titel 2 van boek 2 van het Belgisch Scheepvaartwetboek.]1
----------
(1)<Ingevoegd bij W 2019-05-08/14, art. 76, 097; Inwerkingtreding : 01-09-2020>
HOOFDSTUK II. _ Verplichtingen der partijen.
```

### employment-contracts-act-1978 p-b0ad2db6e5d8a0cebf925fca (cited by lk-ec41c572-d5bc-4838-b92a-8226f2a8fd04, lk-f412646f-964f-4f50-bfb7-511af6a0f6c9)

```text
Art. 16. Werkgever en werknemer zijn elkander eerbied en achting verschuldigd.
Gedurende de uitvoering van de overeenkomst moeten zij de welvoeglijkheid en de goede zeden in acht nemen en doen in acht nemen.
```

### employment-contracts-act-1978 p-8c81ac5a2bc15b9ad8c438b6 (cited by lk-ec41c572-d5bc-4838-b92a-8226f2a8fd04, lk-f412646f-964f-4f50-bfb7-511af6a0f6c9)

```text
Art. 17.De werknemer is verplicht :
1� zijn werk zorgvuldig, eerlijk en nauwkeurig te verrichten, op tijd, plaats en wijze zoals is overeengekomen;
2� te handelen volgens de bevelen en de instructies die hem worden gegeven door de werkgever, zijn lasthebbers of zijn aangestelden met het oog op de uitvoering van de overeenkomst;
3� [1 zowel gedurende de overeenkomst als na het be�indigen daarvan, zich ervan te onthouden:
a) een bedrijfsgeheim in de zin van artikel I.17/1, 1�, van het Wetboek van economisch recht, waarvan hij in de uitoefening van zijn beroepsarbeid kennis kan krijgen, op onrechtmatige wijze te verkrijgen, te gebruiken of openbaar te maken in de zin van artikel XI.332/4 van hetzelfde Wetboek, alsook geheimen in verband met persoonlijke of vertrouwelijke aangelegenheden, waarvan hij in de uitoefening van zijn beroepsarbeid kennis kan hebben, bekend te maken;
b) daden van oneerlijke concurrentie te verrichten of daaraan mede te werken;]1
4� zich te onthouden van al wat schade kan berokkenen hetzij aan zijn eigen veiligheid, hetzij aan die van zijn medearbeiders, van zijn werkgever, of van derden;
5� het hem toevertrouwde arbeidsgereedschap en de ongebruikte grondstoffen in goede staat aan de werkgever terug te geven.
----------
(1)<W 2018-07-30/18, art. 43, 089; Inwerkingtreding : 24-08-2018>
```

### employment-contracts-act-1978 p-80a6efc2a312b2e2dc3efff5 (context by lk-f3301f6f-5024-499a-a2ca-7d4023749638)

```text
Art. 120. Deze titel regelt de tewerkstelling van studenten die tegen loon arbeid verrichten onder het gezag van een werkgever.
```

### employment-contracts-act-1978 p-aac0d29a697e9e01706c77e5 (cited by lk-f3301f6f-5024-499a-a2ca-7d4023749638)

```text
Art. 121. Niettegenstaande elke uitdrukkelijke bepaling, wordt de overeenkomst die tussen een werkgever en een student is gesloten, welke benaming daaraan ook is gegeven, vermoed een arbeidsovereenkomst te zijn, tenzij het tegendeel wordt bewezen. Naargelang van het gevalbetreft het een arbeidsovereenkomst voor werklieden, arbeidsovereenkomst voor bedienden, een arbeidsovereenkomst voor handelsvertegenwoordigers of een arbeidsovereenkomst voor dienstboden, zoals die door deze wet zijn geregeld.
```

### employment-contracts-act-1978 p-68b0e3a6a809e35a3f9f86e6 (context by lk-f3301f6f-5024-499a-a2ca-7d4023749638, lk-ff95a101-97b7-423b-ac4e-0a917e9acce0)

```text
Art. 122. De Koning kan, op voorstel van de bevoegde paritaire comit�s en na advies van de Nationale Arbeidsraad of, bij ontstentenis van voorstellen van paritaire comit�s, op voorstel van de Nationale Arbeidsraad, sommige categorie�n studenten, hetzij zonder meer, hetzij mits bepaalde regelen uit het toepassingsgebied van deze wet sluiten.
```

### employment-contracts-act-1978 p-eb7fcbc704b29d2f528c793a (context by lk-f412646f-964f-4f50-bfb7-511af6a0f6c9)

```text
Art. 18.Ingeval de werknemer bij de uitvoering van zijn overeenkomst de werkgever of derden schade berokkent, is hij enkel aansprakelijk voor zijn bedrog en zijn zware schuld.
Voor lichte schuld is hij enkel aansprakelijk als die bij hem eerder gewoonlijk dan toevallig voorkomt.
Op straffe van nietigheid mag niet worden afgeweken van de bij het eerste en het tweede lid vastgestelde aansprakelijkheid, tenzij, en alleen wat de aansprakelijkheid tegenover de werkgever betreft, bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
De werkgever kan de vergoedingen en de schadeloosstellingen die hem krachtens dit artikel verschuldigd zijn en die na de feiten met de werknemer zijn overeengekomen of door de rechter vastgesteld, op het loon inhouden in de voorwaarden als bepaald bij artikel 23 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers.
[1 Een melding of openbaarmaking, overeenkomstig de wet van 20 december 2022 betreffende de meldingskanalen en de bescherming van de melders van integriteitsschendingen in de federale overheidsinstanties en bij de ge�ntegreerde politie, vormt geen zware schuld, noch bedrog, noch gewoonlijke lichte schuld waarvoor de werknemer burgerlijk aansprakelijk kan worden gesteld, dit ongeacht de motivering van de werknemer.]1
[2 Een melding of openbaarmaking overeenkomstig de wet van 28 november 2022 betreffende de bescherming van melders van inbreuken op het Unie- of nationale recht vastgesteld binnen een juridische entiteit in de private sector maakt geen zware schuld, noch bedrog, noch gewoonlijke lichte schuld uit waarvoor de werknemer burgerlijk aansprakelijk kan worden gesteld, dit ongeacht de motivering van de werknemer.]2
----------
(1)<W 2022-12-08/09, art. 68, 108; Inwerkingtreding : 02-01-2023>
(2)<W 2022-11-28/02, art. 35, 110; Inwerkingtreding : 15-02-2023>
```

### employment-contracts-act-1978 p-1b253d1764db47c90e70bbce (context by lk-f7cb768c-bbd0-4c04-a624-bc6afec56219)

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

### employment-contracts-act-1978 p-1480a7883b2375ca735b67a7 (cited by lk-f7cb768c-bbd0-4c04-a624-bc6afec56219)

```text
Art. 51bis. <KB225 1983-12-07/32, art. 16, 005> De uitvoering van de arbeidsovereenkomst kan bij toepassing van de artikelen 49, 50 en 51 maar worden geschorst, wanneer de werknemer al zijn volledige dagen inhaalrust waarop hij recht heeft ingevolge de artikelen 16 en 26bis van de Arbeidswet van 16 maart 1971 (, de artikelen 7, � 3 en 8, � 3 van de wet van 14 december 2000 tot vaststelling van sommige aspecten van de organisatie van de arbeidstijd in de openbare sector) en artikel 11 van de wet van 4 januari 1974 betreffende de feestdagen reeds heeft toegekend gekregen. <W 2003-04-22/40, art. 3, 056; Inwerkingtreding : 13-05-2003>
(De in het eerste lid bedoelde schorsing moet eveneens worden verdaagd zolang, in geval van toepassing van artikel 20bis van de arbeidswet van 16 maart 1971, de prestaties van de werknemer de gemiddelde wekelijkse arbeidsduur over de periode die de schorsing van de uitvoering van de arbeidsovereenkomst voorafgaat, overschrijden.
De werkgever mag volledige rustdagen toekennen om deze gemiddelde wekelijkse arbeidsduur na te leven.) <W 1985-01-22/30, art. 61, 009>
```

### employment-contracts-act-1978 p-9de24ea6979143c8b227761a (context by lk-f7cb768c-bbd0-4c04-a624-bc6afec56219)

```text
Art. 51ter. [1 De Koning bepaalt de vorm en de inhoud van het opleidingsplan bedoeld in de artikelen 49, � 2, tweede lid, 50, vierde lid, en 51, � 3quater, tweede lid, evenals de nadere regelen van de bewaring of de verzending ervan aan de Rijksdienst voor Arbeidsvoorziening.
De Koning bepaalt het type van opleidingen die moeten verleend worden in uitvoering van het opleidingsplan.]1
----------
(1)<Ingevoegd bij W 2012-12-27/06, art. 48, 077; Inwerkingtreding : onbepaald >
```

### employment-contracts-act-1978 p-93573d772f2e6fac88e0339b (context by lk-fc92807d-2576-445a-a9fe-c919678c198a)

```text
Art. 48.
<Opgeheven bij W 2013-12-26/08, art. 28, 080; Inwerkingtreding : 01-01-2014>
HOOFDSTUK II. _ Loonregeling bij schorsing van de uitvoering van de overeenkomst.
```

### employment-contracts-act-1978 p-8be670a9a4bfd16086a6af7f (cited by lk-fc92807d-2576-445a-a9fe-c919678c198a)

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

### employment-contracts-act-1978 p-14098c14dd502a9c0e98ccc2 (context by lk-fc92807d-2576-445a-a9fe-c919678c198a)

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

### employment-contracts-act-1978 p-107ace6e3c66c1f716109fd1 (context by lk-fc92807d-2576-445a-a9fe-c919678c198a)

```text
Art. 46bis. <W 1985-07-17/41, art. 8, 010> De bepalingen van dit hoofdstuk zijn ook toepasselijk op de andere minderjarige werknemers dan die welke in deze wet beoogd zijn.
TITEL II. _ DE ARBEIDSOVEREENKOMST VOOR WERKLIEDEN.
HOOFDSTUK I. _ Algemene bepalingen.
```

### employment-contracts-act-1978 p-c07aba28dc0d33e9d4439f3f (cited by lk-fc92807d-2576-445a-a9fe-c919678c198a)

```text
Art. 47. De bepalingen van deze titel gelden voor de arbeidsovereenkomst voor werklieden.
```

### employment-contracts-act-1978 p-13de1ec00a8c82ac093a302b (cited by lk-fc92807d-2576-445a-a9fe-c919678c198a)

```text
Artikel 1.Deze wet regelt de arbeidsovereenkomsten voor werklieden, bedienden, handelsvertegenwoordigers en dienstboden.
Zij is ook van toepassing op de bij het eerste lid bedoelde werknemers, tewerkgesteld door het Rijk, de provincies, de agglomeraties, de federaties van gemeenten, de gemeenten, de openbare instellingen welke eronder ressorteren, de instellingen van openbaar nut en de door het Rijk gesubsidieerde inrichtingen van het vrij onderwijs, en wier toestand niet statutair geregeld is.
[2 Zij is niet van toepassing op de personen die onder de toepassing vallen van de wet van 24 december 2020 betreffende het verenigingswerk, voor zover is voldaan aan de voorwaarden van artikel 42 van voormelde wet.]2
----------
(1)<W 2018-07-18/03, art. 28, 088; Inwerkingtreding : 20-02-2018>
(2)<W 2020-12-24/08, art. 44, 099; Inwerkingtreding : 01-01-2021>
```

### employment-contracts-act-1978 p-1d0dee33366a42aeb74f36e9 (cited by lk-fc92807d-2576-445a-a9fe-c919678c198a)

```text
Art. 2. De arbeidsovereenkomst voor werklieden is de overeenkomst waarbij een werknemer, de werkman, zich verbindt, tegen loon, onder gezag (...) van een werkgever in hoofdzaak handarbeid te verrichten. <W 1985-07-17/41, art. 1, 010>
```

### employment-contracts-act-1978 p-072283fca7ba285c0ad65af6 (context by lk-fc92807d-2576-445a-a9fe-c919678c198a)

```text
Art. 2bis.<Ingevoegd bij W 2001-05-22/33, art. 34; Inwerkingtreding : 29-12-2001, met dien verstande dat de eerste verdeelbare winst deze is van het boekjaar met afsluitdatum ten vroegste op 31 december 2001> Voor de toepassing van deze wet, moeten niet als loon worden beschouwd : de uitkeringen in speci�n of in aandelen, of deelbewijzen die aan de werknemers, overeenkomstig de toepassing van de wet van 22 mei 2001 [1 betreffende de werknemersparticipatie in het kapitaal van de vennootschappen en tot instelling van een winstpremie voor de werknemers]1, worden toegekend.
----------
(1)<W 2018-12-14/02, art. 11, 093; Inwerkingtreding : 01-01-2018>
```

### employment-contracts-act-1978 p-48eab8d35c32d2956da2dc21 (context by lk-fc92807d-2576-445a-a9fe-c919678c198a)

```text
Tekst
TITEL I. _ DE ARBEIDSOVEREENKOMST IN HET ALGEMEEN.
HOOFDSTUK I. _ Algemene bepalingen.
```

### employment-contracts-act-1978 p-2f037d3b3e6ba41e0e443398 (cited by lk-ff95a101-97b7-423b-ac4e-0a917e9acce0)

```text
Art. 123. De overeenkomst voor een tewerkstelling van studenten welke onder de toepassing van deze titel valt, moet voor ieder student afzonderlijk schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop hij in dienst treedt.
```

### employment-contracts-act-1978 p-5ad197333388febbdcc13622 (cited by lk-ff95a101-97b7-423b-ac4e-0a917e9acce0)

```text
Art. 124.Het in artikel 123 bedoelde geschrift moet vermelden :
1� de identiteit, de geboortedatum, de woonplaats en eventueel de verblijfplaats van de partijen;
2� de datum van het begin en het einde van de uitvoering van de overeenkomst;
3� de plaats van de uitvoering van de overeenkomst;
(4� een beknopte beschrijving van de uit te oefenen functie of functies;) <W 1995-03-21/32, art. 1, 034; Inwerkingtreding : 01-05-1995>
(5�) de arbeidsduur per dag en per week;
(6�) de toepasselijkheid van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers;
(7�) het overeengekomen loon, en ingeval dit niet vooraf kan vastgesteld worden, de wijze en de basis van berekening van het loon;
(8�) het tijdstip waarop het loon wordt uitbetaald;
(9�) [2 ...]2
(10�) de plaats van huisvesting wanneer de werkgever er zich toe verbonden heeft de student te huisvesten;
(11�) het bevoegde paritair comit�.
(12� de aanvang en het einde van de gewone arbeidsdag, het tijdstip en de duur van de rusttijden, de dagen van regelmatige onderbreking van de arbeid;
13� de plaats waar en de manier waarop de persoon te bereiken is, die overeenkomstig het Algemeen Reglement voor de Arbeidsbescherming is aangewezen om de eerste hulp te verlenen;
14� de plaats waar de bij hetzelfde reglement vereiste verbandkist zich bevindt;
15� in voorkomend geval, de namen en contactmogelijkheden van de werknemersvertegenwoordigers in de ondernemingsraad;
16� in voorkomend geval, de namen en de contactmogelijkheden van de werknemersvertegenwoordigers in het comit� [1 voor preventie en bescherming op het werk]1;
17� in voorkomend geval, de namen en contactmogelijkheden van de leden van de vakbondsafvaardiging;
18� het adres en het telefoonnummer van de bedrijfs- of interbedrijfsgeneeskundige dienst;
19� het adres en het telefoonnummer van de Inspectie van de sociale wetten van het district waarin de student wordt tewerkgesteld;
```

### employment-contracts-act-1978 p-b5b566e37a26b625bfd37818 (cited by lk-ff95a101-97b7-423b-ac4e-0a917e9acce0)

```text
[3 20� de duur en de nadere regels betreffende de proeftijd.]3
Wanneer de in de nummers 12� tot 19� bedoelde vermeldingen voorkomen in het arbeidsreglement, volstaat het in het in artikel 123 bedoelde geschrift uitdrukkelijk daarnaar te verwijzen.) <W 1995-03-21/32, art. 1, 034; Inwerkingtreding : 01-05-1995>
----------
(1)<W 2013-12-26/08, art. 21, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2013-12-26/08, art. 59, 080; Inwerkingtreding : 01-01-2014>
(3)<W 2022-10-07/09, art. 10, 105; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-07d92cd5d30ad2ceba99e8f4 (context by lk-ff95a101-97b7-423b-ac4e-0a917e9acce0)

```text
Art. 125. (Een afschrift van de in artikel 123 bedoelde overeenkomst wordt binnen zeven dagen, volgend op het begin van de uitvoering van de overeenkomst, door de werkgever meegedeeld aan de door de Koning aangewezen ambtenaar, samen met het afschrift van het bewijsschrift van ontvangst door de student van het arbeidsreglement bedoeld in artikel 15 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.) <W 1995-03-21/32, art. 2, 034; Inwerkingtreding : 01-05-1995>
Na advies van het bevoegde paritair comit� kan de Koning bijzondere modaliteiten vaststellen voor de mededeling van het afschrift van de overeenkomst.
(De werkgever die de gegevens zoals door de Koning bepaald krachtens artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, heeft medegedeeld aan de instelling, die belast is met de inning van de sociale zekerheidsbijdragen, overeenkomstig de door de Koning bepaalde nadere regelen, is vrijgesteld van de verplichting tot het meedelen aan de overeenkomstig het eerste lid door de Koning aangewezen ambtenaar van de afschriften bedoeld in hetzelfde lid.) <W 2002-02-21/39, art. 2, 051; Inwerkingtreding : 01-10-2001>
```

### flemish-dabm-decree-1995 p-1d7c8baa63ed9f7ada6a20f2 (context by lk-77734de2-92af-49e6-aedd-deb219a641f5)

```text
ART 9.4.1. (vanaf 2026-12-11)
In geval van een schending van artikel 9.2.1, 9.3.2 of 9.3.3 van dit decreet of de bepalingen in de besluiten die hieraan uitvoering geven, kunnen natuurlijke personen die hierdoor gezondheidsschade lijden, hiervoor een schadevergoeding vorderen overeenkomstig het buitencontractuele aansprakelijkheidsrecht. De verjaringstermijnen, vermeld in artikel 2262bis, §1, tweede en derde lid, van het oud Burgerlijk Wetboek zijn hierop van toepassing, met dien verstande dat deze termijnen niet beginnen te lopen voordat de schending werd beëindigd en de natuurlijke personen die de schadevergoeding vorderen, weten, of redelijkerwijs behoren te weten, dat ze schade hebben geleden als gevolg van de schending, vermeld in dit artikel.
```

### flemish-dabm-decree-1995 p-e8b01becaf2553d9287108a7 (cited by lk-77734de2-92af-49e6-aedd-deb219a641f5)

```text
ART 9.5.1. (vanaf 2026-12-11)
In afwijking van de regels bepaald in titel XVI, legt het VEKA, vermeld in artikel 8.1.2, 18°/1, aan de erkende technicus een administratieve geldboete op wegens het niet naleven van de meldingsplichten inzake de keuring en het onderhoud van een centraal stooktoestel. Deze administratieve geldboete bedraagt minimaal 500 euro en maximaal 10.000 euro.
```

### flemish-dabm-decree-1995 p-f9fbb0d354857f43ed9384a5 (context by lk-77734de2-92af-49e6-aedd-deb219a641f5)

```text
ART. 15.11.1. (vanaf 2027-05-01)
De bevoegde instantie brengt vijfjaarlijks, vanaf de datum van inwerkingtreding van deze titel, rapport uit aan de Vlaamse Regering over de toepassing van deze titel.
Dit rapport omvat minstens de volgende informatie :
1° de genomen maatregelen ter bevordering van het gebruik van instrumenten van financiële zekerheid en de resultaten ervan;
2° de gevallen van milieuschade, het type van milieuschade, de data waarop de milieuschade is ontstaan of aan het licht is gekomen;
3° de resultaten van de herstelprocessen;
4° de uitkomsten van de beroepsprocedures;
5° de raming van de extra administratieve kosten die jaarlijks door de overheid moeten worden gedragen;
6° de evaluatie van de verweermiddelen vermeld in artikelen 15.5.1 tot en met 15.5.6, in het bijzonder wat betreft de toepassing van de stand van de wetenschappelijke en technologische kennis;
7° de niet-toepassing van de procedure voor de verzoeken om maatregelen op gevallen van onmiddellijke dreiging van milieuschade.
De Vlaamse Regering kan nadere regels terzake bepalen.
```

### flemish-dabm-decree-1995 p-2c8785fde196dba4f47142bd (context by lk-8b3dc49e-d8e9-4854-bd0e-5cb076d51b8d)

```text
§ 2. Een milieubeleidsovereenkomst doet geen afbreuk aan de bevoegdheid van andere overheden dan het Gewest.
```

### flemish-dabm-decree-1995 p-71f7f6df70b2203e6550cf65 (cited by lk-8b3dc49e-d8e9-4854-bd0e-5cb076d51b8d)

```text
ART. 6.1.4. (vanaf 2013-01-01)
Een milieubeleidsovereenkomst is verbindend voor de partijen. Naargelang van wat bepaald is in de overeenkomst, is ze tevens verbindend voor al de leden van de organisatie of voor een in het algemeen omschreven groep ervan.
De ondernemingen die na het sluiten van de overeenkomst tot de organisatie toetreden, worden van rechtswege verbonden. De leden van een verbonden organisatie kunnen zich niet aan hun verbintenissen onttrekken door uit de organisatie te treden.
```

### flemish-dabm-decree-1995 p-3ed60f5b80ec685665f1dbf1 (cited by lk-8b3dc49e-d8e9-4854-bd0e-5cb076d51b8d)

```text
ART. 6.2.1. (vanaf 2013-01-01)
```

### flemish-dabm-decree-1995 p-cadcb4ef24060d0919d3c5c9 (context by lk-8b3dc49e-d8e9-4854-bd0e-5cb076d51b8d)

```text
ART. 6.1.1. (vanaf 2013-01-01)
Een milieubeleidsovereenkomst is iedere overeenkomst tussen het Vlaamse Gewest, vertegenwoordigd door de Vlaamse Regering, hierna het Gewest te noemen, enerzijds, en een of meer overkoepelende, representatieve organisaties van ondernemingen, hierna de organisatie te noemen, anderzijds, met als doel milieuverontreiniging te voorkomen, de gevolgen ervan te beperken of weg te nemen, of een doelmatig milieubeheer te bevorderen. Desgevallend kunnen het Gewest en de organisatie ook andere actoren vragen om partner te zijn in een milieubeleidsovereenkomst.
Het Gewest kan alleen milieubeleidsovereenkomsten sluiten met organisaties die aantonen dat ze :
1° rechtspersoonlijkheid bezitten;
2° representatief zijn voor ondernemingen die hetzij een bepaalde gemeenschappelijke activiteit uitoefenen, hetzij geconfronteerd worden met een bepaald gemeenschappelijk leefmilieuprobleem, hetzij gevestigd zijn in hetzelfde gebied;
3° door hun leden gemandateerd zijn om met het Gewest een milieubeleidsovereenkomst te sluiten en hen daardoor te verbinden als vermeld in artikel 6.1.4.
```

### flemish-dabm-decree-1995 p-63926f6b8b0224cd970744d4 (cited by lk-8b3dc49e-d8e9-4854-bd0e-5cb076d51b8d)

```text
ART. 6.1.2. (vanaf 2013-01-01)
Een milieubeleidsovereenkomst kan de geldende wetgeving of reglementering niet vervangen, noch in minder strenge zin ervan afwijken.
```

### flemish-dabm-decree-1995 p-b0af5e0be8fdb9e0bc281699 (context by lk-8b3dc49e-d8e9-4854-bd0e-5cb076d51b8d)

```text
ART. 6.1.3. (vanaf 2013-01-01)
```

### flemish-dabm-decree-1995 p-5a70f3660003d05e0d625ff5 (context by lk-8b3dc49e-d8e9-4854-bd0e-5cb076d51b8d)

```text
ART. 6.2.5. (vanaf 2013-01-01)
Een milieubeleidsovereenkomst eindigt hetzij bij overeenkomst tussen de partijen, hetzij door het verstrijken van de termijn, hetzij door opzegging. Het uitvaardigen van reglementering als vermeld in artikel 6.1.3 maakt geen einde aan de overeenkomst.
```

### flemish-dabm-decree-1995 p-cfaeb37f8537af256ae14861 (cited by lk-8b3dc49e-d8e9-4854-bd0e-5cb076d51b8d)

```text
ART. 6.3.1. (vanaf 2013-01-01)
In een milieubeleidsovereenkomst wordt bepaald op welke manier controle zal worden uitgeoefend op de naleving van de voorschriften ervan.
In geval van overtreding van de voorschriften van een milieubeleidsovereenkomst kan iedereen die erdoor verbonden is, de dwanguitvoering in natura of bij equivalent vorderen van de overtreder.
```

### flemish-dabm-decree-1995 p-805b790b2ffef5b48bc3904c (context by lk-8b3dc49e-d8e9-4854-bd0e-5cb076d51b8d)

```text
ART. 6.3.2. (vanaf 2013-01-01)
De organisatie brengt jaarlijks verslag uit over de uitvoering van de milieubeleidsovereenkomst. De Vlaamse Regering brengt bij het Vlaams Parlement tweejaarlijks een evaluatierapport uit over de uitvoering van de milieubeleidsovereenkomst.
De Vlaamse Regering bepaalt de vorm en de voorwaarden die bij het verslag en het evaluatierapport moeten worden nageleefd.
```

### flemish-dabm-decree-1995 p-7950317de3b2456da592c15c (context by lk-8b3dc49e-d8e9-4854-bd0e-5cb076d51b8d)

```text
ART. 6.2.2 (vanaf 2013-01-01)
Alleen met de toestemming van het Gewest kan een organisatie van ondernemingen die voldoet aan de voorwaarden, vermeld in artikel 6.1.1, toetreden tot een milieubeleidsovereenkomst. De Vlaamse Regering stelt de procedure daarvoor vast. De toetreding wordt bekendgemaakt in het Belgisch Staatsblad. Vanaf de dag van de bekendmaking is de milieubeleidsovereenkomst verbindend voor de toegetreden organisatie. Naargelang van wat bepaald is in de toetredingsakte, is ze tevens verbindend voor al de leden van de toegetreden organisatie of voor een in het algemeen omschreven groep ervan. Door de toetreding wordt de toegetreden organisatie partij bij de milieubeleidsovereenkomst.
```

### flemish-dabm-decree-1995 p-ef0d34c90e1997abca39df62 (cited by lk-8b3dc49e-d8e9-4854-bd0e-5cb076d51b8d)

```text
ART. 6.2.3. (vanaf 2013-01-01)
Een milieubeleidsovereenkomst wordt gesloten voor een bepaalde termijn, die in geen geval langer mag zijn dan acht jaar. Een milieubeleidsovereenkomst kan niet stilzwijgend worden verlengd.
Tijdens de geldingsduur van de milieubeleidsovereenkomst kunnen de partijen overeenkomen om ze te wijzigen. In dat geval moeten de bepalingen van artikel 6.2.1, § 4, worden toegepast. De wijzigingen worden bekendgemaakt in het Belgisch Staatsblad. Ze zijn verbindend voor al wie voordien door de overeenkomst verbonden was.
```

### flemish-dabm-decree-1995 p-944d153f18540b5d0f6089fb (context by lk-8b3dc49e-d8e9-4854-bd0e-5cb076d51b8d)

```text
ART. 6.2.4. (vanaf 2013-01-01)
De partijen kunnen te allen tijde een milieubeleidsovereenkomst opzeggen, op voorwaarde dat ze een opzeggingstermijn in acht nemen. Behoudens andersluidend beding in de overeenkomst bedraagt die termijn zes maanden. In geen geval mag de opzeggingstermijn die in de overeenkomst bepaald is langer zijn dan een jaar. Elke langere termijn wordt van rechtswege herleid tot een jaar. Als de opzegging niet uitgaat van het Gewest, moet de milieubeleidsovereenkomst door de andere partijen gezamenlijk worden opgezegd. De opzegging wordt op straffe van nietigheid meegedeeld, hetzij met een ter post aangetekende brief, hetzij bij deurwaardersexploot. De opzeggingstermijn begint te lopen vanaf de eerste dag van de maand die volgt op de kennisgeving.
```

### flemish-dabm-decree-1995 p-826e0833971cdbe1a7bf5392 (context by lk-8b3dc49e-d8e9-4854-bd0e-5cb076d51b8d)

```text
§ 4. Over het ontwerp van milieubeleidsovereenkomst wordt een consultatie georganiseerd waarbij iedereen gedurende minstens dertig dagen bezwaren en opmerkingen kan formuleren. Daartoe wordt :
1° een samenvatting van het ontwerp van milieubeleidsovereenkomst, op initiatief van het Gewest, bekendgemaakt in het Belgisch Staatsblad. De samenvatting omschrijft minstens het voorwerp en de algemene strekking van de milieubeleidsovereenkomst en vermeldt de website waarop het ontwerp van de overeenkomst beschikbaar is;
2° het ontwerp van milieubeleidsovereenkomst bezorgd aan de Minaraad en de voorzitter van het Vlaams Parlement;
3° de website waarop het ontwerp van milieubeleidsovereenkomst beschikbaar is, gemeld aan andere belanghebbenden.
De Vlaamse Regering :
1° stelt nadere regels vast over de manier waarop de consultatie georganiseerd wordt en de geformuleerde bezwaren en opmerkingen verwerkt worden;
2° keurt de milieubeleidsovereenkomst goed.
```

### flemish-dabm-decree-1995 p-7bf2b35b462e17c915591770 (cited by lk-8b3dc49e-d8e9-4854-bd0e-5cb076d51b8d)

```text
§ 5. Een milieubeleidsovereenkomst wordt, na ondertekening door de partijen, integraal bekendgemaakt in het Belgisch Staatsblad.
Behoudens andersluidend beding treedt een milieubeleidsovereenkomst in werking de tiende dag na de bekendmaking ervan in het Belgisch Staatsblad.
```

### flemish-dabm-decree-1995 p-1ca063fda6455827c2822ef1 (context by lk-8b3dc49e-d8e9-4854-bd0e-5cb076d51b8d)

```text
§ 1. Voor de aanvang van de onderhandelingen over een milieubeleidsovereenkomst wordt een startnota opgesteld. De startnota motiveert de keuze voor het instrument milieubeleidsovereenkomst en beschrijft de belangrijkste doelstellingen en krachtlijnen voor de milieubeleidsovereenkomst waarover onderhandeld moet worden.
De Vlaamse Regering stelt nadere regels vast over het opstellen van de startnota.
```

