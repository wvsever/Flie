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
  "detail": "run by the remote factory executor at 8cad74914ab40878e46286630cb9a690120d578a"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.6,
  "detail": "run by the remote factory executor at 8cad74914ab40878e46286630cb9a690120d578a"
 }
]
```

## lk-6523ef63-427f-469d-b7e9-170350d87712

- inputSha256: `dbf9693d4b7d19b93cb05beb05098f78e8cf2794d25883495c76a8861c428fc0`
- dependencyDigests: `{"lk-c94d42de-72bc-4b97-8133-5944be01247d": "0e78d7f7c9797388a1c60547b9354be460c34c5e3cbe448e40b94f6918e2e7af"}`
- passages: brussels-public-road-works-ordinance-2018-recopy-2026-12/p-61304d5982032b95b02c3d93 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-8316f83e0704611da62bc454 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-e0c237156d1c4842af08d0c8 (context), brussels-road-works-implementing-decree-2019-04-04/p-dd8a89de1a2e778e114add9f (context), brussels-road-works-implementing-decree-2019-04-04/p-3545b53a685f09a3a77e9b16 (cited), brussels-road-works-implementing-decree-2019-04-04/p-3a510a8eda572446286a27ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6523ef63-427f-469d-b7e9-170350d87712","kind":"obligation","title":"Brussels road works ordinance art. 80 § 4, first paragraph: the police services or the designated supervising official enter the warnings and official reports of art. 80 § 3 in the IT system (the second paragraph, on notifying the road manager and the Commission, has not yet entered into force)","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-8316f83e0704611da62bc454","quote":"voert/voeren in het computersysteem de waarschuwingen in die worden bedoeld in § 3, 1°, alsook de processen-verbaal bedoeld in "},{"id":"e2","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"L'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes, qui entreront en vigueur à une date à déterminer ultérieurement :"},{"id":"e3","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"6° L'article 80, § 4, alinéa 2; relatif à l'avertissement de l'administrateur et de la Commission lors du chargement dans le système informatique d'un avertissement ou d'un procès-verbal;"}],"actor":{"text":"The police services and the supervising officials or staff designated under art. 80 § 1.","evidenceIds":["e1"]},"action":{"text":"Enter in the IT system the warnings given under art. 80 § 3, 1° and the official reports drawn up under art. 80 § 3, 2°.","evidenceIds":["e1"]},"conditions":[{"text":"A warning or an official report has been issued under art. 80 § 3.","evidenceIds":["e1"]},{"text":"Only the first paragraph is stated: the second paragraph (notification of the road manager and the Commission by the IT system) is excluded from the entry into force of 1 October 2019 until a date to be set.","evidenceIds":["e2","e3"]}],"limitations":["Archived Justel consolidation (Dutch text) of the Brussels ordinance of 3 May 2018 on road works sites (bouwplaatsen op de openbare weg; SHA-256 4b17bfff…) and archived French Justel text of the implementing decree of the Brussels Government of 4 April 2019 (SHA-256 a66d566b…). Amendments after the archive date and the text in force on 16 December 2026 were not verified.","Art. 49, § 1, 6° of the archived implementing decree of 4 April 2019 excludes art. 80, § 4, second paragraph (the IT system notifies the road manager and the Commission of the entry and of their access to the document) from the entry into force of 1 October 2019 until a date to be set; the archived Justel note under art. 95 of the ordinance says the same. Whether a later act brought it into force was not verified, so this record does not state that notification as current law. The first paragraph entered into force on 1 October 2019.","The article sets no deadline for the entry in the IT system.","LR5 improvement 2026-12-16: split from lk-378bea2c-8636-49cf-9c7a-1d557e743d79, which two blind Opus initial reviews (run-lr5-opus-w21-f64c-a and -b, package lp-f64cc47fcd1d3a09e15da830, 16 December 2026) found joined independently amendable rules with different actors, triggers or consequences; this record states art. 80, § 4, first paragraph (entry of warnings and official reports in the IT system) only, re-read in the archived text.","Check wording against the authentic Moniteur belge publication or the other language version.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from brussels-road-works-implementing-decree-2019-04-04 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-378bea2c-8636-49cf-9c7a-1d557e743d79","evidenceIds":["e1"],"note":"Atomic successor: art. 80, § 4, first paragraph (entry in the IT system), with the deferred second paragraph noted."},{"type":"DEPENDS_ON","target":"lk-c94d42de-72bc-4b97-8133-5944be01247d","evidenceIds":["e1"],"note":"The entries concern the warnings and official reports of art. 80 § 3, stated in the target."}]}
```

## lk-80d6c81f-d584-438c-a4cd-d261a8c26cbb

