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
  "seconds": 14.3,
  "detail": "run by the remote factory executor at 726c20695c3f1d61bc45541da464e5dbe41ed2e1"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.6,
  "detail": "run by the remote factory executor at 726c20695c3f1d61bc45541da464e5dbe41ed2e1"
 }
]
```

## lk-b118efd7-f82b-4a81-bd03-a8b344c7559a

- inputSha256: `bf5cd53ea167343632b976a29d819a9c34453f5bf6cc920f1c43c05fbfc27a64`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-4794b072f761890c8e3fc02b (context), eu-reach-regulation-1907-2006/p-a4ae69ab529365ecac9676c7 (cited), eu-reach-regulation-1907-2006/p-11c76841433d476c57d25e21 (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (cited), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (context), eu-reach-regulation-1907-2006/p-c5f016de1d8ba74d625c246d (context), eu-reach-regulation-1907-2006/p-046756fe7e69ca2ea27adec8 (cited), eu-reach-regulation-1907-2006/p-8e3641eeb011bb1cc2600dd3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b118efd7-f82b-4a81-bd03-a8b344c7559a","kind":"obligation","title":"REACH Annex II 12.5 — PBT and vPvB assessment results","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a4ae69ab529365ecac9676c7","quote":"Indien een chemischeveiligheidsrapport vereist is, moeten de resultaten van de PBT- en zPzB-beoordeling als vermeld in het chemischeveiligheidsrapport worden verstrekt."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cbffb5f457b22c7c3009a9e7","quote":"02006R1907 — NL — 22.06.2026 — 069.002"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-046756fe7e69ca2ea27adec8","quote":"VERORDENING (EU) 2020/878 VAN DE COMMISSIE van 18 juni 2020\nL 203\n28\n26.6.2020"}],"actor":{"text":"Supplier compiling a safety data sheet under REACH Annex II.","evidenceIds":["e1"]},"action":{"text":"Provide the PBT and vPvB assessment results as stated in the chemical safety report.","evidenceIds":["e1"]},"conditions":[{"text":"Chemical safety report required.","evidenceIds":["e1"]}],"limitations":["Does not determine independently whether a substance is PBT or vPvB or whether a chemical safety report is required.","Actual locator: Annex II, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-22","evidenceIds":["e2","e3"],"note":"The quoted text of REACH Annex II, point 12.5, comes from Regulation (EU) 2020/878, published on 26 June 2020. The start clause of that act is not archived, so the date is that of the archived consolidation, which prints this wording. The rule applied earlier, how much earlier is not proven here. An older version of Annex II applied before that act."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b362e9cb-7eab-4790-8d81-5d6ef8d5f04b

- inputSha256: `ef7bea954e407576662a25043bc9d686d359683be53f3ad0187f65c5fe9735bb`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-24609967f83c1cfcca4b56ac (context), eu-reach-regulation-1907-2006/p-2c07e7517fbd8b506c025bb2 (cited), eu-reach-regulation-1907-2006/p-a3c7d6537782822f2fabb8b0 (cited), eu-reach-regulation-1907-2006/p-6f06b49443e3e56821b12955 (context), eu-reach-regulation-1907-2006/p-2e4a24c202e00d56f870bdd5 (cited), eu-reach-regulation-1907-2006/p-676667944185de7107e5e85a (context), eu-reach-regulation-1907-2006/p-e5d0a9e4b11877d83c9fb178 (context), eu-reach-regulation-1907-2006/p-c104dc3a25c3c7fa91c1b676 (cited), eu-reach-regulation-1907-2006/p-3322fd2f0a6771672b0a6645 (context), eu-clp-regulation-1272-2008/p-3cd9bb09d59659049b69704d (context), eu-clp-regulation-1272-2008/p-3b756b376540ea2314d4a727 (cited), eu-clp-regulation-1272-2008/p-533c4bf280d2c64e3ed39a0a (cited), eu-clp-regulation-1272-2008/p-01117a3835d78b13debedc44 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b362e9cb-7eab-4790-8d81-5d6ef8d5f04b","kind":"obligation","title":"REACH art. 31(1)(b): the supplier of a PBT or vPvB substance provides a safety data sheet","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2c07e7517fbd8b506c025bb2","quote":"De leverancier van een stof of ►M3 mengsel ◄ verstrekt de afnemer van de stof of het ►M3 mengsel ◄ een overeenkomstig bijlage II opgesteld veiligheidsinformatieblad:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2e4a24c202e00d56f870bdd5","quote":"leverancier van een stof of een ►M3 mengsel ◄ ”: fabrikant, importeur, downstreamgebruiker of distributeur die een stof, als zodanig of in een ►M3 mengsel ◄ , of een ►M3 mengsel ◄ in de handel brengt;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2c07e7517fbd8b506c025bb2","quote":"indien de stof persistent, bioaccumulerend en toxisch, dan wel zeer persistent en sterk bioaccumulerend is volgens de criteria van bijlage XIII, of"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2e4a24c202e00d56f870bdd5","quote":"afnemer van een stof of een ►M3 mengsel ◄ ”: downstreamgebruiker of distributeur aan wie een stof of een ►M3 mengsel ◄ geleverd wordt;"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a3c7d6537782822f2fabb8b0","quote":"Het veiligheidsinformatieblad dient niet te worden verstrekt voor aan het grote publiek aangeboden of verkochte gevaarlijke stoffen of mengsels die vergezeld gaan van voldoende informatie om gebruikers in staat te stellen de nodige maatregelen op het gebied van de bescherming van de gezondheid, de veiligheid en het milieu te nemen, tenzij een downstreamgebruiker of distributeur daarom vraagt."},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c104dc3a25c3c7fa91c1b676","quote":"Een veiligheidsinformatieblad wordt gratis op papier of elektronisch verstrekt uiterlijk op de datum waarop de stof of het mengsel voor het eerst is geleverd."},{"id":"e7","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-3b756b376540ea2314d4a727","quote":"Verordening (EG) nr. 1907/2006 zal met ingang van 1 juni 2015 als volgt gewijzigd worden:"},{"id":"e8","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-533c4bf280d2c64e3ed39a0a","quote":"Het veiligheidsinformatieblad dient niet te worden verstrekt voor aan het grote publiek aangeboden of verkochte gevaarlijke stoffen of mengsels"}],"actor":{"text":"The supplier of the substance: a manufacturer, importer, downstream user or distributor who places it on the market.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Provides the recipient of the substance with a safety data sheet drawn up in accordance with Annex II.","evidenceIds":["e1"]},"conditions":[{"text":"The substance is persistent, bioaccumulative and toxic, or very persistent and very bioaccumulative, under the criteria of Annex XIII.","evidenceIds":["e3"]},{"text":"The recipient is a downstream user or distributor to whom the substance is supplied.","evidenceIds":["e4"]}],"exceptions":[{"text":"Under art. 31(4) the sheet need not be provided for dangerous substances or mixtures offered or sold to the general public with sufficient information to take the necessary protective measures, unless a downstream user or distributor asks for it. Whether a substance that meets only the criteria of point (b) counts as \"dangerous\" for this exception is UNKNOWN.","evidenceIds":["e5"]}],"timing":[{"text":"Free of charge, on paper or electronically, at the latest on the date on which the substance is first supplied.","evidenceIds":["e6"]}],"limitations":["Annex XIII was not examined for this record. Whether a given substance meets the criteria must be determined separately.","Point (b) concerns substances. Mixtures follow art. 31(1)(a) and 31(3), which set their own conditions.","Title IV does not apply to certain finished mixtures for the end user, such as medicines and cosmetic products (art. 2(6)). That exclusion concerns mixtures and is not an exemption for a substance supplied as such. Other limits of art. 2 were not examined.","Read in the archived Dutch consolidation of 22 June 2026. The Official Journal texts of the amending acts and later changes were not read.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e7","e8"],"note":"Latest start among the parts this record uses: the present exception of Art. 31(4), set by Art. 59(2) of Regulation (EC) No 1272/2008 with effect from 1 June 2015. The duty of Art. 31(1)(b) itself is older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b69d8a60-91d3-4c56-bbcd-4b8ee50f6d41

- inputSha256: `cf9cb97504c97b426312ab542a114960d2f35131dda2e7bbd306fbda68fc1cd9`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-0af1664dffb62965cb24ed4f (cited), eu-reach-regulation-1907-2006/p-11d6848d4380a24be99c45ca (cited), eu-reach-regulation-1907-2006/p-dfc4fce08dfd655b32bbd7ee (cited), eu-reach-regulation-1907-2006/p-25c2ae73cf1bf74c7f0de471 (context), eu-reach-regulation-1907-2006/p-f0bbf8f74fd1c0b2606ad83a (context), eu-reach-regulation-1907-2006/p-57d42c3879418cbfc643f090 (cited), eu-reach-regulation-1907-2006/p-72b6beb7119c954917e072f6 (context), eu-reach-regulation-1907-2006/p-6d2ed8c1b0b2e833933b0abf (cited), eu-reach-regulation-1907-2006/p-539a17e2a2a472051f5a97a5 (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (cited), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (cited), eu-reach-regulation-1907-2006/p-c42a915efe82f521fe2db31b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b69d8a60-91d3-4c56-bbcd-4b8ee50f6d41","kind":"threshold","title":"REACH Annex XVII Appendix 7(1)(a): a required asbestos label must be at least 5 cm high and 2.5 cm wide","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-11d6848d4380a24be99c45ca","quote":"het aan het hieronder staande model gelijkvormige etiket moet ten minste 5 cm hoog (H) en 2,5 cm breed zijn;"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0af1664dffb62965cb24ed4f","quote":"Op asbest bevattende voorwerpen of op hun verpakking moet het hierna omschreven etiket zijn aangebracht:"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-57d42c3879418cbfc643f090","quote":"3. Onverminderd de toepassing van andere communautaire bepalingen betreffende de indeling, verpakking en etikettering van stoffen en mengsels mag het in de handel brengen en het gebruik van voorwerpen die deze vezels bevatten, voor de bovengenoemde uitzonderingen slechts worden toegestaan indien de leveranciers er vóór het in de handel brengen voor zorgen dat deze voorwerpen zijn geëtiketteerd overeenkomstig aanhangsel 7 van deze bijlage."},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-dfc4fce08dfd655b32bbd7ee","quote":"bevat een voorwerp delen op asbestbasis, dan volstaat een etiket op die delen. De etikettering is niet vereist indien het door de geringe afmetingen of door de ongeschikte verpakking niet mogelijk is een etiket op het deel aan te brengen."},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6d2ed8c1b0b2e833933b0abf","quote":"of, wanneer bovengenoemde procedés redelijkerwijs niet kunnen worden toegepast, bijvoorbeeld wegens de beperkte afmetingen van het voorwerp, de ongeschikte aard ervan of bepaalde technische moeilijkheden, door middel van een mededeling waarin de gegevens overeenkomstig punt 3.1 zijn vermeld."},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cbffb5f457b22c7c3009a9e7","quote":"02006R1907 — NL — 22.06.2026 — 069.002"},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b3cd4f746183c5f904dffe22","quote":"VERORDENING (EG) Nr. 552/2009 VAN DE COMMISSIE van 22 juni 2009\nL 164\n7\n26.6.2009"}],"actor":{"text":"Suppliers of articles containing asbestos fibres where a derogation of entry 6 allows the placing on the market.","evidenceIds":["e3"]},"action":{"text":"Where the Appendix 7 label is required, the label must follow the model and be at least 5 cm high and 2.5 cm wide.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Entry 6 point 3: placing on the market and use of articles containing these fibres under the entry 6 exceptions may be allowed only if suppliers ensure, before placing on the market, that the articles are labelled in accordance with Appendix 7.","evidenceIds":["e3"]},{"text":"The label is affixed to the article containing asbestos or to its packaging.","evidenceIds":["e2"]}],"exceptions":[{"text":"Point 2(b): where an article has asbestos-based parts, a label on those parts is enough. No label is required if the small size or unsuitable packaging makes it impossible to affix a label to the part.","evidenceIds":["e4"]},{"text":"Point 4, unpackaged articles: where a label, tag or direct print cannot reasonably be applied, for example because of the limited size of the article, the point 3.1 information is given in an accompanying notice instead.","evidenceIds":["e5"]}],"quantities":[{"text":"Minimum height 5 cm and minimum width 2.5 cm.","evidenceIds":["e1"]}],"limitations":["Appendix 7 point 1(a) only, read with entry 6 point 3. The other requirements of Appendix 7 (colours, warning text, crocidolite wording, placement, packaging, language and additional safety advice) are not stated here. A label gives no permission to market, use or reuse asbestos; entry 6 point 1 prohibits this apart from its exceptions. Whether Belgium allows any such marketing was not verified.","Article 67(1) separately exempts scientific research and development (record lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840).","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Correction of 23 December 2026: read in the archived Dutch consolidation of 22 June 2026 (version 069.002), which states that it has no legal force. The authentic Official Journal texts of the regulation and its amendments were not read."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-22","evidenceIds":["e6","e7"],"note":"The latest part used here, entry 6 point 3, which requires the label, comes from Regulation (EC) No 552/2009, published on 26 June 2009. The start clause of that act is not archived, so the date is that of the archived consolidation, which prints this wording. The rule applied earlier, how much earlier is not proven here. Appendix 7 itself carries no later marker."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b85fd7a6-dd4a-4666-b844-9e7457226bc0

- inputSha256: `82887c6fc0cc8b273812fcb444fdee49c6a6846abf8bd899db2db317d1ed8301`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-56342f228f73ec885eecd3d4 (context), eu-reach-regulation-1907-2006/p-c92ec317992b1cb81a18a7f1 (cited), eu-reach-regulation-1907-2006/p-65f2623ec3dc20d2a28e8910 (context), eu-clp-regulation-1272-2008/p-3cd9bb09d59659049b69704d (context), eu-clp-regulation-1272-2008/p-3b756b376540ea2314d4a727 (cited), eu-clp-regulation-1272-2008/p-533c4bf280d2c64e3ed39a0a (cited), eu-clp-regulation-1272-2008/p-01117a3835d78b13debedc44 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b85fd7a6-dd4a-4666-b844-9e7457226bc0","kind":"obligation","title":"REACH Article 65 — authorisation number on label","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c92ec317992b1cb81a18a7f1","quote":"vermelden houders van een autorisatie en downstreamgebruikers als bedoeld in artikel 56, lid 2, die de stoffen in een"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c92ec317992b1cb81a18a7f1","quote":"het nummer van de autorisatie op het etiket voordat een stof of een"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c92ec317992b1cb81a18a7f1","quote":"dat de stof bevat, voor een bepaald toegelaten gebruik in de handel wordt gebracht. Dit dient onverwijld te geschieden zodra het nummer van de autorisatie overeenkomstig artikel 64, lid 9, voor het publiek beschikbaar is gesteld."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-3b756b376540ea2314d4a727","quote":"Verordening (EG) nr. 1907/2006 zal met ingang van 1 juni 2015 als volgt gewijzigd worden:"},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-533c4bf280d2c64e3ed39a0a","quote":"In artikel 65 worden de woorden „en Richtlijn 1999/45/EG” geschrapt."}],"actor":{"text":"Authorisation holders and Article 56(2) downstream users incorporating the substances into mixtures.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Display the authorisation number on the label before placing the substance or mixture containing it on the market for the authorised use, without delay once the number is publicly available.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Relevant authorised use and actor; authorisation number publicly available under Article 64(9).","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"Before placing on the market; without delay following public availability.","evidenceIds":["e1","e2","e3"]}],"limitations":["Source amendment markers interrupt the sentence; evidence uses separate contiguous fragments. Read the complete Article 65 and applicable CLP requirements; do not extend to every article or every chemical.","Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e4","e5"],"note":"Start of the present wording of Art. 65 of REACH, last changed by Art. 59(4) of Regulation (EC) No 1272/2008 with effect from 1 June 2015. That change concerns only the opening words, which this record does not quote. The duty itself is older: title VII applies from 1 June 2008."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bab95e9a-bd04-452a-8da5-d61079ef3482

- inputSha256: `e90761866e9ee3deaf5963d9346b0fc20ec730270e838ad5c9c2a0ac8a631e34`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-8703571373963c5e50a73403 (context), eu-reach-regulation-1907-2006/p-847365c0b6b7cf4bcbbe2c88 (cited), eu-reach-regulation-1907-2006/p-127c37fec4b6ef97ddaf44bc (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (cited), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (context), eu-reach-regulation-1907-2006/p-c5f016de1d8ba74d625c246d (context), eu-reach-regulation-1907-2006/p-046756fe7e69ca2ea27adec8 (cited), eu-reach-regulation-1907-2006/p-8e3641eeb011bb1cc2600dd3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bab95e9a-bd04-452a-8da5-d61079ef3482","kind":"obligation","title":"REACH Annex II 1.1(b): a supplier who omits part of the registration number answers an authority request within seven days","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-847365c0b6b7cf4bcbbe2c88","quote":"dat de leverancier het volledige registratienummer aan de handhavingsautoriteit van de lidstaat (“de handhavingsautoriteit”) verstrekt binnen zeven dagen na ontvangst van een verzoek, dat ofwel direct uitgaat van de handhavingsautoriteit, ofwel is doorgestuurd door zijn afnemer, of dat de leverancier, wanneer hij niet over het volledige registratienummer beschikt, het verzoek binnen zeven dagen na het verzoek doorstuurt naar zijn leverancier en de handhavingsautoriteit daarvan tegelijkertijd op de hoogte stelt."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-847365c0b6b7cf4bcbbe2c88","quote":"Zonder afbreuk te doen aan de in artikel 39 van deze verordening vastgestelde verplichtingen voor downstreamgebruikers kan het deel van het registratienummer dat naar de individuele registrant van een gezamenlijke indiening verwijst worden weggelaten door een leverancier die een distributeur of een downstreamgebruiker is, op voorwaarde:"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-847365c0b6b7cf4bcbbe2c88","quote":"dat de leverancier de verantwoordelijkheid op zich neemt om op verzoek het volledige registratienummer voor handhavingsdoeleinden te verstrekken of, wanneer hij niet over het volledige registratienummer beschikt, om het verzoek overeenkomstig punt b) door te sturen naar zijn leverancier, en"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cbffb5f457b22c7c3009a9e7","quote":"02006R1907 — NL — 22.06.2026 — 069.002"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-046756fe7e69ca2ea27adec8","quote":"VERORDENING (EU) 2020/878 VAN DE COMMISSIE van 18 juni 2020\nL 203\n28\n26.6.2020"}],"actor":{"text":"Supplier who is a distributor or downstream user and who omits from the safety data sheet the part of the registration number that refers to the individual registrant of a joint submission.","evidenceIds":["e1","e2"]},"action":{"text":"Must provide the full registration number to the enforcement authority of the Member State on request or, if the supplier does not have the full number, forward the request to its own supplier and at the same time inform the enforcement authority of this.","evidenceIds":["e1"]},"conditions":[{"text":"The omission is allowed only for the part of the number that refers to the individual registrant of a joint submission, only for a supplier who is a distributor or downstream user, and without prejudice to the obligations of downstream users under Article 39.","evidenceIds":["e2"]},{"text":"Both conditions of the permission apply together: (a) the supplier assumes the responsibility to provide the full registration number on request for enforcement purposes or, if the full number is not available, to forward the request to its supplier in line with point (b); and (b) the supplier responds or forwards within the time limits.","evidenceIds":["e3","e1"]},{"text":"The request comes directly from the enforcement authority or is forwarded by the recipient of the supplier.","evidenceIds":["e1"]}],"timing":[{"text":"Full number available: provide it to the enforcement authority within seven days of receipt of the request.","evidenceIds":["e1"]},{"text":"Full number not available: forward the request to the supplier within seven days of the request, and inform the enforcement authority at the same time.","evidenceIds":["e1"]}],"limitations":["Not a universal seven-day deadline for all REACH requests, and not a duty of a contractor who only receives a safety data sheet. The text says \"seven days\" and does not specify calendar or working days. Article 39 obligations are separate.","Actual locator: Annex II, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-22","evidenceIds":["e4","e5"],"note":"The quoted text of REACH Annex II, point 1.1, comes from Regulation (EU) 2020/878, published on 26 June 2020. The start clause of that act is not archived, so the date is that of the archived consolidation, which prints this wording. The rule applied earlier, how much earlier is not proven here. An older version of Annex II applied before that act."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bc51185e-f36e-4e79-845f-7704a932bf01

- inputSha256: `8e6e50374c00acf9e38913bf8d71aa1e5a96257d49a00dcde5f39eb87fb3525e`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-de39ea0b83fb4ff53d85752c (context), eu-reach-regulation-1907-2006/p-844b6dc5e3cf6223ca5e45b9 (cited), eu-reach-regulation-1907-2006/p-3798714e1290a6474354a1e9 (context), eu-reach-regulation-1907-2006/p-0e4de4660094ecec83326dbd (context), eu-reach-regulation-1907-2006/p-5adebb275318e06f624dcbf1 (cited), eu-reach-regulation-1907-2006/p-92fedb2b5be912396f13b1cd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bc51185e-f36e-4e79-845f-7704a932bf01","kind":"reference","title":"REACH Annex XVII substance identity: Clay-treated heavy paraffinic base oil","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-844b6dc5e3cf6223ca5e45b9","quote":"Destillaten (aardolie), met klei behandelde zware paraffinehoudende; basisolie — niet gespecificeerd"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-844b6dc5e3cf6223ca5e45b9","quote":"649-460-00-X"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-844b6dc5e3cf6223ca5e45b9","quote":"265-137-2"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-844b6dc5e3cf6223ca5e45b9","quote":"64742-36-5"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-5adebb275318e06f624dcbf1","quote":"Titel VIII en bijlage XVII zijn van toepassing vanaf 1 juni 2009."}],"actor":{"text":"Actor assessing chemical identity for procurement or classification.","evidenceIds":["e1"]},"action":{"text":"Match the archived substance entry by name and identifiers: index 649-460-00-X, EC 265-137-2, CAS 64742-36-5.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["The sampled table row includes note L. Consult the full note, matching CLP entry and proof of the DMSO extract criterion. Identity alone does not demonstrate carcinogenic classification or qualification for an exemption.","An identity match does not establish that a specific product contains this substance, that public supply is prohibited, or that professional use is allowed. Check supplier safety data and relevant operative provisions.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-06-01","evidenceIds":["e5"],"note":"Annex XVII applies from 1 June 2009 (Art. 141(4) of REACH). In the archived consolidation this row of Appendix 2 carries no amendment marker other than that of the 2007 corrigendum, so it is read as original text. The date concerns the listing by name and numbers only, not the classification or the notes."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bc51185e-f36e-4e79-845f-7704a932bf02

- inputSha256: `42d4bb4f7e4f52c89e872c5874dd9e3bb3358b0958fec2c03efc171d6ba78d8f`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-844b6dc5e3cf6223ca5e45b9 (context), eu-reach-regulation-1907-2006/p-3798714e1290a6474354a1e9 (cited), eu-reach-regulation-1907-2006/p-35db514da60a7c337a0d6b1e (context), eu-reach-regulation-1907-2006/p-0e4de4660094ecec83326dbd (context), eu-reach-regulation-1907-2006/p-5adebb275318e06f624dcbf1 (cited), eu-reach-regulation-1907-2006/p-92fedb2b5be912396f13b1cd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bc51185e-f36e-4e79-845f-7704a932bf02","kind":"reference","title":"REACH Annex XVII substance identity: Hydrotreated heavy naphthenic base oil","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3798714e1290a6474354a1e9","quote":"Destillaten (aardolie), met waterstof behandelde zware nafteenhoudende; basisolie — niet gespecificeerd"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3798714e1290a6474354a1e9","quote":"649-465-00-7"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3798714e1290a6474354a1e9","quote":"265-155-0"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3798714e1290a6474354a1e9","quote":"64742-52-5"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-5adebb275318e06f624dcbf1","quote":"Titel VIII en bijlage XVII zijn van toepassing vanaf 1 juni 2009."}],"actor":{"text":"Actor assessing chemical identity for procurement or classification.","evidenceIds":["e1"]},"action":{"text":"Match the archived substance entry by name and identifiers: index 649-465-00-7, EC 265-155-0, CAS 64742-52-5.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["The sampled table row includes note L. Consult the full note, matching CLP entry and proof of the DMSO extract criterion. Identity alone does not demonstrate carcinogenic classification or qualification for an exemption.","An identity match does not establish that a specific product contains this substance, that public supply is prohibited, or that professional use is allowed. Check supplier safety data and relevant operative provisions.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-06-01","evidenceIds":["e5"],"note":"Annex XVII applies from 1 June 2009 (Art. 141(4) of REACH). In the archived consolidation this row of Appendix 2 carries no amendment marker other than that of the 2007 corrigendum, so it is read as original text. The date concerns the listing by name and numbers only, not the classification or the notes."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bc51185e-f36e-4e79-845f-7704a932bf03

- inputSha256: `4c1caa58bf52aa6c902a71521dd33777938304864dea2714602829d072050784`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-3798714e1290a6474354a1e9 (context), eu-reach-regulation-1907-2006/p-35db514da60a7c337a0d6b1e (cited), eu-reach-regulation-1907-2006/p-d097b9efb435ac669d157855 (context), eu-reach-regulation-1907-2006/p-0e4de4660094ecec83326dbd (context), eu-reach-regulation-1907-2006/p-5adebb275318e06f624dcbf1 (cited), eu-reach-regulation-1907-2006/p-92fedb2b5be912396f13b1cd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bc51185e-f36e-4e79-845f-7704a932bf03","kind":"reference","title":"REACH Annex XVII substance identity: Hydrotreated heavy paraffinic base oil","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-35db514da60a7c337a0d6b1e","quote":"Destillaten (aardolie), met waterstof behandelde zware paraffinehoudende; basisolie — niet gespecificeerd"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-35db514da60a7c337a0d6b1e","quote":"649-467-00-8"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-35db514da60a7c337a0d6b1e","quote":"265-157-1"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-35db514da60a7c337a0d6b1e","quote":"64742-54-7"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-5adebb275318e06f624dcbf1","quote":"Titel VIII en bijlage XVII zijn van toepassing vanaf 1 juni 2009."}],"actor":{"text":"Actor assessing chemical identity for procurement or classification.","evidenceIds":["e1"]},"action":{"text":"Match the archived substance entry by name and identifiers: index 649-467-00-8, EC 265-157-1, CAS 64742-54-7.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["The sampled table row includes note L. Consult the full note, matching CLP entry and proof of the DMSO extract criterion. Identity alone does not demonstrate carcinogenic classification or qualification for an exemption.","An identity match does not establish that a specific product contains this substance, that public supply is prohibited, or that professional use is allowed. Check supplier safety data and relevant operative provisions.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-06-01","evidenceIds":["e5"],"note":"Annex XVII applies from 1 June 2009 (Art. 141(4) of REACH). In the archived consolidation this row of Appendix 2 carries no amendment marker other than that of the 2007 corrigendum, so it is read as original text. The date concerns the listing by name and numbers only, not the classification or the notes."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bc51185e-f36e-4e79-845f-7704a932bf04

- inputSha256: `6f232397339ce1ba47fff4a0855ee58f2bc2842e0f5f27a122e7bb6aab98bcc7`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-d097b9efb435ac669d157855 (context), eu-reach-regulation-1907-2006/p-4c87669bdd7732c307cb0b7e (cited), eu-reach-regulation-1907-2006/p-895660e7a42e4a259637913f (context), eu-reach-regulation-1907-2006/p-0e4de4660094ecec83326dbd (context), eu-reach-regulation-1907-2006/p-5adebb275318e06f624dcbf1 (cited), eu-reach-regulation-1907-2006/p-92fedb2b5be912396f13b1cd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bc51185e-f36e-4e79-845f-7704a932bf04","kind":"reference","title":"REACH Annex XVII substance identity: Solvent-dewaxed paraffinic base oil","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-4c87669bdd7732c307cb0b7e","quote":"Destillaten (aardolie), met solvent van was ontdane paraffinehoudende; basisolie — niet gespecificeerd"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-4c87669bdd7732c307cb0b7e","quote":"649-474-00-6"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-4c87669bdd7732c307cb0b7e","quote":"265-169-7"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-4c87669bdd7732c307cb0b7e","quote":"64742-65-0"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-5adebb275318e06f624dcbf1","quote":"Titel VIII en bijlage XVII zijn van toepassing vanaf 1 juni 2009."}],"actor":{"text":"Actor assessing chemical identity for procurement or classification.","evidenceIds":["e1"]},"action":{"text":"Match the archived substance entry by name and identifiers: index 649-474-00-6, EC 265-169-7, CAS 64742-65-0.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["The sampled table row includes note L. Consult the full note, matching CLP entry and proof of the DMSO extract criterion. Identity alone does not demonstrate carcinogenic classification or qualification for an exemption.","An identity match does not establish that a specific product contains this substance, that public supply is prohibited, or that professional use is allowed. Check supplier safety data and relevant operative provisions.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-06-01","evidenceIds":["e5"],"note":"Annex XVII applies from 1 June 2009 (Art. 141(4) of REACH). In the archived consolidation this row of Appendix 2 carries no amendment marker other than that of the 2007 corrigendum, so it is read as original text. The date concerns the listing by name and numbers only, not the classification or the notes."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bc51185e-f36e-4e79-845f-7704a932bf05

- inputSha256: `866ee6622f6c6c4fc16931d7bfb4e675744ea89a8dfb862a834bf4b51d1961b0`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-4c87669bdd7732c307cb0b7e (context), eu-reach-regulation-1907-2006/p-895660e7a42e4a259637913f (cited), eu-reach-regulation-1907-2006/p-8266be2dc1a9216bfe4185f4 (context), eu-reach-regulation-1907-2006/p-0e4de4660094ecec83326dbd (context), eu-reach-regulation-1907-2006/p-5adebb275318e06f624dcbf1 (cited), eu-reach-regulation-1907-2006/p-92fedb2b5be912396f13b1cd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bc51185e-f36e-4e79-845f-7704a932bf05","kind":"reference","title":"REACH Annex XVII substance identity: Catalytically dewaxed heavy paraffinic base oil","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-895660e7a42e4a259637913f","quote":"Paraffinehoudende oliën (aardolie), katalytisch van was ontdane zware; basisolie — niet gespecificeerd"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-895660e7a42e4a259637913f","quote":"649-477-00-2"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-895660e7a42e4a259637913f","quote":"265-174-4"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-895660e7a42e4a259637913f","quote":"64742-70-7"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-5adebb275318e06f624dcbf1","quote":"Titel VIII en bijlage XVII zijn van toepassing vanaf 1 juni 2009."}],"actor":{"text":"Actor assessing chemical identity for procurement or classification.","evidenceIds":["e1"]},"action":{"text":"Match the archived substance entry by name and identifiers: index 649-477-00-2, EC 265-174-4, CAS 64742-70-7.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["The sampled table row includes note L. Consult the full note, matching CLP entry and proof of the DMSO extract criterion. Identity alone does not demonstrate carcinogenic classification or qualification for an exemption.","An identity match does not establish that a specific product contains this substance, that public supply is prohibited, or that professional use is allowed. Check supplier safety data and relevant operative provisions.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-06-01","evidenceIds":["e5"],"note":"Annex XVII applies from 1 June 2009 (Art. 141(4) of REACH). In the archived consolidation this row of Appendix 2 carries no amendment marker other than that of the 2007 corrigendum, so it is read as original text. The date concerns the listing by name and numbers only, not the classification or the notes."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bc51185e-f36e-4e79-845f-7704a932bf06

- inputSha256: `d039d5f298a4ca327f1e59520aded679b6a5c98c648d80bf58975c5600150a0e`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-895660e7a42e4a259637913f (context), eu-reach-regulation-1907-2006/p-8266be2dc1a9216bfe4185f4 (cited), eu-reach-regulation-1907-2006/p-7fb78afb58789c4b0efe869d (context), eu-reach-regulation-1907-2006/p-0e4de4660094ecec83326dbd (context), eu-reach-regulation-1907-2006/p-5adebb275318e06f624dcbf1 (cited), eu-reach-regulation-1907-2006/p-92fedb2b5be912396f13b1cd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bc51185e-f36e-4e79-845f-7704a932bf06","kind":"reference","title":"REACH Annex XVII substance identity: Complex-dewaxed light naphthenic base oil","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-8266be2dc1a9216bfe4185f4","quote":"Nafteenoliën (aardolie), complexe van was ontdane lichte; basisolie — niet gespecificeerd"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-8266be2dc1a9216bfe4185f4","quote":"649-480-00-9"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-8266be2dc1a9216bfe4185f4","quote":"265-180-7"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-8266be2dc1a9216bfe4185f4","quote":"64742-76-3"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-5adebb275318e06f624dcbf1","quote":"Titel VIII en bijlage XVII zijn van toepassing vanaf 1 juni 2009."}],"actor":{"text":"Actor assessing chemical identity for procurement or classification.","evidenceIds":["e1"]},"action":{"text":"Match the archived substance entry by name and identifiers: index 649-480-00-9, EC 265-180-7, CAS 64742-76-3.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["The sampled table row includes note L. Consult the full note, matching CLP entry and proof of the DMSO extract criterion. Identity alone does not demonstrate carcinogenic classification or qualification for an exemption.","An identity match does not establish that a specific product contains this substance, that public supply is prohibited, or that professional use is allowed. Check supplier safety data and relevant operative provisions.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-06-01","evidenceIds":["e5"],"note":"Annex XVII applies from 1 June 2009 (Art. 141(4) of REACH). In the archived consolidation this row of Appendix 2 carries no amendment marker other than that of the 2007 corrigendum, so it is read as original text. The date concerns the listing by name and numbers only, not the classification or the notes."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bc51185e-f36e-4e79-845f-7704a932bf07

- inputSha256: `9a126cec1a232a5a408ab5da860417a61b9281bf9936532a3e98de22f93a46ea`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-46cfcccb7ea50f3bc41af7c1 (context), eu-reach-regulation-1907-2006/p-d154d42372d77ea2bf98e940 (cited), eu-reach-regulation-1907-2006/p-a4e243767ab1c2ddd3d0631a (context), eu-reach-regulation-1907-2006/p-b5dc5f00af0877233024459c (context), eu-reach-regulation-1907-2006/p-d6e55acfb667698748a6dd6e (cited), eu-reach-regulation-1907-2006/p-bed4ea6bff2eabf9d0d47c4e (context), eu-reach-regulation-1907-2006/p-2f0deba64ba7d009ad29073c (cited), eu-reach-regulation-1907-2006/p-fcb72f4013916f2e350f5bdb (cited), eu-reach-regulation-1907-2006/p-106710999fcf41d45aa88ed5 (context), eu-reach-regulation-1907-2006/p-e9e0b7ecdd4cefffaad70803 (context), eu-reach-regulation-1907-2006/p-c36ff17f3850c8b3ed873315 (cited), eu-reach-regulation-1907-2006/p-c7f2a5171df9677d542430ac (context), eu-reach-regulation-1907-2006/p-bbb0aeb818db9a9f4486cd7f (context), eu-reach-regulation-1907-2006/p-1f53a34bebd0cfca652bcf1d (cited), eu-reach-regulation-1907-2006/p-5c1bc423e37adaa2fec25507 (context), eu-reach-regulation-1907-2006/p-2399c27e59ca3d5809a82f23 (context), eu-reach-regulation-1907-2006/p-94ac4500d1d9125217be0072 (cited), eu-reach-regulation-1907-2006/p-f3207fa3663a32a40df6ee91 (context), eu-reach-regulation-1907-2006/p-463268aa669e6ac0c4e4a3e6 (context), eu-reach-regulation-1907-2006/p-53ce676ace6b1fe593d99ef8 (cited), eu-reach-regulation-1907-2006/p-eff26f1e0ea0afd5dffcceea (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (cited), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (context), eu-reach-regulation-1907-2006/p-c5f016de1d8ba74d625c246d (context), eu-reach-regulation-1907-2006/p-046756fe7e69ca2ea27adec8 (cited), eu-reach-regulation-1907-2006/p-8e3641eeb011bb1cc2600dd3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bc51185e-f36e-4e79-845f-7704a932bf07","kind":"reference","title":"REACH Annex XVII, Appendix 5 (entry 30, substances toxic to reproduction, category 1A) lists lead chromate, CAS 7758-97-6","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-d154d42372d77ea2bf98e940","quote":"Loodchromaat"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-d154d42372d77ea2bf98e940","quote":"082-004-00-2"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-d154d42372d77ea2bf98e940","quote":"231-846-0"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-d154d42372d77ea2bf98e940","quote":"7758-97-6"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-d154d42372d77ea2bf98e940","quote":"Loodchromaat\n082-004-00-2\n231-846-0\n7758-97-6"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-d6e55acfb667698748a6dd6e","quote":"Aanhangsel 5\n▼M61\nVermelding 30 — Voor de voortplanting giftige stoffen: categorie 1A"},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"30. Stoffen die in bijlage VI, deel 3, van Verordening (EG) nr. 1272/2008 als voor de voortplanting giftige stof van categorie 1A of 1B zijn ingedeeld en in respectievelijk aanhangsel 5 of 6 zijn opgenomen."},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"1. Mogen niet in de handel worden gebracht of worden gebruikt:\n— als stof,\n— als bestanddeel van andere stoffen, of\n— in mengsels,\nvoor levering aan het grote publiek, in afzonderlijke concentraties gelijk aan of groter dan:\n— hetzij de in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 vastgestelde desbetreffende specifieke concentratiegrens,\n►M3\n— hetzij de in deel 3 van bijlage I bij Verordening (EG) nr. 1272/2008 vastgestelde desbetreffende algemene concentratiegrens."},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"Onverminderd de toepassing van andere communautaire bepalingen inzake de indeling, verpakking en etikettering van stoffen en mengsels zorgen de leveranciers er vóór het in de handel brengen voor dat op de verpakking van dergelijke stoffen en mengsels zichtbaar, leesbaar en onuitwisbaar het volgende wordt vermeld:"},{"id":"e10","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-fcb72f4013916f2e350f5bdb","quote":"„Uitsluitend voor gebruik door professionele gebruiker”."},{"id":"e11","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-fcb72f4013916f2e350f5bdb","quote":"2. Punt 1 is echter niet van toepassing op:\na) geneesmiddelen voor menselijk of diergeneeskundig gebruik in de zin van Richtlijn 2001/82/EG en Richtlijn 2001/83/EG;\nb) cosmetische producten in de zin van Richtlijn 76/768/EEG;\nc) de volgende brandstoffen en olieproducten:\n— brandstoffen als bedoeld in Richtlijn 98/70/EG,\n— derivaten van minerale oliën, bestemd voor gebruik als brandstof in mobiele of vaste verbrandingsinstallaties,\n— brandstoffen die in een gesloten systeem worden verkocht (bijvoorbeeld flessen vloeibaar gas);\n►M3\nd) kunstschilderverven die onder Verordening (EG) nr. 1272/2008 vallen; ◄ ►M14\ne) de in aanhangsel 11, kolom 1, vermelde stoffen voor de in kolom 2 van dat aanhangsel vermelde toepassingen. Indien in kolom 2 van aanhangsel 11 een datum wordt vermeld, geldt de afwijking tot en met die datum; ◄ ►M61\nf) hulpmiddelen die onder Verordening (EU) 2017/745 vallen."},{"id":"e12","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c36ff17f3850c8b3ed873315","quote":"Aanhangsel 2\n▼M61\nVermelding 28 — Kankerverwekkende stoffen: categorie 1B"},{"id":"e13","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-1f53a34bebd0cfca652bcf1d","quote":"Loodchromaat\n082-004-00-2\n231-846-0\n7758-97-6"},{"id":"e14","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-94ac4500d1d9125217be0072","quote":"BIJLAGE XIV\nLIJST VAN AUTORISATIEPLICHTIGE STOFFEN"},{"id":"e15","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-53ce676ace6b1fe593d99ef8","quote":"10.\nLoodchromaat\nEC-nr.: 231-846-0\nCAS-nr.: 7758-97-6\nKankerverwekkend\n(categorie 1B)\nGiftig voor de voortplanting\n(categorie 1A)"},{"id":"e16","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cbffb5f457b22c7c3009a9e7","quote":"02006R1907 — NL — 22.06.2026 — 069.002"},{"id":"e17","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-046756fe7e69ca2ea27adec8","quote":"VERORDENING (EU) 2020/2096 VAN DE COMMISSIE van 15 december 2020\nL 425\n3\n16.12.2020"}],"actor":{"text":"Anyone checking whether a substance is listed. The entry 30 restriction itself addresses those who place the substance on the market or use it for supply to the general public, and its labelling duty addresses suppliers.","evidenceIds":["e5","e8","e9"]},"action":{"text":"The table of Appendix 5 lists this substance under index 082-004-00-2, EC 231-846-0 and CAS 7758-97-6. Appendix 5 belongs to entry 30: substances toxic to reproduction, category 1A. Separately, Appendix 2 (entry 28, carcinogenic substances, category 1B) also lists it. Separately, Annex XIV (substances subject to authorisation) lists it as entry 10 (carcinogenic category 1B and toxic to reproduction category 1A).","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e12","e13","e14","e15"]},"conditions":[{"text":"The listing has effect through entry 30 point 1: the substance may not be placed on the market or used, as a substance, as a constituent of other substances or in mixtures, for supply to the general public in an individual concentration at or above the relevant specific or general concentration limit of Regulation (EC) No 1272/2008.","evidenceIds":["e7","e8"]},{"text":"Suppliers must ensure before placing on the market that the packaging of such substances and mixtures is visibly, legibly and indelibly marked \"Uitsluitend voor gebruik door professionele gebruiker\" (for professional users only).","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"Entry 30 point 1 does not apply to: medicinal products for human or veterinary use; cosmetic products; motor fuels under Directive 98/70/EC, mineral oil products intended as fuel in mobile or fixed combustion plants, and fuels sold in closed systems; artists' paints covered by Regulation (EC) No 1272/2008; substances for the uses listed in Appendix 11, until the date given there; and devices covered by Regulation (EU) 2017/745.","evidenceIds":["e11"]}],"limitations":["Identity evidence only. A match does not establish that a specific product contains the substance, or its concentration. Entry 30 point 1 is limited to supply to the general public: it is not a universal ban, not a restriction on articles and not a permission for professional use. The applicable concentration limit, classification and safety data sheet must be checked for the actual product.","The Appendix 5 listing concerns toxicity to reproduction and must not be merged with the Appendix 2 listing for carcinogenicity. The Annex XIV authorisation regime is separate from the entry 30 restriction on supply to the general public. Its dates, exempted uses and granted authorisations were not examined here.","Archived Dutch consolidated wording only (REACH and CLP); verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-22","evidenceIds":["e16","e17"],"note":"The latest part used here, the headings of Appendices 2 and 5 and part of the entry 30 exceptions, comes from Regulation (EU) 2020/2096, published on 16 December 2020. The start clause of that act is not archived, so the date is that of the archived consolidation, which prints this wording. The rule applied earlier, how much earlier is not proven here. The listing of the substance itself is older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bc51185e-f36e-4e79-845f-7704a932bf08

- inputSha256: `43fbea2a75fd9525cb1c1cac9aecca1c5cd7bbdd6e4f86db3b8839019f4c0855`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-04009c1cf4ef0871aeee10e5 (context), eu-reach-regulation-1907-2006/p-0ffb5298da54bd2ad2f49d13 (cited), eu-reach-regulation-1907-2006/p-296f6f612b022b1d466e9773 (context), eu-reach-regulation-1907-2006/p-68851c6f5f02179dab635c7f (context), eu-reach-regulation-1907-2006/p-0e7d14da5fac066a01f9ffd8 (cited), eu-reach-regulation-1907-2006/p-317afd154fc75f242123dada (context), eu-reach-regulation-1907-2006/p-bed4ea6bff2eabf9d0d47c4e (context), eu-reach-regulation-1907-2006/p-2f0deba64ba7d009ad29073c (cited), eu-reach-regulation-1907-2006/p-fcb72f4013916f2e350f5bdb (cited), eu-reach-regulation-1907-2006/p-106710999fcf41d45aa88ed5 (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (cited), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (context), eu-reach-regulation-1907-2006/p-c5f016de1d8ba74d625c246d (context), eu-reach-regulation-1907-2006/p-046756fe7e69ca2ea27adec8 (cited), eu-reach-regulation-1907-2006/p-8e3641eeb011bb1cc2600dd3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bc51185e-f36e-4e79-845f-7704a932bf08","kind":"reference","title":"REACH Annex XVII, Appendix 6 (entry 30, substances toxic to reproduction, category 1B) lists dibutyltin dichloride (DBTC), CAS 683-18-1","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0ffb5298da54bd2ad2f49d13","quote":"Dibutyltindichloride;"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0ffb5298da54bd2ad2f49d13","quote":"050-022-00-X"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0ffb5298da54bd2ad2f49d13","quote":"211-670-0"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0ffb5298da54bd2ad2f49d13","quote":"683-18-1"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0ffb5298da54bd2ad2f49d13","quote":"Dibutyltindichloride;\n(DBTC)\n050-022-00-X\n211-670-0\n683-18-1"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0e7d14da5fac066a01f9ffd8","quote":"Aanhangsel 6\n▼M61\nVermelding 30 — Voor de voortplanting giftige stoffen: categorie 1B"},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"30. Stoffen die in bijlage VI, deel 3, van Verordening (EG) nr. 1272/2008 als voor de voortplanting giftige stof van categorie 1A of 1B zijn ingedeeld en in respectievelijk aanhangsel 5 of 6 zijn opgenomen."},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"1. Mogen niet in de handel worden gebracht of worden gebruikt:\n— als stof,\n— als bestanddeel van andere stoffen, of\n— in mengsels,\nvoor levering aan het grote publiek, in afzonderlijke concentraties gelijk aan of groter dan:\n— hetzij de in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 vastgestelde desbetreffende specifieke concentratiegrens,\n►M3\n— hetzij de in deel 3 van bijlage I bij Verordening (EG) nr. 1272/2008 vastgestelde desbetreffende algemene concentratiegrens."},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"Onverminderd de toepassing van andere communautaire bepalingen inzake de indeling, verpakking en etikettering van stoffen en mengsels zorgen de leveranciers er vóór het in de handel brengen voor dat op de verpakking van dergelijke stoffen en mengsels zichtbaar, leesbaar en onuitwisbaar het volgende wordt vermeld:"},{"id":"e10","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-fcb72f4013916f2e350f5bdb","quote":"„Uitsluitend voor gebruik door professionele gebruiker”."},{"id":"e11","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-fcb72f4013916f2e350f5bdb","quote":"2. Punt 1 is echter niet van toepassing op:\na) geneesmiddelen voor menselijk of diergeneeskundig gebruik in de zin van Richtlijn 2001/82/EG en Richtlijn 2001/83/EG;\nb) cosmetische producten in de zin van Richtlijn 76/768/EEG;\nc) de volgende brandstoffen en olieproducten:\n— brandstoffen als bedoeld in Richtlijn 98/70/EG,\n— derivaten van minerale oliën, bestemd voor gebruik als brandstof in mobiele of vaste verbrandingsinstallaties,\n— brandstoffen die in een gesloten systeem worden verkocht (bijvoorbeeld flessen vloeibaar gas);\n►M3\nd) kunstschilderverven die onder Verordening (EG) nr. 1272/2008 vallen; ◄ ►M14\ne) de in aanhangsel 11, kolom 1, vermelde stoffen voor de in kolom 2 van dat aanhangsel vermelde toepassingen. Indien in kolom 2 van aanhangsel 11 een datum wordt vermeld, geldt de afwijking tot en met die datum; ◄ ►M61\nf) hulpmiddelen die onder Verordening (EU) 2017/745 vallen."},{"id":"e12","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cbffb5f457b22c7c3009a9e7","quote":"02006R1907 — NL — 22.06.2026 — 069.002"},{"id":"e13","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-046756fe7e69ca2ea27adec8","quote":"VERORDENING (EU) 2020/2096 VAN DE COMMISSIE van 15 december 2020\nL 425\n3\n16.12.2020"}],"actor":{"text":"Anyone checking whether a substance is listed. The entry 30 restriction itself addresses those who place the substance on the market or use it for supply to the general public, and its labelling duty addresses suppliers.","evidenceIds":["e5","e8","e9"]},"action":{"text":"The table of Appendix 6 lists this substance under index 050-022-00-X, EC 211-670-0 and CAS 683-18-1. Appendix 6 belongs to entry 30: substances toxic to reproduction, category 1B.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"The listing has effect through entry 30 point 1: the substance may not be placed on the market or used, as a substance, as a constituent of other substances or in mixtures, for supply to the general public in an individual concentration at or above the relevant specific or general concentration limit of Regulation (EC) No 1272/2008.","evidenceIds":["e7","e8"]},{"text":"Suppliers must ensure before placing on the market that the packaging of such substances and mixtures is visibly, legibly and indelibly marked \"Uitsluitend voor gebruik door professionele gebruiker\" (for professional users only).","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"Entry 30 point 1 does not apply to: medicinal products for human or veterinary use; cosmetic products; motor fuels under Directive 98/70/EC, mineral oil products intended as fuel in mobile or fixed combustion plants, and fuels sold in closed systems; artists' paints covered by Regulation (EC) No 1272/2008; substances for the uses listed in Appendix 11, until the date given there; and devices covered by Regulation (EU) 2017/745.","evidenceIds":["e11"]}],"limitations":["Identity evidence only. A match does not establish that a specific product contains the substance, or its concentration. Entry 30 point 1 is limited to supply to the general public: it is not a universal ban, not a restriction on articles and not a permission for professional use. The applicable concentration limit, classification and safety data sheet must be checked for the actual product.","Entry 20 point 5 of Annex XVII (passage p-62c9fc3cd4f824bc6a22ad43) is a separate restriction on dibutyltin compounds in mixtures and articles for the general public, with its own limit of the equivalent of 0.1% by weight of tin and its own derogations. It is not covered by this record and must not be merged with entry 30.","Archived Dutch consolidated wording only (REACH and CLP); verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-22","evidenceIds":["e12","e13"],"note":"The latest part used here, the heading of Appendix 6 and part of the entry 30 exceptions, comes from Regulation (EU) 2020/2096, published on 16 December 2020. The start clause of that act is not archived, so the date is that of the archived consolidation, which prints this wording. The rule applied earlier, how much earlier is not proven here. The listing of the substance itself is older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bc51185e-f36e-4e79-845f-7704a932bf09

- inputSha256: `b8b8c0f449db04af192449e6ed7cc6125c02764136be7b295e0d6a8f3ec32510`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-f69ac8f52005ad40a4cff74b (context), eu-reach-regulation-1907-2006/p-3b193644abcf0ae1281f4f67 (cited), eu-reach-regulation-1907-2006/p-d6c39727bde430f1a69fc6c6 (context), eu-reach-regulation-1907-2006/p-68851c6f5f02179dab635c7f (context), eu-reach-regulation-1907-2006/p-0e7d14da5fac066a01f9ffd8 (cited), eu-reach-regulation-1907-2006/p-317afd154fc75f242123dada (context), eu-reach-regulation-1907-2006/p-bed4ea6bff2eabf9d0d47c4e (context), eu-reach-regulation-1907-2006/p-2f0deba64ba7d009ad29073c (cited), eu-reach-regulation-1907-2006/p-fcb72f4013916f2e350f5bdb (cited), eu-reach-regulation-1907-2006/p-106710999fcf41d45aa88ed5 (context), eu-reach-regulation-1907-2006/p-2399c27e59ca3d5809a82f23 (context), eu-reach-regulation-1907-2006/p-94ac4500d1d9125217be0072 (cited), eu-reach-regulation-1907-2006/p-f3207fa3663a32a40df6ee91 (context), eu-reach-regulation-1907-2006/p-1eb473c750f066cd81c0381a (context), eu-reach-regulation-1907-2006/p-fada2ab2d2ffa6ff4dfe9464 (cited), eu-reach-regulation-1907-2006/p-dedbea4136cf8ffc573ddd36 (context), eu-reach-regulation-1907-2006/p-d71e9d9c83ce5d61dc3c413d (context), eu-reach-regulation-1907-2006/p-06c92744c0f87913aca1e54a (cited), eu-reach-regulation-1907-2006/p-3428d27d31383d3aec51d3bd (context), eu-reach-regulation-1907-2006/p-1ba855cf14571c9387e12bf4 (context), eu-reach-regulation-1907-2006/p-3595f3af248d9f1a3d473032 (cited), eu-reach-regulation-1907-2006/p-2850dfdffa6af7a326a1b263 (context), eu-reach-regulation-1907-2006/p-b4224420f6ce9f66bd090de3 (context), eu-reach-regulation-1907-2006/p-e8f7c5027fe3de318d2941c2 (cited), eu-reach-regulation-1907-2006/p-ca5978705e2a22911784e130 (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (cited), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (context), eu-reach-regulation-1907-2006/p-c5f016de1d8ba74d625c246d (context), eu-reach-regulation-1907-2006/p-046756fe7e69ca2ea27adec8 (cited), eu-reach-regulation-1907-2006/p-8e3641eeb011bb1cc2600dd3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bc51185e-f36e-4e79-845f-7704a932bf09","kind":"reference","title":"REACH Annex XVII, Appendix 6 (entry 30, substances toxic to reproduction, category 1B) lists bis(2-methoxyethyl) phthalate, CAS 117-82-8","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3b193644abcf0ae1281f4f67","quote":"Bis(2-methoxyethyl)ftalaat"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3b193644abcf0ae1281f4f67","quote":"607-228-00-5"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3b193644abcf0ae1281f4f67","quote":"204-212-6"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3b193644abcf0ae1281f4f67","quote":"117-82-8"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3b193644abcf0ae1281f4f67","quote":"Bis(2-methoxyethyl)ftalaat\n607-228-00-5\n204-212-6\n117-82-8"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0e7d14da5fac066a01f9ffd8","quote":"Aanhangsel 6\n▼M61\nVermelding 30 — Voor de voortplanting giftige stoffen: categorie 1B"},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"30. Stoffen die in bijlage VI, deel 3, van Verordening (EG) nr. 1272/2008 als voor de voortplanting giftige stof van categorie 1A of 1B zijn ingedeeld en in respectievelijk aanhangsel 5 of 6 zijn opgenomen."},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"1. Mogen niet in de handel worden gebracht of worden gebruikt:\n— als stof,\n— als bestanddeel van andere stoffen, of\n— in mengsels,\nvoor levering aan het grote publiek, in afzonderlijke concentraties gelijk aan of groter dan:\n— hetzij de in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 vastgestelde desbetreffende specifieke concentratiegrens,\n►M3\n— hetzij de in deel 3 van bijlage I bij Verordening (EG) nr. 1272/2008 vastgestelde desbetreffende algemene concentratiegrens."},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2f0deba64ba7d009ad29073c","quote":"Onverminderd de toepassing van andere communautaire bepalingen inzake de indeling, verpakking en etikettering van stoffen en mengsels zorgen de leveranciers er vóór het in de handel brengen voor dat op de verpakking van dergelijke stoffen en mengsels zichtbaar, leesbaar en onuitwisbaar het volgende wordt vermeld:"},{"id":"e10","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-fcb72f4013916f2e350f5bdb","quote":"„Uitsluitend voor gebruik door professionele gebruiker”."},{"id":"e11","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-fcb72f4013916f2e350f5bdb","quote":"2. Punt 1 is echter niet van toepassing op:\na) geneesmiddelen voor menselijk of diergeneeskundig gebruik in de zin van Richtlijn 2001/82/EG en Richtlijn 2001/83/EG;\nb) cosmetische producten in de zin van Richtlijn 76/768/EEG;\nc) de volgende brandstoffen en olieproducten:\n— brandstoffen als bedoeld in Richtlijn 98/70/EG,\n— derivaten van minerale oliën, bestemd voor gebruik als brandstof in mobiele of vaste verbrandingsinstallaties,\n— brandstoffen die in een gesloten systeem worden verkocht (bijvoorbeeld flessen vloeibaar gas);\n►M3\nd) kunstschilderverven die onder Verordening (EG) nr. 1272/2008 vallen; ◄ ►M14\ne) de in aanhangsel 11, kolom 1, vermelde stoffen voor de in kolom 2 van dat aanhangsel vermelde toepassingen. Indien in kolom 2 van aanhangsel 11 een datum wordt vermeld, geldt de afwijking tot en met die datum; ◄ ►M61\nf) hulpmiddelen die onder Verordening (EU) 2017/745 vallen."},{"id":"e12","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-94ac4500d1d9125217be0072","quote":"BIJLAGE XIV\nLIJST VAN AUTORISATIEPLICHTIGE STOFFEN"},{"id":"e13","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-fada2ab2d2ffa6ff4dfe9464","quote":"37.\nBis(2-methoxyethyl)ftalaat\nEG-nr: 204-212-6\nCAS-nr: 117-82-8\nGiftig voor de voortplanting\n(categorie 1B)"},{"id":"e14","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-06c92744c0f87913aca1e54a","quote":"Aanhangsel 12\nVermelding 72 — stoffen waarvoor beperkingen gelden en maximale concentratiegrenswaarden per gewicht in homogene materialen:"},{"id":"e15","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3595f3af248d9f1a3d473032","quote":"Bis(2-methoxyethyl)ftalaat\n607-228-00-5\n117-82-8\n204-212-6"},{"id":"e16","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e8f7c5027fe3de318d2941c2","quote":"72. De in kolom 1 van de tabel in aanhangsel 12 vermelde stoffen:\n1. Mogen na 1 november 2020 niet in de handel worden gebracht in:\na) kledingstukken of -accessoires;\nb) andere textielwaren dan kledingstukken, die onder normale of redelijkerwijs te verwachten gebruiksomstandigheden in vergelijkbare mate als kledingstukken in aanraking komen met de menselijke huid, en\nc) schoeisel;"},{"id":"e17","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cbffb5f457b22c7c3009a9e7","quote":"02006R1907 — NL — 22.06.2026 — 069.002"},{"id":"e18","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-046756fe7e69ca2ea27adec8","quote":"VERORDENING (EU) 2020/2096 VAN DE COMMISSIE van 15 december 2020\nL 425\n3\n16.12.2020"}],"actor":{"text":"Anyone checking whether a substance is listed. The entry 30 restriction itself addresses those who place the substance on the market or use it for supply to the general public, and its labelling duty addresses suppliers.","evidenceIds":["e5","e8","e9"]},"action":{"text":"The table of Appendix 6 lists this substance under index 607-228-00-5, EC 204-212-6 and CAS 117-82-8. Appendix 6 belongs to entry 30: substances toxic to reproduction, category 1B. Separately, Annex XIV (substances subject to authorisation) lists it as entry 37 (toxic to reproduction category 1B). Appendix 12, which belongs to the entry 72 restriction on clothing, other textiles and footwear, lists it too.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e12","e13","e14","e15","e16"]},"conditions":[{"text":"The listing has effect through entry 30 point 1: the substance may not be placed on the market or used, as a substance, as a constituent of other substances or in mixtures, for supply to the general public in an individual concentration at or above the relevant specific or general concentration limit of Regulation (EC) No 1272/2008.","evidenceIds":["e7","e8"]},{"text":"Suppliers must ensure before placing on the market that the packaging of such substances and mixtures is visibly, legibly and indelibly marked \"Uitsluitend voor gebruik door professionele gebruiker\" (for professional users only).","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"Entry 30 point 1 does not apply to: medicinal products for human or veterinary use; cosmetic products; motor fuels under Directive 98/70/EC, mineral oil products intended as fuel in mobile or fixed combustion plants, and fuels sold in closed systems; artists' paints covered by Regulation (EC) No 1272/2008; substances for the uses listed in Appendix 11, until the date given there; and devices covered by Regulation (EU) 2017/745.","evidenceIds":["e11"]}],"limitations":["Identity evidence only. A match does not establish that a specific product contains the substance, or its concentration. Entry 30 point 1 is limited to supply to the general public: it is not a universal ban, not a restriction on articles and not a permission for professional use. The applicable concentration limit, classification and safety data sheet must be checked for the actual product.","The entry 72 textile restriction has its own scope, limit and exceptions and is not covered here; no general prohibition in construction follows from it. The Annex XIV authorisation regime is separate from the entry 30 restriction on supply to the general public. Its dates, exempted uses and granted authorisations were not examined here.","Archived Dutch consolidated wording only (REACH and CLP); verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-22","evidenceIds":["e17","e18"],"note":"The latest part used here, the heading of Appendix 6 and part of the entry 30 exceptions, comes from Regulation (EU) 2020/2096, published on 16 December 2020. The start clause of that act is not archived, so the date is that of the archived consolidation, which prints this wording. The rule applied earlier, how much earlier is not proven here. The listing of the substance itself is older. Entry 72, mentioned beside it, applies after 1 November 2020."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bc7a8418-d815-43d9-a866-c7b5ca1bce2a

- inputSha256: `1c49fd07454ea22aa3cf701aba2ae655587c912ee31cf469fd880ff630cf9aba`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-f39ceeea96378d640f295354 (cited), eu-reach-regulation-1907-2006/p-3fedf88ea9421417e85d8bb9 (cited), eu-reach-regulation-1907-2006/p-296eff7ee8ef4f3eb03a5fcb (context), eu-reach-regulation-1907-2006/p-7bcb613fb53ea509d4aa879b (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (cited), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (context), eu-reach-regulation-1907-2006/p-c5f016de1d8ba74d625c246d (context), eu-reach-regulation-1907-2006/p-046756fe7e69ca2ea27adec8 (cited), eu-reach-regulation-1907-2006/p-8e3641eeb011bb1cc2600dd3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bc7a8418-d815-43d9-a866-c7b5ca1bce2a","kind":"obligation","title":"REACH Annex II 11.1.1 and 11.1.4: section 11 of a safety data sheet must give information for every hazard class or differentiation, state the reason when it says the product is not classified, and substantiate that the classification criteria are not met","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3fedf88ea9421417e85d8bb9","quote":"Voor elke gevarenklasse of onderverdeling daarvan moet informatie worden verstrekt."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3fedf88ea9421417e85d8bb9","quote":"Wanneer niet is voldaan aan de indelingscriteria voor een specifieke gevarenklasse, moet informatie voor onderbouwing van die conclusie worden verstrekt."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3fedf88ea9421417e85d8bb9","quote":"Wanneer wordt vermeld dat de stof of het mengsel niet is ingedeeld voor een specifieke gevarenklasse of onderverdeling daarvan, moet op het veiligheidsinformatieblad duidelijk worden vermeld of dat toe te schrijven is aan een gebrek aan gegevens, de technische onmogelijkheid om de gegevens te verkrijgen, geen afdoende gegevens of afdoende gegevens die niet volstaan voor indeling; in het laatste geval moet op het veiligheidsinformatieblad worden gespecificeerd: “gebaseerd op beschikbare gegevens; aan de indelingscriteria is niet voldaan.”."},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f39ceeea96378d640f295354","quote":"11.1. Informatie over gevarenklassen als omschreven in Verordening (EG) nr. 1272/2008\nVerstrek informatie over de volgende relevante gevarenklassen:"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cbffb5f457b22c7c3009a9e7","quote":"02006R1907 — NL — 22.06.2026 — 069.002"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-046756fe7e69ca2ea27adec8","quote":"VERORDENING (EU) 2020/878 VAN DE COMMISSIE van 18 juni 2020\nL 203\n28\n26.6.2020"}],"actor":{"text":"Supplier compiling a safety data sheet under REACH Annex II.","evidenceIds":["e1","e2"]},"action":{"text":"Must give information for every hazard class or differentiation (11.1.1). When the sheet states that the substance or mixture is not classified for a hazard class or differentiation, it must clearly state whether this is due to a lack of data, the technical impossibility of obtaining the data, inconclusive data, or conclusive data that are not sufficient for classification; in the last case it must carry the statement \"gebaseerd op beschikbare gegevens; aan de indelingscriteria is niet voldaan\" (based on available data, the classification criteria are not met) (11.1.1). When the classification criteria for a hazard class are not met, it must give information that substantiates that conclusion (11.1.4).","evidenceIds":["e1","e3","e2"]},"conditions":[{"text":"Subsection 11.1 concerns the health hazard classes it lists, as defined in Regulation (EC) No 1272/2008.","evidenceIds":["e4"]},{"text":"The duty to state a reason applies when the sheet states that the substance or mixture is not classified for a specific hazard class or differentiation; the prescribed statement applies only when the reason is conclusive data that are not sufficient for classification.","evidenceIds":["e3"]},{"text":"The duty to substantiate applies when the classification criteria for a specific hazard class are not met.","evidenceIds":["e2"]}],"limitations":["The four reasons are alternatives. Lack of data or inconclusive data is not the same as criteria not met, and the prescribed statement must not be used for it. No classification decision can be derived solely from this proposition.","Kept as one record on purpose: points 11.1.1 and 11.1.4 are content rules for the same subsection of the same document, with the same actor, and together answer one question (how section 11.1 deals with a hazard class for which the product is not classified). Each trigger is a separate condition.","Actual place: Annex II, not the mechanical Art. 135 index label. When a safety data sheet must be supplied (Art. 31) and the rest of Annex II are outside this record. The English wording is a translation of the archived Dutch text; use the official text of the language of the sheet.","Read in the archived Dutch consolidated text of 22 June 2026 (source eu-reach-regulation-1907-2006). The authentic Official Journal texts of the Regulation and its amending acts are not archived and were not read; later changes are not excluded.","No executable rule. Empty arrays do not establish absence of conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b28-im1): the second sentence of 11.1.1 with its four reasons and prescribed statement was added, and the triggers were recorded as conditions. Not yet independently reviewed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-22","evidenceIds":["e5","e6"],"note":"The quoted text of REACH Annex II, points 11.1, 11.1.1 and 11.1.4, comes from Regulation (EU) 2020/878, published on 26 June 2020. The start clause of that act is not archived, so the date is that of the archived consolidation, which prints this wording. The rule applied earlier, how much earlier is not proven here. An older version of Annex II applied before that act."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c0b9a146-f577-4c24-97f4-4c6a9c2c50a2

- inputSha256: `1f8a88c8481f4911347bfb92e919efe296fec67d462a0eb2b0be509fcc973ea1`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-a39340826c54d108933b61c5 (cited), eu-reach-regulation-1907-2006/p-e0c5f9bc216588c34d9805d1 (cited), eu-reach-regulation-1907-2006/p-17708bf335fdf3487c05527b (context), eu-reach-regulation-1907-2006/p-8b1124ad98d59d291e7a6e33 (context), eu-reach-regulation-1907-2006/p-c42a915efe82f521fe2db31b (context), eu-reach-regulation-1907-2006/p-024cd4adbf17ecf81be171a4 (cited), eu-reach-regulation-1907-2006/p-3f4ed0d3b57648421ff58c8d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c0b9a146-f577-4c24-97f4-4c6a9c2c50a2","kind":"exception","title":"REACH Annex XVII entry 23(4): the cadmium marketing ban for listed plastics does not apply to mixtures from PVC waste or, up to 0.1% cadmium, to recovered PVC in five rigid PVC applications","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e0c5f9bc216588c34d9805d1","quote":"mengsels en voorwerpen die nuttig toegepast pvc bevatten, indien de cadmiumconcentratie ervan (uitgedrukt als Cd metaal) niet hoger is dan 0,1 gewichtsprocent van de kunststof voor de volgende toepassingen van hard pvc:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e0c5f9bc216588c34d9805d1","quote":"profielen en stijve platen voor bouwtoepassingen,"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e0c5f9bc216588c34d9805d1","quote":"deuren, ramen, luiken, muren, jaloezieën, hekken en dakgoten,"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e0c5f9bc216588c34d9805d1","quote":"Alvorens mengsels en voorwerpen die nuttig toegepast pvc bevatten voor het eerst in de handel te brengen, zorgen leveranciers ervoor dat zij voorzien zijn van de volgende zichtbare, leesbare en onuitwisbare vermelding:"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e0c5f9bc216588c34d9805d1","quote":"4. De tweede alinea van punt 1 is echter niet van toepassing op:\n— uit pvc-afval vervaardigde mengsels (hierna „nuttig toegepast pvc” te noemen),"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e0c5f9bc216588c34d9805d1","quote":"c) dekken en terrassen,\nd) kabelgoten,\ne) leidingen voor water dat geen drinkwater is, indien het nuttige toegepaste pvc in de middelste laag van een meerlagige leiding wordt gebruikt en geheel wordt bedekt door een laag van nieuw geproduceerd pvc dat aan de bepalingen van punt 1 voldoet."},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e0c5f9bc216588c34d9805d1","quote":"„Bevat nuttig toegepast pvc”, dan wel van het volgende pictogram:"},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e0c5f9bc216588c34d9805d1","quote":"zal de in punt 4 genoemde uitzondering vóór 31 december 2017 worden herzien"},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a39340826c54d108933b61c5","quote":"De tweede alinea is echter niet van toepassing op voorwerpen die vóór 10 december 2011 in de handel zijn gebracht."},{"id":"e10","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-024cd4adbf17ecf81be171a4","quote":"VERORDENING (EU) Nr. 494/2011 VAN DE COMMISSIE van 20 mei 2011\nL 134\n2\n21.5.2011"}],"actor":{"text":"Suppliers of mixtures produced from PVC waste and of mixtures and articles containing recovered PVC.","evidenceIds":["e5","e1","e4"]},"action":{"text":"May place these products on the market despite the 0.01% cadmium limit of point 1, second paragraph, when they fall within one of the two branches of point 4.","evidenceIds":["e5","e1"]},"conditions":[{"text":"Branch 1: mixtures produced from PVC waste, which the entry calls recovered PVC. This indent states no cadmium ceiling and no application.","evidenceIds":["e5"]},{"text":"Branch 2: mixtures and articles containing recovered PVC, if the cadmium concentration (as cadmium metal) does not exceed 0.1% by weight of the plastic AND the rigid PVC application is one of (a) to (e).","evidenceIds":["e1"]},{"text":"Applications: (a) profiles and rigid sheets for building applications; (b) doors, windows, shutters, walls, blinds, fences and roof gutters; (c) decks and terraces; (d) cable ducts; (e) pipes for non-drinking water.","evidenceIds":["e2","e3","e6"]},{"text":"Application (e) applies only if the recovered PVC is used in the middle layer of a multilayer pipe and is entirely covered with a layer of newly produced PVC that complies with point 1.","evidenceIds":["e6"]},{"text":"Separate supplier duty: before mixtures and articles containing recovered PVC are first placed on the market, suppliers must ensure that they are visibly, legibly and indelibly marked with the text 'Bevat nuttig toegepast pvc' or with the pictogram of point 4.","evidenceIds":["e4","e7"]}],"timing":[{"text":"The marking must be in place before the first placing on the market.","evidenceIds":["e4"]},{"text":"Point 4 says the derogation would be reviewed before 31 December 2017. The archived consolidation still contains the derogation with the 0.1% limit.","evidenceIds":["e8","e1"]}],"quantities":[{"text":"Branch 2: at most 0.1% cadmium by weight of the plastic, expressed as cadmium metal.","evidenceIds":["e1"]}],"limitations":["Entry 23 point 4. It derogates only from the second paragraph of point 1 (placing on the market), not from the first paragraph on use and not from restrictions on other substances. The lead limits, derogations and marking for PVC are separate rules in entry 63 (records lk-de6e7c01-88e1-4e27-9f7d-245fd188bc8b, lk-93cd9fdc-3c88-4194-94a9-49968c8e5098 and lk-39007810-0ec8-49e0-8d74-79bdc1754754). The text does not say what happens to the derogation if the marking is missing. The pictogram is an image that was not checked. The outcome of the announced review was not read.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Correction of 23 December 2026: read in the archived Dutch consolidation of 22 June 2026 (version 069.002), which states that it has no legal force. The authentic Official Journal texts of the regulation and its amendments were not read."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-12-10","evidenceIds":["e9","e10"],"note":"Point 4 derogates from the marketing ban of entry 23 point 1, which does not apply to articles placed on the market before 10 December 2011 and is therefore read as applying from that day. The wording comes from Regulation (EU) No 494/2011, published on 21 May 2011, whose start clause is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. Point 4 announces a review before 31 December 2017, and the consolidation of 22 June 2026 still holds the derogation. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-reach-regulation-1907-2006 p-4794b072f761890c8e3fc02b (context by lk-b118efd7-f82b-4a81-bd03-a8b344c7559a)

```text
b)
wanneer het onwaarschijnlijk is dat deze effecten zich zullen voordoen bij de aanwezige concentraties, zoals wanneer een licht irriterende stof tot onder een bepaalde concentratie in een niet-irriterende oplossing wordt verdund;
c)
wanneer er geen informatie over interacties tussen stoffen in een mengsel beschikbaar is, mogen geen veronderstellingen mogen gemaakt, maar moeten de gezondheidseffecten van elke stof afzonderlijk worden vermeld.
11.2 Informatie over andere gevaren
11.2.1. Hormoonontregelende eigenschappen
Vermeld voor de stoffen waarvan in punt 2.3 is vastgesteld dat zij hormoonontregelende eigenschappen hebben, informatie over schadelijke effecten van die hormoonontregelende eigenschappen voor de gezondheid, voor zover beschikbaar. Die informatie moet bestaan uit korte samenvattingen van de informatie die voortvloeit uit de toepassing van de beoordelingscriteria in de desbetreffende verordeningen (Verordeningen (EG) nr. 1907/2006, (EU) 2017/2100 en (EU) 2018/605) en die relevant is voor de beoordeling van hormoonontregelende eigenschappen voor de menselijke gezondheid.
11.2.2. Overige informatie
Andere relevante informatie over schadelijke gezondheidseffecten moet worden vermeld, ook al is die krachtens de indelingscriteria niet vereist.
12. RUBRIEK 12: Ecologische informatie
In deze rubriek van het veiligheidsinformatieblad wordt informatie verstrekt om het milieueffect van de stof of het mengsel te kunnen evalueren wanneer deze vrijkomen in het milieu. In de punten 12.1 tot en met 12.7 van het veiligheidsinformatieblad wordt een korte samenvatting van de gegevens verstrekt, alsook, wanneer die beschikbaar zijn, relevante testgegevens waarbij soort, middel, eenheden en duur en omstandigheden van de test duidelijk worden vermeld. Deze informatie kan nuttig zijn bij het reageren op lozingen en bij het evalueren van afvalverwerkingspraktijken, de beheersing van het vrijkomen van de stof of het mengsel, maatregelen bij het accidenteel vrijkomen van de stof of het mengsel, en het vervoer. Wanneer wordt vermeld dat een specifieke eigenschap niet van toepassing is (omdat uit de beschikbare gegevens blijkt dat de stof of het mengsel niet aan de indelingscriteria voldoet) of er over een specifieke eigenschap geen informatie beschikbaar is, moeten de redenen daarvoor worden aangegeven. Indien een stof of een mengsel niet is ingedeeld om een andere reden (bijvoorbeeld vanwege de technische onmogelijkheid om de gegevens te verkrijgen of omdat de gegevens geen uitsluitsel geven), moet dit ook duidelijk worden vermeld op het veiligheidsinformatieblad.
Sommige eigenschappen, zoals bioaccumulatie, persistentie en afbreekbaarheid, zijn specifiek voor een bepaalde stof, en voor zover beschikbaar en relevant moet die informatie worden verstrekt voor elke desbetreffende stof in het mengsel (d.w.z. die welke moeten worden vermeld in rubriek 3 van het veiligheidsinformatieblad en gevaarlijk zijn voor het milieu of PBT/zPzB-stoffen zijn). Er moet ook informatie worden verstrekt over gevaarlijke omzettingsproducten die ontstaan bij de afbraak van stoffen of mengsels.
De informatie in deze rubriek moet overeenkomen met de informatie die is verstrekt in de/het eventueel vereiste registratie en/of chemischeveiligheidsrapport en met de indeling van de stof of het mengsel.
Wanneer betrouwbare en relevante experimentele gegevens beschikbaar zijn, moeten die worden vermeld en gaan zij voor op informatie uit modellen.
12.1. Toxiciteit
Verstrek indien beschikbaar informatie over toxiciteit die gebaseerd is op gegevens van tests op waterorganismen en/of terrestrische organismen. Hieronder vallen relevante beschikbare gegevens over aquatische toxiciteit, zowel acuut als chronisch, voor vis, schaaldieren, algen en andere waterplanten. Vermeld voorts toxiciteitsgegevens over micro- en macro-organismen in de bodem en andere voor het milieu relevante organismen, zoals vogels, bijen en planten, voor zover deze beschikbaar zijn. Indien de stof of het mengsel remmende effecten op de activiteit van micro-organismen heeft, moet het mogelijke effect op rioolwaterzuiveringsinstallaties worden vermeld.
Wanneer geen experimentele gegevens beschikbaar zijn, moet de leverancier nagaan of betrouwbare en relevante informatie uit modellen kan worden verstrekt.
Voor registratieplichtige stoffen worden samenvattingen van de informatie die is afgeleid van de toepassing van de bijlagen VII tot en met XI bij deze verordening opgenomen.
12.2. Persistentie en afbreekbaarheid
Afbreekbaarheid is het vermogen van de stof of de relevante stoffen in een mengsel om in het milieu te worden afgebroken, hetzij langs biologische weg, hetzij via andere processen, zoals oxidatie of hydrolyse. Persistentie is het ontbreken van aangetoonde afbraak in de situaties die zijn omschreven in de punten 1.1.1 en 1.2.1 van bijlage XIII. Indien er testresultaten beschikbaar zijn die relevant zijn voor het beoordelen van de persistentie en de afbreekbaarheid, moeten die worden vermeld. Wanneer halveringstijden worden vermeld, moet worden verduidelijkt of deze betrekking hebben op mineralisatie of op primaire afbraak. Het vermogen van de stof of bepaalde stoffen in een mengsel om in rioolwaterzuiveringsinstallaties te worden afgebroken, moet eveneens worden vermeld.
```

### eu-reach-regulation-1907-2006 p-a4ae69ab529365ecac9676c7 (cited by lk-b118efd7-f82b-4a81-bd03-a8b344c7559a)

```text
Wanneer geen experimentele gegevens beschikbaar zijn, moet de leverancier nagaan of betrouwbare en relevante informatie uit modellen kan worden verstrekt.
Voor zover beschikbaar en relevant moet de informatie worden verstrekt voor elke individuele stof in het mengsel die overeenkomstig de voorschriften in rubriek 3 van het veiligheidsinformatieblad moet worden vermeld.
12.3. Bioaccumulatie
Bioaccumulatie is het vermogen van de stof of van bepaalde stoffen in een mengsel om zich in biota te accumuleren en uiteindelijk in de voedselketen te worden opgenomen. Testresultaten die relevant zijn voor het beoordelen van de bioaccumulatie moeten worden verstrekt, met vermelding van de verdelingscoëfficiënt octanol/water (Kow) en de bioconcentratiefactor (BCF), of van andere relevante parameters in verband met bioaccumulatie, indien beschikbaar.
Wanneer geen experimentele gegevens beschikbaar zijn, moet worden nagegaan of modelvoorspellingen kunnen worden verstrekt.
Voor zover beschikbaar en relevant moet de informatie worden verstrekt voor elke individuele stof in het mengsel die overeenkomstig de voorschriften in rubriek 3 van het veiligheidsinformatieblad moet worden vermeld.
12.4. Mobiliteit in de bodem
Mobiliteit in de bodem is het vermogen van de stof of de bestanddelen van een mengsel om, indien zij in het milieu terechtkomen, door natuurkrachten te worden getransporteerd naar het grondwater of tot op een afstand van de plaats waar zij zijn vrijgekomen. Vermeld indien beschikbaar de mogelijke mobiliteit in de bodem. Informatie over mobiliteit in de bodem kan worden verzameld uit relevante mobiliteitsgegevens zoals studies over adsorptie of uitspoeling, bekende of voorspelde verspreiding over milieucompartimenten, of oppervlaktespanning. Zo kan bijvoorbeeld de adsorptiecoëfficiënt van de bodem (Koc) worden voorspeld aan de hand van de Kow. Uitspoeling en mobiliteit kunnen met modellen worden voorspeld.
Voor zover beschikbaar en relevant moet de informatie worden verstrekt voor elke individuele stof in het mengsel die overeenkomstig de voorschriften in rubriek 3 van het veiligheidsinformatieblad moet worden vermeld.
12.5. Resultaten van PBT- en zPzB-beoordeling
Indien een chemischeveiligheidsrapport vereist is, moeten de resultaten van de PBT- en zPzB-beoordeling als vermeld in het chemischeveiligheidsrapport worden verstrekt.
12.6. Hormoonontregelende eigenschappen
Vermeld voor de stoffen waarvan in punt 2.3 is vastgesteld dat zij hormoonontregelende eigenschappen hebben, informatie over schadelijke milieueffecten van die hormoonontregelende eigenschappen, voor zover beschikbaar. Die informatie moet bestaan uit korte samenvattingen van de informatie die voortvloeit uit de toepassing van de beoordelingscriteria in de desbetreffende verordeningen (Verordeningen ((EG) nr. 1907/2006, (EU) 2017/2100 en (EU) 2018/605) en die relevant is voor de beoordeling van hormoonontregelende eigenschappen voor het milieu.
12.7. Andere schadelijke effecten
Vermeld indien beschikbaar informatie over andere schadelijke milieueffecten, bijvoorbeeld het milieutraject (blootstelling), vermogen tot vorming van fotochemische ozon, ozonafbrekend vermogen of aardopwarmingspotentieel.
13. RUBRIEK 13: Instructies voor verwijdering
Deze rubriek van het veiligheidsinformatieblad bevat informatie over een passend afvalbeheer voor de stof of het mengsel en/of de recipiënt om de lidstaat waar het veiligheidsinformatieblad wordt verstrekt te helpen om veilige en milieuvriendelijke afvalbeheersopties vast te stellen die in overeenstemming zijn met de vereisten van Richtlijn 2008/98/EG van het Europees Parlement en de Raad ( 40 ). De informatie in rubriek 8 moet worden aangevuld met relevante informatie voor de veiligheid van personen die het afval verwijderen of verwerken.
Indien een chemischeveiligheidsrapport vereist is en een analyse van de afvalfase is uitgevoerd, moet de informatie over afvalbeheermaatregelen overeenstemmen met het geïdentificeerde gebruik in het chemischeveiligheidsrapport en de blootstellingsscenario’s van het chemischeveiligheidsrapport als beschreven in de bijlage bij het veiligheidsinformatieblad.
13.1. Afvalverwerkingsmethoden
Dit punt van het veiligheidsinformatieblad:
```

### eu-reach-regulation-1907-2006 p-11c76841433d476c57d25e21 (context by lk-b118efd7-f82b-4a81-bd03-a8b344c7559a)

```text
a)
specificeert afvalverwerkingsrecipiënten en -methoden, met inbegrip van de passende afvalverwerkingsmethoden voor zowel de stof en het mengsel als de verontreinigde verpakking (bijvoorbeeld verbranding, recycling, storten);
b)
specificeert de fysische/chemische eigenschappen die van invloed kunnen zijn op de afvalverwerkingsopties;
c)
ontmoedigt de lozing van afvalwater in het milieu;
d)
vermeldt in voorkomend geval speciale voorzorgsmaatregelen voor een aanbevolen afvalverwerkingsoptie.
Er wordt verwezen naar eventuele bepalingen van de Unie inzake afval; indien deze ontbreken, wordt verwezen naar relevante nationale of regionale bepalingen.
14. RUBRIEK 14: Informatie met betrekking tot het vervoer
Vermeld in deze rubriek van het veiligheidsinformatieblad essentiële informatie over de indeling voor het vervoer/de verzending over de weg, per spoor, over zee, via de binnenwateren of via de lucht van in rubriek 1 vermelde stoffen of mengsels. Wanneer deze informatie niet beschikbaar is of niet relevant is, moet dat worden vermeld.
Verstrek in deze rubriek in voorkomend geval informatie over de transportclassificatie voor elk van de volgende internationale overeenkomsten waarmee uitvoering wordt gegeven aan de modelreglementen van de VN voor specifieke vervoerswijzen: de Overeenkomst betreffende het internationale vervoer van gevaarlijke goederen over de weg (ADR), het Reglement betreffende het internationale spoorwegvervoer van gevaarlijke goederen (RID) en het Europees Verdrag inzake het internationale vervoer van gevaarlijke goederen over de binnenwateren (ADN), die alle drie ten uitvoer zijn gelegd bij Richtlijn 2008/68/EG van het Europees Parlement en de Raad ( 41 ), alsook de International Maritime Dangerous Goods (IMDG) Code ( 42 ) voor het vervoer van verpakte goederen en de desbetreffende IMO-codes voor het vervoer van bulkgoederen over zee ( 43 ), en de Technische instructies voor de veiligheid van het luchtvervoer van gevaarlijke goederen (ICAO TI) ( 44 ).
14.1. VN-nummer of ID-nummer
Verstrek het VN-nummer of het ID-nummer (d.w.z. het uit vier cijfers bestaande identificatienummer van de stof, het mengsel of het voorwerp, voorafgegaan door de letters “VN” of “ID”) van de modelreglementen van de VN, de IMDG, de ADR, het RID, het ADN of de ICAO TI.
14.2. Juiste ladingnaam overeenkomstig de modelreglementen van de VN
Verstrek de juiste ladingnaam overeenkomstig kolom 2 (“Naam en beschrijving”) van tabel A van hoofdstuk 3.2 (Lijst van gevaarlijke goederen) van de modelreglementen van de VN, in de ADR, in het RID en in de tabellen A en C van hoofdstuk 3.2 van het ADN in voorkomend geval aangevuld met de technische benaming tussen haakjes, tenzij die in punt 1.1 als productidentificatie is vermeld. Als het VN-nummer en de juiste ladingnaam in verschillende vervoerswijzen ongewijzigd blijven, hoeft deze informatie niet te worden herhaald. Wat het zeevervoer betreft, moet in voorkomend geval naast de juiste ladingnaam de technische benaming worden aangegeven van te vervoeren goederen die onder de IMDG-code vallen.
14.3. Transportgevarenklasse(n)
Vermeld de transportgevarenklasse (en secundaire risico’s) waarin de stoffen of de mengsels overeenkomstig de modelreglementen van de VN zijn ingedeeld op grond van het belangrijkste gevaar dat zij inhouden. Vermeld bij vervoer over land de transportgevarenklasse (en secundaire risico’s) waarin de stoffen of de mengsels overeenkomstig de ADR, het RID en het ADN zijn ingedeeld op grond van het belangrijkste gevaar dat zij inhouden.
14.4. Verpakkingsgroep
Vermeld in voorkomend geval het verpakkingsgroepnummer overeenkomstig de modelreglementen van de VN, zoals vereist door de modelreglementen van de VN, de ADR, het RID en het ADN. Het verpakkingsgroepnummer wordt aan bepaalde stoffen toegekend afhankelijk van de ernst van het gevaar dat zij inhouden.
```

### eu-reach-regulation-1907-2006 p-cbffb5f457b22c7c3009a9e7 (cited by lk-b118efd7-f82b-4a81-bd03-a8b344c7559a, lk-b69d8a60-91d3-4c56-bbcd-4b8ee50f6d41, lk-bab95e9a-bd04-452a-8da5-d61079ef3482, lk-bc51185e-f36e-4e79-845f-7704a932bf07, lk-bc51185e-f36e-4e79-845f-7704a932bf08, lk-bc51185e-f36e-4e79-845f-7704a932bf09, lk-bc7a8418-d815-43d9-a866-c7b5ca1bce2a)

```text
02006R1907 — NL — 22.06.2026 — 069.002
Onderstaande tekst dient louter ter informatie en is juridisch niet bindend. De EU-instellingen zijn niet aansprakelijk voor de inhoud. Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek. Deze officiële versies zijn rechtstreeks toegankelijk via de links in dit document
►B
▼C1
VERORDENING (EG) Nr. 1907/2006 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 18 december 2006
inzake de registratie en beoordeling van en de autorisatie en beperkingen ten aanzien van chemische stoffen (REACH), tot oprichting van een Europees Agentschap voor chemische stoffen, houdende wijziging van Richtlijn 1999/45/EG en houdende intrekking van Verordening (EEG) nr. 793/93 van de Raad en Verordening (EG) nr. 1488/94 van de Commissie alsmede Richtlijn 76/769/EEG van de Raad en de Richtlijnen 91/155/EEG, 93/67/EEG, 93/105/EG en 2000/21/EG van de Commissie
(Voor de EER relevante tekst)
▼B
(PB L 396 van 30.12.2006, blz. 1)
Gewijzigd bij:
Publicatieblad
nr.
blz.
datum
M1
VERORDENING (EG) Nr. 1354/2007 VAN DE RAAD van 15 november 2007
L 304
1
22.11.2007
```

### eu-reach-regulation-1907-2006 p-b3cd4f746183c5f904dffe22 (cited by lk-b118efd7-f82b-4a81-bd03-a8b344c7559a, lk-b69d8a60-91d3-4c56-bbcd-4b8ee50f6d41, lk-bab95e9a-bd04-452a-8da5-d61079ef3482, lk-bc51185e-f36e-4e79-845f-7704a932bf07, lk-bc51185e-f36e-4e79-845f-7704a932bf08, lk-bc51185e-f36e-4e79-845f-7704a932bf09, lk-bc7a8418-d815-43d9-a866-c7b5ca1bce2a)

```text
►M2
VERORDENING (EG) Nr. 987/2008 VAN DE COMMISSIE van 8 oktober 2008
L 268
14
9.10.2008
►M3
VERORDENING (EG) Nr. 1272/2008 VAN HET EUROPEES PARLEMENT EN DE RAAD van 16 december 2008
L 353
1
31.12.2008
►M4
VERORDENING (EG) Nr. 134/2009 VAN DE COMMISSIE van 16 februari 2009
L 46
3
17.2.2009
►M5
VERORDENING (EG) Nr. 552/2009 VAN DE COMMISSIE van 22 juni 2009
L 164
7
26.6.2009
```

### eu-reach-regulation-1907-2006 p-c5f016de1d8ba74d625c246d (context by lk-b118efd7-f82b-4a81-bd03-a8b344c7559a, lk-bab95e9a-bd04-452a-8da5-d61079ef3482, lk-bc51185e-f36e-4e79-845f-7704a932bf07, lk-bc51185e-f36e-4e79-845f-7704a932bf08, lk-bc51185e-f36e-4e79-845f-7704a932bf09, lk-bc7a8418-d815-43d9-a866-c7b5ca1bce2a)

```text
►M54
VERORDENING (EU) 2019/1148 VAN HET EUROPEES PARLEMENT EN DE RAAD van 20 juni 2019
L 186
1
11.7.2019
►M55
VERORDENING (EU) 2019/1691 VAN DE COMMISSIE van 9 oktober 2019
L 259
9
10.10.2019
►M56
RERORDENING (EU) 2020/171 VAN DE COMMISSIE van 6 februari 2020
L 35
1
7.2.2020
►M57
VERORDENING (EU) 2020/507 VAN DE COMMISSIE van 7 april 2020
L 110
1
8.4.2020
```

### eu-reach-regulation-1907-2006 p-046756fe7e69ca2ea27adec8 (cited by lk-b118efd7-f82b-4a81-bd03-a8b344c7559a, lk-bab95e9a-bd04-452a-8da5-d61079ef3482, lk-bc51185e-f36e-4e79-845f-7704a932bf07, lk-bc51185e-f36e-4e79-845f-7704a932bf08, lk-bc51185e-f36e-4e79-845f-7704a932bf09, lk-bc7a8418-d815-43d9-a866-c7b5ca1bce2a)

```text
►M58
VERORDENING (EU) 2020/878 VAN DE COMMISSIE van 18 juni 2020
L 203
28
26.6.2020
►M59
VERORDENING (EU) 2020/1149 VAN DE COMMISSIE van 3 augustus 2020
L 252
24
4.8.2020
►M60
VERORDENING (EU) 2020/2081 VAN DE COMMISSIE van 14 december 2020
L 423
6
15.12.2020
►M61
VERORDENING (EU) 2020/2096 VAN DE COMMISSIE van 15 december 2020
L 425
3
16.12.2020
```

### eu-reach-regulation-1907-2006 p-8e3641eeb011bb1cc2600dd3 (context by lk-b118efd7-f82b-4a81-bd03-a8b344c7559a, lk-bab95e9a-bd04-452a-8da5-d61079ef3482, lk-bc51185e-f36e-4e79-845f-7704a932bf07, lk-bc51185e-f36e-4e79-845f-7704a932bf08, lk-bc51185e-f36e-4e79-845f-7704a932bf09, lk-bc7a8418-d815-43d9-a866-c7b5ca1bce2a)

```text
►M62
VERORDENING (EU) 2020/2160 VAN DE COMMISSIE van 18 december 2020
L 431
38
21.12.2020
►M63
VERORDENING (EU) 2021/57 VAN DE COMMISSIE van 25 januari 2021
L 24
19
26.1.2021
►M64
VERORDENING (EU) 2021/979 VAN DE COMMISSIE van 17 juni 2021
L 216
121
18.6.2021
►M65
VERORDENING (EU) 2021/1199 VAN DE COMMISSIE van 20 juli 2021
L 259
1
21.7.2021
```

### eu-reach-regulation-1907-2006 p-24609967f83c1cfcca4b56ac (context by lk-b362e9cb-7eab-4790-8d81-5d6ef8d5f04b)

```text
Artikel 30
Gezamenlijk gebruik van gegevens
1.
Voordat proeven worden uitgevoerd om aan de informatie-eisen voor registratie te voldoen, informeert een SIEF-deelnemer bij zijn SIEF of een relevant onderzoek reeds beschikbaar is. Indien binnen het SIEF een relevant onderzoek op basis van proeven op gewervelde dieren beschikbaar is, verzoekt een SIEF-deelnemer om het verslag van dat onderzoek. Indien binnen het SIEF een relevant onderzoek beschikbaar is waarbij geen proeven op gewervelde dieren zijn verricht, kan een SIEF-deelnemer om het verslag van dat onderzoek verzoeken.
Binnen één maand na het verzoek verstrekt de eigenaar van het onderzoek de deelnemers die een verzoek hebben ingediend een bewijs van de gemaakte kosten. De deelnemer(s) en de eigenaar stellen alles in het werk om ervoor te zorgen dat de kosten van het gezamenlijke gebruik van de informatie op een billijke, transparante en niet-discriminerende wijze worden vastgesteld. Hiervoor kunnen richtsnoeren voor kostendeling op grond van bovengenoemde beginselen worden gevolgd die worden vastgesteld overeenkomstig artikel 77, lid 2, onder g). Indien zij daarover geen overeenstemming bereiken, worden de kosten gelijkelijk gedeeld. De eigenaar geeft binnen twee weken na ontvangst van de betaling toestemming om voor de registratie naar het volledige onderzoeksverslag te verwijzen. Registranten dienen enkel te delen in de kosten van de informatie die zij moeten indienen om aan hun registratie-eisen te voldoen.
2.
Indien een relevant op proeven gebaseerd onderzoek niet in het SIEF beschikbaar is, wordt er in elk SIEF slechts één onderzoek per informatie-eis uitgevoerd door een van zijn deelnemers, die namens de anderen optreedt. Zij nemen alle redelijke stappen om binnen de door het Agentschap gestelde termijn overeen te komen wie namens de andere deelnemers de proef moet uitvoeren en bij het Agentschap een onderzoekssamenvatting of uitgebreide onderzoekssamenvatting moet indienen. Indien er geen overeenstemming wordt bereikt bepaalt het Agentschap welke registrant of downstreamgebruiker de proef moet uitvoeren. Alle deelnemers aan het SIEF die een onderzoek behoeven, dragen bij aan de kosten van het onderzoek naar rato van het aantal deelnemende potentiële registranten. Deelnemers die het onderzoek niet zelf uitvoeren, hebben er recht op het volledige onderzoeksverslag te ontvangen binnen twee weken na betaling aan de deelnemer die het onderzoek heeft uitgevoerd.
3.
Indien de eigenaar van een onderzoek, als bedoeld in lid 1, op basis van proeven op gewervelde dieren, weigert een bewijs van de kosten van het onderzoek dan wel het onderzoeksverslag zelf te verstrekken aan een of meer andere deelnemers, kan hij zijn registratie niet verder afwikkelen totdat hij de informatie aan de andere deelnemer(s) verstrekt. De andere deelnemer(s) wikkelen de registratie verder af zonder aan de betrokken informatie-eis te voldoen, met vermelding van de reden hiervoor in het registratiedossier. Het onderzoek wordt niet herhaald, tenzij de eigenaar van die informatie dit niet aan hen heeft verstrekt binnen twaalf maanden na de datum van registratie van de andere deelnemer(s), en het Agentschap besluit dat de proef door hen moet worden herhaald. Indien een registratie met deze informatie echter al door een andere registrant is ingediend, geeft het Agentschap de andere deelnemer(s) de toestemming naar de informatie in diens registratiedossier(s) te verwijzen. De andere registrant kan een gelijk deel van de kosten eisen van de andere deelnemer(s), mits hij hen het volledige onderzoeksverslag ter beschikking stelt; het betrokken bedrag kan voor de nationale rechter worden gevorderd.
4.
Indien de eigenaar van een onderzoek, als bedoeld in lid 1, dat niet is gebaseerd op proeven op gewervelde dieren, weigert een bewijs van de kosten van het onderzoek dan wel het onderzoeksverslag zelf te verstrekken aan een of meer andere deelnemers, wikkelen de andere deelnemers van het SIEF de registratie verder af alsof er geen desbetreffend onderzoek in het SIEF beschikbaar is.
5.
Tegen de besluiten van het Agentschap overeenkomstig de leden 2 en 3 van dit artikel kan overeenkomstig de artikelen 91, 92 en 93 beroep worden ingesteld.
6.
Aan de eigenaar van het onderzoek die heeft geweigerd de kosten op te geven of het onderzoeksverslag te verstrekken, als bedoeld in lid 3 of lid 4, wordt een sanctie opgelegd overeenkomstig artikel 126.
TITEL IV
INFORMATIE IN DE TOELEVERINGSKETEN
```

### eu-reach-regulation-1907-2006 p-2c07e7517fbd8b506c025bb2 (cited by lk-b362e9cb-7eab-4790-8d81-5d6ef8d5f04b)

```text
Artikel 31
Voorschriften voor veiligheidsinformatiebladen
1.
De leverancier van een stof of ►M3 mengsel ◄ verstrekt de afnemer van de stof of het ►M3 mengsel ◄ een overeenkomstig bijlage II opgesteld veiligheidsinformatieblad:
▼M3
a)
indien een stof of mengsel voldoet aan de criteria voor indeling als gevaarlijk overeenkomstig Verordening (EG) nr. 1272/2008; of
▼C1
b)
indien de stof persistent, bioaccumulerend en toxisch, dan wel zeer persistent en sterk bioaccumulerend is volgens de criteria van bijlage XIII, of
c)
indien de stof om andere dan de onder a) en b) genoemde redenen is opgenomen in de overeenkomstig artikel 59, lid 1, opgestelde lijst.
2.
Elke actor in de toeleveringsketen die krachtens artikel 14 of 37 voor een stof een chemischeveiligheidsbeoordeling moet uitvoeren, zorgt ervoor dat de informatie in het veiligheidsinformatieblad overeenkomt met de informatie in die beoordeling. Indien het veiligheidsinformatieblad voor een ►M3 mengsel ◄ wordt opgesteld en de actor in de toeleveringsketen voor dat ►M3 mengsel ◄ een chemischeveiligheidsbeoordeling heeft uitgevoerd, volstaat het dat de informatie in het veiligheidsinformatieblad overeenkomt met het chemischeveiligheidsrapport voor het ►M3 mengsel ◄ in plaats van met het chemischeveiligheidsrapport voor elke stof in het ►M3 mengsel ◄ .
▼M3
3.
De leverancier verstrekt de afnemer op diens verzoek een overeenkomstig bijlage II opgesteld veiligheidsinformatieblad wanneer een mengsel overeenkomstig de titels I en II van Verordening (EG) nr. 1272/2008 niet aan de criteria voor indeling als gevaarlijk voldoet, maar:
▼C8
a)
in een afzonderlijke concentratie van ≥ 0,1 gewichtsprocent voor niet-gasvormige mengsels en ≥ 0,2 volumeprocent voor gasvormige mengsels ten minste één stof bevat met gevaarlijke preparaten voor de gezondheid of het milieu; of
```

### eu-reach-regulation-1907-2006 p-a3c7d6537782822f2fabb8b0 (cited by lk-b362e9cb-7eab-4790-8d81-5d6ef8d5f04b)

```text
▼M3
b)
in een afzonderlijke concentratie van ≥ 0,1 gewichtsprocent voor niet-gasvormige mengsels ten minste één stof bevat die kankerverwekkend van categorie 2, giftig voor de voortplanting van categorie 1A, 1B en 2, gevoelig voor de huid categorie 1 is, effecten op of via lactatie heeft, dan wel persistent, bioaccumulerend en toxisch (PBT) is volgens de criteria van bijlage XIII, of zeer persistent en sterk bioaccumulerend (zPzB) is volgens de criteria van bijlage XIII, of om andere dan de onder a) genoemde redenen is opgenomen in de overeenkomstig artikel 59, lid 1, opgestelde lijst,; of
c)
een stof bevat waarvoor in de Gemeenschap grenzen voor de blootstelling op het werk zijn.
4.
Het veiligheidsinformatieblad dient niet te worden verstrekt voor aan het grote publiek aangeboden of verkochte gevaarlijke stoffen of mengsels die vergezeld gaan van voldoende informatie om gebruikers in staat te stellen de nodige maatregelen op het gebied van de bescherming van de gezondheid, de veiligheid en het milieu te nemen, tenzij een downstreamgebruiker of distributeur daarom vraagt.
▼C1
5.
Het veiligheidsinformatieblad wordt verstrekt in een officiële taal van de lidstaat (lidstaten) waar de stof of het ►M3 mengsel ◄ in de handel wordt gebracht, tenzij door de betrokken lidstaat (lidstaten) anders wordt bepaald.
6.
Het veiligheidsinformatieblad wordt van een datum voorzien en bevat de volgende rubrieken:
1.
identificatie van de stof of het ►M3 mengsel ◄ en van de onderneming;
2.
identificatie van de gevaren;
3.
samenstelling en informatie over de bestanddelen;
4.
eerstehulpmaatregelen;
```

### eu-reach-regulation-1907-2006 p-6f06b49443e3e56821b12955 (context by lk-b362e9cb-7eab-4790-8d81-5d6ef8d5f04b)

```text
de stof is in de Gemeenschap, of in de landen die op 1 januari 1995, 1 mei 2004, 1 januari 2007 of op 1 juli 2013 tot de Europese Unie zijn toegetreden, in de handel gebracht door de fabrikant of importeur vóór de inwerkingtreding van deze verordening en zij werd beschouwd als een stof waarvan kennisgeving was gedaan overeenkomstig het eerste streepje van artikel 8, lid 1, van Richtlijn 67/548/EEG, in de versie van artikel 8, lid 1, die voortvloeit uit de wijziging aangebracht bij Richtlijn 79/831/EEG, maar de stof voldoet niet aan de definitie van een polymeer zoals bepaald in de onderhavige verordening, mits dit door de fabrikant of importeur met schriftelijke bewijsstukken kan worden gestaafd, waaronder bewijsstukken waaruit blijkt dat de stof door enige fabrikant of importeur in de handel is gebracht tussen 18 september 1981 en 31 oktober 1993 (laatste dag inbegrepen);
▼C1
21.
„aangemelde stof”: een stof waarvan kennisgeving is gedaan en die in de handel kan worden gebracht overeenkomstig Richtlijn 67/548/EEG;
22.
„onderzoek en ontwikkeling gericht op producten en procedés”: elke wetenschappelijke ontwikkeling in verband met de ontwikkeling van een product, de verdere ontwikkeling van een stof, als zodanig, in ►M3 mengsels ◄ of in voorwerpen, waarbij proefinstallaties of productie-experimenten worden gebruikt om het productieprocedé te ontwikkelen en/of de toepassingsgebieden van de stof te testen;
23.
„wetenschappelijk onderzoek en wetenschappelijke ontwikkeling”: elke wetenschappelijke proefneming, analyse of chemisch onderzoek uitgevoerd onder gecontroleerde omstandigheden in een hoeveelheid van minder dan 1 ton per jaar;
24.
„gebruik”: elke vorm van verwerking, formulering, verbruik, opslag, bewaring, behandeling, overbrenging in recipiënten, overbrenging van de ene recipiënt naar de andere, vermenging, vervaardiging van een voorwerp of elke andere gebruikmaking;
25.
„eigen gebruik van de registrant”: industrieel of beroepsmatig gebruik door de registrant;
26.
„geïdentificeerd gebruik”: gebruik van een stof als zodanig of in een ►M3 mengsel ◄ , of gebruik van een ►M3 mengsel ◄ , dat door een actor in de toeleveringsketen wordt beoogd, met inbegrip van zijn eigen gebruik, of waarvan hij door een directe downstreamgebruiker schriftelijk op de hoogte is gesteld;
27.
„volledig onderzoeksverslag”: een volledige, alomvattende beschrijving van de wijze waarop de gegevens zijn verkregen. Dit omvat het volledige wetenschappelijke artikel, zoals in de literatuur gepubliceerd, waarin het uitgevoerde onderzoek wordt beschreven, of het volledige door het testlaboratorium opgestelde verslag waarin het uitgevoerde onderzoek wordt beschreven;
28.
„uitgebreide onderzoekssamenvatting”: een gedetailleerde samenvatting van de doelstellingen, methoden, resultaten en conclusies van een volledig onderzoeksverslag waarin voldoende informatie wordt gegeven om een onafhankelijke beoordeling van de studie mogelijk te maken, waarbij de noodzaak om het volledige onderzoeksverslag te raadplegen tot een minimum wordt beperkt;
29.
„onderzoekssamenvatting”: een samenvatting van de doelstellingen, methoden, resultaten en conclusies van een volledig onderzoeksverslag die voldoende informatie verstrekt voor beoordeling van de relevantie van de bij het onderzoek behorende studie;
```

### eu-reach-regulation-1907-2006 p-2e4a24c202e00d56f870bdd5 (cited by lk-b362e9cb-7eab-4790-8d81-5d6ef8d5f04b)

```text
30.
„per jaar”: per kalenderjaar, tenzij anders is bepaald. Voor geleidelijk geïntegreerde stoffen die al ten minste drie opeenvolgende jaren zijn geïmporteerd of gefabriceerd, worden de hoeveelheden per jaar berekend op basis van de gemiddelde productie- of invoervolumes gedurende de drie voorafgaande kalenderjaren;
31.
„beperking”: elke voorwaarde voor of elk verbod op de vervaardiging, het gebruik of het in de handel brengen;
32.
„leverancier van een stof of een ►M3 mengsel ◄ ”: fabrikant, importeur, downstreamgebruiker of distributeur die een stof, als zodanig of in een ►M3 mengsel ◄ , of een ►M3 mengsel ◄ in de handel brengt;
33.
„leverancier van een voorwerp”: een producent of importeur van een voorwerp, een distributeur of andere actor in de toeleveringsketen die een voorwerp op de markt brengt;
34.
„afnemer van een stof of een ►M3 mengsel ◄ ”: downstreamgebruiker of distributeur aan wie een stof of een ►M3 mengsel ◄ geleverd wordt;
35.
„afnemer van een voorwerp”: industrieel of beroepsmatig gebruiker, of distributeur, aan wie een voorwerp wordt geleverd; consumenten zijn geen afnemers van een voorwerp;
36.
„kleine en middelgrote ondernemingen”: kleine en middelgrote ondernemingen volgens de definitie in de Aanbeveling van de Commissie van 6 mei 2003 betreffende de definitie van kleine, middelgrote en micro-ondernemingen ( 13 );
37.
„blootstellingsscenario”: de reeks voorwaarden, met inbegrip van operationele voorwaarden en risicobeheersmaatregelen, waarin wordt beschreven hoe de stof wordt vervaardigd of gedurende de levenscyclus wordt gebruikt en hoe de fabrikant of importeur de blootstelling van mens en milieu beheerst of downstreamgebruikers aanbeveelt deze te beheersen. Deze blootstellingsscenario's kunnen, naargelang het geval, één specifiek proces of gebruik, dan wel meerdere processen of gebruiken betreffen;
38.
„gebruiks- en blootstellingscategorie”: blootstellingsscenario dat een groot aantal verschillende processen of gebruiken omvat, waarbij tenminste een korte, algemene gebruiksbeschrijving van de processen of toepassingen wordt gegeven;
39.
„stof die in de natuur voorkomt”: van nature voorkomende stof als zodanig, onbewerkt of enkel bewerkt met de hand, met mechanische hulpmiddelen of met behulp van de zwaartekracht; door oplossing in water, door extractie met water, door stoomdistillatie, door flotatie of door verhitting uitsluitend om water te onttrekken, of die met enig hulpmiddel aan de lucht wordt onttrokken;
```

### eu-reach-regulation-1907-2006 p-676667944185de7107e5e85a (context by lk-b362e9cb-7eab-4790-8d81-5d6ef8d5f04b)

```text
40.
„niet chemisch gewijzigde stof”: stof waarvan de chemische structuur ongewijzigd blijft ook al heeft hij een chemisch proces, een chemische behandeling of een fysische mineralogische transformatie ondergaan, bijvoorbeeld ter verwijdering van onzuiverheden;
41.
„metaallegering”: een macroscopisch homogeen metaal dat bestaat uit twee of meer chemische elementen die dusdanig met elkaar zijn verbonden dat zij niet vlot via mechanische middelen kunnen worden gescheiden.
```

### eu-reach-regulation-1907-2006 p-e5d0a9e4b11877d83c9fb178 (context by lk-b362e9cb-7eab-4790-8d81-5d6ef8d5f04b)

```text
5.
brandbestrijdingsmaatregelen;
6.
maatregelen bij accidenteel vrijkomen van de stof of het ►M3 mengsel ◄ ;
7.
hantering en opslag;
8.
maatregelen ter beheersing van blootstelling/persoonlijke bescherming;
9.
fysische en chemische eigenschappen;
10.
stabiliteit en reactiviteit;
11.
toxicologische informatie;
12.
ecologische informatie;
13.
instructies voor verwijdering;
14.
informatie met betrekking tot het vervoer;
```

### eu-reach-regulation-1907-2006 p-c104dc3a25c3c7fa91c1b676 (cited by lk-b362e9cb-7eab-4790-8d81-5d6ef8d5f04b)

```text
15.
wettelijk verplichte informatie;
16.
overige informatie.
7.
Alle actoren in de toeleveringsketen die overeenkomstig artikel 14 of 37 een chemischveiligheidsrapport moeten opstellen, nemen de relevante blootstellingsscenario's (met inbegrip van de gebruiks- en de blootstellingscategorieën, naargelang het geval) op in een bijlage bij het veiligheidsinformatieblad met de geïdentificeerde vormen van gebruik, waarin de specifieke omstandigheden zijn opgenomen die uit de toepassing van bijlage XI, punt 3, voortvloeien.
Elke downstreamgebruiker neemt de relevante blootstellingsscenario's op en gebruikt andere relevante informatie uit het hem verstrekte veiligheidsinformatieblad bij het opstellen van zijn eigen veiligheidsinformatieblad voor geïdentificeerde vormen van gebruik.
Elke distributeur verstrekt relevante blootstellingsscenario's en gebruikt andere relevante informatie uit het hem verstrekte veiligheidsinformatieblad bij het opstellen van zijn eigen veiligheidsinformatieblad voor vormen van gebruik waarvoor hij overeenkomstig artikel 37, lid 2, informatie heeft verstrekt.
▼M3
8.
Een veiligheidsinformatieblad wordt gratis op papier of elektronisch verstrekt uiterlijk op de datum waarop de stof of het mengsel voor het eerst is geleverd.;
▼C1
9.
De leveranciers passen het onverwijld aan in de volgende gevallen:
a)
zodra er nieuwe informatie die van invloed kan zijn op de risicobeheersmaatregelen of nieuwe informatie over de gevaren beschikbaar komt;
b)
zodra een autorisatie is verleend of geweigerd;
c)
zodra een beperking is opgelegd.
```

### eu-reach-regulation-1907-2006 p-3322fd2f0a6771672b0a6645 (context by lk-b362e9cb-7eab-4790-8d81-5d6ef8d5f04b)

```text
De nieuwe gedagtekende versie van de informatie, voorzien van de vermelding „Herziening van ... (datum)”, wordt gratis op papier of elektronisch verstrekt aan alle eerdere afnemers aan wie zij de stof of het ►M3 mengsel ◄ in de voorafgaande twaalf maanden hebben geleverd. Elke aanpassing na de registratie bevat het registratienummer.
▼M3
10.
Indien stoffen in de periode tussen de inwerkingtreding van Verordening (EG) nr. 1272/2008 en 1 december 2010 overeenkomstig die verordening worden ingedeeld, kan die indeling samen met de indeling overeenkomstig Richtlijn 67/548/EEG in het veiligheidsinformatieblad worden opgenomen.
Van 1 december 2010 tot 1 juni 2015 wordt in de veiligheidsinformatiebladen voor stoffen zowel de indeling overeenkomstig Richtlijn 67/548/EEG als die overeenkomstig Verordening (EG) nr. 1272/2008 vermeld.
Indien mengsels in de periode tussen de inwerkingtreding van Verordening (EG) nr. 1272/2008 en 1 juni 2015 overeenkomstig die verordening worden ingedeeld, kan die indeling samen met de indeling overeenkomstig Richtlijn 1999/45/EG in het veiligheidsinformatieblad worden opgenomen. Tot 1 juni 2015 wordt de indeling van stoffen of mengsels die zowel ingedeeld als geëtiketteerd zijn overeenkomstig Verordening (EG) nr. 1272/2008 evenwel samen met de indeling van de stof, het mengsel of de bestanddelen daarvan overeenkomstig Richtlijn 67/548/EEG, respectievelijk Richtlijn 1999/45/EG in het veiligheidsinformatieblad opgenomen.
▼C1
```

### eu-clp-regulation-1272-2008 p-3cd9bb09d59659049b69704d (context by lk-b362e9cb-7eab-4790-8d81-5d6ef8d5f04b, lk-b85fd7a6-dd4a-4666-b844-9e7457226bc0)

```text
indien de stof als in geslachtscellen mutagene stof van categorie 2 wordt ingedeeld of er op grond van het onderzoek of de onderzoeken bij herhaalde toediening aanwijzingen zijn dat de stof hyperplasie en/of preneoplastisch letsel kan induceren.”;
c) in kolom 2 wordt de tweede alinea van punt 8.9.1 vervangen door:
„Indien de stof als in geslachtscellen mutagene stof van categorie 1A of 1B wordt ingedeeld, geldt als standaard het vermoeden dat een genotoxisch mechanisme voor kankerverwekkendheid waarschijnlijk is. In dat geval zal een test naar kankerverwekkendheid normaliter niet vereist zijn.”.
15) In bijlage XIII, punt 1.3, worden het tweede en derde streepje, vervangen door:
— „—
de stof als kankerverwekkend (categorie 1A of 1B), mutageen in geslachtscellen (categorie 1A of 1B), of giftig voor de voortplanting (categorie 1A, 1B of 2) is ingedeeld, of
—
— er andere aanwijzingen voor chronische toxiciteit zijn, zoals aangegeven door de indelingen STOT (herhaalde blootstelling), categorie 1 (oraal, dermaal, inademing van gassen/dampen, inademing van stofdeeltjes/nevel/rook) of categorie 2 (oraal, dermaal, inademing van gassen/dampen, inademing van stofdeeltjes/nevel/rook) volgens Verordening (EG) nr. 1272/2008.”.
16) In de tabel van bijlage XVII, „Benaming van de stof of van de groepen van stoffen of van het preparaat” wordt als volgt gewijzigd:
a) vermelding 3 wordt vervangen door:
„3. Vloeibare stoffen of mengsels die overeenkomstig Richtlijn 1999/45/EG als gevaarlijk worden beschouwd of waarvoor de criteria van een of meer van de volgende gevarenklassen of categorieën van bijlage I bij Verordening (EG) nr. 1272/2008 vervuld zijn:
a) de gevarenklassen 2.1 tot en met 2.4, 2.6 en 2.7, 2.8 typen A en B, 2.9, 2.10, 2.12, 2.13 categorieën 1 en 2, 2.14 categorieën 1 en 2, en 2.15 typen A tot en met F;
b) de gevarenklassen 3.1 tot en met 3.6, 3.7 schadelijke effecten op de seksuele functie en de vruchtbaarheid of de ontwikkeling, 3.8 andere effecten dan een narcotische werking, 3.9 en 3.10;
c) gevarenklasse 4.1;
d) gevarenklasse 5.1.”;
b) vermelding 40 wordt vervangen door:
„40. Stoffen die zijn ingedeeld als ontvlambare gassen van categorie 1 of 2, ontvlambare vloeistoffen van categorie 1, 2 of 3, ontvlambare vaste stoffen van categorie 1 of 2, stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen van categorie 1, 2 of 3, pyrofore vloeistoffen van categorie 1 of pyrofore vaste stoffen van categorie 1, ongeacht of zij in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 zijn opgenomen.”.
```

### eu-clp-regulation-1272-2008 p-3b756b376540ea2314d4a727 (cited by lk-b362e9cb-7eab-4790-8d81-5d6ef8d5f04b, lk-b85fd7a6-dd4a-4666-b844-9e7457226bc0)

```text
Artikel 59
Wijziging van Verordening (EG) Nr. 1907/2006 vanaf 1 juni 2015
Verordening (EG) nr. 1907/2006 zal met ingang van 1 juni 2015 als volgt gewijzigd worden:
1) Artikel 14, lid 2, wordt vervangen door:
„2.
De chemische veiligheidsbeoordeling overeenkomstig lid 1 is niet verplicht voor een stof die aanwezig is in een preparaat indien de concentratie van die stof in het preparaat lager is dan:
a) de ondergrens van artikel 11, lid 3, van Verordening (EG) nr. 1272/2008,
b) 0,1 gewichtsprocent (g/g) indien de stof aan de criteria in bijlage XIII van deze verordening voldoet.”.
2) Artikel 31 wordt als volgt gewijzigd:
a) lid 1, onder a), wordt vervangen door:
„a)
indien een stof of mengsel voldoet aan de criteria voor indeling als gevaarlijk overeenkomstig Verordening (EG) nr. 1272/2008; of”;
b) lid 3 wordt vervangen door:
„3.
De leverancier verstrekt de afnemer op diens verzoek een overeenkomstig bijlage II opgesteld veiligheidsinformatieblad wanneer een mengsel overeenkomstig de titels I en II van Verordening (EG) nr. 1272/2008 niet aan de criteria voor indeling als gevaarlijk voldoet, maar:
▼C9
a) in een afzonderlijke concentratie van ≥ 1 gewichtsprocent voor niet-gasvormige mengsels en ≥ 0,2 volumeprocent voor gasvormige mengsels ten minste één stof bevat die gevaren voor de gezondheid van de mens of voor het milieu inhoudt; of
▼B
b) in een afzonderlijke concentratie van ≥ 0,1 gewichtsprocent voor niet-gasvormige mengsels ten minste één stof bevat die kankerverwekkend van categorie 2, giftig voor de voortplanting van categorie 1A, 1B en 2, gevoelig voor de huid categorie 1 is, effecten op of via lactatie heeft, dan wel persistent, bioaccumulerend en toxisch (PBT) is volgens de criteria van bijlage XIII, of zeer persistent en sterk bioaccumulerend (zPzB) is volgens de criteria van bijlage XIII, of om andere dan de onder a) genoemde redenen is opgenomen in de overeenkomstig artikel 59, lid 1, opgestelde lijst,; of
c) een stof bevat waarvoor in de Gemeenschap grenzen voor de blootstelling op het werk zijn.”;
```

### eu-clp-regulation-1272-2008 p-533c4bf280d2c64e3ed39a0a (cited by lk-b362e9cb-7eab-4790-8d81-5d6ef8d5f04b, lk-b85fd7a6-dd4a-4666-b844-9e7457226bc0)

```text
c) lid 4 wordt vervangen door:
„4.
Het veiligheidsinformatieblad dient niet te worden verstrekt voor aan het grote publiek aangeboden of verkochte gevaarlijke stoffen of mengsels die vergezeld gaan van voldoende informatie om gebruikers in staat te stellen de nodige maatregelen op het gebied van de bescherming van de gezondheid, de veiligheid en het milieu te nemen, tenzij een downstreamgebruiker of distributeur daarom vraagt.”.
3) Artikel 56, lid 6, onder b), wordt vervangen door:
„b)
onder de in artikel 11, lid 3, van Verordening (EG) nr. 1272/2008 vermelde grenzen voor indeling van het mengsel als gevaarlijk, wat betreft alle overige stoffen.”.
4) In artikel 65 worden de woorden „en Richtlijn 1999/45/EG” geschrapt.
5) Bijlage II wordt als volgt gewijzigd:
a) punt 1.1 wordt vervangen door:
„1.1. Identificatie van de stof of het mengsel
De voor de identificatie van een stof gebruikte naam moet gelijk zijn aan de naam op het etiket overeenkomstig artikel 18, lid 2, van Verordening (EG) nr. 1272/2008.
De voor de identificatie van een mengsel gebruikte naam moet gelijk zijn aan de naam op het etiket overeenkomstig artikel 18, lid 3, onder a), van Verordening (EG) nr. 1272/2008.”;
b) voetnoot 1 bij punt 3.3, onder a), eerste streepje, wordt geschrapt;
c) punt 3.6 wordt vervangen door:
„3.6 Indien het Agentschap overeenkomstig artikel 24 van Verordening (EG) nr. 1272/2008 heeft besloten dat op het etiket of het veiligheidsinformatieblad de chemische identiteit van een stof vertrouwelijk mag blijven, wordt de chemische aard daarvan omschreven in punt 3, teneinde een veilige hantering te waarborgen.
De naam op het veiligheidsinformatieblad (onder meer voor de toepassing van bovengenoemde punten 1.1, 3.2, 3.3 en 3.5), is dezelfde als die op het etiket en die welke is overeengekomen overeenkomstig de procedure van artikel 24 van Verordening (EG) nr. 1272/2008.”.
6) Bijlage VI, afdeling 4.3 wordt vervangen door:
„4.3. In voorkomend geval, specifieke concentratiegrenzen als gevolg van de toepassing van artikel 10 van Verordening (EG) nr. 1272/2008.”.
7) Bijlage XVII wordt als volgt gewijzigd:
a) in de kolom „Benaming van de stof of de groepen van stoffen of van het mengsel” van de tabel in vermelding 3 worden de woorden „die overeenkomstig Richtlijn 1999/45/EG als gevaarlijk worden beschouwd” geschrapt;
```

### eu-clp-regulation-1272-2008 p-01117a3835d78b13debedc44 (context by lk-b362e9cb-7eab-4790-8d81-5d6ef8d5f04b, lk-b85fd7a6-dd4a-4666-b844-9e7457226bc0)

```text
b) in de kolom „Beperkingsvoorwaarden” van de tabel wordt vermelding 28 als volgt gewijzigd:
i) punt 1, tweede streepje, wordt vervangen door:
— „—
hetzij de in deel 3 van bijlage I bij Verordening (EG) nr. 1272/2008 vastgestelde desbetreffende algemene concentratiegrens.”;
ii) punt 2, onder d), wordt vervangen door:
„d)
kunstschilderverven die onder Verordening (EG) nr. 1272/2008 vallen.”.
```

### eu-reach-regulation-1907-2006 p-0af1664dffb62965cb24ed4f (cited by lk-b69d8a60-91d3-4c56-bbcd-4b8ee50f6d41)

```text
(Het residu dat wordt verkregen bij de destillatie van bij hoge temperatuur verkregen koolteer. Een zwarte vaste stof met een verwekingstraject van bij benadering 30 °C tot 180 °C. Bestaat voornamelijk uit een complex mengsel van aromatische koolwaterstoffen met drie of meer gecondenseerde ringen.)
648-055-00-5
266-028-2
65996-93-2
▼M49
Cyproconazool (ISO); (2RS,3RS;2RS,3SR)-2-(4-chloorfenyl)-3-cyclopropyl-1-(1H-1,2,4-triazool-1-yl)butaan-2-ol
650-032-00-X
—
94361-06-5
▼M61
dibutylbis(pentaan-2,4-dionato-O,O’)tin
650-056-00-0
245-152-0
22673-19-4
▼C1
Aanhangsel 7
Bijzondere bepalingen betreffende de etikettering van voorwerpen die asbest bevatten
1.
Op asbest bevattende voorwerpen of op hun verpakking moet het hierna omschreven etiket zijn aangebracht:
a)
```

### eu-reach-regulation-1907-2006 p-11d6848d4380a24be99c45ca (cited by lk-b69d8a60-91d3-4c56-bbcd-4b8ee50f6d41)

```text
het aan het hieronder staande model gelijkvormige etiket moet ten minste 5 cm hoog (H) en 2,5 cm breed zijn;
b)
het bestaat uit twee delen
—
het bovendeel (h1 = 40 % H) bevat een witte letter „a” tegen een zwarte achtergrond,
—
het benedendeel (h2 = 60 % H) bevat de zwarte en/of witte standaardtekst tegen een rode achtergrond en moet goed leesbaar zijn;
c)
indien het voorwerp crocidoliet bevat, moet de uitdrukking „bevat asbest” van de standaardtekst worden vervangen door de volgende uitdrukking: bevat „crocidoliet/blauwe asbest”.
De lidstaten kunnen van het bepaalde in de eerste alinea de voorwerpen uitsluiten die bestemd zijn om op hun grondgebied in de handel te worden gebracht. Het etiket moet niettemin de vermelding „bevat asbest” behelzen;
d)
indien voor de etikettering gebruik wordt gemaakt van een rechtstreekse opdruk op het voorwerp, is één met de achtergrond contrasterende kleur voldoende.
Tekst van het beeld
h1 = 40 % H
a
Witte letter „a” tegen een zwarte achtergrond
H
VOORZICHTIG BEVAT ASBEST
h2 = 60 % H
Het inademen van asbeststof is schadelijk voor de gezondheid
```

### eu-reach-regulation-1907-2006 p-dfc4fce08dfd655b32bbd7ee (cited by lk-b69d8a60-91d3-4c56-bbcd-4b8ee50f6d41)

```text
Witte en/of zwarte standaardtekst tegen een rode achtergrond
Houdt u aan de veiligheids-voorschriften
2.
Het etiket moet overeenkomstig de hieronder staande voorschriften worden aangebracht:
a)
op elk van de geleverde eenheden, ongeacht de afmetingen;
b)
bevat een voorwerp delen op asbestbasis, dan volstaat een etiket op die delen. De etikettering is niet vereist indien het door de geringe afmetingen of door de ongeschikte verpakking niet mogelijk is een etiket op het deel aan te brengen.
3.
Etikettering van asbest bevattende voorwerpen die in verpakking worden aangeboden
3.1. De verpakking van asbest bevattende voorwerpen die in verpakking worden aangeboden, moet voorzien zijn van een goed leesbare en onuitwisbare etikettering waarop het volgende is vermeld:
a)
het symbool en de aanduiding van de aan het product verbonden gevaren, zulks overeenkomstig deze bijlage;
b)
veiligheidsvoorschriften die conform de aanwijzingen van deze bijlage moeten worden gekozen, voor zover zij van toepassing zijn op het betrokken voorwerp.
Eventuele nadere informatie inzake veiligheid die op de verpakking wordt aangebracht, mag de onder de punten a) en b) bedoelde aanwijzingen niet verzwakken of tegenspreken.
3.2. Bij de in punt 3.1 omschreven etikettering:
—
moet gebruik worden gemaakt van een stevig op de verpakking aangebracht etiket, of
—
```

### eu-reach-regulation-1907-2006 p-25c2ae73cf1bf74c7f0de471 (context by lk-b69d8a60-91d3-4c56-bbcd-4b8ee50f6d41)

```text
(R)-1-(ethylcarbamoyl)ethyl-carbanilaat; (2R)-1-(ethylamino)-1-oxopropaan-2-yl fenylcarbamaat
616-223-00-7
240-286-6
16118-49-3
▼M73
N-(2-nitrofenyl)fosforzuurtriamide
616-238-00-9
477-690-9
874819-71-3
Reactiemassa van 3-(difluormethyl)-1-methyl-N-[(1RS,4SR,9RS)-1,2,3,4-tetrahydro-9-isopropyl-1,4-methanonaftaleen-5-yl]pyrazool-4-carboxamide en 3-(difluormethyl)-1-methyl-N-[(1RS,4SR,9SR)-1,2,3,4-tetrahydro-9-isopropyl-1,4-methanonaftaleen-5-yl]pyrazool-4-carboxamide [> 78 % syn-isomeer < 15 % anti-isomeer relatief gehalte]; isopyrazam
616-240-00-X
—
881685-58-1
▼M69
Bis(α,α-dimethylbenzyl)peroxide
617-006-00-X
201-279-3
80-43-3
▼M26
Pek, koolteer, hoge temperatuur;
```

### eu-reach-regulation-1907-2006 p-f0bbf8f74fd1c0b2606ad83a (context by lk-b69d8a60-91d3-4c56-bbcd-4b8ee50f6d41)

```text
CAS-nr. 126-72-7
1. Mag niet worden gebruikt in textielartikelen die bestemd zijn om in contact te komen met de huid, bijvoorbeeld kleding, onderkleding en linnengoed.
2. Voorwerpen die niet met punt 1 in overeenstemming zijn, mogen niet in de handel worden gebracht.
5. Benzeen
CAS-nr. 71-43-2
EG-nr. 200-753-7
1. Mag niet worden gebruikt in speelgoed of onderdelen van speelgoed indien de concentratie aan vrij benzeen groter is dan 5 mg/kg (0,0005 %) van het gewicht van het stuk speelgoed of onderdeel van het speelgoed.
2. Speelgoed en onderdelen van speelgoed die niet met punt 1 in overeenstemming zijn, mogen niet in de handel worden gebracht.
3. Mag niet in de handel worden gebracht of worden gebruikt:
— als stof,
— als bestanddeel van andere stoffen of van mengsels, in een concentratie van 0,1 gewichtsprocent of meer.
4. Punt 3 is echter niet van toepassing op:
a) brandstoffen die onder Richtlijn 98/70/EG vallen;
b) stoffen en mengsels die bestemd zijn om te worden gebruikt in industriële procedés waarbij geen grotere benzeenemissie kan plaatsvinden dan is voorzien in de bestaande wetgeving; ►M33
c) aardgas dat voor consumenten in de handel wordt gebracht, voor zover de concentratie aan benzeen lager blijft dan 0,1 volumeprocent. ◄
6. Asbestvezels
a) Crocidoliet
CAS-nr. 12001-28-4
b) Amosiet
CAS-nr. 12172-73-5
```

### eu-reach-regulation-1907-2006 p-57d42c3879418cbfc643f090 (cited by lk-b69d8a60-91d3-4c56-bbcd-4b8ee50f6d41)

```text
c) Anthofylliet
CAS-nr. 77536-67-5
d) Actinoliet
CAS-nr. 77536-66-4
e) Tremoliet
CAS-nr. 77536-68-6
f) Chrysotiel
CAS-nr. 12001-29-5
CAS-nr. 132207-32-0
►M37
1. De vervaardiging, het in de handel brengen en het gebruik van deze vezels en van voorwerpen en mengsels waaraan deze vezels opzettelijk zijn toegevoegd, zijn verboden.
Indien echter voor het gebruik van chrysotiel bevattende diafragma's voor elektrolyse-installaties die op 13 juli 2016 in gebruik waren, vrijstelling was verleend door een lidstaat overeenkomstig de versie van dit punt die tot die datum gold, is de eerste alinea tot 1 juli 2025 niet van toepassing op het gebruik in die installaties van dergelijke diafragma's of uitsluitend voor het onderhoud van dergelijke diafragma's gebruikt chrysotiel, mits dit gebruik plaatsvindt in overeenstemming met de overeenkomstig Richtlijn 2010/75/EU van het Europees Parlement en de Raad (*17) vastgestelde vergunningsvoorwaarden.
Elke downstreamgebruiker die van een dergelijke vrijstelling gebruikmaakt, moet uiterlijk op 31 januari van ieder kalenderjaar aan de lidstaat op het grondgebied waarvan de betrokken elektrolyse-installatie zich bevindt, een verslag toezenden waarin de hoeveelheid chrysotiel wordt vermeld die op grond van de vrijstelling in diafragma's wordt gebruikt. De lidstaat moet een afschrift daarvan aan de Europese Commissie toezenden.
Wanneer een lidstaat met het oog op de bescherming van de gezondheid en veiligheid van werknemers verlangt dat downstreamgebruikers chrysotiel in de lucht monitoren, moeten de resultaten daarvan in dat verslag worden opgenomen. ◄
2. Het gebruik van voorwerpen die de in punt 1 genoemde asbestvezels bevatten en die al vóór 1 januari 2005 geïnstalleerd en/of in bedrijf waren, blijft toegestaan totdat zij worden verwijderd of aan vervanging toe zijn. De lidstaten mogen echter om redenen van gezondheidsbescherming het gebruik van dergelijke voorwerpen beperken, verbieden of aan bepaalde voorwaarden onderwerpen voordat deze worden verwijderd of aan vervanging toe zijn.
De lidstaten mogen het in de handel brengen van voorwerpen in hun geheel die de in punt 1 genoemde asbestvezels bevatten en die al vóór 1 januari 2005 geïnstalleerd en/of in bedrijf waren, toestaan onder bepaalde voorwaarden waardoor een hoog beschermingsniveau voor de menselijke gezondheid gewaarborgd is. De lidstaten delen die nationale maatregelen uiterlijk op 1 juni 2011 aan de Commissie mee. De Commissie maakt deze informatie openbaar.
3. Onverminderd de toepassing van andere communautaire bepalingen betreffende de indeling, verpakking en etikettering van stoffen en mengsels mag het in de handel brengen en het gebruik van voorwerpen die deze vezels bevatten, voor de bovengenoemde uitzonderingen slechts worden toegestaan indien de leveranciers er vóór het in de handel brengen voor zorgen dat deze voorwerpen zijn geëtiketteerd overeenkomstig aanhangsel 7 van deze bijlage.
7. Tris(aziridinyl)fosfineoxide
CAS-nr. 545-55-1
EG-nr. 208-892-5
```

### eu-reach-regulation-1907-2006 p-72b6beb7119c954917e072f6 (context by lk-b69d8a60-91d3-4c56-bbcd-4b8ee50f6d41)

```text
1. Mag niet worden gebruikt in textielartikelen die bestemd zijn om in contact te komen met de huid, bijvoorbeeld kleding, onderkleding en linnengoed.
2. Voorwerpen die niet met punt 1 in overeenstemming zijn, mogen niet in de handel worden gebracht.
8. Polybroombifenylen (pbb’s)
CAS-nr. 59536-65-1
1. Mogen niet worden gebruikt in textielartikelen die bestemd zijn om in contact te komen met de huid, bijvoorbeeld kleding, onderkleding en linnengoed.
2. Voorwerpen die niet met punt 1 in overeenstemming zijn, mogen niet in de handel worden gebracht.
9.
a) Panamapoeder
(Quillaja saponaria) en derivaten daarvan die saponinen bevatten
CAS-nr. 68990-67-0
EG-nr. 273-620-4
b) Poeder van de wortels van Helleborus viridis en Helleborus niger
c) Poeder van de wortels van de witte nieswortel (Veratrum album) en de zwarte nieswortel (Veratrum nigrum)
d) Benzidine en/of derivaten daarvan
CAS-nr. 92-87-5
EG-nr. 202-199-1
e) o-Nitrobenzaldehyd
CAS-nr. 552-89-6
EG-nr. 209-025-3
f) Houtstof
```

### eu-reach-regulation-1907-2006 p-6d2ed8c1b0b2e833933b0abf (cited by lk-b69d8a60-91d3-4c56-bbcd-4b8ee50f6d41)

```text
van een stevig aan de verpakking bevestigde label, of
—
dient de etikettering rechtstreeks op de verpakking te worden gedrukt.
3.3. Asbest bevattende voorwerpen die uitsluitend in plastic of op soortgelijke wijze zijn verpakt, worden beschouwd als in verpakking aangeboden voorwerpen en dienen overeenkomstig punt 3.2 te worden geëtiketteerd. Wanneer uit zulke verpakking voorwerpen worden genomen welke afzonderlijk onverpakt in de handel worden gebracht, moet bij elk van de geleverde eenheden, ongeacht de afmetingen, een mededeling worden gevoegd waarin de gegevens overeenkomstig punt 3.1 zijn vermeld.
4.
Etikettering van asbest bevattende voorwerpen die onverpakt worden aangeboden
Bij asbest bevattende voorwerpen die onverpakt worden aangeboden, moet voor de etikettering overeenkomstig punt 3.1 gebruik worden gemaakt van
—
een stevig op het asbest bevattende voorwerp aangebracht etiket,
—
een stevig aan het voorwerp bevestigde label, of
—
een rechtstreekse opdruk op het voorwerp,
of, wanneer bovengenoemde procedés redelijkerwijs niet kunnen worden toegepast, bijvoorbeeld wegens de beperkte afmetingen van het voorwerp, de ongeschikte aard ervan of bepaalde technische moeilijkheden, door middel van een mededeling waarin de gegevens overeenkomstig punt 3.1 zijn vermeld.
5.
Onverminderd de communautaire voorschriften inzake veiligheid en hygiëne op de arbeidsplaats dienen aan het etiket op het voorwerp dat bij het gebruik kan worden verwerkt of bewerkt, alle veiligheidsvoorschriften te worden toegevoegd die voor het betrokken voorwerp van toepassing kunnen zijn, met name de volgende veiligheidsvoorschriften:
—
werk zo mogelijk in de open lucht of in een goed geventileerde ruimte;
—
bij voorkeur handwerktuigen of werktuigen met lage snelheden gebruiken, die zo nodig zijn voorzien van een geschikte stofvanger. Wanneer werktuigen met hoge snelheden worden gebruikt, moeten deze altijd van een stofvanger zijn voorzien;
```

### eu-reach-regulation-1907-2006 p-539a17e2a2a472051f5a97a5 (context by lk-b69d8a60-91d3-4c56-bbcd-4b8ee50f6d41)

```text
—
zo mogelijk vóór het zagen of boren bevochtigen;
—
afval bevochtigen, in een vat doen dat goed wordt gesloten en veilig verwijderen.
6.
De etikettering van een voor huishoudelijk gebruik bestemd voorwerp voor zover dat niet onder punt 5 valt, en bij het gebruik waarvan asbestvezels vrij kunnen komen, moet zo nodig het volgende veiligheidsvoorschrift vermelden: „in geval van slijtage vervangen”.
7.
De etikettering van asbest bevattende voorwerpen moet zijn opgesteld in de officiële taal (talen) van de lidstaat of lidstaten waar het voorwerp in de handel wordt gebracht.
Aanhangsel 8
▼M5
Vermelding 43 — Azokleurstoffen — Lijst van aromatische amines
▼C1
Lijst van aromatische amines
CAS-nummer
Catalogusnummer
EG-nummer
Stoffen
1
92-67-1
612-072-00-6
```

### eu-reach-regulation-1907-2006 p-c42a915efe82f521fe2db31b (context by lk-b69d8a60-91d3-4c56-bbcd-4b8ee50f6d41, lk-c0b9a146-f577-4c24-97f4-4c6a9c2c50a2)

```text
►M6
VERORDENING (EU) Nr. 276/2010 VAN DE COMMISSIE van 31 maart 2010
L 86
7
1.4.2010
►M7
VERORDENING (EU) Nr. 453/2010 VAN DE COMMISSIE van 20 mei 2010
L 133
1
31.5.2010
M8
VERORDENING (EU) Nr. 143/2011 VAN DE COMMISSIE van 17 februari 2011
L 44
2
18.2.2011
►M9
VERORDENING (EU) Nr. 207/2011 VAN DE COMMISSIE van 2 maart 2011
L 58
27
3.3.2011
```

### eu-reach-regulation-1907-2006 p-56342f228f73ec885eecd3d4 (context by lk-b85fd7a6-dd4a-4666-b844-9e7457226bc0)

```text
7.
In de gevallen waarop artikel 63, lid 1, betrekking heeft, behandelt het Agentschap de aanvragen gezamenlijk, mits de uiterste termijnen voor de eerste aanvraag kunnen worden gehaald.
8.
De Commissie stelt binnen drie maanden na ontvangst van de adviezen van het Agentschap een ontwerp-besluit betreffende de autorisatie op. Het uiteindelijke besluit tot verlening of weigering van de autorisatie wordt vastgesteld volgens de in artikel 133, lid 3, bedoelde procedure.
9.
Samenvattingen van de besluiten van de Commissie, met vermelding van het nummer van de autorisatie en de gronden voor het besluit, in het bijzonder wanneer er geschikte alternatieven bestaan, worden in het Publicatieblad van de Europese Unie bekendgemaakt en worden voor het publiek beschikbaar gesteld in een databank die het Agentschap opzet en bijhoudt.
10.
In de gevallen waarop artikel 63, lid 2, betrekking heeft, wordt de in lid 1 van dit artikel bedoelde uiterste termijn tot vijf maanden bekort.
HOOFDSTUK 3
Autorisaties in de toeleveringsketen
```

### eu-reach-regulation-1907-2006 p-c92ec317992b1cb81a18a7f1 (cited by lk-b85fd7a6-dd4a-4666-b844-9e7457226bc0)

```text
Artikel 65
Verplichtingen van houders van een autorisatie
Onverminderd de ►M3 Richtlijn 67/548/EEG, Verordening (EG) nr. 1272/2008 ◄ ►M3 ————— ◄ vermelden houders van een autorisatie en downstreamgebruikers als bedoeld in artikel 56, lid 2, die de stoffen in een ►M3 mengsel ◄ opnemen, het nummer van de autorisatie op het etiket voordat een stof of een ►M3 mengsel ◄ dat de stof bevat, voor een bepaald toegelaten gebruik in de handel wordt gebracht. Dit dient onverwijld te geschieden zodra het nummer van de autorisatie overeenkomstig artikel 64, lid 9, voor het publiek beschikbaar is gesteld.
```

### eu-reach-regulation-1907-2006 p-65f2623ec3dc20d2a28e8910 (context by lk-b85fd7a6-dd4a-4666-b844-9e7457226bc0)

```text
Artikel 66
Downstreamgebruikers
1.
Downstreamgebruikers die een stof overeenkomstig artikel 56, lid 2, gebruiken, stellen het Agentschap daarvan binnen drie maanden na de eerste levering van de stof op de hoogte.
2.
Het Agentschap stelt een register op van de downstreamgebruikers die overeenkomstig lid 1 een mededeling hebben gedaan en houdt dit bij. Het Agentschap verleent de bevoegde instanties van de lidstaten toegang tot dit register.
TITEL VIII
BEPERKINGEN OP DE VERVAARDIGING, HET IN DE HANDEL BRENGEN EN HET GEBRUIK VAN BEPAALDE GEVAARLIJKE STOFFEN EN ►M3 MENGSELS ◄
HOOFDSTUK 1
Algemene aspecten
```

### eu-reach-regulation-1907-2006 p-8703571373963c5e50a73403 (context by lk-bab95e9a-bd04-452a-8da5-d61079ef3482; excerpt; retrieve the complete passage with source.passages)

```text
0.1.2. De informatie over stoffen die in het veiligheidsinformatieblad wordt gegeven, moet overeenkomen met de informatie in de registratie en het chemischeveiligheidsrapport, indien dat vereist is. Als een chemischeveiligheidsrapport is opgesteld, wordt/worden het/de desbetreffende blootstellingsscenario(’s) als bijlage bij het veiligheidsinformatieblad gevoegd.
0.1.3. Het veiligheidsinformatieblad vermeldt in elk relevant onderdeel of het nanovormen bestrijkt en welke dat zijn, en koppelt de relevante veiligheidsinformatie aan elk van deze nanovormen. Zoals bepaald in bijlage VI wordt de term “nanovorm” in deze bijlage gebruikt voor een nanovorm of een verzameling van vergelijkbare nanovormen.
0.2. Algemene voorschriften voor de samenstelling van een veiligheidsinformatieblad
0.2.1. Het veiligheidsinformatieblad moet het gebruikers mogelijk maken de nodige maatregelen te nemen voor de bescherming van de gezondheid en de veiligheid op het werk en de bescherming van het milieu. De opsteller van het veiligheidsinformatieblad moet er rekening mee houden dat een veiligheidsinformatieblad zijn publiek moet voorlichten over de gevaren van een stof of mengsel en informatie moet verstrekken over hoe de stof of het mengsel veilig kan worden opgeslagen, gehanteerd en verwijderd.
0.2.2. De informatie die in veiligheidsinformatiebladen wordt verstrekt, moet ook voldoen aan de voorschriften van Richtlijn 98/24/EG. Het veiligheidsinformatieblad moet met name werkgevers in staat stellen na te gaan of er gevaarlijke chemische agentia op de werkplek aanwezig zijn en de eventuele risico’s van het gebruik ervan voor de veiligheid en de gezondheid van de werknemers te beoordelen.
0.2.3. De informatie in het veiligheidsinformatieblad moet duidelijk en beknopt zijn. Het veiligheidsinformatieblad moet worden opgesteld door een bevoegde persoon, die rekening houdt met de specifieke behoeften en kennis van het gebruikerspubliek, voor zover die bekend zijn. Leveranciers van stoffen en mengsels moeten ervoor zorgen dat die bevoegde personen de juiste opleiding, en ook bijscholing, krijgen.
0.2.4. In het veiligheidsinformatieblad moet eenvoudige, duidelijke en precieze taal worden gebruikt en moeten jargon, acroniemen en afkortingen worden vermeden. Vermeldingen zoals “kan gevaarlijk zijn”, “geen gevolgen voor de gezondheid”, “veilig in de meeste gebruiksomstandigheden”, “ongevaarlijk” of andere vermeldingen die erop wijzen dat de stof of het mengsel ongevaarlijk is of andere vermeldingen die niet in overeenstemming zijn met de indeling van die stof of dat mengsel, mogen niet worden gebruikt.
0.2.5. Op de eerste bladzijde moet de datum worden vermeld waarop het veiligheidsinformatieblad werd samengesteld. Wanneer een veiligheidsinformatieblad werd herzien en een nieuwe herziene versie aan de afnemers wordt verstrekt, moeten in rubriek 16 van het veiligheidsinformatieblad de wijzigingen onder de aandacht van de afnemers worden gebracht, tenzij de wijzigingen ergens anders zijn aangegeven. Voor de herziene veiligheidsinformatiebladen wordt op de eerste bladzijde de datum van de samenstelling (“Herziening: (datum)”) vermeld, alsook een of meer indicaties van welke versie vervangen is, zoals een versienummer, herzieningsnummer of datum van vervanging.
0.3. Vorm van het veiligheidsinformatieblad
0.3.1. Een veiligheidsinformatieblad heeft geen vaste lengte. De lengte van een veiligheidsinformatieblad staat in verhouding tot het gevaar dat de stof of het mengsel inhoudt, alsook tot de beschikbare informatie.
0.3.2. Alle bladzijden van een veiligheidsinformatieblad, met inbegrip van de bijlagen, moeten worden genummerd en moeten ofwel een aanduiding bevatten van de lengte van het veiligheidsinformatieblad (zoals “blz. 1 van 3”) ofwel een aanduiding of er nog een bladzijde volgt (zoals “Vervolg op de volgende bladzijde” of “Einde van het veiligheidsinformatieblad”).
0.4. Inhoud van het veiligheidsinformatieblad
De informatie die overeenkomstig deze bijlage vereist is moet, indien van toepassing en beschikbaar, op het veiligheidsinformatieblad worden opgenomen in de desbetreffende punten die in deel B worden gespecificeerd. Het veiligheidsinformatieblad mag geen blanco punten bevatten.
0.5. Andere informatievoorschriften
In bepaalde gevallen kan het, gezien de zeer diverse eigenschappen van stoffen en mengsels, nodig zijn in de desbetreffende punten aanvullende relevante en beschikbare informatie te vermelden.
Aanvullende veiligheids- en milieu-informatie is vereist om te voldoen aan de behoeften van zeevarenden en andere personen die werkzaam zijn in het bulkvervoer van gevaarlijke goederen op zee of over de binnenwateren met bulkcarriers of tankschepen waarop de regelgeving van de Internationale Maritieme Organisatie (IMO) of nationale regelgeving van toepassing is. Punt 14.7 beveelt aan om essentiële informatie over de indeling op te nemen wanneer een dergelijke lading in bulk wordt vervoerd overeenkomstig de desbetreffende instrumenten van de IMO. Schepen die olie of brandstofolie, als omschreven in bijlage I bij het Marpol-Verdrag ( 33 ), in bulk vervoeren of stookolie bunkeren, moeten vóór het laden worden voorzien van een “material safety data sheet” overeenkomstig de resolutie “Recommendations for Material Safety Data Sheets (MSDS) for MARPOL Annex I Oil Cargo and Oil Fuel” (MSC.286(86)) van de Maritieme Veiligheidscommissie van de IMO. Met het oog op een geharmoniseerd veiligheidsinformatieblad voor maritiem en niet-maritiem gebruik mogen de aanvullende bepalingen van Resolutie MSC.286(86) daarom in voorkomend geval bij het vervoer over zee van ladingen en mariene stookolie die onder bijlage I bij Marpol vallen, worden opgenomen in de veiligheidsinformatiebladen.
0.6. Eenheden
De meeteenheden die bij Richtlijn 80/181/EEG van de Raad ( 34 ) zijn vastgesteld, moeten worden gebruikt.
0.7. Bijzondere gevallen
Veiligheidsinformatiebladen zijn ook vereist voor de bijzondere gevallen die zijn opgenomen in punt 1.3 van bij
[... 107 more characters]
```

### eu-reach-regulation-1907-2006 p-847365c0b6b7cf4bcbbe2c88 (cited by lk-bab95e9a-bd04-452a-8da5-d61079ef3482)

```text
1. RUBRIEK 1: Identificatie van de stof of het mengsel en van de vennootschap/onderneming
In deze rubriek van het veiligheidsinformatieblad wordt voorgeschreven hoe de stof of het mengsel moet worden geïdentificeerd en hoe de geïdentificeerde vormen van gebruik, de naam van de leverancier van de stof of het mengsel en de contactgegevens van de leverancier van de stof of het mengsel, inclusief contactgegevens voor noodgevallen, in het veiligheidsinformatieblad moeten worden verstrekt.
1.1. Productidentificatie
Verstrek de productidentificatie overeenkomstig artikel 18, lid 2, van Verordening (EG) nr. 1272/2008 wanneer het een stof betreft, en overeenkomstig artikel 18, lid 3, onder a), van Verordening (EG) nr. 1272/2008 wanneer het een mengsel betreft, en zoals vermeld op het etiket in de officiële taal/talen van de lidstaat/lidstaten wanneer de stof of het mengsel in de handel is gebracht, tenzij de betrokken lidstaat/lidstaten anders bepaalt/bepalen.
Voor registratieplichtige stoffen moet de productidentificatie overeenkomen met de in de registratie opgegeven productidentificatie en moet het krachtens artikel 20, lid 3, van deze verordening toegekende registratienummer eveneens worden vermeld. Er mogen aanvullende identificaties worden verstrekt, ook als ze niet zijn gebruikt in de registratie.
Zonder afbreuk te doen aan de in artikel 39 van deze verordening vastgestelde verplichtingen voor downstreamgebruikers kan het deel van het registratienummer dat naar de individuele registrant van een gezamenlijke indiening verwijst worden weggelaten door een leverancier die een distributeur of een downstreamgebruiker is, op voorwaarde:
a)
dat de leverancier de verantwoordelijkheid op zich neemt om op verzoek het volledige registratienummer voor handhavingsdoeleinden te verstrekken of, wanneer hij niet over het volledige registratienummer beschikt, om het verzoek overeenkomstig punt b) door te sturen naar zijn leverancier, en
b)
dat de leverancier het volledige registratienummer aan de handhavingsautoriteit van de lidstaat (“de handhavingsautoriteit”) verstrekt binnen zeven dagen na ontvangst van een verzoek, dat ofwel direct uitgaat van de handhavingsautoriteit, ofwel is doorgestuurd door zijn afnemer, of dat de leverancier, wanneer hij niet over het volledige registratienummer beschikt, het verzoek binnen zeven dagen na het verzoek doorstuurt naar zijn leverancier en de handhavingsautoriteit daarvan tegelijkertijd op de hoogte stelt.
Er mag één veiligheidsinformatieblad worden verstrekt voor meer dan één stof of mengsel wanneer de informatie in dat veiligheidsinformatieblad voldoet aan de voorschriften van deze bijlage voor elk van die stoffen of mengsels.
Wanneer verschillende vormen van een stof worden behandeld in één veiligheidsinformatieblad, wordt de desbetreffende informatie voor elke vorm opgenomen, waarbij duidelijk wordt aangegeven welke informatie verband houdt met welke vorm. Als alternatief kan per vorm of per groep vormen een afzonderlijk veiligheidsinformatieblad worden opgesteld.
Als het veiligheidsinformatieblad betrekking heeft op een of meer nanovormen of stoffen die nanovormen omvatten, wordt dit aangegeven met het woord “nanovorm”.
Andere identificatiemiddelen
Eventueel mogen ook andere namen of synoniemen waarmee de stof of het mengsel is geëtiketteerd of waaronder het algemeen bekend is, worden verstrekt.
Wanneer het mengsel een unieke formule-identificatie (UFI) heeft overeenkomstig deel A, punt 5, van bijlage VIII bij Verordening (EG) nr. 1272/2008 en die UFI in het veiligheidsinformatieblad wordt vermeld, wordt de UFI in dit punt vermeld.
1.2. Relevant geïdentificeerd gebruik van de stof of het mengsel en ontraden gebruik
Geef ten minste een korte beschrijving van het voor de afnemer(s) van de stof of het mengsel relevant geïdentificeerd gebruik (bijvoorbeeld reiniging van de vloer, industrieel gebruik bij de productie van polymeren, professioneel gebruik in reinigingsmiddelen).
Vermeld in voorkomend geval het door de leverancier ontraden gebruik, en de redenen daarvoor. Dit hoeft geen volledige lijst te zijn.
Indien een chemischeveiligheidsrapport vereist is, moet de informatie in dit punt van het veiligheidsinformatieblad overeenstemmen met het geïdentificeerde gebruik in het chemischeveiligheidsrapport en de blootstellingsscenario’s van het chemischeveiligheidsrapport als beschreven in de bijlage bij het veiligheidsinformatieblad.
```

### eu-reach-regulation-1907-2006 p-127c37fec4b6ef97ddaf44bc (context by lk-bab95e9a-bd04-452a-8da5-d61079ef3482)

```text
1.3. Details betreffende de verstrekker van het veiligheidsinformatieblad
De verstrekker van het veiligheidsinformatieblad, of het nu de fabrikant, de importeur, de enige vertegenwoordiger, de downstreamgebruiker of de distributeur is, moet worden geïdentificeerd. Vermeld het volledige adres en het telefoonnummer van de verstrekker, evenals een e-mailadres van een bevoegde persoon die voor het veiligheidsinformatieblad verantwoordelijk is.
Wanneer de verstrekker niet gevestigd is in de lidstaat waar de stof of het mengsel in de handel wordt gebracht en hij voor die lidstaat een verantwoordelijke persoon heeft aangewezen, moet ook het volledige adres en het telefoonnummer van die verantwoordelijke persoon worden vermeld.
Wanneer een enige vertegenwoordiger werd aangewezen, mogen eveneens de contactgegevens van de fabrikant of formuleerder van buiten de Unie worden verstrekt.
Voor registranten moet de informatie over de leverancier van het veiligheidsinformatieblad en, in voorkomend geval, over de leverancier van de stof of het mengsel overeenkomen met de in de registratie gegeven informatie over de identiteit van de fabrikant, de importeur of de enige vertegenwoordiger.
1.4. Telefoonnummer voor noodgevallen
Verwijs naar diensten voor informatie in noodgevallen. Wanneer er een officieel adviesorgaan bestaat in de lidstaat waar de stof of het mengsel in de handel wordt gebracht (dat kan het orgaan zijn dat verantwoordelijk is voor het ontvangen van informatie in verband met de gezondheid van artikel 45 van Verordening (EG) nr. 1272/2008), moet het telefoonnummer daarvan worden vermeld, en kan dat volstaan. Wanneer de beschikbaarheid van dergelijke diensten om eender welke reden beperkt is, zoals bijvoorbeeld door openingstijden, of wanneer er beperkingen zijn wat het soort informatie betreft dat wordt verstrekt, moet dat duidelijk worden vermeld.
2. RUBRIEK 2: Identificatie van de gevaren
In deze rubriek van het veiligheidsinformatieblad worden de gevaren van de stof of het mengsel en de passende waarschuwingen voor die gevaren beschreven.
2.1. Indeling van de stof of het mengsel
Voor de indeling van een stof of een mengsel moeten de indelingscriteria van Verordening (EG) nr. 1272/2008 worden toegepast. Wanneer de leverancier voor opname in de inventaris van indelingen en etiketteringen informatie over de stof heeft verstrekt overeenkomstig artikel 40 van Verordening (EG) nr. 1272/2008 of die informatie heeft verstrekt als onderdeel van een registratie op grond van deze verordening, moet in het veiligheidsinformatieblad dezelfde indeling worden vermeld.
Indien het mengsel niet voldoet aan de indelingscriteria overeenkomstig Verordening (EG) nr. 1272/2008, moet dat duidelijk worden vermeld.
Informatie over de stoffen in het mengsel moet in punt 3.2 worden vermeld.
Indien de indeling, met inbegrip van de gevarenaanduidingen, niet volledig is uitgeschreven, moet worden verwezen naar rubriek 16, waar de volledige tekst van elke indeling, met inbegrip van elke gevarenaanduiding, moet worden vermeld.
De belangrijkste nadelige fysische, gezondheids- en milieueffecten moeten in de rubrieken 9 tot en met 12 van het veiligheidsinformatieblad worden opgenomen en zodanig worden geformuleerd dat een leek de gevaren van de stof of het mengsel kan identificeren.
2.2. Etiketteringselementen
Overeenkomstig Verordening (EG) nr. 1272/2008 moeten, volgens de indeling, minstens de volgende elementen op het etiket voorkomen: gevarenpictogram(men), signaalwoord(en), gevarenaanduiding(en) en veiligheidsaanbeveling(en). Een grafische reproductie van het hele gevarenpictogram in zwart-wit of een grafische reproductie van alleen het symbool mag worden gebruikt in de plaats van het kleurenpictogram van Verordening (EG) nr. 1272/2008.
De passende etiketteringselementen moeten overeenkomstig artikel 25, leden 1 tot en met 6, en artikel 32, lid 6, van Verordening (EG) nr. 1272/2008 worden verstrekt.
2.3. Andere gevaren
Vermeld informatie over het feit of de stof voldoet aan de criteria voor persistente, bioaccumulerende en toxische of zeer persistente en zeer bioaccumulerende stoffen overeenkomstig bijlage XIII, of de stof is opgenomen in de overeenkomstig artikel 59, lid 1, opgestelde lijst van stoffen met hormoonontregelende eigenschappen, en of de stof een stof is die overeenkomstig de criteria van Gedelegeerde Verordening (EU) 2017/2100 van de Commissie ( 35 ) of Verordening (EU) 2018/605 van de Commissie ( 36 ) als een stof met hormoonontregelende eigenschappen is aangemerkt. Vermeld voor mengsels informatie voor elke stof die in het mengsel aanwezig is in een concentratie die gelijk is aan of hoger is dan 0,1 gewichtsprocent.
```

### eu-reach-regulation-1907-2006 p-de39ea0b83fb4ff53d85752c (context by lk-bc51185e-f36e-4e79-845f-7704a932bf01)

```text
L
Residuoliën (aardolie), solventgedeasfalteerd; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen, verkregen als de solventoplosbase fractie bij het C3-C4-solventdeasfalteren van een residu. Bestaat uit koolwaterstoffen, overwegend groter dan C25, en kookt boven ongeveer 400 °C.)
649-456-00-8
265-096-0
64741-95-3
L
Destillaten (aardolie), met solvent geraffineerde zware nafteenhoudende fractie; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen, verkregen als het raffinaat van een solventextractieproces. Bestaat uit koolwaterstoffen, overwegend C20 tot en met C50, en levert een voltooide olie met een viscositeit van minstens 19 10-6 m2.s-1 bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-457-00-3
265-097-6
64741-96-4
L
Destillaten (aardolie), solventgeraffineerde lichte nafteenhoudende; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen die wordt verkregen als het raffinaat uit een solventextractieproces. Bestaat uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die kleiner is dan 19 10-6 m2.s-1 bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-458-00-9
265-098-1
64741-97-5
L
Residuoliën (aardolie), solventgeraffineerd; basisolie — niet gespecificeerd
```

### eu-reach-regulation-1907-2006 p-844b6dc5e3cf6223ca5e45b9 (cited by lk-bc51185e-f36e-4e79-845f-7704a932bf01, lk-bc51185e-f36e-4e79-845f-7704a932bf02)

```text
(Een complexe verzameling koolwaterstoffen, verkregen als de in solvent onoplosbare fractie van solventraffinering van een residu met behulp van een polair organisch solvent zoals fenol of furfural. Bestaat uit koolwaterstoffen, overwegend groter dan C25, en kookt boven ongeveer 400 °C.)
649-459-00-4
265-101-6
64742-01-4
L
Destillaten (aardolie), met klei behandelde zware paraffinehoudende; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen die wordt verkregen door de behandeling van een aardoliefractie met natuurlijke of gemodificeerde klei in een contact- of een filtratieproces waarbij sporen van polaire verbindingen en aanwezige onzuiverheden worden verwijderd. Bestaat uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit die minstens 19 10-6 m2.s-1 is bij 40 °C. Bevat een relatief grote hoeveelheid verzadigde koolwaterstoffen.)
649-460-00-X
265-137-2
64742-36-5
L
Destillaten (aardolie), met klei behandelde lichte paraffinehoudende; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen die wordt verkregen door de behandeling van een aardoliefractie met een natuurlijke of gemodificeerde klei in een contact- of een filtratieproces waarbij sporen van polaire verbindingen en aanwezige onzuiverheden worden verwijderd. Bestaat uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die kleiner is dan 19 10-6 m2.s-1 bij 40 °C. Bevat een relatief grote hoeveelheid verzadigde koolwaterstoffen.)
649-461-00-5
265-138-8
64742-37-6
L
Residuoliën (aardolie), met klei behandeld; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen, verkregen door behandeling van een residu-olie met een natuurlijke of gemodificeerde klei in een contact- of een filtratieproces om sporen van polaire verbindingen en aanwezige onzuiverheden te verwijderen. Bestaat uit koolwaterstoffen, overwegend groter dan C25, en kookt boven ongeveer 400 °C.)
649-462-00-0
```

### eu-reach-regulation-1907-2006 p-3798714e1290a6474354a1e9 (cited by lk-bc51185e-f36e-4e79-845f-7704a932bf01, lk-bc51185e-f36e-4e79-845f-7704a932bf02, lk-bc51185e-f36e-4e79-845f-7704a932bf03)

```text
265-143-5
64742-41-2
L
Destillaten (aardolie), met klei behandeld zware nafteenhoudende fractie; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen, verkregen uit de behandeling van een aardoliefractie met een natuurlijke of gemodificeerde klei in een contact- of een filtratieproces waarbij sporen van polaire verbindingen en aanwezige onzuiverheden worden verwijderd. Bestaat uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit van minstens 19 10-6 m2.s-1 bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-463-00-6
265-146-1
64742-44-5
L
Destillaten (aardolie), met klei behandelde lichte nafteenhoudende; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen die wordt verkregen door behandeling van een aardoliefractie met een natuurlijke of gemodificeerde klei in een contact- of een filtratieproces waarbij sporen van polaire verbindingen en aanwezige onzuiverheden worden verwijderd. Bestaat uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die kleiner is dan 19 10-6 m2.s-1 bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-464-00-1
265-147-7
64742-45-6
L
Destillaten (aardolie), met waterstof behandelde zware nafteenhoudende; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen die wordt verkregen door de behandeling van een aardoliefractie met waterstof in de aanwezigheid van een katalysator. Bestaat uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit die minstens 19 10-6 m2.s-1 is bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-465-00-7
265-155-0
64742-52-5
```

### eu-reach-regulation-1907-2006 p-0e4de4660094ecec83326dbd (context by lk-bc51185e-f36e-4e79-845f-7704a932bf01, lk-bc51185e-f36e-4e79-845f-7704a932bf02, lk-bc51185e-f36e-4e79-845f-7704a932bf03, lk-bc51185e-f36e-4e79-845f-7704a932bf04, lk-bc51185e-f36e-4e79-845f-7704a932bf05, lk-bc51185e-f36e-4e79-845f-7704a932bf06)

```text
Artikel 141
Inwerkingtreding en toepassing
1.
Deze verordening treedt in werking op 1 juni 2007.
2.
De titels II, III, V, VI, VII, XI en XII, alsmede de artikelen 128 en 136, zijn van toepassing vanaf 1 juni 2008.
3.
```

### eu-reach-regulation-1907-2006 p-5adebb275318e06f624dcbf1 (cited by lk-bc51185e-f36e-4e79-845f-7704a932bf01, lk-bc51185e-f36e-4e79-845f-7704a932bf02, lk-bc51185e-f36e-4e79-845f-7704a932bf03, lk-bc51185e-f36e-4e79-845f-7704a932bf04, lk-bc51185e-f36e-4e79-845f-7704a932bf05, lk-bc51185e-f36e-4e79-845f-7704a932bf06)

```text
Artikel 135 is van toepassing vanaf 1 augustus 2008.
4.
Titel VIII en bijlage XVII zijn van toepassing vanaf 1 juni 2009.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
LIJST VAN BIJLAGEN
BIJLAGE I
ALGEMENE BEPALINGEN VOOR DE BEOORDELING VAN STOFFEN EN DE OPSTELLING VAN CHEMISCHEVEILIGHEIDSRAPPORTEN
BIJLAGE II
VOORSCHRIFTEN VOOR DE SAMENSTELLING VAN VEILIGHEIDSINFORMATIEBLADEN
BIJLAGE III
CRITERIA VOOR STOFFEN DIE IN HOEVEELHEDEN TUSSEN 1 EN 10 TON ZIJN GEREGISTREERD
BIJLAGE IV
VRIJSTELLINGEN VAN DE REGISTRATIEPLICHT OVEREENKOMSTIG ARTIKEL 2, LID 7, ONDER a)
BIJLAGE V
VRIJSTELLINGEN VAN DE REGISTRATIEPLICHT OVEREENKOMSTIG ARTIKEL 2, LID 7, ONDER b)
BIJLAGE VI
IN ARTIKEL 10 BEDOELDE IN TE DIENEN INFORMATIE
BIJLAGE VII
VERPLICHTE STANDAARDINFORMATIE VOOR STOFFEN DIE IN HOEVEELHEDEN VAN 1 TON OF MEER WORDEN VERVAARDIGD OF INGEVOERD
BIJLAGE VIII
```

### eu-reach-regulation-1907-2006 p-92fedb2b5be912396f13b1cd (context by lk-bc51185e-f36e-4e79-845f-7704a932bf01, lk-bc51185e-f36e-4e79-845f-7704a932bf02, lk-bc51185e-f36e-4e79-845f-7704a932bf03, lk-bc51185e-f36e-4e79-845f-7704a932bf04, lk-bc51185e-f36e-4e79-845f-7704a932bf05, lk-bc51185e-f36e-4e79-845f-7704a932bf06)

```text
VERPLICHTE STANDAARDINFORMATIE VOOR STOFFEN DIE IN HOEVEELHEDEN VAN 10 TON OF MEER WORDEN VERVAARDIGD OF INGEVOERD
BIJLAGE IX
VERPLICHTE STANDAARDINFORMATIE VOOR STOFFEN DIE IN HOEVEELHEDEN VAN 100 TON OF MEER WORDEN VERVAARDIGD OF INGEVOERD
BIJLAGE X
VERPLICHTE STANDAARDINFORMATIE VOOR STOFFEN DIE IN HOEVEELHEDEN VAN 1 000 TON OF MEER WORDEN VERVAARDIGD OF INGEVOERD
BIJLAGE XI
ALGEMENE REGELS VOOR DE AANPASSING VAN DE STANDAARDTESTREGELING VAN DE BIJLAGEN VII TOT EN MET X
BIJLAGE XII
ALGEMENE REGELS VOOR DE BEOORDELING VAN STOFFEN EN DE OPSTELLING VAN CHEMISCHEVEILIGHEIDSRAPPORTEN DOOR DOWNSTREAMGEBRUIKERS
BIJLAGE XIII
CRITERIA TER IDENTIFICATIE VAN PERSISTENTE, BIOACCUMULERENDE EN TOXISCHE STOFFEN EN ZEER PERSISTENTE EN ZEER BIOACCUMULERENDE STOFFEN
BIJLAGE XIV
LIJST VAN AUTORISATIEPLICHTIGE STOFFEN
BIJLAGE XV
DOSSIERS
BIJLAGE XVI
SOCIAALECONOMISCHE ANALYSE
BIJLAGE XVII
BEPERKINGEN OP DE VERVAARDIGING, HET IN DE HANDEL BRENGEN EN HET GEBRUIK VAN BEPAALDE GEVAARLIJKE STOFFEN, MENGSELS EN VOORWERPEN
BIJLAGE I
```

### eu-reach-regulation-1907-2006 p-35db514da60a7c337a0d6b1e (cited by lk-bc51185e-f36e-4e79-845f-7704a932bf02, lk-bc51185e-f36e-4e79-845f-7704a932bf03)

```text
L
Destillaten (aardolie), met waterstof behandelde lichte nafteenhoudende; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen die wordt verkregen door de behandeling van een aardoliefractie met waterstof in de aanwezigheid van een katalysator. Bestaat uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die kleiner is dan 19 10-6 m2.s-1 bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-466-00-2
265-156-6
64742-53-6
L
Destillaten (aardolie), met waterstof behandelde zware paraffinehoudende; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen die wordt verkregen door de behandeling van een aardoliefractie met waterstof in de aanwezigheid van een katalysator. Bestaat uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit die minstens 19 10-6 m2.s-1 is bij 40 °C. Bevat een relatief grote hoeveelheid verzadigde koolwaterstoffen.)
649-467-00-8
265-157-1
64742-54-7
L
Destillaten (aardolie), met waterstof behandelde lichte paraffinehoudende; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen die wordt verkregen door de behandeling van een aardoliefractie met waterstof in de aanwezigheid van een katalysator. Bestaat uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die kleiner is dan 19 10-6 m2.s-1 bij 40 °C. Bevat een relatief grote hoeveelheid verzadigde koolwaterstoffen.)
649-468-00-3
265-158-7
64742-55-8
L
Destillaten (aardolie), met solvent van was ontdane lichte paraffinehoudende; basisolie — niet gespecificeerd
```

### eu-reach-regulation-1907-2006 p-d097b9efb435ac669d157855 (context by lk-bc51185e-f36e-4e79-845f-7704a932bf03, lk-bc51185e-f36e-4e79-845f-7704a932bf04)

```text
(Een complexe verzameling koolwaterstoffen die wordt verkregen door de verwijdering van normale paraffinen uit een aardoliefractie door solventkristallisatie. Bestaat uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die kleiner is dan 19 10-6 m2.s-1 bij 40 °C.)
649-469-00-9
265-159-2
64742-56-9
L
Residuoliën (aardolie), met waterstof behandeld; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen, verkregen door behandeling van een aardoliefractie met waterstof in de aanwezigheid van een katalysator. Bestaat uit koolwaterstoffen, overwegend groter dan C25, en kookt boven ongeveer 400 °C.)
649-470-00-4
265-160-8
64742-57-0
L
Residuoliën (aardolie), met solvent van was ontdaan; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen, verkregen door de verwijdering van lange koolwaterstoffen met vertakte ketens uit een residuolie door middel van solventkristallisatie. Bestaat uit koolwaterstoffen, overwegend groter dan C25, en kookt boven ongeveer 400 °C.)
649-471-00-X
265-166-0
64742-62-7
L
Destillaten (aardolie), met solvent van was ontdane zware nafteenhoudende; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen die wordt verkregen door verwijdering van normale paraffinen uit een aardoliefractie door solventkristallisatie. Bestaat uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit die niet minder is dan 19 10-6 m2.s-1 bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-472-00-5
```

### eu-reach-regulation-1907-2006 p-4c87669bdd7732c307cb0b7e (cited by lk-bc51185e-f36e-4e79-845f-7704a932bf04, lk-bc51185e-f36e-4e79-845f-7704a932bf05)

```text
265-167-6
64742-63-8
L
Destillaten (aardolie), met solvent van was ontdane lichte nafteenhoudende; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen die wordt verkregen door verwijdering van normale paraffinen uit een aardoliefractie door solventkristallisatie. Bestaat uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die kleiner is dan 19 10-6 m2.s-1 bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-473-00-0
265-168-1
64742-64-9
L
Destillaten (aardolie), met solvent van was ontdane paraffinehoudende; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen die wordt verkregen door verwijdering van normale paraffinen uit een aardoliefractie door solventkristallisatie. Bestaat voornamelijk uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit die niet minder is dan 19 10-6 m2.s-1 bij 40 °C.)
649-474-00-6
265-169-7
64742-65-0
L
Nafteenhoudende oliën (aardolie), katalytisch van was ontdane zware; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen die wordt verkregen uit een katalytisch wasverwijderend proces. Bestaat voornamelijk uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit die minstens 19 10-6 m2.s-1 is bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-475-00-1
265-172-3
64742-68-3
```

### eu-reach-regulation-1907-2006 p-895660e7a42e4a259637913f (cited by lk-bc51185e-f36e-4e79-845f-7704a932bf04, lk-bc51185e-f36e-4e79-845f-7704a932bf05, lk-bc51185e-f36e-4e79-845f-7704a932bf06)

```text
L
Nafteenhoudende oliën (aardolie), katalytisch van was ontdane lichte; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen die wordt verkregen uit een katalytisch wasverwijderend proces. Bestaat uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die kleiner is dan 19 10-6 m2.s-1 bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-476-00-7
265-173-9
64742-69-4
L
Paraffinehoudende oliën (aardolie), katalytisch van was ontdane zware; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen die wordt verkregen uit een katalytisch wasverwijderend proces. Bestaat uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit die minstens 19 10-6 m2.s-1 is bij 40 °C.)
649-477-00-2
265-174-4
64742-70-7
L
Paraffineoliën (aardolie), katalytisch van was ontdane lichte; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen die wordt verkregen uit een katalytisch wasverwijderend proces. Bestaat voornamelijk uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die kleiner is dan 19 10-6 m2.s-1 bij 40 °C.)
649-478-00-8
265-176-5
64742-71-8
L
Nafteenhoudende oliën (aardolie), complexe van was ontdane zware; basisolie — niet gespecificeerd
```

### eu-reach-regulation-1907-2006 p-8266be2dc1a9216bfe4185f4 (cited by lk-bc51185e-f36e-4e79-845f-7704a932bf05, lk-bc51185e-f36e-4e79-845f-7704a932bf06)

```text
(Een complexe verzameling koolwaterstoffen die wordt verkregen door verwijdering van niet-vertakte paraffinekoolwaterstoffen als vaste stof door behandeling met een agens zoals ureum. Bestaat uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit die minstens 19 10-6 m2.s-1 is bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-479-00-3
265-179-1
64742-75-2
L
Nafteenoliën (aardolie), complexe van was ontdane lichte; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen die wordt verkregen uit een katalytisch wasverwijderingsproces. Bestaat uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit lager dan 19 10-6 m2.s-1 bij 40 °C. Bevat naar verhouding weinig gewone paraffinen.)
649-480-00-9
265-180-7
64742-76-3
L
Smeeroliën (aardolie), C20-50-, met waterstof behandelde uit neutrale olie verkregen, hoge viscositeit; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen, verkregen door de behandeling van lichte vacuümgasolie, zware vacuümgasolie en solventgedeasfalteerde residuolie met waterstof in de aanwezigheid van een katalysator in een proces met twee fasen met tussen de fasen in verwijdering van was. Bestaat voornamelijk uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit van ongeveer 112 10-6 m2.s-1 bij 40 °C. Bevat een relatief grote hoeveelheid verzadigde koolwaterstoffen.)
649-481-00-4
276-736-3
72623-85-9
L
Smeeroliën (aardolie), C15-30-, met waterstof behandelde uit neutrale olie verkregen; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen, verkregen door de behandeling van lichte vacuümgasolie en zware vacuümgasolie met waterstof in de aanwezigheid van een katalysator in een proces met twee fasen met tussen de fasen in verwijdering van was. Bestaat voornamelijk uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit van ongeveer 15 10-6 m2.s-1 bij 40 °C. Bevat een relatief grote hoeveelheid verzadigde koolwaterstoffen.)
649-482-00-X
```

### eu-reach-regulation-1907-2006 p-7fb78afb58789c4b0efe869d (context by lk-bc51185e-f36e-4e79-845f-7704a932bf06)

```text
276-737-9
72623-86-0
L
Smeeroliën (aardolie), C20-50-, uit met waterstof behandelde neutrale olie verkregen; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen, verkregen door de behandeling van lichte vacuümgasolie, zware vacuümgasolie en solventgedeasfalteerde residuolie met waterstof in de aanwezigheid van een katalysator in twee fasen met tussen de fasen in verwijdering van was. Bestaat voornamelijk uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit van ongeveer 32 10-6 m2.s-1 bij 40 °C. Bevat een relatief grote hoeveelheid verzadigde koolwaterstoffen.)
649-483-00-5
276-738-4
72623-87-1
L
Smeeroliën; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen die wordt verkregen uit solventextractie- en wasverwijderingsprocessen. Bestaat voornamelijk uit verzadigde C15-50-koolwaterstoffen.)
649-484-00-0
278-012-2
74869-22-0
L
Destillaten (aardolie), complexe van was ontdane zware paraffinehoudende; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen die wordt verkregen door het verwijderen van was uit een zwaar paraffinehoudend destillaat. Bestaat voornamelijk uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit groter dan of gelijk aan 19 10-6 m2.s-1 bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-485-00-6
292-613-7
90640-91-8
```

### eu-reach-regulation-1907-2006 p-46cfcccb7ea50f3bc41af7c1 (context by lk-bc51185e-f36e-4e79-845f-7704a932bf07)

```text
211-128-3
630-08-0
Loodhexafluorsilicaat
009-014-00-1
247-278-1
25808-74-6
▼M14
Afvalslik en bezinksel, elektrolytische koperzuivering, ontkoperd
028-015-00-8
305-433-1
94551-87-8
Kiezelzuur, loodnikkelzout
028-050-00-9
—
68130-19-8
▼M61
Methylkwikchloride
080-012-00-0
204-064-2
115-09-3
```

### eu-reach-regulation-1907-2006 p-d154d42372d77ea2bf98e940 (cited by lk-bc51185e-f36e-4e79-845f-7704a932bf07)

```text
▼M73
Loodverbindingen, met uitzondering van stoffen die elders in bijlage VI bij Verordening (EG) nr. 1272/2008 zijn vermeld
082-001-00-6
—
—
A
▼C1
Loodalkylen
082-002-00-1
A ►M5 — ◄
Loodazide
082-003-00-7
236-542-1
13424-46-9
Loodchromaat
082-004-00-2
231-846-0
7758-97-6
Looddi(acetaat)
082-005-00-8
```

### eu-reach-regulation-1907-2006 p-a4e243767ab1c2ddd3d0631a (context by lk-bc51185e-f36e-4e79-845f-7704a932bf07)

```text
206-104-4
301-04-2
Triloodbis(orthofosfaat)
082-006-00-3
231-205-5
7446-27-7
Loodacetaat, basisch
082-007-00-9
215-630-3
1335-32-6
Lood(II)methaansulfonaat
082-008-00-4
401-750-5
17570-76-2
Loodsulfochromaat geel
(Deze stof staat beschreven in de Colour Index onder het Colour Index Constitution Number C.I. 77603.)
082-009-00-X
215-693-7
1344-37-2
Loodchromaatmolybdaatsulfaat rood
```

### eu-reach-regulation-1907-2006 p-b5dc5f00af0877233024459c (context by lk-bc51185e-f36e-4e79-845f-7704a932bf07)

```text
310-013-6
102110-15-6
P
Residuen (aardolie), stoomgekraakte lichte, aromatisch;
Nafta met laag kookpunt – niet gespecificeerd;
[Een complexe verzameling koolwaterstoffen, verkregen door destillatie van de producten uit stoomkraak- of vergelijkbare processen, na verwijdering van de zeer lichte producten, resulterend in een residu dat begint met koolwaterstoffen groter dan C5. Bestaat voornamelijk uit aromatische koolwaterstoffen groter dan C5 en kookt boven ongeveer 40 °C (104 °F).]
649-400-00-2
310-057-6
102110-55-4
P
Koolwaterstoffen, C≥5-, rijk aan C5-6;
Nafta met laag kookpunt – niet gespecificeerd
649-401-00-8
270-690-8
68476-50-6
P
Koolwaterstoffen, rijk aan C5;
Nafta met laag kookpunt – niet gespecificeerd
649-402-00-3
270-695-5
```

### eu-reach-regulation-1907-2006 p-d6e55acfb667698748a6dd6e (cited by lk-bc51185e-f36e-4e79-845f-7704a932bf07)

```text
68476-55-1
P
Aromatische koolwaterstoffen, C8-10-;
Nafta met laag kookpunt – niet gespecificeerd
649-403-00-9
292-695-4
90989-39-2
P
▼C1
Aanhangsel 5
▼M61
Vermelding 30 — Voor de voortplanting giftige stoffen: categorie 1A
▼C1
Stoffen
Catalogusnummer
EG-nummer
CAS-nummer
Nota’s
Koolmonoxide
006-001-00-2
```

### eu-reach-regulation-1907-2006 p-bed4ea6bff2eabf9d0d47c4e (context by lk-bc51185e-f36e-4e79-845f-7704a932bf07, lk-bc51185e-f36e-4e79-845f-7704a932bf08, lk-bc51185e-f36e-4e79-845f-7704a932bf09)

```text
b) het onderhoud van installaties en apparaten die op 18 juni 1994 reeds in een lidstaat in bedrijf waren.
Voor de toepassing van punt a) mogen de lidstaten ter wille van de bescherming van de gezondheid en het milieu het gebruik op hun grondgebied van deze installaties of apparaten vóór hun afdanking verbieden.
25. Monomethyldichloordifenylmethaan
Handelsnaam: Ugilec 121
Ugilec 21
Mag niet in de handel worden gebracht of worden gebruikt als stof of in mengsels.
Voorwerpen die deze stof bevatten, mogen niet in de handel worden gebracht.
26. Monomethyldibroomdifenylmethaan, broombenzylbroomtolueen, mengsel van isomeren
Handelsnaam: DBBT
CAS-nr. 99688-47-8
Mag niet in de handel worden gebracht of worden gebruikt als stof of in mengsels.
Voorwerpen die deze stof bevatten, mogen niet in de handel worden gebracht.
27. Nikkel
CAS-nr. 7440-02-0
EG-nr. 231-111-4 en nikkelverbindingen
1. Mogen niet worden gebruikt:
a) in staafjes die in gaatjes in de oren en in andere delen van het menselijke lichaam worden geplaatst, tenzij de hoeveelheid nikkel die uit dergelijke staafjes vrijkomt, niet groter is dan 0,2 μg/cm2/week (migratielimiet);
b) in voorwerpen bestemd om in direct en langdurig contact met de huid te komen, zoals:
— oorbellen,
— halskettingen, armbanden en kettingen, enkelringen en vingerringen,
```

### eu-reach-regulation-1907-2006 p-2f0deba64ba7d009ad29073c (cited by lk-bc51185e-f36e-4e79-845f-7704a932bf07, lk-bc51185e-f36e-4e79-845f-7704a932bf08, lk-bc51185e-f36e-4e79-845f-7704a932bf09)

```text
— armbandhorlogekasten, horlogebanden en -sluitingen,
— drukknopen, sluitingen, klinknagels, ritssluitingen en metalen merktekens, wanneer deze in kleding worden gebruikt,
indien de hoeveelheid nikkel die vrijkomt uit delen van deze voorwerpen die in direct en langdurig contact met de huid komen, groter is dan 0,5 μg/cm2/week;
c) in voorwerpen zoals de onder b) genoemde, wanneer deze een niet-nikkelen coating hebben, tenzij deze coating voldoende is om ervoor te zorgen dat de hoeveelheid nikkel die vrijkomt uit de delen van dergelijke voorwerpen die in direct en langdurig contact met de huid komen, niet groter is dan 0,5 μg/cm2/week gedurende een periode van ten minste twee jaar van normaal gebruik van het voorwerp.
2. Voorwerpen die onder punt 1 vallen, mogen niet in de handel worden gebracht tenzij zij voldoen aan de in dat punt genoemde voorschriften.
3. De door het Europees Comité voor Normalisatie (CEN) vastgestelde normen worden gebruikt als testmethoden om aan te tonen dat voorwerpen aan de punten 1 en 2 voldoen.
►M49 28. Stoffen die in bijlage VI, deel 3, van Verordening (EG) nr. 1272/2008 als kankerverwekkende stof van categorie 1A of 1B zijn ingedeeld en in respectievelijk aanhangsel 1 of 2 zijn opgenomen.
29. Stoffen die in bijlage VI, deel 3, van Verordening (EG) nr. 1272/2008 als in geslachtscellen mutagene stof van categorie 1A of 1B zijn ingedeeld en in respectievelijk aanhangsel 3 of 4 zijn opgenomen.
30. Stoffen die in bijlage VI, deel 3, van Verordening (EG) nr. 1272/2008 als voor de voortplanting giftige stof van categorie 1A of 1B zijn ingedeeld en in respectievelijk aanhangsel 5 of 6 zijn opgenomen. ◄
Onverminderd de andere delen van deze bijlage is het volgende op de vermeldingen 28 tot en met 30 van toepassing:
1. Mogen niet in de handel worden gebracht of worden gebruikt:
— als stof,
— als bestanddeel van andere stoffen, of
— in mengsels,
voor levering aan het grote publiek, in afzonderlijke concentraties gelijk aan of groter dan:
— hetzij de in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 vastgestelde desbetreffende specifieke concentratiegrens,
►M3
— hetzij de in deel 3 van bijlage I bij Verordening (EG) nr. 1272/2008 vastgestelde desbetreffende algemene concentratiegrens.
◄
Onverminderd de toepassing van andere communautaire bepalingen inzake de indeling, verpakking en etikettering van stoffen en mengsels zorgen de leveranciers er vóór het in de handel brengen voor dat op de verpakking van dergelijke stoffen en mengsels zichtbaar, leesbaar en onuitwisbaar het volgende wordt vermeld:
```

### eu-reach-regulation-1907-2006 p-fcb72f4013916f2e350f5bdb (cited by lk-bc51185e-f36e-4e79-845f-7704a932bf07, lk-bc51185e-f36e-4e79-845f-7704a932bf08, lk-bc51185e-f36e-4e79-845f-7704a932bf09)

```text
„Uitsluitend voor gebruik door professionele gebruiker”.
2. Punt 1 is echter niet van toepassing op:
a) geneesmiddelen voor menselijk of diergeneeskundig gebruik in de zin van Richtlijn 2001/82/EG en Richtlijn 2001/83/EG;
b) cosmetische producten in de zin van Richtlijn 76/768/EEG;
c) de volgende brandstoffen en olieproducten:
— brandstoffen als bedoeld in Richtlijn 98/70/EG,
— derivaten van minerale oliën, bestemd voor gebruik als brandstof in mobiele of vaste verbrandingsinstallaties,
— brandstoffen die in een gesloten systeem worden verkocht (bijvoorbeeld flessen vloeibaar gas);
►M3
d) kunstschilderverven die onder Verordening (EG) nr. 1272/2008 vallen; ◄ ►M14
e) de in aanhangsel 11, kolom 1, vermelde stoffen voor de in kolom 2 van dat aanhangsel vermelde toepassingen. Indien in kolom 2 van aanhangsel 11 een datum wordt vermeld, geldt de afwijking tot en met die datum; ◄ ►M61
f) hulpmiddelen die onder Verordening (EU) 2017/745 vallen. ◄
31.
a) Creosoot; benzol-wasolie
CAS-nr. 8001-58-9
EG-nr. 232-287-5
b) Creosootolie; benzol-wasolie
CAS-nr. 61789-28-4
EG-nr. 263-047-8
c) Destillaten (koolteer), naftaleenoliën; naftaleenolie
```

### eu-reach-regulation-1907-2006 p-106710999fcf41d45aa88ed5 (context by lk-bc51185e-f36e-4e79-845f-7704a932bf07, lk-bc51185e-f36e-4e79-845f-7704a932bf08, lk-bc51185e-f36e-4e79-845f-7704a932bf09)

```text
CAS-nr. 84650-04-4
EG-nr. 283-484-8
d) Creosootolie, acenafteenfractie; benzol-wasolie
CAS-nr. 90640-84-9
EG-nr. 283-484-8EG-nr. 292-605-3
e) Destillaten (koolteer), bovenste; zware antraceenolie
CAS-nr. 65996-91-0
EG-nr. 266-026-1
f) Antraceenolie
CAS-nr. 90640-80-5
EG-nr. 292-602-7
g) Teerzuren, kool, ruw; ruwe fenolen
CAS-nr. 65996-85-2
EG-nr. 266-019-3
h) Creosoot, hout
CAS-nr. 8021-39-4
EG-nr. 232-419-1
i) Lagetemperatuurkoolteerolie, alkalische; extractieresiduen (kool), lagetemperatuurkoolteer-alkalische
CAS-nr. 122384-78-5
EG-nr. 310-191-5
```

### eu-reach-regulation-1907-2006 p-e9e0b7ecdd4cefffaad70803 (context by lk-bc51185e-f36e-4e79-845f-7704a932bf07)

```text
270-751-9
68477-70-3
►M5 — ◄ K
Gassen (aardolie), bodemfracties uit depropanisator van katalytisch gekraakte gasolie, C4-rijk zuurvrij; Petroleumgas
(Een complexe verzameling koolwaterstoffen, verkregen door de fractionering van katalytisch gekraakte gasolie-koolwaterstofstroom en behandeld om waterstofsulfide en andere zure bestanddelen te verwijderen. Bestaat uit koolwaterstoffen, C3 tot en met C5, overwegend C4.)
649-208-00-9
270-752-4
68477-71-4
►M5 — ◄ K
Gassen (aardolie), katalytisch gekraakte nafta onderste debutanisatorfracties, C3-5-rijk; Petroleumgas
(Een complexe verzameling koolwaterstoffen, verkregen door de stabilisatie van katalytisch gekraakte nafta. Bestaat uit alifatische koolwaterstoffen, overwegend C3 tot en met C5.)
649-209-00-4
270-754-5
68477-72-5
►M5 — ◄ K
Restgas (aardolie), geïsomeriseerde nafta fractioneringsstabilisator; Petroleumgas
(Een complexe verzameling koolwaterstoffen, verkregen uit de fractioneringsstabilisatieproducten van geïsomeriseerde nafta. Bestaat voornamelijk uit koolwaterstoffen, overwegend C1 tot en met C4.)
649-210-00-X
269-628-2
68308-08-7
```

### eu-reach-regulation-1907-2006 p-c36ff17f3850c8b3ed873315 (cited by lk-bc51185e-f36e-4e79-845f-7704a932bf07)

```text
►M5 — ◄ K
Erioniet
650-012-00-0
12510-42-8
Asbest
650-013-00-6
12001-29-5
12001-28-4
132207-32-0
12172-73-5
77536-66-4
77536-68-6
77536-67-5
Aanhangsel 2
▼M61
Vermelding 28 — Kankerverwekkende stoffen: categorie 1B
▼C1
Stoffen
Catalogusnummer
EG-nummer
```

### eu-reach-regulation-1907-2006 p-c7f2a5171df9677d542430ac (context by lk-bc51185e-f36e-4e79-845f-7704a932bf07)

```text
CAS-nummer
Nota’s
Beryllium
004-001-00-7
231-150-7
7440-41-7
Berylliumverbindingen met uitzondering van beryllium-aluminiumsilicaat
004-002-00-2
Berylliumoxide
004-003-00-8
215-133-1
1304-56-9
►M5 — ◄
▼M82
Diuron (ISO); 3-(3,4-Dichloorfenyl)-1,1-dimethylureum
006-015-00-9
206-354-4
330-54-1
▼C1
Sulfallaat (ISO); 2-chloorallyldiethyldithiocarbamaat
```

### eu-reach-regulation-1907-2006 p-bbb0aeb818db9a9f4486cd7f (context by lk-bc51185e-f36e-4e79-845f-7704a932bf07)

```text
Cadmiumsulfaat
048-009-00-9
233-331-6
10124-36-4
►M5 — ◄
Cadmiumsulfide
048-010-00-4
215-147-8
1306-23-6
►M5 — ◄
Cadmium (pyrofoor)
048-011-00-X
231-152-8
7440-43-9
►M5 — ◄
▼M49
Cadmiumcarbonaat
048-012-00-5
208-168-9
513-78-0
```

### eu-reach-regulation-1907-2006 p-1f53a34bebd0cfca652bcf1d (cited by lk-bc51185e-f36e-4e79-845f-7704a932bf07)

```text
Cadmiumhydroxide; cadmiumdihydroxide
048-013-00-0
244-168-5
21041-95-2
Cadmiumnitraat; cadmiumdinitraat
048-014-00-6
233-710-6
10325-94-7
▼M14
Loodchromaat
082-004-00-2
231-846-0
7758-97-6
Loodsulfochromaat geel;
C.I. Pigment Yellow 34;
[Deze stof staat beschreven in de Colour Index onder het Colour Index Constitution Number, C.I. 77603.]
082-009-00-X
215-693-7
1344-37-2
Loodchromaatmolybdaatsulfaat rood
```

### eu-reach-regulation-1907-2006 p-5c1bc423e37adaa2fec25507 (context by lk-bc51185e-f36e-4e79-845f-7704a932bf07)

```text
C.I. Pigment Red 104;
[Deze stof staat beschreven in de Colour Index onder het Colour Index Constitution Number, C.I. 77605.]
082-010-00-5
235-759-9
12656-85-8
▼C1
Isopreen (gestabiliseerd)
2-methyl-1,3-butadieen
601-014-00-5
201-143-3
78-79-5
D
▼M73
Cumeen
601-024-00-X
202-704-5
98-82-8
▼C1
Benzoapyreen; benzod, e,fchryseen
601-032-00-3
```

### eu-reach-regulation-1907-2006 p-2399c27e59ca3d5809a82f23 (context by lk-bc51185e-f36e-4e79-845f-7704a932bf07, lk-bc51185e-f36e-4e79-845f-7704a932bf09)

```text
b)
andere informatie over het bioaccumulatiepotentieel, mits de geschiktheid en betrouwbaarheid ervan redelijkerwijze kunnen worden aangetoond, zoals:
—
resultaten van een bioaccumulatieonderzoek aan terrestrische soorten;
—
gegevens uit wetenschappelijke analyses van menselijke lichaamsvochten of weefsels, zoals bloed, melk of vet;
—
detectie van een verhoogd niveau in biota, met name in bedreigde diersoorten of in kwetsbare populaties, vergeleken met het niveau in het omringende milieu;
—
resultaten van een onderzoek naar de chronische toxiciteit bij dieren;
—
beoordeling van het toxicokinetisch gedrag van de stof;
c)
informatie over het vermogen van de stof tot biomagnificatie in de voedselketen, voor zover mogelijk uitgedrukt door biomagnificatiefactoren of trofische magnificatiefactoren.
3.2.3. Beoordeling van T-eigenschappen:
a)
resultaten van onderzoek naar toxiciteit op lange termijn bij ongewervelde dieren overeenkomstig punt 9.1.5 van bijlage IX;
b)
resultaten van onderzoek naar toxiciteit op lange termijn bij vissen overeenkomstig punt 9.1.6 van bijlage IX;
c)
```

### eu-reach-regulation-1907-2006 p-94ac4500d1d9125217be0072 (cited by lk-bc51185e-f36e-4e79-845f-7704a932bf07, lk-bc51185e-f36e-4e79-845f-7704a932bf09)

```text
resultaten van groeiremmingsonderzoek bij waterplanten overeenkomstig punt 9.1.2 van bijlage VII;
d)
de stof voldoet aan de criteria om te worden ingedeeld als „kankerverwekkend” van categorie 1A of 1B (toegekende waarschuwingszinnen: H350 of H350i), „mutageen voor kiemcellen” van categorie 1A of 1B (toegekende waarschuwingszin: H340), „giftig voor de voortplanting” van categorie 1A, 1B en/of 2 (toegekende waarschuwingszinnen: H360, H360F, H360D, H360FD, H360Fd, H360fD, H361, H361f, H361d of H361fd) of „toxisch voor specifieke doelorganen na herhaalde dosis” van categorie 1 of 2 (toegekende waarschuwingszinnen: H372 of H373) overeenkomstig Verordening (EG) nr. 1272/2008;
e)
resultaten van onderzoek naar toxiciteit op lange termijn of giftigheid voor de voortplanting bij vogels overeenkomstig punt 9.6.1 van bijlage X;
f)
andere informatie, mits de geschiktheid en betrouwbaarheid ervan redelijkerwijze kunnen worden aangetoond.
▼C1
BIJLAGE XIV
LIJST VAN AUTORISATIEPLICHTIGE STOFFEN
▼C4
Vermelding nr.
Stof
Intrinsieke eigenschap(pen) bedoeld in artikel 57
Overgangsregelingen
Vrijgestelde (categorieën van) vormen van gebruik
Herbeoordelingsperioden
Uiterste aanvraagdatum (1)
Verbodsdatum (2)
1.
```

### eu-reach-regulation-1907-2006 p-f3207fa3663a32a40df6ee91 (context by lk-bc51185e-f36e-4e79-845f-7704a932bf07, lk-bc51185e-f36e-4e79-845f-7704a932bf09)

```text
5-tert-butyl-2,4,6-trinitro-m-xyleen
(Muskusxyleen)
EG-nr.: 201-329-4
CAS-nr.: 81-15-2
zPzB
21 februari 2013
21 augustus 2014
—
—
2.
4,4’-diaminodifenylmethaan
(MDA)
EG-nr.: 202-974-4
CAS-nr.: 101-77-9
Kankerverwekkend
(categorie 1B)
21 februari 2013
21 augustus 2014
—
—
```

### eu-reach-regulation-1907-2006 p-463268aa669e6ac0c4e4a3e6 (context by lk-bc51185e-f36e-4e79-845f-7704a932bf07)

```text
14 juni 2023 voor vormen van gebruik in mengsels met een DIBP-gehalte van 0,1 gewichtsprocent of meer en minder dan 0,3 gewichtsprocent.
a) 21 februari 2015**
b) In afwijking van het bepaalde in punt a):
14 december 2024 voor vormen van gebruik in mengsels met een DIBP-gehalte van 0,1 gewichtsprocent of meer en minder dan 0,3 gewichtsprocent.
—
—
▼M15
8.
Diarseentrioxide
EC-nr.: 215-481-4
CAS-nr.: 1327-53-3
Kankerverwekkend
(categorie 1A)
21 november 2013
21 mei 2015
—
—
9.
Diarseenpentaoxide
EC-nr.: 215-116-9
```

### eu-reach-regulation-1907-2006 p-53ce676ace6b1fe593d99ef8 (cited by lk-bc51185e-f36e-4e79-845f-7704a932bf07)

```text
CAS-nr.: 1303-28-2
Kankerverwekkend
(categorie 1A)
21 november 2013
21 mei 2015
—
—
10.
Loodchromaat
EC-nr.: 231-846-0
CAS-nr.: 7758-97-6
Kankerverwekkend
(categorie 1B)
Giftig voor de voortplanting
(categorie 1A)
21 november 2013 ►M43 (*1) ◄
21 mei 2015 ►M43 (*2) ◄
—
—
11.
```

### eu-reach-regulation-1907-2006 p-eff26f1e0ea0afd5dffcceea (context by lk-bc51185e-f36e-4e79-845f-7704a932bf07)

```text
Loodsulfochromaat geel
(C.I. Pigment Yellow 34)
EC-nr.: 215-693-7
CAS-nr.: 1344-37-2
Kankerverwekkend
(categorie 1B)
Giftig voor de voortplanting
(categorie 1A)
21 november 2013 ►M43 (*1) ◄
21 mei 2015 ►M43 (*2) ◄
—
—
12.
Loodchromaatmolybdaatsulfaat rood
(C. I. Pigment Red 104)
EC-nr.: 235-759-9
CAS-nr.: 12656-85-8
Kankerverwekkend
(categorie 1B)
Giftig voor de voortplanting
```

### eu-reach-regulation-1907-2006 p-04009c1cf4ef0871aeee10e5 (context by lk-bc51185e-f36e-4e79-845f-7704a932bf08)

```text
031-001-00-4
215-114-8
1303-00-0
▼M73
Ammoniumbromide
035-005-00-7
235-183-8
12124-97-9
▼C1
Cadmiumfluoride
048-006-00-2
232-222-0
7790-79-6
►M5 — ◄
Cadmiumchloride
048-008-00-3
233-296-7
10108-64-2
►M5 — ◄
Cadmiumsulfaat
```

### eu-reach-regulation-1907-2006 p-0ffb5298da54bd2ad2f49d13 (cited by lk-bc51185e-f36e-4e79-845f-7704a932bf08)

```text
048-009-00-9
233-331-6
10124-36-4
►M5 — ◄
▼M73
Tributyltinverbindingen, met uitzondering van stoffen die elders in bijlage VI bij Verordening (EG) nr. 1272/2008 zijn vermeld
050-008-00-3
—
—
▼M69
Dichloordioctylstannaan
050-021-00-4
222-583-2
3542-36-7
▼M14
Dibutyltindichloride;
(DBTC)
050-022-00-X
211-670-0
683-18-1
```

### eu-reach-regulation-1907-2006 p-296f6f612b022b1d466e9773 (context by lk-bc51185e-f36e-4e79-845f-7704a932bf08)

```text
▼M26
2-ethylhexyl-10-ethyl-4,4-dioctyl-7-oxo-8-oxa-3,5-dithia-4-stannatetradecanoaat
050-027-00-7
239-622-4
15571-58-1
▼M49
Dibutyltindilauraat; ibutyl[bis(dodecanoyloxy)]stannaan
050-030-00-3
201-039-8
77-58-7
▼M69
Dioctyltindilauraat; [1]
stannaan, dioctyl-, bis(kokos-acyloxy)derivaten [2]
050-031-00-9
222-883-3 [1]
293-901-5 [2]
3648-18-8 [1]
91648-39-4 [2]
▼M73
Dibutyltinbis(2-ethylhexanoaat)
```

### eu-reach-regulation-1907-2006 p-68851c6f5f02179dab635c7f (context by lk-bc51185e-f36e-4e79-845f-7704a932bf08, lk-bc51185e-f36e-4e79-845f-7704a932bf09)

```text
1,2-Dibroom-3-chloorpropaan
602-021-00-6
202-479-3
96-12-8
2-Broompropaan
602-085-00-5
200-855-1
75-26-3
►M5 — ◄
▼M45
Warfarine (ISO);
4-hydroxy-3-(3-oxo-1-fenylbutyl)-2H-chromeen-2-on; [1]
(S)-4-hydroxy-3-(3-oxo-1-fenylbutyl)-2-benzopyron; [2]
(R)-4-hydroxy-3-(3-oxo-1-fenylbutyl)-2-benzopyron [3]
607-056-00-0
201-377-6 [1]
226-907-3 [2]
226-908-9 [3]
81-81-2 [1]
5543-57-7 [2]
```

### eu-reach-regulation-1907-2006 p-0e7d14da5fac066a01f9ffd8 (cited by lk-bc51185e-f36e-4e79-845f-7704a932bf08, lk-bc51185e-f36e-4e79-845f-7704a932bf09)

```text
5543-58-8 [3]
▼M45
Brodifacoum (ISO);
4-hydroxy-3-(3-(4′-broom-4-bifenylyl)-1,2,3,4-tetrahydro-1-naftyl)cumarine
607-172-00-1
259-980-5
56073-10-0
▼C1
Loodtrinitroresocinaat
609-019-00-4
239-290-0
15245-44-0
Aanhangsel 6
▼M61
Vermelding 30 — Voor de voortplanting giftige stoffen: categorie 1B
▼C1
Stoffen
Catalogusnummer
EG-nummer
CAS-nummer
```

### eu-reach-regulation-1907-2006 p-317afd154fc75f242123dada (context by lk-bc51185e-f36e-4e79-845f-7704a932bf08, lk-bc51185e-f36e-4e79-845f-7704a932bf09)

```text
Nota’s
▼M14
Dibutyltinhydrogeenboraat
005-006-00-7
401-040-5
75113-37-0
Boorzuur; [1]
005-007-00-2
233-139-2 [1]
10043-35-3 [1]
Boorzuur, ruw, natuurlijk, met een gehalte aan H3BO3 van niet meer dan 85 gewichtsprocent, berekend op de droge stof [2]
234-343-4 [2]
11113-50-1 [2]
Diboortrioxide;
Booroxide
005-008-00-8
215-125-8
1303-86-2
Dinatriumtetraboraat, watervrij;
005-011-00-4
```

### eu-reach-regulation-1907-2006 p-f69ac8f52005ad40a4cff74b (context by lk-bc51185e-f36e-4e79-845f-7704a932bf09)

```text
2-Methoxyethylacetaat; ethyleenglycolmonomethyletheracetaat; methylglycolacetaat
607-036-00-1
203-772-9
110-49-6
2-Ethoxyethylacetaat; ethyleenglycolmonoethyletheracetaat; ethylglycolacetaat
607-037-00-7
203-839-2
111-15-9
▼M45
Cumatetralyl (ISO); 3-(1,2,3,4-tetrahydro-1-naftyl)-4-hydroxycumarine
607-059-00-7
227-424-0
5836-29-3
▼M49
2,3-epoxypropylmethacrylaat;
Glycidylmethacrylaat
607-123-00-4
203-441-9
106-91-2
▼M45
```

### eu-reach-regulation-1907-2006 p-3b193644abcf0ae1281f4f67 (cited by lk-bc51185e-f36e-4e79-845f-7704a932bf09)

```text
Difenacum (ISO); 3-(3-bifenyl-4-yl-1,2,3,4-tetrahydro-1-naftyl)-4-hydroxycumarine
607-157-00-X
259-978-4
56073-07-5
▼C1
2-Ethylhexyl-3,5-bis(1,1-dimethylethyl)-4-hydroxyfenyl methyl thio acetaat
607-203-00-9
279-452-8
80387-97-9
Bis(2-methoxyethyl)ftalaat
607-228-00-5
204-212-6
117-82-8
▼M73
2-Ethylhexaanzuur en zouten daarvan, met uitzondering van stoffen die elders in bijlage VI bij Verordening (EG) nr. 1272/2008 zijn vermeld
607-230-00-6
—
—
▼C1
2-Methoxypropylacetaat
```

### eu-reach-regulation-1907-2006 p-d6c39727bde430f1a69fc6c6 (context by lk-bc51185e-f36e-4e79-845f-7704a932bf09)

```text
607-251-00-0
274-724-2
70657-70-4
Fluazifop-butyl (ISO); butyl (RS)-2-4-(5-trifluormethyl-2-pyridyloxy)fenoxypropionaat
607-304-00-8
274-125-6
69806-50-4
Vinclozolin (ISO); N-3,5-dichloorfenyl-5-methyl-5-vinyl-1,3-oxazolidine-2,4-dion
607-307-00-4
256-599-6
50471-44-8
Methoxyazijnzuur
607-312-00-1
210-894-6
625-45-6
►M5 — ◄
Bis(2-ethylhexyl)ftalaat; Di-(2-ethylhexyl)ftalaat; DEHP
607-317-00-9
204-211-0
117-81-7
```

### eu-reach-regulation-1907-2006 p-1eb473c750f066cd81c0381a (context by lk-bc51185e-f36e-4e79-845f-7704a932bf09)

```text
Giftig voor de voortplanting
(categorie 1B)
4 januari 2019 ►M56 (*1) ◄
4 juli 2020 ►M56 (*2) ◄
—
—
35.
1,2-Benzeendicarbonzuur, di-C7-11-vertakte en niet-vertakte alkylesters
EG-nr: 271-084-6
CAS-nr: 68515-42-4
Giftig voor de voortplanting
(categorie 1B)
4 januari 2019 ►M56 (*1) ◄
4 juli 2020 ►M56 (*2) ◄
—
—
36.
1,2-Benzeendicarbonzuur, dipentylester, vertakt en niet-vertakt
EG-nr: 284-032-2
CAS-nr: 84777-06-0
```

### eu-reach-regulation-1907-2006 p-fada2ab2d2ffa6ff4dfe9464 (cited by lk-bc51185e-f36e-4e79-845f-7704a932bf09)

```text
Giftig voor de voortplanting
(categorie 1B)
4 januari 2019 ►M56 (*1) ◄
4 juli 2020 ►M56 (*2) ◄
—
—
37.
Bis(2-methoxyethyl)ftalaat
EG-nr: 204-212-6
CAS-nr: 117-82-8
Giftig voor de voortplanting
(categorie 1B)
4 januari 2019 ►M56 (*1) ◄
4 juli 2020 ►M56 (*2) ◄
—
—
38.
Dipentylftalaat
EG-nr: 205-017-9
CAS-nr: 131-18-0
```

### eu-reach-regulation-1907-2006 p-dedbea4136cf8ffc573ddd36 (context by lk-bc51185e-f36e-4e79-845f-7704a932bf09)

```text
Giftig voor de voortplanting
(categorie 1B)
4 januari 2019 ►M56 (*1) ◄
4 juli 2020 ►M56 (*2) ◄
—
—
39.
N-Pentyl-isopentylftalaat
EG-nr: —
CAS-nr: 776297-69-9
Giftig voor de voortplanting
(categorie 1B)
4 januari 2019 ►M56 (*1) ◄
4 juli 2020 ►M56 (*2) ◄
—
—
40.
Antraceenolie
EG-nr: 292-602-7
CAS-nr: 90640-80-5
```

### eu-reach-regulation-1907-2006 p-d71e9d9c83ce5d61dc3c413d (context by lk-bc51185e-f36e-4e79-845f-7704a932bf09)

```text
Leer — Chemische beproevingen voor de bepaling van zekere azokleurstoffen in geverfd leer — Deel 1: Bepaling van bepaalde aromatische amines van azokleurstoffen
EN ISO 17234-1:2010
CEN
EN ISO 17234-2:2011
Leer — Chemische beproevingen voor de bepaling van zekere azokleurstoffen in geverfd leer — Deel 2: Bepaling van 4-aminoazobenzeen
CEN ISO/TS 17234:2003
CEN
EN ISO 14362-1:2017
Textiel — Methoden voor de bepaling van bepaalde aromatische amines afgeleid van azokleurstoffen — Deel 1: Detectie van het gebruik van bepaalde met en zonder extractie van de vezels toegankelijke azokleurstoffen
EN 14362-1:2012
CEN
EN ISO 14362-3:2017
Textiel — Methoden voor de bepaling van bepaalde aromatische amines afgeleid van azokleurstoffen — Deel 3: Detectie van het gebruik van bepaalde azokleurstoffen, die 4-aminoazobenzeen kunnen afgeven
EN 14362-3:2012
▼M14
Aanhangsel 11
Vermeldingen 28 tot en met 30 — Afwijkingen voor bepaalde stoffen
Stoffen
Afwijkingen
1.
```

### eu-reach-regulation-1907-2006 p-06c92744c0f87913aca1e54a (cited by lk-bc51185e-f36e-4e79-845f-7704a932bf09)

```text
a) Natriumperboraat; perboorzuur, natriumzout; perboorzuur, natriumzout, monohydraat; natriumperoxometaboraat; perboorzuur (HBO(O2)), natriumzout, monohydraat; natriumperoxoboraat
CAS-nr. 15120-21-5; 11138-47-9; 12040-72-1; 7632-04-4; 10332-33-9
EG-nr. 239-172-9; 234-390-0; 231-556-4
b) Perboorzuur (H3BO2(O2)), mononatriumzout, trihydraat; perboorzuur, natriumzout, tetrahydraat; perboorzuur (HBO(O2)), natriumzout, tetrahydraat; natriumperoxoboraat-hexahydraat
CAS-nr. 13517-20-9; 37244-98-7; 10486-00-7
EG-nr. 239-172-9; 234-390-0; 231-556-4
Detergentia als gedefinieerd in Verordening (EG) nr. 648/2004 (1). Deze afwijking is van toepassing tot en met 1 juni 2013.
▼M82
2. Cumeen
CAS-nr. 98-82-8
EG-nr. 202-704-5
Als stof als zodanig of als bestanddeel van andere stoffen in:
(a) kerosine die wordt gebruikt als vliegtuigbrandstof die in overeenstemming is met DEF STAN 91-091, ASTM-specificatie D1655 of gelijkwaardige erkende normen en in de handel wordt gebracht onder benamingen als JET-A, JET-A1 of JP-(x);
(b) benzine die wordt gebruikt als vliegtuigbrandstof die in overeenstemming is met DEF STAN 91-090, ASTM D910, ASTM D7547 of gelijkwaardige erkende normen.
(1)
PB L 104 van 8.4.2004, blz. 1.
▼M50
Aanhangsel 12
Vermelding 72 — stoffen waarvoor beperkingen gelden en maximale concentratiegrenswaarden per gewicht in homogene materialen:
Stoffen
```

### eu-reach-regulation-1907-2006 p-3428d27d31383d3aec51d3bd (context by lk-bc51185e-f36e-4e79-845f-7704a932bf09)

```text
Catalogusnr.
CAS-nr.
EG-nr.
Concentratiegrenswaarde per gewicht
Cadmium en cadmiumverbindingen (vermeld in bijlage XVII, vermeldingen 28, 29, 30, aanhangsels 1-6)
—
—
—
1 mg/kg na extractie (uitgedrukt als Cd metaal dat uit het materiaal kan worden verkregen)
Chroom(VI)-verbindingen (vermeld in bijlage XVII, vermeldingen 28, 29, 30, aanhangsels 1-6)
—
—
—
1 mg/kg na extractie (uitgedrukt als Cr VI dat uit het materiaal kan worden verkregen)
Arseenverbindingen (vermeld in bijlage XVII, vermeldingen 28, 29, 30, aanhangsels 1-6)
—
—
—
1 mg/kg na extractie (uitgedrukt als As metaal dat uit het materiaal kan worden verkregen)
Lood en loodverbindingen (vermeld in bijlage XVII, vermeldingen 28, 29, 30, aanhangsels 1-6)
```

### eu-reach-regulation-1907-2006 p-1ba855cf14571c9387e12bf4 (context by lk-bc51185e-f36e-4e79-845f-7704a932bf09)

```text
601-048-00-0
218-01-9
205-923-4
1 mg/kg
Dibenzo[a,h]antraceen
601-041-00-2
53-70-3
200-181-8
1 mg/kg
α, α, α, 4-Tetrachloortolueen; p-chloorbenzotrichloride
602-093-00-9
5216-25-1
226-009-1
1 mg/kg
α, α, α-Trichloortolueen; benzotrichloride
602-038-00-9
98-07-7
202-634-5
1 mg/kg
α-Chloortolueen; benzylchloride
```

### eu-reach-regulation-1907-2006 p-3595f3af248d9f1a3d473032 (cited by lk-bc51185e-f36e-4e79-845f-7704a932bf09)

```text
602-037-00-3
100-44-7
202-853-6
1 mg/kg
Formaldehyde
605-001-00-5
50-00-0
200-001-8
75 mg/kg
1,2-Benzeendicarbonzuur; di-C6-8-vertakte alkylesters, C7-rijk
607-483-00-2
71888-89-6
276-158-1
1 000 mg/kg (afzonderlijk of in combinatie met andere ftalaten in deze vermelding of in andere vermeldingen in bijlage XVII die in bijlage VI, deel 3, bij Verordening (EG) nr. 1272/2008 in een van de gevarenklassen kankerverwekkendheid, mutageniteit in geslachtscellen of voortplantingstoxiciteit, categorie 1A of 1B, zijn ingedeeld.
Bis(2-methoxyethyl)ftalaat
607-228-00-5
117-82-8
204-212-6
1 000 mg/kg (afzonderlijk of in combinatie met andere ftalaten in deze vermelding of in andere vermeldingen in bijlage XVII die in bijlage VI, deel 3, bij Verordening (EG) nr. 1272/2008 in een van de gevarenklassen kankerverwekkendheid, mutageniteit in geslachtscellen of voortplantingstoxiciteit, categorie 1A of 1B, zijn ingedeeld.
Diisopentylftalaat
```

### eu-reach-regulation-1907-2006 p-2850dfdffa6af7a326a1b263 (context by lk-bc51185e-f36e-4e79-845f-7704a932bf09)

```text
607-426-00-1
605-50-5
210-088-4
1 000 mg/kg (afzonderlijk of in combinatie met andere ftalaten in deze vermelding of in andere vermeldingen in bijlage XVII die in bijlage VI, deel 3, bij Verordening (EG) nr. 1272/2008 in een van de gevarenklassen kankerverwekkendheid, mutageniteit in geslachtscellen of voortplantingstoxiciteit, categorie 1A of 1B, zijn ingedeeld.
Di-n-pentylftalaat (DPP)
607-426-00-1
131-18-0
205-017-9
1 000 mg/kg (afzonderlijk of in combinatie met andere ftalaten in deze vermelding of in andere vermeldingen in bijlage XVII die in bijlage VI, deel 3, bij Verordening (EG) nr. 1272/2008 in een van de gevarenklassen kankerverwekkendheid, mutageniteit in geslachtscellen of voortplantingstoxiciteit, categorie 1A of 1B, zijn ingedeeld.
Di-n-hexylftalaat (DPP)
607-702-00-1
84-75-3
201-559-5
1 000 mg/kg (afzonderlijk of in combinatie met andere ftalaten in deze vermelding of in andere vermeldingen in bijlage XVII die in bijlage VI, deel 3, bij Verordening (EG) nr. 1272/2008 in een van de gevarenklassen kankerverwekkendheid, mutageniteit in geslachtscellen of voortplantingstoxiciteit, categorie 1A of 1B, zijn ingedeeld.
N-Methyl-2-pyrrolidon; 1-methyl-2-pyrrolidon (NMP)
606-021-00-7
872-50-4
212-828-1
3 000 mg/kg
N,N-Dimethylaceetamide (DMAC)
```

### eu-reach-regulation-1907-2006 p-b4224420f6ce9f66bd090de3 (context by lk-bc51185e-f36e-4e79-845f-7704a932bf09)

```text
b) het in de handel brengen van D5 en D6 voor gebruik als hulpmiddelen, zoals gedefinieerd in artikel 1, lid 4, van Verordening (EU) 2017/745, voor de behandeling en verzorging van littekens en wonden, het voorkomen van wonden en de verzorging van stoma’s;
c) het in de handel brengen van D5 voor professioneel gebruik bij het reinigen of herstellen van kunstvoorwerpen en antiquiteiten;
d) het in de handel brengen van D4, D5 en D6 voor gebruik als laboratoriumreagens bij onderzoeks- en ontwikkelingsactiviteiten die onder gecontroleerde omstandigheden worden uitgevoerd.
5. Bij wijze van afwijking is punt 1, b), niet van toepassing op het in de handel brengen van D4, D5 en D6:
— als bestanddeel van een siliconenpolymeer als stof als zodanig;
— als bestanddeel van een siliconenpolymeer in een mengsel waarvoor een vrijstelling krachtens punt 6 geldt.
6. Bij wijze van afwijking is punt 1, c), niet van toepassing op het in de handel brengen van mengsels die D4, D5 of D6 als residuen van siliconenpolymeren bevatten, onder de volgende voorwaarden:
a) D4, D5 of D6 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent van de desbetreffende stof in het mengsel, voor gebruik bij hechting, afdichting, lijmen en gieten;
b) D4 in een concentratie gelijk aan of kleiner dan 0,5 gewichtsprocent, of D5 of D6 in een concentratie gelijk aan of kleiner dan 0,3 gewichtsprocent van een van beide stoffen in het mengsel, voor gebruik als beschermende coatings (met inbegrip van mariene coatings);
c) D4, D5 of D6 in een concentratie gelijk aan of kleiner dan 0,2 gewichtsprocent van de desbetreffende stof in het mengsel, voor gebruik als hulpmiddelen zoals gedefinieerd in artikel 1, lid 4, van Verordening (EU) 2017/745 en in artikel 1, lid 2, van Verordening (EU) 2017/746, anders dan de in punt 6, d), genoemde hulpmiddelen;
d) D5 in een concentratie gelijk aan of kleiner dan 0,3 gewichtsprocent in het mengsel of D6 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent in het mengsel, voor gebruik als hulpmiddelen zoals gedefinieerd in artikel 1, lid 4, van Verordening (EU) 2017/745, voor het maken van tandafdrukken;
e) D4 in een concentratie gelijk aan of kleiner dan 0,2 gewichtsprocent in het mengsel, of D5 of D6 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent van een van beide stoffen in het mengsel, voor gebruik als silicone inlegzolen voor paarden, of als hoefijzers;
f) D4, D5 of D6 in een concentratie gelijk aan of kleiner dan 0,5 gewichtsprocent van de desbetreffende stof in het mengsel, voor gebruik als hechtingsbevorderende middelen;
g) D4, D5 of D6 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent van de desbetreffende stof in het mengsel, voor gebruik bij 3D-printen;
h) D5 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent in het mengsel of D6 in een concentratie gelijk aan of kleiner dan 3 gewichtsprocent in het mengsel, voor snelle prototyping en het maken van gietvormen, of hoogwaardige toepassingen met stabilisering met behulp van kwartsvulstof;
i) D5 of D6 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent van een van beide stoffen in het mengsel, voor gebruik bij tampondruk of de vervaardiging van druktampons;
j) D6 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent van het mengsel, voor professioneel gebruik bij het reinigen of herstellen van kunstvoorwerpen en antiquiteiten.
7. Bij wijze van afwijking zijn de punten 1 en 2 niet van toepassing op het in de handel brengen voor gebruik, of op het gebruik, van D5 als oplosmiddel voor de chemische reiniging van textiel, leder en bont in strikt gecontroleerde gesloten systemen met recycling of verbranding van het reinigingsoplosmiddel.
▼M47
71. 1-methyl-2-pyrrolidon
```

### eu-reach-regulation-1907-2006 p-e8f7c5027fe3de318d2941c2 (cited by lk-bc51185e-f36e-4e79-845f-7704a932bf09)

```text
(NMP)
CAS-nr. 872-50-4
EG-nr. 212-828-1
1. Mag niet in de handel worden gebracht als stof als zodanig of in mengsels in een concentratie gelijk aan of groter dan 0,3 % na 9 mei 2020, tenzij de fabrikanten, importeurs en downstreamgebruikers afgeleide doses zonder effect (DNEL's) voor blootstelling van werknemers van 14,4 mg/m3 voor blootstelling via inademing en 4,8 mg/kg/dag bij dermale blootstelling hebben opgenomen in de desbetreffende chemische veiligheidsrapporten en veiligheidsinformatiebladen.
2. Mag niet worden vervaardigd of worden gebruikt als stof als zodanig of in mengsels in een concentratie gelijk aan of groter dan 0,3 % na 9 mei 2020, tenzij de fabrikanten en downstreamgebruikers passende risicobeheersmaatregelen nemen en zorgen voor operationele omstandigheden die garanderen dat de blootstelling van werknemers lager is dan de DNEL's overeenkomstig punt 1.
3. In afwijking van de punten 1 en 2 zijn de daarin vervatte verplichtingen met ingang van 9 mei 2024 van toepassing op het in de handel brengen voor gebruik als of het gebruik als oplosmiddel of reactieve stof bij het coaten van kabels.
▼M50
72. De in kolom 1 van de tabel in aanhangsel 12 vermelde stoffen:
1. Mogen na 1 november 2020 niet in de handel worden gebracht in:
a) kledingstukken of -accessoires;
b) andere textielwaren dan kledingstukken, die onder normale of redelijkerwijs te verwachten gebruiksomstandigheden in vergelijkbare mate als kledingstukken in aanraking komen met de menselijke huid, en
c) schoeisel;
indien de kledingstukken en -accessoires, andere textielwaren dan kledingstukken, of schoeisel bestemd zijn voor gebruik door consumenten en de stof aanwezig is in een concentratie, gemeten in homogeen materiaal, die gelijk is aan of groter is dan de voor die stof in aanhangsel 12 gespecificeerde concentratie.
2. Bij wijze van afwijking en in verband met het in de handel brengen van formaldehyde [CAS-nr. 50-00-0] in jassen, mantels of bekleding van meubels, bedraagt de voor de toepassing van punt 1 relevante concentratie gedurende de periode tussen 1 november 2020 en 1 november 2023 300 mg/kg. Daarna is de in aanhangsel 12 vermelde concentratie van toepassing.
3. Punt 1 is niet van toepassing op:
a) kledingstukken en -accessoires of schoeisel, of delen daarvan, die volledig zijn vervaardigd uit natuurlijk leder, vachten of huiden;
b) decoratieve bevestigingsmiddelen en verbindingsmiddelen van andere materialen dan textiel;
c) tweedehands kledingstukken en -accessoires en andere textielwaren dan kledingstukken of schoeisel;
d) kamerbrede tapijten en vloerbedekkingen van textiel voor gebruik binnenshuis, vloerkleden en lopers.
4. Punt 1 is niet van toepassing op kledingstukken en -accessoires, andere textielwaren dan kledingstukken, of schoeisel die binnen het toepassingsgebied van Verordening (EU) 2016/425 van het Europees Parlement en de Raad (*) of dat van Verordening (EU) 2017/745 van het Europees Parlement en de Raad (**) vallen.
```

### eu-reach-regulation-1907-2006 p-ca5978705e2a22911784e130 (context by lk-bc51185e-f36e-4e79-845f-7704a932bf09)

```text
5. Punt 1, onder b), is niet van toepassing op wegwerptextielwaren. Onder „wegwerptextielwaren” worden textielwaren verstaan die zijn ontworpen om slechts eenmaal of voor een beperkte tijdsduur te worden gebruikt en niet zijn bestemd voor later gebruik voor dezelfde of een vergelijkbare toepassing.
6. De punten 1 en 2 zijn van toepassing onverminderd de toepassing van eventuele strengere beperkingen die in deze bijlage of in andere toepasselijke wetgeving van de Unie zijn opgenomen.
7. De Commissie herziet de vrijstelling van punt 3, onder d), en, indien zij dat passend acht, wijzigt dat punt dienovereenkomstig.
(*) Verordening (EU) 2016/425 van het Europees Parlement en de Raad van 9 maart 2016 betreffende persoonlijke beschermingsmiddelen en tot intrekking van Richtlijn 89/686/EEG van de Raad (PB L 81 van 31.3.2016, blz. 51).
(**) Verordening (EU) 2017/745 van het Europees Parlement en de Raad van 5 april 2017 betreffende medische hulpmiddelen, tot wijziging van Richtlijn 2001/83/EG, Verordening (EG) nr. 178/2002 en Verordening (EG) nr. 1223/2009, en tot intrekking van Richtlijnen 90/385/EEG en 93/42/EEG van de Raad (PB L 117 van 5.5.2017, blz. 1).
▼M53
73. (3,3,4,4,5,5,6,6,7,7,8,8,8-tridecafluoroctyl)silaantriol
Mono-, di- of tri-O-(alkyl)-derivaten daarvan (TDFA's)
1. Mogen niet in de handel worden gebracht voor levering aan het grote publiek na 2 januari 2021, afzonderlijk of in combinatie, in een concentratie gelijk aan of groter dan 2 ppb op basis van het gewicht van de organische oplosmiddelen bevattende mengsels, in sprayproducten.
2. Voor de toepassing van deze vermelding wordt onder „sprayproducten” verstaan: aerosolen, pompsprays en verstuivers die in de handel worden gebracht voor spraytoepassingen voor het waterdicht maken of impregneren.
3. Onverminderd de toepassing van andere EU-bepalingen inzake de indeling, verpakking en etikettering van stoffen en mengsels moet op de verpakking van sprayproducten die (3,3,4,4,5,5,6,6,7,7,8,8,8-tridecafluoroctyl)silaantriol en/of TDFA's bevatten in combinatie met organische oplosmiddelen als bedoeld in punt 1 en die in de handel worden gebracht voor professioneel gebruik duidelijk leesbaar en onuitwisbaar zijn vermeld: „Uitsluitend bestemd voor professionele gebruikers” en „Dodelijk bij inademing” met een afbeelding van het pictogram GHS06.
4. Punt 2.3 van het veiligheidsinformatieblad bevat de volgende informatie: „mengsels van (3,3,4,4,5,5,6,6,7,7,8,8,8-tridecafluoroctyl)silaantriol en/of elk van de mono-, di- of tri-O-(alkyl)-derivaten daarvan in een concentratie gelijk aan of groter dan 2 ppb en organische oplosmiddelen in sprayproducten zijn alleen bedoeld voor professionele gebruikers en worden gemarkeerd met het opschrift „Dodelijk bij inademing”.”
5. Onder de in de punten 1, 3 en 4 bedoelde organische oplosmiddelen vallen ook organische oplosmiddelen gebruikt als aerosoldrijfgas.
▼M59
74. Diisocyanaten, O=C=N-R-N=C=O, waarbij R een alifatische of aromatische koolwaterstofeenheid van onbepaalde lengte is
1. Mogen na 24 augustus 2023 niet als stoffen als zodanig, als bestanddeel in andere stoffen of in mengsels voor industrieel en beroepsmatig gebruik worden gebruikt, tenzij:
a) de concentratie aan diisocyanaten, afzonderlijk en in combinaties, lager is dan 0,1 gewichtsprocent, of
b) de werkgever of de zelfstandige ervoor zorgt dat industriële of beroepsmatige gebruikers vóór het gebruik van de stof(fen) of mengsel(s) met succes een opleiding over het veilig gebruik van diisocyanaten hebben voltooid.
2. Mogen na 24 februari 2022 niet als stoffen als zodanig, als bestanddeel in andere stoffen of in mengsels voor industrieel en beroepsmatig gebruik in de handel worden gebracht, tenzij:
a) de concentratie aan diisocyanaten, afzonderlijk en in combinaties, lager is dan 0,1 gewichtsprocent, of
```

### eu-reach-regulation-1907-2006 p-f39ceeea96378d640f295354 (cited by lk-bc7a8418-d815-43d9-a866-c7b5ca1bce2a)

```text
10.6. Gevaarlijke ontledingsproducten
Vermeld bekende en redelijkerwijs te verwachten gevaarlijke ontledingsproducten die bij gebruik, opslag, lozing en verhitting worden geproduceerd. Gevaarlijke verbrandingsproducten moeten worden opgenomen in rubriek 5 van het veiligheidsinformatieblad.
11. RUBRIEK 11: Toxicologische informatie
Deze rubriek van het veiligheidsinformatieblad is hoofdzakelijk bedoeld voor gebruik door medici, professionals inzake veiligheid en gezondheid op het werk en toxicologen. Verstrek een beknopte maar volledige en begrijpelijke beschrijving van de verschillende toxicologische (gezondheids)effecten, alsook de beschikbare gegevens die voor de vaststelling van die effecten werden gebruikt, en in voorkomend geval eveneens informatie over toxicokinetiek, metabolisme en verspreiding. De informatie in deze rubriek moet overeenkomen met de informatie die is verstrekt in de/het eventueel vereiste registratie en/of chemischeveiligheidsrapport en met de indeling van de stof of het mengsel.
11.1. Informatie over gevarenklassen als omschreven in Verordening (EG) nr. 1272/2008
Verstrek informatie over de volgende relevante gevarenklassen:
a)
acute toxiciteit;
b)
huidcorrosie/-irritatie;
c)
ernstig oogletsel/oogirritatie;
d)
sensibilisatie van de luchtwegen/de huid;
e)
mutageniteit in geslachtscellen;
f)
carcinogeniteit;
g)
giftigheid voor de voortplanting;
```

### eu-reach-regulation-1907-2006 p-3fedf88ea9421417e85d8bb9 (cited by lk-bc7a8418-d815-43d9-a866-c7b5ca1bce2a)

```text
h)
STOT bij eenmalige blootstelling;
i)
STOT bij herhaalde blootstelling;
j)
gevaar bij inademing.
Deze gevaren moeten op het veiligheidsinformatieblad altijd worden vermeld.
Voor registratieplichtige stoffen worden korte samenvattingen van de informatie die is afgeleid van de toepassing van de bijlagen VII tot en met XI opgenomen, en waar nodig eveneens een verwijzing naar de gebruikte testmethoden. Voor registratieplichtige stoffen omvat de informatie tevens het resultaat van de vergelijking van de beschikbare gegevens met de criteria in Verordening (EG) nr. 1272/2008 voor CMR, categorieën 1A en 1B, overeenkomstig punt 1.3.1 van bijlage I bij deze verordening.
11.1.1.
Voor elke gevarenklasse of onderverdeling daarvan moet informatie worden verstrekt. Wanneer wordt vermeld dat de stof of het mengsel niet is ingedeeld voor een specifieke gevarenklasse of onderverdeling daarvan, moet op het veiligheidsinformatieblad duidelijk worden vermeld of dat toe te schrijven is aan een gebrek aan gegevens, de technische onmogelijkheid om de gegevens te verkrijgen, geen afdoende gegevens of afdoende gegevens die niet volstaan voor indeling; in het laatste geval moet op het veiligheidsinformatieblad worden gespecificeerd: “gebaseerd op beschikbare gegevens; aan de indelingscriteria is niet voldaan.”.
11.1.2.
De gegevens die in dit punt worden vermeld moeten betrekking hebben op de stof of het mengsel zoals die in de handel worden gebracht. Voor een mengsel moeten de gegevens de toxicologische eigenschappen van het mengsel als geheel beschrijven, behalve wanneer artikel 6, lid 3, van Verordening (EG) nr. 1272/2008 van toepassing is. Indien beschikbaar moeten eveneens de relevante toxicologische eigenschappen van de gevaarlijke stoffen in een mengsel worden verstrekt, zoals de LD50, acute toxiciteitsschattingen of LC50.
11.1.3.
Wanneer er over de stof of het mengsel een groot aantal testgegevens bestaan, kan het nodig zijn de resultaten van de gebruikte kritische studies samen te vatten, bijvoorbeeld per blootstellingsroute.
11.1.4.
Wanneer niet is voldaan aan de indelingscriteria voor een specifieke gevarenklasse, moet informatie voor onderbouwing van die conclusie worden verstrekt.
11.1.5.
Informatie over waarschijnlijke blootstellingsrouten
Verstrek informatie over waarschijnlijke blootstellingsrouten en de effecten van de stof of het mengsel via elke mogelijke blootstellingsroute: inslikken, inademen of contact met de huid of de ogen. Indien de gezondheidseffecten niet bekend zijn, moet dat worden vermeld.
11.1.6.
```

### eu-reach-regulation-1907-2006 p-296eff7ee8ef4f3eb03a5fcb (context by lk-bc7a8418-d815-43d9-a866-c7b5ca1bce2a)

```text
Symptomen die verband houden met de fysische, chemische en toxicologische eigenschappen
Beschrijf mogelijke schadelijke effecten voor de gezondheid en de symptomen die verband houden met blootstelling aan de stof of het mengsel en de ingrediënten of bekende bijproducten daarvan. Verstrek de beschikbare informatie over de symptomen die verband houden met de fysische, chemische en toxicologische eigenschappen van de stof of het mengsel na blootstelling. Beschrijf de eerste symptomen bij lage blootstelling tot de gevolgen van ernstige blootstelling, zoals “kan hoofdpijn en duizeligheid veroorzaken, gevolgd door flauwvallen of bewusteloosheid; grote dosissen kunnen tot coma en de dood leiden”.
11.1.7.
Uitgestelde en onmiddellijke effecten alsook chronische effecten van kortstondige en langdurige blootstelling
Verstrek informatie over de eventuele uitgestelde of onmiddellijke effecten die mogen worden verwacht na kortstondige of langdurige blootstelling. Verstrek eveneens informatie over acute en chronische gezondheidseffecten in verband met blootstelling van de mens aan de stof of het mengsel. Wanneer gegevens over gezondheidseffecten bij de mens niet beschikbaar zijn, moet de informatie over de experimentele gegevens worden samengevat, waarbij ofwel de gegevens over gezondheidseffecten bij dieren en de diersoorten dan wel de in-vitrotests en de celtypes duidelijk worden geïdentificeerd. Vermeld of de toxicologische gegevens op gegevens over gezondheidseffecten bij mensen of dieren dan wel op in-vitrotests zijn gebaseerd.
11.1.8.
Interactieve effecten
Vermeld informatie over interacties wanneer die relevant en beschikbaar is.
11.1.9.
Gebrek aan specifieke gegevens
Het is niet altijd mogelijk informatie over de gevaren van een stof of een mengsel te verkrijgen. Wanneer er geen gegevens over de specifieke stof of het specifieke mengsel beschikbaar zijn, mogen in voorkomend geval gegevens over soortgelijke stoffen of mengsels worden gebruikt, op voorwaarde dat de relevante soortgelijke stof of het relevante soortgelijke mengsel is vermeld. Wanneer specifieke gegevens niet worden gebruikt, of wanneer er geen gegevens beschikbaar zijn, moet dat duidelijk worden vermeld.
11.1.10.
Mengsels
Wanneer een mengsel niet op zijn gezondheidseffecten als geheel is getest, moet voor een bepaald gezondheidseffect relevante informatie over in rubriek 3 opgenomen relevante stoffen worden verstrekt.
11.1.11.
Informatie over het mengsel versus informatie over de stof
11.1.11.1. De stoffen in een mengsel kunnen in het lichaam op elkaar inwerken, wat resulteert in verschillende graden van absorptie, metabolisme en excretie. Bijgevolg kan de toxische werking veranderen en kan de totale toxiciteit van het mengsel verschillen van die van de stoffen die het bevat. Daarmee moet rekening worden gehouden bij de verstrekking van toxicologische informatie in dit punt van het veiligheidsinformatieblad.
11.1.11.2. Er moet worden overwogen of de concentratie van elke stof voldoende is om bij te dragen tot de algemene gezondheidseffecten van het mengsel. De informatie over toxische effecten moet voor elke stof worden verstrekt, behalve in de volgende gevallen:
a)
wanneer dezelfde informatie vaker voorkomt moet die voor het hele mengsel slechts één keer worden vermeld (bijvoorbeeld wanneer twee stoffen allebei braken en diarree veroorzaken);
```

### eu-reach-regulation-1907-2006 p-7bcb613fb53ea509d4aa879b (context by lk-bc7a8418-d815-43d9-a866-c7b5ca1bce2a)

```text
j)
redoxpotentiaal;
k)
mogelijkheid tot radicaalvorming;
l)
fotokatalytische eigenschappen.
Vermeld andere fysische en chemische parameters indien dat relevant is voor het veilige gebruik van de stof of het mengsel.
10. RUBRIEK 10: Stabiliteit en reactiviteit
In deze rubriek van het veiligheidsinformatieblad moet de stabiliteit van de stof of het mengsel worden beschreven, alsook de mogelijkheid van gevaarlijke reacties die zich onder bepaalde gebruiksomstandigheden en ook bij het vrijkomen in het milieu kunnen voordoen; in voorkomend geval moet naar de gebruikte testmethoden worden verwezen. Wanneer wordt vermeld dat een specifieke eigenschap niet van toepassing is of er over een specifieke eigenschap geen informatie beschikbaar is, moeten de redenen daarvoor worden aangegeven.
10.1. Reactiviteit
10.1.1. Beschrijf de reactiviteitsgevaren van de stof of het mengsel. Verstrek specifieke testgegevens voor de stof of het hele mengsel wanneer die beschikbaar zijn. De informatie kan echter ook op algemene gegevens voor de categorie of soort stof of mengsel zijn gebaseerd wanneer dergelijke gegevens het verwachte gevaar van de stof of het mengsel correct weergeven.
10.1.2. Wanneer voor mengsels geen gegevens beschikbaar zijn, moeten gegevens over de stoffen in het mengsel worden verstrekt. Bij de vaststelling van incompatibele producten moet rekening worden gehouden met de stoffen, recipiënten en verontreinigingen waaraan de stof of het mengsel tijdens het vervoer, de opslag of het gebruik kan worden blootgesteld.
10.2. Chemische stabiliteit
Vermeld of de stof of het mengsel bij normale atmosferische omstandigheden en verwachte temperatuur en druk bij opslag en hantering stabiel of onstabiel is. Beschrijf stabilisatoren die worden of misschien moeten worden gebruikt om de stof of het mengsel chemisch stabiel te houden. Vermeld de mogelijke implicatie voor de veiligheid van een verandering in fysisch voorkomen van de stof of het mengsel. Geef voor ongevoelig gemaakte ontplofbare stoffen informatie over de houdbaarheid en instructies over de wijze waarop de desensibilisatie moet worden gecontroleerd, en vermeld dat het verwijderen van het ongevoeligheidsagens het product tot een ontplofbare stof maakt.
10.3. Mogelijke gevaarlijke reacties
Vermeld in voorkomend geval of de stof of het mengsel kan reageren of polymeriseren, waarbij overdruk of overtollige hitte vrijkomt of andere gevaarlijke omstandigheden worden gecreëerd. Beschrijf de omstandigheden waarin zich gevaarlijke reacties kunnen voordoen.
10.4. Te vermijden omstandigheden
Vermeld omstandigheden zoals temperatuur, druk, licht, schokken, ontladingen van statische elektriciteit, trillingen of andere vormen van fysische belasting die tot een gevaarlijke situatie kunnen leiden (“te vermijden omstandigheden”), in voorkomend geval met een korte beschrijving van de maatregelen die moeten worden genomen om de met dergelijke gevaren verbonden risico’s te beheren. Geef voor ongevoelig gemaakte ontplofbare stoffen informatie over de maatregelen die moeten worden genomen om de onbedoelde verwijdering van het ongevoeligheidsagens te voorkomen, en vermeld de te vermijden omstandigheden indien de stof of het mengsel onvoldoende ongevoelig is gemaakt.
10.5. Chemisch op elkaar inwerkende materialen
Vermeld groepen van stoffen of mengsels of specifieke stoffen, zoals water, lucht, zuren, basen of oxiderende stoffen, waarmee de stof of het mengsel kan reageren waardoor een gevaarlijke situatie ontstaat (zoals een ontploffing, het vrijkomen van giftige of ontvlambare materialen, of het vrijkomen van zeer grote hitte), in voorkomend geval met een korte beschrijving van de maatregelen die moeten worden genomen om de met dergelijke gevaren verbonden risico’s te beheren.
```

### eu-reach-regulation-1907-2006 p-a39340826c54d108933b61c5 (cited by lk-c0b9a146-f577-4c24-97f4-4c6a9c2c50a2)

```text
— polyvinylchloride en copolymeren daarvan (pvc) [3904 10] [3904 21]
— polyurethaan (PUR) [3909 50]
— polyethyleen met lage dichtheid (LDPE), met uitzondering van polyethyleen met lage dichtheid dat wordt gebruikt voor de vervaardiging van gekleurde basispolymeren [3901 10]
— celluloseacetaat (CA) [3912 11]
— celluloseacetaatbutyraat (CAB) [3912 11]
— epoxyharsen [3907 30]
— melamineformaldehydeharsen (MF) [3909 20]
— ureumformaldehydeharsen (UF) [3909 10]
— onverzadigde polyesters (UP) [3907 91]
— polyethyleentereftalaat (pet) [3907 60]
— polybutyleentereftalaat (PBT)
— kristallijn/standaard polystyreen [3903 11]
— acrylonitril-methylmethacrylaat (AMMA)
— vernet polyethyleen (VPE)
— slag-/schokvast polystyreen
— polypropyleen (PP) [3902 10]
Het is verboden uit de bovengenoemde kunststoffen vervaardigde mengsels en voorwerpen in de handel te brengen met een cadmiumconcentratie (uitgedrukt als Cd metaal) van 0,01 gewichtsprocent of meer van de kunststof.
De tweede alinea is echter niet van toepassing op voorwerpen die vóór 10 december 2011 in de handel zijn gebracht.
De eerste en tweede alinea zijn van toepassing onverminderd Richtlijn 94/62/EG (*13) en op grond daarvan vastgestelde besluiten.
Uiterlijk op 19 november 2012 zal de Commissie het Europees Agentschap voor chemische stoffen overeenkomstig artikel 69 verzoeken een dossier overeenkomstig de voorschriften van bijlage XV samen te stellen om te beoordelen of het gebruik van cadmium en cadmiumverbindingen in andere kunststoffen dan die welke in punt 1 zijn vermeld, moet worden beperkt. ►M35
```

### eu-reach-regulation-1907-2006 p-e0c5f9bc216588c34d9805d1 (cited by lk-c0b9a146-f577-4c24-97f4-4c6a9c2c50a2)

```text
2. Mogen in verf met de codes [3208 ] [3209 ] niet worden gebruikt of in de handel worden gebracht in een concentratie (uitgedrukt in Cd metaal) van 0,01 gewichtsprocent of meer.
Voor verf met de codes [3208 ] [3209 ] met een zinkgehalte van meer dan 10 gewichtsprocent van de verf mag de cadmiumconcentratie (uitgedrukt in Cd metaal) geen 0,1 gewichtsprocent of meer bedragen.
Het is verboden geverfde voorwerpen in de handel te brengen met een cadmiumconcentratie (uitgedrukt in Cd metaal) van 0,1 gewichtsprocent of meer van de verf op het geverfde voorwerp. ◄
3. De punten 1 en 2 zijn echter niet van toepassing op voorwerpen die om veiligheidsredenen met cadmiumhoudende mengsels zijn gekleurd.
4. De tweede alinea van punt 1 is echter niet van toepassing op:
— uit pvc-afval vervaardigde mengsels (hierna „nuttig toegepast pvc” te noemen),
— mengsels en voorwerpen die nuttig toegepast pvc bevatten, indien de cadmiumconcentratie ervan (uitgedrukt als Cd metaal) niet hoger is dan 0,1 gewichtsprocent van de kunststof voor de volgende toepassingen van hard pvc:
—
a) profielen en stijve platen voor bouwtoepassingen,
b) deuren, ramen, luiken, muren, jaloezieën, hekken en dakgoten,
c) dekken en terrassen,
d) kabelgoten,
e) leidingen voor water dat geen drinkwater is, indien het nuttige toegepaste pvc in de middelste laag van een meerlagige leiding wordt gebruikt en geheel wordt bedekt door een laag van nieuw geproduceerd pvc dat aan de bepalingen van punt 1 voldoet.
Alvorens mengsels en voorwerpen die nuttig toegepast pvc bevatten voor het eerst in de handel te brengen, zorgen leveranciers ervoor dat zij voorzien zijn van de volgende zichtbare, leesbare en onuitwisbare vermelding: „Bevat nuttig toegepast pvc”, dan wel van het volgende pictogram:
Overeenkomstig artikel 69 van deze richtlijn zal de in punt 4 genoemde uitzondering vóór 31 december 2017 worden herzien, met name om de grenswaarde voor cadmium te verlagen en de uitzondering voor de onder a) tot en met e) genoemde toepassingen opnieuw te beoordelen. ◄
5. Voor de toepassing van deze vermelding wordt onder „cadmeren” verstaan het aanbrengen van lagen of bekledingen van metallisch cadmium op een metaaloppervlak.
Mogen niet worden gebruikt voor het cadmeren van metalen voorwerpen of onderdelen van voorwerpen die in de hierna genoemde sectoren/toepassingen worden gebruikt:
a) apparatuur en machines voor
— de voedingsindustrie [8210] [8417 20] [8419 81] [8421 11] [8421 22] [8422] [8435] [8437] [8438] [8476 11]
— de landbouw [8419 31] [8424 81] [8432] [8433] [8434] [8436]
```

### eu-reach-regulation-1907-2006 p-17708bf335fdf3487c05527b (context by lk-c0b9a146-f577-4c24-97f4-4c6a9c2c50a2)

```text
— koelen en invriezen [8418]
— drukkerijen en boekbinderijen [8440] [8442] [8443]
b) apparatuur en machines voor de fabricage van
— huishoudapparaten [7321] [8421 12] [8450] [8509] [8516]
— meubilair [8465] [8466] [9401] [9402] [9403] [9404]
— toiletartikelen en sanitaire artikelen [7324]
— centrale verwarming en klimaatregeling [7322] [8403] [8404] [8415]
Ongeacht gebruik of eindbestemming is het in alle gevallen verboden gecadmeerde voorwerpen of componenten van die voorwerpen die in de onder a) en b) genoemde sectoren/toepassingen worden gebruikt en voorwerpen die in de onder b) genoemde sectoren worden vervaardigd, in de handel te brengen.
6. Punt 5 is ook van toepassing op gecadmeerde voorwerpen en componenten van die voorwerpen die in de hierna onder de punten a) en b) genoemde sectoren/toepassingen worden gebruikt en voorwerpen die in de hierna onder b) genoemde sectoren worden vervaardigd:
a) apparatuur en machines voor de fabricage van
— papier en karton [8419 32] [8439] [8441] textiel en kleding [8444] [8445] [8447] [8448] [8449] [8451] [8452];
b) apparatuur en machines voor de fabricage van
— verladingsmaterieel [8425] [8426] [8427] [8428] [8429] [8430] [8431]
— weg- en landbouwvoertuigen [hoofdstuk 87]
— treinen [hoofdstuk 86]
— schepen [hoofdstuk 89].
7. De beperkingen in de punten 5 en 6 zijn echter niet van toepassing op:
— voorwerpen en componenten van voorwerpen die worden gebruikt in lucht- en ruimtevaart, mijnbouw, „offshore” en de nucleaire sector waarbij van de toepassingen een hoog veiligheidsniveau wordt geëist, en tevens op veiligheidsvoorzieningen in weg- en landbouwvoertuigen, treinen en schepen;
— elektrische contacten, ongeacht de sector waarin zij worden toegepast, indien dat nodig is voor de betrouwbaarheid van de toestellen waarin zij worden geïnstalleerd.
►M13
```

### eu-reach-regulation-1907-2006 p-8b1124ad98d59d291e7a6e33 (context by lk-c0b9a146-f577-4c24-97f4-4c6a9c2c50a2)

```text
— handschoenen,
— schoenen of delen van schoenen bestemd om in aanraking te komen met de huid,
— muurbekledingen en vloerbedekkingen,
— kinderverzorgingsartikelen,
— hygiëneproducten voor vrouwen,
— luiers,
— tweecomponenten-kamertemperatuurvulcanisatieafvormkits (RTV-2-afvormkits).
b) Voorwerpen die niet voldoen aan punt a) mogen na 1 januari 2012 niet meer in de handel worden gebracht, met uitzondering van voorwerpen die vóór die datum reeds in de Gemeenschap in gebruik waren. ◄
21. Di-μ-oxo-di-n-butylstannio-hydroxyboraan/dibutyltinhydrogeenboraat C8H19BO3Sn (DBB)
CAS-nr. 75113-37-0
EG-nr. 401-040-5
Mag niet in de handel worden gebracht of worden gebruikt als stof of in mengsels in een concentratie van 0,1 gewichtsprocent of meer.
De eerste alinea is echter niet van toepassing op deze stof (DBB) en mengsels die deze stof bevatten, indien deze uitsluitend worden verwerkt tot voorwerpen waarin de stof niet meer voorkomt in een concentratie van 0,1 % of meer.
▼M61 —————
▼M5
23. Cadmium
CAS-nr. 7440-43-9
EG-nr. 231-152-8 en cadmiumverbindingen
De tussen vierkante haken vermelde codes en hoofdstukken zijn de codes en hoofdstukken van de tarief- en statistieknomenclatuur van het gemeenschappelijk douanetarief zoals vastgesteld bij Verordening (EEG) nr. 2658/87 (*1). ►M13
1. Mag niet worden gebruikt in mengsels en voorwerpen die uit de volgende synthetische organische polymeren (hierna „kunststof” te noemen) zijn vervaardigd:
```

### eu-reach-regulation-1907-2006 p-024cd4adbf17ecf81be171a4 (cited by lk-c0b9a146-f577-4c24-97f4-4c6a9c2c50a2)

```text
►M10
VERORDENING (EU) Nr. 252/2011 VAN DE COMMISSIE van 15 maart 2011
L 69
3
16.3.2011
►M11
VERORDENING (EU) Nr. 253/2011 VAN DE COMMISSIE van 15 maart 2011
L 69
7
16.3.2011
►M12
VERORDENING (EU) Nr. 366/2011 VAN DE COMMISSIE van 14 april 2011
L 101
12
15.4.2011
►M13
VERORDENING (EU) Nr. 494/2011 VAN DE COMMISSIE van 20 mei 2011
L 134
2
21.5.2011
```

### eu-reach-regulation-1907-2006 p-3f4ed0d3b57648421ff58c8d (context by lk-c0b9a146-f577-4c24-97f4-4c6a9c2c50a2)

```text
►M14
VERORDENING (EU) Nr. 109/2012 VAN DE COMMISSIE van 9 februari 2012
L 37
1
10.2.2012
►M15
VERORDENING (EU) Nr. 125/2012 VAN DE COMMISSIE van 14 februari 2012
L 41
1
15.2.2012
►M16
VERORDENING (EU) Nr. 412/2012 VAN DE COMMISSIE van 15 mei 2012
L 128
1
16.5.2012
►M17
VERORDENING (EU) Nr. 835/2012 VAN DE COMMISSIE van 18 september 2012
L 252
1
19.9.2012
```

