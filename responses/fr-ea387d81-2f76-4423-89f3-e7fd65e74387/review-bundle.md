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
  "seconds": 10.2,
  "detail": "run by the remote factory executor at 19a05b1f428423299e33d5bd79244c34b723fb18"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.8,
  "detail": "run by the remote factory executor at 19a05b1f428423299e33d5bd79244c34b723fb18"
 }
]
```

## lk-c6f3a082-67e0-4a83-bf10-cd26a419e5b3

- inputSha256: `0a6577029212209219ab8a26751c94df79715ef7adb96ff959dccad4157d1f06`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-974d6a22932db77a4e270b25 (context), flemish-energy-decree-2010/p-edc49953b2738e6c77ed594b (cited), flemish-energy-decree-2010/p-819da9767a43ca892f0c21b5 (cited), flemish-energy-decree-2010/p-a7789b74068464c27b073368 (context), flemish-energy-decree-2010/p-4392e24cce9dc9abb9732827 (cited), flemish-energy-decree-2010/p-557acfb0c41390f261f225fb (context), flemish-energy-decree-2010/p-5f0b638e9bafb0b6ca4932b1 (cited), flemish-energy-decree-2010/p-2f36d55dfde4a6ae2872574a (cited), flemish-energy-decree-2010/p-dd23119c211f2b63494b31fe (context), flemish-energy-decree-2010/p-5a5ed49797f116a9d5936511 (context), flemish-energy-decree-2010/p-dd3bb0c56b72dfd753577538 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c6f3a082-67e0-4a83-bf10-cd26a419e5b3","kind":"financial","title":"Historical total-renovation voucher (Energiebesluit art. 6.4.1/1/3): conditions for activation; no new vouchers since 1 January 2021, apart from a choice for 2021 invoices applied for before 1 July 2022","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-edc49953b2738e6c77ed594b","versionId":"1447951","versionStart":"2022-07-01","quote":"Investeerders in woningen, wooneenheden of woongebouwen die vóór 1 januari 2006 zijn aangesloten op het elektriciteitsdistributienet of waarvoor de aanvraag van een stedenbouwkundige vergunning dateert van vóór 1 januari 2006, kunnen vanaf 1 januari 2017 een voucher totaalrenovatie activeren als ze in hun woning, wooneenheid of woongebouw binnen een periode van vijf jaar minstens drie van de volgende zeven energiebesparende investeringen plannen uit te voeren:"},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-4392e24cce9dc9abb9732827","versionId":"1536094","versionStart":"2026-01-01","quote":"De voormelde aanvragers zijn voor de voormelde woning, het voormelde collectieve woongebouw of de voormelde wooneenheid uitgesloten van de premie, vermeld in artikel 6.4.1/1/3."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-4392e24cce9dc9abb9732827","versionId":"1536094","versionStart":"2026-01-01","quote":"2° er is nog geen voucher, vermeld in artikel 6.4.1/1/3, geactiveerd;"},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-2f36d55dfde4a6ae2872574a","versionId":"1536094","versionStart":"2026-01-01","quote":"§4. Vanaf 1 januari 2021 kunnen geen nieuwe vouchers als vermeld in artikel 6.4.1/1/3, worden geactiveerd."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-2f36d55dfde4a6ae2872574a","versionId":"1536094","versionStart":"2026-01-01","quote":"1° de voucher, vermeld in artikel 6.4.1/1/3 is voor 1 januari 2021 nog niet geactiveerd;\n2° de eerste eindfactuur voor de gedane investeringen heeft een datum vanaf 1 januari 2021 tot en met 31 december 2021;\n3° de aanvragers- kunnen voor de eindfactuur, vermeld in punt 2°, een ondertekende bestelbon of ondertekende offerte voorleggen die dateert van vóór 1 januari 2021;\n4° de aanvraag van de premie voor de investeringen die op de eindfactuur, vermeld in punt 2°, vermeld zijn, wordt ingediend voor 1 juli 2022."},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-819da9767a43ca892f0c21b5","versionId":"1447951","versionStart":"2022-07-01","quote":"dan telt elke investering in beglazing, spouwmuurisolatie of isolatie langs de buitenzijde van een buitenmuur, in afwijking van het eerste lid, niet mee als een van de zeven investeringen."},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-5f0b638e9bafb0b6ca4932b1","versionId":"1536094","versionStart":"2026-01-01","quote":"Het recht op een geactiveerde voucher, vermeld in artikel 6.4.1/1/3, van de nieuwe houder van het zakelijk recht wordt beëindigd op de datum van de eigendomsoverdracht."},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-edc49953b2738e6c77ed594b","versionId":"1447951","versionStart":"2022-07-01","quote":"1° dak- of zoldervloerisolatie, met een nieuw te isoleren oppervlakte van minimaal 30 m2;\n2° isolatie van buitenmuren, bestaande uit isolatie aan de buitenzijde, aan de binnenzijde of in de spouw, met een nieuw te isoleren oppervlakte van minimaal 30 m2;\n3° isolatie van vloeren op volle grond of van plafonds van kelders of verluchte ruimtes onder een verwarmde ruimte, met een nieuw te isoleren minimaal oppervlakte van 30 m2;\n4° plaatsing van beglazing, met nieuw te plaatsen beglazing van minimaal 5 m2;\n5° plaatsing van een thermisch zonnecollectorsysteem;\n6° plaatsing van een warmtepomp;\n7° plaatsing van een ventilatiesysteem."},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-edc49953b2738e6c77ed594b","versionId":"1447951","versionStart":"2022-07-01","quote":"Voor de isolatie- en beglazingsinvesteringen moet de woning, de wooneenheid of het woongebouw na uitvoering van de aangegeven investeringen binnen het beschermd volume volledig zijn geïsoleerd tot op de niveaus, vermeld in artikel 6.4.1/1 voor eindfacturen vanaf 2017."},{"id":"e10","sourceId":"flemish-energy-decree-2010","passageId":"p-edc49953b2738e6c77ed594b","versionId":"1447951","versionStart":"2022-07-01","quote":"De voucher kan worden geactiveerd zodra de premie-aanvraag voor de eerste investering met eindfactuur vanaf 1 januari 2017 wordt ingediend of in elke daarna volgende premie-aanvraag."},{"id":"e11","sourceId":"flemish-energy-decree-2010","passageId":"p-5f0b638e9bafb0b6ca4932b1","versionId":"1536094","versionStart":"2026-01-01","quote":"In afwijking van het eerste tot en met het derde lid komen aanvragers die vanaf 1 januari 2021 de nieuwe houder van het zakelijk recht van de woning, het collectieve woongebouw of de wooneenheid zijn geworden, in aanmerking voor de premie, vermeld in dit artikel. In hoofde van de nieuwe houder van het zakelijk recht wordt het recht op een geactiveerde voucher, vermeld in artikel 6.4.1/1/3, beëindigd."},{"id":"e12","sourceId":"flemish-energy-decree-2010","passageId":"p-819da9767a43ca892f0c21b5","versionId":"1447951","versionStart":"2022-07-01","quote":"Per woning en wooneenheid kan maar één voucher totaalrenovatie worden geactiveerd. De voucher blijft verbonden aan de woning of wooneenheid."},{"id":"e13","sourceId":"flemish-energy-decree-2010","passageId":"p-edc49953b2738e6c77ed594b","versionId":"1447951","versionStart":"2022-07-01","quote":"Om als een tijdige uitvoering te worden beschouwd als vermeld in het derde lid, moeten de eindfacturen van de investeringen binnen een periode van vijf jaar vallen vanaf de datum van de eindfactuur van de investering waarmee de voucher is geactiveerd."}],"actor":{"text":"Investor in qualifying dwelling or residential building","evidenceIds":["e1"]},"action":{"text":"Could activate a total-renovation voucher when planning the specified investment combination; no new voucher can be activated from 1 January 2021","evidenceIds":["e1","e4"]},"conditions":[{"text":"The dwelling, housing unit or residential building was connected to the electricity distribution grid before 1 January 2006, or its planning-permit application dates from before 1 January 2006.","evidenceIds":["e1"]},{"text":"The investor plans at least three of seven investments within five years: (1) roof or attic-floor insulation of at least 30 m2 newly insulated; (2) external-wall insulation (outside, inside or cavity) of at least 30 m2; (3) insulation of floors on solid ground or of ceilings of cellars or ventilated spaces under a heated space of at least 30 m2; (4) glazing of at least 5 m2 newly placed; (5) a thermal solar collector system; (6) a heat pump; (7) a ventilation system.","evidenceIds":["e1","e8"]},{"text":"For the insulation and glazing investments, the dwelling, unit or building must, after the indicated investments, be fully insulated within the protected volume to the levels of art. 6.4.1/1 for final invoices from 2017.","evidenceIds":["e9"]}],"exceptions":[{"text":"Art. 6.4.1/1/4, § 1 (version from 1 January 2026): applicants of the deep-renovation premium of art. 6.4.1/1/4 are, for that dwelling, collective residential building or housing unit, excluded from the art. 6.4.1/1/3 premium; and that premium requires that no voucher under art. 6.4.1/1/3 has already been activated.","evidenceIds":["e2","e3"]},{"text":"Where a combined premium (former art. 6.4.1/1/2) was granted on a 2017 final invoice for glazing, cavity-wall insulation or outside insulation of an external wall, each such investment does not count as one of the seven investments.","evidenceIds":["e6"]},{"text":"Art. 6.4.1/1/4, § 4, second paragraph: by derogation from the 2021 cut-off, applicants could choose between the art. 6.4.1/1/4 premium and the art. 6.4.1/1/3 premium if the voucher had not been activated before 1 January 2021, the first final invoice was dated in 2021, a signed order form or quotation from before 1 January 2021 existed, and the premium application was filed before 1 July 2022. That route is closed.","evidenceIds":["e5"]}],"timing":[{"text":"Activation possible from 1 January 2017, when the premium application for the first investment with a final invoice from 1 January 2017 is filed or in any later premium application (art. 6.4.1/1/3).","evidenceIds":["e1","e10"]},{"text":"From 1 January 2021 no new vouchers can be activated (art. 6.4.1/1/4, § 4, first paragraph); the only derogation required a premium application before 1 July 2022. New activations are therefore no longer possible.","evidenceIds":["e4","e5"]},{"text":"The voucher stays attached to the dwelling or housing unit (art. 6.4.1/1/3). Only for a person who became the new holder of the real right in the dwelling, collective residential building or housing unit from 1 January 2021 does the right on an activated voucher end, on the date of the transfer of ownership (art. 6.4.1/1/4, § 3, fourth paragraph); by derogation from § 3, first to third paragraphs, that new holder is eligible for the art. 6.4.1/1/4 premium. For transfers before 1 January 2021 this end does not apply.","evidenceIds":["e7","e11","e12"]},{"text":"Supplements count only for timely execution: the final invoices of the investments must fall within five years from the date of the final invoice of the investment with which the voucher was activated. As vouchers could be activated only until 31 December 2020, or under the choice route for a first final invoice dated in 2021, these five-year periods end by 31 December 2026 at the latest on this reading.","evidenceIds":["e13","e4","e5"]}],"limitations":["Archived article 6.4.1/1/3., publisher version 1447951; start metadata 2022-07-01T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","Historical voucher regime: no new activations from 1 January 2021 (see timing); do not infer availability for new applications.","LR5 improvement 2026-12-17: added the binding cut-off of art. 6.4.1/1/4, § 4 (no new vouchers from 1 January 2021; derogating choice route closed with applications before 1 July 2022), the mutual exclusion with the art. 6.4.1/1/4 premium (§ 1), the minimum areas of the seven investments, the full-insulation requirement and the 2017 combined-premium counting exclusion. Art. 6.4.1/1/4 is quoted in publisher version 1536094 (from 2026-01-01), the only archived version; earlier wording was not read. Art. 6.4.1/1/3 and 6.4.1/1/4 are not amended by the decree of 29 May 2026.","The activation conditions are historical and matter only for vouchers activated before 1 January 2021 or under the 2021 choice route; they do not open new activations. Ministerial technical requirements for the ventilation system and executors (art. 6.4.1/1/3) are not archived (UNKNOWN). One voucher per dwelling or unit is a separate record (lk-a13d95ef-c1ae-4d38-8f07-52d6b1a39e84), which also states the end of the voucher right for new holders from 2021.","Whether a supplement can still be paid after the individual premiums of art. 6.4.1/1 closed for applications after 28 February 2026 is not settled by the archived text and stays UNKNOWN."],"legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"The text says that a voucher could be activated from 1 January 2017, but the quoted versions of arts. 6.4.1/1/3 and 6.4.1/1/4 start on 1 July 2022 and 1 January 2026. The wording that applied when vouchers were activated is not archived."},"applicationUntil":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e4","e5"],"note":"Exclusive, for the activation of vouchers. New activations stopped on 1 January 2021 (art. 6.4.1/1/4, § 4, first paragraph); the only later route, for a first final invoice dated in 2021, needed a premium application before 1 July 2022 (second paragraph, 4°). For vouchers already activated the five-year period can run until 31 December 2026, see transitional."},"transitional":[{"text":"A voucher activated in time keeps its effect: the supplement counts investments whose final invoices fall within five years from the final invoice with which the voucher was activated. On this reading the last of these periods ends on 31 December 2026.","evidenceIds":["e13","e4","e5"]}],"verifiedOn":"2026-12-24"}}
```

## lk-d471f3d7-69c3-4996-a09e-68abc3d4e5f6

- inputSha256: `d72d5121765a64efa277386c0ccc6c6f006a0a13dd6b4e0f1c24defc3ac8f377`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-441e67c1b78a7839e40abc01 (context), flemish-energy-decree-2010/p-d471f3d769c3e996e09e68ab (cited), flemish-energy-decree-2010/p-9d37f196766325c7af4d5c9b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d471f3d7-69c3-4996-a09e-68abc3d4e5f6","kind":"exception","title":"Expired (only from 1 November 2022 to 30 April 2023): the electricity distribution system operator did not ask the local advisory committee to switch off the minimum supply (Energiebesluit art. 12.3.31, by derogation from art. 5.3.10, § 1)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-d471f3d769c3e996e09e68ab","versionId":"1457682","versionStart":"2022-10-31","quote":"In afwijking van artikel 5.3.10, § 1, dient de elektriciteitsdistributienetbeheerder in de periode van 1 november 2022 tot en met 30 april 2023 geen verzoek tot uitschakeling van de minimale levering in bij de lokale adviescommissie."}],"actor":{"text":"Electricity distribution network operator","evidenceIds":["e1"]},"action":{"text":"From 1 November 2022 to 30 April 2023, did not file requests with the local advisory committee to switch off the minimum electricity supply","evidenceIds":["e1"]},"timing":[{"text":"1 November 2022 through 30 April 2023.","evidenceIds":["e1"]}],"limitations":["Archived article 12.3.31., publisher version 1457682; start metadata 2022-10-31T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","Expired temporary derogation, household context only."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-01","evidenceIds":["e1"],"note":"First day of the period in art. 12.3.31. The archived version of the article itself starts on 31 October 2022."},"applicationUntil":{"status":"KNOWN","value":"2023-05-01","evidenceIds":["e1"],"note":"Exclusive. The last day of the period in art. 12.3.31 is 30 April 2023."},"verifiedOn":"2026-12-24"}}
```

## lk-db08a38e-2a9a-4d96-a469-5c88109e84f7

- inputSha256: `9fb9806042d71e7afd3d22f80eb60f8e3391aac440f19dfdca89e9d9315d3437`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-2d62659d7b6b9d810d1366ab (cited), flemish-energy-decree-2010/p-48a0cbc707dd890a35e0b56d (cited), flemish-energy-decree-2010/p-eced4a9acffa467c4f1cf552 (cited), flemish-energy-decree-2010/p-fd7804b880d61b68e32b498d (context), flemish-energy-decree-2010/p-8a30aa717b161f6966e4b6dd (cited), flemish-energy-decree-2010/p-7d75f2d25d2c81d20a5b867e (context), flemish-energy-decree-2010/p-0d8e388e10b61d0e6c21c704 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-db08a38e-2a9a-4d96-a469-5c88109e84f7","kind":"financial","title":"Closed scheme (applications until 31 December 2025): Flemish Energiebesluit art. 7.16.2, § 4, electrical capacity used to calculate the retroactive investment premium for non-photovoltaic installations of at most 10 kVA, and how that capacity is proven","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-48a0cbc707dd890a35e0b56d","versionId":"1533957","versionStart":"2025-11-21","quote":"Voor het bepalen van de hoogte van deze retroactieve investeringspremie wordt het nominaal elektrisch vermogen (kWe) gebruikt dat op 28 februari 2021 op het EAN-nummer is aangesloten. Het nominaal elektrisch vermogen wordt beperkt tot 10 kWe. Dit vermogen wordt aangetoond op basis van een installatiefactuur of een AREI-keuringsattest."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-48a0cbc707dd890a35e0b56d","versionId":"1533957","versionStart":"2025-11-21","quote":"Indien dit vermogen niet aangetoond kan worden, wordt het vermogen genomen dat door de elektriciteitsdistributienetbeheerder gebruikt wordt voor de aanrekening van het prosumententarief, en dit beperkt tot 10 kilowatt."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-8a30aa717b161f6966e4b6dd","versionId":"1533957","versionStart":"2025-11-21","quote":"Het Vlaamse Gewest verleent een retroactieve investeringspremie aan de eigenaars van decentrale productie-installaties met een nominaal vermogen van maximaal 10 kVA die in dienst zijn genomen in de periode van 1 januari 2006 tot en met 31 december 2020, en die gebruik maken van een andere technologie dan fotovoltaīsche zonne-energie."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-2d62659d7b6b9d810d1366ab","versionId":"1533957","versionStart":"2025-11-21","quote":"De aanvrager komt in aanmerking voor de retroactieve investeringspremie, als hij zich, op straffe van onontvankelijkheid van de aanvraag, uiterlijk zes maanden na de plaatsing van de digitale meter en niet later dan 31 december 2025 aanmeldt via een webapplicatie"},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-2d62659d7b6b9d810d1366ab","versionId":"1533957","versionStart":"2025-11-21","quote":"2° de aanvraag wordt uiterlijk 31 december 2025 ingediend door de aanvrager via de webapplicatie, vermeld in het eerste lid."},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-2d62659d7b6b9d810d1366ab","versionId":"1533957","versionStart":"2025-11-21","quote":"op straffe van onontvankelijkheid, een aanvraag worden ingediend binnen zes maanden vanaf de dag van de inwerkingtreding van dit artikel."},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-eced4a9acffa467c4f1cf552","versionId":"1533957","versionStart":"2025-11-21","quote":"Als de eigenaar vanaf de dag van de inwerkingtreding van dit artikel zelf op eigen initiatief aan de elektriciteitsdistributienetbeheerder vraagt om een digitale meter te installeren"},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-eced4a9acffa467c4f1cf552","versionId":"1533957","versionStart":"2025-11-21","quote":"31 december 2023, wordt de retroactieve investeringspremie die conform paragraaf 4 is vastgesteld, verhoogd met 100 euro."}],"actor":{"text":"Calculation of the retroactive investment premium of art. 7.16.2 for owners of decentralised non-photovoltaic production installations of at most 10 kVA commissioned from 1 January 2006 to 31 December 2020","evidenceIds":["e1","e3"]},"action":{"text":"Use the nominal electrical capacity (kWe) connected to the EAN number on 28 February 2021, capped at 10 kWe, proven by an installation invoice or an AREI inspection certificate.","evidenceIds":["e1"]},"conditions":[{"text":"Scope (art. 7.16.2, § 1): the premium is granted to owners of decentralised production installations of at most 10 kVA, commissioned from 1 January 2006 to 31 December 2020, that use a technology other than photovoltaic solar energy.","evidenceIds":["e3"]}],"exceptions":[{"text":"If the capacity cannot be proven that way, the capacity the electricity distribution network operator uses for charging the prosumer tariff is taken, capped at 10 kilowatt (art. 7.16.2, § 4, last sentence).","evidenceIds":["e2"]}],"timing":[{"text":"Closed scheme: the main application route required registration, on pain of inadmissibility, within six months after the digital meter was placed and no later than 31 December 2025; the sanitation route required the application by 31 December 2025. The route of § 3, second paragraph, ran six months from the entry into force of 'this article'. § 5 counts from the same day for meter requests made before 31 December 2023, so that day is read as the original start of the article and not the version of 21 November 2025. On that reading no route is open after 31 December 2025.","evidenceIds":["e4","e5","e6","e7","e8"]}],"limitations":["Archived article 7.16.2., publisher version 1533957, recorded start 2025-11-21T00:00:00, recorded end unknown; these are source metadata, not verified legal applicability.","Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement.","Historical premium calculation; no current grant opportunity inferred.","The archive does not state the day on which art. 7.16.2 first entered into force. Even counted from the start of the current version (21 November 2025), the six months of § 3, second paragraph, ended on 21 May 2026. Art. 12.3.24 (a late-registration route for installations with a reverse-running brake) ran six months from its own entry into force and is a separate rule. Repayment duties (§ 7, including recovery where no digital meter was certified by 31 March 2026) are separate rules. Art. 7.16.2 (version 1533957 from 21 November 2025) has no archived future version and is not amended by the Government decree of 29 May 2026. Annex IV/3 (amounts) was not read. The photovoltaic premium of art. 7.16.1 is a separate rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-11-21","evidenceIds":["e1","e3","e4"],"note":"Start of the archived Codex Vlaanderen version of art. 7.16.2. An earlier version may have applied before this date."},"applicationUntil":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e4","e5"],"note":"Exclusive, for new applications: the last day to register or apply was 31 December 2025 (§ 3). Applications filed in time may have been calculated and paid later under the same text. The article itself has no end date."},"verifiedOn":"2026-12-24"}}
```

## lk-fe8a217b-4f6c-4e21-b7d9-08ac35e1f692

