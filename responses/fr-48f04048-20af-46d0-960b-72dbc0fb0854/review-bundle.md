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
  "seconds": 13.7,
  "detail": "run by the remote factory executor at e77274e2426cf29f49879b9ecd2681e7b545ecfb"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.0,
  "detail": "run by the remote factory executor at e77274e2426cf29f49879b9ecd2681e7b545ecfb"
 }
]
```

## lk-8cfb7b1e-8417-404c-aa66-dfe8ed5ff656

- inputSha256: `908bf94d07a48e29d8f5a013930526f89a0343959dd71427f30245fdabcd57cc`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-1ec36e2de793e2422190c66d (context), employment-contracts-act-1978/p-e609cdc8e043ad5d6aa6deb5 (cited), employment-contracts-act-1978/p-90673f08efb297a63765baf1 (context), employment-contracts-act-1978/p-5f165554f812e1faf60f63d3 (cited), employment-contracts-act-1978/p-e0c316a28c19962233f347d2 (context), employment-contracts-act-1978/p-45afdad22fd4bd8305d241e2 (context), employment-contracts-act-1978/p-7624e41109c28d34f01f6afb (cited), employment-contracts-act-1978/p-f347f80fa509adfc5c59ed7e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8cfb7b1e-8417-404c-aa66-dfe8ed5ff656","kind":"definition","title":"Commercial representative status applies only to permanent representatives; commission due on every accepted order","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-e609cdc8e043ad5d6aa6deb5","quote":"Op de bepalingen van deze titel kan zich alleen beroepen de handelsvertegenwoordiger die in dienst wordt genomen om op bestendige wijze zijn beroep uit te oefenen"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-e609cdc8e043ad5d6aa6deb5","quote":"niet verleend aan de bediende die er af en toe mede wordt belast, samen met zijn arbeid binnen de onderneming, stappen te doen bij de cli�ntele."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-5f165554f812e1faf60f63d3","quote":"Het commissieloon is verschuldigd voor iedere order die door de werkgever wordt aanvaard, zelfs indien op die order geen uitvoering volgt, behalve in geval van niet-uitvoering door de schuld van de handelsvertegenwoordiger."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-5f165554f812e1faf60f63d3","quote":"Is deze termijn niet bepaald, dan bedraagt hij een maand vanaf het doorgeven van de order."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-7624e41109c28d34f01f6afb","quote":"Inwerkingtreding : 1 september 1978"}],"actor":{"text":"Employer of a commercial representative (handelsvertegenwoordiger).","evidenceIds":["e1","e3"]},"action":{"text":"Owes commission for every order it accepts, even if not executed, unless non-execution is the representative's fault.","evidenceIds":["e3"]},"conditions":[{"text":"The representative title applies only to a representative hired to exercise that profession permanently; an employee who occasionally visits customers alongside internal work gets only the art. 90 commission right.","evidenceIds":["e1","e2"]},{"text":"An order is presumed accepted unless the employer refuses or reserves it in writing within the contractual term or, if none, one month from transmission.","evidenceIds":["e4"]}],"timing":[{"text":"Default acceptance term: one month from transmission of the order.","evidenceIds":["e4"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). The extractor renders legacy-encoded characters as U+FFFD; quotes keep the extracted characters. Read the original with its declared encoding before independent review.","Articles 88 and 90. Of limited relevance to construction field service; recorded because assigned.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Review 2026-12-10 (Opus, against the saved texts): the proposition carried no register entry; REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) was added because it concerns commission owed to employed commercial representatives, part of the employment and payroll scope of that entry, as for the other propositions on this Act. No claim or quote changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1978-09-01","evidenceIds":["e5"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 88, Art. 90."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73

- inputSha256: `f11f9b1b7ad15c3fae0e0308d93af4ccdb345f3d93d48fe0745702378572062c`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-843c0aaa7c8cd9222253362a (context), employment-contracts-act-1978/p-2b08e756e6df44a641e37579 (cited), employment-contracts-act-1978/p-444497f8c536a59fe5c208af (context), employment-contracts-act-1978/p-45afdad22fd4bd8305d241e2 (context), employment-contracts-act-1978/p-7624e41109c28d34f01f6afb (cited), employment-contracts-act-1978/p-f347f80fa509adfc5c59ed7e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73","kind":"obligation","title":"Fixed-term or specific-work contracts must be in writing per worker by the start of employment, otherwise open-ended conditions apply","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-2b08e756e6df44a641e37579","quote":"De arbeidsovereenkomst voor een bepaalde tijd of voor een duidelijk omschreven werk moet voor iedere werknemer afzonderlijk schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop de werknemer in dienst treedt."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-2b08e756e6df44a641e37579","quote":"dan gelden voor deze arbeidsovereenkomst dezelfde voorwaarden als voor de arbeidsovereenkomsten voor onbepaalde tijd."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-2b08e756e6df44a641e37579","quote":"ingevolge een collectieve arbeidsovereenkomst die door de Koning algemeen verbindend is verklaard."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-7624e41109c28d34f01f6afb","quote":"Inwerkingtreding : 1 september 1978"}],"actor":{"text":"Employer concluding a fixed-term or clearly defined work contract.","evidenceIds":["e1"]},"action":{"text":"Must record it in writing for each worker individually.","evidenceIds":["e1"]},"conditions":[{"text":"Without such writing, the contract is subject to the same conditions as an open-ended contract.","evidenceIds":["e2"]}],"exceptions":[{"text":"No writing required in sectors and categories where a generally binding collective agreement allows that form without writing.","evidenceIds":["e3"]}],"timing":[{"text":"At the latest when the worker enters service.","evidenceIds":["e1"]}],"limitations":["Research package rq-db5a08697a82ca50b51bb98d1b9cf0a0; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","Whether PC 124 has such a generally binding agreement is not verified.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1978-09-01","evidenceIds":["e4"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 9."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-6fc5fae8-b5e7-45e8-af87-c1b9d86b8a94

- inputSha256: `f88cbc6084bb9dc990bf4a63a2d7c5c7b0ce9e272c443142ef7e5ab53d51d7f0`
- dependencyDigests: `{}`
- passages: holiday-illness-act-2023-07-17/p-07285b1e31ec79ee3ef1dbf7 (context), holiday-illness-act-2023-07-17/p-cecfbf768664ea7e02bb2cce (cited), holiday-illness-act-2023-07-17/p-d039277dbb8ac7ede8c0d711 (context), holiday-illness-act-2023-07-17/p-13b3ee9b922644fe100e0683 (context), holiday-illness-act-2023-07-17/p-422a4e9c2d6aad2ddaeefb01 (cited), holiday-illness-act-2023-07-17/p-f1513e3c877b59dd9a8f63b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6fc5fae8-b5e7-45e8-af87-c1b9d86b8a94","kind":"financial","title":"Illness during annual holiday: employer owes normal pay for the coinciding days","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"holiday-illness-act-2023-07-17","passageId":"p-cecfbf768664ea7e02bb2cce","quote":"Voor de dagen van arbeidsongeschiktheid die samenvallen met een periode van jaarlijkse vakantie als bedoeld in het eerste lid, heeft de werknemer ten laste van zijn werkgever recht op zijn normale loon overeenkomstig de artikelen 52, 70, 71 en 112."},{"id":"e2","sourceId":"holiday-illness-act-2023-07-17","passageId":"p-422a4e9c2d6aad2ddaeefb01","quote":"Inwerkingtreding : 1 januari 2024"}],"actor":{"text":"Employer of an employee who becomes unfit for work during annual holiday (art. 31/2, second paragraph, Employment Contracts Act).","evidenceIds":["e1"]},"action":{"text":"Pays the employee's normal wage for the days of incapacity that coincide with the holiday, in accordance with arts. 52, 70, 71 and 112 of the Employment Contracts Act (guaranteed wage rules).","evidenceIds":["e1"]},"conditions":[{"text":"Only for incapacity days coinciding with a holiday period referred to in the first paragraph, i.e. a period of annual holiday during which incapacity through illness or accident arises.","evidenceIds":["e1"]}],"limitations":["Research package rq-3e7d75bf6aab48c7aa0d88ce0411c6fe; reading of the Act of 17 July 2023 (Gazette 31 July 2023, numac 2023203842) as published on Justel, an amending act, not a consolidated text of the Employment Contracts Act of 3 July 1978.","The archived page states entry into force on 1 January 2024 (art. 6). Later amendments of art. 31/2 and its current consolidated wording were not checked; current applicability is unverified.","Arts. 52, 70, 71 and 112 of the Employment Contracts Act (guaranteed wage periods by worker category) are not in this source; the amount, duration and any sickness-fund takeover were not verified. Flie computes no pay.","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions.","Second-reader check 2026-12-08: removed \"and reported as required there\" from the condition: the second paragraph of art. 31/2 refers to the holiday period of the first paragraph and does not itself make the pay conditional on the formalities. Whether a late or missing certificate affects pay (general rule of art. 31) was not checked."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e2"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 2."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-7e293d99-5592-4fee-b8ea-f24ea75483a6

- inputSha256: `f68106fb5fa2b3e2bb64c5ba42b0f618e8619eab3201aa057a554b43497ed62c`
- dependencyDigests: `{}`
- passages: holiday-illness-act-2023-07-17/p-07285b1e31ec79ee3ef1dbf7 (context), holiday-illness-act-2023-07-17/p-cecfbf768664ea7e02bb2cce (cited), holiday-illness-act-2023-07-17/p-d039277dbb8ac7ede8c0d711 (cited), holiday-illness-act-2023-07-17/p-98fad5db12597ff6fceb89fd (context), holiday-illness-act-2023-07-17/p-a11a4cc80c07e2a1b8a973d7 (context), holiday-illness-act-2023-07-17/p-4fe06a836c213e4ab490f716 (cited), holiday-illness-act-2023-07-17/p-59fde3d83431dcf34e4eb767 (context), holiday-illness-act-2023-07-17/p-13b3ee9b922644fe100e0683 (context), holiday-illness-act-2023-07-17/p-422a4e9c2d6aad2ddaeefb01 (cited), holiday-illness-act-2023-07-17/p-f1513e3c877b59dd9a8f63b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7e293d99-5592-4fee-b8ea-f24ea75483a6","kind":"obligation","title":"Illness during annual holiday: worker reports a stay address and always hands in a medical certificate","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"holiday-illness-act-2023-07-17","passageId":"p-cecfbf768664ea7e02bb2cce","quote":"Wanneer een arbeidsongeschiktheid wegens ziekte of ongeval zich voordoet tijdens een periode van jaarlijkse vakantie, brengt de werknemer zijn werkgever onmiddellijk op de hoogte van zijn verblijfsadres indien hij zich niet op zijn thuisadres bevindt"},{"id":"e2","sourceId":"holiday-illness-act-2023-07-17","passageId":"p-cecfbf768664ea7e02bb2cce","quote":"steeds een geneeskundig getuigschrift voor aan de werkgever"},{"id":"e3","sourceId":"holiday-illness-act-2023-07-17","passageId":"p-cecfbf768664ea7e02bb2cce","quote":"Het geneeskundig getuigschrift maakt melding van de arbeidsongeschiktheid, alsmede van de waarschijnlijke duur ervan, en of de werknemer zich met het oog op de controle al dan niet naar een andere plaats mag begeven."},{"id":"e4","sourceId":"holiday-illness-act-2023-07-17","passageId":"p-cecfbf768664ea7e02bb2cce","quote":"In geval van overmacht maakt de werknemer het geneeskundig getuigschrift over binnen een redelijke termijn."},{"id":"e5","sourceId":"holiday-illness-act-2023-07-17","passageId":"p-d039277dbb8ac7ede8c0d711","quote":"de door de werknemer na te leven formaliteiten wanneer een arbeidsongeschiktheid wegens ziekte of ongeval zich voordoet tijdens een periode van jaarlijkse vakantie"},{"id":"e6","sourceId":"holiday-illness-act-2023-07-17","passageId":"p-4fe06a836c213e4ab490f716","quote":"Art. 6. Deze wet treedt in werking op 1 januari 2024."},{"id":"e7","sourceId":"holiday-illness-act-2023-07-17","passageId":"p-422a4e9c2d6aad2ddaeefb01","quote":"Inwerkingtreding : 1 januari 2024"}],"actor":{"text":"Employee under an employment contract (Employment Contracts Act, new art. 31/2) who becomes unfit for work through illness or accident during a period of annual holiday.","evidenceIds":["e1"]},"action":{"text":"Informs the employer immediately of the address where they stay if not at home, and always hands the employer a medical certificate, by derogation from the usual certificate rules of art. 31, § 2, second paragraph, and § 2/1.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The certificate states the incapacity, its probable duration and whether the worker may go elsewhere with a view to medical control.","evidenceIds":["e3"]}],"exceptions":[{"text":"Force majeure: the certificate is sent within a reasonable time instead.","evidenceIds":["e4"]}],"timing":[{"text":"Address notice 'onmiddellijk' (immediately). Art. 6 of the amending act sets entry into force on 1 January 2024.","evidenceIds":["e1","e6"]},{"text":"Art. 3 of the same act adds to the work-rules content (Act of 8 April 1965, art. 6, § 1, 10°, c)) the formalities the worker must follow in this case; the work rules therefore must mention them (whether and when a company had to update its rules is not verified).","evidenceIds":["e5"]}],"limitations":["Research package rq-3e7d75bf6aab48c7aa0d88ce0411c6fe; reading of the Act of 17 July 2023 (Gazette 31 July 2023, numac 2023203842) as published on Justel, an amending act, not a consolidated text of the Employment Contracts Act of 3 July 1978.","The archived page states entry into force on 1 January 2024 (art. 6). Later amendments of art. 31/2 and its current consolidated wording were not checked; current applicability is unverified.","The general certificate rules of art. 31, § 2 and § 2/1 of the Employment Contracts Act (for example the exemption from a certificate for short absences) are not in this source and were not read.","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e7"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 2, Art. 3, Art. 6."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-86541588-24e4-4a89-8af1-bf61d911611e

- inputSha256: `15e64a59fcfd64a098c26ef753e816790fb8d4dce0362bb45d6885d59b25ce4a`
- dependencyDigests: `{}`
- passages: holiday-illness-act-2023-07-17/p-07285b1e31ec79ee3ef1dbf7 (context), holiday-illness-act-2023-07-17/p-cecfbf768664ea7e02bb2cce (cited), holiday-illness-act-2023-07-17/p-d039277dbb8ac7ede8c0d711 (context), holiday-illness-act-2023-07-17/p-13b3ee9b922644fe100e0683 (context), holiday-illness-act-2023-07-17/p-422a4e9c2d6aad2ddaeefb01 (cited), holiday-illness-act-2023-07-17/p-f1513e3c877b59dd9a8f63b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-86541588-24e4-4a89-8af1-bf61d911611e","kind":"deadline","title":"Illness during annual holiday: request to keep holiday days is due at the latest with the medical certificate","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"holiday-illness-act-2023-07-17","passageId":"p-cecfbf768664ea7e02bb2cce","quote":"Uiterlijk op het moment dat hij het geneeskundig getuigschrift bedoeld in het eerste lid voorlegt"},{"id":"e2","sourceId":"holiday-illness-act-2023-07-17","passageId":"p-cecfbf768664ea7e02bb2cce","quote":"deelt de werknemer die gebruik wenst te maken van zijn recht op behoud van zijn vakantiedagen vanaf het einde van de periode van arbeidsongeschiktheid, deze vraag aan de werkgever mee"},{"id":"e3","sourceId":"holiday-illness-act-2023-07-17","passageId":"p-cecfbf768664ea7e02bb2cce","quote":"onverminderd zijn recht op behoud van zijn vakantiedagen die samenvallen met deze arbeidsongeschiktheid"},{"id":"e4","sourceId":"holiday-illness-act-2023-07-17","passageId":"p-cecfbf768664ea7e02bb2cce","quote":"Het gebruik van dit specifiek model van geneeskundig getuigschrift is facultatief."},{"id":"e5","sourceId":"holiday-illness-act-2023-07-17","passageId":"p-422a4e9c2d6aad2ddaeefb01","quote":"Inwerkingtreding : 1 januari 2024"}],"actor":{"text":"Employee who fell ill during annual holiday and wants to keep holiday days from the end of the incapacity.","evidenceIds":["e2"]},"action":{"text":"Communicates this request to the employer.","evidenceIds":["e2"]},"conditions":[{"text":"The King may set a specific certificate model after advice of the National Labour Council; its use is optional.","evidenceIds":["e4"]}],"exceptions":[{"text":"The right to keep the holiday days that coincide with the incapacity, as set by the royal decree of 30 March 1967, applies regardless ('onverminderd').","evidenceIds":["e3"]}],"timing":[{"text":"At the latest when handing in the medical certificate (as provided by art. 31, § 2, third paragraph).","evidenceIds":["e1"]}],"limitations":["Research package rq-3e7d75bf6aab48c7aa0d88ce0411c6fe; reading of the Act of 17 July 2023 (Gazette 31 July 2023, numac 2023203842) as published on Justel, an amending act, not a consolidated text of the Employment Contracts Act of 3 July 1978.","The archived page states entry into force on 1 January 2024 (art. 6). Later amendments of art. 31/2 and its current consolidated wording were not checked; current applicability is unverified.","The text does not say what happens to a request made after the certificate; that consequence is not inferred. The 1967 holiday decree rules on keeping coinciding days (art. 68 as replaced in 2023) are covered by separate propositions on holiday-royal-decree-2023-02-08.","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e5"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 2."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-ed2734d3-221d-4e7d-acb5-d4229fc4d207

- inputSha256: `8642d4413ee5b536892135860d90aad4a97522513b5c5640aa5f38b65653fa87`
- dependencyDigests: `{}`
- passages: holiday-royal-decree-2023-02-08/p-bbabe9bb750ae5f5a3afea98 (context), holiday-royal-decree-2023-02-08/p-1aa2abd54b719ffb28e93e40 (cited), holiday-royal-decree-2023-02-08/p-0f4fde06ab12dc2d087da695 (cited), holiday-royal-decree-2023-02-08/p-e7792b33dde848ab2afa314a (context), holiday-royal-decree-2023-02-08/p-0bcef85e0d9be6b78bd7e6e3 (context), holiday-royal-decree-2023-02-08/p-c7f5498825f7d8b505997501 (cited), holiday-royal-decree-2023-02-08/p-b1927fe4aad9b750dc8dff03 (context), holiday-royal-decree-2023-02-08/p-e7d0cea1885509385b273f1d (context), holiday-royal-decree-2023-02-08/p-886dfd97b29824576ad18c24 (cited), holiday-royal-decree-2023-02-08/p-d4edf0dc2274eff73ac02eb7 (cited), holiday-royal-decree-2023-02-08/p-51c37268078c24d8468082ce (context), holiday-royal-decree-2023-02-08/p-a3639e9ff974d419d9b63640 (context), holiday-royal-decree-2023-02-08/p-c7b4c5d1b66217eff4bef0f5 (cited), holiday-royal-decree-2023-02-08/p-543f759d35dca2aaa04ad1dd (context), holiday-royal-decree-2023-02-08/p-3ba68999a18ed681f3c94aa4 (context), holiday-royal-decree-2023-02-08/p-8c8f35b9325a2c93726cf182 (cited), holiday-royal-decree-2023-02-08/p-11ea138eab78a56504ae4a5b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ed2734d3-221d-4e7d-acb5-d4229fc4d207","kind":"deadline","title":"Holiday not taken because of illness, accident, maternity and listed leave: taken within 24 months after the holiday year","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"holiday-royal-decree-2023-02-08","passageId":"p-1aa2abd54b719ffb28e93e40","quote":"worden opgenomen in de vierentwintig maanden die volgen op het einde van het vakantiejaar waarop deze nog te nemen vakantiedagen betrekking hebben"},{"id":"e2","sourceId":"holiday-royal-decree-2023-02-08","passageId":"p-0f4fde06ab12dc2d087da695","quote":"behoudt zijn recht, zelfs in geval van collectieve vakantie, op de vakantiedagen tot bij het verstrijken van de twaalf maanden die op het einde van het vakantiedienstjaar volgen"},{"id":"e3","sourceId":"holiday-royal-decree-2023-02-08","passageId":"p-0f4fde06ab12dc2d087da695","quote":"behoudt zijn recht, zelfs in geval van collectieve vakantie, op de vakantiedagen tot bij het verstrijken van de vierentwintig maanden die volgen tot op het einde het vakantiejaar waarop deze nog op te nemen vakantiedagen betrekking hebben"},{"id":"e4","sourceId":"holiday-royal-decree-2023-02-08","passageId":"p-c7f5498825f7d8b505997501","quote":"zijn vakantie opnemen tot bij het verstrijken van de 24 maanden die volgen tot op het einde het vakantiejaar waarop deze nog op te nemen vakantiedagen betrekking hebben."},{"id":"e5","sourceId":"holiday-royal-decree-2023-02-08","passageId":"p-886dfd97b29824576ad18c24","quote":"de vakantie moet worden toegekend binnen de twaalf maanden die volgen op het einde van het vakantiedienstjaar."},{"id":"e6","sourceId":"holiday-royal-decree-2023-02-08","passageId":"p-d4edf0dc2274eff73ac02eb7","quote":"moet worden toegekend binnen de 24 maanden die op het einde van het vakantiejaar volgen."},{"id":"e7","sourceId":"holiday-royal-decree-2023-02-08","passageId":"p-c7b4c5d1b66217eff4bef0f5","quote":"Dit besluit heeft uitwerking met ingang van 1 januari 2023 en is voor de eerste keer van toepassing op het vakantiejaar 2024, vakantiedienstjaar 2023."},{"id":"e8","sourceId":"holiday-royal-decree-2023-02-08","passageId":"p-8c8f35b9325a2c93726cf182","quote":"Inwerkingtreding : 1 januari 2023"}],"actor":{"text":"Employee (blue-collar or white-collar) who could not take holiday because of one of the suspension causes listed in new art. 64, 1°/1 and art. 66, b) of the 1967 decree; per the report to the King: accident at work, occupational disease, ordinary illness or accident, maternity rest, paternity or birth leave, prophylactic leave, adoption leave, foster-care leave or foster-parent leave.","evidenceIds":["e1","e3","e4"]},"action":{"text":"Keeps the right to the remaining holiday days, even under collective holiday, and takes them within the 24 months following the end of the holiday year to which the days relate.","evidenceIds":["e1","e3","e6"]},"exceptions":[{"text":"For the other causes listed in art. 66, a) (arts. 16, 5° to 10°, 12° and 16°, and 41, 5° to 10°, 12° and 14°), the right lasts only until 12 months after the end of the holiday service year; the report says this general 12-month principle of art. 64, 1° stays.","evidenceIds":["e2","e5"]}],"timing":[{"text":"24 months after the end of the holiday year (not the holiday service year). Effect from 1 January 2023, first for holiday year 2024 / holiday service year 2023.","evidenceIds":["e1","e4","e7"]}],"quantities":[{"text":"24 months for the listed causes; 12 months after the end of the holiday service year otherwise.","evidenceIds":["e1","e2"]}],"limitations":["Research package rq-4fa218e75c4acd237960e3bd9cd1664d; reading of the royal decree of 8 February 2023 (Gazette 16 March 2023, numac 2023201201) as published on Justel, an amending decree of the royal decree of 30 March 1967 on annual holidays; not a consolidated text of the 1967 decree.","Art. 9 gives effect from 1 January 2023, first applied to holiday year 2024 (holiday service year 2023). Later amendments of the amended articles and their current consolidated wording were not checked; current applicability is unverified.","The causes are given only by reference to arts. 16 and 41 of the 1967 decree (blue-collar and white-collar assimilated days); those lists are not in this source. The causes named in English below come from the report to the King and must be matched to the numbered points in the consolidated 1967 decree before use.","How the carried-over days are paid to blue-collar workers (paid by the holiday fund, not the employer) is not in this decree's assigned passages and was not verified.","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e8"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 5, Art. 6, Art. 10, Art. 9."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-a05aabf4-fae8-46f0-bb33-38899d9405c4

- inputSha256: `5bca1d168fa5c35c09dde295c0bcf33b111c08b304ef16fdb36abffd921238c5`
- dependencyDigests: `{}`
- passages: holiday-royal-decree-2023-02-08/p-0f4fde06ab12dc2d087da695 (context), holiday-royal-decree-2023-02-08/p-e7792b33dde848ab2afa314a (cited), holiday-royal-decree-2023-02-08/p-a3639e9ff974d419d9b63640 (context), holiday-royal-decree-2023-02-08/p-d4edf0dc2274eff73ac02eb7 (context), holiday-royal-decree-2023-02-08/p-51c37268078c24d8468082ce (cited), holiday-royal-decree-2023-02-08/p-e1aabfb8ddcf874cdce62ad4 (context), holiday-royal-decree-2023-02-08/p-3ba68999a18ed681f3c94aa4 (context), holiday-royal-decree-2023-02-08/p-8c8f35b9325a2c93726cf182 (cited), holiday-royal-decree-2023-02-08/p-11ea138eab78a56504ae4a5b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a05aabf4-fae8-46f0-bb33-38899d9405c4","kind":"financial","title":"White-collar workers unable to take carried-over holiday: employer pays the holiday pay by 31 December of the holiday year","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"holiday-royal-decree-2023-02-08","passageId":"p-e7792b33dde848ab2afa314a","quote":"De bepalingen van dit artikel zijn van toepassing wanneer, op het einde van het vakantiejaar, de bediende zich in de onmogelijkheid bevindt om zijn vakantie te nemen in de gevallen voorzien bij het artikel 64, 1"},{"id":"e2","sourceId":"holiday-royal-decree-2023-02-08","passageId":"p-e7792b33dde848ab2afa314a","quote":"De werkgever dient de bediende, ten laatste op 31 december van het vakantiejaar, het vakantiegeld met betrekking tot de nog binnen de vierentwintig maanden op te nemen vakantiedagen te betalen, zoals bepaald in artikel 67, tweede lid."},{"id":"e3","sourceId":"holiday-royal-decree-2023-02-08","passageId":"p-51c37268078c24d8468082ce","quote":"Dit artikel is alleen van toepassing op de bedienden."},{"id":"e4","sourceId":"holiday-royal-decree-2023-02-08","passageId":"p-51c37268078c24d8468082ce","quote":"Het gaat om een voorafbetaling van het normale loon voor de overgedragen vakantie die betrekking heeft op de vakantiedagen die niet konden worden opgenomen op 31 december van het vakantiejaar."},{"id":"e5","sourceId":"holiday-royal-decree-2023-02-08","passageId":"p-8c8f35b9325a2c93726cf182","quote":"Inwerkingtreding : 1 januari 2023"}],"actor":{"text":"Employer of a white-collar worker (bediende) who, at the end of the holiday year, cannot take holiday for a cause in art. 64, 1°/1.","evidenceIds":["e1","e3"]},"action":{"text":"Pays the holiday pay for the days still to be taken within the 24 months, as set in art. 67, second paragraph (new art. 67bis of the 1967 decree).","evidenceIds":["e2"]},"conditions":[{"text":"Applies only to white-collar workers; the report calls it an advance payment of normal pay for the carried-over days not taken by 31 December of the holiday year.","evidenceIds":["e3","e4"]}],"timing":[{"text":"At the latest on 31 December of the holiday year.","evidenceIds":["e2"]}],"limitations":["Research package rq-4fa218e75c4acd237960e3bd9cd1664d; reading of the royal decree of 8 February 2023 (Gazette 16 March 2023, numac 2023201201) as published on Justel, an amending decree of the royal decree of 30 March 1967 on annual holidays; not a consolidated text of the 1967 decree.","Art. 9 gives effect from 1 January 2023, first applied to holiday year 2024 (holiday service year 2023). Later amendments of the amended articles and their current consolidated wording were not checked; current applicability is unverified.","The causes are given only by reference to arts. 16 and 41 of the 1967 decree (blue-collar and white-collar assimilated days); those lists are not in this source. The causes named in English below come from the report to the King and must be matched to the numbered points in the consolidated 1967 decree before use.","Art. 67, second paragraph of the 1967 decree (how the amount is computed) is not in this source. Construction manual workers (PC 124) are blue-collar; this article does not concern them per its own wording.","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e5"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 7."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-372be03f-e5c3-4e21-ae38-c7298ab860b0

- inputSha256: `94eb8c6fc3db861ebc3351db77cc434d02e24711750e48760966c641326ce8aa`
- dependencyDigests: `{}`
- passages: holiday-royal-decree-2023-09-28/p-82b9c1a9382390ce2f57f661 (context), holiday-royal-decree-2023-09-28/p-0404465a7ac9a9661b7e265c (cited), holiday-royal-decree-2023-09-28/p-bd6827b9b3b661ca8f3fab1f (cited), holiday-royal-decree-2023-09-28/p-c63f90f97839e0e02b7b7316 (context), holiday-royal-decree-2023-09-28/p-6820c2ee390f9b19f28d8d95 (context), holiday-royal-decree-2023-09-28/p-bd1f6f19fab35994cfa9c27f (cited), holiday-royal-decree-2023-09-28/p-9b4ebe04115c3db58f1b9e17 (cited), holiday-royal-decree-2023-09-28/p-26112325693922c2284629b5 (context), holiday-royal-decree-2023-09-28/p-bfcf92a98e2e2a957f464807 (cited), holiday-royal-decree-2023-09-28/p-ccb139501b9d650fe25c7ac1 (context), holiday-royal-decree-2023-09-28/p-541552d09fe54a817cf638a9 (context), holiday-royal-decree-2023-09-28/p-1853e04492e947b02d2951f5 (cited), holiday-royal-decree-2023-09-28/p-a1746485c6fb4c3d678871b2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-372be03f-e5c3-4e21-ae38-c7298ab860b0","kind":"financial","title":"White-collar holiday taken with a new employer: paid with a flat deduction of 90% of the gross daily wage","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-0404465a7ac9a9661b7e265c","quote":"het gedeelte van het vakantiegeld dat overeenkomt met het normale loon van de vakantiedagen is een voorafbetaling voor bij een andere werkgever op te nemen vakantie."},{"id":"e2","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-0404465a7ac9a9661b7e265c","quote":"De op basis van het vakantieattest bij de nieuwe werkgever opgenomen vakantiedagen zullen bij hem worden betaald, met aftrek van een forfaitair bedrag van 90 % van het bruto dagloon voor de maand waarin hij zijn vakantiedagen zal opnemen."},{"id":"e3","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-bd6827b9b3b661ca8f3fab1f","quote":"Op het ogenblik dat de bij artikel 46 bedoelde bediende of leerling-bediende op basis van een vakantieattest zijn eerder verworven vakantiedagen opneemt, levert hij de attesten ontvangen bij toepassing van dit artikel af aan de werkgever die hem alsdan te werk te stelt."},{"id":"e4","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-bd6827b9b3b661ca8f3fab1f","quote":"Deze werkgever betaalt het enkel vakantiegeld met aftrek van een forfaitair bedrag van 90 % van het brutodagloon van de maand waarin de bediende zijn vakantie opneemt."},{"id":"e5","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-bd6827b9b3b661ca8f3fab1f","quote":"Deze uitgevoerde aftrekken mogen evenwel niet meer bedragen dan het vakantiegeld dat door de werkgever"},{"id":"e6","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-bd6827b9b3b661ca8f3fab1f","quote":"De bovenstaande berekeningswijze laat het recht van de werkgever om een werkelijke inhouding per verlofdag toe te passen onverlet."},{"id":"e7","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-bd1f6f19fab35994cfa9c27f","quote":"aangevuld met de uitdrukkelijke vermelding dat het gedeelte van het vakantiegeld dat overeenkomt met het normale loon voor bij een andere werkgever op te nemen vakantie een vooruitbetaling is."},{"id":"e8","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-9b4ebe04115c3db58f1b9e17","quote":"De op basis van het vakantieattest bij de nieuwe werkgever opgenomen vakantiedagen zullen bij hem worden betaald, met aftrek van een forfaitair bedrag van 90 % van het bruto dagloon voor de maand waarin hij zijn vakantiedagen zal opnemen."},{"id":"e9","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-bfcf92a98e2e2a957f464807","quote":"Dit besluit heeft uitwerking met ingang van 1 januari 2023 en is voor de eerste keer van toepassing op het vakantiejaar 2024, vakantiedienstjaar 2023."},{"id":"e10","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-1853e04492e947b02d2951f5","quote":"Inwerkingtreding : 1 januari 2023"}],"actor":{"text":"Employer of a white-collar worker or white-collar apprentice who takes holiday days earned with a previous employer, on the basis of a holiday certificate (vakantieattest).","evidenceIds":["e3"]},"action":{"text":"Pays single holiday pay for those days minus a flat amount of 90% of the gross daily wage of the month in which the holiday is taken; the departure holiday pay of the former employer is an advance for that holiday.","evidenceIds":["e1","e2","e4","e7","e8"]},"conditions":[{"text":"The worker hands the holiday certificates to the employer at the time the earlier-earned days are taken.","evidenceIds":["e3"]}],"exceptions":[{"text":"The employer keeps the right to apply an actual deduction per holiday day instead.","evidenceIds":["e6"]},{"text":"The deductions may not exceed the holiday pay this employer would owe for the work done with other employers during the holiday service year, had it been done in its service.","evidenceIds":["e5"]}],"timing":[{"text":"Effect from 1 January 2023, first for holiday year 2024 / holiday service year 2023.","evidenceIds":["e9"]}],"quantities":[{"text":"Flat deduction: 90% of the gross daily wage of the month of the holiday.","evidenceIds":["e2","e4"]}],"limitations":["Research package rq-7e804500f137ab6f83218e2e14cadece; reading of the royal decree of 28 September 2023 (Gazette 18 October 2023, numac 2023046064) as published on Justel, amending arts. 46, 48 and 49 of the royal decree of 30 March 1967; not a consolidated text.","Art. 4 gives effect from 1 January 2023, first applied to holiday year 2024 (holiday service year 2023). Later amendments and the current consolidated wording were not checked; current applicability is unverified.","These rules concern white-collar workers (bedienden) and their holiday pay paid by the employer; construction manual workers (PC 124) receive holiday pay through the holiday fund. Flie computes no holiday pay.","Double holiday pay is paid at the main holiday after deducting double holiday pay already paid under art. 46, § 1 (art. 48, third paragraph); its computation under arts. 38 and 39 is not in this source.","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e10"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 1, Art. 2, Art. 4."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-89086708-f962-42dd-ad41-f5640f4891e1

- inputSha256: `348946a6c7c20e9a1ad10f9ff9836cb55f90d69e15d330a970a536bc7c48823f`
- dependencyDigests: `{}`
- passages: holiday-royal-decree-2023-09-28/p-0404465a7ac9a9661b7e265c (cited), holiday-royal-decree-2023-09-28/p-bd6827b9b3b661ca8f3fab1f (cited), holiday-royal-decree-2023-09-28/p-c63f90f97839e0e02b7b7316 (context), holiday-royal-decree-2023-09-28/p-82b9c1a9382390ce2f57f661 (context), holiday-royal-decree-2023-09-28/p-455d52c16fc22e8f99cfd63a (context), holiday-royal-decree-2023-09-28/p-6820c2ee390f9b19f28d8d95 (cited), holiday-royal-decree-2023-09-28/p-bd1f6f19fab35994cfa9c27f (context), holiday-royal-decree-2023-09-28/p-541552d09fe54a817cf638a9 (context), holiday-royal-decree-2023-09-28/p-1853e04492e947b02d2951f5 (cited), holiday-royal-decree-2023-09-28/p-a1746485c6fb4c3d678871b2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-89086708-f962-42dd-ad41-f5640f4891e1","kind":"deadline","title":"White-collar departure holiday pay: final correction in December or at the end of the contract, reported on the payslip","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-bd6827b9b3b661ca8f3fab1f","quote":"In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst brengt de werkgever eventuele correcties aan"},{"id":"e2","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-bd6827b9b3b661ca8f3fab1f","quote":"door middel van de loonfiche op de hoogte van het ingehouden/uitbetaalde bedrag."},{"id":"e3","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-bd6827b9b3b661ca8f3fab1f","quote":"Het eventueel door de werkgever te veel betaalde enkel vakantiegeld wordt beschouwd als een voorschot in geld in de zin van artikel 23 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers."},{"id":"e4","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-0404465a7ac9a9661b7e265c","quote":"In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst zal de werkgever eventuele correcties aanbrengen"},{"id":"e5","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-6820c2ee390f9b19f28d8d95","quote":"Er is een tweede berekeningsmoment of eindverrekening op het ogenblik van de loonafrekening die betrekking heeft op de periode van december of ten vroegste aan het einde van de arbeidsovereenkomst."},{"id":"e6","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-1853e04492e947b02d2951f5","quote":"Inwerkingtreding : 1 januari 2023"}],"actor":{"text":"Employer of a white-collar worker who took holiday under a holiday certificate from a previous employer.","evidenceIds":["e1"]},"action":{"text":"Makes any corrections arising from the difference between the 10% single holiday pay paid during the holiday year, the days earned with the previous employer and the single holiday pay actually owed, net of what the previous employer already paid; informs the worker of the amount withheld or paid through the payslip.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"Single holiday pay overpaid by the employer is treated as a cash advance under art. 23 of the Wage Protection Act.","evidenceIds":["e3"]}],"timing":[{"text":"In the month of December of the holiday year or, at the earliest, at the end of the employment contract (the report: the December pay settlement).","evidenceIds":["e1","e4","e5"]}],"quantities":[{"text":"Reference rate: single holiday pay of 10%.","evidenceIds":["e1"]}],"limitations":["Research package rq-7e804500f137ab6f83218e2e14cadece; reading of the royal decree of 28 September 2023 (Gazette 18 October 2023, numac 2023046064) as published on Justel, amending arts. 46, 48 and 49 of the royal decree of 30 March 1967; not a consolidated text.","Art. 4 gives effect from 1 January 2023, first applied to holiday year 2024 (holiday service year 2023). Later amendments and the current consolidated wording were not checked; current applicability is unverified.","These rules concern white-collar workers (bedienden) and their holiday pay paid by the employer; construction manual workers (PC 124) receive holiday pay through the holiday fund. Flie computes no holiday pay.","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e6"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 2, Art. 1, Art. 5."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-c5c5acb5-ac16-4274-b895-3655b20c7bb8

- inputSha256: `6929a55b2f4d25b11030deb28ca14bba6242db21bd6322849dc10ceef769dfc3`
- dependencyDigests: `{}`
- passages: holiday-royal-decree-2023-09-28/p-0404465a7ac9a9661b7e265c (context), holiday-royal-decree-2023-09-28/p-bd6827b9b3b661ca8f3fab1f (cited), holiday-royal-decree-2023-09-28/p-c63f90f97839e0e02b7b7316 (cited), holiday-royal-decree-2023-09-28/p-bfcf92a98e2e2a957f464807 (context), holiday-royal-decree-2023-09-28/p-9b4ebe04115c3db58f1b9e17 (context), holiday-royal-decree-2023-09-28/p-26112325693922c2284629b5 (cited), holiday-royal-decree-2023-09-28/p-ea508dfe678e3cd1c68b9b26 (context), holiday-royal-decree-2023-09-28/p-541552d09fe54a817cf638a9 (context), holiday-royal-decree-2023-09-28/p-1853e04492e947b02d2951f5 (cited), holiday-royal-decree-2023-09-28/p-a1746485c6fb4c3d678871b2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c5c5acb5-ac16-4274-b895-3655b20c7bb8","kind":"obligation","title":"White-collar holiday pay offsetting: employer gives a detailed overview of the calculation on request","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-bd6827b9b3b661ca8f3fab1f","quote":"De werkgever stelt de bediende, op diens verzoek, via het meest geschikte kanaal in een begrijpelijk overzicht uitvoerig in kennis van de toegepaste berekeningswijze en de verrekeningsregels."},{"id":"e2","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-c63f90f97839e0e02b7b7316","quote":"De werkgever stelt de bediende, op diens verzoek, via het meest geschikte kanaal in een begrijpelijk overzicht uitvoerig in kennis van de toegepaste berekeningswijze en de verrekeningsregels."},{"id":"e3","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-26112325693922c2284629b5","quote":"via het meest geschikte kanaal (elektronisch of op papier)"},{"id":"e4","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-1853e04492e947b02d2951f5","quote":"Inwerkingtreding : 1 januari 2023"}],"actor":{"text":"Employer applying the offsetting of arts. 48 or 49 of the 1967 decree to a white-collar worker.","evidenceIds":["e1","e2"]},"action":{"text":"Informs the worker in detail, in a comprehensible overview, of the calculation method applied and the offsetting rules.","evidenceIds":["e1","e2"]},"conditions":[{"text":"On the worker's request, through the most suitable channel (the report: electronic or paper).","evidenceIds":["e1","e3"]}],"limitations":["Research package rq-7e804500f137ab6f83218e2e14cadece; reading of the royal decree of 28 September 2023 (Gazette 18 October 2023, numac 2023046064) as published on Justel, amending arts. 46, 48 and 49 of the royal decree of 30 March 1967; not a consolidated text.","Art. 4 gives effect from 1 January 2023, first applied to holiday year 2024 (holiday service year 2023). Later amendments and the current consolidated wording were not checked; current applicability is unverified.","These rules concern white-collar workers (bedienden) and their holiday pay paid by the employer; construction manual workers (PC 124) receive holiday pay through the holiday fund. Flie computes no holiday pay.","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e4"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 2, Art. 3."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-0751ac2f-79d3-4d63-b3c0-cc1401ffbd1e

- inputSha256: `7e68ef2fd5b19ef7ec8b30b91cf6a92f469de88669eeae750b9e9e4812388ec7`
- dependencyDigests: `{}`
- passages: joint-committee-royal-decree-1973-05-18/p-a74c224de0380077f9dbcac7 (context), joint-committee-royal-decree-1973-05-18/p-44b867ececa1090eb17ca268 (cited), joint-committee-royal-decree-1973-05-18/p-6053895cd1aba1a1757b0c7a (cited), joint-committee-royal-decree-1973-05-18/p-4d46ac4c70ccc09d24e8b2dc (cited), joint-committee-royal-decree-1973-05-18/p-8326da865d05c730c1d7cff0 (context), joint-committee-royal-decree-1973-05-18/p-23ee5baef45aabfe2937b550 (cited), joint-committee-royal-decree-1973-05-18/p-f738530bc066ed30459a3480 (context), joint-committee-royal-decree-1973-05-18/p-c51e3a6f54f56908317daf9c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0751ac2f-79d3-4d63-b3c0-cc1401ffbd1e","kind":"definition","title":"Joint Committee for upholstery and woodworking: workers in general in furniture, wood-product and related branches","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-44b867ececa1090eb17ca268","quote":"bevoegd voor de werknemers in het algemeen en de werkgevers uit volgende bedrijfstakken of ondernemingen]1 :"},{"id":"e2","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-44b867ececa1090eb17ca268","quote":"het vervaardigen en afwerken van meubelen en van hun versiering, ongeacht de aangewende techniek, metalen meubelen uitgezonderd;"},{"id":"e3","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-44b867ececa1090eb17ca268","quote":"het vervaardigen van panelen en parkettegels, het vervaardigen van triplex, multiplex en strookhout en het vervaardigen van panelen uit veredeld hout;"},{"id":"e4","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-44b867ececa1090eb17ca268","quote":"het vervaardigen van, de handel in en het plaatsen van lijsten en van lijstwerk;"},{"id":"e5","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-6053895cd1aba1a1757b0c7a","quote":"in niet-metalen meubelen, met of zonder verdere afwerking, levering, plaatsing, onderhoud, herstelling"},{"id":"e6","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-6053895cd1aba1a1757b0c7a","quote":"van verpakkingen in hoofdzaak bestaande uit hout, houtvezelplaten, spaanderplaten of uit multiplex"},{"id":"e7","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-23ee5baef45aabfe2937b550","quote":"Inwerkingtreding : 4 augustus 1973"},{"id":"e8","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-4d46ac4c70ccc09d24e8b2dc","quote":"voor de bedienden van de ondernemingen die ressorteren onder het Paritair Comit"},{"id":"e9","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-6053895cd1aba1a1757b0c7a","quote":"en voor zover de onderneming niet ressorteert onder het Paritair Comit"},{"id":"e10","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-4d46ac4c70ccc09d24e8b2dc","quote":"is niet bevoegd voor de ondernemingen gelijkgesteld met ondernemingen die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair Comit"},{"id":"e11","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-4d46ac4c70ccc09d24e8b2dc","quote":"voor het vervoer en de logistiek, behalve als deze activiteiten een onlosmakelijk onderdeel vormen van een productie- of handelsactiviteit.) <KB 2007-05-07/45, art. 2, 005; Inwerkingtreding : 10-06-2007>"},{"id":"e12","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-4d46ac4c70ccc09d24e8b2dc","quote":"(1)<KB 2021-03-28/03, art. 1, 006; Inwerkingtreding : 01-04-2021>"},{"id":"e13","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-4d46ac4c70ccc09d24e8b2dc","quote":"(2)<KB 2021-03-28/03, art. 2, 006; Inwerkingtreding : 01-04-2021>"},{"id":"e14","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-44b867ececa1090eb17ca268","quote":"het vervaardigen van houten voorwerpen bestemd voor het bouwbedrijf voor zover de hoofdactiviteit van de onderneming bestaat uit het vervaardigen van die voorwerpen en met dien verstande dat de arbeidsvoorwaarden, geldig voor de ondernemingen die tot het ressort van het Paritair Comit"},{"id":"e15","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-44b867ececa1090eb17ca268","quote":"voor het bouwbedrijf behoren, van toepassing zijn op de werklieden tewerkgesteld aan het plaatsen van voormelde houten voorwerpen;"},{"id":"e16","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-4d46ac4c70ccc09d24e8b2dc","quote":"<KB 2021-03-28/03, art. 2, 006; Inwerkingtreding : 01-04-2021>"}],"actor":{"text":"Joint Committee for upholstery and woodworking (Paritair Comité voor de stoffering en de houtbewerking).","evidenceIds":["e1"]},"action":{"text":"Is competent, since 1 April 2021 for employees in general (manual and white-collar), for the branches listed in art. 1, among them making and finishing non-metal furniture, panels, parquet tiles and plywood, frames and mouldings (including their fitting), wholesale and retail of non-metal furniture with delivery and fitting (unless the undertaking falls under the committee for large retail undertakings or for department stores), and wooden packaging; and making wooden objects intended for the building trade where making those objects is the undertaking's main activity, on the understanding that the working conditions valid for undertakings under the Joint Committee for the building trade apply to the workers employed in fitting those wooden objects (art. 1, 3°; the same rule is stated on its own in lk-54a13d0e-2324-4465-b1a9-44ce01c4e8c4).","evidenceIds":["e1","e2","e3","e4","e5","e6","e9","e14","e15"]},"exceptions":[{"text":"It is not competent for undertakings assimilated to undertakings that carry out exclusively logistics activities for third parties as defined in the scope of the Joint Committee for transport and logistics, unless those activities are an inseparable part of a production or trading activity (paragraph inserted by the royal decree of 7 May 2007, art. 2, in force 10 June 2007).","evidenceIds":["e10","e11"]},{"text":"Since 1 April 2021 it is not competent either for the white-collar staff of undertakings under the Joint Committee for independent retail or the Joint Committee for white-collar staff in international trade, transport and logistics (royal decree of 28 March 2021, art. 2).","evidenceIds":["e8","e13"]}],"timing":[{"text":"Entry into force of the decree 4 August 1973; the competence for employees in general was introduced by the royal decree of 28 March 2021, art. 1, in force 1 April 2021 (marked [1], footnote (1)).","evidenceIds":["e7","e1","e12"]}],"limitations":["Research package rq-b48ea48076a510a70a6594ec40e4b48f; reading of the royal decree of 18 May 1973 setting up the Joint Committee for upholstery and woodworking (Gazette 25 July 1973, numac 1973051807), Justel consolidated text updated to 1 April 2021.","Archived metadata: entry into force 4 August 1973; latest amendment shown in force 1 April 2021. Later changes not verified; current applicability is unverified. The committee number does not appear in the text.","Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. Membership follows the undertaking's main activity and worker category, which this text alone cannot establish for a given company.","The reading that '[1 ...]1' marks the 2021 change follows the footnote markers in the archived page; confirm against the 2021 decree.","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions.","LR5 improvement 2026-12-11: the logistics exclusion now has its own quotes and states its proviso (not where the logistics activities are an inseparable part of a production or trading activity), dated 10 June 2007; the white-collar exclusion is a separate exception dated 1 April 2021 by footnote (2); the 2021 dating of the general competence is now quoted from footnote (1); art. 1, 3° (wooden objects for the building trade, main-activity condition, construction working conditions for fitters) is named in the action. The royal decree of 28 March 2021 itself is not archived; the dates rest on the Justel footnotes. Formal review reset because it bound the previous digest."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e16"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-5d4005b8-410b-4fc2-af63-613b833769fa

- inputSha256: `6725a883488b38b095da11bf6b13ed3eaef6fa5278e28bd060b7ec9336e46784`
- dependencyDigests: `{}`
- passages: judicial-code-part-5-seizure-1967/p-5c2fb5b5be282664ca75eeae (context), judicial-code-part-5-seizure-1967/p-a91bc3fc6b273bd6d843e301 (cited), judicial-code-part-5-seizure-1967/p-fa421cbd0164e47cb298d7c8 (cited), judicial-code-part-5-seizure-1967/p-cc78ab7e40943ef9b729fcf5 (context), protected-income-code-royal-decree-2006-07-04/p-f79da04446e805b5521cbadf (context), protected-income-code-royal-decree-2006-07-04/p-7d031fe6973dd84dd1c9c912 (cited), protected-income-code-royal-decree-2006-07-04/p-92a6634f1aa4fb02c991b4e3 (context), protected-income-code-royal-decree-2006-07-04/p-d807ba2d8cb6bcddd5d22181 (cited), protected-income-code-royal-decree-2006-07-04/p-11a36fafd1f77dd5ebcd1f1b (cited), protected-income-code-royal-decree-2006-07-04/p-d0913673003060d6c5d68ba5 (context), protected-income-code-royal-decree-2006-07-04/p-1ea3632910de7047a6b9c9be (context), protected-income-code-royal-decree-2006-07-04/p-f4f9245b1260408373440ad2 (cited), protected-income-code-royal-decree-2006-07-04/p-cc091d9cf916bf43a1c0d66e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5d4005b8-410b-4fc2-af63-613b833769fa","kind":"obligation","title":"An employer paying wages or other protected income into a current account gives its bank the special protected-income code, so the account statement shows it; omitting the code is a level-1 offence with a fine of at most EUR 40,000 (Judicial Code art. 1411bis)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-a91bc3fc6b273bd6d843e301","quote":"De opdrachtgever van de betaling op een zichtrekening van een bedrag als bedoeld in de artikelen 1409 en 1410,"},{"id":"e2","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-a91bc3fc6b273bd6d843e301","quote":"die hem op haar beurt meedeelt aan de kredietinstelling waarbij die zichtrekening aangehouden wordt."},{"id":"e3","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-a91bc3fc6b273bd6d843e301","quote":"de nadere regels die het mogelijk maken een bijzondere code bij de in de artikelen 1409, 1409bis en 1410 bedoelde bedragen te vermelden op het ogenblik waarop deze bedragen ingeschreven worden op de creditzijde van de zichtrekening."},{"id":"e4","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-a91bc3fc6b273bd6d843e301","quote":"Deze bijzondere code wordt vermeld op het uittreksel van de zichtrekening."},{"id":"e5","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-a91bc3fc6b273bd6d843e301","quote":"die verzuimt een bijzondere code toe te kennen of die verzuimt deze mee te delen aan zijn financi"},{"id":"e6","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-a91bc3fc6b273bd6d843e301","quote":"een straf van niveau 1, waarbij in afwijking van de artikelen 36 en 38 van het Strafwetboek de geldboete ten hoogste 40.000 euro bedraagt"},{"id":"e7","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-a91bc3fc6b273bd6d843e301","quote":"De opdrachtgever van een betaling die frauduleus een bijzondere code toekent aan andere bedragen dan die bedoeld in de artikelen 1409, 1409bis of 1410, wordt gestraft met"},{"id":"e8","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-a91bc3fc6b273bd6d843e301","quote":"Het vorige lid is niet van toepassing op de opdrachtgevers van de bedragen als bedoeld bij de artikelen 1409bis en 1410,"},{"id":"e9","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-a91bc3fc6b273bd6d843e301","quote":"zijn eveneens van toepassing op de in die artikelen bedoelde bedragen indien ze worden gecrediteerd op een zichtrekening"},{"id":"e10","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-a91bc3fc6b273bd6d843e301","quote":"Bedragen die de werkgever van de schuldenaar stort op een zichtrekening van de schuldenaar worden vermoed, tot anders bewezen is, gedeeltelijk onvatbaar te zijn voor beslag of overdracht"},{"id":"e11","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-a91bc3fc6b273bd6d843e301","quote":"(1)<W 2026-03-30/01, art. 80, 148; Inwerkingtreding : 01-09-2026>"},{"id":"e12","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-fa421cbd0164e47cb298d7c8","quote":"gelden de beperkingen en uitsluitingen waarin de artikelen 1409, 1409bis en 1410 voorzien gedurende een periode van dertig dagen vanaf de inschrijving van deze bedragen op de creditzijde van de zichtrekening."},{"id":"e13","sourceId":"protected-income-code-royal-decree-2006-07-04","passageId":"p-7d031fe6973dd84dd1c9c912","quote":"vermeldt de opdrachtgever de volgende codes in de overschrijvingsopdracht wanneer een bedrag bedoeld in de artikelen 1409, 1409bis en 1410 van hetzelfde Wetboek gecrediteerd wordt op een zichtrekening bij een kredietinstelling door middel van een overschrijving"},{"id":"e14","sourceId":"protected-income-code-royal-decree-2006-07-04","passageId":"p-7d031fe6973dd84dd1c9c912","quote":"de drie tekens /A/ voor de bedragen beoogd in de artikelen 1409,"},{"id":"e15","sourceId":"protected-income-code-royal-decree-2006-07-04","passageId":"p-7d031fe6973dd84dd1c9c912","quote":"de drie tekens /B/ voor de bedragen beoogd in de artikelen 1409,"},{"id":"e16","sourceId":"protected-income-code-royal-decree-2006-07-04","passageId":"p-7d031fe6973dd84dd1c9c912","quote":"de drie tekens /C/ voor de bedragen beoogd in artikel 1410,"},{"id":"e17","sourceId":"protected-income-code-royal-decree-2006-07-04","passageId":"p-7d031fe6973dd84dd1c9c912","quote":"De letters A, B, C moeten steeds een hoofdletter zijn."},{"id":"e18","sourceId":"protected-income-code-royal-decree-2006-07-04","passageId":"p-7d031fe6973dd84dd1c9c912","quote":"De opdrachtgever vermeldt de code, gevolgd door een spatie, in de eerste vakjes van de ruimte voor vrije mededelingen, voor enige andere mededeling."},{"id":"e19","sourceId":"protected-income-code-royal-decree-2006-07-04","passageId":"p-d807ba2d8cb6bcddd5d22181","quote":"krijgen de bedragen, die de werkgever van de schuldenaar door middel van een overschrijving of in contanten betaalt op een zichtrekening van de schuldenaar, de code /A/."},{"id":"e20","sourceId":"protected-income-code-royal-decree-2006-07-04","passageId":"p-11a36fafd1f77dd5ebcd1f1b","quote":"Op 1 januari 2007 treden in werking :"},{"id":"e21","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-a91bc3fc6b273bd6d843e301","quote":"<W 2026-03-30/01, art. 80, 148; Inwerkingtreding : 01-09-2026>"},{"id":"e22","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-fa421cbd0164e47cb298d7c8","quote":"<Ingevoegd bij W 2005-12-27/31, art. 5; Inwerkingtreding : 01-01-2007>"},{"id":"e23","sourceId":"protected-income-code-royal-decree-2006-07-04","passageId":"p-f4f9245b1260408373440ad2","quote":"Inwerkingtreding : 1 januari 2007"}],"actor":{"text":"The payer (opdrachtgever) of wages or other amounts protected by Judicial Code arts. 1409 and 1410 paid into a current account, typically the employer paying wages.","evidenceIds":["e1"]},"action":{"text":"Gives the special code, set by royal decree, to its own financial institution, which passes it on to the credit institution holding the account, so that the code appears with the credit on the account statement.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The protection of arts. 1409 and 1410 continues when the amounts are credited to a current account, for thirty days from the credit; amounts an employer pays into the debtor’s account are presumed, until the contrary is proven, to be partly protected.","evidenceIds":["e9","e12","e10"]},{"text":"The royal decree of 4 July 2006 sets the code: in the transfer order the payer puts the three characters /A/ (amounts of arts. 1409 § 1 and 1409bis), /B/ (arts. 1409 § 1bis and 1410 § 1) or /C/ (art. 1410 § 2), with a capital letter and followed by a space, at the very start of the free-communication field, before any other text; amounts an employer pays into the debtor’s current account get code /A/.","evidenceIds":["e13","e14","e15","e16","e17","e18","e19"]}],"exceptions":[{"text":"The penalty for omitting the code does not apply to payers of amounts under art. 1409bis and art. 1410 § 1, 1° (court-awarded maintenance).","evidenceIds":["e8"]}],"timing":[{"text":"The current penalty wording (level 1, fine of at most EUR 40,000) was inserted by the Act of 30 March 2026, in force 1 September 2026.","evidenceIds":["e11"]},{"text":"The royal decree of 4 July 2006 and arts. 4 to 8 of the Act of 27 December 2005 (which inserted art. 1411bis) entered into force on 1 January 2007.","evidenceIds":["e20"]}],"quantities":[{"text":"Omitting to assign the code or to pass it to the financial institution, and fraudulently assigning it to other amounts, are each punished with a level-1 penalty, the fine being at most EUR 40,000.","evidenceIds":["e5","e6","e7"]}],"limitations":["Follow-up of batches P1-051 to P1-055 on 8 December 2026: the source was archived after those batches, so there is no research package; see docs/legal-knowledge/research-results/p1-051-055-followup.md.","Source: Judicial Code Part V (judicial-code-part-5-seizure-1967), Justel consolidated Dutch text; the latest amendment seen in the passages read takes effect on 1 September 2026. The passages have no version ID; force on the research date (8 December 2026) and later amendments were not verified against the Belgian Official Gazette.","The extracted Justel text replaces accented characters, degree signs and the section sign with a replacement character; quotes are cut to avoid those characters, so some quotes stop mid-phrase. Read the original before relying on the wording.","Second reading of 9 December 2026: the royal decree of 4 July 2006 that defines the code is archived (protected-income-code-royal-decree-2006-07-04, Justel text, which lists one amending decree of 13 December 2006 for art. 5) and its arts. 1, 3 and 4 were read and added; the paragraph signs after \"1409\" and \"1410\" in the quoted code lines are replacement characters in the extract. Art. 2 (cash payments) and later amendments were not analysed. What a level-1 penalty means under the Criminal Code was not read.","For Flie: Flie makes no payments and its payroll file goes to a payroll provider; if Flie ever produced wage payment files, the protected-income code (/A/ for wages under the royal decree of 4 July 2006) would be needed at the start of the free communication. Flie must not claim that a payment file meets this article. This is an interpretation.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e21","e22","e23"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 1411bis, Art. 1411ter, Art. 1, Art. 3, Art. 4. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-5546fcc4-5703-4e5b-9f81-4a9fe4bdd9b1

- inputSha256: `32ada9d10eb0bee008ee1abe78a6ba4dac195deb4a9b60aaaef5a3def6fd2f7d`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-436105e921b38c5a30d79880 (context), labour-act-1971/p-c7f7c64dcd1660ca97aed747 (cited), labour-act-1971/p-cb2041321b97f068b281ac6e (cited), labour-act-1971/p-a78e32927b256e29166ba5f4 (cited), labour-act-1971/p-fc1c4325b62d3bf7b7bdc380 (context), labour-act-1971/p-63a66554b15e01dd15b1e5db (context), labour-act-1971/p-ba68551f3619e2bbedddbe16 (cited), labour-act-1971/p-f35053acdc31aa97756e2642 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5546fcc4-5703-4e5b-9f81-4a9fe4bdd9b1","kind":"prohibition","title":"Sunday work is prohibited, with limited exceptions for upkeep, accidents, urgent work and royally designated works","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-c7f7c64dcd1660ca97aed747","quote":"Art. 11. Het is verboden werknemers 's zondags tewerk te stellen."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-cb2041321b97f068b281ac6e","quote":"in zoverre de normale exploitatie van het bedrijf het niet mogelijk maakt ze op een andere dag van de week uit te voeren :"},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-cb2041321b97f068b281ac6e","quote":"arbeid verricht om het hoofd te bieden aan een voorgekomen of dreigend ongeval;"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-cb2041321b97f068b281ac6e","quote":"dringende arbeid aan machines of materieel en arbeid die door een onvoorziene noodzakelijkheid wordt vereist;"},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-a78e32927b256e29166ba5f4","quote":"De werknemers mogen 's zondags tewerkgesteld worden in de bedrijven of voor het uitvoeren van werken aangewezen door de Koning."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-cb2041321b97f068b281ac6e","quote":"toezicht op de bedrijfsruimte;"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-cb2041321b97f068b281ac6e","quote":"schoonmaken, herstellen en onderhouden, in zover deze werkzaamheden voor de regelmatige voortzetting van het bedrijf nodig zijn, alsmede de werkzaamheden buiten de produktie, die nodig zijn voor de regelmatige hervatting van het bedrijf de volgende dag;"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-cb2041321b97f068b281ac6e","quote":"arbeid om beschadiging van grondstoffen of voortbrengselen te voorkomen."},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-ba68551f3619e2bbedddbe16","quote":"Inwerkingtreding : 9 april 1971"}],"actor":{"text":"Employers covered by chapter III, section 1 (Sunday rest).","evidenceIds":["e1"]},"action":{"text":"Must not employ employees on Sunday.","evidenceIds":["e1"]},"exceptions":[{"text":"Art. 12: supervision of premises; cleaning, repair and maintenance needed for regular continuation or next-day restart; work to deal with an accident that happened or threatens; urgent work on machines or equipment or work required by an unforeseen necessity; work to prevent damage to raw materials or products; only insofar as normal operation does not allow another weekday.","evidenceIds":["e2","e3","e4","e6","e7","e8"]},{"text":"Art. 13: Sunday work in undertakings or for works designated by the King.","evidenceIds":["e5"]}],"limitations":["Research package rq-20e643e5175f2231c924e4357ca54307; reading of the Labour Act of 16 March 1971 (numac 1971031602), Justel consolidated text updated to 1 June 2026 (archived copy saved from Chrome).","The consolidation is dated 1 June 2026; amendments after that date (for example any further changes by the Act of 18 May 2026 or later acts) were not checked. The effective date of each quoted wording is only as shown in the inline Justel amendment notes; current applicability is unverified.","Arts. 14 and following (retail and other cases) are covered separately or not at all. Art. 16 (catch-up rest within six days) and the notification of a Saturday/Sunday derogation to the social inspection under the royal decree of 30 May 1960 are outside the quoted passages. Flie may warn but must not block a Sunday entry on this basis.","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions.","Opus review 2026-12-10: added e6 to e8 for the art. 12 items (supervision of premises; cleaning, repair and maintenance; preventing damage to raw materials or products) that the exception named without a quote. For construction works the Act of 6 April 1960 (construction-works-act-1960, art. 4) has its own Sunday ban, not cited here; art. 3 of the Labour Act excludes some persons from this section.","Update 2026-12-10: two royal decrees designating Sunday work under art. 13 are now archived: the royal decree of 3 December 1987 (sunday-work-distribution-royal-decree-1987-12-03, citing arts. 13 and 14, § 1; five distribution-sector joint committees: food trade, independent retail, food chains, large retail, department stores) and the royal decree of 9 November 1979 (sunday-work-education-boarding-royal-decree-1979-11-09, citing arts. 13, 19 and 23; staff needed for the upkeep, education and care of residents in establishments of the joint committee for education and boarding homes). Neither covers construction (PC 124): for a construction employer the art. 13 exception still rests on no archived decree, and Sunday site work remains under the art. 11 prohibition, the art. 12 exceptions and the Act of 6 April 1960."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1971-04-09","evidenceIds":["e9"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 11, Art. 12, Art. 13."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-3494d022-062a-4e4d-89a4-df65c02cabec

- inputSha256: `07e5f83330c5422e7cc530c27d472970b8fc91f7f7eb4f3dc2388d55f80a73b6`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-fc1c4325b62d3bf7b7bdc380 (context), labour-act-1971/p-a6e78a280b8b4f7b594cffef (cited), labour-act-1971/p-56896541c7333c44d793c993 (context), labour-act-1971/p-63a66554b15e01dd15b1e5db (context), labour-act-1971/p-ba68551f3619e2bbedddbe16 (cited), labour-act-1971/p-f35053acdc31aa97756e2642 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3494d022-062a-4e4d-89a4-df65c02cabec","kind":"exception","title":"Labour Act art. 15: the King may allow Sunday work twelve times a year, at most four consecutive weeks, in seasonal undertakings and in open-air undertakings hampered by bad weather","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-a6e78a280b8b4f7b594cffef","quote":"Art. 15. De Koning kan toestaan dat de werknemers twaalf maal per jaar 's zondags tewerkgesteld worden, zonder dat evenwel meer dan vier opeenvolgende weken van dit recht mag gebruik worden gemaakt :"},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-a6e78a280b8b4f7b594cffef","quote":"in bedrijven die gedurende slechts een gedeelte van het jaar werken of waarin gedurende zekere seizoenen van het jaar intenser wordt gewerkt;"},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-a6e78a280b8b4f7b594cffef","quote":"in bedrijven die in openlucht worden uitgeoefend en waarin de arbeid kan worden belemmerd door ongunstig weder."},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-ba68551f3619e2bbedddbe16","quote":"Inwerkingtreding : 9 april 1971"}],"actor":{"text":"The King (by royal decree); the permission then covers employers in the undertakings named.","evidenceIds":["e1"]},"action":{"text":"May allow employees to be employed on Sunday, as an exception to the art. 11 Sunday-work prohibition.","evidenceIds":["e1"]},"conditions":[{"text":"Only in undertakings that work only part of the year or work more intensely in certain seasons (1°), or undertakings carried on in the open air where work can be hampered by bad weather (2°).","evidenceIds":["e2","e3"]}],"timing":[{"text":"The right may not be used for more than four consecutive weeks.","evidenceIds":["e1"]}],"quantities":[{"text":"Twelve times (Sundays) per year.","evidenceIds":["e1"]}],"limitations":["Added 9 December 2026 outside the research queue: the Fable check of the P1-035 Labour Act propositions found arts. 15 and 16 uncovered. Reading of the Labour Act of 16 March 1971 (numac 1971031602), Justel consolidated text updated to 1 June 2026; the Act of 18 May 2026 amends only arts. 35 to 38, so these articles are unchanged by it.","Art. 15 does not itself permit Sunday work: it needs a royal decree. No royal decree under art. 15 for construction (PC 124) or open-air work is archived, so whether construction employers may use these twelve Sundays is unverified. Flie may warn but must not treat a Sunday entry as permitted on this basis.","The link to the art. 11 prohibition is drawn from the Act's structure (chapter III, section 1); art. 11 is in proposition lk-5546fcc4-5703-4e5b-9f81-4a9fe4bdd9b1. Catch-up rest under art. 16 is a separate proposition.","Second-reader check 2026-12-09: claims and quotes unchanged; context added. The archive was searched for a royal decree under art. 13 or art. 15 and for a PC 124 agreement on Sunday work: none found. For construction two archived texts stand next to art. 15 and are not part of this proposition: the Act of 6 April 1960 on the execution of construction works forbids the listed works on Sunday (construction-works-act-1960, art. 4, 3°) and keeps the working-time and rest-day derogations only with notice to the Minister and with work rules available on site (art. 5); and the PC 124 working-time agreement of 22 December 2005 spreads the week over the first five days with compulsory rest on Saturday and Sunday (pc124-cao-2005-12-22-working-time, art. 8; its current force is not checked). Art. 3 of the Labour Act excludes certain persons from chapter III, section 1.","The archived Justel HTML contains legacy-encoded characters rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","Update 2026-12-10: two royal decrees on Sunday work are now archived, and neither implements art. 15. The royal decree of 3 December 1987 (sunday-work-distribution-royal-decree-1987-12-03) cites arts. 13 and 14, § 1 and covers five distribution-sector joint committees; the royal decree of 9 November 1979 (sunday-work-education-boarding-royal-decree-1979-11-09) cites arts. 13, 19 and 23 and covers the joint committee for education and boarding homes. Neither covers construction (PC 124). The limitation that no art. 15 royal decree for construction or open-air work is archived stands; only the statement of the 2026-12-09 check that no art. 13 decree was found is superseded (two are archived, none for PC 124).","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1971-04-09","evidenceIds":["e4"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 15."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-b4159235-6dac-4d6b-8f77-d98ebb17eaf6

- inputSha256: `8ffd56c611392c553161b57533457c358c8da2b062ddebdd2a5b131836f996dd`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-fc1c4325b62d3bf7b7bdc380 (context), labour-act-1971/p-a6e78a280b8b4f7b594cffef (cited), labour-act-1971/p-56896541c7333c44d793c993 (context), labour-act-1971/p-63a66554b15e01dd15b1e5db (context), labour-act-1971/p-ba68551f3619e2bbedddbe16 (cited), labour-act-1971/p-f35053acdc31aa97756e2642 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b4159235-6dac-4d6b-8f77-d98ebb17eaf6","kind":"obligation","title":"Labour Act art. 15: an employer who has Sunday work done under the twelve-Sundays permission notifies the official designated by the King within 24 hours","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-a6e78a280b8b4f7b594cffef","quote":"De werkgever die zondagsarbeid met toepassing van het eerste lid doet verrichten, brengt dit binnen vierentwintig uur ter kennis van de door de Koning aangewezen ambtenaar."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-ba68551f3619e2bbedddbe16","quote":"Inwerkingtreding : 9 april 1971"}],"actor":{"text":"An employer who has Sunday work done under art. 15, first paragraph.","evidenceIds":["e1"]},"action":{"text":"Must notify the official designated by the King.","evidenceIds":["e1"]},"conditions":[{"text":"Applies only to Sunday work done under art. 15, first paragraph (the royal permission for seasonal or open-air undertakings).","evidenceIds":["e1"]}],"timing":[{"text":"Within twenty-four hours.","evidenceIds":["e1"]}],"limitations":["Added 9 December 2026 outside the research queue: the Fable check of the P1-035 Labour Act propositions found arts. 15 and 16 uncovered. Reading of the Labour Act of 16 March 1971 (numac 1971031602), Justel consolidated text updated to 1 June 2026; the Act of 18 May 2026 amends only arts. 35 to 38, so these articles are unchanged by it.","The text does not say whether the 24 hours run from the start or the end of the Sunday work, nor the form of the notice; the designated official and any form are set by royal decree, which is not archived (the social inspection is the likely recipient, unverified).","Second-reader check 2026-12-09: claims and quotes unchanged; context added. No royal decree designating the art. 15 official is archived (searched). Do not confuse this notice with the separate construction notice: under the Act of 6 April 1960 art. 5 and the royal decree of 30 May 1960 art. 2 (construction-works-royal-decree-1960-05-30), use of a working-time or rest-day derogation outside the art. 4 limits is notified in writing to the social inspector of the district at the latest the day before, or within twenty-four hours after the start of the works when that was not possible, unless the work schedule is in the work rules; that is a different duty with a different deadline. The Social Penal Code art. 141 (social-penal-code-2010) sanctions at level 2 unlawful Sunday work and failure to grant the catch-up rest; it does not name the art. 15 notice.","The archived Justel HTML contains legacy-encoded characters rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1971-04-09","evidenceIds":["e2"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 15."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-1fc2838a-c7e0-4a48-b80e-6456fb6c3ce3

- inputSha256: `32d34477c2e0cbfb1d190b75c3a08b46d91e30745e756d08a49f36bb5a236c9d`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-a6e78a280b8b4f7b594cffef (context), labour-act-1971/p-56896541c7333c44d793c993 (cited), labour-act-1971/p-30572a674f52503287340477 (context), labour-act-1971/p-63a66554b15e01dd15b1e5db (context), labour-act-1971/p-ba68551f3619e2bbedddbe16 (cited), labour-act-1971/p-f35053acdc31aa97756e2642 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1fc2838a-c7e0-4a48-b80e-6456fb6c3ce3","kind":"obligation","title":"Labour Act art. 16: catch-up rest within six days after Sunday work (full day above four hours, at least half a day otherwise)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-56896541c7333c44d793c993","quote":"De werknemers die zondagsarbeid verrichten met toepassing van de artikelen 12, 13, 14 en 15, hebben recht op inhaalrust in de loop van de zes dagen die op de bewuste zondag volgen."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-56896541c7333c44d793c993","quote":"De rusttijd bedraagt een volle dag, indien de zondagsarbeid langer dan vier uren heeft geduurd en ten minste een halve dag indien hij niet langer dan vier uren heeft geduurd"},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-56896541c7333c44d793c993","quote":"en op die dag mag niet langer dan vijf uur arbeid worden verricht."},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-56896541c7333c44d793c993","quote":"De Koning kan een andere regeling voor inhaalrust voorschrijven. Hij mag evenwel de in het tweede lid bepaalde duur van de inhaalrust niet wijzigen, tenzij om deze vast te stellen op de werkelijke duur van de verrichte zondagsarbeid."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-ba68551f3619e2bbedddbe16","quote":"Inwerkingtreding : 9 april 1971"}],"actor":{"text":"Employee who performs Sunday work under arts. 12 to 15 of the Labour Act (and the employer granting the rest).","evidenceIds":["e1"]},"action":{"text":"Is entitled to catch-up rest within the six days following that Sunday.","evidenceIds":["e1"]},"conditions":[{"text":"Sunday work performed under one of the derogations of arts. 12, 13, 14 or 15.","evidenceIds":["e1"]}],"exceptions":[{"text":"The King may prescribe a different catch-up rest arrangement, but may not change the duration except to align it with the actual duration of the Sunday work.","evidenceIds":["e4"]}],"timing":[{"text":"Within the six days following the Sunday concerned.","evidenceIds":["e1"]}],"quantities":[{"text":"A full day of rest if the Sunday work lasted more than four hours; at least half a day if it lasted four hours or less, in which case the half day is granted before or after 13:00 (the extracted text has a damaged character in \"voor\") and no more than five hours of work may be performed on that day.","evidenceIds":["e2","e3"]}],"limitations":["Research package rq-d10b393bac42c9a3d738159922fdc88e. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","The archived HTML contains legacy-encoded characters rendered as U+FFFD (for §, °, é and similar); quotes were chosen or cut so that they are exact extracted text.","Arts. 11 to 15 (Sunday rest and its derogations) are not in this package and were not cited; whether a given Sunday work falls under them must be checked.","For PC 124 construction workers, sector collective agreements and royal decree no. 213 (construction) may set specific working-time, overtime and catch-up-rest rules; those texts are not cited here and must be checked separately. No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1971-04-09","evidenceIds":["e5"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 16."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-475ffa10-60fa-4a64-b10c-aa9f1985f58b

- inputSha256: `b8f2355f2ac697ef44f32e0570f40f02df532e8482a3ac805b6ad4443430fefc`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-9489352f5707f2246a382bf7 (context), labour-act-1971/p-ad623f544f59068205dde56b (cited), labour-act-1971/p-3187d811727ce7eb439c21fa (context), labour-act-1971/p-63a66554b15e01dd15b1e5db (context), labour-act-1971/p-ba68551f3619e2bbedddbe16 (cited), labour-act-1971/p-f35053acdc31aa97756e2642 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-475ffa10-60fa-4a64-b10c-aa9f1985f58b","kind":"exception","title":"Labour Act art. 20: daily limit raised to 9 hours (weekly rest day besides Sunday) or 10 hours for workers who cannot return home every day","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-ad623f544f59068205dde56b","quote":"De dagelijkse grens van de arbeidsduur kan op negen uren worden gebracht wanneer de arbeidstijdregeling per week een halve, een hele of meer dan een rustdag behalve de zondag, omvat."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-ad623f544f59068205dde56b","quote":"Ze kan op tien uren worden gebracht voor de werknemers die wegens de afstand van de werkplaats niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-ad623f544f59068205dde56b","quote":"Onder werknemers die niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren, wordt verstaan degenen die gedurende meer dan veertien uren moeten van huis zijn."},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-ad623f544f59068205dde56b","quote":"De berekening van de uren afwezigheid geschiedt vanaf de woon- of verblijfplaats op basis van de dienstregelingen der gemeenschappelijke vervoermiddelen die de werknemer ter beschikking staan."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-ad623f544f59068205dde56b","quote":"De Koning kan de dagelijkse grens waarvan sprake in het eerste lid van deze paragraaf wijzigen. Hij kan eveneens de erin bepaalde regeling uitbreiden tot alle werknemers van een werf of van een werkplaats wanneer de meerderheid van de aldaar tewerkgestelde werknemers niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-ba68551f3619e2bbedddbe16","quote":"Inwerkingtreding : 9 april 1971"}],"actor":{"text":"Employees (and their employers) whose weekly schedule includes a rest day besides Sunday, or who cannot return home every day because of the distance to the workplace.","evidenceIds":["e1","e2"]},"action":{"text":"The daily working-time limit of art. 19 may be raised to nine hours, or to ten hours for workers who cannot return home daily.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Nine hours: the weekly schedule includes a half, a full or more than one rest day besides Sunday.","evidenceIds":["e1"]},{"text":"Ten hours: the worker must be away from home for more than fourteen hours, calculated from the home on the basis of public transport timetables available to the worker.","evidenceIds":["e2","e3","e4"]}],"exceptions":[{"text":"The King may change the ten-hour limit and extend the arrangement to all workers of a site (werf) or workshop where the majority cannot return home every day.","evidenceIds":["e5"]}],"quantities":[{"text":"9 hours; 10 hours; absence of more than 14 hours.","evidenceIds":["e1","e2","e3"]}],"limitations":["Research package rq-d10b393bac42c9a3d738159922fdc88e. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","The archived HTML contains legacy-encoded characters rendered as U+FFFD (for §, °, é and similar); quotes were chosen or cut so that they are exact extracted text.","Relevant to construction sites far from home; whether a royal decree extends it to a particular site was not checked.","For PC 124 construction workers, sector collective agreements and royal decree no. 213 (construction) may set specific working-time, overtime and catch-up-rest rules; those texts are not cited here and must be checked separately. No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1971-04-09","evidenceIds":["e6"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 20."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-ed5bad6d-bb63-4c77-af89-711451fc92ff

- inputSha256: `68aedd42643362919f6be47c72beec084eb7f7a29f90bdb0262d174b3add4ce9`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-1e130b79a7a83599013f3b5a (context), labour-act-1971/p-ee216fdfa4c29a5937de6588 (cited), labour-act-1971/p-8cbac2e29f3698bfaeef673f (cited), labour-act-1971/p-b58b64eeb717814fbde42e44 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ed5bad6d-bb63-4c77-af89-711451fc92ff","kind":"obligation","title":"Labour Act art. 20quater: alternating-week agreement before the cycle starts, refusal reasoned within a month, two weeks' notice to stop, documents kept 5 years, worker protection","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"De werkgever die weigert in te gaan op het verzoek van de werknemer, bedoeld in paragraaf 1, eerste lid, moet deze weigering schriftelijk motiveren en binnen de maand aan de werknemer bezorgen."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"uiterlijk gesloten op het tijdstip waarop de werknemer de arbeidsprestaties binnen de in het kader van het wisselend weekregime overeengekomen cyclus aanvangt."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"Bij toepassing van een wisselend weekregime moet bovendien op elk tijdstip kunnen worden vastgesteld wanneer de cyclus begint."},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"De werknemer heeft het recht om het wisselend weekregime vroegtijdig stop te zetten ten einde zijn oorspronkelijke arbeidsregeling te hervatten, mits hij de werkgever hiervan twee weken voor de start van een nieuwe cyclus op de hoogte brengt."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"Nadien moet het door de werkgever worden bewaard gedurende vijf jaar te rekenen vanaf het einde van de periode waarop het betrekking heeft."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"Nadien moet ze gedurende vijf jaar worden bewaard, te rekenen vanaf de erin vermelde einddatum."},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"Nadien moet zij gedurende een jaar worden bewaard, te rekenen vanaf de dag waarop de erin opgenomen uurroosters niet langer van toepassing zijn."},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-8cbac2e29f3698bfaeef673f","quote":"Het verzoek van de werknemer bedoeld in paragraaf 1, eerste lid, kan geen aanleiding geven tot een nadelige behandeling vanwege de werkgever."},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-8cbac2e29f3698bfaeef673f","quote":"De werkgever stelt geen handelingen die ertoe strekken eenzijdig een einde te maken aan de dienstbetrekking van de werknemer die een verzoek verricht bedoeld in paragraaf 1, eerste lid, behalve om redenen die vreemd zijn aan dit verzoek."},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-8cbac2e29f3698bfaeef673f","quote":"gelden als arbeidsduur voor de berekening van de gemiddelde wekelijkse arbeidsduur die moet worden nageleefd binnen de cyclus."},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-8cbac2e29f3698bfaeef673f","quote":"<Ingevoegd bij W 2022-10-03/06, art. 6, 047; Inwerkingtreding : 20-11-2022>"}],"actor":{"text":"Employer receiving a request for an alternating week regime under art. 20quater.","evidenceIds":["e1","e2"]},"action":{"text":"Concludes the written agreement (with start and end dates, max six months) at the latest when the cycle starts, keeps the start of the cycle ascertainable at all times, reasons any refusal in writing within a month, and keeps request and agreement where the work rules are kept and afterwards for five years.","evidenceIds":["e1","e2","e3","e5","e6"]},"conditions":[{"text":"No detrimental treatment and no unilateral termination because of the request.","evidenceIds":["e8","e9"]}],"exceptions":[{"text":"Termination for reasons unrelated to the request remains possible; the adapted four-week agreement under § 2 is kept for one year after its schedules cease to apply.","evidenceIds":["e7","e9"]}],"timing":[{"text":"Worker may stop early by informing the employer two weeks before the start of a new cycle; public holidays and suspension periods count as working time for the cycle average.","evidenceIds":["e4","e10"]}],"quantities":[{"text":"Retention 5 years (request, agreement); 1 year (§ 2 agreement); 2 weeks' notice to stop.","evidenceIds":["e4","e5","e6","e7"]}],"limitations":["Research package rq-d10b393bac42c9a3d738159922fdc88e. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","The archived HTML contains legacy-encoded characters rendered as U+FFFD (for §, °, é and similar); quotes were chosen or cut so that they are exact extracted text.","Copies of the agreement also go to the worker and, on request, to the prevention committee or union delegation (not quoted).","For PC 124 construction workers, sector collective agreements and royal decree no. 213 (construction) may set specific working-time, overtime and catch-up-rest rules; those texts are not cited here and must be checked separately. No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-20","evidenceIds":["e11"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 20quater. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-ef8569e4-da70-46ef-9dd8-be269ff4d8b3

- inputSha256: `89454385fc7ddb4a8ea68ad84bcc70f38b065e4adc0dece95af96652e1f3e08a`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-1e130b79a7a83599013f3b5a (context), labour-act-1971/p-ee216fdfa4c29a5937de6588 (cited), labour-act-1971/p-8cbac2e29f3698bfaeef673f (cited), labour-act-1971/p-b58b64eeb717814fbde42e44 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ef8569e4-da70-46ef-9dd8-be269ff4d8b3","kind":"exception","title":"Labour Act art. 20quater: alternating week regime (two-week cycle, four weeks in the third quarter) on the full-time worker's written request; max 9 h a day and 45 h a week","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"Het arbeidsreglement kan voorzien dat, op voorafgaandelijk schriftelijk verzoek van de voltijdse werknemer en na het sluiten van de overeenkomst"},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"een wisselend week-regime kan worden toegepast waarbij de bij artikel 19 vastgestelde grenzen worden overschreden. Het verzoek heeft betrekking op een periode van maximum zes maanden en is hernieuwbaar."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"een arbeidsregeling georganiseerd volgens een cyclus die is gespreid over een periode van twee opeenvolgende weken waarbij de prestaties in de eerste week worden gecompenseerd door de prestaties in de tweede week"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"In afwijking hierop kan tijdens het 3de trimester een cyclus zich spreiden over een periode van vier opeenvolgende weken"},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"week: een periode van zeven opeenvolgende dagen, die zich niet noodzakelijk uitstrekt van maandag tot en met zondag."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"ten gevolge van een onvoorziene gebeurtenis in hoofde van de werknemer, kunnen de partijen overeenkomen dat de cyclus zich uitstrekt over een periode van vier opeenvolgende weken."},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"de minimale en maximale dagelijkse arbeidsduur, zonder dat de dagelijkse arbeidsduur negen uren mag overschrijden;"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"de minimale en maximale wekelijkse arbeidsduur, zonder dat de arbeidsduur per week vijfenveertig uren mag overschrijden."},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-8cbac2e29f3698bfaeef673f","quote":"De toepassing van artikel 25bis is enkel toegelaten in de weken waarin een overschrijding van de normale wekelijkse arbeidsduur is voorzien in toepassing van dit artikel."},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-8cbac2e29f3698bfaeef673f","quote":"<Ingevoegd bij W 2022-10-03/06, art. 6, 047; Inwerkingtreding : 20-11-2022>"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-8cbac2e29f3698bfaeef673f","quote":"kunnen worden overschreden in geval van toepassing van de artikelen 25, 25bis en 26."},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-8cbac2e29f3698bfaeef673f","quote":"<Ingevoegd bij W 2022-10-03/06, art. 6, 047; Inwerkingtreding : 20-11-2022>"}],"actor":{"text":"Full-time employee who requests an alternating week regime, and the employer whose work rules provide for it.","evidenceIds":["e1"]},"action":{"text":"The art. 19 limits may be exceeded in a cycle over two consecutive weeks in which hours in the first week are compensated in the second, so that the normal weekly working time is respected on average.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The work rules provide for it; the worker makes a prior written request and a written agreement fixes the cycle.","evidenceIds":["e1"]},{"text":"Work rules state at least the average weekly time, possible days and daily time window, and minimum and maximum daily (max 9 h) and weekly (max 45 h) working time.","evidenceIds":["e7","e8"]}],"exceptions":[{"text":"In the third quarter a cycle may span four consecutive weeks; an unforeseen event affecting the worker may also justify a four-week cycle by written, reasoned request and annexed agreement.","evidenceIds":["e4","e6"]},{"text":"The 9 h/day and 45 h/week limits may be exceeded when arts. 25, 25bis and 26 apply; voluntary overtime under art. 25bis is only allowed in weeks in which the regime provides for exceeding the normal weekly working time.","evidenceIds":["e9","e11"]}],"timing":[{"text":"Request covers at most six months, renewable; a \"week\" is any seven consecutive days; inserted with effect from 20 November 2022.","evidenceIds":["e2","e5","e10"]}],"quantities":[{"text":"Two-week cycle (four weeks in Q3 or after an unforeseen event); max 9 h/day; max 45 h/week; max six months per request.","evidenceIds":["e3","e4","e7","e8"]}],"limitations":["Research package rq-d10b393bac42c9a3d738159922fdc88e. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","The archived HTML contains legacy-encoded characters rendered as U+FFFD (for §, °, é and similar); quotes were chosen or cut so that they are exact extracted text.","Agreement, retention, refusal and protection duties of the same article are a separate proposition.","For PC 124 construction workers, sector collective agreements and royal decree no. 213 (construction) may set specific working-time, overtime and catch-up-rest rules; those texts are not cited here and must be checked separately. No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-20","evidenceIds":["e12"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 20quater. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-6f73ce61-2eeb-4239-919c-ef18faea8cc9

- inputSha256: `a84e27adb656ef271f7a9deb6f2b88a646208b8c53c0d4851626fa9dab3e6846`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-66070b577cdd04f21eae9bf8 (context), labour-act-1971/p-c3741880a08baa1469c4a2ee (cited), labour-act-1971/p-1e130b79a7a83599013f3b5a (cited), labour-act-1971/p-ee216fdfa4c29a5937de6588 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6f73ce61-2eeb-4239-919c-ef18faea8cc9","kind":"obligation","title":"Labour Act art. 20ter § 5: time-tracking system for flexible hours (identity, daily duration; start, end and breaks of fixed-schedule part-timers), kept five years","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-c3741880a08baa1469c4a2ee","quote":"Bij de toepassing van een glijdend uurrooster voorziet de werkgever in een systeem van tijdsopvolging dat voor elke betrokken werknemer volgende gegevens bevat :"},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-c3741880a08baa1469c4a2ee","quote":"- de identiteit van de werknemer;"},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-c3741880a08baa1469c4a2ee","quote":"- per dag de duur van zijn arbeidsprestaties;"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-c3741880a08baa1469c4a2ee","quote":"- en wanneer het een deeltijdse werknemer met een vast werkrooster betreft, het begin en einde van zijn prestaties alsook zijn rustpauzes."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-c3741880a08baa1469c4a2ee","quote":"Het systeem van tijdsopvolging houdt deze gegevens bij gedurende de lopende referteperiode en kan worden geconsulteerd door elke werknemer die wordt tewerkgesteld op basis van een glijdend rooster, evenals door de ambtenaar aangewezen door de Koning."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-c3741880a08baa1469c4a2ee","quote":"De gegevens die opgetekend worden door het systeem van tijdsopvolging moeten bewaard worden gedurende een periode van vijf jaar na afloop van de dag waarop de gegevens betrekking hebben."},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-c3741880a08baa1469c4a2ee","quote":"De werkgever zorgt ervoor dat de werknemer kennis kan nemen van het precieze aantal uren dat hij binnen de referteperiode"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-1e130b79a7a83599013f3b5a","quote":"<Ingevoegd bij W 2017-03-05/03, art. 68, 038; Inwerkingtreding : 01-02-2017>"}],"actor":{"text":"Employer applying a flexible-hours schedule under art. 20ter.","evidenceIds":["e1"]},"action":{"text":"Provides a time-tracking system recording, per worker, identity and daily duration of work, and for part-time workers with a fixed schedule start, end and rest breaks; the worker can see the exact surplus or deficit of hours in the reference period.","evidenceIds":["e1","e2","e3","e4","e7"]},"conditions":[{"text":"Applies only where a flexible-hours schedule (glijdend uurrooster) is used.","evidenceIds":["e1"]}],"timing":[{"text":"Data held during the current reference period and accessible to the workers concerned and to the designated inspector; kept for five years after the day to which the data relate.","evidenceIds":["e5","e6"]}],"quantities":[{"text":"Retention five years.","evidenceIds":["e6"]}],"limitations":["Research package rq-d10b393bac42c9a3d738159922fdc88e. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","The archived HTML contains legacy-encoded characters rendered as U+FFFD (for §, °, é and similar); quotes were chosen or cut so that they are exact extracted text.","Directly relevant to Flie attendance and time records: whether Flie records can serve as such a system depends on the employer's schedule and is not established. Personal-data retention must be reconciled with privacy rules (REG-5a30188b not linked because this proposition only records the labour-law duty).","For PC 124 construction workers, sector collective agreements and royal decree no. 213 (construction) may set specific working-time, overtime and catch-up-rest rules; those texts are not cited here and must be checked separately. No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-01","evidenceIds":["e8"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 20ter. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### employment-contracts-act-1978 p-1ec36e2de793e2422190c66d (context by lk-8cfb7b1e-8417-404c-aa66-dfe8ed5ff656)

```text
Art. 87. De bepalingen van titel III, artikel 86 uitgezonderd, en van deze titel zijn toepasselijk op de arbeidsovereenkomst voor handelsvertegenwoordigers.
```

### employment-contracts-act-1978 p-e609cdc8e043ad5d6aa6deb5 (cited by lk-8cfb7b1e-8417-404c-aa66-dfe8ed5ff656)

```text
Art. 88. Op de bepalingen van deze titel kan zich alleen beroepen de handelsvertegenwoordiger die in dienst wordt genomen om op bestendige wijze zijn beroep uit te oefenen, zelfs indien hij door zijn werkgever wordt belast met bijkomstig werk dat van andere aard is dan de handelsvertegenwoordiging. Dat voordeel wordt, met uitzondering van het bij artikel 90 toegekende recht, niet verleend aan de bediende die er af en toe mede wordt belast, samen met zijn arbeid binnen de onderneming, stappen te doen bij de cli�ntele.
```

### employment-contracts-act-1978 p-90673f08efb297a63765baf1 (context by lk-8cfb7b1e-8417-404c-aa66-dfe8ed5ff656)

```text
Art. 89. Het loon van de handelsvertegenwoordiger bestaat hetzij uit een vaste wedde, hetzij uit commissieloon, hetzij gedeeltelijk uit een vaste wedde en gedeeltelijk uit commissieloon.
```

### employment-contracts-act-1978 p-5f165554f812e1faf60f63d3 (cited by lk-8cfb7b1e-8417-404c-aa66-dfe8ed5ff656)

```text
Art. 90. Het commissieloon is verschuldigd voor iedere order die door de werkgever wordt aanvaard, zelfs indien op die order geen uitvoering volgt, behalve in geval van niet-uitvoering door de schuld van de handelsvertegenwoordiger.
Iedere order wordt vermoed aanvaard te zijn behoudens weigering of voorbehoud door de werkgever aan zijn handelsvertegenwoordiger schriftelijk medegedeeld binnen een in de overeenkomst bepaalde termijn. Is deze termijn niet bepaald, dan bedraagt hij een maand vanaf het doorgeven van de order.
```

### employment-contracts-act-1978 p-e0c316a28c19962233f347d2 (context by lk-8cfb7b1e-8417-404c-aa66-dfe8ed5ff656)

```text
Art. 91. Onverminderd de bepalingen van de artikelen 70 tot 73 en 76, heeft de handelsvertegenwoordiger recht op commissieloon voor de orders die hij heeft aangebracht, zelfs als zij worden aanvaard tijdens de schorsing of na het einde van de overeenkomst.
```

### employment-contracts-act-1978 p-45afdad22fd4bd8305d241e2 (context by lk-8cfb7b1e-8417-404c-aa66-dfe8ed5ff656, lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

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

### employment-contracts-act-1978 p-7624e41109c28d34f01f6afb (cited by lk-8cfb7b1e-8417-404c-aa66-dfe8ed5ff656, lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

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

### employment-contracts-act-1978 p-f347f80fa509adfc5c59ed7e (context by lk-8cfb7b1e-8417-404c-aa66-dfe8ed5ff656, lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
Inhoudstafel
TITEL I. _ DE ARBEIDSOVEREENKOMST IN HET ALGEMEEN.
HOOFDSTUK I. _ Algemene bepalingen.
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

### holiday-illness-act-2023-07-17 p-07285b1e31ec79ee3ef1dbf7 (context by lk-6fc5fae8-b5e7-45e8-af87-c1b9d86b8a94, lk-7e293d99-5592-4fee-b8ea-f24ea75483a6, lk-86541588-24e4-4a89-8af1-bf61d911611e)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
```

