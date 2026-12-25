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
  "seconds": 14.0,
  "detail": "run by the remote factory executor at d0d5e2a87802b69755eb02bd6c0845058484a6da"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.9,
  "detail": "run by the remote factory executor at d0d5e2a87802b69755eb02bd6c0845058484a6da"
 }
]
```

## lk-08c1c0af-04d6-4e08-a0c6-4671cedf3a8a

- inputSha256: `0e28fffb9911ac34016960e85688731ed45903b8247068c59f084f94976c74a5`
- dependencyDigests: `{"lk-d178f918-fccf-41f8-b810-e4eb10b6af38": "c66961aa4c59daf6585849b312cb4c200ce7186d28b83c52201c12c843dfe89c"}`
- passages: flemish-vlarebo-2007/p-7c728a530bf1d49eef8e78a9 (context), flemish-vlarebo-2007/p-045fe57661a60ca50b4c3485 (cited), flemish-vlarebo-2007/p-e41b3aeca2665c86f0063618 (context), flemish-vlarebo-2007/p-8fb52cadf9f17ec4a723efb9 (context), flemish-vlarebo-2007/p-81d62e577ed243d5f0959153 (cited), flemish-vlarebo-2007/p-a65c9fa6445f9a26a5102a5f (context), flemish-vlarebo-2007/p-d3cd5f72d03d7763127461e4 (context), flemish-vlarebo-2007/p-1dcc6a7498e57c4cd9aaf0db (cited), flemish-vlarebo-2007/p-25f01f101b82cc522e5f68f3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-08c1c0af-04d6-4e08-a0c6-4671cedf3a8a","kind":"financial","title":"VLAREBO art. 135, third paragraph: a soil remediation organisation may apply for a start subsidy in the year in which it applies for recognition","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-045fe57661a60ca50b4c3485","versionId":"1553779","versionStart":"2026-12-06","quote":"De bodemsaneringsorganisatie kan in het jaar dat ze haar erkenning aanvraagt een aanvraag tot startsubsidiëring van haar werking in dat jaar indienen. In afwijking van artikel 134, eerste lid, kan het bedrag van die subsidie hoger zijn dan de bijdragen die de bodemsaneringsorganisatie ontvangt in het jaar dat ze erkend wordt. Het verschil tussen die subsidie en de bijdragen ontvangen in dat jaar, wordt in mindering gebracht van de subsidie in de daaropvolgende drie jaren."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-81d62e577ed243d5f0959153","versionId":"1335854","versionStart":"2018-04-15","quote":"De subsidie, vermeld in artikel 98 van het Bodemdecreet, is maximaal gelijk aan de som van alle bijdragen die de bodemsaneringsorganisatie ontvangen heeft in het kader van de overeenkomsten die gesloten zijn ter uitvoering van artikel 97 van het Bodemdecreet, met behoud van de toepassing van de bepalingen van het tweede lid."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-1dcc6a7498e57c4cd9aaf0db","versionId":"1520656","versionStart":"2025-01-23","quote":"Een aanvraag tot subsidiëring als vermeld in artikel 135, derde lid, kan ten vroegste ingediend worden samen met de erkenningsaanvraag, vermeld in artikel 127, § 1."}],"actor":{"text":"A soil remediation organisation in the year in which it applies for recognition.","evidenceIds":["e1"]},"action":{"text":"May apply for a start subsidy for its operation in that year.","evidenceIds":["e1"]},"conditions":[{"text":"The application concerns the year in which the organisation applies for recognition.","evidenceIds":["e1"]}],"exceptions":[{"text":"By way of derogation from art. 134, first paragraph, the start subsidy may be higher than the contributions that the organisation receives in the year in which it is recognised. Normally the subsidy is at most the sum of the contributions received.","evidenceIds":["e1","e2"]}],"timing":[{"text":"The application can be filed at the earliest together with the application for recognition under art. 127, § 1 (art. 139, second paragraph).","evidenceIds":["e3"]},{"text":"The difference between the start subsidy and the contributions received in that year is deducted from the subsidy in the next three years.","evidenceIds":["e1"]}],"limitations":["The rule binds only a soil remediation organisation. It puts no duty on a contractor and does not say that a subsidy will be granted.","The paragraph sets no digital form for this application. The digital filing in the first and second paragraphs concerns the programme proposal and the yearly application.","The same paragraph already stands in the archived Codex version of art. 135 from 23 January 2025. The decree of 6 December 2024 that art. 23 of the decree of 16 October 2026 names is not archived, so when this paragraph began to apply is UNKNOWN.","Split on 25 December 2026 from lk-bf1690e5-ed27-46b3-95f9-a8c24bd0545b; this record states only the start subsidy in the year of the recognition application (art. 135, third paragraph).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-bf1690e5-ed27-46b3-95f9-a8c24bd0545b","evidenceIds":["e1"],"note":"Atomic successor: the start subsidy in the year of the recognition application (art. 135, third paragraph)."},{"type":"EXCEPTION_TO","target":"lk-d178f918-fccf-41f8-b810-e4eb10b6af38","evidenceIds":["e1"],"note":"Derogates from the maximum in art. 134, first paragraph."}],"legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"The decree of 6 December 2024 that changed art. 135 is not archived. The archived Codex version with this paragraph starts on 23 January 2025, but that is publisher data."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-44e99c83-71a3-452f-903a-84881e7ec05d

- inputSha256: `8a7343a2ac65f8a55abbcdc2ace1a18ce4f9d890b97853b021f40c9c67969e4a`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-7c728a530bf1d49eef8e78a9 (context), flemish-vlarebo-2007/p-045fe57661a60ca50b4c3485 (cited), flemish-vlarebo-2007/p-e41b3aeca2665c86f0063618 (context), flemish-soil-decree-2006/p-39b0036224c24fe3e46cd17d (context), flemish-soil-decree-2006/p-430f97f28b94b954065538c2 (cited), flemish-soil-decree-2006/p-47508d24e8eae53c94900b3f (context), flemish-vlarebo-2007/p-f1a67f4fc60d69e5aa39048f (context), flemish-vlarebo-2007/p-e63850c47b43d5e85b149356 (cited), flemish-vlarebo-2007/p-6c664e4d6bd3869ccb6516d1 (context), flemish-environment-technical-amending-decree-2026-10-16/p-1612002cee4a8046ecec32ac (context), flemish-environment-technical-amending-decree-2026-10-16/p-d4f8dde7c5de25cdcafcbd45 (cited), flemish-environment-technical-amending-decree-2026-10-16/p-6a67a54a2c473fb32af34b37 (context), flemish-environment-technical-amending-decree-2026-10-16/p-f7256827d9c91e8361726c4c (context), flemish-environment-technical-amending-decree-2026-10-16/p-1c39761fa44d1b10bf4d56bf (cited), flemish-environment-technical-amending-decree-2026-10-16/p-3de8c3d018b2c75f37b60e31 (context), special-act-institutional-reform-1980-08-08/p-cc6ee01ba2629ecd67edd4db (context), special-act-institutional-reform-1980-08-08/p-1fa46494327cc1183e91413e (cited), special-act-institutional-reform-1980-08-08/p-c2f8bcc6679ec37218cf662c (context), flemish-environment-technical-amending-decree-2026-10-16/p-308622a0dc891839c691e0a7 (context), flemish-environment-technical-amending-decree-2026-10-16/p-450400ae5c06d5e58fef07d4 (cited), flemish-environment-technical-amending-decree-2026-10-16/p-c1ecddcbc5cb8c30c05a264d (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-44e99c83-71a3-452f-903a-84881e7ec05d","kind":"obligation","title":"VLAREBO art. 135, first paragraph (from 6 December 2026): a recognised soil remediation organisation that wants the subsidy must send the minister a programme proposal digitally at least every five years","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-045fe57661a60ca50b4c3485","versionId":"1553779","versionStart":"2026-12-06","quote":"Een erkende bodemsaneringsorganisatie die van de mogelijkheid, vermeld in artikel 98 van het Bodemdecreet, wil gebruikmaken, moet daartoe minstens vijfjaarlijks een voorstel van subsidiëringsprogramma op digitale wijze bezorgen aan de minister volgens de voorwaarden, vermeld in artikel 136 en 137."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-430f97f28b94b954065538c2","versionId":"1329966","versionStart":"2018-02-12","quote":"De Vlaamse Regering kan subsidies toekennen aan een erkende bodemsaneringsorganisatie voor de gedeeltelijke financiering van de taken en de werkingskosten noodzakelijk om die taken uit te voeren inzake historische bodemverontreiniging die is veroorzaakt door de activiteit waarvoor een erkende bodemsaneringsorganisatie is opgericht."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-e63850c47b43d5e85b149356","versionId":"1106193","versionStart":"2008-06-01","quote":"Het eerste voorstel van subsidiëringsprogramma, vermeld in artikel 135, eerste lid, kan op zijn vroegst ingediend worden met de erkenningsaanvraag, vermeld in artikel 127."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-e63850c47b43d5e85b149356","versionId":"1106193","versionStart":"2008-06-01","quote":"De volgende voorstellen van subsidiëringsprogramma moeten uiterlijk ingediend worden op 28 februari van het vierde subsidiejaar van het lopende subsidiëringsprogramma."},{"id":"e5","sourceId":"flemish-environment-technical-amending-decree-2026-10-16","passageId":"p-d4f8dde7c5de25cdcafcbd45","quote":"Art. 23. In artikel 135 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 16 maart 2018 en 6 december 2024, worden de volgende wijzigingen aangebracht:"},{"id":"e6","sourceId":"flemish-environment-technical-amending-decree-2026-10-16","passageId":"p-1c39761fa44d1b10bf4d56bf","quote":"Beeld van het Belgisch Staatsblad (pdf) van 26 november 2026"},{"id":"e7","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-1fa46494327cc1183e91413e","quote":"De besluiten worden verbindend vanaf de tiende dag na die van hun bekendmaking, tenzij zij een andere termijn bepalen."},{"id":"e8","sourceId":"flemish-environment-technical-amending-decree-2026-10-16","passageId":"p-450400ae5c06d5e58fef07d4","quote":"Art. 68. Artikel 5 en 9 van het decreet van 17 mei 2024 tot wijziging van diverse bepalingen van het Bodemdecreet van 27 oktober 2006 treden in werking op de datum van de inwerkingtreding van artikel 22 van dit besluit."},{"id":"e9","sourceId":"flemish-environment-technical-amending-decree-2026-10-16","passageId":"p-c1ecddcbc5cb8c30c05a264d","quote":"Art. 69. Artikel 37 heeft uitwerking met ingang van 1 januari 2026."}],"actor":{"text":"A recognised soil remediation organisation that wants to use the subsidy of art. 98 of the Soil Decree.","evidenceIds":["e1","e2"]},"action":{"text":"Must send a proposal for a subsidy programme to the minister digitally.","evidenceIds":["e1"]},"conditions":[{"text":"The proposal follows the conditions of arts. 136 and 137.","evidenceIds":["e1"]}],"timing":[{"text":"At least every five years.","evidenceIds":["e1"]},{"text":"The first proposal can be filed at the earliest together with the application for recognition under art. 127. Later proposals must be filed by 28 February of the fourth subsidy year of the current programme (art. 136).","evidenceIds":["e3","e4"]}],"limitations":["The rule binds only a soil remediation organisation. It puts no duty on a contractor and does not say that a subsidy will be granted.","What the proposal must contain (art. 136) and how the minister and the Flemish Government handle it (art. 137) are not stated here. The deadline for later proposals also has its own record, lk-442e2fa4-dccb-4440-ac27-6629fd89429c.","Split on 25 December 2026 from lk-bf1690e5-ed27-46b3-95f9-a8c24bd0545b; this record states only the five-yearly subsidy programme proposal (art. 135, first paragraph).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-06","evidenceIds":["e1","e5","e6","e7","e8","e9"],"note":"The decree of 16 October 2026 changed this paragraph (art. 23). It was published in the Belgian Official Gazette of 26 November 2026 and sets no other date for art. 23: arts. 68 and 69 concern other articles. It therefore binds from the tenth day after publication (special act of 8 August 1980, art. 84, 2°), which is 6 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-bf1690e5-ed27-46b3-95f9-a8c24bd0545b","evidenceIds":["e1"],"note":"Atomic successor: the five-yearly subsidy programme proposal (art. 135, first paragraph)."}]}
```

## lk-5dbaaf82-c3f0-4406-ac75-39a2e2ccf0d3

