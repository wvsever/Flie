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
  "seconds": 12.0,
  "detail": "run by the remote factory executor at 3526d2b00a6b17e81e0b5ac2b198c3df0c1aa064"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.9,
  "detail": "run by the remote factory executor at 3526d2b00a6b17e81e0b5ac2b198c3df0c1aa064"
 }
]
```

## lk-1f5ade70-6d9e-46a5-a50e-dd95b3ecf9d5

- inputSha256: `44256fa892e013225e4b29d09c09203c204c3b1fd24fedd05c9528a9e7867fe1`
- dependencyDigests: `{}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-dcd7dad47800ba41b337a4bc (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7cbe20897bfbece1a8e09a80 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4e7edad199579e18abe6860c (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-36cb6dd20526b411b2997663 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-548a34ad5d3120a2ee3a649a (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-cbfc212d3baa59eb8e754aae (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-1698f167eae7aac6f3de50cc (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-5697dd90daa248ab6ef390c9 (context), flemish-enforcement-framework-decree-2023/p-125774abeb7cfdeca1bb28ee (context), flemish-enforcement-framework-decree-2023/p-32192f1329247c675410b099 (cited), flemish-enforcement-framework-decree-2023/p-b0e7f24eaade442c69c988b0 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-719608b09d9c15d0d8e33506 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7a3b7d9c4ceabaf187d71e15 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4c9897f575ba170c8670cff4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1f5ade70-6d9e-46a5-a50e-dd95b3ecf9d5","kind":"definition","title":"Omgevingshandhavingsbesluit arts. 2, 10° and 6: supervisors competent for environmental enforcement include designated staff of the Department of Environment, ANB, OVAM, VEKA, VMM, VLM, Department of Care, AWV, MOW, MDK and De Vlaamse Waterweg; their remit can be limited to spatial planning, environmental management, environmental hygiene or noise rules; municipal, intermunicipal, police, special field warden and provincial supervisors are not competent for class 1 installations except for findings by sensory observation and the related inspection and entry","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7cbe20897bfbece1a8e09a80","versionStart":"2026-07-23","quote":"10° toezichthouder, bevoegd voor omgevingshandhaving: elke toezichthouder als vermeld in artikel 8, §2, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, die bevoegd is voor de handhaving van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 en/of de regelgeving, vermeld in artikel 16.1.1, §1, van het decreet van 5 april 1995, of onderdelen daarvan."},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-548a34ad5d3120a2ee3a649a","versionStart":"2026-04-01","quote":"1° de personeelsleden van het departement;\n2° de personeelsleden van het Agentschap voor Natuur en Bos;\n3° de personeelsleden van de Openbare Vlaamse Afvalstoffenmaatschappij;\n4° de personeelsleden van het Vlaams Energie- en Klimaatagentschap;\n5° de personeelsleden van de Vlaamse Milieumaatschappij;\n6° de personeelsleden van de Vlaamse Landmaatschappij;\n7° de personeelsleden van het Departement Zorg;\n8° de personeelsleden van het Agentschap Wegen en Verkeer;\n9° de personeelsleden van het Departement Mobiliteit en Openbare Werken;\n10° de personeelsleden van het Agentschap voor Maritieme Dienstverlening en Kust;\n11° de personeelsleden van het agentschap De Vlaamse Waterweg nv."},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-cbfc212d3baa59eb8e754aae","versionStart":"2026-04-01","quote":"a) de handhaving van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009;\nb) de handhaving van de milieubeheerregelgeving;\nc) de handhaving van de milieuhygiëneregelgeving;\nd) de handhaving van milieuvoorschriften voor geluid;"},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-1698f167eae7aac6f3de50cc","versionStart":"2026-04-01","quote":"De toezichthouders, vermeld in artikel 8, §2, eerste lid, 3°, 4°, 5°, 7° en 8°, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, zijn niet bevoegd voor het toezicht en de opsporing betreffende milieuvoorschriften voor inrichtingen die conform de indelingslijst zijn ingedeeld als inrichtingen van klasse 1."},{"id":"e5","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-1698f167eae7aac6f3de50cc","versionStart":"2026-04-01","quote":"In afwijking van het eerste lid kunnen de toezichthouders, bevoegd voor omgevingshandhaving, vermeld in het eerste lid, ook voor inrichtingen van klasse 1 vaststellingen verrichten op basis van zintuiglijke waarneming en kunnen ze zaken onderzoeken conform artikel 15 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 met inbegrip van het betredingsrecht, vermeld in artikel 18 van het voormelde decreet, dat voor die vaststellingen en onderzoeken nodig is."},{"id":"e6","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-32192f1329247c675410b099","quote":"de gemeentelijke personeelsleden die het college van burgemeester en schepenen daarvoor aanwijst, zelfs al zijn ze personeelslid van een andere gemeente;"},{"id":"e7","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-32192f1329247c675410b099","quote":"de personeelsleden van een intergemeentelijk samenwerkingsverband, die het intergemeentelijk samenwerkingsverband daarvoor aanwijst;"},{"id":"e8","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-32192f1329247c675410b099","quote":"de personeelsleden van de provincie, die de deputatie daarvoor aanwijst."},{"id":"e9","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad."}],"actor":{"text":"Supervisors competent for environmental enforcement (toezichthouders, bevoegd voor omgevingshandhaving): Flemish staff designated by the head of their entity, and supervisors appointed by municipalities, intermunicipal bodies, police services, provinces and special field wardens under art. 8, § 2 of the Kaderdecreet.","evidenceIds":["e1","e2","e6","e7","e8"]},"action":{"text":"Supervise and investigate compliance with the Flemish Spatial Planning Code and the environmental regulation of art. 16.1.1, § 1 DABM, within the remit of their appointment, which the head of the entity may limit to one or more packages (spatial planning, environmental management, environmental hygiene, noise).","evidenceIds":["e1","e3"]},"exceptions":[{"text":"Municipal (3°), intermunicipal (4°), police (5°), special field warden (7°) and provincial (8°) supervisors are not competent for environmental rules on class 1 installations; they may still make findings by sensory observation there and inspect and enter as needed for those findings.","evidenceIds":["e4","e5","e6","e7","e8"]}],"timing":[{"text":"Arts. 6 and 2 (version from 23 July 2026 for art. 2) apply; the decree applies from 1 April 2026.","evidenceIds":["e9"]}],"limitations":["Art. 8, § 2, first paragraph, 3°, 4°, 5°, 7° and 8° of the Kaderdecreet are municipal staff, intermunicipal staff, police services, special field wardens and provincial staff (Justel copy of the Kaderdecreet, art. 8). Who in a given municipality is actually appointed, and for which regulations, depends on local appointment decisions not in the repository.","For a construction company this means that for a class 2 or class 3 installation, a non-classified activity or site nuisance, a municipal or police supervisor may act; for a class 1 installation (for example a large crushing yard or a large groundwater extraction), regional supervisors (Department of Environment, OVAM, VMM and others) act, but local officers may still record what they see, hear or smell. The decree does not itself assign matters such as soil, waste or groundwater to a specific agency; that follows from the appointment decisions.","Art. 7 (designation as judicial police officer) and art. 8 (training) were read and not restated.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). The archived text holds several versions of the annexes side by side (unheaded, '(vanaf )', '(vanaf 2026-04-01)', '(vanaf 2026-07-23)', '(vanaf 2026-11-03)', '(vanaf 2026-12-11)'); this proposition cites articles of the decree itself, which have one version each in the archive. The authentic Gazette text, corrections and amendments after the archive date were not verified.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-27ec93fb-9008-4aeb-9b90-730c892299f0

- inputSha256: `2a77f5fec1b5fa709fb6c2716342d713a3943a7a9af31c1623a59c819e841341`
- dependencyDigests: `{}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-12b99dd91338f2149f5856d2 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-860fb2936e9bbed7f7bc840b (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-f887a08741e058994cab5f96 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-f3ca0b3d3928636b26013834 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-e86f178ea7b566d09b5798c5 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-00fcf01b4f8050d660534cf6 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-54e23e96ac45b8b2f670fc55 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-cac19e0f9dde2d1f02fc4dbe (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-c958bd1e1682107331b47aa3 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-de6241b9042ddc585700e848 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-e97b177bb27d1bfd3d492c44 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-1d3d0b442baafc410ee58c78 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-ec957f8218bf12426b6c4866 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-d4a397bd758eb19e2824ab09 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-27ec93fb-9008-4aeb-9b90-730c892299f0","kind":"obligation","title":"Omgevingshandhavingsbesluit art. 9 § 2 and annex 2, arts. 5-7, 18 and 19: technical controls of noise, vibration and light nuisance consist of measuring the sound level, vibrations and light intensity; supervisors decide when and under which operating conditions measurements take place, may use measuring equipment imposed on the operator and have it calibrated at the operator's cost after inviting the operator, and send a copy of the measurement report within five working days; reference methods follow a fixed hierarchy (law, NBN, CEN, ISO, VITO)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-860fb2936e9bbed7f7bc840b","versionStart":"2026-04-01","quote":"De technische controles op de geluidshinder bestaan in de meting van het geluidsniveau."},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-f887a08741e058994cab5f96","versionStart":"2026-04-01","quote":"De technische controles op de trillingshinder bestaan in de meting van trillingen."},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-f3ca0b3d3928636b26013834","versionStart":"2026-04-01","quote":"De technische controles op de lichthinder bestaan in de meting van de lichtintensiteit."},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-54e23e96ac45b8b2f670fc55","versionStart":"2026-04-01","quote":"De toezichthouders bepalen ook het tijdstip waarop en de bedrijfsomstandigheden waaronder de meting of beproeving wordt uitgevoerd."},{"id":"e5","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-cac19e0f9dde2d1f02fc4dbe","versionStart":"2026-04-01","quote":"De metingen of beproevingen ter plaatse kunnen worden uitgevoerd met meetapparatuur die aan de exploitant is opgelegd door de wetgeving of door de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit."},{"id":"e6","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-cac19e0f9dde2d1f02fc4dbe","versionStart":"2026-04-01","quote":"De ijkingskosten zijn voor rekening van de exploitant van de inrichting."},{"id":"e7","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-c958bd1e1682107331b47aa3","versionStart":"2026-04-01","quote":"Vóór de toezichthouder conform paragraaf 2 overgaat tot de ijking van meetapparatuur, nodigt de toezichthouder de exploitant of de vertegenwoordiger van de exploitant ter plaatse uit om die ijking bij te wonen."},{"id":"e8","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-de6241b9042ddc585700e848","versionStart":"2026-04-01","quote":"De toezichthouders die de meting of beproeving hebben uitgevoerd of hebben laten uitvoeren, overhandigen of sturen, binnen vijf werkdagen die volgen op de datum van de meting of beproeving, een kopie van het verslag naar de persoon tegen wie het resultaat van de meting of beproeving kan worden ingeroepen of aan een vertegenwoordiger van die persoon."},{"id":"e9","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-ec957f8218bf12426b6c4866","versionStart":"2026-04-01","quote":"a) de methoden, vermeld in de toepasselijke bepalingen in de wetten, decreten en besluiten die van toepassing zijn in het Vlaamse Gewest;\nb) de methoden, vermeld in Belgische normen die worden uitgegeven door het NBN;\nc) de methoden, vermeld in normen die worden uitgegeven door het Comité Européen de Normalisation (CEN);\nd) de methoden, vermeld in normen die worden uitgegeven door de International Organization for Standardization (ISO);\ne) de methoden die worden uitgegeven door de Vlaamse Instelling voor Technologisch Onderzoek (VITO);"},{"id":"e10","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-ec957f8218bf12426b6c4866","versionStart":"2026-04-01","quote":"In afwijking van het tweede lid kan de toezichthouder op gemotiveerde wijze beslissen dat een bepaalde referentiemeetmethode kan gebruikt worden, ook al wordt daardoor afgeweken van de hiërarchie geregeld in de punten b tot en met e van het tweede lid."},{"id":"e11","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-de6241b9042ddc585700e848","versionStart":"2026-04-01","quote":"ART 19. (vanaf 2026-04-01)"}],"actor":{"text":"Supervisors competent for environmental enforcement carrying out measurements, and the operator of a classified installation or activity.","evidenceIds":["e4","e5"]},"action":{"text":"Supervisors measure sound level, vibrations or light intensity at times and operating conditions they choose, may use the operator's legally imposed measuring equipment and have it calibrated by a recognised laboratory or expert at the operator's cost, and send the measurement report to the person concerned.","evidenceIds":["e1","e2","e3","e4","e5","e6","e8"]},"conditions":[{"text":"Before calibrating the operator's equipment the supervisor invites the operator or a representative to attend on site.","evidenceIds":["e7"]},{"text":"Reference methods apply in the order: legal texts, NBN, CEN, ISO, VITO; the supervisor may depart from the order b-e by a reasoned decision.","evidenceIds":["e9","e10"]}],"timing":[{"text":"Copy of the measurement report within five working days after the measurement.","evidenceIds":["e8"]},{"text":"Annex 2 version from 1 April 2026.","evidenceIds":["e11"]}],"quantities":[{"text":"Five working days.","evidenceIds":["e8"]}],"limitations":["Noise, vibration and light nuisance from construction sites is often a municipal matter (noise act and light nuisance in annex 3; see lk-a2bb7b4e). The applicable limit values (VLAREM II, municipal police regulations) were not researched here.","The decree does not give the operator a right to a counter-measurement comparable to the counter-sample; whether one exists elsewhere was not checked.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). The archived text holds several versions of the annexes side by side (unheaded, '(vanaf )', '(vanaf 2026-04-01)', '(vanaf 2026-07-23)', '(vanaf 2026-11-03)', '(vanaf 2026-12-11)'); this proposition cites annex 2 in the version headed '(vanaf 2026-04-01)' (annex 2, art. 10 only appears headed '(vanaf )'); an unheaded copy of the same annex text also appears earlier in the archive. The authentic Gazette text, corrections and amendments after the archive date were not verified.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-32b7c52c-c59e-4f59-8800-471756cac39b

- inputSha256: `9503f43cd9dbcc9b756cb0e0cfd1ed4678fab545b9bb63399959918a573fb14e`
- dependencyDigests: `{}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-a2544eca13cd09b72fab724f (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-3f4ff264ea5735b07ab2361b (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-5997df877459836bd079ce46 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-34fc72a794ef32b0eb20e226 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7f3ee4ef34cf42ca67fcc971 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4cb2de3a3e14936a67e2471e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-32b7c52c-c59e-4f59-8800-471756cac39b","kind":"obligation","title":"Omgevingshandhavingsbesluit annex 1, art. 24 (VLAREMA, version from 23 July 2026): it is an administrative infringement for a producer of business waste (among other actors) not to supply waste and material data on simple request of OVAM (VLAREMA art. 7.1.3), for a selected waste producer not to report the waste produced in the previous calendar year (art. 7.3.1.2 § 1), and for a registered collector or waste transporter not to report changes in its registered data electronically to OVAM (arts. 6.1.2.4 and 6.1.3.4)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-3f4ff264ea5735b07ab2361b","versionStart":"2026-07-23","quote":"7.1.3, eerste lid | Tenzij het anders bepaald is in dit hoofdstuk, zijn de volgende actoren ertoe gehouden afvalstoffen- en materiaalgegevens te verschaffen op eenvoudig verzoek van de OVAM: 1° de inzamelaar, afvalstoffenhandelaar of -makelaar; 2° de inrichtingen voor het verwerken van afvalstoffen; 3° de afvalstoffenproducenten van bedrijfsafvalstoffen;"},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-3f4ff264ea5735b07ab2361b","versionStart":"2026-07-23","quote":"7.3.1.2, § 1 | De afvalstoffenproducenten die zijn opgenomen in de selectie, vermeld in artikel 7.3.1.1, eerste lid, brengen verslag uit over de afvalstoffen die in het vorige kalenderjaar geproduceerd zijn."},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-3f4ff264ea5735b07ab2361b","versionStart":"2026-07-23","quote":"6.1.2.4, eerste lid, eerste zin | Elke wijziging in de geregistreerde gegevens wordt elektronisch aan de OVAM meegedeeld."},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-3f4ff264ea5735b07ab2361b","versionStart":"2026-07-23","quote":"6.1.3.4, eerste lid, eerste zin | Elke wijziging in de geregistreerde gegevens wordt elektronisch aan de OVAM meegedeeld."},{"id":"e5","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7f3ee4ef34cf42ca67fcc971","versionStart":"2026-07-23","quote":"ART 24. (vanaf 2026-07-23)"}],"actor":{"text":"Producers of business waste, collectors, dealers and brokers, waste-treatment installations and registered actors under VLAREMA chapter 6.1.","evidenceIds":["e1","e3","e4"]},"action":{"text":"Not supplying waste and material data on OVAM's simple request, not reporting the previous year's waste when selected by OVAM, and not reporting changes in registered data electronically are listed as infringements.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The annual report applies only to waste producers included in OVAM's selection under VLAREMA art. 7.3.1.1.","evidenceIds":["e2"]}],"timing":[{"text":"Annex version from 23 July 2026.","evidenceIds":["e5"]}],"limitations":["Annex 1 lists provisions whose breach 'wordt beschouwd als een inbreuk' (an administrative infringement under art. 16.6.6 DABM, fined EUR 50 to 400,000 according to art. 16.6.6, § 2 DABM). The annex sets no fine amount, category or tariff per breach. A provision that is not on the list is not thereby lawful or unpunished: other breaches of environmental rules can be offences (misdrijven) under title XVI DABM, which were not researched here.","Which registrations VLAREMA arts. 6.1.2 and 6.1.3 cover (collectors, dealers, brokers; transporters of waste) was inferred from the VLAREMA structure and not re-read; whether a construction company carrying its own waste must register was not checked.","The VLAREMA duties a construction company meets most often, such as the waste register of the producer, selective sorting of construction and demolition waste and the demolition follow-up plan, do not appear on the annex 1, art. 24 list as archived; their sanction route (offence under title XVI DABM or otherwise) was not researched and must not be inferred from their absence here.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). The archived text holds several versions of the annexes side by side (unheaded, '(vanaf )', '(vanaf 2026-04-01)', '(vanaf 2026-07-23)', '(vanaf 2026-11-03)', '(vanaf 2026-12-11)'); this proposition cites annex 1, art. 24, in the version headed '(vanaf 2026-07-23)', which the archived table of contents shows as current. The authentic Gazette text, corrections and amendments after the archive date were not verified.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-534f0f60-a344-4248-a1ce-965bc1ec622c

- inputSha256: `83806f2fe4a19d531e16f7ce1e4537afc86b2d44443508bfd0a9983e2a7da42a`
- dependencyDigests: `{}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-f2f2fadb1de3aecef10809ab (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-1d3d0b442baafc410ee58c78 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-ec957f8218bf12426b6c4866 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-29398ddc35b09f421c661403 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-a48d70146be15a7b570940cb (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-1ee0f4fce9fa07dc93b99da2 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4958d3832f98aa5d189be2b3 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-a76738b88a463dcc94c341c4 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-988e756e91fd3d5334b9e807 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-da218276a3656faac08695c6 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-ea13ec8377b75eb48ea50225 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-e9e886c55c7b24a4d99201ae (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-dfd63570157a069ab8ac1de5 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-9f1096434b59c22782126fd0 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-7bb821597235b53bf7a8604f (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-93531ce05d954ecdca8e11c7 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-00fcf01b4f8050d660534cf6 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-8191ef72595ea39e7ffee5e3 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-43804843b9d2660f1d93e816 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-12b99dd91338f2149f5856d2 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-860fb2936e9bbed7f7bc840b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-534f0f60-a344-4248-a1ce-965bc1ec622c","kind":"obligation","title":"Omgevingshandhavingsbesluit art. 9 and annex 2, arts. 10-17: supervisors decide when and under which operating conditions samples are taken, may require the holder's technical means and staff free of charge, take each sample in two identical sealed parts (one for a possible counter-analysis, except air, fertiliser and dead-animal samples), hand the counter-sample on site against receipt to the person against whom the result can be used, the operator or the recognised laboratory (or keep it ten working days), send a copy of the sampling report within five working days; a counter-analysis is at the cost of that person or the operator, by a recognised laboratory","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-1d3d0b442baafc410ee58c78","versionStart":"2026-04-01","quote":"§1. Technische controles, meer bepaald monsternemingen, metingen, proeven, analyses en verificaties als vermeld in artikel 15, §3, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, worden uitgevoerd conform de bepalingen, vermeld in paragraaf 2, en bijlage 2, die bij dit besluit is gevoegd."},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-a48d70146be15a7b570940cb","quote":"De toezichthouders bepalen het tijdstip waarop en de bedrijfsomstandigheden waaronder de monsterneming plaatsvindt."},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-1ee0f4fce9fa07dc93b99da2","versionStart":"2026-04-01","quote":"De toezichthouders kunnen conform artikel 15, §1, derde lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, van de houder van de te bemonsteren stoffen, de nodige technische middelen en personeel kosteloos opvorderen om de monsterneming uit te voeren."},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-a76738b88a463dcc94c341c4","versionStart":"2026-04-01","quote":"Elk monster bestaat uit twee identieke delen. Eén deel is bestemd voor de analyse en één deel is bestemd voor een eventuele tegenanalyse."},{"id":"e5","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-a76738b88a463dcc94c341c4","versionStart":"2026-04-01","quote":"Een monster dat genomen wordt in het kader van de technische controle op de luchtverontreiniging, kan uit maar één deel bestaan dat bestemd is voor de analyse."},{"id":"e6","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-ea13ec8377b75eb48ea50225","versionStart":"2026-04-01","quote":"Elk deel van het monster dat toezichthouders of de opdrachtnemers, vermeld in het eerste lid, niet ter plaatse analyseren, verpakken ze ter plaatse en verzegelen ze met hun zegel of met het zegel van de toezichthouder die de monsterneming heeft laten uitvoeren."},{"id":"e7","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-9f1096434b59c22782126fd0","versionStart":"2026-04-01","quote":"De toezichthouders die het monster hebben genomen of hebben laten nemen, overhandigen of zenden, binnen vijf werkdagen die volgen op de datum van de monsterneming, een kopie van het verslag van monsterneming aan de persoon tegen wie het resultaat van de monsterneming kan worden ingeroepen, of aan een vertegenwoordiger van die persoon."},{"id":"e8","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7bb821597235b53bf7a8604f","versionStart":"2026-04-01","quote":"De toezichthouders overhandigen het deel van het monster dat bestemd is voor de eventuele tegenanalyse, ter plaatse en tegen ontvangstbewijs aan de persoon tegen wie het resultaat van de monsterneming kan worden ingeroepen, aan de exploitant of aan een vertegenwoordiger van de exploitant, of aan het erkende laboratorium waarbij de geregistreerde monsternemer werkzaam is."},{"id":"e9","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7bb821597235b53bf7a8604f","versionStart":"2026-04-01","quote":"wordt het gedurende tien werkdagen voor hen ter beschikking gehouden."},{"id":"e10","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-93531ce05d954ecdca8e11c7","versionStart":"2026-04-01","quote":"Een eventuele tegenanalyse wordt uitgevoerd op kosten van de persoon tegen wie het resultaat van de monsterneming kan worden ingeroepen, of op kosten van de exploitant, door een daartoe erkend laboratorium."},{"id":"e11","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-43804843b9d2660f1d93e816","versionStart":"2026-04-01","quote":"De technische controles op bodem- of grondwaterverontreiniging kunnen uit al de volgende elementen bestaan:"},{"id":"e12","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-12b99dd91338f2149f5856d2","versionStart":"2026-04-01","quote":"a) een monster van de afvalstof of van het medium waarin een afvalstof vermoed wordt;"},{"id":"e13","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-1ee0f4fce9fa07dc93b99da2","versionStart":"2026-04-01","quote":"ART 11. (vanaf 2026-04-01)"}],"actor":{"text":"Supervisors competent for environmental enforcement taking samples, and the holder of the sampled substances, the operator, or the person against whom the sampling result can be used.","evidenceIds":["e2","e3","e7"]},"action":{"text":"The holder must provide the technical means and staff for sampling free of charge on request; the supervisor takes the sample in two identical sealed parts, gives one part for counter-analysis on site against receipt and sends the sampling report; the person concerned may have a counter-analysis done by a recognised laboratory at its own cost.","evidenceIds":["e3","e4","e6","e7","e8","e10"]},"conditions":[{"text":"Technical controls follow art. 9 § 2 (reference methods) and annex 2; controls can cover wastewater, air, soil or groundwater (samples of groundwater, soil or polluting substances), waste and materials (including the medium in which waste is suspected), noise, vibration and light.","evidenceIds":["e1","e11","e12"]}],"exceptions":[{"text":"A sample for air-pollution control (and for fertilisers or a dead animal) may consist of a single part for analysis only, so no counter-sample.","evidenceIds":["e5"]}],"timing":[{"text":"Copy of the sampling report within five working days after sampling; if the counter-sample cannot be accepted on site it is held available for ten working days from the day after sampling.","evidenceIds":["e7","e9"]},{"text":"Annex 2 version from 1 April 2026.","evidenceIds":["e13"]}],"quantities":[{"text":"Five working days; ten working days.","evidenceIds":["e7","e9"]}],"limitations":["Refines the Kaderdecreet power to require technical means and staff (lk-135869ca). The decree does not say what happens if the counter-analysis contradicts the analysis.","For Flie, a site log could record the receipt of a counter-sample and the date the sampling report arrived (five working days), as company-entered facts; Flie should not assess whether sampling was lawful.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). The archived text holds several versions of the annexes side by side (unheaded, '(vanaf )', '(vanaf 2026-04-01)', '(vanaf 2026-07-23)', '(vanaf 2026-11-03)', '(vanaf 2026-12-11)'); this proposition cites annex 2 in the version headed '(vanaf 2026-04-01)' (annex 2, art. 10 only appears headed '(vanaf )'); an unheaded copy of the same annex text also appears earlier in the archive. The authentic Gazette text, corrections and amendments after the archive date were not verified.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-58110c8a-7e2a-4691-9e5c-4619a233c91c

- inputSha256: `1eb20661831b48aaa32aeaa3f79a99917505b2556b50065c95edeb61d4ebefb0`
- dependencyDigests: `{}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-391f553c98ca2eb8f841d157 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-c761ede7bd4616f2e73087bc (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-11ce53f04c9226d4540ca20d (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-819b763c1ff82934c55f0c70 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-14e01bf6b56e7d02f3cf6193 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-c5086fa5552281050bb9fa48 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-9d98b1883b38203f0524dcd2 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-9d6bac7e968f55fcce40a0da (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-719608b09d9c15d0d8e33506 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7a3b7d9c4ceabaf187d71e15 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4c9897f575ba170c8670cff4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-58110c8a-7e2a-4691-9e5c-4619a233c91c","kind":"deadline","title":"Omgevingshandhavingsbesluit art. 14: the offender may appeal against an administrative restoration decision imposing a public restoration or restricting measure to the Flemish minister for environment within a time bar of twenty days from notification, via the measures register or by secured dispatch; the appeal suspends the decision except restricting measures and administrative coercion outside a restoration order; the minister decides within ninety days (once extendable by sixty), failing which the restoration decision lapses","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-c761ede7bd4616f2e73087bc","versionStart":"2026-04-01","quote":"De overtreder kan tegen een bestuurlijke herstelbeslissing waarin een publieke herstelmaatregel of inperkende maatregel wordt opgelegd, beroep aantekenen bij de Vlaamse minister, bevoegd voor omgeving, conform artikel 98 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023."},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-c761ede7bd4616f2e73087bc","versionStart":"2026-04-01","quote":"Het beroep schorst de bestuurlijke herstelbeslissingen met uitzondering van de daarin opgelegde inperkende maatregelen en met uitzondering van de beslissingen van bestuursdwang buiten de context van een bestuurlijk herstelbevel zoals vermeld in artikel 52, tweede lid van het KVH."},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-c761ede7bd4616f2e73087bc","versionStart":"2026-04-01","quote":"Het beroep, vermeld in het eerste lid, wordt binnen een vervaltermijn van twintig dagen vanaf de kennisgeving van de bestuurlijke herstelbeslissing ingediend via het maatregelenregister of met een beveiligde zending die gericht is aan de Vlaamse minister, bevoegd voor omgeving, op het adres van het departement."},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-c761ede7bd4616f2e73087bc","versionStart":"2026-04-01","quote":"3° het vermeldt het voorwerp van het beroep, met een omschrijving van de ingeroepen argumenten;\n4° het bevat een kopie van de bestreden beslissing."},{"id":"e5","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-14e01bf6b56e7d02f3cf6193","versionStart":"2026-04-01","quote":"Binnen een vervaltermijn van negentig dagen na het instellen van het beroep conform paragraaf 1, tweede lid, neemt de Vlaamse minister, bevoegd voor omgeving, een beslissing over het beroep en in voorkomend geval een nieuwe bestuurlijke herstelbeslissing."},{"id":"e6","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-14e01bf6b56e7d02f3cf6193","versionStart":"2026-04-01","quote":"De Vlaamse minister, bevoegd voor omgeving, kan de beslissingstermijn, vermeld in het eerste lid, eenmalig verlengen met zestig dagen"},{"id":"e7","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-14e01bf6b56e7d02f3cf6193","versionStart":"2026-04-01","quote":"Als de Vlaamse minister, bevoegd voor omgeving, niet tijdig beslist over het beroep of als de kennisgeving van een termijnverlenging niet tijdig wordt gedaan, vervalt de herstelbeslissing."},{"id":"e8","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-11ce53f04c9226d4540ca20d","versionStart":"2026-04-01","quote":"2° als het beroep ontvankelijk wordt bevonden, brengt het departement de beroepsindiener, de herstelinstantie die de bestuurlijke herstelbeslissing heeft genomen daarvan gelijktijdig met een beveiligde zending op de hoogte binnen veertien dagen nadat het beroep is ontvangen."},{"id":"e9","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-c5086fa5552281050bb9fa48","versionStart":"2026-04-01","quote":"De beroepsindiener en de herstelinstantie die de bestuurlijke herstelbeslissing heeft genomen, worden binnen tien dagen na de datum van de beslissing, vermeld in paragraaf 5, eerste, tweede en vierde lid, met een beveiligde zending op de hoogte gebracht van die beslissing."},{"id":"e10","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-c761ede7bd4616f2e73087bc","versionStart":"2026-04-01","quote":"Als de beroepsindiener gehoord wil worden, meldt die dat in het beroepschrift."},{"id":"e11","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad."}],"actor":{"text":"The offender on whom an administrative restoration decision (public restoration measure or restricting measure) was imposed.","evidenceIds":["e1"]},"action":{"text":"May lodge an administrative appeal with the Flemish minister for environment, through the measures register or by secured dispatch to the department, stating the subject, the arguments and (outside the register) a copy of the decision, and asking to be heard if wished.","evidenceIds":["e1","e3","e4","e10"]},"conditions":[{"text":"The department rules on admissibility and notifies within fourteen days; the minister may also decide on penalty payments already forfeited.","evidenceIds":["e8"]}],"exceptions":[{"text":"The appeal does not suspend restricting measures (inperkende maatregelen) or administrative coercion decided outside an administrative restoration order.","evidenceIds":["e2"]}],"timing":[{"text":"Time bar of twenty days from notification of the decision.","evidenceIds":["e3"]},{"text":"Minister's decision within ninety days, extendable once by sixty days; otherwise the restoration decision lapses; parties notified within ten days of the decision.","evidenceIds":["e5","e6","e7","e9"]},{"text":"The decree applies from 1 April 2026.","evidenceIds":["e11"]}],"quantities":[{"text":"Twenty, fourteen, ninety, sixty and ten days.","evidenceIds":["e3","e5","e6","e8","e9"]}],"limitations":["Applies to restoration decisions under environmental rules and the Spatial Planning Code (for the latter the minister asks the non-binding advice of the Flemish restoration council). Art. 14 is based on art. 98 of the Kaderdecreet (administrative appeal to the minister). Kaderdecreet art. 102/2 (saved Justel text, source flemish-enforcement-framework-decree-2023, read 10 December 2026; see lk-9f9d1348) says the person concerned appeals to the Handhavingscollege against the final administrative decision on administrative restoration ('administratieve eindbeslissing over het bestuurlijk herstel') within a time bar of forty-five days from notification; that appeal is not part of this proposition and how it follows on the minister's decision in a given case was not analysed.","Deadlines are in calendar days; for how time limits run under the Kaderdecreet see lk-f3272746.","Flie could show the twenty-day appeal deadline for a recorded restoration decision as a reminder, without claiming that an appeal is admissible or advisable.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). The archived text holds several versions of the annexes side by side (unheaded, '(vanaf )', '(vanaf 2026-04-01)', '(vanaf 2026-07-23)', '(vanaf 2026-11-03)', '(vanaf 2026-12-11)'); this proposition cites articles of the decree itself, which have one version each in the archive. The authentic Gazette text, corrections and amendments after the archive date were not verified.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-73f76e0c-e2f7-4865-bf49-bc99fbbb66fb

- inputSha256: `104ceaf943caf435131a3d3b65bd71b1e487544eb8d5d58937877bbda8e9183e`
- dependencyDigests: `{}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-6e5f7857b0b1c5a93b8674a6 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-1ecc46eabb83423188ee081a (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-1b4639623f3c5c5728cfb6ed (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-ce6793b8698d91cad06208b5 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-391f553c98ca2eb8f841d157 (context), flemish-enforcement-framework-decree-2023/p-6e6d84b6a0d8f39c7d23f1df (context), flemish-enforcement-framework-decree-2023/p-a04b348dab61a45307585196 (cited), flemish-enforcement-framework-decree-2023/p-d08f5c07aaa636206fbd2aa3 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-719608b09d9c15d0d8e33506 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7a3b7d9c4ceabaf187d71e15 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4c9897f575ba170c8670cff4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-73f76e0c-e2f7-4865-bf49-bc99fbbb66fb","kind":"obligation","title":"Omgevingshandhavingsbesluit art. 13: a third party harmed by an environmental or spatial-planning breach (for example a neighbour of a site) files an enforcement request (handhavingsverzoek, art. 96 Kaderdecreet) by secured dispatch with a competent restoration authority for environmental rules, or with the municipal urban-planning inspector or the mayor for the Spatial Planning Code; the request must name and be signed by the requester; the authority decides within sixty days; a request filed with more than one competent authority is inadmissible, and no new request for the same damage can be filed while an earlier one is pending","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-1ecc46eabb83423188ee081a","versionStart":"2026-04-01","quote":"1° als het misdrijf of de inbreuk, vermeld in artikel 96 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, een schending uitmaakt van milieuvoorschriften: bij een bevoegde herstelinstantie als vermeld in artikel 16.1.3, §1, eerste lid, van het decreet van 5 april 1995;\n2° als het misdrijf of de inbreuk, vermeld in artikel 96 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, een schending uitmaakt van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009: bij de bevoegde gemeentelijke stedenbouwkundige inspecteur of de burgemeester of de plaatsvervanger van de burgemeester."},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-1ecc46eabb83423188ee081a","versionStart":"2026-04-01","quote":"Een handhavingsverzoek is onontvankelijk als het wordt ingediend bij meer dan één bevoegde herstelinstantie."},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-1b4639623f3c5c5728cfb6ed","versionStart":"2026-04-01","quote":"1° het bevat de voor- en achternaam en de woonplaats van de verzoeker of de maatschappelijke benaming en de zetel van de verzoeker."},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-1b4639623f3c5c5728cfb6ed","versionStart":"2026-04-01","quote":"Dit gebeurt via een beveiligde zending binnen een termijn van 7 dagen na de kennisgeving van het regularisatieverzoek met beveiligde zending."},{"id":"e5","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-ce6793b8698d91cad06208b5","versionStart":"2026-04-01","quote":"De behandelende overheid, vermeld in paragraaf 1, brengt de verzoeker zo snel mogelijk en in elk geval binnen zestig dagen na de kennisgeving van een handhavingsverzoek met een beveiligde zending op de hoogte van haar beslissing."},{"id":"e6","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-ce6793b8698d91cad06208b5","versionStart":"2026-04-01","quote":"Zolang niet definitief is beslist over een eerder handhavingsverzoek voor dezelfde schade, kan de verzoeker geen nieuw handhavingsverzoek voor dezelfde schade indienen."},{"id":"e7","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-a04b348dab61a45307585196","quote":"Derden die rechtstreeks in hun belangen geschaad worden door een misdrijf, inbreuk of normschending, kunnen de bevoegde herstelinstantie verzoeken om publieke herstel- en beveiligingsmaatregelen te nemen of te doen opleggen."},{"id":"e8","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e9","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-1ecc46eabb83423188ee081a","versionStart":"2026-04-01","quote":"§ 1. Het handhavingsverzoek vermeld in artikel 96 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 wordt in de volgende gevallen bij de volgende instanties of personen ingediend met een beveiligde zending:"},{"id":"e10","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-1b4639623f3c5c5728cfb6ed","versionStart":"2026-04-01","quote":"2° de verzoeker of de raadsman van de verzoeker hebben het verzoek ondertekend."},{"id":"e11","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-a04b348dab61a45307585196","quote":"Het verzoek, vermeld in het eerste lid, kan ook worden ingesteld door een overheid of een rechtspersoon die voldoet aan de voorwaarden, vermeld in artikel 1 van de wet van 12 januari 1993 betreffende een vorderingsrecht inzake bescherming van het leefmilieu."}],"actor":{"text":"A third party directly harmed in its interests by an offence, infringement or norm violation, or an authority or a legal person that meets the conditions of art. 1 of the Act of 12 January 1993 on a right of action for the protection of the environment (for which direct harm is not required).","evidenceIds":["e7","e11"]},"action":{"text":"Files a request by secured dispatch asking the competent restoration authority to take or have imposed public restoration and security measures; the authority informs the requester of its decision.","evidenceIds":["e1","e5","e7","e9"]},"conditions":[{"text":"Environmental breach: request to a competent restoration authority under art. 16.1.3 § 1 DABM; Spatial Planning Code breach: to the municipal urban-planning inspector or the mayor.","evidenceIds":["e1"]},{"text":"The request contains the requester's name and domicile (or company name and seat) and is signed by the requester or the requester's counsel; an incomplete request can be regularised within seven days after a regularisation request.","evidenceIds":["e3","e4","e10"]}],"exceptions":[{"text":"Inadmissible if filed with more than one competent authority; no new request for the same damage while an earlier one is undecided.","evidenceIds":["e2","e6"]}],"timing":[{"text":"Decision notified within sixty days after notification of the request; regularisation within seven days.","evidenceIds":["e4","e5"]},{"text":"The decree applies from 1 April 2026.","evidenceIds":["e8"]}],"quantities":[{"text":"Sixty days; seven days.","evidenceIds":["e4","e5"]}],"limitations":["For a construction company the relevance is indirect: a neighbour's request can lead to restoration or security measures (including a stop) against a site; the company is not a party to the request procedure in this article, and its rights in the subsequent procedure follow the Kaderdecreet (see lk-ad211fc2).","Art. 96 of the Kaderdecreet (admissibility conditions on harm and prior requests) is quoted only for the actor; its full conditions were not restated.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). The archived text holds several versions of the annexes side by side (unheaded, '(vanaf )', '(vanaf 2026-04-01)', '(vanaf 2026-07-23)', '(vanaf 2026-11-03)', '(vanaf 2026-12-11)'); this proposition cites articles of the decree itself, which have one version each in the archive. The authentic Gazette text, corrections and amendments after the archive date were not verified.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-7822fcd6-6d80-4f87-a320-30860391c93d

- inputSha256: `400f28c55d765052463dab8a3e25dce38310434549f428af1ecaf12e728018f8`
- dependencyDigests: `{}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-3f835b318c6f78e5c1cc394f (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-50262597b9939577d1552427 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-a1cda132b27b724c7d918d11 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-76aea3365bdd8ad7183fccf9 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-12346bfad00a80e84e5d5947 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-719608b09d9c15d0d8e33506 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7a3b7d9c4ceabaf187d71e15 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4c9897f575ba170c8670cff4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7822fcd6-6d80-4f87-a320-30860391c93d","kind":"obligation","title":"Omgevingshandhavingsbesluit art. 17: goods removed and stored during ex officio execution of a restoration or security decision (art. 71 Kaderdecreet) are recorded in a custody report, a copy of which goes to the person who controlled them and the known right holder; return may be withheld until execution and storage costs are paid; goods not claimed within ninety days may be sold, given away or destroyed, never within fourteen days of the copy unless hazardous or perishable","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-50262597b9939577d1552427","versionStart":"2026-04-01","quote":"Als zaken op grond van de bevoegdheid, vermeld in artikel 71, §1, tweede lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, worden meegevoerd en opgeslagen, meldt de gerechtsdeurwaarder, de toezichthouder of de herstelinstanties, vermeld in artikel 16.1.3, §1, eerste lid, van het decreet van 5 april 1995, of artikel 1.4.9, §1, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, dat in een verslag van bewaring."},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-50262597b9939577d1552427","versionStart":"2026-04-01","quote":"Een afschrift van het verslag van bewaring wordt verstrekt aan degene die de zaken onder beheer had en, als dat een andere persoon is en als die bekend is, aan de rechthebbende."},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-a1cda132b27b724c7d918d11","versionStart":"2026-04-01","quote":"zijn bevoegd om de afgifte op te schorten tot de kosten die verbonden zijn aan de ambtshalve uitvoering van de bestuurlijke herstel- of beveiligingsbeslissing, met inbegrip van de kosten voor de voorbereiding ervan, en de kosten van bewaring, zijn voldaan."},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-a1cda132b27b724c7d918d11","versionStart":"2026-04-01","quote":"kan de afgifte alleen afhankelijk worden gesteld van de betaling van de kosten van bewaring."},{"id":"e5","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-76aea3365bdd8ad7183fccf9","versionStart":"2026-04-01","quote":"Als de meegevoerde en opgeslagen zaken niet binnen negentig dagen na het meevoeren worden opgeëist door de rechthebbende, is de gerechtsdeurwaarder, de toezichthouder of de herstelinstantie gerechtigd ze te verkopen of, als verkoop niet mogelijk is, de zaak om niet aan een derde in eigendom over te dragen of te laten vernietigen."},{"id":"e6","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-76aea3365bdd8ad7183fccf9","versionStart":"2026-04-01","quote":"Verkoop, eigendomsoverdracht om niet of vernietiging kan nooit plaatsvinden binnen veertien dagen na de verstrekking van het afschrift, vermeld in paragraaf 1, tenzij het gevaarlijke stoffen of eerder aan bederf onderhevige stoffen betreft."},{"id":"e7","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e8","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-76aea3365bdd8ad7183fccf9","versionStart":"2026-04-01","quote":"De termijn van negentig dagen, vermeld in het eerste lid, hoeft niet te worden afgewacht zodra de kosten van bewaring, vermeerderd met de kosten die geraamd zijn voor de verkoop, de eigendomsoverdracht om niet of de vernietiging, in verhouding tot de waarde van de zaak onevenredig hoog worden."},{"id":"e9","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-a1cda132b27b724c7d918d11","versionStart":"2026-04-01","quote":"zorgen voor de bewaring van de opgeslagen zaken en geven die zaken terug aan de rechthebbende."}],"actor":{"text":"The bailiff, supervisor or restoration authority that removes and stores goods, and the person who controlled them or the right holder (for example a contractor whose equipment or materials are removed from a site).","evidenceIds":["e1","e2"]},"action":{"text":"The goods are recorded in a custody report with a copy to the person who controlled them and the known right holder; they are kept and returned to the right holder.","evidenceIds":["e1","e2","e9"]},"conditions":[{"text":"Return can be suspended until the costs of the ex officio execution (including preparation) and of storage are paid; if no right holder is a liable offender or holder of rights under art. 71 § 2, only storage costs can be required.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"The ninety days need not be awaited when storage and disposal costs become disproportionate to the value; sale, transfer or destruction never within fourteen days of the copy, except hazardous or perishable substances.","evidenceIds":["e8","e6"]}],"timing":[{"text":"Unclaimed after ninety days from removal: sale, free transfer or destruction; not within fourteen days of the copy.","evidenceIds":["e5","e6"]},{"text":"The decree applies from 1 April 2026.","evidenceIds":["e7"]}],"quantities":[{"text":"Ninety days; fourteen days.","evidenceIds":["e5","e6"]}],"limitations":["Implements art. 71 § 1, second paragraph of the Kaderdecreet (sealing and removal during ex officio execution; see lk-02b118c4, lk-07e4f292). Reasonable efforts must be made to identify the right holder and tell that person in time of the intended transfer or destruction (art. 17 § 3, third subparagraph); not restated as a separate claim.","A Flie equipment or vehicle record could note a custody report and its date as company-entered data so the ninety-day claim period is visible; Flie should not compute legal consequences.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). The archived text holds several versions of the annexes side by side (unheaded, '(vanaf )', '(vanaf 2026-04-01)', '(vanaf 2026-07-23)', '(vanaf 2026-11-03)', '(vanaf 2026-12-11)'); this proposition cites articles of the decree itself, which have one version each in the archive. The authentic Gazette text, corrections and amendments after the archive date were not verified.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-9236a9be-0aee-4a11-bfcf-5517816ea5ce

- inputSha256: `cb37965a1a19d99f260a31716eafe82aa7b05d79e21ee018e380f1b77e0328a4`
- dependencyDigests: `{}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-7a3b7d9c4ceabaf187d71e15 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4c9897f575ba170c8670cff4 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-9821ac0879adc3b2676e99bd (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-719608b09d9c15d0d8e33506 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-76aea3365bdd8ad7183fccf9 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-12346bfad00a80e84e5d5947 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-2a64b06cce5c7f02009f9a9b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9236a9be-0aee-4a11-bfcf-5517816ea5ce","kind":"amendment","title":"Omgevingshandhavingsbesluit arts. 20 and 25: the decree applies from 1 April 2026 (art. 18 from the day after publication in the Belgian Official Gazette) and from that date repeals the decree of 28 April 2000 on the administrative fine for breaching a stop order (stakingsbevel), the Milieuhandhavingsbesluit of 12 December 2008 implementing title XVI DABM, and the Handhavingsbesluit Ruimtelijke Ordening of 9 February 2018","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-4c9897f575ba170c8670cff4","versionStart":"2026-04-01","quote":"1° het besluit van de Vlaamse regering van 28 april 2000 betreffende de administratieve geldboete voor het overtreden van een stakingsbevel, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 7 juli 2023;\n2° het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het laatst gewijzigd bij besluit van de Vlaamse Regering van 31 januari 2025;"},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-4c9897f575ba170c8670cff4","versionStart":"2026-04-01","quote":"4° het Handhavingsbesluit Ruimtelijke Ordening van 9 februari 2018, gewijzigd bij het besluit van 7 juli 2023;"},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"De volgende regelgevende teksten treden in werking op 1 april 2026:"},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e5","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"1° hoofdstuk 2 tot en met 10, 12 tot en met 14, 16 tot en met 22, 24, 28 en 29 van het decreet van 26 april 2024 tot wijziging van diverse decreten, wat betreft de implementatie van het kaderdecreet Vlaamse Handhaving van 14 juli 2023;"},{"id":"e6","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-12346bfad00a80e84e5d5947","versionStart":"2025-07-29","quote":"ART 18. (vanaf 2025-07-29)"}],"actor":{"text":"The Flemish Government.","evidenceIds":["e3"]},"action":{"text":"Brings the decree (and most chapters of the decree of 26 April 2024 implementing the Kaderdecreet in sectoral decrees) into force on 1 April 2026 and repeals the earlier environmental and spatial-planning enforcement decrees, including the decree on the administrative fine for breaching a stop order.","evidenceIds":["e1","e2","e3","e4","e5"]},"timing":[{"text":"1 April 2026; art. 18 (allocation of enforcement proceeds to municipalities) from the day after publication, shown in Codex as 29 July 2025.","evidenceIds":["e3","e4","e6"]}],"limitations":["Stop orders on construction sites and fines for ignoring them now follow the Kaderdecreet (security measures, lk-d8904653; penalties, lk-ecf981d1) and the amended Spatial Planning Code, not the repealed 2000 decree; the replacement rules for spatial planning were not researched here.","Facts before 1 April 2026 may still be handled under transitional rules of the Kaderdecreet (lk-0b6f571f); not re-examined.","Points 3°, 5° and 6° of art. 20 (High Council members' fees; ministerial model forms for spatial-planning settlements and restoration certificates) were read and not restated.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). The archived text holds several versions of the annexes side by side (unheaded, '(vanaf )', '(vanaf 2026-04-01)', '(vanaf 2026-07-23)', '(vanaf 2026-11-03)', '(vanaf 2026-12-11)'); this proposition cites articles of the decree itself, which have one version each in the archive. The authentic Gazette text, corrections and amendments after the archive date were not verified.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-fe8a217b-4f6c-4e21-b7d9-08ac35e1f692

- inputSha256: `d773cbb1b0d085f36f9e339f44c3b1a8a49566cdd85909d94d7b4ed77f0fe3cb`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-867211b9b699b7721d8e0776 (context), flemish-energy-decree-2010/p-0594c8c73e1e78cbcd78d7f9 (cited), flemish-energy-decree-2010/p-c984186de090aaf02f135bdb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fe8a217b-4f6c-4e21-b7d9-08ac35e1f692","kind":"deadline","title":"Historical distribution tariff compensation premium deadline","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-0594c8c73e1e78cbcd78d7f9","versionId":"1449251","versionStart":"2022-07-01","quote":"§ 3. De aanvrager komt in aanmerking voor de premie, vermeld in paragraaf 1, als hij zich, op straffe van onontvankelijkheid van de aanvraag, uiterlijk voor 1 januari 2023 aanmeldt via een webapplicatie die de elektriciteitsdistributienetbeheerder of zijn werkmaatschappij ter beschikking stelt. De aanmelding bevat minstens al de volgende gegevens en documenten:"}],"actor":{"text":"Applicant for article 6.4.2 premium","evidenceIds":["e1"]},"action":{"text":"Register via network operator web application by the stated deadline or application is inadmissible","evidenceIds":["e1"]},"timing":[{"text":"Before 1 January 2023.","evidenceIds":["e1"]}],"limitations":["Archived article 6.4.2., publisher version 1449251; start metadata 2022-07-01T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","Expired application window in this archived paragraph; not an open 2026 subsidy."]}
```

## lk-ff94d783-341c-4a56-aed6-c931f6aac2b0

- inputSha256: `31a42b778aa3dfb3d13882d5ac7e01549a748d6c7931ceb025fc91268385c0f4`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-43f93f62f22d6f1caff09480 (context), flemish-energy-decree-2010/p-3e8c750b8a27bbf7adc7bf86 (cited), flemish-energy-decree-2010/p-50e8d67d7e72e0df5501297c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ff94d783-341c-4a56-aed6-c931f6aac2b0","kind":"deadline","title":"Flemish Energiebesluit: Roof data response deadline under article 6.7.2","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-3e8c750b8a27bbf7adc7bf86","versionId":"1508299","versionStart":"2024-07-05","quote":"De eigenaars, erfpachters of opstalhouders van de gebouwen of de afnemers bezorgen de gevraagde gegevens, vermeld in het eerste lid, binnen zestig dagen na de dag waarop ze de vraag van het VEKA, vermeld in het eerste lid, hebben ontvangen."}],"actor":{"text":"Owners, emphyteutic lessees, superficies holders or electricity customers described in article 6.7.2","evidenceIds":["e1"]},"action":{"text":"Provide data requested by VEKA within sixty days after receiving the request","evidenceIds":["e1"]},"limitations":["Archived article 6.7.2., publisher version 1508299, recorded start 2024-07-05T00:00:00, recorded end unknown; these are source metadata, not verified legal applicability.","Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-environmental-enforcement-government-decree-2025-05-23 p-dcd7dad47800ba41b337a4bc (context by lk-1f5ade70-6d9e-46a5-a50e-dd95b3ecf9d5)

```text
ART 9. (vanaf 2026-04-01)
In geval van een incident of ongeval dat de mens of het leefmilieu aanzienlijk beïnvloedt in een GPBV-installatie of in een installatie die organische oplosmiddelen gebruikt als vermeld in rubriek 59 van de indelingslijst, leggen de bevoegde toezichthouders of herstelinstanties de persoon die verantwoordelijk is voor het aanzienlijke risico, alle passende aanvullende maatregelen op die nodig zijn om de gevolgen voor de mens of het leefmilieu te beperken en om verdere mogelijke ongevallen en incidenten te voorkomen.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-7cbe20897bfbece1a8e09a80 (cited by lk-1f5ade70-6d9e-46a5-a50e-dd95b3ecf9d5)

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

### flemish-environmental-enforcement-government-decree-2025-05-23 p-4e7edad199579e18abe6860c (context by lk-1f5ade70-6d9e-46a5-a50e-dd95b3ecf9d5)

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

### flemish-environmental-enforcement-government-decree-2025-05-23 p-36cb6dd20526b411b2997663 (context by lk-1f5ade70-6d9e-46a5-a50e-dd95b3ecf9d5)

```text
§1. In dit artikel wordt verstaan onder milieubeheerregelgeving: de regelgeving, vermeld in artikel 16.1.1, §1, eerste lid, 2°, 3°, 4°, 5°/1, 7°, 9°, 11°, 12°, 14°, 15°, 16°, 17°bis, 19°, 21°, 22°, van het decreet van 5 april 1995, artikel 12 van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen en de regelgeving, vermeld in artikel 3, 1°, 2°, 5°, 8°, 13°, 22° en 24°, van dit besluit.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-548a34ad5d3120a2ee3a649a (cited by lk-1f5ade70-6d9e-46a5-a50e-dd95b3ecf9d5)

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

### flemish-environmental-enforcement-government-decree-2025-05-23 p-cbfc212d3baa59eb8e754aae (cited by lk-1f5ade70-6d9e-46a5-a50e-dd95b3ecf9d5)

```text
§3. Onder de personeelsleden, vermeld in §2, kan de leidend ambtenaar van hun entiteit, rekening houdend met de taken van de entiteit, categorieën van toezichthouders aanstellen waarvan de toezichts- en opsporingsopdracht op de volgende wijze wordt beperkt:
1° ze kan worden beperkt tot een of meer van de volgende bevoegdheidspakketten:
a) de handhaving van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009;
b) de handhaving van de milieubeheerregelgeving;
c) de handhaving van de milieuhygiëneregelgeving;
d) de handhaving van milieuvoorschriften voor geluid;
2° ze kan worden beperkt tot toezichthouders zonder hoedanigheid van agent van gerechtelijke politie.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-1698f167eae7aac6f3de50cc (cited by lk-1f5ade70-6d9e-46a5-a50e-dd95b3ecf9d5)

```text
§4. De toezichthouders, vermeld in artikel 8, §2, eerste lid, 3°, 4°, 5°, 7° en 8°, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, zijn niet bevoegd voor het toezicht en de opsporing betreffende milieuvoorschriften voor inrichtingen die conform de indelingslijst zijn ingedeeld als inrichtingen van klasse 1.
In afwijking van het eerste lid kunnen de toezichthouders, bevoegd voor omgevingshandhaving, vermeld in het eerste lid, ook voor inrichtingen van klasse 1 vaststellingen verrichten op basis van zintuiglijke waarneming en kunnen ze zaken onderzoeken conform artikel 15 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 met inbegrip van het betredingsrecht, vermeld in artikel 18 van het voormelde decreet, dat voor die vaststellingen en onderzoeken nodig is.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-5697dd90daa248ab6ef390c9 (context by lk-1f5ade70-6d9e-46a5-a50e-dd95b3ecf9d5)

```text
§5. De bijzondere veldwachter, vermeld in artikel 8, §2, eerste lid, 7°, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, kan worden aangesteld als toezichthouder, bevoegd voor omgevingshandhaving, door de leidend ambtenaar van het Agentschap voor Natuur en Bos, vermeld in paragraaf 2, eerste lid, 2°.
De aanstelling van de bijzondere veldwachter als toezichthouder, bevoegd voor omgevingshandhaving, als vermeld in het eerste lid, gebeurt op voordracht van degene die de bijzondere veldwachter heeft aangesteld overeenkomstig artikel 61 van het Veldwetboek en met het voorafgaand akkoord van de betrokken bijzondere veldwachter.
De bevoegdheid als toezichthouder, bevoegd voor omgevingshandhaving, van de bijzondere veldwachter, vermeld in het eerste lid, blijft beperkt tot het bevoegdheidspakket milieubeheerregelgeving of tot welbepaalde regelgeving uit het bevoegdheidspakket milieubeheerregelgeving die in het aanstellingsbesluit wordt omschreven, binnen de grenzen en onder de voorwaarden die daarbij kunnen worden bepaald.
De bevoegdheid als toezichthouder, bevoegd voor omgevingshandhaving, van de bijzondere veldwachter, vermeld in het eerste lid, is beperkt tot de terreinen waarvoor hij overeenkomstig artikel 61 van het Veldwetboek als bijzondere veldwachter werd aangesteld. In het aanstellingsbesluit kan deze territoriale bevoegdheid verder beperkt worden tot een deel van voormelde terreinen.
Met behoud van de toepassing van de grenzen en voorwaarden die in het aanstellingsbesluit zijn opgesomd, kan de bijzondere veldwachter, vermeld in het eerste lid, alleen de hoedanigheid van toezichthouder, bevoegd voor omgevingshandhaving, verkrijgen en behouden als die bijzondere veldwachter aan al de volgende voorwaarden voldoet:
1° de bijzondere veldwachter voert geen jacht, bijzondere jacht of bestrijding uit in het gebied waarin die wordt aangesteld als toezichthouder;
2° de bijzondere veldwachter is achttien jaar of ouder;
3° de bijzondere veldwachter is niet veroordeeld wegens een misdrijf op milieubeheerregelgeving, en er zijn geen ernstige aanwijzingen dat de bijzondere veldwachter zich aan dergelijke misdrijven heeft schuldig gemaakt;
4° de bijzondere veldwachter is niet veroordeeld wegens een misdrijf waarbij daden van geweld of weerspannigheid zijn gepleegd;
5° de bijzondere veldwachter is niet volledig of gedeeltelijk vervallen verklaard van de rechten, vermeld in artikel 37, 6° en 7° van het Strafwetboek.
```

### flemish-enforcement-framework-decree-2023 p-125774abeb7cfdeca1bb28ee (context by lk-1f5ade70-6d9e-46a5-a50e-dd95b3ecf9d5)

```text
Art. 7. Behoudens afwijkende bepalingen beginnen de door dit decreet bepaalde termijnen te lopen op de dag na de dag waarop het feit dat de aanvang vormt van de termijn is gebeurd. De door dit decreet bepaalde termijnen worden berekend in kalenderdagen.
Behoudens afwijkende bepalingen gebeuren de kennisgevingen die door dit decreet worden opgelegd en het aanvangspunt vormen van een vervaltermijn, altijd met een beveiligde zending. De beveiligde zending met een aangetekende brief wordt geacht te zijn ontvangen op de derde werkdag na de afgifte bij de post, behalve als het tegendeel wordt bewezen.
Als een schriftelijke mededeling moet worden gedaan binnen een bepaalde termijn, moet de verzending of afgifte binnen die termijn gebeuren. Bij verzendingen per brief geldt de datum van de poststempel als datum van de verzending.
HOOFDSTUK 2. - Toezicht en opsporing
Afdeling 1. - De toezichthouder
```

### flemish-enforcement-framework-decree-2023 p-32192f1329247c675410b099 (cited by lk-1f5ade70-6d9e-46a5-a50e-dd95b3ecf9d5)

```text
Art. 8.� 1. De toezichthouder is bevoegd voor het toezicht op Vlaamse regelgeving en voor de opsporing van misdrijven en inbreuken.
De Vlaamse Regering wijst onder de toezichthouders diegenen aan die de hoedanigheid van officier van gerechtelijke politie, of officier van gerechtelijke politie-hulpofficier van de procureur des Konings, verkrijgen.
Bij de opsporing van misdrijven handelt de toezichthouder in de hoedanigheid van agent van gerechtelijke politie, of in de hoedanigheden, vermeld in het tweede lid.
� 2. De volgende personen kunnen worden aangesteld als toezichthouder conform de voorwaarden die de Vlaamse Regering bepaalt:
1� de personeelsleden van de Vlaamse administraties, vermeld in artikel I.3, 1�, d, van het Bestuursdecreet van 7 december 2018 die de Vlaamse Regering daarvoor aanwijst, met uitsluiting van de personeelsleden, vermeld in artikel I.3, 2�, f, van hetzelfde decreet;
2� de personeelsleden van de instanties, vermeld in artikel I.3, 1�, f), van het Bestuursdecreet van 7 december 2018, die deze instanties daarvoor aanwijzen;
3� de gemeentelijke personeelsleden die het college van burgemeester en schepenen daarvoor aanwijst, zelfs al zijn ze personeelslid van een andere gemeente;
4� de personeelsleden van een intergemeentelijk samenwerkingsverband, die het intergemeentelijk samenwerkingsverband daarvoor aanwijst;
5� de personeelsleden [1 ...]1 van de politiediensten, vermeld in artikel 2 van de wet op het politieambt, die deze politiediensten daarvoor aanwijzen;
6� de personeelsleden van een havenbedrijf, die het havenbedrijf daarvoor aanwijst;
7� de bijzondere veldwachters, vermeld in artikel 61 van het Veldwetboek, die de Vlaamse Regering daarvoor aanwijst;
8� de personeelsleden van de provincie, die de deputatie daarvoor aanwijst.
De Vlaamse Regering kan de aanwijzingsbevoegdheid vermeld in het eerste lid, 1� en 7�, delegeren.
� 3. De Vlaamse Regering kan opleidings- en ervaringsvereisten en andere voorwaarden bepalen waaraan categorie�n van toezichthouders moeten voldoen. [2 De Vlaamse Regering kan de aanstelling als toezichthouder afhankelijk maken van een van de volgende elementen:
1� het volgen van een opleiding, die wordt georganiseerd door de Vlaamse administratie, vermeld in artikel I.3, eerste lid, 2�, van het Bestuursdecreet van 7 december 2018;
2� het volgen van een opleiding, die wordt verstrekt door instellingen die de Vlaamse Regering daarvoor erkend heeft, conform de regels die de Vlaamse Regering daarvoor bepaalt;
3� een bewijs van beroepskwalificatie als vermeld in artikel 8, eerste lid, van het decreet van 30 april 2009 betreffende de kwalificatiestructuur, die de Vlaamse Regering heeft erkend voor de uitoefening van het beroep als toezichthouder.]2
De Vlaamse Regering kan de toezicht- en opsporingsopdracht van categorie�n van toezichthouders inhoudelijk, geografisch of temporeel beperken, of hen de hoedanigheid van agent van gerechtelijke politie ontzeggen. Binnen de perken van de begrotingskredieten kan de Vlaamse Regering de aanstelling als toezichthouders subsidi�ren, of ondersteuning geven voor de opleiding en permanente vorming van die toezichthouders.
� 4. Het besluit waarin de toezichthouder wordt aangesteld, omschrijft de toezicht- en opsporingsopdracht van de toezichthouder. Binnen de perken van zijn toezicht- en opsporingsopdracht beschikt de toezichthouder over de bevoegdheden, vermeld in dit hoofdstuk, onverminderd de mogelijkheid voor de Vlaamse Regering om het gebruik van de voormelde bevoegdheden voor categorie�n van toezichthouders uit te sluiten of aan bijkomende voorwaarden te verbinden. Een toezichthouder gebruikt zijn bevoegdheden alleen als dat redelijkerwijs nodig is voor de vervulling van zijn taak. Het toezicht wordt onafhankelijk en neutraal uitgeoefend, en de toezichthouder waakt erover dat de inzet van zijn bevoegdheden geen onevenredige schade veroorzaakt bij de overtreder of derden.
Toezichthouders kunnen de bevoegdheden, vermeld in het eerste lid, alleen gebruiken als ze be�digd zijn. De toezichthouder legt de eed af conform de wettelijke of decretale bepalingen die op hem van toepassing zijn, of, bij ontstentenis daarvan, in handen van zijn lijnmanager of diens gemachtigde conform artikel 2 van het decreet van 20 juli 1831.
```

### flemish-enforcement-framework-decree-2023 p-b0e7f24eaade442c69c988b0 (context by lk-1f5ade70-6d9e-46a5-a50e-dd95b3ecf9d5)

```text
Onverminderd artikel 9, eerste lid, van de algemene verordening gegevensbescherming, voldoet het gebruik van de bevoegdheden, vermeld in het eerste lid, aan al de volgende voorwaarden:
1� het schendt de intimiteit van een persoon niet;
2� het is niet gericht op het inwinnen van informatie over de filosofische, religieuze, politieke, syndicale gezindheid, etnische of sociale origine, het seksuele leven of de gezondheidstoestand;
3� het is niet gericht op de verwerking van genetische gegevens of de verwerking van biometrische gegevens met het oog op de unieke identificatie van een persoon.
� 5. Met behoud van de toepassing van de bepalingen van de wet op het politieambt van 5 augustus 1992, dragen toezichthouders bij de uitoefening van hun taak een legitimatiebewijs bij zich, dat de overheid of de entiteit waar ze werken uitgeeft.
Toezichthouders tonen onmiddellijk hun legitimatiebewijs als ze daarom verzocht worden.
----------
(1)<DVR 2024-04-26/52, art. 135, 003; Inwerkingtreding : 27-06-2024>
(2)<DVR 2025-12-12/26, art. 5, 004; Inwerkingtreding : 25-01-2026>
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-719608b09d9c15d0d8e33506 (context by lk-1f5ade70-6d9e-46a5-a50e-dd95b3ecf9d5, lk-58110c8a-7e2a-4691-9e5c-4619a233c91c, lk-73f76e0c-e2f7-4865-bf49-bc99fbbb66fb, lk-7822fcd6-6d80-4f87-a320-30860391c93d, lk-9236a9be-0aee-4a11-bfcf-5517816ea5ce)

```text
- De Vereniging van Vlaamse Provincies heeft een advies gegeven op 1 juli 2024.
- De Vereniging van Vlaamse Steden en Gemeenten heeft advies gegeven op 3 juli 2024.
- De Raad van State heeft advies nr. 77.080/16 gegeven op 25 november 2024.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Onderwijs, Justitie en Werk en de Vlaamse minister van Omgeving en Landbouw.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-7a3b7d9c4ceabaf187d71e15 (cited by lk-1f5ade70-6d9e-46a5-a50e-dd95b3ecf9d5, lk-58110c8a-7e2a-4691-9e5c-4619a233c91c, lk-73f76e0c-e2f7-4865-bf49-bc99fbbb66fb, lk-7822fcd6-6d80-4f87-a320-30860391c93d, lk-9236a9be-0aee-4a11-bfcf-5517816ea5ce)

```text
ART 25. (vanaf 2026-04-01)
De volgende regelgevende teksten treden in werking op 1 april 2026:
1° hoofdstuk 2 tot en met 10, 12 tot en met 14, 16 tot en met 22, 24, 28 en 29 van het decreet van 26 april 2024 tot wijziging van diverse decreten, wat betreft de implementatie van het kaderdecreet Vlaamse Handhaving van 14 juli 2023;
2° artikel 57ter van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, ingevoegd bij decreet van 26 april 2019;
3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-4c9897f575ba170c8670cff4 (cited by lk-1f5ade70-6d9e-46a5-a50e-dd95b3ecf9d5, lk-58110c8a-7e2a-4691-9e5c-4619a233c91c, lk-73f76e0c-e2f7-4865-bf49-bc99fbbb66fb, lk-7822fcd6-6d80-4f87-a320-30860391c93d, lk-9236a9be-0aee-4a11-bfcf-5517816ea5ce)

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

### flemish-environmental-enforcement-government-decree-2025-05-23 p-12b99dd91338f2149f5856d2 (cited by lk-27ec93fb-9008-4aeb-9b90-730c892299f0, lk-534f0f60-a344-4248-a1ce-965bc1ec622c)

```text
ART 4. (vanaf 2026-04-01)
De technische controles op de eigenschappen en de samenstelling van materialen kunnen uit al de volgende elementen bestaan:
1° een van de volgende monsters nemen en die monsters analyseren:
a) een monster van de afvalstof of van het medium waarin een afvalstof vermoed wordt;
b) een monster van de grondstoffen, tussenproducten of eindproducten die voorkomen in het proces waarbij de afvalstof ontstaat;
c) een monster van grondstoffen als vermeld in artikel 1.2.1, §2, 35°, van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (VLAREMA), namelijk bijproducten of materialen die het einde van de afvalfase hebben bereikt;
2° schade onderzoeken aan mens, dieren, planten en materialen die door afvalstoffen wordt veroorzaakt;
3° metingen ter plaatse uitvoeren op afvalstoffen of het medium waarin de afvalstof vermoed wordt.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-860fb2936e9bbed7f7bc840b (cited by lk-27ec93fb-9008-4aeb-9b90-730c892299f0, lk-534f0f60-a344-4248-a1ce-965bc1ec622c)

