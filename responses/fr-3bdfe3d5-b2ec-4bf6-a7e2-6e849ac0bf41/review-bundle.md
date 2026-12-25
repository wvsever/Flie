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
  "seconds": 15.0,
  "detail": "run by the remote factory executor at a7fa2c33067a41a11af2931a37f8e1e34ffb01d6"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.0,
  "detail": "run by the remote factory executor at a7fa2c33067a41a11af2931a37f8e1e34ffb01d6"
 }
]
```

## lk-6a3d7de6-f644-4952-a6f4-b80029b43e8e

- inputSha256: `a33fc18685be5c58dadded66ae1789706c8053363af9e5d8c42bd13358c8c396`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-cea9718b9d51d70189c5fb6a (context), flemish-energy-decree-2010/p-c4b8ac99435bf3180f9c0d1a (cited), flemish-energy-decree-2010/p-00c8c9861e5cd9fa2d488979 (context), flemish-energy-decree-2010/p-59158106302db4e3645b9a91 (context), flemish-energy-decree-2010/p-c381791c9aef7f416c1ded18 (cited), flemish-energy-decree-2010/p-c823be2aa94c14e14611c5a3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6a3d7de6-f644-4952-a6f4-b80029b43e8e","kind":"obligation","title":"Historical Flemish battery premium (Energiebesluit art. 7.14.1, § 5, second paragraph): the owner, the lessee and the leasing company of a battery installation that received the premium inform VEKA when the ownership or the lease ends as referred to in the first paragraph","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-c4b8ac99435bf3180f9c0d1a","versionId":"1465047","versionStart":"2023-02-06","quote":"De eigenaar, de lessee en de leasemaatschappij in kwestie van de stationaire installatie voor elektrochemische opslag van elektriciteit brengen het VEKA op de hoogte als de eigendom of de leasing wordt beëindigd als vermeld in het eerste lid."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-c4b8ac99435bf3180f9c0d1a","versionId":"1465047","versionStart":"2023-02-06","quote":"§ 5. De persoon vermeld in paragraaf 1, tweede lid, 1° of 2°, stort de premie terug als de stationaire installatie voor elektrochemische opslag van elektriciteit binnen tien jaar na de aanmelding wordt vervreemd, behalve in geval van eigendomsoverdracht van het onroerend goed, of als de leasing binnen tien jaar na de start van de leasing wordt beëindigd. De premie moet eveneens worden teruggestort als niet voldaan is aan de voorwaarden, vermeld in paragraaf 3, eerste lid."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-c381791c9aef7f416c1ded18","versionId":"1465047","versionStart":"2023-02-06","quote":"De premie wordt toegekend tot en met 31 maart 2023."}],"actor":{"text":"The owner, the lessee and the leasing company concerned of the stationary installation for electrochemical storage of electricity","evidenceIds":["e1"]},"action":{"text":"Inform VEKA","evidenceIds":["e1"]},"conditions":[{"text":"A premium was granted for the installation under art. 7.14.1 (premiums were granted until and including 31 March 2023), and the ownership or the lease ends as referred to in § 5, first paragraph: disposal within ten years after registration, or end of the lease within ten years after its start.","evidenceIds":["e1","e2","e3"]}],"limitations":["Archived article 7.14.1., publisher version 1465047; start metadata 2023-02-06T00:00:00, end metadata unknown, no future version in the archive. Earlier versions of the article (the premium ran from 2021) were not read; premiums granted under an earlier version may be governed by the text in force when they were granted.","Historical scheme: premiums were granted until and including 31 March 2023, so the duty concerns only premiums granted up to then; the ten-year periods can run until about 2033.","Art. 7.14.1, § 6 grants the same premium to investors in buildings in the Flemish Region connected to private distribution networks, with the substantive premium conditions applying correspondingly (p-00c8c9861e5cd9fa2d488979). Whether § 5 binds those investors is not stated expressly and is left unknown.","No deadline or form for the notification is stated. Whether the exception for transfer of ownership of the real property in the first paragraph also removes this notification duty is not stated expressly and is left unknown. The repayment duty of the premium recipient is in lk-a0a594df-6652-4414-b536-60632d790f15.","LR5 improvement 2026-12-16: split from the compound record lk-3d4a9b70-b5f7-4a82-9d10-ce6f183b52a7, which two blind Opus initial reviews (run-lr5-opus-w22-ae41-a and -b, package lp-ae41e0ca4d9bca07ea85c058) and the GPT-6.2 review chatgpt-p1012-20261214-1952 found joined two duties with different actors; this record states the notification duty of the owner, lessee and leasing company. Quotations re-checked against version 1465047.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-3d4a9b70-b5f7-4a82-9d10-ce6f183b52a7","evidenceIds":["e1"],"note":"Atomic successor: notification of VEKA by the owner, lessee and leasing company, art. 7.14.1, § 5, second paragraph."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-02-06","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 7.14.1 of the Energiebesluit, the latest version start among the quoted texts. The premium scheme is older and ran until 31 March 2023; premiums granted under an earlier version may follow that version. An earlier version may have applied before this date. The date is the one the Codex shows; the amending act was not checked."},"applicationUntil":{"status":"UNKNOWN","note":"The archived article shows no end date. Premiums were granted only until 31 March 2023, so the duty ends in practice when the ten-year periods of the last premiums have run out; the text names no last day."},"verifiedOn":"2026-12-24"}}
```

## lk-730db064-3e17-4469-ba9f-21ea6cff0e97

- inputSha256: `c69efd71f3544a692757ef586ec0eea03e72c6d103ba84196658205da4b39e43`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-a5c192b00f7a0722c7352a90 (context), flemish-energy-decree-2010/p-9b3a15a4c0eb356821fd8325 (cited), flemish-energy-decree-2010/p-b84e4f5c4fbadaae6da50210 (context), flemish-energy-decree-2010/p-5249359ffcef154e143c9480 (context), flemish-energy-decree-2010/p-be174fea3a41d39f414581e0 (cited), flemish-energy-decree-2010/p-8a180f9bb0d2590403c6fe85 (context), flemish-energy-decree-2010/p-722b347ab2bea0755faa7ce6 (cited), flemish-energy-decree-2010/p-f66248d80e4ba9221b6ed8b2 (context), flemish-energy-decree-2010/p-b2c7b3ba44feb0ea47af2905 (context), flemish-energy-decree-2010/p-5024d1978117cef6496a2636 (cited), flemish-energy-decree-2010/p-2c34c1107deda2d4019298fd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-730db064-3e17-4469-ba9f-21ea6cff0e97","kind":"deadline","title":"Flemish Energy Order (Energiebesluit) of 19 November 2010, art. 7.4.3, § 4, first paragraph, 1° (version from 20 July 2026): a heat project with a decision in principle on support must, within one year after that decision, be able to show proof of the start of the environmental impact report procedure or an environmental permit application, or it loses its support","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-9b3a15a4c0eb356821fd8325","versionId":"1545984","versionStart":"2026-07-20","quote":"§ 4. Projecten die na het toekennen van de principebeslissing, vermeld in paragraaf 3, negende lid, niet aan al de volgende voorwaarden voldoen, verliezen hun recht op de maximaal toe te kennen steun:"},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-be174fea3a41d39f414581e0","versionId":"1545984","versionStart":"2026-07-20","quote":"Het VEKA betekent aan de aanvrager zijn principebeslissing over de al dan niet toekenning van de steun."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-9b3a15a4c0eb356821fd8325","versionId":"1545984","versionStart":"2026-07-20","quote":"Een beroep bij een administratief rechtscollege schorst de termijnen, vermeld in het eerste lid."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-9b3a15a4c0eb356821fd8325","versionId":"1545984","versionStart":"2026-07-20","quote":"Als de voorwaarden, vermeld in deze paragraaf, niet vervuld zijn, wordt al de toegekende steun teruggevorderd. In het voormelde geval kan een nieuwe principeaanvraag als vermeld in paragraaf 1 ingediend worden."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-722b347ab2bea0755faa7ce6","versionId":"1545985","versionStart":"2026-07-20","quote":"In al de volgende gevallen wordt de bankwaarborg uitgewonnen:"},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-722b347ab2bea0755faa7ce6","versionId":"1545985","versionStart":"2026-07-20","quote":"1° het project voldoet niet aan de voorwaarden, vermeld in artikel 7.4.3, § 4, eerste lid, van dit besluit;"},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-5024d1978117cef6496a2636","versionId":"1546012","versionStart":"2026-07-20","quote":"§ 1. Voor projecten met betrekking tot de ondersteuning van nuttige groene warmte waarvoor op 20 maart 2020 de termijnen, vermeld in artikel 7.4.3, § 4, nog niet verstreken zijn en waarvan de ingebruikname conform artikel 7.4.3, § 4, eerste lid, 3° in het jaar 2020 of 2021 moet plaatsvinden, worden die termijnen geschorst voor de periode van 20 maart 2020 tot en met 17 juli 2020. De minister kan die schorsing echter driemaal met een maand verlengen."},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-9b3a15a4c0eb356821fd8325","versionId":"1545984","versionStart":"2026-07-20","quote":"Projecten die later dan de termijn uit 3° in gebruik worden genomen of die niet voldoen aan de voorwaarden in 1° en 2° verliezen hun recht op steun volledig. In afwijking daarvan geldt voor steunaanvragen die vanaf 1 september 2022 worden ingediend, dat als het project later dan de termijn in 3° in gebruik genomen is, het steunbedrag dat is opgenomen in de principebeslissing vermeld in paragraaf 3, negende lid, met 1% per maand wordt verminderd. Bij steunaanvragen die vanaf 1 september 2022 worden ingediend verliezen projecten die later dan drie jaar na de termijn uit 3° in gebruik worden genomen of die niet voldoen aan de voorwaarden in 1° en 2° hun recht op steun volledig."},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-9b3a15a4c0eb356821fd8325","versionId":"1545984","versionStart":"2026-07-20","quote":"1° uiterlijk binnen een jaar na de datum van de voormelde principebeslissing een bewijs van de start van de procedure tot het verkrijgen van een milieueffectrapport, vermeld in titel IV van het DABM, of een aanvraag tot het verkrijgen van een omgevingsvergunning kunnen voorleggen;"},{"id":"e10","sourceId":"flemish-energy-decree-2010","passageId":"p-9b3a15a4c0eb356821fd8325","versionId":"1545984","versionStart":"2026-07-20","quote":"Het VEKA kan de termijn, vermeld in het eerste lid, 1°, op gemotiveerd verzoek verlengen."}],"actor":{"text":"The beneficiary of a decision in principle on support for a useful-green-heat, residual-heat or efficient district heating or cooling project. The dates drive the construction schedule, but the contractor is not the addressee.","evidenceIds":["e1","e2"]},"action":{"text":"Can show proof that the procedure for an environmental impact report (title IV of the DABM) has started, or an application for an environmental permit.","evidenceIds":["e1","e9"]},"conditions":[{"text":"VEKA has granted a decision in principle on the support (art. 7.4.3, § 3, ninth paragraph).","evidenceIds":["e1","e2"]},{"text":"Failure to meet this condition loses the right to support completely, also for applications filed from 1 September 2022.","evidenceIds":["e1","e8"]},{"text":"If the conditions are not met, all support granted is recovered; a new application in principle may be filed. The bank guarantee is also forfeited (art. 7.4.4, § 6).","evidenceIds":["e4","e5","e6"]}],"exceptions":[{"text":"VEKA may extend this period on a reasoned request.","evidenceIds":["e10"]},{"text":"An appeal before an administrative court suspends the periods of the first paragraph.","evidenceIds":["e3"]},{"text":"Projects whose periods had not expired on 20 March 2020 and that had to be commissioned in 2020 or 2021: the periods were suspended from 20 March 2020 to 17 July 2020; the minister could extend that three times by one month (art. 12.3.19, § 1).","evidenceIds":["e7"]}],"timing":[{"text":"At the latest within one year after the date of the decision in principle.","evidenceIds":["e9"]}],"quantities":[{"text":"One year.","evidenceIds":["e9"]}],"limitations":["Read on the archived consolidated text of the Flemish Codex; not compared with the Belgian Official Gazette. Version start dates are the publisher's dates for the article version, not verified commencement dates of each sentence. Earlier wordings are not archived.","Arts. 7.4.1 to 7.4.4 are archived in their versions from 20 July 2026, amended by arts. 22 to 25 of the Government decree of 29 May 2026. The only transition rule found there for this chapter is art. 67, on the inspection report of art. 7.4.4, § 1. The transition rules of earlier amendments (such as the decree of 2 July 2021 that replaced these articles) are not archived, so the rules for older applications are unknown.","Support is allocated by ministerial call (art. 7.4.1, § 2). No call decision or ministerial rule on eligible technologies or costs is archived; whether a call is open is unknown.","The milestones are separate records: lk-730db064-3e17-4469-ba9f-21ea6cff0e97 (EIA or permit application), lk-b8d47bbd-acbc-4389-a038-b12437b74afd (permits held) and lk-86118026-be00-4f5c-b5fe-2d62fa3e0124 (commissioning). The parallel biomethane rule is lk-e4a95c32-2f9e-4b31-9c70-4ea6b823fd15.","The text does not say how a project that needs neither an environmental impact report nor a permit is treated.","The General Block Exemption Regulation (EU) No 651/2014, which art. 7.4.1, § 1 makes a condition, was not read.","Research record only: no executable rule, eligibility decision or government submission."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-20","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"],"note":"Start of the archived Codex Vlaanderen version of Arts. 7.4.3, 7.4.4 and 12.3.19 of the Energiebesluit, the latest version start among the quoted texts. The transitional rules for older support applications are not archived. The definition of energy-efficient district heating (art. 1.1.1, § 2, 32°/1), a term this record uses without quoting its content, gets another wording on 7 January 2027. An earlier version may have applied before this date. The date is the one the Codex shows; the amending act was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-73c9c4ea-8fe3-4f3c-a440-fe5dc3d4e5f6

- inputSha256: `f3726e03bd8d205c97a50491fc2ee8cd69a327caa404f34d94aae517bf81a17a`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-c3d2eca10b64c0d821bc1560 (context), flemish-energy-decree-2010/p-73c9c4ea8fe3bf3ca440fe5d (cited), flemish-energy-decree-2010/p-e7e4da46093cc1883d3b01d1 (context), flemish-energy-decree-2010/p-c3c4d3cf7f8877ba29ba2831 (context), flemish-energy-decree-2010/p-e771738d0b44dd7e21f5c1ff (cited), flemish-energy-decree-2010/p-6f88fd5d654ada81ddcce2a7 (context), flemish-energy-decree-2009/p-df7bd9f546d80b2727483208 (context), flemish-energy-decree-2009/p-cea414bdd86ab9f6363d5af7 (cited), flemish-energy-decree-2009/p-7e65f209c2a3d0345de9a3cd (context), flemish-energy-decree-2009/p-7d1964f3f18952dc3ff0159f (context), flemish-energy-decree-2009/p-b0d8a27097b5c488699aacb5 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-73c9c4ea-8fe3-4f3c-a440-fe5dc3d4e5f6","kind":"obligation","title":"Energiebesluit art. 3/1.2.1 § 1 (from 7 November 2020): heat, cooling and hot-water consumption meters installed under Energiedecreet art. 4/1.2.2 §§ 1 and 3 must meet the Royal Decree of 15 April 2016 on measuring instruments, be of the integral type and meet accuracy class 2; a water meter may measure individual hot-water use under stated conditions; meters already placed by 31 December 2016 need be replaced only when they no longer meet their accuracy class (art. 3/1.2.2)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-73c9c4ea8fe3bf3ca440fe5d","versionId":"1407441","versionStart":"2020-11-07","quote":"§ 1. De verbruiksmeters voor het warmte-, koelings- of warmwaterverbruik die geplaatst worden ter uitvoering van artikel 4/1.2.2, §1 en § 3, van het Energiedecreet van 8 mei 2009, moeten voldoen aan de eisen, vermeld in het koninklijk besluit van 15 april 2016 betreffende meetinstrumenten."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-73c9c4ea8fe3bf3ca440fe5d","versionId":"1407441","versionStart":"2020-11-07","quote":"De verbruiksmeters zijn meters van het integrale type: ze zijn uitgerust met een elektronische rekeneenheid die de numerieke integratie uitvoert van het gemeten waterdebiet en het verschil in watertemperatuur tussen de vertrek- en retourleiding."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-73c9c4ea8fe3bf3ca440fe5d","versionId":"1407441","versionStart":"2020-11-07","quote":"De maximaal toelaatbare fout van de verbruiksmeter moet voldoen aan nauwkeurigheidsklasse 2 voor thermische energiemeters, bepaald conform de regels, vermeld in het koninklijk besluit van 15 april 2016 betreffende meetinstrumenten."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-73c9c4ea8fe3bf3ca440fe5d","versionId":"1407441","versionStart":"2020-11-07","quote":"Bij warmwatervoorziening vanuit een warmtenet of een centrale bron die verschillende gebouwen of verschillende verbruikers binnen één gebouw bedient, kan het individueel warmwaterverbruik, in afwijking van het eerste, tweede en derde lid, gemeten worden met een watermeter op voorwaarde dat het totaal van het verbruik voor warm water van de eenheden waar een watermeter wordt gebruikt centraal gemeten wordt met een verbruiksmeter voor het warm waterverbruik van het integrale type, die voldoet aan de vereisten gesteld in het eerste, tweede en derde lid. De watermeter moet voldoen aan de vereiste nauwkeurigheidsklasse, vermeld in het koninklijk besluit van 15 april 2016 betreffende meetinstrumenten."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-e771738d0b44dd7e21f5c1ff","versionId":"1305086","versionStart":"2017-02-02","quote":"In afwijking van artikel 3/1.2.1, § 1, van dit besluit wordt in bestaande gebouwen waar uiterlijk op 31 december 2016 al individuele meters voor het warmte-, koelings- of warmwaterverbruik zijn geplaatst die, bij de plaatsing, voldeden aan de op dat moment geldende vereisten van het koninklijk besluit van 13 juni 2006 betreffende meetinstrumenten of het koninklijk besluit van 15 april 2016 betreffende meetinstrumenten, alleen overgegaan tot vervanging als de verbruiksmeters niet meer voldoen aan de vereiste nauwkeurigheidsklasse"},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-e771738d0b44dd7e21f5c1ff","versionId":"1305086","versionStart":"2017-02-02","quote":"In dat geval is artikel 3/1.2.1, § 1, van overeenkomstige toepassing op de vervanging van de verbruiksmeters."},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-cea414bdd86ab9f6363d5af7","versionId":"1409314","versionStart":"2020-12-05","quote":"De warmte- of koudenetbeheerder of de beheerder van een centrale bron die verschillende gebouwen of verschillende verbruikers binnen één gebouw bedient, zorgt ervoor dat in appartementsgebouwen en multifunctionele gebouwen met een centrale verwarmings- of koelingsbron of met levering vanuit zijn warmte- of koudenet of zijn centrale bron individuele verbruiksmeters geïnstalleerd worden om het warmte- of koelingsverbruik of het warmwaterverbruik voor iedere eenheid te meten."},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-b0d8a27097b5c488699aacb5","versionId":"1409314","versionStart":"2020-12-05","quote":"Als de verwarming, de koeling of de warmwatervoorziening van een gebouw geleverd wordt door een warmte- of koudenet of door een centrale bron die verschillende gebouwen bedient, wordt een warmtemeter of een warmwatermeter geïnstalleerd bij de warmtewisselaar of het leveringspunt."}],"actor":{"text":"Art. 3/1.2.1 § 1 sets requirements for the meters and names no person. For the individual meters of Energiedecreet art. 4/1.2.2 § 3, the heat or cold network operator or the central-source manager must ensure they are installed; for the meter at the heat exchanger or delivery point of art. 4/1.2.2 § 1, the Decree names no actor (\"wordt ... geïnstalleerd\").","evidenceIds":["e1","e7","e8"]},"action":{"text":"Meters installed under Energiedecreet art. 4/1.2.2 §§ 1 and 3 must meet the requirements of the Royal Decree of 15 April 2016 on measuring instruments, be of the integral type (with an electronic calculator integrating the measured water flow and the difference between flow and return temperature) and have a maximum permissible error meeting accuracy class 2 for thermal energy meters.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"For hot water supplied from a heat network or a central source serving several buildings or several consumers in one building, individual hot-water consumption may, in derogation from the first three paragraphs, be measured with a water meter, provided the total hot-water consumption of the units using a water meter is measured centrally by an integral-type hot-water consumption meter meeting those paragraphs; the water meter must meet the accuracy class required by the Royal Decree of 15 April 2016.","evidenceIds":["e4"]},{"text":"In derogation from § 1, in existing buildings where individual heat, cooling or hot-water meters were already placed by 31 December 2016 and met, when placed, the then applicable requirements of the Royal Decree of 13 June 2006 or of 15 April 2016 on measuring instruments, the meters are replaced only when they no longer meet the required accuracy class under the decree concerned; § 1 then applies by analogy to the replacement (art. 3/1.2.2, version from 2 February 2017).","evidenceIds":["e5","e6"]}],"quantities":[{"text":"Thermal energy meters accuracy class 2.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Archived article 3/1.2.1., publisher version 1407441; start metadata 2020-11-07T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","The Royal Decrees of 15 April 2016 and 13 June 2006 on measuring instruments are not archived; their requirements and the content of the accuracy classes stay unknown. No later or future version of arts. 3/1.2.1 or 3/1.2.2 is archived, and the Government decree of 29 May 2026 does not amend them. Energiedecreet art. 4/1.2.2 is quoted from version 1409314 (from 5 December 2020).","Separate rules not stated by this record: every new consumption meter must be readable on site and remotely, and existing meters and heat cost allocators must be made remotely readable or replaced by 1 January 2027 (art. 3/1.2.1 § 1/1; no separate record for it was found); continuous operation, maintenance and verification at least every ten years (§ 2, lk-9f4b032e-e63a-4b79-bc31-5a8d62fe41c9); further ministerial rules (§ 3, not archived).","LR5 improvement 2026-12-17: after blind reviews run-lr5-opus-w23-19cd-a and -b, added the art. 3/1.2.2 transitional exception for meters placed by 31 December 2016, stated who must have the meters installed under Energiedecreet art. 4/1.2.2 §§ 1 and 3, and recorded the unarchived Royal Decrees and the separate § 1/1 remote-reading rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-12-05","evidenceIds":["e7","e8"],"note":"Start of the archived Codex Vlaanderen version of Art. 4/1.2.2 of the Energy Decree, the latest version start among the quoted texts. Art. 3/1.2.1 of the Energiebesluit, which holds the meter requirements, starts on 7 November 2020; the later date is that of art. 4/1.2.2 of the Energy Decree, to which it refers. An earlier version may have applied before this date. The date is the one the Codex shows; the amending act was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-744ef2be-cb57-4b79-85b0-dc53ee26afa6

- inputSha256: `2dd6acfd12c673b51fe26ce7c73f7c700876afcad83a030f869d509204041c9b`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-c319013667099c50f903faae (context), flemish-energy-decree-2010/p-ee67e4354e0f76be758f07e9 (cited), flemish-energy-decree-2010/p-8e1208628f62511d7680e9f2 (cited), flemish-energy-decree-2010/p-51493c367852848383c309ef (context), flemish-energy-decree-2010/p-e9ac08f82cb05878057ae6ff (cited), flemish-energy-decree-2010/p-856626224e610fcbbbd47ee6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-744ef2be-cb57-4b79-85b0-dc53ee26afa6","kind":"deadline","title":"Heat and cooling suppliers and network operators: statement of the costs actually incurred for their public-service obligations to VEKA by 1 March of the following year (Energiebesluit art. 5/1.7.1 § 4, first sentence; compensation from 2019, Energy Fund financing stopped on 1 January 2021; whether the statement is still due after 1 March 2021 is not settled)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"sourceId":"flemish-energy-decree-2010","passageId":"p-ee67e4354e0f76be758f07e9","versionId":"1414364","versionStart":"2021-01-01","id":"e1","quote":"§ 4. Elke warmte- of koudeleverancier en elke warmte- of koudenetbeheerder bezorgt tegen uiterlijk 1 maart van het daaropvolgende jaar aan het VEKA een overzicht van de in het voorgaande jaar daadwerkelijk gemaakte kosten voor de uitvoering van de openbaredienstverplichtingen, ingesteld door of krachtens de artikelen 4/1.1.4, 4/1.1.5, 4/1.1.6, eerste lid, 2° en 3°, en 6.2.2, van het Energiedecreet van 8 mei 2009."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-e9ac08f82cb05878057ae6ff","versionId":"1414364","versionStart":"2021-01-01","quote":"wordt vanaf kalenderjaar 2019 een vergoeding toegekend aan de warmte- of koudeleveranciers en voor warmte- of koudenetbeheerders."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-8e1208628f62511d7680e9f2","versionId":"1414364","versionStart":"2021-01-01","quote":"De financiering van de openbare dienstverplichtingen, ingesteld door of krachtens de artikelen 4/1.1.4, 4/1.1.5, 4/1.1.6, eerste lid, 2° en 3°, en 6.2.2, van het Energiedecreet van 8 mei 2009 wordt op 1 januari 2021 via het energiefonds stopgezet."}],"actor":{"text":"Each heat or cooling supplier and each heat or cooling network operator (warmte- of koudeleverancier, warmte- of koudenetbeheerder)","evidenceIds":["e1"]},"action":{"text":"Sends VEKA, by 1 March of the following year, a statement of the costs actually incurred in the preceding year for carrying out the public-service obligations imposed by or under Energy Decree arts. 4/1.1.4, 4/1.1.5, 4/1.1.6, first paragraph, 2° and 3°, and 6.2.2","evidenceIds":["e1"]},"conditions":[{"text":"Scope (§ 2): for carrying out those public-service obligations a compensation is granted from calendar year 2019 to heat or cooling suppliers and heat or cooling network operators. § 4 asks the statement of each supplier and each operator and does not itself say that it is due only where such compensation was received.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Statement by 1 March of the year after the cost year. The compensation is granted from calendar year 2019 (§ 2) and its financing via the Energy Fund stopped on 1 January 2021 (§ 5). If the statement serves only to settle that compensation, the last one fell due by 1 March 2021; the text does not say this, and § 4 has no end date.","evidenceIds":["e1","e2","e3"]}],"limitations":["Archived article 5/1.7.1., publisher version 1414364; start metadata 2021-01-01T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Split in LR5 from lk-c2e6d9a1-c4a0-4b9d-a1e6-17f28c5bd693; passages: p-ee67e4354e0f76be758f07e9, p-e9ac08f82cb05878057ae6ff, p-8e1208628f62511d7680e9f2.","The § 4 wording remains in the archived text without an end date. UNKNOWN: whether the statement is still due for cost years after 2020. Read with the second sentence of § 4 it serves to settle the compensation of § 2, whose Energy Fund financing stopped on 1 January 2021 (§ 5), but the text neither ends the duty nor limits it to those who received compensation. Whether compensation was actually paid for 2019 or 2020, any ministerial rules under § 3 and any later financing are not archived. No archived future version of art. 5/1.7.1 was found.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","The repayment of any excess compensation to the Energy Fund by 1 May (§ 4, second sentence) is a separate duty, stated in record lk-8c478bf9-9bc3-43ea-b4e3-752bd0f339a9.","Split on 17 December 2026 from the compound record lk-c2e6d9a1-c4a0-4b9d-a1e6-17f28c5bd693, which joined the 1 March cost statement and the 1 May repayment; this record states the cost statement to VEKA. The original keeps its text and history."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c2e6d9a1-c4a0-4b9d-a1e6-17f28c5bd693","evidenceIds":["e1"],"note":"Atomic successor: art. 5/1.7.1 § 4, first sentence (cost statement to VEKA by 1 March)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-01-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of art. 5/1.7.1. An earlier version may have applied before this date; the compensation it settles runs from calendar year 2019."},"applicationUntil":{"status":"UNKNOWN","note":"The article has no end date. The Energy Fund financing stopped on 1 January 2021 (§ 5), which suggests that the last statement fell due by 1 March 2021, but § 4 does not say that the duty ends."},"verifiedOn":"2026-12-24"}}
```

## lk-7bfcc303-f178-4180-a70f-15952a771642

- inputSha256: `462ffde666c81a79c464a4fb115648a1024391bb51d45d03951d5e74df52fef8`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-1dec4f426eea355038b59452 (context), flemish-single-desk-premiums-decree-2022-02-04/p-dda06e328736e0f20ec97cec (cited), flemish-single-desk-premiums-decree-2022-02-04/p-3db2f3bea7950706818ca601 (context), flemish-energy-decree-2010/p-0b75e7832d44e4e17136701f (context), flemish-energy-decree-2010/p-c8c22825c5901228700013bb (cited), flemish-energy-decree-2010/p-bb395840a5aba82816657dca (context), flemish-single-desk-premiums-decree-2022-02-04/p-5dee4fb58c51edc71683b352 (context), flemish-single-desk-premiums-decree-2022-02-04/p-e8e046a2d64c8cee7989f67d (cited), flemish-single-desk-premiums-decree-2022-02-04/p-fc021088388a47010cf84a45 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7bfcc303-f178-4180-a70f-15952a771642","kind":"amendment","title":"Flemish single-desk premiums decree of 4 February 2022, art. 15 (in force from 1 July 2022): inserted in Energiebesluit art. 6.4.1/1/5 the rule that the premium for a control device can only be paid for invoices dated in the 24 months before the application date; the article (version from 10 September 2022) keeps the rule, for a premium limited to investments executed and invoiced from 1 January 2021 to 31 December 2024","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-4819b631-7f3c-4896-8dbc-69b6f477665c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-dda06e328736e0f20ec97cec","quote":"Art. 15. In artikel 6.4.1/1/5 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 9 juli 2021, wordt tussen het derde en het vierde lid een lid ingevoegd, dat luidt als volgt:\n\"De premie, vermeld in het eerste lid, kan alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum.\"."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-c8c22825c5901228700013bb","versionId":"1454224","versionStart":"2022-09-10","quote":"De premie, vermeld in het eerste lid, kan alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-c8c22825c5901228700013bb","versionId":"1454224","versionStart":"2022-09-10","quote":"De elektriciteitsdistributienetbeheerder geeft voor investeringen die zijn uitgevoerd en gefactureerd vanaf 1 januari 2021 tot en met 31 december 2024"},{"id":"e8","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e8e046a2d64c8cee7989f67d","quote":"2° dit besluit, met uitzondering van de artikelen 11 en 21, die in werking treden op een datum die de minister, bevoegd voor de Energie, vaststelt en de artikelen 37, 38, 39, 40, 41 en 42 en 49 die in werking treden op een datum die de minister, bevoegd voor het woonbeleid, vaststelt."}],"actor":{"text":"Investors applying for the Energiebesluit art. 6.4.1/1/5 control-device premium.","evidenceIds":["e1","e3"]},"action":{"text":"Art. 15 inserted the 24-month invoice window; the current article still provides that the premium can only be paid for invoices dated in the 24 months before the application date.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The premium covers only investments executed and invoiced from 1 January 2021 to 31 December 2024.","evidenceIds":["e3"]},{"text":"Art. 15 entered into force on 1 July 2022 (art. 50, 2°).","evidenceIds":["e8"]}],"timing":[{"text":"Invoices dated within the 24 months before the application date.","evidenceIds":["e2"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 establishing a single desk for certain housing and energy premiums (flemish-single-desk-premiums-decree-2022-02-04, Justel consolidated text, LEGISLATION; SHA-256 45e5fcbe…); the passages carry no version dates. Under its art. 50, 2° the decree entered into force on 1 July 2022 except arts. 11, 21, 37 to 42 and 49, which do not include this article. The current Energiebesluit text was read in flemish-energy-decree-2010 (Codex Vlaanderen) and the Codex text valid on 7 January 2027.","The premium itself, its amount and the last application date that follows from the window are stated in lk-c8c22825-c590-4228-a000-13bbc3d4e5f6.","LR5 improvement 2026-12-24: split from the compound record lk-ebb0a008-8d96-4223-866c-79e67f86cb91 after the blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b6a0d47c28327a18351ee108) found four independently amendable rules, two no longer in force, stated as current in one record; this record states the art. 6.4.1/1/5 invoice window inserted by art. 15. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ebb0a008-8d96-4223-866c-79e67f86cb91","evidenceIds":["e1"],"note":"Atomic successor: art. 15 (Energiebesluit art. 6.4.1/1/5)"},{"type":"AMENDS","target":"lk-c8c22825-c590-4228-a000-13bbc3d4e5f6","evidenceIds":["e1","e2"],"note":"Inserted the 24-month invoice window that the target states as part of art. 6.4.1/1/5."}]}
```

## lk-8048817a-c9b4-48ef-9994-c50111bec685

- inputSha256: `c137efdb01235c476e74834c02feabcb8bd5ef18a0ce05e9787e862e4b8ce8b9`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-062ea6898ae290ef6a331717 (context), flemish-energy-decree-2010/p-ca73309b2420e30882c78401 (cited), flemish-energy-decree-2010/p-548792c22869b91fb5037903 (context), flemish-energy-climate-amending-decree-2026-05-29/p-46045bb50572ae134e67d5df (context), flemish-energy-climate-amending-decree-2026-05-29/p-af3bdf0dcf39ffa497ece9d5 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-737d3511083b71c08399e922 (context), flemish-energy-climate-amending-decree-2026-05-29/p-d4008760a7613849a8f92e98 (context), flemish-energy-climate-amending-decree-2026-05-29/p-1ba85ef08a11d2f6708239f4 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-b4c1b17f3920475d6ff06b0f (context), flemish-energy-decree-2010/p-6c7b806b5c9da7a25684c2b7 (context), flemish-energy-decree-2010/p-d7f10e3f5ed7f7517edec9e2 (cited), flemish-energy-decree-2010/p-6dcf9f3166849e51f554d76b (context), flemish-energy-decree-2010/p-215ae05d9965497802c88c0a (context), flemish-energy-decree-2010/p-893a202e173824c08b9cbd68 (cited), flemish-energy-decree-2010/p-648b5d0470274538d4c83dad (context), flemish-energy-decree-2010/p-4577b1a19432b7e0c57f1fbb (context), flemish-energy-decree-2010/p-2a6a4f4d9a382749bbaf7847 (cited), flemish-energy-decree-2010/p-88d80fe10190fb0e8ebef65d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8048817a-c9b4-48ef-9994-c50111bec685","kind":"prohibition","title":"Flemish Energiebesluit: Five-year repeat energy premium restriction (version from 1 January 2027)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-ca73309b2420e30882c78401","versionId":"1545978","versionStart":"2027-01-01","quote":"Gedurende een periode van vijf jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1 en 6.4.1/5, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw."},{"id":"e2","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-af3bdf0dcf39ffa497ece9d5","quote":"Artikelen 17, 18 en 26 treden in werking op 1 januari 2027."},{"id":"e3","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-1ba85ef08a11d2f6708239f4","quote":"Art. 66. Artikel 6.4.1/5/2 en artikel 6.4.1/6 van het Energiebesluit van 19 november 2010, zoals van kracht op 31 december 2026, blijven van toepassing op de aanvragen op grond van artikel 6.4.1/5/2, § 1, § 2 en § 4 die zijn aangevraagd vóór 1 januari 2027."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-d7f10e3f5ed7f7517edec9e2","versionId":"1536097","versionStart":"2026-01-01","quote":"De premies, vermeld in dit artikel, kunnen uiterlijk tot 28 februari 2026 worden aangevraagd."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 8 euro/m2 begrensd op 100 m2"},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-2a6a4f4d9a382749bbaf7847","versionId":"1536095","versionStart":"2026-01-01","quote":"1° bij premieaanvragen die vanaf 1 maart 2026 zijn ingediend voor investeringen in de gemeenschappelijke delen in woongebouwen zijn de premies, vermeld in artikel 6.4.1/1, §2, die tot en met 28 februari 2026 kunnen worden ingediend, van toepassing."}],"actor":{"text":"Same investor","evidenceIds":["e1"]},"action":{"text":"Cannot request another premium for the same building and same awarded work category under the listed provisions within five years from the granted application's date","evidenceIds":["e1"]},"exceptions":[{"text":"For applications under art. 6.4.1/5/2, §§ 1, 2 and 4 made before 1 January 2027, arts. 6.4.1/5/2 and 6.4.1/6 as in force on 31 December 2026 keep applying (art. 66 of the decree of 29 May 2026).","evidenceIds":["e3"]}],"timing":[{"text":"This version applies from 1 January 2027 (art. 69 of the decree of 29 May 2026, which brings its arts. 17, 18 and 26 into force on that date).","evidenceIds":["e2"]},{"text":"The premiums of art. 6.4.1/5 (non-residential buildings) can be applied for until 28 February 2026 at the latest (version from 1 January 2026, not amended by the decree of 29 May 2026); no new application under that article is possible since then, so for those premiums the five-year bar only concerns applications granted on requests filed by that date.","evidenceIds":["e4"]},{"text":"Art. 6.4.1/1 (version from 1 January 2026, not amended by the decree of 29 May 2026) sets premium amounts only for applications filed before 1 July 2025 and from 1 July 2025 up to and including 28 February 2026; it contains no amount for later individual applications.","evidenceIds":["e5"]},{"text":"Not closed for every case: art. 6.4.1/2, § 2, third paragraph, 1° (version from 1 January 2026, not amended by the decree of 29 May 2026) applies the art. 6.4.1/1, § 2 premiums to applications filed from 1 March 2026 by an association of co-owners for investments in the common parts of residential buildings (capped at 40% of eligible costs, without an m2 cap); the archived text gives no end date for this. Whether such an application counts as a premium 'vermeld in artikel 6.4.1/1' for the five-year bar is not settled by the text and stays unknown.","evidenceIds":["e6","e1"]}],"limitations":["Successor of lk-9f291f8a-47cb-4bc3-a76d-97cd81f81684 for publisher version 1545978 (from 2027-01-01), the version that replaces the one the earlier proposition quotes. Comparison with the current version: the quoted wording is unchanged. Re-check of 9 December 2026: docs/legal-knowledge/research-results/version-recheck-2026-12-09.md. Amending act: Flemish government decree of 29 May 2026 on various energy and climate provisions (Gazette 10 July 2026, numac 2026005059), read on 9 December 2026.","Version dates are publisher metadata, not verified legal applicability. Verify the authentic amending act and its commencement before relying on this; empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","LR5 improvement 2026-12-17: aligned with the corrected twin lk-9f291f8a-47cb-4bc3-a76d-97cd81f81684 (orchestrator finding after wave 23): added the closing date of 28 February 2026 for art. 6.4.1/5 premiums, the art. 6.4.1/1 amount periods, and the continuing art. 6.4.1/2, § 2 route for associations of co-owners from 1 March 2026. Arts. 6.4.1/1, 6.4.1/2 and 6.4.1/5 each have one archived version (from 1 January 2026) with no future version, and the decree of 29 May 2026 amends only arts. 6.4.1/5/2 and 6.4.1/6, § 5 among these premium articles, so the periods are the same for this 2027 version. The earlier review record no longer binds this digest. Network-operator practice and the single-desk procedure were not checked.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-energy-climate-amending-decree-2026-05-29 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e1","e2"],"note":"Start of art. 6.4.1/6 of the Energiebesluit as changed by art. 18 of the decree of 29 May 2026, which enters into force on 1 January 2027 (art. 69 of that decree). An earlier version applies until 31 December 2026 and stays applicable to some older applications (art. 66). The other quoted articles start earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-872288c3-0e92-4d51-ad18-65e1144b6dc9

