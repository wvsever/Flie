# Blind review bundle

Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open `docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these IDs before your own assessment is written.

## Checks run by the orchestrator

The orchestrator ran these corpus checks at the base commit. Copy the entries unchanged into the result's `checks` array and do not run the two checks yourself.

```json
[
 {
  "command": "python3 scripts/legal-review.py check --blind",
  "result": "PASS",
  "kind": "EVIDENCE",
  "seconds": 7.9,
  "detail": "run by the remote factory executor at cdda906c17d3051c6343fafc1e91074d06dfad22"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.4,
  "detail": "run by the remote factory executor at cdda906c17d3051c6343fafc1e91074d06dfad22"
 }
]
```

## lk-7016b71a-2f4a-42a2-af92-000000000024

- inputSha256: `a79a551f3f9c8ad29037f5e3da724623aa1dcfc458d98025f4eafbaeef1b66a9`
- dependencyDigests: `{}`
- passages: p-f6942fb1a66f21d939c13b5e (context), p-490c1a0244a3d3f030797452 (cited), p-89c82018280a6de0ff658e82 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000024","kind":"prohibition","title":"VLAREM archived class 1 mineral-industry location restrictions","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-490c1a0244a3d3f030797452","quote":"§ 1. Het is verboden een inrichting die overeenkom­stig één of meer van de subrubrieken 30.2, 30.3, 30.4, 30.5, 30.7, 30.9 en 30.10 van de indelings­lijst in de eerste klasse is inge­deeld, te ex­ploi­teren:\n1° die geheel of gedeel­te­lijk gelegen is in een woon­gebied, een water­win­gebied en/of beschermingszone I, II en III;\n2° waarvan de bedrijfsgebouwen en/of opslagruimten gelegen zijn op minder dan 100 m afstand van een woonge­bied."}],"actor":{"text":"Operator of class 1 installation under the enumerated subrubrics of rubric 30.","evidenceIds":["e1"]},"action":{"text":"Do not operate at the prohibited locations or within the stated residential separation.","evidenceIds":["e1"]},"conditions":[{"text":"Class 1 under one or more listed subrubrics.","evidenceIds":["e1"]}],"quantities":[{"text":"Less than 100 m from residential area for business buildings or storage rooms.","evidenceIds":["e1"]}],"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000025

- inputSha256: `5ed0fc535dd0a3c106fa80e02960b05b14dae918ebc079c58b1d9d63522b3339`
- dependencyDigests: `{}`
- passages: p-7129ccafae14db76a2b47a44 (context), p-f4c6e7add427974e0a8752f5 (cited), p-93aa58bf82172f74882bb71d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000025","kind":"obligation","title":"VLAREM archived electrical inspections for rubber storage installation","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f4c6e7add427974e0a8752f5","quote":"§ 2. Onverminderd de bepalingen van het Algemeen Reglement op de Elektri­sche Instal­laties dienen de elektrische installaties van de inrichting re­gelmatig gecontroleerd door een ter zake bevoegde deskun­dige. De desbe­treffende keuringsat­tes­ten worden door de exploitant ter inzage gehou­den van de toe­zicht­hou­den­de ambtenaar."}],"actor":{"text":"Operator of covered installation.","evidenceIds":["e1"]},"action":{"text":"Have electrical installations regularly inspected by competent expert and retain inspection certificates for supervisory inspection.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000033

- inputSha256: `01ba3205f973b4177e41f91761ef82983932585e966e9d128ddb657da2ab3f30`
- dependencyDigests: `{}`
- passages: p-71769b721271d454f9ad3a02 (context), p-28087a67bb3a6c2f77d3d958 (cited), p-e3e9f070588e63ce582bb01d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000033","kind":"obligation","title":"VLAREM archived borehole sealing and aquifer separation","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28087a67bb3a6c2f77d3d958","quote":"Het boorgat wordt bovenaan afgedicht om verontreiniging van de grondwaterlagen te voor-komen. Het is verboden om verschillende watervoerende lagen met elkaar in verbinding te brengen, zowel via meerdere filters in één boorgat als via de ruimte tussen de boorput en de wand van het boorgat. Het plaatsen van kleistoppen ter hoogte van de scheidende lagen of het cementeren van de ruimte tussen de ingebrachte buizen en de wand van het boorgat is verplicht. (ing. B.V.R. 19 januari 1999, art. 240, I: 1 mei 1999) ]"}],"actor":{"text":"Party responsible for covered borehole.","evidenceIds":["e1"]},"action":{"text":"Seal borehole at top and avoid connecting different aquifers.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000034

- inputSha256: `9d9e1a24f85dbbdd38c482876fb690907b42dcf5dd2409e57db5071ee6a78cf2`
- dependencyDigests: `{}`
- passages: p-76fa8e39ff9dd555ac127553 (context), p-379daac53469eedce8a058f7 (cited), p-5169e76334764cb7f9491eec (context), p-09551c0421e96ed133027ca0 (context), p-b91530af477835aa355d543a (cited), p-f4a738f4a0c32c6646e41b2e (cited), p-b749efec27c5d65606202d98 (context), p-f23aefc5662f85a6e11b0703 (context), p-6d4d08decd7e29b9eed66276 (cited), p-6919978d6af842816898b81e (context), p-8fc59bd65a745cd0f7e4ec24 (context), p-44b50ab7535ae4b0a658377d (cited), p-b6ab144842a5066600edded9 (context), p-cc6ee01ba2629ecd67edd4db (context), p-1fa46494327cc1183e91413e (cited), p-c2f8bcc6679ec37218cf662c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000034","kind":"prohibition","title":"Historical, repealed wording of VLAREM II art. 6.2.1.2 § 1 (undated version; section 6.2.1 repealed by art. 197 of the Flemish government decree of 23 December 2011, from 31 March 2012 according to Codex): no domestic wastewater into the rainwater part of a separate sewer and no rainwater into its wastewater part; not a current rule, and no direct current counterpart for non-classified discharges was found in the archived VLAREM II","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-379daac53469eedce8a058f7","quote":"§ 1. Het is ver­boden huishoudelijk af­val­water te lozen in het gedeelte van een geschei­den rio­lering be­stemd voor de afvoer van hemel­wa­ter. De lozing van hemel­water is verboden in het gedeelte van een gescheiden riolering be­stemd voor de afvoer van afval­water."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b91530af477835aa355d543a","quote":"Afdeling 6.2.1. [... (opgeh. BVR 23 december 2011, art. 197, I: 31 maart 2012)]"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f4a738f4a0c32c6646e41b2e","quote":"6.2.1.2.\n6.2.1.2. (... - ...)\n6.2.1.2. (... - ...)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6d4d08decd7e29b9eed66276","quote":"ART. 6.2.1.2. (vanaf )\n..."},{"id":"e5","sourceId":"flemish-environment-technical-update-decree-2011-12-23","passageId":"p-44b50ab7535ae4b0a658377d","versionStart":"2012-03-31","quote":"In hetzelfde besluit wordt afdeling 6.2.1, die bestaat uit artikel 6.2.1.1 tot en met artikel 6.2.1.4, gewijzigd bij de besluiten van de Vlaamse Regering van 19 januari 1999, 9 mei 2008 en 19 september 2008, opgeheven."},{"id":"e6","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-1fa46494327cc1183e91413e","quote":"De besluiten worden verbindend vanaf de tiende dag na die van hun bekendmaking, tenzij zij een andere termijn bepalen."}],"actor":{"text":"Discharger using a separate sewer, under the historical wording only.","evidenceIds":["e1"]},"action":{"text":"Under the historical wording only: do not discharge domestic wastewater into the rainwater part of a separate sewer, nor rainwater into its wastewater part.","evidenceIds":["e1"]},"timing":[{"text":"Historical: the archived Codex consolidation (versions in force on 6 December 2026) heads section 6.2.1 as repealed by BVR 23 December 2011, art. 197, from 31 March 2012, and lists two undated versions of art. 6.2.1.2; the other version reads only '...'. The quoted wording has no start or end date in the archive and is not shown to apply today.","evidenceIds":["e2","e3","e4"]},{"text":"Repealed: art. 197 of the Flemish government decree of 23 December 2011 repeals section 6.2.1 of VLAREM II, consisting of arts. 6.2.1.1 to 6.2.1.4 (art. 6.2.1.2 included); Codex dates that article, and the decree's general commencement, from 31 March 2012.","evidenceIds":["e5"]},{"text":"Commencement of the repeal: under art. 84, 2° of the Special Act of 8 August 1980 on institutional reform, decrees of the community and regional governments become binding from the tenth day after the day of their publication unless they set another term. The decree of 23 December 2011 was published on 21 March 2012 and sets another date only for its arts. 19 and 22 to 25, so art. 197 took effect on 31 March 2012, the date Codex gives.","evidenceIds":["e6"]}],"limitations":["Corrected on 10 December 2026 (P1-079 follow-up, as for lk-7016b71a-2f4a-42a2-af92-000000000036): the earlier title and limitations presented this wording as a rule with only a general caveat. Both archived versions of art. 6.2.1.2 are undated (passages p-379daac53469eedce8a058f7 and p-6d4d08decd7e29b9eed66276); the section heading in the table of contents (p-b91530af477835aa355d543a) records the repeal of section 6.2.1 by BVR 23 December 2011, art. 197, from 31 March 2012. Codex Vlaanderen open data, read on 10 December 2026, links the '...' version (article version 1187324) to that article 197 as 'Opgeheven bij' from 31 March 2012 and gives the quoted version (1017128) no dates and no relation. Round 3 (10 December 2026): the repealing decree is now archived (flemish-environment-technical-update-decree-2011-12-23, Codex document 1021368, Codex text; Gazette 21 March 2012, numac 2012035294). Its art. 197 (passage p-44b50ab7535ae4b0a658377d), in chapter 3 on amendments of title II of VLAREM, repeals section 6.2.1, consisting of arts. 6.2.1.1 to 6.2.1.4 as amended by the decrees of 19 January 1999, 9 May 2008 and 19 September 2008, so the repeal now rests on the instrument and not only on Codex's annotation. Commencement: the decree has no general commencement article; arts. 218 and 219 (passages p-cf3da914e45c5c1fcfdc19b4 and p-cda405dd6afe0c830bedecd5) set other dates only for arts. 19 and 22 to 25, so art. 197 takes effect under the general rule for publication. Codex dates art. 197 from 31 March 2012, the tenth day after publication on 21 March 2012; that general rule is art. 84, 2° of the Special Act of 8 August 1980 on institutional reform (special-act-institutional-reform-1980-08-08, passage p-1fa46494327cc1183e91413e, quoted as e6 since Fable's review of 10 December 2026): decrees of the community and regional governments become binding from the tenth day after the day of their publication unless they set another term. The archived text of that act is Justel's current consolidation and carries no version dates in the archive; its notes on art. 84 show an amendment of 2024 to 1° (German translation) and none to 2°. The Gazette original of the 2011 decree was not compared. The start date of the quoted wording, and which of the amending decrees named in art. 197 gave it its last form, remain unknown. The only dated quote is e5, the repealing art. 197 (from 31 March 2012), so the version status that legal-review.py reports for this proposition (IN_FORCE) is that of the repeal, not of the quoted historical wording, which is undated and is not in force.","Current counterpart: none found. A search of the archived VLAREM II on 10 December 2026 found no current article that repeats this two-way prohibition for non-classified discharges; art. 6.2.2.1.2 § 2 (version from 8 April 2025, passage p-9fd6eb51f9a03d2f66c0ed78) reads only '...', so its content is unknown. The search does not prove that no such rule exists elsewhere.","Related current rules, narrower or different: art. 6.2.2.1.2 § 3 requires complete separation of wastewater and rainwater from roofs and paved surfaces when a separate sewer is laid or relaid (lk-834e357f-bfd2-480b-9494-36b9d7eb7d9c); art. 6.2.2.1.2 § 1 bars domestic wastewater from surface water or a rainwater drain where the public road has a public sewer, outside the individually optimised outlying area; for classified installations, art. 4.2.1.3 § 1 bars industrial wastewater from rainwater drains and the rainwater part of a separate sewer unless expressly permitted (lk-10a9832a-5e8e-4a71-9496-e9da61b37b3a) and § 4 requires separation (lk-bd62db85-b202-47f2-be85-d3ba2b67c161); the Rainwater Regulation 2023, art. 6, keeps rainwater separate from waste water at all times (lk-18dc1643-adc0-430d-93fb-4587b50b8433). None of these states the reverse ban on rainwater in the wastewater part in these words.","For Flie: do not show this wording as a rule for a site; any current separation duty comes from the propositions above, which are themselves unvalidated research.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000035

- inputSha256: `31957b32f14cfc5af1271e333a040bb0bb6770761c574f4bee387a88d0f4a499`
- dependencyDigests: `{}`
- passages: p-379daac53469eedce8a058f7 (context), p-5169e76334764cb7f9491eec (cited), p-79530d03b7ff8ccb44d7ba39 (context), p-09551c0421e96ed133027ca0 (context), p-b91530af477835aa355d543a (cited), p-f4a738f4a0c32c6646e41b2e (cited), p-b749efec27c5d65606202d98 (context), p-f23aefc5662f85a6e11b0703 (context), p-6d4d08decd7e29b9eed66276 (cited), p-6919978d6af842816898b81e (context), p-8fc59bd65a745cd0f7e4ec24 (context), p-44b50ab7535ae4b0a658377d (cited), p-b6ab144842a5066600edded9 (context), p-cc6ee01ba2629ecd67edd4db (context), p-1fa46494327cc1183e91413e (cited), p-c2f8bcc6679ec37218cf662c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000035","kind":"prohibition","title":"Historical, repealed wording of VLAREM II art. 6.2.1.2 § 2 (undated version; section 6.2.1 repealed by art. 197 of the Flemish government decree of 23 December 2011, from 31 March 2012 according to Codex): no rainwater into the public sewer where separate discharge into surface water or an artificial rainwater drain is technically possible or necessary; not the current rule, which is the rainwater priority order of art. 6.2.2.1.2 § 4 (and art. 4.2.1.3 § 5 for classified installations)","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5169e76334764cb7f9491eec","quote":"§ 2. Het is verboden hemelwater te lozen in de open­bare rio­le­ring wanneer het technisch mo­gelijk of nood­zakelijk is dit hemelwater gescheiden van het afvalwater te lozen in een op­pervlaktewater of een kunstma­tige afvoerweg voor hemelwater."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b91530af477835aa355d543a","quote":"Afdeling 6.2.1. [... (opgeh. BVR 23 december 2011, art. 197, I: 31 maart 2012)]"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f4a738f4a0c32c6646e41b2e","quote":"6.2.1.2.\n6.2.1.2. (... - ...)\n6.2.1.2. (... - ...)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6d4d08decd7e29b9eed66276","quote":"ART. 6.2.1.2. (vanaf )\n..."},{"id":"e5","sourceId":"flemish-environment-technical-update-decree-2011-12-23","passageId":"p-44b50ab7535ae4b0a658377d","versionStart":"2012-03-31","quote":"In hetzelfde besluit wordt afdeling 6.2.1, die bestaat uit artikel 6.2.1.1 tot en met artikel 6.2.1.4, gewijzigd bij de besluiten van de Vlaamse Regering van 19 januari 1999, 9 mei 2008 en 19 september 2008, opgeheven."},{"id":"e6","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-1fa46494327cc1183e91413e","quote":"De besluiten worden verbindend vanaf de tiende dag na die van hun bekendmaking, tenzij zij een andere termijn bepalen."}],"actor":{"text":"Rainwater discharger, under the historical wording only.","evidenceIds":["e1"]},"action":{"text":"Under the historical wording only: do not discharge rainwater into the public sewer where it is technically possible or necessary to discharge it separately from wastewater into surface water or an artificial rainwater drain.","evidenceIds":["e1"]},"timing":[{"text":"Historical: the archived Codex consolidation (versions in force on 6 December 2026) heads section 6.2.1 as repealed by BVR 23 December 2011, art. 197, from 31 March 2012, and lists two undated versions of art. 6.2.1.2; the other version reads only '...'. The quoted wording has no start or end date in the archive and is not shown to apply today.","evidenceIds":["e2","e3","e4"]},{"text":"Repealed: art. 197 of the Flemish government decree of 23 December 2011 repeals section 6.2.1 of VLAREM II, consisting of arts. 6.2.1.1 to 6.2.1.4 (art. 6.2.1.2 included); Codex dates that article, and the decree's general commencement, from 31 March 2012.","evidenceIds":["e5"]},{"text":"Commencement of the repeal: under art. 84, 2° of the Special Act of 8 August 1980 on institutional reform, decrees of the community and regional governments become binding from the tenth day after the day of their publication unless they set another term. The decree of 23 December 2011 was published on 21 March 2012 and sets another date only for its arts. 19 and 22 to 25, so art. 197 took effect on 31 March 2012, the date Codex gives.","evidenceIds":["e6"]}],"limitations":["Corrected on 10 December 2026 (P1-079 follow-up, as for lk-7016b71a-2f4a-42a2-af92-000000000036): the earlier title and limitations presented this wording as a rule with only a general caveat. Both archived versions of art. 6.2.1.2 are undated (passages p-5169e76334764cb7f9491eec and p-6d4d08decd7e29b9eed66276); the section heading in the table of contents (p-b91530af477835aa355d543a) records the repeal of section 6.2.1 by BVR 23 December 2011, art. 197, from 31 March 2012. Codex Vlaanderen open data, read on 10 December 2026, links the '...' version (article version 1187324) to that article 197 as 'Opgeheven bij' from 31 March 2012 and gives the quoted version (1017128) no dates and no relation. Round 3 (10 December 2026): the repealing decree is now archived (flemish-environment-technical-update-decree-2011-12-23, Codex document 1021368, Codex text; Gazette 21 March 2012, numac 2012035294). Its art. 197 (passage p-44b50ab7535ae4b0a658377d), in chapter 3 on amendments of title II of VLAREM, repeals section 6.2.1, consisting of arts. 6.2.1.1 to 6.2.1.4 as amended by the decrees of 19 January 1999, 9 May 2008 and 19 September 2008, so the repeal now rests on the instrument and not only on Codex's annotation. Commencement: the decree has no general commencement article; arts. 218 and 219 (passages p-cf3da914e45c5c1fcfdc19b4 and p-cda405dd6afe0c830bedecd5) set other dates only for arts. 19 and 22 to 25, so art. 197 takes effect under the general rule for publication. Codex dates art. 197 from 31 March 2012, the tenth day after publication on 21 March 2012; that general rule is art. 84, 2° of the Special Act of 8 August 1980 on institutional reform (special-act-institutional-reform-1980-08-08, passage p-1fa46494327cc1183e91413e, quoted as e6 since Fable's review of 10 December 2026): decrees of the community and regional governments become binding from the tenth day after the day of their publication unless they set another term. The archived text of that act is Justel's current consolidation and carries no version dates in the archive; its notes on art. 84 show an amendment of 2024 to 1° (German translation) and none to 2°. The Gazette original of the 2011 decree was not compared. The start date of the quoted wording, and which of the amending decrees named in art. 197 gave it its last form, remain unknown. The only dated quote is e5, the repealing art. 197 (from 31 March 2012), so the version status that legal-review.py reports for this proposition (IN_FORCE) is that of the repeal, not of the quoted historical wording, which is undated and is not in force.","Current counterpart: art. 6.2.2.1.2 § 4 (version from 8 April 2025) sets a priority order for rainwater (collection for reuse, infiltration on own land, buffering with delayed discharge into surface water or an artificial rainwater drain, discharge into the street's rainwater pipe) and allows the public sewer only when best available techniques allow none of these (lk-834e357f-bfd2-480b-9494-36b9d7eb7d9c); art. 4.2.1.3 § 5 has the same order for classified installations (lk-bd62db85-b202-47f2-be85-d3ba2b67c161); the Rainwater Regulation 2023, art. 6, keeps rainwater separate from waste water (lk-18dc1643-adc0-430d-93fb-4587b50b8433).","Where the current rule differs: it adds reuse, infiltration and buffering before any discharge, admits the street's rainwater pipe, and tests the public sewer against best available techniques rather than 'technically possible or necessary'.","For Flie: do not show this wording as a rule for a site; use the current propositions above, which are themselves unvalidated research.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000036

- inputSha256: `62afb1c6121fa98320895ce30d54f4ceda1fc93e482764d829d0b021543996d4`
- dependencyDigests: `{}`
- passages: p-5169e76334764cb7f9491eec (context), p-79530d03b7ff8ccb44d7ba39 (cited), p-7625a488441068746ec78ef7 (context), p-09551c0421e96ed133027ca0 (context), p-b91530af477835aa355d543a (cited), p-f4a738f4a0c32c6646e41b2e (cited), p-b749efec27c5d65606202d98 (context), p-f23aefc5662f85a6e11b0703 (context), p-6d4d08decd7e29b9eed66276 (cited), p-6919978d6af842816898b81e (context), p-8fc59bd65a745cd0f7e4ec24 (context), p-44b50ab7535ae4b0a658377d (cited), p-b6ab144842a5066600edded9 (context), p-cc6ee01ba2629ecd67edd4db (context), p-1fa46494327cc1183e91413e (cited), p-c2f8bcc6679ec37218cf662c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000036","kind":"obligation","title":"Historical, repealed wording of VLAREM II art. 6.2.1.2 § 3 (undated version; section 6.2.1 repealed by art. 197 of the Flemish government decree of 23 December 2011, from 31 March 2012 according to Codex): uncontaminated dewatering water preferably returned to the ground, otherwise discharged into surface water or an artificial rainwater drain, the public sewer only where no other way is technically possible; not the current rule, which is the dewatering cascade of art. 5.53.6.1.3 (subrubric 53.2) and art. 6.2.2.1.2 § 5 (non-classified dewatering water)","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-79530d03b7ff8ccb44d7ba39","quote":"§ 3. Niet-verontreinigd bema­lingswater dient bij voor­keur opnieuw in de bodem gebracht te worden. Wan­neer het in de bodem brengen redelijkerwijze niet mo­gelijk is, moet dit niet-ver­ontreinigd bema­lingswa­ter ge­loosd worden in een oppervlak­tewater of een kunst­matige af­voerweg voor hemelwater. Het lozen in de openbare riolering is slechts toegestaan wanneer het technisch onmogelijk is zich op een an­dere ma­nier van dit water te ontdoen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b91530af477835aa355d543a","quote":"Afdeling 6.2.1. [... (opgeh. BVR 23 december 2011, art. 197, I: 31 maart 2012)]"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f4a738f4a0c32c6646e41b2e","quote":"6.2.1.2.\n6.2.1.2. (... - ...)\n6.2.1.2. (... - ...)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6d4d08decd7e29b9eed66276","quote":"ART. 6.2.1.2. (vanaf )\n..."},{"id":"e5","sourceId":"flemish-environment-technical-update-decree-2011-12-23","passageId":"p-44b50ab7535ae4b0a658377d","versionStart":"2012-03-31","quote":"In hetzelfde besluit wordt afdeling 6.2.1, die bestaat uit artikel 6.2.1.1 tot en met artikel 6.2.1.4, gewijzigd bij de besluiten van de Vlaamse Regering van 19 januari 1999, 9 mei 2008 en 19 september 2008, opgeheven."},{"id":"e6","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-1fa46494327cc1183e91413e","quote":"De besluiten worden verbindend vanaf de tiende dag na die van hun bekendmaking, tenzij zij een andere termijn bepalen."}],"actor":{"text":"Party managing uncontaminated dewatering water, under the historical wording only.","evidenceIds":["e1"]},"action":{"text":"Under the historical wording only: prefer returning the water to the ground; where that is not reasonably possible, discharge it into surface water or an artificial rainwater drain; discharge into the public sewer only where no other way of disposing of it is technically possible.","evidenceIds":["e1"]},"conditions":[{"text":"Uncontaminated dewatering water (historical wording).","evidenceIds":["e1"]}],"timing":[{"text":"Historical: the archived Codex consolidation (versions in force on 6 December 2026) heads section 6.2.1 as repealed by BVR 23 December 2011, art. 197, from 31 March 2012, and lists two undated versions of art. 6.2.1.2; the other version reads only '...'. The quoted wording has no start or end date in the archive and is not shown to apply today.","evidenceIds":["e2","e3","e4"]},{"text":"Repealed: art. 197 of the Flemish government decree of 23 December 2011 repeals section 6.2.1 of VLAREM II, consisting of arts. 6.2.1.1 to 6.2.1.4 (art. 6.2.1.2 included); Codex dates that article, and the decree's general commencement, from 31 March 2012.","evidenceIds":["e5"]},{"text":"Commencement of the repeal: under art. 84, 2° of the Special Act of 8 August 1980 on institutional reform, decrees of the community and regional governments become binding from the tenth day after the day of their publication unless they set another term. The decree of 23 December 2011 was published on 21 March 2012 and sets another date only for its arts. 19 and 22 to 25, so art. 197 took effect on 31 March 2012, the date Codex gives.","evidenceIds":["e6"]}],"limitations":["Corrected on 10 December 2026 (P1-079 follow-up): the earlier title and limitations presented this hierarchy as a rule with only a general caveat. Both archived versions of art. 6.2.1.2 are undated (passages p-79530d03b7ff8ccb44d7ba39 and p-6d4d08decd7e29b9eed66276); the section heading in the table of contents (p-b91530af477835aa355d543a) records the repeal of section 6.2.1 by BVR 23 December 2011, art. 197, from 31 March 2012. Codex Vlaanderen open data, read on 10 December 2026, links the '...' version (article version 1187324) to that article 197 as 'Opgeheven bij' from 31 March 2012 and gives the quoted version (1017128) no dates and no relation. Round 3 (10 December 2026): the repealing decree is now archived (flemish-environment-technical-update-decree-2011-12-23, Codex document 1021368, Codex text; Gazette 21 March 2012, numac 2012035294). Its art. 197 (passage p-44b50ab7535ae4b0a658377d), in chapter 3 on amendments of title II of VLAREM, repeals section 6.2.1, consisting of arts. 6.2.1.1 to 6.2.1.4 as amended by the decrees of 19 January 1999, 9 May 2008 and 19 September 2008, so the repeal now rests on the instrument and not only on Codex's annotation. Commencement: the decree has no general commencement article; arts. 218 and 219 (passages p-cf3da914e45c5c1fcfdc19b4 and p-cda405dd6afe0c830bedecd5) set other dates only for arts. 19 and 22 to 25, so art. 197 takes effect under the general rule for publication. Codex dates art. 197 from 31 March 2012, the tenth day after publication on 21 March 2012; that general rule is art. 84, 2° of the Special Act of 8 August 1980 on institutional reform (special-act-institutional-reform-1980-08-08, passage p-1fa46494327cc1183e91413e, quoted as e6 since Fable's review of 10 December 2026): decrees of the community and regional governments become binding from the tenth day after the day of their publication unless they set another term. The archived text of that act is Justel's current consolidation and carries no version dates in the archive; its notes on art. 84 show an amendment of 2024 to 1° (German translation) and none to 2°. The Gazette original of the 2011 decree was not compared. The start date of the quoted wording, and which of the amending decrees named in art. 197 gave it its last form, remain unknown. The only dated quote is e5, the repealing art. 197 (from 31 March 2012), so the version status that legal-review.py reports for this proposition (IN_FORCE) is that of the repeal, not of the quoted historical wording, which is undated and is not in force.","Current rules (different from this wording): for building-site dewatering (subrubric 53.2), the cascade of art. 5.53.6.1.3 §§ 1, 4 and 5, version from 8 April 2025 (lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d); for dewatering water whose discharge is not classified, art. 6.2.2.1.2 § 5, version from 8 April 2025 (lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac), within the scope of section 6.2.2 (lk-a0aeede0-3e44-43cd-99b8-f90a41631124).","Where the current cascade differs: step 1 limits the net pumped volume or returns it to the ground with best available techniques, step 2 adds useful use, step 3 also admits the rainwater part of a separate sewer and the test is reachability under best available techniques rather than 'reasonably possible'; the public sewer is the last step only where no other way is possible under best available techniques (not 'technically impossible'), is barred where a rainwater drain or surface water can be reached via public land with a pipe of at most 200 m from the pump unless the permit says otherwise, takes more than 10 m³ an hour only into a sewer connected to a treatment plant with that plant operator's express consent, and the discharge must not cause flooding for third parties. Non-classified dewatering water may be discharged only as that cascade allows and within pH, BOD5 and suspended-solids limits.","For Flie: do not show this wording as the rule for a site; use the current propositions above, which are themselves unvalidated research.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000037

- inputSha256: `ee3d4ad9380eda670e60374054477aea228e0bbfeae67991f7eef003dbb6e2d0`
- dependencyDigests: `{}`
- passages: p-79530d03b7ff8ccb44d7ba39 (context), p-7625a488441068746ec78ef7 (cited), p-e3bf7d27807d6b9dc89d5a72 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000037","kind":"obligation","title":"VLAREM archived light nuisance prevention","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7625a488441068746ec78ef7","quote":"Onverminderd an­dere reglementaire be­pa­lingen moet men de no­dige maatregelen treffen om lichthinder te voor­komen."}],"actor":{"text":"Party responsible for light nuisance.","evidenceIds":["e1"]},"action":{"text":"Take necessary measures to prevent light nuisance, without prejudice to other regulations.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000054

- inputSha256: `0bc5c44f1fc92cd9ba3710ed828dd43725c73788d5c4e14113be27f8de3eae6d`
- dependencyDigests: `{}`
- passages: p-b9f872d5fc3f326d0f6d7f47 (context), p-c05e259734733020e3ca5643 (cited), p-6dceb3596d9425eb3e4682ad (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000054","kind":"obligation","title":"VLAREM archived combustible dust explosion prevention","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c05e259734733020e3ca5643","quote":"Bij de behandeling van stuivende stof­fen, die door hun aard, korrel­grootte of specifie­ke eigen­schappen aanleiding zouden kunnen geven tot stofex­plosies dienen de nodige voor­zieningen getrof­fen om het ontstaan van stofexplosies te verhinderen of de even­tuele gevolgen ervan te beperken tot de bedrijfs­grens, en de voortplanting ervan naar andere delen van de installatie te beletten."}],"actor":{"text":"Party handling dust-forming substances with explosion potential.","evidenceIds":["e1"]},"action":{"text":"Prevent explosions or limit effects to site boundary and prevent propagation to other installation parts.","evidenceIds":["e1"]},"conditions":[{"text":"Dust characteristics can cause explosions.","evidenceIds":["e1"]}],"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000059

- inputSha256: `75448bd8d784fe6d3ae94594f2a1e83b7441ccbe4e1d8669e4849d3f1988f61a`
- dependencyDigests: `{}`
- passages: p-7b40982828d8ec64ad03fa23 (context), p-da61c8f00bf927f7bcbc6c11 (cited), p-c462901c78f480a5c0c5d1bb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000059","kind":"prohibition","title":"VLAREM archived Heating fuels in protected zones","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da61c8f00bf927f7bcbc6c11","quote":"In de beschermingszones en in de speciale beschermingszones, zoals gedefinieerd in art. 1.1.2. is, onverminderd de bepalingen van dit reglement die voor het hele grondgebied, met inbegrip van bedoelde zones, van toepassing zijn, het gebruik van voor verwarming van gebouwen bestemde brandstof aan volgende regels onderworpen:\na) [de verbranding van turf, van bruinkool en van niet-rookloze kolenagglomeraten is verboden; (verv. B.V.R. 19 januari 1999, art. 43, I: 1 mei 1999) ]\nb) het zwavelgehalte van vloeibare brandstoffen mag niet meer bedragen dan 1 % van het gewicht, ongeacht het type van de gebruikte vloeibare brandstof;\nc) het gehalte aan vluchtige zwavel van vaste brandstoffen mag niet meer bedragen dan 1 % van het gewicht."}],"actor":{"text":"Heating fuel user within the specified zones","evidenceIds":["e1"]},"action":{"text":"Do not use the specified prohibited solid fuels; observe the stated sulfur-content restrictions.","evidenceIds":["e1"]},"conditions":[{"text":"Apply only within the zones and fuel categories specified.","evidenceIds":["e1"]}],"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","The definitions of 'beschermingszone' and 'speciale beschermingszone' in art. 1.1.2 that this rule relies on were re-enacted as points 2° and 18° of the general air-pollution definitions by art. 2, 3°, of the Flemish government decree of 12 September 2025 (Belgisch Staatsblad 25 November 2025), not deferred by its art. 100 and probably in force from 5 December 2025 (start date not recorded): the special protection zone Antwerp now names the sub-municipalities Zwijndrecht and Burcht and no longer Borsbeek; see lk-19e8ad1c-ca99-4be5-b4b4-65aed6aae8da."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000061

- inputSha256: `10da4ed943245e9abeb2673718a0da4f6c52b6fb4ad1c142f1c1f2197125ccda`
- dependencyDigests: `{}`
- passages: p-4d7bf5a75e041d09dcd648fc (context), p-df29bf29e25eeb6d12211992 (cited), p-94bed4ec810fb528563e5e73 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000061","kind":"reference","title":"VLAREM archived Best available techniques factors for existing installations","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-df29bf29e25eeb6d12211992","quote":"Voor bestaande installaties dient bij de toepassing van de eis met betrekking tot het gebruik van de beste beschikbare technieken zoals gesteld in artikel 4.7.0.1. § 1, rekening gehouden met:\n1° de technische kenmerken van de inrichting;\n2° de gebruiksgraad en de residuele levensduur van de inrichting;\n3° de aard en het volume van de verontreinigende emissies van de inrichting;\n4° de wenselijkheid geen overmatige hoge kosten te veroorzaken voor de betrokken inrichting, met name rekening houdende met de economische situatie van de tot de betrokken categorie behorende ondernemingen."}],"actor":{"text":"Authority assessing an existing installation","evidenceIds":["e1"]},"action":{"text":"Consider technical characteristics, utilisation and remaining life, emission nature and volume, and excessive cost relative to the sector.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-f6942fb1a66f21d939c13b5e (context by lk-7016b71a)

```text
ART. 5.30.0.2. (vanaf )
```

### flemish-vlarem-ii-1995 p-490c1a0244a3d3f030797452 (cited by lk-7016b71a)

```text
§ 1. Het is verboden een inrichting die overeenkom­stig één of meer van de subrubrieken 30.2, 30.3, 30.4, 30.5, 30.7, 30.9 en 30.10 van de indelings­lijst in de eerste klasse is inge­deeld, te ex­ploi­teren:
1° die geheel of gedeel­te­lijk gelegen is in een woon­gebied, een water­win­gebied en/of beschermingszone I, II en III;
2° waarvan de bedrijfsgebouwen en/of opslagruimten gelegen zijn op minder dan 100 m afstand van een woonge­bied.
```

### flemish-vlarem-ii-1995 p-89c82018280a6de0ff658e82 (context by lk-7016b71a)

```text
§ 2. De verbodsbepalingen van § 1 gelden niet voor bestaande inrich­tingen of gedeelten ervan.
```

### flemish-vlarem-ii-1995 p-7129ccafae14db76a2b47a44 (context by lk-7016b71a)

```text
§ 1. In de lokalen waarin rubber of rub­beren voor­werpen worden opge­slagen is het ver­boden wand- en plafondbedekking uit te voeren in licht brandba­re materialen, of materialen die bij brand giftige gassen afgeven.
Het gebruik van poreuze materialen is slechts toege­laten wanneer deze zelfdovend zijn (NBN S21 - 203 categorie AO). Een attest, afgeleverd door een des­kundige, de leverancier of de installateur, dient door de exploitant ter inzage gehouden van de toezicht­houden­de ambtenaar.
```

### flemish-vlarem-ii-1995 p-f4c6e7add427974e0a8752f5 (cited by lk-7016b71a)

```text
§ 2. Onverminderd de bepalingen van het Algemeen Reglement op de Elektri­sche Instal­laties dienen de elektrische installaties van de inrichting re­gelmatig gecontroleerd door een ter zake bevoegde deskun­dige. De desbe­treffende keuringsat­tes­ten worden door de exploitant ter inzage gehou­den van de toe­zicht­hou­den­de ambtenaar.
```

### flemish-vlarem-ii-1995 p-93aa58bf82172f74882bb71d (context by lk-7016b71a)

```text
ART. 5.37.0.1. (vanaf )
Voor de uitbating van sloperijen gelden, benevens de algemene en eventuele bijzondere voor-waarden, de sectorale voorwaarden van hoofdstuk 5.2.
```

### flemish-vlarem-ii-1995 p-71769b721271d454f9ad3a02 (context by lk-7016b71a)

```text
ART. 5.53.1.3. (vanaf )
De exploitant neemt alle voorzorgen teneinde schade aan onroerende goederen binnen de invloedsstraal van een grondwaterwinning te vermijden. Indien door het onttrekken van het grondwater zet-tingsgevoelige gronden, inzonderheid veen en turf, ontwaterd kunnen worden, laat hij op zijn kosten voor de ingebruikname van de grondwaterwinning een plaatsbeschrijving uitvoeren van al de constructies gelegen in zettingsgevoelige gronden die door ontwatering een gevaar zijn voor de stabiliteit van deze constructies binnen de invloedszone. Op deze constructies worden zettingsbakens aangebracht en genivelleerd ten opzichte van een referentiepunt buiten de invloedszone. (ing. B.V.R. 19 januari 1999, art. 240, I: 1 mei 1999) ]
```

### flemish-vlarem-ii-1995 p-28087a67bb3a6c2f77d3d958 (cited by lk-7016b71a)

```text
ART. 5.53.2.1. (vanaf )
Het boorgat wordt bovenaan afgedicht om verontreiniging van de grondwaterlagen te voor-komen. Het is verboden om verschillende watervoerende lagen met elkaar in verbinding te brengen, zowel via meerdere filters in één boorgat als via de ruimte tussen de boorput en de wand van het boorgat. Het plaatsen van kleistoppen ter hoogte van de scheidende lagen of het cementeren van de ruimte tussen de ingebrachte buizen en de wand van het boorgat is verplicht. (ing. B.V.R. 19 januari 1999, art. 240, I: 1 mei 1999) ]
```

### flemish-vlarem-ii-1995 p-e3e9f070588e63ce582bb01d (context by lk-7016b71a)

```text
ART. 5.53.4.3. (vanaf )
In het geval van afgesloten watervoerende lagen mag het grondwaterpeil in een centraal aangelegde peilput of bij ontstentenis daarvan in elke grondwaterwinningsput van de grondwaterwinning niet dalen beneden een door de vergunningverlenende overheid bepaald peil (in meters onder het maaiveld). De ver-gunningverlenende overheid kan de plaatsing van een contactelektrode in een centraal aangelegde peilput of bij ontstentenis daarvan in elke grondwaterwinningsput die de winning stillegt wanneer dit peil bereikt wordt, opleggen. (ing. B.V.R. 19 januari 1999, art. 240, I: 1 mei 1999) ]
```

### flemish-vlarem-ii-1995 p-76fa8e39ff9dd555ac127553 (context by lk-7016b71a)

```text
ART. 6.2.1.2. (vanaf )
```

### flemish-vlarem-ii-1995 p-379daac53469eedce8a058f7 (cited by lk-7016b71a, lk-7016b71a)

```text
§ 1. Het is ver­boden huishoudelijk af­val­water te lozen in het gedeelte van een geschei­den rio­lering be­stemd voor de afvoer van hemel­wa­ter. De lozing van hemel­water is verboden in het gedeelte van een gescheiden riolering be­stemd voor de afvoer van afval­water.
```

### flemish-vlarem-ii-1995 p-5169e76334764cb7f9491eec (cited by lk-7016b71a, lk-7016b71a, lk-7016b71a)

```text
§ 2. Het is verboden hemelwater te lozen in de open­bare rio­le­ring wanneer het technisch mo­gelijk of nood­zakelijk is dit hemelwater gescheiden van het afvalwater te lozen in een op­pervlaktewater of een kunstma­tige afvoerweg voor hemelwater.
```

### flemish-vlarem-ii-1995 p-09551c0421e96ed133027ca0 (context by lk-7016b71a, lk-7016b71a, lk-7016b71a)

```text
Algemeen
5bis.19.8.4.13.1.
5bis.19.8.4.13.1. (01/10/2019 - ...)
5bis.19.8.4.13.2.
5bis.19.8.4.13.2. (01/10/2019 - ...)
Stookinstallaties gevoed met vloeibare brandstoffen
5bis.19.8.4.13.3.
5bis.19.8.4.13.3. (01/10/2019 - ...)
Stookinstallaties gevoed met gasvormige brandstoffen
5bis.19.8.4.13.4.
5bis.19.8.4.13.4. (01/10/2019 - ...)
Meetverplichtingen
5bis.19.8.4.13.5.
5bis.19.8.4.13.5. (01/10/2019 - ...)
Subafdeling 5bis.19.8.4.14. Motoren met inwendige verbranding behorende bij elektrische noodgroep
5bis.19.8.4.14.1.
5bis.19.8.4.14.1. (01/10/2019 - ...)
Gasmotoren
5bis.19.8.4.14.2.
5bis.19.8.4.14.2. (01/10/2019 - ...)
```

### flemish-vlarem-ii-1995 p-b91530af477835aa355d543a (cited by lk-7016b71a, lk-7016b71a, lk-7016b71a)

```text
Dieselmotoren
5bis.19.8.4.14.3.
5bis.19.8.4.14.3. (01/10/2019 - ...)
Subafdeling 5bis.19.8.4.15. Elektrische installatie behorende bij elektrische noodgroep
5bis.19.8.4.15.1.
5bis.19.8.4.15.1. (01/10/2019 - ...)
5bis.19.8.4.15.2.
5bis.19.8.4.15.2. (01/10/2019 - ...)
5bis.19.8.4.15.3.
5bis.19.8.4.15.3. (01/10/2019 - ...)
DEEL 6 MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN
HOOFDSTUK 6.1. TOEPASSINGSGEBIED VAN DE MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN
6.1.0.1.
6.1.0.1. (23/02/2017 - ...)
6.1.0.2.
6.1.0.2. (01/01/2019 - ...)
6.1.0.3.
6.1.0.3. (25/06/2009 - ...)
HOOFDSTUK 6.2. BEHEERSING VAN OPPERVLAKTEWATERVERONTREINIGING
Afdeling 6.2.1. [... (opgeh. BVR 23 december 2011, art. 197, I: 31 maart 2012)]
```

### flemish-vlarem-ii-1995 p-f4a738f4a0c32c6646e41b2e (cited by lk-7016b71a, lk-7016b71a, lk-7016b71a)

```text
6.2.1.1.
6.2.1.1. (31/03/2012 - ...)
6.2.1.2.
6.2.1.2. (... - ...)
6.2.1.2. (... - ...)
6.2.1.3.
6.2.1.3. (31/03/2012 - ...)
6.2.1.4.
6.2.1.4. (31/03/2012 - ...)
Afdeling 6.2.2. Niet-ingedeelde lozingen van hemelwater, van bemalingswater, van huishoudelijk afvalwater afkomstig van woongelegenheden en van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, [met een debiet van maximaal 600 m3/jaar (verv. BVR 23 december 2011, art. 198, I: 31 maart 2012)] in een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld
Subafdeling 6.2.2.1. Algemeen
6.2.2.1.1.
6.2.2.1.1. (04/10/2014 - ...)
6.2.2.1.2.
6.2.2.1.2. (08/04/2025 - ...)
Subafdeling 6.2.2.2. De lozing van huishoudelijk afvalwater in het centrale gebied of het collectief geoptimaliseerde buitengebied
6.2.2.2.1.
6.2.2.2.1. (05/09/2016 - ...)
Subafdeling 6.2.2.3. De lozing van huishoudelijk afvalwater in het collectief te optimaliseren buitengebied
6.2.2.3.1.
```

### flemish-vlarem-ii-1995 p-b749efec27c5d65606202d98 (context by lk-7016b71a, lk-7016b71a, lk-7016b71a)

```text
6.2.2.3.1. (05/09/2016 - ...)
Subafdeling 6.2.2.4. De lozing van huishoudelijk afvalwater in het individueel te optimaliseren buitengebied
6.2.2.4.1.
6.2.2.4.1. (23/02/2017 - ...)
Subafdeling 6.2.2.5. Werking en onderhoud van individuele voorbehandelingsinstallaties
6.2.2.5.1.
6.2.2.5.1. (04/10/2014 - ...)
[Afdeling 6.2.3. Lozing van bedrijfsafvalwater afkomstig van zwembaden (ing. BVR 7 juni 2013, art. 198, I: 20 september 2013)]
6.2.3.1.
6.2.3.1. (20/09/2013 - ...)
HOOFDSTUK 6.3. BEHEERSING VAN HINDER DOOR LICHT
6.3.0.1.
6.3.0.1. (... - ...)
6.3.0.2.
6.3.0.2. (... - ...)
6.3.0.3.
6.3.0.3. (... - ...)
6.3.0.4.
6.3.0.4. (... - ...)
6.3.0.5.
```

### flemish-vlarem-ii-1995 p-f23aefc5662f85a6e11b0703 (context by lk-7016b71a, lk-7016b71a, lk-7016b71a)

```text
ART. 6.2.1.1. (vanaf 2012-03-31)
...
```

### flemish-vlarem-ii-1995 p-6d4d08decd7e29b9eed66276 (cited by lk-7016b71a, lk-7016b71a, lk-7016b71a)

```text
ART. 6.2.1.2. (vanaf )
...
```

### flemish-vlarem-ii-1995 p-6919978d6af842816898b81e (context by lk-7016b71a, lk-7016b71a, lk-7016b71a)

```text
ART. 6.2.1.3. (vanaf 2012-03-31)
...
```

### flemish-environment-technical-update-decree-2011-12-23 p-8fc59bd65a745cd0f7e4ec24 (context by lk-7016b71a, lk-7016b71a, lk-7016b71a)

```text
Artikel 5bis.19.8.4.13.5, § 2, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 15 september 2006, wordt paragraaf 2 vervangen door wat volgt :
« § 2. Die metingen zijn niet vereist voor stof als het gaat om in hoofdzaak met gasvormige brandstoffen gevoede stookinstallaties. »
```

### flemish-environment-technical-update-decree-2011-12-23 p-44b50ab7535ae4b0a658377d (cited by lk-7016b71a, lk-7016b71a, lk-7016b71a)

```text
ART. 197. (vanaf 2012-03-31)
In hetzelfde besluit wordt afdeling 6.2.1, die bestaat uit artikel 6.2.1.1 tot en met artikel 6.2.1.4, gewijzigd bij de besluiten van de Vlaamse Regering van 19 januari 1999, 9 mei 2008 en 19 september 2008, opgeheven.
```

### flemish-environment-technical-update-decree-2011-12-23 p-b6ab144842a5066600edded9 (context by lk-7016b71a, lk-7016b71a, lk-7016b71a)

```text
ART. 198. (vanaf 2012-03-31)
In het opschrift van afdeling 6.2.2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 9 mei 2008, wordt de zinsnede « met een biologisch afbreekbare organische belasting van maximum 20 inwonersequivalenten » vervangen door de zinsnede « met een debiet van maximaal 600 m3/jaar ».
```

### special-act-institutional-reform-1980-08-08 p-cc6ee01ba2629ecd67edd4db (context by lk-7016b71a, lk-7016b71a, lk-7016b71a)

```text
Art. 83. � 1. De (Regering), in de tot de bevoegdheid van de Gemeenschap of het Gewest behorende aangelegenheden : <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
1� Beraadslaagt over ieder ontwerp van decreet of van koninklijk besluit of besluit, al naar het geval;
2� Stelt de bestemming van de begrotingskredieten voor;
3� Ontwerpt en co�rdineert het beleid van de Gemeenschap of het Gewest.
� 2. Het beraad in de (Regering) komt in de plaats van het bij wet of koninklijk besluit voorgeschreven overleg in de Ministerraad of in een nationaal Ministercomit�, telkens als het om een zaak gaat die tot de bevoegdheid van de (Regering) behoort. <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
� 3. De bevoegdheden toegewezen aan een Minister bij wet, bij decreet of bij koninklijk besluit, worden uitgeoefend door de (Regering), telkens als het om een zaak gaat die tot de bevoegdheid van deze laatste behoort. <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
Afdeling 4. _ Bekendmaking en inwerkingtreding van de besluiten.
```

### special-act-institutional-reform-1980-08-08 p-1fa46494327cc1183e91413e (cited by lk-7016b71a, lk-7016b71a, lk-7016b71a)

```text
Art. 84.De bekendmaking en de inwerkingtreding van de besluiten van de (Regeringen) geschieden als volgt : <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
1� De besluiten van de (Regeringen) worden in het Belgisch Staatsblad bekendgemaakt met een vertaling in het Frans of in het Nederlands, naargelang van het geval. De besluiten van de (Waalse Regering) worden bekendgemaakt met bovendien een vertaling in het Duits. [1 Bij het verrichten van het vertaalwerk in het Duits houdt men rekening met de regels inzake terminologie zoals het bevoegde orgaan van de Duitstalige Gemeenschap ze heeft vastgelegd.]1 <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
Wanneer zij geen belang hebben voor de algemeenheid van de burgers, mogen de in het eerste lid bedoelde besluiten evenwel bij uittreksel bekendgemaakt worden of het voorwerp zijn van een gewone vermelding in het Belgisch Staatsblad; wanneer hun bekendmaking geen openbaar nut heeft, mag daarvan afgezien worden.
2� De besluiten worden verbindend vanaf de tiende dag na die van hun bekendmaking, tenzij zij een andere termijn bepalen.
De besluiten waarvan kennis is gegeven aan de belanghebbenden, worden verbindend zodra daarvan kennis is gegeven of vanaf de bekendmaking, als deze voorafgaat.
----------
(1)<W 2024-01-24/05, art. 4, 061; Inwerkingtreding : 01-02-2024>
```

### special-act-institutional-reform-1980-08-08 p-c2f8bcc6679ec37218cf662c (context by lk-7016b71a, lk-7016b71a, lk-7016b71a)

```text
Art. 85. (opgeheven) <W 1993-07-16/30, art. 64, � 1, 006; Inwerkingtreding : 1993-07-30>
```

### flemish-vlarem-ii-1995 p-79530d03b7ff8ccb44d7ba39 (cited by lk-7016b71a, lk-7016b71a, lk-7016b71a)

```text
§ 3. Niet-verontreinigd bema­lingswater dient bij voor­keur opnieuw in de bodem gebracht te worden. Wan­neer het in de bodem brengen redelijkerwijze niet mo­gelijk is, moet dit niet-ver­ontreinigd bema­lingswa­ter ge­loosd worden in een oppervlak­tewater of een kunst­matige af­voerweg voor hemelwater. Het lozen in de openbare riolering is slechts toegestaan wanneer het technisch onmogelijk is zich op een an­dere ma­nier van dit water te ontdoen.
```

### flemish-vlarem-ii-1995 p-7625a488441068746ec78ef7 (cited by lk-7016b71a, lk-7016b71a)

```text
ART. 6.3.0.1. (vanaf )
Onverminderd an­dere reglementaire be­pa­lingen moet men de no­dige maatregelen treffen om lichthinder te voor­komen.
```

### flemish-vlarem-ii-1995 p-e3bf7d27807d6b9dc89d5a72 (context by lk-7016b71a)

```text
ART. 7.1.1.1. (vanaf )
(niet opgenomen)
(Wijzigt het besluit van de Vlaamse regering van 6 febru­ari 1991 houdende vaststelling van het Vlaams reglement be­treffen­de de milieuvergun­ning)
```

### flemish-vlarem-ii-1995 p-b9f872d5fc3f326d0f6d7f47 (context by lk-7016b71a)

```text
§ 2. De drenkvloeistoffen worden klaargemaakt en gebruikt in ge­schikte kuipen, ontworpen en gebouwd volgens een code van goede praktijk, reke­ning hou­dend met de eigenschap­pen van deze vloeistoffen.
```

### flemish-vlarem-ii-1995 p-c05e259734733020e3ca5643 (cited by lk-7016b71a)

```text
ART. 5.29.0.2. (vanaf )
Bij de behandeling van stuivende stof­fen, die door hun aard, korrel­grootte of specifie­ke eigen­schappen aanleiding zouden kunnen geven tot stofex­plosies dienen de nodige voor­zieningen getrof­fen om het ontstaan van stofexplosies te verhinderen of de even­tuele gevolgen ervan te beperken tot de bedrijfs­grens, en de voortplanting ervan naar andere delen van de installatie te beletten.
```

### flemish-vlarem-ii-1995 p-6dceb3596d9425eb3e4682ad (context by lk-7016b71a)

```text
ART. 5.30.1.2. (vanaf )
[De afstandsregels vermeld in artikel 5.30.0.2, § 1, 2°, zijn van toepassing, tenzij anders bepaald in de vergunning. (verv. B.V.R. 21 maart 2003, art. 4, I: 11 augustus 2003)]
```

### flemish-vlarem-ii-1995 p-7b40982828d8ec64ad03fa23 (context by lk-7016b71a)

```text
ART. 4.1.9.1.5. (vanaf )
De exploitant is gehouden het nodige te doen opdat de milieucoördinator zijn taak naar behoren kan vervullen. Hij stelt hem hulppersoneel, lokalen, materiaal en middelen ter beschikking voor zover vereist.
De milieucoördinator die een werknemer is van de exploitant, mag geen nadeel ondervinden van de taak die hij als milieucoördinator vervult. (ing. B.V.R. 26 juni 1996, art. 9, I: 3 juli 1996) ]
```

### flemish-vlarem-ii-1995 p-da61c8f00bf927f7bcbc6c11 (cited by lk-7016b71a)

```text
ART. 4.4.1.2. (vanaf )
In de beschermingszones en in de speciale beschermingszones, zoals gedefinieerd in art. 1.1.2. is, onverminderd de bepalingen van dit reglement die voor het hele grondgebied, met inbegrip van bedoelde zones, van toepassing zijn, het gebruik van voor verwarming van gebouwen bestemde brandstof aan volgende regels onderworpen:
a) [de verbranding van turf, van bruinkool en van niet-rookloze kolenagglomeraten is verboden; (verv. B.V.R. 19 januari 1999, art. 43, I: 1 mei 1999) ]
b) het zwavelgehalte van vloeibare brandstoffen mag niet meer bedragen dan 1 % van het gewicht, ongeacht het type van de gebruikte vloeibare brandstof;
c) het gehalte aan vluchtige zwavel van vaste brandstoffen mag niet meer bedragen dan 1 % van het gewicht.
```

### flemish-vlarem-ii-1995 p-c462901c78f480a5c0c5d1bb (context by lk-7016b71a)

```text
ART. 4.4.5.2. (vanaf )
Maatregelen bij smog
Gedurende de periodes van wegens ongunstige meteorologische omstandigheden tijdelijk verhoogde luchtverontreiniging dient de exploitant van een in artikel 4.4.5.1. bedoelde inrichting alle mogelijke maatregelen te treffen om de emissies van verontreinigende stoffen maximaal te beperken. Deze maatregelen zullen inzonderheid betrekking hebben op:
1° de tijdelijke beperking van produktieprocessen alsook van verbrandingsprocessen die aanleiding geven tot bedoelde emissies;
2° de tijdelijke overschakeling naar zwavelarme brandstof en zo mogelijk naar aardgas als brandstof;
3° de tijdelijke opschorting van uitstelbare luchtverontreinigende activiteiten;
4° het uitstellen van het opstarten van bepaalde processen wanneer dit met een extra emissie zou gepaard gaan.
```

### flemish-vlarem-ii-1995 p-4d7bf5a75e041d09dcd648fc (context by lk-7016b71a)

```text
ART. 4.6.0.4. (vanaf )
Lichtreclame mag de normale intensiteit van de openbare verlichting niet overtreffen.
```

### flemish-vlarem-ii-1995 p-df29bf29e25eeb6d12211992 (cited by lk-7016b71a)

```text
ART. 4.7.0.2. (vanaf )
Voor bestaande installaties dient bij de toepassing van de eis met betrekking tot het gebruik van de beste beschikbare technieken zoals gesteld in artikel 4.7.0.1. § 1, rekening gehouden met:
1° de technische kenmerken van de inrichting;
2° de gebruiksgraad en de residuele levensduur van de inrichting;
3° de aard en het volume van de verontreinigende emissies van de inrichting;
4° de wenselijkheid geen overmatige hoge kosten te veroorzaken voor de betrokken inrichting, met name rekening houdende met de economische situatie van de tot de betrokken categorie behorende ondernemingen.
```

### flemish-vlarem-ii-1995 p-94bed4ec810fb528563e5e73 (context by lk-7016b71a)

```text
ART. 4.8.0.1. (vanaf )
[... (opgeh. B.V.R. 5 december 2003, art. 10.2.1, I: 1 juni 2004) ]
```