- inputSha256: `db296f2f337621bb0fe97b328bfbed944c1fd9d6ed0bf5383a7e25316ac53eaa`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-be4ac5a4ce957d8c4afbff6b (context), flemish-vlarebo-2007/p-0375420be48b0da3a0b4acb5 (cited), flemish-vlarebo-2007/p-84f8ee8d30090de187bffe15 (cited), flemish-soil-decree-2006/p-9990d1216cfe7c9ca6843a5e (context), flemish-soil-decree-2006/p-472561104d8a5a07286a7248 (cited), flemish-soil-decree-2006/p-63dc0ce364a12a6f8eeced11 (context), flemish-vlarebo-2007/p-101096c59b3923db0f05d1e8 (context), flemish-vlarebo-2007/p-dd6ce39a0164560391ab8aec (cited), flemish-vlarebo-2007/p-5e6d1afb7e6c8f8208a9d69b (context), flemish-vlarebo-2007/p-275a7ab8bc2dc879000dafe7 (context), flemish-vlarebo-2007/p-b2fec9a6ae9ef50980dfefdd (cited), flemish-vlarebo-2007/p-274654b9aaab19d3017fdebb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5dbaaf82-c3f0-4406-ac75-39a2e2ccf0d3","kind":"obligation","title":"VLAREBO art. 156: OVAM must impose supplementary investigation if it finds that a waterbed investigation does not meet art. 125 of the Soil Decree, and sets the term for it","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-0375420be48b0da3a0b4acb5","versionId":"1106213","versionStart":"2008-06-01","quote":"Als de OVAM van oordeel is dat het waterbodemonderzoek niet conform de vereisten van artikel 125 van het Bodemdecreet werd uitgevoerd, legt ze aanvullende onderzoeksverrichtingen op."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-0375420be48b0da3a0b4acb5","versionId":"1106213","versionStart":"2008-06-01","quote":"De OVAM bepaalt de termijn waarbinnen de aanvullende onderzoeksverrichtingen moeten worden uitgevoerd en het verslag ervan bij de OVAM moet worden ingediend."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-472561104d8a5a07286a7248","versionId":"1083105","versionStart":"2008-06-01","quote":"Binnen een termijn van negentig dagen na ontvangst van het verslag van het waterbodemonderzoek spreekt de OVAM zich uit over de conformiteit van het onderzoek met de bepalingen van deze afdeling, en levert ze een conformiteitsattest af of legt ze aanvullende onderzoeksverrichtingen op."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-dd6ce39a0164560391ab8aec","versionId":"1106211","versionStart":"2008-06-01","quote":"Overeenkomstig artikel 126 van het Bodemdecreet spreekt de OVAM zich binnen een termijn van negentig dagen na ontvangst van het verslag van het waterbodemonderzoek uit over de conformiteit van het waterbodemonderzoek met de bepalingen van artikel 125 van het Bodemdecreet."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-84f8ee8d30090de187bffe15","versionId":"1106214","versionStart":"2008-06-01","quote":"De OVAM stelt de opdrachtgever van het waterbodemonderzoek in kennis van de beslissingen, vermeld in artikelen 155 en 156."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b2fec9a6ae9ef50980dfefdd","versionId":"1106293","versionStart":"2008-06-01","quote":"Het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming, met uitzondering van artikel 176, § 2, en dit besluit treden in werking op 1 juni 2008."}],"actor":{"text":"OVAM, the Flemish public waste agency.","evidenceIds":["e1","e2"]},"action":{"text":"Must impose supplementary investigation, and sets the term within which the work must be done and the report must reach OVAM.","evidenceIds":["e1","e2"]},"conditions":[{"text":"OVAM finds that the waterbed investigation was not carried out in line with art. 125 of the Soil Decree.","evidenceIds":["e1"]}],"timing":[{"text":"OVAM decides within ninety days of receiving the report of the waterbed investigation whether it conforms. It then issues a certificate of conformity or imposes supplementary investigation (Soil Decree, art. 126; VLAREBO, art. 154).","evidenceIds":["e3","e4"]},{"text":"The term for the supplementary investigation is not fixed in the text; OVAM sets it.","evidenceIds":["e2"]},{"text":"OVAM tells the client of the waterbed investigation about the decision (art. 157). The text sets no term for this.","evidenceIds":["e5"]}],"limitations":["The rule binds OVAM. Who must have a waterbed investigation carried out follows from the Soil Decree and is not stated here.","Interested parties can appeal to the Flemish Government against a decision of OVAM under art. 126 of the Soil Decree (art. 128). Those rules are not stated here.","What happens if the work is not done, or not done well enough, is a separate record on the power of the minister.","Split on 25 December 2026 from lk-cc3354e1-195f-4160-a50d-8cbcbf9072e3; this record states only the duty of OVAM to impose supplementary investigation (art. 156, first and second sentences).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-06-01","evidenceIds":["e1","e6"],"note":"VLAREBO entered into force on 1 June 2008 (art. 236). The archived Codex shows no later version of art. 156."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-cc3354e1-195f-4160-a50d-8cbcbf9072e3","evidenceIds":["e1"],"note":"Atomic successor: the duty of OVAM to impose supplementary investigation (art. 156, first and second sentences)."}]}
```

## lk-6c8ffa71-fde0-4f87-bd18-ef25d14e18bc

- inputSha256: `cc491889285c75ebe298073385e11bba184b03224bb0b5ea548709f03a088062`
- dependencyDigests: `{"lk-5dbaaf82-c3f0-4406-ac75-39a2e2ccf0d3": "db296f2f337621bb0fe97b328bfbed944c1fd9d6ed0bf5383a7e25316ac53eaa"}`
- passages: flemish-vlarebo-2007/p-be4ac5a4ce957d8c4afbff6b (context), flemish-vlarebo-2007/p-0375420be48b0da3a0b4acb5 (cited), flemish-vlarebo-2007/p-84f8ee8d30090de187bffe15 (context), flemish-vlarebo-2007/p-275a7ab8bc2dc879000dafe7 (context), flemish-vlarebo-2007/p-b2fec9a6ae9ef50980dfefdd (cited), flemish-vlarebo-2007/p-274654b9aaab19d3017fdebb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6c8ffa71-fde0-4f87-bd18-ef25d14e18bc","kind":"reference","title":"VLAREBO art. 156: if supplementary waterbed investigation was not done, or not done sufficiently, the minister may order OVAM to carry it out ex officio","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-0375420be48b0da3a0b4acb5","versionId":"1106213","versionStart":"2008-06-01","quote":"Als de aanvullende onderzoeksverrichtingen niet of in onvoldoende mate werden uitgevoerd, kan de minister de OVAM gelasten ambtshalve de nodige aanvullende onderzoeksverrichtingen uit te voeren."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-0375420be48b0da3a0b4acb5","versionId":"1106213","versionStart":"2008-06-01","quote":"Als de OVAM van oordeel is dat het waterbodemonderzoek niet conform de vereisten van artikel 125 van het Bodemdecreet werd uitgevoerd, legt ze aanvullende onderzoeksverrichtingen op."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-b2fec9a6ae9ef50980dfefdd","versionId":"1106293","versionStart":"2008-06-01","quote":"Het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming, met uitzondering van artikel 176, § 2, en dit besluit treden in werking op 1 juni 2008."}],"actor":{"text":"The minister.","evidenceIds":["e1"]},"action":{"text":"May order OVAM to carry out the necessary supplementary investigation ex officio.","evidenceIds":["e1"]},"conditions":[{"text":"The supplementary investigation that OVAM imposed was not carried out, or not sufficiently.","evidenceIds":["e2","e1"]}],"limitations":["This is a power, not a duty. The text sets no term for it.","The sentence does not say who bears the cost of the work. Whether another provision settles this was not checked.","Split on 25 December 2026 from lk-cc3354e1-195f-4160-a50d-8cbcbf9072e3; this record states only the power of the minister to have OVAM do the work ex officio (art. 156, third sentence).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-06-01","evidenceIds":["e1","e3"],"note":"VLAREBO entered into force on 1 June 2008 (art. 236). The archived Codex shows no later version of art. 156."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-cc3354e1-195f-4160-a50d-8cbcbf9072e3","evidenceIds":["e1"],"note":"Atomic successor: the power of the minister to have OVAM do the work ex officio (art. 156, third sentence)."},{"type":"DEPENDS_ON","target":"lk-5dbaaf82-c3f0-4406-ac75-39a2e2ccf0d3","evidenceIds":["e1"],"note":"The power presupposes supplementary investigation imposed by OVAM."}]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000111

- inputSha256: `bd878b5c4979d362ac5f7cdd50ac01c27422fb491be572026f8d0e7ac864f1d2`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-a693cadb98dce66e578bebec (context), flemish-vlarebo-2007/p-b980c61055345a82d1d2f1a3 (cited), flemish-vlarebo-2007/p-53228315dbd0623d232b9063 (context), flemish-vlarebo-2007/p-2bce739d5710eaf5a8053cb7 (context), flemish-vlarebo-2007/p-a039d9ba1058e8421fee64fa (cited), flemish-vlarebo-2007/p-f7173ed1d6489edd21ff4997 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), flemish-vlarebo-2007/p-670f7b4066f693413d7e9a50 (context), flemish-vlarebo-2007/p-30d19601cf2c99135f1bf068 (cited), flemish-vlarebo-2007/p-5c3e48a5bca3b385c4cebe29 (context), flemish-vlarebo-2007/p-3cd2049d10a34e66593de49b (context), flemish-vlarebo-2007/p-7c728a530bf1d49eef8e78a9 (cited), flemish-vlarebo-2007/p-045fe57661a60ca50b4c3485 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000111","kind":"threshold","title":"VLAREBO Annex I, rubric 20.3.2 a): industrial activities using asbestos, begun before 1 June 2015, are soil investigation category A up to and including 200 kW and category B above 200 kW","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-b980c61055345a82d1d2f1a3","versionId":"1540441","versionStart":"2016-02-01","quote":"20.3.2. Inrichtingen voor productie en omzetting van asbestproducten (zie ook rubriek 30.6)\na) industriële activiteiten waarbij asbest wordt gebruikt, met een geïnstalleerde totale drijfkracht van:\n1° tot en met 200 kW A\n2° meer dan 200 kW B"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-a039d9ba1058e8421fee64fa","versionId":"1356683","versionStart":"2019-04-01","quote":"20.3.2.\nInrichtingen voor productie en omzetting van asbestproducten (zie ook rubriek 30.6)\na)\nindustriële activiteiten waarbij asbest wordt gebruikt, met een geïnstalleerde totale drijfkracht van:\n1°\ntot en met 200 kW\nA\n2°\nmeer dan 200 kW\nB"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"De volgende inrichtingen worden voor de toepassing van het Bodemdecreet en dit besluit niet beschouwd als risico-inrichtingen :\n1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;\n2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;\n3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;\n4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;\n5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-30d19601cf2c99135f1bf068","versionId":"1310285","versionStart":"2017-02-23","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter B zijn aangeduid, en de exploitanten van de risico-inrichtingen die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter B zijn aangeduid, evenals met de letter B* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :\n1° een eerste maal :\na) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2011;\nb) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2015;\nc) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen zes jaar na de aanvang van de exploitatie;\nd) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen tien jaar na de aanvang van de exploitatie;\n2° vervolgens periodiek om de tien jaar."},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-7c728a530bf1d49eef8e78a9","versionId":"1553778","versionStart":"2026-12-06","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :\n1° een eerste maal :\na) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;\nb) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;\nc) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;\nd) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;\n2° vervolgens periodiek om de twintig jaar."}],"actor":{"text":"The operator of a risk installation for industrial activities in which asbestos is used (Annex I, rubric 20.3.2, point a).","evidenceIds":["e1","e2","e11","e12"]},"action":{"text":"Must have an exploratory soil investigation carried out at its own cost, first at the time set by its category and then periodically: every twenty years in category A and every ten years in category B. An exploratory soil investigation is also required at transfer, closure and bankruptcy.","evidenceIds":["e1","e2","e7","e8","e11","e12"]},"conditions":[{"text":"Operation of the installation began before 1 June 2015. Only then does the list in Annex I apply (art. 21, first paragraph, 1°).","evidenceIds":["e3","e6"]},{"text":"If operation began after 31 May 2015, column 8 of the classification list of art. 5.2.1, § 1, of the decree of 5 April 1995 applies instead (art. 21, first paragraph, 2°). This record says nothing about those installations.","evidenceIds":["e4"]},{"text":"The rubric number is only indicative; a later change of the VLAREM I list does not affect the duties (Annex I, footnote 1).","evidenceIds":["e9"]}],"exceptions":[{"text":"These are not risk installations (art. 21, second paragraph): installations closed before 11 February 1946; temporary installations and activities; mobile or movable installations and activities; the use of waste for a functional hardened surface on top of existing soil, if the waste is clearly distinguishable from the soil; and installations for soil remediation works whose certificate of conformity counts as a notification or environmental permit.","evidenceIds":["e5"]},{"text":"The explanations, remarks and exceptions of the matching rubric in the VLAREM I list of 31 May 2015 also apply (Annex I, footnote 4). That list is not archived, so their content is UNKNOWN.","evidenceIds":["e10"]}],"timing":[{"text":"Category A: at transfer, closure and bankruptcy, and every twenty years. First investigation (art. 62): before 31 December 2013 if operation began before 29 October 1995; before 31 December 2017 if it began between that date and the entry into force of VLAREBO; if it began later, within twelve years of the start, or within twenty years if the land had an exploratory soil investigation in the ten years before the start.","evidenceIds":["e7","e12"]},{"text":"Category B: at transfer, closure and bankruptcy, and every ten years. First investigation (art. 61): before 31 December 2011 if operation began before 29 October 1995; before 31 December 2015 if it began between that date and the entry into force of VLAREBO; if it began later, within six years of the start, or within ten years if the land had an exploratory soil investigation in the ten years before the start.","evidenceIds":["e8","e11"]}],"quantities":[{"text":"Total installed motive power up to and including 200 kW: category A. More than 200 kW: category B.","evidenceIds":["e1","e2"]}],"limitations":["The rubric number follows the VLAREM I list of 31 May 2015 and is only indicative (Annex I, footnote 1). The category still counts for installations whose operation began before 1 June 2015.","The letters are soil investigation categories. They are not permit classes and do not mean that an activity with asbestos is allowed.","Rubric 30.6 (mechanical working of objects that contain asbestos) and point e) of rubric 20.3.2 (treatment and processing of asbestos) are separate rows and are not stated here.","The rules for a transfer of risk land and the definitions of temporary and mobile installations in the decree of 5 April 1995 are not restated here.","The official publications of the acts behind the Codex versions are not archived.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines.","Change on 25 December 2026: The record now states the start condition and exclusions of art. 21, the meaning of categories A and B, the investigation schedule and the operator as the person bound."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-06","evidenceIds":["e12"],"note":"Start of the archived Codex Vlaanderen version of art. 62, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000112

- inputSha256: `c090532c4bb7a5e2a034e7f8f398c3a05e93c4ee9314b526442f31b825d96f76`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-a693cadb98dce66e578bebec (context), flemish-vlarebo-2007/p-b980c61055345a82d1d2f1a3 (cited), flemish-vlarebo-2007/p-53228315dbd0623d232b9063 (context), flemish-vlarebo-2007/p-2bce739d5710eaf5a8053cb7 (context), flemish-vlarebo-2007/p-a039d9ba1058e8421fee64fa (cited), flemish-vlarebo-2007/p-f7173ed1d6489edd21ff4997 (cited), flemish-vlarebo-2007/p-e78024e88973c006c6f50e9b (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), flemish-vlarebo-2007/p-670f7b4066f693413d7e9a50 (context), flemish-vlarebo-2007/p-30d19601cf2c99135f1bf068 (cited), flemish-vlarebo-2007/p-5c3e48a5bca3b385c4cebe29 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000112","kind":"reference","title":"VLAREBO Annex I, rubric 20.3.2 b) to d): asbestos cement, paper and cardboard production, asbestos extraction and asbestos product manufacture, begun before 1 June 2015, are soil investigation category B","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-b980c61055345a82d1d2f1a3","versionId":"1540441","versionStart":"2016-02-01","quote":"b) Fabricage van asbestcement niet begrepen in sub d) hierna B\nc) Productie van asbestpapier of asbestkarton niet begrepen in sub d) hierna B\nd) De winning van asbest of de fabricage van asbestproducten B"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-a039d9ba1058e8421fee64fa","versionId":"1356683","versionStart":"2019-04-01","quote":"b)\nFabricage van asbestcement niet begrepen in sub d) hierna\nB\nc)\nProductie van asbestpapier of asbestkarton niet begrepen in sub d) hierna"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-f7173ed1d6489edd21ff4997","versionId":"1356683","versionStart":"2019-04-01","quote":"d)\nDe winning van asbest of de fabricage van asbestproducten\nB"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"De volgende inrichtingen worden voor de toepassing van het Bodemdecreet en dit besluit niet beschouwd als risico-inrichtingen :\n1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;\n2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;\n3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;\n4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;\n5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-30d19601cf2c99135f1bf068","versionId":"1310285","versionStart":"2017-02-23","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter B zijn aangeduid, en de exploitanten van de risico-inrichtingen die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter B zijn aangeduid, evenals met de letter B* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :\n1° een eerste maal :\na) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2011;\nb) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2015;\nc) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen zes jaar na de aanvang van de exploitatie;\nd) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen tien jaar na de aanvang van de exploitatie;\n2° vervolgens periodiek om de tien jaar."}],"actor":{"text":"The operator of a risk installation for: b) the manufacture of asbestos cement not covered by point d); c) the production of asbestos paper or asbestos cardboard not covered by point d); or d) the extraction of asbestos or the manufacture of asbestos products.","evidenceIds":["e1","e2","e3","e11"]},"action":{"text":"Must have an exploratory soil investigation carried out at its own cost, first at the time set for category B and then every ten years. An exploratory soil investigation is also required at transfer, closure and bankruptcy.","evidenceIds":["e1","e2","e3","e8","e11"]},"conditions":[{"text":"Operation of the installation began before 1 June 2015. Only then does the list in Annex I apply (art. 21, first paragraph, 1°).","evidenceIds":["e4","e7"]},{"text":"If operation began after 31 May 2015, column 8 of the classification list of art. 5.2.1, § 1, of the decree of 5 April 1995 applies instead (art. 21, first paragraph, 2°). This record says nothing about those installations.","evidenceIds":["e5"]},{"text":"The rubric number is only indicative; a later change of the VLAREM I list does not affect the duties (Annex I, footnote 1).","evidenceIds":["e9"]}],"exceptions":[{"text":"These are not risk installations (art. 21, second paragraph): installations closed before 11 February 1946; temporary installations and activities; mobile or movable installations and activities; the use of waste for a functional hardened surface on top of existing soil, if the waste is clearly distinguishable from the soil; and installations for soil remediation works whose certificate of conformity counts as a notification or environmental permit.","evidenceIds":["e6"]},{"text":"The explanations, remarks and exceptions of the matching rubric in the VLAREM I list of 31 May 2015 also apply (Annex I, footnote 4). That list is not archived, so their content is UNKNOWN.","evidenceIds":["e10"]}],"timing":[{"text":"Category B: at transfer, closure and bankruptcy, and every ten years. First investigation (art. 61): before 31 December 2011 if operation began before 29 October 1995; before 31 December 2015 if it began between that date and the entry into force of VLAREBO; if it began later, within six years of the start, or within ten years if the land had an exploratory soil investigation in the ten years before the start.","evidenceIds":["e8","e11"]}],"limitations":["The rubric number follows the VLAREM I list of 31 May 2015 and is only indicative (Annex I, footnote 1). The category still counts for installations whose operation began before 1 June 2015.","The letters are soil investigation categories. They are not permit classes and do not mean that an activity with asbestos is allowed.","Points b), c) and d) stay together because they have the same category and the same duty, and b) and c) are defined by what d) does not cover.","Rubric 30.6 (mechanical working of objects that contain asbestos) and point e) of rubric 20.3.2 (treatment and processing of asbestos) are separate rows and are not stated here.","The rules for a transfer of risk land and the definitions of temporary and mobile installations in the decree of 5 April 1995 are not restated here.","The official publications of the acts behind the Codex versions are not archived.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines.","Change on 25 December 2026: The record now states the start condition and exclusions of art. 21, the meaning of category B, the investigation schedule, the operator as the person bound and the words \"not covered by point d)\"."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e4"],"note":"Start of the archived Codex Vlaanderen version of art. 21, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-cd341b92-185c-4512-a33d-6ec338d6e3e3

- inputSha256: `30228c9e46027d80ce7664cfb6012dbe65ab53b3d0f6f4b0a81047b8a8a00448`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-25f01f101b82cc522e5f68f3 (context), flemish-vlarebo-2007/p-063c3a200428a00c97dc32d5 (cited), flemish-vlarebo-2007/p-15e4d207450cb8abac0a457b (cited), flemish-vlarebo-2007/p-cee1ee24391133d50df32770 (context), flemish-vlarebo-2007/p-6cdc4d9b8c3dd0ff4abba97f (context), flemish-vlarebo-2007/p-3bb82f807dc8a41ac4a0ea77 (cited), flemish-vlarebo-2007/p-a18301da070935ccab377765 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cd341b92-185c-4512-a33d-6ec338d6e3e3","kind":"obligation","title":"VLAREBO art. 202: an organisation must meet fourteen cumulative conditions to be recognised, and to stay recognised, as a soil management organisation","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"Om als bodembeheerorganisatie erkend te worden en erkend te blijven, moet de organisatie aan al de volgende voorwaarden voldoen :"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"1° opgericht zijn als een vereniging zonder winstoogmerk conform het Wetboek van vennootschappen en verenigingen;"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"2° voldoende representatief zijn voor de verschillende sectoren die betrokken zijn bij het gebruik van bodemmaterialen. Een bodembeheerorganisatie is representatief als in de raad van bestuur twee of meer beroepsorganisaties die voldoende representatief zijn voor de sectoren die bij het gebruik van uitgegraven bodem betrokken zijn, een mandaat bekleden;"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"3° uitsluitend als statutair doel hebben om de taken die in dit besluit zijn toegewezen, uit te voeren, studiewerk over bodemmaterialen te verrichten en informatie en advies over bodemmaterialen te verstrekken. Voor de uitvoering van haar taken beschikt de bodembeheerorganisatie over een kwaliteitsborgingssysteem dat de OVAM heeft goedgekeurd;"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"4° een of meer natuurlijke personen in dienst hebben die samen een grondige kennis van bodemkunde of geologie, fysica en scheikunde hebben;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"5° een of meer natuurlijke personen in dienst hebben die minstens drie jaar beroepservaring hebben in een milieusector die relevant is voor de uitvoering van bodemsanering of het gebruik van afvalstoffen als grondstof gedurende de zes jaar die aan de datum van de erkenningsaanvraag voorafgaan;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"6° een of meer natuurlijke personen in dienst hebben die een grondige kennis van dit hoofdstuk hebben;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"7° een of meer natuurlijke personen in dienst hebben met de nodige ervaring in de beoordeling van bemonsteringsprocedures en analyseresultaten en in de beoordeling van het technisch verslag op de praktische uitvoerbaarheid ervan;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"8° een of meer natuurlijke personen in dienst hebben die een grondige kennis en ervaring hebben om het gebruik van bodemmaterialen overeenkomstig dit hoofdstuk te garanderen;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"b) een register van de technische verslagen, met inbegrip van de opmerkingen van de organisatie over die technische verslagen. De technische verslagen worden gedurende vijf jaar bewaard;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"c) een register van de grondverzettoelatingen. De grondverzettoelatingen worden gedurende vijf jaar bewaard;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"d) een register van conformverklaringen van technische verslagen. De conformverklaringen worden gedurende vijf jaar bewaard;"},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"e) een register van bodembeheerrapporten. De bodembeheerrapporten worden gedurende vijf jaar bewaard;"},{"id":"e16","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"f) een register waarin onregelmatigheden worden vastgesteld conform de bepalingen van het kwaliteitsborgingssysteem, vermeld in punt 3° ;"},{"id":"e17","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"10° beschikken over een procedure die de organisatie in staat stelt bodemmaterialen te traceren, met inbegrip van het traceren via een niet-erkende tussentijdse opslagplaats, een niet-erkend grondreinigingscentrum of een niet-erkende inrichting voor de opslag en behandeling van bagger- en ruimingsspecie;"},{"id":"e18","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"11° beschikken over een procedure die de organisatie in staat stelt om een gesloten volumebalans voor de vrijgekomen bodem- en andere materialen te kunnen opmaken;"},{"id":"e19","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"12° beschikken over een verzekering die haar beroepsaansprakelijkheid dekt;"},{"id":"e20","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"13° wat de bestuurders en de personen die de rechtspersoon kunnen verbinden betreft : beschikken over hun burgerlijke en politieke rechten en geen strafrechtelijke veroordeling opgelopen hebben voor overtredingen van de milieuwetgeving van een lidstaat van de Europese Unie;"},{"id":"e21","sourceId":"flemish-vlarebo-2007","passageId":"p-063c3a200428a00c97dc32d5","versionId":"1520658","versionStart":"2025-01-23","quote":"9° voldoen aan een kwaliteitsborgingssysteem dat de organisatie in staat stelt de taken die opgelegd zijn door of krachtens dit besluit, correct en kwaliteitsvol uit te voeren, met inbegrip van de uitvoering van steekproefsgewijze werfcontroles en van het bijhouden van de volgende registers die ter inzage van de toezichthoudende overheid liggen :\na) een klachtenregister;"},{"id":"e22","sourceId":"flemish-vlarebo-2007","passageId":"p-15e4d207450cb8abac0a457b","versionId":"1520658","versionStart":"2025-01-23","quote":"14° op verzoek van de OVAM al de volgende gegevens ter beschikken stellen :\na) de informatie over verontreinigde gronden;\nb) de milieuhygiënische kwaliteit en het gebruik van de bodemmaterialen;\nc) het gebruik van bodemmaterialen als alternatief voor primaire oppervlaktedelfstoffen. De organisatie rapporteert daarover conform een code van goede praktijk. Als documenten door een geïnformatiseerd systeem worden opgemaakt, uitgereikt, ontvangen of bewaard, worden de gegevens die op informatiedragers geplaatst zijn, in een leesbare en verstaanbare vorm aan de OVAM bezorgd."},{"id":"e23","sourceId":"flemish-vlarebo-2007","passageId":"p-15e4d207450cb8abac0a457b","versionId":"1520658","versionStart":"2025-01-23","quote":"De grondige kennis, vermeld in het eerste lid, 4°, wordt aangetoond met academische diploma's, diploma's van het hoger onderwijs van het lange type of daarmee gelijkgestelde diploma's, uitgereikt in een lidstaat van de Europese Unie.\nDe ervaring, vermeld in het eerste lid, 5°, 7° en 8°, wordt aangetoond aan de hand van een curriculum vitae.\nDe grondige kennis, vermeld in het eerste lid, 6° en 8°, wordt aangetoond aan de hand van een curriculum vitae of aan de hand van een interview, afgenomen door en op verzoek van de OVAM."},{"id":"e24","sourceId":"flemish-vlarebo-2007","passageId":"p-3bb82f807dc8a41ac4a0ea77","versionId":"1356660","versionStart":"2019-04-01","quote":"6° een onvoorwaardelijke verbintenis waarin de aanvrager verklaart dat hij binnen dertig dagen na de erkenning een verzekering voor beroepsaansprakelijkheid zal sluiten als vermeld in artikel 202, eerste lid, 12°, respectievelijk artikel 203, eerste lid, 11°, en dat hij de OVAM van de gesloten polis op de hoogte zal brengen;"},{"id":"e25","sourceId":"flemish-vlarebo-2007","passageId":"p-3bb82f807dc8a41ac4a0ea77","versionId":"1356660","versionStart":"2019-04-01","quote":"8° een onvoorwaardelijke verbintenis waarin de aanvrager verklaart dat hij binnen drie maanden na de erkenning de personen, vermeld in artikel 202, eerste lid, 4° tot en met 8°, en artikel 203, eerste lid, 3° tot en met 7°, in dienst zal hebben;"},{"id":"e26","sourceId":"flemish-vlarebo-2007","passageId":"p-3bb82f807dc8a41ac4a0ea77","versionId":"1356660","versionStart":"2019-04-01","quote":"Om ontvankelijk te zijn, bevat de aanvraag tot erkenning minstens de volgende gegevens :"}],"actor":{"text":"An organisation that wants to be recognised, or to stay recognised, as a soil management organisation.","evidenceIds":["e1"]},"action":{"text":"Must meet all fourteen conditions of art. 202, first paragraph, both to obtain recognition and to keep it.","evidenceIds":["e1"]},"conditions":[{"text":"1° It is a non-profit association under the Code of Companies and Associations.","evidenceIds":["e2"]},{"text":"2° It is sufficiently representative of the sectors involved in the use of soil materials. This is so if two or more professional organisations that are sufficiently representative of the sectors involved in the use of excavated soil hold a seat on its board.","evidenceIds":["e3"]},{"text":"3° Its only statutory purpose is to carry out the tasks that VLAREBO gives it, to study soil materials and to give information and advice about them. For its tasks it has a quality assurance system approved by OVAM.","evidenceIds":["e4"]},{"text":"4° It employs one or more persons who together have thorough knowledge of soil science or geology, physics and chemistry.","evidenceIds":["e5"]},{"text":"5° It employs one or more persons with at least three years of professional experience, in the six years before the application, in an environmental sector relevant to soil remediation or to the use of waste as a raw material.","evidenceIds":["e6"]},{"text":"6° It employs one or more persons with thorough knowledge of the VLAREBO chapter on the use of soil materials.","evidenceIds":["e7"]},{"text":"7° It employs one or more persons with the necessary experience in assessing sampling procedures and analysis results, and in assessing whether a technical report is workable in practice.","evidenceIds":["e8"]},{"text":"8° It employs one or more persons with thorough knowledge and experience to guarantee the use of soil materials in line with that chapter.","evidenceIds":["e9"]},{"text":"9° It meets a quality assurance system that lets it carry out its tasks correctly, including random site checks and registers open to the supervising authority: complaints; technical reports with its remarks; soil movement permissions; declarations of conformity of technical reports; soil management reports; and irregularities. The technical reports, permissions, declarations and soil management reports are kept for five years.","evidenceIds":["e21","e12","e13","e14","e15","e16"]},{"text":"10° It has a procedure to trace soil materials, also through a non-recognised interim storage site, soil cleaning centre or installation for dredged and clearance material.","evidenceIds":["e17"]},{"text":"11° It has a procedure to draw up a closed volume balance for the soil and other materials released.","evidenceIds":["e18"]},{"text":"12° It has professional liability insurance.","evidenceIds":["e19"]},{"text":"13° Its directors and the persons who can bind it have their civil and political rights and have no criminal conviction for breaches of the environmental legislation of an EU Member State.","evidenceIds":["e20"]},{"text":"14° At the request of OVAM it provides data on contaminated land, on the environmental quality and use of the soil materials, and on their use as an alternative to primary surface minerals. It reports on this under a code of good practice, and gives digital data to OVAM in a readable form.","evidenceIds":["e22"]},{"text":"Proof: the knowledge of 4° is shown with academic diplomas, long-type higher education diplomas or equivalent diplomas issued in an EU Member State; the experience of 5°, 7° and 8° with a curriculum vitae; and the knowledge of 6° and 8° with a curriculum vitae or an interview held by and at the request of OVAM.","evidenceIds":["e23"]}],"timing":[{"text":"Two conditions can be met shortly after recognition, on the basis of an unconditional undertaking in the application (art. 205): the liability insurance of 12° within thirty days, with notice of the policy to OVAM, and the employment of the persons of 4° to 8° within three months.","evidenceIds":["e26","e24","e25"]}],"limitations":["The rule binds only the soil management organisation itself, not a company that uses its services.","The other contents of the application (art. 205) and the recognition procedure are not stated here.","The archived Codex version starts on 23 January 2025. The act behind it is not archived. A decree of 6 December 2024 changed other articles of VLAREBO, but whether it also changed art. 202 was not verified.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines.","Change on 25 December 2026: The record now states all fourteen conditions, the proof of knowledge and experience, and the two conditions that may be met shortly after recognition."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"The act behind the archived Codex version of art. 202 (from 23 January 2025) is not archived, so the start date of this wording is not confirmed."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-d2dbea3b-0349-4d4f-b6a0-0fd80a959a0d

- inputSha256: `52c1396ec6938b2ae636fa010c48e8783d2427ba44c4473b3e4c1b8706823753`
- dependencyDigests: `{"lk-44e99c83-71a3-452f-903a-84881e7ec05d": "8a7343a2ac65f8a55abbcdc2ace1a18ce4f9d890b97853b021f40c9c67969e4a"}`
- passages: flemish-vlarebo-2007/p-7c728a530bf1d49eef8e78a9 (context), flemish-vlarebo-2007/p-045fe57661a60ca50b4c3485 (cited), flemish-vlarebo-2007/p-e41b3aeca2665c86f0063618 (context), flemish-vlarebo-2007/p-d3cd5f72d03d7763127461e4 (context), flemish-vlarebo-2007/p-1dcc6a7498e57c4cd9aaf0db (cited), flemish-vlarebo-2007/p-25f01f101b82cc522e5f68f3 (context), flemish-environment-technical-amending-decree-2026-10-16/p-1612002cee4a8046ecec32ac (context), flemish-environment-technical-amending-decree-2026-10-16/p-d4f8dde7c5de25cdcafcbd45 (cited), flemish-environment-technical-amending-decree-2026-10-16/p-6a67a54a2c473fb32af34b37 (context), flemish-environment-technical-amending-decree-2026-10-16/p-f7256827d9c91e8361726c4c (context), flemish-environment-technical-amending-decree-2026-10-16/p-1c39761fa44d1b10bf4d56bf (cited), flemish-environment-technical-amending-decree-2026-10-16/p-3de8c3d018b2c75f37b60e31 (context), special-act-institutional-reform-1980-08-08/p-cc6ee01ba2629ecd67edd4db (context), special-act-institutional-reform-1980-08-08/p-1fa46494327cc1183e91413e (cited), special-act-institutional-reform-1980-08-08/p-c2f8bcc6679ec37218cf662c (context), flemish-environment-technical-amending-decree-2026-10-16/p-308622a0dc891839c691e0a7 (context), flemish-environment-technical-amending-decree-2026-10-16/p-450400ae5c06d5e58fef07d4 (cited), flemish-environment-technical-amending-decree-2026-10-16/p-c1ecddcbc5cb8c30c05a264d (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-d2dbea3b-0349-4d4f-b6a0-0fd80a959a0d","kind":"obligation","title":"VLAREBO art. 135, second paragraph (from 6 December 2026): after approval of the programme, the soil remediation organisation must apply to the minister for the subsidy digitally every year","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-045fe57661a60ca50b4c3485","versionId":"1553779","versionStart":"2026-12-06","quote":"Een erkende bodemsaneringsorganisatie die van de mogelijkheid, vermeld in artikel 98 van het Bodemdecreet, wil gebruikmaken, moet daartoe minstens vijfjaarlijks een voorstel van subsidiëringsprogramma op digitale wijze bezorgen aan de minister volgens de voorwaarden, vermeld in artikel 136 en 137."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-045fe57661a60ca50b4c3485","versionId":"1553779","versionStart":"2026-12-06","quote":"Als de Vlaamse Regering het voorstel, vermeld in het eerste lid, goedkeurt, moet de bodemsaneringsorganisatie voor de vaststelling en uitkering van de subsidie jaarlijks op digitale wijze een aanvraag tot subsidiëring indienen bij de minister, volgens de voorwaarden, vermeld in artikel 138 en 139."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-1dcc6a7498e57c4cd9aaf0db","versionId":"1520656","versionStart":"2025-01-23","quote":"Een aanvraag tot subsidiëring als vermeld in artikel 135, tweede lid, moet jaarlijks ingediend worden, uiterlijk op 31 maart van het jaar waarop de subsidie betrekking heeft."},{"id":"e4","sourceId":"flemish-environment-technical-amending-decree-2026-10-16","passageId":"p-d4f8dde7c5de25cdcafcbd45","quote":"Art. 23. In artikel 135 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 16 maart 2018 en 6 december 2024, worden de volgende wijzigingen aangebracht:"},{"id":"e5","sourceId":"flemish-environment-technical-amending-decree-2026-10-16","passageId":"p-1c39761fa44d1b10bf4d56bf","quote":"Beeld van het Belgisch Staatsblad (pdf) van 26 november 2026"},{"id":"e6","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-1fa46494327cc1183e91413e","quote":"De besluiten worden verbindend vanaf de tiende dag na die van hun bekendmaking, tenzij zij een andere termijn bepalen."},{"id":"e7","sourceId":"flemish-environment-technical-amending-decree-2026-10-16","passageId":"p-450400ae5c06d5e58fef07d4","quote":"Art. 68. Artikel 5 en 9 van het decreet van 17 mei 2024 tot wijziging van diverse bepalingen van het Bodemdecreet van 27 oktober 2006 treden in werking op de datum van de inwerkingtreding van artikel 22 van dit besluit."},{"id":"e8","sourceId":"flemish-environment-technical-amending-decree-2026-10-16","passageId":"p-c1ecddcbc5cb8c30c05a264d","quote":"Art. 69. Artikel 37 heeft uitwerking met ingang van 1 januari 2026."}],"actor":{"text":"A soil remediation organisation whose subsidy programme proposal the Flemish Government has approved.","evidenceIds":["e1","e2"]},"action":{"text":"Must send the minister an application for the subsidy digitally, so that the subsidy can be set and paid.","evidenceIds":["e2"]},"conditions":[{"text":"The Flemish Government has approved the programme proposal of the first paragraph.","evidenceIds":["e2"]},{"text":"The application follows the conditions of arts. 138 and 139.","evidenceIds":["e2"]}],"timing":[{"text":"Every year, by 31 March of the year to which the subsidy relates (art. 139, first paragraph).","evidenceIds":["e2","e3"]}],"limitations":["The rule binds only a soil remediation organisation. It puts no duty on a contractor and does not say that a subsidy will be granted.","The start subsidy of the third paragraph does not depend on an approved programme and is a separate record.","The documents behind the application (art. 138) are in lk-cee09ec8-61e1-4e14-8fd8-7fd7776e1080 and the yearly deadline is also in lk-e6d5c068-3106-4719-9568-c5644b2c97ae.","Split on 25 December 2026 from lk-bf1690e5-ed27-46b3-95f9-a8c24bd0545b; this record states only the yearly subsidy application (art. 135, second paragraph).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-06","evidenceIds":["e2","e4","e5","e6","e7","e8"],"note":"The decree of 16 October 2026 changed this paragraph (art. 23). It was published in the Belgian Official Gazette of 26 November 2026 and sets no other date for art. 23: arts. 68 and 69 concern other articles. It therefore binds from the tenth day after publication (special act of 8 August 1980, art. 84, 2°), which is 6 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-bf1690e5-ed27-46b3-95f9-a8c24bd0545b","evidenceIds":["e2"],"note":"Atomic successor: the yearly subsidy application (art. 135, second paragraph)."},{"type":"DEPENDS_ON","target":"lk-44e99c83-71a3-452f-903a-84881e7ec05d","evidenceIds":["e2"],"note":"The yearly application needs an approved programme."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarebo-2007 p-7c728a530bf1d49eef8e78a9 (cited by lk-08c1c0af-04d6-4e08-a0c6-4671cedf3a8a, lk-44e99c83-71a3-452f-903a-84881e7ec05d, lk-7016b71a-2f4a-42a2-af92-000000000111, lk-d2dbea3b-0349-4d4f-b6a0-0fd80a959a0d)

```text
De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :
1° een eerste maal :
a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;
b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;
c) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;
d) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;
2° vervolgens periodiek om de twintig jaar.
```

### flemish-vlarebo-2007 p-045fe57661a60ca50b4c3485 (cited by lk-08c1c0af-04d6-4e08-a0c6-4671cedf3a8a, lk-44e99c83-71a3-452f-903a-84881e7ec05d, lk-7016b71a-2f4a-42a2-af92-000000000111, lk-d2dbea3b-0349-4d4f-b6a0-0fd80a959a0d)

```text
Een erkende bodemsaneringsorganisatie die van de mogelijkheid, vermeld in artikel 98 van het Bodemdecreet, wil gebruikmaken, moet daartoe minstens vijfjaarlijks een voorstel van subsidiëringsprogramma op digitale wijze bezorgen aan de minister volgens de voorwaarden, vermeld in artikel 136 en 137.
Als de Vlaamse Regering het voorstel, vermeld in het eerste lid, goedkeurt, moet de bodemsaneringsorganisatie voor de vaststelling en uitkering van de subsidie jaarlijks op digitale wijze een aanvraag tot subsidiëring indienen bij de minister, volgens de voorwaarden, vermeld in artikel 138 en 139.
De bodemsaneringsorganisatie kan in het jaar dat ze haar erkenning aanvraagt een aanvraag tot startsubsidiëring van haar werking in dat jaar indienen. In afwijking van artikel 134, eerste lid, kan het bedrag van die subsidie hoger zijn dan de bijdragen die de bodemsaneringsorganisatie ontvangt in het jaar dat ze erkend wordt. Het verschil tussen die subsidie en de bijdragen ontvangen in dat jaar, wordt in mindering gebracht van de subsidie in de daaropvolgende drie jaren.
```

### flemish-vlarebo-2007 p-e41b3aeca2665c86f0063618 (context by lk-08c1c0af-04d6-4e08-a0c6-4671cedf3a8a, lk-44e99c83-71a3-452f-903a-84881e7ec05d, lk-d2dbea3b-0349-4d4f-b6a0-0fd80a959a0d)

```text
De minister bezorgt binnen een termijn van dertig dagen na ontvangst van een voorstel van subsidiëringsprogramma een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich ook uitspreekt over de ontvankelijkheid en volledigheid van het voorstel. De minister kan steeds om de nodige wijzigingen of aanvullingen verzoeken.
Als de minister om wijzigingen of aanvullingen verzoekt, wordt het aangepaste voorstel van subsidiëringsprogramma opnieuw ingediend overeenkomstig artikel 135, eerste lid. De minister zendt binnen dertig dagen na ontvangst van het aangepaste voorstel een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich opnieuw uitspreekt over de ontvankelijkheid en volledigheid van het voorstel van subsidiëringsprogramma.
Op advies van de OVAM bezorgt de minister een voorstel van beslissing over het voorstel van subsidiëringsprogramma aan de Vlaamse Regering. De Vlaamse Regering spreekt zich uit over het voorstel van subsidiëringsprogramma binnen een termijn van negentig dagen na het versturen van het ontvangstbewijs waarbij het voorstel tot subsidiëringsprogramma ontvankelijk en volledig werd verklaard. Binnen tien dagen nadat de beslissing genomen is, wordt die aan de bodemsaneringsorganisatie betekend.
```

### flemish-vlarebo-2007 p-8fb52cadf9f17ec4a723efb9 (context by lk-08c1c0af-04d6-4e08-a0c6-4671cedf3a8a)

```text
§ 6. Bij opheffing van de erkenning heeft de bodemsaneringsorganisatie alleen de mogelijkheid om opnieuw erkend te worden na het doorlopen van een nieuwe procedure tot erkenning als vermeld in artikelen 126 tot en met 128.
```

### flemish-vlarebo-2007 p-81d62e577ed243d5f0959153 (cited by lk-08c1c0af-04d6-4e08-a0c6-4671cedf3a8a)

```text
De subsidie, vermeld in artikel 98 van het Bodemdecreet, is maximaal gelijk aan de som van alle bijdragen die de bodemsaneringsorganisatie ontvangen heeft in het kader van de overeenkomsten die gesloten zijn ter uitvoering van artikel 97 van het Bodemdecreet, met behoud van de toepassing van de bepalingen van het tweede lid.
Voor de evaluatie van de door derden gemaakte en door de erkende bodemsaneringsorganisatie aanvaarde kosten, vermeld in artikel 98 van het Bodemdecreet, moet de erkende bodemsaneringsorganisatie een beoordelingskader aan de OVAM voorleggen. Binnen zestig dagen nadat ze het beoordelingskader ontvangen heeft, keurt de OVAM het goed of legt ze aanvullingen of wijzigingen op. Als de OVAM aanvullingen of wijzigingen oplegt, wordt het aangepaste beoordelingskader aan de OVAM bezorgd binnen een termijn die de OVAM bepaalt. Binnen zestig dagen nadat ze het aangepaste beoordelingskader ontvangen heeft, spreekt de OVAM zich erover uit. Op eenvoudig verzoek van de OVAM moet de erkende bodemsaneringsorganisatie het beoordelingskader aanpassen.
```

### flemish-vlarebo-2007 p-a65c9fa6445f9a26a5102a5f (context by lk-08c1c0af-04d6-4e08-a0c6-4671cedf3a8a)

```text
De zekerheidsteller kan bij de OVAM een aanvraag indienen om het bedrag of de looptijd van de gestelde financiële zekerheid te verminderen. De OVAM neemt hierover een beslissing, rekening houdend met de resultaten van de uitvoering van de verplichtingen waarvoor de financiële zekerheid krachtens het Bodemdecreet werd gesteld en met de nog uit te voeren verplichtingen.
```

### flemish-vlarebo-2007 p-d3cd5f72d03d7763127461e4 (context by lk-08c1c0af-04d6-4e08-a0c6-4671cedf3a8a, lk-d2dbea3b-0349-4d4f-b6a0-0fd80a959a0d)

```text
Een erkende bodemsaneringsorganisatie die van de mogelijkheid, vermeld in artikel 98 van het Bodemdecreet, wil gebruikmaken, moet daartoe bij aangetekende brief tegen ontvangstbewijs minstens vijfjaarlijks een voorstel van subsidiëringsprogramma bezorgen aan de Vlaamse Regering, per adres van de minister, volgens de voorwaarden, vermeld in artikel 136 en 137.
Als de Vlaamse Regering het voorstel, vermeld in het eerste lid, goedkeurt, moet de bodemsaneringsorganisatie voor de vaststelling en uitkering van de subsidie jaarlijks bij aangetekende brief tegen ontvangstbewijs een aanvraag tot subsidiëring indienen bij de Vlaamse Regering, per adres van de minister, volgens de voorwaarden, vermeld in artikel 138 en 139.
De bodemsaneringsorganisatie kan in het jaar dat ze haar erkenning aanvraagt een aanvraag tot startsubsidiëring van haar werking in dat jaar indienen. In afwijking van artikel 134, eerste lid, kan het bedrag van die subsidie hoger zijn dan de bijdragen die de bodemsaneringsorganisatie ontvangt in het jaar dat ze erkend wordt. Het verschil tussen die subsidie en de bijdragen ontvangen in dat jaar, wordt in mindering gebracht van de subsidie in de daaropvolgende drie jaren.
```

### flemish-vlarebo-2007 p-1dcc6a7498e57c4cd9aaf0db (cited by lk-08c1c0af-04d6-4e08-a0c6-4671cedf3a8a, lk-d2dbea3b-0349-4d4f-b6a0-0fd80a959a0d)

```text
Een aanvraag tot subsidiëring als vermeld in artikel 135, tweede lid, moet jaarlijks ingediend worden, uiterlijk op 31 maart van het jaar waarop de subsidie betrekking heeft.
Een aanvraag tot subsidiëring als vermeld in artikel 135, derde lid, kan ten vroegste ingediend worden samen met de erkenningsaanvraag, vermeld in artikel 127, § 1.
De minister bezorgt binnen een termijn van dertig dagen na ontvangst van een aanvraag tot subsidiëring een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich ook uitspreekt over de ontvankelijkheid en volledigheid van de aanvraag. De minister kan steeds om de nodige wijzigingen of aanvullingen verzoeken.
Als de minister om wijzigingen of aanvullingen verzoekt, wordt de aangepaste aanvraag tot subsidiëring opnieuw ingediend overeenkomstig artikel 135, tweede lid. De minister zendt binnen een termijn van dertig dagen na ontvangst van de aangepaste aanvraag een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich opnieuw uitspreekt over de ontvankelijkheid en volledigheid van de aangepaste aanvraag tot subsidiëring.
De Vlaamse Regering spreekt zich, uiterlijk op 30 november van het jaar waarop de subsidie betrekking heeft uit over de aanvraag tot subsidiëring. De Vlaamse Regering houdt bij dat besluit rekening met haar besluit over het voorstel van subsidiëringsprogramma en met de beschikbare begrotingskredieten. Ze kan op basis van de intussen verkregen informatie en verslagen, vermeld in artikel 138, verrekenen wat te veel of te weinig werd uitbetaald in de voorgaande jaren.
```

### flemish-vlarebo-2007 p-25f01f101b82cc522e5f68f3 (context by lk-08c1c0af-04d6-4e08-a0c6-4671cedf3a8a, lk-cd341b92-185c-4512-a33d-6ec338d6e3e3, lk-d2dbea3b-0349-4d4f-b6a0-0fd80a959a0d)

```text
Voor de start van het transport, vermeld in artikel artikel 173/1, §1, tweede lid, meldt de uitvoerder van de werken het transport van de bodemmaterialen aan de erkende bodembeheerorganisatie. De melding bevat al de volgende gegevens :
1° de identiteit van de uitvoerder van de werken;
2° de identiteit van de vervoerder;
3° de datum van transport van de bodemmaterialen;
4° de plaats van oorsprong van de bodemmaterialen;
5° de plaats van bestemming van de bodemmaterialen;
6° de totale hoeveelheid bodemmaterialen waarop de melding betrekking heeft.
Na de uitvoering van de werken meldt de uitvoerder van de werken de hoeveelheid geleverde bodemmaterialen aan de erkende bodembeheerorganisatie.
```

### flemish-soil-decree-2006 p-39b0036224c24fe3e46cd17d (context by lk-44e99c83-71a3-452f-903a-84881e7ec05d)

```text
§ 3. Voor de bodemonderzoeken en bodemsaneringen die worden uitgevoerd in het kader van § 2, kan de Vlaamse Regering afwijkingen toestaan op de toepassing van artikel 38 tot en met 68 en van artikel 71.
```

### flemish-soil-decree-2006 p-430f97f28b94b954065538c2 (cited by lk-44e99c83-71a3-452f-903a-84881e7ec05d)

```text
De Vlaamse Regering kan subsidies toekennen aan een erkende bodemsaneringsorganisatie voor de gedeeltelijke financiering van de taken en de werkingskosten noodzakelijk om die taken uit te voeren inzake historische bodemverontreiniging die is veroorzaakt door de activiteit waarvoor een erkende bodemsaneringsorganisatie is opgericht. De subsidies kunnen ook worden toegekend voor door derden gemaakte en door de erkende bodemsaneringsorganisatie aanvaarde kosten voor beschrijvende bodemonderzoeken of bodemsaneringen voor dergelijke historische bodemverontreiniging, volgens de voorwaarden die de Vlaamse Regering vaststelt.
Het eerste lid is van overeenkomstige toepassing op de gemengde bodemverontreiniging die is veroorzaakt door de activiteit waarvoor een erkende bodemsaneringsorganisatie is opgericht, en waarop de bepalingen voor historische bodemverontreiniging van toepassing zijn conform artikel 27, § 2.
De Vlaamse Regering stelt de nadere regels voor de subsidies vast.
```

### flemish-soil-decree-2006 p-47508d24e8eae53c94900b3f (context by lk-44e99c83-71a3-452f-903a-84881e7ec05d)

```text
De bepalingen van dit hoofdstuk regelen het gebruik en de traceerbaarheid van bodemmaterialen, gereinigde bodemmaterialen en bodemmaterialen waarop een fysische scheiding wordt toegepast.
```

### flemish-vlarebo-2007 p-f1a67f4fc60d69e5aa39048f (context by lk-44e99c83-71a3-452f-903a-84881e7ec05d)

```text
§ 5. De OVAM verifieert hoe de erkende bodemsaneringsorganisatie de haar toevertrouwde taken waarneemt, alsook de informatie die aan haar moet worden meegedeeld krachtens het Bodemdecreet of dit besluit.
```

### flemish-vlarebo-2007 p-e63850c47b43d5e85b149356 (cited by lk-44e99c83-71a3-452f-903a-84881e7ec05d)

```text
Het eerste voorstel van subsidiëringsprogramma, vermeld in artikel 135, eerste lid, kan op zijn vroegst ingediend worden met de erkenningsaanvraag, vermeld in artikel 127. De volgende voorstellen van subsidiëringsprogramma moeten uiterlijk ingediend worden op 28 februari van het vierde subsidiejaar van het lopende subsidiëringsprogramma. Het voorstel van subsidiëringsprogramma moet gebaseerd zijn op de volgende prognoses en rapporten :
1° de prognose van de som van alle bedragen die de bodemsaneringsorganisatie de volgende vijf jaar meent te zullen ontvangen in het kader van de door haar gesloten of te sluiten overeenkomsten, vermeld in artikel 97 van het Bodemdecreet;
2° een verantwoording van de omvang van de gelden, vermeld in punt 1°, in verhouding tot het financiële draagvlak van alle natuurlijke personen of rechtspersonen die de activiteit uitoefenen waarvoor de bodemsaneringsorganisatie is opgericht. Dat draagvlak moet bepaald worden op basis van een omstandig rapport over de financiële impact van de verplichtingen die de toepassing van het Bodemdecreet op die personen heeft, gerelateerd aan een omstandig rapport over de financiële analyse van de personen met bepaling van hun algemene financiële draagvlak.
```

### flemish-vlarebo-2007 p-6c664e4d6bd3869ccb6516d1 (context by lk-44e99c83-71a3-452f-903a-84881e7ec05d)

```text
De minister bezorgt binnen een termijn van dertig dagen na ontvangst van een voorstel van subsidiëringsprogramma een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich ook uitspreekt over de ontvankelijkheid en volledigheid van het voorstel. De minister kan steeds om de nodige wijzigingen of aanvullingen verzoeken.
Als de minister om wijzigingen of aanvullingen verzoekt, wordt het aangepaste voorstel van subsidiëringsprogramma opnieuw ingediend overeenkomstig artikel 135, eerste lid. De minister zendt binnen dertig dagen na ontvangst van het aangepaste voorstel een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich opnieuw uitspreekt over de ontvankelijkheid en volledigheid van het voorstel van subsidiëringsprogramma.
Op advies van de OVAM bezorgt de minister een voorstel van beslissing over het voorstel van subsidiëringsprogramma aan de Vlaamse Regering. De Vlaamse Regering spreekt zich uit over het voorstel van subsidiëringsprogramma binnen een termijn van negentig dagen na het versturen van het ontvangstbewijs waarbij het voorstel tot subsidiëringsprogramma ontvankelijk en volledig werd verklaard. Binnen tien dagen nadat de beslissing genomen is, wordt die aan de bodemsaneringsorganisatie betekend.
Alle documenten die met de toepassing van dit artikel verstuurd worden, worden verstuurd bij aangetekende brief tegen ontvangstbewijs.
```

### flemish-environment-technical-amending-decree-2026-10-16 p-1612002cee4a8046ecec32ac (context by lk-44e99c83-71a3-452f-903a-84881e7ec05d, lk-d2dbea3b-0349-4d4f-b6a0-0fd80a959a0d)

```text
Art. 22. In artikel 62 van het VLAREBO-besluit van 14 december 2007, gewijzigd bij de besluiten van de Vlaamse Regering van 16 mei 2014 en 10 februari 2017, wordt de zinsnede "de lijst in bijlage 1 van VLAREM I in de kolom 'VLAREBO'" vervangen door de zinsnede "kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid,".
```

### flemish-environment-technical-amending-decree-2026-10-16 p-d4f8dde7c5de25cdcafcbd45 (cited by lk-44e99c83-71a3-452f-903a-84881e7ec05d, lk-d2dbea3b-0349-4d4f-b6a0-0fd80a959a0d)

```text
Art. 23. In artikel 135 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 16 maart 2018 en 6 december 2024, worden de volgende wijzigingen aangebracht:
1° in het eerste lid wordt de zinsnede "bij aangetekende brief tegen ontvangstbewijs minstens vijfjaarlijks een voorstel van subsidiëringsprogramma bezorgen aan de Vlaamse Regering, per adres van de minister," vervangen door de woorden "minstens vijfjaarlijks een voorstel van subsidiëringsprogramma op digitale wijze bezorgen aan de minister".
2° in het tweede lid wordt de zinsnede "bij aangetekende brief tegen ontvangstbewijs een aanvraag tot subsidiëring indienen bij de Vlaamse Regering, per adres van de minister," vervangen door de zinsnede "op digitale wijze een aanvraag tot subsidiëring indienen bij de minister,".
```

### flemish-environment-technical-amending-decree-2026-10-16 p-6a67a54a2c473fb32af34b37 (context by lk-44e99c83-71a3-452f-903a-84881e7ec05d, lk-d2dbea3b-0349-4d4f-b6a0-0fd80a959a0d)

```text
Art. 24. In artikel 137 van hetzelfde besluit wordt het vierde lid opgeheven.
```

### flemish-environment-technical-amending-decree-2026-10-16 p-f7256827d9c91e8361726c4c (context by lk-44e99c83-71a3-452f-903a-84881e7ec05d, lk-d2dbea3b-0349-4d4f-b6a0-0fd80a959a0d)

```text
Art. 70. De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
Brussel, 16 oktober 2026.
De minister-president van de Vlaamse Regering,
M. DIEPENDAELE
De Vlaamse minister van Omgeving en Landbouw,
J. BROUNS
```

### flemish-environment-technical-amending-decree-2026-10-16 p-1c39761fa44d1b10bf4d56bf (cited by lk-44e99c83-71a3-452f-903a-84881e7ec05d, lk-d2dbea3b-0349-4d4f-b6a0-0fd80a959a0d)

```text
Links :
https://www.ejustice.just.fgov.be/eli/besluit/2026/10/16/2026008436/staatsblad Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 26 november 2026
JUSTEL - Geconsolideerde wetgeving
```

### flemish-environment-technical-amending-decree-2026-10-16 p-3de8c3d018b2c75f37b60e31 (context by lk-44e99c83-71a3-452f-903a-84881e7ec05d, lk-d2dbea3b-0349-4d4f-b6a0-0fd80a959a0d)

```text
Externe link
Raad van State
Naar boven
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### special-act-institutional-reform-1980-08-08 p-cc6ee01ba2629ecd67edd4db (context by lk-44e99c83-71a3-452f-903a-84881e7ec05d, lk-d2dbea3b-0349-4d4f-b6a0-0fd80a959a0d)