```text
ART 5. (vanaf 2026-04-01)
De technische controles op de geluidshinder bestaan in de meting van het geluidsniveau.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-f887a08741e058994cab5f96 (cited by lk-27ec93fb-9008-4aeb-9b90-730c892299f0)

```text
ART 6. (vanaf 2026-04-01)
De technische controles op de trillingshinder bestaan in de meting van trillingen.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-f3ca0b3d3928636b26013834 (cited by lk-27ec93fb-9008-4aeb-9b90-730c892299f0)

```text
ART 7. (vanaf 2026-04-01)
De technische controles op de lichthinder bestaan in de meting van de lichtintensiteit.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-e86f178ea7b566d09b5798c5 (context by lk-27ec93fb-9008-4aeb-9b90-730c892299f0)

```text
ART 8. (vanaf 2026-04-01)
De technische controles op ggo's of pathogene organismen bestaan in het nemen van een biologisch staal.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-00fcf01b4f8050d660534cf6 (context by lk-27ec93fb-9008-4aeb-9b90-730c892299f0, lk-534f0f60-a344-4248-a1ce-965bc1ec622c)

```text
ART 18. (vanaf 2026-04-01)
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-54e23e96ac45b8b2f670fc55 (cited by lk-27ec93fb-9008-4aeb-9b90-730c892299f0)

```text
§1. De toezichthouders voeren conform artikel 9, §2, van dit besluit, metingen of beproevingen uit of geven opdracht om ze uit te voeren. De toezichthouders bepalen ook het tijdstip waarop en de bedrijfsomstandigheden waaronder de meting of beproeving wordt uitgevoerd.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-cac19e0f9dde2d1f02fc4dbe (cited by lk-27ec93fb-9008-4aeb-9b90-730c892299f0)