- inputSha256: `87d97b89568e1c1886b6173fa29016e3c22722a1b02a7f55a79edfaecd893881`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-867211b9b699b7721d8e0776 (cited), flemish-energy-decree-2010/p-0594c8c73e1e78cbcd78d7f9 (cited), flemish-energy-decree-2010/p-c984186de090aaf02f135bdb (context), flemish-energy-decree-2010/p-e1195e3ec1fcc2961188364a (context), flemish-energy-decree-2010/p-399cfd02e9f07ed9acdaea90 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-fe8a217b-4f6c-4e21-b7d9-08ac35e1f692","kind":"deadline","title":"Energiebesluit art. 6.4.2 § 3 (version from 1 July 2022, closed window): an applicant for the premium covering the repeated charging of distribution tariffs after the annulment of the compensation scheme (decentralised production installations of at most 10 kVA) had to register via the web application of the electricity distribution system operator before 1 January 2023, failing which the application is inadmissible","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-0594c8c73e1e78cbcd78d7f9","versionId":"1449251","versionStart":"2022-07-01","quote":"§ 3. De aanvrager komt in aanmerking voor de premie, vermeld in paragraaf 1, als hij zich, op straffe van onontvankelijkheid van de aanvraag, uiterlijk voor 1 januari 2023 aanmeldt via een webapplicatie die de elektriciteitsdistributienetbeheerder of zijn werkmaatschappij ter beschikking stelt. De aanmelding bevat minstens al de volgende gegevens en documenten:"},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-399cfd02e9f07ed9acdaea90","versionId":"1449251","versionStart":"2022-07-01","quote":"Aan de elektriciteitsdistributienetbeheerders wordt een financiële openbaredienstverplichting opgelegd om netgebruikers die beschikken over een decentrale productie-installaties met een nominaal vermogen van maximaal 10 kVA, een premie te geven"},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-867211b9b699b7721d8e0776","versionId":"1449251","versionStart":"2022-07-01","quote":"1° de aanvrager was op 1 maart 2021 de afnemer van een toegangspunt waar ook een decentrale productie-installatie met een nominaal vermogen van maximaal 10 kVA op is aangesloten die in dienst genomen is in de periode van 1 januari 2006 tot en met 31 december 2020."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-867211b9b699b7721d8e0776","versionId":"1449251","versionStart":"2022-07-01","quote":"3° voor de decentrale productie-installatie gold op 28 februari 2021 nog de regeling over de compensatie van injectie en afname, vermeld in artikel 15.3.5/12 van het Energiedecreet van 8 mei 2009, vernietigd bij arrest nr. 5/2021 van 14 januari 2021 van het Grondwettelijk Hof;"},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-867211b9b699b7721d8e0776","versionId":"1449251","versionStart":"2022-07-01","quote":"4° er is voor het toegangspunt in kwestie door de elektriciteitsdistributienetbeheerder een digitale meter geplaatst of een andere meter geplaatst die de injectie en afname afzonderlijk kan meten."}],"actor":{"text":"Applicant for the art. 6.4.2 premium paid by electricity distribution system operators to network users with a decentralised production installation of at most 10 kVA.","evidenceIds":["e1","e2"]},"action":{"text":"Had to register via the web application of the electricity distribution system operator or its operating company before 1 January 2023, or the application was inadmissible","evidenceIds":["e1"]},"conditions":[{"text":"Eligibility under art. 6.4.2 § 2 (all conditions): on 1 March 2021 the applicant was the offtaker of an access point with a decentralised production installation of at most 10 kVA commissioned from 1 January 2006 to 31 December 2020; the installation was connected and injected during the twelve months before 1 March 2021 (or before the meter was placed, if later); the compensation scheme of art. 15.3.5/12 Energy Decree, annulled by Constitutional Court judgment 5/2021, still applied on 28 February 2021; and a digital meter or another meter measuring injection and offtake separately has been placed.","evidenceIds":["e3","e4","e5"]}],"timing":[{"text":"Before 1 January 2023.","evidenceIds":["e1"]}],"limitations":["Archived Energiebesluit art. 6.4.2, publisher version 1449251 from 1 July 2022, the only archived version, no end date. No amendment, extension or reopening of the deadline appears in the archive; the authentic Belgian Official Gazette text and any instrument not archived were not verified and stay unknown.","The registration must contain at least the applicant's identification and contact details, the account number for payment, the EAN number of the access point of the installation and a signed declaration on honour that the beneficiary paid the prosumer tariff (art. 6.4.2 § 3, 1° to 4°); the operator may ask for further data (§ 4). Premium amounts (§ 6) are not restated here (one premium per EAN: lk-42232b72).","Expired application window in this archived paragraph; not an open 2026 subsidy. Proposed reading only; no executable rule or entitlement.","LR5 improvement 2026-12-23: title and actor name the art. 6.4.2 premium; the § 2 eligibility conditions were added with quotations (e2 to e5); the registration content of § 3, 1° to 4° and the version facts are recorded."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of art. 6.4.2, the only one in the archive."},"applicationUntil":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e1"],"note":"Exclusive. Registration was possible only before 1 January 2023 (§ 3); the article itself has no end date."},"verifiedOn":"2026-12-24"}}
```

## lk-6151b72a-c291-41ba-99b0-febad2804ce7

- inputSha256: `04bfeff0f6085694cb119902e41df8b40dc20642b886d3b31d905e15acf375bd`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-8486f8462bd69beb9967c27f (context), flemish-single-desk-premiums-decree-2022-02-04/p-6ce5dd2390983c235d4ca200 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-1a60af34109104b553abeeed (context), flemish-energy-decree-2010/p-5f2f75c60ef4b257fa83f0a1 (context), flemish-energy-decree-2010/p-00af2ccf78e3347a516ed916 (cited), flemish-energy-decree-2010/p-1a0a3b769c70f93de90eae32 (context), flemish-energy-climate-amending-decree-2026-05-29/p-0360603777c6b42f29da643f (context), flemish-energy-climate-amending-decree-2026-05-29/p-7369de9097f82bead196f68d (cited), flemish-energy-climate-amending-decree-2026-05-29/p-cb907779d5159db7e3920032 (context), flemish-energy-climate-amending-decree-2026-05-29/p-46045bb50572ae134e67d5df (context), flemish-energy-climate-amending-decree-2026-05-29/p-af3bdf0dcf39ffa497ece9d5 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-737d3511083b71c08399e922 (context), flemish-energy-climate-amending-decree-2026-05-29/p-d4008760a7613849a8f92e98 (context), flemish-energy-climate-amending-decree-2026-05-29/p-1ba85ef08a11d2f6708239f4 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-b4c1b17f3920475d6ff06b0f (context), flemish-single-desk-premiums-decree-2022-02-04/p-edceb24f1bbd94dae9296874 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-4acd3ff82dcc79a686f5f91f (context), flemish-energy-decree-2010/p-c1bd7ff91e1e6804818b7f0f (cited), flemish-energy-decree-2010/p-2a1acc49ff737f3dd350cc60 (cited), flemish-energy-decree-2010/p-e330c2f301946885529868c7 (context), flemish-energy-decree-2010/p-8b96a4e8fc53106f21a3956f (cited), flemish-energy-decree-2010/p-628195a9b5698b859f4e8212 (context), flemish-energy-decree-2010/p-e7e35217be8bdd125da67a49 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6151b72a-c291-41ba-99b0-febad2804ce7","kind":"financial","title":"Flemish Energiebesluit art. 6.4.1/5/2, § 1 (applications made before 1 January 2027; repealed from that date), inserted by art. 22 of the single-desk premiums decree of 4 February 2022: premium of at most 20,000 euro and 40% of the eligible costs for energy-efficient indoor lighting by a contractor in non-residential buildings at least 15 years old","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-6ce5dd2390983c235d4ca200","quote":"Elke elektriciteitsdistributienetbeheerder verleent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen in het Vlaamse Gewest die aangesloten zijn"},{"id":"e2","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-6ce5dd2390983c235d4ca200","quote":"een premie van maximaal 20.000 euro voor de energiezuinige aanpassing van de binnenverlichting, uitgevoerd door een aannemer."},{"id":"e3","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-6ce5dd2390983c235d4ca200","quote":"die aangesloten zijn op het elektriciteitsdistributienet en op de aanvraagdatum minstens 15 jaar oud zijn"},{"id":"e4","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-6ce5dd2390983c235d4ca200","quote":"De minister stelt de hoogte van de premie vast aan de hand van de technische prestaties en het geïnstalleerde vermogen van de installatie."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-00af2ccf78e3347a516ed916","versionId":"1536374","versionStart":"2026-01-01","versionEnd":"2026-12-31","quote":"een premie van maximaal 20.000 euro voor de energiezuinige aanpassing van de binnenverlichting, uitgevoerd door een aannemer."},{"id":"e6","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-7369de9097f82bead196f68d","quote":"1° paragraaf 1 wordt opgeheven;\n2° paragraaf 2 wordt opgeheven;\n3° paragraaf 4 wordt opgeheven;"},{"id":"e7","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-af3bdf0dcf39ffa497ece9d5","quote":"Artikelen 17, 18 en 26 treden in werking op 1 januari 2027."},{"id":"e8","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-1ba85ef08a11d2f6708239f4","quote":"Art. 66. Artikel 6.4.1/5/2 en artikel 6.4.1/6 van het Energiebesluit van 19 november 2010, zoals van kracht op 31 december 2026, blijven van toepassing op de aanvragen op grond van artikel 6.4.1/5/2, § 1, § 2 en § 4 die zijn aangevraagd vóór 1 januari 2027."},{"id":"e9","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-edceb24f1bbd94dae9296874","quote":"§ 5. De premie vermeld in paragraaf 1, wordt altijd begrensd tot maximum 40% van de in aanmerking komende investeringskosten, exclusief btw."},{"id":"e10","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-edceb24f1bbd94dae9296874","quote":"De premies, vermeld in paragraaf 1, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de datum van de indiening van de aanvraag."},{"id":"e11","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-edceb24f1bbd94dae9296874","quote":"§ 6. In afwijking van paragraaf 1, 2, 3 en 4 wordt de premie niet verleend aan een afnemer die behoort tot een doelgroep waarvoor de Vlaamse Regering een energiebeleidsovereenkomst definitief heeft goedgekeurd, die de afnemer niet heeft ondertekend of niet naleeft."},{"id":"e12","sourceId":"flemish-energy-decree-2010","passageId":"p-2a1acc49ff737f3dd350cc60","versionId":"1527401","versionStart":"2025-07-01","versionEnd":"2026-12-31","quote":"De premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, § 1, kunnen pas worden aangevraagd nadat de eindfactuur voor de uitgevoerde werkzaamheden is opgemaakt."},{"id":"e13","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-6ce5dd2390983c235d4ca200","quote":"De ouderdom van het gebouw wordt gecontroleerd aan de hand van de aansluitingsdatum op het elektriciteitsdistributienet of op basis van de meest recente gegevens van de Federale Overheidsdienst Financiën. Bij betwisting geldt de oudste van de twee data."},{"id":"e14","sourceId":"flemish-energy-decree-2010","passageId":"p-8b96a4e8fc53106f21a3956f","versionId":"1527401","versionStart":"2025-07-01","versionEnd":"2026-12-31","quote":"waarbij de aanvraag vóór 1 juli 2025 is ingediend, komen niet in aanmerking voor een gelijkaardige premie volgens deze onderafdeling."},{"id":"e15","sourceId":"flemish-energy-decree-2010","passageId":"p-c1bd7ff91e1e6804818b7f0f","versionId":"1527401","versionStart":"2025-07-01","versionEnd":"2026-12-31","quote":"die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan hun net, de premies, vermeld in artikel 6.4.1/5, 6.4.1/5/1 en 6.4.1/5/2, § 1, § 2 en § 3, toe"},{"id":"e16","sourceId":"flemish-energy-decree-2010","passageId":"p-c1bd7ff91e1e6804818b7f0f","versionId":"1527401","versionStart":"2025-07-01","versionEnd":"2026-12-31","quote":"die aangesloten zijn op privédistributienetten, vermeld in artikel 4.7.1, § 2, eerste lid, 1°, van het Energiedecreet van 8 mei 2009, de premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, toe."}],"actor":{"text":"Investors in buildings other than dwellings, housing units or residential buildings in the Flemish Region.","evidenceIds":["e1"]},"action":{"text":"May receive from the electricity distribution system operator a premium for the energy-efficient adaptation of indoor lighting carried out by a contractor.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The building is connected to the electricity distribution grid and at least 15 years old on the application date. Its age is checked against the date of connection to that grid or the most recent data of the FPS Finance; in a dispute the older of the two dates counts.","evidenceIds":["e3","e13"]},{"text":"The minister sets the amount of the premium from the technical performance and the installed power.","evidenceIds":["e4"]},{"text":"The premium is paid only for invoices dated in the 24 months before the application was filed.","evidenceIds":["e10"]},{"text":"The premium can be applied for only after the final invoice for the works has been drawn up (art. 6.4.1/6, § 5, of the Energy Decision, version of 1 July 2025 to 31 December 2026).","evidenceIds":["e12"]},{"text":"Invoices, or parts of invoices, already used to calculate a premium of the same subsection of the Energy Decision, or an allowance of book 5, part 5, title 3, chapter 1 of the Decision Flemish Housing Code 2021 as in force before 1 July 2025, on an application filed before 1 July 2025 do not count for a similar premium (art. 6.4.1/6, § 7, of the Energy Decision, version of 1 July 2025 to 31 December 2026).","evidenceIds":["e14"]},{"text":"Buildings in the Flemish Region connected to a closed distribution grid that is linked to the operator's grid, or to a private distribution grid, can also get the premium under the same substantive conditions (art. 6.4.1/6, § 4, of the Energy Decision, version of 1 July 2025 to 31 December 2026).","evidenceIds":["e15","e16"]}],"exceptions":[{"text":"No premium goes to a customer in a target group for which the Flemish Government has definitively approved an energy policy agreement that the customer has not signed or does not respect.","evidenceIds":["e11"]}],"timing":[{"text":"In the archived Energy Decision § 1 still reads this way in the version from 1 January to 31 December 2026. It is repealed from 1 January 2027 (decree of 29 May 2026, art. 17); applications made before that date keep the earlier text (art. 66). An application before 1 January 2027 therefore also needs a final invoice drawn up before it is made.","evidenceIds":["e5","e6","e7","e8","e12"]}],"quantities":[{"text":"At most EUR 20,000, and always at most 40% of the eligible investment costs excluding VAT.","evidenceIds":["e2","e9"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 establishing a single desk for certain housing and energy premiums and amending the Energy Decision of 19 November 2010 and the Decision Flemish Housing Code 2021 (Belgian Official Journal 6 May 2022, no. 2022020665), archived consolidated text updated to 20 June 2025 (SHA-256 45e5fcbe…).","The premium is requested by the investor or resident, not by the contractor; a construction company's role is to issue compliant invoices and certificates. Flie should not compute or claim premium eligibility for a client.","The ministerial rules on technical requirements and amounts were not read.","Split on 23 December 2026 from lk-6b97a075-4b9c-4480-98af-c3eda83964c4; this record states only the indoor lighting premium (§ 1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-6b97a075-4b9c-4480-98af-c3eda83964c4","evidenceIds":["e1"],"note":"Atomic successor: the indoor lighting premium (§ 1)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e5"],"note":"Start of the archived Codex Vlaanderen version of art. 6.4.1/5/2 (1 January 2026). An earlier version may have applied before this date."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e5","e6","e7"],"note":"Exclusive, for new applications. § 1 is repealed by art. 17, 1° of the decree of 29 May 2026, in force on 1 January 2027 (art. 69). For applications made before that date the old text continues, see transitional."},"repeal":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e6","e7"],"note":"Art. 17, 1° and art. 69 of the decree of 29 May 2026."},"transitional":[{"text":"The text in force on 31 December 2026 keeps applying to applications under § 1 made before 1 January 2027 (art. 66 of the decree of 29 May 2026).","evidenceIds":["e8"]}],"verifiedOn":"2026-12-24"}}
```

## lk-b1d68f6f-0163-4c33-99bd-2c04c56f3a37