```text
Art. 83. § 1. De (Regering), in de tot de bevoegdheid van de Gemeenschap of het Gewest behorende aangelegenheden : <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
1° Beraadslaagt over ieder ontwerp van decreet of van koninklijk besluit of besluit, al naar het geval;
2° Stelt de bestemming van de begrotingskredieten voor;
3° Ontwerpt en coördineert het beleid van de Gemeenschap of het Gewest.
§ 2. Het beraad in de (Regering) komt in de plaats van het bij wet of koninklijk besluit voorgeschreven overleg in de Ministerraad of in een nationaal Ministercomité, telkens als het om een zaak gaat die tot de bevoegdheid van de (Regering) behoort. <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
§ 3. De bevoegdheden toegewezen aan een Minister bij wet, bij decreet of bij koninklijk besluit, worden uitgeoefend door de (Regering), telkens als het om een zaak gaat die tot de bevoegdheid van deze laatste behoort. <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
Afdeling 4. _ Bekendmaking en inwerkingtreding van de besluiten.
```

### special-act-institutional-reform-1980-08-08 p-1fa46494327cc1183e91413e (cited by lk-44e99c83-71a3-452f-903a-84881e7ec05d, lk-d2dbea3b-0349-4d4f-b6a0-0fd80a959a0d)

