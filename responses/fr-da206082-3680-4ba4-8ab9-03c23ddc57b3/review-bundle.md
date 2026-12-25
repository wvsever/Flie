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
  "seconds": 10.9,
  "detail": "run by the remote factory executor at 7af0f307c027db97ebf94c2d997fabf9b4083058"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.5,
  "detail": "run by the remote factory executor at 7af0f307c027db97ebf94c2d997fabf9b4083058"
 }
]
```

## lk-26809330-af43-4a4c-b272-767107832885

- inputSha256: `6b722ab7a28158ccc9d50461febf9c3b24668048add79fd3041be8edb413971c`
- dependencyDigests: `{"lk-2d59dacc-316d-43b8-8aa5-df50206d408b": "74c728d10c009605b1d6a888095cb88e64f89a7ba9b7a19aa8c25d1d5b7395f5"}`
- passages: flemish-energy-decree-2010/p-cecdc5700d4b124c4a10ce32 (context), flemish-energy-decree-2010/p-90dfdb131f812d849c0c7bc2 (cited), flemish-energy-decree-2010/p-cddfc91c6c86e121c0db5633 (context), flemish-energy-decree-2010/p-7f474f39f87c56e8e5237458 (context), flemish-energy-decree-2010/p-9e23a406631f1739405a0ee7 (cited), flemish-energy-decree-2010/p-96007c69d09fd61d224daf8b (context), flemish-energy-decree-2010/p-7879e97f303e07a246d87543 (context), flemish-energy-decree-2010/p-2390aefe683dad093559bc8c (cited), flemish-energy-decree-2010/p-88287c8ca7f8844a161b441e (context), flemish-energy-negative-prices-amendment-2026-09-11/p-abf8cd4186c1810f33ac6f25 (context), flemish-energy-negative-prices-amendment-2026-09-11/p-923d4e83d916477823739f3f (cited), flemish-energy-negative-prices-amendment-2026-09-11/p-a6a3363f70ac64f5cd87eb51 (cited), flemish-energy-negative-prices-amendment-2026-09-11/p-02d968e15785b16773c49b09 (context), flemish-energy-negative-prices-amendment-2026-09-11/p-80e1b45ce9aa9418908553fd (context), flemish-energy-negative-prices-amendment-2026-09-11/p-af08705a3e8baaa83f72ac03 (cited), flemish-energy-negative-prices-amendment-2026-09-11/p-4617250ed6ff00c586262c7b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-26809330-af43-4a4c-b272-767107832885","kind":"financial","title":"Flemish Energy Order (Energiebesluit) of 19 November 2010, art. 6.1.3/2, third to fifth paragraphs (version from 1 January 2027, for all new and ongoing projects): where production during negative-price periods cannot be derived unambiguously from the network operator's meter readings, or the metering is not impartial, it may be set by a conservative estimate with a factor f of 4 (standard files), 1 (wind) or 0.5 (biogas, biomass or hydropower)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-90dfdb131f812d849c0c7bc2","versionId":"1551287","versionStart":"2027-01-01","quote":"Wanneer de hoeveelheid elektriciteit geproduceerd door de betreffende installatie gedurende de periodes waarin de day-ahead prijzen op de Belgische spotmarkt gedurende minstens een kwartier negatief waren door de beheerder van het net niet eenduidig kan worden berekend op basis van door de beheerder van het net uitgelezen metingen, kan door de beheerder van het net in geval van standaarddossiers en door het VEKA in het geval van expertisedossiers, een conservatieve inschatting worden toegepast om de productie tijdens de periodes van negatieve elektriciteitsprijzen te bepalen in uitvoering van dit artikel."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-90dfdb131f812d849c0c7bc2","versionId":"1551287","versionStart":"2027-01-01","quote":"De conservatieve inschatting van de hoeveelheid elektriciteit geproduceerd door de betreffende installatie gedurende periodes waarin de day-ahead prijzen op de Belgische spotmarkt gedurende minstens een kwartier negatief waren, vermeld in het derde lid, wordt maandelijks berekend door de totale hoeveelheid elektriciteit geproduceerd door de installatie gedurende de betreffende maand te vermenigvuldigen met de verhouding tussen het aantal uren waarin de day-ahead prijzen op de Belgische spotmarkt gedurende minstens een kwartier negatief waren en het totale aantal uren in die maand, en vervolgens met een factor f die afhankelijk is van de technologie. Voor standaarddossiers is f gelijk aan 4, voor expertisedossiers op basis van windenergie is f gelijk aan 1 en voor expertisedossiers op basis van biogas, biomassa of waterkracht is f gelijk aan 0,5."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-90dfdb131f812d849c0c7bc2","versionId":"1551287","versionStart":"2027-01-01","quote":"Als het VEKA vaststelt dat de netbeheerder of de transmissienetbeheerder, die conform artikel 6.1.9 voor een productie-installatie meetgegevens aan het VEKA bezorgt, niet onpartijdig is ten aanzien van de certificaatgerechtigde, of als de certificaatgerechtigde de meetgegevens rechtstreeks aan het VEKA bezorgt conform artikel 6.1.9, kan het VEKA een conservatieve inschatting toepassen om de productie tijdens de periodes van negatieve prijzen te bepalen in uitvoering van dit artikel. Daarbij wordt de conservatieve inschatting vermeld in het vierde lid toegepast."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-90dfdb131f812d849c0c7bc2","versionId":"1551287","versionStart":"2027-01-01","quote":"De regeling, vermeld in het eerste tot en met het zesde lid, is niet van toepassing op groenestroomproductie-installaties met een bruto nominaal elektrisch vermogen lager dan 400 kW zoals bepaald in de beslissing van het VEKA, vermeld in artikel 6.1.2, § 2, voor expertisedossiers of zoals geregistreerd bij de behandeling van de aanvraag voor standaarddossiers. Voor groenestroomproductie-installaties die vanaf 1 januari 2026 in dienst worden genomen, is de regeling, vermeld in het eerste tot en met het zesde lid, niet van toepassing op installaties met een bruto nominaal elektrisch vermogen lager dan 200 kW zoals bepaald in de beslissing van het VEKA, vermeld in artikel 6.1.2, § 2, voor expertisedossiers of zoals geregistreerd bij de behandeling van de aanvraag voor standaarddossiers."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-9e23a406631f1739405a0ee7","versionId":"1552302","versionStart":"2027-01-01","quote":"97/1° standaarddossier: dossier inzake de aanvraag tot toekenning van groenestroomcertificaten en garanties van oorsprong aan een installatie die elektriciteit produceert uit zonne-energie, met inbegrip van de wijzigingen, rapporteringen en controles in dit dossier na de goedkeuring ervan;"},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-2390aefe683dad093559bc8c","versionId":"1552302","versionStart":"2027-01-01","quote":"40° /3/1° expertisedossier: een dossier over de aanvraag tot toekenning van groenestroomcertificaten, warmte-krachtcertificaten en garanties van oorsprong aan een warmte-krachtinstallatie of installatie die elektriciteit produceert uit hernieuwbare energiebronnen, met uitzondering van zonne-energie, met inbegrip van de wijzigingen, rapporteringen en controles in dit dossier na de goedkeuring ervan;"},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-90dfdb131f812d849c0c7bc2","versionId":"1551287","versionStart":"2027-01-01","quote":"Voor standaarddossiers en expertisedossiers, worden geen groenestroomcertificaten toegekend voor de productie gedurende de periodes waarin de day-ahead prijzen op de Belgische spotmarkt negatief zijn gedurende minstens een kwartier."},{"id":"e8","sourceId":"flemish-energy-negative-prices-amendment-2026-09-11","passageId":"p-923d4e83d916477823739f3f","quote":"Artikel 6.1.3/2 en artikel 6.2.3/1 van het Energiebesluit van 19 november 2010, zoals gewijzigd bij artikel 1 en artikel 2 van dit besluit, zijn vanaf 1 januari 2027 van toepassing op alle nieuwe en lopende projecten, ongeacht de startdatum ervan."},{"id":"e9","sourceId":"flemish-energy-negative-prices-amendment-2026-09-11","passageId":"p-a6a3363f70ac64f5cd87eb51","quote":"Dit besluit treedt in werking op 1 januari 2027."},{"id":"e10","sourceId":"flemish-energy-negative-prices-amendment-2026-09-11","passageId":"p-af08705a3e8baaa83f72ac03","quote":"2° tussen het tweede en het derde lid worden drie leden ingevoegd, die luiden als volgt:"}],"actor":{"text":"The network operator for standard files (solar); VEKA for expertise files.","evidenceIds":["e1","e3","e5","e6"]},"action":{"text":"May apply a conservative estimate of the production in negative-price periods: total production of the month, times the number of hours with negative day-ahead prices during at least a quarter of an hour divided by the total number of hours of the month, times factor f.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Ground 1: the production in those periods cannot be calculated unambiguously from the readings taken by the network operator.","evidenceIds":["e1"]},{"text":"Ground 2 (VEKA): the network or transmission operator that supplies the data under art. 6.1.9 is not impartial towards the certificate holder, or the certificate holder supplies the data directly to VEKA under art. 6.1.9.","evidenceIds":["e3"]},{"text":"Projects covered: from 1 January 2027 all new and ongoing projects, whatever their start date (art. 3 of the Flemish government decree of 11 September 2026).","evidenceIds":["e8"]}],"exceptions":[{"text":"Not for installations excluded by the seventh paragraph: below 400 kW, or below 200 kW if commissioned from 1 January 2026.","evidenceIds":["e4"]}],"timing":[{"text":"Calculated per month. Applies from 1 January 2027; the version to 31 December 2026 has no such estimate, because the decree of 11 September 2026 inserted the third to fifth paragraphs.","evidenceIds":["e2","e10","e9"]}],"quantities":[{"text":"Factor f: 4 for standard files; 1 for expertise files based on wind energy; 0.5 for expertise files based on biogas, biomass or hydropower.","evidenceIds":["e2"]}],"limitations":["Read on the archived consolidated text of the Flemish Codex; not compared with the Belgian Official Gazette. The start on 1 January 2027 is confirmed by art. 4 of the decree of 11 September 2026. The version to 31 December 2026 is lk-62477b7a-ac87-437d-ba62-9c869c834b7e.","Future law on the date of this record (25 December 2026). It is a power ('kan'), not an automatic consequence. No factor is given for other technologies.","Practical point: a certificate holder with readings per quarter of an hour taken by the network operator avoids ground 1; what metering suffices is not defined in the text read.","The decree of 11 September 2026 has no express rule on production months before 2027 that are settled after 31 December 2026; how they are treated is UNKNOWN.","Concerns the owner of a production installation (for a construction company: its own installation on a yard, depot or building), not a contractor as installer.","Research record only: no executable rule, eligibility decision or government submission."],"relationships":[{"type":"DEPENDS_ON","target":"lk-2d59dacc-316d-43b8-8aa5-df50206d408b","evidenceIds":["e1","e7"],"note":"The estimate determines the production that the award rule of the first and sixth paragraphs removes."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e1","e8","e9"],"note":"Art. 4 of the decree of 11 September 2026 sets entry into force on 1 January 2027 and art. 3 applies the article from that date to all new and ongoing projects."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version from 1 January 2027 shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-3649200b-a22c-45b5-b8e6-d832b8d51c21

- inputSha256: `680ee9c4c3dddbc0070afd242fd18bea8238e86c6da9a4852d205a0c499fda4a`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e8e9ccdbc3482429f339e048 (context), flemish-vlarem-ii-1995/p-3649200ba22cc5b5e8e6d832 (cited), flemish-vlarem-ii-1995/p-6c350a43fa02988eb67a60c7 (context), flemish-vlarem-ii-1995/p-504e52366d15d5a8e253f2ab (context), flemish-vlarem-ii-1995/p-4c13b371ebebfbed3a0a77cd (cited), flemish-vlarem-ii-1995/p-906ba682b5d3ea8c33b64ca0 (context), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-a78acb17fb6b870a69317541 (context), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-c9d314b0245f46dd32ca2225 (cited), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-4b46e1205ecb04117ad12ed5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3649200b-a22c-45b5-b8e6-d832b8d51c21","kind":"deadline","title":"VLAREM II art. 5.4.3.2.5 (coating of vehicles outside the factory, for repair, protection or decoration): art. 5.4.3.2.3, § 4 (dust emission report for spraying) has applied to this activity since 1 January 2010; the start date has passed and the rule still applies","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3649200ba22cc5b5e8e6d832","versionStart":"2009-09-07","quote":"Voor de activiteit « aanbrengen van een coating op voertuigen of een deel daarvan als onderdeel van de reparatie, de bescherming of de decoratie van voertuigen buiten de fabriek » geldt artikel 5.4.3.2.3, § 4, pas vanaf 1 januari 2010."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4c13b371ebebfbed3a0a77cd","versionStart":"2019-10-01","quote":"§ 4. In afwijking van de algemene bepalingen inzake meetstrategie zijn periodieke meetverplichtingen voor het spuiten niet vereist als de exploitant een verslag ter beschikking van de toezichthouder houdt, waarin aangetoond wordt dat aan de emissiegrenswaarde van 10 mg/Nm3 voor het spuiten, vermeld in paragraaf 3, voldaan is."},{"id":"e3","sourceId":"flemish-environment-agriculture-amendment-decree-2019-05-03-codex","passageId":"p-c9d314b0245f46dd32ca2225","versionStart":"2019-10-01","quote":"wordt de zin \"Voor elke spuitcabine houdt de exploitant een verslag ter beschikking van de toezichthoudende overheid"}],"actor":{"text":"Party performing vehicle refinishing outside the factory","evidenceIds":["e1"]},"action":{"text":"Art. 5.4.3.2.3, § 4 applies to this activity only from 1 January 2010. That date has passed, so § 4 applies today.","evidenceIds":["e1"]},"conditions":[{"text":"Content of § 4 in the version from 1 October 2019: no periodic measuring duty for spraying if the operator keeps a report for the supervisor showing that the emission limit of 10 mg/Nm³ for spraying is met. Before that change, § 4 required a report for each spray booth.","evidenceIds":["e2","e3"]}],"timing":[{"text":"1 January 2010 (start date, passed). Art. 5.4.3.2.5 has no end date.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule.","The date is a past start date, not a new deadline, and it does not end the rule. Only the first sentence of § 4 is quoted; the rest of § 4 (who draws up the report and what it contains) is not stated here. The complete wording that applied in 2010 is not archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-01-01","evidenceIds":["e1"],"note":"Date named in VLAREM II art. 5.4.3.2.5 itself. The article is archived in its version from 7 September 2009. The present wording of art. 5.4.3.2.3, § 4 is from 1 October 2019."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000034

- inputSha256: `c7d09832f222579fbcdfde5912814ed6d2310ed0cfadf1e777f083afc8125948`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-76fa8e39ff9dd555ac127553 (context), flemish-vlarem-ii-1995/p-379daac53469eedce8a058f7 (cited), flemish-vlarem-ii-1995/p-5169e76334764cb7f9491eec (context), flemish-vlarem-ii-1995/p-09551c0421e96ed133027ca0 (context), flemish-vlarem-ii-1995/p-b91530af477835aa355d543a (cited), flemish-vlarem-ii-1995/p-f4a738f4a0c32c6646e41b2e (cited), flemish-vlarem-ii-1995/p-b749efec27c5d65606202d98 (context), flemish-vlarem-ii-1995/p-f23aefc5662f85a6e11b0703 (context), flemish-vlarem-ii-1995/p-6d4d08decd7e29b9eed66276 (cited), flemish-vlarem-ii-1995/p-6919978d6af842816898b81e (context), flemish-environment-technical-update-decree-2011-12-23/p-8fc59bd65a745cd0f7e4ec24 (context), flemish-environment-technical-update-decree-2011-12-23/p-44b50ab7535ae4b0a658377d (cited), flemish-environment-technical-update-decree-2011-12-23/p-b6ab144842a5066600edded9 (context), special-act-institutional-reform-1980-08-08/p-cc6ee01ba2629ecd67edd4db (context), special-act-institutional-reform-1980-08-08/p-1fa46494327cc1183e91413e (cited), special-act-institutional-reform-1980-08-08/p-c2f8bcc6679ec37218cf662c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000034","kind":"prohibition","title":"Historical, repealed wording of VLAREM II art. 6.2.1.2 § 1 (undated version; section 6.2.1 repealed by art. 197 of the Flemish government decree of 23 December 2011, from 31 March 2012 according to Codex): no domestic wastewater into the rainwater part of a separate sewer and no rainwater into its wastewater part; not a current rule, and no direct current counterpart for non-classified discharges was found in the archived VLAREM II","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-379daac53469eedce8a058f7","quote":"§ 1. Het is ver­boden huishoudelijk af­val­water te lozen in het gedeelte van een geschei­den rio­lering be­stemd voor de afvoer van hemel­wa­ter. De lozing van hemel­water is verboden in het gedeelte van een gescheiden riolering be­stemd voor de afvoer van afval­water."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b91530af477835aa355d543a","quote":"Afdeling 6.2.1. [... (opgeh. BVR 23 december 2011, art. 197, I: 31 maart 2012)]"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f4a738f4a0c32c6646e41b2e","quote":"6.2.1.2.\n6.2.1.2. (... - ...)\n6.2.1.2. (... - ...)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6d4d08decd7e29b9eed66276","quote":"ART. 6.2.1.2. (vanaf )\n..."},{"id":"e5","sourceId":"flemish-environment-technical-update-decree-2011-12-23","passageId":"p-44b50ab7535ae4b0a658377d","versionStart":"2012-03-31","quote":"In hetzelfde besluit wordt afdeling 6.2.1, die bestaat uit artikel 6.2.1.1 tot en met artikel 6.2.1.4, gewijzigd bij de besluiten van de Vlaamse Regering van 19 januari 1999, 9 mei 2008 en 19 september 2008, opgeheven."},{"id":"e6","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-1fa46494327cc1183e91413e","quote":"De besluiten worden verbindend vanaf de tiende dag na die van hun bekendmaking, tenzij zij een andere termijn bepalen."}],"actor":{"text":"Discharger using a separate sewer, under the historical wording only.","evidenceIds":["e1"]},"action":{"text":"Under the historical wording only: do not discharge domestic wastewater into the rainwater part of a separate sewer, nor rainwater into its wastewater part.","evidenceIds":["e1"]},"timing":[{"text":"Historical: the archived Codex consolidation (versions in force on 6 December 2026) heads section 6.2.1 as repealed by BVR 23 December 2011, art. 197, from 31 March 2012, and lists two undated versions of art. 6.2.1.2; the other version reads only '...'. The quoted wording has no start or end date in the archive and is not shown to apply today.","evidenceIds":["e2","e3","e4"]},{"text":"Repealed: art. 197 of the Flemish government decree of 23 December 2011 repeals section 6.2.1 of VLAREM II, consisting of arts. 6.2.1.1 to 6.2.1.4 (art. 6.2.1.2 included); Codex dates that article, and the decree's general commencement, from 31 March 2012.","evidenceIds":["e5"]},{"text":"Commencement of the repeal: under art. 84, 2° of the Special Act of 8 August 1980 on institutional reform, decrees of the community and regional governments become binding from the tenth day after the day of their publication unless they set another term. The decree of 23 December 2011 was published on 21 March 2012 and sets another date only for its arts. 19 and 22 to 25, so art. 197 took effect on 31 March 2012, the date Codex gives.","evidenceIds":["e6"]}],"limitations":["Corrected on 10 December 2026 (P1-079 follow-up, as for lk-7016b71a-2f4a-42a2-af92-000000000036): the earlier title and limitations presented this wording as a rule with only a general caveat. Both archived versions of art. 6.2.1.2 are undated (passages p-379daac53469eedce8a058f7 and p-6d4d08decd7e29b9eed66276); the section heading in the table of contents (p-b91530af477835aa355d543a) records the repeal of section 6.2.1 by BVR 23 December 2011, art. 197, from 31 March 2012. Codex Vlaanderen open data, read on 10 December 2026, links the '...' version (article version 1187324) to that article 197 as 'Opgeheven bij' from 31 March 2012 and gives the quoted version (1017128) no dates and no relation. Round 3 (10 December 2026): the repealing decree is now archived (flemish-environment-technical-update-decree-2011-12-23, Codex document 1021368, Codex text; Gazette 21 March 2012, numac 2012035294). Its art. 197 (passage p-44b50ab7535ae4b0a658377d), in chapter 3 on amendments of title II of VLAREM, repeals section 6.2.1, consisting of arts. 6.2.1.1 to 6.2.1.4 as amended by the decrees of 19 January 1999, 9 May 2008 and 19 September 2008, so the repeal now rests on the instrument and not only on Codex's annotation. Commencement: the decree has no general commencement article; arts. 218 and 219 (passages p-cf3da914e45c5c1fcfdc19b4 and p-cda405dd6afe0c830bedecd5) set other dates only for arts. 19 and 22 to 25, so art. 197 takes effect under the general rule for publication. Codex dates art. 197 from 31 March 2012, the tenth day after publication on 21 March 2012; that general rule is art. 84, 2° of the Special Act of 8 August 1980 on institutional reform (special-act-institutional-reform-1980-08-08, passage p-1fa46494327cc1183e91413e, quoted as e6): decrees of the community and regional governments become binding from the tenth day after the day of their publication unless they set another term. The archived text of that act is Justel's current consolidation and carries no version dates in the archive; its notes on art. 84 show an amendment of 2024 to 1° (German translation) and none to 2°. The Gazette original of the 2011 decree was not compared. The start date of the quoted wording, and which of the amending decrees named in art. 197 gave it its last form, remain unknown. The version date of e5, the repealing art. 197 (from 31 March 2012), is that of the repeal, not of the quoted historical wording, which is undated and is not in force.","Current counterpart: none found. A search of the archived VLAREM II on 10 December 2026 found no current article that repeats this two-way prohibition for non-classified discharges; art. 6.2.2.1.2 § 2 (version from 8 April 2025, passage p-9fd6eb51f9a03d2f66c0ed78) reads only '...', so its content is unknown. The search does not prove that no such rule exists elsewhere.","Related current rules, narrower or different: art. 6.2.2.1.2 § 3 requires complete separation of wastewater and rainwater from roofs and paved surfaces when a separate sewer is laid or relaid (lk-834e357f-bfd2-480b-9494-36b9d7eb7d9c); art. 6.2.2.1.2 § 1 bars domestic wastewater from surface water or a rainwater drain where the public road has a public sewer, outside the individually optimised outlying area; for classified installations, art. 4.2.1.3 § 1 bars industrial wastewater from rainwater drains and the rainwater part of a separate sewer unless expressly permitted (lk-10a9832a-5e8e-4a71-9496-e9da61b37b3a) and § 4 requires separation (lk-bd62db85-b202-47f2-be85-d3ba2b67c161); the Rainwater Regulation 2023, art. 6, keeps rainwater separate from waste water at all times (lk-18dc1643-adc0-430d-93fb-4587b50b8433). None of these states the reverse ban on rainwater in the wastewater part in these words.","For Flie: do not show this wording as a rule for a site; any current separation duty comes from the propositions above, which are themselves unvalidated research.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"The archived wording has no version date."},"applicationUntil":{"status":"KNOWN","value":"2012-03-31","evidenceIds":["e2","e5","e6"],"note":"Exclusive end at the latest: art. 197 of the Flemish government decree of 23 December 2011 repealed section 6.2.1, with art. 6.2.1.2, from 31 March 2012. The quoted wording is undated, so an amendment may have replaced it earlier."},"repeal":{"status":"KNOWN","value":"2012-03-31","evidenceIds":["e2","e5"],"note":"Art. 197 of the Flemish government decree of 23 December 2011; the Codex note at the section heading gives the same day."},"verifiedOn":"2026-12-25"},"lifecycle":{"state":"HISTORICAL","reason":"Section 6.2.1 of VLAREM II, with the quoted art. 6.2.1.2, was repealed from 31 March 2012 by art. 197 of the Flemish government decree of 23 December 2011."}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2010 p-cecdc5700d4b124c4a10ce32 (context by lk-26809330-af43-4a4c-b272-767107832885)

```text
§ 3. Aan de hand van een addendum bij de samenwerkingsovereenkomst, vermeld in paragraaf 2, worden de streefwaarden en mijlpalen voor de prestaties die verbonden zijn aan de basistaken, vermeld in artikel 7.9.2/1, in een meerjarig perspectief overeengekomen. Het energiehuis:
1° - formuleert daarvoor zesjaarlijks een voorstel en bezorgt dat uiterlijk op 30 juni aan het VEKA, waarna overgegaan kan worden tot overleg en waarna uiterlijk op 1 oktober het VEKA een voorstel van addendum aan het energiehuis bezorgt ;
2° - evalueert de evolutie van de streefwaarden en mijlpalen via een jaarlijks functioneel verslag, en bezorgt dat uiterlijk op 31 maart van het daarop volgend jaar aan het VEKA.
Naast de actualisatie, vermeld in het eerste lid, punt 1°, komt het energiehuis een addendum met geactualiseerde streefwaarden en mijlpalen overeen met de minister, als de vergoedingen, vermeld in artikel 7.9.3/1, §2, eerste lid, 1° of 2°, worden verhoogd of verminderd. De geactualiseerde streefwaarden en mijlpalen worden voor de aanvang van de periode waar de gewijzigde vergoedingen betrekking op hebben, overeengekomen.
Als geen geactualiseerd addendum wordt overeengekomen vóór het tijdstip, vermeld in het tweede lid, past het VEKA gedurende maximaal drie maanden een proportionele aanpassing van het niveau van de streefwaarden en mijlpalen toe, op basis van de omvang van de wijzigingen en in verhouding tot de gerealiseerde resultaten en personeelsinzet van het voorgaande werkingsjaar.
```

### flemish-energy-decree-2010 p-90dfdb131f812d849c0c7bc2 (cited by lk-26809330-af43-4a4c-b272-767107832885)

```text
Voor standaarddossiers en expertisedossiers, worden geen groenestroomcertificaten toegekend voor de productie gedurende de periodes waarin de day-ahead prijzen op de Belgische spotmarkt negatief zijn gedurende minstens een kwartier.
Als de situatie, vermeld in het eerste lid, minstens één keer in een bepaalde kalendermaand voorkomt, dan informeert wat betreft expertisedossiers de beheerder van het net waarop de installatie is aangesloten het VEKA over de hoeveelheid elektriciteit geproduceerd door de betreffende installatie gedurende de periode waarin de day-ahead prijzen op de Belgische spotmarkt negatief waren gedurende minstens een kwartier. Zij delen deze gegevens ten laatste de volgende kalendermaand mee aan het VEKA. Het VEKA kan nadere regels bepalen met betrekking tot de wijze waarop deze gegevens worden medegedeeld.
Wanneer de hoeveelheid elektriciteit geproduceerd door de betreffende installatie gedurende de periodes waarin de day-ahead prijzen op de Belgische spotmarkt gedurende minstens een kwartier negatief waren door de beheerder van het net niet eenduidig kan worden berekend op basis van door de beheerder van het net uitgelezen metingen, kan door de beheerder van het net in geval van standaarddossiers en door het VEKA in het geval van expertisedossiers, een conservatieve inschatting worden toegepast om de productie tijdens de periodes van negatieve elektriciteitsprijzen te bepalen in uitvoering van dit artikel.
De conservatieve inschatting van de hoeveelheid elektriciteit geproduceerd door de betreffende installatie gedurende periodes waarin de day-ahead prijzen op de Belgische spotmarkt gedurende minstens een kwartier negatief waren, vermeld in het derde lid, wordt maandelijks berekend door de totale hoeveelheid elektriciteit geproduceerd door de installatie gedurende de betreffende maand te vermenigvuldigen met de verhouding tussen het aantal uren waarin de day-ahead prijzen op de Belgische spotmarkt gedurende minstens een kwartier negatief waren en het totale aantal uren in die maand, en vervolgens met een factor f die afhankelijk is van de technologie. Voor standaarddossiers is f gelijk aan 4, voor expertisedossiers op basis van windenergie is f gelijk aan 1 en voor expertisedossiers op basis van biogas, biomassa of waterkracht is f gelijk aan 0,5.
Als het VEKA vaststelt dat de netbeheerder of de transmissienetbeheerder, die conform artikel 6.1.9 voor een productie-installatie meetgegevens aan het VEKA bezorgt, niet onpartijdig is ten aanzien van de certificaatgerechtigde, of als de certificaatgerechtigde de meetgegevens rechtstreeks aan het VEKA bezorgt conform artikel 6.1.9, kan het VEKA een conservatieve inschatting toepassen om de productie tijdens de periodes van negatieve prijzen te bepalen in uitvoering van dit artikel. Daarbij wordt de conservatieve inschatting vermeld in het vierde lid toegepast.
Het aantal groenestroomcertificaten voor de betreffende kalendermaand zal in de gevallen, vermeld in het eerste tot en met het vijfde lid, bij standaarddossiers en expertisedossiers vermenigvuldigd worden met een factor die berekend wordt als 1 verminderd met de verhouding tussen de hoeveelheid elektriciteit geproduceerd door de betreffende installatie gedurende de periode waarin de day-ahead prijzen op de Belgische spotmarkt negatief waren gedurende minstens een kwartier en de totale elektriciteitsproductie van de installatie gedurende deze kalendermaand.
De regeling, vermeld in het eerste tot en met het zesde lid, is niet van toepassing op groenestroomproductie-installaties met een bruto nominaal elektrisch vermogen lager dan 400 kW zoals bepaald in de beslissing van het VEKA, vermeld in artikel 6.1.2, § 2, voor expertisedossiers of zoals geregistreerd bij de behandeling van de aanvraag voor standaarddossiers. Voor groenestroomproductie-installaties die vanaf 1 januari 2026 in dienst worden genomen, is de regeling, vermeld in het eerste tot en met het zesde lid, niet van toepassing op installaties met een bruto nominaal elektrisch vermogen lager dan 200 kW zoals bepaald in de beslissing van het VEKA, vermeld in artikel 6.1.2, § 2, voor expertisedossiers of zoals geregistreerd bij de behandeling van de aanvraag voor standaarddossiers.
```

### flemish-energy-decree-2010 p-cddfc91c6c86e121c0db5633 (context by lk-26809330-af43-4a4c-b272-767107832885)

```text
Er worden geen warmtekrachtcertificaten toegekend voor de warmtekrachtbesparing gedurende de periodes waarin de day-ahead prijzen op de Belgische spotmarkt negatief zijn gedurende minstens een kwartier.
Als de situatie, vermeld in het eerste lid, minstens één keer in een bepaalde kalendermaand voorkomt, dan informeert de beheerder van het net waarop de installatie is aangesloten het VEKA over de hoeveelheid elektriciteit geproduceerd door de betreffende installatie gedurende de periode waarin de day-ahead prijzen op de Belgische spotmarkt negatief waren gedurende minstens een kwartier. De beheerder van het net deelt deze gegevens ten laatste de volgende kalendermaand mee aan het VEKA. Het VEKA kan nadere regels bepalen met betrekking tot de wijze waarop deze gegevens worden medegedeeld.
Wanneer de hoeveelheid elektriciteit geproduceerd door de betreffende installatie gedurende de periodes waarin de day-ahead prijzen op de Belgische spotmarkt gedurende minstens een kwartier negatief waren door de beheerder van het net niet eenduidig kan worden berekend op basis van door de beheerder van het net uitgelezen metingen, kan door het VEKA een conservatieve inschatting worden toegepast om de elektrische productie tijdens de periodes van negatieve elektriciteitsprijzen te bepalen in uitvoering van dit artikel.
De conservatieve inschatting van de hoeveelheid elektriciteit geproduceerd door de betreffende installatie gedurende periodes waarin de day-aheadprijzen op de Belgische spotmarkt gedurende minstens een kwartier negatief waren, vermeld in het derde lid, wordt maandelijks berekend door de totale hoeveelheid elektriciteit geproduceerd door de installatie gedurende de betreffende maand te vermenigvuldigen met de verhouding tussen het aantal uren waarin de day-ahead prijzen op de Belgische spotmarkt gedurende minstens een kwartier negatief waren en het totale aantal uren in die maand, en vervolgens te vermenigvuldigen met een factor f die afhankelijk is van de technologie. Voor warmte-krachtinstallaties is f gelijk aan 0,5.
Als het VEKA vaststelt dat de netbeheerder, de transmissienetbeheerder of de beheerder van het vervoersnet die conform artikel 6.2.9 voor een warmte-krachtinstallatie meetgegevens aan het VEKA bezorgt niet onpartijdig is ten aanzien van de certificaatgerechtigde, of als de certificaatgerechtigde de meetgegevens rechtstreeks aan het VEKA bezorgt conform artikel 6.2.9, kan het VEKA een conservatieve inschatting toepassen om de elektrische productie tijdens de periode van negatieve prijzen te bepalen in uitvoering van dit artikel. Daarbij wordt de conservatieve inschatting vermeld in het vierde lid toegepast.
Het aantal warmtekrachtcertificaten voor de betreffende kalendermaand zal in dit geval vermenigvuldigd worden met een factor die berekend wordt als 1 verminderd met de verhouding tussen de hoeveelheid elektriciteit geproduceerd door de betreffende installatie gedurende de periode waarin de day-ahead prijzen op de Belgische spotmarkt negatief waren gedurende minstens een kwartier en de totale elektriciteitsproductie van de installatie gedurende deze kalendermaand.
De regeling, vermeld in het eerste tot en met het zesde lid, is niet van toepassing op installaties met een bruto nominaal elektrisch vermogen lager dan 400 kW zoals bepaald in de beslissing van het VEKA, vermeld in artikel 6.2.2, § 2. Voor warmte-krachtinstallaties die vanaf 1 januari 2026 in dienst worden genomen, is de regeling, vermeld in het eerste tot en met het zesde lid, niet van toepassing op installaties met een bruto nominaal elektrisch vermogen lager dan 200 kW zoals bepaald in de beslissing van het VEKA, vermeld in artikel 6.2.2, § 2.
```

### flemish-energy-decree-2010 p-7f474f39f87c56e8e5237458 (context by lk-26809330-af43-4a4c-b272-767107832885)

```text
85° referentie-installatie : installatie voor elektriciteitsproductie of voor warmteproductie, die gebruikmaakt van de best beschikbare technologie die algemeen toepasbaar is;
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
```

### flemish-energy-decree-2010 p-9e23a406631f1739405a0ee7 (cited by lk-26809330-af43-4a4c-b272-767107832885)

```text
96° sociale maximumprijs voor elektriciteit : de elektriciteitsprijs, vermeld in artikel 20, § 2 en § 3, 4°, van de wet van 29 april 1999 betreffende de organisatie van de elektriciteitsmarkt;
97° specifiek energiegebruik : het energiegebruik per eenheid van product van een bepaalde kwaliteit;
97°/0 stadsverwarmings- en stadskoelingssystemen: installaties voor warmte- of koudeopwekking en het netwerk voor de opslag en distributie van warmte of koude, bestaande uit zowel primaire transmissienetwerken als secundaire pijpleidingnetwerken voor de levering van warmte of koude aan consumenten. Wanneer hier sprake is van “stadsverwarming”, moet dit worden begrepen als stadsverwarmings- en/of stadskoelingssystemen, al naar gelang de netwerken samen of apart warmte of koude leveren;
97/1° standaarddossier: dossier inzake de aanvraag tot toekenning van groenestroomcertificaten en garanties van oorsprong aan een installatie die elektriciteit produceert uit zonne-energie, met inbegrip van de wijzigingen, rapporteringen en controles in dit dossier na de goedkeuring ervan;
97/3° standaardwaarde : een waarde die is afgeleid van een typische waarde middels toepassing van tevoren vastgestelde factoren en die, onder welomschreven voorwaarden, gebruikt mag worden in plaats van een feitelijke waarde;
98° stedenbouwkundige vergunning : de stedenbouwkundige vergunning, vermeld in artikel 4.2.1 van de Vlaamse Codex Ruimtelijke Ordening, zoals dat artikel gold voor de wijziging ervan bij het decreet van 25 april 2014 betreffende de omgevingsvergunning;
98°/0 stekkerzonnepaneel: een mobiel decentraal elektriciteitsproductie-toestel voor zonne-energie dat zonder vaste verbinding wordt gekoppeld aan de elektrische binneninstallatie via een stopcontact;
98°/0/1 steunregeling voor hernieuwbare energie: een instrument, regeling of mechanisme, toegepast door een lidstaat of een groep lidstaten, die het gebruik van energie uit hernieuwbare bronnen bevordert door de kosten van deze energievorm te verlagen, de verkoopprijs te verhogen of het volume aangekochte energie te vergroten door een verplichting tot het gebruik van energie uit hernieuwbare bronnen of op een andere wijze; dit omvat, maar blijft niet beperkt tot, investeringssteun, belastingvrijstelling of -verlaging, terugbetaling van belasting, steunregelingen voor verplichting tot het gebruik van energie uit hernieuwbare bronnen, met inbegrip van regelingen betreffende groenestroomcertificaten, en rechtstreekse prijssteunregelingen, met inbegrip van feed-in-tarieven en degressieve of vaste premiebetalingen;
98/1° stronk: het gedeelte van een boom dat aan de wortel blijft vastzitten nadat de stam is geveld;
99° ...
99/1° tak: een uitspruitsel uit een stam of stengel of een secundaire stam of stengel die uit de hoofdstam of -stengel van een plant voortkomt;
99/1/1° taxidiensten: de taxidiensten vermeld in artikel 2, 4°, van het decreet van 20 april 2001 betreffende de organisatie van het personenvervoer over de weg;
99° /2 tariefperiode: een weerkerende periode in de tijd waarover meetgegevens gecumuleerd worden en waarop een overeenkomstig nettarief toegepast kan worden;
99° /2/1 telecontrole: een centraal besturingssysteem dat de netbeheerder de mogelijkheid geeft om beperkingen op te leggen overeenkomstig de regels van het toepasselijke technisch reglement;
99° /3 terugleveringscontract: contract dat de relatie regelt tussen de netgebruiker en de koper van de elektriciteit die de netgebruiker injecteert in het net;
99°/4 thermisch net: een warmte- of koudenet inclusief productie- en backup-infrastructuur en de bijhorende ondersteunende diensten;
100° thermisch rendement : nuttige warmte, gedeeld door het totale brandstofverbruik, uitgedrukt op de onderste verbrandingswaarde;
100°/0 thuisbatterij: voor de toepassing van titel VIII, hoofdstuk V, een stationaire installatie voor elektrochemische opslag van elektriciteit met een nominale capaciteit van meer dan 2 kWh, die geschikt is voor installatie en gebruik in een huishoudelijke omgeving;
100°/0/1 toegang weigeren tot de ruimte waarin de elektriciteits- of aardgasmeter is opgesteld: de situatie waarin, nadat door de netbeheerder een aangetekende ingebrekestelling verstuurd werd, geen toegang verleend werd tot de ruimte waarin de elektriciteits- of aardgasmeter is opgesteld binnen de door de netbeheerder vooropgestelde termijn;
100/1° typische waarde : een raming van de broeikasgasemissie en broeikasgasemissiereductie voor een bepaalde productieketen van vloeibare biomassa of biomassabrandstoffen, die representatief is voor het verbruik in de Unie;
```

### flemish-energy-decree-2010 p-96007c69d09fd61d224daf8b (context by lk-26809330-af43-4a4c-b272-767107832885)

```text
100/2° uitkapbos: ongelijkjarig en meestal meersoortig bos waaruit periodiek bomen worden geoogst terwijl het bos tot in lengte van jaren in stand blijft. Hier vindt dus geen vlaktegewijze eindkap plaats;
101° unieke code : een code die op een unieke wijze het energieprestatiecertificaat residentiële gebouwen of niet-residentiële gebouwen identificeert en onder andere een unieke identificatie van de ligging van het gebouw en van de energiedeskundige respectievelijk type A of type D bevat;
101° /1 uniek loket: het unieke loket dat opgericht is bij het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021;
102° utiliteitsvoorzieningen : voorzieningen die nodig zijn voor de goede werking van de warmtekrachtinstallatie of de installatie voor productie van energie uit hernieuwbare energiebronnen, of die nodig zijn om de gebruikte energiebron voor de opwekking van elektriciteit of mechanische energie geschikt te maken;
102/1° van landbouw, aquacultuur, visserij of bosbouw afkomstige residuen: de residuen die rechtstreeks afkomstig zijn uit de landbouw, de aquacultuur, de visserij of de bosbouw, met uitsluiting van residuen van aanverwante bedrijfstakken of van verwerking;
102/2° vaste biomassa: vaste brandstof voor andere energiedoeleinden dan vervoer, waaronder elektriciteit, verwarming en koeling, die geproduceerd is uit biomassa;
102° /3 verbouwlening: de lening, vermeld in artikel 7.9.2/0/8;
102°/4 vereniging van mede-eigenaars: wat titel VII, hoofdstuk IX, afdeling II, onderafdeling I/2 betreft: de vereniging van mede-eigenaars zoals vermeld in artikel 3.86 van het Burgerlijk Wetboek, of, indien van toepassing, de deelvereniging of hoofdvereniging zoals vermeld in artikel 3.84, vierde lid, van het Burgerlijk Wetboek, elk voor de gemeenschappelijke delen waarvoor deze bevoegd zijn zoals bepaald in de basisakte;
103° verhuur :
a) de gewone huur, als het gaat over een verhuur over een periode van meer dan twee maanden, de onroerende leasing en de woninghuur van residentiële gebouwen of residentiële gebouweenheden;
b) de gewone huur, als het gaat over een verhuur over een periode van meer dan twee maanden, de handelshuur, de onroerende leasing en de concessies van niet-residentiële gebouwen of niet-residentiële gebouweenheden;
103° /1 verificatiebureau: de onafhankelijke en neutrale organisatie opgericht bij artikel 4 van de Energiebeleidsovereenkomst voor de verankering van en voor blijvende energie-efficiëntie in de Vlaamse energie-intensieve industrie;
104° ...;
104/1° vernieuwd constructieonderdeel : het constructieonderdeel waarvan de bestaande dragende structuur geheel of gedeeltelijk wordt vervangen;
104°/2 verordening (EU) 2023/2831: verordening (EU) 2023/2831 van de Commissie van 13 december 2023 betreffende de toepassing van de artikelen 107 en 108 van het Verdrag betreffende de werking van de Europese Unie op de-minimissteun;
104° /3 verwarmingssysteem: een combinatie van de bestanddelen die nodig zijn voor een vorm van inpandige luchtbehandeling, waardoor de temperatuur wordt verhoogd;
105° vestigingseenheid : een plaats die geografisch gezien geïdentificeerd kan worden door een adres, waar ten minste een activiteit van de onderneming, de niet-commerciële instelling of de publiekrechtelijke rechtspersoon wordt uitgeoefend of vanwaaruit de activiteit wordt uitgeoefend, als vermeld in artikel I.2, 16° van het Wetboek van economisch recht;
105/1° VLAREL : het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu;
105° /1/1. Voertuigdelen: het systematisch en beurtelings door vooraf bepaalde personen gebruiken van één of meerdere voertuigen tegen betaling via een vereniging voor voertuigdelen, met uitzondering van het gebruik van voertuigen bestemd voor gewone verhuur of huurkoop;
105/2° warmtekostenverdeler: een instrument om het energieverbruik van verwarmingsradiatoren onderling te verdelen;
```

### flemish-energy-decree-2010 p-7879e97f303e07a246d87543 (context by lk-26809330-af43-4a4c-b272-767107832885)

```text
d) concrete energiebesparende maatregelen;
27° energieaudit onderneming: een systematische procedure met de volgende doelstellingen:
a) toereikende informatie verzamelen over het huidige energiegebruiksprofiel van een gebouw of groep gebouwen, van een industriële of commerciële activiteit of installatie, of van private of publieke diensten,
b) mogelijkheden voor kosteneffectieve energiebesparing signaleren en kwantificeren
c) verslag uitbrengen van de resultaten;
27° /1 energiebalans onderneming: een systematische procedure met als doel alle energiestromen in een bepaald jaar in een bepaald gebouw of groep gebouwen, van een industriële of commerciële activiteit of installatie of van private of publieke diensten te inventariseren, en een overzicht van het energiegebruiksprofiel te geven;
28° energieconsulentenproject : een samenhangend geheel van activiteiten voor een specifieke doelgroep die gericht zijn op de bevordering van rationeel energiegebruik en -beheer via het voeren van campagnes en acties of informatieverzameling en -verstrekking inzake rationeel energiegebruik of de organisatie van vorming over rationeel energiegebruik;
29° energiedeskundige type A : de natuurlijke persoon, onderworpen aan het sociaal statuut van zelfstandige, of de bezoldigde medewerker van een rechtspersoon, die het energieprestatiecertificaat voor residentiële gebouwen, het energieprestatiecertificaat kleine niet-residentiële gebouwen, en het energieprestatiecertificaat gemeenschappelijke delen opmaakt;
30°...;
31° ...;
32° energiedeskundige type D : de natuurlijke persoon, onderworpen aan het sociaal statuut van zelfstandige, of de bezoldigde medewerker van een rechtspersoon, die het energieprestatiecertificaat voor niet-residentiële gebouwen opmaakt;
32° /1 energie-efficiënte stadsverwarming of -koeling: de leidingen van een stadsverwarmings- en stadskoelingssysteem die een van de volgende energiebronnen of technologieën gebruikt:
a) ten minste 50% warmte uit hernieuwbare energiebronnen als vermeld in artikel 7.4.1, § 7, vierde lid;
b) ten minste 50% restwarmte, die voldoet aan de voorwaarden, vermeld in artikel 7.4.1, § 7, tweede lid, 1°, a), 2°, a), en 3° ;
c) ten minste 50% uit een combinatie van de energiebronnen of technologieën, vermeld in punt a) of b);
d) ten minste 75% warmte uit kwalitatieve warmte-krachtkoppeling, die voldoet aan de voorwaarden, vermeld in artikel 7.4.1, § 7, vijfde lid;
e) ten minste 75% uit een combinatie van de energiebronnen of technologieën, vermeld in punt a), b) of d);
33° energiegebruik : het elektriciteitsgebruik en het energetische gebruik van energiedragers en niet het non-energetische gebruik van energiedragers in de vorm van als grondstof ingezette energiedragers;
33° /0 energiegemeenschap: een energiegemeenschap van burgers of een hernieuwbare-energiegemeenschap;
33/1 energiehuis: lokale entiteit, zoals vermeld in titel VIII van het Energiedecreet van 8 mei 2009, en instantie die op het niveau van één of meerdere gemeenten hetzij als kredietbemiddelaar, hetzij als kredietgever diensten gericht op energiebesparende investeringen en investeringen voor de woningkwaliteit aanbiedt aan de klant, en die in hoedanigheid van kredietgever en kredietbemiddelaar aan de volgende voorwaarden voldoet:
```

### flemish-energy-decree-2010 p-2390aefe683dad093559bc8c (cited by lk-26809330-af43-4a4c-b272-767107832885)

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

### flemish-energy-decree-2010 p-88287c8ca7f8844a161b441e (context by lk-26809330-af43-4a4c-b272-767107832885)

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

### flemish-energy-negative-prices-amendment-2026-09-11 p-abf8cd4186c1810f33ac6f25 (context by lk-26809330-af43-4a4c-b272-767107832885)

```text
Artikel 3.
Dit artikel is nog niet in werking. Hieronder vindt u de eerste "toekomstige versie".
( 01/01/2027 - ... )
```

### flemish-energy-negative-prices-amendment-2026-09-11 p-923d4e83d916477823739f3f (cited by lk-26809330-af43-4a4c-b272-767107832885)

```text
Artikel 6.1.3/2 en artikel 6.2.3/1 van het Energiebesluit van 19 november 2010, zoals gewijzigd bij artikel 1 en artikel 2 van dit besluit, zijn vanaf 1 januari 2027 van toepassing op alle nieuwe en lopende projecten, ongeacht de startdatum ervan.
```

### flemish-energy-negative-prices-amendment-2026-09-11 p-a6a3363f70ac64f5cd87eb51 (cited by lk-26809330-af43-4a4c-b272-767107832885)

```text
Artikel 4.
Dit artikel is nog niet in werking. Hieronder vindt u de eerste "toekomstige versie".
( 01/01/2027 - ... )
Dit besluit treedt in werking op 1 januari 2027.
```

### flemish-energy-negative-prices-amendment-2026-09-11 p-02d968e15785b16773c49b09 (context by lk-26809330-af43-4a4c-b272-767107832885)

```text
Artikel 5.
Dit artikel is nog niet in werking. Hieronder vindt u de eerste "toekomstige versie".
( 01/01/2027 - ... )
De Vlaamse minister, bevoegd voor de energie, is belast met de uitvoering van dit besluit.
Vlaamse Codex, officiële website van de Vlaamse Overheid - https://codex.vlaanderen.be
Geconsolideerde versie die geldt op 24/12/2026
```

### flemish-energy-negative-prices-amendment-2026-09-11 p-80e1b45ce9aa9418908553fd (context by lk-26809330-af43-4a4c-b272-767107832885)

```text
Inhoud
( ... - ... )
Rechtsgrond
Dit besluit is gebaseerd op:
- het Energiedecreet van 8 mei 2009, artikel 7.1.1, §4, ingevoegd bij het decreet van 15 juni 2019 en artikel 7.1.2, §5, ingevoegd bij het decreet van 15 juni 2019.
Vormvereisten
De volgende vormvereisten zijn vervuld:
- De Vlaamse minister, bevoegd voor het budgettair beleid, heeft zijn akkoord gegeven op 18 september 2025.
- De Raad van State heeft advies nr. 78.250/1 gegeven op 30 oktober 2025, met toepassing van artikel 84, § 1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Wonen, Energie en Klimaat, Toerisme en Jeugd.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-energy-negative-prices-amendment-2026-09-11 p-af08705a3e8baaa83f72ac03 (cited by lk-26809330-af43-4a4c-b272-767107832885)