- inputSha256: `208458b44caeccd1ebce35e6b7c1dad070727d70516813b597b12b3e7e221db5`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-c3d6289294de78d0e6eb6f2d (context), flemish-energy-decree-2010/p-d10739ff268779d4b7556cf5 (cited), flemish-energy-decree-2010/p-974534895b6a2ab570e698d5 (context), flemish-energy-decree-2010/p-7896c212c9d2a41d7f633c65 (context), flemish-energy-decree-2010/p-395066559418d9b096c27d53 (cited), flemish-energy-decree-2010/p-152f4671f4746db56f0da591 (context), flemish-energy-decree-2009/p-fec35aa385277d88b870c83e (context), flemish-energy-decree-2009/p-ee9fc4812325e08dc7241f7a (cited), flemish-energy-decree-2009/p-3d8f30a5d798ef5271921ad0 (context), flemish-energy-decree-2009/p-32b153004d516d1908ddfeaf (context), flemish-energy-decree-2009/p-b0eb01d70159bafe32ace7fe (cited), flemish-energy-decree-2009/p-45ebfb52dac74f3e4ba5991a (context), flemish-energy-decree-2009/p-ce289a8c65f644aa07002043 (context), flemish-energy-decree-2009/p-f3e3270558aba6e7250f0ec6 (cited), flemish-energy-decree-2009/p-c02d3eb6c9a01c89bac8b503 (context), flemish-energy-decree-2010/p-fb6c9cafc75113798a9697da (context), flemish-energy-decree-2010/p-5873610b28245c0d5d6e16fc (cited), flemish-energy-decree-2010/p-e780fc308fad666b0da5cca4 (context), flemish-energy-decree-2010/p-96007c69d09fd61d224daf8b (context), flemish-energy-decree-2010/p-fe04d8cfeaf9a1664b349d1c (cited), flemish-energy-decree-2010/p-5804142fb907709b840304d9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-872288c3-0e92-4d51-ad18-65e1144b6dc9","kind":"definition","title":"Energiebesluit art. 1.1.1, § 2, 110° (version to 31 December 2026, same wording from 1 January 2027): new construction (nieuwbouw) is erecting a new building, or erecting a large new part to an existing building with a protected volume over 800 m3 or with at least one dwelling unit","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-d10739ff268779d4b7556cf5","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"§ 2. In dit besluit wordt verstaan onder :"},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-395066559418d9b096c27d53","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"110° nieuwbouw : het optrekken van een nieuw gebouw of het optrekken van een groot nieuw deel aan een bestaand gebouw met een beschermd volume dat groter is dan 800 m3, of met minstens een wooneenheid, al dan niet voorafgegaan door sloopwerken, gedeeltelijke herbouw, herbouw, of het ontmantelen van een gebouw;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-ee9fc4812325e08dc7241f7a","versionId":"1462758","versionStart":"2023-04-01","quote":"§ 1. Als er voor een gebouw EPB-eisen gelden volgens artikel 11.1.1, § 1, is de houder van de omgevingsvergunning voor stedenbouwkundige handelingen of de meldingsplichtige de aangifteplichtige."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-b0eb01d70159bafe32ace7fe","versionId":"1547365","versionStart":"2026-08-13","quote":"14° beschermd volume : het beschermde volume van het gebouw zoals dat gedefinieerd is in de Belgische norm of de door de Vlaamse overheid vastgelegde specificaties;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-f3e3270558aba6e7250f0ec6","versionId":"1547365","versionStart":"2026-08-13","quote":"139° wooneenheid : elke eenheid in een woongebouw die over de nodige woonvoorzieningen beschikt om autonoom te kunnen functioneren;"},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-5873610b28245c0d5d6e16fc","versionId":"1552302","versionStart":"2027-01-01","quote":"§ 2. In dit besluit wordt verstaan onder :"},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-fe04d8cfeaf9a1664b349d1c","versionId":"1552302","versionStart":"2027-01-01","quote":"110° nieuwbouw : het optrekken van een nieuw gebouw of het optrekken van een groot nieuw deel aan een bestaand gebouw met een beschermd volume dat groter is dan 800 m3, of met minstens een wooneenheid, al dan niet voorafgegaan door sloopwerken, gedeeltelijke herbouw, herbouw, of het ontmantelen van een gebouw;"}],"actor":{"text":"Nobody is addressed: the item defines a term for the whole Energiebesluit. It is used by whoever classifies the works for the EPB requirements, usually the permit holder or notifier as EPB declarant (Energy Decree art. 11.1.9, § 1), not specifically the contractor.","evidenceIds":["e1","e2","e3"]},"action":{"text":"New construction means erecting a new building, or erecting a large new part to an existing building with a protected volume over 800 m3 or with at least one dwelling unit, whether or not preceded by demolition works; the item also names partial rebuilding, rebuilding and dismantling a building.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Protected volume (beschermd volume) is the protected volume of the building as defined in the Belgian standard or the specifications laid down by the Flemish authorities (Energy Decree art. 1.1.3, 14°).","evidenceIds":["e4"]},{"text":"A dwelling unit (wooneenheid) is a unit in a residential building with the housing facilities needed to function autonomously (Energy Decree art. 1.1.3, 139°).","evidenceIds":["e5"]}],"timing":[{"text":"The same definition stands in the version from 1 January 2027.","evidenceIds":["e6","e7"]}],"quantities":[{"text":"New part to an existing building: more than 800 m3 protected volume, or at least one dwelling unit.","evidenceIds":["e2"]}],"limitations":["The definition stands in the version of art. 1.1.1 from 20 July 2026, which ends on 31 December 2026; the archived successor version from 1 January 2027 (Codex 1552302) has the same wording for this item. Dates are publisher metadata, not verified legal applicability; earlier versions are not archived.","The sentence is ambiguous: \"al dan niet voorafgegaan door sloopwerken, gedeeltelijke herbouw, herbouw, of het ontmantelen van een gebouw\" can mean that partial rebuilding, rebuilding and dismantling are themselves new construction, or only that new construction may be preceded by them. The difference matters for the applicable EPB requirements and is unresolved here.","A new part of at most 800 m3 without extra dwelling units falls under \"renovatie\" (112°, a). \"Met een beschermd volume dat groter is dan 800 m3\" is read as qualifying the new part, in line with 112°, a, which states this expressly.","Many EPB articles use \"nieuw op te richten\" or \"nieuwe\" instead of \"nieuwbouw\"; that these words follow this definition is not stated.","Whether given works fall in this category is a question of fact for the file; the paragraph names no authority that decides it. Research record only. No executable rule, compliance conclusion or government submission."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-13","evidenceIds":["e4","e5"],"note":"Start of the archived Codex Vlaanderen version of Art. 1.1.3 of the Energy Decree, the latest version start among the quoted texts. The definition itself is quoted from art. 1.1.1 of the Energiebesluit in the version from 20 July 2026. The definitions of the Energy Decree are quoted only to read the terms. An earlier version may have applied before this date. The date is the one the Codex shows; the amending act was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived version of art. 1.1.1 of the Energiebesluit ends on 31 December 2026, but the archived versions from 1 and 7 January 2027 repeat the words quoted here. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-880ccecb-036c-4116-9827-fd5dc3435be2

- inputSha256: `b7d24f0589595849c140622a0205857e1af5e08beb4d3eb97bb622f30f959620`
- dependencyDigests: `{"lk-ad4fad34-af90-46f0-ae74-c08aea3c8d10": "14a2decbe61dffced6426abc1ec6e93784d2cba9e612d9371387a84b43a59ef6"}`
- passages: flemish-energy-decree-2010/p-fcd4f28435de16d6758d8d10 (context), flemish-energy-decree-2010/p-56c43397b365091b2799eb0e (cited), flemish-energy-decree-2010/p-e1195e3ec1fcc2961188364a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-880ccecb-036c-4116-9827-fd5dc3435be2","kind":"obligation","title":"Energiebesluit art. 6.4.15, § 3, second paragraph: each electricity distribution network operator uses the single-desk reporting module (rapporteringsmodule van het unieke loket) for the monthly reporting on premium categories of arts. 6.4.1/1, 6.4.1/1/1, 6.4.1/5 and 6.4.1/5/1 and on the Housing Code interventions","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-56c43397b365091b2799eb0e","versionId":"1448009","versionStart":"2022-07-01","quote":"Elke elektriciteitsdistributienetbeheerder maakt voor de maandrapportering over het aantal aangevraagde, uitbetaalde en geweigerde dossiers per premiecategorie, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1, alsook voor de rapportering over het aantal aangevraagde, uitbetaalde en geweigerde dossiers voor de tegemoetkomingen, berekend volgens artikel 5.191, voor de werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 4° en 7°, van het Besluit Vlaamse Codex Wonen van 2021, gebruik van de rapporteringsmodule van het unieke loket. De minister legt vast welke gegevens in dat rapport opgenomen worden."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-56c43397b365091b2799eb0e","versionId":"1448009","versionStart":"2022-07-01","quote":"§ 3. Elke elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit legt maandelijks aan het VEKA een rapport voor over het aantal aangevraagde, uitbetaalde en geweigerde dossiers per premiecategorie, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2 en artikel 6.4.1/8 tot en met 6.4.1/9/1 en artikel 12.3.29, alsook het aantal aangevraagde, uitbetaalde en geweigerde dossiers per categorie van tegemoetkomingen, berekend volgens artikel 5.191, voor de werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 4° en 7°, van het Besluit Vlaamse Codex Wonen van 2021, van de voorgaande maand. De minister legt vast welke gegevens in dat rapport moeten worden opgenomen."}],"actor":{"text":"Each electricity distribution network operator only; the local electricity transport network operator is not named in this paragraph.","evidenceIds":["e1"]},"action":{"text":"Use the reporting module of the single desk for the monthly reporting on requested, paid and refused files for the premium categories of arts. 6.4.1/1, 6.4.1/1/1, 6.4.1/5 and 6.4.1/5/1 and for the interventions calculated under art. 5.191 for the works of art. 5.189, § 2, first paragraph, 1° to 4° and 7° of the Besluit Vlaamse Codex Wonen van 2021. The minister determines which data are included.","evidenceIds":["e1"]},"conditions":[{"text":"Applies only to the categories listed in this paragraph; this paragraph does not tie the monthly reporting on the other categories named in the first paragraph (for example arts. 6.4.1/5/2, 6.4.1/8 to 6.4.1/9/1 and 12.3.29) to the module.","evidenceIds":["e1","e2"]}],"timing":[{"text":"With each monthly report under the first paragraph.","evidenceIds":["e1","e2"]}],"limitations":["Energiebesluit (Flemish government decree of 19 November 2010) art. 6.4.15, § 3, archived Codex version 1448009 (from 1 July 2022, no end or future version in the archive); the article sits in title VI, chapter IV on the public service obligations of electricity network operators regarding premiums (REG reporting). § 1 (annual draft REG report, lk-4137d318-3785-4678-a1c5-6bf4c3d4e5f6) and § 4 (information on interpretation rules) are separate duties not restated here.","The condition lists only the categories this paragraph names; whether other rules require the module for further categories is not checked here.","LR5 improvement 2026-12-16: split from lk-56c43397-b365-491b-a799-eb0ed4e5f6a7 after a blind review (package lp-9de90fb9f22b37816cf4abcd) found that the original applied the single-desk reporting-module condition, which binds only electricity distribution network operators and only for some categories, to all three duties of § 3 and to the local electricity transport network operator. This successor states the module duty with its own actor and category limit; it depends on the monthly report recorded in lk-ad4fad34-af90-46f0-ae74-c08aea3c8d10.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-56c43397-b365-491b-a799-eb0ed4e5f6a7","evidenceIds":["e1"],"note":"Atomic successor: single-desk reporting-module duty of § 3, second paragraph."},{"type":"DEPENDS_ON","target":"lk-ad4fad34-af90-46f0-ae74-c08aea3c8d10","evidenceIds":["e1","e2"],"note":"The module is used 'voor de maandrapportering' required by the first paragraph, recorded in the target."}],"lifecycle":{"state":"ACTIVE","reason":"Atomic successor created in LR5 improvement 2026-12-16"},"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 6.4.15 of the Energiebesluit, the latest version start among the quoted texts. An earlier version may have applied before this date. The date is the one the Codex shows; the amending act was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8c478bf9-9bc3-43ea-b4e3-752bd0f339a9

