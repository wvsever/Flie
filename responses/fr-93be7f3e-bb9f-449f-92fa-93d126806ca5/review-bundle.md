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
  "seconds": 14.2,
  "detail": "run by the remote factory executor at 908d450c673e0fd11832965509cfb7e7b38beb6b"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.0,
  "detail": "run by the remote factory executor at 908d450c673e0fd11832965509cfb7e7b38beb6b"
 }
]
```

## lk-0325382a-5fa8-40db-9502-4ecf529db6a4

- inputSha256: `1afb5f26b7e691ce2a4f4f4bfc534e4d9426a726e727b06eb468261018b8970c`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-bb745408580e498276a93947 (context), flemish-energy-decree-2009/p-5af851b30e6a433aad9e3ebd (cited), flemish-energy-decree-2009/p-df1add3a1a9b777cbb0dce5d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0325382a-5fa8-40db-9502-4ecf529db6a4","kind":"deadline","title":"Designated officials notify their decision on a fine remission, reduction or deferral request within 30 days, once extendable by 30 days by reasoned registered letter; otherwise the request is deemed granted (Flemish Energy Decree art. 13.4.4 § 2, third and fourth paragraphs)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-5af851b30e6a433aad9e3ebd","versionId":"1540874","versionStart":"2026-03-21","quote":"§ 2. De ambtenaren, daartoe aangewezen door de Vlaamse Regering, beslissen over de gemotiveerde verzoeken om kwijtschelding, vermindering of uitstel van betaling van de administratieve geldboeten, vermeld in artikel 13.4.1, § 1, §§ 3, 4, 5, 6, 7 en 8, artikel 13.4.2, § 1, artikel 13.4.2/1, artikel 13.4.2/2 en artikel 13.4.3, § 1, die de betrokkene met een aangetekende brief aan hen richt. Het verzoek schorst de bestreden beslissing."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-5af851b30e6a433aad9e3ebd","versionId":"1540874","versionStart":"2026-03-21","quote":"De beslissing van de daartoe door de Vlaamse Regering aangewezen ambtenaren wordt binnen dertig dagen, te rekenen vanaf de datum van de afgifte op de post van het in het eerste lid vermelde verzoek, ter kennis gebracht van de indiener van het verzoekschrift. Met een met redenen omklede aangetekende brief, gericht aan de indiener van het verzoek, kan de bevoegde ambtenaar de voormelde termijn eenmalig verlengen met dertig dagen."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-5af851b30e6a433aad9e3ebd","versionId":"1540874","versionStart":"2026-03-21","quote":"Als de beslissing niet binnen de gestelde termijn is verzonden, wordt het verzoek geacht te zijn ingewilligd."}],"actor":{"text":"Officials designated by the Flemish Government who decide on reasoned requests for remission, reduction or deferral of payment of the administrative fines listed in art. 13.4.4, § 2.","evidenceIds":["e1","e2"]},"action":{"text":"Notify the decision to the person who filed the request within thirty days from the date of posting of the request. By a reasoned registered letter addressed to the person who filed the request, the competent official may extend that period once by thirty days. If the decision is not sent within the period, the request is deemed granted.","evidenceIds":["e2","e3"]},"conditions":[{"text":"A reasoned request concerning a fine listed in art. 13.4.4, § 2, first paragraph (art. 13.4.1, § 1, §§ 3, 4, 5, 6, 7 and 8, art. 13.4.2, § 1, art. 13.4.2/1, art. 13.4.2/2 and art. 13.4.3, § 1) was sent to the officials by registered letter.","evidenceIds":["e1"]}],"timing":[{"text":"Within 30 days from the date of posting of the request; extendable once by 30 days by reasoned registered letter to the applicant.","evidenceIds":["e2"]}],"limitations":["The fined person's request, its 15-day period and its suspensive effect (art. 13.4.4, § 2, first and second paragraphs) are in lk-1ee215c6-95f9-4af0-a893-dd6b185612de.","A construction company that was fined and filed the request is the applicant and the beneficiary of a deemed grant, not the addressee of this duty.","Which officials are designated for each listed fine was not established: the Energiebesluit of 19 November 2010, art. 11.2.4, fourth paragraph (version 1414555 from 1 January 2021), names the head of VEKA for these requests in an article on the art. 13.4.2 fines; other designations are not archived, so they are UNKNOWN.","LR5 improvement 2026-12-25: created as the decision-side successor of lk-f1993458-f6e7-4a14-9f63-a95dbebde12d after two final reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-5b86c1b439f675bf58a9d0d1, finding f1) found that record joined the fined person's 15-day request and the designated officials' 30-day decision with deemed grant.","Archived Codex wording only (version 1540874 from 21 March 2026, no end date, no future version archived). Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f1993458-f6e7-4a14-9f63-a95dbebde12d","evidenceIds":["e2","e3"],"note":"Atomic successor: art. 13.4.4, § 2, third and fourth paragraphs (decision within 30 days, one reasoned registered extension, deemed grant)."}]}
```

## lk-1ee215c6-95f9-4af0-a893-dd6b185612de

- inputSha256: `b15895f3a860816407804c943050c47cd7e28b65fbe9154f584d0657a888cc7c`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-b6117e7715c8c1b35795051d (context), flemish-energy-decree-2009/p-bb745408580e498276a93947 (cited), flemish-energy-decree-2009/p-5af851b30e6a433aad9e3ebd (cited), flemish-energy-decree-2009/p-df1add3a1a9b777cbb0dce5d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1ee215c6-95f9-4af0-a893-dd6b185612de","kind":"deadline","title":"Fined person sends a reasoned request for remission, reduction or deferral of payment of a listed Flemish energy administrative fine by registered letter within 15 days; the request suspends the decision (Flemish Energy Decree art. 13.4.4 § 2, first and second paragraphs)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-bb745408580e498276a93947","versionId":"1540874","versionStart":"2026-03-21","quote":"§ 1. De betrokkene wordt van de beslissing tot het opleggen van de administratieve geldboete in kennis gesteld met een aangetekende brief met bericht van ontvangst."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-5af851b30e6a433aad9e3ebd","versionId":"1540874","versionStart":"2026-03-21","quote":"§ 2. De ambtenaren, daartoe aangewezen door de Vlaamse Regering, beslissen over de gemotiveerde verzoeken om kwijtschelding, vermindering of uitstel van betaling van de administratieve geldboeten, vermeld in artikel 13.4.1, § 1, §§ 3, 4, 5, 6, 7 en 8, artikel 13.4.2, § 1, artikel 13.4.2/1, artikel 13.4.2/2 en artikel 13.4.3, § 1, die de betrokkene met een aangetekende brief aan hen richt. Het verzoek schorst de bestreden beslissing."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-5af851b30e6a433aad9e3ebd","versionId":"1540874","versionStart":"2026-03-21","quote":"De in het eerste lid vermelde verzoeken worden binnen vijftien dagen, te rekenen vanaf de datum van de afgifte op de post van de in § 1, vermelde aangetekende brief, gericht aan de daartoe door de Vlaamse Regering aangewezen ambtenaren."}],"actor":{"text":"Person concerned (betrokkene) on whom an administrative fine listed in art. 13.4.4, § 2, was imposed (art. 13.4.1, § 1, §§ 3, 4, 5, 6, 7 and 8, art. 13.4.2, § 1, art. 13.4.2/1, art. 13.4.2/2 and art. 13.4.3, § 1).","evidenceIds":["e2"]},"action":{"text":"Send a reasoned request for remission, reduction or deferral of payment of the fine by registered letter to the officials designated by the Flemish Government, within fifteen days from the date of posting of the registered letter of art. 13.4.4, § 1. The request suspends the contested decision.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The fine is one of those listed in art. 13.4.4, § 2, first paragraph: art. 13.4.1, § 1, §§ 3, 4, 5, 6, 7 and 8, art. 13.4.2, § 1, art. 13.4.2/1, art. 13.4.2/2 and art. 13.4.3, § 1.","evidenceIds":["e2"]},{"text":"The decision imposing the fine was notified by registered letter with acknowledgement of receipt (art. 13.4.4, § 1).","evidenceIds":["e1"]}],"timing":[{"text":"Within 15 days from the date of posting of the § 1 registered letter.","evidenceIds":["e3"]}],"limitations":["The officials' decision period, its extension and the deemed grant (art. 13.4.4, § 2, third and fourth paragraphs) are in lk-0325382a-5fa8-40db-9502-4ecf529db6a4.","Separate remedies not stated here: the ten-day registered-letter notice of material errors and calculation errors for fines calculated under arts. 13.4.1, § 2, 13.4.2, § 2 and 13.4.3, § 2 (art. 13.4.4, § 3), and the payment period and deferral of § 5 (lk-0b7217f0-81d4-4656-8ca6-4361c905c44c). Not a general appeal period.","Computation of the period, proof of posting and the consequence of a late request are not stated in art. 13.4.4, § 2, and are UNKNOWN here.","LR5 improvement 2026-12-25: created as the request-side successor of lk-f1993458-f6e7-4a14-9f63-a95dbebde12d after two final reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-5b86c1b439f675bf58a9d0d1, finding f1) found that record joined the fined person's 15-day request and the designated officials' 30-day decision with deemed grant.","Archived Codex wording only (version 1540874 from 21 March 2026, no end date, no future version archived). Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f1993458-f6e7-4a14-9f63-a95dbebde12d","evidenceIds":["e2","e3"],"note":"Atomic successor: art. 13.4.4, § 2, first and second paragraphs (reasoned registered request within 15 days, suspensive effect)."}]}
```

## lk-4ec46eb7-b998-4fb0-acd3-a50739b32d87

- inputSha256: `02137be509fea894b6001f1a2548ffda7ea528605bf0e279c88fb57fc1b32669`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-bcac16dd30d64c7b461160b9 (cited), flemish-energy-decree-2009/p-e76a59148df89d5c3826137c (cited), flemish-energy-decree-2009/p-aa72138201df27a64d741adc (cited), flemish-energy-decree-2009/p-4adea19bbfc2e205a94e84b4 (context), flemish-energy-decree-2009/p-e87e8275531ddfa07544884c (cited), flemish-energy-decree-2009/p-ef313a77c9eba4eba35507b0 (cited), flemish-energy-decree-2009/p-05bd152b59ac465bac020be7 (context), flemish-energy-decree-2010/p-43b49bab49028831f17ba9b9 (context), flemish-energy-decree-2010/p-04271d4e7d9cf05abec5eebd (cited), flemish-energy-decree-2010/p-e0ccf5fc26a13e66f221c542 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4ec46eb7-b998-4fb0-acd3-a50739b32d87","kind":"deadline","title":"Network user files the prolonged-outage compensation claim with the distribution network operator within 30 days, on pain of inadmissibility (Flemish Energy Decree art. 4.1.11/5 § 3, first sentence)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-e76a59148df89d5c3826137c","versionId":"1540832","versionStart":"2026-03-21","quote":"§ 3. De netgebruiker dient de aanvraag voor de vergoeding in bij de distributienetbeheerder, op straffe van onontvankelijkheid binnen dertig dagen die volgen op de langdurige onderbreking."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-e87e8275531ddfa07544884c","versionId":"1540832","versionStart":"2026-03-21","quote":"§ 1. De netbeheerder is de netgebruiker, aangesloten op het distributienet, een vergoeding verschuldigd in geval van een niet-geplande stroomonderbreking met technische oorzaak van minstens vier uur."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-bcac16dd30d64c7b461160b9","versionId":"1540832","versionStart":"2026-03-21","quote":"§ 2. De vergoedingsplicht, vermeld in paragraaf 1, geldt niet in geval van een onderbreking als gevolg van een noodsituatie of overmacht, zoals omschreven in de technische reglementen."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-aa72138201df27a64d741adc","versionId":"1540832","versionStart":"2026-03-21","quote":"De Vlaamse Regering bepaalt, na advies van de Vlaamse Nutsregulator, de voorwaarden en de procedure tot indiening van de aanvraag van de vergoeding."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-ef313a77c9eba4eba35507b0","versionId":"1540833","versionStart":"2026-03-21","quote":"De bepalingen van onderafdeling III tot en met V, VII en VIII gelden behoudens andersluidende contractuele bepalingen."},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-04271d4e7d9cf05abec5eebd","versionId":"1272988","versionStart":"2015-08-20","quote":"§ 3. De netgebruiker dient de aanvraag voor de vergoeding, vermeld in artikel 4.1.11/5. van het Energiedecreet van 8 mei 2009, in bij de distributienetbeheerder, op straffe van onontvankelijkheid, binnen dertig kalenderdagen die volgen op de langdurige onderbreking."},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-04271d4e7d9cf05abec5eebd","versionId":"1272988","versionStart":"2015-08-20","quote":"De aanvraag moet melding maken van de datum van de stroomonderbreking, alsook van het startuur en het einduur ervan."}],"actor":{"text":"Network user (netgebruiker) connected to the distribution network that claims compensation for a prolonged interruption.","evidenceIds":["e1","e2"]},"action":{"text":"Submit the compensation claim to the distribution network operator within thirty days following the prolonged interruption; a claim filed later is inadmissible.","evidenceIds":["e1"]},"conditions":[{"text":"The claim concerns the compensation of art. 4.1.11/5 § 1: it is owed to a network user connected to the distribution network for an unplanned power interruption with a technical cause of at least four hours.","evidenceIds":["e2"]},{"text":"The claim follows the conditions and procedure for filing that the Flemish Government sets after advice of the Vlaamse Nutsregulator (art. 4.1.11/5 § 4, second paragraph). The Energiebesluit of 19 November 2010, art. 3.1.43 § 3 (version 1272988 from 20 August 2015, no end date), repeats the filing with the distribution network operator within thirty calendar days following the prolonged interruption on pain of inadmissibility, and requires the claim to state the date of the power interruption and its start and end time. Other implementing rules were not checked, so they are UNKNOWN.","evidenceIds":["e4","e6","e7"]}],"exceptions":[{"text":"Art. 4.1.11/5 § 2: no compensation is owed for an interruption caused by an emergency or force majeure as defined in the technical regulations. The technical regulations were not read, so what counts as an emergency or force majeure there is UNKNOWN.","evidenceIds":["e3"]},{"text":"Art. 4.1.11/2, first paragraph: the provisions of onderafdelingen III to V, VII and VIII (art. 4.1.11/5 is in onderafdeling V, 'Forfaitaire vergoeding bij langdurige stroomonderbreking') apply save contrary contractual provisions. Whether and how a contract derogates from this rule is UNKNOWN.","evidenceIds":["e5"]}],"timing":[{"text":"Within 30 days following the prolonged interruption; the Energiebesluit (art. 3.1.43 § 3) counts them as calendar days.","evidenceIds":["e1","e6"]}],"limitations":["The compensation amounts of § 1, second and third paragraphs, are not part of this record.","LR5 improvement 2026-12-24: created as the claimant-side successor of lk-b4a25a39-f4ac-4f36-b245-73a03ecce3e1 after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-feccf9c63ed91fe97fce590b) found that record joined the network user's 30-day filing deadline and the operator's 60-day payment duty; § 1 condition and § 2 exclusion now quoted from the same article.","Art. 4.1.11/2, second paragraph (version 1540833 from 21 March 2026), states that these provisions do not exclude the application of other legal provisions and also contains a cap per incident and a rule against compensation beyond full reparation; those rules and any other legal basis for compensation are not part of this record.","The operator's acknowledgement, its notice of an inadmissible or incomplete claim and the period to complete the claim on pain of lapse (Energiebesluit art. 3.1.43 § 4) are not part of this record.","LR5 improvement 2026-12-25: final review claude-w25-rev-a (package lp-5b86c1b439f675bf58a9d0d1, finding f1) found the onderafdeling-wide contractual derogation of art. 4.1.11/2, first paragraph, missing; it is now an exception, art. 4.1.11/2, second paragraph, is named in the limitations, and the implementing rule of Energiebesluit art. 3.1.43 § 3 (calendar days, content of the claim) is quoted.","Archived Codex wording only (version 1540832 from 21 March 2026, no end date). Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b4a25a39-f4ac-4f36-b245-73a03ecce3e1","evidenceIds":["e1"],"note":"Atomic successor: art. 4.1.11/5 § 3, first sentence (network user's claim within 30 days, on pain of inadmissibility)."}]}
```

## lk-616698a5-b136-42a6-ae3c-3cb4d288b2b5