```text
Artikel 1.
Dit artikel is nog niet in werking. Hieronder vindt u de eerste "toekomstige versie".
( 01/01/2027 - ... )
In artikel 6.1.3/2 van het Energiebesluit van 19 november 2010, ingevoegd bij het besluit van de Vlaamse Regering van 10 juli 2020 en gewijzigd bij het besluit van de Vlaamse Regering van 11 december 2020, worden de volgende wijzigingen aangebracht:
1° de zinsnede “6 opeenvolgende uren” wordt telkens vervangen door de woorden “een kwartier”;
2° tussen het tweede en het derde lid worden drie leden ingevoegd, die luiden als volgt:
“Wanneer de hoeveelheid elektriciteit geproduceerd door de betreffende installatie gedurende de periodes waarin de day-ahead prijzen op de Belgische spotmarkt gedurende minstens een kwartier negatief waren door de beheerder van het net niet eenduidig kan worden berekend op basis van door de beheerder van het net uitgelezen metingen, kan door de beheerder van het net in geval van standaarddossiers en door het VEKA in het geval van expertisedossiers, een conservatieve inschatting worden toegepast om de productie tijdens de periodes van negatieve elektriciteitsprijzen te bepalen in uitvoering van dit artikel.
De conservatieve inschatting van de hoeveelheid elektriciteit geproduceerd door de betreffende installatie gedurende periodes waarin de day-ahead prijzen op de Belgische spotmarkt gedurende minstens een kwartier negatief waren, vermeld in het derde lid, wordt maandelijks berekend door de totale hoeveelheid elektriciteit geproduceerd door de installatie gedurende de betreffende maand te vermenigvuldigen met de verhouding tussen het aantal uren waarin de day-ahead prijzen op de Belgische spotmarkt gedurende minstens een kwartier negatief waren en het totale aantal uren in die maand, en vervolgens met een factor f die afhankelijk is van de technologie. Voor standaarddossiers is f gelijk aan 4, voor expertisedossiers op basis van windenergie is f gelijk aan 1 en voor expertisedossiers op basis van biogas, biomassa of waterkracht is f gelijk aan 0,5.
Als het VEKA vaststelt dat de netbeheerder of de transmissienetbeheerder, die conform artikel 6.1.9 voor een productie-installatie meetgegevens aan het VEKA bezorgt, niet onpartijdig is ten aanzien van de certificaatgerechtigde, of als de certificaatgerechtigde de meetgegevens rechtstreeks aan het VEKA bezorgt conform artikel 6.1.9, kan het VEKA een conservatieve inschatting toepassen om de productie tijdens de periodes van negatieve prijzen te bepalen in uitvoering van dit artikel. Daarbij wordt de conservatieve inschatting vermeld in het vierde lid toegepast.”;
3° in het derde lid, dat het zesde lid wordt, worden de woorden “in het eerste en tweede lid” vervangen door de woorden “in het eerste tot en met het vijfde lid”.
4° het vierde lid, dat het zevende lid wordt, wordt vervangen door wat volgt:
“De regeling, vermeld in het eerste tot en met het zesde lid, is niet van toepassing op groenestroomproductie-installaties met een bruto nominaal elektrisch vermogen lager dan 400 kW zoals bepaald in de beslissing van het VEKA, vermeld in artikel 6.1.2, § 2, voor expertisedossiers of zoals geregistreerd bij de behandeling van de aanvraag voor standaarddossiers. Voor groenestroomproductie-installaties die vanaf 1 januari 2026 in dienst worden genomen, is de regeling, vermeld in het eerste tot en met het zesde lid, niet van toepassing op installaties met een bruto nominaal elektrisch vermogen lager dan 200 kW zoals bepaald in de beslissing van het VEKA, vermeld in artikel 6.1.2, § 2, voor expertisedossiers of zoals geregistreerd bij de behandeling van de aanvraag voor standaarddossiers.”.
```

