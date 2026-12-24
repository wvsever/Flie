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
  "seconds": 11.7,
  "detail": "run by the remote factory executor at 05e6cdea1bf5909acefb873465a51d2dcbe07985"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.8,
  "detail": "run by the remote factory executor at 05e6cdea1bf5909acefb873465a51d2dcbe07985"
 }
]
```

## lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5

- inputSha256: `da495ae6a2a6ed9f4bfcf0d9863d4ac9c8af99061559ba55e9539ca04d8ddb6d`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-d845e94398cbbba81845289c (context), gazette-1999-05-21-works-signalling-annexes/p-6b6687b4bc62b571cdcda0e5 (cited), gazette-1999-05-21-works-signalling-annexes/p-3af17c467258e4f7d8ebfc0f (context), gazette-1999-05-21-works-signalling-annexes/p-26b5d3a4b167b4d65171631b (context), gazette-1999-05-21-works-signalling-annexes/p-23aa6f252b711503fac6d435 (cited), gazette-1999-05-21-works-signalling-annexes/p-5e3eb4f14cb9ba3f295718ef (context), gazette-1999-05-21-works-signalling-annexes/p-358d5d5aeee477c8ed7d255b (context), gazette-1999-05-21-works-signalling-annexes/p-3c2e457e9d1161d6c5ca4977 (cited), gazette-1999-05-21-works-signalling-annexes/p-33665e62bddd6c5a99a1280e (cited), gazette-1999-05-21-works-signalling-annexes/p-b5181ad4f03523b5b29a6329 (cited), gazette-1999-05-21-works-signalling-annexes/p-ac803139c422fc169e8111ba (context), gazette-1999-05-21-works-signalling-annexes/p-fe92a0dae3019b6b5e8f0765 (cited), gazette-1999-05-21-works-signalling-annexes/p-c545f8a5c2e7f2eaa0c373cb (context), gazette-1999-05-21-works-signalling-annexes/p-2e0535d7bea36be3f5554f05 (context), gazette-1999-05-21-works-signalling-annexes/p-21b74f3016156e42ccc442db (cited), gazette-1999-05-21-works-signalling-annexes/p-e439fe66e9b0c0a79eeda02c (context), gazette-1999-05-21-works-signalling-annexes/p-abafdf72cefc4c0239451b28 (context), road-works-signalling-ministerial-decree-1999/p-453252e6a5562c611f3f53e4 (context), road-works-signalling-ministerial-decree-1999/p-a5189d61b69a91c56a96fb0a (cited), road-works-signalling-ministerial-decree-1999/p-d0d4966b031a62883b1dc4cb (context), road-works-signalling-ministerial-decree-1999/p-014272819fa285710ce01f69 (context), road-works-signalling-ministerial-decree-1999/p-63e386793d173c824a48ba9a (cited), road-works-signalling-ministerial-decree-1999/p-892c0176aadac9ec6fd7e0b9 (context), road-works-signalling-ministerial-decree-1999/p-60f4bf01e0b014bb43515700 (cited), road-works-signalling-ministerial-decree-1999/p-a6c26dea559ef1f11c046861 (cited), road-works-signalling-ministerial-decree-1999/p-b3b245ed458a04f704990fc2 (context), road-works-signalling-ministerial-decree-1999/p-395ec86b3b08b527bf0b65e8 (context), road-works-signalling-ministerial-decree-1999/p-bfd8f4a98f237b4cfc1906c1 (cited), road-works-signalling-ministerial-decree-1999/p-8920ea556138f9cdc68bea61 (cited), road-works-signalling-ministerial-decree-1999/p-8bb67c271bc860135daf8eca (cited), road-works-signalling-ministerial-decree-1999/p-88f1ea93476c2b7c054a6eb5 (context), walloon-worksite-signalling-decree-2020/p-2b557b142f8cfaa1ada797d5 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (cited), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works (Gazette 21 May 1999; repealed for the Walloon Region from 1 March 2021): beyond the end of the works the contractor places a yellow-on-black panel with the name and telephone number of the person responsible for the signalling in category 1 (about 150 m, letters 0.15 m), in category 3 works that strongly hinder traffic (at most 50 m, letters 0.06 m) and in category 4 (about 30 m, letters 0.06 m, where pedestrians must leave the pavement or, for works longer than about 20 m that do not force them off it, where a corridor of at least 1 m remains); category 5 works follow the signalling of the matching category; the category 2 panel and the category 3 panel for hardly hindering works are held in lk-5f1676d3-256b-46be-a49b-90427d0fef67","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6b6687b4bc62b571cdcda0e5","quote":"b) L’entrepreneur place à 150 m environ au-delà de la fin du chantier,"},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6b6687b4bc62b571cdcda0e5","quote":"un panneau indiquant en jaune sur fond noir le nom du responsable de"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6b6687b4bc62b571cdcda0e5","quote":"la signalisation et son numéro de téléphone."},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6b6687b4bc62b571cdcda0e5","quote":"moins 0,15 m."},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-23aa6f252b711503fac6d435","quote":"b) L’entrepreneur place à 50 m au maximum au-delà de la fin du"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-23aa6f252b711503fac6d435","quote":"moins 0,06 m."},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3c2e457e9d1161d6c5ca4977","quote":"b) L’entrepreneur place à 30 m environ au-delà de la fin du chantier,"},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3c2e457e9d1161d6c5ca4977","quote":"moins 0,06 m."},{"id":"e12","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-33665e62bddd6c5a99a1280e","quote":"L’entrepreneur place à 30 m environ au-delà de la fin du chantier, un"},{"id":"e13","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-fe92a0dae3019b6b5e8f0765","quote":"Le signal F47 et le panneau indiquant en jaune sur fond noir le nom"},{"id":"e14","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-fe92a0dae3019b6b5e8f0765","quote":"placés conformément aux dispositions qui sont applicables pour"},{"id":"e16","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-21b74f3016156e42ccc442db","quote":"9.2. Sur les chantiers de grande étendue, le panneau indiquant en"},{"id":"e17","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-21b74f3016156e42ccc442db","quote":"numéro de téléphone peut être répété le long du chantier même."},{"id":"e18","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-b5181ad4f03523b5b29a6329","quote":"signalisation et son numéro de téléphone. verantwoordelijke voor de signalisatie en diens telefoonnummer."},{"id":"e19","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-a5189d61b69a91c56a96fb0a","quote":"Art. 13. Dit besluit treedt in werking de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad, met uitzondering van de artikelen 3 tot en met 7, die in werking treden de eerste dag van de vijfde maand na die waarin zij zijn bekendgemaakt in het Belgisch Staatsblad."},{"id":"e20","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"Publicatie: 21 mei 1999"},{"id":"e21","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"opgeheven voor het Waalse Gewest bij BWG 2020-12-16/26, art. 72, 002; Inwerkingtreding : 01-03-2021"},{"id":"e23","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-a6c26dea559ef1f11c046861","quote":"De hierna vermelde signalisatie mag slechts geplaatst worden voorzover de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen over een gang beschikken van ten minste 1,00 m breed."},{"id":"e24","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-a6c26dea559ef1f11c046861","quote":"Is dit niet het geval, dan wordt het werk gesignaleerd overeenkomstig artikel 5.1. van dit besluit."},{"id":"e25","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-a6c26dea559ef1f11c046861","quote":"5.2.2. Werken die ingeplant zijn over een afstand van minder dan ongeveer 20 m : het volledige werk wordt afgebakend hetzij door een voldoende stevige inrichting, hetzij door een beschermnet, en op gepaste manier verlicht met witte of geelachtige lampen."},{"id":"e26","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-60f4bf01e0b014bb43515700","quote":"b) Ongeveer 30 m voorbij het werk plaatst de aannemer een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer."},{"id":"e27","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-bfd8f4a98f237b4cfc1906c1","quote":"De signalisatie voorzien in de artikelen 2.1.1. en 2.1.2. van dit besluit zijn van toepassing."},{"id":"e28","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-bfd8f4a98f237b4cfc1906c1","quote":"6.2. Op de openbare wegen waar de maximum toegelaten snelheid hoger is dan 50 km/h en lager dan of gelijk aan 90 km/h, is de signalisatie voorzien in artikel 3 van dit besluit van toepassing."},{"id":"e29","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-bfd8f4a98f237b4cfc1906c1","quote":"6.3. Op de openbare wegen waar de maximum toegelaten snelheid gelijk is aan of lager dan 50 km/h, is de signalisatie voorzien in artikel 4 van dit besluit van toepassing."},{"id":"e30","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-8920ea556138f9cdc68bea61","quote":"6.4. Voor de werken die ingeplant zijn buiten de rijbaan maar die een gevaar betekenen voor de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen is de signalisatie voorzien in artikel 5 van dit besluit van toepassing."},{"id":"e31","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-bfd8f4a98f237b4cfc1906c1","quote":"De signalisatie voorzien in artikel 2.2. van dit besluit is van toepassing."},{"id":"e32","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-8bb67c271bc860135daf8eca","quote":"Art. 7. Werken van 6e categorie."},{"id":"e33","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-b5181ad4f03523b5b29a6329","quote":"5.3. Chantiers établis sur les accotements sur lesquels les piétons"},{"id":"e34","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-b5181ad4f03523b5b29a6329","quote":"5.3.2° Un couloir d’au moins 1,00 m de largeur doit rester disponible"},{"id":"e35","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-f70259084ced33af36e87607","quote":"Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven."},{"id":"e36","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Art. 73. Dit besluit treedt in werking op 1 maart 2021."},{"id":"e37","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Bij wijze van overgangsmaatregel kunnen voor de toelatingen die overeenkomstig artikel 78.1.1. van de Wegcode of artikel 10, § 2, van het decreet van 19 december 2007 zijn afgeleverd vóór de inwerkingtreding van dit besluit, de signalisatie van werken, met uitzondering van werken van 1e categorie, worden geplaatst overeenkomstig het ministerieel besluit van 7 mei 1999"}],"actor":{"text":"The contractor (l'entrepreneur / de aannemer) carrying out the works.","evidenceIds":["e1","e7","e10"]},"action":{"text":"Place, beyond the end of the works, a panel showing in yellow on a black background the name of the person responsible for the signalling and that person's telephone number.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Category 5 (daylight) works follow the signalling of the corresponding category (arts. 6.1 to 6.4 refer to arts. 2, 3, 4 and 5, which include the panel); art. 6.5 repeats that the F47 sign and the panel are placed according to the rules of each category where daytime visibility fails and normal traffic cannot be restored. Where art. 6.2 refers to art. 3, and art. 6.3 to art. 4 for works that hardly hinder traffic (art. 4.2), the panel distances are those held in lk-5f1676d3-256b-46be-a49b-90427d0fef67; for works that strongly hinder traffic under art. 6.3 (art. 4.1) the 50 m of art. 4.1.4 b) applies.","evidenceIds":["e27","e31","e28","e29","e30","e13","e14"]},{"text":"Category 4 works that do not force pedestrians, cyclists and moped riders off the pavement or cycle path (art. 5.2) may be signalled under art. 5.2 only if they keep a corridor at least 1.00 m wide; otherwise the works are signalled under art. 5.1, which also requires the panel about 30 m beyond the works.","evidenceIds":["e23","e24","e26"]},{"text":"On works of great length the panel may be repeated along the works (art. 9.2).","evidenceIds":["e16","e17"]}],"exceptions":[{"text":"Art. 5.2.2 (category 4 works shorter than about 20 m that do not force pedestrians off the pavement) requires the whole works to be fenced off and lit, art. 5.3 (category 4 works on verges that pedestrians must use for want of a pavement) requires the works to be delimited and lit and a corridor of at least 1.00 m to remain for pedestrians, and art. 7 (category 6 mobile works) sets vehicle signalling; none of them provides for the panel.","evidenceIds":["e25","e33","e34","e32"]}],"timing":[{"text":"The decree entered into force on the first day of the second month after its publication in the Gazette of 21 May 1999 (1 July 1999), except arts. 3 to 7 (categories 2 to 6), which entered into force on the first day of the fifth month after publication (1 October 1999); the category 1 panel (art. 2) and arts. 8 and 9 apply from 1 July 1999.","evidenceIds":["e19","e20"]},{"text":"Art. 72 of the Walloon government decree of 16 December 2020 on signalling works (walloon-worksite-signalling-decree-2020) repeals the ministerial decree of 7 May 1999, and art. 73 puts that decree into force on 1 March 2021; the Justel consolidation of the 1999 decree notes the same repeal for the Walloon Region. By way of transition (art. 73, second paragraph), for authorisations under Road Code art. 78.1.1 or art. 10, § 2, of the decree of 19 December 2007 issued before 1 March 2021, the signalling of works other than category 1 works may still be placed under the ministerial decree of 7 May 1999.","evidenceIds":["e35","e36","e37","e21"]}],"quantities":[{"text":"Category 1: about 150 m beyond the end of the works, letters and figures at least 0.15 m high.","evidenceIds":["e1","e4"]},{"text":"Category 3, works that strongly hinder traffic (art. 4.1.4 b)): at most 50 m beyond the end, letters at least 0.06 m.","evidenceIds":["e7","e8"]},{"text":"Category 4: about 30 m beyond the end, letters at least 0.06 m, including works longer than about 20 m that do not force pedestrians off the pavement.","evidenceIds":["e10","e11","e12","e18"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment. Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; the Brussels government decree of 29 August 2024 on the Brussels Code of the public road (brussels-public-road-code-2024) repeals the 1975 Road Code (art. 25) and enters into force on 1 June 2027 (art. 26, as amended by the decree of 18 June 2026), but it does not name this ministerial decree, so whether the decree survives in Brussels after that date is also unknown. Force in each region on 9 December 2026 was not verified. The jurisdiction field stays BE because it takes one value; the decree no longer applies in the Walloon Region, except under the transitional rule of art. 73, second paragraph, of the Walloon decree of 16 December 2020 stated in the timing.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","Passage p-21b74f3016156e42ccc442db (art. 9.2) lies outside the assigned packages and is cited as context. The same rule is repeated for hardly hindering category 1 works (art. 2.2.1.4) in a passage not cited here. The panel on containers on the public road (art. 8.5) is a separate rule held in lk-ed05f988-6610-4600-a177-0b3589728e80.","The panel shows a named person and a telephone number on the public road by legal requirement; Flie would store only what the company enters for its own site record, and nothing from the Gazette notices.","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","LR5 improvement 2026-12-24: after a GPT-6.2 review (chatgpt-20261220-1723-lr7c-c8e2) and two blind Opus reviews (claude-w25-rev-a and -b), commencement is given per article (arts. 3 to 7 from 1 October 1999) from art. 13, the art. 5.2 corridor condition, the art. 1.5.1 removal duty and the no-panel cases of arts. 5.2.2 and 7 are added, the category 5 condition is restated from arts. 6.1 to 6.5, the Walloon repeal is stated in the title, and the container clause (art. 8.5) is moved to lk-ed05f988-6610-4600-a177-0b3589728e80.","The panel for category 2 works (arts. 3.1.4 b) and 3.2.4 b): between 50 m and 100 m, letters at least 0.12 m) and for category 3 works that hardly hinder traffic (art. 4.2.4 b): at most 30 m, letters at least 0.06 m) is held in lk-5f1676d3-256b-46be-a49b-90427d0fef67 and is not restated here. That record gives category 3 only as at most 30 m and is recorded for BE-VLG; the 50 m of art. 4.1.4 b) for strongly hindering works is stated here. The removal of the panels once the works are finished (art. 1.5.1) is a separate rule held in lk-c14d8b30-381e-47d6-9d09-a06f6dbc7891.","LR5 improvement 2026-12-24: after two Opus final reviews (claude-w25-rev-a and -b) found that ACTIVE lk-5f1676d3-256b-46be-a49b-90427d0fef67 already states the category 2 and category 3 panel and lk-c14d8b30-381e-47d6-9d09-a06f6dbc7891 the art. 1.5.1 removal duty, this record was narrowed to the panel rules that those records do not hold (categories 1, 4 and 5 and the 50 m of art. 4.1.4 b)), the removal condition and its evidence were dropped, and art. 5.3 was added to the cases without the panel.","LR5 improvement 2026-12-24: after two Opus final reviews (claude-w25-rev-a f1, claude-w25-rev-b f1), the Walloon repeal now rests on arts. 72 and 73 of the archived Walloon government decree of 16 December 2020, with its transitional rule for authorisations issued before 1 March 2021, and not only on the Justel note; the limitation on Brussels now records the Brussels Code of the public road (arts. 25 and 26) instead of saying that no Brussels text is saved.","Research proposition reviewed by Opus against the saved texts, not validated; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."]}
```

