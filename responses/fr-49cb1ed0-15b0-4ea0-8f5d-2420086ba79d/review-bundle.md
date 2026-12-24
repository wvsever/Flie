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
  "seconds": 12.6,
  "detail": "run by the remote factory executor at 0743492453f8c94287aad392ea9893963c451736"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.7,
  "detail": "run by the remote factory executor at 0743492453f8c94287aad392ea9893963c451736"
 }
]
```

## lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5

- inputSha256: `63b86f22a65d8551a05a520dcddc77fc553e7d6daa0a641a9db7159618e49dfe`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-d845e94398cbbba81845289c (context), gazette-1999-05-21-works-signalling-annexes/p-6b6687b4bc62b571cdcda0e5 (cited), gazette-1999-05-21-works-signalling-annexes/p-3af17c467258e4f7d8ebfc0f (context), gazette-1999-05-21-works-signalling-annexes/p-0c39dca13f7374ce97830588 (context), gazette-1999-05-21-works-signalling-annexes/p-2fb153a2790d0335b2c51943 (cited), gazette-1999-05-21-works-signalling-annexes/p-fe7f43632671ad69e38165a7 (context), gazette-1999-05-21-works-signalling-annexes/p-26b5d3a4b167b4d65171631b (context), gazette-1999-05-21-works-signalling-annexes/p-23aa6f252b711503fac6d435 (cited), gazette-1999-05-21-works-signalling-annexes/p-5e3eb4f14cb9ba3f295718ef (context), gazette-1999-05-21-works-signalling-annexes/p-1a298527228db7e6bd4c7a08 (context), gazette-1999-05-21-works-signalling-annexes/p-f3114b3d29009e609fb30c25 (cited), gazette-1999-05-21-works-signalling-annexes/p-2d82e6bc6c0281869adb73c7 (context), gazette-1999-05-21-works-signalling-annexes/p-358d5d5aeee477c8ed7d255b (context), gazette-1999-05-21-works-signalling-annexes/p-3c2e457e9d1161d6c5ca4977 (cited), gazette-1999-05-21-works-signalling-annexes/p-33665e62bddd6c5a99a1280e (cited), gazette-1999-05-21-works-signalling-annexes/p-b5181ad4f03523b5b29a6329 (cited), gazette-1999-05-21-works-signalling-annexes/p-ac803139c422fc169e8111ba (context), gazette-1999-05-21-works-signalling-annexes/p-fe92a0dae3019b6b5e8f0765 (cited), gazette-1999-05-21-works-signalling-annexes/p-c545f8a5c2e7f2eaa0c373cb (context), gazette-1999-05-21-works-signalling-annexes/p-2e0535d7bea36be3f5554f05 (context), gazette-1999-05-21-works-signalling-annexes/p-21b74f3016156e42ccc442db (cited), gazette-1999-05-21-works-signalling-annexes/p-e439fe66e9b0c0a79eeda02c (context), gazette-1999-05-21-works-signalling-annexes/p-abafdf72cefc4c0239451b28 (context), road-works-signalling-ministerial-decree-1999/p-453252e6a5562c611f3f53e4 (context), road-works-signalling-ministerial-decree-1999/p-a5189d61b69a91c56a96fb0a (cited), road-works-signalling-ministerial-decree-1999/p-d0d4966b031a62883b1dc4cb (context), road-works-signalling-ministerial-decree-1999/p-014272819fa285710ce01f69 (context), road-works-signalling-ministerial-decree-1999/p-63e386793d173c824a48ba9a (cited), road-works-signalling-ministerial-decree-1999/p-892c0176aadac9ec6fd7e0b9 (context), road-works-signalling-ministerial-decree-1999/p-9f237179dc126ea341abd553 (context), road-works-signalling-ministerial-decree-1999/p-e4a64397e1703f69fb0c56e1 (cited), road-works-signalling-ministerial-decree-1999/p-4bcddb812225bb75c0e92373 (context), road-works-signalling-ministerial-decree-1999/p-60f4bf01e0b014bb43515700 (cited), road-works-signalling-ministerial-decree-1999/p-a6c26dea559ef1f11c046861 (cited), road-works-signalling-ministerial-decree-1999/p-b3b245ed458a04f704990fc2 (context), road-works-signalling-ministerial-decree-1999/p-395ec86b3b08b527bf0b65e8 (context), road-works-signalling-ministerial-decree-1999/p-bfd8f4a98f237b4cfc1906c1 (cited), road-works-signalling-ministerial-decree-1999/p-8920ea556138f9cdc68bea61 (cited), road-works-signalling-ministerial-decree-1999/p-8bb67c271bc860135daf8eca (cited), road-works-signalling-ministerial-decree-1999/p-88f1ea93476c2b7c054a6eb5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works (Gazette 21 May 1999; repealed for the Walloon Region from 1 March 2021): beyond the end of the works the contractor places a yellow-on-black panel with the name and telephone number of the person responsible for the signalling, at a distance and with a letter height that depend on the category (about 150 m and 0.15 m in category 1; 50-100 m and 0.12 m in category 2; at most 50 m or 30 m and 0.06 m in category 3; about 30 m and 0.06 m in category 4 where pedestrians must leave the pavement or, for works longer than about 20 m that do not force them off it, where a corridor of at least 1 m remains); category 5 works follow the signalling of the matching category; the panel is removed once the works are finished","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6b6687b4bc62b571cdcda0e5","quote":"b) L’entrepreneur place à 150 m environ au-delà de la fin du chantier,"},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6b6687b4bc62b571cdcda0e5","quote":"un panneau indiquant en jaune sur fond noir le nom du responsable de"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6b6687b4bc62b571cdcda0e5","quote":"la signalisation et son numéro de téléphone."},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6b6687b4bc62b571cdcda0e5","quote":"moins 0,15 m."},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2fb153a2790d0335b2c51943","quote":"b) L’entrepreneur place entre 50 m et 100 m au-delà de la fin du"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2fb153a2790d0335b2c51943","quote":"moins 0,12 m."},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-23aa6f252b711503fac6d435","quote":"b) L’entrepreneur place à 50 m au maximum au-delà de la fin du"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-23aa6f252b711503fac6d435","quote":"moins 0,06 m."},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-f3114b3d29009e609fb30c25","quote":"b) L’entrepreneur place à 30 m au maximum au-delà de la fin du"},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3c2e457e9d1161d6c5ca4977","quote":"b) L’entrepreneur place à 30 m environ au-delà de la fin du chantier,"},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3c2e457e9d1161d6c5ca4977","quote":"moins 0,06 m."},{"id":"e12","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-33665e62bddd6c5a99a1280e","quote":"L’entrepreneur place à 30 m environ au-delà de la fin du chantier, un"},{"id":"e13","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-fe92a0dae3019b6b5e8f0765","quote":"Le signal F47 et le panneau indiquant en jaune sur fond noir le nom"},{"id":"e14","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-fe92a0dae3019b6b5e8f0765","quote":"placés conformément aux dispositions qui sont applicables pour"},{"id":"e16","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-21b74f3016156e42ccc442db","quote":"9.2. Sur les chantiers de grande étendue, le panneau indiquant en"},{"id":"e17","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-21b74f3016156e42ccc442db","quote":"numéro de téléphone peut être répété le long du chantier même."},{"id":"e18","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-b5181ad4f03523b5b29a6329","quote":"signalisation et son numéro de téléphone. verantwoordelijke voor de signalisatie en diens telefoonnummer."},{"id":"e19","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-a5189d61b69a91c56a96fb0a","quote":"Art. 13. Dit besluit treedt in werking de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad, met uitzondering van de artikelen 3 tot en met 7, die in werking treden de eerste dag van de vijfde maand na die waarin zij zijn bekendgemaakt in het Belgisch Staatsblad."},{"id":"e20","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"Publicatie: 21 mei 1999"},{"id":"e21","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"opgeheven voor het Waalse Gewest bij BWG 2020-12-16/26, art. 72, 002; Inwerkingtreding : 01-03-2021"},{"id":"e22","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-e4a64397e1703f69fb0c56e1","quote":"1.5.1. De verkeerstekens worden overeenkomstig de bepalingen van artikel 78.1.2. van het algemeen reglement op de politie van het wegverkeer, weggenomen zodra het werk beëindigd is. Dit geldt eveneens voor het signalisatiemateriaal en voor de borden waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer."},{"id":"e23","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-a6c26dea559ef1f11c046861","quote":"De hierna vermelde signalisatie mag slechts geplaatst worden voorzover de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen over een gang beschikken van ten minste 1,00 m breed."},{"id":"e24","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-a6c26dea559ef1f11c046861","quote":"Is dit niet het geval, dan wordt het werk gesignaleerd overeenkomstig artikel 5.1. van dit besluit."},{"id":"e25","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-a6c26dea559ef1f11c046861","quote":"5.2.2. Werken die ingeplant zijn over een afstand van minder dan ongeveer 20 m : het volledige werk wordt afgebakend hetzij door een voldoende stevige inrichting, hetzij door een beschermnet, en op gepaste manier verlicht met witte of geelachtige lampen."},{"id":"e26","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-60f4bf01e0b014bb43515700","quote":"b) Ongeveer 30 m voorbij het werk plaatst de aannemer een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer."},{"id":"e27","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-bfd8f4a98f237b4cfc1906c1","quote":"De signalisatie voorzien in de artikelen 2.1.1. en 2.1.2. van dit besluit zijn van toepassing."},{"id":"e28","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-bfd8f4a98f237b4cfc1906c1","quote":"6.2. Op de openbare wegen waar de maximum toegelaten snelheid hoger is dan 50 km/h en lager dan of gelijk aan 90 km/h, is de signalisatie voorzien in artikel 3 van dit besluit van toepassing."},{"id":"e29","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-bfd8f4a98f237b4cfc1906c1","quote":"6.3. Op de openbare wegen waar de maximum toegelaten snelheid gelijk is aan of lager dan 50 km/h, is de signalisatie voorzien in artikel 4 van dit besluit van toepassing."},{"id":"e30","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-8920ea556138f9cdc68bea61","quote":"6.4. Voor de werken die ingeplant zijn buiten de rijbaan maar die een gevaar betekenen voor de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen is de signalisatie voorzien in artikel 5 van dit besluit van toepassing."},{"id":"e31","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-bfd8f4a98f237b4cfc1906c1","quote":"De signalisatie voorzien in artikel 2.2. van dit besluit is van toepassing."},{"id":"e32","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-8bb67c271bc860135daf8eca","quote":"Art. 7. Werken van 6e categorie."}],"actor":{"text":"The contractor (l'entrepreneur / de aannemer) carrying out the works.","evidenceIds":["e1","e5","e7"]},"action":{"text":"Place, beyond the end of the works, a panel showing in yellow on a black background the name of the person responsible for the signalling and that person's telephone number.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Category 5 (daylight) works follow the signalling of the corresponding category (arts. 6.1 to 6.4 refer to arts. 2, 3, 4 and 5, which include the panel); art. 6.5 repeats that the F47 sign and the panel are placed according to the rules of each category where daytime visibility fails and normal traffic cannot be restored.","evidenceIds":["e27","e31","e28","e29","e30","e13","e14"]},{"text":"Category 4 works that do not force pedestrians, cyclists and moped riders off the pavement or cycle path (art. 5.2) may be signalled under art. 5.2 only if they keep a corridor at least 1.00 m wide; otherwise the works are signalled under art. 5.1, which also requires the panel about 30 m beyond the works.","evidenceIds":["e23","e24","e26"]},{"text":"On works of great length the panel may be repeated along the works (art. 9.2).","evidenceIds":["e16","e17"]},{"text":"The panels with the name and telephone number are removed, like the traffic signs and the signalling material, as soon as the works are finished (art. 1.5.1).","evidenceIds":["e22"]}],"exceptions":[{"text":"Art. 5.2.2 (category 4 works shorter than about 20 m that do not force pedestrians off the pavement) requires the whole works to be fenced off and lit, and art. 7 (category 6 mobile works) sets vehicle signalling; neither provides for the panel.","evidenceIds":["e25","e32"]}],"timing":[{"text":"The decree entered into force on the first day of the second month after its publication in the Gazette of 21 May 1999 (1 July 1999), except arts. 3 to 7 (categories 2 to 6), which entered into force on the first day of the fifth month after publication (1 October 1999); the category 1 panel (art. 2) and arts. 8 and 9 apply from 1 July 1999.","evidenceIds":["e19","e20"]},{"text":"The Justel consolidation notes the repeal of the decree for the Walloon Region by the Walloon government decree of 16 December 2020, art. 72, in force 1 March 2021.","evidenceIds":["e21"]}],"quantities":[{"text":"Category 1: about 150 m beyond the end of the works, letters and figures at least 0.15 m high.","evidenceIds":["e1","e4"]},{"text":"Category 2: between 50 m and 100 m beyond the end, letters at least 0.12 m.","evidenceIds":["e5","e6"]},{"text":"Category 3: at most 50 m beyond the end for strongly hindering works and at most 30 m for hardly hindering works, letters at least 0.06 m.","evidenceIds":["e7","e8","e9"]},{"text":"Category 4: about 30 m beyond the end, letters at least 0.06 m, including works longer than about 20 m that do not force pedestrians off the pavement.","evidenceIds":["e10","e11","e12","e18"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment. Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified. The jurisdiction field stays BE because it takes one value; the decree no longer applies in the Walloon Region.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","Passages p-2fb153a2790d0335b2c51943 (art. 3.1.4) and p-21b74f3016156e42ccc442db (art. 9.2) lie outside the assigned packages and are cited as context. The same rule is repeated for hardly hindering category 1 and 2 works (arts. 2.2.1.4 and 3.2.4) in passages not cited here. The panel on containers on the public road (art. 8.5) is a separate rule held in lk-ed05f988-6610-4600-a177-0b3589728e80.","The panel shows a named person and a telephone number on the public road by legal requirement; Flie would store only what the company enters for its own site record, and nothing from the Gazette notices.","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","LR5 improvement 2026-12-24: after a GPT-6.2 review (chatgpt-20261220-1723-lr7c-c8e2) and two blind Opus reviews (claude-w25-rev-a and -b), commencement is given per article (arts. 3 to 7 from 1 October 1999) from art. 13, the art. 5.2 corridor condition, the art. 1.5.1 removal duty and the no-panel cases of arts. 5.2.2 and 7 are added, the category 5 condition is restated from arts. 6.1 to 6.5, the Walloon repeal is stated in the title, and the container clause (art. 8.5) is moved to lk-ed05f988-6610-4600-a177-0b3589728e80.","Research proposition reviewed by Opus against the saved texts, not validated; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."]}
```

## lk-51b9487c-8e51-45df-8d3a-f8450e1b2de2

- inputSha256: `4fcb36f1ddea777f056e145c9d624628edcacfa24e28b92122a30fa11d0bd094`
- dependencyDigests: `{"lk-d64b050a-80c8-47d3-8c44-27be80ee3059": "0a3d5fcbf26f058929ab67cf9bf2c86c6fdcdf2a0eec3375a0f4310691c10288"}`
- passages: flemish-vlarema-2012/p-36539ae2a64e6dea133a33de (context), flemish-vlarema-2012/p-bc6957d7fe149e803d4f172f (cited), flemish-vlarema-2012/p-25671b7be07839f285fc56ea (context), flemish-vlarema-2012/p-18ef7cddafbb3ac9a60fa488 (context), flemish-vlarema-2012/p-c05058fa02474c55fb9dea10 (cited), flemish-vlarema-2012/p-b792fa05eecb9531c7ce0340 (cited), flemish-vlarema-2012/p-8a417c9457cb8c098d3c15df (context)

```json
{"schemaVersion":"1.2.0","id":"lk-51b9487c-8e51-45df-8d3a-f8450e1b2de2","kind":"prohibition","title":"VLAREMA art. 4.5.1 (version from 23 July 2026) with art. 4.5.3 §§ 1-2 (version from 1 January 2020): landfilling (D1, D5) and delivery for landfilling are banned for waste under the incineration ban of art. 4.5.2, old and expired medicines and other combustible waste within art. 46, § 1, of the Materials Decree, except combustible recycling residues with a reduced landfill levy and recycling residues of physico-chemical soil cleaning; derogations for specific waste for which landfilling gives the best environmental result follow the procedure of art. 4.5.3 (individual reasoned ministerial decision, at most five years)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-bc6957d7fe149e803d4f172f","versionId":"1546416","versionStart":"2026-07-23","quote":"Voor de volgende afvalstoffen zijn de verwerkingshandelingen \"D1 - storten op of in de bodem\" en \"D5 - verwijderen op speciaal ingerichte locaties\", alsook de afvoer voor het toepassen van de verwijderingshandeling \"D1 - storten op of in de bodem\" en \"D5 - verwijderen op speciaal ingerichte locaties\", verboden:\n1° afvalstoffen waarvoor conform artikel 4.5.2 van dit besluit een verbrandingsverbod geldt;\n2° oude en vervallen geneesmiddelen;\n3° andere brandbare afvalstoffen zoals wordt verstaan onder artikel 46, § 1, van het Materialendecreet."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-bc6957d7fe149e803d4f172f","versionId":"1546416","versionStart":"2026-07-23","quote":"In afwijking van het eerste lid vallen brandbare recyclageresidu's waarvoor conform artikel 46, § 2, van het Materialendecreet een verlaagde heffing geldt voor het storten ervan en recyclageresidu's van fysicochemische grondreiniging conform artikel 46, § 1, 6° tot en met 8°, niet onder het stortverbod."},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-bc6957d7fe149e803d4f172f","versionId":"1546416","versionStart":"2026-07-23","quote":"In afwijking van het eerste lid kan er volgens de procedure, vermeld in artikel 4.5.3, een afwijking worden voorzien voor specifieke afvalstoffen waarvoor wordt aangetoond dat storten het beste milieuresultaat oplevert conform artikel 4 van het Materialendecreet."},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-c05058fa02474c55fb9dea10","versionId":"1375596","versionStart":"2020-01-01","quote":"§ 1. De minister kan bij gemotiveerd besluit individuele afwijkingen toestaan van de verbodsbepalingen, vermeld in artikel 4.5.1, eerste lid, en artikel 4.5.2, § 1."},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-b792fa05eecb9531c7ce0340","versionId":"1375596","versionStart":"2020-01-01","quote":"§ 2. De afwijking wordt schriftelijk aan de OVAM aangevraagd door de exploitant van de stortplaats of verbrandingsinstallatie of, in geval van uitvoer van de afvalstoffen, door de afvalstoffenproducent, -makelaar of -handelaar."},{"id":"e6","sourceId":"flemish-vlarema-2012","passageId":"p-b792fa05eecb9531c7ce0340","versionId":"1375596","versionStart":"2020-01-01","quote":"De OVAM verleent binnen 45 kalenderdagen na de ontvangst van de volledig verklaarde aanvraag een advies aan de minister. De minister doet uitspraak over de afwijkingsaanvraag binnen negentig kalenderdagen na de indiening ervan."},{"id":"e7","sourceId":"flemish-vlarema-2012","passageId":"p-b792fa05eecb9531c7ce0340","versionId":"1375596","versionStart":"2020-01-01","quote":"De afwijkingen kunnen voor maximaal vijf jaar worden toegestaan."}],"actor":{"text":"Every holder of waste that has it landfilled or delivers it for landfilling, including a contractor and its collector.","evidenceIds":["e1"]},"action":{"text":"Does not landfill (D1, D5), or deliver for landfilling, the listed waste.","evidenceIds":["e1"]},"conditions":[{"text":"Waste for which an incineration ban applies under art. 4.5.2, old and expired medicines, and other combustible waste as meant in art. 46, § 1, of the Materials Decree.","evidenceIds":["e1"]}],"exceptions":[{"text":"Not under the landfill ban (second paragraph): combustible recycling residues with a reduced landfill levy under art. 46, § 2, of the Materials Decree, and recycling residues of physico-chemical soil cleaning under art. 46, § 1, 6° to 8°.","evidenceIds":["e2"]},{"text":"A derogation may be provided, through the procedure of art. 4.5.3, for specific waste for which landfilling is shown to give the best environmental result under art. 4 of the Materials Decree (third paragraph); the minister grants individual derogations by reasoned decision, on a written application to OVAM by the landfill operator or, for export, by the waste producer, broker or dealer.","evidenceIds":["e3","e4","e5"]}],"timing":[{"text":"Derogation procedure: OVAM advises the minister within 45 calendar days of receiving the application declared complete; the minister decides within ninety calendar days of its submission.","evidenceIds":["e6"]}],"quantities":[{"text":"A derogation is granted for at most five years.","evidenceIds":["e7"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); arts. 4.5.1 and 4.5.2 are shown in their versions 'vanaf 2026-07-23' and art. 4.5.3 in its version from 1 January 2020 (Codex version 1375596), each without an end date in the archive.","Which waste is under the incineration ban is stated in lk-d64b050a-80c8-47d3-8c44-27be80ee3059 (art. 4.5.2). Art. 5.5.4.4 (versions from 1 July 2024 and 1 January 2027) adds that sorting (screening) residue of business residual waste counts as combustible waste that may not be landfilled under art. 4.5.1 and does not qualify for the derogations of its second paragraph; that text is not turned into a claim here.","Who is the addressee of the ban in a chain (producer, collector or processor) is not specified by the article.","For Flie: at most an office reminder or a field on the site's waste record, kept as the company's own unvalidated record; never a block on workers, and Flie must not decide that the rule applies or is met.","LR5 improvement 2026-12-24: split from lk-5c93db48-5fe4-40b6-ba36-38dc661e3d55, which two blind Opus reviews (claude-w25-rev-a and -b) found joined the incineration and landfill bans; this record states the landfill ban of art. 4.5.1 with its two derogations and the art. 4.5.3 procedure.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5c93db48-5fe4-40b6-ba36-38dc661e3d55","evidenceIds":["e1","e2"],"note":"Atomic successor (art. 4.5.1, landfill ban) of the compound original, from the same archived text."},{"type":"DEPENDS_ON","target":"lk-d64b050a-80c8-47d3-8c44-27be80ee3059","evidenceIds":["e1"],"note":"Art. 4.5.1, first paragraph, 1° bans landfilling of waste for which an incineration ban applies under art. 4.5.2."}]}
```

## lk-5c93db48-5fe4-40b6-ba36-38dc661e3d55

