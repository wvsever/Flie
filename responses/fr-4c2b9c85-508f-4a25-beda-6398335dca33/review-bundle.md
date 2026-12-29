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
  "seconds": 17.6,
  "detail": "run by the remote factory executor at 838e7c1a5e4e3b09f39ffc0ed1af35f2f7b16394"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 11.2,
  "detail": "run by the remote factory executor at 838e7c1a5e4e3b09f39ffc0ed1af35f2f7b16394"
 }
]
```

## lk-4d57f015-b827-4c2c-b7fa-37762747843c

- inputSha256: `9a03313c845996ed3c56f51b8d5f3bc9202c734d6f5d3cabc6ba7a018f5a6fe8`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-1c7ab48c45bf2c17af9af3d6 (context), employment-contracts-act-1978-recopy-2026-12/p-919e14292599ce4d64ae846b (cited), employment-contracts-act-1978-recopy-2026-12/p-47cdaeaaee240bbd957b2d1d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4d57f015-b827-4c2c-b7fa-37762747843c","kind":"reference","title":"Training plan for temporary unemployment: form and content to be set by the King (entry into force undetermined)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-919e14292599ce4d64ae846b","quote":"De Koning bepaalt de vorm en de inhoud van het opleidingsplan"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-919e14292599ce4d64ae846b","quote":"(1)<Ingevoegd bij W 2012-12-27/06, art. 48, 077; Inwerkingtreding : onbepaald >"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-919e14292599ce4d64ae846b","quote":"bedoeld in de artikelen 49, § 2, tweede lid, 50, vierde lid, en 51, § 3quater, tweede lid"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-919e14292599ce4d64ae846b","quote":"evenals de nadere regelen van de bewaring of de verzending ervan aan de Rijksdienst voor Arbeidsvoorziening."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-919e14292599ce4d64ae846b","quote":"De Koning bepaalt het type van opleidingen die moeten verleend worden in uitvoering van het opleidingsplan."}],"actor":{"text":"The King.","evidenceIds":["e1"]},"action":{"text":"Sets the form and content of the training plan referred to in art. 49, § 2, second paragraph, art. 50, fourth paragraph, and art. 51, § 3quater, second paragraph, of the Act, and the rules for keeping it or sending it to the RVA (first paragraph); sets the types of training to be given under the plan (second paragraph).","evidenceIds":["e1","e3","e4","e5"]},"timing":[{"text":"Inserted by art. 48 of the Act of 27 December 2012; the archived consolidated text gives its entry into force as 'onbepaald' (undetermined). That annotation is Justel's navigation note, not the commencement clause itself; the Act of 27 December 2012 is not archived, so its commencement provision and any royal decree bringing art. 51ter into force were not read and remain unknown.","evidenceIds":["e2"]}],"limitations":["Research package rq-c40633f1c74f5c00fb08d289bf0d25dd; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted.","On the archived text art. 51ter is not shown as in force; no current training-plan duty is inferred from it and there is nothing to model until a commencement instrument is found.","No executable rule; empty collections do not imply absence.","LR5 improvement 2026-12-16: The action now quotes the storage or transmission clause, the second paragraph (types of training) and the exact cross-references (art. 49, § 2, second paragraph; art. 50, fourth paragraph; art. 51, § 3quater, second paragraph); the timing now says the Justel annotation is not the commencement clause and that the Act of 27 December 2012 is not archived. Not-in-force status unchanged.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a

- inputSha256: `773de346a7becdcc13d29906d0f2d1532d73d6c5e8f341586ffcaf8349e00a16`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-919e14292599ce4d64ae846b (context), employment-contracts-act-1978-recopy-2026-12/p-47cdaeaaee240bbd957b2d1d (cited), employment-contracts-act-1978-recopy-2026-12/p-c36be5b4828df968126626c8 (cited), employment-contracts-act-1978-recopy-2026-12/p-cf00da17e5ab15ff1222d893 (context), employment-contracts-act-1978-recopy-2026-12/p-4929ab6f3cc6f96fe9876bd5 (cited), employment-contracts-act-1978-recopy-2026-12/p-5fb8367692d17969307336fd (context), employment-contracts-act-1978-recopy-2026-12/p-b64de2e2abb64cbfdcdd3d87 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a","kind":"exception","title":"No employer guaranteed wage for a new non-occupational incapacity arising during adapted or other work under art. 100 § 2 of the health insurance law","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-47cdaeaaee240bbd957b2d1d","quote":"van een aangepast of ander werk met toepassing van artikel 100, § 2, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994, geen loon ten laste van de werkgever"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4929ab6f3cc6f96fe9876bd5","quote":"geen loon ten laste van de werkgever in geval van arbeidsongeschiktheid wegens een ziekte die geen beroepsziekte is, die is opgetreden tijdens deze periode"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4929ab6f3cc6f96fe9876bd5","quote":"(3)<W 2025-12-19/20, art. 41, 118; Inwerkingtreding : 01-01-2026>"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c36be5b4828df968126626c8","quote":"<W 2025-12-19/20, art. 40, 118; Inwerkingtreding : 01-01-2026>"},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4929ab6f3cc6f96fe9876bd5","quote":"<W 2025-12-19/20, art. 41, 118; Inwerkingtreding : 01-01-2026>"}],"actor":{"text":"Employer of a manual worker (art. 52 § 5) or white-collar employee (art. 73/1) performing adapted or other work with the authorisation provided by art. 100 § 2 of the coordinated health insurance law of 14 July 1994.","evidenceIds":["e1","e2"]},"action":{"text":"Owes no guaranteed wage for an incapacity due to non-occupational illness or a non-work accident that arises during the period of adapted or other work.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The new incapacity arises during the period in which the adapted or other work is performed.","evidenceIds":["e1","e2"]}],"timing":[{"text":"The wording 'tijdens de periode van uitvoering' in article 73/1 was introduced by the Act of 19 December 2025, art. 41, in force 1 January 2026.","evidenceIds":["e3"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Articles 52, paragraph 5, and 73/1. Who pays instead (the health insurer) is not stated in this source. Article 100 § 2 of the 1994 law was not read.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Register entry, 10 December 2026: REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) was added because it concerns guaranteed wage during adapted work, which is part of the employment and payroll scope of that entry, as for the other propositions on this Act. No claim or quote changed.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e4","e5"],"note":"Start of the wording quoted in this record (arts. 52, § 5, and 73/1). An earlier wording applied before this date. The federal employment service (FOD WASO, news page on the return-to-work policy from 1 January 2026, read on 24 December 2026) says that the current rule applies to incapacities that occur from 1 January 2026, and that before it the exclusion was limited to the first twenty weeks of the partial return to work. The Act of 19 December 2025 itself is not archived, so this first-application rule is not verified in the law."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5b514011-09c9-4b8e-8e58-e2212c7bf322

- inputSha256: `096a2310e3fe67c56f982de1fdafb722cb737e94024bd178b513fb24a4cb1417`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-1f9b13dc7d9fba9deffcaef5 (context), employment-contracts-act-1978-recopy-2026-12/p-24cc75b0a494051994f30f12 (cited), employment-contracts-act-1978-recopy-2026-12/p-e882fa7a412059bcaf4a9a7e (cited), employment-contracts-act-1978-recopy-2026-12/p-3d86d545d956b35cea9d92d8 (context), employment-contracts-act-1978-recopy-2026-12/p-69a0e5d305a2c00bac81c0b8 (context), employment-contracts-act-1978-recopy-2026-12/p-7a62843a44a9ded1d72190ce (cited), employment-contracts-act-1978-recopy-2026-12/p-7d3c2487f6875f55b6d04330 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5b514011-09c9-4b8e-8e58-e2212c7bf322","kind":"obligation","title":"Adoption leave: at most six weeks per adoptive parent plus extra weeks recorded separately, written notice one month ahead, start within two months and protection against dismissal (Employment Contracts Act, art. 30ter, wording since 10 November 2022)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-24cc75b0a494051994f30f12","quote":"recht op een adoptieverlof gedurende een aaneengesloten periode van maximum zes weken"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-24cc75b0a494051994f30f12","quote":"moet dit verlof een aanvang nemen binnen twee maanden volgend op de inschrijving van het kind"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-24cc75b0a494051994f30f12","quote":"dient zijn werkgever ten minste één maand vóór de opname van het verlof hiervan schriftelijk op de hoogte te brengen."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e882fa7a412059bcaf4a9a7e","quote":"gedurende een periode die ingaat twee maanden vóór de opname van dit verlof en eindigt één maand na het einde ervan"},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e882fa7a412059bcaf4a9a7e","quote":"wordt deze niet-hernieuwing geacht verband te houden met de opname van het adoptieverlof."},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-24cc75b0a494051994f30f12","quote":"De maximumduur van het adoptieverlof wordt verdubbeld wanneer het kind getroffen is door een lichamelijke of geestelijke ongeschiktheid van ten minste 66 pct"},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-24cc75b0a494051994f30f12","quote":"De maximumduur van het adoptieverlof wordt met twee weken per adoptieouder verlengd bij de gelijktijdige adoptie van meerdere minderjarige kinderen."},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e882fa7a412059bcaf4a9a7e","quote":"zal de werkgever aan de werknemer een forfaitaire vergoeding betalen die gelijk is aan het brutoloon voor drie maanden."},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-24cc75b0a494051994f30f12","quote":"Tijdens het adoptieverlof geniet de werknemer een uitkering, waarvan het bedrag wordt bepaald door de Koning, en die de werknemer wordt uitbetaald in het raam van de verzekering voor geneeskundige verzorging en uitkeringen."},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-24cc75b0a494051994f30f12","quote":"Niettemin, in geval van een interlandelijke adoptie, kan het adoptieverlof al een aanvang nemen vanaf de dag na de goedkeuring van de beslissing door de bevoegde centrale autoriteit van de gemeenschap om het kind aan de adoptant toe te vertrouwen"},{"id":"e11","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-24cc75b0a494051994f30f12","quote":"teneinde het kind op te halen in de Staat van herkomst met het oog op zijn daadwerkelijke onthaal in het gezin."},{"id":"e12","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-24cc75b0a494051994f30f12","quote":"Deze termijn kan in overeenstemming tussen de werkgever en de werknemer worden ingekort."},{"id":"e13","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-24cc75b0a494051994f30f12","quote":"De Koning kan evenwel bepalen dat de werknemer voor een gedeelte van het adoptieverlof zijn recht op loon blijft behouden ten laste van de werkgever."},{"id":"e14","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-24cc75b0a494051994f30f12","quote":"Indien de werknemer ervoor kiest om niet het toegestane maximum aantal weken adoptieverlof op te nemen, dient het verlof ten minste een week of een veelvoud van een week te bedragen."},{"id":"e15","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-24cc75b0a494051994f30f12","quote":"De kennisgeving gebeurt door middel van een aangetekend schrijven of door overhandiging van een geschrift, waarvan het duplicaat voor ontvangst wordt ondertekend door de werkgever. De kennisgeving dient de begin- en einddatum van het adoptieverlof te vermelden."},{"id":"e16","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-24cc75b0a494051994f30f12","quote":"dient uiterlijk op het ogenblik waarop het adoptieverlof ingaat, aan de werkgever de documenten te verstrekken ter staving van de gebeurtenis die het recht op adoptieverlof doet ontstaan."},{"id":"e17","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e882fa7a412059bcaf4a9a7e","quote":"moet de werkgever aan de werknemer een forfaitaire vergoeding betalen gelijk aan het [6 brutoloon voor zes maanden]6"},{"id":"e18","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e882fa7a412059bcaf4a9a7e","quote":"De werkgever dient te bewijzen dat de niet-hernieuwing van de betrokken arbeidsovereenkomst vreemd is aan de opname van het adoptieverlof."},{"id":"e19","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e882fa7a412059bcaf4a9a7e","quote":"behalve om redenen die vreemd zijn aan de opname van het adoptieverlof.\nDe werkgever dient te bewijzen dat zulke redenen voorhanden zijn."},{"id":"e20","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e882fa7a412059bcaf4a9a7e","quote":"Op verzoek van de werknemer stelt de werkgever hem schriftelijk in kennis van de redenen voor de niet-hernieuwing."},{"id":"e21","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e882fa7a412059bcaf4a9a7e","quote":"Voor de toepassing van deze paragraaf wordt de gebruiker van een uitzendkracht beschouwd als de werkgever."},{"id":"e22","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e882fa7a412059bcaf4a9a7e","quote":"onverminderd de vergoedingen verschuldigd in geval van verbreking van de arbeidsovereenkomst.\nDeze vergoeding mag evenwel niet worden samen genoten met andere vergoedingen die zijn bepaald in het kader van een bijzondere beschermingsprocedure tegen ontslag."},{"id":"e23","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7a62843a44a9ded1d72190ce","quote":"Bij ontstentenis van een werknemer bedoeld in het [3 eerste lid]3, komt datzelfde recht toe aan de werknemer die op het ogenblik van geboorte :"},{"id":"e24","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7a62843a44a9ded1d72190ce","quote":"wettelijk samenwoont met diegene ten aanzien van wie de afstamming vaststaat en bij wie het kind zijn hoofdverblijfplaats heeft"},{"id":"e25","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7a62843a44a9ded1d72190ce","quote":"sedert een onafgebroken periode van drie jaar voorafgaand aan de geboorte op permanente en affectieve wijze samenwoont met diegene ten aanzien van wie de afstamming vaststaat en bij wie het kind zijn hoofdverblijfplaats heeft"},{"id":"e26","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7a62843a44a9ded1d72190ce","quote":"Het recht op [4 geboorteverlof]4, dat wordt geopend door het [3 derde lid]3, wordt, in voorkomend geval, in mindering gebracht van het recht op adoptieverlof, zoals bedoeld in artikel 30ter."},{"id":"e27","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7a62843a44a9ded1d72190ce","quote":"Het recht op vijftien dagen geboorteverlof, zoals bedoeld in het eerste lid, wordt opgetrokken tot twintig dagen voor de geboortes die plaatsvinden vanaf 1 januari 2023."},{"id":"e28","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-24cc75b0a494051994f30f12","quote":"Met betrekking tot de interlandelijke adoptie kan de Koning bepalen in welke gevallen en onder welke voorwaarden en nadere regels er kan worden afgeweken van het aaneengesloten karakter van het adoptieverlof"},{"id":"e29","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e882fa7a412059bcaf4a9a7e","quote":"(6)<W 2022-10-07/08, art. 8, 104; Inwerkingtreding : 10-11-2022>"}],"actor":{"text":"Employee welcoming a minor child through adoption.","evidenceIds":["e1"]},"action":{"text":"May take continuous adoption leave (subject to the exceptions below), notifying the employer in writing at least one month ahead (employer and employee may agree on a shorter period) with start and end dates. During the leave the worker receives a health-insurance benefit, except for any part for which the King keeps the right to wages at the employer's expense (art. 30ter, § 2; see the exception and the limitations). During the protected period the employer may not act to end the contract unilaterally, except for reasons unrelated to the leave, which the employer must prove.","evidenceIds":["e1","e3","e4","e9","e12","e13","e15","e19"]},"conditions":[{"text":"The notice is given by registered letter or by handing over a document whose duplicate the employer signs for receipt; at the latest when the leave starts, the worker gives the employer the documents proving the event that gives the right to the leave (art. 30ter, § 3).","evidenceIds":["e15","e16"]}],"exceptions":[{"text":"Non-renewal of a fixed-term or agency contract after notice is presumed linked to the leave; unless the employer proves that it is unrelated, the employer pays a lump sum of three months' gross pay, and the employer states the reasons in writing at the worker's request. For an agency worker the user undertaking counts as the employer for this rule (art. 30ter, § 5).","evidenceIds":["e5","e8","e18","e20","e21"]},{"text":"The benefit does not necessarily cover the whole leave: the King may decide that the worker keeps the right to wages for part of the leave at the employer's expense (art. 30ter, § 2, second paragraph).","evidenceIds":["e13"]},{"text":"Birth leave to which the worker was entitled as co-parent is deducted from the adoption leave (art. 30, § 2). This concerns the worker without legal parentage who had the right to birth leave (twenty days for births from 1 January 2023) because, at the birth, he or she was the legal cohabitant of the child's legal parent, or had lived with that parent for three years without interruption, the child having its main residence with that parent. The birth leave of a worker whose own legal parentage was established is not covered by this deduction.","evidenceIds":["e23","e24","e25","e26","e27"]},{"text":"For intercountry adoption the King may allow the leave to be taken in separate periods (art. 30ter, § 1/1, third paragraph).","evidenceIds":["e28"]}],"timing":[{"text":"Start within two months after the child's registration in the population or aliens register as part of the employee's family; protection from two months before until one month after the leave.","evidenceIds":["e2","e4"]},{"text":"Intercountry adoption: the leave may already start from the day after the competent central authority of the community approves the decision to entrust the child to the adopter, in order to collect the child in the State of origin.","evidenceIds":["e10","e11"]}],"quantities":[{"text":"Basic maximum of six weeks per adoptive parent. The maximum is doubled for a child with a physical or mental incapacity of at least 66% or enough points on the medico-social scale (see limitations); two weeks are added per adoptive parent for the simultaneous adoption of several minor children. The extra weeks for the adoptive parents together are recorded separately: four until 31 December 2026 (lk-34226886-e6d5-4ec7-bbdb-fc7ab95d92ac), five from 1 January 2027 (lk-d8b37195-10c2-4f59-8811-711cb7d0f863). Birth leave taken as co-parent without legal parentage is deducted (see the exceptions).","evidenceIds":["e1","e6","e7","e26"]},{"text":"A worker who does not take the maximum number of weeks takes at least one week or a multiple of a week.","evidenceIds":["e14"]},{"text":"Dismissal during the protected period without a reason unrelated to the leave: a lump sum of six months' gross pay, on top of the indemnities for ending the contract but not combined with those of another special dismissal protection (art. 30ter, § 4).","evidenceIds":["e17","e22"]}],"limitations":["Read in the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts, updated to 15 June 2026; later amendments and implementing royal decrees were not checked.","Wages paid by the employer during the leave: reported by secondary sources, not verified in the archive: the FOD WASO page on adoption leave (read on its website on 24 December 2026) states that the worker keeps the normal wage at the employer's expense during the first three calendar days and that a health-insurance benefit is paid for the rest; it lists a royal decree of 21 September 2004 on that wage. That royal decree is not archived and was not read. An employer must therefore check this duty before treating the whole leave as paid by health insurance.","The doubling also applies on the medico-social scale criteria (at least 4 points in pillar 1 or 9 points in all three pillars), not only at 66% incapacity.","Art. 30, § 2, does not say how days of birth leave are converted into weeks of adoption leave; that is not settled here. Whether a royal decree allows separate periods for intercountry adoption was not checked.","Split on 25 December 2026 from lk-2faf3176-51fd-49de-aea1-860f1411fcf1; this record states only the rules of the leave apart from the number of extra weeks.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-10","evidenceIds":["e29"],"note":"Latest start among the parts stated: the six-month compensation of § 4 and § 5 on contracts that are not renewed apply since 10 November 2022. The other quoted parts are older; the birth leave of twenty days applies to births from 1 January 2023."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-2faf3176-51fd-49de-aea1-860f1411fcf1","evidenceIds":["e1"],"note":"Successor for the rules of the leave apart from the number of extra weeks."}]}
```

## lk-5d00c73c-8c45-4903-be37-16048a905d2f

