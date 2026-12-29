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
  "seconds": 17.6,
  "detail": "run by the remote factory executor at 838e7c1a5e4e3b09f39ffc0ed1af35f2f7b16394"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 11.2,
  "detail": "run by the remote factory executor at 838e7c1a5e4e3b09f39ffc0ed1af35f2f7b16394"
 }
]
```

## lk-76b74dc0-e13d-41f8-ac3a-e33b464706d6

- inputSha256: `3b8a6063a29e4c11b8ba0ffad101c00ccd4901a3edd631b7bd03df2063e4658e`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-4268776a0b7d2cda02d18ffb (context), employment-contracts-act-1978-recopy-2026-12/p-f6255ff970977f66c0035665 (cited), employment-contracts-act-1978-recopy-2026-12/p-805e876fec3f6e43a7831abc (context), employment-contracts-act-1978-recopy-2026-12/p-9556bb223f2439fb11eb6809 (context), employment-contracts-act-1978-recopy-2026-12/p-b091b82d3c22b405e2ab8986 (cited), employment-contracts-act-1978-recopy-2026-12/p-05ceb0ba7b268d0658a7f157 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-76b74dc0-e13d-41f8-ac3a-e33b464706d6","kind":"deadline","title":"Commercial representatives: commission on territory deals and payment within thirty days after the end of the contract","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f6255ff970977f66c0035665","quote":"heeft tijdens de uitvoering van zijn overeenkomst recht op commissieloon voor de zaken die de werkgever zonder de tussenkomst van de handelsvertegenwoordiger met die cliënteel of in die sector sluit."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f6255ff970977f66c0035665","quote":"voor zover de order tijdens de uitvoering van de overeenkomst is doorgegeven."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-b091b82d3c22b405e2ab8986","quote":"binnen de termijn van dertig dagen volgend op het einde van de overeenkomst, aan de handelsvertegenwoordiger het volledige bedrag van het commissieloon op alle aanvaarde orders uit te betalen."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-b091b82d3c22b405e2ab8986","quote":"Het in de artikelen 91 en 93, tweede lid, bedoelde commissieloon moet worden uitbetaald binnen dertig dagen volgende op de aanvaarding van de order."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-b091b82d3c22b405e2ab8986","quote":"Het in de artikelen 92 en 94 bedoelde commissieloon moet uiterlijk worden uitbetaald voor het einde, respectievelijk van de vierde en van de zevende maand volgende op het einde van de overeenkomst."}],"actor":{"text":"Employer of a commercial representative.","evidenceIds":["e1","e3"]},"action":{"text":"Pays commission on deals in an exclusive clientele or sector, and pays all commission on accepted orders within thirty days after the contract ends.","evidenceIds":["e1","e3"]},"conditions":[{"text":"A representative who alone must visit a contractual clientele or sector earns commission on deals the employer concludes there without them, and on deals concluded during suspension or after the end if the order was passed during the contract.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Within 30 days after the end of the contract for accepted orders; within 30 days of acceptance for art. 91 and 93 second paragraph commission; by the end of the 4th and 7th month after the end for arts. 92 and 94.","evidenceIds":["e3","e4","e5"]}],"limitations":["Research package rq-89fab2f93cdb1efc93503b82af4f507f. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Articles 93 and 99. Articles 91, 92 and 94 were not read.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Register entry, 10 December 2026: REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) was added because it concerns commission owed to employed commercial representatives, part of the employment and payroll scope of that entry, as for the other propositions on this Act. Arts. 91, 92 and 94 were also read; they define the commissions whose payment dates art. 99 sets and change no claim. No claim or quote changed.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-82ec12e6-02c4-4fa3-9109-c4fef915a7e7

- inputSha256: `399add338ae6687ca3c5bc469ef7d78d356a13a5b98186d6cebd545f7e0dd217`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-971537648acec870271398cf (context), employment-contracts-act-1978-recopy-2026-12/p-5dc92cbe5924a21c544a3228 (cited), employment-contracts-act-1978-recopy-2026-12/p-796512384cb6d4613548a38e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-82ec12e6-02c4-4fa3-9109-c4fef915a7e7","kind":"prohibition","title":"Economic suspension of a white-collar employee waits until all full catch-up rest days are granted and average weekly working time is respected","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5dc92cbe5924a21c544a3228","quote":"De uitvoering van de overeenkomst kan bij toepassing van artikel 77/4 maar worden geschorst, wanneer de bediende al zijn volledige dagen inhaalrust waarop hij recht heeft"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5dc92cbe5924a21c544a3228","quote":"De in § 1 bedoelde schorsing moet eveneens worden verdaagd zolang, bij toepassing van artikel 20bis van de arbeidswet van 16 maart 1971, de prestaties van de werknemer de gemiddelde wekelijkse arbeidsduur over de periode die de schorsing van de uitvoering van de overeenkomst voorafgaat, overschrijden."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5dc92cbe5924a21c544a3228","quote":"De werkgever mag volledige rustdagen toekennen om deze gemiddelde wekelijkse arbeidsduur na te leven."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5dc92cbe5924a21c544a3228","quote":"ingevolge de artikelen 16 en 26bis van de arbeidswet van 16 maart 1971, de artikelen 7, § 3, en 8, § 3, van de wet van 14 december 2000 tot vaststelling van sommige aspecten van de organisatie van de arbeidstijd in de openbare sector en de artikelen 11 en 12 van de wet van 4 januari 1974 betreffende de feestdagen, reeds heeft toegekend gekregen."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5dc92cbe5924a21c544a3228","quote":"(1)<Ingevoegd bij W 2011-04-12/05, art. 22, 071; Inwerkingtreding : 01-01-2012>"}],"actor":{"text":"Employer applying article 77/4.","evidenceIds":["e1"]},"action":{"text":"May not suspend under art. 77/4 until the employee has been granted all the full days of catch-up rest to which he is entitled under arts. 16 and 26bis of the Labour Act of 16 March 1971, arts. 7, § 3, and 8, § 3, of the Act of 14 December 2000 on certain aspects of working-time organisation in the public sector, and arts. 11 and 12 of the Act of 4 January 1974 on public holidays (§ 1).","evidenceIds":["e1","e4"]},"conditions":[{"text":"Where working time is organised under art. 20bis of the Labour Act, the suspension must also be postponed as long as the employee's work exceeds the average weekly working time over the period preceding the suspension (§ 2, first paragraph).","evidenceIds":["e2"]}],"exceptions":[{"text":"To respect that average weekly working time, the employer may grant full rest days (§ 2, second paragraph); this is a way to reach the average, not a waiver of § 1 or § 2.","evidenceIds":["e3"]}],"timing":[{"text":"Inserted by art. 22 of the Act of 12 April 2011, in force 1 January 2012; no later amendment marker in the archived consolidated text (updated to 15 June 2026).","evidenceIds":["e5"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Article 77/5. Relevant to Flie's working-time balance only as follows: owed full days of catch-up rest under the provisions listed in § 1 postpone the scheme, and, where art. 20bis of the Labour Act applies, so do hours above the average weekly working time over the period before the suspension. Art. 77/5 does not name partial-day balances or overtime outside these provisions, so it does not support a rule that any positive balance blocks the scheme. The cross-referenced provisions of the Labour Act, the public-sector working-time Act of 14 December 2000 and the Public Holidays Act were not re-read for this proposition; whether the public-sector Act can apply to a private construction employer was not examined.","Applicable collective agreements were not read. No executable rule; empty collections do not imply absence.","LR5 improvement 2026-12-16: The action now quotes the full § 1 enumeration, § 2 is a condition limited to working time under art. 20bis, the limitation was narrowed, timing added, and the kind changed from exception to prohibition (no suspension before the conditions are met).","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-01-01","evidenceIds":["e5"],"note":"Art. 77/5 of the Act of 3 July 1978 was inserted by art. 22 of the Act of 12 April 2011, in force 1 January 2012, and the parts stated show no later amendment in the archived text."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-86e7ed96-8772-4be4-99ed-9d2acf2f20a6

- inputSha256: `e0ca4e7fc6bb4bb2351d5e7d12b74d05af5a61aa4aa24f95207052e3daca86a9`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-33761c146c9f54f6f45484a7 (context), employment-contracts-act-1978-recopy-2026-12/p-92278fa94c3197b996434662 (cited), employment-contracts-act-1978-recopy-2026-12/p-7b656d153812999af27e693d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-86e7ed96-8772-4be4-99ed-9d2acf2f20a6","kind":"definition","title":"Profit-sharing distributions under the Act of 22 May 2001 are not wage for this Act","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-92278fa94c3197b996434662","quote":"Voor de toepassing van deze wet, moeten niet als loon worden beschouwd"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-92278fa94c3197b996434662","quote":"de uitkeringen in speciën of in aandelen, of deelbewijzen die aan de werknemers, overeenkomstig de toepassing van de wet van 22 mei 2001","id":"e2"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-92278fa94c3197b996434662","quote":"betreffende de werknemersparticipatie in het kapitaal van de vennootschappen en tot instelling van een winstpremie voor de werknemers","id":"e3"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-92278fa94c3197b996434662","quote":"(1)<W 2018-12-14/02, art. 11, 093; Inwerkingtreding : 01-01-2018>"}],"actor":{"text":"Employers granting employee participation or profit premiums under the Act of 22 May 2001.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Such distributions in cash, shares or participation certificates are not wage for the application of this Act.","evidenceIds":["e1","e2"]},"limitations":["Research package rq-db5a08697a82ca50b51bb98d1b9cf0a0; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted.","Payroll treatment for social security/tax is outside this text.","No executable rule; empty collections do not imply absence.","REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) applies because what counts as wage under the Act is part of the employment and payroll scope of that entry, as for the other propositions on this Act.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-01-01","evidenceIds":["e4"],"note":"Employment Contracts Act, art. 2bis: the present reference to the Act of 22 May 2001 carries marker 1 (Act of 14 December 2018, art. 11), in force 1 January 2018. The article itself was inserted on 29 December 2001 with an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8cfb7b1e-8417-404c-aa66-dfe8ed5ff656

- inputSha256: `c8247aa3b8c4b2514f663ccf9993346905d0dc16c72c13c7153ce0c057ed3203`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-073d930445fa86485088a8b6 (context), employment-contracts-act-1978-recopy-2026-12/p-880d60e6da85666f993b73bc (cited), employment-contracts-act-1978-recopy-2026-12/p-95ac24c23c088a882c0857e6 (context), employment-contracts-act-1978-recopy-2026-12/p-c3e42d134d7449ee95278209 (cited), employment-contracts-act-1978-recopy-2026-12/p-3b2c27f465d45fcbf5607b27 (context), employment-contracts-act-1978-recopy-2026-12/p-afab4b4a0761b5a329647668 (context), employment-contracts-act-1978-recopy-2026-12/p-de9fd65be2fb90befd11ddbb (cited), employment-contracts-act-1978-recopy-2026-12/p-9206c05e2de15eb75ff2a5ee (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8cfb7b1e-8417-404c-aa66-dfe8ed5ff656","kind":"definition","title":"Commercial representative status applies only to permanent representatives; commission due on every accepted order","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-880d60e6da85666f993b73bc","quote":"Op de bepalingen van deze titel kan zich alleen beroepen de handelsvertegenwoordiger die in dienst wordt genomen om op bestendige wijze zijn beroep uit te oefenen"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-880d60e6da85666f993b73bc","quote":"niet verleend aan de bediende die er af en toe mede wordt belast, samen met zijn arbeid binnen de onderneming, stappen te doen bij de cliëntele."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c3e42d134d7449ee95278209","quote":"Het commissieloon is verschuldigd voor iedere order die door de werkgever wordt aanvaard, zelfs indien op die order geen uitvoering volgt, behalve in geval van niet-uitvoering door de schuld van de handelsvertegenwoordiger."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c3e42d134d7449ee95278209","quote":"Is deze termijn niet bepaald, dan bedraagt hij een maand vanaf het doorgeven van de order."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-de9fd65be2fb90befd11ddbb","quote":"Inwerkingtreding : 1 september 1978"}],"actor":{"text":"Employer of a commercial representative (handelsvertegenwoordiger).","evidenceIds":["e1","e3"]},"action":{"text":"Owes commission for every order it accepts, even if not executed, unless non-execution is the representative's fault.","evidenceIds":["e3"]},"conditions":[{"text":"The representative title applies only to a representative hired to exercise that profession permanently; an employee who occasionally visits customers alongside internal work gets only the art. 90 commission right.","evidenceIds":["e1","e2"]},{"text":"An order is presumed accepted unless the employer refuses or reserves it in writing within the contractual term or, if none, one month from transmission.","evidenceIds":["e4"]}],"timing":[{"text":"Default acceptance term: one month from transmission of the order.","evidenceIds":["e4"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Articles 88 and 90. Of limited relevance to construction field service; recorded because assigned.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Register entry, 10 December 2026: REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) was added because it concerns commission owed to employed commercial representatives, part of the employment and payroll scope of that entry, as for the other propositions on this Act. No claim or quote changed.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1978-09-01","evidenceIds":["e5"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 88, Art. 90."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-92c4c905-8d17-4cfe-9291-8d4ade858ed7

- inputSha256: `4f3514dd1df1c46a93ffc8a702a4349d01cba8a9293c30c9c1ecab219fac7abf`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-4d64550fdfb3334a704e9c32 (cited), employment-contracts-act-1978-recopy-2026-12/p-f9e7512ff939c03552af734f (cited), employment-contracts-act-1978-recopy-2026-12/p-cf00da17e5ab15ff1222d893 (context), employment-contracts-act-1978-recopy-2026-12/p-669c2d6be90903fcda456fca (context), employment-contracts-act-1978-recopy-2026-12/p-b64de2e2abb64cbfdcdd3d87 (context), employment-contracts-act-1978-recopy-2026-12/p-4a18524815897c8c2593e09a (cited), employment-contracts-act-1978-recopy-2026-12/p-c9d6654cfd0e261e05ff81ee (context)

```json
{"schemaVersion":"1.2.0","id":"lk-92c4c905-8d17-4cfe-9291-8d4ade858ed7","kind":"financial","title":"Short-contract white-collar employee: seven days' wage after a work accident, commuting accident or occupational disease","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f9e7512ff939c03552af734f","quote":"De bediende als bedoeld in artikel 71 heeft, in geval van arbeidsongeschiktheid wegens beroepsziekte, arbeidsongeval of ongeval op de weg naar of van het werk, recht op zijn (...) loon voor een periode van zeven dagen die aanvangt met de eerste dag van de arbeidsongeschiktheid."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f9e7512ff939c03552af734f","quote":"De bepalingen van artikel 54, § 2, eerste en tweede lid, gelden voor dat loon."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f9e7512ff939c03552af734f","quote":"De arbeidsdag die onderbroken wordt wegens beroepsziekte, arbeidsongeval of ongeval op de weg naar of van het werk en die aan de bediende wordt uitbetaald krachtens de bepalingen van artikel 27, moet worden beschouwd als de eerste dag van die periode."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4d64550fdfb3334a704e9c32","quote":"(1)<W 2013-12-26/08, art. 42, 080; Inwerkingtreding : 01-01-2014>"},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4a18524815897c8c2593e09a","quote":"(1)<KB 2018-09-06/13, art. 13, 090; Inwerkingtreding : 01-01-2017>"}],"actor":{"text":"Employer of a white-collar employee referred to in article 71.","evidenceIds":["e1"]},"action":{"text":"Pays the wage for seven days from the first day of incapacity caused by an occupational disease, work accident or commuting accident; art. 54 § 2 (insurer pays daily allowances to the employer) applies.","evidenceIds":["e1","e2"]},"timing":[{"text":"Seven days from the first day; the interrupted working day paid under art. 27 counts as the first day.","evidenceIds":["e1","e3"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Article 72. Article 71 (which employees it covers) was not read.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Check 2026-12-08: added supporting quote(s) from the cited archived passage for claim details that were stated but not quoted (interrupted working day counts as the first day). No claim text changed. Article 71 is archived in passage p-4d23906ceec946edee0900ec: it covers employees hired for a fixed term or defined job of less than three months.","Register entry, 10 December 2026: REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) was added because it concerns pay kept after a work accident, which is part of the employment and payroll scope of that entry, as for the other propositions on this Act. No claim or quote changed.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-01-01","evidenceIds":["e4","e5"],"note":"Safe date for art. 72 of the Employment Contracts Act read with the articles it refers to: the latest marker on art. 54, § 2, which art. 72 applies, is 1 January 2017 (the name Fedris). The rule itself is older: Justel shows only the Act of 17 July 1985, without a start date, on art. 72, and 1 January 2014 for the words on who falls under art. 71. The 2021 and 2022 changes of art. 71 do not touch that group. An earlier wording applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-970173de-ea33-4718-b95c-5d23cc163107

- inputSha256: `0d0dbdebacb843830390221233278ceec1b2806f9d3dc9711eac7f00165ac321`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-d80dfe80fcd4478804fdb328 (context), employment-contracts-act-1978-recopy-2026-12/p-5d9189e36ab1e0c2dca53f61 (cited), employment-contracts-act-1978-recopy-2026-12/p-f10374f34bbefefe08db081d (cited), employment-contracts-act-1978-recopy-2026-12/p-f15a9a60a7cea4e37ef7aab0 (context), employment-rate-outplacement-act-2001-09-05/p-03e067aba38e9b3847fa601a (context), employment-rate-outplacement-act-2001-09-05/p-26d8645c61a151589361c500 (cited), employment-rate-outplacement-act-2001-09-05/p-fe8540e0ece8047cbe237769 (context), employment-rate-outplacement-act-2001-09-05/p-b08c3b1dcc0fffa547e2832e (context), employment-rate-outplacement-act-2001-09-05/p-aaef2275c60296e22f49ac95 (cited), employment-rate-outplacement-act-2001-09-05/p-65a429e50035bee20b69e3bb (context), employment-rate-outplacement-act-2001-09-05/p-bcd2d6fe8347000098f5db8b (context), employment-rate-outplacement-act-2001-09-05/p-49c0fc2ba7aa4c3e9d107e20 (cited), employment-rate-outplacement-act-2001-09-05/p-4635cb65472e233388b7025b (context), employment-rate-outplacement-act-2001-09-05/p-ea64daa6cc8e1070b359d99f (cited), employment-rate-outplacement-act-2001-09-05/p-aa4475c9832f0fbd3fce6841 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-970173de-ea33-4718-b95c-5d23cc163107","kind":"financial","title":"Indemnity in lieu of notice equals current pay and benefits for the notice period, with variable pay averaged over the last twelve months or, if shorter, the part of them in service","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5d9189e36ab1e0c2dca53f61","quote":"gehouden de andere partij een vergoeding te betalen die gelijk is aan het lopend loon dat overeenstemt hetzij met de duur van de opzeggingstermijn, hetzij met het resterende gedeelte van die termijn."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5d9189e36ab1e0c2dca53f61","quote":"De opzeggingsvergoeding behelst niet alleen het lopende loon, maar ook de voordelen verworven krachtens de overeenkomst."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5d9189e36ab1e0c2dca53f61","quote":"wordt voor het veranderlijke gedeelte het gemiddelde genomen van de twaalf voorafgaande maanden"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5d9189e36ab1e0c2dca53f61","quote":"het loon waarop de werknemer recht zou hebben gehad op basis van zijn arbeidsovereenkomst indien hij zijn arbeidsprestaties, met akkoord van de werkgever, niet had aangepast."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f10374f34bbefefe08db081d","quote":"De werkgever kan de bij artikel 39, § 1, bedoelde opzeggingsvergoeding in maandtermijnen betalen, wanneer het ontslag wordt gegeven door een onderneming in moeilijkheden"},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f10374f34bbefefe08db081d","quote":"is gebonden aan de evolutie van het indexcijfer van de consumptieprijzen"},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5d9189e36ab1e0c2dca53f61","quote":"het loon waarop de werknemer op basis van zijn arbeidsovereenkomst recht zou hebben gehad indien hij zijn arbeidsprestaties niet had verminderd."},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5d9189e36ab1e0c2dca53f61","quote":"zonder dringende reden of zonder inachtneming van de opzeggingstermijn vastgesteld in de artikelen"},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5d9189e36ab1e0c2dca53f61","quote":"De vergoeding is nochtans steeds gelijk aan het lopend loon dat overeenstemt met de duur van de opzeggingstermijn, wanneer de opzegging uitgaat van de werkgever en met miskenning van het bepaalde"},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5d9189e36ab1e0c2dca53f61","quote":"in artikel 40 van de arbeidswet van 16 maart 1971"},{"id":"e11","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5d9189e36ab1e0c2dca53f61","quote":"wordt het weekloon dat nodig is om de opzeggingsvergoeding te berekenen, verkregen door het maandloon te vermenigvuldigen met drie en te delen door dertien."},{"id":"e12","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-26d8645c61a151589361c500","quote":"met een vergoeding die berekend wordt op het lopend loon dat overeenstemt hetzij met de duur van een opzeggingstermijn van minstens 30 weken, hetzij met het resterende gedeelte van die termijn, heeft de werknemer recht op een ontslagpakket bestaande uit"},{"id":"e13","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-26d8645c61a151589361c500","quote":"De outplacementbegeleiding wordt gewaardeerd op 4 weken loon"},{"id":"e14","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-26d8645c61a151589361c500","quote":"waarop vier weken worden aangerekend voor de waarde van de outplacementbegeleiding"},{"id":"e15","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-26d8645c61a151589361c500","quote":"In dat geval mag de werkgever geen vier weken aanrekenen op de in"},{"id":"e16","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-26d8645c61a151589361c500","quote":"(1)<Ingevoegd bij W 2013-12-26/08, art. 81, 011; Inwerkingtreding : 01-01-2014>"},{"id":"e17","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-aaef2275c60296e22f49ac95","quote":"Deze afdeling is evenwel niet van toepassing op werknemers die vallen onder het toepassingsgebied van hoofdstuk V van titel IV van de wet van 23 december 2005 betreffende het generatiepact."},{"id":"e18","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-49c0fc2ba7aa4c3e9d107e20","quote":"herwint het recht op een opzeggingsvergoeding die gelijk is aan het lopend loon dat overeenstemt hetzij met de duur van een opzeggingstermijn, hetzij met het resterende gedeelte van die termijn"},{"id":"e19","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-ea64daa6cc8e1070b359d99f","quote":"schriftelijk een geldig outplacementaanbod aan de werknemer"},{"id":"e20","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f10374f34bbefefe08db081d","quote":"of die uitzonderlijk ongunstige economische omstandigheden kent."},{"id":"e21","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f10374f34bbefefe08db081d","quote":"De Koning bepaalt bij in Ministerraad overlegd besluit, na advies van de Nationale Arbeidsraad, wat moet worden verstaan onder onderneming in moeilijkheden of die uitzonderlijk ongunstige economische omstandigheden kent."},{"id":"e22","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-26d8645c61a151589361c500","quote":"(2)<W 2018-01-15/02, art. 52, 020; Inwerkingtreding : 15-02-2018>"},{"id":"e23","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5d9189e36ab1e0c2dca53f61","quote":"het gemiddelde genomen van de twaalf voorafgaande maanden of, in voorkomend, geval het gedeelte van die twaalf maanden tijdens hetwelk de werknemer in dienst was."},{"id":"e24","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5d9189e36ab1e0c2dca53f61","quote":"in het kader van hoofdstuk IV, afdeling 5, van de herstelwet van 22 januari 1985 houdende sociale bepalingen en voor zover deze wijziging van de arbeidsvoorwaarden niet voor onbepaalde tijd werd gesloten"},{"id":"e25","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5d9189e36ab1e0c2dca53f61","quote":"(4)<W 2022-10-07/08, art. 10, 104; Inwerkingtreding : 10-11-2022>"}],"actor":{"text":"Party ending an open-ended contract without urgent reason or without observing the notice period set in arts. 37/2, 37/5, 37/6 and 37/11.","evidenceIds":["e1","e8"]},"action":{"text":"Must pay the other party an indemnity equal to current pay for the notice period (or its remainder), including contractual benefits; variable parts averaged over the previous twelve months or, where the worker was not in service for all of them, over the part of those twelve months in which the worker was in service.","evidenceIds":["e1","e2","e3","e23"]},"conditions":[{"text":"During adapted work (art. 31/1), or during a reduction of working time under chapter IV, section 5, of the Recovery Act of 22 January 1985 that was not agreed for an indefinite period, current pay is the pay without the adaptation or reduction (art. 39, §§ 2 and 2/1).","evidenceIds":["e4","e7","e24"]},{"text":"When the employer gives notice in breach of art. 40 of the Labour Act of 16 March 1971 (pregnancy protection), the indemnity always equals current pay for the full notice period, never only the remainder; the art. 40 protection indemnity is due on top (art. 39, § 3).","evidenceIds":["e9","e10"]},{"text":"For flat-rate-paid workers, the weekly pay used to compute the indemnity is the monthly pay multiplied by three and divided by thirteen.","evidenceIds":["e11"]}],"exceptions":[{"text":"When the dismissal is given by an undertaking in difficulty or one facing exceptionally unfavourable economic circumstances (both as defined by royal decree), the employer may pay the indemnity in index-linked monthly instalments (art. 39bis).","evidenceIds":["e5","e6","e20","e21"]},{"text":"Outplacement set-off (Act of 5 September 2001, arts. 11/1, 11/5, 11/7, 11/11; in force 1 January 2014, except art. 11/5, § 4: 15 February 2018): when the employer ends the contract with an indemnity based on a notice period of at least 30 weeks (or its remainder), the worker is entitled to a dismissal package of 60 hours of outplacement valued at 4 weeks' pay plus an indemnity on which four weeks are set off for that value. The employer must make a valid written outplacement offer within fifteen days after the contract ends; if he offers none after the art. 11/7 procedure, offers a non-compliant one or does not actually provide it, the worker regains the full indemnity (art. 11/11). No set-off when the worker proves within seven days, by medical certificates, that he is medically unfit for outplacement (art. 11/5, § 4). The section does not apply to workers under chapter V of title IV of the Generation Pact Act of 23 December 2005.","evidenceIds":["e12","e13","e14","e15","e16","e17","e18","e19","e22"]}],"limitations":["Research package rq-c40633f1c74f5c00fb08d289bf0d25dd; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted.","For Flie: payroll export data (variable pay history) may feed such calculations, but Flie does not compute indemnities.","No executable rule; empty collections do not imply absence.","The archived Dutch text of art. 39 § 1 reads 'zonder dringende reden of zonder inachtneming van de opzeggingstermijn' ('or'); the actor text follows it. The royal decree defining the undertakings of art. 39bis was not read for this record.","LR5 improvement 2026-12-11: added the outplacement set-off of the Act of 5 September 2001 (archived employment-rate-outplacement-act-2001-09-05, arts. 11/1, 11/5, 11/7, 11/11) as an exception, the art. 39, § 1 rules on notice in breach of art. 40 of the Labour Act and on flat-rate weekly pay as conditions. No existing proposition records the art. 11/5 package, so no DEPENDS_ON edge is added; the outplacement rules (60 hours, minimum and maximum value, phases) are summarised only as far as they change the indemnity. Sector agreements (e.g. construction) and the art. 39ter employability budget, financed by contributions on part of the indemnity, are not covered here.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-10","evidenceIds":["e22","e25"],"note":"Latest start among the parts the record uses: the change to art. 39 of the Employment Contracts Act by the Act of 7 October 2022 (art. 10), in force 10 November 2022. The outplacement part is from 15 February 2018. The marker for art. 39bis (Act of 22 January 1985) has no date, but it is older. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-98faea8c-8908-472f-9fd8-abb8d891c3a0

- inputSha256: `bc4ce73dc7de73c3fca9991a83d7ef976276c4cf49644e7c65d2a5fdff0a8989`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-9e7c9e430e17720af7781bea (context), employment-contracts-act-1978-recopy-2026-12/p-f3d72cf7751f3ec3490241cc (cited), employment-contracts-act-1978-recopy-2026-12/p-037c62ae90534de70fcbb520 (cited), employment-contracts-act-1978-recopy-2026-12/p-02ca93620cf2779e2b96af10 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-98faea8c-8908-472f-9fd8-abb8d891c3a0","kind":"definition","title":"Homework contract: wage work at home or a chosen place without the employer's direct supervision; telework workers excluded from arts 119.3-119.12","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f3d72cf7751f3ec3490241cc","quote":"Deze titel regelt de tewerkstelling van huisarbeiders die tegen loon arbeid verrichten onder het gezag van een werkgever, in hun woonplaats of op elke andere door hen gekozen plaats, zonder dat zij onder het toezicht of de rechtstreekse controle van deze werkgever staan."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f3d72cf7751f3ec3490241cc","quote":"De artikelen 119.3 tot 119.12 zijn niet van toepassing op de werknemers op wie de collectieve arbeidsovereenkomst betreffende het telewerk, gesloten in de schoot van de Nationale Arbeidsraad, van toepassing is."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-037c62ae90534de70fcbb520","quote":"de bepalingen betreffende de arbeidsovereenkomst voor werklieden of de arbeidsovereenkomst voor bedienden van toepassing."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-037c62ae90534de70fcbb520","quote":"dan zijn de bepalingen van deze titel of van de collectieve arbeidsovereenkomst bedoeld in artikel 119.1, § 2, eerste lid, of van de reglementaire bepalingen die zijn vastgesteld conform artikel 119.1, § 2, tweede lid, van toepassing op de prestaties die in zijn woonplaats of op de door de werknemer gekozen plaats moeten worden of zouden moeten worden verricht"},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f3d72cf7751f3ec3490241cc","quote":"<W 2006-07-20/39, art. 241, 062; Inwerkingtreding : 28-07-2006>"},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-037c62ae90534de70fcbb520","quote":"<W 2006-07-20/39, art. 243, 062; Inwerkingtreding : 28-07-2006>"}],"actor":{"text":"Employer of a homeworker (huisarbeider).","evidenceIds":["e1"]},"action":{"text":"Title VI applies to work for wages under the employer's authority at the worker's home or chosen place without direct supervision; where Title VI does not derogate, the blue- or white-collar contract rules apply to the homework contract.","evidenceIds":["e1","e3"]},"exceptions":[{"text":"Arts. 119.3 to 119.12 do not apply to workers covered by the National Labour Council telework agreement.","evidenceIds":["e2"]},{"text":"When only part of the work is homework, the title applies only to that part.","evidenceIds":["e4"]}],"limitations":["Research package rq-89fab2f93cdb1efc93503b82af4f507f. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Articles 119.1 and 119.2 (inserted 1996, amended 2006). Office staff of a construction company working from home may fall under the telework agreement (NLC CAO no. 85) or structural telework rules, not read.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Register entry, 10 December 2026: REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) was added because it concerns which workers fall under the homework rules, part of the employment and payroll scope of that entry, as for the other propositions on this Act. The action now says that the blue- or white-collar rules apply where Title VI does not derogate, as art. 119.2, § 1, reads; no quote changed.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-07-28","evidenceIds":["e5","e6"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 119.1, Art. 119.2. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-9a68aefe-e048-42bf-aa5e-fae00d8a2602

- inputSha256: `6caef044b6c25199a7dc9758f1ad370d53aa6a6782cd860fc7b36c4bb32dbea8`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-ccf5cfddd19b0c4de8197017 (context), employment-contracts-act-1978-recopy-2026-12/p-fbc3230f5e196e8404f9a635 (cited), employment-contracts-act-1978-recopy-2026-12/p-98cdd8696a952bdfa0889d58 (context), employment-contracts-act-1978-recopy-2026-12/p-f116633d9108835c77bee687 (context), employment-contracts-act-1978-recopy-2026-12/p-9e7c9e430e17720af7781bea (cited), employment-contracts-act-1978-recopy-2026-12/p-f3d72cf7751f3ec3490241cc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9a68aefe-e048-42bf-aa5e-fae00d8a2602","kind":"obligation","title":"Employer duties towards domestic workers: work clothing, hygiene and comfort, storage, and notifying a minor's guardian at termination","jurisdiction":"BE","evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-fbc3230f5e196e8404f9a635","quote":"- de voor de uitvoering van het werk nodige kleding ter beschikking van de dienstbode te stellen;"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-fbc3230f5e196e8404f9a635","quote":"- te zorgen dat de arbeid wordt verricht in behoorlijke omstandigheden wat betreft de hygiëne en het comfort;"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-fbc3230f5e196e8404f9a635","quote":"- aan de dienstbode de middelen ter beschikking te stellen om zijn persoonlijke voorwerpen te bewaren."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-9e7c9e430e17720af7781bea","quote":"Wanneer de arbeidsovereenkomst van een inwonende niet-ontvoogde minderjarige dienstbode beëindigd wordt, moet de werkgever onmiddellijk de persoon verwittigen onder wiens hoede bedoelde dienstbode gewoonlijk is gesteld."}],"actor":{"text":"Employer of a domestic worker (dienstbode).","evidenceIds":["e1"]},"action":{"text":"Provides the clothing needed for the work, ensures decent hygiene and comfort, and provides means to store personal belongings.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"On termination of a live-in unemancipated minor's contract, immediately informs the person who normally has custody.","evidenceIds":["e4"]}],"limitations":["Research package rq-89fab2f93cdb1efc93503b82af4f507f. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Articles 110 and 118 (title V, domestic workers). Not applicable to construction workers; recorded because assigned.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-9e084cd6-adbe-47bd-971f-faa71e0311ae

- inputSha256: `18e261fcccb91848887efcb004e2b716227b4173cb812e9114cb26c76f73f869`
- dependencyDigests: `{}`
- passages: normal-wage-economic-unemployment-royal-decree-1999-05-03/p-6c6b76ed41ce718d7db95f45 (context), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-72bb3360559ae8b088937b7e (cited), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-1987e33ea5989f40f4481755 (cited), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-ad04da36f1ab1ed76026bcbd (context), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-7efe7040072c97d8690e0a87 (cited), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-3f335ebb50353caef4f52e16 (context), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-efe0fea9da9f85170e17e22f (cited), employment-contracts-act-1978-recopy-2026-12/p-6ec5aac7c38660c45f086607 (cited), employment-contracts-act-1978-recopy-2026-12/p-12f1f784d99167a8ef655d55 (cited), employment-contracts-act-1978-recopy-2026-12/p-1c7ab48c45bf2c17af9af3d6 (context), employment-contracts-act-1978-recopy-2026-12/p-98724888ed0aa3d04568cd3d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9e084cd6-adbe-47bd-971f-faa71e0311ae","kind":"financial","title":"Royal decree of 3 May 1999 (economic unemployment): \"normal wage\" under art. 51, § 7, third and fourth paragraphs, Employment Contracts Act — 7 days full, then capped","actor":{"text":"Employer of a manual worker whose contract is suspended for lack of work for economic reasons (art. 51 of the Employment Contracts Act) and that owes the \"normal wage\" as a sanction under art. 51, § 7, third paragraph (it did not make, or made late, the monthly first-day communication to the RVA of § 3quater) or fourth paragraph (it also failed the notice formalities). Not a wage owed on every economic-unemployment day.","evidenceIds":["e1","e4","e9","e10","e12"]},"action":{"text":"For those paragraphs, \"normal wage\" means: for seven days from the first day of actual suspension under art. 51, the art. 56 normal wage; thereafter, for the days of actual suspension, the art. 56 normal wage capped at the unemployment-benefit wage ceiling.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Only for days of actual suspension under art. 51 of the Act of 3 July 1978.","evidenceIds":["e2","e3"]},{"text":"Trigger (art. 51, § 7, third paragraph): the employer did not comply with § 3quater, i.e. did not communicate immediately and electronically to the RVA the first day of actual suspension in each calendar month; the Act then makes the normal wage owed for the days actually suspended, and leaves its definition to the King (this decree, art. 1).","evidenceIds":["e9","e10","e1"]},{"text":"Late compliance: if the employer makes the § 3quater communication late, the obligation to pay the wage covers only the period before the communication (art. 51, § 7, third paragraph; the fourth paragraph has the same limit).","evidenceIds":["e11"]}],"exceptions":[{"text":"No § 3quater communication (and so no sanction for its absence) is required for a worker for whom a communication under art. 49, § 2, first paragraph, or art. 50, third paragraph, was already made in that calendar month.","evidenceIds":["e14"]},{"text":"Combined failure (art. 51, § 7, fourth paragraph): an employer that failed both the notice formalities of §§ 1, 2 and 5 (first paragraph) and § 3quater (third paragraph) owes seven days of normal wage and, afterwards, a normal wage whose amount the King sets. Art. 2 of this decree sets that scale: art. 56 normal wage for seven days, again for the next seven days of actual suspension, and only then capped at the unemployment-benefit wage ceiling. Art. 1 also names the fourth paragraph; reading art. 2 as the specific scale for the combined failure is ours.","evidenceIds":["e12","e13","e7","e8"]}],"timing":[{"text":"In force on 1 October 1999 (art. 3); the preamble cites art. 51, § 7, third and fourth paragraphs, inserted by the Act of 26 March 1999, and the urgency of informing employers and workers. The consolidated Act gives those paragraphs an entry into force of 1 January 1999.","evidenceIds":["e4","e5","e6","e15"]}],"quantities":[{"text":"Seven days at full art. 56 normal wage, then capped at the unemployment-benefit wage ceiling (amount not stated).","evidenceIds":["e2","e3"]}],"limitations":["Research package rq-2fe8b20383e7285dc34b192cae0a27f9; archived Justel text of the royal decree of 3 May 1999 (NUMAC 1999012341, Gazette 23 June 1999), a generally binding royal decree. Arts. 2 and 3 (e6-e8) are context passages outside the package.","Art. 51, § 3quater and § 7 were read in the archived consolidated Act of 3 July 1978 (employment-contracts-act-1978): the sanction paragraphs still carry the 1999 wording and still refer to the King's definition of normal wage. Art. 77/4, § 6, third and fourth paragraphs, applies the normal wage as determined by the King for art. 51, § 7, third paragraph, to white-collar employees (record lk-e723b887). The archived Justel text of this decree lists no amendments. The day and window of the § 3quater communication are set by the royal decree of 14 November 2011, art. 1ter (record lk-3b38bf97).","The PC 124 royal decree of 30 July 2010 (archived as pc124-economic-unemployment-royal-decree-2010) implements art. 51, § 1 (notice, durations, notice contents) and contains no normal-wage rule, so it does not displace art. 51, § 7 or this decree for construction manual workers. The current amount of the unemployment-benefit wage ceiling is not archived (unknown). Flie computes no pay; no executable rule. Empty collections do not imply absence.","LR5 improvement 2026-12-16: The actor now states the art. 51, § 7, third and fourth paragraph triggers, conditions add the § 3quater duty and the late-communication limit, an exception adds the same-month exemption, and art. 2 is placed as the scale for the combined failure (e9 to e15 from the archived Act); the 'not verified' and PC 124 limitations were replaced.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-72bb3360559ae8b088937b7e","quote":"van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, dient onder normaal loon te worden verstaan :"},{"id":"e2","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-72bb3360559ae8b088937b7e","quote":"- tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978, het normaal loon in de zin van artikel 56 van dezelfde wet;"},{"id":"e3","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-72bb3360559ae8b088937b7e","quote":"- in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978 werkelijk geschorst is, het normaal loon in de zin van artikel 56 van dezelfde wet, met een maximum gelijk aan de grens tot beloop waarvan het loon in aanmerking wordt genomen voor de berekening van de werkloosheidsuitkeringen."},{"id":"e4","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-7efe7040072c97d8690e0a87","quote":"derde en vierde lid, ingevoegd door de wet van 26 maart 1999;"},{"id":"e5","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-7efe7040072c97d8690e0a87","quote":"Overwegende dat het noodzakelijk is de werkgevers en de werknemers die zij tewerkstellen onverwijld op de hoogte te brengen van wat"},{"id":"e6","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-efe0fea9da9f85170e17e22f","quote":"Art. 3. Dit besluit treedt in werking op 1 oktober 1999."},{"id":"e7","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-1987e33ea5989f40f4481755","quote":"Art. 2. De werkgever die zich niet gedraagt naar de in artikel 51,"},{"id":"e8","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-1987e33ea5989f40f4481755","quote":"- in de daaropvolgende periode van zeven dagen, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978 werkelijk geschorst is, het normaal loon in de zin van artikel 56 van dezelfde wet te betalen;"},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-12f1f784d99167a8ef655d55","quote":"De werkgever die zich niet gedraagt naar de bepalingen van § 3quater is verplicht aan de werkman zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is."},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6ec5aac7c38660c45f086607","quote":"De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening."},{"id":"e11","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-12f1f784d99167a8ef655d55","quote":"Leeft de werkgever de in § 3quater bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling."},{"id":"e12","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-12f1f784d99167a8ef655d55","quote":"De werkgever die zich niet gedraagt naar de in het eerste en het derde lid bedoelde bepalingen, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst; hij is tevens gehouden aan de werkman, in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is, een normaal loon te betalen waarvan de Koning het bedrag bepaalt."},{"id":"e13","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6ec5aac7c38660c45f086607","quote":"De werkgever die zich niet gedraagt naar de bepalingen van §§ 1, 2 en 5 betreffende de formaliteiten van kennisgeving, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst."},{"id":"e14","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6ec5aac7c38660c45f086607","quote":"De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing [3 van artikel 49, § 2, eerste lid, of]3 van artikel 50, derde lid."},{"id":"e15","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-12f1f784d99167a8ef655d55","quote":"<W 1999-03-26/30, art. 125, 042; Inwerkingtreding : 01-01-1999>"},{"id":"e16","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-12f1f784d99167a8ef655d55","quote":"(3)<W 2012-06-22/02, art. 12, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-10-01","evidenceIds":["e16","e6"],"note":"Latest start of the parts: art. 51 of the Act of 3 July 1978 has the wording used here from 1 October 2012 (Act of 22 June 2012, art. 12). The definition of normal wage in the royal decree of 3 May 1999 applies from 1 October 1999."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### employment-contracts-act-1978-recopy-2026-12 p-4268776a0b7d2cda02d18ffb (context by lk-76b74dc0-e13d-41f8-ac3a-e33b464706d6)

```text
Art. 92. Onverminderd de bepalingen van artikel 91, heeft de handelsvertegenwoordiger recht op commissieloon voor de orders door de cliënteel gegeven tijdens de gehele duur van de schorsing of tijdens een periode van drie maanden volgend op het einde van de overeenkomst, wanneer hij bewijst dat hij gedurende de uitvoering van zijn overeenkomst met de klant rechtstreeks contact heeft tot stand gebracht dat gevolgd werd door feiten die tot de aanvaarding van bedoelde orders hebben geleid.
```

### employment-contracts-act-1978-recopy-2026-12 p-f6255ff970977f66c0035665 (cited by lk-76b74dc0-e13d-41f8-ac3a-e33b464706d6)

```text
Art. 93. De handelsvertegenwoordiger die een bij overeenkomst bepaalde cliënteel of sector alleen moet bezoeken, heeft tijdens de uitvoering van zijn overeenkomst recht op commissieloon voor de zaken die de werkgever zonder de tussenkomst van de handelsvertegenwoordiger met die cliënteel of in die sector sluit.
Hij heeft insgelijks recht op dat commissieloon voor de zaken die afgesloten worden tijdens de schorsing of na het einde van de overeenkomst, voor zover de order tijdens de uitvoering van de overeenkomst is doorgegeven.
```

### employment-contracts-act-1978-recopy-2026-12 p-805e876fec3f6e43a7831abc (context by lk-76b74dc0-e13d-41f8-ac3a-e33b464706d6)

```text
Art. 94. Hebben de aanvaarde orders betrekking op gespreide leveringen, dan heeft de handelsvertegenwoordiger, ingeval zijn overeenkomst een einde neemt, recht op commissieloon voor de leveringen die gedurende zes maanden na het einde van de overeenkomst worden gedaan.
```

### employment-contracts-act-1978-recopy-2026-12 p-9556bb223f2439fb11eb6809 (context by lk-76b74dc0-e13d-41f8-ac3a-e33b464706d6)

```text
Art. 98. Bij ontstentenis van contractuele bepalingen, is het commissieloon eisbaar vijftien dagen na de afgifte van de staat en eventueel van de in artikel 97 bedoelde documenten.
Wanneer het loon geheel of gedeeltelijk uit een vaste wedde bestaat, wordt deze maandelijks uitbetaald.
```

### employment-contracts-act-1978-recopy-2026-12 p-b091b82d3c22b405e2ab8986 (cited by lk-76b74dc0-e13d-41f8-ac3a-e33b464706d6)

```text
Art. 99. Ingeval de overeenkomst een einde neemt, (...), is de werkgever gehouden, binnen de termijn van dertig dagen volgend op het einde van de overeenkomst, aan de handelsvertegenwoordiger het volledige bedrag van het commissieloon op alle aanvaarde orders uit te betalen. <W 1985-07-17/41, art. 14, 010>
Het in de artikelen 91 en 93, tweede lid, bedoelde commissieloon moet worden uitbetaald binnen dertig dagen volgende op de aanvaarding van de order.
Het in de artikelen 92 en 94 bedoelde commissieloon moet uiterlijk worden uitbetaald voor het einde, respectievelijk van de vierde en van de zevende maand volgende op het einde van de overeenkomst.
```

### employment-contracts-act-1978-recopy-2026-12 p-05ceb0ba7b268d0658a7f157 (context by lk-76b74dc0-e13d-41f8-ac3a-e33b464706d6)

```text
Art. 100. Het commissieloon verschuldigd tijdens de uitvoering, gedurende de schorsing of na het einde van de overeenkomst, brengt rechtens intrest op vanaf de datum van de eisbaarheid ervan.
Wanneer het loon geheel of gedeeltelijk uit een vaste wedde bestaat, brengt het rechtens intrest op vanaf de normale betaaldag.
```

### employment-contracts-act-1978-recopy-2026-12 p-971537648acec870271398cf (context by lk-82ec12e6-02c4-4fa3-9109-c4fef915a7e7)

```text
De werkgever die zich niet gedraagt naar de in het eerste en het derde lid bedoelde bepalingen, is gehouden aan de bediende zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst; hij is tevens gehouden aan de bediende, in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is, een normaal loon, waarvan het bedrag bepaald is door de Koning voor de toepassing van artikel 51, § 7, derde lid, te betalen. Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling.]2
§ 7. De werkgever is ertoe gehouden om voor elke dag waarop niet wordt gewerkt in toepassing van dit artikel een supplement te betalen bovenop de werkloosheidsuitkeringen verschuldigd aan de bediende wegens schorsing van de uitvoering van de overeenkomst.
In afwijking van het eerste lid kan de betaling van dit supplement ten laste worden gelegd van het Fonds voor Bestaanszekerheid door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
Het bedrag van dit supplement wordt vastgesteld door de collectieve arbeidsovereenkomst overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités of door het ondernemingsplan zoals voorzien in afdeling 1 van dit hoofdstuk.
Dit supplement is minstens gelijkwaardig aan het supplement toegekend aan de werklieden van dezelfde werkgever die genieten van werkloosheidsuitkeringen in geval van schorsing van de uitvoering van de overeenkomst in toepassing van artikel 51 of, bij ontstentenis van dergelijke werklieden, aan het supplement voorzien door de collectieve arbeidsovereenkomst gesloten in het paritair orgaan waaronder de werkgever zou ressorteren indien hij werklieden zou tewerkstellen of, bij ontstentenis van dergelijke collectieve overeenkomst, aan het minimumbedrag voorzien door of krachtens dit artikel 51.
Bij ontstentenis van een collectieve arbeidsovereenkomst zoals bedoeld in het derde lid, wordt het minimumbedrag van het supplement vastgelegd op 5 euro per dag waarop niet wordt gewerkt in toepassing van dit hoofdstuk, behalve in geval van afwijking toegestaan overeenkomstig artikel 77/1, § 6, door de Commissie bedoeld in artikel 77/1, § 3.]1
[3 De werkgever moet aan de bediende minstens het dubbele betalen van het minimumbedrag van het supplement bedoeld in het vijfde lid voor elke werkloosheidsdag in toepassing van artikel 77/4 tijdens de welke de bediende geen recht heeft gehad uit hoofde van de werkgever op de in artikel 77/8, tweede lid, bedoelde opleiding.]3
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 21, 071; Inwerkingtreding : 01-01-2012>
(2)<W 2012-06-22/02, art. 13, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1°)>
(3)<W 2012-12-27/06, art. 49, 077; Inwerkingtreding : onbepaald >
(4)<W 2013-12-26/08, art. 43, 080; Inwerkingtreding : 01-01-2014>
(5)<W 2018-01-15/02, art. 10, 086; Inwerkingtreding : 15-02-2018>
```

### employment-contracts-act-1978-recopy-2026-12 p-5dc92cbe5924a21c544a3228 (cited by lk-82ec12e6-02c4-4fa3-9109-c4fef915a7e7)

```text
Art. 77/5. [1 § 1. De uitvoering van de overeenkomst kan bij toepassing van artikel 77/4 maar worden geschorst, wanneer de bediende al zijn volledige dagen inhaalrust waarop hij recht heeft ingevolge de artikelen 16 en 26bis van de arbeidswet van 16 maart 1971, de artikelen 7, § 3, en 8, § 3, van de wet van 14 december 2000 tot vaststelling van sommige aspecten van de organisatie van de arbeidstijd in de openbare sector en de artikelen 11 en 12 van de wet van 4 januari 1974 betreffende de feestdagen, reeds heeft toegekend gekregen.
§ 2. De in § 1 bedoelde schorsing moet eveneens worden verdaagd zolang, bij toepassing van artikel 20bis van de arbeidswet van 16 maart 1971, de prestaties van de werknemer de gemiddelde wekelijkse arbeidsduur over de periode die de schorsing van de uitvoering van de overeenkomst voorafgaat, overschrijden.
De werkgever mag volledige rustdagen toekennen om deze gemiddelde wekelijkse arbeidsduur na te leven.]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 22, 071; Inwerkingtreding : 01-01-2012>
```

### employment-contracts-act-1978-recopy-2026-12 p-796512384cb6d4613548a38e (context by lk-82ec12e6-02c4-4fa3-9109-c4fef915a7e7)

```text
Art. 77/6.
<Opgeheven bij W 2013-12-26/08, art. 44, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-33761c146c9f54f6f45484a7 (context by lk-86e7ed96-8772-4be4-99ed-9d2acf2f20a6)

```text
Art. 2. De arbeidsovereenkomst voor werklieden is de overeenkomst waarbij een werknemer, de werkman, zich verbindt, tegen loon, onder gezag (...) van een werkgever in hoofdzaak handarbeid te verrichten. <W 1985-07-17/41, art. 1, 010>
```

### employment-contracts-act-1978-recopy-2026-12 p-92278fa94c3197b996434662 (cited by lk-86e7ed96-8772-4be4-99ed-9d2acf2f20a6)

```text
Art. 2bis.<Ingevoegd bij W 2001-05-22/33, art. 34; Inwerkingtreding : 29-12-2001, met dien verstande dat de eerste verdeelbare winst deze is van het boekjaar met afsluitdatum ten vroegste op 31 december 2001> Voor de toepassing van deze wet, moeten niet als loon worden beschouwd : de uitkeringen in speciën of in aandelen, of deelbewijzen die aan de werknemers, overeenkomstig de toepassing van de wet van 22 mei 2001 [1 betreffende de werknemersparticipatie in het kapitaal van de vennootschappen en tot instelling van een winstpremie voor de werknemers]1, worden toegekend.
----------
(1)<W 2018-12-14/02, art. 11, 093; Inwerkingtreding : 01-01-2018>
```

### employment-contracts-act-1978-recopy-2026-12 p-7b656d153812999af27e693d (context by lk-86e7ed96-8772-4be4-99ed-9d2acf2f20a6)

```text
Art. 3. De arbeidsovereenkomst voor bedienden is de overeenkomst waarbij een werknemer, de bediende, zich verbindt, tegen loon, onder gezag, (...) van een werkgever in hoofdzaak hoofdarbeid te verrichten. <W 1985-07-17/41, art. 1, 010>
```

### employment-contracts-act-1978-recopy-2026-12 p-073d930445fa86485088a8b6 (context by lk-8cfb7b1e-8417-404c-aa66-dfe8ed5ff656)

```text
Art. 87. De bepalingen van titel III, artikel 86 uitgezonderd, en van deze titel zijn toepasselijk op de arbeidsovereenkomst voor handelsvertegenwoordigers.
```

### employment-contracts-act-1978-recopy-2026-12 p-880d60e6da85666f993b73bc (cited by lk-8cfb7b1e-8417-404c-aa66-dfe8ed5ff656)

```text
Art. 88. Op de bepalingen van deze titel kan zich alleen beroepen de handelsvertegenwoordiger die in dienst wordt genomen om op bestendige wijze zijn beroep uit te oefenen, zelfs indien hij door zijn werkgever wordt belast met bijkomstig werk dat van andere aard is dan de handelsvertegenwoordiging. Dat voordeel wordt, met uitzondering van het bij artikel 90 toegekende recht, niet verleend aan de bediende die er af en toe mede wordt belast, samen met zijn arbeid binnen de onderneming, stappen te doen bij de cliëntele.
```

### employment-contracts-act-1978-recopy-2026-12 p-95ac24c23c088a882c0857e6 (context by lk-8cfb7b1e-8417-404c-aa66-dfe8ed5ff656)

```text
Art. 89. Het loon van de handelsvertegenwoordiger bestaat hetzij uit een vaste wedde, hetzij uit commissieloon, hetzij gedeeltelijk uit een vaste wedde en gedeeltelijk uit commissieloon.
```

### employment-contracts-act-1978-recopy-2026-12 p-c3e42d134d7449ee95278209 (cited by lk-8cfb7b1e-8417-404c-aa66-dfe8ed5ff656)

```text
Art. 90. Het commissieloon is verschuldigd voor iedere order die door de werkgever wordt aanvaard, zelfs indien op die order geen uitvoering volgt, behalve in geval van niet-uitvoering door de schuld van de handelsvertegenwoordiger.
Iedere order wordt vermoed aanvaard te zijn behoudens weigering of voorbehoud door de werkgever aan zijn handelsvertegenwoordiger schriftelijk medegedeeld binnen een in de overeenkomst bepaalde termijn. Is deze termijn niet bepaald, dan bedraagt hij een maand vanaf het doorgeven van de order.
```

### employment-contracts-act-1978-recopy-2026-12 p-3b2c27f465d45fcbf5607b27 (context by lk-8cfb7b1e-8417-404c-aa66-dfe8ed5ff656)

```text
Art. 91. Onverminderd de bepalingen van de artikelen 70 tot 73 en 76, heeft de handelsvertegenwoordiger recht op commissieloon voor de orders die hij heeft aangebracht, zelfs als zij worden aanvaard tijdens de schorsing of na het einde van de overeenkomst.
```

### employment-contracts-act-1978-recopy-2026-12 p-afab4b4a0761b5a329647668 (context by lk-8cfb7b1e-8417-404c-aa66-dfe8ed5ff656)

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

### employment-contracts-act-1978-recopy-2026-12 p-de9fd65be2fb90befd11ddbb (cited by lk-8cfb7b1e-8417-404c-aa66-dfe8ed5ff656)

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

### employment-contracts-act-1978-recopy-2026-12 p-9206c05e2de15eb75ff2a5ee (context by lk-8cfb7b1e-8417-404c-aa66-dfe8ed5ff656)

```text
Inhoudstafel
TITEL I. _ DE ARBEIDSOVEREENKOMST IN HET ALGEMEEN.
HOOFDSTUK I. _ Algemene bepalingen.
```

### employment-contracts-act-1978-recopy-2026-12 p-4d64550fdfb3334a704e9c32 (cited by lk-92c4c905-8d17-4cfe-9291-8d4ade858ed7)

```text
Art. 71.De bediende die is aangeworven [1 ...]1 voor een bepaalde tijd van minder dan drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van minder dan drie maanden vergt, heeft recht, in geval van arbeidsongeschiktheid wegens ziekte ander dan een beroepsziekte of wegens ongeval ander dan een arbeidsongeval of een ongeval op de weg naar of van het werk, op (...) zijn loon voor een periode van zeven dagen (en op 60 pct. van het gedeelte van dat loon dat de loongrens die in aanmerking komt voor de berekening van de uitkeringen van de ziekte- en invaliditeitsverzekering niet overschrijdt, gedurende de zeven daaropvolgende dagen). <KB465 1986-10-01/30, art. 3, 013> <nota : de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
De bepalingen van de [3 artikelen 52, § § 1, 6, en 7,]3 en 53 gelden voor dat loon.
----------
(1)<W 2013-12-26/08, art. 42, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2021-06-27/18, art. 8, 100; Inwerkingtreding : 25-07-2021>
(3)<W 2022-03-17/11, art. 7, 102; Inwerkingtreding : 01-01-2022>
```

### employment-contracts-act-1978-recopy-2026-12 p-f9e7512ff939c03552af734f (cited by lk-92c4c905-8d17-4cfe-9291-8d4ade858ed7)

```text
Art. 72. De bediende als bedoeld in artikel 71 heeft, in geval van arbeidsongeschiktheid wegens beroepsziekte, arbeidsongeval of ongeval op de weg naar of van het werk, recht op zijn (...) loon voor een periode van zeven dagen die aanvangt met de eerste dag van de arbeidsongeschiktheid. <W 1985-07-17/41, art. 12, 010>
De arbeidsdag die onderbroken wordt wegens beroepsziekte, arbeidsongeval of ongeval op de weg naar of van het werk en die aan de bediende wordt uitbetaald krachtens de bepalingen van artikel 27, moet worden beschouwd als de eerste dag van die periode.
De bepalingen van artikel 54, § 2, eerste en tweede lid, gelden voor dat loon.
```

### employment-contracts-act-1978-recopy-2026-12 p-cf00da17e5ab15ff1222d893 (context by lk-92c4c905-8d17-4cfe-9291-8d4ade858ed7)

```text
Art. 73.§ 1. In geval van arbeidsongeschiktheid wegens ziekte, ander dan een beroepsziekte, of wegens ongeval, ander dan arbeidsongeval of een ongeval op de weg naar of van het werk, is het in de artikelen 70 en 71 bedoelde loon niet opnieuw verschuldigd als een nieuwe arbeidsongeschiktheid zich voordoet in de eerste [1 acht weken]1 na het einde van een periode van arbeidsongeschiktheid waarvoor het in de artikelen 70 en 71 bedoelde loon wordt betaald.
Het in de artikelen 70 en 71 bedoelde loon is echter verschuldigd :
1° voor het nog te lopen gedeelte van de periode van dertig of (veertien) dagen, als de eerste periode van arbeidsongeschiktheid geen aanleiding gaf tot betaling van het in de artikelen 70 en 71 bedoelde loon tijdens de periode van dertig of (veertien) dagen; <KB465 1986-10-01/30, art. 4, 013> <nota : de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
2° als de bediende een geneeskundig getuigschrift overlegt waaruit blijkt dat de nieuwe arbeidsongeschiktheid aan een andere ziekte of een ander ongeval is te wijten.
§ 2. In geval van arbeidsongeschiktheid wegens ziekte ander dan een beroepsziekte, of wegens ongeval, ander dan een arbeidsongeval of een ongeval op de weg naar of van het werk, is het in de artikelen 70 en 71 bedoelde loon niet verschuldigd aan de bediende :
a) die een ongeval heeft opgelopen naar aanleiding van een lichaamsoefening uitgevoerd tijdens een sportcompetitie of -exhibitie waarvoor de inrichter toegangsgeld ontvangt en waarvoor de deelnemers in om het even welke vorm een loon ontvangen;
b) wiens arbeidsongeschiktheid voortspruit uit een door hem gepleegde zware fout.
----------
(1)<W 2025-12-19/20, art. 38, 118; Inwerkingtreding : 01-01-2026>
```

### employment-contracts-act-1978-recopy-2026-12 p-669c2d6be90903fcda456fca (context by lk-92c4c905-8d17-4cfe-9291-8d4ade858ed7)

```text
Art. 70.De bediende die is aangeworven voor onbepaalde tijd, voor een bepaalde tijd van ten minste drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van ten minste drie maanden vergt, behoudt het recht op zijn loon gedurende de eerste dertig dagen van arbeidsongeschiktheid wegens ziekte of ongeval.
[1 In geval de arbeidsongeschiktheid ten gevolge van ziekte andere dan een beroepsziekte, of ten gevolge van een ongeval, ander dan een arbeidsongeval of een ongeval van of naar het werk aansluit op de afwezigheid wegens het overlijden van de echtgenoot of echtgenote of samenwonende partner, van een kind van de werknemer of van zijn echtgeno(o)t(e) of samenwonende partner, worden deze dagen van afwezigheid die op grond van artikel 2, 5°, van het koninklijk besluit van 28 augustus 1963 betreffende het behoud van het normaal loon van werknemers voor afwezigheidsdagen ter gelegenheid van familiegebeurtenissen of voor de vervulling van staatsburgerlijke verplichtingen of van burgerlijke opdrachtenartikel worden toegekend, vanaf de vierde dag aangerekend op de periode van dertig dagen bedoeld in het eerste lid, op voorwaarde dat deze vierde dag aansluit op een derde dag afwezigheid toegestaan op grond van artikel 2, 5°, van het voormelde koninklijk besluit.]1 [3 Met betrekking tot de werknemers die niet onder het toepassingsgebied vallen van het voormelde koninklijk besluit, bepaalt de Koning de aanrekening op de periode van het gewaarborgd loon, alsook de nadere regelen van de betrokken aanrekening. De aanrekening mag niet minder voordelig zijn dan deze bedoeld in de eerste zin.]3
[2 In afwijking van de voorgaande leden heeft de bediende die wordt tewerkgesteld in toepassing van artikel 17, § 1, eerste lid, 1° en 3° tot 7°, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en met naleving van alle voorwaarden bepaald in artikel 17 van voormeld koninklijk besluit van 28 november 1969, geen recht op loon verschuldigd in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, of wegens een ongeval dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, tenzij dit loon wordt voorzien door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.]2
----------
(1)<W 2021-06-27/18, art. 7, 100; Inwerkingtreding : 25-07-2021>
(2)<W 2022-03-17/11, art. 6, 102; Inwerkingtreding : 01-01-2022>
(3)<W 2022-11-28/01, art. 2, 109; Inwerkingtreding : 01-03-2023>
```

### employment-contracts-act-1978-recopy-2026-12 p-b64de2e2abb64cbfdcdd3d87 (context by lk-92c4c905-8d17-4cfe-9291-8d4ade858ed7)

```text
Art. 53. De Koning kan, na advies van het bevoegde paritair comité en bij een in Ministerraad overlegd besluit :
1° de anciënniteit, bepaald bij artikel 52, § 1, laatste lid, wijzigen;
2° de voorwaarde van anciënniteit in de onderneming door andere voorwaarden vervangen;
3° bijkomende voorwaarden buiten die gesteld in de artikelen 31 en 52 opleggen.
Het paritair comité deelt zijn advies mede binnen twee maanden na verzoek daartoe; na het verstrijken van deze termijn mag een beslissing worden genomen.
```

### employment-contracts-act-1978-recopy-2026-12 p-4a18524815897c8c2593e09a (cited by lk-92c4c905-8d17-4cfe-9291-8d4ade858ed7)

```text
Art. 54.§ 1. In geval van arbeidsongeschiktheid wegens een arbeidsongeval, een ongeval op de weg naar of van het werk, of een beroepsziekte, heeft de werkman recht op het normaal loon gedurende een periode van zeven dagen vanaf de eerste dag van de arbeidsongeschiktheid.
De arbeidsdag die onderbroken wordt wegens een arbeidsongeval, een ongeval op de weg naar of van het werk, of een beroepsziekte en die aan de door het ongeval getroffen of zieke werkman uitbetaald wordt krachtens de bepalingen van artikel 27, moet worden beschouwd als de eerste dag van deze periode.
§ 2. In afwijking van de artikelen 22 en 25 van de arbeidsongevallenwet van 10 april 1971 en van de artikelen 34 en 35 van de gecoördineerde wetten van 3 juni 1970 betreffende de schadeloosstelling voor beroepsziekten, zijn de in de artikelen 49 en 58 van de arbeidsongevallenwet bedoelde maatschappij, verzekeringskas of [1 Fedris]1, alsmede het in artikel 4 van genoemde gecoördineerde wetten van 3 juni 1970 bedoelde [1 Fedris]1 ertoe gehouden de dagelijkse vergoedingen, die aan de werkman verschuldigd zijn, voor dezelfde periode aan de werkgever te storten.
In dat geval zijn de in artikel 43 van de voormelde wet van 10 april 1971 en in artikel 42 van de voormelde gecoördineerde wetten van 3 juni 1970 bedoelde bijdragen, niet verschuldigd.
De werkgever is verplicht aan de werkman de dagelijkse vergoedingen te storten die betrekking hebben hetzij op de dagen van gewone inactiviteit van de onderneming, hetzij op de dagen waarop de uitvoering van de overeenkomst bij toepassing van artikel 50 of 51 wordt geschorst.
De in het vorige lid bedoelde vergoedingen worden, voor de toepassing van de bepalingen betreffende de sociale zekerheid, met loon gelijkgesteld.
§ 3. Het totaal bedrag van het loon en van de dagelijkse vergoedingen, dat aan de door ongeval of ziekte getroffen werkman door de werkgever is verschuldigd bij toepassing van dit artikel, mag het bedrag van het loon niet overschrijden waarop deze werkman normaal aanspraak kan maken voor arbeidsprestaties met betrekking tot een periode van zeven dagen.
§ 4. De werkgever kan tegen derden die aansprakelijk zijn voor de in § 1 bedoelde ongeval of ziekte een rechtsvordering instellen tot terugbetaling van het loon dat aan het slachtoffer werd betaald en van de sociale bijdragen waartoe de werkgever door de wet of door een individuele of collectieve arbeidsovereenkomst is gehouden.
----------
(1)<KB 2018-09-06/13, art. 13, 090; Inwerkingtreding : 01-01-2017>
```

### employment-contracts-act-1978-recopy-2026-12 p-c9d6654cfd0e261e05ff81ee (context by lk-92c4c905-8d17-4cfe-9291-8d4ade858ed7)

```text
Art. 55. <W 1989-12-22/31, art. 241, 019; Inwerkingtreding : 09-01-1990> Zo de werkster buiten de periodes van verlof of van arbeidsonderbreking vastgesteld bij artikel 39 van de arbeidswet van 16 maart 1971 arbeidsongeschikt is ten gevolge van zwangerschap of bevalling, zijn de bepalingen van artikel 52 van toepassing.
```

### employment-contracts-act-1978-recopy-2026-12 p-d80dfe80fcd4478804fdb328 (context by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 38bis. <KB225 1983-12-07/32, art. 15, 005> Bij opzegging door de werkgever, loopt de opzeggingstermijn niet gedurende de dagen inhaalrust die bij toepassing van artikel 26bis van de Arbeidswet van 16 maart 1971 (en van artikel 8, § 3, van de wet van 14 december 2000 tot vaststelling van sommige aspecten van de organisatie van de arbeidstijd in de openbare sector) worden toegekend. <W 2003-04-22/40, art. 2, 056; Inwerkingtreding : 13-05-2003>
```