- inputSha256: `5fb2eeddc2e3f910f0e5874710090c38628db95385ac873eb171fdf97e30741b`
- dependencyDigests: `{}`
- passages: brussels-public-road-works-ordinance-2018-recopy-2026-12/p-bf1e836742e6b8e9d9425bc1 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-c2d00bf3583fe2d48b68c72c (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-4ff2e96a6c9dd54c6e6d7633 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-6c4b405c4040499ddbc00aee (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-b51de4c08855bebdeffe11ad (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-5d800fe704f720602f9ff44a (context), brussels-road-works-implementing-decree-2019-04-04/p-657425483305795fa8dcb986 (context), brussels-road-works-implementing-decree-2019-04-04/p-cdc55ee8012da0243efcc159 (cited), brussels-road-works-implementing-decree-2019-04-04/p-a2e3401c55042ec27595fa55 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-80d6c81f-d584-438c-a4cd-d261a8c26cbb","kind":"prohibition","title":"Brussels ordinance of 3 May 2018 on works on the public road, art. 5 § 1, 9°: the Coordination Commission sets the year-end period during which worksites subject to an execution permit may not start or may be suspended, except as provided by the Government","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-c2d00bf3583fe2d48b68c72c","quote":"9° om de eindejaarsperiode vast te leggen gedurende welke, behalve de uitzonderingen bepaald door de Regering, de bouwplaatsen die onderworpen zijn aan de uitvoeringsvergunning niet mogen beginnen of mogen geschorst worden overeenkomstig de door de Regering bepaalde modaliteiten ;"},{"id":"e2","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-b51de4c08855bebdeffe11ad","quote":"6° Verzoeker : elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd ;"},{"id":"e3","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-cdc55ee8012da0243efcc159","quote":"l'impétrant :\n1° interrompt les travaux jusqu'à la fin de la période de fin d'année;"}],"actor":{"text":"Art. 5, § 1, 9° states the prohibition for the worksites subject to an execution permit, without naming a person. Art. 40 of the decree of 4 April 2019 puts the interruption duty on 'l'impétrant', the French term for the verzoeker; art. 2, 6° defines the verzoeker (French: impétrant) as any person who intends to carry out, carries out or has carried out a worksite, or for whose account a worksite will be, is or was carried out: both the person executing the works (for example the contractor) and the person for whose account they are carried out.","evidenceIds":["e1","e2","e3"]},"action":{"text":"May not start a permit worksite during the year-end period set by the Coordination Commission, and may have to suspend it, according to Government rules.","evidenceIds":["e1"]},"conditions":[{"text":"The worksite is subject to an execution permit.","evidenceIds":["e1"]}],"exceptions":[{"text":"Exceptions set by the Government.","evidenceIds":["e1"]}],"timing":[{"text":"The year-end period as fixed by the Commission each year.","evidenceIds":["e1"]}],"limitations":["Archived Justel text of the Brussels ordinance of 3 May 2018 on works on the public road (SHA-256 4b17bfff…); Justel records no amendments and no text update. The entry into force of each provision and the implementing decrees of the Brussels Government (e.g. of 4 April 2019) were not verified here.","The article only gives the Commission the task of fixing the period; the dates for a given year are in the Commission's decision, which is not in the saved texts. The Government's exceptions and modalities are in art. 40 of the decree of 4 April 2019 (archived, brussels-road-works-implementing-decree-2019-04-04, French text, passage p-cdc55ee8012da0243efcc159, covered by lk-54d1b14b-cf03-42db-a896-b768f313d9d3): urgency or a derogation in the execution permit; a worksite not finished when the period starts is interrupted until it ends, and the road is provisionally restored or the footprint limited as the road manager asks.","LR5 improvement 2026-12-16: after final review run-lr5-opus-w21-r1-fa (twin records lk-4417537f and lk-217578b3; verified by the orchestrator) found that translating verzoeker/impétrant as 'applicant' hides that the duty also binds the person carrying out the worksite and the person for whose account it is carried out, the actor no longer reads 'applicants' but states the art. 2, 6° definition (e2) and the impétrant of decree art. 40 (e3); the French text of the ordinance is not archived, so the impétrant/verzoeker equivalence rests on the decree's use of the term for the ordinance's actor. Art. 54 (lead verzoeker) applies only to Book III duties and is not applied here. The formal review no longer binds the new digest and is cleared.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from brussels-road-works-implementing-decree-2019-04-04 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."]}
```

## lk-859c8e04-daa9-4066-840d-4581c9e2c211

- inputSha256: `9bd01098d9e924fc66f0447860dabce0fb4d63dba120d8babf1e85c07c2e9767`
- dependencyDigests: `{}`
- passages: brussels-public-road-works-ordinance-2018-recopy-2026-12/p-8316f83e0704611da62bc454 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-e0c237156d1c4842af08d0c8 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-824536317db737657474fcad (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-2d6a8ce5cd4f5cb02199ae9e (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-30d06b2470ce2a867278862b (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-22678cf9c041b49c760bdd54 (context), brussels-road-works-implementing-decree-2019-04-04/p-2c9be9591df91abc1fd930a2 (context), brussels-road-works-implementing-decree-2019-04-04/p-c79dbb1d0ed4d455bfba8596 (cited), brussels-road-works-implementing-decree-2019-04-04/p-e5d96417915507301664f0db (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-0b37f4f11e61ebaedc4d10b4 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-6c4b405c4040499ddbc00aee (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-b51de4c08855bebdeffe11ad (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-5d800fe704f720602f9ff44a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-859c8e04-daa9-4066-840d-4581c9e2c211","kind":"financial","title":"Brussels road works ordinance art. 81 § 5: whoever starts a road works site without having lodged the bank guarantee required by art. 58 (a multi-year guarantee that art. 58 § 1 requires from the institutional verzoekers of art. 2, 8°, d) and j); a flat 50,000 euro under art. 29 of the implementing decree of 4 April 2019) is liable to an administrative fine equal to double the guarantee amount","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-e0c237156d1c4842af08d0c8","quote":"Is beboetbaar met een administratieve boete waarvan het bedrag gelijk is aan het dubbele van het bedrag van de bankwaarborg, eenieder die een bouwplaats start, zonder de bankwaarborg te hebben gesteld zoals bepaald door artikel 58."},{"id":"e2","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-30d06b2470ce2a867278862b","quote":"Art. 58. § 1. De institutionele verzoekers zoals bedoeld in artikel 2, 8°, d) en j) stellen een meerjarenwaarborg ten gunste van alle wegbestuurders en geldend voor alle bouwplaatsen die ze uitvoeren op het hele grondgebied van het Brussels Hoofdstedelijk Gewest, tijdens een welbepaalde periode."},{"id":"e3","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-c79dbb1d0ed4d455bfba8596","quote":"Le montant de la garantie s'élève à la somme forfaitaire de 50.000 euros."},{"id":"e4","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-30d06b2470ce2a867278862b","quote":"De Regering mag de lijst opmaken van de bouwplaatsen die vrijgesteld zijn van de verplichting om een bankwaarborg te stellen als gevolg van hun geringe omvang of het gebrek aan relevantie van deze vereiste voor de betrokken bouwplaats."},{"id":"e5","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-824536317db737657474fcad","quote":"Alle personen die de hoedanigheid hebben van verzoeker op eenzelfde bouwplaats dienen solidair in te staan voor de betaling van de boeten bedoeld in onderhavig artikel."},{"id":"e6","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-b51de4c08855bebdeffe11ad","quote":"6° Verzoeker : elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd ;"}],"actor":{"text":"Whoever starts a site without the bank guarantee of art. 58; art. 58 § 1 puts the duty to lodge the guarantee on the institutional verzoekers of art. 2, 8°, d) (Vivaqua) and j) (verzoekers to whom legislation or sector rules give a right to carry out works on the public road). All persons who are verzoeker on the same site are jointly liable for payment (art. 81 § 9); art. 2, 6° defines the verzoeker (French: impétrant) as any person who intends to carry out, carries out or has carried out a worksite, or for whose account a worksite will be, is or was carried out, so this joint liability also reaches the person executing the works (for example the contractor) and the person for whose account they are carried out.","evidenceIds":["e1","e2","e5","e6"]},"action":{"text":"Liable to an administrative fine where a site is started without the bank guarantee required by art. 58 having been lodged.","evidenceIds":["e1"]},"conditions":[{"text":"The site is started without the bank guarantee required by art. 58 having been lodged.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Art. 58 § 3 lets the Government list sites exempt from the guarantee because of their small size or the irrelevance of the requirement; no such list was found in the archived implementing decree arts. 28 to 30, so whether any site is exempt is unknown.","evidenceIds":["e4"]}],"quantities":[{"text":"Fine equal to double the bank guarantee amount.","evidenceIds":["e1"]},{"text":"Art. 29 of the implementing decree of 4 April 2019 sets the guarantee at a flat 50,000 euro, so the fine is 100,000 euro on that basis.","evidenceIds":["e1","e3"]}],"limitations":["Archived Justel consolidation (Dutch text) of the Brussels ordinance of 3 May 2018 on road works sites (bouwplaatsen op de openbare weg; SHA-256 4b17bfff…) and archived French Justel text of the implementing decree of the Brussels Government of 4 April 2019 (SHA-256 a66d566b…). Amendments after the archive date and the text in force on 16 December 2026 were not verified.","Entry into force: art. 49, § 1 of the archived implementing decree of 4 April 2019 puts the ordinance in force on 1 October 2019 except for listed provisions (Book II title 4 on coordination, the delegation subsection, arts. 45 and 62, Book VI on appeals, art. 80, § 4, second paragraph, and part of art. 91); art. 81, § 5 is not among them.","These are administrative fines imposed by the sanctioning official under art. 82 of the ordinance, not criminal fines; Criminal Code surcharges or multipliers do not apply to them.","Art. 58 § 1 asks the Government to set the guarantee per square metre of site area, but art. 29 of the archived decree sets a flat 50,000 euro; the decree text is stated as found. Art. 30 of that decree sets when the guarantee must be lodged (within 30 working days of first registration in the IT system); that rule is not stated here.","Whether § 5 ('eenieder die een bouwplaats start') can reach a person not bound by art. 58 is not settled by the wording. The § 6 cap and the § 7 repeat-offence increase refer to §§ 1-4 only, so on the wording they do not apply to the § 5 fine. Art. 81 § 8 and art. 44 of the implementing decree index the amounts of art. 81; how indexation applies to an amount defined as double the guarantee was not established.","LR5 improvement 2026-12-16: split from lk-40976c29-05d4-4edc-a317-16c993a4360b, which two blind Opus initial reviews (run-lr5-opus-w21-f64c-a and -b, package lp-f64cc47fcd1d3a09e15da830, 16 December 2026) found joined independently amendable rules with different actors, triggers or consequences; this record states art. 81, § 5 (fine for starting without the art. 58 bank guarantee) only, re-read in the archived text.","Check wording against the authentic Moniteur belge publication or the other language version.","LR5 improvement 2026-12-16: after final review run-lr5-opus-w21-r1-fa (twin records lk-4417537f and lk-217578b3; verified by the orchestrator) found that translating verzoeker as 'applicant' hides that the verzoeker includes the person carrying out the worksite and the person for whose account it is carried out, the actor states the art. 2, 6° definition (e6), so the art. 81 § 9 joint liability for the fine is shown to reach the executing contractor; the art. 58 duty itself stays with the institutional verzoekers of art. 2, 8°, d) and j).","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from brussels-road-works-implementing-decree-2019-04-04 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-40976c29-05d4-4edc-a317-16c993a4360b","evidenceIds":["e1"],"note":"Atomic successor: art. 81, § 5 (bank-guarantee fine, linked to art. 58 and decree art. 29)."}]}
```

## lk-8c3fa507-23b0-41b3-be3e-b8ed8fd81cbf

- inputSha256: `163bcb44811884a722967f83a2b73ea233db901f1c8f35c76e6e5390855f1d71`
- dependencyDigests: `{"lk-2bca9bb8-9d62-4799-bf80-dc71f1478ff2": "3e2deaa61724faea52016fdf60eb01828602163f7c9f9df41eaeeeabcd758f71"}`
- passages: brussels-public-road-works-ordinance-2018-recopy-2026-12/p-824536317db737657474fcad (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-0b37f4f11e61ebaedc4d10b4 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-246b6f50028dbb9fcf406175 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-3ae87e5cc3a63808568a17ee (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8c3fa507-23b0-41b3-be3e-b8ed8fd81cbf","kind":"deadline","title":"Brussels road works ordinance art. 82 § 4: an offender who contests the sanctioning official's decision must appeal by petition to the civil court within two months of notification of the decision, on pain of forfeiture; the appeal suspends execution of the decision","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-0b37f4f11e61ebaedc4d10b4","quote":"De overtreder die de beslissing van de sanctionerend ambtenaar betwist, moet binnen twee maanden na de kennisgeving van de beslissing bij wijze van verzoek een beroep instellen vóór de burgerlijke rechtbank, op straffe van verval. Dat beroep schort de uitvoering van de beslissing op."},{"id":"e2","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-246b6f50028dbb9fcf406175","quote":"Art. 83. De administratieve boete dient te worden betaald binnen een termijn van twee maanden, te tellen vanaf de mededeling van de beslissing van de sanctionerend ambtenaar of van de in kracht van gewijsde gegane beslissing van de burgerlijke rechtbank."}],"actor":{"text":"The offender who contests the decision of the sanctioning official.","evidenceIds":["e1"]},"action":{"text":"Lodge an appeal by petition (verzoekschrift) with the civil court.","evidenceIds":["e1"]},"conditions":[{"text":"The offender contests the decision imposing the fine.","evidenceIds":["e1"]}],"timing":[{"text":"Within two months after notification of the decision, on pain of forfeiture; the appeal suspends execution of the decision.","evidenceIds":["e1"]},{"text":"Where the decision is appealed, the two-month payment period of art. 83 runs from the civil court's decision having the force of res judicata.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation (Dutch text) of the Brussels ordinance of 3 May 2018 on road works sites (bouwplaatsen op de openbare weg; SHA-256 4b17bfff…) and archived French Justel text of the implementing decree of the Brussels Government of 4 April 2019 (SHA-256 a66d566b…). Amendments after the archive date and the text in force on 16 December 2026 were not verified.","Entry into force: art. 49, § 1 of the archived implementing decree of 4 April 2019 puts the ordinance in force on 1 October 2019 except for listed provisions (Book II title 4 on coordination, the delegation subsection, arts. 45 and 62, Book VI on appeals, art. 80, § 4, second paragraph, and part of art. 91); art. 82 (Book VII, sanctions) is not among them.","Art. 83 (payment within two months) is stated in lk-387791d4-0916-4e66-b7c5-c75667dfe765. The competent civil court and procedure beyond 'bij wijze van verzoek' were not examined.","LR5 improvement 2026-12-16: split from lk-6343b0bb-38aa-4515-a593-1b54bf0b67c0, which two blind Opus initial reviews (run-lr5-opus-w21-f64c-a and -b, package lp-f64cc47fcd1d3a09e15da830, 16 December 2026) found joined independently amendable rules with different actors, triggers or consequences; this record states art. 82, § 4 (offender's appeal to the civil court) only, re-read in the archived text.","Check wording against the authentic Moniteur belge publication or the other language version.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-6343b0bb-38aa-4515-a593-1b54bf0b67c0","evidenceIds":["e1"],"note":"Atomic successor: art. 82, § 4 (two-month appeal to the civil court on pain of forfeiture, suspensive)."},{"type":"DEPENDS_ON","target":"lk-2bca9bb8-9d62-4799-bf80-dc71f1478ff2","evidenceIds":["e1"],"note":"The appeal is against the decision of the sanctioning official taken under art. 82 § 2, stated in the target."}]}
```

## lk-958945b2-0d43-4cb1-b578-bd7e90ec84be

- inputSha256: `7e74596e2b8067f72b71db5b036e1f130d4ba1cf0653240bceb46cbfa4dcd752`
- dependencyDigests: `{}`
- passages: brussels-public-road-works-ordinance-2018-recopy-2026-12/p-b51de4c08855bebdeffe11ad (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-5d800fe704f720602f9ff44a (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-63bd9d1523fbc46c063470d3 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-6c4b405c4040499ddbc00aee (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-2cec99e5b92639e48b193f36 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-ab607145f308f01766a85681 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-ff20c5ac6ad70f6daebdb5d8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-958945b2-0d43-4cb1-b578-bd7e90ec84be","kind":"definition","title":"Brussels ordinance of 3 May 2018 on works on the public road, art. 2, 14°: 'urgent necessity' means a risk to the integrity of persons, to goods where an imminent stability, hygiene or safety risk is confirmed by an emergency service, recognised expert or road manager, to the continuity of public or emergency services, or to the environment, together with the need to carry out the worksite without delay and without interruption; definitive repaving within five days after the intervention is not an interruption if the zone is provisionally restored","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-5d800fe704f720602f9ff44a","quote":"14° Dringende noodzakelijkheid : situatie waarin er"},{"id":"e2","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-5d800fe704f720602f9ff44a","quote":"- hetzij van de integriteit van de personen ;\n- hetzij van de integriteit van de goederen wanneer een imminent risico inzake de stabiliteit, hygiënische toestand of veiligheid ervan wordt bevestigd door een hulpdienst, een erkende deskundige of de wegbestuurder ;"},{"id":"e3","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-5d800fe704f720602f9ff44a","quote":"- hetzij van het milieu, op voorwaarde dat de dringende interventie toelaat het geconstateerde risico of de aanzienlijke verergering van de reeds gepleegde inbreuk te verhinderen ;"},{"id":"e4","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-5d800fe704f720602f9ff44a","quote":"b) een bouwplaats moet onverwijld en zonder onderbreking uitgevoerd worden. Wordt niet als een onderbreking beschouwd, het feit om de rijweg definitief opnieuw te plaveien binnen de vijf dagen die volgen op het einde van de interventie waarvoor het noodzakelijk was om de openbare weg open te maken, op voorwaarde dat, in de tussentijd, de werkzone voorlopig opnieuw in orde gemaakt is om de leefbaarheid van de openbare weg te verzekeren ;"},{"id":"e5","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-5d800fe704f720602f9ff44a","quote":"- hetzij van de continuïteit van één van de overheidsdiensten waarvoor een recht van gebruik van de openbare weg erkend wordt door artikel 89 van de huidige ordonnantie of door een andere wettelijke bepaling ;\n- hetzij van de continuïteit van de hulpdiensten ;"},{"id":"e6","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-b51de4c08855bebdeffe11ad","quote":"6° Verzoeker : elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd ;"},{"id":"e7","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-ab607145f308f01766a85681","quote":"De aanvrager dient de uitvoeringsverklaring in binnen de hierna bepaalde termijn :\n1° bij spoedeisendheid : ten laatste de eerste werkdag die volgt op het begin van de bouwplaats ;"}],"actor":{"text":"A verzoeker relying on urgent necessity to start works on the Brussels public road without an execution permit; art. 2, 6° defines the verzoeker (French: impétrant) as any person who intends to carry out, carries out or has carried out a worksite, or for whose account a worksite will be, is or was carried out, so both the person executing the works (for example the contractor) and the person for whose account they are carried out. The execution declaration invoking urgency is filed by 'de aanvrager' (the declarant) at the latest on the first working day after the start (art. 49, 1°).","evidenceIds":["e1","e6","e7"]},"action":{"text":"Urgent necessity exists only where one of the listed risks is present and the worksite must be carried out without delay and without interruption.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"For risks to goods, the imminent stability, hygiene or safety risk must be confirmed by an emergency service, a recognised expert or the road manager.","evidenceIds":["e2"]},{"text":"For environmental risks, the urgent intervention must prevent the risk or a significant worsening of an infringement already committed.","evidenceIds":["e3"]}],"exceptions":[{"text":"Definitive repaving within five days after the end of the intervention does not count as an interruption, provided the work zone is provisionally restored meanwhile.","evidenceIds":["e4"]}],"timing":[{"text":"Five days for definitive repaving.","evidenceIds":["e4"]}],"limitations":["Archived Justel text of the Brussels ordinance of 3 May 2018 on works on the public road (SHA-256 4b17bfff…); Justel records no amendments and no text update. Entry into force: the Justel note under art. 95 and art. 49, § 1 of the implementing decree of 4 April 2019 (archived; proposition lk-13e180eb) put the ordinance in force on 1 October 2019, except Book II title 4 (coordination), the delegation to the Commission, art. 45, art. 62, the appeals book, art. 80, § 4, second paragraph, and part of art. 91, which take effect on a date still to be set; art. 2 is not among those exceptions. Later amendments were not verified.","The definition matters because urgent works are exempt from the execution permit (art. 11 § 2) but must still be declared, at the latest on the first working day after the start (art. 49). Under art. 51 (read, not quoted) the road manager may contest the urgency at the latest on the working day after the declaration is filed, order the worksite stopped and, where justified, the site restored, or act at the verzoeker's expense.","LR5 improvement 2026-12-16: after final review run-lr5-opus-w21-r1-fa (twin records lk-4417537f and lk-217578b3; verified by the orchestrator) found that translating verzoeker as 'applicant' hides that the verzoeker includes the person carrying out the worksite and the person for whose account it is carried out, the actor states the art. 2, 6° definition (e6) and quotes art. 49, 1° (e7) for the declarant. The formal review no longer binds the new digest and is cleared.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-96e78d38-489d-490d-8199-b74867bd441a

- inputSha256: `28f468d74a6f36aa1417a3fe8e1f92873414d0da684007a1d1167ca39fce2134`
- dependencyDigests: `{}`
- passages: brussels-public-road-works-ordinance-2018-recopy-2026-12/p-e0c237156d1c4842af08d0c8 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-824536317db737657474fcad (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-0b37f4f11e61ebaedc4d10b4 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-6c4b405c4040499ddbc00aee (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-b51de4c08855bebdeffe11ad (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-5d800fe704f720602f9ff44a (context), brussels-road-works-implementing-decree-2019-04-04/p-dd8a89de1a2e778e114add9f (context), brussels-road-works-implementing-decree-2019-04-04/p-3545b53a685f09a3a77e9b16 (cited), brussels-road-works-implementing-decree-2019-04-04/p-3a510a8eda572446286a27ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-96e78d38-489d-490d-8199-b74867bd441a","kind":"financial","title":"Brussels road works ordinance art. 81, § 9: all persons having the status of applicant (verzoeker) on the same worksite are jointly and severally liable for the payment of the administrative fines of art. 81, including fines for infringements they did not commit themselves","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-824536317db737657474fcad","quote":"Alle personen die de hoedanigheid hebben van verzoeker op eenzelfde bouwplaats dienen solidair in te staan voor de betaling van de boeten bedoeld in onderhavig artikel."},{"id":"e2","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-b51de4c08855bebdeffe11ad","quote":"6° Verzoeker : elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd ;"},{"id":"e3","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"L'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes"}],"actor":{"text":"Every person having the status of applicant (verzoeker) on the same road worksite: any person who intends to carry out, carries out or has carried out a worksite, or for whose account it is carried out (art. 2, 6°), for example both the client and the executing contractor.","evidenceIds":["e1","e2"]},"action":{"text":"Answer jointly and severally (solidair) for payment of the administrative fines imposed under art. 81 in respect of that worksite.","evidenceIds":["e1"]},"conditions":[{"text":"The person has the status of applicant on the worksite to which the fines relate.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Applies since 1 October 2019, when the ordinance entered into force (decree of 4 April 2019, art. 49, § 1); art. 81 is not among the provisions deferred to a later date.","evidenceIds":["e3"]}],"limitations":["Archived Justel text of the ordinance of 3 May 2018 (Dutch, SHA-256 4b17bfff…). Entry into force: art. 49, § 1 of the implementing decree of 4 April 2019 (archived, quoted) puts the ordinance in force on 1 October 2019, except Book II title 4 (coordination), the delegation to the Commission, art. 45, art. 62, the appeals book, art. 80, § 4, second paragraph, and part of art. 91, which take effect on a date still to be set (no such date is archived). The articles relied on here are not among those exceptions. Justel records no amendment of the ordinance in the archived copy; later amendments and the text in force on 16 December 2026 were not verified.","The text says 'Alle personen die de hoedanigheid hebben van verzoeker'; whether a subcontractor that does not itself carry out or order the worksite in its own name has that status was not established. Recourse between co-applicants and contractual allocation of fines are not addressed by the ordinance and stay unknown.","Context: art. 55 (read, not quoted) separately makes all applicants on the same worksite jointly liable for performing the Book III obligations; Book III does not apply to worksites exempt from both the execution permit and special execution conditions (art. 53), and on a coordinated worksite the Book III duties fall on the lead applicant (art. 54); the coordination title is not yet in force (decree art. 49, § 1). Art. 81, § 9 itself has no such scope limit and covers all art. 81 fines.","Check wording against the authentic Moniteur belge publication.","LR5 improvement 2026-12-16: split from lk-9fea7664-bb8f-4c6d-b47c-6c1d9e2381d6 after two blind Opus reviews (run-lr5-opus-w21-1dd8-a and -b) found joint liability a separate rule with a different actor; the art. 2, 6° definition and the art. 55 context (read) were added from the archived text.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-9fea7664-bb8f-4c6d-b47c-6c1d9e2381d6","evidenceIds":["e1"],"note":"Atomic successor holding the art. 81, § 9 joint liability for fines."}]}
```

## lk-abdc3c2d-b5f6-4435-a46c-6ceb5490cf18

- inputSha256: `31ce9763180f848ad9b4f221781538ba560fdbe7db25192c1b7d778e004950cd`
- dependencyDigests: `{}`
- passages: brussels-public-road-works-ordinance-2018-recopy-2026-12/p-246b6f50028dbb9fcf406175 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-3ae87e5cc3a63808568a17ee (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-2e84ba9eb92ad5172f43d09f (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-a936698f6d455e41fb029113 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-abdc3c2d-b5f6-4435-a46c-6ceb5490cf18","kind":"financial","title":"Brussels road works ordinance arts. 84-85: within available budget the Government may grant a flat-rate compensation to shops (fewer than ten full-time employees, turnover or balance sheet not above two million euro, direct sales or services to consumers in a building) located within or next to a level 2 site phase, i.e. a phase of a coordinated site that interrupts car or public transport traffic in at least one direction for at least 29 consecutive calendar days; a new request for the same site is possible 180 days after the previous one","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-3ae87e5cc3a63808568a17ee","quote":"Binnen de limieten van de beschikbare budgettaire kredieten, kan de Regering een forfaitaire schadevergoeding toekennen aan de handelszaken die gelegen zijn binnen het terrein of die gelegen zijn aan het terrein van een werffase van niveau 2, gedefinieerd in artikel 85."},{"id":"e2","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-3ae87e5cc3a63808568a17ee","quote":"Met \" handelszaak \" wordt elke onderneming bedoeld die, op het moment van de aanvraag, minder dan tien voltijdse werknemers in dienst heeft met uitzondering van de uitzendkrachten en de studenten, en waarvan het jaarlijkse omzetcijfer of de jaarlijkse financiële balans twee miljoen euro niet overschrijdt."},{"id":"e3","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-3ae87e5cc3a63808568a17ee","quote":"De handelszaken hebben als hoofdactiviteit de directe verkoop van producten of het aanbieden van diensten aan consumenten of aan kleine gebruikers, waarbij een direct en persoonlijk contact met de klanten plaatsvindt, in normale omstandigheden, binnen een gebouw."},{"id":"e4","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-3ae87e5cc3a63808568a17ee","quote":"De handelszaken kunnen, voor eenzelfde werf, een nieuwe aanvraag indienen honderdtachtig dagen na ontvangstdatum van hun voorgaande aanvraag tot schadevergoeding."},{"id":"e5","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-2e84ba9eb92ad5172f43d09f","quote":"De gecoördineerde werven met minstens een fase die het autoverkeer of het verkeer van het openbaar vervoer in minstens een rijrichting onderbreken gedurende minstens negenentwintig opeenvolgende kalenderdagen zijn werven van niveau 2 voor de betreffende fase(s)."},{"id":"e6","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-2e84ba9eb92ad5172f43d09f","quote":"De uitvoeringsvergunning van de werf of de gewijzigde vergunning preciseert, in voorkomende gevallen, welke fase(s) van de werf behoort (behoren) tot één van de categorieën, beschreven in de voorgaande leden."},{"id":"e7","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-3ae87e5cc3a63808568a17ee","quote":"De overheidsbedrijven, de ondernemingen die opdrachten van algemeen belang vervullen, de ondernemingen waarvan het sociaal oogmerk geen economisch en commercieel karakter heeft en de ondernemingen waarvan de overheidsfinanciering het vastgestelde percentage door de overheid overschrijdt, zijn geen handelszaken in de zin van huidig boek."}],"actor":{"text":"Brussels Government (grantor) and small shops located within or adjacent to a level 2 site phase (claimants).","evidenceIds":["e1","e2"]},"action":{"text":"May grant a flat-rate compensation to the shops, within available budget.","evidenceIds":["e1"]},"conditions":[{"text":"The business has fewer than ten full-time employees (excluding temporary agency workers and students) at the time of the request, and annual turnover or balance sheet does not exceed two million euro.","evidenceIds":["e2"]},{"text":"Its main activity is direct sale of products or services to consumers or small users with direct personal customer contact, normally inside a building.","evidenceIds":["e3"]},{"text":"The shop is located within or adjacent to the site area of a level 2 phase: a coordinated site phase that interrupts car or public transport traffic in at least one direction for at least 29 consecutive calendar days; the execution permit states which phases are level 1 or 2.","evidenceIds":["e1","e5","e6"]}],"exceptions":[{"text":"Public enterprises, undertakings carrying out tasks of general interest, undertakings whose social purpose is not economic and commercial, and undertakings whose public funding exceeds the percentage set by the Government are not shops for this book.","evidenceIds":["e7"]}],"timing":[{"text":"A shop may file a new request for the same site 180 days after the date of receipt of its previous request.","evidenceIds":["e4"]}],"limitations":["Archived Justel consolidation (Dutch text) of the Brussels ordinance of 3 May 2018 on road works sites (bouwplaatsen op de openbare weg; SHA-256 4b17bfff…). The archive shows general entry into force on 1 October 2019 with listed exceptions; amendments after the archive date and the text in force on 9 December 2026 were not verified.","Relevance for a contractor is indirect: the permit's level classification of phases (stated in the execution permit) can lead to compensation claims by neighbouring shops; the ordinance does not make the contractor pay. Amount, procedure, deadlines and excluded sectors are set by the Government (art. 84 §§ 1-3); the Government decree of 14 February 2019 named in the art. 95 note is not among the archived sources and was not read. Art. 84 § 4 (art. 9 on the IT system does not apply to this book) is not quoted.","Arts. 84-86 entered into force on 25 March 2019 according to the art. 95 note; later changes were not verified.","Check wording against the authentic Moniteur belge publication or the French text.","Level 2 is defined for coordinated sites; the coordination title of the ordinance (Book II, title 4) was not yet in force under the art. 95 note, and how arts. 84-85 work in the meantime was not established.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-b162e4bb-54e8-4ad8-b5bd-fd44804caffa

- inputSha256: `b2358442e48a55e60236c74998a0ae85ae29a07b52831cf6907adf9a417cba8b`
- dependencyDigests: `{}`
- passages: brussels-public-road-works-ordinance-2018-recopy-2026-12/p-e222a4989fd1fb2f7ea6eb3b (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-1829bda9a5011e4a2698e38e (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-800f1cb54dca683821dc13f1 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-061f7c0b10babe544393453f (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-6c4b405c4040499ddbc00aee (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-b51de4c08855bebdeffe11ad (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-5d800fe704f720602f9ff44a (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-0cffdbec3f23f698ee8e3028 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-e0feb4e2c164e7e1facb1785 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-cb3c02aa292529715ed5aeb0 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-4badd7aecc225654b2b96b1e (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-7d8a34fd5ad3e97b6db051e5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b162e4bb-54e8-4ad8-b5bd-fd44804caffa","kind":"obligation","title":"Brussels ordinance of 3 May 2018 on works on the public road, art. 69 (Book III, which art. 53 disapplies to worksites exempt from both the execution permit and special execution conditions): if the verzoeker (anyone who carries out the worksite or for whose account it is carried out, art. 2, 6°) fails to comply with the road manager's order within five working days of its entry in the information system, the road manager may carry out the necessary acts and works at the verzoeker's expense and risk, and from that notification the verzoeker may no longer intervene in the worksite nor rely on its permit or special conditions","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-1829bda9a5011e4a2698e38e","quote":"Zo hij in gebreke blijft zich te schikken naar het bevel van de bestuurder zoals bedoeld in artikel 68 binnen vijf werkdagen vanaf de invoering in het informaticasysteem, dan mag de bestuurder, ten laste evenals op kosten en risico van de verzoeker, de handelingen en werkzaamheden uitvoeren die noodzakelijk zijn om de bouwplaats in overeenstemming te brengen met dit Boek, de uitvoeringsvergunning of de bijzondere uitvoeringsvoorwaarden van die bouwplaats."},{"id":"e2","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-1829bda9a5011e4a2698e38e","quote":"Vanaf deze kennisgeving, mag de verzoeker niet langer, behoudens andersluidende beslissing van de bestuurder, tussenkomen in de uitvoering van de bouwplaats die het voorwerp is van deze maatregelen en mag hij zich niet meer beroepen op de gunst van de uitvoeringsvergunning of van de bijzondere uitvoeringsvoorwaarden die in voorkomend geval aan hem werden meegedeeld."},{"id":"e3","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-1829bda9a5011e4a2698e38e","quote":"De beslissing van de bestuurder om gebruik te maken van de maatregelen van ambtswege wordt met behulp van een informaticasysteem meegedeeld aan de verzoeker."},{"id":"e4","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-e222a4989fd1fb2f7ea6eb3b","quote":"De verzoeker blijft in gebreke wanneer :\n1° hij, op welke wijze ook, de verplichtingen negeert die te zijnen laste worden gelegd door dit Boek, door de uitvoeringsvergunning voor de bouwplaats die hij uitvoert of door de aan hem opgelegde bijzondere uitvoeringsvoorwaarden ;\n2° hij, zonder gewettigde reden, de uitvoering van de bouwplaats gedurende langer dan vijf werkdagen onderbreekt.\nDe bestuurder geeft aan de verzoeker het bevel om zijn tekortkoming te verhelpen."},{"id":"e5","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-b51de4c08855bebdeffe11ad","quote":"6° Verzoeker : elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd ;"},{"id":"e6","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-e0feb4e2c164e7e1facb1785","quote":"- zijn de verplichtingen die dit Boek aan de verzoeker oplegt, in geval van gecoördineerde bouwplaats, ten laste van de leidende verzoeker ;"},{"id":"e7","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-cb3c02aa292529715ed5aeb0","quote":"Art. 55. Alle personen die de hoedanigheid hebben van verzoeker op eenzelfde bouwplaats zijn solidair aansprakelijk voor de uitvoering van de verplichtingen zoals bedoeld in dit Boek."},{"id":"e8","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-0cffdbec3f23f698ee8e3028","quote":"Art. 53. Behoudens andersluidende vermelding zijn de bepalingen van dit Boek niet toepasselijk op de bouwplaatsen die zijn vrijgesteld van uitvoeringsvergunning en van bijzondere uitvoeringsvoorwaarden."}],"actor":{"text":"The verzoeker of a worksite on the Brussels public road that has received an order from the road manager under art. 68. Art. 2, 6° defines the verzoeker (French: impétrant) as any person who intends to carry out, carries out or has carried out a worksite, or for whose account a worksite will be, is or was carried out, so both the person executing the works (for example the contractor) and the person for whose account they are carried out. For a coordinated worksite the Book III duties fall on the lead verzoeker (art. 54); all persons who are verzoeker on the same site are jointly liable for the Book III duties (art. 55). Arts. 68 and 69 are in Book III; under art. 53 Book III does not apply, unless otherwise stated, to worksites exempt from both the execution permit and special execution conditions, and neither article states otherwise.","evidenceIds":["e1","e4","e5","e6","e7","e8"]},"action":{"text":"Comply with the road manager's order within five working days; otherwise the road manager may carry out the works ex officio at the verzoeker's expense and risk.","evidenceIds":["e1"]},"conditions":[{"text":"The order follows a default under art. 68: the verzoeker ignores duties under Book III, the execution permit or the special execution conditions, or interrupts the worksite for more than five working days without legitimate reason; the road manager then orders the verzoeker to remedy it.","evidenceIds":["e4"]},{"text":"The decision to act ex officio is communicated through the information system.","evidenceIds":["e3"]}],"exceptions":[{"text":"The road manager may decide otherwise about the verzoeker's further intervention.","evidenceIds":["e2"]},{"text":"Not applicable to worksites exempt from both the execution permit and special execution conditions: art. 53 disapplies Book III to them 'behoudens andersluidende vermelding', and arts. 68 and 69 contain no such statement.","evidenceIds":["e8","e1","e4"]}],"timing":[{"text":"Five working days from the entry of the order in the information system.","evidenceIds":["e1"]}],"limitations":["Archived Justel text of the Brussels ordinance of 3 May 2018 on works on the public road (SHA-256 4b17bfff…); Justel records no amendments and no text update. Entry into force: the Justel note under art. 95 and art. 49, § 1 of the implementing decree of 4 April 2019 (archived; proposition lk-13e180eb) put the ordinance in force on 1 October 2019, except Book II title 4 (coordination), the delegation to the Commission, art. 45, art. 62, the appeals book, art. 80, § 4, second paragraph, and part of art. 91, which take effect on a date still to be set; arts. 68 to 70 are not among those exceptions. Later amendments were not verified.","Art. 70 leaves the term and manner of reimbursing the costs to the Government, without prejudice to the bank guarantee of art. 58; art. 42 of the implementing decree of 4 April 2019 sets 30 working days and a flat 15% increase (proposition lk-adc7b0c5).","LR5 improvement 2026-12-16: after final review run-lr5-opus-w21-r1-fa (twin records lk-4417537f and lk-217578b3; verified by the orchestrator) found that translating verzoeker as 'applicant' hides that the duty also binds the person carrying out the worksite (e.g. the contractor) and the person for whose account it is carried out, the title, actor, action, condition and exception now use verzoeker with the art. 2, 6° definition quoted (e5), and art. 54 (lead verzoeker, e6) and art. 55 (joint liability, e7) are quoted. The lead verzoeker is designated under art. 29, in the deferred Book II, title 4. The formal review no longer binds the new digest and is cleared.","LR5 improvement 2026-12-16 (run-lr5-opus-w21-fz-fix): after final reviews run-lr5-opus-w21-r3-fa (f1 MAJOR) and run-lr5-opus-w21-r3-fb (f1 MINOR) found the Book III scope rule missing, art. 53 (p-94b97f2d540930087f62017f) was re-read and quoted (e8) and is stated in the title, actor and a new exception; which worksites are exempt from the execution permit and from special execution conditions is set elsewhere (ordinance art. 11 and the Government's exemptions) and not restated here. The formal review no longer binds the new digest.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-c7aee0b2-97d1-49fe-92e6-287a802de3d3

- inputSha256: `b3d0295e3416ddd1f0487b74945c802a8bec090255114f020c554b45486283d0`
- dependencyDigests: `{}`
- passages: brussels-public-road-works-ordinance-2018-recopy-2026-12/p-968599d4067afd17a1bbc772 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-3503367ea3268a9dace117aa (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-84502703e220f1c11792389c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c7aee0b2-97d1-49fe-92e6-287a802de3d3","kind":"obligation","title":"Brussels road works ordinance art. 88: a writ of execution (bevelschrift) is issued by the official designated by the Government or by the municipal collector for non-payment of the amounts due under art. 10, the administrative fines of art. 81 and the file fees of art. 87, or for non-reimbursement of the costs of ex officio measures under art. 69; it is served by registered post or registered electronic mail","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-3503367ea3268a9dace117aa","quote":"Een bevelschrift wordt uitgevaardigd, ofwel door de ambtenaar die daartoe werd aangesteld door de Regering, ofwel door de gemeentelijke ontvanger, in geval van :"},{"id":"e2","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-3503367ea3268a9dace117aa","quote":"niet-betaling van de in artikel 10 verschuldigde bedragen, de in artikel 81 bedoelde administratieve boeten en de in artikel 87 bedoelde dossierrechten ;"},{"id":"e3","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-3503367ea3268a9dace117aa","quote":"niet-terugbetaling van de uitgaven voortvloeiend uit de toepassing van de in artikel 69 bedoelde procedurele maatregelen."},{"id":"e4","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-3503367ea3268a9dace117aa","quote":"Het bevelschrift wordt meegedeeld bij een ter post of via elektronische weg verstuurde aangetekende zending."},{"id":"e5","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-3503367ea3268a9dace117aa","quote":"De ambtenaar die overeenkomstig § 1 door de Regering wordt aangesteld moet het uitgevaardigde bevelschrift ook viseren en uitvoerbaar verklaren."}],"actor":{"text":"The official designated by the Brussels Government or the municipal collector (issuer), against the debtor of the amounts.","evidenceIds":["e1"]},"action":{"text":"Issue a writ of execution for unpaid amounts and serve it on the debtor.","evidenceIds":["e1","e4"]},"conditions":[{"text":"Non-payment of amounts due under art. 10, administrative fines under art. 81 or file fees under art. 87.","evidenceIds":["e2"]},{"text":"Or non-reimbursement of expenses resulting from the ex officio measures of art. 69.","evidenceIds":["e3"]},{"text":"The writ issued by the Government's official must also be endorsed and declared enforceable by that official.","evidenceIds":["e5"]}],"limitations":["Archived Justel consolidation (Dutch text) of the Brussels ordinance of 3 May 2018 on road works sites (bouwplaatsen op de openbare weg; SHA-256 4b17bfff…). The archive shows general entry into force on 1 October 2019 with listed exceptions; amendments after the archive date and the text in force on 9 December 2026 were not verified.","Art. 10 (the yearly variable levy on institutional applicants for the IT system) and art. 69 (ex officio measures at the applicant's cost; lk-b162e4bb) are outside this batch. Art. 42 of the archived implementing decree of 4 April 2019 gives the applicant 30 working days to reimburse those costs and adds a flat 15 % if he does not (lk-adc7b0c5). The Dutch text of art. 88 calls the art. 69 measures 'procedurele maatregelen'. Remedies against a writ were not analysed.","Check wording against the authentic Moniteur belge publication or the French text.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-c94d42de-72bc-4b97-8133-5944be01247d

- inputSha256: `0e78d7f7c9797388a1c60547b9354be460c34c5e3cbe448e40b94f6918e2e7af`
- dependencyDigests: `{}`
- passages: brussels-public-road-works-ordinance-2018-recopy-2026-12/p-61304d5982032b95b02c3d93 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-8316f83e0704611da62bc454 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-e0c237156d1c4842af08d0c8 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-48c52cb02a0ad50d49ef815a (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-bf1e836742e6b8e9d9425bc1 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-c2d00bf3583fe2d48b68c72c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c94d42de-72bc-4b97-8133-5944be01247d","kind":"deadline","title":"Brussels road works ordinance art. 80 § 3: on an infringement of the ordinance, the police or the designated supervising officials may give the offender a warning with a deadline to end the infringement (an oral warning must be confirmed within five days by registered letter or against receipt) or draw up an official report, valid until proven otherwise, which must be served on the offender by registered letter or against receipt within ten working days after it was drawn up or after the warning deadline expires, on pain of nullity","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-8316f83e0704611da62bc454","quote":"In geval van overtreding op deze ordonnantie, kunnen de politiediensten en de ambtenaren en personeelsleden bedoeld in § 1 :"},{"id":"e2","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-8316f83e0704611da62bc454","quote":"een verwittiging geven aan de overtreder en een termijn vastleggen, bedoeld om hem de tijd te geven de vastgestelde overtreding te beëindigen ; indien de verwittiging mondeling wordt gegeven, moeten zij deze, binnen vijf dagen, bevestigen bij aangetekende zending of tegen ontvangstbewijs ;"},{"id":"e3","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-8316f83e0704611da62bc454","quote":"een rechtsgeldig proces-verbaal opstellen tot het tegendeel is bewezen ; dit proces-verbaal wordt aan de overtreder bezorgd, op straffe van nietigheid, bij aangetekende zending of tegen ontvangstbewijs en dit binnen tien werkdagen volgend op de dag waarop het werd opgesteld of op de vervaldag van de in 1° bedoelde termijn."},{"id":"e4","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-bf1e836742e6b8e9d9425bc1","quote":"Art. 4. Bij gebrek aan andersluidende bepaling, worden de door de huidige ordonnantie voorziene termijnen berekend in werkdagen, te rekenen vanaf de validering, in het informaticasysteem, van de betrokken stap in de procedure."}],"actor":{"text":"The police services and the supervising officials and staff designated under art. 80 § 1; the offender (overtreder) receives the warning or official report.","evidenceIds":["e1"]},"action":{"text":"On an infringement either give the offender a warning with a deadline to end it, confirming an oral warning in writing, or draw up an official report and serve it on the offender.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"An infringement of the ordinance has been found.","evidenceIds":["e1"]}],"timing":[{"text":"An oral warning must be confirmed within five days by registered letter or against receipt (whether these are working days under art. 4 is not settled).","evidenceIds":["e2","e4"]},{"text":"The official report must be served by registered letter or against receipt within ten working days following the day it was drawn up or following the expiry of the warning deadline, on pain of nullity.","evidenceIds":["e3"]}],"limitations":["Archived Justel consolidation (Dutch text) of the Brussels ordinance of 3 May 2018 on road works sites (bouwplaatsen op de openbare weg; SHA-256 4b17bfff…) and archived French Justel text of the implementing decree of the Brussels Government of 4 April 2019 (SHA-256 a66d566b…). Amendments after the archive date and the text in force on 16 December 2026 were not verified.","Entry into force: art. 49, § 1 of the archived implementing decree of 4 April 2019 puts the ordinance in force on 1 October 2019 except for listed provisions (Book II title 4 on coordination, the delegation subsection, arts. 45 and 62, Book VI on appeals, art. 80, § 4, second paragraph, and part of art. 91); art. 80, § 3 is not among them.","Art. 4 computes the ordinance's deadlines in working days, from validation of the relevant step in the IT system, unless otherwise provided. § 3, 1° says 'binnen vijf dagen' while § 3, 2° says 'tien werkdagen'; whether the five days are calendar days (a derogation from art. 4) or working days is not settled by the text, so the five-day period is stated as written.","Who the 'offender' is on a site with several applicants, contractors and subcontractors is not settled by this article; art. 81 § 9 makes all applicants on the same site jointly liable for payment of the fines. The fine itself is imposed by the sanctioning official under art. 82 (separate records).","LR5 improvement 2026-12-16: split from lk-378bea2c-8636-49cf-9c7a-1d557e743d79, which two blind Opus initial reviews (run-lr5-opus-w21-f64c-a and -b, package lp-f64cc47fcd1d3a09e15da830, 16 December 2026) found joined independently amendable rules with different actors, triggers or consequences; this record states art. 80, § 3 (warning or official report on an infringement and their deadlines) only, re-read in the archived text.","Check wording against the authentic Moniteur belge publication or the other language version.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-378bea2c-8636-49cf-9c7a-1d557e743d79","evidenceIds":["e1","e2","e3"],"note":"Atomic successor: art. 80, § 3 (warning with deadline, five-day written confirmation, official report served within ten working days on pain of nullity)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-61304d5982032b95b02c3d93 (context by lk-6523ef63-427f-469d-b7e9-170350d87712, lk-c94d42de-72bc-4b97-8133-5944be01247d)

```text
Art. 79. De beslissing van de Regering of van de door haar afgevaardigde persoon wordt meegedeeld aan de partijen binnen zestig werkdagen volgend op de indiening van het beroep. Worden de partijen gehoord, dan wordt de termijn verlengd met vijftien werkdagen.
Bij gebrek aan mededeling van de beslissing binnen deze termijn, wordt de oorspronkelijke beslissing, ook stilzwijgend, beschouwd als bevestigd.
Indien de Regering of de door haar afgevaardigde persoon de uitvoeringsvergunning afgeeft, bevat deze beslissing, in voorkomend geval, de in artikel 42 bedoelde vermeldingen.
BOEK VII. - DE SANCTIES
Opsporing en vaststelling van overtredingen
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-8316f83e0704611da62bc454 (cited by lk-6523ef63-427f-469d-b7e9-170350d87712, lk-859c8e04-daa9-4066-840d-4581c9e2c211, lk-c94d42de-72bc-4b97-8133-5944be01247d)

```text
Art. 80. § 1. Onverminderd de bevoegdheden van de politiediensten, stelt de Regering de ambtenaren en gewestelijke personeelsleden aan die bevoegd zijn om toezicht te houden op de uitvoering van onderhavige ordonnantie. Het college van burgemeester en schepenen doet hetzelfde met de gemeentelijke ambtenaren en personeelsleden.
De ambtenaren en personeelsleden waarvan sprake in het eerste lid, hebben de hoedanigheid van agenten of officieren van de gerechtelijke politie en dienen een eed af te leggen, conform de van kracht zijnde wetten en verordeningen.
§ 2. De ambtenaren en personeelsleden bedoeld in § 1 kunnen, in de uitoefening van hun opdracht :
1° op ieder uur van de dag en de nacht, het terrein betreden, op voorwaarde dat het geen woonplaats is in de betekenis van artikel 15 van de Grondwet ;
2° de politiediensten oproepen om hen bij te staan ;
3° zich laten vergezellen door experten ;
4° overgaan tot ieder onderzoek, iedere controle, iedere ondervraging en alle informatie verzamelen, en meer in het bijzonder :
a) iedere persoon ondervragen ;
b) ieder document of ieder stuk opsporen, raadplegen of opvragen zonder verplaatsing ;
c) foto's of andere kopieën nemen van de gevraagde documenten, of ze meenemen tegen ontvangstbewijs.
§ 3. In geval van overtreding op deze ordonnantie, kunnen de politiediensten en de ambtenaren en personeelsleden bedoeld in § 1 :
1° een verwittiging geven aan de overtreder en een termijn vastleggen, bedoeld om hem de tijd te geven de vastgestelde overtreding te beëindigen ; indien de verwittiging mondeling wordt gegeven, moeten zij deze, binnen vijf dagen, bevestigen bij aangetekende zending of tegen ontvangstbewijs ;
2° een rechtsgeldig proces-verbaal opstellen tot het tegendeel is bewezen ; dit proces-verbaal wordt aan de overtreder bezorgd, op straffe van nietigheid, bij aangetekende zending of tegen ontvangstbewijs en dit binnen tien werkdagen volgend op de dag waarop het werd opgesteld of op de vervaldag van de in 1° bedoelde termijn.
§ 4. De politiediensten, de ambtenaar of het personeelslid bedoeld in § 1 voert/voeren in het computersysteem de waarschuwingen in die worden bedoeld in § 3, 1°, alsook de processen-verbaal bedoeld in § 3, 2°.
Het computersysteem verwittigt de bestuurder en de Commissie van deze gegevensinvoer en van het feit dat zij toegang hebben tot het ingevoerde document.
Overtredingen en sancties
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-e0c237156d1c4842af08d0c8 (cited by lk-6523ef63-427f-469d-b7e9-170350d87712, lk-859c8e04-daa9-4066-840d-4581c9e2c211, lk-96e78d38-489d-490d-8199-b74867bd441a, lk-c94d42de-72bc-4b97-8133-5944be01247d)

```text
Art. 81. § 1. Is beboetbaar met een administratieve boete van 250 euro tot 25.000 euro :
1° eenieder die :
a) een bouwplaats opstart zonder uitvoeringsvergunning ;
b) op welke wijze ook, de voorschriften van artikel 68, eerste en tweede lid, alsook de bevelen van de bestuurder bedoeld in de artikelen 51, 63, § 2, en 68, negeert ;
2° de institutionele verzoeker die een gecoördineerde bouwplaats start op een plaats waar een verbod op gecoördineerde bouwplaatsuitvoering van kracht is, zoals bedoeld in artikel 67, § 1.
§ 2. Is beboetbaar met een administratieve boete van 100 euro tot 18.750 euro, eenieder die :
1° een bouwplaats vrijgesteld van uitvoeringsvergunning opstart, zonder de verklaring van uitvoering van de bouwplaats te hebben bezorgd zoals bedoeld in artikel 47 ;
2° een bouwplaats vrijgesteld van uitvoeringsvergunning opstart, zonder de aangiftetermijn te hebben gerespecteerd zoals bedoeld in artikel 49 ;
3° op welke wijze dan ook de voorschriften negeert die bedoeld zijn in artikel 63, § 1, of elk ander voorschrift dat deel uitmaakt van een uitvoeringsvergunning of van bijzondere uitvoeringsvoorwaarden ;
4° op welke wijze dan ook de werfuren negeert die bedoeld zijn in artikel 64, § 1 ;
5° zich niet houdt aan de voorschriften als bedoeld in artikel 65, § 1.
§ 3. Is beboetbaar met een administratieve boete van 100 euro tot 12.500 euro, eenieder die :
1° een bouwplaats opstart zonder de weggebruikers en omwonenden op de hoogte te hebben gebracht in overeenstemming met artikel 57 ;
2° een bouwplaats gedekt door een uitvoeringsvergunning opstart, zonder evenwel het bericht van de opstarting van de bouwplaats te hebben ingediend conform artikel 56 ;
3° afziet van de uitvoering van een bouwplaats die wordt gedekt door een uitvoeringsvergunning, zonder evenwel de kennisgeving van verzaking van de bouwplaats te hebben ingediend conform artikel 56 ;
4° de realtime informatieverplichtingen niet naleeft zoals wordt bepaald door artikel 59 ;
5° zijn informatieverplichtingen verzaakt die hem ten deel vallen krachtens onderhavige ordonnantie en wel op een dusdanige wijze dat de maatschappijen voor openbaar vervoer, het Gewestelijk Agentschap voor Netheid en/of de Dienst voor Brandbestrijding en Dringende Medische Hulp hun verplaatsingen moeten reorganiseren aan of in de omgeving van het terrein van de betrokken bouwplaats.
§ 4. Is beboetbaar met een administratieve boete van 100 euro tot 6.250 euro, hij die een bouwplaats uitvoert zonder de kopie van de uitvoeringsvergunning of de bouwplaatsaangifte te kunnen voorleggen, in voorkomend geval aangevuld met de bijzondere opgelegde uitvoeringsvoorwaarden, alsook het bericht van de opstart van de bouwplaats conform artikel 61.
§ 5. Is beboetbaar met een administratieve boete waarvan het bedrag gelijk is aan het dubbele van het bedrag van de bankwaarborg, eenieder die een bouwplaats start, zonder de bankwaarborg te hebben gesteld zoals bepaald door artikel 58.
§ 6. In geval van een combinatie van meerdere in §§ 1 tot 4 bedoelde overtredingen, worden de bedragen van de administratieve boetes samengeteld, zonder dat ze echter het bedrag van 50.000 euro mogen overschrijden.
```

### brussels-road-works-implementing-decree-2019-04-04 p-dd8a89de1a2e778e114add9f (context by lk-6523ef63-427f-469d-b7e9-170350d87712, lk-96e78d38-489d-490d-8199-b74867bd441a)

```text
Art. 48. Disposition transitoire
Les dossiers de demande d'autorisation d'exécution de chantier qui ont fait l'objet d'un accusé de réception de dossier complet conformément à l'article 36 de l'ordonnance du 3 juillet 2008 relative aux chantiers en voirie sont instruits conformément aux dispositions de l'arrêté du Gouvernement de la Région de Bruxelles-Capitale du 30 janvier 2014 relatif à la coordination des chantiers en voirie exécutant le Livre II, Titre 4, CHAPITRE 1er et CHAPITRE 2, section 1re et section 2 de cette ordonnance. Pour le surplus, les dispositions du présent arrêté leur sont applicables.
```

### brussels-road-works-implementing-decree-2019-04-04 p-3545b53a685f09a3a77e9b16 (cited by lk-6523ef63-427f-469d-b7e9-170350d87712, lk-96e78d38-489d-490d-8199-b74867bd441a)

```text
Art. 49. Entrée en vigueur
§ 1er. L'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes, qui entreront en vigueur à une date à déterminer ultérieurement :
1° Dans le livre II, le titre 4, relatif à la coordination des chantiers;
2° Dans le livre II, titre 5, chapitre 1er, section 1re, la sous-section 4, relative à la possibilité de délégation à la Commission;
3° L'article 45, relatif à la demande d'autorisation modificative introduite par un impétrant non coordonné;
4° L'article 62, relatif à l'identification du matériel;
5° Le livre VI, relatif aux recours;
6° L'article 80, § 4, alinéa 2; relatif à l'avertissement de l'administrateur et de la Commission lors du chargement dans le système informatique d'un avertissement ou d'un procès-verbal;
7° L'article 91 en ce qu'il abroge, dans l'ordonnance du 3 juillet 2008 relative aux chantiers en voirie :
a) le titre 3, relatif à la coordination des chantiers;
b) le livre V relatif aux recours.
§ 2. Le présent arrêté entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes :
1° Dans l'article 39, § 1er, le point 1° et le point 2°, a), entrent en vigueur le 1er décembre 2020;
2° Les dispositions suivantes entreront en vigueur à une date à déterminer ultérieurement :
a) L'article 8, relatif aux autres décisions à charger dans le système informatique;
b) Dans le livre II, le titre 4, relatif à la coordination des chantiers;
c) L'article 33, relatif à l'identification du matériel;
d) L'article 46, § 2, 2°.
```

### brussels-road-works-implementing-decree-2019-04-04 p-3a510a8eda572446286a27ed (context by lk-6523ef63-427f-469d-b7e9-170350d87712, lk-96e78d38-489d-490d-8199-b74867bd441a)

```text
Art. 50. Le Ministre ayant la Mobilité dans ses attributions est chargé de l'exécution du présent arrêté.
ANNEXES.
Art. N.
(Image non reprise pour des raisons techniques, voir M.B. du 29-04-2019, p. 41263)
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-bf1e836742e6b8e9d9425bc1 (cited by lk-80d6c81f-d584-438c-a4cd-d261a8c26cbb, lk-c94d42de-72bc-4b97-8133-5944be01247d)

```text
Art. 4. Bij gebrek aan andersluidende bepaling, worden de door de huidige ordonnantie voorziene termijnen berekend in werkdagen, te rekenen vanaf de validering, in het informaticasysteem, van de betrokken stap in de procedure.
TITEL 3. - De Coördinatiecommissie van de bouwplaatsen
Opdrachten
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-c2d00bf3583fe2d48b68c72c (cited by lk-80d6c81f-d584-438c-a4cd-d261a8c26cbb, lk-c94d42de-72bc-4b97-8133-5944be01247d)

```text
Art. 5. § 1. Er wordt een Coördinatiecommissie van de bouwplaatsen in het leven geroepen, hierna genoemd de Commissie, die als opdracht heeft :
1° om het register van de institutionele verzoekers bij te houden en ter beschikking te stellen van deze personen en van de bestuurders ;
2° om een advies uit te brengen over de aanvragen voor uitvoeringsvergunningen of wijzigingsvergunning in de gevallen beoogd in artikel 32 ;
3° om toe te zien op de invoering, de werking, de update van het informaticasysteem en op de communicatie over het gebruik van deze tool ;
4° om de in Boek V bedoelde verzoening te organiseren via het Verzoeningscomité ;
5° om, op eigen initiatief of op verzoek hetzij van de Regering, hetzij van een gemeente van het Brussels Hoofdstedelijk Gewest :
- een advies uit te brengen over de aanvragen voor uitvoeringsvergunningen of wijzigingsvergunning in de gevallen die niet voorzien zijn in artikel 32 ;
- opmerkingen te formuleren en suggesties of algemene voorstellen te doen met betrekking tot iedere vraag over de bouwplaatsen ;
6° om hypercoördinatiezones voor te stellen en de supervisie over de hypercoördinatieprocedure te verzekeren overeenkomstig Boek II, Titel 2 ;
7° om de aanvragen voor het opheffen van het verbod bedoeld in artikel 67, § 1, te behandelen ;
8° om een jaarverslag over de activiteiten op te stellen ;
9° om de eindejaarsperiode vast te leggen gedurende welke, behalve de uitzonderingen bepaald door de Regering, de bouwplaatsen die onderworpen zijn aan de uitvoeringsvergunning niet mogen beginnen of mogen geschorst worden overeenkomstig de door de Regering bepaalde modaliteiten ;
10° de strategische kruispunten te bepalen waar de aanwezigheid van politie gewenst is om de verkeersvlotheid te waarborgen in geval van een bouwplaats die hinder veroorzaakt, en die informatie door te spelen aan de politiezones in kwestie.
§ 2. De vergaderingen van de Commissie zijn openbaar, behalve als deze bij wijze van uitzondering en op gemotiveerde wijze beslist om met gesloten deuren te werken. Het tijdschema en de agenda van de Commissie worden bekendgemaakt op de website van de Commissie.
De Regering kan de vertrouwelijkheidsregels die de Commissie in de uitoefening van haar opdrachten moet naleven, bepalen.
Samenstelling
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-4ff2e96a6c9dd54c6e6d7633 (context by lk-80d6c81f-d584-438c-a4cd-d261a8c26cbb)

```text
Art. 6. § 1. De Commissie bestaat uit de volgende effectieve leden, benoemd door de Regering :
1° Leden die het Gewest vertegenwoordigen :
a) vier leden worden voorgedragen door de minister die bevoegd is voor Openbare Werken ;
b) een lid wordt voorgedragen door de minister die bevoegd is voor Mobiliteit ;
c) een lid wordt voorgedragen door de minister die bevoegd is voor Ruimtelijke Ordening ;
d) een lid wordt voorgedragen door de minister die bevoegd is voor Leefmilieu ;
e) een lid wordt voorgedragen door de minister belast met het toezicht op de gemeenten ;
f) een lid wordt voorgedragen door de minister die bevoegd is voor Economie ;
2° Een lid dat de MIVB vertegenwoordigt en dat wordt voorgedragen door de minister die bevoegd is voor Mobiliteit ;
3° Een lid dat het Gewestelijk Agentschap voor Netheid vertegenwoordigt en dat wordt voorgedragen door de minister die bevoegd is voor verwijdering en verwerking van zwerfvuil ;
4° Zes leden die de gemeenten van het Brussels Hoofdstedelijk Gewest vertegenwoordigen en die worden voorgedragen door Brulocalis ; deze zes leden zijn afkomstig uit gemeenten die behoren tot de verschillende politiezones ;
5° Zes leden die de politiezones van het Brussels Hoofdstedelijk Gewest vertegenwoordigen ; elke politieraad stelt een lid voor ;
6° Twee leden die de Raad van de Netwerkbeheerders van Brussel vertegenwoordigen, met uitzondering van de MIVB, en die worden voorgedragen door de Raad.
De plaatsvervangers van de effectieve leden beoogd in het eerste lid worden ook benoemd overeenkomstig de principes die worden bekrachtigd in het eerste lid.
§ 2. De leden van de Commissie die het Gewest vertegenwoordigen worden door de Regering aangewezen bij elke volledige hernieuwing van het Brussels Hoofdstedelijk Parlement en uiterlijk op 1 januari na de installatie daarvan.
De leden van de Commissie die de gemeenten vertegenwoordigen worden aangewezen bij elke volledige hernieuwing van de gemeenteraden en uiterlijk op 1 januari na de installatie daarvan. Gedurende de zes jaar van de gemeentelijke zittingsperiode, kunnen ze om de twee jaar voor de helft worden vernieuwd.
De leden van de Commissie die de politiezones vertegenwoordigen worden aangewezen bij elke volledige hernieuwing van de politieraden en uiterlijk op 1 januari na de installatie daarvan.
Als de termijnen bedoeld in deze paragraaf niet kunnen worden nageleefd bij gebrek aan voorstel van nieuwe leden geformuleerd door de minister of door het bevoegde orgaan krachtens paragraaf 1, wordt het mandaat van de leden van de Commissie die niet kunnen worden vervangen, automatisch verlengd.
§ 3. De Regering wijst de voorzitter van de Commissie aan onder de leden bedoeld in § 1, 1°, a, op voordracht van de minister die bevoegd is voor Openbare Werken.
Organisatie en werking
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-6c4b405c4040499ddbc00aee (context by lk-80d6c81f-d584-438c-a4cd-d261a8c26cbb, lk-859c8e04-daa9-4066-840d-4581c9e2c211, lk-958945b2-0d43-4cb1-b578-bd7e90ec84be, lk-96e78d38-489d-490d-8199-b74867bd441a, lk-b162e4bb-54e8-4ad8-b5bd-fd44804caffa)

```text
Artikel 1. Deze ordonnantie regelt een aangelegenheid als bedoeld in artikel 39 van de Grondwet.
Ze beoogt meer in bijzonderheid de gedeeltelijke omzetting van de Richtlijn 2014/61/EU van het Europees Parlement en de Raad van 15 mei 2014 inzake maatregelen ter verlaging van de kosten van de aanleg van elektronische communicatienetwerken met hoge snelheid.
Definities
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-b51de4c08855bebdeffe11ad (cited by lk-80d6c81f-d584-438c-a4cd-d261a8c26cbb, lk-859c8e04-daa9-4066-840d-4581c9e2c211, lk-958945b2-0d43-4cb1-b578-bd7e90ec84be, lk-96e78d38-489d-490d-8199-b74867bd441a, lk-b162e4bb-54e8-4ad8-b5bd-fd44804caffa)

```text
Art. 2. Voor de toepassing van deze ordonnantie wordt begrepen onder :
1° Bestuurder : de overheid die verantwoordelijk is voor de orde op de bouwplaats, te weten :
a) het Brussels Hoofdstedelijk Gewest, wanneer de openbare weg waarop de bouwplaats betrekking heeft een gewestweg is ;
b) de gemeente, wanneer de openbare weg waarop de bouwplaats betrekking heeft een gemeenteweg is ;
2° Bouwplaats : ieder geïsoleerd werk of elk geheel van werken onder, op of boven de openbare weg die een impact hebben op de leefbaarheid van de openbare weg ;
3° Gecoördineerde bouwplaats : een bouwplaats die meerdere verzoekers heeft, en in het kader waarvan de verschil-lende administratieve en technische taken van elk van deze verzoeker gecoördineerd worden ;
4° Terrein : de oppervlakte van de openbare weg, voorgesteld door een convexe polygoon, die de werkzone en de ruimtes omvat waarvan de leefbaarheid aangetast wordt of moet worden wegens de indirecte behoeftes van de uitvoering van de bouwplaats omgeeft, hierbij inbegrepen :
- de los- en laadzones voor materialen en bouwplaatsmaterialen ;
- de parkeerplaatsen voor toestellen en voertuigen voor de bouwplaats ;
- wanneer de bouwplaats wordt uitgevoerd onder of boven de openbare weg, de orthogonaal op de oppervlakte van de openbare weg geprojecteerde zones ;
5° Regering : de Brusselse Hoofdstedelijke Regering ;
6° Verzoeker : elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd ;
7° Gecoördineerde verzoeker : de verzoeker die deelneemt aan een coördinatieprocedure ;
8° Institutionele verzoeker : een van de volgende personen :
a) de verzoekers die afhangen van een federale, gewestelijke, gemeenschaps-, provinciale of gemeentelijke administratie ;
b) de politiezones ;
c) de MIVB ;
d) Vivaqua ;
e) de Haven van Brussel ;
f) Leefmilieu Brussel-BIM ;
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-5d800fe704f720602f9ff44a (cited by lk-80d6c81f-d584-438c-a4cd-d261a8c26cbb, lk-859c8e04-daa9-4066-840d-4581c9e2c211, lk-958945b2-0d43-4cb1-b578-bd7e90ec84be, lk-96e78d38-489d-490d-8199-b74867bd441a, lk-b162e4bb-54e8-4ad8-b5bd-fd44804caffa)

