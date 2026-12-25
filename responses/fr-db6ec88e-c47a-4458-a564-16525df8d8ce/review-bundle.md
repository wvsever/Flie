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
  "detail": "run by the remote factory executor at 672642ae5213b4dbbc75035688e2925921de6d76"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 10.5,
  "detail": "run by the remote factory executor at 672642ae5213b4dbbc75035688e2925921de6d76"
 }
]
```

## lk-802f18eb-caa4-450d-919f-5556e628aee2

- inputSha256: `ee3e43040439238f0e5b0962408988134c4a1790bb56a6ca0ca7782717644c7f`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-a18d6d13d01672b3aead957f (context), flemish-permit-government-decree-2015/p-8e49e2fdd7189641472349cd (cited), flemish-permit-government-decree-2015/p-b6561b7c92b9a03e699f2d70 (cited), flemish-permit-government-decree-2015/p-e256c483881efc18fcf677f8 (cited), flemish-permit-government-decree-2015/p-9fa2d95477bbc858edeb0161 (cited), flemish-permit-government-decree-2015/p-0cc569bcb54a1e445965f012 (context), flemish-permit-decree-2014/p-7b92e0b1fcd183b54212b75d (context), flemish-permit-decree-2014/p-516d783deee75cd5865ea7a7 (cited), flemish-permit-decree-2014/p-16d2c2f27dca92e43d4f91c3 (cited), flemish-permit-decree-2014/p-3f5632c1a861164362d93bde (context)

```json
{"schemaVersion":"1.2.0","id":"lk-802f18eb-caa4-450d-919f-5556e628aee2","kind":"obligation","title":"Flemish Environmental Permit Government Decree 2015, art. 134 (version from 23 February 2017): when the competent authority takes the initiative under art. 92 of the decree of 25 April 2014 to suspend or revoke an environmental permit for the operation of a classified installation or activity, it informs the permit holder or operator by secure delivery and hears them on request; on the same day it asks the advising municipal college (unless the college of mayor and aldermen is itself the competent authority) and the environmental supervisor for advice, given within a sixty-day lapse period with certified copies of the official reports of infringements (art. 29 of the decree of 25 April 2014 applies mutatis mutandis); it decides within 120 days after sending the notice and informs the holder or operator, the supervisor and the college of mayor and aldermen (unless that college decided) by secure delivery within ten days of the decision","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-8e49e2fdd7189641472349cd","versionId":"1283750","versionStart":"2017-02-23","quote":"§ 1. Als de bevoegde overheid, vermeld in artikel 15 van het decreet van 25 april 2014, conform artikel 92 van het voormelde decreet het initiatief neemt om de omgevingsvergunning te schorsen of op te heffen wat betreft de exploitatie van een ingedeelde inrichting of activiteit, brengt het bevoegde bestuur de vergunninghouder of exploitant daarvan met een beveiligde zending op de hoogte.\nDe vergunninghouder of exploitant wordt gehoord op zijn verzoek."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b6561b7c92b9a03e699f2d70","versionId":"1283750","versionStart":"2017-02-23","quote":"§ 2. Op dezelfde dag als de verzending van de kennisgeving, vermeld in paragraaf 1, vraagt het bevoegde bestuur het advies van het adviserend schepencollege en de toezichthouder die conform titel XVI van het DABM bevoegd is, over het voornemen om de omgevingsvergunning volledig of gedeeltelijk te schorsen of op te heffen wat betreft de exploitatie van een ingedeelde inrichting of activiteit."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b6561b7c92b9a03e699f2d70","versionId":"1283750","versionStart":"2017-02-23","quote":"In afwijking van het eerste lid wordt het adviserend schepencollege niet om advies gevraagd als het betrokken college van burgemeester en schepenen conform artikel 15 van het decreet van 25 april 2014 de bevoegde overheid is."},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b6561b7c92b9a03e699f2d70","versionId":"1283750","versionStart":"2017-02-23","quote":"Het adviserend schepencollege en de toezichthouder, vermeld in het eerste lid, verlenen hun advies over het voornemen om de omgevingsvergunning volledig of gedeeltelijk te schorsen of op te heffen binnen een vervaltermijn van zestig dagen, samen met een eensluidend verklaard afschrift van de processen-verbaal van vaststelling van de overtredingen die door hen of in hun opdracht zijn opgesteld."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b6561b7c92b9a03e699f2d70","versionId":"1283750","versionStart":"2017-02-23","quote":"Artikel 29 van het decreet van 25 april 2014 is van overeenkomstige toepassing."},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-e256c483881efc18fcf677f8","versionId":"1283750","versionStart":"2017-02-23","quote":"§ 3. De bevoegde overheid neemt binnen honderdtwintig dagen na de verzending van de kennisgeving, vermeld in paragraaf 1, een beslissing over de al dan niet volledige of gedeeltelijke opheffing of schorsing van de omgevingsvergunning."},{"id":"e7","sourceId":"flemish-permit-government-decree-2015","passageId":"p-9fa2d95477bbc858edeb0161","versionId":"1283750","versionStart":"2017-02-23","quote":"§ 4. Het bevoegde bestuur brengt met een beveiligde zending uiterlijk tien dagen na de datum waarop de beslissing is genomen, de volgende personen en instanties op de hoogte van de beslissing :\n1° de vergunninghouder of exploitant;\n2° de toezichthouder, vermeld in paragraaf 2, eerste lid;\n3° het betrokken college van burgemeester en schepenen, tenzij het zelf de beslissing heeft genomen."},{"id":"e8","sourceId":"flemish-permit-decree-2014","passageId":"p-516d783deee75cd5865ea7a7","versionId":"1318937","versionStart":"2017-06-01","quote":"§ 1. Dit decreet treedt in werking op 23 februari 2017, met uitzondering van:"},{"id":"e9","sourceId":"flemish-permit-decree-2014","passageId":"p-16d2c2f27dca92e43d4f91c3","versionId":"1318937","versionStart":"2017-06-01","quote":"De bepalingen van het eerste en tweede lid gelden ook voor de procedures tot bijstelling of afwijking van de milieuvoorwaarden, schorsing of opheffing van de vergunning en inzake genetisch gemodificeerde of pathogene organismen."}],"actor":{"text":"The competent authority (art. 15 of the decree of 25 April 2014) that takes the initiative to suspend or revoke an environmental permit for the operation of a classified installation or activity, acting through the competent administration (bevoegde bestuur).","evidenceIds":["e1","e2"]},"action":{"text":"Informs the permit holder or operator of the initiative by secure delivery and hears them on request, asks for advice on the intention, decides on full or partial suspension or revocation, and informs the listed persons and bodies of the decision by secure delivery.","evidenceIds":["e1","e2","e6","e7"]},"conditions":[{"text":"The procedure applies when the competent authority takes the initiative under art. 92 of the decree of 25 April 2014 to suspend or revoke the permit as regards the operation of a classified installation or activity.","evidenceIds":["e1"]},{"text":"The advising municipal college and the environmental supervisor competent under title XVI of the DABM are asked for advice on the intention; they give it together with a certified copy of the official reports of infringements drawn up by them or on their instructions. Art. 29 of the decree of 25 April 2014 applies mutatis mutandis; its content is not restated here.","evidenceIds":["e2","e4","e5"]},{"text":"The decision is notified to the permit holder or operator, to the supervisor named in § 2, first paragraph, and to the college of mayor and aldermen concerned, unless that college took the decision itself.","evidenceIds":["e7"]}],"exceptions":[{"text":"The advising municipal college is not asked for advice when the college of mayor and aldermen concerned is itself the competent authority under art. 15 of the decree of 25 April 2014.","evidenceIds":["e3"]}],"timing":[{"text":"Advice is requested on the day the notice of the initiative (§ 1) is sent and given within a lapse period of sixty days.","evidenceIds":["e2","e4"]},{"text":"The competent authority decides within 120 days after sending the notice of § 1 (§ 3).","evidenceIds":["e6"]},{"text":"The decision is notified by secure delivery at the latest ten days after the date on which it was taken (§ 4).","evidenceIds":["e7"]}],"quantities":[{"text":"Sixty-day lapse period for advice; decision within 120 days; notification within ten days.","evidenceIds":["e4","e6","e7"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); arts. 134 and 135 are shown in their version from 23 February 2017. Later amendments were not verified.","Arts. 15, 29 and 92 of the decree of 25 April 2014 were not restated; what follows when the sixty-day or 120-day period passes without advice or decision is not stated in art. 134 and is not inferred here. The holder's or operator's appeal against the decision (art. 135) is in lk-bc8aa3e7-789e-4313-bf72-1db62e1f9437.","LR5 improvement 2026-12-25: split from lk-ebfae28d-403c-4852-811e-d870e1d36c90 by article, because the authority's procedure of art. 134 and the holder's or operator's appeal of art. 135 have different actors, triggers and periods; this successor holds art. 134 and adds the art. 29 cross-reference and the other recipients of § 4.","Research proposition checked against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ebfae28d-403c-4852-811e-d870e1d36c90","evidenceIds":["e1","e2","e7"],"note":"Atomic successor: art. 134 (authority's suspension or revocation procedure and notification of the decision)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"],"note":"Start of the archived version of art. 134 of the Flemish government decree of 27 November 2015, the day on which the decree of 25 April 2014 entered into force (its art. 397, § 1). Transitional rule, art. 397, §§ 2 to 4, of the decree of 25 April 2014: where the college of mayor and aldermen was the competent authority and had chosen this in time, procedures started before 1 June 2017, or in some cases up to 31 December 2017, still followed the procedural rules of 22 February 2017, also for suspension and revocation."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. The archive lists a future version of art. 92 of the decree of 25 April 2014 without text and without a real start date (shown as 3000-01-01); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-80cdabf4-f7fd-468a-80d4-d51bf520a30c