- inputSha256: `37aa633f92b235c16cdcb3026589a745e4a1e4299844ef57398ec76c0a249e2d`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-3e9e65a1d5f3dc52f3c5ac84 (context), employment-contracts-act-1978-recopy-2026-12/p-971537648acec870271398cf (cited), employment-contracts-act-1978-recopy-2026-12/p-5dc92cbe5924a21c544a3228 (context), employment-contracts-act-1978-recopy-2026-12/p-d566ab74640364c4563b2dd7 (context), employment-contracts-act-1978-recopy-2026-12/p-22401e8e653174c47d871eb1 (cited), employment-contracts-act-1978-recopy-2026-12/p-c7fb7a14aca5f997617936e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5d00c73c-8c45-4903-be37-16048a905d2f","kind":"financial","title":"Supplement on top of unemployment benefit for each day a white-collar employee does not work under art. 77/4: amount set by the collective agreement or company plan, at least equal to the comparator supplement, and at least EUR 5 a day where no collective agreement fixes it, unless the Commission granted a derogation","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-971537648acec870271398cf","quote":"De werkgever is ertoe gehouden om voor elke dag waarop niet wordt gewerkt in toepassing van dit artikel een supplement te betalen bovenop de werkloosheidsuitkeringen verschuldigd aan de bediende wegens schorsing van de uitvoering van de overeenkomst."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-971537648acec870271398cf","quote":"Dit supplement is minstens gelijkwaardig aan het supplement toegekend aan de werklieden van dezelfde werkgever"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-971537648acec870271398cf","quote":"wordt het minimumbedrag van het supplement vastgelegd op 5 euro per dag waarop niet wordt gewerkt in toepassing van dit hoofdstuk"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-971537648acec870271398cf","quote":"In afwijking van het eerste lid kan de betaling van dit supplement ten laste worden gelegd van het Fonds voor Bestaanszekerheid door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-971537648acec870271398cf","quote":"De werkgever moet aan de bediende minstens het dubbele betalen van het minimumbedrag van het supplement bedoeld in het vijfde lid voor elke werkloosheidsdag"},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-971537648acec870271398cf","quote":"(3)<W 2012-12-27/06, art. 49, 077; Inwerkingtreding : onbepaald >"},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-22401e8e653174c47d871eb1","quote":"(1)<Ingevoegd bij W 2012-12-27/06, art. 50, 077; Inwerkingtreding : onbepaald >"},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-971537648acec870271398cf","quote":"Het bedrag van dit supplement wordt vastgesteld door de collectieve arbeidsovereenkomst overeenkomstig de wet van 5 december 1968"},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-971537648acec870271398cf","quote":"of door het ondernemingsplan zoals voorzien in afdeling 1 van dit hoofdstuk."},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-971537648acec870271398cf","quote":"die genieten van werkloosheidsuitkeringen in geval van schorsing van de uitvoering van de overeenkomst in toepassing van artikel 51"},{"id":"e11","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-971537648acec870271398cf","quote":"aan het supplement voorzien door de collectieve arbeidsovereenkomst gesloten in het paritair orgaan waaronder de werkgever zou ressorteren indien hij werklieden zou tewerkstellen of, bij ontstentenis van dergelijke collectieve overeenkomst, aan het minimumbedrag voorzien door of krachtens dit artikel 51."},{"id":"e12","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-971537648acec870271398cf","quote":"Bij ontstentenis van een collectieve arbeidsovereenkomst zoals bedoeld in het derde lid, wordt het minimumbedrag van het supplement vastgelegd op 5 euro per dag waarop niet wordt gewerkt in toepassing van dit hoofdstuk"},{"id":"e13","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-971537648acec870271398cf","quote":"behalve in geval van afwijking toegestaan overeenkomstig artikel 77/1, § 6, door de Commissie bedoeld in artikel 77/1"},{"id":"e14","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-971537648acec870271398cf","quote":"(1)<Ingevoegd bij W 2011-04-12/05, art. 21, 071; Inwerkingtreding : 01-01-2012>"}],"actor":{"text":"Employer applying the white-collar economic suspension scheme of art. 77/4.","evidenceIds":["e1"]},"action":{"text":"Pays the employee a supplement on top of the unemployment benefit for every day not worked under art. 77/4 (§ 7, first paragraph).","evidenceIds":["e1"]},"conditions":[{"text":"The amount is set by the collective agreement concluded under the Act of 5 December 1968 or by the company plan of section 1 (art. 77/1) (§ 7, third paragraph).","evidenceIds":["e8","e9"]},{"text":"The supplement is at least equivalent to the supplement granted to the same employer's manual workers who receive unemployment benefits for suspension under art. 51 (economic unemployment of manual workers); failing such manual workers, to the supplement of the collective agreement of the joint body the employer would fall under if it employed manual workers; failing such an agreement, to the minimum amount set by or under art. 51 (§ 7, fourth paragraph).","evidenceIds":["e2","e10","e11"]}],"exceptions":[{"text":"A collective agreement made generally binding by the King may charge the payment of the supplement to the subsistence-security fund instead of the employer (§ 7, second paragraph).","evidenceIds":["e4"]},{"text":"The EUR 5 minimum does not apply where the 'Company plans' Commission of art. 77/1, § 3 granted a derogation under art. 77/1, § 6 (conditions and the EUR 2 floor in lk-1120c6a4-ad18-41d1-8c4e-78cfacd00fef).","evidenceIds":["e13"]}],"timing":[{"text":"§ 7 in its current wording in force since 1 January 2012 (art. 77/4 inserted by art. 21 of the Act of 12 April 2011).","evidenceIds":["e14"]},{"text":"Not in force on the archived text: the sixth paragraph of § 7 (at least double the minimum for each unemployment day on which the employee had no right to training under the art. 77/8 training plan) and art. 77/8 itself were inserted by the Act of 27 December 2012 with entry into force 'onbepaald' (undetermined). They are not part of the operative rule of this record; their commencement instrument was not found.","evidenceIds":["e5","e6","e7"]}],"quantities":[{"text":"Minimum EUR 5 per day not worked under this chapter wherever no collective agreement as referred to in the third paragraph fixes the amount, so also where the amount rests only on a company plan, unless the Commission granted an art. 77/1, § 6 derogation (§ 7, fifth paragraph).","evidenceIds":["e3","e12"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Article 77/4, § 7 (and art. 77/8 for the not-in-force sixth paragraph). Applicable sector or company supplements (e.g. PC 200 or the agreements of the joint body for manual workers) were not read. This supplement is separate from the supplement of art. 29 of the Act (lk-ac81ed72-edfd-432d-9177-a8d669016410), which art. 29 grants 'onverminderd' (without prejudice to) the art. 77/4, § 7 supplement; the two are not conflated here.","No later amendment of § 7 than the Act of 27 December 2012 appears in the archived consolidated text (updated to 15 June 2026). No executable rule; empty collections do not imply absence.","LR5 improvement 2026-12-16: Conditions now quote § 7, third and fourth paragraphs; the EUR 5 quantity states its trigger and the art. 77/1, § 6 derogation; the doubling rule moved to timing as not in force; the art. 29 supplement is cross-referenced as separate.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-01-01","evidenceIds":["e14"],"note":"Art. 77/4, § 7, of the Act of 3 July 1978 was inserted by art. 21 of the Act of 12 April 2011, in force 1 January 2012, and the parts stated show no later amendment in the archived text. The sixth paragraph (double supplement) has an undetermined start and is stated in the record as not in force."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-60c39269-9105-4655-8fa2-7c9115176ab7

- inputSha256: `7b9af9ae335fd06b83601862d91aab1351c37103597b998d9320eea2a5f1d45b`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-826cfc99f86c22d016abd69d (context), employment-contracts-act-1978-recopy-2026-12/p-1bad7f3e93cce66c3928c49a (cited), employment-contracts-act-1978-recopy-2026-12/p-ee8b2d0f85d835fb8bffbe51 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-60c39269-9105-4655-8fa2-7c9115176ab7","kind":"deadline","title":"Employee may reclaim a transferred mobile number within one month after the contract ends","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1bad7f3e93cce66c3928c49a","quote":"binnen de termijn van een maand vanaf de datum van beëindiging van de overeenkomst"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1bad7f3e93cce66c3928c49a","quote":"dient de werknemer zijn verzoek schriftelijk en met vermelding van de datum in te dienen."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1bad7f3e93cce66c3928c49a","quote":"De werkgever kan de teruggave van het gebruiksrecht niet weigeren"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1bad7f3e93cce66c3928c49a","quote":"(1)<Ingevoegd bij W 2023-12-18/08, art. 2, 115; Inwerkingtreding : 01-01-2024>"},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1bad7f3e93cce66c3928c49a","quote":"<Ingevoegd bij W 2023-12-18/08, art. 2, 115; Inwerkingtreding : 01-01-2024>"}],"actor":{"text":"Employee who owned a mobile number before the contract and transferred it to the employer.","evidenceIds":["e1"]},"action":{"text":"May request the right of use back in writing, dated; the employer cannot refuse a compliant request.","evidenceIds":["e2","e3"]},"timing":[{"text":"Within one month from the end of the contract; article in force 1 January 2024.","evidenceIds":["e1","e4"]}],"limitations":["Research package rq-db5a08697a82ca50b51bb98d1b9cf0a0; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted.","Not construction-specific.","No executable rule; empty collections do not imply absence.","Register entry, 10 December 2026: REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) was added because it concerns the return of a mobile number when an employment contract ends, part of the employment and payroll scope of that entry, as for the other propositions on this Act. No claim or quote changed.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e5"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 21/1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-62bd095c-85dd-47b5-8420-9925fd0d1aea

- inputSha256: `c462eab08a7dc43aabdb365b181bc951f36de56476b96c83c45c4efb2cd43c05`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-919e14292599ce4d64ae846b (context), employment-contracts-act-1978-recopy-2026-12/p-47cdaeaaee240bbd957b2d1d (cited), employment-contracts-act-1978-recopy-2026-12/p-c36be5b4828df968126626c8 (context), employment-contracts-act-1978-recopy-2026-12/p-b64de2e2abb64cbfdcdd3d87 (context), employment-contracts-act-1978-recopy-2026-12/p-4a18524815897c8c2593e09a (cited), employment-contracts-act-1978-recopy-2026-12/p-c9d6654cfd0e261e05ff81ee (context), employment-contracts-act-1978-recopy-2026-12/p-afab4b4a0761b5a329647668 (context), employment-contracts-act-1978-recopy-2026-12/p-de9fd65be2fb90befd11ddbb (cited), employment-contracts-act-1978-recopy-2026-12/p-9206c05e2de15eb75ff2a5ee (context)

```json
{"schemaVersion":"1.2.0","id":"lk-62bd095c-85dd-47b5-8420-9925fd0d1aea","kind":"financial","title":"Employer may recover guaranteed wage and social contributions from a liable third party","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-47cdaeaaee240bbd957b2d1d","quote":"De werkgever kan tegen derden die aansprakelijk zijn voor het in § 1 bedoelde ongeval, een rechtsvordering instellen tot terugbetaling van het loon dat aan het slachtoffer werd betaald"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4a18524815897c8c2593e09a","quote":"De werkgever kan tegen derden die aansprakelijk zijn voor de in § 1 bedoelde ongeval of ziekte een rechtsvordering instellen"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-de9fd65be2fb90befd11ddbb","quote":"Inwerkingtreding : 1 september 1978"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4a18524815897c8c2593e09a","quote":"In geval van arbeidsongeschiktheid wegens een arbeidsongeval, een ongeval op de weg naar of van het werk, of een beroepsziekte, heeft de werkman recht op het normaal loon gedurende een periode van zeven dagen"}],"actor":{"text":"Employer that paid guaranteed wage to a manual worker after an accident (art. 52) or after a work accident, an accident on the way to or from work or an occupational disease (art. 54).","evidenceIds":["e1","e2","e4"]},"action":{"text":"May bring a claim against the liable third party for repayment of the wage paid and the social contributions owed by law or by individual or collective agreement.","evidenceIds":["e1","e2"]},"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Articles 52, paragraph 4, and 54, paragraph 4. A right of action, not an obligation; litigation rules not read.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) covers this record because it concerns guaranteed wage paid after an accident.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1978-09-01","evidenceIds":["e3"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 52, Art. 54."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-68e8d040-21b7-464c-b9c0-e6c40f7a9f58

- inputSha256: `99b587e91d6858a012b04ed0cb125343e4ad72ea8e0deef272a8a59e821471ea`
- dependencyDigests: `{"lk-23bf0453-8653-4058-b393-280b2ea1fd70": "74fdee6a014a5906ab1a9b68d209629844f898dd42de686bd2883a6922daaec2", "lk-d6e95897-1f31-42c3-99bd-bbf5ae561dfe": "615db575b3fd19736af5cd6817a9a34cc35dc8ac4d532093fff6f5b99e86ff20"}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-25e94b8840417e58ae3334f7 (context), employment-contracts-act-1978-recopy-2026-12/p-3e9e65a1d5f3dc52f3c5ac84 (cited), employment-contracts-act-1978-recopy-2026-12/p-971537648acec870271398cf (cited), employment-contracts-act-1978-recopy-2026-12/p-6518e7ffcbf5dd66faa275b1 (context), employment-contracts-act-1978-recopy-2026-12/p-b8186e39b9cebdb0b56a2cce (cited), employment-contracts-act-1978-recopy-2026-12/p-8c20bda94e5e192d46478809 (context), employment-contracts-act-1978-recopy-2026-12/p-e2afb4d9bf3a8d3fc3bc6b72 (context), employment-contracts-act-1978-recopy-2026-12/p-80661a834de5d1381d0c9210 (cited), employment-contracts-act-1978-recopy-2026-12/p-5dc92cbe5924a21c544a3228 (context)