- inputSha256: `2ab7c7c15f4e95d7986a1556e7ba4e116d689a2f4fc8ab70cd03ac59e0c7c524`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-0752401d8da4c1c0861dd5d2 (cited), flemish-energy-decree-2009/p-8855c8981be4759d9e9996f4 (cited), flemish-energy-decree-2009/p-ee9c48ce0b60fa4a9ba8a48f (cited), flemish-energy-decree-2009/p-a0a378f649789ea8c6e6b1e8 (context), flemish-energy-decree-2009/p-3e2b0a82b11f536af92c9474 (cited), flemish-energy-decree-2009/p-d8c556b93934b465a332278d (context), flemish-energy-decree-2009/p-ec32637ea7b8e688ab9f41e9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-616698a5-b136-42a6-ae3c-3cb4d288b2b5","kind":"deadline","title":"Direct-line levy (Energy Decree art. 14.3.1): the levy payer may lodge an administrative appeal with the Flemish Tax Service within three months after the assessment notice is sent, stating on pain of nullity its name, the roll number, the levy year and the grounds (art. 14.3.5 § 2)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-8855c8981be4759d9e9996f4","versionId":"1355429","versionStart":"2019-01-01","quote":"§ 2. Binnen een termijn van drie maanden nadat het aanslagbiljet is verzonden, kan de heffingsplichtige beroep aantekenen bij de Vlaamse Belastingdienst."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-8855c8981be4759d9e9996f4","versionId":"1355429","versionStart":"2019-01-01","quote":"Dat beroep vermeldt, op straffe van nietigheid, de naam van de heffingsplichtige, het kohiernummer, het heffingsjaar en de motieven van het beroep."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-8855c8981be4759d9e9996f4","versionId":"1355429","versionStart":"2019-01-01","quote":"De Vlaamse Regering bepaalt de nadere modaliteiten van dat administratief beroep."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-8855c8981be4759d9e9996f4","versionId":"1355429","versionStart":"2019-01-01","quote":"De beslissing wordt schriftelijk meegedeeld en ze vermeldt de wijze waarop ertegen in rechte kan worden getreden."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-8855c8981be4759d9e9996f4","versionId":"1355429","versionStart":"2019-01-01","quote":"De beslissing is onherroepelijk als er geen vordering bij de rechtbank van eerste aanleg is ingesteld binnen de termijn, vermeld in artikel 1385undecies van het Gerechtelijk Wetboek."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-3e2b0a82b11f536af92c9474","versionId":"1355425","versionStart":"2019-01-01","quote":"Er wordt een heffing ingesteld op de exploitatie van een toegelaten directe lijn die de grenzen van de eigen site overschrijdt, vermeld in artikel 4.5.1, § 2, en die gelegen is in het Vlaamse Gewest."},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-3e2b0a82b11f536af92c9474","versionId":"1355425","versionStart":"2019-01-01","quote":"De beheerder van de directe lijn, vermeld in het eerste lid, die voor de toepassing van dit hoofdstuk de heffingsplichtige is, is de heffing verschuldigd."},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-0752401d8da4c1c0861dd5d2","versionId":"1355429","versionStart":"2019-01-01","quote":"Ter uitvoering van het kohier worden de aanslagbiljetten naar de heffingsplichtigen gestuurd. Deze aanslagbiljetten bevatten:"},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-0752401d8da4c1c0861dd5d2","versionId":"1355429","versionStart":"2019-01-01","quote":"8° de termijn waarin de belastingschuldige bezwaar kan indienen, de benaming en het adres van de entiteit van de Vlaamse administratie die bevoegd is om het bezwaar te ontvangen, en de formaliteiten die daarbij moeten worden nageleefd."},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-ee9c48ce0b60fa4a9ba8a48f","versionId":"1355429","versionStart":"2019-01-01","quote":"§ 3. Als er door deze titel niet van wordt van afgeweken, zijn op deze heffing de bepalingen van titel III van de Vlaamse Codex Fiscaliteit van 13 december 2013 van overeenkomstige toepassing."}],"actor":{"text":"The operator of an authorised direct line crossing the boundaries of its own site (art. 4.5.1, § 2) located in the Flemish Region, who is the levy payer (heffingsplichtige) for title XIV, chapter 3.","evidenceIds":["e1","e6","e7"]},"action":{"text":"May lodge an administrative appeal against the direct-line levy with the Flemish Tax Service. On pain of nullity, the appeal states the levy payer's name, the roll number, the levy year and the grounds of the appeal.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Applies to the levy of art. 14.3.1 on operating an authorised direct line that crosses the boundaries of its own site (art. 4.5.1, § 2) and is located in the Flemish Region.","evidenceIds":["e6"]},{"text":"The Flemish Government sets the further modalities of the administrative appeal.","evidenceIds":["e3"]},{"text":"The assessment notices sent in execution of the roll state the period within which an objection can be lodged, the name and address of the entity of the Flemish administration competent to receive it, and the formalities to be observed (§ 1, third paragraph, 8°).","evidenceIds":["e8","e9"]},{"text":"Unless title XIV derogates, the provisions of title III of the Flemish Tax Code of 13 December 2013 apply mutatis mutandis to this levy (art. 14.3.5 § 3).","evidenceIds":["e10"]}],"timing":[{"text":"Appeal: within three months after the assessment notice was sent.","evidenceIds":["e1"]},{"text":"The decision on the appeal is notified in writing and states how it can be challenged in court; it becomes irrevocable if no claim is brought before the court of first instance within the period referred to in article 1385undecies of the Judicial Code.","evidenceIds":["e4","e5"]}],"limitations":["Article 14.3.5 § 2, for the direct-line levy of article 14.3.1 only (original record lk-6198cbd3-00df-44c5-8244-23f09375d333). The roll deadline is in lk-a49b322a-b61d-4f3e-8b9d-5e3ade924afe and the payment deadline in lk-bda66716-9753-4478-a796-f77bb6d83823.","The further modalities set by the Flemish Government, article 1385undecies of the Judicial Code and title III of the Flemish Tax Code of 13 December 2013 (applied mutatis mutandis by § 3) are not archived and were not read; the length of the court period and any further procedural rules stay unknown. Whether lodging the appeal suspends the payment deadline is not stated in the archived text and stays unknown.","LR5 improvement 2026-12-25: split from the compound record lk-6198cbd3-00df-44c5-8244-23f09375d333 after blind Opus final reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-d83497430b160cf16a1fd9a3) found that it joined the roll deadline of the designated official, the payment deadline of the levy payer and the levy payer's administrative appeal; quotations re-checked against the archived Codex text of art. 14.3.1 (version 1355425) and art. 14.3.5 (version 1355429).","Research proposition, not validated; archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-6198cbd3-00df-44c5-8244-23f09375d333","evidenceIds":["e1","e2","e6","e7"],"note":"Atomic successor of the compound original, from the same archived text."}]}
```

## lk-6198cbd3-00df-44c5-8244-23f09375d333

- inputSha256: `8f1616855c3e413990bd35106fcb0a29d25201734b9a27335dff78145c195f34`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-d8c556b93934b465a332278d (context), flemish-energy-decree-2009/p-0752401d8da4c1c0861dd5d2 (cited), flemish-energy-decree-2009/p-8855c8981be4759d9e9996f4 (cited), flemish-energy-decree-2009/p-a0a378f649789ea8c6e6b1e8 (context), flemish-energy-decree-2009/p-3e2b0a82b11f536af92c9474 (cited), flemish-energy-decree-2009/p-ee9c48ce0b60fa4a9ba8a48f (cited), flemish-energy-decree-2009/p-ec32637ea7b8e688ab9f41e9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6198cbd3-00df-44c5-8244-23f09375d333","kind":"deadline","title":"Direct-line levy (Energy Decree art. 14.3.1): assessment roll before 1 April of the year after the levy year and payment by the direct-line operator within two months after the assessment notice is sent (art. 14.3.5 § 1)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-0752401d8da4c1c0861dd5d2","versionId":"1355429","versionStart":"2019-01-01","quote":"§ 1. Vóór 1 april van het jaar dat volgt op het heffingsjaar, wordt de heffing in het kohier ingeschreven en uitvoerbaar verklaard door de ambtenaar die de Vlaamse Regering daarvoor heeft aangewezen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-0752401d8da4c1c0861dd5d2","versionId":"1355429","versionStart":"2019-01-01","quote":"Ter uitvoering van het kohier worden de aanslagbiljetten naar de heffingsplichtigen gestuurd. Deze aanslagbiljetten bevatten:"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-0752401d8da4c1c0861dd5d2","versionId":"1355429","versionStart":"2019-01-01","quote":"7° de uiterste betaaldatum;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-0752401d8da4c1c0861dd5d2","versionId":"1355429","versionStart":"2019-01-01","quote":"8° de termijn waarin de belastingschuldige bezwaar kan indienen, de benaming en het adres van de entiteit van de Vlaamse administratie die bevoegd is om het bezwaar te ontvangen, en de formaliteiten die daarbij moeten worden nageleefd."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-0752401d8da4c1c0861dd5d2","versionId":"1355429","versionStart":"2019-01-01","quote":"De heffingsplichtige moet de heffing betalen binnen twee maanden nadat het aanslagbiljet is verzonden."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-3e2b0a82b11f536af92c9474","versionId":"1355425","versionStart":"2019-01-01","quote":"Er wordt een heffing ingesteld op de exploitatie van een toegelaten directe lijn die de grenzen van de eigen site overschrijdt, vermeld in artikel 4.5.1, § 2, en die gelegen is in het Vlaamse Gewest."},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-3e2b0a82b11f536af92c9474","versionId":"1355425","versionStart":"2019-01-01","quote":"De beheerder van de directe lijn, vermeld in het eerste lid, die voor de toepassing van dit hoofdstuk de heffingsplichtige is, is de heffing verschuldigd."},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-8855c8981be4759d9e9996f4","versionId":"1355429","versionStart":"2019-01-01","quote":"§ 2. Binnen een termijn van drie maanden nadat het aanslagbiljet is verzonden, kan de heffingsplichtige beroep aantekenen bij de Vlaamse Belastingdienst."},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-ee9c48ce0b60fa4a9ba8a48f","versionId":"1355429","versionStart":"2019-01-01","quote":"§ 3. Als er door deze titel niet van wordt van afgeweken, zijn op deze heffing de bepalingen van titel III van de Vlaamse Codex Fiscaliteit van 13 december 2013 van overeenkomstige toepassing."}],"actor":{"text":"The official the Flemish Government designates (roll); the operator of an authorised direct line crossing the boundaries of its own site (art. 4.5.1, § 2) located in the Flemish Region, who is the levy payer (heffingsplichtige) for title XIV, chapter 3.","evidenceIds":["e1","e5","e6","e7"]},"action":{"text":"Before 1 April of the year after the levy year, the designated official enters the direct-line levy in the assessment roll and declares it enforceable. Assessment notices are sent to the levy payers in execution of the roll; they state, among other things, the final payment date and the objection period, competent entity and formalities. The levy payer pays the levy within two months after the notice was sent.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"Applies to the levy of art. 14.3.1 on operating an authorised direct line that crosses the boundaries of its own site (art. 4.5.1, § 2) and is located in the Flemish Region.","evidenceIds":["e6"]},{"text":"Unless title XIV derogates, the provisions of title III of the Flemish Tax Code of 13 December 2013 apply mutatis mutandis to this levy (art. 14.3.5 § 3).","evidenceIds":["e9"]}],"timing":[{"text":"Roll: before 1 April of the year following the levy year (official).","evidenceIds":["e1"]},{"text":"Payment: within two months after the assessment notice was sent (levy payer).","evidenceIds":["e5"]},{"text":"Administrative appeal: the levy payer may lodge an appeal with the Flemish Tax Service within three months after the assessment notice was sent (art. 14.3.5 § 2).","evidenceIds":["e8"]}],"limitations":["Article 14.3.5 §§ 1 to 3, for the direct-line levy of article 14.3.1 only. The other mandatory notice contents and the roll particulars are in lk-e3b9289d-a1a8-4ed9-8ee8-44f62d0db4aa (roll) or not stated; the formal requirements of the § 2 appeal and the detailed rules the Flemish Government sets for it were not read.","LR5 improvement 2026-12-24: after blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-1e858cfaa01add3f935b7109) the record is scoped to the art. 14.3.1 direct-line levy and its operator as levy payer, with the § 2 appeal period and the § 3 reference to title III of the Flemish Tax Code; the roll and payment deadlines stay together as one § 1 assessment sequence with the actor of each named.","LR5 improvement 2026-12-25: split into lk-a49b322a-b61d-4f3e-8b9d-5e3ade924afe (roll deadline of the designated official), lk-bda66716-9753-4478-a796-f77bb6d83823 (payment deadline of the levy payer) and lk-616698a5-b136-42a6-ae3c-3cb4d288b2b5 (administrative appeal, with the § 2 nullity requirements and the decision rules) after blind Opus final reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-d83497430b160cf16a1fd9a3) found the record compound. The original text is kept for history.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining three rules of art. 14.3.5 with different actors and modalities: the designated official's roll deadline (§ 1, first paragraph), the levy payer's payment deadline (§ 1, last paragraph) and the levy payer's administrative appeal (§ 2); blind Opus final reviews claude-w25-rev-a and claude-w25-rev-b (SPLIT) asked for separate records. Original meaning and history are kept.","successorIds":["lk-a49b322a-b61d-4f3e-8b9d-5e3ade924afe","lk-bda66716-9753-4478-a796-f77bb6d83823","lk-616698a5-b136-42a6-ae3c-3cb4d288b2b5"]}}
```

## lk-7f187cb1-0c3c-45c1-84be-444ed249ec66

- inputSha256: `35eb16ea62df7bfc714f8cff642f2d2f13bd05d1bcde76fcca5987f6c7ae51df`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-cf622d7d058916cb5ee273a9 (context), flemish-vlarebo-2007/p-bebb0078352e4f28b8f4d039 (cited), flemish-vlarebo-2007/p-ee374e41aeb1d57d6b01e3dd (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7f187cb1-0c3c-45c1-84be-444ed249ec66","kind":"reference","title":"VLAREBO Annex I: historical rubric 5.5. category B","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-bebb0078352e4f28b8f4d039","versionId":"1356683","versionStart":"2019-04-01","quote":"5.5."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-bebb0078352e4f28b8f4d039","versionId":"1356683","versionStart":"2019-04-01","quote":"Fabricage van pesticiden"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-bebb0078352e4f28b8f4d039","versionId":"1356683","versionStart":"2019-04-01","quote":"B"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"De volgende inrichtingen worden voor de toepassing van het Bodemdecreet en dit besluit niet beschouwd als risico-inrichtingen"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."}],"actor":{"text":"Installation matching archived rubric 5.5.: Fabricage van pesticiden","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"The archived table lists category B for this rubric.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Actual installation, scope and historical rubric exceptions must match.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"Article 21, first paragraph, 1° VLAREBO places in Annex I only risk installations whose operation began before 1 June 2015; under 2°, those whose operation began after 31 May 2015 are listed in column 8 of the classification list of Article 5.2.1, § 1 of the decree of 5 April 1995, which is not archived here, so nothing is stated about them. The rubric number is indicative only (Annex I footnote (1)); the description controls.","evidenceIds":["e4","e6","e8","e9"]}],"exceptions":[{"text":"Under Article 21, second paragraph VLAREBO, the following are not risk installations for the Soil Decree and VLAREBO: installations closed before 11 February 1946; temporary installations and activities as referred to in Article 5.1.1, 11° of Title V of the decree of 5 April 1995; mobile or movable installations or activities as referred to in Article 5.1.1, 10° of that Title; the use of waste for functional paving on top of existing soil where the waste is clearly distinguishable from the soil material; and installations within soil-remediation works for which the conformity certificate of the soil-remediation project or limited soil-remediation project counts as notification or environmental permit.","evidenceIds":["e10","e11","e12","e13","e14","e15"]},{"text":"Annex I footnote (4) makes the explanations, notes and exceptions in the description of the corresponding rubric of the VLAREM I Annex 1 classification list as in force on 31 May 2015 apply. That list is not archived, so any rubric-specific exception for rubric 5.5. is UNKNOWN.","evidenceIds":["e7"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy, and every ten years.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 6, row 9 (global row 214); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1).","Annex I also lists, in the same table, rubric 5.1. (preparing or formulating pesticides, other than in rubric 5.4) and rubric 5.4. (production of pesticides by annual capacity), both category B; an actual installation may match more than one of these rows.","LR5 improvement 2026-12-25: added the Article 21 VLAREBO scope (first paragraph, 1° and 2°) and exclusions (second paragraph, 1° to 5°), version 1494946, and the Annex I footnotes (1) and (4), with the VLAREM I import as UNKNOWN; application start moved to the Article 21 version start."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e8","e9","e10","e11","e12","e13","e14","e15"],"note":"Start of the archived Codex Vlaanderen version 1494946 of Article 21 VLAREBO, the latest start among the quoted passages. This is the day from which all quoted versions apply together, not the day the classification first applied. The Annex I row, introduction, legend and footnotes are quoted from the annex version of 1 April 2019; the amending decrees are not archived, and earlier wordings may have applied before these dates."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-980fbcef-94d1-415d-b74d-63853d1810e8

- inputSha256: `41e2ad19e15b81367af7a9903d2a6251f9b355c01c02b9f702086768c33398b5`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-bcac16dd30d64c7b461160b9 (cited), flemish-energy-decree-2009/p-e76a59148df89d5c3826137c (cited), flemish-energy-decree-2009/p-aa72138201df27a64d741adc (cited), flemish-energy-decree-2009/p-4adea19bbfc2e205a94e84b4 (context), flemish-energy-decree-2009/p-e87e8275531ddfa07544884c (cited), flemish-energy-decree-2009/p-ef313a77c9eba4eba35507b0 (cited), flemish-energy-decree-2009/p-05bd152b59ac465bac020be7 (context), flemish-energy-decree-2010/p-04271d4e7d9cf05abec5eebd (context), flemish-energy-decree-2010/p-e0ccf5fc26a13e66f221c542 (cited), flemish-energy-decree-2010/p-d5682d0fd52f5d7b03b74318 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-980fbcef-94d1-415d-b74d-63853d1810e8","kind":"deadline","title":"Distribution network operator pays a well-founded prolonged-outage compensation claim within 60 days after it was filed (Flemish Energy Decree art. 4.1.11/5 § 3, second sentence)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-e76a59148df89d5c3826137c","versionId":"1540832","versionStart":"2026-03-21","quote":"Binnen zestig dagen die volgen op de indiening van de aanvraag, wordt de vergoeding door de distributienetbeheerder betaald als de aanvraag gegrond is."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-e87e8275531ddfa07544884c","versionId":"1540832","versionStart":"2026-03-21","quote":"§ 1. De netbeheerder is de netgebruiker, aangesloten op het distributienet, een vergoeding verschuldigd in geval van een niet-geplande stroomonderbreking met technische oorzaak van minstens vier uur."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-bcac16dd30d64c7b461160b9","versionId":"1540832","versionStart":"2026-03-21","quote":"§ 2. De vergoedingsplicht, vermeld in paragraaf 1, geldt niet in geval van een onderbreking als gevolg van een noodsituatie of overmacht, zoals omschreven in de technische reglementen."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-aa72138201df27a64d741adc","versionId":"1540832","versionStart":"2026-03-21","quote":"De Vlaamse Regering bepaalt, na advies van de Vlaamse Nutsregulator, de voorwaarden en de procedure tot indiening van de aanvraag van de vergoeding."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-ef313a77c9eba4eba35507b0","versionId":"1540833","versionStart":"2026-03-21","quote":"De bepalingen van onderafdeling III tot en met V, VII en VIII gelden behoudens andersluidende contractuele bepalingen."},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-e0ccf5fc26a13e66f221c542","versionId":"1272988","versionStart":"2015-08-20","quote":"De vergoeding wordt door de distributienetbeheerder aan de aanvrager betaald binnen zestig kalenderdagen die volgen op de indiening van een volledige aanvraag, als de aanvraag ontvankelijk en gegrond is."}],"actor":{"text":"Distribution network operator (distributienetbeheerder) that received the claim.","evidenceIds":["e1"]},"action":{"text":"Pay the compensation within sixty days following the filing of the claim if the claim is well founded.","evidenceIds":["e1"]},"conditions":[{"text":"The claim concerns the compensation of art. 4.1.11/5 § 1: it is owed to a network user connected to the distribution network for an unplanned power interruption with a technical cause of at least four hours.","evidenceIds":["e2"]},{"text":"The claim follows the conditions and procedure for filing that the Flemish Government sets after advice of the Vlaamse Nutsregulator (art. 4.1.11/5 § 4, second paragraph). The Energiebesluit of 19 November 2010, art. 3.1.43 § 4, third paragraph (version 1272988 from 20 August 2015, no end date), provides that the operator pays the compensation within sixty calendar days following the filing of a complete claim, if the claim is admissible and well founded. Whether that wording departs from the decree's period counted from the filing of the claim was not assessed. Other implementing rules were not checked, so they are UNKNOWN.","evidenceIds":["e4","e6"]},{"text":"The claim is well founded.","evidenceIds":["e1"]}],"exceptions":[{"text":"Art. 4.1.11/5 § 2: no compensation is owed for an interruption caused by an emergency or force majeure as defined in the technical regulations. The technical regulations were not read, so what counts as an emergency or force majeure there is UNKNOWN.","evidenceIds":["e3"]},{"text":"Art. 4.1.11/2, first paragraph: the provisions of onderafdelingen III to V, VII and VIII (art. 4.1.11/5 is in onderafdeling V, 'Forfaitaire vergoeding bij langdurige stroomonderbreking') apply save contrary contractual provisions. Whether and how a contract derogates from this rule is UNKNOWN.","evidenceIds":["e5"]}],"timing":[{"text":"Within 60 days following the filing of the claim.","evidenceIds":["e1"]}],"limitations":["The compensation amounts of § 1 and the operator's subrogation under § 4, first paragraph, are not part of this record.","A construction company is the beneficiary of this duty, not its addressee, when it is a network user connected to the distribution network.","LR5 improvement 2026-12-24: created as the operator-side successor of lk-b4a25a39-f4ac-4f36-b245-73a03ecce3e1 after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-feccf9c63ed91fe97fce590b) found that record joined the network user's 30-day filing deadline and the operator's 60-day payment duty.","Art. 4.1.11/2, second paragraph (version 1540833 from 21 March 2026), states that these provisions do not exclude the application of other legal provisions and also contains a cap per incident and a rule against compensation beyond full reparation; those rules and any other legal basis for compensation are not part of this record.","The operator's acknowledgement within ten working days, its notice of an inadmissible or incomplete claim and its written notice of payment with the calculation method (Energiebesluit art. 3.1.43 § 4) are not part of this record.","LR5 improvement 2026-12-25: final review claude-w25-rev-a (package lp-5b86c1b439f675bf58a9d0d1, finding f1) found the onderafdeling-wide contractual derogation of art. 4.1.11/2, first paragraph, missing; it is now an exception, art. 4.1.11/2, second paragraph, is named in the limitations, and the implementing rule of Energiebesluit art. 3.1.43 § 4, third paragraph, is quoted.","Archived Codex wording only (version 1540832 from 21 March 2026, no end date). Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b4a25a39-f4ac-4f36-b245-73a03ecce3e1","evidenceIds":["e1"],"note":"Atomic successor: art. 4.1.11/5 § 3, second sentence (operator pays a well-founded claim within 60 days)."}]}
```

## lk-a49b322a-b61d-4f3e-8b9d-5e3ade924afe

- inputSha256: `84dc3adbcf43dffc781000fe35e4ac079597f27bd77e20aef6eeb9ab23ba7064`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-d8c556b93934b465a332278d (context), flemish-energy-decree-2009/p-0752401d8da4c1c0861dd5d2 (cited), flemish-energy-decree-2009/p-8855c8981be4759d9e9996f4 (context), flemish-energy-decree-2009/p-a0a378f649789ea8c6e6b1e8 (context), flemish-energy-decree-2009/p-3e2b0a82b11f536af92c9474 (cited), flemish-energy-decree-2009/p-ee9c48ce0b60fa4a9ba8a48f (cited), flemish-energy-decree-2009/p-ec32637ea7b8e688ab9f41e9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a49b322a-b61d-4f3e-8b9d-5e3ade924afe","kind":"deadline","title":"Direct-line levy (Energy Decree art. 14.3.1): the designated official enters the levy in the assessment roll and declares it enforceable before 1 April of the year after the levy year (art. 14.3.5 § 1, first paragraph)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-0752401d8da4c1c0861dd5d2","versionId":"1355429","versionStart":"2019-01-01","quote":"§ 1. Vóór 1 april van het jaar dat volgt op het heffingsjaar, wordt de heffing in het kohier ingeschreven en uitvoerbaar verklaard door de ambtenaar die de Vlaamse Regering daarvoor heeft aangewezen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-3e2b0a82b11f536af92c9474","versionId":"1355425","versionStart":"2019-01-01","quote":"Er wordt een heffing ingesteld op de exploitatie van een toegelaten directe lijn die de grenzen van de eigen site overschrijdt, vermeld in artikel 4.5.1, § 2, en die gelegen is in het Vlaamse Gewest."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-0752401d8da4c1c0861dd5d2","versionId":"1355429","versionStart":"2019-01-01","quote":"Ter uitvoering van het kohier worden de aanslagbiljetten naar de heffingsplichtigen gestuurd. Deze aanslagbiljetten bevatten:"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-ee9c48ce0b60fa4a9ba8a48f","versionId":"1355429","versionStart":"2019-01-01","quote":"§ 3. Als er door deze titel niet van wordt van afgeweken, zijn op deze heffing de bepalingen van titel III van de Vlaamse Codex Fiscaliteit van 13 december 2013 van overeenkomstige toepassing."}],"actor":{"text":"The official the Flemish Government designates for this purpose.","evidenceIds":["e1"]},"action":{"text":"Enters the direct-line levy in the assessment roll and declares it enforceable before 1 April of the year after the levy year. Assessment notices are sent to the levy payers in execution of the roll.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Applies to the levy of art. 14.3.1 on operating an authorised direct line that crosses the boundaries of its own site (art. 4.5.1, § 2) and is located in the Flemish Region.","evidenceIds":["e2"]},{"text":"Unless title XIV derogates, the provisions of title III of the Flemish Tax Code of 13 December 2013 apply mutatis mutandis to this levy (art. 14.3.5 § 3).","evidenceIds":["e4"]}],"timing":[{"text":"Before 1 April of the year following the levy year.","evidenceIds":["e1"]}],"limitations":["Article 14.3.5 § 1, first paragraph, and the sentence on sending the assessment notices, for the direct-line levy of article 14.3.1 only (original record lk-6198cbd3-00df-44c5-8244-23f09375d333). The roll particulars required on pain of nullity are in lk-e3b9289d-a1a8-4ed9-8ee8-44f62d0db4aa; the levy payer's payment deadline is in lk-bda66716-9753-4478-a796-f77bb6d83823 and the administrative appeal in lk-616698a5-b136-42a6-ae3c-3cb4d288b2b5. The notice contents (§ 1, 1° to 8°) are not stated here.","Title III of the Flemish Tax Code of 13 December 2013, applied mutatis mutandis by § 3, is not archived and was not read; whether it adds to or changes this deadline stays unknown.","LR5 improvement 2026-12-25: split from the compound record lk-6198cbd3-00df-44c5-8244-23f09375d333 after blind Opus final reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-d83497430b160cf16a1fd9a3) found that it joined the roll deadline of the designated official, the payment deadline of the levy payer and the levy payer's administrative appeal; quotations re-checked against the archived Codex text of art. 14.3.1 (version 1355425) and art. 14.3.5 (version 1355429).","Research proposition, not validated; archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-6198cbd3-00df-44c5-8244-23f09375d333","evidenceIds":["e1","e3"],"note":"Atomic successor of the compound original, from the same archived text."}]}
```