- inputSha256: `82b2d278641af24c123036c6162a6cce0fbc66cc4d88f3c4b753187bbdf25338`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-c319013667099c50f903faae (context), flemish-energy-decree-2010/p-ee67e4354e0f76be758f07e9 (cited), flemish-energy-decree-2010/p-8e1208628f62511d7680e9f2 (cited), flemish-energy-decree-2010/p-51493c367852848383c309ef (context), flemish-energy-decree-2010/p-e9ac08f82cb05878057ae6ff (cited), flemish-energy-decree-2010/p-856626224e610fcbbbd47ee6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8c478bf9-9bc3-43ea-b4e3-752bd0f339a9","kind":"financial","title":"Historical (last repayment due by 1 May 2021): heat and cooling suppliers and network operators repaid to the Energy Fund by 1 May the difference where the costs actually incurred for their public-service obligations were lower than the compensation received (Energiebesluit art. 5/1.7.1 § 4, second sentence; compensation from 2019, Energy Fund financing stopped on 1 January 2021)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"sourceId":"flemish-energy-decree-2010","passageId":"p-ee67e4354e0f76be758f07e9","versionId":"1414364","versionStart":"2021-01-01","id":"e1","quote":"Indien dat bedrag lager is dan het bedrag dat zij overeenkomstig paragraaf 2, derde lid ontving, dan wordt het verschil door die betrokken warmte- of koudeleverancier of warmte- of koudenetbeheerder tegen uiterlijk 1 mei aan het Energiefonds teruggestort."},{"sourceId":"flemish-energy-decree-2010","passageId":"p-ee67e4354e0f76be758f07e9","versionId":"1414364","versionStart":"2021-01-01","id":"e2","quote":"§ 4. Elke warmte- of koudeleverancier en elke warmte- of koudenetbeheerder bezorgt tegen uiterlijk 1 maart van het daaropvolgende jaar aan het VEKA een overzicht van de in het voorgaande jaar daadwerkelijk gemaakte kosten voor de uitvoering van de openbaredienstverplichtingen, ingesteld door of krachtens de artikelen 4/1.1.4, 4/1.1.5, 4/1.1.6, eerste lid, 2° en 3°, en 6.2.2, van het Energiedecreet van 8 mei 2009."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-e9ac08f82cb05878057ae6ff","versionId":"1414364","versionStart":"2021-01-01","quote":"wordt vanaf kalenderjaar 2019 een vergoeding toegekend aan de warmte- of koudeleveranciers en voor warmte- of koudenetbeheerders."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-8e1208628f62511d7680e9f2","versionId":"1414364","versionStart":"2021-01-01","quote":"De financiering van de openbare dienstverplichtingen, ingesteld door of krachtens de artikelen 4/1.1.4, 4/1.1.5, 4/1.1.6, eerste lid, 2° en 3°, en 6.2.2, van het Energiedecreet van 8 mei 2009 wordt op 1 januari 2021 via het energiefonds stopgezet."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-e9ac08f82cb05878057ae6ff","versionId":"1414364","versionStart":"2021-01-01","quote":"De vergoeding wordt afgetopt op 10 euro per respectievelijk huishoudelijke afnemer van thermische energie of huishoudelijke afnamepunt voor thermische energie."},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-e9ac08f82cb05878057ae6ff","versionId":"1414364","versionStart":"2021-01-01","quote":"door de daarvoor op het Energiefonds beschikbare middelen, te vermenigvuldigen met"}],"actor":{"text":"The heat or cooling supplier or heat or cooling network operator concerned (betrokken warmte- of koudeleverancier of warmte- of koudenetbeheerder) that received compensation under § 2, third paragraph","evidenceIds":["e1"]},"action":{"text":"Had to repay to the Energy Fund (Energiefonds) by 1 May the difference between the compensation received under § 2, third paragraph, and the lower amount of costs actually incurred","evidenceIds":["e1"]},"conditions":[{"text":"Trigger: the amount of costs actually incurred in the preceding year for the public-service obligations under Energy Decree arts. 4/1.1.4, 4/1.1.5, 4/1.1.6, first paragraph, 2° and 3°, and 6.2.2 ('dat bedrag', the amount in the statement due to VEKA by 1 March) is lower than the compensation received under § 2, third paragraph.","evidenceIds":["e1","e2"]},{"text":"Scope (§ 2): the compensation is granted from calendar year 2019; the compensation per supplier or network operator is capped at 10 euro per household customer of thermal energy or household offtake point for thermal energy.","evidenceIds":["e3","e5"]}],"timing":[{"text":"Repayment by 1 May; the text does not state the year expressly, and 1 May following the 1 March statement is read from the sequence in § 4. The compensation is granted from calendar year 2019 (§ 2) and its financing via the Energy Fund stopped on 1 January 2021 (§ 5); on that reading any repayment concerns compensation received for 2019 and 2020, the last falling due by 1 May 2021.","evidenceIds":["e1","e2","e3","e4"]}],"quantities":[{"text":"Amount to repay: compensation received under § 2, third paragraph, minus the costs actually incurred, where the costs are lower.","evidenceIds":["e1"]}],"limitations":["Archived article 5/1.7.1., publisher version 1414364; start metadata 2021-01-01T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Split in LR5 from lk-c2e6d9a1-c4a0-4b9d-a1e6-17f28c5bd693; passages: p-ee67e4354e0f76be758f07e9, p-e9ac08f82cb05878057ae6ff, p-8e1208628f62511d7680e9f2.","The § 4 wording remains in the archived text without an end date, but it has an object only where a compensation under § 2 was received; § 5 stops the Energy Fund financing on 1 January 2021. Whether compensation was actually paid for 2019 or 2020, any ministerial rules under § 3 and any later financing are not archived and stay unknown. Treat the duty as historical unless such a compensation is shown. No archived future version of art. 5/1.7.1 was found.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","The 1 March cost statement to VEKA (§ 4, first sentence) is a separate duty, stated in record lk-744ef2be-cb57-4b79-85b0-dc53ee26afa6.","Split on 17 December 2026 from the compound record lk-c2e6d9a1-c4a0-4b9d-a1e6-17f28c5bd693, which joined the 1 March cost statement and the 1 May repayment; this record states the repayment to the Energy Fund. The original keeps its text and history."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c2e6d9a1-c4a0-4b9d-a1e6-17f28c5bd693","evidenceIds":["e1"],"note":"Atomic successor: art. 5/1.7.1 § 4, second sentence (repayment of excess compensation to the Energy Fund by 1 May)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-01-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of art. 5/1.7.1. An earlier version may have applied before this date; the compensation runs from calendar year 2019."},"applicationUntil":{"status":"KNOWN","value":"2021-05-02","evidenceIds":["e1","e3","e4","e6"],"note":"Exclusive, read from the text and not stated in it. The duty exists only for compensation received under § 2, third paragraph, which is calculated from Energy Fund money; that financing stopped on 1 January 2021 (§ 5). The last compensation was therefore for 2020 and any repayment fell due by 1 May 2021. The article itself has no end date."},"verifiedOn":"2026-12-24"}}
```

## lk-ad4fad34-af90-46f0-ae74-c08aea3c8d10

- inputSha256: `14a2decbe61dffced6426abc1ec6e93784d2cba9e612d9371387a84b43a59ef6`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-fcd4f28435de16d6758d8d10 (context), flemish-energy-decree-2010/p-56c43397b365091b2799eb0e (cited), flemish-energy-decree-2010/p-e1195e3ec1fcc2961188364a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ad4fad34-af90-46f0-ae74-c08aea3c8d10","kind":"obligation","title":"Energiebesluit art. 6.4.15, § 3, first paragraph: each electricity distribution network operator or the local electricity transport network operator reports monthly to VEKA the number of requested, paid and refused premium files of the previous month per premium category (arts. 6.4.1/1 to 6.4.1/5/2, 6.4.1/8 to 6.4.1/9/1, 12.3.29) and per category of Housing Code interventions","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-56c43397b365091b2799eb0e","versionId":"1448009","versionStart":"2022-07-01","quote":"§ 3. Elke elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit legt maandelijks aan het VEKA een rapport voor over het aantal aangevraagde, uitbetaalde en geweigerde dossiers per premiecategorie, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2 en artikel 6.4.1/8 tot en met 6.4.1/9/1 en artikel 12.3.29, alsook het aantal aangevraagde, uitbetaalde en geweigerde dossiers per categorie van tegemoetkomingen, berekend volgens artikel 5.191, voor de werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 4° en 7°, van het Besluit Vlaamse Codex Wonen van 2021, van de voorgaande maand. De minister legt vast welke gegevens in dat rapport moeten worden opgenomen."}],"actor":{"text":"Each electricity distribution network operator or the operator of the local electricity transport network.","evidenceIds":["e1"]},"action":{"text":"Submit to VEKA a report on the number of requested, paid and refused files of the previous month per premium category of arts. 6.4.1/1 to 6.4.1/5/2, 6.4.1/8 to 6.4.1/9/1 and 12.3.29, and per category of interventions calculated under art. 5.191 for the works of art. 5.189, § 2, first paragraph, 1° to 4° and 7° of the Besluit Vlaamse Codex Wonen van 2021. The minister determines which data the report contains.","evidenceIds":["e1"]},"timing":[{"text":"Monthly, covering the previous month.","evidenceIds":["e1"]}],"limitations":["Energiebesluit (Flemish government decree of 19 November 2010) art. 6.4.15, § 3, archived Codex version 1448009 (from 1 July 2022, no end or future version in the archive); the article sits in title VI, chapter IV on the public service obligations of electricity network operators regarding premiums (REG reporting). § 1 (annual draft REG report, lk-4137d318-3785-4678-a1c5-6bf4c3d4e5f6) and § 4 (information on interpretation rules) are separate duties not restated here.","Currency of the cross-referenced premium categories: the Flemish government decree of 29 May 2026 (archived as flemish-energy-climate-amending-decree-2026-05-29) repeals art. 6.4.1/5/2, §§ 1, 2 and 4 (art. 17) with effect from 1 January 2027 (art. 69), and art. 66 keeps arts. 6.4.1/5/2 and 6.4.1/6 as in force on 31 December 2026 applicable to applications under art. 6.4.1/5/2, §§ 1, 2 and 4 made before 1 January 2027. Art. 6.4.15 itself is not amended, so from 2027 the reference to art. 6.4.1/5/2 covers only the remaining paragraphs plus files under the transitional rule.","The minister may impose additional reporting duties (§ 3, fourth paragraph); no such ministerial rules are extracted here.","The use of the single-desk reporting module for part of this monthly reporting binds only electricity distribution network operators and is recorded in lk-880ccecb-036c-4116-9827-fd5dc3435be2; the monthly complaint report is recorded in lk-359dd7ea-5c94-4291-9e06-8a886c9f6b20.","LR5 improvement 2026-12-16: split from lk-56c43397-b365-491b-a799-eb0ed4e5f6a7 after a blind review (package lp-9de90fb9f22b37816cf4abcd) found that the original applied the single-desk reporting-module condition, which binds only electricity distribution network operators and only for some categories, to all three duties of § 3 and to the local electricity transport network operator. This successor keeps only the monthly premium-file report of the first paragraph, without the module condition.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-56c43397-b365-491b-a799-eb0ed4e5f6a7","evidenceIds":["e1"],"note":"Atomic successor: monthly premium-file report of § 3, first paragraph."}],"lifecycle":{"state":"ACTIVE","reason":"Atomic successor created in LR5 improvement 2026-12-16"},"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 6.4.15 of the Energiebesluit, the latest version start among the quoted texts. Art. 17 of the decree of 29 May 2026 repeals parts of art. 6.4.1/5/2, one of the premium articles in the list, on 1 January 2027; art. 6.4.15 itself does not change. An earlier version may have applied before this date. The date is the one the Codex shows; the amending act was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2010 p-cea9718b9d51d70189c5fb6a (context by lk-6a3d7de6-f644-4952-a6f4-b80029b43e8e)

```text
§ 4. De volledige aanvraag van de premie wordt uiterlijk negen maanden na de datum van de indienstname ingediend bij het VEKA aan de hand van een elektronisch aanvraagformulier dat ter beschikking wordt gesteld op de website van de Vlaamse Overheid. De datum van de indienstname is de datum van het AREI-keuringsverslag. Op het elektronisch aanvraagformulier worden in elk geval de EAN-code, het adres waarop de stationaire installatie voor elektrochemische opslag van elektriciteit is geïnstalleerd, de contactgegevens van de aanvrager en het rekeningnummer waarop de premie wordt uitbetaald vermeld.
Bij het elektronisch aanvraagformulier, vermeld in het eerste lid, worden minstens de volgende documenten gevoegd:
1° een kopie van de gedateerde factuur of van het leasecontract, eventueel aangevuld met andere documenten, waaruit het onderscheid blijkt tussen de kosten, vermeld in paragraaf 2, tweede en derde lid, enerzijds en eventuele andere kosten anderzijds;
2° een kopie van het elektrisch keuringsattest;
3° een verklaring op eer waarin de elektrotechnisch installateur verklaart over welke type batterij het gaat, de bruikbare capaciteit ervan, de investeringskost van de stationaire installatie voor elektrochemische opslag zoals vermeld in paragraaf 2, indien van toepassing de kostprijs van de hybride omvormer, en dat er een tweerichtingscommunicatie-interface aanwezig is.
Het VEKA behandelt de aanvragen in de volgorde waarin ze worden ingediend. De premies worden toegekend tot het budget voor het betreffende kalenderjaar in kwestie is opgebruikt.
Als op 1 maart premieaanvragen zijn aangemeld voor meer dan 25 percent van het in de begroting beschikbaar gestelde budget, of als op 1 mei premieaanvragen zijn aangemeld voor meer dan 50 percent van het in de begroting beschikbaar gestelde budget, of als op 1 augustus premieaanvragen zijn aangemeld voor meer dan 75 percent van het in de begroting beschikbaar gestelde budget, kan de minister op basis van een cijfermatig onderbouwde evaluatie besluiten het premiebedrag of het premieplafond voor toekomstige premieaanvragen gedurende het lopende jaar verlagen.
Voor toepassing van elk premiejaar of -periode bepaalt de datum van de indienstname, vermeld in het eerste lid, het premiebedrag en de premievoorwaarden die voor dat premiejaar of -periode van toepassing zijn.
Voor installaties die in dienst zijn genomen in 2021, bepaalt, in afwijking van het vijfde lid, de datum van de eerste volledige aanvraag, vermeld in het eerste lid, het premiebedrag en de premievoorwaarden die voor dat premiejaar of -periode van toepassing zijn.
In afwijking van het eerste lid kan voor stationaire installaties voor elektrochemische opslag van elektriciteit die in 2021 in gebruik werden genomen de volledige aanvraag van de premie, vermeld in het eerste lid, uiterlijk vijftien maanden na de datum van de indienstname worden ingediend bij het VEKA.
```

### flemish-energy-decree-2010 p-c4b8ac99435bf3180f9c0d1a (cited by lk-6a3d7de6-f644-4952-a6f4-b80029b43e8e)

```text
§ 5. De persoon vermeld in paragraaf 1, tweede lid, 1° of 2°, stort de premie terug als de stationaire installatie voor elektrochemische opslag van elektriciteit binnen tien jaar na de aanmelding wordt vervreemd, behalve in geval van eigendomsoverdracht van het onroerend goed, of als de leasing binnen tien jaar na de start van de leasing wordt beëindigd. De premie moet eveneens worden teruggestort als niet voldaan is aan de voorwaarden, vermeld in paragraaf 3, eerste lid.
De eigenaar, de lessee en de leasemaatschappij in kwestie van de stationaire installatie voor elektrochemische opslag van elektriciteit brengen het VEKA op de hoogte als de eigendom of de leasing wordt beëindigd als vermeld in het eerste lid.
```

### flemish-energy-decree-2010 p-00c8c9861e5cd9fa2d488979 (context by lk-6a3d7de6-f644-4952-a6f4-b80029b43e8e)

```text
§6. Het VEKA kent aan investeerders in gebouwen in het Vlaamse Gewest die aangesloten zijn op privédistributienetten, vermeld in artikel 4.7.1, § 2, eerste lid, 1°, van het Energiedecreet van 8 mei 2009, de premie, vermeld in paragraaf 1, toe. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
```

### flemish-energy-decree-2010 p-59158106302db4e3645b9a91 (context by lk-6a3d7de6-f644-4952-a6f4-b80029b43e8e)

```text
1° waterrijke gebieden, tenzij is aangetoond dat de oogst van de grondstoffen noodzakelijk is voor het behoud of beheer van het waterrijke gebied;
2° land dat na 1 januari 2008 is geconverteerd van waterrijk gebied naar andere (drogere) ecosystemen;
3° hout uit productiebossen (inclusief houtplantages) die vanaf 1 januari 2008 zijn aangelegd door middel van conversie van (semi) natuurlijke bossen;
4° rondhout uit een bos met een rotatieperiode van meer dan veertig jaar, tenzij er gedocumenteerd bewijs is dat alleen een beperkt deel van de waarde van het gekapte hout (i.e. op volumebasis minder dan de helft van het gekapte rondhout op jaarbasis) gebruikt wordt voor de productie van bio-energie (exclusief dunningshout);
5° stronken, met uitzondering van de stronken die om een andere reden dan de hout- of biomassaproductie moeten worden verwijderd, zoals bijvoorbeeld voor de aanleg van wegen;
6° houtblokken die geschikt zijn voor verzaging conform de lokale gangbare standaard.
De minister kan nadere regels vastleggen betreffende de manier waarop aangetoond kan worden dat aan de voorwaarden 1° tot en met 6°, vermeld in het eerste lid, wordt voldaan, en legt dit ministerieel besluit voorafgaand aan de ondertekening als mededeling voor aan de Vlaamse Regering.
§ 1/8. ...
§ 1/9. ....
§ 1/10. Bij het gebruik van biomassa wordt uitgegaan van beste praktijken voor de instandhouding of verbetering van de bodem en de bodemkwaliteit met het oog op de productie of de beheerdoelstellingen die zijn vastgelegd in een toezicht- of beheerplan van de exploitanten of de bevoegde autoriteit.
De minister kan nadere regels vastleggen betreffende de afbakening van beste praktijken zoals vermeld in het eerste lid, en legt dit ministerieel besluit voorafgaand aan de ondertekening als mededeling voor aan de Vlaamse Regering.
```

### flemish-energy-decree-2010 p-c381791c9aef7f416c1ded18 (cited by lk-6a3d7de6-f644-4952-a6f4-b80029b43e8e)

```text
§ 1. In dit artikel wordt verstaan onder stationaire installatie voor elektrochemische opslag van elektriciteit: een vast opgestelde installatie die bestaat uit een of meer elektrochemische cellen waarmee elektrische energie wordt afgenomen van het netwerk of de binneninstallatie waaraan ze gekoppeld is, om die elektrische energie op een later moment terug te voeden aan het netwerk of de binneninstallatie waaraan ze gekoppeld is.
Onder de voorwaarden vermeld in de Verordening 1407/2013/EU voert het Vlaamse Gewest een premie voor een nieuwe stationaire installatie voor elektrochemische opslag van elektriciteit in. Het VEKA verleent die premie binnen de perken van de op de uitgavenbegroting voor dat jaar ingeschreven middelen en van de middelen van het Energiefonds en tot het budget is opgebruikt aan de volgende personen:
1° natuurlijke personen, met inbegrip van de natuurlijke personen die koopman zijn of een zelfstandig beroep uitoefenen, die eigenaar of lessee zijn van een decentrale productie-installatie voor elektriciteit om een stationaire installatie voor elektrochemische opslag aan te schaffen, op voorwaarde dat die wordt aangesloten op het elektriciteitsdistributienet in het Vlaamse Gewest;
2° natuurlijke personen, met inbegrip van de natuurlijke personen die koopman zijn of een zelfstandig beroep uitoefenen, die eigenaar of lessee zijn van een decentrale productie-installatie voor elektriciteit om een stationaire installatie voor elektrochemische opslag te leasen, op voorwaarde dat de ze gedomicilieerd zijn in het Vlaamse Gewest, de installatie wordt aangesloten op het elektriciteitsdistributienet in het Vlaamse Gewest en het leasecontract een periode van minstens tien jaar omvat.
Per gebouw kan maximaal één premie, als vermeld in het tweede lid, elke tien jaar worden toegekend, met uitzondering van het geval van een eigendomsoverdracht van een onroerend goed waarbij voorafgaand aan de eigendomsoverdracht de installatie werd verwijderd. De premie wordt toegekend tot en met 31 maart 2023.
```

### flemish-energy-decree-2010 p-c823be2aa94c14e14611c5a3 (context by lk-6a3d7de6-f644-4952-a6f4-b80029b43e8e)

```text
§ 2. De premie voor de aankoop of leasing van een stationaire installatie voor elektrochemische opslag van elektriciteit bedraagt:
Indienstname 2021 2022 1/01/2023-31/03/2023
0 tot 4 kWh €300 €225 €150
4 tot 6 kWh €300 €187,50 €125
6 tot en met 9 kWh €250 €150 /
De premie wordt berekend op basis van de geïnstalleerde capaciteit van de stationaire installatie voor elektrochemische opslag van elektriciteit uitgedrukt in kilowattuur voor de eerste 4 kilowattuur, en wordt verhoogd op basis van extra geïnstalleerde capaciteit van de stationaire installatie voor elektrochemische opslag van elektriciteit uitgedrukt in kilowattuur bovenop de eerste 4 kilowattuur en tot maximaal 6 kilowattuur. In 2021 en 2022 wordt de premie nogmaals verhoogd op basis van extra geïnstalleerde capaciteit van de stationaire installatie voor elektrochemische opslag van elektriciteit uitgedrukt in kilowattuur bovenop de 6 kilowattuur en dit tot maximaal 9 kilowattuur. De premie bedraagt maximaal 2550 euro in 2021, 1725 euro in 2022 en 850 euro vanaf 1 januari 2023 tot en met 31 maart 2023. De premie kan echter nooit meer bedragen dan 40% van de investeringskosten.
In geval van aankoop, worden onder de investeringskosten, vermeld in het eerste lid, volgende kosten verstaan:
1° de aankoopprijs van de stationaire installatie voor elektrochemische opslag, inclusief btw;
2° de installatie- en plaatsingskosten van de stationaire installatie voor elektrochemische opslag;
3° de kostprijs van de omvormer. In het geval van een hybride omvormer voor zowel een productie-installatie op basis van zonne-energie en installatie voor elektrochemische opslag van elektriciteit, wordt voor premieaanvragen ingediend tot en met 31 december 2021 50% van de kostprijs van de omvormer in rekening gebracht.
In geval van leasing worden onder de investeringskosten, vermeld in het eerste lid, de totale leasingkosten verstaan gedurende de eerste tien jaar van het leasecontract.
```

### flemish-energy-decree-2010 p-a5c192b00f7a0722c7352a90 (context by lk-730db064-3e17-4469-ba9f-21ea6cff0e97)

```text
Het uit te betalen steunbedrag wordt bepaald door het steunpercentage dat is aangevraagd in het kader van dit besluit, vermeld in paragraaf 1, tweede lid, 5°, derde lid, 4°, of vierde lid, 3°, toe te passen op de in aanmerking komende kosten, gestaafd door facturen. Als de werkelijk verkregen steun uit andere ondersteuningsmaatregelen hoger ligt dan opgegeven in de aanvraag conform paragraaf 1, tweede lid, 4°, derde lid, 3°, of vierde lid, 2°, wordt de uit te betalen steun in dezelfde mate verminderd, of wordt de al uitbetaalde steun in dezelfde mate teruggevorderd. De aanvrager deelt elk verschil tussen de financiële steun waarop een beroep wordt gedaan die is opgegeven in de aanvraag conform paragraaf 1, tweede lid, 4°, derde lid, 3°, of vierde lid, 2°, en de werkelijk verkregen steun onmiddellijk mee aan het VEKA.
Voor alle geselecteerde projecten wordt een bankwaarborg gesteld ten gunste van het Vlaamse Gewest. De bankwaarborg bedraagt 7,5% van het steunbedrag dat is opgenomen in de beslissing, vermeld in het negende lid, en bedraagt minstens 2000 euro. Uiterlijk negentig dagen na de betekening van de beslissing, vermeld in het negende lid, stelt de begunstigde de bankwaarborg. Als de aanvrager de bankwaarborg niet stelt binnen de voormelde termijn, wordt het bedrag van de bankwaarborg verhoogd tot 15% van het steunbedrag dat is opgenomen in de beslissing, vermeld in het negende lid, en bedraagt de bankwaarborg minstens 4000 euro. Uiterlijk honderdvijftig dagen na de betekening van de beslissing, vermeld in het negende lid, stelt de begunstigde de verhoogde bankwaarborg. Als de aanvrager de verhoogde bankwaarborg niet stelt binnen de voormelde termijn wordt hij uitgesloten van deelname aan de volgende vijf calls voor de ondersteuning van nuttige groene warmte, restwarmte en energie-efficiënte stadsverwarming of -koeling.
```

### flemish-energy-decree-2010 p-9b3a15a4c0eb356821fd8325 (cited by lk-730db064-3e17-4469-ba9f-21ea6cff0e97)

```text
§ 4. Projecten die na het toekennen van de principebeslissing, vermeld in paragraaf 3, negende lid, niet aan al de volgende voorwaarden voldoen, verliezen hun recht op de maximaal toe te kennen steun:
1° uiterlijk binnen een jaar na de datum van de voormelde principebeslissing een bewijs van de start van de procedure tot het verkrijgen van een milieueffectrapport, vermeld in titel IV van het DABM, of een aanvraag tot het verkrijgen van een omgevingsvergunning kunnen voorleggen;
2° uiterlijk binnen twee jaar na de datum van de voormelde principebeslissingen gedurende tien jaar na de datum van ingebruikname beschikken over de vereiste omgevingsvergunningen;
3° uiterlijk binnen vier jaar na de datum van de voormelde principebeslissing in gebruik genomen zijn. Voor steunaanvragen die vanaf 1 september 2022 worden ingediend kan in afwijking daarvan voor een project met energie-efficiente stadsverwarming of koeling een latere uiterste datum van ingebruikname vastgelegd worden in de principebeslissing, met een maximale uiterste datum van ingebruikname van zes jaar na de datum van de voormelde principebeslissing.
Projecten die later dan de termijn uit 3° in gebruik worden genomen of die niet voldoen aan de voorwaarden in 1° en 2° verliezen hun recht op steun volledig. In afwijking daarvan geldt voor steunaanvragen die vanaf 1 september 2022 worden ingediend, dat als het project later dan de termijn in 3° in gebruik genomen is, het steunbedrag dat is opgenomen in de principebeslissing vermeld in paragraaf 3, negende lid, met 1% per maand wordt verminderd. Bij steunaanvragen die vanaf 1 september 2022 worden ingediend verliezen projecten die later dan drie jaar na de termijn uit 3° in gebruik worden genomen of die niet voldoen aan de voorwaarden in 1° en 2° hun recht op steun volledig.
Een beroep bij een administratief rechtscollege schorst de termijnen, vermeld in het eerste lid.
Het VEKA kan de termijn, vermeld in het eerste lid, 1°, op gemotiveerd verzoek verlengen. De minister kan de termijn, vermeld in het eerste lid, 3°, voor projecten die bij de indiening van hun steunaanvraag nog niet onderworpen waren aan de opsporings- en winningsvergunning, vermeld in hoofdstuk III/I van het decreet van 8 mei 2009 betreffende de diepe ondergrond, één keer verlengen met een maximale termijn van vierentwintig maanden.
Als de voorwaarden, vermeld in deze paragraaf, niet vervuld zijn, wordt al de toegekende steun teruggevorderd. In het voormelde geval kan een nieuwe principeaanvraag als vermeld in paragraaf 1 ingediend worden.
```

### flemish-energy-decree-2010 p-b84e4f5c4fbadaae6da50210 (context by lk-730db064-3e17-4469-ba9f-21ea6cff0e97)

```text
§ 5. Nadat een volledig keuringsverslag als vermeld in artikel 7.4.4, § 1, is opgesteld, dient de aanvrager een definitieve steunaanvraag in bij het VEKA. De definitieve steunaanvraag wordt ingediend met een elektronisch formulier dat op de website van het VEKA ter beschikking is gesteld. Dat formulier bevat minstens al de volgende informatie:
1° het volledige keuringsverslag, vermeld in artikel 7.4.4, § 1;
2° een technische beschrijving van de installatie as built;
3° een energiestroomschema van de installatie as built, met minstens al de volgende informatie:
a) de aanduiding van alle meetinstrumenten en eventuele aanwezige warmtekracht- of groenestroominstallaties;
b) in geval van een installatie waarbij restwarmte benut wordt, eventuele aanwezige warmtekracht- of groenestroominstallaties die energie uitwisselen met de installatie waarvoor steun voor de benutting van restwarmte wordt aangevraagd;
c) in geval van energie-efficiënte stadsverwarming of -koeling, alle aanwezige warmte- of koudebronnen;
4° een bewijs dat de installatie of energie-efficiënte stadsverwarming of -koeling tegemoetkomt aan een economisch aantoonbare vraag;
5° een beschrijving van de energiebronnen die aangewend worden;
6° een verwijzing naar de verleende milieuvergunningen, stedenbouwkundige vergunningen en omgevingsvergunningen.
Als uit de definitieve steunaanvraag blijkt dat de installatie as built afwijkt ten opzichte van het door de principebeslissing, vermeld in paragraaf 3, negende lid, gevatte dossier, kan het VEKA in zijn definitieve beslissing tot toekenning van steun afwijken van de voormelde principebeslissing, met uitzondering van het maximaal toegekende steunbedrag uit de voormelde principebeslissing.
Het VEKA betekent zijn definitieve beslissing tot toekenning van de steun aan de aanvrager.
Het VEKA houdt in een databank de definitieve beslissing tot toekenning van de steun bij.
```

### flemish-energy-decree-2010 p-5249359ffcef154e143c9480 (context by lk-730db064-3e17-4469-ba9f-21ea6cff0e97)

```text
§ 2. Het VEKA onderzoekt of de projecten waarop de ontvankelijke principeaanvragen betrekking hebben, voldoen aan de voorwaarden, vermeld in artikel 7.4.1 en artikel 7.4.2.
In afwijking van het eerste lid beslist de Vlaamse Regering of de investeringsprojecten waarvoor een hoger steunbedrag wordt aangevraagd dan de bedragen, vermeld in artikel 7.4.1, §1, zesde lid, voldoen aan de voorwaarden vermeld in artikel 7.4.1 en 7.4.2.
```

### flemish-energy-decree-2010 p-be174fea3a41d39f414581e0 (cited by lk-730db064-3e17-4469-ba9f-21ea6cff0e97)

```text
§ 3. Het VEKA rangschikt de ontvankelijke projecten. Elk project krijgt een score op 100 punten, waarvan 50 punten afhankelijk zijn van de kostenefficiëntie en 50 punten van de CO2-efficiëntie. De punten voor kostenefficiëntie en de CO2-efficiëntie worden berekend op de volgende wijze:
1° de punten voor kostenefficiëntie worden berekend naargelang het gevraagde steunpercentage. Voor die berekening wordt de aangevraagde steun, vermeld in paragraaf 1, tweede lid, 5°, derde lid, 4°, en vierde lid, 3°, samen met andere financiële steun als vermeld in paragraaf 1, tweede lid, 4°, derde lid, 3°, en vierde lid, 2°, uitgedrukt in een totaal steunpercentage van alle investeringskosten, vermeld in paragraaf 1, tweede lid, 2°, derde lid, 2° en vierde lid, 1°. Daarbij wordt ervan uitgegaan dat andere ondersteuningsmaatregelen volledig benut worden. De punten voor kostenefficiëntie worden berekend als 50 keer het laagste berekende steunpercentage van alle ontvankelijke projecten, gedeeld door het berekende steunpercentage voor het project;
2° de punten voor CO2-efficiëntie worden berekend op basis van de te realiseren CO2-besparing uit de besparing, vermeld in paragraaf 1, tweede lid, 9°, derde lid, 8° of vierde lid, 8°, gedeeld door alle investeringskosten, vermeld in paragraaf 1, tweede lid, 2°, derde lid, 2° en vierde lid, 1°. De punten voor CO2-efficiëntie worden berekend als 50 keer de berekende CO2-efficiëntie voor het project, gedeeld door de hoogste CO2-efficiëntie van alle ontvankelijke projecten.
Projecten met hetzelfde puntentotaal worden gerangschikt op indientijdstip, waarbij een vroeger indientijdstip beter gerangschikt wordt. Als er meer dan één ontvankelijk project is ingediend, komen van alle ontvankelijke projecten de 10% projecten met het laagste puntentotaal en in ieder geval het project met het laagste puntentotaal niet in aanmerking voor steun. De projecten die wel in aanmerking komen voor steun met het hoogste puntentotaal, worden gesteund tot het budget, vermeld in artikel 7.4.1, § 2, derde lid, is opgebruikt.
De minister kan op voorstel van het VEKA nadere regels vastleggen om het totale steunpercentage en de te realiseren CO2-besparing te berekenen.
Het totaal van de uit te betalen steun voor nuttige-groenewarmte-installaties als vermeld in artikel 7.4.1, § 1, eerste lid, 1°, en de energie-efficiënte stadsverwarming, vermeld in artikel 7.4.1, § 1, eerste lid, 3°, met een ontwerptoevoertemperatuur aan productiezijde als vermeld in paragraaf 1, vierde lid, 13°, van minder dan 70° C, inclusief andere financiële ondersteuningsmaatregelen, is niet hoger dan de volgende percentages:
1° 65% van de in aanmerking komende kosten voor kleine ondernemingen;
2° 55% van de in aanmerking komende kosten voor middelgrote ondernemingen;
3° 45% van de in aanmerking komende kosten voor grote ondernemingen;
4° 65% van de in aanmerking komende kosten voor andere aanvragers.
Het totaal van de uit te betalen steun voor installaties als vermeld in rartikel 7.4.1, § 1, eerste lid, 2°, en de energie-efficiënte stadsverwarming of -koeling, vermeld in artikel 7.4.1, § 1, eerste lid, 3°, met een ontwerptoevoertemperatuur aan productiezijde als vermeld in paragraaf 1, vierde lid, 13°, van 70° C of hoger, inclusief andere financiële ondersteuningsmaatregelen, is niet hoger dan de volgende percentages:
1° 50% van de in aanmerking komende kosten voor kleine ondernemingen;
2° 40% van de in aanmerking komende kosten voor middelgrote ondernemingen;
3° 30% van de in aanmerking komende kosten voor grote ondernemingen;
4° 50% van de in aanmerking komende kosten voor andere aanvragers.
Projecten waarbij de aangevraagde steun hoger ligt, komen niet in aanmerking voor ondersteuning.
De in aanmerking komende kosten zijn de extra investeringskosten van de installatie ten opzichte van de investeringskosten van een referentie-installatie zonder de exploitatiekosten en -baten in rekening te nemen. In afwijking daarvan zijn voor energie-efficiënte stadsverwarming of -koeling de in aanmerking komende kosten de investeringskosten. De minister kan op voorstel van het VEKA nadere regels vastleggen om die extra investeringskosten te berekenen en kan op voorstel van het VEKA vastleggen wat de referentie-installatie is. De kostprijs van de referentie-installatie indien van toepassing moet worden aangetoond door middel van een stavingsstuk opgesteld door een onafhankelijke partij. Het VEKA bepaalt de vorm van het stavingsstuk en de onafhankelijkheid van de onafhankelijke partij ten opzichte van de aanvrager van de steun. De minister kan op voorstel van het VEKA nader regelen voor welke delen van een installatie of van projecten, die onderhevig zijn aan artikel 7.4.1 § 1, tweede lid, conform dit besluit geen groenestroomcertificaten of warmte-krachtcertificaten werden toegekend, worden toegekend, zullen worden toegekend of kunnen worden toegekend, en die dus in aanmerking komen om de in aanmerking komende kosten te bepalen.
Investeringen die in aanmerking komen voor ondersteuning in het kader van het besluit van de Vlaamse Regering van 19 april 2024 tot toekenning van steun aan ondernemingen voor ecologie-uitgaven en de uitvoeringsbepalingen van dat besluit, komen niet in aanmerking voor de steun conform artikel 7.4.1, § 1.
Het VEKA betekent aan de aanvrager zijn principebeslissing over de al dan niet toekenning van de steun.
Het VEKA houdt een databank bij van alle voor ondersteuning goedgekeurde projecten met de maximaal toe te kennen steun.
```

### flemish-energy-decree-2010 p-8a180f9bb0d2590403c6fe85 (context by lk-730db064-3e17-4469-ba9f-21ea6cff0e97)

```text
§ 5. Het VEKA kan via een controle ter plaatse van de installatie of de energie-efficiënte stadsverwarming of -koeling, de meterstanden en het register nagaan en controleren of voldaan is aan de voorwaarden voor de toekenning van de steun, vermeld in deze afdeling.
In al de volgende gevallen kan het VEKA beslissen om de steun niet toe te kennen of beslissen om de steun terug te vorderen binnen tien jaar na de ingebruikname van de installatie of de energie-efficiënte stadsverwarming of -koeling:
1° het VEKA wordt de toegang tot de installatie of de energie-efficiënte stadsverwarming of -koeling geweigerd;
2° het VEKA stelt vast dat niet is voldaan aan de voorwaarden, vermeld in dit besluit;
3° het VEKA stelt energiefraude vast bij de opneming van de meetgegevens of het invullen van het brandstofregister.
De steungerechtigde meldt onmiddellijk al de volgende wijzigingen aan het VEKA:
1° alle wijzigingen die ervoor kunnen zorgen dat niet langer voldaan wordt aan de voorwaarden voor toekenning van de steun;
2° alle wijzigingen die een invloed kunnen hebben op het bedrag van de toe te kennen steun;
3° iedere wijziging met betrekking tot de natuurlijke persoon of rechtspersoon waaraan de steun toegekend moet worden;
4° alle wijzigingen ten opzichte van de principebeslissing van het VEKA.
Als een wijziging als vermeld in het derde lid, 2° en 4°, wordt gemeld aan het VEKA, legt de steungerechtigde een nieuw keuringsverslag voor als vermeld in paragraaf 1. Bij de voormelde wijzigingen kan het VEKA de beslissing tot toekenning van steun wijzigen.
```

### flemish-energy-decree-2010 p-722b347ab2bea0755faa7ce6 (cited by lk-730db064-3e17-4469-ba9f-21ea6cff0e97)

```text
§ 6. De bankwaarborg, vermeld in artikel 7.4.3, § 3, twaalfde lid, wordt in zijn geheel vrijgegeven na de aanvraag tot uitbetaling bij het VEKA en nadat het uit te betalen steunbedrag, bepaald conform artikel 7.4.3, § 3, elfde lid, uitbetaald is
conform paragraaf 3.
In al de volgende gevallen wordt de bankwaarborg uitgewonnen:
1° het project voldoet niet aan de voorwaarden, vermeld in artikel 7.4.3, § 4, eerste lid, van dit besluit;
2° het geïnstalleerd vermogen is kleiner dan het vermogen dat vermeld is in de steunaanvraag;
3° de aanvrager trekt zijn steunaanvraag in na de betekening van de principebeslissing door het VEKA, vermeld in artikel 7.4.3, § 3, negende lid, van dit besluit;
4° de aanvrager maakt het voorwerp uit van een beslissing tot terugvorderen van toegekende steun als vermeld in artikel 1, lid 4, a), van de Algemene Groepsvrijstellingsverordening, die niet is betwist of die heeft geleid tot een rechterlijke veroordeling tot terugbetaling;
5° de financiële steun, vermeld in artikel 7.4.3, §1, tweede lid, 4°, derde lid, 3°, en vierde lid, 2°, is hoger dan in de berekening van de kostenefficiëntie, vermeld in artikel 7.4.3, §3, eerste lid, 1°.
De inkomsten uit de uitwinning van de bankwaarborg, vermeld in het tweede lid, worden toegewezen aan het Energiefonds.
```

### flemish-energy-decree-2010 p-f66248d80e4ba9221b6ed8b2 (context by lk-730db064-3e17-4469-ba9f-21ea6cff0e97)

```text
§ 1. Onder de voorwaarden, vermeld in verordening (EU) 2023/2831 en in dit besluit verleent het VEKA, binnen de perken van de middelen die daarvoor beschikbaar zijn in het Energiefonds en tot het budget is opgebruikt, een premie voor de plaatsing van warmte-krachtinstallaties met een bruto nominaal vermogen tot en met 10 kWe die biogas verbranden.
De premie wordt alleen toegekend voor warmte-krachtinstallaties die biogas verbranden die voldoen aan de voorwaarden, zoals vermeld in artikel 6.2.3, eerste lid.
De premie kan niet worden gecumuleerd met andere investeringssteun of groenestroomcertificaten, warmtekrachtcertificaten of groenewarmtecertificaten van de Vlaamse overheid voor dezelfde investering. Cumulatie met waarborgen verleend door de Vlaamse overheid of ecologiesteun voor dezelfde investering is wel toegestaan mits het totale bedrag aan de-minimissteun dat aan de betrokken onderneming wordt verleend niet hoger ligt dan 300.000 euro over een periode van drie belastingjaren.
Zowel ondernemingen, natuurlijke personen als niet-commerciële instellingen en publiekrechtelijke rechtspersonen komen in aanmerking.
```

### flemish-energy-decree-2010 p-b2c7b3ba44feb0ea47af2905 (context by lk-730db064-3e17-4469-ba9f-21ea6cff0e97)

```text
Wanneer een verslaggever die conform artikel 13.4.7/1, § 1, eerste lid van het Energiedecreet van 8 mei 2009 door het VEKA verplicht werd om binnen een door het agentschap vastgestelde termijn te slagen op een door of namens het VEKA georganiseerd examen, binnen die voormelde termijn niet slaagt, wordt hij automatisch geschorst, wordt hem de toegang ontzegd tot de energieprestatiedatabank en heeft deze geschorste verslaggever enkel leesrecht in de energieprestatiedatabank wat betreft de door hem opgemaakte startverklaringen en EPB-aangiftes. Deze geschorste verslaggever krijgt pas weer toegang tot de energieprestatiedatabank als hij slaagt voor een door of namens het VEKA georganiseerd examen.
Gedurende de periode dat het VEKA een verslaggever conform artikel 13.4.7/1, § 1, tweede lid van het Energiedecreet van 8 mei 2009 schorst, wordt hem de toegang ontzegd tot de energieprestatiedatabank en heeft de geschorste verslaggever enkel leesrecht in de energieprestatiedatabank wat betreft de door hem opgemaakte startverklaringen en EPB-aangiftes. Als het VEKA beslist om een verslaggever te schorsen wegens kennelijke onbekwaamheid of inbreuken op de regelgeving betreffende de opmaak van de EPB-aangifte, krijgt die verslaggever pas weer toegang tot de energieprestatiedatabank na het uitzitten van de schorsing en als hij slaagt voor een door of namens het VEKA georganiseerd examen.
Als het VEKA beslist om de erkenning in te trekken, dan wordt de verslaggever de toegang tot de energieprestatiedatabank definitief ontzegd. Hij behoudt evenwel leesrecht in de energieprestatiedatabank wat betreft de door hem opgemaakte startverklaringen en EPB-aangiftes.
```

### flemish-energy-decree-2010 p-5024d1978117cef6496a2636 (cited by lk-730db064-3e17-4469-ba9f-21ea6cff0e97)

```text
§ 1. Voor projecten met betrekking tot de ondersteuning van nuttige groene warmte waarvoor op 20 maart 2020 de termijnen, vermeld in artikel 7.4.3, § 4, nog niet verstreken zijn en waarvan de ingebruikname conform artikel 7.4.3, § 4, eerste lid, 3° in het jaar 2020 of 2021 moet plaatsvinden, worden die termijnen geschorst voor de periode van 20 maart 2020 tot en met 17 juli 2020. De minister kan die schorsing echter driemaal met een maand verlengen.
```

### flemish-energy-decree-2010 p-2c34c1107deda2d4019298fd (context by lk-730db064-3e17-4469-ba9f-21ea6cff0e97)

```text
§ 2. Voor projecten met betrekking tot de ondersteuning van restwarmte waarvoor op 20 maart 2020 de termijnen, vermeld in artikel 7.5.3, § 4, nog niet verstreken zijn en waarvan de ingebruikname conform artikel 7.5.3, § 4, eerste lid, 3° in het jaar 2020 of 2021 moet plaatsvinden, worden die termijnen geschorst voor de periode van 20 maart 2020 tot en met 17 juli 2020. De minister kan die schorsing echter driemaal met een maand verlengen.
```

### flemish-energy-decree-2010 p-c3d2eca10b64c0d821bc1560 (context by lk-73c9c4ea-8fe3-4f3c-a440-fe5dc3d4e5f6)

```text
§ 6. De minister kan nadere regels vastleggen om het plaatsgebrek, vermeld in paragrafen 2, 3 en 4 van dit artikel, vast te stellen.
```

### flemish-energy-decree-2010 p-73c9c4ea8fe3bf3ca440fe5d (cited by lk-73c9c4ea-8fe3-4f3c-a440-fe5dc3d4e5f6)

```text
§ 1. De verbruiksmeters voor het warmte-, koelings- of warmwaterverbruik die geplaatst worden ter uitvoering van artikel 4/1.2.2, §1 en § 3, van het Energiedecreet van 8 mei 2009, moeten voldoen aan de eisen, vermeld in het koninklijk besluit van 15 april 2016 betreffende meetinstrumenten.
De verbruiksmeters zijn meters van het integrale type: ze zijn uitgerust met een elektronische rekeneenheid die de numerieke integratie uitvoert van het gemeten waterdebiet en het verschil in watertemperatuur tussen de vertrek- en retourleiding.
De maximaal toelaatbare fout van de verbruiksmeter moet voldoen aan nauwkeurigheidsklasse 2 voor thermische energiemeters, bepaald conform de regels, vermeld in het koninklijk besluit van 15 april 2016 betreffende meetinstrumenten.
Bij warmwatervoorziening vanuit een warmtenet of een centrale bron die verschillende gebouwen of verschillende verbruikers binnen één gebouw bedient, kan het individueel warmwaterverbruik, in afwijking van het eerste, tweede en derde lid, gemeten worden met een watermeter op voorwaarde dat het totaal van het verbruik voor warm water van de eenheden waar een watermeter wordt gebruikt centraal gemeten wordt met een verbruiksmeter voor het warm waterverbruik van het integrale type, die voldoet aan de vereisten gesteld in het eerste, tweede en derde lid. De watermeter moet voldoen aan de vereiste nauwkeurigheidsklasse, vermeld in het koninklijk besluit van 15 april 2016 betreffende meetinstrumenten.
§ 1/1. Elke nieuwe verbruiksmeter is uitgerust met een voorziening waarmee de gemeten hoeveelheden zowel ter plaatste als op afstand uitgelezen kunnen worden. Elke bestaande verbruiksmeter dient ten laatste op 1 januari 2027 op afstand uitleesbaar gemaakt of vervangen te worden door een verbruiksmeter die op afstand uitleesbaar is.
Elke nieuwe warmtekostenverdeler, die na 25 oktober 2020 geïnstalleerd wordt, is uitgerust met een voorziening waarmee de gemeten hoeveelheden zowel ter plaatse als op afstand uitgelezen kunnen worden. Elke bestaande warmtekostenverdeler dient ten laatste op 1 januari 2027 op afstand leesbaar gemaakt of vervangen te worden door een verbruiksmeter die op afstand uitleesbaar is.
Voor het uitlezen van op afstand uitleesbare verbruiksmeters en warmtekostenverdelers is geen toegang tot afzonderlijke appartementen en eenheden nodig.
```

### flemish-energy-decree-2010 p-e7e4da46093cc1883d3b01d1 (context by lk-73c9c4ea-8fe3-4f3c-a440-fe5dc3d4e5f6)

```text
§ 2. Waar verbruiksmeters voor het warmte-, koelings- of warmwaterverbruik of warmtekostenverdelers worden geïnstalleerd, moeten ze continu werken en correct worden onderhouden en wordt minstens elke tien jaar geverifieerd of voldaan is aan de technische specificaties van het product wat betreft de nauwkeurigheid van de meting. Deze verificatie kan gebeuren met steekproeven. Als vastgesteld wordt dat een verbruiksmeter of warmtekostenverdeler niet meer voldoet aan de in paragraaf 1 vermelde technische specificaties, wordt die vervangen door een verbruiksmeter of warmtekostenverdeler die op afstand uitleesbaar is en voldoet aan de technische specificaties.
```

### flemish-energy-decree-2010 p-c3c4d3cf7f8877ba29ba2831 (context by lk-73c9c4ea-8fe3-4f3c-a440-fe5dc3d4e5f6)

```text
De EPB-eisen zijn niet van toepassing voor gebouwen waarvoor een omgevingsvergunning voor stedenbouwkundige handelingen voor bepaalde duur, met toepassing van artikel 68, tweede lid, van het decreet van 25 april 2014 betreffende de omgevingsvergunning verleend wordt en voor zover de totale duur van die omgevingsvergunning van bepaalde duur twee jaar niet overschrijdt.
```

### flemish-energy-decree-2010 p-e771738d0b44dd7e21f5c1ff (cited by lk-73c9c4ea-8fe3-4f3c-a440-fe5dc3d4e5f6)

```text
In afwijking van artikel 3/1.2.1, § 1, van dit besluit wordt in bestaande gebouwen waar uiterlijk op 31 december 2016 al individuele meters voor het warmte-, koelings- of warmwaterverbruik zijn geplaatst die, bij de plaatsing, voldeden aan de op dat moment geldende vereisten van het koninklijk besluit van 13 juni 2006 betreffende meetinstrumenten of het koninklijk besluit van 15 april 2016 betreffende meetinstrumenten, alleen overgegaan tot vervanging als de verbruiksmeters niet meer voldoen aan de vereiste nauwkeurigheidsklasse, vermeld in respectievelijk het koninklijk besluit van 13 juni 2006 betreffende meetinstrumenten of het koninklijk besluit van 15 april 2016 betreffende meetinstrumenten. In dat geval is artikel 3/1.2.1, § 1, van overeenkomstige toepassing op de vervanging van de verbruiksmeters.
```

### flemish-energy-decree-2010 p-6f88fd5d654ada81ddcce2a7 (context by lk-73c9c4ea-8fe3-4f3c-a440-fe5dc3d4e5f6)

```text
Artikel 3/1.1.1 is van overeenkomstige toepassing op nieuwbouw appartementengebouwen en op nieuwbouw multifunctionele gebouwen waarvan de stedenbouwkundige vergunning is aangevraagd of de melding is gedaan uiterlijk op 31 december 2016, en die pas na de datum van inwerkingtreding van dit artikel in gebruik worden genomen.
```

### flemish-energy-decree-2009 p-df7bd9f546d80b2727483208 (context by lk-73c9c4ea-8fe3-4f3c-a440-fe5dc3d4e5f6)

```text
§ 2. De Vlaamse Regering kan de voorwaarden bepalen waaraan de koude- of warmtenetbeheerder of de beheerder van een centrale bron, die verschillende gebouwen of verschillende verbruikers binnen één gebouw bedient, moet voldoen om een dergelijk warmte- of koudenet of een bron te mogen uitbaten.
```

### flemish-energy-decree-2009 p-cea414bdd86ab9f6363d5af7 (cited by lk-73c9c4ea-8fe3-4f3c-a440-fe5dc3d4e5f6)

```text
§ 3. De warmte- of koudenetbeheerder of de beheerder van een centrale bron die verschillende gebouwen of verschillende verbruikers binnen één gebouw bedient, zorgt ervoor dat in appartementsgebouwen en multifunctionele gebouwen met een centrale verwarmings- of koelingsbron of met levering vanuit zijn warmte- of koudenet of zijn centrale bron individuele verbruiksmeters geïnstalleerd worden om het warmte- of koelingsverbruik of het warmwaterverbruik voor iedere eenheid te meten.
De Vlaamse Regering kan uitzonderingen bepalen voor multifunctionele gebouwen en voor de gevallen waarin het technisch niet haalbaar of niet kostenefficiënt is om een dergelijke meter te installeren. De Vlaamse Regering bepaalt aan welke voorwaarden de meters moeten voldoen. De partijen die via dit decreet en de uitvoeringsbesluiten ervan toegang krijgen tot de gegevens van de meters, zorgen ervoor dat de dataveiligheid op elk moment gegarandeerd wordt en dat voldaan wordt aan de de regelgeving over de bescherming van natuurlijke personen bij de verwerking van persoonsgegevens.
De Vlaamse Regering bepaalt nadere regels voor de transparante en accurate berekening van het individuele verbruik en voor de verdeling van de kosten van het thermische of warmwaterverbruik voor:
1° warm water voor huishoudelijk gebruik;
2° warmte uit de installatie van het gebouw voor de verwarming van de gemeenschappelijke ruimten, wanneer trappenhuizen en gangen voorzien zijn van radiatoren;
3° de verwarming of koeling van appartementen.
```

### flemish-energy-decree-2009 p-7e65f209c2a3d0345de9a3cd (context by lk-73c9c4ea-8fe3-4f3c-a440-fe5dc3d4e5f6)

```text
De Vlaamse Regering, de diensten van de Vlaamse overheid, en de lokale besturen koppelen hun financiële steunmaatregelen voor verbeteringen van de energie-efficiëntie in het kader van de renovatie van gebouwen aan de beoogde of verwezenlijkte energiebesparing zoals bepaald op basis van een of meer van de volgende criteria:
1° de energieprestatie van de apparatuur die of het materiaal dat voor de renovatie wordt gebruikt, waarbij de apparatuur of het materiaal dat voor de renovatie is gebruikt, dient te worden geïnstalleerd door een installateur met het desbetreffende niveau van certificering of kwalificatie;
2° standaardwaarden voor de berekening van energiebesparingen in gebouwen;
3° de verwezenlijkte verbetering ten gevolge van de renovatie, door de vóór en na de renovatie afgegeven energieprestatiecertificaten met elkaar te vergelijken;
4° de resultaten van een energieaudit;
5° de resultaten van een andere relevante, transparante en proportionele methode die de verbetering in energieprestatie aantoont.
```

### flemish-energy-decree-2009 p-7d1964f3f18952dc3ff0159f (context by lk-73c9c4ea-8fe3-4f3c-a440-fe5dc3d4e5f6)

```text
Voor projecten die op 20 maart 2020 over een geldige startdatum beschikken en waarvan die startdatum in 2020 of 2021 vervalt, wordt de geldigheidsduur van de startdatum die van toepassing is op het project, geschorst voor de periode van 20 maart 2020 tot en met 17 juli 2020. De Vlaamse Regering kan de periode van die schorsing driemaal met een maand verlengen.
In afwijking van het eerste lid kan de Vlaamse Regering, op aanvraag van de projectontwikkelaar, voor projecten die op 20 maart 2020 over een geldige startdatum beschikken en waarvan die startdatum vanaf 1 januari 2022 vervalt, de geldigheidsduur van de startdatum die op het project van toepassing is, schorsen voor de periode van 20 maart 2020 tot en met 17 juli 2020, op voorwaarde dat de projectontwikkelaar kan aantonen dat het project niet binnen die geldigheidsduur kan worden verwezenlijkt wegens een overmachtsituatie die te wijten is aan COVID-19.
Als de Vlaamse Regering beslist om de schorsing van de geldigheidsduur van de startdatum, overeenkomstig het eerste lid, tweede zin, te verlengen, dan wordt de schorsing, toegekend overeenkomstig het tweede lid, met dezelfde termijn verlengd.
```

### flemish-energy-decree-2009 p-b0d8a27097b5c488699aacb5 (cited by lk-73c9c4ea-8fe3-4f3c-a440-fe5dc3d4e5f6)

```text
§ 1. Als de verwarming, de koeling of de warmwatervoorziening van een gebouw geleverd wordt door een warmte- of koudenet of door een centrale bron die verschillende gebouwen bedient, wordt een warmtemeter of een warmwatermeter geïnstalleerd bij de warmtewisselaar of het leveringspunt. De Vlaamse Regering kan de voorwaarden en de nadere regels bepalen voor de verwarming, de koeling of de warmwatervoorziening van een gebouw door een warmte- of koudenet of door een centrale bron die verschillende gebouwen bedient.
```

### flemish-energy-decree-2010 p-c319013667099c50f903faae (context by lk-744ef2be-cb57-4b79-85b0-dc53ee26afa6, lk-8c478bf9-9bc3-43ea-b4e3-752bd0f339a9)

```text
§ 3. Het VEKA is belast met de uitbetaling van de vergoedingen, vermeld in paragraaf 2. De minister kan nadere regels vastleggen voor de aanvraag- en uitbetalingsprocedure.
```

### flemish-energy-decree-2010 p-ee67e4354e0f76be758f07e9 (cited by lk-744ef2be-cb57-4b79-85b0-dc53ee26afa6, lk-8c478bf9-9bc3-43ea-b4e3-752bd0f339a9)

```text
§ 4. Elke warmte- of koudeleverancier en elke warmte- of koudenetbeheerder bezorgt tegen uiterlijk 1 maart van het daaropvolgende jaar aan het VEKA een overzicht van de in het voorgaande jaar daadwerkelijk gemaakte kosten voor de uitvoering van de openbaredienstverplichtingen, ingesteld door of krachtens de artikelen 4/1.1.4, 4/1.1.5, 4/1.1.6, eerste lid, 2° en 3°, en 6.2.2, van het Energiedecreet van 8 mei 2009. Indien dat bedrag lager is dan het bedrag dat zij overeenkomstig paragraaf 2, derde lid ontving, dan wordt het verschil door die betrokken warmte- of koudeleverancier of warmte- of koudenetbeheerder tegen uiterlijk 1 mei aan het Energiefonds teruggestort.
```

### flemish-energy-decree-2010 p-8e1208628f62511d7680e9f2 (cited by lk-744ef2be-cb57-4b79-85b0-dc53ee26afa6, lk-8c478bf9-9bc3-43ea-b4e3-752bd0f339a9)

```text
§ 5. De financiering van de openbare dienstverplichtingen, ingesteld door of krachtens de artikelen 4/1.1.4, 4/1.1.5, 4/1.1.6, eerste lid, 2° en 3°, en 6.2.2, van het Energiedecreet van 8 mei 2009 wordt op 1 januari 2021 via het energiefonds stopgezet. Voorafgaand aan de stopzetting evalueert de minister de financiering van de openbaredienstverplichting. De resultaten van die evaluatie worden meegedeeld aan de Vlaamse Regering.
```

### flemish-energy-decree-2010 p-51493c367852848383c309ef (context by lk-744ef2be-cb57-4b79-85b0-dc53ee26afa6, lk-8c478bf9-9bc3-43ea-b4e3-752bd0f339a9)

```text
§ 1. De kosten voor de openbaredienstverplichtingen, opgelegd door of krachtens de artikelen 4/1.1.4, 4/1.1.5, 4/1.1.6, en 6.2.2 van het Energiedecreet van 8 mei 2009, waaronder de kosten van de verplichtingen die de vergoedingen overschrijden, zijn een financiële openbaredienstverplichting voor de warmte- of koudeleveranciers en de warmte- of koudenetbeheerders.
```

### flemish-energy-decree-2010 p-e9ac08f82cb05878057ae6ff (cited by lk-744ef2be-cb57-4b79-85b0-dc53ee26afa6, lk-8c478bf9-9bc3-43ea-b4e3-752bd0f339a9)

```text
§ 2. Voor de uitvoering van de openbaredienstverplichtingen, ingesteld door of krachtens de artikelen 4/1.1.4, 4/1.1.5, 4/1.1.6, eerste lid, 2° en 3°, en 6.2.2, van het Energiedecreet van 8 mei 2009, wordt vanaf kalenderjaar 2019 een vergoeding toegekend aan de warmte- of koudeleveranciers en voor warmte- of koudenetbeheerders.
De minister bepaalt jaarlijks het maximale bedrag van de totale vergoeding voor alle warmte- of koudeleveranciers en voor alle warmte- of koudenetbeheerders, vermeld in het eerste lid, op basis van de middelen uit het Energiefonds die daarvoor beschikbaar gesteld zijn.
De minister bepaalt jaarlijks het maximale bedrag van de vergoeding per warmte- of koudeleverancier en per warmte- of koudenetbeheerder, vermeld in het eerste lid, door de daarvoor op het Energiefonds beschikbare middelen, te vermenigvuldigen met het aandeel van respectievelijk de betrokken warmte- of koudeleverancier of warmte- of koudenetbeheerder in het geheel van huishoudelijke afnemers en van huishoudelijke afnamepunten van thermische energie die op 31 december van het voorgaande jaar aangesloten zijn op de warmte- en koudennetten. De vergoeding wordt afgetopt op 10 euro per respectievelijk huishoudelijke afnemer van thermische energie of huishoudelijke afnamepunt voor thermische energie.
```

### flemish-energy-decree-2010 p-856626224e610fcbbbd47ee6 (context by lk-744ef2be-cb57-4b79-85b0-dc53ee26afa6, lk-8c478bf9-9bc3-43ea-b4e3-752bd0f339a9)

```text
Voor projecten die gebruikmaken van biogas of biomassa met een startdatum vanaf 1 januari 2020, wordt een maximaal aantal toe te kennen groenestroomcertificaten opgenomen in de beslissing van het VEKA, vermeld in artikel 6.1.2, § 2, van dit besluit. Dit maximaal aantal wordt berekend door de volgende factoren te vermenigvuldigen met elkaar:
1° de bandingfactor die van toepassing is;
2° het bruto nominaal elektrisch vermogen van de installatie in MWe * G * (1-EVGSC). De parameters G (groenfactor) en EVGSC worden daarbij overgenomen voor de representatieve projectcategorie en de startdatum in kwestie, vermeld in het definitieve rapport van het VEKA voor de berekening van de onrendabele toppen en de bandingfactoren, vermeld in artikel 6.2/1.5, § 2, van dit besluit, of uit de definitieve berekening van de betreffende onrendabele top, vermeld in artikel 6.2/1.7 van dit besluit;
3° een van de volgende vollasturen:
a) het aantal vollasturen voor de representatieve projectcategorie en de startdatum in kwestie, vermeld in het definitieve rapport van het VEKA voor de berekening van de onrendabele toppen en de bandingfactoren, vermeld in artikel 6.2/1.5, § 2, van dit besluit;
b) het aantal vollasturen dat toegepast wordt voor de berekening van de betreffende onrendabele top, vermeld in artikel 6.2/1.7 van dit besluit;
4° het aantal jaren, gelijkgesteld aan vijftien jaar voor de projecten in de representatieve projectcategorie in kwestie, vermeld in artikel 6.2/1.2 of in de betreffende projectcategorie met specifieke onrendabele top vermeld in artikel 6.2/1.7 van dit besluit.
Het VEKA controleert bij de maandelijkse berekening van het aantal groenestroomcertificaten dat wordt toegekend, dat het maximaal aantal groenestroomcertificaten niet overschreden wordt.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-1dec4f426eea355038b59452 (context by lk-7bfcc303-f178-4180-a70f-15952a771642)