- inputSha256: `b58c0863c18ef666f9e808b9d3acfa2640864257a375b5efecdea24f5e82f2e0`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-bc6957d7fe149e803d4f172f (cited), flemish-vlarema-2012/p-25671b7be07839f285fc56ea (cited), flemish-vlarema-2012/p-ceda38bcd8ed90aefee83e6c (context), flemish-vlarema-2012/p-36539ae2a64e6dea133a33de (context), flemish-vlarema-2012/p-39017511f6cc8f214b79f0c2 (cited), flemish-vlarema-2012/p-00482c222908afdeb000a103 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5c93db48-5fe4-40b6-ba36-38dc661e3d55","kind":"prohibition","title":"VLAREMA arts. 4.5.1 and 4.5.2 §§ 1 and 3 (version from 23 July 2026): incineration (R1, D10) and delivery for incineration are banned for separately collected waste for reuse or recycling, waste suitable for reuse or recycling, business residual waste not managed under section 5.5 and mixed construction and demolition waste not managed under subsection 5.2.16; landfilling (D1, D5) is banned for waste under an incineration ban and other combustible waste, with exceptions for reduced-levy recycling residues and residues of physico-chemical soil cleaning","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-25671b7be07839f285fc56ea","versionId":"1546417","versionStart":"2026-07-23","quote":"§ 1. Onverminderd artikel 6.11.1 van titel II van het VLAREM, zijn voor de volgende afvalstoffen de verwerkingshandelingen \"R1 - hoofdgebruik als brandstof of als ander middel voor energieopwekking\" en \"D10 - verbranding op het land\", alsook de afvoer voor het toepassen van de verwerkingshandelingen \"R1 - hoofdgebruik als brandstof of als ander middel voor energieopwekking\" en \"D10 - verbranding op het land\", verboden:"},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-25671b7be07839f285fc56ea","versionId":"1546417","versionStart":"2026-07-23","quote":"1° afvalstoffen die ter voorbereiding voor hergebruik of voor de recyclage ervan afzonderlijk zijn ingezameld;"},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-25671b7be07839f285fc56ea","versionId":"1546417","versionStart":"2026-07-23","quote":"2° afvalstoffen die door hun aard of hun hoeveelheid of hun homogeniteit overeenkomstig de meest geschikte en beschikbare technieken in aanmerking komen voor hergebruik of recyclage, al dan niet na voorbehandeling of verdere uitsortering;"},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-25671b7be07839f285fc56ea","versionId":"1546417","versionStart":"2026-07-23","quote":"4° bedrijfsrestafval dat niet conform afdeling 5.5 is beheerd;"},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-25671b7be07839f285fc56ea","versionId":"1546417","versionStart":"2026-07-23","quote":"6° gemengd bouw- en sloopafval dat niet conform onderafdeling 5.2.16 is beheerd."},{"id":"e6","sourceId":"flemish-vlarema-2012","passageId":"p-bc6957d7fe149e803d4f172f","versionId":"1546416","versionStart":"2026-07-23","quote":"Voor de volgende afvalstoffen zijn de verwerkingshandelingen \"D1 - storten op of in de bodem\" en \"D5 - verwijderen op speciaal ingerichte locaties\", alsook de afvoer voor het toepassen van de verwijderingshandeling \"D1 - storten op of in de bodem\" en \"D5 - verwijderen op speciaal ingerichte locaties\", verboden:\n1° afvalstoffen waarvoor conform artikel 4.5.2 van dit besluit een verbrandingsverbod geldt;\n2° oude en vervallen geneesmiddelen;\n3° andere brandbare afvalstoffen zoals wordt verstaan onder artikel 46, § 1, van het Materialendecreet."},{"id":"e7","sourceId":"flemish-vlarema-2012","passageId":"p-bc6957d7fe149e803d4f172f","versionId":"1546416","versionStart":"2026-07-23","quote":"In afwijking van het eerste lid vallen brandbare recyclageresidu's waarvoor conform artikel 46, § 2, van het Materialendecreet een verlaagde heffing geldt voor het storten ervan en recyclageresidu's van fysicochemische grondreiniging conform artikel 46, § 1, 6° tot en met 8°, niet onder het stortverbod."},{"id":"e8","sourceId":"flemish-vlarema-2012","passageId":"p-39017511f6cc8f214b79f0c2","versionId":"1546417","versionStart":"2026-07-23","quote":"1° onbehandeld houtafval dat in de houtverwerkende industrie wordt geproduceerd en dat door de producent in de eigen onderneming nuttig wordt toegepast als energiebron;\n2° de houtige fractie afkomstig van het behandelen van plagsel en choppermateriaal;\n3° recyclageresidu's waarvoor conform artikel 46, § 1, van het Materialendecreet een verlaagde heffing geldt voor het verbranden of meeverbranden ervan."},{"id":"e9","sourceId":"flemish-vlarema-2012","passageId":"p-bc6957d7fe149e803d4f172f","versionId":"1546416","versionStart":"2026-07-23","quote":"In afwijking van het eerste lid kan er volgens de procedure, vermeld in artikel 4.5.3, een afwijking worden voorzien voor specifieke afvalstoffen waarvoor wordt aangetoond dat storten het beste milieuresultaat oplevert conform artikel 4 van het Materialendecreet."}],"actor":{"text":"Every holder of waste that has it incinerated or landfilled or delivers it for that purpose, including a contractor and its collector.","evidenceIds":["e1","e6"]},"action":{"text":"Does not incinerate, or deliver for incineration, the listed waste, and does not landfill, or deliver for landfill, waste under an incineration ban or other combustible waste.","evidenceIds":["e1","e6"]},"conditions":[{"text":"Incineration ban: waste collected separately for preparation for reuse or recycling, and waste whose nature, quantity or homogeneity makes it suitable for reuse or recycling, possibly after pretreatment or sorting.","evidenceIds":["e2","e3"]},{"text":"Incineration ban: business residual waste not managed under section 5.5 and mixed construction and demolition waste not managed under subsection 5.2.16.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"Landfill ban exceptions: combustible recycling residues with a reduced landfill levy, and recycling residues of physico-chemical soil cleaning; a derogation may be granted through the procedure of art. 4.5.3 for specific waste for which landfilling is shown to give the best environmental result.","evidenceIds":["e7","e9"]},{"text":"Incineration ban exceptions: untreated wood waste of the wood-processing industry used as energy source in the producer's own company, the woody fraction of sod and chopper material, and recycling residues with a reduced levy for incineration or co-incineration.","evidenceIds":["e8"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); arts. 4.5.1 and 4.5.2 are shown in their versions 'vanaf 2026-07-23'. Art. 6.11.1 of VLAREM II (open burning) is referred to; see lk-8b3482fe-06e4-4d6e-8c2c-b8e37fe5b4ad.","Who is the addressee of the ban in a chain (producer, collector or processor) is not specified by the article.","For Flie: at most an office reminder or a field on the site's waste record, kept as the company's own unvalidated record; never a block on workers, and Flie must not decide that the rule applies or is met.","LR5 improvement 2026-12-24: split into lk-d64b050a-80c8-47d3-8c44-27be80ee3059 (art. 4.5.2 incineration ban with § 3 exceptions and the art. 4.5.3 ministerial derogation) and lk-51b9487c-8e51-45df-8d3a-f8450e1b2de2 (art. 4.5.1 landfill ban with its derogations) after two blind Opus reviews (claude-w25-rev-a and -b) found the record compound and the incineration-ban derogation of art. 4.5.3, § 1 missing; the original text is kept for history and must not be used.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining the landfill ban of VLAREMA art. 4.5.1 and the incineration ban of art. 4.5.2 §§ 1 and 3, and giving the art. 4.5.3 derogation route only for landfill; two blind Opus reviews (claude-w25-rev-a and -b, 24 December 2026). Original meaning and history are kept.","successorIds":["lk-d64b050a-80c8-47d3-8c44-27be80ee3059","lk-51b9487c-8e51-45df-8d3a-f8450e1b2de2"]}}
```

## lk-5dffd995-ad28-42e5-8f5e-7872e194c7f3

- inputSha256: `32448e08e47596680a05db26ed6eeaf817c1389a70f9d8902e0d9553fab363f1`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-5c62fef5512df8eed5efd084 (context), flemish-vlarema-2012/p-2066c36fb08e4da78d182688 (cited), flemish-vlarema-2012/p-56807515f260a3ab92c9b1ea (context), flemish-vlarema-2012/p-17213489d33d9f37626cffc1 (context), flemish-vlarema-2012/p-90eeb527fd467758cc27710e (cited), flemish-vlarema-2012/p-20bf80a7d81f9007a355e5a7 (context), flemish-vlarema-2012/p-f74ac3fa10fe68fa7a898b7d (cited), flemish-vlarema-2012/p-926a3ee84e32955fd3f9e56c (context), flemish-vlarema-2012/p-30676c7506b7b276b6797f7a (context), flemish-vlarema-2012/p-2a304bfa8860d8b819899652 (cited), flemish-vlarema-2012/p-a703fb544549d68b3ca06928 (context), flemish-vlarema-2012/p-f486e231faa8f3a68ee0e09b (context), flemish-vlarema-2012/p-b64f24340b271064fe43e691 (cited), flemish-vlarema-2012/p-f8b55085cb1296314994b909 (cited), flemish-vlarema-2012/p-46b672e302a16e7e2c2770cb (cited), flemish-vlarema-2012/p-02e9ea97f5d2d17760d511ca (context), flemish-vlarema-2012/p-9c4125a6f86801415c79de18 (cited), flemish-vlarema-2012/p-7385820d021f903d5d89085b (context), flemish-vlarema-2012/p-2bb47cb7147d59dea3836b96 (cited), flemish-vlarema-2012/p-c6da8c91f95933fd5e8979b9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5dffd995-ad28-42e5-8f5e-7872e194c7f3","kind":"obligation","title":"VLAREMA arts. 5.5.3.1, 5.5.3.4, 5.5.3.5/1, 5.5.3.7, 5.5.4.2, 5.5.4.3/1, 5.5.4.5 and 5.5.5.1 (versions from 2021 and 8 April 2024): business residual waste is visually checked for sorting errors at collection; a sorting error or a non-transparent bag leads to a non-conformity recorded against the producer's name, enterprise number and collection address (central OVAM register data erased after 18 months; sole traders without legal personality excluded); the collector may refuse the container and leave it at the producer, and a processor accepting waste directly may refuse the load so that the producer must take it back","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-2066c36fb08e4da78d182688","versionId":"1499462","versionStart":"2024-04-08","quote":"Er gebeurt een visuele controle op de sorteerplicht op het moment dat het bedrijfsrestafval wordt opgehaald bij de eerste afvalstoffenproducent, vooraleer het afval in het voertuig wordt geladen."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-90eeb527fd467758cc27710e","versionId":"1431680","versionStart":"2021-09-01","quote":"Als bij de visuele controle afvalstoffen worden waargenomen die onder de sorteerplicht vallen, wordt een non-conformiteit opgesteld. Elke non-conformiteit wordt bijgehouden in een non-conformiteitenregister, met uitzondering van non-conformiteiten die betrekking hebben op eenmanszaken zonder rechtspersoonlijkheid, waarin de volgende elementen worden beschreven:"},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-90eeb527fd467758cc27710e","versionId":"1431680","versionStart":"2021-09-01","quote":"2° de naam en het ondernemingsnummer van de afvalstoffenproducent waarbij de non-conformiteit werd opgesteld;"},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-90eeb527fd467758cc27710e","versionId":"1431680","versionStart":"2021-09-01","quote":"3° het vestigingsnummer of ophaaladres van de afvalstoffenproducent waarbij de non-conformiteit werd opgesteld;"},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-90eeb527fd467758cc27710e","versionId":"1431680","versionStart":"2021-09-01","quote":"De gegevens in het centraal non-conformiteitenregister worden gewist na 18 maanden."},{"id":"e6","sourceId":"flemish-vlarema-2012","passageId":"p-f74ac3fa10fe68fa7a898b7d","versionId":"1499464","versionStart":"2024-04-08","quote":"Als de inzamelaar, afvalstoffenhandelaar of -makelaar bij de visuele controle een niet-transparante afvalzak waarneemt, zoals verboden door artikel 5.3.13.2, behandelt hij dat als een non-conformiteit op dezelfde manier als bij het waarnemen van afvalstoffen die onder de sorteerplicht vallen."},{"id":"e7","sourceId":"flemish-vlarema-2012","passageId":"p-2a304bfa8860d8b819899652","versionId":"1431683","versionStart":"2021-09-01","quote":"1° het afval weigeren en de inhoud van het recipiënt niet meenemen in het voertuig. Als de weigering gebeurt bij elk recipiënt waarvoor een sorteerfout is opgemerkt tijdens de ophaalronde, mag het bedrijfsrestafval dat wel meegenomen wordt tijdens de ophaalronde naar verbranding worden afgevoerd, ook al zijn er alsnog niet-gevaarlijke afvalstoffen die onder de sorteerplicht vallen in aanwezig. Er zijn daarvoor geen verdere resultaatsvoorschriften van toepassing. Voor gevaarlijke afvalstoffen blijft een nultolerantie gelden voor afvoer naar verbranding of storten;"},{"id":"e8","sourceId":"flemish-vlarema-2012","passageId":"p-b64f24340b271064fe43e691","versionId":"1431687","versionStart":"2021-09-01","quote":"Als bij de visuele controle afvalstoffen worden waargenomen die onder de sorteerplicht vallen, wordt er een non-conformiteit opgesteld. Elke non-conformiteit wordt bijgehouden in een non-conformiteitenregister, met uitzondering van non-conformiteiten die betrekking hebben op eenmanszaken zonder rechtspersoonlijkheid, waarin volgende elementen worden beschreven:"},{"id":"e9","sourceId":"flemish-vlarema-2012","passageId":"p-46b672e302a16e7e2c2770cb","versionId":"1499466","versionStart":"2024-04-08","quote":"Als de inzamelaar, afvalstoffenhandelaar of -makelaar bij de visuele controle een niet-transparante afvalzak waarneemt, zoals verboden door artikel 5.3.13.2, behandelt hij dat als een non-conformiteit op dezelfde manier als bij het waarnemen van afvalstoffen die onder de sorteerplicht vallen."},{"id":"e10","sourceId":"flemish-vlarema-2012","passageId":"p-9c4125a6f86801415c79de18","versionId":"1431690","versionStart":"2021-09-01","quote":"Als een inzamelaar, afvalstoffenhandelaar of -makelaar tijdens de ophaling bij de klant sorteerfouten opmerkt, mag het afval geweigerd worden en blijven staan bij de afvalstoffenproducent."},{"id":"e11","sourceId":"flemish-vlarema-2012","passageId":"p-2bb47cb7147d59dea3836b96","versionId":"1431699","versionStart":"2021-08-27","quote":"In afwijking van artikel 5.5.4.5 kan de vergunde verwerker, vermeld in het eerste lid, die afval weigert, dat niet doen tijdens de ophaling bij de klant, maar wel door het niet aanvaarden van het afval op de site. Hierdoor is de afvalstoffenproducent verplicht terug te keren met de vracht."},{"id":"e12","sourceId":"flemish-vlarema-2012","passageId":"p-f8b55085cb1296314994b909","versionId":"1431688","versionStart":"2021-09-01","quote":"De afvalstoffenproducent waarbij de non-conformiteit is vastgesteld, wordt uiterlijk de volgende werkdag op de hoogte gebracht van de opgemaakte non-conformiteit door de inzamelaar, afvalstoffenhandelaar of -makelaar. Alle elementen, vermeld in artikel 5.5.4.2, worden daarbij aan de afvalstoffenproducent meegedeeld, alsook de melding dat hij vermoedelijk de wettelijke sorteerplicht heeft overtreden."}],"actor":{"text":"The collector, dealer or broker of business residual waste, or the processor that accepts it directly from the producer; the producer is the party recorded and notified.","evidenceIds":["e1","e10","e11"]},"action":{"text":"Visually checks the residual waste for sorted fractions before loading, records each sorting error as a non-conformity and may refuse the waste.","evidenceIds":["e1","e2","e8"]},"conditions":[{"text":"The non-conformity records the date, the producer's name and enterprise number, its establishment number or collection address, and a description of the waste observed that falls under the sorting duty.","evidenceIds":["e3","e4"]},{"text":"A non-transparent waste bag (prohibited by art. 5.3.13.2) is treated as a non-conformity in the same way as an observed sorting error.","evidenceIds":["e6","e9"]},{"text":"The collector may refuse the waste and not load it, leaving it at the producer; a processor accepting residual waste directly refuses by not accepting it on site, so the producer must return with the load.","evidenceIds":["e7","e10","e11"]},{"text":"The producer is told of the non-conformity at the latest on the next working day, with all its elements and the statement that it probably breached the legal sorting duty.","evidenceIds":["e12"]}],"exceptions":[{"text":"Non-conformities concerning sole traders without legal personality are not kept in the register.","evidenceIds":["e2"]}],"timing":[{"text":"Data in the central OVAM non-conformity register are erased after 18 months.","evidenceIds":["e5"]},{"text":"Producer notified at the latest on the next working day.","evidenceIds":["e12"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); the articles are shown in versions from 27 August 2021, 1 September 2021 and 8 April 2024 (art. 5.5.4.3 read as context, p-f8b55085cb1296314994b909, outside the batch). Later amendments were not verified.","Subsection 5.5.3 applies to collection with a visual check at the producer, 5.5.4 to collection without it, and 5.5.5 to processors accepting residual waste directly; which subsection governs a given collection is the collector's choice and must be documented (art. 5.5.6.1, read but not claimed). Arts. 5.5.3.7, 2° and 3° (taking the waste and post-sorting) were read but not detailed.","The non-conformity register is a collector-side record; it contains producer identification (enterprise data, not personal data of workers).","For Flie: a site lead could record a refused container or a received non-conformity notice as an event on the site, for the office's follow-up; Flie does not record non-conformities for collectors.","LR5 improvement 2026-12-24: split into lk-fce8ee9a-2183-40f1-987d-baacb275bedd (5.5.3 check and register), lk-f7911266-c211-4ef2-b246-36f2bcba1472 (5.5.4 check after tipping and register), lk-abe73fcf-c7f6-4544-bdef-a820e5bf0de0 (notice to the producer), lk-c7425d13-bb26-40c6-8c1d-a6e7edc31b38 (5.5.3 refusal and acceptance options, including mandatory refusal of hazardous waste), lk-d38e2623-953b-4500-bf39-7752ef58bf61 (5.5.4.5 refusal at the customer) and lk-197725ac-abff-45a3-8d64-b9f34c5b531d (5.5.5.1 processor refusal at the site) after two blind Opus reviews (claude-w25-rev-a and -b) found the record compound; the original text is kept for history and must not be used.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining the visual-check, register, notice and refusal rules of VLAREMA subsections 5.5.3, 5.5.4 and 5.5.5 with different actors and triggers, presenting the check at the producer as the general rule and refusal as optional also for hazardous waste; two blind Opus reviews (claude-w25-rev-a and -b, 24 December 2026). Original meaning and history are kept.","successorIds":["lk-fce8ee9a-2183-40f1-987d-baacb275bedd","lk-f7911266-c211-4ef2-b246-36f2bcba1472","lk-abe73fcf-c7f6-4544-bdef-a820e5bf0de0","lk-c7425d13-bb26-40c6-8c1d-a6e7edc31b38","lk-d38e2623-953b-4500-bf39-7752ef58bf61","lk-197725ac-abff-45a3-8d64-b9f34c5b531d"]}}
```

## lk-60643400-7e62-4f74-84bf-e408f16e89f6

- inputSha256: `572d88b4c5f5e22d2ee41cddc68c3fe2abcd7308567d7785692ee2b32ddf5b93`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-34cd0b34f2846e73073c99e2 (context), flemish-vlarema-2012/p-d20245a7032a40666e3a4b65 (cited), flemish-vlarema-2012/p-5d36d7d7d0e10300824aebc2 (cited), flemish-vlarema-2012/p-65935d2c3645ac4327a4c323 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-60643400-7e62-4f74-84bf-e408f16e89f6","kind":"deadline","title":"VLAREMA art. 4.3.5 §§ 2-3 (version from 8 April 2024): for all works within art. 4.3.3 § 1 a recognised demolition management organisation issues a demolition certificate, unless the plan's conformity declaration provides otherwise, only after its traceability system has been correctly completed; the standard procedure provides for a conformity declaration of the plan within 30 working days, a processing permit within 5 working days, a receipt confirmation by the destination, mention of the processing permit on identification forms and in the acceptance register, and the certificate within 30 working days of the application, with periods suspended while additions are requested","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-d20245a7032a40666e3a4b65","versionId":"1499355","versionStart":"2024-04-08","quote":"§2. Voor alle sloop-, renovatie- of ontmantelingswerken, vermeld in artikel 4.3.3, paragraaf 1, moet een sloopattest afgegeven worden door een erkende sloopbeheerorganisatie, tenzij het anders bepaald is in de conformverklaring van het sloopopvolgingsplan.."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-5d36d7d7d0e10300824aebc2","versionId":"1499355","versionStart":"2024-04-08","quote":"§3. Het sloopattest attesteert de gescheiden inzameling van het sloopmateriaal en de traceerbaarheid van de herkomst tot aan de gecontroleerde verwerking van de sloopmaterialen. Het sloopattest wordt pas afgeleverd nadat het traceerbaarheidssysteem van een erkende sloopbeheerorganisatie correct is doorlopen."},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-5d36d7d7d0e10300824aebc2","versionId":"1499355","versionStart":"2024-04-08","quote":"2° de voorwaarden tot het behalen van een conformiteitsverklaring voor het sloopopvolgingsplan door een erkende sloopbeheerorganisatie binnen dertig werkdagen na de ontvangst van het sloopopvolgingsplan. Die conformiteitsverklaring kan een advies bevatten over de hergebruiks- en verwerkingsmogelijkheden van de sloopmaterialen;"},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-5d36d7d7d0e10300824aebc2","versionId":"1499355","versionStart":"2024-04-08","quote":"2°/1 de voorwaarden waaronder de sloopbeheerorganisatie het sloopopvolgingsplan onvolledig kan verklaren en aanvullingen kan vragen. In dat geval wordt de termijn van dertig werkdagen geschorst vanaf de verzending van het verzoek om aanvullingen en begint de termijn van dertig werkdagen opnieuw te lopen vanaf de ontvangst van de verduidelijkingen;"},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-5d36d7d7d0e10300824aebc2","versionId":"1499355","versionStart":"2024-04-08","quote":"5° een controlesysteem dat het mogelijk maakt het transport van herkomst tot aan de gecontroleerde verwerking te traceren. Dit controlesysteem bevat minstens de verplichte vermelding van de aanwezigheid van een verwerkingstoelating in de identificatieformulieren bij het transport van sloopmateriaal en in het acceptatieregister;"},{"id":"e6","sourceId":"flemish-vlarema-2012","passageId":"p-5d36d7d7d0e10300824aebc2","versionId":"1499355","versionStart":"2024-04-08","quote":"6° het opsturen van een ontvangstbevestiging van de geleverde hoeveelheid sloopmateriaal door de bestemmeling van het materiaal naar de erkende sloopbeheersorganisatie;"},{"id":"e7","sourceId":"flemish-vlarema-2012","passageId":"p-5d36d7d7d0e10300824aebc2","versionId":"1499355","versionStart":"2024-04-08","quote":"7° de voorwaarden voor de aflevering en de inhoud van een sloopattest door de erkende sloopbeheerorganisatie binnen een termijn van dertig werkdagen na de ontvangst van de aanvraag;"},{"id":"e8","sourceId":"flemish-vlarema-2012","passageId":"p-5d36d7d7d0e10300824aebc2","versionId":"1499355","versionStart":"2024-04-08","quote":"8° de voorwaarden waaronder de sloopbeheerorganisatie de aanvraag van het sloopattest onvolledig kan verklaren en aanvullingen kan vragen. In dat geval wordt de termijn van dertig werkdagen geschorst vanaf de verzending van het verzoek om aanvullingen en begint de termijn opnieuw te lopen vanaf de ontvangst van de verduidelijkingen."}],"actor":{"text":"The recognised demolition management organisation that issues the certificate.","evidenceIds":["e1","e2"]},"action":{"text":"A demolition certificate is issued for every demolition, renovation or dismantling work within art. 4.3.3 § 1 after the traceability system has been correctly completed.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The certificate attests separate collection of the demolition material and traceability from origin to controlled processing.","evidenceIds":["e2"]},{"text":"Identification forms for transport of demolition material and the acceptance register must mention whether a processing permit exists; the destination sends a receipt confirmation of the quantity delivered.","evidenceIds":["e5","e6"]}],"exceptions":[{"text":"Unless the conformity declaration of the demolition follow-up plan provides otherwise.","evidenceIds":["e1"]}],"timing":[{"text":"Conformity declaration of the demolition follow-up plan within 30 working days of receipt, suspended while additions are requested.","evidenceIds":["e3","e4"]},{"text":"Demolition certificate within 30 working days of the application, suspended while additions are requested.","evidenceIds":["e7","e8"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 4.3.5 is shown in its version 'vanaf 2024-04-08'. The periods are content requirements for the ministerial standard procedure, which was not read; the procedure itself may set details.","These paragraphs do not say who applies for the demolition certificate; art. 4.3.3 § 4 (lk-b274a4e3-922b-4d48-bdec-4021ce266825) makes the executor of the works give copies of delivery receipts to the organisation and the certificate to the permit holder before handover.","For Flie: the office could track the application and certificate dates on a demolition site; Flie must not present the certificate as issued until the office records it.","LR5 improvement 2026-12-24: split into lk-603d6b11-2227-4e87-a454-747a986b4232 (demolition certificate, § 2, § 3 first paragraph, 7° and 8°), lk-06b7c1d9-6ede-4310-8c4f-ab7848f6419f (plan conformity declaration, 2° and 2°/1) and lk-df45988d-de70-4dbf-a08b-545769de3fa3 (transport control system and receipt confirmation, 5° and 6°) after two blind Opus reviews (claude-w25-rev-a and -b) found the record compound; the five-day processing permit (4°) is held in lk-273488b2-e463-4484-85b6-daf04dc5887d. The original text is kept for history and must not be used.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining the demolition-certificate duty of VLAREMA art. 4.3.5 §§ 2-3 with distinct contents of the ministerial standard procedure (plan conformity declaration, processing permit, transport control system, receipt confirmation); two blind Opus reviews (claude-w25-rev-a and -b, 24 December 2026). Original meaning and history are kept.","successorIds":["lk-603d6b11-2227-4e87-a454-747a986b4232","lk-06b7c1d9-6ede-4310-8c4f-ab7848f6419f","lk-df45988d-de70-4dbf-a08b-545769de3fa3"]}}
```

## lk-644eca9e-32fe-49be-be9d-c3509adfcbab

- inputSha256: `967b016e2ecbc8fd855fcdfe94672dacd2b7faa3ba26a1d8af5b66588825d0ba`
- dependencyDigests: `{}`
- passages: flemish-materials-decree-2011/p-5b2e09cbbd418d8e242be6c2 (context), flemish-materials-decree-2011/p-6e0b408765cfe8e106438e83 (cited), flemish-materials-decree-2011/p-f7c23b2c06f732b2ad85c1bb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-644eca9e-32fe-49be-be9d-c3509adfcbab","kind":"obligation","title":"Materials Decree art. 13 § 1 (version from 1 June 2012): undertakings that collect or transport waste on a professional basis, waste brokers and dealers, and processors subject to notification under art. 11 must be entered in a register; the Flemish Government may set further rules for the registration duty and the register","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-materials-decree-2011","passageId":"p-6e0b408765cfe8e106438e83","versionId":"1185452","versionStart":"2012-06-01","quote":"§ 1. Ondernemingen en inrichtingen die op beroepsmatige basis afvalstoffen inzamelen of vervoeren, afvalstoffenmakelaars en -handelaars, alsook ondernemingen en inrichtingen die afvalstoffen verwerken en meldingsplichtig zijn overeenkomstig artikel 11, moeten zich laten opnemen in een register."},{"id":"e2","sourceId":"flemish-materials-decree-2011","passageId":"p-6e0b408765cfe8e106438e83","versionId":"1185452","versionStart":"2012-06-01","quote":"De Vlaamse Regering kan nadere regels vaststellen voor de registratieplicht en de opmaak van het register, vermeld in het eerste lid."}],"actor":{"text":"Undertakings and establishments that collect or transport waste professionally; waste brokers and dealers; processors subject to notification under art. 11.","evidenceIds":["e1"]},"action":{"text":"Have themselves entered in a register.","evidenceIds":["e1"]},"conditions":[{"text":"The Flemish Government may lay down further rules on the registration duty and the register.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of the Materials Decree of 23 December 2011 (SHA-256 5775fd24…); art. 13 § 1 is shown in its version from 1 June 2012. Each quoted article appears in one version with no end date in the archive; whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","VLAREMA's further rules on registration are separate rules held in other records and are not restated here: carrier registration (art. 6.1.2.1, with the registration by law of municipalities collecting household waste and the exclusion of the actors of art. 6.1.1.2, § 1, first paragraph, 5° to 7°, in § 2) in lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a, and the carrier definition with the exclusion of a waste producer making its own arrangements from registration as collector, dealer or broker (art. 6.1.3.1) in lk-98967093-2fbd-482e-8a41-02c99d9e0050.","Read on 10 December 2026 in VLAREMA (flemish-vlarema-2012, Codex Vlaanderen; art. 1.2.1, § 2, 85° and art. 6.1.3.1 in versions from 23 July 2026, art. 6.1.2.1 from 8 April 2024): the carrier registration is tied to transport on behalf of third parties, so, read literally, a company carrying waste of which it is itself the producer in its own vehicles is not a carrier in that sense. The same definition counts carriage as professional when it is part of a broader professional activity, occasional or not, so whether a contractor that removes waste from a client's site as part of its job carries it \"in opdracht van derden\" is not settled by the saved texts; see the companion propositions lk-98967093-2fbd-482e-8a41-02c99d9e0050 (carrier registration) and lk-8e38aa24-6c90-4263-b3a7-ee04442d472b (identification form). Whether the construction company or its client is the producer of the site waste is a question of fact and of the definition of producer, which was not settled here.","LR5 improvement 2026-12-24: the VLAREMA implementing rules (art. 1.2.1, § 2, 85°, art. 6.1.2.1, § 1 and art. 6.1.3.1), which two blind Opus reviews (claude-w25-rev-a and -b) found to be separate rules with their own records and incompletely summarised, were moved from the conditions to a limitation pointing to lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a and lk-98967093-2fbd-482e-8a41-02c99d9e0050; art. 13 § 1 itself is unchanged.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-65e84a79-e0e6-4a6c-b9f1-71f8e0f72cde

- inputSha256: `90cd0ae7ef066e0bc18a574a39219c0e9daf6830568fa80ca74328bba922ee55`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-95dce2c497d24ac81a6416f9 (context), flemish-vlarema-2012/p-bd6903efacd8a7d94611490d (cited), flemish-vlarema-2012/p-483a7feb88a9f61dad92e702 (cited), flemish-vlarema-2012/p-627a6c64531cf4500c92738e (context), flemish-vlarema-2012/p-0356f74ee647624047d716e0 (context), flemish-vlarema-2012/p-77b86ac4a5256143eb42db1e (cited), flemish-vlarema-2012/p-1e5fa9937a4ce347a11bc178 (cited), flemish-vlarema-2012/p-9b9d4d2c74ca966eba96fb16 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-65e84a79-e0e6-4a6c-b9f1-71f8e0f72cde","kind":"prohibition","title":"VLAREMA arts. 4.6.1 and 4.6.2 (versions from 27 August 2021) with art. 1.2.1 § 2, 77°/2 and 91° (version from 23 July 2026): fly-tipping (sluikstorten: deliberately evading household or business waste collection by leaving or dumping waste at non-regulatory places or times or in the wrong containers) and creating litter (zwerfvuil: small solid waste found in a place not meant for it) are prohibited","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-bd6903efacd8a7d94611490d","versionId":"1431636","versionStart":"2021-08-27","quote":"Het is verboden om te sluikstorten."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-483a7feb88a9f61dad92e702","versionId":"1431637","versionStart":"2021-08-27","quote":"Het is verboden om zwerfvuil te creëren."},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-77b86ac4a5256143eb42db1e","versionId":"1546414","versionStart":"2026-07-23","quote":"77° /2 sluikstorten: het bewust ontwijken van de huishoudelijke afvalophaling of bedrijfsafvalophaling door afvalstoffen achter te laten of te storten op niet-reglementaire plaatsen, tijdstippen of in de foute recipiënten;"},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-1e5fa9937a4ce347a11bc178","versionId":"1546414","versionStart":"2026-07-23","quote":"91° zwerfvuil : klein vast afval dat terug te vinden is op een niet daarvoor bestemde plaats."}],"actor":{"text":"Anyone; for Flie, the company and its workers on sites and on the road.","evidenceIds":["e1","e2"]},"action":{"text":"Must not dump waste illegally (sluikstorten) and must not create litter (zwerfvuil).","evidenceIds":["e1","e2"]},"conditions":[{"text":"'Sluikstorten' is deliberately evading the household or business waste collection by leaving or dumping waste at non-regulatory places or times or in the wrong containers.","evidenceIds":["e3"]},{"text":"'Zwerfvuil' is small solid waste found in a place not meant for it.","evidenceIds":["e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREMA (SHA-256 b36642e6…); arts. 4.6.1 and 4.6.2 are each shown in a single version (Codex versions 1431636 and 1431637, from 27 August 2021, no end date recorded). Whether those versions are still in force on 9 December 2026, and any later amendment, was not verified. The definitions are quoted from art. 1.2.1 in its version from 23 July 2026 (Codex version 1546414).","Sanctions were not examined. The archived Omgevingshandhavingsbesluit of 23 May 2025 names arts. 4.6.1 and 4.6.2 among the rules for which the remediation authorities of art. 16.1.3 § 1, first paragraph, 2° to 4°, DABM are competent (its annex on the competences of the remediation authorities, art. 1, 7°, texts from 1 April 2026 and 11 December 2026); that text was not turned into a claim here.","Product use: at most a reminder in site or waste guidance; Flie must not monitor workers to detect such behaviour.","LR5 improvement 2026-12-24: split into lk-dc842b32-fd3e-4308-b671-1444d5b69e64 (art. 4.6.1, fly-tipping) and lk-3c832af6-c6b5-44f2-9569-ebdc49b9eabc (art. 4.6.2, litter) after blind Opus reviews (claude-w25-rev-a and -b) found two separate prohibitions joined; the original text is kept for history and must not be used.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining the fly-tipping ban of VLAREMA art. 4.6.1 (definition 77°/2) and the litter ban of art. 4.6.2 (definition 91°), two separate prohibitions with different definitions; blind Opus reviews claude-w25-rev-a (SPLIT) and claude-w25-rev-b (MINOR), 24 December 2026. Original meaning and history are kept.","successorIds":["lk-dc842b32-fd3e-4308-b671-1444d5b69e64","lk-3c832af6-c6b5-44f2-9569-ebdc49b9eabc"]}}
```

## lk-6a423174-6f15-4e72-90dc-389daaaace73

- inputSha256: `f3374e3bef8a0fa94b5783c579ff94897fcee9f09a890fb03c0999e91f6954b1`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-ed37d19e267b1626ca4bb686 (context), flemish-vlarema-2012/p-b3bb8c5985fe17a69492d81b (cited), flemish-vlarema-2012/p-c6443f935997dcc69946221b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6a423174-6f15-4e72-90dc-389daaaace73","kind":"financial","title":"VLAREMA art. 3.4.4.4, 2° (version from 22 September 2014): for professional WEEE, each producer finances collection and environmentally sound processing of products placed on the market from 13 August 2005; for historical products placed on the market before that date and replaced by new equivalent products with the same function, the producers of the new products bear the costs on delivery, while other historical stock is paid for by users other than private households; producers and such users may, without prejudice to this article, agree other financing arrangements, stated clearly in the sales contract or the offer for the new product","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-b3bb8c5985fe17a69492d81b","versionId":"1249474","versionStart":"2014-09-22","quote":"2° voor professionele afgedankte EEA:\na) voor producten die vanaf 13 augustus 2005 op de markt gebracht worden, is elke producent verantwoordelijk voor de financiering van de inzameling en de milieuhygiënisch verantwoorde verwerking van de afgedankte EEA die afkomstig zijn van andere dan particuliere huishoudens;"},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-b3bb8c5985fe17a69492d81b","versionId":"1249474","versionStart":"2014-09-22","quote":"b) voor de historische voorraad van producten die voor 13 augustus 2005 op de markt werden gebracht en die worden vervangen door nieuwe, gelijkwaardige producten met dezelfde functie, worden de kosten gedragen door de producenten van die nieuwe producten op het moment dat ze worden geleverd. Voor de andere historische voorraad worden de kosten gedragen door de andere gebruikers dan particuliere huishoudens;"},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-b3bb8c5985fe17a69492d81b","versionId":"1249474","versionStart":"2014-09-22","quote":"c) producenten en andere gebruikers dan particuliere huishoudens kunnen met behoud van de toepassing van de bepalingen van dit artikel andere financieringsregelingen overeenkomen. Die voorwaarden worden duidelijk opgenomen in de verkoopsovereenkomst of de offerte van het nieuwe product."}],"actor":{"text":"Producers of electrical and electronic equipment and professional users other than private households (such as a construction company replacing its own equipment).","evidenceIds":["e1","e2"]},"action":{"text":"Allocates who pays for collecting and processing professional WEEE, and allows other arrangements in the sales contract or offer.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Products placed on the market from 13 August 2005: the producer pays. Historical products replaced by new equivalent products with the same function: the producer of the new products pays on delivery. Other historical stock: the professional user pays.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Producers and professional users may agree other financing arrangements, without prejudice to the provisions of this article; those conditions are stated clearly in the sales contract or the offer for the new product.","evidenceIds":["e3"]}],"timing":[{"text":"Cut-off date 13 August 2005 for 'historical' products.","evidenceIds":["e1","e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREMA (SHA-256 b36642e6…); art. 3.4.4.4 is shown in a single version (Codex version 1249474, from 22 September 2014, no end date recorded). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Only point 2° (professional WEEE) is summarised; point 1° on household WEEE and the producer's financial guarantee is not.","The financing rule concerns the take-back obligation (art. 3.4.4.4, opening words), which art. 3.4.4.1 § 2 and, from 15 August 2018, § 3 (version from 22 September 2014) exclude for some equipment, among others large stationary industrial tools and large fixed installations (except equipment in them that is not specifically designed and installed as part of them) and non-road mobile machinery made available exclusively for professional use; see lk-02b74c1b-ab44-4f4e-bd2a-d72ad9dcb26e. Not restated here.","For Flie this matters only where quotes or invoices for installed equipment deal with take-back costs; the allocation is a commercial and legal matter for the company and its advisor.","LR5 improvement 2026-12-24: a limitation pointing to the take-back exclusions of art. 3.4.4.1 §§ 2-3 was added after a blind Opus review (claude-w25-rev-a); the claims are unchanged.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1

