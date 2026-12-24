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
  "seconds": 16.5,
  "detail": "run by the remote factory executor at 93144df364f6a36e607574c63f2a08f2025e53d6"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.5,
  "detail": "run by the remote factory executor at 93144df364f6a36e607574c63f2a08f2025e53d6"
 }
]
```

## lk-43ecb145-1b1b-447f-9643-c0bf252631c8

- inputSha256: `ab8ad508e6d0ea5121a87590de8b11a0000807292369ce8f3a1f34df44a77be5`
- dependencyDigests: `{"lk-e6478aad-e570-43d9-933f-c5af3f683152": "3230ae8bdb596cb7dfa47da0d18588f3f174c9965c230510f91f0f0c5c21e98b"}`
- passages: flemish-heritage-government-decree-2014/p-897e00855ef8e063928ba92d (context), flemish-heritage-government-decree-2014/p-88dd710a28962393d0a5e720 (cited), flemish-heritage-government-decree-2014/p-0271f1cea554d337fc53ddc4 (context), flemish-heritage-government-decree-2014/p-9cf4d27a0f8726370bccb463 (context), flemish-heritage-government-decree-2014/p-529aad8212086a9a778037f1 (cited), flemish-heritage-government-decree-2014/p-80513826d57eb928397caffd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-43ecb145-1b1b-447f-9643-c0bf252631c8","kind":"financial","title":"Flemish heritage premium via call (Government decree Article 11.2.35): the head of the heritage agency confirms the premium, or recalculates it when the works are awarded on a quotation lower than the approved cost estimate","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-88dd710a28962393d0a5e720","versionId":"1413747","versionStart":"2020-12-15","quote":"De leidend ambtenaar van het agentschap bevestigt het bedrag van de erfgoedpremie of past het aan als het bedrag van de offerte op basis waarvan de werkzaamheden worden gegund, lager is dan de goedgekeurde kostenraming. Het bedrag van de erfgoedpremie wordt in dat geval herberekend op basis van de geselecteerde offerten."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-529aad8212086a9a778037f1","versionId":"1413718","versionStart":"2020-12-15","quote":"waarbij de premienemer na toekenning ervan de werkzaamheden moet gunnen en de offertes moet indienen bij het agentschap"}],"actor":{"text":"The head of the heritage agency (leidend ambtenaar van het agentschap).","evidenceIds":["e1"]},"action":{"text":"Confirms the amount of the heritage premium, or adjusts it if the quotation on the basis of which the works are awarded is lower than the approved cost estimate. In that case the premium is recalculated on the basis of the selected quotations.","evidenceIds":["e1"]},"conditions":[{"text":"The premium is a heritage premium via call. After the grant, the beneficiary awards the works and files the quotations with the agency.","evidenceIds":["e2"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 11.2.35, version 1413747 (publisher start 2020-12-15, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","Article 11.2.35 does not name the call itself. It stands in the subsection on the grant of the heritage premium via call (subsection 10/3 of the publisher's table of contents), after the duty to file the award file (Article 11.2.34).","The article mentions only an adjustment when the quotation is lower. It does not provide for an increase when the quotation is higher, and it sets no term for the decision. The total payment cannot exceed the final premium amount that was notified (Article 11.2.38, p-bdf9a33f4a7128579a1a079a).","The duty to award the works and file the quotations is in lk-552195ba-d973-4a06-8f8c-0af2932981d2.","Negative scenario: this article does not lower the premium if the works are awarded at the approved cost estimate.","LR5 improvement 2026-12-23: split from lk-75f18a62-d87d-4513-937d-243bfb16e78b after the Opus review claude-20261223-fr5. This record states only the adjustment after the award (Article 11.2.35).","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-75f18a62-d87d-4513-937d-243bfb16e78b","evidenceIds":["e1"],"note":"Adjustment after the award; e1 repeats its e5."},{"type":"EXCEPTION_TO","target":"lk-e6478aad-e570-43d9-933f-c5af3f683152","evidenceIds":["e1"],"note":"Replaces the accepted cost estimate by the selected quotations as calculation base when the award quotation is lower."}]}
```

## lk-e6478aad-e570-43d9-933f-c5af3f683152