```text
Art. 84.De bekendmaking en de inwerkingtreding van de besluiten van de (Regeringen) geschieden als volgt : <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
1° De besluiten van de (Regeringen) worden in het Belgisch Staatsblad bekendgemaakt met een vertaling in het Frans of in het Nederlands, naargelang van het geval. De besluiten van de (Waalse Regering) worden bekendgemaakt met bovendien een vertaling in het Duits. [1 Bij het verrichten van het vertaalwerk in het Duits houdt men rekening met de regels inzake terminologie zoals het bevoegde orgaan van de Duitstalige Gemeenschap ze heeft vastgelegd.]1 <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
Wanneer zij geen belang hebben voor de algemeenheid van de burgers, mogen de in het eerste lid bedoelde besluiten evenwel bij uittreksel bekendgemaakt worden of het voorwerp zijn van een gewone vermelding in het Belgisch Staatsblad; wanneer hun bekendmaking geen openbaar nut heeft, mag daarvan afgezien worden.
2° De besluiten worden verbindend vanaf de tiende dag na die van hun bekendmaking, tenzij zij een andere termijn bepalen.
De besluiten waarvan kennis is gegeven aan de belanghebbenden, worden verbindend zodra daarvan kennis is gegeven of vanaf de bekendmaking, als deze voorafgaat.
----------
(1)<W 2024-01-24/05, art. 4, 061; Inwerkingtreding : 01-02-2024>
```