## lk-bda66716-9753-4478-a796-f77bb6d83823

- inputSha256: `790caffb03858163dbbdc7d05f8db1e3938fee8087680fdcb984f98e139f187a`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-d8c556b93934b465a332278d (context), flemish-energy-decree-2009/p-0752401d8da4c1c0861dd5d2 (cited), flemish-energy-decree-2009/p-8855c8981be4759d9e9996f4 (context), flemish-energy-decree-2009/p-a0a378f649789ea8c6e6b1e8 (context), flemish-energy-decree-2009/p-3e2b0a82b11f536af92c9474 (cited), flemish-energy-decree-2009/p-ee9c48ce0b60fa4a9ba8a48f (cited), flemish-energy-decree-2009/p-ec32637ea7b8e688ab9f41e9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bda66716-9753-4478-a796-f77bb6d83823","kind":"deadline","title":"Direct-line levy (Energy Decree art. 14.3.1): the direct-line operator as levy payer pays the levy within two months after the assessment notice is sent (art. 14.3.5 § 1, last paragraph)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-0752401d8da4c1c0861dd5d2","versionId":"1355429","versionStart":"2019-01-01","quote":"De heffingsplichtige moet de heffing betalen binnen twee maanden nadat het aanslagbiljet is verzonden."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-3e2b0a82b11f536af92c9474","versionId":"1355425","versionStart":"2019-01-01","quote":"Er wordt een heffing ingesteld op de exploitatie van een toegelaten directe lijn die de grenzen van de eigen site overschrijdt, vermeld in artikel 4.5.1, § 2, en die gelegen is in het Vlaamse Gewest."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-3e2b0a82b11f536af92c9474","versionId":"1355425","versionStart":"2019-01-01","quote":"De beheerder van de directe lijn, vermeld in het eerste lid, die voor de toepassing van dit hoofdstuk de heffingsplichtige is, is de heffing verschuldigd."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-0752401d8da4c1c0861dd5d2","versionId":"1355429","versionStart":"2019-01-01","quote":"Ter uitvoering van het kohier worden de aanslagbiljetten naar de heffingsplichtigen gestuurd. Deze aanslagbiljetten bevatten:"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-0752401d8da4c1c0861dd5d2","versionId":"1355429","versionStart":"2019-01-01","quote":"7° de uiterste betaaldatum;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-ee9c48ce0b60fa4a9ba8a48f","versionId":"1355429","versionStart":"2019-01-01","quote":"§ 3. Als er door deze titel niet van wordt van afgeweken, zijn op deze heffing de bepalingen van titel III van de Vlaamse Codex Fiscaliteit van 13 december 2013 van overeenkomstige toepassing."}],"actor":{"text":"The operator of an authorised direct line crossing the boundaries of its own site (art. 4.5.1, § 2) located in the Flemish Region, who is the levy payer (heffingsplichtige) for title XIV, chapter 3, and owes the levy.","evidenceIds":["e2","e3"]},"action":{"text":"Pays the direct-line levy within two months after the assessment notice was sent.","evidenceIds":["e1"]},"conditions":[{"text":"Applies to the levy of art. 14.3.1 on operating an authorised direct line that crosses the boundaries of its own site (art. 4.5.1, § 2) and is located in the Flemish Region.","evidenceIds":["e2"]},{"text":"The assessment notices are sent to the levy payers in execution of the roll and state, among other things, the final payment date (§ 1, third paragraph, 7°).","evidenceIds":["e4","e5"]},{"text":"Unless title XIV derogates, the provisions of title III of the Flemish Tax Code of 13 December 2013 apply mutatis mutandis to this levy (art. 14.3.5 § 3).","evidenceIds":["e6"]}],"timing":[{"text":"Within two months after the assessment notice was sent.","evidenceIds":["e1"]}],"limitations":["Article 14.3.5 § 1, last paragraph, for the direct-line levy of article 14.3.1 only (original record lk-6198cbd3-00df-44c5-8244-23f09375d333). The roll deadline is in lk-a49b322a-b61d-4f3e-8b9d-5e3ade924afe and the administrative appeal in lk-616698a5-b136-42a6-ae3c-3cb4d288b2b5. The levy rates of art. 14.3.2 are not stated here.","Title III of the Flemish Tax Code of 13 December 2013, applied mutatis mutandis by § 3, is not archived and was not read; the consequences of late payment, such as any interest or recovery rules, stay unknown.","LR5 improvement 2026-12-25: split from the compound record lk-6198cbd3-00df-44c5-8244-23f09375d333 after blind Opus final reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-d83497430b160cf16a1fd9a3) found that it joined the roll deadline of the designated official, the payment deadline of the levy payer and the levy payer's administrative appeal; quotations re-checked against the archived Codex text of art. 14.3.1 (version 1355425) and art. 14.3.5 (version 1355429).","Research proposition, not validated; archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-6198cbd3-00df-44c5-8244-23f09375d333","evidenceIds":["e1","e2","e3"],"note":"Atomic successor of the compound original, from the same archived text."}]}
```

## lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385

- inputSha256: `b3190b43b30405ea083b2a7af868f6592097d3426dc6a2967485c5a697df5cd1`
- dependencyDigests: `{"lk-2b816006-73e9-4802-992d-abeedc16bb2f": "4e27bcecff2ad3b641e6268a191d0c8d4f57f2753e45be5416f6bfa3bb8a31a5"}`
- passages: flemish-vlarem-ii-1995/p-3c70bc5d0260b18722a80c34 (context), flemish-vlarem-ii-1995/p-81b6bad31d0cf4cf49f9650f (cited), flemish-vlarem-ii-1995/p-47b41c6dcc4cef7f7b796aea (context), flemish-vlarebo-2007/p-219013ce0d38d0a56b7e895d (cited), flemish-vlarebo-2007/p-190e473b2c77fe39c29bc926 (cited), flemish-vlarebo-2007/p-2bd4eaeb9b52bfb1552de0d6 (context), flemish-vlarem-ii-1995/p-f6480546b3323e0e3525f091 (context), flemish-vlarem-ii-1995/p-28136c51a8ff752e516df673 (cited), flemish-vlarem-ii-1995/p-dfc476515043af462dff1c4d (context), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-9691dbddea79ed479596f1e5 (context), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-ed608898a619ca194c9ecd1c (cited), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-ee0280d08b9e5c6b36bd2608 (context), flemish-vlarebo-2007/p-7c21b9303488b3b4e7943c64 (context), flemish-vlarebo-2007/p-d4d36ee8808c791007c86619 (cited), flemish-vlarebo-2007/p-81a9c9b89244205e13290fee (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-dce52fb2da8241181835cde1 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-8918b0477220c437d33bb508 (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-d5cc24eddf8b254da35b1d3e (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-0b1044a25c32b00e726f689d (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-d4396a3fdaa7e9fac50b3c3c (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-791d2742311f93d63e7bfd92 (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-e37f9dc2f47b859f328695fb (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-ad42f094a977d869041f4ce8 (cited), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-f39a341ae24ee37e217d2396 (context), flemish-vlarebo-2007/p-e3a53afd7249bb400305329b (context), flemish-vlarebo-2007/p-bec5af8153da5412d4e43dc7 (cited), flemish-vlarebo-2007/p-2cbe065bf1affb44895dc88f (context), flemish-vlarem-ii-1995/p-3a6d192b84dcdb5e83ea6b86 (context), flemish-vlarem-ii-1995/p-59ce9ca44525dc3de2016390 (cited), flemish-vlarem-ii-1995/p-d06f68e6f91a5127c2d98cd6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385","kind":"obligation","title":"VLAREM II art. 5.60.2, first, second, third, fifth and sixth paragraphs (version from 26 November 2022), rubric 60 pit fillings: the operator fills only with non-polluted soil materials (physically separated or cleaned soil meeting the physical conditions of VLAREBO art. 162, with stab-proof soil when filling in the dry) that meet the VLAREBO annex V free-use values; below the top 150 cm (extendable by the permit to 2 m) the permit may allow up to 80 % of the remediation standards for destination types I-III or the type III values for types IV-V, and may set stricter values; soil above the annex V values used under such a deviation must also meet the five conditions of VLAREBO art. 161, § 2","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-81b6bad31d0cf4cf49f9650f","versionStart":"2022-11-26","quote":"Groeven, graverijen, uitgravingen of andere putten mogen geheel of gedeeltelijk opgevuld worden met niet-verontreinigde bodemmaterialen, meer bepaald bodemmaterialen die een fysische scheiding hebben ondergaan en gereinigde bodemmaterialen die voor de fysische samenstelling voldoen aan de voorwaarden, vermeld in artikel 162 van het VLAREBO-besluit van 14 december 2007."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-81b6bad31d0cf4cf49f9650f","versionStart":"2022-11-26","quote":"In den droge wordt er opgevuld met steekvaste bodemmaterialen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-81b6bad31d0cf4cf49f9650f","versionStart":"2022-11-26","quote":"Wat de chemische samenstelling betreft, voldoen de bodematerialen aan de waarden voor vrij gebruik van bodemmaterialen, vermeld in bijlage V van het VLAREBO-besluit van 14 december 2007."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-81b6bad31d0cf4cf49f9650f","versionStart":"2022-11-26","quote":"Behalve voor de bovenste laag van 150 cm waarvoor met toepassing van het standstillbeginsel de actuele milieukwaliteit moet worden gerespecteerd, kan in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit van de waarden, vermeld in het tweede lid, afgeweken worden :\n1° voor groeven, graverijen, uitgravingen of andere putten die conform hun nabestemming ingedeeld worden in bestemmingstype I, II en III, tot maximaal 80 % van de overeenstemmende bodemsaneringsnormen van het overeenkomstige bestemmingstype, vermeld in bijlage IV van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming;\n2° voor groeven, graverijen, uitgravingen of andere putten die conform hun nabestemming ingedeeld worden in bestemmingstype IV en V, tot maximaal de waarden voor bestemmingstype III, vermeld in bijlage IV van hetzelfde besluit."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-81b6bad31d0cf4cf49f9650f","versionStart":"2022-11-26","quote":"Tevens kunnen op basis van de geologische en hy­dro­geolo­gische gegevens van de inplantingsplaats of op basis van de kwetsbaarheid van het grondwater in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit strengere waarden worden be­paald."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-81b6bad31d0cf4cf49f9650f","versionStart":"2022-11-26","quote":"In functie van de plaatselijke omstandigheden en de beoogde vegetatie kan in de vergunning de bovenste laag van 150 cm waarvoor met toepassing van het standstillbeginsel de actuele milieukwaliteit moet worden gerespecteerd, tot 2 meter uitgebreid worden."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-190e473b2c77fe39c29bc926","versionId":"1356533","versionStart":"2019-04-01","quote":"Met behoud van de toepassing van de voorwaarden, vermeld in artikel 161, kunnen bodemmaterialen alleen als bodem worden gebruikt onder de drie volgende voorwaarden :"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-190e473b2c77fe39c29bc926","versionId":"1356533","versionStart":"2019-04-01","quote":"1° het gehalte aan stenen die niet van nature aanwezig zijn, bedraagt maximaal vijf massaprocent;\n2° de afmeting van de stenen die niet van nature aanwezig zijn, is niet groter dan vijftig millimeter. Voor de opvulling van een groeve, graverij, uitgraving of andere put, vergund conform rubriek 60 van bijlage 1 van VLAREM II, kunnen, behalve voor de bovenste laag van 150 centimeter, de stenen die niet van nature aanwezig zijn, een afmeting van maximaal tweehonderd millimeter hebben, op voorwaarde dat het gehalte aan die grotere stenen maximaal één massaprocent bedraagt;\n3° het gehalte aan andere bodemvreemde materialen bedraagt maximaal één massa- en volumeprocent."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28136c51a8ff752e516df673","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen, ingedeeld onder rubriek 60 van de indelingslijst."},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Het diepste punt van de onderkant van de put bevindt zich op minimaal 1,5 m beneden het maaiveld. Hierbij wordt gekeken naar het diepste punt op het moment vóór de eerste opvulling."},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"60. | 1° | | met een capaciteit van 1000 tot en met 10.000 m³ | | 2"},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"60. | 2° | | met een capaciteit van meer dan 10.000 m³ | | 1"},{"id":"e13","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Opmerking: Als afvalstoffen worden gebruikt voor de opvulling, geldt rubriek 2."},{"id":"e14","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Onder deze rubriek valt niet het gebruik van bodemmaterialen in het kader van functionele ophogingen en aanvullingen die worden uitgevoerd boven het maaiveld met als doel terreinen bouwrijp te maken of een grond- of bouwwerk te realiseren."},{"id":"e15","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Het volledig of gedeeltelijk opvullen met bodemmaterialen die voldoen aan de voorwaarden voor het gebruik als bodem, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007, van constructies die zich onder het maaiveld bevinden en die (al dan niet tijdelijk) vrij komen te liggen in het kader van bouw- of sloopwerken (bijvoorbeeld kelders) vallen niet onder deze rubriek."},{"id":"e16","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"volledig of gedeeltelijk opvullen van groeven, graverijen en andere putten Voor de toepassing van deze rubriek wordt met put bedoeld: een diepte die in de grond gemaakt is (met inbegrip van waterplassen en vijvers), al dan niet waterhoudend."},{"id":"e17","sourceId":"flemish-vlarebo-2007","passageId":"p-d4d36ee8808c791007c86619","versionId":"1356702","versionStart":"2019-04-01","quote":"Art. 4/1. In afwijking van artikel 2 en 4 worden de groeven, graverijen, uitgravingen en andere putten, vergund volgens rubriek 60 van bijlage 1 van Vlarem II, die liggen in bestemmingstype I of II volledig in bestemmingstype III ingedeeld, tenzij ze liggen in waterwingebieden en beschermingszones type I, II en III, afgebakend conform het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering en vergunning voor het gebruik van grondwater en de afbakening van waterwingebieden en beschermingszones."},{"id":"e18","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-8918b0477220c437d33bb508","quote":"21° indelingsrubriek 60 wordt vervangen door wat volgt:"},{"id":"e19","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-d4396a3fdaa7e9fac50b3c3c","versionStart":"2024-10-06","quote":"Een aanvraag van een omgevingsvergunning of een melding die ingediend is voor de datum van de inwerkingtreding van een relevante wijzigingsbepaling van dit besluit, wordt behandeld en beslist op basis van de indelingslijst die opgenomen is in bijlage 1 bij het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, zoals die geldig was op het tijdstip waarop de aanvraag of melding is ingediend."},{"id":"e20","sourceId":"flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30","passageId":"p-ad42f094a977d869041f4ce8","quote":"treden in werking op 8 april 2025"},{"id":"e21","sourceId":"flemish-vlarebo-2007","passageId":"p-bec5af8153da5412d4e43dc7","versionId":"1356532","versionStart":"2019-04-01","quote":"§ 2. Bodemmaterialen die concentraties van stoffen bevatten die hoger zijn dan de waarden, vermeld in bijlage V, die bij dit besluit is gevoegd, of waarvan men weet of redelijkerwijs kan aannemen dat ze verontreinigende stoffen bevatten die niet vermeld zijn in de voormelde bijlage V, kunnen als bodem worden gebruikt onder de vijf volgende voorwaarden :"},{"id":"e22","sourceId":"flemish-vlarebo-2007","passageId":"p-bec5af8153da5412d4e43dc7","versionId":"1356532","versionStart":"2019-04-01","quote":"1° het gebruik van de bodemmaterialen veroorzaakt geen bijkomende verontreiniging van het grondwater;\n2° de mogelijke blootstelling aan de verontreinigende stoffen levert geen bijkomend risico op;"},{"id":"e23","sourceId":"flemish-vlarebo-2007","passageId":"p-bec5af8153da5412d4e43dc7","versionId":"1356532","versionStart":"2019-04-01","quote":"3° de concentraties van stoffen in de bodemmaterialen lager dan of gelijk aan 80% van de overeenstemmende bodemsaneringsnormen van het bestemmingstype waarin de ontvangende grond wordt ingedeeld conform de bepalingen van bijlage IV, die bij dit besluit is gevoegd. Voor de concentraties aan zware metalen of metalloïden die van nature aanwezig zijn, kan daarvan afgeweken worden tot de waarde van de natuurlijke concentraties in de bodem;"},{"id":"e24","sourceId":"flemish-vlarebo-2007","passageId":"p-bec5af8153da5412d4e43dc7","versionId":"1356532","versionStart":"2019-04-01","quote":"4° de gemiddelde concentraties van stoffen in de bodemmaterialen zijn lager dan of gelijk aan de concentraties in de ontvangende grond. Voor de opvulling van een groeve, graverij, uitgraving of andere put, vergund conform rubriek 60 van bijlage 1 van VLAREM II, die ligt in bestemmingstype I, II of III, kan daarvan afgeweken worden tot 80% van de overeenstemmende bodemsaneringsnormen van het bestemmingstype waarin de groeve, graverij, uitgraving of andere put wordt ingedeeld. Voor de opvulling van een groeve, graverij, uitgraving of andere put, vergund conform rubriek 60 van bijlage 1 van VLAREM II, die ligt in bestemmingstype IV of V, kan daarvan afgeweken worden tot maximaal de waarden van bijlage IV voor bestemmingstype III;"},{"id":"e25","sourceId":"flemish-vlarebo-2007","passageId":"p-bec5af8153da5412d4e43dc7","versionId":"1356532","versionStart":"2019-04-01","quote":"5° de bodemmaterialen worden vóór het gebruik als bodem gereinigd door gebruik te maken van de beste beschikbare technieken die geen overmatig hoge kosten met zich meebrengen als ze concentraties van stoffen bevatten die hoger zijn dan de waarden, vermeld in bijlage IV, die bij dit besluit is gevoegd, voor bestemmingstype III of als ze concentraties van verontreinigende stoffen bevatten die niet vermeld zijn in bijlage V, die bij dit besluit is gevoegd, waardoor ze niet aan de voorwaarden, vermeld in punt 1° en 2°, voor het gebruik als bodem voldoen. Als de bodemmaterialen niet reinigbaar zijn door gebruik te maken van de beste beschikbare technieken die geen overmatig hoge kosten met zich meebrengen, worden de bodemmaterialen beheerd conform de bepalingen van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen."},{"id":"e26","sourceId":"flemish-vlarebo-2007","passageId":"p-219013ce0d38d0a56b7e895d","versionId":"1356532","versionStart":"2019-04-01","quote":"Er wordt nagegaan of aan de voorwaarden, vermeld in paragraaf 2, is voldaan aan de hand van een technisch verslag en een studie van de ontvangende grond."},{"id":"e27","sourceId":"flemish-vlarem-ii-1995","passageId":"p-59ce9ca44525dc3de2016390","versionStart":"2019-04-01","quote":"2° alle bepalingen van titel III, hoofdstuk XIII, van het VLAREBO-besluit van 14 december 2007 zijn nageleefd;"}],"actor":{"text":"The operator of an installation classified under rubric 60 that wholly or partly fills a quarry, excavation or other pit.","evidenceIds":["e1","e9"]},"action":{"text":"Fills the pit with non-polluted soil materials only: soil that has undergone physical separation or cleaned soil that meets the physical-composition conditions of VLAREBO art. 162, using stab-proof (steekvaste) soil materials when filling in the dry, and whose chemical composition meets the free-use values of VLAREBO annex V.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Physical composition under VLAREBO art. 162 (version from 1 April 2019): foreign stones at most 5 mass % and at most 50 mm; other foreign materials at most 1 mass and volume %; for a rubric 60 filling, outside the top 150 cm, foreign stones may be up to 200 mm if those larger stones are at most 1 mass %. Art. 162 applies without prejudice to art. 161.","evidenceIds":["e7","e8"]},{"text":"Chemical composition: the free-use values of VLAREBO annex V.","evidenceIds":["e3"]},{"text":"The permit may set stricter values on the basis of the geological and hydrogeological data of the site or the vulnerability of the groundwater.","evidenceIds":["e5"]},{"text":"Scope: chapter 5.60 of VLAREM II applies only to installations classified under rubric 60 of the classification list (art. 5.60.1).","evidenceIds":["e9"]},{"text":"Rubric 60 (version from 3 November 2026) covers the whole or partial filling of quarries, excavations and other pits, a pit being a hollow made in the ground (including water bodies and ponds, with or without water) whose deepest point, measured before the first filling, lies at least 1.5 m below ground level; capacity 1,000 to 10,000 m³ is class 2 and more than 10,000 m³ class 1. The rubric lists no class below 1,000 m³.","evidenceIds":["e16","e10","e11","e12"]},{"text":"Transitional rule for the rubric 60 wording: the current rubric 60 text (pit definition with the 1.5 m depth criterion, waste remark, functional-raising and cellar exclusions) was substituted by art. 55, 21° of the Flemish government decree of 21 June 2024, in force on 8 April 2025 under the ministerial decree of 30 September 2024; under art. 68 of the 2024 decree, a permit application or notification filed before that date is handled and decided on the basis of the classification list as valid when it was filed.","evidenceIds":["e18","e19","e20"]}],"exceptions":[{"text":"Except for the top layer of 150 cm, where under the standstill principle the current environmental quality must be respected, the environmental permit may deviate from the annex V free-use values: up to 80 % of the soil remediation standards of the matching destination type (VLAREBO annex IV) for pits that by their after-use fall in destination type I, II or III, and up to the destination type III values for pits in destination type IV or V. Linked rule (VLAREBO annex IV, art. 4/1, version from 1 April 2019): by derogation from annex IV, arts. 2 and 4, quarries, excavations and other pits permitted under rubric 60 that lie in destination type I or II are classified wholly in destination type III, unless they lie in water-catchment areas or protection zones type I, II or III delimited under the Flemish government decree of 27 March 1985; outside those zones the annex IV classification of such a pit is therefore type III, so the ceiling of 1° would be read against the type III standards. How art. 4/1 combines with art. 5.60.2's classification 'conform hun nabestemming' (by after-use) is not settled by the text; this is an open question and Flie does not choose a reading.","evidenceIds":["e4","e17"]},{"text":"Linked rule for soil above the annex V values (VLAREBO art. 161, §§ 2 and 4, version from 1 April 2019): a rubric 60 installation may accept soil materials only if all provisions of VLAREBO title III, chapter XIII are complied with (VLAREM II art. 5.60.3, § 2, 2°), and art. 161 of that chapter lets soil materials whose concentrations exceed the annex V values, or that are known or may reasonably be assumed to contain polluting substances not listed in annex V, be used as soil only under five conditions: (1) their use causes no additional groundwater pollution; (2) possible exposure to the polluting substances adds no additional risk; (3) their concentrations are at most 80 % of the matching remediation standards of the destination type in which the receiving land is classified under annex IV (for naturally present heavy metals or metalloids, up to the natural concentrations in the soil); (4) their average concentrations are at most those of the receiving land, except that for the filling of a rubric 60 pit that lies in destination type I, II or III this may be exceeded up to 80 % of the matching remediation standards of the destination type in which the pit is classified, and for a rubric 60 pit that lies in destination type IV or V up to at most the annex IV values for destination type III; (5) soil materials with concentrations above the annex IV values for destination type III, or with concentrations of polluting substances not listed in annex V, as a result of which they do not meet conditions 1 and 2, are cleaned before use with the best available techniques not entailing excessive costs, and soil materials that cannot be cleaned in that way are managed under the decree of 23 December 2011 on materials cycles and waste. Whether the § 2 conditions are met is checked with a technical report and a receiving-land study (art. 161, § 4). A permit deviation under art. 5.60.2 therefore does not on its own make soil above the annex V values acceptable; the art. 161, § 2 conditions also apply. Art. 161, § 2, 4° refers to the destination type in which the pit lies and in which it is classified, not to its after-use; how this combines with art. 5.60.2's 'conform hun nabestemming' and annex IV, art. 4/1 is part of the open question above and Flie does not choose a reading. The builder's study under art. 5.60.2, fourth paragraph, is held in lk-05951928-8912-4e03-9abd-a200d192ebe4 and the acceptance conditions of art. 5.60.3, § 2 in lk-8c77a728-0fdd-4533-92af-0dba058a63ab.","evidenceIds":["e27","e21","e22","e23","e24","e25","e26"]},{"text":"Not rubric 60 (and so not chapter 5.60): filling with waste, which falls under rubric 2.","evidenceIds":["e13"]},{"text":"Not rubric 60: the use of soil materials for functional raising and backfilling above ground level to make land ready for building or to build an earthwork or building.","evidenceIds":["e14"]},{"text":"Not rubric 60: filling, with soil materials that meet the Soil Decree and VLAREBO conditions for use as soil, of below-ground structures (for example cellars) exposed, temporarily or not, during building or demolition works. Backfilling such a structure during building or demolition works with soil fit for use is therefore not a rubric 60 filling.","evidenceIds":["e15"]}],"quantities":[{"text":"Top layer of 150 cm kept at the current environmental quality (standstill); the permit may extend it to 2 m in view of local circumstances and the intended vegetation.","evidenceIds":["e4","e6"]},{"text":"Deviation ceilings: 80 % of the remediation standards of the matching destination type (types I-III; see the annex IV, art. 4/1 reclassification of rubric 60 pits in types I and II to type III in the exception); destination type III values (types IV-V).","evidenceIds":["e4","e17"]}],"limitations":["LR5 improvement 2026-12-16: split from the compound record lk-37dc62ca-0e4e-40b6-bc7e-723232ca50c8 after the blind Opus initial reviews of package lp-65ef1edd8fa7c600a0cb3ef8 (sessions run-lr5-opus-w19-65ef-a and run-lr5-opus-w19-65ef-b); this successor holds the operator's filling-material rule of art. 5.60.2 (paragraphs 1, 2, 3, 5 and 6), with the rubric 60 scope and exclusions and VLAREBO art. 162 including its rubric 60 stone derogation. It is also the surviving record for the operator part of lk-a1d625f3-79d0-4e34-b239-901e1475357e (package lp-532444defb52af1c39d4d0dc, sessions run-lr5-opus-w19-5324-a and run-lr5-opus-w19-5324-b), which stated the same rule and is retired as MERGED into this record and lk-05951928-8912-4e03-9abd-a200d192ebe4. The builder's study (paragraph 4) is held in lk-05951928-8912-4e03-9abd-a200d192ebe4.","Force (checked 2026-12-16): the Codex Vlaanderen copies of VLAREM II of 10 and 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-10 and -2026-12-13; art. 5.60.2: passages p-97408fb942e31a930f055341 and p-cc5c95b65a09fcd9425fc623; art. 5.60.1: passages p-6ff7f8fd95e7e24cd0dc8e2b and p-a9623a5508c473317d0b3977) list art. 5.60.2 and art. 5.60.1 in the version from 26 November 2022 (art. 5.60.1: undated version) with no end date and no later or future version, and their article text is identical to the quoted copy. The authentic Belgian Official Gazette text and the amending decrees were not read.","Art. 5.60.1 (scope): the archived copies show no start date for its version ('(vanaf )'); its bracketed note says it was inserted by the decree of 31 May 2002, art. 4, in force 29 June 2002, and the chapter heading was replaced by the decree of 16 May 2014, art. 415, in force 4 October 2014 (table of contents passage p-1b493723d3a4f33914d905eb). A search of the 13 December 2026 Codex copy for references to chapter 5.60 found no transitional rule for existing installations.","The classification-list rows are quoted from the per-rubric Codex source flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 (Codex article version 1553172, from 3 November 2026, no end date), whose rows keep their columns; the Codex copy of 13 December 2026 lists the same annex part in its version from 3 November 2026 with no later version (table of contents passage p-163d5435da6cc55abca26505 or p-bc153c37fcd7fc92ab859d2b). Whether a given installation is classified, and in which class, depends on facts (capacity, depth, material, permanence) that the company or its permit establishes; Flie must not conclude that a company or site is classified.","VLAREBO art. 162 is quoted from the archived VLAREBO (flemish-vlarebo-2007, article version 1356533 from 1 April 2019, with no later or future version in the archive). VLAREBO annex IV is read in Codex version 1356702 (from 1 April 2019; no later or future version archived; not amended by the Flemish government decree of 16 October 2026): arts. 2 and 4 assign destination types by the zoning plans, art. 4/1 reclassifies rubric 60 pits (quotation e17, also held in lk-2b816006-73e9-4802-992d-abeedc16bb2f), and art. 6 places water-catchment areas and protection zones type I, II and III wholly in destination type I. VLAREBO art. 161 is read in version 1356532 (from 1 April 2019; no later or future version in the archive); annex V was not read for this record and the values themselves are not restated. The stab-proof requirement is VLAREM II's own sentence, not part of art. 162.","Wording: art. 5.60.2 says pits 'may be filled' (mogen opgevuld worden) with non-polluted soil materials and then sets the physical and chemical conditions; reading this as 'only' with such materials rests on those conditions and on rubric 60's remark that rubric 2 applies when waste is used, not on an express 'only' in the text.","For Flie: an operator or client of a pit filling could keep the soil-movement documents per site as company-entered files; Flie must not decide that soil is non-polluted or that a deviation applies.","LR5 improvement 2026-12-16: blind Opus final review run-lr5-opus-w19-g5-fa (package lp-da82951d85919b9345f29e06) found the deviation ceiling stated without the linked VLAREBO annex IV, art. 4/1 rule (review -fb passed the record); verified in annex IV, version 1356702, and added to the deviation exception with quotation e17, with the interaction with 'conform hun nabestemming' kept as an open question and a DEPENDS_ON link to lk-2b816006-73e9-4802-992d-abeedc16bb2f. The rubric 60 classification-list transition (art. 55, 21° and art. 68 of the decree of 21 June 2024, in force 8 April 2025) is added as a condition with quotations e18 to e20; the earlier statement that no transitional rule was found concerned chapter 5.60 only.","LR5 improvement 2026-12-25: blind Opus initial review claude-w25-rev-b (package lp-343a106a841e90d79a2de209, finding f1) found the permit deviation stated without the cumulative conditions of VLAREBO art. 161, § 2 (review claude-w25-rev-a passed the record); verified in the archived VLAREBO (art. 161, version 1356532, title III, chapter XIII) and VLAREM II art. 5.60.3, § 2, 2°, and added as a linked exception with quotations e21 to e27; the record no longer says that art. 161 was not read.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines, and it does not establish that a company, site or installation is covered or complies."],"relationships":[{"type":"SPLIT_FROM","target":"lk-37dc62ca-0e4e-40b6-bc7e-723232ca50c8","evidenceIds":["e1"],"note":"Atomic successor for the operator's filling-material rule of art. 5.60.2."},{"type":"MERGED_FROM","target":"lk-a1d625f3-79d0-4e34-b239-901e1475357e","evidenceIds":["e1","e3","e4"],"note":"lk-a1d625f3-79d0-4e34-b239-901e1475357e stated the same art. 5.60.2 rule with the same quotations; its operator part is merged into this record."},{"type":"DEPENDS_ON","target":"lk-2b816006-73e9-4802-992d-abeedc16bb2f","evidenceIds":["e4","e17"],"note":"The destination type that sets the deviation ceiling of art. 5.60.2 is determined under VLAREBO annex IV, whose art. 4/1 (target record) reclassifies rubric 60 pits in destination types I and II to type III outside water-catchment and protection zones."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e10","e1","e7","e9","e18","e20"],"note":"Latest start among the parts the record relies on: the classification list (annex 1, rubric 60), which sets the scope, is quoted in its version from 3 November 2026. Art. 5.60.2 stands in the archived Codex Vlaanderen in its version from 26 November 2022, so for the main rule the date is later than strictly necessary. The scope article 5.60.1 has no version date in the Codex, but its own marker says that it was inserted with effect from 29 June 2002. The present wording of rubric 60 itself dates from 8 April 2025 (Art. 55, 21° of the decree of 21 June 2024); the quoted VLAREBO parts date from 1 April 2019. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e8fb37cd-8e9a-4021-97b0-ea2dc891754f

- inputSha256: `1e332b96d83ab7fe4c5404bf3675adddd9e4c8064b5cdd3108307901ac175a21`
- dependencyDigests: `{"lk-bd27c8b2-1b96-46c3-abb4-65bbd8950c1d": "5b7f6c8c846cece78d5952a7d09aacb65fafbb1b1d2b91c7674dc43aa3a92f03"}`
- passages: flemish-energy-decree-2009/p-d1c469c6587af2b12a81e5a4 (context), flemish-energy-decree-2009/p-1efe61c28f2d8c5a7b11cbe0 (cited), flemish-energy-decree-2009/p-f28ad64ee1298d5f55e8ca7d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e8fb37cd-8e9a-4021-97b0-ea2dc891754f","kind":"obligation","title":"Energiedecreet art. 11.2/2.1, § 1, second paragraph, first sentence (version from 1 September 2026): carrying out the obligation set under the first paragraph (minimum energy-performance level after a transaction) is imposed respectively on the owner, the building-right holder (opstalhouder) or the long leaseholder (erfpachter)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-1efe61c28f2d8c5a7b11cbe0","versionId":"1540861","versionStart":"2026-09-01","quote":"De uitvoering van de verplichting, vermeld in het eerste lid, wordt opgelegd aan respectievelijk de eigenaar, de opstalhouder, of de erfpachter."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-1efe61c28f2d8c5a7b11cbe0","versionId":"1540861","versionStart":"2026-09-01","quote":"§ 1. De Vlaamse Regering kan bepalen dat residentiële gebouwen en niet-residentiële gebouwen of gebouweenheden bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, of bij het vestigen of overdragen van een opstalrecht of erfpacht op een residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid, binnen een gestelde termijn na het verlijden van de authentieke akte aan een minimaal energieprestatieniveau voldoen."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-1efe61c28f2d8c5a7b11cbe0","versionId":"1540861","versionStart":"2026-09-01","quote":"De Vlaamse Regering kan hier ook een reeks van aparte eisen, maatregelen en type-renovatiewerken bepalen die daarbij als een minimum binnen die termijn moeten worden uitgevoerd."}],"actor":{"text":"The owner, the building-right holder (opstalhouder) or the long leaseholder (erfpachter) of the residential building, non-residential building or non-residential building unit, respectively.","evidenceIds":["e1"]},"action":{"text":"Must carry out the obligation that the Flemish Government sets under the first paragraph: reaching the minimum energy-performance level, and any separate requirements, measures and types of renovation works that the Government sets as a minimum, within the set term after the authentic deed.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"Only where the Flemish Government has set such an obligation for the transaction concerned (first paragraph).","evidenceIds":["e2"]}],"limitations":["Source: Energiedecreet (flemish-energy-decree-2009), art. 11.2/2.1, § 1, Codex Vlaanderen version 1540861 from 1 September 2026, the only archived version of the article; earlier wording and the Belgian Official Gazette text were not read.","The decree allocates the duty 'respectievelijk' to the owner, the opstalhouder or the erfpachter and says no more; which of them bears it when several rights exist on one building, and whether it rests on each of several holders, is not stated in the decree and stays UNKNOWN at decree level. The implementing Energiebesluit (flemish-energy-decree-2010) states, in art. 9.3.3 (version 1431031 from 1 January 2022) for the non-residential obligations of art. 9.3.1 and in art. 9.3.6 (version 1454301 from 1 September 2022) for the residential obligations of art. 9.3.4, that those obligations are imposed respectively on the owner, the opstalhouder or the erfpachter and that, where there are several owners, opstalhouders or erfpachters, the obligation rests on each of them (both articles, quoted in those records, read the same in the Codex text valid on 7 January 2027, flemish-energy-decree-2010-codex-2027-01-07). These implementing rules are held in lk-0e7f7f50-4bea-4a58-9cac-8f181e2c6cb4 (art. 9.3.3) and in lk-388e2baf-ac41-4b8d-bd31-200a54d19de3, lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9 and lk-f84eb84a-d1ce-454f-93b0-032a3184e8b3 (art. 9.3.6), and are not stated here as part of the decree rule.","LR5 improvement 2026-12-24: split from the compound record lk-37c6c3a9-a922-4718-b153-5e1c4d9d92a8, which blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b88f2eb9394531726e861e5c) and the GPT-6.2 initial review chatgpt-p1-011-20261214-review (package lp-8d57a4f8e615a97c7eaed0f2) found joined separate rules of art. 11.2/2.1, § 1 with different actors, triggers and consequences; this record states the allocation of the obligation to the owner, building-right holder or long leaseholder (§ 1, second paragraph, first sentence). Quotations re-checked against the archived text. The original keeps its text and history.","LR5 improvement 2026-12-25: after the final reviews claude-w25-rev-a (MAJOR SCOPE f1, MINOR ATOMICITY f2) and claude-w25-rev-b (MINOR COVERAGE f1) of package lp-ab4572b1d644fc190754e5a3: limited the action to the decree sentence and moved the Energiebesluit multiple-holder rule to a limitation that states both art. 9.3.3 (non-residential, art. 9.3.1) and art. 9.3.6 (residential, art. 9.3.4) and names the records that hold them; removed 'a corresponding residential rule was not checked'; removed the art. 9.3.3 quotation e3, which now lives only in the records named; added quotation e4 of the second sentence of § 1, first paragraph, which supports the separate minimum requirements, measures and renovation works in the action. Quotations re-checked against the archived texts.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-37c6c3a9-a922-4718-b153-5e1c4d9d92a8","evidenceIds":["e1"],"note":"Atomic successor: the allocation of the obligation to the owner, building-right holder or long leaseholder (§ 1, second paragraph, first sentence)"},{"type":"DEPENDS_ON","target":"lk-bd27c8b2-1b96-46c3-abb4-65bbd8950c1d","evidenceIds":["e1","e2"],"note":"The obligation carried out is 'de verplichting, vermeld in het eerste lid', set under the power stated in the target."}]}
```

