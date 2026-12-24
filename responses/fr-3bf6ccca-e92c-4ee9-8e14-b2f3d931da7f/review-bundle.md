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
  "detail": "run by the remote factory executor at 50c1c711fba127848c9c63296472d5d099a4ad16"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.6,
  "detail": "run by the remote factory executor at 50c1c711fba127848c9c63296472d5d099a4ad16"
 }
]
```

## lk-e22b8b97-01bc-4805-9ee9-706540ab60cd

- inputSha256: `857026da11030ce417df58b2607f7c32815b08547c43e168c9f0662971a7625e`
- dependencyDigests: `{}`
- passages: subcontracting-act-2024-05-15/p-009024116de38904bb74d406 (context), subcontracting-act-2024-05-15/p-a2d2968d9c562b136a135df4 (cited), subcontracting-act-2024-05-15/p-a45996409c242f3e3ff2b82b (context), subcontracting-act-2024-05-15/p-ab1e96fbc332781c662c3cca (context), subcontracting-act-2024-05-15/p-1915bca820ae2350d3c96c62 (cited), subcontracting-act-2024-05-15/p-9a25c46745d5a60d99ad4dde (context), social-penal-code-act-2024-05-15-implementing-decrees-list/p-4fb78a9c7236cf39b788a9b8 (cited), social-penal-code-act-2024-05-15-implementing-decrees-list/p-cd4095fd792ea9057a7199fe (cited), wage-protection-act-1965/p-76657260942f455ee2aa99c3 (context), wage-protection-act-1965/p-71ad8c03c400db214f5238df (cited), wage-protection-act-1965/p-e372d16a9321f75c2874ce2b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e22b8b97-01bc-4805-9ee9-706540ab60cd","kind":"reference","title":"Wage Protection Act art. 35/8 (Act of 15 May 2024 art. 158): separate joint liability regime for employing illegally staying third-country nationals","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"subcontracting-act-2024-05-15","passageId":"p-a2d2968d9c562b136a135df4","quote":"wordt de hoofdelijke aansprakelijkheid in geval van tewerkstelling van een illegaal verblijvende onderdaan van een derde land in Belgi"},{"id":"e2","sourceId":"subcontracting-act-2024-05-15","passageId":"p-a2d2968d9c562b136a135df4","quote":"Voor de toepassing van de artikelen 3 tot 6, 10, 13 tot 15, 16, 18 en 23 van deze wet wordt de hoofdelijk aansprakelijke gelijkgesteld met de werkgever."},{"id":"e3","sourceId":"subcontracting-act-2024-05-15","passageId":"p-a2d2968d9c562b136a135df4","quote":"De post- of banktaks mag door de hoofdelijk aansprakelijke bedoeld in deze afdeling niet worden afgetrokken van het nog verschuldigd loon."},{"id":"e4","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1915bca820ae2350d3c96c62","quote":"De artikelen 149 tot 174 van dit hoofdstuk treden in werking op een door de Koning bepaalde datum, die echter niet later mag zijn dan 1 juli 2025."},{"id":"e5","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"2 uitvoeringbesluiten"},{"id":"e6","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"7 januari 2025. - Koninklijk besluit tot bepaling van de datum van inwerkingtreding van de afdelingen 2, 3 en 4, van hoofdstuk 11 en artikel 178 van de wet van 15 mei 2024"},{"id":"e7","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-cd4095fd792ea9057a7199fe","quote":"27 november 2024. - Koninklijk besluit tot bepaling van de samenstelling en de werking van het wetenschappelijk Comit"},{"id":"e8","sourceId":"wage-protection-act-1965","passageId":"p-71ad8c03c400db214f5238df","quote":"(1)<W 2024-05-15/19, art. 158, 036; Inwerkingtreding : 01-07-2025>"}],"actor":{"text":"Person jointly liable for wages in the case of employment of an illegally staying third-country national.","evidenceIds":["e1"]},"action":{"text":"By derogation from sections 1, 1/1 and 1/2, joint liability in that case is governed by its own section; the jointly liable person is assimilated to the employer for the listed articles and may not deduct postal or bank charges from wage still owed.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Entry into force: art. 158 of the Act of 15 May 2024, which replaces art. 35/8 of the Wage Protection Act, is one of arts. 149 to 174, which enter into force on a date set by the King and at the latest on 1 July 2025 (art. 179, first paragraph). The Justel list of the Act's implementing decrees (a secondary listing, not law, archived in December 2026) names two decrees only, neither of which concerns these articles, and the Justel consolidation of the Wage Protection Act gives 'Inwerkingtreding : 01-07-2025' for the article. Art. 35/8 therefore applies from 1 July 2025, the statutory latest date.","evidenceIds":["e4","e5","e6","e7","e8"]}],"limitations":["The rest of that section (arts. 35/9 ff.) is in the archived Wage Protection Act (wage-protection-act-1965) and was read on 9 December 2026 (see the follow-up below). Flie holds no immigration-status data and should not infer it.","Art. 179, first paragraph (passage p-1915bca820ae2350d3c96c62, now cited), brings arts. 149 to 174 into force on a date set by the King, at the latest 1 July 2025. No start decree is listed among the Act's implementing decrees on Justel as archived in December 2026 (source social-penal-code-act-2024-05-15-implementing-decrees-list, secondary), so the latest date applies and the articles are in force under the Act itself since 1 July 2025.","Archived Justel text of the Act of 15 May 2024 as saved; amendments after the archived consolidation and royal decrees made under the Wage Protection Act provisions it inserts or replaces were not verified; the entry-into-force date is settled as far as the archived texts go (see the follow-up of 10 December 2026). Research proposition reviewed by Opus against the saved texts, not validated, not legal advice; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Follow-up 2026-12-09: the consolidated Wage Protection Act is archived as `wage-protection-act-1965` and arts. 35/8 to 35/12 were read now. Art. 35/8 reads as quoted (Justel footnote: Act of 15 May 2024, art. 158, in force 1 July 2025). Art. 35/9: outside a chain the contractor, and in a chain the intermediate contractor, is jointly liable for wages still owed by its direct subcontractor, unless it holds a written statement that the subcontractor does not and will not employ illegally staying third-country nationals, and in any case from the moment it knows of such employment. Art. 35/10: in a chain the main and intermediate contractors that know are liable for an indirect subcontractor's wage debt from that moment. Art. 35/11: a principal that knows is liable, except a natural person having activities carried out for private purposes only. The notice of art. 49/2 of the Social Penal Code can prove knowledge, and art. 35/12 requires that notice to be posted. This confirms the claim and fills in the scope. Claims unchanged.","Follow-up 2026-12-10: the Justel list of implementing decrees of the Act of 15 May 2024 (social-penal-code-act-2024-05-15-implementing-decrees-list, secondary listing, not law) was read. It names only the royal decree of 7 January 2025 (chapter 11, sections 2 to 4, and art. 178) and the royal decree of 27 November 2024 (SIOD scientific committee); no decree sets the date of arts. 149 to 174, so the statutory latest date of 1 July 2025 applies, which the Justel footnote of art. 35/8 in the archived Wage Protection Act matches. 'Implementing decree not read' is corrected to 'no start decree listed'; a timing claim now cites art. 179, the list and the footnote. Still open: whether any royal decree implementing the inserted article exists. Such decrees would be made under the Wage Protection Act, not under the Act of 15 May 2024, so this list does not show them; Justel counts 35 implementing decrees for the Wage Protection Act, and they are not archived as a list. Other claims unchanged."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e8","e4"],"note":"Art. 35/8 of the Wage Protection Act of 12 April 1965 was replaced by art. 158 of the Act of 15 May 2024. Art. 179 of that Act sets 1 July 2025 as the latest start, and Justel gives 1 July 2025 under the article. No archived decree sets an earlier date. An earlier wording of art. 35/8 may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fd279b78-fb81-431d-8e12-d86f1b3e9cfd

- inputSha256: `c5607c16a15afae92fc750fb4830211e29b7e74dde682bfb8d56911713232cc6`
- dependencyDigests: `{}`
- passages: subcontracting-act-2024-05-15/p-e526e8d563d670738f83f3db (context), subcontracting-act-2024-05-15/p-f6a17ef20d0e4fb1134f48de (cited), subcontracting-act-2024-05-15/p-009024116de38904bb74d406 (context), subcontracting-act-2024-05-15/p-ab1e96fbc332781c662c3cca (context), subcontracting-act-2024-05-15/p-1915bca820ae2350d3c96c62 (cited), subcontracting-act-2024-05-15/p-9a25c46745d5a60d99ad4dde (context), social-penal-code-act-2024-05-15-implementing-decrees-list/p-4fb78a9c7236cf39b788a9b8 (cited), social-penal-code-act-2024-05-15-implementing-decrees-list/p-cd4095fd792ea9057a7199fe (cited), wage-protection-act-1965/p-27e24f991207596e4456d2af (context), wage-protection-act-1965/p-a1ca2951e549d4573a3eef74 (cited), wage-protection-act-1965/p-ad6a99e196695e2692ab37d4 (context), social-penal-code-2010/p-a0fd7920450c2c9776a6e431 (context), social-penal-code-2010/p-cc2aaaa9cb0b0ab4a6440998 (cited), social-penal-code-2010/p-bb0677ef650701806fbc4fc4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fd279b78-fb81-431d-8e12-d86f1b3e9cfd","kind":"obligation","title":"Wage Protection Act art. 35/6/12: posting the art. 49/4 notice at the workplace (removals)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"subcontracting-act-2024-05-15","passageId":"p-f6a17ef20d0e4fb1134f48de","quote":"De gemelde werkgever moet een afschrift van de schriftelijke kennisgeving bedoeld in artikel 49/4 van het Sociaal Strafwetboek ophangen"},{"id":"e2","sourceId":"subcontracting-act-2024-05-15","passageId":"p-f6a17ef20d0e4fb1134f48de","quote":"hangen op dezelfde plaats(en) een afschrift van de schriftelijke kennisgeving op indien de gemelde werkgever de ophanging bedoeld in het eerste lid niet heeft verricht."},{"id":"e3","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1915bca820ae2350d3c96c62","quote":"De artikelen 149 tot 174 van dit hoofdstuk treden in werking op een door de Koning bepaalde datum, die echter niet later mag zijn dan 1 juli 2025."},{"id":"e4","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"2 uitvoeringbesluiten"},{"id":"e5","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"7 januari 2025. - Koninklijk besluit tot bepaling van de datum van inwerkingtreding van de afdelingen 2, 3 en 4, van hoofdstuk 11 en artikel 178 van de wet van 15 mei 2024"},{"id":"e6","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-cd4095fd792ea9057a7199fe","quote":"27 november 2024. - Koninklijk besluit tot bepaling van de samenstelling en de werking van het wetenschappelijk Comit"},{"id":"e7","sourceId":"wage-protection-act-1965","passageId":"p-a1ca2951e549d4573a3eef74","quote":"(1)<Ingevoegd bij W 2024-05-15/19, art. 156, 036; Inwerkingtreding : 01-07-2025>"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-cc2aaaa9cb0b0ab4a6440998","quote":"(1)<Ingevoegd bij W 2024-05-15/19, art. 166, 068; Inwerkingtreding : 01-07-2025>"}],"actor":{"text":"The notified employer; subsidiarily the jointly liable persons of art. 35/6/8.","evidenceIds":["e1","e2"]},"action":{"text":"Post a copy of the written art. 49/4 Social Penal Code notice at the place(s) referred to in art. 49/4, second paragraph, 4°; jointly liable persons must post it if the notified employer has not.","evidenceIds":["e1","e2"]},"timing":[{"text":"Entry into force: art. 156 of the Act of 15 May 2024, which inserts art. 35/6/12 of the Wage Protection Act, is one of arts. 149 to 174, which enter into force on a date set by the King and at the latest on 1 July 2025 (art. 179, first paragraph). The Justel list of the Act's implementing decrees (a secondary listing, not law, archived in December 2026) names two decrees only, neither of which concerns these articles, and the Justel consolidation of the Wage Protection Act gives 'Inwerkingtreding : 01-07-2025' for the article. Art. 35/6/12 therefore applies from 1 July 2025, the statutory latest date.","evidenceIds":["e3","e4","e5","e6","e7"]}],"limitations":["Art. 49/4 Social Penal Code (inserted by art. 166) is in the archived consolidated code (social-penal-code-2010) and was read in full on 9 December 2026 (see the follow-up below).","Scope is removals (verhuissector, defined by reference to art. 4/2 of the royal decree of 22 January 2010); this is not construction work. Relevant to Flie only by analogy or for companies that also perform removals; verify sector classification before relying on it.","Art. 179, first paragraph (passage p-1915bca820ae2350d3c96c62, now cited), brings arts. 149 to 174 into force on a date set by the King, at the latest 1 July 2025. No start decree is listed among the Act's implementing decrees on Justel as archived in December 2026 (source social-penal-code-act-2024-05-15-implementing-decrees-list, secondary), so the latest date applies and the articles are in force under the Act itself since 1 July 2025.","Archived Justel text of the Act of 15 May 2024 as saved; amendments after the archived consolidation and royal decrees made under the Wage Protection Act provisions it inserts were not verified; the entry-into-force date is settled as far as the archived texts go (see the follow-up of 10 December 2026). Research proposition reviewed by Opus against the saved texts, not validated, not legal advice; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Follow-up 2026-12-09: the consolidated Social Penal Code is archived as `social-penal-code-2010` and art. 49/4 was read now; art. 35/6/12 was also checked in the consolidated `wage-protection-act-1965`. Art. 49/4: social inspectors notify in writing the jointly liable persons of art. 35/6/8 that their contractor's or the next subcontractor's identification data were entered in the database of art. 35/15; the notice states the employer's identification data, the date of entry, the identity and address of the recipients and, in 4°, the place or places where the removals work is carried out by that employer's workers for the jointly liable persons; a copy goes to the employer concerned; FOD WASO keeps the data while the employer is in the database and at most five years from the notice. Both articles carry the Justel footnote 'Inwerkingtreding : 01-07-2025'. This confirms the claim. Claims unchanged.","Follow-up 2026-12-10: the Justel list of implementing decrees of the Act of 15 May 2024 (social-penal-code-act-2024-05-15-implementing-decrees-list, secondary listing, not law) was read. It names only the royal decree of 7 January 2025 (chapter 11, sections 2 to 4, and art. 178) and the royal decree of 27 November 2024 (SIOD scientific committee); no decree sets the date of arts. 149 to 174, so the statutory latest date of 1 July 2025 applies, which the Justel footnote of art. 35/6/12 in the archived Wage Protection Act matches. 'Implementing decree not read' is corrected to 'no start decree listed'; a timing claim now cites art. 179, the list and the footnote. Still open: whether any royal decree implementing the inserted article exists. Such decrees would be made under the Wage Protection Act, not under the Act of 15 May 2024, so this list does not show them; Justel counts 35 implementing decrees for the Wage Protection Act, and they are not archived as a list. Other claims unchanged."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e7","e3","e8"],"note":"Art. 35/6/12 of the Wage Protection Act of 12 April 1965 was inserted by art. 156 of the Act of 15 May 2024. Art. 179 of that Act sets 1 July 2025 as the latest start, and Justel gives 1 July 2025 under the article. No archived decree sets an earlier date. Art. 49/4 of the Social Penal Code, which governs the notice, has the same start."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0b368dc0-484d-4dcb-b7a1-ec681cc72079

- inputSha256: `14c164396faffe388179d3f404d523746df69c5b45c6d80120f0b6000de04d9e`
- dependencyDigests: `{}`
- passages: threshold-royal-decree-2016-02-15/p-90dccc01256e3144e6baeeb6 (context), threshold-royal-decree-2016-02-15/p-295d87f5bf81b3eddd7fe2c8 (cited), threshold-royal-decree-2016-02-15/p-04efc5babdea7d68ffd3c57b (context), threshold-royal-decree-2016-02-15/p-b867fd6f1e76d482cb9acb7a (context), threshold-royal-decree-2016-02-15/p-08a77652cd60e6a4886c35ed (cited), threshold-royal-decree-2016-02-15/p-d55820fbbd57755003e857b6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b368dc0-484d-4dcb-b7a1-ec681cc72079","kind":"reference","title":"Royal decree of 15 February 2016 preamble: legal basis and construction fair-competition motivation for the presence-registration threshold change","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"threshold-royal-decree-2016-02-15","passageId":"p-295d87f5bf81b3eddd7fe2c8","quote":"Gelet op de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, artikel 31bis"},{"id":"e2","sourceId":"threshold-royal-decree-2016-02-15","passageId":"p-295d87f5bf81b3eddd7fe2c8","quote":"Het verzoek om spoedbehandeling is gemotiveerd door het feit dat de inwerkingtreding van het besluit, voorzien is op 1 januari 2016, in uitvoering van het tripartite `plan voor eerlijke concurrentie' in de bouwsector, dat ondertekend werd op 8 juli 2015."},{"id":"e3","sourceId":"threshold-royal-decree-2016-02-15","passageId":"p-295d87f5bf81b3eddd7fe2c8","quote":"Gelet op het advies nr. 1.965 van de Nationale Arbeidsraad, gegeven op 15 december 2015;"},{"id":"e4","sourceId":"threshold-royal-decree-2016-02-15","passageId":"p-08a77652cd60e6a4886c35ed","quote":"Art. 2. Dit besluit treedt in werking op 1 maart 2016."}],"actor":{"text":"The King, acting under art. 31bis, § 2, third paragraph, of the Welfare Act of 4 August 1996 (inserted by the Act of 8 December 2013).","evidenceIds":["e1"]},"action":{"text":"Adopts the decree changing the presence-registration threshold as part of the tripartite construction 'fair competition plan' of 8 July 2015, after advice of the National Labour Council and other bodies.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"The preamble states entry into force had been planned for 1 January 2016 (urgency motive).","evidenceIds":["e2"]}],"limitations":["The assigned passage is the preamble only. The operative change (art. 1: '800.000' replaced by '500.000' in art. 31bis, § 2, first paragraph) and entry into force on 1 March 2016 (art. 2) are in passages p-b867fd6f1e76d482cb9acb7a and p-08a77652cd60e6a4886c35ed, assigned to another batch and not cited here; the planned 1 January 2016 date in the preamble is not the actual entry-into-force date.","Later amendments to art. 31bis (including 2026 changes noted in the register) were not verified; do not take the threshold from this decree as current law. Research proposition reviewed by Opus against the saved texts, not validated, not legal advice; empty claim arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-03-01","evidenceIds":["e4"],"note":"Art. 2 of the royal decree of 15 February 2016: the decree enters into force on 1 March 2016. The 1 January 2016 date in the preamble was only planned. The date is that of the decree whose legal basis and motives the record describes; it does not show that the threshold is unchanged today."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a9bf747c-b5a0-440c-a329-e59e35c98e8c