```text
Art. 14. In artikel 6.4.1/1/4 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 18 september 2020 en vervangen bij het besluit van de Vlaamse Regering van 18 december 2020, worden de volgende wijzigingen aangebracht:
1° in § 1 wordt tussen het vijfde en het zesde lid een lid ingevoegd, dat luidt als volgt:
"De aanvraag van de uitbetaling van de premie wordt ingediend uiterlijk binnen twaalf maanden na het verstrijken van de termijn van vijf jaar, vermeld in het vierde lid."
2° in § 3, tweede lid, wordt een punt 4° toegevoegd dat luidt als volgt:
"4° de aanvraag van de premie voor de met betrekking tot de op de eindfactuur, vermeld in punt 2°, gedane investeringen wordt ingediend voor 1 juli 2022.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-dda06e328736e0f20ec97cec (cited by lk-7bfcc303-f178-4180-a70f-15952a771642)

```text
Art. 15. In artikel 6.4.1/1/5 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 9 juli 2021, wordt tussen het derde en het vierde lid een lid ingevoegd, dat luidt als volgt:
"De premie, vermeld in het eerste lid, kan alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-3db2f3bea7950706818ca601 (context by lk-7bfcc303-f178-4180-a70f-15952a771642)

```text
Art. 16. Artikel 6.4.1/2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 september 2011 en gewijzigd bij de besluiten van de Vlaamse Regering van 29 november 2013 en 18 september 2020, wordt vervangen door wat volgt:
"Art. 6.4.1/2. Bij woongebouwen in gedwongen mede-eigendom waarvoor een vereniging van mede-eigenaars is opgericht komen de premies, vermeld in artikel 6.4.1/1 en artikel 6.4.1/1/1, toe aan:
1° de vereniging van mede-eigenaars, voor werkzaamheden aan gemeenschappelijke delen, waarbij de in artikel 6.4.1/1/1 vermelde maximumpremies per wooneenheid of niet-residentiële eenheid vermenigvuldigd worden met het aantal wooneenheden en niet-residentiële eenheden;
2° de individuele investeerder, voor werkzaamheden aan privatieve delen.
"In afwijking van het eerste lid, 2°, kan de vereniging van mede-eigenaars in geval van een gezamenlijke investering voor andere werkzaamheden dan de werkzaamheden, vermeld in artikel 6.4.1/1 en 6.4.1/1/1, met een gezamenlijke factuur en het schriftelijke akkoord van alle individuele investeerders, in hun naam en voor hun rekening, de premieaanvraag indienen.".
```