```text
§2. De metingen of beproevingen ter plaatse kunnen worden uitgevoerd met meetapparatuur die aan de exploitant is opgelegd door de wetgeving of door de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
De toezichthouder mag een ijking van die meetapparatuur laten uitvoeren door een daartoe erkend laboratorium of door een daartoe erkende milieudeskundige. De ijkingskosten zijn voor rekening van de exploitant van de inrichting.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-c958bd1e1682107331b47aa3 (cited by lk-27ec93fb-9008-4aeb-9b90-730c892299f0)

```text
§3. Vóór de toezichthouder conform paragraaf 2 overgaat tot de ijking van meetapparatuur, nodigt de toezichthouder de exploitant of de vertegenwoordiger van de exploitant ter plaatse uit om die ijking bij te wonen.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-de6241b9042ddc585700e848 (cited by lk-27ec93fb-9008-4aeb-9b90-730c892299f0)

```text
ART 19. (vanaf 2026-04-01)
De toezichthouders stellen een verslag van de meting op.
De toezichthouders stellen een verslag op, en ondertekenen het met vermelding van de datum van de meting of beproeving. De andere toezichthouder of een getuige die wordt opgeroepen om bij de meting of beproeving aanwezig te zijn, ondertekent dat verslag mee.
De toezichthouders die de meting of beproeving hebben uitgevoerd of hebben laten uitvoeren, overhandigen of sturen, binnen vijf werkdagen die volgen op de datum van de meting of beproeving, een kopie van het verslag naar de persoon tegen wie het resultaat van de meting of beproeving kan worden ingeroepen of aan een vertegenwoordiger van die persoon.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-e97b177bb27d1bfd3d492c44 (context by lk-27ec93fb-9008-4aeb-9b90-730c892299f0)

```text
ART 1. (vanaf 2026-04-01)
Regels en forfaitaire bedragen als vermeld in artikel 15, eerste lid
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-1d3d0b442baafc410ee58c78 (cited by lk-27ec93fb-9008-4aeb-9b90-730c892299f0, lk-534f0f60-a344-4248-a1ce-965bc1ec622c)