- inputSha256: `a66b67f26b2f44a4cd6dd3244fc7a182a17a63851ebc0110f985b907b09a6e12`
- dependencyDigests: `{}`
- passages: unemployment-royal-decree-1991/p-b9e0d9e7c15c333cbc355a35 (context), unemployment-royal-decree-1991/p-754a243ed6ab447205274a03 (cited), unemployment-royal-decree-1991/p-d7957e4052cbcde3a8e9c21c (context), unemployment-royal-decree-1991/p-27b97e15f0e3639db444a94f (context), unemployment-royal-decree-1991/p-84f2f66f75d40a683bcd6e10 (cited), unemployment-royal-decree-1991/p-3ea12490a08480f257e205d9 (context), bad-weather-wages-royal-decree-1981/p-dd8beaf8bb54f8208a2d809b (context), bad-weather-wages-royal-decree-1981/p-1c438d3f4110a625f0872ad3 (cited), bad-weather-wages-royal-decree-1981/p-5e7e9c625e2bc683e8b5e800 (context), bad-weather-wages-royal-decree-1981/p-33b326792f1b76db80fec3a9 (context), bad-weather-wages-royal-decree-1981/p-6399be20768115fc56b60dc5 (cited), bad-weather-wages-royal-decree-1981/p-5e650aede119fcc6f98fb07d (context), employment-contracts-act-1978/p-642f10cfc4578c5f1d10b986 (context), employment-contracts-act-1978/p-cf30d417bb184a66a5246af7 (cited), employment-contracts-act-1978/p-082e6dc951e2d2aeb52b2e28 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a9bf747c-b5a0-440c-a329-e59e35c98e8c","kind":"exception","title":"Unemployment royal decree art. 46 § 2: the PC 124 mobility allowance is not wage for a day on which a construction worker who cannot start work has no right to wages","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-754a243ed6ab447205274a03","quote":"De mobiliteitsvergoeding die toegekend wordt aan de werkman die ressorteert onder het paritair comit"},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-754a243ed6ab447205274a03","quote":"bouwbedrijf, wordt niet als loon beschouwd, indien zij betrekking heeft op een dag waarvoor de werkman die het werk niet kan aanvatten"},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-754a243ed6ab447205274a03","quote":"krachtens de uitvoeringsbesluiten van artikel 27, tweede lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, geen recht heeft op loon."},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-84f2f66f75d40a683bcd6e10","quote":"Om uitkeringen te kunnen genieten moet de werkloze wegens omstandigheden onafhankelijk van zijn wil zonder arbeid en zonder loon zijn."},{"id":"e5","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-1c438d3f4110a625f0872ad3","quote":"In afwijking van artikel 27, eerste lid, 2� van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, heeft recht op het loon dat hem zou zijn toegekomen indien hij zijn dagtaak normaal had kunnen volbrengen, de werkman die, op het ogenblik dat hij zich naar het werk begeeft geschikt is om te werken en die, op het ogenblik dat hij zich op de bouwplaats aanbiedt, vaststelt dat hij zijn normale arbeidstaak kan aanvatten, maar die, buiten het geval van staking, wegens het slechte weder, de arbeid waaraan hij bezig was, niet kan verder zetten."},{"id":"e6","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-6399be20768115fc56b60dc5","quote":"Gelet op de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, inzonderheid op artikel 27, laatste lid;"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-cf30d417bb184a66a5246af7","quote":"hetzij de arbeid niet kan beginnen wanneer hij zich normaal op de plaats van het werk had begeven, hetzij de arbeid, waaraan hij bezig was, niet kan voortzetten."},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-cf30d417bb184a66a5246af7","quote":"De Koning, kan, na eensluidend en eenparig advies van het bevoegde paritair comit� of van de Nationale Arbeidsraad van de bepalingen van het vorige lid afwijken."},{"id":"e9","sourceId":"unemployment-royal-decree-1991","passageId":"p-754a243ed6ab447205274a03","quote":"Art. 46.<KB 2006-07-28/33, art. 3, 154; Inwerkingtreding : 01-08-2006>"}],"actor":{"text":"A blue-collar worker under Joint Committee 124 (construction) who receives the sector mobility allowance.","evidenceIds":["e1"]},"action":{"text":"The mobility allowance is not treated as wage for the 'without wage' condition of art. 44 when it relates to a day on which the worker, unable to start work, has no right to wages under the decrees implementing art. 27, second paragraph, of the Employment Contracts Act.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Applies only to days without a wage entitlement under those implementing decrees. Art. 27 of the Employment Contracts Act gives the guaranteed daily wage both to a worker who cannot start work and to one who cannot continue it, and lets the King derogate on the unanimous advice of the joint committee. For construction the royal decree of 16 December 1981 (taken under that power; art. 1bis inserted from 1 October 1999) derogates from art. 27, first paragraph, 2°: it gives the wage to the worker who, on arriving at the site, finds he can start his normal task but cannot continue it because of bad weather. It gives nothing to the worker who cannot start because of bad weather; read a contrario, that is the day without a right to wages that art. 46 § 2 means. Other days follow the general wage definition.","evidenceIds":["e2","e3","e5","e6","e7","e8"]}],"limitations":["Research package rq-76e886cae64e0bf6b79a52b2da500517 (p-754a243ed6ab447205274a03, p-84f2f66f75d40a683bcd6e10).","Consolidated Dutch text of the royal decree of 25 November 1991 on unemployment regulations (Justel, text updated to 14 October 2026) as archived; the ministerial decree of 26 November 1991, RVA instructions and later amendments were not read unless stated. Legislation. The archived extraction replaces characters such as §, ° and accented letters with U+FFFD; quotes keep the text exactly as extracted.","9 December 2026 follow-up: the implementing decree is identified. The royal decree of 16 December 1981 on wages of construction workers for hours lost to bad weather (source bad-weather-wages-royal-decree-1981; amending decree source bad-weather-wages-amendment-royal-decree-1999-05-03) is taken under the derogation power of art. 27 of the Employment Contracts Act (its preamble says 'last paragraph', the paragraph art. 46 § 2 calls the second) and its art. 1bis derogates from art. 27, first paragraph, 2°. The decree does not say in so many words that the worker who cannot start has no wage; that follows a contrario from the derogation and is an interpretation, though the wording of art. 46 § 2 ('who cannot start work') points to the same case. The decree applies to the listed construction activities of its art. 1 only, and to bad weather only; no decree covering other causes was found. For Flie, a mobility allowance recorded for a trip to a site where work could not start because of bad weather does not by itself turn the day into a paid day.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-08-01","evidenceIds":["e9"],"note":"Art. 46 of the unemployment royal decree of 25 November 1991 was replaced by the royal decree of 28 July 2006 from 1 August 2006; the archived copy shows no later amendment mark in the quoted part of § 2. The construction wage rule that the record uses to explain it (royal decree of 16 December 1981, art. 1bis) is older, from 1 October 1999. An earlier wording may have applied before 1 August 2006."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ac060ea5-a2e0-4342-960d-3a3a47a8a8c5

- inputSha256: `bf240a808122a5572b03953b21d4852ca6dfa21d67d45b057c891fa661f6d2ea`
- dependencyDigests: `{}`
- passages: various-fiscal-provisions-act-2024-05-12/p-238b453d60596a89e11fccc7 (context), various-fiscal-provisions-act-2024-05-12/p-6ae75c8fc9e0f5bdad3b4388 (cited), various-fiscal-provisions-act-2024-05-12/p-13beed4942e931556e450e3c (context), various-fiscal-provisions-act-2024-05-12/p-7f0846c235af92d978c9f98b (context), various-fiscal-provisions-act-2024-05-12/p-71ee8c68a67ce870175d79c4 (cited), various-fiscal-provisions-act-2024-05-12/p-c53bcc1adedd27f6d3e8864c (context), various-fiscal-provisions-act-2024-05-12/p-f569f5b9083047b408544d26 (context), various-fiscal-provisions-act-2024-05-12/p-2e52c0e755d75f1cb22e805e (cited), various-fiscal-provisions-act-2024-05-12/p-9f30eebd9ceed97e322bcf61 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ac060ea5-a2e0-4342-960d-3a3a47a8a8c5","kind":"exception","title":"Withholding tax that an employer was exempted from paying over (for example under the overtime or construction team-work exemptions) may not be included in the investment-deduction base of fixed assets the business builds itself with those wages (Income Tax Code art. 68 as supplemented by the Act of 12 May 2024, assets from 1 January 2025)","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-6ae75c8fc9e0f5bdad3b4388","quote":"Wanneer evenwel in de aanschaffingswaarde of beleggingswaarde van de vaste activa die in nieuwe staat tot stand worden gebracht, bezoldigingen zijn begrepen, waarvan de werkgever in toepassing van titel 6, hoofdstuk 1, afdeling 4, onderafdeling 3, een deel of het geheel van de bedrijfsvoorheffing niet in de Schatkist heeft gestort, mag deze niet doorgestorte bedrijfsvoorheffing niet in de berekeningsbasis van de investeringsaftrek worden opgenomen."},{"id":"e2","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-71ee8c68a67ce870175d79c4","quote":"De artikelen 3 tot 17 en 20 zijn van toepassing op vanaf 1 januari 2025 verkregen of tot stand gebrachte vaste activa."},{"id":"e3","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-2e52c0e755d75f1cb22e805e","quote":"1 januari 2025 (Art.19) (Art.2) (Art.20) (Art.3-Art.17)"}],"actor":{"text":"Employer that creates new fixed assets itself and whose wage costs in those assets benefited from an exemption from paying over payroll withholding tax.","evidenceIds":["e1"]},"action":{"text":"Excludes the withholding tax not paid over to the Treasury from the base on which the investment deduction is calculated.","evidenceIds":["e1"]},"conditions":[{"text":"The wages are included in the acquisition or investment value of newly created fixed assets, and the employer did not pay over part or all of the withholding tax under Income Tax Code title 6, chapter 1, section 4, subsection 3 (the exemptions from paying over withholding tax).","evidenceIds":["e1"]}],"timing":[{"text":"Applies to fixed assets acquired or created from 1 January 2025.","evidenceIds":["e2","e3"]}],"limitations":["Research package rq-d496edc4bf8cd9af906c0fe50a9dba69 (context passage p-6ae75c8fc9e0f5bdad3b4388, art. 3, outside the package but in the same chapter).","Source: Act of 12 May 2024 on various fiscal provisions (various-fiscal-provisions-act-2024-05-12), Justel consolidated Dutch text with updates to 27 February 2026. The passages have no version ID; force on the research date (8 December 2026) and later amendments of the Income Tax Code were not verified against the Belgian Official Gazette. The Income Tax Code 1992 itself is not archived in consolidated form, so the amended articles were read only as quoted by this act.","That subsection 3 covers arts. 275/1 to 275/12 (including the overtime and construction team-work exemptions) is the usual numbering but was not verified against the Code here.","For Flie: hours recorded on a company's own construction of fixed assets would matter to its accountant; no product rule.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e2","e3"],"note":"Art. 21, second paragraph, of the Act of 12 May 2024: arts. 3 to 17 and 20 apply to fixed assets acquired or created from 1 January 2025. Art. 3 adds this rule to art. 68 of the Income Tax Code. The rule therefore depends on the date of the asset. The consolidated text of art. 68 is not archived, so a later change of it was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9c4e1939-a7f8-49de-b85e-c77309bf9baa

- inputSha256: `2f2a5d5e99dc147310b8174b64bdfe0c473ddb7427588e01fb592bae47163d98`
- dependencyDigests: `{}`
- passages: vat-royal-decree-1-art-20/p-6bf980779106a5adeb6a37e7 (context), vat-royal-decree-1-art-20/p-832fa2b5680f41fcc33433a2 (cited), vat-royal-decree-1-art-20/p-5b039e3ac045e1786116d7cf (context), vat-royal-decree-1-art-20/p-abce7d513a7c944e946b9b3c (context), vat-royal-decree-1-art-20/p-e51776f4f675ec7892fdb972 (cited), vat-royal-decree-1-art-20/p-6f574f3e96d09fa963120d10 (cited), vat-royal-decree-1-art-20/p-c33d5ebd1b72d8dae7a49a60 (cited), vat-royal-decree-1-art-20/p-e4821b5c166f4caa68b7df0e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9c4e1939-a7f8-49de-b85e-c77309bf9baa","kind":"definition","title":"Royal decree no. 1 on VAT art. 20, § 2: the reverse-charge regime covers all works in immovable property in the sense of VAT Code art. 19, § 2 and, where they are not such works, supplying and fixing to a building of parts of central heating, air conditioning, sanitary and electrical installations (not lighting appliances and lamps), bell, fire and burglar alarms and house telephones, kitchen and bathroom cupboards, sinks, washbasins, hoods and fans, external shutters and roller blinds, supplying and laying wall and floor coverings, fixing, placing, repairing, maintaining and cleaning such goods, and making staff available for any of these works","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee","REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"vat-royal-decree-1-art-20","passageId":"p-832fa2b5680f41fcc33433a2","quote":"Wordt bedoeld alle werk in onroerende staat in de zin van artikel 19, § 2, van het Wetboek."},{"id":"e2","sourceId":"vat-royal-decree-1-art-20","passageId":"p-832fa2b5680f41fcc33433a2","quote":"1° iedere handeling die tot voorwerp heeft zowel de levering als de aanhechting aan een gebouw:"},{"id":"e3","sourceId":"vat-royal-decree-1-art-20","passageId":"p-832fa2b5680f41fcc33433a2","quote":"c) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische installatie van een gebouw, met uitzondering van toestellen voor de verlichting en van lampen;"},{"id":"e4","sourceId":"vat-royal-decree-1-art-20","passageId":"p-832fa2b5680f41fcc33433a2","quote":"f) van luiken, rolluiken en rolgordijnen die aan de buitenkant van het gebouw worden geplaatst;"},{"id":"e5","sourceId":"vat-royal-decree-1-art-20","passageId":"p-832fa2b5680f41fcc33433a2","quote":"2° iedere handeling die tot voorwerp heeft zowel de levering van wandbekleding of vloerbedekking als de plaatsing ervan in een gebouw, ongeacht of die bekleding of bedekking aan het gebouw wordt vastgehecht of eenvoudig ter plaatse op maat wordt gesneden volgens de afmetingen van de te bedekken oppervlakte;"},{"id":"e6","sourceId":"vat-royal-decree-1-art-20","passageId":"p-832fa2b5680f41fcc33433a2","quote":"3° ieder werk dat bestaat in het aanhechten, het plaatsen, het herstellen, het onderhouden en het reinigen van goederen bedoeld in 1° of 2° hierboven."},{"id":"e7","sourceId":"vat-royal-decree-1-art-20","passageId":"p-832fa2b5680f41fcc33433a2","quote":"Wordt ook bedoeld de terbeschikkingstelling van personeel met het oog op het verrichten van een werk in onroerende staat of van een onder 1°, 2° of 3°, hierboven bedoelde handelingen."},{"id":"e8","sourceId":"vat-royal-decree-1-art-20","passageId":"p-832fa2b5680f41fcc33433a2","quote":"a) van de bestanddelen of een gedeelte van de bestanddelen van een installatie voor centrale verwarming of airconditioning, daaronder begrepen de branders, de reservoirs en de regel- en controletoestellen verbonden aan de ketels of aan de radiatoren;"},{"id":"e9","sourceId":"vat-royal-decree-1-art-20","passageId":"p-832fa2b5680f41fcc33433a2","quote":"e) van opbergkasten, gootstenen, gootsteenkasten en meubels met ingebouwde gootsteen, wastafels en meubels met ingebouwde wasbak, zuigkappen, ventilators en luchtverversers waarmee een keuken of badkamer is uitgerust;"},{"id":"e10","sourceId":"vat-royal-decree-1-art-20","passageId":"p-832fa2b5680f41fcc33433a2","quote":"b) van de bestanddelen of een gedeelte van de bestanddelen van een sanitaire installatie van een gebouw en, meer algemeen, van alle vaste toestellen voor sanitair of hygiënisch gebruik aangesloten op een waterleiding of een riool;"},{"id":"e11","sourceId":"vat-royal-decree-1-art-20","passageId":"p-832fa2b5680f41fcc33433a2","quote":"van brandalarmtoestellen, van alarmtoestellen tegen diefstal en van een huistelefoon;"},{"id":"e12","sourceId":"vat-royal-decree-1-art-20","passageId":"p-e51776f4f675ec7892fdb972","quote":"(De tekst van KB nr. 1, artikel 20, is van toepassing met ingang van 01.01.2002 (Art. 3, KB 02.04.2002))"},{"id":"e13","sourceId":"vat-royal-decree-1-art-20","passageId":"p-6f574f3e96d09fa963120d10","quote":"de medecontractant van de in België gevestigde belastingplichtige die een van de in § 2 aangeduide handelingen verricht"},{"id":"e14","sourceId":"vat-royal-decree-1-art-20","passageId":"p-c33d5ebd1b72d8dae7a49a60","quote":"Wordt bedoeld alle werk in onroerende staat in de zin van artikel 19, § 2, van het Wetboek."}],"actor":{"text":"Operations performed by the provider referred to in art. 20, § 1 (taxable person established in Belgium).","evidenceIds":["e1"]},"action":{"text":"Defines the operations subject to the art. 20 reverse charge.","evidenceIds":["e1","e2","e5","e6","e7"]},"conditions":[{"text":"Works in immovable property within VAT Code art. 19, § 2, and, to the extent they are not such works: supply with fixing to a building of heating or air-conditioning parts, sanitary installation parts and fixed sanitary appliances connected to water or sewer, electrical installation parts (not lighting appliances and lamps), bell, fire alarm, burglar alarm and house telephone parts, kitchen or bathroom cupboards, sinks, washbasins, hoods, fans and air fresheners, and external shutters, roller shutters and blinds.","evidenceIds":["e1","e2","e3","e4","e8","e9","e10","e11"]},{"text":"Supply and laying of wall or floor coverings in a building, whether fixed or just cut to size on site; fixing, placing, repairing, maintaining and cleaning the goods above; making staff available for any of these works.","evidenceIds":["e5","e6","e7"]}],"limitations":["Research package rq-d4b224720db3a80e7da05b03252a7ef0. Assigned passages cited: p-832fa2b5680f41fcc33433a2.","Source: FisconetPlus text of royal decree no. 1, art. 20, current text from 1 January 2024 with its version history. FisconetPlus is an unofficial consolidation; the Official Gazette texts of the amending decrees were not read.","The same § 2 text is also in the Justel copy (p-f8b1565de284a285ec7c2821) and in every historical version of the package (p-651e4f5054d7ac4bd28adce7, p-6633a707496854b95f2127dc, p-abd18f955db8a4c10376e8ae, p-916c9ef4d405f5d7e4dc502a, p-8e092df75cd3832fe037e034, p-c33d5ebd1b72d8dae7a49a60, p-5548a8031d1a849261ab5058), which differ only in punctuation; § 2 has not changed since 1 January 1993.","The definition of works in immovable property in VAT Code art. 19, § 2 was not read. Other legal regimes reuse this list (invoice withholding and joint liability under art. 30bis of the social security act and art. 400 of the income tax code, the presumption of employment in the Labour Relations Act); see existing propositions lk-9baf03d0-2562-420c-ad8c-7975094cdec9 and lk-ee080b26-0863-4af3-a6da-350cefcdcb2e.","For Flie: the list could be shown as information when the office classifies a work order or invoice line as 'art. 20 § 2 works'; the classification stays the company's own choice.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2002-01-01","evidenceIds":["e12","e13","e14"],"note":"Art. 20 of royal decree no. 1 on VAT: § 2, the list in this record, has the same words in every archived version since 1 January 1993. The record also names the provider as a taxable person established in Belgium; those words of § 1 first appear in the version that applies from 1 January 2002, so that later date is used. Later changes (2004 to 2024) concern §§ 1, 3 and 4. The definition in art. 19, § 2, of the VAT Code was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-37e35779-fbdf-458a-8bb2-cbaf419c22de

- inputSha256: `8ba3a46f9f56e8fcbcf51b038cb4009434d4c01d43e2310614f078fe46811564`
- dependencyDigests: `{}`
- passages: walloon-site-coordination-exemptions-decree-2015-07-16-fr/p-389a2403576c4c06cd5d571e (context), walloon-site-coordination-exemptions-decree-2015-07-16-fr/p-4b3b0a137c1d49ce64da3cef (cited), walloon-site-coordination-exemptions-decree-2015-07-16-fr/p-dbf1257e00c5cbac6cddcc4e (context), walloon-road-works-decree-2009/p-347a9f9b5ef5a0062ec31dfe (context), walloon-road-works-decree-2009/p-d6df060ba18508a8d30f718b (cited), walloon-road-works-decree-2009/p-a307539ce35a4e4b0c004494 (context), walloon-road-works-decree-2009/p-40e96fd45bc9b0f656a38d99 (context), walloon-road-works-decree-2009/p-141e0df94b7c6c6b0fa4d4c0 (cited), walloon-road-works-decree-2009/p-0620ab8c13c49fc2b51e1d28 (context), walloon-site-coordination-exemptions-decree-2015-07-16-fr/p-57522cf34ed07404e7695a62 (context), walloon-site-coordination-exemptions-decree-2015-07-16-fr/p-ab54ff10f9ee5baae002281b (cited), walloon-site-coordination-exemptions-decree-2015-07-16-fr/p-0f100c1f45734f48fc8b2d6b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-37e35779-fbdf-458a-8bb2-cbaf419c22de","kind":"exception","title":"Walloon technical regulation of 20 March 2015 art. 3: works under, on or above Walloon roads and watercourses are exempt from the coordination of art. 12 of the decree of 30 April 2009 for urgency, a final court decision whose time limits exclude coordination, a formal notice of the European Commission, or limited type or size (regional-domain works without opening it except resurfacing; perimeter under 500 m outside dense zones and the structuring network or under 50 m inside; openings under 5 m² and at most 5 m long without opening traffic lanes; ordinary watercourse maintenance)","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"walloon-site-coordination-exemptions-decree-2015-07-16-fr","passageId":"p-4b3b0a137c1d49ce64da3cef","quote":"Les chantiers et les types de chantiers visés à l'article 12, alinéa 2 du décret sont dispensés de coordination:"},{"id":"e2","sourceId":"walloon-site-coordination-exemptions-decree-2015-07-16-fr","passageId":"p-4b3b0a137c1d49ce64da3cef","quote":"1° en vertu de l'urgence: toute intervention préventive ou consécutive à des incidents portant atteinte à la sécurité des biens ou des personnes"},{"id":"e3","sourceId":"walloon-site-coordination-exemptions-decree-2015-07-16-fr","passageId":"p-4b3b0a137c1d49ce64da3cef","quote":"Cette dispense de coordination est applicable lorsque les délais imposés dans cette décision ne permettent pas la coordination;"},{"id":"e4","sourceId":"walloon-site-coordination-exemptions-decree-2015-07-16-fr","passageId":"p-4b3b0a137c1d49ce64da3cef","quote":"3° en vertu d'une mise en demeure de la Commission européenne lorsque la procédure de coordination rend impossible l'exécution des travaux"},{"id":"e5","sourceId":"walloon-site-coordination-exemptions-decree-2015-07-16-fr","passageId":"p-4b3b0a137c1d49ce64da3cef","quote":"b) les travaux d'un périmètre de moins 500 m et pour autant qu'ils soient situés en dehors des zones denses"},{"id":"e6","sourceId":"walloon-site-coordination-exemptions-decree-2015-07-16-fr","passageId":"p-4b3b0a137c1d49ce64da3cef","quote":"c) les travaux d'un périmètre de moins 50 m qui sont situés soit dans les zones denses"},{"id":"e7","sourceId":"walloon-site-coordination-exemptions-decree-2015-07-16-fr","passageId":"p-4b3b0a137c1d49ce64da3cef","quote":"d) les travaux sans ouverture des voies de circulation dont l'ouverture du domaine public est inférieure à 5 mètres carrés avec une longueur maximale de 5 mètres"},{"id":"e8","sourceId":"walloon-site-coordination-exemptions-decree-2015-07-16-fr","passageId":"p-4b3b0a137c1d49ce64da3cef","quote":"a) tous les travaux concernant le domaine public régional et ses dépendances ne nécessitant pas l'ouverture de celui-ci"},{"id":"e9","sourceId":"walloon-site-coordination-exemptions-decree-2015-07-16-fr","passageId":"p-4b3b0a137c1d49ce64da3cef","quote":"e) les travaux ordinaires de curage, d'entretien et de réparation"},{"id":"e10","sourceId":"walloon-road-works-decree-2009","passageId":"p-d6df060ba18508a8d30f718b","quote":"coordonnent leur chantier en déterminant en commun notamment l'ordre d'exécution des travaux, l'ouverture et la fermeture du chantier."},{"id":"e11","sourceId":"walloon-site-coordination-exemptions-decree-2015-07-16-fr","passageId":"p-4b3b0a137c1d49ce64da3cef","quote":"ainsi que tous les travaux sous, sur ou au-dessus des cours d'eau non navigables ne nécessitant pas l'ouverture du domaine du gestionnaire."},{"id":"e12","sourceId":"walloon-road-works-decree-2009","passageId":"p-141e0df94b7c6c6b0fa4d4c0","quote":"Les articles 12 à 25, 29 à 42, 45 à 49, 2° et 50 à 51 entrent en vigueurle 1er avril 2018"},{"id":"e13","sourceId":"walloon-site-coordination-exemptions-decree-2015-07-16-fr","passageId":"p-ab54ff10f9ee5baae002281b","quote":"En vigueur du 12/09/2015 au ..."}],"actor":{"text":"Persons of art. 8 of the Walloon decree of 30 April 2009 who must coordinate their works (order of execution, opening and closing of the site).","evidenceIds":["e10"]},"action":{"text":"Sites and types of sites of art. 12, second paragraph, of the decree are exempt from coordination.","evidenceIds":["e1"]},"conditions":[{"text":"Urgency: any preventive intervention or one following incidents affecting the safety of goods or persons or needed to keep public and emergency services running, such as a water or gas leak, network rupture, electrical incident, imminent risk to a cable or pipe, road collapse or bank collapse.","evidenceIds":["e2"]},{"text":"A final court decision whose time limits do not allow coordination, or a formal notice of the European Commission where the coordination procedure makes it impossible to carry out the works within the time required by European law.","evidenceIds":["e3","e4"]},{"text":"By type or limited size: regional public-domain works not requiring opening it (except resurfacing); perimeter under 500 m outside dense zones, the structuring network and Government-defined zones, or under 50 m inside them; works without opening traffic lanes with a public-domain opening under 5 m² and at most 5 m long; ordinary cleaning, maintenance and repair works within the meaning of art. 6 of the law of 28 December 1967, and all works under, on or above non-navigable watercourses that do not require opening the manager's domain.","evidenceIds":["e8","e5","e6","e7","e9","e11"]}],"quantities":[{"text":"Perimeter under 500 m or under 50 m; opening under 5 m² and at most 5 m long.","evidenceIds":["e5","e6","e7"]}],"limitations":["Research package rq-43da623a0aa3e7b7af3b34043315e757 (walloon-site-coordination-exemptions-decree-2015-07-16-fr). Assigned passage p-4b3b0a137c1d49ce64da3cef (regulation art. 3); context passage walloon-road-works-decree-2009 p-d6df060ba18508a8d30f718b (decree art. 12).","Source: Walloon Government order of 16 July 2015 approving the technical regulation of the Site Coordination Commission of 20 March 2015 on the exemptions of arts. 10, 12 and 19 of the decree of 30 April 2009 (Wallex French text; M.B. 2 September 2015; shown as in force from 12 September 2015 with no end date). Later amendments, and whether a newer regulation replaced it, were not verified. Applies in the Walloon Region only.","Context in walloon-road-works-decree-2009: art. 8 lists the persons who must register (network operators and anyone entitled to use the road or watercourse for works), art. 10 (programming, in force 1 June 2017 per the Wallex note), art. 12 (coordination) and art. 19 (execution authorisation). Registration under art. 8 is covered by lk-0c1dbdb5-055c-4cbf-a9bb-5cc809551616.","Unlike programming (art. 2), works outside the strategic plan or budget are not exempt from coordination by that ground alone.","For Flie: Flie does not file with the Walloon coordination platform (PoWalCo). A Walloon road or watercourse work order could hold the exemption ground chosen by the office and the information deadline as a reminder; the choice of exemption is the company's own and Flie must not claim an information was sent.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-04-01","evidenceIds":["e12","e13"],"note":"The exemption list (art. 3 of the technical regulation of 20 March 2015) is shown by Wallex as in force from 12 September 2015, but the coordination duty from which it exempts, art. 12 of the decree of 30 April 2009, only started on 1 April 2018 (art. 52 of that decree, as changed by the decrees of 21 December 2016 and 30 November 2017). The later date is used. Whether a newer regulation has replaced the list was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9f7af976-41e0-4eb4-ab1f-06b866938182

- inputSha256: `834726cefb26b381a2715be2c68c832aae44e805c5d403c413807dfa0e8baf7b`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-fcee25a180b50f854934d73e (context), wellbeing-at-work-code-2017/p-5bc3fcecfdb1cde27a2d1379 (cited), wellbeing-at-work-code-2017/p-69e9b2cb1999c7f1260ef6d6 (cited), wellbeing-at-work-code-2017/p-46ea56786f99c24dd80e85a9 (context), wellbeing-codex-simplification-royal-decree-2024-05-12/p-a0a575e8a5f6c20f5c27d089 (context), wellbeing-codex-simplification-royal-decree-2024-05-12/p-8fe3f8b7fa0f00e323e1c996 (cited), wellbeing-codex-simplification-royal-decree-2024-05-12/p-59e233187030934595647d77 (context), wellbeing-codex-simplification-royal-decree-2024-05-12/p-9aebf9c2a9e70f7d959465fa (context), wellbeing-codex-simplification-royal-decree-2024-05-12/p-8998b17a9ba5eba30a82f93c (cited), wellbeing-codex-simplification-royal-decree-2024-05-12/p-68ccb5f905bf4e4148011a54 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9f7af976-41e0-4eb4-ab1f-06b866938182","kind":"obligation","title":"Codex on well-being at work arts. VII.1-57 and VII.1-58: each time a worker must be vaccinated or tested the employer gives him a 'request for vaccination or tuberculin test' form, plus a 'proof of vaccination' form on the FPS model if he prefers his own doctor; that doctor must follow all the chapter's formalities, and a worker using this option bears the cost himself and the time spent during working hours may be deducted from his effective working hours and is not paid or compensated","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5bc3fcecfdb1cde27a2d1379","quote":"bezorgt de werkgever hem een formulier \"Verzoek om inenting of tuberculinetest\" met de nodige instructies voor de arts-inenter."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5bc3fcecfdb1cde27a2d1379","quote":"dan voegt de werkgever bij dat verzoek een formulier \"Bewijs van inenting en tuberculinetest\"."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-69e9b2cb1999c7f1260ef6d6","quote":"is evenwel afhankelijk van de voorwaarde dat de andere arts zich volkomen richt naar de in dit hoofdstuk opgelegde verplichtingen en formaliteiten."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-69e9b2cb1999c7f1260ef6d6","quote":"moeten zij zelf de kosten van bovengenoemde handelingen dragen en mag de tijd die zij er gedurende de werktijd aan besteden, worden afgetrokken van hun effectieve werkuren en moet die geenszins worden bezoldigd of vergoed."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5bc3fcecfdb1cde27a2d1379","quote":"Telkens als een werknemer aan een inenting, hernieuwde inenting of tuberculinetest moet worden onderworpen"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5bc3fcecfdb1cde27a2d1379","quote":"Wenst de werknemer zich voor die handelingen te wenden tot een arts van zijn keuze liever dan tot de preventieadviseur-arbeidsarts van de onderneming"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5bc3fcecfdb1cde27a2d1379","quote":"Hij gebruikt hiertoe de modellen die op de website van de FOD Werkgelegenheid ter beschikking worden gesteld."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5bc3fcecfdb1cde27a2d1379","quote":"Vervolgens bezorgt de werknemer ze aan de arts-inenter van zijn keuze."},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5bc3fcecfdb1cde27a2d1379","quote":"(1)<KB 2024-05-12/20, art. 121, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e10","sourceId":"wellbeing-codex-simplification-royal-decree-2024-05-12","passageId":"p-8fe3f8b7fa0f00e323e1c996","quote":"Artikel VII.1-57 van dezelfde codex wordt vervangen als volgt:"},{"id":"e11","sourceId":"wellbeing-codex-simplification-royal-decree-2024-05-12","passageId":"p-8998b17a9ba5eba30a82f93c","quote":"Inwerkingtreding : 20 juni 2024"}],"actor":{"text":"The employer, and a worker who chooses his own doctor.","evidenceIds":["e1"]},"action":{"text":"Give the worker the request form with the necessary instructions for the vaccinating doctor, and add the proof form if he prefers a doctor of his choice to the company's occupational physician; use the models on the FPS Employment website. The worker then hands the forms to the vaccinating doctor of his choice.","evidenceIds":["e1","e6","e2","e7","e8"]},"conditions":[{"text":"The chosen doctor must follow all the formalities of the chapter.","evidenceIds":["e3"]},{"text":"A worker using his own doctor bears the cost; time spent during working hours may be deducted and is not paid.","evidenceIds":["e4"]}],"timing":[{"text":"Each time a worker must have a vaccination, re-vaccination or tuberculin test.","evidenceIds":["e5"]},{"text":"Art. VII.1-57 has this wording since 20 June 2024: it was replaced by art. 121 of the royal decree of 12 May 2024 (Justel note under the article and the Justel header of the decree).","evidenceIds":["e9","e10","e11"]}],"limitations":["Research package rq-48642e6b823a86991b5dd6da7ca7661a (wellbeing-at-work-code-2017). Assigned passages p-5bc3fcecfdb1cde27a2d1379, p-69e9b2cb1999c7f1260ef6d6.","Sources: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (wellbeing-at-work-code-2017, archived copy), and for the amending article the Justel copy of the royal decree of 12 May 2024 on administrative simplification and updating of the Codex (wellbeing-codex-simplification-royal-decree-2024-05-12), which holds the same wording of art. VII.1-57. Amendments after 3 June 2026 and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Which workers must be vaccinated (for example tetanus for some construction work) is set elsewhere in book VII title 1 and was not read here; proposition lk-7debb6c2-cde9-41be-a3a8-231bda61ec7d covers the ban on employing workers without valid proof. The FPS models were not read. The amending article, the instructions for the vaccinating doctor, the FPS models and the hand-over by the worker were first recorded in batch P1-063 and merged here on 9 December 2026.","For Flie: if a company records such an absence, it is unpaid time only when the worker chose his own doctor; when the occupational physician vaccinates, general book I rules on paid surveillance time (see existing proposition lk-1837e2dd) apply. Flie should leave the classification to the office.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-20","evidenceIds":["e9","e11"],"note":"Art. VII.1-57 of the Code on well-being at work has this wording since 20 June 2024 (royal decree of 12 May 2024, art. 121). Art. VII.1-58, on the worker's own doctor and the cost, shows no amendment mark and goes back to the start of the Code on 12 June 2017. An earlier wording of art. VII.1-57 may have applied before 20 June 2024."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c7abb21f-7150-4695-b9fb-c9532d36c318

- inputSha256: `ab974406f34706e55bc7b7b505ab009c25a80e2b29c258c814f0ca4ecf5fbee9`
- dependencyDigests: `{}`
- passages: wellbeing-codex-simplification-royal-decree-2024-05-12/p-a79fe9184cbfc119db562bad (context), wellbeing-codex-simplification-royal-decree-2024-05-12/p-1d1763f37f7b884e9b264f87 (cited), wellbeing-codex-simplification-royal-decree-2024-05-12/p-01442ca29e77657470f5e7f0 (context), wellbeing-codex-simplification-royal-decree-2024-05-12/p-9aebf9c2a9e70f7d959465fa (context), wellbeing-codex-simplification-royal-decree-2024-05-12/p-8998b17a9ba5eba30a82f93c (cited), wellbeing-codex-simplification-royal-decree-2024-05-12/p-68ccb5f905bf4e4148011a54 (context), wellbeing-at-work-code-2017/p-dbd901170bab64007c05aeb9 (context), wellbeing-at-work-code-2017/p-acca2cf99fb93fa57f759c1e (cited), wellbeing-at-work-code-2017/p-9e7e42fc674cb5de7ebdb21e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c7abb21f-7150-4695-b9fb-c9532d36c318","kind":"obligation","title":"Where no confidential person is appointed, the prevention adviser heading the internal service carries out the confidential person's information tasks of art. I.3-11 without needing the prior agreement of the union delegation or all workers and without the confidential-person training; this does not apply in undertakings with fewer than 20 workers where the employer acts as prevention adviser, or where the person concerned or the union delegation (or all workers) disagree (Codex art. I.3-62 as replaced by royal decree of 12 May 2024 art. 14)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-codex-simplification-royal-decree-2024-05-12","passageId":"p-1d1763f37f7b884e9b264f87","quote":"Wanneer geen vertrouwenspersoon werd aangeduid binnen de onderneming of de instelling, oefent de preventieadviseur belast met de leiding van de interne dienst de bij artikel I.3-11 bedoelde informatieopdrachten van de vertrouwenspersoon uit"},{"id":"e2","sourceId":"wellbeing-codex-simplification-royal-decree-2024-05-12","passageId":"p-1d1763f37f7b884e9b264f87","quote":"zonder dat de uitoefening van deze opdracht het voorafgaand akkoord vereist van alle leden van de vakbondsafvaardiging"},{"id":"e3","sourceId":"wellbeing-codex-simplification-royal-decree-2024-05-12","passageId":"p-1d1763f37f7b884e9b264f87","quote":"Het eerste lid is niet van toepassing in de ondernemingen met minder dan 20 werknemers waar de functie van preventieadviseur wordt uitgeoefend door de werkgever of ingeval de betrokkene zelf of alle leden van de vakbondsafvaardiging, of bij ontstentenis, alle werknemers, niet akkoord gaan."},{"id":"e4","sourceId":"wellbeing-codex-simplification-royal-decree-2024-05-12","passageId":"p-8998b17a9ba5eba30a82f93c","quote":"Inwerkingtreding : 20 juni 2024"},{"id":"e5","sourceId":"wellbeing-codex-simplification-royal-decree-2024-05-12","passageId":"p-1d1763f37f7b884e9b264f87","quote":"en zonder dat dit het volgen van de opleiding bedoeld in artikel I.3-58 vereist."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-acca2cf99fb93fa57f759c1e","quote":"(1)<KB 2024-05-12/20, art. 14, 029; Inwerkingtreding : 20-06-2024>"}],"actor":{"text":"Prevention adviser heading the internal prevention service, in an undertaking without a confidential person.","evidenceIds":["e1"]},"action":{"text":"Carry out the confidential person's information tasks of art. I.3-11, without the prior agreement of the union delegation (or all workers) and without the confidential-person training.","evidenceIds":["e1","e2","e5"]},"exceptions":[{"text":"Not in undertakings with fewer than 20 workers where the employer itself is the prevention adviser, nor where the person concerned, or all members of the union delegation (or, failing one, all workers) disagree.","evidenceIds":["e3"]}],"timing":[{"text":"In force from 20 June 2024.","evidenceIds":["e4"]}],"quantities":[{"text":"Threshold: fewer than 20 workers.","evidenceIds":["e3"]}],"limitations":["Research package rq-389706fa8b5a5d8f17a9df96d355cf7d. Passages cited: p-1d1763f37f7b884e9b264f87.","Text read in the archived Justel copy of the royal decree of 12 May 2024 on administrative simplification and updating of the Code on well-being at work (wellbeing-codex-simplification-royal-decree-2024-05-12, Dutch), published 10 June 2024, entry into force 20 June 2024 per the Justel header; later amendments of the provisions it inserted were not checked, and force on 8 December 2026 was not verified. The extraction replaces the section sign and some accented letters with U+FFFD, so quotes stop before those characters.","Arts. I.3-11 and I.3-58 were not read. Existing proposition lk-96b3ada5-e8b0-479f-86ae-3bf444e4c5e1 covers the external psychosocial adviser for employers below 50 workers.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-20","evidenceIds":["e4","e6"],"note":"Art. I.3-62 of the Code on well-being at work has this wording since 20 June 2024 (royal decree of 12 May 2024, art. 14); the archived consolidation of the Code shows the same text with that date and no later change. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-35b121b4-28a4-4735-8f67-c25f279fa0ba

- inputSha256: `2237368724f43463b8aa13573d75bf5520fb1f023c586d716ff9f0e239852cfd`
- dependencyDigests: `{}`
- passages: work-rules-act-1965/p-b849f16b65bd55ee87954a50 (context), work-rules-act-1965/p-7d86ce5d023ec0adfa04ea80 (cited), work-rules-act-1965/p-b02ac756b6b83d0db22bbfa4 (context), work-rules-act-1965/p-48a6757a7bf9ea857c74271e (cited), work-rules-act-1965/p-53e118b1a4f71c40a5cc9329 (context), labour-act-2026-05-18/p-14ab15153e444c56e1c751bc (context), labour-act-2026-05-18/p-d7136951964ac595320683ee (cited), labour-act-2026-05-18/p-1b288f306174d95be2235327 (context), labour-act-2026-05-18/p-ddac4ba095c1cfb9a5c6b7ed (context), labour-act-2026-05-18/p-c7941fd8be18b89d8707f501 (cited), labour-act-2026-05-18/p-478bf5d4b733f9310fa538a1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-35b121b4-28a4-4735-8f67-c25f279fa0ba","kind":"obligation","title":"Work Rules Act art. 6, § 1, 1°: work rules must state the working hours or a framework of normal working time, per shift, with extra entries for variable part-time and flexible schedules","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"work-rules-act-1965","passageId":"p-7d86ce5d023ec0adfa04ea80","quote":"Het arbeidsreglement moet vermelden:"},{"id":"e2","sourceId":"work-rules-act-1965","passageId":"p-7d86ce5d023ec0adfa04ea80","quote":"hetzij de aanvang en het einde van de gewone arbeidsdag, het tijdstip en de duur van de rusttijden en de dagen van regelmatige onderbreking van de arbeid, hetzij het kader van de gewone arbeidstijd bestaande uit de volgende elementen:"},{"id":"e3","sourceId":"work-rules-act-1965","passageId":"p-7d86ce5d023ec0adfa04ea80","quote":"a) de dagen van de week waarop arbeidsprestaties kunnen worden vastgesteld;"},{"id":"e4","sourceId":"work-rules-act-1965","passageId":"p-7d86ce5d023ec0adfa04ea80","quote":"c) de minimale en maximale dagelijkse arbeidsduur;"},{"id":"e5","sourceId":"work-rules-act-1965","passageId":"p-7d86ce5d023ec0adfa04ea80","quote":"d) de normale en de maximale wekelijkse arbeidsduur.]8"},{"id":"e6","sourceId":"work-rules-act-1965","passageId":"p-7d86ce5d023ec0adfa04ea80","quote":"Wanneer in opeenvolgende ploegen wordt gewerkt, worden die vermeldingen voor elke ploeg afzonderlijk opgenomen. Het ogenblik en de wijze waarop de ploegen elkaar afwisselen worden bovendien aangegeven."},{"id":"e7","sourceId":"work-rules-act-1965","passageId":"p-7d86ce5d023ec0adfa04ea80","quote":"de gemiddelde wekelijkse arbeidsduur en het aantal arbeidsuren dat over (een referteperiode) moet worden gepresteerd;"},{"id":"e8","sourceId":"work-rules-act-1965","passageId":"p-7d86ce5d023ec0adfa04ea80","quote":"de aanvang en het einde van de arbeidsdag, het tijdstip en de duur van de rusttijden van de uurregelingen die als alternatief gelden voor die bepaald in het eerste lid."},{"id":"e9","sourceId":"work-rules-act-1965","passageId":"p-7d86ce5d023ec0adfa04ea80","quote":"wordt de vermelding van de aanvang en van het einde van de gewone arbeidsdag vervangen door de vermelding van dag en uur waarop de lokalen toegankelijk zijn;"},{"id":"e10","sourceId":"work-rules-act-1965","passageId":"p-48a6757a7bf9ea857c74271e","quote":"(8)<W 2026-05-18/10, art. 2, 032; Inwerkingtreding : 01-06-2026>"},{"id":"e11","sourceId":"work-rules-act-1965","passageId":"p-7d86ce5d023ec0adfa04ea80","quote":"b) het dagelijks tijdvak waarbinnen arbeidsprestaties kunnen worden vastgesteld;"},{"id":"e12","sourceId":"labour-act-2026-05-18","passageId":"p-d7136951964ac595320683ee","quote":"wordt het eerste lid vervangen als volgt:"},{"id":"e13","sourceId":"labour-act-2026-05-18","passageId":"p-d7136951964ac595320683ee","quote":"hetzij het kader van de gewone arbeidstijd bestaande uit de volgende elementen:"},{"id":"e14","sourceId":"labour-act-2026-05-18","passageId":"p-c7941fd8be18b89d8707f501","quote":"De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026."},{"id":"e15","sourceId":"work-rules-act-1965","passageId":"p-7d86ce5d023ec0adfa04ea80","quote":"b) het begin en het einde van de periode waarbinnen de wekelijkse arbeidstijd gemiddeld moet worden nageleefd;"}],"actor":{"text":"The employer, through its work rules.","evidenceIds":["e1"]},"action":{"text":"States either the start and end of the normal working day, the time and length of breaks and the days of regular interruption, or a framework of normal working time: the weekdays on which work can be scheduled, the daily time window, the minimum and maximum daily hours and the normal and maximum weekly hours.","evidenceIds":["e2","e3","e11","e4","e5"]},"conditions":[{"text":"With successive shifts the entries are given for each shift separately, with the time and manner of the shift change.","evidenceIds":["e6"]},{"text":"Where the art. 20bis Labour Act flexible-hours derogation is applied, the rules also state the average weekly working time and hours over the reference period, the period's start and end, and the start, end and breaks of the alternative schedules.","evidenceIds":["e7","e8","e15"]},{"text":"For workers who only come to the premises to fetch materials or bring back work, the opening days and hours of the premises replace the working-day entries.","evidenceIds":["e9"]}],"timing":[{"text":"The first paragraph of 1° (marked [8), which offers the 'framework of normal working time' as an alternative to fixed start and end times, was replaced by art. 2 of the Act of 18 May 2026 on miscellaneous labour provisions (saved as labour-act-2026-05-18), in force 1 June 2026 under art. 27 of that Act, which states no transitional rule for it. The Act replaces only that first paragraph, so the later paragraphs of 1° keep their order. It does not reproduce the earlier wording, which is not in the archive.","evidenceIds":["e10","e12","e13","e14"]}],"limitations":["Research package rq-2a0589ff89ac2bfe5fef88f2045f4438; passages cited: p-48a6757a7bf9ea857c74271e, p-7d86ce5d023ec0adfa04ea80; p-48a6757a7bf9ea857c74271e (end of art. 6, footnotes) is context.","For Flie: planned schedules and site start times should be compared with the hours or framework the company's own work rules state; Flie cannot read the work rules and must not claim that a schedule complies with them.","The entries for part-time workers on a variable schedule (daily window, weekdays, minimum and maximum hours, notice of schedules) are recorded in lk-429928d6-6cc8-4a85-93ea-a513fdabc641 and not repeated here. The substitutions for underground work in mines and quarries and for public services were read and left out.","The existing proposition lk-c087439d-9bf1-4d4b-8691-f42f15b2cbe8 cites this passage only for the part-time seven-working-day notice; this proposition covers the general working-time entries.","Archived consolidated Justel text of the Act of 8 April 1965 establishing work rules (legislation; Justel text updated to 1 June 2026). The passages have no recorded versionId. Later amendments, the authentic Belgian Official Gazette wording and current applicability were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-01","evidenceIds":["e10","e14"],"note":"Art. 6, § 1, 1°, first paragraph, of the Work Rules Act of 8 April 1965, with the framework of normal working time, was replaced by art. 2 of the Act of 18 May 2026, in force 1 June 2026 (art. 27). The other quoted paragraphs (shifts, flexible hours, access to the premises) are older. An earlier wording of the first paragraph applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-429928d6-6cc8-4a85-93ea-a513fdabc641

- inputSha256: `adf903912a35de5461b5c5aff2fd05e6ea38fee69c990f2b9325deec49ee3bfa`
- dependencyDigests: `{}`
- passages: work-rules-act-1965/p-b849f16b65bd55ee87954a50 (context), work-rules-act-1965/p-7d86ce5d023ec0adfa04ea80 (cited), work-rules-act-1965/p-b02ac756b6b83d0db22bbfa4 (context), work-rules-act-1965/p-48a6757a7bf9ea857c74271e (cited), work-rules-act-1965/p-53e118b1a4f71c40a5cc9329 (context), working-time-part-time-overtime-royal-decree-1990-06-25/p-d5dec1c1a1e79aea9adc670b (cited), working-time-part-time-overtime-royal-decree-1990-06-25/p-86d8fa8137d231659fc693a7 (cited), working-time-part-time-overtime-royal-decree-1990-06-25/p-6bb8e7ab4462cbbb106c9737 (cited), working-time-part-time-overtime-royal-decree-1990-06-25/p-27bceb9f5601eacf3f7954bb (cited), working-time-part-time-overtime-royal-decree-1990-06-25/p-d1bb1a87593573e2d7b6d4f7 (cited), working-time-part-time-overtime-royal-decree-1990-06-25/p-44f1bf01b99a5b1030f7d049 (context), working-time-part-time-overtime-royal-decree-1990-06-25/p-b93f2ae383ec482daeda18ef (context)

```json
{"schemaVersion":"1.2.0","id":"lk-429928d6-6cc8-4a85-93ea-a513fdabc641","kind":"deadline","title":"Work Rules Act art. 6, § 1, 1°: variable part-time schedules are notified by a written, dated notice at least seven working days in advance (not below three by generally binding CAO)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"work-rules-act-1965","passageId":"p-7d86ce5d023ec0adfa04ea80","quote":"Voor de deeltijdse werknemers tewerkgesteld in het kader van een variabel werkrooster"},{"id":"e2","sourceId":"work-rules-act-1965","passageId":"p-7d86ce5d023ec0adfa04ea80","quote":"het dagelijks tijdvak waarbinnen arbeidsprestaties kunnen worden vastgesteld;"},{"id":"e3","sourceId":"work-rules-act-1965","passageId":"p-7d86ce5d023ec0adfa04ea80","quote":"de wijze waarop en de termijn waarbinnen de deeltijdse werknemers door middel van een bericht in kennis worden gesteld van hun werkroosters."},{"id":"e4","sourceId":"work-rules-act-1965","passageId":"p-7d86ce5d023ec0adfa04ea80","quote":"Dit bericht bepaalt de individuele werkroosters en moet schriftelijk worden vastgesteld en gedateerd door de werkgever, zijn lasthebbers of aangestelden;"},{"id":"e5","sourceId":"work-rules-act-1965","passageId":"p-7d86ce5d023ec0adfa04ea80","quote":"het moet ten minste [5 zeven werkdagen]5 vooraf op een betrouwbare, geschikte en toegankelijke wijze ter kennis worden gebracht van de deeltijdse werknemers."},{"id":"e6","sourceId":"work-rules-act-1965","passageId":"p-7d86ce5d023ec0adfa04ea80","quote":"kan worden gewijzigd door een bij koninklijk besluit algemeen verbindend verklaarde collectieve arbeidsovereenkomst, zonder evenwel korter te mogen zijn dan [5 drie werkdagen]5.]1"},{"id":"e7","sourceId":"work-rules-act-1965","passageId":"p-48a6757a7bf9ea857c74271e","quote":"(5)<W 2022-10-03/06, art. 2, 029; Inwerkingtreding : 20-11-2022>"},{"id":"e8","sourceId":"work-rules-act-1965","passageId":"p-48a6757a7bf9ea857c74271e","quote":"(1)<W 2017-03-05/03, art. 56, 025; Inwerkingtreding : 01-10-2017>"},{"id":"e9","sourceId":"working-time-part-time-overtime-royal-decree-1990-06-25","passageId":"p-86d8fa8137d231659fc693a7","quote":"- variabel werkrooster : het werkrooster dat [1 volgens de regels die in het arbeidsreglement zijn bepaald]1 door de werkgever wordt vastgesteld overeenkomstig de modaliteiten vastgesteld door artikel 159 van de programmawet van 22 december 1989."},{"id":"e10","sourceId":"working-time-part-time-overtime-royal-decree-1990-06-25","passageId":"p-86d8fa8137d231659fc693a7","quote":"- buiten het werkrooster dat door de werkgever wordt vastgesteld overeenkomstig de modaliteiten vastgesteld door artikel 159 van de programmawet van 22 december 1989;"},{"id":"e11","sourceId":"working-time-part-time-overtime-royal-decree-1990-06-25","passageId":"p-d1bb1a87593573e2d7b6d4f7","quote":"- wanneer er een omwisseling van werkrooster is na een schriftelijk vastgesteld akkoord van de betrokken werknemers;"},{"id":"e12","sourceId":"working-time-part-time-overtime-royal-decree-1990-06-25","passageId":"p-d1bb1a87593573e2d7b6d4f7","quote":"- wanneer er een verschuiving van werkrooster is op schriftelijk verzoek van de werknemer."},{"id":"e13","sourceId":"working-time-part-time-overtime-royal-decree-1990-06-25","passageId":"p-d5dec1c1a1e79aea9adc670b","quote":"(Het is niet van toepassing op de prestaties van de deeltijdse werknemers die uitgevoerd worden in toepassing van een collectieve arbeidsovereenkomst"},{"id":"e14","sourceId":"working-time-part-time-overtime-royal-decree-1990-06-25","passageId":"p-6bb8e7ab4462cbbb106c9737","quote":"moeten alle bijkomende prestaties die in de loop van een maand worden verricht, worden betaald met een toeslag zoals vastgesteld door artikel 29, "},{"id":"e15","sourceId":"working-time-part-time-overtime-royal-decree-1990-06-25","passageId":"p-27bceb9f5601eacf3f7954bb","quote":"moeten alle bijkomende prestaties worden betaald met de bij artikel 3 bedoelde toeslag, met uitzondering van die prestaties die een krediet"}],"actor":{"text":"The employer, its agents or appointees, for part-time workers on a variable schedule (art. 11bis, third paragraph, of the Employment Contracts Act).","evidenceIds":["e1","e4"]},"action":{"text":"The work rules state the daily time window, weekdays, minimum and maximum daily (and, if variable, weekly) hours, and how and when individual schedules are notified; each individual schedule is set by a written, dated notice.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"Why the notified schedule matters for pay: the royal decree of 25 June 1990 treats as additional performances, for a part-time worker on a variable schedule, every performance outside the schedule the employer set according to the rules of the work rules, and every performance above the agreed average weekly working time; beyond a credit of hours these are paid with the overtime supplement of art. 29, § 1 of the Labour Act. No supplement is due for hours outside the notified schedule when schedules were swapped after a written agreement of the workers concerned or shifted at the worker's written request. The decree does not apply to performances carried out under a collective agreement that governs changes or overruns of schedules.","evidenceIds":["e9","e10","e11","e12","e13","e14","e15"]}],"exceptions":[{"text":"A collective agreement declared generally binding by royal decree may change the seven-working-day term, but not to fewer than three working days.","evidenceIds":["e6"]}],"timing":[{"text":"The notice reaches the part-time workers at least seven working days in advance in a reliable, appropriate and accessible way.","evidenceIds":["e5"]},{"text":"The variable part-time paragraph was inserted with effect from 1 October 2017 (Act of 5 March 2017); the seven- and three-working-day terms (marked [5) date from the Act of 3 October 2022, in force 20 November 2022, per the Justel footnotes.","evidenceIds":["e7","e8"]}],"quantities":[{"text":"At least 7 working days; never fewer than 3 working days.","evidenceIds":["e5","e6"]}],"limitations":["Research package rq-2a0589ff89ac2bfe5fef88f2045f4438; passages cited: p-48a6757a7bf9ea857c74271e, p-7d86ce5d023ec0adfa04ea80; p-48a6757a7bf9ea857c74271e (art. 6 footnotes) is context.","Overlap: lk-c087439d-9bf1-4d4b-8691-f42f15b2cbe8 (presumption of full-time work, art. 22ter of the Act of 27 June 1969) already notes this notice period as context; this proposition records the Work Rules Act rule itself.","No PC 124 collective agreement shortening the term was found in the saved texts; see the note of 9 December 2026 below.","9 December 2026, later saved texts: the royal decree of 25 June 1990 (working-time-part-time-overtime-royal-decree-1990-06-25) was read and added; the size of its hour credits (arts. 3 and 4) is left out here. It does not touch the seven-working-day notice term. No PC 124 collective agreement shortening that term is among the later saved texts, so that point stays open.","For Flie: a planner could warn when a part-time worker's schedule is published less than seven working days ahead; whether Flie's publication is 'reliable, appropriate and accessible' notice is not established.","Archived consolidated Justel text of the Act of 8 April 1965 establishing work rules (legislation; Justel text updated to 1 June 2026). The passages have no recorded versionId. Later amendments, the authentic Belgian Official Gazette wording and current applicability were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-20","evidenceIds":["e7","e8"],"note":"Art. 6, § 1, 1°, of the Work Rules Act of 8 April 1965: the terms of seven and three working days carry marker 5 (Act of 3 October 2022, art. 2), in force 20 November 2022. The rest of the paragraph on variable part-time schedules is from 1 October 2017. Other terms may have applied before 20 November 2022. The Act of 18 May 2026 replaced only the first paragraph of 1°."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-986a2687-5281-435e-9de3-05d6d06b08a3

- inputSha256: `7de309c38fe250a95a753d82fc7478ebb2e4616f5be6cc29f530e41677d28842`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-ed69c18feee6f9dd2e55d2c9 (context), flemish-vlarebo-2007/p-2cca5fe81c1c67f60c764283 (cited), flemish-vlarebo-2007/p-904736a7f6c20137a91abee8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-986a2687-5281-435e-9de3-05d6d06b08a3","kind":"reference","title":"VLAREBO Annex III: individual isomer target values","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-2cca5fe81c1c67f60c764283","versionId":"1277615","versionStart":"2016-02-01","quote":"(2) De streefwaarden voor de bodemkwaliteit voor dichloorbenzeen, trichloorbenzeen, en tetrachloorbenzeen gelden telkens als streefwaarde voor elke isomeer afzonderlijk."}],"actor":{"text":"Person assessing target values for dichlorobenzene, trichlorobenzene or tetrachlorobenzene","evidenceIds":["e1"]},"action":{"text":"Use the soil-quality target values for each isomer individually.","evidenceIds":["e1"]},"limitations":["Draft from archived Codex version 1277615. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-02-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. III, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-99f63570-eacb-4525-9870-9cabffbacdc7

- inputSha256: `4a0300ac6fd89330bc6ff2190a222d7dbfde85f1164668920dca53021d4ab3e6`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-682a9e55e9049414fa092eea (context), flemish-vlarebo-2007/p-1c5868c4e981ff95882954dd (cited), flemish-vlarebo-2007/p-f4e08f15c54d44f912507579 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-99f63570-eacb-4525-9870-9cabffbacdc7","kind":"reference","title":"VLAREBO Annex IV: organic-material correction for specified organic compounds","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-1c5868c4e981ff95882954dd","versionId":"1356702","versionStart":"2019-04-01","quote":"(3) Om bij het toetsen van de gemeten concentraties van monocyclische aromatische koolwaterstoffen, gechloreerde koolwaterstoffen, trimethylbenzenen, en de overige organische verbindingen in het vaste deel van de aarde aan de bodemsaneringsnormen met de kenmerken van de bodem rekening te kunnen houden, worden de bodemsaneringsnormen omgerekend naar het gehalte aan organisch materiaal in het te toetsen monster. Met uitzondering van benzeen in bestemmingstype I, II, III en IV gebeurt dat op basis van de formule:"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-1c5868c4e981ff95882954dd","versionId":"1356702","versionStart":"2019-04-01","quote":"BSN (y) = BSN (t) * y/2"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-1c5868c4e981ff95882954dd","versionId":"1356702","versionStart":"2019-04-01","quote":"Waarbij:"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-1c5868c4e981ff95882954dd","versionId":"1356702","versionStart":"2019-04-01","quote":"- BSN(y): bodemsaneringsnorm bij een gehalte aan organisch materiaal van y %;"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-1c5868c4e981ff95882954dd","versionId":"1356702","versionStart":"2019-04-01","quote":"- BSN(t): bodemsaneringsnorm, vermeld in de tabel;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-1c5868c4e981ff95882954dd","versionId":"1356702","versionStart":"2019-04-01","quote":"- y: gehalte aan organisch materiaal in het monster in %."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-1c5868c4e981ff95882954dd","versionId":"1356702","versionStart":"2019-04-01","quote":"De formule mag alleen worden gehanteerd op voorwaarde dat het gehalte aan organisch materiaal ligt tussen 1% en 10 %. Als het gehalte aan organisch materiaal lager is dan 1 %, dan wordt gerekend met een verondersteld gehalte van 1 %. Is het gehalte hoger dan 10 %, dan wordt gerekend met een verondersteld gehalte aan organisch materiaal van 10 %."}],"actor":{"text":"Person applying the specified Annex IV organic-compound correction","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"action":{"text":"Use BSN(y) = BSN(t) × y/2 for the compounds covered by footnote (3), with the stated organic-material bounds.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"exceptions":[{"text":"Benzene in destination types I, II, III and IV is excluded from this formula.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]}],"quantities":[{"text":"Organic material 1–10%; clamp values outside the interval to the corresponding boundary.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]}],"limitations":["Draft from archived Codex version 1356702. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"],"note":"Start of the archived Codex Vlaanderen version of Art. IV, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9d3a4b54-0da0-4748-a17d-8c00f8fb72ad

- inputSha256: `619a5055a9338d5159f28128d6f9510bd479644d9f1cb9b6d17fdb152de4f016`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-5cade6f85b76336e5eb0d9e0 (context), flemish-vlarebo-2007/p-7070783f5b21753df632941f (cited), flemish-vlarebo-2007/p-3f2d99b657b6a45f74ca1c09 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9d3a4b54-0da0-4748-a17d-8c00f8fb72ad","kind":"exception","title":"VLAREBO: risk-land transfer new investigation exemptions","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-7070783f5b21753df632941f","versionId":"1520649","versionStart":"2025-01-23","quote":"§ 1. Voor de overdracht van risicogrond, vermeld in artikel 29, 30 en 102 van het Bodemdecreet, moet in de volgende gevallen geen nieuw oriënterend bodemonderzoek worden uitgevoerd :"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-7070783f5b21753df632941f","versionId":"1520649","versionStart":"2025-01-23","quote":"1° sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek is of was op de te onderzoeken grond geen risico-inrichting gevestigd;"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-7070783f5b21753df632941f","versionId":"1520649","versionStart":"2025-01-23","quote":"2° als sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek wel een risico-inrichting op de te onderzoeken grond gevestigd is of was : de voormelde ondertekening dateert van minder dan een jaar voor de overdracht van de risicogrond."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-7070783f5b21753df632941f","versionId":"1520649","versionStart":"2025-01-23","quote":"In de gevallen, vermeld in het eerste lid, moet in de volgende situaties toch een nieuw oriënterend bodemonderzoek worden uitgevoerd :"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-7070783f5b21753df632941f","versionId":"1520649","versionStart":"2025-01-23","quote":"1° de ruimtelijke omschrijving van de onderzochte grond of gronden stemt niet overeen met de ruimtelijke omschrijving van de grond waarop de onderzoeksplicht rust, tenzij er voldaan is aan een van de volgende voorwaarden :"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-7070783f5b21753df632941f","versionId":"1520649","versionStart":"2025-01-23","quote":"a) de te onderzoeken grond ligt volledig binnen de ruimtelijke omschrijving van de onderzochte grond of gronden;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-7070783f5b21753df632941f","versionId":"1520649","versionStart":"2025-01-23","quote":"b) de te onderzoeken grond wordt gevormd door een onderzochte grond en een grond waarop geen risico-inrichting gevestigd is of was;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-7070783f5b21753df632941f","versionId":"1520649","versionStart":"2025-01-23","quote":"2° de bestemming van de te onderzoeken grond conform de vigerende plannen van aanleg of de ruimtelijke uitvoeringsplannen is sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek gewijzigd, waardoor een bestemmingstype met een lagere bodemsaneringsnorm van toepassing is;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-7070783f5b21753df632941f","versionId":"1520649","versionStart":"2025-01-23","quote":"3° sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek heeft er zich een schadegeval op de grond voorgedaan;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-7070783f5b21753df632941f","versionId":"1520649","versionStart":"2025-01-23","quote":"4° voor de datum van het meest recente verslag van oriënterend bodemonderzoek was op de grond een risico-inrichting als vermeld in artikel 21, eerste lid, 3°, aanwezig, uitgenomen wanneer het voormeld oriënterend bodemonderzoek dateert van na de datum van 12 februari 2024."},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-7070783f5b21753df632941f","versionId":"1520649","versionStart":"2025-01-23","quote":"Het nieuwe oriënterend bodemonderzoek wordt uitgevoerd conform de standaardprocedure, vermeld in artikel 28, § 2, van het Bodemdecreet."}],"actor":{"text":"Person transferring risk land under articles 29, 30 and 102","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]},"action":{"text":"Article 64 §1 permits transfer without a new orienting soil investigation in either specified case, unless an override applies. A new investigation required under the paragraph follows the standard procedure under Soil Decree Article 28 §2.","evidenceIds":["e1","e2","e3","e4","e11"]},"conditions":[{"text":"For a transfer covered by Soil Decree Articles 29, 30 and 102, either no risk installation has existed on the land since signature of the most recent report, or a risk installation has existed and that signature is less than one year before transfer. Both alternatives remain subject to the listed overrides.","evidenceIds":["e1","e2","e3","e4"]}],"exceptions":[{"text":"A new investigation is required if the spatial description of the surveyed land differs from that of the land subject to the duty, unless the land is fully within the surveyed area or consists of surveyed land plus land on which no risk installation exists or existed.","evidenceIds":["e4","e5","e6","e7"]},{"text":"A new investigation is required if, since signature of the latest report, the planning designation has changed so that a destination type with a lower remediation standard applies.","evidenceIds":["e4","e8"]},{"text":"A new investigation is required if a damage event occurred on the land since signature of the latest report.","evidenceIds":["e4","e9"]},{"text":"A new investigation is required if an Article 21 first paragraph point 3 risk installation was present before the latest report, except where that investigation dates after 12 February 2024.","evidenceIds":["e4","e10"]}],"limitations":["Unreviewed research from archived Codex version 1520649. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","This record is confined to Article 64 §1; §3 concerns a distinct one-time investigation duty under Soil Decree Article 33bis §2. The broader Soil Decree and current applicability remain separate checks. A report signed exactly one year before transfer does not satisfy the less-than-one-year alternative."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-23","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"],"note":"Start of the archived Codex Vlaanderen version of Art. 64, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a237e870-c1b3-438f-bcc7-fcafa6620a1f

- inputSha256: `f22f52310dc4f0aadc69c55ac7b4ce2abf2ec274170b5882d69ec51e7dcadc25`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-77998c50b6b7b940c7ccf92c (context), flemish-vlarebo-2007/p-e6ba0f57b52d11631920c9c5 (cited), flemish-vlarebo-2007/p-3bee78df6ed9bf8b52ad72cb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a237e870-c1b3-438f-bcc7-fcafa6620a1f","kind":"exception","title":"VLAREBO: risk-land remediation exemption lapse","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-e6ba0f57b52d11631920c9c5","versionId":"1356524","versionStart":"2019-04-01","quote":"De vrijstelling van de saneringsplicht die krachtens artikel 145 op de verwerver of een volgende verwerver is overgegaan, vervalt van rechtswege wanneer de aanwezige bodemverontreiniging die in het oriënterend en beschrijvend bodemonderzoek of van het beschrijvend bodemonderzoek, of in de eindverklaring werd gekwalificeerd als geen ernstige bodemverontreiniging, opnieuw een risico oplevert of kan opleveren tot nadelige beïnvloeding van mens of milieu door een wijziging van de kenmerken, functies of eigenschappen van de bodem."}],"actor":{"text":"Acquirer or subsequent acquirer under article 145","evidenceIds":["e1"]},"action":{"text":"The transferred exemption from remediation lapses by operation of law when previously non-serious contamination again presents or may present a risk due to changed soil characteristics, functions or properties.","evidenceIds":["e1"]},"limitations":["Unreviewed research from archived Codex version 1356524. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 146, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a2badaac-6b16-48dd-bb3f-1155f5c27e1a

- inputSha256: `929f358568375736eead6525d2afe20ff44c305f3e591d88e4ec168dfd129787`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-670f7b4066f693413d7e9a50 (context), flemish-vlarebo-2007/p-30d19601cf2c99135f1bf068 (cited), flemish-vlarebo-2007/p-5c3e48a5bca3b385c4cebe29 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a2badaac-6b16-48dd-bb3f-1155f5c27e1a","kind":"deadline","title":"VLAREBO: category B periodic exploratory investigation","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-30d19601cf2c99135f1bf068","versionId":"1310285","versionStart":"2017-02-23","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter B zijn aangeduid, en de exploitanten van de risico-inrichtingen die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter B zijn aangeduid, evenals met de letter B* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-30d19601cf2c99135f1bf068","versionId":"1310285","versionStart":"2017-02-23","quote":"1° een eerste maal :"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-30d19601cf2c99135f1bf068","versionId":"1310285","versionStart":"2017-02-23","quote":"a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2011;"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-30d19601cf2c99135f1bf068","versionId":"1310285","versionStart":"2017-02-23","quote":"b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2015;"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-30d19601cf2c99135f1bf068","versionId":"1310285","versionStart":"2017-02-23","quote":"c) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen zes jaar na de aanvang van de exploitatie;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-30d19601cf2c99135f1bf068","versionId":"1310285","versionStart":"2017-02-23","quote":"d) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen tien jaar na de aanvang van de exploitatie;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-30d19601cf2c99135f1bf068","versionId":"1310285","versionStart":"2017-02-23","quote":"2° vervolgens periodiek om de tien jaar."}],"actor":{"text":"Operators of category B installations in Annex I or DABM classification column 8, and operators of qualifying column-8 B* installations.","evidenceIds":["e1"]},"action":{"text":"Conduct an exploratory soil investigation at own cost according to the article 61 schedule.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"For category B, either the Annex I category column or the DABM Article 5.2.1 §1 classification list column 8 applies as appropriate. For B* in column 8, underground storage or combined underground and aboveground storage is required under Article 61.","evidenceIds":["e1"]}],"timing":[{"text":"For operations commenced before 29 October 1995, first investigation before 31 December 2011.","evidenceIds":["e2","e3"]},{"text":"For operations commenced between 29 October 1995 and entry into force of this decree, first investigation before 31 December 2015.","evidenceIds":["e2","e4"]},{"text":"For operations commenced after entry into force, without an orienting investigation on the land in the ten years preceding commencement, first investigation within six years after commencement.","evidenceIds":["e2","e5"]},{"text":"For operations commenced after entry into force, with such an investigation in the ten years preceding commencement, first investigation within ten years after commencement.","evidenceIds":["e2","e6"]},{"text":"Subsequently an investigation periodically every ten years.","evidenceIds":["e7"]}],"limitations":["Unreviewed research from archived Codex version 1310285. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","Do not apply Article 61 to a solely aboveground B* installation on the basis of B* alone; Article 62 addresses that storage case. The applicability of Article 21 and the underlying Soil Decree must be checked for a concrete installation. The dated initial deadlines are historical branches, not fresh deadlines."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"],"note":"Start of the archived Codex Vlaanderen version of Art. 61, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a723e3b8-daff-45b4-983b-a486abe9651b

- inputSha256: `933d5be0d66cadd4f8d2d8f7b7dab5922dd1b7fe70fba8c6f73a20dfc3c1c357`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-4f75fd3a479c01da0d51a58c (context), flemish-vlarebo-2007/p-014281d056adf22a82f4d7b6 (cited), flemish-vlarebo-2007/p-a0b8ed593422cf191053c48a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a723e3b8-daff-45b4-983b-a486abe9651b","kind":"financial","title":"VLAREBO: three-calendar-year cofinancing ceiling","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-014281d056adf22a82f4d7b6","versionId":"1520631","versionStart":"2025-01-23","quote":"De begunstigde van cofinanciering kan voor de uitvoering van bodemsaneringswerken voor verschillende bodemverontreinigingen een aanvraag tot cofinanciering indienen bij de OVAM en cofinanciering ontvangen. In ieder geval kan over een periode van drie kalenderjaren het gecumuleerde bedrag van toegekende cofinanciering aan een begunstigde niet meer dan 300.000 euro bedragen."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-014281d056adf22a82f4d7b6","versionId":"1520631","versionStart":"2025-01-23","quote":"Als de begunstigde een onderneming is, geldt ook als voorwaarde dat het de-minimisplafond op elk moment moet worden gerespecteerd, met behoud van de toepassing van artikel 5, derde lid, van verordening (EU) nr. 2023/2831 van de Commissie van 13 december 2023 betreffende de toepassing van de artikelen 107 en 108 van het Verdrag betreffende de werking van de Europese Unie op de-minimissteun."}],"actor":{"text":"Remediation cofinancing beneficiary","evidenceIds":["e1","e2"]},"action":{"text":"May apply for different contaminations but aggregate cofinancing over three calendar years cannot exceed the stated amount.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Enterprise must also respect de-minimis ceiling at all times subject to Regulation (EU) 2023/2831 article 5(3).","evidenceIds":["e1","e2"]}],"quantities":[{"text":"EUR 300,000 cumulative over three calendar years.","evidenceIds":["e1","e2"]}],"limitations":["Unreviewed research from archived Codex version 1520631. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-23","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 54/14, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a88fac50-4126-4b3d-8d79-4c5cfdc9c0a4

- inputSha256: `4bc325356fb954dd9d77a5f89e9022d24898dd0c8bfe37b120b8854ce4a8d9be`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-f582f247c47f0d254b0b3104 (context), flemish-vlarebo-2007/p-52d56824866ccca2538ae2bf (cited), flemish-vlarebo-2007/p-fdb90dae1fefa34e92585ec3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a88fac50-4126-4b3d-8d79-4c5cfdc9c0a4","kind":"financial","title":"VLAREBO: PFAS descriptive investigation cumulative cap","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-52d56824866ccca2538ae2bf","versionId":"1520645","versionStart":"2025-02-01","quote":"Het gecumuleerde bedrag van de cofinanciering voor het beschrijvend bodemonderzoek voor dezelfde bodemverontreiniging, dat aan een begunstigde toegekend wordt, kan niet meer dan 300.000 euro bedragen."}],"actor":{"text":"Beneficiary of descriptive investigation cofinancing","evidenceIds":["e1"]},"action":{"text":"Cumulative cofinancing for investigation of the same contamination cannot exceed EUR 300,000.","evidenceIds":["e1"]},"quantities":[{"text":"EUR 300,000 per beneficiary for the same contamination.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from archived Codex version 1520645. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-02-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 54/15/6, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### subcontracting-act-2024-05-15 p-009024116de38904bb74d406 (context by lk-e22b8b97-01bc-4805-9ee9-706540ab60cd, lk-fd279b78-fb81-431d-8e12-d86f1b3e9cfd)

```text
Art. 157. In afdeling 1/2, ingevoegd bij artikel 149, wordt een artikel 35/6/13 ingevoegd, luidende:
"Art. 35/6/13. De volgende organisaties kunnen in de rechtsgeschillen waartoe de toepassing van deze afdeling aanleiding kan geven, in rechte optreden ter verdediging van de rechten van de werknemers, met toestemming van deze laatsten:
1° de representatieve werknemers- en werkgeversorganisaties bedoeld in artikel 3 van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
2° de representatieve vakorganisaties bedoeld in de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel;
3° de representatieve vakorganisaties in het aangewezen orgaan van vakbondsoverleg voor de administraties, diensten of instellingen waarop de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel niet van toepassing is.
Het optreden van deze organisaties doet geen afbreuk aan het recht van de werknemers om zelf op te treden, zich bij de vordering aan te sluiten of in het geding tussen te komen.".
```

### subcontracting-act-2024-05-15 p-a2d2968d9c562b136a135df4 (cited by lk-e22b8b97-01bc-4805-9ee9-706540ab60cd)

```text
Art. 158. In hoofdstuk VI/1 van dezelfde wet wordt artikel 35/8 vervangen als volgt:
"Art. 35/8. In afwijking van de afdelingen 1, 1/1 en 1/2 van dit hoofdstuk, wordt de hoofdelijke aansprakelijkheid in geval van tewerkstelling van een illegaal verblijvende onderdaan van een derde land in België door deze afdeling geregeld.
De artikelen 5.160 tot 5.165 van het Burgerlijk Wetboek zijn van toepassing op de door deze afdeling bedoelde hoofdelijke aansprakelijkheid.
Voor de toepassing van de artikelen 3 tot 6, 10, 13 tot 15, 16, 18 en 23 van deze wet wordt de hoofdelijk aansprakelijke gelijkgesteld met de werkgever.
De post- of banktaks mag door de hoofdelijk aansprakelijke bedoeld in deze afdeling niet worden afgetrokken van het nog verschuldigd loon.".
```

### subcontracting-act-2024-05-15 p-a45996409c242f3e3ff2b82b (context by lk-e22b8b97-01bc-4805-9ee9-706540ab60cd)

```text
Art. 159. In hoofdstuk VI/1 van dezelfde wet wordt een afdeling 3 ingevoegd, luidende:
"Afdeling 3. Databank voor de controle op loonschulden.".
```

### subcontracting-act-2024-05-15 p-ab1e96fbc332781c662c3cca (context by lk-e22b8b97-01bc-4805-9ee9-706540ab60cd, lk-fd279b78-fb81-431d-8e12-d86f1b3e9cfd)

```text
Art. 178. In het voornoemde hoofdstuk 5/3, wordt een artikel 184/1/5 ingevoegd, luidende:
"Art. 184/1/5. De organisatie van de onderaanneming buiten het kader van overheidsopdrachten
§ 1. Met een sanctie van niveau 4 wordt bestraft, de onderaannemer, zijn aangestelde of zijn lasthebber, die, in strijd met de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen, het geheel van de uitvoering van de overeenkomst die hij gesloten heeft met zijn eigen medecontractant, in onderaanneming heeft gegeven aan een andere onderaannemer, of alleen de coördinatie van de uitvoering van deze overeenkomst heeft behouden.
§ 2. Met een sanctie van niveau 4 wordt bestraft de onderaannemer van het derde niveau, elke onderaannemer in de onderaannemingsketen na de onderaannemer van het derde niveau, hun aangestelde of hun lasthebber, die, in strijd met de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen, in strijd met het verbod op onderaanneming op een bijkomend niveau, de werkzaamheden in de verhuissector, uitgevoerd in opdracht van de opdrachtgever, in onderaanneming hebben gegeven, buiten de door de Koning toegestane situaties.".
Afdeling 8. - Slotbepalingen
```

### subcontracting-act-2024-05-15 p-1915bca820ae2350d3c96c62 (cited by lk-e22b8b97-01bc-4805-9ee9-706540ab60cd, lk-fd279b78-fb81-431d-8e12-d86f1b3e9cfd)

```text
Art. 179. De artikelen 149 tot 174 van dit hoofdstuk treden in werking op een door de Koning bepaalde datum, die echter niet later mag zijn dan 1 juli 2025.
De artikelen 175 tot 177 van dit hoofdstuk treden in werking één maand na de bekendmaking in het Belgisch Staatsblad.
De afdelingen 2, 3 en 4, en artikel 178 van dit hoofdstuk treden in werking op een door de Koning bepaalde datum, die echter niet later mag zijn dan 1 januari 2025.
HOOFDSTUK 12. - Verhuisactiviteiten
Afdeling 1. - Aanwezigheidsregistratie voor verhuisactiviteiten
Onderafdeling 1. - Definities
```

### subcontracting-act-2024-05-15 p-9a25c46745d5a60d99ad4dde (context by lk-e22b8b97-01bc-4805-9ee9-706540ab60cd, lk-fd279b78-fb81-431d-8e12-d86f1b3e9cfd)

```text
Art. 180. Voor de toepassing van dit hoofdstuk, wordt verstaan onder:
1° "natuurlijke persoon": elke natuurlijke persoon bedoeld in artikel 181 van dit hoofdstuk;
2° "verhuisactiviteiten": de activiteiten bepaald in artikel 4/2, eerste, tweede en derde lid, van het koninklijk besluit van 22 januari 2010 tot oprichting van de paritaire subcomités voor het vervoer en de logistiek en tot vaststelling van hun benaming en bevoegdheid evenals de activiteiten die in het kader van voornoemde activiteiten worden uitgevoerd met hef- of hijsmiddelen of goederenbehandeling van allerlei aard en die onderworpen zijn aan een verklaring in toepassing van artikel 30quinquies, § 8, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
3° "arbeidsplaats": de plaats waar de verhuisactiviteiten aanvangen en de plaats waar de verhuisactiviteiten eindigen;
4° "registratiesysteem": elektronisch aanwezigheidsregistratiesysteem;
5° "aannemer":
- eenieder die zich ertoe verbindt om tegen een prijs voor een opdrachtgever verhuisactiviteiten uit te voeren of te laten uitvoeren;
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
6° "onderaannemer": eenieder die zich ertoe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welke fase ook, tegen een prijs de aan de aannemer toevertrouwde verhuisactiviteit of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe tewerkgestelden ter beschikking te stellen;
7° "opdrachtgever": eenieder die opdracht geeft om tegen een prijs verhuisactiviteiten uit te voeren of laten uit te voeren.".
Onderafdeling 2. - Toepassingsgebied
```

### social-penal-code-act-2024-05-15-implementing-decrees-list p-4fb78a9c7236cf39b788a9b8 (cited by lk-e22b8b97-01bc-4805-9ee9-706540ab60cd, lk-fd279b78-fb81-431d-8e12-d86f1b3e9cfd)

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
Numac : 2024202958
2 uitvoeringbesluiten
7 januari 2025. - Koninklijk besluit tot bepaling van de datum van inwerkingtreding van de afdelingen 2, 3 en 4, van hoofdstuk 11 en artikel 178 van de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen
Gepubliceerd op : 13 januari 2025
Bron : Werkgelegenheid, Arbeid en Sociaal Overleg - Sociale Zekerheid - Economie, KMO, Middenstand en Energie
13 januari 2025
2024206073
```

### social-penal-code-act-2024-05-15-implementing-decrees-list p-cd4095fd792ea9057a7199fe (cited by lk-e22b8b97-01bc-4805-9ee9-706540ab60cd, lk-fd279b78-fb81-431d-8e12-d86f1b3e9cfd)

```text
27 november 2024. - Koninklijk besluit tot bepaling van de samenstelling en de werking van het wetenschappelijk Comité van de Sociale Inlichtingen- en Opsporingsdienst
Gepubliceerd op : 31 januari 2025
Bron : Werkgelegenheid, Arbeid en Sociaal Overleg
31 januari 2025
2024205691
Naar boven
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### wage-protection-act-1965 p-76657260942f455ee2aa99c3 (context by lk-e22b8b97-01bc-4805-9ee9-706540ab60cd)

```text
Art. 35/7. [1 Voor de toepassing van deze afdeling wordt verstaan onder :
1° onderdaan van een derde land : eenieder die geen burger van de Unie is in de zin van artikel 17, § 1, van het Verdrag tot oprichting van de Europese Gemeenschap, en die geen persoon is die onder het Gemeenschapsrecht inzake vrij verkeer valt, als bepaald in artikel 2, punt 5, van de Schengengrenscode;
2° illegaal verblijf : de aanwezigheid op het grondgebied van een vreemdeling die niet of niet langer voldoet aan de voorwaarden voor de toegang tot en het verblijf op het grondgebied;
3° opdrachtgever : elke natuurlijke persoon of rechtspersoon die opdracht geeft om tegen een prijs activiteiten uit te voeren of te laten uitvoeren;
4° aannemer : elke natuurlijke persoon of rechtspersoon die er zich toe verbindt om tegen een prijs voor een opdrachtgever activiteiten uit te voeren of te laten uitvoeren;
5° hoofdaannemer : de aannemer die, in een keten van onderaannemers, geen intermediaire aannemer is;
6° intermediaire aannemer : iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
7° onderaannemer : elke natuurlijke persoon of rechtspersoon die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, de aan de aannemer toevertrouwde activiteit of een onderdeel ervan tegen een prijs uit te voeren of te laten uitvoeren;
8° inspectie : de sociaal inspecteurs bedoeld in artikel 17 van het Sociaal Strafwetboek;
9° gemelde werkgever : de tewerkstellende aannemer of onderaannemer, waarop de in artikel 49/2 van het Sociaal Strafwetboek bedoelde schriftelijke kennisgeving in de zin van artikel 49/2 van het Sociaal Strafwetboek betrekking heeft;
10° nog verschuldigd loon : het loon dat verschuldigd is aan de illegaal verblijvende onderdaan van een derde land door zijn werkgever maar die nog niet door deze werkgever werd betaald, met uitzondering van de vergoedingen waarop deze illegaal verblijvende onderdaan van een derde land recht heeft ingevolge de beëindiging van de arbeidsovereenkomst.]1
----------
(1)<Ingevoegd bij W 2013-02-11/13, art. 21, 023; Inwerkingtreding : 04-03-2013>
```

### wage-protection-act-1965 p-71ad8c03c400db214f5238df (cited by lk-e22b8b97-01bc-4805-9ee9-706540ab60cd)

```text
Art. 35/8.[1 In afwijking van de afdelingen 1, 1/1 en 1/2 van dit hoofdstuk, wordt de hoofdelijke aansprakelijkheid in geval van tewerkstelling van een illegaal verblijvende onderdaan van een derde land in België door deze afdeling geregeld.
De artikelen 5.160 tot 5.165 van het Burgerlijk Wetboek zijn van toepassing op de door deze afdeling bedoelde hoofdelijke aansprakelijkheid.
Voor de toepassing van de artikelen 3 tot 6, 10, 13 tot 15, 16, 18 en 23 van deze wet wordt de hoofdelijk aansprakelijke gelijkgesteld met de werkgever.
De post- of banktaks mag door de hoofdelijk aansprakelijke bedoeld in deze afdeling niet worden afgetrokken van het nog verschuldigd loon.]1
----------
(1)<W 2024-05-15/19, art. 158, 036; Inwerkingtreding : 01-07-2025>
Afdeling 3. [1 - Databank voor de controle op loonschulden]1
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 159, 036; Inwerkingtreding : 01-07-2025>
```

### wage-protection-act-1965 p-e372d16a9321f75c2874ce2b (context by lk-e22b8b97-01bc-4805-9ee9-706540ab60cd)

```text
Art. 35/9. [1 De aannemer, buiten het kader van een keten van onderaannemers, of de intermediaire aannemer, in het kader van dergelijke keten, zijn hoofdelijk aansprakelijk voor de betaling van het door hun rechtstreekse onderaannemer nog verschuldigd loon.
In afwijking van het eerste lid zijn de aannemer en de intermediaire aannemer niet hoofdelijk aansprakelijk, indien zij in het bezit zijn van een schriftelijke verklaring waarin hun rechtstreekse onderaannemer bevestigt dat hij geen illegaal verblijvende onderdanen van derde landen tewerkstelt en zal tewerkstellen.
In afwijking van het tweede lid zijn de aannemer en de intermediaire aannemer hoofdelijk aansprakelijk vanaf het ogenblik dat zij op de hoogte zijn van het feit dat hun rechtstreekse onderaannemer een of meerdere illegaal verblijvende onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de in artikel 49/2 van het Sociaal Strafwetboek bedoelde kennisgeving zijn.]1
----------
(1)<Ingevoegd bij W 2013-02-11/13, art. 23, 023; Inwerkingtreding : 04-03-2013>
```

### subcontracting-act-2024-05-15 p-e526e8d563d670738f83f3db (context by lk-fd279b78-fb81-431d-8e12-d86f1b3e9cfd)

```text
Art. 155. In afdeling 1/2, ingevoegd bij artikel 149, wordt een artikel 35/6/11 ingevoegd, luidende:
"Art. 35/6/11. § 1. De opdrachtgever die beroep doet op een aannemer om werkzaamheden in de verhuissector te laten uitvoeren, deelt onverwijld, schriftelijk of op elektronische wijze, aan deze aannemer zijn eigen identificatiegegevens mee.
De aannemer die beroep doet op een rechtstreekse onderaannemer om werkzaamheden in de verhuissector te laten uitvoeren, en die zichzelf tot uitvoering verbonden had voor een opdrachtgever, deelt onverwijld, schriftelijk of op elektronische wijze, aan deze rechtstreekse onderaannemer zijn eigen identificatiegegevens en die van deze opdrachtgever mee.
De intermediaire aannemer, die zelf tussenkomt als rechtstreekse onderaannemer van de aannemer en die rechtstreeks beroep doet op een onderaannemer om de in het tweede lid bedoelde werkzaamheden uit te voeren, deelt onverwijld, schriftelijk of op elektronische wijze, aan deze rechtstreekse onderaannemer zijn eigen identificatiegegevens en die van de opdrachtgever en de aannemer mee.
Elke onderaannemer die na de in het derde lid bedoelde intermediaire aannemer tussenkomt in de keten van onderaanneming en die rechtstreeks beroep doet op een onderaannemer om de in het tweede lid bedoelde werkzaamheden uit te voeren, deelt onverwijld, schriftelijk of op elektronische wijze, aan deze rechtstreekse onderaannemer zijn eigen identificatiegegevens mee, evenals die van de opdrachtgever, de aannemer en, in voorkomend geval, van elke andere onderaannemer die voor hem tussenkomt in de keten van onderaanneming.
De aannemer, de intermediaire aannemer en de onderaannemer die, overeenkomstig de leden 1 tot 4, de in die leden bedoelde identificatiegegevens schriftelijk meedelen aan, in voorkomend geval, hun aannemer of aan hun rechtstreekse onderaannemer, laten die aannemer of die rechtstreekse onderaannemer een ontvangstbewijs ondertekenen waarin die mededeling wordt bevestigd.
De in het eerste tot vijfde lid bedoelde identificatiegegevens zijn de volgende:
- wanneer het gaat om een in de Kruispuntbank van ondernemingen geregistreerde entiteit, zijn ondernemingsnummer;
- wanneer het gaat om een buitenlandse onderneming die niet is geregistreerd in de Kruispuntbank van ondernemingen, het identificatienummer van het land van oorsprong of, bij gebrek daaraan, de naam van de onderneming, zijn rechtsvorm en zijn adres;
§ 2. Indien de aannemer, de intermediaire aannemer of de onderaannemers die zich contractueel hebben verbonden tot het uitvoeren van werkzaamheden in de verhuissector, voldoen aan hun verplichting tot aangifte van de werken bedoeld in artikel 30quinquies, § 8, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, vervangt dit de verplichtingen bedoeld in paragraaf 1.".
```

### subcontracting-act-2024-05-15 p-f6a17ef20d0e4fb1134f48de (cited by lk-fd279b78-fb81-431d-8e12-d86f1b3e9cfd)

```text
Art. 156. In afdeling 1/2, ingevoegd bij artikel 149, wordt een artikel 35/6/12 ingevoegd, luidende:
"Art. 35/6/12. De gemelde werkgever moet een afschrift van de schriftelijke kennisgeving bedoeld in artikel 49/4 van het Sociaal Strafwetboek ophangen op de plaats of de plaatsen bedoeld in artikel 49/4, tweede lid, 4°.
De in artikel 35/6/8 bedoelde hoofdelijk aansprakelijke personen hangen op dezelfde plaats(en) een afschrift van de schriftelijke kennisgeving op indien de gemelde werkgever de ophanging bedoeld in het eerste lid niet heeft verricht.".
```

### wage-protection-act-1965 p-27e24f991207596e4456d2af (context by lk-fd279b78-fb81-431d-8e12-d86f1b3e9cfd)

```text
Art. 35/6/11. [1 § 1. De opdrachtgever die beroep doet op een aannemer om werkzaamheden in de verhuissector te laten uitvoeren, deelt onverwijld, schriftelijk of op elektronische wijze, aan deze aannemer zijn eigen identificatiegegevens mee.
De aannemer die beroep doet op een rechtstreekse onderaannemer om werkzaamheden in de verhuissector te laten uitvoeren, en die zichzelf tot uitvoering verbonden had voor een opdrachtgever, deelt onverwijld, schriftelijk of op elektronische wijze, aan deze rechtstreekse onderaannemer zijn eigen identificatiegegevens en die van deze opdrachtgever mee.
De intermediaire aannemer, die zelf tussenkomt als rechtstreekse onderaannemer van de aannemer en die rechtstreeks beroep doet op een onderaannemer om de in het tweede lid bedoelde werkzaamheden uit te voeren, deelt onverwijld, schriftelijk of op elektronische wijze, aan deze rechtstreekse onderaannemer zijn eigen identificatiegegevens en die van de opdrachtgever en de aannemer mee.
Elke onderaannemer die na de in het derde lid bedoelde intermediaire aannemer tussenkomt in de keten van onderaanneming en die rechtstreeks beroep doet op een onderaannemer om de in het tweede lid bedoelde werkzaamheden uit te voeren, deelt onverwijld, schriftelijk of op elektronische wijze, aan deze rechtstreekse onderaannemer zijn eigen identificatiegegevens mee, evenals die van de opdrachtgever, de aannemer en, in voorkomend geval, van elke andere onderaannemer die voor hem tussenkomt in de keten van onderaanneming.
De aannemer, de intermediaire aannemer en de onderaannemer die, overeenkomstig de leden 1 tot 4, de in die leden bedoelde identificatiegegevens schriftelijk meedelen aan, in voorkomend geval, hun aannemer of aan hun rechtstreekse onderaannemer, laten die aannemer of die rechtstreekse onderaannemer een ontvangstbewijs ondertekenen waarin die mededeling wordt bevestigd.
De in het eerste tot vijfde lid bedoelde identificatiegegevens zijn de volgende:
- wanneer het gaat om een in de Kruispuntbank van ondernemingen geregistreerde entiteit, zijn ondernemingsnummer;
- wanneer het gaat om een buitenlandse onderneming die niet is geregistreerd in de Kruispuntbank van ondernemingen, het identificatienummer van het land van oorsprong of, bij gebrek daaraan, de naam van de onderneming, zijn rechtsvorm en zijn adres;
§ 2. Indien de aannemer, de intermediaire aannemer of de onderaannemers die zich contractueel hebben verbonden tot het uitvoeren van werkzaamheden in de verhuissector, voldoen aan hun verplichting tot aangifte van de werken bedoeld in artikel 30quinquies, § 8, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, vervangt dit de verplichtingen bedoeld in paragraaf 1.]1
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 155, 036; Inwerkingtreding : 01-07-2025>
```

### wage-protection-act-1965 p-a1ca2951e549d4573a3eef74 (cited by lk-fd279b78-fb81-431d-8e12-d86f1b3e9cfd)

```text
Art. 35/6/12. [1 De gemelde werkgever moet een afschrift van de schriftelijke kennisgeving bedoeld in artikel 49/4 van het Sociaal Strafwetboek ophangen op de plaats of de plaatsen bedoeld in artikel 49/4, tweede lid, 4°.
De in artikel 35/6/8 bedoelde hoofdelijk aansprakelijke personen hangen op dezelfde plaats(en) een afschrift van de schriftelijke kennisgeving op indien de gemelde werkgever de ophanging bedoeld in het eerste lid niet heeft verricht.]1
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 156, 036; Inwerkingtreding : 01-07-2025>
```

### wage-protection-act-1965 p-ad6a99e196695e2692ab37d4 (context by lk-fd279b78-fb81-431d-8e12-d86f1b3e9cfd)

```text
Art. 35/6/13. [1 De volgende organisaties kunnen in de rechtsgeschillen waartoe de toepassing van deze afdeling aanleiding kan geven, in rechte optreden ter verdediging van de rechten van de werknemers, met toestemming van deze laatsten:
1° de representatieve werknemers- en werkgeversorganisaties bedoeld in artikel 3 van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
2° de representatieve vakorganisaties bedoeld in de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel;
3° de representatieve vakorganisaties in het aangewezen orgaan van vakbondsoverleg voor de administraties, diensten of instellingen waarop de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel niet van toepassing is.
Het optreden van deze organisaties doet geen afbreuk aan het recht van de werknemers om zelf op te treden, zich bij de vordering aan te sluiten of in het geding tussen te komen.]1
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 157, 036; Inwerkingtreding : 01-07-2025>
Afdeling 2. - [1 Bijzondere regeling in geval van tewerkstelling van een illegaal verblijvende onderdaan van een derde land]1
----------
(1)<Ingevoegd bij W 2013-02-11/13, art. 20, 023; Inwerkingtreding : 04-03-2013>
```

### social-penal-code-2010 p-a0fd7920450c2c9776a6e431 (context by lk-fd279b78-fb81-431d-8e12-d86f1b3e9cfd)

```text
Art. 49/4. [1 De schriftelijke kennisgeving van de invoering van de identificatiegegevens van een onderneming in
de databank bedoeld in artikel 35/15 van de wet van 12 april 1965 betreffende de bescherming van het loon der
werknemers
De sociaal inspecteurs brengen de hoofdelijk aansprakelijke personen bedoeld in artikel 35/6/8 van de wet van
12 april 1965 betreffende de bescherming van het loon der werknemers schriftelijk ervan op de hoogte dat,
naargelang van het geval, de identificatiegegevens van hun aannemer of van de onderaannemer die na hem
volgt, ingevoerd werden in de databank bedoeld in artikel 35/15 van de wet van 12 april 1965 betreffende de
bescherming van het loon der werknemers.
Deze kennisgeving vermeldt:
1° de identificatiegegevens van de aannemer werkgever of van de onderaannemer werkgever, zoals
vastgesteld in artikel 35/15 van de wet van 12 april 1965 betreffende de bescherming van het loon der
werknemers;
2° de datum waarop voormelde identificatiegegevens ingevoerd werden in de databank bedoeld in het artikel
35/15 van de voormelde wet van 12 april 1965;
3° de identiteit en het adres van de hoofdelijk aansprakelijke personen bedoeld in artikel 35/6/8 van de
voormelde wet van 12 april 1965, die de ontvangers zijn van deze kennisgeving;
4° de plaats(en) waar, naar gelang van het geval, de werkzaamheden in de verhuissector in de zin van artikel
35/6/6, § 1, 1°, van de wet van 12 april 1965, uitgevoerd worden door de werknemers van, naar gelang van het
geval, de aannemer werkgever of de onderaannemer werkgever ten behoeve van de hoofdelijk aansprakelijke
personen bedoeld in artikel 35/6/8 van dezelfde wet van 12 april 1965.
```

### social-penal-code-2010 p-cc2aaaa9cb0b0ab4a6440998 (cited by lk-fd279b78-fb81-431d-8e12-d86f1b3e9cfd)

```text
Een afschrift van de in het tweede lid bedoelde kennisgeving wordt overgemaakt aan de aannemer of de
onderaannemer waarop deze kennisgeving betrekking heeft.
De Koning kan aan de in het tweede lid opgenomen lijst andere vermeldingen toevoegen.
De Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg is verantwoordelijk voor de
verwerking van de gegevens bedoeld in paragraaf 2 en de gegevens die krachtens paragraaf 4 worden
toegevoegd.
De in het tweede lid bedoelde gegevens en deze toegevoegd krachtens het vierde lid worden door de Federale
Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg bewaard zolang de identificatiegegevens van de
werkgever aannemer of de werkgever onderaannemer, bedoeld in artikel 35/15 van de wet van 12 april 1965
betreffende de bescherming van het loon der werknemers, in de databank bedoeld in datzelfde artikel 35/15 zijn
opgenomen, zonder dat deze bewaring evenwel langer kan duren dan vijf jaar te rekenen vanaf de verzending
van de kennisgeving aan de hoofdelijk aansprakelijke personen bedoeld in artikel 35/6/8 van dezelfde wet van 12
april 1965.]1
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 166, 068; Inwerkingtreding : 01-07-2025>
Afdeling 4. - Hoedanigheid van officier van gerechtelijke politie
```

### social-penal-code-2010 p-bb0677ef650701806fbc4fc4 (context by lk-fd279b78-fb81-431d-8e12-d86f1b3e9cfd)

```text
Art. 50. Aanwijzing
De door de Koning aangewezen sociaal inspecteurs worden bekleed met de hoedanigheid van officier van
gerechtelijke politie, hulpofficier van de procureur des Konings en van de arbeidsauditeur.
De Koning bepaalt de voorwaarden betreffende de ervaring en de opleiding van deze sociaal inspecteurs.
```

### threshold-royal-decree-2016-02-15 p-90dccc01256e3144e6baeeb6 (context by lk-0b368dc0-484d-4dcb-b7a1-ec681cc72079)

```text
Handtekening
Gegeven te Brussel, 15 februari 2016.
FILIP
Van Koningswege :
De Minister van Werk,
K. PEETERS
De Minister van Sociale Zaken,
Mevr. M. DE BLOCK
De Staatssecretaris voor de Bestrijding van de Sociale Fraude,
B. TOMMELEIN
```

### threshold-royal-decree-2016-02-15 p-295d87f5bf81b3eddd7fe2c8 (cited by lk-0b368dc0-484d-4dcb-b7a1-ec681cc72079)

```text
Aanhef
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, artikel 31bis, § 2, derde lid, ingevoegd bij de wet van 8 december 2013;
Gelet op het advies van de Inspecteur van Financiën, gegeven op 27 november 2015;
Gelet op de akkoordbevinding van de Minister van Begroting, d.d. 9 december 2015;
Gelet op het advies nr. 1.965 van de Nationale Arbeidsraad, gegeven op 15 december 2015;
Gelet op advies nr. 192 van de Hoge Raad voor Preventie en Bescherming op het werk, gegeven op 28 januari 2016;
Het verzoek om spoedbehandeling is gemotiveerd door het feit dat de inwerkingtreding van het besluit, voorzien is op 1 januari 2016, in uitvoering van het tripartite `plan voor eerlijke concurrentie' in de bouwsector, dat ondertekend werd op 8 juli 2015. Daarnaast zal deze maatregel vanaf 2016 een aanzienlijke budgettaire opbrengst voor de sociale zekerheid realiseren. In uitvoering van het regeerakkoord dient er elk jaar voor 50 miljoen euro aan nieuwe anti-fraudemaatregelen beslist te worden op sociaal vlak. In de voorbije 3 jaar gingen er 15.000 jobs verloren in de sector. Deze maatregel wordt door de sociale partners en de regering dan ook als zeer belangrijk gezien.
Gelet op advies 58.755/1 van de Raad van State, gegeven op 23 december 2015, met toepassing van artikel 84, § 1, eerste lid, 3°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Op de voordracht van de Minister van Werk, van de Minister van Sociale Zaken en van de Staatssecretaris voor de Bestrijding van de Sociale Fraude,
Hebben Wij besloten en besluiten Wij :
```

### threshold-royal-decree-2016-02-15 p-04efc5babdea7d68ffd3c57b (context by lk-0b368dc0-484d-4dcb-b7a1-ec681cc72079)

```text
Links
https://www.ejustice.just.fgov.be/eli/besluit/2016/02/15/2016022061/justel Link kopiëren
Beeld van de officiële publicatie
```

### threshold-royal-decree-2016-02-15 p-b867fd6f1e76d482cb9acb7a (context by lk-0b368dc0-484d-4dcb-b7a1-ec681cc72079)

```text
Artikel 1. In artikel 31bis, § 2, eerste lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, ingevoegd bij de wet van 8 december 2013, wordt het bedrag "800.000" vervangen door het bedrag "500.000".
```

### threshold-royal-decree-2016-02-15 p-08a77652cd60e6a4886c35ed (cited by lk-0b368dc0-484d-4dcb-b7a1-ec681cc72079)

```text
Art. 2. Dit besluit treedt in werking op 1 maart 2016.
```

### threshold-royal-decree-2016-02-15 p-d55820fbbd57755003e857b6 (context by lk-0b368dc0-484d-4dcb-b7a1-ec681cc72079)

```text
Art. 3. De minister bevoegd voor Werk en de minister bevoegd voor Sociale Zaken zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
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

### employment-contracts-act-1978 p-642f10cfc4578c5f1d10b986 (context by lk-a9bf747c-b5a0-440c-a329-e59e35c98e8c)

```text
Art. 26. De door overmacht ontstane gebeurtenissen hebben de be�indiging van de overeenkomst niet tot gevolg wanneer zij slechts tijdelijk de uitvoering van de overeenkomst schorsen.
Het faillissement of het kennelijk onvermogen van de werkgever, evenals de tijdelijke of definitieve sluiting van een onderneming die voortvloeit uit de maatregelen getroffen bij toepassing van de wetgeving op de reglementering betreffende de vrijwaring van het leefmilieu [1 of met toepassing van het Sociaal Strafwetboek]1, zijn op zichzelf geen gevallen van overmacht die een einde maken aan de verplichtingen der partijen.
----------
(1)<W 2010-06-06/06, art. 18, 070; Inwerkingtreding : 07-2011>
```

### employment-contracts-act-1978 p-cf30d417bb184a66a5246af7 (cited by lk-a9bf747c-b5a0-440c-a329-e59e35c98e8c)

```text
Art. 27.[1 � 1.]1 Recht op het loon dat hem zou zijn toegekomen indien hij zijn dagtaak normaal had kunnen volbrengen, heeft de werknemer die (op het ogenblik dat hij zich naar het werk begeeft), geschikt is om te werken en : <W 1978-07-18/33, art. 4, 011>
1� die, zich normaal naar zijn werk begevend, met vertraging of niet op de plaats van het werk aankomt, op voorwaarde dat die vertraging of die afwezigheid te wijten is aan een oorzaak die overkomen is op de weg naar het werk en die onafhankelijk is van zijn wil;
2� die, buiten het geval van staking, wegens een oorzaak die onafhankelijk is van zijn wil, hetzij de arbeid niet kan beginnen wanneer hij zich normaal op de plaats van het werk had begeven, hetzij de arbeid, waaraan hij bezig was, niet kan voortzetten.
(3� die, zo hij niet voldoet aan de voorwaarden om bij volmacht te stemmen, afwezig is van het werk gedurende de tijd die noodzakelijk is om zijn plicht als kiezer op het Belgische grondgebied te vervullen.) <W 1985-07-18/33, art. 4, 011>
De Koning, kan, na eensluidend en eenparig advies van het bevoegde paritair comit� of van de Nationale Arbeidsraad van de bepalingen van het vorige lid afwijken.
[1 � 2. In geval van toepassing van een glijdend rooster zoals bepaald bij artikel 20ter van de arbeidswet van 16 maart 1971, zal het loon dat verschuldigd is op basis van � 1 worden berekend op basis van de gemiddelde dagelijkse arbeidsduur.]1
----------
(1)<W 2017-03-05/03, art. 71, 085; Inwerkingtreding : 01-02-2017>
```

### employment-contracts-act-1978 p-082e6dc951e2d2aeb52b2e28 (context by lk-a9bf747c-b5a0-440c-a329-e59e35c98e8c)

```text
Art. 28. De uitvoering van de overeenkomst wordt geschorst :
1� de dagen waarop de onderneming wegens jaarlijkse vakantie is gesloten alsook de dagen waarop de werknemer buiten die periode jaarlijkse vakantie neemt;
2� (tijdens de periodes van verlof en arbeidsonderbreking bedoeld in de artikelen 39 en 42 tot 43bis, van de arbeidswet van 16 maart 1971.) <W 1995-04-03/44, art. 11, 035; Inwerkingtreding : onbepaald >
(2�bis. tijdens de duur van de afwezigheid bedoeld in artikel 39bis van de arbeidswet van 16 maart 1971.) <W 1995-04-03/44, art. 11, 035; Inwerkingtreding : 10-05-1995>
3� (gedurende de tijd dat de werknemer als raadsheer of rechter in sociale zaken moet zetelen in de arbeidshoven en -rechtbanken;) <W 1985-07-17/41, art. 4, 010>
4� gedurende de tijd dat de werknemer op het werk afwezig is bij toepassing van :
a) de wet van 1 juli 1963 houdende toekenning van een vergoeding voor sociale promotie;
b) (de afdeling 6 van hoofdstuk IV van de herstelwet van 22 januari 1985 houdende sociale bepalingen;) <W 1985-01-22/30, art. 139, � 1, 009>
c) de wet van 19 juli 1976 tot instelling van een verlof voor de uitoefening van een politiek mandaat.
(5� gedurende de tijd dat de werknemer afwezig is wegens maatregelen van voorlopige vrijheidsberoving waarvan hij het voorwerp is.) <W 1983-11-29/31, art. 1, 006>
```

### various-fiscal-provisions-act-2024-05-12 p-238b453d60596a89e11fccc7 (context by lk-ac060ea5-a2e0-4342-960d-3a3a47a8a8c5)

```text
Art. 2. In artikel 64ter van het Wetboek van de inkomstenbelastingen 1992, ingevoegd bij de wet van 8 juni 2008 en laatstelijk gewijzigd bij de wet van 6 februari 2024, worden het eerste lid, 3°, het tweede lid en het derde lid opgeheven.
```

### various-fiscal-provisions-act-2024-05-12 p-6ae75c8fc9e0f5bdad3b4388 (cited by lk-ac060ea5-a2e0-4342-960d-3a3a47a8a8c5)

```text
Art. 3. Artikel 68 van hetzelfde Wetboek wordt aangevuld met een lid, luidende:
"Wanneer evenwel in de aanschaffingswaarde of beleggingswaarde van de vaste activa die in nieuwe staat tot stand worden gebracht, bezoldigingen zijn begrepen, waarvan de werkgever in toepassing van titel 6, hoofdstuk 1, afdeling 4, onderafdeling 3, een deel of het geheel van de bedrijfsvoorheffing niet in de Schatkist heeft gestort, mag deze niet doorgestorte bedrijfsvoorheffing niet in de berekeningsbasis van de investeringsaftrek worden opgenomen.".
```

### various-fiscal-provisions-act-2024-05-12 p-13beed4942e931556e450e3c (context by lk-ac060ea5-a2e0-4342-960d-3a3a47a8a8c5)

```text
Art. 4. Artikel 69 van hetzelfde Wetboek, vervangen bij de wet van 28 juli 1992 en laatstelijk gewijzigd bij de wet van 25 november 2021, wordt vervangen als volgt:
"Art. 69. De investeringsaftrek komt in mindering van de winst of de baten van het belastbare tijdperk waarin de vaste activa zijn verkregen of tot stand gebracht en kent volgende aftrekcategorieën:
1° de basisaftrek van 10 pct.;
2° de verhoogde thematische aftrek van 40 pct.;
3° de technologie-aftrek van 13,5 pct.
De belastingplichtige kan voor éénzelfde vast actief slechts één aftrekcategorie kiezen.
De in het eerste lid, 1°, bedoelde basisaftrek wordt verhoogd met 10 percentpunten indien het digitale vaste activa betreft."
```

### various-fiscal-provisions-act-2024-05-12 p-7f0846c235af92d978c9f98b (context by lk-ac060ea5-a2e0-4342-960d-3a3a47a8a8c5)

```text
Art. 20. In titel X van hetzelfde Wetboek, wordt een artikel 552 ingevoegd, luidende:
"Art. 552. Voor de activa die werden verkregen of tot stand gebracht voor 1 januari 2025, worden de artikelen 69 tot 77, 201 en 289quater tot novies toegepast zoals deze bestonden voor te zijn vervangen of gewijzigd door de wet van 12 mei 2024 houdende diverse fiscale bepalingen."
```

### various-fiscal-provisions-act-2024-05-12 p-71ee8c68a67ce870175d79c4 (cited by lk-ac060ea5-a2e0-4342-960d-3a3a47a8a8c5)

```text
Art. 21. Artikel 2 treedt in werking op 1 januari 2025 en is van toepassing vanaf aanslagjaar 2026 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 1 januari 2025.
De artikelen 3 tot 17 en 20 zijn van toepassing op vanaf 1 januari 2025 verkregen of tot stand gebrachte vaste activa.
```

### various-fiscal-provisions-act-2024-05-12 p-c53bcc1adedd27f6d3e8864c (context by lk-ac060ea5-a2e0-4342-960d-3a3a47a8a8c5)

```text
Artikel 18 treedt in werking vanaf aanslagjaar 2024.
```

### various-fiscal-provisions-act-2024-05-12 p-f569f5b9083047b408544d26 (context by lk-ac060ea5-a2e0-4342-960d-3a3a47a8a8c5)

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
Dossiernummer : 2024051211
Naar boven
Naar boven
```

