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
  "seconds": 10.5,
  "detail": "run by the remote factory executor at 89c64c536f782a9b70684036e4fdd3ffa1cc0909"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.3,
  "detail": "run by the remote factory executor at 89c64c536f782a9b70684036e4fdd3ffa1cc0909"
 }
]
```

## lk-12a93317-035f-45da-97e2-b21706992adc

- inputSha256: `2bc9410c8c121db9ce7ffcd001b566a6447979a05cde068ee0e67e295f288a04`
- dependencyDigests: `{}`
- passages: flemish-lez-annex-gazette-2017-05-09/p-b8cdc3ef80e723c1b20dc955 (context), flemish-lez-annex-gazette-2017-05-09/p-ac447c49f46d5cd9ecf1655d (cited), flemish-lez-annex-gazette-2017-05-09/p-f6c5c56b5ad0e87c27fb7992 (cited), flemish-lez-annex-gazette-2017-05-09/p-b0460f71c1d11f072990569d (context), brussels-phytolicence-training-decree-2017-03-31/p-c8be8a7016bceef5f11026e2 (context), brussels-phytolicence-training-decree-2017-03-31/p-3728ec2b5358a99326993861 (cited), brussels-phytolicence-training-decree-2017-03-31/p-db9afd23bcf9039e29eff470 (context), brussels-phytolicence-training-decree-2017-03-31/p-0f8ef8b8f8f1efb1529573a1 (context), brussels-phytolicence-training-decree-2017-03-31/p-9bd8e2752f934a4d4d173f0c (cited), brussels-phytolicence-training-decree-2017-03-31/p-40450270baa224038ede532b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-12a93317-035f-45da-97e2-b21706992adc","kind":"deadline","title":"Brussels government decree of 31 March 2017 on the phytolicence examination and training, arts. 3, § 2 and 4: Bruxelles Environnement's Institute holds the basic examination at least once a year for each phytolicence type, issues a registration certificate within 10 working days of receiving a request to take part, and issues the certificate of success for the type within 20 working days after the examination to a candidate who scored at least 70 %","jurisdiction":"BE-BRU","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-ac447c49f46d5cd9ecf1655d","quote":"3° het vindt minstens een keer per jaar plaats voor elk type"},{"id":"e2","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-ac447c49f46d5cd9ecf1655d","quote":"Binnen de 10 werkdagen na het ontvangen van de aanvraag levert"},{"id":"e3","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-f6c5c56b5ad0e87c27fb7992","quote":"Art. 4. Wanneer de kandidaat een resultaat van minstens 70%"},{"id":"e4","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-f6c5c56b5ad0e87c27fb7992","quote":"behaalt op het basisexamen, dan levert het Instituut een geldig attest"},{"id":"e5","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-f6c5c56b5ad0e87c27fb7992","quote":"20 werkdagen na afloop van het examen."},{"id":"e6","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-ac447c49f46d5cd9ecf1655d","quote":"§ 2. Het Instituut richt het basisexamen voor elk type fytolicentie in"},{"id":"e7","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-3728ec2b5358a99326993861","quote":"Inwerkingtreding : 19 mei 2017"},{"id":"e8","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-9bd8e2752f934a4d4d173f0c","quote":"Artikelen 13 tot 16 van de ordonnantie van 20 juni 2013 treden in werking op dezelfde datum als voorliggend besluit."}],"actor":{"text":"The Institute (Brussels Institute for Environmental Management), which organises the basic examination and issues the registration certificate and the certificate of success.","evidenceIds":["e2","e4","e6"]},"action":{"text":"Hold the basic examination at least once a year per phytolicence type; issue a registration certificate to every person who wants to take part; issue the certificate of success to a candidate who scored at least 70 %.","evidenceIds":["e1","e2","e3","e4","e6"]},"conditions":[{"text":"Certificate of success: the candidate obtained a result of at least 70 % in the basic examination for that type.","evidenceIds":["e3","e4"]}],"timing":[{"text":"Examination at least once a year per type; registration certificate within 10 working days of receiving the request (FR: 'dans les 10 jours ouvrables').","evidenceIds":["e1","e2"]},{"text":"Certificate of success within 20 working days after the end of the examination (FR: 'dans les 20 jours ouvrables').","evidenceIds":["e5"]},{"text":"The decree entered into force on 19 May 2017 (Justel), together with arts. 13 to 16 of the ordinance of 20 June 2013 on the examination and training.","evidenceIds":["e7","e8"]}],"quantities":[{"text":"Pass mark at least 70 %.","evidenceIds":["e3"]}],"limitations":["Quoted from the Brussels government decree of 31 March 2017 published in the Belgian Official Gazette of 9 May 2017 (source flemish-lez-annex-gazette-2017-05-09, SHA-256 2788a896…; two-column extraction, Dutch fragments quoted except the 3-hour rule, where the Dutch reads 'minstens 3 duur' and the French '3 heures'). The current text was checked in the Justel copy (source brussels-phytolicence-training-decree-2017-03-31, numac 2017011564): Justel lists no amendment and no archived version, and every Dutch quote here reads the same there (the Dutch art. 8 § 1, 4° still says 'minstens 3 duur'); amendments Justel does not show were not verified.","Who needs a phytolicence, its types, validity and renewal are now read in the royal decree of 19 March 2013 (lk-c592bb7c-e0ab-4769-a3cb-204779ac6a9b for who needs one, lk-58bc14d4-fb5c-4cf5-8f41-123d68f6c22d for conditions, six-year validity and renewal at the latest 30 calendar days before expiry, lk-1496ae6b-3eb7-4a2f-98ef-ce9afb892b0b for storage and registers) and in the Brussels ordinance of 20 June 2013 (lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed for the Brussels knowledge requirement behind this examination, lk-b42ab5b7-d2bf-41c8-bf02-657494ee9378 for the ban in public spaces). Whether a given field-service company's workers need one depends on the products they use and is not settled by these texts.","Art. 3, § 1 (read as context): admitted to the basic examination are natural persons who take it for the first time without having followed the matching initial training, or who hold a valid initial-training certificate for the same phytolicence type.","Research proposition only, not validated, not legal advice and not an executable rule; it does not establish that a company or worker is covered or that anyone complies. Empty arrays do not establish the absence of further conditions or exceptions.","LR5 improvement 2026-12-11: created as an atomic successor of lk-9414c3b6-9096-44a9-bbfe-e0fe263f151c, split after two blind Opus initial reviews (run-lr5-opus-w1-54f7-a and -b) found that record bundled the deadlines and conditions of the Institute, of training bodies for initial training and of training bodies for continuing training."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9414c3b6-9096-44a9-bbfe-e0fe263f151c","evidenceIds":["e1"],"note":"Atomic successor: the Institute's examination and certificate deadlines of arts. 3, § 2 and 4."}]}
```

## lk-3286fe95-48b3-4249-875d-1d57c923554d

- inputSha256: `1ffafca19bdb8633fb5af3c64e19a4f4e042774d32105570df28429e8eefc883`
- dependencyDigests: `{}`
- passages: vat-royal-decree-1-1992/p-14927676543e80804e3e7051 (context), vat-royal-decree-1-1992/p-6737430bf320608acbe5bc5b (cited), vat-royal-decree-1-1992/p-fcf29c92ca91b2f2e2b0fe6c (context), vat-royal-decree-2025-12-17/p-0d8f8e40e8e126ddab7493e7 (context), vat-royal-decree-2025-12-17/p-df74c2e043eb546b29bc2102 (cited), vat-royal-decree-2025-12-17/p-9f631e7e630a8f337d9768e5 (context), vat-royal-decree-2025-12-17/p-fd84332dfad42fd30e11b317 (context), vat-royal-decree-2025-12-17/p-35f808d90113ec6067d56a1d (cited), vat-royal-decree-2025-12-17/p-224d83d3a509d91fbc955463 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3286fe95-48b3-4249-875d-1d57c923554d","kind":"obligation","title":"Royal decree no. 1 on VAT art. 15: book entries must rest on dated supporting documents kept as original or copy, paper books are filled without delay, in date order and without blanks, a corrected entry stays legible, and invoice-book entries show the number, date, counterparty, taxable amount and VAT per rate; in the daily receipts book a separate entry is needed for goods priced above EUR 500 per unit including VAT (EUR 250 before the royal decree of 17 December 2025), unless the supporting documents to be drawn up state, besides the receipt, the precise nature of the goods sold, in which case a daily global entry may replace it","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decree-1-1992","passageId":"p-6737430bf320608acbe5bc5b","quote":"De inschrijvingen met betrekking tot de boekhouding moeten zijn gesteund op verantwoording en die gedateerd zijn en waarvan, naargelang het geval, een origineel exemplaar of een dubbel dient te worden bewaard."},{"id":"e2","sourceId":"vat-royal-decree-1-1992","passageId":"p-6737430bf320608acbe5bc5b","quote":"worden zonder uitstel, in volgorde van de data, zonder enig wit vlak noch leemte verricht; in geval van verbetering moet de oorspronkelijke inschrijving leesbaar blijven"},{"id":"e3","sourceId":"vat-royal-decree-1-1992","passageId":"p-6737430bf320608acbe5bc5b","quote":"het volgnummer toegekend aan de factuur of aan het stuk;"},{"id":"e4","sourceId":"vat-royal-decree-1-1992","passageId":"p-6737430bf320608acbe5bc5b","quote":"de naam of de maatschappelijke benaming van de medecontractant;"},{"id":"e5","sourceId":"vat-royal-decree-1-1992","passageId":"p-6737430bf320608acbe5bc5b","quote":"per factuur of per stuk en, indien nodig per tarief, de maatstaf van heffing en het bedrag van de overeenkomstige belasting;"},{"id":"e6","sourceId":"vat-royal-decree-1-1992","passageId":"p-6737430bf320608acbe5bc5b","quote":"Een afzonderlijke inschrijving met vermelding van de aard van de verkochte goederen is evenwel noodzakelijk voor de ontvangsten die voortkomen van de levering van goederen waarvan de prijs, per in de handel gebruikelijke eenheid, meer bedraagt dan ([2 500 euro]2)"},{"id":"e7","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-df74c2e043eb546b29bc2102","quote":"Dat bedrag zal derhalve worden opgetrokken van 250 euro naar 500 euro."},{"id":"e8","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-35f808d90113ec6067d56a1d","quote":"worden de woorden \"250 EUR\" vervangen door de woorden \"500 euro\"."},{"id":"e9","sourceId":"vat-royal-decree-1-1992","passageId":"p-6737430bf320608acbe5bc5b","quote":"de datum van de factuur of van het stuk;"},{"id":"e10","sourceId":"vat-royal-decree-1-1992","passageId":"p-6737430bf320608acbe5bc5b","quote":"bedoelde afzonderlijke inschrijving mag worden vervangen door een dagelijkse globale inschrijving wanneer de verantwoordingsstukken die moeten worden opgesteld, benevens de ontvangst, de aard van de verkochte goederen nauwkeurig vermelden."},{"id":"e11","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-df74c2e043eb546b29bc2102","quote":"Die verplichting geldt echter niet als de belastingplichtige verantwoordingsstukken opstelt en bewaart die, niet alleen de ontvangst maar ook de aard van de verkochte goederen nauwkeurig vermelden."}],"actor":{"text":"Taxable persons keeping the VAT books of art. 14.","evidenceIds":["e1"]},"action":{"text":"Record entries based on dated supporting documents, in the prescribed form and with the prescribed data.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Paper books: entries without delay, in date order, without blanks or gaps; corrections leave the original entry legible.","evidenceIds":["e2"]},{"text":"Invoice-book entries include at least the invoice number, date, counterparty and, per invoice and rate, the taxable amount and VAT.","evidenceIds":["e3","e9","e4","e5"]}],"exceptions":[{"text":"The separate entry for goods priced above EUR 500 per unit may be replaced by a daily global entry when the supporting documents to be drawn up state, besides the receipt, the precise nature of the goods sold (art. 15, § 4, third paragraph); the report to the King on the royal decree of 17 December 2025 explains the same exception (explanation, not law).","evidenceIds":["e10","e11"]}],"quantities":[{"text":"Separate entry in the daily receipts book for goods priced above EUR 500 per usual commercial unit including VAT; the amount was raised from EUR 250 by art. 2 of the royal decree of 17 December 2025.","evidenceIds":["e6","e7","e8"]}],"limitations":["Research package rq-b4f2f20e4e6568a29cc765c01d90cfa3. Assigned passages cited: p-6737430bf320608acbe5bc5b. Research package rq-e333ac58d09a71e08af9477df87e7263. Assigned passages cited: p-df74c2e043eb546b29bc2102. Context passages outside the package: p-35f808d90113ec6067d56a1d (art. 2).","Source: royal decree no. 1 of 29 December 1992 on the payment of VAT, Justel consolidated Dutch text marked 'tekstbijwerking tot 31-12-2025'. The Justel copy replaces section signs, degree signs and accented letters with U+FFFD; quotes avoid those characters. Whether every amendment up to that date is included was not verified: art. 28 already shows the change made by the royal decree of 17 December 2025, art. 17, § 2 does not (see the art. 17 proposition).","Source: royal decree of 17 December 2025 amending VAT royal decrees nos. 1, 2, 3, 4, 8, 10, 18, 19, 22, 27, 41, 44, 53 and 59 (Justel, numac 2025009888, published 31 December 2025; Justel shows entry into force on 10 January 2026, and art. 33 brings chapter 4 on structured electronic invoices into force on 1 January 2026). The report to the King and the Council of State opinion explain the text and are not themselves law.","Justel shows EUR 500 already; the amending decree has no separate entry-into-force rule for art. 2, so it would follow the general date (10 January 2026 per Justel), which is consistent with existing circular proposition lk-687789ed-2829-454a-8fe8-2083193b1790 (guidance).","For Flie: Flie's append-only timeline with corrections as new entries matches the principle that the original entry stays legible; it is not a VAT book.","LR5 improvement 2026-12-11: added the exception of art. 15, § 4, third paragraph (a daily global entry may replace the separate entry when the supporting documents state, besides the receipt, the precise nature of the goods sold) and qualified the title, after review finding f1 of run-lr5-opus-p110-a.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-5b9b6b27-4d96-4ce9-b91d-a28bca6e3583

- inputSha256: `7742dc857ff92dbdf3bbad209d6e577d73174f59582f64e86aee3525b3110789`
- dependencyDigests: `{}`
- passages: vat-royal-decrees-fisconet-collection-2026-02/p-8cce1d4eb68be70179bd92b9 (context), vat-royal-decrees-fisconet-collection-2026-02/p-d4d2c8992ed4877d3f4f1a9e (cited), vat-royal-decrees-fisconet-collection-2026-02/p-2cee66137e5ca52693218e00 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-05ba3d8551e74c232a8fca81 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-97e3a0868546138bf82bb59a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5b9b6b27-4d96-4ce9-b91d-a28bca6e3583","kind":"exception","title":"Royal decree no. 7 on imports, art. 27, §§ 1-3 (unofficial FisconetPlus coordination): goods imported by approved public or charitable bodies for free distribution to disaster victims in the EU can be imported free of VAT after a European Commission decision, but materials and equipment for rebuilding the disaster areas are excluded","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-d4d2c8992ed4877d3f4f1a9e","quote":"soit d'être distribués gratuitement à des victimes de catastrophes affectant le territoire d'un ou\nde plusieurs Etats membres"},{"id":"e2","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-d4d2c8992ed4877d3f4f1a9e","quote":"les biens importés par des institutions publiques ou par d'autres organismes à caractère charitable ou\nphilanthropique agréés par le Ministre des Finances ou son délégué"},{"id":"e3","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-2cee66137e5ca52693218e00","quote":"Sont exclus de l'exonération les matériaux et les matériels destinés à la reconstruction des zones\nsinistrées."},{"id":"e4","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-05ba3d8551e74c232a8fca81","quote":"L'octroi de l'exonération est subordonné à une décision de la Commission européenne."}],"actor":{"text":"Public institutions and approved charitable or philanthropic bodies importing goods from outside the EU.","evidenceIds":["e2"]},"action":{"text":"May import goods free of VAT to distribute them free of charge to, or put them at the disposal of, victims of disasters affecting one or more Member States.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The exemption depends on a decision of the European Commission (pending it, import under suspension against an undertaking to pay).","evidenceIds":["e4"]}],"exceptions":[{"text":"Materials and equipment intended for the reconstruction of the disaster areas are excluded from the exemption.","evidenceIds":["e3"]}],"limitations":["Research package rq-9b27722299051a9dbdec22193917e774 (batch P1-069). Assigned passages p-d4d2c8992ed4877d3f4f1a9e, p-2cee66137e5ca52693218e00, p-05ba3d8551e74c232a8fca81; §§ 4-7 (control, loan or transfer, loss of conditions) were read without a separate proposition.","Source: FPS Finance FisconetPlus collection of the VAT royal decrees ('Textes actuels, collection au 31.03.2026', updated to the royal decree of 14 February 2026), archived as a third-party PDF copy. It is a SECONDARY source: an unofficial coordination ('coordination officieuse'), not the Belgian Official Gazette, extracted with gaps. The text is royal decree no. 7 of 29 December 1992 on imports. Force on 8 December 2026 was not certified and amendments after 14 February 2026 were not checked.","For Flie: a construction company rebuilding after a disaster cannot rely on this import exemption for its materials. No product change.","Research proposition rejected by Fable; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-631d9121-aeec-4d2e-9507-653e896cea07

- inputSha256: `ab5a72b8faf4ec62c93e01ef60e6c23fe889c92d54a5e623be8654b583557391`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-1f4fd8383f69e5caead85efd (context), flemish-vlarel-2010/p-1e03ca8c1abbf1919ae5aab1 (cited), flemish-vlarel-2010/p-1020ee5bc78e63a4e05c73a1 (context), flemish-vlarel-2010/p-21bd34ffd848242345771a15 (context), flemish-vlarel-2010/p-0ae2b8e0962989afd5062595 (cited), flemish-vlarel-2010/p-80346f13bf1ce086400c9e79 (cited), flemish-vlarel-2010/p-13888ca241ecc63a13fc4b9b (context), flemish-vlarel-2010/p-0fc42a4dd171f2650d31fd86 (context), flemish-vlarel-2010/p-b9822e81cd3467c3e96dd8c3 (cited), flemish-vlarel-2010/p-e9b632f7c44936b7caf39f8e (context), flemish-vlarel-2010/p-e00d196c29741582874d3a6e (context), flemish-vlarel-2010/p-83cc2f4d52fb3f634ae36861 (cited), flemish-vlarel-2010/p-d952434149ff1c8eae488079 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-631d9121-aeec-4d2e-9507-653e896cea07","kind":"reference","title":"VLAREL art. 58 and annex 11 (supervision and enforcement): supervision, administrative enforcement and safety measures for VLAREL follow chapters III, IV and VII of title XVI of the DABM, and failure to meet the VLAREL obligations listed in annex 11 (added as annex XXII to the decree of 12 December 2008 implementing DABM title XVI), such as the signing of certificates and reports by the recognised person and a laboratory's statement of which results are covered by its recognition, is an environmental infringement","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-1e03ca8c1abbf1919ae5aab1","versionStart":"2011-01-01","quote":"Voor dit besluit worden het toezicht en de bestuurlijke handhaving uitgeoefend en worden veiligheidsmaatregelen genomen volgens de regels, vermeld in de hoofdstukken III, IV en VII van titel XVI van het decreet Milieubeleid."},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-0ae2b8e0962989afd5062595","versionStart":"2011-01-01","quote":"Het niet-voldoen aan de hiernavolgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu, wordt beschouwd als een milieu-inbreuk."},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-80346f13bf1ce086400c9e79","versionStart":"2011-01-01","quote":"Art. 34, § 4, tweede zin | Die attesten, vaststellingen, verslagen en andere documenten worden ondertekend door de erkende persoon."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-b9822e81cd3467c3e96dd8c3","versionStart":"2011-01-01","quote":"Art. 49 | Op de verslagen en andere documenten die afgeleverd worden door een erkend laboratorium, wordt duidelijk vermeld voor welke uitgevoerde monsternemingen, metingen, beproevingen en analyses het laboratorium erkend is en voor welke niet."},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-83cc2f4d52fb3f634ae36861","versionStart":"2011-01-01","quote":"Aan hetzelfde besluit wordt een bijlage XXII toegevoegd, die als bijlage 11 bij dit besluit is gevoegd."}],"actor":{"text":"Supervisors and enforcement authorities under title XVI of the DABM, acting on recognised persons under VLAREL.","evidenceIds":["e1"]},"action":{"text":"Supervise and enforce VLAREL under chapters III, IV and VII of DABM title XVI; non-compliance with the obligations listed in annex 11 counts as an environmental infringement.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Examples of listed obligations: signing of certificates, findings and reports by the recognised person (art. 34, § 4, second sentence) and a recognised laboratory's clear statement on its reports of which samplings, measurements, tests and analyses it is recognised for (art. 49).","evidenceIds":["e3","e4"]}],"timing":[{"text":"Annex 11 was added to the enforcement decree of 12 December 2008 as its annex XXII by VLAREL art. 86, from 1 January 2011.","evidenceIds":["e5"]}],"limitations":["Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f), plain text without version IDs; each article heading gives the start (and, where shown, the end) date of the archived wording. Amendments after the archive date and the authentic Belgian Official Gazette text were not checked.","Annex 11 reproduces the obligations in their 2011 wording (for example art. 49 without the recognition logo added later). The decree of 12 December 2008 that annex 11 amends has, according to other research in this repository, been followed by an enforcement decree of 23 May 2025; whether annex XXII still applies, or where the list now sits, was not checked and must be verified before relying on it.","The infringement concerns the recognised person, not the company that hires it. Fines and sanctions themselves are in DABM title XVI, which was not read for this proposition.","Research proposition rejected by Fable, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, that a laboratory or expert is recognised, nor that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-7d67a560-96d0-4bf9-847d-2d2765587650