```text
g) Beliris ;
h) de naamloze vennootschap van publiek recht Infrabel ;
i) de naamloze vennootschap van publiek recht Citeo ;
j) de verzoekers waarvoor een wetgeving of sectorale reglementering het recht erkent om werken op de openbare weg uit te voeren ;
9° Installaties :
a) de kabels, wachtleidingen, bovengrondse kabels of kabelkanalen, hierbij inbegrepen de verwante uitrustingen en bouwwerken ervan ;
b) de basisstations, steunen, antennes en telefoon- en semafoonantennesites, in de betekenis van de wet van 13 juni 2005 betreffende de elektronische communicatie ;
10° Werkdag : elke dag met uitzondering van zaterdagen, zondagen en wettelijke feestdagen ;
11° Uitvoeringsperiode : de periode van het jaar tijdens welke de bouwplaats wordt uitgevoerd, bepaald in uur, dag, week, halve maand, maand of trimester ;
12° Omwonende : iedere persoon die, voor private of professionele doeleinden, een gebouw of een gedeelte van een gebouw bezet langs het gedeelte van de openbare weg dat het voorwerp is van de bouwplaats ;
13° Informaticasysteem : het informaticasysteem dat door artikel 9 van de huidige ordonnantie wordt ingesteld ;
14° Dringende noodzakelijkheid : situatie waarin er
a) een risico bestaat op aantasting :
- hetzij van de integriteit van de personen ;
- hetzij van de integriteit van de goederen wanneer een imminent risico inzake de stabiliteit, hygiënische toestand of veiligheid ervan wordt bevestigd door een hulpdienst, een erkende deskundige of de wegbestuurder ;
- hetzij van de continuïteit van één van de overheidsdiensten waarvoor een recht van gebruik van de openbare weg erkend wordt door artikel 89 van de huidige ordonnantie of door een andere wettelijke bepaling ;
- hetzij van de continuïteit van de hulpdiensten ;
- hetzij van het milieu, op voorwaarde dat de dringende interventie toelaat het geconstateerde risico of de aanzienlijke verergering van de reeds gepleegde inbreuk te verhinderen ;
b) een bouwplaats moet onverwijld en zonder onderbreking uitgevoerd worden. Wordt niet als een onderbreking beschouwd, het feit om de rijweg definitief opnieuw te plaveien binnen de vijf dagen die volgen op het einde van de interventie waarvoor het noodzakelijk was om de openbare weg open te maken, op voorwaarde dat, in de tussentijd, de werkzone voorlopig opnieuw in orde gemaakt is om de leefbaarheid van de openbare weg te verzekeren ;
15° Actieve gebruikers : de voetgangers, de personen met beperkte mobiliteit, de fietsers en de gebruikers van een voertuig om zich te verplaatsen, in de zin van artikel 2.15.2 van de wegcode ;
```