### flemish-energy-negative-prices-amendment-2026-09-11 p-4617250ed6ff00c586262c7b (context by lk-26809330-af43-4a4c-b272-767107832885)

```text
Artikel 2.
Dit artikel is nog niet in werking. Hieronder vindt u de eerste "toekomstige versie".
( 01/01/2027 - ... )
In artikel 6.2.3/1 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 10 juli 2020 en gewijzigd bij het besluit van de Vlaamse Regering van 11 december 2020, worden de volgende wijzigingen aangebracht:
1° de zinsnede “6 opeenvolgende uren” wordt telkens vervangen door de woorden “een kwartier”;
2° tussen het tweede en derde lid worden drie leden ingevoegd, die luiden als volgt:
“Wanneer de hoeveelheid elektriciteit geproduceerd door de betreffende installatie gedurende de periodes waarin de day-ahead prijzen op de Belgische spotmarkt gedurende minstens een kwartier negatief waren door de beheerder van het net niet eenduidig kan worden berekend op basis van door de beheerder van het net uitgelezen metingen, kan door het VEKA een conservatieve inschatting worden toegepast om de elektrische productie tijdens de periodes van negatieve elektriciteitsprijzen te bepalen in uitvoering van dit artikel.
De conservatieve inschatting van de hoeveelheid elektriciteit geproduceerd door de betreffende installatie gedurende periodes waarin de day-aheadprijzen op de Belgische spotmarkt gedurende minstens een kwartier negatief waren, vermeld in het derde lid, wordt maandelijks berekend door de totale hoeveelheid elektriciteit geproduceerd door de installatie gedurende de betreffende maand te vermenigvuldigen met de verhouding tussen het aantal uren waarin de day-ahead prijzen op de Belgische spotmarkt gedurende minstens een kwartier negatief waren en het totale aantal uren in die maand, en vervolgens te vermenigvuldigen met een factor f die afhankelijk is van de technologie. Voor warmte-krachtinstallaties is f gelijk aan 0,5.
Als het VEKA vaststelt dat de netbeheerder, de transmissienetbeheerder of de beheerder van het vervoersnet die conform artikel 6.2.9 voor een warmte-krachtinstallatie meetgegevens aan het VEKA bezorgt niet onpartijdig is ten aanzien van de certificaatgerechtigde, of als de certificaatgerechtigde de meetgegevens rechtstreeks aan het VEKA bezorgt conform artikel 6.2.9, kan het VEKA een conservatieve inschatting toepassen om de elektrische productie tijdens de periode van negatieve prijzen te bepalen in uitvoering van dit artikel. Daarbij wordt de conservatieve inschatting vermeld in het vierde lid toegepast.”;
3° het vierde lid, dat het zevende lid wordt, wordt vervangen door wat volgt:
“De regeling, vermeld in het eerste tot en met het zesde lid, is niet van toepassing op installaties met een bruto nominaal elektrisch vermogen lager dan 400 kW zoals bepaald in de beslissing van het VEKA, vermeld in artikel 6.2.2, § 2. Voor warmte-krachtinstallaties die vanaf 1 januari 2026 in dienst worden genomen, is de regeling, vermeld in het eerste tot en met het zesde lid, niet van toepassing op installaties met een bruto nominaal elektrisch vermogen lager dan 200 kW zoals bepaald in de beslissing van het VEKA, vermeld in artikel 6.2.2, § 2.”.
```