- inputSha256: `d304e47d18e70ca113207595687391216e45928312c1cb6ebce76c792ae89c42`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-edceb24f1bbd94dae9296874 (context), flemish-single-desk-premiums-decree-2022-02-04/p-4acd3ff82dcc79a686f5f91f (cited), flemish-single-desk-premiums-decree-2022-02-04/p-6478303d359629789875e008 (context), flemish-single-desk-premiums-decree-2022-02-04/p-5dee4fb58c51edc71683b352 (context), flemish-single-desk-premiums-decree-2022-02-04/p-e8e046a2d64c8cee7989f67d (cited), flemish-single-desk-premiums-decree-2022-02-04/p-fc021088388a47010cf84a45 (context), flemish-energy-climate-amending-decree-2026-05-29/p-7369de9097f82bead196f68d (context), flemish-energy-climate-amending-decree-2026-05-29/p-cb907779d5159db7e3920032 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-cefacaada930cd3bad7bd654 (context), flemish-energy-climate-amending-decree-2026-05-29/p-46045bb50572ae134e67d5df (context), flemish-energy-climate-amending-decree-2026-05-29/p-af3bdf0dcf39ffa497ece9d5 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-737d3511083b71c08399e922 (context), flemish-energy-climate-amending-decree-2026-05-29/p-d4008760a7613849a8f92e98 (context), flemish-energy-climate-amending-decree-2026-05-29/p-1ba85ef08a11d2f6708239f4 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-b4c1b17f3920475d6ff06b0f (context), flemish-energy-decree-2010-codex-2027-01-07/p-a5c980329a70519675c352cb (context), flemish-energy-decree-2010-codex-2027-01-07/p-09d24244780d49baf595ce7c (cited), flemish-energy-decree-2010-codex-2027-01-07/p-8cf9410b2980835166b6f08a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b1d68f6f-0163-4c33-99bd-2c04c56f3a37","kind":"financial","title":"Flemish energy premiums (Energy Decision art. 6.4.1/6, § 5): application only after the final invoice (until 31 December 2026 for the premiums of arts. 6.4.1/1 to 6.4.1/5/2, § 1; from 1 January 2027 for those of arts. 6.4.1/1 to 6.4.1/5/1), invoices of the last 24 months, at least 1000 euro excluding VAT per category, neither one premium nor the sum of the premiums paid above the invoice amount excluding VAT","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"De premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, § 1, kunnen pas worden aangevraagd nadat de eindfactuur voor de uitgevoerde werkzaamheden is opgemaakt."},{"id":"e2","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"De premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum."},{"id":"e3","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"Elke individuele premie en de som van de uitbetaalde premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/1/2, 6.4.1/1/3, 6.4.1/1/4, 6.4.1/1/5, 6.4.1/5, 6.4.1/5/1, 6.4.1/5/2 en 6.4.1/9, kan nooit hoger zijn dan het totale factuurbedrag, exclusief btw, dat betrekking heeft op de in aanmerking komende investeringskosten."},{"id":"e4","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"Het in aanmerking komend investeringsbedrag bedraagt minstens 1000 euro, exclusief btw, per categorie van energiebesparende werkzaamheden"},{"id":"e5","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"Het ventilatiesysteem, vermeld in artikel 6.4.1/1/3, eerste lid, kan alleen worden aangemeld voor facturen die gedateerd zijn in de periode van 24 maanden die voorafgaan aan de datum van de aanmelding."},{"id":"e6","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e8e046a2d64c8cee7989f67d","quote":"De volgende regelgevende teksten treden in werking op 1 juli 2022:"},{"id":"e7","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e8e046a2d64c8cee7989f67d","quote":"2° dit besluit, met uitzondering van de artikelen 11 en 21"},{"id":"e8","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-cb907779d5159db7e3920032","quote":"wordt de zinsnede \"6.4.1/5/2, § 1,\" vervangen door de zinsnede \"6.4.1/5/1,\"."},{"id":"e9","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-af3bdf0dcf39ffa497ece9d5","quote":"Artikelen 17, 18 en 26 treden in werking op 1 januari 2027."},{"id":"e10","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-1ba85ef08a11d2f6708239f4","quote":"Artikel 6.4.1/5/2 en artikel 6.4.1/6 van het Energiebesluit van 19 november 2010, zoals van kracht op 31 december 2026, blijven van toepassing op de aanvragen op grond van artikel 6.4.1/5/2, § 1, § 2 en § 4 die zijn aangevraagd vóór 1 januari 2027."},{"id":"e11","sourceId":"flemish-energy-decree-2010-codex-2027-01-07","passageId":"p-09d24244780d49baf595ce7c","quote":"De premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/1, kunnen pas worden aangevraagd nadat de eindfactuur voor de uitgevoerde werkzaamheden is opgemaakt."}],"actor":{"text":"The investor who applies for a Flemish energy premium.","evidenceIds":["e1"]},"action":{"text":"Applies for the premiums only after the final invoice for the works has been drawn up. Until 31 December 2026 this covers the premiums of arts. 6.4.1/1 to 6.4.1/5/2, § 1; from 1 January 2027 it covers those of arts. 6.4.1/1 to 6.4.1/5/1.","evidenceIds":["e1","e8","e9","e11"]},"timing":[{"text":"Premiums of arts. 6.4.1/1, 6.4.1/1/1, 6.4.1/5 and 6.4.1/5/1 are paid only for invoices dated in the 24 months before the application date.","evidenceIds":["e2"]},{"text":"A ventilation system under art. 6.4.1/1/3, first paragraph, can be notified only for invoices dated in the 24 months before the date of the notification.","evidenceIds":["e5"]},{"text":"§ 5 applies from 1 July 2022: art. 23 of the decree of 4 February 2022, which replaces art. 6.4.1/6, is not among the articles that art. 50 excepts from that date.","evidenceIds":["e6","e7"]},{"text":"From 1 January 2027 art. 18 of the decree of 29 May 2026 changes only the list of premiums in the final-invoice rule. For applications under art. 6.4.1/5/2, §§ 1, 2 and 4 made before 1 January 2027, art. 6.4.1/6 as in force on 31 December 2026 keeps applying.","evidenceIds":["e8","e9","e10"]}],"quantities":[{"text":"Neither one premium nor the sum of the premiums paid under arts. 6.4.1/1, 6.4.1/1/1 to 6.4.1/1/5, 6.4.1/5, 6.4.1/5/1, 6.4.1/5/2 and 6.4.1/9 can be higher than the total invoice amount excluding VAT for the eligible investment costs.","evidenceIds":["e3"]},{"text":"The eligible investment is at least EUR 1,000 excluding VAT per category of works of arts. 6.4.1/1, 6.4.1/1/1, 6.4.1/5 and 6.4.1/5/1.","evidenceIds":["e4"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 establishing a single desk for certain housing and energy premiums and amending the Energy Decision of 19 November 2010 and the Decision Flemish Housing Code 2021 (Belgian Official Journal 6 May 2022, no. 2022020665), archived consolidated text updated to 20 June 2025 (SHA-256 45e5fcbe…).","Comparison of the archived texts: § 5 as replaced in 2022 is word for word the same as in the Energy Decision version from 1 July 2025 to 31 December 2026 (p-2a1acc49ff737f3dd350cc60). The version from 1 January 2027 differs only in the first sentence (p-340f1787b5a6bce02506ad24). The versions between 2022 and 2025 are not archived; the amending decrees that could be read in the Codex Vlaanderen on 24 December 2026 do not change § 5.","The premium is requested by the investor or resident, not by the contractor; a construction company's role is to issue compliant invoices and certificates.","Two related rules are not recorded here. § 5/1 let the premium of art. 6.4.1/1/6 be requested on an invoice for material the investor bought and placed, for invoices dated 1 July 2022 to 30 June 2024 and up to 24 months after the invoice date, so not after 30 June 2026 (lk-5f2a0d97-e39c-4a18-a572-06df9b4ce381). § 7: invoices, or parts of them, already used for a premium of the same subsection or a housing code allowance on an application filed before 1 July 2025 do not count for a similar premium (lk-2d4d15d5-8af6-4911-8a62-0c52edc64ea1; from 1 January 2027 lk-ffd6353d-e799-4525-a826-e03746455450).","Split on 24 December 2026 from lk-28fa8957-012d-4d6f-8e85-db22ca80d695; this record states only the rules on invoices and amounts.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines.","This record sets rules on invoices and amounts only; it does not say that a premium can still be applied for. Several of these premiums are closed to new applications (lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-28fa8957-012d-4d6f-8e85-db22ca80d695","evidenceIds":["e1"],"note":"Atomic successor: the rules on invoices and amounts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e6","e7","e1"],"note":"Art. 50 of the decree of 4 February 2022: its art. 23, which replaces art. 6.4.1/6 of the Energy Decision, is in force from 1 July 2022."},"applicationUntil":{"status":"OPEN_ENDED","note":"The rules of § 5 continue after 31 December 2026; only the list of premiums in the final-invoice rule changes on 1 January 2027 (art. 18 of the decree of 29 May 2026), and the record states both lists. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000002

- inputSha256: `0790f2bae5f3862f1c03bbe0036fecad963efebc096e328166fcca9074347270`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-38c41a327578e6313432f5fb (context), flemish-vlarebo-2007/p-e0a8606ebdbefee60f316030 (cited), flemish-vlarebo-2007/p-5344f5a063f5d258635c2b95 (context), flemish-housing-code-government-decree-2021/p-c9d98470f21f965ee2e9c65f (context), flemish-housing-code-government-decree-2021/p-7e4288985d8d7c36a068ba43 (cited), flemish-housing-code-government-decree-2021/p-3173ec6da11f706d125e2de6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000002","kind":"exception","title":"VLAREBO art. 17, second paragraph (from 1 January 2026): a soil certificate whose fee is EUR 0 under art. 4.160/1 of the Besluit Vlaamse Codex Wonen van 2021 (listed social-housing transfers, requests filed before 1 January 2028) is requested at OVAM","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-e0a8606ebdbefee60f316030","versionId":"1535334","versionStart":"2026-01-01","quote":"In afwijking van het eerste lid wordt een bodemattest waarvoor de retributie 0 euro bedraagt conform artikel 4.160/1 van het Besluit Vlaamse Codex Wonen van 2021, bij de OVAM aangevraagd."},{"id":"e2","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-7e4288985d8d7c36a068ba43","versionId":"1458369","versionStart":"2022-12-03","quote":"Ter uitvoering van artikel 163, § 1, van het Bodemdecreet van 27 oktober 2006 wordt het bedrag van de retributie die vereist is in het kader van de overdracht van onroerende goederen tussen sociale huisvestingsmaatschappijen enerzijds, en voor overdrachten tussen woonmaatschappijen onderling en tussen sociale huisvestingsmaatschappijen en woonmaatschappijen, en voor overdrachten ter uitvoering van artikel 4.38, § 4 of § 5, van de Vlaamse Codex Wonen van 2021 en ter uitvoering van artikel 209, §3, van het decreet van 9 juli 2021 houdende wijziging van diverse decreten met betrekking tot wonen anderzijds om bodemattesten aan een van de volgende instellingen of instanties uit te reiken, vastgesteld op 0 euro:"},{"id":"e3","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-7e4288985d8d7c36a068ba43","versionId":"1458369","versionStart":"2022-12-03","quote":"1° een sociale huisvestingsmaatschappij die of een sociaal verhuurkantoor dat op 19 september 2021 erkend is conform de erkenningsvoorwaarden die op die datum van toepassing zijn;"},{"id":"e4","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-7e4288985d8d7c36a068ba43","versionId":"1458369","versionStart":"2022-12-03","quote":"2° een woonmaatschappij;"},{"id":"e5","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-7e4288985d8d7c36a068ba43","versionId":"1458369","versionStart":"2022-12-03","quote":"3° de VMSW;"},{"id":"e6","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-7e4288985d8d7c36a068ba43","versionId":"1458369","versionStart":"2022-12-03","quote":"4° een gemeente;"},{"id":"e7","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-7e4288985d8d7c36a068ba43","versionId":"1458369","versionStart":"2022-12-03","quote":"5° een intergemeentelijk samenwerkingsverband;"},{"id":"e8","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-7e4288985d8d7c36a068ba43","versionId":"1458369","versionStart":"2022-12-03","quote":"6° een OCMW;"},{"id":"e9","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-7e4288985d8d7c36a068ba43","versionId":"1458369","versionStart":"2022-12-03","quote":"7° een welzijnsvereniging"},{"id":"e10","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-7e4288985d8d7c36a068ba43","versionId":"1458369","versionStart":"2022-12-03","quote":"8° het Vlaams Woningfonds."},{"id":"e11","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-7e4288985d8d7c36a068ba43","versionId":"1458369","versionStart":"2022-12-03","quote":"Het nultarief, vermeld in het eerste lid, geldt voor aanvragen van een bodemattest die vóór 1 januari 2028 bij de OVAM worden ingediend."},{"id":"e12","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-7e4288985d8d7c36a068ba43","versionId":"1458369","versionStart":"2022-12-03","quote":"Enkel overdrachten die tegen een vergoeding in aandelen of om niet gebeuren, de overdrachten van de VMSW, de lokale besturen en het VWF aan de sociale huisvestingsmaatschappijen en woonmaatschappijen, en de eerste honderd overdrachten van andere overdragers dan de VMSW, de lokale besturen of het VWF aan een sociale huisvestingsmaatschappij of woonmaatschappij naar dezelfde overnemer tegen een andere vergoeding dan in aandelen of om niet, komen in aanmerking voor het nultarief, vermeld in het eerste lid.."}],"actor":{"text":"The applicant for a soil certificate whose fee is EUR 0 under art. 4.160/1 of the Besluit Vlaamse Codex Wonen van 2021.","evidenceIds":["e1","e2"]},"action":{"text":"Request the certificate at OVAM, in derogation from the ordinary channels of art. 17, first paragraph (Vastgoedinformatieplatform or the Vlaams Datanutsbedrijf form).","evidenceIds":["e1"]},"conditions":[{"text":"The transfer is one listed in art. 4.160/1, first paragraph: between social housing companies (sociale huisvestingsmaatschappijen), between housing companies (woonmaatschappijen), between social housing companies and housing companies, or in execution of art. 4.38, § 4 or § 5 of the Vlaamse Codex Wonen van 2021 or art. 209, § 3 of the decree of 9 July 2021.","evidenceIds":["e2"]},{"text":"The certificate is issued to one of the bodies listed in art. 4.160/1, first paragraph: a social housing company or social rental agency recognised on 19 September 2021 under the conditions then applicable, a housing company, the VMSW, a municipality, an intermunicipal partnership, an OCMW, a welfare association (welzijnsvereniging) or the Vlaams Woningfonds.","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e9","e10"]},{"text":"Only these transfers qualify (art. 4.160/1, third paragraph): transfers for consideration in shares or free of charge; transfers by the VMSW, local authorities and the VWF to social housing companies and housing companies; and the first hundred transfers by other transferors to a social housing company or housing company to the same transferee for consideration other than shares or free of charge.","evidenceIds":["e12"]}],"timing":[{"text":"The zero rate applies to soil-certificate requests filed with OVAM before 1 January 2028 (art. 4.160/1, second paragraph, version from 3 December 2022).","evidenceIds":["e11"]},{"text":"VLAREBO art. 17 in this wording applies from 1 January 2026 (version 1535334); earlier versions are not archived.","evidenceIds":["e1"]}],"limitations":["Archived Codex wording only. Verify effective date, applicable classification list, Bodemdecreet, exceptions, transitional measures and authentic publication before applying.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Art. 17, third paragraph, requires professional applicants to use the Vastgoedinformatieplatform (record lk-7016b71a-2f4a-42a2-af92-000000000001); the text does not say which derogation prevails when a professional applicant requests a zero-fee certificate, so that interaction is UNKNOWN.","Low construction relevance: an ordinary private construction or real-estate transfer outside the listed bodies and transfers does not qualify for the zero rate.","LR5 improvement 2026-12-16: added the binding conditions of Besluit Vlaamse Codex Wonen van 2021 art. 4.160/1 (version 1458369, in force from 3 December 2022; archived): the listed transfers, the eight listed recipient bodies, the qualifying-transfer limits including the first hundred transfers, and the cut-off for requests filed with OVAM before 1 January 2028; noted the unresolved interaction with the professional-applicant rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of VLAREBO art. 17 (1 January 2026), the latest start among the parts used. The archived version of art. 4.160/1 of the Besluit Vlaamse Codex Wonen van 2021 starts on 3 December 2022. An earlier wording of art. 17 may have applied before."},"applicationUntil":{"status":"KNOWN","value":"2028-01-01","evidenceIds":["e11"],"note":"Exclusive. Art. 4.160/1, second paragraph: the zero fee applies to requests filed with OVAM before 1 January 2028, so the last day is 31 December 2027. Art. 17, second paragraph, itself has no end date, but it covers only certificates with this zero fee."},"verifiedOn":"2026-12-24"}}
```

## lk-982a98e0-9e67-41e7-97ea-13d5cb518db0

- inputSha256: `33373a83fd6266b1cc1dc872028e38148322d3fc0759170f3d50b5ae05676752`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-2249a762209b3a705ad642a6 (context), flemish-vlarebo-2007/p-c49f36e814072935a3a1a723 (cited), flemish-vlarebo-2007/p-813f313a26c8c4eaf6bb7ba3 (context), flemish-soil-decree-2006/p-4b6e341ccf1ce13227159a0d (context), flemish-soil-decree-2006/p-1c4ae7e49f97483b568cafa2 (cited), flemish-soil-decree-2006/p-805781e70a875e078c999b03 (context), flemish-vlarebo-2007/p-275a7ab8bc2dc879000dafe7 (context), flemish-vlarebo-2007/p-b2fec9a6ae9ef50980dfefdd (cited), flemish-vlarebo-2007/p-274654b9aaab19d3017fdebb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-982a98e0-9e67-41e7-97ea-13d5cb518db0","kind":"exception","title":"Historical (1 June 2008 to 31 December 2014): VLAREBO art. 227, transitional exemption from the formality of the former Soil Decree art. 19 § 3; without effect since § 3 was repealed","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-c49f36e814072935a3a1a723","versionId":"1106284","versionStart":"2008-06-01","quote":"De formaliteit, vermeld in artikel 19, § 3, van het Bodemdecreet, hoeft niet te worden vervuld voor de gronden die krachtens artikel 30, § 2, van het decreet van 22 februari 1995 betreffende de bodemsanering door de Vlaamse Regering of bij delegatie door de minister werden aangewezen als gronden met historische bodemverontreiniging waar bodemsanering moet plaatsvinden en waarop bij de inwerkingtreding van het Bodemdecreet bodemsanering of nazorg in uitvoering was voor die historische bodemverontreiniging."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-1c4ae7e49f97483b568cafa2","versionId":"1248587","versionStart":"2015-01-01","quote":"§ 3. ..."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-b2fec9a6ae9ef50980dfefdd","versionId":"1106293","versionStart":"2008-06-01","quote":"Het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming, met uitzondering van artikel 176, § 2, en dit besluit treden in werking op 1 juni 2008."}],"actor":{"text":"Whoever would have had to fulfil the formality of Soil Decree art. 19 § 3 for land designated under art. 30 § 2 of the decree of 22 February 1995 on soil remediation; art. 227 does not name that party and the former § 3 is not archived.","evidenceIds":["e1"]},"action":{"text":"Historically, the formality referred to in Soil Decree art. 19 § 3 did not have to be fulfilled for such land. In the Soil Decree version in force since 1 January 2015, art. 19 § 3 is repealed, so this transitional exemption has no current operative effect.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The land was designated, by the Flemish Government or by delegation by the minister under art. 30 § 2 of the 1995 decree, as land with historical soil contamination where soil remediation must take place.","evidenceIds":["e1"]},{"text":"When the Soil Decree entered into force, soil remediation or aftercare for that historical contamination was in progress on the land.","evidenceIds":["e1"]}],"timing":[{"text":"VLAREBO and the Soil Decree are in force from 1 June 2008. The Soil Decree version from 1 January 2015 no longer contains art. 19 § 3, so the exemption had effect until 31 December 2014 at the latest.","evidenceIds":["e3","e2"]}],"limitations":["Unreviewed research from archived Codex version 1106284. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","The archived Soil Decree art. 19 (version 1248587, from 1 January 2015, no later version) shows § 3 as repealed ('§ 3. ...'). According to the Codex Vlaanderen, read online on 24 December 2026 and not archived, art. 9 of the decree of 28 March 2014 repealed § 3 from 1 January 2015. The content of the former § 3 formality and art. 30 § 2 of the 1995 decree are not archived and stay unknown."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-06-01","evidenceIds":["e3","e1"],"note":"VLAREBO art. 236: this decree and the Soil Decree are in force from 1 June 2008."},"applicationUntil":{"status":"KNOWN","value":"2015-01-01","evidenceIds":["e2"],"note":"Exclusive, for the effect of the exemption. The archived Soil Decree version from 1 January 2015 shows art. 19 § 3 as repealed. Art. 227 itself was not repealed and has no end date in the archive."},"verifiedOn":"2026-12-24"}}
```

## lk-d39c8926-fd37-4115-8dd6-85eb80850fa5

- inputSha256: `fc75a5c2cd7d941a0d6ee6c878446da342ccad428707a72631f34de5757d9509`
- dependencyDigests: `{}`
- passages: gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), gazette-2025-04-29-codt-r-iv-1-1/p-9bf0feb03a2be12bbf219053 (context), gazette-2025-04-29-codt-r-iv-1-1/p-db7958dccc94889f3bb6142e (cited), gazette-2025-04-29-codt-r-iv-1-1/p-10683a9cccc0438d9f27f8ff (context), gazette-2025-04-29-codt-r-iv-1-1/p-c2298017ea6abf5f29bb7946 (context), gazette-2025-04-29-codt-r-iv-1-1/p-e0ab354a5fdcc528aa76cd8e (cited), gazette-2025-04-29-codt-r-iv-1-1/p-aab43ae710ad9822d18b9a88 (context), gazette-2025-04-29-codt-r-iv-1-1/p-52aef291b22cc3abaa5801b3 (context), gazette-2025-04-29-codt-r-iv-1-1/p-0e53278068c0a07add82da94 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-cedef6ce7cf5359ddbe84f52 (context), walloon-planning-code-codt-regulatory-part-fr/p-f952b1e481a4bb2b78a3091a (context), walloon-planning-code-codt-regulatory-part-fr/p-ff44a6af6ee89c51aaa36904 (cited), walloon-planning-code-codt-regulatory-part-fr/p-56e578bbbfaf18d896967136 (context), walloon-planning-code-codt-regulatory-part-fr/p-45053659d0e8a837dfd01550 (context), walloon-planning-code-codt-regulatory-part-fr/p-ef1159c30b54c887428bef6a (cited), walloon-planning-code-codt-regulatory-part-fr/p-cc2f3631fa45e2e0dcd6ad0e (context), walloon-planning-code-codt-regulatory-part-fr/p-4eb7062e9e764f9c68aa0ce1 (context), walloon-planning-code-codt-regulatory-part-fr/p-2cfce0f63a3b626e66afea44 (cited), walloon-planning-code-codt-regulatory-part-fr/p-7bec84aa95e0e1d7c3f6f32d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d39c8926-fd37-4115-8dd6-85eb80850fa5","kind":"amendment","title":"Walloon government decree of 10 April 2025 (Official Gazette 29 April 2025), arts. 1, 4 and 7: art. R.IV.1-1 of the CoDT regulatory part, last amended by the decree of 25 April 2024, is replaced by a new nomenclature of acts, works and installations exempt from planning permit, of limited impact or not requiring an architect; the decree is in force since 1 May 2025, and headings U1, V1 and V2 of art. 1 since 1 July 2025; the transitional nomenclature of art. 4 ended on 30 June 2025 (its table does not extract, content not read)","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"Article 1er. L’article R.IV.1-1 du Code du Développement territorial - Partie règlementaire, modifié en dernier lieu"},{"id":"e2","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"par l’arrêté du Gouvernement wallon du 25 avril 2024, est remplacé par ce qui suit :"},{"id":"e3","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."},{"id":"e4","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Par dérogation à l’alinéa 1er, les rubriques U1, V1 et V2 reprises à l’article 1er entre en vigueur le 1er juillet 2025."},{"id":"e5","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-db7958dccc94889f3bb6142e","quote":"Artikel 1. Artikel R.IV.1-1 van het Waalse Wetboek van Ruimtelijke Ontwikkeling - Reglementair Deel, laatstelijk"},{"id":"e6","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-e0ab354a5fdcc528aa76cd8e","quote":"Art. 7. Dit besluit treedt in werking op 1 mei 2025."},{"id":"e7","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-e0ab354a5fdcc528aa76cd8e","quote":"In afwijking van het eerste lid 1, treden de rubrieken U1, V1 en V2 vermeld in artikel 1 in werking op 1 juli 2025."},{"id":"e8","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-0e53278068c0a07add82da94","quote":"Art. 4. Sans préjudice de l’article 1er, la nomenclature qui suit produit ses effets jusqu’au 30 juin 2025 :"},{"id":"e9","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ff44a6af6ee89c51aaa36904","quote":"mise à jour au 12-10-2026"},{"id":"e10","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(1)<ARW 2025-04-10/08, art. 1, 027; En vigueur : 01-05-2025>"},{"id":"e11","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-2cfce0f63a3b626e66afea44","quote":"Arrêté communauté germanophone du 29-08-2025 publié le 02-10-2025"}],"actor":{"text":"The Walloon government, amending the CoDT regulatory part.","evidenceIds":["e1","e5"]},"action":{"text":"Art. R.IV.1-1, as last amended by the decree of 25 April 2024, is replaced in full by the new text.","evidenceIds":["e1","e2","e5"]},"timing":[{"text":"In force since 1 May 2025.","evidenceIds":["e3","e6"]},{"text":"By derogation, headings U1, V1 and V2 of the new nomenclature in art. 1 are in force since 1 July 2025.","evidenceIds":["e4","e7"]},{"text":"Ended: without prejudice to art. 1, the nomenclature set out in art. 4 had effect until 30 June 2025; its table does not extract as text from the archived Gazette copy, so its content is not stated here.","evidenceIds":["e8"]},{"text":"The Justel consolidation updated to 12 October 2026 shows the decree of 10 April 2025 as the last Walloon act amending art. R.IV.1-1 (see limitations).","evidenceIds":["e9","e10","e11"]}],"limitations":["Source: Official Gazette of 29 April 2025 (whole issue, archived PDF), Walloon government decree of 10 April 2025 replacing art. R.IV.1-1 of the CoDT regulatory part (French text from p. 45480, Dutch translation from p. 45520). The French nomenclature table does not extract as text from this Gazette copy; since the follow-up of 10 December 2026 its rows are read from the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025', to which Wallex's consolidation in force from 1 October 2026 links), not from the authentic Gazette table, which was not compared row by row. The archived Justel consolidation of the CoDT regulatory part (walloon-planning-code-codt-regulatory-part-fr, 'mise à jour au 12-10-2026') shows the Walloon text of art. R.IV.1-1 with a single amendment note, the decree of 10 April 2025 (ARW 2025-04-10/08, art. 1, in force 1 May 2025), and its list of amending acts names no later Walloon Region act changing art. R.IV.1-1; it lists a decree of the German-speaking Community of 29 August 2025 as modifying R.IV.1-1, which appears in no amendment note of the Walloon text. Amendments after 12 October 2026 and force on the review date were not verified; the consolidation is not the authentic text, and the German-speaking Community has its own text, not covered.","What headings U1, V1 and V2 cover (read from the Wallex consolidation), with their conditions, flood-zone situation condition and column marks, is stated in their own records: lk-b0e6473c-ba38-450b-994f-31847bf3324e (U1), lk-8245fe24-57d3-4bf0-9dab-4e5dba0febb1 (V1) and lk-8454870b-254f-41ab-8f90-5be478232d57 (V2); this record names them only for the commencement derogation of art. 7.","Art. 4 of the decree (p-0e53278068c0a07add82da94) is a transitional rule: without prejudice to art. 1, a nomenclature produces effects until 30 June 2025; its table does not extract from the archived Gazette copy and was not read. Arts. 2 and 3 replace cross-references to nomenclature headings in arts. R.IV.4-3 and R.IV.35-1 (p-e67da76f9a42bee3c95a10b1, p-52aef291b22cc3abaa5801b3), and arts. 5 and 6 repeal arts. 43 and 45, 2° of the decree of 25 April 2024 and amend its art. 152 (p-a8ab4775f2fee0128032e300, p-7941befad215c45d62493969); these consequential changes are not claims of this record. Other transitional rules for pending applications were not found in the passages read.","For Flie: a dated reference for any company-entered note on Walloon permit exemptions; works before 1 May 2025 fall under the earlier text, and from 1 May to 30 June 2025 the art. 4 nomenclature (not read) also produced effects.","Related: lk-e03f1d26-d2d1-4660-a107-abad6710afed (architect exemptions in arts. R.IV.1-1 and R.IV.1-2), which already cites art. 7 for its timing.","Related: lk-b0d7f514-2981-41c8-9832-94dcf045b6e5 (envelope, insulation and window rows A1, A3 and A7) and lk-afb46ee3-71e4-40b6-9b6e-0869e92fae06 (road and network rows W1 to W4), new in the follow-up of 10 December 2026.","Split on 24 December 2026 from the compound record lk-4b885440-edcc-40ea-b6d2-f6eb43d7d197. This record keeps arts. 1, 4 and 7, with U1, V1 and V2 named only in the commencement derogation. Quotations re-read against the archived texts.","The same Gazette issue carries unrelated notices (fisheries, Lotto rules, nuclear control, personnel, Constitutional Court, company meetings and justice-of-the-peace protection orders with personal data); nothing from them is quoted here.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4b885440-edcc-40ea-b6d2-f6eb43d7d197","evidenceIds":["e1"],"note":"Atomic successor: the replacement of art. R.IV.1-1 (art. 1), the art. 4 transitional nomenclature and the commencement (art. 7)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e4","e8"],"note":"Latest start among the parts: headings U1, V1 and V2 (art. 7, second paragraph). The other headings of art. 1 are in force since 1 May 2025. The art. 4 nomenclature had effect until 30 June 2025, so from 1 July 2025 only the new art. R.IV.1-1 applies."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text for the new art. R.IV.1-1. The Justel consolidation updated to 12 October 2026 shows no later Walloon amendment of this article; amendments after that date not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1c1d822f-af86-4c6a-9c0c-8e56911aca2d

- inputSha256: `3ef02afb072f80c6ae2159405eb1d48c8f5ebcde746a404276939cd69daf2c87`
- dependencyDigests: `{}`
- passages: ghent-public-domain-works-tax-2026/p-4af6eb5cdb8ee82af408bb3c (context), ghent-public-domain-works-tax-2026/p-3e07410383b2dc4ba49bb2f4 (cited), ghent-public-domain-works-tax-2026/p-8df0d2472e57c4da48909bc8 (context), ghent-public-domain-works-tax-2026/p-60272f386187ece97cbba5d6 (context), ghent-public-domain-works-tax-2026/p-4d5a9580fdd441b95fc96f25 (cited), ghent-public-domain-works-tax-2026/p-ab7d065d548b1916e576fd23 (cited), ghent-public-domain-works-tax-2027-2031/p-90b7bb3aae00175bf566b44e (context), ghent-public-domain-works-tax-2027-2031/p-90a18fa9a9431e5ecda22e28 (cited), ghent-public-domain-works-tax-2027-2031/p-b28e29a01cdc09739c343bb4 (context), ghent-public-domain-works-tax-2027-2031/p-c7b1c5e87e07e69d5bd17a1a (context), ghent-public-domain-works-tax-2027-2031/p-cf0b4544c61636e440db37e5 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-1c1d822f-af86-4c6a-9c0c-8e56911aca2d","kind":"financial","title":"Ghent public-domain works occupation tax 2026 (valid 1 February to 31 December 2026), art. 3: a later start of the site is taken into account only from a request to the competent administration, made before the permitted start of the occupation, to change the permit's start date; an earlier end only from a request, made after the occupation has fully ended, to stop the permit early","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-3e07410383b2dc4ba49bb2f4","quote":"Met het later starten van de werf kan slechts rekening worden gehouden vanaf het verzoek aan\nde bevoegde administratie, vóór de vergunde start van de inname, om de aanvangsdatum van\nde vergunning te wijzigen."},{"id":"e2","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-3e07410383b2dc4ba49bb2f4","quote":"Met het vroeger beëindigen van de werf kan slechts rekening\nworden gehouden vanaf het verzoek aan de bevoegde administratie, nà de volledige\nbeëindiging van de inname, om de vergunning vroegtijdig stop te zetten."},{"id":"e3","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-4d5a9580fdd441b95fc96f25","quote":"Bevoegde administratie: de dienst die de vergunning voor de inname van het openbaar\ndomein heeft afgeleverd."},{"id":"e4","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-ab7d065d548b1916e576fd23","quote":"OPGELET: DIT REGLEMENT IS NIET MEER GELDIG VANAF 1 JANUARI 2027"},{"id":"e5","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-ab7d065d548b1916e576fd23","quote":"Geldig van 1 februari 2026 tot en met 31 december 2026"},{"id":"e6","sourceId":"ghent-public-domain-works-tax-2027-2031","passageId":"p-90a18fa9a9431e5ecda22e28","quote":"De Stad Gent heft voor de aanslagjaren 2027 tot en met 2031 een belasting op de inname van de\nopenbare ruimte voor het uitvoeren van werken, verhuisbewegingen of leveringen."},{"id":"e7","sourceId":"ghent-public-domain-works-tax-2027-2031","passageId":"p-cf0b4544c61636e440db37e5","quote":"Innames die starten vóór 1 januari 2027 en die doorlopen tot na 31 december 2026, worden\nvoor het gedeelte vanaf 1 januari 2027 behandeld als een vergunning met startdatum 1 januari\n2027."}],"actor":{"text":"The taxpayer for an occupation of the public domain for works whose site starts later or ends earlier than permitted (2026 regulation).","evidenceIds":["e1","e2"]},"action":{"text":"To have a later start taken into account, requests the competent administration, before the permitted start, to change the permit's start date; to have an earlier end taken into account, requests it, after the occupation has fully ended, to stop the permit early.","evidenceIds":["e1","e2"]},"conditions":[{"text":"A later start counts only from the request; the request must be made before the permitted start of the occupation.","evidenceIds":["e1"]},{"text":"An earlier end counts only from the request; the request is made after the occupation has fully ended.","evidenceIds":["e2"]},{"text":"'Bevoegde administratie' (art. 2): the service that issued the permit for the occupation of the public domain.","evidenceIds":["e3"]}],"timing":[{"text":"Later start: request before the permitted start. Earlier end: request after the occupation has fully ended; the change counts from the request.","evidenceIds":["e1","e2"]},{"text":"This regulation is valid from 1 February 2026 to 31 December 2026. From 1 January 2027 the city levies the tax under its regulation for the assessment years 2027 to 2031. An occupation that starts before 1 January 2027 and runs on falls under that regulation for the part from 1 January 2027.","evidenceIds":["e4","e5","e6","e7"]}],"limitations":["Source: City of Ghent, tax regulation 'Belasting op de inname van het openbaar domein voor het uitvoeren van werken' (council 17 December 2025, amended 27 January 2026, published 18 December 2025 and 29 January 2026), PDF archived with SHA-256 0d537877…1885a, no version IDs. The copy's header says it is valid from 1 February 2026 to 31 December 2026 and 'niet meer geldig vanaf 1 januari 2027', while art. 1 still levies the tax for the assessment years 2026 to 2031 and art. 4 lists rates to 2031; the header and the 2027-2031 regulation (`ghent-public-domain-works-tax-2027-2031`, art. 9) indicate that this text governs only 2026. Follow-up 10 December 2026: settled without an open question: the same council's later regulation levies the same tax for the assessment years 2027 to 2031 and its art. 9 treats occupations running past 31 December 2026 as starting on 1 January 2027, so from 1 January 2027 the later regulation governs those years; the city's regulation page (`ghent-public-domain-works-tax-page`, guidance, quoted in lk-d965db7c-0945-4d40-b518-c5db7d3d450e) lists this regulation as valid from 1 February to 31 December 2026. Neither copy has an express repeal clause, and the council decision of 27 October 2026 itself was not archived.","Split on 24 December 2026 from the compound record lk-aee653a9-f834-468a-9715-51efc863e3ad. This record states the later-start and earlier-end requests of art. 3 only. Quotations re-checked against the archived text.","The taxpayer in 2026 is the 'bouwheer' (art. 5, not in this batch's passages); a contractor applying as 'bouwheer' is irrefutably the taxpayer, and all listed persons are jointly liable. Whether the contractor or the client sends the start and end notices is not stated in art. 3; the permit conditions govern the notice.","Research only, not legal advice. Flie computes no tax and shows no amount; office-typed dates stay the company's own records.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions.","From 1 January 2027 the later regulation has no such rule. Its art. 3 uses the start date, end date and area set in the permit (p-03a4328289ef35358910927c), and its art. 6 gives an exemption only when a permit does not go ahead and this is reported at the latest four working days before the planned start (p-a3255702a486dc746d3bec34; lk-ac067d93-17df-40b3-b00c-cb7f83a47ab8)."],"relationships":[{"type":"SPLIT_FROM","target":"lk-aee653a9-f834-468a-9715-51efc863e3ad","evidenceIds":["e1"],"note":"Atomic successor: art. 3 (later-start and earlier-end requests)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-02-01","evidenceIds":["e5"],"note":"Header of the archived copy: valid from 1 February 2026. An earlier version of the regulation applied in January 2026 and is not archived."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e4","e5"],"note":"Exclusive: the header gives 31 December 2026 as the last day. The regulation for the assessment years 2027 to 2031 follows; its art. 9 takes over only the part of an occupation from 1 January 2027."},"verifiedOn":"2026-12-24"}}
```

## lk-314f8d31-a053-4599-8b8d-ff6dac47de10

- inputSha256: `e03c1c92bb381669fdfc43f9a559f2852a82c3ae9baf3795864eaf00f4ad498c`
- dependencyDigests: `{}`
- passages: ghent-public-domain-works-tax-2026/p-4af6eb5cdb8ee82af408bb3c (context), ghent-public-domain-works-tax-2026/p-3e07410383b2dc4ba49bb2f4 (cited), ghent-public-domain-works-tax-2026/p-8df0d2472e57c4da48909bc8 (context), ghent-public-domain-works-tax-2026/p-ab7d065d548b1916e576fd23 (cited), ghent-public-domain-works-tax-2026/p-60272f386187ece97cbba5d6 (context), ghent-public-domain-works-tax-2027-2031/p-90b7bb3aae00175bf566b44e (context), ghent-public-domain-works-tax-2027-2031/p-90a18fa9a9431e5ecda22e28 (cited), ghent-public-domain-works-tax-2027-2031/p-b28e29a01cdc09739c343bb4 (context), ghent-public-domain-works-tax-2027-2031/p-c7b1c5e87e07e69d5bd17a1a (context), ghent-public-domain-works-tax-2027-2031/p-cf0b4544c61636e440db37e5 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-314f8d31-a053-4599-8b8d-ff6dac47de10","kind":"financial","title":"Ghent public-domain works occupation tax 2026 (valid 1 February to 31 December 2026), art. 3: the number of calendar days stated on the permit is taken into account only on condition that the start and end of the occupation were notified in writing to the Dienst Wegen, Bruggen en Waterlopen - Afdeling Innames Publieke Ruimte, as further set in the permit conditions","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-3e07410383b2dc4ba49bb2f4","quote":"Met het op de vergunning vermelde aantal kalenderdagen kan slechts rekening worden\ngehouden op voorwaarde van de schriftelijke melding van de start en het einde van de inname\naan de bevoegde Dienst Wegen, Bruggen en Waterlopen - Afdeling Innames Publieke Ruimte.\nDeze kennisgeving gebeurt conform de verdere bepalingen opgenomen in de\nvergunningsvoorwaarden."},{"id":"e2","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-ab7d065d548b1916e576fd23","quote":"OPGELET: DIT REGLEMENT IS NIET MEER GELDIG VANAF 1 JANUARI 2027"},{"id":"e3","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-ab7d065d548b1916e576fd23","quote":"Geldig van 1 februari 2026 tot en met 31 december 2026"},{"id":"e4","sourceId":"ghent-public-domain-works-tax-2027-2031","passageId":"p-90a18fa9a9431e5ecda22e28","quote":"De Stad Gent heft voor de aanslagjaren 2027 tot en met 2031 een belasting op de inname van de\nopenbare ruimte voor het uitvoeren van werken, verhuisbewegingen of leveringen."},{"id":"e5","sourceId":"ghent-public-domain-works-tax-2027-2031","passageId":"p-cf0b4544c61636e440db37e5","quote":"Innames die starten vóór 1 januari 2027 en die doorlopen tot na 31 december 2026, worden\nvoor het gedeelte vanaf 1 januari 2027 behandeld als een vergunning met startdatum 1 januari\n2027."}],"actor":{"text":"The taxpayer for an occupation of the public domain for works (2026 regulation); art. 3 does not say who sends the notice.","evidenceIds":["e1"]},"action":{"text":"Notifies the start and the end of the occupation in writing to the Dienst Wegen, Bruggen en Waterlopen - Afdeling Innames Publieke Ruimte, so that the number of calendar days on the permit can be taken into account.","evidenceIds":["e1"]},"conditions":[{"text":"The notice is given in accordance with the further provisions of the permit conditions.","evidenceIds":["e1"]}],"timing":[{"text":"This regulation is valid from 1 February 2026 to 31 December 2026. From 1 January 2027 the city levies the tax under its regulation for the assessment years 2027 to 2031. An occupation that starts before 1 January 2027 and runs on falls under that regulation for the part from 1 January 2027.","evidenceIds":["e2","e3","e4","e5"]}],"limitations":["Source: City of Ghent, tax regulation 'Belasting op de inname van het openbaar domein voor het uitvoeren van werken' (council 17 December 2025, amended 27 January 2026, published 18 December 2025 and 29 January 2026), PDF archived with SHA-256 0d537877…1885a, no version IDs. The copy's header says it is valid from 1 February 2026 to 31 December 2026 and 'niet meer geldig vanaf 1 januari 2027', while art. 1 still levies the tax for the assessment years 2026 to 2031 and art. 4 lists rates to 2031; the header and the 2027-2031 regulation (`ghent-public-domain-works-tax-2027-2031`, art. 9) indicate that this text governs only 2026. Follow-up 10 December 2026: settled without an open question: the same council's later regulation levies the same tax for the assessment years 2027 to 2031 and its art. 9 treats occupations running past 31 December 2026 as starting on 1 January 2027, so from 1 January 2027 the later regulation governs those years; the city's regulation page (`ghent-public-domain-works-tax-page`, guidance, quoted in lk-d965db7c-0945-4d40-b518-c5db7d3d450e) lists this regulation as valid from 1 February to 31 December 2026. Neither copy has an express repeal clause, and the council decision of 27 October 2026 itself was not archived.","Split on 24 December 2026 from the compound record lk-aee653a9-f834-468a-9715-51efc863e3ad. This record states the written start and end notification of art. 3 only. Quotations re-checked against the archived text.","Art. 3 does not say what is taken into account when the notice is missing.","The taxpayer in 2026 is the 'bouwheer' (art. 5, not in this batch's passages); a contractor applying as 'bouwheer' is irrefutably the taxpayer, and all listed persons are jointly liable. Whether the contractor or the client sends the start and end notices is not stated in art. 3; the permit conditions govern the notice.","Research only, not legal advice. Flie computes no tax and shows no amount; office-typed dates stay the company's own records.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions.","Art. 3 of the regulation for 2027 to 2031 does not repeat this notification condition; for a permitted occupation it uses the dates and, for a non-continuous occupation, the number of days set in the permit (p-03a4328289ef35358910927c). Notification duties in the permit conditions were not checked."],"relationships":[{"type":"SPLIT_FROM","target":"lk-aee653a9-f834-468a-9715-51efc863e3ad","evidenceIds":["e1"],"note":"Atomic successor: art. 3 (written start and end notification)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-02-01","evidenceIds":["e3"],"note":"Header of the archived copy: valid from 1 February 2026. An earlier version of the regulation applied in January 2026 and is not archived."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e2","e3"],"note":"Exclusive: the header gives 31 December 2026 as the last day. The regulation for the assessment years 2027 to 2031 follows; its art. 9 takes over only the part of an occupation from 1 January 2027."},"verifiedOn":"2026-12-24"}}
```

## lk-56288edb-65e4-4c4a-948f-8244ef2620bf