```text
§1. Technische controles, meer bepaald monsternemingen, metingen, proeven, analyses en verificaties als vermeld in artikel 15, §3, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, worden uitgevoerd conform de bepalingen, vermeld in paragraaf 2, en bijlage 2, die bij dit besluit is gevoegd.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-ec957f8218bf12426b6c4866 (cited by lk-27ec93fb-9008-4aeb-9b90-730c892299f0, lk-534f0f60-a344-4248-a1ce-965bc1ec622c)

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

### flemish-environmental-enforcement-government-decree-2025-05-23 p-d4a397bd758eb19e2824ab09 (context by lk-27ec93fb-9008-4aeb-9b90-730c892299f0)

```text
ART 10. (vanaf 2026-04-01)
De Vlaamse minister, bevoegd voor omgeving, of de gemachtigde van de minister wijst de personeelsleden van het departement aan die optreden als beboetingsinstantie.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-a2544eca13cd09b72fab724f (context by lk-32b7c52c-c59e-4f59-8800-471756cac39b; excerpt; retrieve the complete passage with source.passages)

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

### flemish-environmental-enforcement-government-decree-2025-05-23 p-3f4ff264ea5735b07ab2361b (cited by lk-32b7c52c-c59e-4f59-8800-471756cac39b; excerpt; retrieve the complete passage with source.passages)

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
6.2.2 | De indiening van een kennisgevingsdossier en de uitwisseling van informatie voor overbrengingen die vallen onder de voorafgaande schriftelijke kennisgeving en toestemming, vermeld in artikel 4 van verordening (EU) 2024/1157, verlopen via het webloket dat de OVAM via haar website aanbiedt. Voor het invullen van de vervoersdocumenten, vermeld in artikel 16 van verordening (EU) 2024/1157, kan het webloket dat de OVAM via haar website aanbiedt worden gebruikt, of de software, vermeld in artikel 2 van uitvoeringsverordening (EU) 2025/1290 van de Commissie van 2 juli 2025 tot vaststelling van uitvoeringsbepalingen voor Verordening (EU) 2024/1157 van het Europees Parlement en de Raad wat betreft de vereisten die nodig zijn voor de interoperabiliteit tussen het centrale systeem voor de elektronische indiening en uitwisseling van informatie en documenten met betrekking tot de overbrenging van afvalstoffen en andere systemen of software, evenals andere technische en organisatorische vereisten die nodig zijn voor de praktische uitvoering van dergelijke elektronische indiening en uitwisseling van informatie en documenten. Vervoerders die in het kader van artikel 16 van verordening (EU) 2024/1157 uitsluitend optreden als vervoerder vallen binnen het toepassingsgebied van artikel 5, lid 2 van uitvoeringsverordening (EU) 2025/1290 van de Commissie van 2 juli 2025 tot vaststelling van uitvoeringsbepalingen voor Verordening (EU) 2024/1157 van het Europees Parlement en de Raad wat betreft de vereisten die nodig zijn voor de interoperabiliteit tussen het centrale systeem voor de elektronische indiening en uitwisseling van informatie en documenten met betrekking tot de overbrenging van afvalstoffen en andere systemen of software, evenals andere technische en organisatorische vereisten die nodig zijn voor de praktische uitvoering van dergelijke elektronische indiening en uitwisseling van informatie en documenten. Wanneer de kennisgever geen zetel heeft in het land waar de afvalstoffen vertrekken, verloopt de indiening van een kennisgevingsdossier, de uitwisseling van informatie voor overbrengingen die vallen onder de voorafgaande schriftelijke kennisgeving en toestemming en het invullen van de vervoersdocumenten, vermeld in artikel 4 van verordening (EU) 2024/1157, via de systemen die de Europese Commissie aanbiedt. Voor overbrengingen die vallen onder de algemene informatieverplichtingen, vermeld in artikel 4 van verordening (EU) 2024/1157, wordt de informatie uitgewisseld via de systemen die de Europese Commissie aanbiedt.
7.1.3, eerste lid | Tenzij het anders bepaald is in dit hoofdstuk, zijn de volgende actoren ertoe gehouden afvalstoffen- en materiaalgegevens te verschaffen op eenvoudig verzoek van de OVAM: 1° de inzamelaar, afvalstoffenhandelaar of -makelaar; 2° de inrichtingen voor het verwerken van afvalstoffen; 3° de afvalstoffenproducenten van bedrijfsafvalstoffen; 4° de gemeenten en de verenigingen van gemeenten, belast met afvalstoffenbeheer; 5° de grondstoffenproducent; 6° de grondstoffengebruiker.
7.3.1.2, § 1 | De afvalstoffenproducenten die zijn opgenomen in de selectie, vermeld in artikel 7.3.1.1, eerste lid, brengen verslag uit over de afvalstoffen die in het vorige kalenderjaar geproduceerd zijn. De grondstoffenproducenten die geen vergunde inrichting uitbaten voor de verwerking van afvalstoffen, brengen verslag uit over de grondstoffen die in het vorige kalenderjaar geproduceerd zijn.
7.3.1.2, § 2 | De verslaggeving heeft betrekking op alle bedrijfsafvalstoffen, met uitzondering van de met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen die door of in opdracht van de gemeente zijn ingezameld of opgehaald. De verslaggeving bevat jaartotalen uit het register van geproduceerde afvalstoffen, vermeld in artikel 7.2.1.1. Voor bedrijfsafvalstoffen die in aard, samenstelling, verwerkingswijze, afvalstoffeninzamelaar, afvalstoffenhandelaar of -makelaar of afvalstoffenverwerker verschillen, moeten per exploitatiezetel afzonderlijke totalen worden ingevuld.
7.3.1.2, § 3 | De verslaggeving heeft betrekking op alle geproduceerde grondstoffen. De verslaggeving bevat de jaartotalen uit het uitgaande materialenregister, vermeld in artikel 7.2.2.2. Voor materialen die in aard, samenstelling, toepassingswijze of bestemming verschillen, moeten afzonderlijke totalen worden ingevuld.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-5997df877459836bd079ce46 (context by lk-32b7c52c-c59e-4f59-8800-471756cac39b; excerpt; retrieve the complete passage with source.passages)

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

