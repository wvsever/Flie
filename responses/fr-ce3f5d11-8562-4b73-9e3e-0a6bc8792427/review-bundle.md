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
  "seconds": 18.4,
  "detail": "run by the remote factory executor at 2e2b3e5ec43de28cb9d24b4bd2b230f57edf676b"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.8,
  "detail": "run by the remote factory executor at 2e2b3e5ec43de28cb9d24b4bd2b230f57edf676b"
 }
]
```

## lk-0fb8a869-d529-4dba-bebd-14ad2d9e35d2

- inputSha256: `e5f45bd5abc4643d7d8aea71587e1aec97d0052c0e44ea3a8bdaece9b5288ae9`
- dependencyDigests: `{}`
- passages: flemish-materials-decree-2011-codex-2026-12-24/p-1cb8c631a779ec885312c59d (context), flemish-materials-decree-2011-codex-2026-12-24/p-10a64b42c44712b137b4e93c (cited), flemish-materials-decree-2011-codex-2026-12-24/p-17078ab9b3f178ac333e2643 (context), flemish-materials-decree-2011-codex-2026-12-24/p-cbee5d0b470d7ad0c6786e94 (context), flemish-materials-decree-2011-codex-2026-12-24/p-4fa87de79017ab7112f3c488 (cited), flemish-materials-decree-2011-codex-2026-12-24/p-a1a71df55357a89925d1e520 (cited), eu-waste-shipment-regulation-2024-1157/p-5d08b7f2e8df18291425e34c (context), eu-waste-shipment-regulation-2024-1157/p-b0359583b6644b44de92a93e (cited), eu-waste-shipment-regulation-2024-1157/p-ce0337dd67a64af81d18d154 (context), eu-waste-shipment-regulation-2024-1157/p-ac33eb32f6e538fc939251cb (context), eu-waste-shipment-regulation-2024-1157/p-a78e2701c43b894d5a50e105 (cited), flemish-materials-decree-2011/p-3afe76ecf447ffae6b41cc0b (context), flemish-materials-decree-2011/p-1b1732a9c5966f94c7547bf9 (cited), flemish-materials-decree-2011/p-79677c135239e8690c883fb3 (context), flemish-materials-decree-amendment-2026-11-13/p-691b4da4e72ec7f65eb2863f (context), flemish-materials-decree-amendment-2026-11-13/p-ba330ee0083f0ea50f49018a (cited), flemish-materials-decree-amendment-2026-11-13/p-9c4fc0ffbcdefca9e30a1fc9 (context), flemish-materials-decree-amendment-2026-11-13/p-07b4c9de2ad11bddeacdbc07 (context), flemish-materials-decree-amendment-2026-11-13/p-2b8dbfcdf144d20b70c6bd34 (cited), flemish-materials-decree-2011-codex-2026-12-24/p-e8e9d8cd4901610bc8cb7e80 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0fb8a869-d529-4dba-bebd-14ad2d9e35d2","kind":"obligation","title":"Materials Decree art. 30 § 2, second sentence (wording from 24 December 2026): when hazardous waste is transported, an identification form with the applicable data of annex I B of Regulation (EU) 2024/1157 must accompany it","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-materials-decree-2011-codex-2026-12-24","passageId":"p-10a64b42c44712b137b4e93c","quote":"Als gevaarlijke afvalstoffen worden vervoerd, moet er een identificatieformulier bijgevoegd zijn met de toepasselijke gegevens, vermeld in bijlage I B van verordening (EU) 2024/1157."},{"id":"e2","sourceId":"flemish-materials-decree-2011-codex-2026-12-24","passageId":"p-4fa87de79017ab7112f3c488","quote":"13° gevaarlijke afvalstoffen : afvalstoffen die een bijzonder gevaar voor de gezondheid van de mens of voor het milieu opleveren of kunnen opleveren of die in speciale inrichtingen verwerkt moeten worden. De Vlaamse Regering bepaalt welke afvalstoffen als gevaarlijke afvalstoffen worden beschouwd overeenkomstig de geldende Europese voorschriften;"},{"id":"e3","sourceId":"flemish-materials-decree-2011-codex-2026-12-24","passageId":"p-10a64b42c44712b137b4e93c","quote":"De Vlaamse Regering kan nadere regels vaststellen voor de verpakking, opslag en identificatie van gevaarlijke afvalstoffen."},{"id":"e4","sourceId":"eu-waste-shipment-regulation-2024-1157","passageId":"p-b0359583b6644b44de92a93e","quote":"1. Verordening (EG) nr. 1013/2006 wordt ingetrokken met ingang van 20 mei 2024.\n2. De bepalingen van Verordening (EG) nr. 1013/2006 blijven evenwel van toepassing tot en met 21 mei 2026, met uitzondering van:"},{"id":"e5","sourceId":"eu-waste-shipment-regulation-2024-1157","passageId":"p-b0359583b6644b44de92a93e","quote":"8. Verwijzingen naar de ingetrokken Verordening (EG) nr. 1013/2006 gelden als verwijzingen naar deze verordening en worden gelezen volgens de concordantietabel in bijlage XIII."},{"id":"e6","sourceId":"eu-waste-shipment-regulation-2024-1157","passageId":"p-a78e2701c43b894d5a50e105","quote":"Bijlage I A, I B en I C | Bijlage I A, I B en I C"},{"id":"e7","sourceId":"flemish-materials-decree-2011","passageId":"p-1b1732a9c5966f94c7547bf9","versionId":"1422349","versionStart":"2021-04-11","quote":"Telkens als gevaarlijke afvalstoffen worden vervoerd, moet er een identificatieformulier bijgevoegd zijn, al dan niet in elektronische vorm, met de toepasselijke gegevens, vermeld in bijlage I B van verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad van 14 juni 2006 betreffende de overbrenging van afvalstoffen."},{"id":"e8","sourceId":"flemish-materials-decree-amendment-2026-11-13","passageId":"p-ba330ee0083f0ea50f49018a","quote":"In artikel 30, §2, eerste lid, van hetzelfde decreet, wordt de zin “Telkens als gevaarlijke afvalstoffen worden vervoerd, moet er een identificatieformulier bijgevoegd zijn, al dan niet in elektronische vorm,"},{"id":"e9","sourceId":"flemish-materials-decree-amendment-2026-11-13","passageId":"p-ba330ee0083f0ea50f49018a","quote":"Artikel 12. ( 24/12/2026 - ... )"},{"id":"e10","sourceId":"flemish-materials-decree-amendment-2026-11-13","passageId":"p-2b8dbfcdf144d20b70c6bd34","quote":"Artikel 15 en artikel 16 treden in werking op een door de Vlaamse Regering te bepalen datum."},{"id":"e11","sourceId":"flemish-materials-decree-2011-codex-2026-12-24","passageId":"p-a1a71df55357a89925d1e520","quote":"25°/3 verordening (EU) 2024/1157: verordening (EU) 2024/1157 van het Europees Parlement en de Raad van 11 april 2024 betreffende de overbrenging van afvalstoffen, tot wijziging van de Verordeningen (EU) nr. 1257/2013 en (EU) 2020/1056 en tot intrekking van Verordening (EG) nr. 1013/2006;"}],"actor":{"text":"The paragraph names no actor; it states the duty for the waste itself, so who must comply follows from the implementing rules (not read for this record).","evidenceIds":["e1"]},"action":{"text":"Ensures that an identification form with the applicable data of annex I B of Regulation (EU) 2024/1157, the waste shipment regulation, accompanies the transport of hazardous waste.","evidenceIds":["e1","e11"]},"conditions":[{"text":"Hazardous waste is waste that presents or may present a particular danger to human health or the environment or must be processed in special installations; the Flemish Government determines which waste is hazardous in line with the applicable European rules.","evidenceIds":["e2"]},{"text":"The Flemish Government may set further rules on the identification of hazardous waste; this is a delegation, not a condition for the duty to apply.","evidenceIds":["e3"]}],"timing":[{"text":"Whenever hazardous waste is transported.","evidenceIds":["e1"]},{"text":"Up to and including 23 December 2026 (version from 11 April 2021) the sentence allowed the form to be electronic or not and referred to annex I B of Regulation (EC) No 1013/2006. From 24 December 2026 it no longer mentions the form's medium and refers directly to Regulation (EU) 2024/1157.","evidenceIds":["e7","e8","e9","e1"]},{"text":"For transports before 24 December 2026: Regulation (EC) No 1013/2006 was repealed from 20 May 2024 but most of its provisions remained applicable up to and including 21 May 2026; references to it are read as references to Regulation (EU) 2024/1157 according to the correlation table of annex XIII, whose row maps annexes I A, I B and I C to annexes I A, I B and I C.","evidenceIds":["e4","e5","e6"]}],"limitations":["Sources: the Materials Decree of 23 December 2011 in the archived Codex Vlaanderen version valid on 24 December 2026 (flemish-materials-decree-2011-codex-2026-12-24, SHA-256 7a434fcc…), compared with the earlier archived consolidation (flemish-materials-decree-2011, SHA-256 5775fd24…) and with the amending decree of 13 November 2026 (flemish-materials-decree-amendment-2026-11-13). Regulation (EU) 2024/1157 is the archived EUR-Lex Dutch text (eu-waste-shipment-regulation-2024-1157); the correlation-table row is extracted under a passage labelled 'Art. 64' because of the table layout, but it belongs to annex XIII.","The amending decree has no transitional clause, and its commencement article (art. 28) covers only arts. 15 and 16, whose date the Flemish Government still has to set. The date 24 December 2026 is the one Codex Vlaanderen gives for the other articles; it fits the ordinary rule of the tenth day after publication (Belgian Official Gazette of 14 December 2026), which was not itself checked in the archive.","Applying art. 85(8) of Regulation (EU) 2024/1157 to the earlier reference in this Flemish decree is a reading of the regulation's general wording; the data items of annex I B of the new regulation were not compared with the old annex.","Related rule, not stated here: VLAREMA art. 6.1.1.2 requires an identification form for the transport of all waste, with exceptions, and has required a digital form since 1 January 2023 (lk-aaf59c65-3da7-4d54-8bef-a58dee5325be). The decree sentence no longer says that the form may be on paper; do not read its silence as permission to use paper. It names no exception; whether the VLAREMA exceptions can apply to a transport of hazardous waste was not determined.","LR5 improvement 2026-12-17: split from the compound record lk-4792c5ea-3a98-491c-81e0-8eb7fffd0986, which joined three separately amendable duties of art. 30 §§ 1 and 2 with different triggers. This successor states the § 2, second sentence, identification-form duty only. The original keeps its text and history.","LR7 improvement 2026-12-24: art. 12 of the decree of 13 November 2026 replaced the sentence. The record now states the wording from 24 December 2026: direct reference to Regulation (EU) 2024/1157 and no more mention of a paper or electronic form. The earlier wording stands in the timing, and legal validity dates are added.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-4792c5ea-3a98-491c-81e0-8eb7fffd0986","evidenceIds":["e1"],"note":"Atomic successor: art. 30 § 2, second sentence (identification form with every transport of hazardous waste)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-24","evidenceIds":["e8","e9","e10","e1"],"note":"Start of the wording stated here, as Codex Vlaanderen dates the amended article and the amending article. Art. 28 of the amending decree defers only its arts. 15 and 16. The duty to add an identification form applied before this date in the earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date."},"verifiedOn":"2026-12-24"}}
```

## lk-2816c764-e991-4b19-9c28-7472beeb9dcf

- inputSha256: `33f915f9bec791937921aa0588942103cce1f8a2033c4f0f96e9251da6be7dbb`
- dependencyDigests: `{"lk-b35272e3-2f28-42e6-9992-e1d41796d4b3": "b49e9e9c448caddf18d21300aff655c5d09aab78fb787ce4c6b3fb0d6afdef6b"}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-34fc72a794ef32b0eb20e226 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7f3ee4ef34cf42ca67fcc971 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4cb2de3a3e14936a67e2471e (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-a2544eca13cd09b72fab724f (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-3f4ff264ea5735b07ab2361b (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-5997df877459836bd079ce46 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-ae9918abe3a303bb68aa618a (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-b3f67cdee910d8691a07e614 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-39779a8500c38b2897914121 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-2d464084862f2c296fc92d1b (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-eca84831ece0a920659eb2c4 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-57adbe842b691d31d3ebb11a (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-9b814a6366796b4627e7fb4f (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-03288790f59fac47d915894f (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-85cf009726543395cffa4a18 (context), flemish-dabm-decree-1995/p-e928c9f19b3a897496966bce (context), flemish-dabm-decree-1995/p-77dfa1b9752c21bcd7357a64 (cited), flemish-dabm-decree-1995/p-e4a4d481b0eb47d8cf9f8d15 (context), flemish-vlarema-2012/p-867f74acdd7bc689d2ffdc24 (context), flemish-vlarema-2012/p-5e18ce4fe9471b877a7668d0 (cited), flemish-vlarema-2012/p-b0b92d31a0278a6a394dd7e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2816c764-e991-4b19-9c28-7472beeb9dcf","kind":"obligation","title":"Omgevingshandhavingsbesluit annex 1, art. 24 (versions from 1 April and 23 July 2026): it is an administrative infringement for a registered waste transporter (VLAREMA subsection 6.1.2) not to communicate every change in its registered data electronically to OVAM (VLAREMA art. 6.1.2.4, first paragraph, first sentence)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7f3ee4ef34cf42ca67fcc971","versionStart":"2026-07-23","quote":"ART 24. (vanaf 2026-07-23)"},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7f3ee4ef34cf42ca67fcc971","versionStart":"2026-07-23","quote":"Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, wordt beschouwd als een inbreuk:"},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-3f4ff264ea5735b07ab2361b","versionStart":"2026-07-23","quote":"6.1.2.4, eerste lid, eerste zin | Elke wijziging in de geregistreerde gegevens wordt elektronisch aan de OVAM meegedeeld."},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-b3f67cdee910d8691a07e614","versionStart":"2026-04-01","quote":"Art. 24. Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, wordt beschouwd als een inbreuk:"},{"id":"e5","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-eca84831ece0a920659eb2c4","versionStart":"2026-04-01","quote":"6.1.2.4, eerste lid, eerste zin | Elke wijziging in de geregistreerde gegevens wordt elektronisch aan de OVAM meegedeeld."},{"id":"e6","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-03288790f59fac47d915894f","versionStart":"2026-04-01","quote":"De lijst van inbreuken in het kader van milieuhandhaving, vermeld in artikel 16.6.6, §1, van het decreet van 5 april 1995, is opgenomen in bijlage 1, die bij dit besluit is gevoegd."},{"id":"e7","sourceId":"flemish-dabm-decree-1995","passageId":"p-77dfa1b9752c21bcd7357a64","versionStart":"2026-04-01","quote":"§2. De inbreuken, vermeld in paragraaf 1, eerste lid, worden gesanctioneerd met een bestuurlijke geldboete van 50 euro tot 400.000 euro."},{"id":"e8","sourceId":"flemish-vlarema-2012","passageId":"p-5e18ce4fe9471b877a7668d0","versionId":"1333901","versionStart":"2018-03-05","quote":"Daarvoor maakt de geregistreerde vervoerder gebruik van het webloket registraties van de OVAM."}],"actor":{"text":"Registered waste transporters (VLAREMA subsection 6.1.2).","evidenceIds":["e8"]},"action":{"text":"Failing to communicate every change in the registered data electronically to OVAM, as required by VLAREMA art. 6.1.2.4, first paragraph, first sentence, is listed as an administrative infringement.","evidenceIds":["e2","e3","e6","e7"]},"conditions":[{"text":"The actor holds a registration under VLAREMA subsection 6.1.2 and its registered data change.","evidenceIds":["e3","e8"]}],"timing":[{"text":"The row has the same wording in the annex 1, art. 24 version from 1 April 2026 and in the version from 23 July 2026.","evidenceIds":["e1","e3","e4","e5"]}],"quantities":[{"text":"Listed infringements are sanctioned with an administrative fine of EUR 50 to 400,000 (DABM art. 16.6.6, § 2).","evidenceIds":["e6","e7"]}],"limitations":["Covers only the annex 1, art. 24 row for VLAREMA art. 6.1.2.4, first paragraph, first sentence. VLAREMA subsection 6.1.2 is headed 'Registratie van vervoerders van afvalstoffen' (Codex table of contents of flemish-vlarema-2012); art. 6.1.2.4 (version from 5 March 2018) also requires the registered transporter to use OVAM's web portal for registrations, which is not part of the listed row. Only the first sentence of the first paragraph is listed. Whether a construction company carrying its own waste must register under subsection 6.1.2 (VLAREMA art. 6.1.2.1) was not checked. Art. 6.1.2.4 is not mentioned in the VLAREMA amending decree of 5 June 2026. Data on simple request is in lk-2bc9e849-2d4b-4925-ba68-f8aaf4a91d4c; the annual report in lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56.","Annex 1 lists provisions whose breach 'wordt beschouwd als een inbreuk' (an administrative infringement under DABM art. 16.6.6, with Omgevingshandhavingsbesluit art. 5); DABM art. 16.6.6, § 2 sets the administrative fine range of EUR 50 to 400,000 (record lk-b35272e3-2f28-42e6-9992-e1d41796d4b3). The annex sets no amount per row. A provision that is not on the list is not thereby lawful or unpunished: other breaches of environmental rules can be offences (misdrijven) under DABM title XVI, which were not researched here.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). Annex 1, art. 24 is archived in a version from 1 April 2026 (inside 'BIJLAGE 1 (vanaf 2026-04-01)') and in a version headed 'ART 24. (vanaf 2026-07-23)'; the cited row has the same wording in both. The later annex versions in the archive (from 3 November and 11 December 2026) do not contain art. 24. The authentic Gazette text, corrections and amendments after the archive date were not verified.","LR5 improvement 2026-12-25: created as an atomic successor of lk-0b6b381a-d7d0-4f1b-99f1-1fb2aabe2be9 after the blind Opus initial review claude-w25-rev-b found that record compound (two separately listed annex 1, art. 24 rows for two registered actor groups); claude-w25-rev-a recorded the same point as a minor remark. The twin row for the other actor group is in lk-df67ce7d-eac6-461a-9697-91d6b18f9795.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-0b6b381a-d7d0-4f1b-99f1-1fb2aabe2be9","evidenceIds":["e3","e5"],"note":"Atomic successor: the annex 1, art. 24 row for VLAREMA art. 6.1.2.4 (registered transporters)."},{"type":"DEPENDS_ON","target":"lk-b35272e3-2f28-42e6-9992-e1d41796d4b3","evidenceIds":["e6","e7"],"note":"Infringement regime and fine range of DABM art. 16.6.6, §§ 1-2 (EUR 50 to 400,000) with Omgevingshandhavingsbesluit art. 5, recorded in that record."}]}
```

## lk-2e8a6068-877a-4b31-9d1f-92be269b39e1

