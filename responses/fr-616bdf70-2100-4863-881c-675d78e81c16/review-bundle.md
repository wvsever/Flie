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
  "seconds": 12.3,
  "detail": "run by the remote factory executor at e8b29d153c8d24b7bc494eaf4ca3ffea30432a88"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.2,
  "detail": "run by the remote factory executor at e8b29d153c8d24b7bc494eaf4ca3ffea30432a88"
 }
]
```

## lk-f56552ca-f161-4618-8860-0bf92d5fadec

- inputSha256: `b6360e0602ba40932b7efa568fe091ce2406a985817db22ddc11d4158473cb94`
- dependencyDigests: `{"lk-b7ccb7bb-01bd-439c-be10-0a6babf09d01": "aa94e990576f47df04f29e7bb3e6876a7aea31c55348dee733a7d82eab126837", "lk-bc2a72d8-bf31-49d3-a12b-5852ac5c8176": "1e2581fc9dd5faee2bb51368904562f1e21d659a3424a105d99206d442e00c73"}`
- passages: fps-employment-basic-safety-training-faq/p-7165c091619bc5cce97aaafc (cited), fps-employment-basic-safety-training-faq/p-42bc7747c7a34cff8d201b53 (cited), fps-employment-basic-safety-training-faq/p-3bec5926abdb9587a6974dd5 (context), fps-employment-basic-safety-training-faq/p-5233d09e7237b77d13f7fcd4 (context), fps-employment-basic-safety-training-faq/p-f4083470bc92a996ea21bec1 (context), fps-employment-basic-safety-training-faq/p-f9c63edca8bf0522ed2c58ea (cited), fps-employment-basic-safety-training-faq/p-d8594a10ac16e820cd511150 (cited), fps-employment-basic-safety-training-faq/p-ac1a001ed672470a87c056fc (context), welfare-act-1996/p-4088651546a9d9667f4643df (context), welfare-act-1996/p-8aed54635b7f81528392c265 (cited), welfare-act-1996/p-e8f95c7194d40eae7e49cb27 (context), royal-decree-2001-01-25/p-b9ec8569322046c04afae798 (context), royal-decree-2001-01-25/p-7aa60028a47ea8f1f503c0e7 (cited), royal-decree-2001-01-25/p-690f0c25662182ebc683aafa (context), royal-decree-2001-01-25/p-c991d05c6ff8dd53b9f60246 (context), royal-decree-2001-01-25/p-7d9f59110285e28a51b491d7 (cited), royal-decree-2001-01-25/p-17981b81b30bf843149fd866 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f56552ca-f161-4618-8860-0bf92d5fadec","kind":"reference","title":"Basic safety training FAQ (guidance, not law): the FPS reads Welfare Act art. 29 as requiring the contractor that calls on a subcontractor (and the execution management) to check that the subcontractor, Belgian or foreign, complies with the basic safety training rules (or equivalent rules of its home country) and to exclude it if not, including where its foreign-language workers lack the knowledge, with inspectors checking at that level; the Act itself requires exclusion of a contractor, subcontractor or self-employed person 'of whom they can know' that it does not comply, and art. 50septies exempts EU-established firms that meet comparable home-state conditions","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-42bc7747c7a34cff8d201b53","quote":"onderaannemer heeft in toepassing van artikel 29 van de welzijnswet de verplichting om na te gaan"},{"id":"e2","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-42bc7747c7a34cff8d201b53","quote":"basisveiligheidsopleiding naleeft. Indien hij vaststelt dat dit niet het geval is moet hij deze"},{"id":"e3","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-7165c091619bc5cce97aaafc","quote":"De controle door de sociaal inspecteurs van TWW zal uitgevoerd worden op het niveau van de"},{"id":"e4","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-7165c091619bc5cce97aaafc","quote":"in toepassing van artikel 29, 1° van de welzijnswet weren."},{"id":"e5","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-f9c63edca8bf0522ed2c58ea","quote":"De bouwdirectie belast met de uitvoering of de aannemer moeten erover waken dat de werknemers"},{"id":"e6","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-f9c63edca8bf0522ed2c58ea","quote":"basisveiligheidsopleiding. Indien dat niet het geval is moeten zij de (buitenlandse) aannemer weren."},{"id":"e7","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-d8594a10ac16e820cd511150","quote":"De bij Constructiv uitgewerkte basisveiligheidsopleiding is momenteel beschikbaar in 8 talen:"},{"id":"e8","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-7165c091619bc5cce97aaafc","quote":"voldoet aan de Belgische regelgeving (of gelijkwaardige regelgeving in het"},{"id":"e9","sourceId":"welfare-act-1996","passageId":"p-8aed54635b7f81528392c265","quote":"de aannemer, onderaannemer of zelfstandige te weren van wie zij kunnen weten dat hij de verplichtingen opgelegd door deze wet en de uitvoeringsbesluiten ervan niet naleeft;"},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-7aa60028a47ea8f1f503c0e7","quote":"tot § 3 en artikel 50sexies zijn niet van toepassing op de volgende personen die kunnen aantonen dat er wordt"},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-7aa60028a47ea8f1f503c0e7","quote":"1° de werkgevers die gevestigd zijn in een andere lidstaat van de Europese Unie ten aanzien van hun"},{"id":"e12","sourceId":"royal-decree-2001-01-25","passageId":"p-7d9f59110285e28a51b491d7","quote":"(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>"},{"id":"e13","sourceId":"royal-decree-2001-01-25","passageId":"p-7aa60028a47ea8f1f503c0e7","quote":"(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>"}],"actor":{"text":"Contractors that call on subcontractors, and the execution management (bouwdirectie belast met de uitvoering).","evidenceIds":["e1","e5"]},"action":{"text":"Per the FAQ, the contractor using a subcontractor must check under Welfare Act art. 29 whether it complies with the basic safety training rules and, if not, exclude (weren) it; inspectors check at the level of the execution management and the contractors whether they did so. Binding text (art. 29, 1°): the execution management, contractor or subcontractor keeps out a contractor, subcontractor or self-employed person of whom they can know that it does not comply with the Act and its implementing decrees; the active check is the FAQ's reading of that knowledge standard.","evidenceIds":["e1","e2","e3","e4","e9"]},"conditions":[{"text":"Per the FAQ, the check covers compliance with the Belgian rules or equivalent rules of the home country.","evidenceIds":["e8"]},{"text":"Per the FAQ, workers of (foreign) contractors who speak another language must still have the knowledge of the basic training; if not, the execution management or contractor must exclude that contractor. The Constructiv training is available in 8 languages.","evidenceIds":["e5","e6","e7"]}],"exceptions":[{"text":"Art. 50septies of the royal decree of 25 January 2001: the training duties of art. 50bis §§ 1 to 3 and art. 50sexies do not apply to employers and self-employed persons established in another EU member state who can show that comparable conditions set in that member state are met; such a firm is not in breach of the Belgian training duty for that reason alone.","evidenceIds":["e10","e11"]}],"limitations":["Source of the FAQ statements: Source: FOD WASO 'Vragen en antwoorden in verband met het KB basisveiligheidsopleiding', version of 2 June 2026 (archived PDF). This is guidance by the federal public service, not law and not a legal duty in itself; it interprets arts. 50bis to 50septies of the royal decree of 25 January 2001 (inserted by the royal decree of 7 April 2023, in force 15 April 2023; see the P1-059 propositions on those articles). Current force on 8 December 2026 not certified.","Welfare Act art. 29 (welfare-act-1996, archived) was read: besides 1° it requires a contract with safety clauses (2°) and own measures after formal notice (3°); those are not claims of this record. The binding art. 29, 1° rule with the Constructiv FAQ is recorded in lk-bc2a72d8-bf31-49d3-a12b-5852ac5c8176.","For Flie: a subcontractor overview could show, per subcontractor worker, whether the company holds a training statement, as an office aid; Flie must not block a subcontractor's worker at check-in on it.","LR5 improvement 2026-12-11: created as a successor of lk-a3a32f25-6f30-49d3-b7d6-ce511f63225a after the initial reviews run-lr5-opus-w2-053a-a and run-lr5-opus-w2-053a-b (ATOMICITY); claims re-read against the original passages cited here.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a3a32f25-6f30-49d3-b7d6-ce511f63225a","evidenceIds":["e1","e2","e3","e4"],"note":"Independently amendable claim taken out of the historical composite record, with its original evidence."},{"type":"DEPENDS_ON","target":"lk-bc2a72d8-bf31-49d3-a12b-5852ac5c8176","evidenceIds":["e4","e9"],"note":"The FAQ applies Welfare Act art. 29, 1°, whose exclusion duty is recorded in the target."},{"type":"DEPENDS_ON","target":"lk-b7ccb7bb-01bd-439c-be10-0a6babf09d01","evidenceIds":["e10","e11"],"note":"The art. 50septies exemption for EU-established employers and self-employed persons is recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-04-15","evidenceIds":["e12","e13"],"note":"Start of the rule that the FAQ explains, arts. 50bis and 50septies of the royal decree of 25 January 2001 on temporary or mobile construction sites (inserted by the royal decree of 7 April 2023, art. 1). It is not the date of the FAQ, which is guidance (archived version of 2 June 2026) and does not say when each answer was first given. Art. 29 of the Welfare Act of 4 August 1996, also quoted, has no later marker. The number of course languages is a statement of the FAQ without a start date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6bd215b1-c2a3-4168-9ee2-faa112fb379f

- inputSha256: `270597041669d2c47cf3a87cffa9dc92ba4bd07e890d3b9cab3ae20f12ae2557`
- dependencyDigests: `{}`
- passages: fps-employment-internal-prevention-service-models/p-343bd386996623d75b888d39 (context), fps-employment-internal-prevention-service-models/p-c1417fed987003a33219b35c (cited), fps-employment-internal-prevention-service-models/p-8271ac4bc72458f48be1438a (context), fps-employment-internal-prevention-service-models/p-4ca01e2aafdc11f17a4ee43f (context), fps-employment-internal-prevention-service-models/p-57285b082a58b1d144fba215 (cited), welfare-act-1996/p-9c0e9a50ba7e154d1a0df0e5 (context), welfare-act-1996/p-dbb0806c816e7f7bc59102f2 (cited), welfare-act-1996/p-665a81faea33e9a971827e2f (context), welfare-act-1996/p-19dba27fa8bfc72eee4288d5 (context), welfare-act-1996/p-af04955c32c5cc1055562f13 (cited), welfare-act-1996/p-6a2a9a2fe3d055374500d2b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6bd215b1-c2a3-4168-9ee2-faa112fb379f","kind":"threshold","title":"Internal prevention service page (guidance, not law) checked against Welfare Act arts. 33 and 37: a private-sector service has at least one prevention adviser; in undertakings with fewer than twenty workers the employer may be the adviser himself (art. 33 § 1, so not at twenty or more), and the internal service is supplemented by an accredited external service for tasks it cannot perform (art. 33 § 2); the page adds, as guidance only, that without a committee and above twenty workers the adviser is always an employee under an employment contract; with sections (several committees) each section and the service as a whole have at least one adviser, and where a service or section has more than one adviser one of them leads it (art. 37)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"fps-employment-internal-prevention-service-models","passageId":"p-c1417fed987003a33219b35c","quote":"één werkgever zonder comité en met minder dan twintig werknemers = één dienst met minimum één preventieadviseur."},{"id":"e2","sourceId":"fps-employment-internal-prevention-service-models","passageId":"p-c1417fed987003a33219b35c","quote":"In dit geval mag de werkgever ook zelf de functie van preventieadviseur vervullen;"},{"id":"e3","sourceId":"fps-employment-internal-prevention-service-models","passageId":"p-c1417fed987003a33219b35c","quote":"één werkgever zonder comité met meer dan twintig werknemers = één dienst met minimum één preventieadviseur. Deze persoon is steeds een werknemer verbonden met een arbeidsovereenkomst."},{"id":"e4","sourceId":"fps-employment-internal-prevention-service-models","passageId":"p-c1417fed987003a33219b35c","quote":"één werkgever met verschillende comités = één dienst met een afdeling per comité. Er is ten minste één preventieadviseur per afdeling en één voor het geheel."},{"id":"e5","sourceId":"fps-employment-internal-prevention-service-models","passageId":"p-57285b082a58b1d144fba215","quote":"Is er in de interne dienst meer dan één preventieadviseur, dan wordt één van hen belast met de leiding van de dienst."},{"id":"e6","sourceId":"fps-employment-internal-prevention-service-models","passageId":"p-c1417fed987003a33219b35c","quote":"Eenzelfde preventieadviseur kan niet de leiding hebben van twee verschillende afdelingen."},{"id":"e7","sourceId":"welfare-act-1996","passageId":"p-dbb0806c816e7f7bc59102f2","quote":"In de ondernemingen met minder dan twintig werknemers mag de werkgever zelf de functie van preventieadviseur vervullen."},{"id":"e8","sourceId":"welfare-act-1996","passageId":"p-dbb0806c816e7f7bc59102f2","quote":"moet de werkgever aanvullend een beroep doen op een erkende externe dienst voor preventie en bescherming op het werk."},{"id":"e9","sourceId":"welfare-act-1996","passageId":"p-af04955c32c5cc1055562f13","quote":"dan wordt voor de Dienst als geheel en per afdeling minstens"},{"id":"e10","sourceId":"welfare-act-1996","passageId":"p-af04955c32c5cc1055562f13","quote":"van hen belast met de leiding van de Dienst."},{"id":"e11","sourceId":"welfare-act-1996","passageId":"p-dbb0806c816e7f7bc59102f2","quote":"(1)<W 2014-02-28/21, art. 30, 029; Inwerkingtreding : 01-09-2014>"}],"actor":{"text":"Private-sector employer organising its internal prevention service.","evidenceIds":["e1","e7"]},"action":{"text":"Provides at least one prevention adviser; where there are several, one leads the service, and with sections each section and the service as a whole have at least one adviser (Welfare Act art. 37; the page says the same).","evidenceIds":["e1","e5","e9","e10"]},"conditions":[{"text":"Binding rule (Welfare Act art. 33 § 1): in undertakings with fewer than twenty workers the employer may itself act as prevention adviser; with twenty or more workers it may not. The page words this case as 'without a committee and with fewer than twenty workers'.","evidenceIds":["e7","e1","e2"]},{"text":"Guidance only (the page; not stated in art. 33): without a committee and with more than twenty workers the adviser is always an employee under an employment contract.","evidenceIds":["e3"]},{"text":"Where the internal service cannot itself perform all its tasks, the employer must additionally call on an accredited external service (Welfare Act art. 33 § 2).","evidenceIds":["e8"]},{"text":"With several committees: one section per committee with at least one adviser each, plus one for the whole; per the page the same adviser cannot lead two sections.","evidenceIds":["e4","e6","e9"]}],"quantities":[{"text":"Threshold: fewer than twenty workers for the employer to be the adviser himself (art. 33 § 1, exclusive: twenty is excluded); the page's 'more than twenty' wording for the employee rule leaves exactly twenty to the Act.","evidenceIds":["e7","e1","e3"]}],"limitations":["Research package rq-e40caebdcd077e015ced942730cc85d9 (fps-employment-internal-prevention-service-models). Passages p-c1417fed987003a33219b35c and p-57285b082a58b1d144fba215.","Source: FOD WASO web page 'Interne dienst voor preventie en bescherming op het werk' (archived snapshot, linking to the 2025 annual report and the accident record sheet). This is explanatory guidance, not law; it summarises Welfare Act arts. 34 to 37 and the Codex on well-being at work (book II, title 1), which the page itself did not quote; Welfare Act arts. 33 and 37 (welfare-act-1996) were read for this record in the LR5 improvement, Codex book II was not. Current force on 8 December 2026 not certified.","LR5 improvement 2026-12-11: the boundary is settled by Welfare Act art. 33 § 1 ('minder dan twintig werknemers'): at exactly twenty workers the employer may not act as prevention adviser himself. The former limitation that exactly twenty was not addressed is withdrawn. Art. 39 lets the King set conditions for employers who act as their own adviser (after advice of the minister for small businesses); those Codex conditions were not checked for this record. The binding art. 33 duty is recorded in lk-dcc783de-45f0-4912-a0c7-4474467ac7a8.","For Flie: a small company (fewer than twenty workers) may record that the manager is its own prevention adviser.","LR5 improvement 2026-12-11: added the binding Welfare Act text (art. 33 §§ 1-2, art. 37) after two LR5 reviews; the page's statement that above twenty workers the adviser is always an employee under an employment contract is now marked as guidance only. The threshold and the section structure stay in one record because both summarise the same guidance passage on structure models; the binding threshold has its own record (lk-dcc783de-45f0-4912-a0c7-4474467ac7a8).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-09-01","evidenceIds":["e11"],"note":"Art. 33 of the Welfare Act of 4 August 1996 was last amended on 1 September 2014 (Act of 28 February 2014, art. 30). That change only touched a cross-reference; the quoted sentences of arts. 33 and 37 carry no marker and are probably older. The date covers the binding rule only: the statements the record labels as guidance come from an undated page of the FPS Employment."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e68b9f45-1fad-476c-b4b4-4363c182b943

- inputSha256: `8bd6d8f909ef5e70bce37f0c488dc5f30cb679e6eaa22c121a8df016e956624a`
- dependencyDigests: `{}`
- passages: fps-employment-internal-prevention-service-models/p-8271ac4bc72458f48be1438a (context), fps-employment-internal-prevention-service-models/p-3f7da4f0f49c8fdb77ba15e2 (cited), fps-employment-internal-prevention-service-models/p-4300126222e37ff993f940b6 (context), wellbeing-at-work-code-2017/p-3efe93665db50b16e59e7454 (context), wellbeing-at-work-code-2017/p-a6f652a7a51d176f772a0374 (cited), wellbeing-at-work-code-2017/p-42c791a6c365cf8cddaeafe4 (cited), wellbeing-at-work-code-2017/p-08684a2605397fb155124b6a (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e68b9f45-1fad-476c-b4b4-4363c182b943","kind":"threshold","title":"Internal prevention service page (guidance, not law) on employer groups A to D, checked against Codex art. II.1-2: the page classifies by headcount and risk and says construction lowers group A to 200 and group B to 50 workers doing the risky activity; under the Codex, which classifies by the sector the undertaking belongs to, a construction employer is in group A with more than 200 workers, group B with 50 to 200, group C with fewer than 200 when not in A or B (so a construction employer with fewer than 50 workers is in group C) and group D with fewer than 20 where the employer is himself prevention adviser","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"fps-employment-internal-prevention-service-models","passageId":"p-3f7da4f0f49c8fdb77ba15e2","quote":"De werkgevers worden ondergebracht in vier groepen (A, B, C en D) naargelang het aantal werknemers dat zij tewerkstellen en de aard van het risico waaraan werknemers zijn blootgesteld."},{"id":"e2","sourceId":"fps-employment-internal-prevention-service-models","passageId":"p-3f7da4f0f49c8fdb77ba15e2","quote":"Groep A omvat de werkgevers die in totaal meer dan 1000 werknemers tewerkstellen."},{"id":"e3","sourceId":"fps-employment-internal-prevention-service-models","passageId":"p-3f7da4f0f49c8fdb77ba15e2","quote":"200 werknemers voor de bouwnijverheid"},{"id":"e4","sourceId":"fps-employment-internal-prevention-service-models","passageId":"p-3f7da4f0f49c8fdb77ba15e2","quote":"Groep B omvat de werkgevers die in totaal tussen de 200 en de 1000 werknemers tewerkstellen."},{"id":"e5","sourceId":"fps-employment-internal-prevention-service-models","passageId":"p-3f7da4f0f49c8fdb77ba15e2","quote":"50 werknemers voor de bouwnijverheid"},{"id":"e6","sourceId":"fps-employment-internal-prevention-service-models","passageId":"p-3f7da4f0f49c8fdb77ba15e2","quote":"Groep C omvat de werkgevers die minder dan 200 werknemers tewerkstellen die geen specifieke risico's hebben;"},{"id":"e7","sourceId":"fps-employment-internal-prevention-service-models","passageId":"p-3f7da4f0f49c8fdb77ba15e2","quote":"Groep D omvat de werkgevers die minder dan 20 werknemers tewerkstellen en waar de werkgever zelf de functie van preventieadviseur vervult."},{"id":"e8","sourceId":"fps-employment-internal-prevention-service-models","passageId":"p-3f7da4f0f49c8fdb77ba15e2","quote":"de indeling wordt gebaseerd op de activiteit(en) met het hoogste risico, rekening houdend met het totaal aantal aan die activiteit(en) blootgestelde werknemers."},{"id":"e9","sourceId":"fps-employment-internal-prevention-service-models","passageId":"p-3f7da4f0f49c8fdb77ba15e2","quote":"De opdeling in groepen is van belang voor de vaststelling van de basisopdrachten die steeds uitgevoerd moeten worden door de interne dienst alsook voor de bepaling van de aanvullende opleiding van de preventieadviseur"},{"id":"e10","sourceId":"fps-employment-internal-prevention-service-models","passageId":"p-3f7da4f0f49c8fdb77ba15e2","quote":"De overgang naar een andere groep kan echter ook het gevolg zijn van het totaal aantal in de onderneming tewerkgestelde werknemers, van zodra bepaalde grenzen (1000, 200) worden bereikt."},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a6f652a7a51d176f772a0374","quote":"Groep A bevat de werkgevers die meer dan 1.000 werknemers tewerkstellen."},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a6f652a7a51d176f772a0374","quote":"200 voor de werkgevers van wie de onderneming behoort tot :"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a6f652a7a51d176f772a0374","quote":"de bouwnijverheid;"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-42c791a6c365cf8cddaeafe4","quote":"die tussen 50 en 200 werknemers tewerkstellen en van wie de onderneming behoort tot de bedrijfstakken bedoeld bij het derde lid, 2"},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-42c791a6c365cf8cddaeafe4","quote":"Groep C omvat de werkgevers die minder dan 200 werknemers tewerkstellen en die niet zijn opgenomen in de groepen A en B."},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-42c791a6c365cf8cddaeafe4","quote":"Groep D omvat de werkgevers die minder dan 20 werknemers tewerkstellen en waar de werkgever zelf de functie van preventieadviseur vervult."},{"id":"e17","sourceId":"wellbeing-at-work-code-2017","passageId":"p-42c791a6c365cf8cddaeafe4","quote":"wordt de activiteit van de technische bedrijfseenheid in aanmerking genomen."},{"id":"e18","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employers, classified for the organisation of the prevention service.","evidenceIds":["e1"]},"action":{"text":"Are classified in group A, B, C or D by number of workers and type of risk; the group determines the basic tasks the internal service must always perform itself and the additional training of the prevention adviser.","evidenceIds":["e1","e9"]},"conditions":[{"text":"Page (guidance): with activities of different risk levels, the classification follows the highest-risk activity and the number of workers exposed to it, and a change of group can also follow from the total headcount once the limits of 1,000 or 200 are reached.","evidenceIds":["e8","e10"]},{"text":"Codex art. II.1-2 (binding): the reduced thresholds apply to employers whose undertaking belongs to a listed sector, construction ('de bouwnijverheid') among those reduced to 200; where a technical business unit under Welfare Act art. 35 § 3 is classified, its activity is taken into account. The Codex text does not count only the workers exposed to the risky activity, as the page does.","evidenceIds":["e12","e13","e17"]}],"quantities":[{"text":"Page (guidance): group A more than 1,000 workers, reduced to 200 when that many workers do construction activities; group B 200 to 1,000, reduced to 50 in construction; group C fewer than 200 workers without specific risks; group D fewer than 20 workers with the employer as prevention adviser.","evidenceIds":["e2","e3","e4","e5","e6","e7"]},{"text":"Codex art. II.1-2 (binding) for a construction employer: group A more than 200 workers ('meer dan' 1,000, reduced to 200); group B between 50 and 200; group C fewer than 200 and not in A or B, which includes construction employers with fewer than 50 workers; group D fewer than 20 where the employer is himself prevention adviser. Whether exactly 50 or 200 falls in the lower or higher group is not settled by the wording ('meer dan', 'tussen'); the page's 'bereikt' (reaches) suggests inclusive limits but is guidance.","evidenceIds":["e11","e12","e13","e14","e15","e16"]}],"limitations":["Research package rq-e40caebdcd077e015ced942730cc85d9 (fps-employment-internal-prevention-service-models). Passage p-3f7da4f0f49c8fdb77ba15e2.","Source: FOD WASO web page 'Interne dienst voor preventie en bescherming op het werk' (archived snapshot, linking to the 2025 annual report and the accident record sheet). This is explanatory guidance, not law; it summarises Welfare Act arts. 34 to 37 and the Codex on well-being at work (book II, title 1), which the page itself did not quote; Codex art. II.1-2 (wellbeing-at-work-code-2017) was read for this record in the LR5 improvement. Current force on 8 December 2026 not certified.","LR5 improvement 2026-12-11: two LR5 reviews found that the page's 'group C: fewer than 200 workers without specific risks' could be read as excluding construction employers from group C; the binding Codex art. II.1-2 groups are now stated beside the page's wording, and the page's exposed-worker counting is marked as guidance that the Codex text does not contain (where they differ, the Codex governs). The headcount method of art. II.1-2 § 2 (register days over the four preceding quarters divided by 365, halved below three-quarter time) and the binding construction groups are recorded in lk-2f6e6e02-cf40-4c6f-8db2-2b7d4a361f63. This difference was not entered in the open-question register.","For Flie: a company setting 'prevention group' (A to D) entered by the administrator could drive which safety records Flie suggests; Flie should not compute the group.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e18"],"note":"The Code on well-being at work, with art. II.1-2 on employer groups A to D, is in force from 12 June 2017; the article shows no later amendment. The date covers the binding rule only: the statements the record labels as guidance come from an undated page of the FPS Employment. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ee82e5af-d0e1-4174-8186-4e53d83d8099

- inputSha256: `a04f9c2aa945081c6128bda37783963cea1e3ffc2ab7d175d9559d1dc4eebf98`
- dependencyDigests: `{}`
- passages: fps-employment-internal-prevention-service-models/p-ab675dc9057c9c005b2eacf4 (context), fps-employment-internal-prevention-service-models/p-a29c377e5d78ef401b7ed96a (cited), fps-employment-internal-prevention-service-models/p-d2414bb8ef83a297e808b92c (cited), fps-employment-internal-prevention-service-models/p-4ca01e2aafdc11f17a4ee43f (context), welfare-act-1996/p-9c0e9a50ba7e154d1a0df0e5 (context), welfare-act-1996/p-dbb0806c816e7f7bc59102f2 (cited), welfare-act-1996/p-665a81faea33e9a971827e2f (context), welfare-act-1996/p-cf2f955384873c0a55963590 (cited), welfare-act-1996/p-19dba27fa8bfc72eee4288d5 (context), welfare-act-1996/p-af04955c32c5cc1055562f13 (context), welfare-act-1996/p-6a2a9a2fe3d055374500d2b0 (cited), welfare-act-1996/p-85e29a8f356207f6e46cebe7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ee82e5af-d0e1-4174-8186-4e53d83d8099","kind":"obligation","title":"Internal prevention service page (guidance, not law) checked against Welfare Act arts. 33, 35 and 38: every employer must set up an internal service for prevention and protection at work (art. 33 § 1), which assists the employer, line management and workers and is supplemented by an accredited external service for tasks it cannot perform (art. 33 § 2); per the page it is set up at the highest level of the undertaking, with a section per committee where a legal entity needs several committees (art. 35 § 3); a technical business unit formed by several legal entities has a single service (art. 35 § 4), and the King may allow an employer or group of employers a common service (art. 38)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"fps-employment-internal-prevention-service-models","passageId":"p-a29c377e5d78ef401b7ed96a","quote":"Elke onderneming of instelling moet een eigen interne dienst voor preventie en bescherming op het werk oprichten."},{"id":"e2","sourceId":"fps-employment-internal-prevention-service-models","passageId":"p-a29c377e5d78ef401b7ed96a","quote":"Deze dienst moet de werkgever, de leden van de hiërarchische lijn en de werknemers bijstaan bij de toepassing van de regelgeving inzake het welzijn van de werknemers."},{"id":"e3","sourceId":"fps-employment-internal-prevention-service-models","passageId":"p-d2414bb8ef83a297e808b92c","quote":"De interne dienst moet opgericht worden op het hoogste niveau van de onderneming ook al zijn er comités voor preventie en bescherming op het werk, omdat de beleidsbeslissingen op dit niveau worden genomen."},{"id":"e4","sourceId":"fps-employment-internal-prevention-service-models","passageId":"p-d2414bb8ef83a297e808b92c","quote":"Hieruit volgt dat de interne dienst in bepaalde gevallen uit afdelingen moet bestaan."},{"id":"e5","sourceId":"welfare-act-1996","passageId":"p-dbb0806c816e7f7bc59102f2","quote":"Elke werkgever is verplicht een Interne Dienst voor Preventie en Bescherming op het werk op te richten."},{"id":"e6","sourceId":"welfare-act-1996","passageId":"p-dbb0806c816e7f7bc59102f2","quote":"moet de werkgever aanvullend een beroep doen op een erkende externe dienst voor preventie en bescherming op het werk."},{"id":"e7","sourceId":"welfare-act-1996","passageId":"p-cf2f955384873c0a55963590","quote":"Dienst opgericht met een afdeling voor elk onderdeel van de onderneming waarvoor een"},{"id":"e8","sourceId":"welfare-act-1996","passageId":"p-cf2f955384873c0a55963590","quote":"Indien de technische bedrijfseenheid gevormd wordt door meer dan"},{"id":"e9","sourceId":"welfare-act-1996","passageId":"p-cf2f955384873c0a55963590","quote":"juridische entiteit, wordt er voor de technische bedrijfseenheid in haar geheel slechts"},{"id":"e10","sourceId":"welfare-act-1996","passageId":"p-6a2a9a2fe3d055374500d2b0","quote":"De Koning kan de voorwaarden en de nadere regelen bepalen volgens welke een werkgever of een groep van werkgevers toegestaan kan worden een gemeenschappelijke Dienst voor Preventie en Bescherming op het werk op te richten."},{"id":"e11","sourceId":"welfare-act-1996","passageId":"p-dbb0806c816e7f7bc59102f2","quote":"(1)<W 2014-02-28/21, art. 30, 029; Inwerkingtreding : 01-09-2014>"}],"actor":{"text":"Every employer (Welfare Act art. 33 § 1); the page says every undertaking or institution.","evidenceIds":["e5","e1"]},"action":{"text":"Sets up an internal service for prevention and protection at work, which assists the employer, line management and workers in applying the well-being rules; where the internal service cannot itself perform all its tasks, the employer additionally calls on an accredited external service (art. 33 § 2).","evidenceIds":["e5","e1","e2","e6"]},"conditions":[{"text":"Per the page, the service is set up at the highest level of the undertaking even where prevention committees exist; where a legal entity has several technical business units that need more than one committee, the single service has a section for each part for which a committee must be set up (art. 35 § 3).","evidenceIds":["e3","e4","e7"]}],"exceptions":[{"text":"Where a technical business unit is formed by more than one legal entity, only one service is set up for the technical business unit as a whole (art. 35 § 4), not one per undertaking.","evidenceIds":["e8","e9"]},{"text":"The King may set conditions under which an employer or group of employers may set up a common service (art. 38 § 1); the Codex conditions for a common internal service are recorded in lk-d5c8df29-9f47-4fa2-b8a2-80bd7153d527.","evidenceIds":["e10"]}],"limitations":["Research package rq-e40caebdcd077e015ced942730cc85d9 (fps-employment-internal-prevention-service-models). Passages p-a29c377e5d78ef401b7ed96a and p-d2414bb8ef83a297e808b92c.","Source: FOD WASO web page 'Interne dienst voor preventie en bescherming op het werk' (archived snapshot, linking to the 2025 annual report and the accident record sheet). This is explanatory guidance, not law; it summarises Welfare Act arts. 34 to 37 and the Codex on well-being at work (book II, title 1), which the page itself did not quote; Welfare Act arts. 33, 35 and 38 (welfare-act-1996) were read for this record in the LR5 improvement. Current force on 8 December 2026 not certified.","For Flie: the company's prevention adviser is a natural administrator-side role for safety records (accidents, training, inspections); Flie only stores who holds it.","LR5 improvement 2026-12-11: two LR5 reviews found that 'every undertaking must set up its own internal service' overstated the page against the Act; the actor is now the employer (art. 33 § 1), the external-service supplement (art. 33 § 2) is added, and the single service for a multi-entity technical business unit (art. 35 § 4) and the common service (art. 38) are recorded as exceptions. The binding art. 33 duty is recorded in lk-dcc783de-45f0-4912-a0c7-4474467ac7a8; arts. 34 and 49-50 (how technical business units and legal entities are determined) were not read for this record.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-09-01","evidenceIds":["e11"],"note":"The amendment note under article 33 of the Welfare Act of 4 August 1996 gives 1 September 2014 (Act of 28 February 2014, article 30). The core duty is older, so this date is later than its first start. The federal labour ministry web page cited is undated."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-36428353-3c0d-4ff2-bf67-f3ee0bdf5174

- inputSha256: `7612a7113d4482e3e43bba76d74a2bb3fa1eb822168f75bf617e9126a40c7140`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-64807aaa6661ed3ad0e1451c (context), fps-employment-posting-sheet-pc124-en/p-c628d2f28c09adff6fb20e59 (cited), fps-employment-posting-sheet-pc124-en/p-13785ee87444126e867574d8 (context), fps-employment-posting-sheet-pc124-fr/p-af2ada328570ae84734e66bd (context), fps-employment-posting-sheet-pc124-fr/p-3ef5d5705207b3c51cbb08ad (cited), fps-employment-posting-sheet-pc124-fr/p-820d5d803032517749df1787 (context), fps-employment-posting-sheet-pc124-fr/p-c4af0e179f7cfc5ed5c35569 (cited), fps-employment-posting-sheet-pc124-fr/p-543f92f3e3fec5365f7c4107 (context), bad-weather-wages-royal-decree-1981/p-f9dcd3047ed98ece95fd9a82 (context), bad-weather-wages-royal-decree-1981/p-5753c1e1abfaa2c7cc0efbff (cited), bad-weather-wages-royal-decree-1981/p-dd8beaf8bb54f8208a2d809b (context), bad-weather-wages-royal-decree-1981/p-1c438d3f4110a625f0872ad3 (cited), bad-weather-wages-royal-decree-1981/p-5e7e9c625e2bc683e8b5e800 (cited), posting-act-2002/p-d82efe54064af5d9954df742 (context), posting-act-2002/p-0dce7d590b38522112e11886 (cited), posting-act-2002/p-d9cee5c8d2c750c3d3a3215f (context), bad-weather-wages-royal-decree-1981/p-f4096babafaf3db1bf7e3ff1 (context), bad-weather-wages-royal-decree-1981/p-9c5be75bc9e4e7e002a5a28d (cited), bad-weather-wages-royal-decree-1981/p-011d22ad1db5bbeb5a0436dd (context), bad-weather-wages-royal-decree-1981/p-90bc8687ca550c35b7a6d66a (cited), bad-weather-wages-royal-decree-1981/p-f20c12e46c9d7c8f42ffd19e (cited), bad-weather-wages-royal-decree-1981/p-8f2e3f52dbab2158457bad7f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-36428353-3c0d-4ff2-bf67-f3ee0bdf5174","kind":"obligation","title":"Bad-weather day wage for PC 124 manual workers (royal decree of 16 December 1981, art. 1bis): a worker who could start but must stop because of bad weather is entitled to the wage for the normal day; the employer may pay half of the unworked hours where the construction workers' Fund pays the complement (art. 2), and is released from that payment if the worker ignores its instructions (art. 4); for posted workers the FPS posting sheet applies it only from 30 July 2020 after 12 (18) months of posting, a classification the binding texts do not state","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-c628d2f28c09adff6fb20e59","quote":"Art.1 bis The blue collar worker who is employable at the time he goes to work, and at the time he"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-c628d2f28c09adff6fb20e59","quote":"or because of bad weather conditions, cannot continue the work to which he was working, is entitled"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-c628d2f28c09adff6fb20e59","quote":"These two provisions are only applicable as from 30 July 2020 and only as from the moment when the duration"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-3ef5d5705207b3c51cbb08ad","quote":"Art.1bis. A droit à la rémunération qui lui serait revenue s'il avait pu accomplir normalement sa tâche"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-c4af0e179f7cfc5ed5c35569","quote":"Ces deux dispositions ne sont applicables qu’à partir du 30 juillet 2020 et uniquement à partir du moment où la"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-c4af0e179f7cfc5ed5c35569","quote":"durée du détachement a effectivement excédé 12 mois (ou 18 mois en cas de notification motivée introduite"},{"id":"e7","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-5753c1e1abfaa2c7cc0efbff","quote":"Dit besluit is van toepassing op de werkgevers en de werklieden van de ondernemingen, die onder het Paritair Comit"},{"id":"e8","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-5753c1e1abfaa2c7cc0efbff","quote":"voor het bouwbedrijf ressorteren met de volgende normale activiteit:"},{"id":"e9","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-1c438d3f4110a625f0872ad3","quote":"In afwijking van artikel 27, eerste lid, 2"},{"id":"e10","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-1c438d3f4110a625f0872ad3","quote":"heeft recht op het loon dat hem zou zijn toegekomen indien hij zijn dagtaak normaal had kunnen volbrengen, de werkman die, op het ogenblik dat hij zich naar het werk begeeft geschikt is om te werken"},{"id":"e11","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-1c438d3f4110a625f0872ad3","quote":"vaststelt dat hij zijn normale arbeidstaak kan aanvatten, maar die, buiten het geval van staking, wegens het slechte weder, de arbeid waaraan hij bezig was, niet kan verder zetten."},{"id":"e12","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-1c438d3f4110a625f0872ad3","quote":"(Ingevoegd bij <KB 1999-05-03/63, art. 1, Inwerkingtreding : 01-10-1999>)"},{"id":"e13","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"is ertoe gehouden, voor de arbeidsprestaties die er worden verricht, de arbeids-, loon- en tewerkstellingsvoorwaarden na te leven die bepaald worden door wettelijke en bestuursrechtelijke bepalingen die strafrechtelijk beteugeld worden"},{"id":"e14","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"twaalf maanden overschrijdt, moet de werkgever, voor wat de arbeidsprestaties betreft die na deze twaalf maanden worden gepresteerd, vanaf 30 juli 2020 de arbeids-, loon- en tewerkstellingsvoorwaarden naleven die zijn neergelegd in:"},{"id":"e15","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"Het eerste lid is niet van toepassing op een bijkomende periode van zes maanden"},{"id":"e16","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-9c5be75bc9e4e7e002a5a28d","quote":"tekstbijwerking tot 23-06-1999"},{"id":"e17","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-5e7e9c625e2bc683e8b5e800","quote":"mag de werkgever, in afwijking van de bepalingen van artikel 27, eerste lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, het normaal loon voor de niet gepresteerde arbeidsuren voor de helft betalen, indien het complement ervan door het Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf uitgekeerd wordt."},{"id":"e18","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-5e7e9c625e2bc683e8b5e800","quote":"Wanneer de werkman die, op het ogenblik dat hij zich op het werk aanbiedt, geschikt is om te werken, tengevolge van slecht weder het werk waaraan hij bezig was niet kan verder zetten"},{"id":"e19","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-90bc8687ca550c35b7a6d66a","quote":"De werkgever of zijn afgevaardigde beslist of het slechte weder de schorsing van de arbeid medebrengt"},{"id":"e20","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-90bc8687ca550c35b7a6d66a","quote":"zich te hunner beschikking te houden om iedere taak die hem in het raam van zijn arbeidsovereenkomst redelijkerwijze kan worden opgelegd, uit te voeren, hetzij op een beschutte plaats, hetzij na levering van een daartoe geschikte beschermingskledij."},{"id":"e21","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-f20c12e46c9d7c8f42ffd19e","quote":"De werkgever is ontslagen van de in artikel 2 bedoelde betaling, wanneer de werkman tijdens de beschouwde dag nalaat zich te gedragen naar de onderrichtingen welke hem werden gegeven betreffende:"},{"id":"e22","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"(1)<W 2020-06-12/05, art. 6, 005; Inwerkingtreding : 30-07-2020>"}],"actor":{"text":"A manual worker of an undertaking under joint committee 124 with one of the normal activities listed in art. 1 of the royal decree of 16 December 1981, who is fit for work when he leaves for work and, on arriving at the site, finds he can start his normal task, but cannot continue the work because of bad weather (strike excepted); and his employer, who owes the wage subject to the half-payment derogation of art. 2 and the release of art. 4.","evidenceIds":["e7","e8","e10","e11"]},"action":{"text":"By derogation from art. 27, first paragraph, 2° of the Employment Contracts Act of 3 July 1978, the worker is entitled to the wage he would have earned had he been able to complete his normal daily task (art. 1bis, inserted by the royal decree of 3 May 1999, in force 1 October 1999).","evidenceIds":["e9","e10","e12"]},"conditions":[{"text":"Suspension decided by the employer (art. 3): the employer or its delegate decides whether the bad weather suspends the work, with full discretion, in particular on when work resumes and on requiring the worker to stay available for any task reasonably required under his contract, in a sheltered place or after receiving suitable protective clothing. (Art. 3 refers to the payment 'in art. 1'; it does not name art. 1bis or art. 2.)","evidenceIds":["e19","e20"]},{"text":"Posted workers (binding text): under art. 5, § 1 of the Posting Act of 5 March 2002, the employer of a posted worker must respect from the start the working, wage and employment conditions set by legal and regulatory provisions sanctioned by criminal penalties and by generally binding agreements; under art. 5, § 2, from 30 July 2020 and for work performed after 12 months of actual posting, it must also respect the other legal and regulatory conditions (except those on concluding and ending the contract), with a further six months where a reasoned notification is made in time.","evidenceIds":["e13","e14","e15"]},{"text":"Posted workers (FPS posting sheet, guidance): the sheet reproduces art. 1bis and states that \"these two provisions\" apply to posted workers only from 30 July 2020 and only once the posting has actually exceeded 12 months (18 months with a reasoned notification). This treats art. 1bis as a provision covered only by art. 5, § 2 of the Posting Act; that classification is the FPS view and is not stated in the binding texts.","evidenceIds":["e1","e2","e4","e3","e5","e6"]}],"exceptions":[{"text":"Half payment by the employer (art. 2, replaced by the royal decree of 3 May 1999, in force 1 October 1999): where a worker fit for work on arrival cannot continue the work because of bad weather, the employer may, by derogation from art. 27, first paragraph of the Employment Contracts Act, pay the normal wage for the hours not worked by half, if the complement is paid by the Fund for Security of Existence of construction workers (Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf). This is a permission, not a duty. The decree does not state how arts. 1bis and 2 combine; the Fund's own conditions for paying the complement are not archived and stay unknown. See lk-c22ab872-6239-4cd7-83e4-885f6a4e9a1d.","evidenceIds":["e18","e17","e12"]},{"text":"Release of the employer (art. 4): the employer is released from the payment referred to in art. 2 when, on the day concerned, the worker fails to follow the instructions given to him on stopping work, resuming work, remaining at the employer's disposal or performing the tasks of art. 3, second paragraph. Art. 4 names only the art. 2 payment; whether it also affects the art. 1bis entitlement is not stated.","evidenceIds":["e21","e20"]}],"timing":[{"text":"Art. 1bis in force since 1 October 1999; the archived consolidation of the royal decree is updated only to 23 June 1999. Art. 5, § 2 of the Posting Act applies from 30 July 2020.","evidenceIds":["e12","e16","e14"]}],"limitations":["Research packages rq-0853f8fa53cce28e580ed95798aeb8c8, rq-45a441b61022837d9bd4a1968a2d0d57 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-c4af0e179f7cfc5ed5c35569.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","The sheet does not say which \"two provisions\" are meant; reading it as articles 1bis and 6 (or as the bad-weather rules shown) is an assumption. The English text of art. 1bis is truncated in the extraction (\"entitled ... daily task\"); the French text is complete. Royal decree of 16 December 1981 (amended 3 May 1999) is legislation and is now cited directly (bad-weather-wages-royal-decree-1981). The 12/18-month rule reflects the long-term posting rules of Directive (EU) 2018/957 as transposed in art. 5, § 2 of the Act of 5 March 2002, now cited. FR p-c4af0e179f7cfc5ed5c35569 is context outside the packages.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","LR5 improvement 2026-12-16: the record was led by the FPS posting sheet (guidance) and stated its 12/18-month reading for posted workers as the rule. Two blind Opus reviews (run-lr5-opus-w12-78f8-a/-b) found the binding texts archived but uncited. The entitlement now rests on arts. 1 and 1bis of the royal decree of 16 December 1981 (scope limited to undertakings under joint committee 124 with a listed normal activity) and the posted-worker rule on art. 5, §§ 1-2 of the Posting Act of 5 March 2002. The sheet's reading is kept as guidance only. Whether art. 1bis is a criminally sanctioned provision that applies from the first day under § 1, or only after 12 (18) months under § 2, is not settled by the archived binding texts and stays unknown. Posting Act scope (art. 3) and exclusions (art. 4: merchant-navy crews and listed road-transport drivers) apply. Whether the 1981 decree was amended or repealed after 23 June 1999 was not verified.","LR5 improvement 2026-12-16 (final-review fix): the blind final reviews (run-lr5-opus-w12-78fc-fa/-fb) found arts. 2-4 of the same royal decree omitted while the actor named the employer as owing the full wage. Added art. 2 (employer may pay half of the normal wage for unworked hours where the Fund pays the complement) and art. 4 (release from the art. 2 payment if the worker ignores instructions) as exceptions, art. 3 (employer or delegate decides on suspension, resumption and availability for reasonable tasks) as a condition, and reworded the actor and title. How art. 1bis and art. 2 combine, and the Fund's conditions, are not stated in the archived text and stay unknown. The half-payment record lk-c22ab872-6239-4cd7-83e4-885f6a4e9a1d and the art. 3 records lk-f68b8a13-c7c5-4c7b-8bc5-20b97b19e0bd and lk-0644e5e9-19fc-4cca-9af0-314d7f0a862e are unassigned; no typed relationship was added from this record (an EXCEPTION_TO edge belongs on the half-payment record)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-07-30","evidenceIds":["e22"],"note":"Latest start among the parts stated here: art. 5 of the posting Act of 5 March 2002, which makes the rule binding on posting employers, in the wording of the Act of 12 June 2020 (art. 6). The bad-weather wage rule itself applies from 1 October 1999 (royal decree of 16 December 1981, arts. 1bis and 2)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e03f1d26-d2d1-4660-a107-abad6710afed

- inputSha256: `adc4bfccd5beb793400fbd7843085aa0a530c4d8e344346c6e0155a3068bf3f6`
- dependencyDigests: `{}`
- passages: gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), walloon-planning-code-codt-regulatory-part-fr/p-83aaa1985261278a63b67198 (context), walloon-planning-code-codt-regulatory-part-fr/p-b791ca094fb670aee683c3b3 (cited), walloon-planning-code-codt-regulatory-part-fr/p-1ab5c76403dee2d7aa954f1e (context), walloon-planning-code-codt-2016-fr/p-8d2e4447d994dd2a954964cf (context), walloon-planning-code-codt-2016-fr/p-4bd7d840ea27dc14a45154e3 (cited), walloon-planning-code-codt-2016-fr/p-129d9baf619e077302fb8a5f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e03f1d26-d2d1-4660-a107-abad6710afed","kind":"exception","title":"Walloon CoDT, regulatory part, arts. R.IV.1-1 (as replaced by the Walloon government decree of 10 April 2025, in force 1 May 2025) and R.IV.1-2: the nomenclature of art. R.IV.1-1 marks the acts, works and installations that do not require an architect; in addition, no architect is compulsory for demolishing a construction, significantly changing the soil relief and (de)forestation (art. D.IV.4, first paragraph, 3°, 9° and 10°), for a permit-requiring change of destination or certain retail changes on the condition (worded with 'ou') that the works do not affect load-bearing structures or do not change the built volume or architectural aspect other than the envelope, for placing fixed or mobile installations, for certain hangars and shelters, and for technical works such as roads, car parks, networks, masts and engineering installations","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"« Art. R.IV.1-1. Actes, travaux et installations exonérés du permis d’urbanisme, d’impact limité ou qui ne requièrent"},{"id":"e2","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"La nomenclature qui suit détermine les actes, travaux et installations qui :"},{"id":"e3","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° ne requièrent pas l’intervention obligatoire d’un architecte."},{"id":"e4","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."},{"id":"e5","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Par dérogation à l’alinéa 1er, les rubriques U1, V1 et V2 reprises à l’article 1er entre en vigueur le 1er juillet 2025."},{"id":"e6","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-b791ca094fb670aee683c3b3","quote":"l'intervention d'un architecte n'est pas obligatoire pour :"},{"id":"e7","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-b791ca094fb670aee683c3b3","quote":"l'article D.IV.4, alin"},{"id":"e8","sourceId":"walloon-planning-code-codt-2016-fr","passageId":"p-4bd7d840ea27dc14a45154e3","quote":"molir une construction;"},{"id":"e9","sourceId":"walloon-planning-code-codt-2016-fr","passageId":"p-4bd7d840ea27dc14a45154e3","quote":"modifier sensiblement le relief du sol;"},{"id":"e10","sourceId":"walloon-planning-code-codt-2016-fr","passageId":"p-4bd7d840ea27dc14a45154e3","quote":"boiser ou d"},{"id":"e11","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-b791ca094fb670aee683c3b3","quote":"la modification de la destination de tout ou partie d'un bien vis"},{"id":"e12","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-b791ca094fb670aee683c3b3","quote":"ne portent pas atteintes aux structures portantes du b"},{"id":"e13","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-b791ca094fb670aee683c3b3","quote":"nent pas une modification de son volume construit ou de son aspect architectural autre que la modification de son enveloppe au sens du point B de la nomenclature vis"},{"id":"e14","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-b791ca094fb670aee683c3b3","quote":"le placement d'une ou plusieurs installations, fixes ou mobiles"},{"id":"e15","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-b791ca094fb670aee683c3b3","quote":"un refuge de chasse, d'un poste d'observation ;]1"},{"id":"e16","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-b791ca094fb670aee683c3b3","quote":"alisation de travaux techniques."},{"id":"e17","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-b791ca094fb670aee683c3b3","quote":"Par travaux techniques, on entend :"},{"id":"e18","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-b791ca094fb670aee683c3b3","quote":"tels que les ponts et tunnels, routes, places publiques, parkings, voies ferr"},{"id":"e19","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-b791ca094fb670aee683c3b3","quote":"(2)<ARW 2024-04-25/42, art. 44, 026; En vigueur : 01-08-2024>"},{"id":"e20","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-b791ca094fb670aee683c3b3","quote":"timent ou qu'ils n'entra"}],"actor":{"text":"The applicant or building owner who would otherwise have to call on an architect; the nomenclature and list are set by the Walloon government.","evidenceIds":["e1","e6"]},"action":{"text":"For the works the nomenclature marks, and for the further acts listed in art. R.IV.1-2, the intervention of an architect is not compulsory.","evidenceIds":["e2","e3","e6"]},"conditions":[{"text":"Art. R.IV.1-1 sets a nomenclature that determines, among other things, the acts, works and installations that do not require an architect's intervention.","evidenceIds":["e1","e2","e3"]},{"text":"Besides the nomenclature, no architect is compulsory for the acts and works of art. D.IV.4, first paragraph, 3°, 9° and 10°: demolishing a construction, significantly changing the soil relief, and forestation or deforestation.","evidenceIds":["e6","e7","e8","e9","e10"]},{"text":"A permit-requiring change of destination of all or part of a property, and certain retail changes under art. D.IV.4, first paragraph, 8°, c), d) and e), on the condition, which the text words with 'ou' (or), that the planned acts and works do not affect the building's load-bearing structures or that they do not entail a change of its built volume or of its architectural aspect other than a change to its envelope within point B of the nomenclature.","evidenceIds":["e11","e12","e20","e13","e19"]},{"text":"Placing one or more fixed or mobile installations; building certain hangars, fishing or hunting shelters and observation posts.","evidenceIds":["e14","e15"]},{"text":"Technical works, defined as works in which engineering techniques predominate, such as bridges and tunnels, roads, public squares, car parks and railways, rural engineering works, and installations designed mainly by engineering techniques.","evidenceIds":["e16","e17","e18"]}],"timing":[{"text":"The replacement of art. R.IV.1-1 by the decree of 10 April 2025 entered into force on 1 May 2025 (some headings on 1 July 2025); the art. R.IV.1-2, 2°, wording on retail is in force from 1 August 2024.","evidenceIds":["e4","e5","e19"]}],"limitations":["Research follow-up of 9 December 2026 for lk-6d292207-ef99-486d-8fdc-0b5d02c312dc. Passages read: gazette-2025-04-29-codt-r-iv-1-1 art. 1 (introduction of the new art. R.IV.1-1) and art. 7; walloon-planning-code-codt-regulatory-part-fr art. R.IV.1-2 (p-b791ca094fb670aee683c3b3) and the consolidated art. R.IV.1-1; walloon-planning-code-codt-2016-fr art. D.IV.4 for the meaning of the referenced points.","10 December 2026 follow-up: the nomenclature table has been read in the Wallex consolidated annex to art. R.IV.1-1 (walloon-codt-r-iv-1-1-nomenclature-wallex-2025, v.41.2, version applicable from 1 May 2025), which has a readable text layer. Its rows for small construction and renovation work are stated in lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5 (envelope: insulation, façades, roof, openings), lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71 (transformations, verandas, dwellings), lk-24e3ded2-f1c5-48c7-a6ff-7147dc14ef20 (annexes, carports, garden sheds, terraces), lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4 (fences and walls) and lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26 (solar modules, heat pumps, connections, site installations). Nearly every row carries the architect mark; rows B7 and D2 do not (columns checked by Fable on 10 December 2026 against the PDF's layout and, for those two rows, against the Gazette's own table as a page image). The consolidated text still contains an older table for the German-speaking Community version of R.IV.1-1, which is not the applicable French-language text and was not used.","The consolidated CoDT texts (regulatory part updated to 12 October 2026, decretal part to 13 August 2026) render accented characters as U+FFFD; quotes are cut before such characters, which leaves some short fragments (for example the D.IV.4 points). The German-speaking Community has its own version of R.IV.1-2, not covered. Force on 9 December 2026 not verified. Art. R.IV.1-2, 2°, joins its two conditions with 'ou' (no effect on load-bearing structures, or no change of built volume or architectural aspect other than the envelope); whether both must be met is not settled by the wording and was not researched. Art. R.IV.1-2, 2°, still refers to the envelope 'au sens du point B de la nomenclature'; in the table as replaced from 1 May 2025 the envelope is heading A and heading B is the transformation of an existing construction, so which heading the reference now means is not settled by the saved texts. Point 4° (acts and works under a management plan of a nature reserve) is not claimed.","The Gazette excerpt carries other notices with personal data under an open owner decision; nothing from them is quoted here.","For Flie: Flie does not decide whether a permit or an architect is required. A project or site may record the company's or the architect's own assessment (architect involved or not, and on which ground) as office data; no rule, block or warning is built on this proposition.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e5","e4"],"note":"Latest start among the parts used: headings U1, V1 and V2 of the nomenclature in art. R.IV.1-1. The rest of that article applies since 1 May 2025, and the latest marker in art. R.IV.1-2 is 1 August 2024."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-19bd1531-1897-4fd5-86fa-a87495e7f851

- inputSha256: `8a49949cffba6f1104c54ef4988fd530abeab8ae2f49275358d783e098f3c3ae`
- dependencyDigests: `{"lk-454299dd-0a9e-45bf-956c-dcc770db654c": "a04d6f84f6360e547e9baac1831db0cc2716f03df7ab426ba36cc86615f34116"}`
- passages: gdpr-2016-679/p-11b195d896464807a0ace355 (context), gdpr-2016-679/p-19b6a4e03c497e3a68b91599 (cited), gdpr-2016-679/p-b152b696e2d6fae2ea671dd5 (context), gdpr-2016-679/p-9bd474f9119dc66b1b8cff90 (context), gdpr-2016-679/p-05894f4deb48ebdeb046a87b (cited), gdpr-2016-679/p-979f0adedb0d85383c3d2aca (context), privacy-act-2018/p-8650e1c11ffef2a0988c8030 (context), privacy-act-2018/p-c77561df9e8dbb9df174fc9b (cited), privacy-act-2018/p-7910edae6b4c63e575722975 (context), privacy-act-2018/p-9df73efe0a0f16670d7d8d35 (context), privacy-act-2018/p-e22d19f6c38dbd4bf08f60fe (cited), privacy-act-2018/p-aa9809f19c455a49327a4480 (context), gdpr-2016-679/p-888e75fd87c0e18a7ca3b330 (context), gdpr-2016-679/p-58edb8cc9e1eb49eb93b1fc9 (cited), gdpr-2016-679/p-9ba7370fc5b43a7d6df58b54 (cited), gdpr-2016-679/p-65ca0541b970c8dbca0145be (context), gdpr-2016-679/p-8731bbc619450c4968f23b57 (context), gdpr-2016-679/p-36f235da62bfe09e1ad6619e (cited), gdpr-2016-679/p-88594c3fbec7935b4036125b (context), privacy-act-2018/p-4e45a3f582a2fc1f704de13e (context), privacy-act-2018/p-b3881941a63e92065c607bb6 (cited), privacy-act-2018/p-b904f9a5f8332dbb9aac4477 (context), privacy-act-2018/p-f73dce51b5e949546d38e9d3 (context), privacy-act-2018/p-21289a5bc73c89b6f3c174b0 (cited), privacy-act-2018/p-63bb77713923fcf94ea31bbd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-19bd1531-1897-4fd5-86fa-a87495e7f851","kind":"obligation","title":"Where a personal data breach is likely to result in a high risk to natural persons, the controller must communicate it to the data subjects without undue delay in clear and plain language, unless the data were protected (e.g. encrypted), the high risk no longer materialises or it would involve disproportionate effort (then a public communication) (GDPR art. 34(1) to (3))","jurisdiction":"EU","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"gdpr-2016-679","passageId":"p-19b6a4e03c497e3a68b91599","quote":"Wanneer de inbreuk in verband met persoonsgegevens waarschijnlijk een hoog risico inhoudt voor de rechten en vrijheden van natuurlijke personen, deelt de verwerkingsverantwoordelijke de betrokkene de inbreuk in verband met persoonsgegevens onverwijld mee."},{"id":"e2","sourceId":"gdpr-2016-679","passageId":"p-19b6a4e03c497e3a68b91599","quote":"De in lid 1 van dit artikel bedoelde mededeling aan de betrokkene bevat een omschrijving, in duidelijke en eenvoudige taal, van de aard van de inbreuk in verband met persoonsgegevens en ten minste de in artikel 33, lid 3, onder b), c) en d), bedoelde gegevens en maatregelen."},{"id":"e3","sourceId":"gdpr-2016-679","passageId":"p-19b6a4e03c497e3a68b91599","quote":"De in lid 1 bedoelde mededeling aan de betrokkene is niet vereist wanneer een van de volgende voorwaarden is vervuld:"},{"id":"e4","sourceId":"gdpr-2016-679","passageId":"p-19b6a4e03c497e3a68b91599","quote":"de verwerkingsverantwoordelijke heeft passende technische en organisatorische beschermingsmaatregelen genomen en deze maatregelen zijn toegepast op de persoonsgegevens waarop de inbreuk in verband met persoonsgegevens betrekking heeft, met name die welke de persoonsgegevens onbegrijpelijk maken voor onbevoegden, zoals versleuteling;"},{"id":"e5","sourceId":"gdpr-2016-679","passageId":"p-19b6a4e03c497e3a68b91599","quote":"de verwerkingsverantwoordelijke heeft achteraf maatregelen genomen om ervoor te zorgen dat het in lid 1 bedoelde hoge risico voor de rechten en vrijheden van betrokkenen zich waarschijnlijk niet meer zal voordoen;"},{"id":"e6","sourceId":"gdpr-2016-679","passageId":"p-19b6a4e03c497e3a68b91599","quote":"de mededeling zou onevenredige inspanningen vergen. In dat geval komt er in de plaats daarvan een openbare mededeling of een soortgelijke maatregel waarbij betrokkenen even doeltreffend worden geïnformeerd."},{"id":"e8","sourceId":"gdpr-2016-679","passageId":"p-05894f4deb48ebdeb046a87b","quote":"De reikwijdte van de verplichtingen en rechten als bedoeld in de artikelen 12 tot en met 22 en artikel 34, alsmede in artikel 5 kan"},{"id":"e9","sourceId":"privacy-act-2018","passageId":"p-c77561df9e8dbb9df174fc9b","quote":"In toepassing van artikel 23 van de Verordening, zijn de artikelen 12 tot 22 en 34 van de Verordening alsook het principe van transparantie van de verwerking bedoeld in artikel 5 van de Verordening, niet van toepassing op verwerkingen van persoonsgegevens rechtstreeks of onrechtstreeks afkomstig van de overheden bedoeld in titel 3"},{"id":"e10","sourceId":"privacy-act-2018","passageId":"p-e22d19f6c38dbd4bf08f60fe","quote":"In toepassing van artikel 23 van de Verordening zijn de in de artikelen 12 tot 22 en 34 van de Verordening bedoelde rechten en het principe van transparantie van de verwerking bedoeld in artikel 5 van de Verordening niet van toepassing op de verwerkingen van gegevens die rechtstreeks of onrechtstreeks afkomstig zijn van de gerechtelijke overheden, de politiediensten"},{"id":"e11","sourceId":"gdpr-2016-679","passageId":"p-58edb8cc9e1eb49eb93b1fc9","quote":"Deze verordening is van toepassing op de geheel of gedeeltelijk geautomatiseerde verwerking, alsmede op de verwerking van persoonsgegevens die in een bestand zijn opgenomen of die bestemd zijn om daarin te worden opgenomen."},{"id":"e12","sourceId":"gdpr-2016-679","passageId":"p-58edb8cc9e1eb49eb93b1fc9","quote":"Deze verordening is niet van toepassing op de verwerking van persoonsgegevens:"},{"id":"e13","sourceId":"gdpr-2016-679","passageId":"p-58edb8cc9e1eb49eb93b1fc9","quote":"door een natuurlijke persoon bij de uitoefening van een zuiver persoonlijke of huishoudelijke activiteit;"},{"id":"e14","sourceId":"gdpr-2016-679","passageId":"p-9ba7370fc5b43a7d6df58b54","quote":"Deze verordening is van toepassing op de verwerking van persoonsgegevens in het kader van de activiteiten van een vestiging van een verwerkingsverantwoordelijke of een verwerker in de Unie, ongeacht of de verwerking in de Unie al dan niet plaatsvindt."},{"id":"e15","sourceId":"gdpr-2016-679","passageId":"p-36f235da62bfe09e1ad6619e","quote":"Zij is van toepassing met ingang van 25 mei 2018."},{"id":"e16","sourceId":"privacy-act-2018","passageId":"p-e22d19f6c38dbd4bf08f60fe","quote":"Deze beperkingen zijn slechts van toepassing op de gegevens die aanvankelijk verwerkt werden voor de doeleinden bedoeld in artikel 27 van deze wet."},{"id":"e17","sourceId":"privacy-act-2018","passageId":"p-b3881941a63e92065c607bb6","quote":"Deze wet treedt in werking de dag waarop ze in het Belgisch Staatsblad wordt bekendgemaakt."},{"id":"e18","sourceId":"privacy-act-2018","passageId":"p-21289a5bc73c89b6f3c174b0","quote":"Publicatie: 5 september 2018"}],"actor":{"text":"Controller whose personal data breach is likely to result in a high risk to the rights and freedoms of natural persons, such as a company running Flie.","evidenceIds":["e1"]},"action":{"text":"Communicates the breach to the data subject without undue delay.","evidenceIds":["e1"]},"conditions":[{"text":"The communication describes in clear and plain language the nature of the breach and contains at least the contact point, the likely consequences and the measures taken or proposed referred to in art. 33(3)(b), (c) and (d) (art. 34(2)).","evidenceIds":["e2"]},{"text":"Scope: the regulation covers wholly or partly automated processing and processing in a filing system (art. 2(1)) in the context of the activities of an establishment of a controller or processor in the Union (art. 3(1)).","evidenceIds":["e11","e14"]}],"exceptions":[{"text":"Not required where the controller implemented appropriate technical and organisational protection measures applied to the affected data, in particular measures rendering the data unintelligible to unauthorised persons, such as encryption (art. 34(3)(a)).","evidenceIds":["e3","e4"]},{"text":"Not required where the controller has taken subsequent measures ensuring that the high risk is no longer likely to materialise (art. 34(3)(b)).","evidenceIds":["e3","e5"]},{"text":"Not required where it would involve disproportionate effort; a public communication or similar equally effective measure then takes its place (art. 34(3)(c)).","evidenceIds":["e3","e6"]},{"text":"Union or member-state law may restrict art. 34 under the conditions of art. 23. The Belgian law of 30 July 2018 does so for processing of data coming directly or indirectly from the intelligence and security authorities of its title 3 (art. 11) and from the judicial authorities, police services and other bodies listed in its art. 14, for the recipients those articles name. Art. 14, § 3, last sentence, limits these restrictions to data initially processed for the purposes of art. 27 of that law (the criminal-law purposes of its title 2); whether that sentence limits every art. 14, § 1, restriction or only the log-file extension in § 3 was not settled. Whether any such case reaches a construction company was not assessed.","evidenceIds":["e8","e9","e10","e16"]},{"text":"Outside the regulation's scope under art. 2(2), among others: processing by a natural person in a purely personal or household activity (art. 2(2)(c)); the other art. 2(2) exclusions concern activities outside Union law, common foreign and security policy and criminal-law authorities.","evidenceIds":["e12","e13"]}],"timing":[{"text":"Without undue delay; the article sets no number of hours.","evidenceIds":["e1"]},{"text":"The regulation applies from 25 May 2018 (art. 99(2)).","evidenceIds":["e15"]}],"limitations":["Research package rq-09e73926aa09ac91a5950dc3ead80889 (art. 34 from passage p-19b6a4e03c497e3a68b91599); art. 23 GDPR and arts. 11 and 14 of privacy-act-2018 read for this improvement. Arts. 15 and 16 of that law also refer to art. 34 (passenger information unit; data in judicial files) and were not stated here.","Source: Regulation (EU) 2016/679 (gdpr-2016-679), Dutch text as published in OJ L 119 of 4 May 2016, applicable from 25 May 2018 (art. 99(2)); the regulation has no other transitional article for processing already under way. The passages have no version ID and the registry records no effective dates; corrigenda and any later amendment were not checked and stay unknown. Recitals are cited as interpretive aids only; they are not binding.","Belgian law of 30 July 2018 (privacy-act-2018): archived Justel consolidation; its force on the date of use was not verified against the Belgian Official Gazette. Art. 11 was amended by the law of 29 March 2024 (in force 1 October 2024) in a part not quoted here.","Whether a breach is likely to result in a high risk is the company's assessment; Flie does not decide it.","Art. 34(4), a power of the supervisory authority and not part of the controller's duty, is not stated as a claim: where the controller has not yet communicated the breach, the authority, having considered the likelihood of a high risk, may require it to do so or may decide that one of the art. 34(3) conditions is met (passage p-19b6a4e03c497e3a68b91599).","Art. 24, §§ 2 and 3, of the law of 30 July 2018 (journalistic purposes and academic, artistic or literary expression; passage p-1670c8e7852fbcae2da9ca75) list arts. 7 to 10, 11.2, 13 to 16, 18 to 20 and 21.1, and arts. 30.4, 31, 33 and 36 of the Regulation; art. 34 is not among them, so that derogation does not disapply art. 34 in the archived text. In the archived sources searched, other references to art. 34 are restrictions for public authorities (for example the Flemish enforcement framework decree of 2023, for staff assisting OLAF); they were not stated and are not expected to concern a construction company as controller.","LR5 improvement 2026-12-16: split from the compound record lk-7141ed83-1e1d-417f-b4fd-8a06bcb3710a, which two blind Opus initial reviews (run-lr5-opus-w7-6850-a and -b, package lp-685089817f9a23556a9476b0) found bundled separate rules; this record states only the communication to data subjects under art. 34, now with art. 34(2), all three art. 34(3) exceptions and art. 34(4). Quotations re-checked against the archived text; scope (arts. 2 and 3) and application date (art. 99(2)) added. The original keeps its text and history.","LR5 improvement 2026-12-16 (after blind final reviews run-lr5-opus-w7-6850-fin-a and -b, package lp-6d22fbffc80b524f225920fb): art. 34(4) moved from the conditions and the title to a limitation (supervisory authority's power, minor atomicity finding) and its evidence removed; the art. 27-purpose limit of art. 14, § 3, of the law of 30 July 2018 added to the art. 23 exception; checked that art. 24 of that law, which disapplies art. 33, does not list art. 34.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-7141ed83-1e1d-417f-b4fd-8a06bcb3710a","evidenceIds":["e1"],"note":"Atomic successor: art. 34 (communication to data subjects)."},{"type":"DEPENDS_ON","target":"lk-454299dd-0a9e-45bf-956c-dcc770db654c","evidenceIds":["e2"],"note":"Art. 34(2) takes the content items of art. 33(3)(b), (c) and (d), stated in the notification record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-09-05","evidenceIds":["e17","e18"],"note":"Article 281 of the Privacy Act of 30 July 2018 puts the Act into force on the day of its publication, 5 September 2018. The GDPR rule itself applies from 25 May 2018 (GDPR article 99); the later date is that of the Belgian provision also relied on. In article 11 one point of the list of recipients was reworded from 1 October 2024; the record does not state that point."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2182af7a-7d5e-4126-ae56-aabfe32e1ba9

- inputSha256: `d52a7e984731bd26dd3126f4c0e12429e1d716b7c80df7c5b3ce28c533c38d0f`
- dependencyDigests: `{}`
- passages: gdpr-2016-679/p-831e9a3e36574444e45b880f (context), gdpr-2016-679/p-f19d3ae34a2d7168472543f5 (cited), gdpr-2016-679/p-9bd474f9119dc66b1b8cff90 (context), privacy-act-2018/p-8650e1c11ffef2a0988c8030 (context), privacy-act-2018/p-c77561df9e8dbb9df174fc9b (cited), privacy-act-2018/p-7910edae6b4c63e575722975 (context), privacy-act-2018/p-9df73efe0a0f16670d7d8d35 (context), privacy-act-2018/p-e22d19f6c38dbd4bf08f60fe (cited), privacy-act-2018/p-aa9809f19c455a49327a4480 (context), gdpr-2016-679/p-8731bbc619450c4968f23b57 (context), gdpr-2016-679/p-36f235da62bfe09e1ad6619e (cited), gdpr-2016-679/p-88594c3fbec7935b4036125b (context), privacy-act-2018/p-4e45a3f582a2fc1f704de13e (context), privacy-act-2018/p-b3881941a63e92065c607bb6 (cited), privacy-act-2018/p-b904f9a5f8332dbb9aac4477 (context), privacy-act-2018/p-f73dce51b5e949546d38e9d3 (context), privacy-act-2018/p-21289a5bc73c89b6f3c174b0 (cited), privacy-act-2018/p-63bb77713923fcf94ea31bbd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2182af7a-7d5e-4126-ae56-aabfe32e1ba9","kind":"obligation","title":"Where personal data are processed for direct marketing, the data subject may object at any time, including to related profiling, and after an objection the data are no longer processed for those purposes, without any balancing test (GDPR art. 21(2) and (3))","jurisdiction":"EU","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"gdpr-2016-679","passageId":"p-f19d3ae34a2d7168472543f5","quote":"Wanneer persoonsgegevens ten behoeve van direct marketing worden verwerkt, heeft de betrokkene te allen tijde het recht bezwaar te maken tegen de verwerking van hem betreffende persoonsgegevens voor dergelijke marketing, met inbegrip van profilering die betrekking heeft op direct marketing."},{"id":"e2","sourceId":"gdpr-2016-679","passageId":"p-f19d3ae34a2d7168472543f5","quote":"Wanneer de betrokkene bezwaar maakt tegen verwerking ten behoeve van direct marketing, worden de persoonsgegevens niet meer voor deze doeleinden verwerkt."},{"id":"e3","sourceId":"gdpr-2016-679","passageId":"p-f19d3ae34a2d7168472543f5","quote":"mag de betrokkene zijn recht van bezwaar uitoefenen via geautomatiseerde procedés waarbij wordt gebruikgemaakt van technische specificaties."},{"id":"e4","sourceId":"privacy-act-2018","passageId":"p-c77561df9e8dbb9df174fc9b","quote":"zijn de artikelen 12 tot 22 en 34 van de Verordening alsook het principe van transparantie van de verwerking bedoeld in artikel 5 van de Verordening, niet van toepassing op verwerkingen van persoonsgegevens rechtstreeks of onrechtstreeks afkomstig van de overheden bedoeld in titel 3"},{"id":"e5","sourceId":"privacy-act-2018","passageId":"p-e22d19f6c38dbd4bf08f60fe","quote":"In toepassing van artikel 23 van de Verordening zijn de in de artikelen 12 tot 22 en 34 van de Verordening bedoelde rechten en het principe van transparantie van de verwerking bedoeld in artikel 5 van de Verordening niet van toepassing op de verwerkingen van gegevens die rechtstreeks of onrechtstreeks afkomstig zijn van de gerechtelijke overheden, de politiediensten"},{"id":"e6","sourceId":"gdpr-2016-679","passageId":"p-36f235da62bfe09e1ad6619e","quote":"Zij is van toepassing met ingang van 25 mei 2018."},{"id":"e7","sourceId":"privacy-act-2018","passageId":"p-b3881941a63e92065c607bb6","quote":"Deze wet treedt in werking de dag waarop ze in het Belgisch Staatsblad wordt bekendgemaakt."},{"id":"e8","sourceId":"privacy-act-2018","passageId":"p-21289a5bc73c89b6f3c174b0","quote":"Publicatie: 5 september 2018"}],"actor":{"text":"Controller processing personal data for direct marketing, including profiling related to direct marketing; the data subject holds the right to object at any time.","evidenceIds":["e1"]},"action":{"text":"Once the data subject objects to processing for direct marketing, no longer processes the personal data for those purposes; the text provides no compelling-grounds or legal-claims override.","evidenceIds":["e1","e2"]},"conditions":[{"text":"In the context of information society services the data subject may exercise the right to object by automated means using technical specifications (art. 21(5)).","evidenceIds":["e3"]}],"exceptions":[{"text":"Belgian law, applying art. 23 GDPR, disapplies arts. 12 to 22 GDPR to processing of personal data that come directly or indirectly from the intelligence and security authorities of Title 3 of the Act of 30 July 2018 (art. 11, § 1) or from the judicial authorities, the police services and the other bodies listed in art. 14, § 1, when held by the authorities and bodies those articles name.","evidenceIds":["e4","e5"]}],"timing":[{"text":"The GDPR applies from 25 May 2018; the Belgian Act of 30 July 2018 entered into force on the day of its publication in the Belgian Official Gazette, 5 September 2018 (art. 281). No transitional rule for this right was found in the passages read.","evidenceIds":["e6","e7","e8"]}],"limitations":["Research package rq-bd56fd49b2cc7f0748eaea3fe0f5d4fc (art. 21); Belgian passages p-c77561df9e8dbb9df174fc9b, p-e22d19f6c38dbd4bf08f60fe, p-b3881941a63e92065c607bb6 and the Justel header p-21289a5bc73c89b6f3c174b0.","Source: Regulation (EU) 2016/679 (gdpr-2016-679), Dutch text as published in OJ L 119 of 4 May 2016, applicable from 25 May 2018. The passages have no version ID and the registry records no effective dates; corrigenda and any later amendment were not checked.","Belgian Act of 30 July 2018 on the protection of natural persons with regard to the processing of personal data (privacy-act-2018, archived Justel consolidated text, text updated to 2 April 2026): arts. 11, 14 and 24 were read for the restrictions of art. 21; Titles 2 to 4 and later amendments were not analysed, and arts. 15 and 16 (the Passenger Information Unit; data in judicial decisions, files and criminal proceedings) also restrict arts. 12 to 22 GDPR but are not quoted here. Any Belgian employment-specific rules, such as collective agreements on camera surveillance or monitoring, were not read.","Scope: art. 21 sits in Chapter III (rights of the data subject), Section 4 of the GDPR; the GDPR's material and territorial scope (arts. 2 and 3) and the restrictions member states may set under art. 23 frame it. Art. 21(6) (objection to processing for research or statistics under art. 89(1), unless needed for a task in the public interest) is a separate rule not covered by any successor. The procedure and one-month deadline of art. 12 GDPR are not restated.","Art. 24, § 2 of the Belgian Act (journalistic and academic, artistic or literary purposes) names art. 21.1 only, not art. 21(2) or (3). Rules on unsolicited electronic communications (Directive 2002/58/EC and its Belgian transposition) were not read.","For Flie: Flie does not process worker data for direct marketing; relevant only if a company used Flie data for marketing to customers.","LR5 improvement 2026-12-16: split from the compound record lk-e20323f8-2496-4353-b62f-5a0ef3e6d2b2, which a blind Opus initial review (run-lr5-opus-w8-dc41-b, package lp-dc417d32e8ba20dda8fbe83b) found joined three rules with distinct triggers and consequences (art. 21(1), art. 21(2)-(3) and art. 21(4)) and listed the art. 21(4) duty as a condition of the right; the other review (run-lr5-opus-w8-dc41-a) proposed the same separation. This record states only the objection to direct marketing (art. 21(2) and (3)). Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of further conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-e20323f8-2496-4353-b62f-5a0ef3e6d2b2","evidenceIds":["e2"],"note":"Atomic successor: art. 21(2)-(3) objection to direct marketing."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-09-05","evidenceIds":["e7","e8"],"note":"Article 281 of the Privacy Act of 30 July 2018 puts the Act into force on the day of its publication, 5 September 2018. The GDPR rule itself applies from 25 May 2018 (GDPR article 99); the later date is that of the Belgian provision also relied on. In article 11 one point of the list of recipients was reworded from 1 October 2024; the record does not state that point."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2cbe26f7-727e-47f9-b768-5a231cb62274

- inputSha256: `db8a0dc215e02840b16cc388c5abe752c438e611dd99f4d5cc66d90a4dc25ae3`
- dependencyDigests: `{}`
- passages: gdpr-2016-679/p-831e9a3e36574444e45b880f (context), gdpr-2016-679/p-f19d3ae34a2d7168472543f5 (cited), gdpr-2016-679/p-9bd474f9119dc66b1b8cff90 (context), privacy-act-2018/p-8650e1c11ffef2a0988c8030 (context), privacy-act-2018/p-c77561df9e8dbb9df174fc9b (cited), privacy-act-2018/p-7910edae6b4c63e575722975 (context), privacy-act-2018/p-9df73efe0a0f16670d7d8d35 (context), privacy-act-2018/p-e22d19f6c38dbd4bf08f60fe (cited), privacy-act-2018/p-aa9809f19c455a49327a4480 (context), gdpr-2016-679/p-8731bbc619450c4968f23b57 (context), gdpr-2016-679/p-36f235da62bfe09e1ad6619e (cited), gdpr-2016-679/p-88594c3fbec7935b4036125b (context), privacy-act-2018/p-4e45a3f582a2fc1f704de13e (context), privacy-act-2018/p-b3881941a63e92065c607bb6 (cited), privacy-act-2018/p-b904f9a5f8332dbb9aac4477 (context), privacy-act-2018/p-f73dce51b5e949546d38e9d3 (context), privacy-act-2018/p-21289a5bc73c89b6f3c174b0 (cited), privacy-act-2018/p-63bb77713923fcf94ea31bbd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2cbe26f7-727e-47f9-b768-5a231cb62274","kind":"obligation","title":"The controller must explicitly bring the right to object under art. 21(1) and (2) to the data subject's attention at the latest at the time of the first communication, presented clearly and separately from any other information (GDPR art. 21(4))","jurisdiction":"EU","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"gdpr-2016-679","passageId":"p-f19d3ae34a2d7168472543f5","quote":"Het in de leden 1 en 2 bedoelde recht wordt uiterlijk op het moment van het eerste contact met de betrokkene uitdrukkelijk onder de aandacht van de betrokkene gebracht en duidelijk en gescheiden van enige andere informatie weergegeven."},{"id":"e2","sourceId":"gdpr-2016-679","passageId":"p-f19d3ae34a2d7168472543f5","quote":"op basis van artikel 6, lid 1, onder e) of f)"},{"id":"e3","sourceId":"privacy-act-2018","passageId":"p-c77561df9e8dbb9df174fc9b","quote":"zijn de artikelen 12 tot 22 en 34 van de Verordening alsook het principe van transparantie van de verwerking bedoeld in artikel 5 van de Verordening, niet van toepassing op verwerkingen van persoonsgegevens rechtstreeks of onrechtstreeks afkomstig van de overheden bedoeld in titel 3"},{"id":"e4","sourceId":"privacy-act-2018","passageId":"p-e22d19f6c38dbd4bf08f60fe","quote":"In toepassing van artikel 23 van de Verordening zijn de in de artikelen 12 tot 22 en 34 van de Verordening bedoelde rechten en het principe van transparantie van de verwerking bedoeld in artikel 5 van de Verordening niet van toepassing op de verwerkingen van gegevens die rechtstreeks of onrechtstreeks afkomstig zijn van de gerechtelijke overheden, de politiediensten"},{"id":"e5","sourceId":"gdpr-2016-679","passageId":"p-36f235da62bfe09e1ad6619e","quote":"Zij is van toepassing met ingang van 25 mei 2018."},{"id":"e6","sourceId":"privacy-act-2018","passageId":"p-b3881941a63e92065c607bb6","quote":"Deze wet treedt in werking de dag waarop ze in het Belgisch Staatsblad wordt bekendgemaakt."},{"id":"e7","sourceId":"privacy-act-2018","passageId":"p-21289a5bc73c89b6f3c174b0","quote":"Publicatie: 5 september 2018"}],"actor":{"text":"Controller whose processing gives rise to the right to object under art. 21(1) (processing based on art. 6(1)(e) or (f)) or art. 21(2) (direct marketing); the paragraph is worded passively.","evidenceIds":["e1","e2"]},"action":{"text":"Explicitly brings the right to object to the data subject's attention, presented clearly and separately from any other information.","evidenceIds":["e1"]},"exceptions":[{"text":"Belgian law, applying art. 23 GDPR, disapplies arts. 12 to 22 GDPR to processing of personal data that come directly or indirectly from the intelligence and security authorities of Title 3 of the Act of 30 July 2018 (art. 11, § 1) or from the judicial authorities, the police services and the other bodies listed in art. 14, § 1, when held by the authorities and bodies those articles name.","evidenceIds":["e3","e4"]}],"timing":[{"text":"At the latest at the time of the first communication with the data subject.","evidenceIds":["e1"]},{"text":"The GDPR applies from 25 May 2018; the Belgian Act of 30 July 2018 entered into force on the day of its publication in the Belgian Official Gazette, 5 September 2018 (art. 281). No transitional rule for this right was found in the passages read.","evidenceIds":["e5","e6","e7"]}],"limitations":["Research package rq-bd56fd49b2cc7f0748eaea3fe0f5d4fc (art. 21); Belgian passages p-c77561df9e8dbb9df174fc9b, p-e22d19f6c38dbd4bf08f60fe, p-b3881941a63e92065c607bb6 and the Justel header p-21289a5bc73c89b6f3c174b0.","Source: Regulation (EU) 2016/679 (gdpr-2016-679), Dutch text as published in OJ L 119 of 4 May 2016, applicable from 25 May 2018. The passages have no version ID and the registry records no effective dates; corrigenda and any later amendment were not checked.","Belgian Act of 30 July 2018 on the protection of natural persons with regard to the processing of personal data (privacy-act-2018, archived Justel consolidated text, text updated to 2 April 2026): arts. 11, 14 and 24 were read for the restrictions of art. 21; Titles 2 to 4 and later amendments were not analysed, and arts. 15 and 16 (the Passenger Information Unit; data in judicial decisions, files and criminal proceedings) also restrict arts. 12 to 22 GDPR but are not quoted here. Any Belgian employment-specific rules, such as collective agreements on camera surveillance or monitoring, were not read.","Scope: art. 21 sits in Chapter III (rights of the data subject), Section 4 of the GDPR; the GDPR's material and territorial scope (arts. 2 and 3) and the restrictions member states may set under art. 23 frame it. Art. 21(6) (objection to processing for research or statistics under art. 89(1), unless needed for a task in the public interest) is a separate rule not covered by any successor. The procedure and one-month deadline of art. 12 GDPR are not restated.","Arts. 13(2)(b) and 14(2)(c) GDPR also require information on the right to object; they were not read for this record. Whether art. 24, § 2 of the Belgian Act (which disapplies arts. 13 to 16 and 21.1 for journalistic and similar purposes) also removes the art. 21(4) duty for the art. 21(1) right in that context is not stated in the text read and stays unknown.","For Flie: a company relying on legitimate interests for an optional feature should tell workers of their right to object, separately from other information, no later than its first communication with them about that processing.","LR5 improvement 2026-12-16: split from the compound record lk-e20323f8-2496-4353-b62f-5a0ef3e6d2b2, which a blind Opus initial review (run-lr5-opus-w8-dc41-b, package lp-dc417d32e8ba20dda8fbe83b) found joined three rules with distinct triggers and consequences (art. 21(1), art. 21(2)-(3) and art. 21(4)) and listed the art. 21(4) duty as a condition of the right; the other review (run-lr5-opus-w8-dc41-a) proposed the same separation. This record states only the duty to bring the right to object to the data subject's attention (art. 21(4)), which is an independent obligation and not a condition of the right. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of further conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-e20323f8-2496-4353-b62f-5a0ef3e6d2b2","evidenceIds":["e1"],"note":"Atomic successor: art. 21(4) duty to bring the right to object to the data subject's attention."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-09-05","evidenceIds":["e6","e7"],"note":"Article 281 of the Privacy Act of 30 July 2018 puts the Act into force on the day of its publication, 5 September 2018. In article 11 one point of the list of recipients was reworded from 1 October 2024; the record does not state that point."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3d784c1c-d67e-4900-8498-07d1a0c8b8f4

- inputSha256: `1000162e87616f10d4769b51f7fd3026865935fb9b68b306ddd87426914cb269`
- dependencyDigests: `{}`
- passages: gdpr-2016-679/p-19b6a4e03c497e3a68b91599 (context), gdpr-2016-679/p-b152b696e2d6fae2ea671dd5 (cited), gdpr-2016-679/p-4e36b8bc3e1c39037e415844 (cited), gdpr-2016-679/p-a714daf242e10b5f34ad99a4 (context), gdpr-2016-679/p-8731bbc619450c4968f23b57 (context), gdpr-2016-679/p-36f235da62bfe09e1ad6619e (cited), gdpr-2016-679/p-88594c3fbec7935b4036125b (context), privacy-act-2018/p-36c9b49285eaeba01e4714fa (context), privacy-act-2018/p-1f50bbe367431b63d431b4c4 (cited), privacy-act-2018/p-1670c8e7852fbcae2da9ca75 (context), privacy-act-2018/p-d4af07903d78556b62aa3e7f (context), privacy-act-2018/p-39306ae0ba3ea3be3017ab07 (cited), privacy-act-2018/p-63d30d204adad61af351dabe (cited), privacy-act-2018/p-9fba60aef5eab57a6e61046e (context), privacy-act-2018/p-4e45a3f582a2fc1f704de13e (context), privacy-act-2018/p-b3881941a63e92065c607bb6 (cited), privacy-act-2018/p-b904f9a5f8332dbb9aac4477 (context), privacy-act-2018/p-f73dce51b5e949546d38e9d3 (context), privacy-act-2018/p-21289a5bc73c89b6f3c174b0 (cited), privacy-act-2018/p-63bb77713923fcf94ea31bbd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3d784c1c-d67e-4900-8498-07d1a0c8b8f4","kind":"obligation","title":"Before processing likely to result in a high risk, in particular systematic automated evaluation with significant effects, large-scale special-category data or large-scale monitoring of public areas, the controller must carry out a data protection impact assessment with at least a description, a necessity and proportionality assessment, a risk assessment and mitigating measures, seek the DPO's advice, where appropriate the views of data subjects, and review it when risks change (GDPR art. 35)","jurisdiction":"EU","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"gdpr-2016-679","passageId":"p-b152b696e2d6fae2ea671dd5","quote":"waarschijnlijk een hoog risico inhoudt voor de rechten en vrijheden van natuurlijke personen voert de verwerkingsverantwoordelijke vóór de verwerking een beoordeling uit van het effect van de beoogde verwerkingsactiviteiten op de bescherming van persoonsgegevens."},{"id":"e2","sourceId":"gdpr-2016-679","passageId":"p-b152b696e2d6fae2ea671dd5","quote":"een systematische en uitgebreide beoordeling van persoonlijke aspecten van natuurlijke personen, die is gebaseerd op geautomatiseerde verwerking, waaronder profilering, en waarop besluiten worden gebaseerd waaraan voor de natuurlijke persoon rechtsgevolgen zijn verbonden of die de natuurlijke persoon op vergelijkbare wijze wezenlijk treffen;"},{"id":"e3","sourceId":"gdpr-2016-679","passageId":"p-b152b696e2d6fae2ea671dd5","quote":"grootschalige verwerking van bijzondere categorieën van persoonsgegevens als bedoeld in artikel 9, lid 1, of van gegevens met betrekking tot strafrechtelijke veroordelingen en strafbare feiten als bedoeld in artikel 10; of"},{"id":"e4","sourceId":"gdpr-2016-679","passageId":"p-b152b696e2d6fae2ea671dd5","quote":"stelselmatige en grootschalige monitoring van openbaar toegankelijke ruimten."},{"id":"e5","sourceId":"gdpr-2016-679","passageId":"p-b152b696e2d6fae2ea671dd5","quote":"De toezichthoudende autoriteit stelt een lijst op van het soort verwerkingen waarvoor een gegevensbeschermingseffectbeoordeling overeenkomstig lid 1 verplicht is, en maakt deze openbaar."},{"id":"e6","sourceId":"gdpr-2016-679","passageId":"p-b152b696e2d6fae2ea671dd5","quote":"een systematische beschrijving van de beoogde verwerkingen en de verwerkingsdoeleinden"},{"id":"e7","sourceId":"gdpr-2016-679","passageId":"p-b152b696e2d6fae2ea671dd5","quote":"een beoordeling van de noodzaak en de evenredigheid van de verwerkingen met betrekking tot de doeleinden;"},{"id":"e8","sourceId":"gdpr-2016-679","passageId":"p-4e36b8bc3e1c39037e415844","quote":"een beoordeling van de in lid 1 bedoelde risico's voor de rechten en vrijheden van betrokkenen; en"},{"id":"e9","sourceId":"gdpr-2016-679","passageId":"p-4e36b8bc3e1c39037e415844","quote":"de beoogde maatregelen om de risico's aan te pakken, waaronder waarborgen, veiligheidsmaatregelen en mechanismen om de bescherming van persoonsgegevens te garanderen"},{"id":"e10","sourceId":"gdpr-2016-679","passageId":"p-b152b696e2d6fae2ea671dd5","quote":"Wanneer een functionaris voor gegevensbescherming is aangewezen, wint de verwerkingsverantwoordelijke bij het uitvoeren van een gegevensbeschermingseffectbeoordeling diens advies in."},{"id":"e11","sourceId":"gdpr-2016-679","passageId":"p-4e36b8bc3e1c39037e415844","quote":"De verwerkingsverantwoordelijke vraagt in voorkomend geval de betrokkenen of hun vertegenwoordigers naar hun mening over de voorgenomen verwerking"},{"id":"e12","sourceId":"gdpr-2016-679","passageId":"p-4e36b8bc3e1c39037e415844","quote":"Indien nodig verricht de verwerkingsverantwoordelijke een toetsing om te beoordelen of de verwerking overeenkomstig de gegevensbeschermingseffectbeoordeling wordt uitgevoerd, zulks ten minste wanneer sprake is van een verandering van het risico dat de verwerkingen inhouden."},{"id":"e13","sourceId":"gdpr-2016-679","passageId":"p-4e36b8bc3e1c39037e415844","quote":"Wanneer verwerking uit hoofde van artikel 6, lid 1, onder c) of e), haar rechtsgrond heeft in het Unierecht of in het recht van de lidstaat dat op de verwerkingsverantwoordelijke van toepassing is, de specifieke verwerking of geheel van verwerkingen in kwestie daarbij wordt geregeld, en er reeds als onderdeel van een algemene effectbeoordeling in het kader van de vaststelling van deze rechtsgrond een gegevensbeschermingseffectbeoordeling is uitgevoerd, zijn de leden 1 tot en met 7 niet van toepassing, tenzij de lidstaten het noodzakelijk achten om voorafgaand aan de verwerkingen een dergelijke beoordeling uit te voeren."},{"id":"e14","sourceId":"gdpr-2016-679","passageId":"p-b152b696e2d6fae2ea671dd5","quote":"Eén beoordeling kan een reeks vergelijkbare verwerkingen bestrijken die vergelijkbare hoge risico's inhouden."},{"id":"e15","sourceId":"gdpr-2016-679","passageId":"p-36f235da62bfe09e1ad6619e","quote":"Zij is van toepassing met ingang van 25 mei 2018."},{"id":"e16","sourceId":"gdpr-2016-679","passageId":"p-b152b696e2d6fae2ea671dd5","quote":"De toezichthoudende autoriteit kan ook een lijst opstellen en openbaar maken van het soort verwerking waarvoor geen gegevensbeschermingseffectbeoordeling is vereist."},{"id":"e17","sourceId":"gdpr-2016-679","passageId":"p-4e36b8bc3e1c39037e415844","quote":"wordt de naleving van de in artikel 40 bedoelde goedgekeurde gedragscodes naar behoren in aanmerking genomen"},{"id":"e18","sourceId":"privacy-act-2018","passageId":"p-1f50bbe367431b63d431b4c4","quote":"In uitvoering van artikel 35.10 van de Verordening wordt een specifieke gegevensbeschermingseffectbeoordeling verricht"},{"id":"e19","sourceId":"privacy-act-2018","passageId":"p-1f50bbe367431b63d431b4c4","quote":"ook al werd reeds een algemene gegevensbeschermingseffectbeoordeling uitgevoerd in het kader van de vaststelling van de wettelijke grondslag"},{"id":"e20","sourceId":"privacy-act-2018","passageId":"p-39306ae0ba3ea3be3017ab07","quote":"Afdeling 2. - Publieke sector"},{"id":"e21","sourceId":"privacy-act-2018","passageId":"p-63d30d204adad61af351dabe","quote":"Deze afdeling is van toepassing op de politiediensten"},{"id":"e22","sourceId":"privacy-act-2018","passageId":"p-b3881941a63e92065c607bb6","quote":"Deze wet treedt in werking de dag waarop ze in het Belgisch Staatsblad wordt bekendgemaakt."},{"id":"e23","sourceId":"privacy-act-2018","passageId":"p-21289a5bc73c89b6f3c174b0","quote":"Publicatie: 5 september 2018"}],"actor":{"text":"Controller planning a type of processing, in particular using new technologies, likely to result in a high risk, for example an employer introducing location-based check-in or automated evaluation of workers.","evidenceIds":["e1"]},"action":{"text":"Carries out, before the processing, a data protection impact assessment containing at least a systematic description of the processing and purposes, an assessment of necessity and proportionality, an assessment of the risks to data subjects and the measures envisaged to address them; seeks the DPO's advice where one is designated and, where appropriate, the views of data subjects or their representatives; and, where necessary, reviews whether the processing is performed in accordance with the assessment, at least when the risk represented by the processing changes.","evidenceIds":["e1","e6","e7","e8","e9","e10","e11","e12"]},"conditions":[{"text":"A DPIA is required in particular for systematic and extensive automated evaluation (including profiling) with legal or similarly significant effects, large-scale processing of special-category or criminal data, and systematic large-scale monitoring of publicly accessible areas; the supervisory authority publishes a list of further processing types requiring one.","evidenceIds":["e2","e3","e4","e5"]},{"text":"One assessment may address a set of similar processing operations with similar high risks.","evidenceIds":["e14"]},{"text":"The supervisory authority may also establish and publish a list of the kinds of processing for which no impact assessment is required (art. 35(5)); compliance with approved codes of conduct under art. 40 is duly taken into account in assessing the impact (art. 35(8)).","evidenceIds":["e16","e17"]}],"exceptions":[{"text":"Paragraphs 1 to 7 do not apply where the processing has a legal basis under art. 6(1)(c) or (e) in Union or member-state law that regulates the specific processing and a DPIA was already carried out as part of a general impact assessment when adopting that basis, unless member states deem a prior assessment necessary (art. 35(10)).","evidenceIds":["e13"]},{"text":"Belgium used that option: art. 23 of the Act of 30 July 2018 provides, in execution of art. 35(10), that a specific impact assessment is carried out before the processing activity even if a general one was already carried out when the legal basis was adopted. Art. 23 sits in Title 1, Chapter IV, Section 2 'Publieke sector' (arts. 19 to 23; art. 19 declares the section applicable to the police services considered as an authority); whether it reaches a private controller such as a construction company was not verified. A Belgian controller should therefore not rely on the art. 35(10) exemption without checking art. 23.","evidenceIds":["e18","e19","e20","e21"]}],"timing":[{"text":"Before the processing starts; the regulation applies from 25 May 2018.","evidenceIds":["e1","e15"]}],"limitations":["Research packages rq-09e73926aa09ac91a5950dc3ead80889 (art. 35(7)(c)-(11); art. 35(1)-(7)(b) from passage p-b152b696e2d6fae2ea671dd5 read as context) and rq-65dd6c57e7b73ce36ef9f93f004246c1 (recitals 89 to 91 read, not quoted).","Source: Regulation (EU) 2016/679 (gdpr-2016-679), Dutch text as published in OJ L 119 of 4 May 2016, applicable from 25 May 2018. The passages have no version ID and the registry records no effective dates; corrigenda and any later amendment were not checked. Recitals are cited as interpretive aids only; they are not binding.","The Belgian law of 30 July 2018 on the protection of natural persons with regard to the processing of personal data (archived as privacy-act-2018, Justel consolidated text updated to 2 April 2026; in force 5 September 2018 per the Justel annotation) was read for art. 23 and the structure of Title 1, Chapter IV only; its other provisions and any Belgian employment-specific rules, such as collective agreements on camera surveillance or monitoring, were not read for this proposition.","The Belgian supervisory authority's list of processing requiring a DPIA is covered by the dpa-dpia-list-2019 propositions; whether a given Flie installation needs a DPIA depends on the features the company enables and was not assessed.","LR5 improvement 2026-12-16 (Opus): after two blind Opus initial reviews (run-lr5-opus-w7-c961-a and -b), the art. 35(10) exception now states that Belgium used the member-state option in art. 23 of the archived Act of 30 July 2018 (specific DPIA before the processing even after a general one); verified against the archived text that art. 23 sits in Section 2 'Publieke sector' (not Section 1 'Algemene bepaling', as one review said), so its reach to private controllers is left unverified. Art. 35(5) and (8) were added as conditions and the art. 35(11) review is now stated as 'where necessary, at least when the risk changes'.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-09-05","evidenceIds":["e22","e23"],"note":"Article 281 of the Privacy Act of 30 July 2018 puts the Act into force on the day of its publication, 5 September 2018. The GDPR rule itself applies from 25 May 2018 (GDPR article 99); the later date is that of the Belgian provision also relied on."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-454299dd-0a9e-45bf-956c-dcc770db654c

- inputSha256: `a04d6f84f6360e547e9baac1831db0cc2716f03df7ab426ba36cc86615f34116`
- dependencyDigests: `{}`
- passages: gdpr-2016-679/p-1e69cc2be1cae2969d876645 (context), gdpr-2016-679/p-11b195d896464807a0ace355 (cited), gdpr-2016-679/p-19b6a4e03c497e3a68b91599 (context), gdpr-2016-679/p-888e75fd87c0e18a7ca3b330 (context), gdpr-2016-679/p-58edb8cc9e1eb49eb93b1fc9 (cited), gdpr-2016-679/p-9ba7370fc5b43a7d6df58b54 (cited), gdpr-2016-679/p-65ca0541b970c8dbca0145be (context), gdpr-2016-679/p-8731bbc619450c4968f23b57 (context), gdpr-2016-679/p-36f235da62bfe09e1ad6619e (cited), gdpr-2016-679/p-88594c3fbec7935b4036125b (context), privacy-act-2018/p-1f50bbe367431b63d431b4c4 (context), privacy-act-2018/p-1670c8e7852fbcae2da9ca75 (cited), privacy-act-2018/p-9a65c55d63aa0900e8bf5080 (context), data-protection-authority-act-2017/p-61b5ee1b373dc6387259d00e (context), data-protection-authority-act-2017/p-0db29de8cbd0055708a5c500 (cited), data-protection-authority-act-2017/p-1e7b5797265c1e6266605b74 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-454299dd-0a9e-45bf-956c-dcc770db654c","kind":"deadline","title":"A controller must notify a personal data breach to the competent supervisory authority without undue delay and, where feasible, within 72 hours of becoming aware of it, unless the breach is unlikely to result in a risk to natural persons, with at least the prescribed content, reasons for any delay and information in phases where needed (GDPR art. 33(1), (3) and (4))","jurisdiction":"EU","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"gdpr-2016-679","passageId":"p-11b195d896464807a0ace355","quote":"meldt de verwerkingsverantwoordelijke deze zonder onredelijke vertraging en, indien mogelijk, uiterlijk 72 uur nadat hij er kennis van heeft genomen, aan de overeenkomstig artikel 55 bevoegde toezichthoudende autoriteit"},{"id":"e2","sourceId":"gdpr-2016-679","passageId":"p-11b195d896464807a0ace355","quote":"tenzij het niet waarschijnlijk is dat de inbreuk in verband met persoonsgegevens een risico inhoudt voor de rechten en vrijheden van natuurlijke personen."},{"id":"e3","sourceId":"gdpr-2016-679","passageId":"p-11b195d896464807a0ace355","quote":"Indien de melding aan de toezichthoudende autoriteit niet binnen 72 uur plaatsvindt, gaat zij vergezeld van een motivering voor de vertraging."},{"id":"e4","sourceId":"gdpr-2016-679","passageId":"p-11b195d896464807a0ace355","quote":"de aard van de inbreuk in verband met persoonsgegevens, waar mogelijk onder vermelding van de categorieën van betrokkenen en persoonsgegevensregisters in kwestie en, bij benadering, het aantal betrokkenen en persoonsgegevensregisters in kwestie;"},{"id":"e5","sourceId":"gdpr-2016-679","passageId":"p-11b195d896464807a0ace355","quote":"de naam en de contactgegevens van de functionaris voor gegevensbescherming of een ander contactpunt waar meer informatie kan worden verkregen;"},{"id":"e6","sourceId":"gdpr-2016-679","passageId":"p-11b195d896464807a0ace355","quote":"de waarschijnlijke gevolgen van de inbreuk in verband met persoonsgegevens;"},{"id":"e7","sourceId":"gdpr-2016-679","passageId":"p-11b195d896464807a0ace355","quote":"de maatregelen die de verwerkingsverantwoordelijke heeft voorgesteld of genomen om de inbreuk in verband met persoonsgegevens aan te pakken, waaronder, in voorkomend geval, de maatregelen ter beperking van de eventuele nadelige gevolgen daarvan."},{"id":"e8","sourceId":"gdpr-2016-679","passageId":"p-11b195d896464807a0ace355","quote":"Indien en voor zover het niet mogelijk is om alle informatie gelijktijdig te verstrekken, kan de informatie zonder onredelijke vertraging in stappen worden verstrekt."},{"id":"e9","sourceId":"gdpr-2016-679","passageId":"p-58edb8cc9e1eb49eb93b1fc9","quote":"Deze verordening is van toepassing op de geheel of gedeeltelijk geautomatiseerde verwerking, alsmede op de verwerking van persoonsgegevens die in een bestand zijn opgenomen of die bestemd zijn om daarin te worden opgenomen."},{"id":"e10","sourceId":"gdpr-2016-679","passageId":"p-58edb8cc9e1eb49eb93b1fc9","quote":"Deze verordening is niet van toepassing op de verwerking van persoonsgegevens:"},{"id":"e11","sourceId":"gdpr-2016-679","passageId":"p-58edb8cc9e1eb49eb93b1fc9","quote":"door een natuurlijke persoon bij de uitoefening van een zuiver persoonlijke of huishoudelijke activiteit;"},{"id":"e12","sourceId":"gdpr-2016-679","passageId":"p-9ba7370fc5b43a7d6df58b54","quote":"Deze verordening is van toepassing op de verwerking van persoonsgegevens in het kader van de activiteiten van een vestiging van een verwerkingsverantwoordelijke of een verwerker in de Unie, ongeacht of de verwerking in de Unie al dan niet plaatsvindt."},{"id":"e13","sourceId":"gdpr-2016-679","passageId":"p-36f235da62bfe09e1ad6619e","quote":"Zij is van toepassing met ingang van 25 mei 2018."},{"id":"e14","sourceId":"privacy-act-2018","passageId":"p-1670c8e7852fbcae2da9ca75","quote":"Onder verwerking van persoonsgegevens voor journalistieke doeleinden wordt verstaan de voorbereiding, het verzamelen, opstellen, voortbrengen, verspreiden of archiveren ten behoeve van het informeren van het publiek, met behulp van elke media en waarbij de verwerkingsverantwoordelijke zich de naleving van journalistieke deontologische regels tot taak stelt."},{"id":"e15","sourceId":"privacy-act-2018","passageId":"p-1670c8e7852fbcae2da9ca75","quote":"De artikelen 30.4, 31, 33 en 36 van de Verordening zijn niet van toepassing op de verwerkingen voor journalistieke doeleinden en ten behoeve van academische, artistieke of literaire uitdrukkingsvormen wanneer door de toepassing ervan een voorgenomen publicatie in het gedrang wordt gebracht of het een controlemaatregel voorafgaandelijk aan de publicatie van een artikel zou uitmaken."},{"id":"e16","sourceId":"data-protection-authority-act-2017","passageId":"p-0db29de8cbd0055708a5c500","quote":"De Gegevensbeschermingsautoriteit is verantwoordelijk voor het toezicht op de toepassing van de Verordening 2016/679"},{"id":"e17","sourceId":"data-protection-authority-act-2017","passageId":"p-0db29de8cbd0055708a5c500","quote":"oefent de Gegevensbeschermingsautoriteit deze opdracht uit op het grondgebied van het hele Koninkrijk, ongeacht welk nationaal recht op de betrokken verwerking van toepassing is."},{"id":"e18","sourceId":"data-protection-authority-act-2017","passageId":"p-0db29de8cbd0055708a5c500","quote":"Het toezicht dat door deze wet wordt georganiseerd heeft geen betrekking op de verwerkingen door de hoven en rechtbanken alsook door het openbaar ministerie bij de uitoefening van hun gerechtelijke taken."},{"id":"e19","sourceId":"data-protection-authority-act-2017","passageId":"p-0db29de8cbd0055708a5c500","quote":"uitgeoefend door het Controleorgaan op de politionele informatie bedoeld in artikel 44/6"},{"id":"e20","sourceId":"data-protection-authority-act-2017","passageId":"p-0db29de8cbd0055708a5c500","quote":"(2)<W 2023-12-25/29, art. 2, 006; Inwerkingtreding : 01-06-2024>"}],"actor":{"text":"Controller that becomes aware of a personal data breach, for example a company running Flie whose lost unlocked supervisor phone held offline worker data or whose export leaked.","evidenceIds":["e1"]},"action":{"text":"Notifies the breach to the supervisory authority competent under art. 55 without undue delay and, where feasible, not later than 72 hours after becoming aware of it.","evidenceIds":["e1"]},"conditions":[{"text":"The notification describes at least: the nature of the breach, where possible with the categories and approximate number of data subjects and of personal data records concerned; the name and contact details of the data protection officer or another contact point; the likely consequences; and the measures taken or proposed to address the breach, including, where appropriate, measures to mitigate its possible adverse effects (art. 33(3)).","evidenceIds":["e4","e5","e6","e7"]},{"text":"Where the notification is not made within 72 hours it is accompanied by reasons for the delay (art. 33(1), second sentence).","evidenceIds":["e3"]},{"text":"Where and in so far as it is not possible to provide all information at the same time, it may be provided in phases without undue further delay (art. 33(4)).","evidenceIds":["e8"]},{"text":"Scope: the regulation covers wholly or partly automated processing and processing in a filing system (art. 2(1)) in the context of the activities of an establishment of a controller or processor in the Union (art. 3(1)).","evidenceIds":["e9","e12"]},{"text":"In Belgium the Data Protection Authority supervises the application of the Regulation and exercises that task throughout the Kingdom (act of 3 December 2017, art. 4, § 1, as replaced in part by the law of 25 December 2023, in force 1 June 2024); art. 4, § 2, of that act excludes processing by the courts and the public prosecutor in their judicial tasks and assigns supervision of the police services to the Supervisory Body for Police Information.","evidenceIds":["e16","e17","e18","e19"]}],"exceptions":[{"text":"No notification is required where the breach is unlikely to result in a risk to the rights and freedoms of natural persons (art. 33(1)).","evidenceIds":["e2"]},{"text":"Belgian law of 30 July 2018, art. 24, § 3: art. 33 of the Regulation does not apply to processing for journalistic purposes or for academic, artistic or literary expression where its application would jeopardise an intended publication or would amount to a control measure prior to the publication of an article; art. 24, § 1, defines processing for journalistic purposes (preparing, collecting, drafting, producing, disseminating or archiving to inform the public, through any medium, where the controller commits itself to journalistic ethical rules). Not expected in a construction company's ordinary workforce processing; whether it applies is the company's assessment.","evidenceIds":["e14","e15"]},{"text":"Outside the regulation's scope under art. 2(2), among others: processing by a natural person in a purely personal or household activity (art. 2(2)(c)); the other art. 2(2) exclusions concern activities outside Union law, common foreign and security policy and criminal-law authorities.","evidenceIds":["e10","e11"]}],"timing":[{"text":"Without undue delay and, where feasible, not later than 72 hours after the controller has become aware of the breach.","evidenceIds":["e1"]},{"text":"The regulation applies from 25 May 2018 (art. 99(2)).","evidenceIds":["e13"]}],"quantities":[{"text":"72 hours.","evidenceIds":["e1"]}],"limitations":["Research packages rq-09e73926aa09ac91a5950dc3ead80889 (art. 33) and rq-65dd6c57e7b73ce36ef9f93f004246c1 (recitals 85 to 87 read, not quoted).","Source: Regulation (EU) 2016/679 (gdpr-2016-679), Dutch text as published in OJ L 119 of 4 May 2016, applicable from 25 May 2018 (art. 99(2)); the regulation has no other transitional article for processing already under way. The passages have no version ID and the registry records no effective dates; corrigenda and any later amendment were not checked and stay unknown. Recitals are cited as interpretive aids only; they are not binding.","Belgian law of 30 July 2018 (privacy-act-2018): archived Justel consolidation, searched for references to art. 33 of the Regulation; the only one found is art. 24, § 3 (journalistic purposes and academic, artistic or literary expression), stated as an exception. Its force on the date of use was not verified against the Belgian Official Gazette.","Which authority is competent under arts. 55 and 56 for cross-border processing (lead supervisory authority) was not researched; the Data Protection Authority's notification form and channel are not stated and stay unknown. The act of 3 December 2017 (data-protection-authority-act-2017) is an archived Justel consolidation; its force on the date of use was not verified against the Belgian Official Gazette.","Separate successor records of the same split state the processor's duty to inform the controller (art. 33(2)), the documentation of all breaches (art. 33(5)) and the communication to data subjects (art. 34). Flie's alerts and audit log can help detect and document a breach; the decision to notify remains the company's.","LR5 improvement 2026-12-16: split from the compound record lk-7141ed83-1e1d-417f-b4fd-8a06bcb3710a, which two blind Opus initial reviews (run-lr5-opus-w7-6850-a and -b, package lp-685089817f9a23556a9476b0) found bundled separate rules; this record states only the controller's notification to the supervisory authority under art. 33(1), (3) and (4). Quotations re-checked against the archived text; scope (arts. 2 and 3) and application date (art. 99(2)) added. The original keeps its text and history.","LR5 improvement 2026-12-16 (after blind final reviews run-lr5-opus-w7-6850-fin-a and -b, package lp-6d22fbffc80b524f225920fb): the earlier statement that the law of 30 July 2018 does not refer to art. 33 was wrong; its art. 24, § 3, disapplies art. 33 for journalistic purposes and academic, artistic or literary expression under the conditions stated, now added as an exception with the art. 24, § 1, definition. The competent Belgian supervisory authority is now named from the archived act of 3 December 2017.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-7141ed83-1e1d-417f-b4fd-8a06bcb3710a","evidenceIds":["e1"],"note":"Atomic successor: art. 33(1), (3) and (4) (controller's notification to the supervisory authority)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-01","evidenceIds":["e20"],"note":"The current wording of article 4 of the Data Protection Authority Act of 3 December 2017 applies from 1 June 2024 (Act of 25 December 2023, article 2). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5504185f-fd0c-41b3-9f8f-3bc447dbbcdd

- inputSha256: `e7cbe4e9b047de94be9691a3a68e9e9f744ca526f1eb8299daa70ebf054737d7`
- dependencyDigests: `{}`
- passages: gdpr-2016-679/p-1e69cc2be1cae2969d876645 (context), gdpr-2016-679/p-11b195d896464807a0ace355 (cited), gdpr-2016-679/p-19b6a4e03c497e3a68b91599 (context), gdpr-2016-679/p-888e75fd87c0e18a7ca3b330 (context), gdpr-2016-679/p-58edb8cc9e1eb49eb93b1fc9 (cited), gdpr-2016-679/p-9ba7370fc5b43a7d6df58b54 (cited), gdpr-2016-679/p-65ca0541b970c8dbca0145be (context), gdpr-2016-679/p-8731bbc619450c4968f23b57 (context), gdpr-2016-679/p-36f235da62bfe09e1ad6619e (cited), gdpr-2016-679/p-88594c3fbec7935b4036125b (context), privacy-act-2018/p-1f50bbe367431b63d431b4c4 (context), privacy-act-2018/p-1670c8e7852fbcae2da9ca75 (cited), privacy-act-2018/p-9a65c55d63aa0900e8bf5080 (context), privacy-act-2018/p-4e45a3f582a2fc1f704de13e (context), privacy-act-2018/p-b3881941a63e92065c607bb6 (cited), privacy-act-2018/p-b904f9a5f8332dbb9aac4477 (context), privacy-act-2018/p-f73dce51b5e949546d38e9d3 (context), privacy-act-2018/p-21289a5bc73c89b6f3c174b0 (cited), privacy-act-2018/p-63bb77713923fcf94ea31bbd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5504185f-fd0c-41b3-9f8f-3bc447dbbcdd","kind":"obligation","title":"A controller must document every personal data breach, whether or not it was notified, with the facts, its effects and the remedial action taken, so that the supervisory authority can verify compliance (GDPR art. 33(5))","jurisdiction":"EU","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"gdpr-2016-679","passageId":"p-11b195d896464807a0ace355","quote":"De verwerkingsverantwoordelijke documenteert alle inbreuken in verband met persoonsgegevens, met inbegrip van de feiten omtrent de inbreuk in verband met persoonsgegevens, de gevolgen daarvan en de genomen corrigerende maatregelen."},{"id":"e2","sourceId":"gdpr-2016-679","passageId":"p-11b195d896464807a0ace355","quote":"Die documentatie stelt de toezichthoudende autoriteit in staat de naleving van dit artikel te controleren."},{"id":"e3","sourceId":"gdpr-2016-679","passageId":"p-58edb8cc9e1eb49eb93b1fc9","quote":"Deze verordening is van toepassing op de geheel of gedeeltelijk geautomatiseerde verwerking, alsmede op de verwerking van persoonsgegevens die in een bestand zijn opgenomen of die bestemd zijn om daarin te worden opgenomen."},{"id":"e4","sourceId":"gdpr-2016-679","passageId":"p-58edb8cc9e1eb49eb93b1fc9","quote":"Deze verordening is niet van toepassing op de verwerking van persoonsgegevens:"},{"id":"e5","sourceId":"gdpr-2016-679","passageId":"p-58edb8cc9e1eb49eb93b1fc9","quote":"door een natuurlijke persoon bij de uitoefening van een zuiver persoonlijke of huishoudelijke activiteit;"},{"id":"e6","sourceId":"gdpr-2016-679","passageId":"p-9ba7370fc5b43a7d6df58b54","quote":"Deze verordening is van toepassing op de verwerking van persoonsgegevens in het kader van de activiteiten van een vestiging van een verwerkingsverantwoordelijke of een verwerker in de Unie, ongeacht of de verwerking in de Unie al dan niet plaatsvindt."},{"id":"e7","sourceId":"gdpr-2016-679","passageId":"p-36f235da62bfe09e1ad6619e","quote":"Zij is van toepassing met ingang van 25 mei 2018."},{"id":"e8","sourceId":"privacy-act-2018","passageId":"p-1670c8e7852fbcae2da9ca75","quote":"Onder verwerking van persoonsgegevens voor journalistieke doeleinden wordt verstaan de voorbereiding, het verzamelen, opstellen, voortbrengen, verspreiden of archiveren ten behoeve van het informeren van het publiek, met behulp van elke media en waarbij de verwerkingsverantwoordelijke zich de naleving van journalistieke deontologische regels tot taak stelt."},{"id":"e9","sourceId":"privacy-act-2018","passageId":"p-1670c8e7852fbcae2da9ca75","quote":"De artikelen 30.4, 31, 33 en 36 van de Verordening zijn niet van toepassing op de verwerkingen voor journalistieke doeleinden en ten behoeve van academische, artistieke of literaire uitdrukkingsvormen wanneer door de toepassing ervan een voorgenomen publicatie in het gedrang wordt gebracht of het een controlemaatregel voorafgaandelijk aan de publicatie van een artikel zou uitmaken."},{"id":"e10","sourceId":"privacy-act-2018","passageId":"p-b3881941a63e92065c607bb6","quote":"Deze wet treedt in werking de dag waarop ze in het Belgisch Staatsblad wordt bekendgemaakt."},{"id":"e11","sourceId":"privacy-act-2018","passageId":"p-21289a5bc73c89b6f3c174b0","quote":"Publicatie: 5 september 2018"}],"actor":{"text":"Controller of the personal data affected by a breach, such as a company running Flie.","evidenceIds":["e1"]},"action":{"text":"Documents all personal data breaches, comprising the facts relating to the breach, its effects and the remedial action taken.","evidenceIds":["e1"]},"conditions":[{"text":"The documentation must enable the supervisory authority to verify compliance with art. 33.","evidenceIds":["e2"]},{"text":"Scope: the regulation covers wholly or partly automated processing and processing in a filing system (art. 2(1)) in the context of the activities of an establishment of a controller or processor in the Union (art. 3(1)).","evidenceIds":["e3","e6"]}],"exceptions":[{"text":"Outside the regulation's scope under art. 2(2), among others: processing by a natural person in a purely personal or household activity (art. 2(2)(c)); the other art. 2(2) exclusions concern activities outside Union law, common foreign and security policy and criminal-law authorities.","evidenceIds":["e4","e5"]},{"text":"Belgian law of 30 July 2018, art. 24, § 3: art. 33 of the Regulation does not apply to processing for journalistic purposes or for academic, artistic or literary expression where its application would jeopardise an intended publication or would amount to a control measure prior to the publication of an article; art. 24, § 1, defines processing for journalistic purposes (preparing, collecting, drafting, producing, disseminating or archiving to inform the public, through any medium, where the controller commits itself to journalistic ethical rules). Not expected in a construction company's ordinary workforce processing; whether it applies is the company's assessment.","evidenceIds":["e8","e9"]}],"timing":[{"text":"The regulation applies from 25 May 2018 (art. 99(2)).","evidenceIds":["e7"]}],"limitations":["Research package rq-09e73926aa09ac91a5950dc3ead80889 (art. 33).","Source: Regulation (EU) 2016/679 (gdpr-2016-679), Dutch text as published in OJ L 119 of 4 May 2016, applicable from 25 May 2018 (art. 99(2)); the regulation has no other transitional article for processing already under way. The passages have no version ID and the registry records no effective dates; corrigenda and any later amendment were not checked and stay unknown. Recitals are cited as interpretive aids only; they are not binding.","Belgian law of 30 July 2018 (privacy-act-2018): archived Justel consolidation, searched for references to art. 33 of the Regulation; the only one found is art. 24, § 3 (journalistic purposes and academic, artistic or literary expression), stated as an exception. Its force on the date of use was not verified against the Belgian Official Gazette.","The competent supervisory authority concerns the controller's notification (separate record lk-454299dd-0a9e-45bf-956c-dcc770db654c) and is not stated here.","The duty covers all breaches, including those not notified under the risk exception of art. 33(1); the text sets no retention period for the documentation, which stays unknown. Flie's audit log can hold such documentation; this was not assessed.","LR5 improvement 2026-12-16: split from the compound record lk-7141ed83-1e1d-417f-b4fd-8a06bcb3710a, which two blind Opus initial reviews (run-lr5-opus-w7-6850-a and -b, package lp-685089817f9a23556a9476b0) found bundled separate rules; this record states only the controller's documentation duty under art. 33(5). Quotations re-checked against the archived text; scope (arts. 2 and 3) and application date (art. 99(2)) added. The original keeps its text and history.","LR5 improvement 2026-12-16 (after blind final reviews run-lr5-opus-w7-6850-fin-a and -b, package lp-6d22fbffc80b524f225920fb): the earlier statement that the law of 30 July 2018 does not refer to art. 33 was wrong; its art. 24, § 3, disapplies art. 33 for journalistic purposes and academic, artistic or literary expression under the conditions stated, now added as an exception with the art. 24, § 1, definition.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-7141ed83-1e1d-417f-b4fd-8a06bcb3710a","evidenceIds":["e1"],"note":"Atomic successor: art. 33(5) (documentation of all breaches)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-09-05","evidenceIds":["e10","e11"],"note":"Article 281 of the Privacy Act of 30 July 2018 puts the Act into force on the day of its publication, 5 September 2018. The GDPR rule itself applies from 25 May 2018 (GDPR article 99); the later date is that of the Belgian provision also relied on."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b89bbc6c-ed5b-4564-976b-0617e89cd4e1

- inputSha256: `95cb58439e5daeb9c470e623dc79200685a25c17cad428e102d5a65597b6f386`
- dependencyDigests: `{}`
- passages: gdpr-2016-679/p-b112bd0c3508f10ff6a1c59b (context), gdpr-2016-679/p-82530e8d6c8fcb5907aadfbc (cited), gdpr-2016-679/p-268947697d54a693efea77ef (context), gdpr-2016-679/p-e3f3e2f2648859e54cbd8418 (context), gdpr-2016-679/p-0f9101c82b45df617d8a0758 (cited), gdpr-2016-679/p-ac36c0a53a98dbb5e05227cc (context), gdpr-2016-679/p-8731bbc619450c4968f23b57 (context), gdpr-2016-679/p-36f235da62bfe09e1ad6619e (cited), gdpr-2016-679/p-88594c3fbec7935b4036125b (context), privacy-act-2018/p-9fba60aef5eab57a6e61046e (context), privacy-act-2018/p-21662ea6d8834a734c70acf2 (cited), privacy-act-2018/p-36c9b49285eaeba01e4714fa (context), privacy-act-2018/p-8b8065743395230c54491edd (context), privacy-act-2018/p-b5d98621ecd749c2b646b1b0 (cited), privacy-act-2018/p-08d774e8e8b3e5707d4eff58 (context), privacy-act-2018/p-4e45a3f582a2fc1f704de13e (context), privacy-act-2018/p-b3881941a63e92065c607bb6 (cited), privacy-act-2018/p-b904f9a5f8332dbb9aac4477 (context), privacy-act-2018/p-f73dce51b5e949546d38e9d3 (context), privacy-act-2018/p-21289a5bc73c89b6f3c174b0 (cited), privacy-act-2018/p-63bb77713923fcf94ea31bbd (context), national-register-act-1983/p-41a4b9d26c084b5e4c38f865 (context), national-register-act-1983/p-fd629cbe6957777c57645f97 (cited), national-register-act-1983/p-436e79c4c146aa770bf01d32 (cited), national-register-act-1983/p-a81cb54316900c8187af69f9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b89bbc6c-ed5b-4564-976b-0617e89cd4e1","kind":"obligation","title":"A controller or processor must designate a data protection officer when it is a public body (except courts acting in their judicial capacity), when its core activities require regular and systematic monitoring of data subjects on a large scale, or when its core activities are large-scale processing of special-category or criminal data, and where Union or member-state law requires it (in Belgium, among others, a private body processing personal data for or received from a federal authority where the processing may entail a high risk); the DPO is chosen for expertise, may be staff or a contractor, and the contact details must be published and communicated to the authority (GDPR art. 37, recital 97; Belgian Act of 30 July 2018 art. 21)","jurisdiction":"EU","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"gdpr-2016-679","passageId":"p-82530e8d6c8fcb5907aadfbc","quote":"De verwerkingsverantwoordelijke en de verwerker wijzen een functionaris voor gegevensbescherming aan in elk geval waarin:"},{"id":"e2","sourceId":"gdpr-2016-679","passageId":"p-82530e8d6c8fcb5907aadfbc","quote":"een verwerkingsverantwoordelijke of de verwerker hoofdzakelijk is belast met verwerkingen die vanwege hun aard, hun omvang en/of hun doeleinden regelmatige en stelselmatige observatie op grote schaal van betrokkenen vereisen; of"},{"id":"e3","sourceId":"gdpr-2016-679","passageId":"p-82530e8d6c8fcb5907aadfbc","quote":"de verwerkingsverantwoordelijke of de verwerker hoofdzakelijk is belast met grootschalige verwerking van bijzondere categorieën van gegevens uit hoofde van artikel 9 en van persoonsgegevens met betrekking tot strafrechtelijke veroordelingen en strafbare feiten als bedoeld in artikel 10."},{"id":"e4","sourceId":"gdpr-2016-679","passageId":"p-82530e8d6c8fcb5907aadfbc","quote":"de verwerking wordt verricht door een overheidsinstantie of overheidsorgaan"},{"id":"e5","sourceId":"gdpr-2016-679","passageId":"p-82530e8d6c8fcb5907aadfbc","quote":"In andere dan de in lid 1 bedoelde gevallen kunnen of, indien dat Unierechtelijk of lidstaatrechtelijk is verplicht, moeten de verwerkingsverantwoordelijke of de verwerker"},{"id":"e6","sourceId":"gdpr-2016-679","passageId":"p-82530e8d6c8fcb5907aadfbc","quote":"De functionaris voor gegevensbescherming wordt aangewezen op grond van zijn professionele kwaliteiten en, in het bijzonder, zijn deskundigheid op het gebied van de wetgeving en de praktijk inzake gegevensbescherming"},{"id":"e7","sourceId":"gdpr-2016-679","passageId":"p-82530e8d6c8fcb5907aadfbc","quote":"De functionaris voor gegevensbescherming kan een personeelslid van de verwerkingsverantwoordelijke of de verwerker zijn, of kan de taken op grond van een dienstverleningsovereenkomst verrichten."},{"id":"e8","sourceId":"gdpr-2016-679","passageId":"p-82530e8d6c8fcb5907aadfbc","quote":"De verwerkingsverantwoordelijke of de verwerker maakt de contactgegevens van de functionaris voor gegevensbescherming bekend en deelt die mee aan de toezichthoudende autoriteit."},{"id":"e9","sourceId":"gdpr-2016-679","passageId":"p-0f9101c82b45df617d8a0758","quote":"In de particuliere sector hebben de kerntaken van een verwerkingsverantwoordelijke betrekking op diens hoofdactiviteiten en niet op de verwerking van persoonsgegevens als nevenactiviteit."},{"id":"e10","sourceId":"gdpr-2016-679","passageId":"p-82530e8d6c8fcb5907aadfbc","quote":"Een concern kan één functionaris voor gegevensbescherming benoemen, mits de functionaris voor gegevensbescherming vanuit elke vestiging makkelijk te contacteren is."},{"id":"e11","sourceId":"gdpr-2016-679","passageId":"p-36f235da62bfe09e1ad6619e","quote":"Zij is van toepassing met ingang van 25 mei 2018."},{"id":"e12","sourceId":"privacy-act-2018","passageId":"p-21662ea6d8834a734c70acf2","quote":"In uitvoering van artikel 37.4 van de Verordening wijst een priv"},{"id":"e13","sourceId":"privacy-act-2018","passageId":"p-21662ea6d8834a734c70acf2","quote":"orgaan dat persoonsgegevens verwerkt voor rekening van een federale overheid, of waaraan een federale overheid persoonsgegevens doorgeeft, een functionaris voor gegevensbescherming aan indien de verwerking van deze gegevens een hoog risico kan inhouden zoals bedoeld in artikel 35 van de Verordening."},{"id":"e14","sourceId":"privacy-act-2018","passageId":"p-b5d98621ecd749c2b646b1b0","quote":"Voor de toepassing van deze wet wordt verstaan onder \"overheid\" :"},{"id":"e15","sourceId":"privacy-act-2018","passageId":"p-b3881941a63e92065c607bb6","quote":"Deze wet treedt in werking de dag waarop ze in het Belgisch Staatsblad wordt bekendgemaakt."},{"id":"e16","sourceId":"privacy-act-2018","passageId":"p-21289a5bc73c89b6f3c174b0","quote":"Publicatie: 5 september 2018"},{"id":"e17","sourceId":"national-register-act-1983","passageId":"p-fd629cbe6957777c57645f97","quote":"de instelling neemt de nodige maatregelen om de bescherming van de gegevens te garanderen en een functionaris voor gegevensbescherming aanwijzen, in de zin van de artikelen 32 en 37 van Verordening 2016/679"},{"id":"e18","sourceId":"gdpr-2016-679","passageId":"p-82530e8d6c8fcb5907aadfbc","quote":"behalve in het geval van gerechten bij de uitoefening van hun rechterlijke taken"},{"id":"e19","sourceId":"national-register-act-1983","passageId":"p-436e79c4c146aa770bf01d32","quote":"(1)<Ingevoegd bij W 2018-11-25/05, art. 12, 026; Inwerkingtreding : 23-12-2018>"}],"actor":{"text":"Controller or processor.","evidenceIds":["e1"]},"action":{"text":"Designates a data protection officer where processing is carried out by a public authority or body, except courts acting in their judicial capacity, where its core activities consist of processing requiring regular and systematic monitoring of data subjects on a large scale, or where its core activities consist of large-scale processing of special-category or criminal-conviction data; publishes the DPO's contact details and communicates them to the supervisory authority.","evidenceIds":["e1","e2","e3","e4","e18","e8"]},"conditions":[{"text":"Recital 97: in the private sector core activities are the controller's primary activities, not processing as an ancillary activity.","evidenceIds":["e9"]},{"text":"The DPO is designated on the basis of professional qualities and expert knowledge of data protection law and practice; may be a staff member or act under a service contract; a group may appoint a single DPO easily accessible from each establishment.","evidenceIds":["e6","e7","e10"]}],"exceptions":[{"text":"In other cases designation is voluntary unless EU or member-state law requires it (art. 37(4)).","evidenceIds":["e5"]},{"text":"Belgian law, implementing art. 37(4): a private body that processes personal data on behalf of a federal public authority, or to which a federal public authority transfers personal data, must designate a DPO where the processing of those data may entail a high risk within art. 35 GDPR (Act of 30 July 2018, art. 21). 'Overheid' is defined in art. 5 of that Act; 'federal' is not separately defined in the passages read.","evidenceIds":["e5","e12","e13","e14"]},{"text":"Belgian law also requires an institution that receives change notifications from the National Register with the data subject's consent to designate a DPO within arts. 32 and 37 GDPR (National Register Act art. 5ter, § 2, 5°).","evidenceIds":["e17"]}],"timing":[{"text":"The regulation applies from 25 May 2018; the Belgian Act of 30 July 2018 entered into force on the day of its publication in the Belgian Official Gazette, 5 September 2018 (art. 281; art. 21 is not among the deferred provisions). No transitional rule for art. 21 was found in the passages read.","evidenceIds":["e11","e15","e16"]}],"limitations":["Research packages rq-09e73926aa09ac91a5950dc3ead80889 (art. 37) and rq-65dd6c57e7b73ce36ef9f93f004246c1 (recital 97).","Source: Regulation (EU) 2016/679 (gdpr-2016-679), Dutch text as published in OJ L 119 of 4 May 2016, applicable from 25 May 2018. The passages have no version ID and the registry records no effective dates; corrigenda and any later amendment were not checked. Recitals are cited as interpretive aids only; they are not binding.","Belgian Act of 30 July 2018 (privacy-act-2018, archived Justel consolidated text, text updated to 2 April 2026): arts. 5, 21 and 281 and the header were read. Art. 21 sits in Title 1, Chapter IV, Section 2 ('Publieke sector'), whose art. 19 states that the section applies to the police services considered as an authority; how art. 19 bears on the private bodies named in art. 21 was not analysed. Whether a given transfer comes from a 'federal' authority, and whether a processing 'may entail a high risk' under art. 35 GDPR, are questions of application not answered here. Other Belgian laws that may require a DPO, and employment-specific rules such as collective agreements on camera surveillance or monitoring, were not researched beyond National Register Act art. 5ter.","For a construction company, payroll and time recording are ancillary to its core activity of building, so a DPO is usually not required under art. 37(1); this reading follows recital 97 but was not confirmed for any company. Belgian law adds cases: a DPO is mandatory where the company processes personal data on behalf of a federal authority, or receives personal data from one, and that processing may entail a high risk (Act of 30 July 2018, art. 21), and where it uses the consent-based National Register change notifications of art. 5ter.","LR5 improvement 2026-12-16: two blind Opus initial reviews (run-lr5-opus-w8-dc41-a and -b, package lp-dc417d32e8ba20dda8fbe83b) found that the record left the archived Belgian art. 21 case under art. 37(4) unread and its Flie limitation unqualified. Art. 21 of the Act of 30 July 2018 (with art. 5 and the entry-into-force article 281) and the DPO requirement of National Register Act art. 5ter, § 2, 5° are now exceptions with quotations; the court exclusion of art. 37(1)(a) is added; the Flie limitation is qualified. The separate art. 37(7) publication duty stays in this record (minor finding left open). The review record no longer binds the new digest and is cleared.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-12-23","evidenceIds":["e19"],"note":"The amendment note under article 5ter of the National Register Act of 8 August 1983 gives 23 December 2018 (Act of 25 November 2018). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c6d4630d-a066-4a3b-885a-4788c7a16f6a

- inputSha256: `58388195b896c068a1d5a2f6ebaa5e94d6a0f68e58ba8535782642b9a32e4f7b`
- dependencyDigests: `{}`
- passages: gdpr-2016-679/p-13511f16c1a960ef7b5fef77 (context), gdpr-2016-679/p-228b43cb954c8193860f462e (cited), gdpr-2016-679/p-aa7cda433e75185e5ca8c828 (context), gdpr-2016-679/p-888e75fd87c0e18a7ca3b330 (context), gdpr-2016-679/p-58edb8cc9e1eb49eb93b1fc9 (cited), gdpr-2016-679/p-9ba7370fc5b43a7d6df58b54 (context), gdpr-2016-679/p-9bd474f9119dc66b1b8cff90 (context), gdpr-2016-679/p-05894f4deb48ebdeb046a87b (cited), gdpr-2016-679/p-979f0adedb0d85383c3d2aca (context), gdpr-2016-679/p-8731bbc619450c4968f23b57 (context), gdpr-2016-679/p-36f235da62bfe09e1ad6619e (cited), gdpr-2016-679/p-88594c3fbec7935b4036125b (context), gdpr-2016-679/p-430f2d09350ce659310dfd76 (context), gdpr-2016-679/p-524c5b3a01ada182f475e759 (cited), privacy-act-2018/p-8650e1c11ffef2a0988c8030 (context), privacy-act-2018/p-c77561df9e8dbb9df174fc9b (cited), privacy-act-2018/p-7910edae6b4c63e575722975 (context), privacy-act-2018/p-4e45a3f582a2fc1f704de13e (context), privacy-act-2018/p-b3881941a63e92065c607bb6 (cited), privacy-act-2018/p-b904f9a5f8332dbb9aac4477 (context), privacy-act-2018/p-f73dce51b5e949546d38e9d3 (context), privacy-act-2018/p-21289a5bc73c89b6f3c174b0 (cited), privacy-act-2018/p-63bb77713923fcf94ea31bbd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c6d4630d-a066-4a3b-885a-4788c7a16f6a","kind":"obligation","title":"Personal data must be processed lawfully, fairly and in a transparent manner in relation to the data subject (GDPR art. 5(1)(a))","jurisdiction":"EU","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"gdpr-2016-679","passageId":"p-228b43cb954c8193860f462e","quote":"De verwerkingsverantwoordelijke is verantwoordelijk voor de naleving van lid 1 en kan deze aantonen"},{"id":"e2","sourceId":"gdpr-2016-679","passageId":"p-228b43cb954c8193860f462e","quote":"worden verwerkt op een wijze die ten aanzien van de betrokkene rechtmatig, behoorlijk en transparant is"},{"id":"e3","sourceId":"gdpr-2016-679","passageId":"p-58edb8cc9e1eb49eb93b1fc9","quote":"Deze verordening is van toepassing op de geheel of gedeeltelijk geautomatiseerde verwerking, alsmede op de verwerking van persoonsgegevens die in een bestand zijn opgenomen of die bestemd zijn om daarin te worden opgenomen."},{"id":"e4","sourceId":"gdpr-2016-679","passageId":"p-58edb8cc9e1eb49eb93b1fc9","quote":"door een natuurlijke persoon bij de uitoefening van een zuiver persoonlijke of huishoudelijke activiteit"},{"id":"e5","sourceId":"gdpr-2016-679","passageId":"p-05894f4deb48ebdeb046a87b","quote":"alsmede in artikel 5 kan, voor zover de bepalingen van die artikelen overeenstemmen met de rechten en verplichtingen als bedoeld in de artikelen 12 tot en met 20, worden beperkt door middel van Unierechtelijke of lidstaatrechtelijke bepalingen"},{"id":"e6","sourceId":"gdpr-2016-679","passageId":"p-36f235da62bfe09e1ad6619e","quote":"Zij is van toepassing met ingang van 25 mei 2018."},{"id":"e7","sourceId":"gdpr-2016-679","passageId":"p-524c5b3a01ada182f475e759","quote":"Verwerkingen die al gaande zijn op de datum van toepassing van deze verordening, dienen overeenkomstig deze verordening te worden gebracht binnen twee jaar na de inwerkingtreding ervan."},{"id":"e8","sourceId":"privacy-act-2018","passageId":"p-c77561df9e8dbb9df174fc9b","quote":"het principe van transparantie van de verwerking bedoeld in artikel 5 van de Verordening, niet van toepassing op verwerkingen van persoonsgegevens rechtstreeks of onrechtstreeks afkomstig van de overheden bedoeld in titel 3"},{"id":"e9","sourceId":"privacy-act-2018","passageId":"p-b3881941a63e92065c607bb6","quote":"Deze wet treedt in werking de dag waarop ze in het Belgisch Staatsblad wordt bekendgemaakt."},{"id":"e10","sourceId":"privacy-act-2018","passageId":"p-21289a5bc73c89b6f3c174b0","quote":"Publicatie: 5 september 2018"}],"actor":{"text":"Controller, which is responsible for compliance with art. 5(1); for example a construction company processing its workers' time, location-of-work, contact and payroll data in Flie.","evidenceIds":["e1"]},"action":{"text":"Processes personal data lawfully, fairly and in a transparent manner in relation to the data subject (principle of lawfulness, fairness and transparency).","evidenceIds":["e2"]},"conditions":[{"text":"Scope (art. 2(1)): the principle applies to the processing of personal data wholly or partly by automated means and to other processing of personal data that form part of, or are intended to form part of, a filing system; for a company running Flie this covers the worker, client and subcontractor data it records.","evidenceIds":["e3"]}],"exceptions":[{"text":"Belgian restriction (privacy-act-2018 art. 11 § 1, adopted under art. 23 GDPR): the transparency principle of art. 5 (with arts. 12 to 22 and 34) does not apply to processing of personal data originating directly or indirectly from the authorities referred to in Title 3 of that Act (intelligence and security services and related bodies), with respect to the authorities and persons listed there. A construction company's own staff processing is normally not concerned.","evidenceIds":["e8"]},{"text":"Art. 2(2) excludes, among others, processing by a natural person in the course of a purely personal or household activity; the other exclusions of art. 2(2) (activities outside Union law, common foreign and security policy, competent authorities for criminal matters) do not concern a company's own staff administration.","evidenceIds":["e4"]},{"text":"Art. 23(1): Union or member-state law applying to the controller may restrict the scope of art. 5 in so far as its provisions correspond to the rights and obligations of arts. 12 to 20, subject to the conditions of art. 23 (essence of fundamental rights respected, necessary and proportionate measure for one of the listed objectives). A restriction applies only where such a law exists; none was verified for this principle and a Belgian construction company's staff processing.","evidenceIds":["e5"]}],"timing":[{"text":"The regulation applies from 25 May 2018 (art. 99(2)); there is no later start date or grandfathering for this principle. Recital 171 (interpretive aid, not binding) explains that processing already under way on that date had to be brought into conformity within two years of entry into force, i.e. by the date of application, so existing installations and data are covered as well.","evidenceIds":["e6","e7"]}],"limitations":["Research packages rq-bd56fd49b2cc7f0748eaea3fe0f5d4fc (art. 5) and rq-65dd6c57e7b73ce36ef9f93f004246c1 (recital 39).","Source: Regulation (EU) 2016/679 (gdpr-2016-679), Dutch text as published in OJ L 119 of 4 May 2016, applicable from 25 May 2018. The passages have no version ID and the registry records no effective dates; corrigenda and later amendments were not checked (no consolidated version archived). Recitals are cited as interpretive aids only; they are not binding.","Belgian restrictions under art. 23 GDPR in the archived Act of 30 July 2018 (privacy-act-2018) were not examined exhaustively for this principle; Belgian employment-specific rules (for example collective agreements on camera surveillance or monitoring) were not read for this proposition.","Each company that runs Flie is the controller of its workers', clients' and subcontractors' personal data; the Flie project runs no hosted service. Hosting, identity and storage providers chosen by the company are normally its processors; this was not assessed for any provider.","The lawful grounds (art. 6), the conditions for consent (art. 7) and the information duties (arts. 12 to 14) that give this principle its concrete content are separate records and were not restated here.","For Flie this underpins showing workers what is recorded about them and why, with no hidden tracking.","LR5 improvement 2026-12-16 (Opus): split from the compound record lk-0b282307-282f-4da5-b428-b11ae03f133b, which two blind Opus initial reviews (run-lr5-opus-w7-c961-a and -b) found bundled the six art. 5(1) principles and the art. 5(2) accountability duty; this record states one of them, with the art. 2 scope and exclusions, the art. 23 restriction option, the art. 99(2) application date and recital 171. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-0b282307-282f-4da5-b428-b11ae03f133b","evidenceIds":["e2"],"note":"Atomic successor of the compound original, from the same archived art. 5 text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-09-05","evidenceIds":["e9","e10"],"note":"Article 281 of the Privacy Act of 30 July 2018 puts the Act into force on the day of its publication, 5 September 2018. The GDPR rule itself applies from 25 May 2018 (GDPR article 99); the later date is that of the Belgian provision also relied on. In article 11 one point of the list of recipients was reworded from 1 October 2024; the record does not state that point."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d73a9fb8-5ab3-4042-986b-755c53a58422

- inputSha256: `4a0b8c6e5cad068e8c2578fd5bdc30964c25f803bd4ebbc08afca412bf003a42`
- dependencyDigests: `{}`
- passages: gdpr-2016-679/p-831e9a3e36574444e45b880f (context), gdpr-2016-679/p-f19d3ae34a2d7168472543f5 (cited), gdpr-2016-679/p-9bd474f9119dc66b1b8cff90 (context), privacy-act-2018/p-8650e1c11ffef2a0988c8030 (context), privacy-act-2018/p-c77561df9e8dbb9df174fc9b (cited), privacy-act-2018/p-7910edae6b4c63e575722975 (context), privacy-act-2018/p-9df73efe0a0f16670d7d8d35 (context), privacy-act-2018/p-e22d19f6c38dbd4bf08f60fe (cited), privacy-act-2018/p-aa9809f19c455a49327a4480 (context), gdpr-2016-679/p-8731bbc619450c4968f23b57 (context), gdpr-2016-679/p-36f235da62bfe09e1ad6619e (cited), gdpr-2016-679/p-88594c3fbec7935b4036125b (context), privacy-act-2018/p-4e45a3f582a2fc1f704de13e (context), privacy-act-2018/p-b3881941a63e92065c607bb6 (cited), privacy-act-2018/p-b904f9a5f8332dbb9aac4477 (context), privacy-act-2018/p-f73dce51b5e949546d38e9d3 (context), privacy-act-2018/p-21289a5bc73c89b6f3c174b0 (cited), privacy-act-2018/p-63bb77713923fcf94ea31bbd (context), privacy-act-2018/p-1f50bbe367431b63d431b4c4 (context), privacy-act-2018/p-1670c8e7852fbcae2da9ca75 (cited), privacy-act-2018/p-9a65c55d63aa0900e8bf5080 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d73a9fb8-5ab3-4042-986b-755c53a58422","kind":"obligation","title":"When a data subject objects, on grounds relating to their particular situation, to processing based on art. 6(1)(e) or (f) GDPR, including profiling, the controller must stop unless it demonstrates compelling legitimate grounds overriding the person's interests, rights and freedoms, or the processing serves legal claims (GDPR art. 21(1); not for journalistic, academic, artistic or literary purposes under Belgian law)","jurisdiction":"EU","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"gdpr-2016-679","passageId":"p-f19d3ae34a2d7168472543f5","quote":"De betrokkene heeft te allen tijde het recht om vanwege met zijn specifieke situatie verband houdende redenen bezwaar te maken tegen de verwerking van hem betreffende persoonsgegevens op basis van artikel 6, lid 1, onder e) of f)"},{"id":"e2","sourceId":"gdpr-2016-679","passageId":"p-f19d3ae34a2d7168472543f5","quote":"met inbegrip van profilering op basis van die bepalingen."},{"id":"e3","sourceId":"gdpr-2016-679","passageId":"p-f19d3ae34a2d7168472543f5","quote":"De verwerkingsverantwoordelijke staakt de verwerking van de persoonsgegevens tenzij hij dwingende gerechtvaardigde gronden voor de verwerking aanvoert die zwaarder wegen dan de belangen, rechten en vrijheden van de betrokkene of die verband houden met de instelling, uitoefening of onderbouwing van een rechtsvordering."},{"id":"e4","sourceId":"gdpr-2016-679","passageId":"p-f19d3ae34a2d7168472543f5","quote":"mag de betrokkene zijn recht van bezwaar uitoefenen via geautomatiseerde procedés waarbij wordt gebruikgemaakt van technische specificaties."},{"id":"e5","sourceId":"privacy-act-2018","passageId":"p-c77561df9e8dbb9df174fc9b","quote":"zijn de artikelen 12 tot 22 en 34 van de Verordening alsook het principe van transparantie van de verwerking bedoeld in artikel 5 van de Verordening, niet van toepassing op verwerkingen van persoonsgegevens rechtstreeks of onrechtstreeks afkomstig van de overheden bedoeld in titel 3"},{"id":"e6","sourceId":"privacy-act-2018","passageId":"p-e22d19f6c38dbd4bf08f60fe","quote":"In toepassing van artikel 23 van de Verordening zijn de in de artikelen 12 tot 22 en 34 van de Verordening bedoelde rechten en het principe van transparantie van de verwerking bedoeld in artikel 5 van de Verordening niet van toepassing op de verwerkingen van gegevens die rechtstreeks of onrechtstreeks afkomstig zijn van de gerechtelijke overheden, de politiediensten"},{"id":"e7","sourceId":"gdpr-2016-679","passageId":"p-36f235da62bfe09e1ad6619e","quote":"Zij is van toepassing met ingang van 25 mei 2018."},{"id":"e8","sourceId":"privacy-act-2018","passageId":"p-b3881941a63e92065c607bb6","quote":"Deze wet treedt in werking de dag waarop ze in het Belgisch Staatsblad wordt bekendgemaakt."},{"id":"e9","sourceId":"privacy-act-2018","passageId":"p-21289a5bc73c89b6f3c174b0","quote":"Publicatie: 5 september 2018"},{"id":"e10","sourceId":"privacy-act-2018","passageId":"p-1670c8e7852fbcae2da9ca75","quote":"De artikelen 7 tot 10, 11.2, 13 tot 16, 18 tot 20 en 21.1 van de Verordening zijn niet van toepassing op verwerkingen van persoonsgegevens voor journalistieke doeleinden en ten behoeve van academische, artistieke of literaire uitdrukkingsvormen."}],"actor":{"text":"Controller processing personal data on the basis of art. 6(1)(e) (public task) or (f) (legitimate interests), including profiling based on those provisions; the data subject holds the right to object at any time.","evidenceIds":["e1","e2"]},"action":{"text":"On an objection based on the data subject's particular situation, stops processing the personal data, unless it demonstrates compelling legitimate grounds for the processing that override the interests, rights and freedoms of the data subject, or the processing is for the establishment, exercise or defence of legal claims.","evidenceIds":["e1","e3"]},"conditions":[{"text":"In the context of information society services the data subject may exercise the right to object by automated means using technical specifications (art. 21(5)).","evidenceIds":["e4"]}],"exceptions":[{"text":"Belgian law, applying art. 23 GDPR, disapplies arts. 12 to 22 GDPR to processing of personal data that come directly or indirectly from the intelligence and security authorities of Title 3 of the Act of 30 July 2018 (art. 11, § 1) or from the judicial authorities, the police services and the other bodies listed in art. 14, § 1, when held by the authorities and bodies those articles name.","evidenceIds":["e5","e6"]},{"text":"Belgian law (art. 24, § 2 of the Act of 30 July 2018) disapplies art. 21(1) GDPR to processing for journalistic purposes and for academic, artistic or literary expression.","evidenceIds":["e10"]}],"timing":[{"text":"The GDPR applies from 25 May 2018; the Belgian Act of 30 July 2018 entered into force on the day of its publication in the Belgian Official Gazette, 5 September 2018 (art. 281). No transitional rule for this right was found in the passages read.","evidenceIds":["e7","e8","e9"]}],"limitations":["Research package rq-bd56fd49b2cc7f0748eaea3fe0f5d4fc (art. 21); Belgian passages p-c77561df9e8dbb9df174fc9b, p-e22d19f6c38dbd4bf08f60fe, p-1670c8e7852fbcae2da9ca75, p-b3881941a63e92065c607bb6 and the Justel header p-21289a5bc73c89b6f3c174b0.","Source: Regulation (EU) 2016/679 (gdpr-2016-679), Dutch text as published in OJ L 119 of 4 May 2016, applicable from 25 May 2018. The passages have no version ID and the registry records no effective dates; corrigenda and any later amendment were not checked.","Belgian Act of 30 July 2018 on the protection of natural persons with regard to the processing of personal data (privacy-act-2018, archived Justel consolidated text, text updated to 2 April 2026): arts. 11, 14 and 24 were read for the restrictions of art. 21; Titles 2 to 4 and later amendments were not analysed, and arts. 15 and 16 (the Passenger Information Unit; data in judicial decisions, files and criminal proceedings) also restrict arts. 12 to 22 GDPR but are not quoted here. Any Belgian employment-specific rules, such as collective agreements on camera surveillance or monitoring, were not read.","Scope: art. 21 sits in Chapter III (rights of the data subject), Section 4 of the GDPR; the GDPR's material and territorial scope (arts. 2 and 3) and the restrictions member states may set under art. 23 frame it. Art. 21(6) (objection to processing for research or statistics under art. 89(1), unless needed for a task in the public interest) is a separate rule not covered by any successor. The procedure and one-month deadline of art. 12 GDPR are not restated.","For Flie: an employer relying on legitimate interests for an optional monitoring feature must be ready to assess individual objections; processing based on contract (art. 6(1)(b)) or a legal obligation (art. 6(1)(c)) is not subject to art. 21(1).","LR5 improvement 2026-12-16: split from the compound record lk-e20323f8-2496-4353-b62f-5a0ef3e6d2b2, which a blind Opus initial review (run-lr5-opus-w8-dc41-b, package lp-dc417d32e8ba20dda8fbe83b) found joined three rules with distinct triggers and consequences (art. 21(1), art. 21(2)-(3) and art. 21(4)) and listed the art. 21(4) duty as a condition of the right; the other review (run-lr5-opus-w8-dc41-a) proposed the same separation. This record states only the art. 21(1) objection on grounds of the person's particular situation, with the compelling-grounds and legal-claims test. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of further conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-e20323f8-2496-4353-b62f-5a0ef3e6d2b2","evidenceIds":["e1"],"note":"Atomic successor: art. 21(1) objection to processing based on art. 6(1)(e) or (f)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-09-05","evidenceIds":["e8","e9"],"note":"Article 281 of the Privacy Act of 30 July 2018 puts the Act into force on the day of its publication, 5 September 2018. The GDPR rule itself applies from 25 May 2018 (GDPR article 99); the later date is that of the Belgian provision also relied on. In article 11 one point of the list of recipients was reworded from 1 October 2024; the record does not state that point."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-eb28a4f1-0a30-4def-90ca-5676a9694e97

- inputSha256: `8956f788dd8eddbbb94bf17fda13b5bddf6117538080efd56d905f7cab2626c8`
- dependencyDigests: `{}`
- passages: gdpr-2016-679/p-1e69cc2be1cae2969d876645 (context), gdpr-2016-679/p-11b195d896464807a0ace355 (cited), gdpr-2016-679/p-19b6a4e03c497e3a68b91599 (context), gdpr-2016-679/p-888e75fd87c0e18a7ca3b330 (context), gdpr-2016-679/p-58edb8cc9e1eb49eb93b1fc9 (cited), gdpr-2016-679/p-9ba7370fc5b43a7d6df58b54 (cited), gdpr-2016-679/p-65ca0541b970c8dbca0145be (context), gdpr-2016-679/p-8731bbc619450c4968f23b57 (context), gdpr-2016-679/p-36f235da62bfe09e1ad6619e (cited), gdpr-2016-679/p-88594c3fbec7935b4036125b (context), privacy-act-2018/p-1f50bbe367431b63d431b4c4 (context), privacy-act-2018/p-1670c8e7852fbcae2da9ca75 (cited), privacy-act-2018/p-9a65c55d63aa0900e8bf5080 (context), privacy-act-2018/p-4e45a3f582a2fc1f704de13e (context), privacy-act-2018/p-b3881941a63e92065c607bb6 (cited), privacy-act-2018/p-b904f9a5f8332dbb9aac4477 (context), privacy-act-2018/p-f73dce51b5e949546d38e9d3 (context), privacy-act-2018/p-21289a5bc73c89b6f3c174b0 (cited), privacy-act-2018/p-63bb77713923fcf94ea31bbd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-eb28a4f1-0a30-4def-90ca-5676a9694e97","kind":"obligation","title":"A processor must inform the controller without undue delay after becoming aware of a personal data breach (GDPR art. 33(2))","jurisdiction":"EU","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"gdpr-2016-679","passageId":"p-11b195d896464807a0ace355","quote":"De verwerker informeert de verwerkingsverantwoordelijke zonder onredelijke vertraging zodra hij kennis heeft genomen van een inbreuk in verband met persoonsgegevens."},{"id":"e2","sourceId":"gdpr-2016-679","passageId":"p-58edb8cc9e1eb49eb93b1fc9","quote":"Deze verordening is van toepassing op de geheel of gedeeltelijk geautomatiseerde verwerking, alsmede op de verwerking van persoonsgegevens die in een bestand zijn opgenomen of die bestemd zijn om daarin te worden opgenomen."},{"id":"e3","sourceId":"gdpr-2016-679","passageId":"p-58edb8cc9e1eb49eb93b1fc9","quote":"Deze verordening is niet van toepassing op de verwerking van persoonsgegevens:"},{"id":"e4","sourceId":"gdpr-2016-679","passageId":"p-58edb8cc9e1eb49eb93b1fc9","quote":"door een natuurlijke persoon bij de uitoefening van een zuiver persoonlijke of huishoudelijke activiteit;"},{"id":"e5","sourceId":"gdpr-2016-679","passageId":"p-9ba7370fc5b43a7d6df58b54","quote":"Deze verordening is van toepassing op de verwerking van persoonsgegevens in het kader van de activiteiten van een vestiging van een verwerkingsverantwoordelijke of een verwerker in de Unie, ongeacht of de verwerking in de Unie al dan niet plaatsvindt."},{"id":"e6","sourceId":"gdpr-2016-679","passageId":"p-36f235da62bfe09e1ad6619e","quote":"Zij is van toepassing met ingang van 25 mei 2018."},{"id":"e7","sourceId":"privacy-act-2018","passageId":"p-1670c8e7852fbcae2da9ca75","quote":"Onder verwerking van persoonsgegevens voor journalistieke doeleinden wordt verstaan de voorbereiding, het verzamelen, opstellen, voortbrengen, verspreiden of archiveren ten behoeve van het informeren van het publiek, met behulp van elke media en waarbij de verwerkingsverantwoordelijke zich de naleving van journalistieke deontologische regels tot taak stelt."},{"id":"e8","sourceId":"privacy-act-2018","passageId":"p-1670c8e7852fbcae2da9ca75","quote":"De artikelen 30.4, 31, 33 en 36 van de Verordening zijn niet van toepassing op de verwerkingen voor journalistieke doeleinden en ten behoeve van academische, artistieke of literaire uitdrukkingsvormen wanneer door de toepassing ervan een voorgenomen publicatie in het gedrang wordt gebracht of het een controlemaatregel voorafgaandelijk aan de publicatie van een artikel zou uitmaken."},{"id":"e9","sourceId":"privacy-act-2018","passageId":"p-b3881941a63e92065c607bb6","quote":"Deze wet treedt in werking de dag waarop ze in het Belgisch Staatsblad wordt bekendgemaakt."},{"id":"e10","sourceId":"privacy-act-2018","passageId":"p-21289a5bc73c89b6f3c174b0","quote":"Publicatie: 5 september 2018"}],"actor":{"text":"Processor acting on behalf of a controller, for example the hosting, storage or identity provider a company running Flie uses.","evidenceIds":["e1"]},"action":{"text":"Informs the controller of the personal data breach without undue delay after becoming aware of it.","evidenceIds":["e1"]},"conditions":[{"text":"Scope: the regulation covers wholly or partly automated processing and processing in a filing system (art. 2(1)) in the context of the activities of an establishment of a controller or processor in the Union (art. 3(1)).","evidenceIds":["e2","e5"]}],"exceptions":[{"text":"Outside the regulation's scope under art. 2(2), among others: processing by a natural person in a purely personal or household activity (art. 2(2)(c)); the other art. 2(2) exclusions concern activities outside Union law, common foreign and security policy and criminal-law authorities.","evidenceIds":["e3","e4"]},{"text":"Belgian law of 30 July 2018, art. 24, § 3: art. 33 of the Regulation does not apply to processing for journalistic purposes or for academic, artistic or literary expression where its application would jeopardise an intended publication or would amount to a control measure prior to the publication of an article; art. 24, § 1, defines processing for journalistic purposes (preparing, collecting, drafting, producing, disseminating or archiving to inform the public, through any medium, where the controller commits itself to journalistic ethical rules). Not expected in a construction company's ordinary workforce processing; whether it applies is the company's assessment.","evidenceIds":["e7","e8"]}],"timing":[{"text":"Without undue delay after the processor becomes aware of the breach; the article sets no number of hours for this duty.","evidenceIds":["e1"]},{"text":"The regulation applies from 25 May 2018 (art. 99(2)).","evidenceIds":["e6"]}],"limitations":["Research package rq-09e73926aa09ac91a5950dc3ead80889 (art. 33).","Source: Regulation (EU) 2016/679 (gdpr-2016-679), Dutch text as published in OJ L 119 of 4 May 2016, applicable from 25 May 2018 (art. 99(2)); the regulation has no other transitional article for processing already under way. The passages have no version ID and the registry records no effective dates; corrigenda and any later amendment were not checked and stay unknown. Recitals are cited as interpretive aids only; they are not binding.","Belgian law of 30 July 2018 (privacy-act-2018): archived Justel consolidation, searched for references to art. 33 of the Regulation; the only one found is art. 24, § 3 (journalistic purposes and academic, artistic or literary expression), stated as an exception. Its force on the date of use was not verified against the Belgian Official Gazette.","The competent supervisory authority concerns the controller's notification (separate record lk-454299dd-0a9e-45bf-956c-dcc770db654c) and is not stated here.","Whether a given provider is the company's processor was not assessed. The contract terms with a processor (art. 28(3)(f)) are a separate record.","LR5 improvement 2026-12-16: split from the compound record lk-7141ed83-1e1d-417f-b4fd-8a06bcb3710a, which two blind Opus initial reviews (run-lr5-opus-w7-6850-a and -b, package lp-685089817f9a23556a9476b0) found bundled separate rules; this record states only the processor's duty to inform the controller under art. 33(2). Quotations re-checked against the archived text; scope (arts. 2 and 3) and application date (art. 99(2)) added. The original keeps its text and history.","LR5 improvement 2026-12-16 (after blind final reviews run-lr5-opus-w7-6850-fin-a and -b, package lp-6d22fbffc80b524f225920fb): the earlier statement that the law of 30 July 2018 does not refer to art. 33 was wrong; its art. 24, § 3, disapplies art. 33 for journalistic purposes and academic, artistic or literary expression under the conditions stated, now added as an exception with the art. 24, § 1, definition.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-7141ed83-1e1d-417f-b4fd-8a06bcb3710a","evidenceIds":["e1"],"note":"Atomic successor: art. 33(2) (processor informs the controller)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-09-05","evidenceIds":["e9","e10"],"note":"Article 281 of the Privacy Act of 30 July 2018 puts the Act into force on the day of its publication, 5 September 2018. The GDPR rule itself applies from 25 May 2018 (GDPR article 99); the later date is that of the Belgian provision also relied on."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-06b8670c-03ea-412a-96c5-414137cff710

- inputSha256: `ad2fa27de180117b147cc2865771b9a2cd956e5570f79e139a7a2ea71e6fc733`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-28cec38bca482112ca74ff2b (context), ghent-infrastructure-works-regulation-2021/p-7e1a362b8fecd53ff19d749e (cited), ghent-infrastructure-works-regulation-2021/p-548792ca6996d5c6362bd068 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-06b8670c-03ea-412a-96c5-414137cff710","kind":"obligation","title":"Ghent NINF regulation, art. 35: for category 1 and 2 works and specific works, significant changes during the execution of the works may only be made with the agreement of the City of Ghent, whose contact person decides whether he can agree or must first consult other City services and may point out that a procedure (for example a new request for works or a signalling application) must be restarted; if the changes affect the road safety of any road user, the utility company or client informs the City directly and the traffic measures are agreed jointly","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7e1a362b8fecd53ff19d749e","quote":"Artikel 35. Aanzienlijke wijzigingen tijdens de uitvoering van werken"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7e1a362b8fecd53ff19d749e","quote":"Voor werken van categorie 1 en 2 en specifieke werken:"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7e1a362b8fecd53ff19d749e","quote":"Aanzienlijke wijzigingen kunnen alleen worden uitgevoerd mits akkoord van de Stad Gent. De"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7e1a362b8fecd53ff19d749e","quote":"contactpersoon van de Stad Gent beslist of hij hiervoor akkoord kan geven of eerst nog moet"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7e1a362b8fecd53ff19d749e","quote":"Gent kan er in bepaalde gevallen ook op wijzen dat een procedure (bijvoorbeeld nieuwe vraag* voor"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7e1a362b8fecd53ff19d749e","quote":"Als de wijzigingen een invloed hebben op de verkeersveiligheid van eender welke weggebruiker, dan"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7e1a362b8fecd53ff19d749e","quote":"brengt het (nuts)bedrijf / de opdrachtgever de Stad Gent hiervan direct op de hoogte. In onderling"},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7e1a362b8fecd53ff19d749e","quote":"overleg worden dan de gepaste maatregelen op verkeerstechnisch gebied vastgelegd."},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"De vergunningen voor nuts- en infrastructuurwerken verleend vóór de inwerkingtreding van dit"}],"actor":{"text":"The utility company or client (opdrachtgever) of category 1 or 2 works or specific works on Ghent public domain.","evidenceIds":["e2","e7"]},"action":{"text":"Make significant changes during execution only with the City's agreement, and inform the City directly of changes that affect road safety.","evidenceIds":["e3","e6","e7"]},"conditions":[{"text":"Scope: the article applies only to category 1 and 2 works and specific works.","evidenceIds":["e1","e2"]},{"text":"The City's contact person decides whether he can give the agreement or must first consult other City bodies or services, and may in some cases point out that a procedure (for example a new request for works or a signalling application) must be started again.","evidenceIds":["e4","e5"]},{"text":"Where the changes affect the road safety of any road user, the appropriate traffic measures are then set by mutual agreement.","evidenceIds":["e6","e8"]}],"timing":[{"text":"Changes affecting road safety are reported to the City directly ('direct').","evidenceIds":["e7"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (annual authorisation), whose date the college of mayor and aldermen sets (art. 69).","evidenceIds":["e9"]},{"text":"Transitional rule (art. 69): permits for utility and infrastructure works granted before the regulation came into force remain valid unless a new decision is necessary.","evidenceIds":["e10"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","The categories of works are defined in art. 50 (category 1: more than 50 m2 or 100 running metres opened, or a bore of more than 50 m; category 2: more than 3 m2 or 10 running metres opened, or a bore of more than 10 m up to 50 m, if not category 1; passages p-8d2ee2828bee1ad8d386320a and p-e99c37bf6ca6f947fc35e56d); the definition of specific works in art. 50 was not analysed here.","Art. 35 does not define a 'significant change'; what counts as one was not researched and stays unknown. No Ghent interpretative note or derogating provision appears in the archived text of art. 35.","LR5 improvement 2026-12-15: split from the compound record lk-93286b32-1176-41db-aac3-28ccd3a8aab5, which blind Opus initial reviews (run-lr5-opus-w6-5aed-a and -b, package lp-5aed5e84c740c0fc6295e401) found bundled separate rules with different triggers; this successor states art. 35 (significant changes during execution) only; the execution term of art. 41 is in lk-0f453106-66f7-43a4-b70f-4da9ad8a42c9. Quotations re-checked against the archived PDF extraction. The original keeps its text and history.","For Flie: an office note on a Ghent work order could record that a change was agreed with the City (who, when); Flie decides nothing about whether a change is significant.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-93286b32-1176-41db-aac3-28ccd3a8aab5","evidenceIds":["e3"],"note":"Atomic successor: art. 35 (significant changes need the City's agreement; road-safety changes reported directly)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e9"],"note":"Art. 69 of the Ghent infrastructure works regulation: in force from 1 April 2021, except chapter III (annual admission), on which this record does not rely. Permits given under the earlier regulation stay valid under its transitional rule. Later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0d710966-0c00-4a5b-813d-000249f9176f

- inputSha256: `060420c0ecd817df5f9e905e5a7fa2d39f21ae9dd97343d14fe5bd11bdc67926`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-f30c9f7623d98a431c8ad1e4 (context), ghent-infrastructure-works-regulation-2021/p-2423092d1cfc36ffc3be8a5e (cited), ghent-infrastructure-works-regulation-2021/p-171393f550d1f238da220974 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0d710966-0c00-4a5b-813d-000249f9176f","kind":"obligation","title":"Ghent NINF regulation, art. 30: the client of the works provides monetary penalties in its contract with the contractor for breaches of the working hours of art. 29 and the related activities such as site transport, undertakes to apply them to actual breaches and, at the City's request, must show that they were applied; the article does not say the penalty is per day","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-2423092d1cfc36ffc3be8a5e","quote":"Artikel 30. Overtreding van de afspraken over de uren voor uitvoering van de werken en over"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-2423092d1cfc36ffc3be8a5e","quote":"De opdrachtgever voorziet geldstraffen in haar contract met de aannemer voor overtredingen tegen"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-2423092d1cfc36ffc3be8a5e","quote":"de uren voor uitvoering van de werken en de daarmee verbonden activiteiten zoals werftransporten"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-2423092d1cfc36ffc3be8a5e","quote":"(art. 29). De opdrachtgever engageert zich om deze geldstraffen toe te passen bij effectieve"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-2423092d1cfc36ffc3be8a5e","quote":"overtredingen. Op vraag van de Stad Gent moet de opdrachtgever aantonen dat de geldstraffen zijn"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"De vergunningen voor nuts- en infrastructuurwerken verleend vóór de inwerkingtreding van dit"}],"actor":{"text":"The client (opdrachtgever) of utility or infrastructure works in Ghent, in its contract with the contractor.","evidenceIds":["e2"]},"action":{"text":"Stipulate penalties for breaches of the working-hours and site-transport arrangements, apply them to actual breaches and prove this on the City's request.","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"Trigger: breaches of the arrangements on working hours and linked activities such as site transport (art. 29).","evidenceIds":["e1","e3","e4"]},{"text":"Art. 30 does not say that the penalty is per day.","evidenceIds":["e2"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (annual authorisation), whose date the college of mayor and aldermen sets (art. 69).","evidenceIds":["e6"]},{"text":"Transitional rule (art. 69): permits for utility and infrastructure works granted before the regulation came into force remain valid unless a new decision is necessary.","evidenceIds":["e7"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Art. 30 also lets the City halt the works and impose or take nuisance measures at the client's cost; those City sanctions and the working hours of art. 29 are not stated here.","LR5 improvement 2026-12-15: split from the compound record lk-0fe14d8b-0acf-4175-b6b9-23524c64c44e, which blind Opus initial reviews (run-lr5-opus-w6-5aed-b, with -a noting the title error, package lp-5aed5e84c740c0fc6295e401) found bundled separate rules with different triggers; this successor states the art. 30 penalty clause (working hours and site transport) only; arts. 26.4, 34.3 and 41 are in lk-42f42834-9bef-4f37-bbb7-3eda2ac216fe, lk-d2bd44e8-8330-43c5-ad73-cf70c7dc41d3, lk-58dd5299-9084-49d6-baf4-a9c6faec4a85. Quotations re-checked against the archived PDF extraction. The original keeps its text and history.","For Flie: a contractor working for a utility company or other client in Ghent can expect such penalty clauses; Flie's dated time, work-order and photo records may help show compliance, but Flie computes no penalties.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-0fe14d8b-0acf-4175-b6b9-23524c64c44e","evidenceIds":["e2"],"note":"Atomic successor: art. 30 penalty clause for breaches of working hours and site transport."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e6"],"note":"Art. 69 of the Ghent infrastructure works regulation: in force from 1 April 2021, except chapter III (annual admission), on which this record does not rely. Permits given under the earlier regulation stay valid under its transitional rule. Later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0f453106-66f7-43a4-b70f-4da9ad8a42c9

- inputSha256: `33abe4f1ae47613b52fc3908d1afd6cc3c8e8ed384829d6c854871f806808bdd`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-953dbb5d48b889ab0c5b270a (context), ghent-infrastructure-works-regulation-2021/p-6de29d516c5dff88767ae988 (cited), ghent-infrastructure-works-regulation-2021/p-473262deed4be2bba04bb28b (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0f453106-66f7-43a4-b70f-4da9ad8a42c9","kind":"deadline","title":"Ghent NINF regulation, art. 41: in the signalling permit the City of Ghent may require the works to be carried out by a set date (within a reasonable term); the client may ask for consultation if it finds the term unreasonable and the City must consult; for works with the City as builder the execution terms of each partner-client are fixed at the execution coordination meeting with the contractor, and the contractor executes the works as quickly as possible and within the agreed term to limit the execution period and nuisance; if the term will not be met (for example force majeure) the client may always ask for consultation and the City decides whether the end date moves","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6de29d516c5dff88767ae988","quote":"Artikel 41. Termijn voor uitvoering van de werken"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6de29d516c5dff88767ae988","quote":"In de signalisatievergunning kan de Stad Gent verplichten dat de werken tegen een bepaalde datum"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6de29d516c5dff88767ae988","quote":"(binnen een redelijke termijn) worden uitgevoerd. De opdrachtgever kan overleg vragen als ze de"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6de29d516c5dff88767ae988","quote":"termijn niet redelijk vindt. De Stad Gent moet ingaan op de vraag tot overleg."},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6de29d516c5dff88767ae988","quote":"Bij een werk met de Stad Gent als bouwheer, worden de termijnen voor uitvoering voor elke partner-"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6de29d516c5dff88767ae988","quote":"opdrachtgever definitief afgesproken tijdens de coördinatievergadering over de uitvoering met de"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6de29d516c5dff88767ae988","quote":"aannemer. De aannemer voert zo snel mogelijk en binnen de afgesproken termijn de werken uit om"},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6de29d516c5dff88767ae988","quote":"de uitvoeringstermijn en de hinder te beperken."},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6de29d516c5dff88767ae988","quote":"Als blijkt dat de uitvoeringstermijn niet gehaald zal worden, dan kan de opdrachtgever steeds overleg"},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6de29d516c5dff88767ae988","quote":"vragen met de Stad Gent (bijvoorbeeld over gevallen van overmacht). De Stad Gent beslist over het"},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6de29d516c5dff88767ae988","quote":"al dan niet verschuiven van de einddatum."},{"id":"e12","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"},{"id":"e13","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"De vergunningen voor nuts- en infrastructuurwerken verleend vóór de inwerkingtreding van dit"}],"actor":{"text":"The client (opdrachtgever) of works in Ghent whose signalling permit sets an execution date and, for works with the City as builder, the contractor.","evidenceIds":["e3","e7"]},"action":{"text":"Have the works carried out by the date set in the signalling permit; where the City is builder, the contractor executes the works as quickly as possible and within the term agreed at the coordination meeting. The client's duty to meet a permit date follows from the City's power to impose it; art. 41 states the express execution duty only for the contractor.","evidenceIds":["e2","e7","e8"]},"conditions":[{"text":"The City may impose the end date in the signalling permit, within a reasonable term; art. 41 sets no category limitation.","evidenceIds":["e1","e2","e3"]},{"text":"The client may ask for consultation if it finds the term unreasonable, and the City must accept the request to consult.","evidenceIds":["e3","e4"]},{"text":"For works with the City of Ghent as builder, the execution terms for each partner-client are fixed definitively at the coordination meeting on execution with the contractor.","evidenceIds":["e5","e6"]}],"timing":[{"text":"If it appears the execution term will not be met, the client may always ask the City for consultation (for example on force majeure); the City decides whether the end date moves.","evidenceIds":["e9","e10","e11"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (annual authorisation), whose date the college of mayor and aldermen sets (art. 69).","evidenceIds":["e12"]},{"text":"Transitional rule (art. 69): permits for utility and infrastructure works granted before the regulation came into force remain valid unless a new decision is necessary.","evidenceIds":["e13"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Art. 41 also obliges the client to stipulate per-day penalties for exceeding the agreed term; that rule is stated in lk-58dd5299-9084-49d6-baf4-a9c6faec4a85. Art. 26 refers to art. 41 for discussing a significant extension of the works' duration with the City. What a 'reasonable term' is was not researched.","LR5 improvement 2026-12-15: split from the compound record lk-93286b32-1176-41db-aac3-28ccd3a8aab5, which blind Opus initial reviews (run-lr5-opus-w6-5aed-a and -b, package lp-5aed5e84c740c0fc6295e401) found bundled separate rules with different triggers; this successor states art. 41 (execution term) only, without the category 1 and 2 limitation of art. 35, which the original applied to both articles; the contractor's express duty in the second paragraph is now stated. Art. 35 is in lk-06b8670c-03ea-412a-96c5-414137cff710. Quotations re-checked against the archived PDF extraction. The original keeps its text and history.","For Flie: a Ghent work order could carry the permit's end date entered by the office, with planning views showing it; Flie decides nothing about extensions.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-93286b32-1176-41db-aac3-28ccd3a8aab5","evidenceIds":["e2"],"note":"Atomic successor: art. 41 (execution term set in the signalling permit or at the coordination meeting; consultation; City decides on extension)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e12"],"note":"Art. 69 of the Ghent infrastructure works regulation: in force from 1 April 2021, except chapter III (annual admission), on which this record does not rely. Permits given under the earlier regulation stay valid under its transitional rule. Later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-36d0d842-76b1-4126-86a3-c2c2d9b61050

- inputSha256: `3e947aa8d81b6bb470b12bea0e94045efb2a709a9f10a3c7b6ef2014a5b06754`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-473262deed4be2bba04bb28b (context), ghent-infrastructure-works-regulation-2021/p-3e61319e3e1fd3cf2be8774a (cited), ghent-infrastructure-works-regulation-2021/p-e7ee5e766185cffe91d25eb0 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-36d0d842-76b1-4126-86a3-c2c2d9b61050","kind":"deadline","title":"Ghent NINF regulation, art. 43 (provisional acceptance): for category 1 and 2 and specific works the client invites the City of Ghent to the provisional acceptance once the works are ready for acceptance (no visible defects after the last connections); if the City wants to attend it decides the date in consultation; the provisional acceptance is recorded in minutes and needs a signed agreement between the City and the client, and no City reaction within 2 weeks of the invitation counts as tacit agreement; if acceptance is refused, partial or with remarks, the client informs its contractor through the minutes of the remaining works and their planning, the defects are remedied within a term agreed with the City, failing which the City may act ex officio at the client's cost","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-3e61319e3e1fd3cf2be8774a","quote":"Voor werken van categorie 1 en 2 en specifieke werken nodigt de opdrachtgever de Stad Gent uit op"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-3e61319e3e1fd3cf2be8774a","quote":"de voorlopige oplevering op het moment dat de werken in staat van oplevering zijn (geen zichtbare"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-3e61319e3e1fd3cf2be8774a","quote":"gebreken meer na de laatste overkoppelingen) Als de Stad Gent aanwezig wil zijn, dan beslist de Stad"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-3e61319e3e1fd3cf2be8774a","quote":"Gent in overleg wanneer de voorlopige oplevering plaats vindt."},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-3e61319e3e1fd3cf2be8774a","quote":"De voorlopige oplevering wordt in een proces-verbaal opgesteld. Ze kan pas worden toegestaan als"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-3e61319e3e1fd3cf2be8774a","quote":"er een ondertekend akkoord (al dan niet met opmerkingen en afspraken rond de termijnen van"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-3e61319e3e1fd3cf2be8774a","quote":"uitvoering) is tussen de Stad Gent en de opdrachtgever. Als de Stad Gent niet binnen de 2 weken"},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-3e61319e3e1fd3cf2be8774a","quote":"gereageerd heeft op de uitnodiging voor de voorlopige oplevering, dan geldt dit als stilzwijgend"},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-3e61319e3e1fd3cf2be8774a","quote":"Als de voorlopige oplevering wordt geweigerd of slechts gedeeltelijk wordt toegekend of"},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-3e61319e3e1fd3cf2be8774a","quote":"opmerkingen bevat, dan stelt de opdrachtgever zijn aannemer hiervan in kennis via het proces-"},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-3e61319e3e1fd3cf2be8774a","quote":"verbaal, met vermelding van de nog uit te voeren werken, hoe gering ook, evenals van de planning"},{"id":"e12","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-3e61319e3e1fd3cf2be8774a","quote":"opmerkingen herstellen of oplossen binnen een termijn vastgelegd in overleg met de Stad Gent."},{"id":"e13","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-3e61319e3e1fd3cf2be8774a","quote":"Zoniet kan de Stad Gent maatregelen van ambtswege nemen en de kosten (inclusief administratieve"},{"id":"e14","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"},{"id":"e15","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"De vergunningen voor nuts- en infrastructuurwerken verleend vóór de inwerkingtreding van dit"}],"actor":{"text":"The client (opdrachtgever) of category 1 or 2 works or specific works in Ghent, and through it its contractor.","evidenceIds":["e1","e10"]},"action":{"text":"Invite the City to the provisional acceptance, record it in minutes with a signed agreement, and on refusal or remarks inform the contractor and remedy within the agreed term.","evidenceIds":["e1","e5","e10","e12"]},"conditions":[{"text":"Scope: category 1 and 2 works and specific works.","evidenceIds":["e1"]},{"text":"The invitation is sent when the works are ready for acceptance (no visible defects after the last connections); if the City wants to attend, it decides in consultation when the acceptance takes place.","evidenceIds":["e2","e3","e4"]},{"text":"The provisional acceptance is recorded in minutes and can only be granted with a signed agreement (with or without remarks and arrangements on execution terms) between the City and the client.","evidenceIds":["e5","e6","e7"]},{"text":"If the provisional acceptance is refused, granted only in part or contains remarks, the client informs its contractor through the minutes, stating the remaining works, however minor, and the planning for carrying them out.","evidenceIds":["e9","e10","e11"]},{"text":"The utility company or client remedies the defects and remarks within a term set in consultation with the City; otherwise the City may take measures ex officio and recover the costs (including administrative and staff costs) from the utility company or client.","evidenceIds":["e12","e13"]}],"timing":[{"text":"No City reaction within 2 weeks of the invitation to provisional acceptance counts as tacit agreement.","evidenceIds":["e7","e8"]},{"text":"Defects and remarks are remedied within a term set in consultation with the City.","evidenceIds":["e12"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (annual authorisation), whose date the college of mayor and aldermen sets (art. 69).","evidenceIds":["e14"]},{"text":"Transitional rule (art. 69): permits for utility and infrastructure works granted before the regulation came into force remain valid unless a new decision is necessary.","evidenceIds":["e15"]}],"quantities":[{"text":"2 weeks.","evidenceIds":["e7"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","The categories of works are defined in art. 50 (category 1: more than 50 m2 or 100 running metres opened, or a bore of more than 50 m; category 2: more than 3 m2 or 10 running metres opened, or a bore of more than 10 m up to 50 m, if not category 1; passages p-8d2ee2828bee1ad8d386320a and p-e99c37bf6ca6f947fc35e56d); the definition of specific works in art. 50 was not analysed here.","Art. 43 does not say whether or how provisional acceptance takes place for category 3 works or works outside its scope; that was not researched.","LR5 improvement 2026-12-15: split from the compound record lk-e0c3e9b5-0436-4135-9d36-bc5bde1cca36, which blind Opus initial reviews (run-lr5-opus-w6-5aed-a and -b, package lp-5aed5e84c740c0fc6295e401) found bundled separate rules with different triggers; this successor states art. 43 (provisional acceptance), adding the consequences of a refused, partial or qualified acceptance; arts. 42, 44 and 45 are in lk-9d302ff5-cd6b-4cbb-91a9-64dc2a0e6bbf, lk-95425184-4d2b-400d-8c96-aac83b372335, lk-4c6ac52d-e72c-4519-9c56-7578e4d948d0. Quotations re-checked against the archived PDF extraction. The original keeps its text and history.","For Flie: a Ghent work order could record the provisional acceptance date and any remaining works entered by the office; Flie decides nothing about acceptance.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-e0c3e9b5-0436-4135-9d36-bc5bde1cca36","evidenceIds":["e1"],"note":"Atomic successor: art. 43 (provisional acceptance, tacit agreement, consequences of refusal or remarks)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e14"],"note":"Art. 69 of the Ghent infrastructure works regulation: in force from 1 April 2021, except chapter III (annual admission), on which this record does not rely. Permits given under the earlier regulation stay valid under its transitional rule. Later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### fps-employment-basic-safety-training-faq p-7165c091619bc5cce97aaafc (cited by lk-f56552ca-f161-4618-8860-0bf92d5fadec)

```text
Zaakvoerders van een onderneming zijn niet onderworpen aan de basisveiligheidsopleiding, zodat
ook de vereiste van ervaring van 5 jaar tijdens de afgelopen 10 jaar, niet op hen van toepassing is. De
vereiste van basisveiligheidsopleiding en het vermoeden te beschikken over de kennis van deze
opleiding via ervaring geldt echter wel, wanneer deze zaakvoerders samen met hun werknemers op
de bouwplaats werken aan de realisatie van het bouwwerk.
Pagina 8 van 10
Versie 2/6/2026
BUITENLANDSE AANNEMERS
Hoe zal gecontroleerd worden of uit een EU lidstaat gedetacheerde werknemers of aannemers de
verplichtingen inzake de basisveiligheidsopleiding naleven?
De controle door de sociaal inspecteurs van TWW zal uitgevoerd worden op het niveau van de
bouwdirectie belast met de uitvoering en de aannemers. Er zal gecontroleerd worden of zij (als
contracterende aannemer) nagegaan hebben of hun (buitenlandse) aannemer/onderaannemer
voldoet aan de Belgische regelgeving (of gelijkwaardige regelgeving in het ‘thuisland’) inzake welzijn
op het werk, zo ook de regels inzake de basisveiligheidsopleiding. Dat is trouwens een bestaande
verplichting voor de bouwdirectie belast met de uitvoering of aannemers. Indien zij vaststellen dat de
aannemers/onderaannemers niet beantwoorden aan de reglementaire voorschriften, moeten zij hen
in toepassing van artikel 29, 1° van de welzijnswet weren.
Hoe kunnen buitenlanders hun ervaring bewijzen?
Op dezelfde wijze als Belgische aannemers cfr. Supra
```

### fps-employment-basic-safety-training-faq p-42bc7747c7a34cff8d201b53 (cited by lk-f56552ca-f161-4618-8860-0bf92d5fadec)

```text
CONTROLE, VERANTWOORDELIJKHEID EN SANCTIES
Wie is verantwoordelijk voor het feit dat de werknemers van een onderaannemer de
basisveiligheidsopleiding hebben gevolgd?
Het gaat hier om een gedeelde verantwoordelijkheid. Elke onderaannemer moet ervoor zorgen dat
zijn werknemers de basisveiligheidsopleiding hebben gevolgd. De aannemer die beroep doet op een
onderaannemer heeft in toepassing van artikel 29 van de welzijnswet de verplichting om na te gaan
of de onderaannemer waarop hij een beroep doet de regels in verband met de
basisveiligheidsopleiding naleeft. Indien hij vaststelt dat dit niet het geval is moet hij deze
onderaannemer weren.
Moet de veiligheidscoördinator nagaan of de werknemers of aannemers de
basisveiligheidsopleiding hebben gevolgd?
De veiligheidscoördinator heeft tot taak aan alle betrokken partijen advies te geven over de
preventiemaatregelen die op een bouwplaats van toepassing zijn. In het veiligheids- en
gezondheidsplan dat de beschrijving geeft van de te treffen preventiemaatregelen, kan de
veiligheidscoördinator de eis met betrekking tot de basisveiligheidsopleiding opnemen. Wanneer de
veiligheidscoördinator-verwezenlijking een werfbezoek uitvoert is het een goede praktijk dat hij ook
informeert naar de kennis van de werknemers en de zelfstandigen over het veilig en gezond werken
op een bouwplaats en dus de naleving van de verplichtingen inzake de basisveiligheidsopleiding.
Indien de veiligheidscoördinator vaststelt dat deze verplichting niet werd nagekomen dient hij de
zelfstandigen of werkgever van deze werknemers daarop te wijzen en, in geval van onderaanneming,
```

### fps-employment-basic-safety-training-faq p-3bec5926abdb9587a6974dd5 (context by lk-f56552ca-f161-4618-8860-0bf92d5fadec)

```text
ook de aannemer die op de onderaannemer een beroep heeft gedaan en de bouwdirectie belast met
de uitvoering.
Moeten de attesten waaruit blijkt dat de basisveiligheidsopleiding werd gevolgd aanwezig zijn op
de bouwplaats?
Dit wordt niet vereist door de wetgeving maar is een goede praktijk die de controle door de
inspectiediensten kan vereenvoudigen. Ook een voor de inspectie toegankelijke databank waarin
deze attesten zijn opgenomen kan een goede praktijk zijn.
Pagina 9 van 10
Versie 2/6/2026
Welke sancties kan een aannemer oplopen wanneer hij werknemers tewerkstelt of een beroep
doet op aannemers die de basisveiligheidsopleiding niet hebben gevolgd
```

### fps-employment-basic-safety-training-faq p-5233d09e7237b77d13f7fcd4 (context by lk-f56552ca-f161-4618-8860-0bf92d5fadec)

```text
art. 50bis, §2,1° van het KB TMB.
Bedrijfsinterne opleidingen die gebruik maken van het studiemateriaal van Woodwize rond
“basisveiligheid hout in het atelier en op tijdelijke of mobiele bouwplaatsen” worden slechts
gelijkgesteld voor zover de werkgever gecertificeerd is volgens een kwaliteitsmanagementsnorm,
zoals de ISO 9001 (zie hierboven).
ZELFSTANDIGEN EN ERVARING
Hoe kan een zelfstandige zijn ervaring bewijzen?
Een zelfstandige kan door middel van zijn inschrijving in de kruispuntbank van de ondernemingen of
de inschrijving bij het Rijksinstituut voor de Sociale Verzekeringen der Zelfstandigen een begin van
bewijs leveren van zijn ervaring. Uit de inschrijving in de KBO zal immers blijken wanneer hij zijn
activiteiten heeft aangevat. Hij zal dit begin van bewijs moeten aanvullen via de offertes, contracten
en facturen die betrekking hebben op door hem op bouwplaatsen uitgevoerde activiteiten.
Hoe kan een meewerkende vennoot zijn ervaring bewijzen?
Een meewerkende vennoot kan door middel van zijn inschrijving in de kruispuntbank van de
ondernemingen of de inschrijving bij het Rijksinstituut voor de Sociale Verzekeringen der
Zelfstandigen een begin van bewijs leveren van zijn ervaring. Uit de inschrijving in de KBO zal immers
blijken wanneer hij zijn activiteiten heeft aangevat. Hij zal dit begin van bewijs moeten aanvullen via
de offertes, contracten en facturen die betrekking hebben op door hem op bouwplaatsen
uitgevoerde activiteiten.
Geldt de ervaring van 5 jaar ook voor de zaakvoerders?
```

### fps-employment-basic-safety-training-faq p-f4083470bc92a996ea21bec1 (context by lk-f56552ca-f161-4618-8860-0bf92d5fadec)

```text
steeds de informatie ontvangen over de specifieke risico’s en preventiemaatregelen eigen aan de
bouwplaats waar hij wordt tewerkgesteld.
Kan de opleiding online gegeven worden en is zelfstudie mogelijk?
```

### fps-employment-basic-safety-training-faq p-f9c63edca8bf0522ed2c58ea (cited by lk-f56552ca-f161-4618-8860-0bf92d5fadec)

```text
Art. 50quater van het KB TMB bepaalt dat de aannemers ervoor zorgen dat de
basisveiligheidsopleiding wordt gevolgd bij organisatoren die een kwaliteitsborgingssysteem
toepassen.
In het PC 124 wordt geëist dat het gaat om een fysieke opleiding. Dit is verkieslijk, omdat een fysieke
opleiding beter kan inspelen op de specifieke behoeften van de deelnemers. Het is echter wel
mogelijk om de opleiding online te volgen, voor zover een deel van de opleiding bestaat uit fysieke
contacturen.
Moet het opleidingsprogramma dat via een CAO in andere paritaire comités wordt vastgelegd
gelijk zijn aan het opleidingsprogramma vastgesteld in het paritair comité 124?
Elk paritair comité kan door middel van een CAO vorm geven aan het concrete opleidingsprogramma.
Het is immers mogelijk dat in een ander paritair comité andere accenten moeten worden gelegd en
andere risico’s en preventiemaatregelen moeten aan bod komen dan deze vastgesteld in de CAO van
het PC 124. Wel moet dit programma beantwoorden aan de vijf doelstellingen die werden
opgenomen in artikel 50bis van het KB TMB en moet de opleiding tenminste 8 uur omvatten.
Hoe kan de basisveiligheidsopleiding gevolgd worden door werknemers die een vreemde taal
spreken bv. Russisch, Albanees, Chinees etc…?
De bouwdirectie belast met de uitvoering of de aannemer moeten erover waken dat de werknemers
van (buitenlandse) aannemers wel degelijk over de kennis beschikken die voorzien is in de
basisveiligheidsopleiding. Indien dat niet het geval is moeten zij de (buitenlandse) aannemer weren.
Het is de verantwoordelijkheid van elke aannemer om ervoor te zorgen dat zijn werknemers over de
```

### fps-employment-basic-safety-training-faq p-d8594a10ac16e820cd511150 (cited by lk-f56552ca-f161-4618-8860-0bf92d5fadec)

```text
kennis bedoeld in de basisveiligheidsopleiding beschikken, ook als deze werknemers een vreemde
taal spreken.
Pagina 5 van 10
Versie 2/6/2026
De bij Constructiv uitgewerkte basisveiligheidsopleiding is momenteel beschikbaar in 8 talen:
Nederlands, Frans, Duits, Engels, Pools, Roemeens, Russisch en Oekraïens.
Geldt hier ook een jaarlijkse bijscholingsplicht?
Een ritme of termijn wordt daar niet expliciet opgeplakt maar het KB bepaalt wel het volgende: “De
basisveiligheidsopleiding wordt op regelmatige tijdstippen herhaald, tenzij de werkgever kan
aantonen dat de kennis van de werknemers actueel blijft d.m.v. regelmatige of continue opleiding en
informatieverstrekking en door praktijkervaring”. Met andere woorden: een bedrijf dat zijn
werknemers regelmatig bijschoolt op het vlak van veiligheid (bv. via toolboxmeetings, een jaarlijkse
veiligheidsdag of hen bepaalde opleidingen laat volgen, hoeft de basisveiligheidsmodule op zich niet
per se te laten herhalen.
OPLEIDINGSINSTITUUT EN INTERNE OPLEIDING
Kunnen enkel de bij CAO opgerichte sectorale opleidingsinstituten de basisveiligheidsopleiding
verstrekken?
De opleiding kan verstrekt worden door elke instelling die een kwaliteitsborgingssysteem toepast en
daardoor aantoont dat de opleiding een hoog kwalitatief niveau heeft. Ze is niet voorbehouden aan
de sectorale vormingsinstellingen.
```

### fps-employment-basic-safety-training-faq p-ac1a001ed672470a87c056fc (context by lk-f56552ca-f161-4618-8860-0bf92d5fadec)

```text
Aan welke voorwaarden moet een opleidingscentrum voldoen, om de basisveiligheidsopleiding te
organiseren?
Het opleidingscentrum moet voor de organisatie van deze opleiding een kwaliteitsborgingssysteem
toepassen, waardoor het centrum kan aantonen dat de opleiding van een kwalitatief hoogstaand
niveau is. Dergelijk kwaliteitsborgingssysteem zal ook voorwaarden bevatten waaraan opleiders
moeten beantwoorden. In elk geval dienen deze opleiders vertrouwd te zijn met de regelgeving in
verband met tijdelijke of mobiele bouwplaatsen en de praktische toepassing ervan evenals met de
risico’s en preventiemaatregelen van toepassing op tijdelijke of mobiele bouwplaatsen. De
regelgeving voorziet enkel dat dergelijk kwaliteitsborgingssysteem moet worden toegepast, maar
voorziet noch in een certificering noch in een erkenning. De inhoud van de cursus moet ook niet
gevalideerd worden door de overheid of een andere instantie.
Kan de basisveiligheidsopleiding in de onderneming zelf worden gevolgd?
Het KB tijdelijke of mobiele bouwplaatsen maakt geen onderscheid tussen bouwplaatsen met
verplichte veiligheidscoördinatie en deze zonder coördinatie zoals in de CAO van PC 124 wordt
voorzien. Dit betekent dat de opleiding steeds dient gevolgd te worden bij een extern
opleidingsinstituut. Een bedrijfsinterne opleiding is slechts mogelijk voor zover de werkgever
gecertificeerd is volgens een kwaliteitsmanagementsnorm, zoals de ISO 9001.
Pagina 6 van 10
Versie 2/6/2026
GELIJKGESTELDE OPLEIDINGEN
```

### welfare-act-1996 p-4088651546a9d9667f4643df (context by lk-f56552ca-f161-4618-8860-0bf92d5fadec)

```text
Art. 28. Indien de bouwdirectie belast met de uitvoering, de aannemer of de onderaannemer voor de uitvoering van bepaalde werkzaamheden een beroep doen op zelfstandigen, zien zij erop toe dat deze zelfstandigen alle maatregelen vastgesteld ter uitvoering van de artikelen 23, 5° en 24 naleven.
De zelfstandigen zijn ertoe gehouden mee te werken aan de toepassing van de krachtens de artikelen 23, 5° en 24 vastgestelde maatregelen.
```

### welfare-act-1996 p-8aed54635b7f81528392c265 (cited by lk-f56552ca-f161-4618-8860-0bf92d5fadec)

```text
Art. 29. Met het oog op de toepassing van de bepalingen van de artikelen 25, 26, 27 en 28 hebben, naargelang van het geval, de bouwdirectie belast met de uitvoering, de aannemer of de onderaannemer inzonderheid de volgende verplichtingen :
1° de aannemer, onderaannemer of zelfstandige te weren van wie zij kunnen weten dat hij de verplichtingen opgelegd door deze wet en de uitvoeringsbesluiten ervan niet naleeft;
2° met de aannemer, onderaannemer of zelfstandige een overeenkomst te sluiten waarin inzonderheid de volgende bedingen zijn opgenomen :
a) de aannemer, de onderaannemer of de zelfstandige verbindt er zich toe zijn verplichtingen inzake veiligheid en gezondheid op tijdelijke of mobiele bouwplaatsen na te leven;
b) indien de aannemer, de onderaannemer of de zelfstandige zijn onder a) bedoelde verplichtingen niet of gebrekkig nakomt, kan de bouwdirectie belast met de uitvoering of de aannemer zelf de nodige maatregelen inzake veiligheid en gezondheid op tijdelijke of mobiele bouwplaatsen treffen, in de bij de overeenkomst bepaalde gevallen, op kosten van de persoon die in gebreke is gebleven;
3° ingeval de aannemer, de onderaannemer of de zelfstandige de verplichtingen inzake veiligheid en gezondheid op tijdelijke of mobiele bouwplaatsen niet of gebrekkig naleeft, na ingebrekestelling van deze aannemer, onderaannemer of zelfstandige, zelf de nodige maatregelen te nemen.
```

### welfare-act-1996 p-e8f95c7194d40eae7e49cb27 (context by lk-f56552ca-f161-4618-8860-0bf92d5fadec)

```text
Art. 30.[1 ...]1
----------
(1)<Opgeheven bij W 2009-05-06/03, art. 52, 019; Inwerkingtreding : 29-05-2009>
```

### royal-decree-2001-01-25 p-b9ec8569322046c04afae798 (context by lk-f56552ca-f161-4618-8860-0bf92d5fadec)

```text
Art. 50sexies. [1 Teneinde hun eigen welzijn op het werk alsook dat van de andere op de tijdelijke of mobiele
bouwplaats aanwezige personen te vrijwaren, volgen de zelfstandigen en de werkgevers, die zelf een
beroepsactiviteit op de bouwplaats uitoefenen, eveneens de in artikel 50bis bedoelde basisveiligheidsopleiding en
kunnen zij op elk ogenblik aantonen dat de door hen gevolgde opleiding beantwoordt aan de in artikel 50bis, § 1,
derde lid, beoogde doelstellingen.
De vermoedens bedoeld in artikel 50bis, § 2 zijn eveneens van toepassing op de zelfstandigen.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-7aa60028a47ea8f1f503c0e7 (cited by lk-f56552ca-f161-4618-8860-0bf92d5fadec)

```text
Art. 50septies. [1 De verplichtingen met betrekking tot de basisveiligheidsopleiding bedoeld in artikel 50bis, § 1
tot § 3 en artikel 50sexies zijn niet van toepassing op de volgende personen die kunnen aantonen dat er wordt
voldaan aan vergelijkbare voorwaarden inzake de basisveiligheidsopleiding voor veilig en gezond werken op
tijdelijke of mobiele bouwplaatsen vastgesteld in een andere lidstaat van de Europese Unie:
1° de werkgevers die gevestigd zijn in een andere lidstaat van de Europese Unie ten aanzien van hun
werknemers;
2° de werkgevers die gevestigd zijn in een andere lidstaat van de Europese Unie en die zelf een
beroepsactiviteit op de bouwplaats uitoefenen;
3° de zelfstandigen die gevestigd zijn in een andere lidstaat van de Europese Unie.
Indien werkgevers die zelf een beroepsactiviteit op de bouwplaats uitoefenen, werknemers van werkgevers of
zelfstandigen die gevestigd zijn in een andere lidstaat van de Europese Unie er voor kiezen, geheel of gedeeltelijk,
Pagina 17 van 37 Copyright Belgisch S taatsblad 18-04-2023
een basisveiligheidsopleiding te volgen die georganiseerd wordt door een in artikel 50quinquies, derde lid
bedoelde vormingsinstelling worden zij bij de toepassing van de bepalingen vastgesteld in een collectieve
arbeidsovereenkomst, zoals bedoeld in artikel 50quinquies, op dezelfde wijze behandeld als de Belgische
werkgever, werknemers en zelfstandigen.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-690f0c25662182ebc683aafa (context by lk-f56552ca-f161-4618-8860-0bf92d5fadec)

```text
Art. 51. In geval van gelijktijdige of achtereenvolgende aanwezigheid op eenzelfde bouwplaats van minstens
twee aannemers, met inbegrip van de zelfstandigen, moeten deze samenwerken bij de uitvoering van de
maatregelen inzake het welzijn van de werknemers bij de uitvoering van hun werk.
Rekening houdend met de aard van de activiteiten, coördineren de aannemers hun optreden met het oog op de
voorkoming van en de bescherming tegen beroepsrisico's.
Wanneer het gaat om werkgevers moeten deze hun respectievelijke werknemers en hun vertegenwoordigers
over deze risico's en de preventiemaatregelen inlichten.
```

### royal-decree-2001-01-25 p-c991d05c6ff8dd53b9f60246 (context by lk-f56552ca-f161-4618-8860-0bf92d5fadec)

```text
§ 3. De in § 1 bedoelde opleiding wordt aan de werknemer verstrekt, indien mogelijk vooraleer de
werkzaamheden op de tijdelijke of mobiele bouwplaats aan te vatten, en in elk geval, binnen een termijn van één
maand nadat deze werknemer de werkzaamheden heeft aangevat.
De basisveiligheidsopleiding wordt op regelmatige tijdstippen herhaald, tenzij de werkgever kan aantonen dat de
kennis van de werknemers actueel blijft, door middel van regelmatige of continue opleiding en
informatieverstrekking, en door praktijkervaring.
```

### royal-decree-2001-01-25 p-7d9f59110285e28a51b491d7 (cited by lk-f56552ca-f161-4618-8860-0bf92d5fadec)

```text
§ 4. In elk geval zorgt de werkgever ervoor dat de werknemers, voorafgaand aan de tewerkstelling op de
bouwplaats, de nodige informatie over de risico's en preventiemaatregelen verbonden aan het werken op een
tijdelijke of mobiele bouwplaats hebben ontvangen en kan hij aantonen dat de werknemers deze informatie wel
degelijk hebben ontvangen en begrepen.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-17981b81b30bf843149fd866 (context by lk-f56552ca-f161-4618-8860-0bf92d5fadec)

```text
Art. 50ter. [1 De bepaling van artikel 50bis doet geen afbreuk aan de strengere regels of praktijken die van
toepassing zijn:
1° in een bepaalde sector of onderneming;
2° op de werknemers van een opdrachtgever die werkzaamheden verrichten op een tijdelijke of mobiele
bouwplaats die zich bevindt in de inrichting van de opdrachtgever.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### fps-employment-internal-prevention-service-models p-343bd386996623d75b888d39 (context by lk-6bd215b1-c2a3-4168-9ee2-faa112fb379f)

```text
Structuur
```

### fps-employment-internal-prevention-service-models p-c1417fed987003a33219b35c (cited by lk-6bd215b1-c2a3-4168-9ee2-faa112fb379f)

```text
De structuur van de interne dienst in de privésector
De structuur kan in de privésector als volgt schematisch worden voorgesteld:
één werkgever zonder comité en met minder dan twintig werknemers = één dienst met minimum één preventieadviseur. Deze persoon is in principe een werknemer verbonden met een arbeidsovereenkomst. In dit geval mag de werkgever ook zelf de functie van preventieadviseur vervullen;
één werkgever zonder comité met meer dan twintig werknemers = één dienst met minimum één preventieadviseur. Deze persoon is steeds een werknemer verbonden met een arbeidsovereenkomst. Indien er meerdere preventieadviseurs zijn, wordt één van hen belast met de leiding van de dienst;
één werkgever met één comité = één dienst met minimum één preventieadviseur. Indien er meerdere preventieadviseurs zijn, wordt één van hen belast met de leiding van de dienst;
één werkgever met verschillende comités = één dienst met een afdeling per comité. Er is ten minste één preventieadviseur per afdeling en één voor het geheel. Een werkgever met twee comités, bijvoorbeeld, moet een dienst oprichten met twee afdelingen. Aan het hoofd van elke afdeling staat een preventieadviseur, die ook in deze afdeling tewerkgesteld is. Eenzelfde preventieadviseur kan niet de leiding hebben van twee verschillende afdelingen. Er moet ook een preventieadviseur worden aangeduid die de leiding heeft van de interne dienst in haar geheel: in welke mate eenzelfde preventieadviseur de leiding kan hebben van het geheel en van een afdeling van de interne dienst, hangt af van de concrete situatie binnen de onderneming, en dit mag in geen geval de werking van de interne dienst in het gedrang brengen. Het is dus eventueel mogelijk dat eenzelfde preventieadviseur de leiding op zich neemt van de interne dienst als geheel en van één van de afdelingen ervan, op voorwaarde dat hij ook effectief in deze afdeling is tewerkgesteld;
indien voor verschillende werkgevers één comité wordt opgericht omdat ze één technische bedrijfseenheid vormen = één dienst met minimum één preventieadviseur. Indien er meer dan één preventieadviseur is, wordt één van hen belast met de leiding van de dienst.
De organisatie van de afdelingen zelf wordt overgelaten aan de vrije keuze van de werkgever, in functie van de opdrachten die moeten worden vervuld. Is er in een afdeling meer dan één preventieadviseur, dan wordt één van hen belast met de leiding van de afdeling.
```

### fps-employment-internal-prevention-service-models p-8271ac4bc72458f48be1438a (context by lk-6bd215b1-c2a3-4168-9ee2-faa112fb379f, lk-e68b9f45-1fad-476c-b4b4-4363c182b943)

```text
De structuur van de interne dienst in de openbare sector
Indien het syndicaal statuut van de wet van 19 december 1974 van toepassing is gelden de volgende regels:
verschillende hoog overlegcomités met één overheidsdienst = één interne dienst per hoog overlegcomité, zoals bijvoorbeeld in het onderwijs;
één hoog overlegcomité met één overheidsdienst = één interne dienst;
één hoog overlegcomité met verschillende overheidsdiensten = één interne dienst per overheidsdienst;
één overheidsdienst met basisoverlegcomités voor ten minste 50 personeelsleden = één interne dienst met eventueel afdelingen.
Indien een ander syndicaal statuut dat voorziet in maatregelen betreffende veiligheid en gezondheid, van toepassing is, gelden de volgende regels:
één overheidsdienst = één interne dienst;
één overheidsdienst met verschillende overlegorganen elk voor ten minste 50 werknemers = één interne dienst met eventueel afdelingen.
Indien er geen syndicaal statuut is, of indien het syndicaal statuut niet voorziet in maatregelen betreffende veiligheid en gezondheid, geldt dezelfde regeling als voor de privésector.
```

### fps-employment-internal-prevention-service-models p-4ca01e2aafdc11f17a4ee43f (context by lk-6bd215b1-c2a3-4168-9ee2-faa112fb379f, lk-ee82e5af-d0e1-4174-8186-4e53d83d8099)

```text
Het principe dat de preventieadviseur tot het personeel van de werkgever behoort
Dit principe wordt nader uitgewerkt bij de bespreking van de rechtspositie van de preventieadviseur (zie "De preventieadviseur" en "Statuut van de preventieadviseur").
```

### fps-employment-internal-prevention-service-models p-57285b082a58b1d144fba215 (cited by lk-6bd215b1-c2a3-4168-9ee2-faa112fb379f)

```text
Het principe van de leiding van de interne dienst
Is er in de interne dienst meer dan één preventieadviseur, dan wordt één van hen belast met de leiding van de dienst. Zijn er binnen de dienst afdelingen opgericht en is er in een afdeling meer dan één preventieadviseur, dan wordt één van hen belast met de leiding van de afdeling.
Het principe van de leiding van de dienst moet op een soepele wijze geïnterpreteerd worden en moet in overeenstemming met de specifieke organisatie van elke interne dienst worden uitgewerkt. Er kan immers vastgesteld worden dat een afdeling enerzijds structureel afhankelijk is van de centrale dienst. Deze afhankelijkheid slaat dan op de organisatie van de preventieactiviteiten die door de dienst worden uitgevoerd en waarbij er gestreefd moet worden naar een zekere eenheid van handelen. Anderzijds is een afdeling ook structureel afhankelijk van de technische bedrijfseenheid waarvoor zij is opgericht, o.a. door de contacten met het comité voor preventie en bescherming op het werk en door de eigenheid van de activiteit die door deze technische bedrijfseenheid wordt ontplooid (bijvoorbeeld administratieve taken of productietaken). Deze vorm van structurele afhankelijkheid kan tot gevolg hebben dat de afdeling in feite een grotere autonomie verwerft. Rekening houdend met deze verschuivingen binnen de beide vormen van structurele afhankelijkheid, die kunnen leiden tot bepaalde vormen van autonomie, kan de leiding van een dienst verschuiven van een strikt hiërarchische vorm naar een meer coördinerende rol. Ook de plaats van waaruit de dienst geleid wordt (maatschappelijke zetel versus exploitatiezetel) kan hierdoor worden bepaald.
De keuze van de persoon die wordt belast met de leiding van de dienst kan worden beïnvloed door de discipline die het meest relevant is in de multidisciplinaire aanpak.
```

### welfare-act-1996 p-9c0e9a50ba7e154d1a0df0e5 (context by lk-6bd215b1-c2a3-4168-9ee2-faa112fb379f, lk-ee82e5af-d0e1-4174-8186-4e53d83d8099)

```text
Art. 32vicies. [1 De met het toezicht belaste ambtenaar houdt het individueel dossier van het verzoek, met inbegrip van de documenten die de verklaringen bevatten van de personen die in het kader van een formele psychosociale interventie werden gehoord door de preventieadviseur, ter beschikking van het openbaar ministerie, voor zover deze personen in hun verklaring schriftelijk hebben toegestemd met deze overdracht.]1
----------
(1)<Ingevoegd bij W 2014-02-28/21, art. 29, 029; Inwerkingtreding : 01-09-2014>
HOOFDSTUK VI. - Preventie- en beschermingsdiensten.
Afdeling 1. - Algemene bepalingen.
```

### welfare-act-1996 p-dbb0806c816e7f7bc59102f2 (cited by lk-6bd215b1-c2a3-4168-9ee2-faa112fb379f, lk-ee82e5af-d0e1-4174-8186-4e53d83d8099)

```text
Art. 33.§ 1. Elke werkgever is verplicht een Interne Dienst voor Preventie en Bescherming op het werk op te richten.
Daartoe beschikt iedere werkgever over tenminste één preventieadviseur.
In de ondernemingen met minder dan twintig werknemers mag de werkgever zelf de functie van preventieadviseur vervullen.
Deze dienst staat de werkgever en de werknemers bij in de toepassing van de in de artikelen [1 4 tot 32vicies]1 bedoelde maatregelen, die betrekking hebben op het welzijn van de werknemers bij de uitvoering van hun werk.
§ 2. Indien de in § 1 bedoelde interne dienst niet alle opdrachten die hem krachtens deze wet en de uitvoeringsbesluiten zijn toevertrouwd zelf kan uitvoeren, moet de werkgever aanvullend een beroep doen op een erkende externe dienst voor preventie en bescherming op het werk.
§ 3. De Koning bepaalt de nadere regelen betreffende de werking, de vereiste bekwaamheden en de opdrachten van de Interne Dienst voor Preventie en Bescherming op het werk.
----------
(1)<W 2014-02-28/21, art. 30, 029; Inwerkingtreding : 01-09-2014>
Afdeling 2. - Specifieke bepalingen betreffende de Interne Dienst voor Preventie en Bescherming op het werk.
```

### welfare-act-1996 p-665a81faea33e9a971827e2f (context by lk-6bd215b1-c2a3-4168-9ee2-faa112fb379f, lk-ee82e5af-d0e1-4174-8186-4e53d83d8099)

```text
Art. 34. Voor de toepassing van deze afdeling worden de technische bedrijfseenheid en de juridische entiteit bepaald overeenkomstig de artikelen 49 en 50.
```

### welfare-act-1996 p-19dba27fa8bfc72eee4288d5 (context by lk-6bd215b1-c2a3-4168-9ee2-faa112fb379f, lk-ee82e5af-d0e1-4174-8186-4e53d83d8099)

```text
Art. 36. § 1. In de overheidsdiensten die onderworpen zijn aan de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel wordt één Dienst opgericht voor elk gebied van een hoog overlegcomité.
Indien evenwel onder het gebied van één hoog overlegcomité verschillende ministeries of publiekrechtelijke rechtspersonen vallen, wordt voor elk ministerie of voor elke publiekrechtelijke rechtspersoon een Dienst opgericht.
Ingeval er ten minste vijftig personeelsleden tewerkgesteld zijn in de overheidsdiensten die het gebied van een basisoverlegcomité vormen, kan de in het eerste lid bedoelde dienst uit afdelingen bestaan per basisoverlegcomité.
§ 2. In de overheidsdiensten die niet onderworpen zijn aan de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel maar waarop wettelijke of reglementaire bepalingen van toepassing zijn die hun syndicaal statuut vaststellen en die in maatregelen betreffende overleg inzake veiligheid, gezondheid en verfraaiing van de werkplaatsen voorzien, wordt voor elke overheidsdienst één interne dienst opgericht.
Deze dienst kan bestaan uit afdelingen, wanneer meerdere organen zijn opgericht die bevoegd zijn voor overleg inzake veiligheid en gezondheid, op voorwaarde dat elk orgaan ten minste vijftig personen betreft.
§ 3. In afwijking van dit artikel, is artikel 35 van toepassing op de overheidsdiensten waarvan het personeel niet onderworpen is aan wettelijke of reglementaire bepalingen die hun syndicaal statuut vaststellen en die niet in maatregelen betreffende overleg inzake veiligheid, gezondheid en verfraaiing van de werkplaatsen voorzien.
```

### welfare-act-1996 p-af04955c32c5cc1055562f13 (cited by lk-6bd215b1-c2a3-4168-9ee2-faa112fb379f, lk-ee82e5af-d0e1-4174-8186-4e53d83d8099)

```text
Art. 37. De Dienst telt één of meer preventieadviseurs. Is er in de Dienst meer dan één preventieadviseur, dan wordt één van hen belast met de leiding van de Dienst. Indien de Dienst uit afdelingen bestaat, overeenkomstig artikel 35, § 3, of artikel 36, § 1, derde lid, en § 2, tweede lid, dan wordt voor de Dienst als geheel en per afdeling minstens één preventieadviseur aangesteld. Is er in een afdeling meer dan één preventieadviseur dan wordt één van hen belast met de leiding van de afdeling.
```

### welfare-act-1996 p-6a2a9a2fe3d055374500d2b0 (cited by lk-6bd215b1-c2a3-4168-9ee2-faa112fb379f, lk-ee82e5af-d0e1-4174-8186-4e53d83d8099)

```text
Art. 38. <W 1998-02-13/32, art. 52, 002; Inwerkingtreding : 01-03-1998> § 1. De Koning kan de voorwaarden en de nadere regelen bepalen volgens welke een werkgever of een groep van werkgevers toegestaan kan worden een gemeenschappelijke Dienst voor Preventie en Bescherming op het werk op te richten.
§ 2. De Koning kan een werkgever of een groep van werkgevers machtigen een gemeenschappelijke Dienst op te richten. In voorkomend geval bepaalt Hij de bevoegdheid, de samenstelling en de werkwijze ervan.
```

### fps-employment-internal-prevention-service-models p-3f7da4f0f49c8fdb77ba15e2 (cited by lk-e68b9f45-1fad-476c-b4b4-4363c182b943)

```text
Opdrachten en taken
De werkgevers worden ondergebracht in vier groepen (A, B, C en D) naargelang het aantal werknemers dat zij tewerkstellen en de aard van het risico waaraan werknemers zijn blootgesteld. Als de onderneming verschillende activiteiten heeft die niet allemaal hetzelfde risiconiveau hebben, geldt dat de indeling wordt gebaseerd op de activiteit(en) met het hoogste risico, rekening houdend met het totaal aantal aan die activiteit(en) blootgestelde werknemers. De overgang naar een andere groep kan echter ook het gevolg zijn van het totaal aantal in de onderneming tewerkgestelde werknemers, van zodra bepaalde grenzen (1000, 200) worden bereikt.
Groep A omvat de werkgevers die in totaal meer dan 1000 werknemers tewerkstellen. Dit aantal wordt verminderd tot 500, 200 of zelfs 50, als het aantal werknemers die bepaalde risicovolle activiteiten verrichten, deze grens bereikt (bv. 500 werknemers voor de industrie voor waterwinning, -zuivering en -distributie; 200 werknemers voor de bouwnijverheid; 50 werknemers voor de petrochemische industrie);
Groep B omvat de werkgevers die in totaal tussen de 200 en de 1000 werknemers tewerkstellen. Dit aantal wordt verminderd tot 100; 50 of zelfs 20, als het aantal werknemers die bepaalde risicovolle activiteiten verrichten, een bepaalde grens bereikt (bv. 100 werknemers voor de industrie voor winning, reiniging en distributie van water; 50 werknemers voor de bouwnijverheid; 20 werknemers voor de petrochemische industrie);
Groep C omvat de werkgevers die minder dan 200 werknemers tewerkstellen die geen specifieke risico's hebben;
Groep D omvat de werkgevers die minder dan 20 werknemers tewerkstellen en waar de werkgever zelf de functie van preventieadviseur vervult.
De opdeling in groepen is van belang voor de vaststelling van de basisopdrachten die steeds uitgevoerd moeten worden door de interne dienst alsook voor de bepaling van de aanvullende opleiding van de preventieadviseur die al dan niet belast is met de leiding van de interne dienst.
De opdrachten van de interne dienst bestaan in advies geven betreffende:
de medewerking aan de identificatie van de gevaren en het geven van advies over de risicoanalyse, het globaal preventieplan en het jaaractieplan;
deelnemen aan het onderzoek naar de oorzaken van de arbeidsongevallen;
het geven van advies over de verschillende thema's die betrekking hebben op de hele codex over het welzijn op het werk, met inbegrip van het werken met derden;
het geven van advies over het opstellen van instructies, over informatie, onthaal en vorming van de werknemers;
het ter beschikking staan van de aanwezige personen in de onderneming voor alle vragen met betrekking tot de toepassing van de wetgeving;
meewerken aan de toepassing van de maatregelen die genomen moeten worden bij ernstig en onmiddellijk gevaar, de uitwerking van de interne noodprocedures en de organisatie van de eerste hulp.
Naast de voornoemde opdrachten hebben de preventieadviseurs-arbeidsartsen exclusieve opdrachten:
het onderzoek van de wisselwerking tussen de mens en de arbeid, en het onderzoek naar de harmonisering van beide;
het gezondheidstoezicht verzekeren;
toezicht houden op de organisatie van de eerste hulp en de dringende verzorging.
Deze opdrachten resulteren in een aantal concrete taken, namelijk activiteiten die uitgevoerd moeten worden om de opdrachten te vervullen, zoals:
de uitvoering van het onderzoek van de arbeidsplaatsen en werkposten, op eigen initiatief, op verzoek van de werkgever, de werknemers of het comité;
```

### fps-employment-internal-prevention-service-models p-4300126222e37ff993f940b6 (context by lk-e68b9f45-1fad-476c-b4b4-4363c182b943)

```text
ten minste één maal per jaar een grondig onderzoek verrichten van de arbeidsplaatsen en van de werkposten,
onderzoeken doen naar de arbeidsongevallen en incidenten, alsook alle andere onderzoeksdaden verrichten die als relevant worden beschouwd voor de verbetering van het welzijn van de werknemers;
analyses en controles uitvoeren of laten uitvoeren;
kennis nemen van de fabricageprocédés, werkmethodes, arbeidsprocessen en de andere elementen van de arbeidsorganisatie en ze onderzoeken, zodat maatregelen ter vermindering van de risico's kunnen worden voorgesteld;
bijhouden van de documentatie betreffende de wetgeving, de voorgeschreven documenten, de inventaris van bepaalde toestellen en machines, gevaarlijke stoffen en mengsels, en emissiepunten met betrekking tot de lucht- en waterverontreiniging;
het opstellen van de maandverslagen, driemaandelijkse verslagen, jaarverslagen en arbeidsongevallensteekkaarten waarvan de modellen terug te vinden zijn onder het tabblad Documentatie > Procedures en formulieren;
follow-up van de klassieke procedure inzake "preventiebeleid";
bijhouden van de mededelingen aan de overheid.
De preventieadviseurs-arbeidsartsen moeten erop toezien dat de werknemers de eerste hulp krijgen en ze moeten aangifte van beroepsziekten doen.
Deze opdrachten en taken kunnen uitgevoerd worden door zowel de interne dienst als een externe dienst. Niettemin moeten bepaalde basistaken en -opdrachten steeds intern uitgevoerd worden. In groep A en B gaat het bijvoorbeeld om de risicoanalyse, de medewerking bij het onthaal van werknemers, de instructies en de opleiding. Wat de taken betreft, gaat het bijvoorbeeld om de procedure inzake aankoop van arbeidsmiddelen. Voor de werkgevers van groep C gaat het ook om bijvoorbeeld onderzoeken van de arbeidsplaatsen en taken in verband met de opmaak van verslagen.
Wanneer een werkgever geen departement voor gezondheidstoezicht heeft, worden de opdrachten ervan vervuld door een externe dienst.
De opdrachten met betrekking tot de risicoanalyse en bepaalde onderzoeken naar arbeidsongevallen moeten steeds uitgevoerd worden door een externe dienst bij de werkgevers van groep C, waar geen preventieadviseur met aanvullende opleiding aanwezig is en bij werkgevers van groep D.
In alle gevallen heeft de interne dienst een belangrijke coördinatieopdracht wanneer een beroep gedaan wordt op een externe dienst.
```

### wellbeing-at-work-code-2017 p-3efe93665db50b16e59e7454 (context by lk-e68b9f45-1fad-476c-b4b4-4363c182b943)

```text
Artikel II.1-1 Voor de toepassing van de bepalingen van deze titel wordt verstaan onder preventieadviseur : de preventieadviseur van de interne dienst, met uitsluiting van het administratief en medisch hulppersoneel (paramedisch personeel) en van de deskundigen met vaardigheden bedoeld in artikel II.1-13, derde lid, 3� en 4�.
```

### wellbeing-at-work-code-2017 p-a6f652a7a51d176f772a0374 (cited by lk-e68b9f45-1fad-476c-b4b4-4363c182b943)

```text
Art. II.1-2. � 1. Voor de toepassing van de bepalingen van deze titel worden de werkgevers in vier groepen ingedeeld.
Groep A bevat de werkgevers die meer dan 1.000 werknemers tewerkstellen.
Dit aantal werknemers wordt verminderd tot :
1� 500 voor de werkgevers van wie de onderneming behoort tot :
a) de industrie voor winning, reiniging en distributie van water;
b) de metaalverwerkende industrie, en de fijnmechanische en optische industrie, met uitzondering van de ondernemingen bedoeld in 2�, f), g), h) en i);
c) de andere be- en verwerkende industrie�n, met uitzondering van de ondernemingen bedoeld in 2�, j) en l);
2� 200 voor de werkgevers van wie de onderneming behoort tot :
a) de industrie voor productie en distributie van elektriciteit, gas, stoom en warm water;
b) de industrie voor vervaardiging en eerste verwerking van metalen;
c) de industrie voor vervaardiging van steen, cement, betonwaren, aardewerk, glas en dergelijke;
d) de chemische industrie, met uitzondering van de ondernemingen bedoeld in 3�, d) e) en f);
e) de kunstmatige en synthetische continugaren- en vezelindustrie;
f) de industrie voor vervaardiging van producten uit metaal;
g) de machinebouwnijverheid;
h) de industrie van de automobielbouw en de fabrieken van auto-onderdelen;
i) de overige transportmiddelenfabrieken;
j) de houtindustrie en de fabrieken van houten meubelen;
k) de bouwnijverheid;
l) de vleesverwerkende nijverheid;
```

### wellbeing-at-work-code-2017 p-42c791a6c365cf8cddaeafe4 (cited by lk-e68b9f45-1fad-476c-b4b4-4363c182b943)

```text
m) de menselijke gezondheidszorg;
n) het vervoer en opslag;
3� 50 voor de werkgevers van wie de onderneming behoort tot :
a) de industrie voor winning en vervaardiging van splijt- en kweekstoffen;
b) de cokesovenbedrijven;
c) de aardolie-industrie;
d) de chemische grondstoffenfabrieken;
e) de petro- en carbochemische industrie;
f) de industrie voor de vervaardiging van andere chemische producten met voornamelijk industri�le of agrarische toepassing.
Groep B omvat de werkgevers :
1� die tussen 200 en 1.000 werknemers tewerkstellen en die niet opgenomen zijn in groep A;
2� die tussen 100 en 200 werknemers tewerkstellen en van wie de onderneming behoort tot de bedrijfstakken bedoeld bij het derde lid, 1� ;
3� die tussen 50 en 200 werknemers tewerkstellen en van wie de onderneming behoort tot de bedrijfstakken bedoeld bij het derde lid, 2� ;
4� die tussen 20 en 50 werknemers tewerkstellen en van wie de onderneming behoort tot de bedrijfstakken bedoeld bij het derde lid, 3�.
Groep C omvat de werkgevers die minder dan 200 werknemers tewerkstellen en die niet zijn opgenomen in de groepen A en B.
Groep D omvat de werkgevers die minder dan 20 werknemers tewerkstellen en waar de werkgever zelf de functie van preventieadviseur vervult.
Indien een technische bedrijfseenheid, bedoeld in artikel 35, � 3 van de wet moet worden ingedeeld in ��n van de groepen bedoeld in deze paragraaf wordt de activiteit van de technische bedrijfseenheid in aanmerking genomen.
� 2. Het aantal werknemers wordt berekend door het aantal kalenderdagen waarop elke werknemer, gedurende een periode van de vier trimesters die elk trimester voorafgaan, ingeschreven is in het personeelsregister waarvan het bijhouden wordt opgelegd door het koninklijk besluit nr. 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten, of in elk ander document dat hiertoe bijgehouden wordt indien de werkgever aan de bepalingen van genoemd koninklijk besluit niet onderworpen is, te delen door driehonderd vijfenzestig.
Wanneer het werkelijke uurrooster van een werknemer niet drie vierde bereikt van het uurrooster dat het zijne zou zijn geweest indien hij voltijds tewerkgesteld was, wordt het aantal kalenderdagen waarop hij in het personeelsregister werd ingeschreven tijdens de in het eerste lid bedoelde periode gedeeld door twee.
Het aantal gelijkgestelde personen bedoeld in artikel 2, � 1, tweede lid, 1�, b) tot e) van de wet wordt berekend door het aantal uren waarop zij arbeid, stage of een vorm van arbeid verrichten tijdens een periode van vier trimesters die elk trimester voorafgaat, te delen door duizend zevenhonderd vijftig.
```

### wellbeing-at-work-code-2017 p-08684a2605397fb155124b6a (context by lk-e68b9f45-1fad-476c-b4b4-4363c182b943)

```text
HOOFDSTUK II. - De opdrachten van de interne dienst
```

### wellbeing-at-work-code-2017 p-f708e3f8567fb96ca0372518 (context by lk-e68b9f45-1fad-476c-b4b4-4363c182b943)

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
Dossiernummer : 2017042827
Naar boven
Naar boven
```

### wellbeing-at-work-code-2017 p-bb19f0c489db9f3087b57d4d (cited by lk-e68b9f45-1fad-476c-b4b4-4363c182b943)

```text
Titel
2017A10461
28 APRIL 2017. - Codex over het welzijn op het werk (2017)(NOTA : Raadpleging van vroegere versies vanaf 02-06-2017 en tekstbijwerking tot 03-06-2026)
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 2 juni 2017
Nummer: 2017A10461
bladzijde: 60905
Dossiernummer: 2017-04-28/27
Inwerkingtreding : 12 juni 2017
33 gearchiveerde versies
24 uitvoeringbesluiten
```

### wellbeing-at-work-code-2017 p-27b0bec4def42d8a7cd9b9e0 (context by lk-e68b9f45-1fad-476c-b4b4-4363c182b943)

```text
Inhoudstafel
BOEK I. - ALGEMENE BEGINSELEN
TITEL 1. - INLEIDENDE BEPALINGEN
HOOFDSTUK I. - Oorsprong van de bepalingen
```

### fps-employment-internal-prevention-service-models p-ab675dc9057c9c005b2eacf4 (context by lk-ee82e5af-d0e1-4174-8186-4e53d83d8099)

```text
Principes
```

### fps-employment-internal-prevention-service-models p-a29c377e5d78ef401b7ed96a (cited by lk-ee82e5af-d0e1-4174-8186-4e53d83d8099)

```text
Het principe van de enige dienst
Elke onderneming of instelling moet een eigen interne dienst voor preventie en bescherming op het werk oprichten. Deze dienst moet de werkgever, de leden van de hiërarchische lijn en de werknemers bijstaan bij de toepassing van de regelgeving inzake het welzijn van de werknemers. Het gaat hier om de eerste-lijnspreventie, waarbij gestreefd wordt naar een multidisciplinaire benadering van de problemen. De vroegere bedrijfsgeneeskundige dienst werd opgenomen in de interne dienst onder de vorm van een departement belast met het geneeskundig toezicht.
```

### fps-employment-internal-prevention-service-models p-d2414bb8ef83a297e808b92c (cited by lk-ee82e5af-d0e1-4174-8186-4e53d83d8099)

```text
Het principe van de dienst op het hoogste niveau, maar met een relatie met de overlegorganen
De structuur van de interne dienst wordt nader bepaald in de artikelen 34 tot 37 van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk. De interne dienst moet opgericht worden op het hoogste niveau van de onderneming ook al zijn er comités voor preventie en bescherming op het werk, omdat de beleidsbeslissingen op dit niveau worden genomen. Bovendien moeten, in sommige gevallen, in de interne dienst afdelingen worden opgericht om de samenwerking tussen de comités en de interne dienst te bevorderen.
In de privésector is de structuur van deze interne dienst afgestemd op de al dan niet aanwezigheid van een comité voor preventie en bescherming op het werk in de onderneming. Daarom wordt de structuur vastgesteld rekening houdend met de technische bedrijfseenheden, zoals zij zijn bepaald bij de oprichting van die comités. De noodzaak om comité en interne dienst op elkaar af te stemmen vloeit voort uit de vaststelling dat het comité recht heeft op één en slechts één geprivilegieerde gesprekspartner. Hierdoor kan de samenwerking tussen de interne dienst en het comité gemakkelijker verlopen. Hieruit volgt dat de interne dienst in bepaalde gevallen uit afdelingen moet bestaan. Deze structuur heeft ook gevolgen voor het aantal preventieadviseurs dat minimaal aanwezig moet zijn in de interne dienst. Dit parallellisme wordt echter wel beperkt door het feit dat de "centrale dienst" voorrang heeft op de afdeling en er aldus binnen de interne dienst twee niveaus bestaan. Dit is niet het geval voor de comités voor preventie en bescherming op het werk, die specifiek zijn voor een enkele technische bedrijfseenheid. Wanneer er bijvoorbeeld voor de maatschappelijke zetel van een bedrijf een apart comité bestaat, heeft dit comité geen coördinerende rol ten opzichte van de comités van de exploitatiezetels.
Voor de openbare diensten wordt voorzien in een gelijklopende structuur als deze die van toepassing is in de privésector en die gebaseerd is op hun eigen syndicaal statuut. Ook hier moet de interne dienst op het hoogste niveau worden opgericht. Concreet is dit het ressort van een hoog overlegcomité, zelfs wanneer dit hoog overlegcomité geen enkele bevoegdheid heeft inzake welzijn op het werk. Het is dus een techniek om het hoogste niveau te omschrijven.
```

### welfare-act-1996 p-cf2f955384873c0a55963590 (cited by lk-ee82e5af-d0e1-4174-8186-4e53d83d8099)

```text
Art. 35. § 1. Indien de juridische entiteit bestaat uit één technische bedrijfseenheid wordt één Dienst opgericht.
§ 2. Indien de juridische entiteit bestaat uit meerdere technische bedrijfseenheden die elk te weinig werknemers tewerkstellen om aparte Comités op te richten, wordt er één Dienst opgericht.
§ 3. Indien de juridische entiteit bestaat uit meerdere technische bedrijfseenheden en indien er meer dan één Comité moet worden opgericht, wordt er één Dienst opgericht met een afdeling voor elk onderdeel van de onderneming waarvoor een Comité moet opgericht worden.
§ 4. Indien de technische bedrijfseenheid gevormd wordt door meer dan één juridische entiteit, wordt er voor de technische bedrijfseenheid in haar geheel slechts één Dienst opgericht.
```

### welfare-act-1996 p-85e29a8f356207f6e46cebe7 (context by lk-ee82e5af-d0e1-4174-8186-4e53d83d8099)

```text
Art. 39. De Koning bepaalt de voorwaarden waaraan de personen die de functie van preventieadviseur uitoefenen, moeten voldoen.
De voorwaarden met betrekking tot de werkgevers die met toepassing van artikel 33, § 1, derde lid, zelf de functie van preventieadviseur vervullen, kunnen slechts worden vastgesteld, na advies van de minister tot wiens bevoegdheid de middenstand behoort.
(De Koning stelt de voorwaarden vast waaraan de vorming voor het uitoefenen van de functie van preventieadviseur moet beantwoorden, evenals de voorwaarden en de nadere regels betreffende de organisatie en de eventuele erkenning van de vorming.) <W 2004-12-27/30, art. 161, 010; Inwerkingtreding : 01-01-2005>
Afdeling 3. - Specifieke bepalingen betreffende de externe Diensten voor Preventie en Bescherming op het werk en hun afdelingen belast met het medisch toezicht van de werknemers alsook de externe diensten voor technische controles op de werkplaats.
```

### fps-employment-posting-sheet-pc124-en p-64807aaa6661ed3ad0e1451c (context by lk-36428353-3c0d-4ff2-bf67-f3ee0bdf5174)

```text
2.2.6 Bad weather
R.D. of 16 December 1981 (R.D. 16/12/1981 – B.O.G. 16/01/1982)
amended by R.D. of 3 May 1999 (R.D. 03/05/1999 – B.O.G. 23/06/1999)
Art.1bis is added by R.D. of 3 May 1999
Art.1. Companies with the following normal activity:
• Construction of buildings by companies and individuals for their own account or for the sale
of these buildings;
• Renting equipment to building companies;
• Sea and river work, including re-floating of boats and ships, as well as the removal of wrecks;
• Dredging;
• Earthworks, including drilling, deep drilling, digging of wells, drainage and lowering of the
water table;
• Foundation work, including piles, pile planks and land improvement by whatever system;
• Work on roads, work on landing strips, bicycle paths, jointing, paving and road signalling;
JC 124 16
Latest modification: 13/10/2026
• Masonry and concrete work, laying of sewers and building factory chimneys;
• Manufacture and also assembling pre- cast elements, provided these activities are carried out
mainly by the company;
• Assembling pre-cast elements;
```

### fps-employment-posting-sheet-pc124-en p-c628d2f28c09adff6fb20e59 (cited by lk-36428353-3c0d-4ff2-bf67-f3ee0bdf5174)

```text
• Work for the restoration, cleaning and washing of facades and monuments;
• Demolition and levelling activities;
• Work involving asphalt and bitumen;
• Work involving construction and maintenance of railroads;
• Work involving assembling scaffolding;
• Work in preparation of the construction of playgrounds, sports fields, parks and gardens,
unless they are an ancillary activity of a company governed by JBC 145;
• Work involving the construction of all kinds of underground pipes such as water supply,
electric cables;
• Placing fences and barriers;
• Water transport possibly by one of the aforementioned companies in the execution of ordinary
activities of that company;
• Jointing work;
• Roofing work
Art.1 bis The blue collar worker who is employable at the time he goes to work, and at the time he
arrives at the building site, finds that he can begin his normal work but, except in the event of a strike
or because of bad weather conditions, cannot continue the work to which he was working, is entitled
to the remuneration that he would have earned if he had been able to accomplish his normal daily task
Art.6. This decree shall enter into force on the day of its publication in the Belgian Official Gazette.
These two provisions are only applicable as from 30 July 2020 and only as from the moment when the duration
```

### fps-employment-posting-sheet-pc124-en p-13785ee87444126e867574d8 (context by lk-36428353-3c0d-4ff2-bf67-f3ee0bdf5174)

```text
of the posting has actually exceeded 12 months (or 18 months in the case of a reasoned notification submitted
in accordance with Article 5, § 2, new paragraphs 4 to 6 of the Act of 5 March 2002 concerning the working,
remuneration and employment conditions in case of posting of workers in Belgium and the monitoring thereof)
2.2.7 Wage allowances for special work
CLA of 13 October 2011 (106851) (R.D.20/09/2012 - B.O.G.11/10/2012)
2.2.7.1 Scope of application
```

### fps-employment-posting-sheet-pc124-fr p-af2ada328570ae84734e66bd (context by lk-36428353-3c0d-4ff2-bf67-f3ee0bdf5174)

```text
Art.15. Le présent arrêté produit ses effets le 1er janvier 1983.
2.2.6 Intempéries
Arrêté royal du 16/12/1981 (A.R. 16/12/1981 – M.B. 16/01/1982)
modifié par AR du 3 mai 1999 (A.R. 03/05/1999 – M.B. 23/06/1999)
Art.1bis est ajouté par AR du 3 mai 1999
Art.1. Entreprises dont l'activité normale est la suivante :
• construction de bâtiments de façon répétée par des entreprises et particuliers pour leur
propre compte ou en vue de la vente de ces bâtiments ;
• location de matériel à des entreprises de construction de bâtiments ;
• travaux maritimes et fluviaux, y compris le renflouage de bateaux et navires ainsi que
l'enlèvement d’épaves ;
• travaux de dragage ;
• travaux de terrassements, y compris les travaux de forage, de sondage, de fonçage de puits,
de drainage et de rabattement de la nappe aquifère ;
• travaux de fondation, y compris pieux, palplanches et travaux de consolidation du sol par tous
systèmes ;
• travaux de routes, de pistes d'aviation, de pistes cyclables, de jointoyage, de pavage et
d'installation de signalisation routière ;
• travaux de maçonnerie et de béton et la construction d'égouts et de cheminées d’usines ;
• la fabrication ainsi que le placement d'éléments préfabriqués lorsque ces activités sont
```

### fps-employment-posting-sheet-pc124-fr p-3ef5d5705207b3c51cbb08ad (cited by lk-36428353-3c0d-4ff2-bf67-f3ee0bdf5174)

```text
exercées en ordre principal par l’entreprise ;
CP 124 17
Dernière adaptation: 13/10/2026
• le placement d'éléments préfabriqués ;
• travaux de restauration, de nettoyage et de lavage des façades et monuments ;
• travaux de démolition et d’arasement ;
• travaux d'asphaltage et de bitumage ;
• travaux d'installation et d'entretien de voies ferrées ;
• travaux d'installation d’échafaudages ;
• travaux d'appropriation en vue de la création de plaines de jeux, de sports, de parcs et de
jardins, sauf lorsque ces travaux constituent l'activité accessoire d'une entreprise
ressortissant à la CP 145 ;
• travaux de pose de canalisations souterraines diverses, telles que distribution d'eau, câbles
électriques ;
• pose de clôtures ;
• le transport par eau, éventuellement effectué par une des entreprises visées ci-dessus pour la
réalisation de l'objet normal de cette entreprise ;
• travaux de rejointoyage;
• travaux de couverture de constructions.
Art.1bis. A droit à la rémunération qui lui serait revenue s'il avait pu accomplir normalement sa tâche
```

### fps-employment-posting-sheet-pc124-fr p-820d5d803032517749df1787 (context by lk-36428353-3c0d-4ff2-bf67-f3ee0bdf5174)

```text
journalière, l'ouvrier qui est apte au travail au moment où il se rend au travail et qui, au moment où il se
présente sur le chantier, constate qu'il peut entamer sa tâche journalière normale, mais qui, en dehors
du cas de grève, ne peut, en raison d'intempéries, poursuivre le travail auquel il était occupé.
```

### fps-employment-posting-sheet-pc124-fr p-c4af0e179f7cfc5ed5c35569 (cited by lk-36428353-3c0d-4ff2-bf67-f3ee0bdf5174)

```text
Art. 6. Le présent arrêté entre en vigueur le jour de sa publication au Moniteur belge.
Ces deux dispositions ne sont applicables qu’à partir du 30 juillet 2020 et uniquement à partir du moment où la
durée du détachement a effectivement excédé 12 mois (ou 18 mois en cas de notification motivée introduite
conformément à l’article 5, § 2, alinéas 4 à 6 nouveaux de la loi du 5 mars 2002 concernant les conditions de
travail, de rémunération et d’emploi en cas de détachement de travailleurs en Belgique et le respect de celles-
ci)
2.2.7 Suppléments pour travaux spéciaux
CCT du 13 octobre 2011 (106851) (A.R. 20/09/2012 - M.B. 11/10/2012)
2.2.7.1 Champ d'application
```

### fps-employment-posting-sheet-pc124-fr p-543f92f3e3fec5365f7c4107 (context by lk-36428353-3c0d-4ff2-bf67-f3ee0bdf5174)

```text
Article 1er. On entend par "ouvriers" : les ouvriers et les ouvrières occupés en vertu d'un contrat de
travail d'ouvrier, visé à l'article 2 de la loi du 3 juillet 1978 relative aux contrats de travail.
```

### bad-weather-wages-royal-decree-1981 p-f9dcd3047ed98ece95fd9a82 (context by lk-36428353-3c0d-4ff2-bf67-f3ee0bdf5174)

```text
Tekst
```

### bad-weather-wages-royal-decree-1981 p-5753c1e1abfaa2c7cc0efbff (cited by lk-36428353-3c0d-4ff2-bf67-f3ee0bdf5174)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers en de werklieden van de ondernemingen, die onder het Paritair Comité voor het bouwbedrijf ressorteren met de volgende normale activiteit:
_ geregeld optrekken van gebouwen door ondernemingen en particulieren voor eigen rekening of voor de verkoop van deze gebouwen;
_ verhuren van materieel aan bouwondernemingen;
_ zee- en rivierwerken, met inbegrip van het vlot trekken van boten en schepen, alsmede het opruimen van wrakken;
_ baggerwerken;
_ grondwerken, met inbegrip van boren, diepboren, uitgraven van putten, draineren en verlagen van de grondwaterstand;
_ funderingswerken, met inbegrip van heipalen, paalplanken en grondverbeteringswerken door welk systeem ook;
_ werk aan wegen, vliegveldbanen, fietspaden, voegwerk, straatwerk en wegbebakening;
_ metsel- en betonwerk, leggen van riolen en het bouwen van fabrieksschoorstenen;
_ de fabricage en tevens het plaatsen van prefabelementen zo deze activiteiten hoofdzakelijk door de onderneming worden uitgevoerd;
_ het plaatsen van prefabelementen;
_ werken voor het restaureren, reinigen en wassen van gevels en monumenten;
_ slopings- en slechtingswerken;
_ werken van asfalteren en bitumeren;
_ werken van aanleg en onderhoud van spoorwegen;
_ werken van oprichting van steigers;
_ werken tot geschikt maken voor de aanleg van speelpleinen, sportterreinen, parken en tuinen, tenzij zulks de bijkomstige activiteit is van een onderneming, die onder het Paritair Comité voor het tuinbouwbedrijf ressorteert;
_ werken van aanlegging van allerlei ondergrondse leidingen zoals watervoorziening, electrische kabels;
_ plaatsen van afsluitingen;
_ het vervoer te water eventueel door één der hiervoren genoemde ondernemingen ter uitvoering van de gewone activiteit van deze onderneming;
```

### bad-weather-wages-royal-decree-1981 p-dd8beaf8bb54f8208a2d809b (context by lk-36428353-3c0d-4ff2-bf67-f3ee0bdf5174)

```text
_ voegwerken;
_ dakbedekkingen.
```

### bad-weather-wages-royal-decree-1981 p-1c438d3f4110a625f0872ad3 (cited by lk-36428353-3c0d-4ff2-bf67-f3ee0bdf5174)

```text
Art. 1bis. (Ingevoegd bij <KB 1999-05-03/63, art. 1, Inwerkingtreding : 01-10-1999>) In afwijking van artikel 27, eerste lid, 2° van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, heeft recht op het loon dat hem zou zijn toegekomen indien hij zijn dagtaak normaal had kunnen volbrengen, de werkman die, op het ogenblik dat hij zich naar het werk begeeft geschikt is om te werken en die, op het ogenblik dat hij zich op de bouwplaats aanbiedt, vaststelt dat hij zijn normale arbeidstaak kan aanvatten, maar die, buiten het geval van staking, wegens het slechte weder, de arbeid waaraan hij bezig was, niet kan verder zetten.
```

### bad-weather-wages-royal-decree-1981 p-5e7e9c625e2bc683e8b5e800 (cited by lk-36428353-3c0d-4ff2-bf67-f3ee0bdf5174)

```text
Art. 2. <KB 1999-05-03/63, art. 2, 002; Inwerkingtreding : 01-10-1999> Wanneer de werkman die, op het ogenblik dat hij zich op het werk aanbiedt, geschikt is om te werken, tengevolge van slecht weder het werk waaraan hij bezig was niet kan verder zetten, mag de werkgever, in afwijking van de bepalingen van artikel 27, eerste lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, het normaal loon voor de niet gepresteerde arbeidsuren voor de helft betalen, indien het complement ervan door het Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf uitgekeerd wordt.
```

### posting-act-2002 p-d82efe54064af5d9954df742 (context by lk-36428353-3c0d-4ff2-bf67-f3ee0bdf5174)

```text
Art. 4.[1 Deze wet is niet van toepassing op :
1° het varend personeel van de koopvaardij en op hun werkgevers;
2° op de bestuurder die bilaterale vervoersactiviteiten met betrekking tot goederenvervoer verricht en op zijn werkgever;
3° op de bestuurder die een bilaterale vervoersactiviteit met betrekking tot goederenvervoer verricht en daarnaast één laad- en/of losactiviteit verricht in het of de landen die hij doorkruist, op voorwaarde dat deze bestuurder de goederen niet laadt en lost in hetzelfde land, en op zijn werkgever.
Vanaf de datum vanaf dewelke slimme tachografen verplicht moeten worden ingebouwd in de voertuigen die voor het eerst worden geregistreerd in een lidstaat, overeenkomstig de Verordening (EU) nr. 165/2014, geldt deze uitsluiting enkel voor de bestuurder die gebruik maakt van dergelijke voertuigen waarin slimme tachografen zijn aangesloten, overeenkomstig de artikelen 8, 9 en 10 van die Verordening, en op zijn werkgever;
4° op de bestuurder die een bilaterale vervoersactiviteit met betrekking tot goederenvervoer verricht naar het land van vestiging van de werkgever en daarnaast ten hoogste twee laad- en/of losactiviteiten verricht in de landen die hij doorkruist op voorwaarde, enerzijds, dat de bestuurder de goederen niet zowel laadt als lost in hetzelfde land en, anderzijds, dat die bilaterale vervoersactiviteit werd voorafgegaan door een in het land van vestiging van de werkgever aangevangen vervoersactiviteit waarbij geen extra activiteit werd verricht, en op zijn werkgever.
Vanaf de datum vanaf dewelke slimme tachografen verplicht moeten worden ingebouwd in de voertuigen die voor het eerst worden geregistreerd in een lidstaat overeenkomstig de Verordening (EU) nr. 165/2014, geldt deze uitsluiting enkel voor de bestuurder die gebruik maakt van dergelijke voertuigen waarin slimme tachografen zijn aangesloten, overeenkomstig de artikelen 8, 9 en 10 van die Verordening, en op zijn werkgever;
5° op de bestuurder die in België het begin- of eindtraject doet van gecombineerd vervoer, indien het wegtraject op zich bestaat uit bilaterale vervoersactiviteiten met betrekking tot goederenvervoer, en op zijn werkgever;
6° op de bestuurder die in het kader van activiteiten in de sector van het wegvervoer bilaterale vervoersactiviteiten in het personenvervoer verricht, en op zijn werkgever wanneer dergelijke vervoersactiviteit voor de bestuurder bestaat uit :
- het meenemen van passagiers uit het land van vestiging van de werkgever en hen afzetten in België;
- het meenemen van passagiers uit België en hen afzetten in het land van vestiging van de werkgever;
- het meenemen en afzetten van passagiers in het land waar de werkgever is gevestigd om plaatselijke excursies uit te voeren in België, overeenkomstig Verordening (EG) nr. 1073/2009;
7° op de bestuurder die, in het kader van activiteiten in de sector van het wegvervoer, bilaterale vervoersactiviteiten in het personenvervoer verricht, in de zin van de bepaling onder 6° en die eenmaal passagiers laat in- en/of uitstappen in de landen die hij doorkruist, mits de bestuurder geen personenvervoersdiensten tussen twee locaties binnen het doorkruiste land aanbiedt, en op zijn werkgever. Hetzelfde geldt voor de terugrit.
Vanaf de datum vanaf dewelke slimme tachografen verplicht moeten worden ingebouwd in de voertuigen die voor het eerst worden geregistreerd in een lidstaat, overeenkomstig de Verordening (EU) nr. 165/2014, geldt deze uitsluiting enkel voor de bestuurder die gebruik maakt van dergelijke voertuigen waarin slimme tachografen zijn aangesloten, overeenkomstig de artikelen 8, 9 en 10 van die Verordening, en op zijn werkgever;
8° op de bestuurder die in het kader van activiteiten in de sector van het wegvervoer, het Belgisch grondgebied enkel doorkruist, zonder dat er vracht wordt geladen of gelost en zonder dat er passagiers in- of uitstappen, en op zijn werkgever.]1
----------
(1)<W 2022-06-19/01, art. 7, 006; Inwerkingtreding : 11-07-2022>
HOOFDSTUK II. - Toepasselijke regels in geval van [1 detachering]1 van werknemers in België.
----------
(1)<W 2020-06-12/05, art. 5, 005; Inwerkingtreding : 30-07-2020>
```

### posting-act-2002 p-0dce7d590b38522112e11886 (cited by lk-36428353-3c0d-4ff2-bf67-f3ee0bdf5174)

```text
Art. 5.[1 § 1. De werkgever die in België een gedetacheerde werknemer tewerkstelt, is ertoe gehouden, voor de arbeidsprestaties die er worden verricht, de arbeids-, loon- en tewerkstellingsvoorwaarden na te leven die bepaald worden door wettelijke en bestuursrechtelijke bepalingen die strafrechtelijk beteugeld worden, alsook door conventionele bepalingen die door de Koning algemeen verbindend verklaard zijn overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.
In afwijking van het eerste lid worden de conventionele bepalingen die algemeen verbindend verklaard zijn door de Koning overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités en die voorzien in de betaling van toeslagen of een vergoeding van uitgaven voor reis-, maaltijd- en verblijfkosten voor werknemers die beroepshalve van huis zijn, slechts beschouwd als arbeids-, loon- en tewerkstellingsvoorwaarden in zoverre zij betrekking hebben op de reis-, maaltijd- en verblijfkosten die gedetacheerde werknemers maken wanneer zij moeten reizen van en naar hun gewone werkplaats in België, of wanneer zij door hun werkgever tijdelijk vanuit die gewone werkplaats naar een andere werkplaats worden gezonden.
In afwijking van het eerste lid worden de conventionele bepalingen die door de Koning algemeen verbindend verklaard zijn overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités en voorzien in bijdragen aan aanvullende pensioenregelingen, niet beschouwd als arbeids-, loon- en tewerkstellingsvoorwaarden.
Onverminderd het tweede en derde lid kan de Koning andere maatregelen treffen met betrekking tot de in het eerste lid bedoelde arbeids-, loon- en tewerkstellingsvoorwaarden, voor zover het maatregelen van openbare orde betreft.
§ 2. Wanneer de daadwerkelijke duur van de detachering in België twaalf maanden overschrijdt, moet de werkgever, voor wat de arbeidsprestaties betreft die na deze twaalf maanden worden gepresteerd, vanaf 30 juli 2020 de arbeids-, loon- en tewerkstellingsvoorwaarden naleven die zijn neergelegd in:
- de wettelijke en bestuursrechtelijke bepalingen, met uitzondering van de bepalingen over de procedures, formaliteiten en voorwaarden van de sluiting en de beëindiging van de arbeidsovereenkomst met inbegrip van het concurrentiebeding, en
- de conventionele bepalingen die algemeen verbindend verklaard zijn door de Koning overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, met uitzondering van, enerzijds, de bepalingen over de procedures, de formaliteiten en de voorwaarden van de sluiting en de beëindiging van de arbeidsovereenkomst, met inbegrip van het concurrentiebeding en, anderzijds, de bepalingen die voorzien in bijdragen aan aanvullende pensioenregelingen.
Voor de toepassing van het eerste lid moet men, indien de werkgever een gedetacheerde werknemer vervangt door een andere gedetacheerde werknemer, die op dezelfde plaats dezelfde taak uitvoert, voor de duur van de tewerkstelling van de vervangende werknemer de tewerkstellingsperiodes in België van elke afzonderlijke, betrokken gedetacheerde werknemer bij elkaar optellen.
Om te bepalen of de in het tweede lid bedoelde gedetacheerde werknemer daadwerkelijk dezelfde taak uitvoert op dezelfde plaats als de gedetacheerde werknemer die hij vervangt, wordt er onder andere rekening gehouden met de aard van de te verrichten diensten, de uit te voeren werkzaamheden en het adres of de adressen van de plaats van tewerkstelling.
Het eerste lid is niet van toepassing op een bijkomende periode van zes maanden die begint te lopen op de eerste dag van de dertiende maand van de detachering zoals bedoeld in het eerste lid, voor zover de werkgever van de gedetacheerde werknemer of zijn lasthebber, binnen de termijnen voorzien in het vijfde lid, een gemotiveerde kennisgeving verstrekt aan de door de koning aangewezen ambtenaren.
De kennisgeving, zoals bepaald in het vierde lid moet worden gedaan:
- voor het einde van de twaalfde maand van de tewerkstelling van de gedetacheerde werknemer, of
- op 30 juli 2020, in het geval dat de detachering op die datum reeds langer dan twaalf maanden duurt, maar nog geen achttien maanden.
De Koning bepaalt de wijze van mededeling en de gegevens die moeten worden opgenomen in de kennisgeving, zoals bedoeld in het vierde lid.
[2 Met het oog op de toepassing van het eerste lid wordt de detachering, in geval van tewerkstelling van een bestuurder door een werkgever in het kader van activiteiten in de sector van het wegvervoer, geacht te zijn beëindigd wanneer de bestuurder bij het verrichten van het internationaal vervoer van goederen of personen het Belgisch grondgebied verlaat. Deze detacheringsperiode wordt niet gecumuleerd met eerdere detacheringsperiodes in het kader van dergelijke internationale activiteiten van dezelfde bestuurder of van de bestuurder die hij vervangt.]2
§ 3. Onder loonvoorwaarden, zoals bedoeld in paragrafen 1 en 2 wordt verstaan: de lonen, voordelen en vergoedingen die verschuldigd zijn krachtens wettelijke en bestuursrechtelijke bepalingen die strafrechtelijk gesanctioneerd worden, alsook door conventionele bepalingen die door de Koning overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités algemeen verbindend zijn verklaard, met uitzondering van bijdragen aan aanvullende pensioenregelingen.]1
----------
(1)<W 2020-06-12/05, art. 6, 005; Inwerkingtreding : 30-07-2020>
(2)<W 2022-06-19/01, art. 8, 006; Inwerkingtreding : 11-07-2022>
```

### posting-act-2002 p-d9cee5c8d2c750c3d3a3215f (context by lk-36428353-3c0d-4ff2-bf67-f3ee0bdf5174)

```text
Art. 6. § 1. In geval van werkzaamheden met het oog op de initiële assemblage en/of de eerste installatie van een goed, die een wezenlijk bestanddeel uitmaken van een overeenkomst voor de levering van goederen, die noodzakelijk zijn voor het in werking stellen van het geleverde goed en uitgevoerd worden door gekwalificeerde en/of gespecialiseerde werknemers van de leverende onderneming, is artikel 5 niet van toepassing, voor wat de loonvoorwaarden en de reglementering inzake jaarlijkse vakantie betreft, wanneer de duur van de bedoelde werken niet meer dan acht dagen bedraagt.
§ 2. Paragraaf 1 is niet van toepassing op de door de Koning bepaalde activiteiten in de bouwsector.
```

### bad-weather-wages-royal-decree-1981 p-f4096babafaf3db1bf7e3ff1 (context by lk-36428353-3c0d-4ff2-bf67-f3ee0bdf5174)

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
Dossiernummer : 1981121604
Naar boven
Naar boven
```

### bad-weather-wages-royal-decree-1981 p-9c5be75bc9e4e7e002a5a28d (cited by lk-36428353-3c0d-4ff2-bf67-f3ee0bdf5174)

```text
Titel
1982000051
16 DECEMBER 1981. - Koninklijk besluit betreffende het loon van de werklieden uit het bouwbedrijf voor de ingevolge slecht weder verloren arbeidsuren. (NOTA : Raadpleging van vroegere versies vanaf 16-01-1982 en tekstbijwerking tot 23-06-1999)
Bron: Tewerkstelling en Arbeid
Publicatie: 16 januari 1982
Nummer: 1982000051
bladzijde: 303
Dossiernummer: 1981-12-16/04
Inwerkingtreding : 16 januari 1982
1 gearchiveerde versie
1 uitvoeringbesluit
```

### bad-weather-wages-royal-decree-1981 p-011d22ad1db5bbeb5a0436dd (context by lk-36428353-3c0d-4ff2-bf67-f3ee0bdf5174)

```text
Inhoudstafel
```

### bad-weather-wages-royal-decree-1981 p-90bc8687ca550c35b7a6d66a (cited by lk-36428353-3c0d-4ff2-bf67-f3ee0bdf5174)

```text
Art. 3. De werkgever of zijn afgevaardigde beslist of het slechte weder de schorsing van de arbeid medebrengt, welke aldus tot de in artikel 1 bedoelde betaling aanleiding geeft.
De in het eerste lid bedoelde personen beschikken over alle beoordelingsvrijheid, inzonderheid wat de vaststelling betreft van het ogenblik waarop het werk dient hervat en de verplichting welke de werkman kan worden opgelegd, zich te hunner beschikking te houden om iedere taak die hem in het raam van zijn arbeidsovereenkomst redelijkerwijze kan worden opgelegd, uit te voeren, hetzij op een beschutte plaats, hetzij na levering van een daartoe geschikte beschermingskledij.
```

### bad-weather-wages-royal-decree-1981 p-f20c12e46c9d7c8f42ffd19e (cited by lk-36428353-3c0d-4ff2-bf67-f3ee0bdf5174)

```text
Art. 4. De werkgever is ontslagen van de in artikel 2 bedoelde betaling, wanneer de werkman tijdens de beschouwde dag nalaat zich te gedragen naar de onderrichtingen welke hem werden gegeven betreffende:
1° de stopzetting van het werk;
2° de hervatting van het werk;
3° het ter beschikking blijven van de werkgever;
4° de vervulling van de in artikel 3, tweede lid, bedoelde taken.
```

### bad-weather-wages-royal-decree-1981 p-8f2e3f52dbab2158457bad7f (context by lk-36428353-3c0d-4ff2-bf67-f3ee0bdf5174)

```text
Art. 5. Het koninklijk besluit van 27 december 1963 betreffende de bezoldiging van de werklieden uit het bouwbedrijf voor de ingevolge slecht weder verloren arbeidsuren, wordt opgeheven.
```

### gazette-2025-04-29-codt-r-iv-1-1 p-9501626ff2901a452f2433e6 (context by lk-e03f1d26-d2d1-4660-a107-abad6710afed)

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

### gazette-2025-04-29-codt-r-iv-1-1 p-d20cb55f6942716c07fc29e0 (cited by lk-e03f1d26-d2d1-4660-a107-abad6710afed)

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

### gazette-2025-04-29-codt-r-iv-1-1 p-f96512b5e0e375bbdfa7fc53 (context by lk-e03f1d26-d2d1-4660-a107-abad6710afed)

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

### gazette-2025-04-29-codt-r-iv-1-1 p-7941befad215c45d62493969 (context by lk-e03f1d26-d2d1-4660-a107-abad6710afed)

```text
Art. 6. A l’article 152 du même arrêté du 25 avril 2024, tel que modifié par l’arrêté du Gouvernement wallon du
23 juillet 2024, les modifications suivantes sont apportées :
1° à l’alinéa 2, les mots « 43, 1° à 26°, a), 45, 2° « sont abrogés ;
2° à l’alinéa 2, la phrase « Le dernier alinéa de l’article 43 insérant une rubrique « Z/1 « , « Commerces « entre en
vigueur le 1er août 2024 » est abrogée.
```

### gazette-2025-04-29-codt-r-iv-1-1 p-ed16b4f394ed0b58a38753cd (cited by lk-e03f1d26-d2d1-4660-a107-abad6710afed)

```text
Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025.
Par dérogation à l’alinéa 1er, les rubriques U1, V1 et V2 reprises à l’article 1er entre en vigueur le 1er juillet 2025.
```

### gazette-2025-04-29-codt-r-iv-1-1 p-98ea961f61093908f58bda7f (context by lk-e03f1d26-d2d1-4660-a107-abad6710afed)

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

### walloon-planning-code-codt-regulatory-part-fr p-83aaa1985261278a63b67198 (context by lk-e03f1d26-d2d1-4660-a107-abad6710afed)

```text
----------
(1)<ARW 2019-01-31/23, art. 2, 004; En vigueur : 01-06-2019>
(2)<ARW 2019-05-09/32, art. 12, 005; En vigueur : 01-09-2019>
(3)<ACG 2019-12-19/34, art. 36, 007; En vigueur : 01-01-2020>
(4)<ACG 2021-07-01/10, art. 7, 015; En vigueur : 01-09-2021>
(5)<ACG 2022-01-31/06, art. 1, 019; En vigueur : 14-06-2022>
```

### walloon-planning-code-codt-regulatory-part-fr p-b791ca094fb670aee683c3b3 (cited by lk-e03f1d26-d2d1-4660-a107-abad6710afed)

```text
Art. R.IV.1-2.Actes et travaux qui ne requièrent pas l'intervention obligatoire d'un architecte
Outre ce qui figure dans la nomenclature visée à l'article R.IV.1-1, l'intervention d'un architecte n'est pas obligatoire pour :
1° les actes et travaux visés à l'article D.IV.4, alinéa 1er, 3°, 9° et 10° ;
2° la modification de la destination de tout ou partie d'un bien visée à l'article D IV.4, alinéa 1er, 7°, et [2 l'implantation d'un commerce dans les cas visés à l'article D IV.4., alinéa 1er, 8°, c), d) et e)]2 au sens de l'article D IV.4., alinéa 1er, 8°, et à la condition que les actes et travaux envisagés ne portent pas atteintes aux structures portantes du bâtiment ou qu'ils n'entraînent pas une modification de son volume construit ou de son aspect architectural autre que la modification de son enveloppe au sens du point B de la nomenclature visée à l'article R.IV.1;
3° le placement d'une ou plusieurs installations, fixes ou mobiles [1 ...]1;
4° les actes et travaux liés à la mise en oeuvre d'un plan particulier de gestion d'une réserve naturelle domaniale, visé à l'article 14 de la loi du 12 juillet 1973 sur la conservation de la nature, et d'un plan de gestion d'une réserve naturelle agréée, visé à l'article 19 de la même loi;
[1 4/1° la construction d'un hangar visé à l'article R.II.37-4, d'un refuge de pêche, d'un refuge de chasse, d'un poste d'observation ;]1
5° la réalisation de travaux techniques.
Par travaux techniques, on entend :
a) [1 les travaux pour lesquels les techniques de l'ingénieur ont une part prépondérante tels que les ponts et tunnels, routes, places publiques, parkings, voies ferrées, métro et tout transport à supports fixes, pistes des aérodromes, ouvrages hydrauliques, barrages, canaux, ports et marines, captage des eaux, lignes électriques, pylônes, mâts, cabines de tête, éoliennes, turbines, gazoducs, oléoducs, pipe-lines, télécommunication;]1
b) les travaux de génie rural;
c) les installations ou constructions dans la conception desquels les techniques de l'ingénieur ont une part prépondérante tels que les équipements de production, de stockage, de manutention, les bandes transporteuses, les portiques, les tuyauteries, les ponts roulants, les tours de stockage, les silos, les filtres extérieurs.
----------
(1)<ARW 2019-05-09/32, art. 13, 005; En vigueur : 01-09-2019>
(2)<ARW 2024-04-25/42, art. 44, 026; En vigueur : 01-08-2024>
Art. R_IV.1-2.COMMUNAUTE_GERMANOPHONE.
Actes et travaux qui ne requièrent pas l'intervention obligatoire d'un architecte
[2 En complément de]2 ce qui figure dans la nomenclature visée à l'article R.IV.1-1, l'intervention d'un architecte n'est pas obligatoire pour :
1° les actes et travaux visés à l'article D.IV.4, alinéa 1er, 3°, 9° et 10° ;
2° la modification de la destination de tout ou partie d'un bien visée à l'article D IV.4, alinéa 1er, 7°, et la modification de répartition des surfaces de vente et des activités commerciales au sens de l'article D IV.4., alinéa 1er, 8°, et à la condition que les actes et travaux envisagés ne portent pas atteintes aux structures portantes du bâtiment ou qu'ils n'entraînent pas une modification de son volume construit ou de son aspect architectural autre que la modification de son enveloppe au sens du point B de la nomenclature visée à l'article R.IV.1;
```

### walloon-planning-code-codt-regulatory-part-fr p-1ab5c76403dee2d7aa954f1e (context by lk-e03f1d26-d2d1-4660-a107-abad6710afed)

```text
3° le placement d'une ou plusieurs installations, fixes ou mobiles [1 ...]1;
4° les actes et travaux liés à la mise en oeuvre d'un plan particulier de gestion d'une réserve naturelle domaniale, visé à l'article 14 de la loi du 12 juillet 1973 sur la conservation de la nature, et d'un plan de gestion d'une réserve naturelle agréée, visé à l'article 19 de la même loi;
[1 4/1° la construction d'un hangar visé à l'article R.II.37-4, d'un refuge de pêche, d'un refuge de chasse, d'un poste d'observation ;]1
5° la réalisation de travaux techniques.
Par travaux techniques, on entend :
a) [1 les travaux pour lesquels les techniques de l'ingénieur ont une part prépondérante tels que les ponts et tunnels, routes, places publiques, parkings, voies ferrées, métro et tout transport à supports fixes, pistes des aérodromes, ouvrages hydrauliques, barrages, canaux, ports et marines, captage des eaux, lignes électriques, pylônes, mâts, cabines de tête, éoliennes, turbines, gazoducs, oléoducs, pipe-lines, télécommunication;]1
b) les travaux de génie rural;
c) les installations ou constructions dans la conception desquels les techniques de l'ingénieur ont une part prépondérante tels que les équipements de production, de stockage, de manutention, les bandes transporteuses, les portiques, les tuyauteries, les ponts roulants, les tours de stockage, les silos, les filtres extérieurs.
----------
(1)<ARW 2019-05-09/32, art. 13, 005; En vigueur : 01-09-2019>
(2)<ACG 2024-04-18/28, art. 32, 025; En vigueur : 01-05-2024>
CHAPITRE II. - Actes soumis à permis d'urbanisation
CHAPITRE II. COMMUNAUTE_GERMANOPHONE. [1 - Actes soumis à permis d'urbaniser ou à permis de diviser]1
----------
(1)<ACG 2024-04-18/28, art. 33, 025; En vigueur : 01-05-2024>
CHAPITRE III. - Actes et travaux soumis à permis d'urbanisme
```

### walloon-planning-code-codt-2016-fr p-8d2e4447d994dd2a954964cf (context by lk-e03f1d26-d2d1-4660-a107-abad6710afed)

```text
7° [1 la division d'un bien sis dans le périmètre d'un site à réaménager visé à l'article D.II.57.1;]1
8° la division d'un bien sis dans le périmètre de remembrement urbain visé à l'article [1 D.II.57.1]1;
9° [1 ...]1
----------
(1)<DCG 2022-11-21/08, art. 59, 024; En vigueur : 01-02-2023>
(2)<DCG 2023-12-14/58, art. 80, 029; En vigueur : 01-01-2024>
CHAPITRE III. - Actes et travaux soumis à permis d'urbanisme
```

### walloon-planning-code-codt-2016-fr p-4bd7d840ea27dc14a45154e3 (cited by lk-e03f1d26-d2d1-4660-a107-abad6710afed)

```text
Art. D.IV.4.Sont soumis à permis d'urbanisme préalable écrit et exprès, de l'autorité compétente, les actes et travaux suivants :
1° construire, ou utiliser un terrain pour le placement d'une ou plusieurs installations fixes; par "construire ou placer des installations fixes", on entend le fait d'ériger un bâtiment ou un ouvrage, ou de placer une installation, même en matériaux non durables, qui est incorporé au sol, ancré à celui-ci ou dont l'appui assure la stabilité, destiné à rester en place alors même qu'il peut être démonté ou déplacé;
2° placer une ou plusieurs enseignes, ou un ou plusieurs dispositifs de publicité;
3° démolir une construction;
4° reconstruire;
5° transformer une construction existante; par "transformer", on entend les travaux d'aménagement intérieur ou extérieur d'un bâtiment ou d'un ouvrage, en ce compris les travaux de conservation et d'entretien, qui portent atteinte à ses structures portantes ou qui impliquent une modification de son volume construit ou de son aspect architectural;
6° créer un nouveau logement dans une construction existante;
7° modifier la destination de tout ou partie d'un bien, en ce compris par la création dans une construction existante d'un hébergement touristique ou d'une chambre occupée à titre de kot, pour autant que cette modification figure sur une liste arrêtée par le Gouvernement en tenant compte des critères suivants :
a) l'impact sur l'espace environnant;
b) la fonction principale du bâtiment;
8° [4 implanter un commerce de l'une des manières suivantes :
a) réaliser une construction nouvelle qui prévoit l'implantation d'un établissement de commerce de détail d'une surface commerciale nette supérieure à quatre cents mètres carrés;
b) réaliser un projet d'ensemble commercial répondant à la surface définie au a), c'est-à-dire un ensemble d'établissements de commerce de détail, qu'ils soient situés ou non dans des bâtiments séparés et qu'une même personne en soit ou non le promoteur, le propriétaire, l'exploitant ou le titulaire du permis, qui sont réunis sur un même site et entre lesquels il existe un lien de droit ou de fait, notamment sur le plan financier, commercial ou matériel ou qui font l'objet d'une procédure commune concertée en matière de permis d'urbanisme ou de permis unique;
c) dans un établissement de commerce de détail ou un ensemble commercial ayant déjà atteint la surface définie au a) ou la dépassant par la réalisation du projet, réaliser un projet d'extension de plus de vingt pour cent de la surface commerciale nette existante, ou de plus trois-cent mètres carrés de surface commerciale nette supplémentaire;
d) réaliser un projet d'exploitation d'un ou plusieurs établissements de commerce de détail ou d'un ensemble commercial répondant à la surface définie au a) dans un immeuble existant qui n'était pas affecté à une activité commerciale;
e) modifier de manière importante la nature de l'activité commerciale d'un établissement de commerce de détail ou d'un ensemble commercial dans un immeuble déjà affecté à des fins commerciales existant et répondant à la surface définie au a)]4;
9° modifier sensiblement le relief du sol; le Gouvernement peut définir la notion de modification sensible du relief du sol;
10° boiser ou déboiser; toutefois, la sylviculture dans la zone forestière n'est pas soumise à permis;
11° abattre :
a) des arbres isolés à haute tige, plantés dans les zones d'espaces verts prévues par le plan de secteur ou un schéma d'orientation local en vigueur;
```

### walloon-planning-code-codt-2016-fr p-129d9baf619e077302fb8a5f (context by lk-e03f1d26-d2d1-4660-a107-abad6710afed)

```text
b) [4 en tout ou en partie]4 des haies ou des allées dont le Gouvernement arrête les caractéristiques en fonction de leur longueur, [4 de leurs dimensions intrinsèques, du nombre de sujets, de l'interdistance entre sujets,]4 de leur visibilité depuis l'espace public ou de leurs essences;
12° [4 abattre, porter préjudice au système racinaire ou modifier l'aspect d'un arbre ou d'un arbuste remarquable ou d'une haie remarquable soit parce qu'il figure sur une liste arrêté par le Gouvernement, soit parce qu'il présente les caractéristiques arrêtées par le Gouvernement en fonction de leur longueur, de leurs dimensions intrinsèques, du nombre de sujets, de l'interdistance entre sujets, de leur visibilité depuis l'espace public ou de leurs essences]4;
13° défricher ou modifier la végétation de toute zone dont le Gouvernement juge la protection nécessaire, à l'exception de la mise en oeuvre du plan particulier de gestion d'une réserve naturelle domaniale, visé à l'article 14 de la loi du 12 juillet 1973 sur la conservation de la nature, du plan de gestion d'une réserve naturelle agréée, visé à l'article 19 de la même loi, ou du plan de gestion active d'un site Natura 2000 visé à l'article 27 de la même loi;
14° cultiver des sapins de Noël dans certaines zones et selon les modalités déterminées par le Gouvernement;
15° utiliser habituellement un terrain pour :
a) le dépôt d'un ou plusieurs véhicules usagés, de mitrailles, de matériaux ou de déchets;
b) [4 le placement d'une ou de plusieurs installations mobiles, y compris des habitations légères telles que définies par l'article 1er, 40°, du Code wallon de l'habitation durable, à l'exception toutefois des installations mobiles autorisées par le Code wallon du tourisme ou le décret du 4 mars 1991 relatif aux conditions d'exploitation des terrains de caravanage]4;
16° [3 ...]3.
[2 17° recouvrir ou modifier un dispositif de sécurisation d'une issue ou d'un puit de mine sécurisé.]2
Par créer un nouveau logement dans une construction existante au sens du 6°, il faut entendre créer, avec ou sans actes et travaux, un nouvel ensemble composé d'une ou de plusieurs pièces, répondant au minimum aux fonctions de base de l'habitat à savoir cuisine, salle de bain ou salle d'eau, wc, chambre, occupé à titre de résidence habituelle ou de kot et réservé en tout ou en partie à l'usage privatif et exclusif d'une ou de plusieurs personnes qui vivent ensemble, qu'elles soient unies ou non par un lien familial.
La création d'une seule chambre occupée à titre de kot au sens du 7° chez l'habitant n'est pas soumise à permis.
[4 Par délibération, le conseil communal peut soumettre à permis :
1° les actes et les travaux non visés à l'alinéa 1er, pour autant qu'ils n'en soient pas exonérés et dès lors qu'il en justifie la nécessité par référence au contenu de son guide communal d'urbanisme;
2° l'implantation d'un commerce de l'une des manières visées à l'alinéa 1er, 8°, d'une surface commerciale nette supérieure à deux cents mètres carrés.]4
[4 Le Gouvernement peut abaisser les seuils fixés à l'alinéa 1er, 8°, c), à partir desquels un projet d'extension d'un commerce de détail ou d'un ensemble commercial est soumis à permis. Il peut aussi moduler à la baisse ces seuils en fonction de la catégorie du commerce existant ou du projet et en fonction de sa localisation.]4
----------
(1)<DRW 2018-04-26/13, art. 7, 015; En vigueur : 01-06-2019>
(2)<DRW 2024-03-14/32, art. 18, 032; En vigueur : 01-07-2024>
(3)<DRW 2023-09-28/28, art. 35, 033; En vigueur : 01-06-2024>
(4)<DRW 2023-12-13/11, art. 72, 035; En vigueur : 01-04-2024>
```

### gdpr-2016-679 p-11b195d896464807a0ace355 (cited by lk-19bd1531-1897-4fd5-86fa-a87495e7f851, lk-454299dd-0a9e-45bf-956c-dcc770db654c, lk-5504185f-fd0c-41b3-9f8f-3bc447dbbcdd, lk-eb28a4f1-0a30-4def-90ca-5676a9694e97)

```text
Artikel 33
Melding van een inbreuk in verband met persoonsgegevens aan de toezichthoudende autoriteit
1. Indien een inbreuk in verband met persoonsgegevens heeft plaatsgevonden, meldt de verwerkingsverantwoordelijke deze zonder onredelijke vertraging en, indien mogelijk, uiterlijk 72 uur nadat hij er kennis van heeft genomen, aan de overeenkomstig artikel 55 bevoegde toezichthoudende autoriteit, tenzij het niet waarschijnlijk is dat de inbreuk in verband met persoonsgegevens een risico inhoudt voor de rechten en vrijheden van natuurlijke personen. Indien de melding aan de toezichthoudende autoriteit niet binnen 72 uur plaatsvindt, gaat zij vergezeld van een motivering voor de vertraging.
2. De verwerker informeert de verwerkingsverantwoordelijke zonder onredelijke vertraging zodra hij kennis heeft genomen van een inbreuk in verband met persoonsgegevens.
3. In de in lid 1 bedoelde melding wordt ten minste het volgende omschreven of meegedeeld:
a)
de aard van de inbreuk in verband met persoonsgegevens, waar mogelijk onder vermelding van de categorieën van betrokkenen en persoonsgegevensregisters in kwestie en, bij benadering, het aantal betrokkenen en persoonsgegevensregisters in kwestie;
b)
de naam en de contactgegevens van de functionaris voor gegevensbescherming of een ander contactpunt waar meer informatie kan worden verkregen;
c)
de waarschijnlijke gevolgen van de inbreuk in verband met persoonsgegevens;
d)
de maatregelen die de verwerkingsverantwoordelijke heeft voorgesteld of genomen om de inbreuk in verband met persoonsgegevens aan te pakken, waaronder, in voorkomend geval, de maatregelen ter beperking van de eventuele nadelige gevolgen daarvan.
4. Indien en voor zover het niet mogelijk is om alle informatie gelijktijdig te verstrekken, kan de informatie zonder onredelijke vertraging in stappen worden verstrekt.
5. De verwerkingsverantwoordelijke documenteert alle inbreuken in verband met persoonsgegevens, met inbegrip van de feiten omtrent de inbreuk in verband met persoonsgegevens, de gevolgen daarvan en de genomen corrigerende maatregelen. Die documentatie stelt de toezichthoudende autoriteit in staat de naleving van dit artikel te controleren.
```

### gdpr-2016-679 p-19b6a4e03c497e3a68b91599 (cited by lk-19bd1531-1897-4fd5-86fa-a87495e7f851, lk-3d784c1c-d67e-4900-8498-07d1a0c8b8f4, lk-454299dd-0a9e-45bf-956c-dcc770db654c, lk-5504185f-fd0c-41b3-9f8f-3bc447dbbcdd, lk-eb28a4f1-0a30-4def-90ca-5676a9694e97)

```text
Artikel 34
Mededeling van een inbreuk in verband met persoonsgegevens aan de betrokkene
1. Wanneer de inbreuk in verband met persoonsgegevens waarschijnlijk een hoog risico inhoudt voor de rechten en vrijheden van natuurlijke personen, deelt de verwerkingsverantwoordelijke de betrokkene de inbreuk in verband met persoonsgegevens onverwijld mee.
2. De in lid 1 van dit artikel bedoelde mededeling aan de betrokkene bevat een omschrijving, in duidelijke en eenvoudige taal, van de aard van de inbreuk in verband met persoonsgegevens en ten minste de in artikel 33, lid 3, onder b), c) en d), bedoelde gegevens en maatregelen.
3. De in lid 1 bedoelde mededeling aan de betrokkene is niet vereist wanneer een van de volgende voorwaarden is vervuld:
a)
de verwerkingsverantwoordelijke heeft passende technische en organisatorische beschermingsmaatregelen genomen en deze maatregelen zijn toegepast op de persoonsgegevens waarop de inbreuk in verband met persoonsgegevens betrekking heeft, met name die welke de persoonsgegevens onbegrijpelijk maken voor onbevoegden, zoals versleuteling;
b)
de verwerkingsverantwoordelijke heeft achteraf maatregelen genomen om ervoor te zorgen dat het in lid 1 bedoelde hoge risico voor de rechten en vrijheden van betrokkenen zich waarschijnlijk niet meer zal voordoen;
c)
de mededeling zou onevenredige inspanningen vergen. In dat geval komt er in de plaats daarvan een openbare mededeling of een soortgelijke maatregel waarbij betrokkenen even doeltreffend worden geïnformeerd.
4. Indien de verwerkingsverantwoordelijke de inbreuk in verband met persoonsgegevens nog niet aan de betrokkene heeft gemeld, kan de toezichthoudende autoriteit, na beraad over de kans dat de inbreuk in verband met persoonsgegevens een hoog risico met zich meebrengt, de verwerkingsverantwoordelijke daartoe verplichten of besluiten dat aan een van de in lid 3 bedoelde voorwaarden is voldaan.
Afdeling 3
Gegevensbeschermingseffectbeoordeling en voorafgaande raadpleging
```

### gdpr-2016-679 p-b152b696e2d6fae2ea671dd5 (cited by lk-19bd1531-1897-4fd5-86fa-a87495e7f851, lk-3d784c1c-d67e-4900-8498-07d1a0c8b8f4)

```text
Artikel 35
Gegevensbeschermingseffectbeoordeling
1. Wanneer een soort verwerking, in het bijzonder een verwerking waarbij nieuwe technologieën worden gebruikt, gelet op de aard, de omvang, de context en de doeleinden daarvan waarschijnlijk een hoog risico inhoudt voor de rechten en vrijheden van natuurlijke personen voert de verwerkingsverantwoordelijke vóór de verwerking een beoordeling uit van het effect van de beoogde verwerkingsactiviteiten op de bescherming van persoonsgegevens. Eén beoordeling kan een reeks vergelijkbare verwerkingen bestrijken die vergelijkbare hoge risico's inhouden.
2. Wanneer een functionaris voor gegevensbescherming is aangewezen, wint de verwerkingsverantwoordelijke bij het uitvoeren van een gegevensbeschermingseffectbeoordeling diens advies in.
3. Een gegevensbeschermingseffectbeoordeling als bedoeld in lid 1 is met name vereist in de volgende gevallen:
a)
een systematische en uitgebreide beoordeling van persoonlijke aspecten van natuurlijke personen, die is gebaseerd op geautomatiseerde verwerking, waaronder profilering, en waarop besluiten worden gebaseerd waaraan voor de natuurlijke persoon rechtsgevolgen zijn verbonden of die de natuurlijke persoon op vergelijkbare wijze wezenlijk treffen;
b)
grootschalige verwerking van bijzondere categorieën van persoonsgegevens als bedoeld in artikel 9, lid 1, of van gegevens met betrekking tot strafrechtelijke veroordelingen en strafbare feiten als bedoeld in artikel 10; of
c)
stelselmatige en grootschalige monitoring van openbaar toegankelijke ruimten.
4. De toezichthoudende autoriteit stelt een lijst op van het soort verwerkingen waarvoor een gegevensbeschermingseffectbeoordeling overeenkomstig lid 1 verplicht is, en maakt deze openbaar. De toezichthoudende autoriteit deelt die lijsten mee aan het in artikel 68 bedoelde Comité.
5. De toezichthoudende autoriteit kan ook een lijst opstellen en openbaar maken van het soort verwerking waarvoor geen gegevensbeschermingseffectbeoordeling is vereist. De toezichthoudende autoriteit deelt deze lijst mee aan het Comité.
6. Wanneer de in de leden 4 en 5 bedoelde lijsten betrekking hebben op verwerkingen met betrekking tot het aanbieden van goederen of diensten aan betrokkenen of op het observeren van hun gedrag in verschillende lidstaten, of op verwerkingen die het vrije verkeer van persoonsgegevens in de Unie wezenlijk kunnen beïnvloeden, past de bevoegde toezichthoudende autoriteit voorafgaand aan de vaststelling van die lijsten het in artikel 63 bedoelde coherentiemechanisme toe.
7. De beoordeling bevat ten minste:
a)
een systematische beschrijving van de beoogde verwerkingen en de verwerkingsdoeleinden, waaronder, in voorkomend geval, de gerechtvaardigde belangen die door de verwerkingsverantwoordelijke worden behartigd;
b)
een beoordeling van de noodzaak en de evenredigheid van de verwerkingen met betrekking tot de doeleinden;
c)
```

### gdpr-2016-679 p-9bd474f9119dc66b1b8cff90 (context by lk-19bd1531-1897-4fd5-86fa-a87495e7f851, lk-2182af7a-7d5e-4126-ae56-aabfe32e1ba9, lk-2cbe26f7-727e-47f9-b768-5a231cb62274, lk-c6d4630d-a066-4a3b-885a-4788c7a16f6a, lk-d73a9fb8-5ab3-4042-986b-755c53a58422)

```text
Artikel 22
Geautomatiseerde individuele besluitvorming, waaronder profilering
1. De betrokkene heeft het recht niet te worden onderworpen aan een uitsluitend op geautomatiseerde verwerking, waaronder profilering, gebaseerd besluit waaraan voor hem rechtsgevolgen zijn verbonden of dat hem anderszins in aanmerkelijke mate treft.
2. Lid 1 geldt niet indien het besluit:
a)
noodzakelijk is voor de totstandkoming of de uitvoering van een overeenkomst tussen de betrokkene en een verwerkingsverantwoordelijke;
b)
is toegestaan bij een Unierechtelijke of lidstaatrechtelijke bepaling die op de verwerkingsverantwoordelijke van toepassing is en die ook voorziet in passende maatregelen ter bescherming van de rechten en vrijheden en gerechtvaardigde belangen van de betrokkene; of
c)
berust op de uitdrukkelijke toestemming van de betrokkene.
3. In de in lid 2, punten a) en c), bedoelde gevallen treft de verwerkingsverantwoordelijke passende maatregelen ter bescherming van de rechten en vrijheden en gerechtvaardigde belangen van de betrokkene, waaronder ten minste het recht op menselijke tussenkomst van de verwerkingsverantwoordelijke, het recht om zijn standpunt kenbaar te maken en het recht om het besluit aan te vechten.
4. De in lid 2 bedoelde besluiten worden niet gebaseerd op de in artikel 9, lid 1, bedoelde bijzondere categorieën van persoonsgegevens, tenzij artikel 9, lid 2, punt a) of g), van toepassing is en er passende maatregelen ter bescherming van de gerechtvaardigde belangen van de betrokkene zijn getroffen.
Afdeling 5
Beperkingen
```

### gdpr-2016-679 p-05894f4deb48ebdeb046a87b (cited by lk-19bd1531-1897-4fd5-86fa-a87495e7f851, lk-c6d4630d-a066-4a3b-885a-4788c7a16f6a)

```text
Artikel 23
Beperkingen
1. De reikwijdte van de verplichtingen en rechten als bedoeld in de artikelen 12 tot en met 22 en artikel 34, alsmede in artikel 5 kan, voor zover de bepalingen van die artikelen overeenstemmen met de rechten en verplichtingen als bedoeld in de artikelen 12 tot en met 20, worden beperkt door middel van Unierechtelijke of lidstaatrechtelijke bepalingen die op de verwerkingsverantwoordelijke of de verwerker van toepassing zijn, op voorwaarde dat die beperking de wezenlijke inhoud van de grondrechten en fundamentele vrijheden onverlet laat en in een democratische samenleving een noodzakelijke en evenredige maatregel is ter waarborging van:
a)
de nationale veiligheid;
b)
landsverdediging;
c)
de openbare veiligheid;
d)
de voorkoming, het onderzoek, de opsporing en de vervolging van strafbare feiten of de tenuitvoerlegging van straffen, met inbegrip van de bescherming tegen en de voorkoming van gevaren voor de openbare veiligheid;
e)
andere belangrijke doelstellingen van algemeen belang van de Unie of van een lidstaat, met name een belangrijk economisch of financieel belang van de Unie of van een lidstaat, met inbegrip van monetaire, budgettaire en fiscale aangelegenheden, volksgezondheid en sociale zekerheid;
f)
de bescherming van de onafhankelijkheid van de rechter en gerechtelijke procedures;
g)
de voorkoming, het onderzoek, de opsporing en de vervolging van schendingen van de beroepscodes voor gereglementeerde beroepen;
h)
een taak op het gebied van toezicht, inspectie of regelgeving die verband houdt, al is het incidenteel, met de uitoefening van het openbaar gezag in de in de punten a), tot en met e) en punt g) bedoelde gevallen;
i)
```

### gdpr-2016-679 p-979f0adedb0d85383c3d2aca (context by lk-19bd1531-1897-4fd5-86fa-a87495e7f851, lk-c6d4630d-a066-4a3b-885a-4788c7a16f6a)

```text
de bescherming van de betrokkene of van de rechten en vrijheden van anderen;
j)
de inning van civielrechtelijke vorderingen.
2. De in lid 1 bedoelde wettelijke maatregelen bevatten met name specifieke bepalingen met betrekking tot, in voorkomend geval, ten minste:
a)
de doeleinden van de verwerking of van de categorieën van verwerking,
b)
de categorieën van persoonsgegevens,
c)
het toepassingsgebied van de ingevoerde beperkingen,
d)
de waarborgen ter voorkoming van misbruik of onrechtmatige toegang of doorgifte,
e)
de specificatie van de verwerkingsverantwoordelijke of de categorieën van verwerkingsverantwoordelijken,
f)
de opslagperiodes en de toepasselijke waarborgen, rekening houdend met de aard, de omvang en de doeleinden van de verwerking of van de categorieën van verwerking,
g)
de risico's voor de rechten en vrijheden van de betrokkenen, en
h)
het recht van betrokkenen om van de beperking op de hoogte te worden gesteld, tenzij dit afbreuk kan doen aan het doel van de beperking.
```

### privacy-act-2018 p-8650e1c11ffef2a0988c8030 (context by lk-19bd1531-1897-4fd5-86fa-a87495e7f851, lk-2182af7a-7d5e-4126-ae56-aabfe32e1ba9, lk-2cbe26f7-727e-47f9-b768-5a231cb62274, lk-c6d4630d-a066-4a3b-885a-4788c7a16f6a, lk-d73a9fb8-5ab3-4042-986b-755c53a58422)

```text
Art. 10/2. [1 In toepassing van artikel 125, § 1, 1°, van de wet van 13 juni 2005 betreffende de elektronische communicatie en onverminderd de toepassing van de Verordening en deze wet is de opslag van informatie of het verkrijgen van toegang tot informatie die reeds is opgeslagen in de eindapparatuur van een abonnee of een gebruiker slechts toegestaan op voorwaarde dat:
1° de betrokken abonnee of gebruiker, overeenkomstig de voorwaarden bepaald in de Verordening en in deze wet, duidelijke en precieze informatie krijgt over de doeleinden van de verwerking en zijn rechten op basis van de Verordening en van deze wet;
2° de abonnee of eindgebruiker zijn toestemming heeft gegeven na ingelicht te zijn overeenkomstig de bepaling onder 1°.
Het eerste lid is niet van toepassing voor de technische opslag van informatie of de toegang tot informatie opgeslagen in de eindapparatuur van een abonnee of een eindgebruiker met als uitsluitend doel de verzending van een communicatie via een elektronische-communicatienetwerk uit te voeren of een uitdrukkelijk door de abonnee of eindgebruiker gevraagde dienst te leveren wanneer dit hiervoor strikt noodzakelijk is.]1
----------
(1)<Ingevoegd bij W 2021-12-21/05, art. 256, 003; Inwerkingtreding : 10-01-2022>
HOOFDSTUK III. - Beperkingen op de rechten van de betrokkene
```

### privacy-act-2018 p-c77561df9e8dbb9df174fc9b (cited by lk-19bd1531-1897-4fd5-86fa-a87495e7f851, lk-2182af7a-7d5e-4126-ae56-aabfe32e1ba9, lk-2cbe26f7-727e-47f9-b768-5a231cb62274, lk-c6d4630d-a066-4a3b-885a-4788c7a16f6a, lk-d73a9fb8-5ab3-4042-986b-755c53a58422)

```text
Art. 11.§ 1. In toepassing van artikel 23 van de Verordening, zijn de artikelen 12 tot 22 en 34 van de Verordening alsook het principe van transparantie van de verwerking bedoeld in artikel 5 van de Verordening, niet van toepassing op verwerkingen van persoonsgegevens rechtstreeks of onrechtstreeks afkomstig van de overheden bedoeld in titel 3, ten aanzien van :
1° de overheden en personen bedoeld in artikelen 14, 16 en 19 van de wet van 30 november 1998 houdende regeling van de inlichtingen- en veiligheidsdiensten naar wie deze gegevens rechtstreeks of onrechtstreeks werden overgebracht door de overheden bedoeld in titel 3;
2° de overheden en personen bedoeld in artikel 2, eerste lid, 2°, van de wet van 10 juli 2006 betreffende de analyse van de dreiging en [1 in de artikelen 16 en 23, van de wet van 29 maart 2024 tot oprichting van de gemeenschappelijke gegevensbank "Terrorisme, Extremisme, Radicaliseringsproces" ("T.E.R.") en tot wijziging van de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens, de wet van 30 juli 2018 tot oprichting van lokale integrale veiligheidscellen inzake radicalisme, extremisme en terrorisme en de wet van 5 augustus 1992 op het politieambt]1, en die onder het toepassingsgebied van titel 1 vallen, en aan wie deze gegevens werden overgemaakt.
§ 2. De verwerkingsverantwoordelijke bedoeld in deze titel die in het bezit is van zulke gegevens deelt deze niet mee aan de betrokkene tenzij :
1° de wet hem hiertoe verplicht in het kader van een geschillenprocedure; of
2° de betrokken overheid bedoeld in titel 3 hem dit toestaat.
De verwerkingsverantwoordelijke of de bevoegde overheid deelt niet mee dat hij in het bezit is van gegevens die van overheden bedoeld in titel 3 afkomstig zijn.
§ 3. De beperkingen bedoeld in paragraaf 1 hebben eveneens betrekking op de logbestanden van de verwerkingen van een overheid bedoeld in titel 3 in de gegevensbanken van de verwerkingsverantwoordelijken bedoeld in deze titel waartoe de overheid rechtstreeks toegang heeft.
§ 4. De verwerkingsverantwoordelijke bedoeld in deze titel die gegevens verwerkt die rechtstreeks of onrechtstreeks afkomstig zijn van de overheden bedoeld in titel 3 beantwoordt minstens aan de volgende voorwaarden :
1° hij neemt de gepaste technische of organisatorische maatregelen om ervoor te zorgen dat de toegang tot de gegevens en de verwerkingsmogelijkheden beperkt zijn tot hetgeen de personen nodig hebben om hun functies uit te oefenen of tot hetgeen nodig is voor de behoeften van de dienst;
2° hij neemt de gepaste technische of organisatorische maatregelen om de persoonsgegevens te beschermen tegen toevallige of niet-toegestane vernietiging, tegen toevallig verlies en tegen wijziging of elke andere niet-toegestane verwerking van die gegevens.
De leden van het personeel van de verwerkingsverantwoordelijke die de gegevens bedoeld in het eerste lid verwerken, zijn bovendien gebonden door de discretieplicht.
§ 5. Wanneer een verzoek of een klacht aanhangig wordt gemaakt bij de toezichthoudende autoriteit bedoeld in de wet van 3 december 2017 tot oprichting van de Gegevensbeschermingsautoriteit, waarbij de verwerkingsverantwoordelijke melding maakt van de toepassing van dit artikel, wendt de toezichthoudende autoriteit eerste zich tot het Vast Comité I opdat het de nodige verificaties verricht bij de autoriteit bedoeld in titel 3.
Na ontvangst van het antwoord van het Vast Comité I, brengt de Gegevensbeschermingsautoriteit de betrokkene enkel op de hoogte van de resultaten van de verificatie die betrekking hebben op persoonsgegevens die niet van de autoriteiten bedoeld in titel 3 afkomstig zijn, die de toezichthoudende autoriteit wettelijk gehouden is mee te delen.
Indien het verzoek of de klacht enkel betrekking heeft op persoonsgegevens afkomstig van een autoriteit bedoeld in titel 3, antwoordt de Gegevensbeschermingsautoriteit, na ontvangst van het antwoord van het Vast Comité I, dat de nodige verificaties werden verricht.
----------
(1)<W 2024-03-29/15, art. 34, 007; Inwerkingtreding : 01-10-2024>
```

### privacy-act-2018 p-7910edae6b4c63e575722975 (context by lk-19bd1531-1897-4fd5-86fa-a87495e7f851, lk-2182af7a-7d5e-4126-ae56-aabfe32e1ba9, lk-2cbe26f7-727e-47f9-b768-5a231cb62274, lk-c6d4630d-a066-4a3b-885a-4788c7a16f6a, lk-d73a9fb8-5ab3-4042-986b-755c53a58422)

```text
Art. 12. In toepassing van artikel 23 van de Verordening, is een verwerkingsverantwoordelijke die persoonsgegevens meedeelt aan een overheid bedoeld in ondertitels 2 en 4 van titel 3 van deze wet niet onderworpen aan de artikelen 14.1.e en 15.1.c van de Verordening en aan artikel 20, § 1, 6°, van deze wet en mag de betrokkene niet van deze overdracht op de hoogte brengen.
```

### privacy-act-2018 p-9df73efe0a0f16670d7d8d35 (context by lk-19bd1531-1897-4fd5-86fa-a87495e7f851, lk-2182af7a-7d5e-4126-ae56-aabfe32e1ba9, lk-2cbe26f7-727e-47f9-b768-5a231cb62274, lk-d73a9fb8-5ab3-4042-986b-755c53a58422)

```text
Art. 13. Wanneer een overheid bedoeld in ondertitels 1 en 6 van titel 3 over een rechtstreekse toegang of over een rechtstreekse bevraging van een gegevensbank van de openbare of private sector beschikt, worden zijn verwerkingen van persoonsgegevens in deze gegevensbank beschermd door technische, organisatorische en individuele beveiligingsmaatregelen zodat alleen de volgende actoren toegang kunnen hebben tot de inhoud van deze verwerkingen om hun wettelijke toezichtsopdrachten uit te voeren :
1° de functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke van de gegevensbank;
2° de functionaris voor gegevensbescherming van de overheid bedoeld in de ondertitels 1 en 6 van titel 3;
3° de verwerkingsverantwoordelijke van de gegevensbank of zijn gemachtigde;
4° de verwerkingsverantwoordelijke van de overheid bedoeld in de ondertitels 1 en 6 van titel 3;
5° elke andere persoon bepaald in een protocol tussen de verwerkingsverantwoordelijken voor zover de toegang past in de uitvoering van de wettelijke toezichtsopdrachten van de functionarissen voor gegevensbescherming en de verwerkingsverantwoordelijken.
De in het eerste lid vermelde beveiligingsmaatregelen zijn bedoeld om de wettelijke verplichtingen met betrekking tot de bescherming van bronnen, de bescherming van de identiteit van de agenten of de discretie van de onderzoeken van de overheden bedoeld in ondertitels 1 en 6 van titel 3 te beschermen. Zij worden ter beschikking gesteld van de bevoegde toezichthoudende autoriteit.
Deze verwerkingen mogen enkel toegankelijk zijn voor andere doeleinden dan deze die verband houden met het toezicht indien deze doeleinden vastgelegd zijn in een protocolakkoord door de betrokken verwerkingsverantwoordelijken binnen de doeleinden voorzien door of krachtens een wet.
Het protocolakkoord duidt de persoon of personen aan waarvoor de toegang tot de logbestanden noodzakelijk is ter vervulling van elke doeleinde toegelaten in het derde lid.
De logbestanden en de in het eerste lid vermelde beveiligingsmaatregelen worden ter beschikking gesteld van het Vast Comité I.
De betrokken overheid bedoeld in titel 3 kan afwijken van het eerste lid wanneer de toegang tot zijn verwerkingen in een gegevensbank en de logbestanden geen afbreuk kan doen aan de belangen bedoeld in het tweede lid.
```

### privacy-act-2018 p-e22d19f6c38dbd4bf08f60fe (cited by lk-19bd1531-1897-4fd5-86fa-a87495e7f851, lk-2182af7a-7d5e-4126-ae56-aabfe32e1ba9, lk-2cbe26f7-727e-47f9-b768-5a231cb62274, lk-d73a9fb8-5ab3-4042-986b-755c53a58422)

```text
Art. 14. § 1. In toepassing van artikel 23 van de Verordening zijn de in de artikelen 12 tot 22 en 34 van de Verordening bedoelde rechten en het principe van transparantie van de verwerking bedoeld in artikel 5 van de Verordening niet van toepassing op de verwerkingen van gegevens die rechtstreeks of onrechtstreeks afkomstig zijn van de gerechtelijke overheden, de politiediensten, de algemene inspectie van de federale politie en de lokale politie, de Cel voor Financiële Informatieverwerking, de Algemene administratie van douane en accijnzen en de Passagiersinformatie-eenheid als bedoeld in titel 2, ten aanzien van :
1° de overheden, in de zin van artikel 5 van deze wet, aan wie de gegevens door de politiediensten werden bezorgd door of krachtens een wet, een decreet of een ordonnantie;
2° andere instanties en organen waaraan de gegevens werden bezorgd door of krachtens een wet, een decreet of een ordonnantie.
§ 2. De verwerkingsverantwoordelijke bedoeld in deze titel die in het bezit is van gegevens bedoeld in paragraaf 1 deelt deze niet mee aan de betrokkene tenzij :
1° de wet hem hiertoe verplicht in het kader van een geschillenprocedure; of
2° de gerechtelijke overheden, de politiediensten, de Algemene inspectie van de federale politie en de lokale politie, de Cel voor Financiële Informatieverwerking, de Algemene administratie van douane en accijnzen en de Passagiersinformatie-eenheid als bedoeld in paragraaf 1, elk voor de gegevens die hen betreffen, hem dit toestaan.
De verwerkingsverantwoordelijke of de bevoegde overheid deelt niet mee dat hij in het bezit is van gegevens die van hen afkomstig zijn.
§ 3. De beperkingen bedoeld in paragraaf 1 hebben eveneens betrekking op de logbestanden van de verwerkingen van de gerechtelijke overheden, de politiediensten, de algemene inspectie van de federale politie en de lokale politie, de Cel voor Financiële Informatieverwerking, de Algemene administratie van douane en accijnzen en de Passagiersinformatie-eenheid in de gegevensbanken van de verwerkingsverantwoordelijken bedoeld in deze titel waartoe deze rechstreeks toegang hebben.
Deze beperkingen zijn slechts van toepassing op de gegevens die aanvankelijk verwerkt werden voor de doeleinden bedoeld in artikel 27 van deze wet.
§ 4. De wettelijke waarborgen bedoeld in artikel 23.2 van de Verordening waaraan de overheden, organen of instellingen moeten beantwoorden, worden door of krachtens de wet bepaald.
De overheden, organen of instellingen die de gegevens verwerken die rechtstreeks of onrechtstreeks afkomstig zijn van de gerechtelijke overheden, de politiediensten, de algemene inspectie van de federale politie en de lokale politie, de Cel voor Financiële Informatieverwerking, de Algemene administratie van douane en accijnzen en de Passagiersinformatie-eenheid, beantwoorden minstens aan de volgende voorwaarden :
1° ze nemen de gepaste technische of organisatorische maatregelen om ervoor te zorgen dat de toegang tot de gegevens en de verwerkingsmogelijkheden beperkt zijn tot hetgeen de personen nodig hebben om hun functies uit te oefenen of tot hetgeen nodig is voor de behoeften van de dienst;
2° ze nemen de gepaste technische of organisatorische maatregelen om de persoonsgegevens te beschermen tegen toevallige of niet-toegestane vernietiging, tegen toevallig verlies en tegen wijziging of elke andere niet-toegestane verwerking van die gegevens.
De leden van de overheden, organen of instellingen die de gegevens bedoeld in § 1 verwerken, zijn bovendien gebonden door de discretieplicht.
§ 5. Elk verzoek dat betrekking heeft op de uitoefening van de rechten bedoeld in de artikelen 12 tot 22 van de Verordening en dat gericht is aan een overheid, orgaan en organisme vermeld in § 1, 1° en 2°, wordt zo snel mogelijk aan de Gegevensbeschermingsautoriteit bedoeld in de wet van 3 december 2017 tot oprichting van de Gegevensbeschermingsautoriteit bezorgd.
Wanneer de Gegevensbeschermingsautoriteit rechtstreeks gevat wordt door de betrokkene of door de verwerkingsverantwoordelijke die melding maakt van de toepassing van dit artikel, verricht ze de nodige verificaties bij de betrokken overheden, organen of organismes.
Wanneer de Gegevensbeschermingsautoriteit gevat werd door de betrokkene, informeert ze de betrokkene volgens de vastgelegde wettelijke nadere regels.
§ 6. Wanneer de verwerking betrekking heeft op gegevens die aanvankelijk verwerkt werden door de politiediensten of de Algemene Inspectie van de federale politie en de lokale politie, richt de Gegevensbeschermingsautoriteit die rechtstreeks gevat wordt door de betrokkene of de verwerkingsverantwoordelijke die melding maakt van de toepassing van dit artikel, zich tot de toezichthoudende autoriteit bedoeld in artikel 71 opdat deze de nodige verificaties bij de bevoegde overheden, organen of instellingen verricht.
Wanneer de Gegevensbeschermingsautoriteit gevat werd door de betrokkene, na ontvangst van het antwoord van de autoriteit bedoeld in artikel 71, informeert de Gegevensbeschermingsautoriteit de betrokkene volgens de vastgelegde wettelijke nadere regels.
§ 7. Wanneer de verwerking betrekking heeft op gegevens die aanvankelijk verwerkt werden door de gerechtelijke overheden, richt de Gegevensbeschermingsautoriteit die rechtstreeks gevat wordt door de betrokkene of de verwerkingsverantwoordelijke die melding maakt van de toepassing van dit artikel, zich tot de toezichthoudende autoriteit die bevoegd is voor de gerechtelijke overheden opdat deze de nodige verificaties bij de bevoegde overheden, organen of instellingen, bedoeld in § 1, 1° en 2°, verricht.
```

### privacy-act-2018 p-aa9809f19c455a49327a4480 (context by lk-19bd1531-1897-4fd5-86fa-a87495e7f851, lk-2182af7a-7d5e-4126-ae56-aabfe32e1ba9, lk-2cbe26f7-727e-47f9-b768-5a231cb62274, lk-d73a9fb8-5ab3-4042-986b-755c53a58422)

```text
Wanneer de Gegevensbeschermingsautoriteit gevat werd door de betrokkene, na ontvangst van het antwoord van de toezichthoudende autoriteit die bevoegd is voor de gerechtelijke overheden, informeert de Gegevensbeschermingsautoriteit de betrokkene volgens de vastgelegde wettelijke nadere regels.
```

### gdpr-2016-679 p-888e75fd87c0e18a7ca3b330 (context by lk-19bd1531-1897-4fd5-86fa-a87495e7f851, lk-454299dd-0a9e-45bf-956c-dcc770db654c, lk-5504185f-fd0c-41b3-9f8f-3bc447dbbcdd, lk-c6d4630d-a066-4a3b-885a-4788c7a16f6a, lk-eb28a4f1-0a30-4def-90ca-5676a9694e97)

```text
Artikel 1
Onderwerp en doelstellingen
1. Bij deze verordening worden regels vastgesteld betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van persoonsgegevens.
2. Deze verordening beschermt de grondrechten en de fundamentele vrijheden van natuurlijke personen en met name hun recht op bescherming van persoonsgegevens.
3. Het vrije verkeer van persoonsgegevens in de Unie wordt noch beperkt noch verboden om redenen die verband houden met de bescherming van natuurlijke personen ten aanzien van de verwerking van persoonsgegevens.
```

### gdpr-2016-679 p-58edb8cc9e1eb49eb93b1fc9 (cited by lk-19bd1531-1897-4fd5-86fa-a87495e7f851, lk-454299dd-0a9e-45bf-956c-dcc770db654c, lk-5504185f-fd0c-41b3-9f8f-3bc447dbbcdd, lk-c6d4630d-a066-4a3b-885a-4788c7a16f6a, lk-eb28a4f1-0a30-4def-90ca-5676a9694e97)

```text
Artikel 2
Materieel toepassingsgebied
1. Deze verordening is van toepassing op de geheel of gedeeltelijk geautomatiseerde verwerking, alsmede op de verwerking van persoonsgegevens die in een bestand zijn opgenomen of die bestemd zijn om daarin te worden opgenomen.
2. Deze verordening is niet van toepassing op de verwerking van persoonsgegevens:
a)
in het kader van activiteiten die buiten de werkingssfeer van het Unierecht vallen;
b)
door de lidstaten bij de uitvoering van activiteiten die binnen de werkingssfeer van titel V, hoofdstuk 2, VEU vallen;
c)
door een natuurlijke persoon bij de uitoefening van een zuiver persoonlijke of huishoudelijke activiteit;
d)
door de bevoegde autoriteiten met het oog op de voorkoming, het onderzoek, de opsporing en de vervolging van strafbare feiten of de tenuitvoerlegging van straffen, met inbegrip van de bescherming tegen en de voorkoming van gevaren voor de openbare veiligheid.
3. Op de verwerking van persoonsgegevens door de instellingen, organen en instanties van de Unie is Verordening (EG) nr. 45/2001 van toepassing. Verordening (EG) nr. 45/2001 en andere rechtshandelingen van de Unie die van toepassing zijn op een dergelijke verwerking van persoonsgegevens worden overeenkomstig artikel 98 aan de beginselen en regels van de onderhavige verordening aangepast.
4. Deze verordening laat de toepassing van Richtlijn 2000/31/EG, en met name van de regels in de artikelen 12 tot en met 15 van die richtlijn betreffende de aansprakelijkheid van als tussenpersoon optredende dienstverleners onverlet.
```

### gdpr-2016-679 p-9ba7370fc5b43a7d6df58b54 (cited by lk-19bd1531-1897-4fd5-86fa-a87495e7f851, lk-454299dd-0a9e-45bf-956c-dcc770db654c, lk-5504185f-fd0c-41b3-9f8f-3bc447dbbcdd, lk-c6d4630d-a066-4a3b-885a-4788c7a16f6a, lk-eb28a4f1-0a30-4def-90ca-5676a9694e97)

```text
Artikel 3
Territoriaal toepassingsgebied
1. Deze verordening is van toepassing op de verwerking van persoonsgegevens in het kader van de activiteiten van een vestiging van een verwerkingsverantwoordelijke of een verwerker in de Unie, ongeacht of de verwerking in de Unie al dan niet plaatsvindt.
2. Deze verordening is van toepassing op de verwerking van persoonsgegevens van betrokkenen die zich in de Unie bevinden, door een niet in de Unie gevestigde verwerkingsverantwoordelijke of verwerker, wanneer de verwerking verband houdt met:
a)
het aanbieden van goederen of diensten aan deze betrokkenen in de Unie, ongeacht of een betaling door de betrokkenen is vereist; of
b)
het monitoren van hun gedrag, voor zover dit gedrag in de Unie plaatsvindt.
3. Deze verordening is van toepassing op de verwerking van persoonsgegevens door een verwerkingsverantwoordelijke die niet in de Unie is gevestigd, maar op een plaats waar krachtens het internationaal publiekrecht het lidstatelijke recht van toepassing is.
```

### gdpr-2016-679 p-65ca0541b970c8dbca0145be (context by lk-19bd1531-1897-4fd5-86fa-a87495e7f851, lk-454299dd-0a9e-45bf-956c-dcc770db654c, lk-5504185f-fd0c-41b3-9f8f-3bc447dbbcdd, lk-eb28a4f1-0a30-4def-90ca-5676a9694e97)

```text
Artikel 4
Definities
Voor de toepassing van deze verordening wordt verstaan onder:
1) „persoonsgegevens”: alle informatie over een geïdentificeerde of identificeerbare natuurlijke persoon („de betrokkene”); als identificeerbaar wordt beschouwd een natuurlijke persoon die direct of indirect kan worden geïdentificeerd, met name aan de hand van een identificator zoals een naam, een identificatienummer, locatiegegevens, een online identificator of van een of meer elementen die kenmerkend zijn voor de fysieke, fysiologische, genetische, psychische, economische, culturele of sociale identiteit van die natuurlijke persoon;
2) „verwerking”: een bewerking of een geheel van bewerkingen met betrekking tot persoonsgegevens of een geheel van persoonsgegevens, al dan niet uitgevoerd via geautomatiseerde procedés, zoals het verzamelen, vastleggen, ordenen, structureren, opslaan, bijwerken of wijzigen, opvragen, raadplegen, gebruiken, verstrekken door middel van doorzending, verspreiden of op andere wijze ter beschikking stellen, aligneren of combineren, afschermen, wissen of vernietigen van gegevens;
3) „beperken van de verwerking”: het markeren van opgeslagen persoonsgegevens met als doel de verwerking ervan in de toekomst te beperken;
4) „profilering”: elke vorm van geautomatiseerde verwerking van persoonsgegevens waarbij aan de hand van persoonsgegevens bepaalde persoonlijke aspecten van een natuurlijke persoon worden geëvalueerd, met name met de bedoeling zijn beroepsprestaties, economische situatie, gezondheid, persoonlijke voorkeuren, interesses, betrouwbaarheid, gedrag, locatie of verplaatsingen te analyseren of te voorspellen;
5) „pseudonimisering”: het verwerken van persoonsgegevens op zodanige wijze dat de persoonsgegevens niet meer aan een specifieke betrokkene kunnen worden gekoppeld zonder dat er aanvullende gegevens worden gebruikt, mits deze aanvullende gegevens apart worden bewaard en technische en organisatorische maatregelen worden genomen om ervoor te zorgen dat de persoonsgegevens niet aan een geïdentificeerde of identificeerbare natuurlijke persoon worden gekoppeld;
6) „bestand”: elk gestructureerd geheel van persoonsgegevens die volgens bepaalde criteria toegankelijk zijn, ongeacht of dit geheel gecentraliseerd of gedecentraliseerd is dan wel op functionele of geografische gronden is verspreid;
7) „verwerkingsverantwoordelijke”: een natuurlijke persoon of rechtspersoon, een overheidsinstantie, een dienst of een ander orgaan die/dat, alleen of samen met anderen, het doel van en de middelen voor de verwerking van persoonsgegevens vaststelt; wanneer de doelstellingen van en de middelen voor deze verwerking in het Unierecht of het lidstatelijke recht worden vastgesteld, kan daarin worden bepaald wie de verwerkingsverantwoordelijke is of volgens welke criteria deze wordt aangewezen;
8) „verwerker”: een natuurlijke persoon of rechtspersoon, een overheidsinstantie, een dienst of een ander orgaan die/dat ten behoeve van de verwerkingsverantwoordelijke persoonsgegevens verwerkt;
9) „ontvanger”: een natuurlijke persoon of rechtspersoon, een overheidsinstantie, een dienst of een ander orgaan, al dan niet een derde, aan wie/waaraan de persoonsgegevens worden verstrekt. Overheidsinstanties die mogelijk persoonsgegevens ontvangen in het kader van een bijzonder onderzoek overeenkomstig het Unierecht of het lidstatelijke recht gelden echter niet als ontvangers; de verwerking van die gegevens door die overheidsinstanties strookt met de gegevensbeschermingsregels die op het betreffende verwerkingsdoel van toepassing zijn;
10) „derde”: een natuurlijke persoon of rechtspersoon, een overheidsinstantie, een dienst of een ander orgaan, niet zijnde de betrokkene, noch de verwerkingsverantwoordelijke, noch de verwerker, noch de personen die onder rechtstreeks gezag van de verwerkingsverantwoordelijke of de verwerker gemachtigd zijn om de persoonsgegevens te verwerken;
11) „toestemming” van de betrokkene: elke vrije, specifieke, geïnformeerde en ondubbelzinnige wilsuiting waarmee de betrokkene door middel van een verklaring of een ondubbelzinnige actieve handeling hem betreffende verwerking van persoonsgegevens aanvaardt;
12) „inbreuk in verband met persoonsgegevens”: een inbreuk op de beveiliging die per ongeluk of op onrechtmatige wijze leidt tot de vernietiging, het verlies, de wijziging of de ongeoorloofde verstrekking van of de ongeoorloofde toegang tot doorgezonden, opgeslagen of anderszins verwerkte gegevens;
13) „genetische gegevens”: persoonsgegevens die verband houden met de overgeërfde of verworven genetische kenmerken van een natuurlijke persoon die unieke informatie verschaffen over de fysiologie of de gezondheid van die natuurlijke persoon en die met name voortkomen uit een analyse van een biologisch monster van die natuurlijke persoon;
14) „biometrische gegevens”: persoonsgegevens die het resultaat zijn van een specifieke technische verwerking met betrekking tot de fysieke, fysiologische of gedragsgerelateerde kenmerken van een natuurlijke persoon op grond waarvan eenduidige identificatie van die natuurlijke persoon mogelijk is of wordt bevestigd, zoals gezichtsafbeeldingen of vingerafdrukgegevens;
15) „gegevens over gezondheid”: persoonsgegevens die verband houden met de fysieke of mentale gezondheid van een natuurlijke persoon, waaronder gegevens over verleende gezondheidsdiensten waarmee informatie over zijn gezondheidstoestand wordt gegeven;
16) „hoofdvestiging”:
a)
```

### gdpr-2016-679 p-8731bbc619450c4968f23b57 (context by lk-19bd1531-1897-4fd5-86fa-a87495e7f851, lk-2182af7a-7d5e-4126-ae56-aabfe32e1ba9, lk-2cbe26f7-727e-47f9-b768-5a231cb62274, lk-3d784c1c-d67e-4900-8498-07d1a0c8b8f4, lk-454299dd-0a9e-45bf-956c-dcc770db654c, lk-5504185f-fd0c-41b3-9f8f-3bc447dbbcdd, lk-b89bbc6c-ed5b-4564-976b-0617e89cd4e1, lk-c6d4630d-a066-4a3b-885a-4788c7a16f6a, lk-d73a9fb8-5ab3-4042-986b-755c53a58422, lk-eb28a4f1-0a30-4def-90ca-5676a9694e97)

```text
Artikel 98
Toetsing van andere Unierechtshandelingen inzake gegevensbescherming
Indien passend dient de Commissie wetgevingsvoorstellen in teneinde andere Unierechtshandelingen betreffende de bescherming van persoonsgegevens te wijzigen en aldus een uniforme en consequente bescherming van natuurlijke personen te garanderen in verband met verwerking. Het gaat hierbij met name om de regels betreffende de bescherming van natuurlijke personen in verband met verwerking door instellingen, organen en instanties van de Unie, en betreffende het vrije verkeer van die gegevens.
```

### gdpr-2016-679 p-36f235da62bfe09e1ad6619e (cited by lk-19bd1531-1897-4fd5-86fa-a87495e7f851, lk-2182af7a-7d5e-4126-ae56-aabfe32e1ba9, lk-2cbe26f7-727e-47f9-b768-5a231cb62274, lk-3d784c1c-d67e-4900-8498-07d1a0c8b8f4, lk-454299dd-0a9e-45bf-956c-dcc770db654c, lk-5504185f-fd0c-41b3-9f8f-3bc447dbbcdd, lk-b89bbc6c-ed5b-4564-976b-0617e89cd4e1, lk-c6d4630d-a066-4a3b-885a-4788c7a16f6a, lk-d73a9fb8-5ab3-4042-986b-755c53a58422, lk-eb28a4f1-0a30-4def-90ca-5676a9694e97)

```text
Artikel 99
Inwerkingtreding en toepassing
1. Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
2. Zij is van toepassing met ingang van 25 mei 2018.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
Gedaan te Brussel, 27 april 2016.
Voor het Europees Parlement
De voorzitter
M. SCHULZ
Voor de Raad
De voorzitter
J.A. HENNIS-PLASSCHAERT
(1) PB C 229 van 31.7.2012, blz. 90.
(2) PB C 391 van 18.12.2012, blz. 127.
(3) Standpunt van het Europees Parlement van 12 maart 2014 (nog niet bekendgemaakt in het Publicatieblad) en standpunt van de Raad op eerste lezing van 8 april 2016 (nog niet bekendgemaakt in het Publicatieblad). Standpunt van het Europees Parlement van 14 april 2016.
(4) Richtlijn 95/46/EG van het Europees Parlement en de Raad van 24 oktober 1995 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens (PB L 281 van 23.11.1995, blz. 31).
(5) Aanbeveling 2003/361/EG van de Commissie van 6 mei 2003 betreffende de definitie van kleine, middelgrote en micro-ondernemingen (C(2003) 1422) (PB L 124 van 20.5.2003, blz. 36).
(6) Verordening (EG) nr. 45/2001 van het Europees Parlement en de Raad van 18 december 2000 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens door de communautaire instellingen en organen en betreffende het vrije verkeer van die gegevens (PB L 8 van 12.1.2001, blz. 1).
(7) Richtlijn (EU) 2016/680 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens door bevoegde autoriteiten met het oog op de voorkoming, het onderzoek, de opsporing en de vervolging van strafbare feiten of de tenuitvoerlegging van straffen, en betreffende het vrije verkeer van die gegevens en tot intrekking van Kaderbesluit 2008/977/JBZ van de Raad (zie bladzijde 89 van dit Publicatieblad).
(8) Richtlijn 2000/31/EG van het Europees Parlement en de Raad van 8 juni 2000 betreffende bepaalde juridische aspecten van de diensten van de informatiemaatschappij, met name de elektronische handel, in de interne markt („Richtlijn inzake elektronische handel”) (PB L 178 van 17.7.2000, blz. 1).
```

### gdpr-2016-679 p-88594c3fbec7935b4036125b (context by lk-19bd1531-1897-4fd5-86fa-a87495e7f851, lk-2182af7a-7d5e-4126-ae56-aabfe32e1ba9, lk-2cbe26f7-727e-47f9-b768-5a231cb62274, lk-3d784c1c-d67e-4900-8498-07d1a0c8b8f4, lk-454299dd-0a9e-45bf-956c-dcc770db654c, lk-5504185f-fd0c-41b3-9f8f-3bc447dbbcdd, lk-b89bbc6c-ed5b-4564-976b-0617e89cd4e1, lk-c6d4630d-a066-4a3b-885a-4788c7a16f6a, lk-d73a9fb8-5ab3-4042-986b-755c53a58422, lk-eb28a4f1-0a30-4def-90ca-5676a9694e97)

```text
(9) Richtlijn 2011/24/EU van het Europees Parlement en de Raad van 9 maart 2011 betreffende de toepassing van de rechten van patiënten bij grensoverschrijdende gezondheidszorg (PB L 88 van 4.4.2011, blz. 45).
(10) Richtlijn 93/13/EEG van de Raad van 5 april 1993 betreffende oneerlijke bedingen in consumentenovereenkomsten (PB L 95 van 21.4.1993, blz. 29).
(11) Verordening (EG) nr. 1338/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende communautaire statis-tieken over de volksgezondheid en de gezondheid en veiligheid op het werk (PB L 354 van 31.12.2008, blz. 70).
(12) Verordening (EU) nr. 182/2011 van het Europees Parlement en de Raad van 16 februari 2011 tot vaststelling van de algemene voorschriften en beginselen die van toepassing zijn op de wijze waarop de lidstaten de uitoefening van de uitvoeringsbevoegdheden door de Commissie controleren (PB L 55 van 28.2.2011, blz. 13).
(13) Verordening (EU) nr. 1215/2012 van het Europees Parlement en de Raad van 12 december 2012 betreffende de rechterlijke bevoegdheid, de erkenning en de tenuitvoerlegging van beslissingen in burgerlijke en handelszaken (PB L 351 van 20.12.2012, blz. 1).
(14) Richtlijn 2003/98/EG van het Europees Parlement en de Raad van 17 november 2003 inzake het hergebruik van overheidsinformatie (PB L 345 van 31.12.2003, blz. 90).
(15) Verordening (EU) nr. 536/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende klinische proeven met geneesmiddelen voor menselijk gebruik en tot intrekking van Richtlijn 2001/20/EG (PB L 158 van 27.5.2014, blz. 1).
(16) Verordening (EG) nr. 223/2009 van het Europees Parlement en de Raad van 11 maart 2009 betreffende de Europese statistiek en tot intrekking van Verordening (EG, Euratom) nr. 1101/2008 van het Europees Parlement en de Raad betreffende de toezending van onder de statistische geheimhoudingsplicht vallende gegevens aan het Bureau voor de Statistiek van de Europese Gemeenschappen, Verordening (EG) nr. 322/97 van de Raad betreffende de communautaire statistiek en Besluit 89/382/EEG, Euratom van de Raad tot oprichting van een Comité statistisch programma van de Europese Gemeenschappen (PB L 87 van 31.3.2009, blz. 164).
(17) PB C 192 van 30.6.2012, blz. 7.
(18) Richtlijn 2002/58/EG van het Europees Parlement en de Raad van 12 juli 2002 betreffende de verwerking van persoonsgegevens en de bescherming van de persoonlijke levenssfeer in de sector elektronische communicatie (richtlijn betreffende privacy en elektronische communicatie) (PB L 201 van 31.7.2002, blz. 37).
(19) Richtlijn (EU) 2015/1535 van het Europees Parlement en de Raad van 9 september 2015 betreffende een informatieprocedure op het gebied van technische voorschriften en regels betreffende de diensten van de informatiemaatschappij (PB L 241 van 17.9.2015, blz. 1).
(20) Verordening (EG) nr. 765/2008 van het Europees Parlement en de Raad van 9 juli 2008 tot vaststelling van de eisen inzake accreditatie en markttoezicht betreffende het verhandelen van producten en tot intrekking van Verordening (EEG) nr. 339/93 (PB L 218 van 13.8.2008, blz. 30).
(21) Verordening (EG) nr. 1049/2001 van het Europees Parlement en de Raad van 30 mei 2001 inzake de toegang van het publiek tot documenten van het Europees Parlement, de Raad en de Commissie (PB L 145 van 31.5.2001, blz. 43).
```

### privacy-act-2018 p-4e45a3f582a2fc1f704de13e (context by lk-19bd1531-1897-4fd5-86fa-a87495e7f851, lk-2182af7a-7d5e-4126-ae56-aabfe32e1ba9, lk-2cbe26f7-727e-47f9-b768-5a231cb62274, lk-3d784c1c-d67e-4900-8498-07d1a0c8b8f4, lk-5504185f-fd0c-41b3-9f8f-3bc447dbbcdd, lk-b89bbc6c-ed5b-4564-976b-0617e89cd4e1, lk-c6d4630d-a066-4a3b-885a-4788c7a16f6a, lk-d73a9fb8-5ab3-4042-986b-755c53a58422, lk-eb28a4f1-0a30-4def-90ca-5676a9694e97)

```text
Artikel 15, § 3, van de wet van 25 december 2016 betreffende de verwerking van passagiersgegevens wordt opgeheven.
HOOFDSTUK III. - Inwerkingtreding en overgangsbepalingen
```

### privacy-act-2018 p-b3881941a63e92065c607bb6 (cited by lk-19bd1531-1897-4fd5-86fa-a87495e7f851, lk-2182af7a-7d5e-4126-ae56-aabfe32e1ba9, lk-2cbe26f7-727e-47f9-b768-5a231cb62274, lk-3d784c1c-d67e-4900-8498-07d1a0c8b8f4, lk-5504185f-fd0c-41b3-9f8f-3bc447dbbcdd, lk-b89bbc6c-ed5b-4564-976b-0617e89cd4e1, lk-c6d4630d-a066-4a3b-885a-4788c7a16f6a, lk-d73a9fb8-5ab3-4042-986b-755c53a58422, lk-eb28a4f1-0a30-4def-90ca-5676a9694e97)

```text
Art. 281. Deze wet treedt in werking de dag waarop ze in het Belgisch Staatsblad wordt bekendgemaakt.
In afwijking van het eerste lid treedt artikel 20 in werking op de eerste dag van de maand die volgt op het verstrijken van een termijn van zes maanden die ingaat de dag na de bekendmaking van deze wet in het Belgisch Staatsblad.
```

### privacy-act-2018 p-b904f9a5f8332dbb9aac4477 (context by lk-19bd1531-1897-4fd5-86fa-a87495e7f851, lk-2182af7a-7d5e-4126-ae56-aabfe32e1ba9, lk-2cbe26f7-727e-47f9-b768-5a231cb62274, lk-3d784c1c-d67e-4900-8498-07d1a0c8b8f4, lk-5504185f-fd0c-41b3-9f8f-3bc447dbbcdd, lk-b89bbc6c-ed5b-4564-976b-0617e89cd4e1, lk-c6d4630d-a066-4a3b-885a-4788c7a16f6a, lk-d73a9fb8-5ab3-4042-986b-755c53a58422, lk-eb28a4f1-0a30-4def-90ca-5676a9694e97)

```text
Art. 282. De wettelijke verplichtingen zoals vastgelegd in de Verordening en in deze wet doen geen afbreuk aan de rechtsgeldigheid van de persoonsgegevensverwerkingen die de verwerkingsverantwoordelijke of de verwerker heeft verricht vóór de inwerkingtreding van voormelde verplichtingen.
```

### privacy-act-2018 p-f73dce51b5e949546d38e9d3 (context by lk-19bd1531-1897-4fd5-86fa-a87495e7f851, lk-2182af7a-7d5e-4126-ae56-aabfe32e1ba9, lk-2cbe26f7-727e-47f9-b768-5a231cb62274, lk-3d784c1c-d67e-4900-8498-07d1a0c8b8f4, lk-5504185f-fd0c-41b3-9f8f-3bc447dbbcdd, lk-b89bbc6c-ed5b-4564-976b-0617e89cd4e1, lk-c6d4630d-a066-4a3b-885a-4788c7a16f6a, lk-d73a9fb8-5ab3-4042-986b-755c53a58422, lk-eb28a4f1-0a30-4def-90ca-5676a9694e97)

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
Dossiernummer : 2018073046
Naar boven
Naar boven
```

### privacy-act-2018 p-21289a5bc73c89b6f3c174b0 (cited by lk-19bd1531-1897-4fd5-86fa-a87495e7f851, lk-2182af7a-7d5e-4126-ae56-aabfe32e1ba9, lk-2cbe26f7-727e-47f9-b768-5a231cb62274, lk-3d784c1c-d67e-4900-8498-07d1a0c8b8f4, lk-5504185f-fd0c-41b3-9f8f-3bc447dbbcdd, lk-b89bbc6c-ed5b-4564-976b-0617e89cd4e1, lk-c6d4630d-a066-4a3b-885a-4788c7a16f6a, lk-d73a9fb8-5ab3-4042-986b-755c53a58422, lk-eb28a4f1-0a30-4def-90ca-5676a9694e97)

```text
Titel
2018040581
30 JULI 2018. - Wet betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens(NOTA : Raadpleging van vroegere versies vanaf 05-09-2018 en tekstbijwerking tot 02-04-2026)
Bron: Justitie - Binnenlandse Zaken - Landsverdediging
Publicatie: 5 september 2018
Nummer: 2018040581
bladzijde: 68616
Dossiernummer: 2018-07-30/46
Inwerkingtreding :
5 september 2018 (Art.254) (Art.255) (Art.256) (Art.257) (Art.258) (Art.259) (Art.260 (Art.261) (Art.262) (Art.263) (Art.264) (Art.265) (Art.266) (Art.267) (Art.268) (Art.269) (Art.270) (Art.272) (Art.273) (Art.274) (Art.275) (Art.276) (Art.277) (Art.278) (Art.279) (Art.280) (Art.281) .
1 april 2019 (Art.20)
Deze tekst heeft de volgende teksten gewijzigd:
1993009167 2001009176 2003014296 2017031916 1991009963 2017010166
8 gearchiveerde versies
16 uitvoeringbesluiten
```

### privacy-act-2018 p-63bb77713923fcf94ea31bbd (context by lk-19bd1531-1897-4fd5-86fa-a87495e7f851, lk-2182af7a-7d5e-4126-ae56-aabfe32e1ba9, lk-2cbe26f7-727e-47f9-b768-5a231cb62274, lk-3d784c1c-d67e-4900-8498-07d1a0c8b8f4, lk-5504185f-fd0c-41b3-9f8f-3bc447dbbcdd, lk-b89bbc6c-ed5b-4564-976b-0617e89cd4e1, lk-c6d4630d-a066-4a3b-885a-4788c7a16f6a, lk-d73a9fb8-5ab3-4042-986b-755c53a58422, lk-eb28a4f1-0a30-4def-90ca-5676a9694e97)

```text
Inhoudstafel
VOORAFGAANDE TITEL. - Inleidende bepalingen
```

### gdpr-2016-679 p-831e9a3e36574444e45b880f (context by lk-2182af7a-7d5e-4126-ae56-aabfe32e1ba9, lk-2cbe26f7-727e-47f9-b768-5a231cb62274, lk-d73a9fb8-5ab3-4042-986b-755c53a58422)

```text
Artikel 20
Recht op overdraagbaarheid van gegevens
1. De betrokkene heeft het recht de hem betreffende persoonsgegevens, die hij aan een verwerkingsverantwoordelijke heeft verstrekt, in een gestructureerde, gangbare en machineleesbare vorm te verkrijgen, en hij heeft het recht die gegevens aan een andere verwerkingsverantwoordelijke over te dragen, zonder daarbij te worden gehinderd door de verwerkingsverantwoordelijke aan wie de persoonsgegevens waren verstrekt, indien:
a)
de verwerking berust op toestemming uit hoofde van artikel 6, lid 1, punt a), of artikel 9, lid 2, punt a), of op een overeenkomst uit hoofde van artikel 6, lid 1, punt b); en
b)
de verwerking via geautomatiseerde procedés wordt verricht.
2. Bij de uitoefening van zijn recht op gegevensoverdraagbaarheid uit hoofde van lid 1 heeft de betrokkene het recht dat de persoonsgegevens, indien dit technisch mogelijk is, rechtstreeks van de ene verwerkingsverantwoordelijke naar de andere worden doorgezonden.
3. De uitoefening van het in lid 1 van dit artikel bedoelde recht laat artikel 17 onverlet. Dat recht geldt niet voor de verwerking die noodzakelijk is voor de vervulling van een taak van algemeen belang of van een taak in het kader van de uitoefening van het openbaar gezag dat aan de verwerkingsverantwoordelijke is verleend.
4. Het in lid 1 bedoelde recht doet geen afbreuk aan de rechten en vrijheden van anderen.
Afdeling 4
Recht van bezwaar en geautomatiseerde individuele besluitvorming
```

### gdpr-2016-679 p-f19d3ae34a2d7168472543f5 (cited by lk-2182af7a-7d5e-4126-ae56-aabfe32e1ba9, lk-2cbe26f7-727e-47f9-b768-5a231cb62274, lk-d73a9fb8-5ab3-4042-986b-755c53a58422)

```text
Artikel 21
Recht van bezwaar
1. De betrokkene heeft te allen tijde het recht om vanwege met zijn specifieke situatie verband houdende redenen bezwaar te maken tegen de verwerking van hem betreffende persoonsgegevens op basis van artikel 6, lid 1, onder e) of f), van artikel 6, lid 1, met inbegrip van profilering op basis van die bepalingen. De verwerkingsverantwoordelijke staakt de verwerking van de persoonsgegevens tenzij hij dwingende gerechtvaardigde gronden voor de verwerking aanvoert die zwaarder wegen dan de belangen, rechten en vrijheden van de betrokkene of die verband houden met de instelling, uitoefening of onderbouwing van een rechtsvordering.
2. Wanneer persoonsgegevens ten behoeve van direct marketing worden verwerkt, heeft de betrokkene te allen tijde het recht bezwaar te maken tegen de verwerking van hem betreffende persoonsgegevens voor dergelijke marketing, met inbegrip van profilering die betrekking heeft op direct marketing.
3. Wanneer de betrokkene bezwaar maakt tegen verwerking ten behoeve van direct marketing, worden de persoonsgegevens niet meer voor deze doeleinden verwerkt.
4. Het in de leden 1 en 2 bedoelde recht wordt uiterlijk op het moment van het eerste contact met de betrokkene uitdrukkelijk onder de aandacht van de betrokkene gebracht en duidelijk en gescheiden van enige andere informatie weergegeven.
5. In het kader van het gebruik van diensten van de informatiemaatschappij, en niettegenstaande Richtlijn 2002/58/EG, mag de betrokkene zijn recht van bezwaar uitoefenen via geautomatiseerde procedés waarbij wordt gebruikgemaakt van technische specificaties.
6. Wanneer persoonsgegevens overeenkomstig artikel 89, lid 1, met het oog op wetenschappelijk of historisch onderzoek of statistische doeleinden worden verwerkt, heeft de betrokkene het recht om met zijn specifieke situatie verband houdende redenen bezwaar te maken tegen de verwerking van hem betreffende persoonsgegevens, tenzij de verwerking noodzakelijk is voor de uitvoering van een taak van algemeen belang.
```

### gdpr-2016-679 p-4e36b8bc3e1c39037e415844 (cited by lk-3d784c1c-d67e-4900-8498-07d1a0c8b8f4)

```text
een beoordeling van de in lid 1 bedoelde risico's voor de rechten en vrijheden van betrokkenen; en
d)
de beoogde maatregelen om de risico's aan te pakken, waaronder waarborgen, veiligheidsmaatregelen en mechanismen om de bescherming van persoonsgegevens te garanderen en om aan te tonen dat aan deze verordening is voldaan, met inachtneming van de rechten en gerechtvaardigde belangen van de betrokkenen en andere personen in kwestie.
8. Bij het beoordelen van het effect van de door een verwerkingsverantwoordelijke of verwerker verrichte verwerkingen, en met name ter wille van een gegevensbeschermingseffectbeoordeling, wordt de naleving van de in artikel 40 bedoelde goedgekeurde gedragscodes naar behoren in aanmerking genomen.
9. De verwerkingsverantwoordelijke vraagt in voorkomend geval de betrokkenen of hun vertegenwoordigers naar hun mening over de voorgenomen verwerking, met inachtneming van de bescherming van commerciële of algemene belangen of de beveiliging van verwerkingen.
10. Wanneer verwerking uit hoofde van artikel 6, lid 1, onder c) of e), haar rechtsgrond heeft in het Unierecht of in het recht van de lidstaat dat op de verwerkingsverantwoordelijke van toepassing is, de specifieke verwerking of geheel van verwerkingen in kwestie daarbij wordt geregeld, en er reeds als onderdeel van een algemene effectbeoordeling in het kader van de vaststelling van deze rechtsgrond een gegevensbeschermingseffectbeoordeling is uitgevoerd, zijn de leden 1 tot en met 7 niet van toepassing, tenzij de lidstaten het noodzakelijk achten om voorafgaand aan de verwerkingen een dergelijke beoordeling uit te voeren.
11. Indien nodig verricht de verwerkingsverantwoordelijke een toetsing om te beoordelen of de verwerking overeenkomstig de gegevensbeschermingseffectbeoordeling wordt uitgevoerd, zulks ten minste wanneer sprake is van een verandering van het risico dat de verwerkingen inhouden.
```

### gdpr-2016-679 p-a714daf242e10b5f34ad99a4 (context by lk-3d784c1c-d67e-4900-8498-07d1a0c8b8f4)

```text
Artikel 36
Voorafgaande raadpleging
1. Wanneer uit een gegevensbeschermingseffectbeoordeling krachtens artikel 35 blijkt dat de verwerking een hoog risico zou opleveren indien de verwerkingsverantwoordelijke geen maatregelen neemt om het risico te beperken, raadpleegt de verwerkingsverantwoordelijke voorafgaand aan de verwerking de toezichthoudende autoriteit.
2. Wanneer de toezichthoudende autoriteit van oordeel is dat de in lid 1 bedoelde voorgenomen verwerking inbreuk zou maken op deze verordening, met name wanneer de verwerkingsverantwoordelijke het risico onvoldoende heeft onderkend of beperkt, geeft de toezichthoudende autoriteit binnen een maximumtermijn van acht weken na de ontvangst van het verzoek om raadpleging schriftelijk advies aan de verwerkingsverantwoordelijke en in voorkomend geval aan de verwerker, en mag zij al haar in artikel 58 bedoelde bevoegdheden uitoefenen. Die termijn kan, naargelang de complexiteit van de voorgenomen verwerking, met zes weken worden verlengd. Bij een dergelijke verlenging stelt de toezichthoudende autoriteit de verwerkingsverantwoordelijke en, in voorkomend geval, de verwerker binnen een maand na ontvangst van het verzoek om raadpleging in kennis van onder meer de redenen voor de vertraging. Die termijnen kunnen worden opgeschort totdat de toezichthoudende autoriteit informatie heeft verkregen waarom zij met het oog op de raadpleging heeft verzocht.
3. Wanneer de verwerkingsverantwoordelijke de toezichthoudende autoriteit uit hoofde van lid 1 raadpleegt, verstrekt hij haar informatie over:
a)
indien van toepassing, de respectieve verantwoordelijkheden van de verwerkingsverantwoordelijke, bij de verwerking betrokken gezamenlijke verwerkingsverantwoordelijken en verwerkers, in het bijzonder voor verwerking binnen een concern;
b)
de doeleinden en de middelen van de voorgenomen verwerking;
c)
de maatregelen en waarborgen die worden geboden ter bescherming van de rechten en vrijheden van betrokkenen uit hoofde van deze verordening;
d)
indien van toepassing, de contactgegevens van de functionaris voor gegevensbescherming;
e)
de gegevensbeschermingseffectbeoordeling waarin bij artikel 35 is voorzien; en
f)
alle andere informatie waar de toezichthoudende autoriteit om verzoekt.
4. De lidstaten raadplegen de toezichthoudende autoriteit bij het opstellen van een voorstel voor een door een nationaal parlement vast te stellen wetgevingsmaatregel, of een daarop gebaseerde regelgevingsmaatregel in verband met verwerking.
5. Niettegenstaande lid 1 kunnen de verwerkingsverantwoordelijken lidstaatrechtelijk ertoe worden verplicht overleg met de toezichthoudende autoriteit te plegen en om haar voorafgaande toestemming te verzoeken wanneer zij met het oog op de vervulling van een taak van algemeen belang verwerken, onder meer wanneer verwerking verband houdt met sociale bescherming en volksgezondheid.
Afdeling 4
```

### privacy-act-2018 p-36c9b49285eaeba01e4714fa (context by lk-3d784c1c-d67e-4900-8498-07d1a0c8b8f4, lk-b89bbc6c-ed5b-4564-976b-0617e89cd4e1)

```text
Art. 22. Indien de verwerking van persoonsgegevens een hoog risico kan inhouden zoals bedoeld in artikel 35 van de Verordening vraagt de federale overheid voorafgaand aan de verwerking het advies van de functionaris voor gegevensbescherming.
Wanneer de federale overheid doorgaat met de uitvoering van deze verwerking tegen het advies en de aanbevelingen van de functionaris voor gegevensbescherming in, dan omkleedt hij zijn beslissing met redenen.
De motivering geeft de redenen aan voor het niet volgen van het advies of de aanbevelingen.
```

### privacy-act-2018 p-1f50bbe367431b63d431b4c4 (cited by lk-3d784c1c-d67e-4900-8498-07d1a0c8b8f4, lk-454299dd-0a9e-45bf-956c-dcc770db654c, lk-5504185f-fd0c-41b3-9f8f-3bc447dbbcdd, lk-d73a9fb8-5ab3-4042-986b-755c53a58422, lk-eb28a4f1-0a30-4def-90ca-5676a9694e97)

```text
Art. 23. In uitvoering van artikel 35.10 van de Verordening wordt een specifieke gegevensbeschermingseffectbeoordeling verricht vóór de verwerkingsactiviteit, ook al werd reeds een algemene gegevensbeschermingseffectbeoordeling uitgevoerd in het kader van de vaststelling van de wettelijke grondslag.
HOOFDSTUK V. - Verwerking voor journalistieke doeleinden en ten behoeve van academische, artistieke of literaire uitdrukkingsvormen
```

### privacy-act-2018 p-1670c8e7852fbcae2da9ca75 (cited by lk-3d784c1c-d67e-4900-8498-07d1a0c8b8f4, lk-454299dd-0a9e-45bf-956c-dcc770db654c, lk-5504185f-fd0c-41b3-9f8f-3bc447dbbcdd, lk-d73a9fb8-5ab3-4042-986b-755c53a58422, lk-eb28a4f1-0a30-4def-90ca-5676a9694e97)

```text
Art. 24. § 1. Onder verwerking van persoonsgegevens voor journalistieke doeleinden wordt verstaan de voorbereiding, het verzamelen, opstellen, voortbrengen, verspreiden of archiveren ten behoeve van het informeren van het publiek, met behulp van elke media en waarbij de verwerkingsverantwoordelijke zich de naleving van journalistieke deontologische regels tot taak stelt.
§ 2. De artikelen 7 tot 10, 11.2, 13 tot 16, 18 tot 20 en 21.1 van de Verordening zijn niet van toepassing op verwerkingen van persoonsgegevens voor journalistieke doeleinden en ten behoeve van academische, artistieke of literaire uitdrukkingsvormen.
§ 3. De artikelen 30.4, 31, 33 en 36 van de Verordening zijn niet van toepassing op de verwerkingen voor journalistieke doeleinden en ten behoeve van academische, artistieke of literaire uitdrukkingsvormen wanneer door de toepassing ervan een voorgenomen publicatie in het gedrang wordt gebracht of het een controlemaatregel voorafgaandelijk aan de publicatie van een artikel zou uitmaken.
§ 4. De artikelen 44 tot 50 van de Verordening zijn niet van toepassing op doorgiften van persoonsgegevens verricht voor journalistieke doeleinden en ten behoeve van academische, artistieke of literaire uitdrukkingsvormen aan derde landen of internationale organisaties in de mate dat het nodig is om het recht op bescherming van persoonsgegevens in overeenstemming te brengen met de vrijheid van meningsuiting en van informatie.
§ 5. Artikel 58 van de Verordening is niet van toepassing op verwerkingen van persoonsgegevens voor journalistieke doeleinden en ten behoeve van academische, artistieke of literaire uitdrukkingsvormen wanneer de toepassing ervan aanwijzingen zou verschaffen over de bronnen van informatie of een controlemaatregel voorafgaandelijk aan de publicatie van een artikel zou uitmaken.
TITEL 2. - De bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens door de bevoegde overheden met het oog op de voorkoming, het onderzoek, de opsporing en de vervolging van strafbare feiten of de tenuitvoerlegging van straffen, met inbegrip van de bescherming tegen en de voorkoming van gevaren voor de openbare veiligheid
HOOFDSTUK I. - Algemene bepalingen
```

### privacy-act-2018 p-d4af07903d78556b62aa3e7f (context by lk-3d784c1c-d67e-4900-8498-07d1a0c8b8f4)

```text
Art. 17. In toepassing van artikel 23 van de Verordening, mag een verwerkingsverantwoordelijke bedoeld in deze titel die persoonsgegevens meedeelt aan een gezamenlijke gegevensbank de betrokkene niet van deze overdracht op de hoogte brengen.
Onder "gezamenlijke gegevensbank" wordt het gemeenschappelijk uitoefenen van de opdrachten uitgevoerd in het kader van titel 1 en de titels 2 of 3 door meerdere overheden, gestructureerd met behulp van geautomatiseerde procedés en toegepast op persoonsgegevens, bedoeld.
HOOFDSTUK IV. - Verwerkingsverantwoordelijke en verwerker
Afdeling 1. - Algemene bepaling
```

### privacy-act-2018 p-39306ae0ba3ea3be3017ab07 (cited by lk-3d784c1c-d67e-4900-8498-07d1a0c8b8f4)

```text
Art. 18. In uitvoering van artikel 43 van de Verordening worden de certificeringsorganen geaccrediteerd, overeenkomstig de norm EN-ISO/IEC 17065 en de aanvullende eisen die door de bevoegde toezichthoudende autoriteit zijn vastgesteld, door de nationale accreditatie-instantie die is aangewezen in overeenstemming met Verordening (EG) nr. 765/2008 van het Europees Parlement en de Raad van 9 juli 2008 tot vaststelling van de eisen inzake accreditatie en markttoezicht betreffende het verhandelen van producten en tot intrekking van Verordening (EEG) nr. 339/93.
Afdeling 2. - Publieke sector
```

### privacy-act-2018 p-63d30d204adad61af351dabe (cited by lk-3d784c1c-d67e-4900-8498-07d1a0c8b8f4)

```text
Art. 19. Deze afdeling is van toepassing op de politiediensten in de zin van artikel 2, 2°, van de wet van 7 december 1998 tot organisatie van een geïntegreerde politiedienst, gestructureerd op twee niveaus, die als een overheid worden beschouwd.
```

### privacy-act-2018 p-9fba60aef5eab57a6e61046e (context by lk-3d784c1c-d67e-4900-8498-07d1a0c8b8f4, lk-b89bbc6c-ed5b-4564-976b-0617e89cd4e1)

```text
Art. 20. § 1. Tenzij anders bepaald in bijzondere wetten, in uitvoering van artikel 6.2 van de Verordening formaliseert de federale overheid, wanneer zij op basis van artikel 6.1.c) en e), van de Verordening persoonsgegevens doorgeeft aan enig andere overheid of privéorgaan, voor elke type van verwerking deze doorgifte aan de hand van een protocol dat tot stand komt tussen de initiële verwerkingsverantwoordelijke en de verwerkingsverantwoordelijke ontvanger van de gegevens.
Dit protocol kan in het bijzonder voorzien in :
1° de identificatie van de federale overheid die de persoonsgegevens doorgeeft alsook die van de ontvanger;
2° de identificatie van de verwerkingsverantwoordelijke binnen de overheid die de gegevens doorgeeft alsook van de bestemmeling;
3° de contactgegevens van de functionarissen voor gegevensbescherming binnen de overheid die de gegevens doorgeeft alsook van de bestemmeling;
4° de doeleinden waarvoor de persoonsgegevens worden doorgegeven;
5° de categorieën van doorgegeven persoonsgegevens en hun formaat;
6° de categorieën van ontvangers;
7° de wettelijke grondslag van de doorgifte;
8° de nadere regels inzake gehanteerde communicatie;
9° elke specifieke maatregel die de doorgifte omkadert conform het proportionaliteitsbeginsel en de vereisten inzake gegevensbescherming door ontwerp en door standaardinstellingen;
10° de toepasselijke wettelijke beperkingen met betrekking tot de rechten van de betrokkene;
11° de nadere regels inzake de rechten van de betrokkene bij de ontvanger;
12° de periodiciteit van de doorgifte;
13° de duur van het protocol;
14° de sancties die van toepassing zijn in geval van niet naleving van het protocol onverminderd titel 6.
§ 2. Het protocol wordt afgesloten na de respectievelijke adviezen van de functionaris voor gegevensbescherming van de federale overheid die houder is van de persoonsgegevens en van de bestemmeling. Deze adviezen worden toegevoegd aan het protocol. Wanneer ten minste een van deze adviezen niet gevolgd wordt door de verwerkingsverantwoordelijken vermeldt het protocol, in zijn inleidende bepalingen, de reden of redenen volgens dewelke het advies of de adviezen niet werden gevolgd.
§ 3. Het protocol wordt openbaar gemaakt op de website van de betrokken verwerkingsverantwoordelijken.
```

### gdpr-2016-679 p-1e69cc2be1cae2969d876645 (context by lk-454299dd-0a9e-45bf-956c-dcc770db654c, lk-5504185f-fd0c-41b3-9f8f-3bc447dbbcdd, lk-eb28a4f1-0a30-4def-90ca-5676a9694e97)

```text
Artikel 32
Beveiliging van de verwerking
1. Rekening houdend met de stand van de techniek, de uitvoeringskosten, alsook met de aard, de omvang, de context en de verwerkingsdoeleinden en de qua waarschijnlijkheid en ernst uiteenlopende risico's voor de rechten en vrijheden van personen, treffen de verwerkingsverantwoordelijke en de verwerker passende technische en organisatorische maatregelen om een op het risico afgestemd beveiligingsniveau te waarborgen, die, waar passend, onder meer het volgende omvatten:
a)
de pseudonimisering en versleuteling van persoonsgegevens;
b)
het vermogen om op permanente basis de vertrouwelijkheid, integriteit, beschikbaarheid en veerkracht van de verwerkingssystemen en diensten te garanderen;
c)
het vermogen om bij een fysiek of technisch incident de beschikbaarheid van en de toegang tot de persoonsgegevens tijdig te herstellen;
d)
een procedure voor het op gezette tijdstippen testen, beoordelen en evalueren van de doeltreffendheid van de technische en organisatorische maatregelen ter beveiliging van de verwerking.
2. Bij de beoordeling van het passende beveiligingsniveau wordt met name rekening gehouden met de verwerkingsrisico's, vooral als gevolg van de vernietiging, het verlies, de wijziging of de ongeoorloofde verstrekking van of ongeoorloofde toegang tot doorgezonden, opgeslagen of anderszins verwerkte gegevens, hetzij per ongeluk hetzij onrechtmatig.
3. Het aansluiten bij een goedgekeurde gedragscode als bedoeld in artikel 40 of een goedgekeurd certificeringsmechanisme als bedoeld in artikel 42 kan worden gebruikt als element om aan te tonen dat dat de in lid 1 van dit artikel bedoelde vereisten worden nageleefd.
4. De verwerkingsverantwoordelijke en de verwerker treffen maatregelen om ervoor te zorgen dat iedere natuurlijke persoon die handelt onder het gezag van de verwerkingsverantwoordelijke of van de verwerker en toegang heeft tot persoonsgegevens, deze slechts in opdracht van de verwerkingsverantwoordelijke verwerkt, tenzij hij daartoe Unierechtelijk of lidstaatrechtelijk is gehouden.
```

### privacy-act-2018 p-9a65c55d63aa0900e8bf5080 (context by lk-454299dd-0a9e-45bf-956c-dcc770db654c, lk-5504185f-fd0c-41b3-9f8f-3bc447dbbcdd, lk-d73a9fb8-5ab3-4042-986b-755c53a58422, lk-eb28a4f1-0a30-4def-90ca-5676a9694e97)

```text
Art. 25. Deze titel voorziet in de omzetting van de richtlijn 2016/680/EU van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens door bevoegde autoriteiten met het oog op de voorkoming, het onderzoek, de opsporing en de vervolging van strafbare feiten of de tenuitvoerlegging van straffen, en betreffende het vrije verkeer van die gegevens en tot intrekking van Kaderbesluit 2008/977/JBZ van de Raad.
```

### data-protection-authority-act-2017 p-61b5ee1b373dc6387259d00e (context by lk-454299dd-0a9e-45bf-956c-dcc770db654c)

```text
Art. 3. Bij de Kamer van volksvertegenwoordigers wordt een "Gegevensbeschermingsautoriteit" opgericht.
Zij is de opvolger van de Commissie voor de bescherming van de persoonlijke levenssfeer.
Zij bezit rechtspersoonlijkheid. Haar zetel is gevestigd in het administratief arrondissement Brussel-Hoofdstad.
```

### data-protection-authority-act-2017 p-0db29de8cbd0055708a5c500 (cited by lk-454299dd-0a9e-45bf-956c-dcc770db654c)

```text
Art. 4.§ 1. [2 De Gegevensbeschermingsautoriteit is verantwoordelijk voor het toezicht op de toepassing van de Verordening 2016/679 en de wetten die bepalingen bevatten inzake de bescherming van de verwerking van persoonsgegevens teneinde de grondrechten en fundamentele vrijheden van natuurlijke personen in verband met de verwerking van hun persoonsgegevens te beschermen en het vrije verkeer van persoonsgegevens binnen de Unie te vergemakkelijken.]2
[2 In toepassing van deze wet wordt rekening gehouden met een leidend beginsel van de Verordening 2016/679 dat bepaalt dat de verwerking van persoonsgegevens ten dienste moet staan van de mens en dat het recht op bescherming van persoonsgegevens, dat geen absolute gelding heeft, moet worden beschouwd in relatie tot de functie ervan in de samenleving en overeenkomstig het evenredigheidsbeginsel tegen andere grondrechten moet worden afgewogen.
De Gegevensbeschermingsautoriteit verricht de taken vermeld in artikel 57 van de Verordening 2016/679. Daartoe beschikt zij over de onderzoeksbevoegdheden, de bevoegdheden tot het nemen van corrigerende maatregels en de autorisatie- en adviesbevoegdheden vermeld in artikel 58 van de Verordening 2016/679. De Gegevens-beschermingsautoriteit dient eveneens bij te dragen tot een consequente toepassing van de Verordening 2016/679.]2
Onverminderd de bevoegdheden van de Gemeenschaps- of Gewestregeringen, van de Gemeenschaps- of Gewestparlementen, van het Verenigd College of van de Verenigde Vergadering bedoeld in artikel 60 van de bijzondere wet van 12 januari 1989 met betrekking tot de Brusselse instellingen, oefent de Gegevensbeschermingsautoriteit deze opdracht uit op het grondgebied van het hele Koninkrijk, ongeacht welk nationaal recht op de betrokken verwerking van toepassing is.
§ 2. Het toezicht dat door deze wet wordt georganiseerd heeft geen betrekking op de verwerkingen door de hoven en rechtbanken alsook door het openbaar ministerie bij de uitoefening van hun gerechtelijke taken.
[2 Wanneer geen enkele toezichthoudende autoriteit is aangeduid, is de Gegevensbeschermingsautoriteit de bevoegde toezichthoudende autoriteit.]2
[1 Onverminderd deze wet en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens, kan bij geen enkele andere wet een autoriteit worden opgericht die beschikt over de macht en de bevoegdheden die bij de Verordening aan een gegevensbeschermingsautoriteit worden toegekend.]1
De competenties, taken en bevoegdheden als toezichthoudende autoriteit voorzien door de Verordening 2016/79 worden, ten aanzien van de politiediensten in de zin van artikel 2,2°, van de wet van 7 december 1998 tot organisatie van een geïntegreerde politie gestructureerd op twee niveaus, uitgeoefend door het Controleorgaan op de politionele informatie bedoeld in artikel 44/6, § 1, van de wet van 5 augustus 1992 op het politieambt.
§ 3. Elke juridisch bindende beslissing van de Gegevensbeschermingsautoriteit wordt gedateerd, ondertekend en met redenen omkleed en vermeldt het rechtsmiddel dat tegen de beslissing kan worden ingesteld.
----------
(1)<W 2018-07-30/46, art. 276, 004; Inwerkingtreding : 05-09-2018>
(2)<W 2023-12-25/29, art. 2, 006; Inwerkingtreding : 01-06-2024>
```

### data-protection-authority-act-2017 p-1e7b5797265c1e6266605b74 (context by lk-454299dd-0a9e-45bf-956c-dcc770db654c)

```text
Art. 5.De Gegevensbeschermingsautoriteit voert haar opdrachten uitsluitend in het algemeen belang uit.
De leden van haar [1 interne]1 organen en haar personeelsleden zijn niet burgerlijk aansprakelijk voor hun beslissingen, handelingen of gedragingen in de uitoefening van de wettelijke opdrachten van de Gegevensbeschermingsautoriteit, behalve in de gevallen voorzien bij wet.
----------
(1)<W 2023-12-25/29, art. 3, 006; Inwerkingtreding : 01-06-2024>
```

### gdpr-2016-679 p-b112bd0c3508f10ff6a1c59b (context by lk-b89bbc6c-ed5b-4564-976b-0617e89cd4e1)

```text
Functionaris voor gegevensbescherming
```

### gdpr-2016-679 p-82530e8d6c8fcb5907aadfbc (cited by lk-b89bbc6c-ed5b-4564-976b-0617e89cd4e1)

```text
Artikel 37
Aanwijzing van de functionaris voor gegevensbescherming
1. De verwerkingsverantwoordelijke en de verwerker wijzen een functionaris voor gegevensbescherming aan in elk geval waarin:
a)
de verwerking wordt verricht door een overheidsinstantie of overheidsorgaan, behalve in het geval van gerechten bij de uitoefening van hun rechterlijke taken;
b)
een verwerkingsverantwoordelijke of de verwerker hoofdzakelijk is belast met verwerkingen die vanwege hun aard, hun omvang en/of hun doeleinden regelmatige en stelselmatige observatie op grote schaal van betrokkenen vereisen; of
c)
de verwerkingsverantwoordelijke of de verwerker hoofdzakelijk is belast met grootschalige verwerking van bijzondere categorieën van gegevens uit hoofde van artikel 9 en van persoonsgegevens met betrekking tot strafrechtelijke veroordelingen en strafbare feiten als bedoeld in artikel 10.
2. Een concern kan één functionaris voor gegevensbescherming benoemen, mits de functionaris voor gegevensbescherming vanuit elke vestiging makkelijk te contacteren is.
3. Wanneer de verwerkingsverantwoordelijke of de verwerker een overheidsinstantie of overheidsorgaan is, kan één functionaris voor gegevensbescherming worden aangewezen voor verschillende dergelijke instanties of organen, met inachtneming van hun organisatiestructuur en omvang.
4. In andere dan de in lid 1 bedoelde gevallen kunnen of, indien dat Unierechtelijk of lidstaatrechtelijk is verplicht, moeten de verwerkingsverantwoordelijke of de verwerker of verenigingen en andere organen die categorieën van verwerkingsverantwoordelijken of verwerkers vertegenwoordigen, een functionaris voor gegevensbescherming aanwijzen. De functionaris voor gegevensbescherming kan optreden voor dergelijke verenigingen en andere organen die categorieën van verwerkingsverantwoordelijken of verwerkers vertegenwoordigen.
5. De functionaris voor gegevensbescherming wordt aangewezen op grond van zijn professionele kwaliteiten en, in het bijzonder, zijn deskundigheid op het gebied van de wetgeving en de praktijk inzake gegevensbescherming en zijn vermogen de in artikel 39 bedoelde taken te vervullen.
6. De functionaris voor gegevensbescherming kan een personeelslid van de verwerkingsverantwoordelijke of de verwerker zijn, of kan de taken op grond van een dienstverleningsovereenkomst verrichten.
7. De verwerkingsverantwoordelijke of de verwerker maakt de contactgegevens van de functionaris voor gegevensbescherming bekend en deelt die mee aan de toezichthoudende autoriteit.
```

### gdpr-2016-679 p-268947697d54a693efea77ef (context by lk-b89bbc6c-ed5b-4564-976b-0617e89cd4e1)

```text
Artikel 38
Positie van de functionaris voor gegevensbescherming
1. De verwerkingsverantwoordelijke en de verwerker zorgen ervoor dat de functionaris voor gegevensbescherming naar behoren en tijdig wordt betrokken bij alle aangelegenheden die verband houden met de bescherming van persoonsgegevens.
2. De verwerkingsverantwoordelijke en de verwerker ondersteunen de functionaris voor gegevensbescherming bij de vervulling van de in artikel 39 bedoelde taken door hem toegang te verschaffen tot persoonsgegevens en verwerkingsactiviteiten en door hem de benodigde middelen ter beschikking te stellen voor het vervullen van deze taken en het in stand houden van zijn deskundigheid.
3. De verwerkingsverantwoordelijke en de verwerker zorgen ervoor dat de functionaris voor gegevensbescherming geen instructies ontvangt met betrekking tot de uitvoering van die taken. Hij wordt door de verwerkingsverantwoordelijke of de verwerker niet ontslagen of gestraft voor de uitvoering van zijn taken. De functionaris voor gegevensbescherming brengt rechtstreeks verslag uit aan de hoogste leidinggevende van de verwerkingsverantwoordelijke of de verwerker.
4. Betrokkenen kunnen met de functionaris voor gegevensbescherming contact opnemen over alle aangelegenheden die verband houden met de verwerking van hun gegevens en met de uitoefening van hun rechten uit hoofde van deze verordening.
5. De functionaris voor gegevensbescherming is met betrekking tot de uitvoering van zijn taken overeenkomstig het Unierecht of het lidstatelijk recht tot geheimhouding of vertrouwelijkheid gehouden.
6. De functionaris voor gegevensbescherming kan andere taken en plichten vervullen. De verwerkingsverantwoordelijke of de verwerker zorgt ervoor dat deze taken of plichten niet tot een belangenconflict leiden.
```

### gdpr-2016-679 p-e3f3e2f2648859e54cbd8418 (context by lk-b89bbc6c-ed5b-4564-976b-0617e89cd4e1; excerpt; retrieve the complete passage with source.passages)

```text
(81)
Teneinde te waarborgen dat met betrekking tot de verwerking die door de verwerker ten behoeve van de verwerkingsverantwoordelijke moet worden verricht, aan de voorschriften van deze verordening wordt voldaan, mag de verwerkingsverantwoordelijke, wanneer hij een verwerker verwerkingsactiviteiten toevertrouwt, alleen een beroep doen op verwerkers die voldoende garanties bieden, met name op het gebied van deskundigheid, betrouwbaarheid en middelen, om ervoor te zorgen dat de technische en organisatorische maatregelen beantwoorden aan de voorschriften van deze verordening, mede wat de beveiliging van de verwerking betreft. Het feit dat de verwerker zich aansluit bij een goedgekeurde gedragscode of bij een goedgekeurde certificeringsregeling kan worden gebruikt als een element om aan te tonen dat aan de verplichtingen van de verwerkingsverantwoordelijke wordt voldaan. De uitvoering van de verwerking door een verwerker dient uit hoofde van het Unierecht of het lidstatelijke recht te worden geregeld in een overeenkomst of een andere rechtshandeling waardoor de verwerker aan de verwerkingsverantwoordelijke gebonden is, en die een nadere omschrijving omvat van het onderwerp en de duur van de verwerking, de aard en de doeleinden van de verwerking, het soort persoonsgegevens en de categorieën van betrokkenen, en dient rekening te houden met de specifieke taken en verantwoordelijkheden van de verwerker in het kader van de te verrichten verwerking en het risico in verband met de rechten en vrijheden van de betrokkene. De verwerkingsverantwoordelijke en de verwerker kunnen kiezen voor het gebruik van een individuele overeenkomst of standaardcontractbepalingen, die hetzij rechtstreeks door de Commissie, hetzij door een toezichthoudende autoriteit in het kader van het coherentiemechanisme en vervolgens door de Commissie worden vastgesteld. Na de voltooiing van de verwerking ten behoeve van de verwerkingsverantwoordelijke, dient de verwerker, naargelang de wens van de verwerkingsverantwoordelijke, de persoonsgegevens terug te geven of te wissen, tenzij het Unierecht of het lidstatelijke recht dat op de verwerker van toepassing is de verplichting oplegt de persoonsgegevens op te slaan.
(82)
Om de naleving van deze verordening aan te kunnen tonen, dient de verwerkingsverantwoordelijke of de verwerker een register bij te houden van verwerkingsactiviteiten die onder zijn verantwoordelijkheid hebben plaatsgevonden. Elke verwerkingsverantwoordelijke en elke verwerker dient ertoe te worden verplicht medewerking te verlenen aan de toezichthoudende autoriteit en dit register desgevraagd te verstrekken met het oog op het gebruik daarvan voor het toezicht op de verwerkingsactiviteiten.
(83)
Teneinde de veiligheid te waarborgen en te voorkomen dat de verwerking inbreuk maakt op deze verordening, dient de verwerkingsverantwoordelijke of de verwerker de aan de verwerking inherente risico's te beoordelen en maatregelen, zoals versleuteling, te treffen om die risico's te beperken. Die maatregelen dienen een passend niveau van beveiliging, met inbegrip van vertrouwelijkheid, te waarborgen, rekening houdend met de stand van de techniek en de uitvoeringskosten afgezet tegen de risico's en de aard van de te beschermen persoonsgegevens. Bij de beoordeling van de gegevensbeveiligingsrisico's dient aandacht te worden besteed aan risico's die zich voordoen bij persoonsgegevensverwerking, zoals de vernietiging, het verlies, de wijziging, de ongeoorloofde verstrekking van of de ongeoorloofde toegang tot de doorgezonden, opgeslagen of anderszins verwerkte gegevens, hetzij per ongeluk hetzij onrechtmatig, hetgeen met name tot lichamelijke, materiële of immateriële schade kan leiden.
(84)
Teneinde de naleving van deze verordening te verbeteren indien de verwerking waarschijnlijk gepaard gaat met hoge risico's in verband met de rechten en vrijheden van natuurlijke personen, dient de verwerkingsverantwoordelijke of de verwerker verantwoordelijk te zijn voor het verrichten van een gegevensbeschermingseffectbeoordeling om met name de oorsprong, de aard, het specifieke karakter en de ernst van dat risico te evalueren. Met het resultaat van de beoordeling dient rekening te worden gehouden bij het bepalen van de passende maatregelen die moeten worden genomen om aan te tonen dat deze verordening bij de verwerking van persoonsgegevens wordt nageleefd. Wanneer een gegevensbeschermingseffectbeoordeling uitwijst dat verwerking gepaard gaat met een hoog risico dat de verwerkingsverantwoordelijke niet kan beperken door maatregelen die met het oog op de beschikbare technologie en de uitvoeringskosten redelijk zijn, dient vóór de verwerking een raadpleging van de toezichthoudende autoriteit plaats te vinden.
(85)
Een inbreuk in verband met persoonsgegevens kan, wanneer dit probleem niet tijdig en op passende wijze wordt aangepakt, resulteren in lichamelijke, materiële of immateriële schade voor natuurlijke personen, zoals verlies van controle over hun persoonsgegevens of de beperking van hun rechten, discriminatie, identiteitsdiefstal of -fraude, financiële verliezen, ongeoorloofde ongedaanmaking van pseudonimisering, reputatieschade, verlies van vertrouwelijkheid van door het beroepsgeheim beschermde persoonsgegevens, of enig ander aanzienlijk economisch of maatschappelijk nadeel voor de natuurlijke persoon in kwestie. Daarom moet de verwerkingsverantwoordelijke, zodra hij weet dat een inbreuk in verband met persoonsgegevens heeft plaatsgevonden, de toezichthoudende autoriteit onverwijld en waar mogelijk niet meer dan 72 uur nadat hij er kennis van heeft genomen, in kennis stellen van de inbreuk in verband met persoonsgegevens, tenzij de verwerkingsverantwoordelijke conform het verantwoordingsbeginsel kan aantonen dat het onwaarschijnlijk is dat deze inbreuk risico's voor de rechten en vrijheden van natuurlijke personen met zich brengt. Wanneer die kennisgeving niet binnen 72 uur kan worden gerealiseerd, dient de kennisgeving vergezeld te gaa
[... 4302 more characters]
```

### gdpr-2016-679 p-0f9101c82b45df617d8a0758 (cited by lk-b89bbc6c-ed5b-4564-976b-0617e89cd4e1; excerpt; retrieve the complete passage with source.passages)

```text
[... 4684 characters before]
 verwerkingsverantwoordelijke, indien nodig en op verzoek, bij te staan om ervoor te zorgen dat de verplichtingen ingevolge de uitvoering van gegevensbeschermingseffectbeoordelingen en voorafgaande raadpleging van de toezichthoudende autoriteit worden nagekomen.
(96)
De toezichthoudende autoriteit dient tevens te worden geraadpleegd tijdens de voorbereiding van een wetgevings- of regelgevingsmaatregel houdende verwerking van persoonsgegevens, om ervoor te zorgen dat de voorgenomen verwerking strookt met deze verordening, en met name om de risico's daarvan voor betrokkenen te beperken.
(97)
Indien de verwerking door een overheidsinstantie wordt uitgevoerd, met uitzondering van gerechten of onafhankelijke rechterlijke autoriteiten die handelen in het kader van hun gerechtelijke taken, of indien in de particuliere sector de verwerking door een verwerkingsverantwoordelijke wordt uitgevoerd die als kerntaak heeft verwerkingsactiviteiten uit te voeren die grootschalige regelmatige en systematische observatie van betrokkenen vereisen, indien de verwerkingsverantwoordelijke of de verwerker hoofdzakelijk is belast met grootschalige verwerking van bijzondere categorieën van persoonsgegevens en van gegevens met betrekking tot strafrechtelijke veroordelingen en strafbare feiten, dient een persoon met deskundige kennis van gegevensbeschermingswetgeving en -praktijken de verwerkingsverantwoordelijke of de verwerker bij te staan bij het toezicht op de interne naleving van deze verordening. In de particuliere sector hebben de kerntaken van een verwerkingsverantwoordelijke betrekking op diens hoofdactiviteiten en niet op de verwerking van persoonsgegevens als nevenactiviteit. Het vereiste niveau van deskundigheid dient met name te worden bepaald op grond van de uitgevoerde gegevensverwerkingsactiviteiten en de bescherming die voor de door de verwerkingsverantwoordelijke of de verwerker verwerkte gegevens vereist is. Dergelijke functionarissen voor gegevensbescherming dienen in staat te zijn hun taken en verplichtingen onafhankelijk te vervullen, ongeacht of zij in dienst zijn van de verwerkingsverantwoordelijke.
(98)
Verenigingen en andere organen die categorieën van de verwerkingsverantwoordelijken of verwerkers vertegenwoordigen, dienen te worden aangemoedigd om binnen de grenzen van deze verordening gedragscodes op te stellen, teneinde de doeltreffende uitvoering van deze verordening te bevorderen, rekening houdend met het specifieke karakter van de verwerkingen in sommige sectoren en de specifieke behoeften van kleine, middelgrote en micro-ondernemingen. Deze gedragscodes zouden met name het ijkpunt kunnen zijn voor de verplichtingen van verwerkingsverantwoordelijken en verwerkers, rekening houdend met de aan de verwerking verbonden risico's voor de rechten en vrijheden van natuurlijke personen.
(99)
Bij de opstelling van een gedragscode, of bij wijziging of uitbreiding van een dergelijke code, moeten verenigingen en andere organen die categorieën van verwerkingsverantwoordelijken of verwerkers vertegenwoordigen, overleg plegen met de belanghebbenden ter zake, waaronder waar mogelijk met betrokkenen, en rekening houden met bijdragen en standp
[... 342 characters after]
```

### gdpr-2016-679 p-ac36c0a53a98dbb5e05227cc (context by lk-b89bbc6c-ed5b-4564-976b-0617e89cd4e1; excerpt; retrieve the complete passage with source.passages)

```text
(101)
Verkeer van persoonsgegevens van en naar landen buiten de Unie en internationale organisaties is noodzakelijk voor de ontwikkeling van het internationale handelsverkeer en de internationale samenwerking. De groei van dit verkeer brengt nieuwe uitdagingen en aandachtspunten met zich voor de bescherming van persoonsgegevens. Wanneer persoonsgegevens echter van de Unie aan verwerkingsverantwoordelijken, verwerkers of andere ontvangers in derde landen of internationale organisaties worden doorgegeven, mag dit niet ten koste gaan van het beschermingsniveau waarvan natuurlijke personen in de Unie door deze verordening verzekerd zijn, ook in gevallen van verdere doorgiften van persoonsgegevens van het derde land of de internationale organisatie aan verwerkingsverantwoordelijken, verwerkers in hetzelfde of een ander derde land of in dezelfde of een andere internationale organisatie. Doorgifte aan derde landen en internationale organisaties mag in ieder geval alleen plaatsvinden in volledige overeenstemming met deze verordening. Een doorgifte kan alleen plaatsvinden indien de verwerkingsverantwoordelijke of de verwerker, onder voorbehoud van de andere bepalingen van deze verordening, de bepalingen van deze verordening met betrekking tot de doorgifte van persoonsgegevens aan derde landen of internationale organisaties naleeft.
(102)
Deze verordening doet geen afbreuk aan internationale overeenkomsten die de Unie en derde landen met elkaar hebben gesloten om de doorgifte van persoonsgegevens te regelen en waarin passende waarborgen voor de betrokkenen zijn opgenomen. De lidstaten kunnen internationale overeenkomsten sluiten over de doorgifte van persoonsgegevens naar derde landen of internationale organisaties, op voorwaarde dat dergelijke overeenkomsten deze verordening of andere bepalingen van Unierecht onverlet laten en een adequaat beschermingsniveau bieden voor de grondrechten van de betrokkenen.
(103)
De Commissie kan besluiten, met rechtskracht voor de gehele Unie, dat een derde land, een gebied of een welbepaalde sector in een derde land, of een internationale organisatie een passend niveau van gegevensbescherming bieden, en daarmee in de gehele Unie rechtszekerheid en eenvormigheid verschaffen ten aanzien van het derde land dat of de internationale organisatie die wordt geacht een dergelijk beschermingsniveau te bieden. In zulke gevallen mogen persoonsgegevens naar dat derde land of die internationale organisatie worden doorgegeven zonder dat verdere toestemming noodzakelijk is. De Commissie kan eveneens besluiten om, nadat zij het derde land of de internationale organisatie daarvan in kennis heeft gesteld en een volledige toelichting van haar beweegredenen heeft gegeven, een dergelijk besluit in te trekken.
(104)
Overeenkomstig de fundamentele waarden waarop de Unie is gegrondvest, in het bijzonder de bescherming van de mensenrechten, dient de Commissie bij haar beoordeling van het derde land of van een grondgebied of een specifieke verwerkingssector binnen een derde land, in aanmerking te nemen in welke mate de rechtsstatelijkheid, de toegang tot de rechter en de internationale mensenrechtennormen en -regels in het derde land worden geëerbiedigd, en dient zij de algemene en sectorale wetgeving, waaronder de wetgeving betreffende openbare veiligheid, defensie en nationale veiligheid en openbare orde en strafrecht, van het land in aanmerking te nemen. Bij de vaststelling van een adequaatheidsbesluit (besluit waarbij het beschermingsniveau adequaat wordt verklaard) voor een grondgebied of een specifieke sector in een derde land, moeten er duidelijke en objectieve criteria worden vastgesteld, zoals specifieke verwerkingsactiviteiten en het toepassingsgebied van de geldende wettelijke normen en wetgeving in het derde land. Het derde land dient zich ertoe te verbinden een passend beschermingsniveau te waarborgen, in feite overeenkomend met het niveau dat in de Unie wordt verzekerd, vooral wanneer persoonsgegevens in één of meer specifieke sectoren worden verwerkt. Het derde land dient met name te zorgen voor effectief en onafhankelijk toezicht op de gegevensbescherming en voor mechanismen van samenwerking met de autoriteiten op het gebied van gegevensbescherming van de lidstaten. Voorts dienen de betrokkenen te beschikken over daadwerkelijke en afdwingbare rechten en daadwerkelijk administratief beroep en beroep in rechte te kunnen instellen.
(105)
Afgezien van de internationale verplichtingen die het derde land of de internationale organisatie is aangegaan, dient de Commissie rekening te houden met de verplichtingen die voortvloeien uit de deelneming van het derde land of de internationale organisatie aan multilaterale of regionale regelingen, in het bijzonder wat de bescherming van persoonsgegevens betreft, alsook met de uitvoering van deze verplichtingen. Meer bepaald moet rekening worden gehouden met de toetreding van het derde land tot het Verdrag van de Raad van Europa van 28 januari 1981 tot bescherming van personen met betrekking tot de geautomatiseerde verwerking van persoonsgegevens en het bijbehorende Aanvullend Protocol. Bij de beoordeling van het beschermingsniveau in derde landen of internationale organisaties dient de Commissie overleg te plegen met het Comité.
(106)
De Commissie dient toe te zien op de werking van de besluiten over het beschermingsniveau in een derde land, een gebied of welbepaalde sector in een derde land of in een internationale organisatie, en op de besluiten die zijn genomen op grond van artikel 25, lid 6, of artikel 26, lid 4, van Richtlijn 95/46/EG. De Commissie dient in haar adequaatheidsbesluiten waarbij het beschermingsniveau passend wordt verklaard een periodiek toetsingsmechanisme voor het functioneren ervan op te nemen. Die periodieke toetsing dient in overleg met het derde land of de internationale organisatie in kwestie te worden uitgevoerd en moet rekening houden met alle relevante ontwikkelingen in het derde land of de internationale organ
[... 4761 more characters]
```

### privacy-act-2018 p-21662ea6d8834a734c70acf2 (cited by lk-b89bbc6c-ed5b-4564-976b-0617e89cd4e1)

```text
Art. 21. In uitvoering van artikel 37.4 van de Verordening wijst een privéorgaan dat persoonsgegevens verwerkt voor rekening van een federale overheid, of waaraan een federale overheid persoonsgegevens doorgeeft, een functionaris voor gegevensbescherming aan indien de verwerking van deze gegevens een hoog risico kan inhouden zoals bedoeld in artikel 35 van de Verordening.
```

### privacy-act-2018 p-8b8065743395230c54491edd (context by lk-b89bbc6c-ed5b-4564-976b-0617e89cd4e1)

```text
Art. 4. § 1. Deze wet is van toepassing op de verwerking van persoonsgegevens in het kader van de activiteiten van een vestiging van een verwerkingsverantwoordelijke of een verwerker op het Belgische grondgebied, ongeacht of de verwerking al dan niet op het Belgische grondgebied plaatsvindt.
§ 2. Deze wet is van toepassing op de verwerking van persoonsgegevens van betrokkenen die zich op het Belgische grondgebied bevinden, door een niet in de Europese Unie gevestigde verwerkingsverantwoordelijke of verwerker, wanneer de verwerking verband houdt met :
1° het aanbieden van goederen of diensten aan deze betrokkenen op het Belgische grondgebied, ongeacht of een betaling door de betrokkenen is vereist; of
2° het monitoren van het gedrag van deze personen, voor zover dit gedrag op het Belgische grondgebied plaatsvindt.
§ 3. In afwijking van paragraaf 1, wanneer de verwerkingsverantwoordelijke gevestigd is in een lidstaat van de Europese Unie en beroep doet op een verwerker met vestiging op het Belgische grondgebied is het recht van de lidstaat in kwestie van toepassing op de verwerker voor zover de verwerking plaatsvindt op het grondgebied van deze lidstaat.
§ 4. Deze wet is van toepassing op de verwerking van persoonsgegevens door een verwerkingsverantwoordelijke die niet op het Belgische grondgebied is gevestigd, maar op een plaats waar krachtens het internationaal publiekrecht het Belgische recht van toepassing is.
```

### privacy-act-2018 p-b5d98621ecd749c2b646b1b0 (cited by lk-b89bbc6c-ed5b-4564-976b-0617e89cd4e1)

```text
Art. 5. De definities van de Verordening zijn van toepassing.
Voor de toepassing van deze wet wordt verstaan onder "overheid" :
1° de Federale Staat, de deelstaten en lokale overheden;
2° de rechtspersonen van publiek recht die van de Federale Staat, de deelstaten of lokale overheden afhangen;
3° de personen, ongeacht hun vorm en aard, die :
- opgericht zijn met het specifieke doel te voorzien in behoeften van algemeen belang die niet van industriële of commerciële aard zijn; en
- rechtspersoonlijkheid hebben; en
- waarvan hetzij de activiteiten in hoofdzaak door de overheden of instellingen vermeld in de bepalingen onder 1° of 2°, worden gefinancierd, hetzij het beheer onderworpen is aan toezicht door deze overheden of instellingen, hetzij de leden van het bestuursorgaan, leidinggevend orgaan of toezichthoudend orgaan voor meer dan de helft door deze overheden of instellingen zijn aangewezen;
4° de verenigingen bestaande uit één of meer overheden als bedoeld in de bepalingen onder 1°, 2° of 3°.
TITEL 1. - De bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens
HOOFDSTUK I. - Algemene bepaling
```

### privacy-act-2018 p-08d774e8e8b3e5707d4eff58 (context by lk-b89bbc6c-ed5b-4564-976b-0617e89cd4e1)

```text
Art. 6. Onverminderd bijzondere bepalingen, geeft deze titel uitvoering aan de Verordening.
HOOFDSTUK II. - Beginselen van verwerking
```

### national-register-act-1983 p-41a4b9d26c084b5e4c38f865 (context by lk-b89bbc6c-ed5b-4564-976b-0617e89cd4e1)

```text
Art. 5bis.[1 De minister bevoegd voor Buitenlandse Zaken machtigt de toegang tot de gegevens met betrekking tot de personen bedoeld in artikel 2bis, overeenkomstig de voorwaarden en nadere regels bedoeld in de artikelen 5 en 15; een kopie van de beslissing wordt verstuurd naar de minister bevoegd voor Binnenlandse Zaken.]1
----------
(1)<W 2018-11-25/05, art. 11, 026; Inwerkingtreding : 23-12-2018>
```

### national-register-act-1983 p-fd629cbe6957777c57645f97 (cited by lk-b89bbc6c-ed5b-4564-976b-0617e89cd4e1; excerpt; retrieve the complete passage with source.passages)

```text
[... 1667 characters before]
elen hoelang de desbetreffende gegevens bewaard zullen blijven; de gegevens moeten bij de beëindiging van de overeenkomst onmiddellijk vernietigd worden;
4° voor elk van de nagestreefde doeleinden moet de instelling de toestemming hebben van de betrokken natuurlijke persoon. Deze toestemming, zoals gedefinieerd in artikel 4, punt 11°, van de Verordening 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG, namelijk de vrije, specifieke, geïnformeerde en ondubbelzinnige wilsuiting, waarbij een persoon aanvaardt dat zijn/haar gegevens geactualiseerd worden door middel van een consultatie van het Rijksregister, moet expliciet opgenomen worden in de vorm van een specifieke vermelding in de overeenkomst. Naast de contactgegevens van de verwerkingsverantwoordelijke preciseert deze vermelding de doeleinden waarvoor de mededeling van de wijzigingen van de gegevens van het Rijksregister noodzakelijk is, alsook de bewaringstermijn van de geactualiseerde gegevens.
In geen geval mag de uitvoering van het contract ondergeschikt gesteld worden aan het feit dat de betrokkene zijn toestemming heeft gegeven voor deze mededeling door de diensten van het Rijksregister en er mag voor de betrokkene geen enkel negatief of positief gevolg verbonden worden aan het verkrijgen van de toestemming;
5° de instelling neemt de nodige maatregelen om de bescherming van de gegevens te garanderen en een functionaris voor gegevensbescherming aanwijzen, in de zin van de artikelen 32 en 37 van Verordening 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG. De instelling deelt de contactgegevens van de functionaris voor gegevensbescherming mee aan de diensten van het Rijksregister en houdt het gegevensveiligheidsplan permanent ter beschikking van de Gegevensbeschermingsautoriteit;
6° met het oog op de automatische mededeling van de gegevenswijzigingen door de diensten van het Rijksregister maakt de instelling een referentierepertorium op van de natuurlijke personen die ingestemd hebben met die mededeling.
§ 3. De stopzetting van de contractuele relatie tussen de natuurlijke persoon en de instelling brengt de stopzetting van elke mededeling van gegevens uit het Rijksregister met zich mee. De instelling is verplicht om de stopzetting van deze contractuele relatie mee te delen aan de diensten van het Rijksregister en de gegevens betreffende de betrokken natuurlijke persoon uit het referentierepertorium te verwijderen.
Een natuurlijke persoon kan, vanaf het afsluiten van het contract, op elk moment beslissen dat de wijzigingen die aangebracht worden aan zijn/haar gegevens, niet meer meegedeeld mogen worden aan een instelling. Hij/zij kan dit doen door het te laten weten aan de instelling, op een beveiligde manier via het Rijksregister of bij zijn/haar gemeente. Daartoe stellen de dienst
[... 1467 characters after]
```

### national-register-act-1983 p-436e79c4c146aa770bf01d32 (cited by lk-b89bbc6c-ed5b-4564-976b-0617e89cd4e1)

```text
----------
(1)<Ingevoegd bij W 2018-11-25/05, art. 12, 026; Inwerkingtreding : 23-12-2018>
```

### national-register-act-1983 p-a81cb54316900c8187af69f9 (context by lk-b89bbc6c-ed5b-4564-976b-0617e89cd4e1)

```text
Art. 6.<W 2003-03-25/30, art. 5, 013; Inwerkingtreding : 07-04-2003> § 1. De overheden, de instellingen en de personen bedoeld in artikel 5, die gemachtigd zijn de gegevens van het Rijksregister te raadplegen, mogen de betreffende gegevens niet meer opnieuw rechtstreeks opvrager [1 bij een persoon, noch bij de gemeente op het grondgebied waarvan deze persoon verblijft]1.
§ 2. Eens een gegeven is medegedeeld aan en opgenomen is in het Rijksregister is de betrokken persoon niet verplicht het rechtstreeks mee te delen aan de overheden, de instellingen en de personen bedoeld in artikel 5, die gemachtigd zijn de gegevens van het Rijksregister te raadplegen.
----------
(1)<W 2018-11-25/05, art. 13, 026; Inwerkingtreding : 23-12-2018>
```

### gdpr-2016-679 p-13511f16c1a960ef7b5fef77 (context by lk-c6d4630d-a066-4a3b-885a-4788c7a16f6a)

```text
24) „relevant en gemotiveerd bezwaar”: een bezwaar tegen een ontwerpbesluit over het bestaan van een inbreuk op deze verordening of over de vraag of de voorgenomen maatregel met betrekking tot de verwerkingsverantwoordelijke of de verwerker strookt met deze verordening, waarin duidelijk de omvang wordt aangetoond van de risico's die het ontwerpbesluit inhoudt voor de grondrechten en de fundamentele vrijheden van betrokkenen en, indien van toepassing, voor het vrije verkeer van persoonsgegevens binnen de Unie;
25) „dienst van de informatiemaatschappij”: een dienst als gedefinieerd in artikel 1, lid 1, punt b), van Richtlijn (EU) 2015/1535 van het Europees Parlement en de Raad (19);
26) „internationale organisatie”: een organisatie en de daaronder vallende internationaalpubliekrechtelijke organen of andere organen die zijn opgericht bij of op grond van een overeenkomst tussen twee of meer landen.
HOOFDSTUK II
Beginselen
```

### gdpr-2016-679 p-228b43cb954c8193860f462e (cited by lk-c6d4630d-a066-4a3b-885a-4788c7a16f6a)

```text
Artikel 5
Beginselen inzake verwerking van persoonsgegevens
1. Persoonsgegevens moeten:
a)
worden verwerkt op een wijze die ten aanzien van de betrokkene rechtmatig, behoorlijk en transparant is („rechtmatigheid, behoorlijkheid en transparantie”);
b)
voor welbepaalde, uitdrukkelijk omschreven en gerechtvaardigde doeleinden worden verzameld en mogen vervolgens niet verder op een met die doeleinden onverenigbare wijze worden verwerkt; de verdere verwerking met het oog op archivering in het algemeen belang, wetenschappelijk of historisch onderzoek of statistische doeleinden wordt overeenkomstig artikel 89, lid 1, niet als onverenigbaar met de oorspronkelijke doeleinden beschouwd („doelbinding”);
c)
toereikend zijn, ter zake dienend en beperkt tot wat noodzakelijk is voor de doeleinden waarvoor zij worden verwerkt („minimale gegevensverwerking”);
d)
juist zijn en zo nodig worden geactualiseerd; alle redelijke maatregelen moeten worden genomen om de persoonsgegevens die, gelet op de doeleinden waarvoor zij worden verwerkt, onjuist zijn, onverwijld te wissen of te rectificeren („juistheid”);
e)
worden bewaard in een vorm die het mogelijk maakt de betrokkenen niet langer te identificeren dan voor de doeleinden waarvoor de persoonsgegevens worden verwerkt noodzakelijk is; persoonsgegevens mogen voor langere perioden worden opgeslagen voor zover de persoonsgegevens louter met het oog op archivering in het algemeen belang, wetenschappelijk of historisch onderzoek of statistische doeleinden worden verwerkt overeenkomstig artikel 89, lid 1, mits de bij deze verordening vereiste passende technische en organisatorische maatregelen worden getroffen om de rechten en vrijheden van de betrokkene te beschermen („opslagbeperking”);
f)
door het nemen van passende technische of organisatorische maatregelen op een dusdanige manier worden verwerkt dat een passende beveiliging ervan gewaarborgd is, en dat zij onder meer beschermd zijn tegen ongeoorloofde of onrechtmatige verwerking en tegen onopzettelijk verlies, vernietiging of beschadiging („integriteit en vertrouwelijkheid”).
2. De verwerkingsverantwoordelijke is verantwoordelijk voor de naleving van lid 1 en kan deze aantonen („verantwoordingsplicht”).
```

### gdpr-2016-679 p-aa7cda433e75185e5ca8c828 (context by lk-c6d4630d-a066-4a3b-885a-4788c7a16f6a)

```text
Artikel 6
Rechtmatigheid van de verwerking
1. De verwerking is alleen rechtmatig indien en voor zover aan ten minste een van de onderstaande voorwaarden is voldaan:
a)
de betrokkene heeft toestemming gegeven voor de verwerking van zijn persoonsgegevens voor een of meer specifieke doeleinden;
b)
de verwerking is noodzakelijk voor de uitvoering van een overeenkomst waarbij de betrokkene partij is, of om op verzoek van de betrokkene vóór de sluiting van een overeenkomst maatregelen te nemen;
c)
de verwerking is noodzakelijk om te voldoen aan een wettelijke verplichting die op de verwerkingsverantwoordelijke rust;
d)
de verwerking is noodzakelijk om de vitale belangen van de betrokkene of van een andere natuurlijke persoon te beschermen;
e)
de verwerking is noodzakelijk voor de vervulling van een taak van algemeen belang of van een taak in het kader van de uitoefening van het openbaar gezag dat aan de verwerkingsverantwoordelijke is opgedragen;
f)
de verwerking is noodzakelijk voor de behartiging van de gerechtvaardigde belangen van de verwerkingsverantwoordelijke of van een derde, behalve wanneer de belangen of de grondrechten en de fundamentele vrijheden van de betrokkene die tot bescherming van persoonsgegevens nopen, zwaarder wegen dan die belangen, met name wanneer de betrokkene een kind is.
De eerste alinea, punt f), geldt niet voor de verwerking door overheidsinstanties in het kader van de uitoefening van hun taken.
2. De lidstaten kunnen specifiekere bepalingen handhaven of invoeren ter aanpassing van de manier waarop de regels van deze verordening met betrekking tot de verwerking met het oog op de naleving van lid 1, punten c) en e), worden toegepast; hiertoe kunnen zij een nadere omschrijving geven van specifieke voorschriften voor de verwerking en andere maatregelen om een rechtmatige en behoorlijke verwerking te waarborgen, ook voor andere specifieke verwerkingssituaties als bedoeld in hoofdstuk IX.
3. De rechtsgrond voor de in lid 1, punten c) en e), bedoelde verwerking moet worden vastgesteld bij:
a)
Unierecht; of
```

### gdpr-2016-679 p-430f2d09350ce659310dfd76 (context by lk-c6d4630d-a066-4a3b-885a-4788c7a16f6a; excerpt; retrieve the complete passage with source.passages)

```text
Wanneer persoonsgegevens met het oog op historisch onderzoek worden verwerkt, dient deze verordening ook voor verwerking met dat doel te gelden. Dit dient ook historisch onderzoek en onderzoek voor genealogische doeleinden te omvatten, met dien verstande dat deze verordening niet van toepassing mag zijn op overleden personen.
(161)
Wat betreft de toestemming voor deelname aan wetenschappelijke onderzoeksactiviteiten in klinische proeven dienen de desbetreffende bepalingen van Verordening (EU) nr. 536/2014 van het Europees Parlement en de Raad (15) van toepassing te zijn.
(162)
Wanneer persoonsgegevens voor statistische doeleinden worden verwerkt, dient deze verordening voor verwerking met dat doel te gelden. Bepalingen betreffende statistische inhoud, toegangscontrole, specificaties voor het verwerken van persoonsgegevens voor statistische doeleinden en passende maatregelen ter bescherming van de rechten en vrijheden van de betrokkene en ter verzekering van statistische geheimhouding dienen, binnen de grenzen van deze verordening, in het Unierecht of het lidstatelijke recht te worden vastgesteld. Onder statistische doeleinden wordt verstaan het verzamelen en verwerken van persoonsgegevens die nodig zijn voor statistische onderzoeken en voor het produceren van statistische resultaten. Die statistische resultaten kunnen ook voor andere doeleinden worden gebruikt, onder meer voor wetenschappelijke onderzoeksdoeleinden. doeleindenHet statistische oogmerk betekent dat het resultaat van de verwerking voor statistische doeleinden niet uit persoonsgegevens, maar uit geaggregeerde gegevens bestaat, en dat dit resultaat en de persoonsgegevens niet worden gebruikt als ondersteunend materiaal voor maatregelen of beslissingen die een bepaalde natuurlijke persoon betreffen.
(163)
De vertrouwelijke gegevens die statistische autoriteiten van de Unie en de lidstaten voor de productie van officiële Europese en officiële nationale statistieken verzamelen, moeten worden beschermd. Europese statistieken moeten worden ontwikkeld, geproduceerd en verspreid overeenkomstig de statistische beginselen van artikel 338, lid 2, VWEU; nationale statistieken moeten ook aan het lidstatelijke recht voldoen. Verordening (EG) nr. 223/2009 van het Europees Parlement en de Raad (16), bevatten nadere specificaties betreffende de statistische geheimhoudingsplicht voor Europese statistieken.
(164)
Met betrekking tot de bevoegdheden van de toezichthoudende autoriteiten om van de verwerkingsverantwoordelijke of de verwerker toegang tot persoonsgegevens en tot zijn bedrijfsruimten te verkrijgen, kunnen de lidstaten binnen de grenzen van deze verordening bij wet specifieke regels vaststellen om het beroepsgeheim of andere gelijkwaardige geheimhoudingsplichten te waarborgen, voor zover dit nodig is om het recht op bescherming van persoonsgegevens met het beroepsgeheim te verzoenen. Daarbij worden de in de lidstaten geldende verplichtingen om de regels van het beroepsgeheim na te leven wanneer het Unierecht zulks vereist, onverlet gelaten.
(165)
Overeenkomstig artikel 17 VWEU eerbiedigt deze verordening de status die kerken en religieuze verenigingen en gemeenschappen volgens het vigerende constitutioneel recht in de lidstaten hebben, en doet zij daaraan geen afbreuk.
(166)
Met het oog op de verwezenlijking van de doelstellingen van deze verordening, namelijk de bescherming van de grondrechten en de fundamentele vrijheden van natuurlijke personen, in het bijzonder hun recht op de bescherming van persoonsgegevens, en het waarborgen van het vrije verkeer van persoonsgegevens in de Unie, dient aan de Commissie de bevoegdheid te worden verleend om overeenkomstig artikel 290 VWEU handelingen vast te stellen. Met name dienen gedelegeerde handelingen te worden vastgesteld over de criteria en vereisten voor certificeringsmechanismen, de informatie die door gestandaardiseerde icoontjes moet worden weergegeven en over de procedures voor het verstrekken van die icoontjes. Het is van bijzonder belang dat de Commissie bij haar voorbereidende werkzaamheden toereikende raadplegingen verricht, onder meer op deskundigenniveau. De Commissie moet bij de voorbereiding en opstelling van de gedelegeerde handelingen ervoor zorgen dat de desbetreffende documenten tijdig en op gepaste wijze gelijktijdig worden toegezonden aan het Europees Parlement en aan de Raad.
(167)
Om te zorgen voor uniforme voorwaarden voor de tenuitvoerlegging van deze verordening dienen aan de Commissie uitvoeringsbevoegdheden te worden verleend waar dit in deze verordening is voorzien. Die bevoegdheden moeten worden uitgeoefend overeenkomstig Verordening (EU) nr. 182/2011. In die context dient de Commissie specifieke maatregelen voor kleine, middelgrote en micro-ondernemingen in overweging te nemen.
(168)
De onderzoeksprocedure dient te worden toegepast voor de vaststelling van uitvoeringshandelingen inzake standaardcontractbepalingen tussen verwerkingsverantwoordelijken en verwerkers, en tussen verwerkers onderling; gedragscodes; technische normen en mechanismen voor certificering; het door een derde land, een gebied of een welbepaalde sector binnen dat derde land of een internationale organisatie geboden passend beschermingsniveau; standaardbepalingen inzake bescherming; modellen en procedures voor de elektronische uitwisseling van informatie tussen verwerkingsverantwoordelijken, verwerkers en toezichthoudende autoriteiten wat bindende bedrijfsvoorschriften betreft; wederzijdse bijstand; en regelingen voor de elektronische uitwisseling van informatie tussen toezichthoudende autoriteiten onderling en tussen toezichthoudende autoriteiten en het Comité.
(169)
Indien uit het beschikbare bewijsmateriaal blijkt dat een derde land, een gebied of een welbepaalde sector in dat derde land, of een internationale organisatie geen passend beschermingsniveau waarborgt en wanneer dwingende redenen van urgentie dat vereisen, dient de Commissie uitvoeringshandelingen vast te stellen die meteen in 
[... 21 more characters]
```

### gdpr-2016-679 p-524c5b3a01ada182f475e759 (cited by lk-c6d4630d-a066-4a3b-885a-4788c7a16f6a)

```text
Daar de doelstelling van deze verordening, namelijk het waarborgen van een gelijkwaardig niveau van bescherming van natuurlijke personen en van het vrije verkeer van persoonsgegevens in de hele Unie, niet voldoende door de lidstaten alleen kan worden verwezenlijkt en derhalve, gezien de omvang en de gevolgen van de maatregelen, beter door de Unie kan worden verwezenlijkt, kan de Unie, overeenkomstig het in artikel 5 van het Verdrag betreffende de Europese Unie (VEU) neergelegde subsidiariteitsbeginsel, maatregelen nemen. Overeenkomstig het in hetzelfde artikel neergelegde evenredigheidsbeginsel, gaat deze verordening niet verder dan nodig is om deze doelstelling te verwezenlijken.
(171)
Richtlijn 95/46/EG dient door deze verordening te worden vervangen. Verwerkingen die al gaande zijn op de datum van toepassing van deze verordening, dienen overeenkomstig deze verordening te worden gebracht binnen twee jaar na de inwerkingtreding ervan. Om de verwerkingsverantwoordelijke in staat te stellen na de datum van toepassing van deze verordening de verwerking voort te zetten, hoeft de betrokkene voor een verwerking waarmee hij krachtens Richtlijn 95/46/EG heeft ingestemd op een manier die aan de voorwaarden van deze verordening voldoet, niet nog eens toestemming te geven. Besluiten van de Commissie en door de toezichthoudende autoriteiten verleende toestemmingen die op Richtlijn 95/46/EG zijn gebaseerd, blijven van kracht totdat zij worden gewijzigd, vervangen of ingetrokken.
(172)
De Europese Toezichthouder voor gegevensbescherming is geraadpleegd overeenkomstig artikel 28, lid 2, van Verordening (EG) nr. 45/2001 en heeft op 7 maart 2012 (17) advies uitgebracht.
(173)
Deze verordening dient van toepassing te zijn op alle aangelegenheden die betrekking hebben op de bescherming van grondrechten en fundamentele vrijheden in het kader van de verwerking van persoonsgegevens waarvoor de in Richtlijn 2002/58/EG van het Europees Parlement en de Raad (18) opgenomen specifieke verplichtingen met dezelfde doelstelling niet gelden, met inbegrip van de verplichtingen van de verwerkingsverantwoordelijke en de rechten van natuurlijke personen. Om de verhouding tussen deze verordening en Richtlijn 2002/58/EG te verduidelijken, dient die richtlijn dienovereenkomstig te worden gewijzigd. Zodra deze verordening is vastgesteld, dient Richtlijn 2002/58/EG te worden geëvalueerd, met name om te zorgen voor samenhang met deze verordening,
HEBBEN DE VOLGENDE VERORDENING VASTGESTELD:
HOOFDSTUK I
Algemene bepalingen
```

### ghent-infrastructure-works-regulation-2021 p-28cec38bca482112ca74ff2b (context by lk-06b8670c-03ea-412a-96c5-414137cff710)

```text
art. 21-22.
Bij het niet naleven van de afspraken inzake toegankelijkheid/minder hinder kan de Stad Gent de
opdrachtgever aanmanen om de afspraken alsnog in orde te brengen binnen een vooropgestelde
termijn. Als dit niet binnen de vooropgestelde termijn is uitgevoerd, dan kan de Stad Gent de
maatregelen ambtshalve uitvoeren en de kosten (inclusief administratieve en personeelskosten)
verhalen op de opdrachtgever. De Stad Gent kan er ook voor kiezen om de werken stil te leggen tot
de noodzakelijke maatregelen getroffen zijn door de opdrachtgever.
De opdrachtgever voorziet geldstraffen in haar contract met de aannemer voor overtredingen tegen
de afspraken inzake toegankelijkheid/minder hinder. De opdrachtgever engageert zich om deze
geldstraffen toe te passen bij effectieve overtredingen. Op vraag van de Stad Gent moet de
opdrachtgever aantonen dat de geldstraffen zijn toegepast bij effectieve overtredingen.
```

### ghent-infrastructure-works-regulation-2021 p-7e1a362b8fecd53ff19d749e (cited by lk-06b8670c-03ea-412a-96c5-414137cff710)

```text
Artikel 35. Aanzienlijke wijzigingen tijdens de uitvoering van werken
Voor werken van categorie 1 en 2 en specifieke werken:
Reglement over infrastructuur- en nutswerken in Gent - pag 34 van 56
Aanzienlijke wijzigingen kunnen alleen worden uitgevoerd mits akkoord van de Stad Gent. De
contactpersoon van de Stad Gent beslist of hij hiervoor akkoord kan geven of eerst nog moet
terugkoppelen met andere organen/diensten binnen de Stad Gent. De contactpersoon van de Stad
Gent kan er in bepaalde gevallen ook op wijzen dat een procedure (bijvoorbeeld nieuwe vraag* voor
een werk, aanvraag signalisatie, …) opnieuw gestart moet worden.
Als de wijzigingen een invloed hebben op de verkeersveiligheid van eender welke weggebruiker, dan
brengt het (nuts)bedrijf / de opdrachtgever de Stad Gent hiervan direct op de hoogte. In onderling
overleg worden dan de gepaste maatregelen op verkeerstechnisch gebied vastgelegd.
```

### ghent-infrastructure-works-regulation-2021 p-548792ca6996d5c6362bd068 (context by lk-06b8670c-03ea-412a-96c5-414137cff710)

```text
Artikel 36. Overkoppelingen bij een werk van categorie 1 en 2
Overkoppelingen worden bij werken van categorie 1 en 2 als onderdeel van het sleufwerk
gecoördineerd en zoveel als mogelijk simultaan uitgevoerd. Dit geldt voor wegenwerken en louter
nutswerken.
```

### ghent-infrastructure-works-regulation-2021 p-447b5c75683b8eba0eaa4672 (context by lk-06b8670c-03ea-412a-96c5-414137cff710, lk-0d710966-0c00-4a5b-813d-000249f9176f, lk-0f453106-66f7-43a4-b70f-4da9ad8a42c9, lk-36d0d842-76b1-4126-86a3-c2c2d9b61050)

```text
Artikel 68. Opheffingsbepaling
Het reglement op werken aan nutsvoorzieningen op het gemeentelijk openbaar domein,
goedgekeurd door de gemeenteraad op 24 juni 2003, wordt opgeheven door de inwerkingtreding
van onderhavig reglement.
```

### ghent-infrastructure-works-regulation-2021 p-71377f919189b37521664418 (cited by lk-06b8670c-03ea-412a-96c5-414137cff710, lk-0d710966-0c00-4a5b-813d-000249f9176f, lk-0f453106-66f7-43a4-b70f-4da9ad8a42c9, lk-36d0d842-76b1-4126-86a3-c2c2d9b61050)

```text
Artikel 69. Inwerkingtreding en overgangsbepalingen
Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating
voor bepaalde nuts- en infrastructuurwerken en signalisatie). Het college van burgemeester en
schepenen bepaalt wanneer dit hoofdstuk in werking treedt en kan hierbij overgangsbepalingen
vaststellen (bvb. in relatie tot de verwachte wijziging van het decreet van 4 april 2014 houdende de
uitwisseling van informatie over een inname van het openbaar domein in het Vlaamse Gewest
(GIPOD-decreet) en de uitbreiding van het digitale GIPOD-systeem)
De vergunningen voor nuts- en infrastructuurwerken verleend vóór de inwerkingtreding van dit
reglement blijven geldig, tenzij het noodzakelijk is om hierover een nieuwe beslissing te nemen. De
Stad Gent streeft in dat geval naar een maximale continuïteit voor eerder vergunde werken die reeds
in uitvoering of concreet gepland zijn.
Tweejaarlijks wordt de werking van dit reglement geëvalueerd.
(einde reglement)
Reglement over infrastructuur- en nutswerken in Gent - pag 52 van 56
Reglement over infrastructuur- en nutswerken in Gent - pag 53 van 56
Bijlage
Overzicht van bijkomende bepalingen per artikel
Afdeling 1: Algemene bepalingen
1. Voorwerp van de code Interpretatieve nota
2. Doel van de code Interpretatieve nota
```

### ghent-infrastructure-works-regulation-2021 p-23ee74bdfa03b522e12998a0 (context by lk-06b8670c-03ea-412a-96c5-414137cff710, lk-0d710966-0c00-4a5b-813d-000249f9176f, lk-0f453106-66f7-43a4-b70f-4da9ad8a42c9, lk-36d0d842-76b1-4126-86a3-c2c2d9b61050)

```text
3. Wettelijk en statutair kader Interpretatieve nota
4. Naleving van de code Aanvullende bepaling
5. Sperperiode Aanvullende bepaling
6. Installaties Aanvullende bepaling
7. Overdracht Interpretatieve nota
8. Contactpersoon van de Stad Gent Interpretatieve nota
9. Toezichter en/of contactpersoon van de opdrachtgever Interpretatieve nota
Afdeling 2: Planning, coördinatie en studie van de werken Interpretatieve nota
10. Meerjarenplanning Deels afwijkende bepaling
11. Jaarplanning van werken met het (nuts)bedrijf als opdrachtgever
12. Jaarplanning van werken met de Stad Gent als opdrachtgever
13. Coördinatie en studie van een werk
14. Coördinatie en studie van een louter nutswerk
15. Coördinatie en studie van een werk andere dan loutere nutswerken met de Stad Interpretatieve nota
Gent als opdrachtgever (bouwheer) Deels afwijkende bepaling
16. Coördinatie en studie van een gecombineerd werk met een andere instantie dan
de Stad Gent als (mede)opdrachtgever
Afdeling 3: Vraag* voor werken, algemene toelating voor werken en melding van
werken
Interpretatieve nota
```

### ghent-infrastructure-works-regulation-2021 p-f30c9f7623d98a431c8ad1e4 (context by lk-0d710966-0c00-4a5b-813d-000249f9176f)

```text
De Stad Gent kan voor specifieke situaties ook specifieke uren voor uitvoering van de werken
opleggen.
Reglement over infrastructuur- en nutswerken in Gent - pag 30 van 56
```

### ghent-infrastructure-works-regulation-2021 p-2423092d1cfc36ffc3be8a5e (cited by lk-0d710966-0c00-4a5b-813d-000249f9176f)

```text
Artikel 30. Overtreding van de afspraken over de uren voor uitvoering van de werken en over
werftransporten
Als de afspraken uit deze code over de uren voor de uitvoering van de werken en over de daarmee
verbonden activiteiten zoals werftransporten (art. 29) niet worden nageleefd, dan kan de Stad Gent
het werk stilleggen.
Tijdens de stilstand kan de Stad Gent indien noodzakelijk, minder hinder maatregelen opleggen. Als
hieraan niet tijdig gevolg gegeven wordt, dan kan de Stad Gent de minder hinder maatregelen
ambtshalve nemen en de kosten (inclusief administratieve en personeelskosten) doorrekenen aan de
opdrachtgever.
De opdrachtgever voorziet geldstraffen in haar contract met de aannemer voor overtredingen tegen
de uren voor uitvoering van de werken en de daarmee verbonden activiteiten zoals werftransporten
(art. 29). De opdrachtgever engageert zich om deze geldstraffen toe te passen bij effectieve
overtredingen. Op vraag van de Stad Gent moet de opdrachtgever aantonen dat de geldstraffen zijn
toegepast bij effectieve overtredingen.
```

### ghent-infrastructure-works-regulation-2021 p-171393f550d1f238da220974 (context by lk-0d710966-0c00-4a5b-813d-000249f9176f)

```text
Artikel 31. Keuringen en beproevingen
Nutsbedrijven / opdrachtgevers moeten een systematiek hebben om alle werken van hun aannemers
in het openbaar domein steekproefsgewijs te controleren door middel van verdichtingsproeven. De
Stad Gent kan die systematiek opvragen en indien daar aanleiding toe is in overleg bijsturen.
De Stad Gent moet het toepassen van de systematiek steeds kunnen controleren onder meer met
beschikbare resultaten van proeven.
Als de Stad Gent dit vraagt voor werken van categorie 1 en 2 en specifieke werken die per
uitzondering worden toegestaan in de waarborgperiode en sperperiode van werken met nieuwe
bovenbouw, dan voert de opdrachtgever alle proeven zoals opgenomen in het SB 250 uit, op eigen
kosten. De opdrachtgever moet de Stad Gent uitnodigen voor proeven op werken zoals beschreven
in deze alinea.
De Stad Gent kan vragen om uitgenodigd te worden bij proeven op bepaalde werken. De
opdrachtgever kan hierop ingaan.
De Stad Gent kan beslissen om in eigen opdracht extra beproevingen te doen. Dan is de kost voor de
Stad Gent, tenzij de proef slecht herstel aan het licht brengt. In dat laatste geval is de kost voor de
opdrachtgever.
```

### ghent-infrastructure-works-regulation-2021 p-953dbb5d48b889ab0c5b270a (context by lk-0f453106-66f7-43a4-b70f-4da9ad8a42c9)

```text
Artikel 40. Stilleggen van de werken
Als de veiligheid van personeel, omwonenden en/of verkeer niet kan worden gegarandeerd of als
niet volgens de afspraken wordt gewerkt, dan kan de Stad Gent of de politie, met gemotiveerde
beslissing, zonder dat het nutsbedrijf / de opdrachtgever op enige vergoeding aanspraak kan maken,
de goedgekeurde werken tijdelijk, gedeeltelijk of geheel stilleggen, alsook wijzigingen doorvoeren en
zelfs de stopzetting bevelen met herstelling van de site in haar oorspronkelijke toestand. Hierover
wordt vooraf overlegd, tenzij voor maatregelen die noodzakelijk zijn bij een acuut
Reglement over infrastructuur- en nutswerken in Gent - pag 39 van 56
veiligheidsprobleem. Door de tussenkomst van de Stad Gent wordt geen afbreuk gedaan aan de
verantwoordelijkheden van het nutsbedrijf / de opdrachtgever.
```

### ghent-infrastructure-works-regulation-2021 p-6de29d516c5dff88767ae988 (cited by lk-0f453106-66f7-43a4-b70f-4da9ad8a42c9)

```text
Artikel 41. Termijn voor uitvoering van de werken
In de signalisatievergunning kan de Stad Gent verplichten dat de werken tegen een bepaalde datum
(binnen een redelijke termijn) worden uitgevoerd. De opdrachtgever kan overleg vragen als ze de
termijn niet redelijk vindt. De Stad Gent moet ingaan op de vraag tot overleg.
Bij een werk met de Stad Gent als bouwheer, worden de termijnen voor uitvoering voor elke partner-
opdrachtgever definitief afgesproken tijdens de coördinatievergadering over de uitvoering met de
aannemer. De aannemer voert zo snel mogelijk en binnen de afgesproken termijn de werken uit om
de uitvoeringstermijn en de hinder te beperken.
Als blijkt dat de uitvoeringstermijn niet gehaald zal worden, dan kan de opdrachtgever steeds overleg
vragen met de Stad Gent (bijvoorbeeld over gevallen van overmacht). De Stad Gent beslist over het
al dan niet verschuiven van de einddatum.
De opdrachtgever voorziet geldstraffen in haar contract met de aannemer voor het overschrijden van
de afgesproken termijn voor uitvoering van werken. De geldstraf geldt per dag van overschrijding. De
opdrachtgever engageert zich om deze geldstraffen toe te passen bij effectieve overtredingen. Op
vraag van de Stad Gent moet de opdrachtgever aantonen dat de geldstraffen zijn toegepast bij
effectieve overtredingen.
Afdeling 5. Einde van de werken
```

### ghent-infrastructure-works-regulation-2021 p-473262deed4be2bba04bb28b (context by lk-0f453106-66f7-43a4-b70f-4da9ad8a42c9, lk-36d0d842-76b1-4126-86a3-c2c2d9b61050)

```text
Artikel 42. Eindcontrole
Het nutsbedrijf / de opdrachtgever geeft het einde van de werken (met uitzondering van categorie 3
werken) onmiddellijk in GIPOD.
Voor de voorlopige oplevering voert het nutsbedrijf / de opdrachtgever een eindcontrole uit op de
uitgevoerde werken. De eindcontrole wordt verricht ten laatste op de eerstvolgende werkdag na het
beëindigen van de werken. Bij deze controle is aanwezig: de toezichter van het nutsbedrijf / de
opdrachtgever en de aannemer.
Bij deze eindcontrole, volgens de bepalingen van het SB 250, wordt visueel de herstelling van het
openbaar domein gecontroleerd. Tevens wordt nazicht gedaan op ontbrekend straatmeubilair,
signalisatie en alle andere elementen op het openbaar domein. Voor de voorlopige oplevering wordt
in voorkomend geval het ontbrekende door het (nuts)bedrijf/ de opdrachtgever op zijn kosten
vernieuwd met nieuwe elementen die identiek zijn aan de oorspronkelijke, tenzij anders bepaald na
overleg met de contactpersoon van de Stad Gent. Ook andere gebreken worden zoveel als mogelijk
opgelost nog voor de voorlopige oplevering.
```

### ghent-infrastructure-works-regulation-2021 p-3e61319e3e1fd3cf2be8774a (cited by lk-36d0d842-76b1-4126-86a3-c2c2d9b61050)

```text
Artikel 43. Voorlopige oplevering
Voor werken van categorie 1 en 2 en specifieke werken nodigt de opdrachtgever de Stad Gent uit op
de voorlopige oplevering op het moment dat de werken in staat van oplevering zijn (geen zichtbare
gebreken meer na de laatste overkoppelingen) Als de Stad Gent aanwezig wil zijn, dan beslist de Stad
Gent in overleg wanneer de voorlopige oplevering plaats vindt.
Reglement over infrastructuur- en nutswerken in Gent - pag 40 van 56
De voorlopige oplevering wordt in een proces-verbaal opgesteld. Ze kan pas worden toegestaan als
er een ondertekend akkoord (al dan niet met opmerkingen en afspraken rond de termijnen van
uitvoering) is tussen de Stad Gent en de opdrachtgever. Als de Stad Gent niet binnen de 2 weken
gereageerd heeft op de uitnodiging voor de voorlopige oplevering, dan geldt dit als stilzwijgend
akkoord.
Als de voorlopige oplevering wordt geweigerd of slechts gedeeltelijk wordt toegekend of
opmerkingen bevat, dan stelt de opdrachtgever zijn aannemer hiervan in kennis via het proces-
verbaal, met vermelding van de nog uit te voeren werken, hoe gering ook, evenals van de planning
voor het uitvoeren van de werken. Het (nuts)bedrijf/ de opdrachtgever moet de mankementen en
opmerkingen herstellen of oplossen binnen een termijn vastgelegd in overleg met de Stad Gent.
Zoniet kan de Stad Gent maatregelen van ambtswege nemen en de kosten (inclusief administratieve
en personeelskosten) verhalen op het nutsbedrijf / de opdrachtgever.
```

### ghent-infrastructure-works-regulation-2021 p-e7ee5e766185cffe91d25eb0 (context by lk-36d0d842-76b1-4126-86a3-c2c2d9b61050)

```text
Artikel 44. Waarborgperiode
Interpretatieve nota Stad Gent
Dit artikel is niet van toepassing op werken waarbij de Stad Gent (mede)opdrachtgever is.
Vanaf het ogenblik van de voorlopige oplevering, begint bij de voorlopige herstelling de
waarborgperiode van vier maanden en bij een definitieve herstelling de waarborgperiode van twee
jaar te lopen.
Binnen deze periodes is het nutsbedrijf / de opdrachtgever verantwoordelijk voor het herstel van alle
gebreken die zouden ontstaan ten gevolge van de werken. Voor gebreken aan het uitgevoerde werk,
herstelt het nutsbedrijf / de opdrachtgever zo snel mogelijk.
De opdrachtgevers garanderen dat ze voor verborgen gebreken de wetgeving rond 10-jarige
aansprakelijkheid zullen doen gelden.
```