### flemish-energy-decree-2010 p-0b75e7832d44e4e17136701f (context by lk-7bfcc303-f178-4180-a70f-15952a771642)

```text
De minister kan nadere regels vaststellen betreffende de indeling van biogasinstallaties en verbrandingsinstallaties die gebruik maken van gemengde inputstromen, en legt het betreffende ministerieel besluit voorafgaand aan de ondertekening als mededeling voor aan de Vlaamse Regering.
Het VEKA gebruikt voor haar berekening de berekeningsmethodiek en de parameters, zoals bepaald in bijlage III/2.
Voor projecten die ook groenestroomcertificaten ontvangen, wordt eerst de onrendabele top en bandingfactor voor de toekenning van warmtekrachtcertificaten berekend zonder steun via de groenestroomcertificaten. Indien de onrendabele top niet volledig gedekt wordt door de toekenning van warmtekrachtcertificaten, wordt vervolgens de onrendabele top en bandingfactor voor de toekenning van groenestroomcertificaten berekend.
Een aanvraag om bijkomende representatieve projectcategorieën toe te voegen, kan ingediend worden bij het VEKA. Het VEKA stelt daarvoor een aanvraagformulier ter beschikking.
```

### flemish-energy-decree-2010 p-c8c22825c5901228700013bb (cited by lk-7bfcc303-f178-4180-a70f-15952a771642)

```text
De elektriciteitsdistributienetbeheerder geeft voor investeringen die zijn uitgevoerd en gefactureerd vanaf 1 januari 2021 tot en met 31 december 2024 een premie aan de investeerder in de installatie van apparaten die de bestaande apparatuur bij accumulatieverwarming, elektrische boilers en warmtepompen sturen om het eigenverbruik in bijna-realtime te verhogen, elektrische belastingen te verschuiven naar perioden waarin er een overvloed aan elektriciteit wordt geproduceerd of het energieverbruik van de afnemer te verminderen.
De premie bedraagt 50% van het factuurbedrag voor het sturingsapparaat, vermeld in het eerste lid, met een maximum van 400 euro.
Per EAN-code kan maximaal één premie, als vermeld in het eerste lid, worden toegekend.
De premie, vermeld in het eerste lid, kan alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties, vermeld in dit artikel moeten voldoen om in aanmerking te komen voor de premie, vermeld in het eerste lid.
```

### flemish-energy-decree-2010 p-bb395840a5aba82816657dca (context by lk-7bfcc303-f178-4180-a70f-15952a771642)

```text
Op initiatief en onder de verantwoordelijkheid van de exploitant stellen aanvaarde energiedeskundigen het energieplan en de energiestudie op. De exploitant stelt de energiedeskundigen alle nodige informatie ter beschikking en verleent de nodige medewerking.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-5dee4fb58c51edc71683b352 (context by lk-7bfcc303-f178-4180-a70f-15952a771642)

```text
Art. 49. Artikel 48 van dit besluit wordt opgeheven.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-e8e046a2d64c8cee7989f67d (cited by lk-7bfcc303-f178-4180-a70f-15952a771642)

```text
Art. 50. De volgende regelgevende teksten treden in werking op 1 juli 2022:
1° het decreet van 19 november 2021 tot wijziging van het Energiedecreet van 8 mei 2009 en de Vlaamse Codex Wonen van 2021;
2° dit besluit, met uitzondering van de artikelen 11 en 21, die in werking treden op een datum die de minister, bevoegd voor de Energie, vaststelt en de artikelen 37, 38, 39, 40, 41 en 42 en 49 die in werking treden op een datum die de minister, bevoegd voor het woonbeleid, vaststelt.
(NOTA : Inwerkingtreding van artikel 37 ; 38 ; 39 ; 40 ; 41 ; 42 ; 49 vastgesteld op 01-07-2022 door MB 2022-06-28/02, art. 10)
```

### flemish-single-desk-premiums-decree-2022-02-04 p-fc021088388a47010cf84a45 (context by lk-7bfcc303-f178-4180-a70f-15952a771642)

```text
Art. 51. De Vlaamse minister, bevoegd voor de energie, en de Vlaamse minister, bevoegd voor het woonbeleid, zijn ieder wat hem of haar betreft, belast met de uitvoering van dit besluit.
```

### flemish-energy-decree-2010 p-062ea6898ae290ef6a331717 (context by lk-8048817a-c9b4-48ef-9994-c50111bec685)

```text
§2. De premies, vermeld in artikel 6.4.1/1 en 6.4.1/5, worden alleen verleend aan gebouwen, vermeld in deze onderafdeling, die voldoen aan een van de volgende voorwaarden:
1° ze zijn vóór 1 januari 2006 aangesloten op het elektriciteitsdistributienet;
2° de eerste ingebruikneming ervan dateert volgens de meest recente gegevens van de Federale Overheidsdienst Financiën van vóór 1 januari 2006.
Een herbouw, vermeld in artikel 1.1.1, 47/2°, komt niet in aanmerking voor de premies, vermeld in artikel 6.4.1/1, artikel 6.4.1/1/4 en artikel 6.4.1/5.
De premies, vermeld in artikel 6.4.1/1/1, 6.4.1/1/2 en 6.4.1/5/1, worden alleen verleend aan de gebouwen, vermeld in deze afdeling, die voldoen aan een van de volgende voorwaarden:
1° ze zijn aangesloten op het elektriciteitsdistributienet vóór 1 januari 2014;
2° de omgevingsvergunning voor stedenbouwkundige handelingen is meer dan vijf jaar voor de datum van de eindfactuur verleend en het gebouw voldoet, als dat van toepassing is, aan de EPB-eisen die erop van toepassing zijn of de administratieve geldboete voor het niet-voldoen aan de EPB-eisen zoals vermeld in artikel 13.4.6 van het Energiedecreet van 8 mei 2009 bedraagt minder dan 250 euro.
```

### flemish-energy-decree-2010 p-ca73309b2420e30882c78401 (cited by lk-8048817a-c9b4-48ef-9994-c50111bec685)

```text
§3. De premies, vermeld in artikel 6.4.1/1, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd.
De premies, vermeld in artikel 6.4.1/5, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd.
Gedurende een periode van vijf jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1 en 6.4.1/5, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw.
Gedurende een periode van tien jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1/1 en 6.4.1/5/1, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw.
```

### flemish-energy-decree-2010 p-548792c22869b91fb5037903 (context by lk-8048817a-c9b4-48ef-9994-c50111bec685)

```text
§4. De elektriciteitsdistributienetbeheerders kennen aan investeerders in andere gebouwen dan premiewoningen, woongebouwen of collectieve woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan hun net, de premies, vermeld in artikel 6.4.1/5, 6.4.1/5/1 en 6.4.1/5/2, § 1, § 2 en § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De elektriciteitsdistributienetbeheerders kennen aan investeerders in gebouwen in het Vlaamse Gewest die aangesloten zijn op privédistributienetten, vermeld in artikel 4.7.1, § 2, eerste lid, 1°, van het Energiedecreet van 8 mei 2009, de premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, toe. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De beheerder van het plaatselijk vervoernet van elektriciteit kent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan zijn net, de premies, vermeld in artikel 6.4.1/5/2, § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-46045bb50572ae134e67d5df (context by lk-8048817a-c9b4-48ef-9994-c50111bec685)

```text
Artikel 35 en 53 zijn uitsluitend van toepassing op alle EPB-dossiers waarvoor op de datum van inwerkingtreding van artikel 53 de definitieve EPB-aangifte nog niet werd ingediend.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-af3bdf0dcf39ffa497ece9d5 (cited by lk-8048817a-c9b4-48ef-9994-c50111bec685)

```text
Art. 69. Artikel 48 treedt in werking op de dag van de bekendmaking ervan in het Belgisch Staatsblad.
Artikelen 31 en 42 treden in werking op 1 juli 2026.
Artikelen 43 tot en met 47 treden in werking op 1 september 2026.
Artikelen 17, 18 en 26 treden in werking op 1 januari 2027.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-737d3511083b71c08399e922 (context by lk-8048817a-c9b4-48ef-9994-c50111bec685)

```text
Art. 70. De Vlaamse minister, bevoegd voor de energie, en de Vlaamse minister, bevoegd voor het klimaat, zijn, ieder wat de eigen bevoegdheid betreft, belast met de uitvoering van dit besluit.
Brussel, 29 mei 2026.
De minister-president van de Vlaamse Regering,
M. DIEPENDAELE
De Vlaamse minister van Wonen, Energie en Klimaat, Toerisme en Jeugd,
H. BONTE
```

### flemish-energy-climate-amending-decree-2026-05-29 p-d4008760a7613849a8f92e98 (context by lk-8048817a-c9b4-48ef-9994-c50111bec685)

```text
Art. 65. Artikel 36 van het decreet van 27 februari 2026 houdende diverse bepalingen inzake energie en klimaat treedt in werking op 1 september 2026.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-1ba85ef08a11d2f6708239f4 (cited by lk-8048817a-c9b4-48ef-9994-c50111bec685)