- inputSha256: `08980f0f6bf06b7f7a59a4c31174e291b2d48a6c7bb4cd828bfe4304b2dd39bc`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-c05ab76186f3e24bedc530ce (context), flemish-permit-free-acts-decree-2010-07-16/p-236bb62c07b42eac8ea5d508 (cited), flemish-permit-free-acts-decree-2010-07-16/p-8d9f5c361efa5e4b5b131b6d (context), flemish-permit-free-acts-decree-2010-07-16/p-f9d51ed3810aca06b209473a (cited), flemish-permit-free-acts-decree-2010-07-16/p-e586142a503bf3c9bab36661 (cited), flemish-permit-free-acts-decree-2010-07-16/p-999d1597d3f5001aec0d828a (context), flemish-permit-free-acts-decree-2010-07-16/p-8480e827bb4a07e1d8e9a372 (cited), flemish-permit-free-acts-decree-2010-07-16/p-9ea61b9b53b4a54371e22903 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2e8a6068-877a-4b31-9d1f-92be269b39e1","kind":"exception","title":"Permit-free acts decree arts. 4.1 to 4.4 (Justel text updated to 26 November 2026): in industrial areas in the broad sense, outside port areas, no urban-development permit is needed for constructions (not buildings or pavements) serving the existing industry, within 30 m of a mainly permitted building, at most 10 m high and 200 m² per project zone, at least 30 m from residential areas and from spatially vulnerable areas other than park areas and 5 m from all plot boundaries; for pavements serving the existing industry where a special plan of aanleg or spatial implementation plan exists, within 30 m of a permitted building, a ground area of at most 100 % of the already permitted ground area of the paving and 200 m² per project zone, at least 10 m from residential areas and from spatially vulnerable areas other than park areas and 3 m from boundaries; and for single-storey buildings of the function industry where such a plan exists, within 30 m of a permitted building, at least 30 m from residential areas and from spatially vulnerable areas other than park areas and 5 m from boundaries, at most 10 m high and 100 m² per project zone (and a ground area of at most 100 % of the already permitted ground area of the buildings), with a fire load below 350 MJ/m², fire compartmentation kept or 5 m from other buildings, and emergency access not reduced; all only if not in front of the building line, not in ecological network zones, without deforestation, not contrary to planning rules and with rainwater kept on the property","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-236bb62c07b42eac8ea5d508","quote":"1� het betreft geen gebouwen of verhardingen;\n2� de constructies staan in functie van de bestaande industrie en bedrijvigheid;"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-236bb62c07b42eac8ea5d508","quote":"b) dertig meter van [3 de betrokken hoofdzakelijk]3 vergund of vergund geacht gebouw in overige gebieden;"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-236bb62c07b42eac8ea5d508","quote":"b) tien meter in overige gebieden;"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-236bb62c07b42eac8ea5d508","quote":"b) 200 vierkante meter per projectzone in andere gebieden dan de gebieden vermeld in punt a)]4;\n6� de constructies liggen op minstens:\na) dertig meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;\nb) vijf meter van alle perceelsgrenzen;\n7� de bereikbaarheid voor hulpdienstvoertuigen met inbegrip van brandweerwagens mag niet verminderd worden;"},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-f9d51ed3810aca06b209473a","quote":"2� voor de plaats waar de verhardingen worden aangelegd bestaat een bijzonder plan van aanleg of ruimtelijk uitvoeringsplan;"},{"id":"e6","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-f9d51ed3810aca06b209473a","quote":"4� [3 de grondoppervlakte van de van vergunning vrijgestelde verharding is beperkt tot maximaal 100% van de al vergunde grondoppervlakte van de verharding en is niet groter dan:"},{"id":"e7","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-f9d51ed3810aca06b209473a","quote":"b) 200 vierkante meter per projectzone in andere gebieden dan de gebieden vermeld in punt a)]3;\n5� de verhardingen liggen op minstens:\na) tien meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;\nb) drie meter van alle perceelsgrenzen;"},{"id":"e8","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-e586142a503bf3c9bab36661","quote":"1� het gebouw heeft de functie industrie en bedrijvigheid, staat in relatie tot de bestaande industrie en bedrijvigheid en betreft geen bedrijfswoning;"},{"id":"e9","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-e586142a503bf3c9bab36661","quote":"4� in het geval het gebouw aangebouwd wordt aan een bestaand, vergund geacht of vergund gebouw, blijven de voorwaarden met betrekking tot brandcompartimentering van toepassing; zoniet bedraagt de afstand tussen het gebouw en andere gebouwen minstens vijf meter;"},{"id":"e10","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-e586142a503bf3c9bab36661","quote":"b) 100 vierkante meter per projectzone in andere gebieden dan de gebieden vermeld in punt a)]3;"},{"id":"e11","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-e586142a503bf3c9bab36661","quote":"b) ��n bouwlaag en tien meter in overige gebieden;\n8� de bereikbaarheid voor hulpdienstvoertuigen met inbegrip van brandweerwagens mag niet verminderd worden;\n9� de brandbelasting van het gebouw bedraagt minder dan 350 MJ/m2;"},{"id":"e12","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-8480e827bb4a07e1d8e9a372","quote":"1� ze zijn gelegen in een industriegebied in de ruime zin;\n2� ze liggen niet voor de rooilijn;"},{"id":"e13","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-8480e827bb4a07e1d8e9a372","quote":"4� ze gaan niet gepaard met een ontbossing;\n5� ze zijn niet strijdig met stedenbouwkundige voorschriften.]1\n[2 \"6� het hemelwater dat op de constructies valt, [3 wordt niet afgevoerd van het eigen terrein]3.]2"},{"id":"e14","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-f9d51ed3810aca06b209473a","quote":"1� de verhardingen staan in functie van de bestaande industrie en bedrijvigheid;"},{"id":"e15","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-f9d51ed3810aca06b209473a","quote":"b) dertig meter van een hoofdzakelijk vergund of vergund geacht gebouw in overige gebieden;"},{"id":"e16","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-e586142a503bf3c9bab36661","quote":"2� voor de plaats waar het gebouw wordt opgericht bestaat een bijzonder plan van aanleg of ruimtelijk uitvoeringsplan;"},{"id":"e17","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-e586142a503bf3c9bab36661","quote":"b) dertig meter van een hoofdzakelijk vergund of vergund geacht gebouw in overige gebieden;"},{"id":"e18","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-e586142a503bf3c9bab36661","quote":"5� [3 de grondoppervlakte van de van vergunning vrijgestelde gebouwen is beperkt tot maximaal 100% van de al vergunde grondoppervlakte van de gebouwen en is niet groter dan:"},{"id":"e19","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-e586142a503bf3c9bab36661","quote":"6� het gebouw ligt op minstens:\na) dertig meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;\nb) vijf meter van alle perceelsgrenzen;"},{"id":"e20","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-8480e827bb4a07e1d8e9a372","quote":"3� ze liggen niet in een zone uit het netwerk voor ecologische infrastructuur zoals aangeduid in een managementplan of soortenbeschermingsprogramma opgesteld ter uitvoering van de artikelen 50septies of 51 van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;"},{"id":"e21","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-236bb62c07b42eac8ea5d508","quote":"a) dertig meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;\nb) vijf meter van alle perceelsgrenzen;\n7° de bereikbaarheid voor hulpdienstvoertuigen met inbegrip van brandweerwagens mag niet verminderd worden;"}],"actor":{"text":"Company operating in an industrial area in the broad sense (for example a contractor's own yard or workshop) and the builder it hires.","evidenceIds":["e1","e9","e13"]},"action":{"text":"May place constructions, lay pavements or erect small industrial buildings without an environmental permit for urban-development acts, within the limits.","evidenceIds":["e1","e6","e9"]},"conditions":[{"text":"Constructions: not buildings or pavements, serving the existing industry, within 30 m of the mainly permitted or deemed-permitted building, at least 30 m from residential areas in the broad sense and from spatially vulnerable areas other than park areas and 5 m from all plot boundaries, emergency access not reduced.","evidenceIds":["e1","e2","e4","e21"]},{"text":"Pavements: serving the existing industry, a special plan of aanleg or spatial implementation plan exists for the place, within 30 m of a mainly permitted or deemed-permitted building, at least 10 m from residential and spatially vulnerable areas (other than park areas) and 3 m from all plot boundaries.","evidenceIds":["e5","e7","e14","e15"]},{"text":"Buildings: function industry and business related to the existing activity, not an operator's dwelling; a special plan of aanleg or spatial implementation plan exists for the place; within 30 m of a mainly permitted or deemed-permitted building; at least 30 m from residential and spatially vulnerable areas (other than park areas) and 5 m from all plot boundaries; ground area (grondoppervlakte) at most 100 % of the already permitted ground area of the buildings; fire compartmentation rules stay applicable when attached, otherwise at least 5 m from other buildings; emergency access not reduced.","evidenceIds":["e8","e9","e11","e16","e17","e18","e19"]},{"text":"All: in an industrial area in the broad sense, not in front of the building line, not in a zone of the ecological infrastructure network designated in a management plan or species protection programme, without deforestation, not contrary to planning rules, rainwater not drained off the property (art. 4.4).","evidenceIds":["e12","e13","e20"]}],"quantities":[{"text":"Outside port areas: constructions at most 10 m high and 200 m² per project zone; pavements a ground area of at most 100 % of the already permitted ground area of the paving and 200 m² per project zone; buildings one storey and at most 10 m, at most 100 m² per project zone, fire load below 350 MJ/m².","evidenceIds":["e3","e4","e6","e7","e10","e11"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates and the extraction replaces the degree sign and accented letters with a replacement character. Whether the quoted text is the one in force on 9 December 2026 was not verified.","Port-area values (delineated sea-port areas: 50 m radius, 20 m height, 300 or 500 m²) were read but are not detailed. 'Project zone' is defined in art. 1.1 (p-5e852954790032a399c3d2f7, outside this batch, read as context).","Whether a contractor's yard activities are classified installations needing an environmental permit for operation is a separate question not researched.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition on those articles.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","LR5 improvement 2026-12-23: two blind Opus initial reviews (claude-w25-rev-a and -b, package lp-ca91c0268c28903f02d8033c) found this record a duplicate of the ACTIVE atomic records lk-c17b50d2-b4b1-440b-9288-16437ee1fc81 (art. 4.1), lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6 (art. 4.2) and lk-31630df3-35b1-4391-8b50-b49eca2651cb (art. 4.3), which state the same exemptions with art. 4.4 and also the delimited seaport values; use those records. It was not marked MERGED because the surviving records lie outside this improvement package and would need MERGED_FROM back-edges; the merge is left to a session that may edit them. Corrected here against the archived text: the 100 % limits of arts. 4.2, 4°, and 4.3, 5°, concern ground area (grondoppervlakte), not floor area, and the 30 m and 10 m setbacks of arts. 4.1, 6°, a), and 4.2, 5°, a), apply to residential areas and to spatially vulnerable areas other than park areas.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-a94fcee1-aacf-48ce-923f-0cdfc153dff8

- inputSha256: `2d28cd0e159551293bf47df6e9766e422b17b47b521ebc24b12a3d3c7a6aa68e`
- dependencyDigests: `{"lk-336df6da-d3b8-490f-9396-6f829a7cb066": "e96045590ac622df75f7f9048c5c9c2802ca99075378bb9f36991830ba7b5d7e"}`
- passages: flemish-vlarem-ii-1995/p-2c9047916b07c128dbfefba0 (context), flemish-vlarem-ii-1995/p-0ab6e9ae32706fd01536c7e4 (cited), flemish-vlarem-ii-1995/p-d6bd304a5dc71b13e1501ae1 (context), flemish-vlarem-ii-1995/p-eb3537e571214dd8a41c2adb (cited), flemish-vlarem-ii-1995/p-d1f185c01fc22afd4de66555 (context), flemish-industrial-emissions-decree-2026-10-01/p-57dc7480cc266a05956efa14 (context), flemish-industrial-emissions-decree-2026-10-01/p-dcd1062d42c0ce1370720f92 (cited), flemish-industrial-emissions-decree-2026-10-01/p-49d53191dccdae7fa7027151 (context), flemish-industrial-emissions-decree-2026-10-01/p-95dd417bfc112566aac2abbb (context), flemish-industrial-emissions-decree-2026-10-01/p-0b38ace441c1329b577b77a9 (cited), flemish-industrial-emissions-decree-2026-10-01/p-4570b75ce20a367b3bf6f4f7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a94fcee1-aacf-48ce-923f-0cdfc153dff8","kind":"deadline","title":"VLAREM II art. 4.1.8.1, § 2 (version from 3 November 2026): once a classified installation or activity exceeds, for at least one parameter, a threshold of the annex to the decree of 2 April 2004 under § 1, second subparagraph, 2°, section 4.1.8 on the annual environmental report keeps applying for the three following years, unless the reduction of the emissions below the thresholds results from a permanent remediation measure; the operator must be able to prove this to the supervising authority, which can shorten the period to two years at most","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ab6e9ae32706fd01536c7e4","versionStart":"2026-11-03","quote":"ART. 4.1.8.1. (vanaf 2026-11-03)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-eb3537e571214dd8a41c2adb","versionStart":"2026-11-03","quote":"§ 2. Als een ingedeelde inrichting of activiteit overeenkomstig §1, tweede lid, 2°, de drempelwaarde van de bijlage bij het besluit van de Vlaamse regering van 2 april 2004 tot invoering van het integrale milieujaarverslag voor ten minste één parameter overschrijdt, blijven de bepalingen van deze afdeling gedurende de drie daaropvolgende jaren van toepassing, tenzij de verlaging van de emissies beneden de drempelwaarden wordt bewerkstelligd door een permanente saneringsmaatregel. De exploitant moet daarvan het bewijs kunnen leveren aan de toezicht­houdende overheid die de termijn maximaal kan ver­korten tot 2 jaar."},{"id":"e3","sourceId":"flemish-industrial-emissions-decree-2026-10-01","passageId":"p-dcd1062d42c0ce1370720f92","quote":"7° in paragraaf 2 wordt de zin \"Indien, overeenkomstig § 1, 2° de drempelwaarde voor ten minste één parameter overschreden is"},{"id":"e4","sourceId":"flemish-industrial-emissions-decree-2026-10-01","passageId":"p-0b38ace441c1329b577b77a9","quote":"Art. 76. De volgende regelgevende teksten treden in werking op 3 november 2026:"},{"id":"e5","sourceId":"flemish-industrial-emissions-decree-2026-10-01","passageId":"p-0b38ace441c1329b577b77a9","quote":"2° dit besluit, met uitzondering van artikel 51 tot en met 56, 58 tot en met 60 en 64."}],"actor":{"text":"The operator of a classified installation or activity that exceeded an emission threshold under art. 4.1.8.1, § 1, second subparagraph, 2°.","evidenceIds":["e2"]},"action":{"text":"Remains subject to section 4.1.8 (annual environmental report) during the three following years ('gedurende de drie daaropvolgende jaren').","evidenceIds":["e2"]},"conditions":[{"text":"Triggered by an exceedance, for at least one parameter, of a threshold of the annex to the decree of 2 April 2004 under § 1, second subparagraph, 2°.","evidenceIds":["e2"]}],"exceptions":[{"text":"The continuation does not apply if the reduction of the emissions below the thresholds results from a permanent remediation measure; the operator must be able to prove this to the supervising authority.","evidenceIds":["e2"]},{"text":"The supervising authority can shorten the three-year period, but to no less than two years ('maximaal verkorten tot 2 jaar').","evidenceIds":["e2"]}],"timing":[{"text":"The three following years.","evidenceIds":["e2"]},{"text":"Article version from 3 November 2026.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 4.1.8.1 and 4.1.8.2 are shown in the version 'vanaf 2026-11-03'. The later archived consolidation of versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists both articles as (03/11/2026 - ...) in its table of contents, with no later or future version. The amending decree of 1 October 2026 and the scope of § 1, 1° and 4° and the yearly filing are stated in lk-481aff2f-35b0-4baa-b000-c1a54146f908. Amendments after 13 December 2026 and the authentic Belgian Official Gazette text were not verified.","The emission thresholds themselves are in the overview table of annex I to the Flemish government decree of 2 April 2004 introducing the integrated annual environmental report, which is not archived and was not read; they stay unknown here.","The text does not say from when the three following years are counted (calendar year or reporting year); that stays unknown. The scope rule of § 1, second subparagraph, 2° is stated in lk-336df6da-d3b8-490f-9396-6f829a7cb066.","LR5 improvement 2026-12-24: split from the compound record lk-5bbd26c3-92f3-4550-9ac8-b03529ae2c92, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-0578d454f81f696a39e38664) found joined four rules with different triggers (art. 4.1.8.1 § 1, second subparagraph, 2°; § 2; § 5, 3°; and art. 4.1.8.2 § 2, already stated in lk-481aff2f-35b0-4baa-b000-c1a54146f908); this record states the three-year continuation of § 2 with its permanent-remediation exception and the authority's power to shorten it to two years. Quotations re-checked against the archived Codex text.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5bbd26c3-92f3-4550-9ac8-b03529ae2c92","evidenceIds":["e2"],"note":"Atomic successor: the three-year continuation of art. 4.1.8.1, § 2."},{"type":"DEPENDS_ON","target":"lk-336df6da-d3b8-490f-9396-6f829a7cb066","evidenceIds":["e2"],"note":"§ 2 applies to an installation that exceeds a threshold 'overeenkomstig §1, tweede lid, 2°', the scope rule stated in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e3","e4","e5"],"note":"Art. 4.1.8.1, § 2 VLAREM II, version from 3 November 2026. Art. 13, 7° of the Flemish decree of 1 October 2026 replaced its first sentence; art. 76 sets the start. The earlier sentence had the same three-year rule but applied it to the installation and the environmental-technical unit concerned."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-b3170017-b064-48d7-94f1-e17330faafda

- inputSha256: `3cf322cccec0b5366e567327e8e73bfc43316ebad6b0345291f007e45883e9e6`
- dependencyDigests: `{}`
- passages: flemish-rainwater-decree-2023/p-0b10f6680b331fa6ea4ad361 (context), flemish-rainwater-decree-2023/p-4dc82e955b7e7db11736821e (cited), flemish-rainwater-decree-2023/p-8faf2910091eda98ca68b45c (cited), flemish-rainwater-decree-2023/p-2b787a53633803d64dc26bf8 (context), flemish-rainwater-decree-2023/p-ed6c05103523fcca6b93f65d (cited), flemish-rainwater-decree-2023/p-857b0d04ecf6d4978f69fcaa (context), flemish-permit-free-acts-decree-2010-07-16/p-413f6dff82de3eb96e2d2524 (context), flemish-permit-free-acts-decree-2010-07-16/p-db62df27f549c3d1595f9a97 (cited), flemish-permit-free-acts-decree-2010-07-16/p-198352833445d4dccfdc8429 (cited), flemish-permit-free-acts-decree-2010-07-16/p-2c42d51a7592efffe0efb834 (context), flemish-permit-free-acts-decree-2010-07-16/p-38265b790236627d547b1344 (cited), flemish-permit-free-acts-decree-2010-07-16/p-965aafa027f24637f6687283 (cited), flemish-permit-free-acts-decree-2010-07-16/p-c05ab76186f3e24bedc530ce (context), flemish-permit-free-acts-decree-2010-07-16/p-9ea61b9b53b4a54371e22903 (context), flemish-permit-free-acts-decree-2010-07-16/p-b9395120f0315534306b1017 (cited), flemish-permit-free-acts-decree-2010-07-16/p-a6594a863b1e57cb3f7822bc (context), flemish-permit-free-acts-decree-2010-07-16/p-efbc60f7dbbe2ee54ad7eb1a (cited), flemish-permit-free-acts-decree-2010-07-16/p-3709dc3476f70a80f8c7b245 (context), flemish-rainwater-decree-2023/p-4d314f3b8558fb42708b064a (context), flemish-rainwater-decree-2023/p-79831a29e6baba146fb84b03 (cited), flemish-rainwater-decree-2023/p-d136b0b9ac76a72317a40337 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b3170017-b064-48d7-94f1-e17330faafda","kind":"amendment","title":"Flemish rainwater regulation 2023 arts. 13, 14 and 16 (historical wording, applicable from 2 October 2023 until it was replaced from 24 August 2024): they amended the Flemish government decree of 16 July 2010 on works exempt from an environmental permit so that strictly necessary accesses and driveways to buildings (art. 2.1, 9°; art. 3.1, 8°) and to agricultural buildings (art. 5.2, 3°) were exempt only if the rainwater falling on them infiltrated naturally into the soil on the own property, and the exemption did not cover vaulting over or piping ditches; art. 2.1, 8° and 11° gained the same natural-infiltration condition. The Justel consolidation of the exemption decree shows these points replaced from 24 August 2024 by the decree of 7 June 2024 (arts. 3, 5 and 10): the rainwater must not be drained off the own land, accesses and driveways under art. 2.1, 9° and art. 3.1, 8° are those in the front garden, and the exclusion covers ditches and watercourses except vaulting or piping a road ditch ('baangracht')","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-rainwater-decree-2023","passageId":"p-4dc82e955b7e7db11736821e","quote":"1° aan punt 8° wordt de volgende zinsnede toegevoegd:\n“en voor zover het hemelwater dat op de niet-overdekte constructies valt, op natuurlijke wijze op het eigen goed in de bodem infiltreert”;"},{"id":"e2","sourceId":"flemish-rainwater-decree-2023","passageId":"p-4dc82e955b7e7db11736821e","quote":"“9° de strikt noodzakelijke toegangen tot en opritten naar het gebouw of de gebouwen, voor zover het hemelwater dat erop valt, op natuurlijke wijze op het eigen goed in de bodem infiltreert. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten;”;"},{"id":"e3","sourceId":"flemish-rainwater-decree-2023","passageId":"p-4dc82e955b7e7db11736821e","quote":"“Het hemelwater dat op de bijgebouwen valt, infiltreert op natuurlijke wijze op het eigen goed in de bodem;”."},{"id":"e4","sourceId":"flemish-rainwater-decree-2023","passageId":"p-8faf2910091eda98ca68b45c","quote":"In artikel 3.1 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2014, 15 juli 2016 en 7 mei 2021, wordt het punt 8° vervangen door wat volgt:"},{"id":"e5","sourceId":"flemish-rainwater-decree-2023","passageId":"p-ed6c05103523fcca6b93f65d","quote":"“3° de strikt noodzakelijke toegangen tot en opritten naar de agrarische bedrijfsgebouwen, inclusief de bedrijfswoning, voor zover het hemelwater dat erop valt, op natuurlijke wijze op het eigen goed in de bodem infiltreert. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten;”."},{"id":"e6","sourceId":"flemish-rainwater-decree-2023","passageId":"p-4dc82e955b7e7db11736821e","quote":"In artikel 2.1 van het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van stedenbouwkundige handelingen waarvoor geen omgevingsvergunning nodig is"},{"id":"e7","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"de plaatsing in de voortuin van de strikt noodzakelijke toegang tot en oprit naar het gebouw, voor zover het hemelwater dat erop valt, niet wordt afgevoerd van het eigen terrein. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten en waterlopen, behalve de overwelving of inbuizing van een baangracht"},{"id":"e8","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-198352833445d4dccfdc8429","quote":"(6)<BVR 2024-06-07/26, art. 3, 021; Inwerkingtreding : 24-08-2024>"},{"id":"e9","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-38265b790236627d547b1344","quote":"de plaatsing in de voortuin van de strikt noodzakelijke toegang tot en oprit naar het gebouw, voor zover het hemelwater dat erop valt, niet wordt afgevoerd van het eigen terrein. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten en waterlopen, behalve de overwelving of inbuizing van een baangracht"},{"id":"e10","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-965aafa027f24637f6687283","quote":"(5)<BVR 2024-06-07/26, art. 5, 021; Inwerkingtreding : 24-08-2024>"},{"id":"e11","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-b9395120f0315534306b1017","quote":"de strikt noodzakelijke toegang tot en oprit naar de agrarische bedrijfsgebouwen, inclusief de bedrijfswoning, voor zover het hemelwater dat erop valt, niet wordt afgevoerd van het eigen terrein. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten en waterlopen, behalve de overwelving of inbuizing van een baangracht"},{"id":"e12","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-efbc60f7dbbe2ee54ad7eb1a","quote":"(7)<BVR 2024-06-07/26, art. 10, 021; Inwerkingtreding : 24-08-2024>"},{"id":"e13","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-198352833445d4dccfdc8429","quote":"(5)<BVR 2023-02-10/14, art. 13, 019; Inwerkingtreding : 02-10-2023>"},{"id":"e14","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"[6 wordt niet afgevoerd van het eigen terrein]6"},{"id":"e15","sourceId":"flemish-rainwater-decree-2023","passageId":"p-79831a29e6baba146fb84b03","quote":"Dit besluit treedt in werking op 2 oktober 2023."}],"actor":{"text":"Owners and contractors who laid driveways, accesses, uncovered constructions or outbuildings as permit-exempt works in Flanders between 2 October 2023 and 23 August 2024.","evidenceIds":["e6"]},"action":{"text":"Could rely on the permit exemption for these works only if the rainwater falling on them infiltrated naturally on the own property (wording in force from 2 October 2023 until 23 August 2024).","evidenceIds":["e1","e2","e3","e5"]},"conditions":[{"text":"Under the 2023 wording: natural infiltration of rainwater on the own property for uncovered constructions (art. 2.1, 8°), accesses and driveways (art. 2.1, 9°; art. 3.1, 8°; art. 5.2, 3°) and outbuildings (art. 2.1, 11°).","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"From 24 August 2024 the Justel consolidation shows art. 2.1, 8°, 9° and 11°, art. 3.1, 8° and art. 5.2, 3° with the condition that the rainwater is not drained off the own land ('niet wordt afgevoerd van het eigen terrein'), inserted by the decree of 7 June 2024 (BVR 2024-06-07/26, arts. 3, 5 and 10); art. 2.1, 9° and art. 3.1, 8° now concern the access and driveway in the front garden.","evidenceIds":["e7","e8","e9","e10","e11","e12","e14"]}],"exceptions":[{"text":"Under the 2023 wording, vaulting over or piping ditches was not covered by the exemption for accesses and driveways; from 24 August 2024 the exclusion covers ditches and watercourses, except vaulting or piping a road ditch ('baangracht').","evidenceIds":["e2","e5","e7","e9","e11"]}],"timing":[{"text":"The amended wording applied from 2 October 2023 and was replaced from 24 August 2024 (Justel amendment notes for art. 2.1: BVR 2023-02-10/14 in force 2 October 2023; BVR 2024-06-07/26 in force 24 August 2024; the notes for arts. 3.1 and 5.2 give the same 2024 date).","evidenceIds":["e13","e8","e10","e12"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish government decree of 10 February 2023 (Hemelwaterverordening 2023), recorded as the consolidation applicable on 7 December 2026 (SHA-256 c9b2685c…); the article is marked '02/10/2023 - ...'. Later amendments were not checked. Art. 19 required provincial and municipal planning regulations to be brought into line within 24 months; whether a local regulation adds rules for a given site was not checked.","These are amending articles. The consolidated exemption decree is archived (flemish-permit-free-acts-decree-2010-07-16, Justel, text updates to 26 November 2026) and was read for arts. 2.1, 3.1 and 5.2 and their amendment notes; the decree of 7 June 2024 itself is not archived and the Gazette was not read. The current wording is recorded in lk-44311a43-16ed-4519-bd6e-ccdd6460d09f (art. 2.1, 5° to 11°) and lk-fb7f3634-2929-4dc1-a733-20ca35877d34 (art. 3.1); later changes by BVR 2026-02-06/03 and BVR 2026-07-10/20 are not described here. Art. 3.1 concerns buildings other than dwellings and art. 5.2 agricultural areas according to the regulation's headings. Arts. 15, 17 and 18 of the regulation make similar changes and were read as context only.","Whether a planned driveway or paving is permit-exempt is decided by the company and its client on the full exemption decree; Flie could at most show this condition as a reminder.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-10-02","evidenceIds":["e15","e13"],"note":"Art. 22 of the regulation; the amendment note in the exemption decree gives the same date."},"applicationUntil":{"status":"KNOWN","value":"2024-08-24","evidenceIds":["e8","e10","e12"],"note":"Exclusive. The decree of 7 June 2024 replaced the wording of arts. 2.1, 3.1 and 5.2 of the exemption decree from 24 August 2024. The current wording is in lk-44311a43-16ed-4519-bd6e-ccdd6460d09f and lk-fb7f3634-2929-4dc1-a733-20ca35877d34."},"verifiedOn":"2026-12-24"}}
```

## lk-ce1a3fe0-ac98-414a-abb3-9a49f2d7da90

- inputSha256: `ef47aa74fcc40ff427c3507bb93ae62cc0189ca6f21f13d68c3620f7b70125cc`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-d9a609972057f6d38647bd17 (context), flemish-permit-free-acts-decree-2010-07-16/p-768bbeec3c015f9fc1e3feaf (cited), flemish-permit-free-acts-decree-2010-07-16/p-d8980cd901f08830c10c119d (cited), flemish-permit-free-acts-decree-2010-07-16/p-5b36c2d9b6f1ccd35642071a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ce1a3fe0-ac98-414a-abb3-9a49f2d7da90","kind":"exception","title":"Permit-free acts decree art. 10, 14° (Justel text updated to 26 November 2026): on public domain, or land that will belong to it after the works, no environmental permit for urban-development acts is needed to place weirs and other measures slowing the run-off of water in non-navigable watercourses and ditches, on behalf of or after approval or authorisation of the watercourse manager; this item applies from 1 January 2025","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-768bbeec3c015f9fc1e3feaf","quote":"is niet nodig voor de uitvoering van de volgende handelingen op openbaar domein of op een terrein dat na de handelingen tot het openbaar domein zal behoren :"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-768bbeec3c015f9fc1e3feaf","quote":"14° de plaatsing van stuwen en andere maatregelen die de snelheid van het afstromende water remmen in onbevaarbare waterlopen en grachten in opdracht van of na goedkeuring of machtiging van de waterloopbeheerder]5"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-d8980cd901f08830c10c119d","quote":"(5)<BVR 2024-06-07/26, art. 17, 021; Inwerkingtreding : 01-01-2025>"}],"actor":{"text":"The watercourse manager, or contractors working on its behalf or with its approval or authorisation.","evidenceIds":["e2"]},"action":{"text":"May carry out the works of this item on public domain or on land that will belong to the public domain after the works without an environmental permit for urban-development acts, within the conditions.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The works take place on public domain or on land that will belong to the public domain after the works.","evidenceIds":["e1"]},{"text":"Only in non-navigable watercourses and ditches, and only on behalf of or after approval or authorisation of the watercourse manager.","evidenceIds":["e2"]}],"timing":[{"text":"According to the Justel footnotes, item 14° dates from the amendment marked (5), in force on 1 January 2025.","evidenceIds":["e2","e3"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates. The archived Codex Vlaanderen consolidation lists the version of art. 10 from 1 March 2026 with no end date and no future article version; whether the quoted text is the one in force on 23 December 2026 was not otherwise verified.","Works on public domain also need the road manager's permission and coordination (for example GIPOD and municipal road-works rules), which this exemption does not replace; not researched here.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition lk-37e9d586-bb62-4535-84c5-998610ba3c5e.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","LR5 improvement 2026-12-23: split from the compound record lk-e13cab2c-e8ed-4448-8753-ad2bcf503c93, which a blind Opus final review (claude-w25-rev-a, package lp-073f2869fc68b86ade3d5ddd) found joined eleven exemptions of art. 10 (items 1° to 6°, 8° and 13° to 16°) with distinct triggers and separately amended wording; the other blind Opus final review (claude-w25-rev-b) accepted the grouping. The protocol gives a distinct trigger or independently amendable consequence its own record. This record states art. 10, 14° (weirs and run-off measures in non-navigable watercourses and ditches). Quotations re-checked against the archived Justel text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e3"],"note":"Start of Art. 10, 14° of the Flemish Government Decree of 16 July 2010 on acts that need no permit, added by the Decree of 7 June 2024."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-e13cab2c-e8ed-4448-8753-ad2bcf503c93","evidenceIds":["e2"],"note":"Atomic successor: art. 10, 14° (weirs and run-off measures in non-navigable watercourses and ditches)."}]}
```

## lk-df67ce7d-eac6-461a-9697-91d6b18f9795

- inputSha256: `8c8dc9ce6240bc9f564397823eb7a52f8cf88c36f51bb9d972ee284390458d5a`
- dependencyDigests: `{"lk-b35272e3-2f28-42e6-9992-e1d41796d4b3": "b49e9e9c448caddf18d21300aff655c5d09aab78fb787ce4c6b3fb0d6afdef6b"}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-34fc72a794ef32b0eb20e226 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7f3ee4ef34cf42ca67fcc971 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4cb2de3a3e14936a67e2471e (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-a2544eca13cd09b72fab724f (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-3f4ff264ea5735b07ab2361b (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-5997df877459836bd079ce46 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-ae9918abe3a303bb68aa618a (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-b3f67cdee910d8691a07e614 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-39779a8500c38b2897914121 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-2d464084862f2c296fc92d1b (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-eca84831ece0a920659eb2c4 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-57adbe842b691d31d3ebb11a (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-9b814a6366796b4627e7fb4f (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-03288790f59fac47d915894f (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-85cf009726543395cffa4a18 (context), flemish-dabm-decree-1995/p-e928c9f19b3a897496966bce (context), flemish-dabm-decree-1995/p-77dfa1b9752c21bcd7357a64 (cited), flemish-dabm-decree-1995/p-e4a4d481b0eb47d8cf9f8d15 (context), flemish-vlarema-2012/p-9ec27ceacc4eca7906cf81db (context), flemish-vlarema-2012/p-a421dd7555c5f6906a0893a4 (cited), flemish-vlarema-2012/p-d484c3453186cdc2e6187c85 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-df67ce7d-eac6-461a-9697-91d6b18f9795","kind":"obligation","title":"Omgevingshandhavingsbesluit annex 1, art. 24 (versions from 1 April and 23 July 2026): it is an administrative infringement for a registered collector, waste dealer or broker (VLAREMA subsection 6.1.3) not to communicate every change in its registered data electronically to OVAM (VLAREMA art. 6.1.3.4, first paragraph, first sentence)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7f3ee4ef34cf42ca67fcc971","versionStart":"2026-07-23","quote":"ART 24. (vanaf 2026-07-23)"},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7f3ee4ef34cf42ca67fcc971","versionStart":"2026-07-23","quote":"Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, wordt beschouwd als een inbreuk:"},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-3f4ff264ea5735b07ab2361b","versionStart":"2026-07-23","quote":"6.1.3.4, eerste lid, eerste zin | Elke wijziging in de geregistreerde gegevens wordt elektronisch aan de OVAM meegedeeld."},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-b3f67cdee910d8691a07e614","versionStart":"2026-04-01","quote":"Art. 24. Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, wordt beschouwd als een inbreuk:"},{"id":"e5","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-eca84831ece0a920659eb2c4","versionStart":"2026-04-01","quote":"6.1.3.4, eerste lid, eerste zin | Elke wijziging in de geregistreerde gegevens wordt elektronisch aan de OVAM meegedeeld."},{"id":"e6","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-03288790f59fac47d915894f","versionStart":"2026-04-01","quote":"De lijst van inbreuken in het kader van milieuhandhaving, vermeld in artikel 16.6.6, §1, van het decreet van 5 april 1995, is opgenomen in bijlage 1, die bij dit besluit is gevoegd."},{"id":"e7","sourceId":"flemish-dabm-decree-1995","passageId":"p-77dfa1b9752c21bcd7357a64","versionStart":"2026-04-01","quote":"§2. De inbreuken, vermeld in paragraaf 1, eerste lid, worden gesanctioneerd met een bestuurlijke geldboete van 50 euro tot 400.000 euro."},{"id":"e8","sourceId":"flemish-vlarema-2012","passageId":"p-a421dd7555c5f6906a0893a4","versionId":"1333905","versionStart":"2018-03-05","quote":"Daarvoor maakt de geregistreerde inzamelaar, afvalstoffenhandelaar of -makelaar gebruik van het webloket registraties van de OVAM."}],"actor":{"text":"Registered collectors, waste dealers or brokers (VLAREMA subsection 6.1.3).","evidenceIds":["e8"]},"action":{"text":"Failing to communicate every change in the registered data electronically to OVAM, as required by VLAREMA art. 6.1.3.4, first paragraph, first sentence, is listed as an administrative infringement.","evidenceIds":["e2","e3","e6","e7"]},"conditions":[{"text":"The actor holds a registration under VLAREMA subsection 6.1.3 and its registered data change.","evidenceIds":["e3","e8"]}],"timing":[{"text":"The row has the same wording in the annex 1, art. 24 version from 1 April 2026 and in the version from 23 July 2026.","evidenceIds":["e1","e3","e4","e5"]}],"quantities":[{"text":"Listed infringements are sanctioned with an administrative fine of EUR 50 to 400,000 (DABM art. 16.6.6, § 2).","evidenceIds":["e6","e7"]}],"limitations":["Covers only the annex 1, art. 24 row for VLAREMA art. 6.1.3.4, first paragraph, first sentence. VLAREMA subsection 6.1.3 is headed 'Registratie van inzamelaars, afvalstoffenhandelaars of -makelaars' (Codex table of contents of flemish-vlarema-2012); art. 6.1.3.4 (version from 5 March 2018) also requires the registered collector, waste dealer or broker to use OVAM's web portal for registrations, which is not part of the listed row. Only the first sentence of the first paragraph is listed. Whether a construction company must register under subsection 6.1.3 was not checked. Art. 6.1.3.4 is not mentioned in the VLAREMA amending decree of 5 June 2026. Data on simple request is in lk-2bc9e849-2d4b-4925-ba68-f8aaf4a91d4c; the annual report in lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56.","Annex 1 lists provisions whose breach 'wordt beschouwd als een inbreuk' (an administrative infringement under DABM art. 16.6.6, with Omgevingshandhavingsbesluit art. 5); DABM art. 16.6.6, § 2 sets the administrative fine range of EUR 50 to 400,000 (record lk-b35272e3-2f28-42e6-9992-e1d41796d4b3). The annex sets no amount per row. A provision that is not on the list is not thereby lawful or unpunished: other breaches of environmental rules can be offences (misdrijven) under DABM title XVI, which were not researched here.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). Annex 1, art. 24 is archived in a version from 1 April 2026 (inside 'BIJLAGE 1 (vanaf 2026-04-01)') and in a version headed 'ART 24. (vanaf 2026-07-23)'; the cited row has the same wording in both. The later annex versions in the archive (from 3 November and 11 December 2026) do not contain art. 24. The authentic Gazette text, corrections and amendments after the archive date were not verified.","LR5 improvement 2026-12-25: created as an atomic successor of lk-0b6b381a-d7d0-4f1b-99f1-1fb2aabe2be9 after the blind Opus initial review claude-w25-rev-b found that record compound (two separately listed annex 1, art. 24 rows for two registered actor groups); claude-w25-rev-a recorded the same point as a minor remark. The twin row for the other actor group is in lk-2816c764-e991-4b19-9c28-7472beeb9dcf.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-0b6b381a-d7d0-4f1b-99f1-1fb2aabe2be9","evidenceIds":["e3","e5"],"note":"Atomic successor: the annex 1, art. 24 row for VLAREMA art. 6.1.3.4 (registered collectors, waste dealers or brokers)."},{"type":"DEPENDS_ON","target":"lk-b35272e3-2f28-42e6-9992-e1d41796d4b3","evidenceIds":["e6","e7"],"note":"Infringement regime and fine range of DABM art. 16.6.6, §§ 1-2 (EUR 50 to 400,000) with Omgevingshandhavingsbesluit art. 5, recorded in that record."}]}
```

## lk-f5f2c746-fa6a-48d0-97b0-02ea5da6f597

- inputSha256: `00aeb6beb337e94d82fe2a7e30ffd481f853569f2c902c7eff0533c14e0cbbf1`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-2f2263cf8b0863d7091434ac (context), flemish-vlarema-2012/p-887ef9ee5f3af76f8174bb5e (cited), flemish-vlarema-2012/p-5ce9bb5596f7135d25bb54a3 (context), flemish-vlarema-2012/p-0974d73ba79a90f7f55ed581 (context), flemish-vlarema-2012/p-086a1962ebaf67669092cecd (cited), flemish-vlarema-2012/p-976cba86a900beab8310240b (cited), flemish-vlarema-2012/p-58e91ad5c575d1fc24e59769 (context), flemish-vlarema-2012/p-1bcebd656296a752d99ffe6a (cited), flemish-vlarema-2012/p-fcf6ceb645f934537805c78a (context), flemish-vlarema-2012/p-2a7154da6bcfd9ef254918fd (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f5f2c746-fa6a-48d0-97b0-02ea5da6f597","kind":"obligation","title":"VLAREMA arts. 7.3.1.1 and 7.3.1.2 §§ 2-3 with art. 7.2.1.1 (versions from 2012 and 2024): each year OVAM selects, on statistical criteria, producers of business waste and of raw materials who must report; the report covers all business waste except municipally collected household-like waste and gives annual totals from the register of produced waste per operating site and per kind, composition, processing method, collector and processor; the producer of business waste keeps that register and updates it at least monthly","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-887ef9ee5f3af76f8174bb5e","versionId":"1191504","versionStart":"2012-06-01","quote":"De OVAM maakt jaarlijks op basis van statistische criteria een selectie van afvalstoffenproducenten van bedrijfsafvalstoffen en van grondstoffenproducenten om gegevens te verzamelen over de productie van bedrijfsafvalstoffen en grondstoffen."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-887ef9ee5f3af76f8174bb5e","versionId":"1191504","versionStart":"2012-06-01","quote":"De OVAM publiceert de lijst van de selectie, vermeld in het eerste lid, op haar website uiterlijk op 31 december van het jaar dat voorafgaat aan het jaar waarin de rapporteringsplicht van toepassing is."},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-086a1962ebaf67669092cecd","versionId":"1499509","versionStart":"2024-04-08","quote":"§2. De verslaggeving heeft betrekking op alle bedrijfsafvalstoffen, met uitzondering van de met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen die door of in opdracht van de gemeente zijn ingezameld of opgehaald."},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-086a1962ebaf67669092cecd","versionId":"1499509","versionStart":"2024-04-08","quote":"De verslaggeving bevat jaartotalen uit het register van geproduceerde afvalstoffen, vermeld in artikel 7.2.1.1. Voor bedrijfsafvalstoffen die in aard, samenstelling, verwerkingswijze, inzamelaar, afvalstoffenhandelaar of -makelaar of afvalstoffenverwerker verschillen, moeten per exploitatiezetel afzonderlijke totalen worden ingevuld."},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-1bcebd656296a752d99ffe6a","versionId":"1499502","versionStart":"2024-04-01","quote":"De afvalstoffenproducent van bedrijfsafvalstoffen die geen afvalstoffenverwerker is, houdt een register bij van de geproduceerde afvalstoffen. De afvalstoffenverwerker houdt een register bij van de afvalstoffen die de verwerker heeft afgevoerd. Die afvalstoffenregisters bevatten de volgende gegevens:"},{"id":"e6","sourceId":"flemish-vlarema-2012","passageId":"p-1bcebd656296a752d99ffe6a","versionId":"1499502","versionStart":"2024-04-01","quote":"Het register van geproduceerde afvalstoffen, vermeld in het eerste lid, wordt ten minste elke maand aangevuld met de meest recente gegevens. Het register van de afgevoerde afvalstoffen van afvalstoffenverwerker, vermeld in het eerste lid, wordt ten minste elke werkdag aangevuld met de meest recente gegevens."},{"id":"e7","sourceId":"flemish-vlarema-2012","passageId":"p-1bcebd656296a752d99ffe6a","versionId":"1499502","versionStart":"2024-04-01","quote":"Als register van geproduceerde afvalstoffen kan een verzameling van identificatieformulieren als vermeld in artikel 6.1.1.2, gebruikt worden, aangevuld met de gegevens, vermeld in het eerste lid, over de afvalbewegingen waarvoor overeenkomstig artikel 6.1.1.2 geen identificatieformulier vereist is of waarvoor de afvalstoffenproducent zelf regelingen treft."},{"id":"e8","sourceId":"flemish-vlarema-2012","passageId":"p-976cba86a900beab8310240b","versionId":"1499509","versionStart":"2024-04-08","quote":"§3. De verslaggeving heeft betrekking op alle geproduceerde grondstoffen.\nDe verslaggeving bevat de jaartotalen uit het uitgaande materialenregister, vermeld in artikel 7.2.2.2."}],"actor":{"text":"A producer of business waste selected by OVAM for reporting; every producer of business waste that is not a processor for the register.","evidenceIds":["e1","e5"]},"action":{"text":"If selected, reports annual totals of its business waste from its register of produced waste.","evidenceIds":["e1","e4"]},"conditions":[{"text":"OVAM publishes the selection list by 31 December of the year before the reporting year, with its statistical justification.","evidenceIds":["e2"]},{"text":"The report covers all business waste except household-like business waste collected by or for the municipality; separate totals per operating site for waste differing in nature, composition, processing, collector or processor.","evidenceIds":["e3","e4"]},{"text":"A collection of identification forms, completed with data on movements without a form, may serve as the register.","evidenceIds":["e7"]},{"text":"Producers of raw materials report annual totals from their outgoing materials register.","evidenceIds":["e8"]}],"timing":[{"text":"The register of produced waste is updated at least monthly.","evidenceIds":["e6"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 7.3.1.1 (p-887ef9ee5f3af76f8174bb5e, outside the batch, context) is shown in its version 'vanaf 2012-06-01', art. 7.3.1.2 from 8 April 2024 and art. 7.2.1.1 (p-1bcebd656296a752d99ffe6a, context) from 1 April 2024. The reporting deadline and channel (art. 7.3.1.2 § 1) were not in the batch and were not read.","The register content (date, transport mode, tonnes, EURAL code, description, processing method, R/D operation, collector and processor) is listed in art. 7.2.1.1 and was not restated in the claims.","For Flie: a waste section could sum tonnages per stream per year from the identification forms the office enters, as a draft for the company's own register; Flie does not file reports with OVAM.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56

- inputSha256: `1983d47a25656b49b32455562ec0d33994681455120422eab3a4a7453469f403`
- dependencyDigests: `{"lk-b35272e3-2f28-42e6-9992-e1d41796d4b3": "b49e9e9c448caddf18d21300aff655c5d09aab78fb787ce4c6b3fb0d6afdef6b", "lk-f5f2c746-fa6a-48d0-97b0-02ea5da6f597": "00aeb6beb337e94d82fe2a7e30ffd481f853569f2c902c7eff0533c14e0cbbf1"}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-34fc72a794ef32b0eb20e226 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7f3ee4ef34cf42ca67fcc971 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4cb2de3a3e14936a67e2471e (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-a2544eca13cd09b72fab724f (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-3f4ff264ea5735b07ab2361b (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-5997df877459836bd079ce46 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-ae9918abe3a303bb68aa618a (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-b3f67cdee910d8691a07e614 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-39779a8500c38b2897914121 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-2d464084862f2c296fc92d1b (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-eca84831ece0a920659eb2c4 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-57adbe842b691d31d3ebb11a (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-9b814a6366796b4627e7fb4f (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-03288790f59fac47d915894f (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-85cf009726543395cffa4a18 (context), flemish-dabm-decree-1995/p-e928c9f19b3a897496966bce (context), flemish-dabm-decree-1995/p-77dfa1b9752c21bcd7357a64 (cited), flemish-dabm-decree-1995/p-e4a4d481b0eb47d8cf9f8d15 (context), flemish-vlarema-2012/p-2f2263cf8b0863d7091434ac (context), flemish-vlarema-2012/p-887ef9ee5f3af76f8174bb5e (cited), flemish-vlarema-2012/p-5ce9bb5596f7135d25bb54a3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56","kind":"obligation","title":"Omgevingshandhavingsbesluit annex 1, art. 24 (versions from 1 April and 23 July 2026): it is an administrative infringement for a waste producer included in OVAM's annual selection (VLAREMA art. 7.3.1.1) not to report on the waste produced in the previous calendar year, or for a raw-material producer that does not operate a licensed waste-processing installation not to report on the raw materials produced in the previous calendar year (VLAREMA art. 7.3.1.2, § 1)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7f3ee4ef34cf42ca67fcc971","versionStart":"2026-07-23","quote":"ART 24. (vanaf 2026-07-23)"},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7f3ee4ef34cf42ca67fcc971","versionStart":"2026-07-23","quote":"Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, wordt beschouwd als een inbreuk:"},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-3f4ff264ea5735b07ab2361b","versionStart":"2026-07-23","quote":"7.3.1.2, § 1 | De afvalstoffenproducenten die zijn opgenomen in de selectie, vermeld in artikel 7.3.1.1, eerste lid, brengen verslag uit over de afvalstoffen die in het vorige kalenderjaar geproduceerd zijn. De grondstoffenproducenten die geen vergunde inrichting uitbaten voor de verwerking van afvalstoffen, brengen verslag uit over de grondstoffen die in het vorige kalenderjaar geproduceerd zijn."},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-b3f67cdee910d8691a07e614","versionStart":"2026-04-01","quote":"Art. 24. Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, wordt beschouwd als een inbreuk:"},{"id":"e5","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-eca84831ece0a920659eb2c4","versionStart":"2026-04-01","quote":"7.3.1.2, § 1 | De afvalstoffenproducenten die zijn opgenomen in de selectie, vermeld in artikel 7.3.1.1, eerste lid, brengen verslag uit over de afvalstoffen die in het vorige kalenderjaar geproduceerd zijn. De grondstoffenproducenten die geen vergunde inrichting uitbaten voor de verwerking van afvalstoffen, brengen verslag uit over de grondstoffen die in het vorige kalenderjaar geproduceerd zijn."},{"id":"e6","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-03288790f59fac47d915894f","versionStart":"2026-04-01","quote":"De lijst van inbreuken in het kader van milieuhandhaving, vermeld in artikel 16.6.6, §1, van het decreet van 5 april 1995, is opgenomen in bijlage 1, die bij dit besluit is gevoegd."},{"id":"e7","sourceId":"flemish-dabm-decree-1995","passageId":"p-77dfa1b9752c21bcd7357a64","versionStart":"2026-04-01","quote":"§2. De inbreuken, vermeld in paragraaf 1, eerste lid, worden gesanctioneerd met een bestuurlijke geldboete van 50 euro tot 400.000 euro."},{"id":"e8","sourceId":"flemish-vlarema-2012","passageId":"p-887ef9ee5f3af76f8174bb5e","versionId":"1191504","versionStart":"2012-06-01","quote":"De OVAM maakt jaarlijks op basis van statistische criteria een selectie van afvalstoffenproducenten van bedrijfsafvalstoffen en van grondstoffenproducenten om gegevens te verzamelen over de productie van bedrijfsafvalstoffen en grondstoffen."},{"id":"e9","sourceId":"flemish-vlarema-2012","passageId":"p-887ef9ee5f3af76f8174bb5e","versionId":"1191504","versionStart":"2012-06-01","quote":"De OVAM publiceert de lijst van de selectie, vermeld in het eerste lid, op haar website uiterlijk op 31 december van het jaar dat voorafgaat aan het jaar waarin de rapporteringsplicht van toepassing is."}],"actor":{"text":"Producers of business waste included in OVAM's selection under VLAREMA art. 7.3.1.1, first paragraph; raw-material producers that do not operate a licensed waste-processing installation.","evidenceIds":["e3","e8"]},"action":{"text":"Failing to report on the waste (or, for those raw-material producers, the raw materials) produced in the previous calendar year, as required by VLAREMA art. 7.3.1.2, § 1, is listed as an administrative infringement.","evidenceIds":["e2","e3","e5","e6"]},"conditions":[{"text":"For waste producers: inclusion in the selection that OVAM makes each year on statistical criteria and publishes on its website by 31 December of the year before the reporting year.","evidenceIds":["e3","e8","e9"]}],"timing":[{"text":"The report covers the previous calendar year.","evidenceIds":["e3"]},{"text":"The row has the same wording in the annex 1, art. 24 version from 1 April 2026 and in the version from 23 July 2026.","evidenceIds":["e1","e3","e4","e5"]}],"quantities":[{"text":"Listed infringements are sanctioned with an administrative fine of EUR 50 to 400,000 (DABM art. 16.6.6, § 2).","evidenceIds":["e6","e7"]}],"limitations":["Successor of lk-32b7c52c-c59e-4f59-8800-471756cac39b (split in LR5 improvement 2026-12-17): covers only the annex 1, art. 24 row for VLAREMA art. 7.3.1.2, § 1.. Data on simple request (art. 7.1.3) is in lk-2bc9e849-2d4b-4925-ba68-f8aaf4a91d4c; change notices of registered actors in lk-0b6b381a-d7d0-4f1b-99f1-1fb2aabe2be9.","The second sentence of the row (raw-material producers) does not itself refer to the selection; VLAREMA art. 7.3.1.1 says OVAM selects producers of business waste and of raw materials, so whether a raw-material producer outside the selection must report is not settled by the row and was not analysed. The reporting date and the content of the report (VLAREMA art. 7.3.1.2, §§ 2-3 and following articles) are not part of the listed row; see lk-f5f2c746-fa6a-48d0-97b0-02ea5da6f597. VLAREMA arts. 7.3.1.1 (version from 1 June 2012) and 7.3.1.2 (version from 8 April 2024) are the archived versions and are not mentioned in the VLAREMA amending decree of 5 June 2026.","Annex 1 lists provisions whose breach 'wordt beschouwd als een inbreuk' (an administrative infringement under DABM art. 16.6.6, with Omgevingshandhavingsbesluit art. 5); DABM art. 16.6.6, § 2 sets the administrative fine range of EUR 50 to 400,000 (record lk-b35272e3-2f28-42e6-9992-e1d41796d4b3). The annex sets no amount per row. A provision that is not on the list is not thereby lawful or unpunished: other breaches of environmental rules can be offences (misdrijven) under DABM title XVI, which were not researched here.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). Annex 1, art. 24 is archived in a version from 1 April 2026 (inside 'BIJLAGE 1 (vanaf 2026-04-01)') and in a version headed 'ART 24. (vanaf 2026-07-23)'; the cited row has the same wording in both. The later annex versions in the archive (from 3 November and 11 December 2026) do not contain art. 24. The authentic Gazette text, corrections and amendments after the archive date were not verified.","LR5 improvement 2026-12-17: created as an atomic successor of lk-32b7c52c-c59e-4f59-8800-471756cac39b after two blind Opus initial reviews (run-lr5-opus-w24-85c2-a and -b) found the original compound; both annex versions are now cited and the raw-material sentence of the row, omitted before, is stated.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-32b7c52c-c59e-4f59-8800-471756cac39b","evidenceIds":["e2","e3"],"note":"Atomic successor: annex 1, art. 24 row for VLAREMA art. 7.3.1.2, § 1."},{"type":"DEPENDS_ON","target":"lk-b35272e3-2f28-42e6-9992-e1d41796d4b3","evidenceIds":["e6","e7"],"note":"Infringement regime and fine range of DABM art. 16.6.6, §§ 1-2 (EUR 50 to 400,000) with Omgevingshandhavingsbesluit art. 5, recorded in that record."},{"type":"DEPENDS_ON","target":"lk-f5f2c746-fa6a-48d0-97b0-02ea5da6f597","evidenceIds":["e8","e9"],"note":"OVAM selection (VLAREMA art. 7.3.1.1) and report content recorded in that record."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-materials-decree-2011-codex-2026-12-24 p-1cb8c631a779ec885312c59d (context by lk-0fb8a869-d529-4dba-bebd-14ad2d9e35d2)

```text
§ 1. Gevaarlijke afvalstoffen die worden verwijderd, moeten worden geregistreerd en geïdentificeerd.
```

### flemish-materials-decree-2011-codex-2026-12-24 p-10a64b42c44712b137b4e93c (cited by lk-0fb8a869-d529-4dba-bebd-14ad2d9e35d2)

```text
§ 2. Gevaarlijke afvalstoffen moeten bij de inzameling, het vervoer en de tijdelijke opslag deugdelijk zijn verpakt of opgeslagen en voorzien worden van een etiket, overeenkomstig de geldende internationale en Europese voorschriften. Als gevaarlijke afvalstoffen worden vervoerd, moet er een identificatieformulier bijgevoegd zijn met de toepasselijke gegevens, vermeld in bijlage I B van verordening (EU) 2024/1157.
De Vlaamse Regering kan nadere regels vaststellen voor de verpakking, opslag en identificatie van gevaarlijke afvalstoffen.
```

### flemish-materials-decree-2011-codex-2026-12-24 p-17078ab9b3f178ac333e2643 (context by lk-0fb8a869-d529-4dba-bebd-14ad2d9e35d2)

```text
§ 3. De natuurlijke personen of rechtspersonen die aan afvalstoffenverwerking doen, mogen gevaarlijke afvalstoffen niet mengen met andere categorieën gevaarlijke afvalstoffen, noch met andere afvalstoffen, stoffen of materialen. Onder mengen wordt ook het verdunnen van gevaarlijke stoffen verstaan.
Van de verbodsbepaling, vermeld in het eerste lid, kan worden afgeweken, indien de Vlaamse Regering andere maatregelen voorziet om ervoor te zorgen dat gevaarlijke afvalstoffen niet worden gemengd met andere categorieën gevaarlijke afvalstoffen, noch met andere afvalstoffen, stoffen of materialen.
```

### flemish-materials-decree-2011-codex-2026-12-24 p-cbee5d0b470d7ad0c6786e94 (context by lk-0fb8a869-d529-4dba-bebd-14ad2d9e35d2)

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

### flemish-materials-decree-2011-codex-2026-12-24 p-4fa87de79017ab7112f3c488 (cited by lk-0fb8a869-d529-4dba-bebd-14ad2d9e35d2)

```text
5° /2 asbestverdachte materialen: materialen die op basis van voorkennis en een auditief en/of visueel onderzoek mogelijk asbest bevatten;
6° bedrijfsafvalstoffen: afvalstoffen die geen huishoudelijke afvalstoffen zijn of de afvalstoffen die met bedrijfsafvalstoffen gelijkgesteld worden bij een besluit van de Vlaamse Regering;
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

### flemish-materials-decree-2011-codex-2026-12-24 p-a1a71df55357a89925d1e520 (cited by lk-0fb8a869-d529-4dba-bebd-14ad2d9e35d2)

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
25°/3 verordening (EU) 2024/1157: verordening (EU) 2024/1157 van het Europees Parlement en de Raad van 11 april 2024 betreffende de overbrenging van afvalstoffen, tot wijziging van de Verordeningen (EU) nr. 1257/2013 en (EU) 2020/1056 en tot intrekking van Verordening (EG) nr. 1013/2006;
26° verwijdering : iedere handeling die geen nuttige toepassing is, zelfs indien de handeling er in tweede instantie toe leidt dat stoffen of energie worden teruggewonnen, alsook de handelingen die als dusdanig worden bepaald door de Vlaamse Regering;
27° voorbereiding voor hergebruik : elke nuttige toepassing die bestaat uit het controleren, schoonmaken of repareren, waarbij voorwerpen of componenten van voorwerpen die afvalstoffen zijn geworden, worden klaargemaakt zodat ze kunnen worden hergebruikt zonder dat verdere voorbehandeling nodig is.
De definitie, vermeld in het eerste lid, 25° /2, doet geen afbreuk aan de toewijzing van verantwoordelijkheden voor afvalbeheer aan publieke of private actoren.
```

### eu-waste-shipment-regulation-2024-1157 p-5d08b7f2e8df18291425e34c (context by lk-0fb8a869-d529-4dba-bebd-14ad2d9e35d2)

```text
Artikel 84
Evaluatie
Uiterlijk op 31 december 2035 voert de Commissie, rekening houdend met onder meer de overeenkomstig artikel 73 opgestelde verslagen en de in artikel 62, lid 5, bedoelde evaluatie, een evaluatie uit van deze verordening, en meldt zij de resultaten daarvan aan het Europees Parlement en de Raad, vergezeld van een wetgevingsvoorstel indien de Commissie dat passend acht.
Tijdens haar evaluatie en als onderdeel van haar verslag beoordeelt de Commissie met name:
a) | de efficiëntie van de procedure voor voorafgaande schriftelijke kennisgeving en toestemming zoals bedoeld in titel II, hoofdstuk 1, en met name de bijbehorende termijnen in de artikelen 8, 14, 15 en 16, onder meer door een analyse van elementen zoals het aantal bezwaren en toestemmingen, en de tijd tussen de indiening en een besluit over een kennisgeving. De Commissie kan daartoe gebruikmaken van gegevens die zijn opgeslagen in de in artikel 27 bedoelde systemen;
b) | of de bekendmaking van gegevens over de overbrenging van afvalstoffen overeenkomstig artikel 21 voldoende transparantie biedt, met name door te analyseren of en waarom de namen van de inrichtingen op de plaats van bestemming door de bevoegde autoriteiten of personen die de overbrenging regelen, op grond van de wetgeving van de Unie en de nationale wetgeving als vertrouwelijk werden beschouwd;
c) | of deze verordening voldoende bijdraagt aan klimaatneutraliteit, de totstandbrenging van een circulaire economie en het tot nul terugbrengen van verontreiniging, rekening houdend met de verslagen en gegevens die zijn gepubliceerd door de relevante agentschappen van de Unie.
Tijdens haar evaluatie en als onderdeel van haar verslag beoordeelt de Commissie bovendien of het beginsel van gelijkheid in het Unierecht is geëerbiedigd, evalueert zij in dat verband mogelijke gevolgen voor het concurrentievermogen op een lidstaat en neemt zij waar nodig corrigerende maatregelen.
```

### eu-waste-shipment-regulation-2024-1157 p-b0359583b6644b44de92a93e (cited by lk-0fb8a869-d529-4dba-bebd-14ad2d9e35d2)

```text
Artikel 85
Intrekking en overgangsbepalingen
1. Verordening (EG) nr. 1013/2006 wordt ingetrokken met ingang van 20 mei 2024.
2. De bepalingen van Verordening (EG) nr. 1013/2006 blijven evenwel van toepassing tot en met 21 mei 2026, met uitzondering van:
a) | artikel 30, dat niet langer van toepassing is vanaf 20 mei 2024;
b) | artikel 37, dat van toepassing blijft tot en met 21 mei 2027;
c) | artikel 51, dat van toepassing blijft tot 31 december 2025.
3. Verordening (EG) nr. 1013/2006 blijft ook van toepassing op overbrengingen waarvan overeenkomstig artikel 4 van die verordening kennis is gegeven en waarvoor de bevoegde autoriteit van bestemming vóór 21 mei 2026 een ontvangstbevestiging heeft gegeven overeenkomstig artikel 8 van die verordening. Op die overbrengingen zijn de bepalingen van deze verordening niet van toepassing.
4. Verordening (EG) nr. 1418/2007 (47) wordt ingetrokken met ingang van 21 mei 2027.
5. De nuttige toepassing of verwijdering van afvalstoffen in een overbrenging waarvoor de betrokken bevoegde autoriteiten overeenkomstig artikel 9 van Verordening (EG) nr. 1013/2006 toestemming hebben gegeven, dienen uiterlijk één jaar na 21 mei 2026 te zijn voltooid.
6. Overbrengingen waarvoor de betrokken bevoegde autoriteiten overeenkomstig artikel 14, lid 2, van Verordening (EG) nr. 1013/2006 toestemming hebben gegeven, dienen uiterlijk drie jaar na 21 mei 2026 te zijn voltooid.
7. Een goedkeuring vooraf van een inrichting overeenkomstig artikel 14 van Verordening (EG) nr. 1013/2006 is niet langer geldig vanaf uiterlijk vijf jaar na 20 mei 2024.
8. Verwijzingen naar de ingetrokken Verordening (EG) nr. 1013/2006 gelden als verwijzingen naar deze verordening en worden gelezen volgens de concordantietabel in bijlage XIII.
```

### eu-waste-shipment-regulation-2024-1157 p-ce0337dd67a64af81d18d154 (context by lk-0fb8a869-d529-4dba-bebd-14ad2d9e35d2)

```text
Artikel 86
Inwerkingtreding en toepassing
1. Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
2. Zij is van toepassing met ingang van 21 mei 2026.
3. Met betrekking tot de volgende bepalingen gelden evenwel de volgende toepassingsdatums:
a) | artikel 83, punten 4), 5) en 6), is van toepassing met ingang van 20 augustus 2020;
b) | artikel 2, lid 2, punt i), artikel 7, lid 10, artikel 11, lid 5, artikel 14, lid 3, artikel 15, lid 6, artikel 18, lid 15, artikel 27, leden 2 en 5, artikel 29, leden 3 en 6, artikel 31, de artikelen 41 tot en met 43, artikel 45, artikel 51, lid 7, artikel 61, lid 7, artikel 66 en 79 tot en met 82 en artikel 83, punten 1) tot en met 3), zijn van toepassing met ingang van 20 mei 2024;
c) | artikel 39, lid 1, punt d), is van toepassing met ingang van 21 november 2026;
d) | artikel 38, lid 2, punt b), artikel 40, artikel 44, lid 2, punt a), en de artikelen 46 en 47 zijn van toepassing met ingang van 21 mei 2027, behalve artikel 40, lid 3, punt b), dat van toepassing is met ingang van 21 mei 2026;
e) | artikel 73 is van toepassing met ingang van 1 januari 2026.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
Gedaan te Brussel, 11 april 2024.
Voor het Europees Parlement
De voorzitter
R. METSOLA
Voor de Raad
De voorzitter
H. LAHBIB
(1) PB C 275 van 18.7.2022, blz. 95.
(2) Standpunt van het Europees Parlement van 27 februari 2024 (nog niet bekendgemaakt in het Publicatieblad) en besluit van de Raad van 25 maart 2024.
```

### eu-waste-shipment-regulation-2024-1157 p-ac33eb32f6e538fc939251cb (context by lk-0fb8a869-d529-4dba-bebd-14ad2d9e35d2)

```text
Artikel 63 | —
```

### eu-waste-shipment-regulation-2024-1157 p-a78e2701c43b894d5a50e105 (cited by lk-0fb8a869-d529-4dba-bebd-14ad2d9e35d2)

```text
Artikel 64 | Artikel 86
Bijlage I A, I B en I C | Bijlage I A, I B en I C
Bijlage II | Bijlage II
Bijlage III | Bijlage III
Bijlage III A | Bijlage III A
Bijlage III B | Bijlage III B
Bijlage IV | Bijlage IV
Bijlage IV A | —
Bijlage V | Bijlage V
Bijlage VI | Bijlage VI
Bijlage VII | Bijlage VII
— | Bijlage VIII
— | Bijlage IX, deel 1
Bijlage VIII | Bijlage IX, deel 2
— | Bijlage X
Bijlage IX | Bijlage XI
— | Bijlage XII
— | Bijlage XIII
ELI: http://data.europa.eu/eli/reg/2024/1157/oj
ISSN 1977-0758 (electronic edition)
```

### flemish-materials-decree-2011 p-3afe76ecf447ffae6b41cc0b (context by lk-0fb8a869-d529-4dba-bebd-14ad2d9e35d2)

```text
§ 1. Gevaarlijke afvalstoffen die worden verwijderd, moeten worden geregistreerd en geïdentificeerd.
```

### flemish-materials-decree-2011 p-1b1732a9c5966f94c7547bf9 (cited by lk-0fb8a869-d529-4dba-bebd-14ad2d9e35d2)

```text
§ 2. Gevaarlijke afvalstoffen moeten bij de inzameling, het vervoer en de tijdelijke opslag deugdelijk zijn verpakt of opgeslagen en voorzien worden van een etiket, overeenkomstig de geldende internationale en Europese voorschriften. Telkens als gevaarlijke afvalstoffen worden vervoerd, moet er een identificatieformulier bijgevoegd zijn, al dan niet in elektronische vorm, met de toepasselijke gegevens, vermeld in bijlage I B van verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad van 14 juni 2006 betreffende de overbrenging van afvalstoffen.
De Vlaamse Regering kan nadere regels vaststellen voor de verpakking, opslag en identificatie van gevaarlijke afvalstoffen.
```

### flemish-materials-decree-2011 p-79677c135239e8690c883fb3 (context by lk-0fb8a869-d529-4dba-bebd-14ad2d9e35d2)

```text
§ 3. De natuurlijke personen of rechtspersonen die aan afvalstoffenverwerking doen, mogen gevaarlijke afvalstoffen niet mengen met andere categorieën gevaarlijke afvalstoffen, noch met andere afvalstoffen, stoffen of materialen. Onder mengen wordt ook het verdunnen van gevaarlijke stoffen verstaan.
Van de verbodsbepaling, vermeld in het eerste lid, kan worden afgeweken, indien de Vlaamse Regering andere maatregelen voorziet om ervoor te zorgen dat gevaarlijke afvalstoffen niet worden gemengd met andere categorieën gevaarlijke afvalstoffen, noch met andere afvalstoffen, stoffen of materialen.
```

### flemish-materials-decree-amendment-2026-11-13 p-691b4da4e72ec7f65eb2863f (context by lk-0fb8a869-d529-4dba-bebd-14ad2d9e35d2)

```text
Artikel 11. ( 24/12/2026 - ... )
In artikel 18, van hetzelfde decreet, gewijzigd bij het decreet van 26 februari 2021, worden de volgende wijzigingen aangebracht:
1° in paragraaf 6 wordt de zinsnede “In het bijzonder bevatten de uitvoeringsplannen ten minste de volgende elementen:” vervangen door de zinsnede “OVAM neemt de volgende elementen op in de uitvoeringsplannen:”;
2° paragraaf 7 wordt vervangen door wat volgt:
“§7. De ontwerpen van uitvoeringsplannen of de ontwerpen van wijziging van de uitvoeringsplannen worden bij uittreksel bekendgemaakt in het Belgisch Staatsblad en voor een termijn van twee maanden ter inzage gelegd bij OVAM. Gedurende die termijn kan iedereen bezwaren of opmerkingen schriftelijk ter kennis brengen van OVAM. OVAM publiceert de ontwerpen op haar website en informeert de lokale besturen over die publicatie en de wijze waarop bezwaren of opmerkingen kunnen worden geformuleerd.”;
3° in paragraaf 9 wordt de zin “Als de Vlaamse Regering de uitgebrachte adviezen niet volgt of niet aan de ingediende bezwaren of opmerkingen tegemoetkomt, hetzij geheel of gedeeltelijk, dan verantwoordt ze dat in een verslag dat wordt gevoegd bij de bekendmaking, vermeld in paragraaf 10.” vervangen door de zin “De Vlaamse Regering licht toe op welke manier rekening is gehouden met de ingediende bezwaren en opmerkingen in een verslag dat wordt gevoegd bij de bekendmaking, vermeld in paragraaf 10.”;
4° in paragraaf 10 wordt de zin “Ze liggen ter inzage bij OVAM, de provincies en de gemeenten en worden geplaatst op de website van OVAM.” vervangen door de zin “Ze worden gepubliceerd op de website van OVAM.”;
5° in paragraaf 12 wordt het woord “gewestelijk” vervangen door de woorden “door de Vlaamse Regering goedgekeurd” en wordt het woord “verbindende” vervangen door het woord “bindende”.
```

### flemish-materials-decree-amendment-2026-11-13 p-ba330ee0083f0ea50f49018a (cited by lk-0fb8a869-d529-4dba-bebd-14ad2d9e35d2)

```text
Artikel 12. ( 24/12/2026 - ... )
In artikel 30, §2, eerste lid, van hetzelfde decreet, wordt de zin “Telkens als gevaarlijke afvalstoffen worden vervoerd, moet er een identificatieformulier bijgevoegd zijn, al dan niet in elektronische vorm, met de toepasselijke gegevens, vermeld in bijlage I B van verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad van 14 juni 2006 betreffende de overbrenging van afvalstoffen.” vervangen door de zin “Als gevaarlijke afvalstoffen worden vervoerd, moet er een identificatieformulier bijgevoegd zijn met de toepasselijke gegevens, vermeld in bijlage I B van verordening (EU) 2024/1157.”.
```

### flemish-materials-decree-amendment-2026-11-13 p-9c4fc0ffbcdefca9e30a1fc9 (context by lk-0fb8a869-d529-4dba-bebd-14ad2d9e35d2)

```text
Artikel 13. ( 24/12/2026 - ... )
In artikel 33/5 van hetzelfde decreet, ingevoegd bij het decreet van 29 maart 2019, worden de volgende wijzigingen aangebracht:
1° in het eerste lid wordt punt 2° vervangen door wat volgt:
“2° alle dak- en gevelbekledingen, dakgoten, schouwhoeden, ventilatiekappen, rookgas- en hemelwaterafvoerkanalen, bestaande uit asbestcement als ze zich aan de buitenzijde bevinden.”;
2° tussen het eerste en het tweede lid wordt een lid ingevoegd, dat luidt als volgt:
“De verplichtingen, vermeld in het eerste lid, gelden niet voor materialen in of aan een beschermd goed die overeenkomstig artikel 6.4.4 van het Onroerenderfgoeddecreet van 12 juli 2013 niet weggenomen mogen worden.”;
3° in het bestaande tweede lid, dat het derde lid wordt, worden de volgende wijzigingen aangebracht:
a) het woord “asbestinventarisattest” wordt vervangen door de zinsnede “asbestinventarisattest, een asbestinventarisattest gemene delen, een asbestinventarisattest gemeenschappelijk gebruikte delen of een aangepast asbestinventarisattest”;
b) tussen het woord “andere” en het woord “constructies” wordt het woord “publieke” ingevoegd;
4° aan het bestaande derde lid, dat het vierde lid wordt, wordt de zinsnede “als het op basis van hun bouwtechnische karakteristieken of wegens de maatschappelijke impact niet redelijk of proportioneel is om tegen de datum, vermeld in het eerste lid, aan die verplichting te voldoen.” toegevoegd.
```

### flemish-materials-decree-amendment-2026-11-13 p-07b4c9de2ad11bddeacdbc07 (context by lk-0fb8a869-d529-4dba-bebd-14ad2d9e35d2)

```text
Artikel 28. ( 24/12/2026 - ... )
```

### flemish-materials-decree-amendment-2026-11-13 p-2b8dbfcdf144d20b70c6bd34 (cited by lk-0fb8a869-d529-4dba-bebd-14ad2d9e35d2)

```text
Artikel 15 en artikel 16 treden in werking op een door de Vlaamse Regering te bepalen datum.
Vlaamse Codex, officiële website van de Vlaamse Overheid - https://codex.vlaanderen.be
Geconsolideerde versie die geldt op 24/12/2026
```

### flemish-materials-decree-2011-codex-2026-12-24 p-e8e9d8cd4901610bc8cb7e80 (context by lk-0fb8a869-d529-4dba-bebd-14ad2d9e35d2)

```text
§ 2. Voor de toepassing van afdeling 6 van hoofdstuk 3 wordt verstaan onder:
1° asbest: de vezelachtige silicaten actinoliet, amosiet, anthofylliet, chrysotiel, crocidoliet en tremoliet;
1° /1 asbestveilig: een toestand waarin bij normaal gebruik van de constructie geen blootstellingsrisico's kunnen ontstaan voor mens en milieu doordat:
a) men zich heeft ontdaan van:
1) alle eenvoudig bereikbare hechtgebonden asbesthoudende materialen met niet-laag risico;
2) alle eenvoudig bereikbare niet-hechtgebonden asbesthoudende materialen, met uitzondering van asbesthoudend pleisterwerk met een laag risico;
3) alle dak- en gevelbekledingen, dakgoten, schouwhoeden, ventilatiekappen, rookgas- en hemelwaterafvoerkanalen bestaande uit asbestcement als ze zich aan de buitenzijde bevinden;
4) alle eenvoudig bereikbare asbesthoudende materialen die een afvalstof zijn, met uitzondering van uitgegraven of onuitgegraven steenslag, bodemen puinlagen;
5) alle eenvoudig bereikbare asbesthoudende materialen, met uitzondering van asbesthoudend pleisterwerk, die werden ingesloten of bedekt als risicobeheersmaatregel als vermeld in artikel 33/1, § 2;
b) de resterende asbesthoudende materialen veilig worden beheerd;
1°/3 asbestinventarisattest: attest afgeleverd door de OVAM voor een toegankelijke constructie met risicobouwjaar na het uitvoeren van de asbestinventaris, vermeld in artikel 33/10;
1°/4 asbestinventarisattest gemene delen: afzonderlijk asbestinventarisattest voor de gemene delen bij mede-eigendom van een toegankelijke constructie met risicobouwjaar;
1°/5 asbestinventarisattest gemeenschappelijk gebruikte delen: afzonderlijk asbestinventarisattest bij splitsing van het attest van een toegankelijke constructie met risicobouwjaar die toebehoort aan één eigenaar voor de delen, die gemeenschappelijk gebruikt worden door verschillende gebruikers in de constructie;
1°/6 aangepast asbestinventarisattest: attest afgeleverd door OVAM na de opmaak van een aangepaste asbestinventaris als vermeld in artikel 33/10 voor een openbare, technisch toegankelijke constructie met risicobouwjaar of voor een toegankelijke constructie met risicobouwjaar met gevoelig karakter;
2° constructie met risicobouwjaar: de constructie met inbegrip van al wat onroerend is geworden door bestemming of incorporatie, met bouwjaar 2000 of ouder, met uitsluiting van de openbare ondergrondse infrastructuur die bestemd is voor de transit, het transport, de transmissie of de distributie van vaste, vloeibare of gasvormige stoffen, energie of informatie. Een constructie is een gebouw, een bouwwerk, een vaste inrichting, een verharding met uitzondering van steenslag, al dan niet bestaande uit duurzame materialen, in de grond ingebouwd, aan de grond bevestigd of op de grond steunend omwille van de stabiliteit, en bestemd om ter plaatse te blijven staan of liggen, ook al kan het goed uit elkaar genomen worden, verplaatst worden, of is het goed volledig ondergronds;
3° eenvoudig bereikbare asbesthoudende materialen: de asbesthoudende materialen die waar te nemen en weg te nemen zijn zonder de bouwkundige integriteit van een constructie aan te tasten en bij een industriële installatie binnen de normale beheers- en onderhoudscycli of een vergelijkbare stilstand. Asbesthoudende materialen die bedekt zijn door een ander materiaal, met uitzondering van een laag verf, coating, behang, kunststof of textiel, zijn niet eenvoudig bereikbaar, tenzij het bedekkend materiaal kan worden weggenomen zonder het bedekkend materiaal te beschadigen;
4° eigenaar: de volle of blote eigenaar. Wanneer het eigendomsrecht in onverdeeldheid is, wordt elk van de onverdeelde houders van dat recht hoofdelijk en ondeelbaar beschouwd als eigenaar;
4° /1 gebouweenheid: een in functioneel opzicht zelfstandige eenheid binnen een gebouw;
4°/2 geldig asbestinventarisattest: het laatste door OVAM afgeleverde asbestinventarisattest, waarvan de geldigheidsduur niet verstreken is;
5° hechtgebonden asbesthoudende materialen: asbesthoudende materialen waarin de asbestvezels in oorsprong sterk gebonden zijn door een bindmiddel dat hoofdzakelijk bestaat uit cement, bitumen, mastiek, kunststof of lijm;
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-34fc72a794ef32b0eb20e226 (context by lk-2816c764-e991-4b19-9c28-7472beeb9dcf, lk-df67ce7d-eac6-461a-9697-91d6b18f9795, lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56)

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

