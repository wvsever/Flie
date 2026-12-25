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
  "seconds": 15.7,
  "detail": "run by the remote factory executor at 5cd53addfdfcdcfd0a71bc0cae3d3bfd54b0c69f"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.3,
  "detail": "run by the remote factory executor at 5cd53addfdfcdcfd0a71bc0cae3d3bfd54b0c69f"
 }
]
```

## lk-04523751-5894-47a2-b9ed-f4882673993e

- inputSha256: `1fd969927b6e6473d56e5dcec70f50821ae38e8b73b2e1c15574bd2dd54de805`
- dependencyDigests: `{}`
- passages: regulation-987-2009/p-88d6852cc617fc31e09fdd1d (context), regulation-987-2009/p-2f23605b328c347b9a884294 (cited), regulation-987-2009/p-76d2dec0c43b7eb6fbbd5c66 (context), regulation-987-2009/p-028f40dfd592b6be383566e4 (context), regulation-987-2009/p-b578b7262175ca22893f0d3e (cited), regulation-987-2009/p-8d5425b180f77fa04e981c41 (context), regulation-2026-2359/p-8bd48f146e30ee87d600803c (context), regulation-2026-2359/p-03652d63c24e17e44ded7747 (cited), regulation-2026-2359/p-03efcfb653f1483a0a809f93 (context), regulation-2026-2359/p-3eba7a516d8ad24555e2dd47 (cited), regulation-2026-2359/p-5f855b04f36f14c23623f72a (context), regulation-2026-2359/p-bcf8c9f9d9ee50354c493b2f (context), regulation-2026-2359/p-f30b80ea110fc729dcc4e466 (cited), regulation-2026-2359/p-705b0bf70ec5b9cf8ac465e8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-04523751-5894-47a2-b9ed-f4882673993e","kind":"obligation","title":"Regulation 987/2009 art. 21: an employer established outside the competent Member State fulfils all obligations of that State's legislation, including paying contributions, as if it were established there; an employer without a place of business in that State may agree that the employee pays the contributions on its behalf, and then notifies that arrangement to the competent institution","jurisdiction":"EU","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"regulation-987-2009","passageId":"p-2f23605b328c347b9a884294","quote":"Een werkgever die zijn statutaire zetel of vestiging buiten de bevoegde lidstaat heeft, dient alle verplichtingen na te komen waarin de op zijn werknemers toepasselijke wetgeving voorziet"},{"id":"e2","sourceId":"regulation-987-2009","passageId":"p-2f23605b328c347b9a884294","quote":"met name de verplichting tot het betalen van de in die wetgeving bedoelde premies en bijdragen, alsof hij zijn statutaire zetel of vestiging in de bevoegde lidstaat zou hebben"},{"id":"e3","sourceId":"regulation-987-2009","passageId":"p-2f23605b328c347b9a884294","quote":"Een werkgever die geen vestiging heeft in de lidstaat waarvan de wetgeving van toepassing is en de werknemer kunnen overeenkomen dat de werknemer de verplichtingen van de werkgever inzake de betaling van premies en bijdragen voor rekening van deze laatste nakomt"},{"id":"e4","sourceId":"regulation-987-2009","passageId":"p-2f23605b328c347b9a884294","quote":"zonder afbreuk te doen aan de onderliggende verplichtingen van de werkgever"},{"id":"e5","sourceId":"regulation-987-2009","passageId":"p-2f23605b328c347b9a884294","quote":"De werkgever brengt een dergelijke regeling ter kennis van het bevoegde orgaan van die lidstaat."},{"id":"e6","sourceId":"regulation-987-2009","passageId":"p-b578b7262175ca22893f0d3e","quote":"treedt in werking op 1 mei 2010"},{"id":"e7","sourceId":"regulation-2026-2359","passageId":"p-03652d63c24e17e44ded7747","quote":"artikel 97 wordt vervangen door:"},{"id":"e8","sourceId":"regulation-2026-2359","passageId":"p-03652d63c24e17e44ded7747","quote":"Ze treedt in werking op 1 mei 2010."},{"id":"e9","sourceId":"regulation-2026-2359","passageId":"p-3eba7a516d8ad24555e2dd47","quote":"27.10.2026"},{"id":"e10","sourceId":"regulation-2026-2359","passageId":"p-f30b80ea110fc729dcc4e466","quote":"Deze verordening treedt in werking op de eerste dag van de maand na de datum van bekendmaking ervan in het Publicatieblad van de Europese Unie."}],"actor":{"text":"Employer whose registered office or place of business is outside the competent Member State (for example a Belgian company whose employee is subject to another State's legislation, or a foreign employer whose employee is subject to Belgian legislation).","evidenceIds":["e1"]},"action":{"text":"Fulfils all obligations laid down by the legislation applicable to its employees, in particular paying the contributions, as if its registered office or place of business were in the competent State.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"An employer without a place of business in the competent State may agree with the employee that the employee pays the contributions on the employer's behalf; the employer's underlying obligations remain. The employer notifies such an arrangement to the competent institution of that State; this notification belongs to the arrangement and is not a condition of the main obligation.","evidenceIds":["e3","e4","e5"]}],"timing":[{"text":"Applies from 1 May 2010 (art. 97). Art. 97 was replaced by Regulation (EU) 2026/2359 (published on 27 October 2026, in force on the first day of the following month, 1 November 2026); the new art. 97 keeps entry into force on 1 May 2010 and sets later application dates for the provisions that regulation amends.","evidenceIds":["e6","e7","e8","e9","e10"]}],"limitations":["LR5 improvement 2026-12-10: the duty to notify the competent institution (art. 21(2), second sentence: 'een dergelijke regeling') was moved from the conditions of the main obligation to the employee-pays arrangement it belongs to; art. 21(1) itself has no notification prerequisite.","Research package rq-4f27bd7e883c740b308cd11bea38a1b8. Passage p-2f23605b328c347b9a884294 is art. 21.","Source: Regulation (EC) No 987/2009 as originally published (OJ L 284 of 30 October 2009, Dutch text; title passage p-09865cf122d02e3395ece789). Art. 97 (context passage p-b578b7262175ca22893f0d3e) originally set entry into force on 1 May 2010. Checked 8 December 2026: the EUR-Lex consolidation of 1 January 2018 (regulation-987-2009-consolidated-2018-01-01; according to EUR-Lex the last one before 1 November 2026) is the current wording and lists the amending Regulations (EU) No 1244/2010, 465/2012, 1224/2012, 1372/2013, 1368/2014 and 2017/492; the consolidation of 1 November 2026 (regulation-987-2009-consolidated-2026-11-01) adds Regulation (EU) 2026/2359 (regulation-2026-2359, in force 1 November 2026), which replaces art. 97 with staggered application dates. That 2026 consolidation already prints wording that applies only from 2 November 2028 (for example arts. 14 to 16) without marking it as not yet applicable, so it is not cited here as current law. Regulation 883/2004 is archived in versions consolidated to 31 July 2019 and to 1 November 2026.","Checked 8 December 2026: art. 21 reads the same in the 2009 text and in the consolidations of 1 January 2018 and 1 November 2026.","EU regulation, directly applicable in every Member State (art. 97); no national transposition or binding royal decree is involved.","Belgian registration of a foreign employer with RSZ and the related declarations are national rules not checked here.","For Flie: when an employee's applicable legislation is not Belgian, the payroll export cannot assume RSZ contributions; record the competent State as provided by the administrator.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-05-01","evidenceIds":["e6","e8"],"note":"Regulation (EC) No 987/2009: it enters into force on 1 May 2010. No amendment of art. 21 was found in the archived texts, including Regulation (EU) 2026/2359."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0f3b885e-c3f3-425e-85b4-ee98087bbd00

- inputSha256: `39ce48450af2334d919c6ee36c4fe85a5abb0131564ed181e8b8791de4b19cee`
- dependencyDigests: `{}`
- passages: regulation-987-2009/p-600a581b14f26c68031ffba2 (context), regulation-987-2009/p-715bb64ee0b37e69eef44b58 (cited), regulation-987-2009/p-bb7114633553b51a97f22a24 (context), regulation-987-2009/p-028f40dfd592b6be383566e4 (context), regulation-987-2009/p-b578b7262175ca22893f0d3e (cited), regulation-987-2009/p-8d5425b180f77fa04e981c41 (context), regulation-2026-2359/p-8bd48f146e30ee87d600803c (context), regulation-2026-2359/p-03652d63c24e17e44ded7747 (cited), regulation-2026-2359/p-03efcfb653f1483a0a809f93 (context), regulation-2026-2359/p-3eba7a516d8ad24555e2dd47 (cited), regulation-2026-2359/p-5f855b04f36f14c23623f72a (context), regulation-2026-2359/p-bcf8c9f9d9ee50354c493b2f (context), regulation-2026-2359/p-f30b80ea110fc729dcc4e466 (cited), regulation-2026-2359/p-705b0bf70ec5b9cf8ac465e8 (context), regulation-987-2009-consolidated-2018-01-01/p-36c34636f9d88308efa9443d (context), regulation-987-2009-consolidated-2018-01-01/p-ce93b4a0d284cbe75a4ed617 (cited), regulation-987-2009-consolidated-2018-01-01/p-beb98dd5eabd6d0c668f0245 (context), regulation-987-2009-consolidated-2018-01-01/p-ee6bec69bc0253d4e5cd211f (context), regulation-987-2009-consolidated-2018-01-01/p-8fb49c2744268ccbae96b5ff (cited), regulation-987-2009-consolidated-2018-01-01/p-62c913933a359c7ada178db1 (context), regulation-987-2009-consolidated-2018-01-01/p-cf8e30b6a6f68ad424299697 (cited), regulation-987-2009-consolidated-2018-01-01/p-1de7dd49017a82ab24f308d1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0f3b885e-c3f3-425e-85b4-ee98087bbd00","kind":"obligation","title":"Regulation 987/2009 art. 6: unless the implementing regulation provides otherwise, when institutions disagree on the applicable legislation, the person is provisionally subject to one State's legislation in a fixed order of priority, and the State later found competent is treated as competent retroactively; for persons working in two or more States art. 16 first has the institution of the State of residence make a provisional determination","jurisdiction":"EU","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"regulation-987-2009","passageId":"p-715bb64ee0b37e69eef44b58","quote":"op de betrokkene voorlopig de wetgeving van een van deze lidstaten toegepast, waarbij de rangorde als volgt wordt bepaald"},{"id":"e5","sourceId":"regulation-987-2009","passageId":"p-715bb64ee0b37e69eef44b58","quote":"op zijn vroegst één maand na de datum waarop het meningsverschil als bedoeld in lid 1 en lid 2 is ontstaan"},{"id":"e6","sourceId":"regulation-987-2009","passageId":"p-715bb64ee0b37e69eef44b58","quote":"wordt het als bevoegd aangemerkte orgaan geacht retroactief bevoegd te zijn geweest alsof er geen meningsverschil heeft bestaan"},{"id":"e7","sourceId":"regulation-987-2009","passageId":"p-715bb64ee0b37e69eef44b58","quote":"de financiële situatie van de betrokkene met betrekking tot de premies en uitkeringen die voorlopig worden betaald"},{"id":"e8","sourceId":"regulation-987-2009","passageId":"p-b578b7262175ca22893f0d3e","quote":"treedt in werking op 1 mei 2010"},{"id":"e9","sourceId":"regulation-2026-2359","passageId":"p-03652d63c24e17e44ded7747","quote":"artikel 97 wordt vervangen door:"},{"id":"e10","sourceId":"regulation-2026-2359","passageId":"p-03652d63c24e17e44ded7747","quote":"Ze treedt in werking op 1 mei 2010."},{"id":"e11","sourceId":"regulation-2026-2359","passageId":"p-3eba7a516d8ad24555e2dd47","quote":"27.10.2026"},{"id":"e12","sourceId":"regulation-2026-2359","passageId":"p-f30b80ea110fc729dcc4e466","quote":"Deze verordening treedt in werking op de eerste dag van de maand na de datum van bekendmaking ervan in het Publicatieblad van de Europese Unie."},{"id":"e13","sourceId":"regulation-987-2009-consolidated-2018-01-01","passageId":"p-ce93b4a0d284cbe75a4ed617","quote":"op de betrokkene voorlopig de wetgeving van een van deze lidstaten toegepast, waarbij de rangorde als volgt wordt bepaald"},{"id":"e14","sourceId":"regulation-987-2009-consolidated-2018-01-01","passageId":"p-ce93b4a0d284cbe75a4ed617","quote":"de wetgeving van de lidstaat waar de betrokkene feitelijk zijn werkzaamheden in loondienst of anders dan in loondienst verricht, indien de werkzaamheden in slechts één lidstaat worden uitgeoefend"},{"id":"e15","sourceId":"regulation-987-2009-consolidated-2018-01-01","passageId":"p-ce93b4a0d284cbe75a4ed617","quote":"de wetgeving van de lidstaat van de woonplaats, indien de betrokkene al dan niet in loondienst werkzaamheden in twee of meer lidstaten verricht en een deel van zijn werkzaamheden in de lidstaat van woonplaats verricht of indien hij noch in loondienst noch anders dan in loondienst werkzaam is"},{"id":"e16","sourceId":"regulation-987-2009-consolidated-2018-01-01","passageId":"p-ce93b4a0d284cbe75a4ed617","quote":"in alle andere gevallen, de wetgeving van de lidstaat waar het eerst om toepassing van de wetgeving is verzocht, indien de betrokkene in twee of meer lidstaten werkzaamheden verricht"},{"id":"e17","sourceId":"regulation-987-2009-consolidated-2018-01-01","passageId":"p-ce93b4a0d284cbe75a4ed617","quote":"Tenzij in de toepassingsverordening anders is bepaald"},{"id":"e18","sourceId":"regulation-987-2009-consolidated-2018-01-01","passageId":"p-8fb49c2744268ccbae96b5ff","quote":"Het aangewezen orgaan van de woonplaats stelt onverwijld de op de betrokkene toepasselijke wetgeving vast"},{"id":"e19","sourceId":"regulation-987-2009-consolidated-2018-01-01","passageId":"p-8fb49c2744268ccbae96b5ff","quote":"Deze aanvankelijke vaststelling heeft een voorlopig karakter."},{"id":"e20","sourceId":"regulation-987-2009-consolidated-2018-01-01","passageId":"p-8fb49c2744268ccbae96b5ff","quote":"wordt definitief binnen twee maanden nadat de door de bevoegde autoriteiten van de betrokken lidstaten aangewezen organen ervan in kennis zijn gesteld"},{"id":"e21","sourceId":"regulation-987-2009-consolidated-2018-01-01","passageId":"p-8fb49c2744268ccbae96b5ff","quote":"artikel 6 van de toepassingsverordening is van toepassing."},{"id":"e22","sourceId":"regulation-987-2009","passageId":"p-715bb64ee0b37e69eef44b58","quote":"uiterlijk vanaf de datum van voorlopige aansluiting of van de eerste voorlopige betaling van de uitkeringen"},{"id":"e23","sourceId":"regulation-987-2009-consolidated-2018-01-01","passageId":"p-cf8e30b6a6f68ad424299697","quote":"02009R0987 — NL — 01.01.2018 — 007.001"}],"actor":{"text":"Institutions or authorities of two or more Member States that disagree on the applicable legislation for a person (and, through the outcome, the person's employer).","evidenceIds":["e1"]},"action":{"text":"Unless the implementing regulation provides otherwise, apply provisionally the legislation of one State in this order: (a) the State where the person actually works, if the activity is pursued in only one State; (b) the State of residence, if the person works, employed or self-employed, in two or more States and pursues part of the activity in the State of residence, or is neither employed nor self-employed; (c) in all other cases, the State whose legislation was first requested, if the person works in two or more States.","evidenceIds":["e17","e13","e14","e15","e16"]},"exceptions":[{"text":"The order applies only unless the implementing regulation provides otherwise. For a person who works in two or more Member States, art. 16 of the same regulation applies first: the institution designated by the State of residence determines the applicable legislation without delay; that initial determination is provisional and becomes definitive within two months after the designated institutions of the States concerned were informed, unless the legislation was already settled under art. 16(4) or at least one institution says by the end of the two months that it cannot yet agree or takes a different view. Only where the institutions or authorities concerned then still disagree does art. 16(4) apply art. 6.","evidenceIds":["e17","e18","e19","e20","e21"]}],"timing":[{"text":"If the disagreement persists, the competent authorities may refer it to the Administrative Commission, at the earliest one month after the disagreement arose; this is a separate procedure, not a condition of provisional application.","evidenceIds":["e5"]},{"text":"If another legislation is later found applicable, that State's institution is deemed competent retroactively, at the latest from the date of provisional affiliation or of the first provisional payment of benefits; contributions and benefits paid provisionally are settled between the institutions where appropriate.","evidenceIds":["e6","e22","e7"]},{"text":"Applies from 1 May 2010 (art. 97). Art. 97 was replaced by Regulation (EU) 2026/2359 (published on 27 October 2026, in force on the first day of the following month, 1 November 2026); the new art. 97 keeps entry into force on 1 May 2010 and sets later application dates for the provisions that regulation amends.","evidenceIds":["e8","e9","e10","e11","e12"]}],"limitations":["LR5 improvement 2026-12-10: the retroactive competence of art. 6(4) now gives both dates of the text, the date of provisional affiliation or of the first provisional payment of benefits (e22); the earlier claim dropped the second.","LR5 improvement 2026-12-10: added the opening reservation of art. 6(1) ('Tenzij in de toepassingsverordening anders is bepaald') and, as an exception, the art. 16(2) to (4) procedure for persons working in two or more Member States (consolidation of 1 January 2018, passage p-8fb49c2744268ccbae96b5ff), under which art. 6 applies only to a remaining disagreement; the Administrative Commission referral moved from conditions to timing. Other cases in which the implementing regulation provides otherwise were not searched; the 2026 consolidation's art. 16 wording that applies only from 2 November 2028 is not stated here.","Research package rq-4f27bd7e883c740b308cd11bea38a1b8. Passage p-715bb64ee0b37e69eef44b58 is art. 6 (paragraph 2 on provisional benefits not proposed separately).","Source: Regulation (EC) No 987/2009 as originally published (OJ L 284 of 30 October 2009, Dutch text; title passage p-09865cf122d02e3395ece789). Art. 97 (context passage p-b578b7262175ca22893f0d3e) originally set entry into force on 1 May 2010. Checked 8 December 2026: the EUR-Lex consolidation of 1 January 2018 (regulation-987-2009-consolidated-2018-01-01; according to EUR-Lex the last one before 1 November 2026) is the current wording and lists the amending Regulations (EU) No 1244/2010, 465/2012, 1224/2012, 1372/2013, 1368/2014 and 2017/492; the consolidation of 1 November 2026 (regulation-987-2009-consolidated-2026-11-01) adds Regulation (EU) 2026/2359 (regulation-2026-2359, in force 1 November 2026), which replaces art. 97 with staggered application dates. That 2026 consolidation already prints wording that applies only from 2 November 2028 (for example arts. 14 to 16) without marking it as not yet applicable, so it is not cited here as current law. Regulation 883/2004 is archived in versions consolidated to 31 July 2019 and to 1 November 2026.","Art. 6(1)(b) and (c) were replaced by Regulation (EU) No 465/2012 (marked M2 in the consolidation of 1 January 2018); the action quotes the current wording from regulation-987-2009-consolidated-2018-01-01 (passage p-ce93b4a0d284cbe75a4ed617). Regulation (EU) 2026/2359 does not amend art. 6, which reads the same in the consolidation of 1 November 2026. The other claims quote the 2009 text, which is unchanged.","EU regulation, directly applicable in every Member State (art. 97); no national transposition or binding royal decree is involved.","For Flie: payroll exports for a worker under a disputed applicable legislation are provisional and may be corrected retroactively; Flie should record the status and its source, not resolve it.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-01-01","evidenceIds":["e23"],"note":"Date of the archived consolidated text of Regulation (EC) No 987/2009, which contains this wording. Later than necessary: the regulation applies since 1 May 2010, but parts of art. 6(1) were replaced by Regulation (EU) No 465/2012, whose start is not archived. This wording may therefore have applied before 2018."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1fa9d88c-d368-4d76-b1ba-3a1b01dc88aa

- inputSha256: `494c4c06d28a43101ad6666ae7cdeb337fddaca221b6cd3115de2d8e7027db35`
- dependencyDigests: `{}`
- passages: recovery-code-art-54/p-2972ee5f2782dd611601d0cd (cited), recovery-code-art-54/p-db38d9a6a5ee242177fc6071 (cited), recovery-code-art-54/p-ee3900eb7aca95b2eaf67fd9 (context), recovery-code-art-58/p-82386ce7af8b966824855dbc (context), recovery-code-art-58/p-54dfe4105857b24085801843 (cited), recovery-code-art-53/p-efde5a5d86f4272bc982dfee (context), recovery-code-art-53/p-8e32324d6420a081a27645cc (cited), recovery-code-art-53/p-d6e0acba46cb3ad2b05c47d9 (context), recovery-code-art-54/p-1f5aee173bfe0139abf7b3ce (context), recovery-code-art-54/p-aa3280b3d544dc879473d44f (cited), recovery-code-art-54/p-8b1b19126d574efa3707e54d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1fa9d88c-d368-4d76-b1ba-3a1b01dc88aa","kind":"obligation","title":"Recovery code article 54, § 8: stepped chain liability when a subcontractor does not pay a joint-liability claim","actor":{"text":"Principal ordering article 53, first paragraph, 1°, a works, the contractor under article 53, 3°, a, and every intervening subcontractor.","evidenceIds":["e1"]},"action":{"text":"Are jointly and severally liable when a sum claimed from a subcontractor under the article 54, §§ 1 and 2 joint liability is not or not fully paid.","evidenceIds":["e1"]},"conditions":[{"text":"Applied first to the contractor that engaged the defaulting subcontractor, then in stepped order to contractors at earlier stages and last to the principal.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"The joint liability of art. 54 (including the § 8 chain liability) does not apply to a principal or contractor for whom the joint liability of art. 30bis, § 3, or art. 30ter, § 2, of the Act of 27 June 1969 has already been applied (art. 54, § 7). The text does not say whether 'applied' means claimed, enforced or paid; see lk-f7450113-cb4c-443b-9d7c-2c2876403ca5.","evidenceIds":["e4","e5"]},{"text":"Arts. 54 and 55 do not apply to a natural-person principal in so far as he has the works of art. 53, first paragraph, 1°, carried out for purely private purposes (art. 58), so such a principal is not the last link of the chain.","evidenceIds":["e6"]}],"timing":[{"text":"Moves up the chain when the contractor concerned fails to settle the sums claimed from it within thirty days after service of a writ of execution (dwangbevel).","evidenceIds":["e3"]}],"quantities":[{"text":"Thirty days after service of the writ of execution.","evidenceIds":["e3"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","FisconetPlus consolidated Dutch text of the Code on amicable and forced recovery of fiscal and non-fiscal claims (Wetboek Invordering, inserted by the Act of 13 April 2019, Numac 2019041000); the archived page states entry into force on 1 January 2020. The French text, the authentic Belgian Official Gazette publication and later amendments were not checked; current applicability unverified.","Whether the 35% cap of article 54, § 4 applies to each link of the chain is not stated in this text. Cross-check 2026-12-08: circular-2024-c-88 (p-08230f7577f315106dd1df5a) describes the upstream liability as liability for 'dit bedrag van de hoofdelijke aansprakelijkheid van 35 %' claimed from the defaulting subcontractor, i.e. the same claimed amount passed up the chain (administrative guidance, not law).","LR5 improvement 2026-12-12: exceptions added from art. 54, § 7 (e4, e5: no art. 54 liability where the art. 30bis, § 3 or 30ter, § 2 social joint liability was already applied to the same principal or contractor; meaning of 'applied' unresolved) and art. 58 (e6: private natural-person principal excluded, so not the last link), as in lk-e98271ec-97f0-479c-a613-8a82f1a326f9. The archived art. 54 notes an amendment by art. 35 of the Act of 10 February 2026 (in force 9 March 2026); that article (various-fiscal-provisions-act-2026-02-10) only replaces the Civil Code reference in § 3 and does not change § 8. Review set to null."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"recovery-code-art-54","passageId":"p-db38d9a6a5ee242177fc6071","quote":"zullen de opdrachtgever die de opdracht geeft om tegen een prijs de in artikel 53, eerste lid, 1°, a, bedoelde werken uit te voeren of te laten uitvoeren, de aannemer bedoeld in artikel 53, eerste lid, 3°, a, alsook iedere tussenkomende onderaannemer, hiervoor hoofdelijk aansprakelijk zijn."},{"id":"e2","sourceId":"recovery-code-art-54","passageId":"p-db38d9a6a5ee242177fc6071","quote":"De in het eerste lid vermelde aansprakelijkheid wordt in de eerste plaats toegepast in hoofde van de aannemer die een beroep heeft gedaan op de onderaannemer"},{"id":"e3","sourceId":"recovery-code-art-54","passageId":"p-db38d9a6a5ee242177fc6071","quote":"Ze wordt in getrapte volgorde toegepast ten opzichte van de in een voorafgaand stadium tussenkomende aannemers, en in de laatste plaats ten opzichte van de in het eerste lid bedoelde opdrachtgever, wanneer de in het tweede lid vermelde aannemer nagelaten heeft de van hem gevorderde sommen binnen dertig dagen na de betekening van een dwangbevel te vereffenen."},{"id":"e4","sourceId":"recovery-code-art-54","passageId":"p-2972ee5f2782dd611601d0cd","quote":"De in dit artikel bedoelde hoofdelijke aansprakelijkheid in hoofde van de opdrachtgever of aannemer is niet van toepassing wanneer de in artikel 30bis, § 3, of in artikel 30ter, § 2, van de wet van 27 juni 1969"},{"id":"e5","sourceId":"recovery-code-art-54","passageId":"p-2972ee5f2782dd611601d0cd","quote":"bedoelde hoofdelijke aansprakelijkheid reeds is toegepast in hoofde van dezelfde opdrachtgever of aannemer."},{"id":"e6","sourceId":"recovery-code-art-58","passageId":"p-54dfe4105857b24085801843","quote":"De artikelen 54 en 55 zijn niet van toepassing op de opdrachtgever-natuurlijke persoon in de mate dat hij voor louter privédoeleinden"},{"id":"e7","sourceId":"recovery-code-art-53","passageId":"p-8e32324d6420a081a27645cc","quote":"Art. 53 gewijzigd door de wet van 20.12.2021 (B.S. 28.12.2021 - Numac: 2021034484). Inwerkingtreding op 07.01.2022."},{"id":"e8","sourceId":"recovery-code-art-54","passageId":"p-aa3280b3d544dc879473d44f","quote":"Art. 54 treedt in werking op 01.01.2020"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-01-07","evidenceIds":["e7","e8"],"note":"Recovery code art. 53, which defines the works, was amended by the Act of 20 December 2021 from 7 January 2022; recovery code art. 54 start on 1 January 2020. The later date is used; an earlier wording applied from 1 January 2020. The amendment of 2026 to art. 54, § 3, only changes a Civil Code reference."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-79448326-cb1b-4a88-9693-aeafd60330cd

- inputSha256: `d3ecce17d855d062b86a719b04b9ecbf890b20a94c08cb2a99259b4328abc738`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (context), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (cited), royal-decree-2001-01-25/p-919cede66e6cf5a677f21423 (cited), royal-decree-2001-01-25/p-c991d05c6ff8dd53b9f60246 (cited), royal-decree-2001-01-25/p-7d9f59110285e28a51b491d7 (cited), royal-decree-2001-01-25/p-17981b81b30bf843149fd866 (context), royal-decree-2023-04-07/p-e85d29c6509aec8fa7b764b2 (context), royal-decree-2023-04-07/p-38bab1a3964dfea31305d6ef (cited), royal-decree-2023-04-07/p-bd5a6c84f64cf9fc0b196f58 (context), royal-decree-2023-04-07/p-b1e84b8714e043461d9307fc (context), royal-decree-2023-04-07/p-6fe996fac710615354b96193 (cited), royal-decree-2023-04-07/p-070ee5fd3b249d801c1a803e (context), royal-decree-2001-01-25/p-33cb258f1f8e074dfe7b2d65 (cited), royal-decree-2001-01-25/p-b2a40388aa5d26d62593c74e (cited), royal-decree-2001-01-25/p-b9ec8569322046c04afae798 (context), royal-decree-2001-01-25/p-7aa60028a47ea8f1f503c0e7 (cited), royal-decree-2001-01-25/p-690f0c25662182ebc683aafa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-79448326-cb1b-4a88-9693-aeafd60330cd","kind":"obligation","title":"Royal decree of 25 January 2001 art. 50bis §§ 1, 3 and 4 (inserted by the royal decree of 7 April 2023): every contractor gives its workers who do construction work on a temporary or mobile site a basic safety training of at least eight hours meeting five objectives, if possible before and in any case within one month after the worker starts on site, must be able to show at any time that the training meets the objectives, and before deployment ensures and can show that workers received and understood the site risk information; workers already on sites on 15 April 2023 had to be trained by 15 April 2024 (subject to the presumptions and exemptions under exceptions)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-e5fae1dd03b7a050504d5ff7","quote":"het realiseren van het bouwwerk, is elke aannemer ertoe gehouden aan zijn werknemers een"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-e5fae1dd03b7a050504d5ff7","quote":"basisveiligheidsopleiding met betrekking tot tijdelijke of mobiele bouwplaatsen te verstrekken."},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-e5fae1dd03b7a050504d5ff7","quote":"De aannemer moet op elk ogenblik kunnen aantonen dat de basisveiligheidsopleiding die zijn werknemers"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-e5fae1dd03b7a050504d5ff7","quote":"Deze opleiding heeft een totale duur van tenminste acht uur."},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-e5fae1dd03b7a050504d5ff7","quote":"1° beschikken over een basiskennis van de rol en de taken van de actoren betrokken bij tijdelijke of mobiele"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-e5fae1dd03b7a050504d5ff7","quote":"5° inzicht hebben in en toepassen van veilig en gezond gedrag op een tijdelijke of mobiele bouwplaats."},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-c991d05c6ff8dd53b9f60246","quote":"§ 3. De in § 1 bedoelde opleiding wordt aan de werknemer verstrekt, indien mogelijk vooraleer de"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-c991d05c6ff8dd53b9f60246","quote":"werkzaamheden op de tijdelijke of mobiele bouwplaats aan te vatten, en in elk geval, binnen een termijn van één"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-c991d05c6ff8dd53b9f60246","quote":"maand nadat deze werknemer de werkzaamheden heeft aangevat."},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-7d9f59110285e28a51b491d7","quote":"§ 4. In elk geval zorgt de werkgever ervoor dat de werknemers, voorafgaand aan de tewerkstelling op de"},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-7d9f59110285e28a51b491d7","quote":"tijdelijke of mobiele bouwplaats hebben ontvangen en kan hij aantonen dat de werknemers deze informatie wel"},{"id":"e12","sourceId":"royal-decree-2023-04-07","passageId":"p-38bab1a3964dfea31305d6ef","quote":"In het koninklijk besluit van 25 januari 2001 betreffende de tijdelijke of mobiele bouwplaatsen worden de artikelen 50bis tot 50septies ingevoegd"},{"id":"e13","sourceId":"royal-decree-2023-04-07","passageId":"p-6fe996fac710615354b96193","quote":"Dit besluit treedt in werking op 15 april 2023."},{"id":"e14","sourceId":"royal-decree-2023-04-07","passageId":"p-6fe996fac710615354b96193","quote":"dienen de personen die op 15 april 2023 reeds werkzaam zijn op tijdelijke of mobiele bouwplaatsen de basisveiligheidsopleiding te hebben gevolgd uiterlijk op 15 april 2024."},{"id":"e15","sourceId":"royal-decree-2001-01-25","passageId":"p-33cb258f1f8e074dfe7b2d65","quote":"Art. 50quater. [1 De aannemers zorgen ervoor dat de basisveiligheidsopleiding wordt gevolgd bij organisatoren"},{"id":"e16","sourceId":"royal-decree-2001-01-25","passageId":"p-919cede66e6cf5a677f21423","quote":"§ 2. De werknemers die werkzaamheden uitvoeren op een tijdelijke of mobiele bouwplaats worden vermoed te"},{"id":"e17","sourceId":"royal-decree-2001-01-25","passageId":"p-919cede66e6cf5a677f21423","quote":"1° ofwel beschikken zij over een attest waaruit blijkt dat zij de kennis bedoeld in § 1 hebben verworven door het"},{"id":"e18","sourceId":"royal-decree-2001-01-25","passageId":"p-919cede66e6cf5a677f21423","quote":"2° ofwel kunnen zij aantonen dat zij in de afgelopen tien jaar tenminste vijf jaar ervaring hebben verworven"},{"id":"e19","sourceId":"royal-decree-2001-01-25","passageId":"p-b2a40388aa5d26d62593c74e","quote":"Zonder afbreuk te doen aan de bepaling van artikel 50bis, § 2, kan de in het eerste lid bedoelde collectieve"},{"id":"e20","sourceId":"royal-decree-2001-01-25","passageId":"p-b2a40388aa5d26d62593c74e","quote":"arbeidsovereenkomst de voorwaarden bepalen waaronder werknemers kunnen worden vrijgesteld van het"},{"id":"e21","sourceId":"royal-decree-2001-01-25","passageId":"p-b2a40388aa5d26d62593c74e","quote":"volgen van de basisveiligheidsopleiding, voor zover deze werknemers kunnen aantonen dat zij de door de"},{"id":"e22","sourceId":"royal-decree-2001-01-25","passageId":"p-7aa60028a47ea8f1f503c0e7","quote":"De verplichtingen met betrekking tot de basisveiligheidsopleiding bedoeld in artikel 50bis, § 1"},{"id":"e23","sourceId":"royal-decree-2001-01-25","passageId":"p-7aa60028a47ea8f1f503c0e7","quote":"tot § 3 en artikel 50sexies zijn niet van toepassing op de volgende personen die kunnen aantonen dat er wordt"},{"id":"e24","sourceId":"royal-decree-2001-01-25","passageId":"p-7aa60028a47ea8f1f503c0e7","quote":"1° de werkgevers die gevestigd zijn in een andere lidstaat van de Europese Unie ten aanzien van hun"},{"id":"e25","sourceId":"royal-decree-2001-01-25","passageId":"p-7d9f59110285e28a51b491d7","quote":"(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>"}],"actor":{"text":"Every contractor (aannemer) whose workers carry out work to realise the structure on a temporary or mobile construction site; for § 4, the employer.","evidenceIds":["e1","e10"]},"action":{"text":"Gives its workers a basic safety training on temporary or mobile construction sites, of at least eight hours in total, aimed at least at the five objectives (roles of the site actors, organising cooperation, general prevention principles, applying prevention measures, safe and healthy behaviour), and can show at any time that the training followed meets those objectives.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"The training is followed with organisers that apply a quality-assurance system (art. 50quater).","evidenceIds":["e15"]},{"text":"In any case, before deployment on site, the employer ensures workers received the necessary information on the risks and prevention measures of working on such a site and can show they received and understood it.","evidenceIds":["e10","e11"]}],"exceptions":[{"text":"Presumption (art. 50bis § 2): workers who carry out work on a temporary or mobile site are presumed to hold the basic safety training if either (1°) they hold a certificate showing they acquired the knowledge of § 1 through another training, or (2°) they can show at least five years' experience in the last ten years from carrying out work on such sites.","evidenceIds":["e16","e17","e18"]},{"text":"Collective-agreement exemption (art. 50quinquies, second paragraph): without prejudice to art. 50bis § 2, a collective agreement concluded in the competent joint committee may set the conditions under which workers are exempted from following the basic safety training, as far as they can show they acquired the knowledge and skills in another way. Whether such an agreement applies to a given worker was not checked (the PC 124 agreement was not read for this record).","evidenceIds":["e19","e20","e21"]},{"text":"EU exemption (art. 50septies): the duties of art. 50bis §§ 1 to 3 (and art. 50sexies) do not apply to employers established in another EU member state, with regard to their workers, who can show that comparable basic-safety-training conditions set in that member state are met.","evidenceIds":["e22","e23","e24"]}],"timing":[{"text":"If possible before the worker starts work on the site and in any case within one month after starting.","evidenceIds":["e7","e8","e9"]},{"text":"Articles 50bis to 50septies were inserted by the royal decree of 7 April 2023, in force on 15 April 2023; persons already working on such sites on 15 April 2023 had to complete the training by 15 April 2024 at the latest, without prejudice to the presumptions of art. 50bis § 2.","evidenceIds":["e12","e13","e14"]}],"quantities":[{"text":"At least 8 hours; within 1 month of starting.","evidenceIds":["e4","e8"]}],"limitations":["Research package rq-cce3ff61397eecd2b4370cfc31e35463 (royal-decree-2001-01-25). Assigned passages p-e5fae1dd03b7a050504d5ff7 (art. 50bis § 1) and p-c991d05c6ff8dd53b9f60246 (§ 3); context passages p-7d9f59110285e28a51b491d7 (§ 4) and p-33cb258f1f8e074dfe7b2d65 (art. 50quater).","Research package rq-5afe615c334e6fdb4e33f2b64d09e0c2 (royal-decree-2023-04-07). Assigned passages p-38bab1a3964dfea31305d6ef (art. 1) and p-6fe996fac710615354b96193 (art. 3).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 8 December 2026 is not certified. Mechanical article labels in the index are often wrong for this PDF; the article named in the title is the real one. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","Royal decree of 7 April 2023 (Justel consolidated Dutch text): its art. 1 inserted arts. 50bis to 50septies; in force 15 April 2023 (art. 3). The extracted HTML replaces some characters (section sign, degree sign, accented letters) with U+FFFD, so quotes from it avoid those characters.","Not restated here because existing FAQ-based propositions already cite the decree for them: the presumptions of § 2 (lk-37518647-2a52-40ba-ba69-2285aa2341df), the repetition rule of § 3 second paragraph (lk-46b2da9b-92ec-4930-9baa-4b136ed4cab9) and the extension to self-employed persons and working employers in art. 50sexies (lk-62a7f441-f130-46d8-b255-b67d4586673e). The PC 124 collective agreements add sector rules (for example lk-6f550ea3-3117-43ca-8134-3481e5497472).","For Flie: a worker's basic-safety-training record (date, provider, proof) with a one-month reminder after the first site day is the natural feature; Flie can show missing proof to the office but must not block a worker's check-in on it, and the training record is the company's own data.","LR5 improvement 2026-12-10: added the exceptions that decide whether the duty applies to a given worker: the presumptions of art. 50bis § 2, the collective-agreement exemption of art. 50quinquies, second paragraph, and the EU exemption of art. 50septies, each quoted from the archived decree; the related records are lk-37518647-2a52-40ba-ba69-2285aa2341df and lk-b7ccb7bb-01bd-439c-be10-0a6babf09d01. Art. 50ter (stricter sector or company rules remain applicable) is not an exception and is not restated. The reviewers' minor point on the repetition rule of art. 50bis § 3 second paragraph (lk-46b2da9b-92ec-4930-9baa-4b136ed4cab9) is left open.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-04-15","evidenceIds":["e12","e13","e25"],"note":"Arts. 50bis to 50septies were inserted by the royal decree of 7 April 2023, in force on 15 April 2023. Transitional rule, stated in the record: persons already working on such sites on that day had until 15 April 2024 to complete the training."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-84cae946-c9b8-42c1-9ded-911c2b0151e8

- inputSha256: `de5667f2fede232d9f6dbe487c835885702fcaf60f14780c8cf9cb4a20a67a36`
- dependencyDigests: `{"lk-c10cd665-85bb-40c7-8577-7a3355503ccb": "b5f4e122475ac544520c13f74735de24c8c4f14f1c312a8dadcd9aba272f60aa"}`
- passages: public-procurement-act-2016/p-2b9cdc842c16c8eee9f2de68 (context), public-procurement-act-2016/p-fd92ecc085d585d5e7f887f6 (cited), public-procurement-act-2016/p-e2bad6f675c139df59307d7e (context), public-procurement-act-2016/p-83af246847663cbd56876e01 (context), public-procurement-act-2016/p-a87745043ee071a5a07da9ba (cited), public-procurement-act-2016/p-199e7ee7728e013c1e9386d0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-84cae946-c9b8-42c1-9ded-911c2b0151e8","kind":"prohibition","title":"Public contracts of EUR 30,000 or more, exclusion for unpaid taxes or social security contributions (Public Procurement Act of 17 June 2016, art. 68; art. 92 leaves it out for contracts with an estimated value below EUR 30,000): in a public contract of the classic sectors, save overriding reasons of public interest, the contracting authority excludes at any stage a candidate or tenderer that does not meet its obligations to pay taxes or social security contributions, unless the unpaid amount does not exceed an amount set by the King, or the candidate shows certain, payable claims free of third-party commitments on public authorities or public enterprises at least equal to the arrears less that threshold; the authority gives each operator once the chance to regularise within five working days of its notification; the article ceases to apply if the debts, interest or fines were paid or a binding payment arrangement was made before the request to participate or the tender deadline","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"public-procurement-act-2016","passageId":"p-fd92ecc085d585d5e7f887f6","quote":"sluit de aanbestedende overheid een kandidaat of inschrijver van deelname aan de plaatsingsprocedure uit, in welk stadium van de procedure ook, wanneer de kandidaat of inschrijver niet blijkt te voldoen aan zijn verplichtingen tot betaling van belastingen enerzijds of socialezekerheidsbijdragen anderzijds, tenzij :"},{"id":"e2","sourceId":"public-procurement-act-2016","passageId":"p-fd92ecc085d585d5e7f887f6","quote":"wanneer het onbetaald gebleven bedrag het door de Koning te bepalen bedrag niet overschrijdt; of"},{"id":"e3","sourceId":"public-procurement-act-2016","passageId":"p-fd92ecc085d585d5e7f887f6","quote":"schuldvorderingen bezit die zeker, opeisbaar en vrij van elke verbintenis tegenover derden zijn. Deze schuldvorderingen moeten ten minste gelijk zijn aan de achterstallige afbetaling van de fiscale dan wel de sociale schulden verminderd met het door de Koning in uitvoering van de bepaling onder 1"},{"id":"e4","sourceId":"public-procurement-act-2016","passageId":"p-fd92ecc085d585d5e7f887f6","quote":"De aanbestedende overheid geeft elke ondernemer echter de kans om zich in de loop van de plaatsingsprocedure in regel te stellen ten opzichte van de sociale en fiscale verplichtingen nadat ze een eerste maal heeft vastgesteld dat de kandidaat of inschrijver op dit vlak niet voldeed aan de eisen."},{"id":"e5","sourceId":"public-procurement-act-2016","passageId":"p-fd92ecc085d585d5e7f887f6","quote":"Vanaf deze kennisgeving geeft de aanbestedende overheid de ondernemer een termijn van vijf werkdagen om het bewijs te geven van zijn regularisatie. Van deze regularisatie kan slechts"},{"id":"e6","sourceId":"public-procurement-act-2016","passageId":"p-fd92ecc085d585d5e7f887f6","quote":"Deze termijn gaat in de dag die volgt op de kennisgeving."},{"id":"e7","sourceId":"public-procurement-act-2016","passageId":"p-fd92ecc085d585d5e7f887f6","quote":"Dit artikel is niet langer van toepassing indien de kandidaat of inschrijver zijn verplichtingen is nagekomen door de verschuldigde belastingen of socialezekerheidsbijdragen, met inbegrip van lopende rente of boeten, indien toepasselijk, te betalen of een bindende regeling tot betaling daarvan aan te gaan"},{"id":"e8","sourceId":"public-procurement-act-2016","passageId":"p-fd92ecc085d585d5e7f887f6","quote":"Behalve om dwingende redenen van algemeen belang en behoudens het in paragraaf 3 vermelde geval"},{"id":"e9","sourceId":"public-procurement-act-2016","passageId":"p-fd92ecc085d585d5e7f887f6","quote":"De Koning bepaalt de in aanmerking te nemen fiscale dan wel sociale schulden, alsook de ter zake geldende nadere regels."},{"id":"e10","sourceId":"public-procurement-act-2016","passageId":"p-a87745043ee071a5a07da9ba","quote":"De overheidsopdrachten waarvan de geraamde waarde lager is dan 30.000 euro zijn uitsluitend onderworpen aan :"},{"id":"e11","sourceId":"public-procurement-act-2016","passageId":"p-a87745043ee071a5a07da9ba","quote":"de bepalingen inzake het personeel en materieel toepassingsgebied bedoeld in hoofdstuk 1 van titel 2;"},{"id":"e12","sourceId":"public-procurement-act-2016","passageId":"p-a87745043ee071a5a07da9ba","quote":"(1)<W 2023-02-08/01, art. 6, 004; Inwerkingtreding : 01-01-2025>"}],"actor":{"text":"The contracting authority, in a public contract of the classic sectors with an estimated value of EUR 30,000 or more, towards candidates and tenderers with tax or social security arrears.","evidenceIds":["e1","e10"]},"action":{"text":"Exclude a candidate or tenderer that does not meet its obligations to pay taxes or social security contributions, after once giving it the chance to regularise.","evidenceIds":["e1","e4"]},"conditions":[{"text":"The public contract has an estimated value of EUR 30,000 or more. Art. 92 subjects contracts with an estimated value below EUR 30,000 only to title 1 (except arts. 12 to 12/8 and 14), the scope rules of title 2, chapter 1, and art. 165, § 2; art. 68 is in title 2 but outside chapter 1, so it does not apply to them (see lk-c10cd665-85bb-40c7-8577-7a3355503ccb). Example: a EUR 12,000 repair job concluded by accepted invoice involves no art. 68 debt check or exclusion.","evidenceIds":["e10","e11"]},{"text":"The King determines which tax and social debts are taken into account and the detailed rules.","evidenceIds":["e9"]}],"exceptions":[{"text":"No exclusion if the unpaid amount does not exceed the threshold set by the King, or if the operator holds certain, payable and unencumbered claims on public authorities or enterprises at least equal to the arrears less that threshold.","evidenceIds":["e2","e3"]},{"text":"No exclusion for overriding reasons of public interest, or if the debts (with interest and fines) were paid or a binding payment arrangement was concluded before the request to participate or, in open procedures, the tender deadline.","evidenceIds":["e7","e8"]}],"timing":[{"text":"Regularisation: proof within five working days starting the day after the authority's notification; usable only once.","evidenceIds":["e5","e6"]}],"limitations":["Research package rq-ee8be7deee8f02adeef7ff0bcf297c52. Assigned passages p-fd92ecc085d585d5e7f887f6.","Source: Justel consolidated Dutch text of the Public Procurement Act of 17 June 2016 (Justel note: text updated to 16 February 2026). Force on 9 December 2026 and later amendments were not verified; the implementing royal decrees (thresholds and detailed rules) were not read.","The Act governs the award (and some execution aspects) of public contracts by contracting authorities; private construction contracts are outside it.","The threshold amount and the debts considered are set by the royal decree of 18 April 2017 (arts. 62 and 63: no exclusion for a social security or tax debt of at most EUR 3,000 or with a respected payment deferral), stated in lk-446a819f-a18d-4bb3-9e3a-96a5c38989ef and lk-d8754177-9107-4a75-923f-1a5f9580bb7b; this proposition holds the Act's text only. Joint-liability withholding for social and tax debts of contractors is a related but separate regime (REG-d2071c64).","For Flie: Flie does not track a company's tax or social security account; at most an office reminder to check the company's own status before a tender for a public contract of EUR 30,000 or more.","Special sectors (title 3) were not analysed in this record: art. 151, § 1 (passage p-ac4296f2065c28338a35f51c) makes the art. 67 to 69 exclusion grounds part of the exclusion rules where the contracting entity is a contracting authority, art. 124, § 2 keeps arts. 67 and 68 in some negotiated procedures without prior call, and art. 162 sets the same EUR 30,000 limited-value rule for title 3. Art. 18 extends title 2, chapters 1 to 5, to certain subsidised contracts at or above the European threshold; not analysed here.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-12: both blind reviews (SCOPE, MAJOR): limited the title, actor and conditions to contracts with an estimated value of EUR 30,000 or more, because art. 92 leaves art. 68 out below that value; added evidence e10 and e11, the special-sectors note and a DEPENDS_ON edge to the art. 92 record; schema 1.2.0."],"relationships":[{"type":"DEPENDS_ON","target":"lk-c10cd665-85bb-40c7-8577-7a3355503ccb","evidenceIds":["e10","e11"],"note":"Art. 92 decides whether art. 68 applies: contracts with an estimated value below EUR 30,000 are 'uitsluitend onderworpen aan' title 1, the title 2 chapter 1 scope rules and art. 165, § 2, which do not include art. 68."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e12"],"note":"Start of the latest wording relied on: art. 92 of the Public Procurement Act of 17 June 2016, footnote (1), Act of 8 February 2023, in force 1 January 2025. Later than necessary for the main rule: art. 68 itself applies to contracts announced from 30 June 2017."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9de34325-7eaf-4a0b-8af3-506b18cb2e9f

- inputSha256: `c8e91a668daf376b407f2f0325eee0daf8b6c12110a3c0e613661357984f5cda`
- dependencyDigests: `{"lk-bf226084-6a40-4352-97fa-36af425ea03b": "711f788d689a0a1286e0774ecef562b916faa8989e5b1fe6d1cd29c1ef89515c"}`
- passages: recovery-code-art-55/p-09cd636441a49a7fcd17daae (cited), recovery-code-art-55/p-0092b24d6492a5a0f04cfbbd (cited), recovery-code-art-55/p-0efd8e5d3aecc5d521db4e14 (cited), recovery-code-art-55/p-ca666b97bb201a4a20e8cb9b (cited), recovery-code-art-55/p-bb3b7b39b51fa15c5cb201df (context), recovery-code-art-53/p-d6e0acba46cb3ad2b05c47d9 (context), recovery-code-art-53/p-8bce7cf4f3abf43d13f95723 (cited), recovery-code-art-58/p-82386ce7af8b966824855dbc (context), recovery-code-art-58/p-54dfe4105857b24085801843 (cited), recovery-code-art-53/p-efde5a5d86f4272bc982dfee (context), recovery-code-art-53/p-8e32324d6420a081a27645cc (cited), recovery-code-art-55/p-1674d3dee3407de61808d70b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9de34325-7eaf-4a0b-8af3-506b18cb2e9f","kind":"obligation","title":"Recovery code article 55, §§ 1-3: withhold and pay over 15% when paying a (sub)contractor with fiscal and non-fiscal debts","actor":{"text":"Principal paying a contractor, or contractor paying a subcontractor, for article 53 works.","evidenceIds":["e1","e2"]},"action":{"text":"Must withhold 15 percent of the amount it owes, excluding VAT, and pay it to the official designated by the King under the modalities set by the King.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The payee has fiscal and non-fiscal debts at the moment of payment; applies to each payment of part or all of the price. 'Fiscal and non-fiscal debts' has the article 53, first paragraph, 5° meaning: sums owed under fiscal and non-fiscal claims, including unpaid article 54 joint-liability amounts, and sums owed under foreign tax claims for which recovery assistance was requested.","evidenceIds":["e1","e2","e4","e5"]}],"exceptions":[{"text":"Sums covered by a correctly observed payment plan, and debts in suspension during the suspension period of a judicial reorganisation (Code of economic law, book XX, title V), are not debts for articles 54 to 59; a payee whose only debts are of that kind does not trigger the withholding.","evidenceIds":["e6"]},{"text":"Where applicable, withholding and payment over are limited to the amount of the (sub)contractor's debts at the moment of payment.","evidenceIds":["e3"]},{"text":"Article 55 does not apply to a principal who is a natural person to the extent that it has article 53 works carried out for purely private purposes (article 58); a contractor paying its subcontractor remains bound by § 2.","evidenceIds":["e7"]}],"timing":[{"text":"At the time of the payment to the (sub)contractor.","evidenceIds":["e1"]}],"quantities":[{"text":"15 percent of the amount owed, excluding VAT, capped at the payee's debts at the moment of payment.","evidenceIds":["e1","e3"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","FisconetPlus consolidated Dutch text of the Code on amicable and forced recovery of fiscal and non-fiscal claims (Wetboek Invordering, inserted by the Act of 13 April 2019, Numac 2019041000); the archived page states entry into force on 1 January 2020. The French text, the authentic Belgian Official Gazette publication and later amendments were not checked; current applicability unverified.","Payment modalities are set by royal decree. Cross-check 2026-12-08: royal-decree-2019-12-20 art. 4 (p-acdb6aca85fc273087f0f1d7) requires payment to the receiver of the FPS Finance collection and recovery service at the same time as the payment to the contractor, only by deposit or transfer, stating the enterprise number, the invoice amount and date and the contractor's name, with a copy of the invoices sent at the same time. Art. 18 of that decree (p-af8bff68b67868049df102cc) repeals KB/WIB 92 arts. 207 to 209, the former modalities inserted by royal-decree-2007-12-27 arts. 20 to 22 (recorded in a separate, historical proposition). Use and refund of the withheld amount: recovery-code-art-57 and royal-decree-2019-12-20 art. 6. The decree entered into force on 1 January 2020 (art. 22). Current force not certified.","Article 55, § 5 (separate proposition) governs how debts are established through the FPS Finance database and the certificate route for invoices of 7,143 euro or more.","LR5 improvement 2026-12-12: added the article 53, 5° definition of 'fiscal and non-fiscal debts' with its payment-plan and judicial-reorganisation carve-out (recorded in lk-bf226084-6a40-4352-97fa-36af425ea03b, linked DEPENDS_ON) and the article 58 private natural-person principal exclusion (recorded in lk-abd95904-7ee4-47cf-905d-4169aba39be0, whose own record carries the exception; no edge added here); title widened from 'tax debts'. The archived article 53 notes an amendment by the Act of 20 December 2021 (in force 7 January 2022) that was not read; mixed private and professional use under article 58 is not resolved."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"recovery-code-art-55","passageId":"p-0092b24d6492a5a0f04cfbbd","quote":"§ 1. De opdrachtgever die voor de in artikel 53, eerste lid, 1°, vermelde werken, een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, is verplicht bij die betaling 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde, in te houden en te storten aan de door de Koning aangewezen ambtenaar volgens de door Hem bepaalde modaliteiten."},{"id":"e2","sourceId":"recovery-code-art-55","passageId":"p-0efd8e5d3aecc5d521db4e14","quote":"§ 2. De aannemer die voor de in artikel 53, eerste lid, 1°, vermelde werken, een deel of het geheel van de prijs betaalt aan een onderaannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, is verplicht bij die betaling 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde, in te houden en te storten"},{"id":"e3","sourceId":"recovery-code-art-55","passageId":"p-ca666b97bb201a4a20e8cb9b","quote":"§ 3. De in dit artikel bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling."},{"id":"e4","sourceId":"recovery-code-art-53","passageId":"p-8bce7cf4f3abf43d13f95723","quote":"a) de sommen verschuldigd uit hoofde van fiscale en niet-fiscale schuldvorderingen, met inbegrip van de niet-betaalde bedragen in het kader van de hoofdelijke aansprakelijkheid bedoeld in artikel 54;"},{"id":"e5","sourceId":"recovery-code-art-53","passageId":"p-8bce7cf4f3abf43d13f95723","quote":"b) de sommen verschuldigd uit hoofde van buitenlandse fiscale schuldvorderingen waarvoor invorderingsbijstand is gevraagd in het kader van internationale en communautaire rechtsinstrumenten."},{"id":"e6","sourceId":"recovery-code-art-53","passageId":"p-8bce7cf4f3abf43d13f95723","quote":"De sommen waarvoor een correct nageleefd afbetalingsplan bestaat en de schulden in de opschorting tijdens de periode van opschorting die wordt bedoeld in het Wetboek van economisch recht, boek XX, titel V, met betrekking tot de gerechtelijke reorganisatie, worden niet beschouwd als schulden in de zin van de artikelen 54 tot 59."},{"id":"e7","sourceId":"recovery-code-art-58","passageId":"p-54dfe4105857b24085801843","quote":"De artikelen 54 en 55 zijn niet van toepassing op de opdrachtgever-natuurlijke persoon in de mate dat hij voor louter privédoeleinden de in artikel 53, eerste lid, 1°, vermelde werken laat uitvoeren."},{"id":"e8","sourceId":"recovery-code-art-53","passageId":"p-8e32324d6420a081a27645cc","quote":"Inwerkingtreding op 07.01.2022."},{"id":"e9","sourceId":"recovery-code-art-55","passageId":"p-09cd636441a49a7fcd17daae","quote":"Art. 55 treedt in werking op 01.01.2020"},{"id":"e10","sourceId":"recovery-code-art-58","passageId":"p-54dfe4105857b24085801843","quote":"Art. 58 treedt in werking op 01.01.2020"}],"relationships":[{"type":"DEPENDS_ON","target":"lk-bf226084-6a40-4352-97fa-36af425ea03b","evidenceIds":["e1","e4","e6"],"note":"§§ 1 and 2 trigger on 'fiscale en niet-fiscale schulden', defined for articles 54 to 59 by article 53, first paragraph, 5°, recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-01-07","evidenceIds":["e8","e9","e10"],"note":"Arts. 55 and 58 of the Recovery Code apply since 1 January 2020. The record also states the definition of debts in art. 53, whose archived wording dates from 7 January 2022 (Act of 20 December 2021); the archive does not show which words changed, so the same rule may have applied from 1 January 2020."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a256f07f-419a-49f2-85e4-27c0093d0a9b

- inputSha256: `d35289b1db14d31a23868f310b0dd9e10f49b0c4ed489a8291885a5ab49f4694`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27/p-247e9e1eca6f3df6fc129252 (context), royal-decree-2007-12-27/p-2846003fe10ab52a8ea7e457 (cited), royal-decree-2007-12-27/p-51f7cd8e1176127c7ea6cd78 (context), social-security-act-1969/p-d256381376ae461ceb970f84 (context), social-security-act-1969/p-424476065e5497d5fae724d0 (cited), social-security-act-1969/p-1cb965b4c927929995ec5798 (context), social-security-act-1969/p-932230bae82cddc3a1f7442d (context), social-security-act-1969/p-af1069c8c6ad47cdba6ebd46 (cited), social-security-act-1969/p-2cb6eaeb3ed75a7ea7fd01ac (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a256f07f-419a-49f2-85e4-27c0093d0a9b","kind":"threshold","title":"Royal decree of 27 December 2007, article 31: declaration-of-works exemptions below 30,000 and 5,000 euro","actor":{"text":"Contractor under article 30bis, § 7, of the Act of 27 June 1969 (art. 31 names 'aannemers'; whether it also reaches persons treated as a contractor under § 7, such as an own-account developer, is not stated in the text read and is unknown).","evidenceIds":["e1"]},"action":{"text":"Article 30bis, § 7 (notification of works) does not apply to a contractor that uses no subcontractor for works whose total amount entrusted to it, excluding VAT, is below 30,000 euro; nor to a contractor that uses a single subcontractor for entrusted work whose total amount excluding VAT is below 5,000 euro.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"The thresholds do not apply to the works of art. 30bis, § 1, 1°, b) that must be the subject of a prior notice for the protection of the safety and health of workers under the Act of 4 August 1996 (art. 30bis, § 9, third paragraph, which art. 31 implements): for those works § 7 applies whatever the amount.","evidenceIds":["e4","e5"]},{"text":"Once art. 49 of the Programme Act of 26 December 2022 is in force, the archived future-law version of art. 30bis, § 9 also makes the limitation of § 7 inapplicable to maintenance and/or cleaning activities. Its in-force date is not determined in the archive and is unknown here; the current consolidated text does not contain the sentence.","evidenceIds":["e6"]}],"timing":[{"text":"The EUR 30,000 and EUR 5,000 limits are annotated as inserted by royal decree 2013-12-21/07, art. 3, with entry into force on 1 January 2014; the annotation is not itself the legal instrument.","evidenceIds":["e3"]}],"quantities":[{"text":"Below 30,000.00 EUR excluding VAT with no subcontractor.","evidenceIds":["e1"]},{"text":"Below 5,000.00 EUR excluding VAT with one single subcontractor.","evidenceIds":["e2"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Consolidated Justel version of the royal decree of 27 December 2007 (Numac 2007003609), incorporating amendments published up to 12 February 2026. Authentic publication, the French text and later amendments were not checked; current applicability unverified.","Thresholds as amended by royal decree 2013-12-21/07, recorded in force from 1 January 2014. The exemption covers only article 30bis, § 7; it does not mention article 30ter, § 7, and it does not affect withholding or joint liability. The text is ambiguous about whether the 5,000 euro amount refers to the contractor's whole entrusted work or the subcontracted part; check NSSO instructions.","Cross-check 2026-12-08: the delegation is social-security-act-1969 art. 30bis § 9 (p-d256381376ae461ceb970f84): the King may limit §§ 7 and 8 to works above an amount set by Him where no subcontractor, or a single subcontractor, is used, but not for works under § 1, 1°, b that need a prior notice under the Act of 4 August 1996. § 9 speaks of 'werken waarvan het totaal bedrag', which does not resolve the 5,000 euro ambiguity. NSSO instructions are not archived.","Cross-check 2026-12-08: NSSO instructions are now partly archived as rsz-catena-chain-declaration-faq (RSZ guidance, not law; p-85f26ca7ca897d3fea272a0f, p-c1c796e0317a5ad8f77d655e). It states the exception 'from 1 January 2014' as: no subcontractor and a total amount excluding VAT below EUR 30,000, or a single subcontractor and a total amount excluding VAT below EUR 5,000; amounts are computed per contract (total for fixed-term work, yearly invoicing for open-ended work); if a condition stops being met during the works the contractor must inform the NSSO at once and declare. Its example (two subcontractors, contract value EUR 600, declaration required) and its wording 'het totaalbedrag' read the EUR 5,000 as the total amount of the contract, not only the subcontracted part; this is the administration's reading, not a ruling on the text.","Cross-check 2026-12-08: the same FAQ (p-b6db50a680cb8d09b84670a7) applies the same EUR 30,000 / EUR 5,000 thresholds to cleaning of immovable property under the Programme Act of 26 December 2022. programme-act-2022-12-26 art. 49 (p-27cb870173d7974c2e43d2a2, as amended by the Act of 5 November 2023) would make the § 9 threshold limitation inapplicable to such cleaning and maintenance, but art. 52 (p-2751d491bbf7b924a6bd4afb) leaves its entry into force to the King, and the consolidated art. 30bis, § 9 in social-security-act-1969 (p-d256381376ae461ceb970f84, p-424476065e5497d5fae724d0; text updated to 2 July 2026) does not contain that sentence. The FAQ therefore matches the consolidated text; whether art. 49 has since been brought into force was not found in the archive.","Cross-check 2026-12-09 (RSZ notice, not law; rsz-withholding-contractors-clients-notice p-33970e9d69e24ef0ef666a39, p-c64116fc750852c466d7bd44): RSZ applies the EUR 30,000 and EUR 5,000 exemptions, from 1 January 2014, to art. 30bis only; for the art. 30ter sectors all contracts are declared 'ongeacht het bedrag', which fits art. 31 naming only art. 30bis, § 7. The notice words the EUR 5,000 as the amount of 'werken' with one single subcontractor and does not resolve whether that is the whole contract or the subcontracted part.","Cross-check 2026-12-09 (guidance, not law; rsz-checkinatwork-faq-2025-10-15 passage p-4df8753d33f184739255ac32): RSZ states that on 15 October 2025 no royal decree implementing Programme Act 2022 art. 49 existed, so the EUR 30,000 and EUR 5,000 limits still applied to cleaning. This narrows the open point to the period after that date.","LR5 improvement 2026-12-10: the exception for the works that require a prior safety notice (§ 9, third paragraph) is now a structured exception instead of a limitation note, so the thresholds are not read as exempting those works. The archived future-law version of § 9 (p-af1069c8c6ad47cdba6ebd46, footnote 14: Programme Act of 26 December 2022 art. 49, in force 'onbepaald') contains the maintenance and cleaning sentence that the current consolidated version lacks, as the earlier cross-check said; the open point for the period after 15 October 2025 stays open. The RSZ reading of the EUR 5,000 as the whole contract remains guidance, not a ruling on the text."],"jurisdiction":"BE","regulatoryIds":["REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27","passageId":"p-2846003fe10ab52a8ea7e457","quote":"Art. 31.Voormeld artikel 30bis, § 7, is niet van toepassing op de aannemers die geen beroep doen op een\nonderaannemer, voor de werken waarvoor het totaal bedrag, exclusief de belasting over de toegevoegde\nwaarde, die aan hen zijn toevertrouwd, [1 lager is dan 30.000,00 EUR]1."},{"id":"e2","sourceId":"royal-decree-2007-12-27","passageId":"p-2846003fe10ab52a8ea7e457","quote":"toepassing op aannemers die een beroep doen op één enkel onderaannemer voor de hen toevertrouwde\nwerkzaamheden waarvan het totale bedrag zonder belasting op de toegevoegde waarde lager is dan 5.000,00\nEUR.]1"},{"id":"e3","sourceId":"royal-decree-2007-12-27","passageId":"p-2846003fe10ab52a8ea7e457","quote":"(1)<KB 2013-12-21/07, art. 3, 007; Inwerkingtreding : 01-01-2014>"},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"De beperkingen bedoeld in het eerste en tweede lid zijn niet van toepassing op de werken bedoeld in"},{"id":"e5","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"die het voorwerp moeten zijn van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers"},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-af1069c8c6ad47cdba6ebd46","quote":"geldt niet voor onderhouds- en/of reinigingsactiviteiten."}],"relationships":[{"type":"SUPERSEDES","target":"lk-7b78e4c8-993a-43ce-ab81-306a5f8158ea","evidenceIds":["e1"],"note":"Replaces the first-publication wording of art. 31 (EUR 25,000 without a subcontractor, lk-7b78e4c8-993a-43ce-ab81-306a5f8158ea) with the consolidated thresholds of EUR 30,000 and EUR 5,000 in force from 1 January 2014. The claims of this record are unchanged; only the relationship is added."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e3"],"note":"Start of the quoted wording of art. 31 of the royal decree of 27 December 2007: footnote (1), royal decree of 21 December 2013, in force 1 January 2014. An earlier wording may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked. The Act of 26 December 2022 (art. 49) adds an exception for cleaning and maintenance work whose start date is still undetermined."},"verifiedOn":"2026-12-24"}}
```

## lk-ad315efe-6d5d-4c45-8f11-c0b0ccc73672

- inputSha256: `95ef47a831045f373114ae4bb2af580396bfe61577f01bc2ead7bf911b6efecb`
- dependencyDigests: `{}`
- passages: recovery-code-art-55/p-ca666b97bb201a4a20e8cb9b (cited), recovery-code-art-55/p-bb3b7b39b51fa15c5cb201df (cited), recovery-code-art-55/p-2bba2ae34f1f7d38f95a79c2 (context), recovery-code-art-55/p-09cd636441a49a7fcd17daae (cited), recovery-code-art-55/p-0092b24d6492a5a0f04cfbbd (cited), recovery-code-art-55/p-0efd8e5d3aecc5d521db4e14 (context), recovery-code-art-54/p-2972ee5f2782dd611601d0cd (context), recovery-code-art-54/p-db38d9a6a5ee242177fc6071 (cited), recovery-code-art-55/p-1674d3dee3407de61808d70b (context), recovery-code-art-54/p-1f5aee173bfe0139abf7b3ce (context), recovery-code-art-54/p-aa3280b3d544dc879473d44f (cited), recovery-code-art-54/p-8b1b19126d574efa3707e54d (context), various-fiscal-provisions-act-2026-02-10/p-7539e7e53cab928dfeafc9c6 (context), various-fiscal-provisions-act-2026-02-10/p-3a164d50b13e72f8ea9e37b1 (cited), various-fiscal-provisions-act-2026-02-10/p-d9d23e8a432e43a64d4dfe25 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ad315efe-6d5d-4c45-8f11-c0b0ccc73672","kind":"exception","title":"Recovery code article 55, § 4: correct withholding releases the principal or contractor from the joint liability of article 54, §§ 1 and 2","actor":{"text":"Principal or contractor paying a (sub)contractor with fiscal and non-fiscal debts at the moment of payment.","evidenceIds":["e1"]},"action":{"text":"When the 15% withholding and payment over were correctly made at every payment of part or all of the price, the article 54, §§ 1 and 2 joint liability is not applied; when they were not, any amounts paid over are deducted from the amount for which the principal or contractor is held liable.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Correct withholding and payment at each payment, not only some payments. The amount to withhold and pay over is 15% of the amount owed, excluding VAT, but no more than the debts of the contractor or subcontractor at the moment of payment (art. 55, §§ 1 and 3; duty in lk-9de34325-7eaf-4a0b-8af3-506b18cb2e9f).","evidenceIds":["e1","e3","e6"]}],"exceptions":[{"text":"Article 55, § 4 names only the joint liability of article 54, §§ 1 and 2. It does not name the separate stepped liability of article 54, § 8, under which the principal, the contractor and every intervening subcontractor are jointly and severally liable when sums claimed from a subcontractor under §§ 1 and 2 are not or not fully paid (lk-1fa9d88c-d368-4d76-b1ba-3a1b01dc88aa). Whether correct withholding on one's own payments also releases from § 8 is not stated in § 4.","evidenceIds":["e1","e4","e5"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","FisconetPlus consolidated Dutch text of the Code on amicable and forced recovery of fiscal and non-fiscal claims (Wetboek Invordering, inserted by the Act of 13 April 2019, Numac 2019041000); the archived page states entry into force on 1 January 2020. The French text, the authentic Belgian Official Gazette publication and later amendments were not checked; current applicability unverified."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"recovery-code-art-55","passageId":"p-bb3b7b39b51fa15c5cb201df","quote":"§ 4. Wanneer de in de paragrafen 1 en 2 bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs van de werken aan een aannemer of onderaannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, wordt de in artikel 54, §§ 1 en 2, bedoelde hoofdelijke aansprakelijkheid niet toegepast."},{"id":"e2","sourceId":"recovery-code-art-55","passageId":"p-bb3b7b39b51fa15c5cb201df","quote":"worden bij de toepassing van de in artikel 54, §§ 1 en 2, bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld."},{"id":"e3","sourceId":"recovery-code-art-55","passageId":"p-0092b24d6492a5a0f04cfbbd","quote":"is verplicht bij die betaling 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde, in te houden"},{"id":"e4","sourceId":"recovery-code-art-54","passageId":"p-db38d9a6a5ee242177fc6071","quote":"Wanneer de betaling van de sommen die van een onderaannemer worden gevorderd bij toepassing van de hoofdelijke aansprakelijkheid bedoeld in de paragrafen 1 en 2, niet of niet volledig werd verricht, zullen de opdrachtgever"},{"id":"e5","sourceId":"recovery-code-art-54","passageId":"p-db38d9a6a5ee242177fc6071","quote":"alsook iedere tussenkomende onderaannemer, hiervoor hoofdelijk aansprakelijk zijn."},{"id":"e6","sourceId":"recovery-code-art-55","passageId":"p-ca666b97bb201a4a20e8cb9b","quote":"inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling."},{"id":"e7","sourceId":"recovery-code-art-55","passageId":"p-09cd636441a49a7fcd17daae","quote":"Art. 55 treedt in werking op 01.01.2020"},{"id":"e8","sourceId":"recovery-code-art-54","passageId":"p-aa3280b3d544dc879473d44f","quote":"Art. 54 treedt in werking op 01.01.2020"},{"id":"e9","sourceId":"various-fiscal-provisions-act-2026-02-10","passageId":"p-3a164d50b13e72f8ea9e37b1","quote":"Art. 35. In artikel 54, § 3, van hetzelfde Wetboek"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-01-01","evidenceIds":["e7","e8","e9"],"note":"Arts. 54 and 55 of the Recovery Code entered into force on 1 January 2020 and the archived page shows no amendment of art. 55. The change of art. 54 on 9 March 2026 concerns only § 3 (references to the Civil Code), which the record does not use. The King could set an earlier date for some categories of claims; no such decree was checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c22c285b-037f-49e7-a6b1-a942e23e4bd5

- inputSha256: `bd6dc213659c3be8a9461c8135ddb7b4d2e539beb86fa8561119a533a73377bd`
- dependencyDigests: `{}`
- passages: royal-decree-1974-04-18/p-fce5811fb01679579b25d22f (context), royal-decree-1974-04-18/p-4be8c88b9873a8fc07ccee37 (cited), royal-decree-1974-04-18/p-281b12b68ebb9a0235507e31 (context), royal-decree-1974-04-18/p-cc4c193a9bbd16927ad85d89 (context), royal-decree-1974-04-18/p-d8d77d7092eecf5d04fad503 (cited), royal-decree-1974-04-18/p-2bb3f827087fe27af07f8232 (context), royal-decree-1974-04-18/p-c1350d64abdc0d32c40f32d5 (context), royal-decree-1974-04-18/p-e799380183306ec5f30bb9b1 (cited), royal-decree-1974-04-18/p-db7e52db2677454f22c87610 (cited), royal-decree-1974-04-18/p-3b339fa4ead9d3403e6bd58c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c22c285b-037f-49e7-a6b1-a942e23e4bd5","kind":"financial","title":"Royal decree 18 April 1974 art. 5: a worker paid by the piece or by the task receives for a public holiday the pay earned in the four weeks before the holiday divided by the days worked in that period (special rules for home workers)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"royal-decree-1974-04-18","passageId":"p-4be8c88b9873a8fc07ccee37","quote":"Wanneer de werknemer per stuk of per taak wordt betaald, heeft hij recht op de betaling van een loon dat overeenstemt met het loon dat hij gedurende de vier weken die de feestdag voorafgaan, heeft verdiend, gedeeld door het aantal dagen waarop hij gedurende deze periode heeft gewerkt."},{"id":"e2","sourceId":"royal-decree-1974-04-18","passageId":"p-4be8c88b9873a8fc07ccee37","quote":"In bijzondere omstandigheden, kunnen andere berekeningsmodaliteiten door Ons worden voorgeschreven."},{"id":"e3","sourceId":"royal-decree-1974-04-18","passageId":"p-4be8c88b9873a8fc07ccee37","quote":"Wanneer het een huisarbeider betreft, wordt elke werkdag beschouwd als een dag waarop hij werkelijk heeft gewerkt met uitzondering van :"},{"id":"e4","sourceId":"royal-decree-1974-04-18","passageId":"p-4be8c88b9873a8fc07ccee37","quote":"de dagen onvrijwillige werkloosheid die aanleiding hebben gegeven tot uitbetaling van werkloosheidsuitkeringen;"},{"id":"e5","sourceId":"royal-decree-1974-04-18","passageId":"p-4be8c88b9873a8fc07ccee37","quote":"de dagen arbeidsongeschiktheid die aanleiding hebben gegeven tot uitbetaling van de vergoedingen inzake ziekte- en invaliditeitsverzekering;"},{"id":"e6","sourceId":"royal-decree-1974-04-18","passageId":"p-4be8c88b9873a8fc07ccee37","quote":"Om die uitzonderingen te genieten moet de werknemer de bovenbedoelde omstandigheden aan zijn werkgever bewijzen."},{"id":"e7","sourceId":"royal-decree-1974-04-18","passageId":"p-d8d77d7092eecf5d04fad503","quote":"Inwerkingtreding : 24 april 1974"},{"id":"e8","sourceId":"royal-decree-1974-04-18","passageId":"p-4be8c88b9873a8fc07ccee37","quote":"de carensdagen bepaald bij artikel 1 van het koninklijk besluit van 31 december 1963"},{"id":"e9","sourceId":"royal-decree-1974-04-18","passageId":"p-e799380183306ec5f30bb9b1","quote":"De werknemer heeft geen recht op het loon voor een feestdag, wanneer hij zonder rechtvaardiging afwezig is geweest op de gewone arbeidsdag welke aan die feestdag voorafgaat of erop volgt."},{"id":"e10","sourceId":"royal-decree-1974-04-18","passageId":"p-db7e52db2677454f22c87610","quote":"Als gerechtvaardigd wordt beschouwd, het afwezig zijn dat ontstaat door :"},{"id":"e11","sourceId":"royal-decree-1974-04-18","passageId":"p-db7e52db2677454f22c87610","quote":"dient de werknemer wil hij zijn afwezigheid niet als ongerechtvaardigd beschouwd zien, zijn werkgever of diens vertegenwoordiger van zijn afwezigheid te verwittigen."}],"actor":{"text":"Employer of a worker paid by the piece or by the task.","evidenceIds":["e1"]},"action":{"text":"Pays for each public holiday the pay the worker earned in the four weeks before the holiday, divided by the number of days the worker worked in that period.","evidenceIds":["e1"]},"conditions":[{"text":"For a home worker, every working day counts as a day actually worked except days of involuntary unemployment with unemployment benefit, days of incapacity with sickness-insurance benefit, and waiting days followed by such incapacity; the worker must prove these circumstances to the employer.","evidenceIds":["e3","e4","e5","e6","e8"]}],"exceptions":[{"text":"The King may prescribe other calculation methods in special circumstances.","evidenceIds":["e2"]},{"text":"No pay is due for a public holiday when the worker was absent without justification on the ordinary working day before or after it (art. 10). Art. 11 lists the absences that count as justified and requires the worker to notify the employer of the absence.","evidenceIds":["e9","e10","e11"]}],"timing":[{"text":"In force since 24 April 1974 (consolidated text to 14 February 2008).","evidenceIds":["e7"]}],"quantities":[{"text":"Reference period: four weeks before the holiday; divisor: days worked in that period.","evidenceIds":["e1"]}],"limitations":["Research package rq-b09204f5561a570a5615fa43d6654d71. Passage p-4be8c88b9873a8fc07ccee37 is art. 5. Arts. 2 to 4 (general rule, hourly pay, pay per performance; same source, outside this package) set the other calculation methods: the pay includes cash premiums and benefits in kind.","Royal decree of 18 April 1974 laying down the general implementing rules of the Act of 4 January 1974 on public holidays (Belgian Official Gazette 24 April 1974, in force 24 April 1974), archived Justel consolidated Dutch text with updates to 14 February 2008 (title passage p-d8d77d7092eecf5d04fad503). It is legislation (royal decree); no binding-decree question arises. Amendments after 14 February 2008, if any, were not checked; the Justel note shows only text updates to that date.","The archived HTML renders the degree sign and some accented letters as U+FFFD; quotes avoid those characters or keep them exactly as extracted.","For Flie: only relevant if the company pays piece or task rates; Flie does not compute holiday pay but a payroll export would need the four-week earnings and days worked.","Research proposition based on the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1974-04-24","evidenceIds":["e7"],"note":"Entry into force of the royal decree of 18 April 1974. The archived text shows no amendment of arts. 5, 10 and 11, so the wording is that of the original decree. The consolidation runs to 14 February 2008."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after 14 February 2008 not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c3a2db6e-4a5c-4610-97d6-057bd3843d7a

- inputSha256: `14db673efa5b141d5f0999e1c1e41eeae088041d1f624b4ba22039d38e002c83`
- dependencyDigests: `{"lk-e99bbc5f-3b0e-4d4b-a52d-145580f4c68e": "97b35bc16133b8921084be43720d9d466bbd39b29c4e155cfdf7401e00066936"}`
- passages: public-procurement-act-2016/p-f7d24fd69c20041bfe9d5698 (context), public-procurement-act-2016/p-fdbf943c15acaf6f12a06d14 (cited), public-procurement-act-2016/p-ff9db88ad678df660ad612b3 (context), public-procurement-award-royal-decree-2017-04-18/p-dd1abbbe8eba569f4e9c555b (context), public-procurement-award-royal-decree-2017-04-18/p-1e2472f6449727724a0f92d9 (cited), public-procurement-award-royal-decree-2017-04-18/p-1ba4b37dde6bdfced1c23de8 (context), public-procurement-award-royal-decree-2017-04-18/p-7e3b8c2acc112715b69d320d (context), public-procurement-award-royal-decree-2017-04-18/p-75eaaf94e46e3ca9e5eb684e (cited), public-procurement-award-royal-decree-2017-04-18/p-bd3872d580ca33f148430de1 (context), public-procurement-act-2016/p-83af246847663cbd56876e01 (context), public-procurement-act-2016/p-a87745043ee071a5a07da9ba (cited), public-procurement-act-2016/p-199e7ee7728e013c1e9386d0 (context), public-procurement-act-2016/p-e2bad6f675c139df59307d7e (context), public-procurement-act-2016/p-05ef94cff7628ce3e4929b6c (cited), public-procurement-act-2016/p-fda56fc67e1bde69dc46bd2f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c3a2db6e-4a5c-4610-97d6-057bd3843d7a","kind":"obligation","title":"Public contracts in the classic sectors, reliance on the capacities of other entities (Public Procurement Act of 17 June 2016, art. 78, with royal decree of 18 April 2017, art. 73): an economic operator may rely for a given contract on the economic and financial standing and the technical and professional ability of other entities, subject to the royal decree's conditions: it must show it will have their resources (notably by their commitment), may rely on others' educational and professional qualifications or relevant professional experience only if those entities will perform the works or services concerned, and must state the part of the contract and the entities relied on; the authority checks those entities against the selection criteria and exclusion grounds and must (or, for optional exclusion grounds, may) require their replacement, without prejudice to corrective measures under art. 70 of the Act, failing which the operator is not selected; where it relies on them for economic and financial criteria, the authority may require joint and several liability for execution, effective only if the entity accepts it in writing (otherwise the capacity cannot be relied on), without prejudice to other joint-liability regimes for social, tax or wage debts; for works, services and siting or installation work, the authority may require certain critical tasks to be performed directly by the tenderer itself or by a member of the tendering combination","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"public-procurement-act-2016","passageId":"p-fdbf943c15acaf6f12a06d14","quote":"Een ondernemer kan, in voorkomend geval en voor een bepaalde opdracht, zich beroepen op de economische en financi"},{"id":"e2","sourceId":"public-procurement-act-2016","passageId":"p-fdbf943c15acaf6f12a06d14","quote":"kan de aanbestedende overheid eisen dat de ondernemer en die entiteiten hoofdelijk aansprakelijk zijn voor de uitvoering van de opdracht, voor zover deze mogelijkheid om hoofdelijke aansprakelijkheid te eisen niet werd uitgesloten in de opdrachtdocumenten."},{"id":"e3","sourceId":"public-procurement-act-2016","passageId":"p-fdbf943c15acaf6f12a06d14","quote":"Om uitwerking te hebben dient de hoofdelijke aansprakelijkheid evenwel schriftelijk aanvaard te worden door de entiteit op wiens draagkracht beroep wordt gedaan. Indien de voormelde schriftelijke aanvaarding niet wordt gegeven, kan de kandidaat of inschrijver zich niet op de draagkracht van die entiteit beroepen."},{"id":"e4","sourceId":"public-procurement-act-2016","passageId":"p-fdbf943c15acaf6f12a06d14","quote":"Het onderhavig lid doet geen afbreuk aan krachtens andere wetten ingestelde hoofdelijke aansprakelijkheidsregelingen, met name op het vlak van sociale, fiscale of loonschulden."},{"id":"e5","sourceId":"public-procurement-act-2016","passageId":"p-fdbf943c15acaf6f12a06d14","quote":"In het geval van overheidsopdrachten voor werken, diensten en plaatsings- of installatiewerkzaamheden in het kader van een opdracht voor leveringen kan de aanbestedende overheid eisen dat bepaalde kritieke taken rechtstreeks door de inschrijver zelf worden verricht"},{"id":"e6","sourceId":"public-procurement-act-2016","passageId":"p-fdbf943c15acaf6f12a06d14","quote":"of wanneer de offerte door een combinatie van ondernemers als bedoeld in artikel 8,"},{"id":"e7","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-1e2472f6449727724a0f92d9","quote":"bedoelde criteria inzake de studie- en beroepskwalificaties, of inzake de relevante beroepservaring, mogen de ondernemers zich evenwel slechts beroepen op de draagkracht van andere entiteiten wanneer laatstgenoemde de werken of diensten waarvoor die draagkracht vereist is, zal uitvoeren."},{"id":"e8","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-1e2472f6449727724a0f92d9","quote":"toont hij ten behoeve van de aanbestedende overheid aan dat hij zal kunnen beschikken over de nodige middelen, met name door overlegging van een verbintenis daartoe van deze andere entiteiten."},{"id":"e9","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-1e2472f6449727724a0f92d9","quote":"De aanbestedende overheid eist dat de ondernemer een entiteit waartegen gronden tot uitsluiting bestaan als bedoeld in de artikelen 67 en 68 van de wet of die niet voldoet aan een toe te passen selectiecriterium, vervangt."},{"id":"e10","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-1e2472f6449727724a0f92d9","quote":"De aanbestedende overheid kan bovendien eisen dat de ondernemer een entiteit waarbij er niet-verplichte uitsluitingsgronden als bedoeld in artikel 69 van de wet aanwezig zijn, vervangt. Het niet ingaan op een verzoek tot vervanging geeft aanleiding tot een beslissing tot niet-selectie."},{"id":"e11","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-1e2472f6449727724a0f92d9","quote":"Hij vermeldt tevens voor welk deel van de opdracht hij beroep doet op deze draagkracht, alsook welke andere entiteiten hij voorstelt."},{"id":"e12","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-75eaaf94e46e3ca9e5eb684e","quote":"Overeenkomstig artikel 92 van de wet zijn alleen de artikelen 6, 7 en 124 van dit besluit van toepassing op de in hoofdstuk 7 van titel 2 van de wet bedoelde overheidsopdrachten van beperkte waarde."},{"id":"e13","sourceId":"public-procurement-act-2016","passageId":"p-fdbf943c15acaf6f12a06d14","quote":"De Koning kan de nadere materi"},{"id":"e14","sourceId":"public-procurement-act-2016","passageId":"p-a87745043ee071a5a07da9ba","quote":"Art. 92. De overheidsopdrachten waarvan de geraamde waarde lager is dan 30.000 euro zijn uitsluitend onderworpen aan :"},{"id":"e15","sourceId":"public-procurement-act-2016","passageId":"p-a87745043ee071a5a07da9ba","quote":"de bepalingen inzake het personeel en materieel toepassingsgebied bedoeld in hoofdstuk 1 van titel 2;"},{"id":"e16","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-1e2472f6449727724a0f92d9","quote":"onverminderd de mogelijkheid tot corrigerende maatregelen overeenkomstig artikel 70 van de wet."},{"id":"e17","sourceId":"public-procurement-act-2016","passageId":"p-05ef94cff7628ce3e4929b6c","quote":"Elke kandidaat of inschrijver die in een van de in de artikelen 67 of 69 bedoelde situaties verkeert, mag bewijzen dat de maatregelen die hij heeft genomen voldoende zijn om zijn betrouwbaarheid aan te tonen ondanks de toepasselijke uitsluitingsgrond."},{"id":"e18","sourceId":"public-procurement-act-2016","passageId":"p-a87745043ee071a5a07da9ba","quote":"(1)<W 2023-02-08/01, art. 6, 004; Inwerkingtreding : 01-01-2025>"}],"actor":{"text":"An economic operator (tenderer) relying on other entities such as subcontractors or group companies; the contracting authority.","evidenceIds":["e1","e2"]},"action":{"text":"The operator may rely on other entities' capacities for a given contract under the conditions of royal decree art. 73; the authority verifies the entities, requires or may require their replacement, may require joint and several liability for economic and financial criteria and may require critical tasks to be done by the tenderer itself or, for a combination of operators, by one of its members.","evidenceIds":["e1","e2","e5","e6","e9","e10"]},"conditions":[{"text":"The authority may require joint liability only if the contract documents did not exclude that possibility; it is effective only if the entity relied on accepts it in writing, and without that acceptance its capacity cannot be relied on.","evidenceIds":["e2","e3"]},{"text":"Royal decree of 18 April 2017, art. 73, § 1 (made under the King's power in the last paragraph of art. 78): for the criteria on educational and professional qualifications (RD art. 68, § 4, 6°) or relevant professional experience, the operator may rely on other entities only where those entities will perform the works or services for which that capacity is required.","evidenceIds":["e7","e13"]},{"text":"The operator must show the contracting authority that it will have the necessary resources, notably by producing the other entities' commitment to that effect.","evidenceIds":["e8"]},{"text":"The authority checks whether the entities relied on meet the selection criteria and whether exclusion grounds apply to them; it must require replacement of an entity under an exclusion ground of art. 67 or 68 of the Act (mandatory grounds; tax and social-security debts) or failing an applicable selection criterion, and may require replacement of an entity under an optional exclusion ground of art. 69; not replacing the entity on request leads to a non-selection decision. This is without prejudice to the possibility of corrective measures under art. 70 of the Act: in the situations of arts. 67 and 69 (art. 70 does not name the tax and social-security debts of art. 68) sufficient measures may be proved to show reliability despite the exclusion ground.","evidenceIds":["e9","e10","e16","e17"]},{"text":"The candidate or tenderer states for which part of the contract it relies on the other entities and which entities it proposes (RD art. 73, § 2; detail and ESPD rules in lk-e99bbc5f-3b0e-4d4b-a52d-145580f4c68e).","evidenceIds":["e11"]}],"exceptions":[{"text":"Other statutory joint-liability regimes for social, tax or wage debts continue to apply.","evidenceIds":["e4"]},{"text":"For contracts of limited value (estimated value below EUR 30,000; chapter 7 of title 2 of the Act), neither art. 78 of the Act nor art. 73 of the royal decree applies: art. 92 of the Act subjects them exclusively to title 1 (except arts. 12 to 12/8 and 14), the scope provisions of chapter 1 of title 2 and art. 165, § 2, while art. 78 is in chapter 4 of title 2; of the royal decree only arts. 6, 7 and 124 apply.","evidenceIds":["e12","e14","e15"]}],"limitations":["Research package rq-60be6be118ce9d795391ae127e359de5. Assigned passages p-fdbf943c15acaf6f12a06d14.","Source: Justel consolidated Dutch text of the Public Procurement Act of 17 June 2016 (Justel note: text updated to 16 February 2026). Force on 9 December 2026 and later amendments were not verified. The implementing royal decree of 18 April 2017 (classic sectors, Justel consolidated text, no version dates in the archive) was read for art. 73 and art. 4; its thresholds and other provisions were not reviewed here.","The Act governs the award (and some execution aspects) of public contracts by contracting authorities; private construction contracts are outside it.","Art. 71 of the Act (selection criteria: professional suitability, economic and financial standing, technical and professional ability) was read as context; the detailed selection-criteria articles 67 to 70 of the royal decree were not reviewed here.","For Flie: subcontractors working on a public-works site can be recorded in Flie with their company details; a contractual requirement that certain critical tasks be done by the company's own staff could be shown to the office as a site note, not enforced on workers.","Research proposition based on the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-15: added the binding conditions of royal decree of 18 April 2017 art. 73, §§ 1 and 2 (resource proof, performance requirement for qualifications and experience, verification and replacement of entities with non-selection, statement of the part and entities) and the art. 4, § 3 limited-value exclusion; narrowed title and action to classic sectors with these conditions; replaced the stale limitation that the implementing royal decrees were not read; linked lk-e99bbc5f-3b0e-4d4b-a52d-145580f4c68e."],"relationships":[{"type":"DEPENDS_ON","target":"lk-e99bbc5f-3b0e-4d4b-a52d-145580f4c68e","evidenceIds":["e13","e11"],"note":"Art. 78 leaves the detailed rules to the King; royal decree art. 73 sets them, and the target records its detailed duties (resource proof, part and entities, separate ESPD per entity, replacement)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e18"],"note":"Start of the latest wording relied on: art. 92 of the Public Procurement Act of 17 June 2016, footnote (1), Act of 8 February 2023, in force 1 January 2025. Later than necessary for the main rule: art. 78 itself applies to contracts announced from 30 June 2017."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d4e8a11a-f733-4494-a923-8320d15de70b

- inputSha256: `bc8f37a17bf52b4a660d76101ae2c935ee6c8e869eb5c9c032b5cb1c3076b773`
- dependencyDigests: `{}`
- passages: royal-decree-1974-04-18/p-0c05b3c83652a755e4414404 (context), royal-decree-1974-04-18/p-4b3a1692cbb2a2497a896fb9 (cited), royal-decree-1974-04-18/p-c1350d64abdc0d32c40f32d5 (context), royal-decree-1974-04-18/p-cc4c193a9bbd16927ad85d89 (context), royal-decree-1974-04-18/p-d8d77d7092eecf5d04fad503 (cited), royal-decree-1974-04-18/p-2bb3f827087fe27af07f8232 (context), royal-decree-1974-04-18/p-e799380183306ec5f30bb9b1 (cited), royal-decree-1974-04-18/p-db7e52db2677454f22c87610 (cited), royal-decree-1974-04-18/p-3b339fa4ead9d3403e6bd58c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d4e8a11a-f733-4494-a923-8320d15de70b","kind":"financial","title":"Royal decree 18 April 1974 art. 8: employees (bedienden) paid wholly or partly by commission receive for a public holiday their fixed pay plus the daily average of variable pay (monthly average divided by 25, plus 20% in a five-day week)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"royal-decree-1974-04-18","passageId":"p-4b3a1692cbb2a2497a896fb9","quote":"De bedienden die geheel of gedeeltelijk met commissieloon worden betaald, hebben voor de feestdag recht op hun eventueel gewoon vast loon en op het dagelijks gemiddelde van het veranderlijk loon"},{"id":"e2","sourceId":"royal-decree-1974-04-18","passageId":"p-4b3a1692cbb2a2497a896fb9","quote":"in dienst van die werkgever is geweest, wordt het gemiddelde maandelijks bedrag van het veranderlijk loon dat gedurende dat jaar is verdiend, gedeeld door 25;"},{"id":"e3","sourceId":"royal-decree-1974-04-18","passageId":"p-4b3a1692cbb2a2497a896fb9","quote":"in dienst is getreden wordt het gemiddelde maandelijks bedrag van het veranderlijk loon dat gedurende de maanden die aan de feestdag voorafgaan, is verdiend, gedeeld door 25."},{"id":"e4","sourceId":"royal-decree-1974-04-18","passageId":"p-4b3a1692cbb2a2497a896fb9","quote":"wordt met de onvolledige arbeidsmaanden of de maanden gedurende dewelke het loon van de werknemer lager is dan het loon dat hij normaal verdient, geen rekening gehouden."},{"id":"e5","sourceId":"royal-decree-1974-04-18","passageId":"p-4b3a1692cbb2a2497a896fb9","quote":"Wanneer het een vijfdaagse arbeidsregeling betreft, wordt het dagelijks gemiddelde loon bedoeld onder 1"},{"id":"e6","sourceId":"royal-decree-1974-04-18","passageId":"p-4b3a1692cbb2a2497a896fb9","quote":"vermeerderd met 20 pct.;"},{"id":"e7","sourceId":"royal-decree-1974-04-18","passageId":"p-4b3a1692cbb2a2497a896fb9","quote":"in dienst is getreden, wordt het bedrag van het veranderlijk loon dat gedurende die maand is verdiend, gedeeld door het aantal gepresteerde arbeidsdagen."},{"id":"e8","sourceId":"royal-decree-1974-04-18","passageId":"p-4b3a1692cbb2a2497a896fb9","quote":"worden de gratificaties en de periodieke voordelen, inzonderheid de eindejaarspremie, niet als veranderlijk loon beschouwd."},{"id":"e9","sourceId":"royal-decree-1974-04-18","passageId":"p-d8d77d7092eecf5d04fad503","quote":"Inwerkingtreding : 24 april 1974"},{"id":"e10","sourceId":"royal-decree-1974-04-18","passageId":"p-e799380183306ec5f30bb9b1","quote":"De werknemer heeft geen recht op het loon voor een feestdag, wanneer hij zonder rechtvaardiging afwezig is geweest op de gewone arbeidsdag welke aan die feestdag voorafgaat of erop volgt."},{"id":"e11","sourceId":"royal-decree-1974-04-18","passageId":"p-db7e52db2677454f22c87610","quote":"Als gerechtvaardigd wordt beschouwd, het afwezig zijn dat ontstaat door :"},{"id":"e12","sourceId":"royal-decree-1974-04-18","passageId":"p-db7e52db2677454f22c87610","quote":"dient de werknemer wil hij zijn afwezigheid niet als ongerechtvaardigd beschouwd zien, zijn werkgever of diens vertegenwoordiger van zijn afwezigheid te verwittigen."}],"actor":{"text":"Employer of an employee (bediende) paid wholly or partly by commission.","evidenceIds":["e1"]},"action":{"text":"Pays for the public holiday the employee's usual fixed pay, if any, plus the daily average of the variable pay earned with that employer.","evidenceIds":["e1"]},"conditions":[{"text":"Daily average: if employed during all or part of the previous calendar year, that year's average monthly variable pay divided by 25; if hired during the holiday's year, the average monthly variable pay of the months before the holiday divided by 25; if hired during the holiday's month, that month's variable pay divided by the days worked.","evidenceIds":["e2","e3","e7"]},{"text":"Incomplete months and months with lower than normal pay are left out of the monthly average.","evidenceIds":["e4"]}],"exceptions":[{"text":"No pay is due for a public holiday when the worker was absent without justification on the ordinary working day before or after it (art. 10). Art. 11 lists the absences that count as justified and requires the worker to notify the employer of the absence.","evidenceIds":["e10","e11","e12"]},{"text":"Bonuses and periodic benefits, in particular the end-of-year premium, are not variable pay for this article.","evidenceIds":["e8"]}],"timing":[{"text":"In force since 24 April 1974 (consolidated text to 14 February 2008).","evidenceIds":["e9"]}],"quantities":[{"text":"Divisor 25; daily average increased by 20% for a five-day working week (cases 1 and 2).","evidenceIds":["e2","e3","e5","e6"]}],"limitations":["Research package rq-b09204f5561a570a5615fa43d6654d71. Passage p-4b3a1692cbb2a2497a896fb9 is art. 8.","Royal decree of 18 April 1974 laying down the general implementing rules of the Act of 4 January 1974 on public holidays (Belgian Official Gazette 24 April 1974, in force 24 April 1974), archived Justel consolidated Dutch text with updates to 14 February 2008 (title passage p-d8d77d7092eecf5d04fad503). It is legislation (royal decree); no binding-decree question arises. Amendments after 14 February 2008, if any, were not checked; the Justel note shows only text updates to that date.","The archived HTML renders the degree sign and some accented letters as U+FFFD; quotes avoid those characters or keep them exactly as extracted.","Art. 8 names only 'bedienden' (white-collar employees). The article does not say how the pay of a manual worker who receives commission is calculated.","For Flie: concerns office or sales staff rather than site workers; context for payroll exports only.","Research proposition based on the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1974-04-24","evidenceIds":["e9"],"note":"Entry into force of the royal decree of 18 April 1974. The archived text shows no amendment of arts. 8, 10 and 11, so the wording is that of the original decree. The consolidation runs to 14 February 2008."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after 14 February 2008 not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d56c9991-e973-482e-a213-5946826ecaba

- inputSha256: `6ceac12ca2bfa0aed8f6c123e531c9987f11c4119ce0af7a2307ca91bb8bef00`
- dependencyDigests: `{}`
- passages: programme-act-2026/p-587d581d25b32660052c249d (context), programme-act-2026/p-4df8eb6e6b3ae8ca743eaf10 (cited), programme-act-2026/p-7c4e56fc5084585270ae07bf (cited), programme-act-2026/p-0508e827558d43cef5ed79b5 (cited), programme-act-2026/p-4719469082b383c2fdae2f72 (cited), programme-act-2026/p-bd126c5d4d10c23d5d776219 (cited), programme-act-2026/p-a34e890bd49b0a755903302c (context), programme-act-2026/p-ee8f6b1ddcbc60874b6d2328 (context), programme-act-2026/p-fc9508bb7ae58df5a07f76a1 (cited), programme-act-2026/p-c04341b770cb6572fc1aa2aa (context), social-security-principles-act-1981/p-5bf438201134e4bdd5e648fc (context), social-security-principles-act-1981/p-ef22a1323e68ee2b45c96faf (cited), social-security-principles-act-1981/p-6a856e865636f15bfbaa0f8c (context), social-security-principles-act-1981/p-314ac3c57ec1927ffae9b5a3 (context), social-security-principles-act-1981/p-fac2b299e90d5da30c5f3746 (cited), social-security-principles-act-1981/p-72683a7678a26b353292b6ef (cited), social-security-principles-act-1981/p-9ff1001e8a92d80c756ea288 (context), social-security-principles-act-1981/p-42d67396e8f055f754387a38 (cited), social-security-principles-act-1981/p-257daa01d24597abbcc89922 (context), social-security-principles-act-1981/p-55fc8a3e786fbe58d706d3a7 (context), programme-act-2026/p-74d8ff1a3571aa807755d5f4 (context), programme-act-2026/p-5769e094b53bee7945bbdfe1 (cited), programme-act-2026/p-d216b62af9b6c4206b22a63f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d56c9991-e973-482e-a213-5946826ecaba","kind":"financial","title":"Special wage moderation contribution owed to RSZ on moderated wages during the moderation periods (Programme Act 2026, arts. 64 to 72)","actor":{"text":"Employers and paying third parties (including the sector Funds for subsistence security) paying wages subject to RSZ contributions on which the wage moderation of art. 59 was applied. Scope of the chapter (art. 65): private-sector employers, employees and assimilated persons subject to all branches of social security as referred to in art. 21, § 1, of the Act of 29 June 1981; employers and employees under the merchant-navy seafarers' social security schemes; the appointed, trainee, contractual and auxiliary staff of the public-sector employers referred to in art. 57, § 2, 3°; and paying third parties. The King may extend or limit this scope by decree deliberated in the Council of Ministers.","evidenceIds":["e1","e2","e6","e7","e8","e9","e10"]},"action":{"text":"Owe RSZ, for each month of the first moderation period, a special wage moderation contribution equal to half of the yield of the moderation, calculated by the statutory formula using the reference wage, EUR 4,000 x (1 + index figure), the performance fraction and the global employer contribution; they calculate it and declare it to RSZ under chapter IV, section 1, of the Act of 27 June 1969, and RSZ collects it with the contributions for the quarter.","evidenceIds":["e2","e4"]},"conditions":[{"text":"The performance fraction a is J/D for full-time workers with incomplete performance and H/U for part-time workers, rounded to two decimals (0.005 rounded up) and never above 1; J is the working days of art. 24 of the royal decree of 28 November 1969, not counting the holidays of manual workers, holidays taken after the holiday year and certain overtime in the hospitality sector (art. 64, 8°), H the declared hours of a part-time worker, counted in line with J (9°), D the month's maximum working days, U the full-time monthly hours.","evidenceIds":["e3","e17","e18","e19","e20"]}],"timing":[{"text":"Each month of the first moderation period, which starts on 1 June 2026 and ends on the day, set by royal decree, on which the moderation effect of art. 59 was reached for all wages with an index mechanism (art. 64, 4°); art. 67 sets the equivalent for each month of the second period, which starts on 1 January 2028 or on a date set by the King under art. 60, § 7, and ends in the same way (art. 64, 5°); chapter in force on the day of publication in the Gazette (art. 72).","evidenceIds":["e1","e5","e21","e22","e23"]},{"text":"Related, separate contribution: art. 73 inserts art. 38, § 3vicies ter into the Act of 29 June 1981 (consolidated Justel text updated to 1 June 2026; annotated W 2026-05-30/01, art. 73, in force 1 June 2026), under which employers, assimilated persons and the paying third parties of art. 64 owe, to consolidate the wage moderation, a consolidated special wage moderation contribution on wages above EUR 4,000, calculated as the King sets by decree deliberated in the Council of Ministers. A provisional consolidated contribution is owed from the first day of the quarter following the quarter in which the moderation effect of art. 59 was reached for all wages subject to an indexation mechanism, and a definitive one from the first day of the quarter following the quarter in which the moderation effect of art. 60 was so reached, both as determined by royal decree deliberated in the Council of Ministers. NSSO collects the contribution quarterly. No royal decree determining when these effects were reached was found in the archive, so the calendar dates are unknown.","evidenceIds":["e11","e12","e13","e14","e15","e16"]}],"quantities":[{"text":"Contribution equals half of the moderation yield.","evidenceIds":["e2"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Source is the archived Justel page of the Programme Act of 30 May 2026 as published (Belgian Official Gazette of 1 June 2026). It shows amending wording only, not the consolidated amended codes.","The archived HTML renders some characters (degree sign, paragraph sign, accented letters) as U+FFFD and flattens superscript article numbers (for example 'artikel 2755' is art. 275^5 ITC 1992 and '2750/2' is a new art. 275^0/2 or similar); quotes keep the extracted characters.","Flie does not compute payroll or withholding tax; this is context for payroll-export reconciliation only. Current force and later amendments not verified.","The formula of art. 67 for the second period and art. 69 (general social security rules) are not set out in this record. The Act of 29 June 1981 is archived as social-security-principles-act-1981 (Justel, text updated to 1 June 2026) and contains art. 38, § 3vicies ter as inserted by art. 73 (see the second timing entry). No royal decree under art. 68 (detailed calculation and declaration rules) or under § 3vicies ter was found in the archive.","Cross-check 2026-12-08: the erratum of 19 June 2026 (programme-act-2026-erratum-gazette-2026-06-19, passage p-43d2cc7ea641ddd3ef34418a, Belgian Official Gazette p. 32763) does not correct Programme Act arts. 64 to 73; its only correction concerns the French text of Annex 1, chapter 3, section 35 of the Programme Act (Gazette of 1 June 2026, p. 29.761): item VII.3.1.3 reads 'Demande d'autorisation de fermeture temporaire d'une officine pharmaceutique' instead of '... fermeture temporaire ou définitive ...'.","Cross-check 2026-12-08: circular-2021-c-99-one-third-norm, fisconet-faq-shift-night-work-one-third-norm and fisconet-commentary-art-275-5-cit92 concern only the art. 275/5 withholding exemptions and do not address this measure.","Cross-check 2026-12-09 (bill and supplementary committee report, not law; chamber-doc-56-1378-001-programme-act-bill passage p-0ff4819b44e85e12e7d67159, chamber-doc-56-1378-039-supplementary-report-social-affairs passages p-c84ea3ebbb0883e1a371b391 and p-075d8ca3be83e31b25820ed5): the index chapters were bill arts. 52 to 84 and are Act arts. 56 to 88 (bill art. 55 is Act art. 59). The bill already set the first moderation period from 1 June 2026. In the second reading of 21 May 2026 the committee adopted the articles and rejected the amendments. Wording not compared line by line.","LR5 improvement 2026-12-11: the limitation said the Act of 29 June 1981 was not archived; it is archived as social-security-principles-act-1981 and shows art. 38, § 3vicies ter as inserted by Programme Act art. 73 (in force 1 June 2026); a timing entry quoting it was added and the stale line corrected. The actor now also states the scope of art. 65 (private sector subject to all branches, seafarers, public-sector staff of art. 57, § 2, 3°, paying third parties; the King may extend or limit it), quoted."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"programme-act-2026","passageId":"p-4df8eb6e6b3ae8ca743eaf10","quote":"betalende derde: partij die in naam en voor rekening van de werkgever loon uitbetaalt waarop bijdragen verschuldigd zijn aan de Rijksdienst voor Sociale Zekerheid en dat het voorwerp uitmaakt van indexering, met inbegrip van de Fondsen voor bestaanszekerheid"},{"id":"e2","sourceId":"programme-act-2026","passageId":"p-0508e827558d43cef5ed79b5","quote":"een bijzondere loonmatigingsbijdrage verschuldigd ten bedrage van de helft van de opbrengst van de loonmatiging, berekend als volgt:"},{"id":"e3","sourceId":"programme-act-2026","passageId":"p-4df8eb6e6b3ae8ca743eaf10","quote":"- voor de voltijdse werknemers met onvolledige prestaties: a = J/D;\n- voor de deeltijdse werknemers: a = H/U.\nDe prestatiebreuk a wordt afgerond tot het tweede cijfer na de komma, 0,005 wordt naar boven afgerond, en is steeds kleiner dan of gelijk aan 1;"},{"id":"e4","sourceId":"programme-act-2026","passageId":"p-bd126c5d4d10c23d5d776219","quote":"De bijzondere loonmatigingsbijdrage wordt door de Rijksdienst voor Sociale Zekerheid samen met de bijdragen voor het betreffende kwartaal ge"},{"id":"e5","sourceId":"programme-act-2026","passageId":"p-fc9508bb7ae58df5a07f76a1","quote":"Art. 72. Dit hoofdstuk treedt in werking de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt."},{"id":"e6","sourceId":"programme-act-2026","passageId":"p-7c4e56fc5084585270ae07bf","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op alle werknemers, werkgevers en hiermee gelijkgestelde personen uit de private sector die onderworpen zijn aan alle takken van sociale zekerheid als bedoeld in artikel 21,"},{"id":"e7","sourceId":"programme-act-2026","passageId":"p-7c4e56fc5084585270ae07bf","quote":"De bepalingen van dit hoofdstuk zijn eveneens van toepassing op de werkgevers, werknemers en hiermee gelijkgestelde personen die vallen onder de regelingen betreffende de sociale zekerheid van zeelieden ter koopvaardij."},{"id":"e8","sourceId":"programme-act-2026","passageId":"p-7c4e56fc5084585270ae07bf","quote":"De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, onder de voorwaarden die Hij bepaalt, het toepassingsgebied van dit hoofdstuk uitbreiden of beperken."},{"id":"e9","sourceId":"programme-act-2026","passageId":"p-7c4e56fc5084585270ae07bf","quote":"stagedoende, contractuele en hulppersoneelsleden van de werkgevers van de publieke sector bedoeld in artikel 57,"},{"id":"e10","sourceId":"programme-act-2026","passageId":"p-7c4e56fc5084585270ae07bf","quote":"alsook op de betalende derden."},{"id":"e11","sourceId":"social-security-principles-act-1981","passageId":"p-ef22a1323e68ee2b45c96faf","quote":"Raadpleging van vroegere versies vanaf 13-04-1984 en tekstbijwerking tot 01-06-2026"},{"id":"e12","sourceId":"social-security-principles-act-1981","passageId":"p-fac2b299e90d5da30c5f3746","quote":"zijn de werkgevers en hiermee gelijkgestelde personen, alsook de betalende derden bedoeld in artikel 64 van de voormelde wet van 30 mei 2026 ter consolidatie van de loonmatiging bedoeld in titel 3, hoofdstuk 1, van de voormelde wet van 30 mei 2026 een geconsolideerde bijzondere loonmatigingsbijdrage verschuldigd op de door hen verschuldigde lonen die het bedrag van 4000 euro overschrijden, overeenkomstig de berekeningswijze bepaald door de Koning"},{"id":"e13","sourceId":"social-security-principles-act-1981","passageId":"p-42d67396e8f055f754387a38","quote":"(62)<W 2026-05-30/01, art. 73, 154; Inwerkingtreding : 01-06-2026>"},{"id":"e14","sourceId":"social-security-principles-act-1981","passageId":"p-72683a7678a26b353292b6ef","quote":"Een voorlopige geconsolideerde loonmatigingsbijdrage is verschuldigd vanaf de eerste dag van het kwartaal volgend op het kwartaal waarin het in artikel 59 van de programmawet van 30 mei 2026 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals bepaald door de Koning bij besluit vastgesteld na overleg in de Ministerraad."},{"id":"e15","sourceId":"social-security-principles-act-1981","passageId":"p-72683a7678a26b353292b6ef","quote":"Een definitieve geconsolideerde loonmatigingsbijdrage is verschuldigd vanaf de eerste dag van het kwartaal volgend op het kwartaal waarin het in artikel 60 van de programmawet van 30 mei 2026 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is"},{"id":"e16","sourceId":"social-security-principles-act-1981","passageId":"p-72683a7678a26b353292b6ef","quote":"De geconsolideerde bijzondere loonmatigingsbijdrage wordt door de Rijksdienst voor Sociale Zekerheid op trimestri"},{"id":"e17","sourceId":"programme-act-2026","passageId":"p-4df8eb6e6b3ae8ca743eaf10","quote":"met uitsluiting van de vakantiedagen voor handarbeiders"},{"id":"e18","sourceId":"programme-act-2026","passageId":"p-4df8eb6e6b3ae8ca743eaf10","quote":"met uitsluiting van de vakantiedagen opgenomen na het vakantiejaar"},{"id":"e19","sourceId":"programme-act-2026","passageId":"p-4df8eb6e6b3ae8ca743eaf10","quote":"bedoelde overuren in de horeca-sector"},{"id":"e20","sourceId":"programme-act-2026","passageId":"p-4df8eb6e6b3ae8ca743eaf10","quote":"het aantal voor een deeltijdse werknemer aangegeven arbeidsuren overeenkomstig de factor J;"},{"id":"e21","sourceId":"programme-act-2026","passageId":"p-4df8eb6e6b3ae8ca743eaf10","quote":"eerste matigingsperiode: periode die aanvangt op 1 juni 2026 en eindigt op de dag waarop het in artikel 59 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals vastgesteld door de Koning bij een besluit vastgesteld na overleg in de Ministerraad;"},{"id":"e22","sourceId":"programme-act-2026","passageId":"p-4df8eb6e6b3ae8ca743eaf10","quote":"tweede matigingsperiode: periode die aanvangt op 1 januari 2028 of op de dag vastgesteld door de Koning in toepassing van artikel 60, § 7, en die eindigt op de dag waarop het in artikel 60 beoogde matigingseffect werd bereikt voor alle lonen"},{"id":"e23","sourceId":"programme-act-2026","passageId":"p-4719469082b383c2fdae2f72","quote":"voor iedere maand in de tweede matigingsperiode aan de Rijksdienst voor Sociale Zekerheid op de lonen waarop de loonmatiging bedoeld in artikel 60 werd toegepast, een bijzondere loonmatigingsbijdrage verschuldigd ten bedrage van de helft van de opbrengst van de loonmatiging"},{"id":"e24","sourceId":"programme-act-2026","passageId":"p-5769e094b53bee7945bbdfe1","quote":"Publicatie: 1 juni 2026"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-01","evidenceIds":["e21","e5","e24"],"note":"The contribution is owed for each month of the first moderation period, which starts on 1 June 2026 (Programme Act of 30 May 2026, art. 64, 4°); the chapter entered into force on publication, also 1 June 2026 (art. 72). The separate consolidated contribution of art. 73, mentioned as related, is owed only from a later quarter that depends on a royal decree; that date is unknown."},"applicationUntil":{"status":"UNKNOWN","note":"No fixed calendar date: the first moderation period ends on a day set by royal decree (art. 64, 4°), and no such decree is archived. A second period starts on 1 January 2028 or on a date set by the King."},"verifiedOn":"2026-12-24"}}
```

## lk-d7a38811-f2d3-4fae-a257-7ef92f4dc959

- inputSha256: `90f65d22ec2ebd476910acd9c06fb76107a76deb97fc40e790d912f7f5549c7e`
- dependencyDigests: `{}`
- passages: programme-act-2026/p-1dcaaffc59b1487d2d673a1d (context), programme-act-2026/p-b4c9390335fe96c8c31e82a7 (cited), programme-act-2026/p-0c0236ca621fba1a471d84b1 (context), programme-act-2026/p-5d557811a17c9fe49501c949 (cited), programme-act-2026/p-b485fbe809305ad90009620b (cited), programme-act-2026/p-cee52ea1793b1cc34be5cfd7 (context), programme-act-i-2002-12-24/p-878601fb1cddad1196ffaebf (context), programme-act-i-2002-12-24/p-bb9bc1137f65adfc612aeee3 (cited), programme-act-i-2002-12-24/p-e85f177c39b083f283a24b1d (context), programme-act-i-2002-12-24/p-3912296f0d70959c8919a6ba (context), programme-act-i-2002-12-24/p-5c67387459059d7bfe026397 (cited), programme-act-i-2002-12-24/p-08d784f3feb55efc945e55ca (cited), programme-act-i-2002-12-24/p-0e5a830710ee6fc49cf4f786 (cited), programme-act-i-2002-12-24/p-0c68291aed9e517ba6d5d3b2 (cited), programme-act-i-2002-12-24/p-ed8a947b86c4c6918147bc3c (cited), programme-act-i-2002-12-24/p-aa8d05d96894d844cad3c912 (cited), programme-act-i-2002-12-24/p-51312df35b76663f5041ff3c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d7a38811-f2d3-4fae-a257-7ef92f4dc959","kind":"exception","title":"Collective working-time reduction and four-day week target reduction repealed from 1 July 2026, kept for schemes introduced before that date (Programme Act 2026, arts. 111 to 114)","actor":{"text":"Employers with a collective working-time reduction and/or four-day week scheme introduced before 1 July 2026.","evidenceIds":["e2"]},"action":{"text":"Arts. 111 and 112 repeal the target-group reduction for collective working-time reduction and four-day week (Programme Act (I) of 24 December 2002, arts. 348 to 353; royal decree of 16 May 2003, arts. 21 to 28). For schemes introduced before 1 July 2026 employers keep the possibility to apply the reduction, as it stood on 30 June 2026, for the remaining term.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"During that transitional period art. 353ter of the Programme Act (I) cannot be applied.","evidenceIds":["e2"]}],"timing":[{"text":"Chapter 4 enters into force on 1 July 2026; the transitional right lasts for the remaining term of the scheme.","evidenceIds":["e2","e3"]},{"text":"The consolidated Programme Act (I) of 24 December 2002 (Justel, text updated to 12 October 2026) shows each of arts. 348 to 353 as repealed by art. 111 of the Act of 30 May 2026, in force 1 July 2026. It does not show their wording as it stood on 30 June 2026, which the transitional rule refers to.","evidenceIds":["e4","e5","e6","e7","e8","e9","e10"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Source is the archived Justel page of the Programme Act of 30 May 2026 as published (Belgian Official Gazette of 1 June 2026). It shows amending wording only, not the consolidated amended codes.","The archived HTML renders some characters (degree sign, paragraph sign, accented letters) as U+FFFD and flattens superscript article numbers (for example 'artikel 2755' is art. 275^5 ITC 1992 and '2750/2' is a new art. 275^0/2 or similar); quotes keep the extracted characters.","Flie does not compute payroll or withholding tax; this is context for payroll-export reconciliation only. Current force and later amendments not verified.","The former wording of the repealed arts. 348 to 353 of the Programme Act (I) of 24 December 2002 and of arts. 21 to 28 of the royal decree of 16 May 2003 is not archived, so the reduction amounts are not in the archive; 'remaining term' (resterende looptijd) is not defined here. Both consolidated texts are archived but show these articles only as repealed from 1 July 2026: programme-act-i-2002-12-24 (arts. 348 to 353, by art. 111 of the Act of 30 May 2026) and contribution-reductions-royal-decree-2003-05-16 (Justel, text updated to 7 July 2026; arts. 21 to 28, by art. 112 of that Act, passages p-423985859aa4a0379abdfd4d to p-7e936db2e6c4a53ba99aef55). Cross-check 2026-12-08: the repealed subsection includes art. 350, to which programme-act-2023-12-22 art. 90 (p-b15d870a67471abbabd980bf) had added the 28-hour minimum; RSZ DmfA instructions 2026/4 (rsz-target-group-reductions, p-eb52083881c35f2ba1668323, not law) describe the measure as stopped from 1 July 2026 with a transition for those already eligible.","Cross-check 2026-12-08: the erratum of 19 June 2026 (programme-act-2026-erratum-gazette-2026-06-19, passage p-43d2cc7ea641ddd3ef34418a, Belgian Official Gazette p. 32763) does not correct Programme Act arts. 111 to 114; its only correction concerns the French text of Annex 1, chapter 3, section 35 of the Programme Act (Gazette of 1 June 2026, p. 29.761): item VII.3.1.3 reads 'Demande d'autorisation de fermeture temporaire d'une officine pharmaceutique' instead of '... fermeture temporaire ou définitive ...'.","Cross-check 2026-12-08: circular-2021-c-99-one-third-norm, fisconet-faq-shift-night-work-one-third-norm and fisconet-commentary-art-275-5-cit92 concern only the art. 275/5 withholding exemptions and do not address this measure.","Cross-check 2026-12-09 (bill against adopted law; chamber-doc-56-1378-001-programme-act-bill passages p-fb9a20289bb8792269cfbca0 and p-c21c957a8702cdd0aab4ce05): Programme Act arts. 111 to 114 were bill arts. 107 to 110. The bill used 1 April 2026 and 31 March 2026; the adopted arts. 113 and 114 use 1 July 2026 and 30 June 2026, as stated here.","LR5 improvement 2026-12-11: the limitations said the repealed arts. 348 to 353 of the Programme Act (I) were not archived. The consolidated Programme Act (I) is archived (programme-act-i-2002-12-24, text updated to 12 October 2026) and shows each article 'Opgeheven bij W 2026-05-30/01, art. 111', in force 1 July 2026; a timing entry quoting it was added and the stale line was corrected. Only their former wording is absent from the archive."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"programme-act-2026","passageId":"p-b4c9390335fe96c8c31e82a7","quote":"wordt onderafdeling 6, die de artikelen 348 tot 353 bevat, gewijzigd bij de wet van 22 december 2023, opgeheven."},{"id":"e2","sourceId":"programme-act-2026","passageId":"p-5d557811a17c9fe49501c949","quote":"Voor stelsels van arbeidsduurvermindering en/of vierdagenweek die ingevoerd worden voorafgaand aan 1 juli 2026, behouden werkgevers de mogelijkheid"},{"id":"e3","sourceId":"programme-act-2026","passageId":"p-b485fbe809305ad90009620b","quote":"Art. 114. Dit hoofdstuk treedt in werking op 1 juli 2026."},{"id":"e4","sourceId":"programme-act-i-2002-12-24","passageId":"p-bb9bc1137f65adfc612aeee3","quote":"Raadpleging van vroegere versies vanaf 31-12-2002 en tekstbijwerking tot 12-10-2026"},{"id":"e5","sourceId":"programme-act-i-2002-12-24","passageId":"p-5c67387459059d7bfe026397","quote":"<Opgeheven bij W 2026-05-30/01, art. 111, 123; Inwerkingtreding : 01-07-2026>"},{"id":"e6","sourceId":"programme-act-i-2002-12-24","passageId":"p-08d784f3feb55efc945e55ca","quote":"<Opgeheven bij W 2026-05-30/01, art. 111, 123; Inwerkingtreding : 01-07-2026>"},{"id":"e7","sourceId":"programme-act-i-2002-12-24","passageId":"p-0e5a830710ee6fc49cf4f786","quote":"<Opgeheven bij W 2026-05-30/01, art. 111, 123; Inwerkingtreding : 01-07-2026>"},{"id":"e8","sourceId":"programme-act-i-2002-12-24","passageId":"p-0c68291aed9e517ba6d5d3b2","quote":"<Opgeheven bij W 2026-05-30/01, art. 111, 123; Inwerkingtreding : 01-07-2026>"},{"id":"e9","sourceId":"programme-act-i-2002-12-24","passageId":"p-ed8a947b86c4c6918147bc3c","quote":"<Opgeheven bij W 2026-05-30/01, art. 111, 123; Inwerkingtreding : 01-07-2026>"},{"id":"e10","sourceId":"programme-act-i-2002-12-24","passageId":"p-aa8d05d96894d844cad3c912","quote":"<Opgeheven bij W 2026-05-30/01, art. 111, 123; Inwerkingtreding : 01-07-2026>"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e3","e5"],"note":"Programme Act of 30 May 2026, art. 114: the chapter that repeals the reduction and keeps running schemes is in force on 1 July 2026; the repeal markers give the same date."},"applicationUntil":{"status":"UNKNOWN","note":"No end date for the repeal; the transitional right ends for each scheme when its remaining term expires. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d82a33bc-7b72-448f-a085-2f9567c19907

- inputSha256: `cb5c00261a4b399436e280d3ce7638d9b86f1f75070e59e20b59246adb59bb31`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27/p-50922e6c6af405d324353960 (context), royal-decree-2007-12-27/p-6f180d02a8a4d740c76cd78a (cited), royal-decree-2007-12-27/p-f9d1a16d1e12ded46b5395e2 (cited), royal-decree-2007-12-27-gazette/p-4c965ae89185548123f35deb (context), royal-decree-2007-12-27-gazette/p-7092b0b16fc1422e3b900667 (cited), royal-decree-2007-12-27-gazette/p-022b0220d004bc4ce915502a (context), royal-decree-2007-12-27/p-9e18ba031018c4a426eeaef5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d82a33bc-7b72-448f-a085-2f9567c19907","kind":"exception","title":"Royal decree of 27 December 2007, article 29: NSSO exemption from or reduction of 30bis/30ter, § 8 sums","actor":{"text":"Contractor (or person assimilated to it) and subcontractors liable for sums under articles 30bis, § 8, and 30ter, § 8, of the Act of 27 June 1969.","evidenceIds":["e1"]},"action":{"text":"The NSSO may exempt them from payment, or reduce the sum by 50% (French 'peut être diminuée de 50 p.c.'; Dutch 'kan tot 50 pct. worden verminderd').","evidenceIds":["e1","e3","e9"]},"conditions":[{"text":"Exemption: they show that justified force majeure made it impossible to meet their obligations within a reasonable time; or it is a first offence and no breach of social security, unemployment or social legislation was found relating to the works not notified under 30bis/30ter, § 7.","evidenceIds":["e1","e2","e5","e6"]},{"text":"Reduction by 50%: the non-compliance can be considered exceptional and they comply with the Act of 27 June 1969 and its implementing decrees and with the Dimona (immediate employment declaration) royal decree of 5 November 2002.","evidenceIds":["e3","e4","e7","e8","e9"]}],"quantities":[{"text":"Reduction by 50% (French 'diminuée de 50 p.c.'); the Dutch 'tot 50 pct.' can also be read as 'to 50%', which gives the same amount. Neither language version states a range.","evidenceIds":["e3","e9"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Consolidated Justel version of the royal decree of 27 December 2007 (Numac 2007003609), incorporating amendments published up to 12 February 2026. Authentic publication, the French text and later amendments were not checked; current applicability unverified.","The NSSO's power is discretionary ('kan'). Cross-check 2026-12-08: social-security-act-1969 art. 30bis § 8 (p-d256381376ae461ceb970f84, Justel text updated to 02.07.2026) fixes the sum at 5 percent of the total amount, excluding VAT, of the works not notified (contractor) or entrusted to subcontractors (subcontractor), and § 9 lets the King set reduction and exemption conditions, with an appeal within three months; art. 30ter § 8 was not read. Article 28 (social security fine reduction) is shown as repealed by the Act of 28 February 2022 with effect from 12 November 2020.","Correction 2026-12-10: earlier versions of this record said 'up to 50 percent'. The French text of art. 29 in the first publication (royal-decree-2007-12-27-gazette, p-7092b0b16fc1422e3b900667) says 'peut être diminuée de 50 p.c.', a reduction by 50%, and the Dutch wording reads as 'to 50%'; neither states a range. The French text is read in the first publication only; the consolidated text archived here is Dutch only. lk-d47495fe-b508-4f65-9416-4c7abe7e7631 holds the same relief from the first publication."],"jurisdiction":"BE","regulatoryIds":["REG-8bdcdf61-234c-4ec6-9741-8523cefe7819","REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27","passageId":"p-6f180d02a8a4d740c76cd78a","quote":"Art. 29.De Rijksdienst voor Sociale Zekerheid kan de aannemer of diegene die met hem wordt gelijkgesteld en\nde onderaannemers vrijstellen van betaling van de sommen die krachtens [1 de artikelen 30bis, § 8, en 30ter, §"},{"id":"e2","sourceId":"royal-decree-2007-12-27","passageId":"p-6f180d02a8a4d740c76cd78a","quote":"De vrijstelling kan ook worden toegekend wanneer het gaat om een eerste overtreding op die bepalingen ten"},{"id":"e3","sourceId":"royal-decree-2007-12-27","passageId":"p-6f180d02a8a4d740c76cd78a","quote":"De krachtens [1 de artikelen 30bis, § 8, en 30ter, § 8, ]1 van die wet toegepaste som kan tot 50 pct. worden"},{"id":"e4","sourceId":"royal-decree-2007-12-27","passageId":"p-6f180d02a8a4d740c76cd78a","quote":"besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van"},{"id":"e5","sourceId":"royal-decree-2007-12-27","passageId":"p-6f180d02a8a4d740c76cd78a","quote":"wanneer zij aantonen dat zij in de\nonmogelijkheid verkeerden hun verplichtingen binnen een redelijke termijn na te komen ingevolge een geval van\nverantwoorde overmacht."},{"id":"e6","sourceId":"royal-decree-2007-12-27","passageId":"p-6f180d02a8a4d740c76cd78a","quote":"voor zover geen enkele inbreuk op de wetgeving inzake sociale zekerheid of inzake\nwerkloosheid of op de sociale wetgeving werd vastgesteld die verband houdt met de werken die niet"},{"id":"e7","sourceId":"royal-decree-2007-12-27","passageId":"p-6f180d02a8a4d740c76cd78a","quote":"als uitzonderlijk\nkan worden beschouwd en voor zover ze de verplichtingen naleven die zijn voorgeschreven door de wet van 27\njuni 1969 en de desbetreffende uitvoeringsbesluiten"},{"id":"e8","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-7092b0b16fc1422e3b900667","quote":"La somme appliquée en vertu de l’article 30bis, § 8, de ladite loi, peut"},{"id":"e9","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-7092b0b16fc1422e3b900667","quote":"être diminuée de 50 p.c. lorsque le non-respect de l’obligation de"},{"id":"e10","sourceId":"royal-decree-2007-12-27","passageId":"p-f9d1a16d1e12ded46b5395e2","quote":"(1)<KB 2013-07-17/22, art. 8, 005; Inwerkingtreding : 01-09-2013>"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2013-09-01","evidenceIds":["e10"],"note":"Start of the latest wording relied on in the royal decree of 27 December 2007: footnote (1) to art. 38, royal decree of 17 July 2013, in force 1 September 2013. The decree itself is in force since 1 January 2008, so an earlier wording may have applied."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d8754177-9107-4a75-923f-1a5f9580bb7b

- inputSha256: `53adddcabd64fda4a40825f780bc8e75e90ea8a1623f0479529d9c907a53ebba`
- dependencyDigests: `{}`
- passages: public-procurement-award-royal-decree-2017-04-18/p-e007068f5693bd9acf58c3ab (context), public-procurement-award-royal-decree-2017-04-18/p-70892b4281a5390678168990 (cited), public-procurement-award-royal-decree-2017-04-18/p-526e5aa7836de52d1d487c02 (cited), public-procurement-award-royal-decree-2017-04-18/p-7e3b8c2acc112715b69d320d (context), public-procurement-award-royal-decree-2017-04-18/p-75eaaf94e46e3ca9e5eb684e (cited), public-procurement-award-royal-decree-2017-04-18/p-bd3872d580ca33f148430de1 (context), public-procurement-act-2016/p-83af246847663cbd56876e01 (context), public-procurement-act-2016/p-a87745043ee071a5a07da9ba (cited), public-procurement-act-2016/p-199e7ee7728e013c1e9386d0 (context), public-procurement-award-royal-decree-2017-04-18/p-f0c15bc1e16f582291251d72 (context), public-procurement-act-2016/p-2b9cdc842c16c8eee9f2de68 (context), public-procurement-act-2016/p-fd92ecc085d585d5e7f887f6 (cited), public-procurement-act-2016/p-e2bad6f675c139df59307d7e (context), public-procurement-award-royal-decree-2017-04-18/p-6477f7f6a96f1bc904b7ec7b (context), public-procurement-award-royal-decree-2017-04-18/p-09d4768f0e7d44a2ce2b7965 (cited), public-procurement-award-royal-decree-2017-04-18/p-67ca64ddbc869416ca1fb16d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d8754177-9107-4a75-923f-1a5f9580bb7b","kind":"threshold","title":"Public contracts, tax debts of candidates and tenderers (royal decree of 18 April 2017 on award in the classic sectors, art. 63): a candidate or tenderer that has not paid its tax debts is excluded under art. 68 of the Act, but not if its debt is not more than EUR 3,000 or it has a payment deferral whose instalments it strictly observes; the contracting authority checks the tax situation through the Telemarc application within twenty days after the deadline for requests or tenders, otherwise asks for a recent certificate of the competent Belgian or foreign authority; if the certificate does not show the operator is in order, it may use the one-time regularisation of art. 68 of the Act, and with tax debts above EUR 3,000 it avoids exclusion by showing certain, payable claims free of third-party commitments on contracting authorities or public enterprises at least equal to the debt less EUR 3,000; in doubt the authority questions the FPS Finance, so far as it issues the certificates asked for; it may verify other tax debts if the contract documents say which and with which documents","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-70892b4281a5390678168990","quote":"De kandidaat of inschrijver die niet voldaan heeft aan zijn verplichtingen inzake betaling van zijn fiscale schulden, wordt uitgesloten van de toegang tot een plaatsingsprocedure, overeenkomstig artikel 68 van de wet."},{"id":"e2","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-70892b4281a5390678168990","quote":"De toegang tot de procedure wordt evenwel niet ontzegd aan een kandidaat of inschrijver die geen schuld heeft van meer dan 3.000 euro of die voor die schuld uitstel van betaling heeft verkregen en de afbetalingen daarvan strikt in acht neemt."},{"id":"e3","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-70892b4281a5390678168990","quote":"De aanbestedende overheid verifieert de fiscale toestand van de kandidaten of inschrijvers op basis van de attesten die elektronisch beschikbaar zijn voor de aanbestedende overheid via de Telemarc-toepassing"},{"id":"e4","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-70892b4281a5390678168990","quote":"Deze verificatie gebeurt binnen de twintig dagen na de uiterste datum voor het indienen van de aanvragen tot deelneming of de offertes."},{"id":"e5","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-70892b4281a5390678168990","quote":"Het in het eerste lid bedoelde recente attest wordt uitgereikt door de bevoegde Belgische en/of buitenlandse overheid en bevestigt dat de kandidaat of inschrijver aan zijn fiscale verplichtingen heeft voldaan overeenkomstig de wettelijke bepalingen van het land waar hij gevestigd is."},{"id":"e6","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-70892b4281a5390678168990","quote":"kan de kandidaat of inschrijver beroep doen op de eenmalige regularisatie als bedoeld in artikel 68"},{"id":"e7","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-70892b4281a5390678168990","quote":"Indien de kandidaat of inschrijver fiscale schulden heeft van meer dan 3.000 euro, toont hij aan, teneinde niet te worden uitgesloten, dat hij op een aanbestedende overheid of op een overheidsbedrijf, een of meer schuldvorderingen bezit die zeker, opeisbaar en vrij van elke verbintenis tegenover derden zijn voor een bedrag dat minstens gelijk is aan zijn schuld verminderd met 3.000 euro."},{"id":"e8","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-70892b4281a5390678168990","quote":"Als er nog twijfel blijft bestaan, gaat de aanbestedende overheid na of de ondernemer zijn fiscale verplichtingen heeft nageleefd door de Federale Overheidsdienst Financi"},{"id":"e9","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-70892b4281a5390678168990","quote":"De aanbestedende overheid kan overgaan tot de verificatie van de naleving van de betaling van andere dan de in paragraaf 4 bedoelde fiscale schulden. In dat geval preciseert ze in de opdrachtdocumenten welke andere fiscale schulden ze wenst te onderzoeken alsook aan de hand van welke documenten."},{"id":"e10","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-70892b4281a5390678168990","quote":"verzoekt de aanbestedende overheid de kandidaat of inschrijver rechtstreeks een recent attest voor te leggen waaruit blijkt dat hij aan zijn fiscale verplichtingen voldoet."},{"id":"e11","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-75eaaf94e46e3ca9e5eb684e","quote":"Overeenkomstig artikel 92 van de wet zijn alleen de artikelen 6, 7 en 124 van dit besluit van toepassing op de in hoofdstuk 7 van titel 2 van de wet bedoelde overheidsopdrachten van beperkte waarde."},{"id":"e12","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-70892b4281a5390678168990","quote":"te ondervragen voor zover die de door de aanbestedende overheid gevraagde attesten uitreikt."},{"id":"e13","sourceId":"public-procurement-act-2016","passageId":"p-a87745043ee071a5a07da9ba","quote":"Art. 92. De overheidsopdrachten waarvan de geraamde waarde lager is dan 30.000 euro zijn uitsluitend onderworpen aan :"},{"id":"e14","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-526e5aa7836de52d1d487c02","quote":"De bepalingen van deze afdeling zijn individueel toepasselijk op :"},{"id":"e15","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-526e5aa7836de52d1d487c02","quote":"alle deelnemers die samen een offerte indienen als combinatie van ondernemers; en"},{"id":"e16","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-526e5aa7836de52d1d487c02","quote":"de derden op wiens draagkracht wordt beroep gedaan overeenkomstig artikel 73,"},{"id":"e17","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-526e5aa7836de52d1d487c02","quote":"alle deelnemers die samen een aanvraag tot deelneming indienen en de intentie hebben om, ingeval van selectie, een combinatie van ondernemers op te richten;"},{"id":"e18","sourceId":"public-procurement-act-2016","passageId":"p-fd92ecc085d585d5e7f887f6","quote":"Behalve om dwingende redenen van algemeen belang en behoudens het in paragraaf 3 vermelde geval, sluit de aanbestedende overheid een kandidaat of inschrijver van deelname aan de plaatsingsprocedure uit"},{"id":"e19","sourceId":"public-procurement-act-2016","passageId":"p-fd92ecc085d585d5e7f887f6","quote":"Dit artikel is niet langer van toepassing indien de kandidaat of inschrijver zijn verplichtingen is nagekomen door de verschuldigde belastingen of socialezekerheidsbijdragen, met inbegrip van lopende rente of boeten, indien toepasselijk, te betalen of een bindende regeling tot betaling daarvan aan te gaan"},{"id":"e20","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-09d4768f0e7d44a2ce2b7965","quote":"Inwerkingtreding : 30 juni 2017"}],"actor":{"text":"Candidates and tenderers for public contracts in the classic sectors, and the contracting authority that checks them. The rules apply individually to every participant in a combination of economic operators (formed, or intended in case of selection) and to every third party whose capacity is relied on under art. 73, § 1 (art. 64).","evidenceIds":["e1","e3","e14","e17","e15","e16"]},"action":{"text":"A candidate or tenderer with unpaid tax debts is excluded from the award procedure, unless the debt is not more than EUR 3,000 or a payment deferral is strictly observed.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The authority checks the tax situation through Telemarc or a similar free application in another Member State; where that does not settle it, it asks the operator directly for a recent certificate of the competent Belgian or foreign authority.","evidenceIds":["e3","e10","e5"]},{"text":"If doubt remains, the authority questions the FPS Finance, so far as that service issues the certificates the authority asks for.","evidenceIds":["e8","e12"]},{"text":"The authority may verify other tax debts only if the contract documents state which debts and which documents.","evidenceIds":["e9"]}],"exceptions":[{"text":"If the certificate does not show the operator is in order, it may use the one-time regularisation of art. 68 of the Act.","evidenceIds":["e6"]},{"text":"With tax debts above EUR 3,000, exclusion is avoided by showing certain, payable claims free of third-party commitments on a contracting authority or public enterprise of at least the debt less EUR 3,000.","evidenceIds":["e7"]},{"text":"The article does not apply to contracts of limited value (estimated value below EUR 30,000 under art. 92 of the Act), to which only arts. 6, 7 and 124 of the decree apply.","evidenceIds":["e11","e13"]},{"text":"The exclusion follows art. 68 of the Act and so does not apply for overriding reasons of public interest (art. 68, § 1), or if the taxes (with interest and fines) were paid or a binding payment arrangement was concluded before the request to participate or, in open procedures, the tender deadline (art. 68, § 3).","evidenceIds":["e1","e18","e19"]}],"timing":[{"text":"The check is made within twenty days after the deadline for requests to participate or tenders.","evidenceIds":["e4"]}],"quantities":[{"text":"Tolerated tax debt: not more than EUR 3,000; claims shown must be at least the debt less EUR 3,000.","evidenceIds":["e2","e7"]}],"limitations":["Follow-up of P1-075 on 9 December 2026 with a newly archived source (no research package). Cited passages: p-70892b4281a5390678168990, p-75eaaf94e46e3ca9e5eb684e. Art. 92 of the Act (public-procurement-act-2016, p-a87745043ee071a5a07da9ba) was read for the EUR 30,000 amount, art. 64 of the decree (p-526e5aa7836de52d1d487c02) for the persons checked individually and art. 68 of the Act (p-fd92ecc085d585d5e7f887f6) for its exceptions.","Source: Justel consolidated Dutch text of the royal decree of 18 April 2017 on the award of public contracts in the classic sectors (published 9 May 2017, in force 30 June 2017; Justel note: text updated to 14 January 2026). Only the operative articles were used, not the Report to the King in the same file. The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes stop before them. Force on 9 December 2026 and amendments after 14 January 2026 were not verified.","The decree applies only to public contracts within title 2 of the Public Procurement Act of 17 June 2016 (classic sectors; art. 4 § 1); private works for private clients are outside it. The notice and contract documents of a specific tender must be read.","Art. 68 of the Act (exclusion ground, five working days for the one-time regularisation, debts paid or payment plan agreed before the deadline) is lk-84cae946-c9b8-42c1-9ded-911c2b0151e8; the social-security counterpart is lk-446a819f-a18d-4bb3-9e3a-96a5c38989ef. Which tax debts § 4 covers is not stated in the article beyond the reference to FPS Finance; regional taxes were not checked. Joint-liability withholding on invoices for tax debts is a separate regime (REG-d2071c64).","For Flie: Flie does not check a company's tax account and has no Telemarc access; an office could keep the company's own tax certificates and their dates as documents.","Research proposition based on the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e20","e1","e2"],"note":"Entry into force of the royal decree of 18 April 2017 (title block); arts. 6, 63 and 64 carry no amendment marker in the archived consolidation. Art. 131 of the decree brings the Act of 17 June 2016 into force the same day for contracts published, or for which tenders were invited, from then on. The later markers of art. 92 of the Act (2024, 2025) do not touch the threshold of EUR 30,000 quoted here."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d952d541-6347-4755-81a0-72dac444becd

- inputSha256: `678a6aec19d766ce89fd41c37808c43d5072c2db9b95901e957e7cfa2e0a5646`
- dependencyDigests: `{}`
- passages: programme-act-2026/p-28c919c227d4b4a905e3c395 (context), programme-act-2026/p-6f45c7903d3e138bf58d2fab (cited), programme-act-2026/p-47597634d45b168bbc6e784a (cited), programme-act-2026/p-b279b0d240c651b857093dd1 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-d5b36c8d95586fed9cdd8a1f (context), checkinatwork-amendment-royal-decree-2026-09-16/p-58a882a36626cf89fd8e3060 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-98b23182f24e79625c7b15d8 (context), rsz-checkinatwork-portal/p-09f1c32cefff2cab45e67547 (context), rsz-checkinatwork-portal/p-acdc708404197f2bf4df9764 (cited), rsz-checkinatwork-portal/p-28b27154dc40c3df74ea3f01 (context), nar-advice-2465-attendance-registration/p-d037e9c12335499c2a8986ae (context), nar-advice-2465-attendance-registration/p-ff8c879ceb6c69353102cf94 (cited), nar-advice-2465-attendance-registration/p-3e98360e5e84f441bf0d12c0 (context), hrpbw-advice-281-check-out-construction/p-d84646e9001b33a9e79f8fb3 (context), hrpbw-advice-281-check-out-construction/p-23fbd5817c4c90410a355e2d (cited), rsz-ciao-who/p-14bea87936127c0c5b783a42 (context), rsz-ciao-who/p-f4204a25ab33f47b40264dd8 (cited), rsz-ciao-who/p-487602b358727ca124d4c4dc (context), rsz-ciao-who/p-1a5c618601d342f94901b74c (cited), rsz-ciao-who/p-bfa84f645166527572e18812 (context), welfare-act-1996/p-8e9bd7ac6be1801242e271d9 (context), welfare-act-1996/p-fd58771d2eff8f8c5d5849a5 (cited), welfare-act-1996/p-47634b600e5998c07f35c260 (context), rsz-checkinatwork-employer-management-guide/p-61d8dc52a7a42d62326094d6 (context), rsz-checkinatwork-employer-management-guide/p-7a6651e43bf44eb723ac8a33 (cited), rsz-checkinatwork-employer-management-guide/p-22a7fc9a1fe8fc55b1ac4e79 (context), rsz-checkinatwork-employer-management-guide/p-71b71897324f9dd9321c5f6f (context), rsz-checkinatwork-employer-management-guide/p-0c9403ffa849c83ae2ef5e0b (cited), rsz-checkinatwork-employer-management-guide/p-152e32985eb49f99968a747e (context), chamber-doc-56-1378-024-report-social-affairs-arts-116-129/p-b4bdfe12e05e792dfd89132c (context), chamber-doc-56-1378-024-report-social-affairs-arts-116-129/p-7fc486dba6e7deb19aa02d81 (cited), chamber-doc-56-1378-024-report-social-affairs-arts-116-129/p-8022941ba2ffba6aede46692 (context), council-of-state-advice-79084-checkinatwork-2026-04-15/p-7afb3b54ec56f29da1ac85f2 (context), council-of-state-advice-79084-checkinatwork-2026-04-15/p-fce0ffc083ee50d5236494c6 (cited), council-of-state-advice-79084-checkinatwork-2026-04-15/p-47238a5ef17df6a6de24514b (context), checkinatwork-amendment-royal-decree-2026-09-16/p-ce19e5229ae3e1ee49ea98b4 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-ab846777014b05c3869023d3 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-ae5639e65b482feb6b419b21 (context), dpa-advice-2026-142-construction-attendance-royal-decree/p-290e43fca006fac9d886e69c (context), dpa-advice-2026-142-construction-attendance-royal-decree/p-fa9db657261f7722d3a8c3f1 (cited), dpa-advice-2026-142-construction-attendance-royal-decree/p-2a5b1f55f9e824590f2cf451 (context), programme-act-2022-12-26/p-63bfc0831ceebbe3c3c790cf (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (cited), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context), programme-act-2022-12-26/p-36a8443e6251bdc6c9a52069 (context), programme-act-2022-12-26/p-f456e99a9c83b409c09799f6 (cited), programme-act-2022-12-26/p-df98e0635a0002978e29035e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d952d541-6347-4755-81a0-72dac444becd","kind":"amendment","title":"Social inspectors' and social security institutions' access to presence-registration data needs a prior deliberation of the information security committee (Programme Act 2026, art. 128, Welfare Act art. 31septies, first paragraph)","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"programme-act-2026","passageId":"p-6f45c7903d3e138bf58d2fab","quote":"Art. 128. In artikel 31septies, eerste lid, van dezelfde wet"},{"id":"e2","sourceId":"programme-act-2026","passageId":"p-6f45c7903d3e138bf58d2fab","quote":"een voorafgaande machtiging vanwege de afdeling sociale zekerheid van het sectoraal comit"},{"id":"e3","sourceId":"programme-act-2026","passageId":"p-6f45c7903d3e138bf58d2fab","quote":"een voorafgaande beraadslaging vanwege de kamer sociale zekerheid en gezondheid van het informatieveiligheidscomit"},{"id":"e4","sourceId":"programme-act-2026","passageId":"p-47597634d45b168bbc6e784a","quote":"Deze afdeling treedt in werking op de door de Koning te bepalen datum en uiterlijk op 1 januari 2027."},{"id":"e5","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;"},{"id":"e6","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Art. 8. Treden in werking op 1 januari 2027:"},{"id":"e7","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"23/10/2026"},{"id":"e8","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Op 13/08/2026 heeft de RSZ de zichtbaarheid van de aanwezigheidsregistraties in"},{"id":"e9","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Elke onderneming die aangemeld is als (onder)aannemer in de Aangifte van werken kan de registraties voor de eigen personeelsleden en die van zijn eigen onderaannemers raadplegen en opvolgen."},{"id":"e10","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Voor de opdrachtgevers was er geen consultatietoegang meer voorzien, maar die wordt in de loop van de maand oktober hersteld."},{"id":"e11","sourceId":"nar-advice-2465-attendance-registration","passageId":"p-ff8c879ceb6c69353102cf94","quote":"De Raad acht het noodzakelijk dat zowel de werknemers als de ondernemingen"},{"id":"e12","sourceId":"hrpbw-advice-281-check-out-construction","passageId":"p-23fbd5817c4c90410a355e2d","quote":"- onderstreept dat de AVG moet worden gerespecteerd door alle betrokkenen."},{"id":"e13","sourceId":"rsz-ciao-who","passageId":"p-f4204a25ab33f47b40264dd8","quote":"Zelf gebruikt u de onlinedienst Check in and out at work om de registraties van uw personeel te raadplegen."},{"id":"e14","sourceId":"rsz-ciao-who","passageId":"p-1a5c618601d342f94901b74c","quote":"hun eigen registraties te raadplegen."},{"id":"e15","sourceId":"welfare-act-1996","passageId":"p-fd58771d2eff8f8c5d5849a5","quote":"Onverminderd de toepassing van artikel 14 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid mogen de sociale inspecteurs en de instellingen van sociale zekerheid, op voorwaarde van"},{"id":"e16","sourceId":"welfare-act-1996","passageId":"p-fd58771d2eff8f8c5d5849a5","quote":"de gegevens die opgenomen zijn in het registratiesysteem raadplegen, onderling uitwisselen en gebruiken in het kader van de uitoefening van de hun krachtens de wet toegewezen opdrachten."},{"id":"e17","sourceId":"welfare-act-1996","passageId":"p-fd58771d2eff8f8c5d5849a5","quote":"(3)<W 2026-05-30/01, art. 128, 051; Inwerkingtreding : 01-01-2027>"},{"id":"e18","sourceId":"rsz-checkinatwork-employer-management-guide","passageId":"p-7a6651e43bf44eb723ac8a33","quote":"De applicatie CIaO Management laat zowel werkgevers als de RSZ toe om de registraties van"},{"id":"e19","sourceId":"rsz-checkinatwork-employer-management-guide","passageId":"p-0c9403ffa849c83ae2ef5e0b","quote":"De RSZ ziet de volledige keten van onderaanneming en dus alle registraties."},{"id":"e20","sourceId":"chamber-doc-56-1378-024-report-social-affairs-arts-116-129","passageId":"p-7fc486dba6e7deb19aa02d81","quote":"ringsbesluit werd reeds in eerste lezing goedgekeurd"},{"id":"e21","sourceId":"chamber-doc-56-1378-024-report-social-affairs-arts-116-129","passageId":"p-7fc486dba6e7deb19aa02d81","quote":"aan de bevoegde instanties, met name wat betreft de"},{"id":"e22","sourceId":"council-of-state-advice-79084-checkinatwork-2026-04-15","passageId":"p-fce0ffc083ee50d5236494c6","quote":"Gegevensbeschermingsautoriteit werden gevraagd, maar nog"},{"id":"e23","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-ab846777014b05c3869023d3","quote":"Gelet op het advies van de Gegevensbeschermingsautoriteit nr. 142/2026, gegeven op 1 juli 2026;"},{"id":"e24","sourceId":"dpa-advice-2026-142-construction-attendance-royal-decree","passageId":"p-fa9db657261f7722d3a8c3f1","quote":"l’Autorité considère que celui-ci n’appelle pas d’observation particulière au\nregard des règles applicables ne matière de protection des données"},{"id":"e25","sourceId":"rsz-checkinatwork-employer-management-guide","passageId":"p-7a6651e43bf44eb723ac8a33","quote":"CIaO (Check In and Out at Work) is de onlinedienst voor de aanwezigheidsregistratie voor de\nschoonmaaksector."},{"id":"e26","sourceId":"programme-act-2022-12-26","passageId":"p-ecb70b6f1b047791a186efbb","quote":"Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23."},{"id":"e27","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e28","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e29","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e30","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"},{"id":"e31","sourceId":"programme-act-2022-12-26","passageId":"p-f456e99a9c83b409c09799f6","quote":"mogen de sociale inspecteurs en de instellingen van sociale zekerheid, op voorwaarde van een voorafgaande beraadslaging vanwege de kamer sociale zekerheid en gezondheid van het informatieveiligheidscomit"}],"actor":{"text":"Social inspectors and social security institutions consulting, exchanging and using the data in the registration system (art. 31septies, first paragraph, of the Welfare Act of 4 August 1996).","evidenceIds":["e1","e15","e16"]},"action":{"text":"Art. 128 replaces, as the condition for that access, the prior authorisation of the social security section of the sectoral committee for social security and health by a prior deliberation of the social security and health chamber of the information security committee of art. 41 of 'voormelde wet', which the consolidated article shows to be the Act of 15 January 1990 on the Crossroads Bank for Social Security.","evidenceIds":["e1","e2","e3","e15"]},"conditions":[{"text":"The first paragraph covers only social inspectors and social security institutions, for the tasks the law assigns them. Consultation by the persons of art. 31bis, the principal, the public authority, site management and the safety coordinator is governed by the third paragraph (conditions set by the King; art. 17 of the royal decree of 11 February 2014), which art. 128 does not amend.","evidenceIds":["e15","e16"]},{"text":"RSZ guidance (Checkinatwork portal notice of 23 October 2026, INSTRUCTION, not law), on consultation by users of the service rather than on art. 31septies: since 13 August 2026 RSZ limits visibility of registrations in Check in at work, citing the GDPR, so that each enterprise listed as (sub)contractor in the declaration of works can consult its own staff's registrations and those of its own subcontractors; principals had lost consultation access, which was to be restored during October 2026.","evidenceIds":["e7","e8","e9","e10"]},{"text":"Guidance and preparatory texts (not law), on consultation by users rather than on art. 31septies: RSZ's Check in and out at work 'who' page says enterprises consult their staff's registrations and workers their own; the National Labour Council (advice 2.465) wants both workers and enterprises to be able to see the data in the application; the High Council (advice 281) stresses that all parties must respect the GDPR.","evidenceIds":["e11","e12","e13","e14"]},{"text":"Guidance and preparatory texts (not law), not on art. 31septies itself: RSZ's CIaO Management guide, which describes the service as the one for the cleaning sector, says the application lets both employers and RSZ consult and manage registrations, and that RSZ sees the whole subcontracting chain and all registrations; the minister told the Social Affairs committee (report of 20 March 2026) that the implementing decree, approved in first reading, would still go to the competent bodies, notably on personal data protection; the Council of State (advice 79.084/16 of 15 April 2026) noted that the Data Protection Authority's advice had been requested but not yet received; the Authority gave it on 1 July 2026 (advice 142/2026, in French) and had no particular data-protection observation on the draft decree.","evidenceIds":["e18","e19","e20","e21","e22","e25","e23","e24"]}],"exceptions":[{"text":"Since 1 January 2024 (at the latest; art. 48) this section of the Welfare Act does not apply to the natural persons and activities of art. 23 of the Programme Act of 26 December 2022 (art. 47 of that Act), that is cleaning and/or maintenance activities as defined in its art. 22, 2°, which must also be work in immovable property for VAT and be subject to a declaration under art. 30bis § 7 of the Act of 27 June 1969. Access to the registrations of that separate regime is governed by art. 29 of that Act, which already requires a prior deliberation of the same chamber.","evidenceIds":["e26","e27","e28","e29","e30","e31"]}],"timing":[{"text":"Section 1 enters into force on a date set by the King and at the latest on 1 January 2027; the royal decree of 16 September 2026, art. 8, 1° sets 1 January 2027 for title 6, chapter 1. The Justel note in the consolidated Welfare Act gives the same date for art. 128.","evidenceIds":["e4","e5","e6","e17"]}],"limitations":["The Programme Act shows the amending wording only; the resulting first paragraph was read in the archived consolidated welfare-act-1996 (art. 31septies, already showing the wording in force from 1 January 2027, with accented letters damaged in the extraction). The third paragraph (who else may consult the database, under conditions set by the King) was read but is not the subject of this proposition, and art. 41 of the Act of 15 January 1990 (archived as crossroads-bank-act-1990) was read on 9 December 2026 (see the follow-up below).","The RSZ portal notice of 23 October 2026 (rsz-checkinatwork-portal), the Check in and out at work 'who' page (rsz-ciao-who) and the National Labour Council and High Council advices (nar-advice-2465-attendance-registration, hrpbw-advice-281-check-out-construction, preparatory) do not mention art. 31septies or the information security committee; they do not settle who may access which data under that article, and no deliberation of the committee was archived. Whether principals' access was restored is not confirmed by any archived page.","The archived HTML renders accented letters as U+FFFD; quotes stop before them.","Flie relevance: the committee's deliberation is the condition for inspectors' and social security institutions' access under the first paragraph; it is not stated to be the basis on which a company or its software reads official presence data back from RSZ, which falls under the third paragraph, the royal decree of 11 February 2014 (arts. 14 and 17) and RSZ's own access rules. Research proposition based on the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Art. 31septies, first paragraph, covers only social inspectors and social security institutions; the committee's deliberation is not the condition for any other access, such as a company's. The consolidated article (welfare-act-1996, e15 to e17) confirms that 'voormelde wet' is the Act of 15 January 1990.","Follow-up 2026-12-09: the Act of 15 January 1990 is archived as `crossroads-bank-act-1990` (Justel consolidated) and art. 41 was read now. As replaced with effect from 10 September 2018, it provides that the social security and health chamber of the information security committee is established and meets at the Crossroads Bank, which provides offices, equipment and staff. This confirms that the chamber named in art. 128 is the one of art. 41; the article does not itself set the chamber's powers. Claims unchanged.","Follow-up 2026-12-10: the CIaO Management guide, committee report 024 and Council of State advice 79.084/16 were read; a context condition was added. None mentions the information security committee or a deliberation under art. 31septies, first paragraph, nor do the Data Protection Authority's advice 24/2026 of 23 February 2026 on the draft Programme Act (dpa-advice-2026-24-programme-act-social-fraud-attendance) and its advice 142/2026 of 1 July 2026 on the draft royal decree (dpa-advice-2026-142-construction-attendance-royal-decree), both archived. On art. 31septies, advice 24/2026 comments only on the communication of data to foreign inspection services (second paragraph): a transfer outside the European Economic Area must also meet arts. 44 and following of the GDPR. Whether principals' access was restored is still not stated by any archived text."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e4","e5","e6","e17"],"note":"Future start: art. 128 of the Programme Act of 30 May 2026 enters into force on 1 January 2027 (art. 129: at the latest on that date; royal decree of 16 September 2026, art. 8, 1°: on that date). Until then access needs the earlier prior authorisation of the sectoral committee named in the replaced words. The RSZ guidance quoted for context concerns another kind of access and is older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### regulation-987-2009 p-88d6852cc617fc31e09fdd1d (context by lk-04523751-5894-47a2-b9ed-f4882673993e)

```text
Artikel 20
Samenwerking tussen organen
1. De betrokken organen verstrekken het bevoegde orgaan van de lidstaat waarvan de wetgeving op grond van titel II van de basisverordening van toepassing is, de nodige gegevens voor de vaststelling van de datum waarop deze wetgeving van toepassing wordt, alsook de premies en bijdragen die de betrokkene en zijn werkgevers ingevolge die wetgeving verschuldigd zijn.
2. Het bevoegde orgaan van de lidstaat waarvan de wetgeving op een persoon van toepassing wordt op grond van titel II van de basisverordening, stelt het orgaan dat is aangewezen door de bevoegde autoriteit van de lidstaat waarvan de wetgeving het laatst op die persoon van toepassing was, in kennis van de datum waarop de toepassing van de wetgeving ingaat.
```

### regulation-987-2009 p-2f23605b328c347b9a884294 (cited by lk-04523751-5894-47a2-b9ed-f4882673993e)

```text
Artikel 21
Verplichtingen van de werkgever
1. Een werkgever die zijn statutaire zetel of vestiging buiten de bevoegde lidstaat heeft, dient alle verplichtingen na te komen waarin de op zijn werknemers toepasselijke wetgeving voorziet, met name de verplichting tot het betalen van de in die wetgeving bedoelde premies en bijdragen, alsof hij zijn statutaire zetel of vestiging in de bevoegde lidstaat zou hebben.
2. Een werkgever die geen vestiging heeft in de lidstaat waarvan de wetgeving van toepassing is en de werknemer kunnen overeenkomen dat de werknemer de verplichtingen van de werkgever inzake de betaling van premies en bijdragen voor rekening van deze laatste nakomt, zonder afbreuk te doen aan de onderliggende verplichtingen van de werkgever. De werkgever brengt een dergelijke regeling ter kennis van het bevoegde orgaan van die lidstaat.
TITEL III
BIJZONDERE BEPALINGEN VOOR VERSCHILLENDE CATEGORIEËN UITKERINGEN
HOOFDSTUK I
Prestaties bij ziekte, en moederschaps- en daarmee gelijkgestelde vaderschapsuitkeringen
```

### regulation-987-2009 p-76d2dec0c43b7eb6fbbd5c66 (context by lk-04523751-5894-47a2-b9ed-f4882673993e)

```text
Artikel 22
Algemene toepassingsbepalingen
1. De bevoegde autoriteiten of organen zien erop toe dat alle noodzakelijke informatie betreffende de procedures en voorwaarden voor de toekenning van verstrekkingen ter beschikking van de verzekerden wordt gesteld wanneer zulke verstrekkingen worden ontvangen op het grondgebied van een andere lidstaat dan die van het bevoegde orgaan.
2. Onverminderd artikel 5, onder a), van de basisverordening kunnen de kosten van verstrekkingen in de zin van artikel 22 van de basisverordening, respectievelijk de artikelen 23 tot en met 30 van de basisverordening, slechts dan ten laste komen van een lidstaat, indien de verzekerde op grond van de wetgeving van die lidstaat een aanvraag voor een pensioen heeft ingediend, respectievelijk een pensioen ontvangt.
```

### regulation-987-2009 p-028f40dfd592b6be383566e4 (context by lk-04523751-5894-47a2-b9ed-f4882673993e, lk-0f3b885e-c3f3-425e-85b4-ee98087bbd00)

```text
Artikel 96
Intrekking
1. Verordening (EEG) nr. 574/72 wordt met ingang van 1 mei 2010 ingetrokken.
Verordening (EEG) nr. 574/72 blijft evenwel van kracht en behoudt haar rechtsgevolgen voor de toepassing van:
a)
Verordening (EG) nr. 859/2003 van de Raad van 14 mei 2003 tot uitbreiding van de bepalingen van Verordening (EEG) nr. 1408/71 en Verordening (EEG) nr. 574/72 tot onderdanen van derde landen die enkel door hun nationaliteit nog niet onder deze bepalingen vallen (6), zulks zolang die verordening niet wordt ingetrokken of gewijzigd;
b)
Verordening (EEG) nr. 1661/85 van de Raad van 13 juni 1985 tot vaststelling van de technische aanpassingen van de communautaire regelingen op het gebied van de sociale zekerheid van migrerende werknemers met betrekking tot Groenland (7), zulks zolang die verordening niet wordt ingetrokken of gewijzigd;
c)
de Overeenkomst betreffende de Europese Economische Ruimte (8), de Overeenkomst tussen de Europese Gemeenschap en haar lidstaten, enerzijds, en de Zwitserse Bondsstaat, anderzijds, over het vrije verkeer van personen (9), alsmede andere overeenkomsten die een verwijzing bevatten naar Verordening (EEG) nr. 574/72, zulks zolang deze overeenkomsten niet worden gewijzigd als gevolg van deze verordening.
2. Verwijzingen naar Verordening (EEG) nr. 574/72 in Richtlijn 98/49/EG van de Raad van 29 juni 1998 betreffende de bescherming van de rechten op aanvullend pensioen van werknemers en zelfstandigen die zich binnen de Gemeenschap verplaatsen (10), en meer in het algemeen in alle andere handelingen van de Gemeenschap, moeten worden gelezen als verwijzingen naar de toepassingsverordening.
```

### regulation-987-2009 p-b578b7262175ca22893f0d3e (cited by lk-04523751-5894-47a2-b9ed-f4882673993e, lk-0f3b885e-c3f3-425e-85b4-ee98087bbd00)

```text
Artikel 97
Bekendmaking en inwerkingtreding
Deze verordening wordt bekendgemaakt in het Publicatieblad van de Europese Unie en treedt in werking op 1 mei 2010.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
Gedaan te Straatsburg, 16 september 2009.
Voor het Europees Parlement
De voorzitter
J. BUZEK
Voor de Raad
De voorzitster
C. MALMSTRÖM
(1) PB L 166 van 30.4.2004, blz. 1.
(2) PB C 324 van 30.12.2006, blz. 59.
(3) Advies van het Europees Parlement van 9 juli 2008 (nog niet bekendgemaakt in het Publicatieblad), gemeenschappelijk standpunt van de Raad van 17 december 2008 (PB C 38 E van 17.2.2009, blz. 26) en standpunt van het Europees Parlement van 22 april 2009. Besluit van de Raad van 27 juli 2009.
(4) PB L 150 van 10.6.2008, blz. 28.
(5) PB L 74 van 27.3.1972, blz. 1.
(6) PB L 124 van 20.5.2003, blz. 1.
(7) PB L 160 van 20.6.1985, blz. 7.
(8) PB L 1 van 3.1.1994, blz. 1.
(9) PB L 114 van 30.4.2002, blz. 6.
```

### regulation-987-2009 p-8d5425b180f77fa04e981c41 (context by lk-04523751-5894-47a2-b9ed-f4882673993e, lk-0f3b885e-c3f3-425e-85b4-ee98087bbd00)

```text
(10) PB L 209 van 25.7.1998, blz. 46.
BIJLAGE 1
Van kracht gebleven toepassingsbepalingen van bilaterale overeenkomsten, en nieuwe bilaterale uitvoeringsovereenkomsten
(bedoeld in artikel 8, lid 1, en artikel 9, lid 2, van de toepassingsverordening)
BELGIË — DENEMARKEN
Briefwisseling van 8 mei 2006 en 21 juni 2006 betreffende de overeenkomst inzake de vergoeding van het werkelijke bedrag van de prestatie die is verleend aan de gezinsleden van een in België verzekerde persoon die al dan niet in loondienst werkzaam is, in het geval dat het gezinslid in Denemarken verblijft, en aan in België verzekerde, maar in Denemarken verblijvende gepensioneerden en/of hun gezinsleden
BELGIË — DUITSLAND
Akkoord van 29 januari 1969 betreffende de inning en terugvordering van socialezekerheidsbijdragen
BELGIË — IERLAND
Briefwisseling van 19 mei 1981 en 28 juli 1981 betreffende artikel 36, lid 3, en artikel 70, lid 3, van Verordening (EEG) nr. 1408/71 (wederzijds afzien van vergoeding van de kosten van verstrekkingen en werkloosheidsuitkeringen uit hoofde van de hoofdstukken 1 en 6 van titel III van Verordening (EEG) nr. 1408/71) en artikel 105, lid 2, van Verordening (EEG) nr. 574/72 (wederzijds afzien van vergoeding van de kosten van administratieve en medische controles)
BELGIË — SPANJE
Overeenkomst van 25 mei 1999 over de vergoeding van de uitgaven voor verstrekkingen die verleend zijn overeenkomstig de Verordeningen (EEG) nr. 1408/71 en (EEG) nr. 574/72
BELGIË — FRANKRIJK
a)
Akkoord van 4 juli 1984 inzake de geneeskundige controles van in het ene land verblijvende en in het andere land tewerkgestelde grensarbeiders
b)
Overeenkomst van 14 mei 1976 betreffende het afzien van vergoeding van de kosten van administratieve en medische controle, gesloten op grond van artikel 105, lid 2, van Verordening (EEG) nr. 574/72
c)
Akkoord van 3 oktober 1977 ter uitvoering van artikel 92 van Verordening (EEG) nr. 1408/71 (inning van socialezekerheidspremies)
d)
```

### regulation-2026-2359 p-8bd48f146e30ee87d600803c (context by lk-04523751-5894-47a2-b9ed-f4882673993e, lk-0f3b885e-c3f3-425e-85b4-ee98087bbd00)

```text
artikel 96 wordt als volgt gewijzigd:
a)
in lid 1, tweede alinea, wordt de aanhef vervangen door:
“Met uitzondering van artikel 107 blijft Verordening (EEG) nr. 574/72 evenwel van kracht en behoudt zij haar rechtsgevolgen voor de toepassing van:”
;
b)
het volgende lid wordt ingevoegd:
“1 bis. Voor de toepassing van de in lid 1 van dit artikel bedoelde wetgeving zijn de regels inzake de omrekening van valuta onderworpen aan artikel 90.”
;
52)
```

### regulation-2026-2359 p-03652d63c24e17e44ded7747 (cited by lk-04523751-5894-47a2-b9ed-f4882673993e, lk-0f3b885e-c3f3-425e-85b4-ee98087bbd00)

```text
artikel 97 wordt vervangen door:
“Artikel 97
Datum van inwerkingtreding en toepassing
Deze verordening wordt bekendgemaakt in het Publicatieblad van de Europese Unie. Ze treedt in werking op 1 mei 2010.
Niettegenstaande de eerste alinea, gelden de volgende datums van toepassing:
1)
de volgende bepalingen, in de versie die in werking treedt op 1 november 2026, zijn van toepassing vanaf die datum:
a)
```

### regulation-2026-2359 p-03efcfb653f1483a0a809f93 (context by lk-04523751-5894-47a2-b9ed-f4882673993e, lk-0f3b885e-c3f3-425e-85b4-ee98087bbd00)

```text
artikel 1, lid 2;
b)
```

### regulation-2026-2359 p-3eba7a516d8ad24555e2dd47 (cited by lk-04523751-5894-47a2-b9ed-f4882673993e, lk-0f3b885e-c3f3-425e-85b4-ee98087bbd00)

```text
Publicatieblad
van de Europese Unie
NL
L-serie
2026/2359
27.10.2026
VERORDENING (EU) 2026/2359 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 7 oktober 2026
tot wijziging van Verordening (EG) nr. 883/2004 betreffende de coördinatie van de socialezekerheidsstelsels en Verordening (EG) nr. 987/2009 tot vaststelling van de wijze van toepassing van Verordening (EG) nr. 883/2004
(Voor de EER en Zwitserland relevante tekst)
HET EUROPEES PARLEMENT EN DE RAAD VAN DE EUROPESE UNIE,
Gezien het Verdrag betreffende de werking van de Europese Unie, en met name artikel 48,
Gezien het voorstel van de Europese Commissie,
Na toezending van het ontwerp van wetgevingshandeling aan de nationale parlementen,
Gezien het advies van het Europees Economisch en Sociaal Comité (1),
Gezien het advies van het Comité van de Regio’s (2),
Handelend volgens de gewone wetgevingsprocedure (3),
Overwegende hetgeen volgt:
(1)
Met ingang van 1 mei 2010 is op basis van de Verordeningen (EG) nr. 883/2004 (4) en (EG) nr. 987/2009 (5) van het Europees Parlement en de Raad een gemoderniseerd stelsel voor de coördinatie van de sociale zekerheid van toepassing geworden.
```

### regulation-2026-2359 p-5f855b04f36f14c23623f72a (context by lk-04523751-5894-47a2-b9ed-f4882673993e, lk-0f3b885e-c3f3-425e-85b4-ee98087bbd00; excerpt; retrieve the complete passage with source.passages)

```text
(2)
De Verordeningen (EG) nr. 883/2004 en (EG) nr. 987/2009 zijn gewijzigd bij Verordening (EU) nr. 465/2012 van het Europees Parlement en de Raad (6), met name op het gebied van de vaststelling van de toepasselijke wetgeving en werkloosheidsuitkeringen, en om technische aanpassingen aan te brengen in de verwijzingen naar nationale wetgeving in de bijlagen bij Verordening (EG) nr. 883/2004.
(3)
Uit evaluaties en discussies in de Administratieve Commissie voor de coördinatie van de socialezekerheidsstelsels (de “Administratieve Commissie”) is naar voren gekomen dat het moderniseringsproces op het gebied van prestaties bij langdurige zorg, werkloosheidsuitkeringen en gezinsbijslagen moet worden voortgezet om de regels met betrekking tot die prestaties eerlijker, duidelijker en gemakkelijker toepasbaar te maken door middel van uitwisseling van ervaringen en uitwisseling van goede administratieve praktijken. Om dergelijke uitwisselingen te vergemakkelijken, moet het gebruik van nieuwe technologieën ook worden bevorderd.
(4)
Het blijft van essentieel belang dat de coördinatieregels gelijke tred houden met de veranderende juridische en maatschappelijke context waarin zij functioneren, en wel door het burgers gemakkelijker te maken hun rechten uit te oefenen en tegelijk te zorgen voor juridische duidelijkheid, een eerlijke en billijke verdeling van de financiële lasten tussen de organen van de betrokken lidstaten, administratieve eenvoud en uitvoerbaarheid van de regels.
(5)
Prestaties bij langdurige zorg zijn tot dusver niet expliciet opgenomen in de materiële werkingssfeer van Verordening (EG) nr. 883/2004, maar worden in beginsel gecoördineerd overeenkomstig de regels die gelden voor prestaties bij ziekte, wat heeft geleid tot rechtsonzekerheid voor zowel de organen als de personen die aanspraak maken op prestaties bij langdurige zorg. Er moet binnen die verordening een stabiel juridisch kader worden ontwikkeld dat passend is voor prestaties bij langdurige zorg, waarbij de coördinatie als prestaties bij ziekte als algemene regel behouden blijft, met inbegrip van een duidelijke definitie en een lijst van dergelijke prestaties.
(6)
Op het gebied van werkloosheidsuitkeringen moeten de regels voor de samentelling van tijdvakken van verzekering door alle lidstaten op dezelfde wijze worden toegepast.
(7)
Om er zeker van te zijn dat er een reële band bestaat tussen de werkloze en de arbeidsmarkt van de lidstaat die de werkloosheidsuitkering toekent, moet voor de regels inzake de samentelling van tijdvakken met het oog op de toekenning van het recht op een werkloosheidsuitkering, met uitzondering van volledig werkloze grensoverschrijdende werknemers als bedoeld in artikel 65, leden 2, 3 en 5, van Verordening (EG) nr. 883/2004, de voorwaarde gelden dat de verzekerde laatstelijk een ononderbroken tijdvak van ten minste één maand verzekerd is geweest, werkzaamheden in loondienst of anders dan in loondienst heeft verricht in die lidstaat, en aldus gedurende een vooraf bepaald tijdvak heeft bijgedragen aan de financiering van de werkloosheidsregeling van die lidstaat. Indien een dergelijk tijdvak niet in de lidstaat van meest recente verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst is vervuld, moet de vorige lidstaat waar die persoon een tijdvak van verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst heeft vervuld, bevoegd worden, mits de persoon een ononderbroken tijdvak van ten minste één maand in die lidstaat heeft vervuld. Inschrijving bij de diensten voor arbeidsvoorziening van de lidstaat van laatste verzekering moet hetzelfde effect hebben als inschrijving bij de diensten voor arbeidsvoorziening van de lidstaat waar de werkloze persoon voorheen verzekerd was. Indien de persoon het vereiste tijdvak in geen van die lidstaten heeft vervuld, moet de lidstaat van meest recente verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst bevoegd worden.
(8)
Teneinde werklozen die naar een andere lidstaat verhuizen meer mogelijkheden te geven om naar werk te zoeken, betere kansen te bieden om te herintegreren op de arbeidsmarkt en om discrepanties tussen gevraagde en aangeboden vaardigheden, over de grenzen heen, aan te pakken, moeten de lidstaten kunnen besluiten de periode waarin werkloosheidsuitkeringen kunnen worden meegenomen, te verlengen tot het einde van de periode waarin de persoon recht heeft op een uitkering.
(9)
Werklozen die tijdens hun meest recente werkzaamheden in een andere dan de bevoegde lidstaat woonden en die in die andere lidstaat blijven wonen of daarnaar terugkeren, moeten een uitkering ontvangen overeenkomstig de wetgeving van de bevoegde lidstaat, mits zij in de lidstaat van hun meest recente werkzaamheden ononderbroken tijdvakken van verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst van ten minste 22 weken hebben vervuld (het “tijdvak van aansluiting”, ook wel “affiliatieperiode” genoemd). Voor de berekening van het tijdvak van aansluiting mogen alleen ononderbroken tijdvakken van verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst die uit hoofde van de wetgeving van de bevoegde lidstaat zijn vervuld, in aanmerking worden genomen. Afhankelijk van de voltooiing van het tijdvak van aansluiting is het aan de bevoegde lidstaat om te beoordelen of de persoon voldoet aan de in de nationale wetgeving van die lidstaat vastgelegde voorwaarden voor het recht op een werkloosheidsuitkering, alsof hij of zij in die lidstaat woonde. De persoon moet voldoen aan de verplichtingen die zijn vastgelegd in de toepasselijke wetgeving van de bevoegde lidstaat. Indien de persoon besluit zich ter beschikking te stellen van de diensten voor arbeidsvoorziening van een andere lidstaat om daar werk te zoeken, moet hij of zij voldoen aan de voorwaarden in de wetgeving van die andere lidstaat en zich onderwerpen aan de 
[... 2364 more characters]
```

### regulation-2026-2359 p-bcf8c9f9d9ee50354c493b2f (context by lk-04523751-5894-47a2-b9ed-f4882673993e, lk-0f3b885e-c3f3-425e-85b4-ee98087bbd00)

```text
artikel 64 in de versie die in werking treedt op 1 november 2026, is van toepassing vanaf 1 januari 2027.
Niettegenstaande de punten 1) en 2) van de tweede alinea van dit artikel met betrekking tot personen voor wie, gedurende hun laatste werkzaamheden in loondienst of werkzaamheden anders dan in loondienst, Luxemburg de bevoegde lidstaat was, zijn de artikelen 56 en 70 en bijlage 5, in de versie die van kracht was vóór 1 november 2026, van toepassing tot en met 2 november 2031. Gedurende die periode is artikel 56 bis niet van toepassing op Luxemburg.
Luxemburg kan de Commissie ervan in kennis stellen dat het noodzakelijk is de in de derde alinea bedoelde termijn te verlengen tot en met 2 november 2033. Een dergelijke kennisgeving van verlenging wordt binnen een redelijke termijn vóór het einde van de in de derde alinea bedoelde termijn gedaan. De kennisgeving wordt bekendgemaakt in het Publicatieblad van de Europese Unie.”
;
53)
de bijlagen bij Verordening (EG) nr. 987/2009 worden gewijzigd overeenkomstig bijlage II bij deze verordening.
```

### regulation-2026-2359 p-f30b80ea110fc729dcc4e466 (cited by lk-04523751-5894-47a2-b9ed-f4882673993e, lk-0f3b885e-c3f3-425e-85b4-ee98087bbd00)

```text
Artikel 3
Inwerkingtreding en datum van toepassing
Deze verordening treedt in werking op de eerste dag van de maand na de datum van bekendmaking ervan in het Publicatieblad van de Europese Unie.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
Gedaan te Straatsburg, 7 oktober 2026.
Voor het Europees Parlement
De voorzitter
R. METSOLA
Voor de Raad
De voorzitter
T. BYRNE
(1) PB C 345 van 13.10.2017, blz. 85.
(2) PB C 342 van 12.10.2017, blz. 65.
(3) Standpunt van het Europees Parlement van 7 juli 2026 (nog niet bekendgemaakt in het Publicatieblad) en besluit van de Raad van 28 september 2026.
(4) Verordening (EG) nr. 883/2004 van het Europees Parlement en de Raad van 29 april 2004 betreffende de coördinatie van de socialezekerheidsstelsels (PB L 166 van 30.4.2004, blz. 1, ELI: http://data.europa.eu/eli/reg/2004/883/oj).
(5) Verordening (EG) nr. 987/2009 van het Europees Parlement en de Raad van 16 september 2009 tot vaststelling van de wijze van toepassing van Verordening (EG) nr. 883/2004 betreffende de coördinatie van de socialezekerheidsstelsels (PB L 284 van 30.10.2009, blz. 1, ELI: http://data.europa.eu/eli/reg/2009/987/oj).
(6) Verordening (EU) nr. 465/2012 van het Europees Parlement en de Raad van 22 mei 2012 tot wijziging van Verordening (EG) nr. 883/2004 betreffende de coördinatie van de socialezekerheidsstelsels en Verordening (EG) nr. 987/2009 tot vaststelling van de wijze van toepassing van Verordening (EG) nr. 883/2004 (PB L 149 van 8.6.2012, blz. 4, ELI: http://data.europa.eu/eli/reg/2012/465/oj).
(7) Arrest van het Hof van Justitie van 13 juni 2014, Wiering, C-347/12, ECLI:EU:C:2014:300.
(8) PB L 123 van 12.5.2016, blz. 1, ELI: http://data.europa.eu/eli/agree_interinstit/2016/512/oj.
(9) Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming) (PB L 119 van 4.5.2016, blz. 1, ELI: http://data.europa.eu/eli/reg/2016/679/oj).
```

### regulation-2026-2359 p-705b0bf70ec5b9cf8ac465e8 (context by lk-04523751-5894-47a2-b9ed-f4882673993e, lk-0f3b885e-c3f3-425e-85b4-ee98087bbd00)

```text
(10) Verordening (EU) nr. 182/2011 van het Europees Parlement en de Raad van 16 februari 2011 tot vaststelling van de algemene voorschriften en beginselen die van toepassing zijn op de wijze waarop de lidstaten de uitoefening van de uitvoeringsbevoegdheden door de Commissie controleren (PB L 55 van 28.2.2011, blz. 13, ELI: http://data.europa.eu/eli/reg/2011/182/oj).
(11) Richtlijn 2008/55/EG van de Raad van 26 mei 2008 betreffende de wederzijdse bijstand inzake de invordering van schuldvorderingen die voortvloeien uit bepaalde bijdragen, rechten en belastingen, alsmede uit andere maatregelen (PB L 150 van 10.6.2008, blz. 28, ELI: http://data.europa.eu/eli/dir/2008/55/oj).
(12) Richtlijn 2010/24/EU van de Raad van 16 maart 2010 betreffende de wederzijdse bijstand inzake de invordering van schuldvorderingen die voortvloeien uit belastingen, rechten en andere maatregelen (PB L 84 van 31.3.2010, blz. 1, ELI: http://data.europa.eu/eli/dir/2010/24/oj).
(13) Het Verenigd Koninkrijk van Groot-Brittannië en Noord-Ierland is sinds 31 januari 2020 geen lidstaat meer. Op grond van het Akkoord inzake de terugtrekking van het Verenigd Koninkrijk van Groot-Brittannië en Noord-Ierland uit de Europese Unie en de Europese Gemeenschap voor Atoomenergie blijven de Verordeningen (EG) nr. 883/2004 en (EG) nr. 987/2009 van toepassing op en in het Verenigd Koninkrijk van Groot-Brittannië en Noord-Ierland met betrekking tot de in de artikelen 30, 32 en 33 van dat akkoord bedoelde personen.
(14) Verordening (EG) nr. 45/2001 van het Europees Parlement en de Raad van 18 december 2000 betreffende de bescherming van natuurlĳke personen in verband met de verwerking van persoonsgegevens door de communautaire instellingen en organen en betreffende het vrĳe verkeer van die gegevens (PB L 8 van 12.1.2001, blz. 1, ELI: http://data.europa.eu/eli/reg/2001/45/oj).
BIJLAGE I
Wijzigingen van de bijlagen bij Verordening (EG) nr. 883/2004
De bijlagen bij Verordening (EG) nr. 883/2004 worden als volgt gewijzigd:
1)
bijlage I wordt als volgt gewijzigd:
a)
deel I wordt als volgt gewijzigd:
i)
de volgende rubriek wordt ingevoegd na de rubriek “BULGARIJE”:
“TSJECHIË
Voorschotten op onderhoudsverplichtingen volgens de Wet inzake voorschotten op onderhoudsverplichtingen (nr. 588/2020 Coll.)”;
ii)
de rubriek “ESTLAND” wordt vervangen door:
“ESTLAND
Onderhoudsverplichtingen uit hoofde van de Wet gezinsbijslagen van 1 januari 2017”;
```

### regulation-987-2009 p-600a581b14f26c68031ffba2 (context by lk-0f3b885e-c3f3-425e-85b4-ee98087bbd00)

```text
Artikel 5
Juridische waarde van in een andere lidstaat afgegeven documenten en bewijsstukken
1. De door het orgaan van een lidstaat voor de toepassing van de basisverordening en de toepassingsverordening afgegeven documenten over iemands situatie en de bewijsstukken op grond waarvan de documenten zijn afgegeven, zijn voor de organen van de andere lidstaten bindend zolang de documenten of bewijsstukken niet door de lidstaat waar zij zijn afgegeven, zijn ingetrokken of ongeldig verklaard.
2. Bij twijfel omtrent de geldigheid van het document of de juistheid van de feiten die aan de vermeldingen daarin ten grondslag liggen, verzoekt het orgaan van de lidstaat dat het document ontvangt, het orgaan van afgifte om opheldering en eventueel om intrekking van het document. Het orgaan van afgifte heroverweegt de gronden voor de afgifte van het document en, indien noodzakelijk, de intrekking van het document.
3. Overeenkomstig lid 2, wordt, bij twijfel omtrent de geldigheid van het document of ondersteunend bewijs of de juistheid van de feiten die aan de vermeldingen daarin ten grondslag liggen, voor zover dit mogelijk is, de noodzakelijke verificatie van deze informatie of dit document op verzoek van het bevoegde orgaan uitgevoerd door het orgaan van de woon- of verblijfplaats.
4. Worden de betrokken organen het niet eens, dan kan door de bevoegde autoriteiten de zaak aan de Administratieve Commissie worden voorgelegd, zulks op zijn vroegst één maand na de datum waarop het orgaan dat het document heeft ontvangen zijn verzoek heeft ingediend. De Administratieve Commissie tracht binnen zes maanden na de datum waarop de zaak aan haar is voorgelegd, een voor beide zijden aanvaardbare oplossing te vinden.
```

### regulation-987-2009 p-715bb64ee0b37e69eef44b58 (cited by lk-0f3b885e-c3f3-425e-85b4-ee98087bbd00)

```text
Artikel 6
Voorlopige toepassing van een wetgeving en voorlopige betaling van uitkeringen
1. Tenzij in de toepassingsverordening anders is bepaald, wordt in geval van een meningsverschil tussen de organen of autoriteiten van twee of meer lidstaten inzake de vaststelling van de toepasselijke wetgeving, op de betrokkene voorlopig de wetgeving van een van deze lidstaten toegepast, waarbij de rangorde als volgt wordt bepaald:
a)
de wetgeving van de lidstaat waar de betrokkene feitelijk zijn werkzaamheden in loondienst of anders dan in loondienst verricht, indien de werkzaamheden in slechts één lidstaat worden uitgeoefend;
b)
de wetgeving van de lidstaat van de woonplaats, waar de betrokkene een deel van zijn werkzaamheden verricht of waar hij niet in loondienst of anders dan in loondienst werkzaam is;
c)
de wetgeving van de lidstaat waar het eerst om toepassing van de wetgeving is verzocht, wanneer de betrokkene in twee of meer lidstaten werkzaamheden verricht.
2. Indien tussen de organen of autoriteiten van twee of meer lidstaten een meningsverschil bestaat over de vaststelling van het orgaan dat de uitkeringen of verstrekkingen moet verlenen, ontvangt de betrokkene die aanspraak op prestaties zou kunnen maken indien dit geschil niet bestond, voorlopige prestaties als bepaald in de wetgeving die door het orgaan van de woonplaats wordt toegepast of, indien de betrokkene niet op het grondgebied van een van de betrokken lidstaten woont, prestaties op grond van de wetgeving die wordt toegepast door het orgaan waarbij de aanvraag het eerst is ingediend.
3. Worden de betrokken organen of autoriteiten het niet eens, dan kan door de bevoegde autoriteiten de zaak aan de Administratieve Commissie worden voorgelegd, zulks op zijn vroegst één maand na de datum waarop het meningsverschil als bedoeld in lid 1 en lid 2 is ontstaan. De Administratieve Commissie tracht binnen zes maanden na de datum waarop de zaak aan haar is voorgelegd, een voor beide zijden aanvaardbare oplossing te vinden.
4. Indien is komen vast te staan dat de toepasselijke wetgeving niet die van de lidstaat is waar voorlopige aansluiting heeft plaatsgevonden, of dat het orgaan dat voorlopige uitkeringen heeft verleend, niet het bevoegde orgaan was, wordt het als bevoegd aangemerkte orgaan geacht retroactief bevoegd te zijn geweest alsof er geen meningsverschil heeft bestaan uiterlijk vanaf de datum van voorlopige aansluiting of van de eerste voorlopige betaling van de uitkeringen.
5. Zo nodig wordt de financiële situatie van de betrokkene met betrekking tot de premies en uitkeringen die voorlopig worden betaald, door het als bevoegd aangemerkte orgaan en het orgaan dat voorlopig uitkeringen heeft verstrekt dan wel voorlopig premies heeft ontvangen, geregeld, waar zulks passend is, overeenkomstig titel IV, hoofdstuk III, van de toepassingsverordening.
Door een orgaan overeenkomstig lid 2 voorlopig gedane verstrekkingen worden vergoed door het overeenkomstig de bepalingen van titel IV van de toepassingsverordening bevoegde orgaan.
```

### regulation-987-2009 p-bb7114633553b51a97f22a24 (context by lk-0f3b885e-c3f3-425e-85b4-ee98087bbd00)

```text
Artikel 7
Voorlopige berekening van uitkeringen en premies
1. Tenzij in de toepassingsverordening anders is bepaald, wordt, indien een persoon in aanmerking komt voor een uitkering of een premie verschuldigd is overeenkomstig de basisverordening, terwijl het bevoegde orgaan niet beschikt over alle gegevens betreffende de situatie in een andere lidstaat die nodig zijn voor de definitieve berekening van de hoogte van die uitkering of premie, door dit orgaan de uitkering op verzoek van de betrokkene verleend of de premie voorlopig berekend, mits deze berekening mogelijk is aan de hand van de gegevens waarover het orgaan beschikt.
2. De uitkering of premie wordt opnieuw berekend zodra het orgaan in het bezit is van alle nodige bewijsstukken of documenten.
HOOFDSTUK III
Overige algemene bepalingen voor de toepassing van de basisverordening
```

### regulation-987-2009-consolidated-2018-01-01 p-36c34636f9d88308efa9443d (context by lk-0f3b885e-c3f3-425e-85b4-ee98087bbd00)

```text
Artikel 5
Juridische waarde van in een andere lidstaat afgegeven documenten en bewijsstukken
1. De door het orgaan van een lidstaat voor de toepassing van de basisverordening en de toepassingsverordening afgegeven documenten over iemands situatie en de bewijsstukken op grond waarvan de documenten zijn afgegeven, zijn voor de organen van de andere lidstaten bindend zolang de documenten of bewijsstukken niet door de lidstaat waar zij zijn afgegeven, zijn ingetrokken of ongeldig verklaard.
2. Bij twijfel omtrent de geldigheid van het document of de juistheid van de feiten die aan de vermeldingen daarin ten grondslag liggen, verzoekt het orgaan van de lidstaat dat het document ontvangt, het orgaan van afgifte om opheldering en eventueel om intrekking van het document. Het orgaan van afgifte heroverweegt de gronden voor de afgifte van het document en, indien noodzakelijk, de intrekking van het document.
3. Overeenkomstig lid 2, wordt, bij twijfel omtrent de geldigheid van het document of ondersteunend bewijs of de juistheid van de feiten die aan de vermeldingen daarin ten grondslag liggen, voor zover dit mogelijk is, de noodzakelijke verificatie van deze informatie of dit document op verzoek van het bevoegde orgaan uitgevoerd door het orgaan van de woon- of verblijfplaats.
4. Worden de betrokken organen het niet eens, dan kan door de bevoegde autoriteiten de zaak aan de Administratieve Commissie worden voorgelegd, zulks op zijn vroegst één maand na de datum waarop het orgaan dat het document heeft ontvangen zijn verzoek heeft ingediend. De Administratieve Commissie tracht binnen zes maanden na de datum waarop de zaak aan haar is voorgelegd, een voor beide zijden aanvaardbare oplossing te vinden.
```

### regulation-987-2009-consolidated-2018-01-01 p-ce93b4a0d284cbe75a4ed617 (cited by lk-0f3b885e-c3f3-425e-85b4-ee98087bbd00)

```text
Artikel 6
Voorlopige toepassing van een wetgeving en voorlopige betaling van uitkeringen
1. Tenzij in de toepassingsverordening anders is bepaald, wordt in geval van een meningsverschil tussen de organen of autoriteiten van twee of meer lidstaten inzake de vaststelling van de toepasselijke wetgeving, op de betrokkene voorlopig de wetgeving van een van deze lidstaten toegepast, waarbij de rangorde als volgt wordt bepaald:
a) de wetgeving van de lidstaat waar de betrokkene feitelijk zijn werkzaamheden in loondienst of anders dan in loondienst verricht, indien de werkzaamheden in slechts één lidstaat worden uitgeoefend;
▼M2
b) de wetgeving van de lidstaat van de woonplaats, indien de betrokkene al dan niet in loondienst werkzaamheden in twee of meer lidstaten verricht en een deel van zijn werkzaamheden in de lidstaat van woonplaats verricht of indien hij noch in loondienst noch anders dan in loondienst werkzaam is;
c) in alle andere gevallen, de wetgeving van de lidstaat waar het eerst om toepassing van de wetgeving is verzocht, indien de betrokkene in twee of meer lidstaten werkzaamheden verricht.
▼B
2. Indien tussen de organen of autoriteiten van twee of meer lidstaten een meningsverschil bestaat over de vaststelling van het orgaan dat de uitkeringen of verstrekkingen moet verlenen, ontvangt de betrokkene die aanspraak op prestaties zou kunnen maken indien dit geschil niet bestond, voorlopige prestaties als bepaald in de wetgeving die door het orgaan van de woonplaats wordt toegepast of, indien de betrokkene niet op het grondgebied van een van de betrokken lidstaten woont, prestaties op grond van de wetgeving die wordt toegepast door het orgaan waarbij de aanvraag het eerst is ingediend.
3. Worden de betrokken organen of autoriteiten het niet eens, dan kan door de bevoegde autoriteiten de zaak aan de Administratieve Commissie worden voorgelegd, zulks op zijn vroegst één maand na de datum waarop het meningsverschil als bedoeld in lid 1 en lid 2 is ontstaan. De Administratieve Commissie tracht binnen zes maanden na de datum waarop de zaak aan haar is voorgelegd, een voor beide zijden aanvaardbare oplossing te vinden.
4. Indien is komen vast te staan dat de toepasselijke wetgeving niet die van de lidstaat is waar voorlopige aansluiting heeft plaatsgevonden, of dat het orgaan dat voorlopige uitkeringen heeft verleend, niet het bevoegde orgaan was, wordt het als bevoegd aangemerkte orgaan geacht retroactief bevoegd te zijn geweest alsof er geen meningsverschil heeft bestaan uiterlijk vanaf de datum van voorlopige aansluiting of van de eerste voorlopige betaling van de uitkeringen.
5. Zo nodig wordt de financiële situatie van de betrokkene met betrekking tot de premies en uitkeringen die voorlopig worden betaald, door het als bevoegd aangemerkte orgaan en het orgaan dat voorlopig uitkeringen heeft verstrekt dan wel voorlopig premies heeft ontvangen, geregeld, waar zulks passend is, overeenkomstig titel IV, hoofdstuk III, van de toepassingsverordening.
Door een orgaan overeenkomstig lid 2 voorlopig gedane verstrekkingen worden vergoed door het overeenkomstig de bepalingen van titel IV van de toepassingsverordening bevoegde orgaan.
```

### regulation-987-2009-consolidated-2018-01-01 p-beb98dd5eabd6d0c668f0245 (context by lk-0f3b885e-c3f3-425e-85b4-ee98087bbd00)

```text
Artikel 7
Voorlopige berekening van uitkeringen en premies
1. Tenzij in de toepassingsverordening anders is bepaald, wordt, indien een persoon in aanmerking komt voor een uitkering of een premie verschuldigd is overeenkomstig de basisverordening, terwijl het bevoegde orgaan niet beschikt over alle gegevens betreffende de situatie in een andere lidstaat die nodig zijn voor de definitieve berekening van de hoogte van die uitkering of premie, door dit orgaan de uitkering op verzoek van de betrokkene verleend of de premie voorlopig berekend, mits deze berekening mogelijk is aan de hand van de gegevens waarover het orgaan beschikt.
2. De uitkering of premie wordt opnieuw berekend zodra het orgaan in het bezit is van alle nodige bewijsstukken of documenten.
HOOFDSTUK III
Overige algemene bepalingen voor de toepassing van de basisverordening
```

### regulation-987-2009-consolidated-2018-01-01 p-ee6bec69bc0253d4e5cd211f (context by lk-0f3b885e-c3f3-425e-85b4-ee98087bbd00)

```text
Artikel 15
Procedures voor de toepassing van artikel 11, lid 3, punt b) en punt d), artikel 11, lid 4, en artikel 12 van de basisverordening (betreffende de verstrekking van informatie aan de betrokken organen)
1. Indien een persoon zijn werkzaamheid uitoefent in een andere lidstaat dan de op grond van titel II van de basisverordening bevoegde lidstaat, stelt de werkgever of, in het geval van iemand die geen werkzaamheid in loondienst verricht, de betrokkene zelf, indien mogelijk van tevoren, het bevoegde orgaan van de lidstaat waarvan de wetgeving van toepassing blijft, daarvan in kennis, tenzij anders is bepaald in artikel 16 van de toepassingsverordening. ►M2 Dit orgaan verstrekt de in artikel 19, lid 2, van de uitvoeringsverordening bedoelde verklaring aan de betrokkene en stelt onverwijld informatie betreffende de overeenkomstig artikel 11, lid 3, onder b), of artikel 12 van de basisverordening op de betrokkene van toepassing zijnde wetgeving ter beschikking van het orgaan dat is aangewezen door de bevoegde autoriteit van de lidstaat waar de werkzaamheid wordt uitgeoefend. ◄
2. Lid 1 is van overeenkomstige toepassing op personen die onder artikel 11, lid 3, punt d), van de basisverordening vallen.
3. Een werkgever als bedoeld in artikel 11, lid 4, van de basisverordening bij wie een persoon in loondienst werkzaam is aan boord van een zeeschip dat onder de vlag van een andere lidstaat vaart, stelt, indien mogelijk van tevoren, het bevoegde orgaan van de lidstaat waarvan de wetgeving van toepassing is, daarvan in kennis. Dit orgaan stelt onverwijld informatie betreffende de wetgeving die op grond van artikel 11, lid 4, van de basisverordening op de betrokkene van toepassing is, ter beschikking van het orgaan dat is aangewezen door de bevoegde autoriteit van de lidstaat onder de vlag waarvan het zeeschip aan boord waarvan de werknemer de werkzaamheden zal verrichten, vaart.
```

### regulation-987-2009-consolidated-2018-01-01 p-8fb49c2744268ccbae96b5ff (cited by lk-0f3b885e-c3f3-425e-85b4-ee98087bbd00)

```text
Artikel 16
Procedure voor de toepassing van artikel 13 van de basisverordening
1. Degene die in twee of meer lidstaten werkzaamheden verricht, stelt het orgaan dat is aangewezen door de bevoegde autoriteit van de lidstaat van woonplaats, daarvan in kennis.
2. Het aangewezen orgaan van de woonplaats stelt onverwijld de op de betrokkene toepasselijke wetgeving vast, met inachtneming van artikel 13 van de basisverordening en artikel 14 van de toepassingsverordening. Deze aanvankelijke vaststelling heeft een voorlopig karakter. Het orgaan brengt de aangewezen organen van elke lidstaat waar werkzaamheden worden verricht op de hoogte van zijn voorlopige vaststelling.
3. De voorlopige vaststelling van de toepasselijke wetgeving, bedoeld in lid 2, wordt definitief binnen twee maanden nadat de door de bevoegde autoriteiten van de betrokken lidstaten aangewezen organen ervan in kennis zijn gesteld overeenkomstig lid 2, tenzij de wetgeving reeds definitief is vastgesteld op basis van lid 4, of tenzij ten minste een van de betrokken organen de door de bevoegde autoriteit van de lidstaat van woonplaats aangewezen organen aan het eind van de periode van twee maanden ervan in kennis stelt dat het nog niet met de vaststelling kan instemmen of hierover een ander standpunt inneemt.
4. Indien onzekerheid betreffende de vaststelling van de toepasselijke wetgeving noopt tot contacten tussen de organen of autoriteiten van twee of meer lidstaten wordt, op verzoek van een of meer van de door de bevoegde autoriteiten van de betrokken lidstaten aangewezen organen of van de bevoegde autoriteiten zelf, de op de betrokkene toepasselijke wetgeving in onderlinge overeenstemming vastgesteld, met inachtneming van artikel 13 van de basisverordening en de desbetreffende bepalingen van artikel 14 van de toepassingsverordening.
Indien er een verschil van mening bestaat tussen de betrokken organen of bevoegde autoriteiten, streven deze instanties naar een akkoord overeenkomstig bovengenoemde voorwaarden; artikel 6 van de toepassingsverordening is van toepassing.
5. Het bevoegde orgaan van de lidstaat waarvan de wetgeving voorlopig of definitief van toepassing is verklaard, stelt de betrokkene onverwijld in kennis.
6. Indien de betrokkene nalaat de in lid 1 vermelde informatie te verstrekken, wordt dit artikel toegepast op initiatief van het door de bevoegde autoriteit van de lidstaat van woonplaats aangewezen orgaan, zodra het, eventueel via een ander betrokken orgaan, in kennis is gesteld van de situatie van de betrokkene.
```

### regulation-987-2009-consolidated-2018-01-01 p-62c913933a359c7ada178db1 (context by lk-0f3b885e-c3f3-425e-85b4-ee98087bbd00)

```text
Artikel 17
Procedure voor de toepassing van artikel 15 van de basisverordening
Contractuele personeelsleden van de Europese Gemeenschappen oefenen bij de sluiting van de arbeidsovereenkomst het keuzerecht overeenkomstig artikel 15 van de basisverordening uit. De tot het sluiten van deze overeenkomst bevoegde autoriteit stelt het aangewezen orgaan van de lidstaat in kennis van de wetgeving waarvoor de contractuele personeelsleden hebben gekozen.
```

### regulation-987-2009-consolidated-2018-01-01 p-cf8e30b6a6f68ad424299697 (cited by lk-0f3b885e-c3f3-425e-85b4-ee98087bbd00)

```text
02009R0987 — NL — 01.01.2018 — 007.001
Onderstaande tekst dient louter ter informatie en is juridisch niet bindend. De EU-instellingen zijn niet aansprakelijk voor de inhoud. Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek. Deze officiële versies zijn rechtstreeks toegankelijk via de links in dit document
►B
VERORDENING (EG) Nr. 987/2009 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 16 september 2009
tot vaststelling van de wijze van toepassing van Verordening (EG) nr. 883/2004 betreffende de coördinatie van de socialezekerheidsstelsels
(Voor de EER en Zwitserland relevante tekst)
(PB L 284 van 30.10.2009, blz. 1)
Gewĳzigd bĳ:
Publicatieblad
nr.
blz.
datum
►M1
VERORDENING (EU) Nr. 1244/2010 VAN DE COMMISSIE van 9 december 2010
L 338
35
22.12.2010
►M2
VERORDENING (EU) Nr. 465/2012 VAN HET EUROPEES PARLEMENT EN DE RAAD van 22 mei 2012
```

### regulation-987-2009-consolidated-2018-01-01 p-1de7dd49017a82ab24f308d1 (context by lk-0f3b885e-c3f3-425e-85b4-ee98087bbd00)

```text
L 149
4
8.6.2012
►M3
VERORDENING (EU) Nr. 1224/2012 VAN DE COMMISSIE van 18 december 2012
L 349
45
19.12.2012
►M4
VERORDENING (EU) Nr. 1372/2013 VAN DE COMMISSIE van 19 december 2013
L 346
27
20.12.2013
►M5
VERORDENING (EU) Nr. 1368/2014 VAN DE COMMISSIE van 17 december 2014
L 366
15
20.12.2014
►M6
VERORDENING (EU) 2017/492 VAN DE COMMISSIE van 21 maart 2017
```

### recovery-code-art-54 p-2972ee5f2782dd611601d0cd (cited by lk-1fa9d88c-d368-4d76-b1ba-3a1b01dc88aa, lk-ad315efe-6d5d-4c45-8f11-c0b0ccc73672)

```text
§ 7. De in dit artikel bedoelde hoofdelijke aansprakelijkheid in hoofde van de opdrachtgever of aannemer is niet van toepassing wanneer de in artikel 30bis, § 3, of in artikel 30ter, § 2, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, bedoelde hoofdelijke aansprakelijkheid reeds is toegepast in hoofde van dezelfde opdrachtgever of aannemer.
```

### recovery-code-art-54 p-db38d9a6a5ee242177fc6071 (cited by lk-1fa9d88c-d368-4d76-b1ba-3a1b01dc88aa, lk-ad315efe-6d5d-4c45-8f11-c0b0ccc73672)

```text
§ 8. Wanneer de betaling van de sommen die van een onderaannemer worden gevorderd bij toepassing van de hoofdelijke aansprakelijkheid bedoeld in de paragrafen 1 en 2, niet of niet volledig werd verricht, zullen de opdrachtgever die de opdracht geeft om tegen een prijs de in artikel 53, eerste lid, 1°, a, bedoelde werken uit te voeren of te laten uitvoeren, de aannemer bedoeld in artikel 53, eerste lid, 3°, a, alsook iedere tussenkomende onderaannemer, hiervoor hoofdelijk aansprakelijk zijn.
De in het eerste lid vermelde aansprakelijkheid wordt in de eerste plaats toegepast in hoofde van de aannemer die een beroep heeft gedaan op de onderaannemer die de sommen die van hem in toepassing van de paragrafen 1 en 2 worden gevorderd, niet of niet volledig heeft betaald.
Ze wordt in getrapte volgorde toegepast ten opzichte van de in een voorafgaand stadium tussenkomende aannemers, en in de laatste plaats ten opzichte van de in het eerste lid bedoelde opdrachtgever, wanneer de in het tweede lid vermelde aannemer nagelaten heeft de van hem gevorderde sommen binnen dertig dagen na de betekening van een dwangbevel te vereffenen.
```

### recovery-code-art-54 p-ee3900eb7aca95b2eaf67fd9 (context by lk-1fa9d88c-d368-4d76-b1ba-3a1b01dc88aa)

```text
§ 6. De hoofdelijke aansprakelijkheid bedoeld in dit artikel is eveneens van toepassing op de fiscale en niet-fiscale schulden van de aannemer of onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst.
```

### recovery-code-art-58 p-82386ce7af8b966824855dbc (context by lk-1fa9d88c-d368-4d76-b1ba-3a1b01dc88aa, lk-9de34325-7eaf-4a0b-8af3-506b18cb2e9f)

```text
<span id="ms-rterangecursor-start" RteNodeId="1"></span><span id="ms-rterangecursor-end"></span>Artikel 58, Wetboek Invordering
```

### recovery-code-art-58 p-54dfe4105857b24085801843 (cited by lk-1fa9d88c-d368-4d76-b1ba-3a1b01dc88aa, lk-9de34325-7eaf-4a0b-8af3-506b18cb2e9f)

```text
Art. 58 treedt in werking op 01.01.2020 (art. 2 en 139, 1ste lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)
[De Koning kan voor iedere categorie van schuldvordering een vroegere datum van inwerkingtreding bepalen (art. 139, 2de lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)]
De artikelen 54 en 55 zijn niet van toepassing op de opdrachtgever-natuurlijke persoon in de mate dat hij voor louter privédoeleinden de in artikel 53, eerste lid, 1°, vermelde werken laat uitvoeren.
```

### recovery-code-art-53 p-efde5a5d86f4272bc982dfee (context by lk-1fa9d88c-d368-4d76-b1ba-3a1b01dc88aa, lk-9de34325-7eaf-4a0b-8af3-506b18cb2e9f)

```text
Art. 53 treedt in werking op 01.01.2020 (art. 2 en 139, 1ste lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)
[De Koning kan voor iedere categorie van schuldvordering een vroegere datum van inwerkingtreding bepalen (art. 139, 2de lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)]
```

### recovery-code-art-53 p-8e32324d6420a081a27645cc (cited by lk-1fa9d88c-d368-4d76-b1ba-3a1b01dc88aa, lk-9de34325-7eaf-4a0b-8af3-506b18cb2e9f)

```text
Art. 53 gewijzigd door de wet van 20.12.2021 (B.S. 28.12.2021 - Numac: 2021034484). Inwerkingtreding op 07.01.2022.
Voor de toepassing van de artikelen 54 tot 59, wordt verstaan onder:
1° ‘werken’:
a) de werkzaamheden die zijn vermeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde; alsook de levering van stortklaar beton als bedoeld in artikel 1, a, vierde lid, achtentwintigste streepje, van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal leden ervan, met uitzondering van de volgende werkzaamheden:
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

### recovery-code-art-53 p-d6e0acba46cb3ad2b05c47d9 (context by lk-1fa9d88c-d368-4d76-b1ba-3a1b01dc88aa, lk-9de34325-7eaf-4a0b-8af3-506b18cb2e9f)

```text
17) teelt van andere meerjarige gewassen;
18) boomkwekerijen, met uitzondering van bosboomkwekerijen;
19) overige plantenvermeerdering;
20) ondersteunende activiteiten in verband met de teelt van gewassen;
21) voorbereiden van landbouwvelden;
22) opzetten van een teelt;
23) besproeien van gewassen ook vanuit de lucht;
24) snoeien van fruitbomen en van wijnstokken;
25) overplanten van rijst en uitdunnen van bieten;
26) verhuur van landbouwmachines en -werktuigen met bedieningspersoneel;
27) ongediertebestrijding (ook konijnen) met betrekking tot de landbouw;
28) exploitatie van irrigatiesystemen voor de landbouw;
29) bosbouw en andere bosbouwactiviteiten;
30) exploitatie van bossen;
31) verzamelen van in het wild groeiende producten met uitzondering van hout;
32) ondersteunende diensten in verband met de bosbouw;
33) landschapsverzorging.
b) de door de Koning bepaalde activiteiten of werkzaamheden;
2° ‘opdrachtgever’: eenieder die de opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;
3° ‘aannemer’:
```

### recovery-code-art-54 p-1f5aee173bfe0139abf7b3ce (context by lk-1fa9d88c-d368-4d76-b1ba-3a1b01dc88aa, lk-ad315efe-6d5d-4c45-8f11-c0b0ccc73672)

```text
Artikel 54, Wetboek Invordering
```

### recovery-code-art-54 p-aa3280b3d544dc879473d44f (cited by lk-1fa9d88c-d368-4d76-b1ba-3a1b01dc88aa, lk-ad315efe-6d5d-4c45-8f11-c0b0ccc73672)

```text
Art. 54 treedt in werking op 01.01.2020 (art. 2 en 139, 1ste lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)
[De Koning kan voor iedere categorie van schuldvordering een vroegere datum van inwerkingtreding bepalen (art. 139, 2de lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)]
```

### recovery-code-art-54 p-8b1b19126d574efa3707e54d (context by lk-1fa9d88c-d368-4d76-b1ba-3a1b01dc88aa, lk-ad315efe-6d5d-4c45-8f11-c0b0ccc73672)

```text
Artikel 54 gewijzigd door artikel 35 van de wet d.d. 10.02.2026 (B.S.: 27.02.2026; Numac: 2026001286). Inwerkingtreding: 09.03.2026
```

### royal-decree-2001-01-25 p-fa36f16447307b86d6f1f33a (context by lk-79448326-cb1b-4a88-9693-aeafd60330cd)

```text
Art. 50. Onverminderd de verplichtingen die zij hebben ingevolge andere bepalingen inzake het welzijn van de
werknemers bij de uitvoering van hun werk, passen de aannemers de algemene preventiebeginselen toe bedoeld
in artikel 5 van de wet, inzonderheid wat betreft :
1° het in goede orde en met voldoende bescherming van de gezondheid in stand houden van de bouwplaats;
2° de keuze van de plaatsing van de werkplekken rekening houdend met de toegangsmogelijkheden tot de
werkplekken, en de vaststelling van verplaatsings- of verkeerswegen of -zones;
3° de voorwaarden van intern transport en interne behandeling van de materialen en het materieel;
4° het onderhoud, de controle vóór inbedrijfstelling en de periodieke controle van de installaties en toestellen,
ten einde gebreken te voorkomen die de veiligheid en gezondheid van werknemers in gevaar kunnen brengen;
5° de afbakening en inrichting van zones voor definitieve en tussenopslag van verschillende materialen, in het
bijzonder wanneer het gaat om gevaarlijke materialen of stoffen;
6° de voorwaarden voor de verwijdering van gevaarlijke materialen;
7° de opslag en de verwijdering of afvoer van afval en puin;
8° de aanpassing van de daadwerkelijke duur van de verschillende soorten werken of werkfasen, afhankelijk
van de evolutie van de bouwplaats;
9° de samenwerking tussen de aannemers;
10° de wederzijdse inwerkingen met exploitatie- of andere activiteiten ter plaatse op, of in de nabijheid van, de
bouwplaats.
Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere
bepalingen zijn die zijn vastgesteld in uitvoering van de wet.
```

### royal-decree-2001-01-25 p-e5fae1dd03b7a050504d5ff7 (cited by lk-79448326-cb1b-4a88-9693-aeafd60330cd)

```text
Art. 50bis. [1 § 1. Om op een tijdelijke of mobiele bouwplaats werkzaamheden uit te voeren met betrekking tot
het realiseren van het bouwwerk, is elke aannemer ertoe gehouden aan zijn werknemers een
basisveiligheidsopleiding met betrekking tot tijdelijke of mobiele bouwplaatsen te verstrekken.
Deze basisveiligheidsopleiding heeft tot doel de werknemers bewust te maken van de risico's die aanwezig
kunnen zijn op een tijdelijke of mobiele bouwplaats, ongeacht of deze risico's voortvloeien uit hun eigen
activiteiten of uit de activiteiten van andere aannemers die aanwezig zijn of zullen zijn op de bouwplaats.
Zonder afbreuk te doen aan de eventuele wettelijke verplichting tot het volgen van een specifieke opleiding,
beoogt deze basisveiligheidsopleiding ten minste de volgende doelstellingen:
1° beschikken over een basiskennis van de rol en de taken van de actoren betrokken bij tijdelijke of mobiele
bouwplaatsen;
2° beschikken over een basiskennis betreffende de organisatie van een efficiënte samenwerking op een
tijdelijke of mobiele bouwplaats, met het oog op de veiligheid en gezondheid op de bouwplaats en het welzijn op
het werk;
3° beschikken over een basiskennis van de algemene preventiebeginselen bedoeld in artikel 5 van de wet;
4° kennis hebben van de toepassing van de passende preventiemaatregelen;
5° inzicht hebben in en toepassen van veilig en gezond gedrag op een tijdelijke of mobiele bouwplaats.
De aannemer moet op elk ogenblik kunnen aantonen dat de basisveiligheidsopleiding die zijn werknemers
hebben gevolgd, beantwoordt aan de in het derde lid beoogde doelstellingen.
Deze opleiding heeft een totale duur van tenminste acht uur.
```

### royal-decree-2001-01-25 p-919cede66e6cf5a677f21423 (cited by lk-79448326-cb1b-4a88-9693-aeafd60330cd)

```text
§ 2. De werknemers die werkzaamheden uitvoeren op een tijdelijke of mobiele bouwplaats worden vermoed te
beschikken over de in dit artikel bedoelde basisveiligheidsopleiding, indien één van de volgende voorwaarden is
vervuld:
1° ofwel beschikken zij over een attest waaruit blijkt dat zij de kennis bedoeld in § 1 hebben verworven door het
volgen van een andere opleiding;
2° ofwel kunnen zij aantonen dat zij in de afgelopen tien jaar tenminste vijf jaar ervaring hebben verworven
Pagina 16 van 37 Copyright Belgisch S taatsblad 18-04-2023
door het uitvoeren van werkzaamheden op een tijdelijke of mobiele bouwplaats.
```

### royal-decree-2001-01-25 p-c991d05c6ff8dd53b9f60246 (cited by lk-79448326-cb1b-4a88-9693-aeafd60330cd)

```text
§ 3. De in § 1 bedoelde opleiding wordt aan de werknemer verstrekt, indien mogelijk vooraleer de
werkzaamheden op de tijdelijke of mobiele bouwplaats aan te vatten, en in elk geval, binnen een termijn van één
maand nadat deze werknemer de werkzaamheden heeft aangevat.
De basisveiligheidsopleiding wordt op regelmatige tijdstippen herhaald, tenzij de werkgever kan aantonen dat de
kennis van de werknemers actueel blijft, door middel van regelmatige of continue opleiding en
informatieverstrekking, en door praktijkervaring.
```

### royal-decree-2001-01-25 p-7d9f59110285e28a51b491d7 (cited by lk-79448326-cb1b-4a88-9693-aeafd60330cd)

```text
§ 4. In elk geval zorgt de werkgever ervoor dat de werknemers, voorafgaand aan de tewerkstelling op de
bouwplaats, de nodige informatie over de risico's en preventiemaatregelen verbonden aan het werken op een
tijdelijke of mobiele bouwplaats hebben ontvangen en kan hij aantonen dat de werknemers deze informatie wel
degelijk hebben ontvangen en begrepen.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-17981b81b30bf843149fd866 (context by lk-79448326-cb1b-4a88-9693-aeafd60330cd)

```text
Art. 50ter. [1 De bepaling van artikel 50bis doet geen afbreuk aan de strengere regels of praktijken die van
toepassing zijn:
1° in een bepaalde sector of onderneming;
2° op de werknemers van een opdrachtgever die werkzaamheden verrichten op een tijdelijke of mobiele
bouwplaats die zich bevindt in de inrichting van de opdrachtgever.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2023-04-07 p-e85d29c6509aec8fa7b764b2 (context by lk-79448326-cb1b-4a88-9693-aeafd60330cd)

```text
Tekst
```

### royal-decree-2023-04-07 p-38bab1a3964dfea31305d6ef (cited by lk-79448326-cb1b-4a88-9693-aeafd60330cd)

```text
Artikel 1. - In het koninklijk besluit van 25 januari 2001 betreffende de tijdelijke of mobiele bouwplaatsen worden de artikelen 50bis tot 50septies ingevoegd, luidende:
"Art. 50bis. � 1. Om op een tijdelijke of mobiele bouwplaats werkzaamheden uit te voeren met betrekking tot het realiseren van het bouwwerk, is elke aannemer ertoe gehouden aan zijn werknemers een basisveiligheidsopleiding met betrekking tot tijdelijke of mobiele bouwplaatsen te verstrekken.
Deze basisveiligheidsopleiding heeft tot doel de werknemers bewust te maken van de risico's die aanwezig kunnen zijn op een tijdelijke of mobiele bouwplaats, ongeacht of deze risico's voortvloeien uit hun eigen activiteiten of uit de activiteiten van andere aannemers die aanwezig zijn of zullen zijn op de bouwplaats.
Zonder afbreuk te doen aan de eventuele wettelijke verplichting tot het volgen van een specifieke opleiding, beoogt deze basisveiligheidsopleiding ten minste de volgende doelstellingen:
1� beschikken over een basiskennis van de rol en de taken van de actoren betrokken bij tijdelijke of mobiele bouwplaatsen;
2� beschikken over een basiskennis betreffende de organisatie van een effici�nte samenwerking op een tijdelijke of mobiele bouwplaats, met het oog op de veiligheid en gezondheid op de bouwplaats en het welzijn op het werk;
3� beschikken over een basiskennis van de algemene preventiebeginselen bedoeld in artikel 5 van de wet;
4� kennis hebben van de toepassing van de passende preventiemaatregelen;
5� inzicht hebben in en toepassen van veilig en gezond gedrag op een tijdelijke of mobiele bouwplaats.
De aannemer moet op elk ogenblik kunnen aantonen dat de basisveiligheidsopleiding die zijn werknemers hebben gevolgd, beantwoordt aan de in het derde lid beoogde doelstellingen.
Deze opleiding heeft een totale duur van tenminste acht uur.
� 2. De werknemers die werkzaamheden uitvoeren op een tijdelijke of mobiele bouwplaats worden vermoed te beschikken over de in dit artikel bedoelde basisveiligheidsopleiding, indien ��n van de volgende voorwaarden is vervuld:
1� ofwel beschikken zij over een attest waaruit blijkt dat zij de kennis bedoeld in � 1 hebben verworven door het volgen van een andere opleiding;
2� ofwel kunnen zij aantonen dat zij in de afgelopen tien jaar tenminste vijf jaar ervaring hebben verworven door het uitvoeren van werkzaamheden op een tijdelijke of mobiele bouwplaats.
� 3. De in � 1 bedoelde opleiding wordt aan de werknemer verstrekt, indien mogelijk vooraleer de werkzaamheden op de tijdelijke of mobiele bouwplaats aan te vatten, en in elk geval, binnen een termijn van ��n maand nadat deze werknemer de werkzaamheden heeft aangevat.
De basisveiligheidsopleiding wordt op regelmatige tijdstippen herhaald, tenzij de werkgever kan aantonen dat de kennis van de werknemers actueel blijft, door middel van regelmatige of continue opleiding en informatieverstrekking, en door praktijkervaring.
� 4. In elk geval zorgt de werkgever ervoor dat de werknemers, voorafgaand aan de tewerkstelling op de bouwplaats, de nodige informatie over de risico's en preventiemaatregelen verbonden aan het werken op een tijdelijke of mobiele bouwplaats hebben ontvangen en kan hij aantonen dat de werknemers deze informatie wel degelijk hebben ontvangen en begrepen.
```

### royal-decree-2023-04-07 p-bd5a6c84f64cf9fc0b196f58 (context by lk-79448326-cb1b-4a88-9693-aeafd60330cd)

```text
Art. 50ter. De bepaling van artikel 50bis doet geen afbreuk aan de strengere regels of praktijken die van toepassing zijn:
1� in een bepaalde sector of onderneming;
2� op de werknemers van een opdrachtgever die werkzaamheden verrichten op een tijdelijke of mobiele bouwplaats die zich bevindt in de inrichting van de opdrachtgever.
```

### royal-decree-2023-04-07 p-b1e84b8714e043461d9307fc (context by lk-79448326-cb1b-4a88-9693-aeafd60330cd)

```text
Art. 2. - In bijlage I, deel A, afdeling III Niet limitatieve lijst van de preventieregels en -maatregelen bedoeld in afdeling I, eerste lid, 3�, a., bij hetzelfde besluit worden de volgende wijzigingen aangebracht:
1� In punt 7� worden de woorden "evenals de algemene regels betreffende het verspreiden van informatie, instructies en bevelen aan deze personen" vervangen door de woorden "evenals de algemene regels betreffende de verbale en non-verbale communicatie op de bouwplaats en de algemene regels inzake het toezicht op de tenuitvoerlegging ervan, inzonderheid, met het oog op:
a) het verspreiden van informatie, instructies en bevelen aan deze personen, zodat deze te allen tijde begrepen worden en daadwerkelijk kunnen worden toegepast;
b) de mogelijkheid voor deze personen om zich door middel van geschikte communicatiemiddelen verstaanbaar te maken;
c) het maken van praktische afspraken over de communicatie en verstaanbaarheid, wanneer deze personen zich in een meertalige omgeving bevinden."
2� In punt 8� worden de woorden "evenals deze betreffende de informatie van de werknemers en het verspreiden van de instructies die voor hen bestemd zijn" vervangen door de woorden "evenals algemene regels betreffende de verbale en non-verbale communicatie op de bouwplaats, inzonderheid met het oog op:
a) het verspreiden van informatie, instructies en bevelen aan de werknemers, zodat deze te allen tijde begrepen worden en daadwerkelijk kunnen worden toegepast;
b) de mogelijkheid voor deze werknemers om zich door middel van geschikte communicatiemiddelen verstaanbaar te maken;
c) het maken van praktische afspraken over de communicatie en verstaanbaarheid, wanneer deze werknemers zich in een meertalige omgeving bevinden."
```

### royal-decree-2023-04-07 p-6fe996fac710615354b96193 (cited by lk-79448326-cb1b-4a88-9693-aeafd60330cd)

```text
Art. 3. - Dit besluit treedt in werking op 15 april 2023.
Zonder afbreuk te doen aan de toepassing van de bepaling van artikel 50bis, � 2 van het koninklijk besluit van 25 januari 2001 betreffende de tijdelijke of mobiele bouwplaatsen, dienen de personen die op 15 april 2023 reeds werkzaam zijn op tijdelijke of mobiele bouwplaatsen de basisveiligheidsopleiding te hebben gevolgd uiterlijk op 15 april 2024.
```

### royal-decree-2023-04-07 p-070ee5fd3b249d801c1a803e (context by lk-79448326-cb1b-4a88-9693-aeafd60330cd)

```text
Art. 4. - De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
```

### royal-decree-2001-01-25 p-33cb258f1f8e074dfe7b2d65 (cited by lk-79448326-cb1b-4a88-9693-aeafd60330cd)

```text
Art. 50quater. [1 De aannemers zorgen ervoor dat de basisveiligheidsopleiding wordt gevolgd bij organisatoren
die een kwaliteitsborgingssysteem toepassen.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-b2a40388aa5d26d62593c74e (cited by lk-79448326-cb1b-4a88-9693-aeafd60330cd)

```text
Art. 50quinquies. [1 De inhoud en de nadere regels betreffende de in artikel 50bis bedoelde
basisveiligheidsopleiding kunnen vastgesteld worden in een collectieve arbeidsovereenkomst die gesloten wordt
in elk paritair comité dat bevoegd is voor de werkgevers en werknemers die activiteiten uitvoeren op de
bouwplaats, waardoor zij vallen onder het ressort van dat paritair comité.
Zonder afbreuk te doen aan de bepaling van artikel 50bis, § 2, kan de in het eerste lid bedoelde collectieve
arbeidsovereenkomst de voorwaarden bepalen waaronder werknemers kunnen worden vrijgesteld van het
volgen van de basisveiligheidsopleiding, voor zover deze werknemers kunnen aantonen dat zij de door de
basisveiligheidsopleiding bedoelde kennis en vaardigheden op een andere wijze hebben verworven.
Indien de in het eerste lid bedoelde paritaire comités beschikken over een sectorale vormingsinstelling, kan
deze instelling belast worden met het organiseren en geven van deze basisveiligheidsopleiding
De vormingsinstellingen bedoeld in het derde lid zijn verplicht om ook zelfstandigen toe te laten tot de
basisveiligheidsopleiding die zij verstrekken.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-b9ec8569322046c04afae798 (context by lk-79448326-cb1b-4a88-9693-aeafd60330cd)

```text
Art. 50sexies. [1 Teneinde hun eigen welzijn op het werk alsook dat van de andere op de tijdelijke of mobiele
bouwplaats aanwezige personen te vrijwaren, volgen de zelfstandigen en de werkgevers, die zelf een
beroepsactiviteit op de bouwplaats uitoefenen, eveneens de in artikel 50bis bedoelde basisveiligheidsopleiding en
kunnen zij op elk ogenblik aantonen dat de door hen gevolgde opleiding beantwoordt aan de in artikel 50bis, § 1,
derde lid, beoogde doelstellingen.
De vermoedens bedoeld in artikel 50bis, § 2 zijn eveneens van toepassing op de zelfstandigen.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-7aa60028a47ea8f1f503c0e7 (cited by lk-79448326-cb1b-4a88-9693-aeafd60330cd)

```text
Art. 50septies. [1 De verplichtingen met betrekking tot de basisveiligheidsopleiding bedoeld in artikel 50bis, § 1
tot § 3 en artikel 50sexies zijn niet van toepassing op de volgende personen die kunnen aantonen dat er wordt
voldaan aan vergelijkbare voorwaarden inzake de basisveiligheidsopleiding voor veilig en gezond werken op
tijdelijke of mobiele bouwplaatsen vastgesteld in een andere lidstaat van de Europese Unie:
1° de werkgevers die gevestigd zijn in een andere lidstaat van de Europese Unie ten aanzien van hun
werknemers;
2° de werkgevers die gevestigd zijn in een andere lidstaat van de Europese Unie en die zelf een
beroepsactiviteit op de bouwplaats uitoefenen;
3° de zelfstandigen die gevestigd zijn in een andere lidstaat van de Europese Unie.
Indien werkgevers die zelf een beroepsactiviteit op de bouwplaats uitoefenen, werknemers van werkgevers of
zelfstandigen die gevestigd zijn in een andere lidstaat van de Europese Unie er voor kiezen, geheel of gedeeltelijk,
Pagina 17 van 37 Copyright Belgisch S taatsblad 18-04-2023
een basisveiligheidsopleiding te volgen die georganiseerd wordt door een in artikel 50quinquies, derde lid
bedoelde vormingsinstelling worden zij bij de toepassing van de bepalingen vastgesteld in een collectieve
arbeidsovereenkomst, zoals bedoeld in artikel 50quinquies, op dezelfde wijze behandeld als de Belgische
werkgever, werknemers en zelfstandigen.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-690f0c25662182ebc683aafa (context by lk-79448326-cb1b-4a88-9693-aeafd60330cd)

```text
Art. 51. In geval van gelijktijdige of achtereenvolgende aanwezigheid op eenzelfde bouwplaats van minstens
twee aannemers, met inbegrip van de zelfstandigen, moeten deze samenwerken bij de uitvoering van de
maatregelen inzake het welzijn van de werknemers bij de uitvoering van hun werk.
Rekening houdend met de aard van de activiteiten, coördineren de aannemers hun optreden met het oog op de
voorkoming van en de bescherming tegen beroepsrisico's.
Wanneer het gaat om werkgevers moeten deze hun respectievelijke werknemers en hun vertegenwoordigers
over deze risico's en de preventiemaatregelen inlichten.
```

### public-procurement-act-2016 p-2b9cdc842c16c8eee9f2de68 (context by lk-84cae946-c9b8-42c1-9ded-911c2b0151e8, lk-d8754177-9107-4a75-923f-1a5f9580bb7b)

```text
Art. 67. § 1. Tenzij in het geval waarbij de kandidaat of inschrijver, overeenkomstig artikel 70, aantoont toereikende maatregelen te hebben genomen om zijn betrouwbaarheid aan te tonen sluit de aanbestedende overheid een kandidaat of inschrijver van deelname aan de plaatsingsprocedure uit, in welk stadium van de procedure ook, wanneer zij heeft vastgesteld of anderszins ervan op de hoogte is dat deze kandidaat of inschrijver door een rechterlijke beslissing met kracht van gewijsde veroordeeld is om een van de volgende misdrijven :
1° deelneming aan een criminele organisatie;
2° omkoping;
3° fraude;
4° terroristische misdrijven of strafbare feiten in verband met terroristische activiteiten, dan wel uitlokking van, medeplichtigheid aan of poging tot het plegen van een dergelijk misdrijf of strafbaar feit;
5° witwassen van geld en financiering van terrorisme;
6° kinderarbeid en andere vormen van mensenhandel;
7° het tewerkstellen van illegaal verblijvende onderdanen van derde landen.
De Koning kan de in het eerste lid bedoelde misdrijven nader omschrijven.
In afwijking van het eerste lid, sluit de aanbestedende overheid zelfs bij afwezigheid van een in kracht van gewijsde gegane veroordeling, de kandidaat of inschrijver die als werkgever illegaal verblijvende onderdanen van derde landen heeft tewerkgesteld uit, van zodra deze inbreuk is vastgesteld door een administratieve of rechterlijke beslissing, met inbegrip van een in uitvoering van artikel 49/2 van het Sociaal Strafwetboek opgestelde schriftelijke kennisgeving. Deze afwijking doet geen afbreuk aan de in artikel 70 bedoelde mogelijkheid voor de kandidaat of inschrijver om desgevallend corrigerende maatregelen in te roepen.
In afwijking van het eerste lid kan de aanbestedende overheid aangeven dat, bij wijze van uitzondering, een afwijking op de verplichte uitsluiting kan toegestaan worden om dwingende redenen van algemeen belang.
De verplichting tot uitsluiting van de kandidaat of inschrijver is ook van toepassing wanneer de bij onherroepelijk vonnis veroordeelde persoon lid is van het bestuurs-, leidinggevend of toezichthoudend orgaan van deze kandidaat of inschrijver of daarin vertegenwoordigings-, beslissings- of controlebevoegdheid heeft. In het geval het een in het derde lid bedoelde inbreuk betreft en bij gebrek aan het voormelde onherroepelijk vonnis, is dezelfde verplichting tot uitsluiting van toepassing, wanneer de betrokken persoon in een administratieve of rechterlijke beslissing staat aangeduid als zijnde een persoon bij wie een inbreuk is vastgesteld op het vlak van het tewerkstellen van illegaal verblijvende onderdanen van derde landen en lid is van het bestuurs-, leidinggevend of toezichthoudend orgaan van de kandidaat of inschrijver of daarin vertegenwoordigings-, beslissings- of controlebevoegdheid heeft.
Voor de opdrachten waarvan het geraamde bedrag lager is dan de drempels voor de Europese bekendmaking, zijn de aanbestedende overheden, in afwijking van het vijfde lid, echter niet verplicht het ontbreken van de in dit artikel bedoelde uitsluitingsgronden na te gaan in hoofde van de in het voormelde lid bedoelde personen.
§ 2. De in de paragraaf 1, eerste lid, 1° tot 6°, bedoelde uitsluitingen van deelname aan overheidsopdrachten gelden slechts voor een periode van vijf jaar vanaf de datum van de veroordeling.
De in de paragraaf 1, eerste lid, onder 7°, bedoelde uitsluiting van deelname aan overheidsopdrachten, geldt slechts voor een periode van vijf jaar, vanaf de beëindiging van de inbreuk.
Wanneer zij zich in een geval van verplichte uitsluiting bevinden op de dag die volgt op de uiterste datum voor de indiening van de aanvragen tot deelneming dan wel de indiening van de offertes, mogen de ondernemers niet deelnemen aan de overheidsopdracht, behalve wanneer zij overeenkomstig artikel 70 bewijzen dat zij voldoende corrigerende maatregelen hebben genomen om hun betrouwbaarheid aan te tonen ondanks de toepasselijke uitsluitingsgrond en behoudens het in de paragraaf 1, vierde lid, bedoelde geval.
Uitsluitingsgrond in verband met fiscale en sociale schulden
```

### public-procurement-act-2016 p-fd92ecc085d585d5e7f887f6 (cited by lk-84cae946-c9b8-42c1-9ded-911c2b0151e8, lk-d8754177-9107-4a75-923f-1a5f9580bb7b)

```text
Art. 68. § 1. Behalve om dwingende redenen van algemeen belang en behoudens het in paragraaf 3 vermelde geval, sluit de aanbestedende overheid een kandidaat of inschrijver van deelname aan de plaatsingsprocedure uit, in welk stadium van de procedure ook, wanneer de kandidaat of inschrijver niet blijkt te voldoen aan zijn verplichtingen tot betaling van belastingen enerzijds of socialezekerheidsbijdragen anderzijds, tenzij :
1° wanneer het onbetaald gebleven bedrag het door de Koning te bepalen bedrag niet overschrijdt; of
2° wanneer de kandidaat of inschrijver kan aantonen dat hij op een aanbestedende overheid of op een overheidsbedrijf, één of meer schuldvorderingen bezit die zeker, opeisbaar en vrij van elke verbintenis tegenover derden zijn. Deze schuldvorderingen moeten ten minste gelijk zijn aan de achterstallige afbetaling van de fiscale dan wel de sociale schulden verminderd met het door de Koning in uitvoering van de bepaling onder 1° bedoelde drempelbedrag.
Indien de aanbestedende overheid vaststelt dat de fiscale dan wel sociale schulden het in het eerste lid, onder 1°, vermelde bedrag overschrijden, vraagt ze de kandidaat of inschrijver of deze zich in een in het eerste lid, onder 2°, bedoelde situatie bevindt.
De aanbestedende overheid geeft elke ondernemer echter de kans om zich in de loop van de plaatsingsprocedure in regel te stellen ten opzichte van de sociale en fiscale verplichtingen nadat ze een eerste maal heeft vastgesteld dat de kandidaat of inschrijver op dit vlak niet voldeed aan de eisen. Ze stelt de ondernemer hiervan in kennis. Vanaf deze kennisgeving geeft de aanbestedende overheid de ondernemer een termijn van vijf werkdagen om het bewijs te geven van zijn regularisatie. Van deze regularisatie kan slechts éénmalig gebruik gemaakt worden. Deze termijn gaat in de dag die volgt op de kennisgeving. Voor de berekening van deze termijn is verordening nr. 1182/71 van de Raad van 3 juni 1971 houdende vaststelling van de regels die van toepassing zijn op termijnen, data en aanvangs- en vervaltijden, niet van toepassing.
§ 2. De Koning bepaalt de in aanmerking te nemen fiscale dan wel sociale schulden, alsook de ter zake geldende nadere regels.
§ 3. Dit artikel is niet langer van toepassing indien de kandidaat of inschrijver zijn verplichtingen is nagekomen door de verschuldigde belastingen of socialezekerheidsbijdragen, met inbegrip van lopende rente of boeten, indien toepasselijk, te betalen of een bindende regeling tot betaling daarvan aan te gaan, voor zover deze betaling of het sluiten van de bindende regeling heeft plaatsgevonden vóór het indienen van een aanvraag tot deelneming, of, in openbare procedures, de termijn voor het indienen van offertes.
Facultatieve uitsluitingsgronden
```

### public-procurement-act-2016 p-e2bad6f675c139df59307d7e (context by lk-84cae946-c9b8-42c1-9ded-911c2b0151e8, lk-c3a2db6e-4a5c-4610-97d6-057bd3843d7a, lk-d8754177-9107-4a75-923f-1a5f9580bb7b)

```text
Art. 69.Tenzij in het geval waarbij de kandidaat of inschrijver, overeenkomstig artikel 70, aantoont toereikende maatregelen te hebben genomen om zijn betrouwbaarheid aan te tonen, kan de aanbestedende overheid, in elk stadium van de plaatsingsprocedure, een kandidaat of inschrijver van deelname aan deze procedure uitsluiten, in de volgende gevallen :
1° indien de aanbestedende overheid met elk passend middel aantoont dat de kandidaat of inschrijver de in artikel 7 genoemde toepasselijke verplichtingen op het vlak van het milieu-, sociaal en arbeidsrecht, heeft geschonden;
2° wanneer de kandidaat of inschrijver in staat van faillissement of van vereffening verkeert, zijn werkzaamheden heeft gestaakt, een gerechtelijke reorganisatie ondergaat, of aangifte heeft gedaan van zijn faillissement, voor hem een procedure van vereffening of gerechtelijke reorganisatie aanhangig is, of hij in een vergelijkbare toestand verkeert ingevolge een soortgelijke procedure die bestaat in andere nationale reglementeringen;
3° wanneer de aanbestedende overheid kan aantonen, met elk passend middel, dat de kandidaat of inschrijver in de uitoefening van zijn beroep een ernstige fout heeft begaan, waardoor zijn integriteit in twijfel kan worden getrokken;
4° wanneer de aanbestedende overheid over voldoende plausibele aanwijzingen beschikt om te besluiten dat de kandidaat of inschrijver handelingen zou hebben gesteld, overeenkomsten zou hebben gesloten of afspraken zou hebben gemaakt, die gericht zijn op vervalsing van de mededinging in de zin van artikel 5, lid 2;
5° wanneer een belangenconflict in de zin van artikel 6 niet effectief kan worden verholpen met andere minder ingrijpende maatregelen;
6° wanneer zich wegens de eerdere betrokkenheid van de kandidaat of inschrijver bij de voorbereiding van de plaatsingsprocedure een vervalsing van de mededinging als bedoeld in artikel 52 heeft voorgedaan die niet met minder ingrijpende maatregelen kan worden verholpen;
7° wanneer de kandidaat of inschrijver blijk heeft gegeven van aanzienlijke of voortdurende tekortkomingen bij de uitvoering van een wezenlijk voorschrift tijdens een eerdere overheidsopdracht, een eerdere opdracht met een aanbesteder of een eerdere concessieovereenkomst en dit geleid heeft tot het nemen van ambtshalve maatregelen, schadevergoedingen of andere vergelijkbare sancties;
8° wanneer de kandidaat of inschrijver zich in ernstige mate schuldig heeft gemaakt aan valse verklaringen bij het verstrekken van de informatie die nodig is voor de controle op het ontbreken van uitsluitingsgronden of de naleving van de selectiecriteria, of hij informatie heeft achtergehouden, of niet in staat was de ondersteunende documenten die vereist zijn krachtens artikel 73 of artikel 74 over te leggen; of
9° wanneer de kandidaat of inschrijver heeft getracht om het besluitvormingsproces van de aanbestedende overheid onrechtmatig te beïnvloeden, om vertrouwelijke informatie te verkrijgen die hem onrechtmatige voordelen in de plaatsingsprocedure kan bezorgen, of om verwijtbaar misleidende informatie te verstrekken die een belangrijke invloed kan hebben op beslissingen inzake uitsluiting, selectie en gunning.
De in het eerste lid bedoelde uitsluitingen van deelname aan overheidsopdrachten gelden slechts voor een periode van drie jaar vanaf de datum van de betrokken gebeurtenis of, wanneer het een voortdurende inbreuk betreft, vanaf de beëindiging van de inbreuk.
[1 Indien de gedraging die valt onder de in het eerste lid, 1°, 3°, 4°, 8° of 9°, bedoelde uitsluitingsgrond echter bestraft werd door middel van een besluit van een bevoegde administratieve of gerechtelijke autoriteit houdende vaststelling van een inbreuk op een rechtsregel, in het kader van een door het Unierecht of het nationale recht geregelde procedure wordt, de termijn van drie jaar bedoeld in het tweede lid berekend vanaf de datum van dit besluit. De aanbestedende overheid kan echter een beslissing tot uitsluiting nemen voorafgaand aan de beslissing van de bevoegde autoriteit, voor zover alle voorwaarden daartoe vervuld zijn, met inbegrip van de voorwaarde omtrent de berekening van de in het tweede lid bedoelde termijn van drie jaar.]1
Behoudens andersluidende bepaling in de opdrachtdocumenten, is de aanbestedende overheid niet gehouden tot nazicht van de facultatieve uitsluitingsgronden in hoofde van de personen die lid zijn van het bestuurs-, leidinggevend of toezichthoudend orgaan van de kandidaat of inschrijver of daarin vertegenwoordigings-, beslissings- of controlebevoegdheid hebben.
----------
(1)<W 2022-05-18/03, art. 6, 003; Inwerkingtreding : 31-05-2022>
Corrigerende maatregelen
```

### public-procurement-act-2016 p-83af246847663cbd56876e01 (context by lk-84cae946-c9b8-42c1-9ded-911c2b0151e8, lk-c3a2db6e-4a5c-4610-97d6-057bd3843d7a, lk-d8754177-9107-4a75-923f-1a5f9580bb7b)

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

### public-procurement-act-2016 p-a87745043ee071a5a07da9ba (cited by lk-84cae946-c9b8-42c1-9ded-911c2b0151e8, lk-c3a2db6e-4a5c-4610-97d6-057bd3843d7a, lk-d8754177-9107-4a75-923f-1a5f9580bb7b)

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

### public-procurement-act-2016 p-199e7ee7728e013c1e9386d0 (context by lk-84cae946-c9b8-42c1-9ded-911c2b0151e8, lk-c3a2db6e-4a5c-4610-97d6-057bd3843d7a, lk-d8754177-9107-4a75-923f-1a5f9580bb7b)

```text
Art. 93. De aanbestedende entiteiten bedoeld in artikel 2, 4°, zijn onderworpen aan de toepassing van deze titel, indien ze één van de in de artikelen 96 tot 102 bedoelde activiteiten uitoefenen.
Een niet-limitatieve lijst van de overheidsbedrijven wordt opgesteld door de Koning.
Toepassingsgebied in functie van de geraamde waarde van de opdracht
```

### recovery-code-art-55 p-09cd636441a49a7fcd17daae (cited by lk-9de34325-7eaf-4a0b-8af3-506b18cb2e9f, lk-ad315efe-6d5d-4c45-8f11-c0b0ccc73672)

```text
Art. 55 treedt in werking op 01.01.2020 (art. 2 en 139, 1ste lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)
[De Koning kan voor iedere categorie van schuldvordering een vroegere datum van inwerkingtreding bepalen (art. 139, 2de lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)]
```

### recovery-code-art-55 p-0092b24d6492a5a0f04cfbbd (cited by lk-9de34325-7eaf-4a0b-8af3-506b18cb2e9f, lk-ad315efe-6d5d-4c45-8f11-c0b0ccc73672)

```text
§ 1. De opdrachtgever die voor de in artikel 53, eerste lid, 1°, vermelde werken, een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, is verplicht bij die betaling 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde, in te houden en te storten aan de door de Koning aangewezen ambtenaar volgens de door Hem bepaalde modaliteiten.
```

### recovery-code-art-55 p-0efd8e5d3aecc5d521db4e14 (cited by lk-9de34325-7eaf-4a0b-8af3-506b18cb2e9f, lk-ad315efe-6d5d-4c45-8f11-c0b0ccc73672)

```text
§ 2. De aannemer die voor de in artikel 53, eerste lid, 1°, vermelde werken, een deel of het geheel van de prijs betaalt aan een onderaannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, is verplicht bij die betaling 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde, in te houden en te storten aan de door de Koning aangewezen ambtenaar volgens de door Hem bepaalde modaliteiten.
```

### recovery-code-art-55 p-ca666b97bb201a4a20e8cb9b (cited by lk-9de34325-7eaf-4a0b-8af3-506b18cb2e9f, lk-ad315efe-6d5d-4c45-8f11-c0b0ccc73672)

```text
§ 3. De in dit artikel bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling.
```

### recovery-code-art-55 p-bb3b7b39b51fa15c5cb201df (cited by lk-9de34325-7eaf-4a0b-8af3-506b18cb2e9f, lk-ad315efe-6d5d-4c45-8f11-c0b0ccc73672)

```text
§ 4. Wanneer de in de paragrafen 1 en 2 bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs van de werken aan een aannemer of onderaannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, wordt de in artikel 54, §§ 1 en 2, bedoelde hoofdelijke aansprakelijkheid niet toegepast.
Wanneer de in paragrafen 1 en 2 bedoelde inhouding en storting niet correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs van de werken aan een aannemer of onderaannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, worden bij de toepassing van de in artikel 54, §§ 1 en 2, bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld.
```

### recovery-code-art-53 p-8bce7cf4f3abf43d13f95723 (cited by lk-9de34325-7eaf-4a0b-8af3-506b18cb2e9f)

```text
a) eenieder die zich er toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten uitvoeren;
b) iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
c) wanneer de Koning gebruik heeft gemaakt van de delegatie die hem is gegeven in het derde lid, de aannemer die gelijkgesteld wordt met de opdrachtgever.
4° ‘onderaannemer’: eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen;
5° ‘fiscale en niet-fiscale schulden’:
a) de sommen verschuldigd uit hoofde van fiscale en niet-fiscale schuldvorderingen, met inbegrip van de niet-betaalde bedragen in het kader van de hoofdelijke aansprakelijkheid bedoeld in artikel 54;
b) de sommen verschuldigd uit hoofde van buitenlandse fiscale schuldvorderingen waarvoor invorderingsbijstand is gevraagd in het kader van internationale en communautaire rechtsinstrumenten.
De sommen waarvoor een correct nageleefd afbetalingsplan bestaat en de schulden in de opschorting tijdens de periode van opschorting die wordt bedoeld in het Wetboek van economisch recht, boek XX, titel V, met betrekking tot de gerechtelijke reorganisatie, worden niet beschouwd als schulden in de zin van de artikelen 54 tot 59.
De Koning kan, voor de in het eerste lid, 1°, b, bedoelde activiteiten of werkzaamheden, na het eenparig advies van de bevoegde paritaire comités of subcomités, de aannemer gelijkstellen met de opdrachtgever. In dat geval neemt de aannemer alle rechten en verplichtingen van de opdrachtgever bedoeld in de artikelen 54 tot 59 over.
```

### recovery-code-art-55 p-1674d3dee3407de61808d70b (context by lk-9de34325-7eaf-4a0b-8af3-506b18cb2e9f, lk-ad315efe-6d5d-4c45-8f11-c0b0ccc73672)

```text
Artikel 55, Wetboek Invordering
```

### royal-decree-2007-12-27 p-247e9e1eca6f3df6fc129252 (context by lk-a256f07f-419a-49f2-85e4-27c0093d0a9b)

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

### royal-decree-2007-12-27 p-2846003fe10ab52a8ea7e457 (cited by lk-a256f07f-419a-49f2-85e4-27c0093d0a9b)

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

### royal-decree-2007-12-27 p-51f7cd8e1176127c7ea6cd78 (context by lk-a256f07f-419a-49f2-85e4-27c0093d0a9b)

```text
Art. 32. In afwijking van artikel 3, § 1, en § 2, tweede lid, moeten de aannemers de aanvragen tot registratie
rechtstreeks bij de bevoegde registratiecommissie of bij de centrale registratiecommissie indienen tot en met de
laatste dag van het trimester binnen hetwelk het in die bepaling vermelde centraal informaticaplatform
operationeel is geworden.
```

### social-security-act-1969 p-d256381376ae461ceb970f84 (context by lk-a256f07f-419a-49f2-85e4-27c0093d0a9b)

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

### social-security-act-1969 p-424476065e5497d5fae724d0 (cited by lk-a256f07f-419a-49f2-85e4-27c0093d0a9b)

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

### social-security-act-1969 p-1cb965b4c927929995ec5798 (context by lk-a256f07f-419a-49f2-85e4-27c0093d0a9b)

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

### social-security-act-1969 p-932230bae82cddc3a1f7442d (context by lk-a256f07f-419a-49f2-85e4-27c0093d0a9b)

```text
§ 5. [9 De]9 opdrachtgever die de in § 4, eerste lid, bedoelde storting niet verricht heeft, [9 is,]9 benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag.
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
b) iedere aannemer [15 , met uitzondering van de Staat, de federale instellingen van openbaar nut, de Gewesten, de Gemeenschappen, de provincies, de gemeenten, de openbare instellingen van sociale zekerheid en andere publiekrechtelijke rechtspersonen die geen enkele economische activiteit uitoefenen,]15 die de in § 1, 1°, a), bedoelde werken voor eigen rekening uitvoert [15 , met uitzondering van de activiteiten van reiniging en/of onderhoud in de zin van artikel 1, § 1, zesde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comités en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat zijn in de zin van artikel 19, § 2, 2°, derde lid, van het Wetboek van de belasting over de toegevoegde waarde]15;
c) voor de werken bedoeld in § 1, 1°, b), de persoon die een voorafgaande aangifte moet doen met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.]7
De voormelde Rijksdienst stelt een elektronische kopie van de ontvangen meldingen ter beschikking van de bevoegde diensten van de Federale overheidsdienst Financiën.
Deze meldingen worden ter beschikking gesteld van de inspectiediensten, bedoeld in [2 artikel 16, 1°, van het Sociaal Strafwetboek]2, die er om vragen.
[16 § 7/1. De verwerking van gegevens, bedoeld in § 7, waarvoor de Rijksdienst voor sociale zekerheid de verantwoordelijke is, heeft als voorwerp de identificatiegegevens van de opdrachtgevers, aannemers en onderaannemers, de aard van de uitgevoerde werken evenals de gegevens van de plaats waar deze werken worden uitgevoerd.
De gegevens moeten worden verzameld en verwerkt voor de verschillende doeleinden die in dit artikel worden beschreven.
Zij worden gedurende ten hoogste drie jaar bewaard, hetzij na voltooiing van de werkzaamheden, hetzij na beëindiging van de gerechtelijke procedure die is ingeleid wegens niet-nakoming van de diverse verplichtingen van dit artikel, hetzij na invordering van de verschuldigde bedragen uit hoofde van paragraaf 8.]16
```

### social-security-act-1969 p-af1069c8c6ad47cdba6ebd46 (cited by lk-a256f07f-419a-49f2-85e4-27c0093d0a9b)

```text
§ 8. De aannemer of diegene die met hem wordt gelijkgesteld, die zich niet schikt naar de verplichtingen van § 7, eerste lid, is aan voormelde Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die niet aan de Rijksdienst werden gemeld. De som die bij de aannemer gevorderd wordt, wordt verminderd met het bedrag dat daadwerkelijk werd betaald aan de Rijksdienst door de onderaannemer met toepassing van de bepaling van het hierna volgende lid.
De onderaannemer die zich niet schikt naar de bepalingen van § 7, tweede lid, is aan de Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die hij heeft toevertrouwd aan zijn onderaannemer of aan zijn onderaannemers.
[1 ...]1
§ 9. [7 De Koning kan de toepassing van de §§ 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor geen beroep is gedaan op een onderaannemer. [14 De mogelijke beperking van toepassing van § 7, geldt niet voor onderhouds- en/of reinigingsactiviteiten.]14
De Koning kan eveneens de toepassing van de §§ 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor er beroep is gedaan op één enkele onderaannemer. [14 De mogelijke beperking van toepassing van § 7, geldt niet voor onderhouds- en/of reinigingsactiviteiten.]14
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
```

### social-security-act-1969 p-2cb6eaeb3ed75a7ea7fd01ac (context by lk-a256f07f-419a-49f2-85e4-27c0093d0a9b)

```text
(11)<W 2018-12-21/49, art. 45, 072; Inwerkingtreding : 01-04-2019>
(12)<W 2019-04-13/09, art. 125, 075; Inwerkingtreding : 01-01-2020>
(13)<W 2022-02-28/04, art. 20, 081; Inwerkingtreding : 12-11-2020>
(14)<W 2022-12-26/01, art. 49, 088; Inwerkingtreding : onbepaald >
(15)<W 2024-05-15/19, art. 205, 092; Inwerkingtreding : 01-04-2022>
(16)<W 2024-05-15/19, art. 203, 092; Inwerkingtreding : 01-01-2027>
```

### recovery-code-art-55 p-2bba2ae34f1f7d38f95a79c2 (context by lk-ad315efe-6d5d-4c45-8f11-c0b0ccc73672)

```text
§ 5. Teneinde het bestaan van fiscale en niet-fiscale schulden in hoofde van de medecontractant te kunnen vaststellen, stelt de Federale Overheidsdienst Financiën een gegevensbank ter beschikking van het publiek die bewijskracht heeft voor de toepassing van de artikelen 54 en 55.
Wanneer de opdrachtgever of aannemer met behulp van die gegevensbank vaststelt dat hij de in de paragrafen 1 en 2 vermelde inhoudingen moet doen, en wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7.143 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft. Dit attest houdt rekening met de schuld op de dag waarop het is opgesteld. De Koning bepaalt de geldigheidstermijn van dit attest. Indien zijn medecontractant bevestigt dat de fiscale en niet-fiscale schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het attest niet binnen de maand na de aanvraag overlegt, is de opdrachtgever of de aannemer ertoe gehouden 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde, in te houden en te storten.
```

### various-fiscal-provisions-act-2026-02-10 p-7539e7e53cab928dfeafc9c6 (context by lk-ad315efe-6d5d-4c45-8f11-c0b0ccc73672)

```text
Art. 34. In artikel 1, vijfde lid, van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen, gewijzigd bij de wet van 12 maart 2023, worden de woorden "Boek III, Titel III, Hoofdstuk V, Afdeling IV" vervangen door de woorden "boek 5, titel 3, ondertitel 8, hoofdstuk 4".
```

### various-fiscal-provisions-act-2026-02-10 p-3a164d50b13e72f8ea9e37b1 (cited by lk-ad315efe-6d5d-4c45-8f11-c0b0ccc73672)

```text
Art. 35. In artikel 54, § 3, van hetzelfde Wetboek, worden de woorden "De artikelen 1200 tot en met 1216 van het Burgerlijk Wetboek" vervangen door de woorden "De artikelen 5.160 tot en met 5.164 van het Burgerlijk Wetboek".
TITEL 5. - WIJZIGING VAN DE WET VAN 5 MEI 1865 BETREFFENDE DE LENING TEGEN INTREST
```

### various-fiscal-provisions-act-2026-02-10 p-d9d23e8a432e43a64d4dfe25 (context by lk-ad315efe-6d5d-4c45-8f11-c0b0ccc73672)

```text
Art. 36. In artikel 2, § 2/2, van de wet van 5 mei 1865 betreffende de lening tegen intrest, ingevoegd bij de wet van 20 november 2022, worden de woorden "artikel 1154" vervangen door de woorden "artikel 5.207".
TITEL 6. - WIJZIGINGEN VAN HET WETBOEK VAN DE BELASTING OVER DE TOEGEVOEGDE WAARDE
```

### royal-decree-1974-04-18 p-fce5811fb01679579b25d22f (context by lk-c22c285b-037f-49e7-a6b1-a942e23e4bd5)

```text
Art. 4. � 1. Wanneer de werknemer per prestatie wordt betaald, heeft hij recht op de betaling van een loon dat overeenstemt met het loon van de twee weken die de feestdag voorafgaan, gedeeld door tien of twaalf naar gelang het gaat om een vijfdaagse of zesdaagse arbeidsregeling.
� 2. (Wanneer de dagelijkse prestaties van de deeltijdse werknemers veranderen, in toepassing van artikel 11bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, dan heeft die werknemer recht voor de feestdag die niet met een activiteitsdag samenvalt, op de betaling van een loon dat overeenstemt met het loon dat hij heeft ontvangen voor de vier weken die de feestdag voorafgaan, gedeeld door het aantal dagen gedurende welke gewerkt werd in de onderneming tijdens deze periode.) <KB 1981-08-12/01, art. 4, 002>
```

### royal-decree-1974-04-18 p-4be8c88b9873a8fc07ccee37 (cited by lk-c22c285b-037f-49e7-a6b1-a942e23e4bd5)

```text
Art. 5. Wanneer de werknemer per stuk of per taak wordt betaald, heeft hij recht op de betaling van een loon dat overeenstemt met het loon dat hij gedurende de vier weken die de feestdag voorafgaan, heeft verdiend, gedeeld door het aantal dagen waarop hij gedurende deze periode heeft gewerkt.
In bijzondere omstandigheden, kunnen andere berekeningsmodaliteiten door Ons worden voorgeschreven.
Wanneer het een huisarbeider betreft, wordt elke werkdag beschouwd als een dag waarop hij werkelijk heeft gewerkt met uitzondering van :
1� de dagen onvrijwillige werkloosheid die aanleiding hebben gegeven tot uitbetaling van werkloosheidsuitkeringen;
2� de dagen arbeidsongeschiktheid die aanleiding hebben gegeven tot uitbetaling van de vergoedingen inzake ziekte- en invaliditeitsverzekering;
3� de carensdagen bepaald bij artikel 1 van het koninklijk besluit van 31 december 1963 houdende verordening op de uitkeringen inzake verplichte ziekte- en invaliditeitsverzekering voor zover zij gevolgd worden door een of meer dagen arbeidsongeschiktheid bedoeld onder 2� hierboven.
Om die uitzonderingen te genieten moet de werknemer de bovenbedoelde omstandigheden aan zijn werkgever bewijzen.
```

### royal-decree-1974-04-18 p-281b12b68ebb9a0235507e31 (context by lk-c22c285b-037f-49e7-a6b1-a942e23e4bd5)

```text
Art. 6. Wanneer de werknemer geheel of hoofdzakelijk met fooien of met een aandeel in de winst wordt betaald, heeft hij recht op de betaling van een loon dat overeenstemt met het forfaitaire dagloon dat voor de toepassing van de wetgeving betreffende de sociale zekerheid in aanmerking komt; indien een dergelijk loon niet is vastgesteld, wordt het forfaitair loon door Ons bepaald.
```

### royal-decree-1974-04-18 p-cc4c193a9bbd16927ad85d89 (context by lk-c22c285b-037f-49e7-a6b1-a942e23e4bd5, lk-d4e8a11a-f733-4494-a923-8320d15de70b)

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
Dossiernummer : 1974041802
Naar boven
Naar boven
```

### royal-decree-1974-04-18 p-d8d77d7092eecf5d04fad503 (cited by lk-c22c285b-037f-49e7-a6b1-a942e23e4bd5, lk-d4e8a11a-f733-4494-a923-8320d15de70b)

```text
Titel
1974041801
18 APRIL 1974. - Koninklijk besluit tot bepaling van de algemene wijze van uitvoering van de wet van 4 januari 1974 betreffende de feestdagen. (NOTA : Raadpleging van vroegere versies vanaf 01-03-1982 en tekstbijwerking tot 14-02-2008)
Publicatie: 24 april 1974
Nummer: 1974041801
bladzijde: 5840
Dossiernummer: 1974-04-18/02
Inwerkingtreding : 24 april 1974
4 gearchiveerde versies
5 uitvoeringbesluiten
```

### royal-decree-1974-04-18 p-2bb3f827087fe27af07f8232 (context by lk-c22c285b-037f-49e7-a6b1-a942e23e4bd5, lk-d4e8a11a-f733-4494-a923-8320d15de70b)

```text
Inhoudstafel
HOOFDSTUK I. _ Bepaling van de feestdagen.
```

### royal-decree-1974-04-18 p-c1350d64abdc0d32c40f32d5 (context by lk-c22c285b-037f-49e7-a6b1-a942e23e4bd5, lk-d4e8a11a-f733-4494-a923-8320d15de70b)

```text
Art. 9. De betaling van het loon voor een feestdag, een vervangingsdag of een inhaalrustdag valt ten laste van de werkgever die de werknemer op dat ogenblik in dienst heeft.
Wanneer de werknemer gelijktijdig bij verscheidene werkgevers in dienst is, betaalt ieder van dezen een aandeel in het loon, in evenredigheid met de arbeid die in zijn dienst is verricht.
```

### royal-decree-1974-04-18 p-e799380183306ec5f30bb9b1 (cited by lk-c22c285b-037f-49e7-a6b1-a942e23e4bd5, lk-d4e8a11a-f733-4494-a923-8320d15de70b)

```text
Art. 10. De werknemer heeft geen recht op het loon voor een feestdag, wanneer hij zonder rechtvaardiging afwezig is geweest op de gewone arbeidsdag welke aan die feestdag voorafgaat of erop volgt.
```

### royal-decree-1974-04-18 p-db7e52db2677454f22c87610 (cited by lk-c22c285b-037f-49e7-a6b1-a942e23e4bd5, lk-d4e8a11a-f733-4494-a923-8320d15de70b)

```text
Art. 11. Als gerechtvaardigd wordt beschouwd, het afwezig zijn dat ontstaat door :
1� de oorzaken die de schorsing medebrengen van de uitvoering der overeenkomst in de gevallen waarin wordt voorzien bij de wetsbepalingen met betrekking tot de arbeidsovereenkomsten;
2� de vervulling van vakbondsverplichtingen op grond van een behoorlijk gerechtvaardigde opdracht;
3� van een staking in de onderneming :
a) voor de werknemers die eraan hebben deelgenomen op voorwaarde dat deze staking de instemming of de steun heeft bekomen van ��n van de in de Nationale Arbeidsraad vertegenwoordigde interprofessionnele vakverenigingen;
b) voor de werknemers aan wie de hoedanigheid van werkloze werd toegekend op grond van artikel 129 van het koninklijk besluit van 20 december 1963 betreffende de arbeidsvoorziening en de werkloosheid;
(4� een lock-out) <KB 9-1-1975>;
5� elk geval van overmacht;
6� elke reden die vooraf door de werkgever wordt aanvaard;
7� de deelneming aan stages of studiedagen die gewijd zijn aan de arbeidersopvoeding of de vakbondsopleiding en die georganiseerd worden door de representatieve werknemersorganisaties of door gespecialiseerde instellingen die daartoe erkend zijn door de Minister van Tewerkstelling en Arbeid of de Minister van Sociale Voorzorg. In dit geval is de afwezigheid alleen tot beloop van twaalf al of niet opeenvolgende dagen per jaar gerechtvaardigd tenzij een collectieve arbeidsovereenkomst in een langere duur voorziet;
8� verlof dat genomen wordt ingevolge de wet van 10 april 1973 waarbij aan de werknemers kredieturen worden toegekend met het oog op hun sociale promotie, en de uitvoeringsbesluiten daarvan.
Uiterlijk de dag v��r zijn afwezigheid, ingeval hij vooraf weet dat hij afwezig moet zijn, en zo vlug mogelijk en ten laatste op de dag van zijn terugkeer in de andere gevallen, dient de werknemer wil hij zijn afwezigheid niet als ongerechtvaardigd beschouwd zien, zijn werkgever of diens vertegenwoordiger van zijn afwezigheid te verwittigen.
```

### royal-decree-1974-04-18 p-3b339fa4ead9d3403e6bd58c (context by lk-c22c285b-037f-49e7-a6b1-a942e23e4bd5, lk-d4e8a11a-f733-4494-a923-8320d15de70b)

```text
Art. 12. De werknemer behoudt het recht op het loon voor de feestdagen die vallen :
1� in de duur van de vakantie die wordt toegekend bij toepassing van de wettelijke of conventionele bepalingen met betrekking tot de jaarlijkse vakantie van de werknemers;
2� in de duur van de wederoproeping onder de wapens, behalve wanneer die gebeurt om tuchtredenen;
3� in de periode van dertig dagen die volgt op de aanvang van de schorsing der uitvoering van de arbeidsovereenkomst, zo die schorsing het gevolg is van :
a) een ziekte of een ongeval;
b) een arbeidsongeval of een beroepsziekte die een algehele arbeidsongeschiktheid medebrengt;
c) een periode van zwangerschaps- of bevallingsrust;
d) een werkstaking of een uitsluiting die beantwoordt aan de voorwaarden die daaromtrent in artikel 11 worden bepaald;
4� in de periode van veertien dagen die volgt op de aanvang van :
a) de overige schorsingen der uitvoering van de overeenkomst, die omschreven worden bij de wetsbepalingen met betrekking tot de arbeidsovereenkomsten;
b) de schorsing van de verrichting van de arbeid wegens de tijdelijke gevolgen van een geval van overmacht.
```

### public-procurement-act-2016 p-f7d24fd69c20041bfe9d5698 (context by lk-c3a2db6e-4a5c-4610-97d6-057bd3843d7a)

```text
Art. 77. § 1. Ingeval de aanbestedende overheid de overlegging eist van een door een onafhankelijke instantie opgestelde verklaring dat de ondernemer voldoet aan bepaalde kwaliteitsnormen, met inbegrip van normen inzake toegankelijkheid voor gehandicapten, verwijst zij naar regelingen voor kwaliteitsbewaking op basis van de desbetreffende Europese normenreeks die door geaccrediteerde instanties overeenkomstig de Europese normenreeks zijn gecertificeerd. Zij erkent gelijkwaardige certificaten van in andere lidstaten gevestigde instellingen. Zij aanvaardt eveneens andere bewijzen inzake gelijkwaardige kwaliteitsgaranties wanneer de betrokken ondernemer die certificaten niet binnen de gestelde termijnen kan verkrijgen om redenen die niet aan hem toe te schrijven zijn, mits de ondernemer het bewijs levert dat de voorgestelde maatregelen op het gebied van de kwaliteitsbewaking aan de kwaliteitsnormen voldoen.
§ 2. Wanneer de aanbestedende overheid de overlegging eist van een door een onafhankelijke instantie opgestelde verklaring dat de ondernemer voldoet aan bepaalde systemen of normen inzake milieubeheer, verwijst zij naar het communautair milieubeheer- en milieuauditsysteem (EMAS) van de Europese Unie of enig ander milieubeheersysteem als erkend overeenkomstig artikel 45 van Verordening (EG) nr. 1221/2009 van het Europees Parlement en de Raad van 25 november 2009 inzake de vrijwillige deelneming van organisaties aan een communautair milieubeheer- en milieuauditsysteem (EMAS), tot intrekking van Verordening (EG) nr. 761/2001 en van de Beschikkingen 2001/681/EG en 2006/193/EG van de Commissie, of andere normen inzake milieubeheer op basis van de toepasselijke Europese of internationale normen die door geaccrediteerde instanties zijn gecertificeerd. Zij erkent gelijkwaardige certificaten van in andere lidstaten gevestigde instellingen.
Indien een ondernemer, om redenen die hem niet aangerekend kunnen worden, aantoonbaar geen toegang had tot de certificaten of niet de mogelijkheid had deze binnen de gestelde termijnen te verwerven, aanvaardt de aanbestedende overheid andere passende bewijzen van gelijkwaardige maatregelen inzake milieubeheer, mits de ondernemer aantoont dat deze maatregelen gelijkwaardig zijn aan die welke krachtens het toepasselijke milieubeheersysteem of de norm vereist zijn.
Beroep op de draagkracht van andere entiteiten
```

### public-procurement-act-2016 p-fdbf943c15acaf6f12a06d14 (cited by lk-c3a2db6e-4a5c-4610-97d6-057bd3843d7a)

```text
Art. 78. Een ondernemer kan, in voorkomend geval en voor een bepaalde opdracht, zich beroepen op de economische en financiële draagkracht en de technische en beroepsbekwaamheid van andere entiteiten zoals bedoeld in artikel 71, eerste lid, 2° en 3°.
Indien een ondernemer een beroep doet op de draagkracht van andere entiteiten voor het vervullen van de economische en financiële criteria, kan de aanbestedende overheid eisen dat de ondernemer en die entiteiten hoofdelijk aansprakelijk zijn voor de uitvoering van de opdracht, voor zover deze mogelijkheid om hoofdelijke aansprakelijkheid te eisen niet werd uitgesloten in de opdrachtdocumenten. Om uitwerking te hebben dient de hoofdelijke aansprakelijkheid evenwel schriftelijk aanvaard te worden door de entiteit op wiens draagkracht beroep wordt gedaan. Indien de voormelde schriftelijke aanvaarding niet wordt gegeven, kan de kandidaat of inschrijver zich niet op de draagkracht van die entiteit beroepen. Het onderhavig lid doet geen afbreuk aan krachtens andere wetten ingestelde hoofdelijke aansprakelijkheidsregelingen, met name op het vlak van sociale, fiscale of loonschulden.
In het geval van overheidsopdrachten voor werken, diensten en plaatsings- of installatiewerkzaamheden in het kader van een opdracht voor leveringen kan de aanbestedende overheid eisen dat bepaalde kritieke taken rechtstreeks door de inschrijver zelf worden verricht, of wanneer de offerte door een combinatie van ondernemers als bedoeld in artikel 8, § 2, is ingediend, door een deelnemer aan die combinatie.
De Koning kan de nadere materiële en procedurele regels bepalen.
Beperking van het aantal kandidaten
```

### public-procurement-act-2016 p-ff9db88ad678df660ad612b3 (context by lk-c3a2db6e-4a5c-4610-97d6-057bd3843d7a)

```text
Art. 79. § 1. Bij niet-openbare procedures, mededingingsprocedures met onderhandeling, concurrentie-gerichte dialogen en innovatie-partnerschappen kan de aanbestedende overheid het aantal aan de selectiecriteria beantwoordende kandidaten die zij tot indiening van een offerte of tot een dialoog zal uitnodigen, beperken op voorwaarde dat het overeenkomstig paragraaf 2 bepaalde minimumaantal gekwalificeerde kandidaten voorhanden is.
§ 2. De aanbestedende overheid vermeldt in de aankondiging van een opdracht de objectieve en niet-discriminerende criteria of regels die zij voornemens is te hanteren, alsmede het minimum- en in voorkomend geval het maximumaantal kandidaten dat zij voornemens is uit te nodigen.
Bij niet-openbare procedures bedraagt het minimumaantal kandidaten vijf. Bij mededingingsprocedures met onderhandeling, concurrentiegerichte dialogen en innovatiepartnerschappen bedraagt het minimumaantal kandidaten drie. Het aantal uitgenodigde kandidaten moet in elk geval volstaan om daadwerkelijke mededinging te waarborgen.
De aanbestedende overheid nodigt een aantal kandidaten uit dat ten minste gelijk is aan het vereiste minimumaantal. Wanneer het aantal kandidaten dat aan de selectiecriteria en de minimumvoorschriften inzake bekwaamheid voldoet, echter lager is dan het door de aanbestedende overheid vastgestelde minimumaantal, kan deze aanbestedende overheid de procedure voortzetten door de kandidaten met de vereiste bekwaamheden uit te nodigen. De aanbestedende overheid kan tot dezelfde procedure geen ondernemers toelaten die niet om deelneming hebben verzocht, of kandidaten die niet over de vereiste bekwaamheden beschikken.
§ 3. Voor de opdrachten lager dan de drempels voor de Europese bekendmaking, is de in de tweede paragraaf, eerste lid, bedoelde verplichting om het minimum- en in voorkomend geval het maximumaantal kandidaten te vermelden, niet van toepassing.
Beperking van het aantal offertes en oplossingen
```

### public-procurement-award-royal-decree-2017-04-18 p-dd1abbbe8eba569f4e9c555b (context by lk-c3a2db6e-4a5c-4610-97d6-057bd3843d7a)

```text
Art. 72. § 1. De aanbestedende overheid kan eisen dat de certificaten, verklaringen en andere bewijsmiddelen bedoeld in paragraaf 2 en in de artikelen 67, 68 en 70 worden voorgelegd om aan te tonen dat gronden voor uitsluiting als bedoeld in de artikelen 67 tot 69 van de wet ontbreken en dat de selectiecriteria overeenkomstig artikel 71 van de wet zijn vervuld.
De aanbestedende overheid eist geen andere bewijsmiddelen dan die bedoeld in dit artikel en in artikel 77 van de wet. In verband met artikel 78 van de wet kunnen ondernemers gebruik maken van alle passende middelen om ten aanzien van de aanbestedende overheid te bewijzen dat zij de nodige middelen tot hun beschikking zullen hebben.
§ 2. Onverminderd artikel 67, § 1, vierde lid, van de wet, wordt als voldoende bewijs dat de ondernemer niet verkeert in een van de in de artikelen 67, 68 en 69, eerste lid, 2°, van de wet bedoelde situaties door de aanbestedende overheid aanvaard :
1° voor de in artikel 67 van de wet bedoelde verplichte uitsluitingsgronden, een uittreksel uit het desbetreffende register, zoals een uittreksel uit het strafregister of, bij gebreke daarvan, een gelijkwaardig document dat is afgegeven door een bevoegde rechterlijke of administratieve instantie van het land van oorsprong of het land waar de ondernemer is gevestigd, waaruit blijkt dat aan de betrokken eisen is voldaan;
2° voor de artikelen 68 en 69, eerste lid, 2°, van de wet, een door de bevoegde instantie van het betrokken land afgegeven certificaat.
Wanneer dergelijke documenten of certificaten niet door het betrokken land worden uitgegeven, of indien deze documenten niet alle in de artikelen 67 en 68 van de wet en de in artikel 69, eerste lid, 2°, van de wet, bedoelde gevallen dekken, kunnen zij worden vervangen door een verklaring onder ede of, in landen waar niet voorzien is in verklaringen onder ede, door een plechtige verklaring die door betrokkene wordt afgelegd ten overstaan van een bevoegde rechterlijke of administratieve instantie, een notaris of een bevoegde beroepsorganisatie van het land van herkomst of van het land waar de ondernemer gevestigd is.
De ondernemer kan desgevallend aan de bevoegde overheden van de Lidstaat waarin hij gevestigd is een officiële verklaring vragen die bevestigt dat de in deze paragraaf bedoelde documenten of certificaten niet zijn afgegeven of dat zij niet alle gevallen bedoeld in de artikelen 67 en 68 van de wet en in artikel 69, eerste lid, 2°, van de wet dekken. Die officiële verklaringen worden beschikbaar gesteld via de onlinedatabank van certificaten, e-Certis, vermeld in artikel 76 van de wet.
```

### public-procurement-award-royal-decree-2017-04-18 p-1e2472f6449727724a0f92d9 (cited by lk-c3a2db6e-4a5c-4610-97d6-057bd3843d7a)

```text
Art. 73. § 1. Overeenkomstig artikel 78 van de wet, kan een ondernemer zich eventueel en voor een welbepaalde opdracht beroepen op de draagkracht van andere entiteiten, ongeacht de juridische aard van zijn band met die entiteiten, met betrekking tot de in artikel 67 bedoelde criteria inzake economische en financiële draagkracht en de in artikelen 68 en 70 bedoelde criteria inzake technische bekwaamheid en beroepsbekwaamheid. Wat betreft de in artikel 68, § 4, 6°, bedoelde criteria inzake de studie- en beroepskwalificaties, of inzake de relevante beroepservaring, mogen de ondernemers zich evenwel slechts beroepen op de draagkracht van andere entiteiten wanneer laatstgenoemde de werken of diensten waarvoor die draagkracht vereist is, zal uitvoeren. Wanneer een ondernemer zich op de draagkracht van andere entiteiten wil beroepen, toont hij ten behoeve van de aanbestedende overheid aan dat hij zal kunnen beschikken over de nodige middelen, met name door overlegging van een verbintenis daartoe van deze andere entiteiten.
De aanbestedende overheid gaat overeenkomstig de artikelen 73 tot 76 van de wet na of de entiteiten op wier draagkracht een ondernemer zich wil beroepen, aan de selectiecriteria voldoen en of voor hen uitsluitingsgronden bestaan, onverminderd de mogelijkheid tot corrigerende maatregelen overeenkomstig artikel 70 van de wet. De aanbestedende overheid eist dat de ondernemer een entiteit waartegen gronden tot uitsluiting bestaan als bedoeld in de artikelen 67 en 68 van de wet of die niet voldoet aan een toe te passen selectiecriterium, vervangt. De aanbestedende overheid kan bovendien eisen dat de ondernemer een entiteit waarbij er niet-verplichte uitsluitingsgronden als bedoeld in artikel 69 van de wet aanwezig zijn, vervangt. Het niet ingaan op een verzoek tot vervanging geeft aanleiding tot een beslissing tot niet-selectie.
Onder dezelfde voorwaarden kan een combinatie van ondernemers zich beroepen op de draagkracht van de deelnemers aan de combinatie of van andere entiteiten.
§ 2. Wanneer de kandidaat of de inschrijver beroep doet op de draagkracht van andere entiteiten als bedoeld in paragraaf 1, antwoordt de kandidaat of inschrijver op de vraag bedoeld in deel II, C, van het in artikel 38 bedoeld UEA. Hij vermeldt tevens voor welk deel van de opdracht hij beroep doet op deze draagkracht, alsook welke andere entiteiten hij voorstelt. Dit laatste gebeurt :
1° in zijn offerte ingeval de procedure slechts één fase met de indiening van offertes omvat;
2° zowel in zijn aanvraag tot deelneming als in zijn offerte ingeval de procedure een eerste fase met de indiening van aanvragen tot deelneming omvat.
De in het eerste lid bedoelde vermeldingen laten de aansprakelijkheid van de inschrijver onverlet.
In de situatie van het eerste lid, 2°, verifieert de aanbestedende overheid in de latere fases van de procedure of de inschrijver de in de inleidende zin van dat lid bedoelde vermeldingen in zijn offerte heeft opgenomen en of deze overeenstemmen met de vermeldingen in zijn aanvraag tot deelneming, die in de eerste fase tot zijn selectie hebben geleid.
De eerste zin van het eerste lid is slechts van toepassing wanneer een UEA moet worden ingevuld.
```

### public-procurement-award-royal-decree-2017-04-18 p-1ba4b37dde6bdfced1c23de8 (context by lk-c3a2db6e-4a5c-4610-97d6-057bd3843d7a)

```text
Art. 74. Ten aanzien van onderaannemers op wier draagkracht de ondernemer geen beroep doet, kan de aanbestedende overheid de inschrijver in de opdrachtdocumenten verzoeken om in zijn offerte te vermelden welk gedeelte van de opdracht hij eventueel voornemens is in onderaanneming te geven en welke onderaannemers hij voorstelt.
De in het eerste lid bedoelde vermelding laat de aansprakelijkheid van de inschrijver onverlet.
HOOFDSTUK 13. - Modaliteiten voor het onderzoek van de offertes en regelmatigheid van de offertes
```

### public-procurement-award-royal-decree-2017-04-18 p-7e3b8c2acc112715b69d320d (context by lk-c3a2db6e-4a5c-4610-97d6-057bd3843d7a, lk-d8754177-9107-4a75-923f-1a5f9580bb7b)

```text
Art. 3. Tenzij indien anders wordt vermeld in onderhavig besluit is elk bedrag vermeld in dit besluit een bedrag zonder belasting over de toegevoegde waarde.
Afdeling 4. - Toepassingsgebied
```

### public-procurement-award-royal-decree-2017-04-18 p-75eaaf94e46e3ca9e5eb684e (cited by lk-c3a2db6e-4a5c-4610-97d6-057bd3843d7a, lk-d8754177-9107-4a75-923f-1a5f9580bb7b)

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

### public-procurement-award-royal-decree-2017-04-18 p-bd3872d580ca33f148430de1 (context by lk-c3a2db6e-4a5c-4610-97d6-057bd3843d7a, lk-d8754177-9107-4a75-923f-1a5f9580bb7b)

```text
Art. 5. Een niet-limitatieve lijst van publiekrechtelijke instellingen in de zin van artikel 2, 1°, c, van de wet is opgenomen in bijlage 1 van dit besluit.
HOOFDSTUK 2. - Raming van het bedrag van de opdracht
```

### public-procurement-act-2016 p-05ef94cff7628ce3e4929b6c (cited by lk-c3a2db6e-4a5c-4610-97d6-057bd3843d7a)

```text
Art. 70.[1 § 1.]1 Elke kandidaat of inschrijver die in een van de in de artikelen 67 of 69 bedoelde situaties verkeert, mag bewijzen dat de maatregelen die hij heeft genomen voldoende zijn om zijn betrouwbaarheid aan te tonen ondanks de toepasselijke uitsluitingsgrond. Als de aanbestedende overheid dat bewijs toereikend acht, wordt de betrokken kandidaat of inschrijver niet uitgesloten van de plaatsingsprocedure.
Hiertoe bewijst de kandidaat of inschrijver [1 ...]1 dat hij eventuele schade als gevolg van strafrechtelijke inbreuken of fouten heeft betaald of heeft toegezegd te zullen vergoeden, dat hij de feiten en omstandigheden heeft opgehelderd door actief mee te werken met de onderzoekende autoriteiten en dat hij concrete technische, organisatorische en personeelsmaatregelen heeft genomen die geschikt zijn om verdere strafrechtelijke inbreuken of fouten te voorkomen.
De door de kandidaat of inschrijver genomen maatregelen worden beoordeeld met inachtneming van de ernst en de bijzondere omstandigheden van de strafrechtelijke inbreuken of de fout. Het betreft in alle gevallen een door de aanbestedende overheid te nemen beslissing die zowel op materieel als formeel vlak moet gemotiveerd worden. Wanneer de maatregelen onvoldoende worden geacht, worden aan de ondernemer de redenen daarvoor medegedeeld.
Een ondernemer die bij rechterlijke beslissing met kracht van gewijsde is uitgesloten van deelneming aan plaatsingsprocedures of procedures voor de gunning van concessies mag gedurende de duur van de uitsluiting als gevolg van die beslissing geen gebruik kunnen maken van de in dit artikel geboden mogelijkheid in de lidstaten waar het vonnis van kracht is.
[1 § 2. Voor de in artikel 67 bedoelde uitsluitingsgronden, geeft de kandidaat of inschrijver, bij aanvang van de procedure, op eigen initiatief aan of hij de in de eerste paragraaf bedoelde corrigerende maatregelen heeft genomen.
De aanbestedende overheid geeft in de opdrachtdocumenten aan dat de onderhavige paragraaf van toepassing is.
§ 3. Wanneer de aanbestedende overheid overweegt om een in artikel 69 bedoelde uitsluitingsgrond in te roepen, geeft hij aan de kandidaat of inschrijver de mogelijkheid om de in de eerste paragraaf bedoelde corrigerende maatregelen aan te dragen in de loop van de plaatsingsprocedure. Dit is eveneens het geval indien de betreffende kandidaat of inschrijver geen verwijzing heeft opgenomen naar corrigerende maatregelen in zijn in artikel 73 bedoelde Uniform Europees Aanbestedingsdocument.
De aanbestedende overheid kan in de opdrachtdocumenten afwijken van het eerste lid en aldus vereisen dat de corrigerende maatregelen op eigen initiatief van de kandidaat of inschrijver worden gemeld bij aanvang van de plaatsingsprocedure. In dit geval vermeldt de aanbestedende overheid in de opdrachtdocumenten voor welke van de in artikel 69 bedoelde uitsluitingsgronden deze afwijking van toepassing is en kan hij de draagwijdte van de afwijking nader bepalen. Indien de kandidaat of inschrijver in het licht van de in artikel 69 en de in de opdrachtdocumenten verschafte inlichtingen echter niet kan vaststellen of de uitsluitingsgrond die de aanbestedende overheid overweegt in te roepen van toepassing kan zijn, is het eerste lid van toepassing.]1
----------
(1)<W 2022-05-18/03, art. 7, 003; Inwerkingtreding : 31-05-2022>
Selectiecriteria
```

### public-procurement-act-2016 p-fda56fc67e1bde69dc46bd2f (context by lk-c3a2db6e-4a5c-4610-97d6-057bd3843d7a)

```text
Art. 71. Het selectiecriterium of de selectiecriteria kunnen betrekking hebben op :
1° geschiktheid om de beroepsactiviteit uit te oefenen; en/of
2° de economische en financiële draagkracht; en/of
3° de technische en beroepsbekwaamheid.
De aanbestedende overheid mag alleen deze criteria als voorwaarde voor deelname opleggen aan de kandidaten en inschrijvers. Zij beperken deze voorwaarden tot die welke kunnen garanderen dat een kandidaat of inschrijver over de juridische en financiële middelen en de technische bekwaamheden en beroepsbekwaamheden beschikt om de te gunnen opdracht uit te voeren. Alle voorwaarden houden verband met en staan in verhouding tot het voorwerp van de opdracht.
De Koning geeft nadere invulling aan de modaliteiten voor het vaststellen van deze voorwaarden.
Rechtsopvolging van een natuurlijke persoon door een rechtspersoon in de loop van de procedure
```

### royal-decree-1974-04-18 p-0c05b3c83652a755e4414404 (context by lk-d4e8a11a-f733-4494-a923-8320d15de70b)

```text
Art. 7. Wanneer de werknemer tegen een forfaitair vastgesteld loon wordt aangeworven, betaalt de werkgever hem het overeengekomen loon op de gewone betaaldag.
```

### royal-decree-1974-04-18 p-4b3a1692cbb2a2497a896fb9 (cited by lk-d4e8a11a-f733-4494-a923-8320d15de70b)

```text
Art. 8. De bedienden die geheel of gedeeltelijk met commissieloon worden betaald, hebben voor de feestdag recht op hun eventueel gewoon vast loon en op het dagelijks gemiddelde van het veranderlijk loon dat zij hebben verdiend bij de werkgever die het loon voor de feestdag moet betalen.
Dit gemiddelde wordt als volgt berekend :
1� wanneer de bediende gedurende het gehele of gedeeltelijke kalenderjaar v��r dat waarin de feestdag valt, in dienst van die werkgever is geweest, wordt het gemiddelde maandelijks bedrag van het veranderlijk loon dat gedurende dat jaar is verdiend, gedeeld door 25;
2� wanneer de bediende in de loop van het jaar waarin de feestdag valt, in dienst is getreden wordt het gemiddelde maandelijks bedrag van het veranderlijk loon dat gedurende de maanden die aan de feestdag voorafgaan, is verdiend, gedeeld door 25.
Voor de bepaling van het gemiddelde maandelijks bedrag bedoeld onder 1� en 2� wordt met de onvolledige arbeidsmaanden of de maanden gedurende dewelke het loon van de werknemer lager is dan het loon dat hij normaal verdient, geen rekening gehouden.
Wanneer het een vijfdaagse arbeidsregeling betreft, wordt het dagelijks gemiddelde loon bedoeld onder 1� en 2� vermeerderd met 20 pct.;
3� wanneer de bediende in de loop van de maand waarin de feestdag valt, in dienst is getreden, wordt het bedrag van het veranderlijk loon dat gedurende die maand is verdiend, gedeeld door het aantal gepresteerde arbeidsdagen.
Voor de toepassing van dit artikel worden de gratificaties en de periodieke voordelen, inzonderheid de eindejaarspremie, niet als veranderlijk loon beschouwd.
HOOFDSTUK III. _ Betaling van het loon.
```

### programme-act-2026 p-587d581d25b32660052c249d (context by lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
Art. 63. Dit hoofdstuk treedt in werking de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt.
HOOFDSTUK 2. - Bijzondere loonmatigingsbijdrage verschuldigd tijdens de eerste en tweede matigingsperiode
```

### programme-act-2026 p-4df8eb6e6b3ae8ca743eaf10 (cited by lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
Art. 64. Voor de toepassing van dit hoofdstuk wordt verstaan onder:
1° globale werkgeversbijdrage: de som van de basiswerkgeversbijdrage bedoeld in artikel 38, § 3, eerste lid, 1°, 2° of 3°, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers, en de loonmatigingsbijdrage, bedoeld in artikel 38, § 3bis, van dezelfde wet;
2° betalende derde: partij die in naam en voor rekening van de werkgever loon uitbetaalt waarop bijdragen verschuldigd zijn aan de Rijksdienst voor Sociale Zekerheid en dat het voorwerp uitmaakt van indexering, met inbegrip van de Fondsen voor bestaanszekerheid bedoeld bij de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid;
3° referteloon: het basisloon op voltijdse basis bedoeld in artikel 56, eerste lid, 1° :
4° eerste matigingsperiode: periode die aanvangt op 1 juni 2026 en eindigt op de dag waarop het in artikel 59 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals vastgesteld door de Koning bij een besluit vastgesteld na overleg in de Ministerraad;
5° tweede matigingsperiode: periode die aanvangt op 1 januari 2028 of op de dag vastgesteld door de Koning in toepassing van artikel 60, § 7, en die eindigt op de dag waarop het in artikel 60 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals vastgesteld door de Koning bij besluit vastgesteld na overleg in de Ministerraad;
6° indexcijfer: de som van de sedert de aanvang van de betrokken matigingsperiode toegepaste indexeringspercentages overeenkomstig de wettelijke, reglementaire en statutaire bepalingen, de bedingen van de individuele en collectieve arbeidsovereenkomsten en eenzijdige beslissingen;
7° prestatiebreuk a de verhouding tussen de geleverde arbeidsprestaties van de werknemer (factor J) en die van een voltijdse referentiepersoon, bepaald als volgt:
- voor de voltijdse werknemers met onvolledige prestaties: a = J/D;
- voor de deeltijdse werknemers: a = H/U.
De prestatiebreuk a wordt afgerond tot het tweede cijfer na de komma, 0,005 wordt naar boven afgerond, en is steeds kleiner dan of gelijk aan 1;
8° J: het aantal arbeidsdagen bedoeld in artikel 24 van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, met uitsluiting van de vakantiedagen voor handarbeiders, en met uitsluiting van de in artikel 3, 5°, van de wet van 16 november 2015 houdende divere bepalingen inzake sociale zaken bedoelde overuren in de horeca-sector en met uitsluiting van de vakantiedagen opgenomen na het vakantiejaar in toepassing van artikel 64, 1° /1, van het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers;
9° H: het aantal voor een deeltijdse werknemer aangegeven arbeidsuren overeenkomstig de factor J;
10° D: het maximumaantal arbeidsdagen voor de betrokken maand in de onderneming en in de betrokken werktijdregeling (werktijdregeling van 5 dagen per week en andere werktijdregeling voor werknemers die gemiddeld meer dan 5 dagen per week werken);
11° U: het aantal arbeidsuren voor de betrokken maand van een voltijdse werknemer die hetzelfde werk in dezelfde onderneming of, bij ontstentenis, in dezelfde sector verricht;
12° voltijdse werknemer met volledige prestaties: de voltijds tewerkgestelde werknemer voor wie J gelijk is aan D;
13° voltijdse werknemer met onvolledige prestaties: de voltijds tewerkgestelde werknemer voor wie J kleiner is dan D;
14° deeltijdse werknemer: de werknemer wiens wekelijkse arbeidsduur lager is dan bij een voltijdse werknemer van dezelfde categorie in dezelfde onderneming en de volgende werknemers, die voor de toepassing van de bepalingen van dit hoofdstuk met deeltijdse werknemers worden gelijkgesteld:
- de werknemers die bij een werkgever gedurende een maand gedeeltelijk voltijds en gedeeltelijk deeltijds zijn tewerkgesteld; en,
- de voltijdse werknemers voor wie de prestaties in uren moeten worden aangegeven bij de Rijksdienst voor Sociale Zekerheid.
```

### programme-act-2026 p-7c4e56fc5084585270ae07bf (cited by lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
Art. 65. § 1. De bepalingen van dit hoofdstuk zijn van toepassing op alle werknemers, werkgevers en hiermee gelijkgestelde personen uit de private sector die onderworpen zijn aan alle takken van sociale zekerheid als bedoeld in artikel 21, § 1, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.
De bepalingen van dit hoofdstuk zijn eveneens van toepassing op de werkgevers, werknemers en hiermee gelijkgestelde personen die vallen onder de regelingen betreffende de sociale zekerheid van zeelieden ter koopvaardij.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, onder de voorwaarden die Hij bepaalt, het toepassingsgebied van dit hoofdstuk uitbreiden of beperken.
§ 2. De bepalingen van dit hoofdstuk zijn eveneens van toepassing op de in vast verband benoemde, stagedoende, contractuele en hulppersoneelsleden van de werkgevers van de publieke sector bedoeld in artikel 57, § 2, 3°, alsook op de betalende derden.
```

### programme-act-2026 p-0508e827558d43cef5ed79b5 (cited by lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
Art. 66. Onverminderd de toepassing van de loonmatigingsbijdrage bedoeld in artikel 38, § 3bis, van de voormelde wet van 29 juni 1981, zijn de werkgevers en betalende derden voor iedere maand in de eerste matigingsperiode aan de Rijksdienst voor Sociale Zekerheid op de door deze werkgevers en betalende derden verschuldigde lonen waarop de loonmatiging bedoeld in artikel 59 werd toegepast, een bijzondere loonmatigingsbijdrage verschuldigd ten bedrage van de helft van de opbrengst van de loonmatiging, berekend als volgt:
[[((referteloon aangepast overeenkomstig artikel 59) - (4.000 euro x (1+indexcijfer))) x prestatiebreuk x indexcijfer beperkt tot 2 procent] + [((referteloon aangepast overeenkomstig artikel 59) - (4.000 euro x (1+indexcijfer))) x prestatiebreuk x indexcijfer beperkt tot 2 procent] x globale werkgeversbijdrage]/2.
```

### programme-act-2026 p-4719469082b383c2fdae2f72 (cited by lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
Art. 67. Onverminderd de toepassing van artikel 38, § 3bis en § 3vicies ter van de voormelde wet van 29 juni 1981, zijn de werkgevers en betalende derden voor iedere maand in de tweede matigingsperiode aan de Rijksdienst voor Sociale Zekerheid op de lonen waarop de loonmatiging bedoeld in artikel 60 werd toegepast, een bijzondere loonmatigingsbijdrage verschuldigd ten bedrage van de helft van de opbrengst van de loonmatiging, berekend als volgt:
[[((referteloon aangepast overeenkomstig artikel 60) - (4.000 euro aangepast overeenkomstig artikel 60 x (1+indexcijfer))) x prestatiebreuk x indexcijfer beperkt tot 2 procent] + [((referteloon aangepast overeenkomstig artikel 60) - (4.000 euro aangepast overeenkomstig artikel 60) x (1+indexcijfer))) x prestatiebreuk x indexcijfer beperkt tot 2 procent] x globale werkgeversbijdrage]/2.
```

### programme-act-2026 p-bd126c5d4d10c23d5d776219 (cited by lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
Art. 68. De werkgevers en de betalende derden berekenen de bijzondere loonmatigingsbijdrage verschuldigd tijdens de eerste en tweede matigingsperiode en geven deze aan bij de Rijksdienst voor Sociale Zekerheid overeenkomstig de bepalingen van hoofdstuk IV., afdeling 1, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
De bijzondere loonmatigingsbijdrage wordt door de Rijksdienst voor Sociale Zekerheid samen met de bijdragen voor het betreffende kwartaal geïnd.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels voor de berekening, aangifte en inning van de bijzondere loonmatigingsbijdrage bepalen.
```

### programme-act-2026 p-a34e890bd49b0a755903302c (context by lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
Art. 69. De bepalingen van het algemene stelstel van de sociale zekerheid voor werknemers, inzonderheid wat betreft de aangiften met verantwoording van de bijdragen, de termijnen inzake de betaling, de toepassing van de burgerlijke sancties en van de strafbepalingen, het toezicht, de aanwijzing van de rechter bevoegd in geval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van de Rijksdienst, zijn op dit hoofdstuk van toepassing.
```

### programme-act-2026 p-ee8f6b1ddcbc60874b6d2328 (context by lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
Art. 71. De opbrengst van de bijzondere loonmatigingsbijdrage wordt door de voormelde Rijksdienst overgemaakt aan het RSZ-Globaal Beheer, bedoeld in artikel 5, eerste lid, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
```

### programme-act-2026 p-fc9508bb7ae58df5a07f76a1 (cited by lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
Art. 72. Dit hoofdstuk treedt in werking de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt.
HOOFDSTUK 3. - Geconsolideerde bijzondere loonmatigingsbijdrage
```

### programme-act-2026 p-c04341b770cb6572fc1aa2aa (context by lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
Art. 73. Artikel 38 van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers, laatstelijk gewijzigd bij wet van 18 december 2025, wordt aangevuld met een paragraaf 3vicies ter, luidende:
" § 3vicies ter. A. Onverminderd de toepassing van artikel 38, § 3bis en titel 3, hoofdstuk 2, van de programmawet van 30 mei 2026, zijn de werkgevers en hiermee gelijkgestelde personen, alsook de betalende derden bedoeld in artikel 64 van de voormelde wet van 30 mei 2026 ter consolidatie van de loonmatiging bedoeld in titel 3, hoofdstuk 1, van de voormelde wet van 30 mei 2026 een geconsolideerde bijzondere loonmatigingsbijdrage verschuldigd op de door hen verschuldigde lonen die het bedrag van 4000 euro overschrijden, overeenkomstig de berekeningswijze bepaald door de Koning, bij een besluit vastgesteld na overleg in de Ministerraad.
De Koning past, bij een besluit vastgesteld na overleg in de Ministerraad, het in het eerste lid bedoelde bedrag van 4000 euro aan overeenkomstig het door Hem bepaalde indexmechanisme.
Een voorlopige geconsolideerde loonmatigingsbijdrage is verschuldigd vanaf de eerste dag van het kwartaal volgend op het kwartaal waarin het in artikel 59 van de programmawet van 30 mei 2026 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals bepaald door de Koning bij besluit vastgesteld na overleg in de Ministerraad.
Een definitieve geconsolideerde loonmatigingsbijdrage is verschuldigd vanaf de eerste dag van het kwartaal volgend op het kwartaal waarin het in artikel 60 van de programmawet van 30 mei 2026 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals bepaald door de Koning bij besluit vastgesteld na overleg in de Ministerraad.
B. De geconsolideerde bijzondere loonmatigingsbijdrage wordt door de Rijksdienst voor Sociale Zekerheid op trimestriële basis geïnd.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels voor de berekening, aangifte en inning van de bijzondere geconsolideerde loonmatigingsbijdrage bepalen.
C. De bepalingen van het algemene stelstel van de sociale zekerheid voor werknemers, inzonderheid wat betreft de aangiften met verantwoording van de bijdragen, de termijnen inzake de betaling, de toepassing van de burgerlijke sancties en van de strafbepalingen, het toezicht, de aanwijzing van de rechter bevoegd in geval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van de Rijksdienst, zijn op dit hoofdstuk van toepassing.
D. De opbrengst van de geconsolideerde bijzondere loonmatigingsbijdrage wordt door de voormelde Rijksdienst overgemaakt aan het RSZ-Globaal Beheer, bedoeld in artikel 5, eerste lid, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.".
```

### social-security-principles-act-1981 p-5bf438201134e4bdd5e648fc (context by lk-d56c9991-e973-482e-a213-5946826ecaba)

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
Dossiernummer : 1981062902
Naar boven
Naar boven
```

### social-security-principles-act-1981 p-ef22a1323e68ee2b45c96faf (cited by lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
Titel
1981001048
29 JUNI 1981. - Wet houdende de algemene beginselen van de sociale zekerheid voor werknemers. (NOTA : Raadpleging van vroegere versies vanaf 13-04-1984 en tekstbijwerking tot 01-06-2026)
Bron: Sociale Voorzorg
Publicatie: 2 juli 1981
Nummer: 1981001048
bladzijde: 8575
Dossiernummer: 1981-06-29/02
Inwerkingtreding :
1 juli 1981 (ART. 26) (ART. 35 - ART. 37)
1 januari 1982 (ART. 23) (ART. 38)
11 augustus 1996 (ART. 22) (ART. 29)
onbepaald (ART. (41))
Deze tekst wijzigt de volgende tekst:
1983021212
153 gearchiveerde versies
502 uitvoeringbesluiten
```

### social-security-principles-act-1981 p-6a856e865636f15bfbaa0f8c (context by lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
Inhoudstafel
HOOFDSTUK I. - Begripsbepalingen en toepassingsgebied.
```

### social-security-principles-act-1981 p-314ac3c57ec1927ffae9b5a3 (context by lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
[43 § 3novodecies.
Op het saldo van het mobiliteitsbudget dat, overeenkomstig artikel 8, § 3, van de wet van 17 maart 2019 betreffende de invoering van een mobiliteitsbudget, ter beschikking wordt gesteld van de werknemer en wordt uitbetaald in geld, is de werknemer een bijzondere bijdrage verschuldigd van 38,07 pct.
De bijdragen worden door de werkgever betaald aan de instelling belast met de inning van de socialezekerheidsbijdragen, binnen dezelfde termijnen en onder dezelfde voorwaarden als de socialezekerheidsbijdragen voor de werknemers.
De opbrengst van de bijdragen wordt overgemaakt aan de RSZ-Globaal Beheer, bedoeld in artikel 5, eerste lid, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
De bepalingen van het algemene stelsel van de sociale zekerheid van werknemers, inzonderheid wat betreft de aangiften met verantwoording van de bijdragen, de termijnen inzake betaling, de toepassing van de burgerlijke sancties en van de strafbepalingen, het toezicht, de aanwijzing van de rechter bevoegd in geval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van de Rijksdienst voor Sociale Zekerheid, zijn van toepassing.]43
[46 § 3vicies.[56 ...]56]46
[53 § 3vicies semel. A. Vanaf 1 januari 2023 wordt een responsabiliseringsbijdrage ingesteld wanneer uitzendkrachten te vaak worden aangeworven via opeenvolgende contracten voor uitzendarbeid van zeer korte duur.
Deze responsabiliseringsbijdrage is niet van toepassing op uitzendkrachten die een rustpensioen of overlevingspensioen genieten, op een flexi-job en op gelegenheidswerknemers bij een gebruiker die behoort tot het paritaire comité voor de landbouw (PC 144), voor het tuinbouwbedrijf (PC 145) en voor het hotelbedrijf (PC 302).
B. Voor de toepassing van de huidige bepaling wordt verstaan onder:
1° de wet van 24 juli 1987: de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers;
2° opeenvolgende contracten voor uitzendarbeid van zeer korte duur: de arbeidsovereenkomsten voor uitzendarbeid bij eenzelfde gebruiker die elk een looptijd van 24 uur niet overschrijden en die elkaar onmiddellijk opvolgen;
3° gebruiker: de persoon bij wie een uitzendkracht in de zin van artikel 7, eerste lid, 3°, van de wet van 24 juli 1987 ter beschikking wordt gesteld in het kader van een contract voor uitzendarbeid zoals bedoeld in artikel 7, eerste lid, 2°, van de wet van 24 juli 1987;
4° uitzendbureau: het uitzendbureau bedoeld in artikel 7, eerste lid, 1°, van de wet van 24 juli 1987.
C. De responsabiliseringsbijdrage wordt per periode van zes maanden berekend op basis van de frequentie van de opeenvolgende contracten voor uitzendarbeid van zeer korte duur tussen dezelfde uitzendkracht en hetzelfde uitzendbureau voor tewerkstelling bij dezelfde gebruiker. Het bedrag van de responsabiliseringsbijdrage wordt als volgt vastgesteld:
- 10 euro maal het totale aantal opeenvolgende dagcontracten voor uitzendarbeid, indien dit aantal gelijk is aan of groter dan 40 maar kleiner dan of gelijk aan 59 opeenvolgende dagcontracten voor uitzendarbeid;
- 15 euro maal het totale aantal opeenvolgende dagcontracten voor uitzendarbeid, indien dit aantal gelijk is aan of groter dan 60 maar kleiner dan of gelijk aan 79 opeenvolgende dagcontracten voor uitzendarbeid;
- 30 euro maal het totale aantal opeenvolgende dagcontracten voor uitzendarbeid, indien dit aantal gelijk is aan of groter dan 80 maar kleiner dan of gelijk aan 99 opeenvolgende dagcontracten voor uitzendarbeid;
- 40 euro maal het totale aantal opeenvolgende dagcontracten voor uitzendarbeid, indien dit aantal gelijk is aan of groter dan 100 opeenvolgende dagcontracten voor uitzendarbeid.
D. De berekeningsperioden lopen van 1 januari tot en met 30 juni van het kalenderjaar, en van 1 juli tot en met 31 december van hetzelfde kalenderjaar.
E. De Rijksdienst voor Sociale Zekerheid stelt het bedrag van de responsabiliseringsbijdrage vast en int deze bij de gebruikers.
```

### social-security-principles-act-1981 p-fac2b299e90d5da30c5f3746 (cited by lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
De bepalingen van het algemeen socialezekerheidsstelsel voor werknemers, zoals deze betreffende de betalingstermijnen, de toepassing van burgerlijke en strafrechtelijke sancties, de controle, de bevoegde rechter in geval van betwisting, de verjaringstermijn inzake rechtsvorderingen, de voorrechten en de mededeling van het bedrag van de schuld aan de Rijksdienst voor Sociale Zekerheid, zijn van toepassing.
De Koning kan andere voorwaarden en betaaltermijnen voor de betaling van de responsabiliseringsbijdrage door de gebruiker bepalen, met inbegrip van de vervaldag van de burgerlijke sancties.
F. De opbrengst van de bijdrage wordt overgemaakt aan de RSZ-Globaal Beheer, bedoeld in artikel 5, eerste lid, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de sociale zekerheid van de werknemers.
G. De gebruiker kan een verzoek indienen tot gehele of gedeeltelijke terugbetaling van de responsabiliseringsbijdrage en de bijbehorende burgerlijke sancties wanneer hij aantoont dat de opeenvolgende tijdelijke contracten voor uitzendarbeid van zeer korte duur, geheel of gedeeltelijk het gevolg zijn van uitzonderlijke omstandigheden die voldoende worden gemotiveerd.
Voorafgaand aan het verzoek tot terugbetaling dient hij, na informatie en raadpleging van de ondernemingsraad, en bij ontstentenis van een ondernemingsraad, na informatie en raadpleging van de vakbondsafvaardiging, in de ondernemingen waarbinnen deze organen bestaan, ter advies een dossier in bij de Commissie van Goede diensten, opgericht bij de collectieve arbeidsovereenkomst van 8 juli 1993 in het Paritair Comité voor de uitzendarbeid.
Deze aanvraag moet eensdeels gepaard gaan met een bewijs dat de informatie en raadpleging heeft plaatsgevonden, en anderdeels, met een uiteenzetting van de uitzonderlijke omstandigheden en de redenen waarom de responsabiliseringsbijdrage niet verschuldigd is. Zonder die elementen zal de aanvraag als onvolledig worden beschouwd.
De gebruiker zal de gelegenheid krijgen om door de Commissie van Goede Diensten te worden gehoord.
De Commissie van Goede diensten maakt zijn gemotiveerd advies over aan de Rijksdienst voor Sociale Zekerheid. Dit advies is bindend.
Het vermelde verzoek tot terugbetaling wordt gericht aan de Rijksdienst voor Sociale Zekerheid, en wordt vergezeld van het advies van de Commissie van Goede diensten, samen met het dossier van de adviesaanvraag.
Bij gebrek aan de voorafgaande volledige betaling van de responsabiliseringsbijdrage en haar aanhorigheden, is de aanvraag niet ontvankelijk.]53
[52 § 3vicies bis. [59 Uit de opbrengst van de werkgeversbijdragen ter financiering van de inzetbaarheidsbevorderende maatregelen bedoeld in artikel 39ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, maakt de Rijksdienst voor Sociale Zekerheid aan de Rijksdienst voor Arbeidsvoorziening, overeenkomstig de modaliteiten bepaald door de Koning, het gedeelte over waarvan het bedrag overeenstemt met het product van:
1° het eenmalig forfaitair budget bedoeld in artikel 39ter, § 1, eerste lid, van de voormelde wet van 3 juli 1978; en
2° het aantal werknemers voor wie tijdens de door de Koning te bepalen periode de eerste keer werkgeversbijdragen ter financiering van de inzetbaarheidsbevorderende maatregelen in artikel 39ter van de voormelde wet van 3 juli 1978 bij de Rijksdienst voor Sociale Zekerheid werden aangegeven.
Het gedeelte van de werkgeversbijdragen ter financiering van de inzetbaarheidsbevorderende maatregelen bedoeld in artikel 39ter van voormelde wet van 3 juli 1978 dat overblijft na de in het eerste lid bedoelde storting aan de Rijksdienst voor Arbeidsvoorziening, wordt in voorkomend geval door de Rijksdienst voor Sociale Zekerheid, overgemaakt aan de RSZ-Globaal Beheer bedoeld in artikel 5, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de sociale zekerheid van de werknemers, overeenkomstig de modaliteiten bepaald door de Koning.
Het gedeelte van het aan de Rijksdienst voor Arbeidsvoorziening gestorte bedrag dat niet voor zijn wettelijk doel wordt aangewend, wordt door de Rijksdienst voor Arbeidsvoorziening overgemaakt aan de RSZ-Globaal Beheer bedoeld in artikel 5, 2°, van de voormelde wet van 27 juni 1969, overeenkomstig de modaliteiten bepaald door de Koning.
De Rijksdienst voor Sociale Zekerheid deelt bij iedere storting aan de Rijksdienst voor Arbeidsvoorziening de volgende persoonsgegevens mee van iedere beëindigde arbeidsovereenkomst waarop de storting betrekking heeft:
1° het ondernemingsnummer van de werkgever;
2° het identificatienummer bedoeld in artikel 8, § 1, 1° of 2°, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid van de werknemer;
3° de naam en voornaam van de werknemer.]59]52
[62 § 3vicies ter. A. Onverminderd de toepassing van artikel 38, § 3bis en titel 3, hoofdstuk 2, van de programmawet van 30 mei 2026, zijn de werkgevers en hiermee gelijkgestelde personen, alsook de betalende derden bedoeld in artikel 64 van de voormelde wet van 30 mei 2026 ter consolidatie van de loonmatiging bedoeld in titel 3, hoofdstuk 1, van de voormelde wet van 30 mei 2026 een geconsolideerde bijzondere loonmatigingsbijdrage verschuldigd op de door hen verschuldigde lonen die het bedrag van 4000 euro overschrijden, overeenkomstig de berekeningswijze bepaald door de Koning, bij een besluit vastgesteld na overleg in de Ministerraad.
```

### social-security-principles-act-1981 p-72683a7678a26b353292b6ef (cited by lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
De Koning past, bij een besluit vastgesteld na overleg in de Ministerraad, het in het eerste lid bedoelde bedrag van 4000 euro aan overeenkomstig het door Hem bepaalde indexmechanisme.
Een voorlopige geconsolideerde loonmatigingsbijdrage is verschuldigd vanaf de eerste dag van het kwartaal volgend op het kwartaal waarin het in artikel 59 van de programmawet van 30 mei 2026 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals bepaald door de Koning bij besluit vastgesteld na overleg in de Ministerraad.
Een definitieve geconsolideerde loonmatigingsbijdrage is verschuldigd vanaf de eerste dag van het kwartaal volgend op het kwartaal waarin het in artikel 60 van de programmawet van 30 mei 2026 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals bepaald door de Koning bij besluit vastgesteld na overleg in de Ministerraad.
B. De geconsolideerde bijzondere loonmatigingsbijdrage wordt door de Rijksdienst voor Sociale Zekerheid op trimestriële basis geïnd.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels voor de berekening, aangifte en inning van de bijzondere geconsolideerde loonmatigingsbijdrage bepalen.
C. De bepalingen van het algemene stelstel van de sociale zekerheid voor werknemers, inzonderheid wat betreft de aangiften met verantwoording van de bijdragen, de termijnen inzake de betaling, de toepassing van de burgerlijke sancties en van de strafbepalingen, het toezicht, de aanwijzing van de rechter bevoegd in geval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van de Rijksdienst, zijn op dit hoofdstuk van toepassing.
D. De opbrengst van de geconsolideerde bijzondere loonmatigingsbijdrage wordt door de voormelde Rijksdienst overgemaakt aan het RSZ-Globaal Beheer, bedoeld in artikel 5, eerste lid, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders. ]62
[48 § 3unvicies. De werkgever is een bijzondere bijdrage van 16,5 % verschuldigd op het bedrag van de coronapremie bedoeld in artikel 19quinquies, § 4, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, toegekend vanaf 1 augustus 2021.
[55 De werkgever is een bijzondere bijdrage van 16,5 % verschuldigd op het bedrag van de koopkrachtpremie bedoeld in artikel 19quinquies, § 5, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.]55
De bijdragen worden door de werkgever betaald aan de instelling belast met de inning van de socialezekerheidsbijdragen, binnen dezelfde termijnen en onder dezelfde voorwaarden als de socialezekerheidsbijdragen voor de werknemers.
De opbrengst van de bijdragen wordt overgemaakt aan de RSZ-Globaal Beheer, bedoeld in artikel 5, eerste lid, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
De bepalingen van het algemene stelsel van de sociale zekerheid van werknemers, inzonderheid wat betreft de aangiften met verant-woording van de bijdragen, de termijnen inzake betaling, de toepassing van de burgerlijke sancties en van de strafbepalingen, het toezicht, de aanwijzing van de rechter bevoegd in geval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van de Rijksdienst voor sociale zekerheid, zijn van toepassing.]48
(§ 4. De Koning kan bij een in Ministerraad overlegd besluit dat ten vroegste uitwerking heeft met ingang van 1 april 1984, de bijdragen en de bijdragevoeten bedoeld in artikel 2 van de besluitwet van 10 januari 1945 betreffende de maatschappelijke zekerheid van de mijnwerkers en ermee gelijkgestelden, en het artikel 3 van de besluitwet van 7 februari 1945 betreffende de maatschappelijke zekerheid der zeelieden ter koopvaardij, wijzigen.) <KBN287 1984-03-31/39, art. 4, 002>
(NOTA: bij arrest nr.152/2019 van 24-10-2019 (B.St. 14-11-2019, p.105647), heeft het Grondwettelijk Hof artikel 38, § 3septdecies, tweede en derde lid, zoals aangevuld bij artikel 66 van de programmawet van 25 december 2017, in zoverre de vrijstellingen van de bijdrage die erin worden beoogd, niet van toepassing zijn op de werknemers die in een mechanisme van volledige vrijstelling van prestaties zijn gestapt met toepassing van een individuele of collectieve arbeidsovereenkomst die tussen 28 september 2017 en 29 december 2017 is gesloten.
----------
(1)<W 2009-06-17/01, art. 55, 084; Inwerkingtreding : 01-01-2009>
(10)<W 2013-12-26/08, art. 95, 101; Inwerkingtreding : 01-01-2014>
(11)<W 2013-12-26/08, art. 105, 101; Inwerkingtreding : 01-01-2014>
(12)<W 2009-12-30/01, art. 89, 086; Inwerkingtreding : 10-01-2010>
(13)<W 2014-04-24/44, art. 2, 104; Inwerkingtreding : 01-01-2014>
```

### social-security-principles-act-1981 p-9ff1001e8a92d80c756ea288 (context by lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
(34)<W 2016-07-10/03, art. 36, 120; Inwerkingtreding : 01-01-2017>
(35)<W 2017-09-30/01, art. 2, 125; Inwerkingtreding : 01-01-2017>
(36)<W 2017-09-30/01, art. 5, 125; Inwerkingtreding : 01-01-2019>
(37)<W 2017-12-25/01, art. 27, 126; Inwerkingtreding : 01-01-2018>
(38)<W 2017-12-25/01, art. 28, 126; Inwerkingtreding : 01-01-2018>
(39)<W 2017-12-25/01, art. 42, 126; Inwerkingtreding : 01-01-2018>
(40)<W 2017-12-25/01, art. 66, 126; Inwerkingtreding : 01-01-2018>
(41)<W 2018-03-30/32, art. 22, 128; Inwerkingtreding : 01-01-2018>
(42)<W 2018-12-21/49, art. 66, 131; Inwerkingtreding : 01-01-2019>
(43)<W 2019-03-17/05, art. 22, 132; Inwerkingtreding : 01-03-2019>
(44)<W 2019-03-17/06, art. 11, 133; Inwerkingtreding : 01-03-2019>
(45)<W 2015-12-26/04, art. 19, 114; Inwerkingtreding : 01-01-2018>
(46)<W 2019-04-07/06, art. 21, 134; Inwerkingtreding : 29-04-2019>
(47)<W 2019-05-26/09, art. 3, 135; Inwerkingtreding : 17-06-2019> <W 2019-05-07/07, art. 10, 136; Inwerkingtreding : 01-04-2019>
(48)<W 2021-07-18/03, art. 56, 139; Inwerkingtreding : 01-08-2021>
(49)<W 2021-11-23/02, art. 7, 140; Inwerkingtreding : 15-06-2021>
(50)<W 2021-11-25/05, art. 34, 141; Inwerkingtreding : 01-10-2021>
(51)<W 2022-11-28/03, art. 1, 143; Inwerkingtreding : 01-01-2023>
(52)<W 2022-10-03/06, art. 25, 144; Inwerkingtreding : 01-01-2023>
(53)<W 2022-12-26/01, art. 144, 145; Inwerkingtreding : 01-01-2023>
```

### social-security-principles-act-1981 p-42d67396e8f055f754387a38 (cited by lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
(54)<W 2022-12-26/01, art. 170, 145; Inwerkingtreding : 09-01-2023>
(55)<W 2023-05-24/01, art. 2, 147; Inwerkingtreding : 01-05-2023>
(56)<W 2023-11-05/04, art. 1, 148; Inwerkingtreding : 03-12-2023>
(57)<W 2023-12-22/06, art. 92, 149; Inwerkingtreding : 01-01-2024>
(58)<W 2023-12-22/06, art. 181, 149; Inwerkingtreding : 01-01-2024>
(59)<W 2024-05-15/19, art. 142, 151; Inwerkingtreding : 01-04-2025>
(60)<W 2025-07-18/06, art. 81, 152; Inwerkingtreding : 01-07-2025>
(61)<W 2025-12-18/06, art. 146, 153; Inwerkingtreding : 01-07-2025>
(62)<W 2026-05-30/01, art. 73, 154; Inwerkingtreding : 01-06-2026>
(63)<W 2026-05-30/01, art. 109, 154; Inwerkingtreding : 01-07-2026>
```

### social-security-principles-act-1981 p-257daa01d24597abbcc89922 (context by lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
Art. 38bis. (Opgeheven) <W 1992-06-26/30, art. 14, 023; Inwerkingtreding : 01-07-1992>
```

### social-security-principles-act-1981 p-55fc8a3e786fbe58d706d3a7 (context by lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
(14)<W 2014-05-15/35, art. 73, 105; Inwerkingtreding : 01-01-2014>
(15)<W 2009-12-23/04, art. 105, 087; Inwerkingtreding : 01-01-2010>
(16)<W 2011-04-14/06, art. 93, 091; Inwerkingtreding : 06-05-2011>
(17)<W 2011-12-28/01, art. 78, 092; Inwerkingtreding : 01-01-2012>
(18)<W 2012-03-29/08, art. 53, 094; Inwerkingtreding : 01-01-2012; Opheffing : 31-12-2012>
(19)<W 2012-06-22/02, art. 24, 095; Inwerkingtreding : 01-01-2012; Opheffing : 01-01-2016>
(20)<W 2012-06-22/02, art. 26, 095; Inwerkingtreding : 01-01-2016; zie ook art 27, L2>
(21)<W 2012-12-27/06, art. 64, 096; Inwerkingtreding : 01-01-2012>
(22)<W 2014-04-25/77, art. 53, 106; Inwerkingtreding : 01-01-2015>
(23)<W 2014-04-25/77, art. 54, 106; Inwerkingtreding : 01-01-2015>
(24)<W 2014-04-25/77, art. 57, 106; Inwerkingtreding : 01-01-2015>
(25)<KB 2015-05-26/08, art. 1, 108; Inwerkingtreding : 01-01-2016>
(26)<KB 2015-06-07/03, art. 1, 109; Inwerkingtreding : 01-04-2015>
(27)<W 2015-07-20/13, art. 13, 112; Inwerkingtreding : 01-09-2015>
(28)<W 2015-07-20/13, art. 14, 112; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 15>
(29)<W 2015-07-20/13, art. 16, 112; Inwerkingtreding : 01-09-2015>
(30)<W 2015-11-16/05, art. 16, 113; Inwerkingtreding : 01-12-2015>
(31)<W 2015-12-26/04, art. 17, 114; Inwerkingtreding : 01-04-2016>
(32)<W 2012-12-27/06, art. 66, 096; Inwerkingtreding : 01-01-2017>
(33)<W 2016-05-16/01, art. 26, 117; Inwerkingtreding : 01-04-2016>
```

### programme-act-2026 p-74d8ff1a3571aa807755d5f4 (context by lk-d56c9991-e973-482e-a213-5946826ecaba)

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
Dossiernummer : 2026053001
Naar boven
Naar boven
```

### programme-act-2026 p-5769e094b53bee7945bbdfe1 (cited by lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
Titel
2026003986
30 MEI 2026. - Programmawet
Bron: Kanselarij van de Eerste Minister
Publicatie: 1 juni 2026
Nummer: 2026003986
bladzijde: 29687
Dossiernummer: 2026-05-30/01
Inwerkingtreding : 1 juni 2026
Erratum :Publicatie van 19 juni 2026, nummer 2026201633, bladzijde 32763 beeld van de officiële publicatie
Deze tekst heeft de volgende teksten gewijzigd:
1981001048 1991003014 1996012650 2000022052 2008202687 2011009491 1927030201 2018040362 2006022888 1969062710 2010A09589 2002021488 1967072702 2004021170 2025005578 2003012302
3 uitvoeringbesluiten
```

### programme-act-2026 p-d216b62af9b6c4206b22a63f (context by lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
Inhoudstafel
TITEL 1. - Algemene bepaling
```

### programme-act-2026 p-1dcaaffc59b1487d2d673a1d (context by lk-d7a38811-f2d3-4fae-a257-7ef92f4dc959)

```text
Art. 110. Dit hoofdstuk treedt in werking op 1 juli 2026.
HOOFDSTUK 4. - Stopzetting collectieve arbeidsduurvermindering en vierdagenweek
```

### programme-act-2026 p-b4c9390335fe96c8c31e82a7 (cited by lk-d7a38811-f2d3-4fae-a257-7ef92f4dc959)

```text
Art. 111. In titel IV, hoofdstuk 7, afdeling 3, van de programmawet (I) van 24 december 2002 wordt onderafdeling 6, die de artikelen 348 tot 353 bevat, gewijzigd bij de wet van 22 december 2023, opgeheven.
```

### programme-act-2026 p-0c0236ca621fba1a471d84b1 (context by lk-d7a38811-f2d3-4fae-a257-7ef92f4dc959)

```text
Art. 112. In titel III van het koninklijk besluit van 16 mei 2003 tot uitvoering van het Hoofdstuk 7 van Titel IV van de programmawet van 24 december 2002 (I), betreffende de harmonisering en vereenvoudiging van de regelingen inzake verminderingen van de sociale zekerheidsbijdragen wordt hoofdstuk VI, dat de artikelen 21 tot 28 bevat, gewijzigd bij het koninklijk besluit van 21 januari 2004, opgeheven.
```

### programme-act-2026 p-5d557811a17c9fe49501c949 (cited by lk-d7a38811-f2d3-4fae-a257-7ef92f4dc959)

```text
Art. 113. Voor stelsels van arbeidsduurvermindering en/of vierdagenweek die ingevoerd worden voorafgaand aan 1 juli 2026, behouden werkgevers de mogelijkheid de doelgroepvermindering collectieve arbeidsduurvermindering en vierdagenweek, bedoeld in onderafdeling 6 van afdeling 3 van hoofdstuk 7 van titel IV van de programmawet (I) van 24 december 2002 en in titel III, hoofdstuk VI, van het koninklijk besluit van 16 mei 2003 tot uitvoering van het Hoofdstuk 7 van Titel IV van de programmawet van 24 december 2002 (I), betreffende de harmonisering en vereenvoudiging van de regelingen inzake verminderingen van de sociale zekerheidsbijdragen, zoals deze golden op 30 juni 2026, voor de resterende looptijd toe te passen.
In de in het voorgaande lid bedoelde overgangsperiode kan geen toepassing worden gemaakt van artikel 353ter van voornoemde programmawet.
```

### programme-act-2026 p-b485fbe809305ad90009620b (cited by lk-d7a38811-f2d3-4fae-a257-7ef92f4dc959)

```text
Art. 114. Dit hoofdstuk treedt in werking op 1 juli 2026.
HOOFDSTUK 5. - Wijzigingen betreffende een toekomstigbestendige digitalisering van de sociale zekerheid
```

### programme-act-2026 p-cee52ea1793b1cc34be5cfd7 (context by lk-d7a38811-f2d3-4fae-a257-7ef92f4dc959)

```text
Art. 115. In de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, wordt een artikel 21/2 ingevoegd, luidende:
"Art. 21/2. Met ingang van 1 januari 2027 kan iedere werkgever, onverminderd de kwartaalaangifte in uitvoering van artikel 21, in ieder geval minstens maandelijks en uiterlijk de veertiende kalenderdag die volgt op de maand waarop de gegevensoverdracht betrekking heeft, de door de wet voorgeschreven loon- en prestatiegegevens die nodig zijn voor de toepassing van de sociale zekerheid overmaken aan de Rijksdienst voor Sociale Zekerheid door middel van een door deze Rijksdienst goedgekeurde elektronische techniek.
Met ingang van 1 januari 2028 wordt de in het eerste lid bedoelde gegevensoverdracht voor alle werkgevers verplicht.
De Koning kan de voorwaarden en nadere regels voor de in het eerste lid bedoelde gegevensoverdracht nader bepalen.".
```

### programme-act-i-2002-12-24 p-878601fb1cddad1196ffaebf (context by lk-d7a38811-f2d3-4fae-a257-7ef92f4dc959)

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
Dossiernummer : 2002122431
Naar boven
Naar boven
```

### programme-act-i-2002-12-24 p-bb9bc1137f65adfc612aeee3 (cited by lk-d7a38811-f2d3-4fae-a257-7ef92f4dc959)

```text
Titel
2002021488
24 DECEMBER 2002. - Programmawet (I). (NOTA : Raadpleging van vroegere versies vanaf 31-12-2002 en tekstbijwerking tot 12-10-2026)
Bron: Kanselarij van de Eerste Minister
Publicatie: 31 december 2002
Nummer: 2002021488
bladzijde: 58686
Dossiernummer: 2002-12-24/31
Inwerkingtreding :
31 december 1983 (Art.413(426))
6 oktober 1996 (Art.92(108))
1 juli 1998 (Art.100,1°)
1 oktober 1998 (Art.104(108))
2 oktober 1998 (Art.104(108))
25 november 1998 (Art.438(450))
16 februari 1999 (Art.111(114))
1 oktober 2000 (Art.98(108))
1 januari 2001 (Art.109(114))
1 april 2001 (Art.110(114))
1 juli 2001 (Art.90(108))
```

### programme-act-i-2002-12-24 p-e85f177c39b083f283a24b1d (context by lk-d7a38811-f2d3-4fae-a257-7ef92f4dc959)

```text
15 september 2001 (Art.318-Art.319(322)) A318 319
1 juli 2002 (Art.254(257)) (Art.309(310)) A254
1 augustus 2002 (Art.460-Art.461(462)) A461
1 oktober 2002 (Art.252(257)) A252
31 december 2002 (ART. 60 - ART. 61(82)) (Art.112-Art.114(114)) (Art.135-Art.136(148)) (Art.141-Art.147(148)) (Art.190-Art.194(194)) (Art.259-Art.299(300)) (Art.401(402)) (Art.414-Art.418(426)) (Art.420-Art.424(426)) (Art.485(487)) (Art.509(511)) A112 A113 A282 A283 A287 A288 A290 A291 A294 A295
1 januari 2003 (ART. 89(108)) (ART. 9 - ART. 14(36)) (ART. 91(108)) (Art.105-Art.107(108)) (Art.128(134)) (Art.149-Art.167(167)) (Art.204-Art.208(208)) (Art.213-Art.214(215)) (Art.221(222)) (Art.243-Art.244(245)) (Art.247-Art.248(249)) (Art.250-Art.251(257)) (Art.253(257)) (Art.255-Art.256(257)) (Art.312-Art.316(317)) (Art.320-Art.321(322)) (Art.355) (Art.360-Art.361) (Art.373(374)) (Art.376-Art.377(378)) (Art.396(397)) (Art.419(426)) (Art.425(426)) (Art.449(450)) (Art.472-Art.477(478)) (Art.479) (Art.93-Art.95(108)) (Art.99-Art.103(108)) A156 A157 A158 A159 A160 A161 A243 A244 A248 A250 A251 A253 A255 A256 A313 A355 A361 A449 A9
10 januari 2003 (ART. 1 - ART. 8) (ART. 36 - ART. 40) (Art.168-Art.169) (Art.185-Art.186) (Art.195-Art.203) (Art.211-Art.212) (Art.223-Art.232) (Art.239-Art.242) (Art.276-Art.277) (Art.301) (Art.302-Art.308) (Art.311) (Art.323) (Art.375-Art.376) (Art.379-Art.384) (Art.387-Art.393) (Art.403-Art.412) (Art.427-Art.437) (Art.439-Art.442) (Art.444) (Art.445-Art.446) (Art.448-Art.449) (Art.451-Art.452) (Art.457-Art.459) (Art.463-Art.471) (Art.480-Art.483) (Art.486) (Art.488-Art.508) (Art.83-Art.88) A212 A223 A224 A226 227 A228 A230 A231 A240 A302 A305 A306 A307 A323 A38 A39 A403 A404 A405 406 A407 A412 A432 A433 A440 A441 A442 A444 A446 A448 A457 A463 A464 A465 A466 A482 A488 A489 A490 A491 A506 A508 A6 A7
1 april 2003 (Art.209(210)) (Art.510(5811)) (Art.96-Art.97(108))
27 april 2003 A362
1 mei 2003 (Art.233-Art.235(236)) A233 A234 A235
1 juli 2003 (Art.115-Art.127(134)) (Art.123BIS) (Art.129-Art.133(134)) (Art.170-Art.184(184))
1 oktober 2003 (Art.187-Art.188(189)) (Art.385(386))
10 oktober 2003 A229
1 januari 2004 (ART. 15 - ART. 33(37)) (ART. 35(37)) (ART. 41 - ART. 59(82)) (ART. 62 - ART. 71(82)) (ART. 80 - ART. 81(82)) (Art.324-Art.353) (Art.354) (Art.356-Art.359) (Art.399(402)) A35 A356 A358 A359 A362 A71
1 februari 2004 (Art.292) A292
30 juni 2004 (Art.273)
1 juli 2004 (Art.133BIS) (Art.353BIS)
1 januari 2005 (ART. 34(37)) (ART. 72 - ART. 79(82)) (Art.216-Art.219(220)) (Art.398(402)) (Art.484) A34
22 juli 2006 (Art.137-Art.140(148))
2 juli 2007 (Art.447)
```

### programme-act-i-2002-12-24 p-3912296f0d70959c8919a6ba (context by lk-d7a38811-f2d3-4fae-a257-7ef92f4dc959)

```text
Onderafdeling 6.
<Opgeheven bij W 2026-05-30/01, art. 111, 123; Inwerkingtreding : 01-07-2026>
```

### programme-act-i-2002-12-24 p-5c67387459059d7bfe026397 (cited by lk-d7a38811-f2d3-4fae-a257-7ef92f4dc959)

```text
Art. 348.
<Opgeheven bij W 2026-05-30/01, art. 111, 123; Inwerkingtreding : 01-07-2026>
```

### programme-act-i-2002-12-24 p-08d784f3feb55efc945e55ca (cited by lk-d7a38811-f2d3-4fae-a257-7ef92f4dc959)

```text
Art. 349.
<Opgeheven bij W 2026-05-30/01, art. 111, 123; Inwerkingtreding : 01-07-2026>
```

### programme-act-i-2002-12-24 p-0e5a830710ee6fc49cf4f786 (cited by lk-d7a38811-f2d3-4fae-a257-7ef92f4dc959)

```text
Art. 350.
<Opgeheven bij W 2026-05-30/01, art. 111, 123; Inwerkingtreding : 01-07-2026>
```

### programme-act-i-2002-12-24 p-0c68291aed9e517ba6d5d3b2 (cited by lk-d7a38811-f2d3-4fae-a257-7ef92f4dc959)

```text
Art. 351.
<Opgeheven bij W 2026-05-30/01, art. 111, 123; Inwerkingtreding : 01-07-2026>
```

### programme-act-i-2002-12-24 p-ed8a947b86c4c6918147bc3c (cited by lk-d7a38811-f2d3-4fae-a257-7ef92f4dc959)

```text
Art. 352.
<Opgeheven bij W 2026-05-30/01, art. 111, 123; Inwerkingtreding : 01-07-2026>
```

### programme-act-i-2002-12-24 p-aa8d05d96894d844cad3c912 (cited by lk-d7a38811-f2d3-4fae-a257-7ef92f4dc959)

```text
Art. 353.
<Opgeheven bij W 2026-05-30/01, art. 111, 123; Inwerkingtreding : 01-07-2026>
Onderafdeling 7. - Herstructureringen. <ingevoegd bij W 2003-12-22/42, art. 25 ; Inwerkingtreding : 04-07-2004>
Onderafdeling 7. WAALS_GEWEST.
<Opgeheven bij DWG 2017-02-02/24, art. 26, 078; Inwerkingtreding : 01-07-2017>
```

### programme-act-i-2002-12-24 p-51312df35b76663f5041ff3c (context by lk-d7a38811-f2d3-4fae-a257-7ef92f4dc959)

```text
Art. 353bis.<ingevoegd bij W 2003-12-22/42, art. 25 ; Inwerkingtreding : 01-07-2004> De werkgevers bedoeld in artikel 335 kunnen genieten van een doelgroepvermindering voor werknemers ontslagen in het kader van een herstructurering tijdens het kwartaal van indienstneming en tijdens een aantal kwartalen die er op volgen, wanneer zij dergelijke werknemers, slachtoffer van een herstructurering, in dienst nemen door toedoen van een tewerkstellingscel.
[1 De bepalingen van het eerste lid zijn eveneens van toepassing op de werkgevers bedoeld in artikel 335 wanneer zij werknemers in dienst nemen die als gevolg van het faillissement, de sluiting of de vereffening van de onderneming ontslagen worden.]1
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, wat wordt verstaan onder werknemers ontslagen in het kader van een herstructurering, evenals wat dient te worden verstaan onder tewerkstellingscel.
[2 Onverminderd artikel 31 van de wet van 19 juni 2009 houdende diverse bepalingen over tewerkstelling in crisis, is dit artikel van toepassing voor de werknemers die als gevolg van faillissement, sluiting of vereffening van de onderneming ontslagen worden vanaf 1 juli 2011.]2
----------
(1)<W 2009-06-19/04, art. 30, 033; Inwerkingtreding : 25-06-2009; is van toepassing voor de werknemers die als gevolg van faillissement, sluiting of vereffening van de onderneming ontslagen worden uiterlijk op 30 september 2010, zie W 2009-06-19/04, art. 31, zoals gewijzigd>
(2)<W 2011-07-04/03, art. 3, 043; Inwerkingtreding : 01-07-2011>
Art. 353bis_DUITSTALIGE_GEMEENSCHAP.
<Opgeheven bij DDG 2018-05-28/07, art. 49, 090; Inwerkingtreding : 01-01-2019>
Art. 353bis_WAALS_GEWEST.
<Opgeheven bij DWG 2017-02-02/24, art. 26, 078; Inwerkingtreding : 01-07-2017>
Art. 353bis_VLAAMS_GEWEST_(TOEKOMSTIG_RECHT).
<Opgeheven door DVR 2016-03-04/12, art. 9, 072; Inwerkingtreding : 01-01-2019 (BVR 2016-06-10/03, art. 35)>
Onderafdeling 8. (NOTA : De toepassing van de bepalingen van titel IV, hoofdstuk 7, afdeling 3, onderafdeling 8, wordt verlengd tot 31 december 2010; zie <KB 2010-09-28/08, art. 1, 040; Inwerkingtreding : 30-09-2010>)
[1 - Tijdelijke crisisaanpassing van de arbeidsduur]1
----------
(1)<Ingevoegd bij W 2009-06-19/04, art. 5, 033; Inwerkingtreding : 25-06-2009; Opheffing : 01-10-2010, zie W 2009-06-19/04, art. 13, zoals gewijzigd>
Art. 353bis/1.(NOTA : De toepassing van de bepalingen van titel IV, hoofdstuk 7, afdeling 3, onderafdeling 8, wordt verlengd tot 31 december 2010; zie <KB 2010-09-28/08, art. 1, 040; Inwerkingtreding : 30-09-2010>)
[1 [2 Voor de toepassing van deze onderafdeling verstaat men onder arbeidsduur, de wekelijkse arbeidsduur zoals gedefinieerd in artikel 348, eerste lid.
Voor de toepassing van deze onderafdeling wordt rekening gehouden met de arbeidsduur die is vastgesteld hetzij bij collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, hetzij in het arbeidsreglement.
```

### royal-decree-2007-12-27 p-50922e6c6af405d324353960 (context by lk-d82a33bc-7b72-448f-a085-2f9567c19907)

```text
Art. 28.
<Opgeheven bij W 2022-02-28/04, art. 22, 011; Inwerkingtreding : 12-11-2020>
```

### royal-decree-2007-12-27 p-6f180d02a8a4d740c76cd78a (cited by lk-d82a33bc-7b72-448f-a085-2f9567c19907)

```text
Art. 29.De Rijksdienst voor Sociale Zekerheid kan de aannemer of diegene die met hem wordt gelijkgesteld en
de onderaannemers vrijstellen van betaling van de sommen die krachtens [1 de artikelen 30bis, § 8, en 30ter, §
8,]1 van de in artikel 1 vermelde wet van 27 juni 1969, worden toegepast, wanneer zij aantonen dat zij in de
onmogelijkheid verkeerden hun verplichtingen binnen een redelijke termijn na te komen ingevolge een geval van
verantwoorde overmacht.
De vrijstelling kan ook worden toegekend wanneer het gaat om een eerste overtreding op die bepalingen ten
name van de overtreders en voor zover geen enkele inbreuk op de wetgeving inzake sociale zekerheid of inzake
werkloosheid of op de sociale wetgeving werd vastgesteld die verband houdt met de werken die niet
overeenkomstig [1 de artikelen 30bis, § 7, en 30ter, § 7,]1 van de genoemde wet werden gemeld.
De krachtens [1 de artikelen 30bis, § 8, en 30ter, § 8, ]1 van die wet toegepaste som kan tot 50 pct. worden
verminderd wanneer de niet-naleving van de verplichting van de aannemer of diegene die met hem wordt
gelijkgesteld en de onderaannemer die een beroep heeft gedaan op een andere onderaannemer als uitzonderlijk
kan worden beschouwd en voor zover ze de verplichtingen naleven die zijn voorgeschreven door de wet van 27
juni 1969 en de desbetreffende uitvoeringsbesluiten, alsook de verplichtingen voorgeschreven door het koninklijk
besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van
```

### royal-decree-2007-12-27 p-f9d1a16d1e12ded46b5395e2 (cited by lk-d82a33bc-7b72-448f-a085-2f9567c19907)

```text
artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de
leefbaarheid van de wettelijke pensioenstelsels.
----------
(1)<KB 2013-07-17/22, art. 8, 005; Inwerkingtreding : 01-09-2013>
HOOFDSTUK V. - Melding van werken aan de Rijksdienst voor Sociale Zekerheid.
```

### royal-decree-2007-12-27-gazette p-4c965ae89185548123f35deb (context by lk-d82a33bc-7b72-448f-a085-2f9567c19907)

```text
Art. 28. L’Office national de Sécurité sociale peut accorder dispense Art. 28. De Rijksdienst voor Sociale Zekerheid kan gehele vrijstel-
totale de la majoration, qui vient s’ajouter à la retenue encore à verser, ling verlenen van de bijslag die komt bovenop de alsnog te betalen
prévue par l’article 30bis, § 5, de la loi du 27 juin 1969 précitée, lorsque inhouding, bepaald in artikel 30bis, § 5, van vermelde wet van
l’entrepreneur ou les sous-traitants ne sont pas débiteurs de cotisations 27 juni 1969, wanneer de aannemer en de onderaannemers geen
de sécurité sociale. schuldenaar zijn van bijdragen voor sociale zekerheid.
Dispense de 50 p.c. de ladite majoration peut être accordée lorsque le Vrijstelling van 50 pct. van deze opslag kan worden verleend
non-paiement est la conséquence de circonstances exceptionnelles. wanneer de niet-betaling het gevolg is van uitzonderlijke omstandig-
heden.
```

### royal-decree-2007-12-27-gazette p-7092b0b16fc1422e3b900667 (cited by lk-d82a33bc-7b72-448f-a085-2f9567c19907)

```text
Art. 29. L’Office national de Sécurité sociale peut exonérer l’entre- Art. 29. De Rijksdienst voor Sociale Zekerheid kan de aannemer of
preneur ou celui qui y est assimilé et les sous-traitants du paiement des diegene die met hem wordt gelijkgesteld en de onderaannemers
sommes appliquées en vertu de l’article 30bis, § 8, de la loi du vrijstellen van betaling van de sommen die krachtens artikel 30bis, § 8,
27 juin 1969 précitée à l’article 1er, lorsqu’ils établissent qu’ils ont été van de in artikel 1 vermelde wet van 27 juni 1969, worden toegepast,
dans l’impossibilité de remplir leurs obligations dans les délais en wanneer zij aantonen dat zij in de onmogelijkheid verkeerden hun
raison d’un cas de force majeure dûment justifié. verplichtingen binnen een redelijke termijn na te komen ingevolge een
geval van verantwoorde overmacht.
L’exonération peut également être accordée lorsqu’il s’agit d’une De vrijstelling kan ook worden toegekend wanneer het gaat om een
première infraction à cette disposition dans le chef du contrevenant et eerste overtreding op die bepalingen ten name van de overtreders en
pour autant qu’en rapport avec les travaux non renseignés conformé- voor zover geen enkele inbreuk op de wetgeving inzake sociale
ment au prescrit de l’article 30bis, § 7, de la loi précitée, aucune zekerheid of inzake werkloosheid of op de sociale wetgeving werd
infraction à la législation de la sécurité sociale ou du chômage ou à la vastgesteld die verband houdt met de werken die niet overeenkomstig
législation sociale n’a été constatée. artikel 30bis, § 7, van de genoemde wet werden gemeld.
La somme appliquée en vertu de l’article 30bis, § 8, de ladite loi, peut De krachtens artikel 30bis, § 8, van die wet toegepaste som kan tot
être diminuée de 50 p.c. lorsque le non-respect de l’obligation de 50 pct. worden verminderd wanneer de niet-naleving van de verplich-
l’entrepreneur ou celui qui y est assimilé et du sous-traitant qui a fait ting van de aannemer of diegene die met hem wordt gelijkgesteld en de
appel à un autre sous-traitant peut être considéré comme exceptionnel onderaannemer die een beroep heeft gedaan op een andere onderaan-
et qu’ils se sont conformés aux obligations prescrites par la loi du nemer als uitzonderlijk kan worden beschouwd en voor zover ze de
27 juin 1969 et ses arrêtés d’exécution, ainsi qu’aux obligations verplichtingen naleven die zijn voorgeschreven door de wet van
prescrites par l’arrêté royal du 5 novembre 2002 instaurant une 27 juni 1969 en de desbetreffende uitvoeringsbesluiten, alsook de
```

### royal-decree-2007-12-27-gazette p-022b0220d004bc4ce915502a (context by lk-d82a33bc-7b72-448f-a085-2f9567c19907)

```text
déclaration immédiate de l’emploi, en application de l’article 38 de la verplichtingen voorgeschreven door het koninklijk besluit van 5 novem-
loi du 26 juillet 1996 portant modernisation de la sécurité sociale et ber 2002 tot invoering van een onmiddellijke aangifte van tewerkstel-
assurant la viabilité des régimes légaux des pensions. ling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot
modernisering van de sociale zekerheid en tot vrijwaring van de
leefbaarheid van de wettelijke pensioenstelsels.
CHAPITRE V. — Communication de travaux HOOFDSTUK V. — Melding van werken
à l’Office national de Sécurité sociale aan de Rijksdienst voor Sociale Zekerheid
```

### royal-decree-2007-12-27 p-9e18ba031018c4a426eeaef5 (context by lk-d82a33bc-7b72-448f-a085-2f9567c19907)

```text
Art. 30.§ 1. [1 Wanneer de in voornoemd artikel 30bis, § 1, 1°, of artikel 30ter, § 1, 1°, bedoelde werken of
diensten moeten worden uitgevoerd, moet de aannemer of diegene die met hem wordt gelijkgesteld de
inlichtingen bedoeld bij, naar gelang het geval, artikel 30bis, § 7, [2 , van voormelde wet van 27 juni 1969 en bij de
uitvoeringsbesluiten van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers
bij de uitvoering van hun werk,]2 of bij artikel 30ter, § 7, van voormelde wet van 27 juni 1969 via elektronische
weg, onder de vorm door de Rijksdienst voor Sociale Zekerheid opgelegd, meedelen aan de voormelde
Rijksdienst. Na ontvangst van de inlichtingen deelt de Rijksdienst aan de aannemer of diegene die met hem wordt
gelijkgesteld een identificatienummer mee.]1
```

### public-procurement-award-royal-decree-2017-04-18 p-e007068f5693bd9acf58c3ab (context by lk-d8754177-9107-4a75-923f-1a5f9580bb7b)

```text
Art. 62.§ 1. De kandidaat of inschrijver die niet voldaan heeft aan zijn verplichtingen inzake betaling van zijn sociale zekerheidsbijdragen, wordt uitgesloten van de toegang tot een plaatsingsprocedure, overeenkomstig artikel 68 van de wet. De toegang tot de procedure wordt evenwel niet ontzegd aan een kandidaat of inschrijver die geen bijdrageschuld heeft van meer dan 3.000 euro of die voor die schuld uitstel van betaling heeft verkregen en de afbetalingen daarvan strikt in acht neemt.
§ 2. De aanbestedende overheid verifieert de toestand op het vlak van de sociale schulden van de kandidaten of inschrijvers op basis van de attesten die elektronisch beschikbaar zijn voor de aanbestedende overheid via de Telemarc-toepassing of via gelijkaardige gratis toegankelijke elektronische toepassingen in andere lidstaten. Deze verificatie gebeurt binnen de twintig dagen na de uiterste datum voor het indienen van de aanvragen tot deelneming of de offertes.
Het Telemarc-attest vermeldt het precieze bedrag van de schuld in hoofde van de betrokken kandidaat of inschrijver.
§ 3. Wanneer de in de tweede paragraaf bedoelde verificatie niet toelaat om te weten of de kandidaat of inschrijver zijn sociale zekerheidsbijdragen heeft betaald, verzoekt de aanbestedende overheid deze laatste een recent attest voor te leggen waaruit blijkt dat hij aan deze verplichtingen voldoet. Hetzelfde geldt wanneer er geen dergelijke toepassing beschikbaar is in een andere lidstaat.
Voor de kandidaat of inschrijver die personeel tewerkstelt dat onderworpen is aan de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, wordt het in het eerste lid bedoelde recent attest uitgereikt door de Rijksdienst voor Sociale Zekerheid en heeft het betrekking op het [1 laatste vervallen kalenderkwartaal]1 vóór de uiterste datum voor de ontvangst van de aanvragen tot deelneming of de offertes, al naargelang.
Voor de kandidaat of inschrijver die personeel uit een andere lidstaat van de Europese Unie tewerkstelt dat niet onder het tweede lid valt, wordt het in het eerste lid bedoelde recente attest uitgereikt door de bevoegde buitenlandse overheid. Het bevestigt dat de kandidaat of inschrijver voldoet aan zijn verplichtingen inzake betaling van zijn sociale zekerheidsbijdragen overeenkomstig de wettelijke bepalingen van het land waar hij gevestigd is. Dit attest moet gelijkwaardig zijn met het in het tweede lid bedoelde attest.
Wanneer de kandidaat of de inschrijver personeel tewerkstelt dat zowel onder het tweede lid als onder het derde lid valt, zijn de bepalingen van beide leden toepasselijk.
In het geval waarin het door Telemarc, een gelijkaardig elektronische toepassing geleverde attest of het door de bevoegde overheid afgeleverde attest niet aantoont dat hij in regel is, kan de kandidaat of inschrijver beroep doen op de eenmalige regularisatie als bedoeld in artikel 68, § 1, derde lid, van de wet. Indien de kandidaat of inschrijver een bijdrageschuld heeft van meer dan 3.000 euro, toont hij aan, teneinde niet te worden uitgesloten, dat hij op een aanbestedende overheid of op een overheidsbedrijf, een of meer schuldvorderingen bezit die zeker, opeisbaar en vrij van elke verbintenis tegenover derden zijn voor een bedrag dat minstens gelijk is aan zijn schuld verminderd met 3.000 euro.
§ 4. Voor de kandidaat of inschrijver die personeel tewerkstelt dat onderworpen is aan de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en als er nog twijfel blijft bestaan, gaat de aanbestedende overheid na of de sociale verplichtingen werden nageleefd door de Rijksdienst voor Sociale Zekerheid te ondervragen voor zover die de door de aanbestedende overheid gevraagde attesten uitreikt.
§ 5. De aanbestedende overheid kan inlichtingen inwinnen over de toestand van de kandidaat of inschrijver die onderworpen is aan de sociale zekerheid van de zelfstandigen om na te gaan of hij aan zijn verplichtingen inzake betaling van zijn sociale zekerheidsbijdragen heeft voldaan.
----------
(1)<KB 2018-04-15/01, art. 38, 003; Inwerkingtreding : 28-04-2018>
```

### public-procurement-award-royal-decree-2017-04-18 p-70892b4281a5390678168990 (cited by lk-d8754177-9107-4a75-923f-1a5f9580bb7b)

```text
Art. 63. § 1. De kandidaat of inschrijver die niet voldaan heeft aan zijn verplichtingen inzake betaling van zijn fiscale schulden, wordt uitgesloten van de toegang tot een plaatsingsprocedure, overeenkomstig artikel 68 van de wet. De toegang tot de procedure wordt evenwel niet ontzegd aan een kandidaat of inschrijver die geen schuld heeft van meer dan 3.000 euro of die voor die schuld uitstel van betaling heeft verkregen en de afbetalingen daarvan strikt in acht neemt.
§ 2. De aanbestedende overheid verifieert de fiscale toestand van de kandidaten of inschrijvers op basis van de attesten die elektronisch beschikbaar zijn voor de aanbestedende overheid via de Telemarc-toepassing of via gelijkaardige gratis toegankelijke elektronische toepassingen in andere lidstaten. Deze verificatie gebeurt binnen de twintig dagen na de uiterste datum voor het indienen van de aanvragen tot deelneming of de offertes.
Het Telemarc-attest vermeldt het precieze bedrag van de schuld in hoofde van de betrokken kandidaat of inschrijver.
§ 3. Wanneer de in de tweede paragraaf bedoelde verificatie niet toelaat om te weten of de kandidaat of inschrijver aan zijn fiscale verplichtingen voldoet, verzoekt de aanbestedende overheid de kandidaat of inschrijver rechtstreeks een recent attest voor te leggen waaruit blijkt dat hij aan zijn fiscale verplichtingen voldoet. Hetzelfde geldt wanneer er geen dergelijke toepassing beschikbaar is in een andere lidstaat.
Het in het eerste lid bedoelde recente attest wordt uitgereikt door de bevoegde Belgische en/of buitenlandse overheid en bevestigt dat de kandidaat of inschrijver aan zijn fiscale verplichtingen heeft voldaan overeenkomstig de wettelijke bepalingen van het land waar hij gevestigd is.
In het geval waarin het door Telemarc, een gelijkaardige elektronische toepassing geleverde attest van een andere lidstaat of het door de bevoegde overheid afgeleverde attest niet aantoont dat hij in regel is, kan de kandidaat of inschrijver beroep doen op de eenmalige regularisatie als bedoeld in artikel 68, § 1, derde lid, van de wet. Indien de kandidaat of inschrijver fiscale schulden heeft van meer dan 3.000 euro, toont hij aan, teneinde niet te worden uitgesloten, dat hij op een aanbestedende overheid of op een overheidsbedrijf, een of meer schuldvorderingen bezit die zeker, opeisbaar en vrij van elke verbintenis tegenover derden zijn voor een bedrag dat minstens gelijk is aan zijn schuld verminderd met 3.000 euro.
§ 4. Als er nog twijfel blijft bestaan, gaat de aanbestedende overheid na of de ondernemer zijn fiscale verplichtingen heeft nageleefd door de Federale Overheidsdienst Financiën te ondervragen voor zover die de door de aanbestedende overheid gevraagde attesten uitreikt.
§ 5. De aanbestedende overheid kan overgaan tot de verificatie van de naleving van de betaling van andere dan de in paragraaf 4 bedoelde fiscale schulden. In dat geval preciseert ze in de opdrachtdocumenten welke andere fiscale schulden ze wenst te onderzoeken alsook aan de hand van welke documenten.
```

### public-procurement-award-royal-decree-2017-04-18 p-526e5aa7836de52d1d487c02 (cited by lk-d8754177-9107-4a75-923f-1a5f9580bb7b)

```text
Art. 64. De bepalingen van deze afdeling zijn individueel toepasselijk op :
1° alle deelnemers die samen een aanvraag tot deelneming indienen en de intentie hebben om, ingeval van selectie, een combinatie van ondernemers op te richten;
2° alle deelnemers die samen een offerte indienen als combinatie van ondernemers; en
3° de derden op wiens draagkracht wordt beroep gedaan overeenkomstig artikel 73, § 1.
Afdeling 3. - Selectiecriteria, beroep op onderaannemers en op andere entiteiten
```

### public-procurement-award-royal-decree-2017-04-18 p-f0c15bc1e16f582291251d72 (context by lk-d8754177-9107-4a75-923f-1a5f9580bb7b)

```text
Art. 65. Onverminderd artikel 42, § 3, eerste lid, 2°, van de wet, worden de selectiecriteria alsook de aanvaardbare bewijsmiddelen door de aanbestedende overheid vermeld in de aankondiging van de opdracht of, in afwezigheid van een dergelijke aankondiging, in de opdrachtdocumenten.
De aanbestedende overheid is verplicht om elk kwalitatief selectiecriterium van economische, financiële en/of technische aard, te verbinden aan een gepast niveau, behalve wanneer één van de gebruikte criteria zich daar niet toe leent.
Indien de aanbestedende overheid een economisch, financieel of technisch criterium gebruikt dat zich niet leent tot de vaststelling van een niveau, moet dit criterium gepaard gaan met een tweede criterium van dezelfde aard dat zich wel daartoe leent.
Elk criterium moet geformuleerd worden op een voldoende duidelijke wijze teneinde de selectie van de kandidaten of van de inschrijvers toe te laten.
```

### public-procurement-award-royal-decree-2017-04-18 p-6477f7f6a96f1bc904b7ec7b (context by lk-d8754177-9107-4a75-923f-1a5f9580bb7b)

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
Dossiernummer : 2017041810
Naar boven
Naar boven
```

### public-procurement-award-royal-decree-2017-04-18 p-09d4768f0e7d44a2ce2b7965 (cited by lk-d8754177-9107-4a75-923f-1a5f9580bb7b)

```text
Titel
2017020322
18 APRIL 2017. - Koninklijk besluit plaatsing overheidsopdrachten in de klassieke sectoren(NOTA : Raadpleging van vroegere versies vanaf 09-05-2017 en tekstbijwerking tot 14-01-2026)
Bron: Kanselarij van de Eerste Minister
Publicatie: 9 mei 2017
Nummer: 2017020322
bladzijde: 55345
Dossiernummer: 2017-04-18/10
Inwerkingtreding : 30 juni 2017
Deze tekst wijzigt de volgende tekst:
2011021058
7 gearchiveerde versies
18 uitvoeringbesluiten
```

### public-procurement-award-royal-decree-2017-04-18 p-67ca64ddbc869416ca1fb16d (context by lk-d8754177-9107-4a75-923f-1a5f9580bb7b)

```text
Inhoudstafel
TITEL 1. - Algemene bepalingen
HOOFDSTUK 1. - Definities, belasting over de toegevoegde waarde en toepassingsgebied
Afdeling 1. - Voorafgaande bepaling
```

### programme-act-2026 p-28c919c227d4b4a905e3c395 (context by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Art. 127. In artikel 31sexies van dezelfde wet, ingevoegd bij de wet van 8 december 2013, en gewijzigd bij de wet van 26 december 2022, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1, worden de woorden "en dagelijks" opgeheven;
2° paragraaf 1 wordt aangevuld met de woorden "bij elke aankomst en vertrek";
3° paragraaf 2 wordt aangevuld met een lid, luidende als volgt:
"Wanneer het registratiemiddel dat op de bouwplaats wordt gebruikt de onlineapplicatie van de sociale zekerheid is, moet, in afwijking van de voorgaande leden, elke persoon die zich op een tijdelijke of mobiele bouwplaats aanbiedt, zelf over een registratiemiddel beschikken.";
4° paragraaf 3 wordt opgeheven.
```

### programme-act-2026 p-6f45c7903d3e138bf58d2fab (cited by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Art. 128. In artikel 31septies, eerste lid, van dezelfde wet, ingevoegd bij de wet van 8 december 2013, worden de woorden "een voorafgaande machtiging vanwege de afdeling sociale zekerheid van het sectoraal comité van de sociale zekerheid en van de gezondheid bedoeld in artikel 37 van voormelde wet" vervangen door de woorden "een voorafgaande beraadslaging vanwege de kamer sociale zekerheid en gezondheid van het informatieveiligheidscomité bedoeld in artikel 41 van voormelde wet".
```

### programme-act-2026 p-47597634d45b168bbc6e784a (cited by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Art. 129. Deze afdeling treedt in werking op de door de Koning te bepalen datum en uiterlijk op 1 januari 2027.
Afdeling 2. - Wijziging van het Sociaal Strafwetboek
```

### programme-act-2026 p-b279b0d240c651b857093dd1 (context by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Art. 130. In artikel 132/1 van het Sociaal Strafwetboek, ingevoegd bij de wet van 29 februari 2016, worden de woorden "en dagelijks registreert op de bouwplaats" vervangen door de woorden "op de bouwplaats registreert bij elke aankomst en elk vertrek".
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-d5b36c8d95586fed9cdd8a1f (context by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Art. 7. In artikel 11 van hetzelfde besluit wordt de bepaling onder 5° opgeheven.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-58a882a36626cf89fd8e3060 (cited by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Art. 8. Treden in werking op 1 januari 2027:
1° Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;
2° dit besluit.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-98b23182f24e79625c7b15d8 (context by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Art. 9. De minister bevoegd voor Werk, de minister bevoegd voor Sociale Zaken en de minister bevoegd voor Sociale Fraudebestrijding zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### rsz-checkinatwork-portal p-09f1c32cefff2cab45e67547 (context by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Ondersteuning
Eerste keer hier Zich registreren Mandaten TechLib FAQ’s Kalender Administratieve instructies Technische hulp
Contact
Zoeken
Over de Sociale zekerheid
Onderneming
Burger Ambtenaren en andere professionals International Nieuw venster
Nederlands
Français Deutsch
```

### rsz-checkinatwork-portal p-acdc708404197f2bf4df9764 (cited by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Checkinatwork
Info
23/10/2026 ‘Check in at work’: wijzigingen in de toegangsrechten
Op 13/08/2026 heeft de RSZ de zichtbaarheid van de aanwezigheidsregistraties in ‘Check in at work’ aangepast conform de GDPR-regels die van kracht zijn voor de verschillende betrokkenen die in de Aangifte van werken zijn opgenomen. Elke onderneming die aangemeld is als (onder)aannemer in de Aangifte van werken kan de registraties voor de eigen personeelsleden en die van zijn eigen onderaannemers raadplegen en opvolgen.
Voor de opdrachtgevers was er geen consultatietoegang meer voorzien, maar die wordt in de loop van de maand oktober hersteld.
30/07/2026 Check in and out at work voor werken in onroerende staat vanaf 1 april 2027
De Programmawet van 30 mei 2026, titel 6, hoofdstuk 1, art. 124 tot 131 verplicht de aanwezigheidsregistratie IN en OUT voor werken in onroerende staat (met uitzondering van schoonmaakactiviteiten) en de levering van stortklaar beton. Dit geldt voor plaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan 500.000 euro.
Check in and out at work is de onlinedienst ter beschikking gesteld door de RSZ, die deze registraties mogelijk maakt.
Om een volledig functionele toepassing te garanderen en u de tijd te geven om u voldoende voor te bereiden, zal de registratieverplichting pas in werking treden op 1 april 2027.
Vanaf die datum zal het niet meer mogelijk zijn om de aanwezigheidsregistratie voor werken in onroerende staat in Check in at work te registreren.
Meer informatie volgt binnenkort op de portaalpagina van Check in and out at work.
Checkinatwork is de onlinedienst voor de aanwezigheidsregistratie bij werken in onroerende staat (met uitzondering van schoonmaakactiviteiten en bepaalde activiteiten uit de land- , tuin- en bosbouw die expliciet worden uitgesloten van het toepassingsgebied) de levering van stortklaar beton en activiteiten die behoren tot de vleessector. Het gaat om de registratie van:
iedereen die werken in onroerende staat uitvoert (met uitzondering van schoonmaakactiviteiten) op een werkplaats waarvan de totale kost gelijk is aan of hoger is dan een specifiek drempelbedrag, en
iedereen die activiteiten uitvoert in verband met vleesbereidingen of vleesproducten en het slachten of uitsnijden van hoefdieren, gevogelte en konijnen in inrichtingen onderworpen aan de erkenning (erkenningen, toelatingen en voorafgaande registraties) van het Federaal Agentschap voor de Veiligheid van de Voedselketen (FAVV).
Via Checkinatwork registreren werkgevers en aannemers de aanwezigheid van hun eigen werknemers, van hun onderaannemers en van hun zelfstandige onderaannemers. De werknemers of zelfstandige onderaannemers kunnen zich ook zelf in het systeem aanmelden.
De registratie moet dagelijks gebeuren, en wel vóór de persoon die de werken uitvoert aan het werk gaat.
De werkplaatsen die vallen onder de verplichte aanwezigheidsregistratie via Checkinatwork moeten aangegeven zijn in de Aangifte van werken.
Verbeteringen in Checkinatwork
Release note versie 1.13 (06/02/2020) Release note versie 1.12 (20/06/2019) Release note versie 1.11 (09/11/2017) Release note versie 1.10 (25/07/2017) Release note versie 1.8 (30/08/2016) Release note versie 1.7 (17/12/2015) Release note versie 1.6 (01/09/2015) Release note versie 1.5 (15/05/2015) Release note versie 1.4 (16/12/2014) Release note versie 1.3 (28/08/2014)
Go!
```

### rsz-checkinatwork-portal p-28b27154dc40c3df74ea3f01 (context by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Checkinatwork
```

### nar-advice-2465-attendance-registration p-d037e9c12335499c2a8986ae (context by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
 De hoofdaannemer moet aan alle actoren in de keten duidelijk meedelen dat het
om een werf van meer dan 500.000 euro gaat; die informatie moet in de applicatie
van de RSZ worden vermeld;
Advies nr. 2.465 8
 De onderaannemers worden door hun opdrachtgevers contractueel op de hoogte
gebracht van de applicatie en, in voorkomend geval, van het check-in-check-out-
systeem;
 De werkgever moet zijn personeel vooraf op de hoogte stellen van de registratie-
plicht, hetzij via de arbeidsovereenkomst, hetzij via het arbeidsreglement;
 De werknemer moet zijn aanwezigheid correct registreren bij elke aankomst op en
elk vertrek van de bouwplaats.
2.2.5 Aandachtspunten met betrekking tot de onlinedienst
- Geolokalisatie
De Raad wijst op het belang van geolokalisatie, zowel om veiligheidsredenen als
voor een doeltreffende controle van de aanwezigheden.
Hij heeft ook kennis kunnen nemen van de praktische moeilijkheden die gepaard
gaan met geolokalisatie bij het gebruik van de onlinedienst voor aanwezigheids-
registratie, met name wanneer bouwplaatsen dicht in elkaars buurt liggen of wan-
neer de gegevens van het "track and trace"-systeem onjuist zijn.
Hij vraagt dat er concrete oplossingen worden gevonden voor de eventuele pro-
```

### nar-advice-2465-attendance-registration p-ff8c879ceb6c69353102cf94 (cited by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
blemen die voortvloeien uit de geolokalisatie van personen die op bouwplaatsen
aanwezig zijn.
- Gegevens van de applicatie
De Raad acht het noodzakelijk dat zowel de werknemers als de ondernemingen
kennis kunnen nemen van de gegevens in de applicatie.
- Administratieve vereenvoudiging
De Raad vraagt na te gaan welke documenten niet meer verplicht zouden zijn als
gevolg van die nieuwe verplichting.
Advies nr. 2.465 9
2.2.6 Digitale inclusie
De Raad zou willen dat er bijzondere aandacht wordt besteed aan personen die met
de digitale kloof worden geconfronteerd.
Hij stelt daarom voor om te voorzien in adequate begeleiding en om in overleg met
de betrokken sectoren oplossingen uit te werken, om ervoor te zorgen dat die perso-
nen kunnen voldoen aan de verplichting om hun aanwezigheid (IN-OUT) op bouw-
plaatsen te registreren. Om elke vorm van rechtsonzekerheid te voorkomen, moeten
de modaliteiten van die oplossingen nauwkeurig en officieel worden vastgelegd.
2.2.7 ConstruBadge
In het kader van zijn werkzaamheden heeft de Raad kennisgenomen van het feit dat
er, in overleg met de sociale partners van de bouwsector, een persoonlijk visueel
```

### nar-advice-2465-attendance-registration p-3e98360e5e84f441bf0d12c0 (context by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
identificatiemiddel voor elke werknemer in de sector wordt ontwikkeld: de Constru-
Badge.
Hij vraagt dan ook dat er, in samenwerking met de RSZ, wettelijke en reglementaire
maatregelen zouden worden genomen om ervoor te zorgen dat het ConstruBadge-
systeem wordt opgenomen in de wet van 4 augustus 1996 betreffende het welzijn
van werknemers bij de uitvoering van hun werk.
***
Advies nr. 2.465 10
```

### hrpbw-advice-281-check-out-construction p-d84646e9001b33a9e79f8fb3 (context by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
- herinnert eraan dat de werknemers moeten worden geïnformeerd betreffende het registratiesysteem zoals
bedoeld in artikel II.1-4, 9° van de codex over het welzijn op het werk;
- merkt op dat, ten gevolge van het afschaffen van de mogelijkheid voor werkgevers om op voorhand vanop
afstand de aanwezigheid van hun werknemers te registreren, het moeilijk is voor buitenlandse werkkrachten
om zich op de bouwplaats te registeren wanneer er geen registratieapparaat ter plaatse is. Het zou immers op
dit ogenblik technisch niet mogelijk zijn om de mobiele applicatie te gebruiken.
Hij wenst bijgevolg dat er specifieke aandacht wordt besteed aan personen voor wie de Checkin@Work- app
niet toegankelijk is en die, door het wegvallen van de mogelijkheid tot voorafgaande registratie, moeilijkheden
kunnen ondervinden om hun aanwezigheid (IN-OUT) op de bouwplaats in real time te registreren wanneer er
geen registratieapparaat ter plaatse beschikbaar is.
Hij stelt daarom voor om, in navolging van het door de NAR in zijn advies nr. 2465 geformuleerde punt 2.2.6
met betrekking tot de digitale inclusie, in overleg met de betrokken sectoren:
o oplossingen uit te werken om ervoor te zorgen dat die personen kunnen voldoen aan de verplichting om
hun aanwezigheid (IN-OUT) op bouwplaatsen te registreren;
o deze oplossingen op een precieze en formele wijze uit te werken en vast te leggen zodat elk risico op
juridische onduidelijkheid zoveel mogelijk uitgesloten wordt;
- wijst erop dat er ook voldoende aandacht moet worden geschonken aan de zeer kleine ondernemingen die
wellicht nog niet over alle elektronische mogelijkheden beschikken om aan de nieuwe registratie-eisen te
voldoen;
- uit zijn bekommernis over het feit dat niet elke betrokken werkgever op de hoogte zal zijn van de nieuwe
```

### hrpbw-advice-281-check-out-construction p-23fbd5817c4c90410a355e2d (cited by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
regelgeving bij de inwerkingtreding ervan. De Hoge Raad verzoekt dan ook te voorzien in een voldoende ruime
overgangstermijn, zodat alle betrokken partijen tijdig kunnen worden geïnformeerd en de noodzakelijke
aanpassingen kunnen doorvoeren met het oog op de naleving van de nieuwe regelgeving door alle betrokken
personen;
- onderstreept dat de AVG moet worden gerespecteerd door alle betrokkenen.
III. BESLISSING
Overmaken van het advies aan de Minister van Consumentenbescherming, Sociale Fraude-bestrijding, Personen
met een handicap en Gelijke Kansen en de Minister van Werk.
```

### rsz-ciao-who p-14bea87936127c0c5b783a42 (context by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Inhoud
Werkgevers
Werknemers, zelfstandigen, uitzendkrachten, jobstudenten en stagiairs
Buitenlandse ondernemingen, zelfstandigen en werknemers
```

### rsz-ciao-who p-f4204a25ab33f47b40264dd8 (cited by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Werkgevers
Als werkgever, aannemer of onderneming die een contract heeft met een opdrachtgever, moet u ervoor zorgen dat uw werknemers, onderaannemers en werknemers van onderaannemers correct geregistreerd zijn. U moet:
een registratiesysteem ter beschikking stellen van de onderaannemers op wie u beroep doet, of met wederzijdse instemming overeenkomen dat de aannemer en eventuele onderaannemers een alternatieve registratiewijze toepassen
ervoor zorgen dat gegevens voor uw onderneming effectief en correct geregistreerd worden en doorgestuurd worden naar de gegevensbank
uw werknemers een registratiemiddel bezorgen dat compatibel is met het registratieapparaat op de arbeidsplaats
uw personeel informeren over de registratieprocedure. Uw medewerkers vinden meer informatie over de registratie onder Check in and out at work op het portaal Burger van de sociale zekerheid.
Zelf gebruikt u de onlinedienst Check in and out at work om de registraties van uw personeel te raadplegen.
```

### rsz-ciao-who p-487602b358727ca124d4c4dc (context by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Fouten in de registratie melden
Neem binnen de 30 dagen na de registratiedatum contact op met de RSZ om wijzigingen aan registraties van uw eigen personeel aan te vragen. U moet daarbij ook de nodige bewijsstukken leveren.
```

### rsz-ciao-who p-1a5c618601d342f94901b74c (cited by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Werknemers, zelfstandigen, uitzendkrachten, jobstudenten en stagiairs
Werknemers, zelfstandigen, uitzendkrachten, jobstudenten, en stagiairs gebruiken Check in and out at work om:
zichzelf onmiddellijk en ter plaatse te registreren, en
hun eigen registraties te raadplegen.
Zelfstandigen die beroep doen op onderaannemers zijn gebonden aan dezelfde regels als werkgevers.
Organisaties die gebruik maken van een uitzendkracht moeten het registratiemiddel ter beschikking stellen aan die uitzendkracht, en/of de registratiemethode contractueel vastleggen.
```

### rsz-ciao-who p-bfa84f645166527572e18812 (context by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Fouten in de registratie melden
Werknemers die een fout zien in hun registratie, moeten die binnen de 30 dagen na de registratiedatum aan hun werkgever melden.
Zelfstandigen nemen contact op met de RSZ voor eventuele wijzigingen in hun registraties.
```

### welfare-act-1996 p-8e9bd7ac6be1801242e271d9 (context by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Art. 31sexies.[1 § 1. Elke persoon bedoeld in artikel 31bis, § 1, eerste lid, die zich aanbiedt op een tijdelijke of mobiele bouwplaats, is ertoe gehouden onmiddellijk [3 ...]3 zijn aanwezigheid op de bouwplaats te registreren.
§ 2. De werkgever is verantwoordelijk voor de aflevering van het registratiemiddel aan zijn werknemers, dat compatibel is met het op de bouwplaats gebruikte registratieapparaat.
De bouwdirectie belast met de uitvoering, de aannemer of de onderaannemer die een beroep doet op een zelfstandige is verantwoordelijk voor de aflevering aan deze zelfstandige van het registratiemiddel, dat compatibel is met het op de bouwplaats gebruikte registratieapparaat.
De Koning bepaalt, [2 na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]2 en bij een besluit vastgesteld na overleg in de Ministerraad, wie verantwoordelijk is voor de aflevering van het registratiemiddel voor de andere personen.
De Koning bepaalt ook, [2 na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]2 en bij een besluit vastgesteld na overleg in de Ministerraad, wat er onder deze compatibiliteit wordt verstaan.
[3 Wanneer het registratiemiddel dat op de bouwplaats wordt gebruikt de onlineapplicatie van de sociale zekerheid is, moet, in afwijking van de voorgaande leden, elke persoon die zich op een tijdelijke of mobiele bouwplaats aanbiedt, zelf over een registratiemiddel beschikken.]3
§ 3. [3 ...]3]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 11, 026; Inwerkingtreding : 01-04-2014>
(2)<W 2022-12-26/33, art. 9, 044; Inwerkingtreding : 25-02-2023>
(3)<W 2026-05-30/01, art. 127, 051; Inwerkingtreding : 01-01-2027>
```

### welfare-act-1996 p-fd58771d2eff8f8c5d5849a5 (cited by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Art. 31septies.[1 Onverminderd de toepassing van artikel 14 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid mogen de sociale inspecteurs en de instellingen van sociale zekerheid, op voorwaarde van [3 een voorafgaande beraadslaging vanwege de kamer sociale zekerheid en gezondheid van het informatieveiligheidscomit&#1097; bedoeld in artikel 41 van voormelde wet]3, de gegevens die opgenomen zijn in het registratiesysteem raadplegen, onderling uitwisselen en gebruiken in het kader van de uitoefening van de hun krachtens de wet toegewezen opdrachten.
De sociale inspecteurs mogen, op eigen initiatief of op verzoek, de in het eerste lid bedoelde gegevens meedelen aan buitenlandse inspectiediensten.
De Koning bepaalt, [2 na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]2 en bij een besluit vastgesteld na overleg in de Ministeraad, de voorwaarden en de nadere regels waaronder de gegevens in de gegevensbank kunnen geraadpleegd worden, door :
1° elke persoon bedoeld in artikel 31bis, § 1,eerste lid : voor zijn eigen prestaties;
2° de opdrachtgever : voor zijn bouwplaats;
3° het openbaar bestuur : bij een overheidsopdracht;
4° de bouwdirectie belast met de uitvoering : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats;
5° de bouwdirectie belast met de controle op de uitvoering : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats;
6° de coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 12, 026; Inwerkingtreding : 01-04-2014>
(2)<W 2022-12-26/33, art. 10, 044; Inwerkingtreding : 25-02-2023>
(3)<W 2026-05-30/01, art. 128, 051; Inwerkingtreding : 01-01-2027>
```

### welfare-act-1996 p-47634b600e5998c07f35c260 (context by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Art. 31octies. [1 De verplichtingen in verband met de aanwezigheidsregistratie, die met toepassing van deze afdeling berusten bij de werkgever zijn, overeenkomstig artikel 19 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, ten laste van de gebruiker.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 13, 026; Inwerkingtreding : 01-04-2014>
Afdeling 5. [1 - Coördinatiestructuur]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 14, 026; Inwerkingtreding : 01-04-2014>
```

### rsz-checkinatwork-employer-management-guide p-61d8dc52a7a42d62326094d6 (context by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Check In and Out at Work
(CIaO Management)
Gebruikershandleiding voor werkgevers
1
Inhoudsopgave
Onlinedienst Check In and Out at Work .................................................................................................. 3
Authenticatie ........................................................................................................................................3
Prestaties ............................................................................................................................................. 4
Consultatie .......................................................................................................................................... 6
Tabel met de prestaties ................................................................................................................... 7
Weergave van de historiek van een registratie............................................................................. 11
Opzoeking ...................................................................................................................................... 13
Export ............................................................................................................................................ 14
Onderaanneming............................................................................................................................... 15
Visualisatie van de keten van onderaanneming ........................................................................... 17
Onderaannemer zonder KBO/BTW-nr .......................................................................................... 18
Onderaannemer die meerdere keren voorkomt in de keten van onderaanneming .................... 18
Registratiefout (Overflow)............................................................................................................. 19
Export van de keten van onderaanneming ................................................................................... 19
2
```

### rsz-checkinatwork-employer-management-guide p-7a6651e43bf44eb723ac8a33 (cited by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Onlinedienst Check In and Out at Work
CIaO (Check In and Out at Work) is de onlinedienst voor de aanwezigheidsregistratie voor de
schoonmaaksector.
Via die onlinedienst kunnen werknemers, zelfstandigen, uitzendkrachten en stagiaires zelf hun
aanwezigheid op de werkplek in realtime registreren.
De applicatie CIaO Management laat zowel werkgevers als de RSZ toe om de registraties van
werknemers te raadplegen en te beheren.
Authenticatie
Wanneer een werkgever naar de onlinedienst CIaO Management gaat, wordt hij naar de
authenticatiepagina geleid.
Om zich te authenticeren, klikt hij op ‘Onderneming’ en vervolgens volgt hij de stappen om zich aan
te melden.
3
Eenmaal geauthenticeerd, wordt hij doorgestuurd naar het scherm waar de registraties kunnen
worden geraadpleegd.
Prestaties
Wanneer een gebruiker zich aanmeldt, wordt hij standaard naar het menu ’Prestaties’ geleid. De
werkgever ziet de registraties van de huidige dag die gelinkt zijn aan zijn onderneming of zijn
onderaannemers.
4
```

### rsz-checkinatwork-employer-management-guide p-22a7fc9a1fe8fc55b1ac4e79 (context by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Rechtsboven bevindt zich de volgende informatie:
• Versie: versienummer en -datum van de applicatie
• Hulp nodig? URL naar de officiële site van de RSZ
• Notificaties: als werkgever kan u uw lijst met notificaties raadplegen door op de knop te
klikken. De meldingen bevatten informatie over wijzigingen die de RSZ heeft aangebracht in
een of meer van uw registraties. De wijzigingen kunnen betrekking hebben op het
ondernemingsnummer, het aangifte van werken-nummer of beide. Via de knop
kan u de gewijzigde registratie bekijken. U kan het bericht ook als gelezen markeren
of deze actie uitvoeren voor al uw meldingen .
Als het KBO-nummer aangepast wordt dan is de registratie enkel zichtbaar in de lijst met
prestaties van de nieuwe onderneming en niet meer in die van de onderneming waarvoor de
registratie oorspronkelijk gedaan werd.
• Taal: de door de gebruiker gekozen taal (de gebruiker heeft de mogelijkheid om de taal te
wijzigen: FR - NL - DE - EN).
N.B.: Als de taal wordt gewijzigd nadat een zoekopdracht werd uitgevoerd, blijven de
zoekfilters behouden.
• Icoon met de initialen van de onderneming: wanneer men op het icoon klikt, ziet men
‘Onderneming’ (profiel waarmee men aangemeld is) en de naam van de onderneming
waarvoor men zich heeft aangemeld. De gebruiker heeft ook de mogelijkheid om zich af te
melden.
```

### rsz-checkinatwork-employer-management-guide p-71b71897324f9dd9321c5f6f (context by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
dan wordt de OUT geteld. Geannuleerde registraties worden niet mee gerekend, maar de overflow
wel (zie hoofdstuk overflow - registratiefout).
Voorbeeld: de werknemer heeft zich geregistreerd voor 2 verschillende ondernemingen (A en B) voor
eenzelfde aangifte van werken voor dezelfde datum.
Onderneming A
1. De werknemer doet een OUT
2. De werknemer doet een IN
3. De werknemer doet een OUT
Onderneming B
1. De werknemer doet een IN
2. De werknemer doet een OUT
Er worden 2 aanwezigheden geteld die gelinkt zijn aan deze registratie. Het aantal afzonderlijke
werknemers/ondernemingen voor deze aangifte/datum wordt geteld.
Visualisatie van de keten van onderaanneming
• De lijnen voor actieve contracten zijn standaard gesloten en kunnen één voor één
uitgevouwen worden.
• Het aangifte van werken-nummer en het contractnummer worden gescheiden door een’/’.
• Voor elk actief contract wordt de volgende informatie getoond:
o de registraties die werden gedaan voor de onderneming op het contract,
o de onderaannemers van de onderneming op het contract.
```

### rsz-checkinatwork-employer-management-guide p-0c9403ffa849c83ae2ef5e0b (cited by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
• Per onderaannemer: naam van de onderaannemer - ondernemingsnummer - aantal
geregistreerde werknemers.
• Onder de naam van de ’Onderaannemer’ kan men de lijst met de registraties openvouwen
met volgende kolommen: ’Datum’, ’Werkplaats’, ’Werknemer’, ’IN’, ’OUT’ en
’Status/Geldigheid’. Elke lijn kan ook opengevouwen worden waarbij de kaart met dezelfde
informatie als in het tabblad ’Prestaties’ wordt getoond.
• De kolom ’Werknemer’ toont het INSZ gevolgd door de volledige naam van de werknemer.
Als het INSZ en de volledige naam te lang zijn, kan men de volledige informatie tijdelijk zien
verschijnen door er met de muis overheen te bewegen.
• De onderaannemers worden in alfabetische volgorde weergegeven.
• De vensters en lijnen kunnen in één keer worden gesloten (‘collapse all’):
17
De gebruiker ziet enkel de registraties waar hij toegang toe heeft:
• De werkgever ziet de registraties van zijn werknemers + de keten van onderaanneming,
d.w.z. de registraties gelinkt aan zijn onderaannemers in een AVW.
• De RSZ ziet de volledige keten van onderaanneming en dus alle registraties.
Onderaannemer zonder KBO/BTW-nr
In de keten van onderaanneming worden onderaannemers zonder KBO- of BTW-nummer
weergegeven door een lijn die niet kan worden uitgevouwen, met de naam van de onderneming en
de melding ’Onbekend ondernemingsnummer'.
```

### rsz-checkinatwork-employer-management-guide p-152e32985eb49f99968a747e (context by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Onderaannemer die meerdere keren voorkomt in de keten van onderaanneming
Wanneer een onderneming meerdere keren voorkomt in de keten van onderaanneming, worden de
registraties voor deze onderneming op elk corresponderend niveau van deze keten geplaatst. Er
wordt een melding weergegeven om de gebruiker te waarschuwen dat de registratie op meerdere
plaatsen in de keten van onderaanneming aanwezig is.
18
Registratiefout (Overflow)
De registraties die niet gelinkt zijn aan een onderneming die officieel werd aangegeven in de aangifte
van werken bevinden zich in de laatste lijn. Als er een opmerking is, is er een tooltip aanwezig.
Deze registraties zijn zichtbaar voor de aangever(s) en de onderaannemers.
Export van de keten van onderaanneming
De gebruiker kan de resultaten exporteren via het icoon .
Men heeft de keuze tussen een export met of zonder opmerkingen, de Excel wordt vervolgens
gedownload op de pc van de gebruiker. De export heeft de vorm van een Excel-bestand (.xlsx) met
verschillende tabbladen. Het eerste tabblad bevat een samenvatting van de keten van
onderaanneming zoals te zien op het scherm in de toepassing CIaO Management, met de volgende
informatie:
• Naam van de onderneming
• Ondernemingsnummer
19
```

### chamber-doc-56-1378-024-report-social-affairs-arts-116-129 p-b4bdfe12e05e792dfd89132c (context by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
insysteem aanvult, dat sinds 2014 van toepassing is qui viendra compléter le système d’enregistrement des
boven een bepaalde financiële drempel. Deze drempel présences (check-IN) obligatoire déjà en vigueur depuis
werd in de loop der jaren geleidelijk verlaagd. Het huidige 2014 au-delà d’un certain seuil financier. Ce seuil a été
systeem laat toe de aankomst van werknemers op een progressivement abaissé au fil des ans. Le système
werf of werkplaats te registreren, maar maakt het niet actuel permet d’enregistrer l’arrivée des travailleurs sur
mogelijk om nauwkeurig vast te stellen wanneer een un chantier ou un lieu de travail, mais il ne permet pas
werknemer de werkplaats daadwerkelijk verlaat. De de déterminer avec précision le moment où un travailleur
invoering van een systeem dat zowel een check-in als quitte effectivement le lieu de travail. La mise en place
een check-out in real time voorziet en dat op 1 januari d’un système prévoyant à la fois un enregistrement à
2027 in werking zou treden, moet daarom zorgen voor l’arrivée et au départ, en temps réel, qui entrerait en
een betere traceerbaarheid van de aanwezigheid van vigueur le 1er janvier 2027, devrait donc permettre une
werknemers op de werkplaats. meilleure traçabilité de la présence des travailleurs sur
le lieu de travail.
De minister verduidelijkt dat deze maatregel een Le ministre précise que cette mesure vise un objectif
dubbel doel heeft. Enerzijds zal hij bijdragen tot een double. D’une part, elle contribuera à renforcer la lutte
versterking van de strijd tegen sociale fraude doordat contre la fraude sociale en donnant aux services d’ins-
de inspectiediensten een nauwkeuriger beeld krijgen pection une image plus précise des prestations réellement
van de werkelijk geleverde prestaties. Anderzijds moet effectuées. D’autre part, elle devrait également améliorer
de maatregel ook de veiligheid op de werkplaatsen la sécurité sur les lieux de travail. En cas d’incident ou
verbeteren. In geval van een incident of ongeval is het d’accident, il est en effet essentiel de pouvoir déterminer
```

### chamber-doc-56-1378-024-report-social-affairs-arts-116-129 p-7fc486dba6e7deb19aa02d81 (cited by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
immers essentieel om snel te kunnen vaststellen welke rapidement quelles personnes se trouvaient à un endroit
personen zich op een bepaalde locatie bevinden. Het donné. Le nouveau système permettra aux services
nieuwe systeem zal de controlediensten in staat stel- d’inspection de disposer d’informations plus complètes
len om over meer volledige informatie te beschikken en et d’effectuer des contrôles plus ciblés.
gerichtere controles uit te voeren.
De minister voegt eraan toe dat de hervorming even- Le ministre ajoute que la réforme devrait éga-
eens tot een administratieve vereenvoudiging moet lement conduire à une simplification administrative.
leiden. De voorafgaande registratie zal worden afge- L’enregistrement préalable sera supprimé et la responsa-
schaft en de verantwoordelijkheid van de werkgever bilité de l’employeur consistera essentiellement à veiller
zal er in hoofdzaak in bestaan erop toe te zien dat de à ce que le travailleur soit correctement informé de la
werknemer correct geïnformeerd is over de procedure procédure et à ce qu’il respecte l’obligation d’enregistre-
en dat hij de registratieverplichting naleeft. Het uitvoe- ment. L’arrêté d’exécution a déjà été adopté en première
ringsbesluit werd reeds in eerste lezing goedgekeurd lecture par le Conseil des ministres et sera encore soumis
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
4 DOC 56 1378/024
door de Ministerraad en zal nog worden voorgelegd aux instances compétentes, notamment eu égard à la
aan de bevoegde instanties, met name wat betreft de protection des données à caractère personnel.
bescherming van persoonsgegevens.
Het tweede luik van het ontwerp heeft betrekking op Le deuxième volet du projet concerne les règles
de regels inzake verminderingen van sociale bijdra- relatives à la perte de l’avantage des réductions de
```

### chamber-doc-56-1378-024-report-social-affairs-arts-116-129 p-8022941ba2ffba6aede46692 (context by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
gen in geval van fraude. De minister herinnert eraan cotisations sociales en cas de fraude sociale. Le ministre
dat de huidige wetgeving in bepaalde gevallen toelaat rappelle que la législation actuelle permet dans certains
dat een werkgever die schuldig wordt bevonden aan cas à un employeur reconnu coupable de fraude sociale
sociale fraude, bij een regularisatie toch nog bepaalde de bénéficier malgré tout de certaines réductions de
bijdrageverminderingen kan genieten. Volgens hem cotisations lors d’une régularisation. Selon lui, cette
is deze situatie moeilijk te verantwoorden en creëert situation est difficilement justifiable et elle crée une
zij een ongelijke behandeling tussen werkgevers. De inégalité de traitement entre les employeurs. C’est
nieuwe regeling zal daarom de rechter de mogelijk- pourquoi, la nouvelle réglementation permettra au juge
heid bieden om, naast de bestaande sancties, ook het de prononcer, en plus des sanctions existantes, la perte
verlies van de betrokken bijdrageverminderingen uit te des réductions de cotisations concernées. Dans ce cas,
spreken. In dat geval zal de RSZ deze verminderingen l’ONSS ne pourra plus appliquer ces réductions lors du
niet langer kunnen toepassen bij de herberekening van recalcul des cotisations dues.
de verschuldigde bijdragen.
Het derde luik heeft betrekking op de versterking van Le troisième volet concerne le renforcement de la lutte
de strijd tegen sociale dumping in de transportsector. contre le dumping social dans le secteur des transports.
De bevoegde sociaalinspecteurs zullen de hoedanigheid Les inspecteurs sociaux compétents obtiendront la qualité
van officier van gerechtelijke politie krijgen, waardoor zij d’officier de police judiciaire, grâce à laquelle ils pourront
onder meer onmiddellijk geldboeten zullen kunnen innen notamment percevoir ou consigner immédiatement des
of consigneren in geval van een inbreuk. De minister amendes en cas d’infraction. Le ministre souligne que
onderstreept dat sommige buitenlandse ondernemingen certaines entreprises étrangères échappent aujourd’hui à
```

### council-of-state-advice-79084-checkinatwork-2026-04-15 p-7afb3b54ec56f29da1ac85f2 (context by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
2. Het voor advies voorgelegde ontwerp van koninklijk besluit wijzigt het koninklijk
besluit van 11 februari 2014 ‘tot uitvoering van de artikelen 31ter, § 1, tweede lid en § 3, eerste lid,
31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de wet van
4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en van
```

### council-of-state-advice-79084-checkinatwork-2026-04-15 p-fce0ffc083ee50d5236494c6 (cited by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
artikel 13 van de wet van 27 december 2012 tot invoering van de elektronische registratie van
aanwezigheden op tijdelijke of mobiele bouwplaatsen’ teneinde de mogelijkheid van een
anticipatieve registratie uit te sluiten.1
3. Het ontwerp vindt rechtsgrond in het in de aanhef vermelde artikel 31ter, §§ 1,
tweede lid, en 3,2 van de wet van 4 augustus 1996. Deze bepalingen machtigen de Koning om de
voorwaarden en de nadere regels te bepalen waaraan een elektronisch
aanwezigheidsregistratiesysteem moet beantwoorden, evenals de gelijkwaardige waarborgen
waaraan een alternatieve automatische registratiewijze moet beantwoorden.
Zoals de gemachtigde bevestigde, moet geen beroep worden gedaan op de algemene
uitvoeringsbevoegdheid die de Koning ontleent aan artikel 108 van de Grondwet.
VORMVEREISTEN
4. De gemachtigde bevestigde dat de adviezen van de Hoge Raad voor Preventie en
Bescherming op het Werk en van de Gegevensbeschermingsautoriteit werden gevraagd, maar nog
niet ontvangen.
Indien de aan de Raad van State voorgelegde tekst ten gevolge van het inwinnen van
de voornoemde adviezen nog wijzigingen zou ondergaan,3 moeten de gewijzigde of toegevoegde
bepalingen, ter inachtneming van het voorschrift van artikel 3, § 1, eerste lid, van de wetten op de
Raad van State, aan de afdeling Wetgeving worden voorgelegd.
‡LW-CBE[OEEAE-HJAIEUQ‡
1
```

### council-of-state-advice-79084-checkinatwork-2026-04-15 p-47238a5ef17df6a6de24514b (context by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Deze maatregel hangt samen met de wijzigingen die worden aangebracht in de wet van 4 augustus 1996 ‘betreffende
het welzijn van de werknemers bij de uitvoering van hun werk’ en in het Sociaal Strafwetboek bij de artikelen 120
tot 127 van het door de commissies van de Kamer van volksvertegenwoordigers aangenomen ontwerp van
programmawet (Parl.St. Kamer 2025-26, nr. 56-1378/28).
2
Vermits die paragraaf slechts één lid telt, is het niet zinvol om in de aanhef te verwijzen naar het eerste lid ervan.
3
Namelijk andere wijzigingen dan deze waarvan in dit advies melding wordt gemaakt of dan deze die ertoe strekken
tegemoet te komen aan hetgeen in dit advies wordt opgemerkt.
4/6 advies Raad van State/avis du Conseil d’État 79.084/16
ONDERZOEK VAN DE TEKST
Aanhef
5. De aanhef van het ontwerp dient in overeenstemming te worden gebracht met wat
hiervoor werd opgemerkt over de rechtsgrond ervan.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-ce19e5229ae3e1ee49ea98b4 (context by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Handtekening
Gegeven te Brussel, 16 september 2026.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
De Minister van Sociale Zaken,
F. VANDENBROUCKE
De Minister van Sociale Fraudebestrijding,
R. BEENDERS
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-ab846777014b05c3869023d3 (cited by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Aanhef
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, artikel 31ter, § 1, tweede lid, ingevoegd bij de wet van 8 december 2013, en § 3, ingevoegd bij de wet van 8 december 2013 en gewijzigd bij de wet van 26 december 2022;
Gelet op het koninklijk besluit van 11 februari 2014 tot uitvoering van de artikelen 31ter, § 1, tweede lid en § 3, eerste lid, 31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en van artikel 13 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaatsen;
Gelet op het advies van de inspecteur van Financiën, gegeven op 10 juli 2025;
Gelet op het advies nr. 2.465 van de Nationale Arbeidsraad, gegeven op 21 oktober 2025;
Gelet op de akkoordbevinding van de Minister van Begroting, d.d. 12 februari 2026;
Gelet op advies nr. 281 van de Hoge Raad voor Preventie en Bescherming op het werk, gegeven op 2 juni 2026;
Gelet op het advies van de Gegevensbeschermingsautoriteit nr. 142/2026, gegeven op 1 juli 2026;
Gelet op de regelgevingsimpactanalyse uitgevoerd op 4 februari 2026 overeenkomstig artikelen 6 en 7 van de wet van 15 december 2013 houdende diverse bepalingen inzake administratieve vereenvoudiging;
Gelet op advies nr. 79.084/16 van de Raad van State, gegeven op 15 april 2026, in toepassing van artikel 84, § 1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Op de voordracht van de Minister van Werk, de Minister van Sociale Zaken en de Minister van Sociale Fraudebestrijding en op het advies van de in Raad vergaderde ministers,
Hebben Wij besloten en besluiten Wij :
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-ae5639e65b482feb6b419b21 (context by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Links
https://www.ejustice.just.fgov.be/eli/besluit/2026/09/16/2026201998/justel Link kopiëren
Beeld van de officiële publicatie
PDF geconsolideerde versie
```

### dpa-advice-2026-142-construction-attendance-royal-decree p-290e43fca006fac9d886e69c (context by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
chantiers temporaires ou mobiles. Ce système permet d’identifier les personnes présentes sur
un chantier à un moment déterminé. Cette section fixe également les éléments essentiels des
traitements de données à caractère personnel mis en œuvre dans le cadre de ce système.
3. Cette section a récemment été modifiée par la première section du titre 6 (« Lutte contre la
fraude sociale ») de la loi-programme du 30 mai 2026. Les modifications issues de l’adaptation
antérieure concernent notamment l’obligation d’enregistrement des présences à chaque arrivée
et à chaque départ du chantier, la suppression de la possibilité d’enregistrement préalable à
distance par l’employeur, l’élargissement des catégories de données enregistrées, ainsi que
l’adaptation de la notion d’indépendant.
4. L’Autorité s’est prononcée sur les dispositions précitées de l’avant-projet de loi-programme dans
son avis n°24/2026 du 23 février 20261. A cette occasion, elle a considéré que les
modifications envisagées n’appelaient pas, en tant que telles, d’observations particulières au
regard des principes de protection des données. L’Autorité avait toutefois profité de cette
réforme pour formuler plusieurs observations plus générales relatives, notamment, à la
détermination des finalités des traitements des données à caractère personnel, au délai de
conservation de ces données, à la qualification du responsable du traitement de ces données,
aux transferts de ces données vers les services d’inspection étrangers, ainsi qu’aux habilitations
conférées au Roi.
1
Cet avis est disponible sur https://www.autoriteprotectiondonnees.be/publications/avis-n0-24-2026.pdf
```

### dpa-advice-2026-142-construction-attendance-royal-decree p-fa9db657261f7722d3a8c3f1 (cited by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Avis 142/2026 - 3/4
5. L’Autorité regrette que ces remarques n’aient pas été prises en considération lors de
l’adoption de la loi-programme. Elle renvoie dès lors aux remarques formulées dans son
avis n°24/2026, lesquelles conservent toute leur pertinence.
6. Le projet vise à adapter l’AR du 11 février 2014 afin de tenir compte des modifications
récemment apportées à la loi bien-être. Les adaptations proposées concernent principalement
les modalités d’enregistrement des présences, dès lors que le système ne permet plus un
enregistrement anticipé depuis un autre lieu. L’enregistrement doit désormais être effectué par
la personne concernée elle-même, sur le lieu de travail et en temps réel, au début et à la fin de
son activité.
II. Analyse de la demande d’avis
7. Les modifications apportées par le projet présentent un caractère essentiellement technique et
de mise en concordance avec les adaptations législatives récemment adoptées. Elles consistent
principalement à supprimer ou à adapter les dispositions de l’AR du 11 février 2014
qui se réfèrent à la possibilité d’un enregistrement anticipé des présences.
8. Dans la mesure où le projet n’introduit pas de nouvelles catégories de données à caractère
personnel, ne modifie pas les finalités poursuivies par les traitements de données concernés et
n’apporte pas de changement substantiel aux garanties applicables en matière de protection
des données, l’Autorité considère que celui-ci n’appelle pas d’observation particulière au
regard des règles applicables ne matière de protection des données (en ce compris
```

### dpa-advice-2026-142-construction-attendance-royal-decree p-2a5b1f55f9e824590f2cf451 (context by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
issues du RGPD) et des principes de légalité et de prévisibilité.
9. L’Autorité souhaite toutefois profiter du présent projet afin de formuler une observation relative
à l’article 1er de l’AR du 11 février 2014. Cette disposition prévoit que la banque de données du
système d’enregistrement doit « respecter les standards en matière de sécurité tels qu’ils sont
définis par l’Autorité de protection des données, assurer la sécurité des informations y contenues
et doit être établie et gérée suivant les règles de l’art ».
10. A cet égard, l’Autorité rappelle qu’elle n’est pas compétente pour édicter des normes
générales de sécurité ni des standards en la matière. Elle recommande, en revanche, de
se référer aux normes élaborées par les autorités compétentes en la matière, telles que celles
développées par le Centre for Cybersecurity Belgium (CCB), en particulier le Cyber
Fundamentals Framework. L’Autorité estime opportun que ces normes soient prises en
considération lors de la mise en œuvre du système concerné et que le CCB soit consulté à cette
fin, le cas échéant.
Avis 142/2026 - 4/4
PAR CES MOTIFS,
L’Autorité estime qu’il convient de supprimer la référence, à l’article 1er de l’AR
du 11 février 2014, aux « standards en matière de sécurité tels qu’ils sont
définis par l’Autorité », cette dernière n’étant pas compétente pour éditer des
normes générales en matière de sécurité ;
En outre l’Autorité renvoie aux observations qu’elle a formulées sur la section
```

### programme-act-2022-12-26 p-63bfc0831ceebbe3c3c790cf (context by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Art. 46. Artikel 169 � 1, van dezelfde wet, laatstelijk gewijzigd bij de wet van 5 maart 2017, wordt vervangen als volgt:
" � 1. De documenten, controlemiddelen, systemen van tijdsopvolging, registers, bedoeld bij de artikelen 162 tot 165, en de gegevensbank bedoeld in artikel 24, � 2, van de programmawet van 26 december 2022, worden voor de toepassing van deze afdeling, gelijkgesteld met het document, bedoeld in artikel 160.".
Afdeling 7. - Slotbepaling en inwerkingtreding
```

### programme-act-2022-12-26 p-ecb70b6f1b047791a186efbb (cited by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Art. 47. Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23.
```

### programme-act-2022-12-26 p-9e2f13afb8ba9725839187ef (cited by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Art. 48. Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024.
HOOFDSTUK 2. - Wijzigingen van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders
Afdeling 1. - Aangifte van activiteiten in de Sector van onderhoud
```

### programme-act-2022-12-26 p-a7d96bbf0b5867d464604d0e (context by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Art. 21. Dit hoofdstuk treedt in werking de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt.
TITEL 4. - Werk
HOOFDSTUK 1. - Aanwezigheidsregistratie voor onderhouds- en/of reinigingsactiviteiten
Afdeling 1. - Definities
```

### programme-act-2022-12-26 p-c5fc14d2c5c093cce4712085 (cited by lk-d952d541-6347-4755-81a0-72dac444becd)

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

### programme-act-2022-12-26 p-b4dba33c250c01ca9294a416 (context by lk-d952d541-6347-4755-81a0-72dac444becd)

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

### programme-act-2022-12-26 p-27cb870173d7974c2e43d2a2 (context by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Art. 49.In artikel 30bis, � 9, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, vervangen door de wet van 8 december 2013 en gewijzigd door de wet van 20 juli 2015, worden de volgende wijzigingen aangebracht:
1� [1 het eerste lid wordt aangevuld als volgt:
"De mogelijke beperking van toepassing van � 7, geldt niet voor activiteiten van reiniging en/of onderhoud, zoals gedefinieerd in artikel 22, eerste lid, 2�, van de programmawet van 26 december 2022.";]1
2� [1 het tweede lid wordt aangevuld als volgt:
"De mogelijke beperking van toepassing van � 7, geldt niet voor activiteiten van reiniging en/of onderhoud, zoals gedefinieerd in artikel 22, eerste lid, 2�, van de programmawet van 26 december 2022.".]1
----------
(1)<W 2023-11-05/04, art. 18, 005; Inwerkingtreding : 03-12-2023>
Afdeling 2. - Gelegenheidswerk in de begrafenissector
```

### programme-act-2022-12-26 p-36a8443e6251bdc6c9a52069 (context by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Art. 28. Voor de doeleinden bedoeld in artikel 27, worden de in artikel 25 bedoelde persoonsgegevens niet langer bewaard dan noodzakelijk, met een maximale bewaartermijn die ��n jaar na de verjaring van alle vorderingen die tot de bevoegdheid van de verwerkingsverantwoordelijken behoren en, in voorkomend geval, de integrale betaling van alle hiermee verbonden bedragen niet mag overschrijden.
Onderafdeling 5. - Consultatie en meedelen van de gegevens
```

### programme-act-2022-12-26 p-f456e99a9c83b409c09799f6 (cited by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Art. 29. Onverminderd de toepassing van artikel 14 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid, mogen de sociale inspecteurs en de instellingen van sociale zekerheid, op voorwaarde van een voorafgaande beraadslaging vanwege de kamer sociale zekerheid en gezondheid van het informatieveiligheidscomit�, bedoeld in artikel 41 van voormelde wet, de gegevens die opgenomen zijn in het registratiesysteem raadplegen, onderling uitwisselen en gebruiken in het kader van de uitoefening van de hun krachtens de wet toegewezen opdrachten.
```

### programme-act-2022-12-26 p-df98e0635a0002978e29035e (context by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Art. 30. Onverminderd de toepassing van de artikelen 182 en 183 van de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens mogen de sociale inspecteurs, op eigen initiatief of op verzoek, de in artikel 29 bedoelde gegevens meedelen aan buitenlandse inspectiediensten.
Onderafdeling 6. - Recht tot toegang en rechtzetting
```