### flemish-environmental-enforcement-government-decree-2025-05-23 p-34fc72a794ef32b0eb20e226 (context by lk-32b7c52c-c59e-4f59-8800-471756cac39b)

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

### flemish-environmental-enforcement-government-decree-2025-05-23 p-7f3ee4ef34cf42ca67fcc971 (cited by lk-32b7c52c-c59e-4f59-8800-471756cac39b; excerpt; retrieve the complete passage with source.passages)

```text
ART 24. (vanaf 2026-07-23)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, wordt beschouwd als een inbreuk:
Artikel | Wettelijke verplichting
3.2.1.1, § 6 | Het gedeelte van de kostprijs van een product dat wordt doorgerekend om de kosten te dekken die verbonden zijn aan de uitvoering van de aanvaardingsplicht, moet zichtbaar worden vermeld op de factuur, tenzij het anders is bepaald in dit besluit, in de aanvaardingsplichtconvenant of in het individuele aanvaardingsplichtplan.
3.2.1.1, § 7 | De eindverkoper van producten waarvoor de aanvaardingsplicht geldt, moet op een duidelijk zichtbare plaats in elk van zijn verkooppunten een bericht aanbrengen waarop is aangegeven op welke wijze hij voldoet aan de bepalingen van dit besluit en op welke wijze de koper het product kan laten herstellen of zich kan ontdoen van zijn afgedankte product. Ook bij verkoop buiten een verkoopsruimte moet de consument daarover geïnformeerd worden.
3.2.1.2, § 1 | De wijze waarop aan de aanvaardingsplicht wordt voldaan, wordt vastgelegd in een van de volgende documenten: 1° een individueel aanvaardingsplichtplan als vermeld in paragraaf 2 en onderafdeling 3.2.3; 2° een aanvaardingsplichtconvenant als vermeld in paragraaf 2 en artikel 3.2.2.1/1.
3.2.1.2, § 1/1 | De producent waarvoor de aanvaardingsplicht geldt, kan aan de aanvaardings
[... 9042 characters after]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-4cb2de3a3e14936a67e2471e (context by lk-32b7c52c-c59e-4f59-8800-471756cac39b; excerpt; retrieve the complete passage with source.passages)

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

### flemish-environmental-enforcement-government-decree-2025-05-23 p-f2f2fadb1de3aecef10809ab (context by lk-534f0f60-a344-4248-a1ce-965bc1ec622c)

```text
ART 9. (vanaf 2026-04-01)
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-29398ddc35b09f421c661403 (context by lk-534f0f60-a344-4248-a1ce-965bc1ec622c)