### flemish-environmental-enforcement-government-decree-2025-05-23 p-7f3ee4ef34cf42ca67fcc971 (cited by lk-2816c764-e991-4b19-9c28-7472beeb9dcf, lk-df67ce7d-eac6-461a-9697-91d6b18f9795, lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56; excerpt; retrieve the complete passage with source.passages)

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

### flemish-environmental-enforcement-government-decree-2025-05-23 p-4cb2de3a3e14936a67e2471e (context by lk-2816c764-e991-4b19-9c28-7472beeb9dcf, lk-df67ce7d-eac6-461a-9697-91d6b18f9795, lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56; excerpt; retrieve the complete passage with source.passages)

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

### flemish-environmental-enforcement-government-decree-2025-05-23 p-a2544eca13cd09b72fab724f (context by lk-2816c764-e991-4b19-9c28-7472beeb9dcf, lk-df67ce7d-eac6-461a-9697-91d6b18f9795, lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56; excerpt; retrieve the complete passage with source.passages)

```text
3.4.4.14 | De producenten van EEA of de organisatie die ze daarvoor hebben aangewezen, organiseren minimaal tweemaal per jaar een overleg met de verwerkers en hergebruikcentra met het oog op hergebruik en een betere recycleerbaarheid van de EEA.
3.4.5.5 | De producenten van batterijen en accu's zorgen ervoor, in het bijzonder door middel van voorlichtingscampagnes, dat de eindgebruikers volledig worden geïnformeerd over: 1° de potentiële effecten van in batterijen en accu's gebruikte stoffen op het milieu en de menselijke gezondheid; 2° de wenselijkheid dat afgedankte batterijen en accu's niet als ongesorteerd huishoudelijk en vergelijkbaar afval worden weggegooid, en dat wordt deelgenomen aan de gescheiden inzameling ervan, om de verwerking en recycling te vergemakkelijken; 3° de voor hen beschikbare inzamelings- en recyclingsystemen; 4° hun rol bij de recycling van afgedankte batterijen en accu's; 5° de betekenis van het symbool van de doorgestreepte vuilnisbak op wieltjes en van de chemische symbolen Hg, Cd en Pb.
3.4.5.5/1, eerste lid | De producenten van batterijen en accu's worden eenmalig geregistreerd en krijgen bij registratie een registratienummer toegekend. Voor de registratie stellen de producenten de volgende gegevens ter beschikking van de OVAM of van de organisatie die ze daarvoor hebben aangewezen: 1° de naam van de producent en, in voorkomend geval, de commerciële benamingen waaronder hij zijn activiteiten ontplooit; 2° de adres(sen) van de producent: postcode en plaats, straatnaam en huisnummer, land, URL en telefoonnummer, alsook, in voorkomend geval, de contactpersoon, het fax en het e-mailadres van de producent; 3° de vermelding van het type batterijen of accu's dat door de producent op de markt wordt gebracht: draagbare batterijen en accu's, industriële batterijen en accu's of autobatterijen en -accu's; 4° de informatie over de wijze waarop de producent zijn verantwoordelijkheden nakomt: met een individuele of een collectieve regeling; 5° de datum van de registratieaanvraag; 6° de nationale identificatiecode van de producent, inclusief Europees belastingnummer of nationaal belastingnummer van de producent (facultatief); 7° de verklaring dat de verstrekte informatie waarheidsgetrouw is.
3.4.5.5/1, tweede lid | Bij wijziging van de geregistreerde gegevens moeten de producenten van batterijen en accu's de OVAM of de organisatie die is aangewezen voor de uitvoering van de registratie, daarvan uiterlijk een maand na de wijziging op de hoogte brengen. Als producenten niet langer actief zijn, moeten ze zich uitschrijven uit het register met een kennisgeving aan de OVAM of aan de organisatie die is aangewezen om van de registratie uit te voeren.
3.4.5.6 | De producenten van batterijen en accu's of de organisatie die zij hiervoor hebben aangeduid, stellen voor 1 april van elk jaar de volgende gegevens over het voorgaande kalenderjaar ter beschikking van de OVAM: 1° de totale hoeveelheid batterijen en accu's, uitgedrukt in kilogram, die in het Vlaamse Gewest op de markt werd gebracht, opgesplitst in de categorieën draagbare, industriële en autobatterijen en -accu's en de volgende soorten: a) zink-bruinsteenbatterijen en -accu's; b) alkali-mangaanbatterijen en -accu's; c) zilveroxidebatterijen en -accu's; d) zink-luchtbatterijen en -accu's; e) primaire lithiumbatterijen en -accu's; f) nikkel-cadmiumbatterijen en -accu's; g) loodhoudende batterijen en -accu's; h) nikkelmetaalhydride batterijen en -accu's; i) herlaadbare lithiumbatterijen en -accu's; j) overige batterijen en -accu's; 2° de totale hoeveelheid afgedankte batterijen en accu's, uitgedrukt in kilogram, die in het kader van de uitoefening van de aanvaardingsplicht werd ingezameld, opgesplitst in de volgende soorten: a) afgedankte knoopcellen; b) afgedankte alkali-mangaan- en zink-bruinsteenbatterijen en -accu's en andere vergelijkbare afgedankte batterijen en accu's; c) afgedankte primaire lithiumbatterijen en -accu's; d) afgedankte nikkel-cadmiumbatterijen en -accu's; e) afgedankte loodbatterijen en accu's; f) afgedankte nikkel-metaalhydridebatterijen en -accu's; g) afgedankte herlaadbare lithiumbatterijen en -accu's; h) andere afgedankte batterijen en accu's. i) het inzamelpercentage voor draagbare batterijen en accu's, met vermelding van de berekeningswijze en de wijze waarop de benodigde gegevens voor de berekening van het inzamelpercentage zijn verkregen; 3° de inrichtingen en de wijze waarop de ingezamelde batterijen en accu's werden verwerkt of werden voorbereid voor hergebruik of opnieuw werden gebruikt als batterij of accu in eenzelfde of een andere toepassing; 4° het gehaalde recyclageniveau voor loodzuurbatterijen en accu's, nikkel-cadmiumbatterijen en -accu's, en andere afgedankte batterijen en accu's : hoeveelheid ingezamelde batterijen waarop recycling is toegepast; 5° het recyclagepercentage voor loodzuurbatterijen en -accu's, nikkel-cadmiumbatterijen en -accu's, en andere afgedankte batterijen en accu's, berekend overeenkomstig Verordening (EG) 493/2012 van 11 juni 2012 houdende nadere bepalingen voor de berekening van de recyclingrendementen van de recyclingprocessen van afgedankte batterijen en accu's overeenkomstig Richtlijn 2006/66/EG van het Europees Parlement en de Raad; 6° een overzicht van de acties voor preventie en de acties om gebruikte batterijen in eenzelfde of andere toepassing opnieuw op de markt te brengen.
3.4.6.4, eerste lid | De eindverkoper en de tussenhandelaar van olie of de organisatie die hiervoor is aangeduid, bezorgen de OVAM voor 1 juli van elk jaar een overzicht van de totale hoeveelheid afvalolie, uitgedrukt in liter, die in het kader van de uitoefening van de aanvaardingsplicht in ontvangst werd genomen gedurende het voorgaande kalenderjaar.
3.4.6.4, tweede lid | De producent van olie of de organisatie die hij hiervoor heeft aangeduid, stelt voor 1 juli van elk jaar de volgende gegevens over het voorgaande kalenderjaar ter beschikking van de OVAM: 1° de totale hoeveelheid 
[... 9828 more characters]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-3f4ff264ea5735b07ab2361b (cited by lk-2816c764-e991-4b19-9c28-7472beeb9dcf, lk-df67ce7d-eac6-461a-9697-91d6b18f9795, lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56; excerpt; retrieve the complete passage with source.passages)

```text
[... 2832 characters before]
oden diensten; 5° een beschrijving van de afgifteprocedures en van het tariefsysteem; 6° een beschrijving van de procedures voor het melden van vermeende tekortkomingen van havenontvangstvoorzieningen.
5.2.12.3., § 1, eerste lid | De natuurlijke persoon of rechtspersoon, vermeld in artikel 5.2.12.1, stelt voor 1 april van elk jaar de volgende gegevens over het voorgaande kalenderjaar ter beschikking van de OVAM: 1° de hoeveelheid ingezamelde gebruikte dierlijke en plantaardige vetten en oliën van huishoudelijke oorsprong; 2° de inrichtingen waar en de wijze waarop de ingezamelde gebruikte dierlijke en plantaardige vetten en oliën van huishoudelijke oorsprong zijn verwerkt.
5.3.8.2, derde lid, eerste zin | De kabel- en leidingbeheerder informeert de beheerder van het openbaar domein over de initiatieven en maatregelen, die overeenkomstig het eerste lid worden genomen en over de termijn waarbinnen die worden uitgevoerd.
5.4.2, eerste zin | De eigenaar van een toegankelijke constructie met risicobouwjaar hoeft niet te beschikken over een geldig asbestinventarisattest als de grondoppervlakte van die constructie kleiner is dan 20 m2.
5.4.15, tweede lid, tweede zin | Bij gewijzigde toestand vraagt de eigenaar een nieuw asbestinventarisattest aan binnen een termijn van één jaar na de vaststelling van de wijziging.
6.1.1.6, §2, vierde lid, tweede zin | De keuringsinstelling stelt het verslag van elke keuring binnen twee maanden na de keuring elektronisch ter beschikking van de OVAM.
6.1.2.4, eerste lid, eerste zin | Elke wijziging in de geregistreerde gegevens wordt elektronisch aan de OVAM meegedeeld.
6.1.3.4, eerste lid, eerste zin | Elke wijziging in de geregistreerde gegevens wordt elektronisch aan de OVAM meegedeeld.
6.2.2 | De indiening van een kennisgevingsdossier en de uitwisseling van informatie voor overbrengingen die vallen onder de voorafgaande schriftelijke kennisgeving en toestemming, vermeld in artikel 4 van verordening (EU) 2024/1157, verlopen via het webloket dat de OVAM via haar website aanbiedt. Voor het invullen van de vervoersdocumenten, vermeld in artikel 16 van verordening (EU) 2024/1157, kan het webloket dat de OVAM via haar website aanbiedt worden gebruikt, of de software, vermeld in artikel 2 van uitvoeringsverordening (EU) 2025/1290 van de Commissie van 2 juli 2025 tot vaststelling van uitvoeringsbepalingen voor Verordening (EU) 2024/1157 van het Europees Parlement en de Raad wat betreft de vereisten die nodig zijn voor de interoperabiliteit tussen het centrale systeem voor de elektronische indiening en uitwisseling van informatie en documenten met betrekking tot de overbrenging van afvalstoffen en andere systemen of software, evenals andere technische en organisatorische vereisten die nodig zijn voor de praktische uitvoering van dergelijke elektronische indiening en uitwisseling van informatie en documenten. Vervoerders die in het kader van artikel 16 van verordening (EU) 2024/1157 uitsluitend optreden als vervoerder vallen binnen het toepassingsgebied van artikel 5, lid 2 van uitvoeringsverordening (EU) 2025/1290 van de Commissie van 2 juli 2025 tot vaststelling van uitvoeringsbepalingen voor Verordening (EU) 2024/1157 van het Europees Parlement en de Raad wat bet
[... 55 characters]
teit tussen het centrale systeem voor de elektronische indiening en uitwisseling van informatie en documenten met betrekking tot de overbrenging van afvalstoffen en andere systemen of software, evenals andere technische en organisatorische vereisten die nodig zijn voor de praktische uitvoering van dergelijke elektronische indiening en uitwisseling van informatie en documenten. Wanneer de kennisgever geen zetel heeft in het land waar de afvalstoffen vertrekken, verloopt de indiening van een kennisgevingsdossier, de uitwisseling van informatie voor overbrengingen die vallen onder de voorafgaande schriftelijke kennisgeving en toestemming en het invullen van de vervoersdocumenten, vermeld in artikel 4 van verordening (EU) 2024/1157, via de systemen die de Europese Commissie aanbiedt. Voor overbrengingen die vallen onder de algemene informatieverplichtingen, vermeld in artikel 4 van verordening (EU) 2024/1157, wordt de informatie uitgewisseld via de systemen die de Europese Commissie aanbiedt.
7.1.3, eerste lid | Tenzij het anders bepaald is in dit hoofdstuk, zijn de volgende actoren ertoe gehouden afvalstoffen- en materiaalgegevens te verschaffen op eenvoudig verzoek van de OVAM: 1° de inzamelaar, afvalstoffenhandelaar of -makelaar; 2° de inrichtingen voor het verwerken van afvalstoffen; 3° de afvalstoffenproducenten van bedrijfsafvalstoffen; 4° de gemeenten en de verenigingen van gemeenten, belast met afvalstoffenbeheer; 5° de grondstoffenproducent; 6° de grondstoffengebruiker.
7.3.1.2, § 1 | De afvalstoffenproducenten die zijn opgenomen in de selectie, vermeld in artikel 7.3.1.1, eerste lid, brengen verslag uit over de afvalstoffen die in het vorige kalenderjaar geproduceerd zijn. De grondstoffenproducenten die geen vergunde inrichting uitbaten voor de verwerking van afvalstoffen, brengen verslag uit over de grondstoffen die in het vorige kalenderjaar geproduceerd zijn.
7.3.1.2, § 2 | De verslaggeving heeft betrekking op alle bedrijfsafvalstoffen, met uitzondering van de met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen die door of in opdracht van de gemeente zijn ingezameld of opgehaald. De verslaggeving bevat jaartotalen uit het register van geproduceerde afvalstoffen, vermeld in artikel 7.2.1.1. Voor bedrijfsafvalstoffen die in aard, samenstelling, verwerkingswijze, afvalstoffeninzamelaar, afvalstoffenhandelaar of -makelaar of afvalstoffenverwerker verschillen, moeten per exploitatiezetel afzonderlijke totalen worden ingevuld.
7.3.1.2, § 3 | De verslaggeving heeft betrekking op alle geproduceerde grondstoffen. De verslaggeving bevat de jaartotalen uit het uitgaande materialenregister, vermeld in artikel 7.2.2.2. Voor materialen die in aard, samenstelling, toepassingswijze of bestemming verschillen, moeten afzonderlijke totalen worden ingevuld.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-5997df877459836bd079ce46 (context by lk-2816c764-e991-4b19-9c28-7472beeb9dcf, lk-df67ce7d-eac6-461a-9697-91d6b18f9795, lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56; excerpt; retrieve the complete passage with source.passages)