```json
{"schemaVersion":"1.2.0","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"authorityType":"LEGISLATION","id":"lk-68e8d040-21b7-464c-b9c0-e6c40f7a9f58","kind":"obligation","title":"White-collar economic suspension or partial work (undertakings in difficulty; Act of 3 July 1978, art. 77/4, § 2): on the same day as the § 1, second paragraph notice, the employer communicates to the works council or, where there is none, to the union delegation the economic causes that justify the full suspension or the partial-work scheme","evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3e9e65a1d5f3dc52f3c5ac84","quote":"Dezelfde dag van de bij § 1, tweede lid, voorziene kennisgeving, moet de werkgever aan de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, aan de vakbondsafvaardiging de economische oorzaken meedelen die de volledige schorsing van de uitvoering van de overeenkomst of de instelling van een regeling van gedeeltelijke arbeid rechtvaardigen."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3e9e65a1d5f3dc52f3c5ac84","quote":"Dezelfde dag van de bij § 1, tweede lid, voorziene kennisgeving"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3e9e65a1d5f3dc52f3c5ac84","quote":"Bij gebrek aan werk, wegens economische oorzaken, mag de uitvoering van de overeenkomst geheel worden geschorst of kan een regeling van gedeeltelijke arbeid met ten minste twee arbeidsdagen per week worden ingevoerd."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3e9e65a1d5f3dc52f3c5ac84","quote":"mits kennisgeving wordt gedaan door aanplakking op een goed zichtbare plaats in de lokalen van de onderneming, ten minste zeven dagen vooraf, de dag van aanplakking niet inbegrepen."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3e9e65a1d5f3dc52f3c5ac84","quote":"De aanplakking kan worden vervangen door een geschreven kennisgeving aan iedere bediende van wie de uitvoering van de overeenkomst wordt geschorst, ten minste zeven dagen vooraf, de dag van de kennisgeving niet inbegrepen."},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-b8186e39b9cebdb0b56a2cce","quote":"Dit hoofdstuk is van toepassing op de bedienden en de werkgevers die onder het toepassingsgebied vallen van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités."},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-b8186e39b9cebdb0b56a2cce","quote":"De toepassing van de regeling voorzien in dit hoofdstuk is evenwel beperkt tot de ondernemingen in moeilijkheden bedoeld in § 4 die gebonden zijn door :"},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-80661a834de5d1381d0c9210","quote":"De werkgever waarvan de onderneming voldoet aan één van de voorwaarden bedoeld in artikel 77/1, § 4, en die gebonden is door een collectieve arbeidsovereenkomst of een ondernemingsplan bedoeld in afdeling 1 van dit hoofdstuk, kan gebruik maken van de bepalingen van deze afdeling."},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-971537648acec870271398cf","quote":"(1)<Ingevoegd bij W 2011-04-12/05, art. 21, 071; Inwerkingtreding : 01-01-2012>"}],"actor":{"text":"Employer within the scope of the Act of 5 December 1968 whose undertaking is in difficulty (art. 77/1, § 4), is bound by a collective agreement or approved company plan under art. 77/1, § 2, and gives notice of economic suspension or partial work of white-collar employees under art. 77/4, § 1.","evidenceIds":["e6","e7","e8","e1"]},"action":{"text":"Communicates to the works council or, where there is no works council, to the union delegation the economic causes that justify the full suspension of the contract or the introduction of the partial-work scheme.","evidenceIds":["e1"]},"conditions":[{"text":"The employer gives notice under art. 77/4, § 1 of a full suspension or partial work with at least two working days a week for lack of work for economic causes (posting at least seven days in advance, which may be replaced by individual written notice).","evidenceIds":["e3","e4","e5"]},{"text":"Scope: the chapter of arts. 77/1 to 77/8 applies to white-collar employees and employers within the scope of the Act of 5 December 1968, and only to undertakings in difficulty (art. 77/1, § 4) bound by (1°) a sector collective agreement concluded in the joint committee and filed, or, failing one: (2°) where there is a union delegation, a company-level collective agreement, or, if two weeks of negotiation started by formal invitation of the union delegation bring no result, a company plan approved under art. 77/1, § 3; (3°) where there is no union delegation, a company plan approved under § 3; or (4°) where there is no union delegation, a collective agreement (art. 77/1, § 2; art. 77/2). An employer that does not meet these conditions cannot suspend white-collar contracts under art. 77/4 by giving this notice.","evidenceIds":["e6","e7","e8"]}],"timing":[{"text":"The same day as the notice of § 1, second paragraph.","evidenceIds":["e1","e2"]},{"text":"Art. 77/4 in force since 1 January 2012 (inserted by the Act of 12 April 2011, art. 21).","evidenceIds":["e9"]}],"limitations":["Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). Art. 77/4 was inserted by the Act of 12 April 2011, art. 21, in force 1 January 2012; § 2 carries no later amendment marker in the archived text. Amendments after the archived Justel consolidation were not checked.","Not stated in art. 77/4 and unknown: the form of the communication and what it must contain beyond the economic causes; whether, where the posting of § 1, second paragraph is replaced by individual written notices (§ 1, fourth paragraph), the same day is that of the individual notices; and whether a repeated § 1 notice under § 4 triggers a new § 2 communication, since § 4 names only § 1. Art. 77/4, § 6 attaches the normal-wage sanction to the § 1 notice formalities ('De werkgever die zich niet gedraagt naar de bepalingen van § 1, betreffende de formaliteiten van de kennisgeving'; lk-e723b887-29ed-403b-a23e-b5db1349fd5f), not to § 2; whether another provision (for example the Social Penal Code) sanctions a failure to communicate under § 2 was not checked.","The § 1 notice and RVA communication are held in lk-23bf0453-8653-4058-b393-280b2ea1fd70, which also carries the prerequisites (art. 77/3 prior filing, art. 77/5 catch-up rest, art. 77/7 periods and caps). The content of the applicable collective agreement or company plan is not archived here.","LR5 improvement 2026-12-16: split from lk-dddd6e0b-0229-4550-b9a4-4a9eab49c802, which joined the art. 77/4, § 1 notice and RVA communication with the separate § 2 communication of the economic causes to the works council or union delegation (different paragraph, addressee and content; the normal-wage sanction of § 6, first paragraph attaches only to the § 1 notice formalities and § 4 repeats only § 1). This record holds only the § 2 communication of the economic causes to the works council or union delegation. Quotations re-checked against the archived Justel text of art. 77/4.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"relationships":[{"type":"SPLIT_FROM","target":"lk-dddd6e0b-0229-4550-b9a4-4a9eab49c802","evidenceIds":["e1"],"note":"Atomic successor: art. 77/4, § 2 communication of the economic causes to the works council or union delegation."},{"type":"DEPENDS_ON","target":"lk-23bf0453-8653-4058-b393-280b2ea1fd70","evidenceIds":["e1","e4"],"note":"The § 2 communication is due on the day of the § 1, second paragraph notice held in the target record."},{"type":"DEPENDS_ON","target":"lk-d6e95897-1f31-42c3-99bd-bbf5ae561dfe","evidenceIds":["e8","e7"],"note":"Arts. 77/1, §§ 1-2 and 77/2: the regime is available only to undertakings in difficulty bound by one of the instruments of the art. 77/1, § 2 cascade (target record)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-01-01","evidenceIds":["e9"],"note":"Art. 77/4, § 2, of the Act of 3 July 1978 was inserted by art. 21 of the Act of 12 April 2011, in force 1 January 2012, and the parts stated show no later amendment in the archived text. The criteria of art. 77/1, § 4, to which the record only refers, changed later (last on 3 December 2023)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-692207fa-08c8-4c5a-810c-3b04242065c2

- inputSha256: `295b09e14d30534ce96aea3449342daf50df851c082990e01726e6fa4f6f8d3b`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-919e14292599ce4d64ae846b (context), employment-contracts-act-1978-recopy-2026-12/p-47cdaeaaee240bbd957b2d1d (cited), employment-contracts-act-1978-recopy-2026-12/p-c36be5b4828df968126626c8 (cited), employment-contracts-act-1978-recopy-2026-12/p-b64de2e2abb64cbfdcdd3d87 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-692207fa-08c8-4c5a-810c-3b04242065c2","kind":"exception","title":"Blue-collar guaranteed wage excluded for paid-sport accidents, serious fault and certain occasional workers","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-47cdaeaaee240bbd957b2d1d","quote":"1° die een ongeval heeft opgelopen naar aanleiding van een lichaamsoefening uitgevoerd tijdens een sportcompetitie of -exhibitie waarvoor de inrichter toegangsgeld ontvangt en waarvoor de deelnemers in om het even welke vorm een loon ontvangen;"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-47cdaeaaee240bbd957b2d1d","quote":"2° wiens arbeidsongeschiktheid voortspruit uit een door hem gepleegde zware fout."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-47cdaeaaee240bbd957b2d1d","quote":"geen recht op loon verschuldigd in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, of wegens een ongeval, dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, tenzij dit loon wordt voorzien door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-47cdaeaaee240bbd957b2d1d","quote":"die wordt tewerkgesteld in toepassing van artikel 17, § 1, eerste lid, 1° en 3° tot 7°, van het koninklijk besluit van 28 november 1969"},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c36be5b4828df968126626c8","quote":"<W 2022-03-17/11, art. 5, 102; Inwerkingtreding : 01-01-2022>"}],"actor":{"text":"Employer of a manual worker.","evidenceIds":["e1"]},"action":{"text":"Does not owe the article 52 guaranteed wage in the excluded cases.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Accident during a sports competition or exhibition where the organiser charges admission and participants are paid.","evidenceIds":["e1"]},{"text":"Incapacity resulting from the worker's own serious fault.","evidenceIds":["e2"]},{"text":"Worker employed under article 17, paragraph 1, first subparagraph, 1° and 3° to 7°, of the royal decree of 28 November 1969 in compliance with all its conditions, unless a collective agreement made binding by royal decree provides the wage.","evidenceIds":["e3","e4"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Article 52, paragraphs 3 and 7. Article 17, § 1, first subparagraph, 1° and 3° to 7°, of the royal decree of 28 November 1969 (archived as rsz-royal-decree-1969, passage p-eead89272e228e6c6b0d3644) covers, within yearly and quarterly limits on hours and after prior declaration, certain occasional work for public authorities, holiday camps, playgrounds and sports camps, recognised socio-cultural, sports and amateur-arts organisations, school organisers, and organisers of sports or socio-cultural events. Work under a student contract has its own rule in article 17bis of that decree (passage p-e7ec5903e267bdeccab0c18c), which paragraph 7 does not mention; a student can also work under article 17 (article 17bis, § 2). Paragraph 7 was inserted by the Act of 17 March 2022 (footnote 4, in force 1 January 2022).","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) applies because the guaranteed wage of manual workers is part of the employment and payroll scope of that entry, as for the other propositions on this Act.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-01-01","evidenceIds":["e5"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 52. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4

- inputSha256: `c5423df44f22b28a967d4e4f78b5278e2718a6acad192008782f966794309ab0`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-3222154e907f934a806f2c01 (context), employment-contracts-act-1978-recopy-2026-12/p-7143b5e61767c963e7b0c3c5 (cited), employment-contracts-act-1978-recopy-2026-12/p-5cbcce2ebe8773570a1f2e73 (context), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-b6d862c453a7b753697767f4 (context), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-dc0f8a05ba6409b5934353ca (cited), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-ba46353b7e9cf2eb1867ea4b (cited), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-5a6a002f60a546d68b7a3f2f (cited), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-19854c31224edc96bc52e0d4 (context), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-35607ed97a34681c92f80867 (cited), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-3ed65203b8ed124748fa80a9 (context), welfare-act-1996/p-d69d4f9dff0449e2d535919f (context), welfare-act-1996/p-b5b30a3430e48f925edb56d3 (cited), welfare-act-1996/p-caf16be21a8675f3b111cbbd (context), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-cf42d347efb6c8188580618f (cited), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-ec31323c8b493b9fd0e22edc (cited), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-427e7797bc5dd34934f067cb (context), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-ceb4a66a16b93fa75ede4fb9 (context), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-10cde32372a6a084adce8bd4 (cited), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-531c1ef1ee8f4850f6b263bd (cited), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-a19ebfe23ec45f46cb65af4c (context), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-35aba692f88ac19e553d518a (cited), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-559f8f4d42669008ff2823fa (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), judicial-code-part-3-competence-1967/p-2c22664e9163c1cf46185141 (context), judicial-code-part-3-competence-1967/p-0dad1acd886805f39558a1df (cited), judicial-code-part-3-competence-1967/p-35777dbca29824d673aca680 (context), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-d531b7ae57d54a75b5699b67 (context), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-0b909aeca98d96e0ced10ccd (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4","kind":"deadline","title":"Dismissal for urgent reason within three working days of knowledge, reasons notified within three working days by registered letter, bailiff or handing over a writing; protected worker representatives only under a special procedure","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7143b5e61767c963e7b0c3c5","quote":"Onder dringende reden wordt verstaan de ernstige tekortkoming die elke professionele samenwerking tussen de werkgever en de werknemer onmiddellijk en definitief onmogelijk maakt."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7143b5e61767c963e7b0c3c5","quote":"wanneer het feit ter rechtvaardiging ervan sedert ten minste drie werkdagen bekend is aan de partij die zich hierop beroept."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7143b5e61767c963e7b0c3c5","quote":"Alleen de dringende reden waarvan kennis is gegeven binnen drie werkdagen na het ontslag kan worden aangevoerd"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7143b5e61767c963e7b0c3c5","quote":"Op straffe van nietigheid, geschiedt de kennisgeving van de dringende reden hetzij bij een ter post aangetekende brief, hetzij bij gerechtsdeurwaardersexploot."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7143b5e61767c963e7b0c3c5","quote":"Deze kennisgeving kan ook geschieden door afgifte van een geschrift aan de andere partij."},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7143b5e61767c963e7b0c3c5","quote":"De partij die een dringende reden inroept, dient hiervan het bewijs te leveren; bovendien moet zij bewijzen dat zij de termijnen voorzien in het derde en vierde lid geëerbiedigd heeft."},{"id":"e7","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-dc0f8a05ba6409b5934353ca","quote":"In dat geval genieten de effectieve en plaatsvervangende leden van"},{"id":"e8","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-dc0f8a05ba6409b5934353ca","quote":"de syndicale afvaardiging dezelfde bescherming als de personeelsafge-"},{"id":"e9","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-ba46353b7e9cf2eb1867ea4b","quote":"vakbondsafgevaardigden slechts worden ontslagen om een dringende"},{"id":"e10","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-ba46353b7e9cf2eb1867ea4b","quote":"reden die vooraf door het arbeidsgerecht aangenomen werd of om"},{"id":"e11","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-ba46353b7e9cf2eb1867ea4b","quote":"economische of technische redenen die vooraf door het bevoegd"},{"id":"e12","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-ba46353b7e9cf2eb1867ea4b","quote":"paritair orgaan werden erkend."},{"id":"e13","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-35607ed97a34681c92f80867","quote":"§ 6. Voor de regelmatig aangewezen kandidaten begint de in de"},{"id":"e14","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-35607ed97a34681c92f80867","quote":"vanaf de postdatum vermeld op het aangetekend schrijven waarvan"},{"id":"e15","sourceId":"welfare-act-1996","passageId":"p-b5b30a3430e48f925edb56d3","quote":"In dat geval genieten de leden van de vakbondsafvaardiging, onverminderd de bepalingen van de collectieve arbeidsovereenkomsten die voor hen gelden, dezelfde bescherming als de personeelsafgevaardigden in de Comités, zoals die wordt bepaald in de wet van 19 maart 1991"},{"id":"e16","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-ec31323c8b493b9fd0e22edc","quote":"1 januari 2016. Zij wordt gesloten voor een onbepaalde tijd."},{"id":"e17","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-10cde32372a6a084adce8bd4","quote":"overgenomen collectieve arbeidsovereenkomst van 19 november 2015,"},{"id":"e18","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-531c1ef1ee8f4850f6b263bd","quote":"Gegeven te Brussel, 6 november 2016."},{"id":"e19","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-35aba692f88ac19e553d518a","quote":"BELGISCH STAATSBLAD — 12.12.2016 − Ed. 2 — MONITEUR BELGE 81911"},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e22","sourceId":"judicial-code-part-3-competence-1967","passageId":"p-0dad1acd886805f39558a1df","quote":"de vorderingen krachtens de artikelen 4 en 5, §§ 3 en 4 van de wet van 19 maart 1991 houdende bijzondere ontslagregeling voor de personeelsafgevaardigden in de ondernemingsraden en in de comités voor veiligheid, gezondheid en verfraaiing van de werkplaatsen alsmede voor de kandidaat-personeelsafgevaardigden;"},{"id":"e23","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-5a6a002f60a546d68b7a3f2f","quote":"Wanneer in de onderneming een comité voor preventie en bescher-"},{"id":"e24","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-cf42d347efb6c8188580618f","quote":"Bij ontslag om dringende redenen wordt de syndicale afvaardiging"},{"id":"e25","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-cf42d347efb6c8188580618f","quote":"alsmede de vakorganisatie die de betrokken afgevaardigde heeft"},{"id":"e26","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-cf42d347efb6c8188580618f","quote":"voorgedragen daarvan onmiddellijk in kennis gesteld."}],"actor":{"text":"Either party ending the contract without notice for urgent reason (an employer may not use this procedure directly against protected worker representatives, see the exceptions).","evidenceIds":["e1","e9","e10"]},"action":{"text":"Subject to the exceptions below, must dismiss within three working days of knowing the facts and notify the reason within three working days after dismissal, on pain of nullity by registered letter, bailiff's writ or handing over a writing; bears the burden of proof.","evidenceIds":["e2","e3","e4","e5","e6"]},"exceptions":[{"text":"PC 124 union delegates in an undertaking without a committee for prevention and protection at work: the employer may not dismiss a full or substitute delegate of the manual workers directly under art. 35. The delegate may be dismissed only for an urgent reason that the labour court has accepted beforehand, or for economic or technical reasons that the competent joint body has recognised beforehand (art. 27 of the PC 124 agreement of 19 November 2015, 131215/CO/124; Welfare Act of 4 August 1996, art. 52). For a regularly nominated candidate the protection already starts on the postmark date of the registered nomination letter (art. 11, § 6). The agreement was made generally binding by the royal decree of 6 November 2016 (Belgian Official Gazette of 12 December 2016) and has general binding force from its start on 1 January 2016, for an indefinite period.","evidenceIds":["e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21"]},{"text":"Staff representatives on the works council or the committee for prevention and protection at work, and candidates for those bodies, fall under the special dismissal rules of the Act of 19 March 1991, with proceedings before the labour court. That Act is not archived; its procedure and time limits must be read before any dismissal of such a worker, also for urgent reason.","evidenceIds":["e22"]},{"text":"PC 124 union delegates in an undertaking with a committee for prevention and protection at work: art. 35 applies as to the time limits, but the union delegation and the union that nominated the delegate must be informed immediately of a dismissal for urgent reason (art. 28, § 3, of the same agreement). A delegate who is also a member of, or candidate for, the works council or the committee falls under the previous exception.","evidenceIds":["e23","e24","e25","e26"]}],"timing":[{"text":"Three working days for both steps; the special procedures for protected worker representatives are not covered by this.","evidenceIds":["e2","e3","e9","e10"]}],"limitations":["Research package rq-5a14abf0831c6c1f48774f3c820fd756; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted.","For Flie: attendance or GPS-free time records may be evidence but Flie must not suggest urgent-reason dismissals.","No executable rule; empty collections do not imply absence.","The quotation e6 supports the burden of proof, including proof that both three-day terms were respected.","REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) covers this record because it concerns dismissal for urgent reason.","The statement that a delegate who also sits on, or stood for, the works council or the committee follows the Act of 19 March 1991 rests on the title of that Act and on references to it, not on its own text. In the archive no later agreement on the PC 124 union delegation than that of 19 November 2015 was found.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-743f70c5-4d32-4360-8d6f-678420f71758

- inputSha256: `4df3d12aad7fcb8976fa8aa036d78a8a62b8c6219a56cd839e2fddb34cbf884c`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-766175df14c185591d15bd7b (context), employment-contracts-act-1978-recopy-2026-12/p-1087d9b13835873bdda46fce (cited), employment-contracts-act-1978-recopy-2026-12/p-67b075ce9ed54cdccace3661 (context), annual-holidays-royal-decree-1967/p-2f0e0d908d8fa23046b9e859 (context), annual-holidays-royal-decree-1967/p-8ab884bc9d2aba340bc2ff02 (cited), annual-holidays-royal-decree-1967/p-9e6e9490249a872a6830db26 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-743f70c5-4d32-4360-8d6f-678420f71758","kind":"obligation","title":"Illness during annual holidays: always a medical certificate; normal pay for those days; overlapping holiday days kept; request only to take them from the end of the incapacity","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1087d9b13835873bdda46fce","quote":"Wanneer een arbeidsongeschiktheid wegens ziekte of ongeval zich voordoet tijdens een periode van jaarlijkse vakantie"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1087d9b13835873bdda46fce","quote":"legt hij, in afwijking van artikel 31, § 2, tweede lid, en § 2/1, steeds een geneeskundig getuigschrift voor aan de werkgever."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1087d9b13835873bdda46fce","quote":"heeft de werknemer ten laste van zijn werkgever recht op zijn normale loon overeenkomstig de artikelen 52, 70, 71 en 112."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1087d9b13835873bdda46fce","quote":"deelt de werknemer die gebruik wenst te maken van zijn recht op behoud van zijn vakantiedagen"},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1087d9b13835873bdda46fce","quote":"(1)<Ingevoegd bij W 2023-07-17/08, art. 2, 114; Inwerkingtreding : 01-01-2024>"},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1087d9b13835873bdda46fce","quote":"brengt de werknemer zijn werkgever onmiddellijk op de hoogte van zijn verblijfsadres indien hij zich niet op zijn thuisadres bevindt"},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1087d9b13835873bdda46fce","quote":"In geval van overmacht maakt de werknemer het geneeskundig getuigschrift over binnen een redelijke termijn."},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1087d9b13835873bdda46fce","quote":"deelt de werknemer die gebruik wenst te maken van zijn recht op behoud van zijn vakantiedagen vanaf het einde van de periode van arbeidsongeschiktheid, deze vraag aan de werkgever mee"},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1087d9b13835873bdda46fce","quote":"onverminderd zijn recht op behoud van zijn vakantiedagen die samenvallen met deze arbeidsongeschiktheid, zoals bepaald in het koninklijk besluit van 30 maart 1967"},{"id":"e10","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-8ab884bc9d2aba340bc2ff02","quote":"Mogen niet als jaarlijkse vakantiedagen worden aangerekend"},{"id":"e11","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-8ab884bc9d2aba340bc2ff02","quote":"a) de dagen van arbeidsonderbreking in het geval bedoeld in de artikelen 16, 1"},{"id":"e12","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1087d9b13835873bdda46fce","quote":"<Ingevoegd bij W 2023-07-17/08, art. 2, 114; Inwerkingtreding : 01-01-2024>"},{"id":"e13","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-8ab884bc9d2aba340bc2ff02","quote":"<KB 2023-02-08/08, art. 8, 063; Inwerkingtreding : 01-01-2023>"}],"actor":{"text":"Employee who falls ill or has an accident during annual holidays.","evidenceIds":["e1"]},"action":{"text":"Must immediately report the stay address if not at home and always submit a medical certificate (in case of force majeure within a reasonable time); gets normal (guaranteed) pay from the employer under arts. 52, 70, 71 and 112 for the overlapping days. A worker who wishes to use the right to keep the holiday days as from the end of the incapacity tells the employer so at the latest when submitting the certificate. That request is without prejudice to the right, under the royal decree of 30 March 1967, to keep the holiday days that coincide with the incapacity; keeping those days does not depend on the request.","evidenceIds":["e1","e2","e3","e6","e7","e4","e8","e9","e10","e11"]},"timing":[{"text":"In force 1 January 2024.","evidenceIds":["e5"]}],"limitations":["Research package rq-5a14abf0831c6c1f48774f3c820fd756; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted.","Holiday-day recovery modalities are in the royal decree of 30 March 1967, archived as annual-holidays-royal-decree-1967 (Justel consolidated text updated to 18 October 2023, so later amendments are not shown); see the follow-up below.","No executable rule; empty collections do not imply absence.","Follow-up 2026-12-09: the royal decree of 30 March 1967 is archived as annual-holidays-royal-decree-1967 and arts. 16, 64, 66 and 68 were read. It confirms the claim as far as it goes: art. 68, 2°, a) (p-8ab884bc9d2aba340bc2ff02) forbids counting as annual holiday days the days of interruption of work in the cases of art. 16, 1° to 4° (2° is accident or illness other than an accident at work or occupational disease), without the proviso 'tenzij deze oorzaak zich voordoet tijdens de vakantie' that 2°, b) keeps for other causes; art. 66, b) (p-dfcfd92d92c59867cd9450c0) lets a worker who cannot take holidays for those causes keep the days until twenty-four months after the end of the holiday year concerned, and art. 64, 1°/1 (p-1a6b6819cf7134e8e15dd991) requires them to be taken within those twenty-four months. The decree says nothing on the medical certificate, the stay address, the pay for the overlapping days or the request to keep the days; those rest on the Act only. The Justel notes give 1 January 2023 as the entry into force of the amending royal decree of 8 February 2023 (arts. 6 and 8), while this proposition dates the provision from 1 January 2024.","Follow-up 2026-12-09 (dates reconciled): the royal decree of 8 February 2023 is archived as holiday-royal-decree-2023-02-08; its art. 9 (p-c7b4c5d1b66217eff4bef0f5) says it takes effect on 1 January 2023 and applies for the first time to holiday year 2024 (holiday service year 2023), so the Justel date of 1 January 2023 and this proposition's 2024 do not conflict.","LR5 improvement 2026-12-11: action and title reworded. Art. 31/2, third paragraph, asks for a request only from the worker who wishes to use the right to keep the holiday days 'vanaf het einde van de periode van arbeidsongeschiktheid', and adds that this is 'onverminderd' the right to keep the coinciding days under the royal decree of 30 March 1967 (art. 68, 2°, a) excludes illness days from being counted as holiday days, without the proviso for causes arising during the holiday). The earlier wording made keeping the overlapping days depend on the request, which the text does not say. What the request means in practice (taking the kept days right after the incapacity rather than later) and what follows if it is not made are not stated in the Act and remain unknown. The stay address and force-majeure term are now quoted (e6, e7).","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e12","e13"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 31/2, Art. 68. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### employment-contracts-act-1978-recopy-2026-12 p-1c7ab48c45bf2c17af9af3d6 (context by lk-4d57f015-b827-4c2c-b7fa-37762747843c)

```text
Art. 51bis. <KB225 1983-12-07/32, art. 16, 005> De uitvoering van de arbeidsovereenkomst kan bij toepassing van de artikelen 49, 50 en 51 maar worden geschorst, wanneer de werknemer al zijn volledige dagen inhaalrust waarop hij recht heeft ingevolge de artikelen 16 en 26bis van de Arbeidswet van 16 maart 1971 (, de artikelen 7, § 3 en 8, § 3 van de wet van 14 december 2000 tot vaststelling van sommige aspecten van de organisatie van de arbeidstijd in de openbare sector) en artikel 11 van de wet van 4 januari 1974 betreffende de feestdagen reeds heeft toegekend gekregen. <W 2003-04-22/40, art. 3, 056; Inwerkingtreding : 13-05-2003>
(De in het eerste lid bedoelde schorsing moet eveneens worden verdaagd zolang, in geval van toepassing van artikel 20bis van de arbeidswet van 16 maart 1971, de prestaties van de werknemer de gemiddelde wekelijkse arbeidsduur over de periode die de schorsing van de uitvoering van de arbeidsovereenkomst voorafgaat, overschrijden.
De werkgever mag volledige rustdagen toekennen om deze gemiddelde wekelijkse arbeidsduur na te leven.) <W 1985-01-22/30, art. 61, 009>
```

### employment-contracts-act-1978-recopy-2026-12 p-919e14292599ce4d64ae846b (cited by lk-4d57f015-b827-4c2c-b7fa-37762747843c, lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a, lk-62bd095c-85dd-47b5-8420-9925fd0d1aea, lk-692207fa-08c8-4c5a-810c-3b04242065c2)

```text
Art. 51ter. [1 De Koning bepaalt de vorm en de inhoud van het opleidingsplan bedoeld in de artikelen 49, § 2, tweede lid, 50, vierde lid, en 51, § 3quater, tweede lid, evenals de nadere regelen van de bewaring of de verzending ervan aan de Rijksdienst voor Arbeidsvoorziening.
De Koning bepaalt het type van opleidingen die moeten verleend worden in uitvoering van het opleidingsplan.]1
----------
(1)<Ingevoegd bij W 2012-12-27/06, art. 48, 077; Inwerkingtreding : onbepaald >
```

### employment-contracts-act-1978-recopy-2026-12 p-47cdaeaaee240bbd957b2d1d (cited by lk-4d57f015-b827-4c2c-b7fa-37762747843c, lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a, lk-62bd095c-85dd-47b5-8420-9925fd0d1aea, lk-692207fa-08c8-4c5a-810c-3b04242065c2)

```text
Art. 52.§ 1. (In geval van arbeidsongeschiktheid wegens ziekte, andere dan een beroepsziekte, of wegens ongeval, ander dan een arbeidsongeval of een ongeval op de weg naar of van het werk, heeft de werkman ten laste van zijn werkgever recht op zijn normaal loon gedurende een periode van zeven dagen (en op 60 pct. van het gedeelte van dat loon dat de loongrens die in aanmerking komt voor de berekening van de uitkeringen van de ziekte- en invaliditeitsverzekering niet overschrijdt, gedurende de zeven daaropvolgende dagen). <KB465 1986-10-01/30, art. 1, a, 013> <nota: de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
[1 lid 2 opgeheven]1
[1 lid 3 opgeheven]1
[1 lid 4 opgeheven, met oude lid 4 al opgeheven]1
Het recht op loon gaat in wanneer de werkman zonder onderbreking gedurende ten minste één maand in dienst van dezelfde onderneming is gebleven.
Wanneer de werkman die anciënniteit bereikt tijdens (de periode van gewaarborgd loon), kan hij op het eerste lid bedoelde loon aanspraak maken voor de overblijvende dagen. <KB465 1986-10-01/30, art. 1, c, 013> <nota : de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
§ 2. Het in § 1 bedoelde loon is niet opnieuw verschuldigd, wanneer zich een nieuwe arbeidsongeschiktheid voordoet binnen de eerste [7 acht weken]7 die volgen op het einde van de periode van arbeidsongeschiktheid welke aanleiding heeft gegeven tot de uitbetaling van het bij § 1 voorgeschreven loon.
Het in § 1 bedoelde loon is echter verschuldigd:
1° voor het nog te lopen gedeelte van de periode van (veertien) dagen, indien de eerste periode van arbeidsongeschiktheid geen aanleiding heeft gegeven tot de uitbetaling van het bij § 1 voorgeschreven loon gedurende een periode van (veertien) dagen; <KB465 1986-10-01/30, art. 1, d, 013> <nota : de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
2° wanneer de werkman door middel van een geneeskundig getuigschrift bewijst dat deze nieuwe arbeidsongeschiktheid te wijten is aan een andere ziekte of aan een ander ongeval.
§ 3. Het in § 1 bedoelde loon is niet verschuldigd aan de werkman :
1° die een ongeval heeft opgelopen naar aanleiding van een lichaamsoefening uitgevoerd tijdens een sportcompetitie of -exhibitie waarvoor de inrichter toegangsgeld ontvangt en waarvoor de deelnemers in om het even welke vorm een loon ontvangen;
2° wiens arbeidsongeschiktheid voortspruit uit een door hem gepleegde zware fout.
§ 4. De werkgever kan tegen derden die aansprakelijk zijn voor het in § 1 bedoelde ongeval, een rechtsvordering instellen tot terugbetaling van het loon dat aan het slachtoffer werd betaald en van de sociale bijdragen waartoe de werkgever door de wet of door een individuele of collectieve arbeidsovereenkomst is gehouden.
[2 § 5. In afwijking van de voorgaande paragrafen, is [8 tijdens de periode van uitvoering]8 van een aangepast of ander werk met toepassing van artikel 100, § 2, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994, geen loon ten laste van de werkgever in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, die is opgetreden tijdens deze periode, of wegens een ongeval dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, dat is opgetreden tijdens dezelfde periode.]2
[3 § 6. In geval de arbeidsongeschiktheid aansluit op de afwezigheid wegens het overlijden van de echtgenoot of echtgenote of samenwonende partner, van een kind van de werknemer of van zijn echtgeno(o)t(e) of samenwonende partner, worden de dagen van afwezigheid die op grond van artikel 2, 5°, van het koninklijk besluit van 28 augustus 1963 betreffende het behoud van het normaal loon van werknemers voor afwezigheidsdagen ter gelegenheid van familiegebeurtenissen of voor de vervulling van staatsburgerlijke verplichtingen of van burgerlijke opdrachten worden toegekend, vanaf de vierde dag aangerekend op de periode van het gewaarborgd loon zoals bepaald in dit artikel, op voorwaarde dat deze vierde dag aansluit op een derde dag afwezigheid toegestaan op grond van artikel 2, 5°, van het voormelde koninklijk besluit.]3
[6 Met betrekking tot de werknemers die niet onder het toepassingsgebied vallen van het voormelde koninklijk besluit, bepaalt de Koning de aanrekening op de periode van het gewaarborgd loon, alsook de nadere regelen van de betrokken aanrekening. De aanrekening mag niet minder voordelig zijn dan deze bedoeld in het eerste lid.]6
[4 § 7. In afwijking van de voorgaande paragrafen heeft de werkman die wordt tewerkgesteld in toepassing van artikel 17, § 1, eerste lid, 1° en 3° tot 7°, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en met naleving van alle voorwaarden bepaald in artikel 17 van voormeld koninklijk besluit van 28 november 1969, geen recht op loon verschuldigd in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, of wegens een ongeval, dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, tenzij dit loon wordt voorzien door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.]4
----------
(1)<W 2013-12-26/08, art. 62, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-c36be5b4828df968126626c8 (cited by lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a, lk-62bd095c-85dd-47b5-8420-9925fd0d1aea, lk-692207fa-08c8-4c5a-810c-3b04242065c2)

```text
(2)<W 2016-12-20/03, art. 4, 084; Inwerkingtreding : 09-01-2017>
(3)<W 2021-06-27/18, art. 6, 100; Inwerkingtreding : 25-07-2021>
(4)<W 2022-03-17/11, art. 5, 102; Inwerkingtreding : 01-01-2022>
(5)<W 2022-10-30/03, art. 4, 107; Inwerkingtreding : 28-11-2022>
(6)<W 2022-11-28/01, art. 1, 109; Inwerkingtreding : 01-03-2023>
(7)<W 2025-12-19/20, art. 37, 118; Inwerkingtreding : 01-01-2026>
(8)<W 2025-12-19/20, art. 40, 118; Inwerkingtreding : 01-01-2026>
```

### employment-contracts-act-1978-recopy-2026-12 p-cf00da17e5ab15ff1222d893 (context by lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a)

```text
Art. 73.§ 1. In geval van arbeidsongeschiktheid wegens ziekte, ander dan een beroepsziekte, of wegens ongeval, ander dan arbeidsongeval of een ongeval op de weg naar of van het werk, is het in de artikelen 70 en 71 bedoelde loon niet opnieuw verschuldigd als een nieuwe arbeidsongeschiktheid zich voordoet in de eerste [1 acht weken]1 na het einde van een periode van arbeidsongeschiktheid waarvoor het in de artikelen 70 en 71 bedoelde loon wordt betaald.
Het in de artikelen 70 en 71 bedoelde loon is echter verschuldigd :
1° voor het nog te lopen gedeelte van de periode van dertig of (veertien) dagen, als de eerste periode van arbeidsongeschiktheid geen aanleiding gaf tot betaling van het in de artikelen 70 en 71 bedoelde loon tijdens de periode van dertig of (veertien) dagen; <KB465 1986-10-01/30, art. 4, 013> <nota : de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
2° als de bediende een geneeskundig getuigschrift overlegt waaruit blijkt dat de nieuwe arbeidsongeschiktheid aan een andere ziekte of een ander ongeval is te wijten.
§ 2. In geval van arbeidsongeschiktheid wegens ziekte ander dan een beroepsziekte, of wegens ongeval, ander dan een arbeidsongeval of een ongeval op de weg naar of van het werk, is het in de artikelen 70 en 71 bedoelde loon niet verschuldigd aan de bediende :
a) die een ongeval heeft opgelopen naar aanleiding van een lichaamsoefening uitgevoerd tijdens een sportcompetitie of -exhibitie waarvoor de inrichter toegangsgeld ontvangt en waarvoor de deelnemers in om het even welke vorm een loon ontvangen;
b) wiens arbeidsongeschiktheid voortspruit uit een door hem gepleegde zware fout.
----------
(1)<W 2025-12-19/20, art. 38, 118; Inwerkingtreding : 01-01-2026>
```

### employment-contracts-act-1978-recopy-2026-12 p-4929ab6f3cc6f96fe9876bd5 (cited by lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a)

```text
Art. 73/1.[1 In afwijking van de voorgaande bepalingen van dit hoofdstuk is [3 tijdens de periode van uitvoering]3 van een aangepast of ander werk met toepassing van artikel 100, § 2, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994, geen loon ten laste van de werkgever in geval van arbeidsongeschiktheid wegens een ziekte die geen beroepsziekte is, die is opgetreden tijdens deze periode, of wegens een ongeval dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, dat is opgetreden tijdens dezelfde periode.]1
----------
(1)<Ingevoegd bij W 2016-12-20/03, art. 5, 084; Inwerkingtreding : 09-01-2017>
(2)<W 2022-10-30/03, art. 5, 107; Inwerkingtreding : 28-11-2022>
(3)<W 2025-12-19/20, art. 41, 118; Inwerkingtreding : 01-01-2026>
```

### employment-contracts-act-1978-recopy-2026-12 p-5fb8367692d17969307336fd (context by lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a)

```text
Art. 74. In geval van arbeidsongeschiktheid wegens een arbeidsongeval, een ongeval op de weg naar of van het werk, of een beroepsziekte gelden de bepalingen van artikel 54, § 2, eerste en tweede lid, voor het loon waarop de bediende als bedoeld in artikel 70, recht heeft.
```

### employment-contracts-act-1978-recopy-2026-12 p-b64de2e2abb64cbfdcdd3d87 (context by lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a, lk-62bd095c-85dd-47b5-8420-9925fd0d1aea, lk-692207fa-08c8-4c5a-810c-3b04242065c2)

```text
Art. 53. De Koning kan, na advies van het bevoegde paritair comité en bij een in Ministerraad overlegd besluit :
1° de anciënniteit, bepaald bij artikel 52, § 1, laatste lid, wijzigen;
2° de voorwaarde van anciënniteit in de onderneming door andere voorwaarden vervangen;
3° bijkomende voorwaarden buiten die gesteld in de artikelen 31 en 52 opleggen.
Het paritair comité deelt zijn advies mede binnen twee maanden na verzoek daartoe; na het verstrijken van deze termijn mag een beslissing worden genomen.
```

### employment-contracts-act-1978-recopy-2026-12 p-1f9b13dc7d9fba9deffcaef5 (context by lk-5b514011-09c9-4b8e-8e58-e2212c7bf322)

```text
Art. 30bis.<Ingevoegd bij W 1991-05-29/31, art. 1, 023; Inwerkingtreding : 20-07-1991> [1 § 1.]1 De werknemer heeft het recht om van het werk afwezig te zijn om dwingende redenen.
De nadere regelen voor de uitoefening van dat recht en inzonderheid de duur van de afwezigheid, de ervoor in aanmerking komende gebeurtenissen en gebeurlijk het aantal dagen van die afwezigheid worden vastgesteld bij een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad en, wat de werknemers betreft waarop voornoemde collectieve arbeidsovereenkomst niet van toepassing is door de Koning. [1 De aldus vastgestelde duur van de afwezigheid bedraagt minstens tien arbeidsdagen per kalenderjaar.]1
Onverminderd gunstiger bepalingen kan de Koning voor de werknemers die niet worden bedoeld door de collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad het aantal dagen vaststellen gedurende welke de werknemer van het werk mag wegblijven met behoud van loon.
[1 § 2. De werknemer heeft het recht om, in het kader van paragraaf 1, van het werk afwezig te zijn gedurende maximaal vijf, al dan niet aaneensluitende, dagen per kalenderjaar, met het oog op het verlenen van persoonlijke zorg of steun aan een gezinslid of een familielid dat om een ernstige medische reden behoefte heeft aan aanzienlijke zorg of steun, volgens de voorwaarden en regels waarin deze paragraaf voorziet.
Voor de toepassing van deze paragraaf wordt verstaan onder:
1° gezinslid: elke persoon die samenwoont met de werknemer;
2° familielid: de echtgenoot van de werknemer of de persoon met wie de werknemer wettelijk samenwoont, zoals geregeld door de artikelen 1475 en volgende van het oud Burgerlijk Wetboek, alsook de bloedverwanten tot de eerste graad van de werknemer;
3° een ernstige medische reden als gevolg waarvan men behoefte heeft aan aanzienlijke zorg of steun: elke gezondheidstoestand, al dan niet het gevolg van een ziekte of medische ingreep, die door de behandelende arts als dusdanig wordt beschouwd en waarbij de arts oordeelt dat er behoefte is aan aanzienlijke zorg of steun;
4° zorg of steun: elke vorm van sociale, familiale of emotionele bijstand of verzorging.
De werknemer die gebruik wenst te maken van het recht op zorgverlof, zoals bedoeld in deze paragraaf, stelt zijn werkgever hier vooraf van in kennis.
De werknemer bezorgt de werkgever ter staving van zijn afwezigheid zo spoedig mogelijk een attest dat in het kalenderjaar waarin het zorgverlof wordt opgenomen door de behandelend arts van het betrokken gezinslid of familielid is afgeleverd en waaruit blijkt dat dit gezinslid of familielid om een ernstige medische reden behoefte heeft aan aanzienlijke zorg of steun. Dit attest mag de medische reden zelf niet vermelden.
Het recht op zorgverlof dat op basis van deze paragraaf wordt opgenomen, wordt aangerekend op het verlof om dwingende redenen bedoeld in paragraaf 1.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, een uitkering toekennen voor elke dag zorgverlof, als bedoeld in deze paragraaf, waarvoor de werknemer niet gerechtigd is op loon in het kader van paragraaf 1, het bedrag van deze uitkering bepalen, alsmede de nadere voorwaarden en regelen tot toekenning ervan.
De werkgever stelt geen handelingen die ertoe strekken eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer die gebruik maakt van zijn recht op zorgverlof, zoals bedoeld in deze paragraaf, gedurende een periode die ingaat op het ogenblik van de kennisgeving aan de werkgever, en uiterlijk op de dag van de opname van dit zorgverlof, en eindigt een maand na de opname ervan, behalve om redenen die vreemd zijn aan de opname van het zorgverlof.
De werkgever dient te bewijzen dat zulke redenen voorhanden zijn. Op verzoek van de werknemer stelt de werkgever hem er schriftelijk van in kennis.
Zo de ingeroepen reden tot staving van het ontslag niet beantwoordt aan het bepaalde in het zevende lid, of bij ontstentenis van reden, betaalt de werkgever aan de werknemer een forfaitaire vergoeding gelijk aan het brutoloon voor zes maanden, onverminderd de vergoedingen verschuldigd in geval van verbreking van de arbeidsovereenkomst.
Voor de toepassing van het zevende tot en met het negende lid wordt gelijkgesteld met een ontslag door de werkgever tijdens de periode van bescherming zoals bedoeld in het zevende lid, elke handeling van de werkgever na afloop van deze periode die ertoe strekt eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer en waarvoor tijdens deze periode enige voorbereiding werd getroffen. Onder het treffen van enige voorbereiding wordt eveneens begrepen, het nemen van de ontslagbeslissing.]1
----------
(1)<W 2022-10-07/08, art. 7, 104; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978-recopy-2026-12 p-24cc75b0a494051994f30f12 (cited by lk-5b514011-09c9-4b8e-8e58-e2212c7bf322)

```text
Art. 30ter.<Ingevoegd bij W 2004-07-09/30, art. 293; Inwerkingtreding : 25-07-2004> § 1. De werknemer die in het kader van een adoptie een [3 minderjarig]3 kind in zijn gezin onthaalt, heeft, met het oog op de zorg voor dit kind, recht op een adoptieverlof gedurende een aaneengesloten periode van maximum zes weken [3 ...]3. Indien de werknemer ervoor kiest om niet het toegestane maximum aantal weken adoptieverlof op te nemen, dient het verlof ten minste een week of een veelvoud van een week te bedragen.
[3 Het adoptieverlof van zes weken per adoptieouder wordt als volgt opgetrokken voor de adoptieouder of voor beide adoptieouders samen :
1° met één week vanaf 1 januari 2019;
2° met twee weken vanaf 1 januari 2021;
3° met drie weken vanaf 1 januari 2023;
4° met vier weken vanaf 1 januari 2025;
5° met vijf weken vanaf 1 januari 2027.]3
[3 De Koning kan een vroegere datum van inwerkingtreding vastleggen voor het recht op de bijkomende weken als bedoeld in het tweede lid, 2° tot en met 5°.
Het tweede lid is enkel van toepassing op aanvragen gebeurd overeenkomstig paragraaf 3 vanaf de inwerkingtreding van de betrokken optrekking en voor zover het adoptieverlof ten vroegste aanvangt vanaf diezelfde datum van inwerkingtreding.
In geval van twee adoptieouders worden de bijkomende weken bedoeld in het tweede lid onderling tussen hen verdeeld, waarbij er, in voorkomend geval, rekening wordt gehouden met het recht op adoptieverlof van de andere adoptieouder bedoeld in artikel 18bis, § 2, van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen. De Koning kan bepalen op welke wijze de werknemer hiervan het bewijs levert.]3
De maximumduur van het adoptieverlof wordt verdubbeld wanneer het kind getroffen is door een lichamelijke of geestelijke ongeschiktheid van ten minste 66 pct of een aandoening heeft die tot gevolg heeft dat ten minste 4 punten toegekend worden in pijler 1 van de medisch-sociale schaal in de zin van de regelgeving betreffende de kinderbijslag [4 of dat ten minste 9 punten toegekend worden in alle drie de pijlers samen van de medisch-sociale schaal in de zin van de regelgeving betreffende de kinderbijslag]4.
[3 De maximumduur van het adoptieverlof wordt met twee weken per adoptieouder verlengd bij de gelijktijdige adoptie van meerdere minderjarige kinderen.]3
[5 § 1/1. Om het recht op adoptieverlof te kunnen uitoefenen, moet dit verlof een aanvang nemen binnen twee maanden volgend op de inschrijving van het kind als deel uitmakend van het gezin van de werknemer in het bevolkingsregister of in het vreemdelingenregister van de gemeente waar hij zijn verblijfplaats heeft.
Niettemin, in geval van een interlandelijke adoptie, kan het adoptieverlof al een aanvang nemen vanaf de dag na de goedkeuring van de beslissing door de bevoegde centrale autoriteit van de gemeenschap om het kind aan de adoptant toe te vertrouwen overeenkomstig artikel 361-3, 5° of artikel 361-5, 4° van het Burgerlijk Wetboek, teneinde het kind op te halen in de Staat van herkomst met het oog op zijn daadwerkelijke onthaal in het gezin.
Met betrekking tot de interlandelijke adoptie kan de Koning bepalen in welke gevallen en onder welke voorwaarden en nadere regels er kan worden afgeweken van het aaneengesloten karakter van het adoptieverlof zoals bepaald bij § 1, eerste lid.]5
§ 2. Tijdens het adoptieverlof geniet de werknemer een uitkering, waarvan het bedrag wordt bepaald door de Koning, en die de werknemer wordt uitbetaald in het raam van de verzekering voor geneeskundige verzorging en uitkeringen.
De Koning kan evenwel bepalen dat de werknemer voor een gedeelte van het adoptieverlof zijn recht op loon blijft behouden ten laste van de werkgever.
§ 3. De werknemer die gebruik wenst te maken van het recht op adoptieverlof dient zijn werkgever ten minste één maand vóór de opname van het verlof hiervan schriftelijk op de hoogte te brengen. [5 Deze termijn kan in overeenstemming tussen de werkgever en de werknemer worden ingekort.]5
De kennisgeving gebeurt door middel van een aangetekend schrijven of door overhandiging van een geschrift, waarvan het duplicaat voor ontvangst wordt ondertekend door de werkgever. De kennisgeving dient de begin- en einddatum van het adoptieverlof te vermelden.
De werknemer dient uiterlijk op het ogenblik waarop het adoptieverlof ingaat, aan de werkgever de documenten te verstrekken ter staving van de gebeurtenis die het recht op adoptieverlof doet ontstaan.
```

### employment-contracts-act-1978-recopy-2026-12 p-e882fa7a412059bcaf4a9a7e (cited by lk-5b514011-09c9-4b8e-8e58-e2212c7bf322)

```text
§ 4. De werkgever mag geen handeling stellen die tot ertoe strekt eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer die gebruik maakt van zijn recht op adoptieverlof, gedurende een periode die ingaat twee maanden vóór de opname van dit verlof en eindigt één maand na het einde ervan, behalve om redenen die vreemd zijn aan de opname van het adoptieverlof.
De werkgever dient te bewijzen dat zulke redenen voorhanden zijn.
Zo de ingeroepen reden tot staving van het ontslag niet beantwoordt aan het bepaalde in het eerste lid of bij ontstentenis van reden, moet de werkgever aan de werknemer een forfaitaire vergoeding betalen gelijk aan het [6 brutoloon voor zes maanden]6, onverminderd de vergoedingen verschuldigd in geval van verbreking van de arbeidsovereenkomst.
Deze vergoeding mag evenwel niet worden samen genoten met andere vergoedingen die zijn bepaald in het kader van een bijzondere beschermingsprocedure tegen ontslag.
[6 § 5. Wanneer de werknemer die zijn werkgever overeenkomstig paragraaf 3, eerste en tweede lid, op de hoogte heeft gebracht van de opname van het adoptieverlof, zijn arbeidsovereenkomst voor uitvoering van tijdelijke arbeid of zijn arbeidsovereenkomst voor een bepaalde tijd niet hernieuwd ziet, wordt deze niet-hernieuwing geacht verband te houden met de opname van het adoptieverlof.
Op verzoek van de werknemer stelt de werkgever hem schriftelijk in kennis van de redenen voor de niet-hernieuwing. De werkgever dient te bewijzen dat de niet-hernieuwing van de betrokken arbeidsovereenkomst vreemd is aan de opname van het adoptieverlof.
Zo de ingeroepen reden tot staving van de niet-hernieuwing van de betrokken arbeidsovereenkomst niet vreemd is aan de opname van het adoptieverlof, of bij ontstentenis van reden, zal de werkgever aan de werknemer een forfaitaire vergoeding betalen die gelijk is aan het brutoloon voor drie maanden.
Voor de toepassing van deze paragraaf wordt de gebruiker van een uitzendkracht beschouwd als de werkgever.]6
----------
(3)<W 2018-09-06/12, art. 2, 092; Inwerkingtreding : 01-01-2019>
(4)<W 2018-12-14/02, art. 2, 093; Inwerkingtreding : 31-12-2018>
(5)<W 2018-09-06/12, art. 2/1, 092; Inwerkingtreding : 01-01-2019>
(6)<W 2022-10-07/08, art. 8, 104; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978-recopy-2026-12 p-3d86d545d956b35cea9d92d8 (context by lk-5b514011-09c9-4b8e-8e58-e2212c7bf322)

```text
Art. 30quater.<Ingevoegd bij W 2007-04-27/35, art. 57, Inwerkingtreding : 08-05-2007> § 1. De werknemer die is aangesteld als pleegouder door de rechtbank, door een door de gemeenschap erkende dienst voor pleegzorg, door de diensten van l'Aide à la Jeunesse of door het Comité Bijzondere Jeugdbijstand heeft het recht om van het werk afwezig te zijn voor de vervulling van verplichtingen en opdrachten of om het hoofd te bieden aan situaties die voortvloeien uit de plaatsing in zijn gezin van één of meerdere personen die in het kader van die pleegzorg aan hem zijn toevertrouwd. De duur van de afwezigheid mag 5 dagen per jaar niet overschrijden. Indien het pleeggezin bestaat uit twee werknemers, die beiden zijn aangesteld als pleegouder, dienen deze dagen onder hen te worden verdeeld.
§ 2. Onverminderd gunstiger regelingen kan de Koning, na advies van de Nationale Arbeidsraad, op algemene wijze, het aantal dagen, bedoeld in § 1, verhogen.
Vanaf 1 januari 2008 verhoogt de Koning, na advies van de Nationale Arbeidsraad, het aantal dagen, bedoeld in § 1, tot maximum 10 per kalenderjaar en per gezin.
De Koning bepaalt tevens, na advies van de Nationale Arbeidsraad, wat moet worden begrepen onder pleegouder en pleeggezin en stelt de nadere regelen vast voor de uitoefening van het recht op afwezigheid van het werk, inzonderheid de soort plaatsing, de soort verplichtingen, opdrachten en situaties die voortvloeien uit de plaatsing in zijn gezin en de wijze en het tijdstip waarop de werkgever moet verwittigd worden. De Koning kan eveneens het in § 1 bedoelde aantal dagen aanpassen ten aanzien van sommige categorieën van werknemers.
```

### employment-contracts-act-1978-recopy-2026-12 p-69a0e5d305a2c00bac81c0b8 (context by lk-5b514011-09c9-4b8e-8e58-e2212c7bf322)

```text
Art. 29.[1 In alle gevallen waarin de uitvoering van de arbeidsovereenkomst wordt geschorst en de werknemer recht heeft op uitkeringen wegens tijdelijke werkloosheid, met uitzondering van de schorsing van de uitvoering van de arbeidsovereenkomst wegens overmacht, heeft de werknemer waarvan het maandloon niet hoger is dan 4.000 euro, voor iedere dag die wordt gedekt door een tijdelijke werkloosheidsuitkering, recht op een toeslag van 5 euro, dit onverminderd de wettelijke of conventionele supplementen bedoeld in artikel 51, § 8, en artikel 77/4, § 7. De werknemer waarvan het maandloon hoger is dan 4.000 euro heeft recht op die toeslag van zodra hij in hetzelfde jaar bij dezelfde werkgever meer dan 26 dagen tijdelijke werkloosheid telt, [2 en dit voor elke dag gedekt door een tijdelijke werkloosheidsuitkering vanaf de 27e dag]2, de dagen tijdelijke werkloosheid wegens overmacht buiten beschouwing gelaten.
Het bedrag van de in het eerste lid bedoelde toeslag is gekoppeld aan de spilindex geldend op 1 januari 2024 en wordt verhoogd of verminderd overeenkomstig de bepalingen van de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de openbare schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmee rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld.
De werkgever is ertoe gehouden deze toeslag te betalen, tenzij de betaling daarvan door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst ten laste wordt gelegd van het Fonds voor Bestaanszekerheid.
[3 De werkgever is er niet toe gehouden deze toeslag te betalen indien de werknemer de toepassing geniet van een collectieve arbeidsovereenkomst die hem, in geval van tijdelijke werkloosheid, de betaling van een percentage van zijn loon waarborgt en alleen voor zover dit percentage de werknemer een bedrag waarborgt dat ten minste gelijkwaardig is aan datgene waarop hij krachtens het eerste lid recht zou hebben.]3]1
----------
(1)<W 2023-11-05/04, art. 21, 113; Inwerkingtreding : 01-01-2024>
(2)<W 2023-12-22/06, art. 100, 112; Inwerkingtreding : 01-01-2024>
(3)<W 2023-12-22/06, art. 101, 112; Inwerkingtreding : 01-01-2024>
```

### employment-contracts-act-1978-recopy-2026-12 p-7a62843a44a9ded1d72190ce (cited by lk-5b514011-09c9-4b8e-8e58-e2212c7bf322)

```text
Art. 30.(§ 1.) De werknemer heeft het recht om van het werk afwezig te zijn, met behoud van zijn normaal loon, ter gelegenheid van familiegebeurtenissen, voor de vervulling van staatsburgerlijke verplichtingen of van burgerlijke opdrachten en in geval van (verschijning voor het gerecht). <W 1985-07-18/33, art. 6, 011> <W 2001-08-10/59, art. 27, 047; Inwerkingtreding : 01-07-2002>
Om gerechtigd te zijn op het loon moet de werknemer de werkgever vooraf verwittigen; indien dit hem niet mogelijk is, moet hij de werkgever zo spoedig mogelijk verwittigen; hij moet het verlof gebruiken voor het doel waarvoor het is toegestaan.
Onverminderd gunstiger bepalingen van individuele of collectieve arbeidsovereenkomsten, bepaalt de Koning, na advies van de Nationale Arbeidsraad welke familiegebeurtenissen, staatsburgerlijke verplichtingen en burgerlijke opdrachten alsmede welke verschijningen voor het gerecht in aanmerking komen voor de toepassing van het eerste lid. Onder dezelfde voorwaarden stelt de Koning voor alle werknemers het aantal dagen vast gedurende welke de werknemer van het werk mag wegblijven met behoud van loon. Daarenboven kan Hij de vereisten inzake de regelmatige aanwezigheid vaststellen.
[§ 2. [4 De werknemer heeft het recht om van het werk afwezig te zijn, ter gelegenheid van de geboorte van een kind waarvan de afstamming langs zijn zijde vaststaat, gedurende vijftien dagen, door hem te kiezen binnen vier maanden te rekenen vanaf de dag van de bevalling.
Het recht op vijftien dagen geboorteverlof, zoals bedoeld in het eerste lid, wordt opgetrokken tot twintig dagen voor de geboortes die plaatsvinden vanaf 1 januari 2023.]4
[1 Bij ontstentenis van een werknemer bedoeld in het [3 eerste lid]3, komt datzelfde recht toe aan de werknemer die op het ogenblik van geboorte :
1° [4 ...]4
2° wettelijk samenwoont met diegene ten aanzien van wie de afstamming vaststaat en bij wie het kind zijn hoofdverblijfplaats heeft, en niet is verbonden door een band van bloedverwantschap die leidt tot een huwelijksverbod waarvoor de Koning geen ontheffing kan verlenen;
3° sedert een onafgebroken periode van drie jaar voorafgaand aan de geboorte op permanente en affectieve wijze samenwoont met diegene ten aanzien van wie de afstamming vaststaat en bij wie het kind zijn hoofdverblijfplaats heeft, en niet is verbonden door een band van bloedverwantschap die leidt tot een huwelijksverbod waarvoor de Koning geen ontheffing kan verlenen. Het bewijs van samenwoning en hoofdverblijf wordt geleverd aan de hand van een uittreksel uit het bevolkingsregister. [4 De voorwaarde onder 2° en 3° inzake de hoofdverblijfplaats van het kind is niet van toepassing wanneer het kind levenloos wordt geboren.]4
Slechts één werknemer heeft het recht op [4 geboorteverlof]4, zoals bedoeld in het vorige lid, ter gelegenheid van de geboorte van eenzelfde kind. De werknemers, die recht op [4 geboorteverlof]4 openen door het [3 derde lid]3 respectievelijk [4 ...]4 2° en 3°, hebben achtereenvolgens voorrang op elkaar.
Het recht op moederschapsverlof, zoals bedoeld in artikel 39 van de arbeidswet van 16 maart 1971, sluit, in voorkomend geval, voor een zelfde ouder het recht op [4 geboorteverlof]4 uit, dat wordt geopend door de vorige leden.
Het recht op [4 geboorteverlof]4, dat wordt geopend door het [3 derde lid]3, wordt, in voorkomend geval, in mindering gebracht van het recht op adoptieverlof, zoals bedoeld in artikel 30ter. Het brengt in voorkomend geval, evenmin andere burgerlijke, sociale of economische rechten met zich mee.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels inzake de toekenning van [4 geboorteverlof]4, bij voldoen aan de voorwaarden zoals omschreven in het [3 derde lid]3.]1
Gedurende de eerste drie dagen afwezigheid geniet de werknemer het behoud van zijn loon. <W 2008-12-22/32, art. 131, 069; Inwerkingtreding : 01-04-2009; zie ook art. 135>
Gedurende de volgende [4 twaalf dagen]4 [3 en de bijkomende dagen als bedoeld in het tweede lid, [4 ...]4]3 geniet de werknemer een uitkering waarvan het bedrag wordt bepaald door de Koning en die hem wordt uitbetaald in het raam van de verzekering voor geneeskundige verzorging en uitkeringen.] <W 2001-08-10/59, art. 27, 047; Inwerkingtreding : 01-07-2002>
§ 3. (oude § 3) (...) <W 2004-07-09/30, art. 292, 058; Inwerkingtreding : 25-07-2004>
(§ 3. (oude § 4) De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, (nadere regels vastleggen) inzake toepassing van het in (§ 2) bedoelde recht ten aanzien van bepaalde werknemers die niet worden tewerkgesteld in een arbeidsregeling gespreid over 5 dagen per week. In dit geval kan de Koning de bepaling van artikel 4, § 2 van de wet van 17 maart 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen niet toepasselijk verklaren. <Erratum, zie B.St. 04.10.2002, p. 45091>) <W 2002-08-02/45, art. 95, 054 Inwerkingtreding : 29-08-2002> <W 2004-07-09/30, art. 292, 058; Inwerkingtreding : 25-07-2004>
[4 § 3/1. De werknemer die gebruik wenst te maken van het recht op geboorteverlof, zoals bedoeld in paragraaf 2, stelt zijn werkgever hier vooraf van in kennis.]4
[2 § 4. De werkgever stelt geen handelingen die ertoe strekken eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer die gebruik maakt van zijn recht op [4 geboorteverlof]4, gedurende een periode die ingaat op het ogenblik [4 van de kennisgeving aan de werkgever en uiterlijk op de eerste dag van het geboorteverlof en eindigt vijf maanden te rekenen vanaf de dag van de bevalling]4, behalve om redenen die vreemd zijn aan de opname van het [4 geboorteverlof]4.
De werkgever levert het bewijs dat zulke redenen voorhanden zijn. [4 Op verzoek van de werknemer stelt de werkgever hem er schriftelijk van in kennis.]4
```

### employment-contracts-act-1978-recopy-2026-12 p-7d3c2487f6875f55b6d04330 (context by lk-5b514011-09c9-4b8e-8e58-e2212c7bf322)

```text
Zo de ingeroepen reden tot staving van het ontslag niet beantwoordt aan het bepaalde in het eerste lid of bij ontstentenis van reden, betaalt de werkgever aan de werknemer een forfaitaire vergoeding gelijk aan het [4 brutoloon voor zes maanden]4, onverminderd de vergoedingen verschuldigd in geval van verbreking van de arbeidsovereenkomst.
Deze vergoeding wordt evenwel niet samen genoten met andere vergoedingen die zijn bepaald in het kader van een bijzondere beschermingsprocedure tegen ontslag.]2
[4 Voor de toepassing van deze paragraaf wordt gelijkgesteld met een ontslag door de werkgever tijdens de periode van bescherming zoals bedoeld in het eerste lid, elke handeling van de werkgever na afloop van deze periode die ertoe strekt eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer en waarvoor tijdens deze periode enige voorbereiding werd getroffen. Onder het treffen van enige voorbereiding wordt eveneens begrepen, het nemen van de ontslagbeslissing.]4
[4 § 5. Wanneer de werknemer wiens werkgever op de hoogte is van de geboorte van een kind voor wie de werknemer gerechtigd is op geboorteverlof als bedoeld in paragraaf 2, zijn arbeidsovereenkomst voor uitvoering van tijdelijke arbeid of zijn arbeidsovereenkomst voor een bepaalde tijd niet hernieuwd ziet, wordt deze niet-hernieuwing geacht verband te houden met de geboorte van het kind.
Op verzoek van de werknemer stelt de werkgever hem schriftelijk in kennis van de redenen voor de niet-hernieuwing. De werkgever dient te bewijzen dat de niet-hernieuwing van de betrokken arbeidsovereenkomst vreemd is aan de geboorte van het kind.
Zo de ingeroepen reden tot staving van de niet-hernieuwing van de betrokken arbeidsovereenkomst niet vreemd is aan de geboorte van het kind, of bij ontstentenis van reden, zal de werkgever aan de werknemer een forfaitaire vergoeding betalen die gelijk is aan het brutoloon voor drie maanden.
Voor de toepassing van deze paragraaf wordt de gebruiker van een uitzendkracht beschouwd als de werkgever.]4
----------
(1)<W 2011-04-13/09, art. 5, 072; Inwerkingtreding : 20-05-2011>
(2)<W 2011-06-11/17, art. 2, 074; Inwerkingtreding : 30-07-2011>
(3)<W 2020-12-20/09, art. 63, 098; Inwerkingtreding : 01-01-2021>
(4)<W 2022-10-07/08, art. 6, 104; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978-recopy-2026-12 p-3e9e65a1d5f3dc52f3c5ac84 (cited by lk-5d00c73c-8c45-4903-be37-16048a905d2f, lk-68e8d040-21b7-464c-b9c0-e6c40f7a9f58)

```text
Art. 77/4.[1 § 1. Bij gebrek aan werk, wegens economische oorzaken, mag de uitvoering van de overeenkomst geheel worden geschorst of kan een regeling van gedeeltelijke arbeid met ten minste twee arbeidsdagen per week worden ingevoerd.
Van de in het eerste lid geboden mogelijkheid mag enkel gebruik worden gemaakt, mits kennisgeving wordt gedaan door aanplakking op een goed zichtbare plaats in de lokalen van de onderneming, ten minste zeven dagen vooraf, de dag van aanplakking niet inbegrepen.
De kennisgeving moet vermelden :
1° naam, voornamen en gemeente van de woonplaats van de bedienden van wie de uitvoering van de overeenkomst wordt geschorst;
2° het aantal schorsingsdagen en de data waarop de uitvoering van de overeenkomst voor elke bediende geschorst zal zijn;
3° de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan, en de datum waarop die schorsing of die regeling een einde zal nemen;
[5 4° De verbintenis van de werkgever om de bepalingen van artikel 30quinquies, tweede lid, na te leven.]5
De aanplakking kan worden vervangen door een geschreven kennisgeving aan iedere bediende van wie de uitvoering van de overeenkomst wordt geschorst, ten minste zeven dagen vooraf, de dag van de kennisgeving niet inbegrepen. Die kennisgeving moet de in het derde lid, 2° [5 , 3° en 4°]5, bedoelde vermeldingen aangeven.
Mededeling van de aanplakking of van de individuele kennisgeving wordt de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever aan de Rijksdienst voor Arbeidsvoorziening verzonden op elektronische wijze, volgens de nadere regelen vastgesteld door de Koning krachtens artikel 51 van deze wet of volgens de specifieke regelen die Hij voor de toepassing van deze afdeling vaststelt.
[2 § 1/1. De werkgever is bovendien verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening volgens de nadere regels vastgesteld door de Koning krachtens artikel 51, § 3quater, of volgens de specifieke regels die Hij voor de toepassing van deze afdeling vaststelt.]2
[3 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 77/8 beschikt.]3
§ 2. Dezelfde dag van de bij § 1, tweede lid, voorziene kennisgeving, moet de werkgever aan de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, aan de vakbondsafvaardiging de economische oorzaken meedelen die de volledige schorsing van de uitvoering van de overeenkomst of de instelling van een regeling van gedeeltelijke arbeid rechtvaardigen.
§ 3. [4 ...]4
§ 4. Telkens als de werkgever het oorspronkelijk voorziene aantal schorsingsdagen verhoogt of van een regeling van gedeeltelijke arbeid overgaat naar een volledige schorsing van de uitvoering van de overeenkomst, is hij verplicht de bepalingen van § 1 van dit artikel na te leven.
§ 5. Voor de berekening van de duur van de volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, wordt er rekening gehouden met de duur welke door de werkgever in zijn kennisgeving werd aangeduid.
De werkgever mag nochtans aan de uitwerking van zijn kennisgeving een einde maken en opnieuw de regeling van volledige arbeid invoeren, indien hij hiervan door individuele kennisgeving aan de bedienden mededeling doet.
Voor de toepassing van het eerste lid wordt geen rekening gehouden met de kalenderweken volgend op de beëindiging van de kennisgeving overeenkomstig het tweede lid, indien deze kennisgeving in de bij § 1, vijfde lid, voorziene vormen aan de Rijksdienst voor Arbeidsvoorziening voorafgaandelijk werd meegedeeld.
§ 6. De werkgever die zich niet gedraagt naar de bepalingen van § 1, betreffende de formaliteiten van de kennisgeving, is gehouden aan de bediende zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst.
De werkgever die zich niet gedraagt naar de bepalingen waarbij de duur wordt beperkt van de volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, vastgesteld bij § 1, of door de werkgever ter kennis gebracht, is verplicht het normaal loon aan de bediende te betalen gedurende de periode die deze grenzen te buiten gaat.
[2 De werkgever die zich niet gedraagt naar de bepalingen van § 1/1 is verplicht aan de bediende zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is. Leeft de werkgever de in § 1/1 bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling. Voor de toepassing van dit lid wordt rekening gehouden met het normaal loon, zoals bepaald door de Koning voor de toepassing van artikel 51, § 7, derde lid.
```

### employment-contracts-act-1978-recopy-2026-12 p-971537648acec870271398cf (cited by lk-5d00c73c-8c45-4903-be37-16048a905d2f, lk-68e8d040-21b7-464c-b9c0-e6c40f7a9f58)

```text
De werkgever die zich niet gedraagt naar de in het eerste en het derde lid bedoelde bepalingen, is gehouden aan de bediende zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst; hij is tevens gehouden aan de bediende, in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is, een normaal loon, waarvan het bedrag bepaald is door de Koning voor de toepassing van artikel 51, § 7, derde lid, te betalen. Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling.]2
§ 7. De werkgever is ertoe gehouden om voor elke dag waarop niet wordt gewerkt in toepassing van dit artikel een supplement te betalen bovenop de werkloosheidsuitkeringen verschuldigd aan de bediende wegens schorsing van de uitvoering van de overeenkomst.
In afwijking van het eerste lid kan de betaling van dit supplement ten laste worden gelegd van het Fonds voor Bestaanszekerheid door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
Het bedrag van dit supplement wordt vastgesteld door de collectieve arbeidsovereenkomst overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités of door het ondernemingsplan zoals voorzien in afdeling 1 van dit hoofdstuk.
Dit supplement is minstens gelijkwaardig aan het supplement toegekend aan de werklieden van dezelfde werkgever die genieten van werkloosheidsuitkeringen in geval van schorsing van de uitvoering van de overeenkomst in toepassing van artikel 51 of, bij ontstentenis van dergelijke werklieden, aan het supplement voorzien door de collectieve arbeidsovereenkomst gesloten in het paritair orgaan waaronder de werkgever zou ressorteren indien hij werklieden zou tewerkstellen of, bij ontstentenis van dergelijke collectieve overeenkomst, aan het minimumbedrag voorzien door of krachtens dit artikel 51.
Bij ontstentenis van een collectieve arbeidsovereenkomst zoals bedoeld in het derde lid, wordt het minimumbedrag van het supplement vastgelegd op 5 euro per dag waarop niet wordt gewerkt in toepassing van dit hoofdstuk, behalve in geval van afwijking toegestaan overeenkomstig artikel 77/1, § 6, door de Commissie bedoeld in artikel 77/1, § 3.]1
[3 De werkgever moet aan de bediende minstens het dubbele betalen van het minimumbedrag van het supplement bedoeld in het vijfde lid voor elke werkloosheidsdag in toepassing van artikel 77/4 tijdens de welke de bediende geen recht heeft gehad uit hoofde van de werkgever op de in artikel 77/8, tweede lid, bedoelde opleiding.]3
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 21, 071; Inwerkingtreding : 01-01-2012>
(2)<W 2012-06-22/02, art. 13, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1°)>
(3)<W 2012-12-27/06, art. 49, 077; Inwerkingtreding : onbepaald >
(4)<W 2013-12-26/08, art. 43, 080; Inwerkingtreding : 01-01-2014>
(5)<W 2018-01-15/02, art. 10, 086; Inwerkingtreding : 15-02-2018>
```

### employment-contracts-act-1978-recopy-2026-12 p-5dc92cbe5924a21c544a3228 (context by lk-5d00c73c-8c45-4903-be37-16048a905d2f, lk-68e8d040-21b7-464c-b9c0-e6c40f7a9f58)

```text
Art. 77/5. [1 § 1. De uitvoering van de overeenkomst kan bij toepassing van artikel 77/4 maar worden geschorst, wanneer de bediende al zijn volledige dagen inhaalrust waarop hij recht heeft ingevolge de artikelen 16 en 26bis van de arbeidswet van 16 maart 1971, de artikelen 7, § 3, en 8, § 3, van de wet van 14 december 2000 tot vaststelling van sommige aspecten van de organisatie van de arbeidstijd in de openbare sector en de artikelen 11 en 12 van de wet van 4 januari 1974 betreffende de feestdagen, reeds heeft toegekend gekregen.
§ 2. De in § 1 bedoelde schorsing moet eveneens worden verdaagd zolang, bij toepassing van artikel 20bis van de arbeidswet van 16 maart 1971, de prestaties van de werknemer de gemiddelde wekelijkse arbeidsduur over de periode die de schorsing van de uitvoering van de overeenkomst voorafgaat, overschrijden.
De werkgever mag volledige rustdagen toekennen om deze gemiddelde wekelijkse arbeidsduur na te leven.]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 22, 071; Inwerkingtreding : 01-01-2012>
```

### employment-contracts-act-1978-recopy-2026-12 p-d566ab74640364c4563b2dd7 (context by lk-5d00c73c-8c45-4903-be37-16048a905d2f)

```text
Art. 77/7. [1 De bij artikel 77/4 bedoelde regeling van volledige schorsing van de uitvoering van de overeenkomst en de regeling van gedeeltelijke arbeid, kunnen worden ingevoerd voor de periodes voorzien in de in afdeling 1 bedoelde collectieve arbeidsovereenkomsten of ondernemingsplan en dit voor maximaal respectievelijk zestien of zesentwintig kalenderweken per kalenderjaar.
Elke kennisgeving moet betrekking hebben op één kalenderweek of meerdere kalenderweken in geval het gaat om een regeling van volledige schorsing van de uitvoering van de overeenkomst of om een regeling van gedeeltelijke arbeid met ten minste twee arbeidsdagen per week.
Ingeval over eenzelfde jaar de regeling van volledige schorsing van de uitvoering van de overeenkomst en de regeling van gedeeltelijke arbeid met mekaar gecombineerd worden, vormen twee weken van de regelingen van gedeeltelijke arbeid het equivalent van een week volledige schorsing van de uitvoering van de overeenkomst.]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 24, 071; Inwerkingtreding : 01-01-2012>
```

### employment-contracts-act-1978-recopy-2026-12 p-22401e8e653174c47d871eb1 (cited by lk-5d00c73c-8c45-4903-be37-16048a905d2f)

```text
Art. 77/8. [1 De Koning bepaalt de vorm en de inhoud van het opleidingsplan bedoeld in artikel 77/4, § 1/1, tweede lid, evenals de nadere regels van de bewaring of de verzending ervan aan de Rijksdienst voor Arbeidsvoorziening krachtens artikel 51ter, eerste lid.
Het type van opleidingen die moeten verleend worden in uitvoering van het opleidingsplan wordt vastgesteld volgens de door de Koning krachtens artikel 51ter, tweede lid, bepaalde nadere regelen.]1
----------
(1)<Ingevoegd bij W 2012-12-27/06, art. 50, 077; Inwerkingtreding : onbepaald >
HOOFDSTUK III. _ Einde van de overeenkomst.
Afdeling 1. - [1 ...]1
----------
(1)<W 2013-12-26/08, art. 45, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-c7fb7a14aca5f997617936e0 (context by lk-5d00c73c-8c45-4903-be37-16048a905d2f)