- inputSha256: `569b983126d4f8968954911e9078ebd6fbf02cc34b54b7287393c1bfb7b0c043`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-22bd2265465864ebf8c63819 (context), flemish-vlarema-2012/p-3111f2c840b02baaa6de3ca8 (cited), flemish-vlarema-2012/p-9542163719486bb27636377c (cited), flemish-vlarema-2012/p-95f3e2616b1a54dab182fd4f (context), flemish-vlarema-2012/p-7ea746ca4eaceab8636be53d (context), flemish-vlarema-2012/p-f53b9a1e3c385021bcc45eb5 (cited), flemish-vlarema-2012/p-e55e1b1b09a8420a0375fb03 (context), flemish-vlarema-2012/p-6787c9fcd6ace813eaa70971 (context), flemish-vlarema-2012/p-56d4f60618900aa840de1e5d (cited), flemish-vlarema-2012/p-75176f4ffdc500ea78d222c6 (cited), flemish-vlarema-2012/p-a9f41fd17cc5d2d1da611408 (context), flemish-vlarema-2012/p-873fb0821dd13c858368ac09 (context), flemish-vlarema-2012/p-aa31101884c11e8409b33408 (cited), flemish-vlarema-2012/p-36a3d93033e508f43fe5eac7 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-34fc72a794ef32b0eb20e226 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7f3ee4ef34cf42ca67fcc971 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4cb2de3a3e14936a67e2471e (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-a2544eca13cd09b72fab724f (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-3f4ff264ea5735b07ab2361b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1","kind":"obligation","title":"VLAREMA art. 5.2.8.4 (version from 1 June 2012): the holder of PCB-containing devices (whoever has PCBs or a PCB device in its possession) must, unless already done under the 1986 royal decree or the 2000 Flemish removal plan, notify OVAM as soon as possible of its name and address, the location, description and PCB quantities of the devices, the PCBs and used PCBs it holds and the planned or performed treatment or replacement; report every change (in writing within three months); label every device with more than 1 litre of PCBs and the doors of the rooms where it stands; and have used PCBs removed and PCB devices cleaned or removed as soon as possible; annex 1, art. 24, to the Omgevingshandhavingsbesluit of 23 May 2025 (text from 23 July 2026) lists § 1, 1° to 3° and § 2 as infringements, as did annex VIII to the 2008 enforcement decree reproduced in VLAREMA","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-3111f2c840b02baaa6de3ca8","versionId":"1191420","versionStart":"2012-06-01","quote":"§ 1. De houder van pcb-houdende apparaten moet :"},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-3111f2c840b02baaa6de3ca8","versionId":"1191420","versionStart":"2012-06-01","quote":"a) zijn naam en adres;\nb) plaats en omschrijving van de apparaten die pcb's bevatten en die hij in zijn bezit heeft, alsook de hoeveelheden pcb's in die apparaten;\nc) de hoeveelheden pcb's die hij in zijn bezit heeft;\nd) de hoeveelheden gebruikte pcb's die hij in zijn bezit heeft;\ne) data en soorten behandeling of vervanging die worden uitgevoerd of overwogen."},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-3111f2c840b02baaa6de3ca8","versionId":"1191420","versionStart":"2012-06-01","quote":"2° de OVAM op de hoogte brengen van elke wijziging in de situatie, vermeld in1° ;\n3° ervoor zorgen dat elk apparaat dat meer dan 1 liter pcb's bevat, wordt voorzien van een etiket. Een soortgelijk etiket moet ook worden aangebracht op de deuren van lokalen waar dat apparaat zich bevindt."},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-3111f2c840b02baaa6de3ca8","versionId":"1191420","versionStart":"2012-06-01","quote":"Apparaten waarvan redelijkerwijze mag worden aangenomen dat de vloeistoffen daarin tussen 0,05 en 0,005 gewichtsprocenten pcb's bevatten, mogen worden voorzien van een etiket met de vermelding \"verontreinigd met pcb's < 0,05 %\";\n4° ervoor zorgen dat gebruikte pcb's zo spoedig mogelijk worden verwijderd;\n5° ervoor zorgen dat pcb-houdende apparaten zo spoedig mogelijk worden gereinigd of verwijderd."},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-9542163719486bb27636377c","versionId":"1191420","versionStart":"2012-06-01","quote":"§ 2. Elke wijziging van de informatie, verstrekt overeenkomstig paragraaf 1, 1° en 2°, moet binnen drie maanden schriftelijk aan de OVAM worden meegedeeld."},{"id":"e6","sourceId":"flemish-vlarema-2012","passageId":"p-f53b9a1e3c385021bcc45eb5","versionId":"1285966","versionStart":"2017-02-23","quote":"Enig artikel. Het niet voldoen aan of het geen gevolg geven aan de onderstaande wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, wordt beschouwd als een milieu-inbreuk :"},{"id":"e7","sourceId":"flemish-vlarema-2012","passageId":"p-56d4f60618900aa840de1e5d","versionId":"1285966","versionStart":"2017-02-23","quote":"5.2.8.4, § 1, 1° tot en met 3°"},{"id":"e8","sourceId":"flemish-vlarema-2012","passageId":"p-75176f4ffdc500ea78d222c6","versionId":"1285966","versionStart":"2017-02-23","quote":"5.2.8.4. § 2"},{"id":"e9","sourceId":"flemish-vlarema-2012","passageId":"p-3111f2c840b02baaa6de3ca8","versionId":"1191420","versionStart":"2012-06-01","quote":"1° als dat nog niet eerder gebeurd is met toepassing van het koninklijk besluit van 9 juli 1986 tot reglementering van de stoffen en preparaten die polychloorbifenylen en polychloorterfenylen bevatten, of van het besluit van de Vlaamse Regering van 17 maart 2000 houdende vaststelling van het verwijderingsplan voor pcb-houdende apparaten en de daarin aanwezige pcb's, zo snel mogelijk ten minste de volgende gegevens bezorgen aan de OVAM :"},{"id":"e10","sourceId":"flemish-vlarema-2012","passageId":"p-3111f2c840b02baaa6de3ca8","versionId":"1191420","versionStart":"2012-06-01","quote":"Als die kennisgeving eerder is gedaan met toepassing van het besluit van 9 juli 1986 of van 17 maart 2000, worden daarbij de eventuele wijzigingen vermeld ten aanzien van de vroegere kennisgeving;"},{"id":"e11","sourceId":"flemish-vlarema-2012","passageId":"p-3111f2c840b02baaa6de3ca8","versionId":"1191420","versionStart":"2012-06-01","quote":"Voor sterkstroomcondensatoren geldt de drempel van 1 liter voor het totaal van de afzonderlijke onderdelen van een gecombineerd toestel."},{"id":"e12","sourceId":"flemish-vlarema-2012","passageId":"p-aa31101884c11e8409b33408","versionId":"1546414","versionStart":"2026-07-23","quote":"40° houder van pcb-houdende apparaten : de natuurlijke persoon of rechtspersoon die pcb's of een pcb-houdend apparaat in zijn bezit heeft;"},{"id":"e13","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7f3ee4ef34cf42ca67fcc971","versionStart":"2026-07-23","quote":"Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, wordt beschouwd als een inbreuk:"},{"id":"e14","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-a2544eca13cd09b72fab724f","versionStart":"2026-07-23","quote":"5.2.8.4. § 2 | Elke wijziging van de informatie, verstrekt overeenkomstig paragraaf 1, 1° en 2°, moet binnen drie maanden schriftelijk aan de OVAM worden meegedeeld."},{"id":"e15","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-a2544eca13cd09b72fab724f","versionStart":"2026-07-23","quote":"5.2.8.4, § 1, 1° tot en met 3° | De houder van apparaten die pcb's bevatten, moet:"}],"actor":{"text":"The holder of PCB-containing devices (houder van pcb-houdende apparaten): the natural or legal person that has PCBs or a PCB-containing device in its possession.","evidenceIds":["e1","e12"]},"action":{"text":"Notify OVAM of the listed data, report changes, label devices and rooms, and have used PCBs removed and PCB devices cleaned or removed as soon as possible.","evidenceIds":["e9","e2","e3","e4"]},"conditions":[{"text":"The notification is due only if not made earlier under the royal decree of 9 July 1986 or the Flemish decree of 17 March 2000; it covers name and address, location and description of the devices and their PCB quantities, the quantities of PCBs and used PCBs held, and the dates and kinds of treatment or replacement performed or planned. Where an earlier notification exists, the changes since then are stated.","evidenceIds":["e9","e2","e10"]},{"text":"Labelling applies to every device containing more than 1 litre of PCBs and to the doors of rooms where such a device is located; for power capacitors the 1-litre threshold applies to the total of the separate parts of a combined unit; devices reasonably assumed to contain 0.05 to 0.005 % PCBs may carry a label 'verontreinigd met pcb's < 0,05 %'.","evidenceIds":["e3","e4","e11"]},{"text":"Failing to meet § 1, 1° to 3°, and § 2 is listed as an infringement (inbreuk) in annex 1, art. 24, to the Omgevingshandhavingsbesluit of 23 May 2025 (text from 23 July 2026); the same entries stood, as environmental infringements, in annex VIII to the 2008 enforcement decree as reproduced in the VLAREMA Codex item. § 1, 4° and 5° (removal and cleaning as soon as possible) are not in either list.","evidenceIds":["e13","e14","e15","e6","e7","e8"]}],"timing":[{"text":"Notification as soon as possible; any change in the information under § 1, 1° and 2° in writing within three months.","evidenceIds":["e9","e5"]}],"quantities":[{"text":"Labelling threshold: more than 1 litre of PCBs.","evidenceIds":["e3","e11"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREMA (SHA-256 b36642e6…); art. 5.2.8.4 is shown in a single version (Codex version 1191420, from 1 June 2012, no end date recorded). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The older infringement list is the text of annex VIII to the enforcement decree of 12 December 2008 as reproduced in the VLAREMA Codex item (annex 10.7, version from 23 February 2017); the decree date in its heading is blank in the source. The current list is annex 1 to the Omgevingshandhavingsbesluit of 23 May 2025 (see lk-b35272e3-2f28-42e6-9992-e1d41796d4b3 and lk-32b7c52c-c59e-4f59-8800-471756cac39b); its art. 24 in the archived text from 23 July 2026 still names art. 5.2.8.4, § 1, 1° to 3°, and § 2 (second reading by Fable, 10 December 2026). The amount of a fine and who imposes it were not examined.","A construction company is a holder only where it owns or keeps such devices (for example in its own premises); a contractor working near another holder's device does not take over the holder's duties under this article. Flie should not record PCB notifications as filed.","LR5 improvement 2026-12-24: split into lk-815cb006-c17d-4baf-b8bb-92787a73684e (§ 1, 1° and 2°, and § 2, notification and changes), lk-1d9be1b2-6f99-488f-800f-fcf7f7354251 (§ 1, 3°, labelling) and lk-cfb5da7d-439d-4166-b14e-2e74e35d5dfd (§ 1, 4° and 5°, removal and cleaning) after blind Opus reviews (claude-w25-rev-a and -b) found the record compound; the infringement listing is kept as a limitation in the successors. The original text is kept for history and must not be used.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining five duties of the PCB holder under VLAREMA art. 5.2.8.4 with different triggers and deadlines (notification and changes, labelling, removal and cleaning) and the infringement listing of the Omgevingshandhavingsbesluit; blind Opus reviews claude-w25-rev-a (SPLIT) and claude-w25-rev-b (MINOR), 24 December 2026. Original meaning and history are kept.","successorIds":["lk-815cb006-c17d-4baf-b8bb-92787a73684e","lk-1d9be1b2-6f99-488f-800f-fcf7f7354251","lk-cfb5da7d-439d-4166-b14e-2e74e35d5dfd"]}}
```

## lk-d64b050a-80c8-47d3-8c44-27be80ee3059

- inputSha256: `0a3d5fcbf26f058929ab67cf9bf2c86c6fdcdf2a0eec3375a0f4310691c10288`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-bc6957d7fe149e803d4f172f (context), flemish-vlarema-2012/p-25671b7be07839f285fc56ea (cited), flemish-vlarema-2012/p-ceda38bcd8ed90aefee83e6c (context), flemish-vlarema-2012/p-39017511f6cc8f214b79f0c2 (cited), flemish-vlarema-2012/p-00482c222908afdeb000a103 (context), flemish-vlarema-2012/p-18ef7cddafbb3ac9a60fa488 (context), flemish-vlarema-2012/p-c05058fa02474c55fb9dea10 (cited), flemish-vlarema-2012/p-b792fa05eecb9531c7ce0340 (cited), flemish-vlarema-2012/p-8a417c9457cb8c098d3c15df (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d64b050a-80c8-47d3-8c44-27be80ee3059","kind":"prohibition","title":"VLAREMA art. 4.5.2 §§ 1 and 3 (version from 23 July 2026) with art. 4.5.3 §§ 1-2 (version from 1 January 2020): incineration (R1, D10) and delivery for incineration are banned for waste collected separately for reuse or recycling, waste suitable for reuse or recycling, business residual waste not managed under section 5.5 and mixed construction and demolition waste not managed under subsection 5.2.16, with exceptions for wood waste used in the wood-processing producer's own company, the woody fraction of sod and chopper material and reduced-levy recycling residues; the minister may grant individual reasoned derogations of at most five years","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-25671b7be07839f285fc56ea","versionId":"1546417","versionStart":"2026-07-23","quote":"§ 1. Onverminderd artikel 6.11.1 van titel II van het VLAREM, zijn voor de volgende afvalstoffen de verwerkingshandelingen \"R1 - hoofdgebruik als brandstof of als ander middel voor energieopwekking\" en \"D10 - verbranding op het land\", alsook de afvoer voor het toepassen van de verwerkingshandelingen \"R1 - hoofdgebruik als brandstof of als ander middel voor energieopwekking\" en \"D10 - verbranding op het land\", verboden:"},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-25671b7be07839f285fc56ea","versionId":"1546417","versionStart":"2026-07-23","quote":"1° afvalstoffen die ter voorbereiding voor hergebruik of voor de recyclage ervan afzonderlijk zijn ingezameld;"},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-25671b7be07839f285fc56ea","versionId":"1546417","versionStart":"2026-07-23","quote":"2° afvalstoffen die door hun aard of hun hoeveelheid of hun homogeniteit overeenkomstig de meest geschikte en beschikbare technieken in aanmerking komen voor hergebruik of recyclage, al dan niet na voorbehandeling of verdere uitsortering;"},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-25671b7be07839f285fc56ea","versionId":"1546417","versionStart":"2026-07-23","quote":"4° bedrijfsrestafval dat niet conform afdeling 5.5 is beheerd;"},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-25671b7be07839f285fc56ea","versionId":"1546417","versionStart":"2026-07-23","quote":"6° gemengd bouw- en sloopafval dat niet conform onderafdeling 5.2.16 is beheerd."},{"id":"e6","sourceId":"flemish-vlarema-2012","passageId":"p-39017511f6cc8f214b79f0c2","versionId":"1546417","versionStart":"2026-07-23","quote":"1° onbehandeld houtafval dat in de houtverwerkende industrie wordt geproduceerd en dat door de producent in de eigen onderneming nuttig wordt toegepast als energiebron;\n2° de houtige fractie afkomstig van het behandelen van plagsel en choppermateriaal;\n3° recyclageresidu's waarvoor conform artikel 46, § 1, van het Materialendecreet een verlaagde heffing geldt voor het verbranden of meeverbranden ervan."},{"id":"e7","sourceId":"flemish-vlarema-2012","passageId":"p-c05058fa02474c55fb9dea10","versionId":"1375596","versionStart":"2020-01-01","quote":"§ 1. De minister kan bij gemotiveerd besluit individuele afwijkingen toestaan van de verbodsbepalingen, vermeld in artikel 4.5.1, eerste lid, en artikel 4.5.2, § 1."},{"id":"e8","sourceId":"flemish-vlarema-2012","passageId":"p-b792fa05eecb9531c7ce0340","versionId":"1375596","versionStart":"2020-01-01","quote":"§ 2. De afwijking wordt schriftelijk aan de OVAM aangevraagd door de exploitant van de stortplaats of verbrandingsinstallatie of, in geval van uitvoer van de afvalstoffen, door de afvalstoffenproducent, -makelaar of -handelaar."},{"id":"e9","sourceId":"flemish-vlarema-2012","passageId":"p-b792fa05eecb9531c7ce0340","versionId":"1375596","versionStart":"2020-01-01","quote":"De OVAM verleent binnen 45 kalenderdagen na de ontvangst van de volledig verklaarde aanvraag een advies aan de minister. De minister doet uitspraak over de afwijkingsaanvraag binnen negentig kalenderdagen na de indiening ervan."},{"id":"e10","sourceId":"flemish-vlarema-2012","passageId":"p-b792fa05eecb9531c7ce0340","versionId":"1375596","versionStart":"2020-01-01","quote":"De afwijkingen kunnen voor maximaal vijf jaar worden toegestaan."}],"actor":{"text":"Every holder of waste that has it incinerated or delivers it for incineration, including a contractor and its collector.","evidenceIds":["e1"]},"action":{"text":"Does not incinerate (R1, D10), or deliver for incineration, the listed waste.","evidenceIds":["e1"]},"conditions":[{"text":"Waste collected separately for preparation for reuse or recycling, and waste whose nature, quantity or homogeneity makes it suitable for reuse or recycling under the most suitable available techniques, possibly after pretreatment or further sorting.","evidenceIds":["e2","e3"]},{"text":"Business residual waste not managed under section 5.5 and mixed construction and demolition waste not managed under subsection 5.2.16.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"Not under the incineration ban (§ 3): untreated wood waste produced in the wood-processing industry and used as energy source by the producer in its own company, the woody fraction from treating sod and chopper material, and recycling residues with a reduced levy for incineration or co-incineration under art. 46, § 1, of the Materials Decree.","evidenceIds":["e6"]},{"text":"The minister may, by reasoned decision, grant individual derogations from the ban of art. 4.5.2, § 1 (art. 4.5.3, § 1), on a written application to OVAM by the operator of the incineration installation or, for export of the waste, by the waste producer, broker or dealer (art. 4.5.3, § 2).","evidenceIds":["e7","e8"]}],"timing":[{"text":"Derogation procedure: OVAM advises the minister within 45 calendar days of receiving the application declared complete; the minister decides within ninety calendar days of its submission.","evidenceIds":["e9"]}],"quantities":[{"text":"A derogation is granted for at most five years.","evidenceIds":["e10"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); arts. 4.5.1 and 4.5.2 are shown in their versions 'vanaf 2026-07-23' and art. 4.5.3 in its version from 1 January 2020 (Codex version 1375596), each without an end date in the archive.","The ban applies without prejudice to art. 6.11.1 of VLAREM II (open burning); see lk-8b3482fe-06e4-4d6e-8c2c-b8e37fe5b4ad. Waste under this ban also falls under the landfill ban of art. 4.5.1, 1°; see lk-51b9487c-8e51-45df-8d3a-f8450e1b2de2.","Only the items relevant to a construction company are listed: art. 4.5.2, § 1, 3° (household residual waste not collected under art. 4.3.1 or 5.1.4) and 5° (unsorted bulky waste) and § 2 (molten animal fats from category 3 material, with its own application procedure in art. 4.5.3, § 3) are not restated. The ministerial decision is sent within fourteen calendar days and derogations granted are published in the Belgian Official Gazette and on OVAM's website (art. 4.5.3, § 2); OVAM sets the form of the application, whose contents the article lists.","Who is the addressee of the ban in a chain (producer, collector or processor) is not specified by the article.","For Flie: at most an office reminder or a field on the site's waste record, kept as the company's own unvalidated record; never a block on workers, and Flie must not decide that the rule applies or is met.","LR5 improvement 2026-12-24: split from lk-5c93db48-5fe4-40b6-ba36-38dc661e3d55, which two blind Opus reviews (claude-w25-rev-a and -b) found joined the incineration and landfill bans and gave the art. 4.5.3 derogation route only for landfill; this record states the incineration ban of art. 4.5.2 with its § 3 exceptions and the individual ministerial derogation of art. 4.5.3, §§ 1-2.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5c93db48-5fe4-40b6-ba36-38dc661e3d55","evidenceIds":["e1","e6"],"note":"Atomic successor (art. 4.5.2, incineration ban) of the compound original, from the same archived text."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### gazette-1999-05-21-works-signalling-annexes p-d845e94398cbbba81845289c (context by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

```text
vitesse à 50 km/h sera placé à 150 m. verkeersbord C43 geplaatst, dat de snelheid beperkt tot 50 km/h.
En outre, l’autorisation dont il est question à l’article 1.2.1. du présent De toelating waarvan sprake in artikel 1.2.1. van dit besluit mag
arrêté peut prévoir une limitation de vitesse à 30 km/h après le signal bovendien voorbij het verkeersbord A31 een snelheidsbeperking tot
A31. 30 km/h voorzien.
e) Un signal A51 complété par un panneau additionnel portant la e) Een verkeersbord A51 aangevuld met een onderbord met de
mention « FILE POSSIBLE » est placé entre 3.000 et 1.500 m avant le vermelding « FILE MOGELIJK » wordt geplaatst tussen 3.000 en
début du chantier. Le signal A51 est complété par un feu jaune-orange 1.500 m voor het begin van de werken. Het verkeersbord A51 wordt
clignotant. Il peut être répété avant. Ce signal peut être incorporé dans aangevuld met een oranjegeel knipperlicht. Het mag voordien herhaald
le dispositif du type I de l’annexe 3 au présent arrêté. worden. Dit bord mag opgenomen worden in de inrichting van type I
van bijlage 3 bij dit besluit.
f) Tous les signaux sont placés tant à gauche qu’à droite de la f) Alle verkeersborden worden zowel links als rechts van de rijbaan
chaussée. geplaatst.
2.1.1.2° Signalisation sur place au début du chantier : 2.1.1.2° Signalisatie ter plaatse aan het begin van het werk :
Au début du chantier et sur chaque bande de circulation qui est Aan het begin van het werk en op elke rijstrook die voor het verkeer
fermée à la circulation, le dispositif du type II de l’annexe 3 au présent wordt afgesloten, wordt de inrichting van type II van bijlage 3 bij dit
arrêté est placé. besluit geplaatst.
Le signal A31 n’est pas apposé sur le dispositif. Het verkeersbord A31 wordt niet op de inrichting aangebracht.
2.1.1.3° Signalisation latérale : 2.1.1.3° Zijdelingse signalisatie :
Le balisage latéral est réalisé : De zijdelingse afbakening wordt aangebracht :
- soit par des dispositifs du type II de l’annexe 2 au présent arrêté. Ces - hetzij door middelen van type II van bijlage 2 bij dit besluit. Deze
```

### gazette-1999-05-21-works-signalling-annexes p-6b6687b4bc62b571cdcda0e5 (cited by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

```text
dispositifs de balisage sont espacés au maximum de 30 m; ils sont afbakeningsmiddelen zijn ten hoogste 30 m van elkaar verwijderd; zij
pourvus d’un éclairage réalisé au moyen de lampes de couleur blanche zijn voorzien van een verlichting met witte of geelachtige lampen en
ou jaunâtre et placés à une distance minimale de 0,50 m au moins de la worden geplaatst op een afstand van ten minste 0,50 m van de
zone des travaux pour constituer une zone de sécurité; werkzone teneinde een veiligheidszone te creëren;
- soit par une séparation physique alternativement de couleur rouge - hetzij door een fysische afscheiding van afwisselend witte en rode
et blanche ou sur laquelle des dispositifs du type III de l’annexe 2 au kleur of waarop de middelen van type III van bijlage 2 bij dit besluit zijn
présent arrêté sont apposés. aangebracht.
MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD 17811
2.1.1.4° Signalisation de fin de chantier : 2.1.1.4° Signalisatie van het einde van het werk :
a) Le signal F47 et les signaux de fin d’interdiction sont placés à 50 m a) Het verkeersbord F47 en de verkeersborden die het einde van een
environ au-delà de la fin du chantier ou après le dernier dispositif de verbod aanduiden, worden geplaatst op ongeveer 50 m voorbij het
balisage. einde van het werk of voorbij het laatste afbakeningsmiddel.
b) L’entrepreneur place à 150 m environ au-delà de la fin du chantier, b) Ongeveer 150 m voorbij het werk plaatst de aannemer een bord
un panneau indiquant en jaune sur fond noir le nom du responsable de waarop in het geel, op een zwarte achtergrond, de naam staat van de
la signalisation et son numéro de téléphone. verantwoordelijke voor de signalisatie en diens telefoonnummer.
La hauteur des lettres et des chiffres apposés sur ce panneau est d’au De letters en cijfers op dit bord hebben een hoogte van ten minste
moins 0,15 m. 0,15 m.
2.1.1.5° Marques longitudinales provisoires indiquant les bandes de 2.1.1.5° Overlangse voorlopige markeringen die de rijstroken aandui-
circulation : den :
Si la circulation doit être canalisée lors de chantiers dont la durée est Indien het verkeer moet gekanaliseerd worden bij werken met een
```

### gazette-1999-05-21-works-signalling-annexes p-3af17c467258e4f7d8ebfc0f (context by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

```text
supérieure à 7 jours calendrier, des marques longitudinales sont alors duur van méér dan 7 kalenderdagen, dan worden overlangse voorlo-
apposées pour indiquer les bandes de circulation. pige markeringen die de rijstroken aanduiden aangebracht.
2.1.2. Sur les autres voies publiques : 2.1.2. Op de andere openbare wegen :
2.1.2.1° Signalisation à distance : 2.1.2.1° Signalisatie op afstand :
La signalisation prévue à l’article 2.1.1. 1° pour les autoroutes est De signalisatie voorzien voor de autosnelwegen bij artikel 2.1.1. 1° is
applicable. van toepassing.
Toutefois : Evenwel :
a) Les signaux du modèle F79 à F85 sont placés à une distance de a) De verkeersborden van het model F79 tot F85 worden geplaatst op
1.000 m à 800 m et répétés à 250 m. een afstand van 1.000 m tot 800 m en herhaald op 250 m.
b) Le signal C43 limitant la vitesse à 90 km/h est placé entre 750 m b) Het verkeersbord C43 dat de snelheid beperkt tot 90 km/h, wordt
et 550 m; il est annoncé à 200 m par un signal identique complété par geplaatst tussen 750 m en 550 m; het wordt op 200 m aangekondigd
un panneau additionnel du type I de l’annexe 1 au présent arrêté. door een identiek verkeersbord, aangevuld door een onderbord van het
type I van bijlage 1 bij dit besluit.
Le signal C43 limitant la vitesse à 70 km/h, est placé entre 550 m et Het verkeersbord C43 dat de snelheid beperkt tot 70 km/h, wordt
350 m. geplaatst tussen 550 m en 350 m.
La distance qui sépare les signaux C43 limitant la vitesse à 90 km/h De afstand tussen de verkeersborden C43 die de snelheid beperken
et à 70 km/h ne peut être inférieure à 200 m. tot 90 km/h en tot 70 km/h, mag niet kleiner zijn dan 200 m.
Les signaux C43 sont toujours distants de 50 m au moins des signaux De verkeersborden C43 zijn altijd ten minste 50 m verwijderd van de
du modèle F79 à F85. verkeersborden van het model F79 tot F85.
2.1.2.2° Signalisation sur place au début du chantier : 2.1.2.2° Signalisatie ter plaatse aan het begin van het werk :
```

### gazette-1999-05-21-works-signalling-annexes p-0c39dca13f7374ce97830588 (context by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

```text
knipperlicht wordt boven dit verkeersbord geplaatst.
d) Si l’emplacement du chantier est tel que la circulation est interdite d) Indien de inplanting van het werk zo is dat het verkeer op de
dans les deux sens sur la chaussée, la barrière placée à chacune des rijbaan in de twee richtingen verboden is, wordt boven het hek,
extrémités du chantier sera surmontée en son milieu par un signal C3 geplaatst aan elk van de uiteinden van het werk, in het midden een
complété, éventuellement, par le panneau additionnel ″EXCEPTE verkeersbord C3 aangebracht, eventueel aangevuld met een onderbord
CIRCULATION LOCALE″ du type II de l’annexe 1 au présent arrêté; le ″UITGEZONDERD PLAATSELIJK VERKEER″, van het type II van
bord inférieur de ce signal se trouve au moins à 1,50 m du sol. Un feu bijlage 1 bij dit besluit; de onderrand van dit verkeersbord bevindt zich
jaune-orange clignotant est placé au-dessus du signal. op ten minste 1,50 m boven de grond. Een oranjegeel knipperlicht
wordt boven het verkeersbord geplaatst.
e) Le dispositif visé au a) peut être remplacé ou complété par le e) De inrichting bedoeld onder a) mag worden vervangen door of
dispositif du type II de l’annexe 3 au présent arrêté. aangevuld met de inrichting van type II van bijlage 3 bij dit besluit.
3.1.3° Signalisation latérale : 3.1.3° Zijdelingse signalisatie :
Le balisage latéral est réalisé par un des dispositifs du type II de De zijdelingse afbakening wordt aangebracht door een van de
l’annexe 2 au présent arrêté. middelen van type II van bijlage 2 bij dit besluit.
Ces dispositifs de balisage sont espacés au maximum de 30 m; ils Deze afbakeningsmiddelen zijn ten hoogste 30 m van elkaar
sont pourvus d’un éclairage réalisé au moyen de lampes de couleur verwijderd; zij zijn voorzien van een verlichting met witte of geelach-
blanche ou jaunâtre. tige lampen.
3.1.4° Signalisation de fin de chantier : 3.1.4° Signalisatie van het einde van het werk :
a) Le signal F47 et les signaux de fin d’interdiction sont placés à 25 m a) Het verkeersbord F47 en de verkeersborden die het einde van een
environ au-delà de la fin du chantier ou après le dernier dispositif de verbod aanduiden worden geplaatst op ongeveer 25 m voorbij het
```

### gazette-1999-05-21-works-signalling-annexes p-2fb153a2790d0335b2c51943 (cited by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

```text
balisage. einde van het werk of voorbij het laatste afbakeningsmiddel.
b) L’entrepreneur place entre 50 m et 100 m au-delà de la fin du b) Tussen 50 m en 100 m voorbij het werk plaatst de aannemer een
chantier, un panneau indiquant en jaune sur fond noir le nom du bord waarop in het geel, op een zwarte achtergrond, de naam staat van
responsable de la signalisation et son numéro de téléphone. de verantwoordelijke voor de signalisatie en diens telefoonnummer.
La hauteur des lettres et des chiffres apposés sur ce panneau est d’au De letters en cijfers op dit bord hebben een hoogte van ten minste
moins 0,12 m. 0,12 m.
3.2. Chantiers gênant peu la circulation. 3.2. Werken die het verkeer weinig hinderen.
Il s’agit de chantiers qui, à un endroit quelconque, ont une largeur Het betreft de werken die op welke plaats ook, zo breed zijn dat
telle que moins d’une bande ou moins de la largeur d’une bande de minder dan een rijstrook of minder dan de breedte van een rijstrook
circulation est soustraite au trafic sur la chaussée, ainsi que ceux qui onttrokken wordt aan het verkeer op de rijbaan, alsook deze die
sont établis en dehors de la chaussée mais qui influencent la circulation ingeplant zijn buiten de rijbaan maar die het verkeer op die rijbaan
sur celle-ci. beı̈nvloeden.
3.2.1° Signalisation à distance : 3.2.1° Signalisatie op afstand :
a) Les distances mentionnées ci-après sont approximatives et mesu- a) De hierna vermelde afstanden zijn benaderend en worden gemeten
rées à partir du dispositif placé à l’endroit où commence le chantier. vanaf de inrichting geplaatst op de plaats waar het werk begint; zij
Elles peuvent être adaptées à la disposition des lieux. mogen aangepast worden aan de plaatsgesteldheid.
b) Le signal A31 est placé à 300 m et complété par un panneau b) Het verkeersbord A31 wordt geplaatst op 300 m en aangevuld met
additionnel du type I de l’annexe 1 au présent arrêté. een onderbord van het type I van bijlage 1 bij dit besluit.
c) Le signal A31 ou un signal de danger plus approprié est placé à c) Het verkeersbord A31 of een beter aangepast gevaarsbord wordt
150 m. Un signal C43 limitant la vitesse à 50 km/h peut être placé geplaatst op 150 m. Een verkeersbord C43 dat de snelheid tot 50 km/h
```

### gazette-1999-05-21-works-signalling-annexes p-fe7f43632671ad69e38165a7 (context by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

```text
au-dessous du signal de danger, à moins que la disposition des lieux beperkt, mag onder het gevaarsbord aangebracht worden indien
n’impose déjà avant une vitesse inférieure. tenminste de plaatsgesteldheid niet voordien reeds een lagere snelheid
vereiste.
MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD 17815
Ce signal C43 limitant la vitesse à 50 km/h est annoncé à 200 m par Dit verkeersbord C43 dat de snelheid tot 50 km/h beperkt, wordt op
un signal identique complété par un panneau additionnel du type I de 200 m aangekondigd door een identiek verkeersbord, aangevuld met
l’annexe 1 au présent arrêté. een onderbord van het type I van bijlage 1 bij dit besluit.
d) Le dispositif du type I de l’annexe 3 au présent arrêté peut être d) De inrichting van type I van bijlage 3 bij dit besluit mag worden
placé. Dans ce cas, les signaux A31 ou un signal de danger plus geplaatst. In dit geval worden de verkeersborden A31, of een beter
approprié et C43 sont incorporés dans le dispositif. aangepast gevaarsbord, en C43 opgenomen in de inrichting.
3.2.2° Signalisation sur place au début du chantier : 3.2.2° Signalisatie ter plaatse aan het begin van het werk :
Un dispositif de l’annexe 4 au présent arrêté est placé au début du Een inrichting van bijlage 4 bij dit besluit wordt geplaatst aan het
chantier. begin van het werk.
Si une partie du chantier au moins est aménagée sur la chaussée, un Indien minstens een gedeelte van het werk op de rijbaan ligt, wordt
signal D1 dont la flèche est inclinée à environ 45° vers le sol est placé een verkeersbord D1 waarvan de pijl onder een hoek van ongeveer 45°
au-dessus du dispositif; son bord inférieur se trouve au moins à 1,50 m naar beneden gericht is, geplaatst boven de inrichting; de onderrand
du sol. Un feu jaune-orange clignotant est placé au-dessus de ce signal. van het verkeersbord bevindt zich op ten minste 1,50 m boven de
grond. Een oranjegeel knipperlicht wordt boven dit verkeersbord
geplaatst.
Sur toute la largeur de la barrière, des feux jaune-orange clignotants Over de ganse breedte van het hek worden oranjegele knipperlichten
```

### gazette-1999-05-21-works-signalling-annexes p-26b5d3a4b167b4d65171631b (context by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

```text
C1 dont le bord inférieur se trouve au moins à 1,50 m du sol. Un feu midden een verkeersbord C1 aangebracht, waarvan de onderrand zich
jaune-orange clignotant est placé au-dessus de ce signal. op ten minste 1,50 m boven de grond bevindt. Een oranjegeel
knipperlicht wordt boven dit verkeersbord geplaatst.
d) Si l’emplacement du chantier est tel que la circulation est interdite d) Indien de opstelling van het werk zo is dat het verkeer op de
dans les deux sens sur la chaussée, la barrière placée à chacune des rijbaan in de twee richtingen verboden is, wordt boven het hek,
extrémités du chantier sera surmonté en son milieu par un signal C3 geplaatst aan elk van de uiteinden van het werk, in het midden een
complété, éventuellement, par le panneau additionnel ″EXCEPTE verkeersbord C3 aangebracht, eventueel aangevuld met een onderbord
CIRCULATION LOCALE″ du type II de l’annexe 1 au présent arrêté; le ″UITGEZONDERD PLAATSELIJK VERKEER″ van het type II van
bord inférieur de ce signal se trouve au moins à 1,50 m du sol. Un feu bijlage 1 bij dit besluit; de onderrand van dit verkeersbord bevindt zich
jaune-orange clignotant est placé au-dessus du signal. op ten minste 1,50 m boven de grond. Een oranjegeel knipperlicht
wordt boven het verkeersbord geplaatst.
e) Le dispositif visé sous a) peut être remplacé ou complété par le e) De inrichting bedoeld onder a) mag vervangen worden door of
dispositif du type I de l’annexe 3 au présent arrêté sur lequel le signal aangevuld met de inrichting van type I van bijlage 3 bij dit besluit
D1 est apposé. waarop het verkeersbord D1 is aangebracht.
4.1.3° Signalisation latérale : 4.1.3° Zijdelingse signalisatie :
Le balisage latéral est réalisé par un des dispositifs du type II de De zijdelingse afbakening wordt aangebracht door een van de
l’annexe 2 au présent arrêté. middelen van type II van bijlage 2 bij dit besluit.
S’il est fait usage de cônes de trafic, ils ont une hauteur minimale de Wanneer verkeerskegels worden gebruikt, hebben zij een hoogte van
0,40 m. ten minste 0,40 m.
Ces dispositifs de balisage sont espacés au maximum de 30 m; ils Deze afbakeningsmiddelen zijn ten hoogste 30 m van elkaar
```

### gazette-1999-05-21-works-signalling-annexes p-23aa6f252b711503fac6d435 (cited by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

```text
sont pourvus d’un éclairage réalisé au moyen de lampes de couleur verwijderd; zij zijn voorzien van een verlichting met witte of geelach-
blanche ou jaunâtre. tige lampen.
MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD 17817
4.1.4° Signalisation de fin de chantier : 4.1.4° Signalisatie van het einde van het werk :
a) Le signal F47 et les signaux de fin d’interdiction sont placés à 25 m a) Het verkeersbord F47 en de verkeersborden die het einde van een
au maximum au-delà de la fin du chantier, ou après le dernier dispositif verbod aanduiden, worden geplaatst op ten hoogste 25 m voorbij het
de balisage. einde van het werk, of voorbij het laatste afbakeningsmiddel.
b) L’entrepreneur place à 50 m au maximum au-delà de la fin du b) Op ten hoogste 50 m voorbij het werk plaatst de aannemer een
chantier, un panneau indiquant en jaune sur fond noir le nom du bord waarop in het geel, op een zwarte achtergrond, de naam staat van
responsable de la signalisation et son numéro de téléphone. de verantwoordelijke voor de signalisatie en diens telefoonnummer.
La hauteur des lettres et des chiffres apposés sur ce panneau est d’au De letters en cijfers op dit bord hebben een hoogte van ten minste
moins 0,06 m. 0,06 m.
4.2. Chantiers gênant peu la circulation. 4.2. Werken die het verkeer weinig hinderen.
Il s’agit de chantiers, qui à un endroit quelconque, ont une largeur Het betreft de werken die op welke plaats ook, zo breed zijn dat
telle que moins d’une bande ou moins de la largeur d’une bande de minder dan een rijstrook of minder dan de breedte van een rijstrook
circulation est soustraite au trafic sur la chaussée, ainsi que ceux qui onttrokken wordt aan het verkeer op de rijbaan, alsook deze die
sont établis en dehors de la chaussée mais qui influencent la circulation ingeplant zijn buiten de rijbaan maar die het verkeer op die rijbaan
sur celle-ci. beı̈nvloeden.
4.2.1° Signalisation à distance : 4.2.1° Signalisatie op afstand :
a) Le signal A31 est placé à environ 150 m du dispositif placé à a) Het verkeersbord A31 wordt geplaatst op ongeveer 150 m van de
```

### gazette-1999-05-21-works-signalling-annexes p-5e3eb4f14cb9ba3f295718ef (context by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

```text
l’endroit où commence le chantier. inrichting, aangebracht op de plaats waar het werk begint.
Cette distance peut être adaptée à la disposition des lieux; dans ce Deze afstand mag aangepast worden aan de plaatsgesteldheid; in dit
cas, ce signal est complété par un panneau additionnel du type I de geval wordt dit verkeersbord aangevuld met een onderbord van het
l’annexe 1 au présent arrêté. type I van bijlage 1 bij dit besluit.
b) Il peut être fait usage de signaux du modèle F79 à F85. b) Verkeersborden van het model F79 tot F85 mogen gebruikt
worden.
c) Si la disposition des lieux l’exige, un signal C43 limitant la vitesse c) Indien de plaatsgesteldheid het vereist, mag een verkeersbord C43
à 30 km/h peut être placé. dat de snelheid beperkt tot 30 km/h geplaatst worden.
d) Le dispositif du type I de l’annexe 3 au présent arrêté peut être d) De inrichting van type I van bijlage 3 bij dit besluit mag worden
placé. Dans ce cas, les signaux A31 et C43 sont incorporés dans ce geplaatst. In dit geval, worden de verkeersborden A31 en C43
dispositif. opgenomen in de inrichting.
4.2.2° Signalisation sur place au début du chantier : 4.2.2° Signalisatie ter plaatse aan het begin van het werk :
Un dispositif de l’annexe 4 au présent arrêté est placé au début du Een inrichting van bijlage 4 bij dit besluit wordt geplaatst aan het
chantier. begin van het werk.
Si une partie du chantier au moins est aménagée sur la chaussée, un Indien minstens een gedeelte van het werk op de rijbaan ligt, wordt
signal D1 dont la flèche est inclinée à environ 45° vers le sol est placé een verkeersbord D1 waarvan de pijl onder een hoek van ongeveer 45°
au-dessus du dispositif; son bord inférieur se trouve au moins à 1,50 m naar beneden gericht is, geplaatst boven de inrichting; de onderrand
du sol. Un feu jaune-orange clignotant est placé au-dessus de ce signal. van het verkeersbord bevindt zich op ten minste 1,50 m boven de
grond. Een oranjegeel knipperlicht wordt boven dit verkeersbord
geplaatst.
```

### gazette-1999-05-21-works-signalling-annexes p-1a298527228db7e6bd4c7a08 (context by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

```text
Sur toute la largeur de la barrière, des feux jaune-orange clignotants Over de ganse breedte van het hek worden oranjegele knipperlichten
sont fixés à une distance maximale de 1,00 m l’un de l’autre. Le nombre vastgemaakt met een tussenafstand van ten hoogste 1,00 m. Het aantal
de feux ne peut être inférieur à trois. lichten mag niet kleiner zijn dan drie.
Le dispositif peut être remplacé ou complété par un dispositif du Deze inrichting mag vervangen worden door of aangevuld met een
type I de l’annexe 3 au présent arrêté sur lequel le signal D1 est apposé. inrichting van type I van bijlage 3 bij dit besluit waarop het
verkeersbord D1 is aangebracht.
4.2.3° Signalisation latérale : 4.2.3° Zijdelingse signalisatie :
a) Le balisage latéral est réalisé par un des dispositifs du type II de a) De zijdelingse afbakening wordt aangebracht door een van de
l’annexe 2 au présent arrêté. middelen van type II van bijlage 2 bij dit besluit.
S’il est fait usage de cônes de trafic, ils ont une hauteur minimale de Wanneer verkeerskegels worden gebruikt, hebben zij een hoogte van
0,40 m. ten minste 0,40 m.
Ces dispositifs de balisage sont espacés au maximum de 30 m; ils Deze afbakeningsmiddelen zijn ten hoogste 30 m van elkaar
sont pourvus d’un éclairage réalisé au moyen de lampes de couleur verwijderd; zij zijn voorzien van een verlichting met witte of geelach-
blanche ou jaunâtre. tige lampen.
b) Si l’emplacement du chantier oblige les piétons et les conducteurs b) Indien de inplanting van het werk de voetgangers, de fietsers en de
de bicyclettes et de cyclomoteurs à deux roues de quitter le trottoir ou bestuurders van tweewielige bromfietsen noodzaakt om het trottoir of
la piste cyclable et de circuler sur la chaussée, un couloir est aménagé het fietspad te verlaten en de rijbaan te volgen, wordt een gang
le long du chantier : aangebracht langsheen het volledige werk van :
- d’au moins 1,50 m lorsqu’une seule de ces catégories d’usagers doit - ten minste 1,50 m wanneer slechts één van de categorieën van
l’emprunter; weggebruikers er moet gebruik van maken;
```

### gazette-1999-05-21-works-signalling-annexes p-f3114b3d29009e609fb30c25 (cited by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

```text
17818 MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD
- d’au moins 2 m lorsque tant les piétons que les cyclistes et les - ten minste 2 m wanneer zowel voetgangers, fietsers als bestuurders
conducteurs de cyclomoteurs à deux roues doivent l’emprunter. van tweewielige bromfietsen er samen moeten gebruik van maken.
Lorsque dans des circonstances exceptionnelles des lieux, cela n’est pas Wanneer in uitzonderlijke omstandigheden de plaatsgesteldheid dit
possible, la largeur du couloir peut être réduite à 1 m. niet toelaat, mag de breedte van de gang teruggebracht worden tot 1 m.
Dans ce cas : In dit geval wordt :
- le balisage qui sépare la circulation des piétons, des cyclistes et des - de afbakening die het verkeer van de voetgangers, de fietsers en de
conducteurs de cyclomoteurs à deux roues de celle des autres usagers, bestuurders van tweewielige bromfietsen scheidt van dat van de andere
est réalisé et éclairé conformément aux dispositions du a) ci-dessus; weggebruikers, aangebracht en verlicht, overeenkomstig de bepalingen
van a) hierboven;
- le balisage qui sépare la circulation des piétons, des cyclistes et des - de afbakening die het verkeer van de voetgangers, de fietsers en de
conducteurs de cyclomoteurs à deux roues du chantier lui-même, est bestuurders van tweewielige bromfietsen scheidt van het werk zelf,
réalisé sur toute la longueur, soit par un dispositif suffisamment rigide, aangebracht over de volledige lengte, hetzij door een voldoende stevige
soit par un filet de protection, et éclairé de manière adéquate. inrichting, hetzij door een beschermnet, en op gepaste manier verlicht.
4.2.4° Signalisation de fin de chantier : 4.2.4° Signalisatie van het einde van het werk :
a) Le signal F47 et les signaux de fin d’interdiction sont placés à 25 m a) Het verkeersbord F47 en de verkeersborden die het einde van een
au maximum au-delà de la fin du chantier ou après le dernier dispositif verbod aanduiden, worden geplaatst op ten hoogste 25 m voorbij het
de balisage. einde van het werk of voorbij het laatste afbakeningsmiddel.
b) L’entrepreneur place à 30 m au maximum au-delà de la fin du b) Op ten hoogste 30 m voorbij het werk plaatst de aannemer een
chantier, un panneau indiquant en jaune sur fond noir le nom du bord waarop in het geel, op een zwarte achtergrond, de naam staat van
```

### gazette-1999-05-21-works-signalling-annexes p-2d82e6bc6c0281869adb73c7 (context by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

```text
responsable de la signalisation et son numéro de téléphone. de verantwoordelijke voor de signalisatie en diens telefoonnummer.
La hauteur des lettres et des chiffres apposés sur ce panneau est d’au De letters en cijfers op dit bord hebben een hoogte van ten minste
moins 0,06 m. 0,06 m.
```

### gazette-1999-05-21-works-signalling-annexes p-358d5d5aeee477c8ed7d255b (context by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

```text
b) Le balisage latéral qui sépare la circulation des piétons, des b) De zijdelingse afbakening die het verkeer van de voetgangers, de
cyclistes et des conducteurs de cyclomoteurs à deux roues de celle des fietsers en de bestuurders van tweewielige bromfietsen van dat van de
autres usagers, est réalisé par un des dispositifs du type II de l’annexe 2 andere weggebruikers scheidt, wordt aangebracht door een van de
au présent arrêté et éclairé de manière adéquate. middelen van type II van bijlage 2 bij dit besluit en op gepaste manier
verlicht.
S’il est fait usage de cônes de trafic, ils ont une hauteur minimale de Wanneer verkeerskegels worden gebruikt, hebben zij een minimale
0,40 m. hoogte van 0,40 m.
c) Lorsque la différence de niveau entre le chantier et l’endroit où les c) Wanneer het niveauverschil tussen het werk en de plaats waar de
piétons, les cyclistes et les conducteurs de cyclomoteurs à deux roues se voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen
trouvent, est de plus de 0,20 m, soit un dispositif suffisamment solide, zich bevinden meer dan 0,20 m bedraagt, wordt over de volledige
soit un filet de protection est placé sur toute la longueur. lengte hetzij een voldoende stevige inrichting, hetzij een beschermnet
aangebracht.
Si cette différence de niveau est inférieure à 0,20 m, il est fait usage Indien dit niveauverschil minder dan 0,20 m bedraagt, worden de
de cônes de trafic du type II de l’annexe 2 au présent arrêté. verkeerskegels van type II van bijlage 2 bij dit besluit gebruikt.
Ils sont espacés au maximum de 5 m. Zij worden ten hoogste op 5 m van elkaar geplaatst.
Ils ont une hauteur minimale de 0,40 m. Zij hebben een minimale hoogte van 0,40 m.
d) La signalisation latérale est éclairée de manière adéquate au moyen d) De zijdelingse signalisatie wordt op gepaste manier verlicht met
de lampes de couleur blanche ou jaunâtre. witte of gele lampen.
5.1.4° Signalisation de fin de chantier : 5.1.4° Signalisatie van het einde van het werk :
a) Le signal F47 est placé à 25 m environ au-delà de la fin du chantier a) Het verkeersbord F47 wordt geplaatst op ongeveer 25 m voorbij
```

### gazette-1999-05-21-works-signalling-annexes p-3c2e457e9d1161d6c5ca4977 (cited by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

```text
ou après le dernier dispositif de balisage. het einde van het werk of voorbij het laatste afbakeningsmiddel.
b) L’entrepreneur place à 30 m environ au-delà de la fin du chantier, b) Ongeveer 30 m voorbij het werk plaatst de aannemer een bord
un panneau indiquant en jaune sur fond noir le nom du responsable de waarop in het geel, op een zwarte achtergrond, de naam staat van de
la signalisation et son numéro de téléphone. verantwoordelijke voor de signalisatie en diens telefoonnummer.
La hauteur des lettres et des chiffres apposés sur ce panneau est d’au De letters en cijfers op dit bord hebben een hoogte van ten minste
moins 0,06 m. 0,06 m.
MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD 17819
5.2. L’emplacement du chantier n’oblige pas les piétons, les cyclistes 5.2. De ligging van het werk noodzaakt de voetgangers, de fietsers en
et les conducteurs de cyclomoteurs à deux roues de quitter le trottoir ou de bestuurders van tweewielige bromfietsen niet om het trottoir of het
la piste cyclable : fietspad te verlaten :
La signalisation mentionnée ci-après ne peut être placée pour autant De hierna vermelde signalisatie mag slechts geplaatst worden
que les piétons, les cyclistes et les conducteurs de cyclomoteurs à deux voorzover de voetgangers, de fietsers en de bestuurders van tweewie-
roues disposent d’un couloir d’au moins 1,00 m. lige bromfietsen over een gang beschikken van ten minste 1,00 m breed.
Si ce n’est pas le cas, le chantier est signalé conformément à Is dit niet het geval, dan wordt het werk gesignaleerd overeenkom-
l’article 5.1. du présent arrêté. stig artikel 5.1. van dit besluit.
5.2.1. Chantiers qui sont établis sur une distance de plus de 20 m 5.2.1. Werken die ingeplant zijn over een afstand van meer dan
environ. ongeveer 20 m.
5.2.1.1° signalisation à distance : 5.2.1.1° signalisatie op afstand :
le signal A31, complété par un panneau additionnel du type I de het verkeersbord A31 aangevuld met een onderbord van type I van
l’annexe 1 au présent arrêté, est placé à environ 50 m. bijlage 1 bij dit besluit, wordt geplaatst op ongeveer 50 m.
```

### gazette-1999-05-21-works-signalling-annexes p-33665e62bddd6c5a99a1280e (cited by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

```text
5.2.1.2° signalisation sur place au début du chantier : 5.2.1.2° signalisatie ter plaatse aan het begin van het werk :
un dispositif de l’annexe 4 au présent arrêté est placé sur toute la een inrichting van bijlage 4 bij dit besluit wordt geplaatst over gans
largeur du chantier. Au moins un feu jaune-orange clignotant est placé de breedte van het werk. Er wordt minstens één oranjegeel knipperlicht
sur le dispositif. op de inrichting geplaatst.
5.2.1.3° signalisation latérale : 5.2.1.3° zijdelingse signalisatie :
a) Lorsque la différence de niveau entre le chantier et l’endroit où les a) Wanneer het niveauverschil tussen het werk en de plaats waar de
piétons, les cyclistes et les conducteurs de cyclomoteurs à deux roues se voetgangers, de fietsers, en de bestuurders van tweewielige bromfiet-
trouvent, est de plus de 0,20 m, soit un dispositif suffisamment solide, sen zich bevinden meer dan 0,20 m bedraagt, wordt over de volledige
soit un filet de protection est placé sur toute la longueur. lengte hetzij een voldoende stevige inrichting, hetzij een beschermnet
aangebracht.
Si cette différence de niveau est inférieure à 0,20 m, il est fait usage Indien dit niveauverschil minder dan 0,20 m bedraagt, worden de
de cônes de trafic du type II de l’annexe 2 au présent arrêté. verkeerskegels van type II van bijlage 2 bij dit besluit gebruikt.
Ils sont espacés au maximum de 5 m. Zij worden ten hoogste op 5 m van elkaar geplaatst.
Ils ont une hauteur minimale de 0,40 m. Zij hebben een minimale hoogte van 0,40 m.
b) La signalisation latérale est éclairée de manière adéquate au moyen b) De zijdelingse signalisatie wordt op gepaste manier verlicht met
de lampes de couleur blanche ou jaunâtre. witte of geelachtige lampen.
c) Le signal F47 est placé à 25 m environ au-delà de la fin du chantier c) Het verkeersbord F47 wordt geplaatst op ongeveer 25 m voorbij
ou après le dernier dispositif de balisage. het einde van het werk of voorbij het laatste afbakeningsmiddel.
L’entrepreneur place à 30 m environ au-delà de la fin du chantier, un Ongeveer 30 m voorbij het werk plaatst de aannemer een bord
panneau indiquant en jaune sur fond noir le nom du responsable de la waarop in het geel, op een zwarte achtergrond, de naam staat van de
```

### gazette-1999-05-21-works-signalling-annexes p-b5181ad4f03523b5b29a6329 (cited by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

```text
signalisation et son numéro de téléphone. verantwoordelijke voor de signalisatie en diens telefoonnummer.
La hauteur des lettres et des chiffres apposés sur ce panneau est d’au De letters en cijfers op dit bord hebben een hoogte van ten minste
moins 0,06 m. 0,06 m.
5.2.2. Chantiers qui sont établis sur une distance de moins de 20 m 5.2.2. Werken die ingeplant zijn over een afstand van minder dan
environ : tout le chantier est balisé soit par un dispositif suffisamment ongeveer 20 m : het volledige werk wordt afgebakend hetzij door een
rigide, soit par un filet de protection, et éclairé de manière adéquate au voldoende stevige inrichting, hetzij door een beschermnet, en op
moyen de lampes de couleur blanche ou jaunâtre. gepaste manier verlicht met witte of geelachtige lampen.
5.3. Chantiers établis sur les accotements sur lesquels les piétons 5.3. Werken die uitgevoerd worden op de bermen die de voetgangers
doivent circuler à défaut de trottoirs. moeten volgen tengevolge van het ontbreken van trottoirs.
5.3.1° Le chantier est délimité soit par un dispositif de l’annexe 4 au 5.3.1° Het werk wordt afgebakend hetzij met een inrichting van
présent arrêté, soit par un des dispositifs du type II de l’annexe 2 au bijlage 4 bij dit besluit, hetzij met een van de middelen van type II van
présent arrêté, soit par un filet de protection. bijlage 2 bij dit besluit, hetzij met een beschermnet.
Le chantier est éclairé de manière adéquate au moyen de lampes de Het werk wordt op gepaste manier verlicht met witte of geelachtige
couleur blanche ou jaunâtre. lampen.
5.3.2° Un couloir d’au moins 1,00 m de largeur doit rester disponible 5.3.2° Er moet een gang van ten minste 1,00 m breed beschikbaar
pour les piétons. blijven voor de voetgangers.
```

### gazette-1999-05-21-works-signalling-annexes p-ac803139c422fc169e8111ba (context by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

```text
6.3. Sur les voies publiques où la vitesse maximale autorisée est égale 6.3. Op de openbare wegen waar de maximum toegelaten snelheid
ou inférieure à 50 km/h, la signalisation prévue à l’article 4 du présent gelijk is aan of lager dan 50 km/h, is de signalisatie voorzien in artikel 4
arrêté est applicable. van dit besluit van toepassing.
Toutefois : Evenwel :
- la signalisation latérale et la séparation de la circulation des piétons, - zijn de zijdelingse afbakening en de afbakening die het verkeer van
des cyclistes et des conducteurs de cyclomoteurs à deux roues de la de voetgangers, de fietsers en de bestuurders van tweewielige brom-
circulation des autres usagers et du chantier lui-même ne sont pas fietsen van het verkeer van de andere weggebruikers scheidt en van het
éclairées. werk zelf, niet verlicht.
- le dispositif de l’annexe 4 au présent arrêté peut être remplacé par - mag de inrichting van bijlage 4 bij dit besluit vervangen worden
un véhicule équipé conformément à l’article 7.1.1° du présent arrêté. Si door een voertuig dat uitgerust is overeenkomstig artikel 7.1.1° van dit
une partie au moins du chantier se trouve sur la chaussée, un signal D1, besluit. Indien minstens een gedeelte van het werk op de rijbaan ligt,
dont la flèche est inclinée à environ 45° vers le sol, est placé pour wordt bovendien een verkeersbord D1 waarvan de pijl onder een hoek
indiquer la direction obligatoire. van ongeveer 45° naar beneden is gericht, die de verplichte rijrichting
aangeeft, aangebracht.
6.4. Pour les chantiers qui sont implantés en dehors de la chaussée et 6.4. Voor de werken die ingeplant zijn buiten de rijbaan maar die een
qui constituent un danger pour les piétons, les cyclistes et les gevaar betekenen voor de voetgangers, de fietsers en de bestuurders
conducteurs de cyclomoteurs à deux roues, la signalisation prévue à van tweewielige bromfietsen is de signalisatie voorzien in artikel 5 van
l’article 5 du présent arrêté est applicable. Toutefois, l’éclairage n’est pas dit besluit van toepassing. Evenwel is geen verlichting vereist.
obligatoire.
6.5. Pendant le jour, lorsqu’il n’est plus possible de voir distincte- 6.5. Wanneer het tijdens de dag niet meer mogelijk is duidelijk te zien
```

### gazette-1999-05-21-works-signalling-annexes p-fe92a0dae3019b6b5e8f0765 (cited by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

```text
ment jusqu’à une distance d’environ 200 m les travaux sont arrêtés et la tot op een afstand van ongeveer 200 m wordt het werk gestaakt en het
circulation normale est rétablie. normale verkeer hersteld.
Si, pour des raisons fortuites, la circulation normale ne peut pas être Indien om een of andere reden het normaal verkeer niet kan worden
rétablie, la signalisation du chantier est maintenue et complétée, hersteld, blijft de signalisatie van het werk staan en worden de
s’agissant de la signalisation de guidage et latérale, par des feux signalisatie van de geleiding en de zijdelingse signalisatie aangevuld
jaune-orange clignotants. met oranjegele knipperlichten.
Le signal F47 et le panneau indiquant en jaune sur fond noir le nom Het verkeersbord F47 en het bord waarop in het geel, op een zwarte
du responsable de la signalisation et son numéro de téléphone, sont achtergrond, de naam staat van de verantwoordelijke voor de signali-
placés conformément aux dispositions qui sont applicables pour satie en diens telefoonnummer, worden geplaatst overeenkomstig de
chaque catégorie de chantier. voorschriften voor elke categorie van werken.
```

### gazette-1999-05-21-works-signalling-annexes p-c545f8a5c2e7f2eaa0c373cb (context by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

```text
Art. 7. Chantiers de 6ème catégorie. Art. 7. Werken van 6e categorie.
7.1. Chantiers réalisés totalement ou en partie sur la chaussée et/ou 7.1. Werken uitgevoerd geheel of gedeeltelijk op de rijbaan en/of op
sur la piste cyclable et à moins de 0,50 m du bord de celle-ci. het fietspad en op minder dan 0,50 m van de rand ervan.
7.1.1° sur les voies publiques où la vitesse maximale autorisée est 7.1.1° op openbare wegen waarop de maximum toegelaten snelheid
inférieure ou égale à 50 km à l’heure : lager is dan of gelijk aan 50 km per uur :
Le véhicule utilisé pour les chantiers est, sur les parties avant et Het voertuig gebruikt bij de werken is op de voor- en achterkant
arrière, pourvu de bandes alternées de couleur rouge et blanche de voorzien van afwisselend rode en witte strepen van ten minste 0,10 m
0,10 m de largeur au minimum et inclinées d’environ 45° par rapport à breed, die met de verticale as van het voertuig een hoek van ongeveer
la verticale du véhicule. 45° vormen.
Si la structure de ce véhicule ne permet pas d’avoir une surface d’au Indien de structuur van dit voertuig niet toelaat een oppervlakte van
moins 1,00 m2 divisée en bandes ou si la hauteur de ces bandes est ten minste 1,00 m2 van strepen te voorzien, of indien deze strepen
inférieure à 0,50 m, un panneau d’au moins 0,50 m de hauteur et d’une minder dan 0,50 m hoog zijn, wordt een bord voorzien van dezelfde
largeur approximativement égale à celle du véhicule, revêtu des mêmes afwisselende strepen, met een hoogte van ten minste 0,50 m en een
bandes alternées, est fixé au véhicule. breedte die ongeveer gelijk is aan die van het voertuig, aan dat voertuig
vastgemaakt.
MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD 17821
Ce véhicule est également équipé : Dit voertuig is eveneens uitgerust met :
- d’au moins deux feux jaune-orange clignotants, placés au-dessus du - ten minste twee oranjegele knipperlichten bovenop het voertuig
véhicule. aangebracht.
Ces feux peuvent clignoter indépendamment, simultanément ou en Deze lichten mogen onafhankelijk, gelijktijdig of opeenvolgend
```

### gazette-1999-05-21-works-signalling-annexes p-2e0535d7bea36be3f5554f05 (context by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

```text
piétons et les conducteurs de bicyclettes et de cyclomoteurs à deux geplaatst is dat de voetgangers, de fietsers en de bestuurders van
roues à circuler sur la chaussée. tweewielige bromfietsen genoodzaakt zijn de rijbaan te volgen.
8.5. Une inscription ou un panneau indiquant en jaune sur fond noir 8.5. Een opschrift of een bord waarop in het geel, op een zwarte
le nom du responsable de la signalisation et son numéro de téléphone achtergrond, de naam staat van de verantwoordelijke voor de signali-
est apposé sur une des parois latérales du conteneur. satie en diens telefoonnummer, wordt aangebracht op één van de
zijkanten van de container.
8.6. Les dispositions des articles 8.1. à 8.3. ne sont pas applicables aux 8.6. De bepalingen van de artikelen 8.1. tot 8.3. zijn niet van
conteneurs placés sur des aires de stationnement qui ne sont pas situées toepassing op de containers die op een parking geplaatst zijn die niet
le long de la chaussée et sur des emplacements lorsqu’ils ne gênent pas aan de rijbaan grenst en op de plaatsen waar ze het verkeer noch van
la circulation des conducteurs ni des piétons. de bestuurders noch van de voetgangers hinderen.
```

### gazette-1999-05-21-works-signalling-annexes p-21b74f3016156e42ccc442db (cited by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

```text
Art. 9. Dispositions particulières. Art. 9. Bijzondere bepalingen.
9.1. Nonobstant les dispositions de l’article 2.1.1.1° f), les signaux 9.1. Onverminderd de bepalingen van artikel 2.1.1.1° f), mogen de
peuvent être répétés à gauche. verkeersborden links herhaald worden.
9.2. Sur les chantiers de grande étendue, le panneau indiquant en 9.2. Op de werken met een grote uitgestrektheid mag het bord
jaune sur fond noir le nom du responsable de la signalisation et son waarop in het geel, op een zwarte achtergrond, de naam staat van de
numéro de téléphone peut être répété le long du chantier même. verantwoordelijke voor de signalisatie en diens telefoonnummer,
langsheen het werk herhaald worden.
CHAPITRE II. — Obstacles HOOFDSTUK II. — Verkeersbelemmeringen
```

### gazette-1999-05-21-works-signalling-annexes p-e439fe66e9b0c0a79eeda02c (context by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

```text
Art. 10. Sans préjudice des dispositions des articles 51 et 78.2. du Art. 10. Onverminderd de bepalingen van de artikelen 51 en 78.2
règlement général sur la police de la circulation routière, les mesures les van het algemeen reglement op de politie van het wegverkeer, moeten
plus appropriées doivent être prises pour garantir la sécurité de la ter verzekering van de verkeersveiligheid de best geschikte maatrege-
circulation. len genomen worden.
De plus, entre la tombée et le lever du jour ainsi qu’en toute Tussen het vallen van de avond en het aanbreken van de dag en in
circonstance où il n’est plus possible de voir distinctement jusqu’à une alle omstandigheden wanneer het niet meer mogelijk is duidelijk te
distance d’environ 200 m, les obstacles sont signalés par des feux zien tot op een afstand van ongeveer 200 m, worden de verkeersbe-
d’intensité lumineuse suffisante. lemmeringen bovendien gesignaleerd door lichten met een voldoende
lichtsterkte.
CHAPITRE III. — Disposition finale HOOFDSTUK III. — Slotbepaling
```

### gazette-1999-05-21-works-signalling-annexes p-abafdf72cefc4c0239451b28 (context by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

```text
Art. 6. Chantiers de 5ème catégorie. Art. 6. Werken van 5e categorie.
6.1. Sur les autoroutes et sur les autres voies publiques où la vitesse 6.1. Op de autosnelwegen en op andere openbare wegen waar de
maximale autorisée est supérieure à 90 km/h. maximum toegelaten snelheid hoger is dan 90 km/h.
6.1.1. Chantiers gênant fortement la circulation. 6.1.1. Werken die het verkeer sterk hinderen.
La signalisation prévue aux articles 2.1.1. et 2.1.2. du présent arrêté De signalisatie voorzien in de artikelen 2.1.1. en 2.1.2. van dit besluit
est applicable. zijn van toepassing.
Toutefois : Evenwel :
1° pour la signalisation à distance : 1° voor de signalisatie op afstand :
- le guidage est réalisé par un des dispositifs du type II de l’annexe 2 - wordt de geleiding aangebracht door een van de middelen van type
au présent arrêté. Ils sont placés à une distance maximale de 10 m. Les II van bijlage 2 bij dit besluit. Zij worden op ten hoogste 10 m van elkaar
signaux D1 et un éclairage ne sont pas nécessaires. geplaatst. De verkeersborden D1 en een verlichting zijn niet noodza-
kelijk.
- sur les autoroutes, les signaux du modèle F79 à F85 sont placés à - worden op de autosnelwegen de verkeersborden van het model F79
1.500 m et répétés à 750 m. Ces signaux peuvent être incorporés dans le tot F85 geplaatst op 1.500 m en herhaald op 750 m. Deze borden mogen
dispositif du type I de l’annexe 3 au présent arrêté. Ils ne doivent pas opgenomen worden in de inrichting van type I van bijlage 3 tot dit
être répétés à gauche de la chaussée. besluit. Zij moeten niet herhaald worden aan de linkerkant van de
rijbaan.
- sur les autoroutes, le signal C43 qui limite la vitesse à 70 km/h est - wordt op de autosnelwegen het verkeersbord C43 dat de snelheid
placé à 250 m. Il ne doit pas être répété. beperkt tot 70 km/h geplaatst op 250 m. Het moet niet herhaald
worden.
```

### road-works-signalling-ministerial-decree-1999 p-453252e6a5562c611f3f53e4 (context by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

```text
Art. 12. Voor de toelatingen, overeenkomstig artikel 78.1.1. van het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer, afgegeven voor de datum van de inwerkingtreding van dit besluit, mag de signalisatie voor de werken geplaatst worden zoals bepaald in het ministerieel besluit van 25 maart 1977 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg, met uitzondering voor de werken van de 1ste categorie.
HOOFDSTUK V. - Inwerkingtreding.
```

### road-works-signalling-ministerial-decree-1999 p-a5189d61b69a91c56a96fb0a (cited by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

```text
Art. 13. Dit besluit treedt in werking de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad, met uitzondering van de artikelen 3 tot en met 7, die in werking treden de eerste dag van de vijfde maand na die waarin zij zijn bekendgemaakt in het Belgisch Staatsblad.
BIJLAGEN.
Art. N1. Bijlage 1. Onderborden.
(Bijlage niet opgenomen om technische redenen, zie B.St. 21-05-1999, p. 17823).
Art. N2. Bijlage 2. Bakens voor de signalisatie op afstand, voor de zijdelingse signalisatie en op de fysische afscheiding.
(Bijlage niet opgenomen om technische redenen, zie B.St. 21-05-1999, p. 17824-17827).
Art. N3. Bijlage 3. Boorden voor de signalisatie op afstand.
(Bijlage niet opgenomen om technische redenen, zie B.St. 21-05-1999, p. 17828-17829).
Art. N4. Bijlage 4. Hekken voor signalisatie van werf.
(Bijlage niet opgenomen om technische redenen, zie B.St. 21-05-1999, p. 17830).
```

### road-works-signalling-ministerial-decree-1999 p-d0d4966b031a62883b1dc4cb (context by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

```text
Handtekening
Brussel, 7 mei 1999.
De Minister van Binnenlandse Zaken,
L. VAN DEN BOSSCHE
De Staatssecretaris voor Veiligheid,
J. PEETERS
```

### road-works-signalling-ministerial-decree-1999 p-014272819fa285710ce01f69 (context by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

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
Dossiernummer : 1999050748
Naar boven
Naar boven
```