### special-act-institutional-reform-1980-08-08 p-c2f8bcc6679ec37218cf662c (context by lk-44e99c83-71a3-452f-903a-84881e7ec05d, lk-d2dbea3b-0349-4d4f-b6a0-0fd80a959a0d)

```text
Art. 85. (opgeheven) <W 1993-07-16/30, art. 64, § 1, 006; Inwerkingtreding : 1993-07-30>
```

### flemish-environment-technical-amending-decree-2026-10-16 p-308622a0dc891839c691e0a7 (context by lk-44e99c83-71a3-452f-903a-84881e7ec05d, lk-d2dbea3b-0349-4d4f-b6a0-0fd80a959a0d)

```text
Art. 67. In bijlage 3 bij hetzelfde besluit worden de volgende wijzigingen aangebracht:
1° in punt 2.7 wordt de zinsnede "De afdeling Woonbeleid (OMG)" vervangen door de zinsnede "Het IVA Wonen in Vlaanderen (OMG)";
2° in punt 2.10 wordt de zinsnede "en de EVA Vlaamse Landmaatschappij (OMG)" opgeheven;
3° punt 2.11 wordt opgeheven.
HOOFDSTUK 19. - Slotbepalingen
Afdeling 1. - Inwerkingtredingsbepalingen
```