### flemish-vlarem-ii-1995 p-e8e9ccdbc3482429f339e048 (context by lk-3649200b-a22c-45b5-b8e6-d832b8d51c21)

```text
ART. 5.4.3.2.1. (vanaf 2009-09-07)
De bepalingen van deze subafdeling gelden met behoud van de toepassing van de bepalingen van subafdeling 5.4.3.1 en hoofdstuk 5.59. Ze zijn van toepassing op de inrichtingen, vermeld in subrubriek 59.3, 2°, van de indelingslijst. Ze zijn tevens van toepassing op de inrichtingen, vermeld in subrubriek 4.3, voor zover er de activiteit « aanbrengen van een coating op voertuigen of een deel daarvan als onderdeel van de reparatie, de bescherming of de decoratie van voertuigen buiten de fabriek » wordt uitgeoefend. De bepalingen van deze subafdeling gelden niet als de spuitactiviteiten rechtstreeks gekoppeld zijn aan de productie van nieuwe voertuigen binnen dezelfde inrichting.
```

### flemish-vlarem-ii-1995 p-3649200ba22cc5b5e8e6d832 (cited by lk-3649200b-a22c-45b5-b8e6-d832b8d51c21)

```text
ART. 5.4.3.2.5. (vanaf 2009-09-07)
Voor de activiteit « aanbrengen van een coating op voertuigen of een deel daarvan als onderdeel van de reparatie, de bescherming of de decoratie van voertuigen buiten de fabriek » geldt artikel 5.4.3.2.3, § 4, pas vanaf 1 januari 2010.
```