### road-works-signalling-ministerial-decree-1999 p-63e386793d173c824a48ba9a (cited by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

```text
Titel
1999014134
7 MEI 1999. - Ministerieel besluit betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg (NOTA : opgeheven voor het Waalse Gewest bij BWG 2020-12-16/26, art. 72, 002; Inwerkingtreding : 01-03-2021) (NOTA : Raadpleging van vroegere versies vanaf 21-05-1999 en tekstbijwerking tot 11-02-2021)
Bron: Verkeerswezen
Publicatie: 21 mei 1999
Nummer: 1999014134
bladzijde: 17808
Dossiernummer: 1999-05-07/48
Inwerkingtreding : 1 juli 1999
Deze tekst wijzigt de volgende tekst:
1977032512
1 gearchiveerde versie
1 uitvoeringbesluit
```

### road-works-signalling-ministerial-decree-1999 p-892c0176aadac9ec6fd7e0b9 (context by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

```text
Inhoudstafel
HOOFDSTUK I. - Signaleren van werken.
```

### road-works-signalling-ministerial-decree-1999 p-9f237179dc126ea341abd553 (context by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

```text
Tekst
HOOFDSTUK I. - Signaleren van werken.
```

### road-works-signalling-ministerial-decree-1999 p-e4a64397e1703f69fb0c56e1 (cited by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

```text
Artikel 1. Algemene bepalingen.
1.1. De signalisatie van de werken moet aangebracht worden met de meeste zorg en moet tijdens de volledige duur van de werken zuiver en instandgehouden worden zodanig dat zij voor de weggebruikers identificeerbaar blijft.
1.2.1. Ter verzekering van de veiligheid van het verkeer mag de toelating, voorzien in artikel 78.1.1. van het algemeen reglement op de politie van het wegverkeer, naast de door dit besluit opgelegde maatregelen, aanvullende verkeerstekens voorzien.
De toelating moet zich op het werk bevinden en vertoond worden op elk verzoek van de bevoegde overheid.
1.2.2. Het werk mag slechts beginnen wanneer de signalisatie aangebracht is.
1.3.1. Al de verkeersborden moeten van het retroflecterend type of van het type met eigen verlichting zijn.
De afwisselende witte en rode strepen bedoeld in de artikelen 7.1.1° en 8.1. en in de bijlagen bij dit besluit, moeten retroflecterend zijn.
1.3.2. De bepalingen betreffende de afmetingen en de plaatsing van de verkeerstekens en van de onderborden, voorzien in het ministerieel besluit van 11 oktober 1976, waarbij de minimumafmetingen en de bijzondere plaatsingsvoorwaarden van de verkeerstekens worden bepaald, zijn van toepassing.
1.4. Wanneer een verlichtingstoestel voorzien is, werkt het tussen het vallen van de avond en het aanbreken van de dag en in alle omstandigheden wanneer het niet meer mogelijk is duidelijk te zien tot op een afstand van ongeveer 200 m.
Bij helder weer moet de verlichting de signalisatie zichtbaar maken op ten minste 150 m.
Wanneer een verlichting is voorzien om het werk of om een hindernis te signaleren of af te bakenen, mogen de witte of geelachtige lampen vervangen worden door oranjegele knipperlichten. De lichten mogen onafhankelijk, gelijktijdig of opeenvolgend knipperen.
1.5.1. De verkeerstekens worden overeenkomstig de bepalingen van artikel 78.1.2. van het algemeen reglement op de politie van het wegverkeer, weggenomen zodra het werk beëindigd is. Dit geldt eveneens voor het signalisatiemateriaal en voor de borden waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer.
1.5.2. Buiten de werkuren, ondermeer 's avonds evenals gedurende de weekends en telkens als het werk voor een bepaalde tijd onderbroken wordt, worden de verkeersborden die er alsdan niet meer nodig zijn, afdoende bedekt of weggenomen.
1.6. Indien aan het begin van het werk een hek geplaatst wordt, beslaat het een breedte die minstens gelijk is aan deze welke nodig is om het werk in alle veiligheid te kunnen uitvoeren.
1.7. Wanneer de inplanting van een werk een omlegging van het verkeer meebrengt, wordt een volledige reisweg van deze omlegging gesignaleerd.
Indien het begin van de omlegging niet samenvalt met dat van het werk, moet de signalisatie geplaatst worden op de plaats waar deze omlegging aanvangt.
1.8. Behoudens in uitzonderlijke gevallen mogen de verkeersborden C43 geen andere snelheidsbeperkingen aanduiden dan die welke door dit besluit voorzien zijn.
1.9. In beginsel wordt de signalisatie op afstand slechts aangebracht op de openbare weg waar het werk uitgevoerd wordt.
Wanneer de plaatsgesteldheid het rechtvaardigt, mag zij eveneens op andere openbare wegen aangebracht worden.
1.10. Inrichtingen bestemd om botsingen te absorberen, al dan niet op een voertuig bevestigd, mogen gebruikt worden.
```

### road-works-signalling-ministerial-decree-1999 p-4bcddb812225bb75c0e92373 (context by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

```text
1.11. Wanneer op een openbare weg verschillende snelheidsbeperkingen opgelegd zijn, wordt met de maximum hoogste toegelaten snelheid rekening gehouden om de categorie van het werk vast te stellen.
De werken worden in zes categorieën gerangschikt.
Behoren :
- tot de 1e categorie, de werken ingeplant op autosnelwegen en op openbare wegen waar de maximum toegelaten snelheid hoger is dan 90 km/h;
- tot de 2e categorie, de werken ingeplant op openbare wegen waar de maximum toegelaten snelheid hoger is dan 50 km/h en lager dan of gelijk aan 90 km/h;
- tot de 3e categorie, de werken ingeplant op openbare wegen waar de maximum toegelaten snelheid lager is dan of gelijk aan 50 km/h;
- tot de 4e categorie, de werken die ingeplant zijn buiten de rijbaan maar die een gevaar betekenen voor de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen;
- tot de 5e categorie, de werken die uitgevoerd worden tussen het aanbreken van de dag en het vallen van de avond en wanneer het mogelijk is duidelijk te zien tot op een afstand van ongeveer 200 m;
- tot de 6e categorie, de mobiele werken die vanwege hun relatief lage verplaatsingssnelheid of vanwege hun veelvuldig stilstaan voor het uitvoeren van werken slechts kortstondig het verkeer hinderen.
```

### road-works-signalling-ministerial-decree-1999 p-60f4bf01e0b014bb43515700 (cited by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

```text
Art. 5. Werken van 4e categorie.
5.1. De ligging van het werk noodzaakt de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen om het trottoir of fietspad te verlaten, zonder op de rijbaan te komen.
5.1.1° signalisatie op afstand :
een verkeersbord A31 aangevuld met een onderbord van type I van bijlage 1 bij dit besluit, wordt geplaatst op 50 m vóór het begin van het werk.
5.1.2° signalisatie ter plaatse aan het begin van het werk :
een inrichting van bijlage 4 bij dit besluit moet aan het begin van het werk geplaatst worden. Er moet ten minste één oranjegeel knipperlicht op de inrichting geplaatst worden.
5.1.3° zijdelingse signalisatie :
a) Langsheen het werk wordt een gang aangebracht van :
- ten minste 1,50 m wanneer slechts één van de categorieën van weggebruikers er moet gebruik van maken;
- ten minste 2 m wanneer zowel voetgangers, fietsers als bestuurders van tweewielige bromfietsen er samen moeten gebruik van maken. Wanneer in uitzonderlijke omstandigheden de plaatsgesteldheid dit niet toelaat, mag de breedte van de gang teruggebracht worden tot 1 m.
b) De zijdelingse afbakening die het verkeer van de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen van dat van de andere weggebruikers scheidt, wordt aangebracht door een van de middelen van type II van bijlage 2 bij dit besluit en op gepaste manier verlicht.
Wanneer verkeerskegels worden gebruikt, hebben zij een minimale hoogte van 0,40 m.
c) Wanneer het niveauverschil tussen het werk en de plaats waar de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen zich bevinden meer dan 0,20 m bedraagt, wordt over de volledige lengte hetzij een voldoende stevige inrichting, hetzij een beschermnet aangebracht.
Indien dit niveauverschil minder dan 0,20 m bedraagt, worden de verkeerskegels van type II van bijlage 2 bij dit besluit gebruikt.
Zij worden ten hoogste op 5 m van elkaar geplaatst.
Zij hebben een minimale hoogte van 0,40 m.
d) De zijdelingse signalisatie wordt op gepaste manier verlicht met witte of gele lampen.
5.1.4° Signalisatie van het einde van het werk :
a) Het verkeersbord F47 wordt geplaatst op ongeveer 25 m voorbij het einde van het werk of voorbij het laatste afbakeningsmiddel.
b) Ongeveer 30 m voorbij het werk plaatst de aannemer een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer.
```

### road-works-signalling-ministerial-decree-1999 p-a6c26dea559ef1f11c046861 (cited by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

```text
De letters en cijfers op dit bord hebben een hoogte van ten minste 0,06 m.
5.2. De ligging van het werk noodzaakt de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen niet om het trottoir of het fietspad te verlaten :
De hierna vermelde signalisatie mag slechts geplaatst worden voorzover de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen over een gang beschikken van ten minste 1,00 m breed.
Is dit niet het geval, dan wordt het werk gesignaleerd overeenkomstig artikel 5.1. van dit besluit.
5.2.1. Werken die ingeplant zijn over een afstand van meer dan ongeveer 20 m.
5.2.1.1° signalisatie op afstand :
het verkeersbord A31 aangevuld met een onderbord van type I van bijlage 1 bij dit besluit, wordt geplaatst op ongeveer 50 m.
5.2.1.2° signalisatie ter plaatse aan het begin van het werk :
een inrichting van bijlage 4 bij dit besluit wordt geplaatst over gans de breedte van het werk. Er wordt minstens één oranjegeel knipperlicht op de inrichting geplaatst.
5.2.1.3° zijdelingse signalisatie :
a) Wanneer het niveauverschil tussen het werk en de plaats waar de voetgangers, de fietsers, en de bestuurders van tweewielige bromfietsen zich bevinden meer dan 0,20 m bedraagt, wordt over de volledige lengte hetzij een voldoende stevige inrichting, hetzij een beschermnet aangebracht.
Indien dit niveauverschil minder dan 0,20 m bedraagt, worden de verkeerskegels van type II van bijlage 2 bij dit besluit gebruikt.
Zij worden ten hoogste op 5 m van elkaar geplaatst.
Zij hebben een minimale hoogte van 0,40 m.
b) De zijdelingse signalisatie wordt op gepaste manier verlicht met witte of geelachtige lampen.
c) Het verkeersbord F47 wordt geplaatst op ongeveer 25 m voorbij het einde van het werk of voorbij het laatste afbakeningsmiddel.
Ongeveer 30 m voorbij het werk plaatst de aannemer een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer.
De letters en cijfers op dit bord hebben een hoogte van ten minste 0,06 m.
5.2.2. Werken die ingeplant zijn over een afstand van minder dan ongeveer 20 m : het volledige werk wordt afgebakend hetzij door een voldoende stevige inrichting, hetzij door een beschermnet, en op gepaste manier verlicht met witte of geelachtige lampen.
5.3. Werken die uitgevoerd worden op de bermen die de voetgangers moeten volgen tengevolge van het ontbreken van trottoirs.
```

### road-works-signalling-ministerial-decree-1999 p-b3b245ed458a04f704990fc2 (context by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

```text
5.3.1° Het werk wordt afgebakend hetzij met een inrichting van bijlage 4 bij dit besluit, hetzij met een van de middelen van type II van bijlage 2 bij dit besluit, hetzij met een beschermnet.
Het werk wordt op gepaste manier verlicht met witte of geelachtige lampen.
5.3.2° Er moet een gang van ten minste 1,00 m breed beschikbaar blijven voor de voetgangers.
```

### road-works-signalling-ministerial-decree-1999 p-395ec86b3b08b527bf0b65e8 (context by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