- inputSha256: `c9fb32c2f6e7cb6b0964b8289d41240e17e03eb61303880dec1643a10697e15e`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-7ab433abc97668e392cfe5ec (context), brussels-brudalex-2016/p-9c7ce398cca557a3ad03f919 (cited), brussels-brudalex-2016/p-38a13eac793df7410662e636 (cited), brussels-brudalex-2016/p-8d5c30a57414b56fb17ec0c0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-80cdabf4-f7fd-468a-80d4-d51bf520a30c","kind":"definition","title":"Brudalex art. 1.1, 48° (definition inserted by art. 1.1 of the decree of 24 October 2024, in force from 1 August 2025): 'openbare weg' (public road) is a road as defined in art. 2, 18° of the ordinance of 3 July 2008 on worksites on the public road","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-9c7ce398cca557a3ad03f919","quote":"[5 48° \"openbare weg\": een weg zoals gedefinieerd in artikel 2, 18° van de ordonnantie van 3 juli 2008 betreffende bouwplaatsen op de openbare weg;"},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-38a13eac793df7410662e636","quote":"(5)<BESL 2024-10-24/16, art. 1.1, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"Anyone applying a Brudalex provision that uses the term 'openbare weg'.","evidenceIds":["e1"]},"action":{"text":"Reads 'openbare weg' as a road as defined in art. 2, 18° of the ordinance of 3 July 2008 on worksites on the public road.","evidenceIds":["e1"]},"timing":[{"text":"Inserted with marker [5 by art. 1.1 of the decree of 24 October 2024, in force from 1 August 2025.","evidenceIds":["e1","e2"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-2c80ae49-f89a-4f71-99ff-42d7eda4b6ef (art. 1.1, 48°-50°), one defined term per record; this record holds 48° ('openbare weg'). 'Constructie' (49°) is lk-799edebd-327a-4146-a430-7ccc104f5993 and 'partij' (50°) is lk-e17396d5-a6f0-44fa-8238-f3a9174af54b. Quotations re-checked against the archived text.","Archived Justel consolidation of the Brudalex decree of 1 December 2016 (brussels-brudalex-2016, SHA-256 97fb31bc…; header note 'tekstbijwerking tot 13-02-2025'), Dutch text. Its list of amending acts names a later decree of 17 September 2026 (published 30 November 2026) that amends only arts. 3.8.7, 3.8.10, 3.8.11 and 3.8.12. Points 48° to 54° carry marker [5, which the note under art. 1.1 dates (BESL 2024-10-24/16, art. 1.1; in force 1 August 2025). The consolidated text shows no later change to this point, and the later decree of 17 September 2026 in the list does not amend art. 1.1; an amendment not listed in the archived copy would not appear in it.","The ordinance of 3 July 2008 on worksites on the public road is not archived and was not read, so the content of its art. 2, 18° stays unknown; the archive holds the later Brussels ordinance of 3 May 2018 on worksites on the public road, and whether the reference now has to be read as a reference to that ordinance was not checked.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions or exceptions exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2c80ae49-f89a-4f71-99ff-42d7eda4b6ef","evidenceIds":["e1"],"note":"Atomic successor: art. 1.1, 48° (definition of 'openbare weg')."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-08-01","evidenceIds":["e1","e2"],"note":"Justel shows 1 August 2025 as the start of Art. 1.1, 48° of the Brussels waste decree of 1 December 2016 (Brudalex), under Art. 1.1 of the decree of 24 October 2024. The amending decree, with any transitional rules, is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-8a116a87-9a88-40e2-8997-d4c5ac4a9c14

- inputSha256: `0a93c0aa875782c4d47e4b8f5b1c6944e4dbb16625ad4e0497936e21f5d27107`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-0293e28ca101d7915fcc3061 (context), flemish-vlarem-ii-1995/p-15b510e355fbecf7c011b01b (cited), flemish-vlarem-ii-1995/p-b9a2e7fa2aa5f433ebaf1fb4 (context), flemish-vlarem-ii-1995/p-ca6741de7b2dc0a7d3051966 (cited), flemish-vlarem-ii-1995/p-3c9450ba5ae30e8738b31cb6 (cited), flemish-vlarem-ii-1995/p-f1d9e86878415bba510a5fb8 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-f1a2f46379a759d088828411 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-c01cdc3d107c34c789cc2b25 (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-7e3594c8cb4a14c7f43efe15 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8a116a87-9a88-40e2-8997-d4c5ac4a9c14","kind":"obligation","title":"VLAREM II art. 5.55.2.7 §§ 2-3 (closed borehole thermal energy storage, rubric 55, version from 6 October 2024): where antifreeze is needed only permitted antifreeze is used unless the permit states otherwise, namely monopropylene glycol or a beet derivative (the VMM may add or change agents, published in the Belgian Official Gazette); the antifreeze composition and mixing ratio with water are kept available for the supervisors; for installations permitted before 1 January 2012, § 2 applies from 1 January 2015 and § 1 (antifreeze only after leak tests) does not apply","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-15b510e355fbecf7c011b01b","versionStart":"2024-10-06","quote":"ART. 5.55.2.7. (vanaf 2024-10-06)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ca6741de7b2dc0a7d3051966","versionStart":"2024-10-06","quote":"§2. Als het gebruik van een antivriesmiddel noodzakelijk is, worden alleen toegelaten antivriesmiddelen gebruikt, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.\nDe samenstelling van het antivriesmiddel en de mengverhouding met het water wordt ter inzage gehouden van de toezichthouders."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ca6741de7b2dc0a7d3051966","versionStart":"2024-10-06","quote":"Toegelaten antivriesmiddelen zijn monopropyleenglycol of bietenderivaat."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ca6741de7b2dc0a7d3051966","versionStart":"2024-10-06","quote":"De Vlaamse Milieumaatschappij kan de toegelaten antivriesmiddelen aanvullen of wijzigen. De toegelaten antivriesmiddelen worden bekendgemaakt in het Belgisch Staatsblad."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3c9450ba5ae30e8738b31cb6","versionStart":"2024-10-06","quote":"§3. Voor inrichtingen die voor 1 januari 2012 vergund zijn, gelden de verplichtingen, vermeld in paragraaf 1 van dit artikel niet en gelden de verplichtingen, vermeld in paragraaf 2 van dit artikel, vanaf 1 januari 2015."},{"id":"e6","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-c01cdc3d107c34c789cc2b25","versionStart":"2024-10-06","quote":"ART 43. (vanaf 2024-10-06)"}],"actor":{"text":"Operator (and installer) of a classified closed borehole heat-exchanger system.","evidenceIds":["e2"]},"action":{"text":"Uses only permitted antifreeze and keeps its composition and mixing ratio available for inspection.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Permitted antifreeze: monopropylene glycol or beet derivative, as supplemented or changed by the VMM and published in the Belgian Official Gazette.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"The environmental permit may provide otherwise.","evidenceIds":["e2"]}],"timing":[{"text":"Installations permitted before 1 January 2012: § 1 does not apply and § 2 applies from 1 January 2015.","evidenceIds":["e5"]},{"text":"Article version from 6 October 2024.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 5.55.2.7 is shown in its version 'vanaf 2024-10-06'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Paragraph 1 (p-b9a2e7fa2aa5f433ebaf1fb4, outside the batch, read as context) allows antifreeze only when all leak tests of art. 5.55.2.6 exclude leaks. Whether the VMM has published other permitted agents was not checked.","For non-classified systems art. 6.9.1.3 § 2 has a similar rule (context only).","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-10-06","evidenceIds":["e6","e1","e2","e3","e4","e5"],"note":"Start of the archived version of VLAREM II art. 5.55.2.7. Art. 43 of the Flemish government decree of 21 June 2024 replaced § 2 from that day. Paragraph 3 for installations permitted before 1 January 2012 is older; its date of 1 January 2015 has passed. The section covers boreholes for thermal energy storage of rubric 55.1 (art. 5.55.2.1). Boreholes outside protection zone type III that are no deeper than the depth criterion are not classified; for them art. 6.9.1.3, § 2 has a similar rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-93f6a434-e3a8-41cc-b4f8-290cb8d51c0a

- inputSha256: `6298de6922491c11ceacf5e3f9ad01ce6b719a063c073215679598cc37c04241`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-bc0c5469cbe9103666b05df8 (context), flemish-vlarem-ii-1995/p-93f6a434e3a851ccb4f8290c (cited), flemish-vlarem-ii-1995/p-9f25b060a2ff10d0a28390bc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-93f6a434-e3a8-41cc-b4f8-290cb8d51c0a","kind":"deadline","title":"Bathing water designation publication and notice","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-93f6a434e3a851ccb4f8290c","versionStart":"2008-05-15","quote":"Het besluit vermeld in artikel 2.3.7.2.1 wordt bekendgemaakt in het Belgisch Staatsblad. De vaststelling als zwemwater in de zin van dit besluit wordt ook uiterlijk de dag voor de aanvang van het badseizoen ter plaatse kenbaar gemaakt overeenkomstig artikel 2.3.7.2.1. De Commissie wordt onverwijld in kennis gesteld van het besluit en, in voorkomend geval, van de redenen van een wijziging in de lijst van zwemwateren."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-93f6a434e3a851ccb4f8290c","versionStart":"2008-05-15","quote":"ART. 2.3.7.2.3. (vanaf 2008-05-15)"}],"actor":{"text":"Authority responsible for bathing water designation","evidenceIds":["e1"]},"action":{"text":"Publish the designation decision in the Belgian Official Gazette, communicate designation on site and notify the Commission including reasons for list changes where applicable.","evidenceIds":["e1"]},"timing":[{"text":"On-site notice by the day before bathing season; Commission notification without delay.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-05-15","evidenceIds":["e2","e1"],"note":"Start of the archived version of VLAREM II art. 2.3.7.2.3. The section covers only designated bathing waters, not swimming pools (art. 2.3.7.1.1, version from 1 January 2019); the record does not state that article. The start of the bathing season is set in the yearly designation decision, which is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-a120f31b-fff7-4e1e-87d4-d856975f6961

- inputSha256: `c17b4a4c046b1a479f43cb684e63979f47f11db466e3505586042d77b11f7b1d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ca45f1679cce85ee627f1080 (context), flemish-vlarem-ii-1995/p-af4328cab758ed4881892285 (cited), flemish-vlarem-ii-1995/p-6f10454682d6b368ee3757b8 (cited), flemish-vlarem-ii-1995/p-8d5af81093c30c63f5356ff6 (cited), flemish-vlarem-ii-1995/p-6c0d337e1fc8ae4c4aa04e1c (context), flemish-vlarem-ii-1995/p-0293e28ca101d7915fcc3061 (cited), flemish-vlarem-ii-1995/p-15b510e355fbecf7c011b01b (context), flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (context), flemish-vlarem-ii-1995/p-a4f719620cb1b8ebb3676a11 (cited), flemish-vlarem-ii-1995/p-b98214dd7a96cf00315ddee4 (context), flemish-vlarem-ii-1995/p-650ac53b0a3540498512d5d5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a120f31b-fff7-4e1e-87d4-d856975f6961","kind":"deadline","title":"VLAREM II annex 5.53.1, chapter 4, point 6, first sentence (geotechnical borings for ground-stability investigation, version from 1 October 2019): a field boring log is made while the boring is carried out and is shown at the site visit of the client and supervisor or sent to the client within a week after each boring ends","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"Hoofdstuk 4. Geotechnische boringen voor het onderzoek naar de stabiliteit van de grond"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"Dit hoofdstuk handelt over geotechnische boringen voor het onderzoek naar de stabiliteit van de grond."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f10454682d6b368ee3757b8","versionStart":"2019-10-01","quote":"6. Tijdens het uitvoeren van de boring wordt een terreinboorstaat opgemaakt die moet worden voorgelegd bij het plaatsbezoek van de opdrachtgever en toezichthouder of binnen de week na het beëindigen van elke boring moet worden overgemaakt aan de opdrachtgever."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"De boring wordt uitgevoerd volgens de regels van goed vakmanschap, zoals opgenomen in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1 bij dit besluit."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"ART. 5.55.1.2. (vanaf 2024-10-06)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"ART. 6.9.1.1. (vanaf 2024-10-06)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8d5af81093c30c63f5356ff6","versionStart":"2019-10-01","quote":"(Zie BVR 16 mei 2014, B.S. 24 september 2014, art. 568, I: 4 oktober 2014)"}],"actor":{"text":"Whoever carries out a geotechnical boring for the investigation of ground stability. The sentence is worded passively and does not name the responsible person.","evidenceIds":["e1","e3"]},"action":{"text":"Makes a field boring log (terreinboorstaat) while carrying out the boring, and either shows it at the site visit of the client and supervisor or sends it to the client within a week after each boring ends.","evidenceIds":["e3"]},"conditions":[{"text":"Applies to geotechnical borings for the investigation of ground stability (annex 5.53.1, chapter 4).","evidenceIds":["e1","e2"]},{"text":"Annex 5.53.1 is a code of good practice that binds through the articles referring to it, among them art. 5.55.1.2 (borings of chapter 5.55, rubric 55) and art. 6.9.1.1 (non-classified groundwater extractions and borings, chapter 6.9), which require borings to be carried out according to it.","evidenceIds":["e4","e5"]}],"timing":[{"text":"Made during the boring; shown at the site visit of the client and supervisor, or sent to the client within one week after the end of each boring.","evidenceIds":["e3"]}],"quantities":[{"text":"Within one week.","evidenceIds":["e3"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): annex 5.53.1 in its consolidated version from 1 October 2019 (the passage carries amendment notes of 2014, 2017 and 2019), art. 5.55.1.2 and art. 6.9.1.1 in their versions from 6 October 2024; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 holds the quoted annex wording. The authentic Belgian Official Gazette text was not checked.","Which referring article makes chapter 4 of annex 5.53.1 binding for a given boring depends on its classification (for example rubric 55 or non-classified), which the annex does not settle and which was not determined here.","Other requirements of points 5 and 6 of chapter 4 are in lk-38e4f0f7-36a8-4e65-b837-f57575ef2c0f (sketch, photo and technical sheet), lk-fed8c22b-f362-4d88-a6cc-41aec3abc573 (campaign report), lk-98d52685-15c2-439f-ae59-63b42699ae2f (DOV data delivery).","LR5 improvement 2026-12-25: split from the compound record lk-5a5fff11-acd7-456a-a4a3-deae62d18378; this record states the first sentence of point 6 of chapter 4 (field boring log). Quotations re-checked against the archived text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5a5fff11-acd7-456a-a4a3-deae62d18378","evidenceIds":["e3"],"note":"Atomic successor: annex 5.53.1, chapter 4, point 6, first sentence (field boring log)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-10-06","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"],"note":"Later than strictly necessary. The date is the start of the archived versions of arts. 5.55.1.2 and 6.9.1.1 of VLAREM II, which make annex 5.53.1 binding. Art. 568 of the Flemish government decree of 16 May 2014 added chapter 4 to the annex from 4 October 2014, with the same words on this point; the annex version from 1 October 2019, named in the title, did not change them. The rule therefore applied before 6 October 2024, but the earlier full texts of the two articles were not compared."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-a5b2d425-3c9a-4450-bd4c-fbafb8d51c28

- inputSha256: `91f3bdab0a0d76319b81be847f6a15edf51e4941271c73be69f96dade9154ad8`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-23094e71cba3420ea667b22b (context), flemish-vlarem-ii-1995/p-a5b2d4253c9ab4500d4cfbaf (cited), flemish-vlarem-ii-1995/p-445476e6c7e0245af94c2e77 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a5b2d425-3c9a-4450-bd4c-fbafb8d51c28","kind":"obligation","title":"Electromagnetic wave measurement procedure","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a5b2d4253c9ab4500d4cfbaf","versionStart":"2011-01-23","quote":"De minister stelt de meetprocedure en de meetstrategie voor elektromagnetische golven vast."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a5b2d4253c9ab4500d4cfbaf","versionStart":"2011-01-23","quote":"ART. 2.14.3.1. (vanaf 2011-01-23)"}],"actor":{"text":"Competent minister","evidenceIds":["e1"]},"action":{"text":"Establish measurement procedure and strategy for electromagnetic waves.","evidenceIds":["e1"]},"limitations":["Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-01-23","evidenceIds":["e2","e1"],"note":"Start of the archived version of VLAREM II art. 2.14.3.1. Chapter 2.14 covers waves between 100 kHz and 300 GHz from fixed and temporary transmitting antennas, not mobile antennas, medical equipment or industrial applications in the room of the source (art. 2.14.1.1, version from 31 July 2022); the record does not state that scope. This is not the date of a ministerial decision on the procedure, which is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-ad4420b8-574e-4971-a757-7416c9e62d11

- inputSha256: `519f7e447b2a2a85634eed9e0abb02388223a5554d032badcad4f3ad93a26334`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e8b14ca58aef362d6002d201 (context), flemish-vlarem-ii-1995/p-ad4420b8574e9971c7577416 (cited), flemish-vlarem-ii-1995/p-424e323952cb179ee04067eb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ad4420b8-574e-4971-a757-7416c9e62d11","kind":"definition","title":"Verge clippings processing subdepartment scope","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad4420b8574e9971c7577416","versionStart":"2009-03-01","quote":"De bepalingen van deze subafdeling zijn van toepassing op de inrichtingen vermeld in de subrubriek 2.2.3, d) van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad4420b8574e9971c7577416","versionStart":"2009-03-01","quote":"ART. 5.2.2.3bis. 1. (vanaf 2009-03-01)"}],"actor":{"text":"Party classifying waste processing facilities","evidenceIds":["e1"]},"action":{"text":"Subdepartment applies to facilities under classification heading 2.2.3(d).","evidenceIds":["e1"]},"limitations":["Draft archived reading only; verify original, applicable version, sector scope, references, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-03-01","evidenceIds":["e2","e1"],"note":"Start of the archived version of VLAREM II art. 5.2.2.3bis.1, which gives the scope of subsection 5.2.2.3bis. An earlier version may have applied before this date. The record gives only the rubric number; the text of subrubric 2.2.3, d) (storage and pre-treatment of cuttings) has later versions."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-b04fef4f-f70a-4ce9-b617-947f75d47a9f

- inputSha256: `0bb8043a3f21c8b7e9a987842ea73d07764739bae3fb418c7b05d1f89d5aae8d`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-d4ae9971ef48fb225f0c9888 (context), flemish-permit-government-decree-2015/p-860da2b5703d0d37a7f32299 (cited), flemish-permit-government-decree-2015/p-9e47b445e92103a209ba90d0 (cited), flemish-permit-government-decree-2015/p-7fd52e77b1a47c3c4c993261 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b04fef4f-f70a-4ce9-b617-947f75d47a9f","kind":"obligation","title":"Flemish Environmental Permit Government Decree 2015, art. 62 (version from 1 December 2025): the competent authority makes the decision available by secure delivery within ten days of the decision (or of the expiry of the decision period) to the applicant, any appellant and, on request, the supervising architect for urban-planning works, digitally to listed authorities, and sends it to further bodies, including the operator of the public water distribution network and the sewer manager when the permit concerns demolition of buildings (VCRO art. 4.2.1, 1°, c))","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-860da2b5703d0d37a7f32299","versionId":"1533857","versionStart":"2025-12-01","quote":"Het bevoegde bestuur stelt de beslissing met een beveiligde zending uiterlijk tien dagen na de datum waarop de beslissing is genomen of de beslissingstermijn is verstreken, ter beschikking van de volgende personen of instanties :\n1° de vergunningsaanvrager;\n2° in voorkomend geval, de beroepsindiener;"},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-860da2b5703d0d37a7f32299","versionId":"1533857","versionStart":"2025-12-01","quote":"4° in voorkomend geval, de toezichthoudende architect als de vergunningsaanvraag betrekking heeft op stedenbouwkundige handelingen en als hij daarom verzoekt."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-860da2b5703d0d37a7f32299","versionId":"1533857","versionStart":"2025-12-01","quote":"Het bevoegde bestuur bezorgt de beslissing uiterlijk tien dagen na de datum waarop de beslissing is genomen of de beslissingstermijn is verstreken, aan de volgende instanties :"},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-9e47b445e92103a209ba90d0","versionId":"1533857","versionStart":"2025-12-01","quote":"4° de exploitant van het openbaar waterdistributienetwerk en de rioolbeheerder als de vergunningsaanvraag betrekking heeft op het afbreken van gebouwen zoals bedoeld in artikel 4.2.1., 1°, c) van de VCRO."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-9e47b445e92103a209ba90d0","versionId":"1533857","versionStart":"2025-12-01","quote":"1° de toezichthouder die conform titel XVI van het DABM bevoegd is als de vergunningsaanvraag betrekking heeft op de exploitatie van een ingedeelde inrichting of activiteit;"},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-860da2b5703d0d37a7f32299","versionId":"1533857","versionStart":"2025-12-01","quote":"Het bevoegde bestuur stelt de beslissing met een digitale zending uiterlijk tien dagen na de datum waarop de beslissing is genomen of de beslissingstermijn is verstreken, ter beschikking van de volgende instanties :\n1° het college van burgemeester en schepenen;"},{"id":"e7","sourceId":"flemish-permit-government-decree-2015","passageId":"p-9e47b445e92103a209ba90d0","versionId":"1533857","versionStart":"2025-12-01","quote":"Onder rioolbeheerder moet worden verstaan de exploitant van een openbaar waterdistributienetwerk wanneer hij de sanering, zoals bedoeld in artikel 2.1.2, 23° van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018, zelf organiseert of de derde entiteit waarop de exploitant van het openbaar waterdistributienetwerk beroep doet om de sanering uit te voeren;"}],"actor":{"text":"The competent authority (bevoegde bestuur) that decided on the permit application.","evidenceIds":["e1","e3"]},"action":{"text":"Makes the decision available by secure delivery to the applicant, any appellant and, on request, the supervising architect; makes it available digitally to listed authorities, the college of mayor and aldermen among them; and sends it to further listed bodies, including the water distribution operator and sewer manager for demolition permits and the environmental supervisor for classified installations.","evidenceIds":["e1","e2","e6","e3","e4","e5"]},"conditions":[{"text":"The supervising architect receives the decision only for urban-planning works and only on request.","evidenceIds":["e2"]},{"text":"The water distribution operator and the sewer manager receive the decision when the application concerns demolition of buildings within VCRO art. 4.2.1, 1°, c). 'Sewer manager' means the operator of a public water distribution network where it organises the sanitation of art. 2.1.2, 23°, of the integrated water policy decree itself, or the third entity on which that operator relies to carry out the sanitation.","evidenceIds":["e4","e7"]}],"timing":[{"text":"At the latest ten days after the date on which the decision was taken or on which the decision period expired.","evidenceIds":["e1","e6","e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); art. 62 is shown in its version from 1 December 2025. Whether that text is still the version in force on 9 December 2026, and any later amendment, was not verified.","The first part of art. 62 (passage p-860da2b5…) was read as context outside the assigned passages. VCRO art. 4.2.1 was not checked, nor what the water and sewer operators do with the decision; nothing here creates a duty for the contractor.","LR5 improvement 2026-12-25: the recipient list is selective, not complete: of the digital recipients (second paragraph, 2° to 8°) only the college of mayor and aldermen is named, and of the bodies of the third paragraph only 1° and 4° are named; the others (for example OVAM, the VMM divisions, Aquafin and the VLM for listed classification rubrics) are in passages p-860da2b5… and p-9e47b445…. Art. 62 sets only when the decision is made available; the legal effect of the expiry of the decision period is not stated here (the earlier wording 'tacit decision' was removed). Added the definition of sewer manager from the fourth point of the third paragraph. The notification duty is the authority's; nothing here creates a duty for the applicant or a contractor.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-01","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"],"note":"Start of the archived version of art. 62 of the Flemish government decree of 27 November 2015. An earlier wording may have applied before this date. A decision here is an express or tacit decision on a permit application (art. 55)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-b1e36ba8-b287-4a03-b3e9-3d3fab43f93b

- inputSha256: `6e962b0b59501a33b7d0babe1900ead34b7610629b09ad1b45f4db71ec903b41`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ca45f1679cce85ee627f1080 (context), flemish-vlarem-ii-1995/p-af4328cab758ed4881892285 (cited), flemish-vlarem-ii-1995/p-6f10454682d6b368ee3757b8 (context), flemish-vlarem-ii-1995/p-6c0d337e1fc8ae4c4aa04e1c (context), flemish-vlarem-ii-1995/p-0293e28ca101d7915fcc3061 (cited), flemish-vlarem-ii-1995/p-15b510e355fbecf7c011b01b (context), flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (context), flemish-vlarem-ii-1995/p-a4f719620cb1b8ebb3676a11 (cited), flemish-vlarem-ii-1995/p-b98214dd7a96cf00315ddee4 (context), flemish-vlarem-ii-1995/p-8d5af81093c30c63f5356ff6 (cited), flemish-vlarem-ii-1995/p-650ac53b0a3540498512d5d5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b1e36ba8-b287-4a03-b3e9-3d3fab43f93b","kind":"obligation","title":"VLAREM II annex 5.53.1, chapter 4, point 2 (geotechnical borings for ground-stability investigation, version from 1 October 2019): during the boring the casing is drilled along continuously, and the drilling tool may never be more than 0.5 m below the casing","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"Hoofdstuk 4. Geotechnische boringen voor het onderzoek naar de stabiliteit van de grond"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"Dit hoofdstuk handelt over geotechnische boringen voor het onderzoek naar de stabiliteit van de grond."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"De boring wordt uitgevoerd volgens de regels van goed vakmanschap, zoals opgenomen in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1 bij dit besluit."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"2. Tijdens de boring worden de voerbuizen continu mee geboord waarbij de regel geldt dat het boorgereedschap zich nooit dieper dan 0,5 m onder de verbuizing mag bevinden."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"ART. 5.55.1.2. (vanaf 2024-10-06)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"ART. 6.9.1.1. (vanaf 2024-10-06)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8d5af81093c30c63f5356ff6","versionStart":"2019-10-01","quote":"(Zie BVR 16 mei 2014, B.S. 24 september 2014, art. 568, I: 4 oktober 2014)"}],"actor":{"text":"Whoever carries out a geotechnical boring for the investigation of ground stability. The point is worded passively and does not name the responsible person; point 1 of chapter 4 requires a drilling company recognised under VLAREL (lk-3ce2a69f-8ff9-4676-9fd9-f90e31881697).","evidenceIds":["e1","e5"]},"action":{"text":"Drills the casing along continuously during the boring, so that the drilling tool is never more than 0.5 m below the casing.","evidenceIds":["e5"]},"conditions":[{"text":"Applies to geotechnical borings for the investigation of ground stability (annex 5.53.1, chapter 4).","evidenceIds":["e1","e2"]},{"text":"Annex 5.53.1 is a code of good practice that binds through the articles referring to it, among them art. 5.55.1.2 (borings of chapter 5.55, rubric 55) and art. 6.9.1.1 (non-classified groundwater extractions and borings, chapter 6.9), which require borings to be carried out according to it.","evidenceIds":["e3","e4"]}],"timing":[{"text":"Throughout the boring.","evidenceIds":["e5"]}],"quantities":[{"text":"The drilling tool may never be more than 0.5 m below the casing.","evidenceIds":["e5"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): annex 5.53.1 in its consolidated version from 1 October 2019 (the passage carries amendment notes of 2014, 2017 and 2019), art. 5.55.1.2 and art. 6.9.1.1 in their versions from 6 October 2024; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 holds the quoted annex wording. The authentic Belgian Official Gazette text was not checked.","Which referring article makes chapter 4 of annex 5.53.1 binding for a given boring depends on its classification (for example rubric 55 or non-classified), which the annex does not settle and which was not determined here.","Chapter 4 also requires execution in accordance with ISO 22475-1:2006, ISO/TS 22475-2:2006 and chapter 22 of standard specification SB260; these documents are not archived and were not read.","Other requirements of chapter 4: point 1 in lk-3ce2a69f-8ff9-4676-9fd9-f90e31881697, point 5 in lk-38e4f0f7-36a8-4e65-b837-f57575ef2c0f, point 6 in lk-a120f31b-fff7-4e1e-87d4-d856975f6961, lk-fed8c22b-f362-4d88-a6cc-41aec3abc573 and lk-98d52685-15c2-439f-ae59-63b42699ae2f; points 2 to 4 in lk-b1e36ba8-b287-4a03-b3e9-3d3fab43f93b, lk-162e76b4-d7f0-4d23-87bc-17a69dafc86b, lk-d0e95208-351f-439d-95fc-994af5bd74d0 and lk-e7c36bd7-a464-4495-84d0-b7f399a96cdd.","LR5 improvement 2026-12-25: split from the compound record lk-71ca146c-b2fa-4d7f-8918-9f212466083d, which joined points 2, 3 and 4 of annex 5.53.1, chapter 4; this record states point 2 (casing advanced continuously, tool never more than 0.5 m below the casing). Quotations re-checked against the archived text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-71ca146c-b2fa-4d7f-8918-9f212466083d","evidenceIds":["e5"],"note":"Atomic successor: annex 5.53.1, chapter 4, point 2 (casing advanced continuously, tool never more than 0.5 m below the casing)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-10-06","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"],"note":"Later than strictly necessary. The date is the start of the archived versions of arts. 5.55.1.2 and 6.9.1.1 of VLAREM II, which make annex 5.53.1 binding. Art. 568 of the Flemish government decree of 16 May 2014 added chapter 4 to the annex from 4 October 2014, with the same words on this point; the annex version from 1 October 2019, named in the title, did not change them. The rule therefore applied before 6 October 2024, but the earlier full texts of the two articles were not compared."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-b772fc98-4d80-44da-80a6-1593c897dabc

- inputSha256: `a3819bf88bbe8f4c06d748d1e8c23d024bfc25ddef6f9f57da395ae46459550f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-12bff5a63d0fd68cf8154a56 (context), flemish-vlarem-ii-1995/p-06108d05439a19ec28b4557b (cited), flemish-vlarem-ii-1995/p-0526ab84272b6643dc045a96 (context), flemish-vlarem-ii-1995/p-35ade0d11276f3da02893ce9 (context), flemish-vlarem-ii-1995/p-577faf214a349a9bf2fde6ea (cited), flemish-vlarem-ii-1995/p-d57f2bcad2753e59ab08f457 (context), flemish-vlarem-ii-1995/p-70fa94df61a7cdb3035a659b (context), flemish-vlarem-ii-1995/p-b2ab1df428daa155fede2989 (cited), flemish-vlarem-ii-1995/p-0ff0b4b248f93a418db81c97 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b772fc98-4d80-44da-80a6-1593c897dabc","kind":"obligation","title":"VLAREM II art. 5.2.2.4.3, first sentence (version from 1 August 2006): in an establishment for the storage and treatment of non-hazardous solid waste (subsection 5.2.2.4, rubric 2), collected asbestos-cement waste and other waste with asbestos in bonded form is stored separately from the rest of the construction and demolition waste","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-06108d05439a19ec28b4557b","versionStart":"2006-08-01","quote":"Het ingezamelde asbestcementafval of andere asbesthoudende afval waarin asbest in gebonden vorm aanwezig is, dient gescheiden van de rest van het bouw- en sloopafval te worden opgeslagen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-577faf214a349a9bf2fde6ea","versionStart":"2014-10-04","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b2ab1df428daa155fede2989","quote":"Subafdeling 5.2.2.4. Inrichtingen voor het opslaan en behandelen van [... (geschr. BVR 3 mei 2019, art. 48, I: 1 oktober 2019)] ongevaarlijke vaste afvalstoffen"}],"actor":{"text":"Operator of an establishment classified under rubric 2 of the VLAREM classification list for the storage and treatment of non-hazardous solid waste (VLAREM II subsection 5.2.2.4) that holds collected asbestos-cement waste or other waste with asbestos in bonded form.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Stores the collected asbestos-cement waste and other waste with bonded asbestos separately from the rest of the construction and demolition waste.","evidenceIds":["e1"]},"conditions":[{"text":"The establishment falls under chapter 5.2, which applies to the establishments of rubric 2 of the classification list (art. 5.2.1.1 § 1), and under subsection 5.2.2.4 (establishments for the storage and treatment of non-hazardous solid waste), in which art. 5.2.2.4.3 is placed.","evidenceIds":["e2","e3"]},{"text":"Collected asbestos-cement waste or other asbestos-containing waste in which asbestos is present in bonded form.","evidenceIds":["e1"]}],"timing":[{"text":"Article version from 1 August 2006 in the archived text.","evidenceIds":["e1"]}],"limitations":["Archived plain-text VLAREM II version (SHA-256 1acee144…); art. 5.2.2.4.3 is shown '(vanaf 2006-08-01)' and reads the same in the archived Codex texts of 10 and 13 December 2026; later amendments, permit conditions and annexes were not verified.","Art. 5.2.2.4.3 has three sentences with separate requirements; this record holds the first sentence; the second sentence (no operation other than sorting) is lk-08fce15b-79e0-4ec4-9d27-9523aef0f3e3 and the third (measures against fibre spread) lk-35492122-e6e7-4656-9d04-8586dd17b29d.","The article is placed in subsection 5.2.2.4; establishments of subsection 5.2.2.1 (recycling parks, held in lk-9c7bcb2d-59c2-41d0-a553-09296c0b559d) and of subsection 5.2.2.4bis (installations for waste from one specific construction and demolition site or road works) have their own subsections. A contractor that keeps bonded asbestos waste on its own construction site without operating such a classified establishment is not addressed by this article; other rules (waste, transport, occupational safety) may apply and are not covered here.","Art. 5.2.1.1 § 3 disapplies the conditions on the acceptance of waste, the work plan and the establishment and infrastructure for storage of waste, pending its regular removal, in the establishment where the waste is produced; whether that covers this article was not determined.","LR5 improvement 2026-12-25: split from lk-06108d05-439a-49ec-a8b4-557ba7c49b00; the scope of chapter 5.2 (art. 5.2.1.1 § 1) and the subsection heading are cited and the actor is limited to the operator of a covered establishment.","Research proposition only, not legal advice and not an executable rule; not authorisation to remove or handle asbestos; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-06108d05-439a-49ec-a8b4-557ba7c49b00","evidenceIds":["e1"],"note":"Atomic successor (art. 5.2.2.4.3, first sentence) of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e3","e1","e2"],"note":"Start of the present heading of subsection 5.2.2.4 of VLAREM II, which fixes the establishments covered: its marker names art. 48 of the Flemish government decree of 3 May 2019, in force on 1 October 2019. Art. 5.2.2.4.3 itself is printed in its version from 1 August 2006 and art. 5.2.1.1 in its version from 4 October 2014. The same requirement applied before 1 October 2019 under an earlier heading, whose scope is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-bc8aa3e7-789e-4313-bf72-1db62e1f9437

- inputSha256: `d3ae2715b037a6ebb4d7d0f157244b2ddde26d97fc42925bc3a5daf137d238aa`
- dependencyDigests: `{"lk-802f18eb-caa4-450d-919f-5556e628aee2": "ee3e43040439238f0e5b0962408988134c4a1790bb56a6ca0ca7782717644c7f"}`
- passages: flemish-permit-government-decree-2015/p-9fa2d95477bbc858edeb0161 (context), flemish-permit-government-decree-2015/p-0cc569bcb54a1e445965f012 (cited), flemish-permit-government-decree-2015/p-4f23ea3a9853dc35f18ea663 (cited), flemish-permit-government-decree-2015/p-b0f919ad534ef7c1f2d75367 (cited), flemish-permit-government-decree-2015/p-f48a748deb9f364fe44d4f57 (context), flemish-permit-government-decree-2015/p-b29784a2079ea17dd06c4703 (context), flemish-permit-government-decree-2015/p-a54633c5e41619ccf46c035d (cited), flemish-permit-government-decree-2015/p-8671cdd393691dcf5bedd2f9 (context), flemish-permit-decree-2014/p-516d783deee75cd5865ea7a7 (context), flemish-permit-decree-2014/p-16d2c2f27dca92e43d4f91c3 (cited), flemish-permit-decree-2014/p-3f5632c1a861164362d93bde (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bc8aa3e7-789e-4313-bf72-1db62e1f9437","kind":"obligation","title":"Flemish Environmental Permit Government Decree 2015, art. 135, §§ 1 and 2 (version from 23 February 2017): unless the Flemish Government itself took the decision to suspend or revoke the environmental permit, the permit holder or operator may appeal against it to the Flemish Government, represented by the Flemish minister for the environment, by secure delivery within a thirty-day lapse period starting on the day after the notification of art. 134, § 4; the appeal suspends the decision, and arts. 110 to 114 apply mutatis mutandis to its handling","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-0cc569bcb54a1e445965f012","versionId":"1283751","versionStart":"2017-02-23","quote":"§ 1. Tenzij de beslissing tot schorsing of opheffing van de omgevingsvergunning door de Vlaamse Regering is genomen, kan de vergunninghouder of exploitant tegen de beslissing beroep instellen bij de Vlaamse Regering.\nHet beroep schorst de beslissing."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-4f23ea3a9853dc35f18ea663","versionId":"1283751","versionStart":"2017-02-23","quote":"§ 2. Het beroep, vermeld in paragraaf 1, wordt met een beveiligde zending bij de Vlaamse Regering, vertegenwoordigd door de Vlaamse minister, bevoegd voor het leefmilieu, ingediend binnen een vervaltermijn van dertig dagen, die ingaat op de dag na de dag van kennisgeving, vermeld in artikel 134, § 4."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b0f919ad534ef7c1f2d75367","versionId":"1283751","versionStart":"2017-02-23","quote":"§ 3. Voor de behandeling, de beslissing en de bekendmaking van de beslissing over het beroep zijn de bepalingen van artikel 110 tot en met artikel 114 van overeenkomstige toepassing."},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-a54633c5e41619ccf46c035d","versionId":"1317614","versionStart":"2017-06-01","quote":"De termijn voor het indienen van beroepen wordt niet opgeschort."},{"id":"e5","sourceId":"flemish-permit-decree-2014","passageId":"p-16d2c2f27dca92e43d4f91c3","versionId":"1318937","versionStart":"2017-06-01","quote":"De bepalingen van het eerste en tweede lid gelden ook voor de procedures tot bijstelling of afwijking van de milieuvoorwaarden, schorsing of opheffing van de vergunning en inzake genetisch gemodificeerde of pathogene organismen."}],"actor":{"text":"The holder or operator of an environmental permit that was suspended or revoked.","evidenceIds":["e1"]},"action":{"text":"May lodge an appeal against the suspension or revocation decision with the Flemish Government by secure delivery; the appeal suspends the decision.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The appeal suspends the suspension or revocation decision.","evidenceIds":["e1"]},{"text":"The handling of the appeal, the decision on it and the publication of that decision follow arts. 110 to 114 of this decree mutatis mutandis (§ 3); those articles are not restated here.","evidenceIds":["e3"]}],"exceptions":[{"text":"No appeal lies to the Flemish Government when the Flemish Government itself took the suspension or revocation decision.","evidenceIds":["e1"]}],"timing":[{"text":"The appeal is lodged by secure delivery with the Flemish Government, represented by the Flemish minister for the environment, within a lapse period of thirty days that starts on the day after the day of the notification of art. 134, § 4 (§ 2).","evidenceIds":["e2"]},{"text":"Art. 162/4 (version from 1 June 2017) states that the period for lodging appeals is not suspended by a general technical failure.","evidenceIds":["e4"]}],"quantities":[{"text":"Thirty-day lapse period.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); arts. 134 and 135 are shown in their version from 23 February 2017. Later amendments were not verified. Art. 162/4 is shown in its version from 1 June 2017.","Arts. 110 to 114 were not restated. The authority's procedure and the notification that starts the appeal period (art. 134) are in lk-802f18eb-caa4-450d-919f-5556e628aee2.","LR5 improvement 2026-12-25: split from lk-ebfae28d-403c-4852-811e-d870e1d36c90 by article, because the authority's procedure of art. 134 and the holder's or operator's appeal of art. 135 have different actors, triggers and periods; this successor holds art. 135, §§ 1 and 2, with the § 3 cross-reference and the art. 162/4 rule that appeal periods are not suspended.","Research proposition checked against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ebfae28d-403c-4852-811e-d870e1d36c90","evidenceIds":["e1","e2"],"note":"Atomic successor: art. 135, §§ 1 and 2 (holder's or operator's appeal to the Flemish Government)."},{"type":"DEPENDS_ON","target":"lk-802f18eb-caa4-450d-919f-5556e628aee2","evidenceIds":["e2"],"note":"The thirty-day appeal period starts on the day after the notification of art. 134, § 4, stated in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-01","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Latest start among the quoted parts: art. 162/4 of the Flemish government decree of 27 November 2015 (a technical failure does not suspend the appeal period) starts on 1 June 2017. The right of appeal in art. 135 is older; its archived version starts on 23 February 2017. Transitional rule, art. 397, §§ 2 to 4, of the decree of 25 April 2014: where the college of mayor and aldermen was the competent authority and had chosen this in time, procedures started before 1 June 2017, or in some cases up to 31 December 2017, still followed the procedural rules of 22 February 2017, also for suspension and revocation."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-cceb7b8a-6c00-4faa-a499-561843c0c13e

- inputSha256: `53f588fec90d0fc00bdc96cac8f85c713100d126cbdb80f01b7994875caf688e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ca45f1679cce85ee627f1080 (cited), flemish-vlarem-ii-1995/p-af4328cab758ed4881892285 (cited), flemish-vlarem-ii-1995/p-6f10454682d6b368ee3757b8 (context), flemish-vlarem-ii-1995/p-8d5af81093c30c63f5356ff6 (cited), flemish-vlarem-ii-1995/p-650ac53b0a3540498512d5d5 (context), flemish-vlarem-ii-1995/p-6c0d337e1fc8ae4c4aa04e1c (context), flemish-vlarem-ii-1995/p-0293e28ca101d7915fcc3061 (cited), flemish-vlarem-ii-1995/p-15b510e355fbecf7c011b01b (context), flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (context), flemish-vlarem-ii-1995/p-a4f719620cb1b8ebb3676a11 (cited), flemish-vlarem-ii-1995/p-b98214dd7a96cf00315ddee4 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-b9dbddf4eef21b1827f6c1d6 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c6834de3be56f462fcd8ba52 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-779b8663826b4b9250478780 (context), flemish-vlarem-ii-1995/p-c887dee5735b115249c84479 (context), flemish-vlarem-ii-1995/p-e3b915f8b49a954309af79ea (context), flemish-vlarem-ii-1995/p-3891b22d79b716bd4e93370d (cited), flemish-vlarem-ii-1995/p-06e50ffb12389ad913b211ba (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cceb7b8a-6c00-4faa-a499-561843c0c13e","kind":"obligation","title":"VLAREM II annex 5.53.1, chapter 4, introduction (geotechnical borings for soil-stability investigation, added from 4 October 2014): the borings are carried out under the company's own quality system or a quality system conforming to ISO 17025","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"Dit hoofdstuk handelt over geotechnische boringen voor het onderzoek naar de stabiliteit van de grond."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"Hoofdstuk 4. Geotechnische boringen voor het onderzoek naar de stabiliteit van de grond"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8d5af81093c30c63f5356ff6","versionStart":"2019-10-01","quote":"(Zie BVR 16 mei 2014, B.S. 24 september 2014, art. 568, I: 4 oktober 2014)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"De boring wordt uitgevoerd volgens de regels van goed vakmanschap, zoals opgenomen in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1 bij dit besluit."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd."},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-c6834de3be56f462fcd8ba52","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"andere verticale boringen dan de boringen, vermeld in rubriek 52, 53, 54 en 55.3. De volgende boringen zijn niet ingedeeld: 1) boringen voor de aanleg van peilputten in het kader van bodem- en grondwateranalyses; 2) boringen voor de aanleg van peilputten ter naleving van de milieuvoorwaarden voor de exploitatie van inrichtingen; 3) boringen ter naleving van wettelijke verplichtingen; 4) funderingsboringen; 5) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond tot 2,5 m onder het maaiveld. De volgende boringen die buiten beschermingszone type III liggen, zijn niet ingedeeld: 1) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond dieper dan 2,5 m onder het maaiveld; 2) boringen in het kader van thermische energieopslag in boorgaten waarvan de diepte beperkt blijft tot maximaal het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies, die bij dit besluit is gevoegd."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"Die boringen worden verricht volgens een eigen kwaliteitssysteem, of volgens een kwaliteitssysteem conform ISO 17025."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ca45f1679cce85ee627f1080","versionStart":"2019-10-01","quote":"* Met ingang van 4 oktober 2014 worden de volgende wijzigingen aangebracht:"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ca45f1679cce85ee627f1080","versionStart":"2019-10-01","quote":"- er worden een hoofdstuk 3 tot en met 5 toegevoegd, die luiden als volgt:"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3891b22d79b716bd4e93370d","versionStart":"2010-03-05","quote":"Dit hoofdstuk is van toepassing op niet ingedeelde lozingen in grondwater, winning van grondwater en boringen."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"ART. 5.55.1.2. (vanaf 2024-10-06)"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"ART. 6.9.1.1. (vanaf 2024-10-06)"}],"actor":{"text":"The company that carries out geotechnical borings for soil-stability investigation. The sentence names no addressee; the actor is inferred.","evidenceIds":["e1","e7"]},"action":{"text":"Carries out the borings under its own quality system or under a quality system conforming to ISO 17025.","evidenceIds":["e7"]},"conditions":[{"text":"Chapter 4 of annex 5.53.1 concerns geotechnical borings for the investigation of soil stability, including continuous and discontinuous sampling and borings for placing piezometers, pore-pressure meters, earth-pressure meters, inclinometers and extensometers.","evidenceIds":["e1","e2"]},{"text":"Annex 5.53.1 is the code of good practice for drilling, operating and closing groundwater wells to which art. 5.55.1.2 (classified borings of rubric 55) and art. 6.9.1.1 (non-classified groundwater extractions and borings) refer. Rubric 55.1 leaves geotechnical borings for soil stability down to 2.5 m below ground level unclassified, and deeper ones as well when they lie outside protection zone type III (annex 1, version from 3 November 2026); such unclassified borings fall under chapter 6.9, which applies to non-classified groundwater extractions and borings (art. 6.9.0.1). Chapter 4 itself does not name the article through which it applies.","evidenceIds":["e4","e5","e6","e11"]}],"timing":[{"text":"Chapters 3 to 5 were added to annex 5.53.1 with effect from 4 October 2014 by the Flemish government decree of 16 May 2014, art. 568, according to the Codex amendment note; the archived consolidated passage carries the version marker of 1 October 2019.","evidenceIds":["e2","e3","e9","e10"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…); annex 5.53.1 chapter 4 is printed inside the list of amendments of the annex, with the closing note of the decree of 16 May 2014, art. 568. The same chapter 4 wording is in the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not read. ISO 22475-1:2006, ISO/TS 22475-2:2006, ISO 17025 and chapter 22 of standard specification SB260 are not archived.","The next sentence ('De uitvoering is in elk geval conform :') requires execution in conformity with ISO 22475-1:2006, ISO/TS 22475-2:2006 and chapter 22 of SB260; that requirement was read and is not claimed here. 'Eigen kwaliteitssysteem' is not defined.","The recognised-driller and staffing requirements of point 1 are lk-13ad73d3-237a-4805-87bd-f5a3e969304b and lk-17203221-bdae-40c2-9801-5a1115038f3b.","LR5 improvement 2026-12-25: new record for the quality-system sentence of the introduction to annex 5.53.1, chapter 4.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-3ce2a69f-8ff9-4676-9fd9-f90e31881697","evidenceIds":["e7"],"note":"Atomic successor: annex 5.53.1, chapter 4, introduction (quality system)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e6","e7","e1","e2","e3","e4","e5","e9","e10","e11","e12","e13"],"note":"Later than strictly necessary. Latest start among the quoted parts: rubric 55.1 of the classification list, which the record uses to show which borings are classified, is archived in the version from 3 November 2026. Art. 568 of the Flemish government decree of 16 May 2014 added chapter 4 to annex 5.53.1 from 4 October 2014, and the archived versions of arts. 5.55.1.2 and 6.9.1.1, which make the annex binding, start on 6 October 2024. The duty therefore applied before 3 November 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-e17396d5-a6f0-44fa-8238-f3a9174af54b

- inputSha256: `e0dfb00e7290371617ab00711e113ac81a5713091044c766d0c0f7a2590fcebe`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-7ab433abc97668e392cfe5ec (context), brussels-brudalex-2016/p-9c7ce398cca557a3ad03f919 (cited), brussels-brudalex-2016/p-38a13eac793df7410662e636 (cited), brussels-brudalex-2016/p-8d5c30a57414b56fb17ec0c0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e17396d5-a6f0-44fa-8238-f3a9174af54b","kind":"definition","title":"Brudalex art. 1.1, 50° (definition inserted by art. 1.1 of the decree of 24 October 2024, in force from 1 August 2025): a 'partij' (batch) is a separated and identifiable quantity of waste, substances or materials of homogeneous environmental quality of at most 5,000 tonnes","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-9c7ce398cca557a3ad03f919","quote":"50° \"partij\": een afgescheiden en identificeerbare hoeveelheid afvalstoffen, stoffen of materialen van homogene milieuhygiënische kwaliteit van maximum 5.000 ton;"},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-38a13eac793df7410662e636","quote":"(5)<BESL 2024-10-24/16, art. 1.1, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"Anyone applying a Brudalex provision that uses the term 'partij', in particular the rules on recycled aggregates and soil (title IV, chapters 8 and 9).","evidenceIds":["e1"]},"action":{"text":"Reads 'partij' as a separated and identifiable quantity of waste, substances or materials of homogeneous environmental quality of at most 5,000 tonnes.","evidenceIds":["e1"]},"timing":[{"text":"Inserted with marker [5 by art. 1.1 of the decree of 24 October 2024, in force from 1 August 2025.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"A batch is at most 5,000 tonnes of homogeneous environmental quality.","evidenceIds":["e1"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-2c80ae49-f89a-4f71-99ff-42d7eda4b6ef (art. 1.1, 48°-50°), one defined term per record; this record holds 50° ('partij'). 'Openbare weg' (48°) is lk-80cdabf4-f7fd-468a-80d4-d51bf520a30c and 'constructie' (49°) is lk-799edebd-327a-4146-a430-7ccc104f5993. Quotations re-checked against the archived text.","Archived Justel consolidation of the Brudalex decree of 1 December 2016 (brussels-brudalex-2016, SHA-256 97fb31bc…; header note 'tekstbijwerking tot 13-02-2025'), Dutch text. Its list of amending acts names a later decree of 17 September 2026 (published 30 November 2026) that amends only arts. 3.8.7, 3.8.10, 3.8.11 and 3.8.12. Points 48° to 54° carry marker [5, which the note under art. 1.1 dates (BESL 2024-10-24/16, art. 1.1; in force 1 August 2025). The consolidated text shows no later change to this point, and the later decree of 17 September 2026 in the list does not amend art. 1.1; an amendment not listed in the archived copy would not appear in it.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions or exceptions exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2c80ae49-f89a-4f71-99ff-42d7eda4b6ef","evidenceIds":["e1"],"note":"Atomic successor: art. 1.1, 50° (definition of 'partij', at most 5,000 tonnes)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-08-01","evidenceIds":["e1","e2"],"note":"Justel shows 1 August 2025 as the start of Art. 1.1, 50° of the Brussels waste decree of 1 December 2016 (Brudalex), under Art. 1.1 of the decree of 24 October 2024. Some articles that use the term start only on 13 August 2027 (for example Art. 4.8.7). The amending decree, with any transitional rules, is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-e7c36bd7-a464-4495-84d0-b7f399a96cdd

- inputSha256: `7320a24dbe25d47a6aa2efde91384704b7c5fa14471f58909bab32767ca6f0c4`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ca45f1679cce85ee627f1080 (context), flemish-vlarem-ii-1995/p-af4328cab758ed4881892285 (cited), flemish-vlarem-ii-1995/p-6f10454682d6b368ee3757b8 (context), flemish-vlarem-ii-1995/p-6c0d337e1fc8ae4c4aa04e1c (context), flemish-vlarem-ii-1995/p-0293e28ca101d7915fcc3061 (cited), flemish-vlarem-ii-1995/p-15b510e355fbecf7c011b01b (context), flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (context), flemish-vlarem-ii-1995/p-a4f719620cb1b8ebb3676a11 (cited), flemish-vlarem-ii-1995/p-b98214dd7a96cf00315ddee4 (context), flemish-vlarem-ii-1995/p-8d5af81093c30c63f5356ff6 (cited), flemish-vlarem-ii-1995/p-650ac53b0a3540498512d5d5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e7c36bd7-a464-4495-84d0-b7f399a96cdd","kind":"obligation","title":"VLAREM II annex 5.53.1, chapter 4, point 4, third and fourth sentences (geotechnical borings for ground-stability investigation, version from 1 October 2019): a boring must be backfilled immediately after the test is carried out, namely during the withdrawal of the casing, from the bottom up, with an execution technique that guarantees complete filling","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"Hoofdstuk 4. Geotechnische boringen voor het onderzoek naar de stabiliteit van de grond"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"Dit hoofdstuk handelt over geotechnische boringen voor het onderzoek naar de stabiliteit van de grond."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"De boring wordt uitgevoerd volgens de regels van goed vakmanschap, zoals opgenomen in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1 bij dit besluit."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"Een boring moet onmiddellijk na het uitvoeren van de proef opgevuld worden, met name tijdens het terugtrekken van de voerbuizen, van onder naar boven. De uitvoeringstechniek moet een volledige vulling van de boring garanderen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"ART. 5.55.1.2. (vanaf 2024-10-06)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"ART. 6.9.1.1. (vanaf 2024-10-06)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8d5af81093c30c63f5356ff6","versionStart":"2019-10-01","quote":"(Zie BVR 16 mei 2014, B.S. 24 september 2014, art. 568, I: 4 oktober 2014)"}],"actor":{"text":"Whoever carries out a geotechnical boring for the investigation of ground stability. The point is worded passively and does not name the responsible person; point 1 of chapter 4 requires a drilling company recognised under VLAREL (lk-3ce2a69f-8ff9-4676-9fd9-f90e31881697).","evidenceIds":["e1","e5"]},"action":{"text":"Backfills the boring immediately after the test, during the withdrawal of the casing, from the bottom up, using an execution technique that guarantees complete filling.","evidenceIds":["e5"]},"conditions":[{"text":"Applies to geotechnical borings for the investigation of ground stability (annex 5.53.1, chapter 4).","evidenceIds":["e1","e2"]},{"text":"Annex 5.53.1 is a code of good practice that binds through the articles referring to it, among them art. 5.55.1.2 (borings of chapter 5.55, rubric 55) and art. 6.9.1.1 (non-classified groundwater extractions and borings, chapter 6.9), which require borings to be carried out according to it.","evidenceIds":["e3","e4"]}],"timing":[{"text":"Immediately after the test is carried out, during the withdrawal of the casing.","evidenceIds":["e5"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): annex 5.53.1 in its consolidated version from 1 October 2019 (the passage carries amendment notes of 2014, 2017 and 2019), art. 5.55.1.2 and art. 6.9.1.1 in their versions from 6 October 2024; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 holds the quoted annex wording. The authentic Belgian Official Gazette text was not checked.","Which referring article makes chapter 4 of annex 5.53.1 binding for a given boring depends on its classification (for example rubric 55 or non-classified), which the annex does not settle and which was not determined here.","Chapter 4 also requires execution in accordance with ISO 22475-1:2006, ISO/TS 22475-2:2006 and chapter 22 of standard specification SB260; these documents are not archived and were not read.","Other requirements of chapter 4: point 1 in lk-3ce2a69f-8ff9-4676-9fd9-f90e31881697, point 5 in lk-38e4f0f7-36a8-4e65-b837-f57575ef2c0f, point 6 in lk-a120f31b-fff7-4e1e-87d4-d856975f6961, lk-fed8c22b-f362-4d88-a6cc-41aec3abc573 and lk-98d52685-15c2-439f-ae59-63b42699ae2f; points 2 to 4 in lk-b1e36ba8-b287-4a03-b3e9-3d3fab43f93b, lk-162e76b4-d7f0-4d23-87bc-17a69dafc86b, lk-d0e95208-351f-439d-95fc-994af5bd74d0 and lk-e7c36bd7-a464-4495-84d0-b7f399a96cdd.","The contract-documents exception of point 4 is worded for sealing ('afgedicht'); these sentences state no exception of their own. The last sentence of point 4 (the field-investigation report must show the numbers and lengths of the borings) is not stated in this record.","LR5 improvement 2026-12-25: split from the compound record lk-71ca146c-b2fa-4d7f-8918-9f212466083d, which joined points 2, 3 and 4 of annex 5.53.1, chapter 4; this record states point 4, third and fourth sentences (immediate bottom-up backfilling with complete filling). Quotations re-checked against the archived text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-71ca146c-b2fa-4d7f-8918-9f212466083d","evidenceIds":["e5"],"note":"Atomic successor: annex 5.53.1, chapter 4, point 4, third and fourth sentences (immediate bottom-up backfilling with complete filling)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-10-06","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"],"note":"Later than strictly necessary. The date is the start of the archived versions of arts. 5.55.1.2 and 6.9.1.1 of VLAREM II, which make annex 5.53.1 binding. Art. 568 of the Flemish government decree of 16 May 2014 added chapter 4 to the annex from 4 October 2014, with the same words on this point; the annex version from 1 October 2019, named in the title, did not change them. The rule therefore applied before 6 October 2024, but the earlier full texts of the two articles were not compared."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-permit-government-decree-2015 p-a18d6d13d01672b3aead957f (context by lk-802f18eb-caa4-450d-919f-5556e628aee2)

```text
De aanvraag tot het bijstellen van de omgevingsvergunning voor het verkavelen van gronden, vermeld in artikel 86 van het decreet van 25 april 2014, wordt met een beveiligde zending ingediend bij de bevoegde overheid, vermeld in artikel 15 van het voormelde decreet.
De aanvrager gebruikt hiertoe :
1° het formulier, opgenomen in bijlage 6 die bij dit besluit is gevoegd;
2° de in het formulier aangewezen addenda uit de addenda-bibliotheek die is opgenomen in bijlage 2, die bij dit besluit is gevoegd.
De aanvraag omvat de gegevens die als verplicht in te vullen of bij te voegen voorgeschreven zijn in het formulier en de desbetreffende addenda.
De Vlaamse minister, bevoegd voor de ruimtelijke ordening, en de Vlaamse minister, bevoegd voor het leefmilieu, zijn gemachtigd gezamenlijk het formulier en de addenda-bibliotheek, vermeld in het tweede lid, en de dossiersamenstelling te wijzigen, waarbij minstens de volgende gegevens worden gevraagd :
1° het voorwerp van de bijstelling;
2° de identificatiegegevens van de plaats waar de bijstelling uitgevoerd zal worden;
3° in voorkomend geval, plannen;
4° in voorkomend geval, gegevens omtrent de milieueffectrapportage of de omgevingsveiligheidsrapportage;
5° in voorkomend geval, gegevens omtrent de passende beoordeling;
6° de identificatiegegevens van de aanvrager.
```

### flemish-permit-government-decree-2015 p-8e49e2fdd7189641472349cd (cited by lk-802f18eb-caa4-450d-919f-5556e628aee2)

```text
§ 1. Als de bevoegde overheid, vermeld in artikel 15 van het decreet van 25 april 2014, conform artikel 92 van het voormelde decreet het initiatief neemt om de omgevingsvergunning te schorsen of op te heffen wat betreft de exploitatie van een ingedeelde inrichting of activiteit, brengt het bevoegde bestuur de vergunninghouder of exploitant daarvan met een beveiligde zending op de hoogte.
De vergunninghouder of exploitant wordt gehoord op zijn verzoek.
```

### flemish-permit-government-decree-2015 p-b6561b7c92b9a03e699f2d70 (cited by lk-802f18eb-caa4-450d-919f-5556e628aee2)

```text
§ 2. Op dezelfde dag als de verzending van de kennisgeving, vermeld in paragraaf 1, vraagt het bevoegde bestuur het advies van het adviserend schepencollege en de toezichthouder die conform titel XVI van het DABM bevoegd is, over het voornemen om de omgevingsvergunning volledig of gedeeltelijk te schorsen of op te heffen wat betreft de exploitatie van een ingedeelde inrichting of activiteit.
In afwijking van het eerste lid wordt het adviserend schepencollege niet om advies gevraagd als het betrokken college van burgemeester en schepenen conform artikel 15 van het decreet van 25 april 2014 de bevoegde overheid is.
Het adviserend schepencollege en de toezichthouder, vermeld in het eerste lid, verlenen hun advies over het voornemen om de omgevingsvergunning volledig of gedeeltelijk te schorsen of op te heffen binnen een vervaltermijn van zestig dagen, samen met een eensluidend verklaard afschrift van de processen-verbaal van vaststelling van de overtredingen die door hen of in hun opdracht zijn opgesteld.
Artikel 29 van het decreet van 25 april 2014 is van overeenkomstige toepassing.
```

### flemish-permit-government-decree-2015 p-e256c483881efc18fcf677f8 (cited by lk-802f18eb-caa4-450d-919f-5556e628aee2)

```text
§ 3. De bevoegde overheid neemt binnen honderdtwintig dagen na de verzending van de kennisgeving, vermeld in paragraaf 1, een beslissing over de al dan niet volledige of gedeeltelijke opheffing of schorsing van de omgevingsvergunning.
```

### flemish-permit-government-decree-2015 p-9fa2d95477bbc858edeb0161 (cited by lk-802f18eb-caa4-450d-919f-5556e628aee2, lk-bc8aa3e7-789e-4313-bf72-1db62e1f9437)

```text
§ 4. Het bevoegde bestuur brengt met een beveiligde zending uiterlijk tien dagen na de datum waarop de beslissing is genomen, de volgende personen en instanties op de hoogte van de beslissing :
1° de vergunninghouder of exploitant;
2° de toezichthouder, vermeld in paragraaf 2, eerste lid;
3° het betrokken college van burgemeester en schepenen, tenzij het zelf de beslissing heeft genomen.
```

### flemish-permit-government-decree-2015 p-0cc569bcb54a1e445965f012 (cited by lk-802f18eb-caa4-450d-919f-5556e628aee2, lk-bc8aa3e7-789e-4313-bf72-1db62e1f9437)

```text
§ 1. Tenzij de beslissing tot schorsing of opheffing van de omgevingsvergunning door de Vlaamse Regering is genomen, kan de vergunninghouder of exploitant tegen de beslissing beroep instellen bij de Vlaamse Regering.
Het beroep schorst de beslissing.
```

### flemish-permit-decree-2014 p-7b92e0b1fcd183b54212b75d (context by lk-802f18eb-caa4-450d-919f-5556e628aee2)

```text
...
```

### flemish-permit-decree-2014 p-516d783deee75cd5865ea7a7 (cited by lk-802f18eb-caa4-450d-919f-5556e628aee2, lk-bc8aa3e7-789e-4313-bf72-1db62e1f9437)

```text
§ 1. Dit decreet treedt in werking op 23 februari 2017, met uitzondering van:
1° artikel 2, dat al in werking is getreden met toepassing van artikel 3 van het besluit van de Vlaamse Regering van 13 februari 2015 tot aanwijzing van de Vlaamse en provinciale projecten ter uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning;
2° artikel 9, 10 en 16 die uitwerking hebben vanaf 28 november 2016;
3° artikel 204 tot en met 206, die in werking treden op 1 januari 2018;
4° paragraaf 2 en 3 die in werking treden op 1 februari 2017.
```

### flemish-permit-decree-2014 p-16d2c2f27dca92e43d4f91c3 (cited by lk-802f18eb-caa4-450d-919f-5556e628aee2, lk-bc8aa3e7-789e-4313-bf72-1db62e1f9437)

```text
§ 2. Als het college van burgemeester en schepenen de bevoegde overheid is, worden aanvragen, meldingen, verzoeken of initiatieven, vermeld in dit decreet, ingediend of opgestart vanaf 23 februari 2017 behandeld op grond van de procedureregels die geldig waren op 22 februari 2017, op voorwaarde dat akte is genomen, overeenkomstig paragraaf 3.
Er wordt evenwel gebruikgemaakt van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het DABM, zoals deze zal gelden op 23 februari 2017.
De bepalingen van het eerste en tweede lid gelden ook voor de procedures tot bijstelling of afwijking van de milieuvoorwaarden, schorsing of opheffing van de vergunning en inzake genetisch gemodificeerde of pathogene organismen.
Vergunningen die worden verleend op basis van aanvragen gedaan vanaf 23 februari 2017 die behandeld worden op grond van de procedureregels die geldig waren op 22 februari 2017, gelden voor onbepaalde duur. In afwijking op de onbepaalde duur kan de bevoegde overheid beslissen een vergunning geheel of gedeeltelijk voor een bepaalde duur te verlenen in de gevallen, vermeld in artikel 68.
De verplichtingen, vermeld in artikel 387, derde lid, zijn van overeenkomstige toepassing. De Vlaamse Regering kan hierover verdere regels vaststellen.
Procedures in beroepen tegen uitdrukkelijke of stilzwijgende beslissingen worden behandeld op grond van de procedureregels die van toepassing waren in eerste administratieve aanleg.
```

### flemish-permit-decree-2014 p-3f5632c1a861164362d93bde (context by lk-802f18eb-caa4-450d-919f-5556e628aee2, lk-bc8aa3e7-789e-4313-bf72-1db62e1f9437)

```text
§ 3. Het college van burgemeester en schepenen kan slechts gebruikmaken van de mogelijkheid om aanvragen, meldingen, verzoeken of initiatieven te behandelen op grond van de bepalingen die geldig waren op 22 februari 2017, als vermeld in paragraaf 2, als de bevoegde ministers hiervan akte hebben genomen.
Het verzoek tot aktename, vermeld in het eerste lid, wordt behandeld als volgt:
1° het college van burgemeester en schepenen deelt, op straffe van onontvankelijkheid, uiterlijk op 14 februari 2017, haar beslissing tot toepassing van de mogelijkheid, vermeld in paragraaf 1, mee aan het Departement Ruimtelijke Ordening, Woonbeleid en Onroerend Erfgoed, met een aangetekend schrijven;
2° het college van burgemeester en schepenen vermeldt in haar beslissing tot wanneer zij de bepalingen die geldig waren op 22 februari 2017 wenst toe te passen, met als uiterste datum 1 juni 2017;
3° de Vlaamse minister, bevoegd voor Ruimtelijke Ordening, en de Vlaamse minister, bevoegd voor Leefmilieu, nemen gezamenlijk akte van deze mededeling.
```

### brussels-brudalex-2016 p-7ab433abc97668e392cfe5ec (context by lk-80cdabf4-f7fd-468a-80d4-d51bf520a30c, lk-e17396d5-a6f0-44fa-8238-f3a9174af54b)

```text
13° "milieu-informatie": de informatie zoals omschreven door de ordonnantie van 18 maart 2004 inzake toegang tot milieu-informatie;
14° "batterijen en accu's": bron van door rechtstreekse omzetting van chemische energie verkregen elektrische energie, bestaande uit een of meer primaire (niet-oplaadbare) batterijcellen of uit een of meer secundaire (oplaadbare) batterijcellen;
15° "afgedankte batterijen of accu's": elke batterij of accu waarvan de houder zich ontdoet, of voornemens is zich te ontdoen of zich moet ontdoen en die een afvalstof vormt in de zin van de ordonnantie afvalstoffen, ongeacht het gewicht, de vorm, het volume, de samenstelling of het gebruik;
16° "band": elke volle of met lucht gevulde rubberband, met inbegrip van bandages en met uitzondering van fietsbanden;
17° "versleten band": elke band die, zonder voorbereiding voor hergebruik, niet of niet meer kan gebruikt worden voor het doel waarvoor de band oorspronkelijk bestemd was en waarvan de houder zich ontdoet, voornemens is zich te ontdoen of zich moet ontdoen;
18° "elektrische en elektronische apparatuur (EEA)": apparaten die afhankelijk zijn van elektrische stromen of elektromagnetische velden om naar behoren te werken en apparaten voor het opwekken, overbrengen en meten van die stromen en velden en die bedoeld zijn voor gebruik met een spanning van maximaal 1 000 volt bij wisselstroom en 1 500 volt bij gelijkstroom;
19° "afgedankte elektrische en elektronische apparatuur (AEEA)": de elektrische en elektronische apparatuur, met inbegrip van alle onderdelen, sub-eenheden en verbruiksmaterialen die volledig deel uitmaken van het product op het moment dat het wordt afgedankt, waarvan de houder zich ontdoet, voornemens is zich te ontdoen of zich moet ontdoen en die een afvalstof vormt in de zin van de ordonnantie afvalstoffen;
20° "huishoudelijk AEEA": AEEA dat afkomstig is van particuliere huishoudens en AEEA dat afkomstig is van commerciële, industriële, institutionele en andere bronnen en die naar aard en hoeveelheid met die van particuliere huishoudens vergelijkbaar is. Afvalstoffen van EEA die waarschijnlijk zowel door particuliere huishoudens als door andere gebruikers dan particuliere huishoudens worden gebruikt, worden in elk geval als huishoudelijk AEEA aangemerkt; In geval van twijfel over het huishoudelijk of professionele karakter van een apparaat wordt de beslissing ter goedkeuring voorgelegd aan het Instituut;
21° "vennootschappen met sociaal oogmerk": verenigingen zonder winstoogmerk en vennootschappen met sociaal oogmerk, erkend overeenkomstig het besluit van 16 juli 2010 van de Brusselse Hoofdstedelijke Regering betreffende de erkenning en de betoelaging van verenigingen zonder winstoogmerk en van vennootschappen met sociaal oogmerk die bedrijvig zijn in de hergebruik- en recyclingsector in de zin van het besluit.
22° "valoriseerbare materialen" : afvalstoffen die het statuut van afvalstoffen kunnen verliezen in het Brussels Hoofdstedelijk Gewest :
- als ze de einde-afvalfase hebben bereikt in het Vlaams Gewest volgens artikel 36 van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen of
- als ze de einde-afvalfase hebben bereikt in het Waals Gewest volgens artikel 4 ter van het decreet van 27 juni 1996 betreffende afvalstoffen of als ze gevaloriseerd kunnen worden volgens de bepalingen van het besluit van de Waalse Regering van 14 juni 2001 waarbij de nuttige toepassing van sommige afvalstoffen bevorderd wordt;
23° "ordonnantie milieuvergunningen": de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen;
24° "ordonnantie afvalstoffen": de ordonnantie van 14 juni 2012 betreffende afvalstoffen;
25° "ordonnantie bodem": de ordonnantie van 5 maart 2009 betreffende het beheer en de sanering van verontreinigde bodems;
26° "wetboek van inspectie": het wetboek van inspectie, preventie, vaststelling en bestraffing van milieumisdrijven, en milieuaansprakelijkheid, zoals ingesteld door de ordonnantie van 8 mei 2014 tot wijziging van de ordonnantie van 25 maart 1999 betreffende de opsporing, de vaststelling, de vervolging en de bestraffing van misdrijven inzake leefmilieu alsook andere wetgevingen inzake milieu, en tot instelling van een Wetboek van inspectie, preventie, vaststelling en bestraffing van milieumisdrijven, en milieuaansprakelijkheid;
27° "Minister": de Minister tot wiens bevoegdheid het leefmilieu behoort.
[3 28° "Verordening (EG) nr. 1013/2006": Verordening (EG) Nr. 1013/2006 van het Europees Parlement en de Raad van 14 juni 2006 betreffende de overbrenging van afvalstoffen;
29° "Verordening (EG) nr. 1069/2009": Verordening (EG) Nr. 1069/2009 van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot intrekking van Verordening (EG) nr. 1774/2002;
30° "Verordening (EU) nr. 142/2011": Verordening (EU) nr. 142/2011 van de Commissie van 25 februari 2011 tot uitvoering van Verordening (EG) nr. 1069/2009 van het Europees Parlement en de Raad tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot uitvoering van Richtlijn 97/78/EG van de Raad wat betreft bepaalde monsters en producten die vrijgesteld zijn van veterinaire controles aan de grens krachtens die richtlijn;
```

### brussels-brudalex-2016 p-9c7ce398cca557a3ad03f919 (cited by lk-80cdabf4-f7fd-468a-80d4-d51bf520a30c, lk-e17396d5-a6f0-44fa-8238-f3a9174af54b)

```text
31° "compostering": een aerobe gecontroleerde afbraak van biodegradeerbare materie, die door het vrijkomen van biologische warmte toelaat om geschikte temperaturen te bekomen voor het ontwikkelen van thermofiele bacteriën;
32° "bijkomend inzamelpunt": inrichting voor het inzamelen van afvalstoffen zoals bedoeld in punt 14 toegevoegd na de tabel van de bijlage van het besluit van de Brusselse Hoofdstedelijke regering van 4 maart 1999 tot vaststelling van de ingedeelde inrichtingen van klasse IB, IC, ID, II en III met toepassing van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen;
33° "matras": product bestemd om op te slapen en te rusten, geschikt voor het gebruik door elk persoon voor een lange periode, bestaand uit een sterke hoes, gevuld met kernmaterialen, en dat kan worden geplaatst op een bestaande ondersteunende bedstructuur, inclusief toppers die bovenop de matras worden gelegd;
34° "afgedankte matras": elke matras die onder de definitie van "afvalstof" valt zoals beoogd in artikel 3, 1°, van de ordonnantie afvalstoffen, ongeacht het gewicht, de vorm, het volume, de samenstelling of het gebruik;
35° "kunststof": een materiaal bestaande uit een polymeer zoals bedoeld in artikel 3, punt 5, van Verordening (EG) nr. 1907/2006, waaraan mogelijk additieven of andere stoffen zijn toegevoegd, en dat als een structureel hoofdbestanddeel van eindproducten kan worden gebruikt, met uitzondering van natuurlijke polymeren die niet chemisch zijn gewijzigd;
36° "product voor eenmalig gebruik": een product dat niet werd bedacht, ontworpen of in de handel gebracht om binnen zijn levensduur meerdere cycli te maken door te worden teruggestuurd naar een producent om opnieuw gevuld te worden of opnieuw gebruikt te worden voor het doel waarvoor het gemaakt was;
37° "kunststofproduct voor eenmalig gebruik": een product dat geheel of gedeeltelijk van kunststof is gemaakt en niet werd bedacht, ontworpen of in de handel gebracht om binnen zijn levensduur meerdere cycli te maken door te worden teruggestuurd naar een producent om opnieuw gevuld te worden of opnieuw gebruikt te worden voor het doel waarvoor het gemaakt was;
38° "vistuig": elk voorwerp of onderdeel van een werktuig dat wordt gebruikt in de visserij of de aquacultuur om in zee levende organismen af te zonderen, te vangen of te kweken, of dat op het zeeoppervlak drijft en wordt uitgezet met als doel dergelijke in zee levende organismen aan te trekken, te vangen of te kweken;
39° "vistuigafval": elk vistuig dat valt onder de definitie van "afvalstoffen" in artikel 3, 1°, van de ordonnantie afvalstoffen, met inbegrip van alle afzonderlijke bestanddelen, stoffen of materialen die deel uitmaakten of bevestigd waren aan dergelijk vistuig toen het werd afgedankt, werd achtergelaten of verloren raakte;
40° "vochtige doekjes": alle vooraf bevochtigde doekjes voor persoonlijke hygiëne, en huishoudelijk gebruik;
41° "ballonnen": alle ballonnen, met uitzondering van ballonnen voor industriële of andere professionele toepassingen en die niet op particuliere basis aan consumenten worden verstrekt;
42° "tabaksproducten": producten die geconsumeerd kunnen worden en die, al is het slechts ten dele, bestaan uit tabak, ook indien genetisch gemodificeerd;
43° "peuken": alle afval van tabaksproducten met plastic filters voor eenmalig gebruik en alle afval van plastic filters voor eenmalig gebruik dat op de markt is gebracht als producten die in combinatie met tabaksproducten moeten worden gebruikt;
44° "cateringmateriaal": alles wat gebruikt wordt voor het aanbieden en het nuttigen van etenswaren en drank, met uitsluiting van voorverpakte dranken of etenswaren;
45° "cateringmateriaal voor eenmalig gebruik": cateringmateriaal dat een product voor eenmalig gebruik is;
46° "bereide voedingsmiddelen": voedingsmiddelen die ter plaatse worden klaargemaakt, samengesteld, geschikt, opgewarmd, geregenereerd of ontdooid;
47° "openbare entiteit": elke rechtspersoon die behoort tot één van de categorieën bedoeld in artikel 1.3.1, 4°, van de ordonnantie van 2 mei 2013 houdende het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing, met uitzondering van federale en gemeenschapsoverheden en van Europese en internationale instellingen]3;
[5 48° "openbare weg": een weg zoals gedefinieerd in artikel 2, 18° van de ordonnantie van 3 juli 2008 betreffende bouwplaatsen op de openbare weg;
49° "constructie": een bouwwerk, kunstwerk, waterbouwkundig werk of een weg;
50° "partij": een afgescheiden en identificeerbare hoeveelheid afvalstoffen, stoffen of materialen van homogene milieuhygiënische kwaliteit van maximum 5.000 ton;
```

### brussels-brudalex-2016 p-38a13eac793df7410662e636 (cited by lk-80cdabf4-f7fd-468a-80d4-d51bf520a30c, lk-e17396d5-a6f0-44fa-8238-f3a9174af54b)

```text
51° "eindgebruiker": de eigenaar, exploitant of gebruiker van het ontvangende perceel die de opdracht heeft gegeven om het gerecycleerd granulaat of de grond te gebruiken, of bij ontstentenis de aannemer belast met deze werken;
52° "puin": de granulometrische steenachtige en zandige fractie en de bitumineuze fractie van bouw- en sloopafval afkomstig van bouw-, renovatie- of sloopwerken van constructies;
53° "gerecycleerd granulaat": de granulometrische steenachtige en zandige fractie en de bitumineuze fractie afkomstig van de verwerking van puin;
54° "breker": een inrichting of een uitrusting voor de mechanische verwerking van puin tot gerecycleerd granulaat.]5
§ 2. [4 § 2. Onverminderd de definities in dit artikel zijn de definities van
- de ordonnantie milieuvergunningen,
- de ordonnantie afvalstoffen,
- de ordonnantie bodem,
- de Europese verordeningen bedoeld in paragraaf 1
van toepassing op het huidig besluit]4.
----------
(1)<BESL 2019-06-06/23, art. 1, 003; Inwerkingtreding : 15-08-2019>
(2)<ORD 2021-05-06/01, art. 40, 004; Inwerkingtreding : 22-05-2021>
(3)<BESL 2022-06-23/14, art. 1.1, 005; Inwerkingtreding : 08-08-2022>
(4)<BESL 2022-06-23/14, art. 1.2, 005; Inwerkingtreding : 08-08-2022>
(5)<BESL 2024-10-24/16, art. 1.1, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-8d5c30a57414b56fb17ec0c0 (context by lk-80cdabf4-f7fd-468a-80d4-d51bf520a30c, lk-e17396d5-a6f0-44fa-8238-f3a9174af54b)

```text
Art. 1.2.Toepassingsgebied
§ 1. Dit besluit regelt het beheer van afvalstoffen.
§ 2. Dit besluit voorziet in de omzetting van de volgende richtlijnen:
1. richtlijn 2006/66/EG van het Europees Parlement en de Raad van 6 september 2006 inzake batterijen en accu's, alsook afgedankte batterijen en accu's en tot intrekking van richtlijn 91/157/EEG;
2. richtlijn 2000/53/EG van het Europees Parlement en de Raad van 18 september 2000 betreffende afgedankte voertuigen;
3. richtlijn 2012/19/EU van het Europees Parlement en de Raad van 4 juli 2012 betreffende afgedankte elektrische en elektronische apparatuur (AEEA);
4. richtlijn 2008/98/EG van het Europees Parlement en de Raad betreffende afvalstoffen en tot intrekking van een aantal richtlijnen.
[1 5. artikelen 4 en 8 van de richtlijn (EU) 2019/904 van het Europees Parlement en de Raad van 5 juni 2019 betreffende de vermindering van de effecten van bepaalde kunststofproducten op het milieu.
6. artikel 16.2, lid 2, c) van de richtlijn (EU) 2020/2184 van het Europees Parlement en de Raad van 16 december 2020 betreffende de kwaliteit van voor menselijke consumptie bestemd water.]1
----------
(1)<BESL 2022-06-23/14, art. 1.3, 005; Inwerkingtreding : 08-08-2022>
HOOFDSTUK 2. - Traceerbaarheid, register en rapportage
Afdeling 1. [1 Bepalingen betreffende de traceerbaarheid van afvalstoffen en materialen]1
----------
(1)<BESL 2024-10-24/16, art. 1.2, 006; Inwerkingtreding : 01-08-2025>
```

### flemish-vlarem-ii-1995 p-0293e28ca101d7915fcc3061 (cited by lk-8a116a87-9a88-40e2-8997-d4c5ac4a9c14, lk-a120f31b-fff7-4e1e-87d4-d856975f6961, lk-b1e36ba8-b287-4a03-b3e9-3d3fab43f93b, lk-cceb7b8a-6c00-4faa-a499-561843c0c13e, lk-e7c36bd7-a464-4495-84d0-b7f399a96cdd)

```text
ART. 5.55.1.2. (vanaf 2024-10-06)
De boring wordt uitgevoerd volgens de regels van goed vakmanschap, zoals opgenomen in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1 bij dit besluit. Elke verontreiniging van het grondwater wordt vermeden, zowel tijdens de aanleg als tijdens de exploitatie. Het uitvoeren van een boring, aanleggen of wijzigen van de constructie in een boorgat en buiten dienst stellen van een boring mag vanaf 1 januari 2015 alleen gebeuren door een boorbedrijf, erkend volgens het VLAREL, voor de desbetreffende discipline, vermeld in artikel 6, 7°, a), van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het voormelde besluit.
Het boorgat wordt bovenaan afgedicht om verontreiniging van de grondwaterlagen te voorkomen.
Het is verboden verschillende watervoerende lagen met elkaar in verbinding te brengen. Inzonderheid worden er ter hoogte van de scheidende lagen kleistoppen geplaatst of wordt de ruimte ter hoogte van scheidende lagen gecementeerd.
```

### flemish-vlarem-ii-1995 p-15b510e355fbecf7c011b01b (cited by lk-8a116a87-9a88-40e2-8997-d4c5ac4a9c14, lk-a120f31b-fff7-4e1e-87d4-d856975f6961, lk-b1e36ba8-b287-4a03-b3e9-3d3fab43f93b, lk-cceb7b8a-6c00-4faa-a499-561843c0c13e, lk-e7c36bd7-a464-4495-84d0-b7f399a96cdd)

```text
ART. 5.55.2.7. (vanaf 2024-10-06)
```

### flemish-vlarem-ii-1995 p-b9a2e7fa2aa5f433ebaf1fb4 (context by lk-8a116a87-9a88-40e2-8997-d4c5ac4a9c14)

```text
§1. Alleen als alle testen, vermeld in artikel 5.55.2.6, het bestaan van lekken uitsluiten, kan er aan het water een antivriesmiddel worden toegevoegd.
```

### flemish-vlarem-ii-1995 p-ca6741de7b2dc0a7d3051966 (cited by lk-8a116a87-9a88-40e2-8997-d4c5ac4a9c14)

```text
§2. Als het gebruik van een antivriesmiddel noodzakelijk is, worden alleen toegelaten antivriesmiddelen gebruikt, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
De samenstelling van het antivriesmiddel en de mengverhouding met het water wordt ter inzage gehouden van de toezichthouders.
Toegelaten antivriesmiddelen zijn monopropyleenglycol of bietenderivaat. De Vlaamse Milieumaatschappij kan de toegelaten antivriesmiddelen aanvullen of wijzigen. De toegelaten antivriesmiddelen worden bekendgemaakt in het Belgisch Staatsblad. De Vlaamse Milieumaatschappij kan alleen een antivriesmiddel toelaten of wijzigen als het gebruik van het antivriesmiddel bij een accidenteel lek niet leidt tot een aantasting van de kwaliteit van het grondwater die ernstiger is dan bij een lek van monopropyleenglycol.
```

### flemish-vlarem-ii-1995 p-3c9450ba5ae30e8738b31cb6 (cited by lk-8a116a87-9a88-40e2-8997-d4c5ac4a9c14)

```text
§3. Voor inrichtingen die voor 1 januari 2012 vergund zijn, gelden de verplichtingen, vermeld in paragraaf 1 van dit artikel niet en gelden de verplichtingen, vermeld in paragraaf 2 van dit artikel, vanaf 1 januari 2015.
```

### flemish-vlarem-ii-1995 p-f1d9e86878415bba510a5fb8 (context by lk-8a116a87-9a88-40e2-8997-d4c5ac4a9c14)

```text
ART 5.64.1. (vanaf 2025-04-08)
Voor inrichtingen als vermeld in rubriek 64 van de indelingslijst, worden geen sectorale voorschriften bepaald. De algemene bepalingen en eventuele bijzondere voorwaarden zijn onverminderd van toepassing.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-f1a2f46379a759d088828411 (context by lk-8a116a87-9a88-40e2-8997-d4c5ac4a9c14)

```text
ART 42. (vanaf 2024-10-06)
In artikel 5.55.1.2 van hetzelfde besluit, ingevoegd bij het besluit de Vlaamse Regering van 23 december 2011 en gewijzigd bij de besluiten van de Vlaamse Regering van 1 maart 2013, 18 maart 2016 en 3 mei 2019, worden de woorden “uitvoeren en” vervangen door de zinsnede “uitvoeren van een boring, aanleggen of wijzigen van de constructie in een boorgat en”.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-c01cdc3d107c34c789cc2b25 (cited by lk-8a116a87-9a88-40e2-8997-d4c5ac4a9c14)

```text
ART 43. (vanaf 2024-10-06)
In artikel 5.55.2.7 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 december 2011 en gewijzigd bij het besluit van de Vlaamse Regering van 27 november 2015, wordt paragraaf 2 vervangen door wat volgt:
“§2. Als het gebruik van een antivriesmiddel noodzakelijk is, worden alleen toegelaten antivriesmiddelen gebruikt, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
De samenstelling van het antivriesmiddel en de mengverhouding met het water wordt ter inzage gehouden van de toezichthouders.
Toegelaten antivriesmiddelen zijn monopropyleenglycol of bietenderivaat. De Vlaamse Milieumaatschappij kan de toegelaten antivriesmiddelen aanvullen of wijzigen. De toegelaten antivriesmiddelen worden bekendgemaakt in het Belgisch Staatsblad. De Vlaamse Milieumaatschappij kan alleen een antivriesmiddel toelaten of wijzigen als het gebruik van het antivriesmiddel bij een accidenteel lek niet leidt tot een aantasting van de kwaliteit van het grondwater die ernstiger is dan bij een lek van monopropyleenglycol.”.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-7e3594c8cb4a14c7f43efe15 (context by lk-8a116a87-9a88-40e2-8997-d4c5ac4a9c14)

```text
ART 44. (vanaf 2025-04-08)
Aan deel 5 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 1 juni 1995 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 21 mei 2021, wordt een hoofdstuk 5.64, dat bestaat uit artikel 5.64.1, toegevoegd, dat luidt als volgt:
“Hoofdstuk 5.64. Irrigatie voor landbouwdoeleinden
```

### flemish-vlarem-ii-1995 p-bc0c5469cbe9103666b05df8 (context by lk-93f6a434-e3a8-41cc-b4f8-290cb8d51c0a)

```text
ART. 2.3.7.2.1. (vanaf 2008-05-15)
De Vlaamse ministers bevoegd voor leefmilieu en waterbeleid, en de Vlaamse minster bevoegd voor gezondheidsbeleid wijzen gezamenlijk, uiterlijk op 31 maart van elk kalenderjaar, alle zwemwateren aan. Bij de aanwijzingen worden de aanvang en de duur van het badseizoen bepaald.
```

### flemish-vlarem-ii-1995 p-93f6a434e3a851ccb4f8290c (cited by lk-93f6a434-e3a8-41cc-b4f8-290cb8d51c0a)

```text
ART. 2.3.7.2.3. (vanaf 2008-05-15)
Het besluit vermeld in artikel 2.3.7.2.1 wordt bekendgemaakt in het Belgisch Staatsblad. De vaststelling als zwemwater in de zin van dit besluit wordt ook uiterlijk de dag voor de aanvang van het badseizoen ter plaatse kenbaar gemaakt overeenkomstig artikel 2.3.7.2.1. De Commissie wordt onverwijld in kennis gesteld van het besluit en, in voorkomend geval, van de redenen van een wijziging in de lijst van zwemwateren.
```

### flemish-vlarem-ii-1995 p-9f25b060a2ff10d0a28390bc (context by lk-93f6a434-e3a8-41cc-b4f8-290cb8d51c0a)

```text
ART. 2.3.7.3.1. (vanaf 2008-05-15)
Op basis van de resultaten van de zwemwaterkwaliteitsbeoordeling, uitgevoerd overeenkomstig artikel 3 van deel II van bijlage 2.3.3, deelt de Vlaamse Milieumaatschappij het zwemwater, overeenkomstig de criteria, vermeld in artikel 4 van deel II van de bijlage 2.3.3., als volgt in :
1° slecht;
2° aanvaardbaar;
3° goed, of
4° uitstekend.
```

### flemish-vlarem-ii-1995 p-ca45f1679cce85ee627f1080 (cited by lk-a120f31b-fff7-4e1e-87d4-d856975f6961, lk-b1e36ba8-b287-4a03-b3e9-3d3fab43f93b, lk-cceb7b8a-6c00-4faa-a499-561843c0c13e, lk-e7c36bd7-a464-4495-84d0-b7f399a96cdd)

```text
- In hoofdstuk 1, deel III, fase 3, punt 11.2, eerste lid, worden de woorden « onder punt 12.1. » vervangen door de woorden « onder punt 11.1. »
- In hoofdstuk 1, deel III, fase 3, punt 12, eerste lid wordt het woord « erkent » vervangen door het woord « erkend ».
- In hoofdstuk 2, punt 2, eerste lid worden tussen de woorden « aan de buitendienst van de afdeling » en de woorden « bevoegd voor grondwater » de woorden « van de Vlaamse Milieumaatschappij » ingevoegd.
(Zie BVR 24 april 2009, B.S. 15 juli 2009, artikelen 34 tot 48).
* Met ingang van 4 oktober 2014 worden de volgende wijzigingen aangebracht:
- in hoofdstuk 1, deel II, 13, en in hoofdstuk 1, deel III, fase 3, 12, worden de woorden “laboratorium erkend voor grondwateranalyses conform het besluit van de Vlaamse Regering van 29 juni 1994” telkens vervangen door de woorden “erkend laboratorium in de discipline water, deeldomein grondwater als vermeld in artikel 6, 5°, a), van het VLAREL”;
- in hoofdstuk 1, deel II, wordt voor punt 1 het volgende lid ingevoegd:
“Voordat de werkzaamheden worden opgestart, worden alle bestaande kabels en leidingen, conform KLIP (Kabel en Leiding Informatie Portaal ) en KLIM (Federaal kabel en Leiding Informatie Meldpunt) getraceerd. Daarmee rekening houdend wordt de bovenste twee meter onder het maaiveld uitgegraven.”.
- in hoofdstuk 1, deel III, fase 1, wordt voor punt 1 het volgende lid ingevoegd:
“Voordat de werkzaamheden worden opgestart, worden alle bestaande kabels en leidingen, conform KLIP (Kabel en Leiding Informatie Portaal ) en KLIM (Federaal kabel en Leiding Informatie Meldpunt) getraceerd. Daarmee rekening houdend wordt de bovenste twee meter onder het maaiveld uitgegraven.”.
- er worden een hoofdstuk 3 tot en met 5 toegevoegd, die luiden als volgt:
Hoofdstuk 3. Boringen in het kader van thermische energieopslag in boorgaten
Hieronder worden verticale boringen verstaan voor het plaatsen van zogenaamde bodemlussen. Dergelijke boringen zijn ook bekend onder de namen verticale bodemlussystemen, boorgat energieopslag (BEO) -en thermische energieopslag in boorgaten (BTES).
Naast de bepalingen die opgenomen zijn in de hoofdstukken 5.55 en 6.9 van dit besluit en de hoofdstukken 1 en 2 van deze bijlage, zijn ook de volgende bepalingen van toepassing:
1. De leidingen die worden ingebouwd, bestaan uit materialen die niet reageren met de ondergrond en het grondwater waarin ze worden ingebracht en die in het geïnstalleerde milieu een voldoende levensduur hebben.
2. De leidingen worden neergelaten in het boorgat met behulp van een haspel of een geleidingswiel.
3. In toepassing van het derde lid van artikel 5.55.1.2 of artikel 6.9.1.2 worden boringen opgevuld van onder naar boven met een vulleiding en onder continue overdruk, waarbij de mond van de vulleiding zich steeds onder of op het niveau van de plaats van de opvulling bevindt om insluiting van lucht en dergelijke te voorkomen. De opvulling wordt uitgevoerd met een vorstbestendig vulmiddel met een geattesteerde doorlatendheid na uitharden van minder dan 10-8 m/s.
4. Een attest van het vulmiddel en de aangetoonde doorlatendheid na uitharden en de vorstbestendigheid ervan, wordt bijgevoegd bij het boorverslag dat wordt opgemaakt. Het boorverslag wordt ter inzage van de toezichthouder gehouden.De opvulling is voldoende uitgehard voordat de inrichting in gebruik genomen wordt.
5. Er worden tijdens de aanleg minimaal drie druktesten uitgevoerd: een voor het inbrengen van de leidingen in het boorgat, een na het opvullen van het boorgat en een na de volledige koppeling van de leidingen aan het gebouwsysteem. De druktesten worden uitgevoerd met water dat voldoet aan de milieukwaliteitsnormen voor grondwater.
6. Als een of meer leidingen van de inrichting buiten gebruik worden gesteld, wordt de vloeistof die erin aanwezig is afgepompt en vervangen door water dat voldoet aan de milieukwaliteitsnormen voor grondwater. Vervolgens wordt de leiding definitief afgesloten.
```

### flemish-vlarem-ii-1995 p-af4328cab758ed4881892285 (cited by lk-a120f31b-fff7-4e1e-87d4-d856975f6961, lk-b1e36ba8-b287-4a03-b3e9-3d3fab43f93b, lk-cceb7b8a-6c00-4faa-a499-561843c0c13e, lk-e7c36bd7-a464-4495-84d0-b7f399a96cdd)

```text
Hoofdstuk 4. Geotechnische boringen voor het onderzoek naar de stabiliteit van de grond
Dit hoofdstuk handelt over geotechnische boringen voor het onderzoek naar de stabiliteit van de grond. Het beschrijft de technische bepalingen bij geotechnische monsterontnames met als doel het onderkennen van de ondergrond, en eventueel monsternamen voor verdere beproeving in een geotechnisch laboratorium en licht de uitvoering van boringen voor de plaatsing van geotechnische monitoringapparatuur toe.
Samenvattend gaat het om de uitvoering van geotechnische boringen:
• met continue en discontinue monstername;
• voor de plaatsing van peilfilters;
• voor de plaatsing van waterspanningsmeters;
• voor de plaatsing van gronddrukmeters;
• voor de plaatsing van inclinometers;
• voor de plaatsing van extensometers;
Die boringen worden verricht volgens een eigen kwaliteitssysteem, of volgens een kwaliteitssysteem conform ISO 17025. De uitvoering is in elk geval conform :
• ISO 22475-1:2006 – Deel 1
• ISO/TS 22475-2:2006 – Deel 2
• Hoofdstuk 22 van het Standaardbestek voor Kunstwerken en Waterbouw SB260 (Belgisch Staatsblad: 29 juni 2012).
1. De boringen worden vanaf 1 januari 2015 verricht door boorbedrijven, erkend volgens het VLAREL, voor de discipline vermeld in artikel 6, 7°, c).
Het bedrijf dat de boringen verricht, heeft voldoende opgeleid en gekwalificeerd personeel in dienst om de kwaliteit van de boring, de monsterbehandeling en de beschrijving van de boring en monsters te garanderen. Verder moet de opdrachtnemer minstens een deskundige met specialisatie in de geotechniek in dienst hebben, die met de supervisie van het terreinwerk belast is (zie ISO/TS 22475-2:2006).
2. Tijdens de boring worden de voerbuizen continu mee geboord waarbij de regel geldt dat het boorgereedschap zich nooit dieper dan 0,5 m onder de verbuizing mag bevinden.
3. Bij het boren in zand onder de grondwaterstand, wordt het waterpeil in het boorgat ongeveer gelijk gehouden met de grondwaterstand, ter voorkoming van grondopstijging in de voerbuizen. Bij het voorkomen van artesisch grondwater is het nodig het waterpeil in het boorgat voldoende hoger dan het grondwaterpeil in te stellen.
4. In principe worden alle boringen ten behoeve van het grondonderzoek afgedicht, tenzij anders vermeld in de opdrachtdocumenten. In deze bijzondere gevallen wordt gespecificeerd welke boringen moeten worden afgedicht en welke niet. Een boring moet onmiddellijk na het uitvoeren van de proef opgevuld worden, met name tijdens het terugtrekken van de voerbuizen, van onder naar boven. De uitvoeringstechniek moet een volledige vulling van de boring garanderen. Uit de rapportering van het terreinonderzoek moeten de aantallen en de lengtes van de boringen kunnen worden afgeleid.
5. Van al de boringen wordt onmiddellijk na uitvoering van de proeven een duidelijke schets met bruikbare referenties opgemaakt en een digitale foto genomen. De belangrijkste gegevens van de proef (en de bijbehorende onderzoekslocatie) worden samengevat in een technische fiche waarop de volgende informatie is terug te vinden:
- het label van het onderzoekspunt;
```

### flemish-vlarem-ii-1995 p-6f10454682d6b368ee3757b8 (cited by lk-a120f31b-fff7-4e1e-87d4-d856975f6961, lk-b1e36ba8-b287-4a03-b3e9-3d3fab43f93b, lk-cceb7b8a-6c00-4faa-a499-561843c0c13e, lk-e7c36bd7-a464-4495-84d0-b7f399a96cdd)

```text
- specificaties van de uitgevoerde in-situ-proeven, metingen of monsterontname (datum uitvoering, diepte, vaststelling);
- een duidelijke foto van de onderzoekslocatie met enkele duidelijke en blijvende referentiepunten op de achtergrond.
6. Tijdens het uitvoeren van de boring wordt een terreinboorstaat opgemaakt die moet worden voorgelegd bij het plaatsbezoek van de opdrachtgever en toezichthouder of binnen de week na het beëindigen van elke boring moet worden overgemaakt aan de opdrachtgever. Na elke boorcampagne levert de opdrachtnemer binnen de vijftien werkdagen in tweevoud een papieren en een digitaal rapport af bij de opdrachtgever. Dat rapport bevat minstens de volgende elementen en de eventueel in de opdrachtdocumenten gevraagde gegevens:
- het referentienummer van het rapport;
- de datum waarop het rapport opgesteld werd;
- de eventueel gewijzigde inplanting van de uitvoeringslocaties;
- de coördinaten van de uitvoeringslocaties (LAMBERT 72 + TAW-peil);
- een beschrijving van de uitvoeringsmodaliteiten (bemonsteringsmethode, opstelling);
- de bij de uitvoering aangemaakte terreinboorstaten;
- alle andere relevante vaststellingen, voorvallen, opmerkingen, enzovoort, die van belang zouden kunnen zijn bij de interpretatie van de boringen;
- de opgemeten waterpeilen;
- de belangrijkste gegevens per onderzoekslocaties en bijbehorende boring(en) worden samengevat in een technische fiche waarop de volgende informatie is terug te vinden:
- het referentienummer van het onderzoekspunt;
- de specificaties van de uitgevoerde boring(en) (datum uitvoering, diepte, vaststelling, type boring, diameter van het boorgat, wijze van heropvulling van het boorgat);
- per onderzoekslocatie een duidelijke foto met enkele referentiepunten op de achtergrond.
Boordata worden ook digitaal in het formaat, vastgesteld door de Databank Ondergrond Vlaanderen, worden bezorgd. De XML-bestanden voldoen aan de richtlijnen die de DOV heeft vastgelegd op de website http://dov.vlaanderen.be. Alleen voor data die conform de richtlijnen werden gevalideerd, is er voldaan aan voorgaande verplichting.
Hoofdstuk 5. Boringen in het kader van kathodische bescherming van gasleidingen
Dit hoofdstuk handelt over boringen in het kader van kathodische bescherming van gasleidingen.
Naast de bepalingen die opgenomen zijn in de hoofdstukken 1 en 2 van deze bijlage, zijn ook de volgende bepalingen van toepassing:
1. Ter verificatie van de vermoedelijke gelaagdheid van de ondergrond, vastgesteld tijdens het vooronderzoek, wordt tijdens de uitvoering elke vier meter een grondstaal genomen en bij iedere verandering van de aangeboorde formaties. Die informatie, samen met de waarden van de drukweerstand van de conus tijdens het boren, bepaalt de aanwezigheid en exacte diepte van kwetsbare watervoerende lagen. Die informatie is noodzakelijk om de nodige kleistoppen op de juiste positie te kunnen plaatsen om zo watervoerende grondlagen niet met elkaar in contact te brengen.
```

### flemish-vlarem-ii-1995 p-8d5af81093c30c63f5356ff6 (cited by lk-a120f31b-fff7-4e1e-87d4-d856975f6961, lk-b1e36ba8-b287-4a03-b3e9-3d3fab43f93b, lk-cceb7b8a-6c00-4faa-a499-561843c0c13e, lk-e7c36bd7-a464-4495-84d0-b7f399a96cdd)

```text
2. Bij het bereiken van de gewenste diepte wordt een anodestaaf in de boorput geplaatst. Die loopt tot aan de onderzijde van de boring. Met behulp van stortbuisjes wordt de ruimte rondom de anodestaaf opgevuld met cokes, die vooraf met zuiver water werden gemengd. Die cokes zijn noodzakelijk voor de optimale werking van de kathodische bescherming. Op de plaats waar tussen twee watervoerende grondlagen de slecht waterdoorlatende grondlaag werd
doorboord, wordt in een opvulling met zwelklei voorzien om een afsluiting te verkrijgen tussen de bovenliggende en de onderliggende watervoerende laag. Die kleistoppen onderbreken desgewenst de cokeskolom waarmee het boorgat wordt opgevuld. Om in een snelle afsluiting van de slecht waterdoorlatende grondlaag te voorzien, wordt daar een fijne zwelklei toegepast.
3. Tegelijkertijd met de anodestaaf wordt ook een ontluchtingsbuis geplaatst, in de vorm van een (geperforeerde) polyethyleenbuis. Die dient om eventuele ontstane gassen, tengevolge van de chemische reactie die plaatsvindt bij kathodische bescherming, via een geleid systeem tot aan de oppervlakte te brengen. Om eventuele vermenging van watervoerende lagen te voorkomen, wordt de polyethyleenbuis vanaf de onderzijde van elke kleistop tot aan het maaiveld niet geperforeerd. Elke bijkomende cokeskolom die zich boven een kleistop bevindt, bevat dus een nieuwe polyethyleenbuis. Die buis wordt geperforeerd over de volledige lengte van de cokeskolom, te beginnen vanaf de onderzijde van de cokeskolom tot de onderzijde van de volgende kleistop. Vanaf daar tot aan het maaiveld is de polyethyleenbuis opnieuw niet meer geperforeerd. In het uitzonderlijke geval dat de ontluchtingsbuis in een artesische watervoerende laag wordt geplaatst, wordt de ontluchtingsbuis afgesloten met een kraan en bijvoorbeeld eenmaal per jaar ontlucht.
4. Het boorgat wordt met cokes opgevuld tot aan de bovenzijde van de anodestaaf. Het boorgat wordt vanaf dit punt vervolgens opgevuld met zwelklei, tot ongeveer een meter onder het maaiveld.
5. Nadat de zwelklei aangebracht is, wordt de boorput voor de laatste meter afgewerkt met de eerder verwijderde teelaarde. De plaats van de boring wordt zo goed mogelijk in zijn oorspronkelijke staat hersteld. Het boorslib dat afkomstig is van de uitvoering van de spoelboring, wordt conform de wetgeving voor verwerking afgevoerd naar een erkende opslagplaats voor gronden. De ontluchtingsbuis wordt boven het maaiveld ondergebracht in een paaltje.
6.De exploitant zal een boorverslag, opgemaakt door dienst uitvoerder, bewaren. Het boorverslag geeft een beschrijving van de administratieve gegevens van de boring (opdrachtgever, ligging, datum, enzovoort), het boorprofiel en de beschrijving van de doorboorde grondlagen, gebruikte materialen en technieken, enzovoort.
Het boorverslag wordt digitaal in het formaat, vastgesteld door de Databank Ondergrond Vlaanderen, worden bezorgd. De XML-bestanden voldoen aan de richtlijnen die de DOV heeft vastgelegd op de website http://dov.vlaanderen.be. Alleen voor data die conform de richtlijnen werden gevalideerd, is er voldaan aan voorgaande verplichting.
(Zie BVR 16 mei 2014, B.S. 24 september 2014, art. 568, I: 4 oktober 2014)
* Met ingang van 23 februari 2017 worden de volgende wijzigingen aangebracht:
In hoofdstuk 1, deel II, punt 11 wordt het woord "milieuvergunning" vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit"
(Zie BVR 10 februari 2017, B.S. 23 februari 2017, art. 64, I: 23 februari 2017)
* Met ingang van 1 oktober 2019 worden de volgende wijzigingen aangebracht:
1° in hoofdstuk 1, deel II, 7, wordt in het tweede lid tussen de woorden "inert aanvulzand" en de woorden "dat wordt aangevoerd" de zinsnede "of fijn aanvulgrind (2-10 mm)" ingevoegd;
2° in hoofdstuk 1, deel IV, wordt in het tweede lid de zin "Het boorverslag met boorstaat en putschema dient door de exploitant te worden aangeleverd bij de aanvraag of melding van een grondwaterwinning of boring ingedeeld in VLAREM." opgeheven;
3° in hoofdstuk 2, 2.3, worden de zinnen "De wet voorziet hierin geen bepalingen. Het wordt aangeraden de opvulling te laten uitvoeren door een deskundige firma met referenties ter zake." vervangen door de zin "Verlaten grondwaterwinningen mogen vanaf 1 januari 2015 alleen worden opgevuld door een boorbedrijf, erkend volgens het VLAREL voor de desbetreffende discipline, vermeld in artikel 6, 7°, a), van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het VLAREL." (Zie BVR 3 mei 2019, art. 209, I: 1 oktober 2019).
```

### flemish-vlarem-ii-1995 p-6c0d337e1fc8ae4c4aa04e1c (context by lk-a120f31b-fff7-4e1e-87d4-d856975f6961, lk-b1e36ba8-b287-4a03-b3e9-3d3fab43f93b, lk-cceb7b8a-6c00-4faa-a499-561843c0c13e, lk-e7c36bd7-a464-4495-84d0-b7f399a96cdd)

```text
ART. 5.54.5. (vanaf 2024-10-06)
Na de start van het kunstmatig aanvullen worden bemonsteringen en analyses uitgevoerd van het water dat in de ondergrond wordt ingebracht. Voor die bemonsteringen en analyses gelden de volgende voorwaarden:
1° ze worden uitgevoerd door een erkend laboratorium in de discipline water, voor het deeldomein in kwestie, als vermeld in artikel 6, 5°, a), van het VLAREL van 19 november 2010;
2° tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of de activiteit, worden de bemonstering en analyses:
a) minstens jaarlijks uitgevoerd voor elk van de parameters, vermeld in artikel 5.54.4, §2, 3°, van dit besluit;
b) minstens driemaandelijks uitgevoerd voor:
i. pH, geleidbaarheid en temperatuur;
ii. de parameters, vermeld in artikel 5.54.4, §2, 3°, waarvoor in de voorafgaande jaarlijkse analyse, vermeld in punt a), meer dan 50% van de toetsingswaarde, vermeld in artikel 5.54.4, §1, van dit besluit, is aangetroffen. De parameters, vermeld in artikel 5.54.4, §2, 3°, b) en c), worden daarbij uitgezonderd;
c) de analyses kunnen aangevuld worden met de analyse van andere parameters dan de parameters, vermeld in artikel 5.54.4, §2, 3°, van dit besluit, die als relevant worden beoordeeld op basis van het vooronderzoek.
```

### flemish-vlarem-ii-1995 p-070110455d009df6ac93da7e (context by lk-a120f31b-fff7-4e1e-87d4-d856975f6961, lk-b1e36ba8-b287-4a03-b3e9-3d3fab43f93b, lk-cceb7b8a-6c00-4faa-a499-561843c0c13e, lk-e7c36bd7-a464-4495-84d0-b7f399a96cdd)

```text
§5. Bemalingswater mag pas geloosd worden als dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, 5.53.6.1/1.3 en 5.53.6.5.2, is toegelaten.
Het te lozen bemalingswater dat voor de lozing niet ingedeeld is, voldoet aan de volgende voorwaarden:
1° de pH van het geloosde bemalingswater bedraagt niet meer dan 9 of niet minder dan 6,5. Voor de bepaling van de grenswaarden van de pH kan de natuurlijke pH van het grondwater, vermeld in artikel 2 van bijlage 2.4.1, die bij dit besluit is gevoegd, aangenomen worden als die pH meer dan 9 of minder dan 6,5 bedraagt;
2° het biochemische zuurstofverbruik in vijf dagen bij 20 °C in het geloosde bemalingswater bedraagt niet meer dan 25 milligram zuurstofverbruik per liter;
3° in het geloosde bemalingswater wordt 60 milligram per liter voor de zwevende stoffen niet overschreden.
Volumes groter dan 10 m³ per uur worden alleen geloosd in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie.
```

### flemish-vlarem-ii-1995 p-a4f719620cb1b8ebb3676a11 (cited by lk-a120f31b-fff7-4e1e-87d4-d856975f6961, lk-b1e36ba8-b287-4a03-b3e9-3d3fab43f93b, lk-cceb7b8a-6c00-4faa-a499-561843c0c13e, lk-e7c36bd7-a464-4495-84d0-b7f399a96cdd)

```text
ART. 6.9.1.1. (vanaf 2024-10-06)
Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd. Het uitvoeren van een boring, aanleggen of wijzigen van de putconstructie van een grondwaterwinning of de constructie in een boorgat, en buiten dienst stellen van een grondwaterwinning of boring mag vanaf 1 januari 2015 alleen gebeuren door een boorbedrijf, erkend volgens het VLAREL, voor de desbetreffende discipline, vermeld in artikel 6, 7°, a) van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het voormelde besluit.
De toezichthouder wordt minimaal twee dagen vóór de start van de werkzaamheden op de hoogte gebracht dat boringen in het kader van de aanleg van de grondwaterwinningen, vermeld in het eerste lid, worden uitgevoerd.
De bepalingen van het tweede lid zijn van toepassing vanaf 1 juli 2025 voor grondwaterwinningen voor handpompen.
```

### flemish-vlarem-ii-1995 p-b98214dd7a96cf00315ddee4 (context by lk-a120f31b-fff7-4e1e-87d4-d856975f6961, lk-b1e36ba8-b287-4a03-b3e9-3d3fab43f93b, lk-cceb7b8a-6c00-4faa-a499-561843c0c13e, lk-e7c36bd7-a464-4495-84d0-b7f399a96cdd)

```text
ART 6.9.1.1quater. (vanaf 2024-10-06)
```

### flemish-vlarem-ii-1995 p-650ac53b0a3540498512d5d5 (context by lk-a120f31b-fff7-4e1e-87d4-d856975f6961, lk-b1e36ba8-b287-4a03-b3e9-3d3fab43f93b, lk-cceb7b8a-6c00-4faa-a499-561843c0c13e, lk-e7c36bd7-a464-4495-84d0-b7f399a96cdd)

```text
ART 5.32.7bis.3.1. (vanaf 2019-10-01)
Het schietterrein en de inrichting van de schietstand.
Het schietterrein is volledig in eigendom van of in zijn geheel gehuurd door de exploitant van de schietstand. Het bewijs van de eventuele huurovereenkomst wordt ter inzage gehouden voor de toezichthouder.
De schietstand is uitgerust met een of meer schietbomen, elk voorzien van een kogelvanger, en een of meer aanlegpalen. Die worden oordeelkundig geschikt om de geluidsoverdracht naar de omliggende woningen te beperken en de veiligheid van de omwonenden te garanderen.
De horizontale afstand van de aanlegpaal tot de as van de overeenkomstige schietboom mag niet minder dan 8 meter en niet meer dan 10 meter bedragen.
Het hoogteverschil tussen de onderkant van de hark en het bodemoppervlak bedraagt minstens 14 meter.
De hark is uit hout vervaardigd. De hoogte en de breedte van de hark bedragen niet meer dan respectievelijk 2,5 meter en 1,5 meter.
Het hoogteverschil tussen de bovenkant van de aanlegpaal en het bodemoppervlak bedraagt minstens 2 meter.
De toeschouwers en de schutters die niet aan de beurt zijn, bevinden zich achter een materiële hindernis, die minstens 5 meter achter de schietplaats ligt.
De onveilige zone, vermeld in hoofdstuk C1. Veiligheid - reguliere activiteiten (binnen de inrichting) van de HLTS, wordt afgebakend met een materiële hindernis.
```

### flemish-vlarem-ii-1995 p-23094e71cba3420ea667b22b (context by lk-a5b2d425-3c9a-4450-bd4c-fbafb8d51c28)

```text
ART. 2.3.1bis/1. (vanaf 2011-01-21)
Als basismilieukwaliteitsnormen voor waterbodems gelden de richtwaarden, vermeld in artikel 2.2.4 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, opgenomen in bijlage 2.3.1bis.
De richtwaarden bepalen het milieukwaliteitsniveau dat zo veel mogelijk moet worden bereikt of gehandhaafd. Ze gelden niet als saneringscriterium, noch als saneringsdoel als vermeld in het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming.
De Vlaamse Regering zal op gezette tijden en minstens bij de herziening van de stroomgebiedbeheerplannen de milieukwaliteitsnormen evalueren en in voorkomend geval aanpassen, zoals bepaald in artikel 2.2.3, § 4, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
```

### flemish-vlarem-ii-1995 p-a5b2d4253c9ab4500d4cfbaf (cited by lk-a5b2d425-3c9a-4450-bd4c-fbafb8d51c28)

```text
ART. 2.14.3.1. (vanaf 2011-01-23)
De minister stelt de meetprocedure en de meetstrategie voor elektromagnetische golven vast.
```

### flemish-vlarem-ii-1995 p-445476e6c7e0245af94c2e77 (context by lk-a5b2d425-3c9a-4450-bd4c-fbafb8d51c28)

```text
ART. 2.14.3.2. (vanaf 2011-01-23)
De afdeling, bevoegd voor milieuhinder van elektromagnetische golven, stelt een kadaster van vast opgestelde zendantennes op. Dat kadaster omvat ten minste het technische dossier van vast opgestelde zendantennes, vermeld in artikel 6.10.2.1, eerste lid, als ze gebruikt worden voor telecommunicatie, met uitzondering van tijdelijk opgestelde zendantennes. Het kadaster omvat ten minste : de precieze locatie van de zendantenne, het type, de afmetingen ervan, de richting en het zendvermogen. Voor de controlepunten waar simulaties voor werden verricht, worden de te verwachten blootstellingen vermeld.
```

### flemish-vlarem-ii-1995 p-e8b14ca58aef362d6002d201 (context by lk-ad4420b8-574e-4971-a757-7416c9e62d11)

```text
ART. 5.2.2.3.6. (vanaf 2009-03-01)
In de inrichtingen vermeld in de subrubriek 2.2.3, a) mogen uitsluitend composteerbare afvalstoffen afkomstig van het onderhoud van tuinen en plantsoenen worden aanvaard.
```

### flemish-vlarem-ii-1995 p-ad4420b8574e9971c7577416 (cited by lk-ad4420b8-574e-4971-a757-7416c9e62d11)

```text
ART. 5.2.2.3bis. 1. (vanaf 2009-03-01)
De bepalingen van deze subafdeling zijn van toepassing op de inrichtingen vermeld in de subrubriek 2.2.3, d) van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-424e323952cb179ee04067eb (context by lk-ad4420b8-574e-4971-a757-7416c9e62d11)

