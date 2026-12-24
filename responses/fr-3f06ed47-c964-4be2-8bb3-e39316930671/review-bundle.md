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
  "seconds": 10.4,
  "detail": "run by the remote factory executor at 53460f639680da9e84d6d81d45dc589f2e31ae83"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.3,
  "detail": "run by the remote factory executor at 53460f639680da9e84d6d81d45dc589f2e31ae83"
 }
]
```

## lk-eb38a7bb-5d31-48ee-99b3-8de4dd9a837f

- inputSha256: `ccecfebeb77a2656c7cde57e74f6373b50217608bee08ee85698e0f1aa507567`
- dependencyDigests: `{}`
- passages: brussels-roadworks-decree-2019-gazette-annexes/p-0da4c91b12d19f9941dbdb11 (context), brussels-roadworks-decree-2019-gazette-annexes/p-411b7fe409af21d55216db6b (cited), brussels-roadworks-decree-2019-gazette-annexes/p-56cde1a44a0e46a953e0e810 (context), brussels-roadworks-decree-2019-gazette-annexes/p-29abf55df057efdf82a02a94 (context), brussels-roadworks-decree-2019-gazette-annexes/p-0c4d8ab0b61a42375adbc5ae (cited), brussels-roadworks-decree-2019-gazette-annexes/p-c9b1619366e665f504fdf46b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-eb38a7bb-5d31-48ee-99b3-8de4dd9a837f","kind":"obligation","title":"Brussels road-works decree of 4 April 2019, art. 23, par. 2: where a declared site (declaration d'execution de chantier) must occupy a taxi rank or a public-transport stop, the declaration file adds any proposed temporary replacement and the opinion of the Brussels Mobility taxi directorate, a requirement that lapses if no opinion is given within ten working days of the request; for other reserved parking, stops or PRM places or installations it adds any proposed temporary replacement","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-411b7fe409af21d55216db6b","quote":"§ 2. Le cas échéant, le dossier de déclaration d’exécution de chantier"},{"id":"e2","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-411b7fe409af21d55216db6b","quote":"1° Si l’emprise du chantier nécessite d’empiéter sur un emplacement"},{"id":"e3","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-411b7fe409af21d55216db6b","quote":"de stationnement réservé aux taxis ou sur un arrêt d’une ligne de"},{"id":"e4","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-411b7fe409af21d55216db6b","quote":"de substitution temporaire éventuellement proposé par l’impétrant et"},{"id":"e5","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-411b7fe409af21d55216db6b","quote":"l’avis de la Direction des Taxis de Bruxelles Mobilité à ce sujet. À défaut"},{"id":"e6","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-411b7fe409af21d55216db6b","quote":"d’avis rendu dans les dix jours ouvrables de la demande, cette exigence"},{"id":"e7","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-411b7fe409af21d55216db6b","quote":"2° Si l’emprise du chantier nécessite d’empiéter sur un emplacement"},{"id":"e8","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-411b7fe409af21d55216db6b","quote":"ou une installation (rampe, accès aux édicules des transports en"},{"id":"e9","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-0c4d8ab0b61a42375adbc5ae","quote":"Het huidige besluit treedt in werking op 1 oktober 2019, behalve"}],"actor":{"text":"Impetrant filing a declaration of execution of a site.","evidenceIds":["e1"]},"action":{"text":"Add to the declaration file the proposed temporary replacement and, for taxi ranks and public-transport stops, the taxi directorate's opinion.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"The footprint occupies a taxi rank or public-transport stop.","evidenceIds":["e2","e3"]},{"text":"The footprint occupies other reserved parking or stops, or a PRM place or installation.","evidenceIds":["e7","e8"]}],"exceptions":[{"text":"The opinion requirement lapses if no opinion is given within ten working days of the request.","evidenceIds":["e6"]}],"timing":[{"text":"Ten working days from the request for the opinion.","evidenceIds":["e6"]}],"limitations":["Research package rq-1b50621b3886d0224f1a348149c829a7. Source brussels-roadworks-decree-2019-gazette-annexes: Belgian Official Gazette of 29 April 2019, since 10 December 2026 an excerpt of that issue (PDF pages 220 to 266: the charging-points decree of 28 March 2019, the road-works decree and its annexes 1 to 6), extracted from PDF in two columns (French left, Dutch right, joined on one extracted line). The evidence was first read in the whole issue (SHA-256 b7257ce8…) and was rebound to the excerpt on 10 December 2026: new hash and passage IDs, same wording, every quote checked again as an exact substring. The Brussels government decree of 4 April 2019 executing the ordinance of 3 May 2018 on works on the public road is printed on Gazette pages 41246-41263. Quotes are fragments of the French column; the Dutch column on the same lines is the equally authentic Dutch text. The extraction renders m² as 'm_'.","Par. 1 of art. 23 (base content: nature, footprint, work zones, period, estimated duration) is in passage p-0da4c91b12d19f9941dbdb11, read as context. Art. 23, par. 2, 1° names only the taxi directorate while art. 19, par. 2, 3° also names the transport company; the difference is in the text and was not resolved.","Which sites need a declaration rather than a permit follows the ordinance, not read here. Who is the impetrant (applicant) - the client, a utility (institutional impetrant) or the contractor carrying out the works - follows the definitions of article 2 of the ordinance of 3 May 2018 (source brussels-public-road-works-ordinance-2018), which were not re-read for this proposition.","The Justel consolidation archived as brussels-road-works-implementing-decree-2019-04-04 (French) shows the same wording without amendment markers; amendments after that archive, and the consolidated Dutch text, were not checked.","No executable rule. Empty collections do not imply that no conditions, exceptions, timing or quantities exist. Research proposition reviewed by Opus against the saved texts, not validated; verify the original Gazette text in both languages, later amendments and the provisions of the ordinance it executes before any use."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e9"],"note":"Start of the decree of 4 April 2019 (its Art. 49 § 2). Art. 23 is not among the deferred provisions, and the archived text shows no later amendment."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-00e2a702-07c1-4a56-97b1-0bf607a01729

- inputSha256: `aa12c4884cc4a67755908de34fc488039d1b2d9d35a33ee986f9815d0a90e8a5`
- dependencyDigests: `{}`
- passages: brussels-waste-ordinance-2012/p-3b8f94cb458b2d0b28989772 (context), brussels-waste-ordinance-2012/p-2df0c30a37aee0ecbe453c45 (cited), brussels-waste-ordinance-2012/p-7fdf012002002446f5afb84d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-00e2a702-07c1-4a56-97b1-0bf607a01729","kind":"prohibition","title":"Brussels waste ordinance art. 29: mixing hazardous waste with other categories of hazardous waste or with other waste, substances or materials, including dilution, is prohibited; unlawfully mixed hazardous waste must be separated where technically feasible and necessary, otherwise treated in a facility permitted for the mixture; mixing may be allowed only under permit or declaration conditions with the listed safeguards","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-waste-ordinance-2012","passageId":"p-2df0c30a37aee0ecbe453c45","quote":"Het is verboden om gevaarlijke afvalstoffen te mengen met andere categorieën gevaarlijke afvalstoffen alsook met andere afvalstoffen, stoffen of materialen. Onder mengen wordt ook het verdunnen van gevaarlijke stoffen verstaan."},{"id":"e2","sourceId":"brussels-waste-ordinance-2012","passageId":"p-2df0c30a37aee0ecbe453c45","quote":"Indien gevaarlijke afvalstoffen in strijd met dit artikel op onrechtmatige wijze gemengd zijn, moet er een scheiding uitgevoerd worden, onverminderd artikel 50, wanneer dat technisch haalbaar is en noodzakelijk om te voldoen aan artikel 17."},{"id":"e3","sourceId":"brussels-waste-ordinance-2012","passageId":"p-2df0c30a37aee0ecbe453c45","quote":"Wanneer er geen scheiding vereist is op grond van het tweede lid, moet het gemengd afval verwerkt worden in een faciliteit die beschikt over een vergunning overeenkomstig artikel 37 om dat mengsel te verwerken."},{"id":"e4","sourceId":"brussels-waste-ordinance-2012","passageId":"p-2df0c30a37aee0ecbe453c45","quote":"kan toegestaan worden dat er wordt gemengd, op voorwaarde dat :\n1° het mengen in overeenstemming met de in de milieuvergunning of aangifte bepaalde voorwaarden gebeurt;\n2° de bepalingen van artikel 17 worden nageleefd en de negatieve gevolgen van het afvalbeheer op de menselijke gezondheid en het milieu niet worden vergroot;\n3° de handeling in kwestie in overeenstemming is met de beste beschikbare technieken; en\n4° het mengen tot doel heeft om de veiligheid van de nuttige toepassing of verwijdering te verbeteren."},{"id":"e5","sourceId":"brussels-waste-ordinance-2012","passageId":"p-2df0c30a37aee0ecbe453c45","quote":"(1)<ORD 2021-05-06/01, art. 18, 008; Inwerkingtreding : 22-05-2021>"}],"actor":{"text":"Anyone holding hazardous waste, including on a construction or demolition site.","evidenceIds":["e1"]},"action":{"text":"Must not mix hazardous waste with other categories of hazardous waste or with other waste, substances or materials; dilution of hazardous substances counts as mixing.","evidenceIds":["e1"]},"conditions":[{"text":"If hazardous waste was mixed unlawfully, it must be separated where technically feasible and necessary to meet art. 17; where separation is not required, the mixture must be treated in a facility permitted under art. 37 to treat it.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"Mixing may be allowed if it follows the conditions of the environmental permit or declaration, respects art. 17 without increasing adverse effects, follows best available techniques and aims to improve the safety of recovery or disposal.","evidenceIds":["e4"]}],"limitations":["Research package rq-66c1fdbe306dc206e4b53e2a2ff91a8a (batch P1-104). Source: Brussels ordinance of 14 June 2012 on waste, Dutch consolidated text (Justel) with amendments up to 18 February 2025 as archived; whether a later amendment changed the quoted wording on 9 December 2026 was not verified.","Which demolition materials are hazardous follows the waste list (art. 10) and annex 3, not this article; asbestos rules are separate (REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740). The exception in § 2 is in practice for permitted installations; whether a site could ever rely on it was not verified. The second and third paragraphs of § 1 were inserted with effect from 22 May 2021.","Research proposition only; no executable rule and not legal advice. Empty claim collections mean nothing was recorded, not that no further conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-waste-ordinance-2012 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-05-22","evidenceIds":["e5"],"note":"Start of the latest added paragraphs of Art. 29 § 1 of the Brussels waste ordinance (separating mixed waste), inserted by the ordinance of 6 May 2021. The ban on mixing itself and § 2 carry no amendment marker, so they applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-42fec2de-ed96-4293-afd9-a796190dd23a

- inputSha256: `497b17ba1a0457ee8c8ef2c024ee01391f3f086035efb1abc44870277619bc80`
- dependencyDigests: `{}`
- passages: brussels-waste-ordinance-2012/p-fd271a235cb26e82f58a86a8 (context), brussels-waste-ordinance-2012/p-aca1393f2d7c7b10b479c5bb (cited), brussels-waste-ordinance-2012/p-b44a1643924adf05c3612ada (cited), brussels-waste-ordinance-2012/p-ca040541fdc651c0d9bf9f56 (context), brussels-brudalex-2016/p-da344e4a8db687faaa2292fa (context), brussels-brudalex-2016/p-3e7cb22a324b8c7f6f9c008c (cited), brussels-brudalex-2016/p-8a8c23d6a792ded19845b76e (cited), brussels-brudalex-2016/p-8965177a059f3d222a656328 (cited), brussels-brudalex-2016/p-cba703c6d50ca7b1812ef74d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-42fec2de-ed96-4293-afd9-a796190dd23a","kind":"obligation","title":"Brussels waste ordinance art. 19, §§ 2-5 and 7: every waste producer or holder must sort its waste under the applicable rules; waste is collected separately where needed and not mixed with waste of different properties; separate collection is compulsory for paper, cardboard, metal, plastic, glass and hazardous household waste, for biowaste from 31 December 2023 and for textiles from 1 January 2025","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-waste-ordinance-2012","passageId":"p-aca1393f2d7c7b10b479c5bb","quote":"Elke producent of houder van afvalstoffen is verplicht zijn afval te sorteren in overeenstemming met de vigerende reglementering."},{"id":"e2","sourceId":"brussels-waste-ordinance-2012","passageId":"p-aca1393f2d7c7b10b479c5bb","quote":"De afvalstoffen worden gescheiden ingezameld indien dit noodzakelijk is om het afvalbeheer conform te stellen met artikelen 6, 17, 21 of 22 en indien het de voorbereiding voor hergebruik, recycling of andere behandelingen voor nuttige toepassing vergemakkelijkt of verbetert.\nZe worden niet gemengd met andere afvalstoffen of materialen die andere eigenschappen hebben."},{"id":"e3","sourceId":"brussels-waste-ordinance-2012","passageId":"p-aca1393f2d7c7b10b479c5bb","quote":"Onder voorbehoud van paragraaf 3 is de gescheiden inzameling verplicht voor :\n1° papier ;\n2° karton ;\n3° metaal ;\n4° plastic ;\n5° glas ;\n6° gevaarlijke huishoudelijke afvalstoffen ;]2\n[3 7° bioafval ;]3\n[4 8° textiel."},{"id":"e4","sourceId":"brussels-waste-ordinance-2012","passageId":"p-aca1393f2d7c7b10b479c5bb","quote":"De Regering bepaalt de regels voor het afvalbeheer en kan de verplichting inzake gescheiden inzameling uitbreiden"},{"id":"e5","sourceId":"brussels-waste-ordinance-2012","passageId":"p-aca1393f2d7c7b10b479c5bb","quote":"De Minister tot wiens bevoegdheid het leefmilieu behoort mag afwijkingen van paragraaf 3 toestaan, mits aan ten minste een van de volgende voorwaarden wordt voldaan :"},{"id":"e6","sourceId":"brussels-waste-ordinance-2012","passageId":"p-b44a1643924adf05c3612ada","quote":"c) gescheiden inzameling is technisch niet haalbaar wanneer rekening wordt gehouden met goede praktijken op het gebied van afvalinzameling ;"},{"id":"e7","sourceId":"brussels-waste-ordinance-2012","passageId":"p-b44a1643924adf05c3612ada","quote":"(3)<ORD 2021-05-06/01, art. 11,c, 008; Inwerkingtreding : 31-12-2023>"},{"id":"e8","sourceId":"brussels-waste-ordinance-2012","passageId":"p-b44a1643924adf05c3612ada","quote":"(4)<ORD 2021-05-06/01, art. 11,c, 008; Inwerkingtreding : 01-01-2025>"},{"id":"e9","sourceId":"brussels-brudalex-2016","passageId":"p-3e7cb22a324b8c7f6f9c008c","quote":"Conform artikel 19 van de ordonnantie afvalstoffen sorteert de afvalstoffenhouder van andere dan huishoudelijke afvalstoffen de volgende stromen:"},{"id":"e10","sourceId":"brussels-brudalex-2016","passageId":"p-3e7cb22a324b8c7f6f9c008c","quote":"5. gevaarlijke afvalstoffen;"},{"id":"e11","sourceId":"brussels-brudalex-2016","passageId":"p-3e7cb22a324b8c7f6f9c008c","quote":"8. metaalafvalstoffen;\n9. houtafvalstoffen;\n10. afvalstoffen van harde kunststoffen;\n11. afvalstoffen van geëxpandeerd polystyreen;\n12. afvalstoffen van plasticfolie andere dan de afvalstoffen bedoeld in punt 1;"},{"id":"e12","sourceId":"brussels-brudalex-2016","passageId":"p-3e7cb22a324b8c7f6f9c008c","quote":"16. puin]1."},{"id":"e13","sourceId":"brussels-brudalex-2016","passageId":"p-3e7cb22a324b8c7f6f9c008c","quote":"De afvalstoffenhouder sorteert de afvalstoffen opgenomen in hoofdstuk 17 van de lijst van afvalstoffen of vervoert ze of laat ze vervoeren naar een toegelaten verwerkingsinrichting voor uitsortering."},{"id":"e14","sourceId":"brussels-brudalex-2016","passageId":"p-8a8c23d6a792ded19845b76e","quote":"De houder van afvalstoffen geproduceerd op bouw- en afbraakwerven die niet meldings- of milieuvergunningsplichtig zijn in de zin van de ordonnantie milieuvergunningen, is niet onderworpen aan de bepalingen van § 1 met uitzondering van de sortering van de gevaarlijke afvalstoffen."},{"id":"e15","sourceId":"brussels-brudalex-2016","passageId":"p-8a8c23d6a792ded19845b76e","quote":"(1)<BESL 2022-06-23/14, art. 1.29, 005; Inwerkingtreding : 08-08-2022>"},{"id":"e16","sourceId":"brussels-brudalex-2016","passageId":"p-8965177a059f3d222a656328","quote":"mogen in dezelfde container of in hetzelfde vervoersmiddel verzameld worden, voor zover deze stromen van elkaar gescheiden worden in verschillende houders.]1"},{"id":"e17","sourceId":"brussels-brudalex-2016","passageId":"p-8965177a059f3d222a656328","quote":"(1)<BESL 2024-10-24/16, art. 1.17, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"Every producer or holder of waste, which on a reading of art. 3 includes a contractor producing construction and demolition waste.","evidenceIds":["e1"]},"action":{"text":"Must sort its waste in accordance with the applicable regulations; waste is collected separately where needed for proper management and is not mixed with other waste or materials with different properties.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Separate collection is compulsory for paper, cardboard, metal, plastic, glass, hazardous household waste, biowaste and textiles, subject to § 3.","evidenceIds":["e3"]},{"text":"The Government sets the waste-management rules and may extend separate collection to other categories; the detailed sorting duties for construction sites are in implementing decrees (such as Brudalex), not in this article.","evidenceIds":["e4"]},{"text":"Brudalex art. 3.7.1, § 1 (wording in force from 8 August 2022 per its footnote) lists sixteen streams that the holder of non-household waste sorts under art. 19, among them hazardous waste, metal, wood, hard plastics, expanded polystyrene, plastic film other than packaging, and rubble (puin). § 2: the holder sorts the waste of chapter 17 of the waste list or takes it, or has it taken, to a permitted treatment installation for sorting.","evidenceIds":["e9","e10","e11","e12","e13","e15"]},{"text":"Brudalex art. 3.7.2 (in force 1 August 2025 per its footnote): the streams of art. 3.7.1, § 1 collected in the Region may be gathered in the same container or vehicle if they are kept apart in separate receptacles.","evidenceIds":["e16","e17"]}],"exceptions":[{"text":"The Minister for the environment may grant derogations from separate collection under § 3 if one of the listed conditions is met, for example where separate collection is technically not feasible given good practice.","evidenceIds":["e5","e6"]},{"text":"Brudalex art. 3.7.1, § 3: the holder of waste produced on construction and demolition sites that are not subject to a declaration or an environmental permit under the environmental permits ordinance is exempt from § 1, except for sorting hazardous waste.","evidenceIds":["e14"]}],"timing":[{"text":"Biowaste was added with effect from 31 December 2023 and textiles from 1 January 2025, per the footnotes.","evidenceIds":["e7","e8"]}],"limitations":["Research package rq-928bceffd63ccb9ba072d955b83e045e (batch P1-104). Source: Brussels ordinance of 14 June 2012 on waste, Dutch consolidated text (Justel) with amendments up to 18 February 2025 as archived; whether a later amendment changed the quoted wording on 9 December 2026 was not verified.","The article does not itself list construction-specific streams (wood, inert rubble, gypsum and so on); Brudalex arts. 3.7.1 and 3.7.2 (archived Justel consolidation brussels-brudalex-2016, text updated to 13 February 2025, with amendments in force 1 August 2025) were read for the follow-up of 10 December 2026 and are recorded above; they set no quantity threshold. Which sites need a declaration or an environmental permit, and so fall outside the § 3 exemption, was not verified, and the European waste list (chapter 17) was not read. Check both before Flie shows a list. § 6 (municipal rigid bins) concerns household collection and was not turned into a claim.","Research proposition only; no executable rule and not legal advice. Empty claim collections mean nothing was recorded, not that no further conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016, brussels-waste-ordinance-2012 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-08-01","evidenceIds":["e17","e8","e15"],"note":"Latest start among the parts this record states: Art. 3.7.2 of Brudalex (streams in one container) from 1 August 2025. Earlier starts: Art. 19 of the waste ordinance from 22 May 2021, biowaste from 31 December 2023, textiles from 1 January 2025, and Art. 3.7.1 § 1 of Brudalex from 8 August 2022. The amending decree is not archived; the date is the one in the Justel footnote."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4300f234-9b3e-4c10-9c26-86d400424d95

- inputSha256: `4a175c4df0339ae57e97b7e8507c070bca05a2d259af17fd1b9ae32eadee8e79`
- dependencyDigests: `{}`
- passages: brussels-waste-ordinance-2012/p-e80ec4e86ee9adcb7f7f60b2 (context), brussels-waste-ordinance-2012/p-e8581e6faa303a044cb509c5 (cited), brussels-waste-ordinance-2012/p-e804fc308c8c5d7b7fc2482e (context), brussels-brudalex-2016/p-a5b24b84b838b0f9c136b737 (cited), brussels-brudalex-2016/p-152c6e95ceb199406b9a64af (cited), brussels-brudalex-2016/p-d613bd655a356f87a7effdec (context), brussels-brudalex-2016/p-b5301b70fd07695cfff023f8 (context), brussels-brudalex-2016/p-894a6a635a0a14272fb854e2 (context), brussels-brudalex-2016/p-672298096b2c5ae3b0be74e2 (cited), brussels-brudalex-2016/p-d4d66be1c7c3a4a29f8f397c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4300f234-9b3e-4c10-9c26-86d400424d95","kind":"reference","title":"Brussels waste ordinance art. 9/1 (inserted with effect from 18 February 2025): the Government may entrust control and traceability of recycled aggregates and excavated soil to registered management organisations that persons seeking end-of-waste status must join; the excavated-soil organisations may decide on technical reports and on transport of excavated soil, issue soil management reports and follow traceability through an electronic platform","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-waste-ordinance-2012","passageId":"p-e8581e6faa303a044cb509c5","quote":"De regering kan bevoegdheden met betrekking tot de controle en traceerbaarheid van afval in de vorm van gerecycleerde granulaten en uitgegraven grond toewijzen aan rechtspersonen, beheersorganisaties genaamd, waar personen die de einde-afvalfase willen verkrijgen zich bij moeten aansluiten."},{"id":"e2","sourceId":"brussels-waste-ordinance-2012","passageId":"p-e8581e6faa303a044cb509c5","quote":"De beheersorganisaties voor gerecycleerde granulaten kunnen de volgende taken uitvoeren:\n- het kwaliteitbeheerssysteem van de uitbaters goedkeuren;\n- periodieke controles uitvoeren;\n- toelatingscertificaten voor de productie van gerecycleerde granulaten afleveren;"},{"id":"e3","sourceId":"brussels-waste-ordinance-2012","passageId":"p-e8581e6faa303a044cb509c5","quote":"De beheersorganisaties voor uitgegraven grond kunnen de volgende taken uitvoeren:\n- een beslissing nemen over technische verslagen;\n- een beslissing nemen over het vervoer van uitgegraven gronden;\n- grond- en granulatenbeheerrapporten afleveren;\n- de opvolging van de traceerbaarheid van verwerkte en uitgewisselde materialen verzekeren."},{"id":"e4","sourceId":"brussels-waste-ordinance-2012","passageId":"p-e8581e6faa303a044cb509c5","quote":"De communicatie en uitwisseling van documenten gebeurt elektronisch, via een digitaal platform dat ter beschikking wordt gesteld door de beheersorganisaties voor gerecycleerde granulaten en uitgegraven gronden."},{"id":"e5","sourceId":"brussels-waste-ordinance-2012","passageId":"p-e8581e6faa303a044cb509c5","quote":"De beheerorganisaties zijn registratieplichtig."},{"id":"e6","sourceId":"brussels-waste-ordinance-2012","passageId":"p-e8581e6faa303a044cb509c5","quote":"Ingevoegd bij ORD 2025-02-13/04, art. 42, 011; Inwerkingtreding : 18-02-2025"},{"id":"e7","sourceId":"brussels-brudalex-2016","passageId":"p-152c6e95ceb199406b9a64af","quote":"Voor de uitvoering van grondwerken en voor het vervoer van gronden of gerecycleerde granulaten met een beoogd gebruik in of op de bodem, is de opdrachtgever voor het vervoer, zoals bepaald in artikel 3.2.7 § 1 en de vervoerder, ingeschreven bij een geregistreerde grondbeheerorganisatie."},{"id":"e8","sourceId":"brussels-brudalex-2016","passageId":"p-152c6e95ceb199406b9a64af","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>"},{"id":"e9","sourceId":"brussels-brudalex-2016","passageId":"p-a5b24b84b838b0f9c136b737","quote":"Het technisch verslag wordt aan de geregistreerde grondbeheerorganisatie overgemaakt, vóór het gebruik van de grond of de gerecycleerde granulaten."},{"id":"e10","sourceId":"brussels-brudalex-2016","passageId":"p-672298096b2c5ae3b0be74e2","quote":"Om in aanmerking te komen voor een registratie als een geregistreerde grondbeheerorganisatie van gerecycleerde granulaten voor het Brussels Hoofdstedelijk Gewest dient de aanvrager een registratie in te dienen."},{"id":"e11","sourceId":"brussels-brudalex-2016","passageId":"p-a5b24b84b838b0f9c136b737","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>"},{"id":"e12","sourceId":"brussels-brudalex-2016","passageId":"p-672298096b2c5ae3b0be74e2","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"The Brussels Government, management organisations for recycled aggregates and for excavated soil, and persons who want waste in the form of recycled aggregates or excavated soil to reach end-of-waste status.","evidenceIds":["e1"]},"action":{"text":"The Government may assign control and traceability powers for recycled aggregates and excavated soil to management organisations, which persons seeking end-of-waste status must join.","evidenceIds":["e1"]},"conditions":[{"text":"Excavated-soil organisations may decide on technical reports and on the transport of excavated soil, issue soil and aggregate management reports and follow the traceability of processed and exchanged materials.","evidenceIds":["e3"]},{"text":"Aggregate organisations may approve operators' quality systems, carry out periodic checks and issue admission certificates for producing recycled aggregates, among other tasks.","evidenceIds":["e2"]},{"text":"Communication and document exchange go electronically through a digital platform provided by the organisations; the organisations must be registered.","evidenceIds":["e4","e5"]},{"text":"Brudalex chapter 9 of title IV (in force 1 August 2025 per its footnotes) uses this power for soils: for earthworks and for transporting soils or recycled aggregates meant for use in or on the soil, the principal for the transport and the transporter are enrolled with a registered soil management organisation (art. 4.9.12, § 1); the technical report goes to that organisation before use (art. 4.9.11, § 3); an organisation applies for registration under art. 4.9.15.","evidenceIds":["e7","e8","e9","e10"]}],"timing":[{"text":"Article inserted by the ordinance of 13 February 2025, in force 18 February 2025 per the footnote.","evidenceIds":["e6"]}],"limitations":["Research package rq-928bceffd63ccb9ba072d955b83e045e (batch P1-104). Source: Brussels ordinance of 14 June 2012 on waste, Dutch consolidated text (Justel) with amendments up to 18 February 2025 as archived; whether a later amendment changed the quoted wording on 9 December 2026 was not verified.","Enabling provision: it says the Government 'kan' (may) assign these powers. Brudalex chapter 9 of title IV (brussels-brudalex-2016, read for the follow-up of 10 December 2026) implements the soil part, see the condition above; which organisations have actually been registered and which platform they run are not in the text and were not verified. The exceptions to the technical report (art. 4.9.11, § 1, for example soil from a parcel not in the soil inventory or only in category 1 with less than 250 m³ excavated) were read but not turned into claims, so whether a given contractor's transport needs enrolment depends on facts Flie does not hold. Compare the Flemish (REG-1cc2f949-a294-424f-92f2-1da01744e317) and Walloon (REG-a72cab9c-7b96-411c-93f5-a0770ae45bca) soil-traceability systems, which are separate instruments.","Research proposition only; no executable rule and not legal advice. Empty claim collections mean nothing was recorded, not that no further conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-08-01","evidenceIds":["e8","e11","e12","e6"],"note":"Latest start among the parts this record states: Arts. 4.9.11, 4.9.12 and 4.9.15 of Brudalex from 1 August 2025. Art. 9/1 of the waste ordinance itself applies from 18 February 2025. The amending decree is not archived; the date is the one in the Justel footnote."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-583680d9-c0ab-4506-bdfe-4987256f825d

- inputSha256: `0a86200cc80e36729a9193abff0b7917d99c08f02f78c9c6cd8f85d58dc624e5`
- dependencyDigests: `{}`
- passages: brussels-waste-ordinance-2012/p-713ab115f12c47c91e1012c6 (context), brussels-waste-ordinance-2012/p-c4807afbed5de3b76dc71944 (cited), brussels-waste-ordinance-2012/p-6851eea2764721a8d88cc797 (context), brussels-brudalex-2016/p-9855cc938a84708e66073f74 (context), brussels-brudalex-2016/p-4aee311ab360c9ed2c1f83c9 (cited), brussels-brudalex-2016/p-08cb072e3683f74841c83075 (cited), brussels-brudalex-2016/p-3d1aff8e368e19fcb750dfea (context)

```json
{"schemaVersion":"1.2.0","id":"lk-583680d9-c0ab-4506-bdfe-4987256f825d","kind":"obligation","title":"Brussels waste ordinance art. 45: producers, collectors, transporters, dealers and brokers of hazardous waste, waste-treatment operators and persons designated by the Government keep a chronological waste register with at least quantity, nature and origin and, where applicable, destination, collection frequency, transport mode and treatment method, keep the data at least five years and produce supporting documents on request","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-waste-ordinance-2012","passageId":"p-c4807afbed5de3b76dc71944","quote":"Worden geacht een afvalstoffenregister bij te houden :"},{"id":"e2","sourceId":"brussels-waste-ordinance-2012","passageId":"p-c4807afbed5de3b76dc71944","quote":"de producenten van gevaarlijke afvalstoffen;"},{"id":"e3","sourceId":"brussels-waste-ordinance-2012","passageId":"p-c4807afbed5de3b76dc71944","quote":"de personen die de Regering aanduidt."},{"id":"e4","sourceId":"brussels-waste-ordinance-2012","passageId":"p-c4807afbed5de3b76dc71944","quote":"Het register vermeldt in chronologische volgorde minstens de volgende elementen :\n1° de hoeveelheid, aard, oorsprong van die afvalstoffen en de hoeveelheid producten en materialen die verkregen zijn door voorbereiding voor hergebruik, recycling of andere handelingen voor nuttige toepassing, en\n2° voor zover van toepassing, bestemming, inzamelingsfrequentie, wijze van vervoer en geplande methode van verwerking van die afvalstoffen."},{"id":"e5","sourceId":"brussels-waste-ordinance-2012","passageId":"p-c4807afbed5de3b76dc71944","quote":"De gegevens van het register worden minstens vijf jaar lang bijgehouden."},{"id":"e6","sourceId":"brussels-waste-ordinance-2012","passageId":"p-c4807afbed5de3b76dc71944","quote":"De bewijsstukken omtrent het beheer van de afvalstoffen worden op verzoek van de bevoegde overheid of van een voorgaande houder overgelegd"},{"id":"e7","sourceId":"brussels-waste-ordinance-2012","passageId":"p-c4807afbed5de3b76dc71944","quote":"De Regering kan de bij paragraaf 1 tot 4 beoogde verplichtingen uitbreiden tot niet-huishoudelijke afvalstoffen die geen gevaarlijke afvalstoffen zijn."},{"id":"e8","sourceId":"brussels-waste-ordinance-2012","passageId":"p-c4807afbed5de3b76dc71944","quote":"De Regering bepaalt het model van het register en kan voorzien dat het nog bijkomende informatie dient te bevatten."},{"id":"e9","sourceId":"brussels-brudalex-2016","passageId":"p-4aee311ab360c9ed2c1f83c9","quote":"Het afvalstoffenregister wordt bijgehouden door:\n1. de afvalstoffenhouder van ander dan huishoudelijk afval voor de afvalstoffen die hij produceert of bezit;"},{"id":"e10","sourceId":"brussels-brudalex-2016","passageId":"p-4aee311ab360c9ed2c1f83c9","quote":"Het afvalstoffenregister bevat, in voorkomend geval:\n1. de traceerbaarheidsdocumenten, en"},{"id":"e11","sourceId":"brussels-brudalex-2016","passageId":"p-4aee311ab360c9ed2c1f83c9","quote":"3. het bewijs van het beheer van ander dan huishoudelijk afval zoals vermeld in artikel 23 paragraaf 4 van de ordonnantie afvalstoffen"},{"id":"e12","sourceId":"brussels-brudalex-2016","passageId":"p-4aee311ab360c9ed2c1f83c9","quote":"ligt ter inzage op de uitbatingszetel"},{"id":"e13","sourceId":"brussels-brudalex-2016","passageId":"p-4aee311ab360c9ed2c1f83c9","quote":"wordt op eenvoudig verzoek aan de overheden die belast zijn met het toezicht voorgelegd."},{"id":"e14","sourceId":"brussels-brudalex-2016","passageId":"p-4aee311ab360c9ed2c1f83c9","quote":"voegt op regelmatige wijze de bewijsdocumenten toe aan het"},{"id":"e15","sourceId":"brussels-brudalex-2016","passageId":"p-08cb072e3683f74841c83075","quote":"(2)<BESL 2024-10-24/16, art. 1.5, 006; Inwerkingtreding : 01-08-2025>"},{"id":"e16","sourceId":"brussels-waste-ordinance-2012","passageId":"p-c4807afbed5de3b76dc71944","quote":"(2)<ORD 2021-05-06/01, art. 25, 008; Inwerkingtreding : 22-05-2021>"}],"actor":{"text":"Among others, producers of hazardous waste (for example a contractor whose demolition produces hazardous waste), collectors, transporters, dealers and brokers of hazardous waste, waste-treatment operators and persons designated by the Government.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Keep a waste register recording in chronological order at least the quantity, nature and origin of the waste and the products obtained by recovery, and where applicable destination, collection frequency, mode of transport and planned treatment method.","evidenceIds":["e1","e4"]},"conditions":[{"text":"The Government sets the model of the register and may require more information.","evidenceIds":["e8"]},{"text":"Supporting documents on waste management are produced at the request of the competent authority or of a previous holder.","evidenceIds":["e6"]},{"text":"Under Brudalex art. 1.7 the register holds, where applicable, the traceability documents and the proof of management of non-household waste referred to in art. 23, § 4 of the ordinance; the holder adds the supporting documents regularly; the register is available for inspection at the operating seat and is produced to the supervising authorities on simple request.","evidenceIds":["e10","e11","e14","e12","e13"]}],"exceptions":[{"text":"The Government may extend the register duties to non-household non-hazardous waste. Brudalex art. 1.7, § 1, 1 does so: the holder of non-household waste keeps a waste register for the waste it produces or holds, hazardous or not.","evidenceIds":["e7","e9"]}],"timing":[{"text":"Register data are kept at least five years.","evidenceIds":["e5"]}],"quantities":[{"text":"Minimum retention: five years.","evidenceIds":["e5"]}],"limitations":["Research package rq-66c1fdbe306dc206e4b53e2a2ff91a8a (batch P1-104). Source: Brussels ordinance of 14 June 2012 on waste, Dutch consolidated text (Justel) with amendments up to 18 February 2025 as archived; whether a later amendment changed the quoted wording on 9 December 2026 was not verified.","Brudalex art. 1.7 (archived Justel consolidation brussels-brudalex-2016, text updated to 13 February 2025) was read for the follow-up of 10 December 2026 and is recorded above; no register model was found in it, and the annual waste report of art. 1.8 (due before 15 March from collectors, dealers, brokers and permitted operators) was read but not turned into a claim. § 2 was replaced with effect from 22 May 2021. A Flie site record of waste removals could support the company's own register but must not be presented as the legal register unless its model is checked.","Research proposition only; no executable rule and not legal advice. Empty claim collections mean nothing was recorded, not that no further conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-waste-ordinance-2012 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-08-01","evidenceIds":["e15","e16"],"note":"Start of the present wording of Art. 1.7 of Brudalex (the register is now the waste and materials register). Art. 45 § 2 of the waste ordinance applies from 22 May 2021; other quoted parts applied earlier, in part in another wording. The amending decree is not archived; the date is the one in the Justel footnote."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8c6b445d-f12e-4aad-af6e-d56410d2124f

- inputSha256: `b046601be1cf34863b00bd7340438caeb96e0952573b16481668e49f3dbcf98b`
- dependencyDigests: `{}`
- passages: brussels-waste-ordinance-2012/p-c4807afbed5de3b76dc71944 (context), brussels-waste-ordinance-2012/p-6851eea2764721a8d88cc797 (cited), brussels-waste-ordinance-2012/p-cb346d00e59f519d6c0ea120 (context), brussels-waste-ordinance-2012/p-75c0b581a9b93328a0154995 (context), brussels-waste-ordinance-2012/p-3b8f94cb458b2d0b28989772 (cited), brussels-waste-ordinance-2012/p-2df0c30a37aee0ecbe453c45 (context), brussels-brudalex-2016/p-7014d11d38f98b9a4337408a (cited), brussels-brudalex-2016/p-0c57958f912cae5e3441d6a4 (cited), brussels-brudalex-2016/p-887e64be3229d9eb1b766b4e (context), brussels-brudalex-2016/p-8d5c30a57414b56fb17ec0c0 (context), brussels-brudalex-2016/p-338f855cc5e11c0f08ac1a33 (cited), brussels-brudalex-2016/p-9c52a37bce94901285631853 (context), eu-waste-shipment-regulation-1013-2006/p-80fda6c2029a4e19f19df35c (context), eu-waste-shipment-regulation-1013-2006/p-1234cc0eedf213a5f7b1124c (cited), eu-waste-shipment-regulation-1013-2006/p-45dd7612e5682776c49a3f80 (context), eu-waste-shipment-regulation-2024-1157/p-5d08b7f2e8df18291425e34c (context), eu-waste-shipment-regulation-2024-1157/p-b0359583b6644b44de92a93e (cited), eu-waste-shipment-regulation-2024-1157/p-ce0337dd67a64af81d18d154 (cited), eu-waste-shipment-regulation-2024-1157/p-888e7ea9f33b2cd601a23d53 (context), eu-waste-shipment-regulation-2024-1157/p-ac33eb32f6e538fc939251cb (context), eu-waste-shipment-regulation-2024-1157/p-a78e2701c43b894d5a50e105 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-8c6b445d-f12e-4aad-af6e-d56410d2124f","kind":"obligation","title":"Brussels waste ordinance arts. 28 and 46: hazardous waste must be traceable from production to final destination; a traceability document must be issued on transfer and receipt of hazardous waste and accompany it during transport, with the data of annex I B of Regulation (EC) No 1013/2006; the Government may add data, set the model and retention period and extend the duty to non-hazardous non-household waste","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-waste-ordinance-2012","passageId":"p-6851eea2764721a8d88cc797","quote":"Een traceerbaarheidsdocument moet afgeleverd worden bij overdracht en ontvangst van gevaarlijke afvalstoffen en dient hen te vergezellen tijdens hun vervoer."},{"id":"e2","sourceId":"brussels-waste-ordinance-2012","passageId":"p-6851eea2764721a8d88cc797","quote":"Dit traceerbaarheidsdocument bevat de toepasselijke gegevens die voorgeschreven worden in bijlage I B van Verordening (EG) nr. 1013/2006."},{"id":"e3","sourceId":"brussels-waste-ordinance-2012","passageId":"p-6851eea2764721a8d88cc797","quote":"De Regering kan met name de bijkomende gegevens bepalen die het traceerbaarheidsdocument daarnaast dient te bevatten, alsook zijn model, zijn bewaartermijn, de gevallen waarin het aan [1 Leefmilieu Brussel]1 moet worden overgedragen en de overdrachtmodaliteiten."},{"id":"e4","sourceId":"brussels-waste-ordinance-2012","passageId":"p-6851eea2764721a8d88cc797","quote":"De Regering kan de in paragraaf 1 bedoelde verplichtingen uitbreiden tot niet-huishoudelijke afvalstoffen die geen gevaarlijke afvalstoffen zijn."},{"id":"e5","sourceId":"brussels-waste-ordinance-2012","passageId":"p-3b8f94cb458b2d0b28989772","quote":"met inbegrip van maatregelen ter waarborging van de traceerbaarheid vanaf de productie tot aan de eindbestemming"},{"id":"e6","sourceId":"brussels-brudalex-2016","passageId":"p-0c57958f912cae5e3441d6a4","quote":"Het traceerbaarheidsdocument voor niet gevaarlijke afvalstoffen bevat minstens de volgende gegevens:"},{"id":"e7","sourceId":"brussels-brudalex-2016","passageId":"p-0c57958f912cae5e3441d6a4","quote":"Aanvullend bij de gegevens van § 1, bevat het traceerbaarheidsdocument voor gevaarlijke afvalstoffen de volgende gegevens:\n1. samenstelling en fysische eigenschappen van de afvalstof;\n2. type en aantal verpakkingen;\n3. speciale instructies voor het vervoer indien van toepassing."},{"id":"e8","sourceId":"brussels-brudalex-2016","passageId":"p-0c57958f912cae5e3441d6a4","quote":"De factuur die de gegevens van vorige paragrafen 1 en 2 bevat, kan gelden als traceerbaarheidsdocument."},{"id":"e9","sourceId":"brussels-brudalex-2016","passageId":"p-0c57958f912cae5e3441d6a4","quote":"In het geval van een grensoverschrijdende overbrenging van afvalstoffen zoals bedoeld in de Verordening (EG) nr. 1013/2006 gelden de door deze verordening opgelegde documenten als traceerbaarheidsdocument in de zin van dit besluit."},{"id":"e10","sourceId":"brussels-brudalex-2016","passageId":"p-7014d11d38f98b9a4337408a","quote":"De traceerbaarheid van afvalstoffen in de zin van artikel 46 van de ordonnantie afvalstoffen wordt gegarandeerd door het traceerbaarheidsdocument. Deze traceerbaarheid is niet van toepassing voor afvalstoffen afkomstig van huishoudens totdat deze worden aanvaard voor inzameling, verwijdering of nuttige toepassing door een vergunde installatie of onderneming."},{"id":"e11","sourceId":"brussels-brudalex-2016","passageId":"p-338f855cc5e11c0f08ac1a33","quote":"vergezelt een voldoende ingevuld traceerbaarheidsdocument steeds het vervoer van afvalstoffen."},{"id":"e12","sourceId":"brussels-brudalex-2016","passageId":"p-338f855cc5e11c0f08ac1a33","quote":"Het traceerbaarheidsdocument, volledig ingevuld, is aanwezig in het vervoersmiddel of kan onmiddellijk ter beschikking gesteld worden van de overheden die belast zijn met het uitvoeren van controles."},{"id":"e13","sourceId":"brussels-brudalex-2016","passageId":"p-338f855cc5e11c0f08ac1a33","quote":"Het traceerbaarheidsdocument wordt ingevuld en ondertekend vóór het vervoer van de afvalstoffen aanvangt, door:\n- de afvalstoffenhouder die zijn eigen afvalstoffen vervoert of laat vervoeren, of\n- de inzamelaar, handelaar of makelaar."},{"id":"e14","sourceId":"eu-waste-shipment-regulation-1013-2006","passageId":"p-1234cc0eedf213a5f7b1124c","quote":"BIJLAGE I B\n[image: Image 5] Tekst van het beeld\nVervoersdocument voor grensoverschrijdende afvaloverbrengingen EU"},{"id":"e15","sourceId":"eu-waste-shipment-regulation-2024-1157","passageId":"p-b0359583b6644b44de92a93e","quote":"1. Verordening (EG) nr. 1013/2006 wordt ingetrokken met ingang van 20 mei 2024.\n2. De bepalingen van Verordening (EG) nr. 1013/2006 blijven evenwel van toepassing tot en met 21 mei 2026, met uitzondering van:"},{"id":"e16","sourceId":"eu-waste-shipment-regulation-2024-1157","passageId":"p-b0359583b6644b44de92a93e","quote":"8. Verwijzingen naar de ingetrokken Verordening (EG) nr. 1013/2006 gelden als verwijzingen naar deze verordening en worden gelezen volgens de concordantietabel in bijlage XIII."},{"id":"e17","sourceId":"eu-waste-shipment-regulation-2024-1157","passageId":"p-ce0337dd67a64af81d18d154","quote":"2. Zij is van toepassing met ingang van 21 mei 2026."},{"id":"e18","sourceId":"eu-waste-shipment-regulation-2024-1157","passageId":"p-a78e2701c43b894d5a50e105","quote":"Bijlage I A, I B en I C | Bijlage I A, I B en I C"}],"actor":{"text":"Whoever hands over or receives hazardous waste, such as a contractor handing hazardous demolition waste to a collector.","evidenceIds":["e1"]},"action":{"text":"A traceability document must be issued on transfer and receipt of hazardous waste and must accompany the waste during transport.","evidenceIds":["e1"]},"conditions":[{"text":"The document contains the applicable data required by annex I B of Regulation (EC) No 1013/2006; the Government may add data and set its model, retention period and when it must be sent to Brussels Environment.","evidenceIds":["e2","e3"]},{"text":"Production, collection, transport, storage and treatment of hazardous waste must include measures ensuring traceability from production to final destination.","evidenceIds":["e5"]},{"text":"Brudalex art. 1.4 sets the minimum data of the traceability document: nine items for any traceability document (§ 1) and, for hazardous waste, also the composition and physical properties of the waste, the type and number of packages and any special transport instructions (§ 2); an invoice carrying these data can serve as the document (§ 3).","evidenceIds":["e6","e7","e8"]},{"text":"Brudalex art. 1.5: a sufficiently completed traceability document always accompanies the transport of waste, apart from the cases of § 2; it is in the vehicle or immediately available to inspectors, and it is completed and signed before transport starts by the holder that transports or has its own waste transported, or by the collector, dealer or broker.","evidenceIds":["e11","e12","e13"]},{"text":"Annex I B of Regulation 1013/2006, to which art. 46 refers, is the movement document for transboundary shipments of waste. For a transboundary shipment Brudalex accepts the documents required by that regulation as the traceability document (art. 1.4, § 5).","evidenceIds":["e14","e9"]}],"exceptions":[{"text":"The Government may extend the duty to non-household non-hazardous waste. Brudalex does so: traceability under art. 46 is ensured by the traceability document, which has its own data list for non-hazardous waste; household waste is outside it until a permitted installation or undertaking accepts it (arts. 1.3 and 1.4, § 1).","evidenceIds":["e4","e10","e6"]}],"timing":[{"text":"Regulation 1013/2006 was repealed from 20 May 2024 but stayed applicable, with exceptions, until 21 May 2026; Regulation (EU) 2024/1157 applies from 21 May 2026, and references to the repealed regulation are read according to its correlation table, which matches annexes I A, I B and I C of the old regulation to annexes I A, I B and I C of the new one.","evidenceIds":["e15","e17","e16","e18"]}],"limitations":["Research package rq-66c1fdbe306dc206e4b53e2a2ff91a8a (batch P1-104). Source: Brussels ordinance of 14 June 2012 on waste, Dutch consolidated text (Justel) with amendments up to 18 February 2025 as archived; whether a later amendment changed the quoted wording on 9 December 2026 was not verified.","Read for the follow-up of 10 December 2026: Brudalex arts. 1.3 to 1.6 (archived Justel consolidation brussels-brudalex-2016, text updated to 13 February 2025), annex I B of Regulation 1013/2006 (eu-waste-shipment-regulation-1013-2006, as published in 2006, not consolidated; the form is image text in the copy) and arts. 85 and 86 and annex XIII of Regulation 2024/1157 (eu-waste-shipment-regulation-2024-1157). Annex I B of Regulation 2024/1157 is only images in the archived copy and was not read, so whether its fields differ from the 2006 form was not verified; art. 46 and Brudalex still name Regulation 1013/2006. The exemptions from carrying the document during transport (art. 1.5, § 2, for example a holder taking at most 500 kg of its own waste to a collection or treatment installation) were read but not detailed. Flie must not generate an official traceability document; it may at most keep a copy or the company's own data alongside it.","Research proposition only; no executable rule and not legal advice. Empty claim collections mean nothing was recorded, not that no further conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-05-21","evidenceIds":["e17","e16"],"note":"Latest start among the parts this record states: Regulation (EU) 2024/1157, through which the reference to annex I B of Regulation (EC) No 1013/2006 is now read, applies from 21 May 2026 (Art. 86(2)). The Brussels rules themselves (Arts. 28 and 46 of the waste ordinance, Arts. 1.3 to 1.5 of Brudalex) applied earlier with the old annex."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bb005969-7580-4afa-8e86-eb018b8e76b0

- inputSha256: `22498c0abaa32ba5be11456722c276080e4250ca210d7d403bbe5e8a9e8f3a03`
- dependencyDigests: `{}`
- passages: brussels-waste-ordinance-2012/p-b4a257fe37633dc841901ebe (context), brussels-waste-ordinance-2012/p-b74e0d4be5c2d23db02d8782 (cited), brussels-waste-ordinance-2012/p-6798378f73b4230128d3f313 (context), brussels-waste-ordinance-2012/p-0254ebff1b769b650af71aff (context), brussels-waste-ordinance-2012/p-4a46553e3fd1127360c1c39d (cited), brussels-waste-ordinance-2012/p-bceab1c04299e90438e73ea3 (context), brussels-waste-ordinance-2012/p-12e113129d88c2774dcda83e (cited), brussels-soil-ordinance-2009/p-b6901288798bbce45a715626 (context), brussels-soil-ordinance-2009/p-40ed65ecf2579212f251d628 (cited), brussels-soil-ordinance-2009/p-d8a88ee85f87c463259b6ade (context), brussels-brudalex-2016/p-e4ebcf4fde990015ae578473 (context), brussels-brudalex-2016/p-ab2132c9a6196180a0d2af90 (cited), brussels-brudalex-2016/p-7bac1a1bcb0ae9756961a79f (cited), brussels-brudalex-2016/p-ef5ecd1f1d70991cfc21d3e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bb005969-7580-4afa-8e86-eb018b8e76b0","kind":"definition","title":"Brussels waste ordinance art. 3, 1°, 4/2°, 7° and 8° and art. 5, 3°: construction and demolition waste is waste produced by construction and demolition activities; whoever's activities produce waste is a waste producer and the producer or the person in possession is the holder; soil in situ, including unexcavated contaminated soil, and buildings permanently connected to the ground fall outside the ordinance","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-waste-ordinance-2012","passageId":"p-b74e0d4be5c2d23db02d8782","quote":"\" afvalstof \" : elke stof of elk voorwerp waarvan de houder zich ontdoet, voornemens is zich te ontdoen of zich moet ontdoen;"},{"id":"e2","sourceId":"brussels-waste-ordinance-2012","passageId":"p-b74e0d4be5c2d23db02d8782","quote":"\" bouw- en sloopafval \" : afvalstoffen die geproduceerd worden door bouw- en sloopwerkzaamheden ;"},{"id":"e3","sourceId":"brussels-waste-ordinance-2012","passageId":"p-b74e0d4be5c2d23db02d8782","quote":"\" afvalstoffenproducent \" : eenieder wiens activiteiten afvalstoffen voortbrengen (eerste producent) of eenieder die voorbehandelingen, vermengingen of andere bewerkingen verricht die leiden tot een wijziging in de aard of de samenstelling van die afvalstoffen;"},{"id":"e4","sourceId":"brussels-waste-ordinance-2012","passageId":"p-b74e0d4be5c2d23db02d8782","quote":"\" afvalstoffenhouder \" : de afvalstoffen-producent dan wel de persoon die de afvalstoffen in zijn bezit heeft;"},{"id":"e5","sourceId":"brussels-waste-ordinance-2012","passageId":"p-b74e0d4be5c2d23db02d8782","quote":"Stedelijk afval omvat niet afval van productie, landbouw, bosbouw, visserij, septische tanks en het riolerings- en zuiveringsstelsel, met inbegrip van zuiveringsslib, afgedankte voertuigen of bouw- en sloopafval."},{"id":"e6","sourceId":"brussels-waste-ordinance-2012","passageId":"p-4a46553e3fd1127360c1c39d","quote":"Art. 5.Deze ordonnantie is niet van toepassing op :"},{"id":"e7","sourceId":"brussels-waste-ordinance-2012","passageId":"p-4a46553e3fd1127360c1c39d","quote":"bodem (in situ) met inbegrip van niet-uitgegraven verontreinigde grond en duurzaam met de bodem verbonden gebouwen;"},{"id":"e8","sourceId":"brussels-waste-ordinance-2012","passageId":"p-12e113129d88c2774dcda83e","quote":"(2)<ORD 2021-05-06/01, art. 2, 008; Inwerkingtreding : 22-05-2021>"},{"id":"e9","sourceId":"brussels-soil-ordinance-2009","passageId":"p-40ed65ecf2579212f251d628","quote":"Om bodemaantasting te voorkomen, legt de Regering de voorwaarden vast voor het gebruik, het transport, de opslag, de behandeling en de traceerbaarheid van uitgegraven en aangevulde grond."},{"id":"e10","sourceId":"brussels-brudalex-2016","passageId":"p-ab2132c9a6196180a0d2af90","quote":"\"grond\": vaste bestanddelen van de bodem, die vrij komen naar aanleiding van ontgravingen of bodembehandeling"},{"id":"e11","sourceId":"brussels-brudalex-2016","passageId":"p-ab2132c9a6196180a0d2af90","quote":"Onverminderd artikel 3, 8° van de ordonnantie afvalstoffen wordt in dit hoofdstuk verstaan onder \"afvalstoffenhouder\", in de aangegeven volgorde:\n1. de opdrachtgever van de grondwerken op de plaats van uitgraving, zoals een bouwheer, een projectontwikkelaar, een houder van zakelijke rechten, of;\n2. de aannemer verantwoordelijk voor de grondwerken op de plaats van uitgraving, of;"},{"id":"e12","sourceId":"brussels-brudalex-2016","passageId":"p-7bac1a1bcb0ae9756961a79f","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"Anyone whose activities produce waste (first producer), or who carries out pre-processing, mixing or other operations changing its nature or composition, is a waste producer; the holder is the producer or the person who has the waste in its possession. A contractor whose site work produces waste appears to fall under the first-producer wording, but this was not verified against case law or guidance.","evidenceIds":["e3","e4"]},"action":{"text":"Defines waste as any substance or object the holder discards, intends to discard or must discard, and construction and demolition waste as waste produced by construction and demolition activities.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Excavated soil: the soil ordinance leaves the conditions for the use, transport, storage, treatment and traceability of excavated and backfilled soil to the Government (art. 72). Brudalex chapter 9 of title IV (inserted with effect from 1 August 2025) covers soil released by excavation and, for that chapter and without prejudice to art. 3, 8° of this ordinance, names as waste holder, in that order, the principal of the earthworks at the excavation site (such as the building owner), then the contractor responsible for the earthworks, then others.","evidenceIds":["e9","e10","e11","e12"]}],"exceptions":[{"text":"The ordinance does not apply to soil in situ, including unexcavated contaminated soil, or to buildings permanently connected to the ground; excavated soil is therefore not excluded by this point.","evidenceIds":["e6","e7"]},{"text":"Construction and demolition waste is excluded from the definition of municipal waste (stedelijk afval).","evidenceIds":["e5"]}],"timing":[{"text":"The definition of construction and demolition waste (4/2°), marked [2 ...]2, was inserted by the ordinance of 6 May 2021, in force 22 May 2021 per the footnote of art. 3.","evidenceIds":["e8"]}],"limitations":["Research package rq-928bceffd63ccb9ba072d955b83e045e (batch P1-104). Source: Brussels ordinance of 14 June 2012 on waste, Dutch consolidated text (Justel) with amendments up to 18 February 2025 as archived; whether a later amendment changed the quoted wording on 9 December 2026 was not verified.","The definition of construction and demolition waste was inserted by a later amendment (marked [2 ...]2 in the consolidated text); its footnote (in the next passage of art. 3) gives 22 May 2021. Read for the follow-up of 10 December 2026: soil ordinance art. 72 (brussels-soil-ordinance-2009, Justel consolidation updated to 12 May 2021) and Brudalex art. 4.9.1 (brussels-brudalex-2016). The rest of Brudalex chapter 9 (technical report, transport authorisation through a registered soil management organisation, arts. 4.9.10 to 4.9.14) and other duties in the soil ordinance (for example art. 13, § 6: an exploratory soil investigation when soil pollution is found while preparing or carrying out excavation works, at the expense of whoever carries them out or has them carried out) were read but not turned into claims here. How the Brudalex order of waste holders relates to the producer and holder definitions above was not settled.","Research proposition only; no executable rule and not legal advice. Empty claim collections mean nothing was recorded, not that no further conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-08-01","evidenceIds":["e12","e8"],"note":"Latest start among the parts this record states: Art. 4.9.1 of Brudalex (soil and its holders) from 1 August 2025. The definition of construction and demolition waste in Art. 3, 4/2° of the waste ordinance applies from 22 May 2021; the other definitions applied earlier. The amending decree is not archived; the date is the one in the Justel footnote."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-09b3e1a7-e16a-4db8-9ac3-d0a3b7c10007

- inputSha256: `3d46a6ef0cbd78732d1b7c17cdb16e8090b9f0f0524a7e0b0f190edd4db74ad4`
- dependencyDigests: `{"lk-a13f7e82-e16a-4db8-9ac3-d0a3b7c10005": "95a1c81bc33f85c6049ecaf42e3e129a90c3f582754decac0f80ecf2092bac3f"}`
- passages: eu-f-gas-regulation-2024-573/p-85384a4d0134cd79db2920c0 (context), eu-f-gas-regulation-2024-573/p-d02b3ed320151f62d82ea898 (cited), eu-f-gas-regulation-2024-573/p-d683eef18976729a43ce29ed (cited), eu-f-gas-regulation-2024-573/p-4950824e32a38882a68b9c0c (context), eu-f-gas-regulation-2024-573/p-746bc4119f4312cbc71dfbb0 (cited), eu-f-gas-regulation-2024-573/p-b417e7a7994f83a2f9fc73a9 (context), eu-f-gas-regulation-2024-573/p-b60938ae851225d69f19cce3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-09b3e1a7-e16a-4db8-9ac3-d0a3b7c10007","kind":"obligation","title":"Precharged equipment independent audit","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d02b3ed320151f62d82ea898","quote":"Indien fluorkoolwaterstoffen in de in lid 1 vermelde producten of apparatuur niet vóór het vullen van de producten of apparatuur in de handel zijn gebracht, zorgen de importeurs van die producten of apparatuur er met ingang van 30 april 2025 en vervolgens elk jaar voor dat de nauwkeurigheid van de documentatie, de conformiteitsverklaring en de waarheidsgetrouwheid van hun verslag op grond van artikel 26, lid 7, voor het voorafgaande kalenderjaar, met een redelijke mate van zekerheid, door een onafhankelijke, in het F-gasportaal geregistreerde auditor wordt bevestigd."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-746bc4119f4312cbc71dfbb0","quote":"de vrijgave door de douane voor vrij verkeer in de Unie of het voor het eerst in de Unie, al dan niet tegen betaling, leveren of beschikbaar stellen aan een andere persoon, of het gebruik van geproduceerde stoffen of van vervaardigde producten of apparatuur, voor eigen gebruik;"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d683eef18976729a43ce29ed","quote":"Dit artikel is niet van toepassing op ondernemingen die per jaar minder dan 10 ton CO2-equivalent aan fluorkoolwaterstoffen in de in lid 1 vermelde producten of apparatuur in de handel brengen."},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d02b3ed320151f62d82ea898","quote":"De onafhankelijke auditor is:"},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d02b3ed320151f62d82ea898","quote":"ofwel erkend op grond van Richtlijn 2003/87/EG van het Europees Parlement en de Raad"},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d02b3ed320151f62d82ea898","quote":"overeenkomstig de wetgeving van de betrokken lidstaat geaccrediteerd om financiële staten te verifiëren."}],"actor":{"text":"Importer of Article 19(1) products or equipment where the HFCs were not placed on the market before charging.","evidenceIds":["e1"]},"action":{"text":"Obtain independent F-gas-portal registered auditor confirmation with reasonable assurance of documentation, declaration and Article 26(7) report for preceding calendar year.","evidenceIds":["e1"]},"conditions":[{"text":"The undertaking imports covered pre-charged products or equipment, and the HFCs were not placed on the market before charging; Article 19(6) applies separately.","evidenceIds":["e1","e3","e2"]},{"text":"Independent auditor must be registered in the F-gas Portal and accredited under Directive 2003/87/EC or under Member State law for verification of financial statements.","evidenceIds":["e1","e4","e5","e6"]}],"exceptions":[{"text":"Article 19(6): Article 19 is inapplicable when the undertaking places less than 10 tonnes CO2-equivalent of HFCs in Article 19(1) products or equipment on the market per year; exactly 10 tonnes is not exempt. This does not exempt other F-gas obligations.","evidenceIds":["e3"]}],"timing":[{"text":"From 30 April 2025 and annually thereafter.","evidenceIds":["e1"]}],"limitations":["Conditional relevance: an HVAC/construction undertaking may itself be the relevant importer, manufacturer, first placer or supplier; its business sector alone does not establish that role. Ordinary installation of equipment already lawfully placed on the EU market does not by itself trigger first-placement/import obligations. Verify the actual transaction, product and operator role; no default legal compliance determination.","Source basis: Regulation (EU) 2024/573, archived Dutch text; official EUR-Lex https://eur-lex.europa.eu/eli/reg/2024/573/oj and Commission stakeholder guidance https://climate.ec.europa.eu/areas-action/fluorinated-greenhouse-gases/stakeholder-obligations/f-gases-equipment-and-products_en. Research only; independent review and any subsequent amendments remain to be checked.","Distinguish Article 19(3) verification from the Article 26(7) report submission threshold of 1,000 tonnes CO2-equivalent; do not infer a report submission below that threshold merely from this proposition."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-30","evidenceIds":["e1"],"note":"First date of the audit duty in Art. 19(3) of Regulation (EU) 2024/573: from 30 April 2025 and every year after that, for the preceding calendar year."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"DEPENDS_ON","target":"lk-a13f7e82-e16a-4db8-9ac3-d0a3b7c10005","evidenceIds":["e3"],"note":"Article 19(1) covered product and quota scope is a prerequisite."}]}
```

## lk-1bc493f0-0c9d-4ad2-91b5-ade8b4e1000a

- inputSha256: `0ea59180db156ff1297daa09d9a8a3b5fae800c7beefb7ef1cdb74ce94931abe`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-2ac496983029ac0ca5674d0f (context), eu-f-gas-regulation-2024-573/p-c435cb474bc7423307c85687 (cited), eu-f-gas-regulation-2024-573/p-2f0fca0f4b54f5ff5442746b (context), eu-f-gas-regulation-2024-573/p-e7c29188ad0368c69169cf2c (context), eu-f-gas-regulation-2024-573/p-5f7515f155a04f1275352373 (cited), eu-f-gas-regulation-2024-573/p-746bc4119f4312cbc71dfbb0 (context), eu-f-gas-regulation-2024-573/p-b417e7a7994f83a2f9fc73a9 (cited), eu-f-gas-regulation-2024-573/p-f763ed612c1144db7bea341e (context), eu-f-gas-regulation-2024-573/p-e618dbead0a7d42b62a6950f (context), eu-f-gas-regulation-2024-573/p-a4b0924c5eed93d4a4666145 (cited), eu-f-gas-regulation-2024-573/p-f6681088731e18249f2fa385 (context), eu-f-gas-regulation-2024-573/p-bb6ddc02ae00df48cda1a69b (context), eu-f-gas-regulation-2024-573/p-aede859d3e3f2c056252a737 (cited), eu-f-gas-regulation-2024-573/p-16d9ceef39b619d073b25fd1 (context), eu-fgas-implementing-regulation-2024-2174/p-9d4f8da5bfe614899bc4b913 (context), eu-fgas-implementing-regulation-2024-2174/p-3a758adf06bbdb4cdbf11689 (cited), eu-fgas-implementing-regulation-2024-2174/p-a95ba172530ad213f7610933 (context), eu-fgas-implementing-regulation-2024-2174/p-692390ba3bcf9911582bb177 (context), eu-fgas-implementing-regulation-2024-2174/p-62031023779d41f1c6699372 (cited), eu-fgas-implementing-regulation-2024-2174/p-8752c0371a1de95b4db71b6a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1bc493f0-0c9d-4ad2-91b5-ade8b4e1000a","kind":"obligation","title":"F-gas label on containers of reclaimed or recycled gas","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-c435cb474bc7423307c85687","quote":"Houders die de in de bijlagen I en II vermelde geregenereerde of gerecyclede gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de stof is geregenereerd of gerecycled."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-c435cb474bc7423307c85687","quote":"In het geval van regeneratie wordt informatie over het nummer van de partij en de naam en het adres van de regeneratie-inrichting in de Unie vermeld."},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-5f7515f155a04f1275352373","quote":"Producten en apparatuur die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, worden alleen in de handel gebracht, verder geleverd of aangeboden aan andere personen als zij voorzien zijn van een etiket."},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-5f7515f155a04f1275352373","quote":"alle houders van gefluoreerde broeikasgassen;"},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-b417e7a7994f83a2f9fc73a9","quote":"“houder”: een recipiënt die in de eerste plaats is ontworpen voor het vervoer of de opslag van gefluoreerde broeikasgassen;"},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-a4b0924c5eed93d4a4666145","quote":"Artikel 12 en artikel 17, lid 5, zijn van toepassing met ingang van 1 januari 2025."},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aede859d3e3f2c056252a737","quote":"Artikel 12 van Verordening (EU) nr. 517/2014 zoals van toepassing op 10 maart 2024 blijft van toepassing tot en met 31 december 2024."},{"id":"e8","sourceId":"eu-fgas-implementing-regulation-2024-2174","passageId":"p-3a758adf06bbdb4cdbf11689","quote":"“100 % gerecycled” voor in de bijlagen I en II bij Verordening (EU) 2024/573 vermelde gerecyclede gefluoreerde broeikasgassen die geen nieuw geproduceerde stoffen bevatten;"},{"id":"e9","sourceId":"eu-fgas-implementing-regulation-2024-2174","passageId":"p-3a758adf06bbdb4cdbf11689","quote":"“100 % geregenereerd” voor in de bijlagen I en II bij Verordening (EU) 2024/573 vermelde geregenereerde gefluoreerde broeikasgassen die geen nieuw geproduceerde stoffen bevatten, of, in het geval van mengsels, de vermelding dat het toegevoegde aandeel nieuw geproduceerde stoffen, om de mengselsamenstelling aan te passen, niet meer dan 10 % van de massa van het mengsel uitmaakt;"},{"id":"e10","sourceId":"eu-fgas-implementing-regulation-2024-2174","passageId":"p-3a758adf06bbdb4cdbf11689","quote":"moet de informatie bedoeld in artikel 12, leden 3, 5 en 7 tot en met 15, van Verordening (EU) 2024/573, naargelang het geval, worden vermeld in de rubriek voor aanvullende informatie op het in artikel 25 van Verordening (EG) nr. 1272/2008 bedoelde etiket."},{"id":"e11","sourceId":"eu-fgas-implementing-regulation-2024-2174","passageId":"p-62031023779d41f1c6699372","quote":"Zij is van toepassing met ingang van 1 januari 2025."}],"actor":{"text":"Undertaking that places on the market, further supplies or offers to other persons containers ('houders': receptacles designed primarily for transporting or storing F-gases, Art. 3(10)) holding reclaimed or recycled F-gases listed in Annex I or II. Art. 12(7) is worded passively and names no duty-bearer; the responsible party follows from Art. 12(1), which allows all F-gas containers to be placed on the market, further supplied or offered to other persons only when labelled.","evidenceIds":["e1","e3","e4","e5"]},"action":{"text":"Supply or offer such a container only with a label stating that the substance is reclaimed or recycled; for reclaimed gas the label also states the batch number and the name and address of the reclamation facility in the Union.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The container holds reclaimed or recycled F-gas listed in Annex I or II; containers of other gas fall under the other paragraphs of Art. 12, not this one.","evidenceIds":["e1"]},{"text":"The container is placed on the market, further supplied or offered to another person (Art. 12(1), point g). The text does not state a labelling duty for an installer's own recovery container that is never supplied or offered to anyone.","evidenceIds":["e3","e4"]},{"text":"Label wording under Commission Implementing Regulation (EU) 2024/2174, Art. 1(7): '100 % gerecycled' for recycled Annex I or II gas containing no newly produced substances; '100 % geregenereerd' for reclaimed gas containing no newly produced substances or, for mixtures, the statement that the newly produced share added to adjust the composition does not exceed 10 % of the mixture's mass. Where the container must also be labelled under Regulation (EC) No 1272/2008, this information goes in the supplementary-information section of that label (Art. 1(6)).","evidenceIds":["e8","e9","e10","e11"]}],"timing":[{"text":"Art. 12 of Regulation (EU) 2024/573 applies from 1 January 2025 (Art. 38); for facts up to and including 31 December 2024, Art. 12 of Regulation (EU) No 517/2014 as applicable on 10 March 2024 continued to apply (Art. 37(2)). Implementing Regulation (EU) 2024/2174 applies from 1 January 2025.","evidenceIds":["e6","e7","e11"]}],"limitations":["Regulation (EU) No 517/2014 is not archived; the content of its Art. 12 for facts before 2025 is not stated here. Implementing Regulation (EU) 2025/1870 corrects only the Polish version of 2024/2174 and does not change the Dutch text. Compliant labelling does not authorise the use of the gas for servicing; the Art. 13 servicing bans and their reclaimed/recycled-gas derogations are separate records.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions.","LR5 improvement 2026-12-16: actor rebuilt: 'houders' are containers (Art. 3(10)), not persons; the duty-bearer is the undertaking placing on the market, further supplying or offering the container (Art. 12(1)(g)). Added the Art. 38 / Art. 37(2) application dates and the Implementing Regulation (EU) 2024/2174 label wording. Review reset because the digest changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e6","e11"],"note":"Art. 12 of Regulation (EU) 2024/573 (Art. 38) and Implementing Regulation (EU) 2024/2174 (Art. 3) both apply from 1 January 2025. Until then Art. 12 of Regulation (EU) No 517/2014 applied. Part of the quoted Dutch text comes from a later corrigendum, read as correcting the text from the start."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1fb258ce-9db7-4d54-a9d9-b15f1ac30f9e

- inputSha256: `c983bffad4e88c3033a775801a51576c3e429f66513e6c7d45feed1ef0dce002`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-dc213f520dbafc20b312bb1a (context), eu-f-gas-regulation-2024-573/p-0510d2333c24008666f55ff0 (cited), eu-f-gas-regulation-2024-573/p-68c90cf2a98151712327a058 (cited), eu-f-gas-regulation-2024-573/p-94a5840cd3e622a298e83846 (context), eu-f-gas-regulation-2024-573/p-bfdb7b5ee6d9eb4e26422b59 (cited), eu-f-gas-regulation-2024-573/p-148573fc74f6737e62e4608b (context), eu-f-gas-regulation-2024-573/p-f3487d3d62031ab0afd03a52 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1fb258ce-9db7-4d54-a9d9-b15f1ac30f9e","kind":"obligation","title":"Regulation (EU) 2024/573, Art. 8(8), first sentence: from 1 January 2025 building owners and contractors must avoid emissions as far as possible when foam panels containing listed F-gases are removed during renovation, refurbishment or demolition, by ensuring that the gases are destroyed","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-0510d2333c24008666f55ff0","quote":"Vanaf 1 januari 2025 zorgen eigenaren van gebouwen en aannemers ervoor dat emissies zo veel mogelijk worden vermeden tijdens renovatie-, opknap- of sloopwerkzaamheden die gepaard gaan met de verwijdering van schuimpanelen die schuimen met in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen bevatten, door ervoor te zorgen dat die gassen bij het hanteren van de schuimen of de gassen worden vernietigd."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-bfdb7b5ee6d9eb4e26422b59","quote":"een structuur bestaande uit lagen die een schuim en een aan één of beide zijden gehecht onbuigzaam materiaal, zoals hout of metaal, bevat;"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-68c90cf2a98151712327a058","quote":"In deel 1 van bijlage I opgenomen gefluoreerde broeikasgassen, en producten en apparatuur die dergelijke gassen bevatten, mogen alleen worden vernietigd met behulp van de door de partijen bij het protocol goedgekeurde vernietigingstechnologieën."},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-68c90cf2a98151712327a058","quote":"Andere gefluoreerde broeikasgassen waarvoor nog geen vernietigingstechnologie is goedgekeurd, mogen alleen worden vernietigd met behulp van een vernietigingstechnologie die in overeenstemming is met het Unierecht en het nationale recht inzake afvalstoffen en op voorwaarde dat is voldaan aan de aanvullende vereisten uit hoofde van dat recht."},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-0510d2333c24008666f55ff0","quote":"de verwijdering van schuimen in gelamineerde platen die zijn aangebracht in holle ruimten of opgebouwde structuren"},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-bfdb7b5ee6d9eb4e26422b59","quote":"een schuimplaat die is bedekt met een dunne laag van een buigzaam materiaal, zoals kunststof."}],"actor":{"text":"Building owners and contractors","evidenceIds":["e1"]},"action":{"text":"Must ensure that emissions are avoided as far as possible during the works, by ensuring that the gases are destroyed when the foams or the gases are handled.","evidenceIds":["e1"]},"conditions":[{"text":"Renovation, refurbishment or demolition works that involve the removal of foam panels.","evidenceIds":["e1"]},{"text":"The panels contain foam with fluorinated greenhouse gases listed in Annex I or in section 1 of Annex II.","evidenceIds":["e1"]},{"text":"A 'foam panel' is a structure made of layers containing a foam and a rigid material, such as wood or metal, bonded to one or both sides (Art. 3(45)). Foam in laminated boards (foam boards covered with a thin layer of flexible material such as plastic, Art. 3(46)) installed in cavities or built-up structures falls under the separate Art. 8(9).","evidenceIds":["e2","e5","e6"]},{"text":"Destruction technology (Art. 8(11)): gases listed in section 1 of Annex I, and products containing them, may be destroyed only with technologies approved by the parties to the Montreal Protocol. Other fluorinated greenhouse gases for which no technology has yet been approved may be destroyed only with a technology that complies with EU and national waste law, and only if the additional requirements of that law are met.","evidenceIds":["e3","e4"]}],"timing":[{"text":"From 1 January 2025.","evidenceIds":["e1"]}],"limitations":["Art. 8(8) names building owners and contractors together. It does not divide the duty between them; how it is shared in a given project is UNKNOWN on the archived text.","If the gases are recovered, only appropriately qualified natural persons may do so: see lk-dbd04af8-35d7-4267-9245-3ef7dd3a459a. Art. 8(8) does not say what may be done with recovered gas other than destruction.","The documentation rule for technically infeasible removal stands in Art. 8(9), second subparagraph, and refers to the foams of that paragraph (lk-3e2d71a9-a16b-46c8-8d3f-7c9e24b10005). Art. 8(8) contains no such rule.","Which gas a given panel contains, and which destruction technologies the parties to the Protocol have approved, are facts outside the archived text. Waste-law duties for the removed panels are not covered here.","Read in the archived Dutch consolidation of Regulation (EU) 2024/573 (with corrigenda; Art. 8(8) carries the marker C1); the English wording is a translation. Other language versions, the authentic Official Journal text, later amendments and Belgian or regional implementation were not checked.","Research proposition, not an executable rule. Empty claim lists do not establish that no other condition or exception exists."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1"],"note":"Art. 8(8) of Regulation (EU) 2024/573 names 1 January 2025 as the start of this duty. Part of the quoted Dutch text comes from a later corrigendum, read as correcting the text from the start."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-5bc8d274-a16b-46c8-8d3f-7c9e24b10004","evidenceIds":["e1"],"note":"Art. 8(8), first sentence, split from the composite record."}]}
```

## lk-25e3b817-a39d-4c72-9b56-8e21d4f9a00f

- inputSha256: `57f8f345fb5f93cef2bc13c5a8c68cebd403c3cbb0da81b17c8ba0b4761187d6`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-17ce83cbc9f52e6225dd42b1 (context), eu-f-gas-regulation-2024-573/p-aedb66dee82941a2b87665ca (cited), eu-f-gas-regulation-2024-573/p-b74e06c07974f48e5ea039e4 (cited), eu-f-gas-regulation-2024-573/p-650d8dfae9dcaf59c01ba7ad (context), eu-f-gas-regulation-2024-573/p-16d9ceef39b619d073b25fd1 (context), eu-f-gas-regulation-2024-573/p-e618dbead0a7d42b62a6950f (cited), eu-f-gas-regulation-2024-573/p-a4b0924c5eed93d4a4666145 (context), eu-f-gas-regulation-2024-573/p-f1055edd3618261bf07314fa (cited), eu-f-gas-regulation-2024-573/p-37071a52c57f269fbb12b69f (context), eu-f-gas-regulation-2024-573/p-2403ea37ed29be57553878f1 (context), eu-f-gas-regulation-2024-573/p-c1b6e3833a87b55fcf168b8b (cited), eu-f-gas-regulation-2024-573/p-f3aba5e9c3385bb734a1b8d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-25e3b817-a39d-4c72-9b56-8e21d4f9a00f","kind":"obligation","title":"F-gas equipment register","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aedb66dee82941a2b87665ca","quote":"Exploitanten van apparatuur die op grond van artikel 5, lid 1, op lekken moet worden gecontroleerd, houden voor elke daaronder vallende apparatuur een register bij met daarin de volgende gegevens:"},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aedb66dee82941a2b87665ca","quote":"de datums waarop de uit hoofde van artikel 5, lid 1, controles zijn uitgevoerd en de resultaten daarvan, alsook de datums en resultaten van eventuele reparaties van lekken;"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aedb66dee82941a2b87665ca","quote":"de hoeveelheid en het type gassen die de apparatuur bevat, waarbij de tijdens de installatie toegevoegde hoeveelheid afzonderlijk wordt vermeld, indien van toepassing;"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aedb66dee82941a2b87665ca","quote":"de hoeveelheden gassen die tijdens onderhoud en service of als gevolg van lekkage worden toegevoegd, waaronder de datum van die toevoeging;"},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aedb66dee82941a2b87665ca","quote":"de hoeveelheid teruggewonnen gassen;"},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aedb66dee82941a2b87665ca","quote":"indien gassen worden toegevoegd, de hoeveelheid en het type van die gassen en of die gerecycled of geregenereerd zijn, met de naam en het adres van het recycling- of regeneratiebedrijf in de Unie en, waar van toepassing, het certificeringsnummer;"},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aedb66dee82941a2b87665ca","quote":"de identiteit van de onderneming die de apparatuur heeft geïnstalleerd, geservicet, onderhouden en, indien van toepassing, teruggewonnen, gerepareerd, op lekken gecontroleerd of buiten dienst gesteld, met inbegrip van, indien van toepassing, het nummer van het certificaat, en indien de onderneming die verantwoordelijk is voor de uitvoering van die activiteiten een rechtspersoon is, zowel de identificatiegegevens van de onderneming als van de natuurlijke persoon die de activiteiten uitvoert;"},{"id":"e8","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aedb66dee82941a2b87665ca","quote":"indien de apparatuur buiten dienst is gesteld, de maatregelen die zijn genomen om de gassen terug te winnen en te verwijderen."},{"id":"e9","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aedb66dee82941a2b87665ca","quote":"Tenzij de in lid 1 bedoelde gegevens in een door de bevoegde autoriteiten opgezette databank worden opgenomen, gelden de volgende regels:"},{"id":"e10","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-b74e06c07974f48e5ea039e4","quote":"de in lid 1 bedoelde exploitanten bewaren gedurende ten minste vijf jaar de in dat lid bedoelde gegevens;"},{"id":"e11","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-b74e06c07974f48e5ea039e4","quote":"De in lid 1 bedoelde gegevens worden op verzoek ter beschikking gesteld van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie."},{"id":"e12","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-e618dbead0a7d42b62a6950f","quote":"Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie"},{"id":"e13","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-f1055edd3618261bf07314fa","quote":"(PB L 573 van 20.2.2024, blz. 1)"},{"id":"e14","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-c1b6e3833a87b55fcf168b8b","quote":"wordt met ingang vanaf 11 maart 2024 voor onbepaalde tijd aan de Commissie toegekend."}],"actor":{"text":"Operator of equipment requiring leak checks under Article 5(1)","evidenceIds":["e1","e2"]},"action":{"text":"Keep, for each unit of that equipment, a register containing: (a) the quantity and type of gas in the equipment, with the quantity added at installation stated separately where applicable; (b) quantities added during maintenance, servicing or because of leakage, with the date; (c) the quantity recovered; (d) where gas is added, its quantity and type and whether it is recycled or reclaimed, with the name and address of the recycling or reclamation undertaking in the Union and, where applicable, its certificate number; (e) the identity of the undertaking that installed, serviced, maintained and, where applicable, recovered, repaired, leak-checked or decommissioned the equipment, with its certificate number where applicable and, for a legal person, the identification of both the undertaking and the natural person who did the work; (f) the dates and results of the Art. 5(1) checks and of any leak repairs; (g) on decommissioning, the measures taken to recover and dispose of the gas.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]},"conditions":[{"text":"The equipment must be leak-checked under Art. 5(1); equipment not subject to Art. 5(1) checks does not trigger this register.","evidenceIds":["e1"]}],"exceptions":[{"text":"The five-year retention and availability rules of Art. 7(2) do not apply where the Art. 7(1) data are entered in a database set up by the competent authorities.","evidenceIds":["e9"]}],"timing":[{"text":"The operator keeps the register data for at least five years and makes them available on request to the competent authority of the Member State concerned or to the Commission (Art. 7(2)).","evidenceIds":["e9","e10","e11"]}],"limitations":["The Art. 5(1) leak-check thresholds are a separate record; the copy that the servicing undertaking must keep under Art. 7(2)(b) is lk-b7a910cd-e25a-4b13-8c40-8df9b31c000d. Whether a Belgian or regional competent-authority database within Art. 7(2) exists is not established here. https://eur-lex.europa.eu/eli/reg/2024/573/oj","Research draft from assigned archived passage; independently check complete surrounding provisions and applicability. Empty arrays do not assert absence of conditions or exceptions.","LR5 improvement 2026-12-16: register content moved from the condition into the action and every Art. 7(1)(a)-(g) item quoted; added the operator's Art. 7(2)(a) five-year retention, availability on request and the competent-authority database exception. Review reset because the digest changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-03-11","evidenceIds":["e12","e13","e14"],"note":"Entry into force of Regulation (EU) 2024/573: the twentieth day after its publication on 20 February 2024 (Art. 38), which Art. 32(2) confirms as 11 March 2024. Art. 38 sets no later date for Art. 7. Similar rules of the earlier Regulation (EU) No 517/2014 were not checked. Under Art. 5(5), some mobile equipment is exempt from leak checks until 12 March 2027, so the register covers it only after that."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2afc098e-a8d1-42b7-9c3e-ace8f13b0005

- inputSha256: `7b19847897bd785a333f5a5e22d30a6ac1bf25144c18beb4e1b05bda7b87af9f`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-72af2cdf20072e9576b288ef (context), eu-f-gas-regulation-2024-573/p-d86417ec4d5d718aa243d0c4 (cited), eu-f-gas-regulation-2024-573/p-e7c29188ad0368c69169cf2c (context), eu-f-gas-regulation-2024-573/p-4950824e32a38882a68b9c0c (context), eu-f-gas-regulation-2024-573/p-746bc4119f4312cbc71dfbb0 (cited), eu-f-gas-regulation-2024-573/p-b417e7a7994f83a2f9fc73a9 (context), eu-f-gas-regulation-2024-573/p-16d9ceef39b619d073b25fd1 (context), eu-f-gas-regulation-2024-573/p-e618dbead0a7d42b62a6950f (cited), eu-f-gas-regulation-2024-573/p-a4b0924c5eed93d4a4666145 (context), eu-f-gas-regulation-2024-573/p-f1055edd3618261bf07314fa (cited), eu-f-gas-regulation-2024-573/p-37071a52c57f269fbb12b69f (context), eu-f-gas-regulation-2024-573/p-2403ea37ed29be57553878f1 (context), eu-f-gas-regulation-2024-573/p-c1b6e3833a87b55fcf168b8b (cited), eu-f-gas-regulation-2024-573/p-f3aba5e9c3385bb734a1b8d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2afc098e-a8d1-42b7-9c3e-ace8f13b0005","kind":"obligation","title":"F-gas refillable container return arrangement","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d86417ec4d5d718aa243d0c4","quote":"Ondernemingen die navulbare houders voor gefluoreerde broeikasgassen in de handel brengen, leggen een conformiteitsverklaring over, met inbegrip van bewijs waaruit blijkt dat er bindende regelingen zijn ingevoerd voor het terugzenden van die houders met het oog op navulling, waarbij met name de relevante actoren worden geïdentificeerd, met vermelding van hun verplichtingen en de desbetreffende logistieke regelingen."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-746bc4119f4312cbc71dfbb0","quote":"de vrijgave door de douane voor vrij verkeer in de Unie of het voor het eerst in de Unie, al dan niet tegen betaling, leveren of beschikbaar stellen aan een andere persoon, of het gebruik van geproduceerde stoffen of van vervaardigde producten of apparatuur, voor eigen gebruik;"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d86417ec4d5d718aa243d0c4","quote":"De in de eerste alinea bedoelde ondernemingen bewaren de conformiteitsverklaring gedurende een periode van ten minste vijf jaar vanaf het in de handel brengen van de navulbare houders voor gefluoreerde broeikasgassen en stellen die verklaring op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie."},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d86417ec4d5d718aa243d0c4","quote":"Die regelingen worden bindend gemaakt voor de distributeurs van de navulbare houders voor gefluoreerde broeikasgassen aan eindgebruikers."},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-e618dbead0a7d42b62a6950f","quote":"Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie"},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-f1055edd3618261bf07314fa","quote":"(PB L 573 van 20.2.2024, blz. 1)"},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-c1b6e3833a87b55fcf168b8b","quote":"wordt met ingang vanaf 11 maart 2024 voor onbepaalde tijd aan de Commissie toegekend."}],"actor":{"text":"Undertaking placing refillable F-gas containers on market","evidenceIds":["e1"]},"action":{"text":"Provide a declaration of conformity including evidence that binding arrangements are in place for returning the containers for refilling, identifying the relevant actors, their obligations and the logistics; those arrangements are to be made binding on the distributors who supply the refillable containers to end users (Art. 11(4) is passive on who makes them binding).","evidenceIds":["e1","e4"]},"conditions":[{"text":"The undertaking first places refillable F-gas containers on the Union market within Article 3(6). Mere purchase/use of another supplier's containers is not that role.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Keep the declaration for at least five years from placing the refillable containers on the market and make it available on request to the competent authority of the Member State concerned or to the Commission.","evidenceIds":["e3"]}],"limitations":["Conditional relevance: an HVAC/construction undertaking may itself be the relevant importer, manufacturer, first placer or supplier; its business sector alone does not establish that role. Ordinary installation of equipment already lawfully placed on the EU market does not by itself trigger first-placement/import obligations. Verify the actual transaction, product and operator role; no default legal compliance determination.","Source basis: Regulation (EU) 2024/573, archived Dutch text; official EUR-Lex https://eur-lex.europa.eu/eli/reg/2024/573/oj. Commission stakeholder guidance (not binding) https://climate.ec.europa.eu/areas-action/fluorinated-greenhouse-gases/stakeholder-obligations/f-gases-equipment-and-products_en. The supplier's own five-year evidence duty is lk-786b0e13-a8d1-42b7-9c3e-ace8f13b0006. Art. 11(4) lets the Commission set, by implementing act, the essential elements of the declaration; no such act is archived, so whether one applies is unknown.","LR5 improvement 2026-12-16: added that the return arrangements are made binding on distributors supplying end users and that the retained declaration is made available on request to the competent authority or the Commission (Art. 11(4)); guidance labelled as not binding."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-03-11","evidenceIds":["e5","e6","e7"],"note":"Entry into force of Regulation (EU) 2024/573: the twentieth day after its publication on 20 February 2024 (Art. 38), which Art. 32(2) confirms as 11 March 2024. Art. 38 sets no later date for Art. 11(4). Similar rules of the earlier Regulation (EU) No 517/2014 were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3e2d71a9-a16b-46c8-8d3f-7c9e24b10005

- inputSha256: `a0064cff2eef1599558a17181dceb9f78c33c7e814cd2371d421121d34babb14`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-dc213f520dbafc20b312bb1a (context), eu-f-gas-regulation-2024-573/p-0510d2333c24008666f55ff0 (cited), eu-f-gas-regulation-2024-573/p-68c90cf2a98151712327a058 (context), eu-f-gas-regulation-2024-573/p-94a5840cd3e622a298e83846 (context), eu-f-gas-regulation-2024-573/p-bfdb7b5ee6d9eb4e26422b59 (cited), eu-f-gas-regulation-2024-573/p-148573fc74f6737e62e4608b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3e2d71a9-a16b-46c8-8d3f-7c9e24b10005","kind":"obligation","title":"F-gas laminated-board foam: documenting technical infeasibility of removal","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-0510d2333c24008666f55ff0","quote":"Wanneer de verwijdering van de schuimen zoals bedoeld in de eerste alinea technisch niet haalbaar is, stelt de eigenaar van het gebouw of de aannemer documenten op waaruit de onhaalbaarheid van de verwijdering in het specifieke geval blijkt."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-0510d2333c24008666f55ff0","quote":"Dergelijke documentatie wordt gedurende vijf jaar bewaard en, op verzoek, ter beschikking gesteld van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie."},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-0510d2333c24008666f55ff0","quote":"Vanaf 1 januari 2025 zorgen eigenaren van gebouwen en aannemers ervoor dat emissies zo veel mogelijk worden vermeden tijdens renovatie-, opknap- of sloopwerkzaamheden die gepaard gaan met de verwijdering van schuimen in gelamineerde platen die zijn aangebracht in holle ruimten of opgebouwde structuren en die in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen bevatten, door ervoor te zorgen dat die gassen bij het hanteren van de schuimen of de gassen worden vernietigd."},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-bfdb7b5ee6d9eb4e26422b59","quote":"“gelamineerde plaat”: een schuimplaat die is bedekt met een dunne laag van een buigzaam materiaal, zoals kunststof."}],"actor":{"text":"Building owner or contractor carrying out the works","evidenceIds":["e1","e3"]},"action":{"text":"Draw up documents showing that removal of the foams is technically not feasible in the specific case, keep them for five years and make them available on request to the competent authority of the Member State concerned or to the Commission.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Renovation, refurbishment or demolition works involving removal of foams in laminated boards (foam boards covered with a thin layer of flexible material such as plastic, Art. 3(46)) installed in cavities or built structures and containing F-gases listed in Annex I or Annex II section 1 (Art. 8(9), first subparagraph).","evidenceIds":["e3","e4"]},{"text":"Removal of those foams is technically not feasible in the specific case. Cost alone is not named as a ground; the duty does not cover foam panels under Art. 8(8), which is a separate rule (lk-5bc8d274-a16b-46c8-8d3f-7c9e24b10004).","evidenceIds":["e1"]}],"timing":[{"text":"From 1 January 2025, the start date of the Art. 8(9) first-subparagraph regime to which the documentation duty refers (C1 corrigendum text); documentation kept for five years.","evidenceIds":["e1","e2","e3"]}],"limitations":["Check equipment or foam classification, gas annex, role, exemptions, applicable implementing acts and Belgian implementation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions.","LR5 improvement 2026-12-16: scope of Art. 8(9) first subparagraph (works, laminated-board definition Art. 3(46), location and gas annexes) and the 1 January 2025 start added with evidence; availability on request kept. Review reset because the digest changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e3"],"note":"Start of the rule in Art. 8(9) of Regulation (EU) 2024/573 on foam in laminated boards. The documentation duty refers to that rule and has no separate date. Part of the quoted Dutch text comes from a later corrigendum, read as correcting the text from the start."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-68e0bcf2-e16a-4db8-9ac3-d0a3b7c10006

- inputSha256: `ec360c98d419b784eea46358161d1263e74610b57ccd826e08178b9553430368`
- dependencyDigests: `{"lk-a13f7e82-e16a-4db8-9ac3-d0a3b7c10005": "95a1c81bc33f85c6049ecaf42e3e129a90c3f582754decac0f80ecf2092bac3f"}`
- passages: eu-f-gas-regulation-2024-573/p-85384a4d0134cd79db2920c0 (context), eu-f-gas-regulation-2024-573/p-d02b3ed320151f62d82ea898 (cited), eu-f-gas-regulation-2024-573/p-d683eef18976729a43ce29ed (cited), eu-f-gas-regulation-2024-573/p-4950824e32a38882a68b9c0c (context), eu-f-gas-regulation-2024-573/p-746bc4119f4312cbc71dfbb0 (cited), eu-f-gas-regulation-2024-573/p-b417e7a7994f83a2f9fc73a9 (context), eu-f-gas-regulation-2024-573/p-b60938ae851225d69f19cce3 (context), eu-f-gas-regulation-2024-573/p-16d9ceef39b619d073b25fd1 (context), eu-f-gas-regulation-2024-573/p-e618dbead0a7d42b62a6950f (cited), eu-f-gas-regulation-2024-573/p-a4b0924c5eed93d4a4666145 (context), eu-f-gas-regulation-2024-573/p-f1055edd3618261bf07314fa (cited), eu-f-gas-regulation-2024-573/p-37071a52c57f269fbb12b69f (context), eu-f-gas-regulation-2024-573/p-2403ea37ed29be57553878f1 (context), eu-f-gas-regulation-2024-573/p-c1b6e3833a87b55fcf168b8b (cited), eu-f-gas-regulation-2024-573/p-f3aba5e9c3385bb734a1b8d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-68e0bcf2-e16a-4db8-9ac3-d0a3b7c10006","kind":"obligation","title":"Precharged equipment conformity declaration and retention","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d02b3ed320151f62d82ea898","quote":"Bij het in de handel brengen van de in lid 1 bedoelde voorgevulde producten of apparatuur moeten fabrikanten en importeurs van producten of apparatuur ervoor zorgen dat de naleving van lid 1 volledig gedocumenteerd is en stellen zij in dat verband een conformiteitsverklaring op."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d02b3ed320151f62d82ea898","quote":"Fabrikanten en importeurs van producten of apparatuur bewaren de documentatie en de conformiteitsverklaring gedurende een periode van minstens vijf jaar nadat die producten of apparatuur in de handel zijn (is) gebracht en zij stellen die op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie."},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-746bc4119f4312cbc71dfbb0","quote":"de vrijgave door de douane voor vrij verkeer in de Unie of het voor het eerst in de Unie, al dan niet tegen betaling, leveren of beschikbaar stellen aan een andere persoon, of het gebruik van geproduceerde stoffen of van vervaardigde producten of apparatuur, voor eigen gebruik;"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d683eef18976729a43ce29ed","quote":"Dit artikel is niet van toepassing op ondernemingen die per jaar minder dan 10 ton CO2-equivalent aan fluorkoolwaterstoffen in de in lid 1 vermelde producten of apparatuur in de handel brengen."},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d02b3ed320151f62d82ea898","quote":"Het in de eerste alinea vastgestelde verbod is met ingang van 1 januari 2025 van toepassing op dergelijke doseerinhalatoren."},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-e618dbead0a7d42b62a6950f","quote":"Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie"},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-f1055edd3618261bf07314fa","quote":"(PB L 573 van 20.2.2024, blz. 1)"},{"id":"e8","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-c1b6e3833a87b55fcf168b8b","quote":"wordt met ingang vanaf 11 maart 2024 voor onbepaalde tijd aan de Commissie toegekend."}],"actor":{"text":"Manufacturer or importer of Article 19(1) products","evidenceIds":["e1","e2"]},"action":{"text":"Fully document quota compliance, draw up declaration of conformity and retain both for competent authority or Commission on request.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The manufacturer or importer places covered precharged products or equipment on the Union market within Article 3(6) and Article 19(1), subject to Article 19(6).","evidenceIds":["e1","e3","e4"]}],"exceptions":[{"text":"Article 19(6): Article 19 is inapplicable when the undertaking places less than 10 tonnes CO2-equivalent of HFCs in Article 19(1) products or equipment on the market per year; exactly 10 tonnes is not exempt. This does not exempt other F-gas obligations.","evidenceIds":["e4"]}],"timing":[{"text":"At least five years after placing on market.","evidenceIds":["e1","e2"]}],"limitations":["Conditional relevance: an HVAC/construction undertaking may itself be the relevant importer, manufacturer, first placer or supplier; its business sector alone does not establish that role. Ordinary installation of equipment already lawfully placed on the EU market does not by itself trigger first-placement/import obligations. Verify the actual transaction, product and operator role; no default legal compliance determination.","Source basis: Regulation (EU) 2024/573, archived Dutch text; official EUR-Lex https://eur-lex.europa.eu/eli/reg/2024/573/oj and Commission stakeholder guidance https://climate.ec.europa.eu/areas-action/fluorinated-greenhouse-gases/stakeholder-obligations/f-gases-equipment-and-products_en. Research only; independent review and any subsequent amendments remain to be checked.","For the declaration format and supporting documentation use Implementing Regulation (EU) 2025/2155; verify the current version and annex separately."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e5","e6","e7","e8"],"note":"Latest start among the products of Art. 19(1) of Regulation (EU) 2024/573: metered-dose inhalers from 1 January 2025. For refrigeration, air conditioning and heat pumps Art. 38 sets no later date than the entry into force on 11 March 2024."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"DEPENDS_ON","target":"lk-a13f7e82-e16a-4db8-9ac3-d0a3b7c10005","evidenceIds":["e4"],"note":"Article 19(1) covered product and quota scope is a prerequisite."}]}
```

## lk-71d2a9bf-73d2-48b6-9fa1-fc7ab2e10008

- inputSha256: `2f61adf078a7f577bf829e0c381596064a0449cfe804709ae644a08b12df6467`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-ef8ef78537b4c0dc2cbb41c4 (context), eu-f-gas-regulation-2024-573/p-84e47be6a96f0374bd860480 (cited), eu-f-gas-regulation-2024-573/p-7fe7a9b03eb815628f1e1989 (context), eu-f-gas-regulation-2024-573/p-16d9ceef39b619d073b25fd1 (context), eu-f-gas-regulation-2024-573/p-e618dbead0a7d42b62a6950f (cited), eu-f-gas-regulation-2024-573/p-a4b0924c5eed93d4a4666145 (context), eu-f-gas-regulation-2024-573/p-f1055edd3618261bf07314fa (cited), eu-f-gas-regulation-2024-573/p-37071a52c57f269fbb12b69f (context), eu-f-gas-regulation-2024-573/p-2403ea37ed29be57553878f1 (context), eu-f-gas-regulation-2024-573/p-c1b6e3833a87b55fcf168b8b (cited), eu-f-gas-regulation-2024-573/p-f3aba5e9c3385bb734a1b8d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-71d2a9bf-73d2-48b6-9fa1-fc7ab2e10008","kind":"exception","title":"F-gas existing switchgear repair components","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-84e47be6a96f0374bd860480","quote":"Onderdelen van apparatuur mogen worden geïnstalleerd voor de reparatie of de service van bestaande elektrische schakelinrichtingen mits daarbij geen verandering in het gebruikte type gefluoreerde broeikasgassen plaatsvindt die leidt tot een toename van het aardopwarmingsvermogen van de gebruikte gefluoreerde broeikasgassen of van de hoeveelheid gefluoreerde broeikasgassen in de apparatuur."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-e618dbead0a7d42b62a6950f","quote":"Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-f1055edd3618261bf07314fa","quote":"(PB L 573 van 20.2.2024, blz. 1)"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-c1b6e3833a87b55fcf168b8b","quote":"wordt met ingang vanaf 11 maart 2024 voor onbepaalde tijd aan de Commissie toegekend."}],"actor":{"text":"Operator or installer","evidenceIds":["e1"]},"action":{"text":"May install parts for repair or servicing of existing electrical switchgear provided the gas change does not increase GWP or quantity.","evidenceIds":["e1"]},"limitations":["Check equipment classification, gas annex, role, exemptions, applicable implementing acts and Belgian implementation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-03-11","evidenceIds":["e2","e3","e4"],"note":"Entry into force of Regulation (EU) 2024/573: the twentieth day after its publication on 20 February 2024 (Art. 38), which Art. 32(2) confirms as 11 March 2024. Art. 38 sets no later date for Art. 13(18). Similar rules of the earlier Regulation (EU) No 517/2014 were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-74f1cdb6-a16b-46c8-8d3f-7c9e24b10007

- inputSha256: `2d38b742c7341a7bbbf4d9ab854a7ca84208cb772e34e8b01d94d53d89d313d9`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-0544b893f398c4d415cb59fa (cited), eu-f-gas-regulation-2024-573/p-ef8ef78537b4c0dc2cbb41c4 (cited), eu-f-gas-regulation-2024-573/p-84e47be6a96f0374bd860480 (context), eu-f-gas-regulation-2024-573/p-aa659c85502089811022d3b2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-74f1cdb6-a16b-46c8-8d3f-7c9e24b10007","kind":"exception","title":"Electrical switchgear pre-order derogation","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-ef8ef78537b4c0dc2cbb41c4","quote":"Lid 9 is niet van toepassing indien de exploitant kan aantonen dat de bestelling voor de elektrische schakelinrichtingen vóór 11 maart 2024 is geplaatst."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-ef8ef78537b4c0dc2cbb41c4","quote":"Wanneer een in lid 10, 11, 12, 13, 14 of 15 bedoelde afwijking van toepassing is, bewaart de exploitant gedurende ten minste vijf jaar documentatie ter staving van de afwijking en stelt hij die op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie."},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-ef8ef78537b4c0dc2cbb41c4","quote":"Wanneer de elektrische schakelinrichting in bedrijf worden gesteld bij toepassing van een in lid 11, 12, 14 of 15 bedoelde afwijking, stelt de exploitant de bevoegde autoriteit in de lidstaat daarvan in kennis."},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-0544b893f398c4d415cb59fa","quote":"vanaf 1 januari 2026 middenspanningsschakelaars voor primaire en secundaire verdeling tot en met 24 kV;"}],"actor":{"text":"Operator","evidenceIds":["e1"]},"action":{"text":"Article 13(9) does not apply if operator demonstrates order was placed before 11 March 2024.","evidenceIds":["e1"]},"conditions":[{"text":"When relying on this derogation, the operator keeps supporting documentation for at least five years, makes it available on request to the competent authority or the Commission, and notifies the competent authority in the Member State when the switchgear is put into operation (Article 13(16) and (17)).","evidenceIds":["e2","e3"]}],"limitations":["Check equipment or foam classification, gas annex, role, exemptions, applicable implementing acts and Belgian implementation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e4"],"note":"First date on which the prohibition of Art. 13(9) of Regulation (EU) 2024/573 applies (switchgear up to 24 kV), and so the first date on which this exception matters. The exception itself is in force since 11 March 2024. For other switchgear the prohibition starts in 2028, 2030 or 2032."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-76d1a2c9-e16a-4db8-9ac3-d0a3b7c10003

- inputSha256: `6ef82323e4cf6e0cebba4510b9a827c136058c82ee778dd98fa32774f766f5cf`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-490fc77ea106711239c4d58f (context), eu-f-gas-regulation-2024-573/p-65037f2ee55d83843ee7a4fc (cited), eu-f-gas-regulation-2024-573/p-65d6b850107ef57f44327a77 (cited), eu-f-gas-regulation-2024-573/p-b93db57dd2ca19dbe021020f (context), eu-f-gas-regulation-2024-573/p-4950824e32a38882a68b9c0c (context), eu-f-gas-regulation-2024-573/p-746bc4119f4312cbc71dfbb0 (cited), eu-f-gas-regulation-2024-573/p-b417e7a7994f83a2f9fc73a9 (context), eu-f-gas-regulation-2024-573/p-c435cb474bc7423307c85687 (context), eu-f-gas-regulation-2024-573/p-2f0fca0f4b54f5ff5442746b (cited), eu-f-gas-regulation-2024-573/p-56118404186f6e72f43aa26b (context), eu-f-gas-regulation-2024-573/p-aede859d3e3f2c056252a737 (context), eu-f-gas-regulation-2024-573/p-16d9ceef39b619d073b25fd1 (cited), eu-f-gas-regulation-2024-573/p-e618dbead0a7d42b62a6950f (context), eu-f-gas-regulation-2024-573/p-a4b0924c5eed93d4a4666145 (cited), eu-f-gas-regulation-2024-573/p-f6681088731e18249f2fa385 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-76d1a2c9-e16a-4db8-9ac3-d0a3b7c10003","kind":"prohibition","title":"HFC quota limit at placing on market","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-65037f2ee55d83843ee7a4fc","quote":"Het in de handel brengen van fluorkoolwaterstoffen is alleen toegestaan voor zover de Commissie quota heeft toegewezen aan producenten en importeurs, zoals bepaald in artikel 17."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-65037f2ee55d83843ee7a4fc","quote":"Producenten en importeurs die fluorkoolwaterstoffen in de handel brengen overschrijden niet de quota waarover zij beschikken op het tijdstip dat de fluorkoolwaterstoffen in de handel worden gebracht."},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-65037f2ee55d83843ee7a4fc","quote":"Lid 1 is niet van toepassing op fluorkoolwaterstoffen die:"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-65037f2ee55d83843ee7a4fc","quote":"in de Unie worden ingevoerd met de bedoeling die te vernietigen;"},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-65037f2ee55d83843ee7a4fc","quote":"als grondstof worden gebruikt door een producent of die rechtstreeks door een producent of importeur aan ondernemingen worden geleverd voor gebruik als grondstof;"},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-65037f2ee55d83843ee7a4fc","quote":"rechtstreeks door een producent of importeur aan ondernemingen worden geleverd voor uitvoer buiten de Unie, waarbij zij niet in producten of apparatuur voorkomen, indien die fluorkoolwaterstoffen vervolgens niet, voorafgaand aan de uitvoer, aan andere personen binnen de Unie worden geleverd;"},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-65037f2ee55d83843ee7a4fc","quote":"rechtstreeks door een producent of importeur worden geleverd voor gebruik in militaire apparatuur;"},{"id":"e8","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-65037f2ee55d83843ee7a4fc","quote":"rechtstreeks door een producent of importeur worden geleverd aan een onderneming die die gebruikt voor het etsen van halfgeleidermateriaal of het reinigen van kamers voor chemische dampafzetting in de sector fabricage van halfgeleiders."},{"id":"e9","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-65d6b850107ef57f44327a77","quote":"Dit artikel en de artikelen 17, 20, 29 en 31 zijn ook van toepassing op fluorkoolwaterstoffen in vooraf gemengde polyolen."},{"id":"e10","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-65d6b850107ef57f44327a77","quote":"een in de tijd beperkte vrijstelling van maximaal vier jaar verlenen"},{"id":"e11","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-65d6b850107ef57f44327a77","quote":"voor die specifieke toepassingen, producten of apparatuur, geen alternatieven beschikbaar zijn of om technische of veiligheidsredenen of wegens risico’s voor de volksgezondheid niet gebruikt kunnen worden,"},{"id":"e12","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-65d6b850107ef57f44327a77","quote":"een toereikend aanbod van fluorkoolwaterstoffen niet kan worden gewaarborgd zonder dat zulks buitensporige kosten met zich meebrengt."},{"id":"e13","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-746bc4119f4312cbc71dfbb0","quote":"de vrijgave door de douane voor vrij verkeer in de Unie of het voor het eerst in de Unie, al dan niet tegen betaling, leveren of beschikbaar stellen aan een andere persoon, of het gebruik van geproduceerde stoffen of van vervaardigde producten of apparatuur, voor eigen gebruik;"},{"id":"e14","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2f0fca0f4b54f5ff5442746b","quote":"In het geval van houders die in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen bevatten, bevat het in de leden 8 tot en met 12 bedoelde etiket de vermelding “vrijgesteld van quota uit hoofde van Verordening (EU) 2024/573 van het Europees Parlement en de Raad”."},{"id":"e15","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2f0fca0f4b54f5ff5442746b","quote":"Indien de in de eerste alinea van dit lid en in de leden 8 tot en met 12 bedoelde etiketteringsvoorschriften niet van toepassing zijn, zijn de fluorkoolwaterstoffen onderworpen aan de quotumvoorschriften op grond van artikel 16, lid 1."},{"id":"e16","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-65d6b850107ef57f44327a77","quote":"De emissie van fluorkoolwaterstoffen tijdens de productie wordt beschouwd als zijnde in de handel gebracht in het jaar waarin de emissie plaatsvindt."},{"id":"e17","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-16d9ceef39b619d073b25fd1","quote":"Het overeenkomstig artikel 16, lid 5, van Verordening (EU) nr. 517/2014 toegewezen quotum blijft geldig met het oog op de naleving van deze verordening."},{"id":"e18","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-16d9ceef39b619d073b25fd1","quote":"De in artikel 15, lid 2, tweede alinea, punt f), van Verordening (EU) nr. 517/2014 bedoelde vrijstelling voor fluorkoolwaterstoffen blijft van toepassing tot en met 31 december 2024."},{"id":"e19","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-a4b0924c5eed93d4a4666145","quote":"Artikel 12 en artikel 17, lid 5, zijn van toepassing met ingang van 1 januari 2025."}],"actor":{"text":"HFC producer or importer","evidenceIds":["e1","e2"]},"action":{"text":"Place HFCs on the market only within allocated quota and do not exceed quota held at that time.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Actual producer/importer placing HFCs on the Union market within Article 3(6), including HFCs in pre-blended polyols under Article 16(6).","evidenceIds":["e1","e2","e9","e13"]},{"text":"HFC emissions during production are deemed placed on the market in the year in which they occur (Art. 16(5)).","evidenceIds":["e16"]},{"text":"Transitional: quota allocated under Art. 16(5) of Regulation (EU) No 517/2014 remains valid for compliance with this Regulation (Art. 37(4)).","evidenceIds":["e17"]}],"exceptions":[{"text":"Art. 16(2)(a)-(e) excludes HFCs imported for destruction; qualifying feedstock use/supply; direct supply for export outside the Union in bulk without intervening EU supply; direct supply for military equipment; and direct supply for specified semiconductor processing. These exclusions depend on container labelling from 1 January 2025: containers of Annex I part 1 gases labelled under Art. 12(8)-(12) must also state 'vrijgesteld van quota uit hoofde van Verordening (EU) 2024/573 van het Europees Parlement en de Raad', and where those labelling requirements are not applied the HFCs are subject to the Art. 16(1) quota (Art. 12(14)).","evidenceIds":["e3","e4","e5","e6","e7","e8","e14","e15","e19"]},{"text":"Art. 16(4): on a substantiated request of a Member State competent authority, and in the light of data from the European Medicines Agency, the Commission may exceptionally grant by implementing act a time-limited exemption of up to four years for specific applications or categories of products or equipment, where the request shows both that alternatives are unavailable or cannot be used for technical or safety reasons or public-health risks, and that an adequate HFC supply cannot be ensured without disproportionate cost. Do not infer an exemption absent an applicable adopted act.","evidenceIds":["e10","e11","e12"]},{"text":"Until 31 December 2024 the HFC exemption of Art. 15(2), second subparagraph, point f of Regulation (EU) No 517/2014 continued to apply (Art. 37(4)); its content is not archived here.","evidenceIds":["e18"]}],"timing":[{"text":"At the time the HFCs are placed on the market.","evidenceIds":["e2"]}],"limitations":["Conditional construction-domain relevance: verify whether a Belgian construction/HVAC undertaking actually imports, exports or first places covered gas/products on the Union market. Mere purchase or installation of products already marketed in the EU is not automatically import or first placement.","Research only; Regulation (EU) 2024/573 original EUR-Lex text https://eur-lex.europa.eu/eli/reg/2024/573/oj and archived Dutch source. Check current consolidated text, implementing/delegated acts, gas classification and independent final-digest review. No executable rule.","Article 16(3) permits delegated changes to exemptions. The quota regime for HFCs in precharged equipment is Article 19 (with its own exemption), not automatically this bulk/ pre-blended-polyol quota rule. Existing portal registration and reporting duties remain separate.","LR5 improvement 2026-12-16: tied the Art. 16(2) exclusions to the Art. 12(14) quota-exempt labelling (from 1 January 2025), added the Art. 16(5) deemed placing of production emissions, the Art. 37(4) transitional quota and exemption rules, and the cumulative Art. 16(4) conditions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e19","e18"],"note":"Latest start among the parts this record states: the label condition of Art. 12(14) of Regulation (EU) 2024/573 applies from 1 January 2025 (Art. 38), after the old exemption ended on 31 December 2024 (Art. 37(4)). The quota limit of Art. 16 itself applies from 11 March 2024. Part of the quoted Dutch text comes from a later corrigendum, read as correcting the text from the start."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-786b0e13-a8d1-42b7-9c3e-ace8f13b0006

- inputSha256: `b1235543a217246d05f07931f419df97388c6ca06a581ac34415c9adc6afb33c`
- dependencyDigests: `{"lk-2afc098e-a8d1-42b7-9c3e-ace8f13b0005": "7b19847897bd785a333f5a5e22d30a6ac1bf25144c18beb4e1b05bda7b87af9f"}`
- passages: eu-f-gas-regulation-2024-573/p-72af2cdf20072e9576b288ef (context), eu-f-gas-regulation-2024-573/p-d86417ec4d5d718aa243d0c4 (cited), eu-f-gas-regulation-2024-573/p-e7c29188ad0368c69169cf2c (context), eu-f-gas-regulation-2024-573/p-16d9ceef39b619d073b25fd1 (context), eu-f-gas-regulation-2024-573/p-e618dbead0a7d42b62a6950f (cited), eu-f-gas-regulation-2024-573/p-a4b0924c5eed93d4a4666145 (context), eu-f-gas-regulation-2024-573/p-f1055edd3618261bf07314fa (cited), eu-f-gas-regulation-2024-573/p-37071a52c57f269fbb12b69f (context), eu-f-gas-regulation-2024-573/p-2403ea37ed29be57553878f1 (context), eu-f-gas-regulation-2024-573/p-c1b6e3833a87b55fcf168b8b (cited), eu-f-gas-regulation-2024-573/p-f3aba5e9c3385bb734a1b8d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-786b0e13-a8d1-42b7-9c3e-ace8f13b0006","kind":"obligation","title":"F-gas refillable container supplier evidence retention","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d86417ec4d5d718aa243d0c4","quote":"De leveranciers van navulbare houders voor gefluoreerde broeikasgassen aan eindgebruikers bewaren gedurende een periode van ten minste vijf jaar vanaf levering aan de eindgebruiker bewijs van naleving van de in de eerste alinea bedoelde bindende regelingen, en stellen dat bewijs op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d86417ec4d5d718aa243d0c4","quote":"Die regelingen worden bindend gemaakt voor de distributeurs van de navulbare houders voor gefluoreerde broeikasgassen aan eindgebruikers."},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-e618dbead0a7d42b62a6950f","quote":"Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-f1055edd3618261bf07314fa","quote":"(PB L 573 van 20.2.2024, blz. 1)"},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-c1b6e3833a87b55fcf168b8b","quote":"wordt met ingang vanaf 11 maart 2024 voor onbepaalde tijd aan de Commissie toegekend."}],"actor":{"text":"Supplier of refillable F-gas containers to end users","evidenceIds":["e1"]},"action":{"text":"Retain evidence of compliance with binding return arrangements and make it available on request to competent authority or Commission.","evidenceIds":["e1"]},"conditions":[{"text":"The undertaking actually supplies refillable F-gas containers to end users, rather than merely using a container in its own servicing operation.","evidenceIds":["e1","e2"]}],"timing":[{"text":"At least five years from delivery to end user.","evidenceIds":["e1"]}],"limitations":["Conditional relevance: an HVAC/construction undertaking may itself be the relevant importer, manufacturer, first placer or supplier; its business sector alone does not establish that role. Ordinary installation of equipment already lawfully placed on the EU market does not by itself trigger first-placement/import obligations. Verify the actual transaction, product and operator role; no default legal compliance determination.","Source basis: Regulation (EU) 2024/573, archived Dutch text; official EUR-Lex https://eur-lex.europa.eu/eli/reg/2024/573/oj and Commission stakeholder guidance https://climate.ec.europa.eu/areas-action/fluorinated-greenhouse-gases/stakeholder-obligations/f-gases-equipment-and-products_en. Research only; independent review and any subsequent amendments remain to be checked.","Supplying a container and charging equipment from a container are not automatically the same transaction. Verify who supplies the container to the end user."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-03-11","evidenceIds":["e3","e4","e5"],"note":"Entry into force of Regulation (EU) 2024/573: the twentieth day after its publication on 20 February 2024 (Art. 38), which Art. 32(2) confirms as 11 March 2024. Art. 38 sets no later date for Art. 11(4). Similar rules of the earlier Regulation (EU) No 517/2014 were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"DEPENDS_ON","target":"lk-2afc098e-a8d1-42b7-9c3e-ace8f13b0005","evidenceIds":["e1","e2"],"note":"Retention evidence refers to binding return arrangements established under Article 11(4)."}]}
```

## lk-7d3a9c21-e4b7-4a2d-9f31-c1b8d7a20006

- inputSha256: `f6fd937f40844ac4efbbe550a3d0ad66c92c6e3ed319a48f8f220968130747fa`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-d69e94f822684243af53b00b (context), eu-f-gas-regulation-2024-573/p-0296d85f93483ea16f598fb3 (cited), eu-f-gas-regulation-2024-573/p-b108ad28af82be5833c0044f (context), eu-f-gas-regulation-2024-573/p-16d9ceef39b619d073b25fd1 (context), eu-f-gas-regulation-2024-573/p-e618dbead0a7d42b62a6950f (cited), eu-f-gas-regulation-2024-573/p-a4b0924c5eed93d4a4666145 (context), eu-f-gas-regulation-2024-573/p-f1055edd3618261bf07314fa (cited), eu-f-gas-regulation-2024-573/p-37071a52c57f269fbb12b69f (context), eu-f-gas-regulation-2024-573/p-2403ea37ed29be57553878f1 (context), eu-f-gas-regulation-2024-573/p-c1b6e3833a87b55fcf168b8b (cited), eu-f-gas-regulation-2024-573/p-f3aba5e9c3385bb734a1b8d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7d3a9c21-e4b7-4a2d-9f31-c1b8d7a20006","kind":"obligation","title":"F-gas customs declaration information","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-0296d85f93483ea16f598fb3","quote":"Bij invoer van gefluoreerde broeikasgassen en van producten en apparatuur die dergelijke gassen bevatten of nodig hebben voor hun werking, verstrekt de in de douaneaangifte of in de aangifte voor tijdelijke opslag vermelde importeur of, indien die niet beschikbaar is, de in de douaneaangifte vermelde aangever, en in geval van uitvoer de in de douaneaangifte vermelde exporteur, aan de douaneautoriteiten de volgende informatie in de douaneaangifte, indien relevant:"},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-0296d85f93483ea16f598fb3","quote":"het identificatienummer in het F-gasportaal;"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-0296d85f93483ea16f598fb3","quote":"het registratie- en identificatienummer van de marktdeelnemer (exploitant) (EORI-nummer);"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-0296d85f93483ea16f598fb3","quote":"de nettomassa van gassen in bulk en van gassen die in producten en apparatuur, en in onderdelen daarvan, voorkomen;"},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-0296d85f93483ea16f598fb3","quote":"de goederencode waaronder de goederen zijn ingedeeld;"},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-0296d85f93483ea16f598fb3","quote":"de tonnen CO2-equivalent van gassen in bulk en van gassen die in producten of apparatuur, en in onderdelen daarvan, voorkomen."},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-e618dbead0a7d42b62a6950f","quote":"Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie"},{"id":"e8","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-f1055edd3618261bf07314fa","quote":"(PB L 573 van 20.2.2024, blz. 1)"},{"id":"e9","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-c1b6e3833a87b55fcf168b8b","quote":"wordt met ingang vanaf 11 maart 2024 voor onbepaalde tijd aan de Commissie toegekend."}],"actor":{"text":"On import, the importer named in the customs or temporary-storage declaration, or where unavailable the declarant named in the customs declaration; on export, the exporter named in the customs declaration.","evidenceIds":["e1"]},"action":{"text":"Provide the relevant F-gas Portal identification number, EORI number, net mass of gas in bulk or products/equipment and parts, commodity code, and CO2-equivalent tonnes to customs in the declaration, where relevant.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Import of F-gases or products/equipment containing them or relying on them for operation, or covered export; the construction undertaking must actually occupy the stated customs role.","evidenceIds":["e1"]}],"limitations":["Conditional relevance only: the actual activity of a Belgian construction or HVAC undertaking determines whether it is an importer, exporter or supplier. Ordinary installation or intra-EU purchase does not automatically make it an importer/exporter. Check the actual transaction, product and gas classification, current legislation and applicable implementing acts. Research only; independent review required.","Primary source: Regulation (EU) 2024/573, https://eur-lex.europa.eu/eli/reg/2024/573/oj. Commission guidance (not binding): https://climate.ec.europa.eu/areas-action/fluorinated-greenhouse-gases/stakeholder-obligations_en.","Article 23(3) information is required where relevant; this proposition does not establish that every field is required in every transaction. Do not equate the Article 20 temporary-storage registration exception with exemption from Article 23(3) customs information."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-03-11","evidenceIds":["e7","e8","e9"],"note":"Entry into force of Regulation (EU) 2024/573: the twentieth day after its publication on 20 February 2024 (Art. 38), which Art. 32(2) confirms as 11 March 2024. Art. 38 sets no later date for Art. 23(3). Similar rules of the earlier Regulation (EU) No 517/2014 were not checked. Only Art. 23(5) starts later, on 3 March 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brussels-roadworks-decree-2019-gazette-annexes p-0da4c91b12d19f9941dbdb11 (context by lk-eb38a7bb-5d31-48ee-99b3-8de4dd9a837f)

```text
§ 1 . Le dossier de déclaration d’exécution de chantier contient les § 1er. Het dossier van de uitvoeringsverklaring houdt de volgende
informations suivantes : informatie in:
1° La nature du chantier; 1° De aard van de bouwplaats;
2° Les limites de l’emprise du chantier envisagée; 2° De grenzen van het beoogde terrein van de bouwplaats;
3° La ou les zone(s) de travail; 3° De werkzone(s);
4° La période d’exécution envisagée; 4° De beoogde uitvoeringsduur;
La durée estimée du chantier. 5° De geraamde duur van de bouwplaats.
```

### brussels-roadworks-decree-2019-gazette-annexes p-411b7fe409af21d55216db6b (cited by lk-eb38a7bb-5d31-48ee-99b3-8de4dd9a837f)

```text
§ 2. Le cas échéant, le dossier de déclaration d’exécution de chantier § 2. Desgevallend bevat het dossier van de uitvoeringsverklaring de
contient les informations complémentaires suivantes : volgende aanvullende informatie:
1° Si l’emprise du chantier nécessite d’empiéter sur un emplacement 1° Indien er voor het terrein van de bouwplaats een parkeerzone voor
de stationnement réservé aux taxis ou sur un arrêt d’une ligne de taxi’s of een stopplaats van een openbaarvervoerslijn moet worden
transports en commun : la localisation de l’emplacement ou de l’arrêt ingenomen: de locatie van de eventueel door de verzoeker voorgestelde
de substitution temporaire éventuellement proposé par l’impétrant et tijdelijke vervangstopplaats en het advies van de Directie Taxi’s van
l’avis de la Direction des Taxis de Bruxelles Mobilité à ce sujet. À défaut Brussel Mobiliteit hieromtrent. Als er binnen tien werkdagen na het
d’avis rendu dans les dix jours ouvrables de la demande, cette exigence verzoek geen advies is uitgebracht, is deze eis opgeheven;
est levée;
2° Si l’emprise du chantier nécessite d’empiéter sur un emplacement 2° Indien er voor het terrein van de bouwplaats een parkeerzone of
de stationnement ou sur un arrêt réservé une autre catégorie de een stopplaats voor een andere categorie van voertuigen dan die
véhicules que celles visées au point précédent ou sur un emplacement bedoeld in het vorige punt moet worden ingenomen, of een plaats of
ou une installation (rampe, accès aux édicules des transports en een installatie (oprijplaat, toegang tot de kiosken van het openbaar
commun...) destiné(e) aux PMR : la localisation de l’emplacement, de vervoer...) bestemd voor PBM: de locatie van de plaats, de stopplaats of
l’arrêt ou de l’installation de substitution temporaire éventuellement de eventueel door de verzoeker voorgestelde vervanginstallatie.
proposé(e) par l’impétrant.
```

### brussels-roadworks-decree-2019-gazette-annexes p-56cde1a44a0e46a953e0e810 (context by lk-eb38a7bb-5d31-48ee-99b3-8de4dd9a837f)

```text
Art. 24. Dispense de conditions particulières d’exécution Art. 24. Vrijstelling van bijzondere uitvoeringsvoorwaarden
```

### brussels-roadworks-decree-2019-gazette-annexes p-29abf55df057efdf82a02a94 (context by lk-eb38a7bb-5d31-48ee-99b3-8de4dd9a837f)

```text
§ 1er. L’ordonnance du 3 mai 2018 relative aux chantiers en voirie § 1. De ordonnantie van 3 mei 2018 betreffende de bouwplaatsen op
publique entre en vigueur le 1er octobre 2019, sauf en ce qui concerne de openbare weg treedt in werking op 1 oktober 2019, behalve de
les dispositions suivantes, qui entreront en vigueur à une date à volgende bepalingen, die op een later te bepalen datum in werking
déterminer ultérieurement : zullen treden:
1° Dans le livre II, le titre 4, relatif à la coordination des chantiers; 1° in boek II, titel 4, betreffende de coördinatie van de werven;
er
2° Dans le livre II, titre 5, chapitre 1 , section 1re, la sous-section 4, 2° In boek II, titel 5, hoofdstuk 1, sectie 1, ondersectie 4 betreffende de
relative à la possibilité de délégation à la Commission; mogelijkheid tot delegatie aan de Commissie;
3° L’article 45, relatif à la demande d’autorisation modificative 3° artikel 45, betreffende de vergunningsaanvraag ingediend door
introduite par un impétrant non coordonné; een niet-gecoördineerde verzoeker;
4° L’article 62, relatif à l’identification du matériel; 4° artikel 62, betreffende de identificatie van het materieel;
5° Le livre VI, relatif aux recours; 5° Boek V, betreffende het beroep;
6° L’article 80, § 4, alinéa 2; relatif à l’avertissement de l’administra- 6° artikel 80, § 4, alinea 2 ; betreffende de verwittiging van de
teur et de la Commission lors du chargement dans le système bestuurder en de Commissie tijdens de gegevensinvoer in het informa-
informatique d’un avertissement ou d’un procès-verbal; ticasysteem van een verwittiging of een proces-verbaal;
7° L’article 91 en ce qu’il abroge, dans l’ordonnance du 3 juillet 2008 7° Artikel 91 in zoverre dat het in de ordonnantie van 3 juli 2008
relative aux chantiers en voirie : betreffende de bouwplaatsen op de openbare weg wordt ingetrokken:
a) le titre 3, relatif à la coordination des chantiers; a) titel 3, betreffende de coördinatie van bouwterreinen;
b) le livre V relatif aux recours. b) Boek V met betrekking tot beroepen.
er
```

### brussels-roadworks-decree-2019-gazette-annexes p-0c4d8ab0b61a42375adbc5ae (cited by lk-eb38a7bb-5d31-48ee-99b3-8de4dd9a837f)

```text
§ 2. Le présent arrêté entre en vigueur le 1 octobre 2019, sauf en ce § 2. Het huidige besluit treedt in werking op 1 oktober 2019, behalve
qui concerne les dispositions suivantes : wat betreft volgende bepalingen:
1° Dans l’article 39, § 1er, le point 1° et le point 2°, a), entrent en 1° in artikel 39, § 1, punt 1° en punt 2°, a), treden in werking op
vigueur le 1er décembre 2020; 1 december 2020;
2° Les dispositions suivantes entreront en vigueur à une date à 2° de volgende bepalingen zullen in werking treden op een later te
déterminer ultérieurement : bepalen datum:
a) L’article 8, relatif aux autres décisions à charger dans le système a) Artikel 8, betreffende andere beslissingen op te laden in het
informatique; informaticasysteem;
b) Dans le livre II, le titre 4, relatif à la coordination des chantiers; b) In boek II, titel 4, betreffende de coördinatie van werven;
c) L’article 33, relatif à l’identification du matériel; c) Artikel 33, betreffende de identificatie van het materieel;
d) L’article 46, § 2, 2°. d) Artikel 46, § 2, 2°.
```

### brussels-roadworks-decree-2019-gazette-annexes p-c9b1619366e665f504fdf46b (context by lk-eb38a7bb-5d31-48ee-99b3-8de4dd9a837f)

```text
Art. 50. Le Ministre ayant la Mobilité dans ses attributions est Art. 50. De minister bevoegd voor Mobiliteit is belast met de
chargé de l’exécution du présent arrêté. uitvoering van dit besluit.
Bruxelles, le 4 avril 2019. Brussel, 4 april 2019.
Pour le Gouvernement de la Région de Bruxelles-Capitale : Voor de Brusselse Hoofdstedelijke Regering :
Le Ministre-Président du Gouvernement de la Région de Bruxelles- De Minister-President van de Brusselse Hoofdstedelijke Regering,
Capitale chargé des Pouvoirs locaux, du Développement territorial, bevoegd voor Plaatselijke Besturen, Territoriale Ontwikkeling, Stede-
de la Politique de la Ville, des Monuments et Sites, des Affaires lijk Beleid, Monumenten en Landschappen, Studentenaangelegen-
étudiantes, du Tourisme, de la Fonction publique, de la Recherche heden, Toerisme, Openbaar Ambt, Wetenschappelijk Onderzoek en
scientifique et de la Propreté publique, Openbare Netheid,
R. VERVOORT R. VERVOORT
Le Ministre du Gouvernement de la Région de Bruxelles-Capitale, De Minister van de Brusselse Hoofdstedelijke Regering,
chargé de la Mobilité et des Travaux publics, bevoegd voor mobiliteit en Openbare Werken,
P. SMET P. SMET
MONITEUR BELGE — 29.04.2019 — BELGISCH STAATSBLAD 41263
0
1
23345416784191  241691
2 4 141840 84314430
12191

```

### brussels-waste-ordinance-2012 p-3b8f94cb458b2d0b28989772 (cited by lk-00e2a702-07c1-4a56-97b1-0bf607a01729, lk-8c6b445d-f12e-4aad-af6e-d56410d2124f)

```text
Art. 28. De productie, de inzameling en het vervoer van gevaarlijk afval, alsmede de opslag en verwerking ervan, moet plaatsvinden onder omstandigheden waarbij bescherming van het milieu en de menselijke gezondheid wordt geboden met inachtneming van de bepalingen van artikel 17, met inbegrip van maatregelen ter waarborging van de traceerbaarheid vanaf de productie tot aan de eindbestemming en toezicht op gevaarlijke afvalstoffen ter voldoening aan de vereisten van hoofdstuk 9.
```

### brussels-waste-ordinance-2012 p-2df0c30a37aee0ecbe453c45 (cited by lk-00e2a702-07c1-4a56-97b1-0bf607a01729, lk-8c6b445d-f12e-4aad-af6e-d56410d2124f)

```text
Art. 29.§ 1. Het is verboden om gevaarlijke afvalstoffen te mengen met andere categorieën gevaarlijke afvalstoffen alsook met andere afvalstoffen, stoffen of materialen. Onder mengen wordt ook het verdunnen van gevaarlijke stoffen verstaan.
[1 Indien gevaarlijke afvalstoffen in strijd met dit artikel op onrechtmatige wijze gemengd zijn, moet er een scheiding uitgevoerd worden, onverminderd artikel 50, wanneer dat technisch haalbaar is en noodzakelijk om te voldoen aan artikel 17.
Wanneer er geen scheiding vereist is op grond van het tweede lid, moet het gemengd afval verwerkt worden in een faciliteit die beschikt over een vergunning overeenkomstig artikel 37 om dat mengsel te verwerken.]1
§ 2. In afwijking van paragraaf 1, eerste lid, kan toegestaan worden dat er wordt gemengd, op voorwaarde dat :
1° het mengen in overeenstemming met de in de milieuvergunning of aangifte bepaalde voorwaarden gebeurt;
2° de bepalingen van artikel 17 worden nageleefd en de negatieve gevolgen van het afvalbeheer op de menselijke gezondheid en het milieu niet worden vergroot;
3° de handeling in kwestie in overeenstemming is met de beste beschikbare technieken; en
4° het mengen tot doel heeft om de veiligheid van de nuttige toepassing of verwijdering te verbeteren.
----------
(1)<ORD 2021-05-06/01, art. 18, 008; Inwerkingtreding : 22-05-2021>
```

### brussels-waste-ordinance-2012 p-7fdf012002002446f5afb84d (context by lk-00e2a702-07c1-4a56-97b1-0bf607a01729)

```text
Art. 30. Bij inzameling, vervoer en tijdelijke opslag worden gevaarlijke afvalstoffen verpakt en voorzien van een etiket in overeenstemming met de geldende gewestelijke, nationale, van de Europese Unie en internationale normen.
```

### brussels-waste-ordinance-2012 p-fd271a235cb26e82f58a86a8 (context by lk-42fec2de-ed96-4293-afd9-a796190dd23a)

```text
Art. 18. § 1. Het is verboden om afvalstoffen achter te laten op een openbare of privéplaats buiten de plaatsen die hiertoe door de bevoegde administratieve overheid voorzien zijn of zonder de bepalingen betreffende het beheer van afvalstoffen na te leven.
§ 2. Onverminderd de toepassing van de ordonnantie van 25 maart 1999, zorgt het Agentschap ambtshalve voor het beheer van achtergelaten afvalstoffen of laat daarvoor zorgen.
```

### brussels-waste-ordinance-2012 p-aca1393f2d7c7b10b479c5bb (cited by lk-42fec2de-ed96-4293-afd9-a796190dd23a)

```text
Art. 19. § 1. [2 Overeenkomstig de artikelen 6 en 17 maken de afvalstoffen het voorwerp uit van een voorbereiding voor hergebruik, hoogwaardige recycling of andere behandelingen voor nuttige toepassing.]2
§ 2. Elke producent of houder van afvalstoffen is verplicht zijn afval te sorteren in overeenstemming met de vigerende reglementering.
§ 3. [2 De afvalstoffen worden gescheiden ingezameld indien dit noodzakelijk is om het afvalbeheer conform te stellen met artikelen 6, 17, 21 of 22 en indien het de voorbereiding voor hergebruik, recycling of andere behandelingen voor nuttige toepassing vergemakkelijkt of verbetert.
Ze worden niet gemengd met andere afvalstoffen of materialen die andere eigenschappen hebben.]2
§ 4. [2 Onder voorbehoud van paragraaf 3 is de gescheiden inzameling verplicht voor :
1° papier ;
2° karton ;
3° metaal ;
4° plastic ;
5° glas ;
6° gevaarlijke huishoudelijke afvalstoffen ;]2
[3 7° bioafval ;]3
[4 8° textiel.]4
§ 5. De Regering bepaalt de regels voor het afvalbeheer en kan de verplichting inzake gescheiden inzameling uitbreiden naar andere categorieën van afvalstoffen.
[1 § 6. [2 ...]2 onverminderd de paragrafen 3 en 4, kunnen de gemeenten, in voorkomend geval, op hun hele grondgebied of op een deel ervan, de producenten of houders van afvalstoffen verplichten om op het terrein waarvan ze eigenaar zijn, of op de weg, gebruik te maken van individuele harde vuilnisbakken waarin de vuilniszakken bestemd voor de ophaling van [2 bioafval]2 en restafval worden geplaatst rekening houdend met de stedenbouwkundige kenmerken van het grondgebied in kwestie en de mogelijkheden van de producenten of houders van afvalstoffen om die harde vuilnisbakken binnen te zetten.
Het Gewestelijk Agentschap voor Netheid bezorgt de bovenvermelde gemeenten een eensluidend advies over hun reglement ter zake. Indien het Gewestelijk Agentschap voor Netheid geen advies uitbrengt binnen dertig dagen, wordt het advies geacht positief te zijn.
Het Gewestelijk Agentschap voor Netheid stelt een standaardmodel van individuele harde vuilnisbak vast.]1
[2 § 7. De Minister tot wiens bevoegdheid het leefmilieu behoort mag afwijkingen van paragraaf 3 toestaan, mits aan ten minste een van de volgende voorwaarden wordt voldaan :
a) het inzamelen van bepaalde soorten afval is niet van invloed op het potentieel ervan om overeenkomstig artikel 6 voorbereiding voor hergebruik, recycling of andere behandelingen voor nuttige toepassing te ondergaan en levert een output van die handelingen op waarvan de kwaliteit vergelijkbaar is met die welke door middel van gescheiden inzameling wordt bereikt ;
b) gescheiden inzameling levert niet de beste milieuresultaten op als de algehele milieueffecten van het beheer van de desbetreffende afvalstromen in aanmerking worden genomen ;
```

### brussels-waste-ordinance-2012 p-b44a1643924adf05c3612ada (cited by lk-42fec2de-ed96-4293-afd9-a796190dd23a)

```text
c) gescheiden inzameling is technisch niet haalbaar wanneer rekening wordt gehouden met goede praktijken op het gebied van afvalinzameling ;
d) gescheiden inzameling zou buitensporig hoge economische kosten meebrengen, rekening houdend met de kosten van negatieve milieu- en gezondheidseffecten van gemengde afvalinzameling en -verwerking, het potentieel voor efficiëntieverbeteringen op het gebied van afvalinzameling en -verwerking, inkomsten uit de verkoop van secundaire grondstoffen alsook de toepassing van het beginsel " de vervuiler betaalt " en uitgebreide producentenverantwoordelijkheid.
Leefmilieu Brussel herbekijkt regelmatig de afwijkingen die krachtens deze paragraaf toegestaan worden, rekening houdend met goede praktijken op het gebied van de gescheiden inzameling van afval en andere ontwikkelingen op het gebied van afvalbeheer.
§ 8. De Regering neemt maatregelen om ervoor te zorgen dat afval dat overeenkomstig artikel 22 en artikel 34 gescheiden is ingezameld met het oog op voorbereiding voor hergebruik en recycling, niet wordt verbrand, met uitzondering van afval dat bij de verdere verwerking van het gescheiden ingezameld afval ontstaat en waarvoor verbranding overeenkomstig artikel 6 het beste milieuresultaat oplevert.
§ 9. Wanneer zulks nodig is voor een afvalbeheer in overeenstemming met de artikelen 6, 17, 21 of 22 en om nuttige toepassing te faciliteren of te verbeteren, neemt de Regering de nodige maatregelen om vóór of tijdens de nuttige toepassing gevaarlijke stoffen en mengsels en bestanddelen van gevaarlijke stoffen te verwijderen met het oog op de verwerking ervan overeenkomstig de artikelen 6 en 17.
§ 10. Uiterlijk 31 december 2021 dient de Regering bij de Commissie een verslag in over de tenuitvoerlegging van dit artikel wat betreft stedelijk afval en bioafval, waarin onder meer wordt aangegeven voor welke materialen en welke territoriale gebieden gescheiden inzameling heeft plaatsgevonden en welke afwijkingen krachtens paragraaf 6 zijn toegestaan.]2
----------
(1)<ORD 2019-04-04/33, art. 2, 006; Inwerkingtreding : 24-04-2019>
(2)<ORD 2021-05-06/01, art. 11, 008; Inwerkingtreding : 22-05-2021>
(3)<ORD 2021-05-06/01, art. 11,c, 008; Inwerkingtreding : 31-12-2023>
(4)<ORD 2021-05-06/01, art. 11,c, 008; Inwerkingtreding : 01-01-2025>
```

### brussels-waste-ordinance-2012 p-ca040541fdc651c0d9bf9f56 (context by lk-42fec2de-ed96-4293-afd9-a796190dd23a)

```text
Art. 20. Wanneer de afvalstoffen niet nuttig toegepast worden, maken ze het voorwerp uit van veilige verwijderingshandelingen die voldoen aan de bepalingen van artikel 17 op het gebied van de bescherming van de menselijke gezondheid en het milieu.
Onderafdeling 2. - Bijzondere bepalingen betreffende hergebruik, voorbereiding van hergebruik en recycling
```

### brussels-brudalex-2016 p-da344e4a8db687faaa2292fa (context by lk-42fec2de-ed96-4293-afd9-a796190dd23a)

```text
1. een gerecycleerd granulaat dat aan de verplichtingen van hoofdstuk 8 van titel IV heeft voldaan, met uitzondering van een gerecycleerd granulaat in een tijdelijke toepassing zoals bedoeld in artikel 4.8.1 § 4;
2. een grond die of een gerecycleerd granulaat dat aan de verplichtingen van hoofdstuk 9 van titel IV heeft voldaan.
§ 2. Gerecycleerde granulaten en gronden die niet zijn gebruikt in overeenstemming met het granulaten- of grondbeheerrapport voor de betrokken partij opgesteld door de uitbater van de breker, verliezen de einde-afvalfase.]1
----------
(1)<BESL 2024-10-24/16, art. 1.15, 006; Inwerkingtreding : 13-08-2027>
HOOFDSTUK 7. - Gescheiden inzameling van afvalstoffen andere dan huishoudelijke
```

### brussels-brudalex-2016 p-3e7cb22a324b8c7f6f9c008c (cited by lk-42fec2de-ed96-4293-afd9-a796190dd23a)

```text
Art. 3.7.1.§ 1.[1 . Conform artikel 19 van de ordonnantie afvalstoffen sorteert de afvalstoffenhouder van andere dan huishoudelijke afvalstoffen de volgende stromen:
1. afvalstoffen van PMD-verpakkingen zonder inhoud met een maximumvolume van 8 liter: plastic verpakkingen, metalen verpakkingen en drankkartons;
2. afvalstoffen van papier en karton, droog en proper;
3. afvalstoffen van kleurloos en gekleurd verpakkingsglas;
4. bioafval bestaande uit volgende fracties:
a) biologisch afbreekbaar tuin- en parkafval;
b) levensmiddelen- en keukenafval van kantoren, restaurants, groothandel, kantines, cateringfaciliteiten en winkels en vergelijkbare afvalstoffen van de levensmiddelenindustrie;
5. gevaarlijke afvalstoffen;
6. afvalstoffen die selectief ingezameld moeten worden in het kader van de uitgebreide producentenverantwoordelijkheid conform titel II van dit besluit en de afgewerkte voedingsolie en -vetten;
7. textielafvalstoffen;
8. metaalafvalstoffen;
9. houtafvalstoffen;
10. afvalstoffen van harde kunststoffen;
11. afvalstoffen van geëxpandeerd polystyreen;
12. afvalstoffen van plasticfolie andere dan de afvalstoffen bedoeld in punt 1;
13. afvalstoffen van plastic spanbanden;
14. dierlijke bijproducten, andere dan de afvalstoffen bedoeld in punten 4 en 6, volgens de bepalingen van hoofdstuk 5 van titel IV;
15. risicohoudende afvalstoffen van de zorg, volgens de bepalingen van hoofdstuk 7 van titel IV;
16. puin]1.
§ 2. De afvalstoffenhouder sorteert de afvalstoffen opgenomen in hoofdstuk 17 van de lijst van afvalstoffen of vervoert ze of laat ze vervoeren naar een toegelaten verwerkingsinrichting voor uitsortering.
```

### brussels-brudalex-2016 p-8a8c23d6a792ded19845b76e (cited by lk-42fec2de-ed96-4293-afd9-a796190dd23a)

```text
§ 3. De houder van afvalstoffen geproduceerd op bouw- en afbraakwerven die niet meldings- of milieuvergunningsplichtig zijn in de zin van de ordonnantie milieuvergunningen, is niet onderworpen aan de bepalingen van § 1 met uitzondering van de sortering van de gevaarlijke afvalstoffen.
§ 4. De houder van afvalstoffen die aan boord van voertuigen, treinen, vliegtuigen en schepen zijn ontstaan, is niet onderworpen aan de bepalingen van § 1 met uitzondering van de sortering van de gevaarlijke afvalstoffen.
----------
(1)<BESL 2022-06-23/14, art. 1.29, 005; Inwerkingtreding : 08-08-2022>
```

### brussels-brudalex-2016 p-8965177a059f3d222a656328 (cited by lk-42fec2de-ed96-4293-afd9-a796190dd23a)

```text
Art. 3.7.2.[1 De verschillende afvalstromen bedoeld in artikel 3.7.1 § 1 en ingezameld in het Brussels Hoofdstedelijk Gewest, mogen in dezelfde container of in hetzelfde vervoersmiddel verzameld worden, voor zover deze stromen van elkaar gescheiden worden in verschillende houders.]1
----------
(1)<BESL 2024-10-24/16, art. 1.17, 006; Inwerkingtreding : 01-08-2025>
HOOFDSTUK 8. - Verbranding van afvalstoffen
Afdeling 1. - Het energetisch rendement
```

### brussels-brudalex-2016 p-cba703c6d50ca7b1812ef74d (context by lk-42fec2de-ed96-4293-afd9-a796190dd23a)

```text
Art. 3.8.1. De waarde van de energie-efficiëntieformule, zoals bedoeld in voetnoot (*) van bijlage II van de ordonnantie afvalstoffen wordt vermenigvuldigd met een klimaatcorrectiefactor (CCF), zoals bepaald in bijlage 11.
Afdeling 2. [1 - Belasting op het verbranden van afvalstoffen]1
----------
(1)<Ingevoegd bij BESL 2019-04-25/24, art. 1, 002; Inwerkingtreding : 30-05-2019>
Onderafdeling 1. [1 - Definities]1
----------
(1)<Ingevoegd bij BESL 2019-04-25/24, art. 1, 002; Inwerkingtreding : 30-05-2019>
```

### brussels-waste-ordinance-2012 p-e80ec4e86ee9adcb7f7f60b2 (context by lk-4300f234-9b3e-4c10-9c26-86d400424d95)

```text
voldoet aan de desbetreffende vereisten uit hoofde van de wetgeving inzake chemische stoffen en producten. Aan de voorwaarden van paragraaf 2 moet zijn voldaan voordat de wetgeving inzake chemische stoffen en producten van toepassing is op het materiaal dat niet langer afval is.]1
----------
(1)<ORD 2021-05-06/01, art. 7, 008; Inwerkingtreding : 22-05-2021>
```

### brussels-waste-ordinance-2012 p-e8581e6faa303a044cb509c5 (cited by lk-4300f234-9b3e-4c10-9c26-86d400424d95)

```text
Art. 9/1. [1 § 1. De regering kan bevoegdheden met betrekking tot de controle en traceerbaarheid van afval in de vorm van gerecycleerde granulaten en uitgegraven grond toewijzen aan rechtspersonen, beheersorganisaties genaamd, waar personen die de einde-afvalfase willen verkrijgen zich bij moeten aansluiten.
§ 2. De beheersorganisaties voor gerecycleerde granulaten kunnen de volgende taken uitvoeren:
- het kwaliteitbeheerssysteem van de uitbaters goedkeuren;
- periodieke controles uitvoeren;
- toelatingscertificaten voor de productie van gerecycleerde granulaten afleveren;
- beheerrapporten afleveren;
- overgaan tot het analyseren van stalen van gerecycleerde granulaten of uitgegraven gronden tijdens periodieke controles;
- van uitbaters eisen dat ze stalen nemen of analyses uitvoeren om de kwaliteit van hun gerecycleerde granulaten aan te tonen;
- de opvolging van de traceerbaarheid van verwerkte en uitgewisselde materialen verzekeren.
§ 3. De beheersorganisaties voor uitgegraven grond kunnen de volgende taken uitvoeren:
- een beslissing nemen over technische verslagen;
- een beslissing nemen over het vervoer van uitgegraven gronden;
- grond- en granulatenbeheerrapporten afleveren;
- de opvolging van de traceerbaarheid van verwerkte en uitgewisselde materialen verzekeren.
§ 4. De communicatie en uitwisseling van documenten gebeurt elektronisch, via een digitaal platform dat ter beschikking wordt gesteld door de beheersorganisaties voor gerecycleerde granulaten en uitgegraven gronden.
§ 5. De beheerorganisaties zijn registratieplichtig. De regering bepaalt de voorwaarden waaronder de beheersorganisaties hun activiteiten uitvoeren en de voorwaarden voor registratie. De bepalingen van titel IVbis van de ordonnantie van 5 juni 1997 betreffende milieuvergunningen zijn van toepassing.]1
----------
(1)<Ingevoegd bij ORD 2025-02-13/04, art. 42, 011; Inwerkingtreding : 18-02-2025>
Onderafdeling 3. - Lijst van afvalstoffen
```

### brussels-waste-ordinance-2012 p-e804fc308c8c5d7b7fc2482e (context by lk-4300f234-9b3e-4c10-9c26-86d400424d95)

```text
Art. 10. § 1. Rekening houdend met de op het niveau van de Europese Unie goedgekeurde bepalingen, stelt de Regering een lijst van afvalstoffen op en wijst ze op die lijst de gevaarlijke afvalstoffen aan.
§ 2. De lijst van afvalstoffen vormt de referentienomenclatuur voor het beheer van afvalstoffen.
De opneming van een stof of een voorwerp in de lijst betekent niet dat die stof of dat voorwerp in alle omstandigheden een afvalstof is. Een stof of een voorwerp wordt alleen als afvalstof aangemerkt, indien het gaat om een afvalstof in de zin van artikel 3, 1°.
De aanwijzing van afvalstoffen als gevaarlijke afvalstoffen op die afvalstoffenlijst vormt een vermoeden dat de afvalstoffen een of meer van de gevaarlijke eigenschappen bezitten zoals opgesomd in bijlage 3.
§ 3. De Regering legt de regels vast voor de aanmerking van de niet gevaarlijke aard van de afvalstoffen die, hoewel opgenomen als gevaarlijk in de lijst van afvalstoffen, geen enkele van de in bijlage 3 opgesomde eigenschappen bezitten.
§ 4. De herindeling van gevaarlijke afvalstoffen als niet-gevaarlijke afvalstoffen mag niet plaatsvinden na verdunning of vermenging met het oogmerk de oorspronkelijke concentraties van gevaarlijke stoffen onder de drempelwaarde voor kenmerking als gevaarlijk te brengen.
HOOFDSTUK 3. - Planning van de preventie en het beheer van afvalstoffen
Afdeling 1. - Inhoud
```

### brussels-brudalex-2016 p-a5b24b84b838b0f9c136b737 (cited by lk-4300f234-9b3e-4c10-9c26-86d400424d95)

```text
Art. 4.9.11. [1 Uitvoering, kennisgeving en goedkeuring van het technisch verslag
§ 1. Voor het gebruik van gronden of gerecycleerde granulaten in of op de bodem wordt een technisch verslag opgemaakt, behalve in de volgende gevallen:
1. de gronden zijn afkomstig van een perceel dat niet in de inventaris van de bodemtoestand opgenomen is of dat enkel opgenomen is in categorie 1, en waarvan het volume gronden dat op dit perceel uitgegraven wordt minder dan 250 m3 bedraagt, of;
2. de gronden zijn afkomstig van een uitgraving in het kader van een bodembehandeling en ze worden gebruikt volgens de voorwaarden van de gelijkvormigheidsverklaring van het sanerings- of risicobeheersvoorstel, of volgens de voorwaarden van een behandeling van beperkte duur, overeenkomstig de bepalingen van de ordonnantie bodem, of;
3. de gronden op de openbare weg ter plaatse hergebruikt worden en de werken niet plaatsvinden op een perceel in categorie 0 van de inventaris van de bodemtoestand, of;
4. de gronden zijn afkomstig van een terrein buiten het Brussels Hoofdstedelijk Gewest, het totale volume bedraagt minder dan 250 m3 en er zijn geen aanwijzingen dat ze verontreinigd zijn volgens de voor die gronden geldende criteria.
§ 2. Het opstellen van het technisch verslag is ten laste van de initiële afvalstoffenhouder.
§ 3. Het technisch verslag wordt aan de geregistreerde grondbeheerorganisatie overgemaakt, vóór het gebruik van de grond of de gerecycleerde granulaten.
§ 4. Na ontvangst van het technisch verslag heeft de geregistreerde grondbeheerorganisatie 30 dagen de tijd om:
- ofwel het al dan niet goed te keuren overeenkomstig de bepalingen van dit hoofdstuk;
- ofwel aanvullingen op te leggen, binnen een door hen gestelde redelijke termijn. Na ontvangst van de aanvullingen heeft de grondbeheerorganisatie vijftien dagen de tijd om het technisch verslag al dan niet goed te keuren overeenkomstig de bepalingen van dit hoofdstuk.
§ 5. In het document van de goedkeuring van het technisch verslag bevestigt de geregistreerde grondbeheerorganisatie, in voorkomend geval, op basis van de conclusies van het technisch verslag, onder welke voorwaarden de gronden of de gerecycleerde granulaten gebruikt kunnen worden.
§ 6. De goedkeuring van het technisch verslag wordt aan de volgende personen ter kennis gebracht:
- de initiële afvalstoffenhouder die de verplichting heeft om het technisch verslag op te stellen;
- de houder van zakelijke rechten van het perceel waarop de gronden zullen worden uitgegraven.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-152c6e95ceb199406b9a64af (cited by lk-4300f234-9b3e-4c10-9c26-86d400424d95)

```text
Art. 4.9.12. [1 Vervoer en vervoerstoelating
§ 1. Voor de uitvoering van grondwerken en voor het vervoer van gronden of gerecycleerde granulaten met een beoogd gebruik in of op de bodem, is de opdrachtgever voor het vervoer, zoals bepaald in artikel 3.2.7 § 1 en de vervoerder, ingeschreven bij een geregistreerde grondbeheerorganisatie.
§ 2. Vóór het vervoer van gronden of gerecycleerde granulaten met een beoogd gebruik in of op de bodem, bezorgt de opdrachtgever voor het vervoer, een voorafgaande aangifte tot vervoer aan de grondbeheerorganisatie.
§ 3. Vóór het gebruik van gronden op hetzelfde perceel van waar ze ontgraven zijn, bezorgt de afvalstoffenhouder een aangifte tot gebruik aan de grondbeheerorganisatie.
§ 4. Na ontvangst van de voorafgaande aangifte zoals bepaald in paragrafen 2 en 3, maakt de geregistreerde grondbeheerorganisatie binnen een termijn van vijf dagen, aan de aangever het volgende over:
- ofwel een beslissing dat de aangifte onvolledig is en waarin wordt verzocht om ze te vervolledigen. Na de ontvangst van de aanvullingen herbegint de procedure overeenkomstig de huidige paragraaf;
- ofwel een beslissing die zich verzet tegen het vervoer en het gebruik van grond of de gerecycleerde granulaten, wegens niet-naleving van de voorwaarden van dit hoofdstuk;
- ofwel een vervoerstoelating of een gebruikstoelating.
§ 5. De vervoerstoelating bevestigt het beoogde gebruik en staat toe dat de gronden of de gerecycleerde granulaten verplaatst worden naar een voorziene plaats van opslag, behandeling of gebruik.
§ 6. De opdrachtgever voor het vervoer maakt binnen een termijn van vijf dagen na elk transport, de traceerbaarheidsdocumenten over aan de grondbeheerorganisatie.
§ 7. Enkel partijen gronden of gerecycleerde granulaten van dezelfde milieuhygiënische kwaliteit mogen in dezelfde container of in hetzelfde vervoersmiddel verzameld worden, voor zover deze stromen van elkaar gescheiden worden in verschillende houders teneinde fysicochemische kruisverontreinigingen te voorkomen.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-d613bd655a356f87a7effdec (context by lk-4300f234-9b3e-4c10-9c26-86d400424d95)

```text
Art. 4.9.13. [1 Ontvangstverklaring
Na de ontvangst van gronden of gerecycleerde granulaten met een beoogd gebruik in of op de bodem, maakt de eindgebruiker, of de door hem gelaste aannemer of onderaannemer, binnen een termijn van vijftien dagen, een ontvangstverklaring over aan de grondbeheerorganisatie.
Door middel van deze ontvangstverklaring bevestigt ofwel de eindgebruiker ofwel de aannemer of de door hem gelaste aannemer of onderaannemer, de geleverde hoeveelheden en het beoogde gebruik overeenkomstig de bepalingen van dit hoofdstuk.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-b5301b70fd07695cfff023f8 (context by lk-4300f234-9b3e-4c10-9c26-86d400424d95)

```text
Art. 4.9.10. [1 Technisch verslag
§ 1. Het technisch verslag bepaalt de milieuhygiënische kwaliteit van de gronden en de gerecycleerde granulaten met een beoogd gebruik in of op de bodem.
§ 2. Het technisch verslag wordt opgesteld door een bodemverontreinigingsdeskundige volgens de codes van goede praktijken ter beschikking gesteld door Leefmilieu Brussel.
§ 3. Een verslag met betrekking tot het gebruik van gronden, opgesteld overeenkomstig de bepalingen van een ander Belgisch gewest, kan gelijk gesteld worden met een technisch verslag, overeenkomstig de bepalingen van dit besluit, onder de volgende cumulatieve voorwaarden:
1. het is opgesteld door een volgens de ordonnantie bodem erkend bodemverontreinigingsdeskundige;
2. het omvat een evaluatie van de gebruiksvoorwaarden zoals bepaald in artikelen 4.9.4, 4.9.5 et 4.9.6.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-894a6a635a0a14272fb854e2 (context by lk-4300f234-9b3e-4c10-9c26-86d400424d95)

```text
Art. 4.9.14. [1 Grondbeheerrapport
§ 1. Op basis van de aangifte tot gebruik of de ontvangstverklaring levert de geregistreerde grondbeheerorganisatie een grondbeheerrapport af aan de afvalstoffenproducent en de eindgebruiker, of de door hem gelaste aannemer of onderaannemer.
Het grondbeheerrapport bevestigt het beoogde gebruik van de gronden of gerecycleerde granulaten in of op de bodem, en bevestigt dat dit gebruik voldoet aan de voorwaarden vermeld in de goedkeuring van het technisch verslag en de vervoerstoelating.
§ 2. In afwijking van paragraaf 1 wordt geen grondbeheerrapport over gemaakt indien de gronden gebruikt werden in het kader van een door Leefmilieu Brussel toegelaten bodembehandeling.
In dit geval bevestigt de slotverklaring dat dit gebruik voldoet aan de voorwaarden van dit hoofdstuk.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
Afdeling 4. [1 - Grondbeheerorganisatie]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-672298096b2c5ae3b0be74e2 (cited by lk-4300f234-9b3e-4c10-9c26-86d400424d95)

```text
Art. 4.9.15. [1 § 1. Om in aanmerking te komen voor een registratie als een geregistreerde grondbeheerorganisatie van gerecycleerde granulaten voor het Brussels Hoofdstedelijk Gewest dient de aanvrager een registratie in te dienen.
§ 2. De registratieaanvraag gebeurt met behulp van het formulier dat Leefmilieu Brussel ter beschikking stelt. De minimale inhoud van dit formulier is vastgesteld in bijlage 21 van huidig besluit.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-d4d66be1c7c3a4a29f8f397c (context by lk-4300f234-9b3e-4c10-9c26-86d400424d95)

```text
Art. 4.9.16. [1 Identificatie van de aanvrager
§ 1°. De aanvrager van een registratie als grondbeheerorganisatie voldoet aan onderstaande voorwaarden:
1. de voorwaarden vermeld artikel 3.1.3;
2. opgericht zijn als een vereniging zonder winstoogmerk conform de wet van 23 maart 2019 tot invoering van het Wetboek van vennootschappen en verenigingen en houdende diverse bepalingen;
3. voldoende representatief zijn voor de verschillende sectoren die betrokken zijn bij het gebruik van gronden en gerecycleerde granulaten in of op de bodem. Een grondbeheerorganisatie is representatief als in de Raad van bestuur twee of meer beroepsorganisaties die voldoende representatief zijn voor de sectoren die bij het gebruik van grond, of gerecycleerde granulaten in of op de bodem betrokken zijn, een mandaat bekleden;
4. als statutair doel hebben om de taken die in dit hoofdstuk zijn toegewezen, uit te voeren, studiewerk over gronden, en gerecycleerde granulaten met een beoogd gebruik in of op de bodem, te verrichten en informatie en advies over bodemmaterialen te verstrekken.
§ 2. De grondbeheerorganisatie is onafhankelijk, onpartijdig en deskundig in zijn activiteitsgebied.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-waste-ordinance-2012 p-713ab115f12c47c91e1012c6 (context by lk-583680d9-c0ab-4506-bdfe-4987256f825d)

```text
Art. 44.§ 1. Het Gewest zendt de belastingplichtigen jaarlijks een aangifteformulier voor de belastingen bedoeld in de artikelen 40 en 41, waarvan het model door de Regering vastgesteld wordt.
De belastingplichtigen die op 1 juli van het jaar volgend op het belastingjaar nog geen aangifteformulier hebben ontvangen, dienen er zelf een aan te vragen.
De aangifte moet opgestuurd worden naar of bezorgd worden aan de zetel van [3 Leefmilieu Brussel]3. Ze bevat alle elementen die nodig zijn voor de controle van de inning van de verschuldigde belasting tijdens de betrokken periode.
§ 2. [4 Titels 1 tot 4 van de ordonnantie van 6 maart 2019 betreffende de Brusselse Codex Fiscale Procedure zijn van toepassing op de belastingen bedoeld in de artikelen 40 en 41 van de ordonnantie van 14 juni 2012 betreffende afvalstoffen.
In afwijking van het eerste lid van deze paragraaf, zijn de artikelen 6, 7, en 8 van de ordonnantie van 6 maart 2019 betreffende de Brusselse Codex Fiscale Procedure niet van toepassing op de belastingen bedoeld in de artikelen 40 en 41 van de ordonnantie van 14 juni 2012 betreffende afvalstoffen.]4
----------
(1)<ORD 2012-12-21/59, art. 66, 002; Inwerkingtreding : 01-01-2013. Zie art. 71>
(2)<ORD 2015-12-18/37, art. 14, 005; Inwerkingtreding : 01-01-2015>
(3)<ORD 2018-05-03/03, art. 3, 007; Inwerkingtreding : 24-05-2018>
(4)<ORD 2022-11-17/05, art. 2, 009; Inwerkingtreding : 01-01-2023>
HOOFDSTUK 9. - Toezicht en sancties
Afdeling 1. - Register en traceerbaarheidsdocument
```

### brussels-waste-ordinance-2012 p-c4807afbed5de3b76dc71944 (cited by lk-583680d9-c0ab-4506-bdfe-4987256f825d, lk-8c6b445d-f12e-4aad-af6e-d56410d2124f)

```text
Art. 45.§ 1. Worden geacht een afvalstoffenregister bij te houden :
1° de personen die afvalverwerkingsactiviteiten verrichten;
2° de producenten van gevaarlijke afvalstoffen;
3° de inzamelaars van gevaarlijke afvalstoffen;
4° de vervoerders van gevaarlijke afvalstoffen;
5° de handelaars in gevaarlijke afvalstoffen;
6° de makelaars in gevaarlijke afvalstoffen;
7° de personen die de Regering aanduidt.
§ 2. [2 Het register vermeldt in chronologische volgorde minstens de volgende elementen :
1° de hoeveelheid, aard, oorsprong van die afvalstoffen en de hoeveelheid producten en materialen die verkregen zijn door voorbereiding voor hergebruik, recycling of andere handelingen voor nuttige toepassing, en
2° voor zover van toepassing, bestemming, inzamelingsfrequentie, wijze van vervoer en geplande methode van verwerking van die afvalstoffen.]2
De Regering bepaalt het model van het register en kan voorzien dat het nog bijkomende informatie dient te bevatten.
§ 3. De gegevens van het register worden minstens vijf jaar lang bijgehouden.
De bewijsstukken omtrent het beheer van de afvalstoffen worden op verzoek van de bevoegde overheid of van een voorgaande houder overgelegd [2 via de krachtens paragraaf 6 op te zetten elektronische registers waar passend,]2.
§ 4. De Regering kan de modaliteiten en de regelmaat van de bezorging van alle of een deel van de gegevens van het register aan [1 Leefmilieu Brussel]1 bepalen.
§ 5. De Regering kan de bij paragraaf 1 tot 4 beoogde verplichtingen uitbreiden tot niet-huishoudelijke afvalstoffen die geen gevaarlijke afvalstoffen zijn.
[2 § 6. De Regering zet een elektronisch register of gecoördineerde registers op om de gegevens over de in paragraaf 2 bedoelde gevaarlijke afvalstoffen te registreren, voor het Brussels Hoofdstedelijk Gewest. De Regering kan dergelijke registers voor andere afvalstromen opzetten, met name die afvalstromen waarvoor doelstellingen in de wetgevingshandelingen van de Unie zijn vastgesteld. De Regering maakt gebruik van de gegevens over afval die worden gerapporteerd door de industriële exploitanten in het Europees register inzake de uitstoot en overbrenging van verontreinigende stoffen, dat is ingesteld bij Verordening (EG) nr. 166/2006 van het Europees Parlement en de Raad.]2
----------
(1)<ORD 2018-05-03/03, art. 3, 007; Inwerkingtreding : 24-05-2018>
(2)<ORD 2021-05-06/01, art. 25, 008; Inwerkingtreding : 22-05-2021>
```

### brussels-waste-ordinance-2012 p-6851eea2764721a8d88cc797 (cited by lk-583680d9-c0ab-4506-bdfe-4987256f825d, lk-8c6b445d-f12e-4aad-af6e-d56410d2124f)

```text
Art. 46.§ 1. Een traceerbaarheidsdocument moet afgeleverd worden bij overdracht en ontvangst van gevaarlijke afvalstoffen en dient hen te vergezellen tijdens hun vervoer. Dit traceerbaarheidsdocument bevat de toepasselijke gegevens die voorgeschreven worden in bijlage I B van Verordening (EG) nr. 1013/2006.
De Regering kan met name de bijkomende gegevens bepalen die het traceerbaarheidsdocument daarnaast dient te bevatten, alsook zijn model, zijn bewaartermijn, de gevallen waarin het aan [1 Leefmilieu Brussel]1 moet worden overgedragen en de overdrachtmodaliteiten.
§ 2. De Regering kan de in paragraaf 1 bedoelde verplichtingen uitbreiden tot niet-huishoudelijke afvalstoffen die geen gevaarlijke afvalstoffen zijn.
----------
(1)<ORD 2018-05-03/03, art. 3, 007; Inwerkingtreding : 24-05-2018>
Afdeling 2. - Opsporing en vaststelling van de misdrijven
```

### brussels-brudalex-2016 p-9855cc938a84708e66073f74 (context by lk-583680d9-c0ab-4506-bdfe-4987256f825d)

```text
Art. 1.6.Traceerbaarheid bij overdracht
§ 1. Uitgezonderd de gevallen voorzien in paragrafen 2 en 3, wordt elke afgifte van afvalstoffen aangetoond door een traceerbaarheidsdocument, ondertekend door de persoon die de afvalstoffen aanvaardt.
§ 2. [1 § 2. De afgifte van afvalstoffen aan een inrichting zoals bepaald in artikel 3.5.15, 1° door de afvalstoffenhouder kan gebeuren zonder een traceerbaarheidsdocument.]1
§ 3. [1 § 3. In volgende gevallen kan de afgifte van afvalstoffen gebeuren door, minstens jaarlijks een traceerbaarheidsdocument te bezorgen aan de afvalstoffenhouder:
1. de afgifte van niet gevaarlijke niet huishoudelijke afvalstoffen, met uitzondering van dierlijke bijproducten bedoeld door de Verordening (EG) nr. 1069/2009, ingezameld bij de eerste afvalproducent;
2. de afgifte van afvalstoffen aan een inrichting zoals bepaald in punt 3° van artikel 3.5.15;
3. in afwijking van punt 1, de afgifte van keukenafval en etensresten van categorie 3 ingezameld bij de eerste afvalproducent]1.
§ 4. De afvalstoffenproducent die afvalstoffen produceert in het kader van zijn professionele activiteit aan een installatie of op de site van een derde geeft een traceerbaarheidsdocument af aan de eigenaar en/of beheerder van de installatie of site waar de afvalstoffen worden geproduceerd, indien hij de verantwoordelijkheid neemt voor het verwijderen van de afvalstoffen.
----------
(1)<BESL 2022-06-23/14, art. 1.6, 005; Inwerkingtreding : 08-08-2022>
Afdeling 2. [1 Register en rapport van afvalstoffen en materialen]1
----------
(1)<BESL 2024-10-24/16, art. 1.5, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-4aee311ab360c9ed2c1f83c9 (cited by lk-583680d9-c0ab-4506-bdfe-4987256f825d)

```text
Art. 1.7.Afvalstoffenregister
§ 1. Het afvalstoffenregister wordt bijgehouden door:
1. de afvalstoffenhouder van ander dan huishoudelijk afval voor de afvalstoffen die hij produceert of bezit;
2. de vervoerder van afvalstoffen voor de afvalstoffen die hij vervoert;
3. de inzamelaar, handelaar en makelaar voor de afvalstoffen die hij inzamelt, verhandelt of makelt;
4. de uitbater van een inzamel- of verwerkingsinrichting voor de afvalstoffen die hij inzamelt en/of verwerkt. Hij houdt eveneens een afvalstoffenregister bij als afvalstoffenhouder,
[2 5. de producent van gerecycleerde granulaten;
6. de eindgebruiker van gerecycleerde granulaten en gronden]2.
§ 2. Het afvalstoffenregister bevat, in voorkomend geval:
1. de traceerbaarheidsdocumenten, en
2. indien de afvalstoffenproducent zijn afvalstoffen zelf verwerkt, informatie over de hoeveelheid, de omschrijving en de code van de afvalstoffenlijst, en
3. het bewijs van het beheer van ander dan huishoudelijk afval zoals vermeld in artikel 23 paragraaf 4 van de ordonnantie afvalstoffen [2 , en]2
[2 4. de documenten die de productie, het beheer en het gebruik van gerecycleerde granulaten met een beoogd gebruik niet in of op de bodem aantoont, en
5. de documenten die de productie, het beheer en het gebruik van gronden en gerecycleerde granulaten met een beoogd gebruik in of op de bodem aantoont.]2
§ 3. Het [2 afvalstoffen- en materialenregister]2 ligt ter inzage op de uitbatingszetel en voor binnenschippers op het schip. Deze bepaling geldt niet voor de uitbater van de uitbatingszetel voor zijn afvalstoffen die hij overbrengt naar een inrichting zoals omschreven in punten 1° en 3° van artikel 3.5.15.
§ 4. Het [2 afvalstoffen- en materialenregister]2 wordt op eenvoudig verzoek aan de overheden die belast zijn met het toezicht voorgelegd.
§ 5. De persoon zoals omschreven [2 in punten 1 tot 3 en 5 en 6]2 van paragraaf 1 voegt op regelmatige wijze de bewijsdocumenten toe aan het [2 afvalstoffen- en materialenregister]2. De uitbater van een inzamel- of verwerkingsinrichting voegt dagelijks de bewijsstukken toe.
[1 § 6. De beheerder van de afvalstoffen controleert de gegevens op de traceerbaarheidsdocumenten.
In geval van dierlijke bijproducten bedoeld door de Verordening (EG) nr. 1069/2009 brengt de afvalstoffenhouder Leefmilieu Brussel schriftelijk op de hoogte als op de traceerbaarheidsdocumenten de vermeldingen ontbreken die de afvalstoffen beschrijven en die bewijzen dat de afvalstoffen gehanteerd, verzameld, verwerkt of gebruikt zijn.]1
----------
```

### brussels-brudalex-2016 p-08cb072e3683f74841c83075 (cited by lk-583680d9-c0ab-4506-bdfe-4987256f825d)

```text
(1)<BESL 2022-06-23/14, art. 1.7, 005; Inwerkingtreding : 08-08-2022>
(2)<BESL 2024-10-24/16, art. 1.5, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-3d1aff8e368e19fcb750dfea (context by lk-583680d9-c0ab-4506-bdfe-4987256f825d)

```text
Art. 1.8.Afvalstoffenrapport
§ 1. Het afvalstoffenrapport bevat minstens, de jaartotalen van de hoeveelheden voor elke afvalstroom opgenomen in het afvalstoffenregister per kalenderjaar, en maakt een onderscheid:
1. volgens de codes van de afvalstoffenlijst en
2. tussen enerzijds de huishoudelijke afvalstoffen, straat- en veegvuil, afvalstoffen uit openbare vuilbakken, zwerfafval dat niet kan toegewezen worden aan de afvalstoffenhouder en anderzijds afvalstoffen andere dan huishoudelijke en
3. volgens naam, adres en ondernemingsnummer van de afvalstoffenhouder met uitzondering van de houder van [1 huishoudelijke afvalstoffen]1, en het adres van inontvangstneming van de afvalstoffen indien verschillend en
4. volgens naam, adres en registratie- of erkenningsnummer van de inzamelaar, handelaar of makelaar, indien van toepassing en
5. volgens naam, ondernemingsnummer en adres van de uitbatingszetel van de onderneming waar de afvalstoffen worden afgegeven; indien van toepassing en
6. volgens aard van de verwerking in overeenstemming met de in bijlagen 1 en 2 van de ordonnantie afvalstoffen opgenomen lijsten (D- of R-code).
Het afvalstoffenrapport van de afvalstoffenhouder maakt enkel een onderscheid volgens punten 1, 4, 5 en 6 van de huidige paragraaf.
§ 2. Het afvalstoffenrapport wordt jaarlijks vóór 15 maart van het jaar volgend op het rapportagejaar overgemaakt aan het Instituut door:
1. de inzamelaar, handelaar en makelaar van afvalstoffen;
2. de uitbater van een inzamel- of verwerkingsinrichting van afvalstoffen die onderworpen is aan het bekomen van een milieuvergunning, met uitzondering van de uitbater van een inrichting zoals omschreven in artikel 3.5.15, voor de afvalstoffen die hij inzamelt en/of verwerkt en als afvalstoffenhouder voor de afvalstoffen die hij produceert of bezit.
§ 3. Het afvalstoffenrapport wordt opgesteld per:
- maatschappelijke zetel door de inzamelaar, handelaar en makelaar;
- uitbatingszetel door de uitbater van de inzamel- of verwerkingsinrichting van afvalstoffen.
§ 4. Het Instituut kan een afvalstoffenrapport van elke persoon vermeld in artikel 1.7 paragraaf 1, opvragen onder meer om gegevens te verzamelen over de productie en het beheer van afvalstoffen.
In dat geval maakt het Instituut een selectie van de personen die een afvalstoffenrapport dienen over te maken.
Zij publiceert op haar website uiterlijk op 31 december van het jaar voorafgaand aan het rapportagejaar:
- de selectie van de personen;
- de modaliteiten van het afvalstoffenrapport;
```

### brussels-waste-ordinance-2012 p-cb346d00e59f519d6c0ea120 (context by lk-8c6b445d-f12e-4aad-af6e-d56410d2124f)

```text
Art. 47. § 1. In overeenstemming met de bepalingen van hoofdstuk II van de ordonnantie van 25 maart 1999, worden aan passende periodieke inspecties onderworpen :
1° de producenten van gevaarlijke afvalstoffen en hun inrichtingen;
2° de personen die afvalverwerkingsactiviteiten verrichten en hun inrichtingen;
3° de inzamelaars en hun inrichtingen;
4° de vervoerders en hun inrichtingen;
5° de handelaars en hun inrichtingen;
6° de makelaars en hun inrichtingen;
7° de inrichtingen of de personen die de Regering aanduidt.
§ 2. - De inspecties betreffende inzamelings- en vervoershandelingen hebben met name betrekking op de oorsprong, de aard, de samenstelling, de hoeveelheid en de bestemming van de ingezamelde en vervoerde afvalstoffen.
Afdeling 3. - Strafrechtelijke sancties
```

### brussels-waste-ordinance-2012 p-75c0b581a9b93328a0154995 (context by lk-8c6b445d-f12e-4aad-af6e-d56410d2124f)

```text
Art. 27. De Regering kan :
1° bepaalde categorieën van afvalstoffen wegens hun aard, hun samenstelling, hun oorsprong, hun hoeveelheid en hun wijze van beheer aan bepaalde bijzondere voorschriften onderwerpen;
2° het vervoer van afvalstoffen reglementeren;
3° de regels en technieken van afvalpreventie en -beheer reglementeren;
4° voorafgaande voorwaarden en verplichtingen inherent aan de afvalbeheeroperaties bepalen.
Afdeling 2. - Bepalingen eigen aan bepaalde categorieën van afvalstoffen
Onderafdeling 1. - Gevaarlijke afvalstoffen
```

### brussels-brudalex-2016 p-7014d11d38f98b9a4337408a (cited by lk-8c6b445d-f12e-4aad-af6e-d56410d2124f)

```text
Art. 1.3. De traceerbaarheid van afvalstoffen in de zin van artikel 46 van de ordonnantie afvalstoffen wordt gegarandeerd door het traceerbaarheidsdocument. Deze traceerbaarheid is niet van toepassing voor afvalstoffen afkomstig van huishoudens totdat deze worden aanvaard voor inzameling, verwijdering of nuttige toepassing door een vergunde installatie of onderneming.
```

### brussels-brudalex-2016 p-0c57958f912cae5e3441d6a4 (cited by lk-8c6b445d-f12e-4aad-af6e-d56410d2124f)

```text
Art. 1.4.Traceerbaarheidsdocument
§ 1. Het traceerbaarheidsdocument voor niet gevaarlijke afvalstoffen bevat minstens de volgende gegevens:
1. datum van vervoer, afgifte of indien van toepassing de frequentie van ophaling;
2. naam, adres en ondernemingsnummer van de afvalstoffenhouder en het adres van inontvangstneming van de afvalstoffen, indien verschillend;
3. naam, adres en registratie- of erkenningsnummer van de inzamelaar, handelaar of makelaar, indien van toepassing;
4. naam, adres en registratienummer van de vervoerder(s), indien van toepassing;
5. naam, ondernemingsnummer en adres van de uitbatingszetel van de onderneming waar de afvalstoffen worden afgegeven;
6. aard van de verwerking in overeenstemming met de in bijlagen 1 en 2 van de ordonnantie afvalstoffen opgenomen lijsten (D- of R-code);
7. hoeveelheid in ton, kg, mü of indien van toepassing de verzamelstaat van de opgehaalde hoeveelheden;
8. omschrijving van de afvalstoffen;
9. de code van de afvalstoffenlijst.
§ 2. Aanvullend bij de gegevens van § 1, bevat het traceerbaarheidsdocument voor gevaarlijke afvalstoffen de volgende gegevens:
1. samenstelling en fysische eigenschappen van de afvalstof;
2. type en aantal verpakkingen;
3. speciale instructies voor het vervoer indien van toepassing.
§ 3. De factuur die de gegevens van vorige paragrafen 1 en 2 bevat, kan gelden als traceerbaarheidsdocument.
§ 4. Het Instituut kan een model van het traceerbaarheidsdocument ter beschikking stellen aan het publiek.
[1 § 5. 1. In het geval van een grensoverschrijdende overbrenging van afvalstoffen zoals bedoeld in de Verordening (EG) nr. 1013/2006 gelden de door deze verordening opgelegde documenten als traceerbaarheidsdocument in de zin van dit besluit.
2. In het geval van een overbrenging van dierlijke bijproducten, met uitzondering van keukenafval en etensresten van categorie 3, geldt het handelsdocument zoals bedoeld in bijlage VIII, hoofdstuk III, punt 6 van de Verordening (EU) nr. 142/2011 als traceerbaarheidsdocument in de zin van dit besluit.]1
[2 § 6. In afwijking van de gegevens van paragrafen 1 en 2, bevat het traceerbaarheidsdocument voor gerecycleerde granulaten met een beoogd gebruik niet in of op de bodem, de gegevens vermeld in de conformiteitsverklaring zoals vastgelegd in artikelen 4.8.15 en 4.8.16 van huidig besluit en bevestigd in het afgeleverd granulatenbeheerrapport.
```

### brussels-brudalex-2016 p-887e64be3229d9eb1b766b4e (context by lk-8c6b445d-f12e-4aad-af6e-d56410d2124f)

```text
§ 7. Aanvullend bij de gegevens van paragrafen 1 en 2, bevat het traceerbaarheidsdocument voor gronden en gerecycleerde granulaten met een beoogd gebruik in of op de bodem, in voorkomend geval, de volgende gegevens:
1. de referentie en de datum van de goedkeuring van het technisch verslag en de grondverzettoelating;
2. de referentie en de datum van de gelijkvormigheidsverklaring van het sanerings- of risicobeheersvoorstel;
3. de referentie en de datum van de melding tot behandeling van beperkte duur.]2
----------
(1)<BESL 2022-06-23/14, art. 1.4, 005; Inwerkingtreding : 08-08-2022>
(2)<BESL 2024-10-24/16, art. 1.3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-8d5c30a57414b56fb17ec0c0 (context by lk-8c6b445d-f12e-4aad-af6e-d56410d2124f)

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

### brussels-brudalex-2016 p-338f855cc5e11c0f08ac1a33 (cited by lk-8c6b445d-f12e-4aad-af6e-d56410d2124f)

```text
Art. 1.5.Traceerbaarheid tijdens vervoer
§ 1. Uitgezonderd de gevallen voorzien in § 2, vergezelt een voldoende ingevuld traceerbaarheidsdocument steeds het vervoer van afvalstoffen.
§ 2. In de volgende gevallen kan het vervoer van afvalstoffen gebeuren zonder een traceerbaarheidsdocument:
1. [1 de inzameling in één ophaalronde bij de eerste producenten op voorwaarde dat de lijst van ophaalpunten beschikbaar is in het voertuig:
- van niet gevaarlijke afvalstoffen, of
- van keukenafval en etensresten van categorie 3]1;
2. de inzameling van marktafval en afvalstoffen afkomstig van het reinigen van riolen in één ophaalronde;
3. het vervoer van afvalstoffen onderworpen aan de uitgebreide producentenverantwoordelijkheid door de kleinhandelaar naar zijn uitbatingszetel;
4. het vervoer door de persoon die geen uitbater van een inzamel- of verwerkingsinrichting is, van zijn eigen afvalstoffen naar:
- [1 een inzamel- of verwerkingsinrichting van afvalstoffen voor zover de vervoerde hoeveelheid afvalstoffen niet groter is dan 500 kg en de afvalstoffen geen dierlijke bijproducten of afgeleide producten zijn bedoeld in Verordening (EG) nr. 1069/2009, of]1
- een inrichting zoals bepaald in artikel 3.5.15.
[1 5. het vervoer van mest tussen twee plaatsen op hetzelfde agrarische bedrijf.]1
§ 3. Het traceerbaarheidsdocument, volledig ingevuld, is aanwezig in het vervoersmiddel of kan onmiddellijk ter beschikking gesteld worden van de overheden die belast zijn met het uitvoeren van controles.
Bij gebruik van een traceerbaarheidsdocument in elektronische vorm, worden dit document en de ondersteunende software voorafgaand goedgekeurd door het Instituut.
§ 4. [1 ...]1
§ 5. Het traceerbaarheidsdocument wordt ingevuld en ondertekend vóór het vervoer van de afvalstoffen aanvangt, door:
- de afvalstoffenhouder die zijn eigen afvalstoffen vervoert of laat vervoeren, of
- de inzamelaar, handelaar of makelaar.
Hij is verantwoordelijk voor het opvolgen van het document en bewaart het volledig ingevulde document.
Het document wordt overhandigd aan de vervoerder.
```

### brussels-brudalex-2016 p-9c52a37bce94901285631853 (context by lk-8c6b445d-f12e-4aad-af6e-d56410d2124f)

```text
[2 § 6. Het traceerbaarheidsdocument van gerecycleerde granulaten wordt ingevuld en ondertekend, vóór het vervoer aanvangt, door de producent van de gerecycleerde granulaten.
Hij is verantwoordelijk voor het aanmelden van het document in het digitaal platform van de geregistreerde beheerorganisatie waarbij hij is aangesloten.
Het document wordt overhandigd aan de vervoerder.]2
----------
(1)<BESL 2022-06-23/14, art. 1.5, 005; Inwerkingtreding : 08-08-2022>
(2)<BESL 2024-10-24/16, art. 1.4, 006; Inwerkingtreding : 01-08-2025>
```

### eu-waste-shipment-regulation-1013-2006 p-80fda6c2029a4e19f19df35c (context by lk-8c6b445d-f12e-4aad-af6e-d56410d2124f)

```text
5.2 H5.2 Organische peroxiden
6.1 H6.1 (Acuut) giftige stoffen
6.2 H6.2 Infectueuze stoffen
8 H8 Corrosieve stoffen
9 H10 Afscheiding van giftige gassen bij aanraking met lucht of water
9 H11 Toxisch (vertraagd of chronisch)
9 H12 Ecotoxisch
9 H13 Stoffen die na verwijdering op een of andere wijze een andere stof doen ontstaan (bv. een uitlogingsproduct) welke een van de hierboven genoemde eigenschappen bezit
VERVOERSWIJZE (vak 8)
R = over de weg (road)
T = per trein (train/rail)
S = over zee (sea)
A = per vliegtuig (air)
W = over binnenwateren (inland waterways)
FYSIEKE VORM (vak 13)
1. Poederig/poeder
2. Vast
3. Brei/pasta
4. Slurrie
5. Vloeibaar
```

### eu-waste-shipment-regulation-1013-2006 p-1234cc0eedf213a5f7b1124c (cited by lk-8c6b445d-f12e-4aad-af6e-d56410d2124f)

```text
6. Gasvormig
7. Andere (specificeren)
Nadere informatie, in het bijzonder over afvalstoffencodes (vak 14), d.w.z. over de bijlagen VIII en IX bij het Verdrag van Bazel, de OESO-codes en de Y-codes, is te vinden in het „Guidance/Instruction Manual”, dat verkrijgbaar is bij het OESO-secretariaat en bij het secretariaat van het Verdrag van Bazel.
BIJLAGE I B
[image: Image 5] Tekst van het beeld
Vervoersdocument voor grensoverschrijdende afvaloverbrengingen EU
1. Correspondeert met kennisgeving nr.:
2. Volgnummer/totaal aantal overbrengingen:
3. Exporteur - Kennisgever
Registratienr.:
Registratienr.:
Naam:
Adres:
Contactpersoon:
Tel.:
Fax:
E-mail:
4. Importeur — Ontvanger
Naam:
Adres:
```

### eu-waste-shipment-regulation-1013-2006 p-45dd7612e5682776c49a3f80 (context by lk-8c6b445d-f12e-4aad-af6e-d56410d2124f)

```text
Contactpersoon:
Tel.:
Fax:
E-mail:
5. Feitelijke hoeveelheid:
kg:
liter:
6. Feitelijke overbrengingsdatum:
7. Verpakking
type(s) (1):
Aantal verpakkingen:
Bijzondere voorzorgsmaatregelen (2):
Ja
Neen
8 a) Eerste vervoerder (3):
Registratienr.:
Naam:
Adres:
Tel.:
Fax:
```

### eu-waste-shipment-regulation-2024-1157 p-5d08b7f2e8df18291425e34c (context by lk-8c6b445d-f12e-4aad-af6e-d56410d2124f)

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

### eu-waste-shipment-regulation-2024-1157 p-b0359583b6644b44de92a93e (cited by lk-8c6b445d-f12e-4aad-af6e-d56410d2124f)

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

### eu-waste-shipment-regulation-2024-1157 p-ce0337dd67a64af81d18d154 (cited by lk-8c6b445d-f12e-4aad-af6e-d56410d2124f)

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

### eu-waste-shipment-regulation-2024-1157 p-888e7ea9f33b2cd601a23d53 (context by lk-8c6b445d-f12e-4aad-af6e-d56410d2124f)

```text
(3) Richtlijn 2008/98/EG van het Europees Parlement en de Raad van 19 november 2008 betreffende afvalstoffen en tot intrekking van een aantal richtlijnen (PB L 312 van 22.11.2008, blz. 3).
(4) Verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad van 14 juni 2006 betreffende de overbrenging van afvalstoffen (PB L 190 van 12.7.2006, blz. 1).
(5) PB L 39 van 16.2.1993, blz. 3.
(6) Besluit 93/98/EEG van de Raad van 1 februari 1993 betreffende de sluiting namens de Gemeenschap van het Verdrag inzake de beheersing van de grensoverschrijdende overbrenging van gevaarlijke afvalstoffen en de verwijdering ervan (Verdrag van Bazel) (PB L 39 van 16.2.1993, blz. 1).
(7) Wijziging van het Verdrag van Bazel (“wijziging betreffende het verbod”), vastgesteld bij Besluit III/1 van de partijen bij het Verdrag van Bazel.
(8) Besluit 97/640/EG van de Raad van 22 september 1997 inzake de goedkeuring namens de Gemeenschap van de wijziging van het Verdrag inzake de beheersing van de grensoverschrijdende overbrenging van gevaarlijke afvalstoffen en de verwijdering ervan (Verdrag van Bazel) als vastgelegd in Besluit III/1 van de Conferentie der partijen (PB L 272 van 4.10.1997, blz. 45) en Verordening (EG) nr. 120/97 van de Raad van 20 januari 1997 tot wijziging van Verordening (EEG) nr. 259/93 betreffende toezicht en controle op de overbrenging van afvalstoffen binnen, naar en uit de Europese Gemeenschap (PB L 22 van 24.1.1997, blz. 14).
(9) OESO/LEGAL/0266.
(10) Verordening (EG) nr. 1069/2009 van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot intrekking van Verordening (EG) nr. 1774/2002 (verordening dierlijke bijproducten) (PB L 300 van 14.11.2009, blz. 1).
(11) Verordening (EU) nr. 1257/2013 van het Europees Parlement en de Raad van 20 november 2013 inzake scheepsrecycling, en tot wijziging van Verordening (EG) nr. 1013/2006 en van Richtlijn 2009/16/EG (PB L 330 van 10.12.2013, blz. 1).
(12) Verordening (EU) 2019/1021 van het Europees Parlement en de Raad van 20 juni 2019 betreffende persistente organische verontreinigende stoffen (PB L 169 van 25.6.2019, blz. 45).
(13) Verordening (EU) 2021/1119 van het Europees Parlement en de Raad van 30 juni 2021 tot vaststelling van een kader voor de verwezenlijking van klimaatneutraliteit, en tot wijziging van Verordening (EG) nr. 401/2009 en Verordening (EU) 2018/1999 (“Europese klimaatwet”) (PB L 243 van 9.7.2021, blz. 1).
(14) Richtlijn 1999/31/EG van de Raad van 26 april 1999 betreffende het storten van afvalstoffen (PB L 182 van 16.7.1999, blz. 1).
(15) Richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) (PB L 334 van 17.12.2010, blz. 17).
(16) Verordening (EU) 2020/1056 van het Europees Parlement en de Raad van 15 juli 2020 inzake elektronische informatie over goederenvervoer (PB L 249 van 31.7.2020, blz. 33).
(17) Verordening (EU) 2022/2399 van het Europees Parlement en de Raad van 23 november 2022 tot instelling van de éénloketomgeving van de Europese Unie voor de douane en tot wijziging van Verordening (EU) nr. 952/2013 (PB L 317 van 9.12.2022, blz. 1).
(18) PB L 124 van 17.5.2005, blz. 4.
(19) Richtlijn 2003/4/EG van het Europees Parlement en de Raad van 28 januari 2003 inzake de toegang van het publiek tot milieu-informatie en tot intrekking van Richtlijn 90/313/EEG van de Raad (PB L 41 van 14.2.2003, blz. 26).
(20) Richtlijn 94/62/EG van het Europees Parlement en de Raad van 20 december 1994 betreffende verpakking en verpakkingsafval (PB L 365 van 31.12.1994, blz. 10).
(21) Richtlijn (EU) 2019/904 van het Europees Parlement en de Raad van 5 juni 2019 betreffende de vermindering van de effecten van bepaalde kunststofproducten op het milieu (PB L 155 van 12.6.2019, blz. 1).
(22) Verordening (EU) 2023/2055 van de Commissie van 25 september 2023 tot wijziging van bijlage XVII bij Verordening (EG) nr. 1907/2006 van het Europees Parlement en de Raad inzake de registratie en beoordeling van en de autorisatie en beperkingen ten aanzien van chemische stoffen (Reach) wat betreft synthetische polymeermicrodeeltjes (PB L 238 van 27.9.2023, blz. 67).
```

### eu-waste-shipment-regulation-2024-1157 p-ac33eb32f6e538fc939251cb (context by lk-8c6b445d-f12e-4aad-af6e-d56410d2124f)

```text
Artikel 63 | —
```

### eu-waste-shipment-regulation-2024-1157 p-a78e2701c43b894d5a50e105 (cited by lk-8c6b445d-f12e-4aad-af6e-d56410d2124f)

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

### brussels-waste-ordinance-2012 p-b4a257fe37633dc841901ebe (context by lk-bb005969-7580-4afa-8e86-eb018b8e76b0)

```text
Art. 2. Deze ordonnantie zet Richtlijn 2008/98/EG van het Europees Parlement en de Raad van 19 november 2008 betreffende afvalstoffen en tot opheffing van een aantal Richtlijn en om.
Deze ordonnantie zet, in haar toepassingsgebied, Richtlijn 2008/99/EG van het Europees Parlement en de Raad van 19 november 2008 betreffende de bescherming van het milieu door middel van het strafrecht om.
HOOFDSTUK 2. - Algemene bepalingen
Afdeling 1. - Definities
```

### brussels-waste-ordinance-2012 p-b74e0d4be5c2d23db02d8782 (cited by lk-bb005969-7580-4afa-8e86-eb018b8e76b0)

```text
Art. 3.Voor de toepassing van deze ordonnantie wordt verstaan onder :
1° " afvalstof " : elke stof of elk voorwerp waarvan de houder zich ontdoet, voornemens is zich te ontdoen of zich moet ontdoen;
2° " gevaarlijke afvalstof " : een afvalstof die een of meer van de in bijlage 3 genoemde gevaarlijke eigenschappen bezit;
[2 2/1° " niet-gevaarlijke afvalstof " : een afvalstof die niet onder 2° valt ;]2
3° " afgewerkte olie " : alle soorten minerale of synthetische smeerolie of industriële olie die ongeschikt is geworden voor het gebruik waarvoor zij oorspronkelijk bestemd was, zoals gebruikte olie van verbrandingsmotoren en versnellingsbakken, alsmede smeerolie, olie voor turbines en hydraulische oliën;
4° " bioafval " : biologisch afbreekbaar tuin- en plantsoenafval, levensmiddelen- en keukenafval [2 van huishoudens, kantoren, restaurants, groothandel, kantines]2, cateringfaciliteiten en winkels en vergelijkbare afvalstoffen van de levensmiddelenindustrie;
[2 4/1° " levensmiddelenafval " : alle levensmiddelen als omschreven in artikel 2 van Verordening (EG) nr. 178/2002 van het Europees Parlement en de Raad die afvalstoffen zijn geworden ;]2
[2 4/2° " bouw- en sloopafval " : afvalstoffen die geproduceerd worden door bouw- en sloopwerkzaamheden ;]2
5° " huishoudelijke afvalstoffen " : afvalstoffen die afkomstig zijn van normale huishoudelijke activiteiten;
6° [2 " stedelijk afval " :
a) gemengd afval en gescheiden ingezameld afval van huishoudens, met inbegrip van papier en karton, glas, metaal, plastic, bioafval, hout, textiel, verpakking, afgedankte elektrische en elektronische apparatuur, afgedankte batterijen en accu's, en grofvuil, met inbegrip van matrassen en meubels ;
b) gemengd afval en gescheiden ingezameld afval uit andere bronnen indien dat afval in aard en samenstelling vergelijkbaar is met afval van huishoudens.
Stedelijk afval omvat niet afval van productie, landbouw, bosbouw, visserij, septische tanks en het riolerings- en zuiveringsstelsel, met inbegrip van zuiveringsslib, afgedankte voertuigen of bouw- en sloopafval.
Deze definitie doet geen afbreuk aan de toewijzing van verantwoordelijkheden voor afvalbeheer tussen publieke en private actoren ;]2
7° " afvalstoffenproducent " : eenieder wiens activiteiten afvalstoffen voortbrengen (eerste producent) of eenieder die voorbehandelingen, vermengingen of andere bewerkingen verricht die leiden tot een wijziging in de aard of de samenstelling van die afvalstoffen;
8° " afvalstoffenhouder " : de afvalstoffen-producent dan wel de persoon die de afvalstoffen in zijn bezit heeft;
9° " handelaar " : iedere onderneming die als verantwoordelijke optreedt bij het aankopen en vervolgens verkopen van afval, met inbegrip van handelaars die de afvalstoffen niet fysiek in hun bezit hebben;
10° " makelaar " : iedere onderneming die ten behoeve van anderen de verwijdering of de nuttige toepassing van afvalstoffen organiseert, met inbegrip van makelaars die de afvalstoffen niet fysiek in hun bezit hebben;
11° " inzamelaar " : elke onderneming die beroepsmatig afvalstoffen inzamelt;
12° " vervoerder " : elke onderneming die beroepsmatig afvalstoffen vervoert;
```

### brussels-waste-ordinance-2012 p-6798378f73b4230128d3f313 (context by lk-bb005969-7580-4afa-8e86-eb018b8e76b0)

```text
13° " producent van het product " : de persoon die beroepsmatig producten ontwikkelt, vervaardigt, behandelt, verwerkt, verkoopt of invoert;
[2 13/1° : " regeling voor uitgebreide producentenverantwoordelijkheid " : een reeks door de Regering vastgestelde maatregelen om ervoor te zorgen dat producenten van producten de financiële of financiële en organisatorische verantwoordelijkheid dragen voor het beheer van de afvalfase van de levenscyclus van een product ;]2
14° " afvalstoffenbeheer " : inzameling, vervoer, nuttige toepassing [2 (inclusief sortering)]2 en verwijdering van afvalstoffen, met inbegrip van het toezicht op die handelingen en de nazorg voor de stortplaatsen na sluiting en met inbegrip van activiteiten van handelaars of makelaars;
15° " inzameling " : het verzamelen van afvalstoffen, inclusief de voorlopige sortering en de voorlopige opslag van afvalstoffen, om ze daarna te vervoeren naar een afvalverwerkingsinstallatie;
16° " gescheiden inzameling " : de inzameling waarbij een afvalstroom gescheiden wordt naar soort en aard van het afval om een specifieke behandeling te vergemakkelijken;
17° " preventie " : maatregelen die worden genomen voordat een stof, materiaal of product afvalstof is geworden, ter vermindering van :
a) de hoeveelheid afvalstoffen, inclusief via het hergebruik van producten of de verlenging van de levensduur van producten;
b) de negatieve gevolgen van de geproduceerde afvalstoffen voor het milieu en de menselijke gezondheid; of
c) het gehalte aan [2 gevaarlijke]2 stoffen in materialen en producten;
18° " hergebruik " : elke handeling waarbij producten of componenten die geen afvalstoffen zijn, opnieuw worden gebruikt voor hetzelfde doel als dat waarvoor zij waren bedoeld;
19° " verwerking " : nuttige toepassing of verwijdering, met inbegrip van aan toepassing of verwijdering voorafgaande voorbereidende handelingen;
20° " nuttige toepassing " : elke handeling met als voornaamste resultaat dat afvalstoffen een nuttig doel dienen door hetzij in de betrokken installatie, hetzij in de ruimere economie andere materialen te vervangen die anders voor een specifieke functie zouden zijn gebruikt, of waardoor de afvalstof voor die functie wordt klaargemaakt. Bijlage 2 bevat een niet-limitatieve lijst van nuttige toepassingen;
[2 20/1° " materiaalterugwinning " : andere handeling voor nuttige toepassing dan de terugwinning van energie en de herverwerking tot materialen die bestemd zijn om te worden gebruikt als brandstoffen of andere middelen voor het opwekken van energie. Daartoe behoren onder meer voorbereiding voor hergebruik, recycling en opvulling ;
20/2° " opvulling " : handeling voor nuttige toepassing waarbij niet-gevaarlijk afval wordt gebruikt voor het herstel van uitgegraven terreinen of voor civieltechnische toepassingen bij de landschapsaanleg. Afval dat wordt gebruikt voor opvulling moet dienen ter vervanging van niet-afvalmaterialen, geschikt zijn voor de voornoemde doelen en worden beperkt tot de hoeveelheid die strikt noodzakelijk is om deze doelen te bereiken ;]2
21° " voorbereiding voor hergebruik " : elke nuttige toepassing bestaande uit controleren, schoonmaken of repareren, waarbij producten of componenten van producten, die afvalstoffen zijn geworden, worden klaargemaakt zodat ze zullen worden hergebruikt zonder dat verdere voorbehandeling nodig is;
22° " recycling " : elke nuttige toepassing waardoor afvalstoffen opnieuw worden bewerkt tot producten, materialen of stoffen, voor het oorspronkelijke doel of voor een ander doel. Dit omvat het opnieuw bewerken van organisch afval, maar het omvat niet energieterugwinning, noch het opnieuw bewerken tot materialen die bestemd zijn om te worden gebruikt als brandstof of als opvulmateriaal;
23° " verwijdering " : iedere handeling die geen nuttige toepassing is zelfs indien de handeling er in tweede instantie toe leidt dat stoffen of energie worden teruggewonnen. Bijlage 1 bevat een niet-limitatieve lijst van verwijderingshandelingen;
24° " regeneratie van afgewerkte oliën " : iedere recycling die door middel van zuivering van afgewerkte, met name door extractie van verontreinigingen, oxidatieproducten en additieven die deze oliën bevatten, basisolie oplevert;
25° " beste beschikbare technieken " : de beste beschikbare technieken gedefinieerd in artikel 3, 21°, van de ordonnantie van 5 juni 1997;
26° " afvalverbrandingsinstallatie " : elke uitrusting of vaste of mobiele technische eenheid die specifiek bestemd is voor de thermische behandeling van afval, al dan niet met terugwinning van de geproduceerde verbrandingswarmte. De thermische behandeling omvat de verbranding door oxidatie of elk ander thermisch behandelingsproces zoals pyrolise, vergassing en plasmaproces, voor zover de producten van de behandeling vervolgens worden verbrand;
```

### brussels-waste-ordinance-2012 p-0254ebff1b769b650af71aff (context by lk-bb005969-7580-4afa-8e86-eb018b8e76b0)

```text
Art. 4.Bij deze ordonnantie worden maatregelen vastgesteld ter bescherming van het milieu en de menselijke gezondheid door preventie of beperking [1 van de productie van afvalstoffen en]1 van de negatieve gevolgen van de productie en het beheer van afvalstoffen, door beperking van gevolgen in het algemeen van het gebruik van hulpbronnen en door verbetering van de efficiëntie van het gebruik ervan [1 die van cruciaal belang zijn voor de overgang naar een circulaire economie en voor het waarborgen van het concurrentievermogen op de lange termijn]1.
----------
(1)<ORD 2021-05-06/01, art. 3, 008; Inwerkingtreding : 22-05-2021>
```

### brussels-waste-ordinance-2012 p-4a46553e3fd1127360c1c39d (cited by lk-bb005969-7580-4afa-8e86-eb018b8e76b0)

```text
Art. 5.Deze ordonnantie is niet van toepassing op :
1° afvalwater onderworpen aan de bepalingen van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging, van de ordonnantie van 20 oktober 2006 tot opstelling van een kader voor het waterbeleid of hun uitvoeringsmaatregelen;
2° gasvormige effluenten die in de atmosfeer worden uitgestoten en het koolstofdioxide dat wordt opgevangen en getransporteerd met het oog op de geologische opslag ervan en dat daadwerkelijk wordt opgeslagen in geologische formaties overeenkomstig Richtlijn 2009/31/EG van het Europees Parlement en de Raad van 23 april 2009 betreffende de geologische opslag van koolstofdioxide of uitgesloten van het toepassingsdomein van die Richtlijn krachtens haar artikel 2, paragraaf 2;
3° bodem (in situ) met inbegrip van niet-uitgegraven verontreinigde grond en duurzaam met de bodem verbonden gebouwen;
4° radioactieve afvalstoffen andere dan de vrijgegeven afvalstoffen in de zin van het samenwerkingsakkoord tussen de federale Staat en de Gewesten van 17 oktober 2002 met betrekking tot het beheer van vrijgegeven afvalstoffen;
5° stoffelijke overschotten, met uitzondering van dierenlijken;
[1 6° stoffen die bestemd zijn voor gebruik als voedermiddelen als omschreven in artikel 3, paragraaf 2, onder g), van Verordening (EG) nr. 767/2009 van het Europees Parlement en de Raad en die geen dierlijke bijproducten bevatten of daaruit bestaan.]1
----------
(1)<ORD 2021-05-06/01, art. 4, 008; Inwerkingtreding : 22-05-2021>
Afdeling 3. - Algemene principes
Onderafdeling 1. - Afvalhiërarchie
```

### brussels-waste-ordinance-2012 p-bceab1c04299e90438e73ea3 (context by lk-bb005969-7580-4afa-8e86-eb018b8e76b0)

```text
Art. 6.Bij het opstellen van wetgeving en beleidsinitiatieven voor de preventie en het beheer van afvalstoffen wordt als prioriteitsvolgorde de volgende afvalhiërarchie gehanteerd :
1° preventie;
2° voorbereiding voor hergebruik;
3° recycling;
4° andere nuttige toepassing, met name energieterugwinning; en tevens
5° verwijdering.
De Regering kan beslissen dat wordt afgeweken van de in het eerste lid beoogde hiërarchie, wanneer de voor bepaalde afvalstromen goedgekeurde maatregelen het mogelijk maken om over het geheel genomen een beter milieuresultaat te bereiken en indien dit op grond van het levenscyclusdenken met betrekking tot de algemene effecten van het produceren en beheren van dergelijke afvalstoffen gerechtvaardigd is.
Er wordt rekening gehouden met de algemene milieubeschermingsprincipes, zoals het voorzorgs- en duurzaamheidsbeginsel, de technische uitvoerbaarheid en economische haalbaarheid, de bescherming van hulpbronnen, alsook met de algemene effecten voor milieu en menselijke gezondheid en op economisch en maatschappelijk gebied, overeenkomstig de artikelen 4 en 17.
[1 De Regering maakt gebruik van economische instrumenten en andere maatregelen om prikkels te bieden voor de toepassing van de afvalstoffenhiërarchie, zoals die welke zijn vermeld in bijlage 5 of andere passende instrumenten en maatregelen.]1
----------
(1)<ORD 2021-05-06/01, art. 5, 008; Inwerkingtreding : 22-05-2021>
Onderafdeling 2. - Beginselen van zelfvoorziening en nabijheid
```

### brussels-waste-ordinance-2012 p-12e113129d88c2774dcda83e (cited by lk-bb005969-7580-4afa-8e86-eb018b8e76b0)

```text
27° " ingedeelde inrichting " : de gehele ingedeelde inrichting gedefinieerd in artikel 3, 1° van de ordonnantie van 5 juni 1997;
28° " milieuvergunning " : de toelating voor ingedeelde inrichtingen van klasse I.A, I.B en II in overeenstemming met de ordonnantie van 5 juni 1997;
29° " aangifte " : de verrichte aangifte betreffende de ingedeelde inrichtingen van klasse III en I.C in overeenstemming met de ordonnantie van 5 juni 1997;
30° " erkenning " : de afgeleverde erkenning in overeenstemming met titel IV van de ordonnantie van 5 juni 1997;
31° " registratie " : de verrichte registratie in overeenstemming met titel IVbis van de ordonnantie van 5 juni 1997;
32° [2 " Leefmilieu Brussel " : de instelling van openbaar nut als bedoeld in artikel 1, § 1, van het koninklijk besluit van 8 maart 1989 tot oprichting van Leefmilieu Brussel, bevestigd bij artikel 41 van de wet van 16 juni 1989 houdende diverse institutionele hervormingen;]2
33° " Agentschap " : Gewestelijk Agentschap voor Netheid, opgericht door de ordonnantie van 19 juli 1990 houdende oprichting van het Gewestelijk Agentschap voor Netheid;
34° " Verordening (EG) nr. 1013/2006 " : Verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad van 14 juni 2006 betreffende de overbrenging van afvalstoffen;
35° " Richtlijn 2008/98/EG " : Richtlijn 2008/98/EG van het Europees Parlement en de Raad van 19 november 2008 betreffende afvalstoffen en tot intrekking van een aantal Richtlijn en;
36° " ordonnantie van 5 juni 1997 " : de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen;
37° " ordonnantie van 25 maart 1999 " : de ordonnantie van 25 maart 1999 betreffende de opsporing, de vaststelling, de vervolging en de bestraffing van misdrijven inzake leefmilieu;
38° " ordonnantie van 18 maart 2004 " : de ordonnantie van 18 maart 2004 betreffende de milieueffectenbeoordeling van bepaalde plannen en programma's.
----------
(1)<ORD 2018-05-03/03, art. 3, 007; Inwerkingtreding : 24-05-2018>
(2)<ORD 2021-05-06/01, art. 2, 008; Inwerkingtreding : 22-05-2021>
Afdeling 2. - Doel en toepassingsgebied
```

### brussels-soil-ordinance-2009 p-b6901288798bbce45a715626 (context by lk-bb005969-7580-4afa-8e86-eb018b8e76b0)

```text
Art. 71.§ 1. De houders van de verplichting inzake behandeling van de bodemverontreiniging die de afwijking bedoeld in artikel 17, § 2, wensen toe te passen of de verplichting bedoeld in artikel 23, § 3, wensen over te dragen, stellen aan het Instituut per aangetekend schrijven [1 of via elektronische weg]1 een bedrag ter financiële zekerheid voor dat overeenstemt met de [2 ...]2 geraamde kostprijs voor de uitvoering van de verplichting inzake de behandeling van de bodemverontreiniging. Dat bedrag wordt berekend en verantwoord door een bodemverontreinigingsdeskundige, rekening houdend met de reële situatie van het terrein [2 ...]2.
[2 § 1/1. De houders van de verplichting inzake behandeling van de bodemverontreiniging die de afwijking bedoeld in artikel 17, § 3 wensen toe te passen of deze verplichting bedoeld in artikel 23, § 3 wensen over te dragen, stellen aan het Instituut per aangetekend schrijven of via elektronische weg een bedrag ter financiële zekerheid voor dat overeenstemt met de maximale geraamde kostprijs voor de uitvoering van de verplichting inzake de behandeling van de bodemverontreiniging. Dat bedrag wordt berekend en verantwoord door een bodemverontreinigingsdeskundige, rekening houdend met de reële situatie van het terrein en, in voorkomend geval, de financieel minst gunstige hypothesen. ]2
§ 2. Deze financiële zekerheden kunnen de vorm aannemen van waarborgen, bankgaranties, of van het inpandgeven van gelden of effecten in handen van de instrumenterende notaris of verzekeringen. Ze worden gesteld ten voordele [2 van de overnemer van de zakelijke rechten ]2, binnen de termijn en volgens de modaliteiten die het Instituut bepaalt, onverminderd de bepalingen in § 3. De financiële zekerheden kunnen progressief vrijgegeven worden naar gelang de vorderingen van de uitvoering van de verplichting inzake behandeling van de bodemverontreiniging [2 , mits het gunstig advies van het Instituut. Een overnemer die gebruik wil maken van de financiële garantie, brengt het Instituut en de huidige houder van de verplichting er per aangetekend schrijven of via elektronische weg van op de hoogte dat hij houder van de verplichting inzake behandeling wil worden. ]2
§ 3. De Regering kan de aard en de modaliteiten voor de berekening en de samenstelling van de financiële zekerheden nader bepalen.
----------
(1)<ORD 2011-02-03/01, art. 3, 002; Inwerkingtreding : 04-02-2011>
(2)<ORD 2017-06-23/23, art. 75, 004; Inwerkingtreding : 23-07-2017>
Uitgegraven en aangevulde grond.
```

### brussels-soil-ordinance-2009 p-40ed65ecf2579212f251d628 (cited by lk-bb005969-7580-4afa-8e86-eb018b8e76b0)

```text
Art. 72. Om bodemaantasting te voorkomen, legt de Regering de voorwaarden vast voor het gebruik, het transport, de opslag, de behandeling en de traceerbaarheid van uitgegraven en aangevulde grond.
HOOFDSTUK IX. - Financiering.
[1 Fondsen, premies en subsidies]1
----------
(1)< ORD 2017-06-23/23, art. 76, 004; Inwerkingtreding : 23-07-2017>
```

### brussels-soil-ordinance-2009 p-d8a88ee85f87c463259b6ade (context by lk-bb005969-7580-4afa-8e86-eb018b8e76b0)

```text
Art. 73.[1 §1.]1 Binnen de grenzen van het beschikbare budget kan het Instituut premies toekennen voor de uitvoering van een verkennend bodemonderzoek of de behandeling van een weesverontreiniging van de bodem.
De Regering bepaalt het bedrag, de begunstigden, de toekenningsvoorwaarden en de aanvraag- en toekenningsprocedure van de premies.
[1 Deze premies dekken de totale kostprijs van het verkennend bodemonderzoek indien er geen verontreiniging vastgesteld is of in het geval van een weesverontreiniging. Bij aanwezigheid van een weesverontreiniging dekken deze premies ook de totale kostprijs van de daaropvolgende onderzoeken en voorstellen. De Regering kan, uitzonderlijk, in feite of in rechte, de premies voor risicobeheer of de sanering van weesverontreinigingen verhogen. De redenen waarom een aanvullende financiële steun toegekend zou kunnen worden, worden in een uitvoeringsbesluit vastgelegd ;]1
[1 § 2. Een gewestelijk fonds voor de behandeling van weesverontreinigingen in de bodem kan opgericht worden, dat hierna " het Fonds " wordt genoemd.
De opdracht van het Fonds is om alle of een deel van de kosten terug te betalen die ter uitvoering van deze ordonnantie voor de behandeling van deze verontreiniging werden gemaakt door de houders van verplichtingen die voortvloeien uit de toepassing van de ordonnantie of door het Instituut met toepassing van de ordonnantie. Elke tussenkomst van het Fonds maakt het voorwerp uit van een overeenkomst tussen het Fonds en de begunstigde.
De Regering kan onder meer het financieringsbeleid, de voorwaarden en de tegemoetkomingsgrenzen van het Fonds bepalen en de tussenkomstprocedure verduidelijken. ]1
----------
(1)<ORD 2017-06-23/23, art. 76, 004; Inwerkingtreding : 23-07-2017>
Sectorale overeenkomsten.
```

### brussels-brudalex-2016 p-e4ebcf4fde990015ae578473 (context by lk-bb005969-7580-4afa-8e86-eb018b8e76b0)

```text
Art. 4.8.30. [1 Rapportering aan Leefmilieu Brussel
De geregistreerde beheerorganisatie bezorgt jaarlijks aan Leefmilieu Brussel, vóór 15 maart van het jaar volgend op het boekjaar, een rapport dat minstens volgende gegevens bevat:
1. de hoeveelheid geproduceerde gerecycleerde granulaten voor een gebruik niet in of op de bodem in het Brussels Hoofdstedelijk Gewest, per breker op basis van de conformiteitsverklaringen en plaats van productie;
2. de hoeveelheid gebruikte gerecycleerde granulaten niet in of op de bodem in het Brussels Hoofdstedelijk Gewest op basis van de ontvangstmeldingen en de toepassingen zoals bepaald in artikel 4.8.1;
3. het jaarverslag van de werking van de geregistreerde beheerorganisatie met inbegrip van het aantal periodieke controles per breker.
De vorm en de modaliteiten van deze rapportering worden bepaald door Leefmilieu Brussel.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
HOOFDSTUK 9. [1 - Gronden en gerecycleerde granulaten gebruikt in of op de bodem]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
Afdeling 1. [1 - Algemeen]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-ab2132c9a6196180a0d2af90 (cited by lk-bb005969-7580-4afa-8e86-eb018b8e76b0)

```text
Art. 4.9.1. [1 § 1. In dit hoofdstuk zijn de volgende definities van toepassing:
1° "grond": vaste bestanddelen van de bodem, die vrij komen naar aanleiding van ontgravingen of bodembehandeling en waarvan het gehalte aan steenachtige bodemvreemde stoffen niet hoger is dan vijfentwintig massaprocent en waarvan het gehalte aan andere bodemvreemde stoffen niet hoger is dan één massa- en volumeprocent.
Ditzelfde type materiaal dat afkomstig is van een vergund grondbehandelingscentrum, een tijdelijke opslagplaats of een ontginning is inbegrepen in deze definitie;
2° "gebruik in of op de bodem": een toepassing in contact met de bodem, met als doel het opvullen van ontgravingen, het nivelleren, het stabiliseren of het ophogen van terreinen en waarbij de toepassing geen deel uitmaakt van een constructie;
3° "bodemvreemde stoffen": stoffen of afvalstoffen die niet aanwezig zijn in een natuurlijke onverstoorde bodem, waaronder:
- bodemvreemde stenen zoals metselwerkpuin, betonpuin en steenslag;
- bodemvreemd steenachtig materiaal zoals asfaltpuin, freesasfalt, slakken, assen, sintels, glas, tegels, keramiek, kunstleien, cellenbeton, geëxpandeerde klei;
- bodemvreemd niet-steenachtig materiaal zoals plastic, gips, kalk, roofing, bitumen, rubber, isolatiematerialen (zoals piepschuim), metalen (zoals bouten, moeren, schroot), hout (behandeld of onbehandeld), asbestverdacht materiaal, papier, kurk, textiel;
4° "reeds bestaande ophoging": bodemlaag die vóór 20 januari 2005 door de mens werd aangebracht om de topografie aan te passen naar zijn behoeften en die wordt gekenmerkt door een heterogene samenstelling (slib, zand, klei, bakstenen, beton, puin van metselwerk) die soms verontreinigd is door zware metalen en/of polycyclische aromatische koolwaterstoffen (PAK);
5° "werkzone": de zone die vastgesteld is in het kader van eenzelfde project en die bestaat uit een geheel van aaneensluitende percelen met soortgelijke kenmerken. Het betreft kenmerken die een betekenisvol effect op het milieu hebben of een betekenisvol risico voor de volksgezondheid inhouden.
§ 2. Onverminderd artikel 3, 8° van de ordonnantie afvalstoffen wordt in dit hoofdstuk verstaan onder "afvalstoffenhouder", in de aangegeven volgorde:
1. de opdrachtgever van de grondwerken op de plaats van uitgraving, zoals een bouwheer, een projectontwikkelaar, een houder van zakelijke rechten, of;
2. de aannemer verantwoordelijk voor de grondwerken op de plaats van uitgraving, of;
3. de inzamelaar, handelaar of makelaar van afvalstoffen, of;
4. de hiervoor vergunde inzamel- of verwerkingsinrichting van afvalstoffen.
§ 3. Dit hoofdstuk is van toepassing op het gebruik van:
1. gronden;
2. gerecycleerde granulaten die in of op de bodem gebruikt worden, in tegenstelling tot gerecycleerde granulaten behandeld in hoofdstuk 8.
§ 4. Tenzij anders of specifiek bepaald, zijn titels I en III van toepassing.]1
----------
```

### brussels-brudalex-2016 p-7bac1a1bcb0ae9756961a79f (cited by lk-bb005969-7580-4afa-8e86-eb018b8e76b0)

```text
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
Afdeling 2. [1 - Voorwaarden voor gebruik]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
Onderafdeling 1. [1 - Algemeen]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-ef5ecd1f1d70991cfc21d3e0 (context by lk-bb005969-7580-4afa-8e86-eb018b8e76b0)

```text
Art. 4.9.2. [1 § 1. Het is verboden om verschillende partijen gronden of gerecycleerde granulaten met een verschillende milieuhygiënische kwaliteit, of met andere materialen, te mengen met als doel of resultaat voor de gemengde partij een gebruik in aanmerking te laten komen die voor de niet-gemengde partijen niet is toegestaan.
§ 2. Om aan de voorwaarden van dit hoofdstuk te voldoen, kunnen gronden of gerecycleerde granulaten een fysische, chemische of biologische behandeling ondergaan.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### eu-f-gas-regulation-2024-573 p-85384a4d0134cd79db2920c0 (context by lk-09b3e1a7-e16a-4db8-9ac3-d0a3b7c10007, lk-68e0bcf2-e16a-4db8-9ac3-d0a3b7c10006)

```text
Artikel 18
Voorwaarden voor registratie en ontvangst van quota
1.
Quota worden uitsluitend toegewezen aan producenten of importeurs die een vestiging hebben binnen de Unie, of die een enige vertegenwoordiger met een vestiging binnen de Unie hebben aangewezen die de volledige verantwoordelijkheid voor de naleving van deze verordening en van de vereisten van titel II van Verordening (EG) nr. 1907/2006 op zich neemt. De enige vertegenwoordiger kan dezelfde zijn als die welke is aangewezen op grond van artikel 8 van Verordening (EG) nr. 1907/2006.
2.
Alleen producenten en importeurs die gedurende drie opeenvolgende jaren voorafgaand aan de toewijzingsperiode ervaring hebben opgedaan in de handel met chemische stoffen, of met de service van koeling-, klimaatregelings-, of brandbeveiligingsapparatuur of van warmtepompen, kunnen een in artikel 17, lid 3, bedoelde verklaring indienen of op die basis een quotum op grond van artikel 17, lid 4, toegewezen krijgen. De producenten en importeurs leggen de Commissie daartoe desgevraagd bewijsstukken voor.
3.
Met het oog op de registratie in het F-gasportaal moeten producenten en importeurs een fysiek adres opgeven waar de onderneming is gevestigd en van waaruit zij haar activiteiten uitoefent. Per fysiek adres mag slechts één onderneming zijn geregistreerd.
Voor de indiening van een quotaverklaring op grond van artikel 17, lid 3, en voor de ontvangst van de quotumtoewijzing op grond van artikel 17, lid 4, alsook voor de vaststelling van de referentiewaarden op grond van artikel 17, lid 1, worden alle ondernemingen met dezelfde uiteindelijke begunstigde als een onderneming beschouwd. Tenzij anders aangegeven door de uiteindelijke begunstigde, heeft alleen de onderneming die als eerste in het F-gasportaal is ingeschreven recht op een referentiewaarde op grond van artikel 17, lid 1, en op een quotumtoewijzing op grond van artikel 17, lid 4.
```

### eu-f-gas-regulation-2024-573 p-d02b3ed320151f62d82ea898 (cited by lk-09b3e1a7-e16a-4db8-9ac3-d0a3b7c10007, lk-68e0bcf2-e16a-4db8-9ac3-d0a3b7c10006)

```text
Artikel 19
Met fluorkoolwaterstoffen voorgevulde producten of apparatuur
1.
Met in deel 1 van bijlage I vermelde stoffen voorgevulde koeling- en klimaatregelingsapparatuur, warmtepompen en doseerinhalatoren worden niet in de handel gebracht, tenzij die stoffen waarmee die producten of apparatuur zijn (is) voorgevuld, zijn opgenomen in de in dit hoofdstuk bedoelde quotumregeling.
Het in de eerste alinea vastgestelde verbod is met ingang van 1 januari 2025 van toepassing op dergelijke doseerinhalatoren.
2.
Bij het in de handel brengen van de in lid 1 bedoelde voorgevulde producten of apparatuur moeten fabrikanten en importeurs van producten of apparatuur ervoor zorgen dat de naleving van lid 1 volledig gedocumenteerd is en stellen zij in dat verband een conformiteitsverklaring op.
Door de opstelling van de conformiteitsverklaring nemen de fabrikanten en importeurs van producten of apparatuur de verantwoordelijkheid op zich voor de naleving van dit lid en lid 1.
Fabrikanten en importeurs van producten of apparatuur bewaren de documentatie en de conformiteitsverklaring gedurende een periode van minstens vijf jaar nadat die producten of apparatuur in de handel zijn (is) gebracht en zij stellen die op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
3.
Indien fluorkoolwaterstoffen in de in lid 1 vermelde producten of apparatuur niet vóór het vullen van de producten of apparatuur in de handel zijn gebracht, zorgen de importeurs van die producten of apparatuur er met ingang van 30 april 2025 en vervolgens elk jaar voor dat de nauwkeurigheid van de documentatie, de conformiteitsverklaring en de waarheidsgetrouwheid van hun verslag op grond van artikel 26, lid 7, voor het voorafgaande kalenderjaar, met een redelijke mate van zekerheid, door een onafhankelijke, in het F-gasportaal geregistreerde auditor wordt bevestigd.
De onafhankelijke auditor is:
a)
ofwel erkend op grond van Richtlijn 2003/87/EG van het Europees Parlement en de Raad ( 3 ), ofwel
b)
overeenkomstig de wetgeving van de betrokken lidstaat geaccrediteerd om financiële staten te verifiëren.
4.
De Commissie bepaalt, door middel van uitvoeringshandelingen, de nadere regelingen met betrekking tot de in lid 2 bedoelde conformiteitsverklaring, de verificatie door de onafhankelijke auditor en de accreditatie van auditors. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
5.
Een importeur van de in lid 1 bedoelde producten of apparatuur die geen vestiging binnen de Unie heeft, wijst een enige vertegenwoordiger met een vestiging binnen de Unie aan die de volledige verantwoordelijkheid voor de naleving van deze verordening op zich neemt. De enige vertegenwoordiger kan dezelfde zijn als die welke is aangewezen op grond van artikel 8 van Verordening (EG) nr. 1907/2006.
```

### eu-f-gas-regulation-2024-573 p-d683eef18976729a43ce29ed (cited by lk-09b3e1a7-e16a-4db8-9ac3-d0a3b7c10007, lk-68e0bcf2-e16a-4db8-9ac3-d0a3b7c10006)

```text
6.
Dit artikel is niet van toepassing op ondernemingen die per jaar minder dan 10 ton CO2-equivalent aan fluorkoolwaterstoffen in de in lid 1 vermelde producten of apparatuur in de handel brengen.
```

### eu-f-gas-regulation-2024-573 p-4950824e32a38882a68b9c0c (context by lk-09b3e1a7-e16a-4db8-9ac3-d0a3b7c10007, lk-2afc098e-a8d1-42b7-9c3e-ace8f13b0005, lk-68e0bcf2-e16a-4db8-9ac3-d0a3b7c10006, lk-76d1a2c9-e16a-4db8-9ac3-d0a3b7c10003)

```text
Artikel 2
Toepassingsgebied
Deze verordening is van toepassing op:
a)
de in de bijlagen I, II en III vermelde gefluoreerde broeikasgassen, afzonderlijk of in een mengsel, en
b)
producten en apparatuur, en onderdelen daarvan, die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking.
```

### eu-f-gas-regulation-2024-573 p-746bc4119f4312cbc71dfbb0 (cited by lk-09b3e1a7-e16a-4db8-9ac3-d0a3b7c10007, lk-1bc493f0-0c9d-4ad2-91b5-ade8b4e1000a, lk-2afc098e-a8d1-42b7-9c3e-ace8f13b0005, lk-68e0bcf2-e16a-4db8-9ac3-d0a3b7c10006, lk-76d1a2c9-e16a-4db8-9ac3-d0a3b7c10003)

```text
Artikel 3
Definities
Voor de toepassing van deze verordening wordt verstaan onder:
1)
“aardopwarmingsvermogen” (global warming potential) of “GWP”: het klimaatopwarmingsvermogen van een broeikasgas in verhouding tot dat van koolstofdioxide (“CO2”), berekend in termen van het aardopwarmingsvermogen in een periode van 100 jaar, tenzij anders aangegeven, van één kilogram van een broeikasgas in verhouding tot één kilogram CO2, als opgenomen in de bijlagen I, II, III en VI of, voor mengsels, berekend overeenkomstig bijlage VI;
2)
“mengsel”: een stof die uit twee of meer stoffen is samengesteld, waarvan er ten minste één stof van de lijst van bijlage I, II of III is;
3)
“ton CO2-equivalent”: een hoeveelheid broeikasgassen uitgedrukt als het product van het gewicht van de broeikasgassen in metrische ton en het aardopwarmingsvermogen ervan;
4)
“fluorkoolwaterstoffen” of “HFK’s”: de in deel 1 van bijlage I opgenomen stoffen of mengsels die een dergelijke stof bevatten;
5)
“exploitant”: de onderneming die de feitelijke macht over het technisch functioneren van de onder deze verordening vallende producten, apparatuur of inrichtingen uitoefent, of de eigenaar die door een lidstaat is aangewezen als zijnde verantwoordelijk voor de verplichtingen van de exploitant in specifieke gevallen;
6)
“in de handel brengen”: de vrijgave door de douane voor vrij verkeer in de Unie of het voor het eerst in de Unie, al dan niet tegen betaling, leveren of beschikbaar stellen aan een andere persoon, of het gebruik van geproduceerde stoffen of van vervaardigde producten of apparatuur, voor eigen gebruik;
7)
“invoer”: het binnenbrengen van stoffen, producten en apparatuur in het douanegebied van de Unie, voor zover het gebied onder het geratificeerde Protocol van Montreal van 1987 betreffende stoffen die de ozonlaag afbreken (het “protocol”) valt, met inbegrip van tijdelijke opslag en de douaneprocedures zoals bedoeld in de artikelen 201 en 210 van Verordening (EU) nr. 952/2013;
8)
“uitvoer”: het uitgaan van stoffen, producten en apparatuur uit het douanegebied van de Unie, voor zover het gebied onder het geratificeerde protocol valt;
9)
```

### eu-f-gas-regulation-2024-573 p-b417e7a7994f83a2f9fc73a9 (cited by lk-09b3e1a7-e16a-4db8-9ac3-d0a3b7c10007, lk-1bc493f0-0c9d-4ad2-91b5-ade8b4e1000a, lk-2afc098e-a8d1-42b7-9c3e-ace8f13b0005, lk-68e0bcf2-e16a-4db8-9ac3-d0a3b7c10006, lk-76d1a2c9-e16a-4db8-9ac3-d0a3b7c10003)

```text
“hermetisch gesloten apparatuur”: apparatuur waarvan alle onderdelen die gefluoreerde broeikasgassen bevatten, zijn afgedicht tijdens het vervaardigingsproces op de bedrijfsterreinen van de fabrikant door lassen, solderen of een soortgelijke permanente verbinding, met inbegrip van afgeschermde kleppen of afgeschermde service-aansluitingen, die reparatie of verwijdering op adequate wijze mogelijk maken, en waarvan de verbindingspunten in het gesloten systeem een geteste lekkage van minder dan 3 g per jaar hebben onder een druk van minstens een vierde van de maximaal toegestane druk;
10)
“houder”: een recipiënt die in de eerste plaats is ontworpen voor het vervoer of de opslag van gefluoreerde broeikasgassen;
11)
“terugwinning”: het verzamelen en opslaan van gefluoreerde broeikasgassen uit houders, producten en apparatuur tijdens het onderhoud of de service of voorafgaand aan de verwijdering van de houders, producten of apparatuur;
12)
“recycling”: het hergebruik van een teruggewonnen gefluoreerd broeikasgas na een eenvoudig reinigingsproces, waaronder filteren en drogen;
13)
“regeneratie”: de opwerking van een teruggewonnen gefluoreerd broeikasgas zodat dat gas, gelet op het beoogde gebruik, aan een vergelijkbare prestatienorm voldoet als een nieuw geproduceerde stof, in regeneratie-installaties met een vergunning die over de passende apparatuur en procedures beschikken om de regeneratie van dergelijke stoffen mogelijk te maken en die het vereiste kwaliteitsniveau kunnen beoordelen en attesteren;
14)
“vernietiging”: het proces waarbij een gefluoreerd broeikasgas permanent en zo volledig mogelijk wordt omgezet of ontleed in één of meer stabiele stoffen die geen gefluoreerde broeikasgassen zijn;
15)
“buitengebruikstelling”: het permanent buiten werking of gebruik stellen van een product dat of apparatuur die gefluoreerde broeikasgassen bevat, met inbegrip van het definitieve stilleggen van een installatie;
16)
“reparatie”: het herstel van beschadigde of lekkende producten of apparatuur die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, en waarvan een onderdeel zulke gassen bevat dan wel daartoe ontworpen is;
17)
“installatie”: het proces van samenvoegen van twee of meer delen van apparatuur of circuits die gefluoreerde broeikasgassen bevatten of daartoe ontworpen zijn, teneinde een systeem te monteren op de plaats waar het zal worden geëxploiteerd, waarbij gastransporterende geleiders van een systeem worden samengevoegd om een circuit te voltooien, ongeacht of het systeem na montage moet worden gevuld of niet;
18)
“onderhoud of service”: alle activiteiten, met uitsluiting van terugwinning overeenkomstig artikel 8 en controles op lekken overeenkomstig artikel 4 en artikel 10, lid 1, punt b), eerste alinea, waarbij de circuits of andere subdelen die gefluoreerde broeikasgassen bevatten of daartoe ontworpen zijn, worden geopend, gefluoreerde broeikasgassen aan het systeem worden toegevoegd, één of meer onderdelen van het circuit of de apparatuur worden verwijderd, twee of meer onderdelen van het circuit of de apparatuur opnieuw gemonteerd worden, alsook lekkages worden gerepareerd, of waarbij gefluoreerd broeikasgas wordt toegevoegd;
19)
```

### eu-f-gas-regulation-2024-573 p-b60938ae851225d69f19cce3 (context by lk-09b3e1a7-e16a-4db8-9ac3-d0a3b7c10007, lk-68e0bcf2-e16a-4db8-9ac3-d0a3b7c10006)

```text
Artikel 20
Het F-gasportaal
1.
De Commissie zet een elektronisch systeem op voor het beheer van de quotumregeling, de vergunningsvereisten voor in- en uitvoer en de rapportageverplichtingen inzake gefluoreerde broeikasgassen (“het F-gasportaal”), en zorgt voor de werking ervan.
2.
De Commissie zorgt voor de interconnectie van het F-gasportaal met de EU-éénloketomgeving voor de douane door middel van het bij Verordening (EU) 2022/2399 ingestelde EU-douane-éénloketsysteem voor de uitwisseling van certificaten (EU CSW-CERTEX).
3.
De lidstaten zorgen voor de interconnectie van hun nationale éénloketomgevingen voor de douane met het EU CSW-CERTEX met het oog op de uitwisseling van informatie met het F-gasportaal.
4.
Ondernemingen moeten over een geldige registratie in het F-gasportaal beschikken voordat zij een van de volgende activiteiten uitoefenen:
a)
de in- of uitvoer van gefluoreerde broeikasgassen en van producten en apparatuur die gefluoreerde broeikasgassen bevatten, behalve in het geval van tijdelijke opslag zoals gedefinieerd in artikel 5, punt 17), van Verordening (EU) nr. 952/2013;
b)
het indienen van een verklaring op grond van artikel 17, lid 3;
c)
het ontvangen van een quotumtoewijzing voor het in de handel brengen van fluorkoolwaterstoffen overeenkomstig artikel 17, lid 4, of het verrichten of ontvangen van een overdracht van quota overeenkomstig artikel 21, lid 1, of het geven of ontvangen van toestemming voor het gebruik van quota overeenkomstig artikel 21, lid 2, of het delegeren van die toestemming voor het gebruik van quota overeenkomstig artikel 21, lid 3;
d)
het leveren of ontvangen van fluorkoolwaterstoffen voor de in artikel 16, lid 2, punten a) tot en met e), vermelde doeleinden;
e)
het uitoefenen van alle andere activiteiten waarover uit hoofde van artikel 26 verslag moet worden uitgebracht;
```

### eu-f-gas-regulation-2024-573 p-2ac496983029ac0ca5674d0f (context by lk-1bc493f0-0c9d-4ad2-91b5-ade8b4e1000a)

```text
h)
oplosmiddelen op basis van gefluoreerde broeikasgassen, of
i)
organische rankinecycli.
2.
De producten of apparatuur waarvoor een vrijstelling geldt zoals bedoeld in artikel 11, lid 5, evenals de producten of apparatuur die in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen bevatten waarvoor een vrijstelling geldt zoals bedoeld in artikel 16, lid 4, worden dienovereenkomstig geëtiketteerd, met vermelding van de einddatum van de vrijstelling, en er wordt op vermeld dat die producten of apparatuur uitsluitend mogen worden gebruikt voor het doel waarvoor een vrijstelling uit hoofde van dat artikel is verleend.
3.
Op het op grond van lid 1 vereiste etiket wordt:
a)
vermeld dat het product of de apparatuur gefluoreerde broeikasgassen bevat of nodig heeft voor zijn of haar werking;
b)
de door de industrie aanvaarde benaming van de betreffende gefluoreerde broeikasgassen aangegeven of, bij gebreke van een dergelijke benaming, de chemische naam;
c)
met ingang van 1 januari 2017 aangegeven hoeveel gefluoreerde broeikasgassen het product of de apparatuur bevat, uitgedrukt in gewicht en CO2-equivalent, of voor hoeveel gefluoreerde broeikasgassen de apparatuur is ontworpen, en het aardopwarmingsvermogen van dergelijke gassen.
Op het etiket wordt, voor zover van toepassing, vermeld:
a)
dat de gefluoreerde broeikasgassen zich in hermetisch gesloten apparatuur bevinden;
b)
dat het geteste lekkagepercentage voor elektrische schakelinrichtingen minder dan 0,1 % per jaar volgens de technische specificatie van de fabrikant bedraagt.
Wanneer producten of apparatuur zijn omgebouwd en de gefluoreerde broeikasgassen zijn gewijzigd, worden die producten of apparatuur opnieuw geëtiketteerd met bijgewerkte informatie zoals bedoeld in dit lid.
```

### eu-f-gas-regulation-2024-573 p-c435cb474bc7423307c85687 (cited by lk-1bc493f0-0c9d-4ad2-91b5-ade8b4e1000a, lk-76d1a2c9-e16a-4db8-9ac3-d0a3b7c10003)

```text
4.
Het op grond van lid 1 vereiste etiket is duidelijk leesbaar en onuitwisbaar, en is aangebracht:
a)
nabij de service-aansluitingen voor het vullen of terugwinnen van het gefluoreerde broeikasgas, of
b)
op het gedeelte van het product of de apparatuur dat het gefluoreerde broeikasgas bevat.
Het etiket is gesteld in de officiële talen van de lidstaat waarin het product of de apparatuur in de handel wordt gebracht, wordt aangeboden of wordt geleverd.
5.
Schuimen en vooraf gemengde polyolen die in de bijlagen I en II vermelde gefluoreerde broeikasgassen bevatten, mogen niet in de handel worden gebracht, worden aangeboden of worden geleverd, tenzij de gefluoreerde broeikasgassen zijn aangegeven op een etiket waarop de door de industrie aanvaarde benaming of, bij gebreke van een dergelijke benaming, de chemische naam is vermeld. Op het etiket is duidelijk aangegeven dat het schuim of vooraf gemengde polyol gefluoreerde broeikasgassen bevat. Bij schuimpanelen en gelamineerde platen wordt die informatie duidelijk en onuitwisbaar op de panelen of platen vermeld.
6.
Indien relevant worden nagevulde houders die gefluoreerde broeikasgassen bevatten opnieuw geëtiketteerd met bijgewerkte informatie zoals bedoeld in de eerste alinea van lid 3.
7.
Houders die de in de bijlagen I en II vermelde geregenereerde of gerecyclede gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de stof is geregenereerd of gerecycled. In het geval van regeneratie wordt informatie over het nummer van de partij en de naam en het adres van de regeneratie-inrichting in de Unie vermeld.
8.
Houders die voor vernietiging in de handel gebrachte, aangeboden of geleverde en in bijlage I vermelde gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de inhoud van de houder uitsluitend bestemd is voor vernietiging.
9.
Houders die voor rechtstreekse uitvoer bedoelde en in bijlage I vermelde gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de inhoud van de houder uitsluitend bestemd is voor rechtstreekse uitvoer.
10.
Houders die voor gebruik in militaire apparatuur in de handel gebrachte, aangeboden of geleverde en in bijlage I vermelde gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de inhoud van de houder uitsluitend voor dat doel mag worden gebruikt.
11.
```

### eu-f-gas-regulation-2024-573 p-2f0fca0f4b54f5ff5442746b (cited by lk-1bc493f0-0c9d-4ad2-91b5-ade8b4e1000a, lk-76d1a2c9-e16a-4db8-9ac3-d0a3b7c10003)

```text
Houders die de in de bijlagen I en II vermelde gefluoreerde broeikasgassen die in de handel worden gebracht bevatten, worden aangeboden of worden geleverd voor het etsen van halfgeleidermateriaal of het reinigen van kamers voor chemische dampafzetting in de sector fabricage van halfgeleiders moeten worden voorzien van een etiket waarop is vermeld dat de inhoud van de houder uitsluitend voor dat doel mag worden gebruikt.
12.
Houders die voor gebruik als grondstof in de handel gebrachte, aangeboden of geleverde en in bijlage I vermelde gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de inhoud van de houder uitsluitend als grondstof mag worden gebruikt.
13.
Houders die voor de vervaardiging van doseerinhalatoren voor de toediening van farmaceutische ingrediënten in de handel gebrachte, aangeboden of geleverde en in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de inhoud van de houder uitsluitend voor dat doel mag worden gebruikt.
▼C1
14.
In het geval van houders die in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen bevatten, bevat het in de leden 8 tot en met 12 bedoelde etiket de vermelding “vrijgesteld van quota uit hoofde van Verordening (EU) 2024/573 van het Europees Parlement en de Raad”.
▼B
Indien de in de eerste alinea van dit lid en in de leden 8 tot en met 12 bedoelde etiketteringsvoorschriften niet van toepassing zijn, zijn de fluorkoolwaterstoffen onderworpen aan de quotumvoorschriften op grond van artikel 16, lid 1.
15.
In de gevallen bedoeld in punt 2, b), punt 4, punt 5, c), punt 7, b), c) en d), punt 8, b) tot en met e), punt 9, b) tot en met f), punt 11, c), punt 16, punt 17, a), b) en c), en punt 19, a) en b), van bijlage IV, moet op het etiket van het product of de apparatuur worden vermeld dat het alleen mag worden gebruikt indien dat volgens de veiligheidseisen of nationale veiligheidsnormen, naargelang het geval, vereist is. Die veiligheidseisen of nationale veiligheidsnormen worden op het etiket vermeld. In de in de punten 19 en 21 van bijlage IV bedoelde gevallen moet op het etiket van het product of de apparatuur worden vermeld dat het product of de apparatuur alleen mag worden gebruikt indien dat volgens de op het etiket aangegeven medische toepassing vereist is.
16.
De in de leden 3 en 5 bedoelde informatie wordt opgenomen in de handleidingen van de betrokken producten en apparatuur.
Bij producten en apparatuur die de in de bijlagen I en II opgenomen gefluoreerde broeikasgassen bevatten met een aardopwarmingsvermogen van 150 of meer, wordt die informatie ook in beschrijvingen voor reclamedoeleinden opgenomen.
17.
De Commissie kan door middel van uitvoeringshandelingen de vorm van de in lid 1 en de leden 4 tot en met 15 van dit artikel bedoelde etiketten bepalen. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
18.
De Commissie is bevoegd om overeenkomstig artikel 32 gedelegeerde handelingen vast te stellen tot wijziging van de in de leden 4 tot en met 15 van dit artikel vastgestelde etiketteringsvoorschriften, indien zulks passend is in het licht van de commerciële of technologische ontwikkeling.
```

### eu-f-gas-regulation-2024-573 p-e7c29188ad0368c69169cf2c (context by lk-1bc493f0-0c9d-4ad2-91b5-ade8b4e1000a, lk-2afc098e-a8d1-42b7-9c3e-ace8f13b0005, lk-786b0e13-a8d1-42b7-9c3e-ace8f13b0006)

```text
Niet-hermetisch gesloten, met in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen gevulde apparatuur mag uitsluitend aan een eindgebruiker worden verkocht indien wordt aangetoond dat de installatie wordt verricht door een overeenkomstig artikel 10 gecertificeerde onderneming.
8.
Alleen ondernemingen met een vestiging binnen de Unie, of die een enige vertegenwoordiger met een vestiging binnen de Unie hebben aangewezen die de volledige verantwoordelijkheid voor de naleving van deze verordening op zich neemt, mogen gefluoreerde broeikasgassen in bulk in de handel brengen en verder leveren. De enige vertegenwoordiger kan de vertegenwoordiger zijn die is aangewezen op grond van artikel 8 van Verordening (EG) nr. 1907/2006.
```

### eu-f-gas-regulation-2024-573 p-5f7515f155a04f1275352373 (cited by lk-1bc493f0-0c9d-4ad2-91b5-ade8b4e1000a)

```text
Artikel 12
Etikettering en product- en apparatuurinformatie
1.
▼C2
Producten en apparatuur die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, worden alleen in de handel gebracht, verder geleverd of aangeboden aan andere personen als zij voorzien zijn van een etiket. Dat geldt voor:
▼B
a)
koelingapparatuur;
b)
klimaatregelingsapparatuur;
c)
warmtepompen;
d)
brandbeveiligingsapparatuur;
e)
elektrische schakelinrichtingen;
f)
spuitbussen die gefluoreerde broeikasgassen bevatten, met inbegrip van doseerinhalatoren;
g)
alle houders van gefluoreerde broeikasgassen;
```

### eu-f-gas-regulation-2024-573 p-f763ed612c1144db7bea341e (context by lk-1bc493f0-0c9d-4ad2-91b5-ade8b4e1000a)

```text
“nieuw geproduceerde stof”: een stof die niet eerder is gebruikt;
20)
“stationair”: is gewoonlijk niet in beweging tijdens de werking; ook van toepassing op klimaatregelingsapparatuur voor gebouwen die van de ene kamer naar de andere kan worden verplaatst;
21)
“mobiel”: is gewoonlijk in beweging tijdens de werking;
22)
“ééncomponentschuim”: een schuimsamenstelling in één spuitbus in een vloeibare toestand die niet gereageerd heeft of gedeeltelijk gereageerd heeft, en die uitzet en verhardt wanneer zij de spuitbus verlaat;
23)
“koelwagen”: een motorvoertuig met een gewicht van meer dan 3,5 ton dat primair bestemd en gebouwd is om goederen te vervoeren en dat met een koeleenheid is uitgerust;
24)
“koelaanhangwagen”: een voertuig dat bestemd en gebouwd is om door een wegvoertuig of een trekker te worden gesleept, primair om goederen te vervoeren en dat met een koeleenheid is uitgerust;
25)
“licht koelvoertuig”: een motorvoertuig met een gewicht van niet meer dan 3,5 ton dat primair bestemd en gebouwd is om goederen te vervoeren en dat met een koeleenheid is uitgerust;
26)
“lekkagedetectiesysteem”: een gekalibreerd mechanisch, elektrisch of elektronisch toestel om lekkage van gefluoreerde broeikasgassen op te sporen dat, bij detectie, de exploitant waarschuwt;
27)
“onderneming”: elke natuurlijke persoon of rechtspersoon die een in deze verordening bedoelde activiteit uitoefent;
28)
“grondstof”: elk in bijlage I of II vermeld gefluoreerd broeikasgas die van chemische samenstelling verandert tĳdens een proces waarbĳ de oorspronkelijke samenstelling ervan volledig wordt omgezet, en waarvan de emissies onbeduidend zijn;
29)
```

### eu-f-gas-regulation-2024-573 p-e618dbead0a7d42b62a6950f (cited by lk-1bc493f0-0c9d-4ad2-91b5-ade8b4e1000a, lk-25e3b817-a39d-4c72-9b56-8e21d4f9a00f, lk-2afc098e-a8d1-42b7-9c3e-ace8f13b0005, lk-68e0bcf2-e16a-4db8-9ac3-d0a3b7c10006, lk-71d2a9bf-73d2-48b6-9fa1-fc7ab2e10008, lk-76d1a2c9-e16a-4db8-9ac3-d0a3b7c10003, lk-786b0e13-a8d1-42b7-9c3e-ace8f13b0006, lk-7d3a9c21-e4b7-4a2d-9f31-c1b8d7a20006)

```text
Artikel 38
Inwerkingtreding en toepassing
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
```

### eu-f-gas-regulation-2024-573 p-a4b0924c5eed93d4a4666145 (cited by lk-1bc493f0-0c9d-4ad2-91b5-ade8b4e1000a, lk-25e3b817-a39d-4c72-9b56-8e21d4f9a00f, lk-2afc098e-a8d1-42b7-9c3e-ace8f13b0005, lk-68e0bcf2-e16a-4db8-9ac3-d0a3b7c10006, lk-71d2a9bf-73d2-48b6-9fa1-fc7ab2e10008, lk-76d1a2c9-e16a-4db8-9ac3-d0a3b7c10003, lk-786b0e13-a8d1-42b7-9c3e-ace8f13b0006, lk-7d3a9c21-e4b7-4a2d-9f31-c1b8d7a20006)

```text
Artikel 12 en artikel 17, lid 5, zijn van toepassing met ingang van 1 januari 2025.
```

### eu-f-gas-regulation-2024-573 p-f6681088731e18249f2fa385 (context by lk-1bc493f0-0c9d-4ad2-91b5-ade8b4e1000a, lk-76d1a2c9-e16a-4db8-9ac3-d0a3b7c10003)

```text
Artikel 20, lid 2, artikel 20, lid 3, en artikel 23, lid 5, zijn van toepassing met ingang van 3 maart 2025 voor het in het vrije verkeer brengen zoals bedoeld in artikel 201 van Verordening (EU) nr. 952/2013 en voor alle andere invoerprocedures en voor uitvoer.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
BIJLAGE I
GEFLUOREERDE BROEIKASGASSEN ZOALS BEDOELD IN ARTIKEL 2, PUNT A) ( 8 ) — FLUORKOOLWATERSTOFFEN, PERFLUORKOOLWATERSTOFFEN EN ANDERE GEFLUOREERDE VERBINDINGEN
Stof
GWP (1)
GWP over 20 jaar (2)enkel voor informatiedoeleinden
Industriële benaming
Chemische naam
(triviale naam)
Molecuulformule
Deel 1: fluorkoolwaterstoffen (HFK’s)
HFC-23
trifluormethaan (fluoroform)
CHF3
14 800
12 400
HFK-32
difluormethaan
CH2F2
```

### eu-f-gas-regulation-2024-573 p-bb6ddc02ae00df48cda1a69b (context by lk-1bc493f0-0c9d-4ad2-91b5-ade8b4e1000a)

```text
Artikel 37
Intrekking en overgangsbepalingen
1.
Verordening (EU) nr. 517/2014 wordt ingetrokken.
2.
```

### eu-f-gas-regulation-2024-573 p-aede859d3e3f2c056252a737 (cited by lk-1bc493f0-0c9d-4ad2-91b5-ade8b4e1000a, lk-76d1a2c9-e16a-4db8-9ac3-d0a3b7c10003)

```text
Artikel 12 van Verordening (EU) nr. 517/2014 zoals van toepassing op 10 maart 2024 blijft van toepassing tot en met 31 december 2024.
3.
```

### eu-f-gas-regulation-2024-573 p-16d9ceef39b619d073b25fd1 (cited by lk-1bc493f0-0c9d-4ad2-91b5-ade8b4e1000a, lk-25e3b817-a39d-4c72-9b56-8e21d4f9a00f, lk-2afc098e-a8d1-42b7-9c3e-ace8f13b0005, lk-68e0bcf2-e16a-4db8-9ac3-d0a3b7c10006, lk-71d2a9bf-73d2-48b6-9fa1-fc7ab2e10008, lk-76d1a2c9-e16a-4db8-9ac3-d0a3b7c10003, lk-786b0e13-a8d1-42b7-9c3e-ace8f13b0006, lk-7d3a9c21-e4b7-4a2d-9f31-c1b8d7a20006)

```text
Artikel 14, lid 2, tweede alinea, en artikel 19 van Verordening (EU) nr. 517/2014, zoals van toepassing op 10 maart 2024 blijft van toepassing met betrekking tot de verslagperiode vanaf 1 januari 2023 tot en met 31 december 2023.
4.
Het overeenkomstig artikel 16, lid 5, van Verordening (EU) nr. 517/2014 toegewezen quotum blijft geldig met het oog op de naleving van deze verordening. De in artikel 15, lid 2, tweede alinea, punt f), van Verordening (EU) nr. 517/2014 bedoelde vrijstelling voor fluorkoolwaterstoffen blijft van toepassing tot en met 31 december 2024.
5.
Verwijzingen naar de ingetrokken verordening gelden als verwijzingen naar de deze verordening, overeenkomstig de concordantietabel in bijlage X.
```

### eu-fgas-implementing-regulation-2024-2174 p-9d4f8da5bfe614899bc4b913 (context by lk-1bc493f0-0c9d-4ad2-91b5-ade8b4e1000a)

```text
(4)
Om ervoor te zorgen dat er één etiket gebruikt wordt voor producten die gefluoreerde broeikasgassen bevatten, die tevens onderworpen zijn aan Verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad (4), meer bepaald voor de etikettering van containers, waaronder flessen, vaten, tankvoertuigen en tankwagons, moet de bij Verordening (EU) nr. 2024/573 vastgestelde etiketteringsinformatie vermeld worden in de rubriek voor aanvullende informatie op het in Verordening (EG) nr. 1272/2008 bedoelde etiket.
(5)
Voor kleine producten die binnen het toepassingsgebied van artikel 12, lid 1, f) tot en met h), van Verordening (EU) 2024/573 vallen, moet worden voorzien in werkbare manieren om de vereiste informatie aan de gebruikers door te geven, onder meer door gebruik te maken van digitaal leesbare verwijzingen naar de in artikel 12, lid 3, punten b) en c), bedoelde informatie. Om rekening te houden met de specifieke etiketteringsvoorschriften voor producten en apparatuur voor medisch gebruik die binnen het toepassingsgebied van Richtlijn 2001/83/EG van het Europees Parlement en de Raad (5) en de Verordeningen van het Europees Parlement en de Raad (EG) nr. 726/2004 (6), (EU) 2019/6 (7) en (EU) 2017/745 (8) vallen en die in die rechtshandelingen zijn vastgelegd, moeten aanvullende methoden worden vastgesteld om met betrekking tot die producten en apparatuur de vereiste informatie aan gebruikers te verstrekken.
(6)
De toepassing van deze verordening moet worden uitgesteld in overeenstemming met de datum van toepassing van artikel 12 van Verordening (EU) nr. 2024/573.
(7)
Bij de handhaving van de bepalingen van deze verordening moet rekening worden gehouden met de regelgevingsprocedures voor het wijzigen van bestaande etiketteringsvoorschriften of met het proces voor het opnieuw etiketteren van apparatuur of producten die reeds in de EU in de handel zijn gebracht.
(8)
De in deze verordening vervatte maatregelen zijn in overeenstemming met het advies van het bij artikel 34 van Verordening (EU) 2024/573 opgerichte comité voor gefluoreerde broeikasgassen,
HEEFT DE VOLGENDE VERORDENING VASTGESTELD:
```

### eu-fgas-implementing-regulation-2024-2174 p-3a758adf06bbdb4cdbf11689 (cited by lk-1bc493f0-0c9d-4ad2-91b5-ade8b4e1000a)

```text
Artikel 1
De vorm van etiketten
1. De informatie op het etiket moet duidelijk afsteken tegen de achtergrond van het etiket en een dusdanige grootte en spatiëring hebben dat ze goed leesbaar is. Voor zover de bij deze verordening vereiste informatie wordt toegevoegd aan een bestaand etiket, mag de lettergrootte niet kleiner zijn dan de minimumgrootte van andere informatie op dat etiket of, voor zover van toepassing, op bestaande naamplaatjes, andere etiketten met productinformatie of bijsluiters.
2. Het hele etiket met inhoud moet zo zijn ontworpen dat het bij het in de handel brengen en tijdens de hele periode waarin het product of de apparatuur gefluoreerde broeikasgassen bevat of voor zijn werking gefluoreerde broeikasgassen nodig heeft, bij normaal gebruik goed vast blijft zitten op het product of de apparatuur en leesbaar is.
3. Op het etiket moet de volgende tekst worden vermeld: “bevat gefluoreerde broeikasgassen”.
4. Informatie over het gewicht van de gefluoreerde broeikasgassen moet, indien vereist, worden uitgedrukt in kilogram of gram en het CO2-equivalent moet worden uitgedrukt in ton, waarbij gebruik wordt gemaakt van de waarden voor het aardopwarmingsvermogen van de gefluoreerde broeikasgassen zoals vermeld in de kolom “GWP” in de bijlagen I, II en III bij Verordening (EU) 2024/573.
5. Wanneer apparatuur wordt voorgevuld met, of voor haar werking gefluoreerde broeikasgassen nodig heeft, en dergelijke gassen buiten de fabriek kunnen worden toegevoegd en de resulterende totale hoeveelheid niet door de fabrikant is aangegeven, moet het etiket de in de fabriek toegevoegde hoeveelheid of de hoeveelheid waarvoor de apparatuur is ontworpen vermelden en voorzien in ruimte voor de vermelding van de buiten de fabriek toe te voegen hoeveelheid en de resulterende door de leverancier of, naargelang het geval, de installateur van de apparatuur, in te vullen totale hoeveelheid gefluoreerde broeikasgassen voordat de apparatuur in gebruik wordt genomen.
6. Wanneer een product, met inbegrip van een container, met gefluoreerde broeikasgassen of een vooraf gemengd polyol ook geëtiketteerd moet worden overeenkomstig Verordening (EG) nr. 1272/2008, moet de informatie bedoeld in artikel 12, leden 3, 5 en 7 tot en met 15, van Verordening (EU) 2024/573, naargelang het geval, worden vermeld in de rubriek voor aanvullende informatie op het in artikel 25 van Verordening (EG) nr. 1272/2008 bedoelde etiket.
7. Wanneer de gefluoreerde broeikasgassen geregenereerd of gerecycled zijn of bedoeld zijn voor bepaalde wijzen van gebruik in overeenstemming met artikel 12, leden 7 tot en met 13, van Verordening (EU) 2024/573, moet de volgende tekst op het etiket op de container worden vermeld, naargelang het geval:
(a)
“100 % gerecycled” voor in de bijlagen I en II bij Verordening (EU) 2024/573 vermelde gerecyclede gefluoreerde broeikasgassen die geen nieuw geproduceerde stoffen bevatten;
(b)
“100 % geregenereerd” voor in de bijlagen I en II bij Verordening (EU) 2024/573 vermelde geregenereerde gefluoreerde broeikasgassen die geen nieuw geproduceerde stoffen bevatten, of, in het geval van mengsels, de vermelding dat het toegevoegde aandeel nieuw geproduceerde stoffen, om de mengselsamenstelling aan te passen, niet meer dan 10 % van de massa van het mengsel uitmaakt;
(c)
“uitsluitend voor vernietiging” voor in bijlage I bij Verordening (EU) 2024/573 vermelde gefluoreerde broeikasgassen die voor vernietiging in de handel worden gebracht, op de markt worden aangeboden of worden geleverd;
(d)
“uitsluitend voor rechtstreekse uitvoer vanuit de EU” voor in bijlage I bij Verordening (EU) 2024/573 vermelde gefluoreerde broeikasgassen die door een producent of importeur geleverd worden aan ondernemingen voor rechtstreekse bulkuitvoer vanuit de Unie;
(e)
“uitsluitend voor gebruik in militaire apparatuur” voor in bijlage I bij Verordening (EU) 2024/573 vermelde gefluoreerde broeikasgassen die in de handel worden gebracht, op de markt worden aangeboden of worden geleverd voor gebruik in militaire apparatuur;
(f)
```

### eu-fgas-implementing-regulation-2024-2174 p-a95ba172530ad213f7610933 (context by lk-1bc493f0-0c9d-4ad2-91b5-ade8b4e1000a)

```text
“uitsluitend voor etsen/reinigen in de sector halfgeleiderfabricage” voor in de bijlagen I en II bij Verordening (EU) 2024/573 vermelde gefluoreerde broeikasgassen die in de handel worden gebracht, op de markt worden aangeboden of worden geleverd voor gebruik voor het etsen en reinigen in de sector halfgeleiderfabricage;
(g)
“uitsluitend voor gebruik als grondstof” voor in bijlage I bij Verordening (EU) 2024/573 vermelde gefluoreerde broeikasgassen die in de handel worden gebracht, op de markt worden aangeboden of worden geleverd voor gebruik als grondstof;
(h)
“uitsluitend voor de fabricage van dosisinhalatoren” voor in deel 1 van bijlage I bij Verordening (EU) 2024/573 vermelde gefluoreerde broeikasgassen die in de handel worden gebracht, op de markt worden aangeboden of worden geleverd voor de fabricage van dosisinhalatoren.
Indien de containers gefluoreerde broeikasgassen zoals bedoeld in de eerste alinea, punten c) tot en met g), bevatten die zijn opgenomen in deel 1 van bijlage I bij Verordening (EU) 2024/573, moet de tekst die overeenkomstig die punten op de etiketten moet worden vermeld, worden aangevuld met de volgende vermelding: “vrijgesteld van quota uit hoofde van Verordening (EU) 2024/573 van het Europees Parlement en de Raad”.
8. De in artikel 12, lid 1, punten a), b) en c), van Verordening (EU) 2024/573 bedoelde apparatuur die is geïsoleerd met door middel van gefluoreerde broeikasgassen geëxpandeerd schuim, moet worden voorzien van een etiket met de volgende tekst: “schuim bevat gefluoreerde broeikasgassen”.
9. De etiketten moeten worden aangebracht overeenkomstig artikel 12, lid 4, van Verordening (EU) 2024/573, voor zover mogelijk naast bestaande naamplaatjes of etiketten met productinformatie van het product dat of de apparatuur die het gefluoreerde broeikasgas bevat.
10. Indien de afmetingen van een product zoals bedoeld in artikel 12, lid 1, punten f) tot en met h), van Verordening (EU) 2024/573 de leesbaarheid van het geheel van de in artikel 12, lid 3, bedoelde informatie, in overeenstemming met artikel 12, lid 4, tweede alinea, van die verordening, onmogelijk maken, kan de tekst “Bevat gefluoreerde broeikasgassen” in de reeds op het product gebruikte talen worden aangevuld met een digitaal leesbare verwijzing naar de in artikel 12, lid 3, punten b) en c), van Verordening (EU) 2024/573 bedoelde informatie.
11. Naast, of als alternatief voor, de in lid 10 vastgestelde methode voor het verstrekken van informatie, mag voor doseerinhalatoren zoals bedoeld in artikel 12, lid 1, punt f), van Verordening (EU) 2024/573, de vermelding “Bevat gefluoreerde broeikasgassen” worden aangebracht op de buitenverpakking zoals gedefinieerd in artikel 1, punt 24), van Richtlijn 2001/83/EG of in artikel 4, punt 26), van Verordening (EU) 2019/6, of op een verkoopverpakking van een medisch hulpmiddel zoals bedoeld in artikel 1, lid 9, van Verordening 2017/745, naargelang het geval, en ten minste in de talen die worden gebruikt voor de met etikettering overgebrachte andere informatie op de buitenverpakking of, in voorkomend geval, op de verkoopverpakking, op voorwaarde dat de bijsluiter of de gebruiksaanwijzing alle in artikel 12, lid 3, van Verordening (EU) 2024/573 bedoelde informatie bevat.
12. Op het etiket van de in artikel 12, lid 15, van Verordening (EU) 2024/573 bedoelde producten en apparatuur moet met ingang van de in bijlage IV bij die verordening gespecificeerde ingangsdata van verboden de volgende tekst worden vermeld:
(a)
voor apparatuur zoals bedoeld in punt 2, b), punt 4, punt 5, c), punt 7, b), c) en d), punt 8, b) tot en met e), punt 9, b) tot en met f), en punt 11, c), van bijlage IV bij Verordening (EU) 2024/573: “Verboden in bedrijf te stellen, tenzij dat nodig is op grond van veiligheidseisen die op het bedrijfsterrein moeten worden toegepast”, aangevuld met een verwijzing naar de toepasselijke veiligheidseis die het gebruik ervan noodzakelijk zou maken, of, indien het niet haalbaar is om vóór het in de handel brengen de veiligheidseis voor het specifieke bedrijfsterrein te specificeren, door te voorzien in ruimte op het etiket zodat de leverancier of, indien van toepassing, de installateur of exploitant van de apparatuur deze specificatie kan toevoegen voordat de apparatuur in gebruik wordt genomen;
(b)
voor de in punt 16 en punt 17, a) en b), van bijlage IV bij Verordening (EU) 2024/573 bedoelde schuimsoorten: “Verboden te gebruiken, tenzij dat op grond van nationale veiligheidsnormen vereist is”, met vermelding van de nationale veiligheidsnorm(en) en een korte beschrijving van de omstandigheden die het gebruik ervan noodzakelijk zouden maken;
(c)
voor de in punt 17, c), van bijlage IV bij Verordening (EU) 2024/573 bedoelde schuimsoorten: “Verboden te gebruiken, tenzij dat volgens veiligheidseisen vereist is”, met vermelding van de veiligheidseis(en) en een korte beschrijving van de omstandigheden die het gebruik ervan noodzakelijk zouden maken;
(d)
voor de in punt 19, a), van bijlage IV bij Verordening (EU) 2024/573 bedoelde technische aerosolen: “Verboden te gebruiken, tenzij dat op grond van nationale veiligheidsnormen vereist is”, met vermelding van de nationale veiligheidsnorm(en) en een korte beschrijving van de omstandigheden die het gebruik ervan noodzakelijk zouden maken, of, indien die voor medische toepassingen worden gebruikt: “uitsluitend voor medisch gebruik”;
(e)
```

### eu-fgas-implementing-regulation-2024-2174 p-692390ba3bcf9911582bb177 (context by lk-1bc493f0-0c9d-4ad2-91b5-ade8b4e1000a)

```text
Artikel 2
Intrekking
Uitvoeringsverordening (EU) 2015/2068 wordt ingetrokken.
Verwijzingen naar Uitvoeringsverordening (EU) 2015/2068 gelden als verwijzingen naar deze verordening en worden gelezen volgens de concordantietabel in de bijlage.
```

### eu-fgas-implementing-regulation-2024-2174 p-62031023779d41f1c6699372 (cited by lk-1bc493f0-0c9d-4ad2-91b5-ade8b4e1000a)

```text
Artikel 3
Inwerkingtreding
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
Zij is van toepassing met ingang van 1 januari 2025.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
Gedaan te Brussel, 2 september 2024.
Voor de Commissie
De voorzitter
Ursula VON DER LEYEN
(1) PB L, 2024/573, 20.2.2024, ELI: http://data.europa.eu/eli/reg/2024/573/oj.
(2) Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006 (PB L 150 van 20.5.2014, blz. 195, ELI: http://data.europa.eu/eli/reg/2014/517/oj).
(3) Uitvoeringsverordening (EU) 2015/2068 van de Commissie van 17 november 2015 tot vaststelling, ingevolge Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad, van het format van etiketten voor producten en apparatuur die gefluoreerde broeikasgassen bevatten (PB L 301 van 18.11.2015, blz. 39, ELI: http://data.europa.eu/eli/reg_impl/2015/2068/oj).
(4) Verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels (PB L 353 van 31.12.2008, blz. 1, ELI: http://data.europa.eu/eli/reg/2008/1272/oj).
(5) Richtlijn 2001/83/EG van het Europees Parlement en de Raad van 6 november 2001 tot vaststelling van een communautair wetboek betreffende geneesmiddelen voor menselijk gebruik (PB L 311 van 28.11.2001, blz. 67).
(6) Verordening (EG) nr. 726/2004 van het Europees Parlement en de Raad van 31 maart 2004 tot vaststelling van communautaire procedures voor het verlenen van vergunningen en het toezicht op geneesmiddelen voor menselijk en diergeneeskundig gebruik en tot oprichting van een Europees Geneesmiddelenbureau (PB L 136 van 30.4.2004, blz. 1).
(7) Verordening (EU) 2019/6 van het Europees Parlement en de Raad van 11 december 2018 betreffende diergeneesmiddelen en tot intrekking van Richtlijn 2001/82/EG (PB L 4 van 7.1.2019, blz. 43).
(8) Verordening (EU) 2017/745 van het Europees Parlement en de Raad van 5 april 2017 betreffende medische hulpmiddelen, tot wijziging van Richtlijn 2001/83/EG, Verordening (EG) nr. 178/2002 en Verordening (EG) nr. 1223/2009, en tot intrekking van Richtlijnen 90/385/EEG en 93/42/EEG van de Raad (PB L 117 van 5.5.2017, blz. 1).
BIJLAGE
Concordantietabel
Uitvoeringsverordening (EU) 2015/2068
```

### eu-fgas-implementing-regulation-2024-2174 p-8752c0371a1de95b4db71b6a (context by lk-1bc493f0-0c9d-4ad2-91b5-ade8b4e1000a)

```text
Deze verordening
```

### eu-f-gas-regulation-2024-573 p-dc213f520dbafc20b312bb1a (context by lk-1fb258ce-9db7-4d54-a9d9-b15f1ac30f9e, lk-3e2d71a9-a16b-46c8-8d3f-7c9e24b10005)

```text
Artikel 8
Terugwinning en vernietiging
1.
De exploitanten van apparatuur die niet in schuimen opgenomen gefluoreerde broeikasgassen bevat, zorgen ervoor dat die stoffen worden teruggewonnen en, na buitengebruikstelling van de apparatuur, worden gerecycled, geregenereerd of vernietigd.
De terugwinning van die stoffen wordt uitgevoerd door natuurlijke personen die houder zijn van de relevante certificaten zoals bedoeld in artikel 10.
2.
De in lid 1 vastgestelde verplichting is van toepassing op exploitanten van alle volgende stationaire apparatuur:
a)
de koelcircuits van koeling- en klimaatregelingsapparatuur en van warmtepompen;
b)
apparatuur die oplosmiddelen op basis van gefluoreerde broeikasgassen bevat;
c)
brandbeveiligingsapparatuur;
d)
elektrische schakelinrichtingen.
3.
De in lid 1 vastgestelde verplichting is van toepassing op exploitanten van alle volgende mobiele apparatuur:
a)
de koelcircuits van koeleenheden op koelwagens en op koelaanhangwagens;
b)
```

### eu-f-gas-regulation-2024-573 p-0510d2333c24008666f55ff0 (cited by lk-1fb258ce-9db7-4d54-a9d9-b15f1ac30f9e, lk-3e2d71a9-a16b-46c8-8d3f-7c9e24b10005)

```text
de koelcircuits van koeleenheden van lichte koelvoertuigen, van gekoelde intermodale containers, met inbegrip van reefers, en van gekoelde treinwagons;
c)
de koelcircuits van klimaatregelingsapparatuur en warmtepompen in zware voertuigen, bestelwagens, niet voor de weg bestemde mobiele machines die worden gebruikt voor landbouw-, mijnbouw- en bouwactiviteiten, treinen, metro’s, trams en vliegtuigen.
4.
Voor de terugwinning van gefluoreerde broeikasgassen uit klimaatregelingsapparatuur in motorvoertuigen die binnen het toepassingsgebied van Richtlijn 2006/40/EG vallen en uit mobiele apparatuur zoals bedoeld in lid 3, punten b) en c), worden uitsluitend natuurlijke personen die houder zijn van minimaal een opleidingsattest overeenkomstig artikel 10, lid 1, tweede alinea, van deze verordening beschouwd als personen die over passende kwalificaties beschikken.
5.
Vanaf 12 maart 2027 is de in lid 1 vastgestelde verplichting van toepassing op exploitanten van mobiele apparatuur uit hoofde van lid 3, punten b) en c).
6.
Teruggewonnen gefluoreerde broeikasgassen zoals vermeld in bijlage I en deel 1 van bijlage II mogen niet worden gebruikt voor het vullen of navullen van apparatuur, tenzij het gas is gerecycled of geregenereerd.
7.
Een onderneming die een houder met in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen onmiddellijk vóór verwijdering heeft gebruikt, organiseert de terugwinning van alle restgassen om ervoor te zorgen dat die worden gerecycled, geregenereerd of vernietigd.
▼C1
8.
Vanaf 1 januari 2025 zorgen eigenaren van gebouwen en aannemers ervoor dat emissies zo veel mogelijk worden vermeden tijdens renovatie-, opknap- of sloopwerkzaamheden die gepaard gaan met de verwijdering van schuimpanelen die schuimen met in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen bevatten, door ervoor te zorgen dat die gassen bij het hanteren van de schuimen of de gassen worden vernietigd. Indien die gassen worden teruggewonnen, mag de terugwinning enkel worden uitgevoerd door natuurlijke personen die over passende kwalificaties beschikken.
9.
Vanaf 1 januari 2025 zorgen eigenaren van gebouwen en aannemers ervoor dat emissies zo veel mogelijk worden vermeden tijdens renovatie-, opknap- of sloopwerkzaamheden die gepaard gaan met de verwijdering van schuimen in gelamineerde platen die zijn aangebracht in holle ruimten of opgebouwde structuren en die in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen bevatten, door ervoor te zorgen dat die gassen bij het hanteren van de schuimen of de gassen worden vernietigd. Indien die gassen worden teruggewonnen, mag de terugwinning enkel worden uitgevoerd door natuurlijke personen die over passende kwalificaties beschikken.
▼B
Wanneer de verwijdering van de schuimen zoals bedoeld in de eerste alinea technisch niet haalbaar is, stelt de eigenaar van het gebouw of de aannemer documenten op waaruit de onhaalbaarheid van de verwijdering in het specifieke geval blijkt. Dergelijke documentatie wordt gedurende vijf jaar bewaard en, op verzoek, ter beschikking gesteld van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
10.
Exploitanten van producten en apparatuur die niet in lid 2, 3, 8 of 9 zijn opgenomen en die in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen bevatten, organiseren de terugwinning van de gassen, tenzij kan worden aangetoond dat dat technisch niet haalbaar is of buitensporige kosten met zich mee zou brengen. De exploitanten zorgen ervoor dat de terugwinning wordt uitgevoerd door natuurlijke personen die over passende kwalificaties beschikken, zodat de gassen worden gerecycled, geregenereerd of vernietigd, of organiseren de vernietiging ervan zonder voorafgaande terugwinning.
```

### eu-f-gas-regulation-2024-573 p-68c90cf2a98151712327a058 (cited by lk-1fb258ce-9db7-4d54-a9d9-b15f1ac30f9e, lk-3e2d71a9-a16b-46c8-8d3f-7c9e24b10005)

```text
De terugwinning van de in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen uit klimaatregelingssystemen in motorvoertuigen die buiten het toepassingsgebied van Richtlijn 2006/40/EG van het Europees Parlement en de Raad vallen, wordt uitsluitend uitgevoerd door natuurlijke personen die ten minste houder zijn van een opleidingsattest overeenkomstig artikel 10, lid 1, tweede alinea, van deze verordening.
11.
In deel 1 van bijlage I opgenomen gefluoreerde broeikasgassen, en producten en apparatuur die dergelijke gassen bevatten, mogen alleen worden vernietigd met behulp van de door de partijen bij het protocol goedgekeurde vernietigingstechnologieën.
Andere gefluoreerde broeikasgassen waarvoor nog geen vernietigingstechnologie is goedgekeurd, mogen alleen worden vernietigd met behulp van een vernietigingstechnologie die in overeenstemming is met het Unierecht en het nationale recht inzake afvalstoffen en op voorwaarde dat is voldaan aan de aanvullende vereisten uit hoofde van dat recht.
12.
De Commissie is bevoegd om overeenkomstig artikel 32 gedelegeerde handelingen vast te stellen ter aanvulling van deze verordening door een lijst op te stellen van producten en apparatuur waarvoor de terugwinning van de in de bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen dan wel de vernietiging van producten en apparatuur die dergelijke gassen bevatten zonder voorafgaande terugwinning van die gassen, technisch en economisch haalbaar wordt geacht, indien passend met specificatie van de toe te passen technologieën.
13.
De lidstaten bevorderen de terugwinning, recycling, regeneratie en vernietiging van de in de bijlagen I en II vermelde gefluoreerde broeikasgassen.
```

### eu-f-gas-regulation-2024-573 p-94a5840cd3e622a298e83846 (context by lk-1fb258ce-9db7-4d54-a9d9-b15f1ac30f9e, lk-3e2d71a9-a16b-46c8-8d3f-7c9e24b10005)

```text
“commercieel gebruik”: gebruik voor het opslaan, uitstallen of de distributie van producten in de detailhandel en catering die te koop zijn voor eindgebruikers;
30)
“brandbeveiligingsapparatuur”: de apparatuur en de systemen die worden gebruikt bij brandbeveiligings- en brandblustoepassingen; dat omvat brandblussers;
31)
“organische rankinecyclus”: cyclus die condenseerbare stoffen bevat, waarbij warmte van een warmtebron wordt omgezet in kracht om elektrische of mechanische energie op te wekken;
32)
“militaire apparatuur”: voor specifiek militaire doeleinden bedoelde wapens, munitie en materieel die nodig zijn voor de bescherming van de wezenlijke veiligheidsbelangen van de lidstaten;
33)
“elektrische schakelinrichtingen”: schakeltoestellen en de combinatie van dergelijke toestellen, met de bijbehorende controle-, meet-, beschermings- en reguleringsapparatuur, en samenstellingen van dergelijke toestellen en apparatuur met de bijbehorende koppelingen, accessoires, behuizingen en ondersteunende structuren, die bedoeld zijn voor gebruik in verband met het opwekken, het overbrengen, de distributie en omzetting van elektrische energie;
34)
“koelsysteem met centraal opgestelde compressoren”: systeem met twee of meer parallel werkende compressoren, die op een of meer gemeenschappelijke condensors en op een aantal koeltoestellen zoals vriestoonkasten, vrieskasten en diepvriezers, of gekoelde opslagruimten, zijn aangesloten;
35)
“primair koelmiddelcircuit van cascadesystemen”: het primair circuit van een indirect middentemperatuursysteem waarbij een combinatie van twee of meer afzonderlijke koelmiddelcircuits in serie verbonden zijn zodat het bovenste systeem de condensorwarmte van het onderste systeem absorbeert;
36)
“gebruik”: met betrekking tot gefluoreerde broeikasgassen, het gebruikmaken van die stoffen bij de productie, het onderhoud of de service, inclusief de navulling, van producten en apparatuur, of bij andere in deze verordening bedoelde activiteiten en processen;
37)
“vestiging binnen de Unie”: met betrekking tot een natuurlijke persoon, dat die persoon zijn of haar gewone verblijfplaats in de Unie heeft, en met betrekking tot een rechtspersoon, dat die in de Unie een vaste inrichting heeft zoals bedoeld in artikel 5, punt 32), van Verordening (EU) nr. 952/2013;
38)
“autonoom opererend”: een volledig in de fabriek gemaakt systeem dat in een passend geraamte of in een passende behuizing zit, in één geheel of in twee of meer delen wordt gefabriceerd en vervoerd, mogelijk afsluitkleppen bevat en waaraan ter plekke geen onderdelen die gas bevatten worden aangesloten;
39)
```

### eu-f-gas-regulation-2024-573 p-bfdb7b5ee6d9eb4e26422b59 (cited by lk-1fb258ce-9db7-4d54-a9d9-b15f1ac30f9e, lk-3e2d71a9-a16b-46c8-8d3f-7c9e24b10005)

```text
“splitsysteem”: een systeem dat is opgebouwd uit een aantal eenheden van koelmiddelleidingen die een afzonderlijk maar onderling verbonden eenheid vormen, waarbij onderdelen van het koelcircuit op de plaats van gebruik moeten worden geïnstalleerd en aangesloten;
40)
“klimaatregeling”: het proces waarbij lucht wordt behandeld om aan de eisen van een ruimte te voldoen door middel van de regeling van luchttemperatuur, -vochtigheid, -reinheid of -verdeling;
41)
“warmtepomp”: apparatuur die omgevingswarmte en/of restwarmte uit lucht-, water- of bodembronnen gebruikt om warmte of koelte te produceren, op basis van een of meerdere onderling verbonden onderdelen die een gesloten koelcircuit vormen waar een koelmiddel doorheen stroomt om warmte te onttrekken en vrij te geven;
42)
“veiligheidseisen”: voorschriften inzake de veiligheid van het gebruik van gefluoreerde broeikasgassen en natuurlijke koelmiddelen of producten en apparatuur die die stoffen bevatten of nodig hebben, waarbij het gebruik van bepaalde gefluoreerde broeikasgassen of alternatieven daarvoor wordt verboden, onder meer wanneer een product dat of apparatuur die die stoffen bevat zich op een specifieke plaats van beoogd gebruik bevindt vanwege locatie- en toepassingsspecifieke kenmerken die zijn vastgesteld in:
a)
het recht van de Unie of het nationale recht, of
b)
een niet-juridisch bindende handeling met technische documentatie of normen die moeten worden toegepast om de veiligheid op de specifieke locatie te waarborgen, op voorwaarde dat die in overeenstemming zijn met het toepasselijke Unie- of nationale recht;
43)
“koeling”: het proces waarbij de temperatuur van een product, stof, systeem of ander voorwerp wordt gehandhaafd of verlaagd;
44)
“chiller”: een afzonderlijk systeem met als voornaamste functie het koelen van een warmtegeleidende vloeistof (zoals water, glycol, pekel of CO2) voor koelings-, proces-, bewaar- of comfortdoeleinden;
45)
“schuimpaneel”: een structuur bestaande uit lagen die een schuim en een aan één of beide zijden gehecht onbuigzaam materiaal, zoals hout of metaal, bevat;
46)
“gelamineerde plaat”: een schuimplaat die is bedekt met een dunne laag van een buigzaam materiaal, zoals kunststof.
HOOFDSTUK II
```

### eu-f-gas-regulation-2024-573 p-148573fc74f6737e62e4608b (context by lk-1fb258ce-9db7-4d54-a9d9-b15f1ac30f9e, lk-3e2d71a9-a16b-46c8-8d3f-7c9e24b10005)

```text
Insluiting
```

### eu-f-gas-regulation-2024-573 p-f3487d3d62031ab0afd03a52 (context by lk-1fb258ce-9db7-4d54-a9d9-b15f1ac30f9e)

```text
Artikel 9
Regelingen voor uitgebreide producentenverantwoordelijkheid
Onverminderd bestaande regelingen voor uitgebreide producentenverantwoordelijkheid zorgen de lidstaten ervoor dat de financieringsverplichtingen voor afgedankte elektrische en elektronische apparatuur zoals bedoeld in de artikelen 12 en 13 van Richtlijn 2012/19/EU uiterlijk op 31 december 2027 de financiering van de terugwinning omvatten, en de recycling, regeneratie of vernietiging, van de in de bijlagen I en II bij deze verordening vermelde gefluoreerde broeikasgassen uit producten en apparatuur die die gassen bevatten, die elektrische en elektronische apparatuur zijn in de zin van Richtlijn 2012/19/EU en die vanaf 11 maart 2024 in de handel zijn gebracht.
De lidstaten informeren de Commissie over de genomen maatregelen.
```

### eu-f-gas-regulation-2024-573 p-17ce83cbc9f52e6225dd42b1 (context by lk-25e3b817-a39d-4c72-9b56-8e21d4f9a00f)

```text
Artikel 6
Lekkagedetectiesystemen
1.
De exploitanten van in artikel 5, lid 2, punten a) tot en met d), genoemde stationaire apparatuur die in bijlage I vermelde gefluoreerde broeikasgassen bevat in hoeveelheden van 500 ton CO2-equivalent of meer, of 100 kg of meer van in bijlage II, deel 1, vermelde gassen, zorgen ervoor dat de apparatuur is voorzien van een lekkagedetectiesysteem dat de exploitant of een onderhoudsbedrijf voor elke lekkage waarschuwt.
2.
De exploitanten van in artikel 5, lid 2, punten e) en f), genoemde stationaire apparatuur die in bijlage I vermelde gefluoreerde broeikasgassen bevat in hoeveelheden van 500 ton CO2-equivalent of meer en die na 1 januari 2017 is geïnstalleerd, zorgen ervoor dat de apparatuur is voorzien van een lekkagedetectiesysteem dat de exploitant of een onderhoudsbedrijf voor elke lekkage waarschuwt.
3.
De exploitanten van in artikel 5, lid 2, punten a) tot en met e), genoemde stationaire apparatuur waarop lid 1 of 2 van dit artikel van toepassing is, zorgen ervoor dat lekkagedetectiesystemen ten minste om de twaalf maanden worden gecontroleerd, teneinde de goede werking ervan te garanderen.
4.
De exploitanten van in artikel 5, lid 2, punt f), genoemde stationaire apparatuur waarop lid 2 van dit artikel van toepassing is, zorgen ervoor dat lekkagedetectiesystemen ten minste om de zes jaar worden gecontroleerd, teneinde de goede werking ervan te garanderen.
```

### eu-f-gas-regulation-2024-573 p-aedb66dee82941a2b87665ca (cited by lk-25e3b817-a39d-4c72-9b56-8e21d4f9a00f)

```text
Artikel 7
Bewaren van gegevens
1.
Exploitanten van apparatuur die op grond van artikel 5, lid 1, op lekken moet worden gecontroleerd, houden voor elke daaronder vallende apparatuur een register bij met daarin de volgende gegevens:
a)
de hoeveelheid en het type gassen die de apparatuur bevat, waarbij de tijdens de installatie toegevoegde hoeveelheid afzonderlijk wordt vermeld, indien van toepassing;
b)
de hoeveelheden gassen die tijdens onderhoud en service of als gevolg van lekkage worden toegevoegd, waaronder de datum van die toevoeging;
c)
de hoeveelheid teruggewonnen gassen;
d)
indien gassen worden toegevoegd, de hoeveelheid en het type van die gassen en of die gerecycled of geregenereerd zijn, met de naam en het adres van het recycling- of regeneratiebedrijf in de Unie en, waar van toepassing, het certificeringsnummer;
e)
de identiteit van de onderneming die de apparatuur heeft geïnstalleerd, geservicet, onderhouden en, indien van toepassing, teruggewonnen, gerepareerd, op lekken gecontroleerd of buiten dienst gesteld, met inbegrip van, indien van toepassing, het nummer van het certificaat, en indien de onderneming die verantwoordelijk is voor de uitvoering van die activiteiten een rechtspersoon is, zowel de identificatiegegevens van de onderneming als van de natuurlijke persoon die de activiteiten uitvoert;
f)
de datums waarop de uit hoofde van artikel 5, lid 1, controles zijn uitgevoerd en de resultaten daarvan, alsook de datums en resultaten van eventuele reparaties van lekken;
g)
indien de apparatuur buiten dienst is gesteld, de maatregelen die zijn genomen om de gassen terug te winnen en te verwijderen.
2.
Tenzij de in lid 1 bedoelde gegevens in een door de bevoegde autoriteiten opgezette databank worden opgenomen, gelden de volgende regels:
```

### eu-f-gas-regulation-2024-573 p-b74e06c07974f48e5ea039e4 (cited by lk-25e3b817-a39d-4c72-9b56-8e21d4f9a00f)

```text
a)
de in lid 1 bedoelde exploitanten bewaren gedurende ten minste vijf jaar de in dat lid bedoelde gegevens;
b)
ondernemingen die de in lid 1, punt e), bedoelde activiteiten voor exploitanten uitvoeren, bewaren gedurende ten minste vijf jaar een kopie van de in lid 1 bedoelde gegevens.
De in lid 1 bedoelde gegevens worden op verzoek ter beschikking gesteld van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
3.
Voor de toepassing van artikel 11, lid 6, moeten ondernemingen die de in bijlage I of in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen leveren, relevante informatie over de kopers van die gefluoreerde broeikasgassen registreren, met inbegrip van de volgende gegevens:
a)
het nummer van het certificaat van elke koper;
b)
de respectieve aangekochte hoeveelheden van die gassen.
De ondernemingen die de gassen leveren houden die gegevens ten minste vijf jaar bij en stellen die gegevens op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
4.
Voor de toepassing van artikel 11, lid 7, houden de ondernemingen die niet-hermetisch gesloten, met in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen gevulde apparatuur verkopen een register bij van de verkochte apparatuur en van de gecertificeerde ondernemingen die de installatie zullen uitvoeren. De ondernemingen die de in artikel 11, lid 7, bedoelde apparatuur verkopen, houdt die gegevens gedurende ten minste vijf jaar bij en stelt die op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat.
5.
Ondernemingen die in deel 1 van bijlage I opgenomen stoffen, die bestemd zijn voor vrijgestelde toepassingen als vermeld in artikel 16, lid 2, produceren, ook als bijproduct, in de handel brengen, leveren of ontvangen, houden regsisters bij die, naargelang het geval, ten minste de volgende informatie bevatten:
a)
de naam van de stof of van het mengsel dat een dergelijke stof bevat;
b)
de in het betreffende kalenderjaar geproduceerde, ingevoerde, uitgevoerde, geregenereerde of vernietigde hoeveelheid ervan;
```

### eu-f-gas-regulation-2024-573 p-650d8dfae9dcaf59c01ba7ad (context by lk-25e3b817-a39d-4c72-9b56-8e21d4f9a00f)

```text
c)
de in het betreffende kalenderjaar geleverde en ontvangen hoeveelheid ervan, opgesplitst per individuele leverancier of ontvanger;
d)
de namen en contactgegevens van de leveranciers of ontvangers;
e)
de tijdens het betrokken kalenderjaar verbruikte hoeveelheid ervan, met precisering van het feitelijke gebruik, en
f)
de op 1 januari en 31 december van het betrokken kalenderjaar opgeslagen hoeveelheid.
De ondernemingen houden de in de eerste alinea bedoelde registers bij gedurende ten minste vijf jaar na de productie, het in de handel brengen, de levering of de ontvangst, en stellen die op verzoek ter beschikking van de bevoegde autoriteiten van de betrokken lidstaat of van de Commissie. Die bevoegde autoriteiten en de Commissie waarborgen de vertrouwelijkheid van de in die registers opgenomen informatie.
6.
De Commissie mag door middel van een uitvoeringshandeling de vorm van de in de leden 1, 3, 4 en 5 bedoelde gegevens bepalen en aangeven hoe die moeten worden opgesteld en bijgehouden. De uitvoeringshandeling wordt vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
```

### eu-f-gas-regulation-2024-573 p-f1055edd3618261bf07314fa (cited by lk-25e3b817-a39d-4c72-9b56-8e21d4f9a00f, lk-2afc098e-a8d1-42b7-9c3e-ace8f13b0005, lk-68e0bcf2-e16a-4db8-9ac3-d0a3b7c10006, lk-71d2a9bf-73d2-48b6-9fa1-fc7ab2e10008, lk-786b0e13-a8d1-42b7-9c3e-ace8f13b0006, lk-7d3a9c21-e4b7-4a2d-9f31-c1b8d7a20006)

```text
02024R0573 — NL — 20.02.2024 — 000.006
Onderstaande tekst dient louter ter informatie en is juridisch niet bindend. De EU-instellingen zijn niet aansprakelijk voor de inhoud. Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek. Deze officiële versies zijn rechtstreeks toegankelijk via de links in dit document
►B
VERORDENING (EU) 2024/573 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 7 februari 2024
betreffende gefluoreerde broeikasgassen, tot wijziging van Richtlijn (EU) 2019/1937 en tot intrekking van Verordening (EU) nr. 517/2014
(Voor de EER relevante tekst)
(PB L 573 van 20.2.2024, blz. 1)
Gerectificeerd bij:
►C1
Rectificatie, PB L 90731, 19.11.2024, blz. 1 (2024/573)
►C2
Rectificatie, PB L 90271, 24.3.2025, blz. 1 (2024/573)
►C3
Rectificatie, PB L 90393, 7.5.2025, blz. 1 (2024/573)
▼B
VERORDENING (EU) 2024/573 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 7 februari 2024
betreffende gefluoreerde broeikasgassen, tot wijziging van Richtlijn (EU) 2019/1937 en tot intrekking van Verordening (EU) nr. 517/2014
(Voor de EER relevante tekst)
```

### eu-f-gas-regulation-2024-573 p-37071a52c57f269fbb12b69f (context by lk-25e3b817-a39d-4c72-9b56-8e21d4f9a00f, lk-2afc098e-a8d1-42b7-9c3e-ace8f13b0005, lk-68e0bcf2-e16a-4db8-9ac3-d0a3b7c10006, lk-71d2a9bf-73d2-48b6-9fa1-fc7ab2e10008, lk-786b0e13-a8d1-42b7-9c3e-ace8f13b0006, lk-7d3a9c21-e4b7-4a2d-9f31-c1b8d7a20006)

```text
HOOFDSTUK I
Algemene bepalingen
```

### eu-f-gas-regulation-2024-573 p-2403ea37ed29be57553878f1 (context by lk-25e3b817-a39d-4c72-9b56-8e21d4f9a00f, lk-2afc098e-a8d1-42b7-9c3e-ace8f13b0005, lk-68e0bcf2-e16a-4db8-9ac3-d0a3b7c10006, lk-71d2a9bf-73d2-48b6-9fa1-fc7ab2e10008, lk-786b0e13-a8d1-42b7-9c3e-ace8f13b0006, lk-7d3a9c21-e4b7-4a2d-9f31-c1b8d7a20006)

```text
c)
tijdelijk verbod op het gebruik, de productie, de invoer, de uitvoer of het in de handel brengen van de gefluoreerde broeikasgassen of producten en apparatuur die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, in geval van een ernstige inbreuk of van herhaalde inbreuken.
4.
De in lid 3, punt a), bedoelde administratieve financiële sancties staan in verhouding tot de milieuschade, indien van toepassing, en ontnemen de verantwoordelijken daadwerkelijk de economische voordelen die uit hun inbreuken voortvloeien. De administratieve financiële sancties worden zwaarder naarmate de inbreuken herhaald worden.
In geval van het illegaal produceren, invoeren, uitvoeren, in de handel brengen of gebruiken van gefluoreerde broeikasgassen of van producten en apparatuur die die gassen bevatten of nodig hebben voor hun werking, bedraagt de maximale administratieve financiële sanctie ten minste vijf keer de marktwaarde van de betrokken gassen of producten en apparatuur. Indien dergelijke inbreuken binnen een periode van vijf jaar worden herhaald, bedraagt de maximale administratieve financiële sanctie ten minste acht keer de marktwaarde van de betrokken gassen of producten en apparatuur.
5.
Afgezien van de in lid 1 bedoelde sancties mag aan ondernemingen die zich schuldig hebben gemaakt aan een overschrijding van het quotum voor het in de handel brengen van fluorkoolwaterstoffen dat hun overeenkomstig artikel 17, lid 4, is toegewezen of dat overeenkomstig artikel 21, lid 1, aan hen is overgedragen, slechts een gereduceerd quotum worden toegewezen voor de toewijzingsperiode die volgt na de ontdekking van de overschrijding.
De omvang van de reductie wordt bepaald op 200 % van de hoeveelheid waarmee het quotum is overschreden. Indien de omvang van de reductie groter is dan de overeenkomstig artikel 17, lid 4, toe te wijzen omvang als een quotum voor de toewijzingsperiode die volgt na de ontdekking van de overschrijding, wordt voor die toewijzingsperiode geen quotum toegewezen en wordt het quotum voor de volgende toewijzingsperioden op dezelfde manier gereduceerd totdat de volledige omvang in mindering is gebracht. De reducties worden geregistreerd in het F-gasportaal.
```

### eu-f-gas-regulation-2024-573 p-c1b6e3833a87b55fcf168b8b (cited by lk-25e3b817-a39d-4c72-9b56-8e21d4f9a00f, lk-2afc098e-a8d1-42b7-9c3e-ace8f13b0005, lk-68e0bcf2-e16a-4db8-9ac3-d0a3b7c10006, lk-71d2a9bf-73d2-48b6-9fa1-fc7ab2e10008, lk-786b0e13-a8d1-42b7-9c3e-ace8f13b0006, lk-7d3a9c21-e4b7-4a2d-9f31-c1b8d7a20006)

```text
Artikel 32
Uitoefening van de bevoegdheidsdelegatie
1.
De bevoegdheid om gedelegeerde handelingen vast te stellen, wordt aan de Commissie toegekend onder de in dit artikel neergelegde voorwaarden.
▼C2
2.
De bevoegdheid om de in artikel 8, lid 12, artikel 12, lid 18, artikel 16, lid 3, artikel 17, lid 6, artikel 17, lid 7, tweede alinea, artikel 24, lid 1, artikel 25, lid 2, artikel 35, lid 1, en artikel 35, lid 2, bedoelde gedelegeerde handelingen vast te stellen, wordt met ingang vanaf 11 maart 2024 voor onbepaalde tijd aan de Commissie toegekend.
3.
Het Europees Parlement of de Raad kan de in artikel 8, lid 12, artikel 12, lid 18, artikel 16, lid 3, artikel 17, lid 6, artikel 17, lid 7, tweede alinea, artikel 24, lid 1, artikel 25, lid 2, artikel 35, lid 1, en artikel 35, lid 2, bedoelde bevoegdheidsdelegatie te allen tijde intrekken. Het besluit tot intrekking beëindigt de delegatie van de in dat besluit genoemde bevoegdheid. Het wordt van kracht op de dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie of op een daarin genoemde latere datum. Het laat de geldigheid van de reeds van kracht zijnde gedelegeerde handelingen onverlet.
▼B
4.
Vóór de vaststelling van een gedelegeerde handeling raadpleegt de Commissie de door elke lidstaat aangewezen deskundigen overeenkomstig de beginselen die zijn neergelegd in het Interinstitutioneel Akkoord van 13 april 2016 over beter wetgeven.
5.
Zodra de Commissie een gedelegeerde handeling heeft vastgesteld, doet zij daarvan gelijktijdig kennisgeving aan het Europees Parlement en de Raad.
▼C2
6.
Een op grond van artikel 8, lid 12, artikel 12, lid 18, artikel 16, lid 3, artikel 17, lid 6, artikel 17, lid 7, tweede alinea, artikel 24, lid 1, artikel 25, lid 2, artikel 35, lid 1, en artikel 35, lid 2, vastgestelde gedelegeerde handeling treedt alleen in werking indien het Europees Parlement noch de Raad daartegen binnen een termijn van twee maanden na de kennisgeving van de handeling aan het Europees Parlement en de Raad bezwaar heeft gemaakt, of indien zowel het Europees Parlement als de Raad voor het verstrijken van die termijn de Commissie hebben medegedeeld dat zij daartegen geen bezwaar zullen maken. Die termijn wordt op initiatief van het Europees Parlement of de Raad met twee maanden verlengd.
▼B
```

### eu-f-gas-regulation-2024-573 p-f3aba5e9c3385bb734a1b8d2 (context by lk-25e3b817-a39d-4c72-9b56-8e21d4f9a00f, lk-2afc098e-a8d1-42b7-9c3e-ace8f13b0005, lk-68e0bcf2-e16a-4db8-9ac3-d0a3b7c10006, lk-71d2a9bf-73d2-48b6-9fa1-fc7ab2e10008, lk-786b0e13-a8d1-42b7-9c3e-ace8f13b0006, lk-7d3a9c21-e4b7-4a2d-9f31-c1b8d7a20006)

```text
Artikel 33
Overlegforum
De Commissie richt een overlegforum op om advies en expertise te verstrekken in verband met de uitvoering van deze verordening. Het reglement van orde van het overlegforum wordt door de Commissie vastgesteld en gepubliceerd. Het overlegforum betrekt indien relevant het Europees Geneesmiddelenbureau.
```

### eu-f-gas-regulation-2024-573 p-72af2cdf20072e9576b288ef (context by lk-2afc098e-a8d1-42b7-9c3e-ace8f13b0005, lk-786b0e13-a8d1-42b7-9c3e-ace8f13b0006)

```text
Artikel 11
Beperkingen op het in de handel brengen en de verkoop
1.
Het in de handel brengen van de in bijlage IV vermelde producten, met inbegrip van onderdelen daarvan, en apparatuur, met een vrijstelling voor militaire apparatuur, is met ingang van de in die bijlage vastgestelde datum verboden, waarbij voor zover van toepassing wordt gedifferentieerd naargelang van het type of het aardopwarmingsvermogen van het gas.
In afwijking van de eerste alinea is het in de handel brengen van onderdelen van producten en apparatuur die nodig zijn voor de reparatie en de service van de in bijlage IV vermelde bestaande apparatuur toegestaan, mits de reparatie of de service niet leidt tot:
a)
een verhoging van de capaciteit van het product of de apparatuur;
b)
een toename van de hoeveelheid gefluoreerde broeikasgassen in het product of de apparatuur, of
c)
een verandering in het gebruikte type gefluoreerde broeikasgassen die zou leiden tot een toename van het aardopwarmingsvermogen van het gebruikte gefluoreerde broeikasgas.
Producten en apparatuur, met inbegrip van onderdelen daarvan, die na de in de eerste alinea genoemde datum op onrechtmatige wijze in de handel zijn gebracht, mogen nadien niet meer worden gebruikt, geleverd of aan andere personen beschikbaar worden gesteld binnen de Unie, al dan niet tegen betaling, noch worden uitgevoerd. Wederuitvoer van dergelijke producten en apparatuur is toegestaan wanneer de niet-naleving van deze verordening is vastgesteld vóór het in het vrije verkeer brengen van goederen met het oog op invoer, overeenkomstig de in artikel 23, lid 12, bedoelde maatregelen. Dergelijke producten en apparatuur mogen alleen worden opgeslagen of vervoerd voor latere verwijdering en voor de terugwinning van het gas voorafgaand aan de verwijdering op grond van artikel 8 of voor de wederuitvoer ervan.
De wederuitvoer van producten en apparatuur waarvoor de niet-naleving van deze verordening is vastgesteld voordat zij in het vrije verkeer worden gebracht, is toegestaan. In dergelijke gevallen is artikel 22, lid 3, niet van toepassing.
▼C2
Één jaar na de in bijlage IV genoemde individuele datums wordt de latere levering of het al dan niet tegen betaling beschikbaar stellen aan een andere persoon in de Unie van producten of apparatuur die vóór de in de eerste alinea bedoelde datum legaal in de handel zijn gebracht, alleen toegestaan indien wordt aangetoond dat het product of de apparatuur vóór die datum legaal in de handel is gebracht.
▼B
2.
Het in de eerste alinea van lid 1 bedoelde verbod geldt niet voor apparatuur waarvoor op grond van uit hoofde van Richtlijn 2009/125/EG vastgestelde eisen inzake ecologisch ontwerp is vastgesteld dat de CO2-equivalente emissies tijdens de levenscyclus ervan lager zijn dan die van equivalente apparatuur die aan die desbetreffende eisen inzake ecologisch ontwerp voldoet.
3.
Naast de in punt 1 van bijlage IV opgenomen verboden op het in de handel brengen, is het verboden om niet-navulbare houders voor de in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen leeg of volledig dan wel gedeeltelijk gevuld al dan niet tegen betaling in te voeren, verder te leveren of aan andere personen beschikbaar te stellen binnen de Unie, te gebruiken of uit te voeren. Dergelijke houders mogen alleen worden opgeslagen of vervoerd om vervolgens te worden verwijderd. Dit lid geldt niet voor houders van gefluoreerde broeikasgassen voor analytische of laboratoriumtoepassingen.
```

### eu-f-gas-regulation-2024-573 p-d86417ec4d5d718aa243d0c4 (cited by lk-2afc098e-a8d1-42b7-9c3e-ace8f13b0005, lk-786b0e13-a8d1-42b7-9c3e-ace8f13b0006)

```text
De eerste alinea geldt voor niet-navulbare houders, namelijk:
a)
houders die niet kunnen worden bijgevuld zonder daartoe te worden aangepast (niet-navulbaar), en
b)
houders die bijgevuld zouden kunnen worden, maar die worden ingevoerd of in de handel worden gebracht zonder dat erin is voorzien dat die voor navulling worden teruggezonden.
4.
Ondernemingen die navulbare houders voor gefluoreerde broeikasgassen in de handel brengen, leggen een conformiteitsverklaring over, met inbegrip van bewijs waaruit blijkt dat er bindende regelingen zijn ingevoerd voor het terugzenden van die houders met het oog op navulling, waarbij met name de relevante actoren worden geïdentificeerd, met vermelding van hun verplichtingen en de desbetreffende logistieke regelingen. Die regelingen worden bindend gemaakt voor de distributeurs van de navulbare houders voor gefluoreerde broeikasgassen aan eindgebruikers.
De in de eerste alinea bedoelde ondernemingen bewaren de conformiteitsverklaring gedurende een periode van ten minste vijf jaar vanaf het in de handel brengen van de navulbare houders voor gefluoreerde broeikasgassen en stellen die verklaring op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie. De leveranciers van navulbare houders voor gefluoreerde broeikasgassen aan eindgebruikers bewaren gedurende een periode van ten minste vijf jaar vanaf levering aan de eindgebruiker bewijs van naleving van de in de eerste alinea bedoelde bindende regelingen, en stellen dat bewijs op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
De Commissie kan door middel van uitvoeringshandelingen de vereisten vaststellen voor het opnemen van de elementen die essentieel zijn voor de in de eerste alinea van dit lid bedoelde bindende regelingen in de conformiteitsverklaring. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
5.
Op grond van een onderbouwd verzoek van een bevoegde autoriteit van een lidstaat en rekening houdend met de doelstellingen van deze verordening kan de Commissie, bij wijze van uitzondering, door middel van uitvoeringshandelingen, een vrijstelling van maximaal vier jaar toestaan teneinde het in de handel brengen mogelijk te maken van de in de lijst van bijlage IV vermelde producten en apparatuur, of, in afwijking van artikel 13, lid 9, teneinde het in bedrijf stellen mogelijk te maken van nieuwe of uitgebreide elektrische schakelinrichtingen, met inbegrip van onderdelen daarvan, die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, indien is aangetoond dat:
a)
voor een specifiek product of een specifieke apparatuur, of voor een specifieke categorie producten of apparatuur, alternatieven niet beschikbaar zijn of om technische of veiligheidsredenen niet kunnen worden gebruikt, of
b)
indien het gebruik van technisch uitvoerbare en veilige alternatieven buitensporige kosten met zich mee zou brengen.
Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
6.
Alleen natuurlijke personen die houder zijn van een uit hoofde van artikel 10, lid 1, eerste alinea, punt a), vereist certificaat, of ondernemingen die natuurlijke personen in dienst hebben die houder zijn van een uit hoofde van artikel 10, lid 1, eerste alinea, punt a), vereist certificaat of een uit hoofde van artikel 10, lid 1, tweede alinea, vereist opleidingsattest, mogen de in bijlage I of in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen aankopen voor het verrichten van de installatie, het onderhoud, de service, of de reparatie van apparatuur die dergelijke gassen bevat of nodig heeft voor haar werking, zoals bedoeld in artikel 5, lid 2, punten a) tot en met f), en in artikel 5, lid 3, punten a) en b), en zoals bestreken door artikel 10, lid 1, tweede alinea. Die gassen worden door verkopers uitsluitend verkocht of voor verkoop aangeboden, direct of indirect, aan de in dit lid bedoelde ondernemingen.
Dit lid belet niet dat niet-gecertificeerde ondernemingen die de in de eerste alinea bedoelde activiteiten niet verrichten, de in bijlage I en in deel 1 van bijlage II genoemde gefluoreerde broeikasgassen inzamelen, vervoeren of afleveren.
7.
```

### eu-f-gas-regulation-2024-573 p-ef8ef78537b4c0dc2cbb41c4 (cited by lk-71d2a9bf-73d2-48b6-9fa1-fc7ab2e10008, lk-74f1cdb6-a16b-46c8-8d3f-7c9e24b10007)

```text
a)
gedurende de eerste twee jaar na de in lid 9, punten a) en b), bedoelde relevante datums werden geen biedingen ontvangen of werden uitsluitend biedingen ontvangen met apparatuur die afkomstig is van één fabrikant van elektrische schakelinrichtingen met een isolerend of onderbrekend medium die geen gefluoreerde broeikasgassen gebruiken;
b)
gedurende de eerste twee jaar na de relevante datums zoals bedoeld in lid 9, punten c) en d), werden geen biedingen ontvangen of werden uitsluitend biedingen ontvangen met apparatuur die afkomstig is van één fabrikant van elektrische schakelinrichtingen met een isolerend of onderbrekend medium met een aardopwarmingsvermogen van minder dan één;
c)
na de in punt a) bedoelde periode van twee jaar werden geen biedingen ontvangen met apparatuur die afkomstig is van één fabrikant van elektrische schakelinrichtingen met een isolerend of onderbrekend medium die geen gefluoreerde broeikasgassen gebruiken, of
d)
na de in punt b) bedoelde periode van twee jaar werden geen biedingen ontvangen met apparatuur die afkomstig is van één fabrikant van elektrische schakelinrichtingen met een isolerend of onderbrekend medium met een aardopwarmingsvermogen van minder dan één.
12.
In afwijking van lid 11 is het in bedrijf stellen van elektrische schakelinrichtingen met een isolerend of onderbrekend medium met een aardopwarmingsvermogen van 1 000 of meer toegestaan indien na een aanbestedingsprocedure waarbij rekening is gehouden met de technische kenmerken van de apparatuur die vereist is voor het specifieke gebruik in kwestie, geen biedingen zijn ontvangen voor elektrische schakelinrichtingen met een isolerend of onderbrekend medium met een aardopwarmingsvermogen van minder dan 1 000 .
13.
Lid 9 geldt niet voor elektrische schakelinrichtingen waarvoor in uit hoofde van Richtlijn 2009/125/EG vastgestelde eisen inzake ecologisch ontwerp is vastgesteld dat de CO2-equivalente emissies tijdens de levenscyclus ervan lager zijn dan die van equivalente apparatuur die aan de desbetreffende eisen inzake ecologisch ontwerp voldoet en dat die CO2-equivalente emissies aan de GWP-grenswaarden van lid 9 voldoen.
14.
Lid 9 is niet van toepassing indien de exploitant kan aantonen dat de bestelling voor de elektrische schakelinrichtingen vóór 11 maart 2024 is geplaatst.
15.
Lid 9 is niet van toepassing wanneer de toestellen voor de uitbreiding van bestaande elektrische schakelinrichtingen die gefluoreerde broeikasgassen gebruiken met een lager aardopwarmingsvermogen dan de gefluoreerde broeikasgassen die in de bestaande elektrische schakelinrichtingen worden gebruikt, niet verenigbaar zijn met de bestaande elektrische schakelinrichtingen en het gebruik van die toestellen zou vereisen dat de bestaande elektrische schakelinrichtingen volledig worden vervangen.
16.
Wanneer een in lid 10, 11, 12, 13, 14 of 15 bedoelde afwijking van toepassing is, bewaart de exploitant gedurende ten minste vijf jaar documentatie ter staving van de afwijking en stelt hij die op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
17.
Wanneer de elektrische schakelinrichting in bedrijf worden gesteld bij toepassing van een in lid 11, 12, 14 of 15 bedoelde afwijking, stelt de exploitant de bevoegde autoriteit in de lidstaat daarvan in kennis.
```

### eu-f-gas-regulation-2024-573 p-84e47be6a96f0374bd860480 (cited by lk-71d2a9bf-73d2-48b6-9fa1-fc7ab2e10008, lk-74f1cdb6-a16b-46c8-8d3f-7c9e24b10007)

```text
18.
Onderdelen van apparatuur mogen worden geïnstalleerd voor de reparatie of de service van bestaande elektrische schakelinrichtingen mits daarbij geen verandering in het gebruikte type gefluoreerde broeikasgassen plaatsvindt die leidt tot een toename van het aardopwarmingsvermogen van de gebruikte gefluoreerde broeikasgassen of van de hoeveelheid gefluoreerde broeikasgassen in de apparatuur.
▼C2
19.
Het is verboden in punt 2, b), punt 4, punt 5, c), punt 7, b), c) en d), punt 8, b) tot en met e), punt 9, b) tot en met f), punt 11, c), punt 17, c), en punt 19, b), van bijlage IV vermelde apparatuur in bedrijf te stellen, of de daarin vermelde producten te gebruiken, na de respectieve verbodsdatum die in die punten is vermeld, tenzij de exploitant kan aantonen dat:
a)
het volgens de relevante veiligheidseisen op de specifieke locatie niet is toegestaan apparatuur te installeren of producten te gebruiken die gefluoreerde broeikasgassen gebruiken met een lager aardopwarmingsvermogen dan overeenkomstig de respectieve bepalingen verboden is, of
b)
de apparatuur of het product in de handel is gebracht vóór de relevante verbodsdatum als vermeld in bijlage IV.
▼B
20.
De exploitant bewaart gedurende ten minste vijf jaar de in lid 19 bedoelde documentatie ter staving en stelt die op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
HOOFDSTUK IV
Productierechten en vermindering van de in handel gebrachte hoeveelheid fluorkoolwaterstoffen
```

### eu-f-gas-regulation-2024-573 p-7fe7a9b03eb815628f1e1989 (context by lk-71d2a9bf-73d2-48b6-9fa1-fc7ab2e10008)

```text
Artikel 14
Productie van fluorkoolwaterstoffen
1.
Voor de toepassing van dit artikel, artikel 15 en bijlage V wordt onder productie van fluorkoolwaterstoffen verstaan de hoeveelheid geproduceerde fluorkoolwaterstoffen, verminderd met de hoeveelheid die is vernietigd met behulp van een door de partijen bij het protocol goedgekeurde technologie, en verminderd met de hoeveelheid die volledig als grondstof voor de vervaardiging van andere chemische stoffen is gebruikt, maar met inbegrip van de als bijproduct geproduceerde fluorkoolwaterstoffen, tenzij die niet worden afgevangen of tenzij dat bijproduct als onderdeel van of na het productieproces door de producent wordt vernietigd of ter vernietiging aan een andere onderneming wordt overgedragen. De hoeveelheid geregenereerde fluorkoolwaterstoffen wordt bij de berekening van de productie van fluorkoolwaterstoffen niet in aanmerking genomen.
2.
Fluorkoolwaterstoffen mogen alleen worden geproduceerd voor zover de Commissie aan de producenten productierechten heeft toegewezen overeenkomstig dit artikel.
3.
Vóór 1 januari 2025 wijst de Commissie, door middel van uitvoeringshandelingen, productierechten toe op basis van bijlage V bij deze verordening aan producenten die in 2022 fluorkoolwaterstoffen hebben geproduceerd, en baseert zich daarbij op de uit hoofde van artikel 19 van Verordening (EU) nr. 517/2014 gerapporteerde gegevens. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, van deze verordening bedoelde onderzoeksprocedure.
4.
De Commissie kan, door middel van uitvoeringshandelingen, op verzoek van de bevoegde autoriteit van een lidstaat de in lid 3 bedoelde uitvoeringshandelingen wijzigen teneinde aan de in lid 3 bedoelde producenten of aan andere in de Unie gevestigde ondernemingen extra productierechten toe te kennen, tenzij de productielimieten die uit hoofde van het protocol op de lidstaat van toepassing zijn, worden overschreden. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
5.
Bij het ontbreken van een uitvoeringshandeling die van kracht is vóór 1 januari 2025 mogen producenten fluorkoolwaterstoffen blijven produceren zonder dat productierechten worden toegekend. De fluorkoolwaterstoffen die in die periode worden geproduceerd, tellen mee in het kader van de toekenning van de productierechten zodra die zijn verleend overeenkomstig de in lid 3 bedoelde uitvoeringshandeling.
6.
Drie jaar na de vaststelling van de in lid 3 bedoelde uitvoeringshandelingen, en vervolgens om de drie jaar, evalueert de Commissie die uitvoeringshandelingen en wijzigt zij die zo nodig, rekening houdend met de wijzigingen van de productierechten op grond van artikel 15 tijdens de voorafgaande periode van drie jaar. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
```

### eu-f-gas-regulation-2024-573 p-0544b893f398c4d415cb59fa (cited by lk-74f1cdb6-a16b-46c8-8d3f-7c9e24b10007)

```text
8.
Het gebruik van desfluraan als inhalatie-anestheticum is met ingang van 1 januari 2026 verboden, behalve wanneer dat gebruik strikt noodzakelijk is en er om medische redenen geen ander anestheticum kan worden gebruikt. De zorginstelling bewaart het bewijsmateriaal betreffende de medische rechtvaardiging en verstrekt dat op verzoek aan de bevoegde autoriteit van de betrokken lidstaat of aan de Commissie.
9.
Het in bedrijf stellen van de volgende elektrische schakelinrichtingen die gefluoreerde broeikasgassen gebruiken of nodig hebben voor hun werking in een isolerend of onderbrekend medium is als volgt verboden:
a)
vanaf 1 januari 2026 middenspanningsschakelaars voor primaire en secundaire verdeling tot en met 24 kV;
b)
vanaf 1 januari 2030 middenspanningsschakelaars voor primaire en secundaire verdeling van meer dan 24 kV tot en met 52 kV;
▼C2
c)
vanaf 1 januari 2028 hoogspanningsschakelaars vanaf meer dan 52 kV tot en met 145 kV en tot en met 50 kA kortsluitstroom, met een aardopwarmingsvermogen van 1 of meer;
▼B
d)
vanaf 1 januari 2032 hoogspanningsschakelaars van meer dan 145 kV of meer dan 50 kA kortsluitstroom, met een aardopwarmingsvermogen van 1 of meer.
10.
Voor de toepassing van dit artikel wordt het buiten bedrijf stellen van elektrische schakelinrichtingen die in de Unie in bedrijf zijn en vervolgens op een andere plaats in de Unie in bedrijf stellen van die schakelinrichtingen niet beschouwd als inbedrijfstelling.
11.
▼C2
In afwijking van lid 9 is het in bedrijf stellen van elektrische schakelinrichtingen die gefluoreerde broeikasgassen gebruiken of nodig hebben voor hun werking als isolerend of onderbrekend medium met een aardopwarmingsvermogen van minder dan 1 000 toegestaan indien na een aanbestedingsprocedure waarbij rekening is gehouden met de technische kenmerken van de apparatuur die vereist is voor het specifieke gebruik in kwestie, een van de volgende situaties van toepassing is:
▼B
```

### eu-f-gas-regulation-2024-573 p-aa659c85502089811022d3b2 (context by lk-74f1cdb6-a16b-46c8-8d3f-7c9e24b10007)

```text
b)
in bijlage I vermelde gerecyclede gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer die worden gebruikt voor het onderhoud of de service van bestaande klimaatregelingsapparatuur en warmtepompen, mits die gassen uit dergelijke apparatuur zijn teruggewonnen; dergelijke gerecyclede gassen mogen alleen worden gebruikt door de onderneming die de terugwinning ervan heeft uitgevoerd in het kader van het onderhoud of de service, of de onderneming waarvoor de terugwinning is uitgevoerd in het kader van het onderhoud of de service.
5.
Het gebruik van in bijlage I vermelde gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 750 of meer voor het onderhoud of de service van stationaire koelingapparatuur, met uitzondering van chillers, is met ingang van 1 januari 2032 verboden.
Het in de eerste alinea bedoelde verbod geldt niet voor militaire apparatuur of apparatuur die bedoeld is voor toepassingen die ontworpen zijn om producten te koelen tot temperaturen onder - 50 °C, of voor apparatuur die bedoeld is voor toepassingen die ontworpen zijn om kerncentrales te koelen.
Het in de eerste alinea bedoelde verbod is niet van toepassing op de volgende categorieën gefluoreerde broeikasgassen:
a)
in bijlage I vermelde geregenereerde gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 750 of meer die worden gebruikt voor het onderhoud of de service van bestaande stationaire koelingapparatuur, met uitzondering van chillers, mits houders die die gassen bevatten overeenkomstig artikel 12, lid 7, zijn geëtiketteerd;
b)
in bijlage I vermelde gerecyclede gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 750 of meer die worden gebruikt voor het onderhoud of de service van bestaande stationaire koelingapparatuur, met uitzondering van chillers, mits die gassen uit dergelijke apparatuur zijn teruggewonnen; dergelijke gerecyclede gassen mogen alleen worden gebruikt door de onderneming die de terugwinning ervan heeft uitgevoerd in het kader van het onderhoud of de service, of de onderneming waarvoor de terugwinning is uitgevoerd in het kader van het onderhoud of de service.
6.
Op grond van een onderbouwd verzoek van een bevoegde autoriteit van een lidstaat en rekening houdend met de doelstellingen van deze verordening, beoordeelt de Commissie de beschikbaarheid van geregenereerde en gerecyclede gefluoreerde broeikasgassen die binnen het toepassingsgebied van de leden 4 en 5 vallen. ►C2 Wanneer uit de beoordeling van de Commissie blijkt dat er een tekort aan geregenereerde en gerecyclede gefluoreerde broeikasgassen wordt geconstateerd, kan de Commissie, bij wijze van uitzondering, door middel van uitvoeringshandelingen, een vrijstelling van de in de lid 4 of 5 vastgestelde verbodsbepalingen toestaan van maximaal vier jaar, voor zover dat nodig is om het vastgestelde tekort aan te pakken. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure. ◄
7.
Met ingang van 1 januari 2035 is het gebruik van SF6 voor het onderhoud of de service van elektrische schakelapparatuur verboden tenzij die zijn geregenereerd of gerecycled, behalve als wordt aangetoond dat geregenereerd of gerecycled SF6:
a)
om technische redenen niet kunnen worden gebruikt, of
b)
niet beschikbaar zijn in geval van een noodreparatie.
In dergelijke gevallen verstrekt de gebruiker de bevoegde autoriteit van de betrokken lidstaat of de Commissie op verzoek bewijsmateriaal ter rechtvaardiging van het gebruik.
Dit lid is niet van toepassing op militaire apparatuur.
```

### eu-f-gas-regulation-2024-573 p-490fc77ea106711239c4d58f (context by lk-76d1a2c9-e16a-4db8-9ac3-d0a3b7c10003)

```text
Artikel 15
Overdracht van en toestemming voor productierechten met het oog op industriële rationalisering
1.
Met het oog op de industriële rationalisering binnen een lidstaat kunnen de producenten hun productierechten geheel of gedeeltelijk overdragen aan elke andere onderneming in die lidstaat, op voorwaarde dat de berekende productieniveaus van de partijen bij het protocol in acht worden genomen. Overdrachten worden goedgekeurd door de Commissie en de relevante bevoegde autoriteiten en verwerkt via het F-gasportaal.
2.
Met het oog op de industriële rationalisering tussen de lidstaten onderling kan de Commissie, met instemming van zowel de bevoegde autoriteit van de lidstaat waar de betrokken productie van een producent plaatsvindt als de bevoegde autoriteit van de lidstaat waar een overmaat aan berekend productieniveau bestaat uit hoofde van het protocol, die producent via het F-gasportaal toestemming geven om zijn in artikel 14, lid 3, bedoelde productierechten met een bepaalde hoeveelheid te overschrijden, rekening houdend met de in het protocol vastgelegde voorwaarden.
3.
De Commissie kan een producent, met instemming van zowel de bevoegde autoriteit van de lidstaat waar de betrokken productie van die producent plaatsvindt als de bevoegde autoriteit van het betrokken derde land, toestemming geven om de in artikel 14 vastgestelde productierechten met het oog op industriële rationalisering met een derde land te combineren met de berekende productieniveaus die voor een producent in dat derde land zijn toegestaan uit hoofde van het protocol en het nationale recht, mits de combinatie van de productie van de twee producenten niet leidt tot een overschrijding van de berekende productieniveaus van de twee partijen bij het protocol, en het desbetreffende nationale recht wordt nageleefd.
```

### eu-f-gas-regulation-2024-573 p-65037f2ee55d83843ee7a4fc (cited by lk-76d1a2c9-e16a-4db8-9ac3-d0a3b7c10003)

```text
Artikel 16
Vermindering van de in de handel gebrachte hoeveelheid fluorkoolwaterstoffen
1.
Het in de handel brengen van fluorkoolwaterstoffen is alleen toegestaan voor zover de Commissie quota heeft toegewezen aan producenten en importeurs, zoals bepaald in artikel 17.
Producenten en importeurs die fluorkoolwaterstoffen in de handel brengen overschrijden niet de quota waarover zij beschikken op het tijdstip dat de fluorkoolwaterstoffen in de handel worden gebracht.
2.
Lid 1 is niet van toepassing op fluorkoolwaterstoffen die:
a)
in de Unie worden ingevoerd met de bedoeling die te vernietigen;
b)
als grondstof worden gebruikt door een producent of die rechtstreeks door een producent of importeur aan ondernemingen worden geleverd voor gebruik als grondstof;
c)
rechtstreeks door een producent of importeur aan ondernemingen worden geleverd voor uitvoer buiten de Unie, waarbij zij niet in producten of apparatuur voorkomen, indien die fluorkoolwaterstoffen vervolgens niet, voorafgaand aan de uitvoer, aan andere personen binnen de Unie worden geleverd;
d)
rechtstreeks door een producent of importeur worden geleverd voor gebruik in militaire apparatuur;
e)
rechtstreeks door een producent of importeur worden geleverd aan een onderneming die die gebruikt voor het etsen van halfgeleidermateriaal of het reinigen van kamers voor chemische dampafzetting in de sector fabricage van halfgeleiders.
3.
De Commissie is bevoegd om overeenkomstig artikel 32 gedelegeerde handelingen vast te stellen om lid 2 te wijzigen en fluorkoolwaterstoffen uit te sluiten van de in lid 1 vastgestelde quotumvereiste overeenkomstig besluiten van de partijen bij het protocol.
4.
```

### eu-f-gas-regulation-2024-573 p-65d6b850107ef57f44327a77 (cited by lk-76d1a2c9-e16a-4db8-9ac3-d0a3b7c10003)

```text
Op grond van een onderbouwd verzoek van een bevoegde autoriteit van een lidstaat en rekening houdend met de doelstellingen van deze verordening, en in het licht van de door het Europees Geneesmiddelenbureau verstrekte gegevens, kan de Commissie, bij wijze van uitzondering, door middel van uitvoeringshandelingen, een in de tijd beperkte vrijstelling van maximaal vier jaar verlenen om fluorkoolwaterstoffen voor gebruik in specifieke toepassingen, of specifieke categorieën producten of apparatuur, van de in lid 1 vastgelegde quotumvereiste uit te sluiten, indien in het verzoek is aangetoond dat:
a)
voor die specifieke toepassingen, producten of apparatuur, geen alternatieven beschikbaar zijn of om technische of veiligheidsredenen of wegens risico’s voor de volksgezondheid niet gebruikt kunnen worden, en
b)
een toereikend aanbod van fluorkoolwaterstoffen niet kan worden gewaarborgd zonder dat zulks buitensporige kosten met zich meebrengt.
Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
5.
De emissie van fluorkoolwaterstoffen tijdens de productie wordt beschouwd als zijnde in de handel gebracht in het jaar waarin de emissie plaatsvindt.
6.
Dit artikel en de artikelen 17, 20, 29 en 31 zijn ook van toepassing op fluorkoolwaterstoffen in vooraf gemengde polyolen.
```

### eu-f-gas-regulation-2024-573 p-b93db57dd2ca19dbe021020f (context by lk-76d1a2c9-e16a-4db8-9ac3-d0a3b7c10003)

```text
Artikel 17
Vaststelling van referentiewaarden en quotumtoewijzingen voor het in de handel brengen van fluorkoolwaterstoffen
1.
Uiterlijk op 31 oktober 2024 en vervolgens ten minste om de drie jaar bepaalt de Commissie overeenkomstig bijlage VII referentiewaarden voor producenten en importeurs voor het in de handel brengen van fluorkoolwaterstoffen.
De Commissie bepaalt die referentiewaarden voor alle producenten en importeurs die in de voorbije drie jaar fluorkoolwaterstoffen in de handel hebben gebracht door middel van een uitvoeringshandeling waarbij voor alle producenten en importeurs referentiewaarden worden vastgesteld. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
2.
Een producent of importeur kan de Commissie in kennis stellen van een permanente opvolging of overname van het deel van zijn bedrijf dat voor dit artikel relevant is, met als gevolg een wijziging van zijn referentiewaarden en die van zijn rechtsopvolger.
De Commissie kan daarover relevante documentatie opvragen. De aangepaste referentiewaarden worden beschikbaar gesteld in het F-gasportaal.
3.
Uiterlijk op 1 juni 2024 en uiterlijk op 1 april 2027 en vervolgens ten minste om de drie jaar kunnen producenten en importeurs een verklaring afleggen om quota uit de in bijlage VIII bedoelde reserve te ontvangen via het F-gasportaal.
4.
Uiterlijk op 31 december 2024 en vervolgens elk jaar wijst de Commissie op grond van bijlage VIII quota toe aan iedere producent en importeur om fluorkoolwaterstoffen in de handel te brengen. De quota worden via het F-gasportaal aan de producenten en importeurs meegedeeld.
5.
De quotatoewijzingen worden pas toegewezen na betaling van het verschuldigde bedrag, dat gelijk is aan drie euro per ton CO2-equivalent van het toe te wijzen quotum. Producenten en importeurs worden via het F-gasportaal in kennis gesteld van het totale bedrag dat zij verschuldigd zijn voor hun berekende maximale quotumtoewijzing voor het volgende kalenderjaar en van de uiterste datum van betaling. De Commissie kan door middel van uitvoeringshandelingen in detail vaststellen hoe het verschuldigde bedrag moet worden betaald. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
Het is producenten en importeurs toegestaan om slechts te betalen voor een deel van de berekende maximale quotumtoewijzing die hun wordt aangeboden. In dat geval wordt aan die producenten en importeurs het quotum toegewezen dat overeenkomt met de betaling die zij binnen de in de eerste alinea bedoelde termijn hebben verricht.
Tot en met 31 december 2027 herverdeelt de Commissie de quota waarvoor binnen de gestelde termijn geen betaling is verricht kosteloos onder uitsluitend die producenten en importeurs die het totale verschuldigde bedrag voor hun berekende maximale quotumtoewijzing zoals bedoeld in de eerste alinea hebben betaald, en die een verklaring zoals bedoeld in lid 3 hebben ingediend. Die herverdeling gebeurt op basis van het aandeel dat elke producent of importeur heeft in de som van alle berekende maximumquota die aan producenten en importeurs zijn aangeboden en volledig door hen zijn betaald. Vanaf 1 januari 2028 wordt het quotum waarvoor binnen de gestelde termijn geen betaling is verricht, afgeschaft.
De Commissie is gemachtigd de in bijlage VII vermelde maximumhoeveelheid niet volledig toe te wijzen of extra quota toe te wijzen als noodmaatregel voor uitvoeringsproblemen tijdens de toewijzingsperiode.
6.
De Commissie is bevoegd om overeenkomstig artikel 32 gedelegeerde handelingen vast te stellen tot wijziging van lid 5 van dit artikel met betrekking tot de voor de toewijzing van quota verschuldigde bedragen en het mechanisme voor de toewijzing van resterende quota, ter compensatie van de inflatie.
7.
```

### eu-f-gas-regulation-2024-573 p-56118404186f6e72f43aa26b (context by lk-76d1a2c9-e16a-4db8-9ac3-d0a3b7c10003)

```text
Artikel 13
Regulering van het gebruik
1.
Het gebruik van SF6 bij het spuitgieten van magnesium en bij de recycling van spuit-gietlegeringen van magnesium is verboden.
2.
Het gebruik van SF6 voor het vullen van autobanden is verboden.
3.
Het gebruik van gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer voor het onderhoud of de service van koelingapparatuur met een hoeveelheid koelmiddelvulling van 40 ton CO2-equivalent of meer is verboden. Het gebruik van gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer voor het onderhoud of de service van koelingapparatuur is met ingang van 1 januari 2025 verboden.
De in de eerste alinea bedoelde verboden gelden niet voor militaire apparatuur of apparatuur die bedoeld is voor toepassingen die ontworpen zijn om producten te koelen tot temperaturen onder - 50 °C.
Tot 1 januari 2030 zijn de in de eerste alinea bedoelde verboden niet van toepassing op de volgende categorieën gefluoreerde broeikasgassen:
a)
in bijlage I vermelde geregenereerde gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer die worden gebruikt voor het onderhoud of de service van bestaande koelingapparatuur, mits houders van die gassen overeenkomstig artikel 12, lid 7, zijn geëtiketteerd;
b)
in bijlage I vermelde gerecyclede gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer die worden gebruikt voor het onderhoud of de service van koelingapparatuur, mits zij uit dergelijke apparatuur zijn teruggewonnen; dergelijke gerecyclede gassen mogen alleen worden gebruikt door de onderneming die de terugwinning ervan heeft uitgevoerd in het kader van het onderhoud of de service, of door de onderneming waarvoor de terugwinning is uitgevoerd in het kader van het onderhoud of de service.
De in de eerste alinea bedoelde verboden zijn niet van toepassing op koelingapparatuur waarvoor een vrijstelling is toegekend overeenkomstig artikel 11, lid 5.
4.
Het gebruik van in bijlage I vermelde gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer voor het onderhoud of de service van klimaatregelingsapparatuur en warmtepompen is met ingang van 1 januari 2026 verboden.
Tot 1 januari 2032 is het in de eerste alinea bedoelde verbod niet van toepassing op de volgende categorieën gefluoreerde broeikasgassen:
a)
in bijlage I vermelde geregenereerde gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer die worden gebruikt voor het onderhoud of de service van bestaande klimaatregelingsapparatuur en warmtepompen, mits de houders die die gassen bevatten overeenkomstig artikel 12, lid 7, zijn geëtiketteerd;
```

### eu-f-gas-regulation-2024-573 p-d69e94f822684243af53b00b (context by lk-7d3a9c21-e4b7-4a2d-9f31-c1b8d7a20006)

```text
Artikel 22
In- en uitvoer
1.
►C2 Voor de in- en uitvoer van gefluoreerde broeikasgassen en van producten en apparatuur die gefluoreerde broeikasgassen bevatten, is op grond van artikel 20, leden 4 en 5, de overlegging van een door de Commissie afgegeven geldige vergunning aan de douaneautoriteiten vereist, behalve in het geval van tijdelijke opslag. ◄
Dit lid is niet van toepassing op producten en apparatuur die persoonlijke bezittingen zijn.
2.
In de Unie ingevoerde gefluoreerde broeikasgassen worden beschouwd als nieuw geproduceerde gassen.
3.
Vanaf 12 maart 2025 is de uitvoer verboden van de in bijlage IV bedoelde schuimen, technische aerosolen, stationaire koeling- en klimaatregelingsapparatuur en stationaire warmtepompen die gefluoreerde broeikasgassen met een GWP van 1 000 of meer bevatten of nodig hebben voor hun werking.
Het in de eerste alinea vermelde verbod geldt niet voor militaire apparatuur of producten en apparatuur die overeenkomstig bijlage IV in de Unie in de handel kunnen worden gebracht.
4.
In afwijking van lid 3 kan de Commissie bij wijze van uitzondering op grond van een onderbouwd verzoek van de bevoegde autoriteit van de betrokken lidstaat en rekening houdend met de doelstellingen van deze verordening, door middel van uitvoeringshandelingen de uitvoer van de in lid 3 bedoelde producten en apparatuur toestaan, indien wordt aangetoond dat het uitvoerverbod, gezien de economische waarde en de verwachte resterende levensduur van de goederen in kwestie, zou neerkomen op een buitensporige last voor de exporteur. Dergelijke uitvoer is alleen toegestaan mits de uitvoer overeenkomstig het nationale recht van het land van bestemming gebeurt.
Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
5.
Ondernemingen met een vestiging binnen de Unie nemen alle nodige maatregelen om ervoor te zorgen dat de uitvoer van koeling- en klimaatregelingsapparatuur en warmtepompen niet in strijd is met de invoerbeperkingen die de invoerende staat uit hoofde van het protocol heeft meegedeeld.
```

### eu-f-gas-regulation-2024-573 p-0296d85f93483ea16f598fb3 (cited by lk-7d3a9c21-e4b7-4a2d-9f31-c1b8d7a20006)

```text
Artikel 23
Handelscontroles
1.
Douaneautoriteiten en markttoezichtautoriteiten handhaven de verbodsbepalingen en andere in deze verordening uiteengezette in- en uitvoerbeperkingen.
2.
Met het oog op het in het vrije verkeer brengen is de importeur die in de douaneaangifte is vermeld, de onderneming die houder is van het quotum of de toestemming om het quotum te gebruiken als vereist uit hoofde van deze verordening, en die op grond van artikel 20 in het F-gasportaal is geregistreerd.
Ten behoeve van andere invoer dan het in het vrije verkeer brengen wordt de onderneming die op grond van artikel 20 in het F-gasportaal is geregistreerd, aangemerkt als de in de douaneaangifte vermelde aangever die houder is van de vergunning voor een andere bijzondere regeling dan een doorvoerregeling, tenzij er een overdracht van rechten en verplichtingen op grond van artikel 218 van Verordening (EU) nr. 952/2013 plaatsvindt om een andere persoon als aangever toe te staan. ►C3 In het geval van een doorvoerregeling is de onderneming die op grond van artikel 20 in het F-gasportaal is geregistreerd, de houder van de regeling. ◄
Ten behoeve van de uitvoer wordt de onderneming die op grond van artikel 20 in het F-gasportaal is geregistreerd, aangemerkt als de exporteur zoals vermeld in de douaneaangifte.
3.
Bij invoer van gefluoreerde broeikasgassen en van producten en apparatuur die dergelijke gassen bevatten of nodig hebben voor hun werking, verstrekt de in de douaneaangifte of in de aangifte voor tijdelijke opslag vermelde importeur of, indien die niet beschikbaar is, de in de douaneaangifte vermelde aangever, en in geval van uitvoer de in de douaneaangifte vermelde exporteur, aan de douaneautoriteiten de volgende informatie in de douaneaangifte, indien relevant:
a)
het identificatienummer in het F-gasportaal;
b)
het registratie- en identificatienummer van de marktdeelnemer (exploitant) (EORI-nummer);
c)
de nettomassa van gassen in bulk en van gassen die in producten en apparatuur, en in onderdelen daarvan, voorkomen;
d)
de goederencode waaronder de goederen zijn ingedeeld;
e)
de tonnen CO2-equivalent van gassen in bulk en van gassen die in producten of apparatuur, en in onderdelen daarvan, voorkomen.
```

### eu-f-gas-regulation-2024-573 p-b108ad28af82be5833c0044f (context by lk-7d3a9c21-e4b7-4a2d-9f31-c1b8d7a20006)

```text
4.
De douaneautoriteiten gaan in het bijzonder na of voor goederen die in het vrije verkeer worden gebracht, de in de douaneaangifte vermelde importeur over quota beschikt of over vergunningen om quota te gebruiken zoals vereist uit hoofde van deze verordening, voordat de goederen in het vrije verkeer worden gebracht. De douaneautoriteiten zien erop toe dat in gevallen van invoer de in de douaneaangifte vermelde importeur of, indien die niet beschikbaar is, de aangever, en in gevallen van uitvoer de in de douaneaangifte vermelde exporteur, op grond van artikel 20 in het F-gasportaal is geregistreerd.
5.
Indien relevant delen de douaneautoriteiten informatie over de inklaring van de goederen in het F-gasportaal via de EU-éénloketomgeving voor de douane.
6.
Importeurs van de in bijlage I en deel 1 van bijlage II vermelde gefluoreerde broeikasgassen in navulbare houders verstrekken op het moment dat de douaneaangifte voor het in het vrije verkeer brengen wordt ingediend een conformiteitsverklaring zoals bedoeld in artikel 11, lid 4, aan de douaneautoriteiten, inclusief bewijsstukken waaruit blijkt welke regelingen gelden voor het terugzenden van de houder voor navulling.
7.
Importeurs van gefluoreerde broeikasgassen verstrekken op het moment dat de douaneaangifte voor het in het vrije verkeer brengen wordt ingediend de in artikel 4, lid 6, bedoelde bewijsstukken aan de douaneautoriteiten.
8.
De conformiteitsverklaring en de in artikel 19, lid 2, bedoelde documentatie worden ter beschikking gesteld van de douaneautoriteiten op het moment waarop de douaneaangifte in verband met de vrijgave voor vrij verkeer wordt gedaan.
9.
De douaneautoriteiten gaan na of de in deze verordening uiteengezette regels inzake invoer en uitvoer zijn nageleefd, wanneer ze de controles op basis van een risicoanalyse verrichten binnen het douanerisicobeheersysteem en overeenkomstig artikel 46 van Verordening (EU) nr. 952/2013. In die risicoanalyse wordt in het bijzonder rekening gehouden met beschikbare informatie over de waarschijnlijkheid van illegale handel in gefluoreerde broeikasgassen, en de nalevingsgeschiedenis van de betrokken onderneming.
10.
Op basis van een risicoanalyse gaat de douaneautoriteit bij fysieke douanecontroles van de onder deze verordening vallende stoffen, producten en apparatuur voor wat de ingevoerde en uitgevoerde goederen betreft met name na:
a)
of de bij de douane aangeboden goederen overeenkomen met de beschrijving in de vergunning en in de douaneaangifte;
b)
of het aangeboden product of de aangeboden apparatuur niet onder de in artikel 11, leden 1 en 3, bedoelde verboden valt;
c)
of de goederen naar behoren zijn geëtiketteerd overeenkomstig artikel 12 voordat zij in het vrije verkeer worden gebracht.
```