- inputSha256: `737a70018fa6d76a169d1dbdc3274951df7901a584f25b681f2f418c8c306739`
- dependencyDigests: `{}`
- passages: ghent-public-domain-works-tax-2026/p-4af6eb5cdb8ee82af408bb3c (context), ghent-public-domain-works-tax-2026/p-3e07410383b2dc4ba49bb2f4 (cited), ghent-public-domain-works-tax-2026/p-8df0d2472e57c4da48909bc8 (context), ghent-public-domain-works-tax-2026/p-60272f386187ece97cbba5d6 (context), ghent-public-domain-works-tax-2026/p-4d5a9580fdd441b95fc96f25 (cited), ghent-public-domain-works-tax-2026/p-ab7d065d548b1916e576fd23 (cited), ghent-public-domain-works-tax-2027-2031/p-90b7bb3aae00175bf566b44e (context), ghent-public-domain-works-tax-2027-2031/p-90a18fa9a9431e5ecda22e28 (cited), ghent-public-domain-works-tax-2027-2031/p-b28e29a01cdc09739c343bb4 (context), ghent-public-domain-works-tax-2027-2031/p-c7b1c5e87e07e69d5bd17a1a (context), ghent-public-domain-works-tax-2027-2031/p-cf0b4544c61636e440db37e5 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-56288edb-65e4-4c4a-948f-8244ef2620bf","kind":"financial","title":"Ghent public-domain works occupation tax 2026 (valid 1 February to 31 December 2026), art. 3, first paragraph: the tax is computed from the duration and area of the occupation of the public domain, the parking strip taken and the traffic-flow hindrance; successive overlapping occupations of the public domain by the same or different contractors at the same location or address count as one site","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-3e07410383b2dc4ba49bb2f4","quote":"De belasting wordt berekend in functie van de duur en de oppervlakte van de inname van het\nopenbaar domein, de ingenomen parkeerstrook en de doorstromingshinder."},{"id":"e2","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-3e07410383b2dc4ba49bb2f4","quote":"De\nopeenvolgende overlappende inname van het openbaar domein door eenzelfde of\nverschillende aannemers op eenzelfde locatie of adres wordt beschouwd als één werf."},{"id":"e3","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-4d5a9580fdd441b95fc96f25","quote":"Doorstromingshinder: hinder voor de normale doorstroming van het verkeer, veroorzaakt door\nde werf, in de vorm van een omleiding voor één of meedere verkeersmodi."},{"id":"e4","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-ab7d065d548b1916e576fd23","quote":"OPGELET: DIT REGLEMENT IS NIET MEER GELDIG VANAF 1 JANUARI 2027"},{"id":"e5","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-ab7d065d548b1916e576fd23","quote":"Geldig van 1 februari 2026 tot en met 31 december 2026"},{"id":"e6","sourceId":"ghent-public-domain-works-tax-2027-2031","passageId":"p-90a18fa9a9431e5ecda22e28","quote":"De Stad Gent heft voor de aanslagjaren 2027 tot en met 2031 een belasting op de inname van de\nopenbare ruimte voor het uitvoeren van werken, verhuisbewegingen of leveringen."},{"id":"e7","sourceId":"ghent-public-domain-works-tax-2027-2031","passageId":"p-cf0b4544c61636e440db37e5","quote":"Innames die starten vóór 1 januari 2027 en die doorlopen tot na 31 december 2026, worden\nvoor het gedeelte vanaf 1 januari 2027 behandeld als een vergunning met startdatum 1 januari\n2027."}],"actor":{"text":"The City of Ghent assessing the tax on occupation of the public domain for works (2026 regulation).","evidenceIds":["e1"]},"action":{"text":"Computes the tax from the duration and area of the occupation of the public domain, the parking strip taken and the traffic-flow hindrance, treating successive overlapping occupations by the same or different contractors at the same location or address as one site.","evidenceIds":["e1","e2"]},"conditions":[{"text":"'Doorstromingshinder' (art. 2): hindrance to the normal flow of traffic caused by the site, in the form of a diversion for one or more transport modes.","evidenceIds":["e3"]}],"timing":[{"text":"This regulation is valid from 1 February 2026 to 31 December 2026. From 1 January 2027 the city levies the tax under its regulation for the assessment years 2027 to 2031. An occupation that starts before 1 January 2027 and runs on falls under that regulation for the part from 1 January 2027.","evidenceIds":["e4","e5","e6","e7"]}],"limitations":["Source: City of Ghent, tax regulation 'Belasting op de inname van het openbaar domein voor het uitvoeren van werken' (council 17 December 2025, amended 27 January 2026, published 18 December 2025 and 29 January 2026), PDF archived with SHA-256 0d537877…1885a, no version IDs. The copy's header says it is valid from 1 February 2026 to 31 December 2026 and 'niet meer geldig vanaf 1 januari 2027', while art. 1 still levies the tax for the assessment years 2026 to 2031 and art. 4 lists rates to 2031; the header and the 2027-2031 regulation (`ghent-public-domain-works-tax-2027-2031`, art. 9) indicate that this text governs only 2026. Follow-up 10 December 2026: settled without an open question: the same council's later regulation levies the same tax for the assessment years 2027 to 2031 and its art. 9 treats occupations running past 31 December 2026 as starting on 1 January 2027, so from 1 January 2027 the later regulation governs those years; the city's regulation page (`ghent-public-domain-works-tax-page`, guidance, quoted in lk-d965db7c-0945-4d40-b518-c5db7d3d450e) lists this regulation as valid from 1 February to 31 December 2026. Neither copy has an express repeal clause, and the council decision of 27 October 2026 itself was not archived.","Split on 24 December 2026 from the compound record lk-aee653a9-f834-468a-9715-51efc863e3ad. This record states the tax basis and the one-site rule of the first paragraph of art. 3 only. Quotations re-checked against the archived text.","Research only, not legal advice. Flie computes no tax and shows no amount; office-typed dates stay the company's own records.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions.","From 1 January 2027 the tax is computed per permitted or unlicensed occupation from its duration, area and hindrance, with a surcharge per parking place (art. 3 of the later regulation, p-03a4328289ef35358910927c; lk-1076bfd9-c6dd-4aba-b860-93046c3036b1)."],"relationships":[{"type":"SPLIT_FROM","target":"lk-aee653a9-f834-468a-9715-51efc863e3ad","evidenceIds":["e1"],"note":"Atomic successor: art. 3, first paragraph (tax basis and one-site rule)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-02-01","evidenceIds":["e5"],"note":"Header of the archived copy: valid from 1 February 2026. An earlier version of the regulation applied in January 2026 and is not archived."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e4","e5"],"note":"Exclusive: the header gives 31 December 2026 as the last day. The regulation for the assessment years 2027 to 2031 follows; its art. 9 takes over only the part of an occupation from 1 January 2027."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2010 p-974d6a22932db77a4e270b25 (context by lk-c6f3a082-67e0-4a83-bf10-cd26a419e5b3)

```text
Elke warmte- of koudeleverancier voorziet in een tijdens de kantooruren bereikbaar rechtstreeks telefoonnummer en e-mailadres dat voorbehouden is voor OCMW-medewerkers, woonmaatschappijen en Centra voor Algemeen Welzijnswerk voor informatievragen in het kader van de begeleiding van klanten van de warmte- of koudeleverancier.
```

### flemish-energy-decree-2010 p-edc49953b2738e6c77ed594b (cited by lk-c6f3a082-67e0-4a83-bf10-cd26a419e5b3)

```text
Investeerders in woningen, wooneenheden of woongebouwen die vóór 1 januari 2006 zijn aangesloten op het elektriciteitsdistributienet of waarvoor de aanvraag van een stedenbouwkundige vergunning dateert van vóór 1 januari 2006, kunnen vanaf 1 januari 2017 een voucher totaalrenovatie activeren als ze in hun woning, wooneenheid of woongebouw binnen een periode van vijf jaar minstens drie van de volgende zeven energiebesparende investeringen plannen uit te voeren:
1° dak- of zoldervloerisolatie, met een nieuw te isoleren oppervlakte van minimaal 30 m2;
2° isolatie van buitenmuren, bestaande uit isolatie aan de buitenzijde, aan de binnenzijde of in de spouw, met een nieuw te isoleren oppervlakte van minimaal 30 m2;
3° isolatie van vloeren op volle grond of van plafonds van kelders of verluchte ruimtes onder een verwarmde ruimte, met een nieuw te isoleren minimaal oppervlakte van 30 m2;
4° plaatsing van beglazing, met nieuw te plaatsen beglazing van minimaal 5 m2;
5° plaatsing van een thermisch zonnecollectorsysteem;
6° plaatsing van een warmtepomp;
7° plaatsing van een ventilatiesysteem.
De voucher kan worden geactiveerd zodra de premie-aanvraag voor de eerste investering met eindfactuur vanaf 1 januari 2017 wordt ingediend of in elke daarna volgende premie-aanvraag. Bij de activatie van de voucher moet de investeerder aangeven welke investeringen hij onder de voucher wil laten vallen, met aanduiding van de oppervlaktes in kwestie bij isolatie- en beglazingsinvesteringen. De in de voucher aangegeven investeringen kunnen evenwel doorheen de tijd aangepast worden. Voor de isolatie- en beglazingsinvesteringen moet de woning, de wooneenheid of het woongebouw na uitvoering van de aangegeven investeringen binnen het beschermd volume volledig zijn geïsoleerd tot op de niveaus, vermeld in artikel 6.4.1/1 voor eindfacturen vanaf 2017.
De voucher totaalrenovatie geeft recht op een forfaitair premiesupplement boven op de premies die voor de individuele investeringen worden toegekend, waarvan de hoogte volgens de volgende criteria wordt berekend:
na tijdige uitvoering van forfaitair supplement per woning forfaitair supplement per wooneenheid
de derde investering 1250 euro 625 euro
de vierde investering bijkomend 500 euro bijkomend 250 euro
de vijfde investering bijkomend 1000 euro bijkomend 500 euro
de zesde investering bijkomend 1000 euro Bijkomend 500 euro
de zevende investering bijkomend 1000 euro bijkomend 500 euro
Om als een tijdige uitvoering te worden beschouwd als vermeld in het derde lid, moeten de eindfacturen van de investeringen binnen een periode van vijf jaar vallen vanaf de datum van de eindfactuur van de investering waarmee de voucher is geactiveerd.
Investeringen in gemeenschappelijke delen van een woongebouw of collectief geplaatste thermische zonnecollectorsystemen, warmtepompsystemen of ventilatiesystemen, tellen mee voor de voucher totaalrenovatie van elk van de betrokken wooneenheden.
Om in aanmerking te komen voor de forfaitaire supplementen vanaf de vijfde investering, moet de investeerder een energieprestatiecertificaat voorleggen waaruit blijkt wat de huidige energieprestatie is van de betreffende woning of wooneenheid.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan het ventilatiesysteem, vermeld in het eerste lid, of de uitvoerders van de werkzaamheden, respectievelijk de plaatsers van deze installaties moeten voldoen om in aanmerking te komen als een van de zeven investeringen.
```

### flemish-energy-decree-2010 p-819da9767a43ca892f0c21b5 (cited by lk-c6f3a082-67e0-4a83-bf10-cd26a419e5b3)

```text
Per woning en wooneenheid kan maar één voucher totaalrenovatie worden geactiveerd. De voucher blijft verbonden aan de woning of wooneenheid.
Indien als gevolg van een uit 2017 daterende eindfactuur voor beglazing dan wel spouwmuurisolatie of isolatie langs de buitenzijde van een buitenmuur een gecombineerde premie, zoals vermeld in artikel 6.4.1/1/2 in de lezing zoals van toepassing voorafgaand aan de opheffing ervan bij het besluit van de Vlaamse Regering van 18 september 2020, werd toegekend, dan telt elke investering in beglazing, spouwmuurisolatie of isolatie langs de buitenzijde van een buitenmuur, in afwijking van het eerste lid, niet mee als een van de zeven investeringen.
De elektriciteitsdistributienetbeheerder maakt voor de toekenning van de forfaitaire premiesupplementen, vermeld in dit artikel, gebruik van de gegevens uit de premieaanvragen die bij hem zijn ingediend voor 1 juli 2022 en van de gegevens die vanaf 1 juli 2022 worden ingediend via het unieke loket.
```

### flemish-energy-decree-2010 p-a7789b74068464c27b073368 (context by lk-c6f3a082-67e0-4a83-bf10-cd26a419e5b3)

```text
premieaanvragen die vanaf 1 juli 2025 zijn ingediend 1200 euro, begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
De premies voor een thermisch zonnecollectorsysteem en een warmtepompboiler zijn niet cumuleerbaar met elkaar. De premies voor een geothermische warmtepomp,of een lucht-waterwarmtepomp of een hybride lucht-waterwarmtepomp en een warmtepompboiler zijn alleen cumuleerbaar met elkaar als de plaatsing en de factuurdatum van de warmtepompboiler voorafgaan aan die van de warmtepomp.
In afwijking van het eerste lid, 5° en het tweede lid, 5°, moet de nieuw geplaatste warmtepompboiler niet beschikken over een regeling om de warmwatertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te kunnen doen voor investeringen met eindfacturen tot en met 31 december 2020.
In het geval van een nieuwe gemeenschappelijke zonneboiler, warmtepomp of warmtepompboiler in een woongebouw worden de in het eerste lid van dit artikel vermelde maximumpremies toegekend per wooneenheid of niet-residentiële eenheid in het woongebouw die gebruik maken van deze gemeenschappelijke zonneboiler, warmtepomp of warmtepompboiler en per wooneenheid of niet-residentiële eenheid begrensd tot 40% van de in aanmerking komende investeringskosten exclusief btw, die betrekking hebben op de wooneenheid of niet-residentiële eenheid in het woongebouw.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden en de installaties, vermeld in dit artikel, of de uitvoerders van de werkzaamheden, respectievelijk de plaatsers van de installaties moeten voldoen om in aanmerking te komen voor de premies. De minister kan in het kader van de toepassing van de premies, vermeld in dit artikel, kwaliteitseisen en kwaliteitscontroles opleggen aan installateurs van warmtepompen, thermische zonnecollectorsystemen en warmtepompboilers. De minister kan nadere regels bepalen voor de manier waarop die eisen en controles worden uitgevoerd. De minister kan eisen bepalen waaraan de personen of organisaties die de controles uitvoeren, moeten voldoen. De minister kan bepalen welke investeringskosten in aanmerking komen voor de premies, vermeld in het eerste lid.
De minister kan de bewijsstukken bepalen die nodig zijn om aan te tonen dat voldaan is aan de voorwaarden, vermeld in het achtste lid.
```

### flemish-energy-decree-2010 p-4392e24cce9dc9abb9732827 (cited by lk-c6f3a082-67e0-4a83-bf10-cd26a419e5b3)

```text
§1. De elektriciteitsdistributienetbeheerder geeft vanaf 2021 aan aanvragers een premie voor de grondige energiebesparende werkzaamheden aan een woning, collectief woongebouw of wooneenheid. De voormelde aanvragers zijn voor de voormelde woning, het voormelde collectieve woongebouw of de voormelde wooneenheid uitgesloten van de premie, vermeld in artikel 6.4.1/1/3.
Aanvragers kunnen de premie, vermeld in het eerste lid, verkrijgen als al de volgende voorwaarden zijn vervuld:
1° de aanvrager beschikt over een energieprestatiecertificaat dat niet ouder is dan 2019 en dat dateert van ten laatste 31 december 2025, waaruit blijkt dat de woning of het collectieve woongebouw energielabel E of F had, of de wooneenheid een energielabel D, E of F had;
2° er is nog geen voucher, vermeld in artikel 6.4.1/1/3, geactiveerd;
3° de aanvrager is houder van een zakelijk recht verbonden aan de voormelde woning, het voormelde collectief woongebouw of de voormelde wooneenheid.
Binnen vijf jaar na de datum van het energieprestatiecertificaat, vermeld in het tweede lid, 1°, beschikt de aanvrager ook over een nieuw geldig energieprestatiecertificaat, opgemaakt vanaf 2 januari 2024. Voor energieprestatiecertificaten als vermeld in het tweede lid, 1°, die zijn opgemaakt in 2019 of 2020, begint de voormelde termijn te lopen vanaf 1 januari 2021.
Uit het nieuwe energieprestatiecertificaat, vermeld in het derde lid, blijkt minstens de volgende energetische verbetering:
1° voor een wooneenheid een energieprestatiecertificaat met minstens label B;
2° voor een woning of collectief woongebouw een energieprestatiecertificaat met minstens label C.
De aanvraag van de uitbetaling van de premie, vermeld in het eerste lid, wordt ingediend bij de elektriciteitsdistributiebeheerder uiterlijk binnen twaalf maanden nadat de termijn van vijf jaar, vermeld in het derde lid, is verstreken.
Voor elke woning, elk collectief woongebouw of elke wooneenheid kan maar één aanvraag als vermeld in het vijfde lid, worden ingediend en de voormelde aanvraag blijft verbonden aan de woning, het collectieve woongebouw of de wooneenheid.
Als een aanvrager als vermeld in het eerste lid, achtereenvolgens verschillende geldige energieprestatiecertificaten met opeenvolgende labelverbeteringen voorlegt gedurende de periode, vermeld in het vierde lid, wordt na de uitbetaling van een eerdere premie als bijkomende premie alleen het verschil tussen de premie voor het label waarvoor al een premie is uitbetaald, en de premie die gekoppeld is aan het nieuw bereikte label, vermeld in het vijfde lid, uitbetaald, waarbij dat laatste label altijd beter moet zijn dan het vorige bereikte label.
De minister kan nadere regels bepalen voor de manier waarop de premie kan worden aangevraagd en de bewijsstukken die worden vereist.
```

### flemish-energy-decree-2010 p-557acfb0c41390f261f225fb (context by lk-c6f3a082-67e0-4a83-bf10-cd26a419e5b3)

```text
§2. Voor uitbetalingen van premies als vermeld in paragraaf 1, die worden aangevraagd vanaf 1 januari 2025, worden de volgende bedragen toegekend aan de aanvrager:
EPC-label na renovatie zonder ventilatievoorzieningen met ventilatievoorzieningen
woning of collectief woongebouw A 4000 euro 5000 euro
B 3000 euro 3750 euro
C 2000 euro 2500 euro
wooneenheid A 3000 euro 3750 euro
B 2000 euro 2500 euro
In afwijking van het eerste lid worden aan bewoners als vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 2°, van het Besluit Vlaamse Codex Wonen van 2021, met toepassing van artikel 5.187, eerste lid, van het Besluit Vlaamse Codex Wonen van 2021, de volgende bedragen toegekend voor uitbetalingen die worden aangevraagd vanaf 1 januari 2025:
EPC-label na renovatie zonder ventilatievoorzieningen met ventilatievoorzieningen
woning of collectief woongebouw A 5000 euro 6000 euro
B 3750 euro 4500 euro
C 2500 euro 3000 euro
wooneenheid A 3750 euro 4500 euro
B 2500 euro 3000 euro
In afwijking van het eerste en tweede lid worden aan bewoners als vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, met toepassing van artikel 5.187, eerste lid, van het Besluit Vlaamse Codex Wonen van 2021, en aan de verhuurders, vermeld in artikel 5.186, eerste lid, 8°, van het Besluit Vlaamse Codex Wonen van 2021, de volgende bedragen toegekend voor uitbetalingen die worden aangevraagd vanaf 1 januari 2025:
EPC-label na renovatie zonder ventilatievoorzieningen met ventilatievoorzieningen
woning of collectief woongebouw A 6000 euro 7000 euro
B 4500 euro 5250 euro
C 3000 euro 3500 euro
wooneenheid A 4500 euro 5250 euro
```

### flemish-energy-decree-2010 p-5f0b638e9bafb0b6ca4932b1 (cited by lk-c6f3a082-67e0-4a83-bf10-cd26a419e5b3)

```text
§3. In afwijking van paragraaf 1 komen aanvragers die voor 1 januari 2021 al minstens één investering als vermeld in artikel 6.4.1/1/3, met eindfacturen tot en met 31 december 2020 hebben gedaan en daarvoor een premie hebben aangevraagd, niet in aanmerking voor de premie, vermeld in paragraaf 1, tenzij de termijn, vermeld in artikel 6.4.1/1/3, eerste lid, is verstreken.
Als de termijn, vermeld in artikel 6.4.1/1/3, eerste lid, is verstreken, dan dateert het energieprestatiecertificaat, vermeld in paragraaf 1, derde lid, echter van na het verstrijken van de termijn, vermeld in artikel 6.4.1/1/3, eerste lid.
Als de termijn, vermeld in artikel 6.4.1/1/3, eerste lid, niet is verstreken, blijft de woning, het collectieve woongebouw of de wooneenheid onderworpen aan de premievoorwaarden, vermeld in artikel 6.4.1/1/3.
In afwijking van het eerste tot en met het derde lid komen aanvragers die vanaf 1 januari 2021 de nieuwe houder van het zakelijk recht van de woning, het collectieve woongebouw of de wooneenheid zijn geworden, in aanmerking voor de premie, vermeld in dit artikel. In hoofde van de nieuwe houder van het zakelijk recht wordt het recht op een geactiveerde voucher, vermeld in artikel 6.4.1/1/3, beëindigd. Het recht op een geactiveerde voucher, vermeld in artikel 6.4.1/1/3, van de nieuwe houder van het zakelijk recht wordt beëindigd op de datum van de eigendomsoverdracht.
```

### flemish-energy-decree-2010 p-2f36d55dfde4a6ae2872574a (cited by lk-c6f3a082-67e0-4a83-bf10-cd26a419e5b3)

```text
§4. Vanaf 1 januari 2021 kunnen geen nieuwe vouchers als vermeld in artikel 6.4.1/1/3, worden geactiveerd.
In afwijking van het eerste lid en van paragraaf 1 kunnen de aanvragers, vermeld in paragraaf 1, eerste lid, kiezen tussen de premie, vermeld in paragraaf 1, of de premie, vermeld in artikel 6.4.1/1/3, als al de volgende voorwaarden zijn vervuld:
1° de voucher, vermeld in artikel 6.4.1/1/3 is voor 1 januari 2021 nog niet geactiveerd;
2° de eerste eindfactuur voor de gedane investeringen heeft een datum vanaf 1 januari 2021 tot en met 31 december 2021;
3° de aanvragers- kunnen voor de eindfactuur, vermeld in punt 2°, een ondertekende bestelbon of ondertekende offerte voorleggen die dateert van vóór 1 januari 2021;
4° de aanvraag van de premie voor de investeringen die op de eindfactuur, vermeld in punt 2°, vermeld zijn, wordt ingediend voor 1 juli 2022.
De keuze van de aanvragers, vermeld in het paragraaf 1, eerste lid, is voor die woning, dat collectieve woongebouw of die wooneenheid onherroepelijk. Als de aanvrager kiest voor de premies, vermeld in artikel 6.4.1/1/3, blijft die woning, dat collectieve woongebouw of die wooneenheid onderworpen aan de daarbij van toepassing zijnde premievoorwaarden.
De minister kan nadere regels bepalen voor de wijze waarop aanvragers de elektriciteitsdistributienetbeheerder op de hoogte kunnen brengen van hun keuze en voor de bewijsdocumenten die vereist zijn.
```

### flemish-energy-decree-2010 p-dd23119c211f2b63494b31fe (context by lk-c6f3a082-67e0-4a83-bf10-cd26a419e5b3)

```text
§5. De premies waarop de aanvraagprocedure uit dit artikel, zoals van kracht op 1 januari 2025, van toepassing is, kunnen worden aangevraagd tot en met 30 juni 2026.
```

### flemish-energy-decree-2010 p-5a5ed49797f116a9d5936511 (context by lk-c6f3a082-67e0-4a83-bf10-cd26a419e5b3)

```text
...
```

### flemish-energy-decree-2010 p-dd3bb0c56b72dfd753577538 (context by lk-c6f3a082-67e0-4a83-bf10-cd26a419e5b3)

```text
B 3000 euro 3500 euro
In afwijking van het eerste, tweede en derde lid, zijn voor ingrijpende energetische renovaties steeds de premiebedragen zoals opgenomen in de kolom ‘zonder ventilatievoorzieningen’ van toepassing.
Als de voormelde aanvrager een nieuwe houder van het zakelijk recht is, wordt altijd rekening gehouden met de inkomensgroep van de nieuwe eigenaar om de bijkomende premie te berekenen. In het voormelde geval is de bijkomende premie dan het verschil tussen de premie, die wordt gegeven voor het vorige bereikte label met de inkomenscategorie van de nieuwe houder van het zakelijk recht, en de premie die gekoppeld is aan het nieuw bereikte label met de inkomenscategorie van de nieuwe houder van het zakelijk recht.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de ventilatievoorzieningen, vermeld in het eerste lid, of de uitvoerders van de werkzaamheden, respectievelijk de installateurs van de voormelde de ventilatievoorzieningen moeten voldoen om in aanmerking te komen voor de bedragen, vermeld in deze paragraaf.
```

### flemish-energy-decree-2010 p-441e67c1b78a7839e40abc01 (context by lk-d471f3d7-69c3-4996-a09e-68abc3d4e5f6)

```text
g) een verklaring dat, als het de isolatie van een zoldervloer betreft, het de vloer van een onverwarmde zolder betreft;
h) een verklaring dat, als het de isolatie van een hellend dak betreft, een dampscherm aanwezig is langs de binnenzijde;
i) de nieuw geïsoleerde oppervlakte;
j) de totale Rd-waarde van de nieuw geplaatste isolatie;
k) foto's die plaatsing staven van de aangebrachte dak- of zoldervloerisolatie.
Voor toepassing van dit artikel wordt onder direct verwarmde ruimte verstaan: elke ruimte voorzien van een gebouwgebonden warmteafgiftetoestel.
Voor toepassing van dit artikel wordt onder indirect verwarmde ruimte verstaan: elke ruimte die zelf niet direct verwarmd wordt, maar die minstens één niet-permanente opening deelt met een direct verwarmde ruimte van dezelfde gebouweenheid. De openingen kunnen zich in horizontale, verticale en schuine scheidingsvlakken bevinden.
```

### flemish-energy-decree-2010 p-d471f3d769c3e996e09e68ab (cited by lk-d471f3d7-69c3-4996-a09e-68abc3d4e5f6)

```text
In afwijking van artikel 5.3.10, § 1, dient de elektriciteitsdistributienetbeheerder in de periode van 1 november 2022 tot en met 30 april 2023 geen verzoek tot uitschakeling van de minimale levering in bij de lokale adviescommissie.
```

### flemish-energy-decree-2010 p-9d37f196766325c7af4d5c9b (context by lk-d471f3d7-69c3-4996-a09e-68abc3d4e5f6)

```text
In afwijking van artikel 5.5.6 van dit besluit kan in de gevallen, vermeld in artikel 6.1.2, § 1, eerste lid, 7° en 8°, van het Energiedecreet van 8 mei 2009, bij een huishoudelijke afnemer waar een digitale meter is geplaatst of waar conform artikel 5.3.1 een autonome stroombegrenzer is geplaatst de toevoer van elektriciteit of aardgas niet worden afgesloten tijdens de periode van 1 november 2022 tot en met 30 april 2023.
```

### flemish-energy-decree-2010 p-2d62659d7b6b9d810d1366ab (cited by lk-db08a38e-2a9a-4d96-a469-5c88109e84f7)

```text
§ 3. De aanvrager komt in aanmerking voor de retroactieve investeringspremie, als hij zich, op straffe van onontvankelijkheid van de aanvraag, uiterlijk zes maanden na de plaatsing van de digitale meter en niet later dan 31 december 2025 aanmeldt via een webapplicatie die de elektriciteitsdistributienetbeheerder of zijn werkmaatschappij ter beschikking stelt. De aanmelding bevat minstens al de volgende gegevens:
1° de unieke identificatie, het rijksregisternummer, BIS-nummer of ondernemingsnummer, en de contactgegevens van de aanvrager van de retroactieve investeringspremie;
2° het rekeningnummer waarop de retroactieve investeringspremie wordt uitbetaald;
3° de identificatie van de decentrale productie-installatie aan de hand van het EAN-nummer van het toegangspunt;
4° de datum van indienstneming van de decentrale productie-installatie;
5° het geīnstalleerd vermogen van de decentrale productie-installatie uitgedrukt in kWe;
6° ...;
7° de technologie van de decentrale productie-installatie.
In afwijking van het eerste lid kan voor decentrale productie-installaties, vermeld in paragraaf 1, waar vķķr de datum van de inwerkingtreding van dit artikel door de netbeheerder al een digitale meter is geīnstalleerd of een andere meter geplaatst die de injectie en afname afzonderlijk kan meten, en waarbij de eigenaar geen afstand heeft gedaan van de regeling met betrekking tot de compensatie van injectie en afname conform artikel 15.3.5/12, vierde lid, van het Energiedecreet van 8 mei 2009, vernietigd bij arrest nr. 5/2021 van 14 januari 2021 van het Grondwettelijk Hof, op straffe van onontvankelijkheid, een aanvraag worden ingediend binnen zes maanden vanaf de dag van de inwerkingtreding van dit artikel.
In afwijking van het eerste lid kan er voor de decentrale productie-installaties, vermeld in paragraaf 1, toch een retroactieve investeringspremie worden verkregen op voorwaarde dat aan al de volgende voorwaarden is voldaan:
1° de elektriciteitsdistributienetbeheerder heeft uiterlijk op 31 december 2025 in het kader van de plaatsing van een digitale meter formeel vastgesteld dat voor de meterlocatie die betrekking heeft op die decentrale productie-installatie een sanering moet worden uitgevoerd vóór de digitale meter wordt geplaatst, en bezorgt de aanvrager een formeel bewijsstuk daarvan;
2° de aanvraag wordt uiterlijk 31 december 2025 ingediend door de aanvrager via de webapplicatie, vermeld in het eerste lid. De aanvrager of zijn gemachtigde zorgt bij zijn aanvraag voor een bewijs, vermeld in punt 1°.
Voor de verwerking van persoonsgegevens is het VEKA de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming. Het VEKA doet voor de administratieve behandeling van de dossiers en voor de voorbereiding van de uitbetaling ook een beroep op de diensten van de elektriciteitsdistributienetbeheerder of zijn werkmaatschappij. De elektriciteitsdistributienetbeheerder of zijn werkmaatschappij bezorgt in 2021 wekelijks en vanaf 2022 minstens maandelijks aan het VEKA een lijst van de besliste dossiers die in aanmerking komen voor de retroactieve investeringspremie. Die lijst bevat de naam- en adresgegevens van de personen die in aanmerking komen, het rijksregisternummer, BIS-nummer of ondernemingsnummer, hun rekeningnummer en het respectieve bedrag van de retroactieve investeringspremie. Het VEKA kan het format bepalen waarin die lijst wordt doorgestuurd.
Het VEKA kan ter bestrijding van energiefraude op eenvoudig verzoek bij de elektriciteitsdistributienetbeheerder van het net waarop de decentrale productie-installatie is aangesloten of zijn werkmaatschappij de nodige inlichtingen opvragen over de correctheid van de gegevens uit de aanvraag van de retroactieve investeringspremie.
De verwerkte gegevens over de aanvragen voor de retroactieve investeringspremie worden tot vijftien jaar na de beslissing tot weigering of tot uitbetaling van de tegemoetkoming bewaard.
```