```text
7.3.1.3 | De verslaggeving over de productie van bedrijfsafvalstoffen kan verlopen overeenkomstig artikel 2 en 3 van het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag, voor de datum die daarin wordt bepaald, en door middel van het deelformulier "Identificatiegegevens" en, het deelformulier "Afvalstoffenmelding voor producenten" van het integrale milieujaarverslag, waarvan het model als bijlage I bij het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag is gevoegd. De verslaggeving over de productie van grondstoffen kan gebeuren via het webloket van het integrale milieujaarverslag voor de datum die wordt bepaald in artikel 2 en 3 van het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag.
7.3.2.1 | De gemeentelijke overheden of de verenigingen van gemeenten, belast met het afvalstoffenbeheer, melden driemaandelijks aan de OVAM gegevens over de door hen of in hun opdracht ingezamelde huishoudelijke afvalstoffen en daarmee vergelijkbare bedrijfsafvalstoffen en de inzameling van huishoudelijk restafval door privaatrechtelijke inzamelaars op het grondgebied van de gemeente. De gemeentelijke overheden of de verenigingen van gemeenten, belast met het afvalstoffenbeheer, kunnen de uitvoering van die meldingen geheel of gedeeltelijk delegeren aan andere instanties. Ze brengen de OVAM voor het begin van elk kwartaal op de hoogte van de wijzigingen in die delegaties. Ze blijven wel verantwoordelijk voor de correcte en tijdige melding van de gegevens. Een kwartaal is een periode van drie opeenvolgende kalendermaanden. Het eerste kwartaal van een jaar start op 1 januari van dat jaar, het tweede kwartaal start op 1 april, het derde kwartaal start op 1 juli en het vierde kwartaal start op 1 oktober. De meldingen van inzamelingen die plaats vonden in een hierboven gespecificeerd kwartaal, moeten uiterlijk gedaan worden op de laatste dag van de tweede maand volgend op dat kwartaal.
7.3.2.2, eerste en tweede lid | De driemaandelijkse meldingen, vermeld in artikel 7.3.2.1, worden elektronisch bezorgd aan de OVAM en bevatten kwartaaltotalen of meer gedetailleerde gegevens die samen de kwartaaltotalen vormen, uit het afvalstoffenregister van de afvalstoffen die de gemeente ingezameld heeft of die in opdracht van de gemeente ingezameld zijn, vermeld in artikel 7.2.1.3, en kwartaaltotalen of meer gedetailleerde gegevens die samen de kwartaaltotalen vormen, van het ingezamelde huishoudelijk restafval door privaatrechtelijke inzamelaars op het grondgebied van de gemeente. De driemaandelijkse meldingen van gegevens, vermeld in artikel 7.3.2.1, hebben betrekking op de oorsprong, de aard, de hoeveelheid, de inzamelwijze, de verwerkingswijze en de bestemming van de afvalstoffen. Verder hebben ze betrekking op de identificatie van de melding, de periode waarin de afvalstoffen zijn ingezameld, en, als dat van toepassing is, de identificatie van de inzamelaar, afvalstoffenhandelaar of makelaar.
7.3.3.1 | De geregistreerde inzamelaars, afvalstoffenhandelaars of -makelaars van afvalstoffen melden driemaandelijks aan de OVAM gegevens over de andere afvalstoffen dan huishoudelijke afvalstoffen en met huishoudelijke afvalstoffen vergelijkbare afvalstoffen die ze in het Vlaamse Gewest ingezameld hebben. Ze kunnen de uitvoering van de meldingen delegeren aan een derde partij, maar ze blijven zelf verantwoordelijk voor de tijdige uitvoering van alle meldingen. Een kwartaal is een periode van drie opeenvolgende kalendermaanden. Het eerste kwartaal van een jaar start op 1 januari van dat jaar, het tweede kwartaal start op 1 april, het derde kwartaal start op 1 juli en het vierde kwartaal start op 1 oktober. De meldingen van inzamelingen van afvalstoffen die plaats vonden in een hierboven gespecificeerd kwartaal, moeten uiterlijk gebeuren op de laatste dag van de tweede maand volgend op dat kwartaal.
7.3.3.2, eerste en tweede lid | De driemaandelijkse meldingen, vermeld in artikel 7.3.3.1, worden elektronisch bezorgd aan de OVAM en bevatten kwartaaltotalen of meer gedetailleerde gegevens die samen de kwartaaltotalen vormen, uit de afvalstoffenregisters, vermeld in artikel 7.2.1.2. De driemaandelijkse meldingen van gegevens, vermeld in artikel 7.3.3.1, hebben betrekking op de oorsprong, de aard, de hoeveelheid, de geregistreerde vervoerder, de verwerkingswijze en de bestemming van de ingezamelde afvalstoffen. Verder hebben ze betrekking op de identificatie van de melding en de periode waarin de afvalstoffen zijn ingezameld.
7.3.4.1 | De exploitanten van een vergunde inrichting voor het verwerken van afvalstoffen melden driemaandelijks aan de OVAM gegevens over de door hen geproduceerde grondstoffen. Ze kunnen de uitvoering van de meldingen delegeren aan een derde partij, maar ze blijven zelf verantwoordelijk voor de tijdige uitvoering van alle meldingen. Een kwartaal is een periode van drie opeenvolgende kalendermaanden. Het eerste kwartaal van een jaar start op 1 januari van dat jaar, het tweede kwartaal start op 1 april, het derde kwartaal start op 1 juli en het vierde kwartaal start op 1 oktober. De meldingen van de geproduceerde grondstoffen die afgevoerd werden in een hierboven gespecificeerd kwartaal moeten uiterlijk gebeuren op de laatste dag van de tweede maand volgend op dat kwartaal.
7.3.4.2, eerste en tweede lid | De driemaandelijkse meldingen, vermeld in artikel 7.3.5.1, worden elektronisch bezorgd aan de OVAM en bevatten kwartaaltotalen of meer gedetailleerde gegevens die samen de kwartaaltotalen vormen, uit het materialenregister, vermeld in artikel 7.2.2.2. De driemaandelijkse meldingen van gegevens, vermeld in artikel 7.3.5.1, hebben betrekking op de aard, de hoeveelheid, de toepassingswijze en de bestemming van de geproduceerde grondstoffen. Verder hebben ze betrekking op de identificatie van de melding, de periode waarin de grondstoffen afgevoerd werden, en, als dat
[... 2555 more characters]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-ae9918abe3a303bb68aa618a (context by lk-2816c764-e991-4b19-9c28-7472beeb9dcf, lk-df67ce7d-eac6-461a-9697-91d6b18f9795, lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56)

```text
Art. 23. Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 15 juli 2011 tot uitvoering van het decreet van 8 mei 2009 betreffende de diepe ondergrond en tot wijziging van diverse besluiten, wordt beschouwd als een inbreuk:
artikel | wettelijke verplichting
11, § 4, eerste en tweede volzin | Tijdens de duur van de winningsvergunning voor koolwaterstoffen en de eerste vijf jaar na het beëindigen van de winning wordt het meetplan jaarlijks geactualiseerd, en daarna vijfjaarlijks. Die actualiseringen worden met een beveiligde zending aan de minister gemeld.
11, § 5, tweede lid | De resultaten van de metingen worden jaarlijks met een beveiligde zending aan de minister gerapporteerd.
14, § 1, eerste lid | De houder van een winningsvergunning voor koolwaterstoffen dient jaarlijks voor het einde van de derde maand na het aflopen van een winningsperiode per beveiligde zending een aangifte in bij de minister met daarin een opgave van de in de voorbije winningsperiode gewonnen hoeveelheid koolwaterstoffen, in voorkomend geval onverdeeld per type koolwaterstof.
14, § 1, tweede lid | De vergunninghouder noteert maandelijks de gewonnen hoeveelheid koolwaterstoffen, in voorkomend geval onderverdeeld per type koolwaterstof, in een daartoe bijgehouden register. Als hij daar om verzocht wordt, legt de vergunninghouder alle documenten en gegevens voor die nodig zijn om de juistheid van de aangegeven gewonnen hoeveelheid koolwaterstoffen te controleren.
14/38, § 4, eerste en tweede volzin | Tijdens de duur van de opsporingsvergunning voor aardwarmte wordt het meetplan tweejaarlijks geactualiseerd, en tijdens de duur van de winningsvergunning voor aardwarmte wordt het meetplan vijfjaarlijks geactualiseerd. Die actualiseringen worden met een beveiligde zending aan de minister gemeld.
14/38, § 5, tweede lid | De resultaten van de metingen worden jaarlijks aan de minister gerapporteerd.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-b3f67cdee910d8691a07e614 (cited by lk-2816c764-e991-4b19-9c28-7472beeb9dcf, lk-df67ce7d-eac6-461a-9697-91d6b18f9795, lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56; excerpt; retrieve the complete passage with source.passages)