### various-fiscal-provisions-act-2024-05-12 p-2e52c0e755d75f1cb22e805e (cited by lk-ac060ea5-a2e0-4342-960d-3a3a47a8a8c5)

```text
Titel
2024004641
12 MEI 2024. - Wet houdende diverse fiscale bepalingen(NOTA : Raadpleging van vroegere versies vanaf 29-05-2024 en tekstbijwerking tot 27-02-2026)
Bron: Financiën
Publicatie: 29 mei 2024
Nummer: 2024004641
bladzijde: 65677
Dossiernummer: 2024-05-12/11
Inwerkingtreding :
1 januari 2021 (Art.68-Art.69)
27 december 2021 (Art.64)
1 januari 2023 (Art.18) (Art.22)
31 december 2023 (Art.29) (Art.29-Art.45) (Art.30) (Art.31) (Art.32) (Art.33) (Art.34) (Art.35) (Art.36) (Art.37) (Art.39) (Art.40) (Art.41) (Art.42) (Art.43) (Art.44) (Art.45)
1 januari 2024 (Art.23) (Art.24-Art.26) (Art.47-Art.50) (Art.52-Art.54) (Art.56-Art.60) (Art.74-Art.75)
1 juni 2024 (Art.114) (Art.62) (Art.64-Art.66)
8 juni 2024 (Art.108) (Art.109) (Art.81) (Art.82)
1 januari 2025 (Art.19) (Art.2) (Art.20) (Art.3-Art.17)
1 januari 2026 (Art.51)
1 januari 2028 (Art.100) (Art.101) (Art.102) (Art.103) (Art.104) (Art.105) (Art.106) (Art.107) (Art.83) (Art.83-Art.107) (Art.84) (Art.85) (Art.86) (Art.87) (Art.88) (Art.89) (Art.90) (Art.91) (Art.92) (Art.93) (Art.94) (Art.95) (Art.96) (Art.97) (Art.98) (Art.99)
Erratum :Publicatie van 8 juli 2024, nummer 2024006422, bladzijde 81276, Rechtzetting beeld van de officiële publicatie
```