### brussels-road-works-implementing-decree-2019-04-04 p-657425483305795fa8dcb986 (context by lk-80d6c81f-d584-438c-a4cd-d261a8c26cbb)

```text
Art. 39. Horaires du chantier
§ 1er. Sous réserve des limitations qui peuvent être prévues dans l'autorisation d'exécution de chantier ou dans les conditions particulières d'exécution, les travaux autres que ceux visés aux paragraphes suivants ont lieu :
1° De 6 heures à 22 heures en continu pour :
a) les chantiers de niveau 1 ou 2 au sens de l'article 85 de l'ordonnance;
b) les chantiers programmés exécutés sur les voiries de classe A0 à A2 au sens de l'annexe 1 du présent arrêté;
c) les chantiers programmés exécutés sur les voiries de classe A3 au sens de l'annexe 1 du présent arrêté lorsqu'ils sont situés dans une zone d'hyper-coordination.
2° pendant minimum 7h30 en continu entre :
a) 7 heures et 19 heures pour les autres chantiers des impétrants institutionnels;
b) 6 heures et 22 heures pour les chantiers des impétrants non-institutionnels.
§ 2. Sous réserve des limitations qui peuvent être prévues dans l'autorisation d'exécution de chantier ou dans les conditions particulières d'exécution, les travaux suivants ont lieu dans les plages horaires suivantes :
1° Travaux en tunnel : de minuit à 6 heures, en continu;
2° Travaux aux lignes de tram à l'air libre : pendant minimum 7h30 en continu, soit entre 22 heures et 6 heures, soit entre 7 heures et 19 heures; si nécessaire, les travaux peuvent commencer dès 6 heures ou se terminer à 22 heures.
§ 3. En dérogation aux paragraphes précédents, un chantier peut exceptionnellement être exécuté 24 heures sur 24 dans l'une des hypothèses suivantes :
1° En cas d'urgence;
2° Lorsque cette autorisation est expressément accordée dans l'autorisation d'exécution de chantier après qu'il y a été expressément constaté que les travaux à exécuter entre 22 heures et 6 heures ne sont pas susceptibles de causer de nuisances sonores et/ou vibratoires.
§ 4. Sauf en cas d'urgence, le battage de pieux et de palplanches, le concassage de débris et l'utilisation de marteaux-piqueurs ne sont autorisés qu'entre 9 heures et 18 heures le dimanche et entre 7 heures et 18 heures les autres jours, sauf si l'autorisation d'exécution de chantier autorise expressément des horaires plus larges et qui respectent les limites prévues aux paragraphes précédents.
```