## lk-f1993458-f6e7-4a14-9f63-a95dbebde12d

- inputSha256: `da82f5e2c12f672056988dbded21bdafad02e8f3927359559895254dfb6cc8e9`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-bb745408580e498276a93947 (context), flemish-energy-decree-2009/p-5af851b30e6a433aad9e3ebd (cited), flemish-energy-decree-2009/p-df1add3a1a9b777cbb0dce5d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f1993458-f6e7-4a14-9f63-a95dbebde12d","kind":"deadline","title":"Flemish energy fine remission, reduction and payment deferral requests","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-5af851b30e6a433aad9e3ebd","versionId":"1540874","versionStart":"2026-03-21","quote":"§ 2. De ambtenaren, daartoe aangewezen door de Vlaamse Regering, beslissen over de gemotiveerde verzoeken om kwijtschelding, vermindering of uitstel van betaling van de administratieve geldboeten, vermeld in artikel 13.4.1, § 1, §§ 3, 4, 5, 6, 7 en 8, artikel 13.4.2, § 1, artikel 13.4.2/1, artikel 13.4.2/2 en artikel 13.4.3, § 1, die de betrokkene met een aangetekende brief aan hen richt. Het verzoek schorst de bestreden beslissing."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-5af851b30e6a433aad9e3ebd","versionId":"1540874","versionStart":"2026-03-21","quote":"De in het eerste lid vermelde verzoeken worden binnen vijftien dagen, te rekenen vanaf de datum van de afgifte op de post van de in § 1, vermelde aangetekende brief, gericht aan de daartoe door de Vlaamse Regering aangewezen ambtenaren."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-5af851b30e6a433aad9e3ebd","versionId":"1540874","versionStart":"2026-03-21","quote":"De beslissing van de daartoe door de Vlaamse Regering aangewezen ambtenaren wordt binnen dertig dagen, te rekenen vanaf de datum van de afgifte op de post van het in het eerste lid vermelde verzoek, ter kennis gebracht van de indiener van het verzoekschrift. Met een met redenen omklede aangetekende brief, gericht aan de indiener van het verzoek, kan de bevoegde ambtenaar de voormelde termijn eenmalig verlengen met dertig dagen."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-5af851b30e6a433aad9e3ebd","versionId":"1540874","versionStart":"2026-03-21","quote":"Als de beslissing niet binnen de gestelde termijn is verzonden, wordt het verzoek geacht te zijn ingewilligd."}],"actor":{"text":"Recipient of an administrative fine listed in article 13.4.4(2).","evidenceIds":["e1"]},"action":{"text":"A reasoned request for remission, reduction or deferral of payment, sent by registered letter to the officials designated by the Flemish Government, suspends the contested decision and must be sent within 15 days from posting of the registered notification under paragraph 1. The officials communicate their decision to the applicant within 30 days from posting of the request; by a reasoned registered letter addressed to the applicant, the competent official may extend that period once by 30 days. If the decision is not sent within the prescribed period, the request is deemed granted.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["P1-011 package rq-fa5b756d52c7318f0a36359912d42929. Archived Codex versions beginning 21 March 2026; verify authentic current text and commencement.","Only the listed sanctions; verify notification, posting evidence, service, and computation of periods. Not a general appeal period.","Separate remedies not stated here: the ten-day registered-letter notice of material errors and calculation errors for fines calculated under arts. 13.4.1, § 2, 13.4.2, § 2 and 13.4.3, § 2 (art. 13.4.4, § 3), and the payment period and deferral of § 5 (lk-0b7217f0-81d4-4656-8ca6-4361c905c44c).","LR5 improvement 2026-12-24: review chatgpt-p1-011-20261214-review found that the action omitted that the one-time 30-day extension must be made by a reasoned registered letter addressed to the applicant (art. 13.4.4, § 2, third paragraph); the action now says so, and the separate § 3 and § 5 remedies are named in the limitations.","LR5 improvement 2026-12-25: split into lk-1ee215c6-95f9-4af0-a893-dd6b185612de (art. 13.4.4, § 2, first and second paragraphs: fined person's reasoned registered request within 15 days, suspensive effect) and lk-0325382a-5fa8-40db-9502-4ecf529db6a4 (third and fourth paragraphs: officials' decision within 30 days, one extension, deemed grant) after two final reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-5b86c1b439f675bf58a9d0d1, finding f1) found that this record joined two rules with different actors. This record keeps its text and history and should not be used on its own.","Independent review required. No executable rule; empty collections do not imply absence."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining two rules of art. 13.4.4, § 2 with different actors (fined person's 15-day request, designated officials' 30-day decision with deemed grant); final reviews claude-w25-rev-a and claude-w25-rev-b (package lp-5b86c1b439f675bf58a9d0d1), finding f1 of both. Original meaning and history are kept unchanged.","successorIds":["lk-1ee215c6-95f9-4af0-a893-dd6b185612de","lk-0325382a-5fa8-40db-9502-4ecf529db6a4"]}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-bb745408580e498276a93947 (cited by lk-0325382a-5fa8-40db-9502-4ecf529db6a4, lk-1ee215c6-95f9-4af0-a893-dd6b185612de, lk-f1993458-f6e7-4a14-9f63-a95dbebde12d)

