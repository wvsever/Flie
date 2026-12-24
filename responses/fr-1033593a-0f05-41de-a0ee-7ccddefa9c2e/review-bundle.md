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
  "seconds": 17.7,
  "detail": "run by the remote factory executor at fd10de9b41d7d0fea13b012674d4e2a6aade558c"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.9,
  "detail": "run by the remote factory executor at fd10de9b41d7d0fea13b012674d4e2a6aade558c"
 }
]
```

## lk-0599a99c-3242-4017-9e2b-65fce119e045

- inputSha256: `6b88bad542d9986de772305ad1735ba1f98f04587dff10a2a74033c4751e06d6`
- dependencyDigests: `{}`
- passages: flemish-materials-decree-2011/p-ffcb4c20684b0f80da055998 (context), flemish-materials-decree-2011/p-3afe76ecf447ffae6b41cc0b (cited), flemish-materials-decree-2011/p-1b1732a9c5966f94c7547bf9 (context), flemish-materials-decree-2011/p-ad1f9981b8ee2565b67030a9 (context), flemish-materials-decree-2011/p-38fbca2c18b9de426f196c14 (cited), flemish-materials-decree-2011/p-32df2c1b2328b7b230b4999b (cited), flemish-materials-decree-2011/p-3a06740228cef90a730b76c8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0599a99c-3242-4017-9e2b-65fce119e045","kind":"obligation","title":"Materials Decree art. 30 § 1 (version from 11 April 2021): hazardous waste that is disposed of must be registered and identified","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-materials-decree-2011","passageId":"p-3afe76ecf447ffae6b41cc0b","versionId":"1422349","versionStart":"2021-04-11","quote":"§ 1. Gevaarlijke afvalstoffen die worden verwijderd, moeten worden geregistreerd en geïdentificeerd."},{"id":"e2","sourceId":"flemish-materials-decree-2011","passageId":"p-38fbca2c18b9de426f196c14","versionId":"1548713","versionStart":"2026-08-20","quote":"13° gevaarlijke afvalstoffen : afvalstoffen die een bijzonder gevaar voor de gezondheid van de mens of voor het milieu opleveren of kunnen opleveren of die in speciale inrichtingen verwerkt moeten worden. De Vlaamse Regering bepaalt welke afvalstoffen als gevaarlijke afvalstoffen worden beschouwd overeenkomstig de geldende Europese voorschriften;"},{"id":"e3","sourceId":"flemish-materials-decree-2011","passageId":"p-32df2c1b2328b7b230b4999b","versionId":"1548713","versionStart":"2026-08-20","quote":"26° verwijdering : iedere handeling die geen nuttige toepassing is, zelfs indien de handeling er in tweede instantie toe leidt dat stoffen of energie worden teruggewonnen, alsook de handelingen die als dusdanig worden bepaald door de Vlaamse Regering;"}],"actor":{"text":"The paragraph names no actor; it states the duty for the waste itself, so who must comply follows from the implementing rules (not read for this record).","evidenceIds":["e1"]},"action":{"text":"Ensures that hazardous waste that is disposed of is registered and identified.","evidenceIds":["e1"]},"conditions":[{"text":"Hazardous waste is waste that presents or may present a particular danger to human health or the environment or must be processed in special installations; the Flemish Government determines which waste is hazardous in line with the applicable European rules.","evidenceIds":["e2"]},{"text":"The duty attaches to disposal: any operation that is not recovery, even if it secondarily recovers substances or energy, and operations the Flemish Government designates as disposal.","evidenceIds":["e1","e3"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of the Materials Decree of 23 December 2011 (flemish-materials-decree-2011, SHA-256 5775fd24…); art. 30 is shown in its version from 11 April 2021 (version ID 1422349) and art. 3 § 1 in its version from 20 August 2026 (version ID 1548713), each with no end date and no later or future version in the archive. Whether those versions are still in force on 17 December 2026 was not verified against the Belgian Official Gazette.","The article does not say how, by whom or in which register the waste is registered and identified; the Flemish Government may set further rules on identification (art. 30 § 2, last subparagraph), and those VLAREMA rules were not read. Whether recovered hazardous waste must also be registered under other provisions is not determined here.","LR5 improvement 2026-12-17: split from the compound record lk-4792c5ea-3a98-491c-81e0-8eb7fffd0986, which two blind Opus initial reviews (run-lr5-opus-w24-1ca0-a and -b, package lp-1ca0a11c5ad12b1e39344055) found to join three separately amendable duties of art. 30 §§ 1 and 2 with different triggers (registration and identification on disposal; packaging, storage and labelling during collection, transport and temporary storage; an identification form with every transport). This successor states the § 1 registration and identification duty only; the government's power to set further rules is no longer stated as a condition. Quotations re-checked against the archived text; the original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-4792c5ea-3a98-491c-81e0-8eb7fffd0986","evidenceIds":["e1"],"note":"Atomic successor: art. 30 § 1 (registration and identification of hazardous waste that is disposed of)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-20","evidenceIds":["e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 3, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date. According to the Codex Vlaanderen website (read on 24 December 2026, not archived), the decree of 13 November 2026 gave Arts. 3 and 30 a new version from 24 December 2026; the sentences quoted here are the same in it."},"verifiedOn":"2026-12-24"}}
```

## lk-49c64236-ae95-4e90-b3ff-e7d1a721b29f

- inputSha256: `893916938d450667645fa55e50a89657938f2593552f67fabeeb8f5b1eed4e6f`
- dependencyDigests: `{"lk-754a5c77-51e7-4028-87d3-5102248bdeaa": "ad91285847ffb51902b87843f7a1aaa2aa769f63ab3c7ae29183992b60b0efbd"}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-794d3c376e17530093937b9d (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-401794256d83afaad3adaaca (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-ff0e4d2145fc4c2f19e8b3e4 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-f2f2fadb1de3aecef10809ab (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-1d3d0b442baafc410ee58c78 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-ec957f8218bf12426b6c4866 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-fe0e29b23293dcc16f12a2a3 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7f84fe9513c688118879b18b (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-0742d1f64debd12f65494ea0 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-be79421e793b3cc04e4d659a (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-cffda78b85437176cf7d1e99 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-719608b09d9c15d0d8e33506 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7a3b7d9c4ceabaf187d71e15 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4c9897f575ba170c8670cff4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-49c64236-ae95-4e90-b3ff-e7d1a721b29f","kind":"obligation","title":"Omgevingshandhavingsbesluit annex 2, art. 12, § 1 (version from 1 April 2026): each sample that supervisors take or have taken consists of two identical parts, one for analysis and one for a possible counter-analysis; a sample taken for the technical control of air pollution or of fertilisers, or from a dead animal, may consist of a single part, for analysis","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-401794256d83afaad3adaaca","versionStart":"2026-04-01","quote":"BIJLAGE 2 (vanaf 2026-04-01)"},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-1d3d0b442baafc410ee58c78","versionStart":"2026-04-01","quote":"§1. Technische controles, meer bepaald monsternemingen, metingen, proeven, analyses en verificaties als vermeld in artikel 15, §3, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, worden uitgevoerd conform de bepalingen, vermeld in paragraaf 2, en bijlage 2, die bij dit besluit is gevoegd."},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7f84fe9513c688118879b18b","versionStart":"2026-04-01","quote":"Art. 10. De toezichthouders nemen conform artikel 9, §2, van dit besluit, monsters of geven opdracht ze te laten nemen, en analyseren ze zelf of laten ze analyseren. De toezichthouders bepalen het tijdstip waarop en de bedrijfsomstandigheden waaronder de monsterneming plaatsvindt."},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-be79421e793b3cc04e4d659a","versionStart":"2026-04-01","quote":"Art. 12. §1. Elk monster bestaat uit twee identieke delen. Eén deel is bestemd voor de analyse en één deel is bestemd voor een eventuele tegenanalyse."},{"id":"e5","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-be79421e793b3cc04e4d659a","versionStart":"2026-04-01","quote":"Een monster dat genomen wordt in het kader van de technische controle op de luchtverontreiniging, kan uit maar één deel bestaan dat bestemd is voor de analyse."},{"id":"e6","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-be79421e793b3cc04e4d659a","versionStart":"2026-04-01","quote":"Een monster dat genomen wordt in het kader van de technische controle van meststoffen, kan uit maar één deel bestaan dat bestemd is voor de analyse."},{"id":"e7","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-be79421e793b3cc04e4d659a","versionStart":"2026-04-01","quote":"Een monster dat genomen wordt van een overleden dier kan maar uit één deel bestaan dat bestemd is voor de analyse."},{"id":"e8","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad."}],"actor":{"text":"Supervisors competent for environmental enforcement who take samples or have them taken (annex 2, art. 10).","evidenceIds":["e3"]},"action":{"text":"Take each sample in two identical parts: one part for analysis and one part for a possible counter-analysis.","evidenceIds":["e4"]},"conditions":[{"text":"Annex 2 lays down the modalities of the technical controls (samplings, measurements, tests, analyses and verifications referred to in Kaderdecreet Vlaamse Handhaving art. 15, § 3) that art. 9, § 1 of the decree makes subject to art. 9, § 2 and annex 2.","evidenceIds":["e2"]},{"text":"Supervisors take or order samples in accordance with art. 9, § 2 and determine the time and operating conditions of the sampling (annex 2, art. 10).","evidenceIds":["e3"]}],"exceptions":[{"text":"A sample taken for the technical control of air pollution may consist of a single part, for analysis only.","evidenceIds":["e5"]},{"text":"A sample taken for the technical control of fertilisers may consist of a single part, for analysis only.","evidenceIds":["e6"]},{"text":"A sample taken from a dead animal can consist of only one part, for analysis.","evidenceIds":["e7"]}],"timing":[{"text":"Annex 2 version from 1 April 2026; the decree, except art. 18, enters into force on 1 April 2026 (art. 25, 3°). Art. 20 repeals earlier rules, among them the Flemish Government decree of 12 December 2008 implementing DABM title XVI; the transitional articles 21 to 24 concern other matters, and no transitional rule on sampling under annex 2 was found.","evidenceIds":["e1","e8"]}],"quantities":[{"text":"Two identical parts per sample; one part where an exception applies.","evidenceIds":["e4","e5","e6","e7"]}],"limitations":["Successor of lk-199728c2-ed72-4c38-b441-1fef7ff2ef4b (split in LR5 improvement 2026-12-17), itself a successor of lk-534f0f60-a344-4248-a1ce-965bc1ec622c: covers only the two-part sample rule of annex 2, art. 12, § 1 and its three single-part exceptions. The other parts of the former record: annex 2, art. 13, § 1 (packing and sealing on site) in lk-93ea4eb6-8729-4e87-8697-adf1901daa87; annex 2, art. 16 (counter-sample handover, ten-working-day availability and notice) in lk-33d8352b-6b75-4573-964f-ebd21a2ad8ff. The requisition of means is in lk-0c3db813-8838-4c00-9feb-1e0416007b15; the sampling report in lk-2a5adb2f-2b4c-423d-8229-064de6323271; counter-analysis costs in lk-d3ea5ee2-cb43-4542-a744-443ace78867b; reference methods in lk-754a5c77-51e7-4028-87d3-5102248bdeaa.","The single-part exceptions concern only the number of parts under art. 12, § 1; they do not exempt the part taken from packing and sealing under art. 13, § 1 (lk-93ea4eb6-8729-4e87-8697-adf1901daa87). Annex 2, art. 12, §§ 2-3 (operations performed on each part, recorded in the sampling report; sample size set by the supervisors) were read and not restated.","Kaderdecreet Vlaamse Handhaving art. 15, § 3 (archived) lets the Flemish Government set detailed rules for samplings, including the right of the controlled person to demand a counter-sample; this record does not state whether a person may demand a counter-sample where an exception allows a single part.","For Flie, a site log could record a sampling and the number of parts as company-entered facts; Flie should not assess whether sampling was lawful.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). This record cites annex 2 in the consolidated text headed 'BIJLAGE 2 (vanaf 2026-04-01)', which holds arts. 1 to 19 of the annex. The archive also lists the annex article by article, where art. 10 alone is headed '(vanaf )'; since the consolidated annex of 1 April 2026 contains art. 10 with the same wording, that blank heading is treated as an extraction artefact. No later version of annex 2 is archived. The authentic Gazette text, corrections and amendments after the archive date were not verified.","LR5 improvement 2026-12-17: created as an atomic successor of lk-199728c2-ed72-4c38-b441-1fef7ff2ef4b after the blind Opus final review run-lr5-opus-w24-g2-fb found the record compound (ATOMICITY, MAJOR; run-lr5-opus-w24-g2-fa raised the same point as MINOR); art. 9, § 1 of the decree (which subjects technical controls to annex 2) is now cited as the scope provision.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-199728c2-ed72-4c38-b441-1fef7ff2ef4b","evidenceIds":["e4","e5","e6","e7"],"note":"Atomic successor: annex 2, art. 12, § 1 two-part sample and single-part exceptions."},{"type":"DEPENDS_ON","target":"lk-754a5c77-51e7-4028-87d3-5102248bdeaa","evidenceIds":["e3"],"note":"Samples are taken in accordance with art. 9, § 2 (reference methods), stated in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"],"note":"Start of the archived Codex Vlaanderen version of Art. 29, Art. 9, Art. 10, Art. 12, Art. 25, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5dc39719-ed92-4826-8c79-07ef5a2af5be

- inputSha256: `eb2799db941c81590f574f9b5786b563dbc2425a81aeebdf0e87fff41b9450c8`
- dependencyDigests: `{"lk-61c62134-3f52-4cb8-aa15-d9470b4ac6ad": "3dfe04aa6ea294c1499f1a909f42054baf4df22b94077ca8f4f4df12d7a159cb"}`
- passages: flemish-gipod-klip-amendment-decree-2026-01-30/p-8d5658dbca37d468bb57da7a (context), flemish-gipod-klip-amendment-decree-2026-01-30/p-b81d32dcfc1e1ced4e7cf3f8 (cited), flemish-gipod-klip-amendment-decree-2026-01-30/p-b14677bf6c033592689fcdd9 (cited), flemish-gipod-klip-amendment-decree-2026-01-30/p-5e1295051e5331fdf89b09b5 (context), flemish-klip-decree-2008/p-360d849d67e2c853a928d4f2 (context), flemish-klip-decree-2008/p-a6bff9ea39f2525e70793d32 (cited), flemish-klip-decree-2008/p-b28d94bda027d27dcda66b7c (context), klip-fee-decree-2017/p-ebd31c70529b645641435535 (context), klip-fee-decree-2017/p-ce4a3105d9fc7ac8b04ed4a3 (cited), klip-fee-decree-2017/p-bc299b641db6edae23fe7011 (context), klip-fee-decree-2017/p-cdd2f38406cc4d384dc499ba (context), klip-fee-decree-2017/p-7ba42d4895f00703105b50d7 (cited), flemish-gipod-klip-amendment-decree-2026-01-30/p-971a6d55b1076d174c45ac60 (context), flemish-gipod-klip-amendment-decree-2026-01-30/p-fc37b7b2fbb6a624608a8adb (cited), flemish-gipod-klip-amendment-decree-2026-01-30/p-ecfe14413a6262a88d89394c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5dc39719-ed92-4826-8c79-07ef5a2af5be","kind":"amendment","title":"Flemish government decree of 30 January 2026 amending two decrees implementing GIPOD and KLIP, arts. 2 and 3: art. 2 inserts art. 3/1 (annual indexation of the KLIP plan-request fees) into the KLIP fee decree of 8 September 2017, and art. 3 puts that art. 2 into force on 1 February 2026, while the Justel header gives 15 February 2026 as the decree's general entry into force; the content of art. 3/1 (formula, base and new index, rounding, no indexed amounts before 1 February 2026) is stated in lk-61c62134-3f52-4cb8-aa15-d9470b4ac6ad","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-gipod-klip-amendment-decree-2026-01-30","passageId":"p-b81d32dcfc1e1ced4e7cf3f8","quote":"zijn gekoppeld aan de schommelingen van het indexcijfer en worden berekend met de volgende formule:"},{"id":"e4","sourceId":"flemish-gipod-klip-amendment-decree-2026-01-30","passageId":"p-b81d32dcfc1e1ced4e7cf3f8","quote":"Het bedrag van de retributie wordt vanaf 1 februari 2026 jaarlijks ge"},{"id":"e6","sourceId":"flemish-gipod-klip-amendment-decree-2026-01-30","passageId":"p-b81d32dcfc1e1ced4e7cf3f8","quote":"Voor de periode voor 1 februari 2026 worden geen bedragen ingevorderd die conform dit artikel worden ge"},{"id":"e7","sourceId":"flemish-gipod-klip-amendment-decree-2026-01-30","passageId":"p-b14677bf6c033592689fcdd9","quote":"Art. 3. Artikel 2 van dit besluit treedt in werking op 1 februari 2026."},{"id":"e8","sourceId":"flemish-klip-decree-2008","passageId":"p-a6bff9ea39f2525e70793d32","versionId":"1461192","versionStart":"2024-01-01","quote":"Per planaanvraag die via het KLIP wordt ingediend, is de planaanvrager een retributie van 10 euro verschuldigd aan het agentschap."},{"id":"e10","sourceId":"klip-fee-decree-2017","passageId":"p-ce4a3105d9fc7ac8b04ed4a3","versionId":"1323829","versionStart":"2018-01-01","quote":"Een professionele planaanvrager kan in zijn planaanvraag aangeven dat hij ook plandata in vectorformaat wil ontvangen, waarvoor hij een bijkomende retributie van 5 euro verschuldigd is."},{"id":"e11","sourceId":"klip-fee-decree-2017","passageId":"p-7ba42d4895f00703105b50d7","versionId":"1538510","versionStart":"2026-02-01","quote":"geïndexeerd tarief = retributie x nieuw indexcijfer/basisindexcijfer"},{"id":"e12","sourceId":"klip-fee-decree-2017","passageId":"p-7ba42d4895f00703105b50d7","versionId":"1538510","versionStart":"2026-02-01","quote":"Het bedrag van de retributie wordt vanaf 1 februari 2026 jaarlijks geïndexeerd."},{"id":"e13","sourceId":"flemish-gipod-klip-amendment-decree-2026-01-30","passageId":"p-fc37b7b2fbb6a624608a8adb","quote":"Inwerkingtreding : 15 februari 2026"}],"actor":{"text":"The plan requester who files a KLIP plan request (such as a contractor) and owes the fee to the agency; the indexation inserted by this decree applies to the fees it pays.","evidenceIds":["e1","e8","e10"]},"action":{"text":"Art. 2 of the decree inserts art. 3/1 into the fee decree of 8 September 2017, linking the fees of KLIP decree art. 5, § 1 and fee decree arts. 1 to 3 to the consumer price index; art. 3 sets the entry into force of art. 2 on 1 February 2026.","evidenceIds":["e1","e7"]},"conditions":[{"text":"The archived Codex consolidation of the fee decree shows art. 3/1 as version 1538510 dated from 1 February 2026, which matches art. 3 of the amending decree.","evidenceIds":["e11","e12"]}],"timing":[{"text":"Art. 2 in force on 1 February 2026 (art. 3); general entry into force of the decree 15 February 2026 according to the Justel header; the inserted art. 3/1 itself indexes from 1 February 2026 and collects no indexed amounts for earlier periods.","evidenceIds":["e4","e6","e7","e13"]}],"limitations":["Archived Justel text of the Flemish government decree of 30 January 2026 (SHA-256 5552fed5…), published 5 February 2026; several quotes from it are cut before garbled characters ('geïndexeerd'). The archived Codex consolidation of the 2017 fee decree (klip-fee-decree-2017) holds the same art. 3/1 from 1 February 2026 without the garbling. The quotations on the base index, the new index, the rounding and the EUR 5 amount of fee decree art. 1 (former evidence e2, e3, e5 and e9) were removed with the claims they supported; that rule is stated in lk-61c62134-3f52-4cb8-aa15-d9470b4ac6ad, including the minister's power under fee decree art. 3 to adjust the art. 1 and art. 2 amounts within EUR 5 to 8 and EUR 5 to 30.","The decree was published on 5 February 2026 and the Justel header gives 15 February 2026 as its general entry into force, while its art. 3 puts art. 2 into force on 1 February 2026; the text of art. 3 is followed here. Whether a fee for a request made between 1 and 14 February 2026 could be indexed is not settled by the saved texts.","Flie could show a KLIP request cost estimate only as the company's own value, not as the official fee.","LR5 improvement 2026-12-17: narrowed to the amending act and its entry into force after two blind Opus initial reviews (run-lr5-opus-w24-3c30-a and -b, package lp-3c30c6b96a821c9dae9529c5) found that the art. 3/1 indexation rule duplicated the ACTIVE record lk-61c62134-3f52-4cb8-aa15-d9470b4ac6ad; kind changed from financial to amendment, the formula, rounding and base amounts were removed from the claims, and a DEPENDS_ON edge to lk-61c62134-3f52-4cb8-aa15-d9470b4ac6ad was added. That record does not cite the amending decree or the 1 versus 15 February 2026 entry-into-force point, which this record keeps.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"DEPENDS_ON","target":"lk-61c62134-3f52-4cb8-aa15-d9470b4ac6ad","evidenceIds":["e1","e11","e12"],"note":"This record states only that art. 2 of the decree of 30 January 2026 inserted art. 3/1 and when it took effect; the indexation rule of art. 3/1 and the base amounts it indexes are stated in lk-61c62134-3f52-4cb8-aa15-d9470b4ac6ad."}]}
```