### brussels-road-works-implementing-decree-2019-04-04 p-cdc55ee8012da0243efcc159 (cited by lk-80d6c81f-d584-438c-a4cd-d261a8c26cbb)

```text
Art. 40. Interdiction d'exécution de chantier soumis à autorisation durant la période de fin d'année.
Sauf urgence ou dérogation accordée par l'administrateur dans l'autorisation d'exécution de chantier, un chantier soumis à autorisation ne peut pas se dérouler durant la période de fin d'année fixée par la Commission.
Si, en dehors des exceptions visées à l'alinéa 1er, un chantier n'est pas arrivé à son terme au moment où débute cette période de fin d'année, l'impétrant :
1° interrompt les travaux jusqu'à la fin de la période de fin d'année;
2° pendant la période de fin d'année, se conforme à l'invitation de l'administrateur de soit restaurer provisoirement la viabilité de la voirie, soit limiter autant que possible l'emprise du chantier dans le respect des obligations imposées par l'ordonnance, le présent arrêté et l'autorisation d'exécution de chantier.
```

### brussels-road-works-implementing-decree-2019-04-04 p-a2e3401c55042ec27595fa55 (context by lk-80d6c81f-d584-438c-a4cd-d261a8c26cbb)

```text
Art. 41. Interdiction d'exécution de chantier coordonné durant trois ans
L'avis de délivrance de la décision levant l'interdiction visée à l'article 67 de l'ordonnance est affiché au plus tard 10 jours ouvrables à compter de la validation de la décision dans le système informatique et est conforme au modèle joint en annexe 6.
L'affiche est imprimée en noir sur papier blanc de format DIN A2. Elle est disposée en trottoir, parallèlement à celui-ci, à une hauteur de 1,50 mètre, au besoin sur une palissade ou sur un panneau sur piquet, et est maintenue en parfait état de visibilité et de lisibilité durant 6 jours ouvrables.
Une affiche est placée à chaque extrémité du périmètre concerné par la décision et, si ce périmètre fait plus de 100 m de longueur, au maximum tous les 100 mètres.
L'affiche est munie d'un code QR généré par le système informatique qui permet d'en localiser le positionnement; pour ce faire, le code QR est flashé lors de la mise en place et du retrait de chaque affiche.
A défaut de respecter les exigences qui précèdent, aucune autorisation d'exécution d'un chantier coordonné ne peut être délivrée.
TITRE 3. - MESURES D'OFFICE
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-824536317db737657474fcad (cited by lk-859c8e04-daa9-4066-840d-4581c9e2c211, lk-8c3fa507-23b0-41b3-be3e-b8ed8fd81cbf, lk-96e78d38-489d-490d-8199-b74867bd441a)

```text
§ 7. Wanneer een tweede inbreuk wordt gepleegd binnen het jaar dat volgt op een definitieve administratieve veroordeling voor een identieke inbreuk, worden de minimum- en maximumbedragen van de administratieve boetes voorzien in de §§ 1 tot 4 verdubbeld.
Voor elke nieuwe inbreuk die wordt gepleegd binnen het jaar dat volgt op de definitieve administratieve veroordeling uit hoofde van een tweede inbreuk bedoeld in het vorige lid, worden de minimum- en maximumbedragen van de administratieve boeten voorzien in de §§ 1 tot 4 verdrievoudigd.
In geval van een combinatie van meerdere in §§ 1 tot 4 bedoelde overtredingen en van herhaaldelijke overtredingen in de zin van het eerste lid, worden de bedragen van de administratieve boeten samengeteld, zonder dat ze echter het bedrag van 100.000 euro mogen overschrijden.
In geval van een combinatie van meerdere in §§ 1 tot 4 bedoelde overtredingen en van herhaaldelijke overtredingen in de zin van het tweede lid, worden de bedragen van de administratieve boetes samengeteld, zonder dat ze echter het bedrag van 150.000 euro mogen overschrijden.
§ 8. De Regering kan de bedragen voorzien in onderhavig artikel aanpassen aan de evolutie van het indexcijfer der consumptieprijzen.
§ 9. Alle personen die de hoedanigheid hebben van verzoeker op eenzelfde bouwplaats dienen solidair in te staan voor de betaling van de boeten bedoeld in onderhavig artikel.
Procedure
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-2d6a8ce5cd4f5cb02199ae9e (context by lk-859c8e04-daa9-4066-840d-4581c9e2c211)