```text
Art. 78.
<Opgeheven bij W 2013-12-26/08, art. 46, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-826cfc99f86c22d016abd69d (context by lk-60c39269-9105-4655-8fa2-7c9115176ab7)

```text
Art. 21. Bij het einde van de overeenkomst is de werkgever verplicht de werknemer (...) (alle sociale bescheiden en) een getuigschrift te overhandigen (, hetzij in papieren vorm, hetzij in elektronische vorm,) waarop enkel de begin- en de einddatum van de overeenkomst en de aard van de verrichte arbeid worden vermeld. <W 1985-07-18/33, art. 1, 011> <W 2007-06-03/81, art. 20, 068; Inwerkingtreding : 02-08-2007>
Dat getuigschrift mag geen enkel andere vermelding bevatten, tenzij op uitdrukkelijk verzoek van de werknemer.
```

### employment-contracts-act-1978-recopy-2026-12 p-1bad7f3e93cce66c3928c49a (cited by lk-60c39269-9105-4655-8fa2-7c9115176ab7)

```text
Art. 21/1. [1 Bij het einde van de overeenkomst heeft de werknemer het recht om binnen de termijn van een maand vanaf de datum van beëindiging van de overeenkomst het gebruiksrecht terug te vragen van het mobiele nummer waarvan hijzelf voor het sluiten van de arbeidsovereenkomst het gebruiksrecht bezat, maar dat bij de aanvang of tijdens de uitvoering van de arbeidsovereenkomst werd overgedragen aan de werkgever. Om zijn recht te doen gelden, dient de werknemer zijn verzoek schriftelijk en met vermelding van de datum in te dienen. De werkgever kan de teruggave van het gebruiksrecht niet weigeren wanneer het verzoek conform de nadere voorwaarden is ingediend.]1
----------
(1)<Ingevoegd bij W 2023-12-18/08, art. 2, 115; Inwerkingtreding : 01-01-2024>
```

### employment-contracts-act-1978-recopy-2026-12 p-ee8b2d0f85d835fb8bffbe51 (context by lk-60c39269-9105-4655-8fa2-7c9115176ab7)

```text
Art. 22. De werkgever is aansprakelijk voor het gebrekkig werk, te wijten aan de slechte hoedanigheid van de door hem geleverde grondstoffen, gegevens, gereedschappen of apparatuur.
```

### employment-contracts-act-1978-recopy-2026-12 p-4a18524815897c8c2593e09a (cited by lk-62bd095c-85dd-47b5-8420-9925fd0d1aea)

```text
Art. 54.§ 1. In geval van arbeidsongeschiktheid wegens een arbeidsongeval, een ongeval op de weg naar of van het werk, of een beroepsziekte, heeft de werkman recht op het normaal loon gedurende een periode van zeven dagen vanaf de eerste dag van de arbeidsongeschiktheid.
De arbeidsdag die onderbroken wordt wegens een arbeidsongeval, een ongeval op de weg naar of van het werk, of een beroepsziekte en die aan de door het ongeval getroffen of zieke werkman uitbetaald wordt krachtens de bepalingen van artikel 27, moet worden beschouwd als de eerste dag van deze periode.
§ 2. In afwijking van de artikelen 22 en 25 van de arbeidsongevallenwet van 10 april 1971 en van de artikelen 34 en 35 van de gecoördineerde wetten van 3 juni 1970 betreffende de schadeloosstelling voor beroepsziekten, zijn de in de artikelen 49 en 58 van de arbeidsongevallenwet bedoelde maatschappij, verzekeringskas of [1 Fedris]1, alsmede het in artikel 4 van genoemde gecoördineerde wetten van 3 juni 1970 bedoelde [1 Fedris]1 ertoe gehouden de dagelijkse vergoedingen, die aan de werkman verschuldigd zijn, voor dezelfde periode aan de werkgever te storten.
In dat geval zijn de in artikel 43 van de voormelde wet van 10 april 1971 en in artikel 42 van de voormelde gecoördineerde wetten van 3 juni 1970 bedoelde bijdragen, niet verschuldigd.
De werkgever is verplicht aan de werkman de dagelijkse vergoedingen te storten die betrekking hebben hetzij op de dagen van gewone inactiviteit van de onderneming, hetzij op de dagen waarop de uitvoering van de overeenkomst bij toepassing van artikel 50 of 51 wordt geschorst.
De in het vorige lid bedoelde vergoedingen worden, voor de toepassing van de bepalingen betreffende de sociale zekerheid, met loon gelijkgesteld.
§ 3. Het totaal bedrag van het loon en van de dagelijkse vergoedingen, dat aan de door ongeval of ziekte getroffen werkman door de werkgever is verschuldigd bij toepassing van dit artikel, mag het bedrag van het loon niet overschrijden waarop deze werkman normaal aanspraak kan maken voor arbeidsprestaties met betrekking tot een periode van zeven dagen.
§ 4. De werkgever kan tegen derden die aansprakelijk zijn voor de in § 1 bedoelde ongeval of ziekte een rechtsvordering instellen tot terugbetaling van het loon dat aan het slachtoffer werd betaald en van de sociale bijdragen waartoe de werkgever door de wet of door een individuele of collectieve arbeidsovereenkomst is gehouden.
----------
(1)<KB 2018-09-06/13, art. 13, 090; Inwerkingtreding : 01-01-2017>
```

### employment-contracts-act-1978-recopy-2026-12 p-c9d6654cfd0e261e05ff81ee (context by lk-62bd095c-85dd-47b5-8420-9925fd0d1aea)

```text
Art. 55. <W 1989-12-22/31, art. 241, 019; Inwerkingtreding : 09-01-1990> Zo de werkster buiten de periodes van verlof of van arbeidsonderbreking vastgesteld bij artikel 39 van de arbeidswet van 16 maart 1971 arbeidsongeschikt is ten gevolge van zwangerschap of bevalling, zijn de bepalingen van artikel 52 van toepassing.
```

### employment-contracts-act-1978-recopy-2026-12 p-afab4b4a0761b5a329647668 (context by lk-62bd095c-85dd-47b5-8420-9925fd0d1aea)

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
Dossiernummer : 1978070301
Naar boven
Naar boven
```