```text
Art. 24. Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, wordt beschouwd als een inbreuk:
Artikel | Wettelijke verplichting
3.2.1.1, § 6 | Het gedeelte van de kostprijs van een product dat wordt doorgerekend om de kosten te dekken die verbonden zijn aan de uitvoering van de aanvaardingsplicht, moet zichtbaar worden vermeld op de factuur, tenzij het anders is bepaald in dit besluit, in de aanvaardingsplichtconvenant of in het individuele aanvaardingsplichtplan.
3.2.1.1, § 7 | De eindverkoper van producten waarvoor de aanvaardingsplicht geldt, moet op een duidelijk zichtbare plaats in elk van zijn verkooppunten een bericht aanbrengen waarop is aangegeven op welke wijze hij voldoet aan de bepalingen van dit besluit en op welke wijze de koper het product kan laten herstellen of zich kan ontdoen van zijn afgedankte product. Ook bij verkoop buiten een verkoopsruimte moet de consument daarover geïnformeerd worden.
3.2.1.2, § 1 | De wijze waarop aan de aanvaardingsplicht wordt voldaan, wordt vastgelegd in een van de volgende documenten: 1° een individueel aanvaardingsplichtplan als vermeld in paragraaf 2 en onderafdeling 3.2.3; 2° een aanvaardingsplichtconvenant als vermeld in paragraaf 2 en artikel 3.2.2.1/1.
3.2.1.2, § 1/1 | De producent waarvoor de aanvaardingsplicht geldt, kan aan de aanvaardingsplicht voldoen door: 1° te beschikken over een door de OVAM goedgekeurd individueel aanvaardingsplichtplan; 2° rechtstreeks of onrechtstreeks, via hun organisatie, door een toetredingsovereenkomst, aangesloten te zijn bij een beheersorganisme als vermeld in artikel 3.2.2.1, o
[... 9196 characters after]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-39779a8500c38b2897914121 (context by lk-2816c764-e991-4b19-9c28-7472beeb9dcf, lk-df67ce7d-eac6-461a-9697-91d6b18f9795, lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56; excerpt; retrieve the complete passage with source.passages)

```text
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
3.4.4.10 | De producenten van EEA, of de organisatie die ze daarvoor hebben aangewezen, registreren zich. Daarvoor stellen ze de volgende gegevens ter beschikking van de OVAM of van de organisatie die ze daarvoor hebben aangewezen: 1° de naam van de producent of gevolmachtigde, het postnummer en de plaats, de straatnaam en het nummer, het land, het telefoon- en faxnummer, het e-mailadres en de voor- en achternaam van een contactpersoon. In geval van een gevolmachtigde als vermeld in a
[... 4236 more characters]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-2d464084862f2c296fc92d1b (context by lk-2816c764-e991-4b19-9c28-7472beeb9dcf, lk-df67ce7d-eac6-461a-9697-91d6b18f9795, lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56; excerpt; retrieve the complete passage with source.passages)

```text
3.4.5.5 | De producenten van batterijen en accu's zorgen ervoor, in het bijzonder door middel van voorlichtingscampagnes, dat de eindgebruikers volledig worden geïnformeerd over: 1° de potentiële effecten van in batterijen en accu's gebruikte stoffen op het milieu en de menselijke gezondheid; 2° de wenselijkheid dat afgedankte batterijen en accu's niet als ongesorteerd huishoudelijk en vergelijkbaar afval worden weggegooid, en dat wordt deelgenomen aan de gescheiden inzameling ervan, om de verwerking en recycling te vergemakkelijken; 3° de voor hen beschikbare inzamelings- en recyclingsystemen; 4° hun rol bij de recycling van afgedankte batterijen en accu's; 5° de betekenis van het symbool van de doorgestreepte vuilnisbak op wieltjes en van de chemische symbolen Hg, Cd en Pb.
3.4.5.5/1, eerste lid | De producenten van batterijen en accu's worden eenmalig geregistreerd en krijgen bij registratie een registratienummer toegekend. Voor de registratie stellen de producenten de volgende gegevens ter beschikking van de OVAM of van de organisatie die ze daarvoor hebben aangewezen: 1° de naam van de producent en, in voorkomend geval, de commerciële benamingen waaronder hij zijn activiteiten ontplooit; 2° de adres(sen) van de producent: postcode en plaats, straatnaam en huisnummer, land, URL en telefoonnummer, alsook, in voorkomend geval, de contactpersoon, het fax en het e-mailadres van de producent; 3° de vermelding van het type batterijen of accu's dat door de producent op de markt wordt gebracht: draagbare batterijen en accu's, industriële batterijen en accu's of autobatterijen en -accu's; 4° de informatie over de wijze waarop de producent zijn verantwoordelijkheden nakomt: met een individuele of een collectieve regeling; 5° de datum van de registratieaanvraag; 6° de nationale identificatiecode van de producent, inclusief Europees belastingnummer of nationaal belastingnummer van de producent (facultatief); 7° de verklaring dat de verstrekte informatie waarheidsgetrouw is.
3.4.5.5/1, tweede lid | Bij wijziging van de geregistreerde gegevens moeten de producenten van batterijen en accu's de OVAM of de organisatie die is aangewezen voor de uitvoering van de registratie, daarvan uiterlijk een maand na de wijziging op de hoogte brengen. Als producenten niet langer actief zijn, moeten ze zich uitschrijven uit het register met een kennisgeving aan de OVAM of aan de organisatie die is aangewezen om van de registratie uit te voeren.
3.4.5.6 | De producenten van batterijen en accu's of de organisatie die zij hiervoor hebben aangeduid, stellen voor 1 april van elk jaar de volgende gegevens over het voorgaande kalenderjaar ter beschikking van de OVAM: 1° de totale hoeveelheid batterijen en accu's, uitgedrukt in kilogram, die in het Vlaamse Gewest op de markt werd gebracht, opgesplitst in de categorieën draagbare, industriële en autobatterijen en -accu's en de volgende soorten: a) zink-bruinsteenbatterijen en -accu's; b) alkali-mangaanbatterijen en -accu's; c) zilveroxidebatterijen en -accu's; d) zink-luchtbatterijen en -accu's; e) primaire lithiumbatterijen en -accu's; f) nikkel-cadmiumbatterijen en -accu's; g) loodhoudende batterijen en -accu's; h) nikkelmetaalhydride batterijen en -accu's; i) herlaadbare lithiumbatterijen en -accu's; j) overige batterijen en -accu's; 2° de totale hoeveelheid afgedankte batterijen en accu's, uitgedrukt in kilogram, die in het kader van de uitoefening van de aanvaardingsplicht werd ingezameld, opgesplitst in de volgende soorten: a) afgedankte knoopcellen; b) afgedankte alkali-mangaan- en zink-bruinsteenbatterijen en -accu's en andere vergelijkbare afgedankte batterijen en accu's; c) afgedankte primaire lithiumbatterijen en -accu's; d) afgedankte nikkel-cadmiumbatterijen en -accu's; e) afgedankte loodbatterijen en accu's; f) afgedankte nikkel-metaalhydridebatterijen en -accu's; g) afgedankte herlaadbare lithiumbatterijen en -accu's; h) andere afgedankte batterijen en accu's. i) het inzamelpercentage voor draagbare batterijen en accu's, met vermelding van de berekeningswijze en de wijze waarop de benodigde gegevens voor de berekening van het inzamelpercentage zijn verkregen; 3° de inrichtingen en de wijze waarop de ingezamelde batterijen en accu's werden verwerkt of werden voorbereid voor hergebruik of opnieuw werden gebruikt als batterij of accu in eenzelfde of een andere toepassing; 4° het gehaalde recyclageniveau voor loodzuurbatterijen en accu's, nikkel-cadmiumbatterijen en -accu's, en andere afgedankte batterijen en accu's : hoeveelheid ingezamelde batterijen waarop recycling is toegepast; 5° het recyclagepercentage voor loodzuurbatterijen en -accu's, nikkel-cadmiumbatterijen en -accu's, en andere afgedankte batterijen en accu's, berekend overeenkomstig Verordening (EG) 493/2012 van 11 juni 2012 houdende nadere bepalingen voor de berekening van de recyclingrendementen van de recyclingprocessen van afgedankte batterijen en accu's overeenkomstig Richtlijn 2006/66/EG van het Europees Parlement en de Raad; 6° een overzicht van de acties voor preventie en de acties om gebruikte batterijen in eenzelfde of andere toepassing opnieuw op de markt te brengen.
3.4.6.4, eerste lid | De eindverkoper en de tussenhandelaar van olie of de organisatie die hiervoor is aangeduid, bezorgen de OVAM voor 1 juli van elk jaar een overzicht van de totale hoeveelheid afvalolie, uitgedrukt in liter, die in het kader van de uitoefening van de aanvaardingsplicht in ontvangst werd genomen gedurende het voorgaande kalenderjaar.
3.4.6.4, tweede lid | De producent van olie of de organisatie die hij hiervoor heeft aangeduid, stelt voor 1 juli van elk jaar de volgende gegevens over het voorgaande kalenderjaar ter beschikking van de OVAM: 1° de totale hoeveelheid olie, uitgedrukt in liter, die in het Vlaamse Gewest op de markt is gebracht; 2° de totale hoeveelheid afvalolie, uitgedrukt in liter, die in het kader van de uitoefening van de aanvaardingsplicht werd ingezameld. Hij geeft daarbij op een gemotiv
[... 10251 more characters]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-eca84831ece0a920659eb2c4 (cited by lk-2816c764-e991-4b19-9c28-7472beeb9dcf, lk-df67ce7d-eac6-461a-9697-91d6b18f9795, lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56; excerpt; retrieve the complete passage with source.passages)

```text
[... 2163 characters before]
oden diensten; 5° een beschrijving van de afgifteprocedures en van het tariefsysteem; 6° een beschrijving van de procedures voor het melden van vermeende tekortkomingen van havenontvangstvoorzieningen.
5.2.12.3., § 1, eerste lid | De natuurlijke persoon of rechtspersoon, vermeld in artikel 5.2.12.1, stelt voor 1 april van elk jaar de volgende gegevens over het voorgaande kalenderjaar ter beschikking van de OVAM: 1° de hoeveelheid ingezamelde gebruikte dierlijke en plantaardige vetten en oliën van huishoudelijke oorsprong; 2° de inrichtingen waar en de wijze waarop de ingezamelde gebruikte dierlijke en plantaardige vetten en oliën van huishoudelijke oorsprong zijn verwerkt.
5.3.8.2, derde lid, eerste zin | De kabel- en leidingbeheerder informeert de beheerder van het openbaar domein over de initiatieven en maatregelen, die overeenkomstig het eerste lid worden genomen en over de termijn waarbinnen die worden uitgevoerd.
5.4.2, eerste zin | De eigenaar van een toegankelijke constructie met risicobouwjaar hoeft niet te beschikken over een geldig asbestinventarisattest als de grondoppervlakte van die constructie kleiner is dan 20 m2.
5.4.15, tweede lid, tweede zin | Bij gewijzigde toestand vraagt de eigenaar een nieuw asbestinventarisattest aan binnen een termijn van één jaar na de vaststelling van de wijziging.
6.1.1.6, §2, vierde lid, tweede zin | De keuringsinstelling stelt het verslag van elke keuring binnen twee maanden na de keuring elektronisch ter beschikking van de OVAM.
6.1.2.4, eerste lid, eerste zin | Elke wijziging in de geregistreerde gegevens wordt elektronisch aan de OVAM meegedeeld.
6.1.3.4, eerste lid, eerste zin | Elke wijziging in de geregistreerde gegevens wordt elektronisch aan de OVAM meegedeeld.
6.2.3 | De kennisgever kan de kennisgevingen die betrekking hebben op de uitvoer van afvalstoffen op de volgende manieren indienen bij de OVAM: 1° de kennisgever kan de originele kennisgeving, met minstens één afschrift ervan, per post naar de OVAM sturen. Als er doorvoerlanden zijn, wordt er voor elk doorvoerland een exemplaar toegevoegd. De informatie-uitwisseling tussen de kennisgever en de OVAM in het kader van de behandeling van de kennisgeving gebeurt dan via post of e-mail; 2° de kennisgever kan, als hij akkoord gaat met de digitale verzending van de bijlagen bij het kennisgevingsdossier en de digitale behandeling van zijn kennisgeving, de bijlagen indienen via het webloket dat de OVAM beschikbaar stelt via haar website. Hij stuurt dan enkel het originele kennisgevingsformulier, het originele vervoersdocument en het originele attest van de bankgarantie, de borgsom of de gelijkwaardige verzekering per post naar de OVAM en laadt de andere bijlagen bij het kennisgevingsformulier op in het webloket. De kennisgever voegt dan geen afschrift en geen extra exemplaar voor elk doorvoerland toe. Elke informatie-uitwisseling tussen de kennisgever en de OVAM in het kader van de behandeling van de kennisgeving gebeurt dan via het webloket; 3° de kennisgever kan, als hij akkoord gaat met de digitale indiening en behandeling van zijn dossier, gebruikmaken van het webloket dat de OVAM via haar website aanbiedt. Het kennisgevingsdocument, het transportdocument, een door de financiële instelling digitaal ondertekende bankgarantie, borgsom of gelijkwaardige verzekering en de nodige bijlagen kunnen dan via het webloket bij de OVAM worden ingediend. Elke informatie-uitwisseling tussen de kennisgever en de OVAM in het kader van de behandeling van de kennisgeving gebeurt dan via het webloket.
7.1.3, eerste lid | Tenzij het anders bepaald is in dit hoofdstuk, zijn de volgende actoren ertoe gehouden afvalstoffen- en materiaalgegevens te verschaffen op eenvoudig verzoek van de OVAM: 1° de inzamelaar, afvalstoffenhandelaar of -makelaar; 2° de inrichtingen voor het verwerken van afvalstoffen; 3° de afvalstoffenproducenten van bedrijfsafvalstoffen; 4° de gemeenten en de verenigingen van gemeenten, belast met afvalstoffenbeheer; 5° de grondstoffenproducent; 6° de grondstoffengebruiker.
7.3.1.2, § 1 | De afvalstoffenproducenten die zijn opgenomen in de selectie, vermeld in artikel 7.3.1.1, eerste lid, brengen verslag uit over de afvalstoffen die in het vorige kalenderjaar geproduceerd zijn. De grondstoffenproducenten die geen vergunde inrichting uitbaten voor de verwerking van afvalstoffen, brengen verslag uit over de grondstoffen die in het vorige kalenderjaar geproduceerd zijn.
7.3.1.2, § 2 | De verslaggeving heeft betrekking op alle bedrijfsafvalstoffen, met uitzondering van de met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen die door of in opdracht van de gemeente zijn ingezameld of opgehaald. De verslaggeving bevat jaartotalen uit het register van geproduceerde afvalstoffen, vermeld in artikel 7.2.1.1. Voor bedrijfsafvalstoffen die in aard, samenstelling, verwerkingswijze, afvalstoffeninzamelaar, afvalstoffenhandelaar of -makelaar of afvalstoffenverwerker verschillen, moeten per exploitatiezetel afzonderlijke totalen worden ingevuld.
7.3.1.2, § 3 | De verslaggeving heeft betrekking op alle geproduceerde grondstoffen. De verslaggeving bevat de jaartotalen uit het uitgaande materialenregister, vermeld in artikel 7.2.2.2. Voor materialen die in aard, samenstelling, toepassingswijze of bestemming verschillen, moeten afzonderlijke totalen worden ingevuld.
7.3.1.3 | De verslaggeving over de productie van bedrijfsafvalstoffen kan verlopen overeenkomstig artikel 2 en 3 van het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag, voor de datum die daarin wordt bepaald, en door middel van het deelformulier "Identificatiegegevens" en, het deelformulier "Afvalstoffenmelding voor producenten" van het integrale milieujaarverslag, waarvan het model als bijlage I bij het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag is gevoegd. De verslaggeving 
[... 258 characters after]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-57adbe842b691d31d3ebb11a (context by lk-2816c764-e991-4b19-9c28-7472beeb9dcf, lk-df67ce7d-eac6-461a-9697-91d6b18f9795, lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56; excerpt; retrieve the complete passage with source.passages)

```text
7.3.2.1 | De gemeentelijke overheden of de verenigingen van gemeenten, belast met het afvalstoffenbeheer, melden driemaandelijks aan de OVAM gegevens over de door hen of in hun opdracht ingezamelde huishoudelijke afvalstoffen en daarmee vergelijkbare bedrijfsafvalstoffen en de inzameling van huishoudelijk restafval door privaatrechtelijke inzamelaars op het grondgebied van de gemeente. De gemeentelijke overheden of de verenigingen van gemeenten, belast met het afvalstoffenbeheer, kunnen de uitvoering van die meldingen geheel of gedeeltelijk delegeren aan andere instanties. Ze brengen de OVAM voor het begin van elk kwartaal op de hoogte van de wijzigingen in die delegaties. Ze blijven wel verantwoordelijk voor de correcte en tijdige melding van de gegevens. Een kwartaal is een periode van drie opeenvolgende kalendermaanden. Het eerste kwartaal van een jaar start op 1 januari van dat jaar, het tweede kwartaal start op 1 april, het derde kwartaal start op 1 juli en het vierde kwartaal start op 1 oktober. De meldingen van inzamelingen die plaats vonden in een hierboven gespecificeerd kwartaal, moeten uiterlijk gedaan worden op de laatste dag van de tweede maand volgend op dat kwartaal.
7.3.2.2, eerste en tweede lid | De driemaandelijkse meldingen, vermeld in artikel 7.3.2.1, worden elektronisch bezorgd aan de OVAM en bevatten kwartaaltotalen of meer gedetailleerde gegevens die samen de kwartaaltotalen vormen, uit het afvalstoffenregister van de afvalstoffen die de gemeente ingezameld heeft of die in opdracht van de gemeente ingezameld zijn, vermeld in artikel 7.2.1.3, en kwartaaltotalen of meer gedetailleerde gegevens die samen de kwartaaltotalen vormen, van het ingezamelde huishoudelijk restafval door privaatrechtelijke inzamelaars op het grondgebied van de gemeente. De driemaandelijkse meldingen van gegevens, vermeld in artikel 7.3.2.1, hebben betrekking op de oorsprong, de aard, de hoeveelheid, de inzamelwijze, de verwerkingswijze en de bestemming van de afvalstoffen. Verder hebben ze betrekking op de identificatie van de melding, de periode waarin de afvalstoffen zijn ingezameld, en, als dat van toepassing is, de identificatie van de inzamelaar, afvalstoffenhandelaar of makelaar.
7.3.3.1 | De geregistreerde inzamelaars, afvalstoffenhandelaars of -makelaars van afvalstoffen melden driemaandelijks aan de OVAM gegevens over de andere afvalstoffen dan huishoudelijke afvalstoffen en met huishoudelijke afvalstoffen vergelijkbare afvalstoffen die ze in het Vlaamse Gewest ingezameld hebben. Ze kunnen de uitvoering van de meldingen delegeren aan een derde partij, maar ze blijven zelf verantwoordelijk voor de tijdige uitvoering van alle meldingen. Een kwartaal is een periode van drie opeenvolgende kalendermaanden. Het eerste kwartaal van een jaar start op 1 januari van dat jaar, het tweede kwartaal start op 1 april, het derde kwartaal start op 1 juli en het vierde kwartaal start op 1 oktober. De meldingen van inzamelingen van afvalstoffen die plaats vonden in een hierboven gespecificeerd kwartaal, moeten uiterlijk gebeuren op de laatste dag van de tweede maand volgend op dat kwartaal.
7.3.3.2, eerste en tweede lid | De driemaandelijkse meldingen, vermeld in artikel 7.3.3.1, worden elektronisch bezorgd aan de OVAM en bevatten kwartaaltotalen of meer gedetailleerde gegevens die samen de kwartaaltotalen vormen, uit de afvalstoffenregisters, vermeld in artikel 7.2.1.2. De driemaandelijkse meldingen van gegevens, vermeld in artikel 7.3.3.1, hebben betrekking op de oorsprong, de aard, de hoeveelheid, de geregistreerde vervoerder, de verwerkingswijze en de bestemming van de ingezamelde afvalstoffen. Verder hebben ze betrekking op de identificatie van de melding en de periode waarin de afvalstoffen zijn ingezameld.
7.3.4.1 | De exploitanten van een vergunde inrichting voor het verwerken van afvalstoffen melden driemaandelijks aan de OVAM gegevens over de door hen geproduceerde grondstoffen. Ze kunnen de uitvoering van de meldingen delegeren aan een derde partij, maar ze blijven zelf verantwoordelijk voor de tijdige uitvoering van alle meldingen. Een kwartaal is een periode van drie opeenvolgende kalendermaanden. Het eerste kwartaal van een jaar start op 1 januari van dat jaar, het tweede kwartaal start op 1 april, het derde kwartaal start op 1 juli en het vierde kwartaal start op 1 oktober. De meldingen van de geproduceerde grondstoffen die afgevoerd werden in een hierboven gespecificeerd kwartaal moeten uiterlijk gebeuren op de laatste dag van de tweede maand volgend op dat kwartaal.
7.3.4.2, eerste en tweede lid | De driemaandelijkse meldingen, vermeld in artikel 7.3.5.1, worden elektronisch bezorgd aan de OVAM en bevatten kwartaaltotalen of meer gedetailleerde gegevens die samen de kwartaaltotalen vormen, uit het materialenregister, vermeld in artikel 7.2.2.2. De driemaandelijkse meldingen van gegevens, vermeld in artikel 7.3.5.1, hebben betrekking op de aard, de hoeveelheid, de toepassingswijze en de bestemming van de geproduceerde grondstoffen. Verder hebben ze betrekking op de identificatie van de melding, de periode waarin de grondstoffen afgevoerd werden, en, als dat van toepassing is, de identificatie van de gebruiker van de grondstoffen.
7.4.2, § 1 | De grondstoffengebruikers die zijn opgenomen in de selectie, vermeld in artikel 7.4.1, eerste lid, brengen respectievelijk verslag uit over de in het vorige kalenderjaar gebruikte grondstoffen.
7.4.2, § 3 | De verslaggeving heeft betrekking op alle gebruikte grondstoffen die zijn opgenomen in de selectie, vermeld in artikel 7.4.1, eerste lid. De verslaggeving bevat de jaartotalen uit het inkomende materialenregister, vermeld in artikel 7.2.2.3. Voor grondstoffen die in aard, samenstelling, toepassingswijze of plaats van herkomst (binnen België het gewest, buiten België het land) verschillen, moeten afzonderlijke totalen worden ingevuld.
7.5.1 | De exploitanten van een vergunde inrichting voor het verwerken van afvalstoffen melden driemaandelijks aan
[... 1708 more characters]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-9b814a6366796b4627e7fb4f (context by lk-2816c764-e991-4b19-9c28-7472beeb9dcf, lk-df67ce7d-eac6-461a-9697-91d6b18f9795, lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56)

```text
ART 4. (vanaf 2026-04-01)
Het verdrag inzake de verzameling, afgifte en inname van afval in de Rijn- en binnenvaart, ondertekend in Straatsburg op 9 september 1996 behoort tot de internationale milieuregelgeving, vermeld in artikel 16.1.1, §1, tweede lid, van het decreet van 5 april 1995.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-03288790f59fac47d915894f (cited by lk-2816c764-e991-4b19-9c28-7472beeb9dcf, lk-df67ce7d-eac6-461a-9697-91d6b18f9795, lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56)