### flemish-energy-decree-2010 p-48a0cbc707dd890a35e0b56d (cited by lk-db08a38e-2a9a-4d96-a469-5c88109e84f7)

```text
§ 4. De hoogte van de retroactieve investeringspremie is vastgelegd in de tabel die is opgenomen in bijlage IV/3, die bij dit besluit is gevoegd. De premie wordt berekend per EAN-nummer, rekening houdende met artikel 7.13.1, eerste lid, en wordt gediversifieerd op basis van technologie. Voor het bepalen van de hoogte van deze retroactieve investeringspremie wordt het nominaal elektrisch vermogen (kWe) gebruikt dat op 28 februari 2021 op het EAN-nummer is aangesloten. Het nominaal elektrisch vermogen wordt beperkt tot 10 kWe. Dit vermogen wordt aangetoond op basis van een installatiefactuur of een AREI-keuringsattest. Indien dit vermogen niet aangetoond kan worden, wordt het vermogen genomen dat door de elektriciteitsdistributienetbeheerder gebruikt wordt voor de aanrekening van het prosumententarief, en dit beperkt tot 10 kilowatt.
```

### flemish-energy-decree-2010 p-eced4a9acffa467c4f1cf552 (cited by lk-db08a38e-2a9a-4d96-a469-5c88109e84f7)

```text
§ 5. Als de eigenaar vanaf de dag van de inwerkingtreding van dit artikel zelf op eigen initiatief aan de elektriciteitsdistributienetbeheerder vraagt om een digitale meter te installeren vķķr 31 december 2023, wordt de retroactieve investeringspremie die conform paragraaf 4 is vastgesteld, verhoogd met 100 euro. Die verhoging is echter niet cumuleerbaar met de verhoging, vermeld in artikel 7.16.1, § 5.
```

### flemish-energy-decree-2010 p-fd7804b880d61b68e32b498d (context by lk-db08a38e-2a9a-4d96-a469-5c88109e84f7)

```text
§ 7. De retroactieve investeringspremie moet worden teruggestort als na het verkrijgen van de retroactieve investeringspremie:
1° niet meer aan de voorwaarden uit dit artikel is voldaan;
2° de decentrale productie-installatie wordt verplaatst naar een ander perceel, en dit binnen een termijn van vijftien jaar volgende op de datum van de indienstneming van de decentrale productie-installatie;
3° geen vijf jaar operationeel blijft.
Met behoud van de toepassing van het eerste lid vordert het VEKA de premies terug die op grond van paragraaf 3, derde lid, zijn aangevraagd en uitbetaald als de elektriciteitsdistributienetbeheerder niet uiterlijk op 31 maart 2026 heeft geattesteerd dat er op de meterlocatie een digitale meter is geplaatst. Het VEKA kan echter beslissen om een uitbetaalde premie toch niet terug te vorderen als de digitale meter om een reden volledig vreemd aan de wil van verkrijger van de premie uiterlijk op 31 maart 2026 niet werd geplaatst.
```

### flemish-energy-decree-2010 p-8a30aa717b161f6966e4b6dd (cited by lk-db08a38e-2a9a-4d96-a469-5c88109e84f7)

```text
§ 1. Het Vlaamse Gewest verleent een retroactieve investeringspremie aan de eigenaars van decentrale productie-installaties met een nominaal vermogen van maximaal 10 kVA die in dienst zijn genomen in de periode van 1 januari 2006 tot en met 31 december 2020, en die gebruik maken van een andere technologie dan fotovoltaīsche zonne-energie. De retroactieve investeringspremie wordt verleend binnen de perken van de middelen die door de minister daarvoor, na beslissing van de Vlaamse Regering, in het Energiefonds worden gereserveerd.
```

### flemish-energy-decree-2010 p-7d75f2d25d2c81d20a5b867e (context by lk-db08a38e-2a9a-4d96-a469-5c88109e84f7)

```text
§ 2. Een aanvrager komt in aanmerking voor de retroactieve investeringspremie, vermeld in paragraaf 1, als al de volgende voorwaarden zijn vervuld:
1° de decentrale productie-installatie heeft een vermogen van maximaal 10 kVA en is in dienst genomen in de periode van 1 januari 2006 tot en met 31 december 2020;
2° de decentrale productie-installatie is aangesloten op het elektriciteitsdistributienet en de decentrale productie-installatie is in staat zijn elektriciteit te injecteren op het elektriciteitsdistributienet en heeft dat gedurende de laatste twaalf maanden nog gedaan;
3° er was voor de decentrale productie-installatie door de netgebruiker voor 1 maart 2021 geen afstand gedaan van de regeling met betrekking tot de compensatie van injectie en afname, als vermeld in artikel 15.3.5/12, vierde lid van het Energiedecreet van 8 mei 2009, vernietigd bij arrest nr. 5/2021 van 14 januari 2021 van het Grondwettelijk Hof;;
4° de decentrale productie-installatie is uiterlijk op 1 december 2021 aangemeld bij de elektriciteitsdistributienetbeheerder van het elektriciteitsdistributienet waarop de installatie aangesloten is;
5° er is voor het toegangspunt in kwestie door de netbeheerder een digitale meter geplaatst of een andere meter die de injectie en afname afzonderlijk kan meten;
6° de eigenaar of de gebruiker van de decentrale productie-installatie heeft de netbeheerder vanaf 1 januari 2025 voor de plaatsing van een digitale meter niet de toegang geweigerd tot de ruimte waarin de elektriciteits- of aardgasmeter is opgesteld en waarover de eigenaar of de gebruiker het eigendoms- of gebruiksrecht heeft;
7° de aanvrager doet uitdrukkelijk afstand van iedere rechtsvordering ten aanzien van het Vlaamse Gewest tot vergoeding van enige vermeende directe of indirecte schade ten gevolge van het arrest nr. 5/2021 van 14 januari 2021 van het Grondwettelijk Hof. Die afstand geschiedt onder de opschortende voorwaarde van het ontvangen van de premie.
```

### flemish-energy-decree-2010 p-0d8e388e10b61d0e6c21c704 (context by lk-db08a38e-2a9a-4d96-a469-5c88109e84f7)

```text
§ 6. De retroactieve investeringspremie wordt uitbetaald na de aanvraag van uitbetaling en op voorwaarde dat is voldaan aan al de voorwaarden, vermeld in dit artikel.
```

### flemish-energy-decree-2010 p-867211b9b699b7721d8e0776 (cited by lk-fe8a217b-4f6c-4e21-b7d9-08ac35e1f692)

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

### flemish-energy-decree-2010 p-e1195e3ec1fcc2961188364a (context by lk-fe8a217b-4f6c-4e21-b7d9-08ac35e1f692)

```text
§ 4. Elektriciteitsdistributienetbeheerders en beheerders van het plaatselijk vervoersnet van elektriciteit stellen per premiecategorie, vermeld in titel VI, hoofdstuk IV, afdeling I, alle informatie waarover ze beschikken over de interpretatie- en beslissingsregels voor het verstrekken van die premies, alsook wijzigingen ervan, ter beschikking van het VEKA, op eenvoudig verzoek van het VEKA of uit eigen beweging.
```

### flemish-energy-decree-2010 p-399cfd02e9f07ed9acdaea90 (cited by lk-fe8a217b-4f6c-4e21-b7d9-08ac35e1f692)

```text
§ 1. Aan de elektriciteitsdistributienetbeheerders wordt een financiële openbaredienstverplichting opgelegd om netgebruikers die beschikken over een decentrale productie-installaties met een nominaal vermogen van maximaal 10 kVA, een premie te geven om de kosten van het meermaals aanrekenen van de elektriciteitsdistributienettarieven bij de inwerkingtreding van de vernietiging bij arrest nr. 5/2021 van 14 januari 2021 van de regeling over de compensatie van injectie en afname, vermeld in artikel 15.3.5/12 van het Energiedecreet van 8 mei 2009, te dekken.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-8486f8462bd69beb9967c27f (context by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
6) hoger dan 100 kW: 17.400 euro + 60 euro * (vermogen-100) met een maximum van 23.500 euro
";
2° in het vierde lid wordt de zinsnede "of een lucht-waterwarmtepomp" vervangen door de zinsnede ", een lucht-waterwarmtepomp of een hybride lucht-waterwarmtepomp".]1
----------
(1)<BVR 2022-05-20/19, art. 21, 002; Inwerkingtreding : 01-07-2022>
```

### flemish-single-desk-premiums-decree-2022-02-04 p-6ce5dd2390983c235d4ca200 (cited by lk-6151b72a-c291-41ba-99b0-febad2804ce7; excerpt; retrieve the complete passage with source.passages)

```text
Art. 22. In titel VI, hoofdstuk IV, afdeling I, onderafdeling 1, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 september 2011 en het laatst gewijzigd bij het besluit van 9 juli 2021, wordt een artikel 6.4.1/5/2 ingevoegd, dat luidt als volgt:
"Art. 6.4.1/5/2. § 1. Elke elektriciteitsdistributienetbeheerder verleent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen in het Vlaamse Gewest die aangesloten zijn op het elektriciteitsdistributienet en op de aanvraagdatum minstens 15 jaar oud zijn, een premie van maximaal 20.000 euro voor de energiezuinige aanpassing van de binnenverlichting, uitgevoerd door een aannemer.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties, vermeld in het eerste lid, of de uitvoerders respectievelijk aannemers van die werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de premie voor de energiezuinige aanpassing van de binnenverlichting. De minister stelt de hoogte van de premie vast aan de hand van de technische prestaties en het geïnstalleerde vermogen van de installatie.
De ouderdom van het gebouw wordt gecontroleerd aan de hand van de aansluitingsdatum op het elektriciteitsdistributienet of op basis van de meest recente gegevens van de Federale Overheidsdienst Financiën. Bij betwisting geldt de oudste van de twee data.
§ 2. Elke elektriciteitsdistributienetbeheerder verleent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen in het Vlaamse Gewest die op datum van de premieaanvraag minstens 5 jaar oud zijn, een premie als een uitgevoerde energiestudie of energieaudit aantoont dat een investering in het gebouw een belangrijke energiebesparing oplevert in vergelijking met de bestaande situatie en als die investering ook daadwerkelijk is uitgevoerd.
De premie bedraagt 0,035 euro per bespaarde kWh primaire energie, zoals berekend in de energiestudie of energieaudit, tot maximaal 25.000 euro per project en per jaar, als de terugverdientermijn van de investering langer is dan twee jaar. In geval van nieuwe installaties of uitbreidingen worden alleen de meerkosten en de meerbesparing ten opzichte van de standaardinvestering in rekening gebracht. De elektriciteitsdistributienetbeheerder voert een administratieve controle uit op de energiestudies of de energieaudits die bij een premieaanvraag zijn gevoegd. Het VEKA voert steekproefsgewijs inhoudelijke en technische controles uit op de energiestudies of de energieaudits die bij een premieaanvraag zijn gevoegd. De elektriciteitsdistributienetbeheerder houdt bij het verdere beheer van de premieaanvraag, tot zes maanden na de indiening ervan, rekening met de opmerkingen die het VEKA gemaakt heeft naar aanleiding van een controle. Als na controle blijkt dat de bespaarde hoeveelheid primaire energie verkeerd is berekend in de 
[... 5534 characters after]
```

### flemish-single-desk-premiums-decree-2022-02-04 p-1a60af34109104b553abeeed (context by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
1° het ingevulde aanvraagformulier met minstens de volgende vermeldingen:
a) het aantal nieuw geplaatste fotovoltaïsche zonnepanelen;
b) de oppervlakte per nieuw geplaatst fotovoltaïsch zonnepaneel;
c) het g-nummer dat door de elektriciteitsdistributienetbeheerder toegekend wordt aan de fotovoltaïsche installatie bij aanmelding;
d) een verklaring dat de fotovoltaïsche zonnepanelen werden geplaatst op het dak van een gebouw op de eigen site;
e) een verklaring dat de persoon die de kwaliteitsvolle uitvoering van de plaatsing van de fotovoltaïsche zonnepanelen valideert, beschikt over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 1°, alsook het certificeringsnummer van deze persoon;
2° de door de aannemer ingevulde en ondertekende attesten en de facturen die samen met het aanvraagformulier meegeleverd worden en die betrekking hebben op de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak en de afvoer van het asbesthoudend materiaal, die samen minstens volgende vermeldingen bevatten:
a) de kostprijs van de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak;
b) de kostprijs van de afvoer van het asbesthoudend materiaal;
c) de asbesthoudende dak- of onderdakoppervlakte in vierkante meter per type asbesthoudend materiaal (asbestcement onderdak, dakleien, golfplaten) dat werd verwijderd;
d) de datum van aangifte gevaarlijke werken 30bis bij de Sociale Zekerheid of de datum van melding van de uitvoering van de asbestverwijdering bij de FOD Werkgelegenheid, Arbeid en Sociaal Overleg, conform de bepalingen in de Codex over het welzijn op het werk;
e) een verklaring dat het asbest volledig werd verwijderd van het dak of onderdak;
f) een verklaring dat het volledige asbesthoudende dakdeel werd vernieuwd;
g) een verklaring dat de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak betrekking heeft op een niet-verwarmd gebouw, dat geen woning, wooneenheid of woongebouw is;
h) een verklaring dat de persoon die de asbestverwijdering uitvoerde, beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
i) een verklaring dat de uitvoerende werknemers of de zelfstandige aannemer het asbest verwijderde volgens de code van goede praktijk van OVAM "Veilig werken met asbestdaken en -gevels" ofwel de vermelding dat de aannemer lid is van het `Asbestcharter voor dakaannemers'.
In afwijking van het achtste lid, 2°, moeten investeerders die deelnemen aan een sectorprotocol asbestafbouwbeleid waar de aanbesteding voor de afvoer van het asbesthoudend materiaal mee deel van uitmaakt, geen factuur voorleggen voor wat betreft de afvoer van het asbesthoudend materiaal.
Per gebouw, vermeld in het eerste lid, kan maar één premie voor de gelijktijdige asbestverwijdering en plaatsing van een fotovoltaïsche installatie worden toegekend.
§ 4. De beheerder van het plaatselijk vervoernet van elektriciteit verleent aan investeerders in andere gebouwen dan woningen, wooneenheden, woongebouwen of collectieve woongebouwen die zijn aangesloten op het plaatselijk vervoernet van elektriciteit of die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan zijn plaatselijk vervoernet van elektriciteit, investeringssteun voor energiebesparende werkzaamheden in de gebouwen in kwestie, als die gebouwen in het Vlaamse Gewest liggen.
De investeringssteun kan alleen worden toegekend als een uitgevoerde energiestudie of energieaudit aantoont dat een investering in het gebouw een belangrijke energiebesparing oplevert in vergelijking met de bestaande situatie, als de investering een terugverdientermijn heeft die langer is dan twee jaar en als de investering ook daadwerkelijk is uitgevoerd.
```

### flemish-energy-decree-2010 p-5f2f75c60ef4b257fa83f0a1 (context by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
...
```

### flemish-energy-decree-2010 p-00af2ccf78e3347a516ed916 (cited by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
§ 1. Elke elektriciteitsdistributienetbeheerder verleent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen in het Vlaamse Gewest die aangesloten zijn op het elektriciteitsdistributienet en op de aanvraagdatum minstens 15 jaar oud zijn, een premie van maximaal 20.000 euro voor de energiezuinige aanpassing van de binnenverlichting, uitgevoerd door een aannemer.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties, vermeld in het eerste lid, of de uitvoerders respectievelijk aannemers van die werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de premie voor de energiezuinige aanpassing van de binnenverlichting. De minister stelt de hoogte van de premie vast aan de hand van de technische prestaties en het geïnstalleerde vermogen van de installatie.
De ouderdom van het gebouw wordt gecontroleerd aan de hand van de aansluitingsdatum op het elektriciteitsdistributienet of op basis van de meest recente gegevens van de Federale Overheidsdienst Financiën. Bij betwisting geldt de oudste
van de twee data.
```

### flemish-energy-decree-2010 p-1a0a3b769c70f93de90eae32 (context by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
§ 2. Elke elektriciteitsdistributienetbeheerder verleent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen in het Vlaamse Gewest die op datum van de premie-activatie als vermeld in het tweede lid, minstens 5 jaar oud zijn, een premie als een uitgevoerde energiestudie of energieaudit aantoont dat een investering in het gebouw een belangrijke energiebesparing oplevert in vergelijking met de bestaande situatie en als die investering ook daadwerkelijk is uitgevoerd.
De premie, vermeld in het eerste lid, wordt geactiveerd zodra de investeerder de aanvraag indient en voordat de investering, vermeld in het eerste lid, is uitgevoerd. Om in aanmerking te komen voor de premie, moet de investeerder bij de activatie van de premie een uitgevoerde energiestudie of energieaudit voorleggen. De elektriciteitsdistributienetbeheerder kan een administratieve controle uitvoeren op de energiestudies of de energieaudits die bij een premie-activatie zijn gevoegd. Het VEKA voert na de premie-activatie inhoudelijke en technische controles uit op de premievoorwaarden en op de energiestudies of de energieaudits die bij de premie-activatie zijn gevoegd. Het VEKA beslist, na ontvangst van het ontvankelijke aanvraagdossier, of de investeerder in aanmerking kan komen voor de premie en brengt de aanvrager hiervan op de hoogte.
De aanvraag tot uitbetaling van de premie wordt ingediend nadat de investering is uitgevoerd. Bij de aanvraag tot uitbetaling van de premie worden facturen als bewijs van uitvoering van de investering door de aanvrager ingediend. Enkel investeringen die volledig worden uitgevoerd na de datum van de goedkeuring van de premie-activatie door het VEKA komen in aanmerking voor een definitieve toekenning van de premie. Investeringen in warmte-krachtkoppeling komen niet in aanmerking.
De premie, vermeld in het eerste lid, wordt berekend als een percentage van de meerkosten van de investering ten opzichte van de standaardinvestering. Bij een vervangingsinvestering wordt het louter vervangen van de bestaande situatie gezien als de standaardinvestering, en bedragen de meerkosten de extra kosten die gemaakt worden om meer energiebesparing te realiseren of energie-efficiëntie te verhogen ten opzichte van een standaard vervanging. Bij een nieuwe installatie wordt de volledige investering beschouwd als meerkosten. De premie, vermeld in het eerste lid, is afhankelijk van de berekende interne rentevoet van de maatregel in de energiestudie of energieaudit. Het steunpercentage bedraagt (13 - IRR) * 20 % van de meerkost van de investering, waar 0% steun wordt gegeven bij een investering met een IRR van 13% of hoger en maximaal 60% steun wordt gegeven bij een IRR van 10% of lager. De premie, vermeld in het eerste lid, bedraagt maximaal 100.000 euro per investering met een maximaal cumulatief plafond van 100.000 euro voor drie opeenvolgende belastingjaren per eindafnemer. Als na controle blijkt dat de IRR of de meerkosten verkeerd zijn berekend in de energiestudie of in de energieaudit, wordt de steun berekend op basis van de gecorrigeerde IRR of de meerkosten. Als na controle blijkt dat de interne rentevoet groter is dan of gelijk is aan 13%, wordt de premie tot 0 euro teruggebracht. De tijd tussen de goedkeuring van de premie-activatie door het VEKA en de aanvraag tot uitbetaling van de premie mag maximaal twee jaar bedragen. Bij een langere tijd tussen de goedkeuring van de premie-activatie door het VEKAen de aanvraag tot uitbetaling van de premie wordt de premie tot nul euro teruggebracht.
Het VEKA kan nadere regels vastleggen over de manier waarop de interne rentevoet en de finale energiebesparing in de energiestudie of energieaudit moeten worden berekend.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties of de uitvoerders respectievelijk plaatsers van die werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de investeringssteun.
De premie kan niet worden toegekend voor de maatregelen, vermeld in artikel 6.4.1/5, artikel 6.4.1/5/1 en artikel 6.4.1/5/2, § 1, en kan niet worden gecumuleerd met andere premies of groenestroomcertificaten of warmtekrachtcertificaten van de Vlaamse overheid voor dezelfde investering. Cumulatie met waarborgen die verleend zijn door de Vlaamse overheid, of ecologiesteun voor dezelfde investering is wel toegelaten.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-0360603777c6b42f29da643f (context by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
Art. 16. In artikel 5.7.1, eerste lid, 1°, o) van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 4 februari 2022, worden de woorden "professioneel invorderingsbureau" vervangen door de zinsnede "onderneming die voor rekening van de leverancier onbetaalde schulden minnelijk zal invorderen of die tegen betaling overgenomen schuldvorderingen minnelijk zal invorderen, in het kader van de toepassing van artikel XIX.20, § 1 van het Wetboek van economisch recht".
```

### flemish-energy-climate-amending-decree-2026-05-29 p-7369de9097f82bead196f68d (cited by lk-6151b72a-c291-41ba-99b0-febad2804ce7, lk-b1d68f6f-0163-4c33-99bd-2c04c56f3a37)

```text
Art. 17. In artikel 6.4.1/5/2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 4 februari 2022 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 12 december 2025 worden de volgende wijzigingen aangebracht:
1° paragraaf 1 wordt opgeheven;
2° paragraaf 2 wordt opgeheven;
3° paragraaf 4 wordt opgeheven;
4° in paragraaf 5, eerste lid wordt de zin "De premie vermeld in paragraaf 1, wordt altijd begrensd tot maximum 40% van de in aanmerking komende investeringskosten, exclusief btw." opgeheven;
5° in paragraaf 5, eerste lid wordt de zinsnede "2," opgeheven;
6° in paragraaf 5, eerste lid wordt de zinsnede "en 4," opgeheven;
7° in paragraaf 5, worden het tweede lid tot en met het derde lid opgeheven;
8° in paragraaf 6 wordt de zinsnede "1, 2," opgeheven;
9° in paragraaf 6 wordt de zinsnede "en 4" opgeheven.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-cb907779d5159db7e3920032 (cited by lk-6151b72a-c291-41ba-99b0-febad2804ce7, lk-b1d68f6f-0163-4c33-99bd-2c04c56f3a37)

```text
Art. 18. In artikel 6.4.1/6, § 5, eerste lid van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 4 februari 2022, wordt de zinsnede "6.4.1/5/2, § 1," vervangen door de zinsnede "6.4.1/5/1,".
```

### flemish-energy-climate-amending-decree-2026-05-29 p-46045bb50572ae134e67d5df (context by lk-6151b72a-c291-41ba-99b0-febad2804ce7, lk-b1d68f6f-0163-4c33-99bd-2c04c56f3a37)

```text
Artikel 35 en 53 zijn uitsluitend van toepassing op alle EPB-dossiers waarvoor op de datum van inwerkingtreding van artikel 53 de definitieve EPB-aangifte nog niet werd ingediend.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-af3bdf0dcf39ffa497ece9d5 (cited by lk-6151b72a-c291-41ba-99b0-febad2804ce7, lk-b1d68f6f-0163-4c33-99bd-2c04c56f3a37)

```text
Art. 69. Artikel 48 treedt in werking op de dag van de bekendmaking ervan in het Belgisch Staatsblad.
Artikelen 31 en 42 treden in werking op 1 juli 2026.
Artikelen 43 tot en met 47 treden in werking op 1 september 2026.
Artikelen 17, 18 en 26 treden in werking op 1 januari 2027.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-737d3511083b71c08399e922 (context by lk-6151b72a-c291-41ba-99b0-febad2804ce7, lk-b1d68f6f-0163-4c33-99bd-2c04c56f3a37)

```text
Art. 70. De Vlaamse minister, bevoegd voor de energie, en de Vlaamse minister, bevoegd voor het klimaat, zijn, ieder wat de eigen bevoegdheid betreft, belast met de uitvoering van dit besluit.
Brussel, 29 mei 2026.
De minister-president van de Vlaamse Regering,
M. DIEPENDAELE
De Vlaamse minister van Wonen, Energie en Klimaat, Toerisme en Jeugd,
H. BONTE
```

### flemish-energy-climate-amending-decree-2026-05-29 p-d4008760a7613849a8f92e98 (context by lk-6151b72a-c291-41ba-99b0-febad2804ce7, lk-b1d68f6f-0163-4c33-99bd-2c04c56f3a37)

```text
Art. 65. Artikel 36 van het decreet van 27 februari 2026 houdende diverse bepalingen inzake energie en klimaat treedt in werking op 1 september 2026.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-1ba85ef08a11d2f6708239f4 (cited by lk-6151b72a-c291-41ba-99b0-febad2804ce7, lk-b1d68f6f-0163-4c33-99bd-2c04c56f3a37)

```text
Art. 66. Artikel 6.4.1/5/2 en artikel 6.4.1/6 van het Energiebesluit van 19 november 2010, zoals van kracht op 31 december 2026, blijven van toepassing op de aanvragen op grond van artikel 6.4.1/5/2, § 1, § 2 en § 4 die zijn aangevraagd vóór 1 januari 2027.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-b4c1b17f3920475d6ff06b0f (context by lk-6151b72a-c291-41ba-99b0-febad2804ce7, lk-b1d68f6f-0163-4c33-99bd-2c04c56f3a37)

```text
Art. 67. Artikel 7.4.4, § 1, eerste lid, laatste zin van het Energiebesluit van 19 november 2010, zoals van kracht vóór de datum van de inwerkingtreding van artikel 25, 2° van dit besluit, blijft van toepassing op projecten waarvoor de steunaanvragen voor de datum van de inwerkingtreding van artikel 25, 2° van dit besluit zijn ingediend.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-edceb24f1bbd94dae9296874 (cited by lk-6151b72a-c291-41ba-99b0-febad2804ce7, lk-b1d68f6f-0163-4c33-99bd-2c04c56f3a37)

```text
De investeringssteun is afhankelijk van de berekende terugverdientermijn in de energiestudie of energieaudit die door de beheerder van het plaatselijk vervoernet van elektriciteit is goedgekeurd. Bij nieuwe installaties of uitbreidingen worden enkel de meerkosten en de meerbesparing ten opzichte van de standaardinvestering in rekening gebracht, met een totaal jaarlijks maximum van 200.000 euro per eindafnemer en per site. De afnemer die eigenaar, vruchtgebruiker, huurder of verhuurder is van andere gebouwen dan woningen, wooneenheden of woongebouwen die zijn aangesloten op het plaatselijk vervoernet van elektriciteit, moet de energiestudie of energieaudit, alvorens de investering uit te voeren, ter goedkeuring voorleggen aan de beheerder van het plaatselijk vervoernet van elektriciteit. Als na controle blijkt dat de bespaarde hoeveelheid primaire energie of de terugverdientermijn verkeerd is berekend in de energiestudie of energieaudit, wordt de steun toegekend op basis van de gecorrigeerde hoeveelheid primaire energiebesparing en de gecorrigeerde terugverdientermijn. Als na controle blijkt dat de terugverdientermijn kleiner is dan of gelijk aan twee jaar, wordt de premie niet toegekend. De minister kan de hoogte van de investeringssteun nader bepalen afhankelijk van de goedgekeurde terugverdientermijn.
De investeringssteun kan niet worden gecumuleerd met andere premies of groenestroomcertificaten of warmtekrachtcertificaten van de Vlaamse overheid voor dezelfde investering. Cumulatie met waarborgen die verleend zijn door de Vlaamse overheid, of ecologiesteun voor dezelfde investering is wel toegelaten.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties, vermeld in het eerste lid, of de uitvoerders respectievelijk aannemers van die werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de investeringssteun.
§ 5. De premie vermeld in paragraaf 1, wordt altijd begrensd tot maximum 40% van de in aanmerking komende investeringskosten, exclusief btw. Elke individuele premie, vermeld in paragraaf 2, 3 en 4, kan nooit hoger zijn dan het factuurbedrag exclusief btw.
De premies, vermeld in paragraaf 1, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de datum van de indiening van de aanvraag.
De premies, vermeld in paragraaf 2 en 4, worden pas uitbetaald als de facturen voor de uitgevoerde investeringen die zijn aangegeven in de energiestudie of energieaudit, worden voorgelegd. Die facturen moeten gedateerd zijn na de datum van de uitvoering van de energieaudit of de energiestudie en mogen daarenboven maximaal één jaar oud zijn op de datum van de indiening van de factuur.
§ 6. In afwijking van paragraaf 1, 2, 3 en 4 wordt de premie niet verleend aan een afnemer die behoort tot een doelgroep waarvoor de Vlaamse Regering een energiebeleidsovereenkomst definitief heeft goedgekeurd, die de afnemer niet heeft ondertekend of niet naleeft.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-4acd3ff82dcc79a686f5f91f (cited by lk-6151b72a-c291-41ba-99b0-febad2804ce7, lk-b1d68f6f-0163-4c33-99bd-2c04c56f3a37)