```text
§ 1. De betrokkene wordt van de beslissing tot het opleggen van de administratieve geldboete in kennis gesteld met een aangetekende brief met bericht van ontvangst. De met redenen omklede kennisgeving vermeldt het bedrag van de administratieve geldboete, de bepalingen die van belang zijn en de beroepsmogelijkheid.
```

### flemish-energy-decree-2009 p-5af851b30e6a433aad9e3ebd (cited by lk-0325382a-5fa8-40db-9502-4ecf529db6a4, lk-1ee215c6-95f9-4af0-a893-dd6b185612de, lk-f1993458-f6e7-4a14-9f63-a95dbebde12d)

```text
§ 2. De ambtenaren, daartoe aangewezen door de Vlaamse Regering, beslissen over de gemotiveerde verzoeken om kwijtschelding, vermindering of uitstel van betaling van de administratieve geldboeten, vermeld in artikel 13.4.1, § 1, §§ 3, 4, 5, 6, 7 en 8, artikel 13.4.2, § 1, artikel 13.4.2/1, artikel 13.4.2/2 en artikel 13.4.3, § 1, die de betrokkene met een aangetekende brief aan hen richt. Het verzoek schorst de bestreden beslissing.
De in het eerste lid vermelde verzoeken worden binnen vijftien dagen, te rekenen vanaf de datum van de afgifte op de post van de in § 1, vermelde aangetekende brief, gericht aan de daartoe door de Vlaamse Regering aangewezen ambtenaren.
De beslissing van de daartoe door de Vlaamse Regering aangewezen ambtenaren wordt binnen dertig dagen, te rekenen vanaf de datum van de afgifte op de post van het in het eerste lid vermelde verzoek, ter kennis gebracht van de indiener van het verzoekschrift. Met een met redenen omklede aangetekende brief, gericht aan de indiener van het verzoek, kan de bevoegde ambtenaar de voormelde termijn eenmalig verlengen met dertig dagen.
Als de beslissing niet binnen de gestelde termijn is verzonden, wordt het verzoek geacht te zijn ingewilligd.
```

### flemish-energy-decree-2009 p-df1add3a1a9b777cbb0dce5d (context by lk-0325382a-5fa8-40db-9502-4ecf529db6a4, lk-1ee215c6-95f9-4af0-a893-dd6b185612de, lk-f1993458-f6e7-4a14-9f63-a95dbebde12d)

```text
§ 3.Als de betrokkene het oneens is met de berekening van de administratieve geldboete die opgelegd is volgens artikel 13.4.1, § 2, artikel 13.4.2, § 2, en artikel 13.4.3, § 2, kan hij binnen tien dagen na de kennisgeving, vermeld in § 1, de ambtenaren die daartoe aangewezen zijn door de Vlaamse Regering per aangetekende brief op de hoogte brengen van de materiële vergissingen en rekenfouten die bij de berekening gemaakt zouden zijn. Na het verstrijken van die termijn is de beslissing definitief.
```

### flemish-energy-decree-2009 p-b6117e7715c8c1b35795051d (context by lk-1ee215c6-95f9-4af0-a893-dd6b185612de)

```text
Het VEKA kan een administratieve geldboete opleggen aan de natuurlijke persoon of rechtspersoon die de gegevens of inlichtingen, vermeld in artikel 13.1.3, tweede lid, niet bezorgt binnen de termijn die het VEKA bepaalt.
De administratieve geldboete, vermeld in het eerste lid, is niet lager dan 500 euro en niet hoger dan 500.000 euro. Het VEKA legt ook een nieuwe termijn vast waarin de gevraagde gegevens of inlichtingen aan het VEKA moeten worden bezorgd.
Als de natuurlijke persoon of rechtspersoon bij het verstrijken van de termijn, vermeld in het tweede lid, in gebreke blijft, kan het VEKA een administratieve geldboete in de vorm van een dwangsom opleggen. Die bedraagt 100 euro per dag dat de termijn, vermeld in het tweede lid, wordt overschreden.
```

### flemish-energy-decree-2009 p-bcac16dd30d64c7b461160b9 (cited by lk-4ec46eb7-b998-4fb0-acd3-a50739b32d87, lk-980fbcef-94d1-415d-b74d-63853d1810e8)

```text
§ 2. De vergoedingsplicht, vermeld in paragraaf 1, geldt niet in geval van een onderbreking als gevolg van een noodsituatie of overmacht, zoals omschreven in de technische reglementen.
```

### flemish-energy-decree-2009 p-e76a59148df89d5c3826137c (cited by lk-4ec46eb7-b998-4fb0-acd3-a50739b32d87, lk-980fbcef-94d1-415d-b74d-63853d1810e8)

```text
§ 3. De netgebruiker dient de aanvraag voor de vergoeding in bij de distributienetbeheerder, op straffe van onontvankelijkheid binnen dertig dagen die volgen op de langdurige onderbreking. Binnen zestig dagen die volgen op de indiening van de aanvraag, wordt de vergoeding door de distributienetbeheerder betaald als de aanvraag gegrond is.
```

### flemish-energy-decree-2009 p-aa72138201df27a64d741adc (cited by lk-4ec46eb7-b998-4fb0-acd3-a50739b32d87, lk-980fbcef-94d1-415d-b74d-63853d1810e8)

```text
§ 4. De distributienetbeheerder wordt in de rechten van de netgebruiker gesteld ten opzichte van degene die het ontstaan of het aanhouden van de onderbreking veroorzaakte, voor de door hem betaalde vergoeding met toepassing van dit artikel.
De Vlaamse Regering bepaalt, na advies van de Vlaamse Nutsregulator, de voorwaarden en de procedure tot indiening van de aanvraag van de vergoeding.
```

### flemish-energy-decree-2009 p-4adea19bbfc2e205a94e84b4 (context by lk-4ec46eb7-b998-4fb0-acd3-a50739b32d87, lk-980fbcef-94d1-415d-b74d-63853d1810e8)

```text
§ 3. De Vlaamse Regering beschikt over de kredieten van het Energiefonds, inclusief de machtiging om hiermee subsidies toe te kennen, voor de uitvoering van haar energiebeleid, in het bijzonder voor de financiering van de openbaredienstverplichtingen inzake energie, voor haar sociaal energiebeleid, haar beleid inzake het rationeel energiegebruik, haar beleid inzake warmte-krachtkoppeling, haar beleid inzake de hernieuwbare energiebronnen alsmede voor de financiering van energiegerelateerde kosten van de Vlaamse overheid.
```

### flemish-energy-decree-2009 p-e87e8275531ddfa07544884c (cited by lk-4ec46eb7-b998-4fb0-acd3-a50739b32d87, lk-980fbcef-94d1-415d-b74d-63853d1810e8)

```text
§ 1. De netbeheerder is de netgebruiker, aangesloten op het distributienet, een vergoeding verschuldigd in geval van een niet-geplande stroomonderbreking met technische oorzaak van minstens vier uur.
De vergoeding bedraagt 35 euro voor de netgebruiker gesitueerd in een wooneenheid, vermeerderd met 20 euro voor elke bijkomende periode van vier uur. Deze bedragen worden verdubbeld als de onderbreking plaatsvindt in de periode vermeld in artikel 6.1.2, § 1, derde lid.
In alle andere gevallen dan het geval, vermeld in het tweede lid, bedraagt de vergoeding 20% van het bedrag overeenkomstig de distributiekosten voor de maand die voorafgaat aan de maand waarin de onderbreking zich heeft voorgedaan, met een minimum van 35 euro. Dat bedrag wordt vermeerderd met de helft van het bedrag, met een minimum van 20 euro, voor elke bijkomende periode van vier uur.
```

### flemish-energy-decree-2009 p-ef313a77c9eba4eba35507b0 (cited by lk-4ec46eb7-b998-4fb0-acd3-a50739b32d87, lk-980fbcef-94d1-415d-b74d-63853d1810e8)

```text
De bepalingen van onderafdeling III tot en met V, VII en VIII gelden behoudens andersluidende contractuele bepalingen.
De bepalingen van onderafdeling III tot en met V, VII en VIII sluiten de toepassing van andere wettelijke bepalingen niet uit. De gezamenlijke toepassing van verschillende aansprakelijkheidsgronden kan nooit leiden tot een hogere vergoeding dan de integrale herstelling van de geleden schade. De vergoeding is beperkt tot 2.000.000 euro per incident, voor het geheel van de schadegevallen. Als het totale bedrag van de schadevergoedingen dat maximumbedrag overschrijdt, is de schadevergoeding die verschuldigd is aan elke netgebruiker naar evenredigheid beperkt. Dit maximumbedrag geldt niet voor schade aan personen.
De bedragen, vermeld in artikel 4.1.11/3 tot en met 4.1.11/5, worden vanaf 1 januari 2015 jaarlijks van rechtswege geïndexeerd door vermenigvuldiging met het gezondheidsindexcijfer voor de maand juni van het jaar n-1 en die te delen door het gezondheidsindexcijfer voor de maand juni 2013.
De bedragen, vermeld in artikel 4.1.11/7 tot en met 4.1.11/7/1, worden vanaf 1 januari 2027 jaarlijks van rechtswege geïndexeerd door de vermenigvuldiging van die bedragen met het gezondheidsindexcijfer van de maand december van het jaar n-1, gedeeld door het gezondheidsindexcijfer van de maand december 2025.
Onder gezondheidsindexcijfers als vermeld in het derde en vierde lid, wordt verstaan : het prijsindexcijfer dat berekend en benoemd wordt voor de toepassing van artikel 2, eerste lid, van het koninklijk besluit van 24 december 1993 ter uitvoering van de wet van 6 januari 1989 tot vrijwaring van 's lands concurrentievermogen, bekrachtigd bij wet van 30 maart 1994.
```

### flemish-energy-decree-2009 p-05bd152b59ac465bac020be7 (context by lk-4ec46eb7-b998-4fb0-acd3-a50739b32d87, lk-980fbcef-94d1-415d-b74d-63853d1810e8)

```text
De netbeheerder is een forfaitaire vergoeding verschuldigd aan de netgebruiker die op zijn net is aangesloten als de leverancier van die netgebruiker niet tijdig een afrekenings- of slotfactuur kan bezorgen aan de netgebruiker conform de bepalingen die zijn vastgesteld krachtens dit decreet of in de technische reglementen, vermeld in artikel 4.2.1, op voorwaarde dat dit te wijten is aan een technische oorzaak waardoor gedurende minstens tien opeenvolgende dagen geen klantenwissel of wissel van toegangshouder mogelijk is of waardoor geen doorsturing van technische, relationele of meetgegevens aan de toegangshouder mogelijk is of waardoor een foutcode in de systemen van de distributienetbeheerder optreedt of waarbij meerdere van deze problemen zich tegelijk manifesteren. Indien de netbeheerder de nodige gegevens in de situaties, vermeld in het eerste lid, niet tijdig kan bezorgen, dan meldt hij dit aan de leverancier.
De leverancier meldt, zodra het hem bekend is, aan de netbeheerder dat hij aan de netgebruiker niet tijdig een afrekenings- of slotfactuur kan bezorgen conform de bepalingen vastgesteld krachtens dit decreet of in de technische reglementen, vermeld in artikel 4.2.1, om de reden vermeld in het eerste lid. De vergoeding is verschuldigd zodra een termijn van 180 dagen verstreken is die begint te lopen op de dag na die melding. De vergoeding bedraagt per dag:
1° 1,5 euro voor toegangspunten voor elektriciteit;
2° 1,5 euro voor toegangspunten voor aardgas.
De vergoeding is verschuldigd tot de dag waarop de netbeheerder de nodige gegevens ter beschikking stelt aan de leverancier conform het protocol dat de netbeheerders en de toegangshouders gebruiken voor de communicatie over de status, de relationele gegevens waaronder de stamgegevens, en de meetgegevens, de allocatie- en reconciliatiegegevens, de foutenafhandeling en de nettarieffacturatiegegevens.
De distributienetbeheerder wordt in de rechten van de netgebruiker gesteld ten opzichte van degene die het ontstaan of het aanhouden van de onderbreking veroorzaakte, voor de door hem betaalde vergoeding met toepassing van dit artikel.
```

### flemish-energy-decree-2010 p-43b49bab49028831f17ba9b9 (context by lk-4ec46eb7-b998-4fb0-acd3-a50739b32d87)

```text
§ 2. De netgebruiker dient de aanvraag voor de vergoeding, vermeld in artikel 4.1.11/4. van het Energiedecreet van 8 mei 2009, in bij de distributienetbeheerder, op straffe van onontvankelijkheid, binnen dertig kalenderdagen die volgen op de realisatie van de heraansluiting.
De aanvraag moet melding maken van de datum van afsluiting.
```

### flemish-energy-decree-2010 p-04271d4e7d9cf05abec5eebd (cited by lk-4ec46eb7-b998-4fb0-acd3-a50739b32d87, lk-980fbcef-94d1-415d-b74d-63853d1810e8)

```text
§ 3. De netgebruiker dient de aanvraag voor de vergoeding, vermeld in artikel 4.1.11/5. van het Energiedecreet van 8 mei 2009, in bij de distributienetbeheerder, op straffe van onontvankelijkheid, binnen dertig kalenderdagen die volgen op de langdurige onderbreking.
De aanvraag moet melding maken van de datum van de stroomonderbreking, alsook van het startuur en het einduur ervan.
```

### flemish-energy-decree-2010 p-e0ccf5fc26a13e66f221c542 (cited by lk-4ec46eb7-b998-4fb0-acd3-a50739b32d87, lk-980fbcef-94d1-415d-b74d-63853d1810e8)

```text
§ 4. De netbeheerder bevestigt de ontvangst van de aanvraag, vermeld in paragraaf 1, 2 en 3, binnen de tien werkdagen.
Als de aanvraag onontvankelijk of onvolledig is, brengt de distributienetbeheerder de aanvrager daarvan binnen zestig kalenderdagen na de ontvangst van de aanvraag schriftelijk op de hoogte. Bij die kennisgeving worden de redenen vermeld waarom de aanvraag onontvankelijk of onvolledig is bevonden en in geval van onvolledigheid de termijn waarin de aanvrager, op straffe van verval van de aanvraag, het aanvraagdossier kan vervolledigen. Die termijn moet ten minste dertig kalenderdagen omvatten.
De vergoeding wordt door de distributienetbeheerder aan de aanvrager betaald binnen zestig kalenderdagen die volgen op de indiening van een volledige aanvraag, als de aanvraag ontvankelijk en gegrond is. De distributienetbeheerder brengt de aanvrager daarvan ook schriftelijk op de hoogte, waarbij de berekeningswijze van het uitbetaalde bedrag wordt weergegeven.
```

### flemish-energy-decree-2009 p-0752401d8da4c1c0861dd5d2 (cited by lk-616698a5-b136-42a6-ae3c-3cb4d288b2b5, lk-6198cbd3-00df-44c5-8244-23f09375d333, lk-a49b322a-b61d-4f3e-8b9d-5e3ade924afe, lk-bda66716-9753-4478-a796-f77bb6d83823)

```text
§ 1. Vóór 1 april van het jaar dat volgt op het heffingsjaar, wordt de heffing in het kohier ingeschreven en uitvoerbaar verklaard door de ambtenaar die de Vlaamse Regering daarvoor heeft aangewezen.
De kohieren bevatten op straffe van nietigheid:
1° de naam van de heffingsplichtige;
2° de verwijzing naar dit decreet;
3° het heffingsjaar;
4° de berekening en het bedrag van de verschuldigde heffing;
5° de datum van uitvoerbaarverklaring;
6° de handtekening van de ambtenaar die ermee belast is het kohier uitvoerbaar te verklaren.
Ter uitvoering van het kohier worden de aanslagbiljetten naar de heffingsplichtigen gestuurd. Deze aanslagbiljetten bevatten:
1° de verzendingsdatum;
2° de datum van uitvoerbaarverklaring van het kohier;
3° het kohierartikel;
4° het heffingsjaar;
5° de grondslag van de belasting;
6° het te betalen bedrag en de berekeningswijze ervan;
7° de uiterste betaaldatum;
8° de termijn waarin de belastingschuldige bezwaar kan indienen, de benaming en het adres van de entiteit van de Vlaamse administratie die bevoegd is om het bezwaar te ontvangen, en de formaliteiten die daarbij moeten worden nageleefd.
De heffingsplichtige moet de heffing betalen binnen twee maanden nadat het aanslagbiljet is verzonden.
```

### flemish-energy-decree-2009 p-8855c8981be4759d9e9996f4 (cited by lk-616698a5-b136-42a6-ae3c-3cb4d288b2b5, lk-6198cbd3-00df-44c5-8244-23f09375d333, lk-a49b322a-b61d-4f3e-8b9d-5e3ade924afe, lk-bda66716-9753-4478-a796-f77bb6d83823)

```text
§ 2. Binnen een termijn van drie maanden nadat het aanslagbiljet is verzonden, kan de heffingsplichtige beroep aantekenen bij de Vlaamse Belastingdienst. Dat beroep vermeldt, op straffe van nietigheid, de naam van de heffingsplichtige, het kohiernummer, het heffingsjaar en de motieven van het beroep. De Vlaamse Regering bepaalt de nadere modaliteiten van dat administratief beroep.
De beslissing wordt schriftelijk meegedeeld en ze vermeldt de wijze waarop ertegen in rechte kan worden getreden. De beslissing is onherroepelijk als er geen vordering bij de rechtbank van eerste aanleg is ingesteld binnen de termijn, vermeld in artikel 1385undecies van het Gerechtelijk Wetboek.
```

### flemish-energy-decree-2009 p-ee9c48ce0b60fa4a9ba8a48f (cited by lk-616698a5-b136-42a6-ae3c-3cb4d288b2b5, lk-6198cbd3-00df-44c5-8244-23f09375d333, lk-a49b322a-b61d-4f3e-8b9d-5e3ade924afe, lk-bda66716-9753-4478-a796-f77bb6d83823)

```text
§ 3. Als er door deze titel niet van wordt van afgeweken, zijn op deze heffing de bepalingen van titel III van de Vlaamse Codex Fiscaliteit van 13 december 2013 van overeenkomstige toepassing.
```

### flemish-energy-decree-2009 p-a0a378f649789ea8c6e6b1e8 (context by lk-616698a5-b136-42a6-ae3c-3cb4d288b2b5, lk-6198cbd3-00df-44c5-8244-23f09375d333, lk-a49b322a-b61d-4f3e-8b9d-5e3ade924afe, lk-bda66716-9753-4478-a796-f77bb6d83823)

```text
...
```

### flemish-energy-decree-2009 p-3e2b0a82b11f536af92c9474 (cited by lk-616698a5-b136-42a6-ae3c-3cb4d288b2b5, lk-6198cbd3-00df-44c5-8244-23f09375d333, lk-a49b322a-b61d-4f3e-8b9d-5e3ade924afe, lk-bda66716-9753-4478-a796-f77bb6d83823)