## lk-644eca9e-32fe-49be-be9d-c3509adfcbab

- inputSha256: `d9767ca1249f85da5ef9f6d63bc532bad760f66c8ec767df6a86241ceb953880`
- dependencyDigests: `{}`
- passages: flemish-materials-decree-2011/p-5b2e09cbbd418d8e242be6c2 (context), flemish-materials-decree-2011/p-6e0b408765cfe8e106438e83 (cited), flemish-materials-decree-2011/p-f7c23b2c06f732b2ad85c1bb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-644eca9e-32fe-49be-be9d-c3509adfcbab","kind":"obligation","title":"Materials Decree art. 13 § 1 (version from 1 June 2012): undertakings that collect or transport waste on a professional basis, waste brokers and dealers, and processors subject to notification under art. 11 must be entered in a register","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-materials-decree-2011","passageId":"p-6e0b408765cfe8e106438e83","versionId":"1185452","versionStart":"2012-06-01","quote":"§ 1. Ondernemingen en inrichtingen die op beroepsmatige basis afvalstoffen inzamelen of vervoeren, afvalstoffenmakelaars en -handelaars, alsook ondernemingen en inrichtingen die afvalstoffen verwerken en meldingsplichtig zijn overeenkomstig artikel 11, moeten zich laten opnemen in een register."}],"actor":{"text":"Undertakings and establishments that collect or transport waste professionally; waste brokers and dealers; processors subject to notification under art. 11.","evidenceIds":["e1"]},"action":{"text":"Have themselves entered in a register.","evidenceIds":["e1"]},"limitations":["Archived Codex Vlaanderen open-data consolidation of the Materials Decree of 23 December 2011 (SHA-256 5775fd24…); art. 13 § 1 is shown in its version from 1 June 2012. The archived consolidation holds article versions starting as late as 20 August 2026 (art. 3) and lists art. 13 in a single version from 1 June 2012 with no end date and no future version (its only future version is for art. 40); that supports art. 13 § 1 being unchanged when the copy was archived, but an amendment after the archive was made was not verified.","VLAREMA's further rules on registration are separate rules held in other records and are not restated here: carrier registration (art. 6.1.2.1, with the registration by law of municipalities collecting household waste and the exclusion of the actors of art. 6.1.1.2, § 1, first paragraph, 5° to 7°, in § 2) in lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a, and the carrier definition with the exclusion of a waste producer making its own arrangements from registration as collector, dealer or broker (art. 6.1.3.1) in lk-98967093-2fbd-482e-8a41-02c99d9e0050.","Read on 10 December 2026 in VLAREMA (flemish-vlarema-2012, Codex Vlaanderen; art. 1.2.1, § 2, 85° and art. 6.1.3.1 in versions from 23 July 2026, art. 6.1.2.1 from 8 April 2024): the carrier registration is tied to transport on behalf of third parties, so, read literally, a company carrying waste of which it is itself the producer in its own vehicles is not a carrier in that sense. The same definition counts carriage as professional when it is part of a broader professional activity, occasional or not, so whether a contractor that removes waste from a client's site as part of its job carries it \"in opdracht van derden\" is not settled by the saved texts; see the companion propositions lk-98967093-2fbd-482e-8a41-02c99d9e0050 (carrier registration) and lk-8e38aa24-6c90-4263-b3a7-ee04442d472b (identification form). Whether the construction company or its client is the producer of the site waste is a question of fact and of the definition of producer, which was not settled here.","LR5 improvement 2026-12-24: the VLAREMA implementing rules (art. 1.2.1, § 2, 85°, art. 6.1.2.1, § 1 and art. 6.1.3.1), which two blind Opus reviews (claude-w25-rev-a and -b) found to be separate rules with their own records and incompletely summarised, were moved from the conditions to a limitation pointing to lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a and lk-98967093-2fbd-482e-8a41-02c99d9e0050; art. 13 § 1 itself is unchanged.","Art. 13 § 1, second paragraph (same passage p-6e0b408765cfe8e106438e83), empowers the Flemish Government to lay down further rules on the registration duty and the drawing up of the register; this is an enabling power, not a condition of the registration duty, and is not stated as a claim here.","LR5 improvement 2026-12-24: after an Opus final review (claude-w25-rev-b) the enabling power of art. 13 § 1, second paragraph, was moved from the conditions and the title to a limitation and its quotation dropped; the registration duty itself is unchanged.","Art. 32, second paragraph (version 1185471 from 1 June 2012, passage p-9cde51985205b3216555820c), allows the Flemish Government's further rules for the management of the special waste referred to in art. 22, second paragraph, 2°, to contain, for specific special waste and waste management activities, provisions that depart from arts. 6, 11, 13 and 26 where that is required for the efficient disposal or recovery of the waste. This is an enabling power; whether VLAREMA contains such a departure from art. 13 was not checked here.","LR5 improvement 2026-12-24: after an Opus final review (claude-w25-rev-b f1 and f2), the derogation power of art. 32, second paragraph, is recorded as a limitation, and the currency limitation now states what the archived consolidation shows for art. 13; the registration duty itself is unchanged.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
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