### flemish-environment-technical-amending-decree-2026-10-16 p-450400ae5c06d5e58fef07d4 (cited by lk-44e99c83-71a3-452f-903a-84881e7ec05d, lk-d2dbea3b-0349-4d4f-b6a0-0fd80a959a0d)

```text
Art. 68. Artikel 5 en 9 van het decreet van 17 mei 2024 tot wijziging van diverse bepalingen van het Bodemdecreet van 27 oktober 2006 treden in werking op de datum van de inwerkingtreding van artikel 22 van dit besluit.
```

### flemish-environment-technical-amending-decree-2026-10-16 p-c1ecddcbc5cb8c30c05a264d (cited by lk-44e99c83-71a3-452f-903a-84881e7ec05d, lk-d2dbea3b-0349-4d4f-b6a0-0fd80a959a0d)

```text
Art. 69. Artikel 37 heeft uitwerking met ingang van 1 januari 2026.
Afdeling 2. - Uitvoeringsbepaling
```

### flemish-vlarebo-2007 p-be4ac5a4ce957d8c4afbff6b (context by lk-5dbaaf82-c3f0-4406-ac75-39a2e2ccf0d3, lk-6c8ffa71-fde0-4f87-bd18-ef25d14e18bc)

```text
Als de OVAM van oordeel is dat het waterbodemonderzoek conform de vereisten, vermeld in artikel 125 van het Bodemdecreet werd uitgevoerd, reikt ze een conformiteitsattest voor het waterbodemonderzoek uit.
Als in het verslag van het waterbodemonderzoek gegevens als vermeld in artikel 125, § 4, tweede lid, van het Bodemdecreet opgenomen zijn, kan de OVAM een uitspraak over die gegevens in het conformiteitsattest van het waterbodemonderzoek opnemen.
```

### flemish-vlarebo-2007 p-0375420be48b0da3a0b4acb5 (cited by lk-5dbaaf82-c3f0-4406-ac75-39a2e2ccf0d3, lk-6c8ffa71-fde0-4f87-bd18-ef25d14e18bc)

```text
Als de OVAM van oordeel is dat het waterbodemonderzoek niet conform de vereisten van artikel 125 van het Bodemdecreet werd uitgevoerd, legt ze aanvullende onderzoeksverrichtingen op. De OVAM bepaalt de termijn waarbinnen de aanvullende onderzoeksverrichtingen moeten worden uitgevoerd en het verslag ervan bij de OVAM moet worden ingediend. Als de aanvullende onderzoeksverrichtingen niet of in onvoldoende mate werden uitgevoerd, kan de minister de OVAM gelasten ambtshalve de nodige aanvullende onderzoeksverrichtingen uit te voeren.
```

### flemish-vlarebo-2007 p-84f8ee8d30090de187bffe15 (cited by lk-5dbaaf82-c3f0-4406-ac75-39a2e2ccf0d3, lk-6c8ffa71-fde0-4f87-bd18-ef25d14e18bc)

```text
De OVAM stelt de opdrachtgever van het waterbodemonderzoek in kennis van de beslissingen, vermeld in artikelen 155 en 156.
```

### flemish-soil-decree-2006 p-9990d1216cfe7c9ca6843a5e (context by lk-5dbaaf82-c3f0-4406-ac75-39a2e2ccf0d3)

```text
§ 4. Een waterbodemonderzoek kan gefaseerd worden uitgevoerd in de gevallen en overeenkomstig de voorwaarden bepaald in de standaardprocedure, vermeld in § 3.
```

### flemish-soil-decree-2006 p-472561104d8a5a07286a7248 (cited by lk-5dbaaf82-c3f0-4406-ac75-39a2e2ccf0d3)

```text
Binnen een termijn van negentig dagen na ontvangst van het verslag van het waterbodemonderzoek spreekt de OVAM zich uit over de conformiteit van het onderzoek met de bepalingen van deze afdeling, en levert ze een conformiteitsattest af of legt ze aanvullende onderzoeksverrichtingen op.
De Vlaamse Regering stelt nadere regelen vast betreffende de kennisgeving en de conformverklaring van het waterbodemonderzoek en de inhoud en de kennisgeving van het conformiteitsattest.
```

### flemish-soil-decree-2006 p-63dc0ce364a12a6f8eeced11 (context by lk-5dbaaf82-c3f0-4406-ac75-39a2e2ccf0d3)

```text
Op het moment van de conformverklaring van het waterbodemonderzoek beoordeelt de OVAM of er sprake is van een ernstige bodemverontreiniging.
```

### flemish-vlarebo-2007 p-101096c59b3923db0f05d1e8 (context by lk-5dbaaf82-c3f0-4406-ac75-39a2e2ccf0d3)

```text
Het verslag van het waterbodemonderzoek dat uitgevoerd is krachtens artikel 124, § 1, van het Bodemdecreet, wordt binnen een termijn van dertig dagen na het afsluiten ervan bij de OVAM ingediend.
```

### flemish-vlarebo-2007 p-dd6ce39a0164560391ab8aec (cited by lk-5dbaaf82-c3f0-4406-ac75-39a2e2ccf0d3)

```text
Overeenkomstig artikel 126 van het Bodemdecreet spreekt de OVAM zich binnen een termijn van negentig dagen na ontvangst van het verslag van het waterbodemonderzoek uit over de conformiteit van het waterbodemonderzoek met de bepalingen van artikel 125 van het Bodemdecreet.
```

### flemish-vlarebo-2007 p-5e6d1afb7e6c8f8208a9d69b (context by lk-5dbaaf82-c3f0-4406-ac75-39a2e2ccf0d3)

```text
Voor het gebruik van uitgegraven bodem als bodem overeenkomstig artikel 161, § 2, die concentraties van stoffen bevat die hoger zijn dan de waarden, vermeld in bijlage V, of waarvan men weet of redelijkerwijs kan aannemen dat hij verontreinigende stoffen bevat die niet vermeld zijn in bijlage V, wordt een studie van de ontvangende grond opgemaakt.
```

### flemish-vlarebo-2007 p-275a7ab8bc2dc879000dafe7 (context by lk-5dbaaf82-c3f0-4406-ac75-39a2e2ccf0d3, lk-6c8ffa71-fde0-4f87-bd18-ef25d14e18bc)

```text
Met behoud van de toepassing van artikelen 61 en 62 zijn de exploitanten die hun periodieke onderzoeksplicht als bepaald in artikel 2 en 4 van het besluit van de Vlaamse Regering van 5 maart 1996 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering nog niet zijn nagekomen voor de inwerkingtreding van dit besluit, ertoe gehouden om die verplichting alsnog uit te voeren binnen een termijn van twee jaar na de inwerkingtreding van dit besluit.
```

### flemish-vlarebo-2007 p-b2fec9a6ae9ef50980dfefdd (cited by lk-5dbaaf82-c3f0-4406-ac75-39a2e2ccf0d3, lk-6c8ffa71-fde0-4f87-bd18-ef25d14e18bc)

```text
Het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming, met uitzondering van artikel 176, § 2, en dit besluit treden in werking op 1 juni 2008.
```

### flemish-vlarebo-2007 p-274654b9aaab19d3017fdebb (context by lk-5dbaaf82-c3f0-4406-ac75-39a2e2ccf0d3, lk-6c8ffa71-fde0-4f87-bd18-ef25d14e18bc)

```text
De Minister, bevoegd voor het Leefmilieu en het Waterbeleid, is belast met de uitvoering van dit besluit.
```

### flemish-vlarebo-2007 p-a693cadb98dce66e578bebec (context by lk-7016b71a-2f4a-42a2-af92-000000000111, lk-7016b71a-2f4a-42a2-af92-000000000112)

```text
20.2.2. De productie van ruw ijzer of staal (primaire of secundaire smelting) met inbegrip van continugieten met een capaciteit van:
1° 500 kg tot 2,5 ton per uur O
2° meer dan 2,5 ton per uur A
20.2.3. Het smelten van ferrometalen met een productiecapaciteit per dag van:
1° 1 ton tot en met 5 ton O
2° meer dan 5 ton tot en met 20 ton O
3° meer dan 20 ton A
20.2.4. Het smelten, met inbegrip van het legeren, van non-ferrometalen, inclusief terugwinningsproducten en het gieten van non-ferrometalen met een smeltcapaciteit per dag van:
a) voor lood en cadmium:
1° 20 kg tot en met 1 ton A, I
2° meer dan 1 ton tot en met 4 ton B, I
3° meer dan 4 ton B, I
b) voor andere metalen:
2° meer dan 0,5 ton tot en met 20 ton A
3° meer dan 20 ton A
20.2.5. De productie van ruwe non-ferrometalen uit erts, concentraat of secundaire grondstoffen met metallurgische, chemische of elektrolytische procedés B, I
20.2.6. Installaties voor de productie van ruwijzer of staal (primaire of secundaire smelting), met inbegrip van continugieten, met een productiecapaciteit van 100.000 ton per jaar of meer. B, I
20.2.7. Installaties voor het smelten (met inbegrip van het legeren), het (vorm)gieten, walsen (koud- en warmwalsen), het trekken van non-ferrometalen, met uitzondering van edele metalen - inclusief terugwinningsproducten (affineren, vormgieten, enz.) - met een productiecapaciteit van 50.000 ton per jaar of meer. B, I
20.2.8. Productie van aluminium
1° productie van primair aluminium B, I
```

