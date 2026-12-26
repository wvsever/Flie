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
  "seconds": 11.8,
  "detail": "run by the remote factory executor at 89d039efe71e98120e65aa9237c1921ed300ed66"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.4,
  "detail": "run by the remote factory executor at 89d039efe71e98120e65aa9237c1921ed300ed66"
 }
]
```

## lk-278071f6-16fb-4e55-9016-5439013ddf0f

- inputSha256: `5e19b6c38204f5b56e7a02dfcf48708d930477956f1f75761e2dbe2261a7028b`
- dependencyDigests: `{}`
- passages: flemish-rainwater-decree-2023/p-7f7c3c0f6cd4cf1c1043fac6 (context), flemish-rainwater-decree-2023/p-ee8b8648599b4ed5b6bd6ebb (cited), flemish-rainwater-decree-2023/p-b3b325da54cf5b29399eb0f7 (context), flemish-rainwater-decree-2023/p-4d314f3b8558fb42708b064a (cited), flemish-rainwater-decree-2023/p-79831a29e6baba146fb84b03 (cited), flemish-rainwater-decree-2023/p-d136b0b9ac76a72317a40337 (context), flemish-rainwater-decree-2023/p-e3688f1408c29b7fd82ba8d4 (context), flemish-permit-government-decree-2015/p-6cd419bdfea15651f0e7c0f2 (context), flemish-permit-government-decree-2015/p-e3514f916d29cfbe447b172e (cited), flemish-permit-government-decree-2015/p-296437d23c345a21076a9de7 (context), flemish-rainwater-decree-2023/p-c8a47cc8e4e4852933e7840c (context), flemish-rainwater-decree-2023/p-da557c0e46e3344e6ad37b43 (cited), flemish-rainwater-decree-2023/p-23e3f63568f9f8939ad78680 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-278071f6-16fb-4e55-9016-5439013ddf0f","kind":"definition","title":"Rainwater Regulation 2023 art. 4 (in force from 2 October 2023): the regulation applies on private and public domain to building or rebuilding covered constructions, converting (verbouwen) existing covered constructions with works on the drainage or extending them, laying, relaying or extending paving, and laying drainage for them where rainwater previously infiltrated naturally, unless the rainwater infiltrates on own land in the unpaved zone without a drainage system other than gutters and downpipes; that zone must be at least a quarter of the draining surface, not counting areas above underground constructions that prevent infiltration; parts where rainwater becomes waste water are excluded, replacing only the finishing layer over a kept foundation layer is not relaying, and acts on public domain fully exempt under art. 10 of the exemption decree fall outside it","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-rainwater-decree-2023","passageId":"p-ee8b8648599b4ed5b6bd6ebb","quote":"Tenzij het hemelwater dat erop valt op eigen terrein in de onverharde zone infiltreert zonder dat hiervoor een afvoersysteem moet worden aangelegd, met uitzondering van dakgoten en standpijpen, is dit besluit van toepassing op volgende handelingen op privaat en openbaar domein:\n1° overdekte constructies bouwen of herbouwen, bestaande overdekte constructies verbouwen met werken aan de afwatering of uitbreiden;\n2° verhardingen aanleggen, heraanleggen of uitbreiden;\n3° het aanleggen van een afwatering voor de constructies of de verhardingen vermeld in punt 1° of 2°, waarvan het hemelwater voorheen op natuurlijke wijze in de bodem infiltreerde."},{"id":"e2","sourceId":"flemish-rainwater-decree-2023","passageId":"p-ee8b8648599b4ed5b6bd6ebb","quote":"De onverharde zone, vermeld in het eerste lid, heeft een minimale oppervlakte van een vierde van de afwaterende oppervlakte, vermeld in artikel 8, §2. De oppervlakte waaronder zich ondergrondse constructies bevinden, die verhinderen dat het hemelwater infiltreert, wordt niet in rekening gebracht bij de onverharde zone."},{"id":"e3","sourceId":"flemish-rainwater-decree-2023","passageId":"p-ee8b8648599b4ed5b6bd6ebb","quote":"Als hemelwater door contact met delen van de verharding zo vervuild is dat het als afvalwater wordt beschouwd, vallen die delen niet onder dit besluit."},{"id":"e4","sourceId":"flemish-rainwater-decree-2023","passageId":"p-79831a29e6baba146fb84b03","quote":"Dit besluit treedt in werking op 2 oktober 2023."},{"id":"e5","sourceId":"flemish-rainwater-decree-2023","passageId":"p-4d314f3b8558fb42708b064a","quote":"Dit besluit is niet van toepassing op vergunningsaanvragen en meldingen die voor de datum van de inwerkingtreding van dit besluit worden ingediend.\nDit besluit is niet van toepassing op van vergunning vrijgestelde handelingen die voor de datum van de inwerkingtreding van dit besluit zijn aangevat."},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-e3514f916d29cfbe447b172e","versionId":"1534814","versionStart":"2025-12-01","quote":"Zo wordt bijvoorbeeld het hemelwater dat op de tankplaats van een benzinestation valt, als afvalwater beschouwd."},{"id":"e7","sourceId":"flemish-rainwater-decree-2023","passageId":"p-da557c0e46e3344e6ad37b43","quote":"Hierdoor is de verordening van toepassing ongeacht of constructies vergunningsplichtig dan wel vrijgesteld zijn."},{"id":"e8","sourceId":"flemish-rainwater-decree-2023","passageId":"p-ee8b8648599b4ed5b6bd6ebb","quote":"Het vervangen van de afwerkingslaag van een verharding wordt niet beschouwd als het heraanleggen van een verharding, als een funderingslaag aanwezig is en behouden blijft."},{"id":"e9","sourceId":"flemish-rainwater-decree-2023","passageId":"p-ee8b8648599b4ed5b6bd6ebb","quote":"Handelingen op openbaar domein die volledig van vergunning vrijgesteld zijn op basis van artikel 10 van het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van stedenbouwkundige handelingen waarvoor geen omgevingsvergunning nodig is, vallen niet onder dit besluit."},{"id":"e10","sourceId":"flemish-rainwater-decree-2023","passageId":"p-79831a29e6baba146fb84b03","quote":"De verplichtingen, opgenomen in dit besluit, zijn van toepassing op het openbaar domein op aanvragen voor een omgevingsvergunning, ingediend vanaf 7 januari 2025, met uitzondering van het openbaar domein dat deel uitmaakt van een aanvraag tot omgevingsvergunning voor het verkavelen van gronden."}],"actor":{"text":"Whoever builds, rebuilds, renovates with drainage works or extends covered constructions or lays, relays or extends paving, on private or public domain.","evidenceIds":["e1"]},"action":{"text":"Falls under the Rainwater Regulation 2023 unless the rainwater infiltrates on own land in a sufficiently large unpaved zone without a drainage system.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The unpaved zone is at least one quarter of the draining surface of art. 8 § 2, excluding areas above underground constructions that prevent infiltration.","evidenceIds":["e2"]},{"text":"Art. 4 does not limit its scope to acts that need a permit, and art. 21, second paragraph, deals with permit-exempt acts; the explanatory report (legislative history, not binding) says the regulation applies whether works need a permit or are exempt. Acts on public domain that are fully exempt under art. 10 of the exemption decree are nevertheless outside the regulation (art. 4, fifth paragraph).","evidenceIds":["e1","e5","e7","e9"]}],"exceptions":[{"text":"Parts of paving where rainwater becomes so polluted that it is waste water (the form gives the filling area of a petrol station as an example).","evidenceIds":["e3","e6"]},{"text":"Transitional: not applicable to permit applications and notifications filed, or exempt works started, before entry into force.","evidenceIds":["e5"]},{"text":"Replacing only the finishing layer of a paving is not relaying it when a foundation layer is present and kept (art. 4, fourth paragraph; recorded on its own in lk-2b06169a-a12f-47c0-a4b4-6f1ee865daa2).","evidenceIds":["e8"]},{"text":"Acts on public domain that are fully exempt from a permit under art. 10 of the exemption decree of 16 July 2010 fall outside the regulation (art. 4, fifth paragraph; recorded on its own in lk-2776d8fd-7067-4ba9-9090-f87e8a3f9644).","evidenceIds":["e9"]}],"timing":[{"text":"Entry into force 2 October 2023.","evidenceIds":["e4"]},{"text":"On public domain the obligations apply only to permit applications filed from 7 January 2025; that later date does not apply to public domain that forms part of a permit application for subdividing land (art. 22, second paragraph).","evidenceIds":["e10"]}],"quantities":[{"text":"Unpaved zone at least 1/4 of the draining surface.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 10 February 2023 establishing a regional urban-development regulation on rainwater (Hemelwaterverordening van 2023), 'Geconsolideerde versie die geldt op 07/12/2026' (SHA-256 c9b2685c…). The articles are shown as '( 02/10/2023 - ... )'; any amendment after the archive date was not verified.","Quotations from the report to the Flemish Government and the Council of State advice reproduced in the same Codex document are explanatory legislative history, not binding text; the operative article governs where they differ.","Arts. 21 and 22 are cited here for timing only; their full statement is in lk-af24bb53-dc42-4d59-bed9-dac3b857de36.","Form text from the Omgevingsvergunningsbesluit (addendum B25a, version from 1 December 2025, SHA-256 e59bf004…) is cited as an example only.","Art. 4, fourth and fifth paragraphs, are summarised here as exceptions and are recorded on their own in lk-2b06169a-a12f-47c0-a4b4-6f1ee865daa2 (finishing layer) and lk-2776d8fd-7067-4ba9-9090-f87e8a3f9644 (fully permit-exempt acts on public domain; those acts are carried out under the ministerial decree of 20 August 2012 on the code of good practice for sewer systems, which was not read).","LR5 improvement 2026-12-25: art. 4, fourth and fifth paragraphs, and the public-domain date of art. 22, second paragraph, are now stated in exceptions and timing with quotations; the permit-or-exempt condition now rests on arts. 4 and 21, with the report as supporting history only; cross-references point to the current records for art. 4, fourth and fifth paragraphs.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-07","evidenceIds":["e10","e4","e5"],"note":"Latest start among the rules the record states: on public domain the obligations of the Rainwater Regulation of 10 February 2023 apply only to permit applications filed from 7 January 2025 (Art. 22, second paragraph), except public domain in applications to subdivide land. For private land, Art. 4 applies from 2 October 2023 (Art. 22, first paragraph), so there the date is later than necessary; Art. 21 excludes earlier files and exempt works already started. The petrol-station example comes from a form in its version from 1 December 2025; it only illustrates the exception and does not set the date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-2816c764-e991-4b19-9c28-7472beeb9dcf

- inputSha256: `966411a774735589c6a2545e58a4d2637908339c30a7e02ae2ce25f8ce3e93f3`
- dependencyDigests: `{"lk-b35272e3-2f28-42e6-9992-e1d41796d4b3": "b49e9e9c448caddf18d21300aff655c5d09aab78fb787ce4c6b3fb0d6afdef6b"}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-34fc72a794ef32b0eb20e226 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7f3ee4ef34cf42ca67fcc971 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4cb2de3a3e14936a67e2471e (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-a2544eca13cd09b72fab724f (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-3f4ff264ea5735b07ab2361b (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-5997df877459836bd079ce46 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-ae9918abe3a303bb68aa618a (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-b3f67cdee910d8691a07e614 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-39779a8500c38b2897914121 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-2d464084862f2c296fc92d1b (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-eca84831ece0a920659eb2c4 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-57adbe842b691d31d3ebb11a (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-9b814a6366796b4627e7fb4f (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-03288790f59fac47d915894f (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-85cf009726543395cffa4a18 (context), flemish-dabm-decree-1995/p-e928c9f19b3a897496966bce (context), flemish-dabm-decree-1995/p-77dfa1b9752c21bcd7357a64 (cited), flemish-dabm-decree-1995/p-e4a4d481b0eb47d8cf9f8d15 (context), flemish-vlarema-2012/p-867f74acdd7bc689d2ffdc24 (context), flemish-vlarema-2012/p-5e18ce4fe9471b877a7668d0 (cited), flemish-vlarema-2012/p-b0b92d31a0278a6a394dd7e0 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-719608b09d9c15d0d8e33506 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7a3b7d9c4ceabaf187d71e15 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4c9897f575ba170c8670cff4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2816c764-e991-4b19-9c28-7472beeb9dcf","kind":"obligation","title":"Omgevingshandhavingsbesluit annex 1, art. 24 (versions from 1 April and 23 July 2026): it is an administrative infringement for a registered waste transporter (VLAREMA subsection 6.1.2) not to communicate every change in its registered data electronically to OVAM (VLAREMA art. 6.1.2.4, first paragraph, first sentence)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7f3ee4ef34cf42ca67fcc971","versionStart":"2026-07-23","quote":"ART 24. (vanaf 2026-07-23)"},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7f3ee4ef34cf42ca67fcc971","versionStart":"2026-07-23","quote":"Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, wordt beschouwd als een inbreuk:"},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-3f4ff264ea5735b07ab2361b","versionStart":"2026-07-23","quote":"6.1.2.4, eerste lid, eerste zin | Elke wijziging in de geregistreerde gegevens wordt elektronisch aan de OVAM meegedeeld."},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-b3f67cdee910d8691a07e614","versionStart":"2026-04-01","quote":"Art. 24. Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, wordt beschouwd als een inbreuk:"},{"id":"e5","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-eca84831ece0a920659eb2c4","versionStart":"2026-04-01","quote":"6.1.2.4, eerste lid, eerste zin | Elke wijziging in de geregistreerde gegevens wordt elektronisch aan de OVAM meegedeeld."},{"id":"e6","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-03288790f59fac47d915894f","versionStart":"2026-04-01","quote":"De lijst van inbreuken in het kader van milieuhandhaving, vermeld in artikel 16.6.6, §1, van het decreet van 5 april 1995, is opgenomen in bijlage 1, die bij dit besluit is gevoegd."},{"id":"e7","sourceId":"flemish-dabm-decree-1995","passageId":"p-77dfa1b9752c21bcd7357a64","versionStart":"2026-04-01","quote":"§2. De inbreuken, vermeld in paragraaf 1, eerste lid, worden gesanctioneerd met een bestuurlijke geldboete van 50 euro tot 400.000 euro."},{"id":"e8","sourceId":"flemish-vlarema-2012","passageId":"p-5e18ce4fe9471b877a7668d0","versionId":"1333901","versionStart":"2018-03-05","quote":"Daarvoor maakt de geregistreerde vervoerder gebruik van het webloket registraties van de OVAM."},{"id":"e9","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"De volgende regelgevende teksten treden in werking op 1 april 2026:"},{"id":"e10","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"3° dit besluit, met uitzondering van artikel 18"}],"actor":{"text":"Registered waste transporters (VLAREMA subsection 6.1.2).","evidenceIds":["e8"]},"action":{"text":"Failing to communicate every change in the registered data electronically to OVAM, as required by VLAREMA art. 6.1.2.4, first paragraph, first sentence, is listed as an administrative infringement.","evidenceIds":["e2","e3","e6","e7"]},"conditions":[{"text":"The actor holds a registration under VLAREMA subsection 6.1.2 and its registered data change.","evidenceIds":["e3","e8"]}],"timing":[{"text":"The row has the same wording in the annex 1, art. 24 version from 1 April 2026 and in the version from 23 July 2026.","evidenceIds":["e1","e3","e4","e5"]}],"quantities":[{"text":"Listed infringements are sanctioned with an administrative fine of EUR 50 to 400,000 (DABM art. 16.6.6, § 2).","evidenceIds":["e6","e7"]}],"limitations":["Covers only the annex 1, art. 24 row for VLAREMA art. 6.1.2.4, first paragraph, first sentence. VLAREMA subsection 6.1.2 is headed 'Registratie van vervoerders van afvalstoffen' (Codex table of contents of flemish-vlarema-2012); art. 6.1.2.4 (version from 5 March 2018) also requires the registered transporter to use OVAM's web portal for registrations, which is not part of the listed row. Only the first sentence of the first paragraph is listed. Whether a construction company carrying its own waste must register under subsection 6.1.2 (VLAREMA art. 6.1.2.1) was not checked. Art. 6.1.2.4 is not mentioned in the VLAREMA amending decree of 5 June 2026. Data on simple request is in lk-2bc9e849-2d4b-4925-ba68-f8aaf4a91d4c; the annual report in lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56.","Annex 1 lists provisions whose breach 'wordt beschouwd als een inbreuk' (an administrative infringement under DABM art. 16.6.6, with Omgevingshandhavingsbesluit art. 5); DABM art. 16.6.6, § 2 sets the administrative fine range of EUR 50 to 400,000 (record lk-b35272e3-2f28-42e6-9992-e1d41796d4b3). The annex sets no amount per row. A provision that is not on the list is not thereby lawful or unpunished: other breaches of environmental rules can be offences (misdrijven) under DABM title XVI, which were not researched here.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). Annex 1, art. 24 is archived in a version from 1 April 2026 (inside 'BIJLAGE 1 (vanaf 2026-04-01)') and in a version headed 'ART 24. (vanaf 2026-07-23)'; the cited row has the same wording in both. The later annex versions in the archive (from 3 November and 11 December 2026) do not contain art. 24. The authentic Gazette text, corrections and amendments after the archive date were not verified.","LR5 improvement 2026-12-25: created as an atomic successor of lk-0b6b381a-d7d0-4f1b-99f1-1fb2aabe2be9 after the blind Opus initial review claude-w25-rev-b found that record compound (two separately listed annex 1, art. 24 rows for two registered actor groups); claude-w25-rev-a recorded the same point as a minor remark. The twin row for the other actor group is in lk-df67ce7d-eac6-461a-9697-91d6b18f9795.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-0b6b381a-d7d0-4f1b-99f1-1fb2aabe2be9","evidenceIds":["e3","e5"],"note":"Atomic successor: the annex 1, art. 24 row for VLAREMA art. 6.1.2.4 (registered transporters)."},{"type":"DEPENDS_ON","target":"lk-b35272e3-2f28-42e6-9992-e1d41796d4b3","evidenceIds":["e6","e7"],"note":"Infringement regime and fine range of DABM art. 16.6.6, §§ 1-2 (EUR 50 to 400,000) with Omgevingshandhavingsbesluit art. 5, recorded in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e4","e5","e6","e7","e9","e10"],"note":"Art. 25 of the Flemish government decree of 23 May 2025 (Omgevingshandhavingsbesluit) brings the decree, with annex 1, into force on 1 April 2026. The row for VLAREMA art. 6.1.2.4 is in the annex version of that day and, in the same words, in the version of art. 24 from 23 July 2026. The fine range of DABM art. 16.6.6, § 2 also starts on 1 April 2026. The duty to report changes is older (VLAREMA art. 6.1.2.4, archived from 5 March 2018); how breaches before 1 April 2026 were punished is not covered."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-472c2d62-7207-4e5c-ad77-4c55ff919c13

- inputSha256: `de0bdaf5c8d68c6cfec30b953ebbf43f9ba83aefa1a40535a4e967d7d9c181b0`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-3ff5b0d8b5b23158c49edce9 (context), flemish-heritage-government-decree-2014/p-e0b4caf58b19318f49cd0a8f (cited), flemish-heritage-government-decree-2014/p-2c0791efe746f563b79f3956 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-bdbe356b44407963acd9f30f (context), flemish-heritage-local-policy-amendment-2022-09-02/p-284a9ee9c85c3008243148f7 (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-9d7aacdbd735986c7ca7e61e (context), flemish-heritage-local-policy-amendment-2022-09-02/p-ce46be4facd1c609f4b68412 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-60af0d4f696b2d05997e535a (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-8d3fc0bc3a7ad6aa5254d4c0 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-ef22941f26e87e0ccd86ac9a (context), flemish-heritage-local-policy-amendment-2022-09-02/p-4307bba4e6b3180e441d2cee (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-d4e0a5aac38050c91ea89027 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-472c2d62-7207-4e5c-ad77-4c55ff919c13","kind":"deadline","title":"Premium for archaeological research of human inhumation remains (Government decree art. 11.11.8, first paragraph): the agency may ask for missing items within 30 days; not adding them in time is a deemed refusal","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e0b4caf58b19318f49cd0a8f","versionId":"1456032","versionStart":"2023-01-01","quote":"Het agentschap gaat na of de aanvraag voldoet aan de voorwaarden, vermeld in artikel 11.11.6. Als de aanvraag onvolledig is, kan het agentschap binnen een termijn van dertig dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend, de aanvrager schriftelijk vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarin dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk op de hoogte."},{"id":"e2","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-284a9ee9c85c3008243148f7","quote":"wordt een afdeling 11, die bestaat uit artikel 11.11.1 tot en met 11.11.9, toegevoegd"},{"id":"e3","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-60af0d4f696b2d05997e535a","quote":"Archeologisch onderzoek van menselijke inhumatieresten komt alleen in aanmerking voor de premie vermeld in artikel 11.11.1 van het Onroerenderfgoedbesluit van 16 mei 2014 als het veldwerk van dat onderzoek aanvangt na 1 januari 2023."},{"id":"e4","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-4307bba4e6b3180e441d2cee","quote":"Dit besluit treedt in werking op 1 januari 2023"}],"actor":{"text":"The agency, which checks the premium application, and the applicant for the premium for archaeological research of human inhumation remains.","evidenceIds":["e1"]},"action":{"text":"The agency checks whether the application meets the conditions of art. 11.11.6. If the application is incomplete, the agency may ask the applicant in writing to add the missing data or documents and set the term for doing so. If the applicant does not add them within that term, the application is deemed refused, and the agency informs the applicant of this in writing.","evidenceIds":["e1"]},"conditions":[{"text":"The application is incomplete.","evidenceIds":["e1"]}],"timing":[{"text":"The agency's request must be made within 30 days, starting on the day after the day the application was filed.","evidenceIds":["e1"]},{"text":"The applicant adds the missing data or documents within the term that the agency sets.","evidenceIds":["e1"]}],"quantities":[{"text":"30 days for the agency's request for missing data or documents.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived Article 11.11.8. (Codex version 1456032; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Split on 25 December 2026 from lk-f2f2a703-2ac6-46eb-afc6-e43b4f5328ec; this record states only the first paragraph of art. 11.11.8 (completeness request and deemed refusal). The 90-day decision term of the second paragraph is in lk-fb6aced0-9732-4ef7-9caa-9ad6909b8074.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f2f2a703-2ac6-46eb-afc6-e43b4f5328ec","evidenceIds":["e1"],"note":"Atomic successor: the completeness request and deemed refusal of art. 11.11.8, first paragraph."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e1","e2","e3","e4"],"note":"Start of art. 11.11.8 of the Government decree of 16 May 2014. Art. 78 of the Flemish Government decree of 2 September 2022 added arts. 11.11.1 to 11.11.9, and under art. 94 it entered into force on 1 January 2023, so there was no earlier version. Under art. 88 this premium covers only research whose fieldwork starts after 1 January 2023, so the first applications came after this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-55a1460e-fd70-432a-a166-5d2dae8525c0

- inputSha256: `97fa5868358da988fedec46581f824cea3cf0101915d24be1198ccb680921deb`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-cbb746f23df7306ca7cdea96 (context), flemish-heritage-government-decree-2014/p-9050505082f6f37c7ae63d9c (cited), flemish-heritage-government-decree-2014/p-ec6d03273a888d12ed1e738c (context), flemish-heritage-local-policy-amendment-2022-09-02/p-be397d9a2c7b83a769289244 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-3da58d345204887cdccd5510 (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-ce46be4facd1c609f4b68412 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-55a1460e-fd70-432a-a166-5d2dae8525c0","kind":"deadline","title":"Excessive excavation cost premium application window","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-9050505082f6f37c7ae63d9c","versionId":"1278867","versionStart":"2016-01-01","quote":"De premie voor buitensporige opgravingskosten kan aangevraagd worden vanaf de indiening van het archeologierapport tot 120 dagen erna."},{"id":"e2","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-3da58d345204887cdccd5510","quote":"Als het archeologierapport vóór 1 januari 2023 werd bezorgd, wordt de aanvraag voor een premie voor buitensporige opgravingskosten vermeld in artikel 11.7.2 behandeld conform de regels die golden voorafgaand aan die datum."}],"actor":{"text":"Applicant for excessive archaeological excavation cost premium","evidenceIds":["e1"]},"action":{"text":"Apply for the premium within the archived application period.","evidenceIds":["e1"]},"timing":[{"text":"From submission of the archaeological report until 120 days afterwards.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from archived Art. 11.7.8; version 1278867 (2016-01-01T00:00:00 to ?); batch P1-015 package rq-970ceca8982c51b05d3463c37bb52ab4. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination.","LR5 improvement 2026-12-25: this window does not establish eligibility. Article 11.7.3 limits the premium to archaeological excavations in projects under Article 5.4.1 of the Heritage Decree and sets conditions on the excavation and the beneficiary (lk-997efe95-68dc-4667-8d2a-6208181c0ba1); Article 11.7.1 refuses the premium in four cases, among them projects whose client belongs to the real estate sector (lk-a39c280a-9e1e-4a53-9004-990d59220bd7); a premium can only be granted within the available budget credits (Article 11.7.2). At most one premium per mandatory excavation (Article 11.7.6) and the agency's decision within ninety days after receipt of the complete application (Article 11.7.9) are separate rules not recorded here."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-01-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of art. 11.7.8 of the Government decree of 16 May 2014, the only article that holds this window. The act that inserted it is not archived, so the date rests on the publisher's version date. The Codex shows the rules on the archaeology report (Heritage Decree, art. 5.4.20) only from a later date, so the first applications may have come later. The window has not changed since, but the conditions for the premium have: arts. 11.7.1 and 11.7.3 have their present wording since 1 January 2023, and if the archaeology report was delivered before that date the earlier rules apply (art. 86 of the decree of 2 September 2022)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-6cdacea7-f4b5-4295-a551-03a72101e339

- inputSha256: `663bfb49fed3cddfcf46030f034aef58a472b54121b5ba8172197fc423ffe4c0`
- dependencyDigests: `{"lk-be0d4e74-5566-4289-8279-f42201c4ea8a": "88aa9de8bec68675438e2964976d527083031dd80360d85632a7022488a56b73"}`
- passages: flemish-vlarem-ii-1995/p-ad2057b3fb29f367f1e29850 (context), flemish-vlarem-ii-1995/p-fd31c82a7a5c35d1e4e534e7 (cited), flemish-vlarem-ii-1995/p-da22ed0b9544e428d3702f4d (cited), flemish-vlarem-ii-1995/p-898beabcb97888fa6bf65810 (context), flemish-vlarem-ii-1995/p-521422fd200c1c2bbc84c1ed (context), flemish-vlarem-ii-1995/p-f23226341a3f3e74ef99d384 (cited), flemish-vlarem-ii-1995/p-f5bef836f6ddc9fc88b4faa5 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-a75eb364186f783cfa3ba105 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-9277940993c007a797e02c9a (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-9c6e9421f3b3d5a7d74a6f7e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6cdacea7-f4b5-4295-a551-03a72101e339","kind":"obligation","title":"VLAREM II annex 5.17.2, point 6, third and fourth paragraphs (version from 1 January 2025): in derogation from the former-annex rule, double-walled tanks built before 1 January 2025 meet the rules on monitored penetrations below liquid level from the first general inspection after 1 January 2026, or a bund is provided instead; private heating-oil tanks with a content of less than 5,000 kg need not meet the rules on monitored penetrations below liquid level","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fd31c82a7a5c35d1e4e534e7","versionStart":"2025-01-01","quote":"BIJLAGE 5.17.2. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da22ed0b9544e428d3702f4d","versionStart":"2025-01-01","quote":"Bij dubbelwandige houders worden alle aansluitingen via het dak of de bovenste beschrijvende van de houder uitgevoerd. Het is immers weinig zinvol om een houder te voorzien van een dubbele wand als die niet bewaakt doorboord wordt onder het vloeistofniveau. Als dat niet mogelijk is (onder meer omdat de houder te hoog of de vloeistof te zwaar is of door een historische opstelling), kan een aansluiting onder het vloeistofniveau gebruikt worden. Die aansluitingen onder het vloeistofniveau moeten bewaakte doorboringen zijn. Bewaakte doorboringen zijn dubbelwandig uitgevoerd waarbij de tussenruimte wordt aangesloten op een lekdetectiesysteem van de houder of een apart lekdetectiesystem. In beide gevallen wordt in een alarmsignaal voorzien en wordt de klep in de aanzuigleiding automatisch gesloten als een lek wordt gedetecteerd."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f23226341a3f3e74ef99d384","versionStart":"2025-01-01","quote":"In afwijking van het vorige lid voldoen dubbelwandige houders die vóór 1 januari 2025 gebouwd zijn, vanaf het eerstvolgende algemene onderzoek na 1 januari 2026 aan de bepalingen rond bewaakte doorboringen onder het vloeistofniveau. Als alternatief voor het bewaakt uitvoeren van doorboringen onder het vloeistofniveau kan in een inkuiping voorzien worden."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f23226341a3f3e74ef99d384","versionStart":"2025-01-01","quote":"Particuliere stookolietanks met een inhoud van minder dan 5000 kilogram hoeven niet te voldoen aan de bepalingen rond bewaakte doorboringen onder het vloeistofniveau."},{"id":"e7","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-9277940993c007a797e02c9a","versionStart":"2025-01-01","quote":"Dit besluit treedt in werking op 1 januari 2025, met uitzondering van artikel 71, dat in werking treedt op 31 december 2024."}],"actor":{"text":"Operator of a double-walled fixed tank built before 1 January 2025 to which annex 5.17.2 applies, and the expert who carries out its general inspection.","evidenceIds":["e5"]},"action":{"text":"From the first general inspection after 1 January 2026, the tank meets the annex 5.17.2 rules on monitored penetrations below liquid level, or a bund is provided instead.","evidenceIds":["e5"]},"conditions":[{"text":"Point 1 (general part) of annex 5.17.2, quoted as context: in double-walled tanks all connections go through the roof or top; where a connection below liquid level is unavoidable it must be a monitored penetration, built double-walled with the interspace connected to the tank's or a separate leak-detection system, with an alarm signal and automatic closing of the valve in the suction line when a leak is detected.","evidenceIds":["e2"]},{"text":"Applies only to double-walled tanks built before 1 January 2025, in derogation from the rule that such tanks meet the annex as it applied before that date.","evidenceIds":["e5"]}],"exceptions":[{"text":"Instead of making penetrations below liquid level monitored, a bund (inkuiping) may be provided.","evidenceIds":["e5"]},{"text":"Private heating-oil tanks with a content of less than 5,000 kg need not meet the rules on monitored penetrations below liquid level.","evidenceIds":["e6"]}],"timing":[{"text":"From the first general inspection after 1 January 2026; annex version from 1 January 2025.","evidenceIds":["e5","e1"]}],"quantities":[{"text":"Private heating-oil tanks: content of less than 5,000 kg.","evidenceIds":["e6"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); annex 5.17.2 is shown in the version 'vanaf 2025-01-01'. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists annex 5.17.2 in its table of contents only with the version '01/01/2025 - ...', and no other version; a consolidation is not the Belgian Official Gazette, whose texts were not read.","The annexes 5.17.2, 5.17.3 and 5.17.7 apply to classified tanks of chapter 5.6 and section 5.17.4 and to private heating-oil tanks of chapter 6.5 as the articles refer to them; much of their text addresses tank and system builders and the recognised experts who inspect them.","Extraction anomaly: the annex text is mechanically labelled 'Art. 6.5.7.2' in the passage index because it follows that article; the annex headings in the text ('BIJLAGE 5.17.x. (vanaf 2025-01-01)') show the real location.","e2 is quoted from point 1 (general part) of annex 5.17.2, not from point 6; it gives the substantive rule on monitored penetrations to which the point 6 catch-up and exemption refer. What a 'general inspection' (algemeen onderzoek) is, and when it falls due, follow from the articles of the chapter that applies to the tank, not read for this record. The fourth paragraph of point 6 does not say whether the private-tank exemption is limited to tanks built before 1 January 2025.","LR5 improvement 2026-12-25 (split from lk-da062a5b-217d-495e-bd77-e7b61fcb953d, itself split from lk-d5855840-ce1c-4a09-8096-9120c0e0c765): after blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (finding f1 each, package lp-e1cf630e6654f8a995556405), this record states only the point 6 catch-up for double-walled tanks built before 1 January 2025 with the bund alternative and the private heating-oil exemption; the point 1 rule that openings and connections of private heating-oil tanks under 5,000 kg are placed above the maximum fuel level belongs to the annex version for tanks built from 1 January 2025 and is stated in lk-e0d5a197-ac7d-4e7d-8423-5c3706e453b5.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-da062a5b-217d-495e-bd77-e7b61fcb953d","evidenceIds":["e5","e6"],"note":"Atomic successor: point 6 catch-up of monitored penetrations for double-walled tanks built before 2025, with the bund alternative and the private heating-oil exemption."},{"type":"EXCEPTION_TO","target":"lk-be0d4e74-5566-4289-8279-f42201c4ea8a","evidenceIds":["e5"],"note":"'In afwijking van het vorige lid': derogates from the rule that tanks built before 1 January 2025 meet the former annex."}],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e7"],"note":"Annex 5.17.2 was replaced from 1 January 2025 (art. 72 of the Flemish government decree of 6 September 2024)."},"applicationFrom":{"status":"KNOWN","value":"2026-01-02","evidenceIds":["e5"],"note":"The duty starts with the first general inspection \"after 1 January 2026\", so 2 January 2026 is the earliest possible day; for a given tank it is the day of that inspection. The exemption for private heating-oil tanks of less than 5,000 kg has been in the annex since 1 January 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-807c8edb-c78c-4986-8277-95ddc27f9184

- inputSha256: `5d10838fd0578b3dfac29bc32dec921ef68dfb5e3735adfd2545438bbb8895d5`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-88dd710a28962393d0a5e720 (context), flemish-heritage-government-decree-2014/p-0271f1cea554d337fc53ddc4 (cited), flemish-heritage-government-decree-2014/p-bdf9a33f4a7128579a1a079a (context), flemish-heritage-permits-premiums-amendment-2020-12-11/p-27c3606f340b977062e54217 (context), flemish-heritage-permits-premiums-amendment-2020-12-11/p-d0d92b90bd3444a67dc3bc86 (cited), flemish-heritage-permits-premiums-amendment-2020-12-11/p-41d37aa79b1b38b8c898382e (context), flemish-heritage-permits-premiums-amendment-2020-12-11/p-45620aea6c9e4784f608cb2c (context), flemish-heritage-permits-premiums-amendment-2020-12-11/p-f3f971fba217c0b2db4104ca (cited), flemish-heritage-permits-premiums-amendment-2020-12-11/p-c9447da96a385cf6d9cb42f6 (context), flemish-heritage-permits-premiums-amendment-2020-12-11/p-0803f2502c0a2722d2e7e2cc (context), flemish-heritage-permits-premiums-amendment-2020-12-11/p-bcaa6be0288119ae01709398 (cited), flemish-heritage-permits-premiums-amendment-2020-12-11/p-230c05153d14bf927fd196b2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-807c8edb-c78c-4986-8277-95ddc27f9184","kind":"financial","title":"Heritage premium via call: advance payment request","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-0271f1cea554d337fc53ddc4","versionId":"1413748","versionStart":"2020-12-15","quote":"De premienemer kan bij de start van de werken of diensten een voorschot van 50 % van de toegekende erfgoedpremie vragen."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-0271f1cea554d337fc53ddc4","versionId":"1413748","versionStart":"2020-12-15","quote":"Hij dient daarvoor schriftelijk of via het daarvoor voorziene digitale platform een aanvraag in bij het agentschap."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-0271f1cea554d337fc53ddc4","versionId":"1413748","versionStart":"2020-12-15","quote":"Die aanvraag bevat, als dat van toepassing is:"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-0271f1cea554d337fc53ddc4","versionId":"1413748","versionStart":"2020-12-15","quote":"1° de bestelling van de werken of diensten;"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-0271f1cea554d337fc53ddc4","versionId":"1413748","versionStart":"2020-12-15","quote":"2° een afschrift van het aanvangsbevel;"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-0271f1cea554d337fc53ddc4","versionId":"1413748","versionStart":"2020-12-15","quote":"3° het borgstellingbewijs;"},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-0271f1cea554d337fc53ddc4","versionId":"1413748","versionStart":"2020-12-15","quote":"4° het rekeningnummer waarop de premie moet worden gestort;"},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-0271f1cea554d337fc53ddc4","versionId":"1413748","versionStart":"2020-12-15","quote":"5° de data van de werfvergaderingen."},{"id":"e9","sourceId":"flemish-heritage-permits-premiums-amendment-2020-12-11","passageId":"p-d0d92b90bd3444a67dc3bc86","quote":"de zinssnede \"een schriftelijke aanvraag\" wordt vervangen door de zinssnede \"schriftelijk of via het daarvoor voorziene digitale platform een aanvraag\""},{"id":"e10","sourceId":"flemish-heritage-permits-premiums-amendment-2020-12-11","passageId":"p-f3f971fba217c0b2db4104ca","quote":"Ontvankelijke premieaanvragen, ingediend vóór de datum van inwerkingtreding van dit besluit, worden behandeld conform de regels die golden voorafgaand aan die datum."},{"id":"e11","sourceId":"flemish-heritage-permits-premiums-amendment-2020-12-11","passageId":"p-bcaa6be0288119ae01709398","quote":"Dit besluit treedt in werking op de dag van de bekendmaking ervan in het Belgisch Staatsblad."}],"actor":{"text":"Premium beneficiary","evidenceIds":["e1","e2"]},"action":{"text":"May request an advance of 50% of the awarded heritage premium at the start of the works or services, by an application to the agency in writing or through the digital platform provided for it.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The application contains, where applicable: (1) the order for the works or services; (2) a copy of the start order; (3) the proof of the guarantee (borgstellingbewijs); (4) the account number to which the premium is to be paid; (5) the dates of the site meetings.","evidenceIds":["e3","e4","e5","e6","e7","e8"]}],"timing":[{"text":"At start of work or services.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"50% of awarded heritage premium.","evidenceIds":["e1","e2"]}],"limitations":["Unreviewed research from archived Art. 11.2.36; version 1413748 (2020-12-15T00:00:00 to ?); batch P1-015 package rq-20c98630f5e8c42b5c9dd62109c0a5ff. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination.","LR5 improvement 2026-12-25: action now states the option ('kan') instead of an instruction, and the five contents of the application that Art. 11.2.36 lists, each 'als dat van toepassing is', added as a condition with the exact quotation (reviews claude-w25-rev-a, claude-w25-rev-b and claude-20261223-rv2a). The article does not say who decides which contents apply and sets no term for paying the advance."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-12-15","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"],"note":"Start of the present wording of art. 11.2.36 of the Government decree of 16 May 2014. Art. 45 of the Flemish Government decree of 11 December 2020 added the digital platform and the words \"werken of diensten\". That decree entered into force on the day of its publication (art. 76), which the Codex shows as 15 December 2020. An earlier wording of the article applied before. Admissible premium applications filed before that date follow the older rules (art. 73)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-be0d4e74-5566-4289-8279-f42201c4ea8a

- inputSha256: `88aa9de8bec68675438e2964976d527083031dd80360d85632a7022488a56b73`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ad2057b3fb29f367f1e29850 (context), flemish-vlarem-ii-1995/p-fd31c82a7a5c35d1e4e534e7 (cited), flemish-vlarem-ii-1995/p-da22ed0b9544e428d3702f4d (context), flemish-vlarem-ii-1995/p-521422fd200c1c2bbc84c1ed (context), flemish-vlarem-ii-1995/p-f23226341a3f3e74ef99d384 (cited), flemish-vlarem-ii-1995/p-f5bef836f6ddc9fc88b4faa5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-be0d4e74-5566-4289-8279-f42201c4ea8a","kind":"obligation","title":"VLAREM II annex 5.17.2, point 6, first and second paragraphs (construction and control of fixed tanks, version from 1 January 2025): the annex applies to tanks built from 1 January 2025; unless otherwise provided, tanks built before 1 January 2025 meet annex 5.17.2 as it applied before that date","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fd31c82a7a5c35d1e4e534e7","versionStart":"2025-01-01","quote":"BIJLAGE 5.17.2. (vanaf 2025-01-01)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f23226341a3f3e74ef99d384","versionStart":"2025-01-01","quote":"Deze bijlage is van toepassing op houders die gebouwd zijn vanaf 1 januari 2025."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f23226341a3f3e74ef99d384","versionStart":"2025-01-01","quote":"Behoudens andersluidende bepalingen voldoen houders die vóór 1 januari 2025 gebouwd zijn, aan de bepalingen van bijlage 5.17.2, zoals van toepassing vóór 1 januari 2025."}],"actor":{"text":"Operators of fixed tanks to which annex 5.17.2 applies through the articles that refer to it, and the builders and experts who build and control those tanks.","evidenceIds":["e3","e4"]},"action":{"text":"Apply annex 5.17.2 in the version from 1 January 2025 to tanks built from that date, and annex 5.17.2 as it applied before 1 January 2025 to tanks built before that date, unless otherwise provided.","evidenceIds":["e3","e4"]},"conditions":[{"text":"The decisive date is the date on which the tank was built.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"The former-annex rule for tanks built before 1 January 2025 applies unless otherwise provided ('Behoudens andersluidende bepalingen'); point 6, third paragraph, is such a provision for double-walled tanks (stated in lk-da062a5b-217d-495e-bd77-e7b61fcb953d).","evidenceIds":["e4"]}],"timing":[{"text":"Tanks built from 1 January 2025 follow the annex version from 1 January 2025.","evidenceIds":["e1","e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); annex 5.17.2 is shown in the version 'vanaf 2025-01-01'. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists annex 5.17.2 in its table of contents only with the version '01/01/2025 - ...', and no other version; a consolidation is not the Belgian Official Gazette, whose texts were not read.","The annexes 5.17.2, 5.17.3 and 5.17.7 apply to classified tanks of chapter 5.6 and section 5.17.4 and to private heating-oil tanks of chapter 6.5 as the articles refer to them; much of their text addresses tank and system builders and the recognised experts who inspect them.","Extraction anomaly: the annex text is mechanically labelled 'Art. 6.5.7.2' in the passage index because it follows that article; the annex headings in the text ('BIJLAGE 5.17.x. (vanaf 2025-01-01)') show the real location.","The text of annex 5.17.2 as it applied before 1 January 2025 is not archived, so what a tank built before that date must meet stays unknown.","LR5 improvement 2026-12-24 (split from lk-d5855840-ce1c-4a09-8096-9120c0e0c765): this record states the temporal scope of point 6 only; the catch-up for double-walled tanks with the private heating-oil exemption is stated in lk-da062a5b-217d-495e-bd77-e7b61fcb953d and the prototype-inspection transition in lk-74675622-f358-4efd-92bc-bdebc885f8f4.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d5855840-ce1c-4a09-8096-9120c0e0c765","evidenceIds":["e3","e4"],"note":"Atomic successor: temporal scope of annex 5.17.2 (tanks built from or before 1 January 2025)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e3","e4"],"note":"Annex 5.17.2 of VLAREM II is archived in the version from 1 January 2025, and point 6 itself makes that day the dividing line: the annex applies to tanks built from 1 January 2025, older tanks stay under the former annex unless other provisions say otherwise. The former annex is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-bf16207c-ecb7-474a-a97b-111ca3df459a

- inputSha256: `e20f81dbc515fcb0a08d98241846dba9c15dd85796edd480bd025869822b872e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-2adbd23d3881a754c05b052d (context), flemish-vlarem-ii-1995/p-0c16efa622a21cc35d4efaa5 (cited), flemish-vlarem-ii-1995/p-e81a5ebb6b77c37ef6410193 (context), flemish-dabm-decree-1995/p-726c8a726f96d8ab662d07fe (context), flemish-dabm-decree-1995/p-3ba4554a7fab5e107f0d3313 (cited), flemish-dabm-decree-1995/p-291f56bf02cf85c506305669 (context), flemish-dabm-decree-1995/p-84e5359dabbc4990780a137a (context), flemish-dabm-decree-1995/p-6a099354249c1d25f63e3842 (cited), flemish-dabm-decree-1995/p-9fc061322dd01a0afa67f13e (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-bf16207c-ecb7-474a-a97b-111ca3df459a","kind":"threshold","title":"VLAREM II annex 1, rubric 50 (version from 3 November 2026; the archived version from 26 September 2027 has the same rubric 50 row): a store of de-icing salt (strooizout) of more than 20 tonnes, other than stores of rubric 48 (sea-port transit stores), is a class 2 installation; under DABM art. 5.2.1, § 6, the operation or change of a classified installation or activity of the first or second class needs an environmental permit, and that permit concerns the classified installation or activity of which the store is part","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0c16efa622a21cc35d4efaa5","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"50. | Zout (strooizout) opslagplaatsen van strooizout, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, van meer dan 20 ton | 2 | | | | A"},{"id":"e2","sourceId":"flemish-dabm-decree-1995","passageId":"p-3ba4554a7fab5e107f0d3313","versionStart":"2017-02-23","quote":"Voor de exploitatie van een ingedeelde inrichting of activiteit van de eerste of de tweede klasse of voor de verandering ervan is een omgevingsvergunning vereist"},{"id":"e3","sourceId":"flemish-dabm-decree-1995","passageId":"p-6a099354249c1d25f63e3842","versionStart":"2017-02-23","quote":"In voorkomend geval omvat een ingedeelde inrichting of activiteit van de eerste klasse ook alle inrichtingen of activiteiten van de tweede en de derde klasse die samen op de locatie worden geëxploiteerd."},{"id":"e4","sourceId":"flemish-dabm-decree-1995","passageId":"p-9fc061322dd01a0afa67f13e","versionStart":"2017-02-23","quote":"§ 4. Een ingedeelde inrichting of activiteit is van de tweede klasse als ze bestaat uit minstens één inrichting of activiteit die van de tweede klasse is, maar geen inrichting of activiteit omvat die van de eerste klasse is."}],"actor":{"text":"The operator of a de-icing salt store, for example a road contractor or depot holding salt for winter maintenance.","evidenceIds":["e1"]},"action":{"text":"A store of more than 20 tonnes of de-icing salt is a class 2 installation (rubric 50). The operation or change of the classified installation or activity of which it is part needs an environmental permit (DABM art. 5.2.1, § 6, first subparagraph). That classified installation or activity is of the second class if it has at least one class 2 installation and no class 1 installation (§ 4); where it is of the first class, it also includes the second- and third-class installations operated together at the location (§ 3).","evidenceIds":["e1","e2","e3","e4"]},"exceptions":[{"text":"Stores of rubric 48 (sea-port and harbour transit stores) are excluded from rubric 50.","evidenceIds":["e1"]}],"quantities":[{"text":"More than 20 tonnes of de-icing salt: class 2.","evidenceIds":["e1"]}],"limitations":["Source: plain-text Codex Vlaanderen consolidation of VLAREM II archived with SHA-256 1acee144…dedbe744c. The classification list (annex 1, formerly VLAREM I) is embedded in this text and its rows are mechanically labelled 'Art. 5.59.1.2 §3' by the extraction; the label is wrong and the passage is annex 1 text, not art. 5.59.1.2.","Rubrics 46 to 56.2 are quoted from the annex 1 version headed 'Rubriek 46 tot 56.2. (vanaf 2026-11-03 tot 2027-09-25)'. The later version from 26 September 2027 is archived (flemish-vlarem-ii-annex-1-rubrics-46-56-2027-09-26, Codex version 1517813); in it the rubric 50 row reads word for word as the row quoted here ('opslagplaatsen van strooizout, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, van meer dan 20 ton'), with class 2 and code A, so the archived texts show no change to rubric 50 on that date. Whether the archived versions are in force was not verified against the Belgian Official Gazette, and later amendments were not checked.","Only the description and the class are read from each row; the further columns (codes such as W, T, N, M, A, B, O) were not interpreted. The permit consequence follows from DABM art. 5.2.1, § 6 (archived DABM text, version from 23 February 2017), not from the annex row; art. 6 of the decree of 25 April 2014 on the environmental permit, to which § 6 refers, was not read for this record.","No lower class is listed for 20 tonnes or less; whether such stores fall under another rubric was not checked.","Sectoral conditions for de-icing salt stores (if any in part 5) were not read.","Whether a given site activity is classified, in which class, and who is the operator (contractor, specialised subcontractor or client) depends on the facts and on the permit or notification; Flie must not decide classification.","LR5 improvement 2026-12-25: after blind Opus initial reviews claude-w25-rev-a (findings f1, f2) and claude-w25-rev-b (finding f1), package lp-e1cf630e6654f8a995556405, the permit consequence is now sourced from DABM art. 5.2.1, § 6, first subparagraph (e2), and §§ 3 and 4 (e3, e4) state that the permit concerns the classified installation or activity as a whole; the unsourced class statement was removed, and the note that the version from 26 September 2027 is not archived was wrong: that version keeps rubric 50 unchanged, so the title no longer ends the rule on 25 September 2027.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e2","e3","e4"],"note":"Start of the archived version of annex 1 of VLAREM II, rubrics 46 to 56.2, the latest version start among the quoted passages. The permit rule of DABM art. 5.2.1 is archived from 23 February 2017. An earlier version of rubric 50 may have applied before 3 November 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived version of the list ends on 25 September 2027, but the archived version from 26 September 2027 repeats rubric 50 word for word. Later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-df67ce7d-eac6-461a-9697-91d6b18f9795

- inputSha256: `276a753e946b14d14e17b662db7d19900bf4ec4e48f00f5fc71a6203501e3eed`
- dependencyDigests: `{"lk-b35272e3-2f28-42e6-9992-e1d41796d4b3": "b49e9e9c448caddf18d21300aff655c5d09aab78fb787ce4c6b3fb0d6afdef6b"}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-34fc72a794ef32b0eb20e226 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7f3ee4ef34cf42ca67fcc971 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4cb2de3a3e14936a67e2471e (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-a2544eca13cd09b72fab724f (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-3f4ff264ea5735b07ab2361b (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-5997df877459836bd079ce46 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-ae9918abe3a303bb68aa618a (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-b3f67cdee910d8691a07e614 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-39779a8500c38b2897914121 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-2d464084862f2c296fc92d1b (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-eca84831ece0a920659eb2c4 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-57adbe842b691d31d3ebb11a (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-9b814a6366796b4627e7fb4f (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-03288790f59fac47d915894f (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-85cf009726543395cffa4a18 (context), flemish-dabm-decree-1995/p-e928c9f19b3a897496966bce (context), flemish-dabm-decree-1995/p-77dfa1b9752c21bcd7357a64 (cited), flemish-dabm-decree-1995/p-e4a4d481b0eb47d8cf9f8d15 (context), flemish-vlarema-2012/p-9ec27ceacc4eca7906cf81db (context), flemish-vlarema-2012/p-a421dd7555c5f6906a0893a4 (cited), flemish-vlarema-2012/p-d484c3453186cdc2e6187c85 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-719608b09d9c15d0d8e33506 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7a3b7d9c4ceabaf187d71e15 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4c9897f575ba170c8670cff4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-df67ce7d-eac6-461a-9697-91d6b18f9795","kind":"obligation","title":"Omgevingshandhavingsbesluit annex 1, art. 24 (versions from 1 April and 23 July 2026): it is an administrative infringement for a registered collector, waste dealer or broker (VLAREMA subsection 6.1.3) not to communicate every change in its registered data electronically to OVAM (VLAREMA art. 6.1.3.4, first paragraph, first sentence)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7f3ee4ef34cf42ca67fcc971","versionStart":"2026-07-23","quote":"ART 24. (vanaf 2026-07-23)"},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7f3ee4ef34cf42ca67fcc971","versionStart":"2026-07-23","quote":"Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, wordt beschouwd als een inbreuk:"},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-3f4ff264ea5735b07ab2361b","versionStart":"2026-07-23","quote":"6.1.3.4, eerste lid, eerste zin | Elke wijziging in de geregistreerde gegevens wordt elektronisch aan de OVAM meegedeeld."},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-b3f67cdee910d8691a07e614","versionStart":"2026-04-01","quote":"Art. 24. Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, wordt beschouwd als een inbreuk:"},{"id":"e5","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-eca84831ece0a920659eb2c4","versionStart":"2026-04-01","quote":"6.1.3.4, eerste lid, eerste zin | Elke wijziging in de geregistreerde gegevens wordt elektronisch aan de OVAM meegedeeld."},{"id":"e6","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-03288790f59fac47d915894f","versionStart":"2026-04-01","quote":"De lijst van inbreuken in het kader van milieuhandhaving, vermeld in artikel 16.6.6, §1, van het decreet van 5 april 1995, is opgenomen in bijlage 1, die bij dit besluit is gevoegd."},{"id":"e7","sourceId":"flemish-dabm-decree-1995","passageId":"p-77dfa1b9752c21bcd7357a64","versionStart":"2026-04-01","quote":"§2. De inbreuken, vermeld in paragraaf 1, eerste lid, worden gesanctioneerd met een bestuurlijke geldboete van 50 euro tot 400.000 euro."},{"id":"e8","sourceId":"flemish-vlarema-2012","passageId":"p-a421dd7555c5f6906a0893a4","versionId":"1333905","versionStart":"2018-03-05","quote":"Daarvoor maakt de geregistreerde inzamelaar, afvalstoffenhandelaar of -makelaar gebruik van het webloket registraties van de OVAM."},{"id":"e9","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"De volgende regelgevende teksten treden in werking op 1 april 2026:"},{"id":"e10","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"3° dit besluit, met uitzondering van artikel 18"}],"actor":{"text":"Registered collectors, waste dealers or brokers (VLAREMA subsection 6.1.3).","evidenceIds":["e8"]},"action":{"text":"Failing to communicate every change in the registered data electronically to OVAM, as required by VLAREMA art. 6.1.3.4, first paragraph, first sentence, is listed as an administrative infringement.","evidenceIds":["e2","e3","e6","e7"]},"conditions":[{"text":"The actor holds a registration under VLAREMA subsection 6.1.3 and its registered data change.","evidenceIds":["e3","e8"]}],"timing":[{"text":"The row has the same wording in the annex 1, art. 24 version from 1 April 2026 and in the version from 23 July 2026.","evidenceIds":["e1","e3","e4","e5"]}],"quantities":[{"text":"Listed infringements are sanctioned with an administrative fine of EUR 50 to 400,000 (DABM art. 16.6.6, § 2).","evidenceIds":["e6","e7"]}],"limitations":["Covers only the annex 1, art. 24 row for VLAREMA art. 6.1.3.4, first paragraph, first sentence. VLAREMA subsection 6.1.3 is headed 'Registratie van inzamelaars, afvalstoffenhandelaars of -makelaars' (Codex table of contents of flemish-vlarema-2012); art. 6.1.3.4 (version from 5 March 2018) also requires the registered collector, waste dealer or broker to use OVAM's web portal for registrations, which is not part of the listed row. Only the first sentence of the first paragraph is listed. Whether a construction company must register under subsection 6.1.3 was not checked. Art. 6.1.3.4 is not mentioned in the VLAREMA amending decree of 5 June 2026. Data on simple request is in lk-2bc9e849-2d4b-4925-ba68-f8aaf4a91d4c; the annual report in lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56.","Annex 1 lists provisions whose breach 'wordt beschouwd als een inbreuk' (an administrative infringement under DABM art. 16.6.6, with Omgevingshandhavingsbesluit art. 5); DABM art. 16.6.6, § 2 sets the administrative fine range of EUR 50 to 400,000 (record lk-b35272e3-2f28-42e6-9992-e1d41796d4b3). The annex sets no amount per row. A provision that is not on the list is not thereby lawful or unpunished: other breaches of environmental rules can be offences (misdrijven) under DABM title XVI, which were not researched here.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). Annex 1, art. 24 is archived in a version from 1 April 2026 (inside 'BIJLAGE 1 (vanaf 2026-04-01)') and in a version headed 'ART 24. (vanaf 2026-07-23)'; the cited row has the same wording in both. The later annex versions in the archive (from 3 November and 11 December 2026) do not contain art. 24. The authentic Gazette text, corrections and amendments after the archive date were not verified.","LR5 improvement 2026-12-25: created as an atomic successor of lk-0b6b381a-d7d0-4f1b-99f1-1fb2aabe2be9 after the blind Opus initial review claude-w25-rev-b found that record compound (two separately listed annex 1, art. 24 rows for two registered actor groups); claude-w25-rev-a recorded the same point as a minor remark. The twin row for the other actor group is in lk-2816c764-e991-4b19-9c28-7472beeb9dcf.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-0b6b381a-d7d0-4f1b-99f1-1fb2aabe2be9","evidenceIds":["e3","e5"],"note":"Atomic successor: the annex 1, art. 24 row for VLAREMA art. 6.1.3.4 (registered collectors, waste dealers or brokers)."},{"type":"DEPENDS_ON","target":"lk-b35272e3-2f28-42e6-9992-e1d41796d4b3","evidenceIds":["e6","e7"],"note":"Infringement regime and fine range of DABM art. 16.6.6, §§ 1-2 (EUR 50 to 400,000) with Omgevingshandhavingsbesluit art. 5, recorded in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e4","e5","e6","e7","e9","e10"],"note":"Art. 25 of the Flemish government decree of 23 May 2025 (Omgevingshandhavingsbesluit) brings the decree, with annex 1, into force on 1 April 2026. The row for VLAREMA art. 6.1.3.4 is in the annex version of that day and, in the same words, in the version of art. 24 from 23 July 2026. The fine range of DABM art. 16.6.6, § 2 also starts on 1 April 2026. The duty to report changes is older (VLAREMA art. 6.1.3.4, archived from 5 March 2018); how breaches before 1 April 2026 were punished is not covered."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-e0d5a197-ac7d-4e7d-8423-5c3706e453b5

- inputSha256: `9a01d62eac1343142f7ae37a523ad1224f730cb60e4589203660d93499805491`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ad2057b3fb29f367f1e29850 (context), flemish-vlarem-ii-1995/p-fd31c82a7a5c35d1e4e534e7 (cited), flemish-vlarem-ii-1995/p-da22ed0b9544e428d3702f4d (cited), flemish-vlarem-ii-1995/p-898beabcb97888fa6bf65810 (context), flemish-vlarem-ii-1995/p-521422fd200c1c2bbc84c1ed (context), flemish-vlarem-ii-1995/p-f23226341a3f3e74ef99d384 (cited), flemish-vlarem-ii-1995/p-f5bef836f6ddc9fc88b4faa5 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-a75eb364186f783cfa3ba105 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-9277940993c007a797e02c9a (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-9c6e9421f3b3d5a7d74a6f7e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e0d5a197-ac7d-4e7d-8423-5c3706e453b5","kind":"obligation","title":"VLAREM II annex 5.17.2, point 1 (version from 1 January 2025, which by annex point 6 applies to tanks built from 1 January 2025): all openings and connections of a private heating-oil tank with a content of less than 5,000 kg are placed above the maximum level of the stored fuel, except for above-ground tanks serving heating installations without suction, such as stoves","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fd31c82a7a5c35d1e4e534e7","versionStart":"2025-01-01","quote":"BIJLAGE 5.17.2. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da22ed0b9544e428d3702f4d","versionStart":"2025-01-01","quote":"Voor particuliere stookolietanks met een inhoud van minder dan 5000 kilogram worden alle openingen en aansluitingen aan de houder geplaatst boven het maximumpeil van de opgeslagen brandstof, behalve voor bovengrondse houders die dienen voor verwarmingsinstallaties zonder aanzuiging, zoals kachels."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f23226341a3f3e74ef99d384","versionStart":"2025-01-01","quote":"Deze bijlage is van toepassing op houders die gebouwd zijn vanaf 1 januari 2025."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f23226341a3f3e74ef99d384","versionStart":"2025-01-01","quote":"Behoudens andersluidende bepalingen voldoen houders die vóór 1 januari 2025 gebouwd zijn, aan de bepalingen van bijlage 5.17.2, zoals van toepassing vóór 1 januari 2025."},{"id":"e5","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-9277940993c007a797e02c9a","versionStart":"2025-01-01","quote":"Dit besluit treedt in werking op 1 januari 2025, met uitzondering van artikel 71, dat in werking treedt op 31 december 2024."}],"actor":{"text":"Not named: the sentence is in the passive voice. It is one of the construction rules of point 1 of annex 5.17.2, which much of the annex addresses to tank builders and to the experts who control construction.","evidenceIds":["e2"]},"action":{"text":"All openings and connections of the tank are placed above the maximum level of the stored fuel.","evidenceIds":["e2"]},"conditions":[{"text":"Private heating-oil tank (particuliere stookolietank) with a content of less than 5,000 kg.","evidenceIds":["e2"]},{"text":"This version of the annex applies to tanks built from 1 January 2025; unless otherwise provided, tanks built before that date meet annex 5.17.2 as it applied before 1 January 2025, which is not archived, so whether this rule applied to them stays unknown.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"Above-ground tanks serving heating installations without suction, such as stoves.","evidenceIds":["e2"]}],"timing":[{"text":"Annex version from 1 January 2025; tanks built from 1 January 2025.","evidenceIds":["e1","e3"]}],"quantities":[{"text":"Content of less than 5,000 kg.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); annex 5.17.2 is shown in the version 'vanaf 2025-01-01'. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists annex 5.17.2 in its table of contents only with the version '01/01/2025 - ...', and no other version; a consolidation is not the Belgian Official Gazette, whose texts were not read.","The annexes 5.17.2, 5.17.3 and 5.17.7 apply to classified tanks of chapter 5.6 and section 5.17.4 and to private heating-oil tanks of chapter 6.5 as the articles refer to them; much of their text addresses tank and system builders and the recognised experts who inspect them.","Extraction anomaly: the annex text is mechanically labelled 'Art. 6.5.7.2' in the passage index because it follows that article; the annex headings in the text ('BIJLAGE 5.17.x. (vanaf 2025-01-01)') show the real location.","For heating-oil tanks within the scope of chapter 6.5, art. 6.5.1.4 (version from 1 March 2009) sets a rule in nearly the same words without the 5,000 kg limit; it is stated in lk-8de5ce5d-b155-4824-aea5-4e7ea7c49b20 and was not re-examined here. How the two provisions relate for a given tank was not determined.","LR5 improvement 2026-12-25 (split from lk-da062a5b-217d-495e-bd77-e7b61fcb953d): after blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (finding f1 each, package lp-e1cf630e6654f8a995556405), the point 1 rule on openings and connections of private heating-oil tanks, which that record joined to the point 6 catch-up and exemption for tanks built before 1 January 2025, is stated here on its own and bounded to tanks built from 1 January 2025; the catch-up and exemption are stated in lk-6cdacea7-f4b5-4295-a551-03a72101e339.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-da062a5b-217d-495e-bd77-e7b61fcb953d","evidenceIds":["e2"],"note":"Atomic successor: annex 5.17.2, point 1 rule on openings and connections of private heating-oil tanks under 5,000 kg above the maximum fuel level (tanks built from 1 January 2025)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e3","e5"],"note":"Annex 5.17.2 in this wording starts on 1 January 2025 (heading of the annex; art. 72 of the Flemish government decree of 6 September 2024) and applies to tanks built from that day (point 6). For older tanks the earlier annex applies, which is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-fb6aced0-9732-4ef7-9caa-9ad6909b8074

- inputSha256: `4d96ca793a73dde29c2cc47ba6f111e00df8978faee2caa15fba331d9a6f2001`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-3ff5b0d8b5b23158c49edce9 (context), flemish-heritage-government-decree-2014/p-e0b4caf58b19318f49cd0a8f (cited), flemish-heritage-government-decree-2014/p-2c0791efe746f563b79f3956 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-bdbe356b44407963acd9f30f (context), flemish-heritage-local-policy-amendment-2022-09-02/p-284a9ee9c85c3008243148f7 (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-9d7aacdbd735986c7ca7e61e (context), flemish-heritage-local-policy-amendment-2022-09-02/p-ce46be4facd1c609f4b68412 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-60af0d4f696b2d05997e535a (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-8d3fc0bc3a7ad6aa5254d4c0 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-ef22941f26e87e0ccd86ac9a (context), flemish-heritage-local-policy-amendment-2022-09-02/p-4307bba4e6b3180e441d2cee (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-d4e0a5aac38050c91ea89027 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fb6aced0-9732-4ef7-9caa-9ad6909b8074","kind":"deadline","title":"Premium for archaeological research of human inhumation remains (Government decree art. 11.11.8, second paragraph): the agency decides within 90 days of receiving the complete application","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e0b4caf58b19318f49cd0a8f","versionId":"1456032","versionStart":"2023-01-01","quote":"Het agentschap beslist over de aanvraag binnen een termijn van negentig dagen, die ingaat op de dag na de dag waarop de volledige aanvraag is ontvangen. De aanvrager wordt van de beslissing schriftelijk op de hoogte gesteld."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e0b4caf58b19318f49cd0a8f","versionId":"1456032","versionStart":"2023-01-01","quote":"In geval van akkoord wordt de premie voor archeologisch onderzoek van menselijke inhumatieresten vastgelegd, waarna een afschrift van dit besluit schriftelijk aan de aanvrager wordt bezorgd en het agentschap overgaat tot de uitbetaling van de premie."},{"id":"e3","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-284a9ee9c85c3008243148f7","quote":"wordt een afdeling 11, die bestaat uit artikel 11.11.1 tot en met 11.11.9, toegevoegd"},{"id":"e4","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-60af0d4f696b2d05997e535a","quote":"Archeologisch onderzoek van menselijke inhumatieresten komt alleen in aanmerking voor de premie vermeld in artikel 11.11.1 van het Onroerenderfgoedbesluit van 16 mei 2014 als het veldwerk van dat onderzoek aanvangt na 1 januari 2023."},{"id":"e5","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-4307bba4e6b3180e441d2cee","quote":"Dit besluit treedt in werking op 1 januari 2023"}],"actor":{"text":"The agency that decides on the application for the premium for archaeological research of human inhumation remains.","evidenceIds":["e1"]},"action":{"text":"Decide on the application within 90 days, starting on the day after the day the complete application was received, and inform the applicant of the decision in writing. If the application is approved, the premium is committed, a copy of the decision is sent to the applicant in writing and the agency pays the premium.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The complete application has been received.","evidenceIds":["e1"]}],"timing":[{"text":"Within 90 days, starting on the day after the day the complete application was received.","evidenceIds":["e1"]}],"quantities":[{"text":"90 days for the decision.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived Article 11.11.8. (Codex version 1456032; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","The article does not say what follows if the agency does not decide within 90 days; that consequence is not stated here.","Split on 25 December 2026 from lk-f2f2a703-2ac6-46eb-afc6-e43b4f5328ec; this record states only the decision term and the approval steps of art. 11.11.8. The completeness request and deemed refusal of the first paragraph are in lk-472c2d62-7207-4e5c-ad77-4c55ff919c13.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f2f2a703-2ac6-46eb-afc6-e43b4f5328ec","evidenceIds":["e1"],"note":"Atomic successor: the 90-day decision term of art. 11.11.8, second paragraph."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Start of art. 11.11.8 of the Government decree of 16 May 2014. Art. 78 of the Flemish Government decree of 2 September 2022 added arts. 11.11.1 to 11.11.9, and under art. 94 it entered into force on 1 January 2023, so there was no earlier version. Under art. 88 this premium covers only research whose fieldwork starts after 1 January 2023, so the first applications came after this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-rainwater-decree-2023 p-7f7c3c0f6cd4cf1c1043fac6 (context by lk-278071f6-16fb-4e55-9016-5439013ddf0f)

```text
Artikel 3. ( 02/10/2023 - ... )
Deze verordening bevat bepalingen over:
1° het omgaan met hemelwater en de scheiding van hemelwater en afvalwater;
2° het gebruik van hemelwater;
3° de infiltratie, buffering en lozing van hemelwater afkomstig van verhardingen en overdekte constructies.
```

### flemish-rainwater-decree-2023 p-ee8b8648599b4ed5b6bd6ebb (cited by lk-278071f6-16fb-4e55-9016-5439013ddf0f)

```text
Artikel 4. ( 02/10/2023 - ... )
Tenzij het hemelwater dat erop valt op eigen terrein in de onverharde zone infiltreert zonder dat hiervoor een afvoersysteem moet worden aangelegd, met uitzondering van dakgoten en standpijpen, is dit besluit van toepassing op volgende handelingen op privaat en openbaar domein:
1° overdekte constructies bouwen of herbouwen, bestaande overdekte constructies verbouwen met werken aan de afwatering of uitbreiden;
2° verhardingen aanleggen, heraanleggen of uitbreiden;
3° het aanleggen van een afwatering voor de constructies of de verhardingen vermeld in punt 1° of 2°, waarvan het hemelwater voorheen op natuurlijke wijze in de bodem infiltreerde.
De onverharde zone, vermeld in het eerste lid, heeft een minimale oppervlakte van een vierde van de afwaterende oppervlakte, vermeld in artikel 8, §2. De oppervlakte waaronder zich ondergrondse constructies bevinden, die verhinderen dat het hemelwater infiltreert, wordt niet in rekening gebracht bij de onverharde zone.
Als hemelwater door contact met delen van de verharding zo vervuild is dat het als afvalwater wordt beschouwd, vallen die delen niet onder dit besluit.
Het vervangen van de afwerkingslaag van een verharding wordt niet beschouwd als het heraanleggen van een verharding, als een funderingslaag aanwezig is en behouden blijft.
Handelingen op openbaar domein die volledig van vergunning vrijgesteld zijn op basis van artikel 10 van het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van stedenbouwkundige handelingen waarvoor geen omgevingsvergunning nodig is, vallen niet onder dit besluit. Deze handelingen worden uitgevoerd conform het ministerieel besluit van 20 augustus 2012 tot vaststelling van een code van goede praktijk voor het ontwerp en de aanleg van rioleringssystemen in uitvoering van artikel 2.3.6.3, § 3, tweede lid, van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne.
```

### flemish-rainwater-decree-2023 p-b3b325da54cf5b29399eb0f7 (context by lk-278071f6-16fb-4e55-9016-5439013ddf0f)

```text
Hoofdstuk 3. Algemene bepalingen (... - ...)
```

### flemish-rainwater-decree-2023 p-4d314f3b8558fb42708b064a (cited by lk-278071f6-16fb-4e55-9016-5439013ddf0f)

```text
Artikel 21. ( 02/10/2023 - ... )
Dit besluit is niet van toepassing op vergunningsaanvragen en meldingen die voor de datum van de inwerkingtreding van dit besluit worden ingediend.
Dit besluit is niet van toepassing op van vergunning vrijgestelde handelingen die voor de datum van de inwerkingtreding van dit besluit zijn aangevat.
```

### flemish-rainwater-decree-2023 p-79831a29e6baba146fb84b03 (cited by lk-278071f6-16fb-4e55-9016-5439013ddf0f)

```text
Artikel 22. ( 02/10/2023 - ... )
Dit besluit treedt in werking op 2 oktober 2023.
De verplichtingen, opgenomen in dit besluit, zijn van toepassing op het openbaar domein op aanvragen voor een omgevingsvergunning, ingediend vanaf 7 januari 2025, met uitzondering van het openbaar domein dat deel uitmaakt van een aanvraag tot omgevingsvergunning voor het verkavelen van gronden.
```

### flemish-rainwater-decree-2023 p-d136b0b9ac76a72317a40337 (context by lk-278071f6-16fb-4e55-9016-5439013ddf0f)

```text
Artikel 23. ( 02/10/2023 - ... )
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
Vlaamse Codex, officiële website van de Vlaamse Overheid - https://codex.vlaanderen.be
Geconsolideerde versie die geldt op 07/12/2026
```

### flemish-rainwater-decree-2023 p-e3688f1408c29b7fd82ba8d4 (context by lk-278071f6-16fb-4e55-9016-5439013ddf0f)

```text
Heft op 05/07/2013 Besluit van de Vlaamse Regering houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater 16.
Heft op 05/07/2013 Besluit van de Vlaamse Regering houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater 13.
Heft op 05/07/2013 Besluit van de Vlaamse Regering houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater 14.
Heft op 05/07/2013 Besluit van de Vlaamse Regering houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater 17.
Heft op 05/07/2013 Besluit van de Vlaamse Regering houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater 18.
Inhoud
Het besluit van de Vlaamse Regering van 5 juli 2013 houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater, gewijzigd bij de besluiten van de Vlaamse Regering van 15 juli 2016 en 26 april 2019, wordt opgeheven.
```

### flemish-permit-government-decree-2015 p-6cd419bdfea15651f0e7c0f2 (context by lk-278071f6-16fb-4e55-9016-5439013ddf0f)

```text
De onverharde zone moet minstens een oppervlakte hebben die een vierde van de afwaterende oppervlakte bedraagt. De oppervlakte waaronder zich ondergrondse constructies bevinden, die verhinderen dat het hemelwater infiltreert, wordt niet in rekening gebracht bij de onverharde zone.
```

### flemish-permit-government-decree-2015 p-e3514f916d29cfbe447b172e (cited by lk-278071f6-16fb-4e55-9016-5439013ddf0f)

```text
Het kan bijvoorbeeld gaan over een klein gebouw dat afwatert in de tuin of over een verharding (al dan niet in waterdoorlatende materialen) die overloopt in de tuin die groot genoeg is.
Het hemelwater wordt door contact met delen van de verharding zo vervuild dat het als afvalwater moet worden beschouwd.
Artikel 1.1.2 van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne bepaalt wat beschouwd wordt als afvalwater. Zo wordt bijvoorbeeld het hemelwater dat op de tankplaats van een benzinestation valt, als afvalwater beschouwd. Vermoedelijk hebt u in dit geval een omgevingsvergunning of melding nodig voor de ingedeelde inrichtingen of activiteiten.
2 Vallen alle gebouwen, overdekte constructies of verhardingen waarvoor handelingen worden aangevraagd, onder een van de aankruishokjes, vermeld in vraag 1?
ja. Ga naar vraag 31.
nee. Ga naar vraag 3.
3 Onder welke categorie vallen de aangevraagde stedenbouwkundige handelingen?
Als u de aanvraag indient voor verschillende gebouwen of overdekte constructies, kunt u verschillende hokjes aankruisen.
nieuwbouw of herbouw van een gebouw of overdekte constructie. Vul vraag 4 in.
verbouwing van een bestaand gebouw of overdekte constructie met werken aan de afwatering, eventueel gecombineerd met uitbreiding. Vul vraag 5 in.
Werken aan de afwatering zijn werken aan een bestaand gebouw of bestaande overdekte constructie waarbij de afvoer van zowel afval- en hemelwater ingrijpend wordt aangepast.
uitbreiding van een bestaand gebouw, waarbij aan het bestaande gebouw geen verbouwing met werken aan de afwatering wordt doorgevoerd. Vul vraag 6 in.
geen van de bovenstaande categorieën. Ga naar vraag 17.
```

### flemish-permit-government-decree-2015 p-296437d23c345a21076a9de7 (context by lk-278071f6-16fb-4e55-9016-5439013ddf0f)

```text
Berekening van de horizontale dakoppervlakte
Voor het invullen van vraag 4, 5 en 6 geldt:
Voor groendaken en dakterrassen hebt u, omwille van de waterkwaliteit, drie keuzes:
u sluit ze niet aan op een hemelwaterput: de oppervlakte wordt niet bij vraag 4, 5 of 6 gerekend, maar in vraag 18 in rekening gebracht. Indien de volledige dakoppervlakte van de voorziene handelingen als groendak wordt aangelegd, dan vult u bij vraag 4, 5 of 6 nul in
u sluit ze vrijwillig aan op een hemelwaterput en het groendak heeft een opslagcapaciteit kleiner dan 50 liter per vierkante meter: de oppervlakte wordt volledig bij vraag 4, 5 of 6 gerekend
u sluit ze vrijwillig aan op een hemelwaterput en het groendak heeft een minimale opslagcapaciteit van 50 liter per vierkante meter: de oppervlakte wordt bij vraag 4, 5 of 6 gerekend, maar gedeeld door twee.
4 Vul per gebouw dat of overdekte constructie die nieuw gebouwd of herbouwd wordt, de onderstaande tabel in.
De horizontale dakoppervlakte is de oppervlakte van de verticale projectie van de buitenafmetingen van de overdekte constructie op een horizontaal vlak zonder de gebruikelijke dakgoten. Als bijgebouwen niet ter plaatse op natuurlijke wijze op eigen terrein infiltreren, wordt hun dakoppervlakte bij de oppervlakte van het hoofdgebouw bijgeteld.
De totale horizontale dakoppervlakte is oppervlakte A.
naam gebouw of constructie
(bijvoorbeeld woning 1 + carport, winkel B) aantal woongelegenheden na de werken horizontale dakoppervlakte
woongelegenheden m²
woongelegenheden m²
woongelegenheden m²
woongelegenheden m²
woongelegenheden m²
totaal: oppervlakte A m²
5 Vul per gebouw dat of overdekte constructie die verbouwd wordt met werken aan de afwatering, eventueel aangevuld met een uitbreiding, de onderstaande tabel in.
De horizontale dakoppervlakte is de oppervlakte van de verticale projectie van de buitenafmetingen van de overdekte constructie op een horizontaal vlak zonder de gebruikelijke dakgoten. Als bijgebouwen niet ter plaatse op natuurlijke wijze op eigen terrein infiltreren, wordt hun dakoppervlakte bij de oppervlakte van het hoofdgebouw bijgeteld.
De totale horizontale dakoppervlakte is oppervlakte B.
```

### flemish-rainwater-decree-2023 p-c8a47cc8e4e4852933e7840c (context by lk-278071f6-16fb-4e55-9016-5439013ddf0f)

```text
Artikel 3 en artikel 4 van de Hemelwaterverordening van 2013 worden samengenomen en sterk vereenvoudigd. Op deze manier moet het toepassingsgebied van de hemelwaterverordening duidelijk zijn, zonder dat het onderscheid tussen welke aspecten er onder toepassingsgebied van de verordening vallen en welke niet verspreid is over twee artikels.
Het toepassingsgebied wordt verder verfijnd en afgebakend.
• Hemelwater
• Overdekte constructies bouwen of herbouwen, bestaande overdekte constructies verbouwen met werken aan de afwatering of uitbreiden
• Verhardingen aanleggen, heraanleggen of uitbreiden
• Aanleggen van een afwatering voor de constructies of de verhardingen waarvan het hemelwater voorheen op natuurlijke wijze in de bodem infiltreerde
• Ook van toepassing op openbaar wegdomein
• Buiten het toepassingsgebied van de verordening
Het artikel verduidelijkt dat het om verhardingen of daken moet gaan waar het regenwater op valt. In dat opzicht vallen verhardingen waar er geen rechtstreekse regenval is, niet onder de verordening. Hier kan bijvoorbeeld gedacht worden aan verhardingen in tunnels, in ondergrondse garages, e.d.
Omdat de vrijgestelde werken binnen het openbaar domein niet onderworpen worden aan de hemelwaterverordening, wordt de link gelegd met de code van goede praktijk voor het ontwerp, de aanleg en het onderhoud van de rioleringssystemen (het ministerieel besluit van 20 augustus 2012 tot vaststelling van een code van goede praktijk voor het ontwerp en de aanleg van rioleringssystemen in uitvoering van artikel 2.3.6.3, § 3, tweede lid, van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne).
•Hemelwater
Voorliggende verordening gaat niet over het water van douche, bad, wasmachine en condenswater van de droger, zogenaamd grijs water, dat eventueel hergebruikt zou worden.
Of infiltratie van regenwater gemengd met zogenaamd grijs water wel wenselijk is of dat dit dan eerder als droogweerafvoer moet beschouwd worden, moet verder onderzocht worden. Eens er een duidelijk kader is voor dergelijke pilootprojecten, moet bekeken worden in welke regelgeving dit best wordt geïntegreerd. Vermoedelijk zal dit niet de hemelwaterverordening zijn.
De SARO merkt op dat er best een uitzondering wordt voorzien voor vervuild hemelwater dat op het eigen terrein wordt gezuiverd (bv. middels een KWS-afscheider of coalescentiefilter) en volgens de VLAREM regelgeving vervolgens geloosd kan worden, aangezien dit ook een impact heeft op het watersysteem. (SARO randnr. 11) Dit hoort evenwel eerder tot VLAREM dan tot de hemelwaterverordening.
•Overdekte constructies bouwen of herbouwen, bestaande overdekte constructies verbouwen met werken aan de afwatering of uitbreiden
Voorliggende verordening wordt genomen in uitvoering van de VCRO, zodat de in de VCRO opgenomen definities ook gelden voor deze verordening. Dit betreft (zie art. 4.1.1 VCRO):
3° constructie : een gebouw, een bouwwerk, een vaste inrichting, een verharding, al dan niet bestaande uit duurzame materialen, in de grond ingebouwd, aan de grond bevestigd of op de grond steunend omwille van de stabiliteit, en bestemd om ter plaatse te blijven staan of liggen, ook al kan het goed uit elkaar genomen worden, verplaatst worden, of is het goed volledig ondergronds;
6° herbouwen : een constructie volledig afbreken, of méér dan veertig procent van de buitenmuren van een constructie afbreken, en binnen het bestaande bouwvolume van de geheel of gedeeltelijk afgebroken constructie een nieuwe constructie bouwen;
12° verbouwen : aanpassingswerken doorvoeren binnen het bestaande bouwvolume van een constructie waarvan de buitenmuren voor ten minste zestig procent behouden worden. Het aanbrengen van isolatie aan de buitenzijde van een woning tot een maximum van 26 centimeter wordt beschouwd als aanpassingswerken binnen het bestaande bouwvolume;
De term verbouwen wordt mee opgenomen in de verordening, op deze manier kunnen ook ingrijpende renovaties onder het toepassingsgebied van de verordening vallen. Aangezien niet elke renovatie even ingrijpend is, wordt de mogelijkheid gegeven aan de vergunningverlener om dit te beoordelen en al dan niet randvoorwaarden op te leggen. Er wordt al wel verduidelijkt dat het verbouwingen moeten zijn met werken aan de afwatering.
```

### flemish-rainwater-decree-2023 p-da557c0e46e3344e6ad37b43 (cited by lk-278071f6-16fb-4e55-9016-5439013ddf0f)

```text
Tijdens het openbaar onderzoek gaf één bezwaarindiener aan dat de koppeling het toepassingsgebied te zeer inperkt. Elke verbouwing waarbij het afvoerstelsel van afval- en hemelwater kan aangepast worden, zou moeten leiden tot het plaatsen van een hemelwaterput.
De VVSG merkt op dat het feit dat er bij verbouwingen zowel werken aan de afvalwaterafvoer als aan de regenwaterafvoer moeten zijn, vooraleer de verordening van toepassing is, er voor zorgt dat enkele evidente opportuniteiten onbenut blijven. (VVSG overlegvergadering)
Er wordt echter voor geopteerd om niet bij quasi elke verbouwing een hemelwaterput te verplichten, maar dit enkel te doen als naast de afvoer van hemelwater, ook deze van afvalwater ingrijpend wordt aangepast. Het is niet de bedoeling om verbouwers grote bijkomende kosten te laten maken voor werken aan de afwatering indien deze niet gepland waren.
Bij het uitbreiden van bestaande constructies is de link met werken aan de afwatering niet (langer) opgenomen. Alle uitbreidingen van bestaande overdekte constructies vallen voortaan onder het toepassingsgebied van de verordening, ook al wordt het hemelwater- en afvalwatersysteem van de bestaande constructie niet grondig gewijzigd.
De op 15 juli 2022 principieel goedgekeurde tekst koppelde bij het toepassingsgebied uitbreidingen en verbouwingen van overdekte constructies aan werken aan de afwatering. Dit zou een versoepeling inhouden op het vlak van het uitbreiden van overdekte constructies, alsook wat betreft de aanleg van een afwatering voor overdekte constructies of verhardingen groter dan 40m2 waarvan het hemelwater voorheen op natuurlijke wijze in de bodem infiltreerde. (SARO randnr. 8, SERV-Minaraad p.10, VVSG overlegvergadering)
Wat betreft uitbreidingen kan worden meegegeven dat alle uitbreidingen nu gevat zijn, ook deze zonder werken aan de afwatering.
Doordat bij een uitbreiding niet langer de koppeling gemaakt wordt met werken aan de afwatering, is het niet langer nodig het onderscheid tussen uitbreidingen en nieuwbouw te verduidelijken. Wel zal bij uitbreiding in een aantal gevallen rekening gehouden worden met de reeds bestaande constructie. Elke situatie waarbij een overdekte constructie tegen een andere overdekte constructie van dezelfde eigenaar wordt gebouwd, is een uitbreiding (bijvoorbeeld een carport tegen een woning).(SERV-Minaraad p. 10)
Er wordt afgestapt van de oppervlakte eenheid van 40 m2 vanaf wanneer de verordening van toepassing zou zijn. Dit om de boodschap mee te geven dat ongeacht de gebouwde of verharde oppervlakte, er steeds aandacht moet zijn voor het watersysteem. Hierdoor is de verordening van toepassing ongeacht of constructies vergunningsplichtig dan wel vrijgesteld zijn.
Verder wordt verduidelijkt vanaf wanneer er voldoende onverharde zone aanwezig is om te spreken van infiltratie op eigen terrein, namelijk een minimale onverharde zone van 25% waarin respectievelijk het gebouw of de verharding kan afwateren. Die zone kan bestaan uit planten of gewoon gazon. Daar het hemelwater moet kunnen infiltreren in deze onverharde zone zonder dat hiervoor een afvoersysteem moet worden voorzien, houdt dit in dat de onverharde zone in de buurt ligt (en op eigen terrein). Dit is een principe dat al langer werd opgelegd via het watertoetsadvies en bijgevolg ook best een juridische verankering krijgt. Het kan immers niet de bedoeling zijn om een zeer grote verharde oppervlakte op een heel kleine groenzone aan te sluiten, waardoor er vooral bovengrondse afstroming zal plaatsvinden.
De SARO ondersteunt deze keuze om de ondergrenzen voor de verplichte plaatsing van een hemelwaterput te schrappen. (SARO randnr. 12)
Voor kleine verhardingen (zoals een terras, een oprit, een tuinpad, ...) en kleine daken (zoals van een tuinhuis, een veranda, ...) is het aangewezen dat men het water gewoon in de tuin laat infiltreren. Doet men dat, dan is de verordening met zijn berekeningen niet van toepassing.
De SARO is van oordeel dat met de uitbreiding van het toepassingsgebied (geen ondergrens & verbouwen) aandacht zal gaan naar het waterbeheer van een brede range aan projecten. Door de uitbreiding wordt er bovendien verder ingezet op het `win-backprincipe'.
De SARO kan deze beslissingen dan ook ondersteunen.
•Verhardingen aanleggen, heraanleggen of uitbreiden
De verordening is verder enkel van toepassing als verhardingen worden aangelegd of heraangelegd.
Met heraanleg wordt bedoeld dat ook de funderingslaag wordt vervangen. Het vervangen van de afwerkingslaag van een verharding is geen heraanleg als een funderingslaag aanwezig is en behouden blijft. Dit wordt ook beschouwd als een louter onderhoudswerk, zoals gedefinieerd in de VCRO.
•Aanleggen van een afwatering voor de constructies of de verhardingen waarvan het hemelwater voorheen op natuurlijke wijze in de bodem infiltreerde
De op 15 juli 2022 principieel goedgekeurde tekst bevatte niet langer dit onderdeel van het toepassingsgebied. De SARO merkte terecht op dat dit een versoepeling zou inhouden op het vlak van het uitbreiden van overdekte constructies, alsook wat betreft de aanleg van een afwatering voor overdekte constructies of verhardingen groter dan 40m2 waarvan het hemelwater voorheen op natuurlijke wijze in de bodem infiltreerde. (SARO randnr. 8)
Ook de SERV en de Minaraad merkten terecht op dat dit niet langer de verordening zou vallen. (SERV-Minaraad p. 9)
Dit onderdeel van het toepassingsgebied wordt dan ook hernomen uit de hemelwaterverordening van 2013.
```

### flemish-rainwater-decree-2023 p-23e3f63568f9f8939ad78680 (context by lk-278071f6-16fb-4e55-9016-5439013ddf0f)

```text
•Ook van toepassing op openbaar wegdomein
De bepaling dat de verordening niet van toepassing is op openbaar wegdomein wordt niet langer behouden.
Op deze manier wordt niet langer de boodschap gegeven dat maatregelen voor het openbaar domein niet van toepassing of relevant zijn. Hoewel heel wat wegbeheerders en rioolbeheerders dit op een correcte en duurzame wijze integreren in projecten, blijft dit voor meerdere projecten terugkomen als argument om geen maatregelen toe te passen op openbaar domein.
Hierbij wordt wel gewezen op het feit dat heel wat projecten op openbaar wegdomein kunnen genieten van een vrijstelling van vergunning. Vallen deze handelingen onder artikel 10 van het Vrijstellingenbesluit, dan is deze verordening niet van toepassing. (zie verder)
Op openbaar domein gaat de voorkeur naar globale of collectieve oplossingen voor grote gehelen wegenis. Dat is praktisch zeer moeilijk bij kleine ingrepen, zoals de heraanleg van een kruispunt, of de plaatsing van een bushokje.
Deze ingrepen zijn vandaag de dag vrijgesteld van vergunning op openbaar domein. Voorliggende verordening sluit zich hier dan ook bij aan: in die situaties waarin er een vrijstelling van vergunning geldt op openbaar domein, geldt ook de niet-toepassing van de verordening. Op die manier vallen kleine constructies op openbaar domein, zoals bushokjes, buiten toepassing van de verordening (en dienen ze ook geen beroep te doen op de uitzonderingsregel).
De VVSG vraagt duidelijkheid wanneer een werk in bestaande infrastructuur moet voldoen aan de nieuwe normen. Meer bepaald zou het moeten gaan om ingrijpende werken (in principe een volledige herinrichting) waarbij de afwatering kan aangepast worden of wordt aangepast.
Zoals aangegeven wordt verduidelijkt dat het vervangen van de afwerkingslaag van een verharding niet beschouwd wordt als het heraanleggen van een verharding, als een funderingslaag aanwezig is en behouden blijft. Daarnaast wordt voorliggende verordening afgestemd met het Vrijstellingenbesluit, door die handelingen op openbaar domein die vrijgesteld zijn van een vergunning, ook buiten het toepassingsgebied te houden. Hierdoor zullen deze niet langer moeten voldoen aan de verordening en in voorkomend geval een uitzondering moeten aanvragen.
Zoals door de adviesraden wordt opgemerkt is het mogelijk dat de gekozen voorziening bij wegenisprojecten een eind van de wegenwerken zelf vandaan ligt. Het is mogelijk om één omgevingsvergunning te vragen voor twee locaties tegelijk (de wegenis en de voorziening). (SARO randnr. 25, SERV-Minaraad p. 9)
Op openbaar domein ligt de focus doorgaans op infiltratie, maar ook hier kunnen initiatiefnemers denken aan mogelijkheden tot gebruik.
Daarnaast is het ook niet zo dat de strenger wordende verordening een negatieve impact zal hebben op de `time to permit' en de kost voor een heel aantal wegenisprojecten op openbaar domein. Openbaar domein moet nu ook reeds voldoen aan de code van goede praktijk voor rioleringssystemen, die ook stelt dat er moet geïnfiltreerd worden.
•Buiten het toepassingsgebied van de verordening
Infiltratie op eigen terrein zonder noodzaak van een afvoersysteem
De verordening is niet van toepassing als het hemelwater op eigen terrein in de onverharde zone infiltreert zonder dat hiervoor een afvoersysteem moet worden aangelegd, dakgoten en standpijpen uitgezonderd.
De onverharde zone moet een minimale oppervlakte hebben van een vierde van de afwaterende oppervlakte die in rekening moet worden gebracht en aangesloten moet worden voor de dimensionering van een infiltratievoorziening.
Tijdens het openbaar onderzoek werd gevraagd om naast een minimale oppervlakte van de onverharde zone ook een minimaal volume te voorzien, om te vermijden dat het hemelwater bij hevige regenval onmiddellijk afvloeit naar andere percelen.
Het is echter niet de bedoeling om de dimensionering van een infiltratievoorziening aan de onverharde zone te koppelen. Er kan in principe op twee manieren voldaan worden door ofwel een voldoende grote onverharde oppervlakte te gebruiken om het water naar af te voeren ofwel door een infiltratievoorziening aan te leggen. Bij hevige neerslag zullen beide steeds afvoer van water genereren, daar zit immers geen verschil op.
Door de oppervlakte van de onverharde zone te koppelen aan de afwaterende oppervlakte, zal deze oppervlakte voor infiltratie groter worden naarmate de overdekte constructies of verhardingen groter worden.
De SARO vindt het evident dat de oppervlakte waarop het water kan insijpelen voldoende groot moet zijn om het hemelwater op te vangen. Het is in die zin positief dat het voorliggend besluit verduidelijkt dat de onverharde zone een minimale oppervlakte van een vierde van de afwaterende oppervlakte moet hebben. De raad merkt daarnaast op dat het desgevallend wenselijk kan zijn om de onverharde zone -met het oog op de creatie van extra buffervolume- uit te voeren als een verlaging van het maaiveld en dat de onverharde zone niet mag afwateren naar percelen van derden. (SARO randnr. 11) De verordening maakt dit mogelijk. Bovendien blijven de bepalingen van het Burgerlijk Wetboek van toepassing.
Zijn er in de onverharde zone ondergrondse constructies aanwezig die verhinderen dat het hemelwater infiltreert, zal de oppervlakte boven deze constructies niet in aanmerking komen. Hierbij kan bijvoorbeeld gedacht worden aan kelders, ondergrondse parkings en dergelijke.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-34fc72a794ef32b0eb20e226 (context by lk-2816c764-e991-4b19-9c28-7472beeb9dcf, lk-df67ce7d-eac6-461a-9697-91d6b18f9795)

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

### flemish-environmental-enforcement-government-decree-2025-05-23 p-7f3ee4ef34cf42ca67fcc971 (cited by lk-2816c764-e991-4b19-9c28-7472beeb9dcf, lk-df67ce7d-eac6-461a-9697-91d6b18f9795; excerpt; retrieve the complete passage with source.passages)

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

### flemish-environmental-enforcement-government-decree-2025-05-23 p-4cb2de3a3e14936a67e2471e (context by lk-2816c764-e991-4b19-9c28-7472beeb9dcf, lk-df67ce7d-eac6-461a-9697-91d6b18f9795; excerpt; retrieve the complete passage with source.passages)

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

### flemish-environmental-enforcement-government-decree-2025-05-23 p-a2544eca13cd09b72fab724f (context by lk-2816c764-e991-4b19-9c28-7472beeb9dcf, lk-df67ce7d-eac6-461a-9697-91d6b18f9795; excerpt; retrieve the complete passage with source.passages)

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

### flemish-environmental-enforcement-government-decree-2025-05-23 p-3f4ff264ea5735b07ab2361b (cited by lk-2816c764-e991-4b19-9c28-7472beeb9dcf, lk-df67ce7d-eac6-461a-9697-91d6b18f9795; excerpt; retrieve the complete passage with source.passages)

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
[... 2866 characters after]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-5997df877459836bd079ce46 (context by lk-2816c764-e991-4b19-9c28-7472beeb9dcf, lk-df67ce7d-eac6-461a-9697-91d6b18f9795; excerpt; retrieve the complete passage with source.passages)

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

### flemish-environmental-enforcement-government-decree-2025-05-23 p-ae9918abe3a303bb68aa618a (context by lk-2816c764-e991-4b19-9c28-7472beeb9dcf, lk-df67ce7d-eac6-461a-9697-91d6b18f9795)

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

### flemish-environmental-enforcement-government-decree-2025-05-23 p-b3f67cdee910d8691a07e614 (cited by lk-2816c764-e991-4b19-9c28-7472beeb9dcf, lk-df67ce7d-eac6-461a-9697-91d6b18f9795; excerpt; retrieve the complete passage with source.passages)

```text
Art. 24. Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, wordt beschouwd als een inbreuk:
Artikel | Wettelijke verplichting
3.2.1.1, § 6 | Het gedeelte van de kostprijs van een product dat wordt doorgerekend om de kosten te dekken die verbonden zijn aan de uitvoering van de aanvaardingsplicht, moet zichtbaar worden vermeld op de factuur, tenzij het anders is bepaald in dit besluit, in de aanvaardingsplichtconvenant of in het individuele aanvaardingsplichtplan.
3.2.1.1, § 7 | De eindverkoper van producten waarvoor de aanvaardingsplicht geldt, moet op een duidelijk zichtbare plaats in elk van zijn verkooppunten een bericht aanbrengen waarop is aangegeven op welke wijze hij voldoet aan de bepalingen van dit besluit en op welke wijze de koper het product kan laten herstellen of zich kan ontdoen van zijn afgedankte product. Ook bij verkoop buiten een verkoopsruimte moet de consument daarover geïnformeerd worden.
3.2.1.2, § 1 | De wijze waarop aan de aanvaardingsplicht wordt voldaan, wordt vastgelegd in een van de volgende documenten: 1° een individueel aanvaardingsplichtplan als vermeld in paragraaf 2 en onderafdeling 3.2.3; 2° een aanvaardingsplichtconvenant als vermeld in paragraaf 2 en artikel 3.2.2.1/1.
3.2.1.2, § 1/1 | De producent waarvoor de aanvaardingsplicht geldt, kan aan de aanvaardingsplicht voldoen door: 1° te beschikken over een door de OVAM goedgekeurd individueel aanvaardingsplichtplan; 2° rechtstreeks of onrechtstreeks, via hun organisatie, door een toetredingsovereenkomst, aangesloten te zijn bij een beheersorganisme als vermeld in artikel 3.2.2.1, o
[... 9196 characters after]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-39779a8500c38b2897914121 (context by lk-2816c764-e991-4b19-9c28-7472beeb9dcf, lk-df67ce7d-eac6-461a-9697-91d6b18f9795; excerpt; retrieve the complete passage with source.passages)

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

### flemish-environmental-enforcement-government-decree-2025-05-23 p-2d464084862f2c296fc92d1b (context by lk-2816c764-e991-4b19-9c28-7472beeb9dcf, lk-df67ce7d-eac6-461a-9697-91d6b18f9795; excerpt; retrieve the complete passage with source.passages)

```text
3.4.5.5 | De producenten van batterijen en accu's zorgen ervoor, in het bijzonder door middel van voorlichtingscampagnes, dat de eindgebruikers volledig worden geïnformeerd over: 1° de potentiële effecten van in batterijen en accu's gebruikte stoffen op het milieu en de menselijke gezondheid; 2° de wenselijkheid dat afgedankte batterijen en accu's niet als ongesorteerd huishoudelijk en vergelijkbaar afval worden weggegooid, en dat wordt deelgenomen aan de gescheiden inzameling ervan, om de verwerking en recycling te vergemakkelijken; 3° de voor hen beschikbare inzamelings- en recyclingsystemen; 4° hun rol bij de recycling van afgedankte batterijen en accu's; 5° de betekenis van het symbool van de doorgestreepte vuilnisbak op wieltjes en van de chemische symbolen Hg, Cd en Pb.
3.4.5.5/1, eerste lid | De producenten van batterijen en accu's worden eenmalig geregistreerd en krijgen bij registratie een registratienummer toegekend. Voor de registratie stellen de producenten de volgende gegevens ter beschikking van de OVAM of van de organisatie die ze daarvoor hebben aangewezen: 1° de naam van de producent en, in voorkomend geval, de commerciële benamingen waaronder hij zijn activiteiten ontplooit; 2° de adres(sen) van de producent: postcode en plaats, straatnaam en huisnummer, land, URL en telefoonnummer, alsook, in voorkomend geval, de contactpersoon, het fax en het e-mailadres van de producent; 3° de vermelding van het type batterijen of accu's dat door de producent op de markt wordt gebracht: draagbare batterijen en accu's, industriële batterijen en accu's of autobatterijen en -accu's; 4° de informatie over de wijze waarop de producent zijn verantwoordelijkheden nakomt: met een individuele of een collectieve regeling; 5° de datum van de registratieaanvraag; 6° de nationale identificatiecode van de producent, inclusief Europees belastingnummer of nationaal belastingnummer van de producent (facultatief); 7° de verklaring dat de verstrekte informatie waarheidsgetrouw is.
3.4.5.5/1, tweede lid | Bij wijziging van de geregistreerde gegevens moeten de producenten van batterijen en accu's de OVAM of de organisatie die is aangewezen voor de uitvoering van de registratie, daarvan uiterlijk een maand na de wijziging op de hoogte brengen. Als producenten niet langer actief zijn, moeten ze zich uitschrijven uit het register met een kennisgeving aan de OVAM of aan de organisatie die is aangewezen om van de registratie uit te voeren.
3.4.5.6 | De producenten van batterijen en accu's of de organisatie die zij hiervoor hebben aangeduid, stellen voor 1 april van elk jaar de volgende gegevens over het voorgaande kalenderjaar ter beschikking van de OVAM: 1° de totale hoeveelheid batterijen en accu's, uitgedrukt in kilogram, die in het Vlaamse Gewest op de markt werd gebracht, opgesplitst in de categorieën draagbare, industriële en autobatterijen en -accu's en de volgende soorten: a) zink-bruinsteenbatterijen en -accu's; b) alkali-mangaanbatterijen en -accu's; c) zilveroxidebatterijen en -accu's; d) zink-luchtbatterijen en -accu's; e) primaire lithiumbatterijen en -accu's; f) nikkel-cadmiumbatterijen en -accu's; g) loodhoudende batterijen en -accu's; h) nikkelmetaalhydride batterijen en -accu's; i) herlaadbare lithiumbatterijen en -accu's; j) overige batterijen en -accu's; 2° de totale hoeveelheid afgedankte batterijen en accu's, uitgedrukt in kilogram, die in het kader van de uitoefening van de aanvaardingsplicht werd ingezameld, opgesplitst in de volgende soorten: a) afgedankte knoopcellen; b) afgedankte alkali-mangaan- en zink-bruinsteenbatterijen en -accu's en andere vergelijkbare afgedankte batterijen en accu's; c) afgedankte primaire lithiumbatterijen en -accu's; d) afgedankte nikkel-cadmiumbatterijen en -accu's; e) afgedankte loodbatterijen en accu's; f) afgedankte nikkel-metaalhydridebatterijen en -accu's; g) afgedankte herlaadbare lithiumbatterijen en -accu's; h) andere afgedankte batterijen en accu's. i) het inzamelpercentage voor draagbare batterijen en accu's, met vermelding van de berekeningswijze en de wijze waarop de benodigde gegevens voor de berekening van het inzamelpercentage zijn verkregen; 3° de inrichtingen en de wijze waarop de ingezamelde batterijen en accu's werden verwerkt of werden voorbereid voor hergebruik of opnieuw werden gebruikt als batterij of accu in eenzelfde of een andere toepassing; 4° het gehaalde recyclageniveau voor loodzuurbatterijen en accu's, nikkel-cadmiumbatterijen en -accu's, en andere afgedankte batterijen en accu's : hoeveelheid ingezamelde batterijen waarop recycling is toegepast; 5° het recyclagepercentage voor loodzuurbatterijen en -accu's, nikkel-cadmiumbatterijen en -accu's, en andere afgedankte batterijen en accu's, berekend overeenkomstig Verordening (EG) 493/2012 van 11 juni 2012 houdende nadere bepalingen voor de berekening van de recyclingrendementen van de recyclingprocessen van afgedankte batterijen en accu's overeenkomstig Richtlijn 2006/66/EG van het Europees Parlement en de Raad; 6° een overzicht van de acties voor preventie en de acties om gebruikte batterijen in eenzelfde of andere toepassing opnieuw op de markt te brengen.
3.4.6.4, eerste lid | De eindverkoper en de tussenhandelaar van olie of de organisatie die hiervoor is aangeduid, bezorgen de OVAM voor 1 juli van elk jaar een overzicht van de totale hoeveelheid afvalolie, uitgedrukt in liter, die in het kader van de uitoefening van de aanvaardingsplicht in ontvangst werd genomen gedurende het voorgaande kalenderjaar.
3.4.6.4, tweede lid | De producent van olie of de organisatie die hij hiervoor heeft aangeduid, stelt voor 1 juli van elk jaar de volgende gegevens over het voorgaande kalenderjaar ter beschikking van de OVAM: 1° de totale hoeveelheid olie, uitgedrukt in liter, die in het Vlaamse Gewest op de markt is gebracht; 2° de totale hoeveelheid afvalolie, uitgedrukt in liter, die in het kader van de uitoefening van de aanvaardingsplicht werd ingezameld. Hij geeft daarbij op een gemotiv
[... 10251 more characters]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-eca84831ece0a920659eb2c4 (cited by lk-2816c764-e991-4b19-9c28-7472beeb9dcf, lk-df67ce7d-eac6-461a-9697-91d6b18f9795; excerpt; retrieve the complete passage with source.passages)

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
6.2.3 | De kennisgever kan de kennisgevingen die betrekking hebben op de uitvoer van afvalstoffen op de volgende manieren indienen bij de OVAM: 1° de kennisgever kan de originele kennisgeving, met minstens één afschrift ervan, per post naar de OVAM sturen. Als er doorvoerlanden zijn, wordt er voor elk doorvoerland een exemplaar toegevoegd. De informatie-uitwisseling tussen de kennisgever en de OVAM in het kader van de behandeling van de kennisgeving gebeurt dan via post of e-mail; 2° de kennisgever kan, als hij akkoord gaat met de digitale verzending van de bijlagen bij het kennisgevingsdossier en de digitale behandeling van zijn kennisgeving, de bijlagen indienen via het webloket dat de OVAM beschikbaar stelt via haar website. Hij stuurt dan enkel het originele kennisgevingsformulier, het originele vervoersdocument en het originele attest van de bankgarantie, de borgsom of de gelijkwaardige verzekering per post naar de OVAM en laadt de andere bijlagen bij het kennisgevingsformulier op in het webloket. De kennisgever voegt dan geen afschrift en geen extra exemplaar voor elk doorvoerland toe. Elke informatie-uitwisseling tussen de kennisgever en de OVAM in het kader van de behandeling van de kennisgeving gebeurt dan via het webloket; 3° de kennisgever kan, als hij akkoord gaat met de digitale indiening en behandeling van zijn dossier, gebruikmaken van het webloket dat de OVAM via haar website aanbiedt. Het kennisgevingsdocument, het transportdocument, een door de financiële i
[... 2962 characters after]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-57adbe842b691d31d3ebb11a (context by lk-2816c764-e991-4b19-9c28-7472beeb9dcf, lk-df67ce7d-eac6-461a-9697-91d6b18f9795; excerpt; retrieve the complete passage with source.passages)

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

### flemish-environmental-enforcement-government-decree-2025-05-23 p-9b814a6366796b4627e7fb4f (context by lk-2816c764-e991-4b19-9c28-7472beeb9dcf, lk-df67ce7d-eac6-461a-9697-91d6b18f9795)

```text
ART 4. (vanaf 2026-04-01)
Het verdrag inzake de verzameling, afgifte en inname van afval in de Rijn- en binnenvaart, ondertekend in Straatsburg op 9 september 1996 behoort tot de internationale milieuregelgeving, vermeld in artikel 16.1.1, §1, tweede lid, van het decreet van 5 april 1995.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-03288790f59fac47d915894f (cited by lk-2816c764-e991-4b19-9c28-7472beeb9dcf, lk-df67ce7d-eac6-461a-9697-91d6b18f9795)

```text
ART 5. (vanaf 2026-04-01)
De lijst van inbreuken in het kader van milieuhandhaving, vermeld in artikel 16.6.6, §1, van het decreet van 5 april 1995, is opgenomen in bijlage 1, die bij dit besluit is gevoegd.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-85cf009726543395cffa4a18 (context by lk-2816c764-e991-4b19-9c28-7472beeb9dcf, lk-df67ce7d-eac6-461a-9697-91d6b18f9795)

```text
ART 6. (vanaf 2026-04-01)
```

### flemish-dabm-decree-1995 p-e928c9f19b3a897496966bce (context by lk-2816c764-e991-4b19-9c28-7472beeb9dcf, lk-df67ce7d-eac6-461a-9697-91d6b18f9795)

```text
§1. De Vlaamse Regering bepaalt de lijst van inbreuken voor de Vlaamse regelgeving waarop deze titel van toepassing is. De voormelde lijst bevat een omschrijving van de juridische basis en van de concrete wettelijke verplichting.
De inbreuken, vermeld in het eerste lid, kunnen alleen gedragingen zijn die in strijd zijn met een milieuvoorschrift en die aan al de volgende voorwaarden voldoen:
1° de gedraging betreft geen emissies als vermeld in artikel 16.6.2;
2° de gedraging betreft niet het achterlaten, beheren of overbrengen van afvalstoffen als vermeld in artikel 16.6.3;
3° de gedraging veroorzaakt geen gezondheidsschade of de dood;
4° de gedraging houdt geen schending in van de verplichting om te beschikken over een milieuvergunning, een omgevingsvergunning voor de exploitatie van een ingedeelde inrichting of activiteit, of een erkenning;
5° de gedraging houdt geen schending in van de verplichting om een veiligheids-rapport of een milieueffectrapport op te maken.
```

### flemish-dabm-decree-1995 p-77dfa1b9752c21bcd7357a64 (cited by lk-2816c764-e991-4b19-9c28-7472beeb9dcf, lk-df67ce7d-eac6-461a-9697-91d6b18f9795)

```text
§2. De inbreuken, vermeld in paragraaf 1, eerste lid, worden gesanctioneerd met een bestuurlijke geldboete van 50 euro tot 400.000 euro.
```

### flemish-dabm-decree-1995 p-e4a4d481b0eb47d8cf9f8d15 (context by lk-2816c764-e991-4b19-9c28-7472beeb9dcf, lk-df67ce7d-eac6-461a-9697-91d6b18f9795)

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

### flemish-environmental-enforcement-government-decree-2025-05-23 p-719608b09d9c15d0d8e33506 (context by lk-2816c764-e991-4b19-9c28-7472beeb9dcf, lk-df67ce7d-eac6-461a-9697-91d6b18f9795)

```text
- De Vereniging van Vlaamse Provincies heeft een advies gegeven op 1 juli 2024.
- De Vereniging van Vlaamse Steden en Gemeenten heeft advies gegeven op 3 juli 2024.
- De Raad van State heeft advies nr. 77.080/16 gegeven op 25 november 2024.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Onderwijs, Justitie en Werk en de Vlaamse minister van Omgeving en Landbouw.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-7a3b7d9c4ceabaf187d71e15 (cited by lk-2816c764-e991-4b19-9c28-7472beeb9dcf, lk-df67ce7d-eac6-461a-9697-91d6b18f9795)

```text
ART 25. (vanaf 2026-04-01)
De volgende regelgevende teksten treden in werking op 1 april 2026:
1° hoofdstuk 2 tot en met 10, 12 tot en met 14, 16 tot en met 22, 24, 28 en 29 van het decreet van 26 april 2024 tot wijziging van diverse decreten, wat betreft de implementatie van het kaderdecreet Vlaamse Handhaving van 14 juli 2023;
2° artikel 57ter van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, ingevoegd bij decreet van 26 april 2019;
3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-4c9897f575ba170c8670cff4 (context by lk-2816c764-e991-4b19-9c28-7472beeb9dcf, lk-df67ce7d-eac6-461a-9697-91d6b18f9795)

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

### flemish-heritage-government-decree-2014 p-3ff5b0d8b5b23158c49edce9 (context by lk-472c2d62-7207-4e5c-ad77-4c55ff919c13, lk-fb6aced0-9732-4ef7-9caa-9ad6909b8074)

```text
De premie voor archeologisch onderzoek van menselijke inhumatieresten kan aangevraagd worden vanaf de indiening van het eindverslag tot 120 dagen erna.
```

### flemish-heritage-government-decree-2014 p-e0b4caf58b19318f49cd0a8f (cited by lk-472c2d62-7207-4e5c-ad77-4c55ff919c13, lk-fb6aced0-9732-4ef7-9caa-9ad6909b8074)

```text
Het agentschap gaat na of de aanvraag voldoet aan de voorwaarden, vermeld in artikel 11.11.6. Als de aanvraag onvolledig is, kan het agentschap binnen een termijn van dertig dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend, de aanvrager schriftelijk vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarin dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk op de hoogte.
Het agentschap beslist over de aanvraag binnen een termijn van negentig dagen, die ingaat op de dag na de dag waarop de volledige aanvraag is ontvangen. De aanvrager wordt van de beslissing schriftelijk op de hoogte gesteld.
In geval van akkoord wordt de premie voor archeologisch onderzoek van menselijke inhumatieresten vastgelegd, waarna een afschrift van dit besluit schriftelijk aan de aanvrager wordt bezorgd en het agentschap overgaat tot de uitbetaling van de premie.
```

### flemish-heritage-government-decree-2014 p-2c0791efe746f563b79f3956 (context by lk-472c2d62-7207-4e5c-ad77-4c55ff919c13, lk-fb6aced0-9732-4ef7-9caa-9ad6909b8074)

```text
De vastlegging of de uitbetaling van een aangevraagde premie voor archeologisch onderzoek van menselijke inhumatieresten zal worden opgeschort als de premienemer tijdens het archeologisch onderzoek of na afloop ervan beschuldigd wordt van deelname aan een inbreuk of een misdrijf als vermeld in artikel 11.2.2 en 11.2.4, § 1, van het Onroerenderfgoeddecreet van 12 juli 2013.
Het recht op een premie voor archeologisch onderzoek van menselijke inhumatieresten vervalt definitief als de premienemer bij definitieve gerechtelijke of bestuurlijke beslissing schuldig bevonden wordt aan een deelname aan de inbreuk of het misdrijf, vermeld in het eerste lid. Ten onrechte uitgekeerde bedragen zullen in dat geval ook teruggevorderd worden.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-bdbe356b44407963acd9f30f (context by lk-472c2d62-7207-4e5c-ad77-4c55ff919c13, lk-fb6aced0-9732-4ef7-9caa-9ad6909b8074)

```text
Artikel 77. ( 01/01/2023 - ... )
In artikel 11.10.3 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 15 maart 2019, worden de volgende wijzigingen aangebracht:
1° in het eerste lid wordt de zinsnede ", van natuurlijke personen en van kleinschalige ondernemingen of kleinschalige verenigingen" opgeheven;
2° in het tweede lid, 2°, wordt de zinsnede "mogen de premienemer en de natuurlijke persoon, kleinschalige onderneming of kleinschalige vereniging, vermeld in het eerste lid," vervangen door de woorden "mag de premienemer".
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-284a9ee9c85c3008243148f7 (cited by lk-472c2d62-7207-4e5c-ad77-4c55ff919c13, lk-fb6aced0-9732-4ef7-9caa-9ad6909b8074)

```text
Artikel 78. ( 01/01/2023 - ... )
Aan hoofdstuk 11 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 11 december 2020, wordt een afdeling 11, die bestaat uit artikel 11.11.1 tot en met 11.11.9, toegevoegd, die luidt als volgt:
"Afdeling 11. Premie voor archeologisch onderzoek van menselijke inhumatieresten
Onderafdeling 1. - Archeologisch onderzoek waarvoor een premie voor archeologisch onderzoek van menselijke inhumatieresten kan worden aangevraagd
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-9d7aacdbd735986c7ca7e61e (context by lk-472c2d62-7207-4e5c-ad77-4c55ff919c13, lk-fb6aced0-9732-4ef7-9caa-9ad6909b8074)

```text
Art. 11.11.1. Binnen de perken van de daarvoor op de begroting van de Vlaamse Gemeenschap beschikbare kredieten kan een premie voor archeologisch onderzoek van menselijke inhumatieresten worden toegekend.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-ce46be4facd1c609f4b68412 (context by lk-472c2d62-7207-4e5c-ad77-4c55ff919c13, lk-55a1460e-fd70-432a-a166-5d2dae8525c0, lk-fb6aced0-9732-4ef7-9caa-9ad6909b8074)

```text
Artikel 87. ( 01/01/2023 - ... )
Als de archeologienota of de nota vóór 1 januari 2023 werd gemeld voor aktename, wordt de aanvraag voor een premie voor archeologisch vooronderzoek met ingreep in de bodem vermeld in artikel 11.10.2 van het Onroerenderfgoedbesluit van 16 mei 2014 behandeld conform de regels die golden voorafgaand aan die datum.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-60af0d4f696b2d05997e535a (cited by lk-472c2d62-7207-4e5c-ad77-4c55ff919c13, lk-fb6aced0-9732-4ef7-9caa-9ad6909b8074)

```text
Artikel 88. ( 01/01/2023 - ... )
Archeologisch onderzoek van menselijke inhumatieresten komt alleen in aanmerking voor de premie vermeld in artikel 11.11.1 van het Onroerenderfgoedbesluit van 16 mei 2014 als het veldwerk van dat onderzoek aanvangt na 1 januari 2023.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-8d3fc0bc3a7ad6aa5254d4c0 (context by lk-472c2d62-7207-4e5c-ad77-4c55ff919c13, lk-fb6aced0-9732-4ef7-9caa-9ad6909b8074)

```text
Artikel 89. ( 01/01/2023 - ... )
Onroerenderfgoedgemeenten die erkend zijn voor de inwerkingtreding van dit besluit of een erkenning aanvragen in 2023, stellen in afwijking van artikel 3.2.1, eerste lid, 10° binnen een jaar na de inwerkingtreding van dit besluit een gemeentelijke verbalisant onroerend erfgoed aan.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-ef22941f26e87e0ccd86ac9a (context by lk-472c2d62-7207-4e5c-ad77-4c55ff919c13, lk-fb6aced0-9732-4ef7-9caa-9ad6909b8074)

```text
Artikel 93. ( 01/01/2023 - ... )
Het decreet van 10 juni 2022 tot wijziging van het Onroerenderfgoeddecreet van 12 juli 2013, wat betreft de uitvoering van de visienota lokaal erfgoedbeleid en de toekenning van beboetingsbevoegdheid aan de gewestelijke beboetingsentiteit treedt in werking op 1 januari 2023, met uitzondering van artikel 2, 2°, artikel 41, 42, 44, 2°, artikel 45, 46, 2°, 47, 48, 49, 50, 51 en 52 die in werking treden tien dagen na de dag van de bekendmaking van dit besluit in het Belgisch Staatsblad.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-4307bba4e6b3180e441d2cee (cited by lk-472c2d62-7207-4e5c-ad77-4c55ff919c13, lk-fb6aced0-9732-4ef7-9caa-9ad6909b8074)

```text
Artikel 94. ( 01/01/2023 - ... )
Dit besluit treedt in werking op 1 januari 2023, met uitzondering van:
a) artikel 11 tot en met 18 en artikel 46 tot en met 54 die in werking treden op 1 januari 2026;
b) artikel 80 tot en met 84 die in werking treden tien dagen na de dag van de bekendmaking van dit besluit in het Belgisch Staatsblad.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-d4e0a5aac38050c91ea89027 (context by lk-472c2d62-7207-4e5c-ad77-4c55ff919c13, lk-fb6aced0-9732-4ef7-9caa-9ad6909b8074)

```text
Artikel 95. ( 01/01/2023 - ... )
```

### flemish-heritage-government-decree-2014 p-cbb746f23df7306ca7cdea96 (context by lk-55a1460e-fd70-432a-a166-5d2dae8525c0)

```text
Een premienemer dient de aanvraag voor een premie voor buitensporige opgravingskosten in bij het agentschap.
Het aanvraagdossier bevat een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap.
De minister kan de nadere regels voor de inhoud van het aanvraagdossier bepalen.
```

### flemish-heritage-government-decree-2014 p-9050505082f6f37c7ae63d9c (cited by lk-55a1460e-fd70-432a-a166-5d2dae8525c0)

```text
De premie voor buitensporige opgravingskosten kan aangevraagd worden vanaf de indiening van het archeologierapport tot 120 dagen erna.
```

### flemish-heritage-government-decree-2014 p-ec6d03273a888d12ed1e738c (context by lk-55a1460e-fd70-432a-a166-5d2dae8525c0)

```text
De vastlegging of de uitbetaling van een aangevraagde premie voor buitensporige opgravingskosten zal worden opgeschort als de premienemer tijdens de archeologische opgraving of na afloop ervan beschuldigd wordt van deelname aan een inbreuk of een misdrijf als vermeld in artikel 11.2.2 en 11.2.4, § 1, van het Onroerenderfgoeddecreet van 12 juli 2013.
Het recht op een premie voor buitensporige opgravingskosten vervalt definitief als de premienemer bij definitieve gerechtelijke of bestuurlijke beslissing schuldig bevonden wordt aan een deelname aan de inbreuk of het misdrijf, vermeld in het eerste lid. Ten onrechte uitgekeerde bedragen zullen in dat geval ook teruggevorderd worden.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-be397d9a2c7b83a769289244 (context by lk-55a1460e-fd70-432a-a166-5d2dae8525c0)

```text
Artikel 85. ( 01/01/2023 - ... )
Het besluit van de Vlaamse Regering van 10 oktober 2008 betreffende het financiële en materiële beheer van de dienst met afzonderlijk beheer Vlaams Instituut voor het Onroerend Erfgoed, gewijzigd door het besluit van de Vlaamse Regering van 1 juni 2012 wordt opgeheven.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-3da58d345204887cdccd5510 (cited by lk-55a1460e-fd70-432a-a166-5d2dae8525c0)

```text
Artikel 86. ( 01/01/2023 - ... )
Als het archeologierapport vóór 1 januari 2023 werd bezorgd, wordt de aanvraag voor een premie voor buitensporige opgravingskosten vermeld in artikel 11.7.2 behandeld conform de regels die golden voorafgaand aan die datum.
```

### flemish-vlarem-ii-1995 p-ad2057b3fb29f367f1e29850 (context by lk-6cdacea7-f4b5-4295-a551-03a72101e339, lk-be0d4e74-5566-4289-8279-f42201c4ea8a, lk-e0d5a197-ac7d-4e7d-8423-5c3706e453b5)

```text
ART. 6.5.7.1. (vanaf 2025-01-01)
Als bestaande houders worden beschouwd de houders die vóór 1 augustus 1995 een eerste maal zijn gevuld.
Onverminderd de overige bepalingen van dit hoofdstuk zijn de bepalingen van dit hoofdstuk betreffende de verbods- en/of afstandsregels alsmede de constructie- en de installatiewijzen niet van toepassing op bestaande houders.
Bij vervanging van de bestaande houder dient de nieuwe houder aan de voorschriften van dit hoofdstuk te voldoen, behalve voor wat betreft de verbods- en/of afstandsregels.
```

### flemish-vlarem-ii-1995 p-fd31c82a7a5c35d1e4e534e7 (cited by lk-6cdacea7-f4b5-4295-a551-03a72101e339, lk-be0d4e74-5566-4289-8279-f42201c4ea8a, lk-e0d5a197-ac7d-4e7d-8423-5c3706e453b5)

```text
ART. 6.5.7.2. (vanaf 2025-01-01)
Opslaginstallaties met ondergrondse houders die in gebruik zijn genomen vóór 1 januari 2025, blijven, in afwijking van artikel 6.5.5.1, de datum van de eerstvolgende controle behouden.
Na de controle, vermeld in het eerste lid, worden de periodieke controles uitgevoerd conform de periodiciteit, vermeld in artikel 6.5.5.1.
BIJLAGE 5.17.2. (vanaf 2025-01-01)
Bijlage 5.17.2. Bouw en controle van vaste houders
1. Algemeen
Als in deze bijlage wordt verwezen naar een deskundige, wordt hier specifiek bedoeld een bevoegde deskundige of een milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen die erkend is in de toepasselijke (deel)domeinen.
De controle op de bouw van in serie gebouwde houders mag beperkt worden tot één prototype per model.
Afzonderlijk gebouwde houders worden individueel gecontroleerd op de bouw. Dit betreft een ‘stukkeuring’.
De bouw en de controle op de bouw of prototypekeuring van alle vaste houders voor opslag van brandbare vloeistoffen en gevaarlijke vloeistoffen moeten gebeuren overeenkomstig de geldende Belgische of Europese normen of een andere code van goede praktijk, aanvaard door een deskundige.
De volgende bepalingen worden in elk geval beschouwd als code van goede praktijk in deze bijlage:
1° de toepasselijke bepalingen in de Belgische wetten, decreten en besluiten;
2° de geharmoniseerde Europese normen, uitgegeven door het CEN op verzoek van de Europese Commissie, die in België in NBN-normen omgezet zijn;
3° de Europese normen, uitgegeven door het CEN, die in België in NBN-normen omgezet zijn;
4° de door de ISO uitgegeven standaarden;
5° de Belgische normen, uitgegeven door het NBN;
6° de (technische) richtlijnen, uitgegeven door de Vlaamse Instelling voor Technologische Onderzoek (VITO);
7° de internationale codes van goede praktijk van Europese lidstaten (onder meer DIN en NF);
8° de internationale codes van goede praktijk van niet-Europese lidstaten (API, ASME);
9° de technische voorschriften, uitgegeven in het kader van productcertificatie (onder meer Benor, KIWA, DIBt);
```

### flemish-vlarem-ii-1995 p-da22ed0b9544e428d3702f4d (cited by lk-6cdacea7-f4b5-4295-a551-03a72101e339, lk-be0d4e74-5566-4289-8279-f42201c4ea8a, lk-e0d5a197-ac7d-4e7d-8423-5c3706e453b5)

```text
10° de regels, uitgegeven door de constructeurs, aanvaard door een deskundige;
11° de regels, uitgegeven door een deskundige.
In geval van onderlinge tegenstrijdigheden is de voormelde volgorde bepalend.
Van de voormelde volgorde kan alleen afgeweken worden na een gedetailleerde schriftelijke motivering van de deskundige die de controle op de bouw of prototypekeuring uitvoert. De afwijking resulteert in een systeem dat op het vlak van bodem- en grondwaterverontreiniging gelijkwaardige bescherming als de toepassing van de bovenstaande volgorde. Het attest van de motivering wordt op verzoek van de toezichthouder voorgelegd door de deskundige of de exploitant. Het attest van de motivering wordt toegevoegd aan het verslag van de controle op de bouw of aan de prototypekeuring. Een kopie van het attest wordt door de exploitant bezorgd aan de afdeling Milieu, bevoegd voor de omgevingsvergunning.
Als in een geldende constructiecode een kruisreferentie wordt gemaakt naar intussen geschrapte of gewijzigde normen, worden de vervangende normen of de meest recente normen toegepast.
Supplementaire eisen:
1° ongeacht de eisen in de constructiecode wordt de houder uitgerust met ten minste één mangat per compartiment en twee mangaten zodra de mantellengte van het compartiment meer dan 10 meter bedraagt;
2° voor een horizontale houder is geen enkel punt meer dan 5 meter verwijderd van een mangat;
3° voor verticale houders met een nominale hoogte van meer dan 10 meter wordt in een mangat onderaan in de cilindrische wand voorzien (bij dubbelwandige houders is dat dubbelwandig uitgevoerd);
4° mangaten hebben een diameter van minimaal 600 millimeter, tenzij de uitvoering van de constructie dat niet toelaat;
5° voor houders met een inhoud < 3,5 m³ mag het mangat vervangen worden door een inspectieopening met een diameter tussen 120 en 300 millimeter;
6° de supplementaire eisen zijn van toepassing op houders gebouwd vanaf 1 januari 2025.
Verder wordt in een voldoende aantal buisstukken van voldoende grote diameter voorzien voor onder meer het leegpompen, de vulling, de ontluchting, het peilen, de overvulbeveiliging, de zuig- en terugvoerleiding.
Een dubbelwandige houder is een houder die voldoet aan de toepasselijke code van goede praktijk voor de bouw van houders met dubbele wand en die beschikt over een permanent lekdetectiesysteem conform bijlage 5.17.3.
Bij dubbelwandige houders worden alle aansluitingen via het dak of de bovenste beschrijvende van de houder uitgevoerd. Het is immers weinig zinvol om een houder te voorzien van een dubbele wand als die niet bewaakt doorboord wordt onder het vloeistofniveau. Als dat niet mogelijk is (onder meer omdat de houder te hoog of de vloeistof te zwaar is of door een historische opstelling), kan een aansluiting onder het vloeistofniveau gebruikt worden. Die aansluitingen onder het vloeistofniveau moeten bewaakte doorboringen zijn. Bewaakte doorboringen zijn dubbelwandig uitgevoerd waarbij de tussenruimte wordt aangesloten op een lekdetectiesysteem van de houder of een apart lekdetectiesystem. In beide gevallen wordt in een alarmsignaal voorzien en wordt de klep in de aanzuigleiding automatisch gesloten als een lek wordt gedetecteerd.
Bij aansluitingen via het dak moet hevelwerking voorkomen worden.
Aanzuigleidingen zijn bij voorkeur de enige doorvoer onder het vloeistofniveau. Het aantal bewaakte doorvoeren onder het vloeistofniveau wordt maximaal beperkt.
Voor particuliere stookolietanks met een inhoud van minder dan 5000 kilogram worden alle openingen en aansluitingen aan de houder geplaatst boven het maximumpeil van de opgeslagen brandstof, behalve voor bovengrondse houders die dienen voor verwarmingsinstallaties zonder aanzuiging, zoals kachels.
Enkele voorbeelden:
1° mangat in de zijwand
```

### flemish-vlarem-ii-1995 p-898beabcb97888fa6bf65810 (context by lk-6cdacea7-f4b5-4295-a551-03a72101e339, lk-e0d5a197-ac7d-4e7d-8423-5c3706e453b5)

```text
[image]
2° doorvoer onder vloeistofniveau
[image]
Als verplaatsbare recipiënten worden ingezet als vaste houder (de houder wordt bijgevuld op de plaats van gebruik en in een hoeveelheid die het dagverbruik overschrijdt), worden ze beschouwd als vaste houder en voldoen ze aan de eisen van deze bijlage.
2. De controle van een afzonderlijk gebouwde houder
2.1. Voorafgaand onderzoek van het uitvoeringsdossier van een afzonderlijk gebouwde houder
Het uitvoeringsdossier bevat ten minste:
1° de naam en het adres van de constructielocatie;
2° de gegevens van de houder (totale afmetingen, alle belastingen die van toepassing zijn);
3° de voorgestelde constructiecode en de bijbehorende berekeningen;
4° de veiligheidsinformatiebladen en de technische fiches van de producten die opgeslagen moeten worden, of hun generieke inherente chemische eigenschappen, waarvoor de houder initieel ontworpen en berekend wordt;
5° de berekende of verwachte economische levensduur;
6° de vormgevingstechnieken;
7° het gedetailleerde constructieplan met alle las- of laminaatdetails;
8° het beschrijvende document met de vermelding van de lasmethodes, lasserkwalificaties, lasseroperatoren en lamineerderscertificaten die van toepassing zijn;
9° het beschrijvende document met alle gebruikte materialen, inclusief toevoegmaterialen, dichtingen en isolatie (als dat van toepassing is), waarbij de overeenkomstige materiaalcertificaten gevoegd moeten worden (norm, nuance en graad);
10° de resistentie van de gebruikte materialen, toevoegmaterialen, dichtingen en isolatie ten opzichte van het product dat opgeslagen moet worden;
11° het certificaat van UV-bestendigheid (als dat van toepassing is);
12° een beschrijvende lijst van ten minste de werkdrukken van de voorziene veiligheidsuitrustingen, zoals lekdetectie, overvulbeveiliging, gaswasser, over- en onderdrukventielen, vlamoverslag, peilmeting;
13° voor houders met een bekleding (in- of uitwendig) het beschrijvende document met vermelding van:
```

### flemish-vlarem-ii-1995 p-521422fd200c1c2bbc84c1ed (context by lk-6cdacea7-f4b5-4295-a551-03a72101e339, lk-be0d4e74-5566-4289-8279-f42201c4ea8a, lk-e0d5a197-ac7d-4e7d-8423-5c3706e453b5)

```text
veiligheidsfactor:
afminderingsfactoren:
ontwerptemperatuur:
ontwerpdruk:
ontwerpdichtheid:
4. Deze houder is gebouwd conform het prototypekeuringsverslag nr. …, afgeleverd door de bevoegd deskundige of milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen (naam en erkenningsnummer en eventueel naam controleorgaan):
originele aanvangsdatum:
originele einddatum:
Het geldigheidsgebied van het model van de houder waarvoor de prototypekeuring is toegekend:
constructiecode:
type (horizontaal of verticaal, enkel- of dubbelwandig, rechthoekig of cilindrisch, type bodem en dak, type ondersteuning, boven- of ondergronds):
toegestane totale afmetingen:
toegestane minimale/maximale nominale inhoud:
maximale ontwerpdichtheid:
maximale ontwerpdruk:
materiaal:
toegelaten producten:
opstelling (binnen of buiten):
5. Wijzigingen/verlengingen/uitbreidingen van het geldigheidsgebied:
datum verlenging van ... tot
```

### flemish-vlarem-ii-1995 p-f23226341a3f3e74ef99d384 (cited by lk-6cdacea7-f4b5-4295-a551-03a72101e339, lk-be0d4e74-5566-4289-8279-f42201c4ea8a, lk-e0d5a197-ac7d-4e7d-8423-5c3706e453b5)

```text
geldigheidsgebied van de verlenging:
datum uitbreiding van … tot
geldigheidsgebied van de uitbreiding:
datum wijziging van … tot
geldigheidsgebied van de wijziging:
6. Met deze verklaring van conformiteit wordt bevestigd dat de houder, gebouwd en onderzocht in de werkplaats in …, conform is met de volgende bepalingen van titel II van het VLAREM*:
- hoofdstuk 5.6;
- afdeling 5.17.4;
- hoofdstuk 6.5;
- bijlage 5.17.2.
( *Schrap wat niet van toepassing is.)
De constructeur, (handtekening) De deskundige, (handtekening)
Bijlagen:
- een overzichtslijst met de uitrusting en beveiligingen (lekdetectie ...) met hun verklaringen van conformiteit (als dat van toepassing is);
- een instructiehandleiding voor transport, plaatsing, onderhoud en montage.
6. Overgangsbepalingen en uitzonderingen
Deze bijlage is van toepassing op houders die gebouwd zijn vanaf 1 januari 2025.
Behoudens andersluidende bepalingen voldoen houders die vóór 1 januari 2025 gebouwd zijn, aan de bepalingen van bijlage 5.17.2, zoals van toepassing vóór 1 januari 2025.
In afwijking van het vorige lid voldoen dubbelwandige houders die vóór 1 januari 2025 gebouwd zijn, vanaf het eerstvolgende algemene onderzoek na 1 januari 2026 aan de bepalingen rond bewaakte doorboringen onder het vloeistofniveau. Als alternatief voor het bewaakt uitvoeren van doorboringen onder het vloeistofniveau kan in een inkuiping voorzien worden.
Particuliere stookolietanks met een inhoud van minder dan 5000 kilogram hoeven niet te voldoen aan de bepalingen rond bewaakte doorboringen onder het vloeistofniveau.
```

### flemish-vlarem-ii-1995 p-f5bef836f6ddc9fc88b4faa5 (context by lk-6cdacea7-f4b5-4295-a551-03a72101e339, lk-be0d4e74-5566-4289-8279-f42201c4ea8a, lk-e0d5a197-ac7d-4e7d-8423-5c3706e453b5)

```text
Deze bijlage is van toepassing op nieuwe prototypekeuringen die uitgevoerd worden vanaf 1 januari 2025. Lopende prototypekeuringen worden aangepast conform de eisen van deze bijlage uiterlijk 1 januari 2026.
BIJLAGE 5.17.3. (vanaf 2025-01-01)
Bijlage 5.17.3. Bouw en controle van een permanent lekdetectiesysteem
1. Algemeen
Om de aangerichte schade door en het verlies van opgeslagen product te beperken, moet een lek zo vlug mogelijk worden ontdekt en is een permanente lekcontrole noodzakelijk.
Een permanent lekdetectiesysteem is een systeem dat de houder op continue basis bewaakt en een signaal geeft zodra er een lek ontstaat in de houder. Het leksignaal van lekdetectiesystemen moet akoestisch én visueel zijn en is waarneembaar op een plaats waar personen aanwezig zijn of toezicht is verzekerd.
Een kijkglas en gelijkaardige systemen (zoals vlotters en expansievaten) worden per definitie niet beschouwd als een systeem voor permanente lekdetectie.
Als in deze bijlage wordt verwezen naar een deskundige, wordt hier specifiek bedoeld een bevoegde deskundige of een milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen, erkend in de toepasselijke (deel)domeinen.
De bouw en de controle op de bouw of prototypekeuring van alle lekdetectiesystemen voor opslag van brandbare vloeistoffen en gevaarlijke vloeistoffen moeten gebeuren overeenkomstig de geldende Belgische of Europese normen of een andere code van goede praktijk, aanvaard door een deskundige.
Voor de codes van goede praktijk die van toepassing zijn, wordt verwezen naar punt 1 van bijlage 5.17.2 en de daar aangegeven te gebruiken volgorde.
Het verkrijgen van een prototypekeuring ontslaat de constructeur niet van andere wettelijke verplichtingen.
Gezien het brand- en ontploffingsgevaar moet het lekdetectiesysteem voldoen aan de bepalingen van het Algemeen Reglement op de Elektrische Installaties (AREI).
Naast het bestendige toezicht door de exploitanten of hun aangestelden maakt het onderzoek van de goede werking van het lekdetectiesysteem deel uit van het verplichte periodieke onderzoek door de controlerende deskundigen. Bij het onderzoek kunnen ze steunen op de verder toegelichte richtlijnen voor de verschillende systemen.
Het is de taak van de constructeur en de installateur om de dikwijls moeilijk bereikbare systemen zo te ontwerpen en te bouwen dat het initiële en periodieke onderzoek op een snelle, betrouwbare en veilige manier kan verlopen zonder dat de functionaliteit ervan geschaad wordt.
Lekdetectiesystemen geven geen informatie over de staat van onderhoud van de houder of van de leidingen en sluiten de vereiste aanwezigheid van andere beveiligingen zoals de overvulbeveiliging, de kathodische bescherming, de niveaumetingen alsook een goed onderhoud niet uit.
Een lekdetectiesysteem op basis van een vloeistof, een fluïdum, in de dubbele wand van de houder is alleen toegelaten onder de volgende voorwaarden:
1° het fluïdum, waarvan de aard afhangt van het lekdetectiesysteem, mag het staal niet aantasten en mag niet stollen, zelfs niet bij de laagst mogelijke voorziene wintertemperatuur, rekening houdend met de eventuele ingraafdiepte en de plaats van het reservoir en het detectiesysteem;
2° het fluïdum is een vloeistof die door titel II van het VLAREM als niet gevaarlijk wordt beschouwd en die bodem en grondwater niet verontreinigt;
3° het fluïdum mag niet reageren met de opgeslagen vloeistof.
Bij opstelling van een houder in een zone waar geen elektriciteitsvoorziening voorhanden is, kan gebruikgemaakt worden van een lekdetectiesysteem met batterijen. In een dergelijk geval zal het lekdetectiesysteem uitgerust moeten zijn met een auditief alarm als de batterijen niet meer voldoende spanning aanleveren (low battery).
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-a75eb364186f783cfa3ba105 (context by lk-6cdacea7-f4b5-4295-a551-03a72101e339, lk-e0d5a197-ac7d-4e7d-8423-5c3706e453b5)

```text
ART 71. (vanaf 2024-12-31)
In artikel 90 van het besluit van de Vlaamse Regering van 24 juni 2022 tot wijziging van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu, het besluit van de Vlaamse Regering van 19 juli 2013 tot regeling van de informatie-, preventie-, inperkings- en herstelplicht inzake milieuschade, het verzoek om maatregelen en de beroepsprocedure, het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, het besluit van de Vlaamse Regering van 3 mei 2019 tot wijziging van diverse besluiten inzake leefmilieu en landbouw wordt het jaartal “2025” vervangen door het jaartal “2027”.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-9277940993c007a797e02c9a (cited by lk-6cdacea7-f4b5-4295-a551-03a72101e339, lk-e0d5a197-ac7d-4e7d-8423-5c3706e453b5)

```text
ART 72. (vanaf 2025-01-01)
Dit besluit treedt in werking op 1 januari 2025, met uitzondering van artikel 71, dat in werking treedt op 31 december 2024.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-9c6e9421f3b3d5a7d74a6f7e (context by lk-6cdacea7-f4b5-4295-a551-03a72101e339, lk-e0d5a197-ac7d-4e7d-8423-5c3706e453b5)

```text
ART 73. (vanaf 2025-01-01)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
BIJLAGE 1 (vanaf 2025-01-01)
Vervanging van bijlage 5.17.2 bij het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne
Bijlage 5.17.2. Bouw en controle van vaste houders
1. Algemeen
Als in deze bijlage wordt verwezen naar een deskundige, wordt hier specifiek bedoeld een bevoegde deskundige of een milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen die erkend is in de toepasselijke (deel)domeinen.
De controle op de bouw van in serie gebouwde houders mag beperkt worden tot één prototype per model.
Afzonderlijk gebouwde houders worden individueel gecontroleerd op de bouw. Dit betreft een ‘stukkeuring’.
De bouw en de controle op de bouw of prototypekeuring van alle vaste houders voor opslag van brandbare vloeistoffen en gevaarlijke vloeistoffen moeten gebeuren overeenkomstig de geldende Belgische of Europese normen of een andere code van goede praktijk, aanvaard door een deskundige.
De volgende bepalingen worden in elk geval beschouwd als code van goede praktijk in deze bijlage:
1° de toepasselijke bepalingen in de Belgische wetten, decreten en besluiten;
2° de geharmoniseerde Europese normen, uitgegeven door het CEN op verzoek van de Europese Commissie, die in België in NBN-normen omgezet zijn;
3° de Europese normen, uitgegeven door het CEN, die in België in NBN-normen omgezet zijn;
4° de door de ISO uitgegeven standaarden;
5° de Belgische normen, uitgegeven door het NBN;
6° de (technische) richtlijnen, uitgegeven door de Vlaamse Instelling voor Technologische Onderzoek (VITO);
7° de internationale codes van goede praktijk van Europese lidstaten (onder meer DIN en NF);
8° de internationale codes van goede praktijk van niet-Europese lidstaten (API, ASME);
9° de technische voorschriften, uitgegeven in het kader van productcertificatie (onder meer Benor, KIWA, DIBt);
```

### flemish-heritage-government-decree-2014 p-88dd710a28962393d0a5e720 (context by lk-807c8edb-c78c-4986-8277-95ddc27f9184)

```text
De leidend ambtenaar van het agentschap bevestigt het bedrag van de erfgoedpremie of past het aan als het bedrag van de offerte op basis waarvan de werkzaamheden worden gegund, lager is dan de goedgekeurde kostenraming. Het bedrag van de erfgoedpremie wordt in dat geval herberekend op basis van de geselecteerde offerten.
```

### flemish-heritage-government-decree-2014 p-0271f1cea554d337fc53ddc4 (cited by lk-807c8edb-c78c-4986-8277-95ddc27f9184)

```text
De premienemer kan bij de start van de werken of diensten een voorschot van 50 % van de toegekende erfgoedpremie vragen. Hij dient daarvoor schriftelijk of via het daarvoor voorziene digitale platform een aanvraag in bij het agentschap. Die aanvraag bevat, als dat van toepassing is:
1° de bestelling van de werken of diensten;
2° een afschrift van het aanvangsbevel;
3° het borgstellingbewijs;
4° het rekeningnummer waarop de premie moet worden gestort;
5° de data van de werfvergaderingen.
```

### flemish-heritage-government-decree-2014 p-bdf9a33f4a7128579a1a079a (context by lk-807c8edb-c78c-4986-8277-95ddc27f9184)

```text
Het in totaal uit te keren bedrag van een erfgoedpremie ligt niet hoger dan het definitieve premiebedrag dat aan de premienemer is meegedeeld in de toekenning of het besluit van de leidend ambtenaar van het agentschap, als het bedrag van de erfgoedpremie met toepassing van artikel 11.2.35 is verlaagd.
Bij de afrekening van een toegekende erfgoedpremie neemt de premienemer bijgevolg de aanvullende kosten voor de meer- en bijwerken voor zijn rekening voor als het bedrag van de eindafrekening hoger is dan het definitieve premiebedrag dat aan de premienemer is meegedeeld.
```

### flemish-heritage-permits-premiums-amendment-2020-12-11 p-27c3606f340b977062e54217 (context by lk-807c8edb-c78c-4986-8277-95ddc27f9184)

```text
Artikel 44. ( 15/12/2020 - ... )
In hoofdstuk 11, afdeling 2 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 16 oktober 2020, wordt het opschrift van onderafdeling 11 vervangen door wat volgt:
"Onderafdeling 11. Uitbetaling van de erfgoedpremie via oproep".
```

### flemish-heritage-permits-premiums-amendment-2020-12-11 p-d0d92b90bd3444a67dc3bc86 (cited by lk-807c8edb-c78c-4986-8277-95ddc27f9184)

```text
Artikel 45. ( 15/12/2020 - ... )
In artikel 11.2.36 van hetzelfde besluit worden de volgende wijzigingen aangebracht:
1° de zinssnede "een schriftelijke aanvraag" wordt vervangen door de zinssnede "schriftelijk of via het daarvoor voorziene digitale platform een aanvraag";
2° de zinsnede "beheersmaatregelen, werkzaamheden of diensten" wordt telkens vervangen door de woorden "werken of diensten".
```

### flemish-heritage-permits-premiums-amendment-2020-12-11 p-41d37aa79b1b38b8c898382e (context by lk-807c8edb-c78c-4986-8277-95ddc27f9184)

```text
Artikel 46. ( 15/12/2020 - ... )
In artikel 11.2.37 van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 14 december 2018, worden de volgende wijzigingen aangebracht:
1° de zinsnede "beheersmaatregelen, werkzaamheden of diensten" wordt telkens vervangen door de woorden "werken of diensten".
2° in het eerste lid worden de woorden "op schriftelijk verzoek van de premienemer" vervangen door de woorden "nadat de premienemer daar schriftelijk of via het daarvoor voorziene digitale platform toe verzoekt";
3° in het eerste lid, 1°, g) wordt de zinssnede "artikel 4.2.7" vervangen door de zinssnede "artikel 4.2.9";
4° in het eerste lid, 4° wordt het woord "aangevraagd" vervangen door het woord "toegekend";
5° het tweede lid wordt vervangen door wat volgt:
"In de oproep kan de minister de nadere regels voor de inhoud van de in te dienen documenten bepalen.".
```

### flemish-heritage-permits-premiums-amendment-2020-12-11 p-45620aea6c9e4784f608cb2c (context by lk-807c8edb-c78c-4986-8277-95ddc27f9184)

```text
Hoofdstuk 2. Slotbepalingen (... - ...)
```

### flemish-heritage-permits-premiums-amendment-2020-12-11 p-f3f971fba217c0b2db4104ca (cited by lk-807c8edb-c78c-4986-8277-95ddc27f9184)

```text
Artikel 73. ( 15/12/2020 - ... )
Ontvankelijke premieaanvragen, ingediend vóór de datum van inwerkingtreding van dit besluit, worden behandeld conform de regels die golden voorafgaand aan die datum.
```

### flemish-heritage-permits-premiums-amendment-2020-12-11 p-c9447da96a385cf6d9cb42f6 (context by lk-807c8edb-c78c-4986-8277-95ddc27f9184)

```text
Artikel 74. ( 15/12/2020 - ... )
Vanaf 10 december 2020 kunnen geen aanvragen voor erfgoedpremies volgens de bijzondere procedure worden ingediend.
```

### flemish-heritage-permits-premiums-amendment-2020-12-11 p-0803f2502c0a2722d2e7e2cc (context by lk-807c8edb-c78c-4986-8277-95ddc27f9184)

```text
Artikel 75. ( 15/12/2020 - ... )
Voor de berekening van het totaalbedrag van maximaal 500.000 euro over een periode van vijf opeenvolgende jaren zoals vermeld in artikel 11.2.14, eerste en tweede lid van het Onroerenderfgoedbesluit van 16 mei 2014 worden enkel aanvragen voor premies volgens de standaardprocedure vanaf de inwerkingtreding van dit besluit in rekening gebracht.
```

### flemish-heritage-permits-premiums-amendment-2020-12-11 p-bcaa6be0288119ae01709398 (cited by lk-807c8edb-c78c-4986-8277-95ddc27f9184)

```text
Artikel 76. ( 15/12/2020 - ... )
Dit besluit treedt in werking op de dag van de bekendmaking ervan in het Belgisch Staatsblad.
```

### flemish-heritage-permits-premiums-amendment-2020-12-11 p-230c05153d14bf927fd196b2 (context by lk-807c8edb-c78c-4986-8277-95ddc27f9184)

```text
Artikel 77. ( 15/12/2020 - ... )
De Vlaamse minister, bevoegd voor het onroerend erfgoed, is belast met de uitvoering van dit besluit.
Vlaamse Codex, officiële website van de Vlaamse Overheid - https://codex.vlaanderen.be
Geconsolideerde versie die geldt op 24/12/2026
```

### flemish-vlarem-ii-1995 p-2adbd23d3881a754c05b052d (context by lk-bf16207c-ecb7-474a-a97b-111ca3df459a)

```text
1° meer dan 10 ton in een lokaal | 2 | T
2° meer dan 100 ton in openlucht | 2 | T
Art. Rubriek 46 tot 56.2. (vanaf 2026-11-03 tot 2027-09-25)
46. | Wasserijen Met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | O
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | O
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | B | M2 | O
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | B | M2 | O
47. | ...
...
48. | Zeehavengebieden en havens
48.1. | Doorvoeropslagplaatsen in zeehavengebieden, met uitsluiting van de doorvoeropslagplaatsen op de voorkaaien die uitsluitend worden benut voor kortstondige opslag in afwachting van de verscheping of van de uiteindelijke bestemming na lossing:
48.1.1. | IMDG (International Maritime Dangerous Goods Code)-goederen
1° | opslagplaatsen voor IMDG-goederen, waarbij gevaarlijke producten:
a) | in hoeveelheden gelijk aan of groter dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 2, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: lagedrempelinrichting | 2 | | | | A
b) | in hoeveelheden gelijk aan of groter dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 3, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: hogedrempelinrichting | 1 | | A | M2 | A
2° | overige opslagplaatsen voor IMDG-goederen | 2 | | | | A
48.1.2. | opslagplaatsen voor andere goederen dan IMDG-goederen | 3
```

### flemish-vlarem-ii-1995 p-0c16efa622a21cc35d4efaa5 (cited by lk-bf16207c-ecb7-474a-a97b-111ca3df459a)

```text
48.2. | ...
48.3. | ...
49. | Verzorgingsinstellingen
49.1. | poliklinieken en woonzorgcentra die erkend zijn door de Vlaamse Gemeenschap conform artikel 38 van het Woonzorgdecreet van 15 februari 2019 | 3
49.2. | ziekenhuizen, erkend door de Vlaamse Gemeenschap met toepassing van het koninklijk besluit van 10 juli 2008 houdende coördinatie van de wet betreffende de ziekenhuizen en andere verzorgingsinrichtingen | 2 | G
49.3. | […] | 2 | G
50. | Zout (strooizout) opslagplaatsen van strooizout, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, van meer dan 20 ton | 2 | | | | A
51. | INGEPERKT GEBRUIK VAN GENETISCH GEMODIFICEERDE OF PATHOGENE ORGANISMEN In deze rubriek wordt verstaan onder risiconiveau het risiconiveau dat resulteert uit de analyse van de risico’s van het gebruik van genetisch gemodificeerde organismen of pathogene organismen op de gezondheid van de mens en op het leefmilieu, volgens de voorschriften van afdeling 5.51.3 van dit besluit.
51.1. | genetisch gemodificeerde organismen (ggo’s): inrichtingen voor activiteiten, waarbij organismen genetisch worden gemodificeerd, of waar dergelijke genetisch gemodificeerde organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt
Uitzondering: Deze rubriek is niet van toepassing op inrichtingen: - waar micro-organismen ontstaan door de aanwending van technieken of methoden van genetische modificatie, die opgesomd staan in bijlage 1.5.1.1.B van dit besluit; - waar ingeperkt gebruik plaatsvindt van uitsluitend typen van genetisch gemodificeerde micro-organismen (ggm’s) die op basis van de criteria van bijlage 1.5.1.2.A van dit besluit onschadelijk zijn voor de menselijke gezondheid en het milieu, opgesomd in bijlage 1.5.1.2.B van dit besluit; - waar de opslag, de kweek, het transport, de vernietiging, de verwijdering of het gebruik plaatsvindt van genetisch gemodificeerde organismen die op de markt zijn gebracht overeenkomstig richtlijn 2001/18/EG of krachtens andere communautaire wetgeving die voorziet in een specifieke milieurisicobeoordeling die vergelijkbaar is met die van richtlijn 2001/18/EG, op voorwaarde dat het ingeperkte gebruik in overeenstemming is met de voorwaarden die eventueel aan de toestemming of vergunning tot op de markt brengen zijn verbonden.
1° | inrichtingen voor activiteiten van risiconiveau 1 | 3
2° | inrichtingen voor activiteiten van maximaal risiconiveau 2 | 1 | G | N
3° | inrichtingen voor activiteiten van maximaal risiconiveau 3 | 1 | G | A | M2
4° | inrichtingen voor activiteiten van maximaal risiconiveau 4 | 1 | G | A | M2
51.2. | Pathogene organismen
andere inrichtingen dan de inrichtingen, vermeld in rubriek 51.1, voor activiteiten waarbij doelbewust pathogene organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt :
1° | inrichtingen voor activiteiten van maximaal risiconiveau 2 | 1 | G | N
2° | inrichtingen voor activiteiten van maximaal risiconiveau 3 | 1 | G | A | M2
3° | inrichtingen voor activiteiten van maximaal risiconiveau 4 | 1 | G | A | M2
52. | Indirecte lozingen in grondwater Uitzonderingen: 1° indirecte lozingen in grondwater waarvoor een toelating verleend is of een melding met aktename gedaan is overeenkomstig het besluit van de Vlaamse Regering van 14 juli 2023 houdende reglementering inzake de kwaliteit en de productie, de levering en het gebruik van teruggewonnen water; 2° op voorwaarde dat de wettelijke bepalingen worden toegepast: a) de uitspreiding van meststoffen en pesticiden; b) de injectie van kooldioxidestromen met het oog op opslag in geologische formaties die door hun aard blijvend ongeschikt zijn voor andere doeleinden; c) het terugvoeren van bij de winning van aardwarmte opgepompt water in hetzelfde geothermische reservoir.
```

### flemish-vlarem-ii-1995 p-e81a5ebb6b77c37ef6410193 (context by lk-bf16207c-ecb7-474a-a97b-111ca3df459a)

```text
52.1. | handelingen binnen de waterwingebieden en de beschermingszone type I, II of III
52.1.1. | indirecte lozing in grondwater:
1° | indirecte lozing van huishoudelijk afvalwater in grondwater | 2 | W
2° | indirecte lozing van bedrijfsafvalwater in grondwater | 1 | M,W | A | M2 | O
52.1.2. | binnen de beschermingszones type III: niet elders ingedeelde handelingen die krachtens artikel 3 van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones verboden zijn binnen de beschermingszones type II | 2 | W | | | A
52.2. | handelingen buiten de waterwingebieden en de beschermingszones type I, II of III: Uitzondering: 1° indirecte lozing van huishoudelijk afvalwater in grondwater is niet ingedeeld. 2° indirecte lozing van bedrijfsafvalwater in grondwater | 2 | W | | | O
53. | Winning van grondwater (De hierna vermelde debieten betreffen de totale capaciteit van alle grondwaterwinningen die samen met andere inrichtingen als een geheel moet worden beschouwd overeenkomstig de definitie van milieutechnische eenheid, vermeld in artikel 1.1.2 van van dit besluit.) Uitzondering: De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld: a. een grondwaterwinning waaruit het water uitsluitend met een hand-, voet-, of neuspomp wordt opgepompt b. een grondwaterwinning tot maximaal 150 m³ per jaar, waarvan het water uitsluitend voor huishoudelijke doeleinden wordt gebruikt; c. een bemaling met een netto opgepompt debiet van maximaal 150 m³ per jaar, noodzakelijk om een van de volgende activiteiten uit te voeren: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk maken of houden; 2) onderhoudswerken uitvoeren aan die constructies die op het terrein aanwezig zijn, en voor andere toepassingen dan de toepassingen die ingedeeld zijn in rubriek 53.5, 1°, of 53.5, 2°, van de indelingslijst; d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling. Het nuttige gebruik tot 5000 m³ bemalingswater per jaar is inbegrepen in deze uitzondering.
| De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer
53.1. | aanleg en exploitatie van een grondwaterwinning, met inbegrip van het weer in de ondergrond brengen van grondwater in dezelfde watervoerende laag en het nuttige gebruik tot maximaal 5000 m³ grondwater, voor de uitvoering van:
| 1° proefbemalingen gedurende minder dan één maand; | 3
| 2° proefpompingen voor andere grondwaterwinningen dan bemalingen gedurende minder dan drie maanden. | 3
53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m³ bemalingswater per jaar:
1° | met een netto opgepompt volume per IIOA van maximaal 30.000 m3 | 3
2° | met een netto opgepompt volume per IIOA van meer dan 30.000 m3 en maximaal 180.000 m³, en
a) | de verlaging van het grondwaterpeil wordt beperkt tot maximaal vier meter onder het maaiveld, en
| 1° het netto opgepompt volume per dag bedraagt maximaal 1000 m³; | 3
| 2° het netto opgepompt volume per dag bedraagt meer dan 1000 m³; | 2 | W, T | N
b) | de verlaging van het grondwaterpeil bedraagt minstens voor een deel van de bemaling meer dan vier meter onder het maaiveld | 2 | W, T | N
| 3° | met een netto opgepompt volume per IIOA van meer dan 180.000 m³ | 1 | W, T | N
53.3. | drainering om het gebruik of de exploitatie van gronden of terreinen mogelijk te maken of te houden, met inbegrip van herinfiltratie en lozing van drainagewater. Als het gedraineerde grondwater niet gravitair wordt afgevoerd, geldt naargelang de toepassing rubriek 53.2, 53.5, 53.8, 53.10 of 53.11, en niet rubriek 53.3.
```

### flemish-dabm-decree-1995 p-726c8a726f96d8ab662d07fe (context by lk-bf16207c-ecb7-474a-a97b-111ca3df459a)

```text
§ 5. Een ingedeelde inrichting of activiteit van de derde klasse bestaat uitsluitend uit inrichtingen of activiteiten van de derde klasse.
```

### flemish-dabm-decree-1995 p-3ba4554a7fab5e107f0d3313 (cited by lk-bf16207c-ecb7-474a-a97b-111ca3df459a)

```text
§ 6. Voor de exploitatie van een ingedeelde inrichting of activiteit van de eerste of de tweede klasse of voor de verandering ervan is een omgevingsvergunning vereist als vermeld in artikel 6, eerste lid, van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
Voor de exploitatie van een ingedeelde inrichting of activiteit van de derde klasse of voor de verandering ervan is een meldingsakte vereist als vermeld in artikel 6, tweede lid, van het voormelde decreet.
```

### flemish-dabm-decree-1995 p-291f56bf02cf85c506305669 (context by lk-bf16207c-ecb7-474a-a97b-111ca3df459a)

```text
ART. 5.2.2. (vanaf 2017-02-23)
De Vlaamse overheid houdt een databank bij van de omgevingsvergunningen die toelating verlenen voor de exploitatie van ingedeelde inrichtingen en activiteiten.
De Vlaamse Regering bepaalt de inhoud van die databank, de gegevens die door de gemeenten en de provincies aan de voormelde afdeling worden aangeleverd en de wijze waarop dat gebeurt.
```

### flemish-dabm-decree-1995 p-84e5359dabbc4990780a137a (context by lk-bf16207c-ecb7-474a-a97b-111ca3df459a)

```text
§ 2. In de indelingslijst bepaalt de Vlaamse Regering voor elke inrichting of activiteit of ze van de eerste, tweede of derde klasse is. Van de eerste klasse zijn de inrichtingen of activiteiten met de grootste risico's of hinder. Van de derde klasse zijn de inrichtingen of activiteiten met de minste risico's of hinder.
In de indelingslijst wijst de Vlaamse Regering ook de inrichtingen en activiteiten aan die tijdelijk, mobiel of verplaatsbaar zijn.
```

### flemish-dabm-decree-1995 p-6a099354249c1d25f63e3842 (cited by lk-bf16207c-ecb7-474a-a97b-111ca3df459a)

```text
§ 3. Een ingedeelde inrichting of activiteit is van de eerste klasse als ze bestaat uit minstens één inrichting of activiteit die van de eerste klasse is.
In voorkomend geval omvat een ingedeelde inrichting of activiteit van de eerste klasse ook alle inrichtingen of activiteiten van de tweede en de derde klasse die samen op de locatie worden geëxploiteerd.
```

### flemish-dabm-decree-1995 p-9fc061322dd01a0afa67f13e (cited by lk-bf16207c-ecb7-474a-a97b-111ca3df459a)

```text
§ 4. Een ingedeelde inrichting of activiteit is van de tweede klasse als ze bestaat uit minstens één inrichting of activiteit die van de tweede klasse is, maar geen inrichting of activiteit omvat die van de eerste klasse is.
In voorkomend geval omvat een ingedeelde inrichting of activiteit van de tweede klasse ook alle inrichtingen of activiteiten van de derde klasse die samen op de locatie worden geëxploiteerd.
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