```text
ART. 5.2.2.3bis. 2. (vanaf 2009-03-01)
In afwijking van de algemeen geldende bepalingen voor inrichtingen voor de verwerking van afvalstoffen is geen weegbrug, groenscherm noch afvalstoffenregister vereist voor inrichtingen ingedeeld in klasse 3.
```

### flemish-permit-government-decree-2015 p-d4ae9971ef48fb225f0c9888 (context by lk-b04fef4f-f70a-4ce9-b617-947f75d47a9f)

```text
§ 3. De Vlaamse minister, bevoegd voor de ruimtelijke ordening en de Vlaamse minister, bevoegd voor het leefmilieu, kunnen een of meer modelbesluiten vaststellen.
```

### flemish-permit-government-decree-2015 p-860da2b5703d0d37a7f32299 (cited by lk-b04fef4f-f70a-4ce9-b617-947f75d47a9f)

```text
Het bevoegde bestuur stelt de beslissing met een beveiligde zending uiterlijk tien dagen na de datum waarop de beslissing is genomen of de beslissingstermijn is verstreken, ter beschikking van de volgende personen of instanties :
1° de vergunningsaanvrager;
2° in voorkomend geval, de beroepsindiener;
3° ...;
4° in voorkomend geval, de toezichthoudende architect als de vergunningsaanvraag betrekking heeft op stedenbouwkundige handelingen en als hij daarom verzoekt.
Het bevoegde bestuur stelt de beslissing met een digitale zending uiterlijk tien dagen na de datum waarop de beslissing is genomen of de beslissingstermijn is verstreken, ter beschikking van de volgende instanties :
1° het college van burgemeester en schepenen;
2° de afdeling RO, bevoegd voor de omgevingsvergunning, als de vergunningsaanvraag betrekking heeft op stedenbouwkundige handelingen of het verkavelen van gronden;
3° de afdeling Milieu, bevoegd voor de omgevingsvergunning, als de vergunningsaanvraag betrekking heeft op de exploitatie van een ingedeelde inrichting of activiteit;
3° /1 het Agentschap Innoveren en Ondernemen, als de vergunningsaanvraag betrekking heeft op kleinhandelsactiviteiten;
3° /2 het Agentschap voor Natuur en Bos, als de vergunningsaanvraag betrekking heeft op wijzigingen van de vegetatie;
4° de adviesinstanties, vermeld in artikel 35, 37, 38/1 of 38/3, die advies verlenen in eerste, respectievelijk tweede aanleg;
5° in voorkomend geval, de POVC of de GOVC;
6° het VECM als de vergunningsaanvraag een project-MER omvat;
6°/1 de afdeling, bevoegd voor veiligheidsrapportage in de volgende gevallen:
a) als het gaat om een inrichting waarop indelingsrubriek 17.2 van toepassing is;
b) als de vergunningsaanvraag een OVR omvat;
7° de nv Aquafin als de vergunningsaanvraag betrekking heeft op de indelingsrubrieken 3, 53.1 tot en met 53.5, 53.9 en 53.11;
8° de VLM als de vergunningsaanvraag betrekking heeft op de exploitatie van een inrichting of activiteit die ingedeeld is in een of meer van de indelingsrubrieken 9.3 tot en met 9.8 of 28.2.
Het bevoegde bestuur bezorgt de beslissing uiterlijk tien dagen na de datum waarop de beslissing is genomen of de beslissingstermijn is verstreken, aan de volgende instanties :
```