### holiday-illness-act-2023-07-17 p-cecfbf768664ea7e02bb2cce (cited by lk-6fc5fae8-b5e7-45e8-af87-c1b9d86b8a94, lk-7e293d99-5592-4fee-b8ea-f24ea75483a6, lk-86541588-24e4-4a89-8af1-bf61d911611e)

```text
Art. 2. In de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten wordt een artikel 31/2 ingevoegd, luidende:
"Art. 31/2. Wanneer een arbeidsongeschiktheid wegens ziekte of ongeval zich voordoet tijdens een periode van jaarlijkse vakantie, brengt de werknemer zijn werkgever onmiddellijk op de hoogte van zijn verblijfsadres indien hij zich niet op zijn thuisadres bevindt en legt hij, in afwijking van artikel 31, § 2, tweede lid, en § 2/1, steeds een geneeskundig getuigschrift voor aan de werkgever. Het geneeskundig getuigschrift maakt melding van de arbeidsongeschiktheid, alsmede van de waarschijnlijke duur ervan, en of de werknemer zich met het oog op de controle al dan niet naar een andere plaats mag begeven. In geval van overmacht maakt de werknemer het geneeskundig getuigschrift over binnen een redelijke termijn.
Voor de dagen van arbeidsongeschiktheid die samenvallen met een periode van jaarlijkse vakantie als bedoeld in het eerste lid, heeft de werknemer ten laste van zijn werkgever recht op zijn normale loon overeenkomstig de artikelen 52, 70, 71 en 112.
Uiterlijk op het moment dat hij het geneeskundig getuigschrift bedoeld in het eerste lid voorlegt overeenkomstig artikel 31, § 2, derde lid, deelt de werknemer die gebruik wenst te maken van zijn recht op behoud van zijn vakantiedagen vanaf het einde van de periode van arbeidsongeschiktheid, deze vraag aan de werkgever mee, onverminderd zijn recht op behoud van zijn vakantiedagen die samenvallen met deze arbeidsongeschiktheid, zoals bepaald in het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers.
De Koning kan, na advies van de Nationale Arbeidsraad, een specifiek model van geneeskundig getuigschrift vaststellen voor de arbeidsongeschiktheid die zich voordoet tijdens een periode van jaarlijkse vakantie. Het gebruik van dit specifiek model van geneeskundig getuigschrift is facultatief.".
```