```text
Er wordt een heffing ingesteld op de exploitatie van een toegelaten directe lijn die de grenzen van de eigen site overschrijdt, vermeld in artikel 4.5.1, § 2, en die gelegen is in het Vlaamse Gewest.
De heffing wordt berekend op een hoeveelheid elektrische stroom uitgedrukt in megawattuur, die gelijk is aan de hoeveelheid stroom die jaarlijks in de directe lijn wordt geïnjecteerd.
De beheerder van de directe lijn, vermeld in het eerste lid, die voor de toepassing van dit hoofdstuk de heffingsplichtige is, is de heffing verschuldigd.
```

### flemish-energy-decree-2009 p-d8c556b93934b465a332278d (context by lk-616698a5-b136-42a6-ae3c-3cb4d288b2b5, lk-6198cbd3-00df-44c5-8244-23f09375d333, lk-a49b322a-b61d-4f3e-8b9d-5e3ade924afe, lk-bda66716-9753-4478-a796-f77bb6d83823)

```text
Het tarief van de heffing, vermeld in artikel 14.3.1, bedraagt:
1° voor een directe lijn die de grenzen van de eigen site overschrijdt en waar de afnemer aangesloten is op laagspanning: 53,83 euro per geïnjecteerd megawattuur;
2° voor een directe lijn die de grenzen van de eigen site overschrijdt en waar de afnemer aangesloten is op middenspanning: 5,95 euro per geïnjecteerd megawattuur;
3° voor een directe lijn die de grenzen van de eigen site overschrijdt en waar de afnemer aangesloten is op hoogspanning of in eilandwerking is: 0,36 euro per geïnjecteerd megawattuur.
Indien de afnemer, vermeld in het eerste lid, op diens eigen site echter aangesloten is op meerdere spanningsniveaus, dan wordt het tarief gehanteerd dat behoort tot het hoogste spanningsniveau waarop deze is aangesloten.
```

### flemish-energy-decree-2009 p-ec32637ea7b8e688ab9f41e9 (context by lk-616698a5-b136-42a6-ae3c-3cb4d288b2b5, lk-6198cbd3-00df-44c5-8244-23f09375d333, lk-a49b322a-b61d-4f3e-8b9d-5e3ade924afe, lk-bda66716-9753-4478-a796-f77bb6d83823)

```text
De inkomsten die voortvloeien uit de opbrengst van de heffingen, vermeld in deze titel, worden rechtstreeks toegewezen aan het Energiefonds, vermeld in artikel 3.2.1.
```

### flemish-vlarebo-2007 p-cf622d7d058916cb5ee273a9 (context by lk-7f187cb1-0c3c-45c1-84be-444ed249ec66)

```text
B
5.2.
Inrichtingen voor het verpakken van pesticiden
B
5.3.
Opslagplaatsen, met uitzondering van die, vermeld in rubrieken 17 en 48, voor pesticiden van:
1°
b)
meer dan 1 ton tot en met 2 ton
A
2°
meer dan 2 ton
A
5.4.
Productie van pesticiden met een jaarcapaciteit:
1°
tot en met 30.000 ton
B
2°
meer dan 30.000 ton
```

### flemish-vlarebo-2007 p-bebb0078352e4f28b8f4d039 (cited by lk-7f187cb1-0c3c-45c1-84be-444ed249ec66)

```text
B
5.5.
Fabricage van pesticiden
B
Rubriek 6. BRANDSTOFFEN
6.1.
Inrichtingen voor het mechanisch behandelen en verwerken van vaste brandstoffen met een geïnstalleerde totale drijfkracht van:
1°
a)
5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied
O
b)
5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
O
2°
a)
meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
b)
meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
```

### flemish-vlarebo-2007 p-ee374e41aeb1d57d6b01e3dd (context by lk-7f187cb1-0c3c-45c1-84be-444ed249ec66)

```text
A
3°
a)
meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
b)
meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
A
6.2.
Opslagplaatsen voor vaste brandstoffen, met uitzondering van deze bedoeld onder rubriek 48:
1°
in woon- en woonuitbreidingsgebieden, opslagplaatsen met een capaciteit van meer dan 5 ton en met een oppervlakte van:
a)
maximaal 2,5 ha
O
b)
meer dan 2,5 ha
A
2°
in andere gebieden, opslagplaatsen met een capaciteit van meer dan 20 ton en met een oppervlakte van:
```

### flemish-vlarebo-2007 p-4b0fa2eb5058836d02b7a1ee (context by lk-7f187cb1-0c3c-45c1-84be-444ed249ec66)

```text
Het verzoek tot toepassing van de bevoegdheden, vermeld in artikelen 164 en 165 van het Bodemdecreet, wordt bij brief bij de Vlaamse Regering ingediend, per adres van de OVAM.
In verband met de toepassing van artikel 160 van het Bodemdecreet kan de minister beslissen om af te zien van kostenverhaal.
```

### flemish-vlarebo-2007 p-cb728d0ab4e198c709a5925f (cited by lk-7f187cb1-0c3c-45c1-84be-444ed249ec66)

```text
Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld.
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1)
Omschrijving en Subrubrieken (2) (3) (4)
Categorie
Rubriek 1. AARDOLIE OF AARDOLIEPRODUCTEN
1.1.
Niet in rubriek 20.1.2. begrepen inrichtingen voor de raffinage, voor de distillatie, het kraken, het vergassen of enige andere wijze van verwerking van aardolie of aardolieproducten (Voor het raffineren van ruwe aardolie: zie rubriek 20.1.2.)
B
1.2.
Opslagplaats voor aardpek, teer, asfalt, pek en dergelijke stoffen van meer dan 5.000 kg
A
1.3.
Commerciële winning van aardolie wanneer de gewonnen hoeveelheid meer dan 500 ton aardolie per dag bedraagt
B
1.4.
Installaties voor de opslag van aardolie, petrochemische of chemische producten met een opslagcapaciteit van 100.000 ton of meer
```

### flemish-vlarebo-2007 p-d23f48e03108987045f06718 (context by lk-7f187cb1-0c3c-45c1-84be-444ed249ec66)

```text
B
1.5.
Winning van andere dan in 1.3 genoemde vloeibare koolwaterstoffen, zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond
B
Rubriek 2. AFVALSTOFFEN
2.
Afvalstoffen
inrichtingen voor de verwerking van afvalstoffen overeenkomstig het decreet van 2 juli 1981 betreffende de voorkoming en het beheer van afvalstoffen en zijn uitvoeringsbesluiten.
2.1
Opslag en overslag van afvalstoffen
2.1.1.
Opslag van afvalstoffen niet aan een verwerking van de afvalstoffen verbonden
A
2.1.2.
Opslag en overslag van afvalstoffen die niet aan verwerking verbonden zijn, met een opslagcapaciteit van:
b)
meer dan 1 ton voor afvalstoffen die ook asbestafval als bedoeld sub c) kunnen omvatten
A
c)
meer dan 1 ton voor asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is
```

### flemish-vlarebo-2007 p-6bcb27c7cf08b2caff54e0ef (context by lk-7f187cb1-0c3c-45c1-84be-444ed249ec66)

```text
B
59.16
Extractie van plantaardige oliën en dierlijke vetten en raffinage van plantaardige oliën
1°
met een jaarlijks oplosmiddelverbruik van meer dan 10 ton
A
59.17
Vervaardiging van geneesmiddelen
1°
met een jaarlijks oplosmiddelverbruik van meer dan 50 ton
B
Rubriek 60. GROEVEN, GRAVERIJEN, UITGRAVINGEN EN ANDERE PUTTEN OPVULLEN
60
Geheel of gedeeltelijk opvullen met niet-verontreinigde uitgegraven bodem en niet verontreinigde bagger- en ruimingspecie van groeven, graverijen, uitgravingen en andere putten, met inbegrip van waterplassen en vijvers
2°
met een capaciteit van meer dan 10.000 m³
O
61.2 Tussentijdse opslagplaats voor uitgegraven bodem die voldoet aan een toepassing overeenkomstig het VLAREBO
2° met een capaciteit van meer dan 10.000 m® O
Toelichting
```

### flemish-vlarebo-2007 p-403138232dbe0e5bd7f90790 (cited by lk-7f187cb1-0c3c-45c1-84be-444ed249ec66)