```text
ART 9. (vanaf 2026-04-01)
De technische controles op de milieuhinder van elektromagnetische golven bestaan in de meting van de elektrische veldsterkte van de elektromagnetische golven.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-a48d70146be15a7b570940cb (cited by lk-534f0f60-a344-4248-a1ce-965bc1ec622c)

```text
ART 10. (vanaf )
De toezichthouders nemen conform artikel 9, §2, van dit besluit, monsters of geven opdracht ze te laten nemen, en analyseren ze zelf of laten ze analyseren. De toezichthouders bepalen het tijdstip waarop en de bedrijfsomstandigheden waaronder de monsterneming plaatsvindt.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-1ee0f4fce9fa07dc93b99da2 (cited by lk-534f0f60-a344-4248-a1ce-965bc1ec622c)

```text
ART 11. (vanaf 2026-04-01)
De toezichthouders kunnen conform artikel 15, §1, derde lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, van de houder van de te bemonsteren stoffen, de nodige technische middelen en personeel kosteloos opvorderen om de monsterneming uit te voeren.
Voor de technische controle op ggo's en pathogene organismen stelt de gebruiker de microbiologische of moleculaire methodes, die het mogelijk maken de gebruikte ggo's of pathogene organismen te traceren, ter beschikking van de toezichthouders.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-4958d3832f98aa5d189be2b3 (context by lk-534f0f60-a344-4248-a1ce-965bc1ec622c)

```text
ART 12. (vanaf 2026-04-01)
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-a76738b88a463dcc94c341c4 (cited by lk-534f0f60-a344-4248-a1ce-965bc1ec622c)

```text
§1. Elk monster bestaat uit twee identieke delen. Eén deel is bestemd voor de analyse en één deel is bestemd voor een eventuele tegenanalyse.
Een monster dat genomen wordt in het kader van de technische controle op de luchtverontreiniging, kan uit maar één deel bestaan dat bestemd is voor de analyse.
Een monster dat genomen wordt in het kader van de technische controle van meststoffen, kan uit maar één deel bestaan dat bestemd is voor de analyse.
Een monster dat genomen wordt van een overleden dier kan maar uit één deel bestaan dat bestemd is voor de analyse.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-988e756e91fd3d5334b9e807 (context by lk-534f0f60-a344-4248-a1ce-965bc1ec622c)

```text
§2. Alle verrichtingen die bij de monsterneming plaatsvinden en die noodzakelijk zijn voor een goede analyse van het monster, worden op elk deel van het monster uitgevoerd. De toezichthouders nemen die verrichtingen op in het verslag van monsterneming, vermeld in artikel 14 van deze bijlage.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-da218276a3656faac08695c6 (context by lk-534f0f60-a344-4248-a1ce-965bc1ec622c)

```text
ART 13. (vanaf 2026-04-01)
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-ea13ec8377b75eb48ea50225 (cited by lk-534f0f60-a344-4248-a1ce-965bc1ec622c)

```text
§1. De toezichthouders of hun opdrachtnemers, vermeld in artikel 9 van deze bijlage, verzamelen elk deel van het monster in een of meer gepaste recipiënten of in een geschikte middenstof, afhankelijk van de aard van de te bemonsteren stof, de bewaring en de te verrichten analyses.
Elk deel van het monster dat toezichthouders of de opdrachtnemers, vermeld in het eerste lid, niet ter plaatse analyseren, verpakken ze ter plaatse en verzegelen ze met hun zegel of met het zegel van de toezichthouder die de monsterneming heeft laten uitvoeren. Dat gebeurt om elke vervanging, verwijdering of bijvoeging van welke aard ook te vermijden.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-e9e886c55c7b24a4d99201ae (context by lk-534f0f60-a344-4248-a1ce-965bc1ec622c)

```text
§2. De buitenverpakking van elk deel van het monster bevat al de volgende vermeldingen:
1° een identificatiekenmerk;
2° de aard van de bemonsterde stof;
3° de datum en het uur van monsterneming;
4° de naam en de handtekening van de toezichthouder die het monster heeft genomen of heeft laten nemen.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-dfd63570157a069ab8ac1de5 (context by lk-534f0f60-a344-4248-a1ce-965bc1ec622c)

```text
ART 14. (vanaf 2026-04-01)
De toezichthouders stellen een verslag van monsterneming op, en ondertekenen het met vermelding van de datum van monsterneming. Een andere toezichthouder of een getuige die wordt opgeroepen om bij de monsterneming aanwezig te zijn, ondertekent dat verslag mee.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-9f1096434b59c22782126fd0 (cited by lk-534f0f60-a344-4248-a1ce-965bc1ec622c)

```text
ART 15. (vanaf 2026-04-01)
De toezichthouders die het monster hebben genomen of hebben laten nemen, overhandigen of zenden, binnen vijf werkdagen die volgen op de datum van de monsterneming, een kopie van het verslag van monsterneming aan de persoon tegen wie het resultaat van de monsterneming kan worden ingeroepen, of aan een vertegenwoordiger van die persoon.
Als de persoon tegen wie het resultaat van de monsterneming kan worden ingeroepen, of de vertegenwoordiger van die persoon niet bekend zijn, overhandigen of zenden de toezichthouders het verslag van monsterneming aan de persoon van wie de activiteit aanleiding geeft tot de monsterneming, of aan een vertegenwoordiger van die persoon.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-7bb821597235b53bf7a8604f (cited by lk-534f0f60-a344-4248-a1ce-965bc1ec622c)

```text
ART 16. (vanaf 2026-04-01)
De toezichthouders overhandigen het deel van het monster dat bestemd is voor de eventuele tegenanalyse, ter plaatse en tegen ontvangstbewijs aan de persoon tegen wie het resultaat van de monsterneming kan worden ingeroepen, aan de exploitant of aan een vertegenwoordiger van de exploitant, of aan het erkende laboratorium waarbij de geregistreerde monsternemer werkzaam is.
Als de persoon tegen wie het resultaat van de monsterneming kan worden ingeroepen, de exploitant of de vertegenwoordiger van de exploitant of het erkende laboratorium waarbij de geregistreerde monsternemer werkzaam is, het deel van het monster dat bestemd is voor de eventuele tegenanalyse, niet in ontvangst kan nemen, wordt het gedurende tien werkdagen voor hen ter beschikking gehouden.
De termijn, vermeld in het tweede lid, gaat in op de dag na de datum van de monsterneming.
De toezichthouders die het monster hebben genomen of hebben laten nemen, brengen de persoon tegen wie het resultaat van de monsterneming kan worden ingeroepen, de exploitant of de vertegenwoordiger van de exploitant daarvan zo snel mogelijk na de monsterneming op de hoogte.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-93531ce05d954ecdca8e11c7 (cited by lk-534f0f60-a344-4248-a1ce-965bc1ec622c)

```text
ART 17. (vanaf 2026-04-01)
Elk deel van het genomen monster wordt bewaard en verstuurd in fysische omstandigheden die wijzigingen in de samenstelling van het monster zo veel mogelijk vermijden.
Tenzij anders bepaald in de referentiemeetmethode, wordt uiterlijk op de eerste werkdag na de monsterneming elk deel van het genomen monster aan het laboratorium bezorgd dat de analyses uitvoert. Het laboratorium deelt het protocol van de analyse mee aan de persoon die de analyse aanvraagt.
Een eventuele tegenanalyse wordt uitgevoerd op kosten van de persoon tegen wie het resultaat van de monsterneming kan worden ingeroepen, of op kosten van de exploitant, door een daartoe erkend laboratorium.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-8191ef72595ea39e7ffee5e3 (context by lk-534f0f60-a344-4248-a1ce-965bc1ec622c)

```text
ART 2. (vanaf 2026-04-01)
De technische controles op de luchtverontreiniging, met inbegrip van geurhinder, kunnen uit al de volgende elementen bestaan:
1° minstens één monster nemen van de geloosde stoffen of van de verontreinigd geachte lucht en de analyse ervan;
2° schade onderzoeken aan mens, dieren, planten en materialen die wordt veroorzaakt door luchtverontreiniging;
3° metingen ter plaatse uitvoeren van de emissies, gasstromen die de emissies kunnen beïnvloeden en immissies, met inbegrip van snuffelploegmetingen.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-43804843b9d2660f1d93e816 (cited by lk-534f0f60-a344-4248-a1ce-965bc1ec622c)