```text
Art. 23. Artikel 6.4.1/6 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 september 2011 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 9 juli 2021, wordt vervangen door wat volgt:
"Art. 6.4.1/6. § 1. De premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1, kunnen alleen worden aangevraagd via het unieke loket, vermeld in artikel 1 van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021.
§ 2. De gebouwen, vermeld artikel 6.4.1/1 en 6.4.1/5, moeten minstens 15 jaar oud zijn op de aanvraagdatum om in aanmerking te komen voor de premies, vermeld in artikel 6.4.1/1 en 6.4.1/5. De ouderdom van het gebouw wordt gecontroleerd aan de hand van de aansluitingsdatum op het elektriciteitsdistributienet of op basis van de meest recente gegevens van de Federale Overheidsdienst Financiën. Bij betwisting geldt de oudste van die twee data.
Een herbouw, vermeld in artikel 1.1.1, 47/2°, komt niet in aanmerking voor de premies, vermeld in artikel 6.4.1/1, artikel 6.4.1/1/4 en artikel 6.4.1/5.
De premies, vermeld in artikel 6.4.1/1/1, 6.4.1/1/2 en 6.4.1/5/1, worden alleen verleend aan de gebouwen, vermeld in deze afdeling, die voldoen aan een van de volgende voorwaarden:
1° ze zijn aangesloten op het elektriciteitsdistributienet vóór 1 januari 2014;
2° de omgevingsvergunning voor stedenbouwkundige handelingen is meer dan vijf jaar voor de datum van de eindfactuur verleend en het gebouw voldoet, als dat van toepassing is, aan de EPB-eisen die erop van toepassing zijn en de EPB-aangifte is ingediend binnen de termijn, vermeld in artikel 11.1.8, § 1, tweede lid, van het Energiedecreet van 8 mei 2009.
§ 3. De premies, vermeld in artikel 6.4.1/1, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd.
De premies, vermeld in artikel 6.4.1/5, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd.
Gedurende een periode van vijf jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1 en 6.4.1/5, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw.
Gedurende een periode van tien jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1/1 en 6.4.1/5/1, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw.
§ 4. De elektriciteitsdistributienetbeheerders kennen aan investeerders in andere gebouwen dan premiewoningen, woongebouwen of collectieve woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan hun net, de premies, vermeld in artikel 6.4.1/5, 6.4.1/5/1 en 6.4.1/5/2, § 1, § 2 en § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De elektriciteitsdistributienetbeheerders kennen aan investeerders in gebouwen in het Vlaamse Gewest die aangesloten zijn op privédistributienetten, vermeld in artikel 4.7.1, § 2, eerste lid, 1°, van het Energiedecreet van 8 mei 2009, of aan investeerders in gebouwen in eilandwerking, de premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, toe. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De beheerder van het plaatselijk vervoernet van elektriciteit kent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan zijn net, de premies, vermeld in artikel 6.4.1/5/2, § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
§ 5. De premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, § 1, kunnen pas worden aangevraagd nadat de eindfactuur voor de uitgevoerde werkzaamheden is opgemaakt.
De premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum.
Het ventilatiesysteem, vermeld in artikel 6.4.1/1/3, eerste lid, kan alleen worden aangemeld voor facturen die gedateerd zijn in de periode van 24 maanden die voorafgaan aan de datum van de aanmelding.
Elke individuele premie en de som van de uitbetaalde premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/1/2, 6.4.1/1/3, 6.4.1/1/4, 6.4.1/1/5, 6.4.1/5, 6.4.1/5/1, 6.4.1/5/2 en 6.4.1/9, kan nooit hoger zijn dan het totale factuurbedrag, exclusief btw, dat betrekking heeft op de in aanmerking komende investeringskosten.
Het in aanmerking komend investeringsbedrag bedraagt minstens 1000 euro, exclusief btw, per categorie van energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1.
§ 6. In afwijking van artikel 6.4.1/1 en 6.4.1/1/1 worden de premies niet verleend aan woonmaatschappijen voor woningen, wooneenheden en woongebouwen die het voorwerp uitmaken van hun opdrachten vermeld in artikel 4.40 van de Vlaamse Codex Wonen van 2021.".
```

### flemish-energy-decree-2010 p-c1bd7ff91e1e6804818b7f0f (cited by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
§4. De elektriciteitsdistributienetbeheerders kennen aan investeerders in andere gebouwen dan premiewoningen, woongebouwen of collectieve woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan hun net, de premies, vermeld in artikel 6.4.1/5, 6.4.1/5/1 en 6.4.1/5/2, § 1, § 2 en § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De elektriciteitsdistributienetbeheerders kennen aan investeerders in gebouwen in het Vlaamse Gewest die aangesloten zijn op privédistributienetten, vermeld in artikel 4.7.1, § 2, eerste lid, 1°, van het Energiedecreet van 8 mei 2009, de premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, toe. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De beheerder van het plaatselijk vervoernet van elektriciteit kent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan zijn net, de premies, vermeld in artikel 6.4.1/5/2, § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
```

### flemish-energy-decree-2010 p-2a1acc49ff737f3dd350cc60 (cited by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
§5. De premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, § 1, kunnen pas worden aangevraagd nadat de eindfactuur voor de uitgevoerde werkzaamheden is opgemaakt.
De premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum.
Het ventilatiesysteem, vermeld in artikel 6.4.1/1/3, eerste lid, kan alleen worden aangemeld voor facturen die gedateerd zijn in de periode van 24 maanden die voorafgaan aan de datum van de aanmelding.
Elke individuele premie en de som van de uitbetaalde premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/1/2, 6.4.1/1/3, 6.4.1/1/4, 6.4.1/1/5, 6.4.1/5, 6.4.1/5/1, 6.4.1/5/2 en 6.4.1/9, kan nooit hoger zijn dan het totale factuurbedrag, exclusief btw, dat betrekking heeft op de in aanmerking komende investeringskosten.
Het in aanmerking komend investeringsbedrag bedraagt minstens 1000 euro, exclusief btw, per categorie van energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1.
§5/1. In afwijking van paragraaf 5 kan de premie vermeld in artikel 6.4.1/1/6 worden aangevraagd op basis van een factuur voor het aangekochte en zelf geplaatste materiaal. Deze factuur vermeldt minstens de volgende gegevens:
1° naam en adres van de investeerder;
2° de soort, het merk en het type van het isolatiemateriaal;
3° de kostprijs van het materiaal;
4° het aantal vierkante meter isolatiemateriaal;
5° de dikte van het isolatiemateriaal;
6° de Rd-waarde van het isolatiemateriaal.
De som van de premie, vermeld in artikel 6.4.1/1/6, tweede lid, en de verhoging, vermeld in artikel 6.4.1/1/6, derde lid, inclusief de premie, vermeld in artikel 6.4.1/1/3, is begrensd tot 100% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De premies, vermeld in artikel 6.4.1/1/6, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode 1 juli 2022 tot en met 30 juni 2024. De premie kan worden aangevraagd tot 24 maanden volgende op de factuurdatum.
```

### flemish-energy-decree-2010 p-e330c2f301946885529868c7 (context by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
§6. In afwijking van 6.4.1/1, 6.4.1/1/1, 6.4.1/1/4, 6.4.1/1/5, 6.4.1/1/6 en 6.4.1/6 worden de premies niet verleend aan woonmaatschappijen voor woningen, wooneenheden en woongebouwen die het voorwerp uitmaken van hun opdrachten vermeld in artikel 4.40 van de Vlaamse Codex Wonen van 2021.
```

### flemish-energy-decree-2010 p-8b96a4e8fc53106f21a3956f (cited by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
§7. Facturen, of gedeelten van facturen, die in aanmerking genomen zijn om een premie als vermeld in deze onderafdeling, of een tegemoetkoming als vermeld in boek 5, deel 5, titel 3, hoofdstuk 1, van het Besluit Vlaamse Codex Wonen van 2021, zoals van kracht vóór 1 juli 2025, te berekenen, en waarbij de aanvraag vóór 1 juli 2025 is ingediend, komen niet in aanmerking voor een gelijkaardige premie volgens deze onderafdeling.
```

### flemish-energy-decree-2010 p-628195a9b5698b859f4e8212 (context by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
In afwijking van artikel 6.4.1/1, eerste lid, 1° tot en met 6°, worden voor de categorieën van energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, eerste lid, 1° tot en met 6°, de tegemoetkomingen, vermeld in artikel 5.191 van het Besluit Vlaamse Codex Wonen van 2021, toegekend aan:
1° de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 3° en 4°, van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werkzaamheden uitgevoerd in een woongebouw, vermeld in artikel 6.4.1/1, eerste lid, 1° tot en met 5° ;
2° de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 3° en 4°, van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, eerste lid, 6°, uitgevoerd in de gemeenschappelijke delen van een woongebouw;
3° de verhuurders, vermeld in artikel 5.186, eerste lid, 8° van het Besluit Vlaamse Codex Wonen van 2021.
De verhogingen, vermeld in artikel 6.4.1/1, derde, vierde, vijfde en zesde lid, worden ook toegekend aan:
1° de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 3° en 4°, van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, eerste lid, 1° tot en met 5°, uitgevoerd in een woongebouw;
2° de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 3° en 4°, van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, eerste lid, 6°, uitgevoerd in de gemeenschappelijke delen van een woongebouw;
3° de verhuurders, vermeld in artikel 5.186, eerste lid, 8° van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werken, vermeld in artikel 6.4.1/1, 1° tot en met 5°, uitgevoerd in een woongebouw in gedwongen mede-eigendom waarvoor een vereniging van mede-eigenaars is opgericht;
4° de verhuurders, vermeld in artikel 5.186, eerste lid, 8° van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werken, vermeld in artikel 6.4.1/1, 6°, uitgevoerd in de gemeenschappelijke delen van een woongebouw in gedwongen mede-eigendom waarvoor een vereniging van mede-eigenaars is opgericht.
In afwijking van het tweede lid worden de verhogingen, vermeld in artikel 6.4.1/1, derde, vierde en zesde lid, alleen toegekend voor premieaanvragen die vóór 1 juli 2025 zijn ingediend
In dit artikel wordt verstaan onder gemeenschappelijke delen: de delen van een woongebouw die niet tot het privatieve gedeelte van een wooneenheid of niet-residentiële eenheid behoren.
```

### flemish-energy-decree-2010 p-e7e35217be8bdd125da67a49 (context by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
§3. De premies, vermeld in artikel 6.4.1/1, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd.
De premies, vermeld in artikel 6.4.1/5, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd.
Gedurende een periode van vijf jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1 en 6.4.1/5, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw.
Gedurende een periode van tien jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1/1 en 6.4.1/5/1, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-6478303d359629789875e008 (context by lk-b1d68f6f-0163-4c33-99bd-2c04c56f3a37)

```text
Art. 24. In titel VI, hoofdstuk IV, afdeling I, onderafdeling 1, van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 4 februari 2022, wordt een artikel 6.4.1/6/1 ingevoegd, dat luidt als volgt:
"Art. 6.4.1/6/1. In afwijking van artikel 6.4.1/1, eerste lid, 1° tot en met 6°, worden voor de categorieën van energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, eerste lid, 1° tot en met 6°, de tegemoetkomingen, vermeld in artikel 5.191 van het Besluit Vlaamse Codex Wonen van 2021, toegekend aan:
1° de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187 van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werkzaamheden uitgevoerd in een woongebouw, vermeld in artikel 6.4.1/1, eerste lid, 1° tot en met 5° ;
2° de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187 van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, eerste lid, 6°, uitgevoerd in de gemeenschappelijke delen van een woongebouw;
3° de verhuurders, vermeld in artikel 5.186, eerste lid, 8° van het Besluit Vlaamse Codex Wonen van 2021.
In afwijking van het eerste lid komen de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187 van het Besluit Vlaamse Codex Wonen van 2021, en de verhuurders, vermeld in artikel 5.186, eerste lid, 8°, van het Besluit Vlaamse Codex Wonen van 2021, wel in aanmerking voor de premie, vermeld in artikel 6.4.1/1, eerste lid, 6°, als niet voldaan is aan de ventilatievoorzieningen in woongebouwen, vermeld in bijlage IX van het Energiebesluit van 19 november 2010, voor zover de plaatsing van de nieuwe oppervlaktebeglazing niet vergunningsplichtig is of niet onderworpen aan de meldingsplicht, conform de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009.
De verhogingen, vermeld in artikel 6.4.1/1, derde, vierde, vijfde en zesde lid, worden ook toegekend aan:
1° de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187 van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, eerste lid, 1° tot en met 5°, uitgevoerd in een woongebouw;
2° de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187 van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, eerste lid, 6°, uitgevoerd in de gemeenschappelijke delen van een woongebouw;
3° de verhuurders, vermeld in artikel 5.186, eerste lid, 8° van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werken, vermeld in artikel 6.4.1/1, 1° tot en met 5°, uitgevoerd in een woongebouw in gedwongen mede-eigendom waarvoor een vereniging van mede-eigenaars is opgericht;
4° de verhuurders, vermeld in artikel 5.186, eerste lid, 8° van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werken, vermeld in artikel 6.4.1/1, 6°, uitgevoerd in de gemeenschappelijke delen van een woongebouw in gedwongen mede-eigendom waarvoor een vereniging van mede-eigenaars is opgericht.
In dit artikel wordt verstaan onder gemeenschappelijke delen: de delen van een woongebouw die niet tot het privatieve gedeelte van een wooneenheid of niet-residentiële eenheid behoren.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-5dee4fb58c51edc71683b352 (context by lk-b1d68f6f-0163-4c33-99bd-2c04c56f3a37)

```text
Art. 49. Artikel 48 van dit besluit wordt opgeheven.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-e8e046a2d64c8cee7989f67d (cited by lk-b1d68f6f-0163-4c33-99bd-2c04c56f3a37)

```text
Art. 50. De volgende regelgevende teksten treden in werking op 1 juli 2022:
1° het decreet van 19 november 2021 tot wijziging van het Energiedecreet van 8 mei 2009 en de Vlaamse Codex Wonen van 2021;
2° dit besluit, met uitzondering van de artikelen 11 en 21, die in werking treden op een datum die de minister, bevoegd voor de Energie, vaststelt en de artikelen 37, 38, 39, 40, 41 en 42 en 49 die in werking treden op een datum die de minister, bevoegd voor het woonbeleid, vaststelt.
(NOTA : Inwerkingtreding van artikel 37 ; 38 ; 39 ; 40 ; 41 ; 42 ; 49 vastgesteld op 01-07-2022 door MB 2022-06-28/02, art. 10)
```

### flemish-single-desk-premiums-decree-2022-02-04 p-fc021088388a47010cf84a45 (context by lk-b1d68f6f-0163-4c33-99bd-2c04c56f3a37)

```text
Art. 51. De Vlaamse minister, bevoegd voor de energie, en de Vlaamse minister, bevoegd voor het woonbeleid, zijn ieder wat hem of haar betreft, belast met de uitvoering van dit besluit.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-cefacaada930cd3bad7bd654 (context by lk-b1d68f6f-0163-4c33-99bd-2c04c56f3a37)

```text
Art. 19. In artikel 6.4.1/6/3 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 juni 2023 en gewijzigd bij de besluiten van de Vlaamse Regering van 4 maart 2025 en 12 december 2025 worden de volgende wijzigingen aangebracht:
1° het tweede lid wordt vervangen door wat volgt:
"Om in aanmerking te komen voor de tegemoetkomingen, vermeld in artikel 6.4.1/8, bedraagt het inkomen van de afnemer niet meer dan:
1° 29.220 euro voor een alleenstaande;
2° 43.820 euro voor een alleenstaande met één persoon ten laste, te verhogen met 4.320 euro per bijkomende persoon ten laste;
3° 43.820 euro voor andere personen, te verhogen met 4.320 euro per persoon ten laste.";
2° het derde lid wordt vervangen door wat volgt:
"De bedragen, vermeld in het tweede lid, worden gekoppeld aan het gezondheidsindexcijfer, vermeld in artikel 5.187, vijfde en zesde lid, van het Besluit Vlaamse Codex Wonen van 2021.";
3° het vierde lid wordt opgeheven.
```

### flemish-energy-decree-2010-codex-2027-01-07 p-a5c980329a70519675c352cb (context by lk-b1d68f6f-0163-4c33-99bd-2c04c56f3a37)

```text
§4. De elektriciteitsdistributienetbeheerders kennen aan investeerders in andere gebouwen dan premiewoningen, woongebouwen of collectieve woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan hun net, de premies, vermeld in artikel 6.4.1/5, 6.4.1/5/1 en 6.4.1/5/2, § 1, § 2 en § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De elektriciteitsdistributienetbeheerders kennen aan investeerders in gebouwen in het Vlaamse Gewest die aangesloten zijn op privédistributienetten, vermeld in artikel 4.7.1, § 2, eerste lid, 1°, van het Energiedecreet van 8 mei 2009, de premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, toe. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De beheerder van het plaatselijk vervoernet van elektriciteit kent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan zijn net, de premies, vermeld in artikel 6.4.1/5/2, § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
```

### flemish-energy-decree-2010-codex-2027-01-07 p-09d24244780d49baf595ce7c (cited by lk-b1d68f6f-0163-4c33-99bd-2c04c56f3a37)

```text
§5. De premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/1, kunnen pas worden aangevraagd nadat de eindfactuur voor de uitgevoerde werkzaamheden is opgemaakt.
De premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum.
Het ventilatiesysteem, vermeld in artikel 6.4.1/1/3, eerste lid, kan alleen worden aangemeld voor facturen die gedateerd zijn in de periode van 24 maanden die voorafgaan aan de datum van de aanmelding.
Elke individuele premie en de som van de uitbetaalde premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/1/2, 6.4.1/1/3, 6.4.1/1/4, 6.4.1/1/5, 6.4.1/5, 6.4.1/5/1, 6.4.1/5/2 en 6.4.1/9, kan nooit hoger zijn dan het totale factuurbedrag, exclusief btw, dat betrekking heeft op de in aanmerking komende investeringskosten.
Het in aanmerking komend investeringsbedrag bedraagt minstens 1000 euro, exclusief btw, per categorie van energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1.
§5/1. In afwijking van paragraaf 5 kan de premie vermeld in artikel 6.4.1/1/6 worden aangevraagd op basis van een factuur voor het aangekochte en zelf geplaatste materiaal. Deze factuur vermeldt minstens de volgende gegevens:
1° naam en adres van de investeerder;
2° de soort, het merk en het type van het isolatiemateriaal;
3° de kostprijs van het materiaal;
4° het aantal vierkante meter isolatiemateriaal;
5° de dikte van het isolatiemateriaal;
6° de Rd-waarde van het isolatiemateriaal.
De som van de premie, vermeld in artikel 6.4.1/1/6, tweede lid, en de verhoging, vermeld in artikel 6.4.1/1/6, derde lid, inclusief de premie, vermeld in artikel 6.4.1/1/3, is begrensd tot 100% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De premies, vermeld in artikel 6.4.1/1/6, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode 1 juli 2022 tot en met 30 juni 2024. De premie kan worden aangevraagd tot 24 maanden volgende op de factuurdatum.
```

### flemish-energy-decree-2010-codex-2027-01-07 p-8cf9410b2980835166b6f08a (context by lk-b1d68f6f-0163-4c33-99bd-2c04c56f3a37)

```text
§6. In afwijking van 6.4.1/1, 6.4.1/1/1, 6.4.1/1/4, 6.4.1/1/5, 6.4.1/1/6 en 6.4.1/6 worden de premies niet verleend aan woonmaatschappijen voor woningen, wooneenheden en woongebouwen die het voorwerp uitmaken van hun opdrachten vermeld in artikel 4.40 van de Vlaamse Codex Wonen van 2021.
```

### flemish-vlarebo-2007 p-38c41a327578e6313432f5fb (context by lk-7016b71a-2f4a-42a2-af92-000000000002)

```text
In dit besluit wordt verstaan onder :
1° Bodemdecreet : decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming;
2° minister : Vlaamse minister, bevoegd voor het Leefmilieu en het Waterbeleid;
3° juridische dienst: de subentiteit van het Departement Omgeving, belast met de taken van juridische dienstverlening;
4° decreet betreffende de omgevingsvergunning : het decreet van 25 april 2014 betreffende de omgevingsvergunning;
5° ...;
6° Vlarem II : besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne;
7° CMA : compendium voor de monsterneming en analyse in het kader van het Materialendecreet en het Bodemdecreet, vermeld in het VLAREL.
8° onderneming : iedere eenheid die een economische activiteit uitoefent, ongeacht haar rechtsvorm of de wijze waarop ze wordt gefinancierd;
9° Vlaams expertisecentrum m.e.r., afgekort VECM: het Vlaams expertisecentrum m.e.r., vermeld in artikel 4.1.1, 19°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;;
10° de afdeling, bevoegd voor omgevingsveiligheidsrapportage : subentiteit van het Departement Omgeving, belast met taken van omgevingsveiligheidsrapportage;
11° bronretributie: de bronretributie, vermeld in artikel 2, 5°, van het decreet van 22 december 2023.
```

### flemish-vlarebo-2007 p-e0a8606ebdbefee60f316030 (cited by lk-7016b71a-2f4a-42a2-af92-000000000002)

```text
Op straffe van niet-ontvankelijkheid van de aanvraag wordt een bodemattest aangevraagd via:
1° het Vastgoedinformatieplatform, vermeld in artikel 2, 20°, van het decreet van 22 december 2023 over het Vastgoedinformatieplatform;
2° een volledig ingevuld aanvraagformulier, in te dienen bij het Vlaams Datanutsbedrijf, vermeld in artikel 2, 23°, van het decreet van 22 december 2023 over het Vastgoedinformatieplatform.
In afwijking van het eerste lid wordt een bodemattest waarvoor de retributie 0 euro bedraagt conform artikel 4.160/1 van het Besluit Vlaamse Codex Wonen van 2021, bij de OVAM aangevraagd.
In afwijking van het eerste lid zijn professionele aanvragers, vermeld in artikel 2, 18°, van het decreet van 22 december 2023 over het Vastgoedinformatieplatform, verplicht een bodemattest aan te vragen via de wijze, vermeld in het eerste lid, 1°. Als ze het bodemattest niet op die wijze aanvragen, is de aanvraag niet ontvankelijk.
```

### flemish-vlarebo-2007 p-5344f5a063f5d258635c2b95 (context by lk-7016b71a-2f4a-42a2-af92-000000000002)

```text
§1. Het bedrag van de bronretributie voor de uitreiking van een bodemattest op aanvraag, vermeld in artikel 5, §2, derde lid, en artikel 101, §1, van het Bodemdecreet, wordt op de volgende wijze vastgesteld:
1° voor een grond die een of meer percelen omvat, bedraagt de bronretributie 67 euro per perceel;
2° voor een grond zonder perceelnummer die in het grondgebied ligt van één gemeente, bedraagt de bronretributie 67 euro per aaneengesloten deel;
3° voor een grond die een of meer delen van een perceel omvat, bedraagt de bronretributie 269 euro per deel van een perceel.
```

### flemish-housing-code-government-decree-2021 p-c9d98470f21f965ee2e9c65f (context by lk-7016b71a-2f4a-42a2-af92-000000000002)

```text
§ 6. De cumulatieve toelagen, vermeld in paragraaf 1, kunnen maar één keer per woonmaatschappij worden aangevraagd uiterlijk op 30 juni 2028.
```

### flemish-housing-code-government-decree-2021 p-7e4288985d8d7c36a068ba43 (cited by lk-7016b71a-2f4a-42a2-af92-000000000002)

```text
Ter uitvoering van artikel 163, § 1, van het Bodemdecreet van 27 oktober 2006 wordt het bedrag van de retributie die vereist is in het kader van de overdracht van onroerende goederen tussen sociale huisvestingsmaatschappijen enerzijds, en voor overdrachten tussen woonmaatschappijen onderling en tussen sociale huisvestingsmaatschappijen en woonmaatschappijen, en voor overdrachten ter uitvoering van artikel 4.38, § 4 of § 5, van de Vlaamse Codex Wonen van 2021 en ter uitvoering van artikel 209, §3, van het decreet van 9 juli 2021 houdende wijziging van diverse decreten met betrekking tot wonen anderzijds om bodemattesten aan een van de volgende instellingen of instanties uit te reiken, vastgesteld op 0 euro:
1° een sociale huisvestingsmaatschappij die of een sociaal verhuurkantoor dat op 19 september 2021 erkend is conform de erkenningsvoorwaarden die op die datum van toepassing zijn;
2° een woonmaatschappij;
3° de VMSW;
4° een gemeente;
5° een intergemeentelijk samenwerkingsverband;
6° een OCMW;
7° een welzijnsvereniging
8° het Vlaams Woningfonds.
Het nultarief, vermeld in het eerste lid, geldt voor aanvragen van een bodemattest die vóór 1 januari 2028 bij de OVAM worden ingediend.
Enkel overdrachten die tegen een vergoeding in aandelen of om niet gebeuren, de overdrachten van de VMSW, de lokale besturen en het VWF aan de sociale huisvestingsmaatschappijen en woonmaatschappijen, en de eerste honderd overdrachten van andere overdragers dan de VMSW, de lokale besturen of het VWF aan een sociale huisvestingsmaatschappij of woonmaatschappij naar dezelfde overnemer tegen een andere vergoeding dan in aandelen of om niet, komen in aanmerking voor het nultarief, vermeld in het eerste lid..
```

### flemish-housing-code-government-decree-2021 p-3173ec6da11f706d125e2de6 (context by lk-7016b71a-2f4a-42a2-af92-000000000002)

```text
De verplichtingen, vermeld in artikel 33/14, §1 tot en met §3, van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaal kringlopen en afvalstoffen, gelden niet voor de overdrachten die plaatsvinden tussen sociale huisvestingsmaatschappijen enerzijds en voor overdrachten tussen woonmaatschappijen onderling en tussen sociale huisvestingsmaatschappijen en woonmaatschappijen, en voor overdrachten ter uitvoering van artikel 4.38, §4 en §5, van de Vlaamse Codex Wonen van 2021, en ter uitvoering van artikel 205, §7, vierde lid, en ter uitvoering van artikel 209, §3, van het decreet van 9 juli 2021 houdende wijziging van diverse decreten met betrekking tot wonen anderzijds.
Het eerste lid geldt enkel voor overdrachten die tegen een vergoeding in aandelen of om niet gebeuren, voor de overdrachten van de VMSW, de lokale besturen en het VWF aan de sociale huisvestingsmaatschappijen en woonmaatschappijen, en voor de eerste honderd overdrachten van andere overdragers dan van de VMSW, de lokale besturen of het VWF aan een woonmaatschappij of sociale huisvestingsmaatschappij naar dezelfde overnemer tegen een andere vergoeding dan in aandelen of om niet.
In het kader van de overdrachten, vermeld in het eerste lid, beschikt de overnemer van een toegankelijke constructie met risicobouwjaar als vermeld in artikel 3, §2, 9°, van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaal kringlopen en afvalstoffen, over een geldig asbestinventarisattest als vermeld in artikel 33/11 van het voormelde decreet, binnen twee jaar na de definitieve overdracht.
```

### flemish-vlarebo-2007 p-2249a762209b3a705ad642a6 (context by lk-982a98e0-9e67-41e7-97ea-13d5cb518db0)