### holiday-illness-act-2023-07-17 p-d039277dbb8ac7ede8c0d711 (cited by lk-6fc5fae8-b5e7-45e8-af87-c1b9d86b8a94, lk-7e293d99-5592-4fee-b8ea-f24ea75483a6, lk-86541588-24e4-4a89-8af1-bf61d911611e)

```text
Art. 3. Artikel 6, § 1, 10°, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen, vervangen bij de wet van 12 augustus 2000, wordt aangevuld met een punt c), luidende:
"c) de door de werknemer na te leven formaliteiten wanneer een arbeidsongeschiktheid wegens ziekte of ongeval zich voordoet tijdens een periode van jaarlijkse vakantie, die worden bepaald in artikel 31/2 van de 3 juli 1978 betreffende de arbeidsovereenkomsten;".
```

### holiday-illness-act-2023-07-17 p-13b3ee9b922644fe100e0683 (context by lk-6fc5fae8-b5e7-45e8-af87-c1b9d86b8a94, lk-7e293d99-5592-4fee-b8ea-f24ea75483a6, lk-86541588-24e4-4a89-8af1-bf61d911611e)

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
Dossiernummer : 2023071708
Naar boven
Naar boven
```

### holiday-illness-act-2023-07-17 p-422a4e9c2d6aad2ddaeefb01 (cited by lk-6fc5fae8-b5e7-45e8-af87-c1b9d86b8a94, lk-7e293d99-5592-4fee-b8ea-f24ea75483a6, lk-86541588-24e4-4a89-8af1-bf61d911611e)

```text
Titel
2023203842
17 JULI 2023. - Wet tot wijziging van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en de wet van 8 april 1965 tot instelling van de arbeidsreglementen met betrekking tot de samenloop van jaarlijkse vakantie en arbeidsongeschiktheid
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 31 juli 2023
Nummer: 2023203842
bladzijde: 64172
Dossiernummer: 2023-07-17/08
Inwerkingtreding : 1 januari 2024
Deze tekst heeft de volgende teksten gewijzigd:
1965040816 1978070303
```

### holiday-illness-act-2023-07-17 p-f1513e3c877b59dd9a8f63b0 (context by lk-6fc5fae8-b5e7-45e8-af87-c1b9d86b8a94, lk-7e293d99-5592-4fee-b8ea-f24ea75483a6, lk-86541588-24e4-4a89-8af1-bf61d911611e)

```text
Inhoudstafel
```

### holiday-illness-act-2023-07-17 p-98fad5db12597ff6fceb89fd (context by lk-7e293d99-5592-4fee-b8ea-f24ea75483a6)

```text
Art. 4. Artikel 14 van dezelfde wet, laatstelijk gewijzigd bij de wet van 7 oktober 2022, wordt aangevuld met een bepaling onder 3°, luidende:
"3° in geval van invoeging of wijziging van de in artikel 6, § 1, 10°, c) bedoelde vermelding in het arbeidsreglement.".
```

### holiday-illness-act-2023-07-17 p-a11a4cc80c07e2a1b8a973d7 (context by lk-7e293d99-5592-4fee-b8ea-f24ea75483a6)

```text
Art. 5. Deze wet zal twee jaar na de inwerkingtreding ervan worden geëvalueerd door de Nationale Arbeidsraad. Die evaluatie zal aan de Kamer van volksvertegenwoordigers worden bezorgd.
```

### holiday-illness-act-2023-07-17 p-4fe06a836c213e4ab490f716 (cited by lk-7e293d99-5592-4fee-b8ea-f24ea75483a6)

```text
Art. 6. Deze wet treedt in werking op 1 januari 2024.
```

### holiday-illness-act-2023-07-17 p-59fde3d83431dcf34e4eb767 (context by lk-7e293d99-5592-4fee-b8ea-f24ea75483a6)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be): Stukken: Doc 55 3370/ (2022/2023): 001: Wetsontwerp. 002 en 003: Amendementen. 004: Verslag. 005: Tekst aangenomen door de commissie. 006: Tekst aangenomen door de plenaire vergadering en aan de Koning ter bekrachtiging voorgelegd. Integraal verslag: 13 juli 2023
```