### flemish-vlarem-ii-1995 p-6c350a43fa02988eb67a60c7 (context by lk-3649200b-a22c-45b5-b8e6-d832b8d51c21)

```text
ART. 5.7.3.1. (vanaf 2009-09-07)
```

### flemish-vlarem-ii-1995 p-504e52366d15d5a8e253f2ab (context by lk-3649200b-a22c-45b5-b8e6-d832b8d51c21)

```text
§ 3. De volgende emissiegrenswaarden voor totaal stof zijn van toepassing op de geloosde afgassen:
- spuiten | 10 mg/Nm³
- reinigen apparatuur | 10 mg/Nm³
- mengen van bedekkingsmiddelen | 10 mg/Nm³
- abrasief stralen | 50 mg/Nm³
- andere bronnen | 50 mg/Nm³
```

### flemish-vlarem-ii-1995 p-4c13b371ebebfbed3a0a77cd (cited by lk-3649200b-a22c-45b5-b8e6-d832b8d51c21)

```text
§ 4. In afwijking van de algemene bepalingen inzake meetstrategie zijn periodieke meetverplichtingen voor het spuiten niet vereist als de exploitant een verslag ter beschikking van de toezichthouder houdt, waarin aangetoond wordt dat aan de emissiegrenswaarde van 10 mg/Nm3 voor het spuiten, vermeld in paragraaf 3, voldaan is. Dit verslag wordt opgesteld door een erkend laboratorium in de discipline lucht als vermeld in artikel 6, 5°, b), van het VLAREL en bevat minstens de volgende elementen:
1° het verslag van een meting waaruit blijkt dat de emissiegrenswaarde gehaald wordt;
2° een beschrijving van de voorwaarden die bij de exploitatie nageleefd moeten worden zodat de emissiegrenswaarde te allen tijde gerespecteerd kan worden.
De exploitant bezorgt een afschrift van dit verslag aan de toezichthoudende overheid als die daarom verzoekt.
In plaats van dit verslag kan ook een verslag aanvaard worden van een identieke spuitcabine. In dat geval moet de exploitant een attest toevoegen van de leverancier waarin die bevestigt dat de spuitcabine identiek is aan de cabine waarover het verslag werd opgesteld.
```