### flemish-permit-government-decree-2015 p-9e47b445e92103a209ba90d0 (cited by lk-b04fef4f-f70a-4ce9-b617-947f75d47a9f)

```text
1° de toezichthouder die conform titel XVI van het DABM bevoegd is als de vergunningsaanvraag betrekking heeft op de exploitatie van een ingedeelde inrichting of activiteit;
2° OVAM als de vergunningsaanvraag betrekking heeft op de indelingsrubriek 2 en niet gevat is onder het tweede lid, 4° ;
3° de afdeling van de VMM bevoegd voor grondwater als de vergunningsaanvraag betrekking heeft op de indelingsrubrieken 52 tot en met 56 en niet gevat is onder het tweede lid, 4°;
4° de exploitant van het openbaar waterdistributienetwerk en de rioolbeheerder als de vergunningsaanvraag betrekking heeft op het afbreken van gebouwen zoals bedoeld in artikel 4.2.1., 1°, c) van de VCRO. Onder rioolbeheerder moet worden verstaan de exploitant van een openbaar waterdistributienetwerk wanneer hij de sanering, zoals bedoeld in artikel 2.1.2, 23° van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018, zelf organiseert of de derde entiteit waarop de exploitant van het openbaar waterdistributienetwerk beroep doet om de sanering uit te voeren;
5° de afdeling van de VMM, bevoegd voor het lozen van afvalwater en de emissie van afvalgassen in de atmosfeer, als de vergunningsaanvraag betrekking heeft op de indelingsrubriek 3 en niet onder de toepassing van het tweede lid, 4°, valt.
```