- inputSha256: `dd58f1ece48fb50bcbab3433714349d5e286683b77a2385e9269745cdf38d231`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-838bfd55a70c736453870119 (context), flemish-vlarel-2010/p-703c7f8145ff1a2b35f861e6 (cited), flemish-vlarel-2010/p-a2f55c5bc4aae5cbaf3e09c5 (cited), flemish-vlarel-2010/p-4c0e5a6f5f41863bec3dea4a (cited), flemish-vlarel-2010/p-74af18caec36e0f8648a9ff1 (cited), flemish-vlarel-2010/p-90bb5697c77a526a3d608f02 (cited), flemish-vlarel-2010/p-f6c6164ef053fcbf5348a2cc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7d67a560-96d0-4bf9-847d-2d2765587650","kind":"deadline","title":"VLAREL art. 55, §§ 1/1, 2/1, 3 and 4 (lapse by law for laboratories and environmental experts, version in force from 1 January 2025 to 31 December 2026): a water laboratory's recognition for a subdomain lapses when the minister no longer sets that subdomain; the recognition of a noise and vibration expert, EIA (MER) expert, safety-report (VR) expert, EIA coordinator or environmental coordinator lapses after two consecutive calendar years without the full continuing training unless the competent division accepts force majeure; a soil remediation expert's recognition lapses after ninety consecutive days without at least one person with the required individual signing authority","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-703c7f8145ff1a2b35f861e6","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"ART. 55. (vanaf 2025-01-01 tot 2026-12-31)"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-a2f55c5bc4aae5cbaf3e09c5","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"De erkenning als laboratorium als vermeld in artikel 6, 5°, a), voor een deeldomein van een pakket vervalt van rechtswege als het deeldomein niet meer vastgelegd is door de minister."},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-4c0e5a6f5f41863bec3dea4a","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"De erkenning van een deskundige als vermeld in artikel 6, 1°, c), d), e) of g), of een milieucoördinator als vermeld in artikel 6, 3°, a), vervalt ook als hij gedurende twee opeenvolgende kalenderjaren het totale aantal te volgen uren van de bijscholing niet gevolgd heeft."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-74af18caec36e0f8648a9ff1","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"vervalt de erkenning niet van rechtswege als de bevoegde afdeling beslist, op basis van de door de erkende persoon voor te leggen bewijzen, dat hij om redenen van overmacht niet in staat was de bijscholing te volgen of de proef af te leggen."},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-74af18caec36e0f8648a9ff1","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"1° als het gaat om een bodemsaneringsdeskundige van type 1 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, eerste lid;"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-74af18caec36e0f8648a9ff1","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"2° als het gaat om een bodemsaneringsdeskundige van type 2 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, tweede lid."},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-90bb5697c77a526a3d608f02","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"De bevoegde afdeling brengt de persoon op de hoogte van de schorsing of het verval van rechtswege van zijn erkenning."}],"actor":{"text":"Water laboratories, noise and vibration experts, EIA and safety-report experts, EIA coordinators, environmental coordinators and soil remediation experts recognised under VLAREL.","evidenceIds":["e2","e3","e5","e6"]},"action":{"text":"The recognition lapses by law, without a decision, in the listed cases; the competent division informs the person of the lapse.","evidenceIds":["e2","e3","e5","e7"]},"conditions":[{"text":"A water laboratory's recognition for a subdomain of a package lapses when the minister no longer sets that subdomain.","evidenceIds":["e2"]},{"text":"Experts under art. 6, 1°, c) (noise and vibration), d) (EIA), e) (safety report) and g) (EIA coordinator), and environmental coordinators, lose the recognition after two consecutive calendar years without the total required continuing-training hours.","evidenceIds":["e3"]},{"text":"A soil remediation expert of type 1 or type 2 loses the recognition after ninety consecutive days without at least one person holding the individual signing authority for module 1 or module 2 respectively.","evidenceIds":["e5","e6"]}],"exceptions":[{"text":"The training-based lapse does not occur when the competent division decides, on the holder's evidence, that force majeure prevented the training or test; it then sets a new term.","evidenceIds":["e4"]}],"timing":[{"text":"The archived wording applies from 1 January 2025 to 31 December 2026.","evidenceIds":["e1"]}],"quantities":[{"text":"Two consecutive calendar years; ninety consecutive days.","evidenceIds":["e3","e5"]}],"limitations":["Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f), plain text without version IDs; each article heading gives the start (and, where shown, the end) date of the archived wording. Amendments after the archive date and the authentic Belgian Official Gazette text were not checked.","Art. 55, § 1 (lapse on the day the holder reports that it stops using the recognition) and §§ 2, 3 and 3/0 for technicians and airco-energy experts are in lk-86fe1719-b458-4464-8664-3f41dd6c894b; the suspension and lapse for an unpaid supervision fee (§ 2/2) is in lk-47315b62-9bf3-4f48-9df3-9829e368f487 (both from the part A research on VLAREL). §§ 2/3 and 2/4 (refrigeration technicians, flood-certificate experts) and the re-recognition rules for environmental coordinators recognised before 2000 or 2016 were read but not restated.","The removal of the environmental coordinator from § 2/1 from 1 January 2027 matches the removal of the coordinator category by the decree of 1 October 2026 (lk-35be9e40-1970-4c6e-a3ec-f18ab11a9fde).","Part B reading (recognitions a construction company hires or meets rather than holds): the duty rests on the recognised laboratory or expert, not on the company that hires it. Flie may record the name, recognition number and report the company enters and show the company's own unvalidated entry, but must not mark a laboratory or expert as recognised, compliant or suitable on that basis.","Successor wording (checked 10 December 2026 in the same saved Codex copy): the art. 55 version from 1 January 2027 (passages p-79cff4229780f473ec515fbb, p-5e66257c3c50671a5a39ea76, p-40af349db8ce4902ccd16f5e, p-92c93f871f810ae9ca235d5a and p-ee65ef8e6b5eb45aab9672b2), whose only changes in the saved copy are that § 2/1 no longer names the environmental coordinator of art. 6, 3°, a) and that the two subparagraphs on re-recognition of environmental coordinators recognised on applications filed before 1 January 2016 or 2000 are no longer under § 2/1 but are still printed, after § 2/2 (corrected by Fable on 10 December 2026: an earlier note said they were gone). From 1 January 2027 the training-based lapse of § 2/1 names only experts under art. 6, 1°, c), d), e) and g) (passage p-40af349db8ce4902ccd16f5e: 'De erkenning van een deskundige als vermeld in artikel 6, 1°, c), d), e) of g), vervalt ook als hij gedurende twee opeenvolgende kalenderjaren het totale aantal te volgen uren van de bijscholing niet gevolgd heeft.'), so the claims about environmental coordinators end on 31 December 2026; §§ 1/1, 3 and 4 keep the same wording. No successor proposition was written because this proposition was rejected as concerning only laboratories, experts and coordinators a company hires; the removal of the coordinator is also recorded in lk-35be9e40-1970-4c6e-a3ec-f18ab11a9fde.","Research proposition rejected by Fable; not legal advice and not an executable rule. It does not establish that a company, site, installation or person is covered, that a laboratory or expert is recognised, nor that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-95436492-a47d-419d-b285-34ff51bfdea3

- inputSha256: `00d2b203dd8ed3ffe684480436bf0f68af27075a4029b3a6be24b4dec041a0c4`
- dependencyDigests: `{}`
- passages: flemish-lez-annex-gazette-2017-05-09/p-50006472d4a0b7825e6fbcf0 (context), flemish-lez-annex-gazette-2017-05-09/p-c09771de859b43a1d18bf4c3 (cited), flemish-lez-annex-gazette-2017-05-09/p-905cd498eaf74c25dfce5462 (context), flemish-lez-annex-gazette-2017-05-09/p-43211bad58fa1485541da46b (context), flemish-lez-annex-gazette-2017-05-09/p-3774d72b41d857155048db51 (cited), flemish-lez-annex-gazette-2017-05-09/p-722f4645b7e18f86b191fe31 (cited), flemish-lez-annex-gazette-2017-05-09/p-37651a82e6e8ad0bc2c77f99 (context), brussels-phytolicence-training-decree-2017-03-31/p-c8be8a7016bceef5f11026e2 (context), brussels-phytolicence-training-decree-2017-03-31/p-3728ec2b5358a99326993861 (cited), brussels-phytolicence-training-decree-2017-03-31/p-db9afd23bcf9039e29eff470 (context), brussels-phytolicence-training-decree-2017-03-31/p-0f8ef8b8f8f1efb1529573a1 (context), brussels-phytolicence-training-decree-2017-03-31/p-9bd8e2752f934a4d4d173f0c (cited), brussels-phytolicence-training-decree-2017-03-31/p-40450270baa224038ede532b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-95436492-a47d-419d-b285-34ff51bfdea3","kind":"deadline","title":"Brussels government decree of 31 March 2017 on the phytolicence examination and training, arts. 8, § 1, 4° and 9, §§ 1 and 2: a continuing-training activity lasts at least 3 hours; a training body with a recognised continuing-training activity issues the continuing-training certificate at the end of the activity, within 20 working days, only to participants who attended all of it, and issues none to persons who followed an initial-training module also recognised as continuing training as part of their initial training","jurisdiction":"BE-BRU","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-c09771de859b43a1d18bf4c3","quote":"4° elle dure un minimum de 3 heures."},{"id":"e2","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-3774d72b41d857155048db51","quote":"De opleidingsinstelling levert het genoemde attest af aan het einde"},{"id":"e3","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-3774d72b41d857155048db51","quote":"van de activiteit, op voorwaarde dat de deelnemer ze volledig heeft"},{"id":"e4","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-3774d72b41d857155048db51","quote":"bijgewoond, binnen de 20 werkdagen na het einde van de opleidings-"},{"id":"e5","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-c09771de859b43a1d18bf4c3","quote":"Art. 8. § 1. Een aanvullende opleidingsactiviteit moet aan de"},{"id":"e6","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-722f4645b7e18f86b191fe31","quote":"§ 2. Indien een module van de basisopleiding ook erkend wordt als"},{"id":"e7","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-722f4645b7e18f86b191fe31","quote":"lid van voorliggend besluit, dan zal er geen attest van aanvullende"},{"id":"e8","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-722f4645b7e18f86b191fe31","quote":"module gevolgd hebben in het kader van hun basisopleiding."},{"id":"e9","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-3774d72b41d857155048db51","quote":"gemachtigd om een attest van aanvullende opleiding af te leveren voor"},{"id":"e10","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-3728ec2b5358a99326993861","quote":"Inwerkingtreding : 19 mei 2017"},{"id":"e11","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-9bd8e2752f934a4d4d173f0c","quote":"Artikelen 13 tot 16 van de ordonnantie van 20 juni 2013 treden in werking op dezelfde datum als voorliggend besluit."}],"actor":{"text":"A training body with a recognised continuing-training activity for a phytolicence type.","evidenceIds":["e9"]},"action":{"text":"Issue the continuing-training certificate at the end of the activity to participants who attended the whole activity.","evidenceIds":["e2","e3","e9"]},"conditions":[{"text":"The participant attended the whole activity.","evidenceIds":["e3"]},{"text":"The activity meets the conditions of art. 8, § 1, including a minimum duration of 3 hours (French '3 heures'; the Dutch text reads 'minstens 3 duur', an apparent omission of the unit).","evidenceIds":["e1","e5"]}],"exceptions":[{"text":"Art. 9, § 2: where an initial-training module is also recognised as a continuing-training activity (art. 8, § 2, second paragraph), no continuing-training certificate is issued to persons who followed that module as part of their initial training.","evidenceIds":["e6","e7","e8"]}],"timing":[{"text":"Certificate within 20 working days after the end of the training activity (FR: 'dans les 20 jours ouvrables').","evidenceIds":["e4"]},{"text":"The decree entered into force on 19 May 2017 (Justel), together with arts. 13 to 16 of the ordinance of 20 June 2013 on the examination and training.","evidenceIds":["e10","e11"]}],"quantities":[{"text":"Continuing-training activity of at least 3 hours.","evidenceIds":["e1"]}],"limitations":["Quoted from the Brussels government decree of 31 March 2017 published in the Belgian Official Gazette of 9 May 2017 (source flemish-lez-annex-gazette-2017-05-09, SHA-256 2788a896…; two-column extraction, Dutch fragments quoted except the 3-hour rule, where the Dutch reads 'minstens 3 duur' and the French '3 heures'). The current text was checked in the Justel copy (source brussels-phytolicence-training-decree-2017-03-31, numac 2017011564): Justel lists no amendment and no archived version, and every Dutch quote here reads the same there (the Dutch art. 8 § 1, 4° still says 'minstens 3 duur'); amendments Justel does not show were not verified.","Who needs a phytolicence, its types, validity and renewal are now read in the royal decree of 19 March 2013 (lk-c592bb7c-e0ab-4769-a3cb-204779ac6a9b for who needs one, lk-58bc14d4-fb5c-4cf5-8f41-123d68f6c22d for conditions, six-year validity and renewal at the latest 30 calendar days before expiry, lk-1496ae6b-3eb7-4a2f-98ef-ce9afb892b0b for storage and registers) and in the Brussels ordinance of 20 June 2013 (lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed for the Brussels knowledge requirement behind this examination, lk-b42ab5b7-d2bf-41c8-bf02-657494ee9378 for the ban in public spaces). Whether a given field-service company's workers need one depends on the products they use and is not settled by these texts.","Art. 9, § 3 (read, not claimed here): a training body with a recognised continuing-training activity that treats Brussels pesticide legislation in depth (module of art. 5, § 1, 1°) also issues a certificate of good knowledge of Brussels legislation within 20 working days after the activity.","The other conditions of art. 8, § 1 (organised in the Brussels-Capital Region under art. 16 of the ordinance of 20 June 2013, aim, form, themes, infrastructure, pedagogical coordinator, annex II, C) were read but are not restated.","Research proposition only, not validated, not legal advice and not an executable rule; it does not establish that a company or worker is covered or that anyone complies. Empty arrays do not establish the absence of further conditions or exceptions.","LR5 improvement 2026-12-11: created as an atomic successor of lk-9414c3b6-9096-44a9-bbfe-e0fe263f151c, split after two blind Opus initial reviews (run-lr5-opus-w1-54f7-a and -b) found that record bundled the deadlines and conditions of the Institute, of training bodies for initial training and of training bodies for continuing training."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9414c3b6-9096-44a9-bbfe-e0fe263f151c","evidenceIds":["e1"],"note":"Atomic successor: the continuing-training activity and certificate rules of arts. 8, § 1 and 9, §§ 1 and 2."}]}
```

## lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed

- inputSha256: `66928376722181da17426c55d7fc39ec59158e00a7c48ba135ee9c7f46c037c0`
- dependencyDigests: `{}`
- passages: brussels-pesticides-ordinance-2013-06-20/p-fcf60ad5f67b7a31a5c4e123 (context), brussels-pesticides-ordinance-2013-06-20/p-b81bd6728fdef4afde4ea0b3 (cited), brussels-pesticides-ordinance-2013-06-20/p-9406d15d23043023038ec0c3 (cited), brussels-pesticides-ordinance-2013-06-20/p-29747dbceda005b4fced097f (cited), brussels-pesticides-ordinance-2013-06-20/p-74b40278815c609a3ff994c2 (cited), brussels-pesticides-ordinance-2013-06-20/p-acaa02186817accef6ca22f7 (context), brussels-pesticides-ordinance-2013-06-20/p-94f415f804cd415240b43158 (cited), brussels-pesticides-ordinance-2013-06-20/p-bf2dd94b6642619e7a4bf07d (cited), brussels-pesticides-ordinance-2013-06-20/p-0a1f19539edb0305a8de14f4 (context), brussels-pesticides-ordinance-2013-06-20/p-9df7df5c1615dade78606365 (context), brussels-phytolicence-training-decree-2017-03-31/p-0f8ef8b8f8f1efb1529573a1 (context), brussels-phytolicence-training-decree-2017-03-31/p-9bd8e2752f934a4d4d173f0c (cited), brussels-phytolicence-training-decree-2017-03-31/p-40450270baa224038ede532b (context), brussels-phytolicence-training-decree-2017-03-31/p-c8be8a7016bceef5f11026e2 (context), brussels-phytolicence-training-decree-2017-03-31/p-3728ec2b5358a99326993861 (cited), brussels-phytolicence-training-decree-2017-03-31/p-db9afd23bcf9039e29eff470 (context), brussels-pesticides-ordinance-2013-06-20/p-3774fafcbc0b9839e628f5ac (context), brussels-pesticides-ordinance-2013-06-20/p-2e55146f8688f0cda92cdeec (cited), brussels-pesticides-ordinance-2013-06-20/p-424575264146dd2b902e9266 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed","kind":"obligation","title":"Brussels phytolicence knowledge requirement (Brussels ordinance of 20 June 2013 on pesticide use, arts. 3, 9°, 13 to 16 and 22; arts. 13 to 16 in force from 19 May 2017 under art. 20 of the Brussels government decree of 31 March 2017): professional users of plant protection products — anyone using them in their professional activity, including operators, technicians, employers, the self-employed and their subcontractors — distributors and advisers who work or are established in the Brussels-Capital Region must have thorough knowledge of the subjects of annex II; except for the P2s licence this is shown by passing the basic examination within the six years before the phytolicence application, or by a diploma under art. 31 of the royal decree of 19 March 2013 less than six years old; passing gives access to the P3, P2, NP and P1 licences; a failed candidate may retake the exam after following the basic training (120, 60, 16 and 16 hours for P3, P2, NP and P1); renewal of a phytolicence depends on continuing training of 6, 4, 2 and 3 activities for P3, P2, NP and P1; failing the training conditions is an offence under the Brussels environmental enforcement code","jurisdiction":"BE-BRU","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-b81bd6728fdef4afde4ea0b3","quote":"Professionele gebruikers, distributeurs en voorlichters die hun activiteit uitoefenen of gevestigd zijn op het grondgebied van het Brussels Hoofdstedelijk Gewest moeten een grondige kennis hebben van de onderwerpen opgesomd in bijlage II, rekening houdend met de specifieke aansprakelijkheden en taken van de bedoelde fytolicentie."},{"id":"e2","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-b81bd6728fdef4afde4ea0b3","quote":"Behalve voor fytolicentie type P2s (Specifiek professioneel gebruik) wordt de grondige kennis van de materies opgesomd in bijlage II aangetoond door het slagen voor het basisexamen bedoeld in artikel 14 in de zes jaar voorafgaand aan het indienen van de fytolicentie-aanvraag."},{"id":"e3","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-b81bd6728fdef4afde4ea0b3","quote":"die van minder dan zes jaar geleden dateren, worden eveneens geacht een grondige kennis over deze materies te bezitten."},{"id":"e4","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-b81bd6728fdef4afde4ea0b3","quote":"De vernieuwing van een fytolicentie is ondergeschikt aan het volgen van de aanvullende opleiding bedoeld in artikel 16."},{"id":"e5","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-9406d15d23043023038ec0c3","quote":"Het slagen voor het basisexamen geeft toegang tot de fytolicenties van type P3 (Distributie/Voorlichting), P2 (Professioneel gebruik), NP (Distributie/Voorlichting producten voor niet-professioneel gebruik) of P1 (Assistent professioneel gebruik)."},{"id":"e6","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-9406d15d23043023038ec0c3","quote":"Wie niet slaagt voor het basisexamen, kan zich opnieuw aanbieden nadat hij de in artikel 15 bedoelde basisopleiding op regelmatige wijze heeft gevolgd."},{"id":"e7","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-29747dbceda005b4fced097f","quote":"duurt respectievelijk minimaal 120, 60, 16 en 16 uur."},{"id":"e8","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-74b40278815c609a3ff994c2","quote":"impliceert de deelname aan respectievelijk 6, 4, 2 en 3 opleidingsactiviteiten die een of meer in bijlage II bedoelde onderwerpen behandelen."},{"id":"e9","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-bf2dd94b6642619e7a4bf07d","quote":"iedereen die pesticiden gebruikt bij de uitoefening van zijn beroepsactiviteit, en onder anderen de operatoren, technici, werkgevers en zelfstandigen en hun respectieve onderaannemers, zowel in de landbouwsector als in andere sectoren."},{"id":"e10","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-94f415f804cd415240b43158","quote":"Deze ordonnantie is van toepassing op pesticiden die gewasbeschermingsmiddelen zijn in de zin van artikel 3,"},{"id":"e11","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-9bd8e2752f934a4d4d173f0c","quote":"Artikelen 13 tot 16 van de ordonnantie van 20 juni 2013 treden in werking op dezelfde datum als voorliggend besluit."},{"id":"e12","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-3728ec2b5358a99326993861","quote":"Inwerkingtreding : 19 mei 2017"},{"id":"e13","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-2e55146f8688f0cda92cdeec","quote":"onverminderd de federale bevoegdheden inzake de controle van de fytolicenties, de voorwaarden niet naleeft inzake de opleiding voorgeschreven in de artikelen 13 tot en met 16 van de ordonnantie en de uitvoeringsbesluiten;"}],"actor":{"text":"Professional users (including operators, technicians, employers, the self-employed and their subcontractors), distributors and advisers who work or are established in the Brussels-Capital Region.","evidenceIds":["e1","e9"]},"action":{"text":"Must have thorough knowledge of the annex II subjects for their phytolicence, shown by passing the Brussels basic examination within six years before the application (or a recent diploma), and must follow the continuing training to renew the licence.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Except for the P2s licence (specific professional use), knowledge is shown by passing the basic examination of art. 14 within the six years before the phytolicence application; holders of the diplomas of art. 31 of the royal decree of 19 March 2013 dating from less than six years ago are also deemed to have it.","evidenceIds":["e2","e3"]},{"text":"Passing the basic examination gives access to the P3, P2, NP and P1 licences; there is an examination per licence type.","evidenceIds":["e5"]},{"text":"A failed candidate may retake the examination after regularly following the basic training of art. 15.","evidenceIds":["e6"]},{"text":"The ordinance covers pesticides that are plant protection products.","evidenceIds":["e10"]},{"text":"Not respecting the training conditions of arts. 13 to 16 is an offence under art. 22, without prejudice to the federal control of phytolicences.","evidenceIds":["e13"]}],"timing":[{"text":"Arts. 13 to 16 entered into force on the same date as the decree of 31 March 2017, which Justel gives as 19 May 2017.","evidenceIds":["e11","e12"]}],"quantities":[{"text":"Basic training: at least 120, 60, 16 and 16 hours for P3, P2, NP and P1.","evidenceIds":["e7"]},{"text":"Continuing training for renewal: 6, 4, 2 and 3 training activities for P3, P2, NP and P1.","evidenceIds":["e8","e4"]}],"limitations":["Quoted from the Justel consolidation of the Brussels ordinance of 20 June 2013 on a use of pesticides compatible with sustainable development (source brussels-pesticides-ordinance-2013-06-20, Dutch, text updated to 18 June 2014, one archived version, 17 implementing decrees). Justel pages carry no version dates, so the check reports this proposition as UNDATED. Checked on 10 December 2026: Justel's Dutch and French pages of the ordinance are unchanged (byte-identical Dutch page, both still 'updated to 18 June 2014'); the only amendment they mark is art. 22 (ordinance of 8 May 2014, in force 1 January 2015), which the copy already shows. Justel's yearly lists of ordinances for 2014 to 2026 show no ordinance whose title names pesticides or the ordinance of 20 June 2013; an amendment inside an ordinance with another title would not show there, so later amendments are not excluded. Justel lists 17 implementing decrees (brussels-pesticides-ordinance-2013-implementing-decrees-list); of these, the decrees of 31 March 2017 and 6 June 2024 are archived and read. The decree of 6 June 2024 does not touch arts. 13 to 16. The other implementing decrees were not read.","The penalty of art. 22 is that of art. 31, § 1 of the Brussels code on environmental offences, which was not read.","Who needs which licence, the six-year validity and the renewal deadline are federal (royal decree of 19 March 2013, lk-c592bb7c-e0ab-4769-a3cb-204779ac6a9b and lk-58bc14d4-fb5c-4cf5-8f41-123d68f6c22d). The Brussels examination, training certificates and attendance rules are in lk-9414c3b6-9096-44a9-bbfe-e0fe263f151c. Whether a worker of a company established elsewhere who works on one Brussels site 'exercises his activity' in the Region in the sense of art. 13 is not defined in the text.","The ordinance exempts the P2s licence (specific professional use) from the basic-examination route of art. 13, § 1, second paragraph, but names no other way to show the thorough knowledge for that licence; the text is silent on it, and the federal rules for P2s were not read here.","LR5 improvement 2026-12-11: a limitation added that art. 13 names no proof route for the P2s licence (trial follow-up from run-trial-sonnet-lean-8f70). The trial's ATOMICITY split was not made: arts. 13 to 16 and 22 form one chapter of the same ordinance on the same knowledge requirement for the same actors, and each element is stated with its own article.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-a625e791-c6c6-407b-9579-a9d77fd49399

- inputSha256: `f54bd15e3c7537d7e6af105f3f264aedd7d1043e5f8827f74d227d958386d20b`
- dependencyDigests: `{}`
- passages: vat-royal-decree-3/p-392b49c77b42e956c50feb21 (context), vat-royal-decree-3/p-de2d5b6548d8408aeefc9434 (cited), vat-royal-decree-3/p-bfc8a05ec8e3e1c104e6bf5f (cited), vat-royal-decree-3/p-efd438a3e1d9b1405cd8b5fd (context), vat-royal-decree-3/p-45f75a697a916dd686ccc6e6 (cited), vat-royal-decree-3/p-c47642cb974816a28d4d756e (cited), vat-royal-decree-3/p-fb248562aa689b69141f5ab2 (cited), vat-royal-decree-3/p-3580d28231d604597bce8926 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a625e791-c6c6-407b-9579-a9d77fd49399","kind":"financial","title":"Royal decree no. 3 art. 21ter (historical, only for tax that became chargeable before 1 January 2019): a taxable person letting a building with VAT under VAT Code art. 44, § 3, 2°, d) could regularise the deduction for unused goods and services and capital goods, reduced by one fifth or one fifteenth per year, through box 71 of the periodic return, with full mention in the last 2019 return","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decree-3","passageId":"p-de2d5b6548d8408aeefc9434","quote":"Dit artikel is enkel van toepassing op de belasting die opeisbaar is geworden vóór 1 januari 2019"},{"id":"e2","sourceId":"vat-royal-decree-3","passageId":"p-bfc8a05ec8e3e1c104e6bf5f","quote":"Wanneer een belastingplichtige een gebouw of een gedeelte van een gebouw verhuurt overeenkomstig artikel 44, § 3, 2°, d), van het Wetboek, kan hij zijn recht op aftrek uitoefenen bij wijze van regularisatie voor:"},{"id":"e3","sourceId":"vat-royal-decree-3","passageId":"p-bfc8a05ec8e3e1c104e6bf5f","quote":"verminderd met een vijfde of een vijftiende volgens het onderscheid gemaakt in artikel 9"},{"id":"e4","sourceId":"vat-royal-decree-3","passageId":"p-45f75a697a916dd686ccc6e6","quote":"De regularisatie wordt tot beloop van het passende bedrag verricht door toerekening op het aan de Staat verschuldigde bedrag van de belasting in vak 71 van kader VI van de periodieke aangifte"},{"id":"e5","sourceId":"vat-royal-decree-3","passageId":"p-45f75a697a916dd686ccc6e6","quote":"wordt integraal vermeld in de twaalfde maandaangifte of de vierde kwartaalaangifte van het jaar 2019."},{"id":"e6","sourceId":"vat-royal-decree-3","passageId":"p-c47642cb974816a28d4d756e","quote":"§ 4. Dit artikel is enkel van toepassing op de belasting die opeisbaar is geworden vóór 1 januari 2019."},{"id":"e7","sourceId":"vat-royal-decree-3","passageId":"p-fb248562aa689b69141f5ab2","quote":"De Minister van Financiën bepaalt de toepassingsmodaliteiten van de regularisatie en de wijze waarop die wordt verricht."},{"id":"e8","sourceId":"vat-royal-decree-3","passageId":"p-de2d5b6548d8408aeefc9434","quote":"werd ingevoegd met ingang van 27.05.2019"}],"actor":{"text":"Taxable person letting a building or part of a building with VAT under VAT Code art. 44, § 3, 2°, d).","evidenceIds":["e2"]},"action":{"text":"Could regularise the deduction of input VAT that did not give a full right to deduct when it became chargeable.","evidenceIds":["e2"]},"conditions":[{"text":"Only for tax that became chargeable before 1 January 2019.","evidenceIds":["e1","e6"]}],"timing":[{"text":"Article inserted from 27 May 2019; regularisation set against box 71; amounts not used in the first eleven monthly or three quarterly 2019 returns go in full into the twelfth monthly or fourth quarterly 2019 return.","evidenceIds":["e8","e4","e5"]},{"text":"The Minister of Finance sets the detailed rules.","evidenceIds":["e7"]}],"quantities":[{"text":"Capital goods: non-deducted tax reduced by one fifth or one fifteenth per year.","evidenceIds":["e3"]}],"limitations":["Research package rq-2edab4b09f113d4dfeacf972c03d683c.","Source: royal decree no. 3 of 10 December 1969 as published on FisconetPlus in Dutch (vat-royal-decree-3). The registry records no effective dates and the passages have no version ID; force on the research date (9 December 2026) was not verified against the Belgian Official Gazette.","Historical transitional rule for optional VAT on building lettings; of no current effect for new operations. § 2 (inventory) is outside this package.","For Flie: the company's own VAT deduction accounting; Flie does not compute deductions or revisions. Background for invoicing and purchase records only.","Research proposition rejected by Fable; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-ad6c7175-a808-43e7-b654-1a6c4ad37849

- inputSha256: `746756303dfc46bcfad67a5424941acb6ea55e48346021abb55f0f5ae6378261`
- dependencyDigests: `{}`
- passages: vat-code-art-53/p-4b6bc511c2674667e1628ab6 (cited), vat-code-art-53/p-2fb2125737c8db6ba3b6075f (cited), vat-code-art-53/p-f472cdf9aad9d7dcca40b304 (cited), vat-code-art-53/p-c2ca8ad68f1afd1350e766b5 (cited), vat-code-art-53/p-b37a8ae52a92b6d48ac3a7f7 (cited), vat-code-art-53/p-bb38ce2692132d9bb30299fa (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ad6c7175-a808-43e7-b654-1a6c4ad37849","kind":"amendment","title":"Historical (text in force from 1 January 1990 until 31 December 1992 per FisconetPlus): VAT Code art. 53, § 1 made the customer jointly liable with the supplier for the VAT when the invoice was not issued or had wrong names, addresses, nature or quantity, price or VAT, unless the customer proved the supplier's identity and payment of price and VAT; § 2 put supplementary VAT after an expert valuation on the person against whom it is brought; § 3 put VAT on certain services by foreign suppliers on the recipient","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-code-art-53","passageId":"p-2fb2125737c8db6ba3b6075f","quote":"De medecontractant van de leverancier of van de dienstverrichter is met deze tegenover de Staat hoofdelijk gehouden tot voldoening van de belasting wanneer de factuur of het als zodanig geldend stuk"},{"id":"e2","sourceId":"vat-code-art-53","passageId":"p-2fb2125737c8db6ba3b6075f","quote":"niet werd uitgereikt, onjuiste vermeldingen bevat ten aanzien van de naam en het adres van de bij de handeling betrokken partijen, de aard of de hoeveelheid van de geleverde goederen of verstrekte diensten, de prijs of het toebehoren ervan, of het bedrag van de op de handeling verschuldigde belasting niet of onjuist vermeldt."},{"id":"e3","sourceId":"vat-code-art-53","passageId":"p-2fb2125737c8db6ba3b6075f","quote":"De medecontractant die de identiteit van zijn leverancier of dienstverrichter aantoont en bewijst hem de prijs en de bijbehorende belasting of een deel daarvan te hebben betaald, is evenwel in die mate van de hoofdelijke aansprakelijkheid ontslagen."},{"id":"e4","sourceId":"vat-code-art-53","passageId":"p-f472cdf9aad9d7dcca40b304","quote":"is de aanvullende belasting verschuldigd door de persoon tegen wie de schattingsprocedure dient te worden ingesteld."},{"id":"e5","sourceId":"vat-code-art-53","passageId":"p-c2ca8ad68f1afd1350e766b5","quote":"De belasting is verschuldigd door de ontvanger van de dienst indien de plaats van de dienst op basis van artikel 21, § 3, 7, geacht wordt zich in België te bevinden en indien de dienstverrichter een in het buitenland gevestigde belastingplichtige is."},{"id":"e6","sourceId":"vat-code-art-53","passageId":"p-4b6bc511c2674667e1628ab6","quote":"(De tekst van art. 53, werd gewijzigd met ingang van 01.01.1990 (Art. 62, W 08.08.1980 en Art. 117, W 22.12.1989))"},{"id":"e7","sourceId":"vat-code-art-53","passageId":"p-2fb2125737c8db6ba3b6075f","quote":"De bepalingen van deze paragraaf zijn niet van toepassing wanneer de medecontractant, op grond van artikel 52, laatste lid, persoonlijk gehouden is tot voldoening van de belasting."},{"id":"e8","sourceId":"vat-code-art-53","passageId":"p-b37a8ae52a92b6d48ac3a7f7","quote":"(De tekst van art. 53, werd vervangen met ingang van 01.01.1993 (Art. 58, W 28.12.1992))"}],"actor":{"text":"The customer of a supplier of goods or services (1990-1992 text).","evidenceIds":["e1"]},"action":{"text":"Was jointly liable with the supplier for the VAT when the required invoice was missing or contained the listed errors.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Supplementary VAT after an expert valuation was owed by the person against whom the valuation procedure was brought; VAT on certain services located in Belgium by foreign suppliers was owed by the recipient, the supplier being jointly liable.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"Released to the extent the customer proved the supplier's identity and payment of the price and VAT.","evidenceIds":["e3"]},{"text":"The joint liability of § 1 did not apply where the customer was personally liable for the VAT under art. 52, last paragraph.","evidenceIds":["e7"]}],"timing":[{"text":"Text shown as in force from 1 January 1990; replaced from 1 January 1993.","evidenceIds":["e6","e8"]}],"limitations":["Research package rq-b000b4ecfedca7f234daa26bf08ddf45. Passages cited: p-2fb2125737c8db6ba3b6075f (§ 1), p-f472cdf9aad9d7dcca40b304 (§ 2), context p-c2ca8ad68f1afd1350e766b5 (§ 3) and p-4b6bc511c2674667e1628ab6 (version heading).","Source: VAT Code art. 53 as published on FisconetPlus (vat-code-art-53): the current Dutch text 'met ingang van 20.02.2026' followed by earlier versions and a history list. It is an administrative consolidation, not the Official Gazette text; the passages have no version ID, and force on 8 December 2026 and later amendments were not verified.","Historical text only; it no longer applies. Whether a similar joint liability of the customer exists today (for example in VAT Code art. 51bis) was not checked and must not be inferred from this text.","For Flie: no product rule.","Research proposition rejected by Fable; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-f4e279fe-342b-4816-aafc-c77bb1d1d32a

- inputSha256: `c6bf5650f3de852282acb5e84c755f4702ef11742eccfd7c5809e274afb95a86`
- dependencyDigests: `{}`
- passages: flemish-lez-annex-gazette-2017-05-09/p-31293cb56a0fcef6f956d237 (context), flemish-lez-annex-gazette-2017-05-09/p-a6ab8d4e1896a9e6a5f322a3 (cited), flemish-lez-annex-gazette-2017-05-09/p-50006472d4a0b7825e6fbcf0 (context), brussels-phytolicence-training-decree-2017-03-31/p-c8be8a7016bceef5f11026e2 (context), brussels-phytolicence-training-decree-2017-03-31/p-3728ec2b5358a99326993861 (cited), brussels-phytolicence-training-decree-2017-03-31/p-db9afd23bcf9039e29eff470 (context), brussels-phytolicence-training-decree-2017-03-31/p-0f8ef8b8f8f1efb1529573a1 (context), brussels-phytolicence-training-decree-2017-03-31/p-9bd8e2752f934a4d4d173f0c (cited), brussels-phytolicence-training-decree-2017-03-31/p-40450270baa224038ede532b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f4e279fe-342b-4816-aafc-c77bb1d1d32a","kind":"deadline","title":"Brussels government decree of 31 March 2017 on the phytolicence examination and training, art. 7: a training body with a recognised initial training for a phytolicence type issues the initial-training certificate only to participants who attended all lessons (P1 and NP) or at least 80 % of theory and all practical lessons (P2 and P3); the certificate is issued within 20 days (Dutch text) or 20 working days (French text) after the training, is valid for 3 years from issue and allows two attempts at the basic examination","jurisdiction":"BE-BRU","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-a6ab8d4e1896a9e6a5f322a3","quote":"Art. 7. Elke opleidingsinstelling met een erkende basisopleiding"},{"id":"e2","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-a6ab8d4e1896a9e6a5f322a3","quote":"1° tijdens alle lessen indien het gaat om een basisopleiding"},{"id":"e3","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-a6ab8d4e1896a9e6a5f322a3","quote":"2° tijdens minstens 80% van de theorielessen en tijdens alle"},{"id":"e4","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-a6ab8d4e1896a9e6a5f322a3","quote":"praktijklessen, indien het gaat om een basisopleiding betref-"},{"id":"e5","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-a6ab8d4e1896a9e6a5f322a3","quote":"Het attest van basisopleiding wordt afgeleverd binnen de 20 dagen"},{"id":"e6","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-a6ab8d4e1896a9e6a5f322a3","quote":"na voltooiing van de opleiding."},{"id":"e7","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-a6ab8d4e1896a9e6a5f322a3","quote":"Het attest van basisopleiding is geldig gedurende 3 jaar vanaf de"},{"id":"e8","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-a6ab8d4e1896a9e6a5f322a3","quote":"datum van afgifte en laat de houder toe om twee maal het basisexamen"},{"id":"e9","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-a6ab8d4e1896a9e6a5f322a3","quote":"L’attestation de formation initiale est délivrée dans les 20 jours"},{"id":"e10","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-a6ab8d4e1896a9e6a5f322a3","quote":"ouvrables de la fin de la formation."},{"id":"e11","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-3728ec2b5358a99326993861","quote":"Inwerkingtreding : 19 mei 2017"},{"id":"e12","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-9bd8e2752f934a4d4d173f0c","quote":"Artikelen 13 tot 16 van de ordonnantie van 20 juni 2013 treden in werking op dezelfde datum als voorliggend besluit."}],"actor":{"text":"A training body with a recognised initial training for a phytolicence type.","evidenceIds":["e1"]},"action":{"text":"Issue the initial-training certificate for the same type to participants who met the attendance requirement.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Attendance of all lessons for an initial training for P1 ('Assistant professional use') or NP ('Advice/distribution of non-professional products'); at least 80 % of theory lessons and all practical lessons for P2 ('Professional use') or P3 ('Advice/distribution').","evidenceIds":["e2","e3","e4"]}],"timing":[{"text":"Issue period: the Dutch text says 'binnen de 20 dagen na voltooiing van de opleiding' (20 days); the French text says 'dans les 20 jours ouvrables de la fin de la formation' (20 working days). Both language versions are authentic and the two readings are recorded without choosing between them; do not compute a calendar-day deadline from either.","evidenceIds":["e5","e6","e9","e10"]},{"text":"The certificate is valid for 3 years from the date of issue and allows the holder to take the basic examination twice.","evidenceIds":["e7","e8"]},{"text":"The decree entered into force on 19 May 2017 (Justel), together with arts. 13 to 16 of the ordinance of 20 June 2013 on the examination and training.","evidenceIds":["e11","e12"]}],"quantities":[{"text":"80 % attendance of theory lessons for P2 and P3; validity 3 years; two examination attempts.","evidenceIds":["e3","e7","e8"]}],"limitations":["Quoted from the Brussels government decree of 31 March 2017 published in the Belgian Official Gazette of 9 May 2017 (source flemish-lez-annex-gazette-2017-05-09, SHA-256 2788a896…; two-column extraction, Dutch fragments quoted except the 3-hour rule, where the Dutch reads 'minstens 3 duur' and the French '3 heures'). The current text was checked in the Justel copy (source brussels-phytolicence-training-decree-2017-03-31, numac 2017011564): Justel lists no amendment and no archived version, and every Dutch quote here reads the same there (the Dutch art. 8 § 1, 4° still says 'minstens 3 duur'); amendments Justel does not show were not verified.","Who needs a phytolicence, its types, validity and renewal are now read in the royal decree of 19 March 2013 (lk-c592bb7c-e0ab-4769-a3cb-204779ac6a9b for who needs one, lk-58bc14d4-fb5c-4cf5-8f41-123d68f6c22d for conditions, six-year validity and renewal at the latest 30 calendar days before expiry, lk-1496ae6b-3eb7-4a2f-98ef-ce9afb892b0b for storage and registers) and in the Brussels ordinance of 20 June 2013 (lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed for the Brussels knowledge requirement behind this examination, lk-b42ab5b7-d2bf-41c8-bf02-657494ee9378 for the ban in public spaces). Whether a given field-service company's workers need one depends on the products they use and is not settled by these texts.","The Dutch/French discrepancy on the issue period (20 days versus 20 working days) is a duty of the training body and changes no Flie behaviour; under D-047877e9 it is recorded here as documentation only. If Flie ever tracks it, the company's administrator provides the value it applies and both readings stay visible.","Research proposition only, not validated, not legal advice and not an executable rule; it does not establish that a company or worker is covered or that anyone complies. Empty arrays do not establish the absence of further conditions or exceptions.","LR5 improvement 2026-12-11: created as an atomic successor of lk-9414c3b6-9096-44a9-bbfe-e0fe263f151c, split after two blind Opus initial reviews (run-lr5-opus-w1-54f7-a and -b) found that record bundled the deadlines and conditions of the Institute, of training bodies for initial training and of training bodies for continuing training."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9414c3b6-9096-44a9-bbfe-e0fe263f151c","evidenceIds":["e1"],"note":"Atomic successor: the initial-training certificate rules of art. 7."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-lez-annex-gazette-2017-05-09 p-b8cdc3ef80e723c1b20dc955 (context by lk-12a93317-035f-45da-97e2-b21706992adc)

```text
Art. 3. § 1er. L’examen de base est accessible aux personnes physi- Art. 3. § 1. De volgende natuurlijke personen worden toegelaten tot
ques suivantes : het basisexamen :
1° celles qui le présentent pour la première fois, sans avoir suivi la 1° zij die het voor de eerste maal afleggen zonder de bijhorende
formation initiale s’y rapportant; ou basisopleiding te hebben gevolgd; of
2° celles qui sont titulaires de l’attestation de formation initiale 2° zij die in het bezit zijn van een geldig attest van basisopleiding
valable pour le même type de phytolicence. voor hetzelfde type fytolicentie.
```

### flemish-lez-annex-gazette-2017-05-09 p-ac447c49f46d5cd9ecf1655d (cited by lk-12a93317-035f-45da-97e2-b21706992adc)

```text
§ 2. L’Institut organise l’examen de base pour chaque type de § 2. Het Instituut richt het basisexamen voor elk type fytolicentie in
phytolicence de la manière suivante : als volgt :
1° il se déroule dans une infrastructure adaptée; 1° het gaat door in een aangepaste voorziening;
2° il consiste en une épreuve écrite qui couvre l’ensemble de la 2° het omvat een schriftelijke proef die alle stof bestrijkt die aan
matière visée par la formation initiale, de manière proportion- bod komt in de basisopleiding, evenredig met het opleidings-
nelle au programme de formation tel que visé à l’article 5, § 2 du programma zoals opgenomen in artikel 5, § 2 van voorliggend
présent arrêté, en accordant une pondération plus importante besluit, door de vragen betreffende de beroepspraktijk sterker te
aux questions touchant à la pratique professionnelle; laten doorwegen;
3° il a lieu au moins une fois par an pour chaque type de 3° het vindt minstens een keer per jaar plaats voor elk type
phytolicence. fytolicentie.
MONITEUR BELGE — 09.05.2017 — BELGISCH STAATSBLAD 55595
L’Institut délivre, dans les 10 jours ouvrables suivant la réception de Binnen de 10 werkdagen na het ontvangen van de aanvraag levert
la demande, une attestation d’inscription à toute personne souhaitant het Instituut een inschrijvingsattest aan elke persoon die wil deelnemen
participer à une édition de l’examen de base. Le ministre qui a aan een editie van het basisexamen. De minister bevoegd voor
l’Environnement dans ses attributions détermine le contenu et le format leefmilieu bepaalt de inhoud en de vorm van dit attest.
de cette attestation.
```

### flemish-lez-annex-gazette-2017-05-09 p-f6c5c56b5ad0e87c27fb7992 (cited by lk-12a93317-035f-45da-97e2-b21706992adc)

```text
Art. 4. Lorsque le candidat obtient un résultat de minimum 70 % à Art. 4. Wanneer de kandidaat een resultaat van minstens 70%
l’examen de base, l’Institut délivre l’attestation de réussite valable pour behaalt op het basisexamen, dan levert het Instituut een geldig attest
le type de phytolicence concernée dans les 20 jours ouvrables de la fin van welslagen af voor het betreffende type fytolicentie, en dit binnen de
de l’examen. 20 werkdagen na afloop van het examen.
Le ministre compétent pour l’Environnement détermine le format et De minister bevoegd voor Leefmilieu bepaalt de vorm en de
le contenu minimal de cette attestation. minimale inhoud van dit attest.
CHAPITRE III. — Des formations initiales et continues HOOFDSTUK III. — Basis- en aanvullende opleidingen
re
Section 1 . — Du programme de formation Deel 1. — Het opleidingsprogramma
er
```

### flemish-lez-annex-gazette-2017-05-09 p-b0460f71c1d11f072990569d (context by lk-12a93317-035f-45da-97e2-b21706992adc)

```text
Art. 5. § 1 . Les formations liées à la phytolicence portent sur les Art. 5. § 1. De opleidingen met betrekking tot de fytolicentie
matières définies à l’annexe II de l’ordonnance du 20 juin 2013 et sont behandelen de stof beschreven in bijlage II van de ordonnantie van
structurées en modules qui traitent des thématiques suivantes : 20 juni 2013 en worden opgebouwd in modules, die de volgende
onderwerpen behandelen :
1° La législation relative à l’utilisation des pesticides; 1° De wetgeving betreffende het gebruik van pesticiden;
2° Les éléments de botanique, d’écologie et de phytopathologie; 2° De plantkundige, ecologische en fytopathologische elementen;
3° Les dangers et risques des pesticides pour la santé humaine et 3° De gevaren en risico’s van pesticiden voor de volksgezondheid
pour l’environnement; en voor het leefmilieu;
4° La connaissance et l’utilisation des pesticides, en ce compris la 4° De kennis en het gebruik van pesticiden, inclusief de kennis van
connaissance des produits, l’utilisation du matériel d’applica- de producten, het gebruik van de apparatuur voor de toepas-
tion, la manipulation et le stockage des pesticides ainsi que la sing van pesticiden, de hantering en de opslag van pesticiden
gestion de leurs déchets; alsook het bijhorende afvalbeheer;
5° La gestion écologique et les méthodes alternatives aux pestici- 5° Het ecologische beheer en de alternatieven voor pesticidege-
des; bruik;
6° La lutte intégrée et les stratégies de protection des cultures. 6° De geïntegreerde gewasbescherming en bijhorende strategieën.
```

### brussels-phytolicence-training-decree-2017-03-31 p-c8be8a7016bceef5f11026e2 (context by lk-12a93317-035f-45da-97e2-b21706992adc, lk-95436492-a47d-419d-b285-34ff51bfdea3, lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed, lk-f4e279fe-342b-4816-aafc-c77bb1d1d32a)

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
Dossiernummer : 2017033118
Naar boven
Naar boven
```

### brussels-phytolicence-training-decree-2017-03-31 p-3728ec2b5358a99326993861 (cited by lk-12a93317-035f-45da-97e2-b21706992adc, lk-95436492-a47d-419d-b285-34ff51bfdea3, lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed, lk-f4e279fe-342b-4816-aafc-c77bb1d1d32a)

```text
Titel
2017011564
31 MAART 2017. - Besluit van de Brusselse Hoofdstedelijke Regering betreffende de organisatie van het basisexamen, de basisopleiding en de aanvullende opleiding in het kader van de fytolicentie
Bron: Brussels Hoofdstedelijk Gewest
Publicatie: 9 mei 2017
Nummer: 2017011564
bladzijde: 55593
Dossiernummer: 2017-03-31/18
Inwerkingtreding : 19 mei 2017
Deze tekst wijzigt de volgende tekst:
2013031469
```

### brussels-phytolicence-training-decree-2017-03-31 p-db9afd23bcf9039e29eff470 (context by lk-12a93317-035f-45da-97e2-b21706992adc, lk-95436492-a47d-419d-b285-34ff51bfdea3, lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed, lk-f4e279fe-342b-4816-aafc-c77bb1d1d32a)

```text
Inhoudstafel
HOOFDSTUK I. - Algemene bepalingen en definities
```

### brussels-phytolicence-training-decree-2017-03-31 p-0f8ef8b8f8f1efb1529573a1 (context by lk-12a93317-035f-45da-97e2-b21706992adc, lk-95436492-a47d-419d-b285-34ff51bfdea3, lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed, lk-f4e279fe-342b-4816-aafc-c77bb1d1d32a)

```text
Art. 19. � 1. In afwijking van artikel 10 van voorliggend besluit kan de aanvraag tot erkenning van een aanvullende opleidingsactiviteit tot en met 31 december 2018 tot 20 werkdagen na de inrichting ervan worden ingediend, indien de opleidingsinstelling kan aantonen dat de voorwaarden in artikel 8, � 1, 1� tot 6� van voorliggend besluit werden nageleefd.
In dat geval is de in artikels 10 tot 12 van dit besluit beschreven procedure van toepassing, op basis van een aangepast aanvraagformulier.
Indien de aanvraag na afloop van de activiteit wordt goedgekeurd, beginnen de termijnen bedoeld in artikels 9, � 1, lid2 en � 3, en 16, �� 1 en 2 te lopen vanaf de kennisgeving van de erkenning door het Instituut.
� 2. In afwijking van artikel 10 van voorliggend besluit kan elke opleidingsactiviteit ingericht tussen de datum van inwerkingtreding van de fytolicentie, op 25 november 2015, en de datum van inwerkingtreding van voorliggend besluit, in aanmerking komen voor een erkenning.
In dit geval is de procedure die wordt beschreven in lid 2 van � 1 van dit artikel van toepassing.
HOOFDSTUK VIII. - Slotbepalingen
```

### brussels-phytolicence-training-decree-2017-03-31 p-9bd8e2752f934a4d4d173f0c (cited by lk-12a93317-035f-45da-97e2-b21706992adc, lk-95436492-a47d-419d-b285-34ff51bfdea3, lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed, lk-f4e279fe-342b-4816-aafc-c77bb1d1d32a)

```text
Art. 20. Artikelen 13 tot 16 van de ordonnantie van 20 juni 2013 treden in werking op dezelfde datum als voorliggend besluit.
```

### brussels-phytolicence-training-decree-2017-03-31 p-40450270baa224038ede532b (context by lk-12a93317-035f-45da-97e2-b21706992adc, lk-95436492-a47d-419d-b285-34ff51bfdea3, lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed, lk-f4e279fe-342b-4816-aafc-c77bb1d1d32a)

```text
Art. 21. De minister die bevoegd is voor Leefmilieu, is belast met de uitvoering van dit besluit.
BIJLAGEN.
Art. N1. Bijlage 1. - Opleidingsprogramma.
(Beeld niet opgenomen om technische redenen, zie B.St. van 09-05-2017, p. 55602)
Art. N2. Bijlage 2. - Modaliteiten voor de organisatie van basisopleidingen en aanvullende opleidingsactiviteiten
Deel A. - Opstellen van het lesmateriaal 1. Het Instituut stelt voor elk type fytolicentie een syllabus samen die de stof opgenomen in het bijhorende opleidingsprogramma behandelt.
2. De syllabus wordt op een zodanige manier opgesteld dat elke themamodule apart gestudeerd kan worden; de syllabi voor module P3 zijn evenwel opgemaakt als aanvulling op de modules P2. De informatie in de syllabi is helder en begrijpelijk en afgestemd op het doelpubliek van het type fytolicentie in kwestie. De bronnen en alle aanvullende documenten die nuttig zijn om de professionelen goed te informeren, worden duidelijk vermeld.
3. Het Instituut voorziet ook aanvullend didactisch materiaal, zoals slideshows en multimediapresentaties, die de inhoud uit de syllabi op een overzichtelijke en visuele wijze voorstellen.
4. Voorts zal het Instituut de syllabi en al het didactisch materiaal regelmatig actualiseren, in functie van de ontwikkelingen binnen de betreffende materie en in het bijzonder van de wetenschappelijke en technische vooruitgang. Desgevallend licht het de opleidingsinstellingen erover in dat er een nieuwe versie van de syllabi en van het didactisch materiaal beschikbaar is.
5. Het Instituut stelt de syllabi en het bijhorende didactische materiaal vrij ter beschikking op zijn website.
Deel B. - Organisatie van de basisopleidingen 1. De opleidingsinstelling gebruikt uitsluitend de syllabi die het Instituut aanbiedt op zijn website. Die syllabi waarborgen de eenvormigheid van de inhoud van de basisopleidingen erkend door het Brussels Hoofdstedelijk Gewest en mogen niet gewijzigd worden.
2. De opleidingsinstelling mag wel het didactisch materiaal dat het Instituut aanbiedt, aanpassen. Desgevallend licht ze het Instituut in van dat voornemen en legt ze de aangepaste documenten voor.
3. De opleidingsinstelling mag, op uitnodiging van het Instituut, suggereren welke aanpassingen ze eventueel als nodig acht aan de syllabi en aan het didactisch materiaal dat haar ter beschikking is gesteld.
4. De opleidingsinstelling moet zich vergewissen van de aanwezigheid van de deelnemer tijdens de hele opleiding, door herhaaldelijk en op de manier die zij als de meest effici�nte beschouwt, de aanwezigheden op te nemen.
5. De opleidingsinstelling mag de opleidingen P2 "Professioneel gebruik" en P3 "Distributie/Voorlichting" gelijktijdig organiseren voor de gemeenschappelijke modules.
Deel C. - Organisatie van aanvullende opleidingsactiviteiten 1. De opleidingsinstelling maakt schriftelijk lesmateriaal op voor de opleidingsactiviteit die ze inricht. De informatie in de syllabi is helder en begrijpelijk en afgestemd op het doelpubliek van de activiteit. De bronnen en alle aanvullende documenten die nuttig zijn om de professionelen goed te informeren, worden duidelijk vermeld.
2. Bij herhaling van een activiteit met naleving van de erkenningsvoorwaarden, houdt de opleidingsinstelling het schriftelijk lesmateriaal actueel, teneinde rekening te houden met de ontwikkelingen binnen de materie, in het bijzonder met de wetenschappelijke en technische vooruitgang. Desgevallend licht ze het Instituut in van dat voornemen en legt ze de aangepaste documenten voor.
3. De opleidingsinstelling stelt het schriftelijke lesmateriaal ter beschikking van de deelnemers voorafgaand aan en uiterlijk bij het begin van de activiteit. Bijkomend schriftelijk materiaal, zoals verslagen van gesprekken of handelingen van colloquia, kunnen tevens ter beschikking worden gesteld van de deelnemers tot 60 werkdagen na de activiteit.
4. De opleidingsinstelling moet zich vergewissen van de aanwezigheid van de deelnemer tijdens de hele activiteit, door de aanwezigheden op te nemen bij het begin en het einde ervan, op de manier die zij als de meest effici�nte beschouwt.
5. De opleidingsinstelling bezorgt een kopie van het schriftelijke lesmateriaal aan het Instituut, dat het ter beschikking stelt op zijn website.
```

### vat-royal-decree-1-1992 p-14927676543e80804e3e7051 (context by lk-3286fe95-48b3-4249-875d-1d57c923554d)

```text
(1)<KB 2009-12-09/10, art. 5, 027; Inwerkingtreding : 01-01-2010>
(2)<KB 2012-12-19/03, art. 19, 033; Inwerkingtreding : 01-01-2013>
(3)<KB 2014-11-27/03, art. 1, 038; Inwerkingtreding : 01-04-2014>
(4)<KB 2015-12-18/13, art. 8, 042; Inwerkingtreding : 07-01-2016>
(5)<KB 2022-12-13/02, art. 1, 050; Inwerkingtreding : 01-01-2023>
(6)<KB 2024-12-15/05, art. 4, 052; Inwerkingtreding : 01-01-2025>
```

### vat-royal-decree-1-1992 p-6737430bf320608acbe5bc5b (cited by lk-3286fe95-48b3-4249-875d-1d57c923554d)

```text
Art. 15.� 1. [1 De boeken gehouden in papieren vorm die deel uitmaken van de boekhouding vormen, ieder naargelang zijn oogmerk, een doorlopende reeks; uiterlijk op het tijdstip van gebruik worden zij ge�dentificeerd door de precisering van dit oogmerk, hun plaats in deze reeks, de naam of de maatschappelijke benaming van de belastingplichtige, van het lid van de btw-eenheid in de zin van artikel 4, � 2, van het Wetboek of van de niet-belastingplichtige rechtspersoon en zijn in artikel 50 van het Wetboek bedoelde btw-identificatienummer. De boeken gehouden door middel van een elektronisch systeem worden ge�dentificeerd door de naam of de maatschappelijke benaming van de belastingplichtige, van het lid van de btw-eenheid in de zin van artikel 4, � 2, van het Wetboek of van de niet-belastingplichtige rechtspersoon en zijn in artikel 50 van het Wetboek bedoelde btw-identificatienummer.]1
[1 De boeken bedoeld in artikel 14, gehouden in papieren vorm, mogen worden bijgehouden op losse bladen, met uitzondering van het dagboek van ontvangsten en het centralisatieboek bedoeld in paragraaf 2, 3�, van dit artikel. De losse bladen moeten genummerd worden uiterlijk op het tijdstip waarop deze bladen in gebruik worden genomen.]1
(De bladen van het dagboek van ontvangsten en van het centralisatieboek bedoeld in artikel 14, � 2, 3�, [1 gehouden in papieren vorm,]1 moeten genummerd worden uiterlijk op het tijdstip waarop die boeken in gebruik worden genomen.) <KB 2002-02-06/31, art. 3, 017; Inwerkingtreding : 01-04-2002>
(Het dagboek van ontvangsten dient de handelingen op te nemen verricht tijdens een periode van twaalf maanden.) <KB 2002-02-06/31, art. 3, 017; Inwerkingtreding : 01-04-2002>
� 2. De inschrijvingen met betrekking tot de boekhouding moeten zijn gesteund op verantwoording en die gedateerd zijn en waarvan, naargelang het geval, een origineel exemplaar of een dubbel dient te worden bewaard.
[1 In geval van de toepassing van artikel 14, � 2, 3�, derde lid, zullen de kastickets geregistreerd in het elektronisch kasregister deze verantwoordingsstukken vormen.]1
De inschrijvingen in de boeken [1 gehouden in papieren vorm]1 worden zonder uitstel, in volgorde van de data, zonder enig wit vlak noch leemte verricht; in geval van verbetering moet de oorspronkelijke inschrijving leesbaar blijven; de totalen van elk blad worden overgedragen bovenaan op het volgend blad.
� 3. De inschrijvingen in de [1 in het artikel 14, � 2, 1� en 2� en �� 5 en 6]1, bedoelde boeken moeten inzonderheid bestaan uit :
a) het volgnummer toegekend aan de factuur of aan het stuk;
b) de datum van de factuur of van het stuk;
c) de naam of de maatschappelijke benaming van de medecontractant;
d) per factuur of per stuk en, indien nodig per tarief, de maatstaf van heffing en het bedrag van de overeenkomstige belasting;
e) de prijs van de handeling wanneer deze niet belastbaar is;
(f) een uitsplitsing met het oog op het invullen van de (in de artikelen 53, � 1, eerste lid, 2�), en 53ter, 1�, van het Wetboek bedoelde aangiften, evenals op het einde van elke aangifteperiode, per rooster van de aangifte, het totaalbedrag van de periode(;) <KB 1998-11-26/42, art. 2, 008; Inwerkingtreding : 01-01-1999> <KB 2000-07-20/63, art. 6, 012; Inwerkingtreding : 01-01-2002> <KB 2004-02-16/31, art. 12, 021; Inwerkingtreding : 01-01-2004>
(g) (...)) <KB 1998-11-26/42, art. 2, 008; Inwerkingtreding : 01-01-1999> ( Opgeheven) <KB 2000-07-20/63, art. 6, 012; Inwerkingtreding : 01-01-2002>
� 4. (Per bedrijfszetel wordt het totale bedrag van de dagontvangsten van dag tot dag ingeschreven in het dagboek van ontvangsten [1 of wordt dagelijks geregistreerd door het gebruik van het elektronisch kasregister bedoeld in artikel 14, � 2, 3�, derde lid]1.) <KB 2002-02-06/31, art. 4, 017; Inwerkingtreding : 01-04-2002>
Een afzonderlijke inschrijving met vermelding van de aard van de verkochte goederen is evenwel noodzakelijk voor de ontvangsten die voortkomen van de levering van goederen waarvan de prijs, per in de handel gebruikelijke eenheid, meer bedraagt dan ([2 500 euro]2), belasting over de toegevoegde waarde inbegrepen. <KB 2000-07-20/63, art. 3, 011; Inwerkingtreding : 01-01-2002>
De in het [1 tweede]1 lid bedoelde afzonderlijke inschrijving mag worden vervangen door een dagelijkse globale inschrijving wanneer de verantwoordingsstukken die moeten worden opgesteld, benevens de ontvangst, de aard van de verkochte goederen nauwkeurig vermelden.
Wanneer de ontvangsten onderworpen zijn aan verschillende tarieven, worden ze per tarief ingeschreven. In de gevallen en onder de voorwaarden die zij bepalen, kan door [1 ...]1 de Minister van Financi�n nochtans van dit voorschrift worden afgeweken door toe te staan dat de ontvangsten worden ingeschreven zonder onderscheid te maken naargelang het belastingtarief en dat aangepaste methodes worden aangewend voor het uitsplitsen van deze ontvangsten per tarief.
(Bovendien worden op het einde van elke aangifteperiode, per tarief, het totaalbedrag van de maatstaf van heffing en van de overeenkomstige belasting met betrekking tot de periode, (...) (naargelang het geval in het enige dagboek van ontvangsten of in het centralisatieboek) ingeschreven.) <KB 1998-11-26/42, art. 2, 008; Inwerkingtreding : 01-01-1999> <KB 2000-07-20/63, art. 6, 012; Inwerkingtreding : 01-01-2002> <KB 2002-02-06/31, art. 4, 017; Inwerkingtreding : 01-04-2002>
```

### vat-royal-decree-1-1992 p-fcf29c92ca91b2f2e2b0fe6c (context by lk-3286fe95-48b3-4249-875d-1d57c923554d)

```text
----------
(1)<KB 2022-12-13/02, art. 2, 050; Inwerkingtreding : 01-01-2023>
(2)<KB 2025-12-17/06, art. 2, 055; Inwerkingtreding : 10-01-2026>
```

### vat-royal-decree-2025-12-17 p-0d8f8e40e8e126ddab7493e7 (context by lk-3286fe95-48b3-4249-875d-1d57c923554d)

```text
Dit besluit brengt bovendien een aantal wijzingen aan met betrekking tot de verplichting om gestructureerde elektronische facturen uit te reiken, met name inzake het recht op aftrek en de afronding van op dergelijke facturen opgenomen verschuldigde btw-bedragen.
Dit besluit brengt daarnaast een aantal wijzigingen aan in het koninklijk besluit nr. 18 om rekening te houden met de digitalisering van de uitvoerprocedure inzake douane.
Dit besluit verlengt ook de maximale termijn tussen het tijdstip van onttrekking van levensmiddelen voor liefdadigheidsdoeleinden en de uiterste datum waarop het goed nog kan worden verhandeld om liefdadigheidsorganisaties toe te laten over voldoende voedselvoorraden te beschikken voor de uitvoering van hun missie.
Tot slot brengt dit besluit een aantal wijzigingen van louter technische aard aan in tal van andere uitvoeringsbesluiten van het Wetboek van de belasting over de toegevoegde waarde (hierna: "het Wetboek").
Het ontwerp van dit besluit heeft het voorwerp uitgemaakt van het advies 78.498/3 van de Raad van State van 15 december 2025. Er werd met alle opmerkingen van de Raad van State rekening gehouden.
Dit besluit heeft eveneens het voorwerp uitgemaakt van het advies nr. 126/2025 van de Gegevensbeschermingsautoriteit van 26 november 2025. Er werd akte genomen van de ontstentenis van bijzondere opmerkingen over het ontwerp van dit besluit, waardoor het advies geen aanleiding geeft tot wijzigingen van dat ontwerp.
Alle wijzigingen aan de voormelde koninklijke besluiten worden hierna verder toegelicht.
Toelichting bij de artikelen
HOOFDSTUK 1. - Algemene bepaling
```

### vat-royal-decree-2025-12-17 p-df74c2e043eb546b29bc2102 (cited by lk-3286fe95-48b3-4249-875d-1d57c923554d; excerpt; retrieve the complete passage with source.passages)

```text
[... 676 characters before]
tvangstenboek, diverse btw-registers ... zal de regering schrappen, bijsturen, of vereenvoudigen. Daarbij zal rekening gehouden worden met de bestaande controlemogelijkheden en de informatie waarover de fiscale administratie reeds beschikt.".
De eerste maatregel in dit besluit betreft de versoepeling van de afzonderlijke inschrijving van bepaalde ontvangsten in het dagontvangstenboek dat bepaalde belastingplichtigen moeten bijhouden. Artikel 15, � 4, eerste en tweede lid, van het koninklijk besluit nr. 1 bepalen:
"Per bedrijfszetel wordt het totale bedrag van de dagontvangsten van dag tot dag ingeschreven in het dagboek van ontvangsten of wordt dagelijks geregistreerd door het gebruik van het elektronisch kasregister bedoeld in artikel 14, � 2, 3�, derde lid.
Een afzonderlijke inschrijving met vermelding van de aard van de verkochte goederen is evenwel noodzakelijk voor de ontvangsten die voortkomen van de levering van goederen waarvan de prijs, per in de handel gebruikelijke eenheid, meer bedraagt dan 250 EUR, belasting over de toegevoegde waarde inbegrepen.".
Als principe geldt derhalve dat het totaalbedrag van de gedurende de dag gerealiseerde handelingen van dag tot dag en per bedrijfszetel in het dagboek van ontvangsten wordt ingeschreven. Voor belangrijkere handelingen is evenwel een afzonderlijke inschrijving per handeling vereist, met name voor de levering van goederen waarvan de prijs per in de handel gebruikelijke eenheid, inclusief btw, meer dan 250 euro bedraagt. Die verplichting geldt echter niet als de belastingplichtige verantwoordingsstukken opstelt en bewaart die, niet alleen de ontvangst maar ook de aard van de verkochte goederen nauwkeurig vermelden. (artikel 15, � 4, derde lid, van het koninklijk besluit nr. 1).
Om die verplichting tot afzonderlijke inschrijving van dergelijke handelingen in het dagboek van ontvangsten te versoepelen, verhoogt artikel 2 van dit besluit het minimumbedrag van de prijs per in de handel gebruikelijke eenheid van de goederen waarvan de levering afzonderlijk in het dagboek van ontvangsten moet worden ingeschreven. Dat bedrag zal derhalve worden opgetrokken van 250 euro naar 500 euro. Op die manier zal er minder systematisch tot een dergelijke individuele inschrijving moeten worden overgegaan, met name door kleine detailhandelaars (die doorgaans verplicht zijn een dagboek van ontvangsten bij te houden omdat zij het merendeel van hun handelingen voor particulieren verrichten).
Deze administratieve vereenvoudiging doet uiteraard geen afbreuk aan hun verplichting om het totale bedrag van hun dagontvangsten van dag tot dag in hun dagboek van ontvangsten in te schrijven.
De tweede maatregel voert een administratieve vereenvoudiging in met betrekking tot het houden van de in artikelen 23 en 25 van het koninklijk besluit nr. 1 bedoelde registers. Dit betreft:
- het zogenaamde register van "niet-overbrengingen" dat betrekking heeft op de goederen die werden verzonden of vervoerd naar een andere lidstaat om die daar in principe tijdelijk te gebruiken voor bepaalde handelingen of werkzaamheden (artikel 23 van het koninklijk besluit nr. 1);
- het zogenaamde maakloonwerkregister dat enerzijds betrekking heeft op de goederen die door een andere belastingplichtige aan de belastingplichtige werden toevertrouwd om voor eerstgenoemde een maakloonwerk te verrichten in de zin van artikel 1, � 22, van het Wetboek en anderzijds op de goederen die naar de belastingplichtige worden verstuurd door een belastingplichtige die voor btw-doeleinden is ge�dentificeerd in een andere lidstaat van waaruit de goederen werden vervoerd en die het voorwerp uitmaken van een expertise of een a
[... 2073 characters after]
```

### vat-royal-decree-2025-12-17 p-9f631e7e630a8f337d9768e5 (context by lk-3286fe95-48b3-4249-875d-1d57c923554d)

```text
Artikel 4 van dit besluit neemt die uitsluiting bijgevolg expliciet op in artikel 28, � 1, eerste lid, van het koninklijk besluit nr. 1.
De vierde en laatste maatregel heeft tenslotte betrekking op het register dat moet worden gehouden in elk slachthuis voor de dieren die in het slachthuis binnenkomen om te worden geslacht. Dat register, waarin wordt voorzien in artikel 1, � 2, van het koninklijk besluit nr. 27, bevat een hele reeks gegevens met betrekking tot de classificatie van het dier, de herkomst van het dier, de eigenaar(s) van het dier, de informatie inzake de slachting van het dier, het gewicht van het dier na de slacht en andere vereiste gegevens.
Momenteel wordt voorzien dat dat register wordt gehouden volgens een (papieren) model bepaald door de Minister van Financi�n of zijn gemachtigde, dat elke bladzijde van dat register wordt genummerd en dat de eerste bladzijde wordt ondertekend door de exploitant van het slachthuis.
Dit formalisme is niet meer aangepast aan de huidige manier van functioneren van die slachthuizen die veelal volledig ge�nformatiseerd zijn, al is het maar op grond van de sanitaire regels die momenteel op hen van toepassing zijn. Bijgevolg vult artikel 5 van dit besluit artikel 1, � 2, van het koninklijk besluit nr. 27 aan met een derde lid dat bepaalt dat dat register door de exploitant van het slachthuis op elektronische wijze mag worden gehouden (middels zijn computerboekhouding).
Overeenkomstig de suggestie van de Raad van State in punt 7 van zijn voormeld advies 78.498/3 wordt in deze bepaling gepreciseerd dat het houden van dit register op elektronische wijze de belastingplichtige uiteraard ontslaat van de verplichtingen voorzien in artikel 1, � 2, tweede lid, van koninklijk besluit nr. 27, namelijk dat de bladzijden van het register (wanneer het in papieren vorm wordt gehouden) worden genummerd en dat de exploitant van het slachthuis (...) op de eerste bladzijde voluit, onder zijn handtekening, het aantal bladzijden dat het register bevat [vermeldt]. Dergelijke formaliteiten hebben immers geen zin wanneer dit register in elektronische vorm wordt gehouden.
HOOFDSTUK 3. - Periodiciteit voor de indiening van de periodieke btw-aangifte en de bezwaarprocedure in het kader van de nieuwe btw-ketting
```

### vat-royal-decree-2025-12-17 p-fd84332dfad42fd30e11b317 (context by lk-3286fe95-48b3-4249-875d-1d57c923554d)

```text
Artikel 1. Dit koninklijk besluit voorziet in de gedeeltelijke omzetting van Richtlijn 2006/112/EG van de Raad van 28 november 2006 betreffende het gemeenschappelijke stelsel van belasting over de toegevoegde waarde.
HOOFDSTUK 2. - Vereenvoudigingen inzake het houden van bepaalde btw-registers
```

### vat-royal-decree-2025-12-17 p-35f808d90113ec6067d56a1d (cited by lk-3286fe95-48b3-4249-875d-1d57c923554d)

```text
Art. 2. In artikel 15, � 4, tweede lid, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde, gewijzigd bij het koninklijk besluit van 20 juli 2000, worden de woorden "250 EUR" vervangen door de woorden "500 euro".
```

### vat-royal-decree-2025-12-17 p-224d83d3a509d91fbc955463 (context by lk-3286fe95-48b3-4249-875d-1d57c923554d)

```text
Art. 3. Artikel 27 van hetzelfde besluit wordt vervangen als volgt:
"Art. 27. De belastingplichtigen nemen in hun boekhouding de in artikelen 24 en 26 voorgeschreven vermeldingen op. Het opnemen van die vermeldingen geldt als het houden van de in artikelen 23 en 25 bedoelde registers.".
```

### vat-royal-decrees-fisconet-collection-2026-02 p-8cce1d4eb68be70179bd92b9 (context by lk-5b9b6b27-4d96-4ce9-b91d-a28bca6e3583)

```text
Article 27
(Le texte de l’AR n° 7, article 27, est remplacé à partir du 24.07.2015 (Art. 2, AR 29.06.2015, M.B. 14.07.2015, p. 45887))
```

### vat-royal-decrees-fisconet-collection-2026-02 p-d4d2c8992ed4877d3f4f1a9e (cited by lk-5b9b6b27-4d96-4ce9-b91d-a28bca6e3583)

```text
§ 1er. Sont admis définitivement en exonération de la taxe :
1° les biens importés par des institutions publiques ou par d'autres organismes à caractère charitable ou
philanthropique agréés par le Ministre des Finances ou son délégué, en vue:
a) soit d'être distribués gratuitement à des victimes de catastrophes affectant le territoire d'un ou
de plusieurs Etats membres;
b) soit d'être mis gratuitement à la disposition des victimes de telles catastrophes tout en restant
la propriété des organismes considérés;
2° les biens importés dans les mêmes conditions que sous 1° par les unités de secours pour couvrir leurs
besoins pendant la durée de leur intervention.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-2cee66137e5ca52693218e00 (cited by lk-5b9b6b27-4d96-4ce9-b91d-a28bca6e3583)

```text
§ 2. Sont exclus de l'exonération les matériaux et les matériels destinés à la reconstruction des zones
sinistrées.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-05ba3d8551e74c232a8fca81 (cited by lk-5b9b6b27-4d96-4ce9-b91d-a28bca6e3583)

```text
§ 3. L'octroi de l'exonération est subordonné à une décision de la Commission européenne.
Dans l'attente de la notification de la décision de la Commission, l'importation des biens peut être autorisée
aux fins prévues au paragraphe 1er en suspension de la taxe y afférente, moyennant l'engagement de
l'organisme importateur de l'acquitter si l'exonération n'est pas accordée.
- AR n° 7 / 17 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 7 -
```

### vat-royal-decrees-fisconet-collection-2026-02 p-97e3a0868546138bf82bb59a (context by lk-5b9b6b27-4d96-4ce9-b91d-a28bca6e3583)

```text
§ 4. L'exonération n'est accordée qu'aux organismes dont les écritures permettent à l'administration de
contrôler leurs opérations et qui offrent toutes les garanties estimées nécessaires.
```

### flemish-vlarel-2010 p-1f4fd8383f69e5caead85efd (context by lk-631d9121-aeec-4d2e-9507-653e896cea07)

```text
§ 2. De eisen die gesteld worden aan het gebruik van uitrusting en materiaal zijn niet van toepassing op dienstverrichters die gevestigd zijn in een andere lidstaat van de Europese Economische Ruimte of in een ander gewest in België, als de goede kwaliteit van de uit te voeren taken daardoor niet in het gedrang wordt gebracht.
```

### flemish-vlarel-2010 p-1e03ca8c1abbf1919ae5aab1 (cited by lk-631d9121-aeec-4d2e-9507-653e896cea07)

```text
ART. 58. (vanaf 2011-01-01)
Voor dit besluit worden het toezicht en de bestuurlijke handhaving uitgeoefend en worden veiligheidsmaatregelen genomen volgens de regels, vermeld in de hoofdstukken III, IV en VII van titel XVI van het decreet Milieubeleid.
```

### flemish-vlarel-2010 p-1020ee5bc78e63a4e05c73a1 (context by lk-631d9121-aeec-4d2e-9507-653e896cea07)

```text
ART. 59. (vanaf 2011-01-01)
In artikel 1.1.2 van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 21 mei 2010, worden onder « afvalwatercontroles » in de definitie « referentiemeetmethode » de woorden « Naast de meetmethoden in het compendium kunnen ook andere meetmethoden worden gebruikt die door de afdeling bevoegd voor erkenningen gelijkwaardig zijn verklaard aan het betrokken laboratorium. Als het laboratorium andere analysemethoden wil gebruiken dan opgenomen in het compendium, moet het de gelijkwaardigheid aantonen. De resultaten van het gelijkwaardigheidsonderzoek worden aan de afdeling bevoegd voor erkenningen en de VITO bezorgd. De afdeling bevoegd voor erkenningen beslist na advies van de VITO of de analysemethode al dan niet gelijkwaardig is en deelt de beslissing mee met een aangetekende brief aan het laboratorium. » opgeheven.
```

### flemish-vlarel-2010 p-21bd34ffd848242345771a15 (context by lk-631d9121-aeec-4d2e-9507-653e896cea07)

```text
ART. 106. (vanaf 2011-01-01)
Dit besluit wordt aangehaald als het VLAREL.
```

### flemish-vlarel-2010 p-0ae2b8e0962989afd5062595 (cited by lk-631d9121-aeec-4d2e-9507-653e896cea07)

```text
ART. 107. (vanaf 2011-01-01)
De Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid is belast met de uitvoering van dit besluit.
BIJLAGE 5 (vanaf 2011-01-01)
1.1. De academisch gerichte opleidingen en de daarop betrekking hebbende graden in of over de volgende studiegebieden of delen van studiegebieden :
1.1.1. wetenschappen, waarvoor de graden van bachelor en master kunnen worden verleend;
1.1.2. toegepaste wetenschappen, waarvoor de graden van bachelor en master kunnen worden verleend;
1.1.3. toegepaste biologische wetenschappen, waarvoor de graden van bachelor en master kunnen worden verleend.
1.2. De opleidingen en de daarop betrekking hebbende graden in de volgende studiegebieden :
1.2.1. Industriële wetenschappen en technologie, waarvoor :
a) in het hoger professioneel onderwijs de graad van bachelor kan worden verleend;
b) binnen een associatie in het academisch onderwijs de graden van bachelor en master kunnen worden verleend.
BIJLAGE 11 (vanaf 2011-01-01)
« Bijlage XXII
Lijst van de milieu-inbreuken, ter uitvoering van artikel 16.1.2, 1°, f), en artikel 16.4.27, derde lid, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid
Enig artikel. Het niet-voldoen aan de hiernavolgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu, wordt beschouwd als een milieu-inbreuk.
Artikel | Wettelijke verplichting
```

### flemish-vlarel-2010 p-80346f13bf1ce086400c9e79 (cited by lk-631d9121-aeec-4d2e-9507-653e896cea07)

```text
Art. 34, § 4, tweede zin | Die attesten, vaststellingen, verslagen en andere documenten worden ondertekend door de erkende persoon.
```

### flemish-vlarel-2010 p-13888ca241ecc63a13fc4b9b (context by lk-631d9121-aeec-4d2e-9507-653e896cea07)

```text
Art. 37, 3° | De erkende milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 6, 1°, c), 1) en 2), houdt een kwaliteitshandboek bij dat minstens de inhoud, vermeld in bijlage 7, bevat.
```

### flemish-vlarel-2010 p-0fc42a4dd171f2650d31fd86 (context by lk-631d9121-aeec-4d2e-9507-653e896cea07)

```text
Art. 46, § 2 | Het erkende laboratorium stelt aan de bevoegde personeelsleden van de VITO alle inlichtingen en documenten ter beschikking die ze vragen met betrekking tot de erkenning.
```

### flemish-vlarel-2010 p-b9822e81cd3467c3e96dd8c3 (cited by lk-631d9121-aeec-4d2e-9507-653e896cea07)

```text
Art. 49 | Op de verslagen en andere documenten die afgeleverd worden door een erkend laboratorium, wordt duidelijk vermeld voor welke uitgevoerde monsternemingen, metingen, beproevingen en analyses het laboratorium erkend is en voor welke niet. De meet- en analyseresultaten worden zodanig uitgedrukt dat toetsing aan de emissiegrenswaarde of norm onmiddellijk mogelijk is.
```

### flemish-vlarel-2010 p-e9b632f7c44936b7caf39f8e (context by lk-631d9121-aeec-4d2e-9507-653e896cea07)

```text
Art. 50, tweede zin | Die gegevens blijven gedurende ten minste vijf jaar bewaard en worden ter beschikking gehouden van de afdeling en de VITO.
```

### flemish-vlarel-2010 p-e00d196c29741582874d3a6e (context by lk-631d9121-aeec-4d2e-9507-653e896cea07)

```text
ART. 85. (vanaf 2011-01-01)
Bijlage IV, V, VI en de regel met de woorden « artikel 1.3.3.1, 3° » en de woorden « De erkende milieudeskundige moet verder over een kwaliteitshandboek beschikken » van bijlage VII van hetzelfde besluit worden opgeheven.
De regels met de volgende woorden van bijlage IX van hetzelfde besluit worden opgeheven :
19, derde zin | De technicus is ertoe gehouden binnen de 14 kalenderdagen na datum van de beslissing tot intrekking van de erkenning het origineel van zijn erkenningsbewijs ervan aan de afdeling te bezorgen.
20, § 1 | Verplichtingen van een erkende technicus § 1. De erkende technicus verstrekt aan de afdeling of aan de toezichthoudende ambtenaar alle inlichtingen en documenten die gevraagd worden, en toont het materiaal dat hij gebruikt bij het uitvoeren van de keuring, de onderhoudsbeurt of de verwarmingsaudit.
20, § 2 | Verplichtingen van een erkende technicus § 2. De erkende technicus stelt de afdeling binnen een maand per aangetekend schrijven in kennis van elke wijziging in de gegevens die verband houden met zijn erkenning.
21, § 1, tweede zin | Het certificaat wordt opgemaakt volgens het model in bijlage V bij dit besluit.
27, § 1 | Verplichtingen van een erkend opleidingscentrum § 1. Het erkende opleidingscentrum meldt tijdens de erkenningsperiode zonder verwijl elke wijziging in de gegevens die tot de erkenning geleid hebben aan de afdeling.
27, § 2 | Verplichtingen van een erkend opleidingscentrum § 2. Het erkende opleidingscentrum licht de afdeling vooraf en tijdig in over de geplande lessen en examens.
27, § 3 | Verplichtingen van een erkend opleidingscentrum § 3. Het erkende opleidingscentrum deelt de afdeling al de inlichtingen mee en stelt aan de afdeling alle documenten ter beschikking waar ze om vraagt.
```

### flemish-vlarel-2010 p-83cc2f4d52fb3f634ae36861 (cited by lk-631d9121-aeec-4d2e-9507-653e896cea07)

```text
ART. 86. (vanaf 2011-01-01)
Aan hetzelfde besluit wordt een bijlage XXII toegevoegd, die als bijlage 11 bij dit besluit is gevoegd.
```

### flemish-vlarel-2010 p-d952434149ff1c8eae488079 (context by lk-631d9121-aeec-4d2e-9507-653e896cea07)

```text
ART. 87. (vanaf 2011-01-01)
De volgende regelingen worden opgeheven :
1° het koninklijk besluit van 2 april 1974 houdende de voorwaarden en modaliteiten voor de erkenning van de laboratoria en lichamen die, in het kader van de bestrijding van de geluidshinder, belast zijn met het beproeven van en de controle op apparaten en inrichtingen, gewijzigd bij het koninklijk besluit van 15 april 1977 en de besluiten van de Vlaamse Regering van 12 december 2008 en 29 mei 2009;
2° het besluit van de Vlaamse Regering van 22 maart 1984 tot vaststelling van de voorwaarden voor de erkenning van laboratoria ter uitvoering van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer, gewijzigd bij de besluiten van de Vlaamse Regering van 7 januari 1992, 29 juni 1994 en 29 mei 2009;
3° het besluit van de Vlaamse Regering van 23 maart 1989 houdende organisatie van de milieueffectbeoordeling van bepaalde categorieën van hinderlijke inrichtingen, gewijzigd bij de besluiten van de Vlaamse Regering van 27 april 1994, 25 januari 1995, 24 mei 1995, 4 februari 1997, 10 maart 1998, 23 april 2004, 10 december 2004, 7 maart 2008 en 4 december 2009;
4° het besluit van de Vlaamse Regering van 23 maart 1989 houdende bepaling voor het Vlaamse Gewest van de categorieën van werken en handelingen, andere dan hinderlijke inrichtingen, waarvoor een milieueffectrapport is vereist voor de volledigheid van de aanvraag om bouwvergunning, gewijzigd bij de besluiten van de Vlaamse Regering van 25 januari 1995, 4 februari 1997, 10 maart 1998, 10 december 2004, 7 maart 2008 en 4 december 2009;
5° het besluit van de Vlaamse Regering van 29 juni 1994 tot vaststelling van de voorwaarden voor de erkenning van laboratoria voor wateranalyse, gewijzigd bij de besluiten van de Vlaamse Regering van 23 april 2004 en 7 maart 2008.
```

### flemish-vlarel-2010 p-838bfd55a70c736453870119 (context by lk-7d67a560-96d0-4bf9-847d-2d2765587650)

```text
- boorbedrijf
a) voor een eerste discipline | 100 euro
b) per bijkomende discipline | 25 euro
- koeltechnisch bedrijf | 100 euro
- bedrijf voor brandbeveiligingsapparatuur | 100 euro
BIJLAGE 23 (vanaf 2025-03-02)
Bijlage 23. Onderdelen van de opleiding voor de monsternemer, vermeld in artikel 53/1, §6, en 53/2, §6
De opleiding bestaat uit ten minste de volgende onderdelen:
1° een theoretisch onderdeel:
a) de kwaliteitsprocedures en technische procedures van het erkende laboratorium in wiens opdracht de monsternemer monsternames wenst uit te voeren en dit met betrekking tot het nemen van bodemmonsters conform het BOC of het BAM;
b) het VLAREL inzake de registratie als monsternemer;
c) het BAM inzake het nemen van bodemmonsters voor een registratie als monsternemer in het kader van het Mestdecreet en de uitvoeringsbesluiten;
d) het BOC inzake het nemen van bodemmonsters voor een registratie als monsternemer in het kader van het besluit van de Vlaamse Regering van 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid;
2° een praktisch onderdeel:
a) het correct uitvoeren van een monstername conform het BAM voor een registratie als monsternemer in het kader van het Mestdecreet en de uitvoeringsbesluiten;
b) het correct uitvoeren van een monstername conform het BOC voor een registratie als monsternemer in het kader van het besluit van de Vlaamse Regering van 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid;
c) de bewaring en het transport van bodemmonsters;
d) de bediening en het onderhoud van alle apparatuur in het kader van monsternames.
```

### flemish-vlarel-2010 p-703c7f8145ff1a2b35f861e6 (cited by lk-7d67a560-96d0-4bf9-847d-2d2765587650)

```text
ART. 55. (vanaf 2025-01-01 tot 2026-12-31)
```

### flemish-vlarel-2010 p-a2f55c5bc4aae5cbaf3e09c5 (cited by lk-7d67a560-96d0-4bf9-847d-2d2765587650)

```text
§ 1. De erkenning vervalt van rechtswege op de dag dat de erkenninghouder aan de bevoegde afdeling de stopzetting van het gebruik van de erkenning meedeelt.
§1/1. De erkenning als laboratorium als vermeld in artikel 6, 5°, a), voor een deeldomein van een pakket vervalt van rechtswege als het deeldomein niet meer vastgelegd is door de minister.
```

### flemish-vlarel-2010 p-4c0e5a6f5f41863bec3dea4a (cited by lk-7d67a560-96d0-4bf9-847d-2d2765587650)

```text
§ 2. De erkenning van een airco-energiedeskundige als vermeld in artikel 6, 1°, f), of een technicus als vermeld in artikel 6, 2°, a), b) en d), vervalt ook in een van de volgende gevallen :
1° als hij de bijscholing niet heeft gevolgd;
2° als de erkende persoon niet tijdig slaagt voor de proef inzake de bijscholing.
In dat geval moet, voor de erkenning opnieuw kan worden verleend, de airco-energiedeskundige of de technicus de bijscholing volgen en slagen voor het bijhorende examen, vermeld in artikel 39/1, eerste lid, 6°, respectievelijk artikel 40, eerste lid, 3°.
§ 2/1. De erkenning van een deskundige als vermeld in artikel 6, 1°, c), d), e) of g), of een milieucoördinator als vermeld in artikel 6, 3°, a), vervalt ook als hij gedurende twee opeenvolgende kalenderjaren het totale aantal te volgen uren van de bijscholing niet gevolgd heeft.
In dat geval moet hij, voor de erkenning opnieuw kan worden verleend, het resterende aantal nog te volgen uren van de bijscholing volgen.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 2°, of § 2, 2°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2016, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 3°, of § 2, 3°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2000, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
§ 2/2. Een erkenning is van rechtswege geschorst als de retributie, vermeld in artikel 54/1, § 2, na ingebrekestelling van de erkende persoon niet wordt betaald. De schorsing van de erkenning gaat in dertig dagen na de datum van de verzending van de ingebrekestelling en duurt tot de dag waarop de retributie betaald wordt. De erkenning vervalt van rechtswege als de retributie nog altijd niet betaald is dertig dagen na de datum van de aanvang van de schorsing van de erkenning.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 2°, of § 2, 2°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2016, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 3°, of § 2, 3°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2000, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
§ 2/3. De erkenning van een koeltechnicus als vermeld in artikel 6, 2°, e), vervalt ook als hij niet tijdig slaagt voor het actualisatie-examen.
In het geval, vermeld in het eerste lid, moet de koeltechnicus slagen voor het actualisatie-examen, vermeld in artikel 40/1, 4°, voor de erkenning opnieuw kan worden verleend.
§2/4. De erkenning van een deskundige overstromingsattest als vermeld in artikel 6, 1°, h), vervalt van rechtswege in de volgende gevallen:
1° als de deskundige de bijscholing niet heeft gevolgd. In dat geval toont de deskundige, voor de erkenning opnieuw kan worden verleend, aan dat hij de bijscholing, vermeld in artikel 39/3, 4°, gevolgd heeft.
2° als de deskundige niet meer over de erkenning als keurder, vermeld in artikel 13/3, 2°, beschikt.
```

### flemish-vlarel-2010 p-74af18caec36e0f8648a9ff1 (cited by lk-7d67a560-96d0-4bf9-847d-2d2765587650)

```text
§ 3. In afwijking van paragraaf 2, 2/1, 2/3 en 2/4, 1° vervalt de erkenning niet van rechtswege als de bevoegde afdeling beslist, op basis van de door de erkende persoon voor te leggen bewijzen, dat hij om redenen van overmacht niet in staat was de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze de erkende persoon een nieuwe termijn opleggen waarbinnen die de bijscholing moet volgen of met gunstig gevolg de proef moet afleggen, opdat zijn erkenning niet van rechtswege zou vervallen.
§3/0. In afwijking van paragraaf 2, 2/1 en 2/3 vervallen de erkenningen voor deskundigen en technici, vermeld in artikel 6, 1°, f) en 2°, a), b), d), e) en f) niet van rechtswege als de bevoegde afdeling beslist dat geen van de erkende personen om redenen van overmacht in staat is de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze die erkende personen een nieuwe termijn opleggen waarbinnen de bijscholing wordt gevolgd of met gunstig gevolg de proef wordt afgelegd, opdat de erkenning niet van rechtswege vervalt.
§ 3/1. De erkenning van een bodemsaneringsdeskundige als vermeld in artikel 6, 6°, vervalt van rechtswege in de volgende gevallen :
1° als het gaat om een bodemsaneringsdeskundige van type 1 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, eerste lid;
2° als het gaat om een bodemsaneringsdeskundige van type 2 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, tweede lid.
```

### flemish-vlarel-2010 p-90bb5697c77a526a3d608f02 (cited by lk-7d67a560-96d0-4bf9-847d-2d2765587650)

```text
§ 4. De bevoegde afdeling brengt de persoon op de hoogte van de schorsing of het verval van rechtswege van zijn erkenning.
```

### flemish-vlarel-2010 p-f6c6164ef053fcbf5348a2cc (context by lk-7d67a560-96d0-4bf9-847d-2d2765587650)

```text
ART. 6. (vanaf 2026-01-01 tot 2026-12-10)
De erkenningen worden ingedeeld in de volgende categorieën :
1° deskundigen :
a) milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM, met betrekking tot een of meer van de domeinen, vermeld in bijlage 4, die bij dit besluit is gevoegd;
b) milieudeskundige in de discipline bodemcorrosie, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM;
c) milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 1.3.1.1, § 2, van titel II van het VLAREM, met betrekking tot een van de deeldomeinen of voor beide :
1) geluid, voor :
a. het uitvoeren van akoestische onderzoeken, het opstellen en begeleiden van saneringsplannen volgens de bijlagen 4.5.2 en 4.5.3 van titel II van het VLAREM en het beproeven of controleren van apparaten en inrichtingen die lawaai kunnen veroorzaken, die bestemd zijn om het lawaai te meten of de hinder ervan te verhelpen;
b. optioneel, het beproeven of controleren van apparaten en inrichtingen die bestemd zijn om het lawaai te dempen of op te slorpen;
2) trillingen, voor het uitvoeren van trillingsmetingen, het opstellen en begeleiden van saneringsplannen en het beproeven of controleren van apparaten en inrichtingen die trillingen kunnen veroorzaken, die bestemd zijn om trillingen te meten of de hinder ervan te verhelpen;
d) MER-deskundige : deskundige voor het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid, met betrekking tot een of meer van de volgende disciplines en deeldomeinen :
1) mens : gezondheid, mobiliteit en ruimtelijke aspecten;
2) biodiversiteit;
3) bodem : pedologie en geologie;
4) water : geohydrologie, oppervlakte- en afvalwater, en mariene waters;
5) lucht : geur en luchtverontreiniging;
6) ...
7) geluid en trillingen : geluid en trillingen;
8) klimaat;
9) landschap, bouwkundig erfgoed en archeologie : landschap, bouwkundig erfgoed en archeologie;
```

### flemish-lez-annex-gazette-2017-05-09 p-50006472d4a0b7825e6fbcf0 (context by lk-95436492-a47d-419d-b285-34ff51bfdea3, lk-f4e279fe-342b-4816-aafc-c77bb1d1d32a)

```text
Section 3. — De la formation continue Deel 3. — De aanvullende opleiding
er
```

### flemish-lez-annex-gazette-2017-05-09 p-c09771de859b43a1d18bf4c3 (cited by lk-95436492-a47d-419d-b285-34ff51bfdea3)

```text
Art. 8. § 1 . Une activité de formation continue répond aux Art. 8. § 1. Een aanvullende opleidingsactiviteit moet aan de
conditions suivantes : volgende voorwaarden beantwoorden :
1° elle est organisée en Région de Bruxelles-Capitale et respecte les 1° ze wordt georganiseerd in het Brussels Hoofdstedelijk Gewest
conditions visées à l’article 16 de l’ordonnance du 20 juin 2013; en voldoet aan de voorwaarden opgenomen in artikel 16 van de
ordonnantie van 20 juni 2013;
2° elle vise la réduction des risques et des effets des pesticides sur 2° ze streeft naar het beperken van de risico’s en de gevolgen van
la santé humaine et l’environnement, en encourageant le pesticiden op de volksgezondheid en het leefmilieu, door
recours à la lutte intégrée contre les ennemis des cultures et aux geïntegreerde gewasbescherming en het gebruik van alterna-
méthodes ou techniques de substitution, telles que les moyens tieve benaderingswijzen of -technieken, zoals niet-chemische
non chimiques alternatifs aux pesticides; alternatieven voor pesticiden, aan te moedigen;
3° elle consiste en un cours, une formation, un exposé, une 3° ze heeft de vorm van een cursus, een opleiding, een uiteenzet-
conférence, un colloque, un symposium ou un stage. Ne sont ting, een conferentie, een colloquium, een symposium of een
pas des activités : les réunions de travail, les assemblées stage. Gelden niet als activiteit : werkvergaderingen, algemene
générales, les groupes d’échanges et d’études, les salons et les vergaderingen, gespreks- en studiegroepen, commerciële salons
foires commerciales; en beurzen;
4° elle dure un minimum de 3 heures. Une activité se déroulant sur 4° ze duurt minstens 3 duur. Een activiteit die langer dan een
plus d’une journée, comme par exemple un colloque, congrès volledige dag in beslag neemt, zoals een colloquium, een
ou stage, fait l’objet d’une analyse en ce qui concerne l’oppor- congres of een stage, moet onderzocht worden op de mogelijk-
tunité de la considérer comme une seule activité ou plusieurs heid om ze te beschouwen als een enkele activiteit dan wel als
activités distinctes; meerdere afzonderlijke activiteiten;
```

### flemish-lez-annex-gazette-2017-05-09 p-905cd498eaf74c25dfce5462 (context by lk-95436492-a47d-419d-b285-34ff51bfdea3)

```text
MONITEUR BELGE — 09.05.2017 — BELGISCH STAATSBLAD 55597
5° elle s’intègre dans une ou plusieurs des thématiques des 5° ze past binnen een of meerdere onderwerpen van de modules
modules visés à l’article 5, § 1er du présent arrêté et concerne, waarvan sprake in artikel 5, § 1 van voorliggend besluit en
approfondit ou complète le programme de formation détaillé à betreft, verdiept of vervolledigt het opleidingsprogramma
l’annexe I pour les mêmes thématiques; opgenomen in bijlage I voor dezelfde onderwerpen;
6° elle respecte, en ce qui concerne l’infrastructure, les formateurs, 6° ze voldoet, wat de voorziening, de lesgevers, de sprekers en de
les conférenciers et les organismes de formation, les conditions opleidingsinstellingen betreft, aan de voorwaarden opgenomen
visées à l’article 6, § 1er, 3° à 5° du présent arrêté; in artikel 6, § 1, 3° tot 5° van voorliggend besluit;
7° elle est sous la responsabilité d’un coordinateur pédagogique; 7° ze valt onder de verantwoordelijkheid van een pedagogisch
coördinator;
8° elle se déroule selon les modalités détaillées à l’annexe II, partie 8° ze verloopt volgens de bepalingen opgenomen in bijlage II,
C, que le ministre compétent pour l’Environnement peut mettre deel C, die de minister bevoegd voor Leefmilieu kan actualise-
à jour. ren.
```

### flemish-lez-annex-gazette-2017-05-09 p-43211bad58fa1485541da46b (context by lk-95436492-a47d-419d-b285-34ff51bfdea3)

```text
§ 2. Un organisme de formation peut organiser une activité de § 2. Een opleidingsinstelling mag een aanvullende opleidingsactivi-
formation continue, pour un ou plusieurs types de phytolicences, teit inrichten voor een of meerdere types fytolicenties, op voorwaarde
lorsque cette activité est reconnue selon la procédure décrite aux dat die activiteit erkend wordt volgens de procedure beschreven in
articles 10 à 12 du présent arrêté. artikelen 10 tot 12 van voorliggend besluit.
Chacun des modules d’une formation initiale peut également être Elke module van een basisopleiding kan ook erkend worden als een
reconnu comme une activité de formation continue lorsque les aanvullende opleidingsactiviteit indien aan de voorwaarden uit para-
conditions visées au paragraphe 1er du présent article sont respectées. graaf 1 van dit artikel is voldaan.
L’Institut peut organiser une activité de formation continue, pour un Het Instituut mag aanvullende opleidingen inrichten, voor een of
ou plusieurs types de phytolicences, dans le respect des conditions meerdere types fytolicenties, mits naleving van de voorwaarden
visées au paragraphe 1er du présent article. waarvan sprake in paragraaf 1 van dit artikel.
```

### flemish-lez-annex-gazette-2017-05-09 p-3774d72b41d857155048db51 (cited by lk-95436492-a47d-419d-b285-34ff51bfdea3)

```text
Art. 9. § 1er. Tout organisme de formation dont une activité de Art. 9. § 1. Elke opleidingsinstelling die een erkende aanvullende
formation continue est reconnue pour un type de phytolicence est opleidingsactiviteit aanbiedt voor een bepaald type fytolicentie, is
habilité à délivrer une attestation de formation continue pour le même gemachtigd om een attest van aanvullende opleiding af te leveren voor
type de phytolicence. hetzelfde type fytolicentie.
L’organisme de formation délivre ladite attestation au terme de De opleidingsinstelling levert het genoemde attest af aan het einde
l’activité, si le participant a assisté à l’entièreté de celle-ci, dans les van de activiteit, op voorwaarde dat de deelnemer ze volledig heeft
20 jours ouvrables de la fin de l’activité de formation. bijgewoond, binnen de 20 werkdagen na het einde van de opleidings-
activiteit.
Le ministre compétent pour l’Environnement détermine le format et De minister bevoegd voor Leefmilieu bepaalt de vorm en de
le contenu minimal de cette attestation. minimale inhoud van dit attest.
```

### flemish-lez-annex-gazette-2017-05-09 p-722f4645b7e18f86b191fe31 (cited by lk-95436492-a47d-419d-b285-34ff51bfdea3)

```text
§ 2. Dans le cas où un module de formation initiale est également § 2. Indien een module van de basisopleiding ook erkend wordt als
reconnu comme une activité de formation continue en application de aanvullende opleidingsactiviteit in toepassing van artikel 8, § 2, tweede
l’article 8, § 2, alinéa 2 du présent arrêté, il ne sera pas délivré lid van voorliggend besluit, dan zal er geen attest van aanvullende
d’attestation de formation continue aux personnes ayant suivi ledit opleiding worden afgeleverd aan de personen die de genoemde
module dans le cadre de leur formation initiale. module gevolgd hebben in het kader van hun basisopleiding.
```

### flemish-lez-annex-gazette-2017-05-09 p-37651a82e6e8ad0bc2c77f99 (context by lk-95436492-a47d-419d-b285-34ff51bfdea3)

```text
§ 3. Sans préjudice des dispositions du § 1er du présent article, tout § 3. Onverminderd de bepalingen uit § 1 van dit artikel, levert elke
organisme de formation dont une activité de formation continue est opleidingsinstelling met een erkende aanvullende opleidingsactiviteit
reconnue et traite de manière approfondie de la thématique de la die dieper ingaat op de toepasbare wetgeving binnen het Brussels
législation applicable sur le territoire de la Région de Bruxelles-Capitale Hoofdstedelijk Gewest betreffende het gebruik en de vermindering van
en matière d’utilisation et de réduction des pesticides (module visé à pesticiden (module waarvan sprake in artikel 5, § 1, 1° van voorliggend
l’article 5, § 1er, 1° du présent arrêté), délivre une attestation de besluit), een attest af van goede kennis van de Brusselse wetgeving, en
connaissance de la législation bruxelloise dans les 20 jours ouvrables à dit binnen de 20 werkdagen na het einde van de opleidingsactiviteit.
compter de la fin de l’activité de formation.
Le ministre compétent pour l’Environnement détermine le format et De minister bevoegd voor Leefmilieu bepaalt de vorm en de
le contenu minimal de cette attestation. minimale inhoud van dit attest.
Section 4. — De la reconnaissance Deel 4. — Erkenning
```

### brussels-pesticides-ordinance-2013-06-20 p-fcf60ad5f67b7a31a5c4e123 (context by lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed)

```text
Art. 12. De Regering legt de nodige maatregelen vast om te garanderen dat de professionele gebruikers, ongeacht het betrokken gebied, de in bijlage I gedefinieerde beginselen van ge�ntegreerde gewasbescherming toepassen.
De Regering kan de lijst van de in bijlage I bedoelde beginselen aanvullen.
HOOFDSTUK 4. - Opleiding
```

### brussels-pesticides-ordinance-2013-06-20 p-b81bd6728fdef4afde4ea0b3 (cited by lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed)

```text
Art. 13. � 1. Professionele gebruikers, distributeurs en voorlichters die hun activiteit uitoefenen of gevestigd zijn op het grondgebied van het Brussels Hoofdstedelijk Gewest moeten een grondige kennis hebben van de onderwerpen opgesomd in bijlage II, rekening houdend met de specifieke aansprakelijkheden en taken van de bedoelde fytolicentie.
Behalve voor fytolicentie type P2s (Specifiek professioneel gebruik) wordt de grondige kennis van de materies opgesomd in bijlage II aangetoond door het slagen voor het basisexamen bedoeld in artikel 14 in de zes jaar voorafgaand aan het indienen van de fytolicentie-aanvraag.
De houders van de diploma's bedoeld in artikel 31 van het koninklijk besluit van 19 maart 2013 ter verwezenlijking van een duurzaam gebruik van gewasbeschermingsmiddelen en toevoegingsstoffen die van minder dan zes jaar geleden dateren, worden eveneens geacht een grondige kennis over deze materies te bezitten.
De vernieuwing van een fytolicentie is ondergeschikt aan het volgen van de aanvullende opleiding bedoeld in artikel 16.
� 2. De Regering kan de lijst van materies bedoeld in bijlage II aanvullen.
```

### brussels-pesticides-ordinance-2013-06-20 p-9406d15d23043023038ec0c3 (cited by lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed)

```text
Art. 14. � 1. Het slagen voor het basisexamen geeft toegang tot de fytolicenties van type P3 (Distributie/Voorlichting), P2 (Professioneel gebruik), NP (Distributie/Voorlichting producten voor niet-professioneel gebruik) of P1 (Assistent professioneel gebruik).
Voor elk van de fytolicenties bedoeld in het vorige lid wordt een basisexamen georganiseerd dat rekening houdt met de taken en aansprakelijkheden van de houder van de betreffende fytolicentie.
� 2. Wie niet slaagt voor het basisexamen, kan zich opnieuw aanbieden nadat hij de in artikel 15 bedoelde basisopleiding op regelmatige wijze heeft gevolgd.
� 3. De Regering legt de modaliteiten voor dat examen vast.
```

### brussels-pesticides-ordinance-2013-06-20 p-29747dbceda005b4fced097f (cited by lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed)

```text
Art. 15. De basisopleiding met betrekking tot de fytolicenties van type P3 (Distributie/Voorlichting), P2 (Professioneel gebruik), NP (Distributie/Voorlichting producten voor niet-professioneel gebruik) of P1 (Assistent professioneel gebruik) duurt respectievelijk minimaal 120, 60, 16 en 16 uur.
Ze omvat de materies bedoeld in bijlage II, rekening houdend met de taken en aansprakelijkheden van de houder van de betreffende fytolicentie.
De Regering organiseert de in dit artikel bedoelde opleiding. Ze bepaalt met name de inhoud van de opleiding voor elk type van fytolicentie.
```

### brussels-pesticides-ordinance-2013-06-20 p-74b40278815c609a3ff994c2 (cited by lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed)

```text
Art. 16. De aanvullende opleiding voor de fytolicenties van type P3 (Distributie/Voorlichting), P2 (Professioneel gebruik), NP (Distributie/Voorlichting producten voor niet-professioneel gebruik) of P1 (Assistent professioneel gebruik) impliceert de deelname aan respectievelijk 6, 4, 2 en 3 opleidingsactiviteiten die een of meer in bijlage II bedoelde onderwerpen behandelen.
Ze omvat de materies bedoeld in bijlage II, rekening houdend met de taken en aansprakelijkheden van de houder van de betreffende fytolicentie.
De Regering organiseert de in dit artikel bedoelde opleiding. Ze bepaalt met name de inhoud van de opleiding voor elk type van fytolicentie.
HOOFDSTUK 5. - Voorlichting en sensibilisering
```

### brussels-pesticides-ordinance-2013-06-20 p-acaa02186817accef6ca22f7 (context by lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed)

```text
Art. 17. Het gewestelijk reductieprogramma voor pesticiden voorziet in de nodige maatregelen om zowel de professionele als de niet-professionele gebruikers te informeren, om voorlichtings- en sensibiliseringsprogramma's te bevorderen en te faciliteren, en om de ge�ntegreerde gewasbescherming en het gebruik van niet-chemische alternatieve methoden te bevorderen. De ter beschikking gestelde informatie betreft met name :
1� de risico's en eventuele acute en chronische gevolgen van het gebruik van pesticiden voor de gezondheid van de mens, de niet beoogde organismen, het grondwater dat gebruikt wordt of gebruikt kan worden voor de distributie van drinkwater en voor het leefmilieu;
2� de keuze en het gebruik van ge�ntegreerde gewasbescherming en niet-chemische alternatieve methodes; en
3� de reductie van de risico's bij de opslag en het gebruik van pesticiden.
```

### brussels-pesticides-ordinance-2013-06-20 p-94f415f804cd415240b43158 (cited by lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed)

```text
Art. 2. Deze ordonnantie is van toepassing op pesticiden die gewasbeschermingsmiddelen zijn in de zin van artikel 3, 4�, a).
```

### brussels-pesticides-ordinance-2013-06-20 p-bf2dd94b6642619e7a4bf07d (cited by lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed)

```text
Art. 3. Voor de toepassing van deze ordonnantie wordt verstaan onder :
1� " verordening nr. 1107/2009/EG " : verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad van 21 oktober 2009 betreffende het op de markt brengen van gewasbeschermingsmiddelen en tot intrekking van de Richtlijnen 79/117/EEG en 91/414/EEG van de Raad;
2� " Regering " : de Brusselse Hoofdstedelijke Regering;
3� " Instituut " : het Brussels Instituut voor Milieubeheer;
4� " pesticiden " :
a) de gewasbeschermingsmiddelen gedefinieerd in 5� van dit artikel;
b) de biociden gedefinieerd in 6� van dit artikel;
5� " gewasbeschermingsmiddelen " : de gewasbeschermingsmiddelen in de zin van verordening nr. 1107/2009/EG, namelijk : de middelen, in de vorm waarin ze aan de gebruiker geleverd worden, die geheel of gedeeltelijk bestaan uit werkzame stoffen, beschermstoffen of synergisten, en die bestemd zijn voor een van de volgende toepassingen :
a) de bescherming van planten of plantaardige producten tegen alle schadelijke organismen of het verhinderen van de werking van dergelijke organismen, tenzij deze middelen worden beschouwd als middelen die vooral om hygi�nische redenen worden gebruikt veeleer dan ter bescherming van planten of plantaardige producten;
b) het be�nvloeden van de levensprocessen van planten, zoals het be�nvloeden van hun groei, voor zover het niet gaat om nutritieve stoffen;
c) de bewaring van plantaardige producten, voor zover die stoffen of middelen niet onder bijzondere communautaire bepalingen inzake bewaarmiddelen vallen;
d) de vernietiging van ongewenste planten of delen van planten, met uitzondering van algen tenzij de producten op de bodem of in water worden gebruikt ter bescherming van planten;
e) de beperking of voorkoming van de ongewenste groei van planten, met uitzondering van algen tenzij de producten op de bodem of in water worden gebruikt ter bescherming van planten;
6� " biociden " : de biociden zoals gedefinieerd in Richtlijn 98/8/EG van het Europees Parlement en de Raad van 16 februari 1998 betreffende het op de markt brengen van biociden, namelijk : werkzame stoffen en preparaten die, in de vorm waarin ze aan de gebruiker worden geleverd, een of meer werkzame stoffen bevatten en bestemd zijn om een schadelijk organisme te vernietigen, af te schrikken, onschadelijk te maken, de effecten daarvan te voorkomen of het op andere wijze langs chemische of biologische weg te bestrijden;
7� " pesticiden voor professioneel gebruik " : pesticiden goedgekeurd voor professioneel gebruik;
8� " pesticiden voor niet-professioneel gebruik " : pesticiden goedgekeurd voor amateurgebruik;
9� " professioneel gebruiker " : iedereen die pesticiden gebruikt bij de uitoefening van zijn beroepsactiviteit, en onder anderen de operatoren, technici, werkgevers en zelfstandigen en hun respectieve onderaannemers, zowel in de landbouwsector als in andere sectoren. De beheerders van openbare ruimten worden als professionele gebruikers beschouwd;
10� " niet-professioneel gebruiker " : iedereen die pesticiden gebruikt maar niet onder de definitie van 9� valt;
11� " distributeur " : iedere natuurlijke persoon of rechtspersoon die een pesticide op de markt brengt, onder anderen groothandelaars, kleinhandelaars, verkopers en leveranciers;
12� " voorlichter " : iedereen die voldoende kennis heeft verworven en advies verstrekt over de plaagbestrijding en het gebruik van pesticiden in alle veiligheid, ofwel in hoofde van zijn beroep, ofwel in het kader van een commerci�le dienstverlening, onder anderen zelfstandige private adviesdiensten en openbare adviesdiensten, commerci�le medewerkers, producenten van levensmiddelen en kleinhandelaars, indien van toepassing;
```

### brussels-pesticides-ordinance-2013-06-20 p-0a1f19539edb0305a8de14f4 (context by lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed)

```text
13� " beheerders van openbare ruimten " : elke overheidsdienst belast met het onderhoud en de bescherming van planten die zich in de openbare ruimten bevinden of elke natuurlijke of rechtspersoon die dergelijke diensten uitvoert voor rekening van overheidsdiensten;
14� " openbare ruimten " :
a) de parken en plantsoenen;
b) de goederen bedoeld in artikel 1 van de wet van 19 december 1854 houdende het Boswetboek, en dit ongeacht hun oppervlakte;
c) de wegranden, bermen en andere terreinen van het openbaar domein die deel uitmaken van de weg of erbij horen, autosnelwegen, spoorwegen, tramsporen en busbanen inbegrepen;
d) de oevers van waterlopen, vijvers, moerassen of alle andere wateren die tot het openbaar domein behoren;
e) de terreinen die al dan niet tot het openbaar domein behoren waarvan een overheid eigenaar, vruchtgebruiker, pachter, opstalhouder of huurder is en die voor openbaar nut worden gebruikt of horen bij een gebouw dat voor openbaar nut wordt gebruikt, met uitzondering van boomkwekerijen en tuinbouwinstallaties die uitsluitend voor openbare diensten zijn bestemd, de instellingen gelegen in het openbaar domein en die productie, onderzoek en onderwijs in land- en tuinbouw tot doel hebben, net als de plaatsen en gebouwen opgesomd in bijlage IV bij deze ordonnantie;
15� " plan voor het gebruik van pesticiden in openbare ruimten " : een programma uitgewerkt door een beheerder van openbare ruimten die pesticiden wenst te gebruiken conform de bepalingen van deze ordonnantie;
16� " gewasbedreigende organismen " : organismen die schadelijk zijn voor de planten en culturen en bestreden worden met pesticiden;
17� " ge�ntegreerde gewasbescherming " : de zorgvuldige afweging van alle beschikbare gewasbeschermingsmethoden, gevolgd door de integratie van passende maatregelen die de ontwikkeling van populaties van schadelijke organismen tegengaan, het gebruik van gewasbeschermingsmiddelen en andere vormen van interventie tot economisch en ecologisch verantwoorde niveaus beperkt houden en het risico voor de gezondheid van de mens en voor het milieu tot een minimum beperken. Bij de ge�ntegreerde gewasbescherming ligt de nadruk op de groei van gezonde gewassen, waarbij de landbouwecosystemen zo weinig mogelijk worden verstoord en natuurlijke plaagbestrijding wordt aangemoedigd;
18� " niet-chemische alternatieve methoden " : alle methoden die een alternatief vormen voor chemische pesticiden voor gewasbescherming en plaagbestrijding, zoals onder meer fysische, mechanische of biologische bestrijdingsmethoden en elke preventiemethode die het gebruik van chemische pesticiden overbodig maken;
19� " invasieve soorten " : de soorten gedefinieerd in artikel 3, 45� van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud;
20� " apparatuur voor de toepassing van pesticiden " : apparaat dat specifiek is bestemd voor de toepassing van pesticiden, inclusief hulpstukken die essentieel zijn voor de doeltreffende werking daarvan, zoals spuitdoppen, manometers, filters, zeven en toebehoren voor het schoonmaken van tanks;
21� " bufferzone " : een zone met passende afmetingen waarin de opslag en toepassing van gewasbeschermingsmiddelen verboden is;
22� " onverbouwbare terreinen met bedekking " : oppervlakken bedekt met tegels, beton, gestabiliseerd zand, dolomiet, grind of ballast, zoals onder meer trottoirs, pleinen, bermen, spoorwegen, wegen;
23� " mulle terreinen die permanent onverbouwd blijven " : mulle oppervlakken die niet voor de landbouw bestemd zijn en die niet ingezaaid of beplant worden op korte termijn, dit is gedurende een periode van 6 tot 12 maanden;
24� de termen " oppervlaktewater " en " grondwater " hebben dezelfde betekenis als in de ordonnantie van 20 oktober 2006 tot opstelling van een kader voor het waterbeleid;
25� " kwetsbare groepen " : de personen gedefinieerd in artikel 3, 14) van verordening nr. 1107/2009/EG, namelijk : personen die specifieke aandacht behoeven als het gaat om de beoordeling van acute en chronische gevolgen van gewasbeschermingsmiddelen voor de gezondheid. Maken deel uit van deze groepen : zwangere en zogende vrouwen, ongeboren kinderen, zuigelingen en kinderen, senioren en werknemers en inwoners die sterk aan pesticiden blootgesteld worden op lange termijn;
26� " fytolicentie " : een certificaat uitgereikt door de federale autoriteit voor professioneel gebruik of distributie van of voorlichting over pesticiden, conform het koninklijk besluit van 19 maart 2013 ter verwezenlijking van een duurzaam gebruik van gewasbeschermingsmiddelen en toevoegingsstoffen;
27� " risico-indicatoren " : het resultaat van een berekeningsmethode gebruikt om na te gaan welke risico's pesticiden vertegenwoordigen voor de gezondheid van de mens en/of het leefmilieu.
```

### brussels-pesticides-ordinance-2013-06-20 p-9df7df5c1615dade78606365 (context by lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed)

```text
Artikel 1. Deze ordonnantie regelt een materie bedoeld in artikel 39 van de Grondwet en is de omzetting van Richtlijn 2009/128/EG van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van een kader voor communautaire actie ter verwezenlijking van een duurzaam gebruik van pesticiden.
Deze ordonnantie beoogt de risico's en de effecten van het gebruik van pesticiden voor de menselijke gezondheid en het milieu te verminderen, met name door het gebruik van de gevaarlijkste pesticiden te verbieden, door erop toe te zien dat het gebruik van pesticiden gebeurt zonder aantasting van de menselijke gezondheid en het milieu, en door het gebruik van ge�ntegreerde gewasbescherming en alternatieve benaderingswijzen of technieken, zoals niet-chemische alternatieven voor pesticiden, aan te moedigen.
De Regering mag de pesticiden bepalen waarvan het gebruik is verboden vanwege de risico's die ze inhouden voor de menselijke gezondheid of voor het leefmilieu.
```

### brussels-pesticides-ordinance-2013-06-20 p-3774fafcbc0b9839e628f5ac (context by lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed)

```text
Art. 21. � 1. De Regering stelt de lijst op van de risico-indicatoren bedoeld om het gebruik van pesticiden op te volgen.
� 2. Ze wijst met name de prioritaire punten aan, zoals werkzame stoffen, teelten, gebieden of praktijken die een specifieke aandacht vereisten, net als de goede praktijken die als voorbeeld genoemd kunnen worden om de doelstellingen van deze ordonnantie te bereiken.
HOOFDSTUK 8. - Strafsancties
```

### brussels-pesticides-ordinance-2013-06-20 p-2e55146f8688f0cda92cdeec (cited by lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed)

```text
Art. 22.Wordt bestraft [1 de straf voorzien in artikel 31, � 1, van het Wetboek van inspectie, preventie, vaststelling en bestraffing van milieumisdrijven, en milieuaansprakelijkheid]1, degene die :
a) de artikelen 6 tot en met 12 van de ordonnantie en de uitvoeringsbesluiten schendt;
b) onverminderd de federale bevoegdheden inzake de controle van de fytolicenties, de voorwaarden niet naleeft inzake de opleiding voorgeschreven in de artikelen 13 tot en met 16 van de ordonnantie en de uitvoeringsbesluiten;
c) de voorschriften niet naleeft inzake de hantering en opslag van pesticiden, net als de verwerking van de verpakking en restanten van producten gedefinieerd in de artikelen 19 en 20 van de ordonnantie en de uitvoeringsbesluiten.
----------
(1)<ORD 2014-05-08/54, art. 132, 002; Inwerkingtreding : 01-01-2015; zie ook ORD 2014-05-08/54, art. 159>
HOOFDSTUK 9. - Vergoedingen
```

### brussels-pesticides-ordinance-2013-06-20 p-424575264146dd2b902e9266 (context by lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed)

```text
Art. 23. De Regering kan een vergoeding opleggen bedoeld tot dekking voor de werkelijke kosten voor de organisatie van het basisexamen en de opleidingen bedoeld in de artikelen 13 tot en met 16 van deze ordonnantie en de uitvoeringsbesluiten.
HOOFDSTUK 10. - Wijzigings-, opheffings- en slotbepalingen
```

### vat-royal-decree-3 p-392b49c77b42e956c50feb21 (context by lk-a625e791-c6c6-407b-9579-a9d77fd49399)

```text
§ 4. Door of vanwege de Minister van Financiën worden de toepassingsmodaliteiten van de herziening en de wijze bepaald waarop deze wordt verricht.
[Top]
```

### vat-royal-decree-3 p-de2d5b6548d8408aeefc9434 (cited by lk-a625e791-c6c6-407b-9579-a9d77fd49399)

```text
Artikel 21ter
(De tekst van KB nr. 3, artikel 21ter, werd ingevoegd met ingang van 27.05.2019 (Art. 6, KB 12.05.2019, B.S. 27.05.2019, Ed. 1, pg. 50443). Dit artikel is enkel van toepassing op de belasting die opeisbaar is geworden vóór 1 januari 2019 (§ 4) (*))
[historiek]
```

### vat-royal-decree-3 p-bfc8a05ec8e3e1c104e6bf5f (cited by lk-a625e791-c6c6-407b-9579-a9d77fd49399)

```text
§ 1. Wanneer een belastingplichtige een gebouw of een gedeelte van een gebouw verhuurt overeenkomstig artikel 44, § 3, 2°, d), van het Wetboek, kan hij zijn recht op aftrek uitoefenen bij wijze van regularisatie voor:
1° de belasting geheven van de andere goederen en diensten dan bedrijfsmiddelen, die nog niet werden gebruikt of verbruikt en die geen volledig recht op aftrek verleenden op het tijdstip waarop de belasting opeisbaar is geworden, wanneer die goederen en diensten vervolgens gebruikt worden om handelingen te verrichten bedoeld in dit lid;
2° de belasting geheven van de bedrijfsmiddelen die het voorwerp uitmaken van de handelingen bedoeld in dit lid en die geen volledig recht op aftrek verleenden op het tijdstip waarop de belasting opeisbaar is geworden, voor zover het tijdvak bepaald bij artikel 48, § 2, van het Wetboek niet is verstreken;
3° de belasting geheven van de bedrijfsmiddelen waarmee de belastingplichtige handelingen verricht bedoeld in dit lid, en die geen volledig recht op aftrek verleenden op het tijdstip waarop de belasting opeisbaar is geworden, voor zover het tijdvak bepaald bij artikel 48, § 2, van het Wetboek niet is verstreken.
Voor de belasting geheven van bedrijfsmiddelen is het bedrag van de regularisatie gelijk aan de belasting die niet in aftrek kon worden gebracht, verminderd met een vijfde of een vijftiende volgens het onderscheid gemaakt in artikel 9, naargelang de aard of het gebruik van het goed, per jaar, vanaf 1 januari van het jaar dat overeenkomstig de artikelen 2 en 9 in aanmerking moet worden genomen voor de berekening van de aftrek tot 31 december van het jaar dat voorafgaat aan het jaar waarin de verhuur bedoeld in het eerste lid een aanvang neemt.
Deze regularisatie gebeurt bij toepassing van de artikelen 45 tot 49 van het Wetboek en overeenkomstig de regels van artikel 3.
```

### vat-royal-decree-3 p-efd438a3e1d9b1405cd8b5fd (context by lk-a625e791-c6c6-407b-9579-a9d77fd49399)

```text
§ 2. De regularisatie is afhankelijk van de indiening bij de bevoegde dienst van de administratie belast met de belasting over de toegevoegde waarde waaronder de belastingplichtige ressorteert van een inventaris van de goederen en diensten bedoeld in paragraaf 1, eerste lid.
Die inventaris wordt opgemaakt in twee exemplaren waarvan er één bestemd is voor de in het eerste lid bedoelde dienst. Hij vermeldt op gedetailleerde wijze de goederen en diensten die in aanmerking worden genomen voor de regularisatie, de datum en het nummer van de factuur van de aankoop of het invoerdocument, de maatstaf van heffing waarover ze met de belasting over de toegevoegde waarde werden belast en het te regulariseren bedrag.
```

### vat-royal-decree-3 p-45f75a697a916dd686ccc6e6 (cited by lk-a625e791-c6c6-407b-9579-a9d77fd49399)

```text
§ 3. De regularisatie wordt tot beloop van het passende bedrag verricht door toerekening op het aan de Staat verschuldigde bedrag van de belasting in vak 71 van kader VI van de periodieke aangifte bedoeld in artikel 53, § 1, eerste lid, 2°, van het Wetboek. Wanneer het eindresultaat van deze toerekening een door de Staat verschuldigd bedrag is, wordt dat bedrag naar de volgende aangiftetijdvakken overgebracht tot passend beloop van het bedrag van de belasting in vak 71 van die aangiften. Het bedrag van de aftrekbare belasting bedoeld in paragraaf 1 dat niet kon worden toegerekend in de eerste elf maandaangiften of de eerste drie kwartaalaangiften van het jaar 2019, wordt integraal vermeld in de twaalfde maandaangifte of de vierde kwartaalaangifte van het jaar 2019.
In afwijking van artikel 81, § 3, derde lid, van het koninklijk besluit nr. 4 van 29 december 1969 met betrekking tot de teruggaven inzake belasting over de toegevoegde waarde, geschiedt geen ordonnancering of verrichting gelijkgesteld met een betaling voor de tijdvakken waarop de eerste elf maandaangiften of de eerste drie kwartaalaangiften van het jaar 2019 betrekking hebben.
```

### vat-royal-decree-3 p-c47642cb974816a28d4d756e (cited by lk-a625e791-c6c6-407b-9579-a9d77fd49399)

```text
§ 4. Dit artikel is enkel van toepassing op de belasting die opeisbaar is geworden vóór 1 januari 2019.
```

### vat-royal-decree-3 p-fb248562aa689b69141f5ab2 (cited by lk-a625e791-c6c6-407b-9579-a9d77fd49399)

```text
§ 5. De Minister van Financiën bepaalt de toepassingsmodaliteiten van de regularisatie en de wijze waarop die wordt verricht.
(*) Dit artikel is enkel van toepassing op de belasting die opeisbaar is geworden vóór 1 januari 2019 (§ 4)
[Top]
```

### vat-royal-decree-3 p-3580d28231d604597bce8926 (context by lk-a625e791-c6c6-407b-9579-a9d77fd49399)

```text
Artikel 21quater
(De tekst van artikel 21quater, werd ingevoegd met ingang van 27.05.2019 (Art. 7, KB 12.05.2019, B.S. 27.05.2019, Ed. 1, pg. 50443)
[historiek]
Wanneer een belastingplichtige die een gebouw of een gedeelte van een gebouw verhuurt met toepassing van artikel 44, § 3, 2°, d), van het Wetboek, dat goed overdraagt met vrijstelling van de belasting of een zakelijk recht vestigt of overdraagt op dat goed met vrijstelling van de belasting ten behoeve van een belastingplichtige, en de bestaande huurovereenkomst verder blijft lopen:
1° wordt er naar aanleiding van de overdracht van dat goed geen herziening toegepast in hoofde van de overdrager ervan;
2° worden eventuele herzieningen met betrekking tot de oorspronkelijk in aftrek gebrachte belasting met betrekking tot dat goed die voortvloeien uit gebruikswijzigingen na de overdracht van het goed of na de overdracht of wederoverdracht van een zakelijk recht op dat goed, uitsluitend verricht in hoofde van de overnemer van dat goed.
[Top]
```

### vat-code-art-53 p-4b6bc511c2674667e1628ab6 (cited by lk-ad6c7175-a808-43e7-b654-1a6c4ad37849)

```text
Artikel 53
(De tekst van art. 53, werd gewijzigd met ingang van 01.01.1990 (Art. 62, W 08.08.1980 en Art. 117, W 22.12.1989))
```

### vat-code-art-53 p-2fb2125737c8db6ba3b6075f (cited by lk-ad6c7175-a808-43e7-b654-1a6c4ad37849)

```text
§ 1. De medecontractant van de leverancier of van de dienstverrichter is met deze tegenover de Staat hoofdelijk gehouden tot voldoening van de belasting wanneer de factuur of het als zodanig geldend stuk, waarvan het uitreiken is voorgeschreven door de artikelen 50 en 52 of door de ter uitvoering ervan gegeven regelen, niet werd uitgereikt, onjuiste vermeldingen bevat ten aanzien van de naam en het adres van de bij de handeling betrokken partijen, de aard of de hoeveelheid van de geleverde goederen of verstrekte diensten, de prijs of het toebehoren ervan, of het bedrag van de op de handeling verschuldigde belasting niet of onjuist vermeldt.
De medecontractant die de identiteit van zijn leverancier of dienstverrichter aantoont en bewijst hem de prijs en de bijbehorende belasting of een deel daarvan te hebben betaald, is evenwel in die mate van de hoofdelijke aansprakelijkheid ontslagen.
De bepalingen van deze paragraaf zijn niet van toepassing wanneer de medecontractant, op grond van artikel 52, laatste lid, persoonlijk gehouden is tot voldoening van de belasting.
```

### vat-code-art-53 p-f472cdf9aad9d7dcca40b304 (cited by lk-ad6c7175-a808-43e7-b654-1a6c4ad37849)

```text
§ 2. Wanneer ten aanzien van goederen en diensten waarvoor de in artikel 59, § 2, bedoelde deskundige schatting kan worden gevorderd bevonden wordt dat de belasting werd voldaan over een onvoldoende maatstaf, is de aanvullende belasting verschuldigd door de persoon tegen wie de schattingsprocedure dient te worden ingesteld.
```

### vat-code-art-53 p-c2ca8ad68f1afd1350e766b5 (cited by lk-ad6c7175-a808-43e7-b654-1a6c4ad37849)

```text
§ 3. De belasting is verschuldigd door de ontvanger van de dienst indien de plaats van de dienst op basis van artikel 21, § 3, 7, geacht wordt zich in België te bevinden en indien de dienstverrichter een in het buitenland gevestigde belastingplichtige is. Deze belastingplichtige is hoofdelijk gehouden tot de betaling van de belasting.
De Koning bepaalt de toepassingsmodaliteiten voor de betaling van deze belasting.
[Top]
```

### vat-code-art-53 p-b37a8ae52a92b6d48ac3a7f7 (cited by lk-ad6c7175-a808-43e7-b654-1a6c4ad37849)

```text
Artikel 53
(De tekst van art. 53, werd vervangen met ingang van 01.01.1993 (Art. 58, W 28.12.1992))
Belastingplichtigen, met uitzondering van degenen die geen enkel recht op aftrek hebben, zijn gehouden :
1° een aangifte in te dienen bij de aanvang, de wijziging of de stopzetting van hun werkzaamheid;
2° een factuur of een als zodanig geldend stuk uit te reiken voor de door hen verrichte leveringen van goederen en voor de door hen verstrekte diensten;
3° iedere maand aangifte te doen van het bedrag der in dit Wetboek bedoelde handelingen die zij hebben verricht of die aan hen werden verstrekt, gedurende de vorige maand in het kader van hun economische activiteit, van het bedrag van de opeisbare belasting, van de te verrichten aftrek en van de te verrichten herzieningen, en van de gegevens die de Koning noodzakelijk acht om te voldoen aan de door de Europese Gemeenschappen uitgevaardigde reglementering inzake statistieken en om de controle op de toepassing van de belasting te verzekeren;
4° de verschuldigd geworden belasting te voldoen binnen de termijn van indiening van de bij 3° voorgeschreven aangifte.
In afwijking van het eerste lid zijn de in artikel 56, § 2, bedoelde belastingplichtigen gehouden tot de in 1° en 2° van dit lid bepaalde verplichtingen.
[Top]
```

### vat-code-art-53 p-bb38ce2692132d9bb30299fa (context by lk-ad6c7175-a808-43e7-b654-1a6c4ad37849)

```text
§ 2. De belastingplichtige die andere leveringen van goederen of diensten verricht dan die welke krachtens artikel 44 zijn vrijgesteld en die hem geen enkel recht op aftrek verlenen, is ertoe gehouden een factuur uit te reiken aan zijn medecontractant of ervoor te zorgen dat in zijn naam en voor zijn rekening, door zijn medecontractant of een derde een factuur wordt uitgereikt :
1° wanneer hij een levering van goederen of een dienst heeft verricht voor een belastingplichtige of een niet-belastingplichtige rechtspersoon;
2° wanneer hij een in artikel 15, §§ 4 en 5, bedoelde levering van goederen heeft verricht voor elke niet-belastingplichtige persoon;
3° wanneer hij een in artikel 39bis, eerste lid, 2°, bedoelde levering van goederen heeft verricht voor elke niet-belastingplichtige persoon;
4° wanneer, vóór de levering van een goed of vóór de voltooiing van een dienst bedoeld in 1° en 2°, de belasting opeisbaar wordt over de gehele of een deel van de prijs van de handeling, bij toepassing van de artikelen 17, § 1, en 22, § 2;
5° wanneer, vóór een in artikel 39bis, eerste lid, 1° tot 3°, bedoelde levering, de prijs geheel of gedeeltelijk wordt ontvangen.
De uitreiking van facturen door de medecontractant wordt toegestaan op voorwaarde dat er een voorafgaandelijk akkoord is tussen beide partijen en dat iedere factuur het voorwerp uitmaakt van een procedure van aanvaarding door de belastingplichtige die de goederen levert of de diensten verstrekt.
Ieder document dat wijzigingen aanbrengt in en specifiek en ondubbelzinnig verwijst naar de oorspronkelijke factuur geldt als factuur en dient te worden uitgereikt door dezelfde persoon als degene die de oorspronkelijke factuur heeft uitgereikt.
De Koning kan aan de belastingplichtigen de verplichting opleggen een factuur uit te reiken voor de in België verrichte leveringen van goederen of dienstverrichtingen, andere dan deze bedoeld in het eerste lid.
[Top]
```

### flemish-lez-annex-gazette-2017-05-09 p-31293cb56a0fcef6f956d237 (context by lk-f4e279fe-342b-4816-aafc-c77bb1d1d32a)

```text
§ 2. Un organisme de formation peut organiser une formation initiale, § 2. Een opleidingsinstelling mag een basisopleiding inrichten voor
pour un ou plusieurs types de phytolicences, lorsque cette formation een of meerdere types fytolicenties, op voorwaarde dat die opleiding
est reconnue selon la procédure décrite aux articles 10 à 12 du présent erkend wordt volgens de procedure beschreven in artikelen 10 tot 12
arrêté. van voorliggend besluit.
L’Institut peut organiser une formation initiale, pour un ou plusieurs Het Instituut mag een basisopleiding inrichten, voor een of meerdere
types de phytolicences, dans le respect des conditions visées au types fytolicenties, mits naleving van de voorwaarden waarvan sprake
paragraphe 1er du présent article. in de eerste paragraaf van dit artikel.
```

### flemish-lez-annex-gazette-2017-05-09 p-a6ab8d4e1896a9e6a5f322a3 (cited by lk-f4e279fe-342b-4816-aafc-c77bb1d1d32a)

```text
Art. 7. Tout organisme de formation dont une formation initiale est Art. 7. Elke opleidingsinstelling met een erkende basisopleiding
reconnue pour un type de phytolicence est habilité à délivrer une voor een bepaald type fytolicentie, is gemachtigd om een attest van
attestation de formation initiale pour le même type de phytolicence. basisopleiding af te leveren voor hetzelfde type fytolicentie.
L’organisme de formation délivre ladite attestation aux participants De opleidingsinstelling levert het attest af aan de deelnemers die
qui ont assisté : aanwezig waren :
1° à l’ensemble des heures de cours, s’il s’agit d’une formation 1° tijdens alle lessen indien het gaat om een basisopleiding
initiale relative à la phytolicence P1 « Assistant usage profes- betreffende fytolicentie P1 ″Assistent professioneel gebruik″ of
sionnel » ou NP « Conseil/Distribution produits non profes- NP ″Voorlichting/Distributie niet-professionele producten″;
sionnels »;
2° à au moins 80 % des heures de cours théoriques et à la totalité 2° tijdens minstens 80% van de theorielessen en tijdens alle
des cours pratiques, s’il s’agit d’une formation initiale relative à praktijklessen, indien het gaat om een basisopleiding betref-
la phytolicence P2 « Usage professionnel » ou P3 fende fytolicentie P2 ″Professioneel gebruik″ of P3
« Conseil/Distribution ». ″Voorlichting/Distributie″.
L’attestation de formation initiale est délivrée dans les 20 jours Het attest van basisopleiding wordt afgeleverd binnen de 20 dagen
ouvrables de la fin de la formation. na voltooiing van de opleiding.
L’attestation de formation initiale a une durée de validité de 3 ans à Het attest van basisopleiding is geldig gedurende 3 jaar vanaf de
compter de sa délivrance et permet à son titulaire de présenter deux datum van afgifte en laat de houder toe om twee maal het basisexamen
fois l’examen de base. af te leggen.
Le ministre compétent pour l’Environnement détermine le format et De minister bevoegd voor Leefmilieu bepaalt de vorm en de
le contenu minimum de cette attestation. minimale inhoud van dit attest.
```