### various-fiscal-provisions-act-2024-05-12 p-9f30eebd9ceed97e322bcf61 (context by lk-ac060ea5-a2e0-4342-960d-3a3a47a8a8c5)

```text
Deze tekst heeft de volgende teksten gewijzigd:
1970072012 2024004641 1936033102 2021043625 1927030201 2004021170 2023048529
3 gearchiveerde versies
1 uitvoeringbesluit
```

### vat-royal-decree-1-art-20 p-6bf980779106a5adeb6a37e7 (context by lk-9c4e1939-a7f8-49de-b85e-c77309bf9baa)

```text
§ 1. In afwijking van artikel 51, § 1, 1°, van het Wetboek, voldoet de medecontractant van de in België gevestigde belastingplichtige die één van de in paragraaf 2 bedoelde handelingen verricht, de over die handeling verschuldigde belasting, wanneer hij zelf een belastingplichtige is gehouden tot indiening van de in artikel 53, § 1, eerste lid, 2°, van het Wetboek bedoelde aangifte. Hij voldoet de belasting op de in paragraaf 4 bedoelde manier.
De overeenkomstig artikel 50, § 1, eerste lid, 1°, van het Wetboek voor btw-doeleinden geïdentificeerde medecontractant die niet gehouden is tot indiening van de in artikel 53, § 1, eerste lid, 2°, van het Wetboek bedoelde aangifte, brengt de dienstverrichter ervan op de hoogte dat hij de in het eerste lid bedoelde voorwaarden niet vervult wanneer hij aan laatstgenoemde zijn btw-identificatienummer meedeelt overeenkomstig artikel 53quater, § 1, eerste lid, 1°, van het Wetboek.
```