- inputSha256: `3230ae8bdb596cb7dfa47da0d18588f3f174c9965c230510f91f0f0c5c21e98b`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-9cf4d27a0f8726370bccb463 (context), flemish-heritage-government-decree-2014/p-529aad8212086a9a778037f1 (cited), flemish-heritage-government-decree-2014/p-80513826d57eb928397caffd (cited), flemish-heritage-government-decree-2014/p-d9c2c16004c48336cd251d0d (context), flemish-heritage-government-decree-2014/p-3641d4eee29f1692eb6fa4f5 (cited), flemish-heritage-government-decree-2014/p-f31a7d404c83790e195858ed (context), flemish-heritage-government-decree-2014/p-1b1d244964c072d9c121ce92 (context), flemish-heritage-government-decree-2014/p-f4a8fd9f820797d657e666aa (cited), flemish-heritage-government-decree-2014/p-1215e3a1308454601fa32964 (context), flemish-heritage-government-decree-2014/p-2177b6017a1ad215767bc56c (context), flemish-heritage-government-decree-2014/p-32fd83054b57e561b74ae892 (cited), flemish-heritage-government-decree-2014/p-2a3cdafc49a635ea3b7de903 (context), flemish-heritage-government-decree-2014/p-87004910a82fcf2a1e863270 (context), flemish-heritage-government-decree-2014/p-b9ff0c2fda25ee176a8890ea (cited), flemish-heritage-government-decree-2014/p-da82019de8efe7b13f5c36e0 (context), flemish-heritage-government-decree-2014/p-8a7a49bdc140e03c56767424 (context), flemish-heritage-government-decree-2014/p-d77919e2dd92b0c4e63bd22f (cited), flemish-heritage-government-decree-2014/p-e852d30840138a812c833e22 (context), flemish-heritage-government-decree-2014/p-642c44062755c9113d630f8b (cited), flemish-heritage-government-decree-2014/p-7325e8e5d016e5634481ffb2 (cited), flemish-heritage-government-decree-2014/p-01d03c028596980b0e05e7b0 (cited), flemish-heritage-government-decree-2014/p-24554707c56825446098b599 (cited), flemish-heritage-government-decree-2014/p-c365593bfe7aae58948ea4f0 (context), flemish-heritage-government-decree-2014/p-fedab75a910afb93fca6aec5 (context), flemish-heritage-decree-2013/p-1b566d6c40db3b1ec5fca8f6 (context), flemish-heritage-decree-2013/p-c5908b76ff9c36840f2f3371 (cited), flemish-heritage-decree-2013/p-940f1cd9c5643c81d8c38e83 (context), flemish-heritage-government-decree-2014/p-ceb0692427a7f212f24e3c8b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e6478aad-e570-43d9-933f-c5af3f683152","kind":"financial","title":"Flemish heritage premium via call (Government decree Articles 11.2.5, 2°, and 11.2.27, calculation rule): calculated on the actual accepted cost estimate, excluding VAT, with the premium percentages of subsection 5, unless the call sets other percentages (Decree Article 10.2.2: at least 40% of the cost) or the works are done with training centres or institutions for job seekers (Article 11.2.8)","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-529aad8212086a9a778037f1","versionId":"1413718","versionStart":"2020-12-15","quote":"de procedure via oproep, waarbij de werkelijke, aanvaarde, kostenraming in aanmerking wordt genomen voor de berekening van de erfgoedpremie"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-3641d4eee29f1692eb6fa4f5","versionId":"1456018","versionStart":"2022-09-15","quote":"De erfgoedpremie via oproep wordt berekend op de aanvaardbare kostenraming met toepassing van de premiepercentages, vermeld in onderafdeling 5."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f4a8fd9f820797d657e666aa","versionId":"1553531","versionStart":"2026-12-03","quote":"2° het totaalbudget en in voorkomend geval, afwijkende premiepercentages;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f4a8fd9f820797d657e666aa","versionId":"1553531","versionStart":"2026-12-03","quote":"c) het minimumbedrag van de aanvaardbare kostenraming en, in voorkomend geval, het maximumbedrag van de aanvaardbare kostenraming;"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-32fd83054b57e561b74ae892","versionId":"1413734","versionStart":"2020-12-15","quote":"4° de aanvaardbare kostenraming is gelijk aan of hoger dan het minimumbedrag bepaald in de oproep."},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b9ff0c2fda25ee176a8890ea","versionId":"1255606","versionStart":"2015-01-01","quote":"De erfgoedpremie bedraagt 40 % van de aanvaarde kostenraming, exclusief btw."},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d77919e2dd92b0c4e63bd22f","versionId":"1497983","versionStart":"2025-01-01","quote":"Een verhoogde erfgoedpremie van 60% van de aanvaarde kostenraming, exclusief btw, wordt toegekend"},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-7325e8e5d016e5634481ffb2","versionId":"1413709","versionStart":"2020-12-15","quote":"§ 1. Een aanvullende premie van 10% van de aanvaarde kostenraming, exclusief btw, wordt toegekend"},{"id":"e9","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-01d03c028596980b0e05e7b0","versionId":"1413709","versionStart":"2020-12-15","quote":"§ 2. Een aanvullende premie van 10% van de aanvaarde kostenraming, exclusief btw, wordt toegekend"},{"id":"e10","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-24554707c56825446098b599","versionId":"1413709","versionStart":"2020-12-15","quote":"§ 3. Een premie van 20% van de aanvaarde kostenraming, exclusief btw, wordt toegekend"},{"id":"e11","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-642c44062755c9113d630f8b","versionId":"1413708","versionStart":"2020-12-15","quote":"Een premienemer kan voor werken of diensten waarvoor een erfgoedpremie wordt aangevraagd een beroep doen op gespecialiseerde opleidingscentra of instellingen die zorgen voor de opleiding of tewerkstelling van werkzoekenden."},{"id":"e12","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-642c44062755c9113d630f8b","versionId":"1413708","versionStart":"2020-12-15","quote":"De erfgoedpremie wordt in dat geval bepaald op basis van de bedragen vermeld in de door de minister vastgestelde lijst met forfaitaire werkzaamheden, of wordt berekend op basis van de aankoopprijs van materialen of de huurprijs van toestellen en stellingen."},{"id":"e13","sourceId":"flemish-heritage-decree-2013","passageId":"p-c5908b76ff9c36840f2f3371","versionId":"1349506","versionStart":"2019-01-01","quote":"De premies van het Vlaamse Gewest bedragen minstens 40% van de kostprijs van de voor financiële ondersteuning in aanmerking komende beheersmaatregelen, werkzaamheden of diensten aan of in beschermde goederen en erfgoedlandschappen."},{"id":"e14","sourceId":"flemish-heritage-decree-2013","passageId":"p-c5908b76ff9c36840f2f3371","versionId":"1349506","versionStart":"2019-01-01","quote":"De Vlaamse Regering bepaalt de nadere regels hiervoor en bepaalt de gevallen waarin een verhoogd premiepercentage of een aanvullende premie kan toegekend worden."},{"id":"e15","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-80513826d57eb928397caffd","versionId":"1413719","versionStart":"2020-12-15","quote":"De erfgoedpremie wordt berekend op basis van de aanvaarde kostenraming."}],"actor":{"text":"The authority that calculates the heritage premium via call. The articles use the passive and name no calculating body for the first calculation.","evidenceIds":["e1","e2"]},"action":{"text":"Calculates the premium on the actual accepted cost estimate (\"aanvaardbare kostenraming\", acceptable cost estimate, in Article 11.2.27), with the premium percentages of subsection 5. Those percentages apply to the accepted cost estimate excluding VAT.","evidenceIds":["e1","e2","e6","e7","e8","e9","e10","e15"]},"conditions":[{"text":"The premium is a heritage premium via call.","evidenceIds":["e1","e2"]},{"text":"The acceptable cost estimate is equal to or higher than the minimum amount set in the call. Where applicable, the call also sets a maximum amount for it.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"The call can set premium percentages that differ from subsection 5. The Immovable Heritage Decree limits this: premiums of the Flemish Region are at least 40% of the cost (\"kostprijs\") of the management measures, works or services that are eligible for financial support (Article 10.2.2, first paragraph).","evidenceIds":["e3","e13"]},{"text":"If the beneficiary uses specialised training centres or institutions that provide training or employment for job seekers, for the works or services, the heritage premium is determined on the basis of the amounts in the minister's list of flat-rate works, or calculated on the basis of the purchase price of materials or the rental price of equipment and scaffolding (Article 11.2.8).","evidenceIds":["e11","e12"]}],"quantities":[{"text":"Base of the percentages of subsection 5: the accepted cost estimate, excluding VAT. This is stated for the ordinary premium (40%), the increased premium (60%), the two additional premiums of 10% and the premium of 20% for opening up open heritage.","evidenceIds":["e6","e7","e8","e9","e10"]},{"text":"Minimum in the Immovable Heritage Decree: at least 40% of the cost of the eligible management measures, works or services. The Flemish Government can lay down detailed rules and the cases of an increased percentage or an additional premium.","evidenceIds":["e13","e14"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 11.2.5, version 1413718 (publisher start 2020-12-15, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","Read in the archived Codex Vlaanderen consolidation: Article 11.2.27, version 1456018 (publisher start 2022-09-15, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","Read in the archived Codex Vlaanderen consolidation: Article 11.2.27/2, version 1553531 (publisher start 2026-12-03, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","Articles 11.2.27/3 (version 1413734), 11.2.9 (version 1255606), 11.2.10 (version 1497983) and 11.2.12 (version 1413709) were read in the same consolidation. The conditions for each percentage are not stated here; those of the 60% premium are in lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71.","Read in the archived Codex Vlaanderen consolidation of the Immovable Heritage Decree of 12 July 2013: Article 10.2.2, version 1349506 (publisher start 2019-01-01, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","Article 10.2.2 of the Decree makes no exception for a premium via call, and Article 11.2.27/2 does not mention the 40% minimum. The Decree measures it on the cost (\"kostprijs\"), not on the accepted cost estimate excluding VAT. The texts do not settle whether that cost includes VAT, or how the minimum works with a maximum amount set in the call, with a cost above the estimate or with the bases of Article 11.2.8. The consequence of a call percentage below the minimum is UNKNOWN.","The calculation rule of Article 11.2.27 is cited without a paragraph number. Article 71 of the Flemish Government decree of 2 September 2022 (p-f194f58342c6316a88d3aed0) calls the next paragraph, on energy-saving measures and works imposed by other rules, the third paragraph. In that count the calculation rule is the second paragraph. The line breaks of the Codex text could suggest another number.","Read in the archived Codex Vlaanderen consolidation: Article 11.2.8, version 1413708 (publisher start 2020-12-15, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","Article 11.2.8 speaks of a heritage premium in general and stands in subsection 4, on the amount on which the heritage premium is calculated. Neither Article 11.2.8 nor Article 11.2.27 says expressly how the two relate for a premium via call. The exception is read here as applying to a call because no provision read here excludes it.","The minister's list of flat-rate works (defined in Article 2, 10°, p-6ead9b535dee7b476e253736) is not archived; its amounts are UNKNOWN. Article 11.2.8 does not say when the list and when the purchase or rental price is used, whether those amounts include VAT, which premium percentage applies to them, or how the premium is calculated if only part of the works is done with such a centre or institution.","The Flemish Government decree that gave Article 11.2.27/2 its version with publisher start 3 December 2026 is not archived. Its transitional rules, and the earlier text for calls launched before that date, are UNKNOWN.","If a call sets its own percentages, whether they apply to an amount with or without VAT depends on the call.","Article 11.2.27/2 only says that the call states a maximum for the acceptable cost estimate where applicable; it does not say what happens to an estimate above it.","Article 11.2.5 speaks of the accepted (\"aanvaarde\") and Article 11.2.27 of the acceptable (\"aanvaardbare\") cost estimate. They are read here as the same base. The general rule of Article 11.2.7, first paragraph, first sentence (version 1413719, publisher start 2020-12-15) also uses the accepted estimate, but no provision says expressly that the two terms are the same.","The standard-procedure maximum is in lk-f523c730-4a8b-4d0a-b82d-b6f01cf85d0f and does not apply to a call. Which works count is in lk-a00997ff-28e0-4cff-b644-b4ecff1ecf10 and Article 11.2.1.","The premium can be adjusted when the works are awarded for less than the approved cost estimate: see lk-43ecb145-1b1b-447f-9643-c0bf252631c8 (Article 11.2.35).","How the percentages combine is only partly stated. Article 11.2.12 calls the two premiums of 10% additional, but calls the 20% only a premium, for works that open up open heritage. It does not say whether the 20% comes on top of the 40% or 60% for the same works, and subsection 5 sets no maximum for the total percentage.","Budget: the call also states the total budget and how it is divided among the selected projects (Article 11.2.27/2, second paragraph, 2° and 3°), and premiums are granted only within the available budget (Decree Article 10.2.1, p-1fa3d34a6c0cf57977360e8d; Government decree Article 11.2.1, p-13178f1dc933d56b5c16d326). Whether that division can lower the calculated amount depends on the call and is not settled by the text.","Flat-rate works outside Article 11.2.8: the cost estimate in the premium file for a call can also refer to the minister's list of flat-rate works (Article 11.2.28, second paragraph, 5°, p-0ac0c9d5859e2ebfe4c8210b), and works on that list are eligible at the amounts in it (Article 2, 10°). The list can therefore also determine the cost estimate itself.","Out of scope, rules on other public money: the reduction of the premium when all public contributions together exceed 100% of the demonstrated cost is in lk-fe8546b7-f787-439d-8ec8-772d3e421692; the ban on combining listed premiums, subsidies and tax benefits for the same work or service is in lk-35d9dac0-a78b-4b38-964f-68ee93314674; the ban on combining them with a management payment is in lk-145306cb-57a9-4b86-91df-048c49515639. Aid to undertakings must also meet the conditions of the EU regulations named in Decree Article 10.4.1 (second paragraph, p-a8ef7ed8149c8ad43df4fe99); whether those lower the amount was not read.","Out of scope, later changes of the percentage: on a change of beneficiary no higher percentage can be granted, and an increased premium is lowered if the new beneficiary does not meet its conditions (Article 11.2.15, last paragraph, p-3666e905fdaa5f47c6426334). If the conditions for open heritage are not met, the difference between the increased and the ordinary premium is settled in the final account (Article 11.2.11, § 3, p-86a085268bce9be2faa47954).","Out of scope, payment: the total paid cannot exceed the final premium amount that was notified, so extra works are for the beneficiary (Article 11.2.38, p-bdf9a33f4a7128579a1a079a). Only works or services that were actually carried out properly, in line with the decision, and approved by the agency count for payment (Article 11.2.39, p-8d23b9ff0dd8a54073676546). Overpaid amounts are repaid (Article 11.2.40, p-45a6e3490f768287bf44e22b). A beneficiary who departs from the conditions of chapter 11 loses the premium for the contested part (Article 11.6.1, p-880a1d3582c2978ea9d71779).","Out of scope, eligibility: which beneficiaries, property and works can get a premium at all, for example Articles 11.1.1, 11.2.1 to 11.2.3 and 11.2.27 and Article 6.4.5 of the Decree. This record assumes that the premium is granted. The one-application and EUR 500,000 limits of Article 11.2.14 apply to the standard procedure only (lk-4ee68fb6-1d3a-42f8-b9e6-77b90ec31a60).","Out of scope, other schemes: Article 11.4.7 (p-8b57fbc51dc9ede74e036a45) applies the calculation rules of the premium via call to multi-year premium agreements, where the agreement can set a maximum calculation base for a yearly phase. A separate Flemish Government decree of 2 July 2021 governs the 2021 recovery calls; it is known here only through Article 84 of the decree of 2 September 2022 and is not archived, so whether it changes the calculation for those calls is UNKNOWN.","Negative scenario: the percentages of subsection 5 may not be used without reading the call, because the call can set other percentages. An estimate including VAT is not the base for the percentages of subsection 5. If such a centre or institution is used, the accepted cost estimate may not simply be taken as the base (Article 11.2.8). A call percentage may not be taken as valid without checking the 40% minimum of Article 10.2.2 of the Decree.","LR5 improvement 2026-12-23: split from lk-75f18a62-d87d-4513-937d-243bfb16e78b after the Opus review claude-20261223-fr5. This record states only the calculation base and the percentages; the VAT basis was added.","LR5 improvement 2026-12-23: after the Opus review claude-20261223-fr12, the exception of Article 11.2.8 (training centres and institutions for job seekers) was added, with its open points.","LR5 improvement 2026-12-24: after the Opus review claude-20261223-fr14, the 40% minimum of Article 10.2.2 of the Decree was added, the paragraph number was removed from the title, and the other provisions that can change the amount were checked in chapter 10 of the Decree and chapter 11 of the Government decree and named or linked as out of scope.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-75f18a62-d87d-4513-937d-243bfb16e78b","evidenceIds":["e1","e2"],"note":"Calculation rule of the compound record; e1 to e4 repeat its e1 to e4."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-heritage-government-decree-2014 p-897e00855ef8e063928ba92d (context by lk-43ecb145-1b1b-447f-9643-c0bf252631c8)

```text
Na de kennisgeving van de toekenning van de erfgoedpremie via oproep dient de premienemer een gunningsdossier in bij het agentschap. Dat dossier omvat, als dat van toepassing is:
1° het bestek en de plannen waarop de inschrijvingen zijn gebaseerd, als de aanvraag, vermeld in artikel 11.2.28, is gewijzigd;
2° het toewijzingsbesluit, dat rekening houdt met de maatregelen ter bevordering van de kwaliteit, vermeld in afdeling 5;
3° de stedenbouwkundige vergunning of een omgevingsvergunning voor stedenbouwkundige handelingen en het verslag van de brandweer.
```

### flemish-heritage-government-decree-2014 p-88dd710a28962393d0a5e720 (cited by lk-43ecb145-1b1b-447f-9643-c0bf252631c8)

```text
De leidend ambtenaar van het agentschap bevestigt het bedrag van de erfgoedpremie of past het aan als het bedrag van de offerte op basis waarvan de werkzaamheden worden gegund, lager is dan de goedgekeurde kostenraming. Het bedrag van de erfgoedpremie wordt in dat geval herberekend op basis van de geselecteerde offerten.
```

### flemish-heritage-government-decree-2014 p-0271f1cea554d337fc53ddc4 (context by lk-43ecb145-1b1b-447f-9643-c0bf252631c8)

```text
De premienemer kan bij de start van de werken of diensten een voorschot van 50 % van de toegekende erfgoedpremie vragen. Hij dient daarvoor schriftelijk of via het daarvoor voorziene digitale platform een aanvraag in bij het agentschap. Die aanvraag bevat, als dat van toepassing is:
1° de bestelling van de werken of diensten;
2° een afschrift van het aanvangsbevel;
3° het borgstellingbewijs;
4° het rekeningnummer waarop de premie moet worden gestort;
5° de data van de werfvergaderingen.
```

### flemish-heritage-government-decree-2014 p-9cf4d27a0f8726370bccb463 (context by lk-43ecb145-1b1b-447f-9643-c0bf252631c8, lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
...
```

### flemish-heritage-government-decree-2014 p-529aad8212086a9a778037f1 (cited by lk-43ecb145-1b1b-447f-9643-c0bf252631c8, lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
De erfgoedpremie kan worden aangevraagd volgens twee procedures:
1° de standaardprocedure, waarbij maximaal 250.000 euro, exclusief btw, van de aanvaarde kostenraming in aanmerking wordt genomen voor de berekening van de erfgoedpremie;
2° de procedure via oproep, waarbij de werkelijke, aanvaarde, kostenraming in aanmerking wordt genomen voor de berekening van de erfgoedpremie en waarbij de premienemer na toekenning ervan de werkzaamheden moet gunnen en de offertes moet indienen bij het agentschap.
```

### flemish-heritage-government-decree-2014 p-80513826d57eb928397caffd (cited by lk-43ecb145-1b1b-447f-9643-c0bf252631c8, lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
De erfgoedpremie wordt berekend op basis van de aanvaarde kostenraming. Bij de standaardprocedure, vermeld in onderafdeling 8 en 9, wordt maximaal 250.000 euro, exclusief btw, van de aanvaarde kostenraming in aanmerking genomen.
De minister kan na mededeling aan de Vlaamse Regering beslissen om het maximale bedrag van de aanvaarde kostenraming, vermeld in het eerste lid, te verlagen. Het bedrag van de aanvaarde kostenraming kan niet lager zijn dan 50.000 euro, exclusief btw. De verlaging is van onbepaalde duur en geldt totdat de minister die opheft of wijzigt. Voor ontvankelijke premieaanvragen die ingediend zijn vóór de beslissing tot verlaging of wijziging, wordt het bedrag van de maximale aanvaarde kostenraming toegepast dat gold voor de verlaging of wijziging.
```

### flemish-heritage-government-decree-2014 p-d9c2c16004c48336cd251d0d (context by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
Na afloop van de werken of diensten bezorgt de premienemer het agentschap een gedocumenteerd overzicht van de uitgevoerde werken of diensten en vraagt hij schriftelijk of via het daarvoor voorziene digitale platform de uitbetaling van de premie. De premienemer voegt bij de aanvraag in voorkomend geval de nodige betalingsbewijzen die aantonen dat de werken of diensten die in aanmerking komen voor de premie, volledig betaald zijn.
Na controle van de ingediende stukken en van de uitgevoerde werken of diensten door het agentschap wordt de erfgoedpremie uitbetaald.
Als de aanvraag tot uitbetaling onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap binnen een termijn van 60 dagen, die ingaat op de dag na de dag waarop de aanvraag tot uitbetaling is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
Als de uitgevoerde werken of diensten niet worden aanvaard, wordt gemeld waarom de uitbetaling wordt geweigerd. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-3641d4eee29f1692eb6fa4f5 (cited by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
De minister kan een erfgoedpremie via oproep toekennen. Projecten worden geselecteerd via een preselectieronde met een jury waarna de geselecteerden een premiedossier kunnen indienen.
Enkel onroerend erfgoed dat in zijn totaliteit beschermd is, komt hiervoor in aanmerking.
De erfgoedpremie via oproep wordt berekend op de aanvaardbare kostenraming met toepassing van de premiepercentages, vermeld in onderafdeling 5.
In afwijking van artikel 11.2.1, eerste lid, kunnen energiebesparende maatregelen, beveiligingswerkzaamheden en werken of diensten die opgelegd zijn door andere regelgeving of bijdragen aan de doelstelling, vermeld in de oproep ook in aanmerking komen voor een erfgoedpremie via oproep als dit bepaald is in de oproep en als voldaan is aan de voorwaarden daarin.
```

### flemish-heritage-government-decree-2014 p-f31a7d404c83790e195858ed (context by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
Het saldo van de erfgoedpremie kan, nadat de premienemer daar schriftelijk of via het daarvoor voorziene digitale platform toe verzoekt, worden uitbetaald nadat hij het agentschap in het bezit heeft gesteld van:
1° een eindverslag dat, als dat van toepassing is, de volgende documenten bevat:
a) de werfverslagen;
b) het proces-verbaal van de oplevering, aangevuld met een evaluatief relaas van de wijze waarop de aannemers de werken of diensten hebben uitgevoerd;
c) de resultaten of verslagen van onderzoeken, analyses en controles, uitgevoerd tijdens en na de werken;
d) een vergelijkend fotografisch verslag;
e) een opgave van de ontwerper(s), de hoofdaannemer en de onderaannemers met vermelding van de uitgevoerde werken of diensten en contactgegevens;
f) de richtlijnen voor verder beheer en onderhoud met het oog op de opgelegde toestandsrapporten;
g) de as-builtattesten, vermeld in artikel 4.2.9 van de Vlaamse Codex Ruimtelijke Ordening;
h) een beknopte toelichting bij de uitgevoerde werken of diensten en de verwerkte materialen die niet in het premiedossier opgenomen waren;
i) productfiches van de aangewende materialen die niet in het premiedossier vermeld waren;
2° een afrekening, die volgens post gerelateerd is aan de kostenraming;
3° betalingsbewijzen die aantonen dat de werken of diensten die in aanmerking komen voor de erfgoedpremie volledig betaald zijn.
4° als een aanvullende premie van 10%, als vermeld in artikel 11.2.12, § 1, werd toegekend, een uittreksel van een onderhoudslogboek dat betrekking heeft op de periode tussen de aanvraag en de toekenning van de premie.
In de oproep kan de minister de nadere regels voor de inhoud van de in te dienen documenten bepalen.
Na controle van de ingediende stukken en de uitgevoerde werken of diensten door het agentschap wordt de erfgoedpremie, in geval van akkoord, uitbetaald.
Als de aanvraag tot uitbetaling onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap binnen een termijn van 60 dagen, die ingaat op de dag na de dag waarop de aanvraag tot uitbetaling is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
Als de uitgevoerde werken of diensten niet worden aanvaard, wordt gemeld waarom de uitbetaling wordt geweigerd. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-1b1d244964c072d9c121ce92 (context by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
De opbouw van reserve met de werkingssubsidie, vermeld in artikel 10.1.44 van dit besluit, gebeurt conform artikel 72 van het besluit Vlaamse Codex Overheidsfinanciën van 17 mei 2019.
```

### flemish-heritage-government-decree-2014 p-f4a8fd9f820797d657e666aa (cited by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
Overeenkomstig de door de Vlaamse Regering vastgelegde oproepenkalender en thema's lanceert de minister oproepen als vermeld in artikel 11.2.27. De oproep wordt minstens bekendgemaakt op de website van het agentschap.
De oproep bevat de volgende elementen:
1° het thema, de doelstelling en de doelgroep van de oproep;
2° het totaalbudget en in voorkomend geval, afwijkende premiepercentages;
3° de verdeelwijze van het totaalbudget onder de geselecteerde projecten;
4° de volgende elementen van de aanvraag- en selectieprocedure:
a) de indieningstermijnen voor het preselectie- en premiedossier;
b) de maximale uitvoeringstermijn van het project;
c) het minimumbedrag van de aanvaardbare kostenraming en, in voorkomend geval, het maximumbedrag van de aanvaardbare kostenraming;
d) de deelnemingsvoorwaarden, eventueel aangevuld met bijkomende voorwaarden;
e) de beoordelingscriteria, eventueel aangevuld met bijkomende criteria;
f) de dossiersamenstelling van het preselectiedossier, het premiedossier en de uitbetalingsaanvraag;
g) de selectieprocedure, de samenstelling en de nadere regels over de werking en organisatie van de jury.
```

### flemish-heritage-government-decree-2014 p-1215e3a1308454601fa32964 (context by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
De premienemer dient uiterlijk op de indieningsdatum bepaald in de oproep een preselectiedossier schriftelijk of via het daarvoor voorziene digitale platform in bij het agentschap.
Het preselectiedossier bevat minstens al de volgende elementen:
1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap;
2° een conceptnota waaruit blijkt dat het aanvraagdossier voldoet aan de deelnemingsvoorwaarden en beoordelingscriteria in de oproep;
3° een globale kostenraming;
4° in voorkomend geval, de bijkomende documenten opgesomd in de dossiersamenstelling in de oproep.
Het agentschap gaat na of het preselectiedossier voldoet aan de deelnemingsvoorwaarden. Als niet is voldaan aan de deelnemingsvoorwaarden brengt het agentschap de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
De preselectiedossiers die voldoen aan de deelnemingsvoorwaarden worden conform artikel 11.2.27/4 voor advies voorgelegd aan een jury.
De minister beslist op basis van het juryadvies welke projecten geselecteerd zijn om een premiedossier overeenkomstig artikel 11.2.28 in te dienen. De beslissing vermeldt de eventuele aanbevelingen of opmerkingen per project. Het agentschap brengt, na mededeling door de minister aan de Vlaamse Regering, de aanvragers schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-2177b6017a1ad215767bc56c (context by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
De werken en diensten waarvoor een erfgoedpremie via oproep wordt gevraagd, mogen pas worden gestart na de toekenning van de premie op straffe van verlies ervan.
```

### flemish-heritage-government-decree-2014 p-32fd83054b57e561b74ae892 (cited by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
Een preselectiedossier als vermeld in artikel 11.2.27/5, komt in aanmerking voor een toekenning van een erfgoedpremie via oproep als het voldoet aan de volgende deelnemingsvoorwaarden:
1° het preselectiedossier is tijdig ingediend en bevat de documenten vermeld in artikel 11.2.27/5;
2° het project valt binnen het thema, de doelstelling en de doelgroep van de oproep;
3° het project wordt uitgevoerd binnen de termijn bepaald in de oproep;
4° de aanvaardbare kostenraming is gelijk aan of hoger dan het minimumbedrag bepaald in de oproep.
In de oproep kan de minister de deelnemingsvoorwaarden verduidelijken, of bijkomende voorwaarden opnemen. Hij kan daarvoor eventuele bijkomende bewijsdocumenten bepalen in de dossiersamenstelling die is opgenomen in de oproep, vermeld in artikel 11.2.27/2, tweede lid.
```

### flemish-heritage-government-decree-2014 p-2a3cdafc49a635ea3b7de903 (context by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
De preselectiedossiers, vermeld in artikel 11.2.27/5, die voldoen aan de deelnemingsvoorwaarden worden voor advies voorgelegd aan een jury.
In de oproep bepaalt de minister de nadere regels over de selectieprocedure, de samenstelling, de werking en de organisatie van de jury. De jury bestaat uit erfgoedspecialisten of specialisten over niet-erfgoedgerelateerde aspecten. Minstens de helft van de leden van de jury behoort niet tot het agentschap.
Het advies bevat minstens een evaluatie per preselectiedossier op basis van de beoordelingscriteria en een rangschikking van de projecten.
De jury beoordeelt de preselectiedossiers op basis van minstens de volgende beoordelingscriteria:
1° de kwaliteit van het concept en de visie die aan de basis liggen van het project algemeen en binnen het thema van de oproep;
2° de kwaliteit van de uitvoering;
3° de maatschappelijke meerwaarde die de uitvoering van het project genereert;
4° het duurzame karakter;
5° de voorbeeldfunctie van het project algemeen en binnen het thema van de oproep;
6° de mate waarin het project bijdraagt tot innovatie binnen de onroerenderfgoedzorg;
7° de financiële en organisatorische haalbaarheid van het project.
In de oproep bepaalt de minister het gewicht van de criteria en kan hij criteria verduidelijken of bijkomende criteria opnemen. Hij kan daarvoor eventuele bijkomende bewijsdocumenten bepalen in de dossiersamenstelling in de oproep, vermeld in 11.2.27/2, tweede lid.
```

### flemish-heritage-government-decree-2014 p-87004910a82fcf2a1e863270 (context by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
Er kan voor cultuurgoederen alleen een erfgoedpremie worden toegekend voor het behoud en het beheer ervan en voor werkzaamheden eraan als ze integrerend deel uitmaken van een beschermd monument en uitdrukkelijk zijn opgenomen in een besluit tot definitieve bescherming of in een goedgekeurd beheersplan.
```

### flemish-heritage-government-decree-2014 p-b9ff0c2fda25ee176a8890ea (cited by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
De erfgoedpremie bedraagt 40 % van de aanvaarde kostenraming, exclusief btw.
```

### flemish-heritage-government-decree-2014 p-da82019de8efe7b13f5c36e0 (context by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
De premienemer voert de aangevraagde werken volledig en volgens het goedgekeurde dossier uit. Eventuele wijzigingen moeten vooraf voorgelegd worden aan en goedgekeurd worden door het agentschap.
```

### flemish-heritage-government-decree-2014 p-8a7a49bdc140e03c56767424 (context by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
De minister wijst onder de laureaten een of meerdere winnaars aan van de Onroerenderfgoedprijs. De minister bepaalt in het wedstrijdreglement het aantal winnaars.
De minister kent aan de winnaar, bovenop het bedrag vermeld in artikel 9.1.3, tweede lid, een bedrag toe van 12.500 euro.
```

### flemish-heritage-government-decree-2014 p-d77919e2dd92b0c4e63bd22f (cited by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
Een verhoogde erfgoedpremie van 60% van de aanvaarde kostenraming, exclusief btw, wordt toegekend voor het beheer van of voor werkzaamheden of diensten aan of in:
1° beschermde monumenten die voor een erkende eredienst zijn bestemd. Voor gebouwen van de rooms-katholieke eredienst, met uitzondering van de kathedralen, kan alleen een verhoogde premie toegekend worden als ze in een actueel kerkenbeleidsplan aangewezen zijn voor ander gebruik dan de eredienst in de vorm van valorisatie, medegebruik, neven- of herbestemming;
2° beschermde goederen die eigendom zijn van een gemeente, autonoom gemeentebedrijf, OCMW, welzijnsvereniging of een woonmaatschappij, die een publieksfunctie hebben, tenzij ze in hoofdzaak een commerciële of andere bestemming hebben die economische opbrengsten genereert. Als het gebouw bestemd is voor de eredienst, moet ook voldaan worden aan de voorwaarden, vermeld in punt 1° ;
3° onderwijsgebouwen;
4° als monument beschermde, maalvaardige en voor het publiek ontsloten molens;
5° ZEN-erfgoed als vermeld in een goedgekeurd beheersplan;
6° erkend open erfgoed of onroerend erfgoed dat ontwikkeld wordt tot open erfgoed volgens het ontwikkelingstraject in het beheersplan, vermeld in artikel 8.1.4.
In het eerste lid, 2° wordt verstaan onder publieksfunctie: openstaan voor het publiek of bedoeld zijn voor gemeenschappelijk gebruik, ook al is de toegang beperkt tot een of meer welbepaalde categorieën van personen, met uitzondering van de zones die alleen toegankelijk zijn voor werknemers.
```

### flemish-heritage-government-decree-2014 p-e852d30840138a812c833e22 (context by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
De premienemer dient de aanvraag voor de erfgoedpremie volgens de standaardprocedure schriftelijk of via het daarvoor voorziene digitale platform in bij het agentschap.
Het premiedossier bevat de volgende elementen, als die van toepassing zijn:
1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap;
2° een beschrijving van de huidige staat van het goed;
3° een beschrijving van de geplande handelingen;
4° een motivering van de geplande handelingen, in voorkomend geval met duidelijke verwijzing naar de relevante bepalingen van het goedgekeurde beheersplan of de motivatie waarom een beheersplan niet nodig is;
5° een kostenraming met uitsplitsing per post of een gedetailleerde verwijzing naar de door de minister vastgestelde lijst met forfaitaire werken;
6° bij beschermde monumenten die bestemd zijn voor de rooms-katholieke eredienst: het actuele kerkenbeleidsplan van de gemeente in kwestie;
7° in voorkomend geval, een uittreksel van het onderhoudslogboek, vermeld in artikel 11.2.12, § 1, tweede lid;
8° in het geval, vermeld in artikel 11.2.12, § 2, de statuten van de stichting of de vereniging, een bewijs dat het beheer van het onroerend goed in kwestie schriftelijk eraan is toegewezen voor een periode van minstens vijf jaar en een overzicht van de onroerende goederen in het beheer van de stichting of vereniging.
De minister kan de nadere regels voor de inhoud van het premiedossier bepalen.
```

### flemish-heritage-government-decree-2014 p-642c44062755c9113d630f8b (cited by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
Een premienemer kan voor werken of diensten waarvoor een erfgoedpremie wordt aangevraagd een beroep doen op gespecialiseerde opleidingscentra of instellingen die zorgen voor de opleiding of tewerkstelling van werkzoekenden. De erfgoedpremie wordt in dat geval bepaald op basis van de bedragen vermeld in de door de minister vastgestelde lijst met forfaitaire werkzaamheden, of wordt berekend op basis van de aankoopprijs van materialen of de huurprijs van toestellen en stellingen.
```

### flemish-heritage-government-decree-2014 p-7325e8e5d016e5634481ffb2 (cited by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
§ 1. Een aanvullende premie van 10% van de aanvaarde kostenraming, exclusief btw, wordt toegekend als het goed, waarvoor de premie wordt aangevraagd, gedurende de periode van zes jaar voor de aanvraag en de periode tussen de aanvraag en de toekenning van de premie, aantoonbaar consequent en kwaliteitsvol is onderhouden.
De premienemer voegt daarvoor bij de aanvraag een uittreksel van een onderhoudslogboek dat betrekking heeft op de periode van zes jaar die voorafgaat aan de aanvraag.
```

### flemish-heritage-government-decree-2014 p-01d03c028596980b0e05e7b0 (cited by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
§ 2. Een aanvullende premie van 10% van de aanvaarde kostenraming, exclusief btw, wordt toegekend voor werken of diensten aan beschermde goederen of erfgoedlandschappen:
1° die uitgevoerd worden door of in opdracht van een stichting of vereniging met rechtspersoonlijkheid die het herstel en beheer van beschermde goederen of erfgoedlandschappen tot doel heeft;
2° waarvan minstens de helft van de gebouwde onroerende goederen in het beheer van die stichting of vereniging met rechtspersoonlijkheid beschermd is;
3° en waarbij het beheer over de onroerende goederen in kwestie voor een periode van minstens vijf jaar schriftelijk is toegewezen aan die stichting of vereniging met rechtspersoonlijkheid .
```

### flemish-heritage-government-decree-2014 p-24554707c56825446098b599 (cited by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
§ 3. Een premie van 20% van de aanvaarde kostenraming, exclusief btw, wordt toegekend voor werken of diensten die gericht zijn op een verbeterde inhoudelijke of fysieke ontsluiting van het erkende open erfgoed of het onroerend erfgoed dat ontwikkeld wordt tot open erfgoed, op voorwaarde dat het gaat om ingrepen aan de locatie zelf en in de mate dat het eindproduct een fysiek en permanent karakter heeft.
```

### flemish-heritage-government-decree-2014 p-c365593bfe7aae58948ea4f0 (context by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
De premienemer voert de werken of diensten volledig en volgens het goedgekeurde dossier uit. Eventuele wijzigingen moeten vooraf voorgelegd worden aan en goedgekeurd worden door het agentschap.
```

### flemish-heritage-government-decree-2014 p-fedab75a910afb93fca6aec5 (context by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
Een aanvraag van een erfgoedpremie voor het beheer van of voor werkzaamheden aan een orgel kan alleen in overweging worden genomen als de voorgestelde werken of diensten passen in een duidelijk bestemmings- of herbestemmingsplan voor het gebouw waarin het orgel zich bevindt. Bovendien moet de aanvrager aantonen dat het orgel op regelmatige basis zal worden bespeeld.
Alleen werken of diensten die gericht zijn op het opnieuw bespeelbaar maken of het bespeelbaar houden van het orgel komen in aanmerking voor een erfgoedpremie.
Werken of diensten aan een orgel dat dateert van na de Eerste Wereldoorlog komen niet in aanmerking voor een erfgoedpremie, tenzij het orgel zich in een beschermd monument bevindt en expliciet vermeld wordt in het besluit tot definitieve bescherming of in het goedgekeurde beheersplan.
```

### flemish-heritage-decree-2013 p-1b566d6c40db3b1ec5fca8f6 (context by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
Iedereen die voor eigen rekening of als tussenpersoon een beschermd goed verkoopt, verhuurt voor meer dan negen jaar, inbrengt in een vennootschap, een erfpacht of een opstalrecht vestigt of overdraagt of op andere wijze de eigendomsoverdracht met een vergeldend karakter van het goed bewerkstelligt, vermeldt in de hieraan verbonden publiciteit dat het onroerend goed beschermd is en de rechtsgevolgen die aan de bescherming verbonden zijn.
De Vlaamse Regering kan de nadere regels vaststellen voor de vorm en de modaliteiten van de vermeldingen in de publiciteit en voor de vrijstelling van deze bepalingen voor bepaalde vormen van publiciteit.
```

### flemish-heritage-decree-2013 p-c5908b76ff9c36840f2f3371 (cited by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
De premies van het Vlaamse Gewest bedragen minstens 40% van de kostprijs van de voor financiële ondersteuning in aanmerking komende beheersmaatregelen, werkzaamheden of diensten aan of in beschermde goederen en erfgoedlandschappen.
De Vlaamse Regering bepaalt de nadere regels hiervoor en bepaalt de gevallen waarin een verhoogd premiepercentage of een aanvullende premie kan toegekend worden.
```

### flemish-heritage-decree-2013 p-940f1cd9c5643c81d8c38e83 (context by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
De bekrachtiging van een archeologienota of een nota overeenkomstig de bepalingen die golden voor de datum van de inwerkingtreding van dit artikel, wordt gelijkgesteld met een aktename van een gemelde archeologienota of nota.
```

### flemish-heritage-government-decree-2014 p-ceb0692427a7f212f24e3c8b (context by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
...
```