```text
Art. 57. De verzoeker of zijn afgevaardigde deelt aan de betrokken omwonenden en de weggebruikers ten minste de volgende informatie mee :
- de kenmerken van de bouwplaats, de impact ervan op de leefbaarheid van de openbare weg, met inbegrip van de aanzienlijke wijzigingen van die impact en het voorlopige tijdschema van die wijzigingen, en, desgevallend, de voorziene begeleidingsmaatregelen ;
- zijn contactgegevens en die van de onderneming die belast is met de uitvoering van de bouwplaats ;
- de verschillende mogelijkheden waarover de omwonenden en de gebruikers beschikken om hun klachten, suggesties en opmerkingen over het beheer van de voorlopige inrichtingen in het kader van de werken te formuleren ;
- desgevallend, de aanvullende informatie zoals bedoeld in de uitvoeringsvergunning of in de bijzondere uitvoeringsvoorwaarden.
De informatie wordt ten laatste meegedeeld :
- tien dagen voor het begin van de werken, voor de bouwplaatsen waarvoor de programmatie vereist is ;
- drie werkdagen vóór het begin van de werken, voor de bouwplaatsen waarvoor een uitvoeringsvergunning vereist is ;
- de dag voorafgaand aan de dag waarop de werken van start gaan, voor de bouwplaatsen die vrijgesteld zijn van uitvoeringsvergunning, met uitzondering van de spoedgevallen ;
- de eerste werkdag die volgt op het begin van de bouwplaats, in spoedgevallen.
Voor de bouwplaatsen waarvoor de programmatie vereist is, deelt de verzoeker of zijn afgevaardigde de omwonenden en de weggebruikers uiterlijk veertig werkdagen voor het begin van de werken mee wanneer hij van plan is om daarmee van start te gaan. Die bepaling heeft geen betrekking op de mogelijkheden voorzien in het derde streepje van het eerste lid.
De Regering bepaalt de vorm en de nadere voorschriften voor deze informatieplicht.
Afdeling 2. - Bankwaarborg
Bankwaarborg
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-30d06b2470ce2a867278862b (cited by lk-859c8e04-daa9-4066-840d-4581c9e2c211)

```text
Art. 58. § 1. De institutionele verzoekers zoals bedoeld in artikel 2, 8°, d) en j) stellen een meerjarenwaarborg ten gunste van alle wegbestuurders en geldend voor alle bouwplaatsen die ze uitvoeren op het hele grondgebied van het Brussels Hoofdstedelijk Gewest, tijdens een welbepaalde periode.
De bankwaarborg wordt uitgegeven door een kredietinstelling die erkend is ofwel bij de Autoriteit voor Financiële Diensten en Markten (FSMA) ofwel bij een overheid van een lidstaat van de Europese Unie die gemachtigd is om de kredietinstellingen te controleren.
De Regering stelt, met inachtneming van het evenredigheidsbeginsel, het bedrag van de bankwaarborg vast per vierkante meter terrein van de bouwplaats. Ze stelt ook de vorm en de regels vast voor het stellen, de vrijgave en de opname van de bankwaarborg alsook de wijze van bewijs van het stellen ervan en de aanpassing ervan.
§ 2. De bankwaarborg heeft tot doel de invordering te waarborgen van de bedragen die verschuldigd zijn met toepassing van de artikelen 10, 68, 82 en 86. De bedragen die op hun vervaldag niet zijn betaald, worden door de bestuurder van rechtswege verrekend met de bankwaarborg, zonder enige andere formaliteit dan de betrokken verzoeker daarvan op de hoogte te brengen volgens de door de Regering vastgestelde nadere bepalingen.
§ 3. De Regering mag de lijst opmaken van de bouwplaatsen die vrijgesteld zijn van de verplichting om een bankwaarborg te stellen als gevolg van hun geringe omvang of het gebrek aan relevantie van deze vereiste voor de betrokken bouwplaats.
HOOFDSTUK 2. - Tijdens de werken
Afdeling 1. - Actieve informatie
Informatie aan de overheden
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-22678cf9c041b49c760bdd54 (context by lk-859c8e04-daa9-4066-840d-4581c9e2c211)

```text
Art. 59. De verzoeker of zijn afgevaardigde meldt in reële tijd, met behulp van het door de Regering ter beschikking ge-stelde elektronisch communicatiemiddel, het begin en het einde van elke fase van de bouwplaats, i.e. van elke werkperiode die gepaard gaat met ernstige verstoringen van de leefbaarheid van de openbare weg of een wijziging van deze verstoringen. De Regering bepaalt wat er dient te worden verstaan onder " ernstige verstoring van de leefbaarheid van de openbare weg " en onder " wijziging van deze verstoringen ".
Dit artikel is ook van toepassing op bouwplaatsen die zijn vrijgesteld van uitvoeringsvergunning en van bijzondere uitvoeringsvoorwaarden.
Informatie aan weggebruikers en omwonenden
```

### brussels-road-works-implementing-decree-2019-04-04 p-2c9be9591df91abc1fd930a2 (context by lk-859c8e04-daa9-4066-840d-4581c9e2c211)

```text
Art. 28. Information des usagers et des riverains - Toutes-boîtes et réunion d'information
Pour les chantiers soumis à autorisation d'exécution de chantier, l'administrateur peut, dans l'autorisation, imposer à l'impétrant :
1. d'informer les riverains par le biais de toutes-boîtes à distribuer dans une zone que l'administrateur définit.
Outre les informations listées à l'annexe 5, le toutes-boîtes informe les riverains sur les mesures prises en application des articles 22, 1° à 4°, 32, 34, 35, 36 et 39, § 3.
2° de participer à une réunion d'information des usagers et des riverains, organisée par l'administrateur, en vue de présenter son chantier sur une voirie régionale et les implications de celui-ci en termes de viabilité de la voirie.
Section 2. - Garantie bancaire
```

### brussels-road-works-implementing-decree-2019-04-04 p-c79dbb1d0ed4d455bfba8596 (cited by lk-859c8e04-daa9-4066-840d-4581c9e2c211)

```text
Art. 29. Montant de la garantie bancaire
Le montant de la garantie s'élève à la somme forfaitaire de 50.000 euros.
```