### flemish-vlarebo-2007 p-b980c61055345a82d1d2f1a3 (cited by lk-7016b71a-2f4a-42a2-af92-000000000111, lk-7016b71a-2f4a-42a2-af92-000000000112)

```text
2° productie van secundair aluminium waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW worden gebruikt B, I
20.2.9. Productie of bewerking van ferrometalen, inclusief ferrolegeringen, waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW worden gebruikt. De bewerking bevat onder meer walserijen, herverhitters, gloeiovens, smederijen, gieterijen, coating en beitsen. B, I
20.2.10. Productie of bewerking van non-ferrometalen, met inbegrip van de productie van legeringen, raffinage, gieterijen enzovoort, waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen (met inbegrip van brandstoffen die als reductoren worden ingezet) van meer dan 20 MW worden gebruikt B, I
20.3. Industrieën op het gebied van niet-metaalachtige minerale producten
20.3.1. Installaties voor de productie van cement:
1° Inrichtingen voor de productie van cement en kalk door middel van draaiovens met een geïnstalleerde totale drijfkracht:
b) 1) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied O
2) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O
c) 1) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied O
2) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O
2° Installaties voor de vervaardiging van cement met een productiecapaciteit van 150.000 ton per jaar of meer O
20.3.2. Inrichtingen voor productie en omzetting van asbestproducten (zie ook rubriek 30.6)
a) industriële activiteiten waarbij asbest wordt gebruikt, met een geïnstalleerde totale drijfkracht van:
1° tot en met 200 kW A
2° meer dan 200 kW B
b) Fabricage van asbestcement niet begrepen in sub d) hierna B
c) Productie van asbestpapier of asbestkarton niet begrepen in sub d) hierna B
d) De winning van asbest of de fabricage van asbestproducten B
e) Installaties voor de behandeling en de verwerking van asbest en asbesthoudende producten :
1° voor producten van asbestcement, met een jaarproductie van:
```

### flemish-vlarebo-2007 p-53228315dbd0623d232b9063 (context by lk-7016b71a-2f4a-42a2-af92-000000000111, lk-7016b71a-2f4a-42a2-af92-000000000112)

```text
a) minder dan 10.000 ton eindproducten O
b) 10.000 ton eindproducten en meer A
2° voor remvoeringen, met een jaarproductie van:
a) minder dan 25 ton eindproducten O
b) 25 ton eindproducten en meer A
3° alsmede- voor andere toepassingsmogelijkheden van asbest- met een gebruik van:
a) minder dan 100 ton per jaar O
b) 100 ton per jaar en meer A
20.3.4. De fabricage van glas:
1° de fabricage van glas, met inbegrip van installaties voor de fabricage van glasvezels,
met een smeltcapaciteit per dag van:
a) 4 ton tot en met 20 ton O
b) meer dan 20 ton A
2° installaties voor het vervaardigen en behandelen van glas (met inbegrip van glasvezels) met een productie-capaciteit van 30.000 ton per jaar of meer. A
20.3.5. Het fabriceren van keramische producten door middel van verhitting, met name dakpannen, bakstenen, vuurvaste stenen, tegels, aardewerk of porselein met:
a) een totaal geïnstalleerde drijfkracht van:
2° a) meer dan 200 kW tot en met 1.000 kW als de inrichting volledig in een industriegebied ligt A
b) meer dan 100 kW tot en met 500 kW als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt A
3° a) meer dan 1.000 kW als de inrichting volledig in een industriegebied ligt A
b) meer dan 500 kW als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt A
```

### flemish-vlarebo-2007 p-2bce739d5710eaf5a8053cb7 (context by lk-7016b71a-2f4a-42a2-af92-000000000111, lk-7016b71a-2f4a-42a2-af92-000000000112)

```text
B,I
20.3.
Industrieën op het gebied van niet-metaalachtige minerale producten
20.3.1.
Installaties voor de productie van cement:
1°
Inrichtingen voor de productie van cement en kalk door middel van draaiovens met een geïnstalleerde totale drijfkracht:
b)
1)
meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
O
2)
meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
O
c)
1)
meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
O
2)
meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
```

### flemish-vlarebo-2007 p-a039d9ba1058e8421fee64fa (cited by lk-7016b71a-2f4a-42a2-af92-000000000111, lk-7016b71a-2f4a-42a2-af92-000000000112)

```text
O
2°
Installaties voor de vervaardiging van cement met een productiecapaciteit van 150.000 ton per jaar of meer
O
20.3.2.
Inrichtingen voor productie en omzetting van asbestproducten (zie ook rubriek 30.6)
a)
industriële activiteiten waarbij asbest wordt gebruikt, met een geïnstalleerde totale drijfkracht van:
1°
tot en met 200 kW
A
2°
meer dan 200 kW
B
b)
Fabricage van asbestcement niet begrepen in sub d) hierna
B
c)
Productie van asbestpapier of asbestkarton niet begrepen in sub d) hierna
B
```

### flemish-vlarebo-2007 p-f7173ed1d6489edd21ff4997 (cited by lk-7016b71a-2f4a-42a2-af92-000000000111, lk-7016b71a-2f4a-42a2-af92-000000000112)

```text
d)
De winning van asbest of de fabricage van asbestproducten
B
e)
Installaties voor de behandeling en de verwerking van asbest en asbesthoudende producten :
1°
voor producten van asbestcement, met een jaarproductie van:
a)
minder dan 10.000 ton eindproducten
O
b)
10.000 ton eindproducten en meer
A
2°
voor remvoeringen, met een jaarproductie van:
a)
minder dan 25 ton eindproducten
O
b)
25 ton eindproducten en meer
```

### flemish-vlarebo-2007 p-2627fa28e7bc94282fd9996d (context by lk-7016b71a-2f4a-42a2-af92-000000000111, lk-7016b71a-2f4a-42a2-af92-000000000112)

```text
Overeenkomstig artikel II.31 van het bestuursdecreet van 7 december 2018 bezorgt de gemeente op eenvoudig schriftelijk verzoek informatie uit de gemeentelijke inventaris aan iedereen die erom vraagt.
```

### flemish-vlarebo-2007 p-b564b7b32e629bfb1133cd69 (cited by lk-7016b71a-2f4a-42a2-af92-000000000111, lk-7016b71a-2f4a-42a2-af92-000000000112)

```text
De lijst van risico-inrichtingen wordt vastgesteld als volgt:
1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;
2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;
3° de uitvoering van brandblusoefeningen waarbij PFAS-houdend blusschuim gebruikt wordt of werd.
De volgende inrichtingen worden voor de toepassing van het Bodemdecreet en dit besluit niet beschouwd als risico-inrichtingen :
1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;
2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;
5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning.
In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid wordt aangegeven op welke risico-inrichtingen de onderzoeksplicht, vermeld in artikel 33bis van het Bodemdecreet, van toepassing is, en voor welke van die risico-inrichtingen de eenmalige onderzoeksplicht van artikel 33bis, § 2, van het Bodemdecreet wordt uitgevoerd vóór 7 januari 2014 en voor welke van die risico-inrichtingen vóór 7 juli 2015.
```

### flemish-vlarebo-2007 p-ce9a0cd053a5a723b2a4cfb2 (context by lk-7016b71a-2f4a-42a2-af92-000000000111, lk-7016b71a-2f4a-42a2-af92-000000000112)

```text
In dit hoofdstuk wordt verstaan onder :
1° bouwkundig bodemgebruik : het niet-vormvaste gebruik van bodemmaterialen in een waterwerk, dijklichaam, wegenbouwkundig werk, bouwwerk en elk ander niet-vormvast gebruik van bodemmaterialen waarin de functie van de bodemmaterialen duidelijk te onderscheiden is van de functie van de onderliggende of omringende bodem;
2° eindgebruiker :
a) de eigenaar, exploitant of gebruiker van de ontvangende grond die de opdracht heeft gegeven om de bodemmaterialen te gebruiken;
b) de eigenaar of exploitant van de vergunde inrichting die de bodemmaterialen aanvaardt om ze te gebruiken in een vormvast product;
c) de waterloopbeheerder voor de oeverdeponie van bagger- en ruimingsspecie langs onbevaarbare waterlopen en grachten, beheerd door polders of wateringen ter uitvoering van de wet van 28 december 1967 op de onbevaarbare waterlopen en het koninklijk besluit van 30 januari 1958 houdende algemeen politiereglement van de polders en van de wateringen die stellen dat aangelanden de voorwerpen en stoffen, opgehaald uit de bedding van de waterloop, moeten laten plaatsen op hun grond;
3° fysisch scheiden : het wegnemen van een deel of het geheel van de steenfractie en andere bodemvreemde materialen dan stenen uit de bodemmaterialen;
4° initiatiefnemer van de werken :
a) de bouwheer van de grondwerken op de plaats van de uitgraving;
b) de waterloopbeheerder op de plaats van het baggeren of ruimen of degene die opdracht heeft gegeven tot het baggeren of het ruimen;
c) de bouwheer van de grondwerken op de plaats waar het bentonietslib vrijkomt;
d) de exploitant van de inrichting waar de grondbrij vrijkomt;
5° kadastrale werkzone: een geheel van gronden, met soortgelijke kenmerken die een gelijkwaardig betekenisvol effect op het milieu hebben of een gelijkwaardig betekenisvol risico voor de volksgezondheid inhouden, dat afgebakend wordt met het oog op het gebruik van bodemmaterialen in het kader van de uitvoering van een project.
De soortgelijke kenmerken hebben betrekking op de bodem, de functies die de bodem vervult of zal vervullen en de activiteiten die op de bodem worden uitgeoefend, in het bijzonder:
a) het bestemmingstype, de voormalige en huidige functie van de gronden;
b) de toekomstige functie van de gronden;
c) de verontreinigingshypothese voor de bodem van de gronden;
d) de verontreinigingskarakteristieken van de bodem van de gronden:
1) de verontreinigingstoestand;
2) het verspreidingspatroon;
```

### flemish-vlarebo-2007 p-4b0fa2eb5058836d02b7a1ee (context by lk-7016b71a-2f4a-42a2-af92-000000000111, lk-7016b71a-2f4a-42a2-af92-000000000112)

```text
Het verzoek tot toepassing van de bevoegdheden, vermeld in artikelen 164 en 165 van het Bodemdecreet, wordt bij brief bij de Vlaamse Regering ingediend, per adres van de OVAM.
In verband met de toepassing van artikel 160 van het Bodemdecreet kan de minister beslissen om af te zien van kostenverhaal.
```

### flemish-vlarebo-2007 p-cb728d0ab4e198c709a5925f (cited by lk-7016b71a-2f4a-42a2-af92-000000000111, lk-7016b71a-2f4a-42a2-af92-000000000112)

```text
Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld.
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1)
Omschrijving en Subrubrieken (2) (3) (4)
Categorie
Rubriek 1. AARDOLIE OF AARDOLIEPRODUCTEN
1.1.
Niet in rubriek 20.1.2. begrepen inrichtingen voor de raffinage, voor de distillatie, het kraken, het vergassen of enige andere wijze van verwerking van aardolie of aardolieproducten (Voor het raffineren van ruwe aardolie: zie rubriek 20.1.2.)
B
1.2.
Opslagplaats voor aardpek, teer, asfalt, pek en dergelijke stoffen van meer dan 5.000 kg
A
1.3.
Commerciële winning van aardolie wanneer de gewonnen hoeveelheid meer dan 500 ton aardolie per dag bedraagt
B
1.4.
Installaties voor de opslag van aardolie, petrochemische of chemische producten met een opslagcapaciteit van 100.000 ton of meer
```

### flemish-vlarebo-2007 p-d23f48e03108987045f06718 (context by lk-7016b71a-2f4a-42a2-af92-000000000111, lk-7016b71a-2f4a-42a2-af92-000000000112)

```text
B
1.5.
Winning van andere dan in 1.3 genoemde vloeibare koolwaterstoffen, zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond
B
Rubriek 2. AFVALSTOFFEN
2.
Afvalstoffen
inrichtingen voor de verwerking van afvalstoffen overeenkomstig het decreet van 2 juli 1981 betreffende de voorkoming en het beheer van afvalstoffen en zijn uitvoeringsbesluiten.
2.1
Opslag en overslag van afvalstoffen
2.1.1.
Opslag van afvalstoffen niet aan een verwerking van de afvalstoffen verbonden
A
2.1.2.
Opslag en overslag van afvalstoffen die niet aan verwerking verbonden zijn, met een opslagcapaciteit van:
b)
meer dan 1 ton voor afvalstoffen die ook asbestafval als bedoeld sub c) kunnen omvatten
A
c)
meer dan 1 ton voor asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is
```

### flemish-vlarebo-2007 p-6bcb27c7cf08b2caff54e0ef (context by lk-7016b71a-2f4a-42a2-af92-000000000111, lk-7016b71a-2f4a-42a2-af92-000000000112)

```text
B
59.16
Extractie van plantaardige oliën en dierlijke vetten en raffinage van plantaardige oliën
1°
met een jaarlijks oplosmiddelverbruik van meer dan 10 ton
A
59.17
Vervaardiging van geneesmiddelen
1°
met een jaarlijks oplosmiddelverbruik van meer dan 50 ton
B
Rubriek 60. GROEVEN, GRAVERIJEN, UITGRAVINGEN EN ANDERE PUTTEN OPVULLEN
60
Geheel of gedeeltelijk opvullen met niet-verontreinigde uitgegraven bodem en niet verontreinigde bagger- en ruimingspecie van groeven, graverijen, uitgravingen en andere putten, met inbegrip van waterplassen en vijvers
2°
met een capaciteit van meer dan 10.000 m³
O
61.2 Tussentijdse opslagplaats voor uitgegraven bodem die voldoet aan een toepassing overeenkomstig het VLAREBO
2° met een capaciteit van meer dan 10.000 m® O
Toelichting
```

### flemish-vlarebo-2007 p-403138232dbe0e5bd7f90790 (cited by lk-7016b71a-2f4a-42a2-af92-000000000111, lk-7016b71a-2f4a-42a2-af92-000000000112)