```text
Wanneer verkeerskegels worden gebruikt, hebben zij een hoogte van ten minste 0,40 m.
Deze afbakeningsmiddelen zijn ten hoogste 30 m van elkaar verwijderd; zij zijn voorzien van een verlichting met witte of geelachtige lampen.
b) Indien de inplanting van het werk de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen noodzaakt om het trottoir of het fietspad te verlaten en de rijbaan te volgen, wordt een gang aangebracht langsheen het volledige werk van :
- ten minste 1,50 m wanneer slechts één van de categorieën van weggebruikers er moet gebruik van maken;
- ten minste 2 m wanneer zowel voetgangers, fietsers als bestuurders van tweewielige bromfietsen er samen moeten gebruik van maken. Wanneer in uitzonderlijke omstandigheden de plaatsgesteldheid dit niet toelaat, mag de breedte van de gang teruggebracht worden tot 1 m.
In dit geval wordt :
- de afbakening die het verkeer van de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen scheidt van dat van de andere weggebruikers, aangebracht en verlicht, overeenkomstig de bepalingen van a) hierboven;
- de afbakening die het verkeer van de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen scheidt van het werk zelf, aangebracht over de volledige lengte, hetzij door een voldoende stevige inrichting, hetzij door een beschermnet, en op gepaste manier verlicht.
4.2.4° Signalisatie van het einde van het werk :
a) Het verkeersbord F47 en de verkeersborden die het einde van een verbod aanduiden, worden geplaatst op ten hoogste 25 m voorbij het einde van het werk of voorbij het laatste afbakeningsmiddel.
b) Op ten hoogste 30 m voorbij het werk plaatst de aannemer een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer.
De letters en cijfers op dit bord hebben een hoogte van ten minste 0,06 m.
```

### road-works-signalling-ministerial-decree-1999 p-bfd8f4a98f237b4cfc1906c1 (cited by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

```text
Art. 6. Werken van 5e categorie.
6.1. Op de autosnelwegen en op andere openbare wegen waar de maximum toegelaten snelheid hoger is dan 90 km/h.
6.1.1. Werken die het verkeer sterk hinderen.
De signalisatie voorzien in de artikelen 2.1.1. en 2.1.2. van dit besluit zijn van toepassing.
Evenwel :
1° voor de signalisatie op afstand :
- wordt de geleiding aangebracht door een van de middelen van type II van bijlage 2 bij dit besluit. Zij worden op ten hoogste 10 m van elkaar geplaatst. De verkeersborden D1 en een verlichting zijn niet noodzakelijk.
- worden op de autosnelwegen de verkeersborden van het model F79 tot F85 geplaatst op 1.500 m en herhaald op 750 m. Deze borden mogen opgenomen worden in de inrichting van type I van bijlage 3 tot dit besluit. Zij moeten niet herhaald worden aan de linkerkant van de rijbaan.
- wordt op de autosnelwegen het verkeersbord C43 dat de snelheid beperkt tot 70 km/h geplaatst op 250 m. Het moet niet herhaald worden.
2° is voor de zijdelingse signalisatie een verlichting niet noodzakelijk.
6.1.2. Werken die het verkeer weinig hinderen.
De signalisatie voorzien in artikel 2.2. van dit besluit is van toepassing.
Evenwel moeten de geleiding op afstand, de zijdelingse afbakening en de afbakening die het verkeer van de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen van dat van de andere weggebruikers scheidt en van het werk zelf, niet verlicht zijn.
6.2. Op de openbare wegen waar de maximum toegelaten snelheid hoger is dan 50 km/h en lager dan of gelijk aan 90 km/h, is de signalisatie voorzien in artikel 3 van dit besluit van toepassing.
Evenwel :
- de zijdelingse afbakening en de afbakening die het verkeer van de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen van het verkeer van de andere weggebruikers scheidt en van het werk zelf, moeten niet verlicht zijn.
- wanneer aan het begin van werk, een inrichting van type II van bijlage 3 bij dit besluit is geplaatst, moeten geen verkeersborden van het model F79 tot F85 en geen zijdelingse afbakening geplaatst zijn.
6.3. Op de openbare wegen waar de maximum toegelaten snelheid gelijk is aan of lager dan 50 km/h, is de signalisatie voorzien in artikel 4 van dit besluit van toepassing.
Evenwel :
- zijn de zijdelingse afbakening en de afbakening die het verkeer van de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen van het verkeer van de andere weggebruikers scheidt en van het werk zelf, niet verlicht.
```

### road-works-signalling-ministerial-decree-1999 p-8920ea556138f9cdc68bea61 (cited by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

```text
- mag de inrichting van bijlage 4 bij dit besluit vervangen worden door een voertuig dat uitgerust is overeenkomstig artikel 7.1.1° van dit besluit. Indien minstens een gedeelte van het werk op de rijbaan ligt, wordt bovendien een verkeersbord D1 waarvan de pijl onder een hoek van ongeveer 45° naar beneden is gericht, die de verplichte rijrichting aangeeft, aangebracht.
6.4. Voor de werken die ingeplant zijn buiten de rijbaan maar die een gevaar betekenen voor de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen is de signalisatie voorzien in artikel 5 van dit besluit van toepassing. Evenwel is geen verlichting vereist.
6.5. Wanneer het tijdens de dag niet meer mogelijk is duidelijk te zien tot op een afstand van ongeveer 200 m wordt het werk gestaakt en het normale verkeer hersteld.
Indien om een of andere reden het normaal verkeer niet kan worden hersteld, blijft de signalisatie van het werk staan en worden de signalisatie van de geleiding en de zijdelingse signalisatie aangevuld met oranjegele knipperlichten.
Het verkeersbord F47 en het bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer, worden geplaatst overeenkomstig de voorschriften voor elke categorie van werken.
```

### road-works-signalling-ministerial-decree-1999 p-8bb67c271bc860135daf8eca (cited by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

```text
Art. 7. Werken van 6e categorie.
7.1. Werken uitgevoerd geheel of gedeeltelijk op de rijbaan en/of op het fietspad en op minder dan 0,50 m van de rand ervan.
7.1.1° op openbare wegen waarop de maximum toegelaten snelheid lager is dan of gelijk aan 50 km per uur :
Het voertuig gebruikt bij de werken is op de voor- en achterkant voorzien van afwisselend rode en witte strepen van ten minste 0,10 m breed, die met de verticale as van het voertuig een hoek van ongeveer 45° vormen.
Indien de structuur van dit voertuig niet toelaat een oppervlakte van ten minste 1,00 m2 van strepen te voorzien, of indien deze strepen minder dan 0,50 m hoog zijn, wordt een bord voorzien van dezelfde afwisselende strepen, met een hoogte van ten minste 0,50 m en een breedte die ongeveer gelijk is aan die van het voertuig, aan dat voertuig vastgemaakt.
Dit voertuig is eveneens uitgerust met :
- ten minste twee oranjegele knipperlichten bovenop het voertuig aangebracht.
Deze lichten mogen onafhankelijk, gelijktijdig of opeenvolgend knipperen;
- een verkeersbord A31 gericht naar het betrokken verkeer; de zijde van dit verkeersbord mag niet minder zijn dan 0,70 m en zijn onderrand mag zich, in de mate van het mogelijke, niet op minder dan 1,50 m boven de grond bevinden.
7.1.2° Indien de maximum toegelaten snelheid hoger is dan 50 km/h en lager dan of gelijk aan 90 km/h, wordt bovendien een verkeersbord D1 waarvan de pijl onder een hoek van ongeveer 45° naar beneden gericht is, die de verplichte rijrichting aangeeft, aangebracht. Indien het verkeer aan de ene en de andere kant van het voertuig toegelaten is, wordt een verkeersbord F21 aangebracht op het midden van het voertuig. Deze verkeersborden worden gericht naar het betrokken verkeer en in de mate van het mogelijke aangebracht op een hoogte van ten minste 1,50 m. Het verkeersbord D1 heeft een diameter van ten minste 0,70 m. Het verkeersbord F21 meet ten minste 0,60 m x 0,40 m.
7.1.3° Indien de maximum toegelaten snelheid hoger is dan 90 km per uur wordt het voertuig uitgerust met de inrichting van type II van bijlage 3 bij dit besluit.
Dit voertuig wordt op ongeveer 500 m aangekondigd door een voorsignalisatievoertuig waarop de inrichting van type I van bijlage 3 bij dit besluit is aangebracht en waarop het verkeersbord A31 en eventueel het verkeersbord F79 zijn aangebracht.
7.2. Het voertuig dat gebruikt wordt voor werken uitgevoerd buiten de rijbaan en/of het fietspad op ten minste 0,50 m van de rand ervan, is uitgerust zoals voorzien in artikel 7.1.1°.
7.3. Indien het bij de werken gebruikte voertuig niet kan voorzien worden van de hierboven voorziene uitrusting, wordt het vergezeld door een veiligheidsvoertuig dat deze uitrusting voert.
7.4. De voertuigen die gebruikt worden voor het berijdbaar houden van de wegen in de winter worden minstens uitgerust met twee oranjegele knipperlichten bovenop het voertuig.
7.5. De voertuigen voor het onderhoud van de wegen, wanneer de afmetingen en de structuur ervan het onmogelijk maken om de signalisatie vereist bij dit artikel aan te brengen, worden minstens uitgerust met twee oranjegele knipperlichten bovenop het voertuig en het verkeersbord A31.
Het verkeersbord A31 heeft in dit geval een zijde van ten minste 0,40 m.
```

### road-works-signalling-ministerial-decree-1999 p-88f1ea93476c2b7c054a6eb5 (context by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

```text
Art. 8. Signalisatie van containers.
8.1. De containers die worden geplaatst op de openbare weg moeten op de voor- en achterkanten voorzien zijn van afwisselende rode en witte strepen van ten minste 0,10 m breed die met de verticale as van de container een hoek van ongeveer 45° vormen.
Indien de container niet over een oppervlakte beschikt van ten minste 1,00 m2 waarop zulke strepen kunnen worden aangebracht of indien die strepen minder dan 0,50 m hoog zijn, wordt een bord voorzien van dezelfde strepen, met een hoogte van ten minste 0,50 m en een breedte die ongeveer gelijk is aan die van de container, aan deze container vastgemaakt.
8.2. Een verkeersbord D1 met een diameter van ten minste 0,70 m, waarvan de pijl onder een hoek van ongeveer 45° naar beneden gericht is, wordt aangebracht aan de kant waar het verkeer toegelaten is.
Een oranjegeel knipperlicht wordt boven het verkeersbord D1 aangebracht.
8.3. De container wordt zodanig geplaatst dat het verkeer slechts aan één zijde mogelijk is.
8.4. Artikel 4.2., 3°, b), is van toepassing wanneer de container zo geplaatst is dat de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen genoodzaakt zijn de rijbaan te volgen.
8.5. Een opschrift of een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer, wordt aangebracht op één van de zijkanten van de container.
8.6. De bepalingen van de artikelen 8.1. tot 8.3. zijn niet van toepassing op de containers die op een parking geplaatst zijn die niet aan de rijbaan grenst en op de plaatsen waar ze het verkeer noch van de bestuurders noch van de voetgangers hinderen.
```

### flemish-vlarema-2012 p-36539ae2a64e6dea133a33de (context by lk-51b9487c-8e51-45df-8d3a-f8450e1b2de2, lk-5c93db48-5fe4-40b6-ba36-38dc661e3d55)

```text
De producenten van EEA bepalen in overleg met de distributeur van EEA, de inzamelaar, de afvalstoffenhandelaar of -makelaar, de verwerker, het hergebruikcentrum en de kennisgever, vermeld in verordening (EU) 2024/1157, de modaliteiten voor het verstrekken van de informatie, vermeld in artikel 3.4.4.12. en 5.2.5.4.
De modaliteiten houden rekening met de confidentialiteit van de informatie en omvatten ook de mogelijkheid van toegang tot het systeem voor de toezichthouders en de onafhankelijke keuringsinstelling, geaccrediteerd overeenkomstig ISO 17020 in het kader van de validatie van die gegevens.
```

### flemish-vlarema-2012 p-bc6957d7fe149e803d4f172f (cited by lk-51b9487c-8e51-45df-8d3a-f8450e1b2de2, lk-5c93db48-5fe4-40b6-ba36-38dc661e3d55, lk-d64b050a-80c8-47d3-8c44-27be80ee3059)

```text
Voor de volgende afvalstoffen zijn de verwerkingshandelingen "D1 - storten op of in de bodem" en "D5 - verwijderen op speciaal ingerichte locaties", alsook de afvoer voor het toepassen van de verwijderingshandeling "D1 - storten op of in de bodem" en "D5 - verwijderen op speciaal ingerichte locaties", verboden:
1° afvalstoffen waarvoor conform artikel 4.5.2 van dit besluit een verbrandingsverbod geldt;
2° oude en vervallen geneesmiddelen;
3° andere brandbare afvalstoffen zoals wordt verstaan onder artikel 46, § 1, van het Materialendecreet.
In afwijking van het eerste lid vallen brandbare recyclageresidu's waarvoor conform artikel 46, § 2, van het Materialendecreet een verlaagde heffing geldt voor het storten ervan en recyclageresidu's van fysicochemische grondreiniging conform artikel 46, § 1, 6° tot en met 8°, niet onder het stortverbod.
In afwijking van het eerste lid kan er volgens de procedure, vermeld in artikel 4.5.3, een afwijking worden voorzien voor specifieke afvalstoffen waarvoor wordt aangetoond dat storten het beste milieuresultaat oplevert conform artikel 4 van het Materialendecreet.
```

### flemish-vlarema-2012 p-25671b7be07839f285fc56ea (cited by lk-51b9487c-8e51-45df-8d3a-f8450e1b2de2, lk-5c93db48-5fe4-40b6-ba36-38dc661e3d55, lk-d64b050a-80c8-47d3-8c44-27be80ee3059)

```text
§ 1. Onverminderd artikel 6.11.1 van titel II van het VLAREM, zijn voor de volgende afvalstoffen de verwerkingshandelingen "R1 - hoofdgebruik als brandstof of als ander middel voor energieopwekking" en "D10 - verbranding op het land", alsook de afvoer voor het toepassen van de verwerkingshandelingen "R1 - hoofdgebruik als brandstof of als ander middel voor energieopwekking" en "D10 - verbranding op het land", verboden:
1° afvalstoffen die ter voorbereiding voor hergebruik of voor de recyclage ervan afzonderlijk zijn ingezameld;
2° afvalstoffen die door hun aard of hun hoeveelheid of hun homogeniteit overeenkomstig de meest geschikte en beschikbare technieken in aanmerking komen voor hergebruik of recyclage, al dan niet na voorbehandeling of verdere uitsortering;
3° huishoudelijk restafval dat niet conform artikel 4.3.1 of artikel 5.1.4 werd ingezameld, met uitzondering van huishoudelijk afval dat nog bioafval bevat en waarvoor door de OVAM uitstel is verleend uiterlijk tot 1 januari 2026;
4° bedrijfsrestafval dat niet conform afdeling 5.5 is beheerd;
5° grofvuil dat nog niet werd gesorteerd met als doel de recycleerbare materialen te valoriseren;
6° gemengd bouw- en sloopafval dat niet conform onderafdeling 5.2.16 is beheerd.
```

### flemish-vlarema-2012 p-18ef7cddafbb3ac9a60fa488 (context by lk-51b9487c-8e51-45df-8d3a-f8450e1b2de2, lk-d64b050a-80c8-47d3-8c44-27be80ee3059)

```text
De minister kan de erkenning, vermeld in artikel 4.3.6, op elk moment opheffen in de volgende gevallen:
1° als de houder van de erkenning de taken waarmee hij is belast krachtens dit besluit herhaaldelijk niet reglementair of niet objectief uitvoert;
2° als de houder van de erkenning bij het verstrijken van de schorsingsperiode nog altijd niet voldoet aan de erkenningsvoorwaarden waarvoor hij met toepassing van artikel 4.3.9, eerste lid, 2°, geschorst is;
3° als de houder van de erkenning ernstige onregelmatigheden of bij herhaling onregelmatigheden begaat bij het uitreiken van conformverklaringen selectieve sloop, verwerkingstoelatingen en/of sloopattesten;
4° als de houder van de erkenning bij een vonnis of arrest dat in kracht van gewijsde is gegaan, veroordeeld is voor een misdrijf dat door de aard ervan de beroepsmoraal van de betrokken rechtspersoon in ernstige mate aantast;
5° als de houder van de erkenning zich niet onafhankelijk heeft getoond ten opzichte van betrokkenen.
De minister brengt de houder van de erkenning met een beveiligde zending op de hoogte van de voorgenomen beslissing tot opheffing, met vermelding van de redenen. Binnen een termijn van dertig dagen na de datum van ontvangst van die brief kan de houder van de erkenning alle nodige formaliteiten vervullen om de opheffing te voorkomen of kan hij zijn verweermiddelen aan de minister kenbaar maken.
De beslissing tot opheffing wordt door de OVAM met een beveiligde zending aan de houder van de erkenning betekend en wordt bij uittreksel in het Belgisch Staatsblad bekendgemaakt.
De opheffing gaat in op de dertigste dag na de datum van de betekening van de beslissing aan de betrokkene.
```

### flemish-vlarema-2012 p-c05058fa02474c55fb9dea10 (cited by lk-51b9487c-8e51-45df-8d3a-f8450e1b2de2, lk-d64b050a-80c8-47d3-8c44-27be80ee3059)

```text
§ 1. De minister kan bij gemotiveerd besluit individuele afwijkingen toestaan van de verbodsbepalingen, vermeld in artikel 4.5.1, eerste lid, en artikel 4.5.2, § 1.
```

### flemish-vlarema-2012 p-b792fa05eecb9531c7ce0340 (cited by lk-51b9487c-8e51-45df-8d3a-f8450e1b2de2, lk-d64b050a-80c8-47d3-8c44-27be80ee3059)

```text
§ 2. De afwijking wordt schriftelijk aan de OVAM aangevraagd door de exploitant van de stortplaats of verbrandingsinstallatie of, in geval van uitvoer van de afvalstoffen, door de afvalstoffenproducent, -makelaar of -handelaar.
De OVAM bepaalt de vorm van de afwijkingsaanvraag. De afwijkingsaanvraag bevat de volgende elementen:
1° de identificatie van de aanvrager;
2° de identificatie van de afvalstof;
3° de motivering voor de afwijkingsaanvraag;
4° de periode waarvoor de afwijking wordt aangevraagd.
De OVAM verleent binnen 45 kalenderdagen na de ontvangst van de volledig verklaarde aanvraag een advies aan de minister. De minister doet uitspraak over de afwijkingsaanvraag binnen negentig kalenderdagen na de indiening ervan. De beslissing van de minister wordt met een beveiligde zending bezorgd aan de aanvrager binnen veertien kalenderdagen na de datum van de beslissing.
De afwijkingen kunnen voor maximaal vijf jaar worden toegestaan.
De verleende afwijkingen worden bekendgemaakt in het Belgisch Staatsblad en op de website van de OVAM..
```

### flemish-vlarema-2012 p-8a417c9457cb8c098d3c15df (context by lk-51b9487c-8e51-45df-8d3a-f8450e1b2de2, lk-d64b050a-80c8-47d3-8c44-27be80ee3059)

```text
§ 3. De afwijkingsaanvraag voor artikel 4.5.2, § 2, wordt schriftelijk aangevraagd door de exploitant van de verbrandingsinstallatie of de exploitant van de installatie voor het verstoken van gesmolten dierlijke vetten afgeleid van categorie 3-materiaal. De aanvragen worden ingediend voor 1 december van het jaar voorafgaand aan het jaar waarin men gesmolten dierlijke vetten afgeleid van categorie 3-materiaal wil verstoken of verbranden.
De afwijkingsaanvraag bevat de volgende elementen:
1° de vermelding van de verbodsbepalingen van dit besluit waarvoor de afwijking wordt aangevraagd;
2° de redenen die de afwijking motiveren, in het bijzonder in het licht van de aard en de hoeveelheden van de afvalstoffen, en de beschikbare verwerkingscapaciteit;
3° de vergunde en de geïnstalleerde verbrandings- of verstokingscapaciteit op het moment van de afwijkingsaanvraag.
Om de individuele afwijkingsaanvragen op gelijke basis te behandelen en tegelijkertijd een bepaalde mate van sturing in het kader van de afvalverwerkingshiërarchie te behouden, bepaalt de minister jaarlijks vóór 1 januari een contingent van gesmolten dierlijke vetten afgeleid van categorie 3-materiaal die het volgende jaar verbrand of verstookt mogen worden, en verdeelt dat contingent onder de aanvragen die voor 1 december werden ingediend. Aanvragen die na 1 december ingediend worden, kunnen niet meer meegenomen worden in de voormelde verdeling.
De verleende afwijkingen worden bekendgemaakt in het Belgisch Staatsblad en op de website van de OVAM.
```

### flemish-vlarema-2012 p-ceda38bcd8ed90aefee83e6c (context by lk-5c93db48-5fe4-40b6-ba36-38dc661e3d55, lk-d64b050a-80c8-47d3-8c44-27be80ee3059)

```text
§ 2. Voor gesmolten dierlijke vetten afgeleid van categorie 3-materiaal is verstoking en verbranding verboden.
```

### flemish-vlarema-2012 p-39017511f6cc8f214b79f0c2 (cited by lk-5c93db48-5fe4-40b6-ba36-38dc661e3d55, lk-d64b050a-80c8-47d3-8c44-27be80ee3059)

```text
§ 3. In afwijking van paragraaf 1 vallen de volgende afvalstoffen niet onder het verbrandingsverbod:
1° onbehandeld houtafval dat in de houtverwerkende industrie wordt geproduceerd en dat door de producent in de eigen onderneming nuttig wordt toegepast als energiebron;
2° de houtige fractie afkomstig van het behandelen van plagsel en choppermateriaal;
3° recyclageresidu's waarvoor conform artikel 46, § 1, van het Materialendecreet een verlaagde heffing geldt voor het verbranden of meeverbranden ervan.
```

### flemish-vlarema-2012 p-00482c222908afdeb000a103 (context by lk-5c93db48-5fe4-40b6-ba36-38dc661e3d55, lk-d64b050a-80c8-47d3-8c44-27be80ee3059)

```text
Niet-risicohoudend medisch afval kan, afhankelijk van de fysische toestand ervan, verpakt worden overeenkomstig artikel 5.2.3.3 en 5.2.3.4 en moet minstens als volgt verpakt worden :
1° vloeibare en pasteuze afvalstoffen worden opgeborgen in een recipiënt als vermeld in artikel 5.2.3.3,1° ;
2° vaste afvalstoffen worden opgeborgen in een grijze kunststofzak die één keer wordt gebruikt en die is geproduceerd met gerecycleerde kunststoffen conform artikel 5.3.13.1. De kunststofzak is scheurbestendig, lekvrij en aangepast aan de aard en het gewicht van de inhoud. De kunststofzak wordt bedrukt of bestickerd om het onderscheid met andere afvalfracties te verduidelijken.
```

### flemish-vlarema-2012 p-5c62fef5512df8eed5efd084 (context by lk-5dffd995-ad28-42e5-8f5e-7872e194c7f3)

```text
De inzamelaar, de afvalstoffenhandelaar of -makelaar van bedrijfsrestafval, alsook de verwerker die bedrijfsrestafval rechtstreeks van een afvalstoffenproducent aanvaardt, weegt elk recipiënt waarin het bedrijfsrestafval wordt aangeboden en vermeldt dat gewicht op de factuur voor de klant. De kosten die gepaard gaan met de verwerking van dit werkelijk aangeboden gewicht aan bedrijfsrestafval, worden door de inzamelaar, afvalstoffenhandelaar of -makelaar of verwerker op basis van dat gewicht gefactureerd aan de afvalstoffenproducent. De kosten die gepaard gaan met de door het Vlaamse gewest bepaalde heffingen, vermeld in artikel 46 van het Materialendecreet, worden daarbij altijd apart op de factuur vermeld. Dat geldt ook als de inzamelaar, de afvalstoffenhandelaar of -makelaar of de verwerker zelf niet heffingsplichtig is, maar het bedrijfsrestafval in een latere fase wordt afgevoerd naar een heffingsplichtige. Deze verplichting geldt niet voor de gemeentelijke opcentiemen.
Het eerste lid is niet van toepassing als het bedrijfsrestafval uitsluitend wordt ingezameld of aangeboden in zakken met een inhoud die kleiner dan 120 liter is. In dat geval kan de factuur worden opgesteld aan de hand van een gemiddeld gewicht van dergelijke zakken.
```

### flemish-vlarema-2012 p-2066c36fb08e4da78d182688 (cited by lk-5dffd995-ad28-42e5-8f5e-7872e194c7f3)

```text
Er gebeurt een visuele controle op de sorteerplicht op het moment dat het bedrijfsrestafval wordt opgehaald bij de eerste afvalstoffenproducent, vooraleer het afval in het voertuig wordt geladen.
In afwijking van het eerste lid kan een visuele controle ook gebeuren tijdens de lediging van de recipiënten in het voertuig, als de afvalstoffen worden herkend via een camerasysteem en een dergelijk systeem aantoonbaar performanter werkt dan een visuele controle die voorafgaat aan de lediging van de recipiënt. Een dergelijk camerasysteem moet door de OVAM goedgekeurd worden voor het in gebruik kan worden genomen. De OVAM baseert zich daarbij op de informatie die de inzamelaar, handelaar of makelaar aanlevert en die de performantie aantoont.
```

### flemish-vlarema-2012 p-56807515f260a3ab92c9b1ea (context by lk-5dffd995-ad28-42e5-8f5e-7872e194c7f3)

```text
De visuele controle gebeurt door minstens een inspectie van de afvalstoffen die aan de oppervlakte van het recipiënt zichtbaar zijn. Als de inzameling gebeurt door middel van containers met deksel, wordt het deksel van de container geopend om de controle uit te voeren. Gesloten zakken hoeven niet te worden geopend. Als de zak doorzichtig is, of als er afvalstoffen gedeeltelijk uit de zak steken, wordt het zichtbare materiaal gecontroleerd voor zover dat mogelijk is zonder de zak te openen. Dat geldt zowel voor de ophaling die alleen met zakken gebeurt, als voor de ophaling met zakken die in een container of ander recipiënt aan de oppervlakte zichtbaar zijn.
```

### flemish-vlarema-2012 p-17213489d33d9f37626cffc1 (context by lk-5dffd995-ad28-42e5-8f5e-7872e194c7f3)

```text
De inzamelaar, afvalstoffenhandelaar of -makelaar mag een afvalstoffenproducent er nooit toe aanzetten gebruik te maken van ondoorzichtige zakken, voor zover dat als doel heeft de sorteerplicht of de visuele controle op die sorteerplicht te ontwijken.
```

### flemish-vlarema-2012 p-90eeb527fd467758cc27710e (cited by lk-5dffd995-ad28-42e5-8f5e-7872e194c7f3)

```text
Als bij de visuele controle afvalstoffen worden waargenomen die onder de sorteerplicht vallen, wordt een non-conformiteit opgesteld. Elke non-conformiteit wordt bijgehouden in een non-conformiteitenregister, met uitzondering van non-conformiteiten die betrekking hebben op eenmanszaken zonder rechtspersoonlijkheid, waarin de volgende elementen worden beschreven:
1° de datum van de non-conformiteit;
2° de naam en het ondernemingsnummer van de afvalstoffenproducent waarbij de non-conformiteit werd opgesteld;
3° het vestigingsnummer of ophaaladres van de afvalstoffenproducent waarbij de non-conformiteit werd opgesteld;
4° een duidelijke omschrijving van de non-conformiteit, met minstens een beschrijving van de afvalstoffen die zijn waargenomen en die onder de sorteerplicht vallen.
Het non-conformiteitenregister wordt bijgehouden op een elektronische drager met het oog op een eenvoudige uitwisseling van registergegevens tussen de OVAM, de toezichthouders en de houder van het non-conformiteitenregister. De OVAM voorziet in een standaardformaat voor het non-conformiteitenregister en stelt dat op de website ter beschikking. Bij de uitwisseling is het gebruik van dat sjabloon verplicht.
Als alternatief kan de inzamelaar, afvalstoffenhandelaar of -makelaar zijn non-conformiteiten bijhouden in een centraal non-conformiteitenregister dat wordt beheerd door de OVAM, waarin overtreders in kaart worden gebracht. De gegevens in dat centraal non-conformiteitenregister zijn niet openbaar, wel raadpleegbaar door toezichthouders in het kader van handhaving. De gegevens in het centraal non-conformiteitenregister worden gewist na 18 maanden.
```

### flemish-vlarema-2012 p-20bf80a7d81f9007a355e5a7 (context by lk-5dffd995-ad28-42e5-8f5e-7872e194c7f3)

```text
De afvalstoffenproducent waarbij een non-conformiteit is vastgesteld, wordt door de inzamelaar, afvalstoffenhandelaar of -makelaar uiterlijk de volgende werkdag op de hoogte gebracht van de opgemaakte non-conformiteit. Alle elementen, vermeld in artikel 5.5.3.4, worden daarbij aan de afvalstoffenproducent meegedeeld, alsook de melding dat hij vermoedelijk de wettelijke sorteerplicht heeft overtreden.
```

### flemish-vlarema-2012 p-f74ac3fa10fe68fa7a898b7d (cited by lk-5dffd995-ad28-42e5-8f5e-7872e194c7f3)

```text
Als bij één afvalstoffenproducent tijdens dezelfde ophaling het bedrijfsrestafval uit verschillende recipiënten wordt meegenomen, gebeurt de visuele controle bij elke recipiënt. Als in meerdere recipiënten afvalstoffen worden waargenomen die onder de sorteerplicht vallen, wordt er maar één non-conformiteit opgemaakt.
Als de inzamelaar, afvalstoffenhandelaar of -makelaar bij de visuele controle een niet-transparante afvalzak waarneemt, zoals verboden door artikel 5.3.13.2, behandelt hij dat als een non-conformiteit op dezelfde manier als bij het waarnemen van afvalstoffen die onder de sorteerplicht vallen.
```

### flemish-vlarema-2012 p-926a3ee84e32955fd3f9e56c (context by lk-5dffd995-ad28-42e5-8f5e-7872e194c7f3)

```text
Het bedrijfsafval van elke eerste afvalstoffenproducent wordt uitgekipt op een daartoe vergunde locatie. Daar gebeurt een grondige visuele controle op de sorteerplicht. Tijdens de controle hoeven gesloten zakken niet te worden geopend. Als de zak doorzichtig is of als er afvalstoffen gedeeltelijk uit de zak steken, wordt het zichtbare materiaal gecontroleerd volgens een visuele controle en voor zover dat mogelijk is zonder de zak te openen.
```

### flemish-vlarema-2012 p-30676c7506b7b276b6797f7a (context by lk-5dffd995-ad28-42e5-8f5e-7872e194c7f3)

```text
Als bij de visuele controle gevaarlijke afvalstoffen worden waargenomen, wordt het afval geweigerd en mag de inhoud van het recipiënt niet in het voertuig worden meegenomen.
```

### flemish-vlarema-2012 p-2a304bfa8860d8b819899652 (cited by lk-5dffd995-ad28-42e5-8f5e-7872e194c7f3)

```text
Als bij de visuele controle niet-gevaarlijke afvalstoffen worden waargenomen die onder de sorteerplicht vallen, kan de inzamelaar, afvalstoffenhandelaar of -makelaar:
1° het afval weigeren en de inhoud van het recipiënt niet meenemen in het voertuig. Als de weigering gebeurt bij elk recipiënt waarvoor een sorteerfout is opgemerkt tijdens de ophaalronde, mag het bedrijfsrestafval dat wel meegenomen wordt tijdens de ophaalronde naar verbranding worden afgevoerd, ook al zijn er alsnog niet-gevaarlijke afvalstoffen die onder de sorteerplicht vallen in aanwezig. Er zijn daarvoor geen verdere resultaatsvoorschriften van toepassing. Voor gevaarlijke afvalstoffen blijft een nultolerantie gelden voor afvoer naar verbranding of storten;
2° het afval meenemen in het voertuig en de non-conformiteit, met alle elementen, vermeld in artikel 5.5.3.4 uiterlijk de volgende werkdag ingeven in het centraal non-conformiteitenregister beheerd door de OVAM, met uitzondering voor non-conformiteiten bij eenmanszaken zonder rechtspersoonlijkheid. Als dat gebeurt bij elk recipiënt waarvoor een sorteerfout is opgemerkt tijdens de ophaalronde, mag het bedrijfsrestafval naar verbranding worden afgevoerd, ook al zijn er alsnog niet-gevaarlijke afvalstoffen die onder de sorteerplicht vallen aanwezig. Er zijn daarvoor geen verdere resultaatsvoorschriften van toepassing. Voor gevaarlijke afvalstoffen blijft een nultolerantie gelden voor afvoer naar verbranding;
3° het afval meenemen in het voertuig en de volledige vracht uitkiepen op een daartoe vergunde locatie. Vervolgens moet het afval van de volledige vracht, waar nodig door middel van nasortering, voldoen aan de resultaatsvoorschriften van artikel 5.5.4.4 alvorens naar verbranding te worden afgevoerd.
```

### flemish-vlarema-2012 p-a703fb544549d68b3ca06928 (context by lk-5dffd995-ad28-42e5-8f5e-7872e194c7f3)

```text
Elke weigering van gevaarlijk of niet-gevaarlijk afval, waarbij het afval niet wordt meegenomen, wordt bijkomend genoteerd in het register, vermeld in artikel 5.5.3.4.
```

### flemish-vlarema-2012 p-f486e231faa8f3a68ee0e09b (context by lk-5dffd995-ad28-42e5-8f5e-7872e194c7f3)

```text
Het non-conformiteitenregister wordt minstens elke werkdag aangevuld met de meest recente gegevens. De gegevens in het non-conformiteitenregister worden minstens vijf jaar bijgehouden. Enkel de gegevens in het centraal non-conformiteitenregister beheerd door de OVAM worden na 18 maanden niet meer uitgewisseld met de toezichthouders en gewist.
```

### flemish-vlarema-2012 p-b64f24340b271064fe43e691 (cited by lk-5dffd995-ad28-42e5-8f5e-7872e194c7f3)

```text
Als bij de visuele controle afvalstoffen worden waargenomen die onder de sorteerplicht vallen, wordt er een non-conformiteit opgesteld. Elke non-conformiteit wordt bijgehouden in een non-conformiteitenregister, met uitzondering van non-conformiteiten die betrekking hebben op eenmanszaken zonder rechtspersoonlijkheid, waarin volgende elementen worden beschreven:
1° de datum van de non-conformiteit;
2° de naam en het ondernemingsnummer van de afvalstoffenproducent waarbij de non-conformiteit werd opgesteld;
3° het vestigingsnummer of ophaaladres van de afvalstoffenproducent waarbij de non-conformiteit werd opgesteld;
4° een duidelijke omschrijving van de non-conformiteit, met minstens een beschrijving van de afvalstoffen die zijn waargenomen en die onder de sorteerplicht vallen.
Het non-conformiteitenregister wordt bijgehouden op een elektronische drager met het oog op een eenvoudige uitwisseling van registergegevens tussen de OVAM, de toezichthouders en de houder van het register. De OVAM voorziet in een standaardformaat voor het register en stelt dat op de website ter beschikking. Bij de uitwisseling is het gebruik van dat sjabloon verplicht.
Als alternatief kan de inzamelaar, afvalstoffenhandelaar of -makelaar zijn non-conformiteiten bijhouden in een centraal non-conformiteitenregister dat wordt beheerd door de OVAM en waarin overtreders in kaart worden gebracht. De gegevens in dat centraal non-conformiteitenregister zijn niet openbaar, wel raadpleegbaar door toezichthouders in het kader van handhaving. De gegevens in het centraal non-conformiteitenregister worden gewist na 18 maanden.
```

### flemish-vlarema-2012 p-f8b55085cb1296314994b909 (cited by lk-5dffd995-ad28-42e5-8f5e-7872e194c7f3)