### employment-contracts-act-1978-recopy-2026-12 p-de9fd65be2fb90befd11ddbb (cited by lk-62bd095c-85dd-47b5-8420-9925fd0d1aea)

```text
Titel
1978070303
3 JULI 1978. - Wet betreffende de arbeidsovereenkomsten. (NOTA : art. 3bis-3ter gewijzigd met ingang op een onbepaalde datum bij W 2018-01-15/02, art. 11 en 18; Inwerkingtreding : onbepaald )(NOTA : Raadpleging van vroegere versies vanaf 28-04-1981 en tekstbijwerking tot 15-06-2026)
Publicatie: 22 augustus 1978
Nummer: 1978070303
bladzijde: 9277
Dossiernummer: 1978-07-03/01
Inwerkingtreding : 1 september 1978
119 gearchiveerde versies
1786 uitvoeringbesluiten
```

### employment-contracts-act-1978-recopy-2026-12 p-9206c05e2de15eb75ff2a5ee (context by lk-62bd095c-85dd-47b5-8420-9925fd0d1aea)

```text
Inhoudstafel
TITEL I. _ DE ARBEIDSOVEREENKOMST IN HET ALGEMEEN.
HOOFDSTUK I. _ Algemene bepalingen.
```

### employment-contracts-act-1978-recopy-2026-12 p-25e94b8840417e58ae3334f7 (context by lk-68e8d040-21b7-464c-b9c0-e6c40f7a9f58)