## lk-5e3f5dcc-4099-4c37-8889-7d5b8c3006de

- inputSha256: `228fb114af2c3f1651feaad788d96c7671bf1640d2d1b2c726e88a098c2bd55c`
- dependencyDigests: `{}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-3f835b318c6f78e5c1cc394f (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-50262597b9939577d1552427 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-a1cda132b27b724c7d918d11 (context), flemish-enforcement-framework-decree-2023-codex/p-35dead060dd53ed2a6223cde (context), flemish-enforcement-framework-decree-2023-codex/p-e25b2617549f239ff6b21ecf (cited), flemish-enforcement-framework-decree-2023-codex/p-d14bfaff509c05d9c6c3201d (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-719608b09d9c15d0d8e33506 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7a3b7d9c4ceabaf187d71e15 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4c9897f575ba170c8670cff4 (context), flemish-enforcement-second-implementation-decree-2026/p-f86274be90df6d394ade2a97 (context), flemish-enforcement-second-implementation-decree-2026/p-334c873324bb2d825de12c97 (cited), flemish-enforcement-second-implementation-decree-2026/p-796435ee4cf006be340ed31d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5e3f5dcc-4099-4c37-8889-7d5b8c3006de","kind":"obligation","title":"Omgevingshandhavingsbesluit art. 17, § 1 (version from 1 April 2026): when goods are removed and stored during the ex officio execution of a restoration or security measure (art. 71, § 1, second paragraph Kaderdecreet), the bailiff, supervisor or restoration authority records this in a custody report and gives a copy to the person who controlled the goods and to the right holder if that is another, known person","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-50262597b9939577d1552427","versionStart":"2026-04-01","quote":"Als zaken op grond van de bevoegdheid, vermeld in artikel 71, §1, tweede lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, worden meegevoerd en opgeslagen, meldt de gerechtsdeurwaarder, de toezichthouder of de herstelinstanties, vermeld in artikel 16.1.3, §1, eerste lid, van het decreet van 5 april 1995, of artikel 1.4.9, §1, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, dat in een verslag van bewaring."},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-50262597b9939577d1552427","versionStart":"2026-04-01","quote":"Een afschrift van het verslag van bewaring wordt verstrekt aan degene die de zaken onder beheer had en, als dat een andere persoon is en als die bekend is, aan de rechthebbende."},{"sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-e25b2617549f239ff6b21ecf","versionId":"1544797","versionStart":"2026-09-08","quote":"De gerechtsdeurwaarder, de herstelinstantie of de toezichthouder kunnen overgaan tot verzegeling van gebouwen, terreinen en wat zich daarin of daarop bevindt, of het meevoeren en opslaan van ter plaatse aanwezige zaken, als de ambtshalve uitvoering dat vereist.","id":"e3"},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e5","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"De volgende regelgevende teksten treden in werking op 1 april 2026:"},{"id":"e6","sourceId":"flemish-enforcement-second-implementation-decree-2026","passageId":"p-334c873324bb2d825de12c97","versionId":"1544626","versionStart":"2026-09-08","quote":"1° de woorden “bepaalt de nadere regels” worden vervangen door de woorden “kan de nadere regels bepalen”;"},{"id":"e7","sourceId":"flemish-enforcement-second-implementation-decree-2026","passageId":"p-334c873324bb2d825de12c97","versionId":"1544626","versionStart":"2026-09-08","quote":"2° de woorden “en teruggave” worden vervangen door de zinsnede “, teruggave en, indien noodzakelijk, eigendomsoverdracht om niet of vernietiging”."}],"actor":{"text":"The bailiff (gerechtsdeurwaarder), the supervisor (toezichthouder) or the restoration authority (herstelinstantie) of art. 16.1.3, § 1, first paragraph of the decree of 5 April 1995 or art. 1.4.9, § 1 of the Flemish Spatial Planning Code that removes and stores the goods. The person who controlled them (for example a contractor whose equipment or materials are removed from a site) receives the copy.","evidenceIds":["e1","e2"]},"action":{"text":"Records the removal and storage in a custody report (verslag van bewaring) and provides a copy of it to the person who had the goods under control and, if that is another person and is known, to the right holder.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Goods present on the spot are removed and stored under art. 71, § 1, second paragraph of the Kaderdecreet, which allows this where the ex officio execution requires it.","evidenceIds":["e1","e3"]}],"timing":[{"text":"The decree applies from 1 April 2026, except its art. 18.","evidenceIds":["e4"]}],"limitations":["Implements Kaderdecreet Vlaamse Handhaving art. 71, § 1, second paragraph (version from 8 September 2026 in the archived Codex consolidation). Art. 17 itself has one archived version (from 1 April 2026). Art. 71, § 2 is recorded in lk-07e4f292-3232-4358-9666-221c0375107d.","The paragraph sets no period for drawing up the report or providing the copy, and does not say how the copy is provided; both are unknown here.","Custody, return and costs (§ 2) are in lk-0ad29630-c1fb-4105-8ea9-d756e5b71460; sale, free transfer and destruction of unclaimed goods (§ 3), whose fourteen-day bar runs from the copy, are in lk-8c199137-4f83-46dc-9cc6-64e5c2247610.","A Flie equipment or vehicle record could note a custody report and its date as company-entered data so the ninety-day claim period is visible; Flie should not compute legal consequences.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). The archived text holds several versions of the annexes side by side (unheaded, '(vanaf )', '(vanaf 2026-04-01)', '(vanaf 2026-07-23)', '(vanaf 2026-11-03)', '(vanaf 2026-12-11)'); this proposition cites articles of the decree itself, which have one version each in the archive. The authentic Gazette text, corrections and amendments after the archive date were not verified.","LR5 improvement 2026-12-23: split from the compound record lk-7822fcd6-6d80-4f87-a320-30860391c93d, which reviewers, last an Opus initial review (claude-20261223-rv17a), found joined three independently amendable rules of art. 17; this record states § 1, the custody report and its copy. Quotations re-checked against the archived Codex text. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-7822fcd6-6d80-4f87-a320-30860391c93d","evidenceIds":["e1"],"note":"Atomic successor of the compound record on art. 17: custody report and copy (§ 1)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e1","e4","e3","e5","e6","e7"],"note":"Art. 17 of the decree of 23 May 2025 has applied since 1 April 2026 (art. 25, 3°). Kaderdecreet art. 71 is quoted from the version of 8 September 2026; the decree of 5 June 2026 (art. 79) changed only the sentence that lets the Government set further rules in § 1, second paragraph, not the quoted sentence."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-754a5c77-51e7-4028-87d3-5102248bdeaa

- inputSha256: `ad91285847ffb51902b87843f7a1aaa2aa769f63ab3c7ae29183992b60b0efbd`
- dependencyDigests: `{}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-f2f2fadb1de3aecef10809ab (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-1d3d0b442baafc410ee58c78 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-ec957f8218bf12426b6c4866 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-d4a397bd758eb19e2824ab09 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-dcd7dad47800ba41b337a4bc (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7cbe20897bfbece1a8e09a80 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4e7edad199579e18abe6860c (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-719608b09d9c15d0d8e33506 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7a3b7d9c4ceabaf187d71e15 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4c9897f575ba170c8670cff4 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7857ef7e0903e40f841d6a1d (context), flemish-vlarema-amendment-decree-2026-06-05/p-79e9030d6358a574e5425159 (context), flemish-vlarema-amendment-decree-2026-06-05/p-6c962169505f2cd2d3e43e78 (cited), flemish-vlarema-amendment-decree-2026-06-05/p-8d5063b5080b0cabee414c8e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-754a5c77-51e7-4028-87d3-5102248bdeaa","kind":"obligation","title":"Omgevingshandhavingsbesluit art. 9 § 2: technical controls (samplings, measurements, tests, analyses and verifications) are carried out by supervisors or recognised persons on the basis of a reference method, applied in the order legislation in force in Flanders, NBN, CEN, ISO, VITO (also in case of conflict); the supervisor may by reasoned decision depart from the order of points b to e; where no reference method exists the control follows a method the supervisor accepts, and where no recognised person exists an accredited laboratory or, failing that, a person accepted by the supervisor may carry it out","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-1d3d0b442baafc410ee58c78","versionStart":"2026-04-01","quote":"§1. Technische controles, meer bepaald monsternemingen, metingen, proeven, analyses en verificaties als vermeld in artikel 15, §3, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, worden uitgevoerd conform de bepalingen, vermeld in paragraaf 2, en bijlage 2, die bij dit besluit is gevoegd."},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-ec957f8218bf12426b6c4866","versionStart":"2026-04-01","quote":"§2. Technische controles worden uitgevoerd op basis van een referentiemeetmethode door toezichthouders of door daartoe erkende natuurlijke personen of rechtspersonen."},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-ec957f8218bf12426b6c4866","versionStart":"2026-04-01","quote":"De volgende methoden worden beschouwd als referentiemeetmethode en worden toegepast in de volgende volgorde, die ook van toepassing is bij onderlinge tegenstrijdigheden:"},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-ec957f8218bf12426b6c4866","versionStart":"2026-04-01","quote":"a) de methoden, vermeld in de toepasselijke bepalingen in de wetten, decreten en besluiten die van toepassing zijn in het Vlaamse Gewest;\nb) de methoden, vermeld in Belgische normen die worden uitgegeven door het NBN;\nc) de methoden, vermeld in normen die worden uitgegeven door het Comité Européen de Normalisation (CEN);\nd) de methoden, vermeld in normen die worden uitgegeven door de International Organization for Standardization (ISO);\ne) de methoden die worden uitgegeven door de Vlaamse Instelling voor Technologisch Onderzoek (VITO);"},{"id":"e5","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-ec957f8218bf12426b6c4866","versionStart":"2026-04-01","quote":"In afwijking van het tweede lid kan de toezichthouder op gemotiveerde wijze beslissen dat een bepaalde referentiemeetmethode kan gebruikt worden, ook al wordt daardoor afgeweken van de hiërarchie geregeld in de punten b tot en met e van het tweede lid."},{"id":"e6","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-ec957f8218bf12426b6c4866","versionStart":"2026-04-01","quote":"Als er voor een specifieke technische controle als vermeld in paragraaf 1, eerste lid, geen referentiemeetmethode bestaat, wordt die technische controle uitgevoerd volgens een methode die de toezichthouder in kwestie aanvaardt."},{"id":"e7","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-ec957f8218bf12426b6c4866","versionStart":"2026-04-01","quote":"Als er voor een specifieke technische controle als vermeld in paragraaf 1, eerste lid, geen natuurlijke persoon of rechtspersoon die daarvoor is erkend, bestaat, kan die technische controle ook uitgevoerd worden door een geaccrediteerd laboratorium of bij gebreke daaraan door een natuurlijke persoon of rechtspersoon die door de betrokken toezichthouder wordt aanvaard."},{"id":"e8","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7cbe20897bfbece1a8e09a80","versionStart":"2026-07-23","quote":"9° referentiemeetmethode: een geschreven en publiek toegankelijke methode die voor een bepaalde meting is omschreven en die voldoet aan bepaalde vereisten zoals nader omschreven in artikel 9, §2;"},{"id":"e9","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e10","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7cbe20897bfbece1a8e09a80","versionStart":"2026-07-23","quote":"ART 2. (vanaf 2026-07-23)"},{"id":"e11","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-f2f2fadb1de3aecef10809ab","versionStart":"2026-04-01","quote":"ART 9. (vanaf 2026-04-01)"},{"id":"e12","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"ART 25. (vanaf 2026-04-01)"},{"id":"e13","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"De volgende regelgevende teksten treden in werking op 1 april 2026:"},{"id":"e14","sourceId":"flemish-vlarema-amendment-decree-2026-06-05","passageId":"p-6c962169505f2cd2d3e43e78","versionStart":"2026-07-23","quote":"In artikel 2, 8° van het besluit van de Vlaamse Regering van 23 mei 2025 over de omgevingshandhaving wordt de zinsnede “tot en met 32°,” vervangen door de zinsnede “tot en met 34°,”."}],"actor":{"text":"Supervisors competent for environmental enforcement and natural or legal persons recognised for technical controls.","evidenceIds":["e2"]},"action":{"text":"Carry out technical controls (samplings, measurements, tests, analyses and verifications under Kaderdecreet art. 15, § 3) on the basis of a reference method, in accordance with art. 9, § 2 and annex 2.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Reference methods are, in this order, which also applies in case of conflict between them: (a) methods in legislation applicable in the Flemish Region; (b) Belgian NBN standards; (c) CEN standards; (d) ISO standards; (e) methods published by VITO. A reference method is a written, publicly accessible method described for a given measurement (art. 2, 9°).","evidenceIds":["e3","e4","e8"]}],"exceptions":[{"text":"The supervisor may decide, with reasons, that a given reference method may be used even if this departs from the hierarchy of points b to e.","evidenceIds":["e5"]},{"text":"Where no reference method exists for a specific technical control, the control is carried out by a method the supervisor accepts.","evidenceIds":["e6"]},{"text":"Where no recognised natural or legal person exists for a specific technical control, it can also be carried out by an accredited laboratory or, failing that, by a natural or legal person accepted by the supervisor.","evidenceIds":["e7"]}],"timing":[{"text":"Applies from 1 April 2026 (art. 25, 3°).","evidenceIds":["e9"]}],"limitations":["Successor of lk-27ec93fb-9008-4aeb-9b90-730c892299f0 (split in LR5 improvement 2026-12-17): covers only the reference-method rule of art. 9, § 2 (also relied on by the sampling records split from lk-534f0f60-a344-4248-a1ce-965bc1ec622c).. Annex 2, art. 10 (sampling, lk-199728c2-ed72-4c38-b441-1fef7ff2ef4b) and art. 18, § 1 (measurements, lk-ef8d34e5-d1d0-4d76-a0d1-5d28ae09b6ed) refer to art. 9, § 2.","The reasoned departure concerns only the order of points b to e; methods laid down in legislation (point a) keep first rank. Which methods, standards and recognised persons exist for a given control (for example VLAREL recognitions) was not researched; the standards themselves are not archived.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). This record cites articles of the decree itself, which have one version each in the archive. The authentic Gazette text, corrections and amendments after the archive date were not verified.","LR5 improvement 2026-12-17: created as an atomic successor of lk-27ec93fb-9008-4aeb-9b90-730c892299f0 after two blind Opus initial reviews (run-lr5-opus-w24-85c2-a and -b) found the original compound; the fourth and fifth paragraphs of art. 9, § 2, omitted before, are now stated.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-27ec93fb-9008-4aeb-9b90-730c892299f0","evidenceIds":["e2","e3","e4"],"note":"Atomic successor: art. 9, § 2 reference-method hierarchy and its fallbacks."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e10","e11","e12","e13","e14"],"note":"Art. 9 of the decree of 23 May 2025 has applied since 1 April 2026 (art. 25, 3°). Art. 2, 9° (reference method), is quoted from the version of 23 July 2026; the amending decree of 5 June 2026 (art. 25) changed only point 8° of art. 2."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8c199137-4f83-46dc-9cc6-64e5c2247610

- inputSha256: `ff9d9e30e426dc986d5c73938e75c3643f1d47c624d773689f01fd437952f99d`
- dependencyDigests: `{"lk-5e3f5dcc-4099-4c37-8889-7d5b8c3006de": "228fb114af2c3f1651feaad788d96c7671bf1640d2d1b2c726e88a098c2bd55c"}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-a1cda132b27b724c7d918d11 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-76aea3365bdd8ad7183fccf9 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-12346bfad00a80e84e5d5947 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-3f835b318c6f78e5c1cc394f (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-50262597b9939577d1552427 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-719608b09d9c15d0d8e33506 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7a3b7d9c4ceabaf187d71e15 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4c9897f575ba170c8670cff4 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-65140e5d0bf78a1c44a531f0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8c199137-4f83-46dc-9cc6-64e5c2247610","kind":"deadline","title":"Omgevingshandhavingsbesluit art. 17, § 3 (version from 1 April 2026): goods stored during ex officio execution and not claimed by the right holder within ninety days of removal may be sold or, only if sale is not possible, transferred free of charge to a third party or destroyed; never within fourteen days of the copy of the custody report, except hazardous or perishable substances","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-76aea3365bdd8ad7183fccf9","versionStart":"2026-04-01","quote":"Als de meegevoerde en opgeslagen zaken niet binnen negentig dagen na het meevoeren worden opgeëist door de rechthebbende, is de gerechtsdeurwaarder, de toezichthouder of de herstelinstantie gerechtigd ze te verkopen of, als verkoop niet mogelijk is, de zaak om niet aan een derde in eigendom over te dragen of te laten vernietigen."},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-76aea3365bdd8ad7183fccf9","versionStart":"2026-04-01","quote":"De termijn van negentig dagen, vermeld in het eerste lid, hoeft niet te worden afgewacht zodra de kosten van bewaring, vermeerderd met de kosten die geraamd zijn voor de verkoop, de eigendomsoverdracht om niet of de vernietiging, in verhouding tot de waarde van de zaak onevenredig hoog worden."},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-76aea3365bdd8ad7183fccf9","versionStart":"2026-04-01","quote":"In voorkomend geval worden redelijke inspanningen geleverd om de rechthebbende te identificeren en tijdig op de hoogte te brengen van de voorgenomen eigendomsoverdracht of vernietiging."},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-76aea3365bdd8ad7183fccf9","versionStart":"2026-04-01","quote":"Verkoop, eigendomsoverdracht om niet of vernietiging kan nooit plaatsvinden binnen veertien dagen na de verstrekking van het afschrift, vermeld in paragraaf 1, tenzij het gevaarlijke stoffen of eerder aan bederf onderhevige stoffen betreft."},{"id":"e5","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-50262597b9939577d1552427","versionStart":"2026-04-01","quote":"Een afschrift van het verslag van bewaring wordt verstrekt aan degene die de zaken onder beheer had en, als dat een andere persoon is en als die bekend is, aan de rechthebbende."},{"id":"e6","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e7","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-3f835b318c6f78e5c1cc394f","versionStart":"2026-04-01","quote":"ART 17. (vanaf 2026-04-01)"},{"id":"e8","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"ART 25. (vanaf 2026-04-01)"}],"actor":{"text":"The bailiff, the supervisor or the restoration authority that keeps the goods; the right holder (for example a contractor whose equipment was removed) is the one who must claim them.","evidenceIds":["e1"]},"action":{"text":"May sell the goods or, if sale is not possible, transfer ownership free of charge to a third party or have them destroyed. Where that arises, reasonable efforts are made to identify the right holder and to inform that person in time of the intended transfer of ownership or destruction.","evidenceIds":["e1","e3"]},"conditions":[{"text":"The removed and stored goods were not claimed by the right holder within ninety days of the removal.","evidenceIds":["e1"]},{"text":"Free transfer or destruction is open only if sale is not possible.","evidenceIds":["e1"]}],"exceptions":[{"text":"The ninety days need not be awaited once the storage costs, increased by the estimated costs of the sale, free transfer or destruction, become disproportionately high in relation to the value of the goods.","evidenceIds":["e2"]},{"text":"The fourteen-day bar does not apply to hazardous substances or substances rather prone to decay.","evidenceIds":["e4"]}],"timing":[{"text":"Ninety days from the removal of the goods.","evidenceIds":["e1"]},{"text":"Never within fourteen days after the copy of the custody report (§ 1) was provided.","evidenceIds":["e4","e5"]},{"text":"The decree applies from 1 April 2026, except its art. 18.","evidenceIds":["e6"]}],"quantities":[{"text":"Ninety days; fourteen days.","evidenceIds":["e1","e4"]}],"limitations":["Implements Kaderdecreet Vlaamse Handhaving art. 71, § 1, second paragraph (version from 8 September 2026 in the archived Codex consolidation). Art. 17 itself has one archived version (from 1 April 2026). Art. 71, § 2 is recorded in lk-07e4f292-3232-4358-9666-221c0375107d.","The text names the intended 'eigendomsoverdracht of vernietiging' for the efforts to inform the right holder; whether an intended sale must also be announced is not stated and is unknown. What happens to the sale proceeds is not stated either.","Whether the days are calendar days, and how they are counted, is not stated in the article.","The duty to keep and return the goods (§ 2) is in lk-0ad29630-c1fb-4105-8ea9-d756e5b71460.","A Flie equipment or vehicle record could note a custody report and its date as company-entered data so the ninety-day claim period is visible; Flie should not compute legal consequences.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). The archived text holds several versions of the annexes side by side (unheaded, '(vanaf )', '(vanaf 2026-04-01)', '(vanaf 2026-07-23)', '(vanaf 2026-11-03)', '(vanaf 2026-12-11)'); this proposition cites articles of the decree itself, which have one version each in the archive. The authentic Gazette text, corrections and amendments after the archive date were not verified.","LR5 improvement 2026-12-23: split from the compound record lk-7822fcd6-6d80-4f87-a320-30860391c93d, which reviewers, last an Opus initial review (claude-20261223-rv17a), found joined three independently amendable rules of art. 17; this record states § 3, sale, free transfer and destruction of unclaimed goods. Quotations re-checked against the archived Codex text. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-7822fcd6-6d80-4f87-a320-30860391c93d","evidenceIds":["e1"],"note":"Atomic successor of the compound record on art. 17: sale, free transfer or destruction of unclaimed goods (§ 3)."},{"type":"DEPENDS_ON","target":"lk-5e3f5dcc-4099-4c37-8889-7d5b8c3006de","evidenceIds":["e4","e5"],"note":"The fourteen-day bar runs from the copy of the custody report that § 1 requires."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e7","e8"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 17, Art. 25. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-93ea4eb6-8729-4e87-8697-adf1901daa87

- inputSha256: `547bd5d736be45ea9279ab0ceb60d9789d2527bba62b668d8a05868e143e6ece`
- dependencyDigests: `{"lk-754a5c77-51e7-4028-87d3-5102248bdeaa": "ad91285847ffb51902b87843f7a1aaa2aa769f63ab3c7ae29183992b60b0efbd"}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-794d3c376e17530093937b9d (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-401794256d83afaad3adaaca (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-ff0e4d2145fc4c2f19e8b3e4 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-f2f2fadb1de3aecef10809ab (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-1d3d0b442baafc410ee58c78 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-ec957f8218bf12426b6c4866 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-fe0e29b23293dcc16f12a2a3 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7f84fe9513c688118879b18b (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-0742d1f64debd12f65494ea0 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-91d6d360cfef761b39496894 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-435b3901223b83abc1e1f40b (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-900dda3a57ed527dcefafaae (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-719608b09d9c15d0d8e33506 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7a3b7d9c4ceabaf187d71e15 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4c9897f575ba170c8670cff4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-93ea4eb6-8729-4e87-8697-adf1901daa87","kind":"obligation","title":"Omgevingshandhavingsbesluit annex 2, art. 13, § 1, second paragraph (version from 1 April 2026): supervisors or their contractors pack on site each part of a sample that they do not analyse on site and seal it with their own seal or the seal of the supervisor who had the sampling carried out, to prevent any substitution, removal or addition","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-401794256d83afaad3adaaca","versionStart":"2026-04-01","quote":"BIJLAGE 2 (vanaf 2026-04-01)"},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-1d3d0b442baafc410ee58c78","versionStart":"2026-04-01","quote":"§1. Technische controles, meer bepaald monsternemingen, metingen, proeven, analyses en verificaties als vermeld in artikel 15, §3, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, worden uitgevoerd conform de bepalingen, vermeld in paragraaf 2, en bijlage 2, die bij dit besluit is gevoegd."},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7f84fe9513c688118879b18b","versionStart":"2026-04-01","quote":"Art. 10. De toezichthouders nemen conform artikel 9, §2, van dit besluit, monsters of geven opdracht ze te laten nemen, en analyseren ze zelf of laten ze analyseren. De toezichthouders bepalen het tijdstip waarop en de bedrijfsomstandigheden waaronder de monsterneming plaatsvindt."},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-435b3901223b83abc1e1f40b","versionStart":"2026-04-01","quote":"De toezichthouders of hun opdrachtnemers, vermeld in artikel 9 van deze bijlage, verzamelen elk deel van het monster in een of meer gepaste recipiënten of in een geschikte middenstof, afhankelijk van de aard van de te bemonsteren stof, de bewaring en de te verrichten analyses."},{"id":"e5","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-435b3901223b83abc1e1f40b","versionStart":"2026-04-01","quote":"Elk deel van het monster dat toezichthouders of de opdrachtnemers, vermeld in het eerste lid, niet ter plaatse analyseren, verpakken ze ter plaatse en verzegelen ze met hun zegel of met het zegel van de toezichthouder die de monsterneming heeft laten uitvoeren."},{"id":"e6","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-435b3901223b83abc1e1f40b","versionStart":"2026-04-01","quote":"Dat gebeurt om elke vervanging, verwijdering of bijvoeging van welke aard ook te vermijden."},{"id":"e7","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad."}],"actor":{"text":"Supervisors competent for environmental enforcement, or the contractors (opdrachtnemers) referred to in annex 2, art. 13, § 1, first paragraph, who take the sample.","evidenceIds":["e4","e5"]},"action":{"text":"Pack on site, and seal with their own seal or with the seal of the supervisor who had the sampling carried out, each part of the sample that is not analysed on site, so as to prevent any substitution, removal or addition.","evidenceIds":["e5","e6"]},"conditions":[{"text":"Annex 2 lays down the modalities of the technical controls (samplings, measurements, tests, analyses and verifications referred to in Kaderdecreet Vlaamse Handhaving art. 15, § 3) that art. 9, § 1 of the decree makes subject to art. 9, § 2 and annex 2.","evidenceIds":["e2"]},{"text":"Supervisors take or order samples in accordance with art. 9, § 2 (annex 2, art. 10).","evidenceIds":["e3"]},{"text":"The part of the sample is not analysed on site; the rule applies to every such part, including the part for analysis and a sample consisting of a single part.","evidenceIds":["e5"]}],"timing":[{"text":"Packing and sealing take place on site.","evidenceIds":["e5"]},{"text":"Annex 2 version from 1 April 2026; the decree, except art. 18, enters into force on 1 April 2026 (art. 25, 3°). Art. 20 repeals earlier rules, among them the Flemish Government decree of 12 December 2008 implementing DABM title XVI; the transitional articles 21 to 24 concern other matters, and no transitional rule on sampling under annex 2 was found.","evidenceIds":["e1","e7"]}],"limitations":["Successor of lk-199728c2-ed72-4c38-b441-1fef7ff2ef4b (split in LR5 improvement 2026-12-17), itself a successor of lk-534f0f60-a344-4248-a1ce-965bc1ec622c: covers only the packing and sealing on site of parts not analysed on site under annex 2, art. 13, § 1, second paragraph. The other parts of the former record: annex 2, art. 12, § 1 (two-part sample and single-part exceptions) in lk-49c64236-ae95-4e90-b3ff-e7d1a721b29f; annex 2, art. 16 (counter-sample handover, ten-working-day availability and notice) in lk-33d8352b-6b75-4573-964f-ebd21a2ad8ff. The requisition of means is in lk-0c3db813-8838-4c00-9feb-1e0416007b15; the sampling report in lk-2a5adb2f-2b4c-423d-8229-064de6323271; counter-analysis costs in lk-d3ea5ee2-cb43-4542-a744-443ace78867b; reference methods in lk-754a5c77-51e7-4028-87d3-5102248bdeaa.","Purpose stated in the text: to prevent any substitution, removal or addition (art. 13, § 1, second paragraph, last sentence). Art. 13, § 1, first paragraph (each part collected in one or more suitable containers or a suitable medium, depending on the substance, storage and analyses) is cited only to identify the contractors; art. 13, § 2 (outer packaging marked with an identifier, the nature of the substance, the date and hour of sampling, and the name and signature of the supervisor) and art. 17 (storage and transport) were read and not restated.","Art. 13, § 1, first paragraph refers to contractors 'vermeld in artikel 9 van deze bijlage', but annex 2, art. 9 in the archived text concerns technical controls of electromagnetic waves and does not mention contractors; art. 9, § 2 of the decree itself names recognised persons. This record does not resolve the reference. No exception to art. 13, § 1 was found in annex 2; that does not establish that none exists.","For Flie, a site log could record that a sealed sample part was seen or received as a company-entered fact; Flie should not assess whether sampling was lawful.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). This record cites annex 2 in the consolidated text headed 'BIJLAGE 2 (vanaf 2026-04-01)', which holds arts. 1 to 19 of the annex. The archive also lists the annex article by article, where art. 10 alone is headed '(vanaf )'; since the consolidated annex of 1 April 2026 contains art. 10 with the same wording, that blank heading is treated as an extraction artefact. No later version of annex 2 is archived. The authentic Gazette text, corrections and amendments after the archive date were not verified.","LR5 improvement 2026-12-17: created as an atomic successor of lk-199728c2-ed72-4c38-b441-1fef7ff2ef4b after the blind Opus final review run-lr5-opus-w24-g2-fb found the record compound (ATOMICITY, MAJOR; run-lr5-opus-w24-g2-fa raised the same point as MINOR); art. 9, § 1 of the decree (which subjects technical controls to annex 2) is now cited as the scope provision.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-199728c2-ed72-4c38-b441-1fef7ff2ef4b","evidenceIds":["e5"],"note":"Atomic successor: annex 2, art. 13, § 1 packing and sealing on site."},{"type":"DEPENDS_ON","target":"lk-754a5c77-51e7-4028-87d3-5102248bdeaa","evidenceIds":["e3"],"note":"Samples are taken in accordance with art. 9, § 2 (reference methods), stated in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"],"note":"Start of the archived Codex Vlaanderen version of Art. 29, Art. 9, Art. 10, Art. 13, Art. 25, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bb53e5e4-c4e0-468d-83a6-d48143ae5505

- inputSha256: `02f69d6790229afb313e668bd325ab606bb785517a6c8917235268a8f5f4bd4a`
- dependencyDigests: `{"lk-0ae81321-b37c-442a-847c-1e8a8ac54858": "3aa7911a29e44434da0c6c9d1afacc823353a087dd06dda76faf5888a08a451e"}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-548a34ad5d3120a2ee3a649a (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-cbfc212d3baa59eb8e754aae (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-1698f167eae7aac6f3de50cc (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-85cf009726543395cffa4a18 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-36cb6dd20526b411b2997663 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-dcd7dad47800ba41b337a4bc (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7cbe20897bfbece1a8e09a80 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4e7edad199579e18abe6860c (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-719608b09d9c15d0d8e33506 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7a3b7d9c4ceabaf187d71e15 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4c9897f575ba170c8670cff4 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-03288790f59fac47d915894f (context), flemish-vlarema-amendment-decree-2026-06-05/p-79e9030d6358a574e5425159 (context), flemish-vlarema-amendment-decree-2026-06-05/p-6c962169505f2cd2d3e43e78 (cited), flemish-vlarema-amendment-decree-2026-06-05/p-8d5063b5080b0cabee414c8e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bb53e5e4-c4e0-468d-83a6-d48143ae5505","kind":"definition","title":"Omgevingshandhavingsbesluit art. 6 § 3: the leading official of a Flemish entity listed in art. 6 § 2 may, taking account of the entity's tasks, appoint categories of supervisors among its staff whose supervision and investigation remit is limited to one or more competence packages (Spatial Planning Code; environmental-management regulations; environmental-hygiene regulations; environmental noise rules) or who do not have the status of judicial police agent","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-cbfc212d3baa59eb8e754aae","versionStart":"2026-04-01","quote":"§3. Onder de personeelsleden, vermeld in §2, kan de leidend ambtenaar van hun entiteit, rekening houdend met de taken van de entiteit, categorieën van toezichthouders aanstellen waarvan de toezichts- en opsporingsopdracht op de volgende wijze wordt beperkt:"},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-cbfc212d3baa59eb8e754aae","versionStart":"2026-04-01","quote":"1° ze kan worden beperkt tot een of meer van de volgende bevoegdheidspakketten:\na) de handhaving van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009;\nb) de handhaving van de milieubeheerregelgeving;\nc) de handhaving van de milieuhygiëneregelgeving;\nd) de handhaving van milieuvoorschriften voor geluid;"},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-cbfc212d3baa59eb8e754aae","versionStart":"2026-04-01","quote":"2° ze kan worden beperkt tot toezichthouders zonder hoedanigheid van agent van gerechtelijke politie."},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-36cb6dd20526b411b2997663","versionStart":"2026-04-01","quote":"§1. In dit artikel wordt verstaan onder milieubeheerregelgeving: de regelgeving, vermeld in artikel 16.1.1, §1, eerste lid, 2°, 3°, 4°, 5°/1, 7°, 9°, 11°, 12°, 14°, 15°, 16°, 17°bis, 19°, 21°, 22°, van het decreet van 5 april 1995, artikel 12 van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen en de regelgeving, vermeld in artikel 3, 1°, 2°, 5°, 8°, 13°, 22° en 24°, van dit besluit."},{"id":"e5","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7cbe20897bfbece1a8e09a80","versionStart":"2026-07-23","quote":"8° milieuhygiëneregelgeving: de regelgeving, vermeld in artikel 16.1.1, §1, eerste lid, 1°, 5°, 5°/1, 6°, 8°, 9°, 10°, 12°, 13°bis, 17°, 17°bis, 18°, 19°, 19°bis, 19°ter, 21°, 23°, van het decreet van 5 april 1995, en de regelgeving, vermeld in artikel 3, 3°, 4°, 6°, 7°, 9° tot en met 12°, 14° t/m 21°, 23°, 25° tot en met 34°, en in artikel 4, van dit besluit;"},{"id":"e6","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e7","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7cbe20897bfbece1a8e09a80","versionStart":"2026-07-23","quote":"ART 2. (vanaf 2026-07-23)"},{"id":"e8","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-85cf009726543395cffa4a18","versionStart":"2026-04-01","quote":"ART 6. (vanaf 2026-04-01)"},{"id":"e9","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"ART 25. (vanaf 2026-04-01)"},{"id":"e10","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"De volgende regelgevende teksten treden in werking op 1 april 2026:"},{"id":"e11","sourceId":"flemish-vlarema-amendment-decree-2026-06-05","passageId":"p-6c962169505f2cd2d3e43e78","versionStart":"2026-07-23","quote":"In artikel 2, 8° van het besluit van de Vlaamse Regering van 23 mei 2025 over de omgevingshandhaving wordt de zinsnede “tot en met 32°,” vervangen door de zinsnede “tot en met 34°,”."}],"actor":{"text":"The leading official (leidend ambtenaar) of an entity listed in art. 6, § 2.","evidenceIds":["e1"]},"action":{"text":"May appoint, among the staff of art. 6, § 2 and taking account of the entity's tasks, categories of supervisors whose supervision and investigation remit is limited to one or more competence packages, or limited to supervisors without the status of judicial police agent.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The competence packages are: (a) enforcement of the Flemish Spatial Planning Code of 15 May 2009; (b) enforcement of environmental-management regulations (milieubeheerregelgeving, defined in art. 6, § 1 by listed points of DABM art. 16.1.1, § 1, first paragraph, Materials Decree art. 12 and listed points of art. 3 of the decree); (c) enforcement of environmental-hygiene regulations (milieuhygiëneregelgeving, defined in art. 2, 8°); (d) enforcement of environmental rules on noise.","evidenceIds":["e2","e4","e5"]}],"timing":[{"text":"Applies from 1 April 2026 (art. 25, 3°).","evidenceIds":["e6"]}],"limitations":["Successor of lk-1f5ade70-6d9e-46a5-a50e-dd95b3ecf9d5 (split in LR5 improvement 2026-12-17): covers only the remit limitation of art. 6, § 3.. The definition and the list of entities are in lk-0ae81321-b37c-442a-847c-1e8a8ac54858; the class 1 exclusion for local supervisors is in lk-0bf62619-6a50-4cd2-a657-d6a434436a42.","Which categories an entity has actually appointed, and with which limited remit, follows from appointment decisions that are not archived; a company cannot infer from this record that a given inspector lacks competence. Kaderdecreet art. 8, § 3 separately allows the Flemish Government to limit the remit of categories of supervisors or withhold the status of judicial police agent; that power is not restated here.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). This record cites articles of the decree itself, which have one version each in the archive. The authentic Gazette text, corrections and amendments after the archive date were not verified.","LR5 improvement 2026-12-17: created as an atomic successor of lk-1f5ade70-6d9e-46a5-a50e-dd95b3ecf9d5 after two blind Opus initial reviews (run-lr5-opus-w24-85c2-a and -b) found the original compound; quotations re-checked against the archived decree.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1f5ade70-6d9e-46a5-a50e-dd95b3ecf9d5","evidenceIds":["e1","e2","e3"],"note":"Atomic successor: art. 6, § 3 limitation of remits by the leading official."},{"type":"DEPENDS_ON","target":"lk-0ae81321-b37c-442a-847c-1e8a8ac54858","evidenceIds":["e1"],"note":"Applies to the staff of art. 6, § 2 (\"Onder de personeelsleden, vermeld in §2\"), stated in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-23","evidenceIds":["e7","e8","e9","e10","e11"],"note":"Start of the quoted wording of art. 2, 8° (definition of environmental-hygiene regulations). The power of art. 6, § 3, with its four packages has applied since 1 April 2026 (art. 25, 3°). The decree of 5 June 2026 (art. 25) only extended a cross-reference in art. 2, 8°, from 'tot en met 32°' to 'tot en met 34°' with effect from 23 July 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e73145bd-8fe0-4d7b-9c44-3a22b20687c2

- inputSha256: `354e835e95d35bf2fe1b540cc5b096bd32f3df8fb17c7b31d06b47971909e8c3`
- dependencyDigests: `{"lk-72c24059-7615-4b25-bf23-d6aafedfb9d7": "be9cf4c45bf699542234adf64d5f88ad7fd3057e23ec5dd7e025cccb2b753fab"}`
- passages: flemish-gipod-decree-2014/p-0c1b6cdf958fe2ecf13fcf13 (context), flemish-gipod-decree-2014/p-1f5ea6647be7806e4b7bd2a9 (cited), flemish-gipod-decree-2014/p-0d424b20f8ea420e5675c2cf (context), flemish-gipod-decree-2014/p-4ff74b44b45e4c0915ce7a94 (context), flemish-gipod-decree-2014/p-99f3481021252dffe47169d6 (cited), flemish-gipod-decree-2014/p-6db8908ee5b05f887ebb5b51 (cited), flemish-gipod-decree-2014/p-c07249f3d02846aeb6bb196c (context), flemish-gipod-decree-2014/p-76e0ae58501d3e2733aef2a9 (context), flemish-gipod-decree-2014/p-1c8c431b2d38c28b946ed7bd (cited), flemish-gipod-decree-2014/p-1dcd9118e5e22edf62c2ff7a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e73145bd-8fe0-4d7b-9c44-3a22b20687c2","kind":"obligation","title":"GIPOD decree of 4 April 2014, art. 9/3, fourth paragraph (version from 1 January 2022): the initiator (the natural or legal person who carries out an occupation of the public road or has it carried out) or a person it has designated applies for the signalisation permit with the data required under arts. 8, § 5 and 9, § 3","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-gipod-decree-2014","passageId":"p-1f5ea6647be7806e4b7bd2a9","versionId":"1440060","versionStart":"2022-01-01","quote":"De initiatiefnemer of een natuurlijk of rechtspersoon die de initiatiefnemer heeft aangewezen, dient de aanvraag tot een signalisatievergunning in met de vereiste gegevens conform artikel 8, § 5, en artikel 9, § 3."},{"id":"e2","sourceId":"flemish-gipod-decree-2014","passageId":"p-99f3481021252dffe47169d6","versionId":"1546589","versionStart":"2026-07-23","quote":"7° initiatiefnemer: de natuurlijke persoon of rechtspersoon die een inname uitvoert of laat uitvoeren;"},{"id":"e3","sourceId":"flemish-gipod-decree-2014","passageId":"p-6db8908ee5b05f887ebb5b51","versionId":"1546589","versionStart":"2026-07-23","quote":"8° /3 signalisatievergunning: de vergunning van de bevoegde overheid om voor de uitvoering van grondwerken, werken of evenementen signalisatie te plaatsen, conform artikel 78.1.1 van het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg."},{"id":"e4","sourceId":"flemish-gipod-decree-2014","passageId":"p-1c8c431b2d38c28b946ed7bd","versionId":"1546591","versionStart":"2026-07-23","quote":"§ 5. De initiatiefnemer, of een natuurlijk persoon of rechtspersoon die de initiatiefnemer heeft aangewezen, dient alle aanvragen tot signalisatievergunning of jaarvergunning signalisatie, met uitzondering van de aanvragen voor signalisatie op autosnelwegen, bij de gemeente in via het e-loket van de gemeente of via het e-loket van het GIPOD als de gemeente zelf niet over een e-loket beschikt."}],"actor":{"text":"The initiator (the natural or legal person who carries out an occupation or has it carried out), or a natural or legal person the initiator has designated.","evidenceIds":["e1","e2"]},"action":{"text":"Apply for the signalisation permit (the competent authority's permit to place signalisation for earthworks, works or events under art. 78.1.1 of the Road Code) with the data required under arts. 8, § 5 and 9, § 3.","evidenceIds":["e1","e3"]},"timing":[{"text":"Art. 9/3, fourth paragraph sets no period of its own; article version from 1 January 2022.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen open-data version of the GIPOD decree of 4 April 2014 (SHA-256 fd37a1c0…). Art. 9/3 version 1440060 (from 1 January 2022) is the latest version of that article in the archived consolidated text, which already contains the versions from 23 July 2026 of other articles (among them arts. 2, 3, 8 and 9); no later or future version of art. 9/3 is listed there. Amendments after the archive date were not checked.","The fourth paragraph has no condition in its wording: the five hindrance situations of the first paragraph are written as the condition of the municipality's hindrance entry (lk-c71b1526-db98-4da5-8584-916ec62a9a33), not of this application.","The filing route (municipal e-desk, or the GIPOD e-desk if the municipality has none) and the exclusion of signalisation on motorways are set by arts. 8, § 5 and 9, § 3 (versions from 23 July 2026), stated in lk-72c24059-7615-4b25-bf23-d6aafedfb9d7; this record does not repeat them as its own rule.","A contractor that carries out the occupation fits the definition of initiator, and so does a client that has it carried out; the text does not say which of them must apply when both fit, and a designated person may apply for the initiator.","Flie does not connect to GIPOD or to municipal e-desks; a site record could remind the office to apply for the signalisation permit as the company's own planning aid, never as confirmation that a permit was applied for or granted.","Split in LR5 from lk-03a2dea2-e1d6-402f-b749-d5a4366d9eac; passages: p-1f5ea6647be7806e4b7bd2a9, p-99f3481021252dffe47169d6, p-6db8908ee5b05f887ebb5b51, p-1c8c431b2d38c28b946ed7bd.","LR5 improvement 2026-12-17: split from the compound record lk-03a2dea2-e1d6-402f-b749-d5a4366d9eac, which two blind Opus initial reviews (run-lr5-opus-w24-36f6-a and -b, package lp-36f6a23b7b0194829ef02e47) found joined separate duties with different actors or triggers; this record states the initiator's signalisation-permit application of art. 9/3, fourth paragraph, linked to the art. 8, § 5 and art. 9, § 3 record lk-72c24059 it refers to. Quotations re-checked against the archived texts. The original keeps its text and history.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-03a2dea2-e1d6-402f-b749-d5a4366d9eac","evidenceIds":["e1"],"note":"Atomic successor: art. 9/3, fourth paragraph (initiator applies for the signalisation permit)."},{"type":"DEPENDS_ON","target":"lk-72c24059-7615-4b25-bf23-d6aafedfb9d7","evidenceIds":["e1","e4"],"note":"Art. 9/3, fourth paragraph requires the data 'conform artikel 8, § 5, en artikel 9, § 3', the provisions stated in lk-72c24059."}]}
```

## lk-ef8d34e5-d1d0-4d76-a0d1-5d28ae09b6ed

- inputSha256: `ab2174b35f352cb546e7bb693a3c3a9b357133c7b8d86bb4b4b734be18340fe3`
- dependencyDigests: `{"lk-754a5c77-51e7-4028-87d3-5102248bdeaa": "ad91285847ffb51902b87843f7a1aaa2aa769f63ab3c7ae29183992b60b0efbd"}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-794d3c376e17530093937b9d (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-401794256d83afaad3adaaca (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-ff0e4d2145fc4c2f19e8b3e4 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-0a0bc733404cb3bcdb975903 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-5bed4bc014c9de1f68493f4a (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-2ce2508610037774e3a23e70 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-3b8025923a30e177d7540711 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-8ae4c7b84f4b66858b660471 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-f2f2fadb1de3aecef10809ab (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-1d3d0b442baafc410ee58c78 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-ec957f8218bf12426b6c4866 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-719608b09d9c15d0d8e33506 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7a3b7d9c4ceabaf187d71e15 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4c9897f575ba170c8670cff4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ef8d34e5-d1d0-4d76-a0d1-5d28ae09b6ed","kind":"financial","title":"Omgevingshandhavingsbesluit annex 2, art. 18 §§ 2-3 (version from 1 April 2026): when supervisors carry out on-site measurements or tests with measuring equipment imposed on the operator by legislation or by the environmental permit, they may have that equipment calibrated by a recognised laboratory or recognised environmental expert; the calibration costs are borne by the operator of the installation, and before the calibration the supervisor invites the operator or its representative to attend on site","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-401794256d83afaad3adaaca","versionStart":"2026-04-01","quote":"BIJLAGE 2 (vanaf 2026-04-01)"},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-5bed4bc014c9de1f68493f4a","versionStart":"2026-04-01","quote":"Art. 18. §1. De toezichthouders voeren conform artikel 9, §2, van dit besluit, metingen of beproevingen uit of geven opdracht om ze uit te voeren. De toezichthouders bepalen ook het tijdstip waarop en de bedrijfsomstandigheden waaronder de meting of beproeving wordt uitgevoerd."},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-2ce2508610037774e3a23e70","versionStart":"2026-04-01","quote":"§2. De metingen of beproevingen ter plaatse kunnen worden uitgevoerd met meetapparatuur die aan de exploitant is opgelegd door de wetgeving of door de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit."},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-2ce2508610037774e3a23e70","versionStart":"2026-04-01","quote":"De toezichthouder mag een ijking van die meetapparatuur laten uitvoeren door een daartoe erkend laboratorium of door een daartoe erkende milieudeskundige. De ijkingskosten zijn voor rekening van de exploitant van de inrichting."},{"id":"e5","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-3b8025923a30e177d7540711","versionStart":"2026-04-01","quote":"§3. Vóór de toezichthouder conform paragraaf 2 overgaat tot de ijking van meetapparatuur, nodigt de toezichthouder de exploitant of de vertegenwoordiger van de exploitant ter plaatse uit om die ijking bij te wonen."},{"id":"e6","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-1d3d0b442baafc410ee58c78","versionStart":"2026-04-01","quote":"§1. Technische controles, meer bepaald monsternemingen, metingen, proeven, analyses en verificaties als vermeld in artikel 15, §3, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, worden uitgevoerd conform de bepalingen, vermeld in paragraaf 2, en bijlage 2, die bij dit besluit is gevoegd."},{"id":"e7","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad."}],"actor":{"text":"The operator (exploitant) of the classified installation or activity whose legally or permit-imposed measuring equipment is used, and the supervisor who has it calibrated.","evidenceIds":["e3","e4","e5"]},"action":{"text":"Bears the calibration costs when the supervisor has the operator's legally or permit-imposed measuring equipment, used for on-site measurements or tests, calibrated by a recognised laboratory or recognised environmental expert.","evidenceIds":["e3","e4"]},"conditions":[{"text":"The measurement or test takes place on site with measuring equipment imposed on the operator by legislation or by the environmental permit for the operation of the classified installation or activity; such measurements are technical controls carried out under art. 9, § 1 and annex 2.","evidenceIds":["e3","e6"]},{"text":"Before the calibration the supervisor invites the operator or the operator's representative to attend the calibration on site.","evidenceIds":["e5"]}],"timing":[{"text":"The invitation precedes the calibration.","evidenceIds":["e5"]},{"text":"Annex 2 version from 1 April 2026; the decree applies from 1 April 2026 (art. 25, 3°).","evidenceIds":["e1","e7"]}],"limitations":["Successor of lk-27ec93fb-9008-4aeb-9b90-730c892299f0 (split in LR5 improvement 2026-12-17): covers only the operator-borne calibration cost and prior invitation of annex 2, art. 18, §§ 2-3.. The measurement report is in lk-5709d3b2-f122-486e-86e3-c8b740189aab; the reference-method hierarchy of art. 9, § 2 is in lk-754a5c77-51e7-4028-87d3-5102248bdeaa.","Context, not restated as separate records: art. 18, § 1 (e2) has supervisors carry out or order measurements or tests in accordance with art. 9, § 2 and set the time and operating conditions; annex 2, arts. 5 to 7 state that technical controls of noise, vibration and light nuisance consist in measuring the sound level, vibrations and light intensity. Art. 18 applies to all measurements and tests of annex 2, chapter 3, not only to noise, vibration and light.","The decree sets no period for the invitation and does not say what follows if the operator does not attend. It gives the operator no right to a counter-measurement comparable to the counter-sample of annex 2, arts. 12 and 16; whether such a right exists elsewhere was not checked. Applicable limit values (VLAREM II, permit conditions, municipal police regulations) were not researched.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). This record cites annex 2 in the consolidated text headed 'BIJLAGE 2 (vanaf 2026-04-01)', which holds arts. 1 to 19 of the annex. The archive also lists the annex article by article, where art. 10 alone is headed '(vanaf )'; since the consolidated annex of 1 April 2026 contains art. 10 with the same wording, that blank heading is treated as an extraction artefact. No later version of annex 2 is archived. The authentic Gazette text, corrections and amendments after the archive date were not verified.","LR5 improvement 2026-12-17: created as an atomic successor of lk-27ec93fb-9008-4aeb-9b90-730c892299f0 after two blind Opus initial reviews (run-lr5-opus-w24-85c2-a and -b) found the original compound; the annex version is now evidenced by the annex 2 heading instead of an article heading.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-27ec93fb-9008-4aeb-9b90-730c892299f0","evidenceIds":["e3","e4","e5"],"note":"Atomic successor: annex 2, art. 18, §§ 2-3 calibration at the operator's cost after invitation."},{"type":"DEPENDS_ON","target":"lk-754a5c77-51e7-4028-87d3-5102248bdeaa","evidenceIds":["e2"],"note":"Measurements and tests are carried out in accordance with art. 9, § 2 (reference methods), stated in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"],"note":"Start of the archived Codex Vlaanderen version of Art. 29, Art. 18, Art. 9, Art. 25, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-materials-decree-2011 p-ffcb4c20684b0f80da055998 (context by lk-0599a99c-3242-4017-9e2b-65fce119e045)

```text
§ 3. Het afgiftebewijs vermeldt :
1° datum van afgifte;
2° naam en woonplaats van de producent of de inrichting waarvan de afvalstoffen in ontvangst worden genomen;
3° naam en woonplaats van de natuurlijke persoon of rechtspersoon, vermeld in paragraaf 1, 2° en 3°, aan wie de afvalstoffen worden afgegeven;
4° aard, herkomst, samenstelling en hoeveelheid van de afgegeven afvalstoffen;
5° beoogde wijze van verwerking.
De Vlaamse Regering kan nadere regels vaststellen voor het afgiftebewijs, vermeld in paragraaf 2 en 3.
```

### flemish-materials-decree-2011 p-3afe76ecf447ffae6b41cc0b (cited by lk-0599a99c-3242-4017-9e2b-65fce119e045)

```text
§ 1. Gevaarlijke afvalstoffen die worden verwijderd, moeten worden geregistreerd en geïdentificeerd.
```

### flemish-materials-decree-2011 p-1b1732a9c5966f94c7547bf9 (context by lk-0599a99c-3242-4017-9e2b-65fce119e045)

```text
§ 2. Gevaarlijke afvalstoffen moeten bij de inzameling, het vervoer en de tijdelijke opslag deugdelijk zijn verpakt of opgeslagen en voorzien worden van een etiket, overeenkomstig de geldende internationale en Europese voorschriften. Telkens als gevaarlijke afvalstoffen worden vervoerd, moet er een identificatieformulier bijgevoegd zijn, al dan niet in elektronische vorm, met de toepasselijke gegevens, vermeld in bijlage I B van verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad van 14 juni 2006 betreffende de overbrenging van afvalstoffen.
De Vlaamse Regering kan nadere regels vaststellen voor de verpakking, opslag en identificatie van gevaarlijke afvalstoffen.
```

### flemish-materials-decree-2011 p-ad1f9981b8ee2565b67030a9 (context by lk-0599a99c-3242-4017-9e2b-65fce119e045)

```text
§ 1. In dit decreet wordt verstaan onder :
1° afvalstof : elke stof of elk voorwerp waarvan de houder zich ontdoet, voornemens is zich te ontdoen of zich moet ontdoen. Worden niet als afvalstoffen beschouwd :
a) gasvormige effluenten die in de atmosfeer worden uitgestoten, en koolstofdioxide dat wordt afgevangen en getransporteerd met het oog op geologische opslag, en dat geologisch is opgeslagen overeenkomstig het decreet van 8 mei 2009 betreffende de diepe ondergrond, dan wel op grond van artikel 37, tweede lid, van het decreet van 8 mei 2009 betreffende de diepe ondergrond buiten het toepassingsgebied van dit laatstgenoemde decreet valt;
b) dierlijke mest als vermeld in het decreet van 22 december 2006 houdende de bescherming van water tegen de verontreiniging door nitraten uit agrarische bronnen;
c) afvalwater dat voldoet aan de geldende lozingsvoorwaarden zoals opgenomen in, hetzij de omgevingsvergunning van de producent van het afvalwater, hetzij in de van toepassing zijnde algemene of sectorale voorwaarden inzake lozing van dat afvalwater in oppervlaktewater, zoals vermeld in het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, en dat nuttig wordt gebruikt in een productieproces;
d) huishoudelijk en bedrijfsafvalwater dat overeenkomstig de bepalingen van het decreet van 24 januari 1984 inzake het grondwaterbeheer en van het decreet van 25 april 2014 betreffende de omgevingsvergunning indirect wordt geloosd in het grondwater;
e) onuitgegraven bodem, met inbegrip van duurzaam met de bodem verbonden gebouwen;
f) radioactieve afvalstoffen, voor zover ze niet als vrijgegeven afvalstoffen worden beschouwd als vermeld in het samenwerkingsakkoord tussen de federale Staat en de Gewesten van 17 oktober 2002 met betrekking tot het beheer van vrijgegeven afvalstoffen;
g) stoffen die bestemd zijn voor gebruik als voedermiddelen als vermeld in artikel 3, lid 2, g), van verordening (EG) nr. 767/2009 van het Europees Parlement en de Raad van 13 juli 2009 betreffende het in de handel brengen en het gebruik van diervoeders, tot wijziging van Verordening (EG) nr. 1831/2003 van het Europees Parlement en de Raad en tot intrekking van Richtlijn 79/373/EEG van de Raad, Richtlijn 80/511/EEG van de Commissie, Richtlijnen 82/471/EEG, 83/228/EEG, 93/74/EEG, 93/113/EG en 96/25/EG van de Raad en Beschikking 2004/217/EG van de Commissie, en die geen dierlijke bijproducten bevatten of daaruit bestaan;
h) het gebruik van teruggewonnen water waarvoor een toelating voor gebruik werd afgeleverd of waarvoor een melding met aktename gebeurde overeenkomstig het besluit van de Vlaamse regering van 14 juli 2023 houdende reglementering inzake de kwaliteit en de productie, de levering en het gebruik van teruggewonnen water;
i) ongezuiverd afvalwater, uitgezonderd afvalwater van afvalverwerkende activiteiten, dat met het oog op de zuivering en lozing ervan, vervoerd wordt tussen twee bedrijven die behoren tot dezelfde vennootschapsgroep;
j) het al dan niet verontreinigde water dat wordt geloosd in een oppervlaktewater of in de openbare waterzuiveringsstructuur. In deze context wordt de in-situbehandeling, met inbegrip van de ontwatering van het ter plaatse geproduceerde slib, die bedoeld is om dat water in overeenstemming te brengen met de milieuvoorwaarden die gelden voor de lozing, niet als een afvalstoffenverwerking aanzien;
k) bemalingswater zoals gedefinieerd in het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne dat terug in de ondergrond gebracht of nuttig gebruikt wordt overeenkomstig de bepalingen van titel II van VLAREM;
2° afvalstoffenhandelaar : iedere onderneming die als verantwoordelijke optreedt bij het aankopen en vervolgens verkopen van afval, met inbegrip van handelaars die de afvalstoffen niet fysiek in hun bezit hebben;
3° afvalstoffenmakelaar : iedere onderneming die ten behoeve van anderen de verwijdering of de nuttige toepassing van afvalstoffen organiseert, met inbegrip van makelaars die de afvalstoffen niet fysiek in hun bezit hebben;
4° afvalstoffenproducent : elke natuurlijke persoon of rechtspersoon wiens activiteiten afvalstoffen voortbrengen, zijnde de eerste afvalproducent, of eenieder die voorbehandelingen, vermengingen of andere bewerkingen verricht die leiden tot een wijziging in de aard of de samenstelling van die afvalstoffen;
5° afvalstoffenverwerking : nuttige toepassing of verwijdering, met inbegrip van voorbereidende handelingen die aan nuttige toepassing of verwijdering voorafgaan;
5° /1 asbesthoudende materialen:
a) materialen die op basis van voorkennis en een beoordeling met het blote oog of op basis van een geldige monstername en analyse asbest bevatten;
b) asbestverdachte materialen tenzij de afwezigheid van asbest met zekerheid kan worden aangetoond op basis van een geldige monstername en analyse;
```

### flemish-materials-decree-2011 p-38fbca2c18b9de426f196c14 (cited by lk-0599a99c-3242-4017-9e2b-65fce119e045)

```text
5° /2 asbestverdachte materialen: materialen die op basis van voorkennis en een beoordeling met het blote oog mogelijk asbest bevatten;
6° bedrijfsafvalstoffen : afvalstoffen die ontstaan ten gevolge van een industriële, ambachtelijke of wetenschappelijke activiteit, en de afvalstoffen die daarmee gelijkgesteld worden bij een besluit van de Vlaamse Regering;
7° beheren van afvalstoffen : het inzamelen, het tussentijds opslaan en overslaan, het vervoeren, het nuttig toepassen, met inbegrip van sortering, en het verwijderen van afvalstoffen, met inbegrip van het houden van toezicht op die handelingen en het uitvoeren van de nazorg voor de stortplaatsen na sluiting, en met inbegrip van activiteiten van afvalstoffenhandelaars of -makelaars;
8° beste beschikbare technieken: beste beschikbare technieken als vermeld bij of krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 25 april 2014 betreffende de omgevingsvergunning;
9° bijzondere afvalstoffen : huishoudelijke, gevaarlijke, bedrijfsafvalstoffen of andere afvalstoffen die wegens hun aard, samenstelling, herkomst of verwerking een bijzondere regeling behoeven. De Vlaamse Regering kan bepalen welke afvalstoffen als bijzondere afvalstoffen worden beschouwd;
9° /1 bioafval: biologisch afbreekbaar tuin-en plantsoenafval, levensmiddelen-en keukenafval van huishoudens, kantoren, restaurants en andere voedingsdiensten, groothandels, kantines, cateringfaciliteiten en winkels, en vergelijkbare afvalstoffen van de levensmiddelenindustrie;
10° de OVAM : de Openbare Vlaamse Afvalstoffenmaatschappij, vermeld in artikel 10.3.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
11° gemengd stedelijk afval : huishoudelijk afval, alsmede bedrijfs-, industrieel en institutioneel afval dat qua aard en samenstelling te vergelijken is met huishoudelijk afval, behoudens de in bijlage van beschikking 2000/532/EG onder 20 01 genoemde fracties die afzonderlijk aan de bron worden ingezameld, en de onder 20 02 van die bijlage genoemde andere afvalstoffen;
12° gescheiden inzameling : de inzameling waarbij een afvalstroom gescheiden wordt naar soort en aard van het afval om een specifieke behandeling te vergemakkelijken;
13° gevaarlijke afvalstoffen : afvalstoffen die een bijzonder gevaar voor de gezondheid van de mens of voor het milieu opleveren of kunnen opleveren of die in speciale inrichtingen verwerkt moeten worden. De Vlaamse Regering bepaalt welke afvalstoffen als gevaarlijke afvalstoffen worden beschouwd overeenkomstig de geldende Europese voorschriften;
14° grondstofverklaring : een verklaring afgeleverd door de Vlaamse overheid waarin wordt gesteld dat een bepaald materiaal niet of niet meer als een afvalstof moet worden beschouwd, eventueel gekoppeld aan een aantal randvoorwaarden;
15° hergebruik : elke handeling waarbij voorwerpen of componenten van voorwerpen die geen afvalstoffen zijn, opnieuw worden gebruikt voor hetzelfde doel als dat waarvoor zij waren bedoeld;
16° houder van afvalstoffen : de afvalstoffenproducent of de natuurlijke persoon of rechtspersoon die de afvalstoffen in zijn bezit heeft;
17° huishoudelijke afvalstoffen : afvalstoffen die ontstaan door de normale werking van een particuliere huishouding en afvalstoffen die daarmee gelijkgesteld worden bij een besluit van de Vlaamse Regering;
18° inzameling : het verzamelen van afvalstoffen, inclusief de voorlopige sortering en de voorlopige opslag van afvalstoffen, om deze daarna te vervoeren naar een afvalverwerkingsinstallatie;
19° levenscyclusdenken : een benadering waarbij wordt gekeken naar de effecten die optreden tijdens de hele levenscyclus van een materiaal;
19° /1 levensmiddelenafval: alle levensmiddelen als vermeld in artikel 2 van verordening (EG) nr. 178/2002 van het Europees Parlement en de Raad van 28 januari 2002 tot vaststelling van de algemene beginselen en voorschriften van de levensmiddelenwetgeving, tot oprichting van een Europese Autoriteit voor voedselveiligheid en tot vaststelling van procedures voor voedselveiligheidsaangelegenheden, die afvalstoffen zijn geworden;
20° lokale besturen : provincies, provinciebedrijven, gemeenten, gemeentebedrijven en intergemeentelijke samenwerkingsverbanden;
21° materiaal : elke stof die wordt of is ontgonnen, gewonnen, geteeld, verwerkt, geproduceerd, verdeeld, in gebruik genomen, afgedankt of opnieuw verwerkt, of elk voorwerp dat wordt geproduceerd, verdeeld, in gebruik genomen, afgedankt of opnieuw gebruikt, inclusief de daaruit ontstane afvalstoffen;
22° materiaalkringloop : het geheel van opeenvolgende handelingen in een levenscyclus of stofstroom, gaande van de ontginning of winning en teelt, over de verwerking, de productie, de distributie, de opslag of overslag, het transport, het gebruik en hergebruik, de afdanking, de verwijdering en het eventueel opnieuw inzetten waarbij een of meer materialen, bedoeld of onbedoeld, worden doorgegeven van de ene fase in de levenscyclus naar een andere;
```

### flemish-materials-decree-2011 p-32df2c1b2328b7b230b4999b (cited by lk-0599a99c-3242-4017-9e2b-65fce119e045)

```text
22° /1 niet-gevaarlijke afvalstof: een afvalstof die geen gevaarlijke afvalstof is;
23° nuttige toepassing : elke handeling met als voornaamste resultaat dat afvalstoffen een nuttig doel dienen door hetzij in de betrokken installatie, hetzij in de ruimere economie andere materialen te vervangen die anders voor een specifieke functie zouden zijn gebruikt, of waardoor de afvalstof voor die functie wordt klaargemaakt, alsook de handelingen die als dusdanig worden bepaald door de Vlaamse Regering;
24° preventie : maatregelen die worden genomen voordat een stof of voorwerp afvalstof is geworden, ter vermindering van :
a) de hoeveelheid afvalstoffen, inclusief via het hergebruik van voorwerpen of de verlenging van de levensduur van voorwerpen;
b) de negatieve gevolgen van de geproduceerde afvalstoffen voor het milieu en de menselijke gezondheid;
c) het gehalte aan schadelijke stoffen in materialen;
25° recyclage : elke nuttige toepassing waardoor afvalstoffen opnieuw worden bewerkt tot producten of stoffen, voor het oorspronkelijke doel of voor een ander doel. Dat omvat het opnieuw bewerken van organisch afval, maar het omvat niet energieterugwinning, noch het opnieuw bewerken tot materialen die bestemd zijn om te worden gebruikt als brandstof of als opvulmateriaal;
25° /1 regeling voor uitgebreide producentenverantwoordelijkheid: een reeks maatregelen die de Vlaamse Regering conform artikel 21 vaststelt om ervoor te zorgen dat producenten van producten de financiële of financiële en organisatorische verantwoordelijkheid dragen voor het beheer van de afvalfase in de levenscyclus van een product;
25° /2 stedelijk afval: gemengd afval en gescheiden ingezameld afval van huishoudens, met inbegrip van papier en karton, glas, metaal, plastic, bioafval, hout, textiel, verpakkingen, afgedankte elektrische en elektronische apparatuur, afgedankte batterijen en accu's, grofvuil, met inbegrip van matrassen en meubels, en gemengd afval en gescheiden ingezameld afval uit andere bronnen dan de voormelde bronnen als de aard en samenstelling van dat afval vergelijkbaar zijn met de aard en samenstelling van afval van huishoudens. Stedelijk afval omvat geen afval van productie, landbouw, bosbouw, visserij, septische tanks en het riolerings- en zuiveringsstelsel, met inbegrip van zuiveringsslib, afgedankte voertuigen of bouw- en sloopafval;
26° verwijdering : iedere handeling die geen nuttige toepassing is, zelfs indien de handeling er in tweede instantie toe leidt dat stoffen of energie worden teruggewonnen, alsook de handelingen die als dusdanig worden bepaald door de Vlaamse Regering;
27° voorbereiding voor hergebruik : elke nuttige toepassing die bestaat uit het controleren, schoonmaken of repareren, waarbij voorwerpen of componenten van voorwerpen die afvalstoffen zijn geworden, worden klaargemaakt zodat ze kunnen worden hergebruikt zonder dat verdere voorbehandeling nodig is.
De definitie, vermeld in het eerste lid, 25° /2, doet geen afbreuk aan de toewijzing van verantwoordelijkheden voor afvalbeheer aan publieke of private actoren.
```

### flemish-materials-decree-2011 p-3a06740228cef90a730b76c8 (context by lk-0599a99c-3242-4017-9e2b-65fce119e045)

```text
§ 2. Voor de toepassing van afdeling 6 van hoofdstuk 3 wordt verstaan onder:
1° asbest: de vezelachtige silicaten actinoliet, amosiet, anthofylliet, chrysotiel, crocidoliet en tremoliet;
1° /1 asbestveilig: een toestand waarin bij normaal gebruik van de constructie geen blootstellingsrisico's kunnen ontstaan voor mens en milieu doordat:
a) men zich heeft ontdaan van:
1) alle eenvoudig bereikbare hechtgebonden asbesthoudende materialen met niet-laag risico;
2) alle eenvoudig bereikbare niet-hechtgebonden asbesthoudende materialen, met uitzondering van asbesthoudende wandpleister met een laag risico;
3) alle dak- en gevelbekledingen, dakgoten, rookgaskanalen en hemelwaterafvoerkanalen bestaande uit asbestcement als ze zich aan de buitenzijde bevinden;
4) alle eenvoudig bereikbare asbesthoudende materialen die een afvalstof zijn, met uitzondering van uitgegraven of onuitgegraven steenslag, bodemen puinlagen;
5) alle eenvoudig bereikbare asbesthoudende materialen, met uitzondering van asbesthoudende wandpleister, die werden ingesloten of bedekt als risicobeheersmaatregel als vermeld in artikel 33/1, § 2;
b) de resterende asbesthoudende materialen veilig worden beheerd;
1°/3 asbestinventarisattest: attest afgeleverd door de OVAM voor een toegankelijke constructie met risicobouwjaar na het uitvoeren van de asbestinventaris, vermeld in artikel 33/10;
1°/4 asbestinventarisattest gemene delen: afzonderlijk asbestinventarisattest voor de gemene delen bij mede-eigendom van een toegankelijke constructie met risicobouwjaar;
1°/5 asbestinventarisattest gemeenschappelijk gebruikte delen: afzonderlijk asbestinventarisattest bij splitsing van het attest van een toegankelijke constructie met risicobouwjaar die toebehoort aan één eigenaar voor de delen, die gemeenschappelijk gebruikt worden door verschillende gebruikers in de constructie;
2° constructie met risicobouwjaar: de constructie met inbegrip van al wat onroerend is geworden door bestemming of incorporatie, met bouwjaar 2000 of ouder, met uitsluiting van de openbare ondergrondse infrastructuur die bestemd is voor de transit, het transport, de transmissie of de distributie van vaste, vloeibare of gasvormige stoffen, energie of informatie. Een constructie is een gebouw, een bouwwerk, een vaste inrichting, een verharding met uitzondering van steenslag, al dan niet bestaande uit duurzame materialen, in de grond ingebouwd, aan de grond bevestigd of op de grond steunend omwille van de stabiliteit, en bestemd om ter plaatse te blijven staan of liggen, ook al kan het goed uit elkaar genomen worden, verplaatst worden, of is het goed volledig ondergronds;
3° eenvoudig bereikbare asbesthoudende materialen: de asbesthoudende materialen die waar te nemen en weg te nemen zijn zonder de bouwkundige integriteit van een constructie of erfgoedkenmerken van een beschermd onroerend erfgoed aan te tasten binnen de normale beheers- en onderhoudscycli of een vergelijkbare stilstand bij industriële installaties. Asbesthoudende materialen die bedekt zijn door een ander materiaal, met uitzondering van een laag verf, coating, behang, kunststof of textiel, zijn niet eenvoudig bereikbaar, tenzij het bedekkend materiaal kan worden weggenomen zonder het bedekkende materiaal te beschadigen;
4° eigenaar: de volle of blote eigenaar. Wanneer het eigendomsrecht in onverdeeldheid is, wordt elk van de onverdeelde houders van dat recht hoofdelijk en ondeelbaar beschouwd als eigenaar;
4° /1 gebouweenheid: een in functioneel opzicht zelfstandige eenheid binnen een gebouw;
5° hechtgebonden asbesthoudende materialen: asbesthoudende materialen waarin de asbestvezels in oorsprong sterk gebonden zijn door een bindmiddel dat hoofdzakelijk bestaat uit cement, bitumen, mastiek, kunststof of lijm;
5° /1 laag risico: als op basis van de aard, de staat en het voorkomen van de asbesthoudende materialen het weinig waarschijnlijk is dat asbestvezels kunnen vrijkomen;
6° niet-hechtgebonden asbesthoudende materialen: alle asbesthoudende materialen die niet hechtgebonden zijn;
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-794d3c376e17530093937b9d (context by lk-49c64236-ae95-4e90-b3ff-e7d1a721b29f, lk-93ea4eb6-8729-4e87-8697-adf1901daa87, lk-ef8d34e5-d1d0-4d76-a0d1-5d28ae09b6ed)