### flemish-permit-government-decree-2015 p-7fd52e77b1a47c3c4c993261 (context by lk-b04fef4f-f70a-4ce9-b617-947f75d47a9f)

```text
Elke beslissing over een vergunningsaanvraag waarop artikel 27 of artikel 28 van toepassing is, wordt door het bevoegde bestuur meegedeeld aan de bevoegde autoriteit. Het bevoegde bestuur stuurt daarvoor een kopie van de uitdrukkelijke beslissing of een notificatie van de stilzwijgende beslissing naar de voormelde bevoegde autoriteit op het tijdstip waarop het de beslissing aan de vergunningsaanvrager meedeelt.
Voor elke beslissing over een vergunningsaanvraag waarvoor een project-MER is opgesteld is artikel 57, §3, van het m.e.r.-besluit van toepassing.
```

### flemish-vlarem-ii-1995 p-12bff5a63d0fd68cf8154a56 (context by lk-b772fc98-4d80-44da-80a6-1593c897dabc)

```text
ART. 2.7.1.2. (vanaf 2006-08-01)
Overeenkomstig de Beschikking van de Raad 2003/33/EG van 19 december 2002 tot vaststelling van criteria en procedures voor het aanvaarden van afvalstoffen op stortplaatsen overeenkomstig artikel 16 en bijlage II van Richtlijn 1999/31/EG betreffende het storten van afvalstoffen, en meer bepaald punt 2 van de bijlage ervan, stelt de OVAM jaarlijks een verslag op over het aantal vergunningen die krachtens de bepalingen van artikel 5.2.4.1.6, § 2, zijn afgegeven.
Die verslagen worden om de drie jaar door de OVAM via de geëigende kanalen aan de Europese Commissie toegezonden als onderdeel van de rapportage bedoeld in artikel 2.7.1.1.
```