### holiday-royal-decree-2023-02-08 p-bbabe9bb750ae5f5a3afea98 (context by lk-ed2734d3-221d-4e7d-acb5-d4229fc4d207)

```text
Art. 4. In artikel 60 van hetzelfde besluit wordt het tweede lid, ingevoegd bij het koninklijk besluit van 30 augustus 2013, aangevuld met de woorden ", behalve in de gevallen van de overdracht voorzien bij artikel 64, 1°/1.".
```

### holiday-royal-decree-2023-02-08 p-1aa2abd54b719ffb28e93e40 (cited by lk-ed2734d3-221d-4e7d-acb5-d4229fc4d207)

```text
Art. 5. In artikel 64 van hetzelfde besluit, laatstelijk gewijzigd bij het koninklijk besluit van 30 augustus 2013, wordt de bepaling onder 1°/1 ingevoegd, luidende :
"1°/1 onverminderd de bepaling onder 1°, moet de nog op te nemen vakantie ingevolge één der oorzaken van de schorsingen voorzien in de artikelen 16, 1°, 2°, 3°, 4°, 15°, 18°, 19°, 22° en 24°, en 41, 1°, 2°, 3°, 4°, 13°, 15°, 16°, 21° en 23°, worden opgenomen in de vierentwintig maanden die volgen op het einde van het vakantiejaar waarop deze nog te nemen vakantiedagen betrekking hebben;".
```