```text
ART 3. (vanaf 2026-04-01)
De technische controles op bodem- of grondwaterverontreiniging kunnen uit al de volgende elementen bestaan:
1° minstens een van de volgende monsters nemen en die monsters analyseren:
a) een monster van het grondwater;
b) een monster van de bodem;
c) een monster van stoffen die de bodem of het grondwater verontreinigen;
2° schade onderzoeken aan mens, dieren, planten en materialen die wordt veroorzaakt door bodem-of grondwaterverontreiniging;
3° metingen uitvoeren ter plaatse op bodem of grondwater.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-391f553c98ca2eb8f841d157 (context by lk-58110c8a-7e2a-4691-9e5c-4619a233c91c, lk-73f76e0c-e2f7-4865-bf49-bc99fbbb66fb)

```text
ART 14. (vanaf 2026-04-01)
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-c761ede7bd4616f2e73087bc (cited by lk-58110c8a-7e2a-4691-9e5c-4619a233c91c)

```text
§1. De overtreder kan tegen een bestuurlijke herstelbeslissing waarin een publieke herstelmaatregel of inperkende maatregel wordt opgelegd, beroep aantekenen bij de Vlaamse minister, bevoegd voor omgeving, conform artikel 98 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023.
Het beroep schorst de bestuurlijke herstelbeslissingen met uitzondering van de daarin opgelegde inperkende maatregelen en met uitzondering van de beslissingen van bestuursdwang buiten de context van een bestuurlijk herstelbevel zoals vermeld in artikel 52, tweede lid van het KVH.
Het beroep, vermeld in het eerste lid, wordt binnen een vervaltermijn van twintig dagen vanaf de kennisgeving van de bestuurlijke herstelbeslissing ingediend via het maatregelenregister of met een beveiligde zending die gericht is aan de Vlaamse minister, bevoegd voor omgeving, op het adres van het departement. Als de beroepsindiener gehoord wil worden, meldt die dat in het beroepschrift.
Het beroepschrift voldoet op straffe van onontvankelijkheid aan de volgende voorwaarden:
1° het bevat de voor- en achternaam en de woonplaats van de beroepsindiener of de maatschappelijke benaming en de zetel van de beroepsindiener. Als woonplaatskeuze bij de raadsman van de beroepsindiener wordt gedaan, wordt dat in het beroepschrift aangegeven;
2° de beroepsindiener of de raadsman van de beroepsindiener heeft het beroep ondertekend. Een schriftelijke machtiging wordt bijgevoegd, tenzij de raadsman ingeschreven is als advocaat of advocaat-stagiair;
3° het vermeldt het voorwerp van het beroep, met een omschrijving van de ingeroepen argumenten;
4° het bevat een kopie van de bestreden beslissing.
Als het beroep, vermeld in het eerste lid, wordt ingediend via het maatregelenregister, is de voorwaarde, vermeld in het derde lid, 4°, niet van toepassing.
Overtuigingsstukken die al in het hersteldossier zijn opgenomen, hoeven niet gevoegd te worden bij het beroepschrift, vermeld in het derde lid. Het beroepschrift bevat in voorkomend geval een inventaris van de overtuigingsstukken.
De beroepsindiener kan met een beveiligde zending gevraagd worden om het beroepschrift dat niet voldoet aan de voorwaarden uit het derde lid, te regulariseren. De regularisatie gebeurt via het maatregelenregister of met een beveiligde zending binnen een termijn van 7 dagen na de kennisgeving van het regularisatieverzoek.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-11ce53f04c9226d4540ca20d (cited by lk-58110c8a-7e2a-4691-9e5c-4619a233c91c)

```text
§2. Het departement onderzoekt het beroep, vermeld in paragraaf 1, op zijn ontvankelijkheid:
1° als het beroep onontvankelijk is, brengt het departement de beroepsindiener en de herstelinstantie die de bestuurlijke herstelbeslissing heeft genomen, daarvan met een beveiligde zending op de hoogte binnen veertien dagen nadat het beroep is ontvangen. In dat geval is de procedure voor het niet-ontvankelijk bevonden beroep daarmee beëindigd;
2° als het beroep ontvankelijk wordt bevonden, brengt het departement de beroepsindiener, de herstelinstantie die de bestuurlijke herstelbeslissing heeft genomen daarvan gelijktijdig met een beveiligde zending op de hoogte binnen veertien dagen nadat het beroep is ontvangen.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-819b763c1ff82934c55f0c70 (context by lk-58110c8a-7e2a-4691-9e5c-4619a233c91c)

```text
§4. Bij een ontvankelijk beroep als vermeld in paragraaf 2, 2°, geeft het departement binnen vijfenveertig dagen vanaf de datum van de kennisgeving van de ontvankelijkheid, vermeld in paragraaf 2, 2°, een advies over het beroep, dat onmiddellijk aan de Vlaamse minister, bevoegd voor omgeving, bezorgd wordt.
In het geval, vermeld in paragraaf 3, tweede lid, begint de termijn, vermeld in het eerste lid, pas te lopen de dag nadat het departement het integrale dossier van de herstelinstantie heeft ontvangen.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-14e01bf6b56e7d02f3cf6193 (cited by lk-58110c8a-7e2a-4691-9e5c-4619a233c91c)

```text
§5. Binnen een vervaltermijn van negentig dagen na het instellen van het beroep conform paragraaf 1, tweede lid, neemt de Vlaamse minister, bevoegd voor omgeving, een beslissing over het beroep en in voorkomend geval een nieuwe bestuurlijke herstelbeslissing.
De Vlaamse minister, bevoegd voor omgeving, kan ook een beslissing nemen over de dwangsommen die eventueel op grond van de bestreden beslissing al verbeurd zijn.
Als het ingestelde beroep betrekking heeft op publieke herstelmaatregelen voor publieke schade aan belangen die door de Vlaamse Codex Ruimtelijke Ordening worden beschermd, wint de Vlaamse minister, bevoegd voor omgeving, het advies in van de Vlaamse Herstelraad, vermeld in artikel 16. Het advies onderzoekt of de publieke herstelmaatregelen overeenstemmen met de vereisten, vermeld in artikel 48 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, en de algemene beleidslijnen van herstel, vermeld in artikel 76 van het voormelde decreet. Het advies is niet bindend. Indien het advies niet wordt verleend binnen vijfenveertig dagen na de betekening van de adviesaanvraag, kan aan de adviesvereiste worden voorbijgegaan.
De Vlaamse minister, bevoegd voor omgeving, kan de beslissingstermijn, vermeld in het eerste lid, eenmalig verlengen met zestig dagen, op voorwaarde dat de beroepsindiener van die termijnverlenging op de hoogte wordt gebracht met een kennisgeving die verzonden wordt binnen de initiële termijn van negentig dagen.
De termijn van negentig dagen is geschorst vanaf de adviesaanvraag, vermeld in het derde lid, tot de dag dat het advies wordt verleend of tot de termijn voor het verlenen van advies is verstreken.
Als de Vlaamse minister, bevoegd voor omgeving, niet tijdig beslist over het beroep of als de kennisgeving van een termijnverlenging niet tijdig wordt gedaan, vervalt de herstelbeslissing. Degene aan wie het bestuurlijk herstelbevel is opgelegd en de herstelinstantie die de bestreden bestuurlijke herstelbeslissing heeft genomen, worden schriftelijk op de hoogte gebracht van het verval.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-c5086fa5552281050bb9fa48 (cited by lk-58110c8a-7e2a-4691-9e5c-4619a233c91c)

```text
§6. De beroepsindiener en de herstelinstantie die de bestuurlijke herstelbeslissing heeft genomen, worden binnen tien dagen na de datum van de beslissing, vermeld in paragraaf 5, eerste, tweede en vierde lid, met een beveiligde zending op de hoogte gebracht van die beslissing.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-9d98b1883b38203f0524dcd2 (context by lk-58110c8a-7e2a-4691-9e5c-4619a233c91c)

```text
§3. De Vlaamse minister, bevoegd voor omgeving, en het departement nemen kennis van het hersteldossier via het maatregelenregister.
In geval van technische onmogelijkheid wordt de herstelinstantie die de herstelbeslissing heeft genomen, verzocht het hersteldossier integraal over te maken aan het departement binnen de termijn die het departement bepaalt.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-9d6bac7e968f55fcce40a0da (context by lk-58110c8a-7e2a-4691-9e5c-4619a233c91c)

```text
ART 15. (vanaf 2026-04-01)
De monetaire waardering, vermeld in artikel 48, §3, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, gebeurt voor publieke schade aan belangen die door de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 worden beschermd op basis van de regels en de forfaitaire bedragen, vermeld in bijlage 4, die bij dit besluit is gevoegd.
Als de Vlaamse Regering regels en forfaitaire bedragen bepaalt voor de monetaire waardering, vermeld in artikel 48, §3, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, voor de publieke schade aan door milieuvoorschriften beschermde belangen, worden die regels en forfaitaire bedragen opgenomen in een bijlage bij dit besluit, met een omschrijving van de specifieke publieke schade waarop zij van toepassing zijn.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-6e5f7857b0b1c5a93b8674a6 (context by lk-73f76e0c-e2f7-4865-bf49-bc99fbbb66fb)

```text
ART 13. (vanaf 2026-04-01)
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-1ecc46eabb83423188ee081a (cited by lk-73f76e0c-e2f7-4865-bf49-bc99fbbb66fb)

```text
§ 1. Het handhavingsverzoek vermeld in artikel 96 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 wordt in de volgende gevallen bij de volgende instanties of personen ingediend met een beveiligde zending:
1° als het misdrijf of de inbreuk, vermeld in artikel 96 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, een schending uitmaakt van milieuvoorschriften: bij een bevoegde herstelinstantie als vermeld in artikel 16.1.3, §1, eerste lid, van het decreet van 5 april 1995;
2° als het misdrijf of de inbreuk, vermeld in artikel 96 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, een schending uitmaakt van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009: bij de bevoegde gemeentelijke stedenbouwkundige inspecteur of de burgemeester of de plaatsvervanger van de burgemeester.
Als een handhavingsverzoek gericht wordt aan een onbevoegde persoon of instantie, stuurt die persoon of die instantie het verzoek zo snel mogelijk door naar de bevoegde herstelinstantie.
Als een handhavingsverzoek met betrekking tot een schending van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 inpasbaar is in de gewestelijke prioriteiten ruimtelijke ordening, vastgelegd in de beleidslijnen of het omgevingshandhavingsprogramma, vermeld in artikel 19 en 22, kan de bevoegde gemeentelijke stedenbouwkundige inspecteur of de burgemeester of de plaatsvervanger van de burgemeester het voor verdere afhandeling overmaken aan de bevoegde gewestelijke stedenbouwkundige inspecteur.
Een handhavingsverzoek is onontvankelijk als het wordt ingediend bij meer dan één bevoegde herstelinstantie.
Als een handhavingsverzoek betrekking heeft op misdrijven of inbreuken die een combinatie vormen van de schendingen, vermeld in het eerste lid, 1° en 2°, maakt de verzoeker hiervan melding in zijn verzoek. De bevoegde herstelinstantie die het verzoek ontvangt, betrekt de andere bevoegde herstelinstantie of herstelinstanties en ze nemen samen een beslissing.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-1b4639623f3c5c5728cfb6ed (cited by lk-73f76e0c-e2f7-4865-bf49-bc99fbbb66fb)

```text
§2. Een handhavingsverzoek is ontvankelijk als het voldoet aan de volgende voorwaarden:
1° het bevat de voor- en achternaam en de woonplaats van de verzoeker of de maatschappelijke benaming en de zetel van de verzoeker. Als de woonplaatskeuze bij de raadsman van de verzoeker wordt gedaan, wordt dat in het handhavingsverzoek aangegeven;
2° de verzoeker of de raadsman van de verzoeker hebben het verzoek ondertekend. In geval van ondertekening door een raadsman wordt een schriftelijke machtiging bijgevoegd, tenzij de raadsman ingeschreven is als advocaat of advocaat-stagiair;
3° het bevat de gegevens, vermeld in artikel 96, tweede lid, 1° tot en met 3°, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023;
4° in voorkomend geval bevat het een inventaris van de bijgevoegde overtuigingsstukken.
De verzoeker kan via een beveiligde zending gevraagd worden om het handhavingsverzoek dat niet voldoet aan de voorwaarden uit het eerste lid te regulariseren. Dit gebeurt via een beveiligde zending binnen een termijn van 7 dagen na de kennisgeving van het regularisatieverzoek met beveiligde zending.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-ce6793b8698d91cad06208b5 (cited by lk-73f76e0c-e2f7-4865-bf49-bc99fbbb66fb)

```text
§3. De behandelende overheid, vermeld in paragraaf 1, brengt de verzoeker zo snel mogelijk en in elk geval binnen zestig dagen na de kennisgeving van een handhavingsverzoek met een beveiligde zending op de hoogte van haar beslissing.
Zolang niet definitief is beslist over een eerder handhavingsverzoek voor dezelfde schade, kan de verzoeker geen nieuw handhavingsverzoek voor dezelfde schade indienen.
```

### flemish-enforcement-framework-decree-2023 p-6e6d84b6a0d8f39c7d23f1df (context by lk-73f76e0c-e2f7-4865-bf49-bc99fbbb66fb)

```text
Art. 95. Met behoud van artikel 61, eerste lid, 4�, kan de persoon die conform artikel 47 gehouden is tot het herstel van publieke schade, behoudens andersluidende bepalingen geen aanspraak maken op premies, subsidies en andere vormen van steun als die gericht zijn op het herstel van die schade.
De overheid kan bedragen die ze heeft uitgekeerd in de vorm van premies, subsidies en andere vormen van steun om publieke schade te herstellen, terugvorderen van overtreders die conform artikel 47 tot dat herstel verplicht zijn, behoudens andersluidende bepalingen.
De Vlaamse Regering kan hiervoor nadere regels bepalen.
Afdeling 7. - Handhavingsverzoek
```

### flemish-enforcement-framework-decree-2023 p-a04b348dab61a45307585196 (cited by lk-73f76e0c-e2f7-4865-bf49-bc99fbbb66fb)