### employment-contracts-act-1978-recopy-2026-12 p-5d9189e36ab1e0c2dca53f61 (cited by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 39.§ 1. Is de overeenkomst voor onbepaalde tijd gesloten, dan is de partij die de overeenkomst beëindigt zonder dringende reden of zonder inachtneming van de opzeggingstermijn vastgesteld in de artikelen [1 37/2, 37/5, 37/6 en 37/11]1, gehouden de andere partij een vergoeding te betalen die gelijk is aan het lopend loon dat overeenstemt hetzij met de duur van de opzeggingstermijn, hetzij met het resterende gedeelte van die termijn. De vergoeding is nochtans steeds gelijk aan het lopend loon dat overeenstemt met de duur van de opzeggingstermijn, wanneer de opzegging uitgaat van de werkgever en met miskenning van het bepaalde [2 ...]2 in artikel 40 van de arbeidswet van 16 maart 1971.
De opzeggingsvergoeding behelst niet alleen het lopende loon, maar ook de voordelen verworven krachtens de overeenkomst.
[1 Wanneer het lopend loon of de voordelen verworven krachtens de overeenkomst geheel of gedeeltelijk veranderlijk zijn, wordt voor het veranderlijke gedeelte het gemiddelde genomen van de twaalf voorafgaande maanden of, in voorkomend, geval het gedeelte van die twaalf maanden tijdens hetwelk de werknemer in dienst was.
Voor de werknemers die forfaitair worden betaald, wordt het weekloon dat nodig is om de opzeggingsvergoeding te berekenen, verkregen door het maandloon te vermenigvuldigen met drie en te delen door dertien.]1
§ 2. [3 Wanneer een einde wordt gemaakt aan de arbeidsovereenkomst tijdens een periode van uitvoering van een aangepast of ander werk bedoeld in artikel 31/1, wordt begrepen onder "lopend loon" in de zin van paragraaf 1, het loon waarop de werknemer recht zou hebben gehad op basis van zijn arbeidsovereenkomst indien hij zijn arbeidsprestaties, met akkoord van de werkgever, niet had aangepast.]3
[4 § 2/1. Wanneer een einde wordt gemaakt aan de arbeidsovereenkomst tijdens een periode van vermindering van de arbeidsprestaties in het kader van hoofdstuk IV, afdeling 5, van de herstelwet van 22 januari 1985 houdende sociale bepalingen en voor zover deze wijziging van de arbeidsvoorwaarden niet voor onbepaalde tijd werd gesloten, wordt begrepen onder "lopend loon" in de zin van paragraaf 1, het loon waarop de werknemer op basis van zijn arbeidsovereenkomst recht zou hebben gehad indien hij zijn arbeidsprestaties niet had verminderd.]4
§ 3. Onverminderd het bepaalde in §1, betaalt de werkgever die het bepaalde in artikel 40 van de arbeidswet van 16 maart 1971 niet in acht neemt, de in het derde lid van voormeld artikel 40 voorziene vergoeding.
----------
(1)<W 2013-12-26/08, art. 14, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2013-12-26/08, art. 27, 080; Inwerkingtreding : 01-01-2014>
(3)<W 2016-12-20/03, art. 3, 084; Inwerkingtreding : 09-01-2017>
(4)<W 2022-10-07/08, art. 10, 104; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978-recopy-2026-12 p-f10374f34bbefefe08db081d (cited by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 39bis. <W 1985-01-22/30, art. 60, 009> § 1. De werkgever kan de bij artikel 39, § 1, bedoelde opzeggingsvergoeding in maandtermijnen betalen, wanneer het ontslag wordt gegeven door een onderneming in moeilijkheden of die uitzonderlijk ongunstige economische omstandigheden kent.
De Koning bepaalt bij in Ministerraad overlegd besluit, na advies van de Nationale Arbeidsraad, wat moet worden verstaan onder onderneming in moeilijkheden of die uitzonderlijk ongunstige economische omstandigheden kent.
§ 2. De opzeggingsvergoeding die in maandtermijnen wordt betaald, is gebonden aan de evolutie van het indexcijfer van de consumptieprijzen volgens dezelfde modaliteiten als die welke van toepassing waren op het loon van de werknemer wiens overeenkomst een einde heeft genomen.
```

### employment-contracts-act-1978-recopy-2026-12 p-f15a9a60a7cea4e37ef7aab0 (context by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 39ter.[1 § 1. Wanneer een werknemer bij ontslag gegeven door de werkgever recht heeft op een opzeggingstermijn die, berekend overeenkomstig de bepalingen van deze wet, theoretisch minstens 30 weken bedraagt op het ogenblik van het door de werkgever gegeven ontslag, heeft hij recht op een eenmalig forfaitair budget van 1.800 euro met het oog op het volgen en bekostigen van inzetbaarheidsbevorderende maatregelen.
Onder inzetbaarheidsbevorderende maatregelen verstaat men elke maatregel, inzonderheid de opleiding en de begeleiding waaraan de werknemer deelneemt, die wordt verstrekt door een professionele dienstverlener en die bedoeld is om de werknemer in staat te stellen zelf binnen een zo kort mogelijke termijn een betrekking bij een nieuwe werkgever te vinden of een beroepsbezigheid als zelfstandige te ontplooien. Tot die maatregelen behoren met name doch niet uitsluitend: bijkomend outplacement bovenop het outplacement waarop de werknemer reeds recht heeft op grond van de bepalingen van de wet van 5 september 2001 tot verbetering van de werkgelegenheidsgraad van de werknemers, een door de bevoegde overheden erkende opleiding of omscholing, loopbaancoaching of -begeleiding.
De Koning kan bij een besluit, vastgesteld na overleg in de Ministerraad, het bedrag van het in het eerste lid bedoelde budget verhogen of verlagen.
§ 2. Het in dit artikel bedoelde budget wordt gefinancierd door middel van de werkgeversbijdragen die verschuldigd zijn op het theoretische gedeelte van de opzeggingstermijn dat meer bedraagt dan twee derden van de opzeggingstermijn, met een minimum evenwel van 26 weken, of op de met dat gedeelte overeenstemmende opzeggingsvergoeding. De Rijksdienst voor Sociale Zekerheid houdt deze werkgeversbijdragen in en stort deze door naar de Rijksdienst voor Arbeidsvoorziening overeenkomstig artikel 38, § 3vicies bis van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.
In geval een opzeggingstermijn wordt toegepast, worden de werkgeversbijdragen die overeenstemmen met het theoretische gedeelte van de opzeggingstermijn dat meer bedraagt dan twee derden van de opzeggingstermijn, met een minimum evenwel van 26 weken, vanaf het begin van de lopende opzeggingstermijn ingehouden [2 ...]2.
§ 3. De werknemer die het budget wil opnemen waarop hij overeenkomstig dit artikel recht heeft, dient daartoe een aanvraag in bij de Rijksdienst voor Arbeidsvoorziening overeenkomstig de door de Koning vastgestelde modaliteiten.
Wanneer de werknemer is ontslagen met toepassing van een opzeggingstermijn heeft hij vanaf het begin van de opzeggingstermijn het recht om, met behoud van loon, van het werk afwezig te zijn om de inzetbaarheidsverhogende maatregelen te volgen waarop hij overeenkomstig dit artikel recht heeft.
In afwijking van het tweede lid, heeft de werknemer die in toepassing van artikel 37/13 een transitietraject volgt, tijdens de duurtijd van dit transitietraject niet het recht om met behoud van loon van het werk afwezig te zijn om inzetbaarheidsbevorderende maatregelen te volgen.
Wanneer de werknemer is ontslagen met toepassing van een opzeggingsvergoeding, dient hij zich beschikbaar te houden om de inzetbaarheidsbevorderende maatregelen te volgen die hem worden voorgesteld. Deze verplichting voor de werknemer vervalt van zodra de werknemer een nieuwe arbeidsrelatie aangaat of een zelfstandige beroepsbezigheid ontplooit.
§ 4. De bepalingen van dit artikel zijn niet van toepassing op de werknemers die worden ontslagen in het kader van een herstructurering, bedoeld bij artikel 31 van de wet van 23 december 2005 betreffende het generatiepact.
§ 5. De bepalingen van dit artikel maken het voorwerp uit van een evaluatie door de Nationale Arbeidsraad en door het Beheerscomité van de Rijksdienst voor Arbeidsvoorziening [2 voor 1 juni 2026]2.]1
----------
(1)<W 2024-05-15/19, art. 139, 116; Inwerkingtreding : 01-04-2025>
(2)<W 2026-05-18/10, art. 10, 119; Inwerkingtreding : 11-06-2026>
```

### employment-rate-outplacement-act-2001-09-05 p-03e067aba38e9b3847fa601a (context by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
b) de nagestreefde doelstellingen met inbegrip van de specifiekere of gepersonaliseerde aspecten die zijn aangepast aan de leeftijd en het kwalificatieniveau van de werknemers;
c) de begeleidingsmethodes die concreet worden beoogd;
d) de datum van het begin van de outplacementbegeleiding;
e) het soort van outplacement dat wordt beoogd : individueel en/of groepsoutplacement;
f) het programma van de werknemer tijdens de outplacementbegeleiding via een document dat aan de werknemer overhandigd wordt ter verduidelijking van de te volgen stappen, de training en de opvolging;
g) de vermoedelijke plaats(en) waar de outplacementbegeleiding wordt ingericht;
5° de afstand tussen de woon- of werkplaats van de werknemer en de plaats waar de outplacementbegeleiding wordt ingericht, moet redelijk zijn; ter beoordeling hiervan dient uit het outplacementaanbod te blijken dat de dienstverlener blijk geeft van geografische beschikbaarheid en moet er rekening worden gehouden met de verplaatsingsmogelijkheden van de werknemer, met inbegrip van de kostprijs, alsook met de aard en het niveau van zijn kwalificatie.
§ 3. De in paragraaf 2 opgesomde criteria kunnen door de Koning worden aangevuld of vervangen.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 80, 011; Inwerkingtreding : 01-01-2014>
```

### employment-rate-outplacement-act-2001-09-05 p-26d8645c61a151589361c500 (cited by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 11/5.[1 § 1. Wanneer de arbeidsovereenkomst door de werkgever wordt beëindigd met een vergoeding die berekend wordt op het lopend loon dat overeenstemt hetzij met de duur van een opzeggingstermijn van minstens 30 weken, hetzij met het resterende gedeelte van die termijn, heeft de werknemer recht op een ontslagpakket bestaande uit :
1° een outplacementbegeleiding van 60 uren ter waarde van één twaalfde van het jaarloon van het kalenderjaar die het ontslag voorafgaat, met een minimumwaarde van 1.800 euro en een maximumwaarde van 5.500 euro. Ingeval de arbeidsregeling van de werknemer deeltijds is, wordt deze minimum- en maximumvork herleid aan de hand van de tewerkstellingsbreuk. De outplacementbegeleiding wordt gewaardeerd op 4 weken loon;
2° een opzeggingsvergoeding die overeenstemt hetzij met de duur van een opzeggingstermijn van minstens 30 weken, hetzij met het resterende gedeelte van die termijn, waarop vier weken worden aangerekend voor de waarde van de outplacementbegeleiding.
§ 2. De bij § 1 bedoelde werknemer heeft recht op een outplacementbegeleiding gedurende een maximumperiode van twaalf maanden onder de navolgende voorwaarden en nadere regels :
1° gedurende een termijn van maximum twee maanden, te rekenen vanaf de aanvangsdatum van het outplacementprogramma, krijgt de werknemer, in totaal, twintig uren begeleiding behalve wanneer hij de werkgever verwittigd heeft dat hij een betrekking bij een nieuwe werkgever heeft of een beroepsbezigheid als zelfstandige en dat hij die begeleiding niet wenst aan te vatten;
2° de begeleiding wordt voortgezet gedurende een daaropvolgende termijn van maximum vier maanden ten belope van, in totaal, twintig uren behalve wanneer de werknemer de werkgever verwittigd heeft dat hij een betrekking bij een nieuwe werkgever heeft of een beroepsbezigheid als zelfstandige en dat hij de begeleiding niet wenst voort te zetten;
3° de begeleiding wordt nogmaals voortgezet gedurende een daaropvolgende termijn van maximum zes maanden ten belope van, in totaal, twintig uren behalve wanneer de werknemer de werkgever verwittigd heeft dat hij een betrekking bij een nieuwe werkgever of een beroepsbezigheid als zelfstandige heeft en dat hij de begeleiding niet wenst voort te zetten;
4° de bij het tweede en derde lid bedoelde verwittiging onderbreekt de outplacementbegeleiding.
§ 3. Wanneer de werknemer, die de werkgever verwittigd heeft dat hij een betrekking bij een nieuwe werkgever heeft, deze betrekking verliest binnen drie maanden na de indiensttreding, wordt op zijn verzoek de outplacementbegeleiding aangevat of hervat. In geval van hervatting, vangt deze aan in de fase waarin het outplacementprogramma werd onderbroken en voor de nog overblijvende uren. De begeleiding neemt in elk geval een einde bij het verstrijken van de periode van twaalf maanden nadat zij werd aangevat.]1
[2 § 4. In afwijking van paragraaf 1 heeft de werknemer die, aan de hand van geneeskundige getuigschriften van zijn behandelende arts, alsook, indien de werkgever daartoe het initiatief neemt, van een tweede arts die door de werkgever wordt aangesteld, binnen de zeven dagen vanaf de dag waarop hij kennis heeft genomen van zijn ontslag aantoont dat hij medisch ongeschikt is om een outplacementbegeleiding te volgen, geen recht op de in § 1, 1°, bedoelde outplacementbegeleiding. In dat geval mag de werkgever geen vier weken aanrekenen op de in § 1, 2°, bedoelde opzeggingsvergoeding.]2
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 81, 011; Inwerkingtreding : 01-01-2014>
(2)<W 2018-01-15/02, art. 52, 020; Inwerkingtreding : 15-02-2018>
```