```text
Art. 77/3. [1 Ten minste veertien dagen voordat hij artikel 77/4 kan toepassen, moet de werkgever een formulier, overeenkomstig het model vastgelegd door de Minister bevoegd voor Werk, bij aangetekend schrijven ter kennis geven aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is, waarbij hij bewijst dat hij aan de voorwaarden voorzien in artikel 77/1 voldoet.
Indien hij zich beroept op de eerste voorwaarde van artikel 77/1, § 4, voegt hij bij dit formulier de btw-aangiften van de betrokken kwartalen.
De dag van de kennisgeving voorzien in lid 1, moet de werkgever aan de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, aan de vakbondsafvaardiging, een kopie van deze kennisgeving meedelen.]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 20, 071; Inwerkingtreding : 01-01-2012>
```

### employment-contracts-act-1978-recopy-2026-12 p-6518e7ffcbf5dd66faa275b1 (context by lk-68e8d040-21b7-464c-b9c0-e6c40f7a9f58)

```text
Art. 77. Het commissieloon waarop de bediende recht heeft, wordt berekend op grond van het maandgemiddelde der commissielonen die hem zijn toegekend gedurende de twaalf maanden vóór de in artikel 28, 2°, bedoelde arbeidsonderbreking en de in de artikelen 70, 71 en 72 bedoelde arbeidsongeschiktheid of in voorkomend geval gedurende het gedeelte van die twaalf maanden tijdens hetwelk hij in dienst was.
HOOFDSTUK II/1. - [1 Regeling van schorsing van de uitvoering van de overeenkomst en regeling van gedeeltelijke arbeid]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 15, 071; Inwerkingtreding : 01-01-2012>
Afdeling 1. - [1 Toepassingsgebied]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 16, 071; Inwerkingtreding : 01-01-2012>
```

### employment-contracts-act-1978-recopy-2026-12 p-b8186e39b9cebdb0b56a2cce (cited by lk-68e8d040-21b7-464c-b9c0-e6c40f7a9f58)

```text
Art. 77/1.[1 § 1. Dit hoofdstuk is van toepassing op de bedienden en de werkgevers die onder het toepassingsgebied vallen van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.
§ 2. De toepassing van de regeling voorzien in dit hoofdstuk is evenwel beperkt tot de ondernemingen in moeilijkheden bedoeld in § 4 die gebonden zijn door :
1° een collectieve arbeidsovereenkomst, gesloten in het paritair comité en neergelegd ter griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg;
2° bij ontstentenis van een collectieve arbeidsovereenkomst bedoeld in 1°, voor de ondernemingen met een vakbondsafvaardiging, een collectieve arbeidsovereenkomst gesloten op het niveau van de onderneming. Indien binnen de twee weken na het opstarten van de onderhandelingen, via de formele uitnodiging van de vakbondsafvaardiging, om te komen tot het sluiten van een collectieve arbeidsovereenkomst op het niveau van de onderneming, geen resultaten worden bereikt, kan de werkgever de regeling bedoeld in dit hoofdstuk vooralsnog toepassen voor zover hij gebonden is door een ondernemingsplan bedoeld in dit artikel, dat is goedgekeurd overeenkomstig de procedure voorzien in § 3;
3° bij ontstentenis van een collectieve arbeidsovereenkomst als bedoeld in 1°, voor de ondernemingen zonder vakbondsafvaardiging, een ondernemingsplan als bedoeld in dit artikel, dat is goedgekeurd overeenkomstig de procedure voorzien in § 3;
4° bij ontstentenis van een collectieve arbeidsovereenkomst bedoeld in 1°, voor de ondernemingen zonder vakbondsafvaardiging, een collectieve arbeidsovereenkomst.
Het bij 2° en 3° bepaalde ondernemingsplan heeft bindende kracht ten aanzien van de bedienden en de werkgever in de onderneming.
De collectieve arbeidsovereenkomsten en de ondernemingsplannen bepaald in de punten 1° tot 4° moeten :
- uitdrukkelijk vermelden dat ze gesloten zijn in het kader van dit hoofdstuk;
- worden neergelegd ter griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg;
- maatregelen bevatten tot maximaal behoud van de tewerkstelling;
- het bedrag van het supplement bedoeld in artikel 77/4, § 7 vermelden;
- de duurtijd van de volledige schorsing van de overeenkomst of van de regeling van de gedeeltelijke arbeid bepalen, zonder dat die duurtijd de maximale duurtijd bepaald in artikel 77/7 mag overschrijden.
§ 3. Het ondernemingsplan bedoeld in § 2, eerste lid, 2° en 3°, moet door de onderneming samen met een gemotiveerde aanvraag bij aangetekend schrijven worden overgemaakt aan de Directeur-generaal van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
De Directeur-generaal legt het betrokken ondernemingsplan onmiddellijk ter beslissing voor aan de Commissie " Ondernemingsplannen " bedoeld in het hoofdstuk 3 van Titel 1 van de wet van 1 februari 2011 houdende verlenging van de crisismaatregelen en uitvoering van het interprofessioneel akkoord.
De Commissie neemt binnen de twee weken na ontvangst van het ondernemingsplan een gemotiveerde beslissing op basis van volgende criteria :
- de onderneming voldoet aan de voorwaarden tot erkenning als onderneming in moeilijkheden overeenkomstig de bepalingen van § 4;
- het ondernemingsplan voldoet aan de bepalingen van § 2;
- er wordt aangetoond dat de toepassing van de regeling voorzien in het ondernemingsplan leidt tot het vermijden van ontslagen.
De gemotiveerde beslissingen van deze Commissie worden door de Directeur-generaal van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg overgemaakt aan de betrokken ondernemingen [4 en aan de Rijksdienst voor Arbeidsvoorziening]4.
```

### employment-contracts-act-1978-recopy-2026-12 p-8c20bda94e5e192d46478809 (context by lk-68e8d040-21b7-464c-b9c0-e6c40f7a9f58)

```text
§ 4. Onder onderneming in moeilijkheden wordt begrepen :
1° de onderneming, in de zin van de juridische entiteit, met een substantiële daling van minimum 10 % van de omzet of de productie in één van de vier kwartalen voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk, vergeleken met hetzelfde kwartaal [2 [3 [4 ...]4 van een van de twee kalenderjaren die de aanvraag voorafgaat]3 ]2; als deze daling niet voortvloeit uit het laatste kwartaal voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk, dan moet de dalende trend worden bevestigd in het of de daaropvolgende kwarta(a)l(en), voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk. Als bewijs van de daling in de omzetcijfers wordt de btw-aangifte van de betreffende kwartalen als bijlage toegevoegd.
De substantiële daling van 10 % van de productie moet :
- betrekking hebben op de volledige productie van de onderneming;
- bekomen worden door een weging in functie van de belangrijkheid van de diverse producten in het productieproces en aanleiding geven tot een daaraan gerelateerde daling van de productieve arbeidsuren van de werknemers;
- bewezen worden door de indiening van een dossier dat, naast de btw-aangiften van alle betreffende kwartalen, ook documenten bevat die de vereiste daling inzake productie aantonen en die de gevolgde berekeningswijze toelichten, zoals boekhoudkundige stukken en verslagen overgemaakt aan de ondernemingsraad;
2° de onderneming, in de zin van de technische bedrijfseenheid bedoeld bij artikel 14 van de wet van 20 september 1948 houdende organisatie van het bedrijfsleven, of van de juridische entiteit of van de vestigingseenheid in de zin van de wet van 16 januari 2003 tot oprichting van een Kruispuntbank van Ondernemingen, die, tijdens het kwartaal voorafgaand aan het kwartaal tijdens het welke het formulier bedoeld bij artikel 77/3 wordt betekend, een aantal dagen tijdelijke werkloosheid wegens economische redenen voor werklieden kent van ten minste 10 % van het globaal aantal aan de Rijksdienst voor Sociale Zekerheid aangegeven dagen;
3° de onderneming, in de zin van de juridische entiteit, met een substantiële daling van de bestellingen van minimum 10 % in één van de vier kwartalen voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk, vergeleken met hetzelfde kwartaal [2 [3 [4 ...]4 van een van de twee kalenderjaren die de aanvraag voorafgaat]3 ]2; als deze daling niet voortvloeit uit het laatste kwartaal voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk, dan moet de dalende trend worden bevestigd in het of de daaropvolgende kwarta(a)l(en) voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk.
[3 4° de onderneming die door de minister van Werk wordt erkend als onderneming in moeilijkheden op basis van onvoorziene omstandigheden die op korte termijn een substantiële daling van de omzet, de productie of het aantal bestellingen tot gevolg hebben.]3
De substantiële daling van 10 % van de bestellingen moet :
- betrekking hebben op alle bestellingen van de onderneming;
- bekomen worden door een weging in functie van de belangrijkheid van de diverse bestellingen en aanleiding geven tot een daaraan gerelateerde daling van de productieve arbeidsuren van de werknemers;
- bewezen worden door de indiening van een dossier dat, naast ten indicatieve titel de btw-aangiften van alle betreffende kwartalen, ook alle documenten bevat die de vereiste daling inzake bestellingen aantonen en die de gevolgde berekeningswijze toelichten, zoals boekhoudkundige stukken en verslagen overgemaakt aan de ondernemingsraad.
[5 In afwijking op het algemene principe voorzien in deze paragraaf, kan een onderneming die niet onderworpen is aan de btw het bewijs leveren dat haar omzet, productie of bestellingen zijn gedaald op basis van alle documenten of rechtvaardigingsstukken van boekhoudkundige aard, andere dan btw-aangiften.]5
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de criteria tot erkenning van onderneming in moeilijkheden bedoeld in deze paragraaf wijzigen.
De Koning kan eveneens, bij een besluit vastgesteld na overleg in de Ministerraad, het referentiejaar bedoeld in deze paragraaf wijzigen.
§ 5. Wanneer de onderneming haar ondernemingsplan overmaakt bij aangetekend schrijven aan de Directeur-generaal van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg, moet zij het bewijs leveren dat zij voldoet aan één van de criteria van onderneming in moeilijkheden zoals bepaald in § 4, daarbij gebruik makend van het formulier en zijn bijlagen als bedoeld in artikel 77/3.
Wanneer de onderneming voor de periode bepaald in § 4, eerste lid, 2°, de toepassing van de regelingen voorzien in artikel 51 voor werklieden van ten minste 10 % van het globaal aantal aan de Rijksdienst voor Sociale Zekerheid aangegeven dagen inroept, moet zij het bewijs daarvan leveren door een verklaring op eer, daarbij gebruik makend van het formulier en zijn bijlagen, als bedoeld in artikel 77/3.
De bovenvermelde documenten en formulieren moeten gevoegd worden bij de aanvraag bepaald in § 3.
§ 6. De Commissie bedoeld in § 3, staat voor de ondernemingsplannen bedoeld in § 2, eerste lid, 3°, een afwijking toe op het bedrag van het supplement bedoeld in artikel 77/4, § 7, indien aan volgende voorwaarden is voldaan :
```

### employment-contracts-act-1978-recopy-2026-12 p-e2afb4d9bf3a8d3fc3bc6b72 (context by lk-68e8d040-21b7-464c-b9c0-e6c40f7a9f58)