```text
Art. 28. Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006, en dit in het licht van de Vlaamse bevoegdheden ter bescherming van het leefmilieu zoals bepaald in artikel 6, §1, II, eerste lid, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen, wordt beschouwd als een inbreuk:
artikel | wettelijke verplichting
6, lid 1 | Exploitanten van apparatuur die ingevolge artikel 4, lid 1, op lekken moet worden gecontroleerd, belasten zich voor elk hieronder vallend apparaat met het verrichten en bijhouden van registraties waarin de volgende informatie wordt gespecificeerd: a) de hoeveelheid en het type geïnstalleerde gefluoreerde broeikasgassen; b) de hoeveelheden tijdens installatie, onderhoud en service of door lekkage toegevoegde gefluoreerde broeikasgassen; c) of de hoeveelheden geïnstalleerde gefluoreerde broeikasgassen gerecycled of geregenereerd zijn, met de naam en het adres van het recycling- of regeneratiebedrijf en, waar van toepassing, het certificeringsnummer; d) de hoeveelheid teruggewonnen gefluoreerde broeikasgassen; e) de identiteit van de onderneming die de apparatuur heeft geïnstalleerd, geservicet, onderhouden en, indien van toepassing, gerepareerd of buiten dienst gesteld, met inbegrip van, indien van toepassing, het nummer van het certificaat; f) de datums en resultaten van de volgens artikel 4, leden 1 tot en met 3, uitgevoerde controles; g) indien de apparatuur buiten dienst is gesteld, de maatregelen die zijn genomen om de gefluoreerde broeikasgassen terug te winnen en te verwijderen.
6, lid 2 | Tenzij de in lid 1 bedoelde registraties in een door de bevoegde autoriteiten van de lidstaten opgezette databank worden opgenomen, gelden de volgende regels: a) de in lid 1 bedoelde exploitanten bewaren gedurende ten minste vijf jaar de in dat lid bedoelde registraties; b) ondernemingen die de in lid 1, onder e), bedoelde activiteiten voor exploitanten uitvoeren, bewaren gedurende ten minste vijf jaar een kopie van de in lid 1 bedoelde registraties. De in lid 1 bedoelde registraties worden op verzoek ter beschikking gesteld van de bevoegde autoriteit van de betrokken lidstaat of de Commissie. Voor zover dergelijke registraties informatie in verband met het milieu bevatten, is naargelang het geval Richtlijn 2003/4/EG van het Europees Parlement en de Raad of Verordening (EG) nr. 1367/2006 van het Europees Parlement en de Raad van toepassing.
19, lid 1 | Uiterlijk op 31 maart 2015 en vervolgens elk jaar rapporteert iedere producent, invoerder en uitvoerder die tijdens het voorgaande kalenderjaar een metrische ton of 100 ton CO2 -equivalent of meer gefluoreerde broeikasgassen en in bijlage II vermelde gassen heeft geproduceerd, ingevoerd of uitgevoerd, aan de Commissie de in bijlage VII beschreven gegevens over elk van deze stoffen voor het betrokken kalenderjaar. Deze bepaling is ook van toepassing op ondernemingen die een quotum ontvangen ingevolge artikel 18, lid 1.
Bijlage VII | KRACHTENS ARTIKEL 19 MEE TE DELEN GEGEVENS 1. Elke in artikel 19, lid 1, bedoelde producent brengt verslag uit over: a) de totale hoeveelheid van elke stof van de lijst in de bijlagen I en II, die hij in de Unie heeft geproduceerd en geeft daarbij de belangrijkste categorieën toepassingen waarvoor de stof wordt gebruikt aan; b) de hoeveelheden van elke stof van de lijst in bijlage I en, indien van toepassing, bijlage II, die hij in de Unie op de markt heeft gebracht, met afzonderlijke specificatie van de hoeveelheden die op de markt zijn gebracht voor gebruik als grondstof, rechtstreekse uitvoer, vervaardiging van doseerinhalatoren voor de toediening van geneesmiddelen, gebruik in militaire apparatuur en gebruik bij het etsen van halfgeleidermateriaal of het reinigen van kamers voor chemische dampafzetting in de sector van de productie van halfgeleiders; c) de hoeveelheden van elke stof van de lijst in de bijlagen I en II, die respectievelijk zijn gerecycleerd, geregenereerd en vernietigd; d) aan het begin en het einde van de verslagperiode bestaande voorraden; e) een eventuele toestemming om van een quotum gebruik te maken voor het doel van artikel 14, met specificatie van de relevante hoeveelheden. 2. Elke in artikel 19, lid 1, bedoelde invoerder brengt verslag uit over: a) de hoeveelheid van elke stof van de lijst in bijlage I en, indien van toepassing, bijlage II, die hij in de Unie heeft ingevoerd en geeft daarbij de belangrijkste categorieën toepassingen waarvoor de stof wordt gebruikt aan, met afzonderlijke specificatie van de hoeveelheden die op de markt zijn gebracht voor vernietiging, gebruik als grondstof, rechtstreekse uitvoer, herverpakking, vervaardiging van doseerinhalatoren voor de toediening van geneesmiddelen, gebruik in militaire apparatuur en gebruik bij het etsen van halfgeleidermateriaal of het reinigen van kamers voor chemische dampafzetting in de sector van de productie van halfgeleiders; b) de hoeveelheden van elke stof van de lijst in de bijlagen I en II, die respectievelijk zijn gerecycled, geregenereerd en vernietigd; c) een eventuele toestemming om van een quotum gebruik te maken voor het doel van artikel 14, met specificatie van de relevante hoeveelheden; d) aan het begin en het einde van de verslagperiode bestaande voorraden. 3. Elke in artikel 19, lid 1, bedoelde uitvoerder brengt verslag uit over: a) de hoeveelheden van elke stof van de lijst in de bijlagen I en II, die hij uit de Unie heeft uitgevoerd voor andere doeleinden dan recycling, regeneratie of vernietiging; b) de hoeveelheden van elke stof van de lijst in de bijlagen I en II, die hij heeft uitgevoerd uit de Unie om respectievelijk te worden gerecycled, geregenereerd en vernietigd.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-401794256d83afaad3adaaca (cited by lk-49c64236-ae95-4e90-b3ff-e7d1a721b29f, lk-93ea4eb6-8729-4e87-8697-adf1901daa87, lk-ef8d34e5-d1d0-4d76-a0d1-5d28ae09b6ed)

```text
Art. 29. Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in Bijlage 2 van het Verdrag inzake de verzameling, afgifte en inname van afval in de Rijn- en Binnenvaart van 9 september 1996 en dit in het licht van de Vlaamse bevoegdheden ter bescherming van het leefmilieu zoals bepaald in artikel 6, §1, II, eerste lid, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen, wordt beschouwd als een inbreuk:
artikel | wettelijke verplichting
7.09 | De verlader vermeldt in de vervoersovereenkomst en vervoersdocumenten de volgende informatie: - de naam en het viercijferige nummer overeenkomstig Aanhangsel III van elke goederensoort die hij voor vervoer heeft aangeboden en, - het UN-nummer overeenkomstig Aanhangsel IIIa en, - de variabele AVFL-waarde (afhankelijk van de samenstelling van het mengsel) indien deze niet is vermeld in kolom 3 van de tabellen I tot en met III van Aanhangsel IIIa.
BIJLAGE 2 (vanaf 2026-04-01)
Modaliteiten voor de technische controles als vermeld in artikel 9, §1
Hoofdstuk 1. Technische controles – algemeen
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-ff0e4d2145fc4c2f19e8b3e4 (context by lk-49c64236-ae95-4e90-b3ff-e7d1a721b29f, lk-93ea4eb6-8729-4e87-8697-adf1901daa87, lk-ef8d34e5-d1d0-4d76-a0d1-5d28ae09b6ed)