### employment-rate-outplacement-act-2001-09-05 p-fe8540e0ece8047cbe237769 (context by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 11/6. [1 § 1. Wanneer een arbeidsovereenkomst door de werkgever wordt beëindigd met inachtneming van een opzeggingstermijn, berekend overeenkomstig de bepalingen van voormelde wet van 3 juli 1978 en de artikelen 67 tot 69, van minstens 30 weken, heeft de werknemer recht op een ontslagpakket bestaande uit :
1° een outplacementbegeleiding van 60 uren. De tijd die wordt besteed aan deze outplacementbegeleiding wordt aangerekend op de tijd gedurende dewelke de werknemer met behoud van loon van het werk mag wegblijven om een nieuwe dienstbetrekking te zoeken krachtens artikel 41 van voormelde wet van 3 juli 1978;
2° een opzeggingstermijn, overeenkomstig de bepalingen van de wet van 3 juli 1978 en de artikelen 67 tot 69, van minstens 30 weken.
§ 2. Wanneer de werknemer, die de werkgever verwittigd heeft dat hij een betrekking bij een nieuwe werkgever heeft, deze betrekking verliest binnen drie maanden na de indiensttreding, wordt op zijn verzoek de outplacementbegeleiding aangevat of hervat. In geval van hervatting, vangt het outplacementprogramma aan voor de nog overblijvende uren. De begeleiding neemt in elk geval een einde bij het verstrijken van de periode van twaalf maanden nadat zij werd aangevat.
§ 3. De werknemer die, tijdens de opzeggingstermijn, aan de arbeidsovereenkomst een einde maakt met een verkorte opzeggingstermijn wanneer hij een andere betrekking heeft gevonden, behoudt het recht op een outplacementbegeleiding tot drie maanden nadat de arbeidsovereenkomst bij zijn vorige werkgever een einde heeft genomen. Indien de begeleiding reeds was aangevat, vangt de hervatting aan voor de nog overblijvende uren. De begeleiding neemt in elk geval een einde bij het verstrijken van de periode van twaalf maanden nadat zij werd aangevat.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 82, 011; Inwerkingtreding : 01-01-2014>
```

### employment-rate-outplacement-act-2001-09-05 p-b08c3b1dcc0fffa547e2832e (context by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 11. Artikel 35, § 1, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers, vervangen bij de wet van 26 maart 1999 en gewijzigd door de wetten van 24 december 1999 en 12 augustus 2000, wordt aangevuld als volgt :
" 7° De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de voorwaarden en de regels bepalen volgens welke de vermindering van de bijdragen bedoeld in 2° en 3° verhoogd kan worden voor de werknemers die deel uitmaken van categorie 1 of van categorie 3, die, op de laatste dag van het trimester, ten minste 58 jaar oud zijn. Het bedrag van deze bijkomende bijdragevermindering kan schommelen afhankelijk van de leeftijd van de werknemer, zonder evenwel het kwartaalbedrag te kunnen overschrijden van de bijdragevermindering bedoeld in 2° en 3°. ".
HOOFDSTUK V. - Outplacement.
Afdeling 1. [1 - Algemene regeling van outplacement]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 76, 011; Inwerkingtreding : 01-01-2014>
```