### walloon-worksite-signalling-decree-2020 p-2b557b142f8cfaa1ada797d5 (context by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

```text
Artikel 45 is van toepassing wanneer de container zo geplaatst is dat de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen genoodzaakt zijn de rijbaan te volgen.
Een opschrift of een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer, wordt aangebracht op één van de zijkanten van de container.
De bepalingen van de leden 1 tot 3 zijn niet van toepassing op de containers die op een parking geplaatst zijn die niet aan de rijbaan grenst en op de plaatsen waar ze het verkeer noch van de bestuurders noch van de voetgangers hinderen.
Als het niet meer mogelijk is om tot een afstand van ca. 200 m duidelijk te zien, worden containers en verkeersbelemmeringen met lampen aangegeven.
----------
(1)<BWG 2024-06-06/35, art. 31, 002; Inwerkingtreding : 28-11-2024>
HOOFDSTUK XX. - Slotbepalingen
```

### walloon-worksite-signalling-decree-2020 p-f70259084ced33af36e87607 (cited by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

```text
Art. 72. Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven.
```

### walloon-worksite-signalling-decree-2020 p-70e9d5bce4b787b270be14a3 (cited by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

```text
Art. 73. Dit besluit treedt in werking op 1 maart 2021.
Bij wijze van overgangsmaatregel kunnen voor de toelatingen die overeenkomstig artikel 78.1.1. van de Wegcode of artikel 10, § 2, van het decreet van 19 december 2007 zijn afgeleverd vóór de inwerkingtreding van dit besluit, de signalisatie van werken, met uitzondering van werken van 1e categorie, worden geplaatst overeenkomstig het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg.
```