### vat-royal-decree-1-art-20 p-832fa2b5680f41fcc33433a2 (cited by lk-9c4e1939-a7f8-49de-b85e-c77309bf9baa)

```text
§ 2. Wordt bedoeld alle werk in onroerende staat in de zin van artikel 19, § 2, van het Wetboek.
Worden eveneens bedoeld, in de mate dat zij geen werk in onroerende staat zijn:
1° iedere handeling die tot voorwerp heeft zowel de levering als de aanhechting aan een gebouw:
a) van de bestanddelen of een gedeelte van de bestanddelen van een installatie voor centrale verwarming of airconditioning, daaronder begrepen de branders, de reservoirs en de regel- en controletoestellen verbonden aan de ketels of aan de radiatoren;
b) van de bestanddelen of een gedeelte van de bestanddelen van een sanitaire installatie van een gebouw en, meer algemeen, van alle vaste toestellen voor sanitair of hygiënisch gebruik aangesloten op een waterleiding of een riool;
c) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische installatie van een gebouw, met uitzondering van toestellen voor de verlichting en van lampen;
d) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische belinstallatie,van brandalarmtoestellen, van alarmtoestellen tegen diefstal en van een huistelefoon;
e) van opbergkasten, gootstenen, gootsteenkasten en meubels met ingebouwde gootsteen, wastafels en meubels met ingebouwde wasbak, zuigkappen, ventilators en luchtverversers waarmee een keuken of badkamer is uitgerust;
f) van luiken, rolluiken en rolgordijnen die aan de buitenkant van het gebouw worden geplaatst;
2° iedere handeling die tot voorwerp heeft zowel de levering van wandbekleding of vloerbedekking als de plaatsing ervan in een gebouw, ongeacht of die bekleding of bedekking aan het gebouw wordt vastgehecht of eenvoudig ter plaatse op maat wordt gesneden volgens de afmetingen van de te bedekken oppervlakte;
3° ieder werk dat bestaat in het aanhechten, het plaatsen, het herstellen, het onderhouden en het reinigen van goederen bedoeld in 1° of 2° hierboven.
Wordt ook bedoeld de terbeschikkingstelling van personeel met het oog op het verrichten van een werk in onroerende staat of van een onder 1°, 2° of 3°, hierboven bedoelde handelingen.
```