### employment-rate-outplacement-act-2001-09-05 p-aaef2275c60296e22f49ac95 (cited by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 11/1. [1 Deze afdeling is van toepassing op de werknemer wiens arbeidsovereenkomst door de werkgever wordt beëindigd door middel van een opzeggingstermijn, verkregen overeenkomstig de bepalingen van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en de artikelen 67 tot 69, van minstens 30 weken of een vergoeding die gelijk is aan het lopend loon dat overeenstemt hetzij met de duur van een opzeggingstermijn van minstens 30 weken, hetzij met het resterende gedeelte van die termijn.
Deze afdeling is evenwel niet van toepassing op werknemers die vallen onder het toepassingsgebied van hoofdstuk V van titel IV van de wet van 23 december 2005 betreffende het generatiepact.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 77, 011; Inwerkingtreding : 01-01-2014>
```

### employment-rate-outplacement-act-2001-09-05 p-65a429e50035bee20b69e3bb (context by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 11/2. [1 Voor de toepassing van deze afdeling moet onder "outplacementbegeleiding" worden verstaan, een geheel van begeleidende diensten en adviezen die, in opdracht van een werkgever, door een derde, hierna genoemd dienstverlener, individueel of in groep worden verleend, om een werknemer in staat te stellen zelf binnen een zo kort mogelijke termijn een betrekking bij een nieuwe werkgever te vinden of een beroepsbezigheid als zelfstandige te ontplooien.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 78, 011; Inwerkingtreding : 01-01-2014>
```