### holiday-royal-decree-2023-02-08 p-0f4fde06ab12dc2d087da695 (cited by lk-ed2734d3-221d-4e7d-acb5-d4229fc4d207, lk-a05aabf4-fae8-46f0-bb33-38899d9405c4)

```text
Art. 6. Artikel 66 van hetzelfde besluit, gewijzigd bij het koninklijk besluit van 10 juni 2001, wordt vervangen als volgt :
"Art. 66. Onverminderd de bepalingen van artikel 68, 2°, de werknemer, die in de onmogelijkheid verkeert zijn vakantie te nemen om één der redenen vermeld:
a) in de artikelen 16, 5° tot en met 10°, 12° en 16°, en 41, 5° tot en met 10°, 12° en 14°, behoudt zijn recht, zelfs in geval van collectieve vakantie, op de vakantiedagen tot bij het verstrijken van de twaalf maanden die op het einde van het vakantiedienstjaar volgen;
b) in de artikelen 16, 1°, 2°, 3°, 4°, 15°, 18°, 19°, 22° en 24°, en 41, 1°, 2°, 3°, 4°, 13°, 15°, 16°, 21° en 23°, behoudt zijn recht, zelfs in geval van collectieve vakantie, op de vakantiedagen tot bij het verstrijken van de vierentwintig maanden die volgen tot op het einde het vakantiejaar waarop deze nog op te nemen vakantiedagen betrekking hebben;".
```

### holiday-royal-decree-2023-02-08 p-e7792b33dde848ab2afa314a (cited by lk-ed2734d3-221d-4e7d-acb5-d4229fc4d207, lk-a05aabf4-fae8-46f0-bb33-38899d9405c4)

```text
Art. 7. In hetzelfde besluit, wordt een artikel 67bis ingevoegd, luidende :
"Art. 67bis. De bepalingen van dit artikel zijn van toepassing wanneer, op het einde van het vakantiejaar, de bediende zich in de onmogelijkheid bevindt om zijn vakantie te nemen in de gevallen voorzien bij het artikel 64, 1°/1.
De werkgever dient de bediende, ten laatste op 31 december van het vakantiejaar, het vakantiegeld met betrekking tot de nog binnen de vierentwintig maanden op te nemen vakantiedagen te betalen, zoals bepaald in artikel 67, tweede lid.".
```

### holiday-royal-decree-2023-02-08 p-0bcef85e0d9be6b78bd7e6e3 (context by lk-ed2734d3-221d-4e7d-acb5-d4229fc4d207)

```text
Aanhef
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wetten betreffende de jaarlijkse vakantie van de werknemers gecoördineerd op 28 juni 1971, de artikelen 8 en 16;
Gelet op het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers;
Gelet op het advies van de Nationale Arbeidsraad nr. 2.268, gegeven op 21 december 2021;
Gelet op het advies van de Inspecteur van Financiën, gegeven op 11 oktober 2022;
Gelet op de akkoordbevinding van de Staatssecretaris voor Begroting, d.d. 29 november 2022;
Gelet op het advies nr. 72.655/1 van de Raad van State, gegeven op 29 december 2022 in toepassing van artikel 84, § 1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### holiday-royal-decree-2023-02-08 p-c7f5498825f7d8b505997501 (cited by lk-ed2734d3-221d-4e7d-acb5-d4229fc4d207)

```text
Verslag aan de Koning
Sire,
Het koninklijk besluit waarvan ik de eer heb aan uwe Majesteit ter ondertekening voor te leggen, heeft als doel, in het stelsel van de jaarlijkse vakantie, uitvoering te geven aan de artikelen 8 en 16 van de wetten betreffende de jaarlijkse vakantie van de werknemers, gecoördineerd op 28 juni 1971.
De wijzigingen aan de artikelen 3, 35, 46, 60, 64, 66 en 68 en de invoering van het artikel 67bis van het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers hebben als doelstelling de Belgische wetgeving aan te passen aan de Europese rechtspraak en aan de richtlijn 2003/88/EG van 4 november 2003 betreffende de aspecten van de organisatie en de arbeidstijd, in het bijzonder aan artikel 7 die de lidstaten de verplichting oplegt om de nodige maatregelen te treffen opdat aan alle werknemers jaarlijks een vakantie met behoud van loon van ten minste vier weken wordt toegekend. Het recht op het jaarlijks verlof moet de werknemer in staat stellen om uit te rusten van de uitvoering van de hem door zijn arbeidsovereenkomst opgelegde taken, en om over een periode van ontspanning en vrije tijd te beschikken.
Daarnaast moet de werknemer, bij een arbeidsongeval, een beroepsziekte, een gewone ziekte, een gewoon ongeval, een moederschapsrust of een vaderschapsverlof, bedoeld in artikel 39 van de arbeidswet van 16 maart 1971, een vaderschapsverlof bedoeld in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, een adoptieverlof, een profylactisch verlof, een verlof voor pleegzorg bedoeld in artikel 30quater van voornoemde wet van 3 juli 1978 of een pleegouderverlof bedoeld in artikel 30sexies van voornoemde wet van 3 juli 1978 zijn vakantie opnemen tot bij het verstrijken van de 24 maanden die volgen tot op het einde het vakantiejaar waarop deze nog op te nemen vakantiedagen betrekking hebben.
Tot slot mogen de dagen van arbeidsonderbreking omwille van een arbeidsongeval, een beroepsziekte, een gewone ziekte, een gewoon ongeval, een moederschapsrust of een vaderschapsverlof, bedoeld in artikel 39 van de arbeidswet van 16 maart 1971, een vaderschapsverlof bedoeld in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, een profylactisch verlof, een adoptieverlof, een verlof voor pleegzorg bedoeld in artikel 30quater van voornoemde wet van 3 juli 1978 of een pleegouderverlof bedoeld in artikel 30sexies van voornoemde wet van 3 juli 1978 niet als jaarlijkse vakantiedagen worden aangerekend, ook niet als deze oorzaken zich voordoen tijdens de vakantie.
Met betrekking tot de opmerking in punt 8 van het advies nr. 72.655/1 van de Raad van State over het verschil in behandeling voor wat de volledige werkverwijdering van moederschapsbescherming betreft, kan het volgende worden opgemerkt.
Voor een volledige werkverwijdering als maatregel van moederschapsbescherming blijft de huidige maatregel, waarbij de opname van de vakantie mogelijk blijft tot 12 maanden na het einde van het vakantiedienstjaar, van kracht. De sociale partners hebben in hun advies nr. 2268 van 21 december 2021 gesteld dat deze schorsingsgrond op zich geen beletsel vormt voor de theoretische uitoefening van het recht op vakantie, en dit om redenen die verband houden met de arbeidsorganisatie. Indien de verwijderde werkneemster echter aan de hand van een medisch getuigschrift dat aan de werkgever wordt overgemaakt, bewijst dat zij haar vakantie om gezondheidsredenen onmogelijk kan opnemen tijdens de periode van werkverwijdering, dan moet zij in aanmerking kunnen komen voor een overdracht van 24 maanden.
Het besluit werd aangepast aan de bemerkingen geformuleerd door de Raad van State in zijn advies nr. 72.655/1 van 29 december 2022.
Artikelsgewijze bespreking
```

### holiday-royal-decree-2023-02-08 p-b1927fe4aad9b750dc8dff03 (context by lk-ed2734d3-221d-4e7d-acb5-d4229fc4d207)

```text
Artikel 1
In dit artikel wordt artikel 3 van het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers aangevuld zodat, voor wat de toepassing van de artikelen betreffende de overdracht van vakantie betreft, de overdracht van vakantie de definities van de begrippen "vakantiedienstjaar" en "vakantiejaar" onverlet blijven bestaan.
```

### holiday-royal-decree-2023-02-08 p-e7d0cea1885509385b273f1d (context by lk-ed2734d3-221d-4e7d-acb5-d4229fc4d207)

```text
Artikel 4
In dit artikel wordt artikel 60, tweede lid, van hetzelfde besluit aangevuld, zodat in geval van de niet-opgenomen vakantie omwille van een arbeidsongeval, een beroepsziekte, een gewone ziekte, een gewoon ongeval, een moederschapsrust of een vaderschapsverlof bedoeld in artikel 39 van de arbeidswet van 16 maart 1971, een vaderschapsverlof, bedoeld in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, een profylactisch verlof, een adoptieverlof, een verlof voor pleegzorg bedoeld in artikel 30quater van voornoemde wet van 3 juli 1978 of een pleegouderverlof bedoeld in artikel 30sexies van voornoemde wet van 3 juli 1978 de wettelijke vakantie de vier weken mogen worden overschreden.
In de limitatief opgesomde gevallen, is de overdracht van de vakantie na 31 december van het vakantiejaar verplicht.
```

### holiday-royal-decree-2023-02-08 p-886dfd97b29824576ad18c24 (cited by lk-ed2734d3-221d-4e7d-acb5-d4229fc4d207)

```text
Artikel 5
In dit artikel wordt een 1°/1 in het artikel 64 van hetzelfde besluit ingevoegd zodat de niet-opgenomen vakantie omwille van een arbeidsongeval, een beroepsziekte, een gewone ziekte, een gewoon ongeval, een moederschapsrust of een vaderschapsverlof, bedoeld in artikel 39 van de arbeidswet van 16 maart 1971, een vaderschapsverlof, bedoeld in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, een profylactisch verlof, een adoptieverlof, een verlof voor pleegzorg bedoeld in artikel 30quater van voornoemde wet van 3 juli 1978 of een pleegouderverlof bedoeld in artikel 30sexies van voornoemde wet van 3 juli 1978 moet worden toegekend binnen de 24 maanden die op het einde van het vakantiejaar volgen.
1/1° doet geen afbreuk aan de toepassing van het huidige 1°, dat het principe vermeldt, namelijk dat bij het ontbreken van één van de oorzaken zoals bedoeld in 1/1°, de vakantie moet worden toegekend binnen de twaalf maanden die volgen op het einde van het vakantiedienstjaar.
```

### holiday-royal-decree-2023-02-08 p-d4edf0dc2274eff73ac02eb7 (cited by lk-ed2734d3-221d-4e7d-acb5-d4229fc4d207, lk-a05aabf4-fae8-46f0-bb33-38899d9405c4)

```text
Artikel 6
In dit artikel wordt artikel 66 van hetzelfde besluit vervangen zodat de niet-opgenomen vakantie omwille van een arbeidsongeval, een beroepsziekte, een gewone ziekte, een gewoon ongeval, moederschapsrust of een vaderschapsverlof, bedoeld in artikel 39 van de arbeidswet van 16 maart 1971, een vaderschapsverlof, bedoeld in voorgenoemde wet van 3 juli 1978, een profylactisch verlof, een adoptieverlof, een verlof voor pleegzorg bedoeld in artikel 30quater van voornoemde wet van 3 juli 1978 of een pleegouderverlof bedoeld in artikel 30sexies van voornoemde wet van 3 juli 1978 moet worden toegekend binnen de 24 maanden die op het einde van het vakantiejaar volgen.
```

### holiday-royal-decree-2023-02-08 p-51c37268078c24d8468082ce (cited by lk-ed2734d3-221d-4e7d-acb5-d4229fc4d207, lk-a05aabf4-fae8-46f0-bb33-38899d9405c4)

```text
Artikel 7
Het nieuwe in te voeren artikel 67bis voorziet in een voorafbetaling van de nog op te nemen vakantiedagen wanneer de werknemer in de onmogelijkheid verkeert om zijn vakantiedagen in het vakantiejaar op te nemen in de gevallen voorzien bij artikel 64, 1°/1. Dit artikel is alleen van toepassing op de bedienden.
De werkgever dient de bediende, ten laatste op 31 december van het vakantiejaar, het vakantiegeld met betrekking tot de nog binnen de 24 maanden op te nemen vakantiedagen en het vakantiegeld met betrekking tot de nog op te nemen vakantiedagen te betalen, zoals bepaald in artikel 67, tweede lid.
Het gaat om een voorafbetaling van het normale loon voor de overgedragen vakantie die betrekking heeft op de vakantiedagen die niet konden worden opgenomen op 31 december van het vakantiejaar.
```

### holiday-royal-decree-2023-02-08 p-a3639e9ff974d419d9b63640 (context by lk-ed2734d3-221d-4e7d-acb5-d4229fc4d207, lk-a05aabf4-fae8-46f0-bb33-38899d9405c4)

```text
Art. 8. In artikel 68 van hetzelfde besluit, laatst gewijzigd bij het koninklijk besluit van 20 december 2019, wordt de bepaling onder 2° vervangen als volgt :
"2° a) de dagen van arbeidsonderbreking in het geval bedoeld in de artikelen 16, 1° tot en met 4°, 10°, 15°, 18°, 19°, 22° en 24°, en 41, 1° tot en met 4°, 10°, 13°, 15°, 16°, 21° en 23°;
b) de dagen van arbeidsonderbreking in het geval bedoeld in de artikelen 16, 5° tot en met 9°, 12°, 16° en 23°, en 41, 5° tot en met 9°, 12°, 14° en 22°, tenzij deze oorzaak zich voordoet tijdens de vakantie;".
```

### holiday-royal-decree-2023-02-08 p-c7b4c5d1b66217eff4bef0f5 (cited by lk-ed2734d3-221d-4e7d-acb5-d4229fc4d207)

```text
Art. 9. Dit besluit heeft uitwerking met ingang van 1 januari 2023 en is voor de eerste keer van toepassing op het vakantiejaar 2024, vakantiedienstjaar 2023.
```

### holiday-royal-decree-2023-02-08 p-543f759d35dca2aaa04ad1dd (context by lk-ed2734d3-221d-4e7d-acb5-d4229fc4d207)

```text
Art. 10. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
```

### holiday-royal-decree-2023-02-08 p-3ba68999a18ed681f3c94aa4 (context by lk-ed2734d3-221d-4e7d-acb5-d4229fc4d207, lk-a05aabf4-fae8-46f0-bb33-38899d9405c4)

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
Dossiernummer : 2023020808
Naar boven
Naar boven
```