### flemish-vlarem-ii-1995 p-06108d05439a19ec28b4557b (cited by lk-b772fc98-4d80-44da-80a6-1593c897dabc)

```text
ART. 5.2.2.4.3. (vanaf 2006-08-01)
Het ingezamelde asbestcementafval of andere asbesthoudende afval waarin asbest in gebonden vorm aanwezig is, dient gescheiden van de rest van het bouw- en sloopafval te worden opgeslagen. Er mag geen enkele bewerking, andere dan het sorteren, op het asbesthoudend afval worden uitgevoerd. Alle nodige maatregelen moeten genomen worden om verspreiding van asbestvezels te voorkomen.
```

### flemish-vlarem-ii-1995 p-0526ab84272b6643dc045a96 (context by lk-b772fc98-4d80-44da-80a6-1593c897dabc)

```text
ART. 5.2.4.1.1. (vanaf 2006-08-01)
```

### flemish-vlarem-ii-1995 p-35ade0d11276f3da02893ce9 (context by lk-b772fc98-4d80-44da-80a6-1593c897dabc)

```text
ART. 5.2.1.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-577faf214a349a9bf2fde6ea (cited by lk-b772fc98-4d80-44da-80a6-1593c897dabc)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-d57f2bcad2753e59ab08f457 (context by lk-b772fc98-4d80-44da-80a6-1593c897dabc)

```text
§ 2. De voorschriften van dit hoofdstuk gelden onverminderd de bepalingen van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen en zijn uitvoeringsbesluiten.
```

### flemish-vlarem-ii-1995 p-70fa94df61a7cdb3035a659b (context by lk-b772fc98-4d80-44da-80a6-1593c897dabc)

```text
5.2.2.3.2.
5.2.2.3.2. (01/03/2009 - ...)
5.2.2.3.3.
5.2.2.3.3. (31/03/2012 - ...)
5.2.2.3.4.
5.2.2.3.4. (01/03/2009 - ...)
5.2.2.3.5.
5.2.2.3.5. (01/10/2019 - ...)
Inrichtingen voor het composteren van uitsluitend groenafval
5.2.2.3.6.
5.2.2.3.6. (01/03/2009 - ...)
Inrichtingen voor het composteren van groente-, fruit- en tuinafval (GFT-afval)
5.2.2.3.7.
5.2.2.3.7. (23/02/2017 - ...)
5.2.2.3.8.
5.2.2.3.8. (23/02/2017 - ...)
Inrichtingen voor het composteren van organisch-biologische bedrijfsafvalstoffen
5.2.2.3.9.
5.2.2.3.9. (23/02/2017 - ...)
[Subafdeling 5.2.2.3bis. (verv. BVR 19 september 2008)]
```

### flemish-vlarem-ii-1995 p-b2ab1df428daa155fede2989 (cited by lk-b772fc98-4d80-44da-80a6-1593c897dabc)

```text
5.2.2.3bis. 1.
5.2.2.3bis. 1. (01/03/2009 - ...)
5.2.2.3bis. 2.
5.2.2.3bis. 2. (01/03/2009 - ...)
5.2.2.3bis. 3.
5.2.2.3bis. 3. (01/03/2009 - ...)
5.2.2.3bis. 4.
5.2.2.3bis. 4. (25/07/2009 - ...)
5.2.2.3bis. 5.
5.2.2.3bis. 5. (01/03/2009 - ...)
5.2.2.3bis. 6.
5.2.2.3bis. 6. (01/03/2009 - ...)
[Subafdeling 5.2.2.3ter. Opslag en biologische behandeling van niet gevaarlijke afvalstoffen (ing. BVR 16 mei 2014, art. 98, I: 4 oktober 2014)]
5.2.2.3ter.1.
5.2.2.3ter.1. (04/10/2014 - ...)
5.2.2.3ter.2.
5.2.2.3ter.2. (04/10/2014 - ...)
5.2.2.3ter.3.
5.2.2.3ter.3. (04/10/2014 - ...)
Subafdeling 5.2.2.4. Inrichtingen voor het opslaan en behandelen van [... (geschr. BVR 3 mei 2019, art. 48, I: 1 oktober 2019)] ongevaarlijke vaste afvalstoffen
```

### flemish-vlarem-ii-1995 p-0ff0b4b248f93a418db81c97 (context by lk-b772fc98-4d80-44da-80a6-1593c897dabc)

```text
De aanvaarding van afvalstoffen
5.2.2.4.1.
5.2.2.4.1. (01/10/2019 - ...)
De uitbating
5.2.2.4.2.
5.2.2.4.2. (01/10/2019 - ...)
5.2.2.4.3.
5.2.2.4.3. (01/08/2006 - ...)
[Subafdeling 5.2.2.4bis. Inrichtingen voor het opslaan en behandelen van afvalstoffen, afkomstig van één specifiek bouw- en sloopwerf of wegenwerk, waarbij minstens 50 % van de stoffen na behandeling nuttig worden aangewend op de plaats van ontstaan, waarbij de inrichting niet langer dan één jaar in exploitatie zal zijn en waarbij de inrichting zich op maximaal 1 000 m van het wegenwerk bevindt of ter plaatse (op het perceel zelf of op een aangrenzend perceel) van de bouw- en sloopwerf (ing. BVR 23 december 2011, art. 58, I: 31 maart 2012)]
5.2.2.4bis.1.
5.2.2.4bis.1. (31/03/2012 - ...)
5.2.2.4bis.2.
5.2.2.4bis.2. (31/03/2012 - ...)
5.2.2.4bis.3.
5.2.2.4bis.3. (31/03/2012 - ...)
5.2.2.4bis.4.
5.2.2.4bis.4. (31/03/2012 - ...)
5.2.2.4bis.5.
5.2.2.4bis.5. (31/03/2012 - ...)
5.2.2.4bis.6.
```

### flemish-permit-government-decree-2015 p-4f23ea3a9853dc35f18ea663 (cited by lk-bc8aa3e7-789e-4313-bf72-1db62e1f9437)

```text
§ 2. Het beroep, vermeld in paragraaf 1, wordt met een beveiligde zending bij de Vlaamse Regering, vertegenwoordigd door de Vlaamse minister, bevoegd voor het leefmilieu, ingediend binnen een vervaltermijn van dertig dagen, die ingaat op de dag na de dag van kennisgeving, vermeld in artikel 134, § 4.
```

### flemish-permit-government-decree-2015 p-b0f919ad534ef7c1f2d75367 (cited by lk-bc8aa3e7-789e-4313-bf72-1db62e1f9437)

```text
§ 3. Voor de behandeling, de beslissing en de bekendmaking van de beslissing over het beroep zijn de bepalingen van artikel 110 tot en met artikel 114 van overeenkomstige toepassing.
```

### flemish-permit-government-decree-2015 p-f48a748deb9f364fe44d4f57 (context by lk-bc8aa3e7-789e-4313-bf72-1db62e1f9437)

```text
§ 1. Conform artikel 109 van het decreet van 25 april 2014 wordt de melding met een beveiligde zending ingediend bij de bevoegde overheid vermeld in artikel 107 van het voormelde decreet.
De persoon die de melding verricht, gebruikt hiertoe :
1° het formulier, opgenomen in bijlage 7, die bij dit besluit is gevoegd;
2° de in het formulier aangewezen addenda uit de addenda-bibliotheek die is opgenomen in bijlage 2, die bij dit besluit is gevoegd.
De melding omvat de gegevens die als verplicht in te vullen of bij te voegen voorgeschreven zijn in het formulier en de desbetreffende addenda.
De Vlaamse minister, bevoegd voor de ruimtelijke ordening, en de Vlaamse minister, bevoegd voor het leefmilieu, zijn gemachtigd gezamenlijk het formulier en de addenda-bibliotheek, vermeld in het tweede lid, en de dossiersamenstelling te wijzigen, waarbij minstens de volgende gegevens worden gevraagd :
1° het voorwerp van de melding;
2° de identificatiegegevens van de plaats waar het voorwerp van de melding uitgevoerd zal worden;
3° plannen;
4° de identificatiegegevens van de persoon die de melding verricht of de exploitant;
5° de identificatiegegevens van de architect als diens medewerking vereist is.
```

### flemish-permit-government-decree-2015 p-b29784a2079ea17dd06c4703 (context by lk-bc8aa3e7-789e-4313-bf72-1db62e1f9437)

```text
In geval van een algemene technische storing tijdens een termijn van veertien dagen voor het begin van de volgende termijnen, worden die termijnen van twaalf respectievelijk zesendertig maanden verminderd met het aantal dagen van de algemene technische storing:
1° de termijn van twaalf maanden, vermeld in artikel 70, § 1, tweede lid, van het decreet van 25 april 2014;
2° de termijn van zesendertig maanden, vermeld in artikel 390, § 1, eerste lid, 1°, van het decreet van 25 april 2014.
Als in de veertien dagen voor het indienen van een verplicht digitaal in te dienen aanvraag, verzoek of melding zich gedurende een of meer al dan niet opeenvolgende dagen een algemene technische storing heeft voorgedaan en de indieningsdatum relevant is voor de bepaling van de toepasselijke regelgeving, wordt de aanvraag, het verzoek of de melding voor die regelgeving geacht te zijn ingediend op de dag die berekend is door van de dag van indiening het aantal dagen van de algemene technische storing af te trekken.
```

### flemish-permit-government-decree-2015 p-a54633c5e41619ccf46c035d (cited by lk-bc8aa3e7-789e-4313-bf72-1db62e1f9437)

```text
Als zich tijdens het behandelen van een aanvraag, een verzoek, een melding of een beroep gedurende een of meer dagen een algemene technische storing heeft voorgedaan, worden alle advies- en beslissingstermijnen, vermeld in het decreet van 25 april 2014 en dit besluit, opgeschort op de dag of de dagen van de algemene technische storing.
De termijn van het openbaar onderzoek wordt ook opgeschort op de dag of de dagen van de algemene technische storing.
De termijn voor het indienen van beroepen wordt niet opgeschort.
```

### flemish-permit-government-decree-2015 p-8671cdd393691dcf5bedd2f9 (context by lk-bc8aa3e7-789e-4313-bf72-1db62e1f9437)

```text
Als het departement vaststelt of op basis van technische indicaties verwacht dat een algemene technische storing minimaal veertien dagen de digitale indiening of behandeling van aanvragen, verzoeken, meldingen of beroepen in het gedrang brengt of zal brengen, brengt het de Vlaamse minister, bevoegd voor de ruimtelijke ordening, en de Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid, daarvan op de hoogte.
De Vlaamse minister, bevoegd voor de ruimtelijke ordening, en de Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid, worden gemachtigd om, na daarvan op de hoogte te zijn gebracht, tijdelijk de analoge indiening of indiening per digitale drager en analoge behandeling toe te laten of te verplichten. De voormelde ministers kunnen daarbij een onderscheid maken tussen de soorten aanvragen, verzoeken of ambtshalve initiatieven of meldingen, vermeld in artikel 14/1, tweede lid, van het decreet van 25 april 2014, de verschillende vergunningsplichten, vermeld in artikel 5 van het voormelde decreet, en het feit of het een aanvraag, een verzoek of een melding betreft. De voormelde ministers bepalen in één of meerdere beslissingen het begin en het einde van de langdurige technische storing.
Het bevoegd bestuur bepaalt in het geval van een tijdelijk toegelaten of verplichte analoge indiening of behandeling het aantal benodigde exemplaren van de aanvraag, het verzoek of de melding.
De beslissingstermijnen van de met toepassing van dit artikel met een analoge zending ingediende aanvragen, verzoeken of meldingen worden met veertien dagen verlengd.".
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-b9dbddf4eef21b1827f6c1d6 (context by lk-cceb7b8a-6c00-4faa-a499-561843c0c13e)