### employment-rate-outplacement-act-2001-09-05 p-bcd2d6fe8347000098f5db8b (context by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 11/10. [1 Het verzoek om een outplacementbegeleiding aan te vatten of te hervatten, de ingebrekestelling, de instemming met de begeleiding of de eventuele weigering ervan, het verzoek tot verdaging van de aanvangsdatum alsook de verwittiging betreffende een nieuwe betrekking of een zelfstandige activiteit gebeuren door middel van een aangetekend schrijven of de overhandiging van een geschrift waarvan het duplicaat door de werkgever voor ontvangst wordt getekend.
Het outplacementaanbod van de werkgever, de eventuele weigering van een verzoek tot begeleiding, de instemming met of de weigering tot verdaging van de aanvangsdatum gebeuren door middel van een ter post aangetekend schrijven.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 86, 011; Inwerkingtreding : 01-01-2014>
```

### employment-rate-outplacement-act-2001-09-05 p-49c0fc2ba7aa4c3e9d107e20 (cited by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 11/11. [1 De werknemer bedoeld bij artikel 11/5 herwint het recht op een opzeggingsvergoeding die gelijk is aan het lopend loon dat overeenstemt hetzij met de duur van een opzeggingstermijn, hetzij met het resterende gedeelte van die termijn, verkregen overeenkomstig de bepalingen van de voornoemde wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en de artikelen 67 tot 69, als de werkgever :
- hem geen enkele outplacementbegeleiding aanbiedt na de procedure bepaald bij artikel 11/7 te hebben gevolgd;
- hem een aanbod voorstelt dat niet in overeenstemming is met de voorwaarden en nadere regels vastgesteld bij of krachtens deze afdeling;
- hoewel hij een outplacementbegeleiding heeft aangeboden overeenkomstig de voorwaarden en nadere regels vastgesteld in of krachtens deze afdeling, de voormelde begeleiding niet daadwerkelijk uitvoert.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 87, 011; Inwerkingtreding : 01-01-2014>
```