```text
Artikel 1. De technische controles op de lozing van afvalwater kunnen al de volgende elementen omvatten:
1° de volgende monsters nemen en die monsters analyseren:
a) minstens één monster van het geloosde water;
b) minstens één monster van het opgenomen oppervlaktewater als dat toepasselijk is;
c) eventueel minstens één monster van het opgenomen grondwater;
d) eventueel minstens twee monsters van het ontvangende water, minstens één stroomopwaarts van de lozing en minstens één stroomafwaarts van de lozing;
e) eventueel minstens één monster van water bestemd voor menselijke consumptie als vermeld in artikel 2.1.2, 32°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
2° schade onderzoeken aan mens, dieren, planten en materialen die wordt veroorzaakt door de lozing van afvalwater;
3° metingen ter plaatse uitvoeren van de emissies, stromen die de emissies kunnen beïnvloeden en immissies.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-f2f2fadb1de3aecef10809ab (cited by lk-49c64236-ae95-4e90-b3ff-e7d1a721b29f, lk-754a5c77-51e7-4028-87d3-5102248bdeaa, lk-93ea4eb6-8729-4e87-8697-adf1901daa87, lk-ef8d34e5-d1d0-4d76-a0d1-5d28ae09b6ed)

```text
ART 9. (vanaf 2026-04-01)
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-1d3d0b442baafc410ee58c78 (cited by lk-49c64236-ae95-4e90-b3ff-e7d1a721b29f, lk-754a5c77-51e7-4028-87d3-5102248bdeaa, lk-93ea4eb6-8729-4e87-8697-adf1901daa87, lk-ef8d34e5-d1d0-4d76-a0d1-5d28ae09b6ed)