```text
Art. 96.Derden die rechtstreeks in hun belangen geschaad worden door een misdrijf, inbreuk of normschending, kunnen de bevoegde herstelinstantie verzoeken om publieke herstel- en beveiligingsmaatregelen te nemen of te doen opleggen.
Het verzoek, vermeld in het eerste lid, is alleen ontvankelijk als aan al de volgende voorwaarden is voldaan:
1� in het verzoek wordt aannemelijk gemaakt dat een misdrijf, inbreuk of normschending is gepleegd, met rechtstreekse schade voor de verzoeker tot gevolg;
2� in het verzoek wordt aannemelijk gemaakt dat het opleggen van publieke herstel- en beveiligingsmaatregelen een einde zou kunnen stellen aan de schade, vermeld in punt 1�, of die zou kunnen inperken;
3� in het verzoek wordt een overzicht gegeven van alle eerdere verzoeken die de verzoeker heeft gericht tot herstelinstanties over dezelfde schade;
4� het verzoek is niet strijdig met bestaande rechterlijke uitspraken of bestuurlijke [1 administratieve eindbeslissing]1 met publieke herstel- of beveiligingsmaatregelen in de zin van dit decreet als voorwerp, zelfs al zijn ze nog niet definitief.
Het verzoek, vermeld in het eerste lid, kan ook worden ingesteld door een overheid of een rechtspersoon die voldoet aan de voorwaarden, vermeld in artikel 1 van de wet van 12 januari 1993 betreffende een vorderingsrecht inzake bescherming van het leefmilieu. In dat geval geldt de vereiste van rechtstreekse schade voor de verzoeker niet.
De Vlaamse Regering kan de voorwaarden bepalen voor de indiening en de behandeling van het verzoek, vermeld in het eerste lid, en het beroep tegen de beslissingen over het verzoek.
De inwilliging van het verzoek, vermeld in het eerste lid, verplicht de herstelinstantie om een gerechtelijke of bestuurlijke procedure te initi�ren die gericht is op herstel of beveiliging tegen de vermoedelijke overtreders, conform dit decreet.
Tegen de [1 administratieve eindbeslissing]1 over een handhavingsverzoek, vermeld in het eerste lid, kan beroep worden aangetekend bij het Handhavingscollege binnen een vervaltermijn van vijfenveertig dagen vanaf de kennisgeving van de [1 administratieve eindbeslissing]1 over het handhavingsverzoek.
----------
(1)<DVR 2024-04-26/52, art. 137, 003; Inwerkingtreding : 27-06-2024>
Afdeling 8. - Bevoegdheden van de politiediensten
```

### flemish-enforcement-framework-decree-2023 p-d08f5c07aaa636206fbd2aa3 (context by lk-73f76e0c-e2f7-4865-bf49-bc99fbbb66fb)

```text
Art. 97. De personeelsleden van het operationeel kader van de politiediensten, vermeld in artikel 2 van de wet op het politieambt van 5 augustus 1992, zijn van rechtswege toezichthouder.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-3f835b318c6f78e5c1cc394f (context by lk-7822fcd6-6d80-4f87-a320-30860391c93d)

```text
ART 17. (vanaf 2026-04-01)
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-50262597b9939577d1552427 (cited by lk-7822fcd6-6d80-4f87-a320-30860391c93d)

```text
§1. Als zaken op grond van de bevoegdheid, vermeld in artikel 71, §1, tweede lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, worden meegevoerd en opgeslagen, meldt de gerechtsdeurwaarder, de toezichthouder of de herstelinstanties, vermeld in artikel 16.1.3, §1, eerste lid, van het decreet van 5 april 1995, of artikel 1.4.9, §1, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, dat in een verslag van bewaring. Een afschrift van het verslag van bewaring wordt verstrekt aan degene die de zaken onder beheer had en, als dat een andere persoon is en als die bekend is, aan de rechthebbende.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-a1cda132b27b724c7d918d11 (cited by lk-7822fcd6-6d80-4f87-a320-30860391c93d)

```text
§2. De gerechtsdeurwaarder, de toezichthouder of de herstelinstanties, vermeld in artikel 16.1.3, §1, eerste lid, van het decreet van 5 april 1995, of artikel 1.4.9, §1, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, zorgen voor de bewaring van de opgeslagen zaken en geven die zaken terug aan de rechthebbende.
De gerechtsdeurwaarder, de toezichthouder of de herstelinstanties, vermeld in het eerste lid, zijn bevoegd om de afgifte op te schorten tot de kosten die verbonden zijn aan de ambtshalve uitvoering van de bestuurlijke herstel- of beveiligingsbeslissing, met inbegrip van de kosten voor de voorbereiding ervan, en de kosten van bewaring, zijn voldaan. Als geen van de rechthebbenden als herstelplichtige overtreder of een houder van rechten als vermeld in artikel 71 §2, tweede lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, kan worden beschouwd, kan de afgifte alleen afhankelijk worden gesteld van de betaling van de kosten van bewaring.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-76aea3365bdd8ad7183fccf9 (cited by lk-7822fcd6-6d80-4f87-a320-30860391c93d, lk-9236a9be-0aee-4a11-bfcf-5517816ea5ce)

```text
§3. Als de meegevoerde en opgeslagen zaken niet binnen negentig dagen na het meevoeren worden opgeëist door de rechthebbende, is de gerechtsdeurwaarder, de toezichthouder of de herstelinstantie gerechtigd ze te verkopen of, als verkoop niet mogelijk is, de zaak om niet aan een derde in eigendom over te dragen of te laten vernietigen.
De termijn van negentig dagen, vermeld in het eerste lid, hoeft niet te worden afgewacht zodra de kosten van bewaring, vermeerderd met de kosten die geraamd zijn voor de verkoop, de eigendomsoverdracht om niet of de vernietiging, in verhouding tot de waarde van de zaak onevenredig hoog worden.
In voorkomend geval worden redelijke inspanningen geleverd om de rechthebbende te identificeren en tijdig op de hoogte te brengen van de voorgenomen eigendomsoverdracht of vernietiging.
Verkoop, eigendomsoverdracht om niet of vernietiging kan nooit plaatsvinden binnen veertien dagen na de verstrekking van het afschrift, vermeld in paragraaf 1, tenzij het gevaarlijke stoffen of eerder aan bederf onderhevige stoffen betreft.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-12346bfad00a80e84e5d5947 (cited by lk-7822fcd6-6d80-4f87-a320-30860391c93d, lk-9236a9be-0aee-4a11-bfcf-5517816ea5ce)

```text
ART 18. (vanaf 2025-07-29)
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-9821ac0879adc3b2676e99bd (context by lk-9236a9be-0aee-4a11-bfcf-5517816ea5ce)

```text
ART 1. (vanaf 2026-04-01)
Dit besluit wordt aangehaald als: het Omgevingshandhavingsbesluit van 23 mei 2025.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-2a64b06cce5c7f02009f9a9b (context by lk-9236a9be-0aee-4a11-bfcf-5517816ea5ce)

```text
§1. Een deel van de opbrengst van de bestuurlijke vervolging van een misdrijf of een inbreuk als vermeld in titel XVI, van het decreet van 5 april 1995, titel VI van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, en artikel 103 en 104 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, die op jaarbasis wordt geïnd door de Vlaamse overheid, komt toe aan de gemeente waarin de vaststelling gebeurde, op voorwaarde dat gemeentelijke personeelsleden, personeelsleden van een intergemeentelijk samenwerkingsverband of personeelsleden van de lokale politie het proces-verbaal of verslag van vaststelling waarop de bestuurlijke vervolging is gebaseerd, hebben opgesteld.
Het deel, vermeld in het eerste lid, wordt vastgesteld op 60% van de opbrengst die op jaarbasis wordt geïnd.
In het tweede lid wordt verstaan onder opbrengst: de geïnde gelden na aftrek van de kosten, gemaakt voor de gedwongen invordering van deze gelden.
```

### flemish-energy-decree-2010 p-867211b9b699b7721d8e0776 (context by lk-fe8a217b-4f6c-4e21-b7d9-08ac35e1f692)

```text
§ 2. Een aanvrager komt in aanmerking voor de premie, vermeld in paragraaf 1, als al de volgende voorwaarden zijn vervuld:
1° de aanvrager was op 1 maart 2021 de afnemer van een toegangspunt waar ook een decentrale productie-installatie met een nominaal vermogen van maximaal 10 kVA op is aangesloten die in dienst genomen is in de periode van 1 januari 2006 tot en met 31 december 2020. Als op dat toegangspunt verschillende decentrale productie-installaties zijn aangesloten worden alle decentrale installaties die op hetzelfde EAN-nummer aangesloten zijn, in rekening gebracht om het nominaal vermogen te bepalen;
2° de decentrale productie-installatie, vermeld in 1°, is aangesloten op het elektriciteitsdistributienet, is in staat haar elektriciteit te injecteren op het elektriciteitsdistributienet en heeft dat gedurende de twaalf maanden vóór 1 maart 2021, of als dat later was gedurende de twaalf maanden voorafgaand aan de plaatsing van de digitale meter of een andere meter die de injectie en afname afzonderlijk kan meten, nog gedaan;
3° voor de decentrale productie-installatie gold op 28 februari 2021 nog de regeling over de compensatie van injectie en afname, vermeld in artikel 15.3.5/12 van het Energiedecreet van 8 mei 2009, vernietigd bij arrest nr. 5/2021 van 14 januari 2021 van het Grondwettelijk Hof;
4° er is voor het toegangspunt in kwestie door de elektriciteitsdistributienetbeheerder een digitale meter geplaatst of een andere meter geplaatst die de injectie en afname afzonderlijk kan meten.
```

### flemish-energy-decree-2010 p-0594c8c73e1e78cbcd78d7f9 (cited by lk-fe8a217b-4f6c-4e21-b7d9-08ac35e1f692)

```text
§ 3. De aanvrager komt in aanmerking voor de premie, vermeld in paragraaf 1, als hij zich, op straffe van onontvankelijkheid van de aanvraag, uiterlijk voor 1 januari 2023 aanmeldt via een webapplicatie die de elektriciteitsdistributienetbeheerder of zijn werkmaatschappij ter beschikking stelt. De aanmelding bevat minstens al de volgende gegevens en documenten:
1° de unieke identificatie, het rijksregisternummer, het bis-nummer of het ondernemingsnummer, en de contactgegevens van de aanvrager van de premie;
2° het rekeningnummer waarop de premie wordt uitbetaald;
3° de identificatie van de decentrale productie-installatie aan de hand van het EAN-nummer van het toegangspunt;
4° een verklaring op erewoord die is ondertekend door de aanvrager en waarin wordt vermeld dat de begunstigde het elektriciteitsdistributienettarief onder de vorm van het prosumententarief heeft betaald.
```

### flemish-energy-decree-2010 p-c984186de090aaf02f135bdb (context by lk-fe8a217b-4f6c-4e21-b7d9-08ac35e1f692)

```text
§ 4. De elektriciteitsdistributienetbeheerder of zijn werkmaatschappij kunnen bij de aanvrager de nodige bijkomende gegevens opvragen die aantonen dat aan de voorwaarden, vermeld in paragraaf 2 en 3, is voldaan.
```

### flemish-energy-decree-2010 p-43f93f62f22d6f1caff09480 (context by lk-ff94d783-341c-4a56-aed6-c931f6aac2b0)

```text
Als een onderneming of vestigingseenheid aangaande de inleveringsronde die eindigt op 31 oktober van jaar N-1 gebruik maakte van de mogelijkheid om conform dit hoofdstuk het op ondernemings- of vestigingsniveau verschuldigde bedrag van de door financieringssteun voor hernieuwbare energie en warmte-krachtkoppeling ontstane kosten te beperken, en zij dient daarvoor in het jaar N geen aanvraag in, en voor zover er op het federale niveau een gelijkaardige regeling bestaat, dan kan ze aan het Vlaamse Gewest een bedrag terugvragen ter grootte van het door de federale overheid vastgestelde op ondernemingsniveau of vestigingsniveau in het jaar N-1 door die onderneming of vestiging verschuldigde en betaalde bedrag van de door financieringssteun voor hernieuwbare energie en warmte-krachtkoppeling op federaal niveau ontstane kosten, met een plafond van een percentage van het in het jaar N-1 in totaal verschuldigde bedrag, vermeld in artikel 6.6.2, § 3, eerste lid. Dit is het percentage dat conform artikel 6.6.2, § 3, vierde lid door de minister voor het jaar N-1 werd vastgelegd.
De onderneming of vestigingseenheid, vermeld in het eerste lid, dient daarvoor met een op de website van het VEKA ter beschikking gesteld elektronisch formulier een aanvraag in bij het VEKA uiterlijk op 30 juni van het jaar N. De aanvraag bevat ten minste de gedetailleerde gegevens over het door de federale overheid op ondernemingsniveau of vestigingsniveau vastgestelde en in het jaar N-1 verschuldigde en betaalde bedrag van de door financieringssteun voor hernieuwbare energie en warmte-krachtkoppeling op federaal niveau ontstane kosten.
Als in afwijking van het tweede lid de onderneming of vestigingseenheid de gegevens over het door de federale overheid op ondernemingsniveau of vestigingsniveau vastgestelde en in het jaar N-1 verschuldigde bedrag van de door financieringssteun voor hernieuwbare energie en warmte-krachtkoppeling op federaal niveau ontstane kosten niet tijdig aanlevert, dan doet ze onherroepelijk afstand van het recht op teruggave.
De minister kan nadere regels vastleggen voor de procedure voor de teruggave.
```

### flemish-energy-decree-2010 p-3e8c750b8a27bbf7adc7bf86 (cited by lk-ff94d783-341c-4a56-aed6-c931f6aac2b0)

```text
Het VEKA kan de horizontale dakoppervlakte en andere gegevens die nodig zijn om de verplichtingen, vermeld in dit hoofdstuk, op te volgen en te controleren, opvragen bij eigenaars, erfpachters of opstalhouders van gebouwen, of bij afnemers van elektriciteit van die gebouwen, aangesloten op hetzelfde afnamepunt, met een afgenomen brutohoeveelheid elektriciteit van meer dan 1 GWh per kalenderjaar vanaf het jaar 2021.
De eigenaars, erfpachters of opstalhouders van de gebouwen of de afnemers bezorgen de gevraagde gegevens, vermeld in het eerste lid, binnen zestig dagen na de dag waarop ze de vraag van het VEKA, vermeld in het eerste lid, hebben ontvangen.
```

### flemish-energy-decree-2010 p-50e8d67d7e72e0df5501297c (context by lk-ff94d783-341c-4a56-aed6-c931f6aac2b0)

```text
Het VEKA kan de horizontale dakoppervlakte en andere gegevens die nodig zijn om de verplichtingen, vermeld in dit hoofdstuk, op te volgen en te controleren, opvragen bij publieke organisaties die de enige eigenaar, erfpachter of opstalhouder zijn van gebouwen, of bij afnemers van elektriciteit van die gebouwen, aangesloten op hetzelfde afnamepunt, met een afgenomen brutohoeveelheid elektriciteit van meer dan 250 MWh per kalenderjaar vanaf het jaar 2021. De voormelde afgenomen brutohoeveelheid elektriciteit bedraagt minimaal 100 MWh per kalenderjaar vanaf het jaar 2026.
De eigenaars, erfpachters of opstalhouders van de gebouwen of de afnemers bezorgen de gevraagde gegevens, vermeld in het eerste lid, binnen zestig dagen na de dag waarop ze de vraag van het VEKA, vermeld in het eerste lid, hebben ontvangen.
```