```text
De afvalstoffenproducent waarbij de non-conformiteit is vastgesteld, wordt uiterlijk de volgende werkdag op de hoogte gebracht van de opgemaakte non-conformiteit door de inzamelaar, afvalstoffenhandelaar of -makelaar. Alle elementen, vermeld in artikel 5.5.4.2, worden daarbij aan de afvalstoffenproducent meegedeeld, alsook de melding dat hij vermoedelijk de wettelijke sorteerplicht heeft overtreden.
```

### flemish-vlarema-2012 p-46b672e302a16e7e2c2770cb (cited by lk-5dffd995-ad28-42e5-8f5e-7872e194c7f3)

```text
Als de inzamelaar, afvalstoffenhandelaar of -makelaar bij de visuele controle een niet-transparante afvalzak waarneemt, zoals verboden door artikel 5.3.13.2, behandelt hij dat als een non-conformiteit op dezelfde manier als bij het waarnemen van afvalstoffen die onder de sorteerplicht vallen.
```

### flemish-vlarema-2012 p-02e9ea97f5d2d17760d511ca (context by lk-5dffd995-ad28-42e5-8f5e-7872e194c7f3)

```text
Elke willekeurige partij van 10 m3 bedrijfsrestafval, ongeacht de dichtheid, die naar verbranding wordt afgevoerd of verbrand, mag voor de afvalstromen, vermeld in punt 1° en 2°, samengesteld zijn uit:
1° tot 1 januari 2023:
a) maximum drie stukken recycleerbaar papier en karton met een oppervlakte van meer dan 1 m2;
b) maximum drie stukken houtafval met een oppervlakte van meer dan 1 m2;
c) maximum drie stukken stammig groenafval met een lengte van meer dan 1 m;
d) maximum drie stukken metaal met een oppervlakte van meer dan 1 m2 of met een lengte van meer dan 1 m;
e) maximum drie stukken recycleerbaar textielafval met een oppervlakte van meer dan 1 m2;
f) maximum drie stukken puin met een oppervlakte van meer dan 1 m2;
g) maximum één pakket transparante of witte kunststoffolie van meer dan 60 liter;
h) maximum drie stukken recycleerbare harde kunststoffen met een oppervlakte van meer dan 1 m2;
i) nul doorzichtige zakken gevuld met PMD;
j) nul doorzichtige zakken gevuld met EPS;
k) nul stukken gevaarlijk afval, AEEA, kga, afvalbanden en asbestcement en asbesthoudende afvalstoffen;
2° vanaf 1 januari 2023:
a) maximum drie stukken recycleerbaar papier en karton met een oppervlakte van meer dan 0,5 m2;
b) maximum dertig liter samen verpakt papier en karton;
c) maximum drie stukken houtafval met een oppervlakte van meer dan 0,5 m2 met inbegrip van stukken houtafval waar metalen aan vastgemaakt zijn;
d) maximum dertig liter samen verpakt houtafval;
e) maximum drie stukken groenafval met een lengte van meer dan 0,5 m;
f) maximum zestig liter samen verpakt groenafval;
```

### flemish-vlarema-2012 p-9c4125a6f86801415c79de18 (cited by lk-5dffd995-ad28-42e5-8f5e-7872e194c7f3)

```text
Als een inzamelaar, afvalstoffenhandelaar of -makelaar tijdens de ophaling bij de klant sorteerfouten opmerkt, mag het afval geweigerd worden en blijven staan bij de afvalstoffenproducent. De inzamelaar, afvalstoffenhandelaar of -makelaar maakt een non-conformiteit op conform artikel 5.5.4.2 en brengt de afvalstoffenproducent daarvan op de hoogte conform artikel 5.5.4.3. Elke weigering, waarbij het afval niet wordt meegenomen, wordt genoteerd in het register, vermeld in artikel 5.5.4.2, met uitzondering van weigeringen die betrekking hebben op eenmanszaken zonder rechtspersoonlijkheid.
```

### flemish-vlarema-2012 p-7385820d021f903d5d89085b (context by lk-5dffd995-ad28-42e5-8f5e-7872e194c7f3)

```text
Het non-conformiteitenregister wordt minstens elke werkdag aangevuld met de meest recente gegevens. De gegevens in het register worden minstens vijf jaar bijgehouden. Enkel de gegevens in het centraal non-conformiteitenregister beheerd door de OVAM worden na 18 maanden niet meer uitgewisseld met de toezichthouders en gewist.
```

### flemish-vlarema-2012 p-2bb47cb7147d59dea3836b96 (cited by lk-5dffd995-ad28-42e5-8f5e-7872e194c7f3)

```text
De vergunde verwerker die rechtstreeks bedrijfsrestafval aanvaardt van een eerste afvalstoffenproducent zonder tussenkomst van een geregistreerde inzamelaar, afvalstoffenhandelaar of -makelaar, leeft de bepalingen van onderafdeling 5.5.4 na.
In afwijking van artikel 5.5.4.5 kan de vergunde verwerker, vermeld in het eerste lid, die afval weigert, dat niet doen tijdens de ophaling bij de klant, maar wel door het niet aanvaarden van het afval op de site. Hierdoor is de afvalstoffenproducent verplicht terug te keren met de vracht.
```

### flemish-vlarema-2012 p-c6da8c91f95933fd5e8979b9 (context by lk-5dffd995-ad28-42e5-8f5e-7872e194c7f3)

```text
De inzamelaar, afvalstoffenhandelaar of -makelaar van bedrijfsrestafval of de vergunde verwerker die bedrijfsrestafval aanvaardt, toont aan of het door hem naar verbranding afgevoerde of verbrande bedrijfsrestafval valt onder de regels van onderafdeling 5.5.3, 5.5.4 of 5.5.5. Als het afval valt onder de toepassing van onderafdeling 5.5.3, moet duidelijk zijn welke keuze gemaakt is voor de acceptatie, vermeld in artikel 5.5.3.7. Als er geen duidelijkheid is, gelden de regels, vermeld in onderafdeling 5.5.4. Als gelijktijdig naar verbranding afgevoerd bedrijfsrestafval bestaat uit afval dat op verschillende wijzen is ingezameld en onder verschillende onderafdelingen kan vallen, gelden uitsluitend de regels, vermeld in onderafdeling 5.5.4.
```

### flemish-vlarema-2012 p-34cd0b34f2846e73073c99e2 (context by lk-60643400-7e62-4f74-84bf-e408f16e89f6)

```text
§1. In dit artikel wordt verstaan onder sloopmateriaal: materiaal dat afkomstig is van sloop-, ontmantelings- of renovatiewerken.
Voor de puinfractie van sloopmateriaal afkomstig van de activiteiten, vermeld in artikel 4.3.3, paragraaf 1, die gescheiden ingezameld is in uitvoering van een conform verklaard sloopopvolgingsplan en afgevoerd wordt naar een inrichting voor de productie van gerecycleerde granulaten onder het eenheidsreglement, wordt voorafgaandelijk aan de afvoer, een verwerkingstoelating afgegeven door een erkende sloopbeheerorganisatie, tenzij anders is bepaald in de conformverklaring van het sloopopvolgingsplan. Deze verwerkingstoelating attesteert de selectieve inzameling van de puinfractie van het sloopmateriaal..
Voor alle ander sloopmateriaal, dat selectief is ingezameld in uitvoering van een goedgekeurd sloopopvolgingsplan, kan een erkende sloopbeheerorganisatie eveneens een verwerkingstoelating afleveren voorafgaandelijk aan de afvoer. Deze verwerkingstoelating attesteert de selectieve inzameling van het sloopmateriaal
```

### flemish-vlarema-2012 p-d20245a7032a40666e3a4b65 (cited by lk-60643400-7e62-4f74-84bf-e408f16e89f6)

```text
§2. Voor alle sloop-, renovatie- of ontmantelingswerken, vermeld in artikel 4.3.3, paragraaf 1, moet een sloopattest afgegeven worden door een erkende sloopbeheerorganisatie, tenzij het anders bepaald is in de conformverklaring van het sloopopvolgingsplan..
```

### flemish-vlarema-2012 p-5d36d7d7d0e10300824aebc2 (cited by lk-60643400-7e62-4f74-84bf-e408f16e89f6)

```text
§3. Het sloopattest attesteert de gescheiden inzameling van het sloopmateriaal en de traceerbaarheid van de herkomst tot aan de gecontroleerde verwerking van de sloopmaterialen. Het sloopattest wordt pas afgeleverd nadat het traceerbaarheidssysteem van een erkende sloopbeheerorganisatie correct is doorlopen.
De voorwaarden waaraan een traceerbaarheidssysteem moet voldoen, worden opgenomen in een standaardprocedure die wordt vastgesteld door de minister, op voorstel van OVAM.
De standaardprocedure bepaalt:
1° ...;
2° de voorwaarden tot het behalen van een conformiteitsverklaring voor het sloopopvolgingsplan door een erkende sloopbeheerorganisatie binnen dertig werkdagen na de ontvangst van het sloopopvolgingsplan. Die conformiteitsverklaring kan een advies bevatten over de hergebruiks- en verwerkingsmogelijkheden van de sloopmaterialen;
2°/1 de voorwaarden waaronder de sloopbeheerorganisatie het sloopopvolgingsplan onvolledig kan verklaren en aanvullingen kan vragen. In dat geval wordt de termijn van dertig werkdagen geschorst vanaf de verzending van het verzoek om aanvullingen en begint de termijn van dertig werkdagen opnieuw te lopen vanaf de ontvangst van de verduidelijkingen;
3° de voorwaarden waaronder een controleverslag door een deskundige vereist is. Het controleverslag moet worden goedgekeurd door een erkende sloopbeheersorganisatie;
4° de voorwaarden tot het aanvragen en het verkrijgen van een verwerkingstoelating door een erkende sloopbeheersorganisatie binnen vijf werkdagen na de ontvangst van de aanvraag voor de afvoer en verwerking van sloopmateriaal door de uitvoerder van de bouw-, infrastructuur-, sloop-, ontmantelings- en renovatiewerken, voorafgaand aan de afvoer en verwerking van het sloopmateriaal bij de bestemmeling;
5° een controlesysteem dat het mogelijk maakt het transport van herkomst tot aan de gecontroleerde verwerking te traceren. Dit controlesysteem bevat minstens de verplichte vermelding van de aanwezigheid van een verwerkingstoelating in de identificatieformulieren bij het transport van sloopmateriaal en in het acceptatieregister;
6° het opsturen van een ontvangstbevestiging van de geleverde hoeveelheid sloopmateriaal door de bestemmeling van het materiaal naar de erkende sloopbeheersorganisatie;
7° de voorwaarden voor de aflevering en de inhoud van een sloopattest door de erkende sloopbeheerorganisatie binnen een termijn van dertig werkdagen na de ontvangst van de aanvraag;
8° de voorwaarden waaronder de sloopbeheerorganisatie de aanvraag van het sloopattest onvolledig kan verklaren en aanvullingen kan vragen. In dat geval wordt de termijn van dertig werkdagen geschorst vanaf de verzending van het verzoek om aanvullingen en begint de termijn opnieuw te lopen vanaf de ontvangst van de verduidelijkingen.
De minister kan nadere regels vaststellen voor de procedure tot aanvraag van een sloopattest.
```

### flemish-vlarema-2012 p-65935d2c3645ac4327a4c323 (context by lk-60643400-7e62-4f74-84bf-e408f16e89f6)