```text
Art. 66. Artikel 6.4.1/5/2 en artikel 6.4.1/6 van het Energiebesluit van 19 november 2010, zoals van kracht op 31 december 2026, blijven van toepassing op de aanvragen op grond van artikel 6.4.1/5/2, § 1, § 2 en § 4 die zijn aangevraagd vóór 1 januari 2027.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-b4c1b17f3920475d6ff06b0f (context by lk-8048817a-c9b4-48ef-9994-c50111bec685)

```text
Art. 67. Artikel 7.4.4, § 1, eerste lid, laatste zin van het Energiebesluit van 19 november 2010, zoals van kracht vóór de datum van de inwerkingtreding van artikel 25, 2° van dit besluit, blijft van toepassing op projecten waarvoor de steunaanvragen voor de datum van de inwerkingtreding van artikel 25, 2° van dit besluit zijn ingediend.
```

### flemish-energy-decree-2010 p-6c7b806b5c9da7a25684c2b7 (context by lk-8048817a-c9b4-48ef-9994-c50111bec685)

```text
Aan de investeerder die een niet-commerciële instelling of coöperatieve vennootschap is en die daarvoor een aanvraag indient, worden premies verleend voor de volgende categorieën van energiebesparende werkzaamheden in andere bestaande gebouwen dan premiewoningen, woongebouwen en collectieve woongebouwen, of gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw, en die in het Vlaamse Gewest liggen voor zover men eigenaar is van het desbetreffende gebouw of er een zakelijk recht op gevestigd heeft en het gebouw bestemd is voor eigen gebruik:
1° een premie van 4 euro per m2 voor door een aannemer nieuw geplaatste dak- of zoldervloerisolatie, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 4,5 m2K/W bedraagt;
2° een premie van 5 euro per m2 voor door een aannemer nieuw geplaatste spouwmuurisolatie in een buitenmuur, op voorwaarde dat de gebruikte materialen, de plaatsingstechnieken en de plaatsers volledig voldoen aan de STS, vermeld in artikel 1, 1°, van het Koninklijk Besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificaties, voor de plaatsing van isolatie in spouwmuren;
3° een premie voor nieuwe isolatie die een aannemer aan de buitenkant van een buitenmuur heeft geplaatst, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 3 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie
premieaanvragen die vóór 1 juli 2025 zijn ingediend 30 euro per m2
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 15 euro per m2
4° een premie voor nieuwe isolatie die een aannemer aan de binnenkant van een buitenmuur heeft geplaatst, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 15 euro per m2 de uitgevoerde werkzaamheden worden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden, of de isolatiematerialen worden geplaatst door een aannemer waarvan op het ogenblik van de uitvoering minstens de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid voor de plaatsing van binnenmuurisolatie als vermeld in artikel 8.5.1, §1, 8°, van dit besluit. Als die aannemer niet beschikt over het certificaat van bekwaamheid voor de plaatsing van binnenmuurisolatie, vermeld in artikel 8.5.1, §1, 8°, van dit besluit, wordt de kwaliteitsvolle uitvoering gevalideerd door een persoon die beschikt over dat certificaat.
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 10 euro per m2
5° een premie van 6 euro per m2 voor door een aannemer nieuw geplaatste vloerisolatie op volle grond of nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt;
6° een premie van 16 euro per m2 voor door een aannemer nieuw geplaatste oppervlakte beglazing, op voorwaarde dat de nieuw geplaatste beglazing een warmtedoorgangscoëfficiënt U van maximaal 1,0 W/m2K heeft.
De premies, vermeld in het eerste lid, worden telkens begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw.
De premie voor nieuw geplaatste dak- of zoldervloerisolatie, vermeld in het eerste lid, 1°, wordt verhoogd met 8 euro per m2 als de plaatsing van de dak- of zoldervloerisolatie wordt voorafgegaan door de verwijdering van asbesthoudende dakbedekking of een asbesthoudend onderdak. De som van de premie, vermeld in het eerste lid, 1°, en de verhoging, vermeld in dit lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw. De verhogingen zijn van toepassing op eindfacturen vanaf 1 januari 2021 en aanvragen die vóór 1 juli 2025 zijn ingediend.
De premie voor nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, vermeld in het eerste lid, 3°, wordt verhoogd met 8 euro per m2 als de plaatsing van isolatie aan de buitenkant van een buitenmuur wordt voorafgegaan door de verwijdering van asbesthoudende gevelbekleding. De som van de premie, vermeld in het eerste lid, 3°, en de verhoging, vermeld in dit lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw. De verhogingen zijn van toepassing op eindfacturen vanaf 1 januari 2021 en aanvragen die vóór 1 juli 2025 zijn ingediend.
Opdat de verwijdering van asbest, vermeld in het derde en vierde lid, wordt beschouwd als voorafgaand aan de plaatsing van nieuwe isolatie, moet voldaan zijn aan de volgende voorwaarden:
1° ...;
2° de eindfactuur van de eerste investering is niet vroeger gedateerd dan 1 januari 2021.
In afwijking van het eerste lid, 3°, bedraagt de premie voor door een aannemer nieuw geplaatste isolatie aan de buitenkant van een buitenmuur 15 euro per m2 voor eindfacturen tot en met 31 december 2020. De premie is begrensd tot 40% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
```

### flemish-energy-decree-2010 p-d7f10e3f5ed7f7517edec9e2 (cited by lk-8048817a-c9b4-48ef-9994-c50111bec685)

```text
In afwijking van het eerste lid, 6°, bedraagt de premie voor door een aannemer nieuw geplaatste oppervlakte beglazing 8 euro per m2 voor eindfacturen tot en met 31 december 2020. De premie is begrensd tot 40% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, de producten en de gebouwschildelen, vermeld in het eerste, derde en vierde lid, of de uitvoerders van de werkzaamheden, respectievelijk de plaatsers van die werkzaamheden en producten moeten voldoen om in aanmerking te komen voor de premies, vermeld in het eerste lid, 1° tot en met 6°. De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties of de uitvoerders respectievelijk plaatsers van die werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de verhoogde premies, vermeld in het derde en vierde lid. De minister kan nadere regels bepalen voor de wijze waarop de asbestverwijdering kan worden aangetoond en kan de verhoogde isolatiepremies, vermeld in het derde en vierde lid koppelen aan het onderzoek van de haalbaarheid van een zonnedak. De minister kan bepalen welke investeringskosten in aanmerking komen voor de premies, vermeld in het eerste lid.
De premies, vermeld in dit artikel, kunnen uiterlijk tot 28 februari 2026 worden aangevraagd.
```

### flemish-energy-decree-2010 p-6dcf9f3166849e51f554d76b (context by lk-8048817a-c9b4-48ef-9994-c50111bec685)

```text
Aan de investeerder die daarvoor een aanvraag indient, worden de volgende premies verleend voor de volgende categorieën van energiebesparende werkzaamheden in andere bestaande gebouwen dan premiewoningen, woongebouwen of collectieve woongebouwen, of gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw, en die in het Vlaamse Gewest liggen voor zover men eigenaar is van het desbetreffende gebouw of er een zakelijk recht op gevestigd heeft en het gebouw bestemd is voor eigen gebruik:
1° een premie van 200 euro per m2 apertuuroppervlakte voor premieaanvragen die vóór 1 juli 2025 zijn ingediend voor een door een aannemer nieuw geplaatst thermisch zonnecollectorsysteem voor de productie van sanitair warm water, beperkt tot 20.000 euro per geplaatste installatie;
2° een premie voor een door een aannemer nieuw geplaatste warmtepomp, volgens de volgende criteria:
datum eindfactuur datum premieaanvraag type warmtepomp premie naargelang het elektrische compressorvermogen dan wel het geïnstalleerde gasvermogen, uitgedrukt in kW
/ / geothermische warmtepomp 1) tot en met 10 kW: 4000 euro
2) hoger dan 10 kW tot en met 25 kW: 4000 euro + 800 euro * (vermogen-10)
3) hoger dan 25 kW tot en met 45 kW: 16.000 euro + 600 euro (vermogen-25)
4) hoger dan 45 kW tot en met 60 kW: 28.000 euro + 400 euro * (vermogen-45)
5) hoger dan 60 kW tot en met 100 kW: 34.000 euro + 200 euro * (vermogen-60)
6) hoger dan 100 kW: 42.000 euro + 150 euro * (vermogen-100) met een maximum van 57.000 euro
tot en met 31 december 2021 / lucht-waterwarmtepomp 1) tot en met 10 kW: 1500 euro
2) hoger dan 10 kW tot en met 25 kW: 1500 euro + 300 euro * (vermogen-10)
3) hoger dan 25 kW tot en met 45 kW: 6000 euro + 230 euro (vermogen-25)
4) hoger dan 45 kW tot en met 60 kW: 10.600 euro + 160 euro * (vermogen-45)
5) hoger dan 60 kW tot en met 100 kW: 13.000 euro + 110 euro * (vermogen-60)
6) hoger dan 100 kW: 17.400 euro + 60 euro * (vermogen-100) met een maximum van 23.500 euro
vanaf 1 januari 2022 Tot en met 30 juni 2025 lucht-waterwarmtepomp 1) tot en met 10 kW: 3000 euro
2) hoger dan 10 kW tot en met 25 kW: 3000 euro + 600 euro * (vermogen-10)
3) hoger dan 25 kW tot en met 45 kW: 12.000 euro + 460 euro (vermogen-25)
4) hoger dan 45 kW tot en met 60 kW: 21.200 euro + 320 euro * (vermogen-45)
```

### flemish-energy-decree-2010 p-215ae05d9965497802c88c0a (context by lk-8048817a-c9b4-48ef-9994-c50111bec685)

```text
§ 7. In afwijking van paragraaf 1 tot en met 4 komen dossiers waarbij de omgevingsvergunning voor stedenbouwkundige handelingen werd aangevraagd vanaf de dag dat voor de werken en doelgroep die het voorwerp uitmaakt van deze premie een btw-verlaging van minder dan 21% in werking treedt, niet in aanmerking voor de sloop-en-heropbouwpremie indien zij op basis van de federale btw-wetgeving in aanmerking kunnen komen voor de btw-verlaging van minder dan 21% bij sloop en heropbouw.
```

### flemish-energy-decree-2010 p-893a202e173824c08b9cbd68 (cited by lk-8048817a-c9b4-48ef-9994-c50111bec685)

```text
§1. Aan de investeerder die daarvoor een aanvraag indient, worden premies verleend voor de volgende categorieën van energiebesparende werkzaamheden in bestaande premiewoningen, woongebouwen en collectieve woongebouwen of andere gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw, en die in het Vlaamse Gewest liggen:
1° een premie voor nieuwe dak- of zoldervloerisolatie die door een aannemer is geplaatst, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 4,5 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 4 euro/m2 /
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 8 euro/m2 begrensd op 100 m2
2° een premie voor nieuwe spouwmuurisolatie die door een aannemer in een buitenmuur is geplaatst. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 5 euro/m2 / de gebruikte materialen, de plaatsingstechnieken en de plaatsers voldoen volledig aan de STS, vermeld in artikel 1, 1°, van het koninklijk besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificaties, voor de plaatsing van isolatie in spouwmuren
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 5 euro/m2 de premies vermeld, in punt 2°, 3° en 4°, zijn samen begrensd op 100 m2
3° een premie voor nieuwe isolatie die door een aannemer aan de buitenkant van een buitenmuur is geplaatst, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 3 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 30 euro per m2 /
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 15 euro per m2 de premies, vermeld in punt 2°, 3° en 4°, zijn samen begrensd op 100 m2
4° een premie voor isolatie die een aannemer aan de binnenkant van een buitenmuur heeft geplaatst, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 15 euro per m2 / de uitgevoerde werkzaamheden worden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden, of de isolatiematerialen worden geplaatst door een aannemer waarvan op het ogenblik van de uitvoering de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid voor de plaatsing van binnenmuurisolatie als vermeld in artikel 8.5.1, §1, 8°, van dit besluit. Als die aannemer niet beschikt over het certificaat van bekwaamheid voor de plaatsing van binnenmuurisolatie, vermeld in artikel 8.5.1, §1, 8°, van dit besluit, wordt de kwaliteitsvolle uitvoering gevalideerd door een persoon die beschikt over dat certificaat.
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 10 euro per m2 de premies, vermeld in punt 2°, 3° en 4°, zijn samen begrensd op 100 m2
5° een premie voor nieuwe vloerisolatie die een aannemer op volle grond heeft geplaatst of nieuwe isolatie die een aannemer op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte heeft geplaatst, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 6 euro/m2 /
```

### flemish-energy-decree-2010 p-648b5d0470274538d4c83dad (context by lk-8048817a-c9b4-48ef-9994-c50111bec685)

```text
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 6 euro/m2 begrensd op 75 m2
6° een premie voor nieuwe oppervlaktebeglazing die een aannemer heeft geplaatst, op voorwaarde dat de nieuw geplaatste beglazing een warmtedoorgangscoëfficiënt U van maximaal 1,0 W/m2K heeft. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 16 euro/m2 /
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 30 euro/m2 begrensd op 20 m2
De premies, vermeld in het eerste lid, worden op de volgende wijze begrensd:
1° voor premieaanvragen ingediend tot en met 30 juni 2025: 40% van de in aanmerking komende investeringskosten, exclusief btw;
2° voor premieaanvragen ingediend vanaf 1 juli 2025 tot en met 28 februari 2026: 20% van de in aanmerking komende investeringskosten, exclusief btw.
Voor huishoudelijke afnemers die zijn aangesloten op het elektriciteitsdistributienet met toepassing van het uitsluitend nachttarief, zijn de volgende verhogingen van toepassing op eindfacturen vanaf 1 januari 2021 en premieaanvragen die vóór 1 juli 2025 zijn ingediend:
1° de premie, vermeld in het eerste lid, 1°, wordt verhoogd met 2 euro per m2;
2° de premie, vermeld in het eerste lid, 2°, wordt verhoogd met 2,5 euro per m2;
3° de premie, vermeld in het eerste lid, 3°, wordt verhoogd met 15 euro per m2;
4° de premie, vermeld in het eerste lid, 4°, wordt verhoogd met 7,5 euro per m2;
5° de premie, vermeld in het eerste lid, 5°, wordt verhoogd met 3 euro per m2;
6° de premie, vermeld in het eerste lid, 6°, wordt verhoogd met 8 euro per m2.
De som van de premie, vermeld in het eerste lid, en de verhoging, vermeld in het derde lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De premie voor nieuw geplaatste dak- of zoldervloerisolatie, vermeld in het eerste lid, 1°, wordt verhoogd met 8 euro per m2 als de plaatsing van de dak- of zoldervloerisolatie wordt voorafgegaan door de verwijdering van asbesthoudende dakbedekking of een asbesthoudend onderdak. De verhoging is van toepassing op eindfacturen vanaf 1 januari 2021. De som van de premie, vermeld in het eerste lid, 1°, de verhoging, vermeld in het derde lid, 1°, in voorkomend geval, en de verhoging, vermeld in dit lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De premie voor nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, vermeld in het eerste lid, 3°, wordt verhoogd met 8 euro per m2 als de plaatsing van isolatie aan de buitenkant van een buitenmuur wordt voorafgegaan door de verwijdering van asbesthoudende gevelbekleding. De verhoging is van toepassing op eindfacturen vanaf 1 januari 2021 en aanvragen die vóór 1 juli 2025 zijn ingediend. De som van de premie, vermeld in het eerste lid, 3°, de verhoging, vermeld in het derde lid, 3°, in voorkomend geval, en de verhoging, vermeld in dit lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
Als de plaatsing van de nieuwe oppervlaktebeglazing, vermeld in het eerste lid, 6°, gepaard gaat met de vervanging van buitenschrijnwerk, wordt bij premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend ook voldaan aan tenminste een van de volgende eisen:
1° de luchttoevoereisen, vermeld in bijlage IX, die bij dit besluit is gevoegd, voor de woonkamers, slaapkamers, studeerkamers, speelkamers of analoge ruimten waarin het buitenschrijnwerk wordt geplaatst;
```

### flemish-energy-decree-2010 p-4577b1a19432b7e0c57f1fbb (context by lk-8048817a-c9b4-48ef-9994-c50111bec685)

```text
§1. Bij woongebouwen in gedwongen mede-eigendom waarvoor een vereniging van mede-eigenaars is opgericht komen de premies, vermeld in artikel 6.4.1/1/2, artikel 6.4.1/1/5 en artikel 6.4.1/1/6, toe aan:
1° de vereniging van mede-eigenaars, voor werkzaamheden aan gemeenschappelijke delen, waarbij de in artikel 6.4.1/1/2 vermelde maximumpremies per wooneenheid of niet-residentiële eenheid vermenigvuldigd worden met het aantal wooneenheden en niet-residentiële eenheden;
2° de individuele investeerder, voor werkzaamheden aan privatieve delen.
In afwijking van het eerste lid, 2°, kan de vereniging van mede-eigenaars in geval van een gezamenlijke investering, een gezamenlijke factuur en het schriftelijke akkoord van alle individuele investeerders, in hun naam en voor hun rekening, de premie-aanvraag indienen.
```

### flemish-energy-decree-2010 p-2a6a4f4d9a382749bbaf7847 (cited by lk-8048817a-c9b4-48ef-9994-c50111bec685)

```text
§2. Voor appartementsgebouwen waarvoor een vereniging van mede-eigenaars is opgericht, komen de premies, vermeld in artikel 6.4.1/1 en artikel 6.4.1/1/1, toe aan:
1° de vereniging van mede-eigenaars, voor werkzaamheden aan gemeenschappelijke delen, waarbij de in artikel 6.4.1/1/1 vermelde maximumpremies per wooneenheid of niet-residentiële eenheid vermenigvuldigd worden met het aantal wooneenheden en niet-residentiële eenheden;
2° de individuele investeerder, voor werkzaamheden aan privatieve delen.
De premies voor werkzaamheden aan de gemeenschappelijke delen, vermeld in het eerste lid, 1°, worden aangevraagd door de vereniging van mede-eigenaars conform de aanvraagprocedure, vermeld in artikel 5.191, §5, en artikel 5.193 van het Besluit Vlaamse Codex Wonen van 2021. In afwijking van artikel 6.4.1/1, §1, eerste en tweede lid, zijn bij premieaanvragen die vanaf 1 juli 2025 zijn ingediend voor investeringen in de gemeenschappelijke delen in woongebouwen de premies, vermeld in artikel 6.4.1/1, §2, en artikel 6.4.1/1/1, tweede lid, van toepassing. In afwijking van artikel 6.4.1/1 en 6.4.1/1/1 worden die premies echter telkens begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw en is er geen begrenzing tot een maximaal aantal m2 die voor de premie in aanmerking komen.
De premies voor werkzaamheden aan de gemeenschappelijke delen, vermeld in het eerste lid, 1°, worden aangevraagd door de vereniging van mede-eigenaars conform de aanvraagprocedure, vermeld in artikel 5.191, §5, en artikel 5.193 van het Besluit Vlaamse Codex Wonen van 2021. In afwijking van het tweede lid en van artikel 6.4.1/1, §1, eerste en tweede lid, en artikel 6.4.1/1/1, is de volgende regeling van toepassing:
1° bij premieaanvragen die vanaf 1 maart 2026 zijn ingediend voor investeringen in de gemeenschappelijke delen in woongebouwen zijn de premies, vermeld in artikel 6.4.1/1, §2, die tot en met 28 februari 2026 kunnen worden ingediend, van toepassing. In afwijking van artikel 6.4.1/1 worden die premies echter begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw en is er geen begrenzing tot een maximaal aantal m2 die voor de premie in aanmerking komen.
2° bij premieaanvragen die vanaf 1 maart 2026 zijn ingediend voor investeringen in de gemeenschappelijke delen in woongebouwen zijn de premies, vermeld in artikel 6.4.1/1/1, tweede lid, die vanaf 1 maart 2026 tot en met 21 december 2027 kunnen worden ingediend, van toepassing. In afwijking van artikel 6.4.1/1/1 worden die premies echter begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw en is er geen begrenzing tot een maximaal aantal m2 die voor de premie in aanmerking komen.
De premies voor werkzaamheden aan de privatieve delen, vermeld in het eerste lid, 2°, moeten worden aangevraagd door de individuele investeerder per appartement.
Indien er geen vereniging van mede-eigenaars is opgericht voor het appartementsgebouw, worden de premies, vermeld in het eerste lid, aangevraagd door één individuele investeerder, met het schriftelijk akkoord van alle eigenaars van dat woongebouw conform artikel 5.191, §5, tweede lid van het Besluit Vlaamse Codex Wonen van 2021. De premie wordt in haar geheel uitbetaald aan deze aanvrager.
```

### flemish-energy-decree-2010 p-88d80fe10190fb0e8ebef65d (context by lk-8048817a-c9b4-48ef-9994-c50111bec685)

```text
...
```

### flemish-energy-decree-2010 p-c3d6289294de78d0e6eb6f2d (context by lk-872288c3-0e92-4d51-ad18-65e1144b6dc9)

```text
§ 1. De begrippen en definities, vermeld in het decreet van 8 mei 2009 houdende algemene bepalingen betreffende het energiebeleid, zijn van toepassing op dit besluit.
```

### flemish-energy-decree-2010 p-d10739ff268779d4b7556cf5 (cited by lk-872288c3-0e92-4d51-ad18-65e1144b6dc9)

```text
§ 2. In dit besluit wordt verstaan onder :
1° aangesloten wooneenheid of residentieel gebouw : wooneenheid of residentieel gebouw, aangesloten op het distributienet;
2° aanvraag tot het verkrijgen van een stedenbouwkundige vergunning : de aanvraag tot het verkrijgen van een stedenbouwkundige vergunning als vermeld in artikel 4.2.1 van de Vlaamse Codex Ruimtelijke Ordening, zoals dat artikel gold voor de wijziging ervan bij het decreet van 25 april 2014 betreffende de omgevingsvergunning;
2° /1 aardwarmte uit de diepe ondergrond: aardwarmte vanaf een diepte van ten minste 500 meter ten opzichte van het TAW-referentiepunt (Tweede Algemene Waterpassing);
3° afrekeningsfactuur : de factuur voor de afrekening van een gemeten, geschatte of conventioneel overeengekomen verbruik over een bepaalde periode, met uitzondering van de facturen voor de betaling van voorschotten;
3°/0 afvalstof: elke stof of elk voorwerp waarvan de houder zich ontdoet, voornemens is zich te ontdoen of zich moet ontdoen met uitzondering van stoffen die doelbewust zijn gewijzigd of besmet om aan die definitie te voldoen;
3° /0/1 afvalwarmte en -koude: de warmte of koude die onvermijdelijk als bijproduct in industriële of stroomopwekkingsinstallaties of in de tertiaire sector wordt opgewekt, die ongebruikt zou terechtkomen in lucht of water zonder verbinding met een stadsverwarmings- of -koelingssysteem, als een warmte-krachtkoppelingsproces is gebruikt of zal worden gebruikt of als warmtekrachtkoppeling niet haalbaar is;
3°/0/2 agrarisch gebied: gebied zoals vermeld in artikel 2.2.6, §2, tweede lid, 4°, a), van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009;
3° /1 Algemene Groepsvrijstellingsverordening: verordening EG nr. 651/2014 van de Commissie van 17 juni 2014 waarbij bepaalde categorieën steun op grond van de artikelen 107 en 108 van het Verdrag met de interne markt verenigbaar worden verklaard, en alle latere wijzigingen;
3/2° appartementengebouw of multifunctioneel gebouw: een gebouw met minstens twee wooneenheden, een wooneenheid en minstens een andere eenheid, of minstens twee andere eenheden waarover de energiefactuur voor verwarming, koeling of warmwatervoorziening verdeeld moet worden;
4° ...;
4° /1 ...;
5° batterij elektrisch voertuig : een motorvoertuig, uitgerust met een aandrijving die bestaat uit uitsluitend een niet-perifere elektromotor als energieomzetter met een elektrisch oplaadbaar energieopslagsysteem, dat extern kan worden opgeladen;
6° beglazing: geheel van sponning, en de ruit of ruiten bestaande uit glas of een ander transparant materiaal;
7° beschermde afnemer : huishoudelijke eindafnemer of huishoudelijke eindafnemer van thermische energie waarbij op het adres van de aansluiting minstens één persoon gedomicilieerd is die behoort tot de lijst van residentiële klanten met een laag inkomen of in een kwetsbare situatie, vermeld in artikel 4 van de Programmawet van 27 april 2007, in artikel 2 van het ministerieel besluit van 30 maart 2007 tot vaststelling van maximumprijzen voor de levering van aardgas aan de beschermde residentiële afnemers met een laag inkomen of in een kwetsbare positie en artikel 2 van het ministerieel besluit van 30 maart 2007 tot vaststelling van maximumprijzen voor de levering van elektriciteit aan de beschermde residentiële afnemers met een laag inkomen of in een kwetsbare positie.;
8° besluit 2012/21/EU: het besluit 2012/21/EU van de Europese Commissie van 20 december 2011 betreffende de toepassing van artikel 106, lid 2, van het Verdrag betreffende de werking van de Europese Unie op staatssteun in de vorm van compensatie voor de openbare dienst, verleend aan bepaalde met het beheer van diensten van algemeen economisch belang belaste ondernemingen;
8° /1 beveiligde zending: een van de hierna volgende betekeningswijzen:
a) een aangetekend schrijven;
b) een afgifte tegen ontvangstbewijs;
c) een andere door de Vlaamse Regering of de minister toegelaten betekeningswijze waarbij de datum van kennisgeving met zekerheid kan worden vastgesteld;
```

### flemish-energy-decree-2010 p-974534895b6a2ab570e698d5 (context by lk-872288c3-0e92-4d51-ad18-65e1144b6dc9)

```text
9° ...;
9°/0 biomassabrandstoffen: gasvormige of vaste brandstoffen die uit biomassa worden geproduceerd;
9° /1 biomethaan : een gas uit organisch-biologische stof dat geproduceerd is met hernieuwbare energiebronnen waarvan de eigenschappen werden gewijzigd als gevolg van een fysische en/of chemische behandeling om het uitwisselbaar te maken met aardgas van het net of het aardgas gebruikt voor voertuigen;
10° biotransportbrandstof : biomassa die wordt aangewend om een voertuig aan te drijven;
10°/0 bosbiomassa: van bosbouw afkomstige biomassa;
10° /1 brandstofcelwagen: een motorvoertuig, uitgerust met een aandrijving die bestaat uit uitsluitend een niet-perifere elektromotor als energieomzetter, gevoed door een brandstofcel;
11° bruikbare vloeroppervlakte : de som van de brutovloeroppervlakten van alle vloerniveaus binnen het beschermde volume van het gebouw, berekend volgens de door het VEKA vastgelegde specificaties;
11° /0 bruto nominaal (elektrisch) vermogen: het bruto geïnstalleerd elektrisch vermogen dat de productie-installatie maximaal kan leveren, en dat niet softwarematig of op een andere manier wordt begrensd;
11° /1 bruto thermisch vermogen : het door de constructeur in de technische specificaties van de installatie vermelde maximaal thermisch vermogen, met uitsluiting van het ingaand thermisch vermogen;
11/1/1° burgerparticipatie: het betrekken van minstens 200 burgers door hen financieel te laten participeren, bijvoorbeeld door het aanbieden van aandelen via een coöperatieve vennootschap, of door het aanbieden van een obligatielening;".
11/2° cataloguswaarde : de aanbevolen catalogusprijs van het voertuig in nieuwe staat bij verkoop aan een particulier, exclusief opties en inclusief werkelijk betaalde belasting over de toegevoegde waarde, zonder rekening te houden met enige korting, vermindering, rabat of restorno. Indien het voertuig zonder batterij wordt verkocht, maar deze batterij wordt gehuurd of geleased, dan wordt bij de cataloguswaarde standaard de huurprijs van de batterij, inclusief BTW, voor een periode van 36 maanden gerekend;
11/3° centrale verbruiksmeter voor het warmte-, koelings- of warmwaterverbruik: een warmtemeter of een warmwatermeter om het verbruik van verwarming, koeling en warm water te meten, op te slaan en weer te geven, geïnstalleerd bij de warmtewisselaar of het leveringspunt als de verwarming, de koeling of de warmwatervoorziening van een gebouw geleverd wordt door een warmte- of koudenet of door een centrale bron die verschillende gebouwen bedient;
12° certificaatgerechtigde : natuurlijke persoon of rechtspersoon die recht heeft op groenestroomcertificaten, overeenkomstig artikel 7.1.1 van het Energiedecreet van 8 mei 2009, of op warmtekrachtcertificaten, overeenkomstig artikel 7.1.2 van het Energiedecreet van 8 mei 2009;
13° certificatenverplichting : verplichting tot het inleveren van een aantal groenestroomcertificaten of warmtekrachtcertificaten, als vermeld in respectievelijk artikel 7.1.10 en 7.1.11 van het Energiedecreet van 8 mei 2009;
14° certificatiesoftware niet-residentieel: de software die ter beschikking wordt gesteld door het VEKA aan de energiedeskundigen type D voor de certificering van een of meer types van bestaande niet-residentiële gebouwen, waarmee het energieprestatiecertificaat niet-residentiële gebouwen kan worden opgesteld en waarmee de berekende resultaten en de gegevens die aan de grondslag liggen van het energieprestatiecertificaat niet-residentiële gebouwen, kunnen worden doorgestuurd naar de energieprestatiecertificatendatabank;
15° certificatiesoftware residentieel: de software die ter beschikking wordt gesteld door het VEKA aan de energiedeskundigen type A voor de certificering van bestaande residentiële gebouwen en bestaande kleine niet-residentiële gebouwen, en waarmee het energieprestatiecertificaat residentiële gebouwen, het energieprestatiecertificaat gemeenschappelijke delen en het energieprestatiecertificaat kleine niet-residentiële gebouwen kan worden opgesteld en waarmee de berekende resultaten en de gegevens die aan de grondslag liggen van het energieprestatiecertificaat residentiële gebouwen, het energieprestatiecertificaat gemeenschappelijke delen en het energieprestatiecertificaat kleine niet-residentiële gebouwen kunnen worden doorgestuurd naar de energieprestatiecertificatendatabank;
15° /1 collectief woongebouw: een residentiële gebouweenheid waarbij verschillende personen die geen huishouden vormen samen wonen met uitzondering van welzijns- of gezondheidsvoorzieningen, internaten in een onderwijsinstelling, slaap-, verblijf- en leefruimtes in kazernes, religieuze gebouwen en penitentiaire voorzieningen;
16° collectieve huisvesting : huisvesting waarbij verschillende personen buiten gezinsverband in hetzelfde residentiële gebouw zijn gedomicilieerd;
16° /1 DABM : het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
17° dagmeter : elektriciteitsmeter waarmee het verbruik wordt gemeten tijdens de normale uren, zoals vastgelegd door de netbeheerder;
```

### flemish-energy-decree-2010 p-7896c212c9d2a41d7f633c65 (context by lk-872288c3-0e92-4d51-ad18-65e1144b6dc9)

```text
101° unieke code : een code die op een unieke wijze het energieprestatiecertificaat residentiële gebouwen of niet-residentiële gebouwen identificeert en onder andere een unieke identificatie van de ligging van het gebouw en van de energiedeskundige respectievelijk type A of type D bevat;
101° /1 uniek loket: het unieke loket dat opgericht is bij het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021;
102° utiliteitsvoorzieningen : voorzieningen die nodig zijn voor de goede werking van de warmtekrachtinstallatie of de installatie voor productie van energie uit hernieuwbare energiebronnen, of die nodig zijn om de gebruikte energiebron voor de opwekking van elektriciteit of mechanische energie geschikt te maken;
102/1° van landbouw, aquacultuur, visserij of bosbouw afkomstige residuen: de residuen die rechtstreeks afkomstig zijn uit de landbouw, de aquacultuur, de visserij of de bosbouw, met uitsluiting van residuen van aanverwante bedrijfstakken of van verwerking;
102/2° vaste biomassa: vaste brandstof voor andere energiedoeleinden dan vervoer, waaronder elektriciteit, verwarming en koeling, die geproduceerd is uit biomassa;
102° /3 verbouwlening: de lening, vermeld in artikel 7.9.2/0/8;
102°/4 vereniging van mede-eigenaars: wat titel VII, hoofdstuk IX, afdeling II, onderafdeling I/2 betreft: de vereniging van mede-eigenaars zoals vermeld in artikel 3.86 van het Burgerlijk Wetboek, of, indien van toepassing, de deelvereniging of hoofdvereniging zoals vermeld in artikel 3.84, vierde lid, van het Burgerlijk Wetboek, elk voor de gemeenschappelijke delen waarvoor deze bevoegd zijn zoals bepaald in de basisakte;
103° verhuur :
a) de gewone huur, als het gaat over een verhuur over een periode van meer dan twee maanden, de onroerende leasing en de woninghuur van residentiële gebouwen of residentiële gebouweenheden;
b) de gewone huur, als het gaat over een verhuur over een periode van meer dan twee maanden, de handelshuur, de onroerende leasing en de concessies van niet-residentiële gebouwen of niet-residentiële gebouweenheden;
103° /1 verificatiebureau: de onafhankelijke en neutrale organisatie opgericht bij artikel 4 van de Energiebeleidsovereenkomst voor de verankering van en voor blijvende energie-efficiëntie in de Vlaamse energie-intensieve industrie;
104° ...;
104/1° vernieuwd constructieonderdeel : het constructieonderdeel waarvan de bestaande dragende structuur geheel of gedeeltelijk wordt vervangen;
104°/2 verordening (EU) 2023/2831: verordening (EU) 2023/2831 van de Commissie van 13 december 2023 betreffende de toepassing van de artikelen 107 en 108 van het Verdrag betreffende de werking van de Europese Unie op de-minimissteun;
104° /3 verwarmingssysteem: een combinatie van de bestanddelen die nodig zijn voor een vorm van inpandige luchtbehandeling, waardoor de temperatuur wordt verhoogd;
105° vestigingseenheid : een plaats die geografisch gezien geïdentificeerd kan worden door een adres, waar ten minste een activiteit van de onderneming, de niet-commerciële instelling of de publiekrechtelijke rechtspersoon wordt uitgeoefend of vanwaaruit de activiteit wordt uitgeoefend, als vermeld in artikel I.2, 16° van het Wetboek van economisch recht;
105/1° VLAREL : het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu;
105° /1/1. Voertuigdelen: het systematisch en beurtelings door vooraf bepaalde personen gebruiken van één of meerdere voertuigen tegen betaling via een vereniging voor voertuigdelen, met uitzondering van het gebruik van voertuigen bestemd voor gewone verhuur of huurkoop;
105/2° warmtekostenverdeler: een instrument om het energieverbruik van verwarmingsradiatoren onderling te verdelen;
105° /2/1 warmteopwekker: het onderdeel van een verwarmingssysteem dat nuttige warmte genereert via één of meerdere van de volgende processen:
```

### flemish-energy-decree-2010 p-395066559418d9b096c27d53 (cited by lk-872288c3-0e92-4d51-ad18-65e1144b6dc9)

```text
a) de verbranding van brandstof in bijvoorbeeld een cv-ketel;
b) het joule-effect, dat plaatsvindt in de verwarmingselementen van een verwarmingssysteem met elektrische weerstand;
c) het opvangen van warmte uit de lucht, ventilatieafvoerlucht, of een water- of aardwarmtebron met behulp van een warmtepomp.
105/3° waterrijke gebieden: de gebieden met moerassen, vennen, veen- of plasgebieden, natuurlijk of kunstmatig, blijvend of tijdelijk, met stilstaand of stromend water, zoet, brak of zout, met inbegrip van zeewater, waarvan de diepte bij eb niet meer dan zes meter bedraagt;
106° welzijnsvoorziening : een organisatie die erkend is door de Vlaamse Gemeenschap en activiteiten uitoefent op het gebied van het gezin, het maatschappelijk welzijn, het onthaal en de integratie van inwijkelingen, de mindervaliden, de bejaarden, de jeugdbescherming en de sociale hulpverlening aan gedetineerden met het oog op hun sociale re-integratie, vermeld in artikel 5, § 1, II, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen;
107° werkdag : elke dag van de week, met uitzondering van zaterdag, zondag en de wettelijke feestdagen;
107° /1 wettelijke rentevoet: wat hoofdstuk IX van titel VII betreft: de rentevoet zoals bepaald in artikel 2, § 1, van de wet van 5 mei 1865 betreffende de lening tegen interest;
108° Wonen-Vlaanderen : het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid Wonen-Vlaanderen, opgericht bij het besluit van de Vlaamse Regering van 16 december 2005 tot oprichting van het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid Wonen-Vlaanderen;
108° /1° woning: wat hoofdstuk IX van titel VII betreft: elk onroerend goed of het deel ervan dat ontworpen of aangepast is om afzonderlijk te worden gebruikt, dat hoofdzakelijk bestemd is voor de huisvesting, dat gelegen is in het Vlaamse Gewest, dat dient als hoofdverblijfplaats van een gezin of alleenstaande en waarvan één of meer uitsluitend natuurlijke personen eigenaar zijn;
108° /2° woongebouw: wat afdeling I, hoofdstuk IV van titel VI en hoofdstuk XI van titel VII betreft: een gebouw met minstens twee wooneenheden of een wooneenheid en minstens een niet-residentiële eenheid;
108° /3 Woonmaatschappij: de vennootschap zoals vermeld in artikel 4.36, § 1 van de Vlaamse Codex wonen van 2021
109° zelfopwekkingsinstallatie : een elektriciteitsopwekkingsinstallatie, zonder warmtebenuttiging, waarmee een natuurlijke of rechtspersoon elektriciteit produceert die hoofdzakelijk bestemd is voor eigen gebruik;
109/1° zero-emissie voertuig : een batterij elektrisch voertuig of een voertuig uitsluitend aangedreven door een elektrische motor gevoed door een brandstofcel;
110° nieuwbouw : het optrekken van een nieuw gebouw of het optrekken van een groot nieuw deel aan een bestaand gebouw met een beschermd volume dat groter is dan 800 m3, of met minstens een wooneenheid, al dan niet voorafgegaan door sloopwerken, gedeeltelijke herbouw, herbouw, of het ontmantelen van een gebouw;
111° ontmantelen : het verbouwen van een gebouw met een beschermd volume dat, voorafgaand aan de werken, groter is dan 3 000 m3, waarbij de dragende structuur van het gebouw behouden blijft, maar waarbij de installaties om een specifiek binnenklimaat te realiseren en minstens 75% van de scheidingsconstructies die grenzen aan de buitenomgeving worden vervangen;
112° renovatie: voor zover het geen ontmanteling, gedeeltelijke herbouw, herbouw of ingrijpende energetisch renovatie betreft:
a) het uitvoeren van aanpassingswerkzaamheden aan een bestaand gebouw, met inbegrip van het bouwen van een klein nieuw deel aan een bestaand gebouw, waarbij het nieuwe deel een beschermd volume heeft dat kleiner is dan of gelijk is aan 800 m® en geen extra wooneenheden bevat, al dan niet voorafgegaan door sloopwerken;
b) een functiewijziging met een beschermd volume kleiner dan of gelijk aan 800m3;
113° functiewijziging: de wijziging van de functie van een bestaand gebouw of een deel ervan, waarbij na de functiewijziging, in tegenstelling tot voordien energie verbruikt wordt om een specifieke binnentemperatuur te verkrijgen of de wijziging van industrie naar residentieel of niet-residentieel gebouw, als het geen ontmanteling betreft.
```

### flemish-energy-decree-2010 p-152f4671f4746db56f0da591 (context by lk-872288c3-0e92-4d51-ad18-65e1144b6dc9)

```text
Als gereserveerde technische flexibiliteit wordt toegepast, ontvangen de netgebruiker en de gebruiker die aangesloten is op het plaatselijk vervoernet van elektriciteit een kostenreflectieve en transparante compensatie, die respectievelijk de elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit berekent aan de hand van ten minste de volgende elementen:
1° het flexibiliteitsvolume dat is berekend volgens de specificaties die de netbeheerder bepaald heeft conform artikel 4.1.6, § 1, 15°, van het Energiedecreet van 8 mei 2009. Het flexibiliteitsvolume, waaronder het referentieprofiel dat gebruikt wordt om het flexibiliteitsvolume van de productie-installatie te bepalen, wordt op kwartierbasis bepaald en benadert de werkelijk gemoduleerde energie zo goed mogelijk;
2° een compensatie voor de gemoduleerde energie die enkel negatief kan zijn wanneer de onbalansimpact van de modulatie wordt geneutraliseerd in de perimeter van de balanceringsverantwoordelijke, op basis van:
a) de waarde van de gederfde groenestroomcertificaten in geval van productie-installaties op basis van hernieuwbare bronnen die groenestroomcertificaten ontvangen;
b) de waarde van de gederfde warmte-krachtcertificaten in geval van warmte-krachtinstallaties die warmte-krachtcertificaten ontvangen;
c) de marktprijs voor de gederfde garanties van oorsprong;
d) een financiële neutralisatie van de modulatie, tenzij de impact van de modulatie wordt geneutraliseerd in de perimeter van de balanceringsverantwoordelijke;
e) de exploitatiekosten, zoals de brandstofkosten of de kosten voor het opladen van een elektriciteitsopslagfaciliteit, die door de producent of de elektriciteitsopslagfaciliteit werden opgelopen of vermeden door de modulatie, worden in rekening gebracht bij de compensatie voor de gemoduleerde energie;
3° in geval van warmte-krachtinstallaties, de door de exploitant aangetoonde aanvullende exploitatiekosten ten gevolge van back-upwarmtevoorziening en bijkomende afname;
4° in geval van productie-installaties of elektriciteitsopslagfaciliteiten die ondersteunende diensten of flexibiliteitsdiensten leveren aan een markpartij, een aanvullende compensatie voor de door de producent of de exploitant van de elektriciteitsopslagfaciliteit aangetoonde aanvullende kosten die rechtstreeks verbonden zijn aan de modulatie.
Met behoud van toepassing van het eerste lid, kan de elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit bij de berekening van de compensatie, vermeld in het eerste lid, bijkomende elementen hanteren, op voorwaarde dat deze elementen betrekking hebben op aanvullende exploitatiekosten en dat die de waarde van de compensatie verhogen. De aanvullende exploitatiekosten komen slechts in aanmerking wanneer ze aantoonbaar zijn, rechtstreeks het gevolg zijn van de modulatie en niet op een andere manier worden vergoed.
In afwijking van het eerste lid ontvangen de netgebruikers aangesloten op laagspanning, vermeld in artikel 3.1.34/1, eerste lid, 3°, in geval van toepassing van gereserveerde technische flexibiliteit ten minste een compensatie waarvan de elektriciteitsdistributienetbeheerder de hoogte jaarlijks tegen 31 oktober bepaalt, rekening houdend met de volgende elementen:
1° de gemiddelde prijs van elektriciteit voor afname en injectie en een productieverlies van 34 kWh/kVA van het gekende omvormervermogen:
a) er wordt uitgegaan van een verlies aan zelfverbruik van 12 kWh/kVA met een afnameprijs die wordt bepaald op basis van de gemiddelde afnameprijs van de afgelopen twaalf maanden, gerekend vanaf oktober van het voorgaande jaar tot en met september van het jaar van de uitbetaling van de compensatie, hierbij wordt uitgegaan van de gemiddelde afnameprijs voor die periode van een gezin met een verbruik van 3500 kWh zoals gepubliceerd door de Vlaamse Nutsregulator;
b) er wordt uitgegaan aan een verlies aan injectie van 22 kWh/kVA met een terugleververgoeding die wordt bepaald op basis van de gemiddelde terugleververgoeding van de afgelopen twaalf maanden, gerekend vanaf oktober van het voorgaande jaar tot en met september van het jaar van de uitbetaling van de compensatie, hierbij wordt uitgegaan van de terugleververgoeding voor die periode van een woning met een enkelvoudige meter zoals gepubliceerd door de Vlaamse Nutsregulator;
2° de waarde van de gederfde groenestroomcertificaten, er wordt uitgegaan van een productieverlies van 34 kWh/kVA en dit volgens de waarde van groenestroomcertificaten als vermeld in artikel 7.1.6 van het Energiedecreet van 8 mei 2009;
3° het vermogen van de decentrale productie-installatie.
De elektriciteitsdistributienetbeheerder publiceert de berekeningswijze en het bedrag van die compensatie jaarlijks op zijn website en betaalt die compensatie jaarlijks tegen 30 november. Het recht op compensatie begint vanaf de melding, vermeld in artikel 3.1.34/1, eerste lid, 3°, en loopt zolang de netgebruiker aangesloten op laagspanning door een lokale congestie wordt getroffen
```

### flemish-energy-decree-2009 p-fec35aa385277d88b870c83e (context by lk-872288c3-0e92-4d51-ad18-65e1144b6dc9)

```text
De Vlaamse Regering bepaalt de voorwaarden waaraan de energiehuizen moeten voldoen om in het kader van de taken, vermeld in artikel 9.1.1, door het Vlaamse Gewest te worden aanvaard.
Onverminderd het eerste lid voldoet elk energiehuis om als kredietbemiddelaar of kredietgever als vermeld in artikel 9.1.1, 1°, op te treden minstens aan de volgende voorwaarden:
1° het beschikt over rechtspersoonlijkheid;
2° het beschikt over de nodige expertise en kritische capaciteit op technisch, juridisch, financieel en boekhoudkundig vlak;
3° het kan werken volgens het derde-investeerderprincipe en fungeren als lokale ESCO in het kader van de financiering van tussenkomsten voor de door de Vlaamse Regering vastgestelde doelgroep;
4° het kan de sociale begeleiding van de door de Vlaamse Regering vastgestelde doelgroep garanderen.
```

### flemish-energy-decree-2009 p-ee9fc4812325e08dc7241f7a (cited by lk-872288c3-0e92-4d51-ad18-65e1144b6dc9)

```text
§ 1. Als er voor een gebouw EPB-eisen gelden volgens artikel 11.1.1, § 1, is de houder van de omgevingsvergunning voor stedenbouwkundige handelingen of de meldingsplichtige de aangifteplichtige.
Als een gebouw dat gebouwd moet worden of in aanbouw is, door de aangifteplichtige wordt vervreemd voor een EPB-aangifte is ingediend, of als de omgevingsvergunning voor stedenbouwkundige handelingen door de aangifte- plichtige wordt overgedragen voor een EPB-aangifte is ingediend, wordt respectievelijk de nieuwe eigenaar of de nieuwe houder van de omgevingsvergunning voor stedenbouwkundige handelingen de nieuwe aangifteplichtige als aan de volgende voorwaarden is voldaan:
1° op het moment van de vervreemding of overdacht van de omgevingsvergunning voor stedenbouwkundige handelingen is het gebouw nog niet voorlopig opgeleverd;
2° in de authentieke akte wordt vermeld dat de aangifteplicht wordt overgedragen en aan wie;
3° bij de authentieke akte wordt een tussentijds verslag overgedragen dat opgemaakt is door de verslaggever die door de oorspronkelijke aangifteplichtige is aangesteld, en dat is ondertekend door de verslaggever, de oorspronkelijke aangifteplichtige en de nieuwe aangifteplichtige. In het tussentijdse verslag worden alle maatregelen die uitgevoerd zijn of die uitgevoerd moeten worden om aan de EPB-eisen te voldoen, opgesomd en wordt vermeld wie voor de uitvoering van de verschillende maatregelen instaat;
4° de oorspronkelijke aangifteplichtige stelt de nodige gegevens van werken die door hem of in zijn opdracht zijn uitgevoerd, ter beschikking van de nieuwe aangifteplichtige om de definitieve EPB-aangifte op te stellen.
De Vlaamse Regering kan nadere regels bepalen voor de vaststelling van de vorm en de inhoud van het tussentijdse verslag, vermeld in het tweede lid, 3°.
```

### flemish-energy-decree-2009 p-3d8f30a5d798ef5271921ad0 (context by lk-872288c3-0e92-4d51-ad18-65e1144b6dc9)

```text
§ 2. In afwijking van paragraaf 1 is bij een overeenkomst tussen een promotor-bouwheer en een natuurlijke persoon of een rechtspersoon, en die tot doel heeft een gebouw te verkopen, te bouwen of te verbouwen, de promotor-bouwheer altijd de aangifteplichtige, tenzij aan de volgende drie voorwaarden is voldaan:
1° in de authentieke akte wordt vermeld dat de aangifteplicht wordt overgedragen en aan wie;
2° bij de authentieke akte wordt een tussentijds verslag overgedragen dat opgemaakt is door de verslaggever die door de promotor-bouwheer is aangesteld, en dat is ondertekend door de verslaggever, de promotor-bouwheer en de nieuwe aangifteplichtige. In het tussentijdse verslag worden alle maatregelen die uitgevoerd zijn of die uitgevoerd moeten worden om aan de EPB-eisen te voldoen, opgesomd en wordt vermeld wie voor de uitvoering van de verschillende maatregelen zal instaan;
3° de promotor-bouwheer stelt na de beëindiging van de werken de nodige gegevens van de door hem of in zijn opdracht uitgevoerde werken, ter beschikking van de aangifteplichtige met het oog op het opstellen van de definitieve EPB-aangifte.
Het eerste lid is ook van toepassing op elke overeenkomst waarbij de Woningbouwwet van toepassing is of contractueel van toepassing is gemaakt.
De Vlaamse Regering kan nadere regels bepalen met betrekking tot de vaststelling van de vorm en de inhoud van het tussentijdse verslag, vermeld in het eerste lid, 2°.
```

### flemish-energy-decree-2009 p-32b153004d516d1908ddfeaf (context by lk-872288c3-0e92-4d51-ad18-65e1144b6dc9)

```text
9° /2 afgeleide persoonsgegevens: persoonsgegevens die afgeleid kunnen worden uit de persoonsgegevens die in het kader van dit decreet verzameld worden;
10° afnamepunt : punt waar elektriciteit of aardgas van het net wordt afgenomen en verbruikt;
10° /1 afnamepunt voor thermische energie: punt waar thermische energie van het warmte- of koudenet wordt afgenomen en verbruikt;
10°/2 afnamepunt voor waterstof: punt waar waterstof van een waterstofnet wordt afgenomen en verbruikt;
11° afnemer : elke natuurlijke persoon of rechtspersoon die elektriciteit of aardgas afneemt om te voorzien in zijn eigen behoeftes;
11° /1 afnemer van thermische energie: elke natuurlijke persoon of rechtspersoon die thermische energie afneemt om te voorzien in zijn eigen behoeftes;
12° afsluiten : het buiten dienst stellen van de aansluiting of het ontzeggen van de toegang tot het net door de aansluiting af te koppelen van de installaties van de afnemer;
12° /0 aggregatie: een functie van een natuurlijke persoon of rechtspersoon die verschillende energiehoeveelheden voor afname, consumptie, productie of injectie combineert om op een elektriciteitsmarkt aan te kopen, te verkopen of te veilen;
12° /1 aggregator: een natuurlijke persoon of rechtspersoon die als dienstverrichter verschillende energiehoeveelheden van verschillende afnemers, tussenpersonen en producenten voor afname, consumptie, productie of injectie combineert om op een elektriciteitsmarkt aan te kopen, te verkopen of te veilen;
12° /2 algemene verordening gegevensbescherming: de verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG ("algemene verordening gegevensbescherming" of "AVG");
13° allocatie : toewijzing van energiehoeveelheden aan de verschillende marktpartijen;
13° /0 analoge meter: meter die op een elektromechanische manier energiestromen meet en registreert;
13° /1 bandingdeler : de bandingdeler is gelijk aan :
a) 97 euro per groenestroomcertificaat voor de berekening van de bandingfactor voor de toekenning van groenestroomcertificaten;
b) 35 euro per warmte-krachtcertificaat voor de berekening van de bandingfactor voor de toekenning van warmte-krachtcertificaten;
13° /2 bandingfactor : onrendabele top gedeeld door de bandingdeler;
13°/2/1 bedrijfsdatacentrum: een datacentrum dat door een onderneming wordt geëxploiteerd en dat uitsluitend tot doel heeft de benodigde informatietechnologieapparatuur van de onderneming te leveren en te beheren;
13° /3 beheerder van een gesloten distributienet: iedere natuurlijke persoon of rechtspersoon die exploitant is van een gesloten distributienet;
13°/4 beheerder van het vervoersnet: de instantie die overeenkomstig de federale Gaswet als beheerder van het vervoersnet is aangewezen;
13°/5 belangrijke investeringsbeslissing: een beslissing met concrete financiële gevolgen voor specifieke, individuele projecten met een aanzienlijke impact op het energieverbruik;
```

### flemish-energy-decree-2009 p-b0eb01d70159bafe32ace7fe (cited by lk-872288c3-0e92-4d51-ad18-65e1144b6dc9)

```text
13°/6 beleidsbeslissing: de ontwikkeling, de evaluatie en uitvoering van beleid of regelgeving door nationale, regionale of lokale overheden met een aanzienlijke impact op het energieverbruik;
14° beschermd volume : het beschermde volume van het gebouw zoals dat gedefinieerd is in de Belgische norm of de door de Vlaamse overheid vastgelegde specificaties;
15° ...
16° bevrachter : rechtspersoon die een contract heeft afgesloten met een vervoeronderneming met betrekking tot het vervoer van aardgas tussen een of meer injectiepunten en afnamepunten op het vervoernet;
16/1° bijna-energieneutraal gebouw : een gebouw met een zeer hoge energieprestatie, waarbij de dichtbij nul liggende of zeer lage hoeveelheid energie die nog vereist is, in zeer aanzienlijke mate wordt geleverd uit hernieuwbare energiebronnen die ter plaatse of dichtbij wordt geproduceerd;
17° binnenmilieukwaliteit: het resultaat van een beoordeling van de omstan-digheden in een gebouw die de gezondheid en het welzijn van de bewo-ners beïnvloeden, op basis van parameters zoals de temperatuur, de voch-tigheid, de ventilatiesnelheid en de aanwezigheid van verontreinigende stoffen;
18° ...
18°/1 biobrandstoffen: vloeibare brandstoffen voor vervoer die geproduceerd zijn uit biomassa;
18° /1/1 biogas: gas uit de anaerobe vergisting van organisch-biologische stoffen;
18°/2 biomassa : de biologisch afbreekbare fractie van producten, afvalstoffen en residuen van biologische oorsprong uit de landbouw (met inbegrip van plantaardige en dierlijke stoffen), de bosbouw en aanverwante bedrijfstakken, met inbegrip van de visserij en de aquacultuur, alsmede de biologisch afbreekbare fractie van afval, met inbegrip van industrieel en huishoudelijk afval van biologische oorsprong;
19° BKG-installatie: een vaste technische eenheid met inrichtingen of activiteiten die in de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, als BKG-inrichting of activiteit zijn aangeduid, alsook andere op dezelfde locatie ten uitvoer gebrachte en daarmee rechtstreeks samenhangende inrichtingen of activiteiten die technisch in verband staan met de voormelde inrichtingen of activiteiten en die gevolgen kunnen hebben voor de emissies en de verontreiniging;
20° brandstofleveranciers : elke natuurlijke persoon of rechtspersoon die aan afnemers aardgas, stookolie, steenkool, methaan, butaan en propaan levert;
21° ...
22° bruto binnenlands energieverbruik : het primaire energieverbruik verminderd met de geleverde energie aan de internationale lucht- en scheepvaartbunkers;
22/1° Btot: de totale bandingcoëfficiënt, dat is de verhouding tussen het aantal toegekende, voor de certificatenverplichting aanvaardbare groenestroomcertificaten in kalenderjaar n-2 en de totale brutoproductie van groene stroom in het Vlaamse Gewest in datzelfde kalenderjaar zoals te rapporteren in het kader van de richtlijn 2009/28/EG en volgens de daarin vastgelegde berekeningsmethode;
23° budgetmeter : een budgetmeter voor elektriciteit of een budgetmeter voor aardgas;
24° budgetmeter voor aardgas: aardgasmeter met hulpkrediet die toelaat te werken via een systeem van voorafbetaling in het kader van een aan de netbeheerder opgelegde openbaredienstverplichting inzake de bescherming van huishoudelijke afnemers bij wanbetaling;
25° budgetmeter voor elektriciteit: elektriciteitsmeter met begrenzer en hulpkrediet die toelaat te werken via een systeem van voorafbetaling in het kader van een aan de netbeheerder opgelegde openbaredienstverplichting inzake de bescherming van huishoudelijke afnemers bij wanbetaling;
25°/0/0 congestiegebied: een gebied waar de elektriciteitsnetcapaciteit voor nieuwe aansluitingen of het verhogen van de capaciteit van bestaande aansluitingen op het elektriciteitsdistributienet of plaatselijk vervoernet van elektriciteit beperkt of niet beschikbaar is;
25°/0/2 colocatiedatacentrum: een datacentrum waarin een of meer klanten hun eigen netwerk of netwerken, servers en opslagapparatuur en -diensten installeren en beheren;
```

### flemish-energy-decree-2009 p-45ebfb52dac74f3e4ba5991a (context by lk-872288c3-0e92-4d51-ad18-65e1144b6dc9)

```text
25° /0/3 datacentrum: een datacentrum als vermeld in bijlage A, punt 2.6.3.1.16, van verordening (EG) nr. 1099/2008, gewijzigd bij verordening (EU) 2022/132 van de Commissie van 28 januari 2022;
25°/1 datum van indienstneming : datum waarop een productie-installatie voor het eerst in dienst werd genomen of datum waarop een warmte-krachtinstallatie ingrijpend gewijzigd werd. Voor groenestroominstallaties is dit de datum waarop de productie-installatie voor het eerst elektriciteit uit een hernieuwbare energiebron produceerde. Voor warmte-krachtinstallaties is dat de datum waarop de eerste gelijktijdige productie van elektriciteit of mechanische energie, en nuttige warmte plaatsvond, of de datum waarop de laatste ingrijpende wijziging voor het eerst gelijktijdig elektriciteit of mechanische energie, en nuttige warmte produceerde;
25° /1/1 deelnemer aan flexibiliteit: een natuurlijke persoon of rechtspersoon die flexibiliteit aanbiedt aan de dienstverlener van flexibiliteit of in het kader van gereserveerde of niet-gereserveerde technische flexibiliteit aan de aanvrager van flexibiliteit;
25° /1/1/1 Departement Financiën en Begroting: het departement, vermeld in artikel 19 van het besluit van de Vlaamse Regering van 3 juni 2005 met betrekking tot de organisatie van de Vlaamse administratie;
25° /1/2 dienstverlener van flexibiliteit: een natuurlijke persoon of rechtspersoon die als dienstverrichter flexibiliteitsdiensten aan een of meer aanvragers van flexibiliteit levert of die flexibiliteit van zichzelf of van een of meer deelnemers aan flexibiliteit als flexibiliteitsdienst aan een of meer aanvragers van flexibiliteit levert;
25° /2 digitale meter: een elektronische meter die energiestromen en aanverwante fysische grootheden meet en registreert en die uitgerust is met een tweerichtingscommunicatiemiddel, dat ervoor zorgt dat de gegevens niet alleen lokaal, maar ook op afstand uitgelezen kunnen worden zodat de meter in staat is om op basis van de gegevens die hij lokaal of van op afstand ontvangt bepaalde acties uit te voeren;
26° directe lijn : een elektriciteitslijn met een nominale spanning die gelijk is aan of minder is dan 70 kilovolt, die een productieinstallatie met een afnemer verbindt;
27° directe leiding : elke leiding voor aardgasdistributie die geen deel uitmaakt van een aardgasdistributienet;
28° distributie : de activiteit die erin bestaat elektriciteit via elektrische lijnen met een nominale spanning die gelijk is aan of minder is dan 70 kilovolt, of aardgas via plaatselijke aardgasleidingen te brengen tot bij afnemers, de levering zelf niet inbegrepen;
29° distributienet : elektriciteitsdistributienet of aardgasdistributienet;
30° distributienetbeheerder : elektriciteitsdistributienetbeheerder of aardgasdistributienetbeheerder;
30° /0 dynamisch prijscontract: een contract waarin de prijsvariatie op de spotmarkten van elektriciteit, waaronder de day-ahead- en de intradaymarkten, wordt weerspiegeld in intervallen die ten minste overeenkomen met de marktvereffeningsperiode;
30° /0/1 EAN-code: code die bestaat uit achttien cijfers voor de unieke identificatie van een toegangspunt op het elektriciteits- of aardgasnet en die staat voor het begrip European Article Numbering;
30°/1 eigen site : het kadastrale perceel of de aansluitende kadastrale percelen van dezelfde natuurlijke persoon of rechtspersoon als eigenaar, erfpachter, opstalhouder of concessiehouder;
30/2° eilandwerking : de situatie waarin, met uitzondering van mobiele installaties,een productie-installatie in normale werking niet gekoppeld is aan :
a) het elektriciteitsdistributienet of daaraan gekoppelde gesloten distributienetten;
b) het plaatselijk vervoernet van elektriciteit of daaraan gekoppelde gesloten distributienetten;
c) het transmissienet of daaraan gekoppelde gesloten distributienetten of gesloten industriële netten als vermeld in artikel 2, 41°, van de federale Elektriciteitswet;
30°/3 eindgebruiker van thermische energie: een natuurlijke persoon of rechtspersoon die verwarming, koeling of warm water voor zijn eigen eindgebruik aankoopt, of een natuurlijke persoon of rechtspersoon die bewoner is van een afzonderlijk gebouw of van een eenheid in een appartementsgebouw of multifunctioneel gebouw dat beschikt over een warmte- of koudenet of een centrale bron voor verwarming, koeling of warm water, en die hiervan verwarming, koeling of warm water gebruikt, maar die geen rechtstreekse of individuele overeenkomst met de leverancier of warmte- of koudeleverancier heeft;
31° eindverbruiksector : ondernemingen en particulieren die energie afnemen of produceren om geheel of overwegend in de eigen energiebehoefte te voorzien;
```

### flemish-energy-decree-2009 p-ce289a8c65f644aa07002043 (context by lk-872288c3-0e92-4d51-ad18-65e1144b6dc9)

```text
127° verslaggever: de natuurlijke persoon of de rechtspersoon die in het kader van de energieprestatieregelgeving energieadvies aan de aangifteplichtige verstrekt en die instaat voor de decretaal verplichte rapporteringen, vermeld in titel XI, hoofdstuk I;
128° vervoersnet : het vervoersnet, vermeld in artikel 1, 10°, van de federale Gaswet;
129° vervoeronderneming : vervoeronderneming, vermeld in artikel 1, 9°, van de federale Gaswet;
130° ...;
131° Vlaamse Belastingdienst: het agentschap dat opgericht werd door het besluit van de Vlaamse Regering van 11 juni 2004 tot oprichting van het agentschap Vlaamse Belastingdienst;
131°/0 Vlaamse overheid: de entiteiten die vallen onder het toepassingsgebied van artikel I.3, 1°, van het Bestuursdecreet van 7 december 2018;
131°/0 Vlaamse Nutsregulator: de autonome dienst met rechtspersoonlijkheid, vermeld in het decreet van […] over de operationalisering van een Vlaamse Nutsregulator;
131°/0/1 Vlaamse Ombudsdienst: ombudsdienst, opgericht door het decreet van 7 juli 1998 houdende instelling van de Vlaamse Ombudsdienst;
131°/1 vloeibare biomassa : vloeibare brandstof voor energiedoeleinden andere dan vervoer, waaronder elektriciteit, verwarming en koeling, die geproduceerd is uit biomassa;
131/2° vollasturen :
a) voor groenestroomproductie is dit de netto groenestroomproductie over een bepaalde periode die in aanmerking komt voor groenestroomcertificaten, gedeeld door het nominaal vermogen uit hernieuwbare energiebronnen, rekening houdend met de groenfactor;
b) voor warmte-krachtbesparing is dit de netto warmte-krachtbesparing over een bepaalde periode die in aanmerking komt voor warmte-krachtcertificaten, gedeeld door het theoretisch vermogen aan warmte-krachtbesparing, dat berekend wordt op basis van de constructeursgegevens zoals die gebruikt werden voor het berekenen van de RPE die werd vastgelegd in de beslissing van de Vlaamse Nutsregulator;
131° /3 volledig geïntegreerde netwerkcomponenten: netwerkcomponenten die in het elektriciteitsdistributienet of het plaatselijk vervoernet van elektriciteit, met inbegrip van elektriciteitsopslagfaciliteiten, geïntegreerd zijn en die uitsluitend gebruikt worden om een veilig en betrouwbaar beheer van het elektriciteitsdistributienet of het plaatselijk vervoernet van elektriciteit te waarborgen, en niet voor balancerings- of congestiebeheer;
131° /4 vraagrespons: een vorm van flexibiliteit, namelijk de wijziging van het profiel van verbruik of de afname van elektriciteit door afnemers ten opzichte van hun normale of bestaande verbruikspatronen, in reactie op de externe signalen of lokaal gemeten netgerelateerde grootheden, of in reactie op de aanvaarding van het bod van de eindafnemer, individueel of via aggregatie, enerzijds om vraagvermindering of -verhoging voor een bepaalde prijs te verkopen op een elektriciteitsmarkt, de markt voor lokale congestie of op de georganiseerde markt, vermeld in artikel 2.4 van uitvoeringsverordening (EU) nr. 1348/2014 van de Commissie van 17 december 2014 inzake de informatieverstrekking overeenkomstig artikel 8, leden 2 en 6, van verordening (EU) nr. 1227/2011 van het Europees Parlement en de Raad betreffende de integriteit en transparantie van de groothandelsmarkt voor energie, of anderzijds om een dienst in het energiesysteem te verlenen;
132° ...;
133° wanbetaling : de niet-betaling of onvolledige betaling van minstens één elektriciteits- of aardgasfactuur;
133° /1 warmte- of koudeleverancier: elke natuurlijke persoon of rechtspersoon die thermische energie verkoopt via een warmte- of koudenet aan afnemers van thermische energie of aan tussenpersonen bij de levering van thermische energie;
133° /2 warmte- of koudenet: geheel van onderling verbonden leidingen en de daarmee verbonden hulpmiddelen die noodzakelijk zijn voor stadsverwarming of -koeling, met uitsluiting van netwerken op een industriële site;
133° /3 warmte- of koudenetbeheerder: de beheerder van een warmte- of koudenet;
133° /4 warmte- of koudeneteigenaar: de eigenaar van een warmte- of koudenet;
```

### flemish-energy-decree-2009 p-f3e3270558aba6e7250f0ec6 (cited by lk-872288c3-0e92-4d51-ad18-65e1144b6dc9)

```text
133° /5 warmte- of koudenetgebruiker: een natuurlijke persoon of rechtspersoon die warmte injecteert op of afneemt van een warmte- of koudenet;
133° /6 warmte- of koudeproducent: iedere natuurlijke persoon of rechtspersoon die thermische energie opwekt voor een warmte- of koudenet;
134° warmtedoorgangscoëfficiënt (of U-waarde) : de warmtedoorgang door een constructieonderdeel per eenheid van oppervlakte, eenheid van tijd en eenheid van temperatuurverschil tussen de omgevingen aan beide zijden van het deel, zoals die gedefinieerd is volgens de Belgische norm of de door de Vlaamse overheid vastgelegde specificaties;
135° warmtekrachtcertificaat : uniek, verhandelbaar, elektronisch en overdraagbaar immaterieel goed dat aantoont dat een bepaalde productie-installatie in een bepaalde periode een hoeveelheid primaire energiebesparing heeft gerealiseerd door gebruik te maken van kwalitatieve warmtekrachtkoppeling ten opzichte van een moderne referentiecentrale en een moderne referentieketel;
136° warmtekrachtinstallatie : installatie die in één proces thermische warmte en elektrische of mechanische energie opwekt;
137° warmtekrachtkoppeling : gelijktijdige opwekking in één proces van thermische warmte en elektrische of mechanische energie;
137/1° warmtepomp: voor wat de toepassing van titel VII, hoofdstuk VII, en titel X en XI betreft, een machine, toestel of installatie dat/die warmte uit de natuurlijke omgeving, zoals de lucht, het water of de bodem overdraagt aan gebouwen of industriële installaties door de natuurlijke warmtestroming om te keren van een lagere naar een hogere temperatuur of waar bij omkeerbare warmtepompen de warmtestroming ook van het gebouw naar de natuurlijke omgeving kan plaatsvinden;
137°/1/1 waterstof: elk product dat hoofdzakelijk bestaat uit waterstofmoleculen
137° /2 welzijnsvoorziening: een organisatie die erkend is door de Vlaamse Gemeenschap en activiteiten uitoefent op het gebied van het gezin, het maatschappelijk welzijn, het onthaal en de integratie van inwijkelingen, de mindervaliden, de bejaarden, de jeugdbescherming en de sociale hulpverlening aan gedetineerden met het oog op hun sociale re-integratie, vermeld in artikel 5, § 1, II, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen;
138° werkmaatschappij : de privaatrechtelijke vennootschap waarin de distributienetbeheerder participeert of de publiekrechtelijke rechtspersoon die participeert in de distributienetbeheerder, die in naam en voor rekening van de distributienetbeheerder belast is met de exploitatie van zijn net en de toepassing van openbaredienstverplichtingen;
138° /0 Wonen in Vlaanderen: het intern verzelfstandigd agentschap dat is opgericht bij het besluit van de Vlaamse Regering van 16 december 2005 tot oprichting van het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid Wonen in Vlaanderen;
138/1° Woningbouwwet: de wet van 9 juli 1971 tot regeling van de woningbouw en de verkoop van te bouwen of in aanbouw zijnde woningen;
139° wooneenheid : elke eenheid in een woongebouw die over de nodige woonvoorzieningen beschikt om autonoom te kunnen functioneren;
139° /1 zelfverbruik van energie: het zelf produceren en vervolgens momentaan verbruiken of opslaan van energie zonder dat de energie in het elektriciteitsdistributienet, het plaatselijk vervoernet van elektriciteit, een gesloten distributienet van elektriciteit of een warmtenet of koudenet geïnjecteerd wordt;
140° zorgwoning: gebouweenheid die voldoet aan de voorwaarden, vermeld in artikel 4.1.1, 18°, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009.
```

### flemish-energy-decree-2009 p-c02d3eb6c9a01c89bac8b503 (context by lk-872288c3-0e92-4d51-ad18-65e1144b6dc9)

```text
Een netbeheerder en zijn werkmaatschappij kunnen geen activiteiten ondernemen inzake de levering van elektriciteit en aardgas, tenzij voor de levering ervan in het kader van een openbaredienstverplichting die door of krachtens dit decreet is opgelegd.
```

### flemish-energy-decree-2010 p-fb6c9cafc75113798a9697da (context by lk-872288c3-0e92-4d51-ad18-65e1144b6dc9)

```text
§ 1. De begrippen en definities, vermeld in het decreet van 8 mei 2009 houdende algemene bepalingen betreffende het energiebeleid, zijn van toepassing op dit besluit.
```

### flemish-energy-decree-2010 p-5873610b28245c0d5d6e16fc (cited by lk-872288c3-0e92-4d51-ad18-65e1144b6dc9)

```text
§ 2. In dit besluit wordt verstaan onder :
1° aangesloten wooneenheid of residentieel gebouw : wooneenheid of residentieel gebouw, aangesloten op het distributienet;
2° aanvraag tot het verkrijgen van een stedenbouwkundige vergunning : de aanvraag tot het verkrijgen van een stedenbouwkundige vergunning als vermeld in artikel 4.2.1 van de Vlaamse Codex Ruimtelijke Ordening, zoals dat artikel gold voor de wijziging ervan bij het decreet van 25 april 2014 betreffende de omgevingsvergunning;
2° /1 aardwarmte uit de diepe ondergrond: aardwarmte vanaf een diepte van ten minste 500 meter ten opzichte van het TAW-referentiepunt (Tweede Algemene Waterpassing);
3° afrekeningsfactuur : de factuur voor de afrekening van een gemeten, geschatte of conventioneel overeengekomen verbruik over een bepaalde periode, met uitzondering van de facturen voor de betaling van voorschotten;
3°/0 afvalstof: elke stof of elk voorwerp waarvan de houder zich ontdoet, voornemens is zich te ontdoen of zich moet ontdoen met uitzondering van stoffen die doelbewust zijn gewijzigd of besmet om aan die definitie te voldoen;
3° /0/1 afvalwarmte en -koude: de warmte of koude die onvermijdelijk als bijproduct in industriële of stroomopwekkingsinstallaties of in de tertiaire sector wordt opgewekt, die ongebruikt zou terechtkomen in lucht of water zonder verbinding met een stadsverwarmings- of -koelingssysteem, als een warmte-krachtkoppelingsproces is gebruikt of zal worden gebruikt of als warmtekrachtkoppeling niet haalbaar is;
3°/0/2 agrarisch gebied: gebied zoals vermeld in artikel 2.2.6, §2, tweede lid, 4°, a), van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009;
3° /1 Algemene Groepsvrijstellingsverordening: verordening EG nr. 651/2014 van de Commissie van 17 juni 2014 waarbij bepaalde categorieën steun op grond van de artikelen 107 en 108 van het Verdrag met de interne markt verenigbaar worden verklaard, en alle latere wijzigingen;
3/2° appartementengebouw of multifunctioneel gebouw: een gebouw met minstens twee wooneenheden, een wooneenheid en minstens een andere eenheid, of minstens twee andere eenheden waarover de energiefactuur voor verwarming, koeling of warmwatervoorziening verdeeld moet worden;
4° ...;
4° /1 ...;
5° batterij elektrisch voertuig : een motorvoertuig, uitgerust met een aandrijving die bestaat uit uitsluitend een niet-perifere elektromotor als energieomzetter met een elektrisch oplaadbaar energieopslagsysteem, dat extern kan worden opgeladen;
6° beglazing: geheel van sponning, en de ruit of ruiten bestaande uit glas of een ander transparant materiaal;
7° beschermde afnemer : huishoudelijke eindafnemer of huishoudelijke eindafnemer van thermische energie waarbij op het adres van de aansluiting minstens één persoon gedomicilieerd is die behoort tot de lijst van residentiële klanten met een laag inkomen of in een kwetsbare situatie, vermeld in artikel 4 van de Programmawet van 27 april 2007, in artikel 2 van het ministerieel besluit van 30 maart 2007 tot vaststelling van maximumprijzen voor de levering van aardgas aan de beschermde residentiële afnemers met een laag inkomen of in een kwetsbare positie en artikel 2 van het ministerieel besluit van 30 maart 2007 tot vaststelling van maximumprijzen voor de levering van elektriciteit aan de beschermde residentiële afnemers met een laag inkomen of in een kwetsbare positie.;
8° besluit 2012/21/EU: het besluit 2012/21/EU van de Europese Commissie van 20 december 2011 betreffende de toepassing van artikel 106, lid 2, van het Verdrag betreffende de werking van de Europese Unie op staatssteun in de vorm van compensatie voor de openbare dienst, verleend aan bepaalde met het beheer van diensten van algemeen economisch belang belaste ondernemingen;
8°/0 besluit (EU) 2025/2630: besluit (EU) 2025/2630 van de Europese Commissie van 16 december 2025 betreffende de toepassing van artikel 106, lid 2, van het Verdrag betreffende de werking van de Europese Unie op staatssteun in de vorm van compensatie voor de openbare dienst, verleend aan bepaalde met het beheer van diensten van algemeen economisch belang belaste ondernemingen en tot intrekking van Besluit 2012/21/EU;
8° /1 beveiligde zending: een van de hierna volgende betekeningswijzen:
a) een aangetekend schrijven;
b) een afgifte tegen ontvangstbewijs;
```

### flemish-energy-decree-2010 p-e780fc308fad666b0da5cca4 (context by lk-872288c3-0e92-4d51-ad18-65e1144b6dc9)

```text
c) een andere door de Vlaamse Regering of de minister toegelaten betekeningswijze waarbij de datum van kennisgeving met zekerheid kan worden vastgesteld;
9° ...;
9°/0 biomassabrandstoffen: gasvormige of vaste brandstoffen die uit biomassa worden geproduceerd;
9° /1 biomethaan : een gas uit organisch-biologische stof dat geproduceerd is met hernieuwbare energiebronnen waarvan de eigenschappen werden gewijzigd als gevolg van een fysische en/of chemische behandeling om het uitwisselbaar te maken met aardgas van het net of het aardgas gebruikt voor voertuigen;
10° biotransportbrandstof : biomassa die wordt aangewend om een voertuig aan te drijven;
10°/0 bosbiomassa: van bosbouw afkomstige biomassa;
10° /1 brandstofcelwagen: een motorvoertuig, uitgerust met een aandrijving die bestaat uit uitsluitend een niet-perifere elektromotor als energieomzetter, gevoed door een brandstofcel;
11° bruikbare vloeroppervlakte : de som van de brutovloeroppervlakten van alle vloerniveaus binnen het beschermde volume van het gebouw, berekend volgens de door het VEKA vastgelegde specificaties;
11° /0 bruto nominaal (elektrisch) vermogen: het bruto geïnstalleerd elektrisch vermogen dat de productie-installatie maximaal kan leveren, en dat niet softwarematig of op een andere manier wordt begrensd;
11° /1 bruto thermisch vermogen : het door de constructeur in de technische specificaties van de installatie vermelde maximaal thermisch vermogen, met uitsluiting van het ingaand thermisch vermogen;
11/1/1° burgerparticipatie: het betrekken van minstens 200 burgers door hen financieel te laten participeren, bijvoorbeeld door het aanbieden van aandelen via een coöperatieve vennootschap, of door het aanbieden van een obligatielening;".
11/2° cataloguswaarde : de aanbevolen catalogusprijs van het voertuig in nieuwe staat bij verkoop aan een particulier, exclusief opties en inclusief werkelijk betaalde belasting over de toegevoegde waarde, zonder rekening te houden met enige korting, vermindering, rabat of restorno. Indien het voertuig zonder batterij wordt verkocht, maar deze batterij wordt gehuurd of geleased, dan wordt bij de cataloguswaarde standaard de huurprijs van de batterij, inclusief BTW, voor een periode van 36 maanden gerekend;
11/3° centrale verbruiksmeter voor het warmte-, koelings- of warmwaterverbruik: een warmtemeter of een warmwatermeter om het verbruik van verwarming, koeling en warm water te meten, op te slaan en weer te geven, geïnstalleerd bij de warmtewisselaar of het leveringspunt als de verwarming, de koeling of de warmwatervoorziening van een gebouw geleverd wordt door een warmte- of koudenet of door een centrale bron die verschillende gebouwen bedient;
12° certificaatgerechtigde : natuurlijke persoon of rechtspersoon die recht heeft op groenestroomcertificaten, overeenkomstig artikel 7.1.1 van het Energiedecreet van 8 mei 2009, of op warmtekrachtcertificaten, overeenkomstig artikel 7.1.2 van het Energiedecreet van 8 mei 2009;
13° certificatenverplichting : verplichting tot het inleveren van een aantal groenestroomcertificaten of warmtekrachtcertificaten, als vermeld in respectievelijk artikel 7.1.10 en 7.1.11 van het Energiedecreet van 8 mei 2009;
14° certificatiesoftware niet-residentieel: de software die ter beschikking wordt gesteld door het VEKA aan de energiedeskundigen type D voor de certificering van een of meer types van bestaande niet-residentiële gebouwen, waarmee het energieprestatiecertificaat niet-residentiële gebouwen kan worden opgesteld en waarmee de berekende resultaten en de gegevens die aan de grondslag liggen van het energieprestatiecertificaat niet-residentiële gebouwen, kunnen worden doorgestuurd naar de energieprestatiecertificatendatabank;
15° certificatiesoftware residentieel: de software die ter beschikking wordt gesteld door het VEKA aan de energiedeskundigen type A voor de certificering van bestaande residentiële gebouwen en bestaande kleine niet-residentiële gebouwen, en waarmee het energieprestatiecertificaat residentiële gebouwen, het energieprestatiecertificaat gemeenschappelijke delen en het energieprestatiecertificaat kleine niet-residentiële gebouwen kan worden opgesteld en waarmee de berekende resultaten en de gegevens die aan de grondslag liggen van het energieprestatiecertificaat residentiële gebouwen, het energieprestatiecertificaat gemeenschappelijke delen en het energieprestatiecertificaat kleine niet-residentiële gebouwen kunnen worden doorgestuurd naar de energieprestatiecertificatendatabank;
15° /1 collectief woongebouw: een residentiële gebouweenheid waarbij verschillende personen die geen huishouden vormen samen wonen met uitzondering van welzijns- of gezondheidsvoorzieningen, internaten in een onderwijsinstelling, slaap-, verblijf- en leefruimtes in kazernes, religieuze gebouwen en penitentiaire voorzieningen;
16° collectieve huisvesting : huisvesting waarbij verschillende personen buiten gezinsverband in hetzelfde residentiële gebouw zijn gedomicilieerd;
16° /1 DABM : het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
```

### flemish-energy-decree-2010 p-96007c69d09fd61d224daf8b (context by lk-872288c3-0e92-4d51-ad18-65e1144b6dc9)

```text
100/2° uitkapbos: ongelijkjarig en meestal meersoortig bos waaruit periodiek bomen worden geoogst terwijl het bos tot in lengte van jaren in stand blijft. Hier vindt dus geen vlaktegewijze eindkap plaats;
101° unieke code : een code die op een unieke wijze het energieprestatiecertificaat residentiële gebouwen of niet-residentiële gebouwen identificeert en onder andere een unieke identificatie van de ligging van het gebouw en van de energiedeskundige respectievelijk type A of type D bevat;
101° /1 uniek loket: het unieke loket dat opgericht is bij het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021;
102° utiliteitsvoorzieningen : voorzieningen die nodig zijn voor de goede werking van de warmtekrachtinstallatie of de installatie voor productie van energie uit hernieuwbare energiebronnen, of die nodig zijn om de gebruikte energiebron voor de opwekking van elektriciteit of mechanische energie geschikt te maken;
102/1° van landbouw, aquacultuur, visserij of bosbouw afkomstige residuen: de residuen die rechtstreeks afkomstig zijn uit de landbouw, de aquacultuur, de visserij of de bosbouw, met uitsluiting van residuen van aanverwante bedrijfstakken of van verwerking;
102/2° vaste biomassa: vaste brandstof voor andere energiedoeleinden dan vervoer, waaronder elektriciteit, verwarming en koeling, die geproduceerd is uit biomassa;
102° /3 verbouwlening: de lening, vermeld in artikel 7.9.2/0/8;
102°/4 vereniging van mede-eigenaars: wat titel VII, hoofdstuk IX, afdeling II, onderafdeling I/2 betreft: de vereniging van mede-eigenaars zoals vermeld in artikel 3.86 van het Burgerlijk Wetboek, of, indien van toepassing, de deelvereniging of hoofdvereniging zoals vermeld in artikel 3.84, vierde lid, van het Burgerlijk Wetboek, elk voor de gemeenschappelijke delen waarvoor deze bevoegd zijn zoals bepaald in de basisakte;
103° verhuur :
a) de gewone huur, als het gaat over een verhuur over een periode van meer dan twee maanden, de onroerende leasing en de woninghuur van residentiële gebouwen of residentiële gebouweenheden;
b) de gewone huur, als het gaat over een verhuur over een periode van meer dan twee maanden, de handelshuur, de onroerende leasing en de concessies van niet-residentiële gebouwen of niet-residentiële gebouweenheden;
103° /1 verificatiebureau: de onafhankelijke en neutrale organisatie opgericht bij artikel 4 van de Energiebeleidsovereenkomst voor de verankering van en voor blijvende energie-efficiëntie in de Vlaamse energie-intensieve industrie;
104° ...;
104/1° vernieuwd constructieonderdeel : het constructieonderdeel waarvan de bestaande dragende structuur geheel of gedeeltelijk wordt vervangen;
104°/2 verordening (EU) 2023/2831: verordening (EU) 2023/2831 van de Commissie van 13 december 2023 betreffende de toepassing van de artikelen 107 en 108 van het Verdrag betreffende de werking van de Europese Unie op de-minimissteun;
104° /3 verwarmingssysteem: een combinatie van de bestanddelen die nodig zijn voor een vorm van inpandige luchtbehandeling, waardoor de temperatuur wordt verhoogd;
105° vestigingseenheid : een plaats die geografisch gezien geïdentificeerd kan worden door een adres, waar ten minste een activiteit van de onderneming, de niet-commerciële instelling of de publiekrechtelijke rechtspersoon wordt uitgeoefend of vanwaaruit de activiteit wordt uitgeoefend, als vermeld in artikel I.2, 16° van het Wetboek van economisch recht;
105/1° VLAREL : het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu;
105° /1/1. Voertuigdelen: het systematisch en beurtelings door vooraf bepaalde personen gebruiken van één of meerdere voertuigen tegen betaling via een vereniging voor voertuigdelen, met uitzondering van het gebruik van voertuigen bestemd voor gewone verhuur of huurkoop;
105/2° warmtekostenverdeler: een instrument om het energieverbruik van verwarmingsradiatoren onderling te verdelen;
```

### flemish-energy-decree-2010 p-fe04d8cfeaf9a1664b349d1c (cited by lk-872288c3-0e92-4d51-ad18-65e1144b6dc9)

```text
105° /2/1 warmteopwekker: het onderdeel van een verwarmingssysteem dat nuttige warmte genereert via één of meerdere van de volgende processen:
a) de verbranding van brandstof in bijvoorbeeld een cv-ketel;
b) het joule-effect, dat plaatsvindt in de verwarmingselementen van een verwarmingssysteem met elektrische weerstand;
c) het opvangen van warmte uit de lucht, ventilatieafvoerlucht, of een water- of aardwarmtebron met behulp van een warmtepomp.
105/3° waterrijke gebieden: de gebieden met moerassen, vennen, veen- of plasgebieden, natuurlijk of kunstmatig, blijvend of tijdelijk, met stilstaand of stromend water, zoet, brak of zout, met inbegrip van zeewater, waarvan de diepte bij eb niet meer dan zes meter bedraagt;
106° welzijnsvoorziening : een organisatie die erkend is door de Vlaamse Gemeenschap en activiteiten uitoefent op het gebied van het gezin, het maatschappelijk welzijn, het onthaal en de integratie van inwijkelingen, de mindervaliden, de bejaarden, de jeugdbescherming en de sociale hulpverlening aan gedetineerden met het oog op hun sociale re-integratie, vermeld in artikel 5, § 1, II, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen;
107° werkdag : elke dag van de week, met uitzondering van zaterdag, zondag en de wettelijke feestdagen;
107° /1 wettelijke rentevoet: wat hoofdstuk IX van titel VII betreft: de rentevoet zoals bepaald in artikel 2, § 1, van de wet van 5 mei 1865 betreffende de lening tegen interest;
108° Wonen-Vlaanderen : het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid Wonen-Vlaanderen, opgericht bij het besluit van de Vlaamse Regering van 16 december 2005 tot oprichting van het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid Wonen-Vlaanderen;
108° /1° woning: wat hoofdstuk IX van titel VII betreft: elk onroerend goed of het deel ervan dat ontworpen of aangepast is om afzonderlijk te worden gebruikt, dat hoofdzakelijk bestemd is voor de huisvesting, dat gelegen is in het Vlaamse Gewest, dat dient als hoofdverblijfplaats van een gezin of alleenstaande en waarvan één of meer uitsluitend natuurlijke personen eigenaar zijn;
108° /2° woongebouw: wat afdeling I, hoofdstuk IV van titel VI en hoofdstuk XI van titel VII betreft: een gebouw met minstens twee wooneenheden of een wooneenheid en minstens een niet-residentiële eenheid;
108° /3 Woonmaatschappij: de vennootschap zoals vermeld in artikel 4.36, § 1 van de Vlaamse Codex wonen van 2021
109° zelfopwekkingsinstallatie : een elektriciteitsopwekkingsinstallatie, zonder warmtebenuttiging, waarmee een natuurlijke of rechtspersoon elektriciteit produceert die hoofdzakelijk bestemd is voor eigen gebruik;
109/1° zero-emissie voertuig : een batterij elektrisch voertuig of een voertuig uitsluitend aangedreven door een elektrische motor gevoed door een brandstofcel;
110° nieuwbouw : het optrekken van een nieuw gebouw of het optrekken van een groot nieuw deel aan een bestaand gebouw met een beschermd volume dat groter is dan 800 m3, of met minstens een wooneenheid, al dan niet voorafgegaan door sloopwerken, gedeeltelijke herbouw, herbouw, of het ontmantelen van een gebouw;
111° ontmantelen : het verbouwen van een gebouw met een beschermd volume dat, voorafgaand aan de werken, groter is dan 3 000 m3, waarbij de dragende structuur van het gebouw behouden blijft, maar waarbij de installaties om een specifiek binnenklimaat te realiseren en minstens 75% van de scheidingsconstructies die grenzen aan de buitenomgeving worden vervangen;
112° renovatie: voor zover het geen ontmanteling, gedeeltelijke herbouw, herbouw of ingrijpende energetisch renovatie betreft:
a) het uitvoeren van aanpassingswerkzaamheden aan een bestaand gebouw, met inbegrip van het bouwen van een klein nieuw deel aan een bestaand gebouw, waarbij het nieuwe deel een beschermd volume heeft dat kleiner is dan of gelijk is aan 800 m® en geen extra wooneenheden bevat, al dan niet voorafgegaan door sloopwerken;
b) een functiewijziging met een beschermd volume kleiner dan of gelijk aan 800m3;
113° functiewijziging: de wijziging van de functie van een bestaand gebouw of een deel ervan, waarbij na de functiewijziging, in tegenstelling tot voordien energie verbruikt wordt om een specifieke binnentemperatuur te verkrijgen of de wijziging van industrie naar residentieel of niet-residentieel gebouw, als het geen ontmanteling betreft.
```

### flemish-energy-decree-2010 p-5804142fb907709b840304d9 (context by lk-872288c3-0e92-4d51-ad18-65e1144b6dc9)

```text
§ 1. Het energiehuis voorziet, naast het verstrekken en beheren van leningen, in elke stad of gemeente binnen zijn werkingsgebied verplicht in de volgende dienstverlening en activiteiten:
1° inwoners informeren, adviseren en begeleiden door een laagdrempelig energieloket aan te bieden waar inwoners terecht kunnen met hun energievragen en vragen over woningkwaliteit;
2° gestructureerde basisinformatie aanbieden over minstens:
a) relevante gemeentelijke, provinciale, gewestelijke en federale energiebeleidsmaatregelen;
b) energiepremies en -leningen, inclusief leningen bij de financiële sector;
c) energetische renovatie;
d) woningkwaliteit;
e) de verbouwlening;
3° particulieren begeleiden en ondersteunen bij minstens:
a) de aanvragen van de premies en leningen, vermeld in punt 2°;
b) het uitvoeren van de leveranciersvergelijking en, in voorkomend geval, bij de wijziging van energieleverancier;
c) het aanvragen en vergelijken van offertes voor energetische renovatiewerken en renovatiewerken in het kader van de woningkwaliteit;
d) de voorbereiding en de uitvoering van energetische renovatiewerken en renovatiewerken in het kader van de woningkwaliteit, inclusief via een collectieve aanpak;
e) de interpretatie van thermografische informatie, de zonnekaart, de resultaten na een energiescan en het energieprestatiecertificaat;
4° uitvoerende lokale diensten coördineren, onder meer van de door de respectievelijke gemeente aangeduide uitvoerders van de energiescans, en, in voorkomend geval, correct doorverwijzen;
5° voor huishoudelijke afnemers van wie het inkomen, berekend conform artikel 5.186, eerste lid, 6° en 7°, tweede, derde en vierde lid, en artikel 5.187, eerste lid, van het Besluit Vlaamse Codex Wonen van 2021, niet hoger is dan de grenzen, vermeld in artikel 5.187, tweede lid, 2°, van het voormelde besluit, tot en met 31 juli 2032 één begeleidings- en ondersteuningstraject opstarten voor energetische renovatiewerken en renovatiewerken in het kader van de woningkwaliteit;
6° het opstarten tot en met 31 december 2026 van een renovatiebegeleiding bij de uitvoering van energetische investeringen en investeringen in het kader van de woningkwaliteit in residentiële gebouwen, gelegen in het Vlaamse Gewest, met een energieprestatiecertificaat dat niet ouder is dan 2019, met het oog op een verbetering tot energielabel C of beter in het geval van eengezinswoningen en collectieve woongebouwen met een label E of F, of een verbetering tot label B of beter voor wooneenheden met een label D, E of F, en waarbij de eigenaar behoort tot de doelgroep van:
a) huishoudelijke afnemers met een inkomen dat de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, niet overstijgt en die de woning uiterlijk na de werken waarvoor de begeleiding is aangevraagd, en in elk geval binnen zesendertig maanden nadat de begeleiding werd toegekend zelf bewonen als hoofdverblijfplaats;
b) huishoudelijke afnemers die zich samen met een woonmaatschappij in een huurbelofte ertoe verbinden om de woning waarvoor de begeleiding werd aangevraagd, uiterlijk na de werken en voor een duur van minstens negen jaar te verhuren aan de betreffende woonmaatschappij met het oog op onderverhuring door de woonmaatschappij met een geldig conformiteitsattest, als vermeld in als vermeld in artikel 3.6 van de Vlaamse Codex Wonen van 2021, voor de gehele periode van onderverhuring;
c) huishoudelijke afnemers die op eer verklaren om de woning, die zij verhuren en waarvoor de begeleiding werd aangevraagd, uiterlijk na de uitvoering van de werken te verhuren aan een gezin of een alleenstaande met een huurovereenkomst op basis van titel 2 van het Vlaams Woninghuurdecreet van 9 november 2018, waarbij het gezin of de alleenstaande de woning gebruikt als hoofdverblijfplaats, aan een in de huurovereenkomst opgenomen huurprijs die werd vastgelegd op basis van het gemiddelde van de vork van de webtoepassing, vermeld in artikel 5.111 van de Vlaamse Codex Wonen van 2021, en die maximaal 900 euro bedraagt;
```

### flemish-energy-decree-2010 p-fcd4f28435de16d6758d8d10 (context by lk-880ccecb-036c-4116-9827-fd5dc3435be2, lk-ad4fad34-af90-46f0-ae74-c08aea3c8d10)

```text
§ 2. Het VEKA beoordeelt voor 1 april het ingediende ontwerp-REG-rapport, vermeld in paragraaf 1, en stelt vast of de verplichtingen, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2 en artikel 6.4.1/7 tot en met 6.4.1/10 en artikel 12.3.29, alsook de verplichting tot uitbetaling van de tegemoetkomingen, berekend volgens artikel 5.191, voor de werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 4° en 7°, van het Besluit Vlaamse Codex Wonen van 2021, al dan niet zijn nageleefd door de elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit.
Als het VEKA binnen die termijn geen beslissing meedeelt, wordt het ontwerp-REG-rapport goedgekeurd.
Het goedgekeurde ontwerp-REG-rapport wordt bewaard in de databank voor premies en subsidies, vermeld in artikel 12.4.1 van het Energiedecreet van 8 mei 2009.
Als de elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit het oneens is met de beslissing van het VEKA, kan hij binnen dertig kalenderdagen na de kennisgeving de minister met een aangetekende brief op de hoogte brengen van zijn tegenargumenten. Als de elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit bij het verstrijken van die termijn geen tegenargumenten heeft geformuleerd, wordt de beslissing als definitief beschouwd.
De minister neemt binnen dertig kalenderdagen na de kennisgeving van de tegenargumenten van de elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit een definitieve beslissing over de onderwerpen waarvoor de elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit tegenargumenten heeft geformuleerd. De door de minister genomen beslissingen worden toegepast. Als de minister binnen de termijn van dertig kalenderdagen geen beslissing neemt, worden de tegenargumenten van de elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit goedgekeurd.
De minister legt jaarlijks per mededeling aan de Vlaamse Regering een samenvattend rapport voor over de uitvoering van de verplichtingen door de elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit in het voorafgaande kalenderjaar.
```

### flemish-energy-decree-2010 p-56c43397b365091b2799eb0e (cited by lk-880ccecb-036c-4116-9827-fd5dc3435be2, lk-ad4fad34-af90-46f0-ae74-c08aea3c8d10)

```text
§ 3. Elke elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit legt maandelijks aan het VEKA een rapport voor over het aantal aangevraagde, uitbetaalde en geweigerde dossiers per premiecategorie, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2 en artikel 6.4.1/8 tot en met 6.4.1/9/1 en artikel 12.3.29, alsook het aantal aangevraagde, uitbetaalde en geweigerde dossiers per categorie van tegemoetkomingen, berekend volgens artikel 5.191, voor de werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 4° en 7°, van het Besluit Vlaamse Codex Wonen van 2021, van de voorgaande maand. De minister legt vast welke gegevens in dat rapport moeten worden opgenomen.
Elke elektriciteitsdistributienetbeheerder maakt voor de maandrapportering over het aantal aangevraagde, uitbetaalde en geweigerde dossiers per premiecategorie, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1, alsook voor de rapportering over het aantal aangevraagde, uitbetaalde en geweigerde dossiers voor de tegemoetkomingen, berekend volgens artikel 5.191, voor de werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 4° en 7°, van het Besluit Vlaamse Codex Wonen van 2021, gebruik van de rapporteringsmodule van het unieke loket. De minister legt vast welke gegevens in dat rapport opgenomen worden.
Elke elektriciteitsdistributienetbeheerder of elke beheerder van het plaatselijk vervoernet van elektriciteit legt ook maandelijks een rapport voor over het aantal klachten dat is ingediend tegen beslissingen over premiedossiers.
De minister kan bijkomende rapporteringsverplichtingen opleggen aan de elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit naast het samenvattende rapport over de uitvoering van de verplichtingen door de elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit in het voorafgaande kalenderjaar, vermeld in paragraaf 1 en 2. De minister legt vast op welke manier aan die rapporteringsverplichtingen moet worden voldaan.
```

### flemish-energy-decree-2010 p-e1195e3ec1fcc2961188364a (context by lk-880ccecb-036c-4116-9827-fd5dc3435be2, lk-ad4fad34-af90-46f0-ae74-c08aea3c8d10)

```text
§ 4. Elektriciteitsdistributienetbeheerders en beheerders van het plaatselijk vervoersnet van elektriciteit stellen per premiecategorie, vermeld in titel VI, hoofdstuk IV, afdeling I, alle informatie waarover ze beschikken over de interpretatie- en beslissingsregels voor het verstrekken van die premies, alsook wijzigingen ervan, ter beschikking van het VEKA, op eenvoudig verzoek van het VEKA of uit eigen beweging.
```