```text
ART 5. (vanaf 2026-04-01)
De lijst van inbreuken in het kader van milieuhandhaving, vermeld in artikel 16.6.6, §1, van het decreet van 5 april 1995, is opgenomen in bijlage 1, die bij dit besluit is gevoegd.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-85cf009726543395cffa4a18 (context by lk-2816c764-e991-4b19-9c28-7472beeb9dcf, lk-df67ce7d-eac6-461a-9697-91d6b18f9795, lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56)

```text
ART 6. (vanaf 2026-04-01)
```

### flemish-dabm-decree-1995 p-e928c9f19b3a897496966bce (context by lk-2816c764-e991-4b19-9c28-7472beeb9dcf, lk-df67ce7d-eac6-461a-9697-91d6b18f9795, lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56)

```text
§1. De Vlaamse Regering bepaalt de lijst van inbreuken voor de Vlaamse regelgeving waarop deze titel van toepassing is. De voormelde lijst bevat een omschrijving van de juridische basis en van de concrete wettelijke verplichting.
De inbreuken, vermeld in het eerste lid, kunnen alleen gedragingen zijn die in strijd zijn met een milieuvoorschrift en die aan al de volgende voorwaarden voldoen:
1° de gedraging betreft geen emissies als vermeld in artikel 16.6.2;
2° de gedraging betreft niet het achterlaten, beheren of overbrengen van afvalstoffen als vermeld in artikel 16.6.3;
3° de gedraging veroorzaakt geen gezondheidsschade of de dood;
4° de gedraging houdt geen schending in van de verplichting om te beschikken over een milieuvergunning, een omgevingsvergunning voor de exploitatie van een ingedeelde inrichting of activiteit, of een erkenning;
5° de gedraging houdt geen schending in van de verplichting om een veiligheids-rapport of een milieueffectrapport op te maken.
```

### flemish-dabm-decree-1995 p-77dfa1b9752c21bcd7357a64 (cited by lk-2816c764-e991-4b19-9c28-7472beeb9dcf, lk-df67ce7d-eac6-461a-9697-91d6b18f9795, lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56)

```text
§2. De inbreuken, vermeld in paragraaf 1, eerste lid, worden gesanctioneerd met een bestuurlijke geldboete van 50 euro tot 400.000 euro.
```

### flemish-dabm-decree-1995 p-e4a4d481b0eb47d8cf9f8d15 (context by lk-2816c764-e991-4b19-9c28-7472beeb9dcf, lk-df67ce7d-eac6-461a-9697-91d6b18f9795, lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56)

```text
ART. 16.6.7. (vanaf 2026-04-01)
...
```

### flemish-vlarema-2012 p-867f74acdd7bc689d2ffdc24 (context by lk-2816c764-e991-4b19-9c28-7472beeb9dcf)

```text
De vervoerder van afvalstoffen registreert zich elektronisch bij de OVAM. Daarvoor maakt hij gebruik van het webloket registraties van de OVAM, dat ter beschikking wordt gesteld via de website van de OVAM.
De OVAM brengt de vervoerder van afvalstoffen op de hoogte van de correcte registratie via een melding in het webloket registraties van de OVAM. Zolang de aanvrager geen elektronische melding ontvangt, moet de aanvraag beschouwd worden als niet ingediend.
De registratie geldt voor een periode van tien jaar.
```

### flemish-vlarema-2012 p-5e18ce4fe9471b877a7668d0 (cited by lk-2816c764-e991-4b19-9c28-7472beeb9dcf)

```text
Elke wijziging in de geregistreerde gegevens wordt elektronisch aan de OVAM meegedeeld. Daarvoor maakt de geregistreerde vervoerder gebruik van het webloket registraties van de OVAM. Die registratietoepassing wordt ter beschikking gesteld via de website van de OVAM. De OVAM past de gewijzigde gegevens in het register van geregistreerde vervoerders aan.
De registratie kan niet aan derden worden doorgegeven.
Bij stopzetting van de activiteiten kan de geregistreerde vervoerder van afvalstoffen op zijn verzoek de registratie opheffen. De vervoerder wordt dan verwijderd uit het register van geregistreerde vervoerders. De geregistreerde vervoerder meldt de stopzetting van de activiteiten elektronisch aan de OVAM. Daarvoor maakt hij gebruik van het webloket registraties van de OVAM. Die registratietoepassing wordt ter beschikking gesteld via de website van de OVAM.
```

### flemish-vlarema-2012 p-b0b92d31a0278a6a394dd7e0 (context by lk-2816c764-e991-4b19-9c28-7472beeb9dcf)

```text
De aanvraag tot registratie als inzamelaar, afvalstoffenhandelaar of -makelaar moet de volgende gegevens bevatten :
1° administratieve gegevens : naam, straat en nummer, postnummer en gemeente, land, telefoonnummer, faxnummer, contactpersoon, e-mailadres, voor Belgische ondernemingen het ondernemingsnummer en voor buitenlandse ondernemingen het btw-nummer;
2° vermelding van de afvalstoffen die ingezameld zijn of waarin gehandeld of gemakeld wordt;
3° verklaring: de aanvrager verklaart dat de door hem verstrekte inlichtingen volledig en correct zijn, en dat hij kennisneemt van de vervoersvoorwaarden en de algemene en specifieke voorwaarden voor inzamelaars, afvalstoffenhandelaars of -makelaars.
```

### flemish-permit-free-acts-decree-2010-07-16 p-c05ab76186f3e24bedc530ce (context by lk-2e8a6068-877a-4b31-9d1f-92be269b39e1, lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Art. 3.2.De vrijstelling, vermeld in artikel 3.1, geldt enkel als de handelingen voldoen aan de volgende voorwaarden :
1° [2 de handelingen, vermeld in [4 artikel 3.1, 1° tot en met 5°]4 en [3 7° /2 tot en met 13°]3, worden volledig uitgevoerd binnen een straal van 30 meter van [3 het betrokken hoofdzakelijk]3 vergund of vergund geacht gebouw;]2
2° er wordt geen vergunningsplichtige functiewijziging uitgevoerd.
3° [2 ...]2;
[4 4° de handelingen, vermeld in artikel 3.1, 2°, 2/1°, 3°, c) en d), van dit besluit, worden niet uitgevoerd:
a) in gebieden die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen conform artikel 11 van de overeenkomst inzake de bescherming van het cultureel en natuurlijk erfgoed van de wereld, opgemaakt in Parijs op 16 november 1972;
b) voor gebouwen die opgenomen zijn in de vastgestelde inventaris van bouwkundig erfgoed, vermeld in artikel 4.1.1. van het Onroerenderfgoedbesluit van 16 mei 2014, maar niet beschermd zijn]4.
----------
(1)<BVR 2015-02-27/14, art. 7, 006; Inwerkingtreding : 01-05-2015>
(2)<BVR 2016-07-15/42, art. 9, 008; Inwerkingtreding : 29-09-2016>
(3)<BVR 2024-06-07/26, art. 6, 021; Inwerkingtreding : 24-08-2024>
(4)<BVR 2026-02-06/03, art. 5, 023; Inwerkingtreding : 01-03-2026>
HOOFDSTUK 4. - Handelingen in industriegebied
```

### flemish-permit-free-acts-decree-2010-07-16 p-236bb62c07b42eac8ea5d508 (cited by lk-2e8a6068-877a-4b31-9d1f-92be269b39e1)

```text
Art. 4.1.[1 [2 Een omgevingsvergunning voor stedenbouwkundige handelingen]2 is niet nodig voor de plaatsing van constructies als aan al de volgende voorwaarden voldaan is:
1° het betreft geen gebouwen of verhardingen;
2° de constructies staan in functie van de bestaande industrie en bedrijvigheid;
3° de constructies worden opgericht binnen een straal van:
a) vijftig meter van [3 het betrokken hoofdzakelijk]3 vergund of vergund geacht gebouw [3 of de betrokken hoofdzakelijk]3 vergund of vergund geachte verharding als ze liggen binnen een afgebakend zeehavengebied;
b) dertig meter van [3 de betrokken hoofdzakelijk]3 vergund of vergund geacht gebouw in overige gebieden;
4° de constructies zijn niet hoger dan:
a) twintig meter als ze liggen binnen een afgebakend zeehavengebied;
b) tien meter in overige gebieden;
5° [4 de totale oppervlakte van de van vergunning vrijgestelde constructies is niet groter dan:
a) 300 vierkante meter per projectzone als de constructies binnen een afgebakend zeehavengebied liggen;
b) 200 vierkante meter per projectzone in andere gebieden dan de gebieden vermeld in punt a)]4;
6° de constructies liggen op minstens:
a) dertig meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;
b) vijf meter van alle perceelsgrenzen;
7° de bereikbaarheid voor hulpdienstvoertuigen met inbegrip van brandweerwagens mag niet verminderd worden;
8° er is voldaan aan de bepalingen van artikel 4.4.]1
----------
(1)<BVR 2016-07-15/42, art. 10, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2015-11-27/29, art. 668, 009; Inwerkingtreding : 23-02-2017>
```

### flemish-permit-free-acts-decree-2010-07-16 p-8d9f5c361efa5e4b5b131b6d (context by lk-2e8a6068-877a-4b31-9d1f-92be269b39e1)

```text
(3)<BVR 2024-06-07/26, art. 7, 021; Inwerkingtreding : 24-08-2024>
(4)<BVR 2026-02-06/03, art. 6, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-f9d51ed3810aca06b209473a (cited by lk-2e8a6068-877a-4b31-9d1f-92be269b39e1)

```text
Art. 4.2.[1 Een [2 ...]2 omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het aanleggen van verhardingen als aan al de volgende voorwaarden voldaan is:
1° de verhardingen staan in functie van de bestaande industrie en bedrijvigheid;
2° voor de plaats waar de verhardingen worden aangelegd bestaat een bijzonder plan van aanleg of ruimtelijk uitvoeringsplan;
3° de verhardingen worden aangelegd binnen een straal van:
a) vijftig meter van een hoofdzakelijk vergund of vergund geacht gebouw of hoofdzakelijk vergund of vergund geachte verharding als ze liggen binnen een afgebakend zeehavengebied;
b) dertig meter van een hoofdzakelijk vergund of vergund geacht gebouw in overige gebieden;
4° [3 de grondoppervlakte van de van vergunning vrijgestelde verharding is beperkt tot maximaal 100% van de al vergunde grondoppervlakte van de verharding en is niet groter dan:
a) 500 vierkante meter per projectzone als de verhardingen binnen een afgebakend zeehavengebied liggen;
b) 200 vierkante meter per projectzone in andere gebieden dan de gebieden vermeld in punt a)]3;
5° de verhardingen liggen op minstens:
a) tien meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;
b) drie meter van alle perceelsgrenzen;.
6° er is voldaan aan de bepalingen van artikel 4.4.]1
----------
(1)<BVR 2017-07-15/42, art. 12, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2018-09-28/07, art. 10, 012; Inwerkingtreding : 22-11-2018>
(3)<BVR 2026-02-06/03, art. 7, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-e586142a503bf3c9bab36661 (cited by lk-2e8a6068-877a-4b31-9d1f-92be269b39e1)

```text
Art. 4.3.[1 Een [2 ...]2 omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het oprichten van gebouwen als aan al de volgende voorwaarden voldaan is:
1° het gebouw heeft de functie industrie en bedrijvigheid, staat in relatie tot de bestaande industrie en bedrijvigheid en betreft geen bedrijfswoning;
2° voor de plaats waar het gebouw wordt opgericht bestaat een bijzonder plan van aanleg of ruimtelijk uitvoeringsplan;
3° het gebouw wordt opgericht binnen een straal van:
a) vijftig meter van een hoofdzakelijk vergund of vergund geacht gebouw als het ligt binnen een afgebakend zeehavengebied;
b) dertig meter van een hoofdzakelijk vergund of vergund geacht gebouw in overige gebieden;
4° in het geval het gebouw aangebouwd wordt aan een bestaand, vergund geacht of vergund gebouw, blijven de voorwaarden met betrekking tot brandcompartimentering van toepassing; zoniet bedraagt de afstand tussen het gebouw en andere gebouwen minstens vijf meter;
5° [3 de grondoppervlakte van de van vergunning vrijgestelde gebouwen is beperkt tot maximaal 100% van de al vergunde grondoppervlakte van de gebouwen en is niet groter dan:
a) 500 vierkante meter per projectzone als de gebouwen liggen binnen een afgebakend zeehavengebied;
b) 100 vierkante meter per projectzone in andere gebieden dan de gebieden vermeld in punt a)]3;
6° het gebouw ligt op minstens:
a) dertig meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;
b) vijf meter van alle perceelsgrenzen;
7° het gebouw is niet hoger dan:
a) één bouwlaag en twintig meter als het ligt binnen een afgebakend zeehavengebied;
b) één bouwlaag en tien meter in overige gebieden;
8° de bereikbaarheid voor hulpdienstvoertuigen met inbegrip van brandweerwagens mag niet verminderd worden;
9° de brandbelasting van het gebouw bedraagt minder dan 350 MJ/m2;
10° er is voldaan aan de bepalingen van artikel 4.4.]1
----------
```

### flemish-permit-free-acts-decree-2010-07-16 p-999d1597d3f5001aec0d828a (context by lk-2e8a6068-877a-4b31-9d1f-92be269b39e1)

```text
(1)<Ingevoegd bij BVR 2016-07-15/42, art. 12, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2018-09-28/07, art. 11, 012; Inwerkingtreding : 22-11-2018>
(3)<BVR 2026-02-06/03, art. 8, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-8480e827bb4a07e1d8e9a372 (cited by lk-2e8a6068-877a-4b31-9d1f-92be269b39e1)

```text
Art. 4.4.[1 De vrijstellingen, vermeld in de artikelen 4.1, 4.2, en 4.3, gelden alleen als de handelingen voldoen aan al de volgende voorwaarden:
1° ze zijn gelegen in een industriegebied in de ruime zin;
2° ze liggen niet voor de rooilijn;
3° ze liggen niet in een zone uit het netwerk voor ecologische infrastructuur zoals aangeduid in een managementplan of soortenbeschermingsprogramma opgesteld ter uitvoering van de artikelen 50septies of 51 van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
4° ze gaan niet gepaard met een ontbossing;
5° ze zijn niet strijdig met stedenbouwkundige voorschriften.]1
[2 "6° het hemelwater dat op de constructies valt, [3 wordt niet afgevoerd van het eigen terrein]3.]2
----------
(1)<Ingevoegd bij BVR 2016-07-15/42, art. 13, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2023-02-10/14, art. 15, 019; Inwerkingtreding : 02-10-2023>
(3)<BVR 2024-06-07/26, art. 8, 021; Inwerkingtreding : 24-08-2024>
HOOFDSTUK 5. [1 - Land- en tuinbouw]1
----------
(1)<BVR 2014-01-17/15, art. 4, 004; Inwerkingtreding : 28-02-2014>
[1 Art. 5.1.][1 Een [3 omgevingsvergunning voor stedenbouwkundige handelingen]3 is niet nodig voor de plaatsing van de volgende zaken, voor zover ze niet liggen in ruimtelijk kwetsbaar gebied, met uitzondering van parkgebied :
1° constructies met een maximale hoogte van 3,5 meter, als ze dienen voor de teelt of bescherming van landbouwgewassen en na de oogst worden verwijderd;
[2 1/1° constructies, met uitzondering van hagelkanonnen, glasconstructies en gebouwen, met een maximale hoogte van 3,5 meter of tot maximaal 1,5 meter boven de teelt, als aan al de volgende voorwaarden is voldaan:
a) ze dienen voor de teelt of bescherming van landbouwgewassen;
b) het hemelwater wordt opgevangen en hergebruikt of [5 wordt niet afgevoerd van het eigen terrein]5;
c) de constructies zijn niet gelegen in [4 een van de volgende gebieden:
```

### flemish-permit-free-acts-decree-2010-07-16 p-9ea61b9b53b4a54371e22903 (context by lk-2e8a6068-877a-4b31-9d1f-92be269b39e1, lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
1) [5 ...]5 ;
2) een gebied dat erosiegevoelig is;
3) een gebied met middelgrote kans op overstromingen]4;]2
2° open afsluitingen of open afsluitingen met dwarslatten met een maximale hoogte van 2 meter;
3° [6 schuilhokken voor weidedieren. De schuilhokken hebben een maximale hoogte van drie meter. De totale oppervlakte per aaneengesloten groep van percelen in één eigendom is beperkt tot 80 vierkante meter. Als gedurende een periode van vijf opeenvolgende jaren geen weidedieren worden gehouden op de weide, wordt het schuilhok, dat na 1 januari 2026 met toepassing van deze vrijstelling wordt geplaatst, verwijderd]6]1;
[2 4° het aanleggen van een dam uit plantaardige materialen langs de stroomafwaartse perceelsgrens van een erosiegevoelig perceel, op voorwaarde dat de hoogte van de dam beperkt is tot een meter boven het maaiveld.]2
----------
(1)<BVR 2014-01-17/15, art. 5, 004; Inwerkingtreding : 28-02-2014>
(2)<BVR 2016-07-15/42, art. 14, 008; Inwerkingtreding : 29-09-2016>
(3)<BVR 2015-11-27/29, art. 669, 009; Inwerkingtreding : 23-02-2017>
(4)<BVR 2022-11-25/07, art. 19, 018; Inwerkingtreding : 01-01-2023>
(5)<BVR 2024-06-07/26, art. 9, 021; Inwerkingtreding : 24-08-2024>
(6)<BVR 2026-02-06/03, art. 11, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-vlarem-ii-1995 p-2c9047916b07c128dbfefba0 (context by lk-a94fcee1-aacf-48ce-923f-0cdfc153dff8)

```text
§ 3. In geval van schending van een milieuvoorwaarde inzake geïntegreerde preventie en bestrijding van verontreiniging, inzake voorkoming of beperking van emissies in lucht, water en bodem of inzake voorkoming van het ontstaan van afvalstoffen, brengt de exploitant van een inrichting die onder het toepassingsgebied valt van de richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies en emissies uit de veehouderij (geïntegreerde preventie en bestrijding van verontreiniging), de toezichthouder daarvan onmiddellijk op de hoogte en treft de exploitant onmiddellijk de nodige maatregelen om ervoor te zorgen dat op een zo kort mogelijke termijn weer aan de geschonden milieuvoorwaarde wordt voldaan.
Als de werking van infrastructuur voor afvalwater, in geval van indirecte lozing, of een al dan niet grensoverschrijdende drinkwaterbron nadelig kan worden beïnvloed, waarschuwt de exploitant bovendien, als die bij de exploitant bekend is, onmiddellijk de beheerder van de installatie in kwestie met opgave van de maatregelen die zijn getroffen om de schadelijke gevolgen van de verontreiniging voor de mens en het milieu af te wenden of te herstellen.
Als de schending van een milieuvoorwaarde, vermeld in het eerste lid, een direct gevaar voor de menselijke gezondheid oplevert of als ze onmiddellijke en aanzienlijk nadelige gevolgen voor het milieu dreigt te hebben, stopt de exploitant de exploitatie van de inrichting, vermeld in het eerste lid, of het deel ervan onmiddellijk, tenzij de door de exploitant genomen maatregelen vermeld in het eerste lid en de eventuele aanvullende door de toezichthouder opgelegde maatregelen waarborgen dat op een zo kort mogelijke termijn weer aan de geschonden milieuvoorwaarde wordt voldaan.
```

### flemish-vlarem-ii-1995 p-0ab6e9ae32706fd01536c7e4 (cited by lk-a94fcee1-aacf-48ce-923f-0cdfc153dff8)

```text
ART. 4.1.8.1. (vanaf 2026-11-03)
```

### flemish-vlarem-ii-1995 p-d6bd304a5dc71b13e1501ae1 (context by lk-a94fcee1-aacf-48ce-923f-0cdfc153dff8)

```text
§ 1. De bepalingen van deze afdeling zijn getroffen ter gedeeltelijke uitvoering van titel III van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
De bepalingen van deze afdelingen zijn van toepassing op :
1° een ingedeelde inrichting of activiteit, ingedeeld in de eerste klasse waarvoor verplichtingen inzake zelfcontrole gelden die voortkomen uit de omgevingsvergunning;
2° een ingedeelde inrichting of activiteit waarvan de totale emissie die afkomstig is van de inrichtingen of activiteiten voor ten minste één relevante verontreinigende stof in het beschouwde jaar groter is dan de drempelwaarden, vermeld in de overzichtstabel van verontreinigende stoffen in de deelformulieren «Luchtemissies » en « Wateremissies » van het integrale milieujaarverslag waarvan het model is gevoegd als bijlage I bij het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag. Voor de lozing van afvalwater, ongeacht of dat wordt afgevoerd voor zuivering in externe afvalwaterzuiveringsinstallaties, geldt de verplichting pas vanaf een vergund of werkelijk geloosd debiet van meer dan 1 m3 per uur, 10 m3 per dag en/of 250 m3 per maand. Ingeval het werkelijk geloosde debiet maar niet het vergunde debiet onder dit minimumdrempel ligt, moet het werkelijk geloosde debiet gestaafd worden aan de hand van debietmetingen. Als de totale emissie alleen met een bepaalde onzekerheidsmarge bekend is, moet het maximum binnen de onzekerheidsmarge vergeleken worden met die drempelwaarden om uit te maken of de bepalingen van deze afdeling van toepassing zijn op de inrichting;
3° een ingedeelde inrichting of activiteit met een totaal finaal energiegebruik van tenminste 0,1 petajoule per jaar;
4° een ingedeelde inrichting of activiteit waarvan een of meer inrichtingen of activiteiten aangeduid zijn met een M1 of M2 in de zesde kolom van de indelingslijst;
5° een ingedeelde inrichting of activiteit met een opslagcapaciteit voor stuivende stoffen van meer dan 50.000 m2 grondoppervlakte, inrichtingen met een gemiddelde overslaghoeveelheid van stuivende stoffen over de drie voorgaande kalenderjaren van meer dan 700 000 ton per jaar en inrichtingen met een verwachte overslaghoeveelheid van stuivende stoffen van meer dan 700 000 ton per jaar.
```

### flemish-vlarem-ii-1995 p-eb3537e571214dd8a41c2adb (cited by lk-a94fcee1-aacf-48ce-923f-0cdfc153dff8)

```text
§ 2. Als een ingedeelde inrichting of activiteit overeenkomstig §1, tweede lid, 2°, de drempelwaarde van de bijlage bij het besluit van de Vlaamse regering van 2 april 2004 tot invoering van het integrale milieujaarverslag voor ten minste één parameter overschrijdt, blijven de bepalingen van deze afdeling gedurende de drie daaropvolgende jaren van toepassing, tenzij de verlaging van de emissies beneden de drempelwaarden wordt bewerkstelligd door een permanente saneringsmaatregel. De exploitant moet daarvan het bewijs kunnen leveren aan de toezicht­houdende overheid die de termijn maximaal kan ver­korten tot 2 jaar.
```

### flemish-vlarem-ii-1995 p-d1f185c01fc22afd4de66555 (context by lk-a94fcee1-aacf-48ce-923f-0cdfc153dff8)

```text
§ 3. De toezichthoudende over­heid kan een exploitant verzoeken om aan te tonen dat de ingedeelde inrich­ting of activiteit al of niet onder de toepassing van deze afdeling valt.
```

### flemish-industrial-emissions-decree-2026-10-01 p-57dc7480cc266a05956efa14 (context by lk-a94fcee1-aacf-48ce-923f-0cdfc153dff8)

```text
Art. 12. In artikel 4.1.5.1 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 3 mei 2019, worden de volgende wijzigingen aangebracht:
1° aan paragraaf 1 wordt een tweede lid toegevoegd, dat luidt als volgt:
"Monitoringresultaten worden op zodanige wijze geregistreerd, verwerkt en gepresenteerd dat de bevoegde autoriteit de naleving van de vergunningsvoorwaarden eenvoudig kan controleren.";
2° paragraaf 3 wordt vervangen door wat volgt:
" § 3. In geval van schending van een milieuvoorwaarde inzake geïntegreerde preventie en bestrijding van verontreiniging, inzake voorkoming of beperking van emissies in lucht, water en bodem of inzake voorkoming van het ontstaan van afvalstoffen, brengt de exploitant van een inrichting die onder het toepassingsgebied valt van de richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies en emissies uit de veehouderij (geïntegreerde preventie en bestrijding van verontreiniging), de toezichthouder daarvan onmiddellijk op de hoogte en treft de exploitant onmiddellijk de nodige maatregelen om ervoor te zorgen dat op een zo kort mogelijke termijn weer aan de geschonden milieuvoorwaarde wordt voldaan.
Als de werking van infrastructuur voor afvalwater, in geval van indirecte lozing, of een al dan niet grensoverschrijdende drinkwaterbron nadelig kan worden beïnvloed, waarschuwt de exploitant bovendien, als die bij de exploitant bekend is, onmiddellijk de beheerder van de installatie in kwestie met opgave van de maatregelen die zijn getroffen om de schadelijke gevolgen van de verontreiniging voor de mens en het milieu af te wenden of te herstellen.
Als de schending van een milieuvoorwaarde, vermeld in het eerste lid, een direct gevaar voor de menselijke gezondheid oplevert of als ze onmiddellijke en aanzienlijk nadelige gevolgen voor het milieu dreigt te hebben, stopt de exploitant de exploitatie van de inrichting, vermeld in het eerste lid, of het deel ervan onmiddellijk, tenzij de door de exploitant genomen maatregelen vermeld in het eerste lid en de eventuele aanvullende door de toezichthouder opgelegde maatregelen waarborgen dat op een zo kort mogelijke termijn weer aan de geschonden milieuvoorwaarde wordt voldaan.".
```

### flemish-industrial-emissions-decree-2026-10-01 p-dcd1062d42c0ce1370720f92 (cited by lk-a94fcee1-aacf-48ce-923f-0cdfc153dff8)

```text
Art. 13. In artikel 4.1.8.1 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 26 juni 1996 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 juni 2023, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1 wordt in het eerste lid tussen de woorden "getroffen ter" en de zinsnede "uitvoering van titel III van het decreet van 5 april 1995" het woord "gedeeltelijke" ingevoegd;
2° in paragraaf 1, tweede lid, wordt punt 1° opnieuw opgenomen in de volgende lezing:
"1° een ingedeelde inrichting of activiteit, ingedeeld in de eerste klasse waarvoor verplichtingen inzake zelfcontrole gelden die voortkomen uit de omgevingsvergunning;";
3° in paragraaf 1, tweede lid, wordt in punt 2° de zinsnede "elke ingedeelde inrichting of activiteit, die al dan niet deel uitmaakt van een milieutechnische eenheid, waarvan de totale emissie, afkomstig van de inrichtingen of activiteiten" vervangen door de woorden "een ingedeelde inrichting of activiteit waarvan de totale emissie die afkomstig is van de inrichtingen of activiteiten";
4° in paragraaf 1, tweede lid, worden in punt 3° de woorden "alle inrichtingen" vervangen door de woorden "een ingedeelde inrichting of activiteit";
5° in paragraaf 1, tweede lid, wordt punt 4° vervangen door wat volgt:
"4° een ingedeelde inrichting of activiteit waarvan een of meer inrichtingen of activiteiten aangeduid zijn met een M1 of M2 in de zesde kolom van de indelingslijst;";
6° in paragraaf 1, tweede lid, wordt in punt 5° het woord " inrichtingen" vervangen door de woorden "een ingedeelde inrichting of activiteit";
7° in paragraaf 2 wordt de zin "Indien, overeenkomstig § 1, 2° de drempelwaarde voor ten minste één parameter overschreden is, dan blijven de bepalingen van deze afdeling gedurende de drie daaropvolgende jaren van toepassing op de inrichting en op de betrokken milieutechnische eenheid tenzij de verlaging van de emissies beneden de drempelwaarden wordt bewerkstelligd door een permanente saneringsmaatregel." vervangen door de zin "Als een ingedeelde inrichting of activiteit overeenkomstig § 1, tweede lid, 2°, de drempelwaarde van de bijlage bij het besluit van de Vlaamse regering van 2 april 2004 tot invoering van het integrale milieujaarverslag voor ten minste één parameter overschrijdt, blijven de bepalingen van deze afdeling gedurende de drie daaropvolgende jaren van toepassing, tenzij de verlaging van de emissies beneden de drempelwaarden wordt bewerkstelligd door een permanente saneringsmaatregel.";
8° paragraaf 3 wordt vervangen door wat volgt:
" § 3. De toezichthoudende overheid kan een exploitant verzoeken om aan te tonen dat de ingedeelde inrichting of activiteit al of niet onder de toepassing van deze afdeling valt.";
9° paragraaf 3bis wordt opgeheven;
10° in paragraaf 4 wordt de zinsnede "van het deelformulier " Luchtemissies " en het deelformulier " Wateremissies "" opgeheven;
11° in paragraaf 4 worden de woorden "moet er optimaal gebruik worden gemaakt" vervangen door de woorden "wordt er optimaal gebruikgemaakt".
```

### flemish-industrial-emissions-decree-2026-10-01 p-49d53191dccdae7fa7027151 (context by lk-a94fcee1-aacf-48ce-923f-0cdfc153dff8)

```text
Art. 14. Artikel 4.1.8.2 van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 2 april 2004, wordt vervangen door wat volgt:
"Art. 4.1.8.2. § 1. De exploitant van een ingedeelde inrichting of activiteit als vermeld in artikel 4.1.8.1, vult jaarlijks in het jaar dat volgt op het kalenderjaar waarop het jaarverslag betrekking heeft, het milieujaarverslag in via de digitale rapporteringstoepassing.
§ 2. De exploitant van een ingedeelde inrichting of activiteit als vermeld in artikel 4.1.8.1, § 1, 1°, dient in het eerste jaar na de opstart van de bedrijvigheid een milieujaarverslag in. Andere ingedeelde inrichtingen of activiteiten als vermeld in artikel 4.1.8.1, § 1, die nieuw in bedrijf worden genomen, dienen in het jaar dat volgt op het eerste volledige kalenderjaar van bedrijvigheid, het eerste jaarverslag in.";
```

### flemish-industrial-emissions-decree-2026-10-01 p-95dd417bfc112566aac2abbb (context by lk-a94fcee1-aacf-48ce-923f-0cdfc153dff8)

```text
Art. 75. Artikel 51 tot en met 56, 58 tot en met 60 en 64 treden in werking op 1 januari 2027.
```

### flemish-industrial-emissions-decree-2026-10-01 p-0b38ace441c1329b577b77a9 (cited by lk-a94fcee1-aacf-48ce-923f-0cdfc153dff8)

```text
Art. 76. De volgende regelgevende teksten treden in werking op 3 november 2026:
1° het decreet van 10 juli 2026 tot wijziging van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat betreft de omzetting van richtlijn (EU) 2024/1785 van het Europees Parlement en de Raad van 24 april 2024 tot wijziging van Richtlijn 2010/75/EU van het Europees Parlement en de Raad inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) en Richtlijn 1999/31/EG van de Raad betreffende het storten van afvalstoffen en andere diverse wijzigingen ter optimalisatie;
2° dit besluit, met uitzondering van artikel 51 tot en met 56, 58 tot en met 60 en 64.
```

### flemish-industrial-emissions-decree-2026-10-01 p-4570b75ce20a367b3bf6f4f7 (context by lk-a94fcee1-aacf-48ce-923f-0cdfc153dff8)

```text
Art. 77. De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
Bijlage 1 bij het besluit van de Vlaamse Regering tot wijziging van diverse besluiten inzake leefmilieu wat betreft de omzetting van richtlijn 2024/1785 van het Europees Parlement en de Raad van 24 april 2024 tot wijziging van Richtlijn 2010/75/EU van het Europees Parlement en de Raad inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) en Richtlijn 1999/31/EG van de Raad betreffende het storten van afvalstoffen
Bijlage 4.1.9.2.2 bij het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne
Bijlage 4.1.9.2.2: Studierichtingen zoals bedoeld in artikel 4.1.9.2.2, § 2 en § 3 van dit besluit en artikel 42, 2° van het VLAREL van 19 november 2010
Masteropleidingen:
- opleidingen die verbonden zijn aan de studiegebieden Biotechniek, Industriële Wetenschappen en Technologie, Wetenschappen, Toegepaste Wetenschappen, Toegepaste Biologische Wetenschappen;
- de afstudeerrichting master of science in het milieu- en preventiemanagement verbonden aan het studiegebied Sociale Gezondheidswetenschappen;
- manama-opleidingen met als toelatingsvoorwaarden opleidingen uit de studiegebieden Biotechniek, Industriële Wetenschappen en Technologie, Wetenschappen, Toegepaste Wetenschappen, Toegepaste Biologische Wetenschappen.
Bacheloropleidingen:
-voor de professionele bachelor:
o opleidingen die verbonden zijn aan de studiegebieden Biotechniek en Industriële Wetenschappen en Technologie;
o de afstudeerrichting "Milieu- en Duurzaamheidsmanagement", behorend tot de opleiding Bedrijfsmanagement, verbonden aan het studiegebied Handelswetenschappen en Bedrijfskunde;
o De afstudeerrichting "Integrale Veiligheid", behorend tot de opleiding Integrale Veiligheid, verbonden aan het studiegebied Industrie en Omgeving;
-voor de academische bachelor:
o opleidingen die verbonden zijn aan de studiegebieden Biotechniek, Industriële Wetenschappen en Technologie, Wetenschappen, Toegepaste Wetenschappen, Toegepaste Biologische Wetenschappen;
o de afstudeerrichting bachelor of science in het milieu- en preventiemanagement verbonden aan het studiegebied Sociale Gezondheidswetenschappen;
-voor de banaba:
o opleidingen met als toelatingsvoorwaarden opleidingen uit de studiegebieden Biotechniek en Industriële Wetenschappen en Technologie.
Graduaatsopleidingen:
- opleidingen die verbonden zijn aan de studiegebieden Biotechniek en Industriële Wetenschappen en Technologie.
```

### flemish-rainwater-decree-2023 p-0b10f6680b331fa6ea4ad361 (context by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Hoofdstuk 5. Wijzigingsbepalingen (... - ...)
```