```text
§1. Technische controles, meer bepaald monsternemingen, metingen, proeven, analyses en verificaties als vermeld in artikel 15, §3, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, worden uitgevoerd conform de bepalingen, vermeld in paragraaf 2, en bijlage 2, die bij dit besluit is gevoegd.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-ec957f8218bf12426b6c4866 (cited by lk-49c64236-ae95-4e90-b3ff-e7d1a721b29f, lk-754a5c77-51e7-4028-87d3-5102248bdeaa, lk-93ea4eb6-8729-4e87-8697-adf1901daa87, lk-ef8d34e5-d1d0-4d76-a0d1-5d28ae09b6ed)

```text
§2. Technische controles worden uitgevoerd op basis van een referentiemeetmethode door toezichthouders of door daartoe erkende natuurlijke personen of rechtspersonen.
De volgende methoden worden beschouwd als referentiemeetmethode en worden toegepast in de volgende volgorde, die ook van toepassing is bij onderlinge tegenstrijdigheden:
a) de methoden, vermeld in de toepasselijke bepalingen in de wetten, decreten en besluiten die van toepassing zijn in het Vlaamse Gewest;
b) de methoden, vermeld in Belgische normen die worden uitgegeven door het NBN;
c) de methoden, vermeld in normen die worden uitgegeven door het Comité Européen de Normalisation (CEN);
d) de methoden, vermeld in normen die worden uitgegeven door de International Organization for Standardization (ISO);
e) de methoden die worden uitgegeven door de Vlaamse Instelling voor Technologisch Onderzoek (VITO);
In afwijking van het tweede lid kan de toezichthouder op gemotiveerde wijze beslissen dat een bepaalde referentiemeetmethode kan gebruikt worden, ook al wordt daardoor afgeweken van de hiërarchie geregeld in de punten b tot en met e van het tweede lid.
Als er voor een specifieke technische controle als vermeld in paragraaf 1, eerste lid, geen referentiemeetmethode bestaat, wordt die technische controle uitgevoerd volgens een methode die de toezichthouder in kwestie aanvaardt.
Als er voor een specifieke technische controle als vermeld in paragraaf 1, eerste lid, geen natuurlijke persoon of rechtspersoon die daarvoor is erkend, bestaat, kan die technische controle ook uitgevoerd worden door een geaccrediteerd laboratorium of bij gebreke daaraan door een natuurlijke persoon of rechtspersoon die door de betrokken toezichthouder wordt aanvaard.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-fe0e29b23293dcc16f12a2a3 (context by lk-49c64236-ae95-4e90-b3ff-e7d1a721b29f, lk-93ea4eb6-8729-4e87-8697-adf1901daa87)