### vat-royal-decree-1-art-20 p-5b039e3ac045e1786116d7cf (context by lk-9c4e1939-a7f8-49de-b85e-c77309bf9baa)

```text
§ 3. De door de in paragraaf 1 bedoelde dienstverrichter uitgereikte factuur en het dubbel dat hij bewaart, met betrekking tot de paragraaf 2 bedoelde handelingen, maken melding van het voorhanden zijn van de verschillende elementen die de toepassing van dit artikel rechtvaardigen en maken voor die handelingen geen melding van het tarief, noch van het bedrag van de verschuldigde belasting, maar bevatten de volgende vermelding wanneer de afnemer de in paragraaf 1, tweede lid bedoelde informatie niet heeft verstrekt:
"Verlegging van heffing. Bij gebrek aan schriftelijke betwisting binnen een termijn van één maand na de ontvangst van de factuur, wordt de afnemer geacht te erkennen dat hij een belastingplichtige is gehouden tot de indiening van periodieke aangiften. Als die voorwaarde niet vervuld is, is de afnemer ten aanzien van die voorwaarde aansprakelijk voor de betaling van de verschuldigde belasting, interesten en geldboeten.".
Behoudens samenspanning tussen de partijen, is de dienstverrichter ontslagen van de aansprakelijkheid ten aanzien van de in het eerste lid bedoelde voorwaarde betreffende de hoedanigheid van de afnemer, wanneer de afnemer de factuur niet schriftelijk betwist.
```

### vat-royal-decree-1-art-20 p-abce7d513a7c944e946b9b3c (context by lk-9c4e1939-a7f8-49de-b85e-c77309bf9baa)

```text
§ 4. De in § 1 bedoelde medecontractant moet de ter zake van die handelingen verschuldigde belasting opnemen in de aangifte met betrekking tot het tijdvak waarin de belasting verschuldigd wordt.
[Top]
```

### vat-royal-decree-1-art-20 p-e51776f4f675ec7892fdb972 (cited by lk-9c4e1939-a7f8-49de-b85e-c77309bf9baa)

```text
Artikel 20
(De tekst van KB nr. 1, artikel 20, is van toepassing met ingang van 01.01.2002 (Art. 3, KB 02.04.2002))
```

### vat-royal-decree-1-art-20 p-6f574f3e96d09fa963120d10 (cited by lk-9c4e1939-a7f8-49de-b85e-c77309bf9baa)

```text
§ 1. In afwijking van artikel 51, § 1, 1°, van het Wetboek moet de medecontractant van de in België gevestigde belastingplichtige die een van de in § 2 aangeduide handelingen verricht de belasting die over die handeling verschuldigd is voldoen, wanneer hij zelf een in België gevestigde belastingplichtige is en gehouden tot het indienen van een in artikel 53, eerste lid, 3°, van het Wetboek bedoelde aangifte of een niet in België gevestigde belastingplichtige die hier te lande een aansprakelijke vertegenwoordiger heeft laten erkennen overeenkomstig artikel 55, § 1 of § 2, van het Wetboek. Hij moet deze belasting voldoen op de in § 4 hierna voorgeschreven wijze.
```

### vat-royal-decree-1-art-20 p-c33d5ebd1b72d8dae7a49a60 (cited by lk-9c4e1939-a7f8-49de-b85e-c77309bf9baa)

```text
§ 2. Wordt bedoeld alle werk in onroerende staat in de zin van artikel 19, § 2, van het Wetboek.
Worden eveneens bedoeld, in de mate dat zij geen werk in onroerende staat zijn:
1° iedere handeling die tot voorwerp heeft zowel de levering als de aanhechting aan een gebouw:
a) van de bestanddelen of een gedeelte van de bestanddelen van een installatie voor centrale verwarming of airconditioning, daaronder begrepen de branders, de reservoirs en de regel- en controletoestellen verbonden aan de ketels of aan de radiatoren;
b) van de bestanddelen of een gedeelte van de bestanddelen van een sanitaire installatie van een gebouw en, meer algemeen, van alle vaste toestellen voor sanitair of hygiënisch gebruik aangesloten op een waterleiding of een riool;
c) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische installatie van een gebouw, met uitzondering van toestellen voor de verlichting en van lampen;
d) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische belinstallatie,van brandalarmtoestellen, van alarmtoestellen tegen diefstal en van een huistelefoon;
e) van opbergkasten, gootstenen, gootsteenkasten en meubels met ingebouwde gootsteen, wastafels en meubels met ingebouwde wasbak, zuigkappen, ventilators en luchtverversers waarmee een keuken of badkamer is uitgerust;
f) van luiken, rolluiken en rolgordijnen die aan de buitenkant van het gebouw worden geplaatst;
2° iedere handeling die tot voorwerp heeft zowel de levering van wandbekleding of vloerbedekking als de plaatsing ervan in een gebouw, ongeacht of die bekleding of bedekking aan het gebouw wordt vastgehecht of eenvoudig ter plaatse op maat wordt gesneden volgens de afmetingen van de te bedekken oppervlakte;
3° ieder werk dat bestaat in het aanhechten, het plaatsen, het herstellen, het onderhouden en het reinigen van goederen bedoeld in 1° of 2° hierboven.
Wordt ook bedoeld de terbeschikkingstelling van personeel met het oog op het verrichten van een werk in onroerende staat of van een onder 1°, 2° of 3°, hierboven bedoelde handelingen.
```

### vat-royal-decree-1-art-20 p-e4821b5c166f4caa68b7df0e (context by lk-9c4e1939-a7f8-49de-b85e-c77309bf9baa)

```text
§ 3. De belastingplichtige die handelingen verricht bedoeld in § 2 vermeldt op de facturen die hij voor die handelingen uitreikt, noch het tarief, noch het bedrag van de verschuldigde belasting maar brengt er de vermelding op aan " Belasting te voldoen door de medecontractant, koninklijk besluit nr. 1, art. 20 ".
```

### walloon-site-coordination-exemptions-decree-2015-07-16-fr p-389a2403576c4c06cd5d571e (context by lk-37e35779-fbdf-458a-8bb2-cbaf419c22de)

```text
Art. 2.Travaux dispensés de programmation.
Les chantiers et les types de chantiers visés à l'article 10, alinéa 2 du décret sont dispensés de figurer dans la programmation:
1° en vertu de l'urgence: toute intervention préventive ou consécutive à des incidents portant atteinte à la sécurité des biens ou des personnes ou destinée à assurer la pérennité des services publics et des services d'urgence. Est notamment considérée comme incident nécessitant une intervention urgente: la fuite sur un réseau d'eau ou de gaz, la rupture de réseau, l'incident électrique, le risque imminent d'incident sur un câble ou une canalisation, l'effondrement de la chaussée, effondrement de berge menaçant un ouvrage, une voie de communication, un bâtiment ou portant atteinte à l'intégrité du cours d'eau;
2° en vertu d'une décision des autorités judiciaires qui n'est plus susceptible de recours. Cette dispense de programmation est applicable lorsque les délais imposés dans cette décision ne permettent pas la programmation;
3° en vertu du type de travaux ou en vertu de leur importance limitée:
a) les travaux non inscrits au plan stratégique, au budget ou au programme d'investissement des personnes reprises à l'article 8 du décret;
b) tous les travaux concernant le domaine public régional et ses dépendances ne nécessitant pas l'ouverture de celui-ci, à l'exception du renouvellement du revêtement de la voirie;
c) les travaux d'un périmètre de moins 500 m et pour autant qu'ils soient situés en dehors des zones denses, du réseau structurant ou des zones préalablement définies par le Gouvernement;
d) les travaux d'un périmètre de moins 50 m qui sont situés soit dans les zones denses, soit le réseau structurant, soit dans des zones préalablement définies par le Gouvernement;
e) les travaux sans ouverture des voies de circulation dont l'ouverture du domaine public est inférieure à 5 mètres carrés avec une longueur maximale de 5 mètres, notamment, le placement armoire, le raccordement, les poteaux,...;
f) les travaux ordinaires de curage, d'entretien et de réparation au sens de l'article 6 de la loi du 28 décembre 1967 ainsi que tous les travaux sous, sur ou au-dessus des cours d'eau non navigables ne nécessitant pas l'ouverture du domaine du gestionnaire.
```

### walloon-site-coordination-exemptions-decree-2015-07-16-fr p-4b3b0a137c1d49ce64da3cef (cited by lk-37e35779-fbdf-458a-8bb2-cbaf419c22de)

```text
Art. 3.Travaux dispensés de coordination.
Les chantiers et les types de chantiers visés à l'article 12, alinéa 2 du décret sont dispensés de coordination:
1° en vertu de l'urgence: toute intervention préventive ou consécutive à des incidents portant atteinte à la sécurité des biens ou des personnes ou destinée à assurer la pérennité des services publics et des services d'urgence. Est notamment considérée comme incident nécessitant une intervention urgente: la fuite sur un réseau d'eau ou de gaz, la rupture de réseau, l'incident électrique, le risque imminent d'incident sur un câble ou une canalisation, l'effondrement de la chaussée, l'effondrement de berge menaçant un ouvrage, une voie de communication, un bâtiment ou portant atteinte à l'intégrité du cours d'eau;
2° en vertu d'une décision des autorités judiciaires qui n'est plus susceptible de recours. Cette dispense de coordination est applicable lorsque les délais imposés dans cette décision ne permettent pas la coordination;
3° en vertu d'une mise en demeure de la Commission européenne lorsque la procédure de coordination rend impossible l'exécution des travaux dans le délai prescrit par le droit européen;
4° en vertu du type de travaux ou en vertu de leur importance limitée:
a) tous les travaux concernant le domaine public régional et ses dépendances ne nécessitant pas l'ouverture de celui-ci, à l'exception du renouvellement du revêtement de la voirie;
b) les travaux d'un périmètre de moins 500 m et pour autant qu'ils soient situés en dehors des zones denses, du réseau structurant ou des zones préalablement définies par le Gouvernement,
c) les travaux d'un périmètre de moins 50 m qui sont situés soit dans les zones denses, soit sur le réseau structurant, soit dans des zones préalablement définies par le Gouvernement;
d) les travaux sans ouverture des voies de circulation dont l'ouverture du domaine public est inférieure à 5 mètres carrés avec une longueur maximale de 5 mètres notamment: le placement d'armoire, le raccordement, les poteaux,...;
e) les travaux ordinaires de curage, d'entretien et de réparation au sens de l'article 6 de la loi du 28 décembre 1967 ainsi que tous les travaux sous, sur ou au-dessus des cours d'eau non navigables ne nécessitant pas l'ouverture du domaine du gestionnaire.
```

### walloon-site-coordination-exemptions-decree-2015-07-16-fr p-dbf1257e00c5cbac6cddcc4e (context by lk-37e35779-fbdf-458a-8bb2-cbaf419c22de)

```text
Art. 4.Travaux dispensés de l'autorisation préalable d'exécution de chantiers.
```

### walloon-road-works-decree-2009 p-347a9f9b5ef5a0062ec31dfe (context by lk-37e35779-fbdf-458a-8bb2-cbaf419c22de)

```text
Art. 11.
DRW du 28 novembre 2013, art. 12, 1°
Les personnes visées à l'article 8 envoient à la Commission, au moins annuellement, la programmation de leurs projets de chantiers, compte tenu de leurs propres obligations.
Le début des travaux ne peut avoir lieu dans un délai inférieur à six mois à partir du moment où leur programmation a été envoyée à la Commission.
La Commission est chargée, dès réception, de communiquer aux personnes visées à l'article 8 les programmations des chantiers.
DRW du 28 novembre 2013, art. 12, 2°
Pour les gestionnaires de câbles et de canalisations agissant dans le cadre d'une activité libéralisée, le délai visé à l'alinéa 2 peut être réduit à 4 mois. La décision quant à la demande de réduction est prise par la Commission dans un règlement. Ce règlement est approuvé par le Gouvernement et publié au Moniteur belge.
DRW du 28 novembre 2013, art. 12, 3°
La Commission définit, dans un règlement, la forme et le contenu de la programmation. Ce règlement est approuvé par le Gouvernement et publié au Moniteur belge (modifié par décret du 28 novembre 2013) .
Chapitre III
La coordination des chantiers
Section première
Généralités
```

### walloon-road-works-decree-2009 p-d6df060ba18508a8d30f718b (cited by lk-37e35779-fbdf-458a-8bb2-cbaf419c22de)

```text
Art. 12.
Les personnes (...) visées à l'article 8, coordonnent leur chantier en déterminant en commun notamment l'ordre d'exécution des travaux, l'ouverture et la fermeture du chantier.
La Commission établit, dans un règlement,la liste des chantiers et type de chantiers qui sont dispensés de coordination en raison notamment du type de travaux, de l'urgence, d'une décision des autorités judiciaires qui n'est plus susceptible de recours, d'une mise en demeure de la Commission européenne lorsque la procédure de coordination rend impossible l'exécution des travaux dans le délai prescrit par le droit européen ou de leur importance limitée. Ce règlement est approuvé par le Gouvernement et publié au Moniteur belge.
(modifié par décret du 28 novembre 2013)
```

### walloon-road-works-decree-2009 p-a307539ce35a4e4b0c004494 (context by lk-37e35779-fbdf-458a-8bb2-cbaf419c22de)

```text
Art. 13.
```

### walloon-road-works-decree-2009 p-40e96fd45bc9b0f656a38d99 (context by lk-37e35779-fbdf-458a-8bb2-cbaf419c22de)

```text
Art. 51.
Le présent décret n'est pas applicable aux notifications de voirie, aux déclarations préalables de travaux, aux demandes d'autorisation ou de permissions de voirie, introduites avant l'entrée en vigueur du présent décret en exécution de:
DRW du 22 juillet 2010, art. 128, 2°
1° (...- décret du 28 novembre 2013)
2° des articles 12 et 14 de la loi du 28 décembre 1967 relative aux coins d'eau non navigables;
3° l'article 1er, alinéas 4 et 5, de la loi du 17 janvier 1938 réglant l'usage par les autorités publiques, associations et communes et concessionnaires de services publics ou d'utilité publique, des domaines publics de l'État, des provinces et des communes, pour l'établissement et l'entretien de canalisations et notamment des canalisations d'eau et de gaz;
4° l'article 19 du décret du 12 avril 2001 relatif à l'organisation du marché régional de l'électricité;
5° l'article 19 du décret du 19 décembre 2002 relatif à l'organisation du marché régional du gaz.
Cet article entrera en vigueur le 1er décembre 2017 (voyez l'article 52, al. 3 ).
```

### walloon-road-works-decree-2009 p-141e0df94b7c6c6b0fa4d4c0 (cited by lk-37e35779-fbdf-458a-8bb2-cbaf419c22de)

```text
Art. 52.
Les articles 1er, 8, 9, 26, 27, 28, 43 et 44 entrent en vigueur le 1er janvier 2017.
Les articles 10 et 11 du décret entrent en vigueur le 1er juin 2017.
Les articles 12 à 25, 29 à 42, 45 à 49, 2° et 50 à 51 entrent en vigueurle 1er avril 2018 (Décrets du 21 décembre 2016 et 30 novembre 2017)
Promulguons le présent décret, ordonnons qu'il soit publié au Moniteur belge .
Namur, le 30 avril 2009.
Le Ministre-Président,
R. DEMOTTE
Le Ministre du Logement, des Transports et du Développement territorial,
A. ANTOINE
Le Ministre du Budget, des Finances et de l'Équipement,
M. DAERDEN
Le Ministre des Affaires intérieures et de la Fonction publique,
Ph. COURARD
Le Ministre de l'Économie, de l'Emploi, du Commerce extérieur et du Patrimoine,
J.-C. MARCOURT
La Ministre de la Recherche, des Technologies nouvelles et des Relations extérieures,
Mme M.-D. SIMONET
Le Ministre de la Formation,
M. TARABELLA
```

### walloon-road-works-decree-2009 p-0620ab8c13c49fc2b51e1d28 (context by lk-37e35779-fbdf-458a-8bb2-cbaf419c22de)

```text
Le Ministre de la Santé, de l'Action sociale et de l'Égalité des Chances,
D. DONFUT
Le Ministre de l'Agriculture, de la Ruralité, de l'Environnement et du Tourisme,
B. LUTGEN
Conseil d’Etat
M.B. du 18/06/2009, p. 42597
(Numac : 2009202577)
En vigueur du 01/01/2021 au ...
Du 01/01/2021 au ...
Du 09/07/2018 au 31/12/2020
Du 01/07/2018 au 08/07/2018
Du 08/12/2017 au 30/06/2018
Du 20/11/2017 au 07/12/2017
Du 01/01/2017 au 19/11/2017
Informations utiles
Ce décret a été modifié par:
- le décret-programme du 22 juillet 2010
- le décret du 16 juin 2011
- le décret du 18 juillet 2012
- le décret du 19 décembre 2012
```

### walloon-site-coordination-exemptions-decree-2015-07-16-fr p-57522cf34ed07404e7695a62 (context by lk-37e35779-fbdf-458a-8bb2-cbaf419c22de)

```text
§2. Les chantiers suivants font cependant l'objet d'une information auprès du gestionnaire au plus tard cinq jours avant le début des travaux:
1° en vertu de leur importance limitée: les travaux sans ouverture des voies de circulation dont l'ouverture du domaine public est inférieure à 5 mètres carrés avec une longueur maximale de 5 mètres notamment: placement armoire, raccordement, poteaux...;
2° en vertu du type de travaux:
a) tous les travaux concernant le domaine public régional et ses dépendances ne nécessitant pas l'ouverture de celui-ci, à l'exception du renouvellement du revêtement de la voirie,
b) les travaux ordinaires de curage, d'entretien et de réparation au sens de l'article 6 de la loi du 28 décembre 1967 ainsi que tous les travaux sous, sur ou au-dessus des cours d'eau non navigables ne nécessitant pas l'ouverture du domaine du gestionnaire.
```

### walloon-site-coordination-exemptions-decree-2015-07-16-fr p-ab54ff10f9ee5baae002281b (cited by lk-37e35779-fbdf-458a-8bb2-cbaf419c22de)

```text
Art. 5.Personnes dispensées mais considérées comme bénéficiaires d'autorisation.
Les personnes dispensées à l'article 4 sont néanmoins considérées comme bénéficiaires d'autorisation pour l'application des articles 29, 32, 34, 35, 36 37, 39, 38, 40, 41, et 42, du décret.
Vu et annexé à l'arrêté du Gouvernement wallon du 16 juillet 2015 approuvant le règlement technique de la Commission de coordination des chantiers du 20 mars 2015 relatif aux dispenses prévues aux articles 10, 12 et 19 du décret du 30 avril 2009 relatif à l'information, la coordination et l'organisation des chantiers sous, sur et au-dessus des voiries ou des cours d'eau.
Namur, le 16 juillet 2015.
Le Ministre-Président,
P. MAGNETTE Le Ministre des Pouvoirs locaux, de la Ville, du Logement et de l'Énergie, P. FURLAN
Conseil d’Etat
Lien
M.B. du 02/09/2015, p. 55941
(Numac : 2015203920)
En vigueur du 12/09/2015 au ...
Du 12/09/2015 au ...
Thème(s)
Mon compte
Nom d'utilisateur
Mot de passe
Nom d'utilisateur et/ou mot de passe invalide
Mot de passe oublié ?
Inscrivez-vous dès maintenant !
```

### walloon-site-coordination-exemptions-decree-2015-07-16-fr p-0f100c1f45734f48fc8b2d6b (context by lk-37e35779-fbdf-458a-8bb2-cbaf419c22de)

```text
Accès rapides
Gallilex
```

### wellbeing-at-work-code-2017 p-fcee25a180b50f854934d73e (context by lk-9f7af976-41e0-4eb4-ab1f-06b866938182)

```text
Art. VII.1-56. De werkgever houdt een naamlijst bij van de werknemers die onderworpen zijn aan verplichte inentingen of tuberculinetests.
De naamlijst en de oproepingen tot inenting worden opgesteld overeenkomstig de bepalingen van de artikelen I.4-5, I.4-7 en I.4-8.
```

### wellbeing-at-work-code-2017 p-5bc3fcecfdb1cde27a2d1379 (cited by lk-9f7af976-41e0-4eb4-ab1f-06b866938182)

```text
Art. VII.1-57.[1 Telkens als een werknemer aan een inenting, hernieuwde inenting of tuberculinetest moet worden onderworpen, bezorgt de werkgever hem een formulier "Verzoek om inenting of tuberculinetest" met de nodige instructies voor de arts-inenter. Wenst de werknemer zich voor die handelingen te wenden tot een arts van zijn keuze liever dan tot de preventieadviseur-arbeidsarts van de onderneming, dan voegt de werkgever bij dat verzoek een formulier "Bewijs van inenting en tuberculinetest". Hij gebruikt hiertoe de modellen die op de website van de FOD Werkgelegenheid ter beschikking worden gesteld. Vervolgens bezorgt de werknemer ze aan de arts-inenter van zijn keuze.]1
----------
(1)<KB 2024-05-12/20, art. 121, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-69e9b2cb1999c7f1260ef6d6 (cited by lk-9f7af976-41e0-4eb4-ab1f-06b866938182)

```text
Art. VII.1-58. De keuzemogelijkheid bedoeld in artikel VII.1-57 is evenwel afhankelijk van de voorwaarde dat de andere arts zich volkomen richt naar de in dit hoofdstuk opgelegde verplichtingen en formaliteiten.
Wanneer de werknemers van deze mogelijkheid gebruik maken, moeten zij zelf de kosten van bovengenoemde handelingen dragen en mag de tijd die zij er gedurende de werktijd aan besteden, worden afgetrokken van hun effectieve werkuren en moet die geenszins worden bezoldigd of vergoed.
```

### wellbeing-at-work-code-2017 p-46ea56786f99c24dd80e85a9 (context by lk-9f7af976-41e0-4eb4-ab1f-06b866938182)

```text
Art. VII.1-59. Vooraleer zij de inentingen of testen verrichten, moeten de artsen-inenters:
1� de betrokken werknemers vragen of zij onlangs geen inenting hebben ondergaan en, zo ja, hen om een geneeskundige verklaring verzoeken waarin de aard en de datum van die inenting is vermeld;
2� zich ervan vergewissen of er geen contra-indicaties zijn.
```

### wellbeing-codex-simplification-royal-decree-2024-05-12 p-a0a575e8a5f6c20f5c27d089 (context by lk-9f7af976-41e0-4eb4-ab1f-06b866938182)

```text
Art. 120. In artikel VII.1-55 van dezelfde codex worden de woorden "opgesteld overeenkomstig bijlage VII.1-5 en ondertekend door een arts" vervangen door de woorden "zoals bedoeld in artikel VII.1-63".
```

### wellbeing-codex-simplification-royal-decree-2024-05-12 p-8fe3f8b7fa0f00e323e1c996 (cited by lk-9f7af976-41e0-4eb4-ab1f-06b866938182)

```text
Art. 121. Artikel VII.1-57 van dezelfde codex wordt vervangen als volgt:
"Art. VII.1-57. Telkens als een werknemer aan een inenting, hernieuwde inenting of tuberculinetest moet worden onderworpen, bezorgt de werkgever hem een formulier "Verzoek om inenting of tuberculinetest" met de nodige instructies voor de arts-inenter. Wenst de werknemer zich voor die handelingen te wenden tot een arts van zijn keuze liever dan tot de preventieadviseur-arbeidsarts van de onderneming, dan voegt de werkgever bij dat verzoek een formulier "Bewijs van inenting en tuberculinetest". Hij gebruikt hiertoe de modellen die op de website van de FOD Werkgelegenheid ter beschikking worden gesteld. Vervolgens bezorgt de werknemer ze aan de arts-inenter van zijn keuze.".
```

### wellbeing-codex-simplification-royal-decree-2024-05-12 p-59e233187030934595647d77 (context by lk-9f7af976-41e0-4eb4-ab1f-06b866938182)

```text
Art. 122. In artikel VII.1-62 van dezelfde codex wordt het eerste lid vervangen als volgt:
"Zodra hij de gevraagde handelingen heeft verricht, bezorgt de door de werknemer gekozen arts-inenter die niet de preventieadviseur-arbeidsarts is het "Bewijs van inenting en tuberculinetest" aan de preventieadviseur-arbeidsarts, op een manier die de vertrouwelijkheid van de medische en persoonsgegevens waarborgt.".
```

### wellbeing-codex-simplification-royal-decree-2024-05-12 p-9aebf9c2a9e70f7d959465fa (context by lk-9f7af976-41e0-4eb4-ab1f-06b866938182, lk-c7abb21f-7150-4695-b9fb-c9532d36c318)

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
Dossiernummer : 2024051220
Naar boven
Naar boven
```

### wellbeing-codex-simplification-royal-decree-2024-05-12 p-8998b17a9ba5eba30a82f93c (cited by lk-9f7af976-41e0-4eb4-ab1f-06b866938182, lk-c7abb21f-7150-4695-b9fb-c9532d36c318)

```text
Titel
2024202318
12 MEI 2024. - Koninklijk besluit tot administratieve vereenvoudiging en actualisering van diverse bepalingen van de codex over het welzijn op het werk
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 10 juni 2024
Nummer: 2024202318
bladzijde: 71767
Dossiernummer: 2024-05-12/20
Inwerkingtreding : 20 juni 2024
Deze tekst heeft de volgende teksten gewijzigd:
1992013276 2010012163 2017A10461
```

### wellbeing-codex-simplification-royal-decree-2024-05-12 p-68ccb5f905bf4e4148011a54 (context by lk-9f7af976-41e0-4eb4-ab1f-06b866938182, lk-c7abb21f-7150-4695-b9fb-c9532d36c318)

```text
Inhoudstafel
```

### wellbeing-codex-simplification-royal-decree-2024-05-12 p-a79fe9184cbfc119db562bad (context by lk-c7abb21f-7150-4695-b9fb-c9532d36c318)