```text
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-5a697b216c87cb46fc87513c (context by lk-7f187cb1-0c3c-45c1-84be-444ed249ec66)

```text
Bijlage II
```

### flemish-vlarebo-2007 p-2627fa28e7bc94282fd9996d (context by lk-7f187cb1-0c3c-45c1-84be-444ed249ec66)

```text
Overeenkomstig artikel II.31 van het bestuursdecreet van 7 december 2018 bezorgt de gemeente op eenvoudig schriftelijk verzoek informatie uit de gemeentelijke inventaris aan iedereen die erom vraagt.
```

### flemish-vlarebo-2007 p-b564b7b32e629bfb1133cd69 (cited by lk-7f187cb1-0c3c-45c1-84be-444ed249ec66)

```text
De lijst van risico-inrichtingen wordt vastgesteld als volgt:
1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;
2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;
3° de uitvoering van brandblusoefeningen waarbij PFAS-houdend blusschuim gebruikt wordt of werd.
De volgende inrichtingen worden voor de toepassing van het Bodemdecreet en dit besluit niet beschouwd als risico-inrichtingen :
1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;
2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;
5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning.
In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid wordt aangegeven op welke risico-inrichtingen de onderzoeksplicht, vermeld in artikel 33bis van het Bodemdecreet, van toepassing is, en voor welke van die risico-inrichtingen de eenmalige onderzoeksplicht van artikel 33bis, § 2, van het Bodemdecreet wordt uitgevoerd vóór 7 januari 2014 en voor welke van die risico-inrichtingen vóór 7 juli 2015.
```

### flemish-vlarebo-2007 p-ce9a0cd053a5a723b2a4cfb2 (context by lk-7f187cb1-0c3c-45c1-84be-444ed249ec66)

```text
In dit hoofdstuk wordt verstaan onder :
1° bouwkundig bodemgebruik : het niet-vormvaste gebruik van bodemmaterialen in een waterwerk, dijklichaam, wegenbouwkundig werk, bouwwerk en elk ander niet-vormvast gebruik van bodemmaterialen waarin de functie van de bodemmaterialen duidelijk te onderscheiden is van de functie van de onderliggende of omringende bodem;
2° eindgebruiker :
a) de eigenaar, exploitant of gebruiker van de ontvangende grond die de opdracht heeft gegeven om de bodemmaterialen te gebruiken;
b) de eigenaar of exploitant van de vergunde inrichting die de bodemmaterialen aanvaardt om ze te gebruiken in een vormvast product;
c) de waterloopbeheerder voor de oeverdeponie van bagger- en ruimingsspecie langs onbevaarbare waterlopen en grachten, beheerd door polders of wateringen ter uitvoering van de wet van 28 december 1967 op de onbevaarbare waterlopen en het koninklijk besluit van 30 januari 1958 houdende algemeen politiereglement van de polders en van de wateringen die stellen dat aangelanden de voorwerpen en stoffen, opgehaald uit de bedding van de waterloop, moeten laten plaatsen op hun grond;
3° fysisch scheiden : het wegnemen van een deel of het geheel van de steenfractie en andere bodemvreemde materialen dan stenen uit de bodemmaterialen;
4° initiatiefnemer van de werken :
a) de bouwheer van de grondwerken op de plaats van de uitgraving;
b) de waterloopbeheerder op de plaats van het baggeren of ruimen of degene die opdracht heeft gegeven tot het baggeren of het ruimen;
c) de bouwheer van de grondwerken op de plaats waar het bentonietslib vrijkomt;
d) de exploitant van de inrichting waar de grondbrij vrijkomt;
5° kadastrale werkzone: een geheel van gronden, met soortgelijke kenmerken die een gelijkwaardig betekenisvol effect op het milieu hebben of een gelijkwaardig betekenisvol risico voor de volksgezondheid inhouden, dat afgebakend wordt met het oog op het gebruik van bodemmaterialen in het kader van de uitvoering van een project.
De soortgelijke kenmerken hebben betrekking op de bodem, de functies die de bodem vervult of zal vervullen en de activiteiten die op de bodem worden uitgeoefend, in het bijzonder:
a) het bestemmingstype, de voormalige en huidige functie van de gronden;
b) de toekomstige functie van de gronden;
c) de verontreinigingshypothese voor de bodem van de gronden;
d) de verontreinigingskarakteristieken van de bodem van de gronden:
1) de verontreinigingstoestand;
2) het verspreidingspatroon;
```

### flemish-energy-decree-2010 p-d5682d0fd52f5d7b03b74318 (context by lk-980fbcef-94d1-415d-b74d-63853d1810e8)

```text
...
```

### flemish-vlarem-ii-1995 p-3c70bc5d0260b18722a80c34 (context by lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385)

```text
§ 3. De toezichthoudende overheid wordt minimaal twee dagen vooraf op de hoogte gebracht van het aanleggen of opvullen van een vergunnings- en meldingsplichtige boring, zodat haar toezichthouders mogelijk aanwezig kunnen zijn.
```

### flemish-vlarem-ii-1995 p-81b6bad31d0cf4cf49f9650f (cited by lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385)

```text
ART. 5.60.2. (vanaf 2022-11-26)
Groeven, graverijen, uitgravingen of andere putten mogen geheel of gedeeltelijk opgevuld worden met niet-verontreinigde bodemmaterialen, meer bepaald bodemmaterialen die een fysische scheiding hebben ondergaan en gereinigde bodemmaterialen die voor de fysische samenstelling voldoen aan de voorwaarden, vermeld in artikel 162 van het VLAREBO-besluit van 14 december 2007. In den droge wordt er opgevuld met steekvaste bodemmaterialen.
Wat de chemische samenstelling betreft, voldoen de bodematerialen aan de waarden voor vrij gebruik van bodemmaterialen, vermeld in bijlage V van het VLAREBO-besluit van 14 december 2007.
Behalve voor de bovenste laag van 150 cm waarvoor met toepassing van het standstillbeginsel de actuele milieukwaliteit moet worden gerespecteerd, kan in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit van de waarden, vermeld in het tweede lid, afgeweken worden :
1° voor groeven, graverijen, uitgravingen of andere putten die conform hun nabestemming ingedeeld worden in bestemmingstype I, II en III, tot maximaal 80 % van de overeenstemmende bodemsaneringsnormen van het overeenkomstige bestemmingstype, vermeld in bijlage IV van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming;
2° voor groeven, graverijen, uitgravingen of andere putten die conform hun nabestemming ingedeeld worden in bestemmingstype IV en V, tot maximaal de waarden voor bestemmingstype III, vermeld in bijlage IV van hetzelfde besluit.
Voor elke opvulling levert de bouwheer via een studie, die een bodemsaneringsdeskundige volgens de standaardprocedure uitgevoerd heeft, het bewijs van de volgende elementen:
1° het gebruik van de bodemmaterialen als bodem heeft geen negatieve effecten op het watersysteem en kan geen bijkomende verontreiniging van het grondwater veroorzaken;
2° mogelijke blootstelling aan de verontreinigde stoffen levert geen extra risico op.
In die studie worden de milieukenmerken van de bodemmaterialen geëvalueerd afhankelijk van de milieukenmerken van de ontvangende grond.
Tevens kunnen op basis van de geologische en hy­dro­geolo­gische gegevens van de inplantingsplaats of op basis van de kwetsbaarheid van het grondwater in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit strengere waarden worden be­paald.
In functie van de plaatselijke omstandigheden en de beoogde vegetatie kan in de vergunning de bovenste laag van 150 cm waarvoor met toepassing van het standstillbeginsel de actuele milieukwaliteit moet worden gerespecteerd, tot 2 meter uitgebreid worden.
```

### flemish-vlarem-ii-1995 p-47b41c6dcc4cef7f7b796aea (context by lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385)

```text
ART 6.8.1.1. (vanaf 2022-11-26)
De volgende werkzaamheden aan stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen mogen alleen uitgevoerd worden door een erkende koeltechnicus als vermeld in artikel 6, 2°, e), van het VLAREL, die in het bezit is van een certificaat van de overeenkomstige categorie :
1° installatie, onderhoud, reparatie en buitendienststelling;
2° controles op lekkage van koelinstallaties of warmtepompen als vermeld in artikel 4 van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006 en artikel 23 van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen;
3° terugwinning van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen.
Voor de installatie, het onderhoud, de reparatie of de buitendienststelling van stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen is het bedrijf waar de koeltechnicus werkt, erkend als koeltechnisch bedrijf als vermeld in artikel 6, 7°, b), van het VLAREL.
Het eerste lid is niet van toepassing, wat stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen betreft, op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen voor de betreffende categorie, vermeld in artikel 17/1, 2°, van het VLAREL, op voorwaarde dat hij de werkzaamheden uitvoert onder toezicht van een erkende koeltechnicus die houder is van een certificaat van de betreffende categorie en die de volledige verantwoordelijkheid draagt voor de correcte uitvoering van de werkzaamheden. Deze vrijstelling van erkenningsverplichting is gedurende maximaal twee jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als koeltechnicus voor de betreffende categorie als vermeld in artikel 6, 2°, e), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor.
Het eerste lid is niet van toepassing op een persoon die de werkzaamheden uitvoert aan koelinstallaties of warmtepompen die gefluoreerde broeikasgassen maar geen ozonlaagafbrekende stoffen bevatten, en die voldoet aan de voorwaarde, vermeld in artikel 3, lid 3, van de uitvoeringsverordening (EU) 2015/2067 van de Commissie van 17 november 2015 tot vaststelling, ingevolge Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning voor de certificering van natuurlijke personen betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur en koeleenheden op koelwagens en koelaanhangwagens die gefluoreerde broeikasgassen bevatten, en voor de certificering van bedrijven betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur die gefluoreerde broeikasgassen bevat.
Het eerste lid is niet van toepassing op een persoon die ozonlaagafbrekende stoffen maar geen gefluoreerde broeikasgassen terugwint uit koelinstallaties of warmtepompen met een nominale koelmiddelinhoud van minder dan drie kilogram, op voorwaarde dat de persoon een gepaste opleiding heeft gevolgd en dat kan bewijzen met een diploma of getuigschrift. De opleiding behandelt ten minste de onderwerpen, vermeld in de bijlage bij uitvoeringsverordening (EU) 2015/2067, over de terugwinning van ozonlaagafbrekende stoffen. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs daarvan voor.
Het eerste lid is eveneens niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen.
```

### flemish-vlarebo-2007 p-219013ce0d38d0a56b7e895d (cited by lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385)

```text
§ 4. Er wordt nagegaan of aan de voorwaarden, vermeld in paragraaf 1, is voldaan aan de hand van een technisch verslag.
Er wordt nagegaan of aan de voorwaarden, vermeld in paragraaf 2, is voldaan aan de hand van een technisch verslag en een studie van de ontvangende grond.
De reinigbaarheid, vermeld in paragraaf 2, 5°, laatste zin, en de valorisatie, vermeld in paragraaf 3, worden beoordeeld conform een code van goede praktijk die op voorstel van de OVAM wordt vastgesteld door de minister.
```

### flemish-vlarebo-2007 p-190e473b2c77fe39c29bc926 (cited by lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385)

```text
Met behoud van de toepassing van de voorwaarden, vermeld in artikel 161, kunnen bodemmaterialen alleen als bodem worden gebruikt onder de drie volgende voorwaarden :
1° het gehalte aan stenen die niet van nature aanwezig zijn, bedraagt maximaal vijf massaprocent;
2° de afmeting van de stenen die niet van nature aanwezig zijn, is niet groter dan vijftig millimeter. Voor de opvulling van een groeve, graverij, uitgraving of andere put, vergund conform rubriek 60 van bijlage 1 van VLAREM II, kunnen, behalve voor de bovenste laag van 150 centimeter, de stenen die niet van nature aanwezig zijn, een afmeting van maximaal tweehonderd millimeter hebben, op voorwaarde dat het gehalte aan die grotere stenen maximaal één massaprocent bedraagt;
3° het gehalte aan andere bodemvreemde materialen bedraagt maximaal één massa- en volumeprocent.
```

### flemish-vlarebo-2007 p-2bd4eaeb9b52bfb1552de0d6 (context by lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385)

```text
In afwijking van artikel 161, § 2, en artikel 162 is het gebruik van bodemmaterialen als bodem binnen een kadastrale werkzone toegestaan onder de volgende voorwaarden :
1° bodemmaterialen met concentraties van stoffen die lager zijn dan of gelijk zijn aan 80% van de overeenstemmende bodemsaneringsnormen van het bestemmingstype waarin de ontvangende grond wordt ingedeeld conform de bepalingen van bijlage IV, die bij dit besluit is gevoegd, kunnen binnen de kadastrale werkzone vrij worden gebruikt;
2° bodemmaterialen met concentraties van stoffen die hoger zijn dan 80% van de overeenstemmende bodemsaneringsnormen van het bestemmingstype waarin de ontvangende grond wordt ingedeeld conform de bepalingen van bijlage IV, die bij dit besluit is gevoegd, of waarvan men weet of redelijkerwijs kan aannemen dat ze verontreinigende stoffen bevatten die niet vermeld zijn in de voormelde bijlage IV, kunnen binnen de kadastrale werkzone gebruikt worden onder de volgende voorwaarden :
a) het gebruik van de bodemmaterialen veroorzaakt geen bijkomende verontreiniging van het grondwater;
b) de mogelijke blootstelling aan de verontreinigende stoffen levert geen bijkomend risico op;
c) de bodemmaterialen worden gebruikt conform een code van goede praktijk. De code van goede praktijk voor het gebruik van bodemmaterialen binnen een kadastrale werkzone wordt op voorstel van de OVAM vastgesteld door de minister.
```

### flemish-vlarem-ii-1995 p-f6480546b3323e0e3525f091 (context by lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385)

```text
ART. 5.53.4.4. (vanaf )
[Gedurende ten minste twee maanden voorafgaand aan het oppompen van grondwater moe­ten wekelijkse peilme­tingen worden uitgevoerd in de peilputten, bedoeld in artikel 5.53.4.1. (ing. B.V.R. 19 januari 1999, art. 240, I: 1 mei 1999)]
```

### flemish-vlarem-ii-1995 p-28136c51a8ff752e516df673 (cited by lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385)

```text
ART. 5.60.1. (vanaf )
[De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen, ingedeeld onder rubriek 60 van de indelingslijst. (ing. B.V.R. 31 mei 2002, art. 4, I: 29 juni 2002)]
```

### flemish-vlarem-ii-1995 p-dfc476515043af462dff1c4d (context by lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385)

```text
ART. 6.3.0.2. (vanaf )
Het gebruik en de intensiteit van licht­bronnen in open lucht zijn beperkt tot de noodwen­digheden inzake uitba­ting en vei­ligheid. De verlich­ting is dermate geconcipieerd dat niet-functionele lichtover­dracht naar de omgeving maximaal wordt beperkt.
```

### flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 p-9691dbddea79ed479596f1e5 (context by lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385)

```text
59.9. | impregneren van houten oppervlakken elke activiteit waarbij een houtverduurzamingsmiddel in het hout wordt gebracht
59.9. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 25 ton | 1 | | A | M2 | B
59.10. | coating van leder Daaronder valt niet de coating van substraten met metalen met behulp van elektroforese en chemische spuittechnieken. Als de coatingactiviteit ook een stap omvat waarbij hetzelfde artikel wordt bedrukt, ongeacht de daarbij gebruikte techniek, wordt die stap als onderdeel van de coatingactiviteit beschouwd. Drukactiviteiten die als afzonderlijke activiteiten plaatsvinden, vallen daar niet onder.
59.10. | 1° | | | met een jaarlijks oplosmiddelverbruik van 10 ton tot en met 25 ton | 2 | | | | B
59.10. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 25 ton | 1 | | A | M2 | B
59.11. | fabricage van schoeisel elke activiteit met betrekking tot de fabricage van volledig schoeisel of delen daarvan
59.11. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 5 ton | 1 | | A | M2 | B
59.12. | lamineren van hout en kunststof elke activiteit met het oog op het aaneenhechten van hout of kunststof voor de vervaardiging van laminaten
59.12. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 5 ton | 1 | | A | M2 | B
59.13. | aanbrengen van lijmlagen activiteiten waarbij een kleefstof op een oppervlak wordt aangebracht, met uitzondering van het aanbrengen van lijmlagen en lamineren samenhangend met drukprocessen
59.13. | 1° | | | met een jaarlijks oplosmiddelverbruik van 5 ton tot en met 15 ton | 2 | | | | B
59.13. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 15 ton | 1 | | A | M2 | B
59.14. | vervaardiging van coatingmengsels, lak, inkt en kleefstoffen de vervaardiging van de bovenvermelde eindproducten en, als dat in dezelfde inrichting gebeurt, van halffabrikaten door het mengen van pigmenten, hars en kleefstoffen met organische oplosmiddelen of andere draagstoffen, waaronder dispergeren en predispergeren, aanpassen van de viscositeit en de kleur en bewerkingen om de verpakking te vullen met het eindproduct
59.14. | 1° | | | met een jaarlijks oplosmiddelverbruik van 100 ton tot en met 1000 ton | 2 | | | | B
59.14. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 1000 ton | 1 | | A | M2 | B
59.15. | bewerking van natuurlijke of synthetische rubber elke activiteit met betrekking tot het mengen, malen, vermengen, kalanderen, extruderen en vulkaniseren van natuurlijke of synthetische rubber en alle nevenbewerkingen om natuurlijke of synthetische rubber te bewerken tot eindproduct
59.15. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 15 ton | 1 | | A | M2 | B
59.16. | extractie van plantaardige oliën en dierlijke vetten en raffinage van plantaardige oliën alle activiteiten waarbij plantaardige olie uit zaden en ander plantaardig materiaal wordt geëxtraheerd, droge residuen tot diervoeder worden verwerkt, of vetten en plantaardige olie uit zaden, plantaardig materiaal of dierlijk materiaal worden geraffineerd
59.16. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 10 ton | 1 | | A | M2 | A
59.17. | vervaardiging van geneesmiddelen de chemische synthese, fermentatie, extractie, formulering en afwerking van geneesmiddelen en de vervaardiging van halffabrikaten, voor zover die op dezelfde plaats gebeuren
```

### flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 p-ed608898a619ca194c9ecd1c (cited by lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385)

```text
59.17. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 50 ton | 1 | | A | M2 | B
60. | volledig of gedeeltelijk opvullen van groeven, graverijen en andere putten Voor de toepassing van deze rubriek wordt met put bedoeld: een diepte die in de grond gemaakt is (met inbegrip van waterplassen en vijvers), al dan niet waterhoudend. Het diepste punt van de onderkant van de put bevindt zich op minimaal 1,5 m beneden het maaiveld. Hierbij wordt gekeken naar het diepste punt op het moment vóór de eerste opvulling. Opmerking: Als afvalstoffen worden gebruikt voor de opvulling, geldt rubriek 2. Onder deze rubriek valt niet het gebruik van bodemmaterialen in het kader van functionele ophogingen en aanvullingen die worden uitgevoerd boven het maaiveld met als doel terreinen bouwrijp te maken of een grond- of bouwwerk te realiseren. Beperkte mechanische activiteiten, zoals het sorteren of zeven van bodemmaterialen, vallen in deze rubriek en zijn niet vergunningsplichtig volgens rubriek 30. Het volledig of gedeeltelijk opvullen met bodemmaterialen die voldoen aan de voorwaarden voor het gebruik als bodem, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007, van constructies die zich onder het maaiveld bevinden en die (al dan niet tijdelijk) vrij komen te liggen in het kader van bouw- of sloopwerken (bijvoorbeeld kelders) vallen niet onder deze rubriek.
60. | 1° | | met een capaciteit van 1000 tot en met 10.000 m³ | | 2 | N,O,W
60. | 2° | | met een capaciteit van meer dan 10.000 m³ | | 1 | N,O,W | N | | O
61. | Tussentijdse opslagplaats voor uitgegraven bodem die voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007 Dit zijn permanente inrichtingen (die langer dan 1 jaar in exploitatie zullen zijn) voor grondpartijen die er tijdelijk worden gestockeerd. Beperkte mechanische activiteiten, zoals het sorteren of zeven van uitgegraven bodem zijn begrepen in deze rubriek, en zijn niet vergunningsplichtig volgens rubriek 30.
61.1. | intensieve aquacultuur (Er kan overlapping zijn met rubriek 62.2.)
61.1. | 1° intensieve aquacultuur van vis met een jaarproductiecapaciteit aan levend gewicht vanaf 100 ton tot 500 ton | | | | 2 | M
61.1. | 2° intensieve aquacultuur van vis of schelpdieren met een jaarproductiecapaciteit vanaf 500 ton of meer | | | | 1 | M | B | M1
61.2 | tussentijdse opslagplaats voor uitgegraven bodem die voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007
61.2 | 1° | | | met een capaciteit van 1000 m³ tot en met 10.000 m³ | 3
61.2 | 2° | | | met een capaciteit van meer dan 10.000 m³ | 2 | N,O | N | | O
62. | aquacultuur
62.1. | intensieve aquacultuur (Er kan overlapping zijn met rubriek 62.2.)
62.1. | 1° | | intensieve aquacultuur van vis met een jaarproductiecapaciteit aan levend gewicht vanaf 100 ton tot 1000 ton | | 2 | M
62.1. | 2° | | intensieve aquacultuur van vis of schelpdieren met een jaarproductiecapaciteit vanaf 1000 ton of meer | | 1 | M | N
62.2. | Gebruik van uitheemse en plaatselijk niet-voorkomende soorten in de aquacultuur als vermeld in de verordening aquacultuur Uitzondering: vallen niet onder deze indelingsrubriek: • het houden van (niet kweken of telen) sierwaterdieren of -planten: • in dierenwinkels, tuincentra, afgesloten tuinvijvers of aquaria die voldoen aan artikel 6 van beschikking 2006/656/EG van de Commissie van 20 september 2006; • in voorzieningen die zijn uitgerust met effluentbehandelingssystemen die aan de doelstellingen van artikel 1 van de verordening aquacultuur voldoen; • translocaties van plaatselijk niet-voorkomende soorten binnen een lidstaat, tenzij wetenschappelijk advies duidt op mogelijke gevaren voor het milieu als gevolg van de translocatie. (Er kan overlapping zijn met rubriek 62.1.)
62.2. | 1° | | in gesloten aquacultuurvoorziening | | 2 | M
62.2. | 2° | | in open aquacultuurvoorziening | | 1 | | N
63 | opslag en ontwatering van bagger- of ruimingsspecie die voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in titel III, hoofdstuk XIII van het Bodemdecreet van 27 oktober 2006 en titel III, hoofdstuk XIII van het VLAREBO-besluit van 14 december 2007: Uitzondering: De tijdelijke oeverdeponie bij de ontwatering van bagger- of ruimingsspecie die wordt uitgevoerd conform titel III, hoofdstuk XIII van het VLAREBO-besluit van 14 december 2007, is niet vergunningsplichtig en is dus niet ingedeeld in deze rubriek. Beperkte mechanische activiteiten, zoals het sorteren of zeven van bagger- of ruimingsspecie zijn begrepen in deze rubriek, en zijn niet vergunningsplichtig volgens rubriek 30.
| 1° opslag in afwachting van ontwatering | | | | 2 | O,T
```

### flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 p-ee0280d08b9e5c6b36bd2608 (context by lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385)

```text
| 2° opslag en ontwatering | | | | 2 | O,T
64 | irrigatie voor landbouwdoeleinden Irrigatie door bevloeiing en beregening, zowel oppervlakkig als rechtstreeks in de wortelzone
64 | een irrigatieproject van 100 ha en meer voor landbouwdoeleinden | | | | 1 | W | N
65 | droogleggingsprojecten via regelbare constructies voor landbouwdoeleinden Droogleggingsprojecten via een andere regelbare constructie voor landbouwdoeleinden dan de constructies, vermeld in rubriek 53.3. Er kan overlapping zijn met een of meer subrubrieken van rubriek 56. Uitzondering: projecten die onder het toepassingsgebied vallen van, en in overeenstemming zijn met, een goedgekeurd peilbesluit als vermeld in artikel 26/2 van het besluit van de Vlaamse Regering van 5 mei 2023 over het peilbeheer op onbevaarbare waterlopen en grachten.
65 | 1° een droogleggingsproject via regelbare constructie van 50 ha of meer | | | | 1 | | N
65 | 2° een droogleggingsproject via regelbare constructie van 15 ha of meer, dat een aanzienlijke verlaging van de freatische grondwatertafel in een bijzonder beschermd gebied tot gevolg kan hebben | | | | 1 | | N
noot: A. Maximale grenswaarden voor het VOS-gehalte van verven en vernissen
| productsubcategorie | type | fase I (VOS g/l gebruiksklaar product) vanaf 1 januari 2007 | fase II (VOS g/l gebruiksklaar product) vanaf 1 januari 2010
a) | matte coatings voor wanden en plafonds (glans ≤ 25@60°) | WG | 75 | 30
a) | matte coatings voor wanden en plafonds (glans ≤ 25@60°) | SG | 400 | 30
b) | glanzende coatings voor wanden en plafonds (glans > 25@60°) | WG | 150 | 100
b) | glanzende coatings voor wanden en plafonds (glans > 25@60°) | SG | 400 | 100
c) | buitenmuren met minerale ondergrond | WG | 75 | 40
c) | buitenmuren met minerale ondergrond | SG | 450 | 430
d) | hout- en metaalverven voor binnen- en buitendecoratie en voor interieur- en gevelbekleding | WG | 150 | 130
d) | hout- en metaalverven voor binnen- en buitendecoratie en voor interieur- en gevelbekleding | SG | 400 | 300
e) | vernissen en houtbeitsen voor houtwerk binnen en buiten, inclusief dekkende houtbeitsen | WG | 150 | 130
e) | vernissen en houtbeitsen voor houtwerk binnen en buiten, inclusief dekkende houtbeitsen | SG | 500 | 400
f) | houtbeitsen met minimale laagdikte voor binnen en buiten | WG | 150 | 130
f) | houtbeitsen met minimale laagdikte voor binnen en buiten | SG | 700 | 700
```

### flemish-vlarebo-2007 p-7c21b9303488b3b4e7943c64 (context by lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385)

```text
- Luchtvaartterrein;
- Industriestortgebied;
- Bezinkingsgebied;
- Transportzone;
- Gemengd gemeenschapsvoorzienings- en dienstverleningsgebied, andere dan scholen en kinderspeelterreinen;
- Gebied voor kerninstallatie;
- Stortgebied;
- Wetenschapspark;
- Reservegebied voor ambachtelijke uitbreiding;
- Reservegebied voor beperkte industriële uitbreiding;
- Reservegebied voor ambachtelijke bedrijven en kleine en middelgrote ondernemingen;
- Reservegebied voor beperkte industriële uitbreiding;
-Ermee vergelijkbare, aangewezen op de plannen van aanleg en de ruimtelijke uitvoeringsplannen die van kracht zijn in de ruimtelijke ordening.
(1) Volgens artikel 6 van de bijzondere voorschriften van het gewestplan Antwerpen is het gebied dat als geen oeverstrook met bijzondere bestemming is aangeduid, bestemd voor de heraanleg van kaaien. Buurtrecreatie, toeristische activiteiten en havenactiviteiten kunnen er samengaan. Alleen werkzaamheden en handelingen die daarmee verband houden, zijn er toegestaan.
Art. 3. Voor een grond die in een bufferzone gelegen is, wordt de bodemsaneringsnorm bepaald op basis van de bodemsaneringsnormen van de gronden die aan de bufferzone grenzen. Bij de berekening van de bodemsaneringsnormen wordt rekening gehouden met de gehaltes aan klei en organisch materiaal en de pH-KCl van de grond in de bufferzone. Na de berekening geldt de strengste bodemsaneringsnorm van de gronden die aan de bufferzone grenzen als bodemsaneringsnorm voor de grond in de bufferzone.
Art. 4. De onderstaande bestemmingen die in overdruk op de plannen van aanleg of de ruimtelijke uitvoeringsplannen worden weergegeven, worden beoordeeld krachtens deze bijlage op basis van de bestemming, bepaald door de grondkleur:
- Landschappelijk waardevol gebied;
- Ontginningsgebied;
- Uitbreiding van ontginningsgebied;
- Opspuitings- en ontginningsgebied;
```

### flemish-vlarebo-2007 p-d4d36ee8808c791007c86619 (cited by lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385)

```text
- Reservegebied voor ontginning;
- Tijdelijk ontginningsgebied;
- Kleiontginningsgebied;
- Kleinontginningsreservegebied;
- Renovatiegebied;
- Onverstromingsgebied;
- Opspuitingsgebied;
- Revervatie- en erfdienstbaarheidsgebieden.
Art. 4/1. In afwijking van artikel 2 en 4 worden de groeven, graverijen, uitgravingen en andere putten, vergund volgens rubriek 60 van bijlage 1 van Vlarem II, die liggen in bestemmingstype I of II volledig in bestemmingstype III ingedeeld, tenzij ze liggen in waterwingebieden en beschermingszones type I, II en III, afgebakend conform het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering en vergunning voor het gebruik van grondwater en de afbakening van waterwingebieden en beschermingszones.
Art. 5. alle gronden die niet onder de eerder genoemde bestemmingen ressorteren, worden beoordeeld op basis van de functies die de bodem er vervult. Op basis van de beoordeling van die functie wordt de grond in kwestie ingedeeld onder een van de bestemmingstype, vermeld in artikel 2.
Art. 6. De waterwingebieden, en beschermingszones type I, II en III, afgebakend conform het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering en vergunning voor het gebruik van grondwater en de afbakening van waterwingebieden en beschermingszones, worden volledig in bestemmingstype I ingedeeld.
Art. 7. § 1. Gronden die op basis van artikel 2, 3 of 4 onder bestemmingstype III, IV of V worden ingedeeld, maar die feitelijk als landbouwgrond worden gebruikt, worden beoordeeld alsof ze in bestemmingstype II ingedeeld zouden zijn.
```

### flemish-vlarebo-2007 p-81a9c9b89244205e13290fee (context by lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385)

```text
§ 2. Gronden die op basis van artikel 2, 3 of 4 onder bestemmingstype IV of V worden ingedeeld, maar die feitelijk voor bewoning worden gebruikt, worden beoordeeld alsof ze in bestemmingstype III ingedeeld zouden zijn.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-dce52fb2da8241181835cde1 (context by lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385)