```text
Art. 9. De technische controles op de milieuhinder van elektromagnetische golven bestaan in de meting van de elektrische veldsterkte van de elektromagnetische golven.
Hoofdstuk 2. Monsters nemen en analyseren
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-7f84fe9513c688118879b18b (cited by lk-49c64236-ae95-4e90-b3ff-e7d1a721b29f, lk-93ea4eb6-8729-4e87-8697-adf1901daa87)

```text
Art. 10. De toezichthouders nemen conform artikel 9, §2, van dit besluit, monsters of geven opdracht ze te laten nemen, en analyseren ze zelf of laten ze analyseren. De toezichthouders bepalen het tijdstip waarop en de bedrijfsomstandigheden waaronder de monsterneming plaatsvindt.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-0742d1f64debd12f65494ea0 (context by lk-49c64236-ae95-4e90-b3ff-e7d1a721b29f, lk-93ea4eb6-8729-4e87-8697-adf1901daa87)

```text
Art. 11. De toezichthouders kunnen conform artikel 15, §1, derde lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, van de houder van de te bemonsteren stoffen, de nodige technische middelen en personeel kosteloos opvorderen om de monsterneming uit te voeren.
Voor de technische controle op ggo's en pathogene organismen stelt de gebruiker de microbiologische of moleculaire methodes, die het mogelijk maken de gebruikte ggo's of pathogene organismen te traceren, ter beschikking van de toezichthouders.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-be79421e793b3cc04e4d659a (cited by lk-49c64236-ae95-4e90-b3ff-e7d1a721b29f)

```text
Art. 12. §1. Elk monster bestaat uit twee identieke delen. Eén deel is bestemd voor de analyse en één deel is bestemd voor een eventuele tegenanalyse.
Een monster dat genomen wordt in het kader van de technische controle op de luchtverontreiniging, kan uit maar één deel bestaan dat bestemd is voor de analyse.
Een monster dat genomen wordt in het kader van de technische controle van meststoffen, kan uit maar één deel bestaan dat bestemd is voor de analyse.
Een monster dat genomen wordt van een overleden dier kan maar uit één deel bestaan dat bestemd is voor de analyse.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-cffda78b85437176cf7d1e99 (context by lk-49c64236-ae95-4e90-b3ff-e7d1a721b29f)

```text
§2. Alle verrichtingen die bij de monsterneming plaatsvinden en die noodzakelijk zijn voor een goede analyse van het monster, worden op elk deel van het monster uitgevoerd. De toezichthouders nemen die verrichtingen op in het verslag van monsterneming, vermeld in artikel 14 van deze bijlage.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-719608b09d9c15d0d8e33506 (context by lk-49c64236-ae95-4e90-b3ff-e7d1a721b29f, lk-5e3f5dcc-4099-4c37-8889-7d5b8c3006de, lk-754a5c77-51e7-4028-87d3-5102248bdeaa, lk-8c199137-4f83-46dc-9cc6-64e5c2247610, lk-93ea4eb6-8729-4e87-8697-adf1901daa87, lk-bb53e5e4-c4e0-468d-83a6-d48143ae5505, lk-ef8d34e5-d1d0-4d76-a0d1-5d28ae09b6ed)

```text
- De Vereniging van Vlaamse Provincies heeft een advies gegeven op 1 juli 2024.
- De Vereniging van Vlaamse Steden en Gemeenten heeft advies gegeven op 3 juli 2024.
- De Raad van State heeft advies nr. 77.080/16 gegeven op 25 november 2024.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Onderwijs, Justitie en Werk en de Vlaamse minister van Omgeving en Landbouw.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-7a3b7d9c4ceabaf187d71e15 (cited by lk-49c64236-ae95-4e90-b3ff-e7d1a721b29f, lk-5e3f5dcc-4099-4c37-8889-7d5b8c3006de, lk-754a5c77-51e7-4028-87d3-5102248bdeaa, lk-8c199137-4f83-46dc-9cc6-64e5c2247610, lk-93ea4eb6-8729-4e87-8697-adf1901daa87, lk-bb53e5e4-c4e0-468d-83a6-d48143ae5505, lk-ef8d34e5-d1d0-4d76-a0d1-5d28ae09b6ed)

```text
ART 25. (vanaf 2026-04-01)
De volgende regelgevende teksten treden in werking op 1 april 2026:
1° hoofdstuk 2 tot en met 10, 12 tot en met 14, 16 tot en met 22, 24, 28 en 29 van het decreet van 26 april 2024 tot wijziging van diverse decreten, wat betreft de implementatie van het kaderdecreet Vlaamse Handhaving van 14 juli 2023;
2° artikel 57ter van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, ingevoegd bij decreet van 26 april 2019;
3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-4c9897f575ba170c8670cff4 (context by lk-49c64236-ae95-4e90-b3ff-e7d1a721b29f, lk-5e3f5dcc-4099-4c37-8889-7d5b8c3006de, lk-754a5c77-51e7-4028-87d3-5102248bdeaa, lk-8c199137-4f83-46dc-9cc6-64e5c2247610, lk-93ea4eb6-8729-4e87-8697-adf1901daa87, lk-bb53e5e4-c4e0-468d-83a6-d48143ae5505, lk-ef8d34e5-d1d0-4d76-a0d1-5d28ae09b6ed)

```text
ART 20. (vanaf 2026-04-01)
De volgende regelingen worden opgeheven:
1° het besluit van de Vlaamse regering van 28 april 2000 betreffende de administratieve geldboete voor het overtreden van een stakingsbevel, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 7 juli 2023;
2° het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het laatst gewijzigd bij besluit van de Vlaamse Regering van 31 januari 2025;
3° het besluit van de Vlaamse Regering van 4 september 2009 betreffende de selectiecriteria en de vergoedings-, presentie- en reiskostenregeling van de leden van de Hoge Raad voor de Handhavingsuitvoering, gewijzigd bij het besluit van de Vlaamse Regering van 9 februari 2018;
4° het Handhavingsbesluit Ruimtelijke Ordening van 9 februari 2018, gewijzigd bij het besluit van 7 juli 2023;
5° het ministerieel besluit van 23 juli 2020 over het model tot aanvraag van een minnelijke schikking inzake ruimtelijke ordening;
6° het ministerieel besluit van 11 februari 2022 over het model tot aanvraagformulier en herstelattest inzake ruimtelijke ordening.
```

### flemish-gipod-klip-amendment-decree-2026-01-30 p-8d5658dbca37d468bb57da7a (context by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
Artikel 1. In artikel 1, 1°, van het besluit van de Vlaamse Regering van 9 december 2016 houdende de uitvoering van het decreet van 4 april 2014 houdende de uitwisseling van informatie over een inname van het openbaar domein in het Vlaamse Gewest en van het decreet van 10 november 2017 inzake maatregelen ter verlaging van de kosten voor de aanleg van elektronische communicatienetwerken met hoge snelheid en tot wijziging van diverse decreten, ingevoegd bij het besluit van de Vlaamse Regering van 9 september 2022, wordt de zinsnede "artikel 3, 1°, van het GIPOD-decreet van 4 april 2014" vervangen door de zinsnede "artikel 1, 2°, van het besluit van de Vlaamse Regering van 18 maart 2016 houdende de oprichting van het intern verzelfstandigd agentschap Digitaal Vlaanderen en de vaststelling van de werking, het beheer en de boekhouding van het Eigen Vermogen Digitaal Vlaanderen".
```

### flemish-gipod-klip-amendment-decree-2026-01-30 p-b81d32dcfc1e1ced4e7cf3f8 (cited by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
Art. 2. In het besluit van de Vlaamse Regering van 8 september 2017 tot diversificatie van het bedrag van de retributie voor een planaanvraag en het bepalen van een bijkomende retributie voor een andere functionaliteit van het KLIP als vermeld in artikel 5 van het KLIP-decreet van 14 maart 2008 wordt een artikel 3/1 ingevoegd, dat luidt als volgt:
"Art. 3/1. De bedragen, vermeld in artikel 5, § 1, eerste lid, van het KLIP-decreet van 14 maart 2008 en artikel 1, 2 en 3 van dit besluit, zijn gekoppeld aan de schommelingen van het indexcijfer en worden berekend met de volgende formule: geïndexeerd tarief = retributie x nieuw indexcijfer/basisindexcijfer waarbij:
1° basisindexcijfer: het indexcijfer van de consumptieprijzen van de maand november 2017;
2° nieuw indexcijfer: het indexcijfer van de consumptieprijzen van de tweede maand voor de maand waarin de geïndexeerde retributie ingaat;
3° retributie: de respectieve bedragen, vermeld in artikel 5, § 1, eerste lid, van het KLIP-decreet van 14 maart 2008 en artikel 1, 2 en 3 van dit besluit.
Het bedrag van de retributie wordt vanaf 1 februari 2026 jaarlijks geïndexeerd.
Het bedrag na de indexering wordt afgerond naar de hogere tien cent.
Voor de periode voor 1 februari 2026 worden geen bedragen ingevorderd die conform dit artikel worden geïndexeerd.".
```

### flemish-gipod-klip-amendment-decree-2026-01-30 p-b14677bf6c033592689fcdd9 (cited by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
Art. 3. Artikel 2 van dit besluit treedt in werking op 1 februari 2026.
```

### flemish-gipod-klip-amendment-decree-2026-01-30 p-5e1295051e5331fdf89b09b5 (context by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
Art. 4. De Vlaamse minister, bevoegd voor de digitalisering, is belast met de uitvoering van dit besluit.
```

### flemish-klip-decree-2008 p-360d849d67e2c853a928d4f2 (context by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
In het kader van het KLIP zullen er persoonsgegevens verwerkt worden. Het agentschap wordt hierbij aangewezen als de verwerkingsverantwoordelijke als vermeld in artikel 4, 7), van verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG (algemene verordening gegevensbescherming).
In het kader van het KLIP worden persoonsgegevens verwerkt om het doel van het KLIP, vermeld in artikel 3, te realiseren en om de taken uit te voeren die door dit decreet aan het agentschap worden toegewezen.
```

### flemish-klip-decree-2008 p-a6bff9ea39f2525e70793d32 (cited by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
§ 1. Per planaanvraag die via het KLIP wordt ingediend, is de planaanvrager een retributie van 10 euro verschuldigd aan het agentschap.
De Vlaamse Regering kan het bedrag van de retributie aanpassen of diversifiëren, een regeling vaststellen voor de gevallen waarin de retributie niet of te laat betaald wordt, en de nadere regels en praktische voorwaarden voor de inning van de retributie vaststellen.
```

### flemish-klip-decree-2008 p-b28d94bda027d27dcda66b7c (context by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
§ 2. De Vlaamse Regering kan nadere regels vaststellen voor het bepalen en aanrekenen van kosten voor andere functionaliteiten van het KLIP.
```

### klip-fee-decree-2017 p-ebd31c70529b645641435535 (context by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
De retributie, vermeld in artikel 5, § 1, eerste lid, van het KLIP-decreet van 14 maart 2008, bedraagt 5 euro als de planaanvraagzone niet groter is dan 200 m².
```

### klip-fee-decree-2017 p-ce4a3105d9fc7ac8b04ed4a3 (cited by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
Een professionele planaanvrager kan in zijn planaanvraag aangeven dat hij ook plandata in vectorformaat wil ontvangen, waarvoor hij een bijkomende retributie van 5 euro verschuldigd is.
```

### klip-fee-decree-2017 p-bc299b641db6edae23fe7011 (context by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
De Vlaamse minister, bevoegd voor de uitbouw van een geografische informatie-infrastructuur, kan de bedragen, vermeld in artikel 1 en 2, aanpassen met als doel de inkomsten en uitgaven van het KLIP in evenwicht te houden. Voor het bedrag, vermeld in artikel 1, worden de minimum- en maximumgrenzen vastgesteld op respectievelijk 5 en 8 euro als de planaanvraagzone niet groter is dan 200 m². Voor het bedrag, vermeld in artikel 2, worden de minimum- en maximumgrenzen vastgesteld op respectievelijk 5 en 30 euro.
```

### klip-fee-decree-2017 p-cdd2f38406cc4d384dc499ba (context by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
De Vlaamse minister, bevoegd voor de uitbouw van een geografische informatie-infrastructuur, is belast met de uitvoering van dit besluit.
```

### klip-fee-decree-2017 p-7ba42d4895f00703105b50d7 (cited by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
De bedragen, vermeld in artikel 5, §1, eerste lid, van het KLIP-decreet van 14 maart 2008 en artikel 1, 2 en 3 van dit besluit, zijn gekoppeld aan de schommelingen van het indexcijfer en worden berekend met de volgende formule: geïndexeerd tarief = retributie x nieuw indexcijfer/basisindexcijfer waarbij:
1° basisindexcijfer: het indexcijfer van de consumptieprijzen van de maand november 2017;
2° nieuw indexcijfer: het indexcijfer van de consumptieprijzen van de tweede maand voor de maand waarin de geïndexeerde retributie ingaat;
3° retributie: de respectieve bedragen, vermeld in artikel 5, §1, eerste lid, van het KLIP-decreet van 14 maart 2008 en artikel 1, 2 en 3 van dit besluit.
Het bedrag van de retributie wordt vanaf 1 februari 2026 jaarlijks geïndexeerd.
Het bedrag na de indexering wordt afgerond naar de hogere tien cent.
Voor de periode voor 1 februari 2026 worden geen bedragen ingevorderd die conform dit artikel worden geïndexeerd.
```

### flemish-gipod-klip-amendment-decree-2026-01-30 p-971a6d55b1076d174c45ac60 (context by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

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
Dossiernummer : 2026013001
Naar boven
Naar boven
```

### flemish-gipod-klip-amendment-decree-2026-01-30 p-fc37b7b2fbb6a624608a8adb (cited by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
Titel
2026000794
30 JANUARI 2026. - Besluit van de Vlaamse Regering tot wijziging van twee besluiten van de Vlaamse Regering tot uitvoering van het GIPOD en van het KLIP
Bron: Vlaamse Overheid
Publicatie: 5 februari 2026
Nummer: 2026000794
bladzijde: 5456
Dossiernummer: 2026-01-30/01
Inwerkingtreding : 15 februari 2026
Deze tekst heeft de volgende teksten gewijzigd:
2017010315 2017013440
```

### flemish-gipod-klip-amendment-decree-2026-01-30 p-ecfe14413a6262a88d89394c (context by lk-5dc39719-ed92-4826-8c79-07ef5a2af5be)

```text
Inhoudstafel
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-3f835b318c6f78e5c1cc394f (cited by lk-5e3f5dcc-4099-4c37-8889-7d5b8c3006de, lk-8c199137-4f83-46dc-9cc6-64e5c2247610)

```text
ART 17. (vanaf 2026-04-01)
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-50262597b9939577d1552427 (cited by lk-5e3f5dcc-4099-4c37-8889-7d5b8c3006de, lk-8c199137-4f83-46dc-9cc6-64e5c2247610)

```text
§1. Als zaken op grond van de bevoegdheid, vermeld in artikel 71, §1, tweede lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, worden meegevoerd en opgeslagen, meldt de gerechtsdeurwaarder, de toezichthouder of de herstelinstanties, vermeld in artikel 16.1.3, §1, eerste lid, van het decreet van 5 april 1995, of artikel 1.4.9, §1, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, dat in een verslag van bewaring. Een afschrift van het verslag van bewaring wordt verstrekt aan degene die de zaken onder beheer had en, als dat een andere persoon is en als die bekend is, aan de rechthebbende.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-a1cda132b27b724c7d918d11 (context by lk-5e3f5dcc-4099-4c37-8889-7d5b8c3006de, lk-8c199137-4f83-46dc-9cc6-64e5c2247610)

```text
§2. De gerechtsdeurwaarder, de toezichthouder of de herstelinstanties, vermeld in artikel 16.1.3, §1, eerste lid, van het decreet van 5 april 1995, of artikel 1.4.9, §1, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, zorgen voor de bewaring van de opgeslagen zaken en geven die zaken terug aan de rechthebbende.
De gerechtsdeurwaarder, de toezichthouder of de herstelinstanties, vermeld in het eerste lid, zijn bevoegd om de afgifte op te schorten tot de kosten die verbonden zijn aan de ambtshalve uitvoering van de bestuurlijke herstel- of beveiligingsbeslissing, met inbegrip van de kosten voor de voorbereiding ervan, en de kosten van bewaring, zijn voldaan. Als geen van de rechthebbenden als herstelplichtige overtreder of een houder van rechten als vermeld in artikel 71 §2, tweede lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, kan worden beschouwd, kan de afgifte alleen afhankelijk worden gesteld van de betaling van de kosten van bewaring.
```

### flemish-enforcement-framework-decree-2023-codex p-35dead060dd53ed2a6223cde (context by lk-5e3f5dcc-4099-4c37-8889-7d5b8c3006de)

```text
§7. Als een onregelmatigheid is hersteld bij financieel equivalent, wordt ze gedoogd door de Vlaamse regelgeving waarvan de miskenning aanleiding heeft gegeven tot het opleggen van die maatregel.
```

### flemish-enforcement-framework-decree-2023-codex p-e25b2617549f239ff6b21ecf (cited by lk-5e3f5dcc-4099-4c37-8889-7d5b8c3006de)

```text
§1. De ambtshalve uitvoering van gerechtelijk of bestuurlijk opgelegde publieke herstel- en beveiligingsmaatregelen gebeurt onder toezicht van de herstelinstantie of een gerechtsdeurwaarder. In geval van een mondeling beveiligingsbevel dat is uitgesproken door een toezichthouder, gebeurt de ambtshalve uitvoering onder toezicht van die toezichthouder tot aan de bekrachtiging van het bevel door de herstelinstantie, waarna die laatste het toezicht op de uitvoering overneemt.
De gerechtsdeurwaarder, de herstelinstantie of de toezichthouder kunnen overgaan tot verzegeling van gebouwen, terreinen en wat zich daarin of daarop bevindt, of het meevoeren en opslaan van ter plaatse aanwezige zaken, als de ambtshalve uitvoering dat vereist. De Vlaamse Regering kan de nadere regels bepalen voor de bewaring, teruggave en, indien noodzakelijk, eigendomsoverdracht om niet of vernietiging van de meegevoerde zaken aan de rechthebbenden.
Naar aanleiding van een ambtshalve uitvoering hebben personen die daarvoor zijn aangewezen door, naargelang het geval, de gerechtsdeurwaarder, de herstelinstantie of de toezichthouder, toegang tot elke plaats als dat redelijkerwijs noodzakelijk is voor de vervulling van hun taak.
```

### flemish-enforcement-framework-decree-2023-codex p-d14bfaff509c05d9c6c3201d (context by lk-5e3f5dcc-4099-4c37-8889-7d5b8c3006de)

```text
§2. Iedereen is gehouden om de regelmatige uitvoering van publieke herstel- en beveiligingsmaatregelen die conform dit decreet zijn opgelegd in bestuurlijke herstel- en beveiligingsbeslissingen, herstelschikkingen en gerechtelijke beslissingen, door de herstelplichtige of de bevoegde herstelinstantie te gedogen, onverminderd het recht tot het instellen van derdenverzet of een beroep als vermeld in artikel 55, 68 of 74.
De kosten verbonden aan de uitvoering van publieke herstel- en beveiligingsmaatregelen kunnen ook worden verhaald op de houders van rechten op het goed waarop de maatregelen betrekking hebben, ten belope van de verrijking die de uitvoering van de maatregelen hen rechtstreeks heeft opgeleverd.
De uitvoering van uitvoerbare publieke herstel- en beveiligingsmaatregelen is vrijgesteld van die vergunningen, toelatingen of machtigingen die zijn ingesteld door Vlaamse regelgeving waarvan de miskenning aanleiding heeft gegeven tot het opleggen van die maatregelen.
```

### flemish-enforcement-second-implementation-decree-2026 p-f86274be90df6d394ade2a97 (context by lk-5e3f5dcc-4099-4c37-8889-7d5b8c3006de)

```text
In artikel 70, §1, eerste lid, van hetzelfde decreet wordt tussen de woorden “die als uitvoerbaar gewaarmerkt zijn door” en de woorden “de beboetingsinstantie” de zinsnede “de toezichthouder,” ingevoegd.
```

### flemish-enforcement-second-implementation-decree-2026 p-334c873324bb2d825de12c97 (cited by lk-5e3f5dcc-4099-4c37-8889-7d5b8c3006de)