### holiday-royal-decree-2023-02-08 p-8c8f35b9325a2c93726cf182 (cited by lk-ed2734d3-221d-4e7d-acb5-d4229fc4d207, lk-a05aabf4-fae8-46f0-bb33-38899d9405c4)

```text
Titel
2023201201
8 FEBRUARI 2023. - Koninklijk besluit tot wijziging van de artikelen 3, 35, 46, 60, 64, 66 en 68 en de invoering van een artikel 67bis in het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers
Bron: Sociale Zekerheid
Publicatie: 16 maart 2023
Nummer: 2023201201
bladzijde: 31819
Dossiernummer: 2023-02-08/08
Inwerkingtreding : 1 januari 2023
Deze tekst wijzigt de volgende tekst:
1967033001
```

### holiday-royal-decree-2023-02-08 p-11ea138eab78a56504ae4a5b (context by lk-ed2734d3-221d-4e7d-acb5-d4229fc4d207, lk-a05aabf4-fae8-46f0-bb33-38899d9405c4)

```text
Inhoudstafel
```

### holiday-royal-decree-2023-02-08 p-e1aabfb8ddcf874cdce62ad4 (context by lk-a05aabf4-fae8-46f0-bb33-38899d9405c4)

```text
Artikel 8
Dit artikel actualiseert artikel 68, 2°, a) en b), van hetzelfde besluit zodat de dagen van arbeidsonderbreking omwille van een arbeidsongeval, een beroepsziekte, een gewone ziekte, een gewoon ongeval, een moederschapsrust of een vaderschapsverlof, bedoeld in artikel 39 van de arbeidswet van 16 maart 1971, een vaderschapsverlof bedoeld in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, een profylactisch verlof, een adoptieverlof, een verlof voor pleegzorg bedoeld in artikel 30quater van voornoemde wet van 3 juli 1978 of een pleegouderverlof bedoeld in artikel 30sexies van voornoemde wet van 3 juli 1978 niet als jaarlijkse vakantiedagen mogen worden aangerekend, ook niet als deze oorzaken zich voordoen tijdens de vakantie.
```

### holiday-royal-decree-2023-09-28 p-82b9c1a9382390ce2f57f661 (context by lk-372be03f-e5c3-4e21-ae38-c7298ab860b0, lk-89086708-f962-42dd-ad41-f5640f4891e1)

```text
Tekst
```

### holiday-royal-decree-2023-09-28 p-0404465a7ac9a9661b7e265c (cited by lk-372be03f-e5c3-4e21-ae38-c7298ab860b0, lk-89086708-f962-42dd-ad41-f5640f4891e1, lk-c5c5acb5-ac16-4274-b895-3655b20c7bb8)

```text
Artikel 1. Artikel 46, § 2, van het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers, laatst gewijzigd bij het koninklijk besluit van 8 februari 2023, wordt aangevuld met de bepaling onder 9°, luidende:
"9° het gedeelte van het vakantiegeld dat overeenkomt met het normale loon van de vakantiedagen is een voorafbetaling voor bij een andere werkgever op te nemen vakantie. De op basis van het vakantieattest bij de nieuwe werkgever opgenomen vakantiedagen zullen bij hem worden betaald, met aftrek van een forfaitair bedrag van 90 % van het bruto dagloon voor de maand waarin hij zijn vakantiedagen zal opnemen. In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst zal de werkgever eventuele correcties aanbrengen die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10 % dat tijdens het vakantiejaar door de werkgever werd betaald, de bij de vorige werkgever verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door de vorige werkgever betaalde enkel vakantiegeld werd afgetrokken. De werkgever brengt de werknemer als gevolg van de aangebrachte correcties. door middel van de loonfiche op de hoogte van het ingehouden/uitbetaalde bedrag.".
```

### holiday-royal-decree-2023-09-28 p-bd6827b9b3b661ca8f3fab1f (cited by lk-372be03f-e5c3-4e21-ae38-c7298ab860b0, lk-89086708-f962-42dd-ad41-f5640f4891e1, lk-c5c5acb5-ac16-4274-b895-3655b20c7bb8)

```text
Art. 2. Artikel 48 van hetzelfde besluit, gewijzigd bij het koninklijk besluit van 15 mei 1995, wordt vervangen als volgt:
"Op het ogenblik dat de bij artikel 46 bedoelde bediende of leerling-bediende op basis van een vakantieattest zijn eerder verworven vakantiedagen opneemt, levert hij de attesten ontvangen bij toepassing van dit artikel af aan de werkgever die hem alsdan te werk te stelt.
Deze werkgever betaalt het enkel vakantiegeld met aftrek van een forfaitair bedrag van 90 % van het brutodagloon van de maand waarin de bediende zijn vakantie opneemt.
De werkgever betaalt overeenkomstig de artikelen 38 of 39 berekende eveneens een dubbel vakantiegeld uit bij het nemen van de hoofdvakantie, na aftrek van voor het vakantiedienstjaar bij toepassing van artikel 46, § 1, van het reeds uitbetaalde dubbel vakantiegeld.
In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst brengt de werkgever eventuele correcties aan die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10 % dat tijdens het vakantiejaar door de werkgever werd betaald, de bij de vorige werkgever verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door de vorige werkgever betaalde enkel vakantiegeld werd afgetrokken. De werkgever brengt de werknemer als gevolg van de aangebrachte correcties. door middel van de loonfiche op de hoogte van het ingehouden/uitbetaalde bedrag.
Deze uitgevoerde aftrekken mogen evenwel niet meer bedragen dan het vakantiegeld dat door de werkgever, die de bediende of de leerling-bediende te werk stelt op het ogenblik van de vakantie, verschuldigd zijn voor de arbeid die hij bij andere werkgevers in de loop van het vakantiedienstjaar heeft verricht, zo deze arbeid in zijn dienst ware geweest.
De bovenstaande berekeningswijze laat het recht van de werkgever om een werkelijke inhouding per verlofdag toe te passen onverlet.
De werkgever stelt de bediende, op diens verzoek, via het meest geschikte kanaal in een begrijpelijk overzicht uitvoerig in kennis van de toegepaste berekeningswijze en de verrekeningsregels.
Het eventueel door de werkgever te veel betaalde enkel vakantiegeld wordt beschouwd als een voorschot in geld in de zin van artikel 23 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers.
```

### holiday-royal-decree-2023-09-28 p-c63f90f97839e0e02b7b7316 (cited by lk-372be03f-e5c3-4e21-ae38-c7298ab860b0, lk-89086708-f962-42dd-ad41-f5640f4891e1, lk-c5c5acb5-ac16-4274-b895-3655b20c7bb8)

```text
Art. 3. Artikel 49 van hetzelfde besluit, gewijzigd bij het koninklijk besluit van 15 mei 1995, wordt vervangen als volgt:
"De werkgever betaalt de bediende of een leerling-bediende die in de loop van het vakantiedienstjaar werd tewerkgesteld in de hoedanigheid van arbeider of leerling-arbeider het enkel vakantiegeld uit met aftrek van een forfaitair bedrag van 90 % van het brutodagloon van de maand waarin de bediende zijn vakantie opneemt en na de afhouding voorzien bij artikel 15 te hebben gedaan.
Wanneer een bediende of een leerling-bediende in hoedanigheid van arbeider of leerling-arbeider in de loop van het vakantiedienstjaar werd te werk gesteld, betaalt zijn werkgever hem het dubbel vakantiegeld, berekend overeenkomstig de bepalingen van de artikelen 38 of 39, na aftrek van het brutobedrag van het dubbel vakantiegeld dat aan de arbeider door het vakantiefonds betaald werd, na de afhouding voorzien bij artikel 15 te hebben gedaan.
Deze aftrek mag niet meer bedragen dan het vakantiegeld dat door de werkgever die de bediende of de leerling-bediende op het ogenblik van de vakantie in dienst heeft zou verschuldigd geweest zijn indien de arbeider in zijn dienst gewerkt had in hoedanigheid van bediende of van leerling-bediende.
In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst brengt de werkgever eventuele correcties aan die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10 % dat tijdens het vakantiejaar door de werkgever werd betaald, de bij het vakantiefonds verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door het vakantiefonds betaalde enkel vakantiegeld werd afgetrokken en na de inhouding voorzien bij artikel 15 te hebben gedaan. De werkgever brengt de werknemer als gevolg van de aangebrachte correcties. door middel van de loonfiche op de hoogte van het ingehouden/uitbetaalde bedrag.
De bovenstaande berekeningswijze laat het recht van de werkgever om een werkelijke inhouding per verlofdag toe te passen onverlet.
De werkgever stelt de bediende, op diens verzoek, via het meest geschikte kanaal in een begrijpelijk overzicht uitvoerig in kennis van de toegepaste berekeningswijze en de verrekeningsregels.
Het eventueel door de werkgever te veel betaalde enkel vakantiegeld wordt beschouwd als een voorschot in geld in de zin van artikel 23 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers.
```

### holiday-royal-decree-2023-09-28 p-6820c2ee390f9b19f28d8d95 (cited by lk-372be03f-e5c3-4e21-ae38-c7298ab860b0, lk-89086708-f962-42dd-ad41-f5640f4891e1)

```text
Verslag aan de Koning
VERSLAG AAN DE KONING
Sire,
Het koninklijk besluit waarvan ik de eer heb aan uwe Majesteit ter ondertekening voor te leggen, heeft als doel, in het stelsel van de jaarlijkse vakantie, uitvoering te geven aan artikel 9, § 1, tweede lid, van de wetten betreffende de jaarlijkse vakantie van de werknemers, gecoördineerd op 28 juni 1971.
De wijzigingen aan de artikelen 46, 48 en 49 van het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers hebben als doel om uitvoering te geven aan de vraag om het voorgenoemd koninklijk besluit in overeenstemming te brengen met de bepalingen van artikel 23 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers.
De huidige praktijk, waarbij het enkel vakantiegeld in één keer en volledig wordt afgetrokken op het ogenblik dat de bediende zijn hoofdvakantie neemt, is immers niet in overeenstemming met de voorgenoemde wet van 12 wet 1965.
De sociale partners hebben zich over deze problematiek gebogen en in het advies nr. 2.242 van 28 september 2021 van de Nationale Arbeidsraad (NAR) er zich toe verbonden om tot een voorstel van oplossing te komen.
In zijn advies nr. 2.297 van 1 juni 2022 heeft de NAR de problematiek geanalyseerd en een voorstel van oplossing uitgewerkt. Deze nieuwe oplossing tot verrekening van het vertrekvakantiegeld van de vorige werkgever(s) en het vakantiegeld bij de overgang van arbeider naar bediende, voorziet twee fasen: een eerste fase waarin de vakantierechten worden bepaald op het ogenblik van de opname van de vakantiedagen en een tweede fase waarin in december een eindverrekening wordt gemaakt van het vertrekvakantiegeld voor het enkel vakantiegeld.
In de eerste fase betaalt de werkgever, op het ogenblik dat de bediende zijn op basis van een vakantieattest verworven vakantiedagen opneemt, die dagen met aftrek van een forfaitair bedrag van het bruto dagloon voor de maand waarin de bediende zijn vakantiedagen opneemt.
Er is een tweede berekeningsmoment of eindverrekening op het ogenblik van de loonafrekening die betrekking heeft op de periode van december of ten vroegste aan het einde van de arbeidsovereenkomst. In deze tweede fase worden eventueel correcties aangebracht die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10% dat tijdens het jaar bij de nieuwe werkgever werd betaald, de bij de vroegere werkgever verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door de vorige werkgever of door het vakantiefonds betaalde enkel vertrekvakantiegeld werd afgetrokken.
Het eventueel door de werkgever te veel betaalde enkel vakantiegeld wordt beschouwd als een voorschot in geld in de zin van artikel 23 van de bovengenoemde wet van 12 april 1965.
De door de sociale partners ontwikkelde oplossing is in overeenstemming met artikel 23 van de bovengenoemde wet van 12 april 1965. Dit artikel bepaalt op limitatieve wijze de gevallen waarin de werkgever eenzijdig bepaalde sommen op het loon van de werknemer in mindering mag brengen. Op het loon van de werknemer mogen onder meer in mindering worden gebracht: de voorschotten in geld verstrekt door de werkgever waarvan het totaal van de inhoudingen niet meer dan één vijfde mag bedragen van het bij elke uitbetaling verschuldigde loon in specie na aftrek van de inhoudingen op grond van de belastingwetgeving, van de wetgeving op de sociale zekerheid en van particuliere of collectieve overeenkomsten betreffende bijkomende voordelen inzake sociale zekerheid.
De voorgestelde regeling doet ook geen afbreuk aan het feit dat een effectieve verrekening per opgenomen vakantiedag mogelijk is.
De sociale partners hechten ook veel belang aan het transparant informeren en communiceren van de vakantierechten van de bedienden aan zowel de werkgevers als aan de werknemers.
Het vakantieattest zal dan ook zo worden aangevuld zodat dit sociaal document op een begrijpelijke manier vermeldt dat het vertrekvakantiegeld een vooruitbetaling is voor bij een andere werkgever op te nemen vakantie en dat de op basis van het vakantieattest bij de nieuwe werkgever opgenomen vakantiedagen bij de nieuwe werkgever zullen betaald worden, met aftrek van een forfaitair bedrag van 90% van het bruto dagloon van de bediende voor de maand waarin hij zijn vakantiedagen opneemt.
ARTIKELSGEWIJZE BESPREKING
```

### holiday-royal-decree-2023-09-28 p-bd1f6f19fab35994cfa9c27f (cited by lk-372be03f-e5c3-4e21-ae38-c7298ab860b0, lk-89086708-f962-42dd-ad41-f5640f4891e1)

```text
Artikel 1
In dit artikel wordt artikel 46, § 2, van het voorgenoemd koninklijk besluit van 30 maart 1967 aangevuld met de uitdrukkelijke vermelding dat het gedeelte van het vakantiegeld dat overeenkomt met het normale loon voor bij een andere werkgever op te nemen vakantie een vooruitbetaling is.
De op basis van het vakantieattest bij de nieuwe werkgever opgenomen vakantiedagen zullen bij hem worden betaald, met aftrek van een forfaitair bedrag van 90 % van het bruto dagloon voor de maand waarin hij zijn vakantiedagen zal opnemen.
In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst zal de werkgever eventuele correcties aanbrengen die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10 % dat tijdens het vakantiejaar door de werkgever werd betaald, de bij de vorige werkgever verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door de vorige werkgever of de vakantiekas betaalde enkel vakantiegeld werd afgetrokken.
De werkgever brengt de werknemer als gevolg van de aangebrachte correcties. door middel van de loonfiche op de hoogte van de ingehouden en uitbetaalde bedragen.
```

### holiday-royal-decree-2023-09-28 p-9b4ebe04115c3db58f1b9e17 (cited by lk-372be03f-e5c3-4e21-ae38-c7298ab860b0, lk-c5c5acb5-ac16-4274-b895-3655b20c7bb8)

```text
Artikel 2
In dit artikel wordt het artikel 48 van hetzelfde koninklijk besluit vervangen waarbij wordt bepaald hoe de verrekening van het enkel vertrekvakantiegeld en het dubbel vertrekvakantiegeld zal gebeuren bij de opname van de vakantiedagen bij de nieuwe werkgever.
Op het ogenblik dat de bij artikel 46 bedoelde bediende of leerling-bediende op basis van een vakantieattest zijn eerder verdiende vakantiedagen opneemt, levert hij de attesten ontvangen bij toepassing van dit artikel af aan de werkgever die hem alsdan te werk te stelt.
De op basis van het vakantieattest bij de nieuwe werkgever opgenomen vakantiedagen zullen bij hem worden betaald, met aftrek van een forfaitair bedrag van 90 % van het bruto dagloon voor de maand waarin hij zijn vakantiedagen zal opnemen.
De werkgever betaalt overeenkomstig de artikelen 38 of 39 berekende eveneens een dubbel vakantiegeld uit bij het nemen van de hoofdvakantie, na aftrek van voor het vakantiedienstjaar bij toepassing van de artikel 46, § 1, van het reeds uitbetaalde dubbel vakantiegeld.
Deze uitgevoerde aftrekken mogen evenwel niet meer bedragen dan het vakantiegeld dat door de werkgever, die de bediende of de leerling-bediende te werk stelt op het ogenblik van de vakantie, verschuldigd zijn voor de arbeid die hij bij andere werkgevers in de loop van het vakantiedienstjaar heeft verricht, zo deze arbeid in zijn dienst ware geweest.
In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst zal de werkgever eventuele correcties aanbrengen die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10 % dat tijdens het vakantiejaar door de werkgever werd betaald, de bij de vorige werkgever verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door de vorige werkgever betaalde enkel vakantiegeld werd afgetrokken. Hierbij moet de voorgenoemde wet van 12 april 1965 worden nageleefd en er mag niet meer dan een vijfde van het salaris worden ingehouden.
Indien de limiet van één vijfde van het loon wordt overschreden, zal de aftrek over twee maanden gespreid worden, tenzij de bediende er uitdrukkelijk mee akkoord gaat dat die in één keer wordt gedaan.
De bediende zal ervan op de hoogte worden gehouden of in december eventueel correcties aangebracht moeten worden.
De werkgever stelt de bediende, op diens verzoek, via het meest geschikte kanaal (elektronisch of op papier) in een begrijpelijk overzicht uitvoerig in kennis van de berekeningswijze en de verrekeningsregels.
```

### holiday-royal-decree-2023-09-28 p-26112325693922c2284629b5 (cited by lk-372be03f-e5c3-4e21-ae38-c7298ab860b0, lk-c5c5acb5-ac16-4274-b895-3655b20c7bb8)