```text
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
53.5. | bemaling noodzakelijk om: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk te maken of te houden; 2) onderhoudswerken uit te voeren aan de constructies die op het terrein aanwezig zijn. In deze rubriek is inbegrepen: het nuttige gebruik van bemalingswater tot maximaal 5000 m3 per jaar en het weer in de ondergrond brengen van bemalingswater. De bemaling is noodzakelijk voor:
| | 1° de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer a) met een netto opgepompt debiet van maximaal 30.000 m3 per jaar b) met een netto opgepompt debiet van meer dan 30.000 m3 per jaar; | 3 2 | W
| | 2° de waterbeheersing van mijnverzakkingsgebieden, ook als dat water wordt gebruikt voor de openbare watervoorziening, als de diepte van de waterwinning:
| | a) | minder dan 10 m bedraagt, met een opgepompt debiet van maximaal 5000 m3 per jaar; | 3
| | b) | minder dan 10 m bedraagt, met een opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | 2 | W | N
| | c) | 10 m of meer bedraagt, of met een opgepompt debiet van meer dan 30.000 m3 per jaar; | 1 | W | N
| | 3° voor andere doeleinden dan de doeleinden, vermeld in punt 1° en 2°
| | a) | met een netto opgepompt debiet van meer dan 150 m3 per jaar tot maximaal 5000 m3 per jaar; | 3
| | b) | met een netto opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | 2 | W | N
| | c) | met een netto opgepompt debiet van meer dan 30.000 m3 per jaar | 1 | W | N
13° indelingsrubriek 53.6 wordt vervangen door wat volgt:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
53.6. | aanleg en exploitatie van een grondwaterwinning die gebruikt wordt voor thermische energieopslag in watervoerende lagen, met inbegrip van terugpompingen en het nuttige gebruik van het spuiwater:
| 1° | met een opgepompt debiet van maximaal 30.000 m3/jaar, en
| | a) alle putten hebben een diepte die kleiner is dan of gelijk is aan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd; b) minstens 1 put heeft een diepte die groter is dan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd, en alle putten zijn minder diep dan 500 m ten opzichte van het maaiveld; | 3 2 | W | N
| 2° 3° | met een opgepompt debiet van meer dan 30.000 m3/jaar en maximaal 100.000 m3/jaar, en alle putten zijn minder diep dan 500 m ten opzichte van het maaiveld; met een opgepompt debiet van meer dan 100.000 m3/jaar, en alle putten zijn minder diep dan 500 meter ten opzichte van het maaiveld | 2 1 | W W | N N
| 4° | met een diepte van 500 m of meer ten opzichte van het maaiveld. | 1 | W, N | N
14° in indelingsrubriek 53.7 wordt de zinsnede "en 53.4" opgeheven;
15° in indelingsrubriek 53.8 wordt in de vierde kolom, onder "opmerkingen" voor de letter "W" telkens de zinsnede "T," ingevoegd;
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-8918b0477220c437d33bb508 (cited by lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385)

```text
16° indelingsrubriek 53.10 wordt opgeheven;
17° in indelingsrubriek 53.11, 1°, wordt de zinsnede "terugpompingen van onbehandeld en niet-verontreinigd grondwater in dezelfde watervoerende laag, en met een netto onttrokken debiet van 2500 m3 per dag of meer" vervangen door de zinsnede "het weer in de ondergrond brengen van grondwater, met een netto onttrokken debiet van 2500 m3 per dag of meer, andere dan die welke ingedeeld zijn in rubriek 53.11, 2° ";
18° indelingsrubriek 54 wordt vervangen door wat volgt:
"Rubriek 54 - kunstmatig aanvullen van grondwater (op een andere wijze dan de wijzen, vermeld in rubriek 52, 53.1, 53.2, 53.5, 53.6, 53.12 en 64)
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
54. | het kunstmatig aanvullen van grondwater Opmerking: Onder deze rubriek valt niet: a. de infiltratie in de verzadigde en in de onverzadigde zone van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen; b. de infiltratie van water via bekkens voor openbare watervoorziening; c. de irrigatie, zowel oppervlakkig als rechtstreeks in de wortelzone.
| a) met een debiet van minder dan 2500 m3 per dag, en de inbrenging van het water gebeurt: 1° volledig in de onverzadigde zone of via een bovengrondse infiltratievoorziening; 2° minstens gedeeltelijk in de verzadigde zone van een freatische watervoerende laag, en niet via een bovengrondse infiltratievoorziening; 3° minstens gedeeltelijk in de verzadigde zone, en niet volledig in een freatische watervoerende laag. | 2 1 1 | W W W | N N N
| | b) met een debiet van 2500 m3 per dag of meer, en de inbrenging van het water gebeurt:
| | 1° volledig in de onverzadigde zone of via een bovengrondse infiltratievoorziening; | 1 | W | N
| | 2° minstens gedeeltelijk in de verzadigde zone van een freatische watervoerende laag, en niet via een bovengrondse infiltratievoorziening; | 1 | W | N
| | 3° minstens gedeeltelijk in de verzadigde zone, en niet volledig in een freatische watervoerende laag. | 1 | W | N
19° indelingsrubriek 55.1 wordt vervangen door wat volgt:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
55.1. | andere verticale boringen dan de boringen, vermeld in rubriek 52, 53, 54 en 55.3. De volgende boringen zijn niet ingedeeld: 1) boringen voor de aanleg van peilputten in het kader van bodem- en grondwateranalyses; 2) boringen voor de aanleg van peilputten ter naleving van de milieuvoorwaarden voor de exploitatie van inrichtingen; 3) boringen ter naleving van wettelijke verplichtingen; 4) funderingsboringen; 5) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond tot 2,5 m onder het maaiveld. De volgende boringen die buiten beschermingszone type III liggen, zijn niet ingedeeld: 1) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond dieper dan 2,5 m onder het maaiveld; 2) boringen in het kader van thermische energieopslag in boorgaten waarvan de diepte beperkt blijft tot maximaal het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies, die bij dit besluit is gevoegd.
| 1° tot en met een diepte van het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies bij dit besluit, en die liggen buiten een beschermingszone type III; 2° dieper dan het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies bij dit besluit, of die liggen binnen een beschermingszone type III, met een diepte van minder dan 500 meter ten opzichte van het maaiveld. | 3 2 | W | N
20° in indelingsrubriek 55.2 wordt de zinsnede "boringen vanaf een diepte van 500 meter ten opzichte van het maaiveld" vervangen door de zinsnede "boringen vanaf een diepte van 500 meter ten opzichte van het maaiveld, die niet ingedeeld zijn in de rubriek 53.6.3";
21° indelingsrubriek 60 wordt vervangen door wat volgt:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
60. | volledig of gedeeltelijk opvullen van groeven, graverijen en andere putten Voor de toepassing van deze rubriek wordt met put bedoeld: een diepte die in de grond gemaakt is (met inbegrip van waterplassen en vijvers), al dan niet waterhoudend. Het diepste punt van de onderkant van de put bevindt zich op minimaal 1,5 m beneden het maaiveld. Hierbij wordt gekeken naar het diepste punt op het moment vóór de eerste opvulling. Opmerking: Als afvalstoffen worden gebruikt voor de opvulling, geldt rubriek 2. Onder deze rubriek valt niet het gebruik van bodemmaterialen in het kader van functionele ophogingen en aanvullingen die worden uitgevoerd boven het maaiveld met als doel terreinen bouwrijp te maken of een grond- of bouwwerk te realiseren. Beperkte mechanische activiteiten, zoals het sorteren of zeven van bodemmaterialen, vallen in deze rubriek en zijn niet vergunningsplichtig volgens rubriek 30. Het volledig of gedeeltelijk opvullen met bodemmaterialen die voldoen aan de voorwaarden voor het gebruik als bodem, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007, van constructies die zich onder het maaiveld bevinden en die (al dan niet tijdelijk) vrij komen te liggen in het kader van bouw- of sloopwerken (bijvoorbeeld kelders) vallen niet onder deze rubriek.
| 1° | met een capaciteit van 1000 tot en met 10.000 m3; | 2 | N,O,W
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-d5cc24eddf8b254da35b1d3e (context by lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385)

```text
| 2° | met een capaciteit van meer dan 10.000 m3. | 1 | N,O,W | N | | | O
22° er wordt een indelingsrubriek 64 toegevoegd, die luidt als volgt:
"Rubriek 64 - irrigatie voor landbouwdoeleinden
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
64 | Irrigatie door bevloeiing en beregening, zowel oppervlakkig als rechtstreeks in de wortelzone
| een irrigatieproject van 100 ha en meer voor landbouwdoeleinden | 1 | W | N | P
";
23° er wordt een indelingsrubriek 65 toegevoegd, die luidt als volgt:
"Rubriek 65 - droogleggingsprojecten via regelbare constructies voor landbouwdoeleinden
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
65 | Droogleggingsprojecten via een andere regelbare constructie voor landbouwdoeleinden dan de constructies, vermeld in rubriek 53.3. Er kan overlapping zijn met een of meer subrubrieken van rubriek 56. Uitzondering: projecten die onder het toepassingsgebied vallen van, en in overeenstemming zijn met, een goedgekeurd peilbesluit als vermeld in artikel 26/2 van het besluit van de Vlaamse Regering van 5 mei 2023 over het peilbeheer op onbevaarbare waterlopen en grachten.
| 1° een droogleggingsproject via regelbare constructie van 50 ha of meer 2° een droogleggingsproject via regelbare constructie van 15 ha of meer, dat een aanzienlijke verlaging van de freatische grondwatertafel in een bijzonder beschermd gebied tot gevolg kan hebben | 1 1 | | N N
".
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-0b1044a25c32b00e726f689d (context by lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385)

```text
Artikel 6.2.2.1.2, §5, van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, zoals van kracht vóór de inwerkingtreding van artikel 47 van dit besluit, blijft van toepassing op lozingen van bemalingswater als vermeld in dat artikel, die gestart zijn voor de inwerkingtreding van artikel 47 van dit besluit.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-d4396a3fdaa7e9fac50b3c3c (cited by lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385)

```text
ART 68. (vanaf 2024-10-06)
Een aanvraag van een omgevingsvergunning of een melding die ingediend is voor de datum van de inwerkingtreding van een relevante wijzigingsbepaling van dit besluit, wordt behandeld en beslist op basis van de indelingslijst die opgenomen is in bijlage 1 bij het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, zoals die geldig was op het tijdstip waarop de aanvraag of melding is ingediend.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-791d2742311f93d63e7bfd92 (context by lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385)

```text
ART 69. (vanaf 2024-10-06)
Voor de inrichtingen of activiteiten, vermeld in artikel 53/1 van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, zoals ingevoegd bij artikel 61 van dit besluit, die vergund zijn voor de inwerkingtreding van artikel 61 van dit besluit, wordt de geldigheidsduur van de inrichting of activiteit in de geldende vergunning als volgt herleid:
1° vergunningen van bepaalde duur: de geldigheidsduur van de inrichting of activiteit wordt herleid tot twintig jaar na de datum van de definitieve vergunning, tenzij de termijn waarvoor de inrichting of activiteit is vergund, minder bedraagt dan twintig jaar. De oorspronkelijke termijn blijft in dat geval behouden;
2° vergunningen van onbepaalde duur: de geldigheidsduur van de inrichting of activiteit wordt herleid tot twintig jaar na de datum van de definitieve vergunning.
```

### flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30 p-e37f9dc2f47b859f328695fb (context by lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385)

```text
Tekst
```

### flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30 p-ad42f094a977d869041f4ce8 (cited by lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385)

```text
Artikel 1. Enig artikel. Artikel 1, 1°, artikel 3 tot en met 10, 14, 21, 24, 25, 27 tot en met 33, 36, 39, 2° en 3°, artikel 44 tot en met 47, 51, 55, 1° tot en met 9° en 11° tot en met 23°, en artikel 56 tot en met 60 van het besluit van de Vlaamse Regering van 21 juni 2024 tot wijziging van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het VLAREL van 19 november 2010 en het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat de waterregelgeving betreft, treden in werking op 8 april 2025.
```

### flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30 p-f39a341ae24ee37e217d2396 (context by lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385)

```text
Handtekening
Brussel, 30 september 2024.
De Vlaamse minister van Justitie en Handhaving, Omgeving, Energie en Toerisme,
Z. DEMIR
```

### flemish-vlarebo-2007 p-e3a53afd7249bb400305329b (context by lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385)

```text
§ 1. Bodemmaterialen die concentraties van stoffen bevatten die lager zijn dan of gelijk zijn aan de waarden, vermeld in bijlage V, die bij dit besluit is gevoegd, kunnen vrij als bodem worden gebruikt.
```

### flemish-vlarebo-2007 p-bec5af8153da5412d4e43dc7 (cited by lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385)

```text
§ 2. Bodemmaterialen die concentraties van stoffen bevatten die hoger zijn dan de waarden, vermeld in bijlage V, die bij dit besluit is gevoegd, of waarvan men weet of redelijkerwijs kan aannemen dat ze verontreinigende stoffen bevatten die niet vermeld zijn in de voormelde bijlage V, kunnen als bodem worden gebruikt onder de vijf volgende voorwaarden :
1° het gebruik van de bodemmaterialen veroorzaakt geen bijkomende verontreiniging van het grondwater;
2° de mogelijke blootstelling aan de verontreinigende stoffen levert geen bijkomend risico op;
3° de concentraties van stoffen in de bodemmaterialen lager dan of gelijk aan 80% van de overeenstemmende bodemsaneringsnormen van het bestemmingstype waarin de ontvangende grond wordt ingedeeld conform de bepalingen van bijlage IV, die bij dit besluit is gevoegd. Voor de concentraties aan zware metalen of metalloïden die van nature aanwezig zijn, kan daarvan afgeweken worden tot de waarde van de natuurlijke concentraties in de bodem;
4° de gemiddelde concentraties van stoffen in de bodemmaterialen zijn lager dan of gelijk aan de concentraties in de ontvangende grond. Voor de opvulling van een groeve, graverij, uitgraving of andere put, vergund conform rubriek 60 van bijlage 1 van VLAREM II, die ligt in bestemmingstype I, II of III, kan daarvan afgeweken worden tot 80% van de overeenstemmende bodemsaneringsnormen van het bestemmingstype waarin de groeve, graverij, uitgraving of andere put wordt ingedeeld. Voor de opvulling van een groeve, graverij, uitgraving of andere put, vergund conform rubriek 60 van bijlage 1 van VLAREM II, die ligt in bestemmingstype IV of V, kan daarvan afgeweken worden tot maximaal de waarden van bijlage IV voor bestemmingstype III;
5° de bodemmaterialen worden vóór het gebruik als bodem gereinigd door gebruik te maken van de beste beschikbare technieken die geen overmatig hoge kosten met zich meebrengen als ze concentraties van stoffen bevatten die hoger zijn dan de waarden, vermeld in bijlage IV, die bij dit besluit is gevoegd, voor bestemmingstype III of als ze concentraties van verontreinigende stoffen bevatten die niet vermeld zijn in bijlage V, die bij dit besluit is gevoegd, waardoor ze niet aan de voorwaarden, vermeld in punt 1° en 2°, voor het gebruik als bodem voldoen. Als de bodemmaterialen niet reinigbaar zijn door gebruik te maken van de beste beschikbare technieken die geen overmatig hoge kosten met zich meebrengen, worden de bodemmaterialen beheerd conform de bepalingen van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
```

### flemish-vlarebo-2007 p-2cbe065bf1affb44895dc88f (context by lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385)

```text
§ 3. In afwijking van paragraaf 1 en 2 kan bagger- en ruimingsspecie die vanuit bouwtechnisch of milieukundig oogpunt niet valoriseerbaar is om te gebruiken als bodem, worden verwijderd conform de bepalingen van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen. Het potentieel tot valorisatie van bagger- en ruimingsspecie die vanuit bouwtechnisch of milieukundig oogpunt geschikt is, wordt bepaald op basis van de beste beschikbare technieken die geen overmatig hoge kosten met zich meebrengen.
```

### flemish-vlarem-ii-1995 p-3a6d192b84dcdb5e83ea6b86 (context by lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385)

```text
§ 1. De aanvoer, de aanvaarding en de opvulling zijn enkel toegestaan voorzover dit gebeurt onder het toezicht van de exploitant of zijn afgevaardigde. De exploitant deelt de naam van die bevoegde afgevaardigde schriftelijk mee aan de toezichthoudende overheid.
```

### flemish-vlarem-ii-1995 p-59ce9ca44525dc3de2016390 (cited by lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385)

```text
§ 2. De bodemmaterialen mogen in de inrichting alleen worden aanvaard als aan al de volgende voorwaarden is voldaan :
1° het betreft niet-verontreinigde bodemmaterialen als vermeld in artikel 5.60.2;
2° alle bepalingen van titel III, hoofdstuk XIII, van het VLAREBO-besluit van 14 december 2007 zijn nageleefd;
3° de oorsprong en herkomst van de bodemmaterialen zijn bekend en de samenstelling ervan is vastgelegd.
Bij de aanvoer van de bodemmaterialen wordt de conformiteit van de aangevoerde bodemmaterialen met het beoogde gebruik nagegaan. Als dat relevant is, worden de aangevoerde bodemmaterialen daarvoor op een representatieve wijze bemonsterd en geanalyseerd.
```

### flemish-vlarem-ii-1995 p-d06f68e6f91a5127c2d98cd6 (context by lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385)

```text
§ 3. Tenzij het anders bepaald is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mag de normale aanvoer van bodemmaterialen niet vóór 7 uur en na 19 uur plaatsvinden.
```

### flemish-energy-decree-2009 p-d1c469c6587af2b12a81e5a4 (context by lk-e8fb37cd-8e9a-4021-97b0-ea2dc891754f)

```text
§4. De Vlaamse Regering kan, in het kader van de handhaving van de kwaliteit van het energieprestatiecertificaat voor niet-residentiële gebouwen, aan de volgende rechtspersonen een meldingsplicht opleggen voor het jaarlijkse energieverbruik met betrekking tot de EAN-codes van de gebouwen van ondernemingen, niet-commerciële instellingen en publiekrechtelijke rechtspersonen:
1° de distributienetbeheerders voor de jaarlijkse elektriciteit- en gasafname;
2° de beheerder van het plaatselijk vervoersnet van elektriciteit en de transmissienetbeheerder voor de jaarlijkse elektriciteitsafname;
3° de beheerders van een gesloten distributienet voor de jaarlijkse elektriciteits- en gasafname;
4° de beheerders van de netten, vermeld in artikel 2, 41° en 42°, van de federale Elektriciteitswet voor de jaarlijkse elektriciteitsafname;
5° de warmte- of koudenetbeheerders voor de jaarlijkse afname van thermische energie;
6° de beheerders van de netten, vermeld in artikel 1, 10° en 56°, van de federale Gaswet voor de jaarlijkse gasafname;
7° de beheerder van het vervoersnet voor de jaarlijkse gasafname;
8° de beheerder van een waterstofleiding of -net voor de distributie of het vervoer van waterstof;
9° de beheerder van een kleinschalige waterstofopslaginstallatie, voor de jaarlijkse afname van waterstof.
Die meldingsplicht omvat de identificatie van de bijbehorende afnemers, met het oog op de handhaving van de krachtens artikel 10.1.2 opgelegde verplichtingen voor de opmaak van het energieprestatiecertificaat voor niet-residentiële gebouwen.
De gegevens, vermeld in het eerste lid, worden opgenomen in de databank, vermeld in artikel 12.5.1.
```

### flemish-energy-decree-2009 p-1efe61c28f2d8c5a7b11cbe0 (cited by lk-e8fb37cd-8e9a-4021-97b0-ea2dc891754f)

```text
§ 1. De Vlaamse Regering kan bepalen dat residentiële gebouwen en niet-residentiële gebouwen of gebouweenheden bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, of bij het vestigen of overdragen van een opstalrecht of erfpacht op een residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid, binnen een gestelde termijn na het verlijden van de authentieke akte aan een minimaal energieprestatieniveau voldoen. De Vlaamse Regering kan hier ook een reeks van aparte eisen, maatregelen en type-renovatiewerken bepalen die daarbij als een minimum binnen die termijn moeten worden uitgevoerd. Als er een minimaal energieprestatieniveau opgelegd wordt aan een gebouw of gebouweenheid, kan de Vlaamse Regering bepalen dat dat energiepresta-tieniveau behaald kan worden op een groep van gebouwen of gebouweenhe-den, ook als die gebouwen of gebouweenheden niet betrokken waren in een notariële overdracht in volle eigendom of het vestigen of overdragen van een opstalrecht of erfpachtrecht.
De uitvoering van de verplichting, vermeld in het eerste lid, wordt opgelegd aan respectievelijk de eigenaar, de opstalhouder, of de erfpachter. In geval na de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van, of de vestiging of overdracht van een opstalrecht of erfpacht op het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid gedurende de looptijd van deze verplichting die op het gebouw of de gebouweenheid rust:
1° het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid wordt geërfd, dan gaat de verplichting over op de erfgenaam of legataris. De erfgenaam of de legataris moet dan binnen de resterende termijn voldoen aan het minimaal energieprestatieniveau dat de erflater diende te halen;
2° het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon in volle eigendom, of een opstalrecht of erfpacht wordt erop gevestigd, dan gaat de verplichting over op de nieuwe eigenaar of de erfpachter of opstalhouder. De nieuwe eigenaar, de erfpachter of de opstalhouder moet dan binnen de resterende termijn voldoen aan het minimaal energieprestatieniveau dat de oorspronkelijke eigenaar, erfpachtgever of opstalgever zelf diende te halen. Indien het te behalen minimaal energieprestatieniveau sindsdien werd verstrengd rust bijkomend op de nieuwe eigenaar, erfpachter of de opstalhouder de verplichting om binnen een gestelde termijn na het verlijden van de authentieke akte aan dat verstrengde minimaal energieprestatieniveau te voldoen.
In geval een rechtspersoon wordt gesplitst of indien een rechtspersoon fusioneert met, of wordt overgenomen door een andere rechtspersoon, dan ontstaat door die splitsing, fusie of overneming voor de gebouwen van die rechtspersonen echter geen verplichting, vermeld in het eerste lid. Indien er voorafgaand aan de splitsing, de fusie of de overneming op een gebouw van een van die rechtspersonen echter reeds een verplichting, vermeld in het eerste lid, van toepassing was, dan voldoet de rechtsopvolger binnen de resterende termijn aan het minimaal energieprestatieniveau dat de rechtspersoon die fusioneerde, splitste of werd overgenomen en tot wie het gebouw in kwestie behoorde zelf diende te halen.
Als er in het kader van echtscheiding of de beëindiging van een al dan niet wettelijke samenwoning een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van een deel van die volle eigendom plaatsvindt tussen natuurlijke personen die allen reeds eigenaar zijn van het residentieel gebouw en waarbij minstens een van hen daar zijn hoofdverblijfplaats heeft en behoudt, dan is er geen verplichting, vermeld in het eerste lid.
Als een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van een deel van die volle eigendom plaatsvindt tussen natuurlijke personen die allen reeds eigenaar zijn van één residentieel gebouw in kwestie, en waarbij minstens een van hen daar zijn hoofdverblijfplaats heeft en behoudt, dan is er geen verplichting, vermeld in het eerste lid.
In geval van een verkoop, ruil of schenking tussen gehuwden of wettelijk samenwonenden van een deel van het residentieel gebouw waarin ze beiden hun hoofdverblijfplaats hebben en behouden, is er geen verplichting als ver-meld in het eerste lid.
Bij een onteigening, afgehandeld door het federaal comité tot aankoop van onroerende goederen of door de dienst, bevoegd voor vastgoedtransacties binnen de Vlaamse Belastingdienst, is er geen verplichting als vermeld in het eerste lid.
```

### flemish-energy-decree-2009 p-f28ad64ee1298d5f55e8ca7d (context by lk-e8fb37cd-8e9a-4021-97b0-ea2dc891754f)

```text
§ 2. Iedereen die een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid in volle eigendom verkoopt, ruilt, schenkt of inbrengt in een rechtspersoon of hierop een opstalrecht of erfpachtrecht vestigt of overdraagt, moet in de hieraan verbonden publiciteit vermelden dat er verplichtingen gelden als vermeld in paragraaf 1.
Iedereen die voor een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid een onderhandse overeenkomst voor één van de rechtshandelingen, vermeld in paragraaf 2, eerste lid, opmaakt, moet vermelden dat voor het residentieel gebouw of het niet-residentieel gebouw of de niet-residentiële gebouweenheid verplichtingen gelden als vermeld in paragraaf 1.
De instrumenterende ambtenaar die voor een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid een authentieke akte voor één van de rechtshandelingen, vermeld in paragraaf 2, eerste lid, opmaakt, moet vermelden welke verplichtingen, als vermeld in paragraaf 1, gelden voor het residentieel gebouw of het niet-residentieel gebouw of de niet-residentiële gebouweenheid.
De Vlaamse Regering kan aan de instrumenterende ambtenaar, de personen, vermeld in het eerste lid, en aan derden verplichtingen opleggen in het kader van de uitvoering van de verplichtingen, vermeld in het eerste tot en met derde lid.
```