```text
Artikel 45, eerste lid, is alleen van toepassing op bodemsaneringsdeskundigen die krachtens dit besluit werden erkend.
Bodemsaneringsdeskundigen die krachtens het besluit van de Vlaamse Regering van 5 maart 1996 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering werden erkend, moeten binnen het jaar na de inwerkingtreding van dit besluit voldoen aan de volgende erkenningsvoorwaarden :
1° voor een bodemsaneringsdeskundige van type 1 :
a) natuurlijk persoon : de voorwaarden, vermeld in artikel 30, § 1, 1° tot en met 3°, en 5°;
b) rechtspersoon : de voorwaarden, vermeld in artikel 30, § 2, 3° tot en met 5° en 7°;
2° voor een bodemsaneringsdeskundige van type 2 : de voorwaarden, vermeld in artikel 31, § 1, 3°, 5° tot en met 9°.
```

### flemish-vlarebo-2007 p-c49f36e814072935a3a1a723 (cited by lk-982a98e0-9e67-41e7-97ea-13d5cb518db0)

```text
De formaliteit, vermeld in artikel 19, § 3, van het Bodemdecreet, hoeft niet te worden vervuld voor de gronden die krachtens artikel 30, § 2, van het decreet van 22 februari 1995 betreffende de bodemsanering door de Vlaamse Regering of bij delegatie door de minister werden aangewezen als gronden met historische bodemverontreiniging waar bodemsanering moet plaatsvinden en waarop bij de inwerkingtreding van het Bodemdecreet bodemsanering of nazorg in uitvoering was voor die historische bodemverontreiniging.
```

### flemish-vlarebo-2007 p-813f313a26c8c4eaf6bb7ba3 (context by lk-982a98e0-9e67-41e7-97ea-13d5cb518db0)

```text
Voor de bodemverontreiniging die in het kader van het decreet van 22 februari 1995 betreffende de bodemsanering door de OVAM werd gekwalificeerd als een niet te onderscheiden gemengde bodemverontreiniging, blijven uitsluitend de bepalingen voor nieuwe bodemverontreiniging gelden tot wanneer de OVAM, op initiatief van de saneringsplichtige op basis van een gemotiveerd voorstel van een bodemsaneringsdeskundige in een verslag van bodemonderzoek, een uitspraak heeft gedaan over een verdeling als vermeld in artikel 27, § 1, van het Bodemdecreet.
```

### flemish-soil-decree-2006 p-4b6e341ccf1ce13227159a0d (context by lk-982a98e0-9e67-41e7-97ea-13d5cb518db0)

```text
§ 2. Op gronden met historische bodemverontreiniging wordt overgegaan tot bodemsanering als het beschrijvend bodemonderzoek de aanwezigheid van een ernstige bodemverontreiniging aantoont.
```

### flemish-soil-decree-2006 p-1c4ae7e49f97483b568cafa2 (cited by lk-982a98e0-9e67-41e7-97ea-13d5cb518db0)

```text
§ 3. ...
```

### flemish-soil-decree-2006 p-805781e70a875e078c999b03 (context by lk-982a98e0-9e67-41e7-97ea-13d5cb518db0)

```text
...
```

### flemish-vlarebo-2007 p-275a7ab8bc2dc879000dafe7 (context by lk-982a98e0-9e67-41e7-97ea-13d5cb518db0)

```text
Met behoud van de toepassing van artikelen 61 en 62 zijn de exploitanten die hun periodieke onderzoeksplicht als bepaald in artikel 2 en 4 van het besluit van de Vlaamse Regering van 5 maart 1996 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering nog niet zijn nagekomen voor de inwerkingtreding van dit besluit, ertoe gehouden om die verplichting alsnog uit te voeren binnen een termijn van twee jaar na de inwerkingtreding van dit besluit.
```

### flemish-vlarebo-2007 p-b2fec9a6ae9ef50980dfefdd (cited by lk-982a98e0-9e67-41e7-97ea-13d5cb518db0)

```text
Het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming, met uitzondering van artikel 176, § 2, en dit besluit treden in werking op 1 juni 2008.
```

### flemish-vlarebo-2007 p-274654b9aaab19d3017fdebb (context by lk-982a98e0-9e67-41e7-97ea-13d5cb518db0)

```text
De Minister, bevoegd voor het Leefmilieu en het Waterbeleid, is belast met de uitvoering van dit besluit.
```

### gazette-2025-04-29-codt-r-iv-1-1 p-9501626ff2901a452f2433e6 (context by lk-d39c8926-fd37-4115-8dd6-85eb80850fa5)

```text
Vu l’avis 77.420/4 du Conseil d’État, donné le 19 février 2025, en application de l’article 84, § 1er, alinéa 1er, 2°, des
lois sur le Conseil d’État, coordonnées le 12 janvier 1973 ;
Considérant le règlement (UE) 2022/2577 du Conseil du 22 décembre 2022 établissant un cadre en vue d’accélérer
le déploiement des énergies renouvelables ;
Considérant la directive (UE) 2023/2413 du Parlement européen et du Conseil du 18 octobre 2033 modifiant la
directive (UE) 2018/2001, le règlement (UE) 2018/1999 et la directive 98/70/CE en ce qui concerne la promotion de
l’énergie produite à partir de sources renouvelables, et abrogeant la directive (UE) 2015/652 du Conseil ;
Considérant le décret du 29 avril 2024 relatif à l’accélération du déploiement des énergies renouvelables ;
Considérant l’arrêté du Gouvernement wallon du 15 février 2024 remplaçant la partie règlementaire du Code
wallon du Patrimoine et portant des dispositions diverses ;
Considérant l’arrêté du Gouvernement wallon du 23 juillet 2024 reportant l’entrée en vigueur des articles 43 et 45,
2°, ainsi que de certaines annexes de l’arrêté du Gouvernement wallon du 25 avril 2024 modifiant le Code du
développement territorial, partie règlementaire et abrogeant diverses dispositions en la matière ;
Considérant l’avis du Groupe transversal Inondation, donné le 28 novembre 2024 ;
Sur la proposition du Ministre du Territoire ;
Après délibération,
Arrête :
```

### gazette-2025-04-29-codt-r-iv-1-1 p-d20cb55f6942716c07fc29e0 (cited by lk-d39c8926-fd37-4115-8dd6-85eb80850fa5)

```text
Article 1er. L’article R.IV.1-1 du Code du Développement territorial - Partie règlementaire, modifié en dernier lieu
par l’arrêté du Gouvernement wallon du 25 avril 2024, est remplacé par ce qui suit :
« Art. R.IV.1-1. Actes, travaux et installations exonérés du permis d’urbanisme, d’impact limité ou qui ne requièrent
pas le concours obligatoire d’un architecte.
La nomenclature qui suit détermine les actes, travaux et installations qui :
1° sont exonérés du permis d’urbanisme ;
2° sont d’impact limité au sens des articles D.IV.16 et D.IV.48 ;
3° ne requièrent pas l’intervention obligatoire d’un architecte.
Ne sont pas exonérés du permis d’urbanisme les actes et travaux qui visent la :
1° modification de l’enveloppe d’un bâtiment, d’une construction ou d’une installation, son agrandissement, sa
destruction ou sa démolition ainsi que la construction ou la reconstruction d’une véranda ou d’un volume annexe et
qui se situent dans une zone de protection au sens de l’article D.3, 45°, du Code wallon du Patrimoine ;
2° modification de l’enveloppe d’un bâtiment, d’une construction ou d’une installation, son agrandissement, sa
destruction ou sa démolition ainsi que la construction ou la reconstruction d’une véranda ou d’un volume annexe d’un
bien repris pastillé à l’inventaire régional du patrimoine ;
3° modification, la destruction, la démolition ou le déplacement d’un bien immobilier qui relève du petit
patrimoine populaire et qui bénéficie ou qui a bénéficié de l’intervention financière de la Région.
Conformément à la partie décrétale du Code, les actes et travaux d’impact limité ne préjudicient pas :
1° de l’avis préalable conforme du fonctionnaire délégué visé à l’article D.IV.17 ;
2° de l’avis préalable obligatoire du fonctionnaire délégué visé
```

### gazette-2025-04-29-codt-r-iv-1-1 p-f96512b5e0e375bbdfa7fc53 (context by lk-d39c8926-fd37-4115-8dd6-85eb80850fa5)

```text
a) à l’article D.IV.16, alinéa 1er, 2°, si la demande implique un écart ;
b) à l’article D.IV.16, alinéa 1er, 3° si la demande implique un ou plusieurs écarts par rapport à la carte d’affectation
des sols ou au guide régional d’urbanisme ;
MONITEUR BELGE — 29.04.2025 — BELGISCH STAATSBLAD 45481
3° de l’avis préalable facultatif du fonctionnaire délégué s’il est sollicité par le collège communal.
Les actes et travaux dispensés de permis ne préjudicient pas à l’application du décret du 28 novembre 2013 relatif
à la performance énergétique des bâtiments et de ses arrêtés d’exécution conformément aux dispositions de ce décret ;
Au sens de la présente nomenclature, on entend par :
1° armoire technique : l’armoire installée à proximité d’une antenne de télécommunication ou d’un site d’antennes
et à l’intérieur de laquelle sont placés des éléments techniques nécessaires au bon fonctionnement d’une antenne ou
d’un site d’antennes de télécommunications tels que la distribution électrique, les batteries de secours, les éléments de
transmission et les systèmes de refroidissement, y compris son support ; les armoires pour le transport, la distribution
et les raccordements privés d’électricité et de gaz, à l’intérieur desquelles sont placés les éléments techniques
nécessaires au bon fonctionnement de ces installations tels que des armoires de détente ou de raccordement en gaz, des
armoires de raccordement ou de sectionnement basse et moyenne tension en électricité, des armoires de
télécommunication, des bornes de rechargement en électricité et en gaz ;
2° emprise au sol : la surface qui correspond à la projection verticale au sol, calculée à partir de l’extérieur des murs,
de l’installation ou de la construction, exception faite des saillies traditionnelles ou des éléments architecturaux tels des
oriels, des balcons en porte-à-faux non couverts, des débordements de toiture ;
3° enveloppe : l’ensemble des parois du volume protégé qui est constitué de tous les espaces d’un bâtiment qui est
```

### gazette-2025-04-29-codt-r-iv-1-1 p-7941befad215c45d62493969 (context by lk-d39c8926-fd37-4115-8dd6-85eb80850fa5)

```text
Art. 6. A l’article 152 du même arrêté du 25 avril 2024, tel que modifié par l’arrêté du Gouvernement wallon du
23 juillet 2024, les modifications suivantes sont apportées :
1° à l’alinéa 2, les mots « 43, 1° à 26°, a), 45, 2° « sont abrogés ;
2° à l’alinéa 2, la phrase « Le dernier alinéa de l’article 43 insérant une rubrique « Z/1 « , « Commerces « entre en
vigueur le 1er août 2024 » est abrogée.
```

### gazette-2025-04-29-codt-r-iv-1-1 p-ed16b4f394ed0b58a38753cd (cited by lk-d39c8926-fd37-4115-8dd6-85eb80850fa5)

```text
Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025.
Par dérogation à l’alinéa 1er, les rubriques U1, V1 et V2 reprises à l’article 1er entre en vigueur le 1er juillet 2025.
```

### gazette-2025-04-29-codt-r-iv-1-1 p-98ea961f61093908f58bda7f (context by lk-d39c8926-fd37-4115-8dd6-85eb80850fa5)

```text
Art. 8. Le Ministre qui a l’aménagement du territoire dans ses attributions est chargé de l’exécution du présent
arrêté.
Namur, le 10 avril 2025.
Pour le Gouvernement :
Le Ministre-Président et Ministre du Budget, des Finances, de la Recherche et du Bien-être animal,
A. DOLIMONT
Le Ministre du Territoire, des Infrastructures, de la Mobilité et des Pouvoirs locaux,
F. DESQUESNES
VERTALING
WAALSE OVERHEIDSDIENST
[C − 2025/003388]
10 APRIL 2025. — Besluit van de Waalse Regering ter vervanging van artikel R.IV.1-1 van hetWaalse Wetboek
van Ruimtelijke Ontwikkeling - Reglementair deel
De Waalse Regering,
Gelet op het Wetboek van Ruimtelijke Ontwikkeling, artikel D.IV.1, laatst gewijzigd bij het decreet van
13 december 2023;
Gelet op het Waalse Wetboek van Ruimtelijke Ontwikkeling (Reglementair deel);
Gelet op het rapport van 20 september 2024, opgemaakt overeenkomstig artikel 3, 2°, van het decreet van
11 april 2014 houdende uitvoering van de resoluties van de Vrouwenconferentie van de Verenigde Naties die
in september 1995 in Peking heeft plaatsgehad en tot integratie van de genderdimensie in het geheel van de
```

### gazette-2025-04-29-codt-r-iv-1-1 p-9bf0feb03a2be12bbf219053 (context by lk-d39c8926-fd37-4115-8dd6-85eb80850fa5)

```text
§ 1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Gelet op Verordening (EU) 2022/2577 van de Raad van 22 december 2022 tot vaststelling van een kader om de inzet
van hernieuwbare energie te versnellen;
Gelet op de Richlijn (EU) 2023/2413 van het Europees Parlement en de Raad van 18 oktober 2033 tot wijziging van
Richtlijn (EU) 2018/2001, Verordening (EU) 2018/1999 en Richtlijn 98/70/EG wat de bevordering van energie uit
hernieuwbare bronnen betreft, en tot intrekking van Richtlijn (EU) 2015/652 van de Raad;
Gelet op het decreet van 29 april 2024 betreffende het versneld uitrollen van hernieuwbare energiebronnen;
Gelet op het besluit van de Waalse Regering van 15 februari 2024 ter vervanging van het reglementair gedeelte van
het Waalse Erfgoedwetboek en houdende diverse bepalingen;
Gelet op het besluit van de Waalse Regering van 23 juli 2024 tot uitstel van de inwerkingtreding van de artikelen 43
en 45, 2°, alsook van bepaalde bijlagen bij het besluit van de Waalse Regering van 25 april 2024 tot wijziging van het
Waalse Wetboek van Ruimtelijke Ontwikkeling - Reglementair Deel en tot opheffing van diverse bepalingen ter zake
Gelet op het advies van de Overkoepelende Groep Overstromingen, uitgebracht op 28 november 2024;
Op de voordracht van de Minister van Ruimtelijk Beleid;
Na beraadslaging,
Besluit:
```

### gazette-2025-04-29-codt-r-iv-1-1 p-db7958dccc94889f3bb6142e (cited by lk-d39c8926-fd37-4115-8dd6-85eb80850fa5)

```text
Artikel 1. Artikel R.IV.1-1 van het Waalse Wetboek van Ruimtelijke Ontwikkeling - Reglementair Deel, laatstelijk
gewijzigd bij het besluit van de Waalse Regering van 25 april 2024, wordt vervangen door wat volgt:
″Art. R.IV.1-1. Handelingen, werken en installaties vrijgesteld van de stedenbouwkundige vergunning, met een
beperkte impact of die de verplichte medewerking van een architect niet vereisen.
Volgende nomenclatuur bepaalt de handelingen, werken en installaties die:
1° vrijgesteld worden van een stedenbouwkundige vergunning;
2° een beperkte impact hebben in de zin van de artikelen D.IV.16 en D.IV.48;
3° niet de verplichte tussenkomst van een architect vereisen.
Van een stedenbouwkundige vergunning worden niet vrijgesteld, de handelingen en werken die betrekking
hebben op:
1° de wijziging van de bouwschil van een gebouw, van een bouwwerk of van een installatie, de uitbreiding,
vernietiging of sloop ervan en de bouw of herbouw van een veranda of van een bijgebouw en die zich bevinden in een
beschermingszone in de zin van artikel D.3, 45°, van het Waalse Ergoedwetboek;
MONITEUR BELGE — 29.04.2025 — BELGISCH STAATSBLAD 45521
2° de wijziging van de bouwschil van een gebouw, van een bouwwerk of een van installatie, de uitbreiding,
vernietiging of sloop ervan en de bouw of herbouw van een veranda of van een bijgebouw van een goed opgenomen
met stippen in de gewestelijke inventaris van het erfgoed;
3° de wijziging, de vernietiging, de sloop of de verplaatsing van een onroerend goed dat tot het klein
volkspatrimonium behoort en dat in aanmerking komt of is gekomen voor de financiële tegemoetkoming van het
Gewest.″;
```

### gazette-2025-04-29-codt-r-iv-1-1 p-10683a9cccc0438d9f27f8ff (context by lk-d39c8926-fd37-4115-8dd6-85eb80850fa5)

```text
Overeenkomstig het decreetgevend deel van het Wetboek doen de handelingen en werken met een beperkte
impact geen afbreuk aan:
1° het voorafgaand eensluidend advies van de gemachtigd ambtenaar bedoeld in artikel D.IV.17 ;
2° het voorafgaand eensluidend advies van de gemachtigd ambtenaar bedoeld
a) in artikel D.IV.16, eerste lid, 2°, indien de aanvraag een afwijking inhoudt;
b) in artikel D.IV.16, eerste de lid, 3°, wanneer de aanvraag één of meerdere afwijkingen inhoudt ten opzichte van
de bodembestemmingskaart of de gewestelijke handleiding voor stedenbouw″;
3° het facultatief voorafgaand advies van de gedelegeerde ambtenaar indien het gemeentecollege hierom vraagt.
De handelingen en werken die zijn vrijgesteld van vergunningen doen geen afbreuk aan de toepassing van het
decreet van 28 november 2013 betreffende de energieprestatie van gebouwen en zijn uitvoeringsbesluiten overeen-
komstig de bepalingen van dit decreet;
In de zin van deze nomenclatuur wordt verstaan onder :
1° technische kast : kast, geplaatst in de nabijheid van een telecommunicatieantenne of een locatie voor
telecommunicatieantennes en waarin de nodige technische elementen geplaatst zijn voor de goede werking van een
telecommunicatieantenne of een locatie voor telecommunicatieantennes, zoals elektriciteitsdistributie, noodbatterijen,
transmissie-elementen en koelsystemen, met inbegrip van het steunelement; kasten voor het transport, de distributie
en de particuliere aansluiting van elektriciteit en gas, waarin de technische elementen zijn ondergebracht die nodig zijn
voor de goede werking van deze installaties, zoals gasverbindingskasten, laag- en middenspanningskasten voor het
aansluiten of afsluiten van elektriciteit, telecommunicatiekasten, laad- en losstations voor elektriciteit en gas;
2° grondinneming : het oppervlak dat overeenkomt met de verticale projectie op de grond, berekend van de
```

### gazette-2025-04-29-codt-r-iv-1-1 p-c2298017ea6abf5f29bb7946 (context by lk-d39c8926-fd37-4115-8dd6-85eb80850fa5)

```text
Art. 6. In artikel 152 van hetzelfde besluit van 25 april 2024, zoals gewijzigd bij het besluit van de Waalse Regering
van 23 juli 2024, worden de volgende wijzigingen aangebracht:
1° in het tweede lid, worden de woorden ″43, 1° tot 26°, a), 45, 2°″ opgeheven;
2° in het tweede lid, wordt de zin ″Het laatste lid van artikel 43, waarbij een rubriek ″Z/1″, ″Handelszaken″ wordt
ingevoegd, treedt in werking op 1 augustus 2024.″ opgeheven.
```

### gazette-2025-04-29-codt-r-iv-1-1 p-e0ab354a5fdcc528aa76cd8e (cited by lk-d39c8926-fd37-4115-8dd6-85eb80850fa5)

```text
Art. 7. Dit besluit treedt in werking op 1 mei 2025.
In afwijking van het eerste lid 1, treden de rubrieken U1, V1 en V2 vermeld in artikel 1 in werking op 1 juli 2025.
```

### gazette-2025-04-29-codt-r-iv-1-1 p-aab43ae710ad9822d18b9a88 (context by lk-d39c8926-fd37-4115-8dd6-85eb80850fa5)

```text
Art. 8. De Minister van Ruimtelijke Ordening is belast met de uitvoering van dit besluit.
Namen, 10 april 2025.
Voor de Regering:
De Minister-President en Minister van Begroting, Financiën, Onderzoek en Dierenwelzijn,
A. DOLIMONT
De Minister van Ruimtelijk Beleid, Infrastructuren, Mobiliteit en Plaatselijke Besturen,
F. DESQUESNES
AUTRES ARRETES — ANDERE BESLUITEN
SERVICE PUBLIC FEDERAL MOBILITE ET TRANSPORTS FEDERALE OVERHEIDSDIENST MOBILITEIT EN VERVOER
[C − 2025/003011] [C − 2025/003011]
8 AVRIL 2025. — Arrêté ministériel relatif à l’agrément d’un centre 8 APRIL 2025. — Ministerieel besluit betreffende de erkenning
d’examens pratiques dans le cadre de la navigation de plaisance van een praktijktestcentrum in het kader van de pleziervaart
La Ministre de la mer du Nord et Le Ministre de la Mobilite, De Minister van Noordzee en de Minister van Mobiliteit,
Vu le Code belge de la Navigation, l’article 5.2.2.6 ; Gelet op het Belgisch Scheepvaartwetboek, artikel 5.2.2.6;
Vu l’arrêté royal du 28 juin 2019 relatif à la navigation de plaisance, Gelet op het koninklijk besluit van 28 juni 2019 betreffende de
l’article 4.17 ; pleziervaart, artikel 4.17;
Considérant que le demandeur remplit toutes les conditions prévues Overwegende dat de aanvrager voldoet aan alle voorwaarden
aux articles 4.17 à 4.19 de l’arrêté royal du 28 juin 2019 relatif à la bepaald in de artikelen 4.17 tot en met 4.19 van het koninklijk besluit
navigation de plaisance, van 28 juni 2019 betreffende de pleziervaart,
Arrêtent : Besluiten:
```

### gazette-2025-04-29-codt-r-iv-1-1 p-52aef291b22cc3abaa5801b3 (context by lk-d39c8926-fd37-4115-8dd6-85eb80850fa5)

```text
Art. 3. Dans l’article R.IV.35-1 du même Code, les mots :
- « A4 » sont remplacés à chaque fois par les mots « A6 » ;
- « A5 » sont remplacés à chaque fois par les mots « A3 » ;
- « A9 » sont remplacés à chaque fois par les mots « A10 » ;
- « A11 » sont remplacés à chaque fois par les mots « A12 » ;
- « F2 » sont remplacés à chaque fois par les mots « F3 » ;
- « J6 » sont remplacés à chaque fois par les mots « J8 » ;
- « L2 » sont remplacés à chaque fois par les mots « L4 » ;
- « Y14 » sont remplacés à chaque fois par les mots « Y16 ».
Dans le même article, les mots « - le placement d’un appareil de conditionnement d’air dans les conditions visées
à l’article R.IV.1-1, B 7 ; » sont abrogés.
```

### gazette-2025-04-29-codt-r-iv-1-1 p-0e53278068c0a07add82da94 (cited by lk-d39c8926-fd37-4115-8dd6-85eb80850fa5)

```text
Art. 4. Sans préjudice de l’article 1er, la nomenclature qui suit produit ses effets jusqu’au 30 juin 2025 :
MONITEUR BELGE — 29.04.2025 — BELGISCH STAATSBLAD 45519
50
6 "7
08
0
/'9*;(0/*&-1#$%)1
0

0
0
./)01#$*,2(301
9$*)0-&:-)0*/)1
#$%&'()*+,-0
8
<="<0

!"
0
4"!"0
```

### gazette-2025-04-29-codt-r-iv-1-1 p-cedef6ce7cf5359ddbe84f52 (context by lk-d39c8926-fd37-4115-8dd6-85eb80850fa5)

```text
0 1253349569763389596 6766 0 4528357298923853456
0
C35486D9E344F436 63488968646
GHIJKLKMNOPQRMKOSROGHRTUKRVTOUMTNIHHINUSMTO
LSWUHKTOIROTKMTOPKOHQIVNUJHKOXYZ[Y\]OIHUM^IO_KV]O
`abc6E646 46d4689548646e6IUVKOPQIJJRKUHOfOHIO
?0*9*+(0*/)1 #$%)1 g 48F46hOIROTKMTOPKOHQIVNUJHKOijik_YXOPROlSPKO