### flemish-vlarem-ii-1995 p-906ba682b5d3ea8c33b64ca0 (context by lk-3649200b-a22c-45b5-b8e6-d832b8d51c21)

```text
§ 5. ...
```

### flemish-environment-agriculture-amendment-decree-2019-05-03-codex p-a78acb17fb6b870a69317541 (context by lk-3649200b-a22c-45b5-b8e6-d832b8d51c21)

```text
ART 87. (vanaf 2019-10-01)
In artikel 5.4.3.1.4, § 2, eerste lid, 5°, van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 27 november 2015, wordt tussen het woord "opleggers" en de woorden "en industriële carrosserieën" de zinsnede "zoals gedefinieerd in het koninklijk besluit van 15 maart 1968 houdende algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens en hun veiligheidstoebehoren moeten voldoen," ingevoegd.
```

### flemish-environment-agriculture-amendment-decree-2019-05-03-codex p-c9d314b0245f46dd32ca2225 (cited by lk-3649200b-a22c-45b5-b8e6-d832b8d51c21)

```text
ART 88. (vanaf 2019-10-01)
In artikel 5.4.3.2.3, § 4, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 april 2004 en gewijzigd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt de zin "Voor elke spuitcabine houdt de exploitant een verslag ter beschikking van de toezichthoudende overheid, waarin aangetoond wordt dat aan de emissiegrenswaarde 10 mg/Nm3 voor het spuiten, zoals vermeld in § 3, voldaan is." vervangen door de zin "In afwijking van de algemene bepalingen inzake meetstrategie zijn periodieke meetverplichtingen voor het spuiten niet vereist als de exploitant een verslag ter beschikking van de toezichthouder houdt, waarin aangetoond wordt dat aan de emissiegrenswaarde van 10 mg/Nm3 voor het spuiten, vermeld in paragraaf 3, voldaan is.".
```