```text
1° de onderneming heeft daartoe een akkoord gesloten met alle bedienden uit de onderneming;
2° de onderneming toont aan dat er effectief overleg geweest is met alle bedienden uit de onderneming.
De Commissie bedoeld in § 3, kan voor de ondernemingsplannen bedoeld in § 2, eerste lid, 2° en 3°, een afwijking toestaan op het bedrag bedoeld in artikel 77/4, § 7, indien de Commissie dit verantwoord acht. Deze beslissing moet bij unanimiteit genomen worden.
Het bedrag van het supplement vastgesteld in toepassing van deze paragraaf mag niet minder dan 2 euro zijn.]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 17, 071; Inwerkingtreding : 01-01-2012>
(2)<KB 2015-12-13/01, art. 1, 081; Inwerkingtreding : 01-01-2016>
(3)<W 2016-05-16/01, art. 28, 082; Inwerkingtreding : 02-06-2016>
(4)<W 2020-03-06/04, art. 25, 096; Inwerkingtreding : 01-05-2020>
(5)<W 2023-11-05/04, art. 15, 113; Inwerkingtreding : 03-12-2023>
Afdeling 2. - [1 Regeling van volledige schorsing van de uitvoering van de overeenkomst en regeling van gedeeltelijke arbeid]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 18, 071; Inwerkingtreding : 01-01-2012>
```

### employment-contracts-act-1978-recopy-2026-12 p-80661a834de5d1381d0c9210 (cited by lk-68e8d040-21b7-464c-b9c0-e6c40f7a9f58)

```text
Art. 77/2. [1 De werkgever waarvan de onderneming voldoet aan één van de voorwaarden bedoeld in artikel 77/1, § 4, en die gebonden is door een collectieve arbeidsovereenkomst of een ondernemingsplan bedoeld in afdeling 1 van dit hoofdstuk, kan gebruik maken van de bepalingen van deze afdeling.]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 19, 071; Inwerkingtreding : 01-01-2012>
```

### employment-contracts-act-1978-recopy-2026-12 p-3222154e907f934a806f2c01 (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4; excerpt; retrieve the complete passage with source.passages)

```text
Art. 34.[1 § 1. De arbeidsongeschiktheid ten gevolge van ziekte of ongeval, waardoor het voor de werknemer definitief onmogelijk wordt om het overeengekomen werk te verrichten, kan slechts een einde maken aan de arbeidsovereenkomst wegens overmacht nadat de procedure bepaald in paragraaf 2 gevolgd werd.
De procedure bepaald in paragraaf 2 kan slechts worden opgestart wanneer de werknemer gedurende een termijn van ten minste [2 zes]2 maanden ononderbroken arbeidsongeschikt is, en voor zover voor de werknemer geen re-integratietraject bedoeld in de codex over het welzijn op het werk lopende is. Deze termijn van [2 zes]2 maanden wordt onderbroken wanneer de werknemer effectief het werk hervat, tenzij de werknemer binnen de eerste veertien dagen van deze werkhervatting opnieuw arbeidsongeschikt wordt, in welk geval deze termijn wordt geacht niet onderbroken te zijn.
§ 2. De werknemer of de werkgever geeft aan de andere partij, evenals aan de preventieadviseur-arbeidsarts van de onderneming, door middel van een aangetekende zending, kennis van de intentie om na te gaan of het voor de werknemer definitief onmogelijk is om het overeengekomen werk te verrichten overeenkomstig de bijzondere procedure in boek I, titel 4, hoofdstuk VI, afdeling 3, van de codex over het welzijn op het werk. De kennisgeving die uitgaat van de werkgever maakt melding van het recht van de werknemer om, overeenkomstig deze bijzondere procedure opgenomen in de codex over het welzijn op het werk, aan de preventieadviseur-arbeidsarts te vragen dat de mogelijkheden voor aangepast of ander werk onderzocht worden, indien wordt vastgesteld dat het voor hem onmogelijk is het overeengekomen werk te verrichten. De kennisgeving die uitgaat van de werkgever maakt tevens melding van het recht van de werknemer om zich tijdens deze procedure te laten bijstaan door de vakbondsafvaardiging van de onderneming, overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst nr. 5 van 24 mei 1971 betreffende het statuut van de syndicale afvaardigingen van het personeel der ondernemingen.
Na ontvangst van de kennisgeving bedoeld in het eerste lid, doorloopt de preventieadviseur-arbeidsarts de bijzondere procedure zoals bepaald in boek I, titel 4, hoofdstuk VI, afdeling 3, van de codex over het welzijn op het werk.
De arbeidsovereenkomst kan slechts beëindigd worden wegens medische overmacht wanneer uit de vaststelling van de preventieadviseur-arbeidsarts waartegen geen beroep meer mogelijk is, of uit het resultaat van de beroepsprocedure opgenomen in de codex over het welzijn op het werk, blijkt dat het voor de werknemer definitief onmogelijk is om het overeengekomen werk te verrichten, en:
1° de werknemer niet gevraagd heeft de mogelijkheden voor aangepast of ander werk te onderzoeken overeenkomstig de bijzondere procedure in boek I, titel 4, hoofdstuk VI, afdeling 3, van de codex over het welzijn op het werk, hetzij,
2° de werknemer gevraagd heeft de mogelijkheden voor aangepast of ander werk te onderzoeken en de werkgever, overeenkomstig de bijzondere procedure in boek I, titel 4, hoofdstuk VI, afdeling 3, van de codex over het welzijn op het werk, het gemotiveerd verslag waarin hij toelicht waarom het opmaken van een plan voor aangepast of ander werk technisch of objectief onmogelijk is of om gegronde redenen redelijkerwijze niet kan worden geëist, heeft bezorgd aan de werknemer en aan de preventieadviseur-arbeidsarts, hetzij,
3° de werknemer gevraagd heeft de mogelijkheden voor aangepast of ander werk te onderzoeken en de werkgever, overeenkomstig de bijzondere procedure in boek I, titel 4, hoofdstuk VI, afdeling 3, van de codex over het welzijn op het werk, het plan voor aangepast of ander werk dat door de werknemer geweigerd is, heeft bezorgd aan de werknemer en aan de preventieadviseur-arbeidsarts.
Indien uit de vaststelling van de preventieadviseur-arbeidsarts, of uit het resultaat van de beroepsprocedure opgenomen in de codex over het welzijn op het werk, niet blijkt dat het voor de werknemer definitief onmogelijk is om het overeengekomen werk te verrichten, eindigt deze procedure zonder gevolg. De meest gerede partij kan de procedure bedoeld in deze paragraaf slechts opnieuw opstarten wanneer de werknemer opnieuw gedurende een termijn van ten minste [2 zes]2 maanden ononderbroken arbeidsongeschikt is, zoals bepaald in het eerste lid, te rekenen vanaf de dag na de ontvangst van de vaststelling van de preventieadviseur-arbeidsarts, hetzij, indien de werknemer beroep heeft ingediend tegen deze vaststelling, vanaf de dag na de ontvangst het resultaat van de beroepsprocedure.
§ 3. De preventieadviseur-arbeidsarts kan de persoonsgegevens, met inbegrip van gegevens betreffende de gezondheid van de werknemer, die noodzakelijk zijn voor de vaststellingen en aanbevelingen bedoeld in het kader van de bijzondere procedure opgenomen in boek I, titel 4, hoofdstuk VI, afdeling 3, van de codex over het welzijn op het werk opvragen en verwerken. Hij kan deze gegevens mits toestemming van de werknemer uitwisselen met andere binnen het kader van deze procedure betrokken artsen en derden, zoals bepaald in artikel I.4-73.- § 3 van de codex over het welzijn op het werk, en met de arts-sociaal inspecteur, met respect voor het medisch beroepsgeheim en de vertrouwelijkheid van de gegevens. De preventieadviseur-arbeidsarts is de verwerkingsverantwoordelijke in de zin van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG. De maximale bewaartermijn van deze persoonsgegevens is vijf jaar na het einde van de arbeidsovereenkomst.
§ 4. Dit artikel doet geen afbreuk aan het recht om de arbeidsovereenkomst te beëindigen mits een opzeggingstermijn wordt nageleefd of een vergoeding wordt betaald overeenkomstig de bepalingen van deze wet.
[... 144 more characters]
```

### employment-contracts-act-1978-recopy-2026-12 p-7143b5e61767c963e7b0c3c5 (cited by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 35. Elke partij kan de overeenkomst zonder opzegging of vóór het verstrijken van de termijn beëindigen om een dringende reden die aan het oordeel van de rechter wordt overgelaten en onverminderd alle eventuele schadeloosstellingen.
Onder dringende reden wordt verstaan de ernstige tekortkoming die elke professionele samenwerking tussen de werkgever en de werknemer onmiddellijk en definitief onmogelijk maakt.
Ontslag om een dringende reden mag niet meer zonder opzegging of vóór het verstrijken van de termijn worden gegeven, wanneer het feit ter rechtvaardiging ervan sedert ten minste drie werkdagen bekend is aan de partij die zich hierop beroept.
(Alleen de dringende reden waarvan kennis is gegeven binnen drie werkdagen na het ontslag kan worden aangevoerd ter rechtvaardiging van het ontslag zonder opzegging of vóór het verstrijken van de termijn.
Op straffe van nietigheid, geschiedt de kennisgeving van de dringende reden hetzij bij een ter post aangetekende brief, hetzij bij gerechtsdeurwaardersexploot.
Deze kennisgeving kan ook geschieden door afgifte van een geschrift aan de andere partij.
De handtekening van deze partij op het duplicaat van dit geschrift geldt enkel als bericht van ontvangst van de kennisgeving.
De partij die een dringende reden inroept, dient hiervan het bewijs te leveren; bovendien moet zij bewijzen dat zij de termijnen voorzien in het derde en vierde lid geëerbiedigd heeft.) <W 1985-07-18/33, art. 7, 011>
```

### employment-contracts-act-1978-recopy-2026-12 p-5cbcce2ebe8773570a1f2e73 (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 36. Nietig zijn de bedingen waarbij wordt bepaald dat het huwelijk, het moederschap en het bereiken van de wettelijke of conventionele pensioengerechtigde leeftijd een einde maken aan de overeenkomst.
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-b6d862c453a7b753697767f4 (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 26. Tijdens de duur van zijn mandaat geniet de effectieve en Art. 26. Pendant la durée de son mandat, le délégué syndical effectif
plaatsvervangende syndicale afgevaardigde de bescherming tegen et suppléant bénéficie de la protection contre le licenciement prévue par
ontslag bepaald in artikel 27 of 28. Zijn tewerkstelling op een les articles 27 ou 28. Son affectation à un poste ou un lieu de travail
welbepaalde post of werkpunt wordt geregeld door overleg tussen het déterminé fait l’objet d’un contact entre le chef d’entreprise et la
ondernemingshoofd en de syndicale afvaardiging. délégation syndicale.
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-dc0f8a05ba6409b5934353ca (cited by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 27. Procedure wanneer geen comité voor preventie en bescher- Art. 27. Procédure lorsqu’aucun comité pour la prévention et la
ming op het werk wordt opgericht in de onderneming protection au travail n’a été institué dans l’entreprise
Overeenkomstig artikel 52 van de wet van 4 augustus 1996 betref- Conformément à l’article 52 de la loi du 4 août 1996 relative au
fende het welzijn van de werknemers bij de uitvoering van hun werk, bien-être des travailleurs lors de l’exécution de leur travail, la
is de syndicale afvaardiging ermee belast de opdrachten van het comité délégation syndicale est chargée de l’exercice des missions du comité
voor preventie en bescherming op het werk uit te oefenen wanneer in pour la prévention et la protection au travail lorsqu’aucun comité n’est
de onderneming geen comité is opgericht. institué dans l’entreprise.
In dat geval genieten de effectieve en plaatsvervangende leden van Dans cette situation, les membres effectifs et suppléants de la
de syndicale afvaardiging dezelfde bescherming als de personeelsafge- délégation syndicale bénéficient de la même protection contre le
vaardigden in de comités voor preventie en bescherming op het werk, licenciement que les délégués du personnel des comités pour la
zoals die wordt bepaald in de wet van 19 maart 1991 houdende prévention et la protection au travail, telle que prévue par la loi du
bijzondere ontslagregeling voor de personeelsafgevaardigden in de 19 mars 1991 portant un régime de licenciement particulier pour les
ondernemingsraden en in de comités voor veiligheid, gezondheid en délégués du personnel aux conseils d’entreprise et aux comités de
verfraaiing van de werkplaatsen en haar uitvoeringsbesluiten. sécurité, d’hygiène et d’embellissement des lieux de travail et de ses
arrêtés d’exécution.
Deze bescherming vangt aan op het tijdstip bedoeld in artikel 11, § 6 Cette protection débute au moment visé à l’article 11, § 6 et prend fin,
en loopt af overeenkomstig artikel 5, § 8 terzelfdertijd als het mandaat conformément à l’article 5, § 8, en même temps que le mandat du
van de vakbondsafgevaardigde, onverminderd de andersluidende délégué syndical, sous réserve des dispositions contraires de la
bepalingen in deze overeenkomst die tot gevolg hebben dat de présente convention qui ont pour effet de prolonger la protection
bescherming wordt verlengd na afloop van het mandaat. au-delà de l’échéance du mandat.
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-ba46353b7e9cf2eb1867ea4b (cited by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Tijdens de hierboven bedoelde beschermingsperiode kunnen de Pendant la période de protection visée ci-avant, les délégués
vakbondsafgevaardigden slechts worden ontslagen om een dringende syndicaux ne peuvent être licenciés que pour un motif grave préala-
reden die vooraf door het arbeidsgerecht aangenomen werd of om blement reconnu par la juridiction du travail ou pour des raisons
economische of technische redenen die vooraf door het bevoegd d’ordre économique ou technique préalablement reconnues par l’organe
paritair orgaan werden erkend. paritaire compétent.
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-5a6a002f60a546d68b7a3f2f (cited by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 28. § 1. Procedure wanneer een comité voor preventie en Art. 28. § 1er. Procédure lorsqu’un comité pour la prévention et la
bescherming op het werk is opgericht protection au travail est institué
Wanneer in de onderneming een comité voor preventie en bescher- Lorsqu’un comité pour la prévention et la protection au travail est
ming op het werk is opgericht, genieten de effectieve en plaatsvervan- institué dans l’entreprise, les membres effectifs et suppléants de la
gende leden van de syndicale afvaardiging de volgende bescherming délégation syndicale bénéficient de la protection contre le licenciement
tegen ontslag. suivante.
De werkgever die voorneemt een syndicale afgevaardigde te ont- L’employeur qui envisage de licencier un délégué syndical, pour
slaan om gelijk welke reden met uitzondering van dringende redenen, quel que motif que ce soit sauf pour motifs graves, en informe
verwittigt voorafgaandelijk de syndicale afvaardiging en de vakorga- préalablement la délégation syndicale ainsi que l’organisation syndi-
nisatie die de afgevaardigde als kandidaat heeft voorgedragen. Deze cale qui a présenté la candidature de ce délégué. Cette information se
verwittiging geschiedt per aangetekend schrijven dat uitwerking heeft fait par lettre recommandée sortant ses effets le troisième jour ouvrable
op de derde werkdag volgend op de datum van de verzending. suivant la date de son expédition.
De betrokken vakorganisatie beschikt over een termijn van zeven L’organisation syndicale intéressée dispose d’un délai de sept jours
werkdagen om mee te delen dat zij de geldigheid van de voorgenomen ouvrables pour notifier son refus d’admettre la validité du licenciement
afdanking weigert te aanvaarden. Deze mededeling geschiedt per envisagé. Cette notification se fait par lettre recommandée; la période
aangetekend schrijven. De periode van zeven werkdagen neemt een de sept jours ouvrables débute le jour où la lettre envoyée par
aanvang op de dag waarop het door de werkgever verzonden schrijven l’employeur sort ses effets.
uitwerking heeft.
Het uitblijven van reactie van de vakorganisatie moet beschouwd L’absence de réaction de l’organisation syndicale est à considérer
worden als een aanvaarding van de geldigheid van de voorgenomen comme une acceptation de la validité du licenciement envisagé.
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-19854c31224edc96bc52e0d4 (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
§ 5. De kandidaturen welke worden ingediend zonder de in dit § 5. Les présentations faites sans observer la procédure prévue par le
artikel voorgeschreven regels in acht te nemen, zijn ongeldig en geven présent article ne sont pas valables et ne procurent pas la protection
geen aanleiding tot de in de artikelen 26 tot en met 28 bepaalde contre le licenciement définie aux articles 26 à 28.
bescherming tegen ontslag.
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-35607ed97a34681c92f80867 (cited by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
§ 6. Voor de regelmatig aangewezen kandidaten begint de in de § 6. Pour les candidats régulièrement désignés, la protection contre le
artikelen 26 tot en met 28 bepaalde bescherming tegen ontslag te lopen licenciement prévue par les articles 26 à 28 sort ses effets à partir de la
vanaf de postdatum vermeld op het aangetekend schrijven waarvan date postale de la lettre recommandée dont mention au § 1er, 2e alinéa.
sprake in § 1, 2de lid.
Wat de betwiste kandidaturen betreft, blijft de bescherming tegen Pour les candidatures faisant l’objet d’une contestation, la protection
ontslag van kracht gedurende de hele verzoeningsprocedure, zoals contre le licenciement est maintenue pendant toute la durée de la
bepaald in § 7. procédure de conciliation telle que décrite au § 7.
Deze bescherming tegen ontslag eindigt vanaf het ogenblik dat de La protection contre le licenciement cesse à partir du moment où la
verzoeningsprocedure leidt tot het intrekken van de betwiste kandida- procédure de conciliation aboutit au retrait de la candidature en litige.
tuur.
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-3ed65203b8ed124748fa80a9 (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
§ 7. Zo de moeilijkheden waarvan sprake in de voorafgaande § 7. Si les difficultés auxquelles il est fait état dans les paragraphes
paragrafen, niet op het gewestelijk vlak kunnen worden opgelost précédents ne peuvent être résolues sur le plan régional dans le mois
binnen de daarvoor bepaalde maand, wordt de kwestie ter kennis prévu à cet effet, le problème est porté à la connaissance du président
gebracht van de voorzitter van het paritair comité op initiatief van de de la commission paritaire à l’initiative de la partie la plus diligente.
meest gerede partij.
De voorzitter treft alle nuttig geachte maatregelen, inclusief de Le président prend toutes mesures jugées utiles, y compris la
eventuele samenroeping van een beperkt paritair comité, waarvan de convocation éventuelle d’une commission paritaire restreinte dont la
samenstelling telkens aan de partijen wordt overgelaten, zodat binnen composition est chaque fois laissée aux soins des parties, de façon à ce
de volgende maand uitspraak kan worden gedaan. qu’il soit statué dans le mois qui suit.
```

### welfare-act-1996 p-d69d4f9dff0449e2d535919f (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 51bis.[1 De berekening van het gemiddeld aantal gewoonlijk tewerkgestelde werknemers, bedoeld in de artikelen 49, 50 en 51, wordt uitgevoerd op basis van een door de Koning vastgestelde referentieperiode; in geval van overgang van onderneming krachtens overeenkomst, in de zin van afdeling 6 van dit hoofdstuk of in geval van overdracht onder gerechtelijk gezag, in de zin van afdeling 7 van dit hoofdstuk, tijdens deze referentieperiode, wordt er enkel rekening gehouden met het deel van de referentieperiode na de overgang krachtens overeenkomst of na de overdracht onder gerechtelijk gezag.]1
----------
(1)<W 2013-05-27/15, art. 53, 024; Inwerkingtreding : 01-08-2013>
```

### welfare-act-1996 p-b5b30a3430e48f925edb56d3 (cited by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 52. Wanneer in de onderneming geen Comité is opgericht, is de vakbondsafvaardiging ermee belast de opdrachten van de Comités uit te oefenen.
In dat geval genieten de leden van de vakbondsafvaardiging, onverminderd de bepalingen van de collectieve arbeidsovereenkomsten die voor hen gelden, dezelfde bescherming als de personeelsafgevaardigden in de Comités, zoals die wordt bepaald in de wet van 19 maart 1991 houdende bijzondere ontslagregeling voor de personeelsafgevaardigden in de ondernemingsraden en in de comités voor veiligheid, gezondheid en verfraaiing van de werkplaatsen alsmede voor de kandidaat-personeelsafgevaardigden. Deze bescherming vangt aan op de datum van het begin van hun opdracht en eindigt op de datum waarop de bij de volgende verkiezingen verkozen kandidaten worden aangesteld als lid van het Comité.
(Het eerste lid is niet van toepassing op hoofdstuk VIII, afdeling 4, onderafdeling 2, van deze wet.) <L 2008-04-23/31, art. 2, 018; Inwerkingtreding : 16-05-2008>
```