```text
In artikel 71, §1, tweede lid, van hetzelfde decreet worden de volgende wijzigingen aangebracht:
1° de woorden “bepaalt de nadere regels” worden vervangen door de woorden “kan de nadere regels bepalen”;
2° de woorden “en teruggave” worden vervangen door de zinsnede “, teruggave en, indien noodzakelijk, eigendomsoverdracht om niet of vernietiging”.
```

### flemish-enforcement-second-implementation-decree-2026 p-796435ee4cf006be340ed31d (context by lk-5e3f5dcc-4099-4c37-8889-7d5b8c3006de)

```text
In artikel 72 van hetzelfde decreet worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden de woorden “bevoegde herstelinstantie” vervangen door de woorden “de toezichthouder of herstelinstantie die ze heeft opgelegd”;
2° in het eerste lid worden tussen de woorden “De Vlaamse Regering” en de woorden “kan bepalen” de woorden “kan de manier bepalen waarop de melding gebeurt en” ingevoegd;
3° in het tweede lid worden de woorden “bevoegde herstelinstantie” vervangen door de zinsnede “toezichthouder of herstelinstantie, vermeld in het eerste lid,”.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-d4a397bd758eb19e2824ab09 (context by lk-754a5c77-51e7-4028-87d3-5102248bdeaa)

```text
ART 10. (vanaf 2026-04-01)
De Vlaamse minister, bevoegd voor omgeving, of de gemachtigde van de minister wijst de personeelsleden van het departement aan die optreden als beboetingsinstantie.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-dcd7dad47800ba41b337a4bc (context by lk-754a5c77-51e7-4028-87d3-5102248bdeaa, lk-bb53e5e4-c4e0-468d-83a6-d48143ae5505)

```text
ART 9. (vanaf 2026-04-01)
In geval van een incident of ongeval dat de mens of het leefmilieu aanzienlijk beïnvloedt in een GPBV-installatie of in een installatie die organische oplosmiddelen gebruikt als vermeld in rubriek 59 van de indelingslijst, leggen de bevoegde toezichthouders of herstelinstanties de persoon die verantwoordelijk is voor het aanzienlijke risico, alle passende aanvullende maatregelen op die nodig zijn om de gevolgen voor de mens of het leefmilieu te beperken en om verdere mogelijke ongevallen en incidenten te voorkomen.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-7cbe20897bfbece1a8e09a80 (cited by lk-754a5c77-51e7-4028-87d3-5102248bdeaa, lk-bb53e5e4-c4e0-468d-83a6-d48143ae5505)

```text
ART 2. (vanaf 2026-07-23)
In dit besluit wordt verstaan onder:
1° decreet van 5 april 1995: het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
2° departement: het departement Omgeving;
3° gemeentelijke stedenbouwkundige inspecteur: het personeelslid, vermeld in artikel 1.4.9, §1, derde lid, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009;
4° GPBV-installatie: een GPBV-installatie als vermeld in artikel 5.1.1, 6°, van het decreet van 5 april 1995;
5° gewestelijke stedenbouwkundige inspecteur: het personeelslid, vermeld in artikel 1.4.9, §1, tweede lid, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009;
6° indelingslijst: de indelingslijst, vermeld in artikel 5.1.1, 7°, van het decreet van 5 april 1995;
7° maatregelenregister: het maatregelenregister, vermeld in artikel 82 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023;
8° milieuhygiëneregelgeving: de regelgeving, vermeld in artikel 16.1.1, §1, eerste lid, 1°, 5°, 5°/1, 6°, 8°, 9°, 10°, 12°, 13°bis, 17°, 17°bis, 18°, 19°, 19°bis, 19°ter, 21°, 23°, van het decreet van 5 april 1995, en de regelgeving, vermeld in artikel 3, 3°, 4°, 6°, 7°, 9° tot en met 12°, 14° t/m 21°, 23°, 25° tot en met 34°, en in artikel 4, van dit besluit;
9° referentiemeetmethode: een geschreven en publiek toegankelijke methode die voor een bepaalde meting is omschreven en die voldoet aan bepaalde vereisten zoals nader omschreven in artikel 9, §2;
10° toezichthouder, bevoegd voor omgevingshandhaving: elke toezichthouder als vermeld in artikel 8, §2, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, die bevoegd is voor de handhaving van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 en/of de regelgeving, vermeld in artikel 16.1.1, §1, van het decreet van 5 april 1995, of onderdelen daarvan.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-4e7edad199579e18abe6860c (context by lk-754a5c77-51e7-4028-87d3-5102248bdeaa, lk-bb53e5e4-c4e0-468d-83a6-d48143ae5505)

```text
ART 3. (vanaf 2026-07-23)
De volgende verordeningen en ook de verordeningen die door of krachtens die verordeningen worden uitgevaardigd, behoren tot de milieuregelgeving van de Europese Unie, vermeld in artikel 16.1.1, §1, tweede lid, van het decreet van 5 april 1995:
1° verordening (EEG) nr. 3254/91 van de Raad van 4 november 1991 houdende een verbod op het gebruik van de wildklem in de gemeenschap en op het binnenbrengen in de gemeenschap van pelzen en produkten die vervaardigd zijn van bepaalde in het wild levende diersoorten uit landen waar gebruik wordt gemaakt van de wildklem of andere vangmethoden die niet stroken met de internationale normen voor humane vangst met behulp van vallen;
2° verordening (EG) nr. 338/97 van de Raad van 9 december 1996 inzake de bescherming van in het wild levende dier- en plantensoorten door controle op het desbetreffende handelsverkeer;
3° verordening (EG) nr. 850/2004 van het Europees Parlement en de Raad van 29 april 2004 betreffende de persistente organische verontreinigde stoffen en tot wijziging van Richtlijn 97/117/EEG;
4° verordening (EG) nr. 166/2006 van het Europees Parlement en de Raad van 18 januari 2006 betreffende de instelling van een Europees register inzake de uitstoot en overbrenging van verontreinigende stoffen en tot wijziging van de Richtlijnen 91/689/EEG en 96/61/EG van de Raad;
5° verordening (EG) nr. 865/2006 van de Commissie van 4 mei 2006 houdende uitvoeringsbepalingen van Verordening (EG) nr. 338/97 van de Raad inzake de bescherming van in het wild levende dier- en plantensoorten door controle op het desbetreffende handelsverkeer;
6° verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad van 14 juni 2006 betreffende de overbrenging van afvalstoffen;
7° verordening (EG) nr. 1907/2006 van het Europees Parlement en de Raad van 18 december 2006 inzake de registratie en beoordeling van en de autorisatie en beperkingen ten aanzien van chemische stoffen (REACH), tot oprichting van een Europees Agentschap voor chemische stoffen, houdende wijziging van Richtlijn 1999/45/EG en houdende intrekking van Verordening (EEG) nr. 793/93 van de Raad en Verordening (EG) nr. 1488/94 van de Commissie alsmede Richtlijn 76/769/EEG van de Raad en de Richtlijnen 91/155/EEG, 93/67/EEG, 93/105/EG en 2000/21/EG van de Commissie;
8° verordening (EG) nr. 708/2007 van de Raad van 11 juni 2007 inzake het gebruik van uitheemse en plaatselijk niet-voorkomende soorten in de aquacultuur;
9° verordening (EG) nr. 1418/2007 van de Commissie van 29 november 2007 betreffende de uitvoer, met het oog op terugwinning, van bepaalde in bijlage III of III A bij Verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad genoemde afvalstoffen naar bepaalde landen waarop het OESO-besluit betreffende het toezicht op de grensoverschrijdende overbrenging van afvalstoffen niet van toepassing is;
10° verordening (EG) nr. 1497/2007 van de Commissie van 18 december 2007 tot vaststelling, ingevolge Verordening (EG) nr. 842/2006 van het Europees Parlement en de Raad, van basisvoorschriften inzake controle op lekkage van stationaire brandbeveiligingssystemen die bepaalde gefluoreerde broeikasgassen bevatten;
11° verordening (EG) nr. 1516/2007 van de Commissie van 19 december 2007 tot vaststelling, ingevolge Verordening (EG) nr. 842/2006 van het Europees Parlement en de Raad, van basisvoorschriften inzake controle op lekkage van stationaire koel-, klimaatregelings- en warmtepompapparatuur die bepaalde gefluoreerde broeikasgassen bevat;
12° verordening (EG) nr. 1102/2008 van het Europees Parlement en de Raad van 22 oktober 2008 inzake het verbod op de uitvoer van metallisch kwik en andere kwikverbindingen en -mengsels en de veilige opslag van metallisch kwik;
13° verordening (EG) nr. 359/2009 van de Commissie van 30 april 2009 tot schorsing van het binnenbrengen in de Gemeenschap van specimens van bepaalde in het wild levende dier- en plantensoorten;
14° verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen;
15° verordening (EG) nr. 1069/2009 van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot intrekking van Verordening (EG) nr. 1774/2002;
16° verordening (EU) nr. 142/2011 van de Commissie van 25 februari 2011 tot uitvoering van Verordening (EG) nr. 1069/2009 van het Europees Parlement en de Raad tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot uitvoering van Richtlijn 97/78/EG van de Raad wat betreft bepaalde monsters en producten die vrijgesteld zijn van veterinaire controles aan de grens krachtens die richtlijn;
17° verordening (EU) nr. 333/2011 van de raad van 31 maart 2011 tot vaststelling van criteria die bepalen wanneer bepaalde soorten metaalschroot niet langer als afval worden aangemerkt overeenkomstig Richtlijn 2008/98/EG van het Europees Parlement en de Raad;
18° verordening (EU) nr. 601/2012 van de Commissie van 21 juni 2012 inzake de monitoring en rapportage van de emissies van broeikasgassen overeenkomstig Richtlijn 2003/87/EG van het Europees Parlement en de Raad;
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-7857ef7e0903e40f841d6a1d (context by lk-754a5c77-51e7-4028-87d3-5102248bdeaa)

```text
ART 7. (vanaf 2026-04-01)
Met uitzondering van de toezichthouders, vermeld in artikel 8, §2, eerste lid, 5° en 7°, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, verkrijgen toezichthouders, bevoegd voor omgevingshandhaving, de hoedanigheid van officier van gerechtelijke politie - hulpofficier van de procureur des Konings, als ze daartoe worden aangewezen door de Vlaamse minister, bevoegd voor justitie en handhaving, op voordracht van de entiteit of instantie die hen als toezichthouder heeft aangesteld.
De toezichthouders, vermeld in artikel 8, §2, eerste lid, 7°, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 en in artikel 6, §5 van dit besluit, verkrijgen de hoedanigheid van officier van gerechtelijke politie, als ze daartoe worden aangewezen door de Vlaamse minister, bevoegd voor justitie en handhaving, op voordracht van de entiteit of instantie die hen als toezichthouder heeft aangesteld.
Toezichthouders, bevoegd voor omgevingshandhaving, verkrijgen de hoedanigheid van toezichthouder als vermeld in artikel 22, §1, eerste lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, als ze daartoe worden aangewezen door de Vlaamse minister, bevoegd voor justitie en handhaving, op voordracht van de entiteit of instantie die hen als toezichthouder heeft aangesteld.
Toezichthouders, bevoegd voor omgevingshandhaving, verkrijgen voor de handhaving van de regelgeving, vermeld in artikel 16.1.1, §1, van het decreet van 5 april 1995, de hoedanigheid van toezichthouder als vermeld in artikel 87 §1, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, als ze daartoe worden aangewezen door de leidend ambtenaar van het departement, op voordracht van de entiteit of instantie die hen als toezichthouder heeft aangesteld.
```

### flemish-vlarema-amendment-decree-2026-06-05 p-79e9030d6358a574e5425159 (context by lk-754a5c77-51e7-4028-87d3-5102248bdeaa, lk-bb53e5e4-c4e0-468d-83a6-d48143ae5505)

```text
16 06 35 niet onder 16 06 23, 16 06 25, 16 06 27, 16 06 29, 16 06 31 of 16 06 33 vallend afval van de vervaardiging van batterijen”;
4° de code 19 02 11* wordt opgeheven;
5° vóór de code 19 02 99 worden de volgende codes ingevoegd:
“19 02 12* vaste zouten en oplossingen die zware metalen van de recycling van batterijen bevatten
19 02 13* overig afval dat gevaarlijke stoffen bevat”;
6° tussen de code 19 13 08 en hoofdstuk 20 worden de volgende codes ingevoegd:
“19 14 tussenfracties van de thermische en/of mechanische bewerking van afgedankte batterijen en van afval van de vervaardiging van batterijen
19 14 01* tussenfractie van de thermische en/of mechanische bewerking van afgedankte lood-zuurbatterijen en van afval van de vervaardiging van lood-zuurbatterijen die een mengsel van elektrodemateriaal bevat
19 14 02* tussenfractie van de thermische en/of mechanische bewerking van afgedankte lithiumbatterijen en van afval van de vervaardiging van lithiumbatterijen die een mengsel van elektrodemateriaal bevat
19 14 03* tussenfractie van de thermische en/of mechanische bewerking van afgedankte nikkelbatterijen en van afval van de vervaardiging van nikkelbatterijen die een mengsel van elektrodemateriaal bevat
19 14 04* tussenfractie van de thermische en/of mechanische bewerking van afgedankte alkalinebatterijen en van afval van de vervaardiging van alkalinebatterijen die een mengsel van elektrodemateriaal bevat
19 14 05* tussenfractie van de thermische en/of mechanische bewerking van afgedankte zinkbatterijen en van afval van de vervaardiging van zinkbatterijen die een mengsel van elektrodemateriaal bevat
19 14 06* tussenfractie van de thermische en/of mechanische bewerking van afgedankte natriumbatterijen en van afval van de vervaardiging van natriumbatterijen die een mengsel van elektrodemateriaal bevat
19 14 07* niet onder 19 14 01-19 14 06 vallende tussenfractie van de thermische en/of mechanische bewerking van afgedankte batterijen en van afval van de vervaardiging van batterijen die een mengsel van elektrodemateriaal bevat
19 14 08 metaallegeringen van de recycling van afgedankte batterijen (in massieve vorm)”;
7° de codes 20 01 33* en 20 01 34 worden opgeheven;
8° tussen de code 20 01 41 en de code 20 01 99 worden de volgende codes ingevoegd:
“20 01 42* onder 16 06 01-16 06 04, 16 06 08-16 06 11 of 16 06 14 vermelde afgedankte batterijen en gemengde afgedankte batterijen met die afgedankte batterijen en ook batterijen onder 16 06 07
20 01 43* onder 16 06 07 vermelde afgedankte lithiumbatterijen
20 01 44 niet onder 20 01 42 en 20 01 43 vallende afgedankte batterijen”.
```

### flemish-vlarema-amendment-decree-2026-06-05 p-6c962169505f2cd2d3e43e78 (cited by lk-754a5c77-51e7-4028-87d3-5102248bdeaa, lk-bb53e5e4-c4e0-468d-83a6-d48143ae5505)

```text
ART 25. (vanaf 2026-07-23)
In artikel 2, 8° van het besluit van de Vlaamse Regering van 23 mei 2025 over de omgevingshandhaving wordt de zinsnede “tot en met 32°,” vervangen door de zinsnede “tot en met 34°,”.
```

### flemish-vlarema-amendment-decree-2026-06-05 p-8d5063b5080b0cabee414c8e (context by lk-754a5c77-51e7-4028-87d3-5102248bdeaa, lk-bb53e5e4-c4e0-468d-83a6-d48143ae5505)

```text
ART 26. (vanaf 2026-07-23)
In artikel 3, van hetzelfde besluit, wordt een punt 33° en 34° toegevoegd, die luiden als volgt:
“33° verordening (EU) 2023/1542 van het Europees Parlement en de Raad van 12 juli 2023 inzake batterijen en afgedankte batterijen, tot wijziging van Richtlijn 2008/98/EG en Verordening (EU) 2019/1020 en tot intrekking van Richtlijn 2006/66/EG;
34° verordening (EU) 2024/1781 van het Europees Parlement en de Raad van 13 juni 2024 betreffende de totstandbrenging van een kader voor het vaststellen van vereisten inzake ecologisch ontwerp voor duurzame producten, tot wijziging van Richtlijn (EU) 2020/1828 en Verordening (EU) 2023/1542, en tot intrekking van Richtlijn 2009/125/EG;”.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-76aea3365bdd8ad7183fccf9 (cited by lk-8c199137-4f83-46dc-9cc6-64e5c2247610)

```text
§3. Als de meegevoerde en opgeslagen zaken niet binnen negentig dagen na het meevoeren worden opgeëist door de rechthebbende, is de gerechtsdeurwaarder, de toezichthouder of de herstelinstantie gerechtigd ze te verkopen of, als verkoop niet mogelijk is, de zaak om niet aan een derde in eigendom over te dragen of te laten vernietigen.
De termijn van negentig dagen, vermeld in het eerste lid, hoeft niet te worden afgewacht zodra de kosten van bewaring, vermeerderd met de kosten die geraamd zijn voor de verkoop, de eigendomsoverdracht om niet of de vernietiging, in verhouding tot de waarde van de zaak onevenredig hoog worden.
In voorkomend geval worden redelijke inspanningen geleverd om de rechthebbende te identificeren en tijdig op de hoogte te brengen van de voorgenomen eigendomsoverdracht of vernietiging.
Verkoop, eigendomsoverdracht om niet of vernietiging kan nooit plaatsvinden binnen veertien dagen na de verstrekking van het afschrift, vermeld in paragraaf 1, tenzij het gevaarlijke stoffen of eerder aan bederf onderhevige stoffen betreft.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-12346bfad00a80e84e5d5947 (context by lk-8c199137-4f83-46dc-9cc6-64e5c2247610)

```text
ART 18. (vanaf 2025-07-29)
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-65140e5d0bf78a1c44a531f0 (context by lk-8c199137-4f83-46dc-9cc6-64e5c2247610)

```text
§5. De voorzitter en de leden van de Vlaamse herstelraad, vermeld in paragraaf 3, ontvangen per zitting van de Vlaamse herstelraad waarop ze aanwezig zijn een vergoeding van 200 euro en reiskosten, conform de regeling die geldt voor de vergoeding van reiskosten van personeelsleden van de Vlaamse overheid. De vergoeding van 200 euro, wordt vanaf 1 januari van het jaar dat volgt op de inwerkingtreding van dit besluit, jaarlijks aangepast aan de evolutie van het cijfer van de gezondheidsindex, zoals bepaald in artikel 2, § 1, van het koninklijk besluit van 24 december 1993 ter uitvoering van de wet van 6 januari 1989 tot vrijwaring van 's lands concurrentievermogen, volgens de volgende formule: Nieuw bedrag: basisbedrag x gezondheidsindex van de maand december die voorafgaat aan de maand januari waarin de aanpassing plaatsvindt/gezondheidsindex 2026.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-91d6d360cfef761b39496894 (context by lk-93ea4eb6-8729-4e87-8697-adf1901daa87)

```text
§3. De toezichthouders bepalen de monstergrootte naargelang van de aard van de verrichtingen die in het laboratorium moeten worden uitgevoerd.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-435b3901223b83abc1e1f40b (cited by lk-93ea4eb6-8729-4e87-8697-adf1901daa87)

```text
Art. 13. §1. De toezichthouders of hun opdrachtnemers, vermeld in artikel 9 van deze bijlage, verzamelen elk deel van het monster in een of meer gepaste recipiënten of in een geschikte middenstof, afhankelijk van de aard van de te bemonsteren stof, de bewaring en de te verrichten analyses.
Elk deel van het monster dat toezichthouders of de opdrachtnemers, vermeld in het eerste lid, niet ter plaatse analyseren, verpakken ze ter plaatse en verzegelen ze met hun zegel of met het zegel van de toezichthouder die de monsterneming heeft laten uitvoeren. Dat gebeurt om elke vervanging, verwijdering of bijvoeging van welke aard ook te vermijden.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-900dda3a57ed527dcefafaae (context by lk-93ea4eb6-8729-4e87-8697-adf1901daa87)

```text
§2. De buitenverpakking van elk deel van het monster bevat al de volgende vermeldingen:
1° een identificatiekenmerk;
2° de aard van de bemonsterde stof;
3° de datum en het uur van monsterneming;
4° de naam en de handtekening van de toezichthouder die het monster heeft genomen of heeft laten nemen.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-548a34ad5d3120a2ee3a649a (context by lk-bb53e5e4-c4e0-468d-83a6-d48143ae5505)