### flemish-environment-agriculture-amendment-decree-2019-05-03-codex p-4b46e1205ecb04117ad12ed5 (context by lk-3649200b-a22c-45b5-b8e6-d832b8d51c21)

```text
ART 89. (vanaf 2019-10-01)
In artikel 5.6.1.1.9, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt paragraaf 2 opgeheven.
```

### flemish-vlarem-ii-1995 p-76fa8e39ff9dd555ac127553 (context by lk-7016b71a-2f4a-42a2-af92-000000000034)

```text
ART. 6.2.1.2. (vanaf )
```

### flemish-vlarem-ii-1995 p-379daac53469eedce8a058f7 (cited by lk-7016b71a-2f4a-42a2-af92-000000000034)

```text
§ 1. Het is ver­boden huishoudelijk af­val­water te lozen in het gedeelte van een geschei­den rio­lering be­stemd voor de afvoer van hemel­wa­ter. De lozing van hemel­water is verboden in het gedeelte van een gescheiden riolering be­stemd voor de afvoer van afval­water.
```

### flemish-vlarem-ii-1995 p-5169e76334764cb7f9491eec (context by lk-7016b71a-2f4a-42a2-af92-000000000034)

```text
§ 2. Het is verboden hemelwater te lozen in de open­bare rio­le­ring wanneer het technisch mo­gelijk of nood­zakelijk is dit hemelwater gescheiden van het afvalwater te lozen in een op­pervlaktewater of een kunstma­tige afvoerweg voor hemelwater.
```