### employment-rate-outplacement-act-2001-09-05 p-4635cb65472e233388b7025b (context by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 11/12. [1 Tot en met 31 december 2015, heeft de werknemer wiens arbeidsovereenkomst is verbroken mits betaling van een opzeggingsvergoeding, recht op een opzeggingsvergoeding die gelijk is aan het lopend loon dat overeenstemt hetzij met de duur van een opzeggingstermijn, hetzij met het resterende gedeelte van die termijn, verkregen overeenkomstig de bepalingen van de voornoemde wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en de artikelen 67 tot 69, behalve als hij een outplacementaanbod, in overeenstemming met de voorwaarden en nadere regels bepaald bij of krachtens deze afdeling, aanvaardt dat daadwerkelijk wordt uitgevoerd door de werkgever. In dat geval zijn de bepalingen van artikel 11/5 op hem van toepassing.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 88, 011; Inwerkingtreding : 01-01-2014>
Afdeling 2. [1 - Bijzondere regeling van outplacement voor de werknemers van minstens 45 jaar]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 76, 011; Inwerkingtreding : 01-01-2014>
```

### employment-rate-outplacement-act-2001-09-05 p-ea64daa6cc8e1070b359d99f (cited by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 11/7. [1 § 1. Wanneer de arbeidsovereenkomst door de werkgever wordt beëindigd met een vergoeding die overeenstemt hetzij met de duur van een opzeggingstermijn van minstens 30 weken, hetzij met het resterende gedeelte van die termijn, doet de werkgever binnen een termijn van vijftien dagen nadat de arbeidsovereenkomst een einde heeft genomen, schriftelijk een geldig outplacementaanbod aan de werknemer.
§ 2. Indien de werkgever binnen de voormelde termijn van vijftien dagen geen outplacementbegeleiding aan de werknemer aanbiedt, stelt deze laatste de werkgever binnen 39 weken na het verstrijken van die termijn schriftelijk in gebreke.
§ 3. De werkgever doet binnen een termijn van vier weken na het tijdstip van de ingebrekestelling aan de werknemer schriftelijk een geldig outplacementaanbod.
§ 4. De werknemer beschikt over een termijn van vier weken, te rekenen vanaf het tijdstip van het aanbod door de werkgever, om al dan niet zijn schriftelijke instemming met dit aanbod te geven.
§ 5. De werknemer mag ten vroegste op het ogenblik waarop de opzegging wordt gegeven zijn instemming geven om de outplacementbegeleiding aan te vatten.
Het geschrift, waarbij de werknemer zijn instemming geeft, mag enkel betrekking hebben op outplacement als zodanig.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 83, 011; Inwerkingtreding : 01-01-2014>
```