```text
§ 1. Om als sloopbeheerorganisatie erkend te worden en erkend te blijven, moet de organisatie aan de volgende voorwaarden voldoen:
1° opgericht zijn als een vereniging zonder winstoogmerk conform de bepalingen van het Wetboek van vennootschappen en verenigingen van 23 maart 2019, en als leden alleen organisaties hebben zonder winstgevend doel;
2° voldoende representatief zijn voor de verschillende sectoren die betrokken zijn bij de uitvoering van bouw- en sloopwerken. Een sloopbeheerorganisatie is representatief als in de raad van bestuur twee of meer beroepsorganisaties zitten die voldoende representatief zijn voor de sectoren die actief zijn in de uitvoering van bouw- en sloopwerken;
3° de leden van de raad van bestuur kunnen aantonen dat ze voldoende onafhankelijk zijn van individuele bedrijven;
4° als statutair doel `het afleveren van sloopattesten, het leveren van studiewerk over selectieve sloop, het slopen en verwerken van afvalstoffen afkomstig van bouw- en sloopwerken en het verstrekken van informatie en advies over bouw- en sloopmaterialen' hebben;
5° een of meer natuurlijke personen in dienst hebben die samen een grondige kennis hebben van milieu en traceerbaarheidssystemen;
6° voldoen aan een intern systeem dat de organisatie in staat stelt de taken die opgelegd zijn krachtens dit besluit, correct en kwaliteitsvol uit te voeren, met inbegrip van de uitvoering van steekproefsgewijze werfcontroles en het bijhouden van de volgende registers, die ter inzage van de toezichthoudende overheid op de exploitatiezetel liggen:
a) een klachtenregister;
b) een register van de sloopopvolgingsplannen, met inbegrip van de opmerkingen van de slooporganisatie op die verslagen. De sloopopvolgingsplannen inclusief de opmerkingen van de slooporganisatie worden gedurende een termijn van vijf jaar bewaard;
c) een register van conformverklaringen van selectieve sloop. Die conformverklaringen worden gedurende een termijn van vijf jaar bewaard;
d) een register van de sloopattesten. De sloopattesten worden gedurende een termijn van vijf jaar bewaard;
7° beschikken over een traceerbaarheidssysteem dat minstens voldoet aan de voorwaarden, vermeld in artikel 4.3.5, § 3;
88° beschikken over een verzekering die haar beroepsaansprakelijkheid dekt;
9° voor de bestuurders en de personen die de rechtspersoon kunnen verbinden: beschikken over burgerlijke en politieke rechten en de laatste vijf jaar geen strafrechtelijke veroordeling opgelopen hebben voor overtredingen van de milieuwetgeving in een lidstaat van de Europese Unie;
10° op verzoek van de OVAM de gegevens verstrekken over specifieke transporten;
11° op verzoek van de OVAM de gegevens verstrekken over de aard, de herkomst, de kwaliteit en de kwantiteit van de materiaalstromen, zoals opgenomen in het sloopattest.
In de gevallen, vermeld in het eerste lid, 10° en 11°, worden alle documenten in een leesbare en verstaanbare vorm aan de OVAM bezorgd.
```

### flemish-materials-decree-2011 p-5b2e09cbbd418d8e242be6c2 (context by lk-644eca9e-32fe-49be-be9d-c3509adfcbab)

```text
§ 3. Als een afwijking overeenkomstig paragraaf 1 werd toegestaan, kan de Vlaamse Regering die afwijking na advies van de OVAM en overeenkomstig paragraaf 2 herzien in functie van gewijzigde technische, economische of sociale omstandigheden of in functie van gewijzigde inzichten in effecten op milieu en gezondheid.
```

### flemish-materials-decree-2011 p-6e0b408765cfe8e106438e83 (cited by lk-644eca9e-32fe-49be-be9d-c3509adfcbab)

```text
§ 1. Ondernemingen en inrichtingen die op beroepsmatige basis afvalstoffen inzamelen of vervoeren, afvalstoffenmakelaars en -handelaars, alsook ondernemingen en inrichtingen die afvalstoffen verwerken en meldingsplichtig zijn overeenkomstig artikel 11, moeten zich laten opnemen in een register.
De Vlaamse Regering kan nadere regels vaststellen voor de registratieplicht en de opmaak van het register, vermeld in het eerste lid.
```

### flemish-materials-decree-2011 p-f7c23b2c06f732b2ad85c1bb (context by lk-644eca9e-32fe-49be-be9d-c3509adfcbab)

```text
§ 2. De Vlaamse Regering kan met het oog op het bereiken van de doelstellingen, vermeld in artikel 4, voorwaarden opleggen aan :
1° de onderneming of inrichting die afvalstoffen inzamelt, vervoert of regelingen treft voor hun nuttige toepassing of verwijdering;
2° de afvalstoffenhandelaars of -makelaars.
De voorwaarden, vermeld in het eerste lid, kunnen ook betrekking hebben op de wijze van inzameling en vervoer.
```

### flemish-vlarema-2012 p-95dce2c497d24ac81a6416f9 (context by lk-65e84a79-e0e6-4a6c-b9f1-71f8e0f72cde)

```text
16° andere occasionele afvalstoffen, zoals :
a) waswater dat afkomstig is van het cleanen van de ruimen;
b) sediment uit de ballastwatertanks;
c) hull biofouling;
d) antifouling paintresidues;
e) sludge, afkomstig van afvalwaterbehandeling aan boord;
f) afval, afkomstig van apparatuur ter voorkoming van luchtemissies;
g) afgedankte elektrische en elektronische apparatuur;
17° niet recycleerbaar plastic en mengsels van plastics met andere afvalstoffen;
18° recycleerbare plastics, inclusief geëxtrudeerd polystyreen en andere vergelijkbare plastics;
19° aluminium drankblikjes.
In afwijking van het eerste lid mag de inzamelaar, afvalstoffenhandelaar of -makelaar verschillende afvalfracties die in aanmerking komen voor hoogwaardige materiaalrecyclage, alsook houtafval, samenvoegen in hetzelfde recipiënt, onder de volgende cumulatieve voorwaarden:
1° het zijn afvalfracties waarbij de samenvoeging van de fracties het uitsorteren en de hoogwaardige verwerking van de afzonderlijke afvalfracties niet verhindert;
2° het recipiënt wordt overgebracht naar een vergunde sorteerinrichting waar de fracties volledig worden uitgesorteerd;
3° de afvalstoffenproducent, zijn agent of zijn vertegenwoordiger in de haven, daarover een contract heeft afgesloten met een inzamelaar, afvalstoffenhandelaar of -makelaar, waarin de samengevoegde fracties worden gespecifieerd.
```

### flemish-vlarema-2012 p-bd6903efacd8a7d94611490d (cited by lk-65e84a79-e0e6-4a6c-b9f1-71f8e0f72cde)

```text
Het is verboden om te sluikstorten.
```

### flemish-vlarema-2012 p-483a7feb88a9f61dad92e702 (cited by lk-65e84a79-e0e6-4a6c-b9f1-71f8e0f72cde)

```text
Het is verboden om zwerfvuil te creëren.
```

### flemish-vlarema-2012 p-627a6c64531cf4500c92738e (context by lk-65e84a79-e0e6-4a6c-b9f1-71f8e0f72cde)

```text
§ 1. De aanvraag tot erkenning als centrum voor het depollueren, ontmantelen en vernietigen van afgedankte voertuigen moet ten minste de volgende gegevens bevatten om volledig te zijn :
1° administratieve gegevens : naam, straat en nummer, postnummer en gemeente, land, telefoonnummer, faxnummer, contactpersoon en e-mailadres van de maatschappelijke zetel en van de exploitatiezetel waarop de aanvraag betrekking heeft;
2° gegevens van de deskundige persoon: voornaam, achternaam, straat en nummer, postnummer en gemeente, functie en deskundigheid van de natuurlijke persoon die verantwoordelijk is voor het dagelijkse toezicht op en de dagelijkse leiding van het centrum. De deskundige persoon kan op verzoek van een ambtenaar van de bevoegde overheid op elk moment een actuele lijst bezorgen van de afgedankte voertuigen, alsook van de materialen die aanvaard zijn, van de hand gedaan zijn en aanwezig zijn op de inrichting;
3° ...;
4° in verband met de activiteiten van de aanvrager : een overzicht en omschrijving van de bedrijfsactiviteiten van de aanvrager, met inbegrip van zijn huidige vergunnings- en erkenningstoestand ten aanzien van de milieuwetgeving;
5° een technisch rapport, gebaseerd op een initiële keuring door een onafhankelijke keuringsinstelling, geaccrediteerd op basis van ISO 17020, dat de conformiteit van het centrum voor depollutie, ontmanteling en vernietiging van afgedankte voertuigen met de wettelijke bepalingen attesteert. De voorwaarden voor die conformiteitsverklaring worden nader bepaald door de minister. De keuringsinstelling bezorgt het rapport van de initiële keuring binnen twee maanden aan de OVAM.
```

### flemish-vlarema-2012 p-0356f74ee647624047d716e0 (context by lk-65e84a79-e0e6-4a6c-b9f1-71f8e0f72cde)

```text
60° /1 onlinemarktplaats: een digitaal platform, portaal of een enig ander gelijkaardig elektronisch middel, applicatie of dienst, die een verkoper in staat stelt een overeenkomst op afstand, in de zin van artikel I.8, 15° van het Wetboek van economisch recht, af te sluiten met gebruikers van de onlinemarktplaats;
60° /2 opvulling: een handeling voor nuttige toepassing waarbij niet-gevaarlijk afval wordt gebruikt voor het herstel van uitgegraven terreinen of voor civieltechnische toepassingen bij de landschapsaanleg. Afval dat wordt gebruikt voor opvulling moet dienen ter vervanging van niet-afvalmaterialen, geschikt zijn voor de voornoemde doelen en worden beperkt tot de hoeveelheid die strikt noodzakelijk is om die doelen te bereiken;
61° organisch-biologische afvalstoffen : groenafval, gft-afval of organisch-biologische bedrijfsafvalstoffen;
61° /1 organisch-biologisch bedrijfsafval: het organisch-biologisch afval van bedrijven, met inbegrip van keukenafval en etensresten en levensmiddelenafval;
62° oude en vervallen geneesmiddelen : restanten van geneesmiddelen als vermeld in artikel 1 van de wet van 25 maart 1964 op de geneesmiddelen, met uitzondering van artikel 1bis van die wet, die farmaceutische specialiteiten zijn, en die aan een particulier werden verstrekt en waarvan hij zich ontdoet, wil ontdoen of moet ontdoen. Een specialiteit is elk vooraf bereid geneesmiddel dat onder een speciale benaming en in een bijzondere verpakking in de handel wordt gebracht;
63° pcb-houdend apparaat : elk toestel dat pcb's bevat of heeft bevat, zoals transformatoren, condensatoren, recipiënten die resthoeveelheden bevatten, en dat niet is gereinigd. Tenzij redelijkerwijs het tegendeel kan worden aangenomen, worden toestellen die mogelijk pcb's bevatten als pcb-houdende apparaten beschouwd;
64° pcb's : polychloorbifenylen, polychloorterfenylen, monomethyltetrachloordifenylmethaan, monomethyldichloordifenylmethaan, monomethyldibroomdifenylmethaan en alle mengsels waarvan het totale gehalte aan de bovenvermelde stoffen hoger is dan 0,005 gewichtsprocent;
65° percentage van hergebruik en recyclage : het percentage van het gewicht aan afvalstoffen, onderverdeeld per materiaalsoort als vermeld in artikel 3.4.4.5, die tot grondstof gerecycleerd worden, vermeerderd met de apparatuur, onderverdeeld per materiaalsoort, die wordt voorbereid voor hergebruik, ten opzichte van het totale gewicht van de overeenkomstige materiaalsoort van de afgedankte elektrische en elektronische apparatuur die werd ingezameld;
66° plastic: een polymeer in de zin van artikel 3, lid 5, van Verordening (EG) nr. 1907/2006 van 18 december 2006 van het Europees Parlement en de Raad inzake de registratie en beoordeling van en de autorisatie en beperkingen ten aanzien van chemische stoffen (REACH), tot oprichting van een Europees Agentschap voor chemische stoffen, houdende wijziging van Richtlijn 1999/45/EG en houdende intrekking van Verordening (EEG) nr. 793/93 van de Raad en Verordening (EG) nr. 1488/94 van de Commissie alsmede Richtlijn 76/769/EEG van de Raad en de Richtlijnen 91/155/EEG, 93/67/EEG, 93/105/EG en 2000/21/EG van de Commissie, waaraan additieven of andere stoffen kunnen zijn toegevoegd en dat als een structureel hoofdbestanddeel van eindproducten kan worden gebruikt;
67° pmd-afval: afval van alle plastic verpakkingen, metalen verpakkingen en drankkartons bestemd voor gebruik door huishoudens of vergelijkbaar bedrijfsmatig gebruik, met uitzondering van afval afkomstig van klein gevaarlijk afval, en geëxpandeerd polystyreen verpakkingen voor non-food toepassingen;
68° producent: elke natuurlijke persoon of rechtspersoon die ongeacht de gebruikte verkooptechniek, met inbegrip van verkoop op afstand overeenkomstig de bepalingen van artikel I.8, 15° van het Wetboek van economisch recht:
a) is gevestigd op het grondgebied en een product vervaardigt onder zijn eigen naam of merk, of laat een product ontwerpen of vervaardigen dat hij onder zijn naam of merk op het grondgebied verhandelt of bestemt voor eigen gebruik;
b) is gevestigd op het grondgebied en een product op het grondgebied wederverkoopt of bestemt voor eigen gebruik dat door andere leveranciers is geproduceerd onder zijn eigen naam of merk. Daarbij wordt de wederverkoper niet als producent van het product aangemerkt als het merkteken van de producent, vermeld in punt a), op het product zichtbaar is;
c) is gevestigd op het grondgebied en beroepsmatig een product op de markt brengt;
d) is gevestigd buiten het grondgebied en een product via verkoop op afstand, in de zin van artikel I.8, 15° van het Wetboek van economisch recht, rechtstreeks of door gebruik van een online marktplaats, aan particuliere huishoudens of andere gebruikers dan particuliere huishoudens op het grondgebied verkoopt.
Diegene die uitsluitend voorziet in financiering op grond van of in het kader van een financieringsovereenkomst, en die de voor- en nadelen verbonden aan de eigendom niet draagt, wordt niet als producent van het product aangemerkt, tenzij hij ook optreedt als producent als vermeld in punt a) tot en met d);
69° producent van drukwerk : de uitgever of de persoon die handelt in opdracht van een buitenlandse uitgever, die drukwerk verspreidt in het Vlaamse Gewest. De uitgever is de persoon die het drukwerk laat aanmaken en die verantwoordelijk is voor de vorm en de inhoud;
70° puin : steenachtige fractie uit bouw- en sloopafval;
71° reclamedrukwerk : al het drukwerk dat minder dan vijfmaal per week verschijnt en waarin minder dan 30 % van de gedrukte oppervlakte besteed wordt aan artikelen met algemene informatie met uitzondering van flyers ter promotie van activiteiten van lokale verenigingen;
72° recyclagevoet : het percentage van het gewicht aan gerecycleerd drukwerk ten opzichte van het totale gewicht aan drukwerk dat tijdens het voorgaande kalenderjaar door om het even welke producent van om het even welk drukwerk verspreid werd in het Vlaamse Gewest;
```

### flemish-vlarema-2012 p-77b86ac4a5256143eb42db1e (cited by lk-65e84a79-e0e6-4a6c-b9f1-71f8e0f72cde)

```text
73° regeneratie van afvalolie : iedere recyclingshandeling waardoor basisoliën kunnen worden geproduceerd door raffinage van afvalolie, in het bijzonder door uit die olie de verontreinigende stoffen, oxidatieproducten en additieven te verwijderen;
74° reiniging van pcb-houdende apparaten : het geheel van werkzaamheden waardoor een pcb-houdend apparaat opnieuw gebruikt, gerecycleerd of onder veilige omstandigheden verwijderd kan worden. De vervanging, namelijk de werkzaamheden waarbij pcb's worden vervangen door een passende vloeistof die geen pcb's bevat, wordt ook als reiniging beschouwd;
74° /1 risicohoudende medische afvalstoffen die in aanmerking komen voor decontaminatie : alle risicohoudende medische afvalstoffen, behalve als ze zijn opgenomen in de lijst, vermeld in bijlage 5.2.3.C;
75° ruimingsspecie : ruimingsspecie als vermeld in artikel 2, 36°, van het Bodemdecreet;
76° ...;
77° ...;
77° /1 sorteerinrichting voor bouw- en sloopafval: een vergunde inrichting voor het uitsorteren van bouw- en sloopafval via een aparte installatie. De sortering is een aparte activiteit en vindt plaats voor het eventuele breekproces;
77° /2 sluikstorten: het bewust ontwijken van de huishoudelijke afvalophaling of bedrijfsafvalophaling door afvalstoffen achter te laten of te storten op niet-reglementaire plaatsen, tijdstippen of in de foute recipiënten;
78° sorteerzeefgranulaat: gerecycleerd granulaat met d ≥ 4mm en Dmax ≤ 80 mm dat verkregen is na het uitsorteren, afzeven en kalibreren van puin met fysische verontreiniging of met asbestverdachte materialen. Het sorteerzeefgranulaat is afkomstig van een sorteerinrichting die beschikt over een kwaliteitsborgingssysteem als vermeld in het eenheidsreglement voor gerecycleerde granulaten;
78°/1 sorteerzeefpuin: afgezeefde grove inerte puinfractie met een korrelmaat groter dan 20 mm die verkregen is na het uitsorteren van puin met fysische verontreinigingen of asbestverdachte materialen, en die afkomstig is van een sorteerinrichting die beschikt over een kwaliteitsborgingssysteem als vermeld in het eenheidsreglement voor gerecycleerde granulaten;
78/1/1° stalmest: mest als vermeld in artikel 3, §5, 19°, van het Mestdecreet;
79° sorteerzeefzand: gerecycleerd granulaat met Dmax = 20 mm dat verkregen is bij het uitsorteren van puin met fysische verontreinigingen en asbestverdachte materialen, en dat afkomstig is van een sorteerinrichting die beschikt over een kwaliteitsborgingssysteem als vermeld in het eenheidsreglement voor gerecycleerde granulaten;
79° /1 thuisverzorging: de geneeskundige of diergeneeskundige behandelingen in het huis van de belanghebbende, verstrekt door de beoefenaar van een geneeskundig beroep, al dan niet in georganiseerd verband;
80° ...;
81° titel II van het VLAREM : het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne;
82° tussenhandelaar : iedere natuurlijke persoon of rechtspersoon die producten verdeelt aan één of meer eindverkopers of andere tussenhandelaars in het Vlaamse Gewest;
83° vergisting : gecontroleerd afbraakproces door micro-organismen van organisch-biologisch afval en ander organisch-biologisch materiaal in afwezigheid van zuurstof waardoor biogas en een gehomogeniseerd product (het digestaat) worden gevormd;
83°/0 verordening (EU) 2023/1542: verordening (EU) 2023/1542 van het Europees Parlement en de Raad van 12 juli 2023 inzake batterijen en afgedankte batterijen, tot wijziging van Richtlijn 2008/98/EG en Verordening (EU) 2019/1020 en tot intrekking van Richtlijn 2006/66/EG;
83°/0/1 verordening (EU) 2024/1157: verordening (EU) 2024/1157 van het Europees Parlement en de Raad van 11 april 2024 betreffende de overbrenging van afvalstoffen, tot wijziging van de Verordeningen (EU) nr. 1257/2013 en (EU) 2020/1056 en tot intrekking van Verordening (EG) nr. 1013/2006;
83°/0/2 verordening (EU) 2019/1020: verordening (EU) 2019/1020 van het Europees Parlement en de Raad van 20 juni 2019 betreffende markttoezicht en conformiteit van producten en tot wijziging van Richtlijn 2004/42/EG en de Verordeningen (EG) nr. 765/2008 en (EU) nr. 305/2011.
```

### flemish-vlarema-2012 p-1e5fa9937a4ce347a11bc178 (cited by lk-65e84a79-e0e6-4a6c-b9f1-71f8e0f72cde)

```text
83° /1 verstoking: een procedé als vermeld in bijlage 1, 41, van de verordening (EU) 142/2011 van de Commissie van 25 februari 2011 tot uitvoering van verordening (EG) nr. 1069/2009 van het Europees Parlement en de Raad tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot uitvoering van Richtlijn 97/78/EG van de Raad wat betreft bepaalde monsters en producten die vrijgesteld zijn van veterinaire controles aan de grens krachtens die richtlijn;
84° vervoer van afvalstoffen : afvalstoffen van de ene plaats naar de andere brengen over de openbare weg, spoorweg, waterweg, via luchtvaart of via pijpleiding;
85° vervoerder van afvalstoffen : de natuurlijke persoon of rechtspersoon die in opdracht van derden beroepsmatig afvalstoffen vervoert. Beroepsmatig houdt in dat afvalstoffen worden vervoerd in het kader van een professionele activiteit, ongeacht of deze professionele activiteit exclusief bestaat uit het vervoer en de inzameling van afvalstoffen of bestaat uit het, al dan niet occasioneel, inzamelen en vervoeren van afvalstoffen als onderdeel van een bredere professionele activiteit;
86° ...;
87° VLAREBO : het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming;
87° /1 ...;
88° vormgegeven bouwstof: een bouwstof die:
a) een proefstuk kan omvatten waarvan de afmeting van twee van de drie dimensies groter dan 40 millimeter is;
b) een druksterkte heeft van minstens 9,0 N/mm2, bepaald volgens de proefmethode uit de NBN-reeksen, aangepast aan het eindproduct;
89° wegwerpluier: luier die bestemd is voor eenmalig gebruik, of delen ervan;
89° /1 zeefzand van asfalt : brekerzeefzand en brekerzand van asfalt bekomen voor en na het breken of zeven van het asfaltpuin en freesasfalt;
90° zuiveringsslib :
a) slib dat afkomstig is van zuiveringsinstallaties voor huishoudelijk of stedelijk afvalwater;
b) slib dat afkomstig is van zuiveringsinstallaties voor bedrijfsafvalwater;
91° zwerfvuil : klein vast afval dat terug te vinden is op een niet daarvoor bestemde plaats.
92°...;
93° ...;
94° ...;
95° ...
```

### flemish-vlarema-2012 p-9b9d4d2c74ca966eba96fb16 (context by lk-65e84a79-e0e6-4a6c-b9f1-71f8e0f72cde)

```text
§3. Voor de toepassing van onderafdeling 3.4.2 van hoofdstuk 3 en onderafdeling 5.2.4 van hoofdstuk 5 wordt verstaan onder :
1° demontage-informatie : alle informatie die voor een doelmatige en milieuvriendelijke verwerking van een afgedankt voertuig noodzakelijk is. De informatie is opgenomen in handboeken of is beschikbaar in elektronische vorm;
2° hergebruik : elke handeling waarbij onderdelen of vloeistoffen van een afgedankt voertuig voor hetzelfde doel worden gebruikt als waarvoor ze initieel geconcipieerd werden;
3° hergebruiken : het uitvoeren van elke handeling waarbij onderdelen of vloeistoffen van een afgedankt voertuig voor hetzelfde doel worden gebruikt als waarvoor ze initieel geconcipieerd werden;
4° recycleren : terugwinnen van materialen en grondstoffen, afkomstig van de verwerking van afgedankte voertuigen, in het oorspronkelijke productieproces dat aan de basis lag van de afvalstoffen, of in een ander productieproces, niet inbegrepen de terugwinning van energie. In dit kader betekent terugwinning van energie het gebruik van brandbare afvalstoffen om energie op te wekken door directe verbranding met of zonder andere afvalstoffen, maar met terugwinning van warmte;
5° recycling : de handeling van het recycleren;
6° shredder : toestel dat voor het stuktrekken of versnijden van afgedankte voertuigen wordt gebruikt, ook om direct recycleerbaar schroot te verkrijgen;
7° voertuig : voertuigen die onder categorie M1 of N1 vallen, vermeld in Verordening (EU) 2018/858 van het Europees Parlement en de Raad van 30 mei 2018 betreffende de goedkeuring van en het markttoezicht op motorvoertuigen en aanhangwagens daarvan en systemen, onderdelen en technische eenheden die voor dergelijke voertuigen zijn bestemd, tot wijziging van Verordeningen (EG) nr. 715/2007 en (EG) nr. 595/2009 en tot intrekking van Richtlijn 2007/46/EG, alsmede driewielige motorvoertuigen als vermeld in Verordening (EU) 168/2013 van het Europees Parlement en de Raad van 15 januari 2013 betreffende de goedkeuring van en het markttoezicht op twee- of driewielige voertuigen en vierwielers, met uitzondering van driewielers, ongeacht hoe het voertuig tijdens het gebruik werd onderhouden of gerepareerd en ongeacht of het werd uitgerust met door de producent geleverde onderdelen dan wel met andere onderdelen die als vervangings- of inbouwonderdeel in overeenstemming met de relevante gemeenschapsbepalingen of interne bepalingen werden aangebracht;
8° voertuigproducent : de voertuigfabrikant of de beroepsimporteur van een voertuig in een lidstaat van de Europese Unie.
§3/1. Voor de toepassing van onderafdeling 3.4.4 van hoofdstuk 3 en onderafdeling 5.2.5 van hoofdstuk 5 wordt verstaan onder:
1° actief implanteerbaar medisch hulpmiddel: een actief implanteerbaar medisch hulpmiddel als vermeld in het koninklijk besluit van 15 juli 1997 betreffende de actieve implanteerbare medische hulpmiddelen, dat EEA is;
2° afzondering: de manuele, mechanische, chemische of metallurgische behandeling die ervoor zorgt dat gevaarlijke stoffen, mengsels en onderdelen tijdens het verwerkingsproces in een identificeerbare stroom of als identificeerbaar deel van een stroom zijn afgescheiden. Stoffen, mengsels of onderdelen zijn identificeerbaar als zij kunnen worden gemonitord om te verifiëren dat zij worden verwerkt op een wijze die veilig is voor het milieu;
3° distributeur van EEA: elke natuurlijke persoon of rechtspersoon die deel uitmaakt van de toeleveringsketen en EEA op de markt brengt. Een distributeur van EEA kan tezelfdertijd een producent van EEA als vermeld in 16° zijn;
4° gebruikte EEA: EEA dat al is gebruikt, maar dat niet noodzakelijk een afvalstof is;
5° grote, niet-verplaatsbare industriële werktuigen: een groot geheel van machines, apparatuur en/of onderdelen die samenwerken voor een bepaalde toepassing, op een vaste plaats door vakmensen worden geïnstalleerd of afgebroken, en door vakmensen worden gebruikt en onderhouden in een industriële productieomgeving of een centrum voor onderzoek en ontwikkeling;
6° grote, vaste installatie: een grootschalig samenstel van diverse typen apparaten en eventueel andere hulpmiddelen die cumulatief voldoen aan de volgende voorwaarden:
a) ze wordt door vakmensen gemonteerd, geïnstalleerd en afgebroken;
b) ze is bestemd voor permanent gebruik als onderdeel van een gebouw of een structuur op een vooraf bepaalde en speciaal daarvoor bestemde plaats;
c) ze kan uitsluitend door dezelfde speciaal ontworpen apparatuur vervangen worden;
7° heel kleine afgedankte EEA: afgedankte EEA met buitenafmetingen van ten hoogste 25 cm;
```

### flemish-vlarema-2012 p-ed37d19e267b1626ca4bb686 (context by lk-6a423174-6f15-4e72-90dc-389daaaace73)

```text
Aanvullend op de voorwaarden, vermeld in artikel 3.2.1.3, § 1, tweede lid, 1°, 2° en 3°, geldt dat de onafhankelijke keuringsinstelling geaccrediteerd moet zijn overeenkomstig ISO 17020.
De kosten van de validatie van de cijfergegevens van producenten van EEA, inzamelaars, afvalstoffenhandelaars of -makelaars, hergebruikcentra en verwerkers die in het kader van de aanvaardingsplicht een contract hebben met een beheersorganisme of de producent van EEA, worden gedragen door het beheersorganisme of de producent van EEA. Als echter een zware fout of nalatigheid wordt vastgesteld, zijn de kosten ten laste van de contractant.
```

### flemish-vlarema-2012 p-b3bb8c5985fe17a69492d81b (cited by lk-6a423174-6f15-4e72-90dc-389daaaace73)

```text
Voor de financiering van de aanvaardingplicht geldt:
1° voor huishoudelijke afgedankte EEA:
a) wat producten betreft die na de startdatum van de aanvaardingsplicht op de markt gebracht werden, is elke producent verantwoordelijk voor de financiering van de aanvaardingsplicht. De producent kan kiezen tussen een collectieve regeling en een individuele regeling;
b) de verantwoordelijkheid voor de financiering van de kosten van het beheer van afgedankte EEA die voor de startdatum van de aanvaardingsplicht op de markt zijn gebracht, berust bij een of meer systemen waaraan alle producenten die op de markt aanwezig zijn op het tijdstip waarop die kosten ontstaan, naar evenredigheid bijdragen, bijvoorbeeld naar evenredigheid van hun marktaandeel voor de apparatuur in kwestie;
c) de producenten stellen een financiële zekerheid waaruit blijkt dat het beheer van de afgedankte EEA zal worden gefinancierd als ze een product op de markt brengen. De financiële zekerheid heeft betrekking op de financiering van de inzameling en de milieuhygiënisch verantwoorde verwerking van dat product. Ze kan de vorm hebben van een recyclageverzekering, een geblokkeerde bankrekening of een deelneming van de producent aan passende financiële regelingen voor de financiering van het beheer van afgedankte EEA;
d) de producenten zorgen voor een passende regeling of vergoedingsprocedure voor de terugbetaling van de bijdragen aan de distributeur van EEA als er EEA worden uitgevoerd;
2° voor professionele afgedankte EEA:
a) voor producten die vanaf 13 augustus 2005 op de markt gebracht worden, is elke producent verantwoordelijk voor de financiering van de inzameling en de milieuhygiënisch verantwoorde verwerking van de afgedankte EEA die afkomstig zijn van andere dan particuliere huishoudens;
b) voor de historische voorraad van producten die voor 13 augustus 2005 op de markt werden gebracht en die worden vervangen door nieuwe, gelijkwaardige producten met dezelfde functie, worden de kosten gedragen door de producenten van die nieuwe producten op het moment dat ze worden geleverd. Voor de andere historische voorraad worden de kosten gedragen door de andere gebruikers dan particuliere huishoudens;
c) producenten en andere gebruikers dan particuliere huishoudens kunnen met behoud van de toepassing van de bepalingen van dit artikel andere financieringsregelingen overeenkomen. Die voorwaarden worden duidelijk opgenomen in de verkoopsovereenkomst of de offerte van het nieuwe product.
```

### flemish-vlarema-2012 p-c6443f935997dcc69946221b (context by lk-6a423174-6f15-4e72-90dc-389daaaace73)

```text
De afgedankte EEA die met toepassing van de aanvaardingsplicht, vermeld in artikel 3.2.1.1, in ontvangst worden genomen, alsook de afgedankte EEA die door of in opdracht van de gemeenten worden ingezameld, worden met het oog op het hergebruik in de eerste plaats gescheiden in potentieel herbruikbare afgedankte EEA enerzijds, en niet-herbruikbare afgedankte EEA anderzijds, op basis van een visuele voorselectie op herbruikbaarheid ervan voor hetzelfde doel.
De eindverkopers, tussenhandelaars, producenten van EEA, alsook de gemeenten, kunnen voor de scheiding, vermeld in het eerste lid, een beroep doen op kringloopcentra en hergebruikcentra voor EEA.
De visuele voorselectie op herbruikbaarheid, alsook de verdere voorbereiding op hergebruik, gebeurt overeenkomstig artikel 5.2.5.8 en 5.2.5.10.
```

### flemish-vlarema-2012 p-22bd2265465864ebf8c63819 (context by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1)

```text
Bedrijven die pcb's verwerken, delen de hoeveelheid, de oorsprong en de aard van de aan hen geleverde pcb's mee aan de OVAM. Ze houden die gegevens ook ter inzage van de lokale overheid en de bevolking.
```

### flemish-vlarema-2012 p-3111f2c840b02baaa6de3ca8 (cited by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1)

```text
§ 1. De houder van pcb-houdende apparaten moet :
1° als dat nog niet eerder gebeurd is met toepassing van het koninklijk besluit van 9 juli 1986 tot reglementering van de stoffen en preparaten die polychloorbifenylen en polychloorterfenylen bevatten, of van het besluit van de Vlaamse Regering van 17 maart 2000 houdende vaststelling van het verwijderingsplan voor pcb-houdende apparaten en de daarin aanwezige pcb's, zo snel mogelijk ten minste de volgende gegevens bezorgen aan de OVAM :
a) zijn naam en adres;
b) plaats en omschrijving van de apparaten die pcb's bevatten en die hij in zijn bezit heeft, alsook de hoeveelheden pcb's in die apparaten;
c) de hoeveelheden pcb's die hij in zijn bezit heeft;
d) de hoeveelheden gebruikte pcb's die hij in zijn bezit heeft;
e) data en soorten behandeling of vervanging die worden uitgevoerd of overwogen.
Als die kennisgeving eerder is gedaan met toepassing van het besluit van 9 juli 1986 of van 17 maart 2000, worden daarbij de eventuele wijzigingen vermeld ten aanzien van de vroegere kennisgeving;
2° de OVAM op de hoogte brengen van elke wijziging in de situatie, vermeld in1° ;
3° ervoor zorgen dat elk apparaat dat meer dan 1 liter pcb's bevat, wordt voorzien van een etiket. Een soortgelijk etiket moet ook worden aangebracht op de deuren van lokalen waar dat apparaat zich bevindt. Voor sterkstroomcondensatoren geldt de drempel van 1 liter voor het totaal van de afzonderlijke onderdelen van een gecombineerd toestel. Apparaten waarvan redelijkerwijze mag worden aangenomen dat de vloeistoffen daarin tussen 0,05 en 0,005 gewichtsprocenten pcb's bevatten, mogen worden voorzien van een etiket met de vermelding "verontreinigd met pcb's < 0,05 %";
4° ervoor zorgen dat gebruikte pcb's zo spoedig mogelijk worden verwijderd;
5° ervoor zorgen dat pcb-houdende apparaten zo spoedig mogelijk worden gereinigd of verwijderd.
```

### flemish-vlarema-2012 p-9542163719486bb27636377c (cited by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1)

```text
§ 2. Elke wijziging van de informatie, verstrekt overeenkomstig paragraaf 1, 1° en 2°, moet binnen drie maanden schriftelijk aan de OVAM worden meegedeeld.
```

### flemish-vlarema-2012 p-95f3e2616b1a54dab182fd4f (context by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1)

```text
Bij toestellen met minerale olie waarvan redelijkerwijs mag worden aangenomen dat er tijdens de productie of het gebruik van de toestellen een verontreiniging van de minerale olie met pcb's is opgetreden, moet in de volgende situaties het pcb-gehalte in de minerale olie worden gemeten :
1° bij het openen van de toestellen voor onderhouds- of herstellingswerkzaamheden;
2° bij het veranderen van exploitatieadres van de toestellen;
3° bij het veranderen van houder;
4° bij het buiten gebruik stellen van de toestellen.
Als de meting, vermeld in lid 1, aantoont dat de minerale olie van een toestel meer dan 0,005 gewichtsprocenten pcb's bevat, moet het toestel worden beschouwd als een pcb-houdend apparaat.
```

### flemish-vlarema-2012 p-7ea746ca4eaceab8636be53d (context by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1)

```text
Vervoerders van afvalstoffen die, in uitvoering van artikel 26 van de richtlijn 2008/98/EG van het Europees Parlement en de Raad van 19 november 2008 betreffende afvalstoffen en tot intrekking van een aantal richtlijnen, zijn opgenomen in een register in het Brusselse Hoofdstedelijke Gewest of in het Waalse Gewest of in een van de staten van de Europese Economische Ruimte zijn geregistreerd of erkend, worden beschouwd als geregistreerde vervoerders van afvalstoffen op voorwaarde dat ze beschikken over een ondernemingsnummer als het Belgische bedrijven betreft, of over een btw-nummer als het buitenlandse bedrijven zijn.
```

### flemish-vlarema-2012 p-f53b9a1e3c385021bcc45eb5 (cited by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1)

```text
Bijlage VIII bij het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en tot wijziging van diverse andere besluiten
Bijlage VIII. Lijst van milieu-inbreuken, in uitvoering van de artikelen 16.1.2, 1°, f) en 16.4.27, derde lid, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid
Enig artikel. Het niet voldoen aan of het geen gevolg geven aan de onderstaande wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, wordt beschouwd als een milieu-inbreuk :
Artikel
Wettelijke verplichting
3.2.1.1, § 6
Het gedeelte van de kostprijs van een product dat wordt doorgerekend om de kosten te dekken die verbonden zijn aan de uitvoering van de aanvaardingsplicht, moet zichtbaar worden vermeld op de factuur, tenzij het anders is bepaald in dit besluit, in de milieubeleidsovereenkomst of in het individuele afvalpreventie- en afvalbeheerplan.
3.2.1.1, § 7
De eindverkoper van producten waarvoor de aanvaardingsplicht geldt, moet op een duidelijk zichtbare plaats in elk van zijn verkooppunten een bericht aanbrengen waarop onder de titel "AANVAARDINGSPLICHT" is aangegeven op welke wijze hij voldoet aan de bepalingen van dit besluit en op welke wijze de koper zich kan ontdoen van zijn afgedankte product. Ook bij verkoop buiten een verkoopsruimte moet de consument daarover geïnformeerd worden.
3.2.1.2, § 1
De wijze waarop aan de aanvaardingsplicht wordt voldaan, wordt vastgelegd in een van de volgende documenten : 1° een individueel afvalpreventie- en afvalbeheerplan dat door de producenten ter goedkeuring aan de OVAM wordt voorgelegd volgens de voorwaarden, vermeld in paragraaf 2 en onderafdeling 3.2.3; 2° een milieubeleidsovereenkomst als vermeld in het decreet van 15 juni 1994 betreffende de milieubeleidsovereenkomsten volgens de voorwaarden, vermeld in paragraaf 2 en onderafdeling 3.2.2.
3.2.1.2, § 2, eerste lid
Het individuele afvalpreventie- en afvalbeheerplan of de milieubeleidsovereenkomst bevat in elk geval : 1° maatregelen voor de kwalitatieve en kwantitatieve preventie en het hergebruik; 2° maatregelen voor de selectieve inzameling van de afvalstoffen; 3° maatregelen voor de optimale verwerking van de afvalstoffen; 4° maatregelen voor een goede registratie van de afvalstoffenstromen en onderbouwing van het behalen van de doelstellingen; 5° maatregelen voor de vergoeding van de rechtspersonen van publiek recht, van de kringloopcentra of van andere inzamelplaatsen; 6° maatregelen voor de sensibilisering van de diverse doelgroepen; 7° maatregelen voor eigen controlesystemen op de maatregelen, vermeld in 1° tot en met 6° ; 8° bepalingen over de rapportering aan de OVAM met betrekking tot alle maatregelen, vermeld in 1° tot en met 7° ; 9° maatregelen voor de financiering van de inzameling en de verwerking.
3.2.1.2, § 2, derde lid
Voor huishoudelijke afvalstoffen bevat het individuele afvalpreventie- en afvalbeheerplan of de milieubeleidsovereenkomst bovendien een financiële zekerheid die overeenstemt met de geschatte kosten voor het overnemen door het Vlaamse Gewest van de aanvaardingsplicht gedurende zes maanden. In een milieubeleidsovereenkomst kunnen andere zekerheden overeengekomen worden om de voortgang van de verbintenissen uit de overeenkomst te garanderen.
3.2.1.3, § 1
De producent waarvoor de aanvaardingsplicht geldt, moet jaarlijks rapporteren aan de OVAM over de wijze waarop hij uitvoering geeft aan de aanvaardingsplicht. De producent kan een organisatie aanduiden om de rapportage uit te voeren. Voor de rapportering geldt dat : 1° de cijfergegevens die in het kader van de aanvaardingsplicht aan de OVAM worden verstrekt, worden gevalideerd door een onafhankelijke keuringsinstelling;
2° de cijfergegevens van inzamelaars, afvalstoffenhandelaars of -makelaars en verwerkers die in het kader van de aanvaardingsplicht aan het beheersorganisme of de producent worden geleverd, worden gevalideerd door een onafhankelijke keuringsinstelling;
3° de cijfergegevens die in het kader van de aanvaardingsplicht door de producenten aan het beheersorganisme worden verstrekt, worden gevalideerd door een onafhankelijke keuringsinstelling. Het beheersorganisme of een door dat organisme aangestelde derde kan die taak overnemen, op voorwaarde dat alle leden minstens eenmaal om de drie jaar gecontroleerd worden en het beheersorganisme over die actie en de resultaten jaarlijks aan de OVAM rapporteert;
4° van verplichtingen, vermeld in punt 1°, 2° en 3°, kan worden afgeweken in een milieubeleidsovereenkomst of in een individueel afvalpreventie- en afvalbeheerplan als de kwaliteit van de cijfergegevens op een andere manier gegarandeerd kan worden.
```

### flemish-vlarema-2012 p-e55e1b1b09a8420a0375fb03 (context by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1)

```text
3.2.1.3, § 2
De producenten, eindverkopers, tussenhandelaars en beheersorganismen verstrekken aan de OVAM alle informatie die de OVAM nuttig acht voor de evaluatie van de doelstellingen en voor de controle van de uitgebreide producentenverantwoordelijkheid, vermeld in hoofdstuk 3 en 5 en in artikel 21 van het Materialendecreet. Als de partijen dat nodig achten, wordt een systeem uitgewerkt dat confidentialiteit garandeert.
3.2.2.1
Een milieubeleidsovereenkomst kan onder de volgende voorwaarden gesloten worden :
1° de milieubeleidsovereenkomst, vermeld in het decreet van 15 juni 1994 betreffende de milieubeleidsovereenkomsten, wordt gesloten door de overkoepelende representatieve organisaties van ondernemingen waarvan de producent, de eindverkoper en de tussenhandelaar lid zijn. Elke betrokken overkoepelende representatieve organisatie van ondernemingen tekent daarbij voor de engagementen die voortvloeien uit de wettelijke verplichtingen van haar leden;
2° er wordt een beheersorganisme opgericht dat de taken uitoefent in naam van de representatieve organisaties. Van de verplichting tot de oprichting van een beheersorganisme kan alleen afgeweken worden als de overkoepelende representatieve organisaties van alle actoren,vermeld in punt 1°, aantonen dat ze via een ander gezamenlijk orgaan dezelfde resultaten kunnen behalen. Dat orgaan moet voldoen aan dezelfde verplichtingen als een beheersorganisme;
3° het beheersorganisme legt uiterlijk zes maanden na de publicatie van de milieubeleidsovereenkomst een beheerplan voor de looptijd van de milieubeleidsovereenkomst ter goedkeuring voor aan de OVAM, waarin het aangeeft hoe het de bepalingen van de overeenkomst zal uitvoeren. Het beheerplan bevat minimaal de uitvoeringsvoorwaarden van de bepalingen in de milieubeleidsovereenkomst overeenkomstig artikel 3.2.1.2, § 2. Het beheersorganisme legt jaarlijks voor 1 oktober een actualisatie voor het volgende kalenderjaar ter goedkeuring voor;
4° het beheersorganisme legt uiterlijk zes maanden na de publicatie van de milieubeleidsovereenkomst een financieel plan, inclusief de berekening van eventuele bijdragen voor de looptijd van de milieubeleidsovereenkomst, voor advies voor aan de OVAM. Het beheersorganisme legt jaarlijks voor 1 oktober een actualisatie voor het volgende kalenderjaar ter advies voor;
5° als het beheersorganisme de inzameling en verwerking organiseert moet het de lastenboeken voor inzameling en verwerking door de OVAM laten goedkeuren. Elke wijziging in de lastenboeken moet vooraf goedgekeurd worden;
6° de OVAM zal namens het gewest de rol van waarnemer vervullen in de raad van bestuur en de algemene vergadering van het beheersorganisme. De OVAM ontvangt de uitnodigingen daarvoor en verslagen daarvan op tijd; 7° het beheersorganisme mag de toetreding van geen enkele onderneming weigeren waarop de aanvaardingsplicht, vermeld in de milieubeleidsovereenkomst, van toepassing zou kunnen zijn. Het beheersorganisme kan van die verplichting afwijken als er ernstige redenen zijn en na de goedkeuring van de OVAM; 8° op verzoek van de OVAM organiseert het beheersorganisme overleg met de representatieve organisaties van alle actoren die bij de uitvoering van de aanvaardingsplicht betrokken zijn. In het eerste lid, 3°, 4° en 5°, wordt een onderscheid gemaakt tussen huishoudelijke, met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen en bedrijfsafvalstoffen. Daarvan kan worden afgeweken met toestemming van de OVAM.
3.2.2.2, § 1
Alle documenten die in het kader van de uitvoering van een milieubeleidsovereenkomst moeten worden opgesteld en die van strategisch belang zijn, worden ter goedkeuring voorgelegd aan de OVAM. Dat zijn ten minste het beheersplan, de lastenboeken en het communicatieplan. De OVAM heeft één maand de tijd om die documenten al dan niet goed te keuren. Als de OVAM geen beslissing neemt binnen die periode, worden de documenten geacht goedgekeurd te zijn. Als de OVAM om aanvullende informatie verzoekt, kan de termijn maximaal met één maand worden verlengd. Die termijn gaat in vanaf de datum van de ontvangst van alle opgevraagde informatie. Als de OVAM de documenten afkeurt, moet een aangepast voorstel opnieuw voorgelegd worden voor goedkeuring. Een voorstel kan niet worden uitgevoerd zonder de goedkeuring van de OVAM.
3.2.2.2, § 2, eerste zin
In afwijking van paragraaf 1 worden het financieel plan en de toetredingsovereenkomst voor advies voorgelegd.
3.2.3.4.
De houder van de goedkeuring, vermeld in artikel 3.2.3.2, 3°, is verplicht om, wijzigingen van de volgende gegevens in zijn dossier onmiddellijk mee te delen aan de OVAM met een aangetekende brief :
1° naam, rechtsvorm, zetel en nummer van het handelsregister of een overeenstemmend registratie- en btw-nummer;
2° zijn woonplaats, adres of fax- en telefoonnummer en, in voorkomend geval, adres, fax- en telefoonnummer van de maatschappelijke zetels, de administratieve zetels en de exploitatiezetels of van de standplaats binnen het Vlaamse Gewest;
3° het voorwerp van het goedgekeurde individuele afvalpreventie- en afvalbeheerplan;
4° de verbintenissen in het goedgekeurde individuele afvalpreventie- en afvalbeheerplan.
```

### flemish-vlarema-2012 p-6787c9fcd6ace813eaa70971 (context by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1)

```text
3.4.10.1.
Voor landbouwfolies wordt de uitgebreide producentenverantwoordelijkheid ingevuld door middel van een collectief plan als vermeld in afdeling 3.3, dat de betrokken producenten en gebruikers moeten opstellen tegen 1 januari 2013.
3.4.10.3.
Het collectieve plan moet minstens de volgende elementen bevatten :
1° de vermelding van de vertegenwoordigers van de producenten en van de gebruikers;
2° een analyse van de productketen :
a) een beschrijving van de soorten en hoeveelheden landbouwfolies die op de markt worden gebracht en die vrijkomen als afvalstof;
b) een beschrijving van de producenten en gebruikers van landbouwfolies;
c) een beschrijving van de huidige situatie op het vlak van inzameling en verwerking;
d) een opsomming van de ontbrekende informatie in de analyse;
3° de concrete engagementen, enerzijds van de producenten en invoerders, anderzijds van de vertegenwoordigers van de land- en tuinbouwers, op het vlak van :
a) de vervollediging van de analyse;
b) hun bijdragen aan de doelstellingen.
3.4.11.1, eerste lid
Voor verpakte verbruiksgoederen die door de minister worden aangeduid als goederen die vaak terug te vinden zijn in het zwerfvuil, wordt de uitgebreide producentenverantwoordelijkheid ingevuld door de verplichting voor de betrokken producenten om te beschikken over een collectief plan als vermeld in afdeling 3.3, dat de betrokken producenten moeten opstellen tegen 1 januari 2013.
3.4.12.1, eerste lid
Voor de gebruikte injectienaalden, vermeld in artikel 5.2.2.1, 11°, wordt de uitgebreide producentenverantwoordelijkheid ingevuld door middel van een collectief plan als vermeld in afdeling 3.3, dat de betrokken producenten moeten opstellen tegen 1 januari 2013.
3.4.13.1, eerste lid
Voor gebruikte wegwerpluiers wordt de uitgebreide producentenverantwoordelijkheid ingevuld door middel van een collectief plan als vermeld in afdeling 3.3, dat de betrokken producenten moeten opstellen tegen 1 januari 2013.
5.2.3.1, § 6
```

### flemish-vlarema-2012 p-56d4f60618900aa840de1e5d (cited by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1)

```text
De lijst van medische afvalstoffen, vermeld in paragraaf 3, aangevuld met alle aanvullende risicohoudende en niet-risicohoudende medische afvalstoffen, vermeld in paragraaf 4 en 5, moet binnen elke instelling voor geneeskunde en elke geneeskundige praktijk ter beschikking worden gesteld van de toezichthouder en van elke persoon die betrokken is bij de productie en de behandeling van medische afvalstoffen.
5.2.4.3, § 6, eerste zin
Het erkende centrum voor het depollueren, ontmantelen en vernietigen van afgedankte voertuigen verleent alle informatie die in het kader van de aanvaardingsplicht, vermeld in onderafdeling 3.4.2, moet worden bijgehouden of verstrekt, aan de voertuigproducenten of aan degenen die door hen zijn aangesteld.
5.2.4.3, § 6, laatste zin
Het chassisnummer van een afgedankt voertuig dat het erkende centrum voor het depollueren, ontmantelen en vernietigen van afgedankte voertuigen verlaat, wordt voorafgaandelijk meegedeeld aan het beheersorganisme.
5.2.4.3, § 7
Op elk moment moet op verzoek van de toezichthouder een geactualiseerde lijst kunnen worden voorgelegd van de afgedankte voertuigen, alsook van de afvalstoffen en materialen die aanvaard werden of van de hand gedaan werden, en die aanwezig zijn op de inrichting.
5.2.4.3, § 8
Het erkende centrum voor het depollueren, ontmantelen en vernietigen van afgedankte voertuigen verleent op uitdrukkelijk verzoek van de OVAM de volgende gegevens in verband met de materialenstroom, waarbij het gewicht wordt uitgedrukt in kilogram :
1° een overzicht van de aangevoerde afgedankte voertuigen met vermelding van het aantal, het totaalgewicht per categorie M1 of N1, en lijsten van de chassisnummers;
2° een overzicht van de afgevoerde afgedankte voertuigen, met vermelding van het aantal, het totaalgewicht per categorie M1 of N1, en de lijsten van de chassisnummers;
3° een overzicht van de afgevoerde materialen volgens hun gewicht en totaal per bestemming.
5.2.4.7, § 2, eerste lid, 1°
Onverwijld wijzigingen van de gegevens, vermeld in artikel 5.2.4.5, aan de OVAM te melden;
5.2.8.3.
Bedrijven die pcb's verwerken, delen de hoeveelheid, de oorsprong en de aard van de aan hen geleverde pcb's, mee aan de OVAM. Ze houden die gegevens ook ter inzage van de lokale overheid en de bevolking.
5.2.8.4, § 1, 1° tot en met 3°
De houder van apparaten die pcb's bevatten, moet :
1° als dat nog niet eerder gebeurd is met toepassing van het koninklijk besluit van 9 juli 1986 tot reglementering van de stoffen en preparaten die polychloorbifenylen en polychloorterfenylen bevatten, of van het besluit van de Vlaamse Regering van 17 maart 2000 houdende vaststelling van het verwijderingsplan voor pcb-houdende apparaten en de daarin aanwezige pcb's, zo snel mogelijk ten minste de volgende gegevens bezorgen aan de OVAM :
a) zijn naam en adres;
```

### flemish-vlarema-2012 p-75176f4ffdc500ea78d222c6 (cited by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1)

```text
b) plaats en omschrijving van de apparaten die pcb's bevatten en die hij in zijn bezit heeft, alsook de hoeveelheden pcb's in die apparaten;
c) de hoeveelheden pcb's die hij in zijn bezit heeft;
d) de hoeveelheden gebruikte pcb's die hij in zijn bezit heeft;
e) data en soorten behandeling of vervanging die worden uitgevoerd of overwogen.
Als die kennisgeving eerder is gedaan met toepassing van het besluit van 9 juli 1986 of van 17 maart 2000, worden daarbij de eventuele wijzigingen vermeld ten aanzien van de vroegere kennisgeving;
2° de OVAM op de hoogte brengen van elke wijziging in de situatie, vermeld in 1° ; 3° ervoor zorgen dat elk apparaat dat meer dan 1 liter pcb's bevat, wordt voorzien van een etiket. Een soortgelijk etiket moet ook worden aangebracht op de deuren van lokalen waar dat apparaat zich bevindt. Voor sterkstroomcondensatoren geldt de drempel van 1 liter voor het totaal van de afzonderlijke onderdelen van een gecombineerd toestel. Apparaten waarvan redelijkerwijze mag worden aangenomen dat de vloeistoffen daarin tussen 0,05 en 0,005 gewichtsprocenten pcb's bevatten, mogen worden voorzien van een etiket met de vermelding "verontreinigd met pcb's < 0,05 %".
5.2.8.4. § 2
Elke wijziging van de informatie, verstrekt overeenkomstig paragraaf 1, 1° en 2°, moet binnen drie maanden schriftelijk aan de OVAM worden meegedeeld.
5.2.10.3, § 1, eerste zin
De beheerder van een haven stelt een passend plan op voor de ontvangst en verwerking van scheepsafval.
5.2.10.3, § 5
De beheerders van de zeehavens, van de waterwegen en van de vissershavens moeten door een onafhankelijke bedrijfsrevisor een audit laten uitvoeren, waarbij wordt toegezien op de correcte uitvoering van het kostendekkingssysteem, zoals uitgewerkt in het plan voor de ontvangst en verwerking van scheepsafval. De resultaten van de audit moeten bezorgd worden aan de OVAM :
1° voor de beheerders van de zeehavens jaarlijks, uiterlijk op 1 maart van het volgende jaar;
2° voor de beheerders van de waterwegen en van de vissershavens, voor de periode van de drie voorafgaande boekjaren, samen met het nieuwe ontwerp van plan voor de ontvangst en verwerking van scheepsafval. De beheerders van de jachthavens die zeegaande vaartuigen ontvangen, moeten een overzicht geven van de inkomsten en uitgaven die betrekking hebben op het kostendekkingssysteem, zoals uitgewerkt in het plan voor ontvangst en verwerking van scheepsafval. Het overzicht moet bezorgd worden aan de OVAM samen met het nieuwe ontwerp van plan voor de ontvangst en verwerking van scheepsafval en loopt over de drie voorafgaande boekjaren.
5.2.10.4, § 3, eerste zin
In geval van significante veranderingen in de werking van de haven, moet de beheerder van de haven dat onmiddellijk melden aan de OVAM met een aangetekende brief.
5.2.10.5.
De beheerder van de haven zorgt ervoor dat aan elke havengebruiker de volgende informatie wordt verstrekt :
1° een korte verwijzing naar het fundamentele belang van een behoorlijke afgifte van scheepsafval en ladingresiduen;
2° de locatie van de vaste havenontvangstvoorzieningen, met tekening/kaart;
```

### flemish-vlarema-2012 p-a9f41fd17cc5d2d1da611408 (context by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1)

```text
3° een lijst van gewoonlijk verwerkte soorten scheepsafval en ladingresiduen;
4° een lijst van contactadressen, exploitanten en geboden diensten;
5° een beschrijving van de aanmeldingsprocedure;
6° een beschrijving van de afgifteprocedures;
7° een beschrijving van het tariefsysteem;
8° een beschrijving van de procedures voor het melden van vermeende tekortkomingen van havenontvangstvoorzieningen;
9° een beschrijving van de procedure voor het aanvragen van een vrijstelling van de afgifteplicht, de aanmelding en de financiële bijdrage.
5.2.10.6, § 4
De aanmeldingsformulieren die de aangewezen instanties in het kader van deze procedure ontvangen, moeten gedurende een termijn van drie jaar bijgehouden worden.
5.2.11.4, § 1, eerste zin
De havenbeheerders die binnenschepen ontvangen en de waterwegbeheerders stellen een passend plan op voor de ontvangst en verwerking van scheepsafval, restlading, overslagresten, ladingsrestanten en waswater.
5.2.11.5, derde lid, eerste zin
Bij significante veranderingen in de werking van het netwerk van ontvangstinrichtingen moeten de havenbeheerders die binnenschepen ontvangen, en de waterwegbeheerders dat onmiddellijk meedelen aan de OVAM met een aangetekende brief.
5.2.11.6.
De havenbeheerders die binnenschepen ontvangen, en de waterwegbeheerders zorgen ervoor dat voor de binnenschepen de volgende informatie beschikbaar is :
1° een korte verwijzing naar het fundamentele belang van een behoorlijke afgifte van scheepsafval;
2° de locatie van de vaste ontvangstvoorzieningen, met een tekening of kaart;
3° een lijst van de afvalstromen die worden aanvaard;
4° een lijst van contactadressen, exploitanten en geboden diensten;
5° een beschrijving van de afgifteprocedures en van het tariefsysteem;
```

### flemish-vlarema-2012 p-873fb0821dd13c858368ac09 (context by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1)

```text
12° bouwstof: materiaal dat, naargelang de toepassing en voor zover beschikbaar, voldoet aan bouwtechnische geharmoniseerde Europese normen of standaarden, standaardbestekken, voorschriften van de Vlaamse overheid, gestandaardiseerde bouwtechnische specificaties of andere bouwtechnische voorschriften;
13° brandstofresten: afval van reguliere brandstoffen die zijn bestemd voor het aandrijven van motoren, al dan niet vermengd met afvalolie;
14° brekerzeefzand : zand dat afkomstig is van het zeven, voorafgaand aan het breken van puin met uitzondering van asfaltpuin en freesasfalt;
15° calorische waarde : stookwaarde bij constante druk of onderste verbrandingswaarde nat;
15/1° categorie 3-materiaal: categorie 3-materiaal als vermeld in artikel 10 van de verordening (EG) 1069/2009 van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot intrekking van verordening (EG) nr. 1774/2002;
15°/2 CMA: compendium voor de monsterneming en analyse in het kader van het Materialendecreet en het Bodemdecreet als vermeld in het VLAREL
16° compost : het stabiele, gehygiëniseerde en humusrijke eindproduct van de compostering van selectief ingezameld organisch-biologisch afval en ander biologisch materiaal;
17° compostering : gecontroleerd proces waarbij in aanwezigheid van zuurstof, door natuurlijke opwarming als gevolg van microbiële afbraakprocessen, organisch-biologisch afval en organisch-biologisch materiaal onder gecontroleerde omstandigheden worden omgezet in een gehygiëniseerd, gestabiliseerd en gehomogeniseerd product dat als bodemverbeterend middel kan worden gebruikt. Het composteerproces kan voorafgegaan worden door een anaerobe vergistingsstap;
18° recyclagepark : een met toepassing van titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid vergunde inrichting waar particulieren en eventueel ook bedrijven onder toezicht op vastgestelde dagen en uren bepaalde gesorteerde huishoudelijke afvalstoffen en eventueel met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen kunnen deponeren;
19° dierlijke en plantaardige vetten en oliën : alle eetbare dierlijke of plantaardige oliën en vetten, en een mengsel ervan, die geschikt zijn om aangewend te worden bij het frituren van voedingsmiddelen, als vermeld in het koninklijk besluit van 22 januari 1988 betreffende het gebruik van eetbare oliën en voedingsvetten bij het frituren van voedingsmiddelen, door huishoudens of professionele gebruikers;
20° digestaat : het eindproduct van de anaerobe vergisting van selectief ingezameld organisch-biologisch afval, eventueel samen met mest of energiegewassen, met inbegrip van de nabehandeling;
21° drukwerk : dagbladen, weekbladen, maandbladen, tijdschriften, periodieken, gratis regionale pers, gratis publicaties, telefoongidsen en reclamedrukwerk die verdeeld worden in het Vlaamse Gewest;
22° eindverkoper : iedere natuurlijke persoon of rechtspersoon die in het Vlaamse Gewest producten te koop aanbiedt aan de consument;
23° elektrische en elektronische apparatuur, afgekort EEA: apparaten die om naar behoren te werken, afhankelijk zijn van elektrische stromen of elektromagnetische velden en apparaten voor het opwekken, overbrengen en meten van die stromen en velden, die bedoeld zijn voor gebruik met een spanning van maximaal 1000 volt bij wisselstroom en 1500 volt bij gelijkstroom en die onderworpen zijn aan de aanvaardingsplicht, vermeld in artikel 3.4.4.1;
23° /1 elektronische melding: elke melding die voldoet aan de voorwaarden, vermeld in artikel 2281 van het Burgerlijk Wetboek, via de elektronische webloketten op de website van de OVAM;
24° EURAL-code : een code uit de lijst van afvalstoffen, vermeld in bijlage 2.1;
25° financieringsovereenkomst: een lenings-, lease-, huur- of afbetalingsovereenkomst of een regeling met betrekking tot enig product, ongeacht of volgens die overeenkomst of regeling, dan wel volgens een aanvullende overeenkomst of regeling, eigendomsoverdracht van het product zal of kan plaatsvinden;
25° /1 folies: folies die worden gebruikt als secundaire verpakking of tertiaire verpakking;
25°/2 gehalte gerecycleerde kunststoffen, uitgedrukt in procent: het gehalte aan gerecycleerde kunststoffen in een materiaal of product wordt bepaald als de verhouding van de massa gerecycleerde kunststoffen tot de totale massa kunststoffen in het materiaal of product, vermenigvuldigd met 100;
25°/3 gemengd bouw- en sloopafval: de fractie van het bouw- en sloopafval die niet gescheiden wordt aangeboden of ingezameld;
```

### flemish-vlarema-2012 p-aa31101884c11e8409b33408 (cited by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1)

```text
26° geneeskundige of diergeneeskundige behandeling : elke behandeling, met of zonder instrumenten, die erop gericht is de lichamelijke en de geestelijke gezondheid van de mens of van het dier te bevorderen of te controleren. Medisch onderzoek in laboratoria en alle behandelingen in mortuaria, in onderzoeksinrichtingen, in bloedtransfusiecentra en in instellingen voor forensische geneeskunde worden ook als een geneeskundige of diergeneeskundige behandeling beschouwd;
27° geneeskundige praktijk : elke praktijk of groepspraktijk van een arts, tandarts, dierenarts of van een andere zelfstandige beoefenaar van een geneeskundig beroep, waar geneeskundige of diergeneeskundige behandelingen worden verstrekt of die de basis vormt voor de niet-georganiseerde thuisverzorging, alsook alle organisaties voor thuisverzorging, alle dierenklinieken en alle instellingen voor verzorging, vermeld in 43°, en alle andere psychiatrische ziekenhuizen dan de psychiatrische ziekenhuizen, vermeld in 42° ;
28° gerecycleerde brokken : brokken die afkomstig zijn van afgebroken, al dan niet gewapende betonmassieven, of van herwonnen steen of herwonnen bewerkte breuksteen, of van afgebroken baksteenmassieven;
29° gerecycleerde granulaten : granulaten die ontstaan door mechanische behandeling van anorganisch materiaal dat afkomstig is van bouwkundige constructies, zoals betongranulaat, asfaltgranulaat, menggranulaat,
metselwerkgranulaat, gerecycleerde brokken, brekerzand van asfalt, brekerzeefzand, sorteerzeefgranulaat en sorteerzeefzand en die gecertificeerd zijn volgens het eenheidsreglement gerecycleerde granulaten;
30° gft-afval: het keuken- en tuinafval dat afkomstig is van het gescheiden ingezamelde organische deel van het huishoudelijk afval. Het omvat composteerbaar keukenafval en etensresten en het gedeelte van het tuinafval dat bestaat uit niet-houtig, fijn materiaal;
31° gratis publicaties : elk drukwerk dat gratis verspreid wordt en dat geen reclamedrukwerk of gratis regionale pers is;
32° gratis regionale pers : alle drukwerk met vast verschijningsritme dat gratis verspreid wordt, met uitsluiting van het drukwerk dat uitgaat van een adverteerder of een daartoe opgerichte groep van adverteerders, waarin op jaarbasis minimaal 30 % van de gedrukte oppervlakte besteed wordt aan artikelen met algemene informatie;
33° groenafval : het composteerbaar organisch afval dat onder meer vrijkomt in tuinen, plantsoenen, parken, oevers van waterlopen en wegbermen en natuurgebieden;
34° grofvuil : afvalstoffen die ontstaan door de normale werking van een particuliere huishouding, en de vergelijkbare afvalstoffen die door hun omvang, hun aard of hun gewicht niet in de recipiënt voor huisvuilophaling kunnen worden geborgen en die huis aan huis worden ingezameld, alsook de restfractie die overblijft voor verbranden of storten na aanbieding in het recyclagepark;
35° grondstoffen : bijproducten of materialen die het einde van de afvalfase hebben bereikt, overeenkomstig artikel 36, 37 of 39 van het Materialendecreet;
36° grondstoffenproducent : elke natuurlijke persoon of rechtspersoon waarvan de activiteit bijproducten of materialen die het einde van de afvalfase hebben bereikt, voortbrengt, overeenkomstig artikel 36, 37 of 39 van het Materialendecreet;
37° grondstoffengebruiker : elke natuurlijke of rechtspersoon die bijproducten of materialen die het einde van de afvalfase hebben bereikt, overeenkomstig artikel 36, 37 of 39 van het materialendecreet, inzet in zijn procesvoering;
38° ...;
39° ...;
40° houder van pcb-houdende apparaten : de natuurlijke persoon of rechtspersoon die pcb's of een pcb-houdend apparaat in zijn bezit heeft;
40° /1 huishoudelijk restafval: de fractie van huishoudelijke afvalstoffen die niet selectief wordt aangeboden of ingezameld, inclusief niet-selectief ingezameld afval van straatvuilnisbakjes in beheer van de gemeenten of intergemeentelijke samenwerkingsverbanden, alsook het straat- en veegvuil en het afval van het opruimen van sluikstorten;
40° /2 in hoofdzaak residentiële gebouwen: gebouw of gebouwen waarvan de woonfunctie ten minste zesenzestig procent omvat van het totale betrokken bouwvolume; het betrokken bouwvolume is de som van de bouwvolumes van alle gebouwen opgenomen in dezelfde omgevingsvergunning;
41° ingedeelde inrichting : een inrichting waar een activiteit wordt uitgeoefend die is opgenomen in de indelingslijst, vermeld in 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
42° instelling voor geneeskunde : alle openbare en private ziekenhuizen, met uitzondering van de psychiatrische ziekenhuizen, alle poliklinieken, alle vaste of mobiele instellingen en eenheden of inrichtingen die geneeskundige behandelingen verstrekken aan ambulante of bedlegerige patiënten, alle psychiatrische ziekenhuizen op de campus van een ziekenhuis die behoren tot dezelfde inrichtende macht, alle rust- en verzorgingstehuizen op de campus van een ziekenhuis en die behoren tot dezelfde inrichtende macht en niet onder de erkenning van een rusthuis vallen, alle psychiatrische verzorgingstehuizen die gelegen zijn op de campus van een ziekenhuis en behoren tot dezelfde inrichtende macht, alle laboratoria en onderzoeksinrichtingen die, intern of extern aan een instelling verbonden, voor die instellingen en voor geneeskundige praktijken onderzoeken verrichten, alle laboratoria van de farmaceutische nijverheid, alle mobiele of vaste bloedtransfusiecentra, alle mortuaria waar lijkverzorging wordt uitgevoerd, en alle instellingen voor forensische geneeskunde;
```

### flemish-vlarema-2012 p-36a3d93033e508f43fe5eac7 (context by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1)

```text
43° instelling voor verzorging : alle andere rust- en verzorgingstehuizen dan de rust- en verzorgingstehuizen, vermeld in 42°, alle rusthuizen, al dan niet met rvt-woongelegenheid, alle dagverzorgingscentra en alle andere psychiatrische verzorgingstehuizen dan de psychiatrische verzorgingstehuizen, vermeld in 42° ;
44° inzamelaar : de natuurlijke persoon of rechtspersoon die overgaat tot de inzameling van afvalstoffen;
44° /1 keukenafval en etensresten: alle voedselresten, met inbegrip van afgewerkte bak- en braadolie afkomstig van restaurants, cateringfaciliteiten en keukens, met inbegrip van centrale keukens en keukens van huishoudens;
45° kga : klein gevaarlijk afval van huishoudelijke oorsprong en van vergelijkbare bedrijfsmatige oorsprong als vermeld in punt 54°;
46° kringloopcentrum : een door de OVAM erkende rechtspersoon die over een inzamelingsdienst, sortering en verkoopsruimte beschikt en die in een binnen zijn erkenning afgebakend verzorgingsgebied potentieel herbruikbare goederen inzamelt, opslaat, sorteert, herstelt en verkoopt met producthergebruik als doel;
47° kunststof: een polymeer in de zin van artikel 3, lid 5, van Verordening (EG) nr. 1907/2006 van 18 december 2006 van het Europees Parlement en de Raad inzake de registratie en beoordeling van en de autorisatie en beperkingen ten aanzien van chemische stoffen (REACH), tot oprichting van een Europees Agentschap voor chemische stoffen, houdende wijziging van Richtlijn 1999/45/EG en houdende intrekking van Verordening (EEG) nr. 793/93 van de Raad en Verordening (EG) nr. 1488/94 van de Commissie alsmede Richtlijn 76/769/EEG van de Raad en de Richtlijnen 91/155/EEG, 93/67/EEG, 93/105/EG en 2000/21/EG van de Commissie, waaraan additieven of andere stoffen kunnen zijn toegevoegd en dat als een structureel hoofdbestanddeel van eindproducten kan worden gebruikt;
48° landbouwfolie : kunststoffolie die wordt gebruikt in het kader van een landbouw, tuinbouw- of veeteeltactiviteit, met uitzondering van verpakkingen als vermeld in het samenwerkingsakkoord van 4 november 2008 betreffende de preventie en het beheer van verpakkingsafval;
49° ...;
50° Materialendecreet : het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
50° /1 matrassen: producten die bestemd zijn om op te slapen en te rusten, die geschikt zijn voor het gebruik door de mens voor een lange periode, die bestaan uit een sterke hoes, gevuld met kernmaterialen, en die kunnen worden geplaatst op een bestaande ondersteunende bedstructuur, inclusief toppers. Een topper is een dunne matras die bovenop de normale matras wordt gelegd;
51° medisch afval : een bijzondere afvalstof die bestaat uit alle afvalstoffen, ongeacht de aard, het voorkomen of de samenstelling, die afkomstig zijn van geneeskundige of diergeneeskundige behandelingen;
52° menggranulaat : granulaat dat afkomstig is van het breken van metselwerk en beton, zodat het mengsel een minimaal gehalte aan beton bevat;
53° meststof of bodemverbeterend middel : elke stof waaraan een specifieke werking ter bevordering van de plantaardige productie wordt toegeschreven als vermeld in de federale wetgeving betreffende de handel in meststoffen en bodemverbeterende middelen en teeltsubstraten;
54° met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen : bedrijfsafvalstoffen van vergelijkbare aard, samenstelling en hoeveelheid als huishoudelijke afvalstoffen, die ontstaan ten gevolge van activiteiten die van dezelfde aard zijn als activiteiten van de normale werking van een particuliere huishouding;
55° metselwerkgranulaat : granulaat dat afkomstig is van het breken van metselwerk;
56° milieutechnische eenheid : de milieutechnische eenheid, vermeld in artikel 1.1.2 van titel II van het VLAREM;
57° decreet betreffende de omgevingsvergunning : het decreet van 25 april 2014 betreffende de omgevingsvergunning;
58° minister : de Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid;
59° niet-vormgegeven bouwstof : bouwstof die niet aan alle criteria van een vormgegeven bouwstof voldoet;
60° olie : alle soorten smeerolie of industriële olie, op minerale, synthetische, plantaardige of dierlijke basis, in het bijzonder olie voor verbrandingsmotoren, transmissiesystemen, alsook olie voor machines, turbines, warmteoverdracht en hydraulische systemen met uitzondering van pcb-oliën;
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-34fc72a794ef32b0eb20e226 (context by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1)