8"0 
0 6963869d56ng8F9
m9 85F4c6462KOJSLGVUTOHQUMTNIHHINUSMO
>0
@
0 0B0 fOHIOoUIWUHUTINUSMO3PRON6dK4VV5I6UF
M]O
G
389356245598456 6
SRVOIRNIMNOpRQKHHKO 6 6
"
8448"
```

### walloon-planning-code-codt-regulatory-part-fr p-f952b1e481a4bb2b78a3091a (context by lk-d39c8926-fd37-4115-8dd6-85eb80850fa5)

```text
NL
FR
DE
Autres informations et services officiels: www.belgium.be
Menu
Moniteur belge
Annexe Personnes
morales
Banque de
données Justel
FAQ
Home
Banque de données Justel
Dossier numéro : 2016122250
Haut de la page
Haut de la page
```

### walloon-planning-code-codt-regulatory-part-fr p-ff44a6af6ee89c51aaa36904 (cited by lk-d39c8926-fd37-4115-8dd6-85eb80850fa5)

```text
Titre
2017A70033
22 DECEMBRE 2016. - Code wallon du développement territorial - Partie règlementaire(NOTE : Consultation des versions antérieures à partir du 03-04-2017 et mise à jour au 12-10-2026)
Source: Service public de Wallonie
Publication: 3 avril 2017
Numéro: 2017A70033
page: 47208
Dossier numéro: 2016-12-22/50
Entrée en vigueur : 1 juin 2017
33 versions archivées
24 arrêtés d'exécution
```

### walloon-planning-code-codt-regulatory-part-fr p-56e578bbbfaf18d896967136 (context by lk-d39c8926-fd37-4115-8dd6-85eb80850fa5)

```text
Table des matières
```

### walloon-planning-code-codt-regulatory-part-fr p-45053659d0e8a837dfd01550 (context by lk-d39c8926-fd37-4115-8dd6-85eb80850fa5)

```text
Art. R.IV.1-1.[1 Actes, travaux et installations exonérés du permis d'urbanisme, d'impact limité ou qui ne requièrent pas le concours obligatoire d'un architecte.
La nomenclature qui suit détermine les actes, travaux et installations qui :
1° sont exonérés du permis d'urbanisme ;
2° sont d'impact limité au sens des articles D.IV.16 et D.IV.48 ;
3° ne requièrent pas l'intervention obligatoire d'un architecte.
Ne sont pas exonérés du permis d'urbanisme les actes et travaux qui visent la :
1° modification de l'enveloppe d'un bâtiment, d'une construction ou d'une installation, son agrandissement, sa destruction ou sa démolition ainsi que la construction ou la reconstruction d'une véranda ou d'un volume annexe et qui se situent dans une zone de protection au sens de l'article D.3, 45°, du Code wallon du Patrimoine ;
2° modification de l'enveloppe d'un bâtiment, d'une construction ou d'une installation, son agrandissement, sa destruction ou sa démolition ainsi que la construction ou la reconstruction d'une véranda ou d'un volume annexe d'un bien repris pastillé à l'inventaire régional du patrimoine ;
3° modification, la destruction, la démolition ou le déplacement d'un bien immobilier qui relève du petit patrimoine populaire et qui bénéficie ou qui a bénéficié de l'intervention financière de la Région.
Conformément à la partie décrétale du Code, les actes et travaux d'impact limité ne préjudicient pas :
1° de l'avis préalable conforme du fonctionnaire délégué visé à l'article D.IV.17 ;
2° de l'avis préalable obligatoire du fonctionnaire délégué visé
a) à l'article D.IV.16, alinéa 1er, 2°, si la demande implique un écart ;
b) à l'article D.IV.16, alinéa 1er, 3° si la demande implique un ou plusieurs écarts par rapport à la carte d'affectation des sols ou au guide régional d'urbanisme ;
3° de l'avis préalable facultatif du fonctionnaire délégué s'il est sollicité par le collège communal.
Les actes et travaux dispensés de permis ne préjudicient pas à l'application du décret du 28 novembre 2013 relatif à la performance énergétique des bâtiments et de ses arrêtés d'exécution conformément aux dispositions de ce décret ;
Au sens de la présente nomenclature, on entend par :
1° armoire technique : l'armoire installée à proximité d'une antenne de télécommunication ou d'un site d'antennes et à l'intérieur de laquelle sont placés des éléments techniques nécessaires au bon fonctionnement d'une antenne ou d'un site d'antennes de télécommunications tels que la distribution électrique, les batteries de secours, les éléments de transmission et les systèmes de refroidissement, y compris son support ; les armoires pour le transport, la distribution et les raccordements privés d'électricité et de gaz, à l'intérieur desquelles sont placés les éléments techniques nécessaires au bon fonctionnement de ces installations tels que des armoires de détente ou de raccordement en gaz, des armoires de raccordement ou de sectionnement basse et moyenne tension en électricité, des armoires de télécommunication, des bornes de rechargement en électricité et en gaz ;
2° emprise au sol : la surface qui correspond à la projection verticale au sol, calculée à partir de l'extérieur des murs, de l'installation ou de la construction, exception faite des saillies traditionnelles ou des éléments architecturaux tels des oriels, des balcons en porte-à-faux non couverts, des débordements de toiture ;
3° enveloppe : l'ensemble des parois du volume protégé qui est constitué de tous les espaces d'un bâtiment qui est protégé, du point de vue thermique, de l'environnement extérieur (air ou eau), du sol et de tous les espaces adjacents ;
```

### walloon-planning-code-codt-regulatory-part-fr p-ef1159c30b54c887428bef6a (cited by lk-d39c8926-fd37-4115-8dd6-85eb80850fa5)

```text
4° espace de cours et jardins : l'espace au sol à vocation d'agrément lié à une habitation situé soit à l'arrière, soit à l'avant, soit sur le côté de celle-ci et constitué : a) soit, d'une cour qui est l'espace pourvu d'un revêtement en dur ou en matériau discontinu ; b) soit, d'un jardin qui est l'espace végétalisé ; c) soit, d'une combinaison de ces deux éléments ;
5° installation technique visée au point Y: les équipements techniques installés sur un site à proximité des antennes de télécommunications ou d'installations de télédistribution, de fibre optique, de transport et de distribution d'électricité et de gaz et qui sont nécessaires au bon fonctionnement et à la sécurité du site, tels que les câbles fixés au sol, les chemins de câbles couvrant les câbles fixés au sol, les caillebotis, les boîtiers de modules radio distants, les concentrateurs, l'éclairage, les rambardes de sécurité amovibles, les systèmes de protection anti-foudre, les dalles de stabilisation de mâts, transformateurs de mesure, de protections électriques et de point neutre, les batteries, les groupes électrogènes, les murs anti-bruits autour des transformateurs, les encuvements, citernes et cuves enterrées, l'égouttage interne ;
6° pergola : la petite structure de jardin faite de poutres en forme de toiture soutenue par des colonnes, qui sert de support à des plantes grimpantes ;
7° propriété : un ensemble immobilier homogène en droit et en fait ;
8° ruche : une structure abritant une colonie d'abeilles ;
9° rucher : un bâtiment construit pour abriter des ruches ;
10° site technique déjà aménagé : les terrains sur lesquels se situent des installations pour la production, le transport et la distribution d'eau potable, d'électricité ou de gaz naturel ou pour l'épuration des eaux ;
11° unité fonctionnelle : un ensemble d'éléments qui sont situés à proximité l'un de l'autre et qui, pris séparément peuvent avoir des fonctions différentes mais qui, conjointement, contribuent à remplir une seule fonction principale ;
12° volume annexe : une construction d'un volume isolé, situé sur la même propriété que le bâtiment principal et qui forme une unité fonctionnelle avec celui-ci ;
13° volume secondaire : un volume contigu au bâtiment principal, autre qu'une véranda et qui forme une unité fonctionnelle avec celui-ci ; le volume secondaire peut être raccordé au volume principal par un élément avec toiture. " ;
14° point d'accès sans fil à portée limitée : un équipement d'accès sans fil au réseau à faible puissance, de taille réduite et de portée limitée, comprenant différents éléments tels qu'une unité de traitement du signal, une unité de radiofréquence, un système d'antenne, des connections câblées et un boitier, et utilisant le spectre radioélectrique sous licence ou en exemption de licence ou une combinaison de spectre radioélectrique sous licence et en exemption de licence, qui peut être utilisé comme une partie d'un réseau de communications électroniques public, qui peut être équipé d'une ou plusieurs antennes à faible impact visuel, et qui permet l'accès sans fil des utilisateurs aux réseaux de communications électroniques quelle que soit la topologie de réseau sous-jacente, qu'il s'agisse d'un réseau mobile ou fixe ;
15° zone d'actes et travaux : le périmètre géographique au sein duquel sont exécutés les actes et travaux ou implantées les installations visées par la nomenclature ;
16° zone soumise à un aléa élevé d'inondation : la zone d'actes et travaux est située en tout ou en partie dans une zone d'aléa élevé par débordement de cours d'eau ou axe d'aléa élevé par ruissellement concentré identifié dans la cartographie de l'aléa d'inondation adoptée par l'autorité de bassin en application de l'article D.53-2 du livre II du Code de l'environnement ;
17° engin de mobilité active : les cycles au sens du 2.15.1, les engins de déplacement non motorisé au sens du 2.15.2, 1°, et les cycles motorisés au sens de l'article 2.15.3 du Code de la route.
(Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482)
".]1
----------
(1)<ARW 2025-04-10/08, art. 1, 027; En vigueur : 01-05-2025>
```

### walloon-planning-code-codt-regulatory-part-fr p-cc2f3631fa45e2e0dcd6ad0e (context by lk-d39c8926-fd37-4115-8dd6-85eb80850fa5)

```text
Art. R.IV.1-1_COMMUNAUTE_GERMANOPHONE.
Actes, travaux et installations exonérés du permis d'urbanisme, d'impact limité ou qui ne requièrent pas le concours obligatoire d'un architecte.
La nomenclature qui suit détermine les actes, travaux et installations qui :
1° sont exonérés du permis d'urbanisme;
2° sont d'impact limité au sens des articles D.IV.15 et D.IV.48;
3° ne requièrent pas l'intervention obligatoire d'un architecte.
[3 ...]3
[1 [3 ...]3]1
[2 Les actes et travaux d'impact limité ne préjudicient pas :
1° de l'avis préalable conforme [3 du Gouvernement]3 visé à l'article D.IV.17 ;
2° de l'avis préalable obligatoire [3 du Gouvernement]3 visé à l'article D.IV.16, alinéa 1er, 3° et 2°, si la demande implique un ou plusieurs écarts par rapport à la carte d'affectation des sols ou au guide régional d'urbanisme ;
3° de l'avis préalable facultatif [3 du Gouvernement]3 s'il est sollicité par le collège communal.
Les actes et travaux dispensés de permis ne préjudicient pas à l'application du décret du 28 novembre 2013 relatif à la performance énergétique des bâtiments et de ses arrêtés d'exécution.]2
[2 Au sens de la présente nomenclature, on entend par :
1° armoire technique : l'armoire installée à proximité d'une antenne de télécommunication ou d'un site d'antennes et à l'intérieur de laquelle sont placés des éléments techniques nécessaires au bon fonctionnement d'une antenne ou d'un site d'antennes de télécommunications tels que la distribution électrique, les batteries de secours, les éléments de transmission et les systèmes de refroidissement, y compris son support ; les armoires pour le transport, la distribution et les raccordements privés d'électricité et de gaz, à l'intérieur desquelles sont placés les éléments techniques nécessaires au bon fonctionnement de ces installations tels que des armoires de détente ou de raccordement en gaz, des armoires de raccordement ou de sectionnement basse et moyenne tension en électricité, des armoires de télécommunication, des bornes de rechargement en électricité et en gaz ;
2° emprise au sol : la surface qui correspond à la projection verticale au sol, calculée à partir de l'extérieur des murs, de l'installation ou de la construction, exception faite des saillies traditionnelles ou des éléments architecturaux tels des oriels, des balcons en porte-à-faux non couverts, des débordements de toiture ;
[4 2.1 bâtiment : construction autonome couverte accessible aux humains et appropriée ou destinée à protéger des humains, des animaux ou des objets;]4
3° enveloppe : l'ensemble des parois du volume protégé qui est constitué de tous les espaces d'un bâtiment qui est protégé, du point de vue thermique, de l'environnement extérieur (air ou eau), du sol et de tous les espaces adjacents ;
4° espace de cours et jardins : l'espace au sol [4 ...]4 lié à une habitation situé soit à l'arrière, soit à l'avant, soit sur le côté de celle-ci et constitué :
a) soit d'une cour qui est l'espace pourvu d'un revêtement en dur ou en matériau discontinu,
```

### walloon-planning-code-codt-regulatory-part-fr p-4eb7062e9e764f9c68aa0ce1 (context by lk-d39c8926-fd37-4115-8dd6-85eb80850fa5)

```text
Urbanisme Avis d'annonce de projet (Erratum, voir M.B. 28-02-2020, p. 12090)
Annexe 24 (remplace l'annexe 26 du Code du Développement territorial) :
Urbanisme - Avis d'enquête publique (Erratum, voir M.B. 28-02-2020, p. 12092)
Annexe 25 (remplace l'annexe 27 du Code du Développement territorial) :
Aménagement du territoire Avis d'enquête publique (Erratum, voir M.B. 28-02-2020, p. 12094)]1
----------
(1)<ACG 2019-12-19/34, art. 90, 007; En vigueur : 01-01-2020>
(2)<ACG 2021-07-01/10, art. 4, 015; En vigueur : 01-09-2021>
(3)<ACG 2021-07-01/10, art. 19, 015; En vigueur : 01-09-2021>
(4)<ACG 2021-07-01/10, art. 20, 015; En vigueur : 01-09-2021>
(5)<ACG 2021-07-01/10, art. 21, 015; En vigueur : 01-09-2021>
(6)<ACG 2023-01-26/19, art. 10, 023; En vigueur : 01-02-2023>
(7)<ACG 2023-01-26/19, art. 11, 023; En vigueur : 01-02-2023>
(8)<ACG 2023-01-26/19, art. 12, 023; En vigueur : 01-02-2023>
```

### walloon-planning-code-codt-regulatory-part-fr p-2cfce0f63a3b626e66afea44 (cited by lk-d39c8926-fd37-4115-8dd6-85eb80850fa5)

```text
Fiche des modifications
Arrêté communauté germanophone du 27-08-2026 publié le 12-10-2026
Article modifié : R.IV.63-1
Arrêté région wallonne du 16-07-2026 publié le 30-07-2026
Article modifié : R.I.12-8
Arrêté région wallonne du 16-07-2026 publié le 30-07-2026
Articles modifiés :
R.IV.25-1; R.IV.25-2
Arrêté communauté germanophone du 04-12-2025 publié le 10-06-2026
Article modifié : R.IV.22-2
Arrêté région wallonne du 13-05-2026 publié le 27-05-2026
Articles modifiés :
R.I.13-1; R.IV.26-1; R.IV.26-2; R.IV.26-3; R.IV.30-1; R.IV.30-2; R.IV.30-3; R.IV.32-2; R.IV.37-1; R.IV.113/1-1; R.VIII.17; N29
Arrêté communauté germanophone du 29-08-2025 publié le 02-10-2025
Article modifié : R.IV.1-1
Arrêté région wallonne du 28-08-2025 publié le 22-09-2025
Articles modifiés :
R.IV.26-1; R.IV.26-3; R.IV.28-2; R.IV.30-1; R.IV.30-3; N4; N5; N5/1; N6; N7; N8; N9; N10; N11; N15
Arrêté région wallonne du 10-04-2025 publié le 29-04-2025
Articles modifiés :
```

### walloon-planning-code-codt-regulatory-part-fr p-7bec84aa95e0e1d7c3f6f32d (context by lk-d39c8926-fd37-4115-8dd6-85eb80850fa5)

```text
R.IV.1-1; R.IV.4-3; R.IV.35-1
Arrêté région wallonne du 25-04-2024 publié le 30-07-2024
Articles modifiés :
R.0.1-1; R.I.3-1.; R.I.11-3; R.I.11-4; R.I.11-5; R.I.11-7; R.I.12.2; R.I.12.4; R.i.12.5; R.i.12.7; ; R.II.45.4; R.II.47; R.II.49.1; R.II.49.2; R.II.50.1; R.II.51.1; R.II.52.1; R.II.66.1; R.IV.4-9; R.IV-66.1; R.IV.66.2; R.IV.97.1; R.V.1-1; R.V.4-1; R.VI.17.1; R.VI.25.2; R.VI.25.2; R.VI.29.1; R.VI.32.2; R.VI.51-1; R.VI.51-2; R.VI.51.3; R.VI.56-1; R.VI.56-2; R.VI.57-1; R.VI.57-2; R.VI.57-4; R.VI.57-5; R.VI.59-1; R.VII.3-1; R.VII.3-2
Articles modifiés :
R.VIII.4.1; R.VIII.8.1; R.VIII.10.1; R.VIII.31.1; R.VIII.33.1; R.VIII.34.2
Articles modifiés :
R.0.1-1; R.0.1-2; R.I.2-1; R.I.5-1; R.I.5-2; R.I.5-3; R.I.5-4; R.I.5-6; R.I.6-2; R.1.6-5; R.1.10-2; R.I.10-3; R.1.10-4; R.I.12-1; R.I.12-2; R.I.12-3; R.I.12-4; R.I.12-5; R.I.12-6; R.13-1
Articles modifiés :
R.II.21-9/1; R.II.33-1; R.II.33-2; R.II.36-3; R.II.36-5; R.II.36-6; R.II.36-10; R.II.37-11; R.II.42-1; R.II.45-1; R.II.54/4-1- R.II.54/5-2; R.II.54/7-; R.II.54/8-1; R.II.54/9-1- R.II.54/11; R.III.3-1; R.IV.1-1; R.IV.1-2; R.IV.4-1; R.IV.4-2; R.IV.4-5; R.IV.4-6; R.IV.4-7-R.IV.4-11; R.IV.22-1-R.IV.22-3; R.IV.26-1-R.IV.26-3; R.IV.30-1; R.IV.30-3; R.IV.35-1; R.IV.40-1; R.IV.45-2; R.IV.45-3; R.IV.54-1-R.IV.54.3; R.IV.54/2-1-R.IV.54/2-4; RIV.54/3-1
Articles modifiés :
RIV.54/5-1; R.IV.66-1; R.IV.69-1; R.IV.97-1; R.V.1-1; R.V.1-2; R.V.1-5; R.V.2-1; R.V.2-2; R.V.3-1; R.V.7-1; R.V.16/2-1-R.V.16/2-3; R.V.16/5-1; R.V.16/6-1; R.V.16/7-1; R.V.16/8-1; R.V.19-3; R.V.19-7; R.V.19-11; R.VI.59-1; R.VII.3-1-R.VII.3-2; R.VII.19-1-R.VII.19-2; R.VIII.5/4-1; R.VIII.5/11-1; R.VIII.12-1; R.VIII.31-1; R.VIII.33-1 ; R.VIII.40-1-R.VIII.45-1; R.VIII.54-1
Arrêté communauté germanophone du 18-04-2024 publié le 28-05-2024
Articles modifiés :
R.0.1-1; R.0.1-2; R.I.6-1; R.I.6-2; R.I.6-3; R.I.6-4; R.I.6-5
Articles modifiés :
RII.21-11; RII.36-5; RII.36-11; RII.37-14; RII.45-1; RII.57-1-; RII.57-1-3; RII.57-3-1- RII.57-3-2; RII.57-7-1; RII.57-9-1; R.IV.1-1; R.IV.1-2; R.IV.4-1; R.IV.4-3; R.IV.26-1; R.IV.26-2; R.IV.26-3; R.IV.28-1; R.IV.28-2; R.IV.35-1; R.IV.40-1; R.IV.45-5; R.IV.54-4; R.IV.54-5; R.IV.60-1; R.IV.72-1; R.IV.73-1; R.IV.73-1-1; R.IV.73-1-2; R.IV.109.5-1-R.IV.109.11-1; R.IV.109.7-1; R.VII.1ter-1; R.VII.1ter-2; R.VII.4-1; R.VII.18-1; R.VII.18-2
Articles modifiés :
R.VII.18-3; R.VIII.7-1; N
Articles modifiés :
```

### ghent-public-domain-works-tax-2026 p-4af6eb5cdb8ee82af408bb3c (context by lk-1c1d822f-af86-4c6a-9c0c-8e56911aca2d, lk-314f8d31-a053-4599-8b8d-ff6dac47de10, lk-56288edb-65e4-4c4a-948f-8244ef2620bf)

```text
Zakelijk gerechtigde: de houder van één van de volgende zakelijke rechten:
a. de volle eigendom;
b. het recht van opstal of van erfpacht;
c. het vruchtgebruik.
Belasting op de inname van het openbaar domein voor het uitvoeren van werken - pag 1 van 4
```

### ghent-public-domain-works-tax-2026 p-3e07410383b2dc4ba49bb2f4 (cited by lk-1c1d822f-af86-4c6a-9c0c-8e56911aca2d, lk-314f8d31-a053-4599-8b8d-ff6dac47de10, lk-56288edb-65e4-4c4a-948f-8244ef2620bf)

```text
Artikel 3. Berekeningsgrondslag
De belasting wordt berekend in functie van de duur en de oppervlakte van de inname van het
openbaar domein, de ingenomen parkeerstrook en de doorstromingshinder. De
opeenvolgende overlappende inname van het openbaar domein door eenzelfde of
verschillende aannemers op eenzelfde locatie of adres wordt beschouwd als één werf.
Er wordt vermoed – tenzij het tegendeel bewezen wordt – dat het begin, het einde en de
oppervlakte van de inname overeenkomen met wat in de werfvergunning(en) is vastgelegd.
Voor het berekenen van de belasting wordt de oppervlakte in vierkante meter afgerond naar
de bovenliggende vierkante meter. De oppervlaktes in lopende meters worden afgerond naar
de bovenliggende meter.
Met het later starten van de werf kan slechts rekening worden gehouden vanaf het verzoek aan
de bevoegde administratie, vóór de vergunde start van de inname, om de aanvangsdatum van
de vergunning te wijzigen. Met het vroeger beëindigen van de werf kan slechts rekening
worden gehouden vanaf het verzoek aan de bevoegde administratie, nà de volledige
beëindiging van de inname, om de vergunning vroegtijdig stop te zetten.
Met het op de vergunning vermelde aantal kalenderdagen kan slechts rekening worden
gehouden op voorwaarde van de schriftelijke melding van de start en het einde van de inname
aan de bevoegde Dienst Wegen, Bruggen en Waterlopen - Afdeling Innames Publieke Ruimte.
Deze kennisgeving gebeurt conform de verdere bepalingen opgenomen in de
vergunningsvoorwaarden.
```

### ghent-public-domain-works-tax-2026 p-8df0d2472e57c4da48909bc8 (context by lk-1c1d822f-af86-4c6a-9c0c-8e56911aca2d, lk-314f8d31-a053-4599-8b8d-ff6dac47de10, lk-56288edb-65e4-4c4a-948f-8244ef2620bf)

```text
Indien een grotere oppervlakte wordt ingenomen dan in de vergunning wordt vermeld, dan
wordt bij de berekening van de belasting de oppervlakte in aanmerking genomen die in het
proces-verbaal staat vermeld.
Als de inname zonder geldige stedelijke vergunning gebeurt wordt de oppervlakte in
aanmerking genomen die in het betreffend proces-verbaal staat vermeld.
```

### ghent-public-domain-works-tax-2026 p-60272f386187ece97cbba5d6 (context by lk-1c1d822f-af86-4c6a-9c0c-8e56911aca2d, lk-314f8d31-a053-4599-8b8d-ff6dac47de10, lk-56288edb-65e4-4c4a-948f-8244ef2620bf)

```text
Artikel 1. Belastbaar feit
De Stad Gent heft voor de aanslagjaren 2026 tot en met 2031 een belasting op de inname van het
openbaar domein voor het uitvoeren van werken.
Elke inname naar aanleiding van werken in of aan het openbaar domein zelf is uitgesloten van de
toepassing van dit belastingreglement.
Elke inname op de waterwegen is uitgesloten van de toepassing van dit belastingreglement.
Het heffen van deze belasting houdt geen toelating in om het openbaar domein in gebruik te
nemen.
```

### ghent-public-domain-works-tax-2026 p-4d5a9580fdd441b95fc96f25 (cited by lk-1c1d822f-af86-4c6a-9c0c-8e56911aca2d, lk-56288edb-65e4-4c4a-948f-8244ef2620bf)

```text
Artikel 2. Definities
Inname van het openbaar domein voor het uitvoeren van werken en hierna ook omschreven
als “inname” of “werf”: elke inname van het openbaar domein voor de uitvoering van werken
waarvoor een vergunning of andere toelating van de Stad Gent vereist is. Hiermee wordt onder
meer bedoeld steigers, werfinrichtingen, bouwkranen, bouwliften, dakliften, hoogtewerkers,
werfafsluitingen, werfketen, werftoiletten, stroomgroepen, opslag van materieel of materiaal,
gevelschoring, big-bags, puincontainers, betonmolens, betonbakken, silo’s en de tijdelijke
parkeerverbodsborden die ten behoeve van de werf geplaatst worden.
Ook containers die op het openbaar domein geplaatst zijn om activiteiten voort te zetten die
door (ver)bouwwerken of andere werken niet meer op hun oorspronkelijke locatie kunnen
doorgaan, worden als een werf beschouwd.
Doorstromingshinder: hinder voor de normale doorstroming van het verkeer, veroorzaakt door
de werf, in de vorm van een omleiding voor één of meedere verkeersmodi.
Bevoegde administratie: de dienst die de vergunning voor de inname van het openbaar
domein heeft afgeleverd.
Openbaar domein: het geheel van het openbaar domein en de openbare wegen, ongeacht het
eigendomsstatuut van die laatste.
Sociaal woonproject: een sociaal woonproject of een ander woonproject dat wordt opgezet
om te voorzien in de huisvesting van gezinnen of alleenstaanden of om hun woonsituatie te
verbeteren, zoals bedoeld in artikel 1.3 §1. 70° van het Vlaamse Codex Wonen.
```

### ghent-public-domain-works-tax-2026 p-ab7d065d548b1916e576fd23 (cited by lk-1c1d822f-af86-4c6a-9c0c-8e56911aca2d, lk-314f8d31-a053-4599-8b8d-ff6dac47de10, lk-56288edb-65e4-4c4a-948f-8244ef2620bf)

```text
Belasting op de inname van het
openbaar domein voor het
uitvoeren van werken
OPGELET: DIT REGLEMENT IS NIET MEER GELDIG VANAF 1 JANUARI 2027
Goedgekeurd in de gemeenteraad van 17 december 2025
Gewijzigd door de gemeenteraad van 27 januari 2026
Bekendgemaakt op 18 december 2025, 29 januari 2026
Geldig van 1 februari 2026 tot en met 31 december 2026
```

### ghent-public-domain-works-tax-2027-2031 p-90b7bb3aae00175bf566b44e (context by lk-1c1d822f-af86-4c6a-9c0c-8e56911aca2d, lk-314f8d31-a053-4599-8b8d-ff6dac47de10, lk-56288edb-65e4-4c4a-948f-8244ef2620bf)

```text
Belasting op de inname van het
openbaar domein voor het
uitvoeren van werken
Goedgekeurd in de gemeenteraad van 27 oktober 2026
Bekendgemaakt op 29 oktober 2026
```

### ghent-public-domain-works-tax-2027-2031 p-90a18fa9a9431e5ecda22e28 (cited by lk-1c1d822f-af86-4c6a-9c0c-8e56911aca2d, lk-314f8d31-a053-4599-8b8d-ff6dac47de10, lk-56288edb-65e4-4c4a-948f-8244ef2620bf)

```text
Artikel 1. Belastbaar feit
De Stad Gent heft voor de aanslagjaren 2027 tot en met 2031 een belasting op de inname van de
openbare ruimte voor het uitvoeren van werken, verhuisbewegingen of leveringen.
Elke inname naar aanleiding van werken in of aan de openbare ruimte zelf is uitgesloten van de
toepassing van dit belastingreglement.
Elke inname op de waterwegen is uitgesloten van de toepassing van dit belastingreglement.
Het heffen van deze belasting houdt geen toelating in om de openbare ruimte in gebruik te nemen.
```

### ghent-public-domain-works-tax-2027-2031 p-b28e29a01cdc09739c343bb4 (context by lk-1c1d822f-af86-4c6a-9c0c-8e56911aca2d, lk-314f8d31-a053-4599-8b8d-ff6dac47de10, lk-56288edb-65e4-4c4a-948f-8244ef2620bf)

```text
Artikel 2. Definities
Inname van de openbare ruimte of “inname”: elke inname van de openbare ruimte voor
leveringen, verhuizen of de uitvoering van bouwwerken waarvoor een vergunning of andere
toelating van de Stad Gent vereist is. Hiermee wordt onder meer bedoeld steigers,
werfinrichtingen, bouwkranen, bouwliften, dakliften, hoogtewerkers, werfafsluitingen,
werfketen, werftoiletten, stroomgroepen, opslag van materieel of materiaal, gevelschoring,
big-bags, puincontainers, betonmolens, betonbakken, silo’s en de zones waar omwille van de
inname tijdelijk niet geparkeerd mag worden.
Ook containers die op de openbare ruimte geplaatst zijn om activiteiten voort te zetten die
door (ver)bouwwerken of andere werken niet meer op hun oorspronkelijke locatie kunnen
doorgaan, worden als inname in de zin van deze paragraaf beschouwd.
Onvergunde inname: een inname zonder vergunning, buiten de vergunde periode of
oppervlakte, of voor meer dan het vergunde aantal dagen binnen de vergunde periode.
Geheel: alle innames binnen dezelfde vergunning, binnen dezelfde melding in het kader van
een jaartoelating, of binnen dezelfde vaststelling van onvergunde innames
Deelbelasting: de belasting zoals zij berekend wordt voor één inname
Beperkte hinder: wanneer een inname de normale doorgang beperkt of verplaatst.
Doorstroomhinder: wanneer een inname de doorgang blokkeert, in minstens 1 richting.
Bevoegde administratie: de dienst die de vergunning voor de inname heeft afgeleverd.
Openbare ruimte: het geheel van het openbaar domein en de openbare wegen, ongeacht het
```

### ghent-public-domain-works-tax-2027-2031 p-c7b1c5e87e07e69d5bd17a1a (context by lk-1c1d822f-af86-4c6a-9c0c-8e56911aca2d, lk-314f8d31-a053-4599-8b8d-ff6dac47de10, lk-56288edb-65e4-4c4a-948f-8244ef2620bf)

```text
Artikel 8. Bezwaren
De belastingschuldige of een vertegenwoordiger kan tegen een aanslag, een belastingverhoging
of een administratieve geldboete een schriftelijk bezwaarschrift indienen bij het college van
burgemeester en schepenen:
• per post, t.a.v. Dienst Belastingen - Departement Financiën - cel bezwaarschriften
• via het formulier te vinden op de website van de stad Gent
Op een andere manier kan geen bezwaar worden ingediend.
Het bezwaar moet ingediend worden binnen een termijn van drie maanden te rekenen vanaf:
• de derde werkdag volgend op de datum van verzending van het aanslagbiljet per post
• de elektronische verzending van het aanslagbiljet
• de kennisgeving van de aanslag op een andere manier
• de datum van de inning van de contantbelasting.
Een bezwaar dat na deze termijn wordt ingediend is niet ontvankelijk.
Het bezwaarschrift moet:
• schriftelijk ingediend worden
• ondertekend zijn door de belastingschuldige of de vertegenwoordiger
• gemotiveerd zijn, dat wil zeggen het onderwerp van het bezwaarschrift, de feiten en de
argumenten vermelden.
Als de belastingschuldige of de vertegenwoordiger wil uitgenodigd worden op de hoorzitting
moet dit in het bezwaarschrift worden gevraagd.
```

### ghent-public-domain-works-tax-2027-2031 p-cf0b4544c61636e440db37e5 (cited by lk-1c1d822f-af86-4c6a-9c0c-8e56911aca2d, lk-314f8d31-a053-4599-8b8d-ff6dac47de10, lk-56288edb-65e4-4c4a-948f-8244ef2620bf)

```text
Artikel 9. Overgangsbepaling
Innames die starten vóór 1 januari 2027 en die doorlopen tot na 31 december 2026, worden
voor het gedeelte vanaf 1 januari 2027 behandeld als een vergunning met startdatum 1 januari
2027.
Belasting op de inname van het openbaar domein voor het uitvoeren van werken - pag 4 van 4
```