### employment-rate-outplacement-act-2001-09-05 p-aa4475c9832f0fbd3fce6841 (context by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 11/8. [1 § 1. Wanneer een arbeidsovereenkomst door de werkgever wordt beëindigd door middel van een opzeggingstermijn, verkregen overeenkomstig de bepalingen van voormelde wet van 3 juli 1978 en de artikelen 67 tot 69, van minstens 30 weken, doet de werkgever uiterlijk vier weken na de aanvang van de opzeggingstermijn een outplacementaanbod.
Indien de werkgever binnen de voormelde termijn van vier weken geen outplacementbegeleiding aan de werknemer aanbiedt, stelt deze laatste de werkgever binnen een termijn van vier weken na het verstrijken van die termijn schriftelijk in gebreke.
De werkgever doet binnen een termijn van vier weken na het tijdstip van de ingebrekestelling aan de werknemer schriftelijk een geldig outplacementaanbod.
De werknemer beschikt over een termijn van vier weken, te rekenen vanaf het tijdstip van het aanbod door de werkgever, om al dan niet zijn schriftelijke instemming met dit aanbod te geven.
§ 2. De werknemer mag ten vroegste na de betekening van de opzeggingstermijn van de arbeidsovereenkomst zijn instemming geven om de outplacementbegeleiding aan te vatten.
Het geschrift, waarbij de werknemer zijn instemming geeft, mag enkel betrekking hebben op outplacement als zodanig.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 84, 011; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-9e7c9e430e17720af7781bea (cited by lk-98faea8c-8908-472f-9fd8-abb8d891c3a0, lk-9a68aefe-e048-42bf-aa5e-fae00d8a2602)

```text
Art. 118. (oude artikel 119) Wanneer de arbeidsovereenkomst van een inwonende niet-ontvoogde minderjarige dienstbode beëindigd wordt, moet de werkgever onmiddellijk de persoon verwittigen onder wiens hoede bedoelde dienstbode gewoonlijk is gesteld.
TITEL VI. _ DE OVEREENKOMST VOOR TEWERKSTELLING VAN HUISARBEIDERS <Ingevoegd bij W 1996-12-06/30, art. 4; Inwerkingtreding : 1997-03-01>
```

### employment-contracts-act-1978-recopy-2026-12 p-f3d72cf7751f3ec3490241cc (cited by lk-98faea8c-8908-472f-9fd8-abb8d891c3a0, lk-9a68aefe-e048-42bf-aa5e-fae00d8a2602)

```text
Art. 119.1. <Ingevoegd bij W 1996-12-06/30, art. 4; Inwerkingtreding : 1997-03-01> (§ 1.) Deze titel regelt de tewerkstelling van huisarbeiders die tegen loon arbeid verrichten onder het gezag van een werkgever, in hun woonplaats of op elke andere door hen gekozen plaats, zonder dat zij onder het toezicht of de rechtstreekse controle van deze werkgever staan. Naargelang het geval betreft het een arbeidsovereenkomst voor werklieden of een arbeidsovereenkomst voor bedienden, zoals geregeld door deze wet. <W 2006-07-20/39, art. 241, 062; Inwerkingtreding : 28-07-2006>
(§ 2. De artikelen 119.3 tot 119.12 zijn niet van toepassing op de werknemers op wie de collectieve arbeidsovereenkomst betreffende het telewerk, gesloten in de schoot van de Nationale Arbeidsraad, van toepassing is.
De artikelen bedoeld in het eerste lid zijn niet van toepassing op de werknemers op wie de wet van 5 december 1968 over de collectieve arbeidsovereenkomsten en de paritaire comités niet van toepassing is, wanneer dezen door de Koning onderworpen zijn aan een bijzonder stelsel van telewerk.) <W 2006-07-20/39, art. 241, 062; Inwerkingtreding : 28-07-2006>
```

### employment-contracts-act-1978-recopy-2026-12 p-037c62ae90534de70fcbb520 (cited by lk-98faea8c-8908-472f-9fd8-abb8d891c3a0)

```text
Art. 119.2. <Ingevoegd bij W 1996-12-06/30, art. 4; Inwerkingtreding : 1997-03-01> § 1. Voor zover er in deze titel (of in de collectieve arbeidsovereenkomst bedoeld in artikel 119.1, § 2, eerste lid, of van de reglementaire bepalingen die zijn vastgesteld conform artikel 119.1, § 2, tweede lid,) niet wordt van afgeweken, zijn op de overeenkomst voor tewerkstelling van huisarbeiders, naargelang het geval, de bepalingen betreffende de arbeidsovereenkomst voor werklieden of de arbeidsovereenkomst voor bedienden van toepassing. <W 2006-07-20/39, art. 242, 062; Inwerkingtreding : 28-07-2006>
§ 2. (Wanneer in het kader van eenzelfde overeenkomst slechts een gedeelte van de prestaties van een werknemer onder de toepassing van deze titel valt, dan zijn de bepalingen van deze titel of van de collectieve arbeidsovereenkomst bedoeld in artikel 119.1, § 2, eerste lid, of van de reglementaire bepalingen die zijn vastgesteld conform artikel 119.1, § 2, tweede lid, van toepassing op de prestaties die in zijn woonplaats of op de door de werknemer gekozen plaats moeten worden of zouden moeten worden verricht, terwijl de andere prestaties onder de toepassing vallen van de bepalingen betreffende de arbeidsovereenkomsten voor werklieden of bedienden. Op deze overeenkomst zijn, naargelang het geval, de bepalingen van de artikelen 119.4 en 119.5 van toepassing.) <W 2006-07-20/39, art. 243, 062; Inwerkingtreding : 28-07-2006>
```

### employment-contracts-act-1978-recopy-2026-12 p-02ca93620cf2779e2b96af10 (context by lk-98faea8c-8908-472f-9fd8-abb8d891c3a0)