```text
Art. 13. In artikel I.3-60 van dezelfde codex worden de volgende wijzigingen aangebracht:
1° het tweede lid wordt vervangen als volgt:
"De aanvragen om opgenomen te worden in deze lijst, evenals de erbij horende stukken, worden ingediend bij de algemene directie HUA aan de hand van het formulier dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld.";
2° er wordt een derde lid ingevoegd, luidende:
"Door het indienen van de aanvraag gaat de instelling de verbintenis aan om de voorwaarden bedoeld in artikel I.3-59 na te leven.".
```

### wellbeing-codex-simplification-royal-decree-2024-05-12 p-1d1763f37f7b884e9b264f87 (cited by lk-c7abb21f-7150-4695-b9fb-c9532d36c318)

```text
Art. 14. Artikel I.3-62 van dezelfde codex wordt vervangen als volgt:
"Art. I.3-62. Wanneer geen vertrouwenspersoon werd aangeduid binnen de onderneming of de instelling, oefent de preventieadviseur belast met de leiding van de interne dienst de bij artikel I.3-11 bedoelde informatieopdrachten van de vertrouwenspersoon uit, zonder dat de uitoefening van deze opdracht het voorafgaand akkoord vereist van alle leden van de vakbondsafvaardiging, of bij ontstentenis, alle werknemers, en zonder dat dit het volgen van de opleiding bedoeld in artikel I.3-58 vereist.
Het eerste lid is niet van toepassing in de ondernemingen met minder dan 20 werknemers waar de functie van preventieadviseur wordt uitgeoefend door de werkgever of ingeval de betrokkene zelf of alle leden van de vakbondsafvaardiging, of bij ontstentenis, alle werknemers, niet akkoord gaan.".
```

### wellbeing-codex-simplification-royal-decree-2024-05-12 p-01442ca29e77657470f5e7f0 (context by lk-c7abb21f-7150-4695-b9fb-c9532d36c318)

```text
Art. 15. In artikel I.4-1, § 2, 1° en 2° van dezelfde codex worden de woorden "de veiligheid en gezondheid" telkens vervangen door de woorden "het welzijn".
```

### wellbeing-at-work-code-2017 p-dbd901170bab64007c05aeb9 (context by lk-c7abb21f-7150-4695-b9fb-c9532d36c318)

```text
Art. I.3-61.De algemene directie HUA gaat na of de aanvraag volledig is en zendt ze vervolgens voor onderzoek, verslag en advies naar de algemene directie TWW.
De instellingen over wie de algemene directie TWW een gunstig advies heeft gegeven met betrekking tot hun aanvraag, worden door de algemene directie HUA opgenomen in de lijst bedoeld in artikel I.3-60, die wordt gepubliceerd door de [1 FOD Werkgelegenheid]1.
Indien, na controle door de algemene directie TWW, en nadat de instelling werd gehoord, blijkt dat deze niet meer voldoet aan de voorwaarden bedoeld in artikel I.3-59 schrapt de algemene directie HUA de betrokken instelling van de lijst bedoeld in artikel I.3-60.
----------
(1)<KB 2024-05-12/20, art. 1, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-acca2cf99fb93fa57f759c1e (cited by lk-c7abb21f-7150-4695-b9fb-c9532d36c318)

```text
Art. I.3-62.[1 Wanneer geen vertrouwenspersoon werd aangeduid binnen de onderneming of de instelling, oefent de preventieadviseur belast met de leiding van de interne dienst de bij artikel I.3-11 bedoelde informatieopdrachten van de vertrouwenspersoon uit, zonder dat de uitoefening van deze opdracht het voorafgaand akkoord vereist van alle leden van de vakbondsafvaardiging, of bij ontstentenis, alle werknemers, en zonder dat dit het volgen van de opleiding bedoeld in artikel I.3-58 vereist.
Het eerste lid is niet van toepassing in de ondernemingen met minder dan 20 werknemers waar de functie van preventieadviseur wordt uitgeoefend door de werkgever of ingeval de betrokkene zelf of alle leden van de vakbondsafvaardiging, of bij ontstentenis, alle werknemers, niet akkoord gaan.]1
----------
(1)<KB 2024-05-12/20, art. 14, 029; Inwerkingtreding : 20-06-2024>
Afdeling 3. - Overleg - Uitwisseling van informatie
```

### wellbeing-at-work-code-2017 p-9e7e42fc674cb5de7ebdb21e (context by lk-c7abb21f-7150-4695-b9fb-c9532d36c318)

```text
Art. I.3-63. De preventieadviseur psychosociale aspecten en de vertrouwenspersoon plegen regelmatig overleg.
Ze hebben het recht en de verplichting alle contacten tussen hen die nodig zijn voor het vervullen van hun opdrachten te onderhouden, inzonderheid door het uitwisselen van de pertinente informatie betreffende hun psychosociale interventies.
```

### work-rules-act-1965 p-b849f16b65bd55ee87954a50 (context by lk-35b121b4-28a4-4735-8f67-c25f279fa0ba, lk-429928d6-6cc8-4a85-93ea-a513fdabc641)

```text
Art. 5. Afzonderlijke arbeidsreglementen mogen worden opgemaakt voor de verschillende categorieën van werknemers en voor de verschillende afdelingen van de inrichting.
Afdeling 2. _ Inhoud.
```

### work-rules-act-1965 p-7d86ce5d023ec0adfa04ea80 (cited by lk-35b121b4-28a4-4735-8f67-c25f279fa0ba, lk-429928d6-6cc8-4a85-93ea-a513fdabc641)

```text
Art. 6.(§ 1.) Het arbeidsreglement moet vermelden: <W 2002-12-18/55, art. 4, 015; Inwerkingtreding : 01-07-2003>
1° [8 hetzij de aanvang en het einde van de gewone arbeidsdag, het tijdstip en de duur van de rusttijden en de dagen van regelmatige onderbreking van de arbeid, hetzij het kader van de gewone arbeidstijd bestaande uit de volgende elementen:
a) de dagen van de week waarop arbeidsprestaties kunnen worden vastgesteld;
b) het dagelijks tijdvak waarbinnen arbeidsprestaties kunnen worden vastgesteld;
c) de minimale en maximale dagelijkse arbeidsduur;
d) de normale en de maximale wekelijkse arbeidsduur.]8
Wanneer in opeenvolgende ploegen wordt gewerkt, worden die vermeldingen voor elke ploeg afzonderlijk opgenomen. Het ogenblik en de wijze waarop de ploegen elkaar afwisselen worden bovendien aangegeven.
[1 Voor de deeltijdse werknemers tewerkgesteld in het kader van een variabel werkrooster, in de zin van artikel 11bis, derde lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, worden vermeld :
a) het dagelijks tijdvak waarbinnen arbeidsprestaties kunnen worden vastgesteld;
b) de dagen van de week waarop arbeidsprestaties kunnen worden vastgesteld;
c) de minimale en maximale dagelijkse arbeidsduur; wanneer ook de deeltijdse arbeidsregeling variabel is, wordt bovendien de minimale en maximale wekelijkse arbeidsduur vermeld;
d) de wijze waarop en de termijn waarbinnen de deeltijdse werknemers door middel van een bericht in kennis worden gesteld van hun werkroosters. Dit bericht bepaalt de individuele werkroosters en moet schriftelijk worden vastgesteld en gedateerd door de werkgever, zijn lasthebbers of aangestelden; het moet ten minste [5 zeven werkdagen]5 vooraf op een betrouwbare, geschikte en toegankelijke wijze ter kennis worden gebracht van de deeltijdse werknemers. De termijn van [5 zeven werkdagen]5 kan worden gewijzigd door een bij koninklijk besluit algemeen verbindend verklaarde collectieve arbeidsovereenkomst, zonder evenwel korter te mogen zijn dan [5 drie werkdagen]5.]1
(In geval van toepassing van de bij artikel 20bis van de arbeidswet van 16 maart 1971 bedoelde afwijking, moet het daarenboven melding maken van :
a) de gemiddelde wekelijkse arbeidsduur en het aantal arbeidsuren dat over (een referteperiode) moet worden gepresteerd; <W 1994-12-21/31, art. 80, 008; Inwerkingtreding : 02-01-1995>
b) het begin en het einde van de periode waarbinnen de wekelijkse arbeidstijd gemiddeld moet worden nageleefd;
c) de aanvang en het einde van de arbeidsdag, het tijdstip en de duur van de rusttijden van de uurregelingen die als alternatief gelden voor die bepaald in het eerste lid.) <W 1985-01-22/30, art. 86, 003>
Wat de ondergrondse werken in de mijnen, graverijen en groeven betreft, wordt de vermelding van de aanvang en van de gewone arbeidsdag vervangen door de vermelding van de uren waarop het afdalen en het opstijgen van elke ploeg een aanvang respectievelijk een einde neemt.
Met betrekking tot de werknemers die in de lokalen van de onderneming slechts aanwezig zijn om er grondstoffen en alle andere voorwerpen of documenten betreffende hun arbeid te nemen of om er de opbrengst van hun arbeid of enig ander document dienaangaande te brengen wordt de vermelding van de aanvang en van het einde van de gewone arbeidsdag vervangen door de vermelding van dag en uur waarop de lokalen toegankelijk zijn;
(Met betrekking tot de werknemers tewerkgesteld in een overheidsdienst die niet onder de toepassing valt van Hoofdstuk III, afdelingen 1 en 2, van de arbeidswet van 16 maart 1971 : de in voorkomend geval geldende variabele uurroosters met vermelding van de vastgestelde grenzen in dit verband en met verwijzing naar de betrokken teksten.) <W 2002-12-18/55, art. 4, 015; Inwerkingtreding : 01-07-2003>
2° de wijzen van meting van en controle op de arbeid met het oog op het bepalen van het loon;
```

### work-rules-act-1965 p-b02ac756b6b83d0db22bbfa4 (context by lk-35b121b4-28a4-4735-8f67-c25f279fa0ba, lk-429928d6-6cc8-4a85-93ea-a513fdabc641)

```text
3° de wijze, het tijdstip en de plaats van betaling van het loon;
4° a) [2 de procedure, met inbegrip van de formele vereisten en de opzegtermijnen, die de werkgever en de werknemer in acht moeten nemen indien de arbeidsrelatie wordt beëindigd alsook de termijn waarbinnen tegen ontslag in beroep kan worden gegaan of de verwijzing naar de wettelijke of reglementaire bepalingen die deze punten regelen;]2
b) de dringende redenen die de verbreking van de overeenkomst door de ene of de andere partij zonder opzegging rechtvaardigen, onder voorbehoud van de beoordelingsbevoegdheid van de rechtbanken;) <W 2000-08-12/62, art. 197, 013; Inwerkingtreding : 10-09-2000>
5° de rechten en plichten van het toezichthoudend personeel;
6° de straffen, het bedrag en de bestemming van de geldboeten en de tekortkomingen die zij bestraffen;
7° het beroep dat openstaat voor de werknemers die een klacht in te dienen of een opmerking te maken hebben in verband met de hun betekende straffen of die deze laatste betwisten;
8° de plaats waar de persoon te bereiken is, die overeenkomstig het Algemeen Reglement voor de arbeidsbescherming is aangewezen om de eerste hulp te verlenen;
9° de plaats waar de bij hetzelfde reglement vereiste verbandkist zich bevindt;
10° (a) de duur van de jaarlijkse vakantie evenals de nadere regelen voor toekenning van deze vakantie of de verwijzing naar de wettelijke bepalingen terzake;
b) de data van de jaarlijkse collectieve vakantie;) <W 2000-08-12/62, art. 198, 013; Inwerkingtreding : 10-09-2000>
[6 c) de door de werknemer na te leven formaliteiten wanneer een arbeidsongeschiktheid wegens ziekte of ongeval zich voordoet tijdens een periode van jaarlijkse vakantie, die worden bepaald in artikel 31/2 van de 3 juli 1978 betreffende de arbeidsovereenkomsten;"]6
11° de namen van de leden van de ondernemingsraad;
12° de namen van de leden van het comité voor veiligheid, gezondheid en verfraaiing van de werkplaatsen;
13° de namen van de leden van de syndicale afvaardiging;
14° de namen van de geneesheren, aangewezen buiten degenen die behoren tot een medische, farmaceutische of verplegingsdienst, tot wie de door een arbeidsongeval getroffene zich kan wenden, wanneer deze zijn verblijfplaats heeft buiten de streek waar de medische, farmaceutische en verplegingsdienst of de als vast erkende dokter gevestigd is;
15° het adres van de inspectiediensten waar kunnen worden bereikt de ambtenaren en beambten, belast met het toezicht op de toepassing van de wettelijke en reglementaire bepalingen in verband met de bescherming van de werknemers.
(16° [3 de vermelding van de collectieve arbeidsovereenkomsten en/of collectieve akkoorden gesloten in de onderneming en die van toepassing zijn op de werkomstandigheden en, wat betreft de collectieve arbeidsovereenkomsten die buiten de onderneming zijn gesloten, de vermelding van het bevoegde paritair orgaan waarin deze zijn gesloten;]3
(17° de identiteit van de verlener van een elektronische archiveringsdienst verantwoordelijk, bij toepassing van Titel III van de wet van 3 juni 2007 houdende diverse arbeidsbepalingen, voor de opslag van door middel van een elektronische handtekening aangegane arbeidsovereenkomsten en de elektronisch verstuurde en opgeslagen documenten in het kader van de individuele arbeidsrelatie tussen werkgever en werknemer evenals de wijze waarop de toegang van de werknemer tot deze elektronisch bij de dienstverlener opgeslagen documenten wordt gewaarborgd, ook na de beëindiging van de arbeidsrelatie;) <W 2007-06-03/81, art. 24, 020; Inwerkingtreding : 02-08-2007>
[4 18° het door de werkgever geboden recht op opleiding of de verwijzing naar de wettelijke of reglementaire bepalingen of collectieve arbeidsovereenkomsten die dit regelen;
19° de sociale zekerheidsinstelling die de sociale bijdragen in het kader van de arbeidsrelatie ontvangt;]4
```

### work-rules-act-1965 p-48a6757a7bf9ea857c74271e (cited by lk-35b121b4-28a4-4735-8f67-c25f279fa0ba, lk-429928d6-6cc8-4a85-93ea-a513fdabc641)

```text
[7 20° de procedure voor het onderhouden van contact met arbeidsongeschikte werknemers bedoeld in artikel I.4-71/2 van de codex over het welzijn op het werk.]7
(§ 2. Met betrekking tot de werknemers tewerkgesteld in een overheidsdienst kan, voor de toepassing van § 1, in voorkomend geval verwezen worden naar de teksten die van toepassing zijn.) <W 2002-12-18/55, art. 4, 015; Inwerkingtreding : 01-07-2003>
----------
(1)<W 2017-03-05/03, art. 56, 025; Inwerkingtreding : 01-10-2017>
(2)<W 2022-10-07/09, art. 13, 028; Inwerkingtreding : 10-11-2022>
(3)<W 2022-10-07/09, art. 14, 028; Inwerkingtreding : 10-11-2022>
(4)<W 2022-10-07/09, art. 15, 028; Inwerkingtreding : 10-11-2022>
(5)<W 2022-10-03/06, art. 2, 029; Inwerkingtreding : 20-11-2022>
(6)<W 2023-07-17/08, art. 3, 030; Inwerkingtreding : 01-01-2024>
(7)<W 2025-12-19/20, art. 31, 031; Inwerkingtreding : 01-01-2026>
(8)<W 2026-05-18/10, art. 2, 032; Inwerkingtreding : 01-06-2026>
```

### work-rules-act-1965 p-53e118b1a4f71c40a5cc9329 (context by lk-35b121b4-28a4-4735-8f67-c25f279fa0ba, lk-429928d6-6cc8-4a85-93ea-a513fdabc641)

```text
Art. 6/1. [1 § 1. In geval van toepassing van een glijdend rooster overeenkomstig artikel 20ter van de arbeidswet van 16 maart 1971, moet het arbeidsreglement daarenboven het volgende vermelden :
a) het begin en het einde van de stamtijd en de glijtijd en de duur van de rustpauzes;
b) de maximale dagelijkse en wekelijkse arbeidsduur;
c) de gemiddelde dagelijkse arbeidsduur;
d) het begin en het einde van de periode waarbinnen de wekelijkse arbeidsduur gemiddeld moet worden nageleefd;
e) de nadere regels en voorwaarden van recuperatie tijdens de referteperiode van de uren die meer of minder werden gepresteerd dan de gemiddelde wekelijkse arbeidsduur;
f) de specifieke sancties in geval van niet-naleving door de werknemer van de regels die van toepassing zijn op het glijdend uurrooster.
§ 2. De vermeldingen in het arbeidsreglement moeten worden aangevuld door een bijlage bij het arbeidsreglement die het geheel van regels herneemt die van toepassing zijn op het glijdend uurrooster. Deze bijlage maakt integraal deel uit van het arbeidsreglement.
§ 3. In afwijking van de artikelen 11 en 12 worden de bepalingen van de collectieve arbeidsovereenkomst, gesloten op het niveau van de onderneming krachtens artikel 20ter van de arbeidswet van 16 maart 1971, die het arbeidsreglement wijzigen, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg, op voorwaarde dat alle vermeldingen bepaald bij § 1 hierin opgenomen zijn.]1
----------
(1)<Ingevoegd bij W 2017-03-05/03, art. 74, 025; Inwerkingtreding : 01-02-2017>
```

### labour-act-2026-05-18 p-14ab15153e444c56e1c751bc (context by lk-35b121b4-28a4-4735-8f67-c25f279fa0ba)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
HOOFDSTUK 2. - Individuele arbeidsbetrekkingen
Afdeling 1. - Versoepelingen op het vlak van de arbeidsreglementen
Onderafdeling 1. - Versoepeling van de verplichte vermelding van de uurroosters in het arbeidsreglement
```

### labour-act-2026-05-18 p-d7136951964ac595320683ee (cited by lk-35b121b4-28a4-4735-8f67-c25f279fa0ba)

```text
Art. 2. In artikel 6, § 1, 1°, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen, laatstelijk gewijzigd bij de wet van 3 oktober 2022, wordt het eerste lid vervangen als volgt:
"hetzij de aanvang en het einde van de gewone arbeidsdag, het tijdstip en de duur van de rusttijden en de dagen van regelmatige onderbreking van de arbeid, hetzij het kader van de gewone arbeidstijd bestaande uit de volgende elementen:
a) de dagen van de week waarop arbeidsprestaties kunnen worden vastgesteld;
b) het dagelijks tijdvak waarbinnen arbeidsprestaties kunnen worden vastgesteld;
c) de minimale en maximale dagelijkse arbeidsduur;
d) de normale en de maximale wekelijkse arbeidsduur."
Onderafdeling 2. - Invoering van de uurroosters in het arbeidsreglement
```

### labour-act-2026-05-18 p-1b288f306174d95be2235327 (context by lk-35b121b4-28a4-4735-8f67-c25f279fa0ba)

```text
Art. 3. In dezelfde wet wordt artikel 11, negende lid, aangevuld met de volgende zinnen:
"Wanneer het ontwerp van wijziging van het bestaand arbeidsreglement betrekking heeft op een uitbreiding van het vastgestelde kader van de gewone arbeidstijd, als bedoeld in artikel 6, § 1, 1°, eerste lid, of op de invoering van een uurrooster dat zich buiten dit kader situeert, is zijn beslissing evenwel geldig wanneer zij de stemmen van minstens alle aanwezige vertegenwoordigers van één representatieve werkgeversorganisatie en van minstens alle aanwezige vertegenwoordigers van één representatieve werknemersorganisatie heeft bekomen. Als in het bestaand arbeidsreglement geen kader van de gewone arbeidstijd, als bedoeld in artikel 6, § 1, 1°, eerste lid, is vastgesteld en het ontwerp van wijziging van dit arbeidsreglement betrekking heeft op de invoering van een uurrooster, is zijn beslissing eveneens geldig wanneer zij de stemmen van minstens alle aanwezige vertegenwoordigers van één representatieve werkgeversorganisatie en van minstens alle aanwezige vertegenwoordigers van één representatieve werknemersorganisatie heeft bekomen.".
```

### labour-act-2026-05-18 p-ddac4ba095c1cfb9a5c6b7ed (context by lk-35b121b4-28a4-4735-8f67-c25f279fa0ba)

```text
Art. 26. In artikel 8 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, vervangen bij de wet van 30 augustus 2016, worden de volgende wijzigingen aangebracht:
a) in paragraaf 2 wordt het eerste lid opgeheven;
b) in paragraaf 2, derde lid, worden de woorden "de vorige twee leden" vervangen door de woorden "het eerste lid";
c) in paragraaf 3, tweede lid, wordt de bepaling onder 1° opgeheven.
Afdeling 7. - Inwerkingtreding
```

### labour-act-2026-05-18 p-c7941fd8be18b89d8707f501 (cited by lk-35b121b4-28a4-4735-8f67-c25f279fa0ba)

```text
Art. 27. De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026.
In afwijking van het vorige lid, heeft artikel 6 uitwerking met ingang van 1 maart 2026.
HOOFDSTUK 3. - Collectieve arbeidsbetrekkingen
```

### labour-act-2026-05-18 p-478bf5d4b733f9310fa538a1 (context by lk-35b121b4-28a4-4735-8f67-c25f279fa0ba)

```text
Art. 28. In artikel 8, § 1 van de wet van 21 december 2007 betreffende de uitvoering van het interprofessioneel akkoord 2007-2008 wordt de volgende aanpassing aangebracht:
Aan het einde van de eerste paragraaf worden de volgende woorden toegevoegd: "via een digitale applicatie die de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg daartoe ter beschikking stelt op zijn website".
```

### working-time-part-time-overtime-royal-decree-1990-06-25 p-d5dec1c1a1e79aea9adc670b (cited by lk-429928d6-6cc8-4a85-93ea-a513fdabc641)

```text
Artikel 1. Dit besluit is van toepassing :
- op de deeltijds tewerkgestelde werknemers die onderworpen zijn aan de bepalingen van hoofdstuk III, afdeling 2 van de arbeidswet van 16 maart 1971
- en op hun werkgever.
(Het is niet van toepassing op de prestaties van de deeltijdse werknemers die uitgevoerd worden in toepassing van een collectieve arbeidsovereenkomst, gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, die de veranderingen van werkroosters of de overschrijdingen van werkroosters regelen.) <KB 1990-10-12/33, art. 1, 002; Inwerkingtreding : 1990-06-30>
```

### working-time-part-time-overtime-royal-decree-1990-06-25 p-86d8fa8137d231659fc693a7 (cited by lk-429928d6-6cc8-4a85-93ea-a513fdabc641)

```text
Art. 2.§ 1. Voor de toepassing van dit besluit wordt verstaan onder :
- vast werkrooster : het werkrooster dat vermeld wordt in de arbeidsovereenkomst van de deeltijdse werknemer; het vast werkrooster kan gespreid worden over een week of over een langere cyclus in de zin van artikel 158 van de programmawet van 22 december 1989, op voorwaarde dat het in een vaste orde terugkomt;
- variabel werkrooster : het werkrooster dat [1 volgens de regels die in het arbeidsreglement zijn bepaald]1 door de werkgever wordt vastgesteld overeenkomstig de modaliteiten vastgesteld door artikel 159 van de programmawet van 22 december 1989.
Wordt gelijkgesteld met een vast werkrooster, de regeling waarbij de werknemer een keer per jaar tijdelijk van een vast werkrooster, dat gespreid wordt over een week, overstapt op een ander vast werkrooster, dat eveneens over een week wordt gespreid, zoals vastgesteld in de individuele arbeidsovereenkomst of op ondernemingsvlak.
§ 2. Voor de toepassing van dit besluit wordt verstaan onder bijkomende prestaties :
- wanneer er een vast werkrooster wordt toegepast : elke prestatie die buiten het werkrooster wordt verricht;
- wanneer een variabel werkrooster wordt toegepast : elke prestatie die verricht wordt :
- buiten het werkrooster dat door de werkgever wordt vastgesteld overeenkomstig de modaliteiten vastgesteld door artikel 159 van de programmawet van 22 december 1989;
- in het kader van een werkrooster dat door de werkgever wordt vastgesteld overeenkomstig de modaliteiten vastgesteld door artikel 159 van dezelfde wet, maar boven de gemiddelde wekelijkse arbeidsduur, die in de individuele arbeidsovereenkomst werd vastgesteld en gerespecteerd moet worden overeenkomstig artikel 11bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
----------
(1)<KB 2017-03-23/16, art. 1, 003; Inwerkingtreding : 01-10-2017>
```

### working-time-part-time-overtime-royal-decree-1990-06-25 p-6bb8e7ab4462cbbb106c9737 (cited by lk-429928d6-6cc8-4a85-93ea-a513fdabc641)

```text
Art. 3. Bij toepassing van een vast of een variabel werkrooster maar met inachtneming van een vaste wekelijkse arbeidsduur, moeten alle bijkomende prestaties die in de loop van een maand worden verricht, worden betaald met een toeslag zoals vastgesteld door artikel 29, § 1 van de arbeidswet van 16 maart 1971, met uitzondering van de eerste twaalf uren per kalendermaand.
```

### working-time-part-time-overtime-royal-decree-1990-06-25 p-27bceb9f5601eacf3f7954bb (cited by lk-429928d6-6cc8-4a85-93ea-a513fdabc641)

```text
Art. 4.Bij toepassing van variabele werkroosters met inachtneming van een gemiddelde wekelijkse arbeidsduur over een periode van maximum een trimester of een langere periode van maximum één jaar vastgesteld bij een collectieve arbeidsovereenkomst of een koninklijk besluit zoals geregeld bij artikel 11bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, moeten alle bijkomende prestaties worden betaald met de bij artikel 3 bedoelde toeslag, met uitzondering van die prestaties die een krediet (van drie uren) [1 en veertien minuten]1, vermenigvuldigd met het aantal weken begrepen in de referteperiode bedoeld bij artikel 11bis van voornoemde wet van 3 juli 1978, met een maximum van [1 168 uren]1, niet overschrijden. <KB 1990-10-12/33, art. 2, 002; Inwerkingtreding : 1990-06-30>
----------
(1)<KB 2017-03-23/16, art. 2, 003; Inwerkingtreding : 01-10-2017>
```

### working-time-part-time-overtime-royal-decree-1990-06-25 p-d1bb1a87593573e2d7b6d4f7 (cited by lk-429928d6-6cc8-4a85-93ea-a513fdabc641)

```text
Art. 5. De bij de artikelen 3 en 4 bedoelde toeslagen zijn niet verschuldigd voor de prestaties die worden verricht buiten het werkrooster dat werd bekendgemaakt overeenkomstig de artikelen 157 tot 159 van de programmawet van 22 december 1989 :
- wanneer er een omwisseling van werkrooster is na een schriftelijk vastgesteld akkoord van de betrokken werknemers;
- wanneer er een verschuiving van werkrooster is op schriftelijk verzoek van de werknemer.
De bij het eerste lid bedoelde vrijstelling mag geen afbreuk doen aan de verplichting om de controle na te leven op de afwijkingen van de normale werkroosters geregeld door de artikelen 160 en volgende van de programmawet van 22 december 1989.
```

### working-time-part-time-overtime-royal-decree-1990-06-25 p-44f1bf01b99a5b1030f7d049 (context by lk-429928d6-6cc8-4a85-93ea-a513fdabc641)