### flemish-vlarem-ii-1995 p-09551c0421e96ed133027ca0 (context by lk-7016b71a-2f4a-42a2-af92-000000000034)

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

### flemish-vlarem-ii-1995 p-b91530af477835aa355d543a (cited by lk-7016b71a-2f4a-42a2-af92-000000000034)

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

### flemish-vlarem-ii-1995 p-f4a738f4a0c32c6646e41b2e (cited by lk-7016b71a-2f4a-42a2-af92-000000000034)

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

### flemish-vlarem-ii-1995 p-b749efec27c5d65606202d98 (context by lk-7016b71a-2f4a-42a2-af92-000000000034)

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

### flemish-vlarem-ii-1995 p-f23aefc5662f85a6e11b0703 (context by lk-7016b71a-2f4a-42a2-af92-000000000034)

```text
ART. 6.2.1.1. (vanaf 2012-03-31)
...
```

### flemish-vlarem-ii-1995 p-6d4d08decd7e29b9eed66276 (cited by lk-7016b71a-2f4a-42a2-af92-000000000034)

```text
ART. 6.2.1.2. (vanaf )
...
```

### flemish-vlarem-ii-1995 p-6919978d6af842816898b81e (context by lk-7016b71a-2f4a-42a2-af92-000000000034)

```text
ART. 6.2.1.3. (vanaf 2012-03-31)
...
```

### flemish-environment-technical-update-decree-2011-12-23 p-8fc59bd65a745cd0f7e4ec24 (context by lk-7016b71a-2f4a-42a2-af92-000000000034)

```text
Artikel 5bis.19.8.4.13.5, § 2, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 15 september 2006, wordt paragraaf 2 vervangen door wat volgt :
« § 2. Die metingen zijn niet vereist voor stof als het gaat om in hoofdzaak met gasvormige brandstoffen gevoede stookinstallaties. »
```

### flemish-environment-technical-update-decree-2011-12-23 p-44b50ab7535ae4b0a658377d (cited by lk-7016b71a-2f4a-42a2-af92-000000000034)

```text
ART. 197. (vanaf 2012-03-31)
In hetzelfde besluit wordt afdeling 6.2.1, die bestaat uit artikel 6.2.1.1 tot en met artikel 6.2.1.4, gewijzigd bij de besluiten van de Vlaamse Regering van 19 januari 1999, 9 mei 2008 en 19 september 2008, opgeheven.
```

### flemish-environment-technical-update-decree-2011-12-23 p-b6ab144842a5066600edded9 (context by lk-7016b71a-2f4a-42a2-af92-000000000034)

```text
ART. 198. (vanaf 2012-03-31)
In het opschrift van afdeling 6.2.2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 9 mei 2008, wordt de zinsnede « met een biologisch afbreekbare organische belasting van maximum 20 inwonersequivalenten » vervangen door de zinsnede « met een debiet van maximaal 600 m3/jaar ».
```

### special-act-institutional-reform-1980-08-08 p-cc6ee01ba2629ecd67edd4db (context by lk-7016b71a-2f4a-42a2-af92-000000000034)

```text
Art. 83. § 1. De (Regering), in de tot de bevoegdheid van de Gemeenschap of het Gewest behorende aangelegenheden : <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
1° Beraadslaagt over ieder ontwerp van decreet of van koninklijk besluit of besluit, al naar het geval;
2° Stelt de bestemming van de begrotingskredieten voor;
3° Ontwerpt en coördineert het beleid van de Gemeenschap of het Gewest.
§ 2. Het beraad in de (Regering) komt in de plaats van het bij wet of koninklijk besluit voorgeschreven overleg in de Ministerraad of in een nationaal Ministercomité, telkens als het om een zaak gaat die tot de bevoegdheid van de (Regering) behoort. <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
§ 3. De bevoegdheden toegewezen aan een Minister bij wet, bij decreet of bij koninklijk besluit, worden uitgeoefend door de (Regering), telkens als het om een zaak gaat die tot de bevoegdheid van deze laatste behoort. <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
Afdeling 4. _ Bekendmaking en inwerkingtreding van de besluiten.
```

### special-act-institutional-reform-1980-08-08 p-1fa46494327cc1183e91413e (cited by lk-7016b71a-2f4a-42a2-af92-000000000034)

```text
Art. 84.De bekendmaking en de inwerkingtreding van de besluiten van de (Regeringen) geschieden als volgt : <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
1° De besluiten van de (Regeringen) worden in het Belgisch Staatsblad bekendgemaakt met een vertaling in het Frans of in het Nederlands, naargelang van het geval. De besluiten van de (Waalse Regering) worden bekendgemaakt met bovendien een vertaling in het Duits. [1 Bij het verrichten van het vertaalwerk in het Duits houdt men rekening met de regels inzake terminologie zoals het bevoegde orgaan van de Duitstalige Gemeenschap ze heeft vastgelegd.]1 <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
Wanneer zij geen belang hebben voor de algemeenheid van de burgers, mogen de in het eerste lid bedoelde besluiten evenwel bij uittreksel bekendgemaakt worden of het voorwerp zijn van een gewone vermelding in het Belgisch Staatsblad; wanneer hun bekendmaking geen openbaar nut heeft, mag daarvan afgezien worden.
2° De besluiten worden verbindend vanaf de tiende dag na die van hun bekendmaking, tenzij zij een andere termijn bepalen.
De besluiten waarvan kennis is gegeven aan de belanghebbenden, worden verbindend zodra daarvan kennis is gegeven of vanaf de bekendmaking, als deze voorafgaat.
----------
(1)<W 2024-01-24/05, art. 4, 061; Inwerkingtreding : 01-02-2024>
```

### special-act-institutional-reform-1980-08-08 p-c2f8bcc6679ec37218cf662c (context by lk-7016b71a-2f4a-42a2-af92-000000000034)

```text
Art. 85. (opgeheven) <W 1993-07-16/30, art. 64, § 1, 006; Inwerkingtreding : 1993-07-30>
```