```text
Art. 119.3. <Ingevoegd bij W 1996-12-06/30, art. 4; Inwerkingtreding : 1997-03-01> In afwijking van artikel 20 is de werkgever ten aanzien van de huisarbeider verplicht om :
1° zo de omstandigheden dit vereisen en behoudens strijdige bepaling, de voor de uitvoering van het werk nodige hulp, hulpmiddelen en materialen ter beschikking te stellen;
2° het loon te betalen op de overeengekomen wijze, tijd en plaats.
```

### employment-contracts-act-1978-recopy-2026-12 p-ccf5cfddd19b0c4de8197017 (context by lk-9a68aefe-e048-42bf-aa5e-fae00d8a2602)

```text
Art. 109.
<Opgeheven bij W 2013-12-26/08, art. 55, 080; Inwerkingtreding : 01-01-2014>
HOOFDSTUK II. _ Verplichtingen der partijen.
```

### employment-contracts-act-1978-recopy-2026-12 p-fbc3230f5e196e8404f9a635 (cited by lk-9a68aefe-e048-42bf-aa5e-fae00d8a2602)

```text
Art. 110. De werkgever is verplicht :
- de voor de uitvoering van het werk nodige kleding ter beschikking van de dienstbode te stellen;
- te zorgen dat de arbeid wordt verricht in behoorlijke omstandigheden wat betreft de hygiëne en het comfort;
- aan de dienstbode de middelen ter beschikking te stellen om zijn persoonlijke voorwerpen te bewaren.
```

### employment-contracts-act-1978-recopy-2026-12 p-98cdd8696a952bdfa0889d58 (context by lk-9a68aefe-e048-42bf-aa5e-fae00d8a2602)

```text
Art. 111. Indien de werkgever zijn gezin voorlopig naar een andere plaats overbrengt zonder de inwonende dienstbode mede te nemen, heeft deze voor zover hij bij zijn werkgever in dienst blijft, buiten zijn loon in speciën, recht op de voordelen in natura die hij vóór de overbrenging genoot, of op een dagvergoeding waarvan de waarde hiermede overeenstemt.
In dat geval is de werkgever ook verplicht de niet-ontvoogde minderjarige dienstbode naar huis terug te zenden of hem onder het gezag van een ander persoon te plaatsen.
HOOFDSTUK III. _ Schorsing van de uitvoering van de overeenkomst.
```

### employment-contracts-act-1978-recopy-2026-12 p-f116633d9108835c77bee687 (context by lk-9a68aefe-e048-42bf-aa5e-fae00d8a2602)

```text
Art. 117.
<Opgeheven bij W 2013-12-26/08, art. 58, 080; Inwerkingtreding : 01-01-2014>
```

### normal-wage-economic-unemployment-royal-decree-1999-05-03 p-6c6b76ed41ce718d7db95f45 (context by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

```text
Tekst
```

### normal-wage-economic-unemployment-royal-decree-1999-05-03 p-72bb3360559ae8b088937b7e (cited by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

```text
Artikel 1. Voor de toepassing van artikel 51, § 7, derde en vierde lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, dient onder normaal loon te worden verstaan :
- tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978, het normaal loon in de zin van artikel 56 van dezelfde wet;
- in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978 werkelijk geschorst is, het normaal loon in de zin van artikel 56 van dezelfde wet, met een maximum gelijk aan de grens tot beloop waarvan het loon in aanmerking wordt genomen voor de berekening van de werkloosheidsuitkeringen.
```

### normal-wage-economic-unemployment-royal-decree-1999-05-03 p-1987e33ea5989f40f4481755 (cited by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

```text
Art. 2. De werkgever die zich niet gedraagt naar de in artikel 51, § 7, eerste en derde lid van de wet van 3 juli 1978 bedoelde bepalingen, is gehouden aan de werkman :
- tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978, het normaal loon in de zin van artikel 56 van dezelfde wet te betalen;
- in de daaropvolgende periode van zeven dagen, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978 werkelijk geschorst is, het normaal loon in de zin van artikel 56 van dezelfde wet te betalen;
- in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978 werkelijk geschorst is, zijn normaal loon in de zin van artikel 56 van dezelfde wet te betalen, met een maximum gelijk aan de grens tot beloop waarvan het loon in aanmerking wordt genomen voor de berekening van de werkloosheidsuitkeringen.
```

### normal-wage-economic-unemployment-royal-decree-1999-05-03 p-ad04da36f1ab1ed76026bcbd (context by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

```text
Art. 4. Onze Minister van Tewerkstelling en Arbeid is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 3 mei 1999.
ALBERT
Van Koningswege :
De Minister van Tewerkstelling en Arbeid,
Mevr. M. SMET
```

### normal-wage-economic-unemployment-royal-decree-1999-05-03 p-7efe7040072c97d8690e0a87 (cited by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

```text
Aanhef
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, inzonderheid op artikel 51, § 7, derde en vierde lid, ingevoegd door de wet van 26 maart 1999;
Gelet op de wetten op de Raad van State, gecoördineerd op 12 januari 1973, inzonderheid op artikel 3, § 1, vervangen door de wet van 4 juli 1989 en gewijzigd bij de wet van 4 augustus 1996;
Gelet op de dringende noodzakelijkheid;
Overwegende dat het noodzakelijk is de werkgevers en de werknemers die zij tewerkstellen onverwijld op de hoogte te brengen van wat, voor de toepassing van artikel 51, § 7, derde en vierde lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, onder normaal loon moet worden verstaan;
Op de voordracht van Onze Minister van Tewerkstelling en Arbeid,
Hebben Wij besloten en besluiten Wij :
```

### normal-wage-economic-unemployment-royal-decree-1999-05-03 p-3f335ebb50353caef4f52e16 (context by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

```text
Links
https://www.ejustice.just.fgov.be/eli/besluit/1999/05/03/1999012341/justel Link kopiëren
Beeld van de officiële publicatie
```

### normal-wage-economic-unemployment-royal-decree-1999-05-03 p-efe0fea9da9f85170e17e22f (cited by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

```text
Art. 3. Dit besluit treedt in werking op 1 oktober 1999.
```

### employment-contracts-act-1978-recopy-2026-12 p-6ec5aac7c38660c45f086607 (cited by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae; excerpt; retrieve the complete passage with source.passages)

```text
[... 2908 characters before]
an de arbeidsovereenkomst. Dit is eveneens het geval wanneer de regeling wordt beheerst door een koninklijk besluit genomen met toepassing van § 1.) ((De Koning kan, na advies van het Beheerscomité van het Fonds tot vergoeding van de ingeval van sluiting van ondernemingen ontslagen werknemers en van de Nationale Arbeidsraad, een maximumtermijn vastleggen voor deze regeling van gedeeltelijke arbeid.)) <W 1990-12-29/30, art. 147, 021; Inwerkingtreding : 1991-01-19> <W 1992-06-26/30, art. 99, 028; Inwerkingtreding : 10-07-1992>
Wanneer de in §§ 1 en 2 bedoelde regeling van gedeeltelijke arbeid ten minste drie arbeidsdagen per week of één arbeidsweek per twee weken omvat, kan zij worden ingevoerd voor een duur die drie maanden kan overschrijden.
(§ 3bis. De Koning kan bepalen wat voor de toepassing van dit artikel en de uitvoeringsbesluiten ervan onder het opnieuw invoeren gedurende een volledige arbeidsweek van de regeling van volledige arbeid, wordt verstaan.) <W 1989-12-22/31, art. 151, 019; Inwerkingtreding : 09-01-1990>
(§ 3ter. Na advies van het Beheerscomité van het Fonds tot vergoeding van de ingeval van sluiting van ondernemingen ontslagen werknemers en van de Nationale Arbeidsraad, kan de Koning, per jaar, de duur beperken van de periodes van volledige schorsing van de uitvoering van de arbeidsovereenkomst en van de regelingen van gedeeltelijke arbeid, geregeld door of krachtens dit artikel.) <W 1992-06-26/30, art. 99, 028; Inwerkingtreding : 10-07-1992>
(§ 3quater. [3 De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regels betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief of door een faxbericht verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]3
[4 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 51ter beschikt.]4
De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing [3 van artikel 49, § 2, eerste lid, of]3 van artikel 50, derde lid.) <W 1999-03-26/30, art. 125, 042; Inwerkingtreding : 01-01-1999>
§ 4. [5 ...]5
§ 5. Telkens als de werkgever het oorspronkelijk voorziene aantal werkloosheidsdagen verhoogt of van een regeling van gedeeltelijke arbeid overgaat naar een volledige schorsing van de uitvoering van de overeenkomst, is hij verplicht de bepalingen van §§ 1 of 2 van dit artikel na te leven.
§ 5bis. [2 ...]2.
§ 6. Voor de berekening van de duur van de volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, wordt er rekening gehouden met de duur welke door de werkgever in zijn kennisgeving wordt aangeduid.
De werkgever mag nochtans aan de uitwerking van zijn kennisgeving een einde maken, indien hij hiervan door aanplakking of individuele kennisgeving aan de werklieden mededeling doet, en indien hij ten minste zeven dagen vóór het verstrijken van de bij of krachtens § 1, § 2, eerste lid en § 3, eerste lid, bepaalde periodes de regeling van volledige arbeid opnieuw invoert. Mededeling van de aanplakking of van de individuele kennisgeving moet in de bij (§ 2, vijfde lid), bepaalde vormen aan de Rijksdienst voor Arbeidsvoorziening worden gezonden. <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
§ 7. De werkgever die zich niet gedraagt naar de bepalingen van §§ 1, 2 en 5 betreffende de formaliteiten van kennisgeving, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst.
De werkgever die zich niet gedraagt naar de bepalingen waarbij de duur wordt beperkt van volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, vastgesteld bij of ter uitvoering van § 1, § 2, eerste lid, en § 3, eerste lid, of door de werkgever ter kennis gebracht, is verplicht het normaal loon aan de werkman te betalen gedurende de periode die deze grenzen te buiten gaat.
```

### employment-contracts-act-1978-recopy-2026-12 p-12f1f784d99167a8ef655d55 (cited by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

```text
(De werkgever die zich niet gedraagt naar de bepalingen van § 3quater is verplicht aan de werkman zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is. Leeft de werkgever de in § 3quater bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling. Voor de toepassing van dit lid bepaalt de Koning wat dient te worden verstaan onder normaal loon.
De werkgever die zich niet gedraagt naar de in het eerste en het derde lid bedoelde bepalingen, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst; hij is tevens gehouden aan de werkman, in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is, een normaal loon te betalen waarvan de Koning het bedrag bepaalt. Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling.) <W 1999-03-26/30, art. 125, 042; Inwerkingtreding : 01-01-1999>
[1 § 8. De werkman heeft recht op een supplement bovenop de werkloosheidsuitkeringen wegens schorsing van de uitvoering van zijn overeenkomst, voor elke dag waarop hij niet heeft gewerkt in toepassing van dit artikel.
Het minimumbedrag van het supplement wordt bepaald op 2 euro per dag waarop hij niet heeft gewerkt in toepassing van dit artikel.
De werkgever is ertoe gehouden dit supplement te betalen, tenzij de betaling daarvan door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst ten laste wordt gelegd van het Fonds voor Bestaanszekerheid.
De Koning kan, bij een in Ministerraad overlegd besluit, het minimumbedrag van het supplement bedoeld in het tweede lid verhogen.
Dit supplement is eveneens verschuldigd in geval van toepassing van artikel 49 en artikel 50.]1
[4De werkgever moet aan de werkman minstens het dubbele betalen van het minimumbedrag van het supplement bedoeld in het tweede en het vijfde lid voor elke werkloosheidsdag in toepassing van de artikelen 49, 50 of dit artikel tijdens de welke de werkman geen recht heeft gehad uit hoofde van de werkgever op de in artikel 51ter, tweede lid, bedoelde opleiding]4
----------
(1)<W 2011-04-12/05, art. 9, 071; Inwerkingtreding : 01-01-2012>
(2)<W 2011-07-04/03, art. 7, 073; Inwerkingtreding : 01-10-2011>
(3)<W 2012-06-22/02, art. 12, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1°)>
(4)<W 2012-12-27/06, art. 47, 077; Inwerkingtreding : onbepaald >
(5)<W 2013-12-26/08, art. 30, 080; Inwerkingtreding : 01-01-2014>
(6)<W 2018-01-15/02, art. 9, 086; Inwerkingtreding : 15-02-2018>
```

### employment-contracts-act-1978-recopy-2026-12 p-1c7ab48c45bf2c17af9af3d6 (context by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

```text
Art. 51bis. <KB225 1983-12-07/32, art. 16, 005> De uitvoering van de arbeidsovereenkomst kan bij toepassing van de artikelen 49, 50 en 51 maar worden geschorst, wanneer de werknemer al zijn volledige dagen inhaalrust waarop hij recht heeft ingevolge de artikelen 16 en 26bis van de Arbeidswet van 16 maart 1971 (, de artikelen 7, § 3 en 8, § 3 van de wet van 14 december 2000 tot vaststelling van sommige aspecten van de organisatie van de arbeidstijd in de openbare sector) en artikel 11 van de wet van 4 januari 1974 betreffende de feestdagen reeds heeft toegekend gekregen. <W 2003-04-22/40, art. 3, 056; Inwerkingtreding : 13-05-2003>
(De in het eerste lid bedoelde schorsing moet eveneens worden verdaagd zolang, in geval van toepassing van artikel 20bis van de arbeidswet van 16 maart 1971, de prestaties van de werknemer de gemiddelde wekelijkse arbeidsduur over de periode die de schorsing van de uitvoering van de arbeidsovereenkomst voorafgaat, overschrijden.
De werkgever mag volledige rustdagen toekennen om deze gemiddelde wekelijkse arbeidsduur na te leven.) <W 1985-01-22/30, art. 61, 009>
```

### employment-contracts-act-1978-recopy-2026-12 p-98724888ed0aa3d04568cd3d (context by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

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