```text
Artikel 3
In dit artikel wordt het artikel 49 van hetzelfde koninklijk besluit vervangen waarbij wordt bepaald hoe de verrekening van het enkel vertrekvakantiegeld en het dubbel vertrekvakantiegeld zal gebeuren bij de opname van de vakantiedagen bij de nieuwe werkgever als de bediende in de loop van het vakantiedienstjaar werd tewerkgesteld als arbeider.
Bij de indiensttreding van de bediende of bij zijn eerste vakantieaanvraag informeert de nieuwe werkgever de bediende via het meest geschikte kanaal over de berekeningswijze en de verrekeningsregels.
De bij de nieuwe werkgever opgenomen vakantiedagen zullen bij hem worden betaald, met aftrek van een forfaitair bedrag van 90 % van het bruto dagloon voor de maand waarin hij zijn vakantiedagen zal opnemen en na de afhouding voorzien bij artikel 15 te hebben gedaan.
Wanneer een bediende of een leerling-bediende in hoedanigheid van arbeider of leerling-arbeider in de loop van het vakantiedienstjaar werd te werk gesteld, betaalt zijn werkgever hem het dubbel vakantiegeld, berekend overeenkomstig de bepalingen van de artikelen 38 of 39, na aftrek van het brutobedrag van het dubbel vakantiegeld dat aan de arbeider door het vakantiefonds betaald werd, na de afhouding voorzien bij artikel 15 te hebben gedaan.
Deze aftrek mag niet meer bedragen dan het vakantiegeld dat door de werkgever die de bediende of de leerling-bediende op het ogenblik van de vakantie in dienst heeft zou verschuldigd geweest zijn indien de arbeider in zijn dienst gewerkt had in hoedanigheid van bediende of van leerling-bediende.
In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst zal de werkgever eventuele correcties aanbrengen die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10 % dat tijdens het vakantiejaar door de werkgever werd betaald, de bij de vorige werkgever verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door het vakantiefonds betaalde enkel vakantiegeld werd afgetrokken na de afhouding voorzien bij artikel 15 te hebben gedaan.
Indien de limiet van één vijfde van het loon wordt overschreden, zal de aftrek over twee maanden gespreid worden, tenzij de bediende er uitdrukkelijk mee akkoord gaat dat die in één keer wordt gedaan.
De werkgever brengt de bediende als gevolg van de aangebrachte correcties. door middel van de loonfiche op de hoogte van het ingehouden/uitbetaalde bedrag.
De werkgever stelt de bediende, op diens verzoek, via het meest geschikte kanaal (elektronisch of op papier) in een begrijpelijk overzicht uitvoerig in kennis van de berekeningswijze en de verrekeningsregels.
```

### holiday-royal-decree-2023-09-28 p-bfcf92a98e2e2a957f464807 (cited by lk-372be03f-e5c3-4e21-ae38-c7298ab860b0, lk-c5c5acb5-ac16-4274-b895-3655b20c7bb8)

```text
Art. 4. Dit besluit heeft uitwerking met ingang van 1 januari 2023 en is voor de eerste keer van toepassing op het vakantiejaar 2024, vakantiedienstjaar 2023.
```

### holiday-royal-decree-2023-09-28 p-ccb139501b9d650fe25c7ac1 (context by lk-372be03f-e5c3-4e21-ae38-c7298ab860b0)

```text
Art. 5. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
```

### holiday-royal-decree-2023-09-28 p-541552d09fe54a817cf638a9 (context by lk-372be03f-e5c3-4e21-ae38-c7298ab860b0, lk-89086708-f962-42dd-ad41-f5640f4891e1, lk-c5c5acb5-ac16-4274-b895-3655b20c7bb8)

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
Dossiernummer : 2023092806
Naar boven
Naar boven
```

### holiday-royal-decree-2023-09-28 p-1853e04492e947b02d2951f5 (cited by lk-372be03f-e5c3-4e21-ae38-c7298ab860b0, lk-89086708-f962-42dd-ad41-f5640f4891e1, lk-c5c5acb5-ac16-4274-b895-3655b20c7bb8)

```text
Titel
2023046064
28 SEPTEMBER 2023. - Koninklijk besluit tot wijziging van de artikelen 46, 48 en 49 van het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers
Bron: Sociale Zekerheid
Publicatie: 18 oktober 2023
Nummer: 2023046064
bladzijde: 94387
Dossiernummer: 2023-09-28/06
Inwerkingtreding : 1 januari 2023
Deze tekst wijzigt de volgende tekst:
1967033001
```

### holiday-royal-decree-2023-09-28 p-a1746485c6fb4c3d678871b2 (context by lk-372be03f-e5c3-4e21-ae38-c7298ab860b0, lk-89086708-f962-42dd-ad41-f5640f4891e1, lk-c5c5acb5-ac16-4274-b895-3655b20c7bb8)

```text
Inhoudstafel
```

### holiday-royal-decree-2023-09-28 p-455d52c16fc22e8f99cfd63a (context by lk-89086708-f962-42dd-ad41-f5640f4891e1)

```text
Aanhef
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wetten betreffende de jaarlijkse vakantie van werknemers, gecoördineerd op 28 juni 1971, artikel 9, § 1, tweede lid, laatstelijk gewijzigd bij de wet van 25 april 2014;
Gelet op het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers;
Gelet op de adviezen van de Nationale Arbeidsraad nr. 2.242 en nr. 2.297, respectievelijk gegeven op 28 september 2021 en op 1 juni 2022;
Gelet op het advies van de Inspecteur van Financiën, gegeven op 7 juli 2023;
Gelet op de akkoordbevinding van de Staatssecretaris voor Begroting, 20 juli 2023;
Gelet op de adviesaanvraag binnen de 30 dagen die op 25 juli 2023 bij de Raad van State is ingediend, met toepassing van artikel 84, § 1, eerste lid, 2 van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Overwegende dat het advies niet is meegedeeld binnen die termijn;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### holiday-royal-decree-2023-09-28 p-ea508dfe678e3cd1c68b9b26 (context by lk-c5c5acb5-ac16-4274-b895-3655b20c7bb8)

```text
Artikel 4
Dit artikel bepaalt de datum van inwerkingtreding.
```

### joint-committee-royal-decree-1973-05-18 p-a74c224de0380077f9dbcac7 (context by lk-0751ac2f-79d3-4d63-b3c0-cc1401ffbd1e)

```text
Tekst
```

### joint-committee-royal-decree-1973-05-18 p-44b867ececa1090eb17ca268 (cited by lk-0751ac2f-79d3-4d63-b3c0-cc1401ffbd1e)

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

### joint-committee-royal-decree-1973-05-18 p-6053895cd1aba1a1757b0c7a (cited by lk-0751ac2f-79d3-4d63-b3c0-cc1401ffbd1e)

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

### joint-committee-royal-decree-1973-05-18 p-4d46ac4c70ccc09d24e8b2dc (cited by lk-0751ac2f-79d3-4d63-b3c0-cc1401ffbd1e)

```text
(22° het verhuren van ruimten voor tentoonstellingen, beurzen, feestelijkheden, het al dan niet bestendig uitstallen van koopwaar, manifestaties van welke aard ook;
23° het inrichten van stands, tentoonstellingen, beurzen.) <KB 1991-06-19/31, art. 2, 004; Inwerkingtreding : 1991-07-20>
(Het paritair comité is niet bevoegd voor de ondernemingen gelijkgesteld met ondernemingen die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair Comité voor het vervoer en de logistiek, behalve als deze activiteiten een onlosmakelijk onderdeel vormen van een productie- of handelsactiviteit.) <KB 2007-05-07/45, art. 2, 005; Inwerkingtreding : 10-06-2007>
[2 Het paritair comité is evenmin bevoegd voor de bedienden van de ondernemingen die ressorteren onder het Paritair Comité voor de zelfstandige kleinhandel of het Paritair Comité voor de bedienden uit de internationale handel, het vervoer en de logistiek.]2
----------
(1)<KB 2021-03-28/03, art. 1, 006; Inwerkingtreding : 01-04-2021>
(2)<KB 2021-03-28/03, art. 2, 006; Inwerkingtreding : 01-04-2021>
```

### joint-committee-royal-decree-1973-05-18 p-8326da865d05c730c1d7cff0 (context by lk-0751ac2f-79d3-4d63-b3c0-cc1401ffbd1e)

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
Dossiernummer : 1973051804
Naar boven
Naar boven
```

### joint-committee-royal-decree-1973-05-18 p-23ee5baef45aabfe2937b550 (cited by lk-0751ac2f-79d3-4d63-b3c0-cc1401ffbd1e)

```text
Titel
1973051807
18 MEI 1973. - Koninklijk besluit tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor de stoffering en de houtbewerking. (NOTA : Raadpleging van vroegere versies vanaf 26-07-1983 en tekstbijwerking tot 01-04-2021)
Publicatie: 25 juli 1973
Nummer: 1973051807
bladzijde: 8656
Dossiernummer: 1973-05-18/04
Inwerkingtreding : 4 augustus 1973
5 gearchiveerde versies
3 uitvoeringbesluiten
```

### joint-committee-royal-decree-1973-05-18 p-f738530bc066ed30459a3480 (context by lk-0751ac2f-79d3-4d63-b3c0-cc1401ffbd1e)

```text
Inhoudstafel
```

### joint-committee-royal-decree-1973-05-18 p-c51e3a6f54f56908317daf9c (context by lk-0751ac2f-79d3-4d63-b3c0-cc1401ffbd1e)

```text
Art. 2. <Opheffingsbepaling>
```

### judicial-code-part-5-seizure-1967 p-5c2fb5b5be282664ca75eeae (context by lk-5d4005b8-410b-4fc2-af63-613b833769fa)

```text
Art. 1411. Komen iemand tegelijk de bedragen toe bedoeld ((in de artikel 1409 en 1409bis)) en pensioenen, gelden, uitkeringen, vergoedingen, (renten of rentebijslagen) als bedoeld in artikel 1410, § 1, dan worden die bedragen samengevoegd tot bepaling van het voor overdracht of beslag vatbare gedeelte (zoals bedoeld in artikel 1409, § 1). <W 12-05-1971, art. 10> <W 1993-01-14/34, art. 10, 011; Inwerkingtreding : 1993-03-02> <W 2000-03-24/50, art. 5, 034; Inwerkingtreding : 14-05-2000>
Voor de bepaling van dat gedeelte komen genoemde bedragen eerst in aanmerking na aftrek van de afhoudingen krachtens de wettelijke bepalingen inzake belastingen en maatschappelijke zekerheid, en krachtens particuliere en collectieve overeenkomsten betreffende aanvullende voordelen van maatschappelijke zekerheid.
```

### judicial-code-part-5-seizure-1967 p-a91bc3fc6b273bd6d843e301 (cited by lk-5d4005b8-410b-4fc2-af63-613b833769fa)

```text
Art. 1411bis.<Ingevoegd bij W 2005-12-27/31, art. 4; Inwerkingtreding : 01-01-2007> § 1. De beperkingen en uitsluitingen waarin de artikelen 1409, 1409bis en 1410 voorzien, zijn eveneens van toepassing op de in die artikelen bedoelde bedragen indien ze worden gecrediteerd op een zichtrekening, geopend bij een kredietinstelling als bedoeld in artikel 1 van de wet van 22 maart 1993 op het statuut van en het toezicht op de kredietinstellingen.
§ 2. De schuldenaar mag met alle wettelijke middelen bewijzen dat overeenkomstig de artikelen 1409, 1409bis en 1410 niet voor beslag of overdracht vatbare bedragen gecrediteerd werden op een zichtrekening die het voorwerp uitmaakt van beslag of overdracht.
Bedragen die de werkgever van de schuldenaar stort op een zichtrekening van de schuldenaar worden vermoed, tot anders bewezen is, gedeeltelijk onvatbaar te zijn voor beslag of overdracht overeenkomstig artikel 1409, § 1. Dit vermoeden geldt alleen bij de verhoudingen tussen de schuldenaar en zijn schuldeisers.
§ 3. De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels die het mogelijk maken een bijzondere code bij de in de artikelen 1409, 1409bis en 1410 bedoelde bedragen te vermelden op het ogenblik waarop deze bedragen ingeschreven worden op de creditzijde van de zichtrekening. Deze bijzondere code wordt vermeld op het uittreksel van de zichtrekening.
Deze laatste verplichting geldt niet voor inschrijvingen op de creditzijde van de zichtrekening ten gevolge van een storting in contanten, behalve in de door de Koning bepaalde gevallen en volgens de door Hem vastgelegde nadere regels.
§ 4. De opdrachtgever van de betaling op een zichtrekening van een bedrag als bedoeld in de artikelen 1409 en 1410, §§ 1, 2° tot 8°, en 2, deelt de in § 3 bedoelde code mee aan zijn financiële instelling, die hem op haar beurt meedeelt aan de kredietinstelling waarbij die zichtrekening aangehouden wordt.
§ 5. De opdrachtgever van een betaling bedoeld in § 4, die verzuimt een bijzondere code toe te kennen of die verzuimt deze mee te delen aan zijn financiële instelling waarvan sprake in § 4, wordt gestraft met [1 een straf van niveau 1, waarbij in afwijking van de artikelen 36 en 38 van het Strafwetboek de geldboete ten hoogste 40.000 euro bedraagt]1.
Het vorige lid is niet van toepassing op de opdrachtgevers van de bedragen als bedoeld bij de artikelen 1409bis en 1410, § 1, 1°.
De opdrachtgever van een betaling die frauduleus een bijzondere code toekent aan andere bedragen dan die bedoeld in de artikelen 1409, 1409bis of 1410, wordt gestraft met [1 een straf van niveau 1, waarbij in afwijking van de artikelen 36 en 38 van het Strafwetboek de geldboete ten hoogste 40.000 euro bedraagt]1.
[1 ...]1
§ 6. De opdrachtgever van een betaling die frauduleus een bijzondere code toekent aan andere bedragen dan die bedoeld in de artikelen 1409, 1409bis of 1410, en die daartoe voor de beslagrechter wordt opgeroepen, kan geheel of ten dele schuldenaar worden verklaard van de oorzaken en de kosten van het beslag of de overdracht, onverminderd schadevergoeding ten aanzien van de partij, indien daartoe grond bestaat.
----------
(1)<W 2026-03-30/01, art. 80, 148; Inwerkingtreding : 01-09-2026>
```

### judicial-code-part-5-seizure-1967 p-fa421cbd0164e47cb298d7c8 (cited by lk-5d4005b8-410b-4fc2-af63-613b833769fa)

```text
Art. 1411ter. <Ingevoegd bij W 2005-12-27/31, art. 5; Inwerkingtreding : 01-01-2007> § 1. In geval van beslag of overdracht van de in artikel 1411bis, § 1, bedoelde bedragen, gelden de beperkingen en uitsluitingen waarin de artikelen 1409, 1409bis en 1410 voorzien gedurende een periode van dertig dagen vanaf de inschrijving van deze bedragen op de creditzijde van de zichtrekening.
Wanneer niettemin de beschermde sommen het voorwerp zijn van een globale storting op een zichtrekening, terwijl ze betrekking hebben op een duur van meer dan één maand, is de bescherming van toepassing gedurende een overeenstemmende periode, vanaf de datum van inschrijving op de creditzijde van de zichtrekening. Voor de toepassing van dit lid telt een maand dertig dagen.
§ 2. De berekening van het niet voor beslag of overdracht vatbare gedeelte van het saldo op de zichtrekening gebeurt naar evenredigheid van de dagen van de in § 1 bedoelde periode die overblijven sinds de inschrijving van de niet voor beslag of overdracht vatbare bedragen op de creditzijde van de zichtrekening.
§ 3. Artikel 1411 wordt niet toegepast op de gevallen bedoeld in dit artikel.
```

### judicial-code-part-5-seizure-1967 p-cc78ab7e40943ef9b729fcf5 (context by lk-5d4005b8-410b-4fc2-af63-613b833769fa)

```text
Art. 1411quater. <Ingevoegd bij W 2005-12-27/31, art. 6; Inwerkingtreding : 01-01-2007> § 1. In geval van beslag op een zichtrekening, deelt de kredietinstelling in de in artikel 1452 bedoelde verklaring een lijst mee van de bedragen voorzien van een code die gecrediteerd zijn tijdens de periode van dertig dagen die aan de datum van het beslag voorafgaat.
In geval van overdracht van een bedrag dat op een zichtrekening gecrediteerd is, deelt de kredietinstelling bij ter post aangetekende brief aan de gerechtsdeurwaarder, de overnemer of de schuldeiser, binnen vijftien dagen vanaf de ontvangst van de kennisgeving de overdracht, het saldo op de zichtrekening mee evenals een lijst van de bedragen voorzien van een code die gecrediteerd zijn tijdens de periode van dertig dagen die de datum van de overdracht voorafgaat alsook de datum waarop die bedragen voorzien van een code gecrediteerd werden.
§ 2.
1. Indien het beslag of de overdracht werd betekend door een gerechtsdeurwaarder maakt deze de in artikel 1411ter, § 2, omschreven berekening.
Op straffe van nietigheid van het beslag of van de overdracht verstuurt de gerechtsdeurwaarder deze berekening aan de schuldenaar bij een ter post aangetekende brief met bericht van ontvangst, binnen acht dagen na de kennisgeving van de verklaring bedoeld in § 1.
Op straffe van nietigheid van het beslag of van de overdracht verstuurt hij een kopie van de berekening aan de kredietinstelling bij een ter post aangetekende brief met bericht van ontvangst, binnen acht dagen na de kennisgeving van de verklaring bedoeld in § 1. Na ontvangst ervan door de kredietinstelling kan de schuldenaar vrij beschikken over de in de berekening vermelde bedragen die niet vatbaar zijn voor beslag of overdracht.
2. Indien het beslag of de overdracht niet werd betekend door een gerechtsdeurwaarder, maakt de overnemer of de schuldeiser de in artikel 1411ter, § 2, omschreven berekening.
Op straffe van nietigheid van het beslag of van de overdracht verstuurt hij deze berekening aan de schuldenaar bij een ter post aangetekende brief met bericht van ontvangst binnen acht dagen na de kennisgeving van de verklaring bedoeld in § 1.
Op straffe van nietigheid van het beslag of van de overdracht verstuurt hij een kopie van de berekening aan de kredietinstelling bij een ter post aangetekende brief met bericht van ontvangst binnen acht dagen na de kennisgeving van de verklaring bedoeld in § 1. Na ontvangst ervan door de kredietinstelling kan de schuldenaar vrij beschikken over de in de berekening vermelde bedragen die niet vatbaar zijn voor beslag of overdracht.
3. Op straffe van nietigheid van het beslag of van de overdracht wordt bij de ter post aangetekende brief met bericht van ontvangst aan de schuldenaar, een antwoordformulier gevoegd waarvan de Koning het model bepaalt.
4. Op straffe van verval deelt de schuldenaar, binnen acht dagen vanaf de aanbieding aan zijn woonplaats van de ter post aangetekende brief met bericht van ontvangst, zijn opmerkingen op het antwoordformulier mee aan de afzender bij ter post aangetekende brief met bericht van ontvangst.
5. Op straffe van verval legt de gerechtsdeurwaarder, de schuldeiser of de overnemer, binnen vijf dagen vanaf de aanbieding aan het op het antwoordformulier vermelde adres van de ter post aangetekende brief met bericht van ontvangst die de opmerkingen van de schuldenaar bevat, ter griffie van de beslagrechter een afschrift van de berekening en van het gestandaardiseerd antwoordformulier met de opmerkingen van de schuldenaar neer.
De beslagrechter bepaalt dag en uur van het onderzoek en de regeling van de moeilijkheden, na de schuldeiser of de overnemer en de schuldenaar te hebben gehoord of opgeroepen.
De griffier roept de partijen op en verwittigt, in voorkomend geval, de instrumenterende gerechtsdeurwaarder.
De beslagrechter doet uitspraak bij voorrang boven alle andere zaken, zowel in aanwezigheid als bij ontstentenis van de partijen.
Zijn beschikking is niet vatbaar voor verzet of hoger beroep.
```

### protected-income-code-royal-decree-2006-07-04 p-f79da04446e805b5521cbadf (context by lk-5d4005b8-410b-4fc2-af63-613b833769fa)

```text
Tekst
```

### protected-income-code-royal-decree-2006-07-04 p-7d031fe6973dd84dd1c9c912 (cited by lk-5d4005b8-410b-4fc2-af63-613b833769fa)

```text
Artikel 1. Teneinde te beantwoorden aan het bepaalde in artikel 1411bis, § 3, eerste lid, van het Gerechtelijk Wetboek, vermeldt de opdrachtgever de volgende codes in de overschrijvingsopdracht wanneer een bedrag bedoeld in de artikelen 1409, 1409bis en 1410 van hetzelfde Wetboek gecrediteerd wordt op een zichtrekening bij een kredietinstelling door middel van een overschrijving :
1° de drie tekens /A/ voor de bedragen beoogd in de artikelen 1409, § 1, en 1409bis van hetzelfde Wetboek;
2° de drie tekens /B/ voor de bedragen beoogd in de artikelen 1409, § 1bis, en 1410, § 1, van hetzelfde Wetboek;
3° de drie tekens /C/ voor de bedragen beoogd in artikel 1410, § 2, van hetzelfde Wetboek;
De letters A, B, C moeten steeds een hoofdletter zijn.
De opdrachtgever vermeldt de code, gevolgd door een spatie, in de eerste vakjes van de ruimte voor vrije mededelingen, voor enige andere mededeling.
```

### protected-income-code-royal-decree-2006-07-04 p-92a6634f1aa4fb02c991b4e3 (context by lk-5d4005b8-410b-4fc2-af63-613b833769fa)

```text
Art. 2. Teneinde te beantwoorden aan het bepaalde in artikel 1411bis, § 3, tweede lid, van hetzelfde Wetboek, deelt de opdrachtgever, ingeval hij niet de rekeninghouder is, de in artikel 1 bedoelde code mee aan de kredietinstelling overeenkomstig de door dit artikel bepaalde modaliteiten, wanneer een bedrag bedoeld in de artikelen 1409, 1409bis en 1410 van hetzelfde Wetboek in contanten wordt betaald op een zichtrekening bij een kredietinstelling. De kredietinstelling levert aan de opdrachtgever een document waarop de betaling en de meegedeelde code wordt vermeldt. De kredietinstelling vermeldt eveneens de code tegenover het gecrediteerde bedrag.
```

### protected-income-code-royal-decree-2006-07-04 p-d807ba2d8cb6bcddd5d22181 (cited by lk-5d4005b8-410b-4fc2-af63-613b833769fa)

```text
Art. 3. Teneinde te beantwoorden aan het bepaalde in artikel 1411bis, § 2, tweede lid, van hetzelfde Wetboek, krijgen de bedragen, die de werkgever van de schuldenaar door middel van een overschrijving of in contanten betaalt op een zichtrekening van de schuldenaar, de code /A/. Het bepaalde in de artikelen 1 en 2 is van overeenkomstige toepassing.
```

### protected-income-code-royal-decree-2006-07-04 p-11a36fafd1f77dd5ebcd1f1b (cited by lk-5d4005b8-410b-4fc2-af63-613b833769fa)

```text
Art. 4. Op 1 januari 2007 treden in werking :
1° de artikelen 4 tot 8 van de wet van 27 december 2005 houdende diverse bepalingen;
2° dit besluit.
```

### protected-income-code-royal-decree-2006-07-04 p-d0913673003060d6c5d68ba5 (context by lk-5d4005b8-410b-4fc2-af63-613b833769fa)

```text
Art. 5. <ingevoegd bij KB 2006-12-13/38, art. 3, 002; Inwerkingtreding : 01-01-2007> Onze Minister van Justitie is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 4 juli 2006.
ALBERT
Van Koningswege :
De Minister van Justitie,
Mevr. L. ONKELINX.
```

### protected-income-code-royal-decree-2006-07-04 p-1ea3632910de7047a6b9c9be (context by lk-5d4005b8-410b-4fc2-af63-613b833769fa)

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
Dossiernummer : 2006070432
Naar boven
Naar boven
```