### brussels-road-works-implementing-decree-2019-04-04 p-e5d96417915507301664f0db (context by lk-859c8e04-daa9-4066-840d-4581c9e2c211)

```text
Art. 30. Formalités liées à la garantie bancaire
§ 1er. L'impétrant institutionnel qui est soumis par l'ordonnance à l'obligation de constituer une garantie bancaire se conforme à cette obligation dans les 30 jours ouvrables de sa première inscription dans le système informatique ou, en cas de renouvellement ou de remplacement de la garantie précédemment constituée, au plus tard 10 jours ouvrables avant l'échéance de la garantie en cours.
L'impétrant transmet à la Commission une copie de l'acte de constitution de la garantie, qui contient, au moins les mentions suivantes :
1° Le montant de la garantie;
2° La durée de la garantie, qui ne peut être inférieure à cinq ans à compter de la date de signature de l'acte de constitution de la garantie;
3° L'engagement de l'établissement de crédit de payer à l'administrateur, à sa première demande, le montant figurant dans la lettre recommandée par laquelle ce dernier fait appel à la garantie;
4° L'engagement de l'établissement de crédit de provisionner la garantie au montant initial visé au point 1° en cas de payement effectué en application du point 3° ;
5° La soumission de la garantie au droit belge et l'exclusivité de la compétence, en cas de litige, des tribunaux de Bruxelles;
6° L'incessibilité de la garantie et du bénéfice de celle-ci.
§ 2. Lorsqu'il fait appel à la garantie bancaire, l'administrateur en informe concomitamment l'impétrant par le biais du système informatique.
CHAPITRE 2. - Pendant le chantier
Section 1ère. - Information active
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-0b37f4f11e61ebaedc4d10b4 (cited by lk-859c8e04-daa9-4066-840d-4581c9e2c211, lk-8c3fa507-23b0-41b3-be3e-b8ed8fd81cbf, lk-96e78d38-489d-490d-8199-b74867bd441a)

```text
Art. 82. § 1. Voor de inning van de administratieve boeten, stelt iedere bestuurder een afgevaardigde aan die geen van de in artikel 80, § 1 bedoelde beambten of ambtenaren mag zijn. Deze afgevaardigde wordt " sanctionerend ambtenaar " genoemd.
§ 2. De sanctionerend ambtenaar beslist, nadat hij de overtreder in staat heeft gesteld om schriftelijk zijn verdedigingsmiddelen voor te stellen binnen vijftien werkdagen na ontvangst van de uitnodiging die aan hem werd gericht, of er een administratieve boete dient opgelegd te worden uit hoofde van de overtreding.
De gemotiveerde beslissing van de sanctionerend ambtenaar bepaalt het bedrag van de administratieve geldboete. Ze wordt aan de overtreder meegedeeld per ter post aangetekende zending, samen met een uitnodiging om de boete te betalen binnen de in artikel 83 bedoelde termijn. De sanctionerend ambtenaar voert zijn beslissing in het computersysteem.
De betaling van de boete beëindigt het optreden van de administratie.
§ 3. De administratieve beslissing die de administratieve boete oplegt, kan niet meer worden genomen vijf jaar na het feit van de overtreding.
De uitnodiging aan de overtreder om de in § 2, eerste lid bedoelde verdedigingsmiddelen voor te stellen binnen de in dat eerste lid bedoelde termijn, onderbreekt het verloop van de verjaring. Deze daad doet een nieuwe termijn ingaan van gelijke duur.
§ 4. De overtreder die de beslissing van de sanctionerend ambtenaar betwist, moet binnen twee maanden na de kennisgeving van de beslissing bij wijze van verzoek een beroep instellen vóór de burgerlijke rechtbank, op straffe van verval. Dat beroep schort de uitvoering van de beslissing op.
Inning
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-246b6f50028dbb9fcf406175 (cited by lk-8c3fa507-23b0-41b3-be3e-b8ed8fd81cbf, lk-abdc3c2d-b5f6-4435-a46c-6ceb5490cf18)

```text
Art. 83. De administratieve boete dient te worden betaald binnen een termijn van twee maanden, te tellen vanaf de mededeling van de beslissing van de sanctionerend ambtenaar of van de in kracht van gewijsde gegane beslissing van de burgerlijke rechtbank.
BOEK VIII. - VERGOEDING AAN DE HANDELAARS
Recht op schadevergoeding
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-3ae87e5cc3a63808568a17ee (cited by lk-8c3fa507-23b0-41b3-be3e-b8ed8fd81cbf, lk-abdc3c2d-b5f6-4435-a46c-6ceb5490cf18)

```text
Art. 84. § 1. Binnen de limieten van de beschikbare budgettaire kredieten, kan de Regering een forfaitaire schadevergoeding toekennen aan de handelszaken die gelegen zijn binnen het terrein of die gelegen zijn aan het terrein van een werffase van niveau 2, gedefinieerd in artikel 85.
Met " handelszaak " wordt elke onderneming bedoeld die, op het moment van de aanvraag, minder dan tien voltijdse werknemers in dienst heeft met uitzondering van de uitzendkrachten en de studenten, en waarvan het jaarlijkse omzetcijfer of de jaarlijkse financiële balans twee miljoen euro niet overschrijdt.
De overheidsbedrijven, de ondernemingen die opdrachten van algemeen belang vervullen, de ondernemingen waarvan het sociaal oogmerk geen economisch en commercieel karakter heeft en de ondernemingen waarvan de overheidsfinanciering het vastgestelde percentage door de overheid overschrijdt, zijn geen handelszaken in de zin van huidig boek.
De handelszaken hebben als hoofdactiviteit de directe verkoop van producten of het aanbieden van diensten aan consumenten of aan kleine gebruikers, waarbij een direct en persoonlijk contact met de klanten plaatsvindt, in normale omstandigheden, binnen een gebouw.
De Regering kan de sectoren vaststellen die uitgesloten zijn van een forfaitaire schadevergoeding.
§ 2. De Regering bepaalt het bedrag van de forfaitaire schadevergoeding, in verhouding tot het aantal voltijdse werknemers, met de uitzondering van uitzendkrachten en studenten die in dienst zijn van de handelszaak.
§ 3. De Regering bepaalt de procedure en de termijnen voor het indienen van dossiers tot aanvraag van een forfaitaire schadevergoeding, en voor de uitbetaling van de forfaitaire schadevergoeding.
§ 4. Artikel 9 is niet van toepassing op huidig boek.
§ 5. De handelszaken kunnen, voor eenzelfde werf, een nieuwe aanvraag indienen honderdtachtig dagen na ontvangstdatum van hun voorgaande aanvraag tot schadevergoeding.
Niveaus van overlast
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-63bd9d1523fbc46c063470d3 (context by lk-958945b2-0d43-4cb1-b578-bd7e90ec84be)

```text
16° Leefbaarheid van de openbare weg : de geschiktheid van de openbare weg om alle functies voor de weggebruikers te verzekeren ;
17° Openbare weg : de openbare verkeersweg te land en de aanhorigheden en bovengrondse en ondergrondse ruimtes ;
18° Werkzone : de oppervlakte van de openbare weg, voorgesteld door een convexe polygoon, waarvan de leefbaarheid aangetast wordt of moet worden wegens de directe behoeftes van de uitvoering van de bouwplaats.
TITEL 2. - Algemene beginselen
Onafhankelijkheid
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-2cec99e5b92639e48b193f36 (context by lk-958945b2-0d43-4cb1-b578-bd7e90ec84be)

```text
Art. 48. § 1. Behalve in de gevallen bedoeld in § 2, kan de bevoegde bestuurder bijzondere uitvoeringsvoorwaarden opleggen voor de bouwplaats die het voorwerp is van een uitvoeringsverklaring. Deze voorwaarden houden uitsluitend verband met de leefbaarheid van de openbare weg.
§ 2. De Regering mag de bouwplaatsen van geringe omvang of die waarvoor het opleggen van dergelijke voorwaarden niet relevant is vrijstellen van bijzondere uitvoeringsvoorwaarden.
Termijnen om een verklaring in te dienen
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-ab607145f308f01766a85681 (cited by lk-958945b2-0d43-4cb1-b578-bd7e90ec84be)

```text
Art. 49. De aanvrager dient de uitvoeringsverklaring in binnen de hierna bepaalde termijn :
1° bij spoedeisendheid : ten laatste de eerste werkdag die volgt op het begin van de bouwplaats ;
2° voor de bouwplaatsen vrijgesteld van bijzondere uitvoeringsvoorwaarden : uiterlijk de dag waarop de bouwplaats van start gaat ;
3° in de overige gevallen : uiterlijk tien werkdagen vóór de start van de bouwplaats.
Gewone procedure
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-ff20c5ac6ad70f6daebdb5d8 (context by lk-958945b2-0d43-4cb1-b578-bd7e90ec84be)

```text
Art. 50. § 1. Behalve in het kader van de spoedprocedure en vereenvoudigde procedure zoals respectievelijk bedoeld in de artikelen 51 en 52, geeft de betrokken bestuurder de aangever binnen zeven werkdagen vanaf de indiening van de uitvoeringsverklaring kennis van het feit dat hij akte neemt van zijn uitvoeringsverklaring en deelt hij desgevallend de bijzondere uitvoeringsvoorwaarden mee die hij oplegt.
§ 2. De bestuurder mag het gebruik van de procedure van uitvoeringsverklaring betwisten indien hij meent dat er voor de beschreven bouwplaats een uitvoeringsvergunning vereist is.
In dit geval, maakt de bestuurder de zaak binnen de termijn zoals bedoeld in § 1 aanhangig bij het Arbitragecomité en brengt hij tegelijk de aangever op de hoogte.
Het Arbitragecomité wordt samengesteld op basis van dezelfde principes als die welke toepasselijk zijn voor de samenstelling van het Verzoeningscomité.
Binnen twintig werkdagen na de aanhangigmaking, hoort het Arbitragecomité de verzoeker en de bestuurder en beslist het of er voor de betrokken bouwplaats al dan niet een uitvoeringsvergunning vereist is. Is dit niet het geval, dan neemt het Arbitragecomité akte van de uitvoeringsverklaring en deelt het desgevallend mee welke bijzondere uitvoeringsvoorwaarden het oplegt.
§ 3. Neemt de bestuurder de termijn niet in acht zoals bedoeld in § 1, dan mag de aangever de bouwplaats opstarten overeenkomstig de informatie die hij in zijn aangifte verstrekt.
Spoedprocedure
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-2e84ba9eb92ad5172f43d09f (cited by lk-abdc3c2d-b5f6-4435-a46c-6ceb5490cf18)

```text
Art. 85. De gecoördineerde werven met minstens een fase die het autoverkeer of het verkeer van het openbaar vervoer in minstens een rijrichting van de circulatie onderbreken gedurende minstens vijftien opeenvolgende kalenderdagen zijn werven van niveau 1 voor de betreffende fase(s).
De gecoördineerde werven met minstens een fase die het autoverkeer of het verkeer van het openbaar vervoer in minstens een rijrichting onderbreken gedurende minstens negenentwintig opeenvolgende kalenderdagen zijn werven van niveau 2 voor de betreffende fase(s).
De uitvoeringsvergunning van de werf of de gewijzigde vergunning preciseert, in voorkomende gevallen, welke fase(s) van de werf behoort (behoren) tot één van de categorieën, beschreven in de voorgaande leden.
Controle en restitutie van de vergoeding
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-a936698f6d455e41fb029113 (context by lk-abdc3c2d-b5f6-4435-a46c-6ceb5490cf18)

```text
Art. 86. § 1. De ambtenaren, benoemd door de Regering, controleren de toepassing van artikel 84 en van de uitvoeringsmaatregelen ervan, en houden toezicht op het respecteren hiervan.
§ 2. In het licht van het onderzoek en de vaststelling van overtredingen van artikel 84 en van de uitvoeringsmaatregelen ervan, beschikken de ambtenaren, bedoeld in § 1, over de volgende bevoegdheden :
1° het betreden van of toegang hebben tot, tijdens de openingsuren of de gebruikelijke werkuren, de plaatsen waar ze achten dat het noodzakelijk is om deze te betreden, op basis van redelijke motieven, om hun taak te vervullen, met uitzondering van bewoonde lokalen waar ze geen toegang tot hebben tenzij met een voorafgaande en schriftelijke toelating van de bewoner ;
2° het doen van alle noodzakelijke vaststellingen, het overgaan tot alle onderzoeken, controles, inspecties en het verzamelen van alle informatie die ze noodzakelijk achten om te verzekeren dat de bepalingen van huidige ordonnantie en haar uitvoeringsbesluiten worden gerespecteerd ;
3° het ondervragen van elke persoon rond elk feit waarvan de kennis nuttig is voor het onderzoek of de vaststelling ;
4° het verzamelen van alle inlichtingen, documenten, stukken, boeken, dossiers, databanken en informatiedragers met gegevens die ze noodzakelijk achten om hun taken te vervullen, en hiervan gratis een kopie nemen of ze gratis meenemen tegen afgifte van een ontvangstbewijs ;
5° het overgaan tot vaststellingen door het maken van beelden of geluidsopnames, ongeacht de drager, en het gebruiken van beelden van derden, voor zover deze personen deze beelden hebben gemaakt of verkregen op legitieme wijze.
§ 3. De bepalingen van de ordonnantie van 8 oktober 2015 houdende algemene regels betreffende de inhouding, de terugvordering en de niet-vereffening van subsidies op het vlak van werkgelegenheid en economie zijn van toepassing op de forfaitaire schadevergoedingen, bedoeld in artikel 84, § 1.
BOEK IX. - SLOT-, WIJZIGINGS- EN OVERGANGSBEPALINGEN
Dossierrechten
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-e222a4989fd1fb2f7ea6eb3b (cited by lk-b162e4bb-54e8-4ad8-b5bd-fd44804caffa)