```text
53.6. | 2° | | | met een opgepompt debiet van meer dan 30.000 m3/jaar en maximaal 100.000 m³/jaar, en alle putten zijn minder diep dan 500 m ten opzichte van het maaiveld; | | | | 2 | W | N
| 3° | | | met een opgepompt debiet van meer dan 100.000 m³/jaar, en alle putten zijn minder diep dan 500 meter ten opzichte van het maaiveld | | | | 1 | W | N
| 4° | | | met een diepte van 500 m of meer ten opzichte van het maaiveld. | | | | 1 | W, N | N
53.7. | andere boringen van grondwaterwinningsputten en grondwaterwinning voor de openbare watervoorziening dan de boringen, vermeld in subrubriek 53.1 | | | | | | | 1 | W | N
53.8. | andere boringen van grondwaterwinningsputten en grondwaterwinning dan de boringen, vermeld in rubriek 53.1 tot en met 53.7 en 53.12, waarvan
53.8. | 1° | | | het totaal opgepompte debiet kleiner is dan of gelijk is aan 5000 m³ per jaar en
53.8. | 1° | | | a) alle putten een diepte hebben die kleiner is dan of gelijk is aan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart in bijlage 2ter van dit besluit en niet ingedeeld in rubriek 53.8.1° c) | | | | 3
53.8. | 1° | | | b) minimaal één put een diepte heeft die groter is dan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart in bijlage 2ter van dit besluit en niet ingedeeld in rubriek 53.8.1° c) | | | | 2 | T, W | N
53.8. | | | | c) het grondwater uitsluitend met een hand-, voet- of neuspomp wordt gewonnen, en die gelegen zijn binnen beschermingszone type III | | | | 3
53.8. | 2° | | | het totaal opgepompte debiet groter is dan 5000 m³ per jaar en kleiner is dan of gelijk is aan 30.000 m³ per jaar | | | | 2 | T, W | N
53.8. | 3° | | | het totaal opgepompte debiet groter is dan 30.000 m³ per jaar | | | | 1 | T, W | N
53.9. | [...]
53.10. | ...
53.11. | werken voor het onttrekken van grondwater: Er kan overlapping zijn met een of meer subrubrieken van rubriek 53.
53.11. | 1° | | | | onttrekken van grondwater, met inbegrip van het weer in de ondergrond brengen van grondwater, met een netto onttrokken debiet van 2500 m³ per dag of meer, andere dan die welke ingedeeld zijn in rubriek 53.11, 2° | | | 1 | W | N
53.11. | 2° | | | | onttrekken van grondwater met een debiet van 1000 m3 per dag of meer als de activiteit gelegen is in of een aanzienlijke invloed kan hebben op een gebied, zoals aangeduid ter uitvoering van het decreet van 14 juli 1993 houdende maatregelen ter bescherming van de kustduinen, of als de activiteit een betekenisvolle aantasting van de natuurlijke kenmerken van een speciale beschermingszone kan veroorzaken | | | 1 | W | N
53.12. | boren van grondwaterwinningsputten en grondwaterwinning met inbegrip van terugpompingen van belucht grondwater in dezelfde freatische watervoerende laag voor ondergrondse beluchting, waarbij:
53.12. | 1° | | | het totale netto opgepompte debiet kleiner is dan of gelijk is aan 30.000 m³ per jaar | | | | 2 | W | N
53.12. | 2° | | | het totale netto opgepompte debiet groter is dan 30.000 m³ per jaar | | | | 1 | W | N
54. | kunstmatig aanvullen van grondwater (op een andere wijze dan de wijzen, vermeld in rubriek 52, 53.1, 53.2, 53.5, 53.6, 53.12 en 64)
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-c6834de3be56f462fcd8ba52 (cited by lk-cceb7b8a-6c00-4faa-a499-561843c0c13e)

```text
54. | het kunstmatig aanvullen van grondwater Opmerking: Onder deze rubriek valt niet: a. de infiltratie in de verzadigde en in de onverzadigde zone van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen; b. de infiltratie van water via bekkens voor openbare watervoorziening; c. de irrigatie, zowel oppervlakkig als rechtstreeks in de wortelzone.
| a) met een debiet van minder dan 2500 m³ per dag, en de inbrenging van het water gebeurt:
| 1° volledig in de onverzadigde zone of via een bovengrondse infiltratievoorziening; | | | | | | | 2 | W | N
| 2° minstens gedeeltelijk in de verzadigde zone van een freatische watervoerende laag, en niet via een bovengrondse infiltratievoorziening; | | | | | | | 1 | W | N
| 3° minstens gedeeltelijk in de verzadigde zone, en niet volledig in een freatische watervoerende laag. | | | | | | | 1 | W | N
| b) met een debiet van 2500 m³ per dag of meer, en de inbrenging van het water gebeurt:
| 1° volledig in de onverzadigde zone of via een bovengrondse infiltratievoorziening; | | | | | | | 1 | W | N
| 2° minstens gedeeltelijk in de verzadigde zone van een freatische watervoerende laag, en niet via een bovengrondse infiltratievoorziening; | | | | | | | 1 | W | N
| 3° minstens gedeeltelijk in de verzadigde zone, en niet volledig in een freatische watervoerende laag. | | | | | | | 1 | W | N
55. | Boringen
55.1. | andere verticale boringen dan de boringen, vermeld in rubriek 52, 53, 54 en 55.3. De volgende boringen zijn niet ingedeeld: 1) boringen voor de aanleg van peilputten in het kader van bodem- en grondwateranalyses; 2) boringen voor de aanleg van peilputten ter naleving van de milieuvoorwaarden voor de exploitatie van inrichtingen; 3) boringen ter naleving van wettelijke verplichtingen; 4) funderingsboringen; 5) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond tot 2,5 m onder het maaiveld. De volgende boringen die buiten beschermingszone type III liggen, zijn niet ingedeeld: 1) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond dieper dan 2,5 m onder het maaiveld; 2) boringen in het kader van thermische energieopslag in boorgaten waarvan de diepte beperkt blijft tot maximaal het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies, die bij dit besluit is gevoegd.
55.1. | 1° | tot en met een diepte van het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies bij dit besluit, en die liggen buiten een beschermingszone type III; | | | | | | 3
55.1. | 2° | dieper dan het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies bij dit besluit, of die liggen binnen een beschermingszone type III, met een diepte van minder dan 500 meter ten opzichte van het maaiveld. | | | | | | 2 | W | N
55.2. | boringen vanaf een diepte van 500 meter ten opzichte van het maaiveld, die niet ingedeeld zijn in de rubriek 53.6.3 | | | | | | | 1 | W,N | N
55.3. | boringen in verband met de opslag van kernafval, vanaf een diepte van 100 meter ten opzichte van het maaiveld | | | | | | | 1 | W,N | N
56. | Stuwen en overbrenging van water
56.1. | andere overbrenging van water dan de overbrenging van via leidingen aangevoerd drinkwater
56.1. | 1° | projecten voor de overbrenging van water tussen de stroomgebieden als die overbrenging tot doel heeft eventuele waterschaarste te voorkomen en de hoeveelheid overgebracht water 75 miljoen m³ of meer per jaar bedraagt | | | | | | 1 | W | B | M2
56.1. | 2° | in alle andere gevallen, projecten voor de overbrenging van water tussen stroomgebieden als het meerjarige gemiddelde jaardebiet van het bekken waaraan het water wordt onttrokken, meer bedraagt dan 2000 miljoen m3 en de hoeveelheid overgebracht water 5% van dat debiet overschrijdt | | | | | | 1 | W | B | M2
56.2. | stuwdammen en andere inrichtingen voor het stuwen of permanent of voor lange termijn opslaan van water
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-779b8663826b4b9250478780 (context by lk-cceb7b8a-6c00-4faa-a499-561843c0c13e)