```text
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-5a697b216c87cb46fc87513c (context by lk-7016b71a-2f4a-42a2-af92-000000000111, lk-7016b71a-2f4a-42a2-af92-000000000112)

```text
Bijlage II
```

### flemish-vlarebo-2007 p-670f7b4066f693413d7e9a50 (context by lk-7016b71a-2f4a-42a2-af92-000000000111, lk-7016b71a-2f4a-42a2-af92-000000000112)

```text
In de gemeentelijke inventaris wordt minstens de volgende informatie over een grond opgenomen en beheerd :
1° de ligging van de grond : de kadastrale gegevens van de grond of een duidelijke ruimtelijke afbakening van de grond op basis van het coördinatenstelsel dat in het Vlaamse Gewest gehanteerd wordt en dat onweerlegbaar de ligging ten opzichte van de perceelgrenzen bepaalt;
2° de inrichtingen, vermeld in artikel 22, die op de grond gevestigd zijn of waren :
a) nummer, beschrijving en categorie van de inrichting, zoals ingedeeld in de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
b) start- en einddatum van de exploitatie van de inrichting, als die informatie beschikbaar is;
3° de identiteit van de eigenaar.
```

### flemish-vlarebo-2007 p-30d19601cf2c99135f1bf068 (cited by lk-7016b71a-2f4a-42a2-af92-000000000111, lk-7016b71a-2f4a-42a2-af92-000000000112)

```text
De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter B zijn aangeduid, en de exploitanten van de risico-inrichtingen die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter B zijn aangeduid, evenals met de letter B* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :
1° een eerste maal :
a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2011;
b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2015;
c) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen zes jaar na de aanvang van de exploitatie;
d) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen tien jaar na de aanvang van de exploitatie;
2° vervolgens periodiek om de tien jaar.
```

### flemish-vlarebo-2007 p-5c3e48a5bca3b385c4cebe29 (context by lk-7016b71a-2f4a-42a2-af92-000000000111, lk-7016b71a-2f4a-42a2-af92-000000000112)

```text
De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in de lijst in bijlage 1 van VLAREM I in de kolom 'VLAREBO' met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :
1° een eerste maal :
a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;
b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;
c) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;
d) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;
2° vervolgens periodiek om de twintig jaar.
```

### flemish-vlarebo-2007 p-3cd2049d10a34e66593de49b (context by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
29.5.8. Inrichting voor het uitstampen van metalen door middel van springstoffen O
29.5.9. Installaties voor de verwerking van ferrometalen door:
- warmwalsen;
- koudwalsen van vlakke platen;
- smeden met hamers;
- het aanbrengen van deklagen van gesmolten metaal;
met een productiecapaciteit van 100.000 ton per jaar of meer. B
29.5.10. Thermisch reinigen van metalen voorwerpen met het oog op onderhoud of reiniging voor gebruik in de oorspronkelijke functie door middel van pyrolyseovens, wervelbed of gelijkaardige installaties voor het verwijderen van bedekkingsmiddelen en voedingsresten, met een totaal thermisch vermogen van:
2° Overige:
a) tot en met 0,2 MW, waarbij wel een of meer van de in 29.5.10.2.1° vermelde verwijderingsactiviteiten plaatsvinden; O
b) meer dan 0,2 MW. A
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-e78024e88973c006c6f50e9b (context by lk-7016b71a-2f4a-42a2-af92-000000000112)

```text
A
3°
alsmede- voor andere toepassingsmogelijkheden van asbest- met een gebruik van:
a)
minder dan 100 ton per jaar
O
b)
100 ton per jaar en meer
A
20.3.4.
De fabricage van glas:
1°
de fabricage van glas, met inbegrip van installaties voor de fabricage van glasvezels,
met een smeltcapaciteit per dag van:
a)
4 ton tot en met 20 ton
O
b)
meer dan 20 ton
A
```

### flemish-vlarebo-2007 p-063c3a200428a00c97dc32d5 (cited by lk-cd341b92-185c-4512-a33d-6ec338d6e3e3)

```text
Om als bodembeheerorganisatie erkend te worden en erkend te blijven, moet de organisatie aan al de volgende voorwaarden voldoen :
1° opgericht zijn als een vereniging zonder winstoogmerk conform het Wetboek van vennootschappen en verenigingen;
2° voldoende representatief zijn voor de verschillende sectoren die betrokken zijn bij het gebruik van bodemmaterialen. Een bodembeheerorganisatie is representatief als in de raad van bestuur twee of meer beroepsorganisaties die voldoende representatief zijn voor de sectoren die bij het gebruik van uitgegraven bodem betrokken zijn, een mandaat bekleden;
3° uitsluitend als statutair doel hebben om de taken die in dit besluit zijn toegewezen, uit te voeren, studiewerk over bodemmaterialen te verrichten en informatie en advies over bodemmaterialen te verstrekken. Voor de uitvoering van haar taken beschikt de bodembeheerorganisatie over een kwaliteitsborgingssysteem dat de OVAM heeft goedgekeurd;
4° een of meer natuurlijke personen in dienst hebben die samen een grondige kennis van bodemkunde of geologie, fysica en scheikunde hebben;
5° een of meer natuurlijke personen in dienst hebben die minstens drie jaar beroepservaring hebben in een milieusector die relevant is voor de uitvoering van bodemsanering of het gebruik van afvalstoffen als grondstof gedurende de zes jaar die aan de datum van de erkenningsaanvraag voorafgaan;
6° een of meer natuurlijke personen in dienst hebben die een grondige kennis van dit hoofdstuk hebben;
7° een of meer natuurlijke personen in dienst hebben met de nodige ervaring in de beoordeling van bemonsteringsprocedures en analyseresultaten en in de beoordeling van het technisch verslag op de praktische uitvoerbaarheid ervan;
8° een of meer natuurlijke personen in dienst hebben die een grondige kennis en ervaring hebben om het gebruik van bodemmaterialen overeenkomstig dit hoofdstuk te garanderen;
9° voldoen aan een kwaliteitsborgingssysteem dat de organisatie in staat stelt de taken die opgelegd zijn door of krachtens dit besluit, correct en kwaliteitsvol uit te voeren, met inbegrip van de uitvoering van steekproefsgewijze werfcontroles en van het bijhouden van de volgende registers die ter inzage van de toezichthoudende overheid liggen :
a) een klachtenregister;
b) een register van de technische verslagen, met inbegrip van de opmerkingen van de organisatie over die technische verslagen. De technische verslagen worden gedurende vijf jaar bewaard;
c) een register van de grondverzettoelatingen. De grondverzettoelatingen worden gedurende vijf jaar bewaard;
d) een register van conformverklaringen van technische verslagen. De conformverklaringen worden gedurende vijf jaar bewaard;
e) een register van bodembeheerrapporten. De bodembeheerrapporten worden gedurende vijf jaar bewaard;
f) een register waarin onregelmatigheden worden vastgesteld conform de bepalingen van het kwaliteitsborgingssysteem, vermeld in punt 3° ;
10° beschikken over een procedure die de organisatie in staat stelt bodemmaterialen te traceren, met inbegrip van het traceren via een niet-erkende tussentijdse opslagplaats, een niet-erkend grondreinigingscentrum of een niet-erkende inrichting voor de opslag en behandeling van bagger- en ruimingsspecie;
11° beschikken over een procedure die de organisatie in staat stelt om een gesloten volumebalans voor de vrijgekomen bodem- en andere materialen te kunnen opmaken;
12° beschikken over een verzekering die haar beroepsaansprakelijkheid dekt;
13° wat de bestuurders en de personen die de rechtspersoon kunnen verbinden betreft : beschikken over hun burgerlijke en politieke rechten en geen strafrechtelijke veroordeling opgelopen hebben voor overtredingen van de milieuwetgeving van een lidstaat van de Europese Unie;
```

### flemish-vlarebo-2007 p-15e4d207450cb8abac0a457b (cited by lk-cd341b92-185c-4512-a33d-6ec338d6e3e3)

```text
14° op verzoek van de OVAM al de volgende gegevens ter beschikken stellen :
a) de informatie over verontreinigde gronden;
b) de milieuhygiënische kwaliteit en het gebruik van de bodemmaterialen;
c) het gebruik van bodemmaterialen als alternatief voor primaire oppervlaktedelfstoffen. De organisatie rapporteert daarover conform een code van goede praktijk. Als documenten door een geïnformatiseerd systeem worden opgemaakt, uitgereikt, ontvangen of bewaard, worden de gegevens die op informatiedragers geplaatst zijn, in een leesbare en verstaanbare vorm aan de OVAM bezorgd.
De grondige kennis, vermeld in het eerste lid, 4°, wordt aangetoond met academische diploma's, diploma's van het hoger onderwijs van het lange type of daarmee gelijkgestelde diploma's, uitgereikt in een lidstaat van de Europese Unie.
De ervaring, vermeld in het eerste lid, 5°, 7° en 8°, wordt aangetoond aan de hand van een curriculum vitae.
De grondige kennis, vermeld in het eerste lid, 6° en 8°, wordt aangetoond aan de hand van een curriculum vitae of aan de hand van een interview, afgenomen door en op verzoek van de OVAM.
```

### flemish-vlarebo-2007 p-cee1ee24391133d50df32770 (context by lk-cd341b92-185c-4512-a33d-6ec338d6e3e3)

```text
§ 1. Het bedrag van de retributie voor specifieke informatie als vermeld in artikel 19 is gelijk aan de kosten voor het verstrekken van de gevraagde informatie en wordt bepaald door de OVAM na de beoordeling van de ontvankelijkheid van de vraag tot maatwerk.
```

### flemish-vlarebo-2007 p-6cdc4d9b8c3dd0ff4abba97f (context by lk-cd341b92-185c-4512-a33d-6ec338d6e3e3)

```text
De aanvraag om erkend te worden als bodembeheerorganisatie, tussentijdse opslagplaats, grondreinigingscentrum of inrichting voor de opslag en behandeling van bagger- en ruimingsspecie als vermeld in artikel 202 en 203, wordt met een aangetekende brief gericht aan de minister, op het adres van de OVAM.
```

### flemish-vlarebo-2007 p-3bb82f807dc8a41ac4a0ea77 (cited by lk-cd341b92-185c-4512-a33d-6ec338d6e3e3)

```text
Om ontvankelijk te zijn, bevat de aanvraag tot erkenning minstens de volgende gegevens :
1° de statuten van de rechtspersoon;
2° de namen van de natuurlijke personen die de rechtspersoon aangesteld heeft als verantwoordelijke personen;
3° een kopie van de diploma's, vermeld in artikel 202, tweede lid, respectievelijk artikel 203, tweede lid;
4° een curriculum vitae van de personen die over de kennis en de ervaring, vermeld in artikel 202, eerste lid, 4° tot en met 8°, respectievelijk artikel 203, eerste lid, 3° tot en met 7°, beschikken, waaruit die kennis en ervaring blijkt;
5° een onvoorwaardelijke verbintenis waarin de aanvrager verklaart dat hij de gegevens waarover hij zal beschikken, toegankelijk zal beheren;
6° een onvoorwaardelijke verbintenis waarin de aanvrager verklaart dat hij binnen dertig dagen na de erkenning een verzekering voor beroepsaansprakelijkheid zal sluiten als vermeld in artikel 202, eerste lid, 12°, respectievelijk artikel 203, eerste lid, 11°, en dat hij de OVAM van de gesloten polis op de hoogte zal brengen;
7° een recent getuigschrift van goed zedelijk gedrag van de personen, vermeld in artikel 202, eerste lid, 13°, respectievelijk artikel 203, eerste lid, 12° ;
8° een onvoorwaardelijke verbintenis waarin de aanvrager verklaart dat hij binnen drie maanden na de erkenning de personen, vermeld in artikel 202, eerste lid, 4° tot en met 8°, en artikel 203, eerste lid, 3° tot en met 7°, in dienst zal hebben;
9° wat de handelsverenigingen en de verenigingen zonder winstgevend oogmerk betreft : een recent attest waaruit blijkt dat de aanvrager aan zijn sociale en fiscale verplichtingen voldaan heeft;
10° wat de tussentijdse opslagplaatsen, grondreinigingscentra en inrichtingen voor de opslag en behandeling van bagger- en ruimingsspecie betreft : een beschrijving van de infrastructuur en de installaties, vermeld in artikel 203, eerste lid, 14°.
```

### flemish-vlarebo-2007 p-a18301da070935ccab377765 (context by lk-cd341b92-185c-4512-a33d-6ec338d6e3e3)

```text
De aanvragen tot erkenning als bodembeheerorganisatie, tussentijdse opslagplaats, grondreinigingscentrum of inrichting voor de opslag en behandeling van bagger- en ruimingsspecie worden volgens de volgende procedure behandeld :
1° de OVAM stuurt binnen dertig dagen na de datum van de ontvangst van de aanvraag een ontvangstbewijs naar de aanvrager, waarbij ze zich ook uitspreekt over de ontvankelijkheid van de aanvraag;
2° de OVAM verklaart de aanvraag ontvankelijk of verzoekt om de nodige aanvullingen. Als de OVAM niet binnen de termijn, vermeld in punt 1°, om aanvullingen heeft verzocht, wordt de aanvraag geacht ontvankelijk te zijn. Als de OVAM binnen de termijn, vermeld in punt 1°, om aanvullingen verzoekt, wordt de aangevulde aanvraag opnieuw met een aangetekende brief naar de OVAM gestuurd. De OVAM stuurt binnen dertig dagen na de datum van de ontvangst van de aangevulde aanvraag het ontvangstbewijs naar de aanvrager, waarbij de OVAM zich ook uitspreekt over de ontvankelijkheid van de aangevulde aanvraag;
3° de OVAM onderzoekt de ontvankelijke aanvraag en stuurt die samen met haar advies binnen negentig dagen na de datum van het ontvangstbewijs van de ontvankelijke aanvraag naar de minister;
4° de minister neemt binnen honderdtwintig dagen na de datum van het ontvangstbewijs van de ontvankelijke aanvraag een beslissing over de erkenning;
5° binnen honderdvijftig dagen na de datum van het ontvangstbewijs van de ontvankelijke aanvraag betekent de OVAM de beslissing over de erkenning met een aangetekende brief aan de aanvrager. De beslissing over de erkenning wordt bij uittreksel in het Belgisch Staatsblad bekendgemaakt.
```