### flemish-rainwater-decree-2023 p-4dc82e955b7e7db11736821e (cited by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Artikel 13. ( 02/10/2023 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Wijzigt 16/07/2010 Besluit van de Vlaamse Regering tot bepaling van [stedenbouwkundige] handelingen waarvoor geen [omgevingsvergunning] nodig is 2.1.
Inhoud
In artikel 2.1 van het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van stedenbouwkundige handelingen waarvoor geen omgevingsvergunning nodig is, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 17 juli 2020, worden de volgende wijzigingen doorgevoerd:
1° aan punt 8° wordt de volgende zinsnede toegevoegd:
“en voor zover het hemelwater dat op de niet-overdekte constructies valt, op natuurlijke wijze op het eigen goed in de bodem infiltreert”;
2° het punt 9° wordt vervangen door wat volgt:
“9° de strikt noodzakelijke toegangen tot en opritten naar het gebouw of de gebouwen, voor zover het hemelwater dat erop valt, op natuurlijke wijze op het eigen goed in de bodem infiltreert. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten;”;
3° aan punt 11° wordt de volgende zin toegevoegd:
“Het hemelwater dat op de bijgebouwen valt, infiltreert op natuurlijke wijze op het eigen goed in de bodem;”.
```

### flemish-rainwater-decree-2023 p-8faf2910091eda98ca68b45c (cited by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Artikel 14. ( 02/10/2023 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Wijzigt 16/07/2010 Besluit van de Vlaamse Regering tot bepaling van [stedenbouwkundige] handelingen waarvoor geen [omgevingsvergunning] nodig is 3.1.
Inhoud
In artikel 3.1 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2014, 15 juli 2016 en 7 mei 2021, wordt het punt 8° vervangen door wat volgt:
“8° de strikt noodzakelijke toegangen tot en opritten naar het gebouw of de gebouwen, voor zover het hemelwater dat erop valt, op natuurlijke wijze op het eigen goed in de bodem infiltreert. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten;”.
```

### flemish-rainwater-decree-2023 p-2b787a53633803d64dc26bf8 (context by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Artikel 15. ( 02/10/2023 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Wijzigt 16/07/2010 Besluit van de Vlaamse Regering tot bepaling van [stedenbouwkundige] handelingen waarvoor geen [omgevingsvergunning] nodig is 4.4.
Inhoud
Aan artikel 4.4 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 15 juli 2016, wordt een punt 6° toegevoegd, dat luidt als volgt:
“6° het hemelwater dat op de constructies valt, infiltreert op natuurlijke wijze op het eigen goed in de bodem.”.
```

### flemish-rainwater-decree-2023 p-ed6c05103523fcca6b93f65d (cited by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Artikel 16. ( 02/10/2023 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Wijzigt 16/07/2010 Besluit van de Vlaamse Regering tot bepaling van [stedenbouwkundige] handelingen waarvoor geen [omgevingsvergunning] nodig is 5.2.
Inhoud
In artikel 5.2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 17 januari 2014 en gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2015, 15 juli 2016, 7 mei 2021 en 25 november 2022, wordt het punt 3° vervangen door wat volgt:
“3° de strikt noodzakelijke toegangen tot en opritten naar de agrarische bedrijfsgebouwen, inclusief de bedrijfswoning, voor zover het hemelwater dat erop valt, op natuurlijke wijze op het eigen goed in de bodem infiltreert. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten;”.
```

### flemish-rainwater-decree-2023 p-857b0d04ecf6d4978f69fcaa (context by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Artikel 17. ( 02/10/2023 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Wijzigt 16/07/2010 Besluit van de Vlaamse Regering tot bepaling van [stedenbouwkundige] handelingen waarvoor geen [omgevingsvergunning] nodig is 8.2.
Inhoud
In artikel 8.2 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 28 september 2018, wordt punt 7° hernomen in de volgende lezing:
“7° het hemelwater dat op de gebouwen, constructies en verhardingen valt, infiltreert op natuurlijke wijze op het eigen goed in de bodem.”.
```

### flemish-permit-free-acts-decree-2010-07-16 p-413f6dff82de3eb96e2d2524 (context by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Art. 1.6.[1 De bepalingen van dit besluit zijn niet van toepassing op handelingen [5 die volledig of gedeeltelijk zijn]5 gelegen in:
1° een vijf meter brede strook, te rekenen vanaf de bovenste rand van het talud van ingedeelde onbevaarbare en bevaarbare waterlopen [2 , alsook in de bedding van deze waterlopen]2;
2° de erfdienstbaarheidszone langs grachten van algemeen belang, opgelegd in toepassing van [5 artikel 23 ter van de wet van 28 december 1967 betreffende de onbevaarbare waterlopen]5;
3° een afgebakende oeverzone als vermeld in [3 artikel 1.1.3., § 2, 46°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018]3.
[4 [5 In afwijking van het eerste lid, is dit besluit]5 van toepassing op handelingen, uitgevoerd door [5 , in opdracht van of na goedkeuring of machtiging van]5 de beheerder van de waterloop of gracht, of op stedenbouwkundige handelingen met betrekking tot afbraak, vermeld in hoofdstuk 13]4.]1
----------
(1)<Ingevoegd bij BVR 2016-07-15/42, art. 5, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2018-09-28/07, art. 9, 012; Inwerkingtreding : 22-11-2018>
(3)<BVR 2019-04-26/48, art. 96, 014; Inwerkingtreding : 01-01-2019>
(4)<BVR 2022-11-25/07, art. 18, 018; Inwerkingtreding : 01-01-2023>
(5)<BVR 2024-06-07/26, art. 2, 021; Inwerkingtreding : 01-01-2025>
HOOFDSTUK 2. - Handelingen in, aan en bij woningen
```

### flemish-permit-free-acts-decree-2010-07-16 p-db62df27f549c3d1595f9a97 (cited by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Art. 2.1.[3 Een omgevingsvergunning voor stedenbouwkundige handelingen]3 is niet nodig voor de volgende handelingen [6 in, aan en bij hoofdzakelijk vergunde of vergund geachte woningen]6 :
1° [6 gebruikelijke ondergrondse constructies, tenzij die strijdig zijn met een goedgekeurd rooilijnplan, een in een goedgekeurd rooilijnplan opgenomen achteruitbouwstrook of een goedgekeurd onteigeningsplan]6;
2° [7 handelingen aan gevels en daken, zonder de energieprestatie van het gebouw te verslechteren en zonder het fysieke bouwvolume te wijzigen.]7 [8 Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen]8;
2/1° [7 het aanbrengen van isolatie, met inbegrip van de gebruikelijke afwerking ervan, aan de buitenzijde van gevels en daken tot een maximum van 26 centimeter, voor zover de rooilijn niet overschreden wordt]7;
3° [7 zonnepanelen of zonneboilers die aan een van volgende voorwaarden voldoen:
a) ze zijn geplaatst op een plat dak, tot maximaal 1 meter boven de dakrand;
b) ze zijn geïntegreerd in of op het hellende dakvlak;
c) ze zijn bevestigd op een gevel, met een totale maximale oppervlakte van vier vierkante meter per gevel;
d) ze zijn bevestigd aan een balkonafsluiting]7;
4° [7 binnenverbouwingen.]7 [8 Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen]8;
5° afsluitingen tot een hoogte van twee meter in de zijtuin en achtertuin;
6° [2 toegangspoorten en open afsluitingen tot een hoogte van twee meter;]2
7° gesloten afsluitingen tot een hoogte van 1 meter in de voortuin;
8° [2 de plaatsing van niet-overdekte constructies in zijtuin en achtertuin, ingeplant tot op 1 meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur, voor zover de gezamenlijke oppervlakte van dergelijke constructies, met inbegrip van alle bestaande niet-overdekte constructies in zijtuin en achtertuin, 80 vierkante meter niet overschrijdt [5 en voor zover het hemelwater dat op de niet-overdekte constructies valt, [6 niet wordt afgevoerd van het eigen terrein]6 ]5]2. [6 De overloop van een zwembad mag worden aangesloten op de riolering]6. [7 Deze vrijstelling geldt niet voor de plaatsing van bovengrondse onderdelen van warmtepompen en airco's]7;
[6 8° /1 de plaatsing van bovengrondse onderdelen van warmtepompen en airco's [7 in de tuin, op een gevel of op een plat dak]7, ingeplant tot op twee meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur;]6
9° [6 de plaatsing in de voortuin van de strikt noodzakelijke toegang tot en oprit naar het gebouw, voor zover het hemelwater dat erop valt, niet wordt afgevoerd van het eigen terrein. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten en waterlopen, behalve de overwelving of inbuizing van een baangracht, [7 vermeld in artikel 12/1.3]7]6]4;
9° /1 [7 ...]7;
10° de plaatsing van allerhande kleine tuinconstructies zoals tuinornamenten, brievenbussen, barbecues en speeltoestellen;
11° van het hoofdgebouw vrijstaande niet voor verblijf bestemde bijgebouwen, met inbegrip van carports, in de zijtuin tot op 3 meter van de perceelsgrenzen of in de achtertuin tot op 1 meter van de perceelsgrenzen. De vrijstaande bijgebouwen kunnen in de achtertuin ook op of tegen de perceelsgrens geplaatst worden als ze tegen een bestaande scheidingsmuur opgericht worden en als de bestaande scheidingsmuur niet gewijzigd wordt. De totale oppervlakte blijft beperkt tot maximaal 40 vierkante meter per goed, met inbegrip van alle bestaande vrijstaande bijgebouwen. [1 De maximale hoogte is beperkt tot 3,5 meter]1 [5 .Het hemelwater dat op de bijgebouwen valt, [6 wordt niet afgevoerd van het eigen terrein]6]5;
12° het opslaan van allerhande bij de woning horende materialen en materieel met een totaal maximaal volume van 10 kubieke meter, niet Het hemelwater dat op de bijgebouwen valt, infiltreert op natuurlijke wijze op het eigen goed in de bodemzichtbaar vanaf de openbare weg;
```

### flemish-permit-free-acts-decree-2010-07-16 p-198352833445d4dccfdc8429 (cited by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
13° het plaatsen van één verplaatsbare inrichting die voor bewoning kan worden gebruikt, zoals één woonwagen, kampeerwagen of tent, niet zichtbaar vanaf de openbare weg, zonder er effectief te wonen;
[2 14° [6 gebruikelijke technische constructies aan of op een woning, op voorwaarde dat ze niet meer dan drie meter boven de nok van de woning uitsteken]6. [7 Deze vrijstelling geldt niet voor de plaatsing van zonnepanelen en zonneboilers, bovengrondse onderdelen van warmtepompen en airco's]7;
15° de plaatsing van elektrische laadpalen;
16° de plaatsing van glasbollen, kledingcontainers en andere boven- of ondergrondse houders voor de selectieve verzameling en ophaling van afval, voor zover de gezamenlijke oppervlakte kleiner is dan tien vierkante meter.]2
----------
(1)<BVR 2014-01-17/15, art. 2, 004; Inwerkingtreding : 28-02-2014>
(2)<BVR 2016-07-15/42, art. 6, 008; Inwerkingtreding : 29-09-2016>
(3)<BVR 2015-11-27/29, art. 666, 009; Inwerkingtreding : 23-02-2017>
(4)<BVR 2021-05-07/18, art. 38, 016; Inwerkingtreding : 08-07-2021>
(5)<BVR 2023-02-10/14, art. 13, 019; Inwerkingtreding : 02-10-2023>
(6)<BVR 2024-06-07/26, art. 3, 021; Inwerkingtreding : 24-08-2024>
(7)<BVR 2026-02-06/03, art. 2, 023; Inwerkingtreding : 01-03-2026>
(8)<BVR 2026-07-10/20, art. 14, 024; Inwerkingtreding : 05-09-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-2c42d51a7592efffe0efb834 (context by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Art. 2.2.De vrijstelling, vermeld in artikel 2.1, geldt alleen als de handelingen voldoen aan al de volgende voorwaarden :
1° [3 de handelingen, vermeld in [5 artikel 2.1, 1° tot en met 5°]5, [4 8° tot en met 9°]4, [5 11° tot en met 14°]5 en 16°, worden volledig uitgevoerd binnen een straal van 30 meter van [4 de betrokken hoofdzakelijk]4 vergunde of vergund geachte residentiële woning of bedrijfswoning;]3
2° er wordt geen vergunningsplichtige functiewijziging doorgevoerd;
3° het aantal woongelegenheden blijft ongewijzigd;
4° [3 ...]3
5° de handelingen, vermeld in art. 2.1, 8°, 11°, 12° en 13° zijn niet gesitueerd in ruimtelijk kwetsbaar gebied [1 , met uitzondering van parkgebied]1;
[5 6° de handelingen, vermeld in artikel 2.1, 2°, 2/1°, 3°, c) en d), van dit besluit, worden niet uitgevoerd:
a) in gebieden die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen conform artikel 11 van de overeenkomst inzake de bescherming van het cultureel en natuurlijk erfgoed van de wereld, opgemaakt in Parijs op 16 november 1972;
b) aan gebouwen die opgenomen zijn in de vastgestelde inventaris van bouwkundig erfgoed, vermeld in artikel 4.1.1. van het Onroerenderfgoedbesluit van 16 mei 2014, maar die niet beschermd zijn]5.
----------
(1)<BVR 2014-01-17/15, art. 3, 004; Inwerkingtreding : 28-02-2014>
(2)<BVR 2015-02-27/14, art. 7, 006; Inwerkingtreding : 01-05-2015>
(3)<BVR 2016-07-15/42, art. 7, 008; Inwerkingtreding : 29-09-2016>
(4)<BVR 2024-06-07/26, art. 4, 021; Inwerkingtreding : 24-08-2024>
(5)<BVR 2026-02-06/03, art. 3, 023; Inwerkingtreding : 01-03-2026>
HOOFDSTUK 3. - Handelingen in, aan en bij andere gebouwen dan woningen
```

### flemish-permit-free-acts-decree-2010-07-16 p-38265b790236627d547b1344 (cited by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Art. 3.1.[2 Een omgevingsvergunning voor stedenbouwkundige handelingen]2 is niet nodig voor de volgende handelingen [5 in, aan en bij hoofdzakelijk vergunde of vergund geachte gebouwen, die geen woningen zijn]5 :
1° [5 gebruikelijke ondergrondse constructies, tenzij die strijdig zijn met een goedgekeurd rooilijnplan, een in een goedgekeurd rooilijnplan opgenomen achteruitbouwstrook of een goedgekeurd onteigeningsplan]5;
2° [6 handelingen aan gevels en daken, zonder de energieprestatie van het gebouw te verslechteren en zonder het fysiek bouwvolume te wijzigen.]6 [7 Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen]7;
2/1° [6 het aanbrengen van isolatie, met inbegrip van de gebruikelijke afwerking ervan, aan de buitenzijde van gevels en daken tot een maximum van 26 centimeter, voor zover de rooilijn niet overschreden wordt]6;
3° [6 zonnepanelen of zonneboilers die aan een van de volgende voorwaarden voldoen:
a) ze zijn geplaatst op een plat dak, tot maximaal 1 meter boven de dakrand;
b) ze zijn geïntegreerd in of op het hellende dakvlak;
c) ze zijn bevestigd op een gevel, met een totale maximale oppervlakte van vier vierkante meter per gevel;
d) ze zijn bevestigd aan een balkonafsluiting]6;
4° [6 binnenverbouwingen.]6 [7 Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen]7;
5° afsluitingen tot een hoogte van twee meter in de zijtuin en achtertuin;
6° [1 toegangspoorten en open afsluitingen tot een hoogte van twee meter;]1
7° gesloten afsluitingen tot een hoogte van 1 meter in de voortuin;
[1 7° /1. open afsluitingen en toegangspoorten tot een hoogte van drie meter in een afgebakend zeehavengebied;]1
[5 7° /2 de plaatsing van bovengrondse onderdelen van warmtepompen en airco's [6 in de tuin, op een gevel of op een plat dak]6, ingeplant tot op twee meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur;]5
8° [5 de plaatsing in de voortuin van de strikt noodzakelijke toegang tot en oprit naar het gebouw, voor zover het hemelwater dat erop valt, niet wordt afgevoerd van het eigen terrein. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten en waterlopen, behalve de overwelving of inbuizing van een baangracht, [6 vermeld in artikel 12/1.3 van dit besluit]6]5]3;
[5 8° /1 het aanbrengen van maximaal één overwelving of inbuizing van een baangracht per goed. De lengte van de overwelving of inbuizing bedraagt maximaal vijf meter. De overwelving of inbuizing heeft een minimale binnendiameter van 400 millimeter;]5
9° de plaatsing van seizoensgebonden, niet-overdekte terrassen bij horecazaken;
[1 10° [5 gebruikelijke technische constructies aan of op een gebouw, op voorwaarde dat ze niet meer dan drie meter boven de nok van het gebouw uitsteken]5. [6 Deze vrijstelling geldt niet voor de plaatsing van zonnepanelen en zonneboilers, bovengrondse onderdelen van warmtepompen en airco's]6;
11° de plaatsing van allerhande kleine tuinconstructies zoals tuinornamenten, brievenbussen en barbecues;
```

### flemish-permit-free-acts-decree-2010-07-16 p-965aafa027f24637f6687283 (cited by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
12° de voorlopige opslag van afvalstoffen op hun plaats van productie, indien dit gebeurt in functie van een georganiseerde regelmatige afvoer van de afvalstoffen;
13° de plaatsing van glasbollen, kledingcontainers en andere boven- of ondergrondse houders voor de selectieve verzameling en ophaling van afval, voor zover de gezamenlijke oppervlakte kleiner is dan twintig vierkante meter;
14° de plaatsing van elektrische laadpalen.]1
----------
(1)<BVR 2016-07-15/42, art. 8, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2015-11-27/29, art. 667, 009; Inwerkingtreding : 23-02-2017>
(3)<BVR 2021-05-07/18, art. 39, 016; Inwerkingtreding : 08-07-2021>
(4)<BVR 2023-02-10/14, art. 14, 019; Inwerkingtreding : 02-10-2023>
(5)<BVR 2024-06-07/26, art. 5, 021; Inwerkingtreding : 24-08-2024>
(6)<BVR 2026-02-06/03, art. 4, 023; Inwerkingtreding : 01-03-2026>
(7)<BVR 2026-07-10/20, art. 15, 024; Inwerkingtreding : 05-09-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-b9395120f0315534306b1017 (cited by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Art. 5.2.[1 Een [3 omgevingsvergunning voor stedenbouwkundige handelingen]3 is niet nodig voor de plaatsing van de volgende zaken, als ze in agrarisch gebied in de ruime zin liggen :
1° een krengenhuisje;
2° [8 het draineren van een goed om het gebruik of de exploitatie van landbouwgronden mogelijk te maken of te houden, door de aanleg van een geheel van ondergrondse zuig- of moerleidingen, omhullingsmaterialen en eindbuizen en van een geheel van boven- of ondergrondse uitmondingsvoorzieningen, controleputten en hulpstukken, op voorwaarde dat de drainagewerken niet worden uitgevoerd in of op minder dan 500 meter van volgende gebieden:
a) Speciale Beschermingszones;
b) het Vlaams Ecologisch Netwerk;
c) "valleigebied" of "vallei- en brongebied;
d) vastgestelde archeologische zones]8;
[8 2° /1 het omvormen van een bestaande gravitaire drainage naar een peilgestuurde drainage. De bestaande gravitaire drainage is ofwel vergund ofwel gaat het om een drainage als vermeld in punt 2° ;]8
3° [7 de strikt noodzakelijke toegang tot en oprit naar de agrarische bedrijfsgebouwen, inclusief de bedrijfswoning, voor zover het hemelwater dat erop valt, niet wordt afgevoerd van het eigen terrein. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten en waterlopen, behalve de overwelving of inbuizing van een baangracht, vermeld in punt 3° /1]7 ;
3° /1 [8 het aanleggen, vervangen of herinrichten van perceelsopritten, met inbegrip van de eventueel daarvoor strikt noodzakelijke overwelving of inbuizing van grachten met een maximum van één overwelving of inbuizing per goed of landbouwgoed, voor zover niet gelegen in vastgestelde archeologische zones. De lengte van de overwelving of inbuizing bedraagt maximaal tien meter, als de aanliggende weg een rijbaanbreedte heeft die kleiner is dan vier meter, en maximaal 7,50 meter in de andere gevallen. De overwelving of inbuizing heeft een minimale binnendiameter van 400 millimeter]8;
4° bijenstallen of bijenkorven;
5° [8 ...]8;]1
[2 6° sleufsilo's op voorwaarde dat ze worden opgericht binnen een straal van vijftig meter van het gebouwencomplex van het landbouwbedrijf en er geen afvoer wordt voorzien naar de openbare riolering;
7° de seizoensgebonden opslag van met folie afgedekte groenvoeders op velden buiten ruimtelijk kwetsbaar gebied]2;
[8 8° de plaatsing van één pocketvergister, met aanhorigheden zoals bijhorende verharding, als aan al de volgende voorwaarden is voldaan:
a) de pocketvergister en zijn aanhorigheden hebben een maximale omschrijvende oppervlakte van 200 vierkante meter;
b) de afstand van de pocketvergister tot een bestaand bedrijfsgebouw bedraagt minder dan dertig meter;
c) de pocketvergister valt onder dezelfde indelingsrubriek als de veehouderij en er wordt enkel dierlijk mest afkomstig van deze veehouderij in vermengd zonder bijmenging van afval;
d) de pocketvergister ligt op minstens 40 meter van niet bedrijfseigen bebouwing;
e) de motor moet in een geluidsisolerende motorkast en container worden gezet;
```

### flemish-permit-free-acts-decree-2010-07-16 p-a6594a863b1e57cb3f7822bc (context by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
f) er is een waterslot en fakkel aanwezig op de pocketvergister;
g) de leidingen naar de pocketvergister zijn gesloten;
h) de bodem van de pocketvergister is zo opgebouwd dat water na calamiteiten kan worden opgevangen om later correct te worden afgevoerd;
i) de pocketvergister ligt niet in een vastgestelde archeologische zone;
9° de aanleg van één overdekte vul- en spoelplaats voor landbouwwerktuigen waaronder spuittoestellen als aan al de volgende voorwaarden is voldaan:
a) de vul- en spoelplaats heeft maximale omschrijvende oppervlakte van 150 vierkante meter;
b) de afstand van de vul- en spoelplaats tot een bestaand bedrijfsgebouw bedraagt minder dan dertig meter;
c) het rest- en spoelwater wordt opgevangen;
d) het eventuele hemelwater moet ter plaatse infiltreren;
e) er is geen overloop richting riolering of oppervlaktewater;
f) de vul- en spoelplaats ligt niet in een vastgestelde archeologische zone;
10° het voorzien in wateropslag voor de professionele teelt van landbouwgewassen of voor de professionele veeteelt met een maximaal volume van 200 m3, binnen een straal van vijftig meter van het gebouwencomplex van het landbouwbedrijf. De wateropslag voldoet aan volgende voorwaarden:
a) de wateropslag is niet verbonden met het grondwater;
b) de wanden zijn ofwel begroeid ofwel ingebed in het landschap via een groenscherm;
c) de wateropslag ligt niet in een vastgestelde archeologische zone;
11° de plaatsing van stuwen en andere maatregelen die de snelheid van het afstromende water remmen in onbevaarbare waterlopen en grachten als aan de volgende voorwaarden is voldaan :
a) er is een goedkeuring of machtiging van de waterloopbeheerder
b) de stuw of andere maatregel ligt niet in een vastgestelde archeologische zone]8.
----------
(1)<Ingevoegd bij BVR 2014-01-17/15, art. 6, 004; Inwerkingtreding : 28-02-2014>
```

### flemish-permit-free-acts-decree-2010-07-16 p-efbc60f7dbbe2ee54ad7eb1a (cited by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
(2)<BVR 2016-07-15/42, art. 15, 008; Inwerkingtreding : 29-09-2016>
(3)<BVR 2015-11-27/29, art. 670, 009; Inwerkingtreding : 23-02-2017>
(4)<BVR 2021-05-07/18, art. 40, 016; Inwerkingtreding : 08-07-2021>
(5)<BVR 2022-11-25/07, art. 20, 018; Inwerkingtreding : 01-01-2023>
(6)<BVR 2023-02-10/14, art. 16, 019; Inwerkingtreding : 02-10-2023>
(7)<BVR 2024-06-07/26, art. 10, 021; Inwerkingtreding : 24-08-2024>
(8)<BVR 2026-02-06/03, art. 10, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-3709dc3476f70a80f8c7b245 (context by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Art. 5.3.[1 Een [2 ...]2 omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de plaatsing van constructies, in agrarisch gebied in de ruime zin als aan al de volgende voorwaarden voldaan is:
1° de constructies staan in functie van de professionele teelt van landbouwgewassen of van de professionele veeteelt;
2° het betreft geen gebouwen [4 ...]4;
3° de constructies worden opgericht binnen een straal van dertig meter van een hoofdzakelijk vergund of vergund geacht landbouwbedrijfsgebouw;
4° de van vergunning vrijgestelde constructies zijn niet groter dan 100 vierkante meter per goed;
5° de constructies liggen op minstens vijf meter van de zijdelingse en achterste perceelsgrenzen;
6° de constructies zijn niet hoger dan tien meter;
7° de constructies liggen niet voor de rooilijn;
8° de handelingen gaan niet gepaard met een ontbossing;
9° [3 ...]3.]1
----------
(1)<Ingevoegd bij BVR 2016-07-15/42, art. 16, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2018-09-28/07, art. 12, 012; Inwerkingtreding : 22-11-2018>
(3)<BVR 2024-06-07/26, art. 11, 021; Inwerkingtreding : 24-08-2024>
(4)<BVR 2026-02-06/03, art. 11, 023; Inwerkingtreding : 01-03-2026>
HOOFDSTUK 6. - Groen
```