### welfare-act-1996 p-caf16be21a8675f3b111cbbd (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 53. In de ondernemingen waar noch een Comité, noch een vakbondsafvaardiging bestaat, nemen de werknemers zelf rechtstreeks deel aan de behandeling van vraagstukken die betrekking hebben op het welzijn van de werknemers bij de uitvoering van hun werk.
De Koning bepaalt, bij een in Ministerraad overlegd besluit, op welke wijze deze deelneming gebeurt.
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-cf42d347efb6c8188580618f (cited by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
§ 3. Dringende redenen § 3. Motif grave
Bij ontslag om dringende redenen wordt de syndicale afvaardiging En cas de licenciement pour motifs graves, la délégation syndicale
alsmede de vakorganisatie die de betrokken afgevaardigde heeft ainsi que l’organisation syndicale qui a présenté l’intéressé, en sont
voorgedragen daarvan onmiddellijk in kennis gesteld. informées immédiatement.
Dezelfde vergoeding als bepaald in § 2 moet worden uitbetaald La même indemnité que celle qui est prévue au § 2 doit être payée
wanneer de overeenkomst wordt beëindigd wegens zware fout van de lorsque le contrat prend fin en raison d’une faute grave de l’employeur,
werkgever die voor de afgevaardigde een reden is tot onmiddellijk qui constitue pour le délégué un motif de résiliation immédiate du
beëindigen van de overeenkomst waarvan de geldigheid door de contrat, dont la validité est reconnue par le tribunal du travail.
arbeidsgerechten word erkend.
Dit is eveneens het geval wanneer de werkgever de afgevaardigde Il en est également ainsi lorsque l’employeur a licencié le délégué
wegens dringende redenen heeft ontslagen en de bevoegde rechtbank pour motifs graves et que le tribunal compétent déclare le licenciement
het ontslag ongegrond verklaart. non fondé.
HOOFDSTUK XV. — Slotbepaling CHAPITRE XV. — Disposition finale
er
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-ec31323c8b493b9fd0e22edc (cited by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 29. § 1. Deze collectieve arbeidsovereenkomst vervangt deze Art. 29. § 1 . La présente convention collective de travail remplace
van 10 september 2015 (registratienummer : 129440/CO/124), gesloten celle du 10 septembre 2015 (numéro d’enregistrement : 129440/CO/124),
in het Paritair Comité voor het bouwbedrijf, betreffende het statuut van conclue au sein de la Commission paritaire de la construction, portant
de syndicale afvaardigingen. le statut des délégations syndicales.
Deze collectieve arbeidsovereenkomst treedt in werking op La présente convention collective de travail entre en vigueur le
1 januari 2016. Zij wordt gesloten voor een onbepaalde tijd. 1er janvier 2016. Elle est conclue pour une durée indéterminée.
Zij kan worden opgezegd door één der partijen mits een opzegging Elle peut être dénoncée par une des parties, moyennant un préavis de
van zes maanden betekend bij een ter post aangetekende brief gericht six mois. La dénonciation est signifiée par lettre recommandée à la
aan de voorzitter van het Paritair Comité voor het bouwbedrijf. poste, adressée au président de la Commission paritaire de la
construction.
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-427e7797bc5dd34934f067cb (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
§ 2. De mandaten van de syndicale afgevaardigden die werden § 2. Les mandats des délégués syndicaux qui avaient été désignés
aangewezen tijdens de geldigheidsduur van de collectieve arbeidsover- pendant la durée de validité de la convention collective de travail du
eenkomst van 29 januari 2004 (registratienummer 71692/CO/124) 29 janvier 2004 (numéro d’enregistrement 71692/CO/124) sont consi-
worden beschouwd als zijnde stilzwijgend hernieuwd voor de termij- dérés comme étant tacitement renouvelés pour les délais fixés par la
nen die zijn vastgesteld door deze collectieve arbeidsovereenkomst als présente convention collective de travail pour autant que l’employeur
de werkgever zich niet heeft verzet tegen deze hernieuwing binnen de ne se soit pas opposé à ce renouvellement dans le délai fixé par
termijn vastgesteld door artikel 5, § 7 van deze collectieve arbeidsover- l’article 5, § 7 de la présente convention collective de travail.
eenkomst.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 6 novembre 2016.
6 november 2016.
De Minister van Werk, Le Ministre de l’Emploi,
K. PEETERS K. PEETERS
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2016/204630] [2016/204630]
6 NOVEMBER 2016. — Koninklijk besluit waarbij algemeen verbin- 6 NOVEMBRE 2016. — Arrêté royal rendant obligatoire la convention
dend wordt verklaard de collectieve arbeidsovereenkomst van collective de travail du 15 octobre 2015, conclue au sein de la
15 oktober 2015, gesloten in het Paritair Subcomité voor het Sous-commission paritaire pour la maintenance technique, l’assis-
technisch onderhoud, bijstand en opleiding in de luchtvaartsector, tance et la formation dans le secteur de l’aviation, relative à
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-ceb4a66a16b93fa75ede4fb9 (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition du Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-10cde32372a6a084adce8bd4 (cited by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 19 november 2015, du 19 novembre 2015, reprise en annexe, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, betreffende het Commission paritaire de la construction, relative au statut des déléga-
statuut van de syndicale afvaardigingen. tions syndicales.
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-531c1ef1ee8f4850f6b263bd (cited by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de
van dit besluit. l’exécution du présent arrêté.
Gegeven te Brussel, 6 november 2016. Donné à Bruxelles, le 6 novembre 2016.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre de l’Emploi,
K. PEETERS K. PEETERS
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 19 november 2015 Convention collective de travail du 19 novembre 2015
Statuut van de syndicale afvaardigingen Statut des délégations syndicales
(Overeenkomst geregistreerd op 1 februari 2016 (Convention enregistrée le 1er février 2016
onder het nummer 131215/CO/124) sous le numéro 131215/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-a19ebfe23ec45f46cb65af4c (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing Article 1er. Cette convention collective de travail s’applique aux
op de werkgevers van de ondernemingen die ressorteren onder het employeurs des entreprises ressortissant à la Commission paritaire de
Paritair Comité voor het bouwbedrijf en op de arbeiders die zij la construction et aux ouvriers qu’ils occupent.
tewerkstellen.
Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters. Par ″ouvriers″, on entend : les ouvriers et les ouvrières.
81912 BELGISCH STAATSBLAD — 12.12.2016 − Ed. 2 — MONITEUR BELGE
HOOFDSTUK II. — Algemene bepalingen CHAPITRE II. — Dispositions générales
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-35aba692f88ac19e553d518a (cited by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
BELGISCH STAATSBLAD — 12.12.2016 − Ed. 2 — MONITEUR BELGE 81911
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-559f8f4d42669008ff2823fa (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 6. De werkgeversbijdrage wordt vanaf het eerste trimester Art. 6. La cotisation des employeurs est fixée, à partir du premier
van 2016 als volgt vastgesteld : trimestre 2016, de la façon suivante :
Basisbijdrage : 0,10 pct. Cotisation de base : 0,10 p.c.
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### judicial-code-part-3-competence-1967 p-2c22664e9163c1cf46185141 (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
(2)<W 2013-12-26/36, art. 13, 220; Inwerkingtreding : 31-05-2014>
(3)<W 2014-05-15/06, art. 6, 226; Inwerkingtreding : 31-05-2014>
(4)<W 2014-03-26/33, art. 6, 230; Inwerkingtreding : 01-07-2014>
(5)<W 2013-07-30/23, art. 131, 233; Inwerkingtreding : 01-09-2014>
(6)<W 2018-04-15/14, art. 12, 291; Inwerkingtreding : 01-11-2018>
(7)<W 2018-04-27/18, art. 51,§1, 292; Inwerkingtreding : 01-11-2018>
(8)<W 2022-03-20/05, art. 22,1°, 316; Inwerkingtreding : 01-06-2022>
```

### judicial-code-part-3-competence-1967 p-0dad1acd886805f39558a1df (cited by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 587bis.<W 2007-05-10/37, art. 10, 148; Inwerkingtreding : 09-06-2007> De voorzitter van de arbeidsrechtbank, aangezocht bij verzoekschrift, doet uitspraak over :
1° de vorderingen krachtens de artikelen 4 en 5, §§ 3 en 4 van de wet van 19 maart 1991 houdende bijzondere ontslagregeling voor de personeelsafgevaardigden in de ondernemingsraden en in de comités voor veiligheid, gezondheid en verfraaiing van de werkplaatsen alsmede voor de kandidaat-personeelsafgevaardigden;
2° de vorderingen tot staking krachtens artikel 20 van de wet van 10 mei 2007 ter bestrijding van bepaalde vormen van discriminatie;
3° de vorderingen tot staking krachtens artikel 18 van de wet van 30 juli 1981 tot bestraffing van bepaalde door racisme of xenofobie ingegeven daden;
4° de vorderingen tot staking krachtens artikel 25 van de wet van 10 mei 2007 ter bestrijding van discriminatie tussen vrouwen en mannen;
[2 4°bis de vorderingen krachtens artikel 32decies, § § 2 en 3 van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk;]2
[3 5° de vorderingen krachtens de artikelen 165 en 166 §§ 3 en 4 van hoofdstuk 13 inzake de ontslagregeling van de contractuele syndicale afgevaardigden en kandidaat-syndicaal afgevaardigden, bedoeld in de wet van 23 juli 1926 betreffende de NMBS en het personeel van de Belgische Spoorwegen.]3
----------
(2)<W 2014-03-28/21, art. 5, 221; Inwerkingtreding : 01-09-2014>
(3)<W 2018-03-18/01, art. 46, 273; Inwerkingtreding : 01-04-2018>
Art. 587bis_VLAAMS_GEWEST.
<W 2007-05-10/37, art. 10, 148; Inwerkingtreding : 09-06-2007> De voorzitter van de arbeidsrechtbank, aangezocht bij verzoekschrift, doet uitspraak over :
1° de vorderingen krachtens de artikelen 4 en 5, §§ 3 en 4 van de wet van 19 maart 1991 houdende bijzondere ontslagregeling voor de personeelsafgevaardigden in de ondernemingsraden en in de comités voor veiligheid, gezondheid en verfraaiing van de werkplaatsen alsmede voor de kandidaat-personeelsafgevaardigden;
2° de vorderingen tot staking krachtens artikel 20 van de wet van 10 mei 2007 ter bestrijding van bepaalde vormen van discriminatie;
3° de vorderingen tot staking krachtens artikel 18 van de wet van 30 juli 1981 tot bestraffing van bepaalde door racisme of xenofobie ingegeven daden
4° de vorderingen tot staking krachtens artikel 25 van de wet van 10 mei 2007 ter bestrijding van discriminatie tussen vrouwen en mannen.
([1 5°]1 over de vorderingen tot staking en hij legt de maatregelen van openbaarmaking van zijn beslissing op die hij nodig acht, krachtens artikel 30 van het decreet van 10 juli 2008 houdende een kader voor het Vlaamse gelijkekansen- en gelijkebehandelingsbeleid.)<DVR 2008-07-10/56, art. 47, 162; Inwerkingtreding : 03-10-2008>
[3 5° de vorderingen krachtens de artikelen 165 en 166 §§ 3 en 4 van hoofdstuk 13 inzake de ontslagregeling van de contractuele syndicale afgevaardigden en kandidaat-syndicaal afgevaardigden, bedoeld in de wet van 23 juli 1926 betreffende de NMBS en het personeel van de Belgische Spoorwegen.]3
----------
(1)<DVR 2011-06-10/05, art. 5, 190; Inwerkingtreding : 14-07-2011>
```

### judicial-code-part-3-competence-1967 p-35777dbca29824d673aca680 (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
(2)<W 2014-03-28/21, art. 5, 221; Inwerkingtreding : 01-09-2014>
(3)<W 2018-03-18/01, art. 46, 273; Inwerkingtreding : 01-04-2018>
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-d531b7ae57d54a75b5699b67 (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
afdanking.
Indien de vakorganisatie weigert de geldigheid van de voorgenomen Si l’organisation syndicale refuse d’admettre la validité du licencie-
afdanking te aanvaarden, heeft de meest gerede partij de mogelijkheid ment envisagé, la partie la plus diligente a la faculté de soumettre le cas
het geval voor te leggen aan het Paritair Comité voor het bouwbedrijf. à l’appréciation de la Commission paritaire de la construction; l’exécu-
De maatregel tot afdanking mag niet worden uitgevoerd gedurende tion de la mesure de licenciement ne peut intervenir pendant soixante
zestig dagen vanaf de aanvraag om tussenkomst. jours à partir de la demande d’intervention.
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-0b909aeca98d96e0ced10ccd (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
§ 2. Sanctie § 2. Sanction
Indien de werkgever een syndicale afgevaardigde onrechtmatig Si l’employeur licencie un délégué syndical de manière abusive, le
ontslaat, heeft de ontslagen afgevaardigde recht op een vaste vergoe- délégué licencié a droit à une indemnité forfaitaire. Cette indemnité
ding. Deze vergoeding is gelijk aan : équivaut à :
- twee jaar loon wanneer de afgevaardigde minder dan 10 jaar in de - deux ans de rémunération lorsque le délégué compte moins de
onderneming werkzaam is; 10 ans de service dans l’entreprise;
BELGISCH STAATSBLAD — 12.12.2016 − Ed. 2 — MONITEUR BELGE 81923
- drie jaar loon wanneer de afgevaardigde van 10 tot minder dan - trois ans de rémunération lorsque le délégué compte de 10 à moins
20 jaar in de onderneming werkzaam is; de 20 ans de service dans l’entreprise;
- vier jaar loon wanneer de afgevaardigde 20 jaar of langer in de - quatre ans de rémunération lorsque le délégué compte 20 années
onderneming werkzaam is. de service ou plus dans l’entreprise.
De vergoeding die verschuldigd is aan de afgevaardigde in de Toutefois, l’indemnité due aux délégués dans les entreprises occu-
onderneming met 30 tot 49 arbeiders wordt evenwel éénvormig pant de 30 à 49 ouvriers est uniformément fixée à deux ans de
bepaald op twee jaar loon. rémunération.
```

### employment-contracts-act-1978-recopy-2026-12 p-766175df14c185591d15bd7b (context by lk-743f70c5-4d32-4360-8d6f-678420f71758)

```text
Art. 31/1. [1 § 1. De uitvoering van de arbeidsovereenkomst wordt niet geschorst wanneer de werknemer, die als arbeidsongeschikte werknemer is erkend overeenkomstig artikel 100, § 2, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994, en die de toelating heeft gekregen om het werk te hervatten overeenkomstig deze bepalingen, tijdelijk met akkoord van de werkgever een aangepast of ander werk uitvoert.
§ 2. De arbeidsrelatie die bestond vóór de uitvoering van het aangepast of ander werk wordt op weerlegbare wijze vermoed te zijn behouden, ondanks de uitvoering van het aangepast of ander werk of het sluiten of uitvoeren van de bijlage bedoeld in paragraaf 3.
Tijdens de uitvoering van het aangepast of ander werk behoudt de werknemer alle bij de werkgever verworven voordelen verbonden aan de arbeidsrelatie bedoeld in het eerste lid, behoudens andersluidende bepalingen overeengekomen tussen werkgever en werknemer met toepassing van paragraaf 3.
§ 3. Voor de periode van het uitvoeren van het aangepast of ander werk kunnen de werknemer en de werkgever, als daar reden toe is, een bijlage bij de arbeidsovereenkomst afsluiten die de nadere regels bevat die ze hebben overeengekomen met betrekking tot bijvoorbeeld de volgende punten :
- het volume van het aangepast of ander werk;
- de uurroosters van het aangepast of ander werk;
- de aard van het aangepast of ander werk;
- het loon voor het aangepast of ander werk;
- de duur van de geldigheid van de bijlage.
De bijlage eindigt onmiddellijk wanneer de werknemer niet langer voldoet aan de voorwaarden bepaald bij artikel 100, § 2, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994. Van zodra de werknemer niet meer voldoet aan deze voorwaarden informeert hij zijn werkgever over deze toestand.]1
----------
(1)<Ingevoegd bij W 2016-12-20/03, art. 2, 084; Inwerkingtreding : 09-01-2017>
```

### employment-contracts-act-1978-recopy-2026-12 p-1087d9b13835873bdda46fce (cited by lk-743f70c5-4d32-4360-8d6f-678420f71758)

```text
Art. 31/2. [1 Wanneer een arbeidsongeschiktheid wegens ziekte of ongeval zich voordoet tijdens een periode van jaarlijkse vakantie, brengt de werknemer zijn werkgever onmiddellijk op de hoogte van zijn verblijfsadres indien hij zich niet op zijn thuisadres bevindt en legt hij, in afwijking van artikel 31, § 2, tweede lid, en § 2/1, steeds een geneeskundig getuigschrift voor aan de werkgever. Het geneeskundig getuigschrift maakt melding van de arbeidsongeschiktheid, alsmede van de waarschijnlijke duur ervan, en of de werknemer zich met het oog op de controle al dan niet naar een andere plaats mag begeven. In geval van overmacht maakt de werknemer het geneeskundig getuigschrift over binnen een redelijke termijn.
Voor de dagen van arbeidsongeschiktheid die samenvallen met een periode van jaarlijkse vakantie als bedoeld in het eerste lid, heeft de werknemer ten laste van zijn werkgever recht op zijn normale loon overeenkomstig de artikelen 52, 70, 71 en 112.
Uiterlijk op het moment dat hij het geneeskundig getuigschrift bedoeld in het eerste lid voorlegt overeenkomstig artikel 31, § 2, derde lid, deelt de werknemer die gebruik wenst te maken van zijn recht op behoud van zijn vakantiedagen vanaf het einde van de periode van arbeidsongeschiktheid, deze vraag aan de werkgever mee, onverminderd zijn recht op behoud van zijn vakantiedagen die samenvallen met deze arbeidsongeschiktheid, zoals bepaald in het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers.
De Koning kan, na advies van de Nationale Arbeidsraad, een specifiek model van geneeskundig getuigschrift vaststellen voor de arbeidsongeschiktheid die zich voordoet tijdens een periode van jaarlijkse vakantie. Het gebruik van dit specifiek model van geneeskundig getuigschrift is facultatief.]1
----------
(1)<Ingevoegd bij W 2023-07-17/08, art. 2, 114; Inwerkingtreding : 01-01-2024>
HOOFDSTUK IV. - Einde van de overeenkomst.
```

### employment-contracts-act-1978-recopy-2026-12 p-67b075ce9ed54cdccace3661 (context by lk-743f70c5-4d32-4360-8d6f-678420f71758)

```text
Art. 32. Behoudens de algemene wijzen waarop de verbintenissen te niet gaan, nemen de verbintenissen voortspruitende uit de door deze wet geregelde overeenkomsten een einde :
1° door afloop van de termijn;
2° door voltooiing van het werk, waarvoor de overeenkomst werd gesloten;
3° door de wil van een der partijen, wanneer de overeenkomst voor onbepaalde tijd werd gesloten, of ingeval een dringende reden tot beëindiging voorhanden is;
4° door de dood van de werknemer;
5° door overmacht.
```

### annual-holidays-royal-decree-1967 p-2f0e0d908d8fa23046b9e859 (context by lk-743f70c5-4d32-4360-8d6f-678420f71758)

```text
Art. 67bis. [1 De bepalingen van dit artikel zijn van toepassing wanneer, op het einde van het vakantiejaar, de bediende zich in de onmogelijkheid bevindt om zijn vakantie te nemen in de gevallen voorzien bij het artikel 64, 1°/1.
De werkgever dient de bediende, ten laatste op 31 december van het vakantiejaar, het vakantiegeld met betrekking tot de nog binnen de vierentwintig maanden op te nemen vakantiedagen te betalen, zoals bepaald in artikel 67, tweede lid.]1
----------
(1)<Ingevoegd bij KB 2023-02-08/08, art. 7, 063; Inwerkingtreding : 01-01-2023>
```

### annual-holidays-royal-decree-1967 p-8ab884bc9d2aba340bc2ff02 (cited by lk-743f70c5-4d32-4360-8d6f-678420f71758)

```text
Art. 68.Mogen niet als jaarlijkse vakantiedagen worden aangerekend :
1° de dagen waarmee rekening moet worden gehouden op grond van de wetgeving op het toekennen van loon aan de werknemers gedurende een zeker aantal feestdagen per jaar;
2° [3 a) de dagen van arbeidsonderbreking in het geval bedoeld in de artikelen 16, 1° tot en met 4°, 10°, 15°, 18°, 19°, 22° en 24°, en 41, 1° tot en met 4°, 10°, 13°, 15°, 16°, 21° en 23°;
b) de dagen van arbeidsonderbreking in het geval bedoeld in de artikelen 16, 5° tot en met 9°, 12°, 16° en 23°, en 41, 5° tot en met 9°, 12°, 14° en 22°, tenzij deze oorzaak zich voordoet tijdens de vakantie;]3
3° de bij de wetten en besluiten tot reglementering van de arbeidsduur en de zondagrust opgelegde rustdagen;
4° de gewone inactiviteitsdag wanneer de wekelijkse arbeid over vijf dagen verdeeld is en elke andere gewone inactiviteitsdag die voortvloeit uit de vermindering van de arbeidsduur beneden de wekelijkse limiet, vastgesteld door de wetten op de arbeidsduur en hun uitvoeringsbesluiten; een gewone inactiviteitsdag mag evenwel per schijf van zes, al dan niet opeenvolgende vakantiedagen, als vakantiedag aangerekend worden, onder voorbehoud echter van andere beschikkingen die in paritair comité worden getroffen.
----------
(1)<KB 2013-08-30/31, art. 10, 051; Inwerkingtreding : 01-01-2013>
(2)<KB 2019-12-20/31, art. 7, 058; Inwerkingtreding : 01-01-2020>
(3)<KB 2023-02-08/08, art. 8, 063; Inwerkingtreding : 01-01-2023>
```

### annual-holidays-royal-decree-1967 p-9e6e9490249a872a6830db26 (context by lk-743f70c5-4d32-4360-8d6f-678420f71758)

```text
Art. 69. Bij ontstentenis van een vaststelling van de vakantiedata overeenkomstig de procedure, voorzien in artikel 63, mag de Minister van Sociale Voorzorg, wanneer de organisatie van het arbeidsproces het vereist, een of meer ondernemingen toelating geven de vakantie te spreiden, op voorwaarde echter dat de in artikel 64, 3° en 4°, voorziene bepalingen worden geëerbiedigd.
```