### protected-income-code-royal-decree-2006-07-04 p-f4f9245b1260408373440ad2 (cited by lk-5d4005b8-410b-4fc2-af63-613b833769fa)

```text
Titel
2006009525
4 JULI 2006. - Koninklijk besluit houdende uitvoering van het artikel 1411bis, § 2 en § 3, van het Gerechtelijk Wetboek en tot vaststelling van de inwerkingtreding van de artikelen 4 tot 8 van de wet van 27 december 2005 houdende diverse bepalingen.
Bron: Justitie
Publicatie: 14 juli 2006
Nummer: 2006009525
bladzijde: 35379
Dossiernummer: 2006-07-04/32
Inwerkingtreding : 1 januari 2007
1 uitvoeringbesluit
```

### protected-income-code-royal-decree-2006-07-04 p-cc091d9cf916bf43a1c0d66e (context by lk-5d4005b8-410b-4fc2-af63-613b833769fa)

```text
Inhoudstafel
```

### labour-act-1971 p-436105e921b38c5a30d79880 (context by lk-5546fcc4-5703-4e5b-9f81-4a9fe4bdd9b1)

```text
Art. 10bis. <W 24-02-1978, art. 12> De personen die de leeftijdsgrens, bepaald in of in uitvoering van artikel 6 van de wet van 24 februari 1978, betreffende de arbeidsovereenkomst voor betaalde sportbeoefenaars niet bereikt hebben, mogen niet worden tewerkgesteld krachtens een arbeidsovereenkomst voor betaalde sportbeoefenaars.
HOOFDSTUK III. - Arbeids- en rusttijden.
Afdeling 1. - Zondagsrust.
```

### labour-act-1971 p-c7f7c64dcd1660ca97aed747 (cited by lk-5546fcc4-5703-4e5b-9f81-4a9fe4bdd9b1)

```text
Art. 11. Het is verboden werknemers 's zondags tewerk te stellen.
```

### labour-act-1971 p-cb2041321b97f068b281ac6e (cited by lk-5546fcc4-5703-4e5b-9f81-4a9fe4bdd9b1)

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

### labour-act-1971 p-a78e32927b256e29166ba5f4 (cited by lk-5546fcc4-5703-4e5b-9f81-4a9fe4bdd9b1)

```text
Art. 13. De werknemers mogen 's zondags tewerkgesteld worden in de bedrijven of voor het uitvoeren van werken aangewezen door de Koning.
```

### labour-act-1971 p-fc1c4325b62d3bf7b7bdc380 (context by lk-5546fcc4-5703-4e5b-9f81-4a9fe4bdd9b1, lk-3494d022-062a-4e4d-89a4-df65c02cabec, lk-b4159235-6dac-4d6b-8f77-d98ebb17eaf6)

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

### labour-act-1971 p-63a66554b15e01dd15b1e5db (context by lk-5546fcc4-5703-4e5b-9f81-4a9fe4bdd9b1, lk-3494d022-062a-4e4d-89a4-df65c02cabec, lk-b4159235-6dac-4d6b-8f77-d98ebb17eaf6, lk-1fc2838a-c7e0-4a48-b80e-6456fb6c3ce3, lk-475ffa10-60fa-4a64-b10c-aa9f1985f58b)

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

### labour-act-1971 p-ba68551f3619e2bbedddbe16 (cited by lk-5546fcc4-5703-4e5b-9f81-4a9fe4bdd9b1, lk-3494d022-062a-4e4d-89a4-df65c02cabec, lk-b4159235-6dac-4d6b-8f77-d98ebb17eaf6, lk-1fc2838a-c7e0-4a48-b80e-6456fb6c3ce3, lk-475ffa10-60fa-4a64-b10c-aa9f1985f58b)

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

### labour-act-1971 p-f35053acdc31aa97756e2642 (context by lk-5546fcc4-5703-4e5b-9f81-4a9fe4bdd9b1, lk-3494d022-062a-4e4d-89a4-df65c02cabec, lk-b4159235-6dac-4d6b-8f77-d98ebb17eaf6, lk-1fc2838a-c7e0-4a48-b80e-6456fb6c3ce3, lk-475ffa10-60fa-4a64-b10c-aa9f1985f58b)

```text
Inhoudstafel
HOOFDSTUK I. - Toepassingsgebied.
```

### labour-act-1971 p-a6e78a280b8b4f7b594cffef (cited by lk-3494d022-062a-4e4d-89a4-df65c02cabec, lk-b4159235-6dac-4d6b-8f77-d98ebb17eaf6, lk-1fc2838a-c7e0-4a48-b80e-6456fb6c3ce3)

```text
Art. 15. De Koning kan toestaan dat de werknemers twaalf maal per jaar 's zondags tewerkgesteld worden, zonder dat evenwel meer dan vier opeenvolgende weken van dit recht mag gebruik worden gemaakt :
1° in bedrijven die gedurende slechts een gedeelte van het jaar werken of waarin gedurende zekere seizoenen van het jaar intenser wordt gewerkt;
2° in bedrijven die in openlucht worden uitgeoefend en waarin de arbeid kan worden belemmerd door ongunstig weder.
De werkgever die zondagsarbeid met toepassing van het eerste lid doet verrichten, brengt dit binnen vierentwintig uur ter kennis van de door de Koning aangewezen ambtenaar.
```

### labour-act-1971 p-56896541c7333c44d793c993 (cited by lk-3494d022-062a-4e4d-89a4-df65c02cabec, lk-b4159235-6dac-4d6b-8f77-d98ebb17eaf6, lk-1fc2838a-c7e0-4a48-b80e-6456fb6c3ce3)

```text
Art. 16. De werknemers die zondagsarbeid verrichten met toepassing van de artikelen 12, 13, 14 en 15, hebben recht op inhaalrust in de loop van de zes dagen die op de bewuste zondag volgen.
De rusttijd bedraagt een volle dag, indien de zondagsarbeid langer dan vier uren heeft geduurd en ten minste een halve dag indien hij niet langer dan vier uren heeft geduurd; in dit laatste geval moet de inhaalrust worden verleend vóór of na 13 uur en op die dag mag niet langer dan vijf uur arbeid worden verricht.
De Koning kan een andere regeling voor inhaalrust voorschrijven. Hij mag evenwel de in het tweede lid bepaalde duur van de inhaalrust niet wijzigen, tenzij om deze vast te stellen op de werkelijke duur van de verrichte zondagsarbeid.
```

### labour-act-1971 p-30572a674f52503287340477 (context by lk-1fc2838a-c7e0-4a48-b80e-6456fb6c3ce3)

```text
Art. 17. <W 1987-03-17/33, art. 19, 002; Inwerkingtreding : 01-07-1987> De werknemers die (arbeid verrichten in opeenvolgende ploegen) kunnen op zondag worden tewerkgesteld op voorwaarde dat hun arbeid een keer per week wordt onderbroken gedurende een periode van vierentwintig opeenvolgende uren waarvan er ten minste achttien op de zondag vallen. <W 1997-02-17/47, art. 2, 017; Inwerkingtreding : 08-04-1998>
```

### labour-act-1971 p-9489352f5707f2246a382bf7 (context by lk-475ffa10-60fa-4a64-b10c-aa9f1985f58b)

```text
Art. 19bis. <W 1985-01-22/30, art. 145, 002> De tijd, door een jeugdige werknemer die nog onderworpen is aan de deeltijdse leerplicht zoals bedoeld bij artikel 1, § 1, van de wet van 29 juni 1983 betreffende de leerplicht besteed aan het volgen van onderwijs met beperkt leerplan of aan een voor de vervulling van de leerplicht erkende vorming, wordt als arbeidsduur beschouwd.
```

### labour-act-1971 p-ad623f544f59068205dde56b (cited by lk-475ffa10-60fa-4a64-b10c-aa9f1985f58b)

```text
Art. 20. § 1. De dagelijkse grens van de arbeidsduur kan op negen uren worden gebracht wanneer de arbeidstijdregeling per week een halve, een hele of meer dan een rustdag behalve de zondag, omvat.
§ 2. Ze kan op tien uren worden gebracht voor de werknemers die wegens de afstand van de werkplaats niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren.
Onder werknemers die niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren, wordt verstaan degenen die gedurende meer dan veertien uren moeten van huis zijn.
De berekening van de uren afwezigheid geschiedt vanaf de woon- of verblijfplaats op basis van de dienstregelingen der gemeenschappelijke vervoermiddelen die de werknemer ter beschikking staan.
De Koning kan de dagelijkse grens waarvan sprake in het eerste lid van deze paragraaf wijzigen. Hij kan eveneens de erin bepaalde regeling uitbreiden tot alle werknemers van een werf of van een werkplaats wanneer de meerderheid van de aldaar tewerkgestelde werknemers niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren.
```

### labour-act-1971 p-3187d811727ce7eb439c21fa (context by lk-475ffa10-60fa-4a64-b10c-aa9f1985f58b; excerpt; retrieve the complete passage with source.passages)

```text
Art. 20bis.<W 1985-01-22/30, art. 76, 002> (§ 1. [1 De grenzen vastgesteld bij artikel 19 kunnen worden overschreden door middel van het arbeidsreglement of een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.]1
Het arbeidsreglement en, in voorkomend geval, de collectieve arbeidsovereenkomst vermelden ten minste :
1° [1 De gemiddelde wekelijkse arbeidsduur alsmede het aantal arbeidsuren dat moet worden gepresteerd over de referteperiode waarvan de duur een kalenderjaar bedraagt, tenzij een andere periode van twaalf opeenvolgende maanden wordt vastgesteld. Van deze referteperiode van een kalenderjaar of van een andere vastgestelde periode van twaalf opeenvolgende maanden, kan niet worden afgeweken, noch bij arbeidsreglement, noch bij collectieve arbeidsovereenkomst;]1
2° het aantal uren dat beneden of boven de dagelijkse grens van de arbeid, zoals vastgesteld in het uurrooster vermeld in het arbeidsreglement, mag worden gepresteerd, zonder dat de uren die meer of minder worden gepresteerd twee uren mogen overschrijden en zonder dat de dagelijkse arbeidsduur negen uren mag overschrijden;
3° het aantal uren dat beneden of boven de wekelijkse grens van de arbeid, zoals vastgesteld in het uurrooster vermeld in het arbeidsreglement, mag worden gepresteerd, zonder dat de uren die meer of minder worden gepresteerd vijf uren mogen overschrijden en zonder dat de wekelijkse arbeidsduur vijfenveertig uren mag overschrijden.
De nieuwe uurroosters die voortvloeien uit de toepassing van het eerste lid moeten het voorwerp uitmaken van een aanpassing van het arbeidsreglement overeenkomstig de beginselen van het tweede lid volgens de bepalingen van artikel 6, 1°, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.) <W 1994-12-21/31, art. 78, 011; Inwerkingtreding : 02-01-1995>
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
De overeenkomst, bedoeld in het vierde lid, of een afschrift ervan, moet zich, gedurende de periode waarop ze betrekking heeft, bevinden op de plaats waar het arbeidsreglement kan worden geraadpleegd met toepassing van artikel 15 van voormelde wet van 8 april 1965. Nadien moet ze gedurende een periode van 5 jaar worden bewaard, te rekenen vanaf de 
[... 332 more characters]
```

### labour-act-1971 p-1e130b79a7a83599013f3b5a (cited by lk-ed5bad6d-bb63-4c77-af89-711451fc92ff, lk-ef8569e4-da70-46ef-9dd8-be269ff4d8b3, lk-6f73ce61-2eeb-4239-919c-ef18faea8cc9)

```text
(1)<Ingevoegd bij W 2017-03-05/03, art. 68, 038; Inwerkingtreding : 01-02-2017>
```

### labour-act-1971 p-ee216fdfa4c29a5937de6588 (cited by lk-ed5bad6d-bb63-4c77-af89-711451fc92ff, lk-ef8569e4-da70-46ef-9dd8-be269ff4d8b3, lk-6f73ce61-2eeb-4239-919c-ef18faea8cc9)

```text
Art. 20quater. [1 § 1. Het arbeidsreglement kan voorzien dat, op voorafgaandelijk schriftelijk verzoek van de voltijdse werknemer en na het sluiten van de overeenkomst, bedoeld in het tweede lid, 2°, volgens de voorschriften bepaald in paragraaf 5, een wisselend week-regime kan worden toegepast waarbij de bij artikel 19 vastgestelde grenzen worden overschreden. Het verzoek heeft betrekking op een periode van maximum zes maanden en is hernieuwbaar.
Voor de toepassing van dit artikel wordt verstaan onder:
1° wisselend weekregime: een arbeidsregeling georganiseerd volgens een cyclus die is gespreid over een periode van twee opeenvolgende weken waarbij de prestaties in de eerste week worden gecompenseerd door de prestaties in de tweede week, teneinde de normale wekelijkse arbeidsduur gemiddeld na te leven. In afwijking hierop kan tijdens het 3de trimester een cyclus zich spreiden over een periode van vier opeenvolgende weken tijdens dewelke de normale wekelijkse arbeidsduur gemiddeld moet worden nageleefd;
2° cyclus: de opeenvolging van dagelijkse werkroosters in een vaste volgorde die bepaald wordt in een schriftelijke overeenkomst tussen de werkgever en werknemer en waarvan de prestaties zich situeren binnen het kader dat voor de toepassing van het wisselend weekregime is vastgesteld in het arbeidsreglement;
3° week: een periode van zeven opeenvolgende dagen, die zich niet noodzakelijk uitstrekt van maandag tot en met zondag.
§ 2. In afwijking van paragraaf 1, tweede lid, 1°, en ten gevolge van een onvoorziene gebeurtenis in hoofde van de werknemer, kunnen de partijen overeenkomen dat de cyclus zich uitstrekt over een periode van vier opeenvolgende weken. In dergelijk geval zal de normale wekelijkse arbeidsduur gemiddeld nageleefd moeten worden tijdens deze cyclus van vier weken. Deze afwijking dient het voorwerp uit te maken van een geschreven en gemotiveerd verzoek vanwege de werknemer waarin de onvoorzienbare gebeurtenis in diens hoofde opgenomen is en van een schriftelijke overeenkomst tussen de werkgever en de werknemer die als bijlage gaat bij de overeenkomst bedoeld in paragraaf 1, tweede lid, 2°. Deze overeenkomst vermeldt de overeengekomen cyclus gespreid over een periode van vier opeenvolgende weken, alsook de periode gedurende welke deze van toepassing is en moet uiterlijk worden afgesloten op het ogenblik dat de werknemer begint te werken in het kader van deze afwijking.
§ 3. Het arbeidsreglement vermeldt minstens het volgende:
1° de gemiddelde wekelijkse arbeidsduur die moet worden nageleefd binnen de cyclus;
2° de dagen van de week waarop arbeidsprestaties kunnen worden vastgesteld;
3° het dagelijks tijdvak waarbinnen arbeidsprestaties kunnen worden vastgesteld;
4° de minimale en maximale dagelijkse arbeidsduur, zonder dat de dagelijkse arbeidsduur negen uren mag overschrijden;
5° de minimale en maximale wekelijkse arbeidsduur, zonder dat de arbeidsduur per week vijfenveertig uren mag overschrijden.
§ 4. De werkgever die weigert in te gaan op het verzoek van de werknemer, bedoeld in paragraaf 1, eerste lid, moet deze weigering schriftelijk motiveren en binnen de maand aan de werknemer bezorgen.
§ 5. Indien de werkgever ingaat op het verzoek van de werknemer, wordt de schriftelijke overeenkomst, bedoeld in paragraaf 1, tweede lid, 2°, uiterlijk gesloten op het tijdstip waarop de werknemer de arbeidsprestaties binnen de in het kader van het wisselend weekregime overeengekomen cyclus aanvangt. Deze overeenkomst vermeldt eveneens de begin- en einddatum van de periode gedurende dewelke het wisselend weekregime wordt toegepast, zonder de maximale duur van zes maanden, bedoeld in paragraaf 1, eerste lid, te overschrijden.
Bij toepassing van een wisselend weekregime moet bovendien op elk tijdstip kunnen worden vastgesteld wanneer de cyclus begint.
De werknemer heeft het recht om het wisselend weekregime vroegtijdig stop te zetten ten einde zijn oorspronkelijke arbeidsregeling te hervatten, mits hij de werkgever hiervan twee weken voor de start van een nieuwe cyclus op de hoogte brengt.
§ 6. Het verzoek van de werknemer, bedoeld in paragraaf 1, eerste lid, of een afschrift ervan, moet zich, gedurende de periode waarop het betrekking heeft, bevinden op de plaats waar het arbeidsreglement kan worden geraadpleegd met toepassing van artikel 15 van voormelde wet van 8 april 1965. Nadien moet het door de werkgever worden bewaard gedurende vijf jaar te rekenen vanaf het einde van de periode waarop het betrekking heeft.
Een afschrift van de overeenkomst, bedoeld in paragraaf 1, tweede lid, 2°, wordt overgemaakt aan de werknemer. Wanneer het Comité voor preventie en bescherming op het werk, of, bij ontstentenis daarvan, de vakbondsafvaardiging, hierom verzoekt, wordt hen eveneens een afschrift van deze overeenkomst overgemaakt.
De overeenkomst, bedoeld in paragraaf 1, tweede lid, 2°, of een afschrift ervan, moet zich, gedurende de periode waarop zij betrekking heeft, bevinden op de plaats waar het arbeidsreglement kan worden geraadpleegd met toepassing van artikel 15 van voormelde wet van 8 april 1965. Nadien moet ze gedurende vijf jaar worden bewaard, te rekenen vanaf de erin vermelde einddatum.
Indien de partijen overeengekomen zijn om een aangepast weekregime toe te passen als bedoeld in paragraaf 2, moet de overeenkomst bedoeld in paragraaf 2 of een afschrift ervan, zich bevinden op de plaats waar het arbeidsreglement kan worden geraadpleegd in uitvoering van artikel 15 van voormelde wet van 8 april 1965 gedurende de hele periode tijdens dewelke deze van toepassing is. Nadien moet zij gedurende een jaar worden bewaard, te rekenen vanaf de dag waarop de erin opgenomen uurroosters niet langer van toepassing zijn.
```

### labour-act-1971 p-8cbac2e29f3698bfaeef673f (cited by lk-ed5bad6d-bb63-4c77-af89-711451fc92ff, lk-ef8569e4-da70-46ef-9dd8-be269ff4d8b3)

```text
§ 7. De rustdagen bepaald bij de wet van 4 januari 1974 betreffende de feestdagen en de periodes van schorsing van de uitvoering van de arbeidsovereenkomst bepaald in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten gelden als arbeidsduur voor de berekening van de gemiddelde wekelijkse arbeidsduur die moet worden nageleefd binnen de cyclus.
§ 8. De grenzen vastgesteld in paragraaf 3, 4° en 5°, kunnen worden overschreden in geval van toepassing van de artikelen 25, 25bis en 26.
De toepassing van artikel 25bis is enkel toegelaten in de weken waarin een overschrijding van de normale wekelijkse arbeidsduur is voorzien in toepassing van dit artikel.
§ 9. Het verzoek van de werknemer bedoeld in paragraaf 1, eerste lid, kan geen aanleiding geven tot een nadelige behandeling vanwege de werkgever.
De werkgever stelt geen handelingen die ertoe strekken eenzijdig een einde te maken aan de dienstbetrekking van de werknemer die een verzoek verricht bedoeld in paragraaf 1, eerste lid, behalve om redenen die vreemd zijn aan dit verzoek.]1
----------
(1)<Ingevoegd bij W 2022-10-03/06, art. 6, 047; Inwerkingtreding : 20-11-2022>
```

### labour-act-1971 p-b58b64eeb717814fbde42e44 (context by lk-ed5bad6d-bb63-4c77-af89-711451fc92ff, lk-ef8569e4-da70-46ef-9dd8-be269ff4d8b3)

```text
Art. 21. <W 1989-12-22/31, art. 189, 006; Inwerkingtreding : 09-01-1990> De duur van elke werkperiode mag niet korter zijn dan drie uren. Deze duur kan gewijzigd worden door de Koning of door een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.
Onverminderd de bepalingen van het eerste lid, kan de Koning voorwaarden stellen aan de verdeling van prestaties in verschillende werkperiodes tijdens eenzelfde dag.
```

### labour-act-1971 p-66070b577cdd04f21eae9bf8 (context by lk-6f73ce61-2eeb-4239-919c-ef18faea8cc9)

```text
De werkgever stelt geen handelingen die ertoe strekken eenzijdig een einde te maken aan de dienstbetrekking van de werknemer die een verzoek verricht bedoeld in § 1, tweede lid, behalve om redenen die vreemd zijn aan het verzoek.
§ 3. De werknemer die in toepassing van dit artikel zijn normale voltijdse prestaties verricht gedurende vier dagen per week kan geen vrijwillige overuren presteren overeenkomstig artikel 25bis van deze wet op de andere dagen van de week.
§ 4. In afwijking van de artikelen 11 en 12 van voormelde wet van 8 april 1965, worden de bepalingen van de collectieve arbeidsovereenkomst, gesloten ter invoering van een arbeidsregeling bedoeld in dit artikel, die het arbeidsreglement wijzigen, in het arbeids-reglement ingevoegd vanaf de registratie van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.]1
----------
(1)<Ingevoegd bij W 2022-10-03/06, art. 5, 047; Inwerkingtreding : 20-11-2022>
```

### labour-act-1971 p-c3741880a08baa1469c4a2ee (cited by lk-6f73ce61-2eeb-4239-919c-ef18faea8cc9)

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