```text
19° verordening (EU) nr. 1179/2012 van de Commissie van 10 december 2012 tot vaststelling van criteria die bepalen wanneer kringloopglas overeenkomstig Richtlijn 2008/98/EG van het Europees Parlement en de Raad niet langer als afval wordt aangemerkt;
20° verordening (EU) nr. 715/2013 van de Commissie van 25 juli 2013 tot vaststelling van criteria die bepalen wanneer koperschroot overeenkomstig Richtlijn 2008/98/EG van het Europees Parlement en de Raad niet langer als afval wordt aangemerkt;
21° verordening (EU) nr. 1257/2013 van het Europees Parlement en de Raad van 20 november 2013 inzake scheepsrecycling, en tot wijziging van Verordening (EG) nr. 1013/2006 en van Richtlijn 2009/16/EG;
22° verordening (EU) nr. 511/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende voor gebruikers bestemde nalevingsmaatregelen uit het Protocol van Nagoya inzake toegang tot genetische rijkdommen en de eerlijke en billijke verdeling van voordelen voortvloeiende uit hun gebruik in de Unie;
23° verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006;
24° verordening (EU) nr. 1143/2014 van het Europees Parlement en de Raad van 22 oktober 2014 betreffende de preventie en beheersing van de introductie en verspreiding van invasieve uitheemse soorten;
25° verordening (EU) nr. 1357/2014 van de Commissie van 18 december 2014 ter vervanging van bijlage III bij Richtlijn 2008/98/EG van het Europees Parlement en de Raad betreffende afvalstoffen en tot intrekking van een aantal richtlijnen;
26° verordening (EU) 2017/852 van het Europees Parlement en de Raad van 17 mei 2017 betreffende kwik, en tot intrekking van Verordening (EG) nr. 1102/2008;
27° uitvoeringsverordening (EU) 2018/2066 van de Commissie van 19 december 2018 inzake de monitoring en rapportage van de emissies van broeikasgassen overeenkomstig Richtlijn 2003/87/EG van het Europees Parlement en de Raad en tot wijziging van Verordening (EU) nr. 601/2012 van de Commissie;
28° verordening (EU) 2019/1021 van het Europees Parlement en de Raad van 20 juni 2019 betreffende persistente organische verontreinigende stoffen;
29° gedelegeerde verordening (EU) 2019/1666 van de Commissie van 24 juni 2019 tot aanvulling van Verordening (EU) 2017/625 van het Europees Parlement en de Raad wat betreft de voorwaarden voor de monitoring van het vervoer en de aankomst van zendingen van bepaalde goederen van de grenscontrolepost van aankomst tot de inrichting op de plaats van bestemming in de Unie;
30° verordening (EU) 2024/573 van het Europees Parlement en de Raad van 7 februari 2024 betreffende gefluoreerde broeikasgassen, tot wijziging van Richtlijn (EU) 2019/1937 en tot intrekking van Verordening (EU) nr. 517/2014;
31° verordening (EU) 2024/590 van het Europees Parlement en de Raad van 7 februari 2024 betreffende stoffen die de ozonlaag afbreken, en tot intrekking van Verordening (EG) nr. 1005/2009;
32° verordening (EU) 2024/1157 van het Europees Parlement en de Raad van 11 april 2024 betreffende de overbrenging van afvalstoffen, tot wijziging van de Verordeningen (EU) nr. 1257/2013 en (EU) 2020/1056 en tot intrekking van Verordening (EG) nr. 1013/2006;
33° verordening (EU) 2023/1542 van het Europees Parlement en de Raad van 12 juli 2023 inzake batterijen en afgedankte batterijen, tot wijziging van Richtlijn 2008/98/EG en Verordening (EU) 2019/1020 en tot intrekking van Richtlijn 2006/66/EG;
34° verordening (EU) 2024/1781 van het Europees Parlement en de Raad van 13 juni 2024 betreffende de totstandbrenging van een kader voor het vaststellen van vereisten inzake ecologisch ontwerp voor duurzame producten, tot wijziging van Richtlijn (EU) 2020/1828 en Verordening (EU) 2023/1542, en tot intrekking van Richtlijn 2009/125/EG.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-7f3ee4ef34cf42ca67fcc971 (cited by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1; excerpt; retrieve the complete passage with source.passages)

```text
ART 24. (vanaf 2026-07-23)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, wordt beschouwd als een inbreuk:
Artikel | Wettelijke verplichting
3.2.1.1, § 6 | Het gedeelte van de kostprijs van een product dat wordt doorgerekend om de kosten te dekken die verbonden zijn aan de uitvoering van de aanvaardingsplicht, moet zichtbaar worden vermeld op de factuur, tenzij het anders is bepaald in dit besluit, in de aanvaardingsplichtconvenant of in het individuele aanvaardingsplichtplan.
3.2.1.1, § 7 | De eindverkoper van producten waarvoor de aanvaardingsplicht geldt, moet op een duidelijk zichtbare plaats in elk van zijn verkooppunten een bericht aanbrengen waarop is aangegeven op welke wijze hij voldoet aan de bepalingen van dit besluit en op welke wijze de koper het product kan laten herstellen of zich kan ontdoen van zijn afgedankte product. Ook bij verkoop buiten een verkoopsruimte moet de consument daarover geïnformeerd worden.
3.2.1.2, § 1 | De wijze waarop aan de aanvaardingsplicht wordt voldaan, wordt vastgelegd in een van de volgende documenten: 1° een individueel aanvaardingsplichtplan als vermeld in paragraaf 2 en onderafdeling 3.2.3; 2° een aanvaardingsplichtconvenant als vermeld in paragraaf 2 en artikel 3.2.2.1/1.
3.2.1.2, § 1/1 | De producent waarvoor de aanvaardingsplicht geldt, kan aan de aanvaardingsplicht voldoen door: 1° te beschikken over een door de OVAM goedgekeurd individueel aanvaardingsplichtplan; 2° rechtstreeks of onrechtstreeks, via hun organisatie, door een toetredingsovereenkomst, aangesloten te zijn bij een beheersorganisme als vermeld in artikel 3.2.2.1, o
[... 8766 characters after]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-4cb2de3a3e14936a67e2471e (context by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1; excerpt; retrieve the complete passage with source.passages)

```text
3.2.2.1/1, § 3 | Een aanvaardingsplichtconvenant is verbindend voor de partijen. Naargelang van wat bepaald is in de aanvaardingsplichtconvenant, is ze ook verbindend voor al de leden van de organisaties van ondernemingen die conform paragraaf 1, tweede lid, een mandaat hebben gegeven, tenzij een producent via een individueel aanvaardingsplichtplan of een andere aanvaardingsplichtconvenant aan zijn aanvaardingsplicht voldoet.
3.2.2.2, § 1, eerste lid | Alle documenten die in het kader van de uitvoering van een aanvaardingsplichtconvenant moeten worden opgesteld en die van strategisch belang zijn, worden ter goedkeuring voorgelegd aan de OVAM. Dat zijn ten minste het beheersplan, de lastenboeken en het communicatieplan.
3.2.2.2, § 2, eerste lid | In afwijking van paragraaf 1 worden het financieel plan en de toetredingsovereenkomst voor advies voorgelegd.
3.2.3.4 | De houder van de goedkeuring, vermeld in artikel 3.2.3.2, 3°, is verplicht om, wijzigingen van de volgende gegevens in zijn dossier onmiddellijk mee te delen aan de OVAM met een beveiligde zending: 1° naam, rechtsvorm, zetel en nummer van het handelsregister of een overeenstemmend registratie- en ondernemingsnummer; 2° zijn woonplaats, adres of fax- en telefoonnummer en, in voorkomend geval, adres, fax- en telefoonnummer van de maatschappelijke zetels, de administratieve zetels en de exploitatiezetels of van de standplaats binnen het Vlaamse Gewest; 3° het voorwerp van het goedgekeurde individuele aanvaardingsplichtplan; 4° de verbintenissen in het goedgekeurde individuele aanvaardingsplichtplan.
3.3.1, eerste lid, tweede zin | Elke individuele producent die gevat wordt door deze uitgebreide producentenverantwoordelijkheid moet toetreden tot een collectief plan.
3.3.2, eerste en tweede zin | Ter uitvoering van het collectieve plan stellen de producenten jaarlijks een actieplan op. Het actieplan wordt jaarlijks ingediend voor 1 oktober van het jaar voorafgaand aan het jaar waarop het actieplan betrekking heeft.
3.3.3, eerste lid | Het collectieve plan en het jaarlijks actieplan moeten ter goedkeuring worden voorgelegd aan de OVAM.
3.3.5 | Jaarlijks wordt voor 1 april gerapporteerd over de uitvoering van het collectieve plan gedurende het voorgaande kalenderjaar.
3.4.1.2, eerste lid | De sector van de uitgevers van gratis regionale pers: 1° stelt gratis stickers ter beschikking van de mensen die dat willen ter beperking van de verspreiding van ongewenst reclamedrukwerk en gratis regionale pers; 2° rapporteert aan de OVAM over het aantal verdeelde stickers en het gebruik van de stickers.
3.4.2.5, eerste lid | De voertuigproducenten verschaffen aan de erkende centra voor het depollueren, ontmantelen en vernietigen van afgedankte voertuigen binnen zes maanden nadat een nieuw voertuigtype in de handel is gebracht, alle demontage-informatie. In die informatie worden de verschillende voertuigonderdelen en -materialen en de plaats van alle gevaarlijke stoffen in de voertuigen aangegeven.
3.4.2.5, tweede lid | De producenten van voertuigonderdelen verschaffen op verzoek van de erkende centra voor het depollueren, ontmantelen en vernietigen van afgedankte voertuigen, rekening houdend met de vertrouwelijkheid van commerciële en industriële gegevens, ook demontage-informatie, informatie over de opslag en informatie over het testen van onderdelen die opnieuw kunnen worden gebruikt.
3.4.3.4, eerste lid | De eindverkoper van banden of de organisatie die hiervoor is aangeduid, bezorgt de OVAM voor 1 juli van elk jaar een overzicht van de totale hoeveelheid afvalbanden uitgedrukt in kilogram en soorten, die in het kader van de uitoefening van de aanvaardingsplicht in ontvangst werd genomen gedurende het voorgaande kalenderjaar.
3.4.3.4, tweede lid | De tussenhandelaar in banden of de organisatie die hiervoor is aangeduid, bezorgt de OVAM voor 1 juli van elk jaar een overzicht van de totale hoeveelheid afvalbanden, inclusief die welke in aanmerking komen voor hergebruik, uitgedrukt in kilogram en soorten die in het kader van de uitoefening van de aanvaardingsplicht in ontvangst werd genomen gedurende het voorgaande kalenderjaar.
3.4.3.4, derde lid | De producent van banden of de organisatie die hiervoor is aangeduid, stelt voor 1 juli van elk jaar de volgende gegevens over het voorgaande kalenderjaar ter beschikking van de OVAM : 1° de totale hoeveelheid banden, uitgedrukt in kilogram, soorten en aantallen, die in het Vlaamse Gewest in omloop werd gebracht; 2° de totale hoeveelheid afvalbanden, inclusief die welke in aanmerking komen voor hergebruik, uitgedrukt in kilogram en soorten, die in het kader van de uitoefening van de aanvaardingsplicht werd ingezameld; 3° de inrichtingen waar en de wijze waarop de ingezamelde afvalbanden werden verwerkt; 4° de totale hoeveelheid afvalbanden, uitgedrukt in kilogram, die: a) werd uitgesorteerd voor hergebruik; b) een nieuw loopvlak kreeg; c) werd gebruikt voor materiaalrecyclage; d) energetisch werd gevaloriseerd; 5° de totale hoeveelheden rubber, staal en textiel afkomstig van de recyclage van afvalbanden die gebruikt zijn, opgedeeld per toepassing.
3.4.4.7, derde lid | De doelstellingen, vermeld in het eerste en het tweede lid, gelden voor elk van de categorieën, vermeld in artikel 3.4.4.2, en worden jaarlijks gerapporteerd aan de OVAM voor 1 juli overeenkomstig artikel 3.4.4.12 en 5.2.5.4.
3.4.4.9 | De producenten van EEA zorgen ervoor, in het bijzonder met voorlichtingscampagnes, dat de eindgebruikers volledig worden geïnformeerd over: 1° de verplichting om EEA selectief aan te bieden; 2° de voor hen beschikbare inzamelings- en recyclagesystemen; 3° hun rol bij de bevordering van hergebruik, recyclage en andere nuttige toepassing van afgedankte EEA; 4° de mogelijke gevolgen voor het milieu en de volksgezondheid van de aanwezigheid van gevaarlijke bestanddelen in EEA; 5° de betekenis van het symbool van de doorgestreepte vuilnisbak op wieltjes.
3.4.4.10 | De producenten van EEA, of de organisatie die ze
[... 4420 more characters]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-a2544eca13cd09b72fab724f (cited by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1; excerpt; retrieve the complete passage with source.passages)

```text
[... 12293 characters before]
de producent van EEA, en het aandeel daarvan dat: 1) werd aangeboden aan een inzamelaar, afvalstoffenhandelaar of -makelaar; 2) werd aangeboden aan een hergebruikcentrum voor EEA met het oog op de voorbereiding voor hergebruik; 3) werd aangeboden aan een vergunde verwerker; b) buiten de aanvaardingsplicht om werd ingezameld, en het aandeel daarvan dat: 1) werd aangeboden aan een inzamelaar, afvalstoffenhandelaar of -makelaar; 2) werd aangeboden aan een hergebruikcentrum voor EEA met het oog op de voorbereiding voor hergebruik; 3) werd aangeboden aan een vergunde verwerker; 5° de hoeveelheden afvalstoffen die voortkomen uit de verwerking van afgedankte EEA, uitgedrukt in kilogram en opgesplitst per materiaal als vermeld in artikel 3.4.4.7, en per categorie als vermeld in artikel 3.4.4.2, die: a) voor het hergebruikcentrum: werden voorbereid voor hergebruik; b) voor de verwerker en de kennisgever of opdrachtgever, vermeld in verordening (EG) 1013/2006 van het Europees Parlement en de Raad van 14 juni 2006 betreffende de overbrenging van afvalstoffen: 1) werden voorbereid voor hergebruik; 2) werden gerecycleerd; 3) op een andere wijze nuttig werden toegepast; 4) werden verwijderd in installaties voor de verbranding van afvalstoffen; 5) werden verwijderd door storten.
5.2.8.3. | Bedrijven die pcb's verwerken, delen de hoeveelheid, de oorsprong en de aard van de aan hen geleverde pcb's, mee aan de OVAM. Ze houden die gegevens ook ter inzage van de lokale overheid en de bevolking.
5.2.8.4, § 1, 1° tot en met 3° | De houder van apparaten die pcb's bevatten, moet: 1° als dat nog niet eerder gebeurd is met toepassing van het koninklijk besluit van 9 juli 1986 tot reglementering van de stoffen en preparaten die polychloorbifenylen en polychloorterfenylen bevatten, of van het besluit van de Vlaamse Regering van 17 maart 2000 houdende vaststelling van het verwijderingsplan voor pcb-houdende apparaten en de daarin aanwezige pcb's, zo snel mogelijk ten minste de volgende gegevens bezorgen aan de OVAM: a) zijn naam en adres; b) plaats en omschrijving van de apparaten die pcb's bevatten en die hij in zijn bezit heeft, alsook de hoeveelheden pcb's in die apparaten; c) de hoeveelheden pcb's die hij in zijn bezit heeft; d) de hoeveelheden gebruikte pcb's die hij in zijn bezit heeft; e) data en soorten behandeling of vervanging die worden uitgevoerd of overwogen. Als die kennisgeving eerder is gedaan met toepassing van het besluit van 9 juli 1986 of van 17 maart 2000, worden daarbij de eventuele wijzigingen vermeld ten aanzien van de vroegere kennisgeving; 2° de OVAM op de hoogte brengen van elke wijziging in de situatie, vermeld in 1° ; 3° ervoor zorgen dat elk apparaat dat meer dan 1 liter pcb's bevat, wordt voorzien van een etiket. Een soortgelijk etiket moet ook worden aangebracht op de deuren van lokalen waar dat apparaat zich bevindt. Voor sterkstroomcondensatoren geldt de drempel van 1 liter voor het totaal van de afzonderlijke onderdelen van een gecombineerd toestel. Apparaten waarvan redelijkerwijze mag worden aangenomen dat de vloeistoffen daarin tussen 0,05 en 0,005 gewichtsprocenten pcb's bevatten, mogen worden voorzien van een etiket met de vermelding "verontreinigd met pcb's < 0,05 %".
5.2.8.4. § 2 | Elke wijziging van de informatie, verstrekt overeenkomstig paragraaf 1, 1° en 2°, moet binnen drie maanden schriftelijk aan de OVAM worden meegedeeld.
5.2.10.3, § 1, eerste zin | De beheerder van een haven stelt een passend plan op voor de ontvangst en verwerking van scheepsafval.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-3f4ff264ea5735b07ab2361b (context by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1; excerpt; retrieve the complete passage with source.passages)

```text
5.2.10.3, § 2 | Het plan wordt uitgewerkt in overleg met de betrokken partijen, in het bijzonder met de havengebruikers of hun vertegenwoordigers enin voorkomend geval, bevoegde lokale instanties, exploitanten van havenontvangstvoorzieningen, organisaties die uitvoering geven aan de verplichtingen inzake uitgebreide producentenverantwoordelijkheid en vertegenwoordigers van het maatschappelijk middenveld. Dat overleg vindt zowel tijdens de opstelling van het afvalontvangst- en afvalverwerkingsplan als na de goedkeuring ervan plaats, met name als aanzienlijke wijzigingen van de eisen, vermeld in de artikelen 5.2.10.2, 5.2.10.6 en 5.2.10.7, hebben plaatsgevonden.
5.2.10.4, § 3, eerste lid, eerste zin | Als er mogelijk aanzienlijke veranderingen zijn in de werking van de haven meldt de beheerder van de haven dat onmiddellijk aan de OVAM.
5.2.10.5, eerste lid | De beheerder van de haven zorgt ervoor dat aan elke havengebruiker de volgende informatie uit het afvalontvangst- en afvalverwerkingsplan wordt verstrekt: 1° de locatie van de havenontvangstvoorzieningen voor iedere aanlegplaats, en, indien relevant, hun openingstijden; 2° een lijst van afval van schepen dat gewoonlijk door de haven wordt beheerd; 3° een lijst van de contactpunten, de exploitanten van de havenontvangstvoorzieningen en de aangeboden diensten; 4° een beschrijving van de afgifteprocedures; 5° een beschrijving van het kostendekkingssysteem, waaronder, in voorkomend geval, de afvalbeheerregelingen en -fondsen.
5.2.10.8, §1, eerste zin | De kosten van de exploitatie van havenontvangstvoorzieningen voor de ontvangst en verwerking van afval van schepen, met uitzondering van ladingresiduen, worden gedekt door inning van een bijdrage van schepen.
5.2.11.4, § 1, eerste zin | De havenbeheerders die binnenschepen ontvangen en de waterwegbeheerders stellen een passend plan op voor de ontvangst en verwerking van scheepsafval, restlading, overslagresten, ladingsrestanten en waswater.
5.2.11.4, § 2 | Het plan wordt uitgewerkt in overleg met de betrokken partijen, in het bijzonder met de havengebruikers of hun vertegenwoordigers.
5.2.11.5, derde lid, eerste zin | Bij significante veranderingen in de werking van het netwerk van ontvangstinrichtingen moeten de havenbeheerders die binnenschepen ontvangen, en de waterwegbeheerders dat onmiddellijk meedelen aan de OVAM met een beveiligde zending.
5.2.11.6 | De havenbeheerders die binnenschepen ontvangen, en de waterwegbeheerders zorgen ervoor dat voor de binnenschepen de volgende informatie beschikbaar is: 1° een korte verwijzing naar het fundamentele belang van een behoorlijke afgifte van scheepsafval; 2° de locatie van de vaste ontvangstvoorzieningen, met een tekening of kaart; 3° een lijst van de afvalstromen die worden aanvaard; 4° een lijst van contactadressen, exploitanten en geboden diensten; 5° een beschrijving van de afgifteprocedures en van het tariefsysteem; 6° een beschrijving van de procedures voor het melden van vermeende tekortkomingen van havenontvangstvoorzieningen.
5.2.12.3., § 1, eerste lid | De natuurlijke persoon of rechtspersoon, vermeld in artikel 5.2.12.1, stelt voor 1 april van elk jaar de volgende gegevens over het voorgaande kalenderjaar ter beschikking van de OVAM: 1° de hoeveelheid ingezamelde gebruikte dierlijke en plantaardige vetten en oliën van huishoudelijke oorsprong; 2° de inrichtingen waar en de wijze waarop de ingezamelde gebruikte dierlijke en plantaardige vetten en oliën van huishoudelijke oorsprong zijn verwerkt.
5.3.8.2, derde lid, eerste zin | De kabel- en leidingbeheerder informeert de beheerder van het openbaar domein over de initiatieven en maatregelen, die overeenkomstig het eerste lid worden genomen en over de termijn waarbinnen die worden uitgevoerd.
5.4.2, eerste zin | De eigenaar van een toegankelijke constructie met risicobouwjaar hoeft niet te beschikken over een geldig asbestinventarisattest als de grondoppervlakte van die constructie kleiner is dan 20 m2.
5.4.15, tweede lid, tweede zin | Bij gewijzigde toestand vraagt de eigenaar een nieuw asbestinventarisattest aan binnen een termijn van één jaar na de vaststelling van de wijziging.
6.1.1.6, §2, vierde lid, tweede zin | De keuringsinstelling stelt het verslag van elke keuring binnen twee maanden na de keuring elektronisch ter beschikking van de OVAM.
6.1.2.4, eerste lid, eerste zin | Elke wijziging in de geregistreerde gegevens wordt elektronisch aan de OVAM meegedeeld.
6.1.3.4, eerste lid, eerste zin | Elke wijziging in de geregistreerde gegevens wordt elektronisch aan de OVAM meegedeeld.
6.2.2 | De indiening van een kennisgevingsdossier en de uitwisseling van informatie voor overbrengingen die vallen onder de voorafgaande schriftelijke kennisgeving en toestemming, vermeld in artikel 4 van verordening (EU) 2024/1157, verlopen via het webloket dat de OVAM via haar website aanbiedt. Voor het invullen van de vervoersdocumenten, vermeld in artikel 16 van verordening (EU) 2024/1157, kan het webloket dat de OVAM via haar website aanbiedt worden gebruikt, of de software, vermeld in artikel 2 van uitvoeringsverordening (EU) 2025/1290 van de Commissie van 2 juli 2025 tot vaststelling van uitvoeringsbepalingen voor Verordening (EU) 2024/1157 van het Europees Parlement en de Raad wat betreft de vereisten die nodig zijn voor de interoperabiliteit tussen het centrale systeem voor de elektronische indiening en uitwisseling van informatie en documenten met betrekking tot de overbrenging van afvalstoffen en andere systemen of software, evenals andere technische en organisatorische vereisten die nodig zijn voor de praktische uitvoering van dergelijke elektronische indiening en uitwisseling van informatie en documenten. Vervoerders die in het kader van artikel 16 van verordening (EU) 2024/1157 uitsluitend optreden als vervoerder vallen binnen het toepassingsgebied van artikel 5, lid 2 van uitvoeringsverordening (EU) 2025/1290 van de Commissie van 2 juli 2025 tot vaststelling van uitvoeringsbepalingen vo
[... 2941 more characters]
```