```text
Art. 68. De verzoeker blijft in gebreke wanneer :
1° hij, op welke wijze ook, de verplichtingen negeert die te zijnen laste worden gelegd door dit Boek, door de uitvoeringsvergunning voor de bouwplaats die hij uitvoert of door de aan hem opgelegde bijzondere uitvoeringsvoorwaarden ;
2° hij, zonder gewettigde reden, de uitvoering van de bouwplaats gedurende langer dan vijf werkdagen onderbreekt.
De bestuurder geeft aan de verzoeker het bevel om zijn tekortkoming te verhelpen.
TITEL 4. - Maatregelen van ambtswege
Vervanging
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-1829bda9a5011e4a2698e38e (cited by lk-b162e4bb-54e8-4ad8-b5bd-fd44804caffa)

```text
Art. 69. Zo hij in gebreke blijft zich te schikken naar het bevel van de bestuurder zoals bedoeld in artikel 68 binnen vijf werkdagen vanaf de invoering in het informaticasysteem, dan mag de bestuurder, ten laste evenals op kosten en risico van de verzoeker, de handelingen en werkzaamheden uitvoeren die noodzakelijk zijn om de bouwplaats in overeenstemming te brengen met dit Boek, de uitvoeringsvergunning of de bijzondere uitvoeringsvoorwaarden van die bouwplaats.
De beslissing van de bestuurder om gebruik te maken van de maatregelen van ambtswege wordt met behulp van een informaticasysteem meegedeeld aan de verzoeker.
Vanaf deze kennisgeving, mag de verzoeker niet langer, behoudens andersluidende beslissing van de bestuurder, tussenkomen in de uitvoering van de bouwplaats die het voorwerp is van deze maatregelen en mag hij zich niet meer beroepen op de gunst van de uitvoeringsvergunning of van de bijzondere uitvoeringsvoorwaarden die in voorkomend geval aan hem werden meegedeeld.
Terugbetaling
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-800f1cb54dca683821dc13f1 (context by lk-b162e4bb-54e8-4ad8-b5bd-fd44804caffa)

```text
Art. 70. Onverminderd de mogelijkheid die aan de bestuurder wordt geboden om desgevallend een beroep te doen op de bankwaarborg zoals bedoeld in artikel 58, bepaalt de Regering de termijn en de modaliteiten voor de terugbetaling, door de verzoeker, van de kosten die voortvloeien uit de toepassing van de maatregelen van ambtswege.
BOEK IV. - BIJKOMENDE COMMUNICATIE DOOR DE OVERHEDEN
Communicatieplannen
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-061f7c0b10babe544393453f (context by lk-b162e4bb-54e8-4ad8-b5bd-fd44804caffa)

```text
Art. 67. § 1. Onder voorbehoud van § 2, mogen de institutionele verzoekers geen nieuwe gecoördineerde bouwplaats uitvoeren in de werkzone van een gecoördineerde bouwplaats gedurende een termijn van drie jaar vanaf het einde van de genoemde gecoördineerde bouwplaats.
Het verbod zoals bedoeld in het eerste lid heeft ten minste betrekking op, wanneer de werkzone niet buiten de grenzen van deze ruimte gaat :
- ofwel de breedte van de ruimte gevormd door het voetpad en/of de parkeerzone ;
- ofwel de breedte van de ruimte gevormd door de rijstro(o)k(en).
De Commissie kan beslissen om het verbod uit te breiden of te beperken, in afwijking van het tweede lid, op verzoek van de betrokken bestuurder.
§ 2. In uitzonderlijke omstandigheden, die naar behoren worden gemotiveerd in de oproep tot coördinatie, kan de Commissie het verbod opheffen zoals bedoeld in § 1.
Worden meer bepaald beschouwd als uitzonderlijke omstandigheden :
1° de onmogelijkheid om de bouwplaats te coördineren wegens vertraging bij de aflevering van de stedenbouwkundige vergunning voor die bouwplaats om redenen die onafhankelijk zijn van de wil van de begunstigde van de genoemde vergunning en van eender welke persoon die hij belast met de uitvoering ervan ;
2° de noodzaak om een aansluiting te leggen, op voorwaarde dat alle betrokken verzoekers met elkaar overleggen om deze aansluiting te realiseren.
De begunstigde van de beslissing zoals bedoeld in het eerste lid is gehouden ter plaatse een bericht uit te hangen met vermelding van het bestaan van die beslissing, binnen tien werkdagen te rekenen vanaf de validering, in het informaticasysteem. Dit aanplakbiljet moet gedurende één week in een perfecte staat van zichtbaarheid en leesbaarheid worden gehouden. Zo niet, is de opheffing van het verbod niet geldig. De Regering bepaalt de nadere regels voor de uitvoering van dit lid.
§ 3. Tegen de beslissing van de Commissie zoals bedoeld in § 2 kan er, op initiatief van eender welke belanghebbende persoon, niet-opschortend beroep worden ingesteld bij de Regering binnen twee weken vanaf de einddatum van de aanplakkingsduur zoals bedoeld in § 2, derde lid.
De Regering doet uitspraak binnen vijftig werkdagen vanaf de datum van verzending van het beroep. Komt er geen uitspraak, dan wordt de opheffing van het verbod geacht te zijn geweigerd.
TITEL 3. - In gebreke blijven van een verzoeker in het kader van de uitvoering van een bouwplaats
In gebreke blijven
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-0cffdbec3f23f698ee8e3028 (cited by lk-b162e4bb-54e8-4ad8-b5bd-fd44804caffa)

```text
Art. 53. Behoudens andersluidende vermelding zijn de bepalingen van dit Boek niet toepasselijk op de bouwplaatsen die zijn vrijgesteld van uitvoeringsvergunning en van bijzondere uitvoeringsvoorwaarden.
Terminologie
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-e0feb4e2c164e7e1facb1785 (cited by lk-b162e4bb-54e8-4ad8-b5bd-fd44804caffa)

```text
Art. 54. Behoudens andersluidende vermelding :
- zijn de verplichtingen die dit Boek aan de verzoeker oplegt, in geval van gecoördineerde bouwplaats, ten laste van de leidende verzoeker ;
- zijn de bepalingen van dit Boek betreffende de bouwplaats, voor de bouwplaatsen die meerdere fasen omvatten, toepasselijk op elk van die fasen.
Aansprakelijkheid van de verzoekers
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-cb3c02aa292529715ed5aeb0 (cited by lk-b162e4bb-54e8-4ad8-b5bd-fd44804caffa)

```text
Art. 55. Alle personen die de hoedanigheid hebben van verzoeker op eenzelfde bouwplaats zijn solidair aansprakelijk voor de uitvoering van de verplichtingen zoals bedoeld in dit Boek.
TITEL 2. - Bouwplaatsverplichtingen
HOOFDSTUK 1. - Vóór het begin van de bouwplaats
Afdeling 1. - Actieve informatie
Informatie van de overheden
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-4badd7aecc225654b2b96b1e (context by lk-b162e4bb-54e8-4ad8-b5bd-fd44804caffa)

```text
Art. 56. § 1. De verzoeker of zijn afgevaardigde die de uitvoeringsvergunning heeft gekregen dient ten laatste vijf werkdagen vóór de start van de bouwplaats het volgende document in :
- ofwel een bericht van opstarting van de bouwplaats, met vermelding van de exacte datum van het begin van de bouwplaats ;
- ofwel een bericht van afzien van de bouwplaats.
§ 2. Wordt er, vóór aanvang van de bouwplaats, een verzoek of een voorstel ingediend tot wijziging van de begindatum van de bouwplaats zoals voorzien in de uitvoeringsvergunning, dan mag de bouwplaats niet beginnen zolang er geen uitspraak is gedaan over dit verzoek of dit voorstel.
§ 3. Is de begindatum van de bouwplaats al meegedeeld overeenkomstig § 1, dan dient de verzoeker of zijn afgevaardigde die naderhand een gewijzigde uitvoeringsvergunning wat betreft de begindatum van de bouwplaats heeft ontvangen onmiddellijk een wijzigingsbericht van opstarting van bouwplaats in en bevestigt hij opnieuw, desgevallend, dat de einddatum van de werken wordt vastgesteld overeenkomstig hetgeen wordt opgelegd door de gewijzigde uitvoeringsvergunning.
Informatie aan weggebruikers en omwonenden
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-7d8a34fd5ad3e97b6db051e5 (context by lk-b162e4bb-54e8-4ad8-b5bd-fd44804caffa)

```text
Art. 52. Voor de bouwplaatsen die vrijgesteld zijn van bijzondere uitvoeringsvoorwaarden, is geen enkele interventie van de betrokken bestuurder vereist.
De aangever voltooit zijn bouwplaats op dezelfde dag als de dag waarop hij die bouwplaats opstart.
BOEK III. - UITVOERING VAN EEN BOUWPLAATS
TITEL 1. - Algemene bepalingen
Toepassingsgebied
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-968599d4067afd17a1bbc772 (context by lk-c7aee0b2-97d1-49fe-92e6-287a802de3d3)

```text
Art. 87. § 1. Onder voorbehoud van het tweede en derde lid, int de bestuurder op de openbare weg waarop de bouwplaats is gelegen een dossierrecht ten laste van de verzoeker die een aanvraag indient voor een uitvoeringsvergunning of een wijzigingsvergunning, een verklaring van bouwplaats die niet is vrijgesteld van bijzondere uitvoeringsvoorwaarden of een kennisgeving van opstarting van bouwplaats.
Wanneer voor het dossier het advies vereist is van de Commissie en de bestuurder van de openbare weg een gemeente is, wordt het gedeelte van het dossierrecht dat betrekking heeft op het advies van de Commissie, geïnd door het Gewest.
Zijn vrijgesteld van dit dossierrecht, de verzoekers waarvan het budget deel uitmaakt van het budget van het Brussels Hoofdstedelijk Gewest of van het budget van een van de gemeenten van het Gewest.
§ 2. Het bedrag van het in § 1 bedoelde dossierrecht wordt vastgesteld als volgt :
1° 80 euro voor de aanvraag van een uitvoeringsvergunning van een gecoördineerde bouwplaats ;
2° 60 euro voor de aanvraag van een uitvoeringsvergunning van een niet-gecoördineerde bouwplaats ;
3° 40 euro voor een aanvraag van een wijzigingsvergunning ;
4° 20 euro voor een aanvraag waarvoor het advies van de Commissie nodig is, ter aanvulling van het bedrag waarin voorzien in een van de drie vorige punten ;
5° 20 euro voor een verklaring van uitvoering van bouwplaats die niet is vrijgesteld van bijzondere uitvoeringsvoorwaarden of voor een kennisgeving van opstarting van bouwplaats.
In geval van een gecoördineerde bouwplaats, wordt het bedrag van deze dossierrechten op een evenredige manier verdeeld tussen de gecoördineerde verzoekers die niet zijn vrijgesteld in toepassing van § 1, derde lid.
§ 3. De dossierrechten die verschuldigd zijn door de institutionele verzoekers worden, voor hun gecoördineerde bouwplaatsen, samengebracht gedurende een periode van zes maanden. Hun globaal bedrag is verschuldigd op uiterlijk 30 juni en 31 december.
In de andere gevallen bepaalt de Regering op welk moment het dossierrecht verschuldigd is. Wanneer deze machtiging niet wordt uitgevoerd, is het dossierrecht verschuldigd ten laatste twintig werkdagen te rekenen vanaf :
- ofwel de datum van de beslissing, uitdrukkelijk of stilzwijgend, met betrekking tot de aanvraag van uitvoeringsvergunning of met betrekking tot de bijzondere uitvoeringsvoorwaarden ;
- ofwel de indiening van het advies voor de opstart van de bouwplaats.
In geval van niet-uitvoering van de bouwplaats, blijft het dossierrecht verschuldigd en wordt dit niet terugbetaald.
§ 4. Het bedrag van de dossierrechten bedoeld in § 2 wordt jaarlijks herzien op basis van de index van de consumptieprijzen, volgens deze formule :
(basisbedrag x nieuw indexcijfer)/aanvangsindexcijfer
Het basisbedrag is het bedrag dat vermeld staat in § 2 ; het nieuwe indexcijfer is het cijfer van de maand die voorafgaat aan de verjaardag van de invoegetreding van onderhavig artikel ; de aanvangsindex is de index van de maand voorafgaand aan de inwerkingtreding van onderhavig artikel.
Bevelschrift
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-3503367ea3268a9dace117aa (cited by lk-c7aee0b2-97d1-49fe-92e6-287a802de3d3)

```text
Art. 88. § 1. Een bevelschrift wordt uitgevaardigd, ofwel door de ambtenaar die daartoe werd aangesteld door de Regering, ofwel door de gemeentelijke ontvanger, in geval van :
1° niet-betaling van de in artikel 10 verschuldigde bedragen, de in artikel 81 bedoelde administratieve boeten en de in artikel 87 bedoelde dossierrechten ;
2° niet-terugbetaling van de uitgaven voortvloeiend uit de toepassing van de in artikel 69 bedoelde procedurele maatregelen.
Het bevelschrift wordt meegedeeld bij een ter post of via elektronische weg verstuurde aangetekende zending.
§ 2. De ambtenaar die overeenkomstig § 1 door de Regering wordt aangesteld moet het uitgevaardigde bevelschrift ook viseren en uitvoerbaar verklaren.
Gebruiksrecht
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-84502703e220f1c11792389c (context by lk-c7aee0b2-97d1-49fe-92e6-287a802de3d3)

```text
Art. 89. Zonder afbreuk te doen aan de toepassing van de bepalingen van deze ordonnantie, mogen gebruik maken van de openbare weg :
1° de Belgische Staat, voor de uitvoering, door middel van een samenwerkingsakkoord, van bepaalde initiatieven om de internationale rol en de hoofdstedelijke functie van Brussel te bevorderen, met betrekking tot de openbare weg ;
2° het Vlaams Gewest, voor het beheer, door middel van een samenwerkingsakkoord, van de wegen die de grenzen van een Gewest overschrijden ;
3° het Brussels Hoofdstedelijk Gewest, voor de aanleg van fietspaden en -routes op gemeentelijke wegen ;
4° de operatoren bedoeld in de artikelen 17, § 1 en 18, §§ 1 en 2, met de ordonnantie van 20 oktober 2006 tot opstelling van een kader voor het waterbeleid, voor de behoeften bedoeld in deze bepalingen ;
5° de BMWB voor de zuivering van het afvalwater van de stad ;
6° de naamloze vennootschap naar openbaar recht Infrabel, voor het beheer van de spoorweginfrastructuur, met betrekking tot de openbare weg ;
7° de Haven van Brussel, voor de exploitatie van haventerreinen, met betrekking tot de openbare weg ;
8° Leefmilieu Brussel-BIM, voor het beheer van groene ruimtes, natuurgebieden en semi-natuurgebieden, met betrekking tot de openbare weg ;
9° de politiezones, voor het beheer van hun zonale infrastructuur ;
10° het Gewestelijk Agentschap voor Netheid, voor de inzameling van het afval via ondergrondse containers.
De Regering kan de lijst van rechtspersonen bedoeld in het eerste lid vervolledigen, voor zover het gaat over rechtspersonen die een openbare dienst verlenen die te vergelijken is met die welke vermeld zijn in het eerste lid.
Oorspronkelijke plaatsbeschrijving
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-48c52cb02a0ad50d49ef815a (context by lk-c94d42de-72bc-4b97-8133-5944be01247d)

```text
Art. 3. De bestuurders delen aan de Commissie de identiteit en de coördinaten mee van de personen belast met hun vertegenwoordiging in het kader van de huidige ordonnantie.
De bestuurders mogen hiervoor geen medewerkers of ambtenaren aanwijzen die voor een gewestelijke of gemeentelijke verzoeker werken.
Berekening van de termijnen
```