### walloon-worksite-signalling-decree-2020 p-dd0a394e64a459594b089656 (context by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

```text
Art. 74. De Minister bevoegd voor Verkeersveiligheid is belast met de uitvoering van dit besluit.
BIJLAGEN.
Art. N1. Bijlage 1. De verkeersborden
(Beeld niet opgenomen om technische redenen, zie B.St. van 11-02-2021, p. 13101)
IL. Vermelding van de lengte van de werken
(Beeld niet opgenomen om technische redenen, zie B.St. van 11-02-2021, p. 13102)
IS. Aanduiding uitrit
(Beeld niet opgenomen om technische redenen, zie B.St. van 11-02-2021, p. 13102)
F79c et F79d : korte invoeging
Art. N2. Bijlage 2. De bakens en kegels
Bij de types Ia.2, Ib.2 en IIc (bakens) voldoet de retroreflectie van de afwisselend rode en witte strepen aan klasse RA2 van de norm NBN EN 12899-1 of gelijkwaardig.
Voor type IId (kegels) voldoet de retroreflectie van de afwisselend rode en witte strepen aan de klasse R2A van de norm NBN EN 13422 of gelijkwaardig.
Afmetingen zijn in millimeters.
TYPE I. Bakens voor de signalisatie vóór het werk
Type Ia.2. Rechts van de bestuurder Type Ib.2. Links van de bestuurder
(Beeld niet opgenomen om technische redenen, zie B.St. van 11-02-2021, p. 13102)
TYPE II. Bakens voor zijdelingse signalisatie
Type IIc Type IId. Kegels
(Beeld niet opgenomen om technische redenen, zie B.St. van 11-02-2021, p. 13103)
TYPE III. Bakens of vasthoudinrichting voor fysieke afscheiding.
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