### flemish-rainwater-decree-2023 p-4d314f3b8558fb42708b064a (context by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Artikel 21. ( 02/10/2023 - ... )
Dit besluit is niet van toepassing op vergunningsaanvragen en meldingen die voor de datum van de inwerkingtreding van dit besluit worden ingediend.
Dit besluit is niet van toepassing op van vergunning vrijgestelde handelingen die voor de datum van de inwerkingtreding van dit besluit zijn aangevat.
```

### flemish-rainwater-decree-2023 p-79831a29e6baba146fb84b03 (cited by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Artikel 22. ( 02/10/2023 - ... )
Dit besluit treedt in werking op 2 oktober 2023.
De verplichtingen, opgenomen in dit besluit, zijn van toepassing op het openbaar domein op aanvragen voor een omgevingsvergunning, ingediend vanaf 7 januari 2025, met uitzondering van het openbaar domein dat deel uitmaakt van een aanvraag tot omgevingsvergunning voor het verkavelen van gronden.
```

### flemish-rainwater-decree-2023 p-d136b0b9ac76a72317a40337 (context by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Artikel 23. ( 02/10/2023 - ... )
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
Vlaamse Codex, officiële website van de Vlaamse Overheid - https://codex.vlaanderen.be
Geconsolideerde versie die geldt op 07/12/2026
```

### flemish-permit-free-acts-decree-2010-07-16 p-d9a609972057f6d38647bd17 (context by lk-ce1a3fe0-ac98-414a-abb3-9a49f2d7da90)

```text
(1)<BVR 2023-05-12/17, art. 16, 020; Inwerkingtreding : 01-01-2024>
HOOFDSTUK 10. - Openbaar domein
```

### flemish-permit-free-acts-decree-2010-07-16 p-768bbeec3c015f9fc1e3feaf (cited by lk-ce1a3fe0-ac98-414a-abb3-9a49f2d7da90)

```text
Art. 10.Een [3 omgevingsvergunning voor stedenbouwkundige handelingen]3 is niet nodig voor de uitvoering van de volgende handelingen op openbaar domein of op een terrein dat na de handelingen tot het openbaar domein zal behoren :
1° de aanleg [4 ...]4 van verhardingen waarvan [5 de totale bijkomende oppervlakte van de voorgenomen ruimtelijk samen horende handelingen]5 [4 300]4 vierkante meter of minder bedraagt, met een reliëfwijziging van minder dan 50 cm;
2° [5 het geheel of gedeeltelijk wijzigen van een bestaande verharding. De vrijstelling geldt niet als de bestaande verharding een waterdoorlatend karakter heeft en vervangen wordt door een niet-waterdoorlatende verharding]5 ;
3° de aanleg van verhoogde kruispunten, verkeersdrempels en andere verkeersremmende ingrepen binnen de bestaande verhardingsbreedte;
4° gebruikelijke ondergrondse constructies en aansluitingen [2 , zoals installaties voor het transport of de distributie van drinkwater, [5 hemelwater,]5 afvalwater, elektriciteit, [4 aardgas, warmte- en koudenetleidingen en andere nutsvoorzieningen]4]2;
5° gebruikelijke aanhorigheden;
6° [6 de aanleg van overdekte fietsenstallingen met een totale maximale oppervlakte van 100 vierkante meter en een maximale hoogte van 5 meter, op voorwaarde dat het hemelwater dat erop valt, ter plaatse in de bodem infiltreert]6;
7° de ondergrondse aanhoging of uitdieping [5 of herprofilering tot een diepte of hoogte van 50 cm]5 van waterlichamen of de versteviging [6 of herprofilering]6 van oevers, [5 ...]5;
8° waterbeheersingswerkzaamheden die niet zonder acuut gevaar of schade kunnen worden uitgesteld, zoals het doorbreken van waterkeringen bij rechtstreeks overstromingsgevaar;
9° strand- en duinophogingen, strand- en duinverbredingen, het slopen van niet meer gebruikte strandhoofden;
10° de plaatsing van [6 ...]6 niet-overdekte terrassen bij horecazaken;
11° kleinschalige faunavoorzieningen langs wegen, spoorwegen en waterlopen;
[2 12° de plaatsing van glasbollen, kledingcontainers en andere boven- of ondergrondse houders voor de selectieve verzameling en ophaling van afval, als de gezamenlijke oppervlakte kleiner is dan twintig vierkante meter.]2
[5 13° de plaatsing van elektrische laadinfrastructuur, met uitzondering van gebouwen;
14° de plaatsing van stuwen en andere maatregelen die de snelheid van het afstromende water remmen in onbevaarbare waterlopen en grachten in opdracht van of na goedkeuring of machtiging van de waterloopbeheerder]5
[6 15° de plaatsing van zonnepanelen en aanhorigheden ervan op openbaar domein door, in opdracht van of met toestemming van de wegbeheerder in de berm of op het talud van autosnelwegen of spoorwegen, op minder dan dertig meter van de grens van de wegverharding of de spoorrail. Deze vrijstelling geldt niet in ruimtelijk kwetsbaar gebied;
16° de vervanging van bruggen, tunnels en vergelijkbare constructies door kennelijk dezelfde constructies om veiligheidsredenen of om de draagkracht te verhogen]6.
----------
(1)<BVR 2010-11-26/06, art. 1, 002; Inwerkingtreding : 01-12-2010>
(2)<BVR 2016-07-15/42, art. 27, 008; Inwerkingtreding : 29-09-2016>
```

### flemish-permit-free-acts-decree-2010-07-16 p-d8980cd901f08830c10c119d (cited by lk-ce1a3fe0-ac98-414a-abb3-9a49f2d7da90)

```text
(3)<BVR 2015-11-27/29, art. 682, 009; Inwerkingtreding : 23-02-2017>
(4)<BVR 2018-09-28/07, art. 21, 012; Inwerkingtreding : 22-11-2018>
(5)<BVR 2024-06-07/26, art. 17, 021; Inwerkingtreding : 01-01-2025>
(6)<BVR 2026-02-06/03, art. 20, 023; Inwerkingtreding : 01-03-2026>
HOOFDSTUK 11. - Algemeen belang
```

### flemish-permit-free-acts-decree-2010-07-16 p-5b36c2d9b6f1ccd35642071a (context by lk-ce1a3fe0-ac98-414a-abb3-9a49f2d7da90)

```text
Art. 11.1.Een [1 omgevingsvergunning voor stedenbouwkundige handelingen]1 is niet nodig voor door de overheid of in opdracht van de overheid geplaatste kleinschalige technische infrastructuur, om gegevens over gezondheids-, milieu- of veiligheidsaspecten te verzamelen of bekend te maken.
[2 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor technische constructies van algemeen belang als aan al de volgende voorwaarden voldaan is:
1° de maximale hoogte is beperkt tot vijf meter boven het maaiveld;
2° het maximale bovengrondse volume is beperkt tot:
a) dertig kubieke meter op privaat domein. De vrijstelling geldt niet in gebieden die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen conform artikel 11 van de overeenkomst inzake de bescherming van het cultureel en natuurlijk erfgoed van de wereld, opgemaakt in Parijs op 16 november 1972 en wanneer de constructie zich op minder dan 30 meter bevindt van gebouwen die opgenomen zijn in de vastgestelde inventaris van bouwkundig erfgoed, vermeld in artikel 4.1.1. van het Onroerenderfgoedbesluit van 16 mei 2014, maar die niet beschermd zijn;
b) zestig kubieke meter op openbaar domein.]2
----------
(1)<BVR 2015-11-27/29, art. 683, 009; Inwerkingtreding : 23-02-2017>
(2)<BVR 2026-02-06/03, art. 21, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-vlarema-2012 p-9ec27ceacc4eca7906cf81db (context by lk-df67ce7d-eac6-461a-9697-91d6b18f9795)

```text
De inzamelaar, afvalstoffenhandelaar of -makelaar registreert zich elektronisch bij de OVAM. Daarvoor maakt hij gebruik van het webloket registraties van de OVAM, dat ter beschikking wordt gesteld via de website van de OVAM.
De registratie geldt voor een periode van tien jaar.
```

### flemish-vlarema-2012 p-a421dd7555c5f6906a0893a4 (cited by lk-df67ce7d-eac6-461a-9697-91d6b18f9795)

```text
Elke wijziging in de geregistreerde gegevens wordt elektronisch aan de OVAM meegedeeld. Daarvoor maakt de geregistreerde inzamelaar, afvalstoffenhandelaar of -makelaar gebruik van het webloket registraties van de OVAM. Die registratietoepassing wordt ter beschikking gesteld via de website van de OVAM. De gewijzigde gegevens worden in het register van geregistreerde inzamelaars, afvalstoffenhandelaars of -makelaars aangepast.
De registratie kan niet aan derden worden doorgegeven.
Bij stopzetting van de activiteiten kan de geregistreerde inzamelaar, afvalstoffenhandelaar of -makelaar op zijn verzoek de registratie opheffen. De inzamelaar, afvalstoffenhandelaar of -makelaar wordt dan verwijderd uit het register van geregistreerde inzamelaars, afvalstoffenhandelaars of -makelaars. De geregistreerde inzamelaar, afvalstoffenhandelaar of -makelaar meldt de stopzetting van de activiteiten elektronisch aan de OVAM. Daarvoor maakt hij gebruik van het webloket registraties van de OVAM. Die registratietoepassing wordt ter beschikking gesteld via de website van de OVAM.
```

### flemish-vlarema-2012 p-d484c3453186cdc2e6187c85 (context by lk-df67ce7d-eac6-461a-9697-91d6b18f9795)

```text
§ 1. De aangifte, vermeld in artikel 50 en volgende van het Materialendecreet, moet gedaan worden uiterlijk de twintigste van de eerste maand na ieder kalenderkwartaal:
1° ofwel op een aangifteformulier, waarvan het model bepaald wordt door de minister en waarvan de nodige exemplaren door de OVAM ter beschikking worden gesteld;
2° ofwel via een webloket waarvan de modaliteiten bepaald worden door de minister en dat door de OVAM ter beschikking wordt gesteld.
Het voorschot op de heffing voor het vierde kwartaal van elk jaar wordt uiterlijk op 20 november aangegeven:
1° ofwel door middel van een bijzonder aangifteformulier, waarvan het model bepaald wordt door de minister en waarvan de nodige exemplaren door de OVAM ter beschikking worden gesteld;
2° ofwel via een webloket waarvan de modaliteiten bepaald worden door de minister en dat door de OVAM ter beschikking wordt gesteld.
Als de elektronische aangifte via het webloket ingevuld en bezorgd is overeenkomstig de richtlijnen in het elektronische platform, heeft ze voor de toepassing van hoofdstuk 5, afdeling 2 van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en de uitvoeringsbesluiten ervan dezelfde rechtskracht als een ondertekende aangifte op papier.
```

### flemish-vlarema-2012 p-2f2263cf8b0863d7091434ac (context by lk-f5f2c746-fa6a-48d0-97b0-02ea5da6f597, lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56)

```text
De registers, opgemaakt overeenkomstig artikel 7.2.1.1, 7.2.1.2, 7.2.1.3, 7.2.1.4, 7.2.2.2 en 7.2.2.3, worden gedurende vijf jaar door de registerplichtige actor bijgehouden. Het register ligt ter inzage op de exploitatiezetel en, voor binnenschippers, op het schip.
```

### flemish-vlarema-2012 p-887ef9ee5f3af76f8174bb5e (cited by lk-f5f2c746-fa6a-48d0-97b0-02ea5da6f597, lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56)

```text
De OVAM maakt jaarlijks op basis van statistische criteria een selectie van afvalstoffenproducenten van bedrijfsafvalstoffen en van grondstoffenproducenten om gegevens te verzamelen over de productie van bedrijfsafvalstoffen en grondstoffen.
De OVAM publiceert de lijst van de selectie, vermeld in het eerste lid, op haar website uiterlijk op 31 december van het jaar dat voorafgaat aan het jaar waarin de rapporteringsplicht van toepassing is.
De OVAM publiceert samen met de lijst de statistische verantwoording voor de samenstelling ervan op haar website.
```

### flemish-vlarema-2012 p-5ce9bb5596f7135d25bb54a3 (context by lk-f5f2c746-fa6a-48d0-97b0-02ea5da6f597, lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56)

```text
De beroepen, vermeld in artikel 55 van het Materialendecreet, moeten ingesteld worden bij de minister.
De adviescommissie, vermeld in artikel 55 van het Materialendecreet, bestaat uit :
1° een voorzitter, aangesteld in onderling overleg tussen de Vlaamse minister, bevoegd voor de financiën en de begrotingen en de minister;
2° twee ambtenaren als effectieve leden en twee ambtenaren van de Vlaamse overheid als plaatsvervangende leden, aangesteld door de minister;
3° twee ambtenaren van de Vlaamse overheid als effectieve leden en twee ambtenaren als plaatsvervangende leden, aangesteld door de Vlaamse minister, bevoegd voor de financiën en de begrotingen.
De adviescommissie hoort de OVAM of de heffingsplichtige op eigen verzoek of op verzoek van de OVAM en de heffingsplichtige.
De minister kan nadere regels bepalen voor de werking van de adviescommissie.
```

### flemish-vlarema-2012 p-0974d73ba79a90f7f55ed581 (context by lk-f5f2c746-fa6a-48d0-97b0-02ea5da6f597)

```text
§1. De afvalstoffenproducenten die zijn opgenomen in de selectie, vermeld in artikel 7.3.1.1, eerste lid, brengen verslag uit over de afvalstoffen die in het vorige kalenderjaar geproduceerd zijn.
De grondstoffenproducenten die geen vergunde inrichting uitbaten voor de verwerking van afvalstoffen, brengen verslag uit over de grondstoffen die in het vorige kalenderjaar geproduceerd zijn.
```

### flemish-vlarema-2012 p-086a1962ebaf67669092cecd (cited by lk-f5f2c746-fa6a-48d0-97b0-02ea5da6f597)

```text
§2. De verslaggeving heeft betrekking op alle bedrijfsafvalstoffen, met uitzondering van de met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen die door of in opdracht van de gemeente zijn ingezameld of opgehaald.
De verslaggeving bevat jaartotalen uit het register van geproduceerde afvalstoffen, vermeld in artikel 7.2.1.1. Voor bedrijfsafvalstoffen die in aard, samenstelling, verwerkingswijze, inzamelaar, afvalstoffenhandelaar of -makelaar of afvalstoffenverwerker verschillen, moeten per exploitatiezetel afzonderlijke totalen worden ingevuld.
```

### flemish-vlarema-2012 p-976cba86a900beab8310240b (cited by lk-f5f2c746-fa6a-48d0-97b0-02ea5da6f597)

```text
§3. De verslaggeving heeft betrekking op alle geproduceerde grondstoffen.
De verslaggeving bevat de jaartotalen uit het uitgaande materialenregister, vermeld in artikel 7.2.2.2. Voor materialen die in aard, samenstelling, toepassingswijze of bestemming verschillen, moeten afzonderlijke totalen worden ingevuld.
```

### flemish-vlarema-2012 p-58e91ad5c575d1fc24e59769 (context by lk-f5f2c746-fa6a-48d0-97b0-02ea5da6f597)

```text
Het materialeninformatiesysteem MATIS bevat de gegevens die in het kader van dit hoofdstuk ingezameld en statistisch verwerkt worden.
MATIS bevat basisgegevens die, met behoud van de toepassing van de bepalingen over openbaarheid van bestuur en openbaarheid van milieugegevens alleen toegankelijk zijn voor de ambtenaren die belast zijn met de uitvoering van de bepalingen van dit hoofdstuk en met het verlenen van technische ondersteuning voor de benodigde ICT-systemen. MATIS bevat ook gevalideerde informatie die geschikt is voor actieve en passieve openbaarmaking, onder meer in het kader van de milieudatabank, opgericht bij het besluit van de Vlaamse Regering van 31 juli 1992 houdende de regeling van de samenwerking tussen het ministerie van de Vlaamse Gemeenschap en de milieuparastatalen inzake de oprichting en de organisatie van een milieudatabank.
De commercieel vertrouwelijke gegevens in het materialeninformatiesysteem MATIS zullen beheerd worden volgens de voorwaarden, vermeld in artikel 6, §5, van het Materialendecreet.
```

### flemish-vlarema-2012 p-1bcebd656296a752d99ffe6a (cited by lk-f5f2c746-fa6a-48d0-97b0-02ea5da6f597)

```text
De afvalstoffenproducent van bedrijfsafvalstoffen die geen afvalstoffenverwerker is, houdt een register bij van de geproduceerde afvalstoffen. De afvalstoffenverwerker houdt een register bij van de afvalstoffen die de verwerker heeft afgevoerd. Die afvalstoffenregisters bevatten de volgende gegevens:
1° de datum van productie of afvoer;
2° de vervoerswijze: waterweg, spoorweg, luchtvaart, pijpleiding, wegvervoer;
3° de hoeveelheid afvalstoffen in ton;
4° de aard en de samenstelling van de afvalstoffen, met vermelding van de EURAL-code, vermeld in bijlage 2.1;
5° een omschrijving van de afvalstof of een aanduiding van de kwaliteit;
6° de verwerkings- of toepassingswijze van de afvalstoffen: storten, verbranden met energierecuperatie (R1), andere afvalverbranding (D10), hergebruik, composteren/vergisten, recyclage, sorteren, op- en overslag, drogen-scheiden, andere voorbehandeling;
7° de aard van de afvalstoffenhandeling, vermeld in afdeling 4.2;
8° als dat van toepassing is, de naam, het adres en het identificatienummer van de inzamelaar, afvalstoffenhandelaar of -makelaar;
9° de naam, het adres en het identificatienummer van de vestigingseenheid van de verwerker van de afvalstoffen.
Het register van geproduceerde afvalstoffen, vermeld in het eerste lid, wordt ten minste elke maand aangevuld met de meest recente gegevens. Het register van de afgevoerde afvalstoffen van afvalstoffenverwerker, vermeld in het eerste lid, wordt ten minste elke werkdag aangevuld met de meest recente gegevens.
Als register van geproduceerde afvalstoffen kan een verzameling van identificatieformulieren als vermeld in artikel 6.1.1.2, gebruikt worden, aangevuld met de gegevens, vermeld in het eerste lid, over de afvalbewegingen waarvoor overeenkomstig artikel 6.1.1.2 geen identificatieformulier vereist is of waarvoor de afvalstoffenproducent zelf regelingen treft.
```

### flemish-vlarema-2012 p-fcf6ceb645f934537805c78a (context by lk-f5f2c746-fa6a-48d0-97b0-02ea5da6f597)

```text
De inzamelaar, afvalstoffenhandelaar of -makelaar houden een register bij van de afvalstoffen die ingezameld of verhandeld zijn of waarin zij gemakeld hebben. Het register van ingezamelde, verhandelde of gemakelde afvalstoffen bevat de volgende gegevens :
1° ...;
2° de datum van het effectieve vervoer van de afvalstoffen;
3° de naam, het adres en het identificatienummer van de vestigingseenheid van de afvalstoffenproducent of de inrichting vanwaar de afvalstoffen worden afgevoerd, of de naam en het identificatienummer van het schip waar de afvalstoffen werden ingezameld, alsook de vermelding van de ligplaats, of de naam, het adres en het identificatienummer van de inzamelaar, de afvalstoffenhandelaar of -makelaar die de afvalstoffen afgeeft;
4° de hoeveelheid afvalstoffen in ton;
5° de aard en samenstelling van de afvalstoffen, met vermelding van de EURAL-code, vermeld in bijlage 2.1;
5°/1 de omschrijving van de afvalstof of de aanduiding van de kwaliteit;
6° indien van toepassing, naam, adres en identificatienummer van de vervoerder van de afvalstoffen;
7° de verwerkings- of toepassingswijze van de afvalstoffen: storten, verbranden met energierecuperatie (R1), andere afvalverbranding (D10), hergebruik, composteren/vergisten, recyclage, sorteren, op- en overslag, drogen-scheiden, andere voorbehandeling. De aard van de afvalstoffenhandeling, vermeld in afdeling 4.2, wordt ook aangeduid;
8° de naam, het adres en het identificatienummer van de vestigingseenheid van de verwerker van de afvalstoffen, of de naam, het adres en het identificatienummer van de inzamelaar of de afvalstoffenhandelaar of -makelaar aan wie de afvalstoffen worden afgegeven.
Aanvullend op de gegevens, vermeld in het eerste lid, vermeldt de inzamelaar, de afvalstoffenhandelaar of -makelaar die afgedankte EEA inzamelt of handelt of erin makelt, of met het oog op verwerking aanbiedt aan een derde, ook de gegevens vermeld in artikel 5.2.5.4, § 2, eerste lid, 4°, in het afvalstoffenregister.
Het register van ingezamelde, verhandelde of gemakelde afvalstoffen, vermeld in het eerste lid, wordt tenminste elke werkdag aangevuld met de meest recente gegevens.
```

### flemish-vlarema-2012 p-2a7154da6bcfd9ef254918fd (context by lk-f5f2c746-fa6a-48d0-97b0-02ea5da6f597)

```text
De verslaggeving over de productie van bedrijfsafvalstoffen kan verlopen overeenkomstig artikel 2 en 3 van het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag, voor de datum die daarin wordt bepaald, en door middel van het deelformulier « Identificatiegegevens » en het deelformulier « Afvalstoffenmelding voor producenten » van het integrale milieujaarverslag, waarvan het model als bijlage I bij het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag is gevoegd.
De verslaggeving over de productie van grondstoffen kan gebeuren via het webloket van het integrale milieujaarverslag voor de datum die wordt bepaald in artikel 2 en 3 van het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag.
```