```text
56.2. | 1° | als een nieuwe of extra hoeveelheid water:
56.2. | 1° | a) van 1 tot en met 10 miljoen m³ wordt gestuwd of opgeslagen | | | | | | 2 | W | N
56.2. | 1° | b) van meer dan 10 miljoen m³ wordt gestuwd of opgeslagen | | | | | | 1 | W | B | M2
56.2. | 2° | met een oppervlakte van 15 ha of meer of met een nuttige inhoud van 1 miljoen m³ of meer | | | | | | 1 | W | B | M2
```

### flemish-vlarem-ii-1995 p-c887dee5735b115249c84479 (context by lk-cceb7b8a-6c00-4faa-a499-561843c0c13e)

```text
ART. 5.53.1. (vanaf 2019-10-01)
Bijlage 5.53.1. deel 1
Bijlage 5.53.1 deel 2
* Met ingang van 25 juli 2009 worden de volgende wijzigingen aangebracht:
- In punt 1°, b), van het onderdeel « Minimale technische eisen » wordt het woord « overdruk-bescherming » vervangen door het woord « overdrukbescherming ».
- In de laatste zin van de inleiding worden tussen de woorden « aan de afdeling » en de woorden « bevoegd voor grondwater » de woorden « van de Vlaamse Milieumaatschappij » ingevoegd.
- Het opschrift van deel I van hoofdstuk 1 wordt vervangen door wat volgt :
« Overzicht van de meest gebruikte boortechnieken ».
- In hoofdstuk 1, deel I, punt 1.2, derde lid, wordt het woord « deformaties » vervangen door de woorden « de formaties ».
- In hoofdstuk 1, deel II, punt 1, in fine, wordt het woord « buitendiameterdiameter » vervangen door het woord « buitendiameter ».
- In hoofdstuk 1, deel II, punt 11, derde lid (« materiaal van de peilbuis »), worden de woorden « voorkomen van lijmresten aan de binnenkant en ook aan de buitenkant (want dit is een verzwakking van de pvc) van de buis achterblijven » vervangen door de woorden « voorkomen dat lijmresten aan de binnenkant (en ook aan de buitenkant, want dat veroorzaakt een verzwakking van het pvc) van de buis achterblijven ».
- In hoofdstuk 1, deel II, punt 12.1, wordt de figuur « schema afwerking toezichtkamer » vervangen door het volgende schema
bijlage 3
- In hoofdstuk 1, deel II, punt 13, eerste lid, wordt het woord « erkent » vervangen door het woord « erkend ».
- In hoofdstuk 1, deel III, fase 2, punt 1, worden de volgende wijzigingen aangebracht :
1° de woorden « besteedt worden » worden vervangen door de woorden « besteed te worden »;
2° tussen de woorden « zoals eerder vermeld » en de woorden « dient de verbuizing » wordt het leesteken « , » ingevoegd.
- In hoofdstuk 1, deel III, fase 2, punt 4, eerste lid, wordt tussen de woorden « aan de binnenkant van de gecementeerde buis gehandhaafd » en het woord « worden » het woord « te » ingevoegd.
- In hoofdstuk 1, deel III, fase 3, punt 11.1, wordt de figuur « schema afwerking toezichtkamer » vervangen door het volgende schema
bijlage 3
```

### flemish-vlarem-ii-1995 p-e3b915f8b49a954309af79ea (context by lk-cceb7b8a-6c00-4faa-a499-561843c0c13e)

```text
§ 7. Ventilatie- en andere openingen zijn voorzien van roos­ters en/of vliegengaas.
```

### flemish-vlarem-ii-1995 p-3891b22d79b716bd4e93370d (cited by lk-cceb7b8a-6c00-4faa-a499-561843c0c13e)

```text
ART. 6.9.0.1. (vanaf 2010-03-05)
Dit hoofdstuk is van toepassing op niet ingedeelde lozingen in grondwater, winning van grondwater en boringen.
```

### flemish-vlarem-ii-1995 p-06e50ffb12389ad913b211ba (context by lk-cceb7b8a-6c00-4faa-a499-561843c0c13e)

```text
ART. 6.9.1.2. (vanaf 2010-03-05)
Het boorgat wordt bovenaan afgedicht om verontreiniging van de grondwaterlagen te voorkomen. Het is verboden om verschillende watervoerende lagen met elkaar in verbinding te brengen, zowel via meerdere filters in één boorgat als via de ruimte tussen de boorput en de wand van het boorgat. Het plaatsen van kleistoppen ter hoogte van de scheidende lagen of het cementeren van de ruimte tussen de ingebrachte buizen en de wand van het boorgat is verplicht.
BIJLAGE 4.2.5.2.(deel 2) (vanaf 2010-03-05)
Pesticiden
Organochloorpesticiden (OCP)
α-hexachloorcyclohexaan (alpha-HCH) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
β-hexachloorcyclohexaan (ss-HCH) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
γ-hexachloorcyclohexaan (gamma-HCH, lindaan) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
δ-hexachloorcyclohexaan (delta-HCH) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
aldrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
isodrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
dieldrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
endrin | 1000 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
telodrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
hexachloorbenzeen (HCB) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
heptachloor | 500 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
heptachloorepoxide | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
α-endosulfan | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
β-endosulfan | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
endosulfansulfaat | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
```