```text
Art. 6. Het bij artikel 3 vastgestelde krediet van twaalf uren en het bij artikel 4 vastgestelde krediet kunnen bij collectieve arbeidsovereenkomst worden gewijzigd.
```

### working-time-part-time-overtime-royal-decree-1990-06-25 p-b93f2ae383ec482daeda18ef (context by lk-429928d6-6cc8-4a85-93ea-a513fdabc641)

```text
Tekst
```

### flemish-vlarebo-2007 p-ed69c18feee6f9dd2e55d2c9 (context by lk-986a2687-5281-435e-9de3-05d6d06b08a3)

```text
Heptaan
0,5 (d)
1 (d)
Octaan
0,5 (d)
1 (d)
Minerale olie
50(d)
100 (d)
Methyltertiairbutylether
0,02(d)
1 (d)
Polychloorbifenylen (4)
0,011(d)
(1) Om bij het toetsen van de concentraties van zware metalen en metalloïden in het vaste deel van de aarde aan de streefwaarden voor de bodemkwaliteit met de kenmerken van de bodem rekening te kunnen houden, worden, behalve voor cadmium en kwik, de streefwaarden voor de bodemkwaliteit omgerekend naar de gemeten gehaltes aan klei en aan organisch materiaal in het te toetsen monster. Dat gebeurt op basis van de volgende formules:
Voor arseen: SW (x) = 100,764 + 0,44*log x
Voor chroom: SW (x, y) = 6,911 + 60,67*log x - 18,54 * log y
Voor koper: SW (x, y) = 10 0,98 + 0,27*log x + 0,169*log y
Voor lood: SW (x, y) = 101,231 + 0,11*log x + 0,5*log y
Voor nikkel: SW (x) = 100,504 + 0,7*log x
```

### flemish-vlarebo-2007 p-2cca5fe81c1c67f60c764283 (cited by lk-986a2687-5281-435e-9de3-05d6d06b08a3)

```text
Voor zink: SW (x, y) = 6,454 + 64,27*log x + 20,85 * log y
Waarbij:
- SW(x): streefwaarde voor de bodemkwaliteit bij een gehalte aan klei van x %, uitgedrukt in mg/kg ds en afgerond tot de decimaal:
- SW(x,y): streefwaarde voor de bodemkwaliteit bij een gehalte aan klei van x % en een gehalte aan organisch materiaal van y %, uitgedrukt in mg/kg ds en afgerond tot een decimaal;
- x: gehalte aan klei in het monster in %;
- y: gehalte aan organisch materiaal in het monster in %.
De formules mogen alleen worden gehanteerd onder de volgende voorwaarden:
1°Het gemeten gehalte aan klei ligt tussen 2 % en 50 %;
2° Het gemeten gehalte aan organisch materiaal ligt tussen 1 % en 10 %.
Als het gemeten gehalte aan klei lager dan 2 % is, dan wordt gerekend met een verondersteld gehalte van 2 %. Is het gehalte hoger dan 50 %, dan wordt gerekend met een verondersteld gehalte aan klei van 50 %.
Als het gemeten gehalte aan organisch materiaal lager dan 1 % is, dan wordt gerekend met een verondersteld gehalte van 1 %. Is het gehalte hoger dan 10 %, dan wordt gerekend met een verondersteld gehalte aan organisch materiaal van 10 %.
(2) De streefwaarden voor de bodemkwaliteit voor dichloorbenzeen, trichloorbenzeen, en tetrachloorbenzeen gelden telkens als streefwaarde voor elke isomeer afzonderlijk.
(3) Onder totaal cyanide wordt begrepen: het gehalte aan anorganisch gebonden cyanide dat bestaat uit de som van de gehalten aan het vrije cyanide-ion; aan het complexgebonden en aan het in enkelvoudige metaalcyaniden gebonden cyanide met uitzondering van het in kobaltcomplexen gebonden cyanide en thiocyanaat-ionen.
(4) De zeven indicator-PCB’s (congeneren) zijn PCB28, PCB52, PCB101, PCB118, PCB138, PCB153 en PCB180.
(d) De streefwaarde voor de bodemkwaliteit houdt rekening met de detectielimiet.
```

### flemish-vlarebo-2007 p-904736a7f6c20137a91abee8 (context by lk-986a2687-5281-435e-9de3-05d6d06b08a3)

```text
In de volgende gevallen kan de opdrachtgever van het bodemsaneringsproject, het beperkt bodemsaneringsproject of de bodemsaneringswerken tijdens de uitvoering van de bodemsaneringswerken geen voorstel tot kleine of grote wijziging of aanvulling bij de OVAM indienen, maar moet hij de voorgestelde aanpassing aanvragen door een nieuw bodemsaneringsproject of een nieuw beperkt bodemsaneringsproject op te stellen :
1° door de voorgestelde aanpassing worden de maatregelen ter behandeling van de bodemverontreiniging, opgenomen in het conform verklaarde bodemsaneringsproject of het conform verklaarde beperkt bodemsaneringsproject, in die mate gewijzigd dat een bijkomende vergunning noodzakelijk is;
2° door de voorgestelde aanpassing wordt de meldingsplichtige inrichting of de inrichting met verplichte omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, opgenomen in het conform verklaarde bodemsaneringsproject of het conform verklaarde beperkt bodemsaneringsproject, ingedeeld in een hogere klasse krachtens de bepalingen van het decreet betreffende de omgevingsvergunning;
3° door de voorgestelde aanpassing is voor de meldingsplichtige inrichting of de inrichting met verplichte omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, opgenomen in het conform verklaarde bodemsaneringsproject of het conform verklaarde beperkt bodemsaneringsproject, krachtens de geldende regelgeving een milieueffectrapport of een veiligheidsrapport vereist;
4° de voorgestelde aanpassing heeft betrekking op de lozingswijze of houdt een aanpassing van de emissiegrenswaarden in;
5° door de voorgestelde aanpassing wordt een duidelijk onderscheidbare bodemverontreinigingskern die niet is opgenomen in het conform verklaarde bodemsaneringsproject of het conform verklaarde beperkt bodemsaneringsproject in de bodemsanering betrokken;
6° door de voorgestelde aanpassing wordt een bodemverontreiniging met verontreinigende stoffen met duidelijk andere stofeigenschappen dan de verontreinigende stoffen die in het conform verklaarde bodemsaneringsproject of het conform verklaarde beperkt bodemsaneringsproject zijn opgenomen, in de bodemsanering betrokken;
7° door de voorgestelde aanpassing worden bijkomende gronden in de bodemsanering betrokken zonder dat het akkoord van de eigenaars en gebruikers van die gronden werd verkregen.
```

### flemish-vlarebo-2007 p-682a9e55e9049414fa092eea (context by lk-99f63570-eacb-4525-9870-9cabffbacdc7)

```text
140
140
300
(1) Om bij het toetsen van de concentraties van zware metalen en metalloïden in het vaste deel van de aarde aan de bodemsaneringsnormen rekening te kunnen houden met de kenmerken van de bodem, worden de bodemsaneringsnormen voor bestemmingstype I en II voor arseen, cadmium, koper en zink en voor bestemmingstype III voor koper en zink omgerekend naar de gehaltes aan klei, organisch materiaal en pH-KCl van het te toetsen monster. Dat gebeurt op basis van de volgende formules:
Voor arseen voor bestemmingstype I en II: BSN (x) = 19,82 + 38,18 * log(x)
Voor cadmium voor bestemmingstype I en II: BSN (z) = 2*10(-0,17*(5-z))
Voor koper voor bestemmingstype I en II: BSN (x, y, z) = 0,67082* ((38,8 + 3,5 * z) * x + (22,1 + 23,5*z)* y)0,77
Voor koper voor bestemmingstype III:BSN (x, y, z) = 0,84115* ((38,8 + 3,5*z)* x + (22,1 + 23,5* z)* y)0,81
Voor zink voor bestemmingstype I, II en III: BSN (x, y, z) = 0,164714* ((38,8 + 3,5*z) * x + (22,1 + 23,5 * z) * y)1,13
waarbij:
- BSN(x): bodemsaneringsnorm bij een gehalte aan klei van x %, uitgedrukt in mg/kg ds en afgerond tot een decimaal;
- BSN(z): bodemsaneringsnorm met een pH-KCl van z, uitgedrukt in mg/kg ds en afgerond tot een decimaal;
- BSN(x,y,z): bodemsaneringsnorm bij een gehalte aan klei van x %, gehalte aan organisch materiaal van y % en met pH-KCl van z, uitgedrukt in mg/kg ds en afgerond tot een decimaal;
- x: het gehalte aan klei in het monster in %;
- y: het gehalte aan organisch materiaal in het monster in %;
- z: de pH-KCl van het monster.
De formules mogen alleen worden gehanteerd onder de volgende voorwaarden:
1° Het gehalte aan klei ligt tussen 2 % en 50 %;
2° Het gehalte aan organisch materiaal ligt tussen 1 % en 10 %;
3° De pH-KCl ligt tussen 4 en 7.
```

### flemish-vlarebo-2007 p-1c5868c4e981ff95882954dd (cited by lk-99f63570-eacb-4525-9870-9cabffbacdc7)

```text
Als het gehalte aan klei lager dan 2 % is, dan wordt gerekend met een verondersteld gehalte van 2 %. Is het gehalte hoger dan 50 %, dan wordt gerekend met een verondersteld gehalte aan klei van 50 %.
Als het gehalte aan organisch materiaal lager dan 1 % is, dan wordt gerekend met een verondersteld gehalte van 1 %. Is het gehalte hoger dan 10 %, dan wordt gerekend met een verondersteld gehalte aan organisch materiaal van 10 %.
Als de pH-KCl lager is dan 4, dan wordt gerekend met een veronderstelde pH-KCl van 4. Is de pH-KCl hoger dan 7, dan wordt gerekend met een veronderstelde pH-KCl van 7.
Als de bodemsaneringsnorm voor het vaste deel van de aarde voor bestemmingstype I, II of III na omrekening naar het gehalte aan klei, organisch materiaal en pH-KCl in het te toetsen monster hoger is dan de bodemsaneringsnorm voor het vaste deel van de aarde voor bestemmingstype IV wordt de omgerekende bodemsaneringsnorm gelijkgesteld met de bodemsaneringsnorm voor het vaste deel van de aard voor bestemmingstype IV.
(2) Chroom is genormeerd op basis van drie-waardig chroom. Als er aanwijzingen zijn dat chroom in de vorm van zes-waardig chroom in de bodem aanwezig is, kunnen deze getallen niet meer worden gebruikt en moet een afzonderlijke risico-evaluatie worden uitgevoerd.
(3) Om bij het toetsen van de gemeten concentraties van monocyclische aromatische koolwaterstoffen, gechloreerde koolwaterstoffen, trimethylbenzenen, en de overige organische verbindingen in het vaste deel van de aarde aan de bodemsaneringsnormen met de kenmerken van de bodem rekening te kunnen houden, worden de bodemsaneringsnormen omgerekend naar het gehalte aan organisch materiaal in het te toetsen monster. Met uitzondering van benzeen in bestemmingstype I, II, III en IV gebeurt dat op basis van de formule:
BSN (y) = BSN (t) * y/2
Waarbij:
- BSN(y): bodemsaneringsnorm bij een gehalte aan organisch materiaal van y %;
- BSN(t): bodemsaneringsnorm, vermeld in de tabel;
- y: gehalte aan organisch materiaal in het monster in %.
De formule mag alleen worden gehanteerd op voorwaarde dat het gehalte aan organisch materiaal ligt tussen 1% en 10 %. Als het gehalte aan organisch materiaal lager is dan 1 %, dan wordt gerekend met een verondersteld gehalte van 1 %. Is het gehalte hoger dan 10 %, dan wordt gerekend met een verondersteld gehalte aan organisch materiaal van 10 %.
(4) Voor de isomeren van dichloorbenzeen moet aan de volgende aanvullende voorwaarde voldaan zijn:
1,2-dichloorbenzeen/bodemsaneringsnorm (1,2) + 1,3-dichloorbenzeen/bodemsaneringsnorm (1,3) ? 1
Waarbij 1,2-dichloorbenzeen, respectievelijk 1,3-dichloorbenzeen gelezen moet worden als de gemeten concentratie 1,2-dichloorbenzeen, respectievelijk de gemeten concentratie 1,3-dichloorbenzeen en bodemsaneringsnorm (1,2), respectievelijk bodemsaneringsnorm (1,3) als de bodemsaneringsnorm voor 1,2-dichloorbenzeen respectievelijk 1,3-dichloorbenzeen die behoort bij het relevante bodembestemmingstype.
(5) De bodemsaneringsnormen voor trichloorbenzeen en tetrachloorbenzeen gelden telkens voor de som van de isomeren.
(6) Om bij het toetsen van de concentraties van carcinogene gechloreerde koolwaterstoffen in het vaste deel van de aarde aan de bodemsaneringsnormen met de kenmerken van de bodem rekening te kunnen houden, worden de bodemsaneringsnormen omgerekend naar het gemeten gehalte aan organisch materiaal in het te toetsen monster. Dat gebeurt op basis van de formule:
BSN (y) = BSN (t) * (A + B* y)
Waarbij:
- BSN(y): bodemsaneringsnorm bij een gehalte aan organisch materiaal van y %;
```

### flemish-vlarebo-2007 p-f4e08f15c54d44f912507579 (context by lk-99f63570-eacb-4525-9870-9cabffbacdc7)

```text
- BSN (t): bodemsaneringsnorm, vermeld in de tabel
- y: gehalte aan organisch materiaal in het monster in %
De coëfficiënten A en B kunnen afgelezen worden uit de volgende tabel:
Bestemmingstype
I
II
III
IV
V
A
B
A
B
A
B
A
B
A
B
1,2-dichloorethaan
```

### flemish-vlarebo-2007 p-5cade6f85b76336e5eb0d9e0 (context by lk-9d3a4b54-0da0-4748-a17d-8c00f8fb72ad)

```text
Met behoud van de toepassing van artikel 76 van de Vlaamse Codex Overheidsfinanciën van 29 maart 2019, kan de OVAM in de volgende gevallen de uitbetaalde cofinanciering geheel of gedeeltelijk terugvorderen:
1° bij vaststelling dat de cofinanciering uitbetaald is op basis van onjuiste of onvolledige gegevens, opgenomen in de aanvraag tot cofinanciering;
2° bij vaststelling dat de bepalingen, vastgesteld bij of krachtens het Bodemdecreet, niet zijn nageleefd bij de uitvoering van het beschrijvend bodemonderzoek.
In geval van terugvordering wordt de Europese referentievoet voor terugvordering van onrechtmatig verleende staatssteun toegepast.
```

### flemish-vlarebo-2007 p-7070783f5b21753df632941f (cited by lk-9d3a4b54-0da0-4748-a17d-8c00f8fb72ad)

```text
§ 1. Voor de overdracht van risicogrond, vermeld in artikel 29, 30 en 102 van het Bodemdecreet, moet in de volgende gevallen geen nieuw oriënterend bodemonderzoek worden uitgevoerd :
1° sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek is of was op de te onderzoeken grond geen risico-inrichting gevestigd;
2° als sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek wel een risico-inrichting op de te onderzoeken grond gevestigd is of was : de voormelde ondertekening dateert van minder dan een jaar voor de overdracht van de risicogrond.
In de gevallen, vermeld in het eerste lid, moet in de volgende situaties toch een nieuw oriënterend bodemonderzoek worden uitgevoerd :
1° de ruimtelijke omschrijving van de onderzochte grond of gronden stemt niet overeen met de ruimtelijke omschrijving van de grond waarop de onderzoeksplicht rust, tenzij er voldaan is aan een van de volgende voorwaarden :
a) de te onderzoeken grond ligt volledig binnen de ruimtelijke omschrijving van de onderzochte grond of gronden;
b) de te onderzoeken grond wordt gevormd door een onderzochte grond en een grond waarop geen risico-inrichting gevestigd is of was;
2° de bestemming van de te onderzoeken grond conform de vigerende plannen van aanleg of de ruimtelijke uitvoeringsplannen is sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek gewijzigd, waardoor een bestemmingstype met een lagere bodemsaneringsnorm van toepassing is;
3° sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek heeft er zich een schadegeval op de grond voorgedaan;
4° voor de datum van het meest recente verslag van oriënterend bodemonderzoek was op de grond een risico-inrichting als vermeld in artikel 21, eerste lid, 3°, aanwezig, uitgenomen wanneer het voormeld oriënterend bodemonderzoek dateert van na de datum van 12 februari 2024.
Het nieuwe oriënterend bodemonderzoek wordt uitgevoerd conform de standaardprocedure, vermeld in artikel 28, § 2, van het Bodemdecreet.
```

### flemish-vlarebo-2007 p-3f2d99b657b6a45f74ca1c09 (context by lk-9d3a4b54-0da0-4748-a17d-8c00f8fb72ad)

```text
§ 2. ...
```

### flemish-vlarebo-2007 p-77998c50b6b7b940c7ccf92c (context by lk-a237e870-c1b3-438f-bcc7-fcafa6620a1f)

```text
De overdrager of in voorkomend geval de gemandateerde bezorgt zijn gemotiveerde standpunt tot vrijstelling van de saneringsplicht als vermeld in artikel 105, § 1, of artikel 110, § 1, van het Bodemdecreet aan de OVAM.
De OVAM onderzoekt het gemotiveerde standpunt en oordeelt of voldaan is aan een van de elementen, vermeld in artikel 105, § 1, of artikel 110, § 1, van het Bodemdecreet, of dat de afwijking, vermeld in artikel 105, § 2, of artikel 110, § 2, van het Bodemdecreet, van toepassing is. De OVAM stelt de overdrager of de gemandateerde binnen een termijn van zestig dagen na ontvangst van het gemotiveerde standpunt in kennis van haar beslissing.
```

### flemish-vlarebo-2007 p-e6ba0f57b52d11631920c9c5 (cited by lk-a237e870-c1b3-438f-bcc7-fcafa6620a1f)

```text
De vrijstelling van de saneringsplicht die krachtens artikel 145 op de verwerver of een volgende verwerver is overgegaan, vervalt van rechtswege wanneer de aanwezige bodemverontreiniging die in het oriënterend en beschrijvend bodemonderzoek of van het beschrijvend bodemonderzoek, of in de eindverklaring werd gekwalificeerd als geen ernstige bodemverontreiniging, opnieuw een risico oplevert of kan opleveren tot nadelige beïnvloeding van mens of milieu door een wijziging van de kenmerken, functies of eigenschappen van de bodem.
```

### flemish-vlarebo-2007 p-3bee78df6ed9bf8b52ad72cb (context by lk-a237e870-c1b3-438f-bcc7-fcafa6620a1f)

```text
De verplichtingen die krachtens artikel 102 tot en met 112 van het Bodemdecreet moeten worden vervuld voordat tot overdracht van een risicogrond kan worden overgegaan, kunnen worden overgenomen door de volgende personen :
1° de verwerver. In dat geval meldt de verwerver, de overdrager of in voorkomend geval de gemandateerde dat ze met onderlinge toestemming gebruik wensen te maken van de mogelijkheid tot overname van de uitvoering van die verplichtingen;
2° een persoon die beschikt over een rechtsgeldige titel om de overdracht te doen uitvoeren. Die persoon meldt aan de OVAM dat hij gebruik wenst te maken van de mogelijkheid tot overname van de uitvoering van die verplichtingen. Hij voegt bij die melding een afschrift van die rechtsgeldige titel;
3° een derde. In dat geval melden de derde, de overdrager of in voorkomend geval de gemandateerde dat ze met onderlinge toestemming gebruik wensen te maken van de mogelijkheid tot overname van de uitvoering van die verplichtingen.
De financiële zekerheid in het kader van de versnelde overdrachtsprocedure, vermeld in artikel 115, § 4, 2°, van het Bodemdecreet, kan worden gesteld door de overdrager of een derde. In dat geval melden de verwerver en de overdrager of de derde dat ze met onderlinge toestemming gebruik wensen te maken van die mogelijkheid.
```

### flemish-vlarebo-2007 p-670f7b4066f693413d7e9a50 (context by lk-a2badaac-6b16-48dd-bb3f-1155f5c27e1a)

```text
In de gemeentelijke inventaris wordt minstens de volgende informatie over een grond opgenomen en beheerd :
1° de ligging van de grond : de kadastrale gegevens van de grond of een duidelijke ruimtelijke afbakening van de grond op basis van het coördinatenstelsel dat in het Vlaamse Gewest gehanteerd wordt en dat onweerlegbaar de ligging ten opzichte van de perceelgrenzen bepaalt;
2° de inrichtingen, vermeld in artikel 22, die op de grond gevestigd zijn of waren :
a) nummer, beschrijving en categorie van de inrichting, zoals ingedeeld in de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
b) start- en einddatum van de exploitatie van de inrichting, als die informatie beschikbaar is;
3° de identiteit van de eigenaar.
```

### flemish-vlarebo-2007 p-30d19601cf2c99135f1bf068 (cited by lk-a2badaac-6b16-48dd-bb3f-1155f5c27e1a)

```text
De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter B zijn aangeduid, en de exploitanten van de risico-inrichtingen die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter B zijn aangeduid, evenals met de letter B* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :
1° een eerste maal :
a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2011;
b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2015;
c) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen zes jaar na de aanvang van de exploitatie;
d) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen tien jaar na de aanvang van de exploitatie;
2° vervolgens periodiek om de tien jaar.
```

### flemish-vlarebo-2007 p-5c3e48a5bca3b385c4cebe29 (context by lk-a2badaac-6b16-48dd-bb3f-1155f5c27e1a)

```text
De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in de lijst in bijlage 1 van VLAREM I in de kolom 'VLAREBO' met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :
1° een eerste maal :
a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;
b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;
c) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;
d) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;
2° vervolgens periodiek om de twintig jaar.
```

### flemish-vlarebo-2007 p-4f75fd3a479c01da0d51a58c (context by lk-a723e3b8-daff-45b4-983b-a486abe9651b)

```text
De OVAM onderzoekt de ontvankelijkheid van de aanvraag. Als de OVAM oordeelt dat de aanvraag ontvankelijk is, neemt de administrateur-generaal van de OVAM na onderzoek en beoordeling van het aanvraagdossier een beslissing over de aanvraag tot cofinanciering.
De cofinancieringsbeslissing bevat in ieder geval de volgende elementen :
1° het percentage van de cofinanciering dat van toepassing is op het moment van de beslissing tot cofinanciering;
2° het bedrag van de cofinanciering.
Het uit te betalen bedrag van de cofinanciering wordt berekend door het toepasselijke percentage van de cofinanciering te vermenigvuldigen met de kosten die in aanmerking komen voor cofinanciering en die opgenomen zijn in de facturen die beantwoorden aan de vereisten, vermeld in artikel 54/6, tweede lid, 4°.
Het gecumuleerde bedrag van de cofinanciering voor de bodemsaneringswerken voor dezelfde bodemverontreiniging, dat toegekend wordt aan een begunstigde, kan niet meer dan 300.000 euro bedragen.
```

### flemish-vlarebo-2007 p-014281d056adf22a82f4d7b6 (cited by lk-a723e3b8-daff-45b4-983b-a486abe9651b)

```text
De begunstigde van cofinanciering kan voor de uitvoering van bodemsaneringswerken voor verschillende bodemverontreinigingen een aanvraag tot cofinanciering indienen bij de OVAM en cofinanciering ontvangen. In ieder geval kan over een periode van drie kalenderjaren het gecumuleerde bedrag van toegekende cofinanciering aan een begunstigde niet meer dan 300.000 euro bedragen.
Als de begunstigde een onderneming is, geldt ook als voorwaarde dat het de-minimisplafond op elk moment moet worden gerespecteerd, met behoud van de toepassing van artikel 5, derde lid, van verordening (EU) nr. 2023/2831 van de Commissie van 13 december 2023 betreffende de toepassing van de artikelen 107 en 108 van het Verdrag betreffende de werking van de Europese Unie op de-minimissteun.
```

### flemish-vlarebo-2007 p-a0b8ed593422cf191053c48a (context by lk-a723e3b8-daff-45b4-983b-a486abe9651b)

```text
Met behoud van de toepassing van artikel 76 van de Vlaamse Codex Overheidsfinanciën van 29 maart 2019, kan de OVAM in de volgende gevallen de uitbetaalde cofinanciering geheel of gedeeltelijk terugvorderen :
1° bij vaststelling dat de cofinanciering uitbetaald is op basis van onjuiste of onvolledige gegevens, opgenomen in de aanvraag tot cofinanciering;
2° bij vaststelling dat de bepalingen, vastgesteld bij of krachtens het Bodemdecreet, niet zijn nageleefd bij de uitvoering van de bodemsaneringswerken.
In geval van terugvordering wordt de Europese referentievoet voor terugvordering van onrechtmatig verleende staatssteun toegepast.
```

### flemish-vlarebo-2007 p-f582f247c47f0d254b0b3104 (context by lk-a88fac50-4126-4b3d-8d79-4c5cfdc9c0a4)

```text
Het percentage van de cofinanciering voor kosten als vermeld in artikel 54/15/4 is als volgt:
1° voor ondernemingen: 35%;
2° voor niet-ondernemingen andere dan natuurlijke personen: 50%;
3° voor niet-ondernemingen natuurlijke personen: 95%. In elk geval bedraagt de eigen bijdrage maximaal 500 euro.
```

### flemish-vlarebo-2007 p-52d56824866ccca2538ae2bf (cited by lk-a88fac50-4126-4b3d-8d79-4c5cfdc9c0a4)

```text
Het gecumuleerde bedrag van de cofinanciering voor het beschrijvend bodemonderzoek voor dezelfde bodemverontreiniging, dat aan een begunstigde toegekend wordt, kan niet meer dan 300.000 euro bedragen.
```

### flemish-vlarebo-2007 p-fdb90dae1fefa34e92585ec3 (context by lk-a88fac50-4126-4b3d-8d79-4c5cfdc9c0a4)

```text
Een aanvraag tot cofinanciering wordt elektronisch bij de OVAM ingediend met een volledig ingevuld, gedateerd en ondertekend aanvraagformulier. Het model van het aanvraagformulier wordt vastgesteld bij besluit van de administrateur-generaal van de OVAM en voorziet in ieder geval in de opvraging van de volgende gegevens:
1° de ligging van de grond;
2° een aan de OVAM tegenstelbare akte waaruit blijkt dat de aanvrager van de cofinanciering exploitant, gebruiker of eigenaar van de grond is;
3° voor de cofinanciering van kosten als vermeld in artikel 54/15/4, 1°, en 2°, a): een kopie van de facturen voor de kosten voor het beschrijvend bodemonderzoek. De facturen worden opgenomen in een rekeningstaat, en een gedetailleerde vorderingsstaat en een betalingsbewijs worden bijgevoegd. De administrateur-generaal van de OVAM kan een model van vorderings- en rekeningstaat vastleggen, en vormvereisten voor de facturen opleggen.
Voor kosten als vermeld in artikel 54/15/4, 1°, en 2°, a), kunnen maximaal twee aanvragen tot cofinanciering bij de OVAM worden ingediend.
Een aanvraag tot cofinanciering die niet voldoet aan de vereisten, vermeld in het eerste en tweede lid, is niet ontvankelijk.
```