```text
§2. De volgende personeelsleden kunnen toezichthouders zijn als vermeld in artikel 8, §2, eerste lid, 1°, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, die bevoegd zijn voor omgevingshandhaving:
1° de personeelsleden van het departement;
2° de personeelsleden van het Agentschap voor Natuur en Bos;
3° de personeelsleden van de Openbare Vlaamse Afvalstoffenmaatschappij;
4° de personeelsleden van het Vlaams Energie- en Klimaatagentschap;
5° de personeelsleden van de Vlaamse Milieumaatschappij;
6° de personeelsleden van de Vlaamse Landmaatschappij;
7° de personeelsleden van het Departement Zorg;
8° de personeelsleden van het Agentschap Wegen en Verkeer;
9° de personeelsleden van het Departement Mobiliteit en Openbare Werken;
10° de personeelsleden van het Agentschap voor Maritieme Dienstverlening en Kust;
11° de personeelsleden van het agentschap De Vlaamse Waterweg nv.
De personeelsleden, vermeld in het eerste lid, worden aangesteld door de leidend ambtenaar van hun entiteit.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-cbfc212d3baa59eb8e754aae (cited by lk-bb53e5e4-c4e0-468d-83a6-d48143ae5505)

```text
§3. Onder de personeelsleden, vermeld in §2, kan de leidend ambtenaar van hun entiteit, rekening houdend met de taken van de entiteit, categorieën van toezichthouders aanstellen waarvan de toezichts- en opsporingsopdracht op de volgende wijze wordt beperkt:
1° ze kan worden beperkt tot een of meer van de volgende bevoegdheidspakketten:
a) de handhaving van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009;
b) de handhaving van de milieubeheerregelgeving;
c) de handhaving van de milieuhygiëneregelgeving;
d) de handhaving van milieuvoorschriften voor geluid;
2° ze kan worden beperkt tot toezichthouders zonder hoedanigheid van agent van gerechtelijke politie.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-1698f167eae7aac6f3de50cc (context by lk-bb53e5e4-c4e0-468d-83a6-d48143ae5505)

```text
§4. De toezichthouders, vermeld in artikel 8, §2, eerste lid, 3°, 4°, 5°, 7° en 8°, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, zijn niet bevoegd voor het toezicht en de opsporing betreffende milieuvoorschriften voor inrichtingen die conform de indelingslijst zijn ingedeeld als inrichtingen van klasse 1.
In afwijking van het eerste lid kunnen de toezichthouders, bevoegd voor omgevingshandhaving, vermeld in het eerste lid, ook voor inrichtingen van klasse 1 vaststellingen verrichten op basis van zintuiglijke waarneming en kunnen ze zaken onderzoeken conform artikel 15 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 met inbegrip van het betredingsrecht, vermeld in artikel 18 van het voormelde decreet, dat voor die vaststellingen en onderzoeken nodig is.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-85cf009726543395cffa4a18 (cited by lk-bb53e5e4-c4e0-468d-83a6-d48143ae5505)

```text
ART 6. (vanaf 2026-04-01)
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-36cb6dd20526b411b2997663 (cited by lk-bb53e5e4-c4e0-468d-83a6-d48143ae5505)

```text
§1. In dit artikel wordt verstaan onder milieubeheerregelgeving: de regelgeving, vermeld in artikel 16.1.1, §1, eerste lid, 2°, 3°, 4°, 5°/1, 7°, 9°, 11°, 12°, 14°, 15°, 16°, 17°bis, 19°, 21°, 22°, van het decreet van 5 april 1995, artikel 12 van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen en de regelgeving, vermeld in artikel 3, 1°, 2°, 5°, 8°, 13°, 22° en 24°, van dit besluit.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-03288790f59fac47d915894f (context by lk-bb53e5e4-c4e0-468d-83a6-d48143ae5505)

```text
ART 5. (vanaf 2026-04-01)
De lijst van inbreuken in het kader van milieuhandhaving, vermeld in artikel 16.6.6, §1, van het decreet van 5 april 1995, is opgenomen in bijlage 1, die bij dit besluit is gevoegd.
```

### flemish-gipod-decree-2014 p-0c1b6cdf958fe2ecf13fcf13 (context by lk-e73145bd-8fe0-4d7b-9c44-3a22b20687c2)

```text
§ 2. Bij een evenement wordt in het GIPOD minstens een duidelijke beschrijving ingegeven van het evenement en van de evenementenzone, rekening houdend met de informatie die op dat moment beschikbaar is. Die informatie wordt zo nauwkeurig mogelijk ingetekend op basis van het GRB.
```

### flemish-gipod-decree-2014 p-1f5ea6647be7806e4b7bd2a9 (cited by lk-e73145bd-8fe0-4d7b-9c44-3a22b20687c2)

```text
De gemeente, of een natuurlijk persoon of rechtspersoon die de gemeente heeft aangewezen, geeft de hinder die de inname veroorzaakt in het GIPOD in als een geplande inname leidt tot minstens een van de volgende situaties:
1° er wordt een rijstrook ingenomen, inclusief de inname van de rijstrook door de verplichte gang voor fietsers of voetgangers;
2° er wordt een deel van een rijstrook ingenomen, inclusief de inname van de rijstrook door de verplichte gang voor fietsers of voetgangers, waardoor er een beurtelingse voorrangsregeling moet worden ingesteld of het gebruik van tijdelijke verkeerslichten;
3° eenrichtingsverkeer wordt opgeheven of ingesteld;
4° een straat wordt afgesloten;
5° er wordt een omleiding ingesteld.
Bij hinder wordt minstens een duidelijke beschrijving ingegeven van de hinder en van de hinderzone waarin de hinder zich bevindt en ook van de gevolgen van de hinder, rekening houdend met de informatie die op dat moment beschikbaar is. Die informatie wordt zo nauwkeurig mogelijk ingetekend op basis van het GRB.
In het tweede lid wordt verstaan onder hinderzone: de plaats op de openbare weg waar de gevolgen van een inname zich voordoen.
De initiatiefnemer of een natuurlijk of rechtspersoon die de initiatiefnemer heeft aangewezen, dient de aanvraag tot een signalisatievergunning in met de vereiste gegevens conform artikel 8, § 5, en artikel 9, § 3.
```

### flemish-gipod-decree-2014 p-0d424b20f8ea420e5675c2cf (context by lk-e73145bd-8fe0-4d7b-9c44-3a22b20687c2)

```text
Om samenwerkingsaanvragen van andere initiatiefnemers te kunnen ontvangen en beantwoorden, geeft elke initiatiefnemer in het GIPOD een samenwerkingszone in die minstens zijn bestaande werkingsgebied dekt. Die ingegeven zone bepaalt het gebied waarvoor de initiatiefnemer samenwerkingsaanvragen ontvangt.
De samenwerkingsaanvraag, vermeld in het eerste lid, kan bestaan uit een sleufsynergieaanvraag of een projectaanvraag.
```

### flemish-gipod-decree-2014 p-4ff74b44b45e4c0915ce7a94 (context by lk-e73145bd-8fe0-4d7b-9c44-3a22b20687c2)

```text
Dit decreet wordt aangehaald als: GIPOD-decreet van 4 april 2014.
```

### flemish-gipod-decree-2014 p-99f3481021252dffe47169d6 (cited by lk-e73145bd-8fe0-4d7b-9c44-3a22b20687c2)

```text
In dit decreet wordt verstaan onder:
1° agentschap: het privaatrechtelijk vormgegeven extern verzelfstandigd agentschap Vlaams Datanutsbedrijf, opgericht krachtens het decreet van 2 december 2022 houdende machtiging tot oprichting van het privaatrechtelijk vormgegeven extern verzelfstandigd agentschap Vlaams Datanutsbedrijf in de vorm van een naamloze vennootschap;
2° ...
2° /1 ...;
2° /1/1 dringend grondwerk: een niet-geplande inname waarbij de openbare weg wordt opengebroken en die, onafhankelijk van de grootte, onmiddellijk moet worden uitgevoerd voor de veiligheid of voor de continuïteit van de nutsfunctie of dienstverlening, of om verdere schade te voorkomen;
2° /2 ...;
2° /3 ...;
3° evenement: een geplande inname voor een gebeurtenis waarbij muziek, kunst, cultuur, sport, religie, wetenschap, een economische activiteit, of een combinatie daarvan centraal staat;
3° /0/1 evenementenzone: een zone die de plaats van de geplande inname aangeeft voor de organisatie van een evenement;
3° /1 ...;
4° Generiek Informatieplatform Openbaar Domein, hierna GIPOD te noemen: het elektronisch informatiesysteem voor de uitwisseling van informatie over innames en geplande hinder en voor de ontsluiting voor het grote publiek over innames, geplande hinder en omleidingen;
5° ...
5° /1 geschillencommissie: de geschillencommissie, vermeld in artikel 16/4;
5°/1/1 Gigabitinfrastructuurverordening: verordening (EU) 2024/1309 van het Europees Parlement en de Raad van 29 april 2024 inzake maatregelen om de kosten van de uitrol van elektronischecommunicatienetwerken met gigabitsnelheden te verlagen, tot wijziging van Verordening (EU) 2015/2120 en tot intrekking van Richtlijn 2014/61/EU (Gigabitinfrastructuurverordening);
5° /2 grondwerk: een geplande inname waarbij de openbare weg wordt opengebroken;
5° /3 grondwerkzone: een zone, een adres, of de x/y-coördinaten die de plaats aangeven waar de openbare weg wordt opengebroken voor de uitvoering van grondwerken;
6° Grootschalig Referentie Bestand, hierna GRB te noemen: het databanksysteem, vermeld in artikel 2, 3°, van het decreet van 16 april 2004 houdende het Grootschalig Referentie Bestand;
6° /1 hinder: gevolgen van een inname voor de normale mobiliteit van een bepaalde doelgroep;
7° initiatiefnemer: de natuurlijke persoon of rechtspersoon die een inname uitvoert of laat uitvoeren;
7° /0/1 inname: een activiteit waardoor voor bepaalde of onbepaalde duur een bepaalde zone van de openbare weg wordt ingenomen om grondwerken, dringende grondwerken, werken of evenementen te realiseren;
```

### flemish-gipod-decree-2014 p-6db8908ee5b05f887ebb5b51 (cited by lk-e73145bd-8fe0-4d7b-9c44-3a22b20687c2)

```text
7° /0/2 jaartoelating signalisatie: een toelating op jaarbasis om signalisatie te plaatsen;
7° /1 kritieke nationale infrastructuur: de infrastructuur die als kritiek is aangeduid ter uitvoering van de wet van 1 juli 2011 betreffende de beveiliging en de bescherming van kritieke infrastructuren;
7° /2 ...;
8° omleiding: een alternatieve route die de weggebruikers kunnen volgen in geval van een inname;
8° /1 project: een groepering van geplande innames, hinder en omleidingen die gecoördineerd worden uitgevoerd;
8° /2 projectaanvraag: een aanvraag van een initiatiefnemer tot samenwerking met andere initiatiefnemers, met als doel het creëren van een project om grondwerken, werken, of de combinatie van beide gecoördineerd uit te voeren;
8° /3 signalisatievergunning: de vergunning van de bevoegde overheid om voor de uitvoering van grondwerken, werken of evenementen signalisatie te plaatsen, conform artikel 78.1.1 van het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg. De signalisatievergunning kan in voorkomend geval ook de werfzone of evenementenzone aanduiden;
8° /4 sleufsynergie: de registratie van een samenwerking tussen initiatiefnemers om nutswerken in dezelfde sleuf gecoördineerd uit te voeren;
8° /5 sleufsynergieaanvraag: een aanvraag van een initiatiefnemer tot samenwerking met andere initiatiefnemers, met als doel het creëren van een sleufsynergie;
9° synergie: de registratie van een samenwerking tussen initiatiefnemers om welbepaalde werken gecoördineerd uit te voeren;
10° synergieaanvraag: een aanvraag van een initiatiefnemer tot samenwerking met andere initiatiefnemers, met als doel het creëren van een synergie;
11° verplaatsingswerk: een grondwerk voor de verplaatsing of de heraanleg van nutsleidingen, dat veroorzaakt wordt door een ander grondwerk;
12° werfzone: een zone die de plaats aangeeft van de geplande inname die nodig is voor de uitvoering van de grondwerken of werken, de stockage of doorgang van materiaal, werfvoertuigen en toestellen en de veilige doorgang van voetgangers en fietsers;
13° werk: een geplande inname, met uitzondering van een inname voor grondwerken of evenementen;
```

### flemish-gipod-decree-2014 p-c07249f3d02846aeb6bb196c (context by lk-e73145bd-8fe0-4d7b-9c44-3a22b20687c2)

```text
Het GIPOD is het unieke uitwisselingsplatform dat de volgende doelstellingen heeft:
1° hinder door geplande innames op openbaar domein minimaliseren, in het bijzonder door de afstemming tussen grondwerken te faciliteren en conflicten tussen geplande innames te vermijden;
2° een overzicht bieden van de locatie en de initiatiefnemer van de geregistreerde innames op het openbaar domein;
3° de informatiestromen en administratieve processen die gerelateerd zijn aan innames op het openbaar domein optimaliseren en vereenvoudigen;
4° toegang geven tot informatie in het GIPOD aan de diensten die het algemeen belang behartigen zodat ze hun dienstverlening kunnen verzekeren;
5° het principe van unieke gegevensinzameling realiseren door data en systemen te linken.
Naast de doelstellingen, vermeld in het eerste lid, voert het GIPOD de doelstelling, vermeld in artikel 1, lid 1, van de Gigabitinfrastructuurverordening, uit.
```

### flemish-gipod-decree-2014 p-76e0ae58501d3e2733aef2a9 (context by lk-e73145bd-8fe0-4d7b-9c44-3a22b20687c2)

```text
§ 4. In deze paragraaf wordt verstaan onder jaarvergunning grondwerken: een vergunning op jaarbasis van de bevoegde overheid om bepaalde grondwerken uit te voeren.
Als de initiatiefnemer over een toelating of over een jaarvergunning grondwerken moet beschikken, of die grondwerken moet melden aan de domeinbeheerder, richt de initiatiefnemer of een natuurlijk persoon of rechtspersoon die de initiatiefnemer heeft aangewezen, alle meldingen en de volgende aanvragen met de nodige documenten aan de domeinbeheerder via het GIPOD:
1° alle aanvragen tot toelating;
2° alle aanvragen voor een jaarvergunning grondwerken.
Als de gemeente bij een aanvraag of melding als vermeld in het tweede lid geen domeinbeheerder is, wordt de gemeente altijd op de hoogte gebracht van de voormelde aanvragen of meldingen via het GIPOD.
De domeinbeheerder verstuurt elk antwoord in het kader van de aanvraag, vermeld in het tweede lid, via het GIPOD.
De verplichtingen, vermeld in dit decreet, doen geen afbreuk aan de bepalingen uit toepasselijke sectorreglementering.
De Vlaamse Regering bepaalt:
1° welke minimale informatie over de aanvraag, melding of jaarvergunning grondwerken moet worden geregistreerd;
2° welke minimale informatie over het antwoord in het GIPOD moet worden geregistreerd;
3° de termijnen waarin de gegevens vanuit het e-loket naar het GIPOD moeten worden doorgestuurd.
```

### flemish-gipod-decree-2014 p-1c8c431b2d38c28b946ed7bd (cited by lk-e73145bd-8fe0-4d7b-9c44-3a22b20687c2)

```text
§ 5. De initiatiefnemer, of een natuurlijk persoon of rechtspersoon die de initiatiefnemer heeft aangewezen, dient alle aanvragen tot signalisatievergunning of jaarvergunning signalisatie, met uitzondering van de aanvragen voor signalisatie op autosnelwegen, bij de gemeente in via het e-loket van de gemeente of via het e-loket van het GIPOD als de gemeente zelf niet over een e-loket beschikt.
De Vlaamse Regering bepaalt de volgende elementen voor de aanvraag, vermeld in het eerste lid, die via het e-loket van de gemeente of via het e-loket van GIPOD gebeurt:
1° de minimale informatie die moet worden geregistreerd over de aanvraag en het antwoord in het GIPOD;
2° de manier waarop de informatie, vermeld in punt 1°, in het GIPOD moet worden geregistreerd;
3° de termijnen waarin de gegevens vanuit het e-loket naar het GIPOD moeten worden doorgestuurd.
```

### flemish-gipod-decree-2014 p-1dcd9118e5e22edf62c2ff7a (context by lk-e73145bd-8fe0-4d7b-9c44-3a22b20687c2)

```text
§ 1. De initiatiefnemer, of een natuurlijk persoon of rechtspersoon die de initiatiefnemer heeft aangewezen, geven in het GIPOD elk werk in dat voldoet aan al de volgende voorwaarden:
1° het leidt tot hinder die veroorzaakt wordt door minstens een van de volgende situaties:
a) er wordt een rijstrook ingenomen, eventueel door de verplichte gang voor fietsers of voetgangers;
b) een deel van een rijstrook wordt ingenomen, eventueel door de verplichte gang voor fietsers of voetgangers, waardoor er een beurtelingse voorrangsregeling moet worden ingesteld of tijdelijke verkeerslichten worden gebruikt;
c) er wordt eenrichtingsverkeer opgeheven of ingesteld;
d) er wordt een straat afgesloten;
e) er wordt een omleiding ingesteld;
2° het neemt meer dan een dag in beslag;
3° er is een signalisatievergunning voor nodig.
De Vlaamse Regering bepaalt de termijnen waarin de gegevens, vermeld in het eerste lid, in het GIPOD moeten worden ingegeven.
Ten vroegste twee jaar na de datum van de inwerkingtreding van dit artikel kan de Vlaamse Regering de verplichting, vermeld in het eerste lid, uitbreiden tot andere werken die hinder veroorzaken.
§1/1. De initiatiefnemer, of een natuurlijke persoon of rechtspersoon die de initiatiefnemer heeft aangewezen, geven in het GIPOD elk werk aan een fysieke infrastructuur als vermeld in artikel 2, 4), van de Gigabitinfrastructuur-verordening, dat groter is dan 50 m², in.
De Vlaamse Regering kan een limitatieve lijst van uitzonderingen op de verplichting, vermeld in het eerste lid, vastleggen. De lijst bevat werken die een beperkte oppervlakte en impact hebben of werken aan kritieke nationale of Vlaamse kritieke infrastructuur. De Vlaamse Regering kan een lijst van Vlaamse kritieke infrastructuur opstellen.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-0a0bc733404cb3bcdb975903 (context by lk-ef8d34e5-d1d0-4d76-a0d1-5d28ae09b6ed)

```text
Art. 17. Elk deel van het genomen monster wordt bewaard en verstuurd in fysische omstandigheden die wijzigingen in de samenstelling van het monster zo veel mogelijk vermijden.
Tenzij anders bepaald in de referentiemeetmethode, wordt uiterlijk op de eerste werkdag na de monsterneming elk deel van het genomen monster aan het laboratorium bezorgd dat de analyses uitvoert. Het laboratorium deelt het protocol van de analyse mee aan de persoon die de analyse aanvraagt.
Een eventuele tegenanalyse wordt uitgevoerd op kosten van de persoon tegen wie het resultaat van de monsterneming kan worden ingeroepen, of op kosten van de exploitant, door een daartoe erkend laboratorium.
Hoofdstuk 3. De uitvoering van metingen of beproevingen
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-5bed4bc014c9de1f68493f4a (cited by lk-ef8d34e5-d1d0-4d76-a0d1-5d28ae09b6ed)

```text
Art. 18. §1. De toezichthouders voeren conform artikel 9, §2, van dit besluit, metingen of beproevingen uit of geven opdracht om ze uit te voeren. De toezichthouders bepalen ook het tijdstip waarop en de bedrijfsomstandigheden waaronder de meting of beproeving wordt uitgevoerd.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-2ce2508610037774e3a23e70 (cited by lk-ef8d34e5-d1d0-4d76-a0d1-5d28ae09b6ed)

```text
§2. De metingen of beproevingen ter plaatse kunnen worden uitgevoerd met meetapparatuur die aan de exploitant is opgelegd door de wetgeving of door de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
De toezichthouder mag een ijking van die meetapparatuur laten uitvoeren door een daartoe erkend laboratorium of door een daartoe erkende milieudeskundige. De ijkingskosten zijn voor rekening van de exploitant van de inrichting.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-3b8025923a30e177d7540711 (cited by lk-ef8d34e5-d1d0-4d76-a0d1-5d28ae09b6ed)

```text
§3. Vóór de toezichthouder conform paragraaf 2 overgaat tot de ijking van meetapparatuur, nodigt de toezichthouder de exploitant of de vertegenwoordiger van de exploitant ter plaatse uit om die ijking bij te wonen.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-8ae4c7b84f4b66858b660471 (context by lk-ef8d34e5-d1d0-4d76-a0d1-5d28ae09b6ed)

```text
Art. 19. De toezichthouders stellen een verslag van de meting op.
De toezichthouders stellen een verslag op, en ondertekenen het met vermelding van de datum van de meting of beproeving. De andere toezichthouder of een getuige die wordt opgeroepen om bij de meting of beproeving aanwezig te zijn, ondertekent dat verslag mee.
De toezichthouders die de meting of beproeving hebben uitgevoerd of hebben laten uitvoeren, overhandigen of sturen, binnen vijf werkdagen die volgen op de datum van de meting of beproeving, een kopie van het verslag naar de persoon tegen wie het resultaat van de meting of beproeving kan worden ingeroepen of aan een vertegenwoordiger van die persoon.
```

