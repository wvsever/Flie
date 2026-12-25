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
  "seconds": 18.1,
  "detail": "run by the remote factory executor at e521f059922a6b845ccb90e8ddfcf14d31ac8333"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.7,
  "detail": "run by the remote factory executor at e521f059922a6b845ccb90e8ddfcf14d31ac8333"
 }
]
```

## lk-0325382a-5fa8-40db-9502-4ecf529db6a4

- inputSha256: `3585a813ddf2906a45105b910d3afd05000eda8c3f195b962f88c9052dd4ae9c`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-bb745408580e498276a93947 (context), flemish-energy-decree-2009/p-5af851b30e6a433aad9e3ebd (cited), flemish-energy-decree-2009/p-df1add3a1a9b777cbb0dce5d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0325382a-5fa8-40db-9502-4ecf529db6a4","kind":"deadline","title":"Designated officials notify their decision on a fine remission, reduction or deferral request within 30 days, once extendable by 30 days by reasoned registered letter; otherwise the request is deemed granted (Flemish Energy Decree art. 13.4.4 § 2, third and fourth paragraphs)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-5af851b30e6a433aad9e3ebd","versionId":"1540874","versionStart":"2026-03-21","quote":"§ 2. De ambtenaren, daartoe aangewezen door de Vlaamse Regering, beslissen over de gemotiveerde verzoeken om kwijtschelding, vermindering of uitstel van betaling van de administratieve geldboeten, vermeld in artikel 13.4.1, § 1, §§ 3, 4, 5, 6, 7 en 8, artikel 13.4.2, § 1, artikel 13.4.2/1, artikel 13.4.2/2 en artikel 13.4.3, § 1, die de betrokkene met een aangetekende brief aan hen richt. Het verzoek schorst de bestreden beslissing."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-5af851b30e6a433aad9e3ebd","versionId":"1540874","versionStart":"2026-03-21","quote":"De beslissing van de daartoe door de Vlaamse Regering aangewezen ambtenaren wordt binnen dertig dagen, te rekenen vanaf de datum van de afgifte op de post van het in het eerste lid vermelde verzoek, ter kennis gebracht van de indiener van het verzoekschrift. Met een met redenen omklede aangetekende brief, gericht aan de indiener van het verzoek, kan de bevoegde ambtenaar de voormelde termijn eenmalig verlengen met dertig dagen."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-5af851b30e6a433aad9e3ebd","versionId":"1540874","versionStart":"2026-03-21","quote":"Als de beslissing niet binnen de gestelde termijn is verzonden, wordt het verzoek geacht te zijn ingewilligd."}],"actor":{"text":"Officials designated by the Flemish Government who decide on reasoned requests for remission, reduction or deferral of payment of the administrative fines listed in art. 13.4.4, § 2.","evidenceIds":["e1","e2"]},"action":{"text":"Notify the decision to the person who filed the request within thirty days from the date of posting of the request. By a reasoned registered letter addressed to the person who filed the request, the competent official may extend that period once by thirty days. If the decision is not sent within the period, the request is deemed granted.","evidenceIds":["e2","e3"]},"conditions":[{"text":"A reasoned request concerning a fine listed in art. 13.4.4, § 2, first paragraph (art. 13.4.1, § 1, §§ 3, 4, 5, 6, 7 and 8, art. 13.4.2, § 1, art. 13.4.2/1, art. 13.4.2/2 and art. 13.4.3, § 1) was sent to the officials by registered letter.","evidenceIds":["e1"]}],"timing":[{"text":"Within 30 days from the date of posting of the request; extendable once by 30 days by reasoned registered letter to the applicant.","evidenceIds":["e2"]}],"limitations":["The fined person's request, its 15-day period and its suspensive effect (art. 13.4.4, § 2, first and second paragraphs) are in lk-1ee215c6-95f9-4af0-a893-dd6b185612de.","A construction company that was fined and filed the request is the applicant and the beneficiary of a deemed grant, not the addressee of this duty.","Which officials are designated for each listed fine was not established: the Energiebesluit of 19 November 2010, art. 11.2.4, fourth paragraph (version 1414555 from 1 January 2021), names the head of VEKA for these requests in an article on the art. 13.4.2 fines; other designations are not archived, so they are UNKNOWN.","LR5 improvement 2026-12-25: created as the decision-side successor of lk-f1993458-f6e7-4a14-9f63-a95dbebde12d after two final reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-5b86c1b439f675bf58a9d0d1, finding f1) found that record joined the fined person's 15-day request and the designated officials' 30-day decision with deemed grant.","Archived Codex wording only (version 1540874 from 21 March 2026, no end date, no future version archived). Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f1993458-f6e7-4a14-9f63-a95dbebde12d","evidenceIds":["e2","e3"],"note":"Atomic successor: art. 13.4.4, § 2, third and fourth paragraphs (decision within 30 days, one reasoned registered extension, deemed grant)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-21","evidenceIds":["e2","e3"],"note":"Start of the archived Codex Vlaanderen version of art. 13.4.4 of the Energy Decree, which holds the 30-day term, its extension and the deemed grant. The act that made this version is not archived, so what it changed is unknown. A similar decision term may have applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived Codex version; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-0cf09d12-dd58-4d4d-a426-fa0d67248010

- inputSha256: `a3f95183de1139ee7822a81b3cab03208870dd7990316f5d91800fbf3fb00245`
- dependencyDigests: `{}`
- passages: flemish-energy-ministerial-decision/p-e5522f5806fd40bcf597620a (context), flemish-energy-ministerial-decision/p-f769ea18e0e9b6bf410e5858 (cited), flemish-energy-ministerial-decision/p-62726b0f7d7f5a94f9db1e6a (context), flemish-energy-decree-2010/p-7baaf2b6af4214a392e95e10 (context), flemish-energy-decree-2010/p-861e5094a466b0dcb66f7439 (cited), flemish-energy-decree-2010/p-50c960768fc6ef558498d9b7 (context), flemish-energy-decree-2009/p-158fb67c86e039bc42fb7c00 (context), flemish-energy-decree-2009/p-8bc2c9b2c1a2e315278cdd43 (cited), flemish-energy-decree-2009/p-f515228711689769dde7cf2a (context), flemish-energy-ministerial-decision/p-e1cf240bbdbc69cf70923f55 (context), flemish-energy-ministerial-decision/p-58cdedbb6a1e4cc97a292646 (cited), flemish-energy-ministerial-decision/p-a9a95db33ddb36e0d082c828 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0cf09d12-dd58-4d4d-a426-fa0d67248010","kind":"exception","title":"Ministerial decree of 28 December 2018 on energy performance, art. 54 (version from 1 January 2019): agricultural buildings with low energy demand are exempt from the EPB requirements of the Energy Decree of 19 November 2010","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-ministerial-decision","passageId":"p-f769ea18e0e9b6bf410e5858","quote":"Artikel 54. ( 01/01/2019 - ... )"},{"id":"e2","sourceId":"flemish-energy-ministerial-decision","passageId":"p-f769ea18e0e9b6bf410e5858","quote":"Landbouwgebouwen met lage energiebehoefte zijn vrijgesteld van de geldende EPB-eisen, vermeld in het Energiebesluit van 19 november 2010."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-861e5094a466b0dcb66f7439","versionId":"1483052","versionStart":"2023-09-07","quote":"Gebouwen van landbouwbedrijven met een lage energiebehoefte en gebouwen van landbouwbedrijven die in gebruik zijn bij een sector die onder een energiebeleidsovereenkomst inzake energieprestatie valt, met uitzondering van EPW- en EPN-eenheden, kunnen worden vrijgesteld van een of meer van de EPB-eisen, vermeld in dit hoofdstuk."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-8bc2c9b2c1a2e315278cdd43","versionId":"1445195","versionStart":"2022-04-09","quote":"De Vlaamse Regering kan vrijstellingen of afwijkingen toestaan op de door haar vastgestelde EPB-eisen :"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-8bc2c9b2c1a2e315278cdd43","versionId":"1445195","versionStart":"2022-04-09","quote":"8° voor niet voor bewoning bestemde gebouwen van landbouwbedrijven met een lage energiebehoefte en niet voor bewoning bestemde gebouwen van landbouwbedrijven die in gebruik zijn bij een sector die onder een energiebeleidsovereenkomst inzake energieprestatie valt;"},{"id":"e6","sourceId":"flemish-energy-ministerial-decision","passageId":"p-58cdedbb6a1e4cc97a292646","quote":"Artikel 1. ( 01/01/2024 - ... )"},{"id":"e7","sourceId":"flemish-energy-ministerial-decision","passageId":"p-58cdedbb6a1e4cc97a292646","quote":"In dit besluit wordt verstaan onder:"},{"id":"e8","sourceId":"flemish-energy-ministerial-decision","passageId":"p-58cdedbb6a1e4cc97a292646","quote":"15° landbouwgebouw met lage energiebehoefte: elk gebouw of gebouwdeel van een landbouwbedrijf dat geen EPW-eenheid, EPN-eenheid, serre voor warme teelten, gebouw voor energie-intensieve productie-, bewaring en/of primaire behandeling van plantaardige producten, varkensstal of pluimveestal is;"}],"actor":{"text":"No person is addressed: art. 54 exempts the qualifying agricultural building itself from the applicable EPB requirements.","evidenceIds":["e2"]},"action":{"text":"The applicable EPB requirements do not apply to the building.","evidenceIds":["e2"]},"conditions":[{"text":"The building or building part qualifies under the definition of art. 1, 15° (version from 1 January 2024): every building or building part of an agricultural business that is not an EPW unit, an EPN unit, a greenhouse for warm cultivation, a building for energy-intensive production, storage and/or primary treatment of plant products, a pig house or a poultry house.","evidenceIds":["e6","e7","e8","e2"]},{"text":"Context from the higher rules: the Energy Decree of 8 May 2009, art. 11.1.4, 8° (version from 9 April 2022) lets the Flemish Government exempt agricultural buildings not intended for habitation with a low energy demand; the Energy Order of 19 November 2010, art. 9.1.22/1 (version from 7 September 2023) says such buildings may be exempted from one or more EPB requirements, except EPW and EPN units.","evidenceIds":["e4","e5","e3"]}],"timing":[{"text":"Article version from 1 January 2019.","evidenceIds":["e1"]},{"text":"The definition in art. 1, 15° is quoted in its version from 1 January 2024; the wording that applied between 1 January 2019 and 1 January 2024 is not archived.","evidenceIds":["e6"]}],"limitations":["Archived Codex Vlaanderen consolidation of the ministerial decree of 28 December 2018 on energy performance (SHA-256 c6b1c52a…); linked annex files were not acquired. Article start dates are those shown in the archive; whether the version is still in force on 9 December 2026 was not verified.","'Landbouwgebouw met lage energiebehoefte' is defined in art. 1, 15° of the same ministerial decree (version from 1 January 2024); the definition excludes EPW and EPN units, greenhouses for warm cultivation, buildings for energy-intensive production, storage and/or primary treatment of plant products, pig houses and poultry houses, so art. 54 does not cover them. This is consistent with Energiebesluit art. 9.1.22/1 (version from 7 September 2023), which excludes EPW and EPN units, and with the limit of Energy Decree art. 11.1.4, 8° (version from 9 April 2022) to agricultural buildings not intended for habitation. The definition that applied to files before 1 January 2024 is not archived and stays UNKNOWN.","Whether a given building qualifies is decided by the declarant, EPB reporter and authority, not by Flie.","Art. 54 does not address contractors; a contractor building such a shed is concerned only in that the EPB requirements do not apply to the building.","LR5 improvement 2026-12-24: two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-13abb346ef682f8d80cc65cf) found the record said the term was undefined and the EPW/EPN question open, although art. 1, 15° of the same ministerial decree defines it; the definition is added as evidence and condition, the limitation is corrected, and contractors are removed as actor. Quotations re-checked against the archived text.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e6","e7","e8"],"note":"Latest start among the parts used: the definition of an agricultural building with low energy demand (art. 1, 15° of the ministerial decree of 28 December 2018) has its archived wording from 1 January 2024. The exemption in art. 54 is archived from 1 January 2019, but the definition that applied until the end of 2023 is not archived. The enabling articles are archived from 9 April 2022 and 7 September 2023. Which definition governs a file from before 2024 was not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-1ee215c6-95f9-4af0-a893-dd6b185612de

- inputSha256: `d271c4c012c506d8903572885ff1a088468f50c6cc4148b44207b13bb2033e36`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-b6117e7715c8c1b35795051d (context), flemish-energy-decree-2009/p-bb745408580e498276a93947 (cited), flemish-energy-decree-2009/p-5af851b30e6a433aad9e3ebd (cited), flemish-energy-decree-2009/p-df1add3a1a9b777cbb0dce5d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1ee215c6-95f9-4af0-a893-dd6b185612de","kind":"deadline","title":"Fined person sends a reasoned request for remission, reduction or deferral of payment of a listed Flemish energy administrative fine by registered letter within 15 days; the request suspends the decision (Flemish Energy Decree art. 13.4.4 § 2, first and second paragraphs)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-bb745408580e498276a93947","versionId":"1540874","versionStart":"2026-03-21","quote":"§ 1. De betrokkene wordt van de beslissing tot het opleggen van de administratieve geldboete in kennis gesteld met een aangetekende brief met bericht van ontvangst."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-5af851b30e6a433aad9e3ebd","versionId":"1540874","versionStart":"2026-03-21","quote":"§ 2. De ambtenaren, daartoe aangewezen door de Vlaamse Regering, beslissen over de gemotiveerde verzoeken om kwijtschelding, vermindering of uitstel van betaling van de administratieve geldboeten, vermeld in artikel 13.4.1, § 1, §§ 3, 4, 5, 6, 7 en 8, artikel 13.4.2, § 1, artikel 13.4.2/1, artikel 13.4.2/2 en artikel 13.4.3, § 1, die de betrokkene met een aangetekende brief aan hen richt. Het verzoek schorst de bestreden beslissing."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-5af851b30e6a433aad9e3ebd","versionId":"1540874","versionStart":"2026-03-21","quote":"De in het eerste lid vermelde verzoeken worden binnen vijftien dagen, te rekenen vanaf de datum van de afgifte op de post van de in § 1, vermelde aangetekende brief, gericht aan de daartoe door de Vlaamse Regering aangewezen ambtenaren."}],"actor":{"text":"Person concerned (betrokkene) on whom an administrative fine listed in art. 13.4.4, § 2, was imposed (art. 13.4.1, § 1, §§ 3, 4, 5, 6, 7 and 8, art. 13.4.2, § 1, art. 13.4.2/1, art. 13.4.2/2 and art. 13.4.3, § 1).","evidenceIds":["e2"]},"action":{"text":"Send a reasoned request for remission, reduction or deferral of payment of the fine by registered letter to the officials designated by the Flemish Government, within fifteen days from the date of posting of the registered letter of art. 13.4.4, § 1. The request suspends the contested decision.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The fine is one of those listed in art. 13.4.4, § 2, first paragraph: art. 13.4.1, § 1, §§ 3, 4, 5, 6, 7 and 8, art. 13.4.2, § 1, art. 13.4.2/1, art. 13.4.2/2 and art. 13.4.3, § 1.","evidenceIds":["e2"]},{"text":"The decision imposing the fine was notified by registered letter with acknowledgement of receipt (art. 13.4.4, § 1).","evidenceIds":["e1"]}],"timing":[{"text":"Within 15 days from the date of posting of the § 1 registered letter.","evidenceIds":["e3"]}],"limitations":["The officials' decision period, its extension and the deemed grant (art. 13.4.4, § 2, third and fourth paragraphs) are in lk-0325382a-5fa8-40db-9502-4ecf529db6a4.","Separate remedies not stated here: the ten-day registered-letter notice of material errors and calculation errors for fines calculated under arts. 13.4.1, § 2, 13.4.2, § 2 and 13.4.3, § 2 (art. 13.4.4, § 3), and the payment period and deferral of § 5 (lk-0b7217f0-81d4-4656-8ca6-4361c905c44c). Not a general appeal period.","Computation of the period, proof of posting and the consequence of a late request are not stated in art. 13.4.4, § 2, and are UNKNOWN here.","LR5 improvement 2026-12-25: created as the request-side successor of lk-f1993458-f6e7-4a14-9f63-a95dbebde12d after two final reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-5b86c1b439f675bf58a9d0d1, finding f1) found that record joined the fined person's 15-day request and the designated officials' 30-day decision with deemed grant.","Archived Codex wording only (version 1540874 from 21 March 2026, no end date, no future version archived). Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f1993458-f6e7-4a14-9f63-a95dbebde12d","evidenceIds":["e2","e3"],"note":"Atomic successor: art. 13.4.4, § 2, first and second paragraphs (reasoned registered request within 15 days, suspensive effect)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-21","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of art. 13.4.4 of the Energy Decree. It holds the notice of the fine (§ 1), the list of fines open to a request and the 15-day term (§ 2). The act that made this version is not archived, so it is unknown whether the list of fines or the term changed on that day. Fines notified earlier may fall under an older text."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived Codex version; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-20462924-fad4-43c3-b28b-78b69c1de3de

- inputSha256: `8d39c37d76397643f003656ed5e285778695371ea67cdf8040051c9c2209a787`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-59bba2c9e71928c630db4b7f (context), flemish-energy-decree-2009/p-10d34c303408476458c499da (cited), flemish-energy-decree-2009/p-2a3769da145e3e7ec711719e (context), flemish-energy-decree-2009/p-fec35aa385277d88b870c83e (context), flemish-energy-decree-2009/p-ee9fc4812325e08dc7241f7a (cited), flemish-energy-decree-2009/p-3d8f30a5d798ef5271921ad0 (cited), flemish-energy-decree-2009/p-da7b2b1d538e7eaf6bd0d364 (context), flemish-energy-decree-2009/p-ee8bcc74ff7873c4df4fdd11 (context), flemish-energy-decree-2009/p-fb6a1a2525d03ee23247fc14 (cited), flemish-energy-decree-2009/p-29b0d3c668ddc8c562597b08 (cited), flemish-energy-decree-2009/p-3a5dd6497585204cfd8687e7 (context), flemish-energy-decree-2009/p-1d5a7db94426f6be2a769d04 (context), flemish-energy-decree-2009/p-038f77b021a70c7b45a68ea0 (cited), flemish-energy-decree-2009/p-2b6fd0d3ae6c2299b1d87e95 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-20462924-fad4-43c3-b28b-78b69c1de3de","kind":"financial","title":"Energiedecreet art. 13.4.5, § 5 (version from 21 March 2026): when an EPB declaration is filed late or not at all and the declarant ignores VEKA notice, VEKA imposes a declaration fine (EUR 1,000 plus EUR 1 per m³, maximum EUR 10,000), then a daily fine of EUR 10, and, if a control shows unmet EPB requirements, double the art. 13.4.6 fine","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-10d34c303408476458c499da","versionId":"1540875","versionStart":"2026-03-21","quote":"§ 5. Als een EPB-aangifte laattijdig of helemaal niet wordt ingediend, maant het VEKA de aangifteplichtige aan om binnen een gestelde termijn de betreffende verplichtingen na te leven."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-10d34c303408476458c499da","versionId":"1540875","versionStart":"2026-03-21","quote":"Als de aangifteplichtige bij het verstrijken van de termijn, vermeld in het eerste lid, in gebreke blijft, legt het VEKA de aangifteplichtige een administratieve geldboete op. Die administratieve geldboete bedraagt 1000 euro voor elke EPB-aangifte die niet of te laat is ingediend, vermeerderd met 1 euro per kubieke meter nieuw gecreëerd beschermd volume of bij renovatie of functiewijziging nieuw gecreëerd beschermd volume. Het VEKA legt ook een nieuwe termijn vast waarin de betreffende verplichting moet worden nageleefd. De maximale boete bedraagt 10.000 euro per EPB-aangifte die niet of te laat is ingediend."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-10d34c303408476458c499da","versionId":"1540875","versionStart":"2026-03-21","quote":"Als de aangifteplichtige bij het verstrijken van de termijn, vermeld in het tweede lid, in gebreke blijft, legt het VEKA de aangifteplichtige een administratieve geldboete op in de vorm van een dwangsom. Die bedraagt 10 euro per dag dat de in het tweede lid vermelde termijn wordt overschreden."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-10d34c303408476458c499da","versionId":"1540875","versionStart":"2026-03-21","quote":"Als de aangifteplichtige bij het verstrijken van de termijn, vermeld in het eerste lid, in gebreke blijft en uit een controle blijkt dat de EPB-eisen niet werden gerespecteerd, legt het VEKA, naast de administratieve geldboete, vermeld in het tweede lid, de aangifteplichtige een administratieve geldboete op die het dubbele bedraagt van de administratieve geldboete die berekend is volgens de bepalingen van artikel 13.4.6. Voor de bepaling van die administratieve geldboete worden daarbij de waarden die vastgesteld zijn in de EPB-aangifte, vervangen door de waarden vastgesteld bij controle."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-ee9fc4812325e08dc7241f7a","versionId":"1462758","versionStart":"2023-04-01","quote":"§ 1. Als er voor een gebouw EPB-eisen gelden volgens artikel 11.1.1, § 1, is de houder van de omgevingsvergunning voor stedenbouwkundige handelingen of de meldingsplichtige de aangifteplichtige."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-3d8f30a5d798ef5271921ad0","versionId":"1462758","versionStart":"2023-04-01","quote":"§ 2. In afwijking van paragraaf 1 is bij een overeenkomst tussen een promotor-bouwheer en een natuurlijke persoon of een rechtspersoon, en die tot doel heeft een gebouw te verkopen, te bouwen of te verbouwen, de promotor-bouwheer altijd de aangifteplichtige, tenzij aan de volgende drie voorwaarden is voldaan:"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-fb6a1a2525d03ee23247fc14","versionId":"1490038","versionStart":"2023-12-17","quote":"Het VEKA vestigt de administratieve geldboete pas als de totale administratieve geldboete die opgelegd wordt op basis van dit artikel, ten minste 250 euro bedraagt."},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-29b0d3c668ddc8c562597b08","versionId":"1490038","versionStart":"2023-12-17","quote":"De maximale boete bedraagt 25 euro per m3 nieuw gecreëerd beschermd volume en 10 euro per m3 beschermd volume dat gerenoveerd wordt of een functiewijziging ondergaat."},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-038f77b021a70c7b45a68ea0","versionId":"1490045","versionStart":"2023-12-17","quote":"1.9 Bepaling van het beschermd volume als de EPB-aangifte niet voldoet aan de voorwaarden voor de vorm en de inhoud of als de EPB-aangifte niet of laattijdig wordt ingediend."},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-038f77b021a70c7b45a68ea0","versionId":"1490045","versionStart":"2023-12-17","quote":"Het beschermd volume wordt overgenomen uit de ingediende startverklaring met voorafberekening. Bij het ontbreken van de startverklaring wordt het beschermd volume berekend op basis van de vergunningsplannen of wordt het totaal volume van het gebouw overgenomen uit het statistisch formulier bij de stedenbouwkundige vergunning of het aanvraagformulier bij de omgevingsvergunning voor stedenbouwkundige handelingen. Als het gebouw verschillende EPB-eenheden omvat waarvoor een EPB-aangifte moet worden ingediend, wordt het volume per EPB-eenheid bepaald door het totaal volume van het gebouw forfaitair te verminderen met 10 % (ingenomen volume gemeenschappelijke delen) en daarna te delen door het aantal EPB-eenheden."}],"actor":{"text":"The aangifteplichtige (EPB declarant): under art. 11.1.9, § 1, first paragraph (version from 1 April 2023), the holder of the environmental permit for urban-development acts or the person who made the notification; the declarant role can pass to a new owner or permit holder under § 1, second paragraph, and under § 2 a promotor-bouwheer is always the declarant in an agreement to sell, build or renovate a building unless the three conditions of § 2 are met. A contractor carrying out the works is the declarant only if it holds one of these roles.","evidenceIds":["e1","e5","e6"]},"action":{"text":"VEKA imposes, in steps: a declaration fine; then a daily coercive fine; and, where a control shows the EPB requirements were not met, an additional fine of double the fine calculated under art. 13.4.6.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"Start: an EPB declaration is filed late or not at all, and VEKA gives the declarant formal notice to comply within a set period (the first period). Compliance within the first period avoids the fines of § 5.","evidenceIds":["e1","e2","e4"]},{"text":"Declaration fine: the declarant is still in default when the first period expires. The fine is EUR 1,000 for each EPB declaration not filed or filed late, plus EUR 1 per m³ of newly created protected volume or, in renovation or change of use, newly created protected volume, with a maximum of EUR 10,000 per declaration. VEKA also sets a new (second) period.","evidenceIds":["e2"]},{"text":"Daily coercive fine: the declarant is still in default when the second period expires; EUR 10 per day by which the second period is exceeded. The EUR 10,000 maximum is stated for the declaration fine; § 5 states no maximum for the daily fine.","evidenceIds":["e3","e2"]},{"text":"Additional fine: the declarant is still in default when the first period expires and a control shows the EPB requirements were not met. In addition to the declaration fine, VEKA imposes double the fine calculated under art. 13.4.6, replacing the values in the EPB declaration by the values established at the control.","evidenceIds":["e4"]},{"text":"Art. 13.4.6, § 1 (version from 17 December 2023) is imposed only if the total fine under that article is at least EUR 250, and its maximum is EUR 25 per m³ newly created protected volume and EUR 10 per m³ protected volume that is renovated or changes use. § 5 does not say whether this minimum and maximum apply before or after the doubling.","evidenceIds":["e4","e7","e8"]},{"text":"Protected volume when the declaration is late or missing (annex, point 1.9, version from 17 December 2023): taken from the start declaration with pre-calculation; without a start declaration, calculated from the permit plans or taken as the total building volume from the statistical form or permit application form; for a building with several EPB units, the total volume less a flat 10 % for common parts, divided by the number of units.","evidenceIds":["e9","e10"]}],"quantities":[{"text":"Declaration fine EUR 1,000 per declaration plus EUR 1 per m³ protected volume as described, maximum EUR 10,000 per declaration; daily fine EUR 10 per day; additional fine twice the art. 13.4.6 amount.","evidenceIds":["e2","e3","e4"]}],"limitations":["Source: Energiedecreet (flemish-energy-decree-2009), art. 13.4.5, § 5, Codex Vlaanderen version 1540875 from 21 March 2026; art. 13.4.6 and annex part 1 in versions from 17 December 2023; art. 11.1.9 in the version from 1 April 2023. Earlier versions of § 5 and the Belgian Official Gazette texts were not read, so the rules for older files stay UNKNOWN.","The filing deadline that makes an EPB declaration late is not stated in this record; the declarant rules are held in lk-f4973d45-4205-449f-89b7-24f68ba81717, lk-f6089f0e-d079-4ac3-bbc8-7833b456f45e and lk-bf47cf8c-d3d9-4bab-9b25-89d17fc1c729. The art. 13.4.6 deviation rates and the annex calculations are not reproduced; do not compute the additional fine without the full art. 13.4.6, the annex and the control values.","LR5 improvement 2026-12-24: GPT-6.2 initial reviews (chatgpt-p1-011-20261212 and chatgpt-p1-011-20261214-review) found the phrase \"at the stated stage\" hid that the additional fine follows default at the first notice period, that the declarant role test, the art. 13.4.6 limits and the annex point 1.9 volume rule were missing; blind Opus remarks (claude-w25-rev-a and claude-w25-rev-b) noted the omitted renovation or change-of-use volume wording and the three triggers. Each step now has its own condition, with art. 11.1.9, art. 13.4.6 and annex point 1.9 quoted. Quotations re-checked against the archived text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-21","evidenceIds":["e1","e2","e3","e4"],"note":"Latest start among the quoted parts: art. 13.4.5, § 5 of the Energy Decree, with the notice, the amounts and the daily fine, is archived in its version from 21 March 2026. Art. 11.1.9 (declarant) dates from 1 April 2023; art. 13.4.6 and point 1.9 of the annex from 17 December 2023. The act behind the 2026 version is not archived. The amounts of § 5 may be older, but this is not proven."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived Codex version; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-2ae0ca5f-3c23-4aab-b70d-02da76ec9170

- inputSha256: `38541253c0428da1235aad6f73a8b442cb2547fa5ac9f5ef81f55d8bbf7cc961`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-e3a5f79baf5c9e7e478f5bfe (context), flemish-energy-decree-2009/p-9c18a48977803fd916414ca1 (cited), flemish-energy-decree-2009/p-99e5af68e6edc6cf584259e7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2ae0ca5f-3c23-4aab-b70d-02da76ec9170","kind":"deadline","title":"Energy Decree art. 13.4.7/1, § 2 (version from 21 March 2026): within thirty days after service of the VEKA decision, the EPB reporter concerned may appeal to the minister by registered letter with acknowledgement of receipt and may ask to be heard; the minister or delegate decides within thirty days from receipt of the appeal, failing which the appeal is deemed granted","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-9c18a48977803fd916414ca1","versionId":"1540877","versionStart":"2026-03-21","quote":"§ 2. Binnen een termijn van dertig dagen na de betekening van de beslissing van het VEKA, kan de betrokken verslaggever bij wege van aangetekend schrijven met ontvangstbewijs beroep aantekenen bij de minister. De verslaggever kan vragen om gehoord te worden."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-9c18a48977803fd916414ca1","versionId":"1540877","versionStart":"2026-03-21","quote":"De minister of zijn gemachtigde neemt een beslissing binnen een termijn van dertig dagen, die ingaat op de dag waarop het beroep is ontvangen."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-9c18a48977803fd916414ca1","versionId":"1540877","versionStart":"2026-03-21","quote":"Als de minister of zijn gemachtigde zijn beslissing niet heeft betekend binnen de in het vorige lid bepaalde termijn, wordt ervan uitgegaan dat het beroep werd ingewilligd."}],"actor":{"text":"The EPB reporter (verslaggever) concerned by a VEKA decision, as appellant; the minister or the minister's delegate, as the authority deciding the appeal.","evidenceIds":["e1","e2"]},"action":{"text":"The reporter concerned may appeal against the VEKA decision to the minister by registered letter with acknowledgement of receipt, and may ask to be heard. The minister or delegate decides on the appeal.","evidenceIds":["e1","e2"]},"timing":[{"text":"Appeal within thirty days after service (betekening) of the VEKA decision. The minister or delegate decides within thirty days, starting on the day the appeal is received; if no decision is served within that period, the appeal is deemed granted.","evidenceIds":["e1","e2","e3"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-8748ce22-93c8-4aee-b9c3-362b725f28fc, which the Opus final reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b1596bb418c51c2d51979892) found joined independently amendable rules of Energy Decree art. 13.4.7/1. Successors: lk-8a4d1789-3d32-43f0-b17a-0ff527914e45 (§ 1, first paragraph: examination after repeated errors), lk-8bfdafae-308a-4750-ae2c-90497422f201 (§ 1, second paragraph, first sentence: suspension or withdrawal), lk-7ba40caa-ce46-4e5f-b210-a2e85e4b930c (§ 1, second paragraph, second sentence, and fourth paragraph: Flemish Government powers on lifting a suspension) and lk-2ae0ca5f-3c23-4aab-b70d-02da76ec9170 (§ 2: appeal to the minister). Quotations copied from the original and re-checked against the archived text.","§ 2 speaks of 'de beslissing van het VEKA' without naming the decisions; the decisions VEKA takes under § 1 of the same article are those of lk-8a4d1789-3d32-43f0-b17a-0ff527914e45 and lk-8bfdafae-308a-4750-ae2c-90497422f201, and whether § 2 also covers other VEKA decisions is not stated (UNKNOWN). Whether an appeal suspends the decision is not stated in the text (UNKNOWN).","The amending decrees behind the art. 13.4.7/1 version from 21 March 2026 are not archived, so their transitional rules were not read.","The addressee is the recognised reporter, not the contractor. Do not apply this record to ordinary construction contractors.","Independent review required. No executable rule; empty collections do not imply absence."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8748ce22-93c8-4aee-b9c3-362b725f28fc","evidenceIds":["e1"],"note":"Atomic successor: Energy Decree art. 13.4.7/1, § 2 (appeal to the minister, deemed grant)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-21","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of art. 13.4.7/1 of the Energy Decree, whose § 2 holds the appeal to the minister. The article was inserted by art. 24 of the decree of 18 November 2011, but the archived copy of that act shows only the start of § 1, so the age of the appeal rule is not proven."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived Codex version; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-37e7279f-d1f8-4723-b71b-e666aec9fba3

- inputSha256: `3eb2df911f1dd0cda377353f13db18387dd8729de6ab4cb543798e16f87a25f9`
- dependencyDigests: `{"lk-fa710dd1-de81-4f31-94ea-a18eec06d186": "82590bc8f5c94d25bc4a0f23ef76d7fa8f75375542466b417aefb4f2bc82740b"}`
- passages: flemish-energy-decree-2010/p-699d0fa4901312a54e95c50f (context), flemish-energy-decree-2010/p-5c69255d59a4c361b4c4bcc3 (cited), flemish-energy-decree-2010/p-b8eba2b4a4bbfa5b893cef2d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-37e7279f-d1f8-4723-b71b-e666aec9fba3","kind":"exception","title":"Energiebesluit art. 9.2.6/2, third and fourth paragraphs (version from 7 September 2023): a large non-residential unit demolished as a whole need not hold the continuous valid non-residential EPC required from 1 January 2024, 2025 or 2026 if a permit covering demolition has been granted, VEKA is notified at the latest one month before the duty takes effect (or before the EPC must be renewed) and the end of the demolition works is proved within five years after the permit","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-5c69255d59a4c361b4c4bcc3","versionId":"1483079","versionStart":"2023-09-07","quote":"Alle grote niet-residentiële eenheden beschikken continu over een geldig energieprestatiecertificaat voor niet-residentiële gebouwen en dit vanaf de hierna volgende data:"},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-5c69255d59a4c361b4c4bcc3","versionId":"1483079","versionStart":"2023-09-07","quote":"de politiezones; de hulpverleningszones en de overheidsbedrijven: 1 januari 2024;"},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-5c69255d59a4c361b4c4bcc3","versionId":"1483079","versionStart":"2023-09-07","quote":"2° de grote niet-residentiële eenheden ander dan vermeld in punt 1°, met een bruikbare vloeroppervlakte groter dan of gelijk aan 1000 m2: 1 januari 2025;"},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-5c69255d59a4c361b4c4bcc3","versionId":"1483079","versionStart":"2023-09-07","quote":"3° de grote niet-residentiële eenheden ander dan vermeld in punt 1°, met een bruikbare vloeroppervlakte kleiner dan 1000 m2: 1 januari 2026."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-5c69255d59a4c361b4c4bcc3","versionId":"1483079","versionStart":"2023-09-07","quote":"In afwijking van het eerste lid hoeven grote niet-residentiële eenheden die in hun geheel afgebroken worden niet te voldoen aan de verplichting, vermeld in het eerste lid, als cumulatief voldaan wordt aan de volgende voorwaarden:"},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-5c69255d59a4c361b4c4bcc3","versionId":"1483079","versionStart":"2023-09-07","quote":"1° voor de sloop van de grote niet-residentiële eenheid is een omgevingsvergunning verleend dat het aspect afbraak bevat conform in artikel 4.2.1, 1°, c) van de Vlaamse Codex Ruimtelijke Ordening;"},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-5c69255d59a4c361b4c4bcc3","versionId":"1483079","versionStart":"2023-09-07","quote":"meldt dat bij het VEKA uiterlijk één maand voor de verplichting, vermeld in het eerste lid, in werking treedt, of in voorkomend geval, één maand voordat het energieprestatiecertificaat vernieuwd moet worden;"},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-5c69255d59a4c361b4c4bcc3","versionId":"1483079","versionStart":"2023-09-07","quote":"bewijst uiterlijk binnen vijf jaar nadat de omgevingsvergunning is verleend als vermeld in 1°, het einde van de sloopwerken van de grote niet-residentiële eenheid."},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-5c69255d59a4c361b4c4bcc3","versionId":"1483079","versionStart":"2023-09-07","quote":"De melding, vermeld in het derde lid, 2°, bevat minstens en kopie van de verleende vergunning, de ligging en de gegevens van de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder."},{"id":"e10","sourceId":"flemish-energy-decree-2010","passageId":"p-5c69255d59a4c361b4c4bcc3","versionId":"1483079","versionStart":"2023-09-07","quote":"De minister kan nadere regels bepalen voor de vorm en de inhoud van de melding."},{"id":"e11","sourceId":"flemish-energy-decree-2010","passageId":"p-5c69255d59a4c361b4c4bcc3","versionId":"1483079","versionStart":"2023-09-07","quote":"1° de publieke gebouwen en de gebouwen die geen publiek gebouw zijn maar worden gebruikt door de federale overheid"}],"actor":{"text":"The owner, holder of a real right, long leaseholder (erfpachter) or building-right holder (opstalhouder) of the large non-residential unit.","evidenceIds":["e7","e9"]},"action":{"text":"Is exempt from the duty to hold continuously a valid non-residential EPC (first paragraph) for a large non-residential unit that is demolished as a whole, if all conditions below are met cumulatively.","evidenceIds":["e1","e5"]},"conditions":[{"text":"An environmental permit including the aspect demolition (VCRO art. 4.2.1, 1°, c)) has been granted for the demolition of the large non-residential unit.","evidenceIds":["e5","e6"]},{"text":"The notice to VEKA contains at least a copy of the granted permit, the location and the details of the owner, real-right holder, erfpachter or opstalhouder; the minister may set further rules on its form and content (none archived here).","evidenceIds":["e9","e10"]}],"timing":[{"text":"Notify VEKA at the latest one month before the first-paragraph duty takes effect for the unit or, where applicable, one month before the EPC must be renewed. The duty takes effect on 1 January 2024 for public buildings and buildings used by the listed public authorities, 1 January 2025 for other large units of at least 1000 m² useful floor area and 1 January 2026 for other large units below 1000 m².","evidenceIds":["e7","e1","e2","e3","e4","e11"]},{"text":"Prove the end of the demolition works at the latest within five years after the environmental permit was granted.","evidenceIds":["e8"]}],"limitations":["Split in LR5 from lk-c8fc7cc6-3b58-4232-8088-fde52a529511; passage: p-5c69255d59a4c361b4c4bcc3.","flemish-nonresidential-energy-guidance and flemish-nonresidential-renovation-obligation are text-only snapshots of Vlaanderen.be pages (authority INSTRUCTION): government guidance, not legal instruments, cited as context only. The renovation-obligation page gives six years for the proof of demolition; the article gives five years after the permit. The EPC page adds that the exemption does not apply on a transfer and that every notarial transfer needs an EPC; the article does not address transfers, whose certificate duties are separate provisions (among them art. 9.2.8, § 1, for a notarial transfer in full ownership) not stated here. Art. 9.3.2 (demolition within six years after a transfer exempts from the renovation obligation of art. 9.3.1) is a different exemption. The guidance and art. 9.3.2 wording is quoted in the original record lk-c8fc7cc6-3b58-4232-8088-fde52a529511 (e1, e2, e5, e12).","Art. 9.2.6/2 in its version from 7 September 2023 (version ID 1483079, no end date in the archived copy); the first-paragraph duty itself is stated in lk-fa710dd1-de81-4f31-94ea-a18eec06d186, to which this record is linked as EXCEPTION_TO; that record also restates this exemption in its exceptions and there still names the split original lk-c8fc7cc6-3b58-4232-8088-fde52a529511 as its holder. The derogation in the fifth paragraph (use of a valid EPC at construction) is not stated here. What counts as 'demolished as a whole' and the consequence of missing the five-year proof are not settled by the text.","LR5 improvement 2026-12-25: after the blind Opus final reviews claude-w25-rev-a and claude-w25-rev-b (package lp-ca9abe762a6e7c92173b5dbb): replaced the false statement that no record states the art. 9.2.6/2 duty and added the EXCEPTION_TO edge to the ACTIVE duty record lk-fa710dd1-de81-4f31-94ea-a18eec06d186 (MAJOR GRAPH finding of both reviews). Legal content unchanged; re-checked against art. 9.2.6/2, third and fourth paragraphs, which read the same in the Codex consolidation valid on 7 January 2027.","LR5 improvement 2026-12-24: split from the compound record lk-c8fc7cc6-3b58-4232-8088-fde52a529511, which the blind Opus initial review claude-w25-rev-a (package lp-133af7c10493d811b8c6162c) found joined three demolition exemptions attached to three duties with different start dates; this record states the art. 9.2.6/2 exemption. Quotations re-checked against the archived text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-c8fc7cc6-3b58-4232-8088-fde52a529511","evidenceIds":["e5"],"note":"Atomic successor: art. 9.2.6/2 demolition exemption (continuous EPC duty for large units)."},{"type":"EXCEPTION_TO","target":"lk-fa710dd1-de81-4f31-94ea-a18eec06d186","evidenceIds":["e5"],"note":"Art. 9.2.6/2, third paragraph, derogates from the first-paragraph duty to hold a valid non-residential EPC continuously, stated in lk-fa710dd1."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-09-07","evidenceIds":["e1","e5"],"note":"Start of the archived Codex Vlaanderen version of art. 9.2.6/2 of the Energiebesluit, which holds the certificate duty and the demolition exemption together. The exemption only matters from the dates on which the duty itself starts: 1 January 2024, 2025 or 2026, depending on the unit. The notice to VEKA had to come at least one month before those dates. The act that made this version is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived Codex version; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-412d894f-cb25-4ef8-962b-2ed92f30262d

- inputSha256: `90acc7e0a028343500b9a7b3bd0c29b8c90c5f52d32a5ed7c8fef9e8552f59a9`
- dependencyDigests: `{}`
- passages: flemish-energy-ministerial-decision/p-a00565a6330a6f753b1e3658 (context), flemish-energy-ministerial-decision/p-e5522f5806fd40bcf597620a (cited), flemish-energy-ministerial-decision/p-f769ea18e0e9b6bf410e5858 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-412d894f-cb25-4ef8-962b-2ed92f30262d","kind":"exception","title":"Flemish ministerial decree of 28 December 2018, art. 53 (version from 1 January 2019): rooms for keeping animals and rooms for energy-intensive storage or energy-intensive production of plant products are exempt from the ventilation requirements of annex X of the Energy Order of 19 November 2010","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-ministerial-decision","passageId":"p-e5522f5806fd40bcf597620a","quote":"Artikel 53. ( 01/01/2019 - ... )"},{"id":"e2","sourceId":"flemish-energy-ministerial-decision","passageId":"p-e5522f5806fd40bcf597620a","quote":"De volgende ruimtes worden vrijgesteld van de ventilatie-eisen, zoals bepaald door bijlage X van het Energiebesluit van 19 november 2010:\n1° verblijfsruimtes voor dieren;\n2° ruimtes voor energie-intensieve bewaring van plantaardige producten;\n3° ruimtes voor energie-intensieve productie van plantaardige producten."}],"actor":{"text":"Builders and designers of works subject to EPB ventilation requirements.","evidenceIds":["e2"]},"action":{"text":"Do not have to apply the annex X ventilation requirements in the three listed kinds of rooms.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Rooms for animals; rooms for energy-intensive storage of plant products; rooms for energy-intensive production of plant products.","evidenceIds":["e2"]}],"timing":[{"text":"Article version from 1 January 2019.","evidenceIds":["e1"]}],"limitations":["Package rq-5b6733f0ca5da640500377b16f408b09 (passage p-e5522f58…). Source: Flemish ministerial decree of 28 December 2018 on energy performance, certificates, contractor and installer certification and renovation, Codex Vlaanderen consolidation (archived HTML, SHA-256 c6b1c52a…; linked annex files not acquired). The article version date shown in the Codex header is quoted; whether a later version exists after the archive date was not verified.","Annex X of the Energy Order (the ventilation requirements themselves) was not read, nor whether other EPB requirements still apply to such rooms. What counts as 'energy-intensive' is not defined in this article.","Relevant to agricultural and horticultural building projects; Flie does not calculate EPB compliance and could at most show this as a note for the EPB reporter.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e1","e2"],"note":"Start that the Codex Vlaanderen shows for art. 53 of the ministerial decree of 28 December 2018, the same day on which that decree entered into force (art. 102). A similar exemption may have existed in earlier decrees. Annex X of the Energiebesluit, from which the rooms are exempted, was not read or dated."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-45a1ce95-9c9f-43d9-a61b-7a36cf24d5bf

- inputSha256: `017f0f0c0c7957b70d05afe2cb1bed623a8dc32353de6e2861d45822b06d95a8`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-a66fb3d4a3f3b8bf0590a346 (cited), flemish-vlarem-ii-1995/p-678f9210e70d55ef7ac663b7 (cited), flemish-vlarem-ii-1995/p-e158c327a47934320e091336 (context), flemish-vlarem-ii-1995/p-1e592a5d08a38b4a0855c069 (context), flemish-vlarem-ii-1995/p-c26d8e280186c83daef79937 (cited), flemish-vlarem-ii-1995/p-345a438ed7400b87dc66780e (context), flemish-vlarem-ii-1995/p-d3232a84e527591c4ab1d78b (context), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-f428c98be8254050dde66400 (context), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-ee615401bf31af1028eec8f2 (cited), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-56d3a3a5c3f218d026cd2aa9 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-f99ab8067d7389c7298c3baa (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-eebae1cf307e83e6960b63f6 (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-f848dec6e6e32b5f0dcb1826 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-45a1ce95-9c9f-43d9-a61b-7a36cf24d5bf","kind":"obligation","title":"VLAREM II art. 4.2.8.1.1 § 6 (version from 1 October 2019): when the outlying area to be optimised collectively passes wholly or partly into the collectively optimised outlying area, the existing individual treatment plants for wastewater in the changed part must be disconnected; for existing individual pre-treatment installations § 5 makes the need for disconnection depend on the drainage situation and/or the treatment technology","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-678f9210e70d55ef7ac663b7","versionStart":"2019-10-01","quote":"§ 6. Indien het collectief te optimaliseren buitengebied geheel of gedeeltelijk overgaat in het collectief geoptimaliseerde buitengebied moeten de bestaande individuele behandelingsinstallaties voor afvalwater in het veranderde gedeelte afgekoppeld worden."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"De bepalingen van dit hoofd­stuk zijn van toe­passing op de lozing van:\n- bedrijfsafvalwater, bemalingswater en koelwater als vermeld in rubriek 3.4, 3.5, 3.7 en 3.8;\n- afvalwater, afkomstig van afvalwaterzuive­rings-in­stal­laties zoals bedoeld in rubriek 3.6.,\n- huishoudelijk afvalwater zoals bedoeld in de ru­briek 3.2."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"Zijn opgenomen in deel 6 :\n- de voorwaarden voor het lozen van huishoudelijk afvalwater afkomstig van woongelegenheden, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie;\n- de voorwaarden voor het lozen van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, waarvan het debiet maximaal 600 m3/jaar bedraagt, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a66fb3d4a3f3b8bf0590a346","versionStart":"2019-10-01","quote":"§ 5. Indien het collectief te optimaliseren buitengebied geheel of gedeeltelijk overgaat in het collectief geoptimaliseerde buitengebied, is de noodzaak tot afkoppeling van de bestaande individuele voorbehandelingsinstallatie in het veranderde gedeelte afhankelijk van de afwateringssituatie en/of de aard van de toegepaste zuiveringstechnologie."},{"id":"e11","sourceId":"flemish-environment-agriculture-amendment-decree-2019-05-03-codex","passageId":"p-ee615401bf31af1028eec8f2","versionStart":"2019-10-01","quote":"wordt paragraaf 3 vervangen door wat volgt:"},{"id":"e12","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-eebae1cf307e83e6960b63f6","versionStart":"2025-04-08","quote":"In artikel 4.2.1.1, eerste lid, van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 23 december 2011 en 3 mei 2019, wordt de zinsnede “bedrijfsafvalwater en koelwater als vermeld in rubriek 3.4, 3.5 en 3.7;” vervangen"}],"actor":{"text":"Operator of a classified installation discharging domestic wastewater with an existing individual treatment plant in the part of the outlying area to be optimised collectively that passes into the collectively optimised outlying area.","evidenceIds":["e5","e6"]},"action":{"text":"Disconnects the existing individual treatment plant for wastewater in the changed part.","evidenceIds":["e5"]},"conditions":[{"text":"Part 4 does not hold the conditions for discharging domestic wastewater from dwellings, nor for other domestic wastewater of at most 600 m3 per year; those, with any associated treatment installation, are in part 6 (art. 4.2.1.1).","evidenceIds":["e6","e9"]},{"text":"The duty concerns existing individual treatment plants (individuele behandelingsinstallaties); for existing individual pre-treatment installations (voorbehandelingsinstallaties) § 5 makes the need for disconnection depend on the drainage situation and/or the nature of the treatment technology.","evidenceIds":["e5","e10"]}],"timing":[{"text":"When the area to be optimised collectively passes wholly or partly into the collectively optimised outlying area.","evidenceIds":["e5"]}],"limitations":["The municipal zoning plans, the area-wide implementation plans and the boundaries of the outlying areas were not read; whether a site lies in an area to be optimised individually or collectively is not concluded here.","Archived VLAREM II consolidation (Codex Vlaanderen open data) only; passages carry no version ID. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 4.2.8.1.1 in its table of contents only with the version '01/10/2019 - ...' and art. 4.2.1.1 with the version '08/04/2025 - ...', and no other version; a consolidation is not the Belgian Official Gazette, whose texts were not read.","The text sets no period within which the disconnection must be carried out.","LR5 improvement 2026-12-24 (split from lk-d5ea6a0e-99ca-43e0-99b4-65b026e43c7e): this record states § 6, with § 5 quoted (e10) to distinguish pre-treatment installations.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d5ea6a0e-99ca-43e0-99b4-65b026e43c7e","evidenceIds":["e5"],"note":"Atomic successor: art. 4.2.8.1.1 § 6 (disconnection of existing individual treatment plants)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e5","e10","e11","e12"],"note":"Start of the archived Codex Vlaanderen version of art. 4.2.8.1.1 of VLAREM II. §§ 5 and 6 are probably older, because art. 21 of the decree of 3 May 2019, which made this version, replaced only § 3. The scope article 4.2.1.1 is quoted from a version from 8 April 2025. Art. 3 of the decree of 21 June 2024 changed only its first paragraph, on industrial and drainage water; the exclusions for dwellings and small flows in the second paragraph, on which this record relies, were not touched."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived Codex version; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-4ec46eb7-b998-4fb0-acd3-a50739b32d87

- inputSha256: `3f8ce15970277af3ccdd2d8b6c5263fcb77e0cbc1e34642d16aa4dda42a56b53`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-bcac16dd30d64c7b461160b9 (cited), flemish-energy-decree-2009/p-e76a59148df89d5c3826137c (cited), flemish-energy-decree-2009/p-aa72138201df27a64d741adc (cited), flemish-energy-decree-2009/p-4adea19bbfc2e205a94e84b4 (context), flemish-energy-decree-2009/p-e87e8275531ddfa07544884c (cited), flemish-energy-decree-2009/p-ef313a77c9eba4eba35507b0 (cited), flemish-energy-decree-2009/p-05bd152b59ac465bac020be7 (context), flemish-energy-decree-2010/p-43b49bab49028831f17ba9b9 (context), flemish-energy-decree-2010/p-04271d4e7d9cf05abec5eebd (cited), flemish-energy-decree-2010/p-e0ccf5fc26a13e66f221c542 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4ec46eb7-b998-4fb0-acd3-a50739b32d87","kind":"deadline","title":"Network user files the prolonged-outage compensation claim with the distribution network operator within 30 days, on pain of inadmissibility (Flemish Energy Decree art. 4.1.11/5 § 3, first sentence)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-e76a59148df89d5c3826137c","versionId":"1540832","versionStart":"2026-03-21","quote":"§ 3. De netgebruiker dient de aanvraag voor de vergoeding in bij de distributienetbeheerder, op straffe van onontvankelijkheid binnen dertig dagen die volgen op de langdurige onderbreking."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-e87e8275531ddfa07544884c","versionId":"1540832","versionStart":"2026-03-21","quote":"§ 1. De netbeheerder is de netgebruiker, aangesloten op het distributienet, een vergoeding verschuldigd in geval van een niet-geplande stroomonderbreking met technische oorzaak van minstens vier uur."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-bcac16dd30d64c7b461160b9","versionId":"1540832","versionStart":"2026-03-21","quote":"§ 2. De vergoedingsplicht, vermeld in paragraaf 1, geldt niet in geval van een onderbreking als gevolg van een noodsituatie of overmacht, zoals omschreven in de technische reglementen."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-aa72138201df27a64d741adc","versionId":"1540832","versionStart":"2026-03-21","quote":"De Vlaamse Regering bepaalt, na advies van de Vlaamse Nutsregulator, de voorwaarden en de procedure tot indiening van de aanvraag van de vergoeding."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-ef313a77c9eba4eba35507b0","versionId":"1540833","versionStart":"2026-03-21","quote":"De bepalingen van onderafdeling III tot en met V, VII en VIII gelden behoudens andersluidende contractuele bepalingen."},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-04271d4e7d9cf05abec5eebd","versionId":"1272988","versionStart":"2015-08-20","quote":"§ 3. De netgebruiker dient de aanvraag voor de vergoeding, vermeld in artikel 4.1.11/5. van het Energiedecreet van 8 mei 2009, in bij de distributienetbeheerder, op straffe van onontvankelijkheid, binnen dertig kalenderdagen die volgen op de langdurige onderbreking."},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-04271d4e7d9cf05abec5eebd","versionId":"1272988","versionStart":"2015-08-20","quote":"De aanvraag moet melding maken van de datum van de stroomonderbreking, alsook van het startuur en het einduur ervan."}],"actor":{"text":"Network user (netgebruiker) connected to the distribution network that claims compensation for a prolonged interruption.","evidenceIds":["e1","e2"]},"action":{"text":"Submit the compensation claim to the distribution network operator within thirty days following the prolonged interruption; a claim filed later is inadmissible.","evidenceIds":["e1"]},"conditions":[{"text":"The claim concerns the compensation of art. 4.1.11/5 § 1: it is owed to a network user connected to the distribution network for an unplanned power interruption with a technical cause of at least four hours.","evidenceIds":["e2"]},{"text":"The claim follows the conditions and procedure for filing that the Flemish Government sets after advice of the Vlaamse Nutsregulator (art. 4.1.11/5 § 4, second paragraph). The Energiebesluit of 19 November 2010, art. 3.1.43 § 3 (version 1272988 from 20 August 2015, no end date), repeats the filing with the distribution network operator within thirty calendar days following the prolonged interruption on pain of inadmissibility, and requires the claim to state the date of the power interruption and its start and end time. Other implementing rules were not checked, so they are UNKNOWN.","evidenceIds":["e4","e6","e7"]}],"exceptions":[{"text":"Art. 4.1.11/5 § 2: no compensation is owed for an interruption caused by an emergency or force majeure as defined in the technical regulations. The technical regulations were not read, so what counts as an emergency or force majeure there is UNKNOWN.","evidenceIds":["e3"]},{"text":"Art. 4.1.11/2, first paragraph: the provisions of onderafdelingen III to V, VII and VIII (art. 4.1.11/5 is in onderafdeling V, 'Forfaitaire vergoeding bij langdurige stroomonderbreking') apply save contrary contractual provisions. Whether and how a contract derogates from this rule is UNKNOWN.","evidenceIds":["e5"]}],"timing":[{"text":"Within 30 days following the prolonged interruption; the Energiebesluit (art. 3.1.43 § 3) counts them as calendar days.","evidenceIds":["e1","e6"]}],"limitations":["The compensation amounts of § 1, second and third paragraphs, are not part of this record.","LR5 improvement 2026-12-24: created as the claimant-side successor of lk-b4a25a39-f4ac-4f36-b245-73a03ecce3e1 after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-feccf9c63ed91fe97fce590b) found that record joined the network user's 30-day filing deadline and the operator's 60-day payment duty; § 1 condition and § 2 exclusion now quoted from the same article.","Art. 4.1.11/2, second paragraph (version 1540833 from 21 March 2026), states that these provisions do not exclude the application of other legal provisions and also contains a cap per incident and a rule against compensation beyond full reparation; those rules and any other legal basis for compensation are not part of this record.","The operator's acknowledgement, its notice of an inadmissible or incomplete claim and the period to complete the claim on pain of lapse (Energiebesluit art. 3.1.43 § 4) are not part of this record.","LR5 improvement 2026-12-25: final review claude-w25-rev-a (package lp-5b86c1b439f675bf58a9d0d1, finding f1) found the onderafdeling-wide contractual derogation of art. 4.1.11/2, first paragraph, missing; it is now an exception, art. 4.1.11/2, second paragraph, is named in the limitations, and the implementing rule of Energiebesluit art. 3.1.43 § 3 (calendar days, content of the claim) is quoted.","Archived Codex wording only (version 1540832 from 21 March 2026, no end date). Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b4a25a39-f4ac-4f36-b245-73a03ecce3e1","evidenceIds":["e1"],"note":"Atomic successor: art. 4.1.11/5 § 3, first sentence (network user's claim within 30 days, on pain of inadmissibility)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-21","evidenceIds":["e1","e2","e3","e5"],"note":"Start of the archived Codex Vlaanderen versions of art. 4.1.11/5 (compensation and 30-day claim) and art. 4.1.11/2 (contrary contract terms) of the Energy Decree. The act that made them is not archived. The 30-day claim is probably older: art. 3.1.43, § 3 of the Energiebesluit repeats it in a version from 20 August 2015. The decree text of that time is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived Codex version; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9

- inputSha256: `ee76e61ec8573550ad0ee8240b7ef0eacccc1fab3524b02075a2bbee3696a7cc`
- dependencyDigests: `{"lk-f84eb84a-d1ce-454f-93b0-032a3184e8b3": "bee2632f3bd4f2da4e2013c79a8b190aa48c9431afdef46797eb320f8de57113"}`
- passages: flemish-energy-decree-2010/p-bdb3ba48f2d6c801703815bc (context), flemish-energy-decree-2010/p-63ce7e93b188b2bc53636011 (cited), flemish-energy-decree-2010/p-3d78a705446151c2c4ea14da (context), flemish-energy-decree-2010-codex-2027-01-07/p-2286f920123cdf9e84c80d17 (context), flemish-energy-decree-2010-codex-2027-01-07/p-97b8ed07513f240381bd16ba (cited), flemish-energy-decree-2010-codex-2027-01-07/p-b4fb9bcddce4c29428722c59 (context), flemish-residential-renovation-obligation/p-2bba655b0097d1c45c42cadb (context), flemish-residential-renovation-obligation/p-0839ea832fcea1d7cb933ae0 (cited), flemish-residential-renovation-obligation/p-b72bf2cd0ac65920ce121f8f (context), flemish-energy-decree-2010/p-dcd8987b16a1590b828e8b33 (context), flemish-energy-decree-2010/p-59037c7db77b41b2e0fd59ba (cited), flemish-energy-decree-2010/p-f10201bb899e21e460807169 (context), flemish-energy-decree-2010/p-a3e79ad7243c52a2bbc1ad26 (cited), flemish-energy-decree-2010/p-cb4d0d876dfbd7e6d42cfe18 (context), flemish-energy-decree-2010-codex-2027-01-07/p-6f79db36c11c7a696c8c14ea (context), flemish-energy-decree-2010-codex-2027-01-07/p-8bae090a35dc943258bc7743 (cited), flemish-energy-decree-2010-codex-2027-01-07/p-a69bdaebba6ef48e2f39dffd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9","kind":"threshold","title":"Energiebesluit art. 9.3.4, first paragraph, 2° to 5° (version from 1 September 2026; same text in the Codex version valid on 7 January 2027): for authentic deeds executed from 1 January 2028, residential buildings and units must reach label C within six years; from 1 January 2035 label B for single-family houses and collective residential buildings and label C for apartments; from 1 January 2040 label A and label B; from 1 January 2045 label A for both; the abolition of these steps announced in the 2024-2029 coalition agreement is not in the instrument; a change of destination within six years of the deed takes the levels of art. 9.3.7 instead","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-63ce7e93b188b2bc53636011","versionId":"1546005","versionStart":"2026-09-01","quote":"Residentiële gebouwen en residentiële eenheden voldoen binnen uiterlijk zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht aan de volgende minimale energieprestatieniveaus:"},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-63ce7e93b188b2bc53636011","versionId":"1546005","versionStart":"2026-09-01","quote":"2° de authentieke akte wordt verleden vanaf 1 januari 2028:\na) label C in geval van eengezinswoningen en collectieve woongebouwen;\nb) label C in geval van een appartement;\n3° de authentieke akte wordt verleden vanaf 1 januari 2035:\na) label B in geval van eengezinswoningen en collectieve woongebouwen;\nb) label C in geval van een appartement;\n4° de authentieke akte wordt verleden vanaf 1 januari 2040:\na) label A in geval van eengezinswoningen en collectieve woongebouwen;\nb) label B in geval van een appartement;\n5° de authentieke akte wordt verleden vanaf 1 januari 2045:\na) label A in geval van eengezinswoningen en collectieve woongebouwen;\nb) label A in geval van een appartement."},{"id":"e3","sourceId":"flemish-energy-decree-2010-codex-2027-01-07","passageId":"p-97b8ed07513f240381bd16ba","quote":"2° de authentieke akte wordt verleden vanaf 1 januari 2028:\na) label C in geval van eengezinswoningen en collectieve woongebouwen;\nb) label C in geval van een appartement;\n3° de authentieke akte wordt verleden vanaf 1 januari 2035:\na) label B in geval van eengezinswoningen en collectieve woongebouwen;\nb) label C in geval van een appartement;\n4° de authentieke akte wordt verleden vanaf 1 januari 2040:\na) label A in geval van eengezinswoningen en collectieve woongebouwen;\nb) label B in geval van een appartement;\n5° de authentieke akte wordt verleden vanaf 1 januari 2045:\na) label A in geval van eengezinswoningen en collectieve woongebouwen;\nb) label A in geval van een appartement."},{"id":"e4","sourceId":"flemish-residential-renovation-obligation","passageId":"p-0839ea832fcea1d7cb933ae0","quote":"In het Vlaamse regeerakkoord 2024-2029 zijn wijzigingen van de renovatieplicht aangekondigd. De renovatieplicht wordt beperkt tot op het huidige niveau van label D. Het verdere verstrengingspad (dat gepland was vanaf 2028, zie hieronder) wordt afgeschaft."},{"id":"e5","sourceId":"flemish-residential-renovation-obligation","passageId":"p-0839ea832fcea1d7cb933ae0","quote":"Label A is het einddoel voor iedere woning of appartement tegen 2050. Het langetermijnpad werd vastgelegd met verstrengingen in 2028, 2035, 2040 en 2045."},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-59037c7db77b41b2e0fd59ba","versionId":"1454301","versionStart":"2022-09-01","quote":"De verplichtingen, vermeld in artikel 9.3.4, worden opgelegd aan respectievelijk de eigenaar, de opstalhouder of de erfpachter. Als er verschillende eigenaars, opstalhouders of erfpachters zijn, rust de voormelde verplichting op elk van hen."},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-a3e79ad7243c52a2bbc1ad26","versionId":"1546007","versionStart":"2026-09-01","quote":"In geval een gebouw of gebouweenheid dat valt onder de verplichtingen, vermeld in afdeling I of afdeling II, binnen de zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht van bestemming wijzigt, gelden in afwijking van artikel 9.3.1 en 9.3.4 de volgende minimale energieprestatieniveaus:"},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-a3e79ad7243c52a2bbc1ad26","versionId":"1546007","versionStart":"2026-09-01","quote":"7° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een eengezinswoning of collectief woongebouw en ondergaat een bestemmingswijziging tot een appartement: de minimale energieprestatieniveaus, vermeld in artikel 9.3.4 en artikel 9.3.5, die voor appartementen van toepassing waren op datum van het verlijden van de authentieke akte;\n8° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een appartement en ondergaat een bestemmingswijziging tot een eengezinswoning of collectief woongebouw: de minimale energieprestatieniveaus, vermeld in artikel 9.3.4 en artikel 9.3.5, die voor eengezinswoningen of collectieve woongebouwen van toepassing waren op datum van het verlijden van de authentieke akte;"},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-a3e79ad7243c52a2bbc1ad26","versionId":"1546007","versionStart":"2026-09-01","quote":"11° het residentiële gebouw of de residentiële gebouweenheid, of het niet-residentiële gebouw of de niet-residentiële gebouweenheid ondergaat een bestemmingswijziging tot een industrieel gebouw of een gebouw van een landbouwgebouw dat niet voor bewoning bestemd is: geen minimaal energieprestatieniveau."},{"id":"e10","sourceId":"flemish-energy-decree-2010","passageId":"p-63ce7e93b188b2bc53636011","versionId":"1546005","versionStart":"2026-09-01","quote":"In geval een gebouw of gebouweenheid dat valt onder de verplichtingen, vermeld in dit artikel, binnen de zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht samengevoegd wordt met een ander gebouw of andere gebouweenheid, behaalt het nieuw verkregen gebouw of gebouweenheid, met behoud van de toepassing van artikel 9.3.4, artikel 9.3.5 en artikel 9.3.6, de vooropgestelde eisen vermeld in dit artikel of in geval van bestemmingswijziging, vermeld in artikel 9.3.7."},{"id":"e11","sourceId":"flemish-energy-decree-2010","passageId":"p-63ce7e93b188b2bc53636011","versionId":"1546005","versionStart":"2026-09-01","quote":"In geval een gebouw of gebouweenheid dat valt onder de verplichtingen, vermeld in dit artikel, binnen de zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht opgesplitst wordt in meerdere gebouwen of gebouweenheden, behalen alle gebouwen of gebouweenheden met behoud van de toepassing van artikel 9.3.4, artikel 9.3.5 en artikel 9.3.6, de vooropgestelde eisen, vermeld in dit artikel, of in geval van bestemmingswijziging, vermeld in artikel 9.3.7."},{"id":"e12","sourceId":"flemish-energy-decree-2010-codex-2027-01-07","passageId":"p-8bae090a35dc943258bc7743","quote":"In geval een gebouw of gebouweenheid dat valt onder de verplichtingen, vermeld in afdeling I of afdeling II, binnen de zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht van bestemming wijzigt, gelden in afwijking van artikel 9.3.1 en 9.3.4 de volgende minimale energieprestatieniveaus:"}],"actor":{"text":"The owner, building-right holder or long leaseholder of the residential building or unit, each of them where there are several (art. 9.3.6).","evidenceIds":["e6"]},"action":{"text":"Reach, within at most six years of the date of the authentic deed, the label set for the date on which the deed is executed.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Deed executed from 1 January 2028: label C for single-family houses, collective residential buildings and apartments.","evidenceIds":["e2","e3"]},{"text":"Deed executed from 1 January 2035: label B for single-family houses and collective residential buildings, label C for apartments; from 1 January 2040: label A and label B; from 1 January 2045: label A for both.","evidenceIds":["e2","e3"]},{"text":"The guidance page reports that the 2024-2029 Flemish coalition agreement announced limiting the obligation to the current level of label D and abolishing the further path, which was set with tightenings in 2028, 2035, 2040 and 2045; this is an announcement reported by guidance, not an adopted rule.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"Change of destination: where the building or unit changes destination within six years of the deed, art. 9.3.7 sets other minimum levels 'in afwijking van artikel 9.3.1 en 9.3.4': for example a single-family house or collective residential building that becomes an apartment takes the levels of arts. 9.3.4 and 9.3.5 that applied to apartments on the deed date (7°), an apartment that becomes a single-family house or collective residential building those for such buildings (8°), a residential building or unit that becomes a small or large non-residential building or unit the levels of arts. 9.3.1 and 9.3.2 for those buildings (3° to 6°), and a conversion to an industrial building or an agricultural building not intended for habitation has no minimum level (11°).","evidenceIds":["e7","e8","e9","e12"]},{"text":"Merger or split within six years of the deed (art. 9.3.4, second and third paragraphs): a building or unit merged with another building or unit yields a new building or unit that reaches the requirements of art. 9.3.4, or on a change of destination those of art. 9.3.7; where it is split into several buildings or units, all of them reach those requirements, without prejudice to arts. 9.3.4, 9.3.5 and 9.3.6.","evidenceIds":["e10","e11"]}],"quantities":[{"text":"Label C (2028), B or C (2035), A or B (2040), A (2045), depending on the deed date and on whether the unit is a single-family house or collective residential building or an apartment.","evidenceIds":["e2"]}],"limitations":["Source: Energiebesluit (flemish-energy-decree-2010, Codex Vlaanderen, LEGISLATION), art. 9.3.4, version 1546005 from 1 September 2026, the only archived version, and the Codex text valid on 7 January 2027 (flemish-energy-decree-2010-codex-2027-01-07), which still lists these steps. Art. 9.3.7 was read in version 1546007 from 1 September 2026, the only archived version, and in the Codex text valid on 7 January 2027 (same wording). No archived instrument abolishes them.","Conflicting sources: the guidance page reports the coalition agreement's announcement; the instrument in force keeps the steps. Under the project's rule on conflicting sources the instrument's value is the default until a legal instrument changes it; an announcement is not law. flemish-residential-renovation-obligation is a text-only snapshot of the Vlaanderen.be page 'Renovatieverplichting voor residentiële gebouwen' (authority INSTRUCTION): the administration's explanation, not law; it cannot change what the instruments require, and its snapshot date was not verified.","Label D for deeds from 1 January 2023 is stated in lk-388e2baf-ac41-4b8d-bd31-200a54d19de3; the qualifying transactions in lk-f84eb84a-d1ce-454f-93b0-032a3184e8b3; the exemptions in lk-adc709ec-f8de-4d08-825a-a480efe9a538. Which deeds create or pass on an obligation under Energiedecreet art. 11.2/2.1, § 1 (exclusions between spouses or cohabitants, inheritance of a running obligation, split, merger or takeover of a legal person) is stated in lk-2a3ab99c-441c-4158-81d6-2bc7789fba9f, lk-2b4bb183-43c5-43ae-b09e-b1f41c41499b and lk-12614894-70fe-418c-9987-c4ed10580a42. The page also announces a 'genuanceerd handhavingskader' still to be worked out; that is not an adopted rule.","LR5 improvement 2026-12-24: split from the compound record lk-969239e1-8e6c-4c6d-b8e3-3c53999f33ae after the blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b6a0d47c28327a18351ee108) found separate rules of different authority in one record; this record states the later label steps of art. 9.3.4, first paragraph, 2° to 5°. Quotations re-checked against the archived text. The original keeps its text and history.","LR5 improvement 2026-12-25: after the Opus final review claude-w25-rev-b (package lp-fc4f29ba7078c36847c3f556) the derogation of art. 9.3.7 for a change of destination within six years and the merger and split paragraphs of art. 9.3.4 were added as exceptions, with pointers to the Energiedecreet art. 11.2/2.1, § 1 records. Quotations checked against the archived text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-969239e1-8e6c-4c6d-b8e3-3c53999f33ae","evidenceIds":["e4","e5"],"note":"Atomic successor: the art. 9.3.4 label path from 2028, with the announcement as guidance"},{"type":"DEPENDS_ON","target":"lk-f84eb84a-d1ce-454f-93b0-032a3184e8b3","evidenceIds":["e1"],"note":"The levels apply after the transactions named in art. 9.3.4, first paragraph, stated in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-01-01","evidenceIds":["e2"],"note":"Future rule: the first step in this record, art. 9.3.4, first paragraph, 2° of the Energiebesluit, covers only deeds executed from 1 January 2028. The steps of 2035, 2040 and 2045 start later. The wording itself is already in force, in the Codex version from 1 September 2026, but it binds no deed before 2028. An announced abolition of these steps is not in any archived act."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. The Flemish coalition agreement announced abolition of these steps; no act doing so is archived. Later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-5630dae9-fb04-44e4-a604-4a86e2547154

- inputSha256: `1efd91a3e809e2cae31c8d64b7d31961a87360f3f4b4ffef9e9012fc6862ed9a`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-5ef0f9cb87f2c7ba81c400bb (context), flemish-vlarem-ii-1995/p-5ef7d08ee68abe7d7e244711 (cited), flemish-vlarem-ii-1995/p-f6b6cfb847d5c7632289f520 (context), flemish-vlarem-ii-1995/p-932f3fe31ae03908c22a466d (context), flemish-vlarem-ii-1995/p-f29cdfa6390b49635705acd0 (cited), flemish-vlarem-ii-1995/p-6148294db56429603348ce44 (context), flemish-vlarem-ii-1995/p-d57f2bcad2753e59ab08f457 (context), flemish-vlarem-ii-1995/p-516a3862efc1c268a557b9e6 (cited), flemish-vlarem-ii-1995/p-2f3a8665f4e0fdefa9d18311 (context), flemish-vlarem-ii-1995/p-35ade0d11276f3da02893ce9 (context), flemish-vlarem-ii-1995/p-577faf214a349a9bf2fde6ea (cited), flemish-vlarem-ii-1995/p-a6f6c27e7fe7fd740188e995 (context), flemish-vlarem-ii-1995/p-5df3a91da09e0d979d427f31 (cited), flemish-vlarem-ii-1995/p-829ca3649e674234ee115dee (context), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-d962927103e28698ba772ae8 (context), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-c9e0fb7c6da089eb59498de1 (cited), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-a2813122220ef653add589ed (context), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-c2125e48bb401ff99aa677e3 (context), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-2a44b7d484f6d8240892251d (cited), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-345a43da2228d6fe427e06ef (context), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-919cdea090626a3a80f1bd26 (context), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-b25d25b7141877b386fbd874 (cited), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-66ec04dc5ceb21eed0231708 (context), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-f65f83ac085554c5e141f204 (context), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-6f24c459ca01c3769e46ae9b (cited), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-f082b547731f035021fecae5 (context), flemish-environment-eu-directives-amendment-decree-2013-06-07/p-e4c9caa06c2eebd6837213cb (context), flemish-environment-eu-directives-amendment-decree-2013-06-07/p-19f26dac834d5aa84ae68716 (cited), flemish-environment-eu-directives-amendment-decree-2013-06-07/p-f2eec1d2a8f11ec6266a6265 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5630dae9-fb04-44e4-a604-4a86e2547154","kind":"obligation","title":"VLAREM II annex 5.2.1.7 (version from 1 October 2019), applied by art. 5.2.1.7, § 6: waste types a classified waste installation stores under cover, unless the permit says otherwise or the wastewater is treated in its own plant","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5ef7d08ee68abe7d7e244711","versionStart":"2019-10-01","quote":"Bijlage 5.2.1.7. Lijst van afvalstoffen die ter voorkoming van hemelwaterverontreiniging overdekt worden opgeslagen"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5ef7d08ee68abe7d7e244711","versionStart":"2019-10-01","quote":"1° niet-uitgelekte ongereinigde verpakkingen of vaten, met uitzondering van gebaald PMD/P+MD of gesloten PMD/P+MD-zakken in een container"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5ef7d08ee68abe7d7e244711","versionStart":"2019-10-01","quote":"4° afgedankte elektrische en elektronische apparatuur"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5ef7d08ee68abe7d7e244711","versionStart":"2019-10-01","quote":"9° afgedankte batterijen en accu’s"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5ef7d08ee68abe7d7e244711","versionStart":"2019-10-01","quote":"11° afgedankte oliefilters, oliehoudende poetsdoeken, gebruikt absorptiemateriaal"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f29cdfa6390b49635705acd0","versionStart":"2022-11-26","quote":"Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of tenzij het afvalwater gezuiverd wordt via een eigen waterzuiveringsinstallatie worden de afvalstoffen in de lijst, vermeld in bijlage 5.2.1.7, die bij dit besluit is gevoegd, overdekt opgeslagen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f29cdfa6390b49635705acd0","versionStart":"2022-11-26","quote":"Voor inrichtingen die voor 1 oktober 2019 vergund zijn, gelden de verplichtingen, vermeld in het eerste lid, vanaf 1 oktober 2022."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-516a3862efc1c268a557b9e6","versionStart":"2014-10-04","quote":"De volgende voorwaarden inzake de aanvaarding van afvalstoffen, het werkplan en inrichting en infrastructuur gelden niet"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-577faf214a349a9bf2fde6ea","versionStart":"2014-10-04","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5df3a91da09e0d979d427f31","versionStart":"2014-10-04","quote":"§ 6. Deze afdeling is niet van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.2, h), 2.3.2, f) en 2.3.3, b), van de indelingslijst."},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-c9e0fb7c6da089eb59498de1","versionId":"1553161","versionStart":"2026-11-03","quote":"afvalstoffen, afkomstig van één specifiek bouw- en sloopwerf of wegenwerk, waarbij minstens 50% van de stoffen na behandeling nuttig wordt aangewend op de plaats van het ontstaan ervan, waarbij de inrichting niet langer dan één jaar in exploitatie zal zijn en waarbij de inrichting zich op maximaal 1000 m van het wegenwerk bevindt of ter plaatse (op het perceel zelf of op een aangrenzend perceel) van de bouw- en sloopwerf"},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-2a44b7d484f6d8240892251d","versionId":"1553161","versionStart":"2026-11-03","quote":"2.3.2. | f) | | restvloeistoffen, afkomstig van het vullen en het schoonmaken van apparatuur voor de toepassing van gewasbeschermingsmiddelen, met uitzondering van hand- en rugspuitapparatuur"},{"id":"e13","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-2a44b7d484f6d8240892251d","versionId":"1553161","versionStart":"2026-11-03","quote":"2.3.3. | b) | | restvloeistoffen, afkomstig van het vullen en het schoonmaken van apparatuur voor de toepassing van gewasbeschermingsmiddelen"},{"id":"e14","sourceId":"flemish-environment-agriculture-amendment-decree-2019-05-03-codex","passageId":"p-b25d25b7141877b386fbd874","versionStart":"2019-10-01","quote":"ART 40. (vanaf 2019-10-01)"},{"id":"e15","sourceId":"flemish-environment-agriculture-amendment-decree-2019-05-03-codex","passageId":"p-6f24c459ca01c3769e46ae9b","versionStart":"2019-10-01","quote":"ART 201. (vanaf 2019-10-01)"},{"id":"e16","sourceId":"flemish-environment-eu-directives-amendment-decree-2013-06-07","passageId":"p-19f26dac834d5aa84ae68716","versionStart":"2013-09-20","quote":"| b) | restvloeistoffen, afkomstig van het vullen en het schoonmaken van apparatuur voor de toepassing van gewasbeschermingsmiddelen, met uitzondering van hand- en rugspuitapparatuur | 2 | O,T"}],"actor":{"text":"Operator of a classified waste installation subject to article 5.2.1.7.","evidenceIds":["e1","e6"]},"action":{"text":"Store the listed waste types under cover to prevent contamination of rainwater, including undrained uncleaned packaging or drums, waste electrical and electronic equipment, batteries, oil filters, oily rags and used absorbents.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Chapter 5.2 applies to installations of rubric 2 of the classification list (art. 5.2.1.1, § 1); art. 5.2.1.7 is in section 5.2.1.","evidenceIds":["e9"]},{"text":"Art. 5.2.1.7, § 6 (version from 26 November 2022) requires the listed waste to be stored under cover.","evidenceIds":["e6"]},{"text":"Applies to the waste types on the list of annex 5.2.1.7.","evidenceIds":["e1"]}],"exceptions":[{"text":"Under art. 5.2.1.1, § 6 section 5.2.1, which contains art. 5.2.1.7, does not apply to installations of rubrics 2.2.2, h), 2.3.2, f) and 2.3.3, b) of the classification list. In the classification list in force from 3 November 2026, rubric 2.2.2, h) (class 3) covers the storage and mechanical treatment of waste from one specific construction and demolition site or road work where at least 50% of the materials are usefully applied after treatment at their place of origin, the installation will be in operation for no longer than one year and it stands at most 1000 m from the road work or on the spot (on the parcel itself or an adjacent parcel) of the construction and demolition site; rubrics 2.3.2, f) and 2.3.3, b) cover residual liquids from filling and cleaning equipment for applying plant protection products (2.3.2, f) excluding hand and knapsack sprayers).","evidenceIds":["e10","e11","e12","e13"]},{"text":"Baled PMD/P+MD or closed PMD/P+MD bags in a container are excluded from item 1°.","evidenceIds":["e2"]},{"text":"Not where the environmental permit says otherwise, or where the wastewater is treated in the installation's own treatment plant.","evidenceIds":["e6"]},{"text":"Art. 5.2.1.1, § 3 exempts the storage of waste at the installation where it is produced from the conditions on acceptance, work plan and installation and infrastructure; art. 5.2.1.7 sits under the heading 'De uitbating' (operation), so whether that exemption reaches it is not settled by the text.","evidenceIds":["e8"]}],"timing":[{"text":"For installations permitted before 1 October 2019 the obligation applies from 1 October 2022.","evidenceIds":["e7"]}],"limitations":["Whether a contractor's own yard or container park is a classified waste installation of rubric 2 is not established here; the register entry is the environmental permit and waste conditions (REG-21d350fa). An installation that crushes or screens waste on one construction and demolition site or road work is outside section 5.2.1 only if it meets every condition of rubric 2.2.2, h) (one specific site or road work, at least 50% of the materials usefully applied at their place of origin, operation of at most one year, location on or next to the site parcel or within 1000 m of the road work); one that does not is not excluded by art. 5.2.1.1, § 6, and its classification under another heading of rubric 2 was not determined here.","The full list has twelve items (also metal turnings, transformers and capacitors, motors, oil-pressure and lead-sheathed cables, toner and shock absorbers); only some are quoted.","Read in the Codex copy of VLAREM II (`flemish-vlarem-ii-1995`, SHA-256 1acee144…). The later archived consolidation of versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.2.1.1 as (04/10/2014 - ...), art. 5.2.1.7 as (26/11/2022 - ...) and annex 5.2.1.7 as (01/10/2019 - ...) in its table of contents, with no later or future version. Rubric 2 is quoted from the classification list in its version from 3 November 2026 (flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03); later versions of rubric 2 were not checked. Amendments after 13 December 2026, the authentic Belgian Official Gazette text and any permit-specific conditions were not verified.","Art. 5.2.1.7, § 6 is also stated, together with § 5 (silt trap and hydrocarbon separator for rainwater from uncovered outdoor storage), in the compound record lk-3252d8e5-419a-4ed0-8676-cb28c267fde8; this record is the statement of § 6 with the list of annex 5.2.1.7.","LR5 improvement 2026-12-24: following a blind Opus initial review (claude-w25-rev-b, MAJOR; package lp-0578d454f81f696a39e38664), the exclusion of art. 5.2.1.1, § 6 for installations of rubrics 2.2.2, h), 2.3.2, f) and 2.3.3, b) is added as an exception, with the rubric texts quoted from the classification list, and the chapter scope of art. 5.2.1.1, § 1 is quoted as a condition; following both initial reviews (MINOR), the overlap with lk-3252d8e5 is noted and the currency note is updated to the 13 December 2026 consolidation.","Research proposition reviewed by Fable against the saved texts, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e11","e12","e13","e14","e15","e16"],"note":"The date is that of the classification list (annex 1 VLAREM II) in which the record reads rubrics 2.2.2, h), 2.3.2, f) and 2.3.3, b) for its exception. The storage duty itself is older: art. 5.2.1.7, § 6 and annex 5.2.1.7 have applied since 1 October 2019 (arts. 40 and 201 of the Flemish decree of 3 May 2019), and since 1 October 2022 for installations permitted before 1 October 2019. Rubric 2.3.3, b) still excluded hand and knapsack sprayers when it was introduced in 2013; the archive does not show when that exclusion was dropped, so an earlier date for the whole record is not proven."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-616698a5-b136-42a6-ae3c-3cb4d288b2b5

- inputSha256: `30856779870daf88f4ee647827ac901e6253b0372b4e63920f5132d9c7ea0d83`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-0752401d8da4c1c0861dd5d2 (cited), flemish-energy-decree-2009/p-8855c8981be4759d9e9996f4 (cited), flemish-energy-decree-2009/p-ee9c48ce0b60fa4a9ba8a48f (cited), flemish-energy-decree-2009/p-a0a378f649789ea8c6e6b1e8 (context), flemish-energy-decree-2009/p-3e2b0a82b11f536af92c9474 (cited), flemish-energy-decree-2009/p-d8c556b93934b465a332278d (context), flemish-energy-decree-2009/p-ec32637ea7b8e688ab9f41e9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-616698a5-b136-42a6-ae3c-3cb4d288b2b5","kind":"deadline","title":"Direct-line levy (Energy Decree art. 14.3.1): the levy payer may lodge an administrative appeal with the Flemish Tax Service within three months after the assessment notice is sent, stating on pain of nullity its name, the roll number, the levy year and the grounds (art. 14.3.5 § 2)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-8855c8981be4759d9e9996f4","versionId":"1355429","versionStart":"2019-01-01","quote":"§ 2. Binnen een termijn van drie maanden nadat het aanslagbiljet is verzonden, kan de heffingsplichtige beroep aantekenen bij de Vlaamse Belastingdienst."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-8855c8981be4759d9e9996f4","versionId":"1355429","versionStart":"2019-01-01","quote":"Dat beroep vermeldt, op straffe van nietigheid, de naam van de heffingsplichtige, het kohiernummer, het heffingsjaar en de motieven van het beroep."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-8855c8981be4759d9e9996f4","versionId":"1355429","versionStart":"2019-01-01","quote":"De Vlaamse Regering bepaalt de nadere modaliteiten van dat administratief beroep."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-8855c8981be4759d9e9996f4","versionId":"1355429","versionStart":"2019-01-01","quote":"De beslissing wordt schriftelijk meegedeeld en ze vermeldt de wijze waarop ertegen in rechte kan worden getreden."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-8855c8981be4759d9e9996f4","versionId":"1355429","versionStart":"2019-01-01","quote":"De beslissing is onherroepelijk als er geen vordering bij de rechtbank van eerste aanleg is ingesteld binnen de termijn, vermeld in artikel 1385undecies van het Gerechtelijk Wetboek."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-3e2b0a82b11f536af92c9474","versionId":"1355425","versionStart":"2019-01-01","quote":"Er wordt een heffing ingesteld op de exploitatie van een toegelaten directe lijn die de grenzen van de eigen site overschrijdt, vermeld in artikel 4.5.1, § 2, en die gelegen is in het Vlaamse Gewest."},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-3e2b0a82b11f536af92c9474","versionId":"1355425","versionStart":"2019-01-01","quote":"De beheerder van de directe lijn, vermeld in het eerste lid, die voor de toepassing van dit hoofdstuk de heffingsplichtige is, is de heffing verschuldigd."},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-0752401d8da4c1c0861dd5d2","versionId":"1355429","versionStart":"2019-01-01","quote":"Ter uitvoering van het kohier worden de aanslagbiljetten naar de heffingsplichtigen gestuurd. Deze aanslagbiljetten bevatten:"},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-0752401d8da4c1c0861dd5d2","versionId":"1355429","versionStart":"2019-01-01","quote":"8° de termijn waarin de belastingschuldige bezwaar kan indienen, de benaming en het adres van de entiteit van de Vlaamse administratie die bevoegd is om het bezwaar te ontvangen, en de formaliteiten die daarbij moeten worden nageleefd."},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-ee9c48ce0b60fa4a9ba8a48f","versionId":"1355429","versionStart":"2019-01-01","quote":"§ 3. Als er door deze titel niet van wordt van afgeweken, zijn op deze heffing de bepalingen van titel III van de Vlaamse Codex Fiscaliteit van 13 december 2013 van overeenkomstige toepassing."}],"actor":{"text":"The operator of an authorised direct line crossing the boundaries of its own site (art. 4.5.1, § 2) located in the Flemish Region, who is the levy payer (heffingsplichtige) for title XIV, chapter 3.","evidenceIds":["e1","e6","e7"]},"action":{"text":"May lodge an administrative appeal against the direct-line levy with the Flemish Tax Service. On pain of nullity, the appeal states the levy payer's name, the roll number, the levy year and the grounds of the appeal.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Applies to the levy of art. 14.3.1 on operating an authorised direct line that crosses the boundaries of its own site (art. 4.5.1, § 2) and is located in the Flemish Region.","evidenceIds":["e6"]},{"text":"The Flemish Government sets the further modalities of the administrative appeal.","evidenceIds":["e3"]},{"text":"The assessment notices sent in execution of the roll state the period within which an objection can be lodged, the name and address of the entity of the Flemish administration competent to receive it, and the formalities to be observed (§ 1, third paragraph, 8°).","evidenceIds":["e8","e9"]},{"text":"Unless title XIV derogates, the provisions of title III of the Flemish Tax Code of 13 December 2013 apply mutatis mutandis to this levy (art. 14.3.5 § 3).","evidenceIds":["e10"]}],"timing":[{"text":"Appeal: within three months after the assessment notice was sent.","evidenceIds":["e1"]},{"text":"The decision on the appeal is notified in writing and states how it can be challenged in court; it becomes irrevocable if no claim is brought before the court of first instance within the period referred to in article 1385undecies of the Judicial Code.","evidenceIds":["e4","e5"]}],"limitations":["Article 14.3.5 § 2, for the direct-line levy of article 14.3.1 only (original record lk-6198cbd3-00df-44c5-8244-23f09375d333). The roll deadline is in lk-a49b322a-b61d-4f3e-8b9d-5e3ade924afe and the payment deadline in lk-bda66716-9753-4478-a796-f77bb6d83823.","The further modalities set by the Flemish Government, article 1385undecies of the Judicial Code and title III of the Flemish Tax Code of 13 December 2013 (applied mutatis mutandis by § 3) are not archived and were not read; the length of the court period and any further procedural rules stay unknown. Whether lodging the appeal suspends the payment deadline is not stated in the archived text and stays unknown.","LR5 improvement 2026-12-25: split from the compound record lk-6198cbd3-00df-44c5-8244-23f09375d333 after blind Opus final reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-d83497430b160cf16a1fd9a3) found that it joined the roll deadline of the designated official, the payment deadline of the levy payer and the levy payer's administrative appeal; quotations re-checked against the archived Codex text of art. 14.3.1 (version 1355425) and art. 14.3.5 (version 1355429).","Research proposition, not validated; archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-6198cbd3-00df-44c5-8244-23f09375d333","evidenceIds":["e1","e2","e6","e7"],"note":"Atomic successor of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e1","e6"],"note":"Start of the archived Codex Vlaanderen versions of art. 14.3.1 (the direct-line levy) and art. 14.3.5 (the appeal in § 2, the notice in § 1 and the link to the Flemish Tax Code in § 3) of the Energy Decree. All quoted parts have this same start. Whether an older levy text existed is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived Codex version; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-67a6bba5-8b11-4c6d-bddc-728419699a71

- inputSha256: `933281e18ef65f15c651f57bec63ee064d27241d32bb87ffcbb4ab7c3c4b7add`
- dependencyDigests: `{"lk-2b55a28b-46af-4faf-8613-1a159f6c636c": "2915690424741a0317955c592c21c4298121020caa3ddbd7c94e7ed314149c97"}`
- passages: flemish-vlarem-ii-1995/p-145abaaa1715c10dc82d591a (context), flemish-vlarem-ii-1995/p-02db2e97d81049b9126f7286 (cited), flemish-vlarem-ii-1995/p-78afe8f1b35fb5ef045aa0f3 (context), flemish-vlarem-ii-1995/p-20f73b464d0338049121fa9c (context), flemish-vlarem-ii-1995/p-b7bb40509e778f8fc5bc94f2 (cited), flemish-vlarem-ii-1995/p-ff3db7d249a093044840a689 (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c91c23bcbc4e1b8c95d727cb (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-f6349bf9bb4aa7fb25ab0519 (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c9055f4e3e0f69fb42ba29a5 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-6e4c1f719cad6ac34098fec2 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-090402b9f017dd6a114719f9 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-bc6b5010c6c7ee9f0b1fbd9f (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-93588e20eeef304770473ec6 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-81db7159fa037e4aaff52513 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-077728329a0d6f6213eebe31 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-72c1f924771e33e3394dc29d (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-728c85de21f3d4680d3e000b (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-82362c3587169ef255d57593 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-0cf6c5c187c96d9be2606f9c (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-981413ab8d99dbfcf43acfdd (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-dfcae8c1ac2cec15bba1487f (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-9459217f05780092264fd9a3 (context), flemish-permit-government-decree-2015/p-02dcde9741e88050a1acea3f (context), flemish-permit-government-decree-2015/p-8b94ca74db3b0e7e92b71159 (cited), flemish-permit-government-decree-2015/p-fe4ddb1c50d055676705934a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-67a6bba5-8b11-4c6d-bddc-728419699a71","kind":"obligation","title":"VLAREM II art. 5.6.2.1.4 (fuel dispensing installations for motor vehicles, rubric 6.5; version from 1 June 2015): any vehicle is refuelled only after its engines have been switched off","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-02db2e97d81049b9126f7286","versionStart":"2015-06-01","quote":"Het bevoorraden van eender welk voertuig gebeurt slechts na het stilleggen van de motoren van dit voertuig."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b7bb40509e778f8fc5bc94f2","versionStart":"2017-02-23","quote":"§1. Deze afdeling is van toepassing op de inrichtingen, vermeld in rubriek 6.5 van de indelingslijst."},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-f6349bf9bb4aa7fb25ab0519","versionId":"1553163","versionStart":"2026-11-03","quote":"6.5. | brandstofverdeelinstallaties voor motorvoertuigen, namelijk installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen, bestemd voor de voeding van de erop geïnstalleerde motor(en):\n6.5. | 1° | | inrichtingen met maximaal 2 verdeelslangen | | | | | 3\n6.5. | 2° | | overige inrichtingen | | | | | 2 | | B | | B"},{"id":"e7","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-090402b9f017dd6a114719f9","quote":"wordt een hoofdstuk 5.6, dat bestaat uit artikel 5.6.1.1.1 tot en met 5.6.2.3.8, ingevoegd, vanaf 1 juni 2015, dat luidt als volgt:"},{"id":"e8","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-81db7159fa037e4aaff52513","quote":"Art. 5.6.2.1.4. Het bevoorraden van eender welk voertuig gebeurt slechts na het stilleggen van de motoren van dit voertuig."},{"id":"e9","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-728c85de21f3d4680d3e000b","quote":"Art. 5.6.2.1.1. §1. Deze afdeling is van toepassing op de inrichtingen, vermeld in rubriek 6.5 van de indelingslijst."},{"id":"e10","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-981413ab8d99dbfcf43acfdd","quote":"6° in rubriek 6 worden vanaf 1 juni 2015 de volgende wijzigingen aangebracht:"},{"id":"e11","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-dfcae8c1ac2cec15bba1487f","quote":"6.5. | Brandstofverdeelinstallaties voor motorvoertuigen, zijnde installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen bestemd voor de voeding van de erop geïnstalleerde motor(en):"},{"id":"e12","sourceId":"flemish-permit-government-decree-2015","passageId":"p-8b94ca74db3b0e7e92b71159","versionId":"1283967","versionStart":"2017-02-23","quote":"Aan artikel 5.6.2.1.1 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt een paragraaf 5 toegevoegd, die luidt als volgt :"}],"actor":{"text":"Whoever refuels a vehicle at a fuel dispensing installation for motor vehicles of rubric 6.5, and the operator of that installation (the article is worded in the passive and names no addressee).","evidenceIds":["e3","e4"]},"action":{"text":"Refuels any vehicle only after its engines have been switched off.","evidenceIds":["e3"]},"conditions":[{"text":"Applies to installations under rubric 6.5 of the classification list.","evidenceIds":["e4"]}],"timing":[{"text":"Before refuelling starts, the vehicle's engines are switched off.","evidenceIds":["e3"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.6.2.1.1 (version '23/02/2017 - ...') and art. 5.6.2.1.4 in its table of contents only with the version '01/06/2015 - ...', and no other version; a consolidation is not the Belgian Official Gazette, whose texts were not read.","Afdeling 5.6.2 applies to installations under rubric 6.5 of the classification list (art. 5.6.2.1.1 § 1, version from 23 February 2017). Whether an installation is a rubric 6.5 installation and its class follow the rubric 6.5 classification (annex 1, version from 3 November 2026), stated in lk-2b55a28b-46af-4faf-8613-1a159f6c636c. Rubric 6.5 speaks of motor vehicles ('motorvoertuigen'); whether a pump that fills only non-road construction machinery or the company's own machines is covered was not established, and whether a particular depot pump is classified is not concluded here.","LR5 improvement 2026-12-24 (split from lk-d566a881-2072-451c-8f82-b58097c1d9ff): this record states art. 5.6.2.1.4 only; the spill and incident rule of art. 5.6.2.1.2 is stated in lk-af4c6746-9449-4849-9838-03522eb0149f.","For Flie: the engine-off rule is a plain instruction the company may show workers at its own pump; Flie does not monitor refuelling.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d566a881-2072-451c-8f82-b58097c1d9ff","evidenceIds":["e3"],"note":"Atomic successor: art. 5.6.2.1.4 (refuelling only with the engines switched off)."},{"type":"DEPENDS_ON","target":"lk-2b55a28b-46af-4faf-8613-1a159f6c636c","evidenceIds":["e4","e6"],"note":"Scope is rubric 6.5 (art. 5.6.2.1.1 § 1); whether and in which class an installation is classified is stated in the rubric 6.5 record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e7","e8","e9","e10","e11","e12"],"note":"Art. 5.6.2.1.4 VLAREM II was inserted with chapter 5.6 from 1 June 2015 by the Flemish decree of 16 May 2014, in the present wording. The scope (art. 5.6.2.1.1, § 1 and the description of rubric 6.5) was the same in substance; the class limits within rubric 6.5 differed then, but the record does not state them. The 2017 version of art. 5.6.2.1.1 only added § 5."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-783d48c6-357c-45fb-88ab-a2201ed648b3

- inputSha256: `14d149008f2ea85d063670144de02ee801fb1a82dbd2d25ed4fc5b43aa1f4d57`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-057439a9494883b3b4b750ab (context), flemish-vlarem-ii-1995/p-aebfeaa35e2e35ad48ad398b (cited), flemish-vlarem-ii-1995/p-bb132bcccdcf5aa0f9698a4a (cited), flemish-vlarem-ii-1995/p-e1c7d90d00c103fc8f7291b2 (cited), flemish-vlarem-ii-1995/p-0b005421b0bf524ab8e5bcd0 (cited), flemish-vlarem-ii-1995/p-61bf4941f949521bf1d92da1 (context), flemish-vlarem-ii-1995/p-fe78480dc4a2bd4933e81a44 (context), flemish-vlarem-ii-1995/p-5e6c12d37dc06a8a44cb0ee7 (context), flemish-vlarem-ii-1995/p-5aaf83faa9b0096411424869 (cited), flemish-vlarem-ii-1995/p-a1634b1c944b114de6e20a7b (context), flemish-vlarem-ii-1995/p-8650d85109c6ddb841583765 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-57aff57559f73a3e2e3e0faf (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-bcd0a58f981c3076044fcd07 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-be6b66204a952020300ca1ab (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-8e1e4399a074920e3d0e5324 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-429ff9b07b6f6873270d7613 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-b6b2ca48a48ba7ee95f4b8f3 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-c6b77611c9c1c61a287a7beb (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-7e14369cc7bc93d5aa8a9f22 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-c2484522f6c12f1560a8a565 (context), flemish-permit-government-decree-2015/p-0dcc826691a7cf1bbfb13c9e (context), flemish-permit-government-decree-2015/p-5a7940466f58594169c549cc (cited), flemish-permit-government-decree-2015/p-b9baf9979fff845ff76d7256 (context), flemish-permit-government-decree-2015/p-4c98356f99a2da63cb233fcc (context), flemish-permit-government-decree-2015/p-77474c0f6836562cba0875e5 (cited), flemish-permit-government-decree-2015/p-6ed65f47c9222171d32afcdb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-783d48c6-357c-45fb-88ab-a2201ed648b3","kind":"obligation","title":"VLAREM II art. 5.17.3.3.9 § 1 (stores of dangerous gases in fixed tanks, version from 23 February 2017): precise written instructions are given to the appointee for the various operations to be carried out, and an appointee keeps constant attentive supervision of the operations in progress","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-aebfeaa35e2e35ad48ad398b","versionStart":"2014-10-04","quote":"is deze subafdeling van toepassing op de opslagplaatsen voor gevaarlijke gassen, vermeld in rubriek 17.1.2.2 van de indelingslijst, in vaste houders."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0b005421b0bf524ab8e5bcd0","versionStart":"2017-02-23","quote":"§1. Nauwkeurige en schriftelijke onderrichtingen worden aan de aangestelde gegeven voor de verschillende te verrichten handelingen. Een aangestelde moet voortdurend aandachtig toezicht houden op de behandelingen die aan de gang zijn."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bb132bcccdcf5aa0f9698a4a","versionStart":"2014-10-04","quote":"§2. Behoudens wat bepaald is in artikel 5.17.3.3.17, is deze subafdeling niet van toepassing op de op 1 mei 1999 bestaande opslagplaatsen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"De opslagplaatsen voor gevaarlijke gassen, vermeld in artikel 5.17.3.3.1, §2, beantwoorden aan de voorschriften van artikel 5.17.3.3.1, 5.17.3.3.2, 5.17.3.3.3, 5.17.3.3.8, 5.17.3.3.9, 5.17.3.3.10, 5.17.3.3.11, §§ 4, 5, 6, 7, 8 en 9, 5.17.3.3.12, 5.17.3.3.13, 5.17.3.3.14 en 5.17.3.3.15, alsook aan de volgende voorschriften:"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e1c7d90d00c103fc8f7291b2","versionStart":"2017-02-23","quote":"ART. 5.17.3.3.9. (vanaf 2017-02-23)"},{"id":"e9","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-bcd0a58f981c3076044fcd07","quote":"Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, afdeling 5.17.3, dat bestaat uit artikel 5.17.3.1 tot en met 5.17.3.20, vervangen door een afdeling dat bestaat uit artikel 5.17.3.1.1 tot en met 5.17.3.3.17:"},{"id":"e10","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-429ff9b07b6f6873270d7613","quote":"§1. Nauwkeurige en schriftelijke onderrichtingen worden aan de aangestelde gegeven voor de verschillende te verrichten handelingen."},{"id":"e11","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-7e14369cc7bc93d5aa8a9f22","quote":"is deze subafdeling van toepassing op de opslagplaatsen voor gevaarlijke gassen, vermeld in rubriek 17.1.2.2 van de indelingslijst, in vaste houders."},{"id":"e12","sourceId":"flemish-permit-government-decree-2015","passageId":"p-5a7940466f58594169c549cc","versionId":"1284032","versionStart":"2017-02-23","quote":"In artikel 5.17.3.3.9, § 4, eerste lid, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord \"milieuvergunning\" vervangen door de woorden \"omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit\"."},{"id":"e13","sourceId":"flemish-permit-government-decree-2015","passageId":"p-77474c0f6836562cba0875e5","versionId":"1284036","versionStart":"2017-02-23","quote":"In artikel 5.17.3.3.17, 2°, a), van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord \"milieuvergunning\" vervangen door de woorden \"omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit\"."}],"actor":{"text":"Operator of a store of dangerous gases in fixed tanks (rubric 17.1.2.2), and the appointee ('aangestelde') who carries out or supervises the operations.","evidenceIds":["e1","e2"]},"action":{"text":"Gives the appointee precise written instructions for the various operations; an appointee keeps constant attentive supervision of the operations in progress.","evidenceIds":["e2"]},"conditions":[{"text":"Applies to stores of dangerous gases in fixed tanks of rubric 17.1.2.2 in the scope of subsection 5.17.3.3 and, through art. 5.17.3.3.17, also to stores existing on 1 May 1999.","evidenceIds":["e1","e6","e7"]}],"timing":[{"text":"Article version from 23 February 2017.","evidenceIds":["e8"]}],"limitations":["Read from the Codex Vlaanderen plain-text copy of VLAREM II (SHA-256 1acee144…), whose table of contents lists art. 5.17.3.3.9 with the version '23/02/2017 - ...'. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.17.3.3.9 and art. 5.17.3.3.17 in its table of contents only with the version '23/02/2017 - ...' and art. 5.17.3.3.1 with the version '04/10/2014 - ...', and no other version; a consolidation is not the Belgian Official Gazette, whose texts were not read.","The federal royal decree of 21 October 1968 on stores of liquefied commercial propane, commercial butane or their mixtures in fixed unrefrigerated tanks, which art. 5.17.3.3.1 § 1 preserves, is archived as a Justel copy (propane-butane-stores-royal-decree-1968, text updated to 28 July 2005). Its publisher note says that it was repealed for the Flemish Community by a Flemish executive decree of 7 January 1992 (art. 813, 5°, from 1 January 1993) and that this decree was annulled by Council of State judgment no. 52.260 of 16 March 1995, not published in the Official Gazette. Its art. 15 has parallel filling rules (15.1 written instructions and an appointee who stays near the tank lorries and keeps attentive supervision; 15.4 hoses only in the open air; 15.5 no filling of a tank with visible safety defects; 15.6 no filling without a report of an approved body). Its current force in the Flemish Region and how it relates to art. 5.17.3.3.9 are not settled here.","The article heading is 'Vullen van de houders' (filling of the tanks); § 1 itself speaks of 'the various operations' without limiting them further.","LR5 improvement 2026-12-24 (split from lk-e0d29f2e-73d6-46f7-a981-6d4c35100d1a): this record states § 1 only; it says, as the text does, that an appointee keeps the supervision (the original title said 'the person filling'). § 4 is stated in lk-9a38ce33-3804-474f-846a-c886e15eaa5b and § 5 in lk-92e88f14-941a-4514-87c5-d19bbf6f3e76.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-e0d29f2e-73d6-46f7-a981-6d4c35100d1a","evidenceIds":["e2"],"note":"Atomic successor: art. 5.17.3.3.9 § 1 (written instructions and constant supervision)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e9","e10","e11","e12","e13"],"note":"Art. 5.17.3.3.9, § 1 VLAREM II has its present wording since section 5.17.3 was replaced from 1 June 2015 by art. 265 of the Flemish decree of 16 May 2014. The version from 23 February 2017 changed only the permit name in § 4; in art. 5.17.3.3.17 (stores existing on 1 May 1999) only point 2°, a) changed. For storage that already existed, stricter CLP-related rules applied only from 1 June 2016 (art. 3.2.3.3)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-95728c1e-019a-4182-af22-1bacffeb82ea

- inputSha256: `c1a937beed81aacbebe41db3146ba47f232eb66880268fe4005621ae2aabda6b`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-1efe61c28f2d8c5a7b11cbe0 (context), flemish-energy-decree-2009/p-f28ad64ee1298d5f55e8ca7d (cited), flemish-energy-decree-2009/p-16da8dfe6a2187ba8f4ebe7b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-95728c1e-019a-4182-af22-1bacffeb82ea","kind":"reference","title":"Energiedecreet art. 11.2/2.1, § 2, fourth paragraph (version from 1 September 2026): the Flemish Government may impose obligations on the instrumenting official, on the persons referred to in the first paragraph and on third parties in the context of carrying out the mention duties of § 2, first to third paragraphs","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-f28ad64ee1298d5f55e8ca7d","versionId":"1540861","versionStart":"2026-09-01","quote":"De Vlaamse Regering kan aan de instrumenterende ambtenaar, de personen, vermeld in het eerste lid, en aan derden verplichtingen opleggen in het kader van de uitvoering van de verplichtingen, vermeld in het eerste tot en met derde lid."}],"actor":{"text":"Flemish Government (enabling power).","evidenceIds":["e1"]},"action":{"text":"May impose obligations on the instrumenting official, on the persons referred to in the first paragraph (transferors and those creating or transferring a building right or long lease) and on third parties, in the context of carrying out the obligations of the first to third paragraphs of § 2.","evidenceIds":["e1"]},"limitations":["Source: Energiedecreet (flemish-energy-decree-2009), art. 11.2/2.1, § 2, Codex Vlaanderen version 1540861 from 1 September 2026, the only archived version of the article; earlier wording and the Belgian Official Gazette text were not read.","Enabling power only; it imposes no duty by itself. The archived Energiebesluit (flemish-energy-decree-2010) contains no reference to art. 11.2/2.1; its provisions on advertising and authentic deeds found by search (arts. 9.2.3, 9.2.3/1, 9.2.8 and 9.2.8/1) concern the energy performance certificate, not the § 2 mentions. Whether this power has been exercised stays UNKNOWN.","LR5 improvement 2026-12-24: split from the compound record lk-0b4e14e1-ef31-46cd-97ee-aae52ab7ae90, which initial reviews (blind Opus claude-w25-rev-a, package lp-13abb346ef682f8d80cc65cf; GPT-6.2 chatgpt-p1-011-20261214-review) found joined three duties with different actors and content and a Government power; this record states the Government power of § 2, fourth paragraph. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-0b4e14e1-ef31-46cd-97ee-aae52ab7ae90","evidenceIds":["e1"],"note":"Atomic successor: the Government power of § 2, fourth paragraph"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of art. 11.2/2.1, § 2 of the Energy Decree. The same sentence stood in § 2 before (art. 13, 4° of the decree of 17 December 2021, from 21 March 2022), but then the duties it refers to covered only non-residential buildings and units. When they were extended to residential buildings and to the forms of transfer named now is not archived. It is a power only; use of it is not shown."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-980fbcef-94d1-415d-b74d-63853d1810e8

- inputSha256: `49cd42b739e4295d28c2d67958ca7d12a19b94afe8e7c15ab3a01e9b633b177c`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-bcac16dd30d64c7b461160b9 (cited), flemish-energy-decree-2009/p-e76a59148df89d5c3826137c (cited), flemish-energy-decree-2009/p-aa72138201df27a64d741adc (cited), flemish-energy-decree-2009/p-4adea19bbfc2e205a94e84b4 (context), flemish-energy-decree-2009/p-e87e8275531ddfa07544884c (cited), flemish-energy-decree-2009/p-ef313a77c9eba4eba35507b0 (cited), flemish-energy-decree-2009/p-05bd152b59ac465bac020be7 (context), flemish-energy-decree-2010/p-04271d4e7d9cf05abec5eebd (context), flemish-energy-decree-2010/p-e0ccf5fc26a13e66f221c542 (cited), flemish-energy-decree-2010/p-d5682d0fd52f5d7b03b74318 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-980fbcef-94d1-415d-b74d-63853d1810e8","kind":"deadline","title":"Distribution network operator pays a well-founded prolonged-outage compensation claim within 60 days after it was filed (Flemish Energy Decree art. 4.1.11/5 § 3, second sentence)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-e76a59148df89d5c3826137c","versionId":"1540832","versionStart":"2026-03-21","quote":"Binnen zestig dagen die volgen op de indiening van de aanvraag, wordt de vergoeding door de distributienetbeheerder betaald als de aanvraag gegrond is."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-e87e8275531ddfa07544884c","versionId":"1540832","versionStart":"2026-03-21","quote":"§ 1. De netbeheerder is de netgebruiker, aangesloten op het distributienet, een vergoeding verschuldigd in geval van een niet-geplande stroomonderbreking met technische oorzaak van minstens vier uur."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-bcac16dd30d64c7b461160b9","versionId":"1540832","versionStart":"2026-03-21","quote":"§ 2. De vergoedingsplicht, vermeld in paragraaf 1, geldt niet in geval van een onderbreking als gevolg van een noodsituatie of overmacht, zoals omschreven in de technische reglementen."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-aa72138201df27a64d741adc","versionId":"1540832","versionStart":"2026-03-21","quote":"De Vlaamse Regering bepaalt, na advies van de Vlaamse Nutsregulator, de voorwaarden en de procedure tot indiening van de aanvraag van de vergoeding."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-ef313a77c9eba4eba35507b0","versionId":"1540833","versionStart":"2026-03-21","quote":"De bepalingen van onderafdeling III tot en met V, VII en VIII gelden behoudens andersluidende contractuele bepalingen."},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-e0ccf5fc26a13e66f221c542","versionId":"1272988","versionStart":"2015-08-20","quote":"De vergoeding wordt door de distributienetbeheerder aan de aanvrager betaald binnen zestig kalenderdagen die volgen op de indiening van een volledige aanvraag, als de aanvraag ontvankelijk en gegrond is."}],"actor":{"text":"Distribution network operator (distributienetbeheerder) that received the claim.","evidenceIds":["e1"]},"action":{"text":"Pay the compensation within sixty days following the filing of the claim if the claim is well founded.","evidenceIds":["e1"]},"conditions":[{"text":"The claim concerns the compensation of art. 4.1.11/5 § 1: it is owed to a network user connected to the distribution network for an unplanned power interruption with a technical cause of at least four hours.","evidenceIds":["e2"]},{"text":"The claim follows the conditions and procedure for filing that the Flemish Government sets after advice of the Vlaamse Nutsregulator (art. 4.1.11/5 § 4, second paragraph). The Energiebesluit of 19 November 2010, art. 3.1.43 § 4, third paragraph (version 1272988 from 20 August 2015, no end date), provides that the operator pays the compensation within sixty calendar days following the filing of a complete claim, if the claim is admissible and well founded. Whether that wording departs from the decree's period counted from the filing of the claim was not assessed. Other implementing rules were not checked, so they are UNKNOWN.","evidenceIds":["e4","e6"]},{"text":"The claim is well founded.","evidenceIds":["e1"]}],"exceptions":[{"text":"Art. 4.1.11/5 § 2: no compensation is owed for an interruption caused by an emergency or force majeure as defined in the technical regulations. The technical regulations were not read, so what counts as an emergency or force majeure there is UNKNOWN.","evidenceIds":["e3"]},{"text":"Art. 4.1.11/2, first paragraph: the provisions of onderafdelingen III to V, VII and VIII (art. 4.1.11/5 is in onderafdeling V, 'Forfaitaire vergoeding bij langdurige stroomonderbreking') apply save contrary contractual provisions. Whether and how a contract derogates from this rule is UNKNOWN.","evidenceIds":["e5"]}],"timing":[{"text":"Within 60 days following the filing of the claim.","evidenceIds":["e1"]}],"limitations":["The compensation amounts of § 1 and the operator's subrogation under § 4, first paragraph, are not part of this record.","A construction company is the beneficiary of this duty, not its addressee, when it is a network user connected to the distribution network.","LR5 improvement 2026-12-24: created as the operator-side successor of lk-b4a25a39-f4ac-4f36-b245-73a03ecce3e1 after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-feccf9c63ed91fe97fce590b) found that record joined the network user's 30-day filing deadline and the operator's 60-day payment duty.","Art. 4.1.11/2, second paragraph (version 1540833 from 21 March 2026), states that these provisions do not exclude the application of other legal provisions and also contains a cap per incident and a rule against compensation beyond full reparation; those rules and any other legal basis for compensation are not part of this record.","The operator's acknowledgement within ten working days, its notice of an inadmissible or incomplete claim and its written notice of payment with the calculation method (Energiebesluit art. 3.1.43 § 4) are not part of this record.","LR5 improvement 2026-12-25: final review claude-w25-rev-a (package lp-5b86c1b439f675bf58a9d0d1, finding f1) found the onderafdeling-wide contractual derogation of art. 4.1.11/2, first paragraph, missing; it is now an exception, art. 4.1.11/2, second paragraph, is named in the limitations, and the implementing rule of Energiebesluit art. 3.1.43 § 4, third paragraph, is quoted.","Archived Codex wording only (version 1540832 from 21 March 2026, no end date). Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b4a25a39-f4ac-4f36-b245-73a03ecce3e1","evidenceIds":["e1"],"note":"Atomic successor: art. 4.1.11/5 § 3, second sentence (operator pays a well-founded claim within 60 days)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-21","evidenceIds":["e1","e2","e3","e5"],"note":"Start of the archived Codex Vlaanderen versions of art. 4.1.11/5 (compensation, payment within 60 days) and art. 4.1.11/2 (contrary contract terms) of the Energy Decree. The act that made them is not archived. A 60-day payment term is probably older: art. 3.1.43, § 4 of the Energiebesluit holds one in a version from 20 August 2015. The decree text of that time is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived Codex version; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-a49b322a-b61d-4f3e-8b9d-5e3ade924afe

- inputSha256: `f1e8a3f248310041767d3011bbe2350d85f8268f7a642389802f9f7a13cd4bf3`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-d8c556b93934b465a332278d (context), flemish-energy-decree-2009/p-0752401d8da4c1c0861dd5d2 (cited), flemish-energy-decree-2009/p-8855c8981be4759d9e9996f4 (context), flemish-energy-decree-2009/p-a0a378f649789ea8c6e6b1e8 (context), flemish-energy-decree-2009/p-3e2b0a82b11f536af92c9474 (cited), flemish-energy-decree-2009/p-ee9c48ce0b60fa4a9ba8a48f (cited), flemish-energy-decree-2009/p-ec32637ea7b8e688ab9f41e9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a49b322a-b61d-4f3e-8b9d-5e3ade924afe","kind":"deadline","title":"Direct-line levy (Energy Decree art. 14.3.1): the designated official enters the levy in the assessment roll and declares it enforceable before 1 April of the year after the levy year (art. 14.3.5 § 1, first paragraph)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-0752401d8da4c1c0861dd5d2","versionId":"1355429","versionStart":"2019-01-01","quote":"§ 1. Vóór 1 april van het jaar dat volgt op het heffingsjaar, wordt de heffing in het kohier ingeschreven en uitvoerbaar verklaard door de ambtenaar die de Vlaamse Regering daarvoor heeft aangewezen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-3e2b0a82b11f536af92c9474","versionId":"1355425","versionStart":"2019-01-01","quote":"Er wordt een heffing ingesteld op de exploitatie van een toegelaten directe lijn die de grenzen van de eigen site overschrijdt, vermeld in artikel 4.5.1, § 2, en die gelegen is in het Vlaamse Gewest."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-0752401d8da4c1c0861dd5d2","versionId":"1355429","versionStart":"2019-01-01","quote":"Ter uitvoering van het kohier worden de aanslagbiljetten naar de heffingsplichtigen gestuurd. Deze aanslagbiljetten bevatten:"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-ee9c48ce0b60fa4a9ba8a48f","versionId":"1355429","versionStart":"2019-01-01","quote":"§ 3. Als er door deze titel niet van wordt van afgeweken, zijn op deze heffing de bepalingen van titel III van de Vlaamse Codex Fiscaliteit van 13 december 2013 van overeenkomstige toepassing."}],"actor":{"text":"The official the Flemish Government designates for this purpose.","evidenceIds":["e1"]},"action":{"text":"Enters the direct-line levy in the assessment roll and declares it enforceable before 1 April of the year after the levy year. Assessment notices are sent to the levy payers in execution of the roll.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Applies to the levy of art. 14.3.1 on operating an authorised direct line that crosses the boundaries of its own site (art. 4.5.1, § 2) and is located in the Flemish Region.","evidenceIds":["e2"]},{"text":"Unless title XIV derogates, the provisions of title III of the Flemish Tax Code of 13 December 2013 apply mutatis mutandis to this levy (art. 14.3.5 § 3).","evidenceIds":["e4"]}],"timing":[{"text":"Before 1 April of the year following the levy year.","evidenceIds":["e1"]}],"limitations":["Article 14.3.5 § 1, first paragraph, and the sentence on sending the assessment notices, for the direct-line levy of article 14.3.1 only (original record lk-6198cbd3-00df-44c5-8244-23f09375d333). The roll particulars required on pain of nullity are in lk-e3b9289d-a1a8-4ed9-8ee8-44f62d0db4aa; the levy payer's payment deadline is in lk-bda66716-9753-4478-a796-f77bb6d83823 and the administrative appeal in lk-616698a5-b136-42a6-ae3c-3cb4d288b2b5. The notice contents (§ 1, 1° to 8°) are not stated here.","Title III of the Flemish Tax Code of 13 December 2013, applied mutatis mutandis by § 3, is not archived and was not read; whether it adds to or changes this deadline stays unknown.","LR5 improvement 2026-12-25: split from the compound record lk-6198cbd3-00df-44c5-8244-23f09375d333 after blind Opus final reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-d83497430b160cf16a1fd9a3) found that it joined the roll deadline of the designated official, the payment deadline of the levy payer and the levy payer's administrative appeal; quotations re-checked against the archived Codex text of art. 14.3.1 (version 1355425) and art. 14.3.5 (version 1355429).","Research proposition, not validated; archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-6198cbd3-00df-44c5-8244-23f09375d333","evidenceIds":["e1","e3"],"note":"Atomic successor of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen versions of art. 14.3.1 (the direct-line levy) and art. 14.3.5, § 1 (entry in the roll before 1 April) of the Energy Decree. Because the roll follows the levy year, the first deadline for levy year 2019 fell before 1 April 2020. Whether an older levy text existed is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived Codex version; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-af4c6746-9449-4849-9838-03522eb0149f

- inputSha256: `e3b519a8a7d2a070cce096fdd9ecae4b6ce57c21c913ef174fc15616ae5547c9`
- dependencyDigests: `{"lk-2b55a28b-46af-4faf-8613-1a159f6c636c": "2915690424741a0317955c592c21c4298121020caa3ddbd7c94e7ed314149c97"}`
- passages: flemish-vlarem-ii-1995/p-c444b89cb826f3da222a769a (context), flemish-vlarem-ii-1995/p-874aba393bb5bf67bb21fab4 (cited), flemish-vlarem-ii-1995/p-d8bdc4b891ce8b874cbec670 (context), flemish-vlarem-ii-1995/p-20f73b464d0338049121fa9c (context), flemish-vlarem-ii-1995/p-b7bb40509e778f8fc5bc94f2 (cited), flemish-vlarem-ii-1995/p-ff3db7d249a093044840a689 (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c91c23bcbc4e1b8c95d727cb (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-f6349bf9bb4aa7fb25ab0519 (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c9055f4e3e0f69fb42ba29a5 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-6e4c1f719cad6ac34098fec2 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-090402b9f017dd6a114719f9 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-bc6b5010c6c7ee9f0b1fbd9f (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-baac73984b5664a97157dbaa (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-fa9353fa300e7194e7e68bd7 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-5736958c57c6522434bc9aea (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-0cf6c5c187c96d9be2606f9c (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-981413ab8d99dbfcf43acfdd (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-dfcae8c1ac2cec15bba1487f (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-9459217f05780092264fd9a3 (context), flemish-permit-government-decree-2015/p-02dcde9741e88050a1acea3f (context), flemish-permit-government-decree-2015/p-8b94ca74db3b0e7e92b71159 (cited), flemish-permit-government-decree-2015/p-fe4ddb1c50d055676705934a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-af4c6746-9449-4849-9838-03522eb0149f","kind":"obligation","title":"VLAREM II art. 5.6.2.1.2 (fuel dispensing installations for motor vehicles, rubric 6.5; version from 1 June 2015): without prejudice to the other rules of the decree, the necessary measures are taken to prevent spilling of liquid fuels and pollution of the soil, groundwater and surface water; in an incident, effective measures are taken at once to prevent the liquid fuels from spreading","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-874aba393bb5bf67bb21fab4","versionStart":"2015-06-01","quote":"Met behoud van de toepassing van de voorschriften van dit besluit, worden de nodige maatregelen getroffen om het morsen van vloeibare brandstoffen, verontreiniging van de bodem, het grond- en oppervlaktewater te voorkomen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-874aba393bb5bf67bb21fab4","versionStart":"2015-06-01","quote":"In geval van een incident worden onmiddellijk doeltreffende maatregelen getroffen om de verspreiding van vloeibare brandstoffen te voorkomen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b7bb40509e778f8fc5bc94f2","versionStart":"2017-02-23","quote":"§1. Deze afdeling is van toepassing op de inrichtingen, vermeld in rubriek 6.5 van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-874aba393bb5bf67bb21fab4","versionStart":"2015-06-01","quote":"ART. 5.6.2.1.2. (vanaf 2015-06-01)"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-f6349bf9bb4aa7fb25ab0519","versionId":"1553163","versionStart":"2026-11-03","quote":"6.5. | brandstofverdeelinstallaties voor motorvoertuigen, namelijk installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen, bestemd voor de voeding van de erop geïnstalleerde motor(en):\n6.5. | 1° | | inrichtingen met maximaal 2 verdeelslangen | | | | | 3\n6.5. | 2° | | overige inrichtingen | | | | | 2 | | B | | B"},{"id":"e7","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-090402b9f017dd6a114719f9","quote":"wordt een hoofdstuk 5.6, dat bestaat uit artikel 5.6.1.1.1 tot en met 5.6.2.3.8, ingevoegd, vanaf 1 juni 2015, dat luidt als volgt:"},{"id":"e8","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-fa9353fa300e7194e7e68bd7","quote":"Art. 5.6.2.1.2. Met behoud van de toepassing van de voorschriften van dit besluit, worden de nodige maatregelen getroffen om het morsen van vloeibare brandstoffen, verontreiniging van de bodem, het grond- en oppervlaktewater te voorkomen."},{"id":"e9","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-981413ab8d99dbfcf43acfdd","quote":"6° in rubriek 6 worden vanaf 1 juni 2015 de volgende wijzigingen aangebracht:"},{"id":"e10","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-dfcae8c1ac2cec15bba1487f","quote":"6.5. | Brandstofverdeelinstallaties voor motorvoertuigen, zijnde installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen bestemd voor de voeding van de erop geïnstalleerde motor(en):"},{"id":"e11","sourceId":"flemish-permit-government-decree-2015","passageId":"p-8b94ca74db3b0e7e92b71159","versionId":"1283967","versionStart":"2017-02-23","quote":"Aan artikel 5.6.2.1.1 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt een paragraaf 5 toegevoegd, die luidt als volgt :"}],"actor":{"text":"The operator of a fuel dispensing installation for motor vehicles classified under rubric 6.5 (the article is worded in the passive and names no addressee).","evidenceIds":["e4","e5"]},"action":{"text":"Takes the necessary measures to prevent spilling of liquid fuels and pollution of soil, groundwater and surface water, and in an incident takes effective measures at once to prevent the fuel from spreading.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Applies to installations under rubric 6.5 of the classification list.","evidenceIds":["e4"]},{"text":"Without prejudice to the other rules of the decree.","evidenceIds":["e1"]}],"timing":[{"text":"In an incident, the measures against the spreading of liquid fuels are taken immediately.","evidenceIds":["e2"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.6.2.1.1 (version '23/02/2017 - ...') and art. 5.6.2.1.2 in its table of contents only with the version '01/06/2015 - ...', and no other version; a consolidation is not the Belgian Official Gazette, whose texts were not read.","Afdeling 5.6.2 applies to installations under rubric 6.5 of the classification list (art. 5.6.2.1.1 § 1, version from 23 February 2017). Whether an installation is a rubric 6.5 installation and its class follow the rubric 6.5 classification (annex 1, version from 3 November 2026), stated in lk-2b55a28b-46af-4faf-8613-1a159f6c636c. Rubric 6.5 speaks of motor vehicles ('motorvoertuigen'); whether a pump that fills only non-road construction machinery or the company's own machines is covered was not established, and whether a particular depot pump is classified is not concluded here.","LR5 improvement 2026-12-24 (split from lk-d566a881-2072-451c-8f82-b58097c1d9ff): this record states art. 5.6.2.1.2 only; the engine-off refuelling rule of art. 5.6.2.1.4 is stated in lk-67a6bba5-8b11-4c6d-bddc-728419699a71. The rubric 6.5 class thresholds are no longer restated (see lk-2b55a28b-46af-4faf-8613-1a159f6c636c); e6 is kept as the classification row that the scope refers to.","The text does not specify which measures are 'necessary' or 'effective'; the environmental permit may set more. Flie does not monitor fuel handling.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d566a881-2072-451c-8f82-b58097c1d9ff","evidenceIds":["e1","e2"],"note":"Atomic successor: art. 5.6.2.1.2 (prevention of spills and pollution, measures on an incident)."},{"type":"DEPENDS_ON","target":"lk-2b55a28b-46af-4faf-8613-1a159f6c636c","evidenceIds":["e4","e6"],"note":"Scope is rubric 6.5 (art. 5.6.2.1.1 § 1); whether and in which class an installation is classified is stated in the rubric 6.5 record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e5","e7","e8","e9","e10","e11"],"note":"Art. 5.6.2.1.2 VLAREM II, version from 1 June 2015, inserted with chapter 5.6 by the Flemish decree of 16 May 2014 and not changed since in the archived Codex text. Rubric 6.5 described the same installations then; only its class limits, which the record does not state, differed. The 2017 version of the scope article 5.6.2.1.1 only added § 5."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-bda66716-9753-4478-a796-f77bb6d83823

- inputSha256: `b072c04abc107d2b79326e1f96e42cf443d4145b605109e0ec3fedef52028029`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-d8c556b93934b465a332278d (context), flemish-energy-decree-2009/p-0752401d8da4c1c0861dd5d2 (cited), flemish-energy-decree-2009/p-8855c8981be4759d9e9996f4 (context), flemish-energy-decree-2009/p-a0a378f649789ea8c6e6b1e8 (context), flemish-energy-decree-2009/p-3e2b0a82b11f536af92c9474 (cited), flemish-energy-decree-2009/p-ee9c48ce0b60fa4a9ba8a48f (cited), flemish-energy-decree-2009/p-ec32637ea7b8e688ab9f41e9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bda66716-9753-4478-a796-f77bb6d83823","kind":"deadline","title":"Direct-line levy (Energy Decree art. 14.3.1): the direct-line operator as levy payer pays the levy within two months after the assessment notice is sent (art. 14.3.5 § 1, last paragraph)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-0752401d8da4c1c0861dd5d2","versionId":"1355429","versionStart":"2019-01-01","quote":"De heffingsplichtige moet de heffing betalen binnen twee maanden nadat het aanslagbiljet is verzonden."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-3e2b0a82b11f536af92c9474","versionId":"1355425","versionStart":"2019-01-01","quote":"Er wordt een heffing ingesteld op de exploitatie van een toegelaten directe lijn die de grenzen van de eigen site overschrijdt, vermeld in artikel 4.5.1, § 2, en die gelegen is in het Vlaamse Gewest."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-3e2b0a82b11f536af92c9474","versionId":"1355425","versionStart":"2019-01-01","quote":"De beheerder van de directe lijn, vermeld in het eerste lid, die voor de toepassing van dit hoofdstuk de heffingsplichtige is, is de heffing verschuldigd."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-0752401d8da4c1c0861dd5d2","versionId":"1355429","versionStart":"2019-01-01","quote":"Ter uitvoering van het kohier worden de aanslagbiljetten naar de heffingsplichtigen gestuurd. Deze aanslagbiljetten bevatten:"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-0752401d8da4c1c0861dd5d2","versionId":"1355429","versionStart":"2019-01-01","quote":"7° de uiterste betaaldatum;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-ee9c48ce0b60fa4a9ba8a48f","versionId":"1355429","versionStart":"2019-01-01","quote":"§ 3. Als er door deze titel niet van wordt van afgeweken, zijn op deze heffing de bepalingen van titel III van de Vlaamse Codex Fiscaliteit van 13 december 2013 van overeenkomstige toepassing."}],"actor":{"text":"The operator of an authorised direct line crossing the boundaries of its own site (art. 4.5.1, § 2) located in the Flemish Region, who is the levy payer (heffingsplichtige) for title XIV, chapter 3, and owes the levy.","evidenceIds":["e2","e3"]},"action":{"text":"Pays the direct-line levy within two months after the assessment notice was sent.","evidenceIds":["e1"]},"conditions":[{"text":"Applies to the levy of art. 14.3.1 on operating an authorised direct line that crosses the boundaries of its own site (art. 4.5.1, § 2) and is located in the Flemish Region.","evidenceIds":["e2"]},{"text":"The assessment notices are sent to the levy payers in execution of the roll and state, among other things, the final payment date (§ 1, third paragraph, 7°).","evidenceIds":["e4","e5"]},{"text":"Unless title XIV derogates, the provisions of title III of the Flemish Tax Code of 13 December 2013 apply mutatis mutandis to this levy (art. 14.3.5 § 3).","evidenceIds":["e6"]}],"timing":[{"text":"Within two months after the assessment notice was sent.","evidenceIds":["e1"]}],"limitations":["Article 14.3.5 § 1, last paragraph, for the direct-line levy of article 14.3.1 only (original record lk-6198cbd3-00df-44c5-8244-23f09375d333). The roll deadline is in lk-a49b322a-b61d-4f3e-8b9d-5e3ade924afe and the administrative appeal in lk-616698a5-b136-42a6-ae3c-3cb4d288b2b5. The levy rates of art. 14.3.2 are not stated here.","Title III of the Flemish Tax Code of 13 December 2013, applied mutatis mutandis by § 3, is not archived and was not read; the consequences of late payment, such as any interest or recovery rules, stay unknown.","LR5 improvement 2026-12-25: split from the compound record lk-6198cbd3-00df-44c5-8244-23f09375d333 after blind Opus final reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-d83497430b160cf16a1fd9a3) found that it joined the roll deadline of the designated official, the payment deadline of the levy payer and the levy payer's administrative appeal; quotations re-checked against the archived Codex text of art. 14.3.1 (version 1355425) and art. 14.3.5 (version 1355429).","Research proposition, not validated; archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-6198cbd3-00df-44c5-8244-23f09375d333","evidenceIds":["e1","e2","e3"],"note":"Atomic successor of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen versions of art. 14.3.1 (the direct-line levy and who owes it) and art. 14.3.5, § 1, last paragraph (payment within two months) of the Energy Decree. The first notices could only follow later, once the levy was entered in the roll. Whether an older levy text existed is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived Codex version; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-d2a01470-0c92-4018-870b-32f6f757d15f

- inputSha256: `c7531b67866b93425740d00de4406a1bc6781f607650d50054869e2f6453f9d2`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-cf269740a315d1ba46418cc0 (context), flemish-vlarem-ii-1995/p-b8f16aefaeada2b9395b98f4 (cited), flemish-vlarem-ii-1995/p-a430c144d87dbdee2cd50dd1 (context), flemish-vlarem-ii-1995/p-03e73f6c3f5f174fa8148992 (context), flemish-vlarem-ii-1995/p-0f774482b41e248fe316019b (cited), flemish-vlarem-ii-1995/p-28bbdbf39532d9e4451d2714 (context), flemish-environment-amendment-decree-2016-03-18/p-e8e5496c2f9f32a233af4005 (context), flemish-environment-amendment-decree-2016-03-18/p-d24af76ddcefa5685de029a0 (cited), flemish-environment-amendment-decree-2016-03-18/p-cbfbf4c5c2190501d68a89d4 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-59c07e5d54f14ca5e0d77278 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-bc56fe7802fbeb11062cfd4a (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-1c3c24829532e6fa3be268a8 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-d4941f6aa4c446ddd06c07f0 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-4c596267cc4290e44a28ea3f (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-78be6ac89135b335565689c5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d2a01470-0c92-4018-870b-32f6f757d15f","kind":"obligation","title":"VLAREM II art. 6.5.5.4, first paragraph (chapter 6.5, private storage installations whose fuel-oil tank holds less than 5,000 kg and serves to heat a building used mainly as a dwelling; version from 1 January 2025): the operator ensures that the storage installation is always in a good state of operation and maintenance and in particular that any pollution of the environment is prevented, and ensures that the marking plate always remains legible","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b8f16aefaeada2b9395b98f4","versionStart":"2025-01-01","quote":"ART. 6.5.5.4. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b8f16aefaeada2b9395b98f4","versionStart":"2025-01-01","quote":"De exploitant dient er zorg voor te dragen dat de opslaginstallatie steeds in goede staat van werking en onderhoud verkeert en in het bijzonder dat elke verontreiniging van het milieu wordt voorkomen. Hij draagt er zorg voor dat de merkplaat steeds leesbaar blijft."},{"id":"e5","sourceId":"flemish-environment-amendment-decree-2016-03-18","passageId":"p-d24af76ddcefa5685de029a0","versionStart":"2016-09-05","quote":"ART 159. (vanaf 2016-09-05)"},{"id":"e6","sourceId":"flemish-environment-amendment-decree-2016-03-18","passageId":"p-d24af76ddcefa5685de029a0","versionStart":"2016-09-05","quote":"In artikel 6.5.1.1 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord \"waterinhoud\" vervangen door het woord \"inhoud\"."},{"id":"e7","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-bc56fe7802fbeb11062cfd4a","versionStart":"2025-01-01","quote":"In artikel 6.5.5.4 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 19 september 2008 en gewijzigd bij het besluit van de Vlaamse Regering van 7 juni 2013, worden de volgende wijzigingen aangebracht:"},{"id":"e8","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-4c596267cc4290e44a28ea3f","versionStart":"2025-01-01","quote":"1° in het eerste lid worden de woorden “waarschuwings- of beveiligingssysteem” vervangen door de woorden “het systeem tegen overvulling”;"}],"actor":{"text":"The operator of a private heating-oil storage installation under chapter 6.5.","evidenceIds":["e4","e2","e3"]},"action":{"text":"Keeps the storage installation always in a good state of operation and maintenance, in particular prevents any pollution of the environment, and keeps the marking plate legible.","evidenceIds":["e4"]},"timing":[{"text":"Continuing duty ('steeds'); article version from 1 January 2025.","evidenceIds":["e4","e1"]}],"limitations":["Other paragraphs of art. 6.5.5.4 are in separate records: upkeep and marking plate (lk-d2a01470-0c92-4018-870b-32f6f757d15f), pollution or leak response (lk-d747507c-9bd9-4515-9ff9-ae5ab367f32f) and reuse after repair (lk-543c2d7f-43ca-46a1-9eb7-2d0abeafbb82).","Chapter 6.5 (part 6, rules for installations that are not classified) applies to private storage installations whose fuel-oil tank holds less than 5,000 kg and that serve to heat a building used mainly as a dwelling (art. 6.5.1.1); whether a given installation falls under chapter 6.5 or a classified regime was not checked. A heating contractor or installer working on a client's tank is not named as the duty-holder.","Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date 2025-01-01 of the archived wording. The archived Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents) lists arts. 6.5.5.4 and 6.5.1.1 (01/01/2025 - ...) in that version with no later or future version. The Belgian Official Gazette texts of the amending decrees were not read.","LR5 improvement 2026-12-25: split from the compound record lk-f6491bee-c879-4e17-a4c8-298de71c1978 after blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-5fed78d81b16cb4a460c9bd2) found that it joined three duties of art. 6.5.5.4 with different triggers; this record states the first paragraph only. Quotations re-checked against the archived text of arts. 6.5.5.4 and 6.5.1.1 (version from 1 January 2025).","Research proposition, not validated, not legal advice and not an executable rule; archived wording only. Empty arrays do not establish that no other conditions, exceptions or deadlines exist, and applicability to a given company, site or installation was not checked."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f6491bee-c879-4e17-a4c8-298de71c1978","evidenceIds":["e4"],"note":"Atomic successor of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-09-05","evidenceIds":["e5","e6","e7","e8"],"note":"The date is that of the scope: art. 6.5.1.1 VLAREM II has used \"inhoud\" (less than 5,000 kg) since 5 September 2016 (art. 159 of the Flemish decree of 18 March 2016). Art. 6.5.5.4, first paragraph is older: art. 63 of the decree of 6 September 2024 lists only amendments of 19 September 2008 and 7 June 2013 and itself changed only the other paragraphs. The 2025 change to art. 6.5.1.1 concerned the name of the overfill system and the building rules, which this record does not state. The 2008 text is not archived, so the first paragraph is dated from the amendment history and not from its own text."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-fa710dd1-de81-4f31-94ea-a18eec06d186

- inputSha256: `82590bc8f5c94d25bc4a0f23ef76d7fa8f75375542466b417aefb4f2bc82740b`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-699d0fa4901312a54e95c50f (context), flemish-energy-decree-2010/p-5c69255d59a4c361b4c4bcc3 (cited), flemish-energy-decree-2010/p-b8eba2b4a4bbfa5b893cef2d (context), flemish-energy-decree-2010/p-a6ed129b25d42fd3032830cf (context), flemish-energy-decree-2010/p-fefdee3c1a89aaa44de7fa6c (cited), flemish-energy-decree-2010/p-13a618f326bae84e2b8c23e0 (context), flemish-energy-decree-2010/p-00fe90f3698c193dcca0fcde (cited), flemish-energy-decree-2010/p-529d425bbe28251596643a74 (cited), flemish-energy-decree-2010/p-0b569ef6c80341f0b276a9de (context), flemish-energy-decree-2010/p-1a55164cf8b94935d4cb9031 (cited), flemish-energy-decree-2010/p-f50004e7d9f57bc9a33c9785 (context), flemish-energy-decree-2010/p-2390aefe683dad093559bc8c (context), flemish-energy-decree-2010/p-88287c8ca7f8844a161b441e (cited), flemish-energy-decree-2010/p-468516ec0598161f706a8331 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fa710dd1-de81-4f31-94ea-a18eec06d186","kind":"obligation","title":"Energiebesluit art. 9.2.6/2 (version from 7 September 2023): every large non-residential unit in Flanders continuously has a valid EPC for non-residential buildings, from 1 January 2024 for public buildings and buildings used by the listed public authorities, from 1 January 2025 for other large units of at least 1000 m2 and from 1 January 2026 for other large units below 1000 m2; the owner, the holder of a real right or, where a long lease (erfpacht) or building right (opstalrecht) exists, the long leaseholder or building-right holder meets the duty; units demolished as a whole under the stated conditions are exempt, and a valid EPC at construction covering the whole unit may be used","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-5c69255d59a4c361b4c4bcc3","versionId":"1483079","versionStart":"2023-09-07","quote":"Alle grote niet-residentiële eenheden beschikken continu over een geldig energieprestatiecertificaat voor niet-residentiële gebouwen en dit vanaf de hierna volgende data:"},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-5c69255d59a4c361b4c4bcc3","versionId":"1483079","versionStart":"2023-09-07","quote":"1° de publieke gebouwen en de gebouwen die geen publiek gebouw zijn maar worden gebruikt door de federale overheid, inclusief de parastatalen; de Vlaamse overheid, inclusief de intern en extern verzelfstandigde agentschappen; de provinciale overheden, inclusief de autonome provinciebedrijven en de extern verzelfstandigde agentschappen; de gemeentelijke overheden, inclusief de O.C.M.W.'s, autonome gemeentebedrijven, de extern verzelfstandigde agentschappen en verenigingen en vennootschappen voor maatschappelijk welzijn; de intergemeentelijke samenwerkingsverbanden; de politiezones; de hulpverleningszones en de overheidsbedrijven: 1 januari 2024;"},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-5c69255d59a4c361b4c4bcc3","versionId":"1483079","versionStart":"2023-09-07","quote":"2° de grote niet-residentiële eenheden ander dan vermeld in punt 1°, met een bruikbare vloeroppervlakte groter dan of gelijk aan 1000 m2: 1 januari 2025;"},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-5c69255d59a4c361b4c4bcc3","versionId":"1483079","versionStart":"2023-09-07","quote":"3° de grote niet-residentiële eenheden ander dan vermeld in punt 1°, met een bruikbare vloeroppervlakte kleiner dan 1000 m2: 1 januari 2026."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-5c69255d59a4c361b4c4bcc3","versionId":"1483079","versionStart":"2023-09-07","quote":"Aan de verplichting, vermeld in het eerste lid, wordt voldaan door de eigenaar, de houder van een zakelijk recht of als er een erfpacht of opstalrecht op het niet-residentiële gebouw of de niet-residentiële gebouweenheid bestaat door respectievelijk de erfpachter of de opstalhouder van de niet-residentiële gebouwen en niet-residentiële gebouweenheden, vermeld in het eerste lid."},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-5c69255d59a4c361b4c4bcc3","versionId":"1483079","versionStart":"2023-09-07","quote":"In afwijking van het eerste lid hoeven grote niet-residentiële eenheden die in hun geheel afgebroken worden niet te voldoen aan de verplichting, vermeld in het eerste lid, als cumulatief voldaan wordt aan de volgende voorwaarden:"},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-5c69255d59a4c361b4c4bcc3","versionId":"1483079","versionStart":"2023-09-07","quote":"1° voor de sloop van de grote niet-residentiële eenheid is een omgevingsvergunning verleend dat het aspect afbraak bevat conform in artikel 4.2.1, 1°, c) van de Vlaamse Codex Ruimtelijke Ordening;"},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-5c69255d59a4c361b4c4bcc3","versionId":"1483079","versionStart":"2023-09-07","quote":"2° de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder van de grote niet-residentiële eenheid meldt dat bij het VEKA uiterlijk één maand voor de verplichting, vermeld in het eerste lid, in werking treedt, of in voorkomend geval, één maand voordat het energieprestatiecertificaat vernieuwd moet worden;"},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-5c69255d59a4c361b4c4bcc3","versionId":"1483079","versionStart":"2023-09-07","quote":"3° de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder van de grote niet-residentiële eenheid bewijst uiterlijk binnen vijf jaar nadat de omgevingsvergunning is verleend als vermeld in 1°, het einde van de sloopwerken van de grote niet-residentiële eenheid."},{"id":"e10","sourceId":"flemish-energy-decree-2010","passageId":"p-5c69255d59a4c361b4c4bcc3","versionId":"1483079","versionStart":"2023-09-07","quote":"De melding, vermeld in het derde lid, 2°, bevat minstens en kopie van de verleende vergunning, de ligging en de gegevens van de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder. De minister kan nadere regels bepalen voor de vorm en de inhoud van de melding."},{"id":"e11","sourceId":"flemish-energy-decree-2010","passageId":"p-5c69255d59a4c361b4c4bcc3","versionId":"1483079","versionStart":"2023-09-07","quote":"In afwijking van het eerste lid en met behoud van toepassing van het derde en vierde lid kan de eigenaar, de houder van een zakelijk recht of in voorkomend geval de erfpachter of de opstalhouder van een grote niet-residentiële eenheid die al over een geldig energieprestatiecertificaat bij de bouw beschikt, dat slaat op het volledige grote niet-residentiële gebouw of de gebouweenheid, het voormelde energieprestatiecertificaat gebruiken om te voldoen aan verplichting, vermeld in het eerste lid."},{"id":"e12","sourceId":"flemish-energy-decree-2010","passageId":"p-fefdee3c1a89aaa44de7fa6c","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"47° /1 grote niet-residentiële eenheid: een niet-residentiële eenheid die geen kleine niet-residentiële eenheid is;"},{"id":"e13","sourceId":"flemish-energy-decree-2010","passageId":"p-00fe90f3698c193dcca0fcde","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"60° /1 kleine niet-residentiële eenheid: een gebouweenheid met een niet-residentiële hoofdbestemming met een bruikbare vloeroppervlakte die niet groter dan 500 m2 is en waarbij het aaneengesloten geheel van niet-residentiële gebouweenheden binnen hetzelfde gebouw waarvan de gebouweenheid deel uitmaakt, een bruikbare vloeroppervlakte heeft die niet groter dan 1000 m2 is en geen niet-residentiële eenheid bevat die groter dan 500 m2 is;"},{"id":"e14","sourceId":"flemish-energy-decree-2010","passageId":"p-529d425bbe28251596643a74","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"72° /0/1 niet-residentiële eenheid: een gebouweenheid met niet-residentiële hoofdbestemming, met uitzondering van :\na) eenheden in tijdelijke gebouwen die in principe niet langer dan twee jaar worden gebruikt;\nb) eenheden die worden gebruikt voor erediensten en religieuze activiteiten;\nc) werkplaatsen;\nd) industriële gebouweenheden;\ne) eenheden van een landbouwgebouw die niet voor bewoning bestemd zijn;\nf) elektriciteitscabines;"},{"id":"e15","sourceId":"flemish-energy-decree-2010","passageId":"p-1a55164cf8b94935d4cb9031","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"83° publiek gebouw : gebouw dat vaak door het publiek wordt bezocht omdat er een publieke organisatie in is gevestigd;"},{"id":"e16","sourceId":"flemish-energy-decree-2010","passageId":"p-88287c8ca7f8844a161b441e","versionId":"1552302","versionStart":"2027-01-01","quote":"47° /1 grote niet-residentiële eenheid: een niet-residentiële eenheid die geen kleine niet-residentiële eenheid is;"}],"actor":{"text":"The owner, the holder of a real right or, where an erfpacht or opstalrecht exists on the non-residential building or unit, the erfpachter or opstalhouder (second paragraph).","evidenceIds":["e5"]},"action":{"text":"Ensure that the large non-residential unit continuously has a valid energy performance certificate for non-residential buildings (EPC NR) from the date that applies to it.","evidenceIds":["e1","e5"]},"conditions":[{"text":"Large non-residential unit: a non-residential unit that is not a small non-residential unit (art. 1.1.1, § 2, 47°/1, same wording in the version from 1 January 2027). A small one has a useful floor area of at most 500 m2, and the contiguous whole of non-residential units in the same building has at most 1000 m2 and contains no non-residential unit above 500 m2 (60°/1).","evidenceIds":["e12","e13","e16"]},{"text":"Non-residential unit: a building unit with a non-residential main use, except units in temporary buildings in principle used for at most two years, units used for worship and religious activities, workshops (werkplaatsen), industrial building units, units of an agricultural building not intended for housing, and electricity cabins (72°/0/1).","evidenceIds":["e14"]},{"text":"Public building: a building often visited by the public because a public organisation is established in it (83°).","evidenceIds":["e15"]}],"exceptions":[{"text":"Demolition (third and fourth paragraphs): a large non-residential unit demolished as a whole need not meet the duty if, cumulatively, (1) an environmental permit covering demolition under art. 4.2.1, 1°, c) of the Flemish Spatial Planning Code has been granted, (2) the owner, real-right holder, erfpachter or opstalhouder notifies VEKA at the latest one month before the duty takes effect or, where applicable, one month before the EPC must be renewed, and (3) proves the end of the demolition works at the latest within five years after the permit was granted. The notice contains at least a copy of the permit, the location and the details of the notifier; the minister may set further rules on its form and content. The same exemption is also held in lk-c8fc7cc6-3b58-4232-8088-fde52a529511.","evidenceIds":["e6","e7","e8","e9","e10"]},{"text":"EPC at construction (last paragraph): without prejudice to the demolition exemption, the owner, real-right holder, erfpachter or opstalhouder of a large non-residential unit that already has a valid energy performance certificate at construction (energieprestatiecertificaat bij de bouw) covering the whole large non-residential building or unit may use that certificate to meet the duty.","evidenceIds":["e11"]}],"timing":[{"text":"1 January 2024: large non-residential units in public buildings and in buildings that are not public buildings but are used by the federal government (including parastatals), the Flemish government (including its agencies), provincial and municipal authorities (including OCMWs, autonomous municipal companies, external agencies and associations and companies for social welfare), intermunicipal partnerships, police zones, emergency zones and public companies.","evidenceIds":["e2"]},{"text":"1 January 2025: other large non-residential units with a useful floor area of 1000 m2 or more.","evidenceIds":["e3"]},{"text":"1 January 2026: other large non-residential units with a useful floor area below 1000 m2.","evidenceIds":["e4"]}],"quantities":[{"text":"Floor-area boundary between the 2025 and 2026 steps: 1000 m2 of useful floor area (bruikbare vloeroppervlakte).","evidenceIds":["e3","e4"]}],"limitations":["Superseding the Vlaanderen guidance summary lk-7af73e5f-7dfe-4748-b9e7-e73dcb588f32 and split, for the use of an EPC at construction, from the guidance summary lk-ebabdffb-fb4f-4f55-a29a-dda09d8540ff (LR5 improvement 2026-12-24, package lp-e37b3d4c69c21ac2d0b673c7, after the blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b of package lp-064b84e099103c11a888727f). Passages: Energiebesluit art. 9.2.6/2 p-5c69255d59a4c361b4c4bcc3 and art. 1.1.1, § 2 p-fefdee3c1a89aaa44de7fa6c, p-00fe90f3698c193dcca0fcde, p-529d425bbe28251596643a74, p-1a55164cf8b94935d4cb9031, p-88287c8ca7f8844a161b441e.","Archived Codex Vlaanderen text of the Energiebesluit (flemish-energy-decree-2010): art. 9.2.6/2 version 1483079 from 7 September 2023 is the only archived version and the consolidation dated 7 January 2027 (flemish-energy-decree-2010-codex-2027-01-07) shows the same text; the definitions are quoted from the version valid 20 July to 31 December 2026, and 47°/1 has the same wording from 1 January 2027 (60°/1, 72°/0/1 and 83° were compared in the 1 January 2027 version and read the same). Not compared with the Belgian Official Gazette. The version start date is the publisher's date, not a verified commencement date.","Related duties are separate records: the minimum label E from 1 January 2030 (1 January 2028 for public buildings) in art. 9.2.6/3, lk-25e7344b-1f73-48fa-a24c-fd4d617273ec; the EPC on letting, art. 9.2.9, lk-570153cb-6230-44ab-94e7-357d9dad9bc7; on notarial transfer in full ownership, art. 9.2.8, lk-3ed6e565-9afb-42a1-b521-72f1701a990e; on creating or transferring erfpacht or opstal, art. 9.2.8/1, lk-d8333f01-10dd-4800-859e-9ecf77fd8965. Small non-residential units are not covered by art. 9.2.6/2; their certificate is in art. 9.2.7/1 (lk-4084abca-a8a8-4b7d-a185-d121e5313972) and their label duty from 2030 in art. 9.2.7/3 (lk-afe34239-0d12-42db-ba41-5d4e4e117c63). The validity of the EPC NR (five years, art. 9.2.6, § 4) is lk-f74b7d65-ac71-43b7-b744-d7ac449a9895; that 'continuously' therefore needs renewal before the certificate ends is a reading, not a sentence of art. 9.2.6/2.","Protected heritage: the guidance page says protected buildings have no exemption from the general EPC duty. Art. 9.2.6/2 names only the demolition and EPC-at-construction derogations, and no archived passage of arts. 9.2.x contains the word 'beschermd'; that no other provision exempts protected buildings was not established.","'Bruikbare vloeroppervlakte', 'werkplaatsen' and 'industriële gebouweenheden' are not defined in the passages read; do not classify a contractor's workshop or depot from this record. The 1 January 2024 group is defined by the building (public building, or a building used by a listed authority); how a mixed building is treated was not checked. Sanctions and the ministerial rules on the demolition notice were not read.","Owner duties; for a contractor this is information on client demand or a duty only as owner, real-right holder, erfpachter or opstalhouder of its own premises. Flie must not state a building's certificate status or compliance.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SUPERSEDES","target":"lk-7af73e5f-7dfe-4748-b9e7-e73dcb588f32","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Binding-text successor of the guidance timeline of the general EPC NR duty (2024, 2025 and 2026 steps); the guidance's letting, transfer and label parts are held by the binding-text records named in the limitations."},{"type":"SPLIT_FROM","target":"lk-ebabdffb-fb4f-4f55-a29a-dda09d8540ff","evidenceIds":["e11"],"note":"Atomic successor for the use of an EPC at construction to meet the general EPC duty (art. 9.2.6/2, last paragraph)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-20","evidenceIds":["e12","e13","e14","e15"],"note":"Latest start among the parts used: the definitions of large, small and non-residential unit and of public building (Energiebesluit art. 1.1.1, § 2) are quoted from the Codex version from 20 July 2026. The duty itself is older: art. 9.2.6/2 is archived from 7 September 2023 and applies in steps from 1 January 2024 (public buildings and listed authorities), 1 January 2025 (1000 m² or more) and 1 January 2026 (below 1000 m²). Use those dates for each group; earlier wording of the definitions is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived version of art. 1.1.1 of the Energiebesluit ends on 31 December 2026, but the version from 1 January 2027 repeats the quoted words; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246

- inputSha256: `ba1c2a01a57b83fcb900467beec4d0785c5c71161cd256812c896670349e6439`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-331b2274535fbb4520fc2a3f (context), flemish-vlarem-ii-1995/p-42346bc451cc6d84066dafe1 (cited), flemish-vlarem-ii-1995/p-8b8d94daf02c3fa770fadd97 (context), flemish-vlarem-ii-1995/p-98f4cfe41fe103718b5d4037 (context), flemish-vlarem-ii-1995/p-e34df77c3fc8ae915b09fe24 (cited), flemish-vlarem-ii-1995/p-ddf0de2f9790279597933031 (context), flemish-vlarem-ii-1995/p-b9ff6bea8141a2cec9e1897e (context), flemish-vlarem-ii-1995/p-25899327a8da70b915a15994 (cited), flemish-vlarem-ii-1995/p-0ac84703a9f7f2fadcf00d22 (context), flemish-vlarem-ii-1995/p-45e2fe72ece4511d2dad4896 (context), flemish-vlarem-ii-1995/p-b460ef8515fb95841eac9c23 (cited), flemish-vlarem-ii-1995/p-24498dd82d79576fcd226467 (context), flemish-vlarem-ii-1995/p-fe7223c8d77071559d2b125a (context), flemish-vlarem-ii-1995/p-604229024e4224915f19692b (cited), flemish-vlarem-ii-1995/p-a732b6a0e8dee6ec7d6c2189 (context), flemish-vlarem-ii-1995/p-fee501086fc19440841a13c0 (context), flemish-vlarem-ii-1995/p-b0f51fcce82edca127be4d14 (cited), flemish-vlarem-ii-1995/p-099eb7ec7d377d3a1f246522 (context), flemish-vlarem-ii-1995/p-573066ce750d2ea496e6145b (context), flemish-vlarem-ii-1995/p-8a613ed7a2e04360c2a3b4c6 (cited), flemish-vlarem-ii-1995/p-7c85f0e9aabdb92f84780e21 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-8b3b83f33bb7ade4862129ec (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-f9348f975666dc8470e1bffb (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-9f2189250844e6fd68bdcd7d (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-57aff57559f73a3e2e3e0faf (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-bcd0a58f981c3076044fcd07 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-be6b66204a952020300ca1ab (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-b611617a9da70294d6519552 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-d1d37c7650e4102fa1a6380d (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-7f064424e5966952ac4cea4f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246","kind":"obligation","title":"VLAREM II art. 5.16.1.5 § 3 (chapter 5.16, installations for gases of rubric 16) and art. 5.17.3.1.5 § 3 (section 5.17.3, stores of dangerous gases of rubric 17.1.2), both in the version from 1 June 2015: with gases marked by hazard pictogram GHS02 under the CLP Regulation (art. 5.17.3.1.5: GHS02, group 1), the tanks, the metal supports, the flanged sections of pipelines and all metal parts are permanently at the same electrical potential, connected for that purpose by a system of effective conductors; other systems giving equivalent protection may be allowed by an environmental expert in the discipline of containers for gases or dangerous substances","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-42346bc451cc6d84066dafe1","versionStart":"2015-06-01","quote":"ART. 5.16.1.5. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e34df77c3fc8ae915b09fe24","versionStart":"2015-06-01","quote":"ART. 5.17.3.1.5. (vanaf 2015-06-01)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-25899327a8da70b915a15994","versionStart":"2015-06-01","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen vermeld in rubriek 16 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b460ef8515fb95841eac9c23","versionStart":"2015-06-01","quote":"§1. Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17.1.2 van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-604229024e4224915f19692b","versionStart":"2015-06-01","quote":"§ 3. Bij installaties met gassen gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening moeten de reservoirs, de metalen steunen, de verschillende met flenzen verbonden gedeelten van buisleidingen en alle metalen onderdelen zich voortdurend onder hetzelfde elektrische potentiaal bevinden."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-604229024e4224915f19692b","versionStart":"2015-06-01","quote":"Daartoe zijn deze verschillende elementen met elkaar verbonden door een systeem van doelmatige geleiders. Andere systemen die een gelijkwaardige beveiliging bieden, kunnen toegelaten worden door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b0f51fcce82edca127be4d14","versionStart":"2015-06-01","quote":"§3. Bij installaties met gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) bevinden de reservoirs, de metalen steunen, de verschillende met flenzen verbonden gedeelten van buisleidingen en alle metalen onderdelen zich voortdurend onder hetzelfde elektrische potentiaal."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b0f51fcce82edca127be4d14","versionStart":"2015-06-01","quote":"Daartoe zijn deze verschillende elementen met elkaar verbonden door een systeem van doelmatige geleiders. Andere systemen die een gelijkwaardige beveiliging bieden, kunnen toegelaten worden door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8a613ed7a2e04360c2a3b4c6","versionStart":"2015-06-01","quote":"1° Groep 1: gassen gekenmerkt door gevarenpictogram GHS02;"},{"id":"e10","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-f9348f975666dc8470e1bffb","quote":"3° in paragraaf 3 worden vanaf 1 juni 2015 de woorden “ontvlambare gassen” vervangen door de woorden “gassen gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening”"},{"id":"e11","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-bcd0a58f981c3076044fcd07","quote":"Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, afdeling 5.17.3, dat bestaat uit artikel 5.17.3.1 tot en met 5.17.3.20, vervangen door een afdeling dat bestaat uit artikel 5.17.3.1.1 tot en met 5.17.3.3.17:"},{"id":"e12","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-d1d37c7650e4102fa1a6380d","quote":"§3. Bij installaties met gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) bevinden de reservoirs"}],"actor":{"text":"The operator of an installation of rubric 16 of the classification list (chapter 5.16, installations for gases) or of rubric 17.1.2 (section 5.17.3, stores of dangerous gases).","evidenceIds":["e3","e4"]},"action":{"text":"Keeps the tanks, metal supports, flanged pipeline sections and all metal parts permanently at the same electrical potential by connecting them with a system of effective conductors.","evidenceIds":["e5","e6","e7","e8"]},"conditions":[{"text":"Installations with gases marked by hazard pictogram GHS02 under the CLP Regulation; art. 5.17.3.1.5 adds '(groep 1)', and art. 5.17.3.1.1 § 4 defines group 1 as gases marked by pictogram GHS02.","evidenceIds":["e5","e7","e9"]}],"exceptions":[{"text":"Other systems giving equivalent protection may be allowed by an environmental expert in the discipline of containers for gases or dangerous substances.","evidenceIds":["e6","e8"]}],"timing":[{"text":"Permanently ('voortdurend'); article versions from 1 June 2015.","evidenceIds":["e5","e7","e1","e2"]}],"limitations":["The article does not say how the expert's acceptance of another system is given or recorded; that was not read elsewhere.","Other paragraphs of arts. 5.16.1.5 and 5.17.3.1.5 are in separate records: § 1 electrical conformity with the Code of Well-being at Work and the AREI (lk-f51d4aae-173d-469a-9f58-68b2b561dcc1), § 2 conformity with the royal decree of 26 March 2003 (lk-a20e0bcc-f28f-4382-961a-133198557bbd), § 3 equipotential bonding with GHS02 gases (lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246) and § 4 keeping the inspection certificates and zoning plan (lk-968f587f-38f2-4304-9bf1-ee3089524766).","Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date 2015-06-01 of the archived wording. The archived Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents) lists arts. 5.16.1.5, 5.17.3.1.5, 5.16.1.1 and 5.17.3.1.1 (01/06/2015 - ...) in that version with no later or future version. The Belgian Official Gazette texts of the amending decrees were not read.","LR5 improvement 2026-12-25: split from the compound record lk-f765182f-6f7b-4930-b588-161199192f4a after blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-5fed78d81b16cb4a460c9bd2) found that it joined four separately amendable duties of two articles; this record states § 3 only, with its equivalence option as the exception for both articles, each cited directly. Quotations re-checked against the archived text of arts. 5.16.1.5, 5.17.3.1.5, 5.16.1.1 and 5.17.3.1.1 (version from 1 June 2015).","Research proposition, not validated, not legal advice and not an executable rule; archived wording only. Empty arrays do not establish that no other conditions, exceptions or deadlines exist, and applicability to a given company, site or installation was not checked."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f765182f-6f7b-4930-b588-161199192f4a","evidenceIds":["e5","e7"],"note":"Atomic successor of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e1","e2","e10","e11","e12"],"note":"Art. 5.16.1.5, § 3 and art. 5.17.3.1.5, § 3 VLAREM II: the hazard pictogram GHS02 replaced \"flammable gases\" from 1 June 2015 (art. 201, 3° of the Flemish decree of 16 May 2014), and art. 5.17.3.1.5 was new from the same date (art. 265). For storage that already existed, stricter CLP-related rules applied only from 1 June 2016 (art. 3.2.3.3)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-bb745408580e498276a93947 (cited by lk-0325382a-5fa8-40db-9502-4ecf529db6a4, lk-1ee215c6-95f9-4af0-a893-dd6b185612de)

```text
§ 1. De betrokkene wordt van de beslissing tot het opleggen van de administratieve geldboete in kennis gesteld met een aangetekende brief met bericht van ontvangst. De met redenen omklede kennisgeving vermeldt het bedrag van de administratieve geldboete, de bepalingen die van belang zijn en de beroepsmogelijkheid.
```

### flemish-energy-decree-2009 p-5af851b30e6a433aad9e3ebd (cited by lk-0325382a-5fa8-40db-9502-4ecf529db6a4, lk-1ee215c6-95f9-4af0-a893-dd6b185612de)

```text
§ 2. De ambtenaren, daartoe aangewezen door de Vlaamse Regering, beslissen over de gemotiveerde verzoeken om kwijtschelding, vermindering of uitstel van betaling van de administratieve geldboeten, vermeld in artikel 13.4.1, § 1, §§ 3, 4, 5, 6, 7 en 8, artikel 13.4.2, § 1, artikel 13.4.2/1, artikel 13.4.2/2 en artikel 13.4.3, § 1, die de betrokkene met een aangetekende brief aan hen richt. Het verzoek schorst de bestreden beslissing.
De in het eerste lid vermelde verzoeken worden binnen vijftien dagen, te rekenen vanaf de datum van de afgifte op de post van de in § 1, vermelde aangetekende brief, gericht aan de daartoe door de Vlaamse Regering aangewezen ambtenaren.
De beslissing van de daartoe door de Vlaamse Regering aangewezen ambtenaren wordt binnen dertig dagen, te rekenen vanaf de datum van de afgifte op de post van het in het eerste lid vermelde verzoek, ter kennis gebracht van de indiener van het verzoekschrift. Met een met redenen omklede aangetekende brief, gericht aan de indiener van het verzoek, kan de bevoegde ambtenaar de voormelde termijn eenmalig verlengen met dertig dagen.
Als de beslissing niet binnen de gestelde termijn is verzonden, wordt het verzoek geacht te zijn ingewilligd.
```

### flemish-energy-decree-2009 p-df1add3a1a9b777cbb0dce5d (context by lk-0325382a-5fa8-40db-9502-4ecf529db6a4, lk-1ee215c6-95f9-4af0-a893-dd6b185612de)

```text
§ 3.Als de betrokkene het oneens is met de berekening van de administratieve geldboete die opgelegd is volgens artikel 13.4.1, § 2, artikel 13.4.2, § 2, en artikel 13.4.3, § 2, kan hij binnen tien dagen na de kennisgeving, vermeld in § 1, de ambtenaren die daartoe aangewezen zijn door de Vlaamse Regering per aangetekende brief op de hoogte brengen van de materiële vergissingen en rekenfouten die bij de berekening gemaakt zouden zijn. Na het verstrijken van die termijn is de beslissing definitief.
```

### flemish-energy-ministerial-decision p-e5522f5806fd40bcf597620a (cited by lk-0cf09d12-dd58-4d4d-a426-fa0d67248010, lk-412d894f-cb25-4ef8-962b-2ed92f30262d)

```text
Artikel 53. ( 01/01/2019 - ... )
De volgende ruimtes worden vrijgesteld van de ventilatie-eisen, zoals bepaald door bijlage X van het Energiebesluit van 19 november 2010:
1° verblijfsruimtes voor dieren;
2° ruimtes voor energie-intensieve bewaring van plantaardige producten;
3° ruimtes voor energie-intensieve productie van plantaardige producten.
```

### flemish-energy-ministerial-decision p-f769ea18e0e9b6bf410e5858 (cited by lk-0cf09d12-dd58-4d4d-a426-fa0d67248010, lk-412d894f-cb25-4ef8-962b-2ed92f30262d)

```text
Artikel 54. ( 01/01/2019 - ... )
Landbouwgebouwen met lage energiebehoefte zijn vrijgesteld van de geldende EPB-eisen, vermeld in het Energiebesluit van 19 november 2010.
```

### flemish-energy-ministerial-decision p-62726b0f7d7f5a94f9db1e6a (context by lk-0cf09d12-dd58-4d4d-a426-fa0d67248010)

```text
Artikel 55. ( 19/12/2022 - ... )
In afwijking van de EPB-eisen, opgenomen in het Energiebesluit van 19 november 2010, wordt in een algemene vrijstelling voorzien op het minimaal systeemrendement voor ruimteverwarming, vermeld in tabel 1 van hoofdstuk 5 van bijlage XII van het Energiebesluit van 19 november 2010, wanneer aan elk van onderstaande voorwaarden is voldaan:
1° het betreft een renovatie of functiewijziging waarbij de bestaande warmtepomp of ketel op gasvormige of vloeibare brandstof behouden blijft;
2° de warmtepomp of ketel op gasvormige of vloeibare brandstof is op het moment van de aanvraag tot stedenbouwkundige vergunning niet ouder dan 15 jaar;
3° de vloeroppervlakte die verwarmd wordt door de nieuwe/vernieuwde afgifte-elementen, bedraagt minder dan 25 % van de totale vloeroppervlakte.
```

### flemish-energy-decree-2010 p-7baaf2b6af4214a392e95e10 (context by lk-0cf09d12-dd58-4d4d-a426-fa0d67248010)

```text
§ 7. De minister kan nadere regels vastleggen over de voorwaarden en de modaliteiten voor de procedure tot het aanvragen van de uitbetaling.
```

### flemish-energy-decree-2010 p-861e5094a466b0dcb66f7439 (cited by lk-0cf09d12-dd58-4d4d-a426-fa0d67248010)

```text
Gebouwen van landbouwbedrijven met een lage energiebehoefte en gebouwen van landbouwbedrijven die in gebruik zijn bij een sector die onder een energiebeleidsovereenkomst inzake energieprestatie valt, met uitzondering van EPW- en EPN-eenheden, kunnen worden vrijgesteld van een of meer van de EPB-eisen, vermeld in dit hoofdstuk.
```

### flemish-energy-decree-2010 p-50c960768fc6ef558498d9b7 (context by lk-0cf09d12-dd58-4d4d-a426-fa0d67248010)

```text
§ 1. Een eigenaar of de houder van een zakelijk recht die een opstalrecht of een erfpachtrecht op een residentieel gebouw of op een residentiële gebouweenheid vestigt of overdraagt, beschikt over een energieprestatiecertificaat residentiële gebouwen.
Het energieprestatiecertificaat residentiële gebouwen moet beschikbaar zijn:
1° als er publiciteit wordt gemaakt: ten laatste bij de eerste bekendmaking van publiciteit;
2° als er geen publiciteit wordt gemaakt: ten laatste voorafgaand aan het sluiten van de onderhandse akte, of indien er geen onderhandse akte is voor het verlijden van de authentieke akte.
De eigenaar of houder van een zakelijk recht moet op eenvoudig verzoek van een kandidaat-opstalhouder of kandidaat-erfpachter hem een geldig energieprestatiecertificaat residentiële gebouwen kunnen voorleggen. Bij de vestiging of de overdracht van het opstalrecht of de erfpacht op een residentieel gebouw of op een residentiële gebouweenheid draagt de eigenaar of de houder van een zakelijk recht aan de opstalhouder of erfpachter een geldig energieprestatiecertificaat residentiële gebouwen over.
```

### flemish-energy-decree-2009 p-158fb67c86e039bc42fb7c00 (context by lk-0cf09d12-dd58-4d4d-a426-fa0d67248010)

```text
§ 2. Voor de aflevering van energieprestatiecertificaten bij bouw wordt de verslaggever aangewezen als energiedeskundige.
```

### flemish-energy-decree-2009 p-8bc2c9b2c1a2e315278cdd43 (cited by lk-0cf09d12-dd58-4d4d-a426-fa0d67248010)

```text
De Vlaamse Regering kan vrijstellingen of afwijkingen toestaan op de door haar vastgestelde EPB-eisen :
1° voor beschermde monumenten of gebouwen die deel uitmaken van een beschermd landschap, stads- of dorpsgezicht of gebouwen die opgenomen zijn in de inventaris van het bouwkundige erfgoed voor zover de toepassing van bepaalde EPB-eisen hun karakter of aanzicht op onaanvaardbare wijze zou veranderen;
2° voor gebouwen die worden gebruikt voor erediensten en religieuze activiteiten;
3° als voor het verkrijgen van de omgevingsvergunning of de melding de tussenkomst van een architect niet vereist is;
4° als het behalen van de EPB-eisen bij bestaande gebouwen en bij nieuwe gebouwen technisch, functioneel of economisch niet haalbaar is;
5° voor industriële gebouwen of werkplaatsen;
6° voor tijdelijke constructies;
7° voor alleenstaande gebouwen met een totale bruikbare vloeroppervlakte van minder dan 50 m2;
8° voor niet voor bewoning bestemde gebouwen van landbouwbedrijven met een lage energiebehoefte en niet voor bewoning bestemde gebouwen van landbouwbedrijven die in gebruik zijn bij een sector die onder een energiebeleidsovereenkomst inzake energieprestatie valt;
9° voor de niet voor bewoning bestemde gedeelten met een maximale bruikbare vloeroppervlakte van 50 m2 met een andere functie dan industrie of landbouw, gelegen in industriële gebouwen, niet voor bewoning bestemde gebouwen van landbouwbedrijven met een lage energiebehoefte en niet voor bewoning bestemde gebouwen van landbouwbedrijven die in gebruik zijn bij een sector die onder een energiebeleidsovereenkomst inzake energieprestatie valt.
Als de Vlaamse Regering wat punt 3° betreft een vrijstelling toestaat, als vermeld in het eerste lid, 3°, dan gelden de EPB-eisen, vermeld in artikel 11.1.1, § 2.
```

### flemish-energy-decree-2009 p-f515228711689769dde7cf2a (context by lk-0cf09d12-dd58-4d4d-a426-fa0d67248010)

```text
Met behoud van de toepassing van artikel 4.1.22/4 en 4.1.22/5 is de syndicus, vermeld in artikel 3.89 van het Burgerlijk Wetboek, gemachtigd om in het kader van de door of krachtens het Burgerlijk Wetboek vastgestelde taken met betrekking tot het administratieve, technische en financiële beheer van het gebouw waarvoor hij door de vereniging van mede-eigenaars als syndicus is aangesteld, voor dat hele gebouw bij de netbeheerder of zijn werkmaatschappij alle EAN-codes op te vragen, te verwerken en te gebruiken voor de uitvoering van die beheerstaken.
De betrokkenen zijn de syndicus, en de eigenaars en gebruikers van de gebouweenheden in het gebouw.
Voor de verwerking van persoonsgegevens in het kader van de doeleinden, vermeld in het eerste lid, is de syndicus de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De syndicus bewaart die gegevens uiterlijk tot de einddatum van zijn mandaat.
```

### flemish-energy-ministerial-decision p-e1cf240bbdbc69cf70923f55 (context by lk-0cf09d12-dd58-4d4d-a426-fa0d67248010)

```text
Titel 1. Algemene bepalingen (... - ...)
```

### flemish-energy-ministerial-decision p-58cdedbb6a1e4cc97a292646 (cited by lk-0cf09d12-dd58-4d4d-a426-fa0d67248010)

```text
Artikel 1. ( 01/01/2024 - ... )
In dit besluit wordt verstaan onder:
1° alternatieve berekeningsmethode: methode die gebruikt wordt om de verbetering van de energieprestatie door het toepassen van een innovatief bouwconcept of technologie te bepalen.
2° ATG-E: Verslag van energetische karakterisering die is afgeleverd in het kader van de vzw Belgische Unie voor de technische goedkeuring in de Bouw (BUtgb);
3° Energiebesluit: het besluit van de Vlaamse Regering van 19 november 2010 houdende algemene bepalingen over het energiebeleid;
4° energie-intensieve bewaring van plantaardige producten: het bewaren van plantaardige producten zoals aardappelen, wortelen en ajuinen, waarvoor een constante temperatuur vereist is;
5° energie-intensieve productie van plantaardige producten: het laten groeien of forceren van plantaardige producten zoals witloof en champignons, waarvoor een constante temperatuur vereist is;
6° energiescherm: een beweegbare of vaste flexibele scheidingswand, al dan niet doorzichtig, die in serres de luchtbeweging tussen de teeltruimte en de ruimte onder het dak van de serre onderbreekt tijdens de koude periodes;
7° epb-file: het elektronisch bestand waarin door middel van de "EPB-software Vlaanderen" de thermische isolatie, de energieprestatie en de ventilatie van het gebouw werd berekend;
8° EPB-software 3 Gewesten: de software die door het VEKA ter beschikking wordt gesteld aan de verslaggevers en gebruikt wordt voor de opmaak en het indienen van de EPB-aangifte;
9° EPB-Software Vlaanderen: de software die door het VEKA ter beschikking wordt gesteld aan de verslaggevers en gebruikt wordt voor de opmaak en het indienen van de EPB-aangifte;
10° geldende berekeningsmethode: reglementaire berekeningsmethode van de energieprestatie, zoals bedoeld in de bijlage V en VI van het Energiebesluit;
11° groepswoningbouw: bouwproject waarbij de wooneenheden in het kader van hetzelfde lastenboek door dezelfde bouwheer werden gebouwd.
12° innovatief bouwconcept of technologie: technologie of concept zoals vermeld in artikel 9.1.29 van het Energiebesluit waarop de geldende berekeningsmethode niet kunnen worden toegepast of waarvoor in de geldende berekeningsmethode voorzien is dat een gelijkwaardigheid kan aangevraagd worden;
13° innovatief gebouw: gebouw waarin een innovatief bouwconcept of technologie wordt toegepast;
14° innovatief systeem: innovatief bouwconcept of technologie die beschikt over een ATG-E;
15° landbouwgebouw met lage energiebehoefte: elk gebouw of gebouwdeel van een landbouwbedrijf dat geen EPW-eenheid, EPN-eenheid, serre voor warme teelten, gebouw voor energie-intensieve productie-, bewaring en/of primaire behandeling van plantaardige producten, varkensstal of pluimveestal is;
16° minister: de Vlaamse minister, bevoegd voor het energiebeleid;
17° peb-file: het elektronisch bestand waarin door middel van de "EPB-software 3 Gewesten" de thermische isolatie, de energieprestatie en de ventilatie van het gebouw werd berekend.
18° primaire behandeling van plantaardige producten: het wassen, snijden of inpakken van land- en tuinbouwproducten zoals witloof, champignons en groenten;
```

### flemish-energy-ministerial-decision p-a9a95db33ddb36e0d082c828 (context by lk-0cf09d12-dd58-4d4d-a426-fa0d67248010)

```text
19° publieke website: de publieke website www.energiesparen.be;
20° stavingsnota: nota waarin de bijkomende primaire energiebesparing in een innovatief gebouw volgens de alternatieve berekeningsmethode berekend wordt en minstens volgende gegevens bevat:
a) de op het gebouw toegepaste algemene hypothesen. Indien de berekeningen betreffende het innovatieve bouwconcept of technologie het noodzakelijk maken om deze hypothesen aan te passen, zal een bewijsvoering van de aanpassingen bijgevoegd worden;
b) de naam van de gebruikte evaluatie-instrument(en);
c) de resultaten verkregen met de evaluatie-instrument(en) zonder gebruik van het innovatieve bouwconcept of technologie;
d) de resultaten verkregen met de evaluatie-instrument(en), met gebruik van het innovatieve bouwconcept of technologie;
e) de vergelijking van de resultaten met en zonder het gebruik van het innovatieve bouwconcept of technologie, en de primaire energiebesparing voor elk deel van het gebouw waarop het innovatieve bouwconcept of technologie van toepassing is.
21° warme teelten: teelten met een stooktemperatuur van minimum 12 ° C, ongeacht de teeltperiode. Het betreft voornamelijk de vruchtgroenten paprika, tomaat, komkommer en aubergine, warme kasplanten en snijbloemen.
```

### flemish-energy-decree-2009 p-b6117e7715c8c1b35795051d (context by lk-1ee215c6-95f9-4af0-a893-dd6b185612de)

```text
Het VEKA kan een administratieve geldboete opleggen aan de natuurlijke persoon of rechtspersoon die de gegevens of inlichtingen, vermeld in artikel 13.1.3, tweede lid, niet bezorgt binnen de termijn die het VEKA bepaalt.
De administratieve geldboete, vermeld in het eerste lid, is niet lager dan 500 euro en niet hoger dan 500.000 euro. Het VEKA legt ook een nieuwe termijn vast waarin de gevraagde gegevens of inlichtingen aan het VEKA moeten worden bezorgd.
Als de natuurlijke persoon of rechtspersoon bij het verstrijken van de termijn, vermeld in het tweede lid, in gebreke blijft, kan het VEKA een administratieve geldboete in de vorm van een dwangsom opleggen. Die bedraagt 100 euro per dag dat de termijn, vermeld in het tweede lid, wordt overschreden.
```

### flemish-energy-decree-2009 p-59bba2c9e71928c630db4b7f (context by lk-20462924-fad4-43c3-b28b-78b69c1de3de)

```text
§ 4. Als een EPB-aangifte niet voldoet aan de voorwaarden inzake vorm en inhoud die door de Vlaamse Regering werden vastgelegd met toepassing van artikel 11.1.13, maant het VEKA de verslaggever aan om binnen een gestelde termijn de betreffende verplichtingen na te leven.
Als de verslaggever bij het verstrijken van de termijn, vermeld in het eerste lid, in gebreke blijft, legt het VEKA de verslaggever een administratieve geldboete op. Die administratieve geldboete bedraagt 250 euro, vermeerderd met 1 euro per kubieke meter nieuw gecreëerd beschermd volume of bij renovatie of functiewijziging nieuw gecreëerd beschermd volume. Het VEKA legt ook een nieuwe termijn vast waarbinnen de betreffende verplichting moet worden nageleefd.
Als de verslaggever bij het verstrijken van de termijn, vermeld in het tweede lid, in gebreke blijft, legt het VEKA de verslaggever een administratieve geldboete op in de vorm van een dwangsom. Die bedraagt 25 euro per dag dat de in het tweede lid vermelde termijn wordt overschreven.
```

### flemish-energy-decree-2009 p-10d34c303408476458c499da (cited by lk-20462924-fad4-43c3-b28b-78b69c1de3de)

```text
§ 5. Als een EPB-aangifte laattijdig of helemaal niet wordt ingediend, maant het VEKA de aangifteplichtige aan om binnen een gestelde termijn de betreffende verplichtingen na te leven.
Als de aangifteplichtige bij het verstrijken van de termijn, vermeld in het eerste lid, in gebreke blijft, legt het VEKA de aangifteplichtige een administratieve geldboete op. Die administratieve geldboete bedraagt 1000 euro voor elke EPB-aangifte die niet of te laat is ingediend, vermeerderd met 1 euro per kubieke meter nieuw gecreëerd beschermd volume of bij renovatie of functiewijziging nieuw gecreëerd beschermd volume. Het VEKA legt ook een nieuwe termijn vast waarin de betreffende verplichting moet worden nageleefd. De maximale boete bedraagt 10.000 euro per EPB-aangifte die niet of te laat is ingediend.
Als de aangifteplichtige bij het verstrijken van de termijn, vermeld in het tweede lid, in gebreke blijft, legt het VEKA de aangifteplichtige een administratieve geldboete op in de vorm van een dwangsom. Die bedraagt 10 euro per dag dat de in het tweede lid vermelde termijn wordt overschreden.
Als de aangifteplichtige bij het verstrijken van de termijn, vermeld in het eerste lid, in gebreke blijft en uit een controle blijkt dat de EPB-eisen niet werden gerespecteerd, legt het VEKA, naast de administratieve geldboete, vermeld in het tweede lid, de aangifteplichtige een administratieve geldboete op die het dubbele bedraagt van de administratieve geldboete die berekend is volgens de bepalingen van artikel 13.4.6. Voor de bepaling van die administratieve geldboete worden daarbij de waarden die vastgesteld zijn in de EPB-aangifte, vervangen door de waarden vastgesteld bij controle.
```

### flemish-energy-decree-2009 p-2a3769da145e3e7ec711719e (context by lk-20462924-fad4-43c3-b28b-78b69c1de3de)

```text
§ 6. Als het VEKA vaststelt dat een natuurlijke persoon of rechtspersoon in strijd met de voorwaarden, vermeld in artikel 1.1.3, 127°, toch optreedt als verslaggever, maant het VEKA die persoon aan om binnen een gestelde termijn die activiteiten te staken en om de dossiers waarin hij actief is over te dragen aan een verslaggever, als vermeld in artikel 1.1.3, 127°. Het VEKA ontzegt die persoon tevens alle toegang tot de energieprestatiedatabank.
Als deze persoon bij het verstrijken van de termijn, vermeld in het eerste lid in gebreke blijft, legt het VEKA hem een boete op van 500 euro per ingediende EPB-aangifte.
```

### flemish-energy-decree-2009 p-fec35aa385277d88b870c83e (context by lk-20462924-fad4-43c3-b28b-78b69c1de3de)

```text
De Vlaamse Regering bepaalt de voorwaarden waaraan de energiehuizen moeten voldoen om in het kader van de taken, vermeld in artikel 9.1.1, door het Vlaamse Gewest te worden aanvaard.
Onverminderd het eerste lid voldoet elk energiehuis om als kredietbemiddelaar of kredietgever als vermeld in artikel 9.1.1, 1°, op te treden minstens aan de volgende voorwaarden:
1° het beschikt over rechtspersoonlijkheid;
2° het beschikt over de nodige expertise en kritische capaciteit op technisch, juridisch, financieel en boekhoudkundig vlak;
3° het kan werken volgens het derde-investeerderprincipe en fungeren als lokale ESCO in het kader van de financiering van tussenkomsten voor de door de Vlaamse Regering vastgestelde doelgroep;
4° het kan de sociale begeleiding van de door de Vlaamse Regering vastgestelde doelgroep garanderen.
```

### flemish-energy-decree-2009 p-ee9fc4812325e08dc7241f7a (cited by lk-20462924-fad4-43c3-b28b-78b69c1de3de)

```text
§ 1. Als er voor een gebouw EPB-eisen gelden volgens artikel 11.1.1, § 1, is de houder van de omgevingsvergunning voor stedenbouwkundige handelingen of de meldingsplichtige de aangifteplichtige.
Als een gebouw dat gebouwd moet worden of in aanbouw is, door de aangifteplichtige wordt vervreemd voor een EPB-aangifte is ingediend, of als de omgevingsvergunning voor stedenbouwkundige handelingen door de aangifte- plichtige wordt overgedragen voor een EPB-aangifte is ingediend, wordt respectievelijk de nieuwe eigenaar of de nieuwe houder van de omgevingsvergunning voor stedenbouwkundige handelingen de nieuwe aangifteplichtige als aan de volgende voorwaarden is voldaan:
1° op het moment van de vervreemding of overdacht van de omgevingsvergunning voor stedenbouwkundige handelingen is het gebouw nog niet voorlopig opgeleverd;
2° in de authentieke akte wordt vermeld dat de aangifteplicht wordt overgedragen en aan wie;
3° bij de authentieke akte wordt een tussentijds verslag overgedragen dat opgemaakt is door de verslaggever die door de oorspronkelijke aangifteplichtige is aangesteld, en dat is ondertekend door de verslaggever, de oorspronkelijke aangifteplichtige en de nieuwe aangifteplichtige. In het tussentijdse verslag worden alle maatregelen die uitgevoerd zijn of die uitgevoerd moeten worden om aan de EPB-eisen te voldoen, opgesomd en wordt vermeld wie voor de uitvoering van de verschillende maatregelen instaat;
4° de oorspronkelijke aangifteplichtige stelt de nodige gegevens van werken die door hem of in zijn opdracht zijn uitgevoerd, ter beschikking van de nieuwe aangifteplichtige om de definitieve EPB-aangifte op te stellen.
De Vlaamse Regering kan nadere regels bepalen voor de vaststelling van de vorm en de inhoud van het tussentijdse verslag, vermeld in het tweede lid, 3°.
```

### flemish-energy-decree-2009 p-3d8f30a5d798ef5271921ad0 (cited by lk-20462924-fad4-43c3-b28b-78b69c1de3de)

```text
§ 2. In afwijking van paragraaf 1 is bij een overeenkomst tussen een promotor-bouwheer en een natuurlijke persoon of een rechtspersoon, en die tot doel heeft een gebouw te verkopen, te bouwen of te verbouwen, de promotor-bouwheer altijd de aangifteplichtige, tenzij aan de volgende drie voorwaarden is voldaan:
1° in de authentieke akte wordt vermeld dat de aangifteplicht wordt overgedragen en aan wie;
2° bij de authentieke akte wordt een tussentijds verslag overgedragen dat opgemaakt is door de verslaggever die door de promotor-bouwheer is aangesteld, en dat is ondertekend door de verslaggever, de promotor-bouwheer en de nieuwe aangifteplichtige. In het tussentijdse verslag worden alle maatregelen die uitgevoerd zijn of die uitgevoerd moeten worden om aan de EPB-eisen te voldoen, opgesomd en wordt vermeld wie voor de uitvoering van de verschillende maatregelen zal instaan;
3° de promotor-bouwheer stelt na de beëindiging van de werken de nodige gegevens van de door hem of in zijn opdracht uitgevoerde werken, ter beschikking van de aangifteplichtige met het oog op het opstellen van de definitieve EPB-aangifte.
Het eerste lid is ook van toepassing op elke overeenkomst waarbij de Woningbouwwet van toepassing is of contractueel van toepassing is gemaakt.
De Vlaamse Regering kan nadere regels bepalen met betrekking tot de vaststelling van de vorm en de inhoud van het tussentijdse verslag, vermeld in het eerste lid, 2°.
```

### flemish-energy-decree-2009 p-da7b2b1d538e7eaf6bd0d364 (context by lk-20462924-fad4-43c3-b28b-78b69c1de3de)

```text
§ 1. De Vlaamse Regering kan de de personen, vermeld in artikel 11.2.1, § 1, eerste lid, verplichten om bij de notariële overdracht in volle eigendom van het gebouw een geldig energieprestatiecertificaat aan de nieuwe eigenaar over te dragen.
```

### flemish-energy-decree-2009 p-ee8bcc74ff7873c4df4fdd11 (context by lk-20462924-fad4-43c3-b28b-78b69c1de3de)

```text
Het is verboden om een stookolieketel te plaatsen in zowel residentiële als niet-residentiële gebouwen waarvoor de omgevingsvergunning voor stedenbouwkundige handelingen met betrekking tot nieuwbouw of de ingrijpende energetische renovatie wordt aangevraagd vanaf 1 januari 2022.
Met behoud van de toepassing van het eerste lid mag bij bestaande residentiële gebouwen en bij niet-residentiële gebouwen vanaf 1 januari 2022 alleen nog een stookolieketel of een ketellichaam worden vervangen door een andere stookolieketel of een ander ketellichaam, of een andere verwarmingstechnologie dan een stookolieketel worden vervangen door een stookolieketel, als er ter hoogte van het gebouw geen aardgasnet in de straat beschikbaar is of als het gebouw niet door een onderboring op de aardgasleiding aan de overkant van de straat kan worden aangesloten.
```

### flemish-energy-decree-2009 p-fb6a1a2525d03ee23247fc14 (cited by lk-20462924-fad4-43c3-b28b-78b69c1de3de)

```text
§1. Als uit de EPB-aangifte blijkt dat de EPB-eisen vermeld in artikel 11.1.1, § 1, niet werden gerespecteerd, legt het VEKA, tot vijf jaar na de indiening van de EPB-aangifte, de aangifteplichtige een administratieve geldboete op van :
1° 60 euro per afwijking van 1 W/K op het vlak van de thermische isolatie van de constructie-elementen en het K-peil, zoals bepaald in 1.1.1 en 1.1.2 van de bijlage bij dit decreet;
2° 24 eurocent per afwijking van 1 MJ/jaar op het vlak van de globale energetische prestatie, zoals bepaald in 1.2 van de bijlage bij dit decreet;
3° 48 eurocent per 1000 Kh en per m3 afwijking op het vlak van het risico op oververhitting, zoals bepaald in 1.3 van de bijlage bij dit decreet;
4° 4 euro per afwijking van 1 m3/h op het vlak van de ventilatievoorzieningen, zoals bepaald in 1.4 van de bijlage bij dit decreet;
5° 86 eurocent per afwijking van 1 kWh/jaar op het vlak van de netto-energiebehoefte voor verwarming, zoals bepaald in punt 1.5 van de bijlage, die bij dit decreet is gevoegd;
6° 100 euro per afwijking van 1 m2 op het systeemrendement van ketels op gasvormige en vloeibare brandstof, bepaald op de wijze, vermeld in punt 1.7.1 van de bijlage bij dit decreet;
7° 15 euro per afwijking van 1 m2 op het systeemrendement van elektrische bodem/water warmtepompen, elektrische water/water warmtepompen, elektrische lucht/water warmtepompen en elektrische lucht/lucht warmtepompen, bepaald op de wijze, vermeld in punt 1.7.2 van de bijlage bij dit decreet;
8° 1,75 euro per afwijking van 1 W op het maximaal toegestaan vermogen voor directe elektrische verwarming, bepaald op de wijze, vermeld in punt 1.7.3 van de bijlage bij dit decreet;
9° 75 cent per afwijking van 1 W op het maximaal toegestaan vermogen voor elektrische warmwaterproductietoestellen, bepaald op de wijze, vermeld in punt 1.7.4 van de bijlage bij dit decreet;
10° 30 euro per afwijking van 1 m2.K/W op de isolatie van circulatieleidingen en combilussen, bepaald op de wijze, vermeld in punt 1.7.5 van de bijlage bij dit decreet;
11° 14 euro per afwijking van 1 m2 op het systeemrendement van ijswaterinstallaties, bepaald op de wijze, vermeld in punt 1.7.6 van de bijlage bij dit decreet;
12° 30 eurocent per afwijking van 1 %.m2 op het warmteterugwinrendement van centrale ventilatiesystemen, bepaald op de wijze, vermeld in punt 1.7.7, 1°, van de bijlage bij dit decreet;
13° 22 euro per afwijking van 1 m2 op de systeemfactor van centrale mechanische ventilatiesystemen, bepaald op de wijze, vermeld in punt 1.7.7, 2°, van de bijlage bij dit decreet;
14° 1,75 euro per afwijking van 1 W op het maximaal equivalente specifiek geïnstalleerd vermogen van verlichtingssystemen, bepaald op de wijze, vermeld in punt 1.7.8 van de bijlage bij dit decreet;
15° 2,5 euro per afwijking van 1 m2 op de eis betreffende de energieverbruiksmeters, bepaald op de wijze, vermeld in punt 1.7.9 van de bijlage bij dit decreet;
16° 100 euro per afwijking van 1 m2 op de systeemfactor van systemen van externe warmtelevering en systemen met andere opwekkers (andere dan ketels op gasvormige en vloeibare brandstof, elektrische bodem/water warmtepompen, elektrische water/water warmtepompen, elektrische lucht/water warmtepompen, elektrische lucht/lucht warmtepompen en systemen van externe warmtelevering), bepaald op de wijze, vermeld in punt 1.7.10 van de bijlage bij dit decreet;
17° 1,5 euro per afwijking van 1 kWh op vlak van het S-peil, bepaald conform punt 1.8 van de bijlage bij dit decreet;
18° 100 euro per afwijking van 1 m2 op het installatierendement van opwekkers voor centrale verwarming, bepaald op de wijze, vermeld in punt 1.7.11 van de bijlage bij dit decreet, en afgetopt op 25 euro per m2 brutovloeroppervlakte.
Het VEKA vestigt de administratieve geldboete pas als de totale administratieve geldboete die opgelegd wordt op basis van dit artikel, ten minste 250 euro bedraagt.
```

### flemish-energy-decree-2009 p-29b0d3c668ddc8c562597b08 (cited by lk-20462924-fad4-43c3-b28b-78b69c1de3de)

```text
De maximale boete bedraagt 25 euro per m3 nieuw gecreëerd beschermd volume en 10 euro per m3 beschermd volume dat gerenoveerd wordt of een functiewijziging ondergaat.
```

### flemish-energy-decree-2009 p-3a5dd6497585204cfd8687e7 (context by lk-20462924-fad4-43c3-b28b-78b69c1de3de)

```text
§ 2. In afwijking van § 1 zal het VEKA indien uit de EPB-aangifte blijkt dat zowel aan de EPB-eisen, vermeld in artikel 11.1.1, § 1, als de EPB-eisen, vermeld in § 1/1, niet is voldaan, de sancties, vermeld in § 1, eerste lid, 1°, wat betreft het K-peil, en § 1, eerste lid, 2° en 15°, enkel opleggen wanneer de gemeente niet binnen één jaar na het indienen van de EPB-aangifte is overgegaan tot het sanctioneren van de aangifteplichtige op grond van artikel 13.6.1, § 1. Deze sanctie wordt door het VEKA vermeerderd met de sanctie, vermeld in artikel 13.6.1, § 1, eerste lid. De maximale boete bedraagt 25 euro per m3 nieuw gecreëerd beschermd volume.
```

### flemish-energy-decree-2009 p-1d5a7db94426f6be2a769d04 (context by lk-20462924-fad4-43c3-b28b-78b69c1de3de)

```text
1.7.8. Verlichting
Als in de EPB-aangifteaangifte gerapporteerd is dat er in een ruimte niet voldaan is aan de eis betreffende het maximaal equivalente specifiek geïnstalleerd vermogen voor verlichting, wordt de overeenkomstige afwijking op het vlak van het equivalente specifiek geïnstalleerd vermogen in die ruimte, uitgedrukt in W, op de volgende wijze bepaald:
(w equiv,rm r,aangifte - w equiv,rm r,max,eis) . Alight,net,aangift)
waarbij:
1° w equiv,rm r,aangifte : de waarde van het equivalente specifiek geïnstalleerd vermogen in de ruimte in kwestie die in de EPB-aangifte vermeld is, uitgedrukt in W;
2° w equiv,rm r,max,eis : het maximaal equivalente specifiek geïnstalleerd vermogen in de ruimte in kwestie, uitgedrukt in W;
3° Alight,net,aangifte: de netto vloeroppervlakte die in de EPB-aangifte vermeld is, uitgedrukt in m2, van de ruimte waarin het maximaal equivalente specifiek geïnstalleerd vermogen overschreden wordt.
1.7.9. Energieverbruiksmeters
Als in de EPB-aangifte opgegeven is dat niet voldaan is aan de eis betreffende de verplichte energieverbruiksmeters, is de overeenkomstige afwijking gelijk aan A inst,heat,net,aangifte, zoals bepaald in 1.7.1, in geval van warmteproductie en gelijk aan A inst,cool,net,aangifte zoals bepaald in 1.7.6 in geval van koeling.
1.7.10. Systemen van externe warmtelevering en andere opwekkers
Als in de EPB-aangifte gerapporteerd is dat niet voldaan is aan de eis betreffende de minimale systeemfactor, wordt de overeenkomstige afwijking op het vlak van de systeemfactor, uitgedrukt in m2, op de volgende wijze bepaald:
(fsys,eis - fsys,aangifte)". " Asys,heat,net,aangifte
waarbij:
1° fsys,eis : de minimaal vereiste waarde van de systeemfactor, (-);
2° fsys,aangifte : de waarde van de systeemfactor die in de EPB-aangifte vermeld is, (-);
3° Asys,heat,net,aangifte : de netto vloeroppervlakte die in de EPB-aangifte vermeld is en die bediend wordt door de verwarmingsinstallatie, uitgedrukt in m2. Dit is de som van de vloeroppervlaktes in m2 van alle ruimtes waarin minstens één warmteafgifte-element of inblaasmond van warme lucht aangesloten is op de verwarmingsinstallatie in kwestie.
1.7.11. Opwekkers voor centrale verwarming
Als in de EPB-aangifte gerapporteerd is dat niet voldaan is aan de eis betreffende het minimale installatierendement, wordt de overeenkomstige afwijking op het vlak van het installatierendement, uitgedrukt in m2, op de volgende wijze bepaald:
(ηinst,eis – ηinst,aangifte). Af,gross waarbij:
1° ηinst,eis: de minimaal vereiste waarde van het installatierendement, (-);
```

### flemish-energy-decree-2009 p-038f77b021a70c7b45a68ea0 (cited by lk-20462924-fad4-43c3-b28b-78b69c1de3de)

```text
2° ηinst,aangifte: de waarde van het installatierendement die in de EPB-aangifte vermeld is, (-);
3° Af,gross: de in de EPB-aangifte vermelde brutovloeroppervlakte, in m2.
1.8. Afwijking bij niet-conformiteit met de EPB-eisen op het vlak van het S-peil
Als in de EPB-aangifte wordt opgegeven dat niet voldaan is aan een of meer eisen met betrekking tot het S-peil, wordt voor elke overschrijding de overeenkomstige afwijking op het vlak van het S-peil, uitgedrukt in kWh, als volgt bepaald:
(Saangifte-Seis)Abol,aangifte
waarin:
Saangifte de in de EPB-aangifte vermelde waarde van het S-peil, in kWh/m²;
Seis de maximaal toegestane waarde van het S-peil voor de betreffende bestemming, in kWh/m²;
Abol,aangifte de in de EPB-aangifte vermelde equivalente boloppervlakte die hoort bij het betreffende S-peil, in m².
1.9 Bepaling van het beschermd volume als de EPB-aangifte niet voldoet aan de voorwaarden voor de vorm en de inhoud of als de EPB-aangifte niet of laattijdig wordt ingediend.
Het beschermd volume wordt overgenomen uit de ingediende startverklaring met voorafberekening. Bij het ontbreken van de startverklaring wordt het beschermd volume berekend op basis van de vergunningsplannen of wordt het totaal volume van het gebouw overgenomen uit het statistisch formulier bij de stedenbouwkundige vergunning of het aanvraagformulier bij de omgevingsvergunning voor stedenbouwkundige handelingen. Als het gebouw verschillende EPB-eenheden omvat waarvoor een EPB-aangifte moet worden ingediend, wordt het volume per EPB-eenheid bepaald door het totaal volume van het gebouw forfaitair te verminderen met 10 % (ingenomen volume gemeenschappelijke delen) en daarna te delen door het aantal EPB-eenheden.
```

### flemish-energy-decree-2009 p-2b6fd0d3ae6c2299b1d87e95 (context by lk-20462924-fad4-43c3-b28b-78b69c1de3de)

```text
2 Administratieve geldboeten voor de verslaggever
2.1 Afwijking door niet correct te rapporteren op het vlak van thermische isolatie
2.1.1 Afwijking door niet correct te rapporteren op het vlak van de thermische isolatie van constructie-elementen
Als bij controle de vastgestelde waarde van de warmtedoorgangscoëfficiënt van een of meer constructie-elementen groter blijkt dan in de EPB-aangifte is vermeld, wordt voor elke overschrijding de afwijking op het vlak van thermische isolatie, uitgedrukt in W/K, als volgt bepaald:
(Uvaststelling - Uaangifte)Avaststelling
Waarin:
Uvaststelling de bij controle vastgestelde waarde van de warmtedoorgangscoëfficiënt, in W/m2K;
Uaangifte de in de EPB-aangifte vermelde waarde van de warmtedoorgangscoëfficiënt van het betreffende constructie-element, in W/m2K;
Avaststelling de bij controle vastgestelde oppervlakte van het betreffende constructie-element, in m2.
Als bij controle de vastgestelde waarde van de warmteweerstand van een of meer constructie-elementen kleiner blijkt dan in de EPB-aangifte is vermeld, wordt voor elk dergelijk constructie-element de afwijking op het vlak van thermische isolatie, uitgedrukt in W/K, als volgt bepaald:
(1/Rvaststelling - 1/Raangifte)Aaangifte
Waarin:
Rvaststelling de bij controle vastgestelde waarde van de warmteweerstand van het betreffende constructie-element, in m2K/W;
Raangifte de in de EPB-aangifte vermelde waarde van de warmteweerstand van het betreffende constructie-element, in m2K/W;
Aaangifte de in de EPB-aangifte vermelde oppervlakte van het betreffende constructie-element, uitgedrukt in m2.
2.1.2 Afwijking door niet correct te rapporteren op het vlak van de globale thermische isolatie (K-peil)
Als bij controle de vastgestelde waarde van het K-peil voor een of meer bestemmingen groter blijkt dan in de EPB-aangifte is vermeld, wordt voor elke overschrijding de afwijking op het vlak van thermische isolatie, uitgedrukt in W/K, als volgt bepaald:
0.01(Kvaststelling - Kaangifte)AT, vaststelling
Waarin:
Kvaststelling de bij controle vastgestelde waarde van het K-peil;
```

### flemish-energy-decree-2009 p-e3a5f79baf5c9e7e478f5bfe (context by lk-2ae0ca5f-3c23-4aab-b70d-02da76ec9170)

```text
§ 1. Onverminderd artikel 13.4.7 kan het VEKA verslaggevers die herhaaldelijk fouten maken, verplichten om binnen een door het agentschap vastgestelde termijn te slagen voor een door of namens het agentschap georganiseerd examen. Verslaggevers die binnen deze termijn niet slagen voor dit examen, worden in hun activiteiten geschorst totdat zij alsnog slagen voor het examen.
Het VEKA kan tevens verslaggevers die blijk geven van kennelijke onbekwaamheid, die de erkenningsvoorwaarden niet naleven of die activiteiten uitvoeren die in strijd zijn met de bepalingen van artikel 11.1.6/1, § 1, tweede lid, schorsen in hun activiteiten, vermeld in dit decreet, voor een termijn die het VEKA zelf bepaalt, of de erkenning als verslaggever definitief intrekken. De Vlaamse Regering kan de gevallen bepalen waarbij vooraleer de schorsing van een verslaggever wordt opgeheven, hij dient te slagen voor een door of namens het VEKA georganiseerd examen.
Wanneer de verslaggever een rechtspersoon is, kan het VEKA de sanctie, vermeld in het eerste en tweede lid, opleggen aan één of meer van de natuurlijke personen, vermeld in artikel 1.1.3, 127°.
De Vlaamse Regering kan bijkomende voorwaarden koppelen aan de opheffing van een schorsing.
```

### flemish-energy-decree-2009 p-9c18a48977803fd916414ca1 (cited by lk-2ae0ca5f-3c23-4aab-b70d-02da76ec9170)

```text
§ 2. Binnen een termijn van dertig dagen na de betekening van de beslissing van het VEKA, kan de betrokken verslaggever bij wege van aangetekend schrijven met ontvangstbewijs beroep aantekenen bij de minister. De verslaggever kan vragen om gehoord te worden.
De minister of zijn gemachtigde neemt een beslissing binnen een termijn van dertig dagen, die ingaat op de dag waarop het beroep is ontvangen.
Als de minister of zijn gemachtigde zijn beslissing niet heeft betekend binnen de in het vorige lid bepaalde termijn, wordt ervan uitgegaan dat het beroep werd ingewilligd.
```

### flemish-energy-decree-2009 p-99e5af68e6edc6cf584259e7 (context by lk-2ae0ca5f-3c23-4aab-b70d-02da76ec9170)

```text
§ 1. Het bedrag van de verschuldigde administratieve geldboete wordt aan de betrokkene meegedeeld per aangetekende zending, met vermelding van de redenen waarom de boete wordt opgelegd en met verwijzing naar de artikelen die van toepassing zijn. In voorkomend geval wordt de berekening bijgevoegd.
Indien de betrokkene het oneens is met de sanctie kan hij, binnen dertig dagen na de kennisgeving, vermeld in het eerste lid, het VEKA van zijn tegenargumenten op de hoogte brengen per aangetekende zending. Na het verstrijken van die termijn is de beslissing definitief.
Het VEKA kan zijn beslissing herroepen of het bedrag van de administratieve geldboete aanpassen als die tegenargumenten gegrond blijken te zijn. In dat geval vindt binnen de dertig dagen na het ontvangen van de tegenargumenten van de betrokkene een nieuwe kennisgeving plaats.
```

### flemish-energy-decree-2010 p-699d0fa4901312a54e95c50f (context by lk-37e7279f-d1f8-4723-b71b-e666aec9fba3, lk-fa710dd1-de81-4f31-94ea-a18eec06d186)

```text
De eigenaar, houder van een zakelijk recht of gebruiker van het gebouw of de niet-residentiële gebouweenheid houdt alle meetgegevens van nutsmeters, elektriciteitsmeters, gasmeters, warmtemeters en brandstofdebietmeters bij die nodig zijn om het energieprestatiecertificaat niet-residentiële gebouwen op te maken en stelt die gegevens en alle gegevens die nodig zijn voor de bepaling van de energiescore, ter beschikking van de energiedeskundige type D.
De meterstanden van nutsmeters, elektriciteitsmeters, gasmeters, warmtemeters en brandstofdebietmeters die nodig zijn om het hernieuwbare aandeel te bepalen, worden jaarlijks in een webapplicatie geregistreerd door de eigenaar, de houder van een zakelijk recht, de gebruiker of een energiedeskundige type D, aangesteld door de eigenaar, de houder van een zakelijk recht of gebruiker. De minister bepaalt op welke wijze de meterstanden opgenomen en geregistreerd moeten worden.
De minister kan nadere regels vaststellen over het gebruik van de meters in het kader van de opmaak van het energieprestatiecertificaat voor niet-residentiële gebouwen.
```

### flemish-energy-decree-2010 p-5c69255d59a4c361b4c4bcc3 (cited by lk-37e7279f-d1f8-4723-b71b-e666aec9fba3, lk-fa710dd1-de81-4f31-94ea-a18eec06d186)

```text
Alle grote niet-residentiële eenheden beschikken continu over een geldig energieprestatiecertificaat voor niet-residentiële gebouwen en dit vanaf de hierna volgende data:
1° de publieke gebouwen en de gebouwen die geen publiek gebouw zijn maar worden gebruikt door de federale overheid, inclusief de parastatalen; de Vlaamse overheid, inclusief de intern en extern verzelfstandigde agentschappen; de provinciale overheden, inclusief de autonome provinciebedrijven en de extern verzelfstandigde agentschappen; de gemeentelijke overheden, inclusief de O.C.M.W.'s, autonome gemeentebedrijven, de extern verzelfstandigde agentschappen en verenigingen en vennootschappen voor maatschappelijk welzijn; de intergemeentelijke samenwerkingsverbanden; de politiezones; de hulpverleningszones en de overheidsbedrijven: 1 januari 2024;
2° de grote niet-residentiële eenheden ander dan vermeld in punt 1°, met een bruikbare vloeroppervlakte groter dan of gelijk aan 1000 m2: 1 januari 2025;
3° de grote niet-residentiële eenheden ander dan vermeld in punt 1°, met een bruikbare vloeroppervlakte kleiner dan 1000 m2: 1 januari 2026.
Aan de verplichting, vermeld in het eerste lid, wordt voldaan door de eigenaar, de houder van een zakelijk recht of als er een erfpacht of opstalrecht op het niet-residentiële gebouw of de niet-residentiële gebouweenheid bestaat door respectievelijk de erfpachter of de opstalhouder van de niet-residentiële gebouwen en niet-residentiële gebouweenheden, vermeld in het eerste lid.
In afwijking van het eerste lid hoeven grote niet-residentiële eenheden die in hun geheel afgebroken worden niet te voldoen aan de verplichting, vermeld in het eerste lid, als cumulatief voldaan wordt aan de volgende voorwaarden:
1° voor de sloop van de grote niet-residentiële eenheid is een omgevingsvergunning verleend dat het aspect afbraak bevat conform in artikel 4.2.1, 1°, c) van de Vlaamse Codex Ruimtelijke Ordening;
2° de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder van de grote niet-residentiële eenheid meldt dat bij het VEKA uiterlijk één maand voor de verplichting, vermeld in het eerste lid, in werking treedt, of in voorkomend geval, één maand voordat het energieprestatiecertificaat vernieuwd moet worden;
3° de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder van de grote niet-residentiële eenheid bewijst uiterlijk binnen vijf jaar nadat de omgevingsvergunning is verleend als vermeld in 1°, het einde van de sloopwerken van de grote niet-residentiële eenheid.
De melding, vermeld in het derde lid, 2°, bevat minstens en kopie van de verleende vergunning, de ligging en de gegevens van de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder. De minister kan nadere regels bepalen voor de vorm en de inhoud van de melding.
In afwijking van het eerste lid en met behoud van toepassing van het derde en vierde lid kan de eigenaar, de houder van een zakelijk recht of in voorkomend geval de erfpachter of de opstalhouder van een grote niet-residentiële eenheid die al over een geldig energieprestatiecertificaat bij de bouw beschikt, dat slaat op het volledige grote niet-residentiële gebouw of de gebouweenheid, het voormelde energieprestatiecertificaat gebruiken om te voldoen aan verplichting, vermeld in het eerste lid.
```

### flemish-energy-decree-2010 p-b8eba2b4a4bbfa5b893cef2d (context by lk-37e7279f-d1f8-4723-b71b-e666aec9fba3, lk-fa710dd1-de81-4f31-94ea-a18eec06d186)

```text
§ 1. Een eigenaar die een opstalrecht of een erfpachtrecht op een niet-residentieel gebouw of op een niet-residentiële gebouweenheid vestigt of overdraagt, beschikt over een energieprestatiecertificaat niet-residentiële gebouwen.
Het energieprestatiecertificaat niet-residentiële gebouwen moet beschikbaar zijn:
1° als er publiciteit wordt gemaakt: ten laatste bij de eerste bekendmaking van publiciteit;
2° als er geen publiciteit wordt gemaakt: ten laatste voorafgaand aan het sluiten van de onderhandse akte, of indien er geen onderhandse akte is voor het verlijden van de authentieke akte.".
De eigenaar moet op eenvoudig verzoek van een kandidaat-opstalhouder of kandidaat-erfpachter hem een geldig energieprestatiecertificaat niet-residentiële gebouwen kunnen voorleggen. Bij de vestiging of de overdracht van het opstalrecht of de erfpacht op een niet-residentieel gebouw of op een niet-residentiële gebouweenheid draagt de eigenaar aan de opstalhouder of erfpachter een geldig energieprestatiecertificaat niet-residentiële gebouwen over.
```

### flemish-energy-ministerial-decision p-a00565a6330a6f753b1e3658 (context by lk-412d894f-cb25-4ef8-962b-2ed92f30262d)

```text
Artikel 52. ( 01/01/2022 - ... )
De nadere specificaties, zoals bedoeld in de bijlage V tot en met XIII van het Energiebesluit van 19 november 2010, worden vastgelegd in bijlage 4 tot en met 18/0 bij dit besluit.
Het hoofd van het VEKA kan technische richtsnoeren vastleggen met betrekking tot de praktische toepassing van deze nadere specificaties.
```

### flemish-vlarem-ii-1995 p-a66fb3d4a3f3b8bf0590a346 (cited by lk-45a1ce95-9c9f-43d9-a61b-7a36cf24d5bf)

```text
§ 5. Indien het collectief te optimaliseren buitengebied geheel of gedeeltelijk overgaat in het collectief geoptimaliseerde buitengebied, is de noodzaak tot afkoppeling van de bestaande individuele voorbehandelingsinstallatie in het veranderde gedeelte afhankelijk van de afwateringssituatie en/of de aard van de toegepaste zuiveringstechnologie.
```

### flemish-vlarem-ii-1995 p-678f9210e70d55ef7ac663b7 (cited by lk-45a1ce95-9c9f-43d9-a61b-7a36cf24d5bf)

```text
§ 6. Indien het collectief te optimaliseren buitengebied geheel of gedeeltelijk overgaat in het collectief geoptimaliseerde buitengebied moeten de bestaande individuele behandelingsinstallaties voor afvalwater in het veranderde gedeelte afgekoppeld worden.
```

### flemish-vlarem-ii-1995 p-e158c327a47934320e091336 (context by lk-45a1ce95-9c9f-43d9-a61b-7a36cf24d5bf)

```text
ART. 4.4.3.3. (vanaf 2019-10-01 tot 2026-12-11)
```

### flemish-vlarem-ii-1995 p-1e592a5d08a38b4a0855c069 (context by lk-45a1ce95-9c9f-43d9-a61b-7a36cf24d5bf)

```text
ART. 2.4.3.5. (vanaf 2024-10-06)
...
```

### flemish-vlarem-ii-1995 p-c26d8e280186c83daef79937 (cited by lk-45a1ce95-9c9f-43d9-a61b-7a36cf24d5bf)

```text
ART. 4.2.1.1. (vanaf 2025-04-08)
De bepalingen van dit hoofd­stuk zijn van toe­passing op de lozing van:
- bedrijfsafvalwater, bemalingswater en koelwater als vermeld in rubriek 3.4, 3.5, 3.7 en 3.8;
- afvalwater, afkomstig van afvalwaterzuive­rings-in­stal­laties zoals bedoeld in rubriek 3.6.,
- huishoudelijk afvalwater zoals bedoeld in de ru­briek 3.2.
Zijn opgenomen in deel 6 :
- de voorwaarden voor het lozen van huishoudelijk afvalwater afkomstig van woongelegenheden, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie;
- de voorwaarden voor het lozen van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, waarvan het debiet maximaal 600 m3/jaar bedraagt, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie.
```

### flemish-vlarem-ii-1995 p-345a438ed7400b87dc66780e (context by lk-45a1ce95-9c9f-43d9-a61b-7a36cf24d5bf)

```text
ART. 4.2.1.2. (vanaf 2025-04-08)
Het mengsel van bedrijfsaf­valwater met huis­houdelijk afvalwa­ter en/of koelwater en/of hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, af­komstig van de­zelfde mi­lieutechni­sche eenheid, dat via een niet-gescheiden rio­leringsnet samen wordt geloosd en zonder dat de ver­schillende deel­stromen apart kun­nen worden ge­con­tro­leerd, wordt integraal beschouwd als be­drijfsaf­val­water. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen in dat geval de emissie­grenswaarden bepaald worden in functie van de verhouding tussen de ver­schillende deelstromen.
Het mengsel van bemalingswater met hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, dat samen wordt geloosd zonder dat de verschillende deelstromen apart kunnen worden gecontroleerd, wordt integraal beschouwd als bemalingswater. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen in dat geval de emissiegrenswaarden bepaald worden op basis van de verhouding tussen de verschillende deelstromen. Voor een bemaling als vermeld in rubriek 53.5 van de indelingslijst, die noodzakelijk is om het gebruik of de exploitatie van constructies of terreinen die al gebouwd waren, mogelijk te maken of te houden, kan in de omgevingsvergunning of de aktename van de melding een werkwijze worden vastgesteld om bij lozing van een gemengde stroom, van bemalingswater en van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, het aandeel van beide stromen in het totale dag- en jaardebiet en de emissiegrenswaarden te bepalen.
```

### flemish-vlarem-ii-1995 p-d3232a84e527591c4ab1d78b (context by lk-45a1ce95-9c9f-43d9-a61b-7a36cf24d5bf)

```text
§ 4. Voor lozingen in het collectief te optimaliseren buitengebied wordt geacht aan de voorwaarden, vermeld in paragraaf 1, te zijn voldaan, als het afvalwater minstens gezuiverd wordt met een individuele voorbehandelingsinstallatie, die conform de code van goede praktijk gebouwd en uitgebaat is.
Voor het lozen van huishoudelijk afvalwater afkomstig van meer dan tien tijdelijke sanitaire installaties die geplaatst worden in openlucht bij een publiek toegankelijke inrichting, wordt het afvalwater minstens gezuiverd met een individuele behandelingsinstallatie waarvan de capaciteit is afgestemd op de aan te sluiten vuilvracht.
```

### flemish-environment-agriculture-amendment-decree-2019-05-03-codex p-f428c98be8254050dde66400 (context by lk-45a1ce95-9c9f-43d9-a61b-7a36cf24d5bf)

```text
ART 20. (vanaf 2019-10-01)
In artikel 4.2.5.3.1, § 3, van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt in het tweede lid het woord "gelijkwaardige" opgeheven.
```

### flemish-environment-agriculture-amendment-decree-2019-05-03-codex p-ee615401bf31af1028eec8f2 (cited by lk-45a1ce95-9c9f-43d9-a61b-7a36cf24d5bf)

```text
ART 21. (vanaf 2019-10-01)
In artikel 4.2.8.1.1 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 27 november 2015, wordt paragraaf 3 vervangen door wat volgt:
" § 3. De inrichtingen in het individueel te optimaliseren buitengebied waarvoor een omgevingsvergunning voor stedenbouwkundige handelingen is verleend voor de vaststelling van het definitieve zoneringsplan, moeten onmiddellijk aan de voorwaarden, vermeld in paragraaf 1 en 2, voldoen, tenzij het anders vermeld is in het gebiedsdekkend uitvoeringsplan. Als er voorzien is in een bestaande individuele behandelingsinstallatie vóór het definitieve zoneringsplan is vastgesteld, wordt er geacht voldaan te zijn aan de voorwaarden, vermeld in paragraaf 1.".
```

### flemish-environment-agriculture-amendment-decree-2019-05-03-codex p-56d3a3a5c3f218d026cd2aa9 (context by lk-45a1ce95-9c9f-43d9-a61b-7a36cf24d5bf)

```text
ART 22. (vanaf 2019-10-01)
In artikel 4.3.2.3 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 7 juni 2013, 16 mei 2014 en 27 november 2015, worden paragraaf 2 en paragraaf 3 vervangen door wat volgt:
" § 2. De monsternames, metingen en analyses, vermeld in paragraaf 1, worden uitgevoerd op kosten van de exploitant conform de methode, vermeld in artikel 4 van bijlage 4.2.5.2, die bij dit besluit is gevoegd, hetzij door de exploitant met apparatuur en volgens een methode die goedgekeurd is door een erkend laboratorium in de discipline water, deeldomein afvalwater als vermeld in artikel 6, 5°, a), van het VLAREL, hetzij door het laboratorium zelf. De goedkeuring is maximaal drie jaar geldig en wordt uitgevoerd conform een code van goed praktijk.
In afwijking van de methode, vermeld in bijlage 4.2.5.2, die bij dit besluit is gevoegd, kan een inrichtingsspecifieke methode gebruikt worden nadat de goedkeuring, vermeld in het eerste lid, is verkregen van het referentielaboratorium van het Vlaamse Gewest, vermeld in artikel 4, § 1, 36°, van het VLAREL.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-f99ab8067d7389c7298c3baa (context by lk-45a1ce95-9c9f-43d9-a61b-7a36cf24d5bf)

```text
ART 2. (vanaf 2024-10-06)
In hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 februari 2024, wordt afdeling 2.4.3, die bestaat uit artikel 2.4.3.1 tot en met 2.4.3.5, opgeheven.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-eebae1cf307e83e6960b63f6 (cited by lk-45a1ce95-9c9f-43d9-a61b-7a36cf24d5bf)

```text
ART 3. (vanaf 2025-04-08)
In artikel 4.2.1.1, eerste lid, van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 23 december 2011 en 3 mei 2019, wordt de zinsnede “bedrijfsafvalwater en koelwater als vermeld in rubriek 3.4, 3.5 en 3.7;” vervangen door de zinsnede “bedrijfsafvalwater, bemalingswater en koelwater als vermeld in rubriek 3.4, 3.5, 3.7 en 3.8;”.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-f848dec6e6e32b5f0dcb1826 (context by lk-45a1ce95-9c9f-43d9-a61b-7a36cf24d5bf)

```text
ART 4. (vanaf 2025-04-08)
In artikel 4.2.1.2 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 23 december 2011 en 27 november 2015, worden de volgende wijzigingen aangebracht:
1° de woorden “niet-verontreinigd hemelwater” worden vervangen door de woorden “hemelwater dat niet in aanraking is geweest met verontreinigende stoffen”;
2° de woorden “soorten afvalwater” worden vervangen door het woord “deelstromen”;
3° er wordt een tweede lid toegevoegd, dat luidt als volgt:
“Het mengsel van bemalingswater met hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, dat samen wordt geloosd zonder dat de verschillende deelstromen apart kunnen worden gecontroleerd, wordt integraal beschouwd als bemalingswater. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen in dat geval de emissiegrenswaarden bepaald worden op basis van de verhouding tussen de verschillende deelstromen. Voor een bemaling als vermeld in rubriek 53.5 van de indelingslijst, die noodzakelijk is om het gebruik of de exploitatie van constructies of terreinen die al gebouwd waren, mogelijk te maken of te houden, kan in de omgevingsvergunning of de aktename van de melding een werkwijze worden vastgesteld om bij lozing van een gemengde stroom, van bemalingswater en van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, het aandeel van beide stromen in het totale dag- en jaardebiet en de emissiegrenswaarden te bepalen.”.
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

### flemish-energy-decree-2010 p-bdb3ba48f2d6c801703815bc (context by lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9)

```text
In afwijking van artikel 9.3.1 zijn niet-residentiële gebouwen die binnen zes jaar na de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom of na de vestiging of overdracht van de erfpacht of de vestiging of overdracht van het opstalrecht worden gesloopt vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.1.
In afwijking van artikel 9.3.1 is een niet-residentieel gebouw dat een beschermd monument is, deel uitmaakt van een stads- of dorpsgezicht of voorkomt op de vastgestelde inventaris van bouwkundig erfgoed, vrijgesteld van de verplichtingen vermeld in artikel 9.3.1, §1 en §2.
In afwijking van artikel 9.3.1 is het vestigen of overdragen van een opstalrecht of erfpacht op het dak van een niet-residentieel gebouw vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.1.
In afwijking van artikel 9.3.1 kan de minister voorzien in een vrijstelling van de renovatieverplichting voor niet-residentiële tijdelijke verplaatsbare constructies die niet op permanente wijze met de grond verankerd zijn. De minister kan hierbij een onderscheid maken naargelang het type van verplaatsbare constructie.
De minister kan nadere regels vaststellen over de wijze waarop aangetoond wordt dat het niet-residentiële gebouw onder de uitzonderingen, vermeld in het eerste tot en met vierde lid valt.
```

### flemish-energy-decree-2010 p-63ce7e93b188b2bc53636011 (cited by lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9)

```text
Residentiële gebouwen en residentiële eenheden voldoen binnen uiterlijk zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht aan de volgende minimale energieprestatieniveaus:
1° de authentieke akte wordt verleden vanaf 1 januari 2023: label D;
2° de authentieke akte wordt verleden vanaf 1 januari 2028:
a) label C in geval van eengezinswoningen en collectieve woongebouwen;
b) label C in geval van een appartement;
3° de authentieke akte wordt verleden vanaf 1 januari 2035:
a) label B in geval van eengezinswoningen en collectieve woongebouwen;
b) label C in geval van een appartement;
4° de authentieke akte wordt verleden vanaf 1 januari 2040:
a) label A in geval van eengezinswoningen en collectieve woongebouwen;
b) label B in geval van een appartement;
5° de authentieke akte wordt verleden vanaf 1 januari 2045:
a) label A in geval van eengezinswoningen en collectieve woongebouwen;
b) label A in geval van een appartement.
In geval een gebouw of gebouweenheid dat valt onder de verplichtingen, vermeld in dit artikel, binnen de zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht samengevoegd wordt met een ander gebouw of andere gebouweenheid, behaalt het nieuw verkregen gebouw of gebouweenheid, met behoud van de toepassing van artikel 9.3.4, artikel 9.3.5 en artikel 9.3.6, de vooropgestelde eisen vermeld in dit artikel of in geval van bestemmingswijziging, vermeld in artikel 9.3.7.
In geval een gebouw of gebouweenheid dat valt onder de verplichtingen, vermeld in dit artikel, binnen de zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht opgesplitst wordt in meerdere gebouwen of gebouweenheden, behalen alle gebouwen of gebouweenheden met behoud van de toepassing van artikel 9.3.4, artikel 9.3.5 en artikel 9.3.6, de vooropgestelde eisen, vermeld in dit artikel, of in geval van bestemmingswijziging, vermeld in artikel 9.3.7.
Residentiële gebouwen en residentiële eenheden beschikken binnen zes jaar vanaf de datum van de authentieke akte over een nieuw energieprestatiecertificaat residentiële gebouwen of een energieprestatiecertificaat bij de bouw dat slaat op het hele gebouw of gebouweenheid.
In afwijking van het tweede lid moet voor een residentieel gebouw of een residentiële eenheid waarvoor op het moment van het verlijden van de authentieke akte reeds een geldig energieprestatiecertificaat beschikbaar is met een label waardoor op dat moment reeds aan de verplichting, vermeld in het eerste lid, is voldaan binnen zes jaar vanaf de datum van de authentieke akte geen energieprestatiecertificaat worden opgemaakt. Die eigenaar, opstalhouder of erfpachter van het residentieel gebouw of de residentiële eenheid in kwestie mag echter de in het energieprestatiecertificaat vermelde installaties of constructies alleen wijzigen of vervangen voor zover die wijzigingen of vervangingen elk op zich minstens dezelfde prestaties leveren die in het energieprestatiecertificaat of haar bijlagen vermeld werden.
```

### flemish-energy-decree-2010 p-3d78a705446151c2c4ea14da (context by lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9)

```text
In afwijking van artikel 9.3.4 zijn residentiële gebouwen die binnen zes jaar na de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom of na de vestiging of overdracht van de erfpacht of het opstalrecht worden gesloopt vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.4.
In afwijking van artikel 9.3.4 is een residentieel gebouw dat een beschermd monument is, stads- of dorpsgezicht of voorkomt op de vastgestelde inventaris van bouwkundig erfgoed, vrijgesteld van de verplichtingen, vermeld in artikel 9.3.4.
In afwijking van artikel 9.3.4 is het vestigen of overdragen van een opstalrecht of erfpacht op het dak van een residentieel gebouw vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.4.
In afwijking van artikel 9.3.4 kan de minister voorzien in een vrijstelling van de renovatieverplichting voor residentiële tijdelijke verplaatsbare constructies die niet op permanente wijze met de grond verankerd zijn. De minister kan hierbij een onderscheid maken naargelang het type van verplaatsbare constructie.
De minister kan de wijze waarop aangetoond wordt dat het residentieel gebouw valt onder de uitzonderingen, vermeld in het eerste tot en met vierde lid, nader regelen.
```

### flemish-energy-decree-2010-codex-2027-01-07 p-2286f920123cdf9e84c80d17 (context by lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9)

```text
[Afdeling II. Renovatieverplichting voor residentiële gebouwen (ing. BVR 8 juli 2022, art. 58, I: 1 september 2022)] (... - ...)
```

### flemish-energy-decree-2010-codex-2027-01-07 p-97b8ed07513f240381bd16ba (cited by lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9)

```text
Artikel 9.3.4. ( 01/09/2026 - ... )
Residentiële gebouwen en residentiële eenheden voldoen binnen uiterlijk zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht aan de volgende minimale energieprestatieniveaus:
1° de authentieke akte wordt verleden vanaf 1 januari 2023: label D;
2° de authentieke akte wordt verleden vanaf 1 januari 2028:
a) label C in geval van eengezinswoningen en collectieve woongebouwen;
b) label C in geval van een appartement;
3° de authentieke akte wordt verleden vanaf 1 januari 2035:
a) label B in geval van eengezinswoningen en collectieve woongebouwen;
b) label C in geval van een appartement;
4° de authentieke akte wordt verleden vanaf 1 januari 2040:
a) label A in geval van eengezinswoningen en collectieve woongebouwen;
b) label B in geval van een appartement;
5° de authentieke akte wordt verleden vanaf 1 januari 2045:
a) label A in geval van eengezinswoningen en collectieve woongebouwen;
b) label A in geval van een appartement.
In geval een gebouw of gebouweenheid dat valt onder de verplichtingen, vermeld in dit artikel, binnen de zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht samengevoegd wordt met een ander gebouw of andere gebouweenheid, behaalt het nieuw verkregen gebouw of gebouweenheid, met behoud van de toepassing van artikel 9.3.4, artikel 9.3.5 en artikel 9.3.6, de vooropgestelde eisen vermeld in dit artikel of in geval van bestemmingswijziging, vermeld in artikel 9.3.7.
In geval een gebouw of gebouweenheid dat valt onder de verplichtingen, vermeld in dit artikel, binnen de zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht opgesplitst wordt in meerdere gebouwen of gebouweenheden, behalen alle gebouwen of gebouweenheden met behoud van de toepassing van artikel 9.3.4, artikel 9.3.5 en artikel 9.3.6, de vooropgestelde eisen, vermeld in dit artikel, of in geval van bestemmingswijziging, vermeld in artikel 9.3.7.
Residentiële gebouwen en residentiële eenheden beschikken binnen zes jaar vanaf de datum van de authentieke akte over een nieuw energieprestatiecertificaat residentiële gebouwen of een energieprestatiecertificaat bij de bouw dat slaat op het hele gebouw of gebouweenheid.
In afwijking van het tweede lid moet voor een residentieel gebouw of een residentiële eenheid waarvoor op het moment van het verlijden van de authentieke akte reeds een geldig energieprestatiecertificaat beschikbaar is met een label waardoor op dat moment reeds aan de verplichting, vermeld in het eerste lid, is voldaan binnen zes jaar vanaf de datum van de authentieke akte geen energieprestatiecertificaat worden opgemaakt. Die eigenaar, opstalhouder of erfpachter van het residentieel gebouw of de residentiële eenheid in kwestie mag echter de in het energieprestatiecertificaat vermelde installaties of constructies alleen wijzigen of vervangen voor zover die wijzigingen of vervangingen elk op zich minstens dezelfde prestaties leveren die in het energieprestatiecertificaat of haar bijlagen vermeld werden.
```

### flemish-energy-decree-2010-codex-2027-01-07 p-b4fb9bcddce4c29428722c59 (context by lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9)

```text
Artikel 9.3.5. ( 01/09/2026 - ... )
In afwijking van artikel 9.3.4 zijn residentiële gebouwen die binnen zes jaar na de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom of na de vestiging of overdracht van de erfpacht of het opstalrecht worden gesloopt vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.4.
In afwijking van artikel 9.3.4 is een residentieel gebouw dat een beschermd monument is, stads- of dorpsgezicht of voorkomt op de vastgestelde inventaris van bouwkundig erfgoed, vrijgesteld van de verplichtingen, vermeld in artikel 9.3.4.
In afwijking van artikel 9.3.4 is het vestigen of overdragen van een opstalrecht of erfpacht op het dak van een residentieel gebouw vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.4.
In afwijking van artikel 9.3.4 kan de minister voorzien in een vrijstelling van de renovatieverplichting voor residentiële tijdelijke verplaatsbare constructies die niet op permanente wijze met de grond verankerd zijn. De minister kan hierbij een onderscheid maken naargelang het type van verplaatsbare constructie.
De minister kan de wijze waarop aangetoond wordt dat het residentieel gebouw valt onder de uitzonderingen, vermeld in het eerste tot en met vierde lid, nader regelen.
```

### flemish-residential-renovation-obligation p-2bba655b0097d1c45c42cadb (context by lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9)

```text
Gedaan met laden. U bevindt zich op: Renovatieverplichting voor residentiële gebouwen
Renovatieverplichting voor residentiële gebouwen
Sinds 1 januari 2023 geldt de renovatieverplichting voor residentiële gebouwen, dus voor eengezinswoningen en appartementen.
Alle woningen en appartementen die vanaf 2023 zijn aangekocht met label E of F, moeten verplicht gerenoveerd worden naar label D of beter, binnen een bepaald aantal jaren na aankoop (of andere overdracht).
Aangekondigde wijzigingen van renovatieverplichting
In het Vlaamse regeerakkoord 2024-2029 zijn de onderstaande wijzigingen aangekondigd.
De renovatieplicht wordt beperkt tot op het huidige niveau van label D. Het verdere verstrengingspad (dat gepland was vanaf 2028) wordt afgeschaft.
De termijn voor de uitvoering van de werkzaamheden om aan de renovatieplicht te voldoen en de termijn om de bewijsstukken bij Ingrijpende Energetische Renovaties (IER) aan te leveren, wordt verhoogd naar 6 jaar (in plaats van 5 jaar). Opgelet: de renovatieverplichting is voor zowel de lopende als de nieuwe overdrachten verhoogd van 5 jaar naar 6 jaar. Deze maatregel werd al finaal goedgekeurd op 12/12/2025.
Voor de renovatieplicht bij residentiële gebouwen wordt een genuanceerd handhavingskader uitgewerkt.
Voor wie?
Nieuwe eigenaars van energieverslindende woongebouwen (met een EPC-label E of F) worden verplicht om binnen de 6 jaar na aankoop (of andere overdracht (open definitie) ) of na vestigen van erfpacht of opstalrecht, de woning grondig energetisch te renoveren tot minimaal EPC-label D. Dit moet bewezen worden met een nieuw EPC.
De renovatieplicht geldt:
bij het verlijden van authentieke aktes van een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, zoals een aankoop, schenking, …
bij het vestigen van een opstalrecht of het vestigen van een erfpacht
voor de feitelijke toestand op het moment van het verlijden van de akte of het vestigen van het opstalrecht of erfpacht. Heeft de eenheid op het moment van overdracht een residentiële bestemming, dan geldt de renovatieverplichting voor residentiële gebouwen. Het maakt niet uit wat de latere plannen zijn met de woning of appartement.
per akte. Koopt u nu een woning, dan moet u binnen de 6 jaar een bepaald EPC-label halen. Als u deze woning verkoopt binnen deze termijn, moet de nieuwe koper binnen de resterende termijn voldoen aan de eisen waaraan de vorige eigenaar moest voldoen.
voor een wooneenheid, niet voor een volledig appartementsgebouw, en niet voor collectieve onderdelen (bv. gemeenschappelijke dakdelen, installaties die ook andere eenheden koelen of verwarmen).
Voor collectieve woongebouwen. Ook studentenhuizen en kamerwoningen met gemeenschappelijke voorzieningen vallen onder de renovatieverplichting voor residentiële gebouwen. Gemeenschappelijke voorzieningen zijn bijvoorbeeld een gedeelde keuken of badkamer.
De termijn van 6 jaar start op de datum van het verlijden van de authentieke akte of op de datum van het vestigen van het opstalrecht of de erfpacht. Voorbeeld: als de akte verleden werd op 1 februari 2024 dan moet voor 1 februari 2030 aan de verplichting voldaan zijn. (Opgelet: de renovatieverplichting is voor zowel de lopende als de nieuwe overdrachten verhoogd van 5 jaar naar 6 jaar..)
Langetermijnpad na 2024?
```

### flemish-residential-renovation-obligation p-0839ea832fcea1d7cb933ae0 (cited by lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9)

```text
Aangekondigde wijzigingen van de renovatieplicht
In het Vlaamse regeerakkoord 2024-2029 zijn wijzigingen van de renovatieplicht aangekondigd. De renovatieplicht wordt beperkt tot op het huidige niveau van label D. Het verdere verstrengingspad (dat gepland was vanaf 2028, zie hieronder) wordt afgeschaft.
Langetermijnpad
Label D is een eerste tussenstap.
Stel dat u in 2023 een woning koopt met label F. U bent verplicht om deze te renoveren tot label D binnen de vijf jaar (2028). Als u de woning (met label D) opnieuw verkoopt in 2030, dan zal de nieuwe eigenaar opnieuw moeten renoveren, nu tot minstens label C of beter. Renoveer dus bij voorkeur nu al tot label A. Zo bent u nu al klaar voor de toekomst.
Label A is het einddoel voor iedere woning of appartement tegen 2050. Het langetermijnpad werd vastgelegd met verstrengingen in 2028, 2035, 2040 en 2045.
Gepland langetermijnpad en te behalen label binnen de 6 jaar na aankoop, bij aankoop vanaf:
Stap 1/12028
voor woningen: label C
voor appartementen: label C
Stap 1/12035
voor woningen: label B
voor appartementen: label C
Stap 1/12040
voor woningen: label A
voor appartementen: label B
Stap 1/12045
voor woningen: label A
voor appartementen: label A
Schema van het langetermijnpad voor eengezinswoningen
```

### flemish-residential-renovation-obligation p-b72bf2cd0ac65920ce121f8f (context by lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9)

```text
Schema van het langetermijnpad voor appartementen
Nieuwe energienorm vanaf 2030
Naast de renovatieverplichting voor nieuwe eigenaars geldt vanaf 1 januari 2030 de nieuwe energienorm. Dat is een nieuw onderdeel van de minimale woningkwaliteitsnormen. Woningen die verhuurd worden moeten vanaf dan een minimaal EPC-label halen, dat geleidelijk aan verstrengt.
Financiële steun
Er zijn heel wat maatregelen om financieel te steunen bij de renovatie van uw woning:
Premies en fiscale steun voor energetische renovaties
Premies en fiscale steun voor energetische renovatiesPremies en fiscale steun voor energetische renovaties
Mijn VerbouwPremie, EPC-labelpremie,...
Vermindering van de onroerende voorheffing, btw-tarief van 6%,...
Lenen voor een woning
Lenen voor een woningLenen voor een woning
Mijn VerbouwLening, Renovatiekrediet met rentesubsidie
Sociale en goedkope leningen
Een EPC laten opstellen
Een energiedeskundige type A kan een label berekenen en een EPC opmaken. Zoek een energiedeskundige in uw buurt, via de energiekaart.
In afwachting kunt u zelf testen hoe goed uw woning scoort, via de online toepassing ‘Test uw EPC’.
Waar kan ik mijn nieuw EPC indienen en melden dat ik voldoe aan de renovatieverplichting?
Het is niet nodig om dit EPC expliciet aan te melden. Wanneer een energiedeskundige het nieuwe EPC indient, komt dit EPC automatisch terecht in de energieprestatiedatabank van het Vlaams Energie- en Klimaatagentschap (VEKA), waar VEKA dit EPC kan raadplegen.
In welk geval geldt de renovatieverplichting?
Overdrachten waarvoor de renovatieverplichting WEL/NIET geldt
```

### flemish-energy-decree-2010 p-dcd8987b16a1590b828e8b33 (context by lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9)

```text
De minister bepaalt per type niet-residentieel gebouw en per type niet-residentiële gebouweenheid de datum vanaf wanneer een energieprestatiecertificaat beschikbaar dient te zijn om te voldoen aan de verplichtingen, vermeld in artikel 9.2.8 en 9.2.9.
```

### flemish-energy-decree-2010 p-59037c7db77b41b2e0fd59ba (cited by lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9)

```text
De verplichtingen, vermeld in artikel 9.3.4, worden opgelegd aan respectievelijk de eigenaar, de opstalhouder of de erfpachter. Als er verschillende eigenaars, opstalhouders of erfpachters zijn, rust de voormelde verplichting op elk van hen.
```

### flemish-energy-decree-2010 p-f10201bb899e21e460807169 (context by lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9)

```text
Berekeningswijze onrendabele top voor warmtekrachtkoppeling voor projecten met startdatum vanaf 1 januari 2013 die vallen in de representatieve projectcategorieën
```

### flemish-energy-decree-2010 p-a3e79ad7243c52a2bbc1ad26 (cited by lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9)

```text
In geval een gebouw of gebouweenheid dat valt onder de verplichtingen, vermeld in afdeling I of afdeling II, binnen de zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht van bestemming wijzigt, gelden in afwijking van artikel 9.3.1 en 9.3.4 de volgende minimale energieprestatieniveaus:
1° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een niet-residentieel gebouw of niet-residentiële gebouweenheid en ondergaat een bestemmingswijziging tot een eengezinswoning of collectief woongebouw: de minimale energieprestatieniveaus, vermeld in artikel 9.3.4 en artikel 9.3.5, die voor eengezinswoningen en collectieve woongebouwen van toepassing waren op datum van het verlijden van de authentieke akte;
2° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een niet-residentieel gebouw of niet-residentiële gebouweenheid en ondergaat een bestemmingswijziging tot een appartement: de minimale energieprestatieniveaus, vermeld in artikel 9.3.4 en artikel 9.3.5, die voor appartementen van toepassing waren op datum van het verlijden van de authentieke akte;
3° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een appartement en ondergaat een bestemmingswijziging tot een klein niet-residentieel gebouw of gebouweenheid: de minimale energieprestatieniveaus, vermeld in artikel 9.3.1 en artikel 9.3.2, die voor kleine niet-residentiële gebouwen of gebouweenheden van toepassing waren op datum van het verlijden van de authentieke akte;
4° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een eengezinswoning of collectief woongebouw en ondergaat een bestemmingswijziging tot een klein niet-residentieel gebouw of gebouweenheid: de minimale energieprestatieniveaus, vermeld in artikel 9.3.1 en artikel 9.3.2, die voor kleine niet-residentiële gebouwen of gebouweenheden van toepassing waren op datum van het verlijden van de authentieke akte;
5° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een appartement en ondergaat een bestemmingswijziging tot een groot niet-residentieel gebouw of gebouweenheid: de minimale energieprestatieniveaus, vermeld in artikel 9.3.1 en artikel 9.3.2, die voor grote niet-residentiële gebouwen of gebouweenheden van toepassing waren op datum van het verlijden van de authentieke akte;
6° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een eengezinswoning of collectief woongebouw en ondergaat een bestemmingswijziging tot een groot niet-residentieel gebouw of gebouweenheid: de minimale energieprestatieniveaus, vermeld in artikel 9.3.1 en artikel 9.3.2, die voor grote niet-residentiële gebouwen of gebouweenheden van toepassing waren op datum van het verlijden van de authentieke akte;
7° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een eengezinswoning of collectief woongebouw en ondergaat een bestemmingswijziging tot een appartement: de minimale energieprestatieniveaus, vermeld in artikel 9.3.4 en artikel 9.3.5, die voor appartementen van toepassing waren op datum van het verlijden van de authentieke akte;
8° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een appartement en ondergaat een bestemmingswijziging tot een eengezinswoning of collectief woongebouw: de minimale energieprestatieniveaus, vermeld in artikel 9.3.4 en artikel 9.3.5, die voor eengezinswoningen of collectieve woongebouwen van toepassing waren op datum van het verlijden van de authentieke akte;
9° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een klein niet-residentieel gebouw of gebouweenheid en ondergaat een wijziging tot een groot niet-residentieel gebouw of gebouweenheid: de minimale energieprestatieniveaus, vermeld in artikel 9.3.1 en artikel 9.3.2, die voor grote niet-residentiële gebouwen of gebouweenheden van toepassing waren op datum van het verlijden van de authentieke akte;
10° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een groot niet-residentieel gebouw of gebouweenheid en ondergaat een wijziging tot een kleine niet-residentieel gebouw of gebouweenheid: de minimale energieprestatieniveaus, vermeld in artikel 9.3.1 en artikel 9.3.2, die voor kleine niet-residentiële gebouwen of gebouweenheden van toepassing waren op datum van het verlijden van de authentieke akte;
11° het residentiële gebouw of de residentiële gebouweenheid, of het niet-residentiële gebouw of de niet-residentiële gebouweenheid ondergaat een bestemmingswijziging tot een industrieel gebouw of een gebouw van een landbouwgebouw dat niet voor bewoning bestemd is: geen minimaal energieprestatieniveau.
De gebouwen en gebouweenheden, vermeld in het eerste lid, 1° tot 10°, beschikken binnen zes jaar vanaf de datum van de authentieke akte over een nieuw energieprestatiecertificaat dat betrekking heeft op de nieuwe bestemming van het gebouw of gebouweenheid, en dat slaat op het hele gebouw of gebouweenheid.
```

### flemish-energy-decree-2010 p-cb4d0d876dfbd7e6d42cfe18 (context by lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9)

```text
De eisen, vermeld in artikel 11.1/1.2 van het Energiedecreet van 8 mei 2009, zijn niet van toepassing op gebouwen die beschikken over maar één van de volgende drie installaties:
1° ruimteverwarming;
2° ruimtekoeling;
3° ventilatie.
Het nominaal vermogen van een verwarmings- of koelinstallatie, vermeld in artikel 11.1/1.2 van het Energiedecreet van 8 mei 2009, wordt bepaald als de som van nominale thermische vermogens van de opwekkers die hydraulisch of koeltechnisch verbonden zijn. De minister legt de berekeningswijze van het nominaal vermogen vast.
De verplichtingen zoals vermeld in artikel 11.1/1.2 van het Energiedecreet van 8 mei 2009 worden opgelegd aan respectievelijk de eigenaar of de houder van het zakelijk recht van de verwarmingssystemen, gecombineerde ruimteverwarmings- en ventilatiesystemen, airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen. Behoudens tegenbewijs wordt de eigenaar of de houder van het zakelijk recht van het gebouw, geacht de eigenaar van de systemen te zijn.
De minister kan vereisten bepalen waaraan een systeem voor gebouwautomatisering en –controle moet voldoen.
```

### flemish-energy-decree-2010-codex-2027-01-07 p-6f79db36c11c7a696c8c14ea (context by lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9)

```text
[Afdeling III. Renovatieverplichting bij bestemmingswijziging van residentiële gebouwen of gebouweenheden en niet-residentiële gebouwen of gebouweenheden (ing. BVR 8 juli 2022, art. 58, I: 1 september 2022)] (... - ...)
```

### flemish-energy-decree-2010-codex-2027-01-07 p-8bae090a35dc943258bc7743 (cited by lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9)

```text
Artikel 9.3.7. ( 01/09/2026 - ... )
In geval een gebouw of gebouweenheid dat valt onder de verplichtingen, vermeld in afdeling I of afdeling II, binnen de zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht van bestemming wijzigt, gelden in afwijking van artikel 9.3.1 en 9.3.4 de volgende minimale energieprestatieniveaus:
1° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een niet-residentieel gebouw of niet-residentiële gebouweenheid en ondergaat een bestemmingswijziging tot een eengezinswoning of collectief woongebouw: de minimale energieprestatieniveaus, vermeld in artikel 9.3.4 en artikel 9.3.5, die voor eengezinswoningen en collectieve woongebouwen van toepassing waren op datum van het verlijden van de authentieke akte;
2° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een niet-residentieel gebouw of niet-residentiële gebouweenheid en ondergaat een bestemmingswijziging tot een appartement: de minimale energieprestatieniveaus, vermeld in artikel 9.3.4 en artikel 9.3.5, die voor appartementen van toepassing waren op datum van het verlijden van de authentieke akte;
3° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een appartement en ondergaat een bestemmingswijziging tot een klein niet-residentieel gebouw of gebouweenheid: de minimale energieprestatieniveaus, vermeld in artikel 9.3.1 en artikel 9.3.2, die voor kleine niet-residentiële gebouwen of gebouweenheden van toepassing waren op datum van het verlijden van de authentieke akte;
4° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een eengezinswoning of collectief woongebouw en ondergaat een bestemmingswijziging tot een klein niet-residentieel gebouw of gebouweenheid: de minimale energieprestatieniveaus, vermeld in artikel 9.3.1 en artikel 9.3.2, die voor kleine niet-residentiële gebouwen of gebouweenheden van toepassing waren op datum van het verlijden van de authentieke akte;
5° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een appartement en ondergaat een bestemmingswijziging tot een groot niet-residentieel gebouw of gebouweenheid: de minimale energieprestatieniveaus, vermeld in artikel 9.3.1 en artikel 9.3.2, die voor grote niet-residentiële gebouwen of gebouweenheden van toepassing waren op datum van het verlijden van de authentieke akte;
6° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een eengezinswoning of collectief woongebouw en ondergaat een bestemmingswijziging tot een groot niet-residentieel gebouw of gebouweenheid: de minimale energieprestatieniveaus, vermeld in artikel 9.3.1 en artikel 9.3.2, die voor grote niet-residentiële gebouwen of gebouweenheden van toepassing waren op datum van het verlijden van de authentieke akte;
7° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een eengezinswoning of collectief woongebouw en ondergaat een bestemmingswijziging tot een appartement: de minimale energieprestatieniveaus, vermeld in artikel 9.3.4 en artikel 9.3.5, die voor appartementen van toepassing waren op datum van het verlijden van de authentieke akte;
8° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een appartement en ondergaat een bestemmingswijziging tot een eengezinswoning of collectief woongebouw: de minimale energieprestatieniveaus, vermeld in artikel 9.3.4 en artikel 9.3.5, die voor eengezinswoningen of collectieve woongebouwen van toepassing waren op datum van het verlijden van de authentieke akte;
9° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een klein niet-residentieel gebouw of gebouweenheid en ondergaat een wijziging tot een groot niet-residentieel gebouw of gebouweenheid: de minimale energieprestatieniveaus, vermeld in artikel 9.3.1 en artikel 9.3.2, die voor grote niet-residentiële gebouwen of gebouweenheden van toepassing waren op datum van het verlijden van de authentieke akte;
10° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een groot niet-residentieel gebouw of gebouweenheid en ondergaat een wijziging tot een kleine niet-residentieel gebouw of gebouweenheid: de minimale energieprestatieniveaus, vermeld in artikel 9.3.1 en artikel 9.3.2, die voor kleine niet-residentiële gebouwen of gebouweenheden van toepassing waren op datum van het verlijden van de authentieke akte;
11° het residentiële gebouw of de residentiële gebouweenheid, of het niet-residentiële gebouw of de niet-residentiële gebouweenheid ondergaat een bestemmingswijziging tot een industrieel gebouw of een gebouw van een landbouwgebouw dat niet voor bewoning bestemd is: geen minimaal energieprestatieniveau.
De gebouwen en gebouweenheden, vermeld in het eerste lid, 1° tot 10°, beschikken binnen zes jaar vanaf de datum van de authentieke akte over een nieuw energieprestatiecertificaat dat betrekking heeft op de nieuwe bestemming van het gebouw of gebouweenheid, en dat slaat op het hele gebouw of gebouweenheid.
```

### flemish-energy-decree-2010-codex-2027-01-07 p-a69bdaebba6ef48e2f39dffd (context by lk-523a2ad6-1731-41e2-948e-f9fa9f3266a9)

```text
HOOFDSTUK IV. Gebouwautomatisering en -controlesystemen (08/01/2026 - ...)
```

### flemish-vlarem-ii-1995 p-5ef0f9cb87f2c7ba81c400bb (context by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
18. Kaliumnitraat (1 250/5 000)
Dit is van toepassing op samengestelde meststoffen op basis van kaliumnitraat (in kristalvorm) die dezelfde gevaarlijke eigenschappen als zuiver kaliumnitraat hebben.
19. Opgewaardeerd biogas
Voor de toepassing van deze bijlage kan opgewaardeerd biogas worden ingedeeld onder rubriek 18 van deel 2 van bijlage 6 als het verwerkt is in overeenstemming met de toepasselijke normen voor gezuiverd en opgewaardeerd biogas, waardoor een kwaliteit gewaarborgd is die overeenkomt met die van aardgas, met inbegrip van de hoeveelheid methaan, en het ten hoogste 1% zuurstof bevat.
20. Polychloordibenzofuranen en polychloordibenzodioxinen
De hoeveelheden polychloordibenzofuranen en polychloordibenzodioxinen worden berekend aan de hand van de volgende wegingsfactoren:
WHO 2005 Toxic Equivalency Factors
2,3,7,8-TCDD | 1 | 2,3,7,8-TCDF | 0,1
1,2,3,7,8-PeCDD | 1 | 2,3,4,7,8-PeCDF | 0,3
| | 1,2,3, 7,8-PeCDF | 0,03
1,2,3,4,7,8-HxCDD | 0,1
1,2,3,6,7,8-HxCDD | 0,1 | 1,2,3,4,7,8-HxCDF | 0,1
1,2,3,7,8,9-HxCDD | 0,1 | 1,2,3,7,8,9-HxCDF | 0,1
| | 1,2,3,6,7,8-HxCDF | 0,1
1,2,3,4,6,7,8-HpCDD | 0,01 | 2,3,4,6,7,8-HxCDF | 0,1
OCDD | 0,0003 | 1,2,3,4,6,7,8-HpCDF | 0,01
| | 1,2,3,4, 7,8,9-HpCDF | 0,01
| | OCDF | 0,0003
(T=tetra, P=penta, Hx=hexa, Hp=hepta, O=octa)
21. Als deze gevaarlijke stof ook onder categorie P5a ontvlambare vloeistoffen of P5b ontvlambare vloeistoffen valt, geldt voor de toepassing van deze bijlage de laagste drempelwaarde.
```

### flemish-vlarem-ii-1995 p-5ef7d08ee68abe7d7e244711 (cited by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
BIJLAGE 5.2.1.7. (vanaf 2019-10-01)
Bijlage 5.2.1.7. Lijst van afvalstoffen die ter voorkoming van hemelwaterverontreiniging overdekt worden opgeslagen
1° niet-uitgelekte ongereinigde verpakkingen of vaten, met uitzondering van gebaald PMD/P+MD of gesloten PMD/P+MD-zakken in een container
2° metaaldraaisels
3° afgedankte transformatoren en condensatoren
4° afgedankte elektrische en elektronische apparatuur
5° afgedankte elektromotoren zonder gesloten behuizing
6° afgedankte oliedrukkabels
7° afgedankte gepantserde papier-loodkabels
8° afgedankte papiergeïsoleerde grondkabels
9° afgedankte batterijen en accu’s
10° afgedankte inktpatronen en tonerpoeder
11° afgedankte oliefilters, oliehoudende poetsdoeken, gebruikt absorptiemateriaal
12° afgedankte schokdempers
BIJLAGE 5.3.2. 1 (vanaf 2019-10-01)
1. Aardappelverwerking (inrichtingen, vermeld in rubriek 45.13.a en 45.13.b van de indelingslijst):
a) lozing in oppervlaktewater:
parameters in mg/l, tenzij het anders vermeld is | van toepassing tot en met 30 juni 2021 | van toepassing vanaf 1 juli 2021(*)
ondergrens pH pH-eenheid | 6,5 | 6,5
bovengrens pH pH-eenheid | 9,0 | 9,0
```

### flemish-vlarem-ii-1995 p-f6b6cfb847d5c7632289f520 (context by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
temperatuur ° C | 30,0 | 30,0
afmeting zwevende deeltjes mm | 2,0 | 1,5
zwevende stoffen | 60,0 | 60,0
bezinkbare stoffen ml/l | 1,50 | 1,50
perchloorethyleenextraheerbare apolaire stoffen | 5,0 | 5,0
som van anionische, niet-ionogene en kationische oppervlakteactieve stoffen | 3,0 | 3,0
olie en vet | n.v.w.b. | n.v.w.b.
BZV mg O2/l | 25,0 | 25,0
som (chloorprofam, profam, thiabenzadol) | 0,50 | 0,50
CZV mg O2/l | 200,0 | 100,0 tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit met een maximum van 125,0 (**)
Kjeldahlstikstof mg N/l | 20,0
ammonium mg N/l | 5,0
totaal stikstof | | 15,0 tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit met een maximum van 20,0 (***)
sulfiet | 1,0 | 1,0
totaal fosfor | | 1) Diepvries- en chipsbedrijven: 5,0 met een jaargemiddelde van 2,5 (****) 2) Verwerkers van verse aardappelbedrijven: 5,0
chloride | | v.g.t.g.
(*) Op de datum van de inwerkingtreding van deze voorwaarden hebben ze voorrang op de bijzondere milieuvoorwaarden die dezelfde problematiek regelen. In afwijking daarvan blijven de strengere bijzondere milieuvoorwaarden uit de vergunning die op die datum loopt, verder gelden.
(**) Conform BBT is de maximale lozingsnorm 100,0 mg/l voor diepvries- en chipsbedrijven, maar die norm kan hoger liggen voor verwerkers van verse aardappelproducten, met een maximum van 125,0 mg/l.
(***) Conform BBT is de maximale lozingsnorm 15,0 mg/l voor verwerkers van verse aardappelproducten, maar die norm kan hoger liggen voor diepvries- en chipsbedrijven, met een maximum van 20,0 mg/l.
(****) jaargemiddelde = het voortschrijdende rekenkundig gemiddelde van de beschikbare analyseresultaten van de voorafgaande twaalf maanden. De analyseresultaten zijn de resultaten van de 24 monsters van het verplichte zelfcontroleprogramma.
```

### flemish-vlarem-ii-1995 p-932f3fe31ae03908c22a466d (context by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
§ 5. Verontreinigd hemelwater moet worden opgevangen en behandeld zoals het overige afvalwater van de inrichting.
Behalve in geval van andersluidende bepalingen als vermeld in dit hoofdstuk, voorzien inrichtingen voor de opslag van afvalstoffen, vermeld in rubriek 2.1.1, 2.1.2, 2.2.1 en 2.2.2 van de indelingslijst, met uitzondering van inrichtingen voor de opslag van inerte afvalstoffen en niet-teerhoudend asfalt, de niet-overdekte buitenopslag van afvalstoffen minimaal van een slibvang en een KWS-afscheider voor de behandeling van het verontreinigd hemelwater, afkomstig van deze opslagplaats tenzij het afvalwater al gezuiverd wordt via een eigen waterzuiveringsinstallatie. De koolwaterstofafscheider werkt en wordt onderhouden conform afdeling 4.2.3bis.
Voor de lozing van verontreinigd hemelwater dat afkomstig is van de inrichtingen, vermeld in het tweede lid, waarvan de niet-overdekte buitenopslag van de afvalstoffen, met uitzondering van de opslag van de inerte afvalstoffen en niet-teerhoudend asfalt, een opslagcapaciteit van meer dan 4000 ton betreft, zijn, behalve als dat anders is bepaald in de vergunning, de sectorale normen, vermeld in bijlage 5.3.2, 48°, van toepassing. De opslagcapaciteit van de inrichting wordt bepaald overeenkomstig de vergunning en bij ontstentenis overeenkomstig het goedgekeurde werkplan.
Voor de lozing van verontreinigd hemelwater dat afkomstig is van de inrichtingen, vermeld in het tweede lid, waarvan de niet-overdekte buitenopslag van de afvalstoffen, met uitzondering van de opslag van de inerte afvalstoffen en niet-teerhoudend asfalt, een opslagcapaciteit van 4000 ton of minder betreft, moet er voldaan worden aan de nodige preventieve maatregelen.
Voor ingedeelde inrichtingen of activiteiten die voor 26 september 2022 vergund zijn, gelden de verplichtingen, vermeld in het tweede lid, vanaf 26 september 2023.
```

### flemish-vlarem-ii-1995 p-f29cdfa6390b49635705acd0 (cited by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
§6. Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of tenzij het afvalwater gezuiverd wordt via een eigen waterzuiveringsinstallatie worden de afvalstoffen in de lijst, vermeld in bijlage 5.2.1.7, die bij dit besluit is gevoegd, overdekt opgeslagen. De minister kan bijlage 5.2.1.7 aanvullen of wijzigen.
Voor inrichtingen die voor 1 oktober 2019 vergund zijn, gelden de verplichtingen, vermeld in het eerste lid, vanaf 1 oktober 2022.
```

### flemish-vlarem-ii-1995 p-6148294db56429603348ce44 (context by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
ART. 5.2.2.1.1. (vanaf 2022-11-26)
```

### flemish-vlarem-ii-1995 p-d57f2bcad2753e59ab08f457 (context by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
§ 2. De voorschriften van dit hoofdstuk gelden onverminderd de bepalingen van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen en zijn uitvoeringsbesluiten.
```

### flemish-vlarem-ii-1995 p-516a3862efc1c268a557b9e6 (cited by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
§ 3. De volgende voorwaarden inzake de aanvaarding van afvalstoffen, het werkplan en inrichting en infrastructuur gelden niet voor de opslag van afvalstoffen - in functie van de regelmatige afvoer ervan - in de inrichting waar de afvalstoffen worden geproduceerd.
```

### flemish-vlarem-ii-1995 p-2f3a8665f4e0fdefa9d18311 (context by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
§ 4. De hierna volgende algemene uitbatingsvoorwaarden worden, naargelang het type inrichting, aangevuld door de voorwaarden, opgenomen onder de afdelingen 5.2.2. (inrichtingen voor het opslaan en behandelen van afvalstoffen), 5.2.3. (verbrandingsinrichtingen voor afvalstoffen), 5.2.4. (stortplaatsen voor afvalstoffen in of op de bodem) en 5.2.5. (mono-stortplaatsen voor baggerspecie afkomstig uit de oppervlaktewateren behorende tot het openbaar hydrografisch net).
```

### flemish-vlarem-ii-1995 p-35ade0d11276f3da02893ce9 (context by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
ART. 5.2.1.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-577faf214a349a9bf2fde6ea (cited by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-a6f6c27e7fe7fd740188e995 (context by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
§5. Dierlijke bijproducten die worden beschouwd als afvalstoffen als vermeld in het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, worden verzameld, behandeld en afgevoerd overeenkomstig de voorschriften van verordening dierlijke bijproducten en haar uitvoerende verordening (EU) nr. 142/2011.
```

### flemish-vlarem-ii-1995 p-5df3a91da09e0d979d427f31 (cited by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
§ 6. Deze afdeling is niet van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.2, h), 2.3.2, f) en 2.3.3, b), van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-829ca3649e674234ee115dee (context by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
ART. 5.2.2.3ter.1. (vanaf 2014-10-04)
Deze subafdeling is van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.3, e), 2.2.3, f), 2.3.3,a) en 2.3.7,d) van de indelingslijst.
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-d962927103e28698ba772ae8 (context by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
| e) | | 4° | | | | | meer dan 1 ton asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | | | | | | 1 | O,T | N | | B
2.2.2. | opslag en mechanische behandeling van: Mechanisch behandelen is het behandelen van de afvalstoffen met werktuigen, zonder de chemische eigenschappen van de afvalstoffen te veranderen. Het is onder meer het breken, demonteren, hakselen, klieven, knippen, kuisen, persen, pletten, scheiden, shredderen, snijbranden, stralen, wassen, zagen, zeven. Het persen van papier, karton, textiel, kunststoffen, rubber en metaal in een perscontainer op de plaats van inzameling (containerpark) van die afvalstoffen wordt in deze context niet beschouwd als een behandeling van afvalstoffen.
2.2.2. | a) | | inerte afvalstoffen, met een opslagcapaciteit van:
2.2.2. | a) | | 1° | | | | | maximaal 1000 m3 | | | | | | 2 | O,T | | | A
2.2.2. | a) | | 2° | | | | | meer dan 1000 m3 | | | | | | 1 | O,T | B | M2 | A
2.2.2. | b) | | niet-gevaarlijke afvalstoffen uit 2.2.1.c, met een opslagcapaciteit van:
2.2.2. | b) | | 1° | | | | | maximaal 100 ton | | | | | | 2 | O,T | | | A
2.2.2. | b) | | 2° | | | | | meer dan 100 ton | | | | | | 1 | O,T | B | M2 | B
2.2.2. | c) | | niet-gevaarlijk schroot, met een opslagcapaciteit van:
2.2.2. | c) | | 1° | | | | | maximaal 10 ton | | | | | | 3 | | | | O
2.2.2. | c) | | 2° | | | | | meer dan 10 ton tot en met 100 ton | | | | | | 2 | O,T | | | A
2.2.2. | c) | | 3° | | | | | meer dan 100 ton tot en met 500 ton | | | | | | 2 | O,T | B | | B
2.2.2. | | | 4° | | | | | meer dan 500 ton | | | | | | 1 | O,T | B | M2 | B
2.2.2. | d) | | voertuigwrakken met een opslagcapaciteit van:
2.2.2. | d) | | | | | | | uitzonderingen:
2.2.2. | d) | | | | | | | 1° | | | | | ...
2.2.2. | d) | | | | | | | 2° | | | | | In afwijking van de algemeen geldende uitzondering, vermeld in rubriekstitel 2, is het demonteren, klieven, knippen, persen of zagen van voertuigwrakken op de plaats van de productie ingedeeld in deze rubriek 2.2.2.d).
2.2.2. | d) | | 1° | | | | | a)maximaal 25 ton voertuigwrakken die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten "(afgedankte voertuigen die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten, zijn alleen afkomstig van erkende centra voor depollutie, ontmanteling en vernietiging van afgedankte voertuigen); | | | | | | 3 | | | | O
2.2.2. | d) | | 1° | | | | | b) maximaal 5 ton voertuigwrakken of afgedankte voertuigen die wel nog vloeistoffen of andere gevaarlijke onderdelen kunnen bevatten. | | | | | | 3 | | | | O
2.2.2. | d) | | 2° | | | | | a) meer dan 25 ton tot maximaal 100 ton voertuigwrakken die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten "(afgedankte voertuigen die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten, zijn alleen afkomstig van erkende centra voor depollutie, ontmanteling en vernietiging van afgedankte voertuigen); | | | | | | 2 | O,T | | | A
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-c9e0fb7c6da089eb59498de1 (cited by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
2.2.2. | d) | | 2° | | | | | b) meer dan 5 ton tot maximaal 100 ton voertuigwrakken die wel nog vloeistoffen of andere gevaarlijke onderdelen kunnen bevatten. | | | | | | 2 | O,T | | | A
2.2.2. | d) | | 3° | | | | | meer dan 100 ton voertuigwrakken die al dan niet vloeistoffen of andere gevaarlijke onderdelen bevatten (afgedankte voertuigen die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten zijn alleen afkomstig van erkende centra voor depollutie, demontage en vernietiging van afgedankte voertuigen. | | | | | | 1 | O,T | B | M2 | B
2.2.2. | e) | | scheepssloperijen en andere sloperijen dan de sloperijen, vermeld in c) en d) | | | | | | | | | | | 1 | O,T | B | M2 | B
2.2.2. | f) | | andere niet-gevaarlijke afvalstoffen met een opslagcapaciteit van:
2.2.2. | f) | | 1° | | | | | maximaal 100 ton | | | | | | 2 | O,T | | | A
2.2.2. | f) | | 2° | | | | | meer dan 100 ton | | | | | | 1 | O,T | B | M2 | A
2.2.2. | g) | | andere gevaarlijke afvalstoffen, met een opslagcapaciteit van:
2.2.2. | g) | | 1° | | | | | maximaal 1 ton | | | | | | 2 | O,T
2.2.2. | g) | | 2° | | | | | meer dan 1 ton | | | | | | 1 | O,T | A | M2 | B
| h) | | afvalstoffen, afkomstig van één specifiek bouw- en sloopwerf of wegenwerk, waarbij minstens 50% van de stoffen na behandeling nuttig wordt aangewend op de plaats van het ontstaan ervan, waarbij de inrichting niet langer dan één jaar in exploitatie zal zijn en waarbij de inrichting zich op maximaal 1000 m van het wegenwerk bevindt of ter plaatse (op het perceel zelf of op een aangrenzend perceel) van de bouw- en sloopwerf | | | | | | | | | | | 3
2.2.3. | opslag en biologische behandeling van: plantaardig materiaal dat vrijkomt bij een particulier of op een boerderij en dat wordt gecomposteerd bij respectievelijk die particulier of op die boerderij, is geen afvalstof als de geproduceerde compost uitsluitend bestemd is voor gebruik op de eigen percelen
2.2.3. | a) | | compostering van uitsluitend groenafval met:
2.2.3. | a) | | 1° | | | | | opslag- of composteerruimte van maximaal 25 m³ | | | | | | 3
2.2.3. | a) | | 2° | | | | | opslag- of composteerruimte van meer dan 25 m³ tot en met 2000 m³ | | | | | | 2 | O,T | N
2.2.3. | a) | | 3° | | | | | opslag- of composteerruimte van meer dan 2000 m³ | | | | | | 1 | G,M,O,T | B | M2
2.2.3. | b) | | compostering van groente-, fruit- en tuinafval (gft-afval) met:
2.2.3. | b) | | 1° | | | | | opslag- of composteerruimte, inclusief wijkcompostering, compostpaviljoen en dergelijke, van maximaal 25 m³ | | | | | | 3
2.2.3. | b) | | 2° | | | | | opslag- of composteerruimte van meer dan 25 m³ tot en met 2000 m³ | | | | | | 2 | M,O,T | N
2.2.3. | b) | | 3° | | | | | opslag- of composteerruimte van meer dan 2000 m³ | | | | | | 1 | G,M,O,T | B | M2
2.2.3. | c) | | compostering van organisch-biologische bedrijfsafvalstoffen:
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-a2813122220ef653add589ed (context by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
2.2.3. | c) | | 1° | | | | | opslag- of composteerruimte van maximaal 25 m³ met uitsluitend bedrijfseigen uitgangsmateriaal | | | | | | 3
2.2.3. | c) | | 2° | | | | | andere opslag- of composteerruimte dan de opslag- en composteerruimte, vermeld in 1°, van maximaal 2000 m³ | | | | | | 2 | M,O,T | N
2.2.3. | | | 3° | | | | | opslag- of composteerruimte van meer dan 2000 m³ | | | | | | 1 | G,M,O,T | B | M2
2.2.3. | d) | | opslag en voorbehandeling van maaisel in afwachting van een nuttige toepassing met een opslagcapaciteit:
2.2.3. | d) | | 1° | | | | | tot en met 1000 m³ | | | | | | 3
2.2.3. | d) | | 2° | | | | | meer dan 1000 m³ | | | | | | 2 | O,T
2.2.3. | e) | | vergistingsinstallatie van niet-gevaarlijke afvalstoffen met een inhoudscapaciteit van:
2.2.3. | | | 1° | | | | | | maximaal 25 m3 | | | | | 2 | G,M,O,T, | B
2.2.3. | | | 2° | | | | | | meer dan 25 m3 | | | | | 1 | G,M,O,T | B | M2
2.2.3. | f) | | andere biologische behandelingsinstallaties van niet-gevaarlijke afvalstoffen met een inhoudscapaciteit van:
2.2.3. | | | 1° | | | | maximaal 25 m3 | | | | | | | 2 | G,M,O,T | B
2.2.3. | | | 2° | | | | meer dan 25 m3 | | | | | | | 1 | G,M,O,T | B | M2
2.2.3. | g) | | biologische behandeling van gevaarlijke afvalstoffen | | | | | | | | | | | 1 | G,M,O,T | A | M2 | A
2.2.4. | Dierlijke bijproducten worden beschouwd als afvalstoffen zoals vermeld in het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen. Voor de toepassing van deze rubriek gelden de bepalingen conform de verordening dierlijke bijproducten en de uitvoerende verordening (EU) nr. 142/2011. Voor andere dierlijke bijproducten dan afvalstoffen: zie inzonderheid rubriek 45.18. Het composteren en vergisten van dierlijk afval valt onder de toepassing van rubriek 2.2.3. De verwijdering van krengen van gezelschapsdieren door begraving valt onder de toepassing van rubriek 2.3.12. De verwijdering van dierlijk afval door verbranding valt onder de toepassing van rubriek 2.3.4. De destructie of verwerking van kadavers of dierlijk afval met een verwerkingscapaciteit van meer dan 10 ton per dag valt onder de toepassing van rubriek 2.4.7. De bewerking en verwerking van dierlijke mest vallen onder de toepassing van de rubriek 28.3.
2.2.4. | 1° | | op- en overslag van dierlijke bijproducten | | | | | | | | | | | 2 | G,O,T | N | | A
2.2.4. | 2° | | opslag en activiteiten van:
2.2.4. | | | a) | | | categorie 3-materiaal | | | | | | | | 2 | G,O,T | N | | A
2.2.4. | | | b) | | | categorie 2-materiaal | | | | | | | | 1 | G,M,O,T | B | M2 | A
2.2.4. | | | c) | | | categorie 1-materiaal | | | | | | | | 1 | G,M,O,T | A | M2 | A
2.2.5. | opslag en fysisch-chemische behandeling, al of niet in combinatie met een mechanische behandeling, van: Fysisch-chemisch behandelen van afvalstoffen is de chemische eigenschappen, de chemische samenstelling of de aggregatietoestand van de afvalstoffen wijzigen, onder meer het decanteren, distilleren, extraheren, mengen, neerslaan, neutraliseren, ontwateren, oxideren, raffineren, reduceren, regenereren, smelten, solidifiëren. Er kan overlapping zijn met rubriek 2.3.2. uitzondering: Het afscheiden van vuil en van verontreinigende stoffen uit water, rioolwater of afvalwater door middel van vuilroosters, roostergoedpers, zandvangers, vetvangers, voorbezinktanks, beluchtingsbassins,nabezinktanks, voorindikkers, na-indikkers, centrifugeren of persen, en andere procesmatige onderdelen van afvalwaterzuiveringsinstallaties als vermeld in rubriek 3.6, en van drinkwaterzuiveringsinstallaties betreft geen inrichting voor de verwerking van afvalstoffen en is dus niet ingedeeld onder deze rubriek 2.
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-c2125e48bb401ff99aa677e3 (context by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
2.2.6. | opslag en inwendige reiniging van lege (op hun ladingsresten na) recipiënten waarin stoffen zijn opgeslagen, die getransporteerd worden over de weg, het spoor of het water, en die als afvalstoffen zijn gerangschikt bij de:
2.2.6. | a) | | inerte afvalstoffen | | | | | | | | | | | 2 | O,T | | | A
2.2.6. | b) | | niet-gevaarlijke biologische afvalstoffen | | | | | | | | | | | 2 | O,T | | | A
2.2.6. | c) | | andere niet-gevaarlijke afvalstoffen | | | | | | | | | | | 1 | M,O,T | A | M2 | B
2.2.6. | d) | | gevaarlijke afvalstoffen | | | | | | | | | | | 1 | M,O,T | A | M2 | B
2.2.6. | Recipiënten zijn verpakkingen, containers, laadkisten voor vervoer, vaten, tanks, tankwagens, bulkwagens, spoorwagons en scheepsruimen, exclusief kratten en rolcontainers voor niet-gevaarlijke afvalstoffen, huisvuilwagens en veegmachines.
2.2.6. | uitzondering: het wassen - bij de vuller of gebruiker - van recipiënten die bestemd en ontworpen zijn om binnen hun levensduur een aantal omlopen te maken, dat wil zeggen die opnieuw gevuld of gebruikt worden voor hetzelfde doel als waarvoor ze zijn ontworpen, is geen inrichting voor de verwerking van afvalstoffen.
2.2.6. | Uitzondering: Reinigen van scheepsruimen, waarbij, voor wat betreft het lozen door schepen van deze eigen waswaters, blijvend, voor zover cumulatief, wordt voldaan aan: 1° de lozingsvoorwaarden voorzien in het verdrag inzake de verzameling, afgifte en inname van afval in de Rijn- en binnenvaart ondertekend te Straatsburg op 9 september 1996 (CDNI-verdrag); 2° de uitzonderingen op de losstandaarden voorzien door de havenkapiteindiensten binnen de Vlaamse havenbesturen.
2.2.7. | […]
2.2.8. | opslag en behandeling van bagger- of ruimingsspecie die niet voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007 Uitzondering : De tijdelijke oeverdeponie bij de ontwatering van bagger- of ruimingsspecie of bij noodruiming die wordt uitgevoerd overeenkomstig de procedure voor tijdelijke oeverdeponie bij de ontwatering van bagger- of ruimingsspecie, respectievelijk de procedure voor tijdelijke oeverdeponie bij noodruiming van bagger- of ruimingsspecie, vermeld in het VLAREBO-besluit van 14 december 2007, is niet vergunningsplichtig en is dus niet ingedeeld in deze rubriek.
2.2.8. | a) | | opslag in afwachting van behandeling | | | | | | | | | | | 3 | | | | A
2.2.8. | b) | | mechanische, fysisch-chemisch of biologische behandeling | | | | | | | | | | | 3 | | | | A
2.2.9. | Ontginning van een stortplaats, voor de valorisatie van gestorte afvalstoffen | | | | | | | | | | | | | 1 | G,O,M | A | M2
2.3. | opslag en verwijdering van afvalstoffen Alle inrichtingen onder 2.3 zijn inrichtingen waarin handelingen gebeuren die leiden tot de vernietiging of de definitieve opslag in of op de bodem van afvalstoffen, met uitzondering van subrubriek 2.3.11. Het verbranden en meeverbranden van afvalstoffen alsook het reinigen van recipiënten door uitbranden zijn ingedeeld onder deze rubriek 2.3, ook als die handeling als een nuttige toepassing (terugwinning van energie of stoffen) wordt beschouwd.
2.3.1. | andere opslag en mechanische behandeling dan de opslag en mechanische behandeling, vermeld in rubriek 2.3.7, van: Mechanisch behandelen is het behandelen van de afvalstoffen met werktuigen, zonder de chemische eigenschappen van de afvalstoffen te veranderen, onder meer het breken, demonteren, hakselen, klieven, knippen, kuisen, persen, pletten, scheiden, shredderen, snijbranden, stralen, wassen, zagen, zeven.
2.3.1. | a) | | niet-gevaarlijke afvalstoffen | | | | | | | | | | | 1 | O,T | B | M2 | A
2.3.1. | b) | | gevaarlijke afvalstoffen | | | | | | | | | | | 1 | O,T | A | M2 | B
2.3.2. | opslag en fysisch-chemische behandeling, al of niet in combinatie met andere mechanische behandeling dan de mechanische behandeling, vermeld in rubriek 2.3.7, van : Fysisch-chemisch behandelen van afvalstoffen is de chemische eigenschappen, de chemische samenstelling of de aggregatietoestand van de afvalstoffen wijzigen, onder meer het decanteren, distilleren, extraheren, mengen, neerslaan, neutraliseren, ontwateren, oxideren, raffineren, regenereren, reduceren, smelten, solidifiëren. Er kan overlapping zijn met rubriek 2.2.5 . Uitzonderingen: Het afscheiden van vuil en van verontreinigende stoffen uit water, rioolwater of afvalwater door middel van vuilroosters, roostergoedpers, zandvangers, vetvangers, voorbezinktanks, beluchtingsbassins, nabezinkstanks, voorindikkers, na-indikkers, centrifugeren of persen, en andere procesmatige onderdelen van afvalwaterzuiveringsinstallaties als vermeld in rubriek 3.6, en van drinkwaterzuiveringsinstallaties, betreft geen inrichting voor de verwerking van afvalstoffen en is dus niet ingedeeld onder deze rubriek 2. De opslag en behandeling van restvloeistoffen, afkomstig van het vullen en het schoonmaken van hand- en rugspuitapparatuur, is niet ingedeeld. opmerking: de behandeling van risicohoudende medische afvalstoffen die in aanmerking komen voor decontaminatie met vochtige hitte, is niet ingedeeld in rubriek 2.3.2, maar in rubriek 2.3.13.
2.3.2. | a) | | niet-gevaarlijke slibs met een opslagcapaciteit van:
2.3.2. | a) | | 1° | | | | | | | | maximaal 25 ton | | | 2 | M,O,T | A | | A
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-2a44b7d484f6d8240892251d (cited by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
2.3.2. | a) | | 2° | | | | | | | | meer dan 25 ton | | | 1 | M,O,T | A | M2 | A
2.3.2. | b) | | gevaarlijke slibs | | | | | | | | | | | 1 | M,O,T | A | M2 | A
2.3.2. | c) | | afgewerkte olie | | | | | | | | | | | 1 | M,O,T | A | M2 | A
2.3.2. | d) | | organische oplosmiddelen | | | | | | | | | | | 1 | M,O,T | A | M2 | B
2.3.2. | e) | | andere niet-gevaarlijke afvalstoffen met een opslagcapaciteit van:
2.3.2. | e) | | 1° | | | | | | | | maximaal 25 ton | | | 2 | O,T | A | | A
2.3.2. | e) | | 2° | | | | | | | | meer dan 25 ton | | | 1 | O,T | A | M2 | A
2.3.2. | f) | | restvloeistoffen, afkomstig van het vullen en het schoonmaken van apparatuur voor de toepassing van gewasbeschermingsmiddelen, met uitzondering van hand- en rugspuitapparatuur, met uitzondering van hand- en rugspuitapparatuur | | | | | | | | | | | 2 | O,T
2.3.2. | g) | | andere gevaarlijke afvalstoffen | | | | | | | | | | | 1 | M,O,T | A | M2 | B
2.3.3. | andere opslag en biologische behandeling dan de opslag en biologische behandeling, vermeld in rubriek 2.3.7, van : Uitzondering: De opslag en behandeling van restvloeistoffen, afkomstig van het vullen en het schoonmaken van hand- en rugspuitapparatuur, is niet ingedeeld.
2.3.3. | a) | | niet-gevaarlijke afvalstoffen met een inhoudscapaciteit van:
2.3.3. | | | 1° | | | | | | | | | maximaal 25 m³ | | 2 | O,T | A
2.3.3. | | | 2° | | | | | | | | | meer dan 25 m³ | | 1 | O,T | A | M2
2.3.3. | b) | | restvloeistoffen, afkomstig van het vullen en het schoonmaken van apparatuur voor de toepassing van gewasbeschermingsmiddelen | | | | | | | | | | | 2 | O,T
2.3.3. | c) | | andere gevaarlijke afvalstoffen | | | | | | | | | | | 1 | O,T | A | M2 | B
2.3.4. | opslag en verbranding of meeverbranding, al dan niet als experiment, met of zonder energiewinning en met of zonder terugwinning van stoffen van:
2.3.4. | uitzondering: De volgende activiteiten zijn niet ingedeeld:
2.3.4. | 1. | | het verbranden van de hierna vermelde stoffen in toestellen, voor de verwarming van woonverblijven en werkplaatsen, in sfeerverwarmers en gelijksoortige toestellen met een nominaal thermisch vermogen van maximaal 300 kW: onbehandeld houtafval met een watergehalte van maximaal 20%, uitgezonderd zaagsel, krullen, schaafsel, stof en spanen
2.3.4. | 2. | | het maken van vuur in openlucht indien nodig bij het beheer van bossen, als beheersmaatregel, als fytosanitaire maatregel of als onderdeel van een wetenschappelijk experiment, in overeenstemming met de bepalingen van het Bosdecreet van 13 juni 1990
2.3.4. | 3. | | het maken van vuur in openlucht in natuurgebieden, als beheermaatregel, als afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is, of als fytosanitaire maatregel
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-345a43da2228d6fe427e06ef (context by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
2.3.4. | 4. | | de verbranding in openlucht van plantaardige afvalstoffen, afkomstig van eigen bedrijfslandbouwkundige werkzaamheden, als afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is, of als dat vanuit fytosanitair oogpunt noodzakelijk is
2.3.4. | 5. | | het verbranden van droog onbehandeld hout bij het maken van een open vuur
2.3.4. | 6. | | het verbranden van droog onbehandeld hout of een vaste fossiele brandstof in een sfeerverwarmer
2.3.4. | 7. | | het verbranden van dierlijke bijproducten die worden beschouwd als afvalstoffen zoals vermeld in het Materialendecreet, in overeenstemming met de bepalingen, vermeld in artikel 7 van het besluit van de Vlaamse Regering van 21 juni 2013 betreffende dierlijke bijproducten en afgewerkte producten
2.3.4. | 8. | | het verbranden van droog onbehandeld hout en onversierde kerstbomen in het kader van folkloristische evenementen
2.3.4.1. | opslag en verbranding van:
2.3.4.1. | a) | | Biomassa-afval :
2.3.4.1. | a) | | 1° | | | | | - plantaardig afval van land- en bosbouw - plantaardig afval van de levensmiddelenindustrie - vezelachtig plantaardig afval, afkomstig van de productie van ruwe pulp en van de productie van papier uit pulp, dat op de plaats van productie wordt meeverbrand en waarvan de vrijgekomen energie wordt teruggewonnen - kurkafval - onbehandeld houtafval,met een nominaal thermisch vermogen van:
2.3.4.1. | a) | | 1° | | | | | 1° tot en met 5 MW | | | | | | 2 | ,O,T
2.3.4.1. | a) | | 1° | | | | | 2° meer dan 5 MW | | | | | | 1 | M,O,T | B | M2
2.3.4.1. | a) | | 2° | | | | | niet-verontreinigd behandeld houtafval, met een nominaal thermisch vermogen van:
2.3.4.1. | a) | | 2° | | | | | 1° tot en met 5 MW | | | | | | 2 | M,O,T
2.3.4.1. | a) | | 2° | | | | | 2° meer dan 5 MW | | | | | | 1 | M,O,T | B | M2
2.3.4.1. | b) | | verontreinigd behandeld houtafval | | | | | | | | | | | 1 | M,O,T | B | M2 | A
2.3.4.1. | c) | | afgewerkte olie | | | | | | | | | | | 1 | M,O,T | B | M2 | A
2.3.4.1. | d) | | […]
2.3.4.1. | e) | | niet-gevaarlijke huishoudelijke afvalstoffen | | | | | | | | | | | 1 | M,O,T | B | M2 | A
2.3.4.1. | f) | | niet-gevaarlijke bedrijfsafvalstoffen die vergelijkbaar zijn met huishoudelijke afvalstoffen | | | | | | | | | | | 1 | M,O,T | B | M2 | A
2.3.4.1. | g) | | vast niet-risicohoudend medisch afval | | | | | | | | | | | 1 | G,M,O,T | B | M2
2.3.4.1. | h) | | risicohoudend medisch afval en vloeibaar en pasteus niet-risicohoudend medisch afval | | | | | | | | | | | 1 | G,M,O,T | A | M2 | A
```

### flemish-environment-agriculture-amendment-decree-2019-05-03-codex p-919cdea090626a3a80f1bd26 (context by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
ART 39. (vanaf 2019-10-01)
In artikel 5.2.1.6, § 1, vierde lid, van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 13 juli 2001, worden de woorden "de parkeerruimten en de wegenis" vervangen door de woorden "de parkeerruimten, de wegenis en de afwatering".
```

### flemish-environment-agriculture-amendment-decree-2019-05-03-codex p-b25d25b7141877b386fbd874 (cited by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
ART 40. (vanaf 2019-10-01)
Aan artikel 5.2.1.7 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 27 november 2015, worden de volgende wijzigingen aangebracht:
1° aan paragraaf 5 worden een tweede tot en met een vierde lid toegevoegd, die luiden als volgt:
"Behalve in geval van andersluidende bepalingen als vermeld in dit hoofdstuk, voorzien inrichtingen voor de opslag van afvalstoffen, vermeld in rubriek 2.1.1, 2.1.2, 2.2.1 en 2.2.2 van de indelingslijst, met uitzondering van inrichtingen voor de opslag van inerte afvalstoffen en niet-teerhoudend asfalt, de niet-overdekte buitenopslag van afvalstoffen minimaal van een slibvang en een KWS-afscheider voor de behandeling van het verontreinigd hemelwater, afkomstig van deze opslagplaats tenzij het afvalwater al gezuiverd wordt via een eigen waterzuiveringsinstallatie. De koolwaterstofafscheider werkt en wordt onderhouden conform afdeling 4.2.3bis.
Voor de lozing van verontreinigd hemelwater afkomstig van de inrichtingen, vermeld in het tweede lid, zijn behoudens anders bepaald in de vergunning, de sectorale normen vermeld in bijlage 5.3.2, 48°, van toepassing. De inrichtingen, waarvan de niet-overdekte buitenopslag van de afvalstoffen, met uitzondering van de opslag van de inerte afvalstoffen en niet-teerhoudend asfalt, een opslagcapaciteit van 4000 ton of minder betreft worden geacht van rechtswege aan de normen van bijlage 5.3.2, 48°, te voldoen. Op 1 oktober 2019 vervallen de bijzondere lozingsnormen opgenomen in de vergunningen voor inrichtingen vermeld in het tweede lid (omgevingsvergunningen of milieuvergunningen). Dit geldt alleen voor de vergunningen van deze bedrijven die niet gelegen zijn in een ruimtelijk kwetsbaar gebied. De bijzondere lozingsvoorwaarden afgeleverd voor 3 mei 2019, worden op dat moment geacht van rechtswege vervangen te zijn door de voorwaarden opgenomen in dit artikel. De opslagcapaciteit van de inrichting wordt bepaald overeenkomstig de vergunning en bij ontstentenis overeenkomstig het goedgekeurde werkplan.
Voor inrichtingen waarvan de niet-overdekte buitenopslag van de afvalstoffen, met uitzondering van de opslag van de inerte afvalstoffen en niet-teerhoudend asfalt, een opslagcapaciteit van 4000 ton of minder betreft, die voor 1 oktober 2019 vergund zijn, gelden de verplichtingen, vermeld in het tweede lid, vanaf 1 oktober 2020. Voor inrichtingen waarvan de niet-overdekte buitenopslag van de afvalstoffen, met uitzondering van de opslag van de inerte afvalstoffen en niet-teerhoudend asfalt, een opslagcapaciteit van meer dan 4000 ton betreft, die voor 1 oktober 2019 vergund zijn, gelden de verplichtingen, vermeld in het tweede lid, vanaf 1 oktober 2022.
2° er wordt een paragraaf 6 toegevoegd, die luidt als volgt:
" § 6. Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of tenzij het afvalwater gezuiverd wordt via een eigen waterzuiveringsinstallatie worden de afvalstoffen in de lijst, vermeld in bijlage 5.2.1.7, die bij dit besluit is gevoegd, overdekt opgeslagen. De minister kan bijlage 5.2.1.7 aanvullen of wijzigen.
Voor inrichtingen die voor 1 oktober 2019 vergund zijn, gelden de verplichtingen, vermeld in het eerste lid, vanaf 1 oktober 2022.".
```

### flemish-environment-agriculture-amendment-decree-2019-05-03-codex p-66ec04dc5ceb21eed0231708 (context by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
ART 41. (vanaf 2019-10-01)
In het opschrift van subafdeling 5.2.2.1 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 18 maart 2016, wordt het woord "Containerparken" vervangen door het woord "Recyclageparken"."
```

### flemish-environment-agriculture-amendment-decree-2019-05-03-codex p-f65f83ac085554c5e141f204 (context by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
ART 199. (vanaf 2019-10-01)
In bijlage 4.4.7.1 bij hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 18 januari 2013, worden de volgende wijzigingen aangebracht:
1° tussen de rij
| Tazadit, fijn erts | SC3 | 1)
en de rij
Kalkzout | | SC3
worden de volgende rijen ingevoegd:
IJzeroxides | | SC2
IJzervijlsels, IJzerpoeder | | SC2
2° de rij
Schroot, ferrometaal met een belangrijke mate van roestvorming | | SC2
wordt vervangen door de rijen:
Schroot | ferrometaal met een belangrijke mate van roestvorming | SC2
| schroot als reststof uit een afvalverbrandingsinstallatie | SC2
Shredderafval | lichte fractie (fluff en fines) en zware fractie | SC2
Shreddervoormateriaal | schroot en metaalhoudende materialen die bestemd zijn om verwerkt te worden in een metaalshredder | SC3 | 1)
".
```

### flemish-environment-agriculture-amendment-decree-2019-05-03-codex p-6f24c459ca01c3769e46ae9b (cited by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
ART 201. (vanaf 2019-10-01)
In hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 16 december 2016, wordt tussen bijlage 5bis en bijlage 5.2.2.10 een bijlage 5.2.1.7 ingevoegd, die als bijlage 1 bij dit besluit is gevoegd.
```

### flemish-environment-agriculture-amendment-decree-2019-05-03-codex p-f082b547731f035021fecae5 (context by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
ART 202. (vanaf 2019-10-01)
In bijlage 5.3.2 bij hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 23 december 2011 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 10 februari 2017, worden de volgende wijzigingen aangebracht:
1° punt 1 wordt vervangen door wat volgt:
1. Aardappelverwerking (inrichtingen, vermeld in rubriek 45.13.a en 45.13.b van de indelingslijst):
a) lozing in oppervlaktewater:
parameters in mg/l, tenzij het anders vermeld is | van toepassing tot en met 30 juni 2021 | van toepassing vanaf 1 juli 2021(*)
ondergrens pH pH-eenheid | 6,5 | 6,5
bovengrens pH pH-eenheid | 9,0 | 9,0
temperatuur ° C | 30,0 | 30,0
afmeting zwevende deeltjes mm | 2,0 | 1,5
zwevende stoffen | 60,0 | 60,0
bezinkbare stoffen ml/l | 1,50 | 1,50
perchloorethyleenextraheerbare apolaire stoffen | 5,0 | 5,0
som van anionische, niet-ionogene en kationische oppervlakteactieve stoffen | 3,0 | 3,0
olie en vet | n.v.w.b. | n.v.w.b.
BZV mg O2/l | 25,0 | 25,0
som (chloorprofam, profam, thiabenzadol) | 0,50 | 0,50
CZV mg O2/l | 200,0 | 100,0 tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit met een maximum van 125,0 (**)
Kjeldahlstikstof mg N/l | 20,0
ammonium mg N/l | 5,0
```

### flemish-environment-eu-directives-amendment-decree-2013-06-07 p-e4c9caa06c2eebd6837213cb (context by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
ART. 30. (vanaf 2013-09-20)
In bijlage 1 van het besluit van de Vlaamse Regering van 6 februari 1991 houdende vaststelling van het Vlaams reglement betreffende de milieuvergunning, vervangen bij het besluit van de Vlaamse Regering van 19 september 2008 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 17 februari 2012, worden de volgende wijzigingen aangebracht :
1° tussen de zinsnede « geldt voor deze inrichting de procedure van de hoogste klasse. » en de woorden « Verklaring van de symbolen » worden een vijfde en een zesde lid ingevoegd, die luiden als volgt :
« Met behoud van de toepassing van de definities van dit besluit zijn tevens de definities, vermeld in artikel 1.1.2 van titel II van het VLAREM van toepassing.
Onderzoeksactiviteiten, ontwikkelingsactiviteiten of het testen van nieuwe producten en processen worden geacht niet ingedeeld te zijn :
1° onder een rubriek met de vermelding X of Y;
2° onder de rubriek 59. »;
2° de woorden « de kolommen 4 tot en met 7 » worden vervangen door de woorden « de kolommen 4 tot en met 8 »;
3° de verklaring van symbool « X » in « kolom 4 « bemerkingen » » wordt vervangen door wat volgt :
« X = Inrichting als vermeld in artikel 1, 16°, van titel I van het VLAREM en als vermeld in hoofdstuk II van de Richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging). »;
4° in de verklaring van symbool « Y » in « kolom 4 « bemerkingen » » worden de volgende wijzigingen aangebracht :
a) de zin « Een dergelijke inrichting omvat telkens de vaste technische eenheid waarin de in de overeenkomstige tweede kolom van de indelingslijst vermelde activiteiten en processen, alsmede andere daarmee samenhangende activiteiten plaatsvinden, die technisch in verband staan met de op die plaats ten uitvoer gebrachte activiteiten en die gevolgen kunnen hebben voor de emissies en de verontreiniging (zie ook artikel 5, § 8, van titel I van het VLAREM). » wordt opgeheven;
b) de zin « Inrichtingen of onderdelen ervan die gebruikt worden voor onderzoek, ontwikkeling en beproeving van nieuwe producten en processen, worden geacht niet ingedeeld te zijn met de vermelding Y. » wordt vervangen door wat volgt :
« Installaties die uitsluitend biomassa gebruiken, worden geacht niet ingedeeld te zijn met de vermelding Y.
Rubrieken, aangeduid met de letter Y, kunnen overlappen met andere rubrieken.
Als het totale nominaal thermisch ingangsvermogen van een installatie wordt berekend met betrekking tot een rubriek die aangeduid is met de vermelding Y, wordt het nominaal thermisch ingangsvermogen van alle technische eenheden die deel uitmaken van de installatie en waarin brandstoffen worden verbrand, bij elkaar opgeteld. Die eenheden kunnen onder andere alle soorten stookketels, branders, turbines, verwarmingstoestellen, ovens, verbranders, gloeiovens, draaiovens, droogovens, drogers, motoren, brandstofcellen, chemische loopingverbrandingseenheden, fakkels en thermische of katalytische naverbranders omvatten. Eenheden met een nominaal thermisch ingangsvermogen van minder dan 3 MW en eenheden die uitsluitend biomassa gebruiken, worden bij de berekening buiten beschouwing gelaten. Tot eenheden die uitsluitend biomassa gebruiken, behoren ook eenheden waarin alleen bij het opstarten of uitschakelen fossiele brandstoffen worden gebruikt. »;
5° in de verklaring van symbool « R » in « kolom 7 « Jaarverslag » » worden de woorden « Verordening nr. 166/2005 » vervangen door de woorden « Verordening nr. 166/2006 »;
6° in « kolom 8 « VLAREBO » worden de volgende wijzigingen aangebracht :
a) tussen de woorden « kolom 8 « VLAREBO » en de letter « O » wordt de zin « Onderstaande symbolen zijn gekozen ter uitvoering van het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming (Bodemdecreet) en het besluit van de Vlaamse Regering van 14 december 2007 betreffende de bodemsanering en de bodembescherming (VLAREBO). » ingevoegd;
b) in de verklaring van het symbool « O » worden de woorden « decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming (Bodemdecreet) en het besluit van de Vlaamse Regering van 14 december 2007 betreffende de bodemsanering en de bodembescherming (VLAREBO) » vervangen door de woorden « Bodemdecreet en VLAREBO »;
```

### flemish-environment-eu-directives-amendment-decree-2013-06-07 p-19f26dac834d5aa84ae68716 (cited by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
c) na de verklaring van het symbool « B » wordt een verklaring van het symbool « S » toegevoegd, die luidt als volgt :
"S = | Inrichting waarvoor conform artikel 33bis van het Bodemdecreet en artikel 17 van het decreet van 25 mei 2012 tot wijziging van het decreet van 28 juni 1985 betreffende de milieuvergunning, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming met het oog op de omzetting van de Richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging), de exploitant onder leiding van een bodemsaneringsdeskundige een oriënterend bodemonderzoek uitvoert en het verslag ervan aan de OVAM bezorgt op het volgende tijdstip :
| 1° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de vergunningverlenende overheid wordt ingediend en de inrichting in gebruik genomen wordt op of na de datum van inwerkingtreding van artikel 30 van het besluit van de Vlaamse Regering tot wijziging van diverse besluiten inzake leefmilieu houdende omzetting van Europese richtlijnen en andere diverse wijzigingen : vóór de milieuvergunningsaanvraag bij de vergunningverlenende overheid wordt ingediend;
| 2° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de vergunningverlenende overheid werd ingediend en de inrichting in gebruik genomen werd vóór de datum van inwerkingtreding van artikel 30 van het besluit van de Vlaamse Regering tot wijziging van diverse besluiten inzake leefmilieu houdende omzetting van Europese richtlijnen en andere diverse wijzigingen, of als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de vergunningverlenende overheid werd ingediend na 6 januari 2013 en vóór de datum van inwerkingtreding van artikel 30 van het besluit van de Vlaamse Regering tot wijziging van diverse besluiten inzake leefmilieu houdende omzetting van Europese richtlijnen en andere diverse wijzigingen en de inrichting in gebruik genomen wordt op of na de datum van inwerkingtreding van artikel 30 van het besluit van de Vlaamse Regering tot wijziging van diverse besluiten inzake leefmilieu houdende omzetting van Europese richtlijnen en andere diverse wijzigingen : vóór 7 januari 2014. In afwijking daarvan is het oriënterend bodemonderzoek verplicht vóór 7 juli 2015 als het gaat om een inrichting die ingedeeld is onder een van de volgende rubrieken :
| a) 2.4.1. en 2.4.2 voor activiteiten die niet vielen onder de rubrieken 2.2.4.g), 2.2.7, 2.3.4.4, 2.3.8, 2.3.9.b) en c) en 2.3.10 zoals geldig vóór de datum van inwerkingtreding van artikel 30 van het besluit van de Vlaamse Regering tot wijziging van diverse besluiten inzake leefmilieu houdende omzetting van Europese richtlijnen en andere diverse wijzigingen;
| b) 2.4.3.a), iii) tot en met v); c) 2.4.3.b); d) 2.4.5; e) 2.4.6; f) 3.6.7; g) 19.4.4° ; h) 20.1.3.b); i) 5.5. voor activiteiten betreffende productie door biologische omzetting; j) 7.11. voor activiteiten betreffende productie door biologische omzetting; k) 43.3. voor activiteiten met een nominaal thermisch ingangsvermogen van 50 MW »;
3° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag vóór 7 januari 2013 bij de vergunningverlenende overheid werd ingediend en de inrichting nog niet in gebruik genomen werd op de datum van inwerkingtreding van artikel 30 van het besluit van de Vlaamse Regering tot wijziging van diverse besluiten inzake leefmilieu houdende omzetting van Europese richtlijnen en andere diverse wijzigingen : vóór de inrichting in gebruik genomen wordt. ».
7° rubriek 1.1 wordt vervangen door wat volgt :
1.1. | Niet in rubriek 20.1.2. begrepen inrichtingen voor de raffinage, voor de distillatie, het kraken, het vergassen of enige andere wijze van verwerking van aardolie of aardolieproducten (Voor het raffineren van ruwe aardolie : zie rubriek 20.1.2.) | 1 | M,X,Yk | A | P | J,R | B,S
8° in rubriek 2.2.4 worden punt g) en de zin « Er kan overlapping zijn met deelrubriek 2.2.4, c), d) of e). » opgeheven;
9° rubriek 2.2.7 wordt opgeheven;
10° in rubriek 2.3.2 wordt punt f) vervangen door wat volgt :
| f) | restvloeistoffen, afkomstig van het vullen en het schoonmaken van apparatuur voor de toepassing van gewasbeschermingsmiddelen, met uitzondering van hand- en rugspuitapparatuur | 2 | O,T
11° aan rubriek 2.3.2 wordt een punt g) toegevoegd, dat luidt als volgt :
| g) | andere gevaarlijke afvalstoffen | 1 | M, O, T | A | P | J | B
12° in rubriek 2.3.3 worden de volgende wijzigingen aangebracht :
a) punt b) wordt vervangen door wat volgt :
| b) | restvloeistoffen, afkomstig van het vullen en het schoonmaken van apparatuur voor de toepassing van gewasbeschermingsmiddelen, met uitzondering van hand- en rugspuitapparatuur | 2 | O,T
b) er wordt een punt c) toegevoegd, dat luidt als volgt :
| c) | andere gevaarlijke afvalstoffen | 1 | O, T | A | | | B
```

### flemish-environment-eu-directives-amendment-decree-2013-06-07 p-f2eec1d2a8f11ec6266a6265 (context by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
13° in rubriek 2.3.4.1, a), 1°, en rubriek 2.3.4.2, a), 1°, worden de woorden « vezelachtig afval » vervangen door de woorden « vezelachtig plantaardig afval »;
14° rubriek 2.3.4.4 wordt opgeheven;
15° rubriek 2.3.8 wordt opgeheven;
16° rubriek 2.3.9 wordt vervangen door wat volgt :
2.3.9. | Installaties voor de verwijdering van niet-gevaarlijke afvalstoffen, met een capaciteit van meer dan 50 ton per dag, met uitzondering van de installaties, vermeld in 2.4.3, a), i en ii. (Er kan een overlapping zijn met andere deelrubrieken van rubriek 2.3.) | 1 | G,O | B | E | J,R | A
17° rubriek 2.3.10 wordt opgeheven;
18° er wordt een rubriek 2.4 ingevoegd, die luidt als volgt :
2.4. | Afvalbeheer in het kader van industriële emissies. Voor de rubrieken 2.4.1. en 2.4.3 a) en b) wordt de capaciteit bepaald op dit rubrieksniveau en niet op het niveau van de onderliggende opsplitsing van die rubrieken. (Er kan een overlapping zijn met andere subrubrieken van rubriek 2.)
2.4.1. | De verwijdering of nuttige toepassing van gevaarlijke afvalstoffen met een capaciteit van meer dan 10 ton per dag door middel van een of meer van de volgende activiteiten : | 1 | G,M,O,T,X | A | P | J,R | B,S
| a) biologische behandeling;
| b) fysisch-chemische behandeling;
| c) mengen of vermengen voorafgaand aan een van de onder rubriek 2.4.1 en 2.4.2 vermelde behandelingen;
| d) herverpakking voorafgaand aan een van de onder rubriek 2.4.1 en 2.4.2 vermelde behandelingen;
| e) terugwinning/regeneratie van oplosmiddelen;
| f) recycling/terugwinning van andere anorganische materialen dan metalen of metaalverbindingen;
| g) regeneratie van zuren of basen;
| h) terugwinning van bestanddelen die worden gebruikt om vervuiling tegen te gaan;
| i) terugwinning van bestanddelen uit katalysatoren;
| j) herraffinage van olie en ander hergebruik van olie;
| k) opslag in waterbekkens.
```

### flemish-energy-decree-2009 p-0752401d8da4c1c0861dd5d2 (cited by lk-616698a5-b136-42a6-ae3c-3cb4d288b2b5, lk-a49b322a-b61d-4f3e-8b9d-5e3ade924afe, lk-bda66716-9753-4478-a796-f77bb6d83823)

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

### flemish-energy-decree-2009 p-8855c8981be4759d9e9996f4 (cited by lk-616698a5-b136-42a6-ae3c-3cb4d288b2b5, lk-a49b322a-b61d-4f3e-8b9d-5e3ade924afe, lk-bda66716-9753-4478-a796-f77bb6d83823)

```text
§ 2. Binnen een termijn van drie maanden nadat het aanslagbiljet is verzonden, kan de heffingsplichtige beroep aantekenen bij de Vlaamse Belastingdienst. Dat beroep vermeldt, op straffe van nietigheid, de naam van de heffingsplichtige, het kohiernummer, het heffingsjaar en de motieven van het beroep. De Vlaamse Regering bepaalt de nadere modaliteiten van dat administratief beroep.
De beslissing wordt schriftelijk meegedeeld en ze vermeldt de wijze waarop ertegen in rechte kan worden getreden. De beslissing is onherroepelijk als er geen vordering bij de rechtbank van eerste aanleg is ingesteld binnen de termijn, vermeld in artikel 1385undecies van het Gerechtelijk Wetboek.
```

### flemish-energy-decree-2009 p-ee9c48ce0b60fa4a9ba8a48f (cited by lk-616698a5-b136-42a6-ae3c-3cb4d288b2b5, lk-a49b322a-b61d-4f3e-8b9d-5e3ade924afe, lk-bda66716-9753-4478-a796-f77bb6d83823)

```text
§ 3. Als er door deze titel niet van wordt van afgeweken, zijn op deze heffing de bepalingen van titel III van de Vlaamse Codex Fiscaliteit van 13 december 2013 van overeenkomstige toepassing.
```

### flemish-energy-decree-2009 p-a0a378f649789ea8c6e6b1e8 (context by lk-616698a5-b136-42a6-ae3c-3cb4d288b2b5, lk-a49b322a-b61d-4f3e-8b9d-5e3ade924afe, lk-bda66716-9753-4478-a796-f77bb6d83823)

```text
...
```

### flemish-energy-decree-2009 p-3e2b0a82b11f536af92c9474 (cited by lk-616698a5-b136-42a6-ae3c-3cb4d288b2b5, lk-a49b322a-b61d-4f3e-8b9d-5e3ade924afe, lk-bda66716-9753-4478-a796-f77bb6d83823)

```text
Er wordt een heffing ingesteld op de exploitatie van een toegelaten directe lijn die de grenzen van de eigen site overschrijdt, vermeld in artikel 4.5.1, § 2, en die gelegen is in het Vlaamse Gewest.
De heffing wordt berekend op een hoeveelheid elektrische stroom uitgedrukt in megawattuur, die gelijk is aan de hoeveelheid stroom die jaarlijks in de directe lijn wordt geïnjecteerd.
De beheerder van de directe lijn, vermeld in het eerste lid, die voor de toepassing van dit hoofdstuk de heffingsplichtige is, is de heffing verschuldigd.
```

### flemish-energy-decree-2009 p-d8c556b93934b465a332278d (context by lk-616698a5-b136-42a6-ae3c-3cb4d288b2b5, lk-a49b322a-b61d-4f3e-8b9d-5e3ade924afe, lk-bda66716-9753-4478-a796-f77bb6d83823)

```text
Het tarief van de heffing, vermeld in artikel 14.3.1, bedraagt:
1° voor een directe lijn die de grenzen van de eigen site overschrijdt en waar de afnemer aangesloten is op laagspanning: 53,83 euro per geïnjecteerd megawattuur;
2° voor een directe lijn die de grenzen van de eigen site overschrijdt en waar de afnemer aangesloten is op middenspanning: 5,95 euro per geïnjecteerd megawattuur;
3° voor een directe lijn die de grenzen van de eigen site overschrijdt en waar de afnemer aangesloten is op hoogspanning of in eilandwerking is: 0,36 euro per geïnjecteerd megawattuur.
Indien de afnemer, vermeld in het eerste lid, op diens eigen site echter aangesloten is op meerdere spanningsniveaus, dan wordt het tarief gehanteerd dat behoort tot het hoogste spanningsniveau waarop deze is aangesloten.
```

### flemish-energy-decree-2009 p-ec32637ea7b8e688ab9f41e9 (context by lk-616698a5-b136-42a6-ae3c-3cb4d288b2b5, lk-a49b322a-b61d-4f3e-8b9d-5e3ade924afe, lk-bda66716-9753-4478-a796-f77bb6d83823)

```text
De inkomsten die voortvloeien uit de opbrengst van de heffingen, vermeld in deze titel, worden rechtstreeks toegewezen aan het Energiefonds, vermeld in artikel 3.2.1.
```

### flemish-vlarem-ii-1995 p-145abaaa1715c10dc82d591a (context by lk-67a6bba5-8b11-4c6d-bddc-728419699a71)

```text
§3. Het is verboden op hetzelfde moment een lpg-houder te vullen en een gasoliehouder of benzinehouder van hetzelfde bevoorradingsstation te vullen.
```

### flemish-vlarem-ii-1995 p-02db2e97d81049b9126f7286 (cited by lk-67a6bba5-8b11-4c6d-bddc-728419699a71)

```text
ART. 5.6.2.1.4. (vanaf 2015-06-01)
Het bevoorraden van eender welk voertuig gebeurt slechts na het stilleggen van de motoren van dit voertuig.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-78afe8f1b35fb5ef045aa0f3 (context by lk-67a6bba5-8b11-4c6d-bddc-728419699a71)

```text
ART. 5.6.2.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-20f73b464d0338049121fa9c (context by lk-67a6bba5-8b11-4c6d-bddc-728419699a71, lk-af4c6746-9449-4849-9838-03522eb0149f)

```text
ART. 5.6.2.1.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-b7bb40509e778f8fc5bc94f2 (cited by lk-67a6bba5-8b11-4c6d-bddc-728419699a71, lk-af4c6746-9449-4849-9838-03522eb0149f)

```text
§1. Deze afdeling is van toepassing op de inrichtingen, vermeld in rubriek 6.5 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-ff3db7d249a093044840a689 (context by lk-67a6bba5-8b11-4c6d-bddc-728419699a71, lk-af4c6746-9449-4849-9838-03522eb0149f)

```text
§2. Het is verboden een brandstofverdeelinstallatie voor motorvoertuigen voor de verdeling van benzine rechtstreeks onder een gebouw te plaatsen of onder de verticale projectie ervan. Een luifel wordt niet beschouwd als een gebouw.
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-c91c23bcbc4e1b8c95d727cb (context by lk-67a6bba5-8b11-4c6d-bddc-728419699a71, lk-af4c6746-9449-4849-9838-03522eb0149f)

```text
5.6. | inrichtingen voor het schoonmaken van apparatuur, met uitzondering van hand- en rugspuitapparatuur, voor de toepassing van gewasbeschermingsmiddelen, die horen bij een inrichting voor de opslag en het behandelen van restvloeistoffen | | | | | | | 2 | G,T
6. | Brandstoffen en brandbare vloeistoffen
6.1. | inrichtingen voor het mechanisch behandelen en verwerken van vaste brandstoffen met een geïnstalleerde totale drijfkracht van:
6.1. | 1° | a) | | | 5 kW tot en met 200 kW, alsde inrichting volledig is gelegen in een industriegebied | | | 3 | | | | O
6.1. | 1° | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 3 | | | | O
6.1. | 2° | a) | | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | 2 | T | | | A
6.1. | 2° | b) | | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 2 | T | | | A
6.1. | 3° | a) | | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | 1 | T | B | M2 | A
6.1. | 3° | b) | | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 1 | T | B | M2 | A
6.2. | opslagplaatsen voor vaste brandstoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 19.6 en rubriek 48:
6.2. | 1° | in woon- en woonuitbreidingsgebieden, opslagplaatsen met een capaciteit van meer dan 5 ton en met een oppervlakte van:
6.2. | 1° | a) | | | maximaal 2,5 ha | | | 2 | | | | O
6.2. | 1° | b) | | | meer dan 2,5 ha | | | 1 | | B | M2 | A
6.2. | 2° | in andere gebieden, opslagplaatsen met een capaciteit van meer dan 20 ton en met een oppervlakte van:
6.2. | 2° | a) | | | maximaal 10 ha | | | 2 | | | | O
6.2. | 2° | b) | | | meer dan 10 ha | | | 1 | | B | M2 | A
6.3. | [...]
6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:
| 1° | | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | | | | 3
| 2° | | meer dan 50.000 l tot en met 5.000.000 l | | | | | 2 | | | | A*
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-f6349bf9bb4aa7fb25ab0519 (cited by lk-67a6bba5-8b11-4c6d-bddc-728419699a71, lk-af4c6746-9449-4849-9838-03522eb0149f)

```text
| 3° | | meer dan 5.000.000 l | | | | | 1 | | B | M2 | B*
6.5. | brandstofverdeelinstallaties voor motorvoertuigen, namelijk installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen, bestemd voor de voeding van de erop geïnstalleerde motor(en):
6.5. | 1° | | inrichtingen met maximaal 2 verdeelslangen | | | | | 3
6.5. | 2° | | overige inrichtingen | | | | | 2 | | B | | B
7. | Chemicaliën (zie ook rubriek 17)
7.1. | Inrichtingen of activiteiten die niet elders ingedeeld zijn voor de productie of behandeling van organische of anorganische chemicaliën, waarbij gebruikgemaakt wordt van:· · distillatie · extractie · solvatie · menging met een jaarcapaciteit:
7.1. | 1° | tot en met 1000 ton | | | | | | 3 | | | | B
7.1. | 2° | van meer dan 1000 ton tot en met 10.000 ton | | | | | | 2 | G | | | B
7.1. | 3° | van meer dan 10.000 ton | | | | | | 1 | G,M | A | M2 | B
7.2. | [...]
7.3. | [...]
7.4. | [...]
7.5. | [...]
7.6. | [...]
7.7. | [...]
7.8. | [...]
7.9. | [...]
7.10. | [...]
7.11. | De fabricage van: (Er kan een overlapping zijn met de deelrubrieken van rubriek 7, 13 en 38. Onder fabricage in de zin van deze rubriek wordt verstaan de fabricage van de stoffen of groepen van stoffen, vermeld in deze rubriek, op industriële schaal door chemische of biologische omzetting.)
7.11. | 1° | organisch-chemische producten, zoals:
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-c9055f4e3e0f69fb42ba29a5 (context by lk-67a6bba5-8b11-4c6d-bddc-728419699a71, lk-af4c6746-9449-4849-9838-03522eb0149f)

```text
7.11. | | a) | | | eenvoudige koolwaterstoffen (lineaire of cyclische, verzadigde of onverzadigde, alifatische of aromatische) | | | 1 | G,M,X | A | M1 | B,S
7.11. | | b) | | | zuurstofhoudende koolwaterstoffen, zoals alcoholen, aldehyden, ketonen, carbonzuren, esters en mengsels van esters, acetaten, ethers, peroxiden, epoxyharsen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | c) | | | zwavelhoudende koolwaterstoffen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | d) | | | stikstofhoudende koolwaterstoffen, zoals aminen, amiden, nitroso-, nitro- en nitraatverbindingen, nitrillen, cyanaten, isocyanaten | | | 1 | G,M,X | A | M1 | B,S
7.11. | | e) | | | fosforhoudende koolwaterstoffen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | f) | | | halogeenhoudende koolwaterstoffen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | g) | | | Organometaalverbindingen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | h) | | | kunststofmaterialen (polymeren, kunstvezels, cellulosevezels) | | | 1 | G,M,X | A | M1 | B,S
7.11. | | i) | | | synthetische rubber | | | 1 | G,M,X | A | M1 | B,S
7.11. | | j) | | | kleurstoffen en pigmenten | | | 1 | G,M,X | A | M1 | B,S
7.11. | | k) | | | tensioactieve stoffen en tensiden | | | 1 | G,M,X | A | M1 | B,S
7.11. | 2° | anorganisch-chemische producten, zoals:
7.11. | | a) | | | van gassen, zoals ammoniak, chloor of chloorwaterstof, fluor of fluorwaterstof, kooloxiden, zwavelverbindingen, stikstofoxiden, waterstof, zwaveldioxide, carbonylchloride | | | 1 | G,M,X | A | M1 | B,S
7.11. | | b) | | | van zuren, zoals chroomzuur, fluorwaterstofzuur, fosforzuur, salpeterzuur, zoutzuur, zwavelzuur, oleum, zwaveligzuur | | | 1 | G,M,X | A | M1 | B,S
7.11. | | c) | | | van basen, zoals ammoniumhydroxide, kaliumhydroxide, natriumhydroxide | | | 1 | G,M,X | A | M1 | B,S
7.11. | | d) | | | van zouten, zoals ammoniumchloride, kaliumchloraat, kaliumcarbonaat, natriumcarbonaat, perboraat, zilvernitraat | | | 1 | G,M,X | A | M1 | B,S
7.11. | | e) | | | van niet-metalen, metaaloxiden of andere anorganische verbindingen, zoals calciumcarbide, silicium, siliciumcarbide, titaandioxide | | | 1 | G,M,X | A | M1 | B,S
7.11. | 3° | fosfaat-, stikstof- of kaliumhoudende meststoffen (enkelvoudige of samengestelde meststoffen) | | | | | | 1 | G,M,X | A | M1 | B,S
7.11. | 4° | farmaceutische producten met inbegrip van tussenproducten | | | | | | 1 | G,M,X | A | M1 | B,S
7.11. | 5° | explosieven | | | | | | 1 | G,M,X | A | M1 | B,S
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-6e4c1f719cad6ac34098fec2 (context by lk-67a6bba5-8b11-4c6d-bddc-728419699a71, lk-af4c6746-9449-4849-9838-03522eb0149f)

```text
ART. 157. (vanaf )
In artikel 5.5.1.7 van hetzelfde besluit worden vanaf 1 juni 2015 de woorden “ontvlambare stoffen of producten” vervangen door de woorden “producten gekenmerkt door het gevarenpictogram GHS02 volgens de CLP-verordening”. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-090402b9f017dd6a114719f9 (cited by lk-67a6bba5-8b11-4c6d-bddc-728419699a71, lk-af4c6746-9449-4849-9838-03522eb0149f)

```text
ART. 158. (vanaf )
In hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 17 januari 2014, wordt een hoofdstuk 5.6, dat bestaat uit artikel 5.6.1.1.1 tot en met 5.6.2.3.8, ingevoegd, vanaf 1 juni 2015, dat luidt als volgt:
“Hoofdstuk 5.6. Brandstoffen en brandbare vloeistoffen
Afdeling 5.6.1. Brandbare vloeistoffen
Subafdeling 5.6.1.1. Algemene bepalingen
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-bc6b5010c6c7ee9f0b1fbd9f (context by lk-67a6bba5-8b11-4c6d-bddc-728419699a71, lk-af4c6746-9449-4849-9838-03522eb0149f)

```text
Art. 5.6.1.1.1. §1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-93588e20eeef304770473ec6 (context by lk-67a6bba5-8b11-4c6d-bddc-728419699a71)

```text
§3. Het is verboden op hetzelfde moment een lpg-houder te vullen en een gasoliehouder of benzinehouder van hetzelfde bevoorradingsstation te vullen.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-81db7159fa037e4aaff52513 (cited by lk-67a6bba5-8b11-4c6d-bddc-728419699a71)

```text
Art. 5.6.2.1.4. Het bevoorraden van eender welk voertuig gebeurt slechts na het stilleggen van de motoren van dit voertuig.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-077728329a0d6f6213eebe31 (context by lk-67a6bba5-8b11-4c6d-bddc-728419699a71)

```text
Art. 5.6.2.1.5. §1. De bevoorradingsstandplaats van de motorvoertuigen voor gevaarlijke vloeistoffen van groep 1 bevindt zich steeds in de open lucht en op het terrein van de inrichting. De vloer van de voormelde standplaats is vloeistofdicht en voldoende draagkrachtig. Deze vloer is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gemorste vloeibare brandstoffen afvloeien naar een collector en overeenkomstig de reglementaire bepalingen worden verwijderd.
Onder de voormelde standplaats mogen geen groeven, kruipkelders of lokalen worden ingericht.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-72c1f924771e33e3394dc29d (context by lk-67a6bba5-8b11-4c6d-bddc-728419699a71)

```text
§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
Bij materiële onmogelijkheid om de houder te verwijderen, wordt binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of met een bevoegd deskundige of voor de opslag van brandbare vloeistoffen bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd en gereinigd en worden de nodige maatregelen getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen.
Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig blijkt dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus.
Afdeling 5.6.2. Brandstofverdeelinstallaties voor motorvoertuigen
Subafdeling 5.6.2.1. Algemene bepalingen
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-728c85de21f3d4680d3e000b (cited by lk-67a6bba5-8b11-4c6d-bddc-728419699a71)

```text
Art. 5.6.2.1.1. §1. Deze afdeling is van toepassing op de inrichtingen, vermeld in rubriek 6.5 van de indelingslijst.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-82362c3587169ef255d57593 (context by lk-67a6bba5-8b11-4c6d-bddc-728419699a71)

```text
§2. Het is verboden een brandstofverdeelinstallatie voor motorvoertuigen voor de verdeling van benzine rechtstreeks onder een gebouw te plaatsen of onder de verticale projectie ervan. Een luifel wordt niet beschouwd als een gebouw.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-0cf6c5c187c96d9be2606f9c (context by lk-67a6bba5-8b11-4c6d-bddc-728419699a71, lk-af4c6746-9449-4849-9838-03522eb0149f)

```text
j) in rubriek 2.2.2, f), 2°, wordt in de kolom “Vlarebo” de letter “B” vervangen door de letter “A”;
k) in rubriek 2.2.2.g), 1°, wordt in de kolom “Vlarebo” de letter “A” opgeheven;
l) in rubriek 2.2.2, g), 2°, wordt in de vijfde kolom “Coördinator” de letter “A” ingevoegd”;
m) in rubriek 2.2.3, tweede lid, wordt het woord “toepassing” vervangen door het woord “aanwending”;
n) in rubriek 2.2.3, a), 3°, wordt in de kolom “Vlarebo” de letter “O” opgeheven;
o) in rubriek 2.2.3, b), 2°, wordt in de kolom “Vlarebo” de letter “O” opgeheven;
p) in rubriek 2.2.3, b), 3°, wordt in de kolom “Vlarebo” de letter “O” opgeheven;
q) in rubriek 2.2.3, c), 1°, worden in de kolom “bemerkingen” de letters “O” en “T” opgeheven;
r) in rubriek 2.2.3, c), 2°, wordt in de kolom “Vlarebo” de letter “O” opgeheven;
s) in rubriek 2.2.3, c), 3°, wordt in de kolom “Vlarebo” de letter “O” opgeheven;
t) in rubriek 2.2.3, e), wordt in de kolom “Vlarebo” de letter “O” opgeheven;
u) in rubriek 2.2.3, f), wordt in de kolom “Vlarebo” de letter “A” opgeheven;
v) rubriek 2.2.4 wordt vervangen door wat volgt:
“
2.2.4. | Dierlijke bijproducten die worden beschouwd als afvalstoffen zoals vermeld in het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen. Voor de toepassing van deze rubriek gelden de bepalingen conform de verordening dierlijke bijproducten en haar uitvoerende verordening (EU) nr. 142/2011. Voor dierlijke bijproducten, andere dan afvalstoffen: zie inzonderheid rubriek 45.18. Het composteren en vergisten van dierlijk afval valt onder de toepassing van rubriek 2.2.3. De verwijdering van krengen van gezelschapsdieren door begraving valt onder de toepassing van de rubriek 2.3.12. De verwijdering van dierlijk afval door verbranding valt onder de toepassing van de rubriek 2.3.4. De destructie of verwerking van kadavers of dierlijk afval met een verwerkingscapaciteit van meer dan 10 ton per dag valt onder de toepassing van de rubriek 2.4.7. De bewerking en verwerking van dierlijke mest vallen onder de toepassing van de rubriek 28.3. 1° op- en overslag van dierlijke bijproducten 2° Opslag en activiteiten van a) categorie 3-materiaal b) categorie 2-materiaal c) categorie 1-materiaal | 2 2 1 1 | G,O,T,A G,O,T,A G,M,O,T G,M,O,T | N N B A | P P | J J | A A A A
”;
w) in rubriek 2.2.5, e), 1°, wordt in de kolom “Vlarebo” de letter “O” opgeheven;
x) in rubriek 2.2.5, f), 1°, wordt in de kolom “Vlarebo” de letter “A” opgeheven;
y) in rubriek 2.3 wordt de zin “Het verbranden en meeverbranden van afvalstoffen al of niet met terugwinning van energie en/of stoffen, alsook het reinigen van recipiënten door uitbranden, zijn gerangschikt onder deze rubriek 2.3.” vervangen door de zin “Het verbranden en meeverbranden van afvalstoffen alsook het reinigen van recipiënten door uitbranden zijn ingedeeld onder deze rubriek 2.3., ook als die handeling als een nuttige toepassing (terugwinning van energie en/of stoffen) wordt beschouwd.”;
z) in rubriek 2.3.3, a), wordt in de kolom “Vlarebo” de letter “A” opgeheven;
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-981413ab8d99dbfcf43acfdd (cited by lk-67a6bba5-8b11-4c6d-bddc-728419699a71, lk-af4c6746-9449-4849-9838-03522eb0149f)

```text
aa) in rubriek 2.3.4 wordt het tweede lid vervangen door wat volgt:
“Uitzondering:
De volgende activiteiten zijn niet ingedeeld:
1. het verbranden van de hierna vernoemde stoffen in toestellen, voor de verwarming van woonverblijven en werkplaatsen, in sfeerverwarmers en gelijksoortige toestellen met een nominaal thermisch vermogen van maximaal 300 kW: onbehandeld houtafval met een watergehalte van maximaal 20%, uitgezonderd zaagsel, krullen, schaafsel, stof en spanen;
2. het maken van vuur in open lucht indien nodig bij het beheer van bossen, als beheersmaatregel, als fytosanitaire maatregel of als onderdeel van een wetenschappelijk experiment, in overeenstemming met de bepalingen van het Bosdecreet van 13 juni 1990;
3. het maken van vuur in open lucht in natuurgebieden, als beheermaatregel, wanneer afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is, of als fytosanitaire maatregel;
4. de verbranding in open lucht van plantaardige afvalstoffen afkomstig van eigen bedrijfslandbouwkundige werkzaamheden, als afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is, of als dat vanuit fytosanitair oogpunt noodzakelijk is;
5. het verbranden van droog onbehandeld hout bij het maken van een open vuur;
6. het verbranden van droog onbehandeld hout of een vaste fossiele brandstof in een sfeerverwarmer;
7. het verbranden van dierlijk afval, in overeenstemming met de bepalingen, vermeld in artikel 7 van het besluit van de Vlaamse Regering van 21 juni 2013 betreffende dierlijke bijproducten en afgewerkte producten;
8. het verbranden van droog onbehandeld hout en onversierde kerstbomen in het kader van folkloristische evenementen.”;
bb) in rubriek 2.3.4.1, g), wordt in de kolom “Vlarebo” de letter “A” opgeheven;
cc) in rubriek 2.3.4.1, i), wordt in de kolom “Vlarebo” de letter “A” opgeheven;
4° in de rubrieken 3.4 en 3.6.3 wordt tussen het eerste lid en punt 1° telkens een lid ingevoegd, dat luidt als volgt:
“opmerking: indien het indelingscriterium GS voor een lozingsparameter lager ligt dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 van titel II van het VLAREM, wordt voor deze parameter de rapportagegrens gehanteerd.”;
5° in rubriek 4.1.1 wordt in de kolom “Vlarebo” de letter “O” opgeheven;
6° in rubriek 6 worden vanaf 1 juni 2015 de volgende wijzigingen aangebracht:
a) in de hoofding wordt het woord “Brandstoffen” vervangen door de woorden “Brandstoffen en brandbare vloeistoffen”;
b) in rubriek 6.2 wordt de zinsnede “(gebieden bepaald volgens de begrippen van het koninklijk besluit van 28 december 1972 betreffende de inrichting en de toepassing van de ontwerp-gewestplannen en gewestplannen)” vervangen door de zinnen “De gebieden, vermeld in deze rubriek, betreffen de gebieden zoals bepaald door de stedenbouwkundige voorschriften van een goedgekeurd plan van aanleg, een ruimtelijk uitvoeringsplan of een behoorlijk vergunde, niet-vervallen verkavelingsvergunning.”;
c) er worden een rubriek 6.4 en 6.5 toegevoegd, die luiden als volgt:
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-dfcae8c1ac2cec15bba1487f (cited by lk-67a6bba5-8b11-4c6d-bddc-728419699a71, lk-af4c6746-9449-4849-9838-03522eb0149f)

```text
“
6.4. | Opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:
1° | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | 3
2° | Meer dan 50.000 l tot en met 5.000.000 l | 2 | | | | | A*
3° | Meer dan 5.000.000 l | 1 | | B | | | B*
6.5. | Brandstofverdeelinstallaties voor motorvoertuigen, zijnde installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen bestemd voor de voeding van de erop geïnstalleerde motor(en):
1° | Inrichtingen voor de verdeling van vloeistoffen, vermeld in rubriek 17.3.2.1.1. of 6.4., met maximaal 1 verdeelslang | 3
2° | Inrichtingen voor de verdeling van vloeistoffen, vermeld in rubriek 17.3.2.1., 17.3.2.2. of 6.4., met maximaal 2 verdeelslangen waarmee uitsluitend eigen bedrijfsvoertuigen worden bevoorraad | 2
3° | Overige inrichtingen | 1 | | B | | | B
“;
7° in rubriek 9 worden de volgende wijzigingen aangebracht:
a) onder het opschrift “Dieren” worden de volgende zinnen toegevoegd:
“De gebieden, vermeld in deze rubriek, betreffen de gebieden zoals bepaald door de stedenbouwkundige voorschriften van een goedgekeurd plan van aanleg, een ruimtelijk uitvoeringsplan of een behoorlijk vergunde, niet-vervallen verkavelingsvergunning.
Als de bestemming is vastgelegd in een ruimtelijk uitvoeringsplan, wordt onder “woongebied met landelijk karakter” de subcategorie van gebiedsaanduiding “gebied voor wonen en landbouw” verstaan.”;
b) de zinsnede “(gebieden bepaald volgens de begrippen van het koninklijk besluit van 28 december 1972 betreffende de inrichting en de toepassing van de ontwerp-gewestplannen en gewestplannen)” wordt telkens opgeheven;
c) in rubriek 9.4 worden de volgende wijzigingen aangebracht:
i) het opschrift wordt vervangen door wat volgt:
“Zoogdieren, andere dan vermeld onder de rubrieken 9.2.2°, a) en e), 9.6., 9.7., 9.8. en 9.9.”;
ii) in punt 3 wordt het woord “inheemse” telkens opgeheven en worden de woorden “paarden, koeien, runderen” vervangen door de woorden “paarden en runderachtigen”;
d) in rubriek 9.5 worden de volgende wijzigingen aangebracht:
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-9459217f05780092264fd9a3 (context by lk-67a6bba5-8b11-4c6d-bddc-728419699a71, lk-af4c6746-9449-4849-9838-03522eb0149f)

```text
i) het woord “inheemse” wordt opgeheven;
ii) aan rubriek 9.5 worden de volgende rijen toegevoegd:
“
| d) een gemengde inrichting die reeds valt onder punt a), b), of c), met onder andere als onderdeel een intensieve pluimveehouderij met meer dan 40.000 plaatsen voor pluimvee | 1 | X | N | | J,R
| e) een gemengde inrichting die reeds valt onder punt a), b), of c), met onder andere als onderdeel intensieve varkenshouderij met meer dan: 1° 2.000 plaatsen voor mestvarkens van meer dan 30 kg 2° 750 plaatsen voor zeugen | 1 | X | N | | J, R
”;
e) in rubriek 9.6 worden tussen het woord “rubrieken” en de bepaling “9.7” de woorden “9.2.2°, a) en e), en” ingevoegd;
f) in rubriek 9.7 wordt het woord “inheemse” opgeheven en worden tussen het woord “rubrieken” en de woorden “9.8 en 9.9” de woorden “9.2.2°, a), en e),” ingevoegd;
g) in rubriek 9.8 wordt het woord “Pelsdieren” vervangen door de woorden “Pelsdieren, andere dan deze vermeld onder rubrieken 9.2.2.2°, a) en e)”;
h) rubriek 9.10 wordt opgeheven;
8° in de rubriek 10.1.2°, a), 10.1.2°, b), 10.1.3°, a), 10.1.3°, b), 10.2.2°, a), 10.2.2°, b), 10.2.3°, a), 10.2.3°, b), 10.3.1° en 10.3.2°, wordt in de kolom “Vlarebo” de letter “O” telkens opgeheven;
9° in de rubriek 11 worden de volgende wijzigingen aangebracht:
a) in de rubrieken 11.1.1°, a), 11.1.1°, b), en 11.2.1°, a), wordt in de kolom “Vlarebo” de letter “O” telkens opgeheven;
b) in de rubriek 11.2.1°, b), wordt in de kolom “Vlarebo” de letter “A” opgeheven;
10° in de rubriek 12.1 worden de volgende wijzigingen aangebracht:
a) in de eerste zin wordt de zinsnede “niet in rubrieken 20.1.5, 20.1.6 en 43.2” vervangen door de zinsnede “niet in rubrieken 20.1.5. en 20.1.6.”;
b) in de rubrieken 12.1.1°, a), en 12.1.1°, b), wordt in de kolom “Vlarebo” de letter “O” opgeheven;
11° in de rubrieken 13.2.2°, a), 13.2.2°, b), 13.2.3°, a), 13.2.3°, b), en 13.3 wordt in de kolom “Vlarebo” de letter “O” opgeheven;
12° in de rubriek 15.5 worden de volgende wijzigingen aangebracht:
a) tussen het opschrift “STANDAARDGARAGES EN CAROSSERIEBEDRIJVEN” en de woorden “Garages en/of carrosseriebedrijven die:” worden vanaf 1 juni 2015 de volgende zinnen ingevoegd:
```

### flemish-permit-government-decree-2015 p-02dcde9741e88050a1acea3f (context by lk-67a6bba5-8b11-4c6d-bddc-728419699a71, lk-af4c6746-9449-4849-9838-03522eb0149f)

```text
In artikel 5.6.1.3.18, § 3, § 4 en § 7, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord "milieuvergunning" vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit".
```

### flemish-permit-government-decree-2015 p-8b94ca74db3b0e7e92b71159 (cited by lk-67a6bba5-8b11-4c6d-bddc-728419699a71, lk-af4c6746-9449-4849-9838-03522eb0149f)

```text
Aan artikel 5.6.2.1.1 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt een paragraaf 5 toegevoegd, die luidt als volgt :
" § 5. Gedurende de periode, vermeld in artikel 14, § 2, 1°, 5, en artikel 15, § 2, van het samenwerkingsakkoord van 13 december 2002 tussen de Federale Staat, het Vlaamse Gewest, het Waalse Gewest en het Brusselse Hoofdstedelijke Gewest betreffende de uitvoering en financiering van bodemsanering van tankstations, zoals gewijzigd bij het Samenwerkingsakkoord van 9 februari 2007 tot wijziging van het samenwerkingsakkoord van 13 december 2002 tussen de Federale Staat, het Vlaams Gewest, het Waals Gewest en het Brussels Hoofdstedelijk Gewest betreffende de uitvoering en financiering van bodemsanering van tankstations, mag geen enkele omgevingsvergunning voor de exploitatie van een tankstation verleend worden op een terrein waarvoor een ontvankelijke aanvraag tot tussenkomst in het kader van sluiting, al dan niet bij wijze van overgangsmaatregel, bij het Fonds, vermeld in artikel 2, 13°, van het voormelde samenwerkingsakkoord, is ingediend. Dat verbod geldt evenwel niet als het mandaat van het voormelde Fonds eindigt alvorens de bodemsanering beëindigd is of als de erkenning van het Fonds opgeheven wordt.
De periode, vermeld in het eerste lid, waarin geen omgevingsvergunning voor de exploitatie afgeleverd mag worden, zal blijken uit het Bofas-attest, vermeld in addendum R6.5 van de addenda-bibliotheek die is opgenomen in bijlage 2 bij het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
Als uit het Bofas-attest, vermeld in addendum R6.5 van de addenda-bibliotheek die is opgenomen in bijlage 2 bij het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, blijkt dat voor het terrein bij het voormelde Fonds een ontvankelijke aanvraag tot tussenkomst in het kader van sluiting, al dan niet bij wijze van overgangsmaatregel, is ingediend waarbij de uitbating van het tankstation is stopgezet vóór 1 januari 1993, mag geen omgevingsvergunning voor de exploitatie afgeleverd worden, tenzij als bijlage bij het attest een document is bezorgd dat opgesteld is door de OVAM, waaruit blijkt dat de uitvoering van de bodemsanering niet wordt gehinderd door de nieuwe uitbating van het tankstation.".
```

### flemish-permit-government-decree-2015 p-fe4ddb1c50d055676705934a (context by lk-67a6bba5-8b11-4c6d-bddc-728419699a71, lk-af4c6746-9449-4849-9838-03522eb0149f)

```text
In artikel 5.6.2.3.8, § 1, en § 2, eerste lid, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt de zinsnede "afdeling, bevoegd voor milieuvergunningen" telkens vervangen door de zinsnede "afdeling Milieu, bevoegd voor de omgevingsvergunning".
```

### flemish-vlarem-ii-1995 p-057439a9494883b3b4b750ab (context by lk-783d48c6-357c-45fb-88ab-a2201ed648b3)

```text
ART. 5.17.3.3.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-aebfeaa35e2e35ad48ad398b (cited by lk-783d48c6-357c-45fb-88ab-a2201ed648b3)

```text
§1. Met behoud van de toepasing van het koninklijk besluit van 21 oktober 1968 betreffende de opslagplaatsen voor vloeibaar gemaakte handelspropaan, handelsbutaan of mengsels daarvan in vaste ongekoelde houders, gewijzigd bij latere koninklijke besluiten, is deze subafdeling van toepassing op de opslagplaatsen voor gevaarlijke gassen, vermeld in rubriek 17.1.2.2 van de indelingslijst, in vaste houders.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-bb132bcccdcf5aa0f9698a4a (cited by lk-783d48c6-357c-45fb-88ab-a2201ed648b3)

```text
§2. Behoudens wat bepaald is in artikel 5.17.3.3.17, is deze subafdeling niet van toepassing op de op 1 mei 1999 bestaande opslagplaatsen.
```

### flemish-vlarem-ii-1995 p-e1c7d90d00c103fc8f7291b2 (cited by lk-783d48c6-357c-45fb-88ab-a2201ed648b3)

```text
ART. 5.17.3.3.9. (vanaf 2017-02-23)
Vullen van de houders
```

### flemish-vlarem-ii-1995 p-0b005421b0bf524ab8e5bcd0 (cited by lk-783d48c6-357c-45fb-88ab-a2201ed648b3)

```text
§1. Nauwkeurige en schriftelijke onderrichtingen worden aan de aangestelde gegeven voor de verschillende te verrichten handelingen. Een aangestelde moet voortdurend aandachtig toezicht houden op de behandelingen die aan de gang zijn.
```

### flemish-vlarem-ii-1995 p-61bf4941f949521bf1d92da1 (context by lk-783d48c6-357c-45fb-88ab-a2201ed648b3)

```text
§2. Bij het vullen van de houders mag het percentage van vulling van de hierna opgegeven tabel in functie van de dichtheid van de vloeistof op 15 °C niet overschreden worden, het percentage van vulling zijnde het quotiënt van het gewicht van de ingehouden vloeistof en het gewicht water dat de houder zou kunnen bevatten:
1° maximaal percentage van vulling van de houders voor vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan:
Dichtheid van het gas of van het mengsel op 15 °C kg/l | bovengrondse houders | ingegraven houders alle inhoudsvermogens
| van 0 tot 4,5 m³ | groter dan 4,5 m³
0,497 - 0,504 | 41% | 44% | 45%
0,505 - 0,511 | 42% | 45% | 46%
0,512 - 0,520 | 43% | 46% | 47%
0,521 - 0,528 | 44% | 47% | 48%
0,529 - 0,537 | 45% | 48% | 49%
0,538 - 0,545 | 46% | 49% | 50%
0,546 - 0,553 | 47% | 50% | 51%
0,554 - 0,561 | 48% | 51% | 52%
0,562 - 0,568 | 49% | 52% | 53%
0,569 - 0,576 | 50% | 53% | 54%
0,577 - 0,585 | 51% | 54% | 55%
0,586 - 0,592 | 52% | 55% | 56%
0,593 - 0,601 | 53% | 56% | 57%
0,602 - 0,609 | 54% | 57% | 58%
0,610 - 0,618 | 55% | 58% | 59%
0,619 - 0,627 | 56% | 59% | 60%
```

### flemish-vlarem-ii-1995 p-fe78480dc4a2bd4933e81a44 (context by lk-783d48c6-357c-45fb-88ab-a2201ed648b3)

```text
ART. 5.17.3.3.2. (vanaf 2015-06-01)
Inrichting opslagplaatsen<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-5e6c12d37dc06a8a44cb0ee7 (context by lk-783d48c6-357c-45fb-88ab-a2201ed648b3)

```text
ART. 5.17.3.3.16. (vanaf 2017-02-23)
Inbedrijfstelling van de opslagplaatsen
De opslagplaatsen mogen niet in bedrijf gesteld worden alvorens de exploitant in het bezit is van een verslag, opgesteld door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, waaruit blijkt dat de opslagplaats voldoet aan de voorschriften van dit besluit alsmede aan de voorwaarden opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
De exploitant houdt het attest van goedkeuring van de houder en het verslag van onderzoek ter beschikking van de burgemeester en van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-5aaf83faa9b0096411424869 (cited by lk-783d48c6-357c-45fb-88ab-a2201ed648b3)

```text
ART. 5.17.3.3.17. (vanaf 2017-02-23)
Bestaande opslagplaatsen
De opslagplaatsen voor gevaarlijke gassen, vermeld in artikel 5.17.3.3.1, §2, beantwoorden aan de voorschriften van artikel 5.17.3.3.1, 5.17.3.3.2, 5.17.3.3.3, 5.17.3.3.8, 5.17.3.3.9, 5.17.3.3.10, 5.17.3.3.11, §§ 4, 5, 6, 7, 8 en 9, 5.17.3.3.12, 5.17.3.3.13, 5.17.3.3.14 en 5.17.3.3.15, alsook aan de volgende voorschriften:
1° de houder draagt de volgende identificatiemerken: nummer, maximum dienstdruk, proefdruk, letter E gevolgd door de datum van de proef en door de ijkstempel van de erkende milieudeskundige; deze merken worden er ten laatste ter gelegenheid van het eerste onderzoek van de erkende milieudeskundige op aangebracht, tenzij de houder reeds bij de bouw door een erkend milieudeskundige werd nagezien en voorzien is van de voormelde letter E gevolgd door de datum van de proef en de ijkstempel van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen; dit eerste onderzoek moet ten laatste binnen de termijnen, vermeld in artikel 5.17.3.3.8, na de datum van inwerkingtreding van dit besluit plaatshebben;
2° het onderzoek, vermeld in punt 1°, omvat:
a) het nazicht van de naleving van de voorschriften van dit besluit en van de voorwaarden opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit;
b) het nazien van de veiligheidstoestellen;
c) het onderzoek van de houder om zich ervan te verzekeren dat hij voldoende veiligheidswaarborgen biedt;
3° met het oog op dat eerste onderzoek bezorgt de eigenaar van de houder aan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen alle documenten die het mogelijk kunnen maken over de veiligheid van de houders te oordelen; bij gebrek aan bewijskrachtige documenten gaat de erkende milieudeskundige over tot een grondig onderzoek van de houder en tot elke andere controle die hij nodig acht; ter gelegenheid van dat onderzoek stelt de milieudeskundige een verslag op met zijn vaststellingen betreffende de naleving van de reglementaire voorschriften en van de opgelegde voorwaarden; hij bepaalt in dat verslag de termijn gedurende dewelke, naar zijn mening, de houder nog veilig kan gebruikt worden voordat hij aan een nieuw onderzoek moet onderworpen worden;
4° de exploitant houdt het eventuele attest van goedkeuring van de houder en het verslag van onderzoek ter beschikking van de burgemeester en van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-a1634b1c944b114de6e20a7b (context by lk-783d48c6-357c-45fb-88ab-a2201ed648b3)

```text
ART. 5.17.4.1.4. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-8650d85109c6ddb841583765 (context by lk-783d48c6-357c-45fb-88ab-a2201ed648b3)

```text
§3. Voor opslagplaatsen van gassen andere dan vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan in vaste, vacuüm-geïsoleerde tanks kunnen in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit scheidingsafstanden worden opgelegd die afwijken van deze vermeld in paragraaf 1.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-57aff57559f73a3e2e3e0faf (context by lk-783d48c6-357c-45fb-88ab-a2201ed648b3, lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246)

```text
ART. 264. (vanaf )
In artikel 5.17.2.12 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 7 maart 2008, 17 februari 2012 en 7 juni 2013, worden de volgende wijzigingen aangebracht:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° paragraaf 2 wordt vervangen door wat volgt:
“§2. Na een vakkundige herstelling mag de houder pas opnieuw in gebruik worden genomen als die een geslaagde dichtheidsbeproeving als vermeld in artikel 5.17.2.8, heeft ondergaan en er een attest werd afgeleverd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, of een bevoegd deskundige, of, voor de opslag van P3- of P4-producten die bestemd zijn voor de verwarming van gebouwen door een erkend stookolietechnicus. Daaruit moet ondubbelzinnig blijken dat de houder en de installatie voldoen aan de voorschriften van dit besluit.”;
2° in paragraaf 3 wordt het eerste lid vervangen door wat volgt:
“Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt, binnen een termijn van 36 maanden, de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.”;
3° in paragraaf 3, tweede lid, wordt de zin “Hierbij dienen de nodige maatregelen inzake explosiebeveiliging en voorkoming van grondwaterverontreiniging getroffen te worden.” vervangen door de zin “De nodige maatregelen worden getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen.”.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-bcd0a58f981c3076044fcd07 (cited by lk-783d48c6-357c-45fb-88ab-a2201ed648b3, lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246)

```text
ART. 265. (vanaf )
Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, afdeling 5.17.3, dat bestaat uit artikel 5.17.3.1 tot en met 5.17.3.20, vervangen door een afdeling dat bestaat uit artikel 5.17.3.1.1 tot en met 5.17.3.3.17:
“Afdeling 5.17.3. Opslagplaatsen voor gevaarlijke gassen
Subafdeling 5.17.3.1. Algemene bepalingen
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-be6b66204a952020300ca1ab (context by lk-783d48c6-357c-45fb-88ab-a2201ed648b3, lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246)

```text
Art. 5.17.3.1.1. §1. Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17.1.2 van de indelingslijst.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-8e1e4399a074920e3d0e5324 (context by lk-783d48c6-357c-45fb-88ab-a2201ed648b3)

```text
Art. 5.17.3.3.9. Vullen van de houders
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-429ff9b07b6f6873270d7613 (cited by lk-783d48c6-357c-45fb-88ab-a2201ed648b3)

```text
§1. Nauwkeurige en schriftelijke onderrichtingen worden aan de aangestelde gegeven voor de verschillende te verrichten handelingen. Een aangestelde moet voortdurend aandachtig toezicht houden op de behandelingen die aan de gang zijn.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-b6b2ca48a48ba7ee95f4b8f3 (context by lk-783d48c6-357c-45fb-88ab-a2201ed648b3)

```text
§2. Bij het vullen van de houders mag het percentage van vulling van de hierna opgegeven tabel in functie van de dichtheid van de vloeistof op 15 °C niet overschreden worden, het percentage van vulling zijnde het quotiënt van het gewicht van de ingehouden vloeistof en het gewicht water dat de houder zou kunnen bevatten:
1° maximaal percentage van vulling van de houders voor vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan:
Dichtheid van het gas of van het mengsel op 15 °C kg/l | bovengrondse houders | ingegraven houders alle inhoudsvermogens
| van 0 tot 4,5 m³ | groter dan 4,5 m³
0,497 - 0,504 | 41% | 44% | 45%
0,505 - 0,511 | 42% | 45% | 46%
0,512 - 0,520 | 43% | 46% | 47%
0,521 - 0,528 | 44% | 47% | 48%
0,529 - 0,537 | 45% | 48% | 49%
0,538 - 0,545 | 46% | 49% | 50%
0,546 - 0,553 | 47% | 50% | 51%
0,554 - 0,561 | 48% | 51% | 52%
0,562 - 0,568 | 49% | 52% | 53%
0,569 - 0,576 | 50% | 53% | 54%
0,577 - 0,585 | 51% | 54% | 55%
0,586 - 0,592 | 52% | 55% | 56%
0,593 - 0,601 | 53% | 56% | 57%
0,602 - 0,609 | 54% | 57% | 58%
0,610 - 0,618 | 55% | 58% | 59%
0,619 - 0,627 | 56% | 59% | 60%
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-c6b77611c9c1c61a287a7beb (context by lk-783d48c6-357c-45fb-88ab-a2201ed648b3)

```text
Art. 5.17.3.2.11. Verplaatsbare recipiënten
Subafdeling 5.16.4.2 is van toepassing op de verplaatsbare recipiënten aanwezig of opgeslagen in de inrichting.
Subafdeling 5.17.3.3. Opslagplaatsen voor gevaarlijke gassen in vaste reservoirs
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-7e14369cc7bc93d5aa8a9f22 (cited by lk-783d48c6-357c-45fb-88ab-a2201ed648b3)

```text
Art. 5.17.3.3.1. §1. Met behoud van de toepasing van het koninklijk besluit van 21 oktober 1968 betreffende de opslagplaatsen voor vloeibaar gemaakte handelspropaan, handelsbutaan of mengsels daarvan in vaste ongekoelde houders, gewijzigd bij latere koninklijke besluiten, is deze subafdeling van toepassing op de opslagplaatsen voor gevaarlijke gassen, vermeld in rubriek 17.1.2.2 van de indelingslijst, in vaste houders.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-c2484522f6c12f1560a8a565 (context by lk-783d48c6-357c-45fb-88ab-a2201ed648b3)

```text
§2. Behoudens wat bepaald is in artikel 5.17.3.3.17, is deze subafdeling niet van toepassing op de op 1 mei 1999 bestaande opslagplaatsen.
```

### flemish-permit-government-decree-2015 p-0dcc826691a7cf1bbfb13c9e (context by lk-783d48c6-357c-45fb-88ab-a2201ed648b3)

```text
In artikel 5.17.3.3.3, § 3, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord "milieuvergunning" vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit".
```

### flemish-permit-government-decree-2015 p-5a7940466f58594169c549cc (cited by lk-783d48c6-357c-45fb-88ab-a2201ed648b3)

```text
In artikel 5.17.3.3.9, § 4, eerste lid, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord "milieuvergunning" vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit".
```

### flemish-permit-government-decree-2015 p-b9baf9979fff845ff76d7256 (context by lk-783d48c6-357c-45fb-88ab-a2201ed648b3)

```text
In artikel 5.17.3.3.12, § 3, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt de zinsnede "afdeling, bevoegd voor milieuvergunningen" vervangen door de zinsnede "afdeling Milieu, bevoegd voor de omgevingsvergunning".
```

### flemish-permit-government-decree-2015 p-4c98356f99a2da63cb233fcc (context by lk-783d48c6-357c-45fb-88ab-a2201ed648b3)

```text
In artikel 5.17.3.3.16, eerste lid, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord "milieuvergunning" vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit".
```

### flemish-permit-government-decree-2015 p-77474c0f6836562cba0875e5 (cited by lk-783d48c6-357c-45fb-88ab-a2201ed648b3)

```text
In artikel 5.17.3.3.17, 2°, a), van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord "milieuvergunning" vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit".
```

### flemish-permit-government-decree-2015 p-6ed65f47c9222171d32afcdb (context by lk-783d48c6-357c-45fb-88ab-a2201ed648b3)

```text
In artikel 5.17.4.1.3, § 1, § 3 en § 4, van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord "milieuvergunning" telkens vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit".
```

### flemish-energy-decree-2009 p-1efe61c28f2d8c5a7b11cbe0 (context by lk-95728c1e-019a-4182-af22-1bacffeb82ea)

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

### flemish-energy-decree-2009 p-f28ad64ee1298d5f55e8ca7d (cited by lk-95728c1e-019a-4182-af22-1bacffeb82ea)

```text
§ 2. Iedereen die een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid in volle eigendom verkoopt, ruilt, schenkt of inbrengt in een rechtspersoon of hierop een opstalrecht of erfpachtrecht vestigt of overdraagt, moet in de hieraan verbonden publiciteit vermelden dat er verplichtingen gelden als vermeld in paragraaf 1.
Iedereen die voor een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid een onderhandse overeenkomst voor één van de rechtshandelingen, vermeld in paragraaf 2, eerste lid, opmaakt, moet vermelden dat voor het residentieel gebouw of het niet-residentieel gebouw of de niet-residentiële gebouweenheid verplichtingen gelden als vermeld in paragraaf 1.
De instrumenterende ambtenaar die voor een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid een authentieke akte voor één van de rechtshandelingen, vermeld in paragraaf 2, eerste lid, opmaakt, moet vermelden welke verplichtingen, als vermeld in paragraaf 1, gelden voor het residentieel gebouw of het niet-residentieel gebouw of de niet-residentiële gebouweenheid.
De Vlaamse Regering kan aan de instrumenterende ambtenaar, de personen, vermeld in het eerste lid, en aan derden verplichtingen opleggen in het kader van de uitvoering van de verplichtingen, vermeld in het eerste tot en met derde lid.
```

### flemish-energy-decree-2009 p-16da8dfe6a2187ba8f4ebe7b (context by lk-95728c1e-019a-4182-af22-1bacffeb82ea)

```text
De Vlaamse Regering kan verplichtingen opleggen aan elke beheerder van een warmte- of koudenet, beheerder van een waterstofleiding of -net voor de distributie of het vervoer van waterstof, beheerder van een kleinschalige waterstofopslaginstallatie, beheerder van een distributienet, transmissienet, aardgasdistributienet, vervoersnet, gesloten distributienet, directe lijn, directe leiding, privédistributienet en net als vermeld in artikel 2, 41° en 42°, van de federale Elektriciteitswet, elke waterstofproducent en verbruiker van waterstof, elke energieverbruiker met een verbruik van minstens 10 terajoule, elke energieleverancier en elke exploitant van een energie-opwekkingsinstallatie, om het VEKA accurate, volledige en consistente mededeling te doen van noodzakelijke gegevens voor het opmaken van het energierapport en voor de onderbouwing van het Vlaamse beleid inzake rationeel energiegebruik, hernieuwbare energiebronnen en klimaatverandering en voor het sociale energiebeleid. De Vlaamse Regering legt de eisen vast inzake accuraatheid, volledigheid en consistentie. De te verstrekken gegevens hebben minstens betrekking op :
1° de afname en het verbruik van energie door objectief omschreven categorieën van afnemers van elektriciteit, aardgas, thermische energie en andere energiebronnen en het verbruiksprofiel van die afnemers;
2° de kenmerken van energie-opwekkingsinstallaties en de hoeveelheid verwerkte en opgewekte energie in die installaties;
3° de hoeveelheid waterstof verbruikt door een rechtspersoon, evenals de wijze waarop die werd geproduceerd;
4° de hoeveelheid waterstof geproduceerd door een waterstofproducent, evenals de wijze waarop die werd geproduceerd;
5° de hoeveelheid waterstof geïnjecteerd op of afgenomen van een waterstofleiding of -net, evenals de wijze waarop die werd geproduceerd;
6° de hoeveelheid waterstof opgeslagen in of afgenomen van een klein- schalige waterstofopslaginstallatie, evenals de wijze waarop die werd geproduceerd.
De Vlaamse Regering bepaalt de categorie-indeling, de rapporteringstermijn en -wijze van de gegevens.
```

### flemish-energy-decree-2010 p-d5682d0fd52f5d7b03b74318 (context by lk-980fbcef-94d1-415d-b74d-63853d1810e8)

```text
...
```

### flemish-vlarem-ii-1995 p-c444b89cb826f3da222a769a (context by lk-af4c6746-9449-4849-9838-03522eb0149f)

```text
§1. De exploitant van een tankenpark houdt op oordeelkundige plaatsen in de inrichting een dossier ter beschikking van de bevoegde brandweer met ten minste de volgende gegevens:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° een plan van het tankenpark en de toegangswegen;
2° een beschrijving van de brandbestrijdingsmiddelen met aanduiding ervan op een plan;
3° een beschrijving van de opgeslagen producten met de voornaamste fysische en chemische eigenschappen (gevarenkaarten) met indien van toepassing de vermelding van de indeling volgens de CLP-verordening, van het UN- nummer en van de ADR-code;
4° het waterinhoudsvermogen van de houders;
5° de samenstelling van de eventuele eigen brandweerdienst.
Elke andere evenwaardige manier van informatieverstrekking is toegelaten mits het akkoord van de toezichthouder en van de bevoegde brandweer.
```

### flemish-vlarem-ii-1995 p-874aba393bb5bf67bb21fab4 (cited by lk-af4c6746-9449-4849-9838-03522eb0149f)

```text
ART. 5.6.2.1.2. (vanaf 2015-06-01)
Met behoud van de toepassing van de voorschriften van dit besluit, worden de nodige maatregelen getroffen om het morsen van vloeibare brandstoffen, verontreiniging van de bodem, het grond- en oppervlaktewater te voorkomen.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
In geval van een incident worden onmiddellijk doeltreffende maatregelen getroffen om de verspreiding van vloeibare brandstoffen te voorkomen.
```

### flemish-vlarem-ii-1995 p-d8bdc4b891ce8b874cbec670 (context by lk-af4c6746-9449-4849-9838-03522eb0149f)

```text
ART. 5.6.2.1.3. (vanaf 2015-06-01)
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-baac73984b5664a97157dbaa (context by lk-af4c6746-9449-4849-9838-03522eb0149f)

```text
§4. Paragraaf 2 en 3 zijn niet van toepassing op brandstofverdeelinstallaties behorend tot het “in lijn”- of “lopende band”-systeem van autoassemblagebedrijven waar de nieuwe geassembleerde benzineauto's voor de eerste maal getankt worden.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-fa9353fa300e7194e7e68bd7 (cited by lk-af4c6746-9449-4849-9838-03522eb0149f)

```text
Art. 5.6.2.1.2. Met behoud van de toepassing van de voorschriften van dit besluit, worden de nodige maatregelen getroffen om het morsen van vloeibare brandstoffen, verontreiniging van de bodem, het grond- en oppervlaktewater te voorkomen.
In geval van een incident worden onmiddellijk doeltreffende maatregelen getroffen om de verspreiding van vloeibare brandstoffen te voorkomen.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-5736958c57c6522434bc9aea (context by lk-af4c6746-9449-4849-9838-03522eb0149f)

```text
Art. 5.6.2.1.3. §1. De elektrische installaties, toestellen en verlichtingstoestellen beantwoorden aan de voorschriften van de Codex voor het Welzijn op het Werk en van het AREI (Algemeen Reglement op de Elektrische Installaties), in het bijzonder de artikelen die handelen over ruimten waarin een ontplofbare atmosfeer kan ontstaan. Deze installaties kunnen vanuit een veilige en steeds gemakkelijk te bereiken plaats manueel worden stilgelegd.
```

### flemish-vlarem-ii-1995 p-cf269740a315d1ba46418cc0 (context by lk-d2a01470-0c92-4018-870b-32f6f757d15f)

```text
ART. 6.5.5.3. (vanaf 2025-01-01)
...
```

### flemish-vlarem-ii-1995 p-b8f16aefaeada2b9395b98f4 (cited by lk-d2a01470-0c92-4018-870b-32f6f757d15f)

```text
ART. 6.5.5.4. (vanaf 2025-01-01)
De exploitant dient er zorg voor te dragen dat de opslaginstallatie steeds in goede staat van werking en onderhoud verkeert en in het bijzonder dat elke verontreiniging van het milieu wordt voorkomen. Hij draagt er zorg voor dat de merkplaat steeds leesbaar blijft.
Indien zich een verontreiniging voordoet of lekkage vastgesteld of vermoed wordt, dienen onverwijld alle maatregelen genomen om de schade en verstoring van het milieu te beperken. Indien verdere verontreiniging van bodem en grondwater niet onmiddellijk tegengehouden kan worden, wordt de opslaginstallatie buiten gebruik gesteld en wordt de houder gereinigd en geledigd. In dit laatste geval wordt de toezichthouder, en, als het gaat om houders die zich bevinden in waterwingebied of een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook de betrokken drinkwatermaatschappij, onmiddellijk verwittigd.
Na vakkundige herstelling mag de houder slechts opnieuw in gebruik worden genomen nadat een attest is afgeleverd door een erkende technicus. Rechtstreeks in de grond ingegraven houders dienen een geslaagde dichtheidsbeproeving als vermeld in artikel 6.5.5.1, §2, 8° te hebben ondergaan.
Uit het attest moet ondubbelzinnig blijken dat de houder en de installatie voldoen aan de voorschriften van dit hoofdstuk.
```

### flemish-vlarem-ii-1995 p-a430c144d87dbdee2cd50dd1 (context by lk-d2a01470-0c92-4018-870b-32f6f757d15f)

```text
ART. 6.5.5.5. (vanaf 2025-01-01)
Met behoud van de toepassing van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen worden de houders van een opslaginstallatie die de eigenaar definitief buiten gebruik stelt, binnen 36 maanden na de buitengebruikstelling, geledigd en gereinigd.
Als de bovengrondse houder ook wordt verwijderd, stelt de erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen vanaf 1 oktober 2019 een attest op waaruit ondubbelzinnig blijkt dat de buitengebruikstelling is uitgevoerd volgens de regels van het vak. Dat attest vermeldt bovendien de naam en het erkenningsnummer van de erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
Rechtstreeks in de grond ingegraven houders worden verwijderd. Als het onmogelijk is om de houder te verwijderen, wordt in overleg met een erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen de houder gevuld met zand, schuim of een ander inert materiaal. Alle nodige maatregelen worden genomen om milieuverontreiniging te voorkomen.
Naar aanleiding van de buitengebruikstelling van de rechtstreeks in de grond ingegraven houder stelt de erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen vanaf 1 maart 2009 een attest op waaruit ondubbelzinnig blijkt dat de buitengebruikstelling is uitgevoerd volgens de regels van het vak. Als de houder wordt opgevuld, motiveert de erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen op het attest waarom de houder niet kan worden verwijderd. Het attest vermeldt bovendien de naam en het erkenningsnummer van de erkende technicus. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-03e73f6c3f5f174fa8148992 (context by lk-d2a01470-0c92-4018-870b-32f6f757d15f)

```text
§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
Bij materiële onmogelijkheid tot verwijderen van de houder, wordt binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of met een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd, gereinigd en worden de nodige maatregelen getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen..
Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig moet blijken dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-0f774482b41e248fe316019b (cited by lk-d2a01470-0c92-4018-870b-32f6f757d15f)

```text
ART. 6.5.1.1. (vanaf 2025-01-01)
De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt.
De opslaginstallaties en hun onderdelen dienen gebouwd, getransporteerd, geplaatst en aangesloten volgens bijlage 5.17.2 en de toepasselijke codes van goede praktijk.
```

### flemish-vlarem-ii-1995 p-28bbdbf39532d9e4451d2714 (context by lk-d2a01470-0c92-4018-870b-32f6f757d15f)

```text
ART. 6.5.1.3. (vanaf 2025-01-01)
De houder is uitgerust met:
1° een van de volgende systemen conform bijlage 5.17.7:
a) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld, en dat hoorbaar is voor de leverancier. Het voormelde systeem kan mechanisch of elektronisch zijn. Een houder die geplaatst is voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2035;
b) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Het voormelde systeem kan mechanisch of elektronisch zijn;
2° een ontluchtingssysteem dat uitmondt op een plaats waar de mogelijke hinder voor de buurt zo beperkt mogelijk is. Alle nodige maatregelen worden getroffen om waterinfiltratie via het ontluchtingssysteem te voorkomen;
3° een mogelijkheid tot peilmeting.
```

### flemish-environment-amendment-decree-2016-03-18 p-e8e5496c2f9f32a233af4005 (context by lk-d2a01470-0c92-4018-870b-32f6f757d15f)

```text
ART 158. (vanaf 2016-09-05)
In het opschrift van hoofdstuk 6.5 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord "waterinhoud" vervangen door het woord "inhoud".
```

### flemish-environment-amendment-decree-2016-03-18 p-d24af76ddcefa5685de029a0 (cited by lk-d2a01470-0c92-4018-870b-32f6f757d15f)

```text
ART 159. (vanaf 2016-09-05)
In artikel 6.5.1.1 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord "waterinhoud" vervangen door het woord "inhoud".
```

### flemish-environment-amendment-decree-2016-03-18 p-cbfbf4c5c2190501d68a89d4 (context by lk-d2a01470-0c92-4018-870b-32f6f757d15f)

```text
ART 160. (vanaf 2016-09-05)
In artikel 6.5.4.1 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 19 september 2008 en gewijzigd bij het besluit van de Vlaamse Regering van 1 maart 2013, worden de woorden "erkende technicus" telkens vervangen door de woorden "erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen".
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-59c07e5d54f14ca5e0d77278 (context by lk-d2a01470-0c92-4018-870b-32f6f757d15f)

```text
Artikel 6.5.5.3 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 19 september 2008 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 24 juni 2022, wordt opgeheven.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-bc56fe7802fbeb11062cfd4a (cited by lk-d2a01470-0c92-4018-870b-32f6f757d15f)

```text
ART 63. (vanaf 2025-01-01)
In artikel 6.5.5.4 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 19 september 2008 en gewijzigd bij het besluit van de Vlaamse Regering van 7 juni 2013, worden de volgende wijzigingen aangebracht:
1° in het tweede lid worden tussen de woorden “de houder” en het woord “geledigd” de woorden “gereinigd en” ingevoegd, en wordt tussen het woord “toezichthouder” en het woord “onmiddellijk” de zinsnede “, en, als het gaat om houders die zich bevinden in waterwingebied of een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook de betrokken drinkwatermaatschappij,” ingevoegd;
2° het derde lid wordt opgeheven;
3° in het bestaande vierde lid, dat het derde lid wordt, wordt de zinsnede “als vermeld in artikel 6.5.5.3” vervangen door de zinsnede “als vermeld in artikel 6.5.5.1, §2, 8°”.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-1c3c24829532e6fa3be268a8 (context by lk-d2a01470-0c92-4018-870b-32f6f757d15f)

```text
ART 64. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-d4941f6aa4c446ddd06c07f0 (context by lk-d2a01470-0c92-4018-870b-32f6f757d15f)

```text
ART 50. (vanaf 2025-01-01)
Aan artikel 5.17.4.3.21, §3, derde lid, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt de volgende zin toegevoegd:
“De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.”.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-4c596267cc4290e44a28ea3f (cited by lk-d2a01470-0c92-4018-870b-32f6f757d15f)

```text
ART 51. (vanaf 2025-01-01)
In artikel 6.5.1.1 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 19 september 2008 en gewijzigd bij de besluiten van de Vlaamse Regering van 16 mei 2014 en 18 maart 2016, worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden de woorden “waarschuwings- of beveiligingssysteem” vervangen door de woorden “het systeem tegen overvulling”;
2° in het tweede lid wordt tussen het woord “volgens” en de woorden “de toepasselijke codes” de zinsnede “bijlage 5.17.2 en” ingevoegd.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-78be6ac89135b335565689c5 (context by lk-d2a01470-0c92-4018-870b-32f6f757d15f)

```text
ART 52. (vanaf 2025-01-01)
```

### flemish-energy-decree-2010 p-a6ed129b25d42fd3032830cf (context by lk-fa710dd1-de81-4f31-94ea-a18eec06d186; excerpt; retrieve the complete passage with source.passages)

```text
b) over de nodige expertise en kritische capaciteit beschikken op technisch, juridisch, financieel en boekhoudkundig vlak;
c) kunnen werken volgens het derde investeerderprincipe en fungeren als lokale ESCO in het kader van de financiering van tussenkomsten voor de doelgroep;
d) de sociale begeleiding van de doelgroep kunnen garanderen;
34° energie-intensieve vestiging: een vestiging van een onderneming, niet-commerciële instelling of publiekrechtelijke rechtspersoon met een jaarlijks finaal energiegebruik van ten minste 0,1 PJ;
35° energieprestatiecertificaat bij de bouw : het certificaat waarin het resultaat is vermeld van de berekening van de totale energie-efficiëntie van een nieuw gebouw, uitgedrukt in een of meer numerieke indicatoren;
35° /1 ...;
35° /2 energieprestatiecertificaat kleine niet-residentiële gebouwen: het certificaat waarin het resultaat is vermeld van de berekening van de totale energie-efficiëntie van een bestaand kleine niet-residentiële eenheid, uitgedrukt in een of meer numerieke indicatoren;
35° /3 energieprestatiecertificaat gemeenschappelijke delen: het certificaat waarin het resultaat is vermeld van de berekening van de energie-efficiëntie van de gemeenschappelijke delen van een bestaand appartementsgebouw, uitgedrukt in één of meer numerieke indicatoren;
36° energieprestatiecertificaat niet-residentiële gebouwen: het certificaat waarin het resultaat is vermeld van de bepaling van de totale energie-efficiëntie van een bestaand niet-residentieel gebouw of een bestaande niet-residentiële eenheid, uitgedrukt in een of meer numerieke indicatoren;
37° energieprestatiecertificaat residentiële gebouwen : het certificaat waarin het resultaat is vermeld van de berekening van de totale energie-efficiëntie van een bestaand residentieel gebouw of een bestaande residentiële eenheid, uitgedrukt in één of meer numerieke indicatoren
38° energiescan: een doorlichting die, op basis van een bezoek ter plaatse, een eerste beeld geeft van de energiesituatie en het energiebesparingspotentieel op het vlak van gebouwschil, verwarming, sanitair warm water, verlichting, elektrische apparaten en gedrag, en waarbij tijdens het eerste bezoek de energiefactuur kan worden gescreend met het oog op optimalisatie op basis van onder meer een leveranciersvergelijking, premies voor energiebesparende investeringen kunnen worden toegelicht en op de plaatsen waar dat zinvol wordt geacht, spaarlampen, een spaardouchekop, radiatorfolie, buisisolatie, tochtstrips, een timer voor een waterboiler, een stroomverdeeldoos met schakelaar kunnen worden geplaatst en radiatoren kunnen worden ontlucht, of een daaropvolgende dienstverlening ofwel eenmalig een dienstverlening gericht op begeleiding op maat voor kwetsbare groepen ofwel dienstverlening gericht op begeleiding bij de uitvoering van energiebesparende investeringen. In tegenstelling tot het eerste type dienstverlening kan het tweede type dienstverlening wel meerdere malen uitgevoerd worden op voorwaarde dat hierbij telkens andere soorten investeringen beoogd worden;
39° energiezorgsysteem : een systeem dat systematisch het energieverbruik in eigen beheer controleert en dat tot eenvoudige ingrepen leidt om onnodig energieverbruik te vermijden en het duurzame energiebeleid te versterken. De energieboekhouding vormt het geraamte van energiezorg. Een energieaudit van een of meer entiteiten kan ook een onderdeel zijn van een energiezorgsysteem voor zover de resultaten ervan leiden tot concrete besparingsmaatregelen met controleerbare effecten. Ook de effectieve besparingsmaatregelen vormen een onderdeel van een energiezorgsysteem;
40° EPB-haalbaarheidsstudie : studie waaruit blijkt dat de technische, milieukundige en economische haalbaarheid van alternatieve energiesystemen voor de start van de bouw in aanmerking werd genomen;
40/1° EPN-eenheid : elke eenheid van aangrenzende lokalen die in hetzelfde gebouw liggen, die het voorwerp zijn van werken van dezelfde aard, die ontworpen of aangepast zijn om afzonderlijk te worden gebruikt en die een niet-residentiële bestemming hebben met uitzondering van industriële gebouwen;
40/2° EPW-eenheid : elke eenheid van aangrenzende lokalen die in hetzelfde gebouw liggen, die het voorwerp zijn van werken van dezelfde aard, die ontworpen of aangepast zijn om afzonderlijk te worden gebruikt, die een residentiële bestemming hebben en slechts één wooneenheid bevatten;
40° /3 ESCO : voor de toepassing van titel VII, hoofdstuk IX van dit besluit is het energiehuis de ESCO, en werkt volgens het derde-investeerdersprincipe voor de prioritaire doelgroep en waarbij de terugbetaling van de energielening gebeurt op basis van de terugverdientijd van de investering;
40° /3/1° expertisedossier: een dossier over de aanvraag tot toekenning van groenestroomcertificaten, warmte-krachtcertificaten en garanties van oorsprong aan een warmte-krachtinstallatie of installatie die elektriciteit produceert uit hernieuwbare energiebronnen, met uitzondering van zonne-energie, met inbegrip van de wijzigingen, rapporteringen en controles in dit dossier na de goedkeuring ervan;
40/4° externe koudelevering : voor de toepassing van titel IX worden volgende gevallen als externe koudelevering beschouwd : de distributie van thermische energie in de vorm van gekoelde vloeistoffen of gassen vanuit één of meerdere productie-installaties via een netwerk dat verbonden is met minstens twee gebouwen waarvan minstens één zich niet op de eigen site bevindt, voor het koelen van ruimten of processen;
40/5° externe warmtelevering : voor de toepassing van titel IX worden volgende gevallen als externe warmtelevering beschouwd : de distributie van thermische energie in de vorm van opgewarmde vloeistoffen of gassen vanuit één of meerdere productie-installaties via een netwerk dat verbonden is met minstens twee gebouwen waarvan minstens één zich niet op de eigen site bevindt, voor het verwarmen van ruimten of processen;
40° /6 factureringsinformatie: de informatie die word
[... 78 more characters]
```

### flemish-energy-decree-2010 p-fefdee3c1a89aaa44de7fa6c (cited by lk-fa710dd1-de81-4f31-94ea-a18eec06d186)

```text
41° feitelijke waarde: de broeikasgasemissiereductie die bereikt wordt met bepaalde of met alle stappen van een specifiek productieproces voor vloeibare biomassa of biomassabrandstof. Ze wordt berekend conform de methode, vermeld in deel B van bijlage XI, die bij dit besluit is gevoegd;
41°/1 finaal energiegebruik: wat hoofdstuk V van titel VI betreft: het energetische eindverbruik van energiedragers waarbij de energie-inhoud ervan benut wordt in een vestiging van een onderneming, niet-commerciële instelling of publiekrechtelijke rechtspersoon;
41°/2 fotovoltaïsch-thermische installatie: een installatie die bestaat uit zonnepanelen die elektriciteit en nuttige warmte opwekt;
42° gasvormige biomassa: een gasvormige brandstof voor andere energiedoeleinden dan vervoer, waaronder elektriciteit, verwarming en koeling, die geproduceerd is uit biomassa;
43° ...;
44° gebouw:
a) voor de toepassing van titel VI, hoofdstuk IV, afdeling I, titel VIII, titel IX en titel IX/1, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt en waarvoor energie verbruikt wordt om een specifieke binnentemperatuur te bereiken;
b) in afwijking van a), voor de toepassing van artikel 6.4.1/5/2, § 3, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt en waar geen gebouwgebonden warmteafgiftetoestel voorzien is;
c) in afwijking van a), voor de toepassing van artikel 6.4.1/1/2, 6.4.1/5/2, § 1, § 2 en § 4 en artikel 7.14.1, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt;
44° /1 gebouweenheid: de kleinste eenheid binnen een gebouw die voldoet aan al de volgende voorwaarden:
a) geschikt zijn voor woon-, bedrijfsmatige, of recreatieve doeleinden of een gemeenschappelijk deel zijn;
b) ontsloten worden via een eigen afsluitbare toegang vanaf de openbare weg, een erf of een gedeelde circulatieruimte;
c) in functioneel opzicht zelfstandig zijn;
45° geconcentreerde zonnethermie-installatie: een installatie die ingestraalde zonne-energie concentreert voor nuttige toepassing door van reflecterende oppervlakken gebruik te maken;
46° ...
46/2° gedeeltelijke herbouw: het bouwen van een nieuw gebouw na voorafgaande sloopwerken van een deel van een bestaand gebouw, al dan niet gecombineerd met de renovatie van overblijvende delen van het bestaande gebouw, waarbij het nieuwe deel een beschermd volume heeft dat groter is dan 800m3 of minstens een wooneenheid bevat of een renovatie van een bestaand gebouw, waarbij minstens 75% van de scheidingsconstructies die het totale beschermd volume van het gebouw na de werken omhullen en die grenzen aan de buitenomgeving, nieuw zijn;
47° gezondheidsvoorziening : een organisatie die erkend is door de Vlaamse Gemeenschap en activiteiten uitoefent op het gebied van de zorgverstrekking, de gezondheidsopvoeding en de preventieve gezondheidszorg, vermeld in artikel 5, § 1, I, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen, met uitzondering van de voorzieningen werkzaam op het vlak van de medisch verantwoorde sportbeoefening;
47° /1 grote niet-residentiële eenheid: een niet-residentiële eenheid die geen kleine niet-residentiële eenheid is;
47°/1/1 herbebossing: het herstel van een bosareaal langs natuurlijke of kunstmatige weg, nadat de vorige begroeiing door het omhakken ervan of als gevolg van natuurlijke oorzaken, zoals brand of storm, is verwijderd;
47/2° herbouw: het bouwen van een nieuw gebouw na de voorafgaande volledige sloop van een bestaand gebouw;
```

### flemish-energy-decree-2010 p-13a618f326bae84e2b8c23e0 (context by lk-fa710dd1-de81-4f31-94ea-a18eec06d186)

```text
47° /2/1 hoofdbestemming: voor een gebouweenheid die bestaat uit verschillende gebouwdelen met een verschillende bestemming, wordt de hoofdbestemming van de gebouweenheid bepaald op basis van de totale bruikbare vloeroppervlakte die ingenomen is door elke bestemming in de gebouweenheid. Als gebouwdelen met de bestemming industrie meer dan 70% van de bruikbare vloeroppervlakte innemen, is de hoofdbestemming industrie. In alle andere gevallen wordt de hoofdbestemming gelijkgesteld aan de bestemming van de gebouwdelen met een andere bestemming dan industrie die de grootste bruikbare vloeroppervlakte beslaan. Als er geen grootste bruikbare vloeroppervlakte bepaald kan worden, is de hoofdbestemming niet residentieel;
47° /3 hoofdkrediet: een hypothecair krediet met een onroerende bestemming, als vermeld in artikel I.9, 53/1°, van het Wetboek van economisch recht, dat uitsluitend of hoofdzakelijk bestemd is om het verwerven van woningen of appartementen te financieren, en dat wanneer er in dit kader meerdere kredieten werden afgesloten aan de volgende cumulatieve voorwaarden voldoet:
a) het hoofdkrediet kan nooit een overbruggingskrediet zijn;
b) het hoofdkrediet is het krediet dat betrekking heeft op het hoogste bedrag;
47° /3/1 horizontale dakoppervlakte: voor de toepassing van titel VI, hoofdstuk VII, de oppervlakte van de projectie van de buitenafmetingen van de overdekte constructie op een horizontaal vlak;
47/4° houtplantage: bos bestaande uit gelijkjarige bomen van één of enkele soorten, meestal exoten, aangelegd in een gelijkmatig verband door planten of zaaien met houtproductie als doel;
48° huishoudelijke eindafnemer : ofwel elke natuurlijke persoon die elektriciteit afneemt om te voorzien in zijn behoeften of die van de personen die samen met hem in de woning in kwestie verblijven, behalve als het leveringscontract voor de levering van elektriciteit op het afnamepunt in kwestie werd gesloten door een rechtspersoon, ofwel de eigenaar van de woning in kwestie, behalve als het leveringscontract voor de levering van elektriciteit op het afnamepunt in kwestie werd gesloten door een rechtspersoon;
48° /0 hypothecair krediet: een hypothecair krediet als vermeld in artikel I.9, 53/1°, van het Wetboek van economisch recht;
48/1° individuele verbruiksmeter voor het warmte-, koelings- of warmwaterverbruik: een instrument dat ontworpen is om het verbruik van verwarming, koeling en warm water in een eenheid te meten, op te slaan en weer te geven;
49° industrieel gebouw : gebouw dat bestemd is voor de productie, de bewerking, de opslag of manipulatie van goederen;
50° ingrijpende energetische renovatie : een functiewijziging met een beschermd volume groter dan 800 m3 of een renovatie waarbij minstens de opwekkers om een specifiek binnenklimaat te realiseren volledig worden vervangen en minstens 75% van de bestaande en nieuwe scheidingsconstructies die het beschermd volume omhullen en die grenzen aan de buitenomgeving worden geïsoleerd, voor zover het geen ontmanteling, gedeeltelijke herbouw of herbouw betreft;
50° /1 ingrijpende renovatie: voor de toepassing van titel IX/1, de renovatie van een gebouw of parkeergebouw, waarbij meer dan 25% van de oppervlakte van de bouwschil een renovatie ondergaat;
51° inspectieprotocol niet-residentieel: het document dat de minister bepaalt en dat de werkwijze vastlegt voor de opmaak van het EPC. De minister bepaalt minstens op welke wijze de inspectie ter plaatse wordt uitgevoerd, op welke wijze het projectdossier wordt samengesteld alsook de manier waarop de energiedeskundige type D de gegevens op een uniforme manier moet verzamelen, meten en omzetten bij gebruik van de certificatiesoftware niet-residentieel;
52° inspectieprotocol residentieel : het document dat de minister bepaalt en dat de werkwijze vastlegt voor de opmaak van het EPC. De minister bepaalt minstens op welke wijze de inspectie ter plaatse wordt uitgevoerd, op welke wijze het projectdossier wordt samengesteld alsook de manier waarop de energiedeskundige type A de gegevens op een uniforme manier moet verzamelen, meten en omzetten bij gebruik van de certificatiesoftware residentieel;
53° Inspectieprotocol : inspectieprotocol residentieel of inspectieprotocol niet-residentieel;
53° /1 integraal milieujaarverslag: het verslag waarvan het model is opgenomen in bijlage I die gevoegd is bij het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag;
54° intern verzelfstandigd agentschap: een agentschap als vermeld in artikel III.1, tweede lid, van het bestuursdecreet van 7 december 2018;
55° inventaris van het bouwkundig erfgoed : de inventaris van het bouwkundig erfgoed, vermeld in artikel 4.1.1 van het Onroerenderfgoeddecreet van 12 juli 2013;
55° /1 investeerder: de natuurlijke persoon of rechtspersoon die de werkzaamheden financiert en aan wie de facturen voor de werkzaamheden gericht zijn
56° kantoorgebouw : gebouw dat bestemd is voor een dienstverleningsfunctie, waarin voornamelijk administratief werk wordt verricht, en waaronder ook de gebouwen vallen die bestemd zijn om te worden gebruikt voor de uitoefening van een vrij beroep als vermeld in artikel I.8, 35° van het Wetboek van economisch recht (tweede vermelding);
```

### flemish-energy-decree-2010 p-00fe90f3698c193dcca0fcde (cited by lk-fa710dd1-de81-4f31-94ea-a18eec06d186)

```text
56/2° gesloten industrieel net: gesloten industrieel net, vermeld in artikel 2, 41° van de wet van 29 april 1999 betreffende de organisatie van de elektriciteitsmarkt;";
57° kengetal niet-residentieel : de verhouding tussen enerzijds het primaire energieverbruik dat nodig is voor onder meer de verwarming, de sanitaire warmwatervoorziening, de koeling, de ventilatie en de ingebouwde lichtinstallatie van een niet-residentieel gebouw, en anderzijds de bruikbare vloeroppervlakte van het niet-residentiële gebouw, namelijk de som van de brutovloeroppervlakten van alle vloerniveaus binnen het beschermde volume van het niet-residentiële gebouw, zoals berekend volgens de door het VEKA vastgelegde specificaties;
58° kengetal publiek : de verhouding tussen enerzijds het bijgehouden gemeten globaal energieverbruik voor de verwarming, de warmtapwatervoorziening, de koeling, de ventilatie, de verlichting van een publiek gebouw en andere energieverbruik, en anderzijds de bruikbare vloeroppervlakte van het publieke gebouw;
59° kengetal residentieel : de verhouding tussen enerzijds het primair energieverbruik dat nodig is voor de verwarming, de sanitairwarmwatervoorziening, de koeling en de ventilatie van een residentieel gebouw, en anderzijds de bruikbare vloeroppervlakte van het residentiële gebouw, namelijk de som van de brutovloeroppervlakten van alle vloerniveaus binnen het beschermde volume van het residentiële gebouw, zoals berekend volgens de door het VEKA vastgelegde specificaties;
60° klantenkantoor : elk permanent kantoor dat toegankelijk is voor de eindafnemers die bij een elektriciteitsdistributienetbeheerder zijn aangesloten, waar onder andere informatie verstrekt wordt over aansluitingsmogelijkheden, elektriciteitstarieven of tarieven voor het gebruik van het elektriciteitsdistributienet;
60° /1 kleine niet-residentiële eenheid: een gebouweenheid met een niet-residentiële hoofdbestemming met een bruikbare vloeroppervlakte die niet groter dan 500 m2 is en waarbij het aaneengesloten geheel van niet-residentiële gebouweenheden binnen hetzelfde gebouw waarvan de gebouweenheid deel uitmaakt, een bruikbare vloeroppervlakte heeft die niet groter dan 1000 m2 is en geen niet-residentiële eenheid bevat die groter dan 500 m2 is;
61° kleinschalige warmtekrachtkoppeling : productie, afkomstig van warmtekrachtkoppelingseenheden met een geïnstalleerd vermogen van minder dan 1 MWe;
61° /1 kleinverbruiksmeetinrichting: de meetinrichting waarmee een kleinverbruiksmeting elektriciteit wordt uitgevoerd;
61° /2 kleinverbruiksmeting elektriciteit: meting bij een elektriciteitsdistributienetgebruiker met een aansluitingsvermogen onder de 56 kVA;
62° korteomloophout : hout van snelgroeiende houtachtige gewassen, waarbij de bovengrondse biomassa periodiek tot maximaal acht jaar na de aanplanting of na de vorige oogst in haar totaliteit wordt geoogst;
62/1° Oplaadpunt voor een elektrisch voertuig: een aansluiting, waarmee telkens één elektrisch voertuig kan worden opgeladen of waarmee de batterij van telkens één elektrisch voertuig kan worden vervangen;
63° laagspanning : spanningsniveau van 1 000 V of lager;
64° leesrecht : recht op toegang tot de centrale databank als vermeld in artikel 6.1.14 en 6.2.11, om gegevens over bepaalde groenestroomcertificaten of warmtekrachtcertificaten te consulteren;
64/1° ...;
64° /2 leveringscontract: contract dat de relatie regelt tussen de netgebruiker en zijn leverancier van energie;
65° leveringsvergunning : vergunning voor de levering van elektriciteit of aardgas, als vermeld in artikel 4.3.1 van het Energiedecreet van 8 mei 2009;
65°/1° marginale gronden: bermen en gesloten stortgebieden niet bestemd als natuurgebied of landbouwgebied, onverminderd andere verplichtingen ter zake;
65/2° mest en/of land- en tuinbouwgerelateerde stromen : 1) dierlijke mest, 2) land- en tuinbouwproducten van plantaardige of dierlijke oorsprong, met name gewassen of delen van gewassen geteeld op een land- en tuinbouwbedrijf die niet als afval beschouwd worden en dierlijke producten afkomstig van veeteelt die niet als afval beschouwd worden en 3) land- en tuinbouwafval van plantaardige of dierlijke oorsprong, inclusief natuur- en bermmaaisel, waarbij dit land- en tuinbouwafval enkel een bewerking mag ondergaan hebben met als doel het te scheiden van land- en tuinbouwproducten die bestemd zijn voor rechtstreekse consumptie of voor verdere verwerking of met als doel het te kunnen transporteren;
66° micro-WKK : warmtekrachtkoppelingseenheid met een maximumcapaciteit van minder dan 50 kWe
67° minister : de Vlaamse minister, bevoegd voor het energiebeleid;
```

### flemish-energy-decree-2010 p-529d425bbe28251596643a74 (cited by lk-fa710dd1-de81-4f31-94ea-a18eec06d186)

```text
67° /1 naastgelegen parkeerterrein: een parkeerterrein bij een gebouw dat wordt gebruikt door de gebruikers van het gebouw en dat op de eigen site ligt;
68° nachtmeter : elektriciteitsmeter waarmee het verbruik wordt gemeten tijdens de stille uren, zoals vastgelegd door de netbeheerder;
68/1° Na-isoleren : het aanbrengen van isolatiemateriaal aan de buitenzijde van, de binnenzijde van of tussen de bestaande scheidingsconstructie die het beschermd volume omhult;
68/2° natuurlijk bos: bos dat van nature is ontstaan en zich langs natuurlijke weg heeft ontwikkeld;
69° nettoafname : de afgenomen brutohoeveelheid elektriciteit, verminderd met de geïnjecteerde hoeveelheid elektriciteit op hetzelfde aansluitingspunt;
70° netto-elektriciteitsproductie :
a) voor de toepassing van titel VI, de geproduceerde elektriciteit, verminderd met de gemeten elektriciteitsafname of de equivalente elektriciteitsafname van de utiliteitsvoorzieningen die horen bij de productie-installatie. Als die utiliteitsvoorzieningen andere energiebronnen dan elektriciteit, mechanische energie of thermische energie gebruiken, wordt de equivalente elektriciteitsafname berekend als de elektriciteit die in een referentie-installatie met dezelfde hoeveelheid energie kan worden opgewekt. Voorzieningen die nodig zijn om de brandstof voor de productie-installatie te produceren, uitgaande van dierlijke mest, afvalwater of organisch-biologische afvalstoffen, worden niet als utiliteitsvoorzieningen beschouwd op voorwaarde dat wordt aangetoond dat het energieverbruik van die voorzieningen ook noodzakelijk is als ze niet zouden worden aangewend voor energierecuperatie;
b) voor de toepassing van titel X, de brutogeproduceerde elektriciteit, verminderd met de elektriciteitsafname van de utiliteitsvoorzieningen die bij de productie-installatie horen;
70° /1 niet-energiezuinige woning of appartement: een woning of collectief woongebouw met een energielabel E of F dat in het Vlaamse Gewest ligt en een appartement met een energielabel E of F dat in het Vlaamse Gewest ligt, en waarbij dat energielabel blijkt uit een energieprestatiecertificaat dat niet ouder is dan 2019;
71° niet-huishoudelijke eindafnemer : elke eindafnemer die niet voldoet aan de definitie van huishoudelijke eindafnemer;
72° ...;
72° /0/1 niet-residentiële eenheid: een gebouweenheid met niet-residentiële hoofdbestemming, met uitzondering van :
a) eenheden in tijdelijke gebouwen die in principe niet langer dan twee jaar worden gebruikt;
b) eenheden die worden gebruikt voor erediensten en religieuze activiteiten;
c) werkplaatsen;
d) industriële gebouweenheden;
e) eenheden van een landbouwgebouw die niet voor bewoning bestemd zijn;
f) elektriciteitscabines;
72° /1 ...;
72° /1/1 ...;
```

### flemish-energy-decree-2010 p-0b569ef6c80341f0b276a9de (context by lk-fa710dd1-de81-4f31-94ea-a18eec06d186)

```text
72° /1/1/1 no-regret maatregelen: "maatregelen met een terugverdientijd van minder dan drie jaar;
72°/1/2 nuttige groene warmte : groene warmte die voor ruimteverwarming of -koeling, sanitair warm water of als proceswarmte wordt aangewend, en die wordt geproduceerd om aan een economisch aantoonbare vraag te voldoen;
72°/2 nuttige-groenewarmte-installatie : een installatie, gelegen in het Vlaamse Gewest die nuttige groene warmte opwekt en waarbij het geheel of een gedeelte van de in de installatie opgewekte warmte niet wordt gebruikt in een kwalitatieve warmtekrachtkoppelingsinstallatie of waarbij het geheel of een gedeelte van de in de installatie gebruikte warmte niet afkomstig is van een kwalitatieve warmtekrachtkoppelingsinstallatie;
73° nuttige warmte : warmte die in een warmtekrachtinstallatie wordt geproduceerd om aan een economisch aantoonbare vraag te voldoen;
73°/0 omgevingsenergie: van nature voorkomende thermische energie en geaccumuleerde energie in het milieu met afgebakende grenzen, die in de omgevingslucht, met uitzondering van afvoerlucht, of in oppervlakte- of rioolwater kan worden opgeslagen;
73/1° omgevingsvergunning voor stedenbouwkundige handelingen : de omgevingsvergunning voor stedenbouwkundige handelingen als vermeld in artikel 4.2.1 van de Vlaamse Codex Ruimtelijke Ordening en artikel 2, eerste lid, 7°, van het decreet van 25 april 2014 betreffende de omgevingsvergunning;
73° /2 Omgevingsvergunningenbesluit: het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning;
74° onafhankelijke bestuurder : elke bestuurder die een natuurlijke persoon of een eenpersoonsvennootschap met een natuurlijke persoon als aandeelhouder is en die :
a) geen goederen of diensten levert aan en geen significant vermogensbelang heeft in een vennootschap of vereniging die goederen of diensten levert aan de netbeheerder, zijn werkmaatschappij of aan met de netbeheerder verbonden of geassocieerde ondernemingen;
b) geen lid is van het orgaan dat belast is met de dagelijkse leiding van de netbeheerder en die geen familiebanden tot en met de derde graad heeft met een lid van dat orgaan;
c) geen enkele functie of activiteit uitoefent, al dan niet bezoldigd, voor een producent, een invoerder van buitenlands aardgas, een houder van een leveringsvergunning, een tussenpersoon, een aanbieder van energiediensten, een ESCO, een aggregator of een dominerende aandeelhouder, en die zo'n functie of activiteit niet heeft uitgeoefend tijdens de twaalf maanden voor zijn benoeming als bestuurder van de netbeheerder;
d) geen enkele andere, directe of indirecte, relatie onderhoudt met een van de personen, vermeld in punt c), of met daarmee verbonden of geassocieerde ondernemingen die, volgens de Vlaamse Nutsregulator, zijn oordeel kunnen beïnvloeden;
75° onderste verbrandingswaarde : de hoeveelheid warmte die vrijkomt bij de volledige verbranding van een brandstof, zonder condensatie van de waterdamp in de verbrandingsgassen;
76° onderwijsinstelling : alle scholen, internaten, centra voor volwassenenonderwijs en voor basiseducatie, centra voor leerlingenbegeleiding, hogescholen en universiteiten, die gefinancierd, gesubsidieerd of erkend zijn door het Vlaams Ministerie van Onderwijs en Vorming;
77° ...;
77°/0 oorsprongsgebied: het geografisch omschreven gebied waar de grondstof voor bosbiomassa vandaan komt, waarvan betrouwbare en onafhankelijke informatie beschikbaar is en waar de omstandigheden voldoende homogeen zijn om het risico inzake de duurzaamheids- en rechtmatigheidskenmerken van de bosbiomassa te beoordelen;
77/1° Oplaadpunt voor hoog vermogen: een oplaadpunt met een vermogen boven 22 kW waarmee elektriciteit kan worden overgebracht op een elektrisch voertuig; oplaadpunten voor hoog vermogen met wisselstroom (AC) voor elektrische voertuigen dienen vanwege de interoperabiliteit ten minste te zijn uitgerust met connectoren van het type 2, zoals nader omschreven in norm EN62196-2; oplaadpunten voor hoog vermogen met gelijkstroom (DC) voor elektrische voertuigen dienen vanwege de interoperabiliteit ten minste te zijn uitgerust met connectoren van het gecombineerde AC/DC laadsysteem van het type "Combo 2", zoals nader omschreven in norm EN62196-3;
77/2° oplaadpunt voor normaal vermogen: een oplaadpunt met een vermogen van hoogstens 22 kW, waarmee elektriciteit kan worden overgebracht op een elektrisch voertuig, met uitzondering van voorzieningen met een vermogen van hoogstens 3,7 kW, die in particuliere huishoudens zijn geïnstalleerd of waarvan de voornaamste doelstelling er niet in bestaat elektrische voertuigen op te laden, die niet publiek toegankelijk zijn en die uitgerust zijn met contactdozen of voertuigconnectoren van het type 2, zoals nader omschreven in norm EN62196-2;
78° organisch-biologische stoffen of afvalstoffen : organische stoffen van biologische oorsprong of afvalstoffen van biologische oorsprong, meer bepaald stoffen die via natuurlijke biologische processen in een korte tijdspanne kunnen worden omgezet in elementaire chemische bouwstenen;
78° /1 parkeergebouw: een bouwwerk dat een voor mensen toegankelijk overdekt geheel vormt en dat commercieel wordt uitgebaat om auto's te laten parkeren;
```

### flemish-energy-decree-2010 p-1a55164cf8b94935d4cb9031 (cited by lk-fa710dd1-de81-4f31-94ea-a18eec06d186)

```text
79° personen die in onderling overleg optreden : alle natuurlijke of rechtspersonen waartussen een akkoord bestaat met als doel of gevolg dat ze een parallelle gedragslijn volgen voor de uitoefening van hun stemrechten binnen de netbeheerder;
80° petroleumproducten : lpg, benzine, kerosine, lamppetroleum, gas- en dieselolie, zware stookolie, propaan en butaan;
81° primaire energiebesparing : relatieve besparing ten opzichte van het normale verloop van het primaire energieverbruik als geen REG-actieplan wordt uitgevoerd;
81° /1° prioritaire doelgroep van de energieleningen : de groep van :
a) beschermde afnemers;
b) de natuurlijke personen die aan de voorwaarden voldoen om een verwarmingstoelage te ontvangen, die wordt toegekend door de openbare centra voor maatschappelijk welzijn vermeld in titel 10, hoofdstuk 3 van de programmawet van 22 december 2008;
c) personen waarvan het aan de personenbelasting onderworpen inkomen van het derde jaar dat aan de aanvraagdatum voorafgaat, in voorkomend geval verhoogd met het inkomen van de persoon met wie hij wettelijk of feitelijk samenwoont, en verminderd met 1.300 euro per persoon ten laste, niet meer bedraagt dan 25.000 euro. Dit bedrag wordt jaarlijks met ingang van 1 januari 2018 aangepast aan de ontwikkeling van de gezondheidsindex. De basisindex is die van de maand oktober 2006. De nieuwe index is die van de maand oktober van het jaar dat voorafgaat aan het jaar waarin de index aangepast wordt. Alle bedragen worden afgerond naar het hogere tiental;
81° /1/0 prioritaire doelgroep van de verbouwlening: de doelgroep van particulieren die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021 en die de woning, waarvoor ze de verbouwlening aanvragen en waarvan ze eigenaar zijn, uiterlijk na de werken waarvoor de renteloze lening wordt aangevraagd en in elk geval binnen 36 maanden nadat de renteloze lening is toegekend zelf bewonen als hoofdverblijfplaats;
81° /1/1 privaat huishouden: een persoon die gewoonlijk alleen leeft, of twee of meer personen die, al dan niet door familiebanden verbonden, gewoonlijk dezelfde woning betrekken en er samen leven, uitgezonderd de personen die in een collectief huishouden verblijven zoals kloostergemeenschappen, rusthuizen, weeshuizen, studenten- of arbeidershuizen;
81/2° proceswarmte: de warmte of de koude die voor een bepaald proces wordt opgewekt, behalve voor de opwekking van elektriciteit;
81/2/1° productiebos: bosgebied dat primair bestemd is voor de productie van hout, vezels, bio-energie of andere bosproducten dan hout;
81/3 productiecoördinator: de instantie die het overzicht bewaart op de hoeveelheid energie die recht geeft op de toekenning van garanties van oorsprong en die de consistentie en kwaliteit bewaakt van de activiteiten van de productieregistratoren;
81/4 productieregistrator: de instantie die de aanvraag tot toekenning van garanties van oorsprong behandelt en de hoeveelheid elektriciteit, gas, warmte of koude die in de installatie wordt geproduceerd, registreert en controleert;
81/5° projectdossier: bevat alle stavingsstukken die gebruikt worden voor de invoer en opmaak van een energieprestatiecertificaat, inclusief foto's en schetsen van vaststellingen ter plaatse;
82° promotor : een niet-commerciële instelling die een projectvoorstel indient, die het project coördineert en die de eindverantwoordelijkheid draagt van het project;
83° publiek gebouw : gebouw dat vaak door het publiek wordt bezocht omdat er een publieke organisatie in is gevestigd;
84° ...;
84/1° Publiek toegankelijk oplaadpunt voor een elektrisch voertuig: een oplaadpunt voor een elektrisch voertuig dat op niet-discriminerende basis gedurende elke dag van de week en vierentwintig uur per dag toegang verleent aan gebruikers in de hele Europese Unie. Publiek toegankelijke oplaadpunten kunnen oplaadpunten zijn in particulier bezit; of voorzieningen die voor het publiek toegankelijk zijn via registratiekaarten of tegen betaling; of oplaadpunten van autodeelconcepten, waartoe derden toegang krijgen via een abonnement; of oplaadpunten op openbare parkeerterreinen. De toegang op niet-discriminerende basis kan verschillende vormen van authenticatie, gebruik en betaling inhouden. Alle publiek toegankelijke oplaadpunten moeten gebruikers van elektrische voertuigen ook een ad-hoc oplaadmogelijkheid bieden zonder dat een contract moet worden gesloten met de betrokken elektriciteitsleverancier of exploitant;
84° /2 raamovereenkomst: een raamovereenkomst, zoals deze in titel VII, Hoofdstuk XV van dit besluit wordt vermeld, in toepassing waarvan een hypothecair krediet wordt toegekend;
85° referentie-installatie : installatie voor elektriciteitsproductie of voor warmteproductie, die gebruikmaakt van de best beschikbare technologie die algemeen toepasbaar is;
```

### flemish-energy-decree-2010 p-f50004e7d9f57bc9a33c9785 (context by lk-fa710dd1-de81-4f31-94ea-a18eec06d186)

```text
86° relatieve primaire energiebesparing : verhouding tussen enerzijds de warmtekrachtbesparing, en anderzijds het energieverbruik van de referentie-installatie of de best beschikbare aandrijftechnologie om dezelfde hoeveelheid elektriciteit, mechanische energie of nuttige warmte op te wekken;
86° /1 renovatiekrediet: een hypothecair krediet dat, of een schijf bij een hoofdkrediet die samen en gelijktijdig met een hoofdkrediet, i) wordt toegestaan met aflossing van het kapitaal als vermeld in artikel I.9, 61°, van het Wetboek van economisch recht middels periodieke terugbetalingen en ii) uitsluitend betrekking heeft op de financiering van de grondige energetische renovatie of de sloop-en-heropbouw van niet-energiezuinige woningen of appartementen;
86°/2 repowering: het vernieuwen van hernieuwbare energie producerende elektriciteitscentrales, met inbegrip van de volledige of gedeeltelijke vervanging van installaties of exploitatiesystemen en apparatuur, teneinde de capaciteit te vervangen of de efficiëntie of capaciteit van de installatie te verhogen;
87° residentieel gebouw : elk gebouw dat bestemd is voor individuele of collectieve bewoning;
87° /1 residu: een stof die niet het rechtstreekse doel van een productieproces zijnde eindproduct is en geen hoofddoel van het productieproces vormt en het proces is niet opzettelijk gewijzigd voor het produceren ervan;
87° /2 residuele mix: de totale jaarlijkse energiemix van de elektriciteitsleveringen in het Vlaamse Gewest, met uitzondering van het aandeel dat gestaafd is met de inlevering van garanties van oorsprong;
88° restafval : de fractie van huishoudelijke afvalstoffen en met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen die bij de producent niet-selectief is ingezameld en waarop, met uitzondering van het vervoeren, de opslag en/of de overslag, geen enkele be- of verwerking is uitgevoerd;
88/1° rondhout: onbewerkt hout van de stam van een boom; niet van de takken, stronk of wortel;
88/2° rotatieperiode: in geval van vlaktegewijze kap, de periode tussen aanleg en eindkap. In geval van een uitkapbos, de periode tussen twee oogsten. Deze laatste wordt ook kapcyclus genoemd;
89° R-waarde : warmteweerstand van een constructieonderdeel;
90° sanering: werkzaamheden die voorafgaan aan de plaatsing van de digitale meter, die niet het gevolg zijn van esthetische keuzes of andere wensen van de netgebruiker, en die noodzakelijk zijn voor:
a) een veilige plaatsing van de digitale meter, zoals asbestsverwijdering;
b) een goede werking van de digitale meter, zoals de aanpassing van kabels;
91° schoolgebouw : gebouw dat bestemd is voor een onderwijsfunctie;
92° schrijfrecht : recht op toegang tot de centrale databank, vermeld in artikel 6.1.14 en 6.2.11, om gegevens over bepaalde groenestroomcertificaten of warmtekrachtcertificaten te consulteren en die gegevens aan te passen;
92/1° semi natuurlijk bos: bos waarbij de natuurlijke processen een belangrijke invloed hebben op de ontwikkeling;
93° sensibilisering en algemene informatieverspreiding : actie die gericht is op de verspreiding van informatie over rationeel energiegebruik en de promotie ervan, door middel van onder meer brochures, publicaties en uitzendingen in de geschreven en audiovisuele pers, deelname aan beurzen en andere evenementen;
94° site : voor de toepassing van titel VI, hoofdstuk I tot en met II/1, de locatie van een kwalitatieve warmtekrachtinstallatie of een verzameling kwalitatieve warmtekrachtinstallaties voor de productie van mechanische energie of elektriciteit, dan wel een installatie of verzameling installaties voor de productie van elektriciteit op basis van dezelfde hernieuwbare energiebron en dezelfde productiemethode, waarbij de geproduceerde elektriciteit ter plaatse verbruikt of geleverd wordt aan het distributienet, het plaatselijk vervoernet van elektriciteit of het transmissienet of aan directe lijnen via één aansluitingspunt en waarvoor de overeenstemmende warmtekrachtcertificaten of groenestroomcertificaten toekomen aan één certificaatgerechtigde;
95° sociale maximumprijs voor aardgas : de aardgasprijs, vermeld in artikel 15/10, § 2 en § 3, 4° en 5°, van de wet van 12 april 1965 betreffende het vervoer van gasachtige producten en andere door middel van leidingen;
96° sociale maximumprijs voor elektriciteit : de elektriciteitsprijs, vermeld in artikel 20, § 2 en § 3, 4°, van de wet van 29 april 1999 betreffende de organisatie van de elektriciteitsmarkt;
```

### flemish-energy-decree-2010 p-2390aefe683dad093559bc8c (context by lk-fa710dd1-de81-4f31-94ea-a18eec06d186)

```text
a) over rechtspersoonlijkheid beschikken;
b) over de nodige expertise en kritische capaciteit beschikken op technisch, juridisch, financieel en boekhoudkundig vlak;
c) kunnen werken volgens het derde investeerderprincipe en fungeren als lokale ESCO in het kader van de financiering van tussenkomsten voor de doelgroep;
d) de sociale begeleiding van de doelgroep kunnen garanderen;
34° energie-intensieve vestiging: een vestiging van een onderneming, niet-commerciële instelling of publiekrechtelijke rechtspersoon met een jaarlijks finaal energiegebruik van ten minste 0,1 PJ;
35° energieprestatiecertificaat bij de bouw : het certificaat waarin het resultaat is vermeld van de berekening van de totale energie-efficiëntie van een nieuw gebouw, uitgedrukt in een of meer numerieke indicatoren;
35° /1 ...;
35° /2 energieprestatiecertificaat kleine niet-residentiële gebouwen: het certificaat waarin het resultaat is vermeld van de berekening van de totale energie-efficiëntie van een bestaand kleine niet-residentiële eenheid, uitgedrukt in een of meer numerieke indicatoren;
35° /3 energieprestatiecertificaat gemeenschappelijke delen: het certificaat waarin het resultaat is vermeld van de berekening van de energie-efficiëntie van de gemeenschappelijke delen van een bestaand appartementsgebouw, uitgedrukt in één of meer numerieke indicatoren;
36° energieprestatiecertificaat niet-residentiële gebouwen: het certificaat waarin het resultaat is vermeld van de bepaling van de totale energie-efficiëntie van een bestaand niet-residentieel gebouw of een bestaande niet-residentiële eenheid, uitgedrukt in een of meer numerieke indicatoren;
37° energieprestatiecertificaat residentiële gebouwen : het certificaat waarin het resultaat is vermeld van de berekening van de totale energie-efficiëntie van een bestaand residentieel gebouw of een bestaande residentiële eenheid, uitgedrukt in één of meer numerieke indicatoren
38° energiescan: een doorlichting die, op basis van een bezoek ter plaatse, een eerste beeld geeft van de energiesituatie en het energiebesparingspotentieel op het vlak van gebouwschil, verwarming, sanitair warm water, verlichting, elektrische apparaten en gedrag, en waarbij tijdens het eerste bezoek de energiefactuur kan worden gescreend met het oog op optimalisatie op basis van onder meer een leveranciersvergelijking, premies voor energiebesparende investeringen kunnen worden toegelicht en op de plaatsen waar dat zinvol wordt geacht, spaarlampen, een spaardouchekop, radiatorfolie, buisisolatie, tochtstrips, een timer voor een waterboiler, een stroomverdeeldoos met schakelaar kunnen worden geplaatst en radiatoren kunnen worden ontlucht, of een daaropvolgende dienstverlening ofwel eenmalig een dienstverlening gericht op begeleiding op maat voor kwetsbare groepen ofwel dienstverlening gericht op begeleiding bij de uitvoering van energiebesparende investeringen. In tegenstelling tot het eerste type dienstverlening kan het tweede type dienstverlening wel meerdere malen uitgevoerd worden op voorwaarde dat hierbij telkens andere soorten investeringen beoogd worden;
39° energiezorgsysteem : een systeem dat systematisch het energieverbruik in eigen beheer controleert en dat tot eenvoudige ingrepen leidt om onnodig energieverbruik te vermijden en het duurzame energiebeleid te versterken. De energieboekhouding vormt het geraamte van energiezorg. Een energieaudit van een of meer entiteiten kan ook een onderdeel zijn van een energiezorgsysteem voor zover de resultaten ervan leiden tot concrete besparingsmaatregelen met controleerbare effecten. Ook de effectieve besparingsmaatregelen vormen een onderdeel van een energiezorgsysteem;
40° EPB-haalbaarheidsstudie : studie waaruit blijkt dat de technische, milieukundige en economische haalbaarheid van alternatieve energiesystemen voor de start van de bouw in aanmerking werd genomen;
40/1° EPN-eenheid : elke eenheid van aangrenzende lokalen die in hetzelfde gebouw liggen, die het voorwerp zijn van werken van dezelfde aard, die ontworpen of aangepast zijn om afzonderlijk te worden gebruikt en die een niet-residentiële bestemming hebben met uitzondering van industriële gebouwen;
40/2° EPW-eenheid : elke eenheid van aangrenzende lokalen die in hetzelfde gebouw liggen, die het voorwerp zijn van werken van dezelfde aard, die ontworpen of aangepast zijn om afzonderlijk te worden gebruikt, die een residentiële bestemming hebben en slechts één wooneenheid bevatten;
40° /3 ESCO : voor de toepassing van titel VII, hoofdstuk IX van dit besluit is het energiehuis de ESCO, en werkt volgens het derde-investeerdersprincipe voor de prioritaire doelgroep en waarbij de terugbetaling van de energielening gebeurt op basis van de terugverdientijd van de investering;
40° /3/1° expertisedossier: een dossier over de aanvraag tot toekenning van groenestroomcertificaten, warmte-krachtcertificaten en garanties van oorsprong aan een warmte-krachtinstallatie of installatie die elektriciteit produceert uit hernieuwbare energiebronnen, met uitzondering van zonne-energie, met inbegrip van de wijzigingen, rapporteringen en controles in dit dossier na de goedkeuring ervan;
40/4° externe koudelevering : voor de toepassing van titel IX worden volgende gevallen als externe koudelevering beschouwd : de distributie van thermische energie in de vorm van gekoelde vloeistoffen of gassen vanuit één of meerdere productie-installaties via een netwerk dat verbonden is met minstens twee gebouwen waarvan minstens één zich niet op de eigen site bevindt, voor het koelen van ruimten of processen;
40/5° externe warmtelevering : voor de toepassing van titel IX worden volgende gevallen als externe warmtelevering beschouwd : de distributie van thermische energie in de vorm van opgewarmde vloeistoffen of gassen vanuit één of meerdere productie-installaties via een netwerk dat verbonden is met minstens twee gebouwen waarvan minstens één zich niet op de eigen site bevindt, voor het verwarmen van ruimten of processen;
```

### flemish-energy-decree-2010 p-88287c8ca7f8844a161b441e (cited by lk-fa710dd1-de81-4f31-94ea-a18eec06d186)

```text
40° /6 factureringsinformatie: de informatie die wordt verstrekt op een factuur van een afnemer, afgezien van een betalingsverzoek;
41° feitelijke waarde: de broeikasgasemissiereductie die bereikt wordt met bepaalde of met alle stappen van een specifiek productieproces voor vloeibare biomassa of biomassabrandstof. Ze wordt berekend conform de methode, vermeld in deel B van bijlage XI, die bij dit besluit is gevoegd;
41°/1 finaal energiegebruik: wat hoofdstuk V van titel VI betreft: het energetische eindverbruik van energiedragers waarbij de energie-inhoud ervan benut wordt in een vestiging van een onderneming, niet-commerciële instelling of publiekrechtelijke rechtspersoon;
41°/2 fotovoltaïsch-thermische installatie: een installatie die bestaat uit zonnepanelen die elektriciteit en nuttige warmte opwekt;
42° gasvormige biomassa: een gasvormige brandstof voor andere energiedoeleinden dan vervoer, waaronder elektriciteit, verwarming en koeling, die geproduceerd is uit biomassa;
43° ...;
44° gebouw:
a) voor de toepassing van titel VI, hoofdstuk IV, afdeling I, titel VIII, titel IX en titel IX/1, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt en waarvoor energie verbruikt wordt om een specifieke binnentemperatuur te bereiken;
b) in afwijking van a), voor de toepassing van artikel 6.4.1/5/2, § 3, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt en waar geen gebouwgebonden warmteafgiftetoestel voorzien is;
c) in afwijking van a), voor de toepassing van artikel 6.4.1/1/2, 6.4.1/5/2, § 1, § 2 en § 4 en artikel 7.14.1, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt;
44° /1 gebouweenheid: de kleinste eenheid binnen een gebouw die voldoet aan al de volgende voorwaarden:
a) geschikt zijn voor woon-, bedrijfsmatige, of recreatieve doeleinden of een gemeenschappelijk deel zijn;
b) ontsloten worden via een eigen afsluitbare toegang vanaf de openbare weg, een erf of een gedeelde circulatieruimte;
c) in functioneel opzicht zelfstandig zijn;
45° geconcentreerde zonnethermie-installatie: een installatie die ingestraalde zonne-energie concentreert voor nuttige toepassing door van reflecterende oppervlakken gebruik te maken;
46° ...
46/2° gedeeltelijke herbouw: het bouwen van een nieuw gebouw na voorafgaande sloopwerken van een deel van een bestaand gebouw, al dan niet gecombineerd met de renovatie van overblijvende delen van het bestaande gebouw, waarbij het nieuwe deel een beschermd volume heeft dat groter is dan 800m3 of minstens een wooneenheid bevat of een renovatie van een bestaand gebouw, waarbij minstens 75% van de scheidingsconstructies die het totale beschermd volume van het gebouw na de werken omhullen en die grenzen aan de buitenomgeving, nieuw zijn;
47° gezondheidsvoorziening : een organisatie die erkend is door de Vlaamse Gemeenschap en activiteiten uitoefent op het gebied van de zorgverstrekking, de gezondheidsopvoeding en de preventieve gezondheidszorg, vermeld in artikel 5, § 1, I, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen, met uitzondering van de voorzieningen werkzaam op het vlak van de medisch verantwoorde sportbeoefening;
47° /1 grote niet-residentiële eenheid: een niet-residentiële eenheid die geen kleine niet-residentiële eenheid is;
47°/1/1 herbebossing: het herstel van een bosareaal langs natuurlijke of kunstmatige weg, nadat de vorige begroeiing door het omhakken ervan of als gevolg van natuurlijke oorzaken, zoals brand of storm, is verwijderd;
```

### flemish-energy-decree-2010 p-468516ec0598161f706a8331 (context by lk-fa710dd1-de81-4f31-94ea-a18eec06d186)

```text
47/2° herbouw: het bouwen van een nieuw gebouw na de voorafgaande volledige sloop van een bestaand gebouw;
47° /2/1 hoofdbestemming: voor een gebouweenheid die bestaat uit verschillende gebouwdelen met een verschillende bestemming, wordt de hoofdbestemming van de gebouweenheid bepaald op basis van de totale bruikbare vloeroppervlakte die ingenomen is door elke bestemming in de gebouweenheid. Als gebouwdelen met de bestemming industrie meer dan 70% van de bruikbare vloeroppervlakte innemen, is de hoofdbestemming industrie. In alle andere gevallen wordt de hoofdbestemming gelijkgesteld aan de bestemming van de gebouwdelen met een andere bestemming dan industrie die de grootste bruikbare vloeroppervlakte beslaan. Als er geen grootste bruikbare vloeroppervlakte bepaald kan worden, is de hoofdbestemming niet residentieel;
47° /3 hoofdkrediet: een hypothecair krediet met een onroerende bestemming, als vermeld in artikel I.9, 53/1°, van het Wetboek van economisch recht, dat uitsluitend of hoofdzakelijk bestemd is om het verwerven van woningen of appartementen te financieren, en dat wanneer er in dit kader meerdere kredieten werden afgesloten aan de volgende cumulatieve voorwaarden voldoet:
a) het hoofdkrediet kan nooit een overbruggingskrediet zijn;
b) het hoofdkrediet is het krediet dat betrekking heeft op het hoogste bedrag;
47° /3/1 horizontale dakoppervlakte: voor de toepassing van titel VI, hoofdstuk VII, de oppervlakte van de projectie van de buitenafmetingen van de overdekte constructie op een horizontaal vlak;
47/4° houtplantage: bos bestaande uit gelijkjarige bomen van één of enkele soorten, meestal exoten, aangelegd in een gelijkmatig verband door planten of zaaien met houtproductie als doel;
48° huishoudelijke eindafnemer : ofwel elke natuurlijke persoon die elektriciteit afneemt om te voorzien in zijn behoeften of die van de personen die samen met hem in de woning in kwestie verblijven, behalve als het leveringscontract voor de levering van elektriciteit op het afnamepunt in kwestie werd gesloten door een rechtspersoon, ofwel de eigenaar van de woning in kwestie, behalve als het leveringscontract voor de levering van elektriciteit op het afnamepunt in kwestie werd gesloten door een rechtspersoon;
48° /0 hypothecair krediet: een hypothecair krediet als vermeld in artikel I.9, 53/1°, van het Wetboek van economisch recht;
48/1° individuele verbruiksmeter voor het warmte-, koelings- of warmwaterverbruik: een instrument dat ontworpen is om het verbruik van verwarming, koeling en warm water in een eenheid te meten, op te slaan en weer te geven;
49° industrieel gebouw : gebouw dat bestemd is voor de productie, de bewerking, de opslag of manipulatie van goederen;
50° ingrijpende energetische renovatie : een functiewijziging met een beschermd volume groter dan 800 m3 of een renovatie waarbij minstens de opwekkers om een specifiek binnenklimaat te realiseren volledig worden vervangen en minstens 75% van de bestaande en nieuwe scheidingsconstructies die het beschermd volume omhullen en die grenzen aan de buitenomgeving worden geïsoleerd, voor zover het geen ontmanteling, gedeeltelijke herbouw of herbouw betreft;
50° /1 ingrijpende renovatie: voor de toepassing van titel IX/1, de renovatie van een gebouw of parkeergebouw, waarbij meer dan 25% van de oppervlakte van de bouwschil een renovatie ondergaat;
51° inspectieprotocol niet-residentieel: het document dat de minister bepaalt en dat de werkwijze vastlegt voor de opmaak van het EPC. De minister bepaalt minstens op welke wijze de inspectie ter plaatse wordt uitgevoerd, op welke wijze het projectdossier wordt samengesteld alsook de manier waarop de energiedeskundige type D de gegevens op een uniforme manier moet verzamelen, meten en omzetten bij gebruik van de certificatiesoftware niet-residentieel;
52° inspectieprotocol residentieel : het document dat de minister bepaalt en dat de werkwijze vastlegt voor de opmaak van het EPC. De minister bepaalt minstens op welke wijze de inspectie ter plaatse wordt uitgevoerd, op welke wijze het projectdossier wordt samengesteld alsook de manier waarop de energiedeskundige type A de gegevens op een uniforme manier moet verzamelen, meten en omzetten bij gebruik van de certificatiesoftware residentieel;
53° Inspectieprotocol : inspectieprotocol residentieel of inspectieprotocol niet-residentieel;
53° /1 integraal milieujaarverslag: het verslag waarvan het model is opgenomen in bijlage I die gevoegd is bij het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag;
54° intern verzelfstandigd agentschap: een agentschap als vermeld in artikel III.1, tweede lid, van het bestuursdecreet van 7 december 2018;
55° inventaris van het bouwkundig erfgoed : de inventaris van het bouwkundig erfgoed, vermeld in artikel 4.1.1 van het Onroerenderfgoeddecreet van 12 juli 2013;
55° /1 investeerder: de natuurlijke persoon of rechtspersoon die de werkzaamheden financiert en aan wie de facturen voor de werkzaamheden gericht zijn
```

### flemish-vlarem-ii-1995 p-331b2274535fbb4520fc2a3f (context by lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246)

```text
§ 3. Wanneer gassen gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening van een veiligheidsklep naar de openlucht geëvacueerd worden zijn onderstaande regels op de uitmonding van toepassing :
1° indien er zich binnen een straal van 5 m van de uitmonding een ventilatie- en/of luchttoevoeropening bevindt van een gebouw of een ruimte waarin zich gas kan ophopen, dan moet de evacuatieleiding uitmonden op een hoogte van ten minste 3 m boven het maaiveld, en ten minste 1 m hoger zijn dan dit gebouw;
2° de uitmonding gebeurt op een veilige plaats, ten minste 1 m verwijderd van ontstekingsbronnen (waaronder niet-explosieveilig elektrisch materieel);
3° de uitmonding moet ten minste 1 m zijn verwijderd van het verharde gedeelte van een voor publiek vrij toegankelijk terrein;
4° de uitmonding moet zich bevinden op een voldoende verluchte plaats waar geen gasophoping kan plaatsvinden.
Een andere configuratie, die volgens een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen minstens even veilig is voor de omgeving, gelet op de aard van het gas en de omgeving, is eveneens toegestaan.
```

### flemish-vlarem-ii-1995 p-42346bc451cc6d84066dafe1 (cited by lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246)

```text
ART. 5.16.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-8b8d94daf02c3fa770fadd97 (context by lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246)

```text
§ 1. De elektrische installaties, toestellen en verlichtingstoestellen moeten beantwoorden aan de voorschriften van de Codex voor het Welzijn op het Werk en van het AREI (Algemeen Reglement op de Elektrische Installaties), in het bijzonder de artikelen die handelen over ruimten waarin een ontplofbare atmosfeer kan ontstaan.
```

### flemish-vlarem-ii-1995 p-98f4cfe41fe103718b5d4037 (context by lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246)

```text
§3. Als gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) van een veiligheidsklep naar de openlucht geëvacueerd worden, zijn onderstaande regels op de uitmonding van toepassing:
1° als er zich binnen een straal van 5 m van de uitmonding een ventilatie- of luchttoevoeropening bevindt van een gebouw of een ruimte waarin zich gas kan ophopen, dan moet de evacuatieleiding uitmonden op een hoogte van ten minste 3 m boven het maaiveld, en ten minste 1 m hoger zijn dan dit gebouw;
2° de uitmonding gebeurt op een veilige plaats, ten minste 1 m verwijderd van ontstekingsbronnen (waaronder niet-explosieveilig elektrisch materieel);
3° de uitmonding is ten minste 1 m verwijderd van het verharde gedeelte van een voor publiek vrij toegankelijk terrein;
4° de uitmonding bevindt zich op een voldoende verluchte plaats waar geen gasophoping kan plaatsvinden.
Een andere configuratie, die volgens een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen minstens even veilig is voor de omgeving, gelet op de aard van het gas en de omgeving, is eveneens toegestaan.
```

### flemish-vlarem-ii-1995 p-e34df77c3fc8ae915b09fe24 (cited by lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246)

```text
ART. 5.17.3.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-ddf0de2f9790279597933031 (context by lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246)

```text
§1. De elektrische installaties, toestellen en verlichtingstoestellen beantwoorden aan de voorschriften van de Codex voor het Welzijn op het Werk en van het Algemeen Reglement op de Elektrische Installaties, in het bijzonder de artikelen die handelen over ruimten waarin een ontplofbare atmosfeer kan ontstaan.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-b9ff6bea8141a2cec9e1897e (context by lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246)

```text
ART. 5.16.1.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-25899327a8da70b915a15994 (cited by lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen vermeld in rubriek 16 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-0ac84703a9f7f2fadcf00d22 (context by lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246)

```text
§ 2. Alleen de volgende houders mogen door middel van een verplaatsbaar recipiënt of een tankwagen gevuld worden met vloeibaar gemaakte gassen van de groepen 1, 2 of 3 als vermeld in paragraaf 4:
1° de vaste reservoirs op de in de melding of vergunningsaanvraag aangeduide plaats.
2° de verplaatsbare recipiënten in de inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten, ingedeeld in rubriek 16.4 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-45e2fe72ece4511d2dad4896 (context by lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246)

```text
ART. 5.17.3.1.1 (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-b460ef8515fb95841eac9c23 (cited by lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246)

```text
§1. Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17.1.2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-24498dd82d79576fcd226467 (context by lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246)

```text
§2. Alleen de volgende houders mogen door middel van een verplaatsbaar recipiënt of een tankwagen, gevuld worden met vloeibaar gemaakte gassen van de groepen 1, 2 of 3, vermeld in paragraaf 4:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° de vaste reservoirs op de plaats, aangeduid in de melding of vergunningsaanvraag;
2° de verplaatsbare recipiënten in de inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten, ingedeeld in rubriek 16.4 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-fe7223c8d77071559d2b125a (context by lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246)

```text
§2. De installatie moet beantwoorden aan de voorschriften vermeld in het koninklijk besluit van 26 maart 2003 betreffende het welzijn van de werknemers die door explosieve atmosferen gevaar kunnen lopen.
```

### flemish-vlarem-ii-1995 p-604229024e4224915f19692b (cited by lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246)

```text
§ 3. Bij installaties met gassen gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening moeten de reservoirs, de metalen steunen, de verschillende met flenzen verbonden gedeelten van buisleidingen en alle metalen onderdelen zich voortdurend onder hetzelfde elektrische potentiaal bevinden. Daartoe zijn deze verschillende elementen met elkaar verbonden door een systeem van doelmatige geleiders. Andere systemen die een gelijkwaardige beveiliging bieden, kunnen toegelaten worden door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen.
```

### flemish-vlarem-ii-1995 p-a732b6a0e8dee6ec7d6c2189 (context by lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246)

```text
§ 4. De exploitant houdt elk keuringsattest van de elektrische installatie en, indien van toepassing, het zoneringsplan ter inzage van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen en van de toezichthouder en dit ten minste tot het attest van het tweede navolgende gelijkaardige onderzoek beschikbaar is.
```

### flemish-vlarem-ii-1995 p-fee501086fc19440841a13c0 (context by lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246)

```text
§2. De installatie moet beantwoorden aan de voorschriften vermeld in het koninklijk besluit van 26 maart 2003 betreffende het welzijn van de werknemers die door explosieve atmosferen gevaar kunnen lopen.
```

### flemish-vlarem-ii-1995 p-b0f51fcce82edca127be4d14 (cited by lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246)

```text
§3. Bij installaties met gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) bevinden de reservoirs, de metalen steunen, de verschillende met flenzen verbonden gedeelten van buisleidingen en alle metalen onderdelen zich voortdurend onder hetzelfde elektrische potentiaal. Daartoe zijn deze verschillende elementen met elkaar verbonden door een systeem van doelmatige geleiders. Andere systemen die een gelijkwaardige beveiliging bieden, kunnen toegelaten worden door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen.
```

### flemish-vlarem-ii-1995 p-099eb7ec7d377d3a1f246522 (context by lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246)

```text
§4. De exploitant houdt elk keuringsattest van de elektrische installatie en, indien van toepassing het zoneringsplan, ter inzage van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen en van de toezichthouder en dit ten minste tot het attest van het tweede navolgende gelijkaardige onderzoek beschikbaar is.
```

### flemish-vlarem-ii-1995 p-573066ce750d2ea496e6145b (context by lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246)

```text
§3. De volgende voorschriften worden met betrekking tot de opslag van gassen in acht genomen:
1° de gassen mogen niet buiten de daartoe bestemde opslagruimte worden opgeslagen;
2° de nodige voorzorgsmaatregelen worden getroffen om te vermijden dat gassen met elkaar of met andere stoffen in contact komen waarbij ofwel:
a) gevaarlijke chemische reacties kunnen plaatsvinden;
b) gassen met elkaar kunnen reageren onder vorming van schadelijke of gevaarlijke gassen en dampen;
c) gassen samen ontploffingen of branden kunnen veroorzaken.
```

### flemish-vlarem-ii-1995 p-8a613ed7a2e04360c2a3b4c6 (cited by lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246)

```text
§4. Voor de toepassing van deze afdeling worden de gevaarlijke gassen in een van de volgende vier groepen gerangschikt waarbij gevarenpictogram GHS02 voorrang heeft op gevarenpictogram GHS06, gevarenpictogrammen GHS02 en GHS06 voorrang hebben op gevarenpictogram GHS03 en gevarenpictogrammen GHS02, GHS06 en GHS03 voorrang hebben op alle andere gevarenpictogrammen:
1° Groep 1: gassen gekenmerkt door gevarenpictogram GHS02;
2° Groep 2: gassen gekenmerkt door gevarenpictogram GHS06;
3° Groep 3: gassen gekenmerkt door gevarenpictogram GHS03;
4° Groep 4: de andere gassen, die niet vermeld zijn in groep 1 tot en met groep 3.
```

### flemish-vlarem-ii-1995 p-7c85f0e9aabdb92f84780e21 (context by lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246)

```text
ART. 5.17.3.1.3. (vanaf 2015-06-01)
De voorschriften, vermeld in deze afdeling, inzake de bouw van drukapparaten, lekdichtheidstest en de veiligheidsvoorzieningen van drukapparaten worden geacht geëerbiedigd te zijn voor de drukapparaten of samenstellen waarvoor een EG-verklaring van overeenstemming voor handen is en die tevens is voorzien van de CE-markering, tenzij een keuringsdienst van gebruikers de EG-verklaring heeft opgesteld.
Voor de drukapparaten of samenstellen met een EG-verklaring van overeenstemming blijven de wettelijke bepalingen in verband met de markering en etikettering ook na de inbedrijfstelling geëerbiedigd.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-8b3b83f33bb7ade4862129ec (context by lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246)

```text
ART. 200. (vanaf )
In artikel 5.16.1.4, §3, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 september 2008, worden de volgende wijzigingen aangebracht:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° de woorden “milieudeskundige erkend in de discipline « houders voor gassen of gevaarlijke stoffen »” worden vervangen door de woorden “milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen”;
2° vanaf 1 juni 2015 worden de woorden “van groep 1a), 1b) en/of 1c)” vervangen door de woorden “gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening”.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-f9348f975666dc8470e1bffb (cited by lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246)

```text
ART. 201. (vanaf )
In artikel 5.16.1.5 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 september 2008, worden de volgende wijzigingen aangebracht:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° paragraaf 2 wordt vervangen door wat volgt:
“§2. De installatie moet beantwoorden aan de voorschriften vermeld in het koninklijk besluit van 26 maart 2003 betreffende het welzijn van de werknemers die door explosieve atmosferen gevaar kunnen lopen.”;
2° in paragraaf 3 wordt het eerste lid opgeheven;
3° in paragraaf 3 worden vanaf 1 juni 2015 de woorden “ontvlambare gassen” vervangen door de woorden “gassen gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening” en worden de woorden “Te dien einde” vervangen door het woord “Daartoe”;
4° in paragraaf 3 en 4 worden de woorden “milieudeskundige erkend in de discipline « houders voor gassen of gevaarlijke stoffen »” telkens vervangen door de woorden “milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen”;
5° in paragraaf 4 worden tussen de woorden “de elektrische installatie” en de woorden “ter inzage” de woorden “en, indien van toepassing, het zoneringsplan” ingevoegd;
6° in paragraaf 4 worden de woorden “de toezichthoudende overheden” vervangen door woorden “de toezichthouder”.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-9f2189250844e6fd68bdcd7d (context by lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246)

```text
ART. 202. (vanaf )
In artikel 5.16.1.6 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 september 2008, worden de de volgende wijzigingen aangebracht:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° de woorden “milieudeskundige erkend in de discipline « houder voor gassen of gevaarlijke stoffen »” worden telkens vervangen door de woorden “milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen”;
2° in paragraaf 1, punt 2°, wordt punt a) vervangen door wat volgt:
“.a) voor de elementen in contact met niet ontspannen gassen (vloeibare fase en/of gasvormige fase), met uitzondering voor vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan, is de maximaal toelaatbare werkdruk ten minste gelijk aan de maximale werkdruk van het aangesloten reservoir, vermeerderd met de overdruk veroorzaakt door de eventuele compressoren en pompen;”.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-b611617a9da70294d6519552 (context by lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246)

```text
§2. De installatie moet beantwoorden aan de voorschriften vermeld in het koninklijk besluit van 26 maart 2003 betreffende het welzijn van de werknemers die door explosieve atmosferen gevaar kunnen lopen.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-d1d37c7650e4102fa1a6380d (cited by lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246)

```text
§3. Bij installaties met gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) bevinden de reservoirs, de metalen steunen, de verschillende met flenzen verbonden gedeelten van buisleidingen en alle metalen onderdelen zich voortdurend onder hetzelfde elektrische potentiaal. Daartoe zijn deze verschillende elementen met elkaar verbonden door een systeem van doelmatige geleiders. Andere systemen die een gelijkwaardige beveiliging bieden, kunnen toegelaten worden door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-7f064424e5966952ac4cea4f (context by lk-fe61ccf5-cf4c-4b77-9dc5-101ec04dc246)

```text
§4. De exploitant houdt elk keuringsattest van de elektrische installatie en, indien van toepassing het zoneringsplan, ter inzage van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen en van de toezichthouder en dit ten minste tot het attest van het tweede navolgende gelijkaardige onderzoek beschikbaar is.
```

