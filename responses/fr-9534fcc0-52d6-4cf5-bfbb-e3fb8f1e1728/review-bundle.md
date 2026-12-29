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

## lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06

- inputSha256: `1aaffe0a738485c5614bdd9568462aa82e4dbd452a02013315b1e542136f4f5f`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-78eef66e950c559626319777 (context), fire-safety-royal-decree-1994/p-c9132d78cf8069fe6fb3f442 (cited), fire-safety-royal-decree-1994/p-8ae280be87ceb59a7c68ba7c (cited), fire-safety-royal-decree-1994/p-b9dca0cac0892553208bed84 (context), fire-safety-royal-decree-1994/p-3263ada213a4e01118f846d1 (cited), fire-safety-royal-decree-1994/p-2b875e301a928e0600cc0a97 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (cited), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context), wellbeing-at-work-code-2017-recopy-2026-12/p-f7b77e2e9d11a511ac163ee0 (context), wellbeing-at-work-code-2017-recopy-2026-12/p-2d70678efa83d0571847bd42 (cited), wellbeing-at-work-code-2017-recopy-2026-12/p-65ea7773e3b468b5f96c5801 (context), wellbeing-at-work-code-2017-recopy-2026-12/p-1d2956d50ab6bd55ffb2d8b4 (context), wellbeing-at-work-code-2017-recopy-2026-12/p-67cfd423e5685fadb7f67109 (cited), wellbeing-at-work-code-2017-recopy-2026-12/p-06778d112c2feeb177550316 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06","kind":"reference","title":"Liquid fuel storage rooms of heating departments: title 5 of Book III of the Codex on well-being at work applies, also in buildings without workplaces (annex 7 point 4.6.2)","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-c9132d78cf8069fe6fb3f442","quote":"Voor brandstofopslagruimtes gelden de voorschriften van titel 5 \"Opslagplaatsen voor ontvlambare vloeistoffen\" van boek III van de codex over het welzijn op het werk."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-c9132d78cf8069fe6fb3f442","quote":"Deze voorschriften gelden ook voor brandstofopslagruimtes in gebouwen waar geen arbeidsplaatsen zijn, mits volgende wijzigingen:"},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-c9132d78cf8069fe6fb3f442","quote":"- artikel III.5-8 en punt 2.1 van bijlage III.5-1, die verwijzen naar de voorschriften van artikel 52 van het Algemeen reglement op de arbeidsbescherming (ARAB), zijn niet van toepassing;"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend vóór 1 juli 2022, gelden de volgende afwijkende bepalingen:"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"- Punten 4.5.2.2, 4.6.2, 4.6.3 en 4.7: Niet van toepassing.]5"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"(5)<KB 2022-05-20/16, art. 52, 010; Inwerkingtreding : 01-07-2022>"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017-recopy-2026-12","passageId":"p-2d70678efa83d0571847bd42","quote":"Deze titel is van toepassing op de opslagplaatsen van zeer licht ontvlambare, licht ontvlambare, ontvlambare en brandbare vloeistoffen."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017-recopy-2026-12","passageId":"p-2d70678efa83d0571847bd42","quote":"Deze titel is niet van toepassing:"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017-recopy-2026-12","passageId":"p-2d70678efa83d0571847bd42","quote":"1° op transportvoertuigen;"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017-recopy-2026-12","passageId":"p-2d70678efa83d0571847bd42","quote":"2° op fabricagetoestellen waarin de producten een bewerking moeten ondergaan en de pompen en buffervaten, gekoppeld aan de productie;"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017-recopy-2026-12","passageId":"p-2d70678efa83d0571847bd42","quote":"3° op hoeveelheden kleiner dan:"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017-recopy-2026-12","passageId":"p-2d70678efa83d0571847bd42","quote":"a) 50 liter zeer licht ontvlambare en licht ontvlambare vloeistoffen;"},{"id":"e15","sourceId":"wellbeing-at-work-code-2017-recopy-2026-12","passageId":"p-2d70678efa83d0571847bd42","quote":"b) 500 liter ontvlambare vloeistoffen;"},{"id":"e16","sourceId":"wellbeing-at-work-code-2017-recopy-2026-12","passageId":"p-2d70678efa83d0571847bd42","quote":"c) 3 000 liter brandbare vloeistoffen;"},{"id":"e17","sourceId":"wellbeing-at-work-code-2017-recopy-2026-12","passageId":"p-2d70678efa83d0571847bd42","quote":"4° op voedingshouders van voertuigen en motoren met inwendige verbranding;"},{"id":"e18","sourceId":"wellbeing-at-work-code-2017-recopy-2026-12","passageId":"p-2d70678efa83d0571847bd42","quote":"5° op vloeibaar gemaakte ontvlambare gassen;"},{"id":"e19","sourceId":"wellbeing-at-work-code-2017-recopy-2026-12","passageId":"p-2d70678efa83d0571847bd42","quote":"6° op verdeeltoestellen, zoals benzine- en dieselpompen voor autobrandstof."},{"id":"e21","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"},{"id":"e22","sourceId":"wellbeing-at-work-code-2017-recopy-2026-12","passageId":"p-67cfd423e5685fadb7f67109","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The decree names no duty-holder for this reference; the duty-holders are those named in title 5 of Book III of the Codex, which were not analysed for this record.","evidenceIds":["e1"]},"action":{"text":"The requirements of title 5 \"Storage places for flammable liquids\" of Book III of the Codex on well-being at work apply to liquid fuel storage rooms, and also to liquid fuel storage rooms in buildings where there are no workplaces, with modifications (see the exception below and the separate retention record).","evidenceIds":["e1","e2"]},"conditions":[{"text":"Chapter 4 of annex 7 applies to the heating departments referred to in point 5.1.2.2 of annexes 2/1, 3/1 and 4/1 (point 4.2); those annexes are archived only as images, so which heating departments are covered stays unknown.","evidenceIds":["e4"]},{"text":"Royal decree art. 1: the basic standards do not apply to existing buildings; they apply to buildings to be erected and to extensions, limited to the extension.","evidenceIds":["e7"]},{"text":"Title 5 itself applies to storage places of extremely flammable, highly flammable, flammable and combustible liquids (Codex art. III.5-1, first paragraph).","evidenceIds":["e9"]}],"exceptions":[{"text":"Point 4.9: for buildings whose building application was submitted before 1 July 2022, point 4.6.2 does not apply. Whether title 5 then applies on its own terms (for example where there are workplaces) is outside this record.","evidenceIds":["e5","e6"]},{"text":"In buildings without workplaces, art. III.5-8 and point 2.1 of annex III.5-1, which refer to art. 52 of the General Regulation for Labour Protection (ARAB), do not apply.","evidenceIds":["e2","e3"]},{"text":"Title 5 does not apply (Codex art. III.5-1, second paragraph) to transport vehicles; manufacturing equipment in which products are processed and the pumps and buffer vessels linked to production; quantities below 50 litres of extremely and highly flammable liquids, 500 litres of flammable liquids or 3 000 litres of combustible liquids; fuel tanks of vehicles and internal combustion engines; liquefied flammable gases; and dispensers such as petrol and diesel pumps.","evidenceIds":["e10","e11","e12","e13","e14","e15","e16","e17","e18","e19"]}],"timing":[{"text":"Chapter 4 of annex 7, including points 4.6.2 and 4.9, was inserted by the royal decree of 20 May 2022 (art. 52) with effect from 1 July 2022.","evidenceIds":["e8"]}],"limitations":["Point 4.6.2 first and second sentences and point 4.9 of annex 7 to the royal decree of 7 July 1994. The content of title 5 of Book III of the Codex (wellbeing-at-work-code-2017), of art. III.5-8 and of point 2.1 of annex III.5-1 was not analysed beyond art. III.5-1; art. 52 ARAB was not read. Terms such as heating department and fuel storage room are defined in annex 1, archived only as an image.","LR5 improvement 2026-12-16: split from the compound record lk-8c045b57-94f1-419e-8484-f4e25b2c3195, which joined the reference to title 5 of Book III of the Codex with the separate retention duty of the building manager in buildings without workplaces; this record states one of them with the chapter 4 scope (point 4.2), art. 1, the point 4.9 derogation, the 1 July 2022 start and title 5's own scope (Codex art. III.5-1). The original keeps its text and history.","Archived text only. Verify authentic publication, applicable version, building and permit classification, referenced standards and other derogations. Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 29 December 2026: the quotations from wellbeing-at-work-code-2017 now cite the fresh official Justel copy archived as wellbeing-at-work-code-2017-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from fire-safety-royal-decree-1994 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8c045b57-94f1-419e-8484-f4e25b2c3195","evidenceIds":["e1","e2"],"note":"Atomic successor of the compound original, from the same archived point 4.6.2."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e8","e21","e22"],"note":"Start of chapter 4 of annex 7 (points 4.2, 4.6.2 and 4.9), inserted by art. 52 of the royal decree of 20 May 2022. The quoted parts of Art. 1 and of Codex Art. III.5-1 are older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1120c6a4-ad18-41d1-8c4e-78cfacd00fef

- inputSha256: `82db8d3bfc2190b97998adef48661e927a6238e553fed4041a5fa2f121788747`
- dependencyDigests: `{"lk-5d00c73c-8c45-4903-be37-16048a905d2f": "37aa633f92b235c16cdcb3026589a745e4a1e4299844ef57398ec76c0a249e2d"}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-b8186e39b9cebdb0b56a2cce (context), employment-contracts-act-1978-recopy-2026-12/p-8c20bda94e5e192d46478809 (cited), employment-contracts-act-1978-recopy-2026-12/p-e2afb4d9bf3a8d3fc3bc6b72 (cited), employment-contracts-act-1978-recopy-2026-12/p-80661a834de5d1381d0c9210 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1120c6a4-ad18-41d1-8c4e-78cfacd00fef","kind":"exception","title":"Derogation from the white-collar economic-suspension supplement (Act of 3 July 1978, art. 77/1, § 6): the 'Company plans' Commission must grant a lower supplement than art. 77/4, § 7 requires for a company plan of an undertaking without union delegation (§ 2, 3°) that concluded an agreement with all its white-collar employees and shows effective consultation with all of them; it may grant one for plans under § 2, 2° and 3° if it considers it justified, by unanimous decision; the supplement may never be below EUR 2","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-8c20bda94e5e192d46478809","quote":"De Commissie bedoeld in § 3, staat voor de ondernemingsplannen bedoeld in § 2, eerste lid, 3°, een afwijking toe op het bedrag van het supplement bedoeld in artikel 77/4, § 7, indien aan volgende voorwaarden is voldaan :"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e2afb4d9bf3a8d3fc3bc6b72","quote":"1° de onderneming heeft daartoe een akkoord gesloten met alle bedienden uit de onderneming;"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e2afb4d9bf3a8d3fc3bc6b72","quote":"2° de onderneming toont aan dat er effectief overleg geweest is met alle bedienden uit de onderneming."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e2afb4d9bf3a8d3fc3bc6b72","quote":"De Commissie bedoeld in § 3, kan voor de ondernemingsplannen bedoeld in § 2, eerste lid, 2° en 3°, een afwijking toestaan op het bedrag bedoeld in artikel 77/4, § 7, indien de Commissie dit verantwoord acht. Deze beslissing moet bij unanimiteit genomen worden."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e2afb4d9bf3a8d3fc3bc6b72","quote":"Het bedrag van het supplement vastgesteld in toepassing van deze paragraaf mag niet minder dan 2 euro zijn."},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e2afb4d9bf3a8d3fc3bc6b72","quote":"(1)<Ingevoegd bij W 2011-04-12/05, art. 17, 071; Inwerkingtreding : 01-01-2012>"}],"actor":{"text":"The 'Company plans' Commission of art. 77/1, § 3.","evidenceIds":["e1"]},"action":{"text":"Grants a derogation from the amount of the supplement of art. 77/4, § 7 for company plans under § 2, first paragraph, 3° (undertakings without union delegation) where both conditions are met (§ 6, first paragraph).","evidenceIds":["e1"]},"conditions":[{"text":"Condition 1°: the undertaking concluded an agreement to that end with all white-collar employees of the undertaking.","evidenceIds":["e2"]},{"text":"Condition 2°: the undertaking shows that there was effective consultation with all white-collar employees of the undertaking.","evidenceIds":["e3"]},{"text":"Separately, for company plans under § 2, first paragraph, 2° and 3°, the Commission may grant a derogation from the art. 77/4, § 7 amount if it considers it justified; this decision must be unanimous (§ 6, second paragraph).","evidenceIds":["e4"]}],"timing":[{"text":"Art. 77/1 inserted by art. 17 of the Act of 12 April 2011, in force 1 January 2012; § 6 carries no later amendment marker in the archived consolidated text.","evidenceIds":["e6"]}],"quantities":[{"text":"Floor: the supplement set under § 6 may not be less than EUR 2 (the art. 77/4, § 7 supplement is due per day not worked).","evidenceIds":["e5"]}],"limitations":["LR5 improvement 2026-12-16: split from lk-90154822-981e-45d2-9d0f-77e692284e3f, which joined the § 2 scope restriction, the § 3 company-plan procedure and the § 6 supplement derogation of art. 77/1. This successor states the § 6 derogation only, with its mandatory first-paragraph case (wording 'staat ... toe'), its discretionary unanimous second-paragraph case and the EUR 2 floor; the eligibility cascade is in lk-d6e95897-1f31-42c3-99bd-bbf5ae561dfe and the § 3 procedure in lk-e8c907e8-8307-4523-9b11-335a2990ac17.","Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION), text updated to 15 June 2026.","The derogation applies only to company plans, not to collective agreements. How the Commission records or communicates a derogation, and its practice, were not read.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"relationships":[{"type":"SPLIT_FROM","target":"lk-90154822-981e-45d2-9d0f-77e692284e3f","evidenceIds":["e5"],"note":"Atomic successor: art. 77/1, § 6 (derogation from the art. 77/4, § 7 supplement)."},{"type":"EXCEPTION_TO","target":"lk-5d00c73c-8c45-4903-be37-16048a905d2f","evidenceIds":["e1","e4"],"note":"Derogates from the amount of the art. 77/4, § 7 supplement; art. 77/4, § 7, fifth paragraph, excepts such derogations from its EUR 5 minimum."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-01-01","evidenceIds":["e6"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 77/1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1632c950-82b8-460c-a6ee-a6130e87be84

- inputSha256: `3b91317b73271f4d69dbc3913ab06a45b7c98550a9b0ef891ae07d8dc1d32e40`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-901b432773c3a52aa4f4bd95 (context), employment-contracts-act-1978-recopy-2026-12/p-669c2d6be90903fcda456fca (cited), employment-contracts-act-1978-recopy-2026-12/p-4d64550fdfb3334a704e9c32 (context), employment-contracts-act-1978-recopy-2026-12/p-f9e7512ff939c03552af734f (context), employment-contracts-act-1978-recopy-2026-12/p-cf00da17e5ab15ff1222d893 (cited), employment-contracts-act-1978-recopy-2026-12/p-4929ab6f3cc6f96fe9876bd5 (cited), employment-contracts-act-1978-recopy-2026-12/p-5fb8367692d17969307336fd (context), employment-contracts-act-1978-recopy-2026-12/p-2cf9ecffb008376d058bd630 (context), employment-contracts-act-1978-recopy-2026-12/p-fa9c5ab55e537e8e426b61a0 (cited), employment-contracts-act-1978-recopy-2026-12/p-eb5296b83a2b69866f78ab65 (cited), employment-contracts-act-1978-recopy-2026-12/p-766175df14c185591d15bd7b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1632c950-82b8-460c-a6ee-a6130e87be84","kind":"financial","title":"White-collar employee keeps the wage for the first thirty days of incapacity, subject to the exceptions of arts. 70, 73 and 73/1 and the refusal grounds of art. 31 §§ 3/1 and 4","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-669c2d6be90903fcda456fca","quote":"De bediende die is aangeworven voor onbepaalde tijd, voor een bepaalde tijd van ten minste drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van ten minste drie maanden vergt, behoudt het recht op zijn loon gedurende de eerste dertig dagen van arbeidsongeschiktheid wegens ziekte of ongeval."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-669c2d6be90903fcda456fca","quote":"geen recht op loon verschuldigd in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, of wegens een ongeval dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, tenzij dit loon wordt voorzien door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-669c2d6be90903fcda456fca","quote":"met naleving van alle voorwaarden bepaald in artikel 17 van voormeld koninklijk besluit van 28 november 1969"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf00da17e5ab15ff1222d893","quote":"is het in de artikelen 70 en 71 bedoelde loon niet opnieuw verschuldigd als een nieuwe arbeidsongeschiktheid zich voordoet in de eerste [1 acht weken]1 na het einde van een periode van arbeidsongeschiktheid waarvoor het in de artikelen 70 en 71 bedoelde loon wordt betaald."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf00da17e5ab15ff1222d893","quote":"voor het nog te lopen gedeelte van de periode van dertig of (veertien) dagen, als de eerste periode van arbeidsongeschiktheid geen aanleiding gaf tot betaling van het in de artikelen 70 en 71 bedoelde loon tijdens de periode van dertig of (veertien) dagen;"},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf00da17e5ab15ff1222d893","quote":"als de bediende een geneeskundig getuigschrift overlegt waaruit blijkt dat de nieuwe arbeidsongeschiktheid aan een andere ziekte of een ander ongeval is te wijten."},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf00da17e5ab15ff1222d893","quote":"(1)<W 2025-12-19/20, art. 38, 118; Inwerkingtreding : 01-01-2026>"},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf00da17e5ab15ff1222d893","quote":"is het in de artikelen 70 en 71 bedoelde loon niet verschuldigd aan de bediende :"},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf00da17e5ab15ff1222d893","quote":"die een ongeval heeft opgelopen naar aanleiding van een lichaamsoefening uitgevoerd tijdens een sportcompetitie of -exhibitie waarvoor de inrichter toegangsgeld ontvangt en waarvoor de deelnemers in om het even welke vorm een loon ontvangen;"},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf00da17e5ab15ff1222d893","quote":"wiens arbeidsongeschiktheid voortspruit uit een door hem gepleegde zware fout."},{"id":"e11","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4929ab6f3cc6f96fe9876bd5","quote":"van een aangepast of ander werk met toepassing van artikel 100, § 2, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994, geen loon ten laste van de werkgever in geval van arbeidsongeschiktheid wegens een ziekte die geen beroepsziekte is, die is opgetreden tijdens deze periode, of wegens een ongeval dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, dat is opgetreden tijdens dezelfde periode."},{"id":"e12","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4929ab6f3cc6f96fe9876bd5","quote":"(3)<W 2025-12-19/20, art. 41, 118; Inwerkingtreding : 01-01-2026>"},{"id":"e13","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-fa9c5ab55e537e8e426b61a0","quote":"kan het recht worden ontzegd op het in de artikelen 52, 70, 71 en 112 bedoelde loon voor de dagen van ongeschiktheid die de dag van deze verwittiging, voorlegging of controle voorafgaan."},{"id":"e14","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-fa9c5ab55e537e8e426b61a0","quote":"in strijd met paragraaf 2, eerste lid, behoudens overmacht, nalaat zijn werkgever onmiddellijk op de hoogte te brengen van zijn arbeidsongeschiktheid of;"},{"id":"e15","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-fa9c5ab55e537e8e426b61a0","quote":"in strijd met paragraaf 2, derde lid, nalaat om het geneeskundig getuigschrift binnen de voorgeschreven termijn voor te leggen of;"},{"id":"e16","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-fa9c5ab55e537e8e426b61a0","quote":"in strijd met paragraaf 3, behoudens wettige reden, zich aan de controle onttrekt,"},{"id":"e17","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-eb5296b83a2b69866f78ab65","quote":"(1)<W 2013-12-26/08, art. 61, 080; Inwerkingtreding : 01-01-2014>"},{"id":"e18","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-fa9c5ab55e537e8e426b61a0","quote":"Vanaf de datum van het eerste controleonderzoek waartoe de werknemer werd uitgenodigd of de datum van het eerste huisbezoek van de controlearts, kan aan de werknemer het recht worden ontzegd op het in de artikelen 52, 70, 71, 112, 119.10 en 119.12 bedoelde loon, met uitzondering van de periode van arbeidsongeschiktheid waarover er geen betwisting is."},{"id":"e19","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-eb5296b83a2b69866f78ab65","quote":"is het recht op het in de artikelen 52, 70, 71, 112, 119.10 en 119.12 bedoelde loon verschuldigd voor de periode dat de werknemer als arbeidsongeschikt werd erkend naar aanleiding van de beslechting van het geschil."},{"id":"e20","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf00da17e5ab15ff1222d893","quote":"<W 2025-12-19/20, art. 38, 118; Inwerkingtreding : 01-01-2026>"},{"id":"e21","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4929ab6f3cc6f96fe9876bd5","quote":"<W 2025-12-19/20, art. 41, 118; Inwerkingtreding : 01-01-2026>"},{"id":"e22","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-669c2d6be90903fcda456fca","quote":"<W 2022-03-17/11, art. 6, 102; Inwerkingtreding : 01-01-2022>"},{"id":"e23","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-eb5296b83a2b69866f78ab65","quote":"<W 2013-12-26/08, art. 61, 080; Inwerkingtreding : 01-01-2014>"}],"actor":{"text":"Employer of a white-collar employee (bediende) hired for an indefinite period, or for at least three months, or for a defined job normally requiring at least three months.","evidenceIds":["e1"]},"action":{"text":"Continues to pay the wage for the first thirty days of incapacity due to illness or accident.","evidenceIds":["e1"]},"exceptions":[{"text":"Art. 70, third paragraph: a white-collar employee employed under art. 17 § 1, first paragraph, 1° and 3° to 7°, of the royal decree of 28 November 1969, and in compliance with all the conditions laid down in art. 17 of that royal decree, has no right to wage for incapacity due to an illness other than an occupational disease or an accident other than a work accident or a commuting accident, unless a collective agreement declared generally binding by the King provides it.","evidenceIds":["e2","e3"]},{"text":"Art. 73 § 1, first paragraph: for incapacity due to an illness other than an occupational disease or an accident other than a work accident or a commuting accident, the art. 70 wage is not owed again when a new incapacity occurs within the first eight weeks after the end of a period of incapacity for which the art. 70 or 71 wage was paid. The words 'eight weeks' were inserted by the Act of 19 December 2025 (W 2025-12-19/20, art. 38), in force 1 January 2026 per the archived footnote; that Act and any transitional rules are not archived.","evidenceIds":["e4","e7"]},{"text":"Art. 73 § 1, second paragraph (exception to the relapse rule): the wage is nevertheless owed (1°) for the remaining part of the thirty-day period if the first period of incapacity did not give rise to payment of the wage for the whole thirty days, and (2°) if the employee produces a medical certificate showing that the new incapacity is due to another illness or another accident.","evidenceIds":["e5","e6"]},{"text":"Art. 73 § 2: for incapacity due to an illness other than an occupational disease or an accident other than a work accident or a commuting accident, the art. 70 wage is not owed to the employee (a) who had an accident during physical exercise in a sports competition or exhibition for which the organiser charges admission and the participants receive pay in any form, or (b) whose incapacity results from a serious fault (zware fout) the employee committed.","evidenceIds":["e8","e9","e10"]},{"text":"Art. 73/1: by derogation from the preceding provisions of the chapter, no wage is payable by the employer during the period of performing adapted or other work under art. 100 § 2 of the coordinated Health Insurance Act of 14 July 1994 for incapacity due to an illness other than an occupational disease, or an accident other than a work accident or commuting accident, that arose during that period. The words 'tijdens de periode van uitvoering' were inserted by W 2025-12-19/20, art. 41, in force 1 January 2026 per the archived footnote. This exclusion is also stated in lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a.","evidenceIds":["e11","e12"]},{"text":"Art. 31 § 3/1 (inserted by W 2013-12-26/08, art. 61, in force 1 January 2014 per the archived footnote): the right to the art. 70 wage may be refused (the text uses the passive 'kan ... worden ontzegd', a discretionary refusal, not an automatic loss) for the days of incapacity preceding the day of the notification, submission or control, when the employee, contrary to art. 31 § 2, first paragraph, and save force majeure, fails to inform the employer immediately of the incapacity; or, contrary to art. 31 § 2, third paragraph, fails to submit the medical certificate within the prescribed period; or, contrary to art. 31 § 3, and save legitimate reason, evades the medical control. Any one of the three grounds suffices. The notification and certificate duties themselves are stated in lk-5a9b2e15-d768-4124-95d3-d6ce682831ea.","evidenceIds":["e13","e14","e15","e16","e17"]},{"text":"Art. 31 § 4, third sentence: from the date of the first control examination to which the employee was invited, or of the control doctor's first home visit, the right to the art. 70 wage may be refused, except for the period of incapacity that is not disputed. Art. 31 § 6: without prejudice to § 4, the wage is owed for the period for which the employee was recognised as unfit for work following the settlement of the medical dispute (arbitration under art. 31 § 5).","evidenceIds":["e18","e19"]}],"timing":[{"text":"First 30 days of incapacity.","evidenceIds":["e1"]}],"quantities":[{"text":"Wage for 30 days.","evidenceIds":["e1"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Article 70. Article 71 (short employee contracts) and 73 were not read. Bereavement-day counting is in a separate proposition.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Register entry, 10 December 2026: REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) was added because it concerns pay kept during a white-collar employee's incapacity, which is part of the employment and payroll scope of that entry, as for the other propositions on this Act. No claim or quote changed.","LR5 improvement 2026-12-11: arts. 73 (p-b501366fff4b81727ff0aaee) and 73/1 (p-b4588adc6f6c492c1cfe8cb1) of the archived consolidated text were read and their limits on the art. 70 wage added as exceptions with verbatim quotes (e4-e12); the art. 70, third paragraph exception now states its condition of compliance with all conditions of art. 17 of the royal decree of 28 November 1969 (e3); the title no longer presents that exception as the only one. The Act of 19 December 2025 (W 2025-12-19/20), which set the eight-week relapse window in art. 73 § 1 and amended art. 73/1 from 1 January 2026, is not archived: its wording of the former rule and any transitional rules (for example for incapacities or earlier guaranteed-wage periods before 1 January 2026) are unverified and stay unknown. Earlier limitation 'Article 71 (short employee contracts) and 73 were not read' is superseded for art. 73; art. 71 remains outside this proposition. Existing quotes e1 and e2 are unchanged.","LR5 improvement 2026-12-11: art. 31 §§ 3/1, 4 and 6 of the archived consolidated text (p-2400fd446a6de41f5c360b48, p-9f8478b4d71842e23bc0c19b) were read and added as limits on the art. 70 wage with verbatim quotes (e13-e19); the title now names them. Both are refusal powers ('kan ... worden ontzegd'), not automatic exclusions; whether a refusal is justified in a given case (force majeure, legitimate reason, the prescribed certificate period set by collective agreement or work rules) is a fact to be established and stays unknown here. Other limits may exist outside the articles read (for example art. 71 for short contracts, art. 31/2 on incapacity during annual holiday, collective agreements); the listed exceptions are not exhaustive.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e20","e21","e22","e23"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of arts. 70, 73, 73/1 and 31. An earlier wording may have applied before this date. The federal employment service (FOD WASO, news page on the return-to-work policy from 1 January 2026, read on 24 December 2026) says that the eight-week relapse period and the rule for incapacity during adapted work apply to incapacities that occur from 1 January 2026, and that a period of guaranteed wage already running is not interrupted. The Act of 19 December 2025 itself is not archived, so this first-application rule is not verified in the law."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1a1f621d-3936-4d87-bfbd-9c18ed0e2049

- inputSha256: `18276f3fe0e2f5896a04f7bf6086cad12673763dd4bb68a46ca9cde212ef0e56`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-919e14292599ce4d64ae846b (context), employment-contracts-act-1978-recopy-2026-12/p-47cdaeaaee240bbd957b2d1d (cited), employment-contracts-act-1978-recopy-2026-12/p-c36be5b4828df968126626c8 (cited), employment-contracts-act-1978-recopy-2026-12/p-b64de2e2abb64cbfdcdd3d87 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1a1f621d-3936-4d87-bfbd-9c18ed0e2049","kind":"exception","title":"Blue-collar guaranteed wage not owed again for a relapse within eight weeks, unless days remain or a different illness is certified","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-47cdaeaaee240bbd957b2d1d","quote":"Het in § 1 bedoelde loon is niet opnieuw verschuldigd, wanneer zich een nieuwe arbeidsongeschiktheid voordoet binnen de eerste [7 acht weken]7 die volgen op het einde van de periode van arbeidsongeschiktheid"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-47cdaeaaee240bbd957b2d1d","quote":"1° voor het nog te lopen gedeelte van de periode van (veertien) dagen"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-47cdaeaaee240bbd957b2d1d","quote":"2° wanneer de werkman door middel van een geneeskundig getuigschrift bewijst dat deze nieuwe arbeidsongeschiktheid te wijten is aan een andere ziekte of aan een ander ongeval."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c36be5b4828df968126626c8","quote":"(7)<W 2025-12-19/20, art. 37, 118; Inwerkingtreding : 01-01-2026>"},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c36be5b4828df968126626c8","quote":"<W 2025-12-19/20, art. 37, 118; Inwerkingtreding : 01-01-2026>"}],"actor":{"text":"Employer of a manual worker with a new period of non-occupational incapacity.","evidenceIds":["e1"]},"action":{"text":"Does not owe the article 52 guaranteed wage again for a new incapacity starting within the first eight weeks after the end of an incapacity that gave rise to guaranteed wage.","evidenceIds":["e1"]},"exceptions":[{"text":"Still owed for the remaining part of the fourteen-day period if the first incapacity did not use the full fourteen days.","evidenceIds":["e2"]},{"text":"Still owed if the worker proves by medical certificate that the new incapacity is due to another illness or accident.","evidenceIds":["e3"]}],"timing":[{"text":"Relapse window: first eight weeks after the end of the earlier incapacity; the words 'acht weken' were inserted by the Act of 19 December 2025, art. 37, in force 1 January 2026 per footnote 7.","evidenceIds":["e1","e4"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Article 52, paragraph 2. The archived text does not show the wording replaced in 2026 (the earlier relapse window); incapacities that started before 1 January 2026 may follow the earlier rule. Transitional provisions of the 2025 Act were not read.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Register entry, 10 December 2026: REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) was added because it concerns guaranteed wage of manual workers on a relapse, which is part of the employment and payroll scope of that entry, as for the other propositions on this Act. No claim or quote changed.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e5"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 52. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-228eea22-b377-41e6-b6d4-39a5ade3e5bb

- inputSha256: `ee0a75afd35869e35818e65ec1789afc628c8db60c8b846266445c8c1af20c71`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-738a85d05509270b4cd739b3 (context), employment-contracts-act-1978-recopy-2026-12/p-48ffa781d2b3d3fd16b56aaa (cited), employment-contracts-act-1978-recopy-2026-12/p-467fcdd554cf299c343debc6 (context), employment-contracts-act-1978-recopy-2026-12/p-c306b6652645cb47a4c6b43f (context), employment-contracts-act-1978-recopy-2026-12/p-f95308f099429ce76abbbfe9 (cited), employment-contracts-act-1978-recopy-2026-12/p-5c884887b5315d44bf1efc03 (context), employment-contracts-act-1978-recopy-2026-12/p-afab4b4a0761b5a329647668 (context), employment-contracts-act-1978-recopy-2026-12/p-de9fd65be2fb90befd11ddbb (cited), employment-contracts-act-1978-recopy-2026-12/p-9206c05e2de15eb75ff2a5ee (context), unified-status-act-2013-12-26/p-47141779587a13949be5ac3f (context), unified-status-act-2013-12-26/p-410555a40393beaa1a6aa1c1 (cited), unified-status-act-2013-12-26/p-03bcdd9e4ff062efd4da28e8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-228eea22-b377-41e6-b6d4-39a5ade3e5bb","kind":"exception","title":"Non-compete rules apply to white-collar employees; a national agreement may allow a derogation clause in international or research undertakings","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-48ffa781d2b3d3fd16b56aaa","quote":"De bepalingen van artikel 65 zijn toepasselijk op de arbeidsovereenkomst voor bedienden."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-48ffa781d2b3d3fd16b56aaa","quote":"a) een internationaal activiteitsveld hebben of belangrijke economische, technische of financiële belangen hebben op de internationale markten;"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-48ffa781d2b3d3fd16b56aaa","quote":"b) over een eigen dienst voor onderzoek beschikken."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-48ffa781d2b3d3fd16b56aaa","quote":"Deze afwijkingen geven recht op het betalen van een vergoeding door de werkgever tenzij hij aan de effectieve toepassing van het concurrentiebeding verzaakt."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-48ffa781d2b3d3fd16b56aaa","quote":"In deze ondernemingen kan het afwijkingsbeding worden toegepast op de bedienden die zijn tewerkgesteld aan werken die hen rechtstreeks of onrechtstreeks in staat stellen kennis te verkrijgen van praktijken die eigen zijn aan de onderneming en waarvan het benutten, buiten de onderneming, voor deze laatste nadelig kan zijn."},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-48ffa781d2b3d3fd16b56aaa","quote":"worden afgeweken van het bepaalde in artikel 65"},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-48ffa781d2b3d3fd16b56aaa","quote":"ofwel na deze periode door de werkgever zonder dringende reden"},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"het moet geografisch worden beperkt tot de plaatsen waar de werkman de werkgever werkelijk concurrentie kan aandoen"},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"het mag niet langer lopen dan twaalf maanden vanaf de dag dat de dienstbetrekking een einde heeft genomen"},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-48ffa781d2b3d3fd16b56aaa","quote":"<W 2013-12-26/08, art. 19, 080; Inwerkingtreding : 01-01-2014>"},{"id":"e11","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-de9fd65be2fb90befd11ddbb","quote":"Inwerkingtreding : 1 september 1978"},{"id":"e12","sourceId":"unified-status-act-2013-12-26","passageId":"p-410555a40393beaa1a6aa1c1","quote":"De artikelen 13, 18 tot 20, 22 en 74 zijn van toepassing op de arbeidsovereenkomsten waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf 1 januari 2014."}],"actor":{"text":"Employer of white-collar employees.","evidenceIds":["e1"]},"action":{"text":"Article 65 non-compete rules apply; under a National Labour Council agreement, a derogation clause may depart from the geographic limit (art. 65, § 2, fifth paragraph, 2°), the twelve-month limit (3°) and the rule that the clause has no effect when the contract ends in the first six months or later by the employer without urgent reason.","evidenceIds":["e1","e6","e7","e8","e9"]},"conditions":[{"text":"Undertaking has an international field of activity or important international interests, or its own research department; the employee's work gives access to practices whose use outside would harm the undertaking.","evidenceIds":["e2","e3","e5"]}],"quantities":[{"text":"The derogation gives the employee a right to compensation unless the employer waives the clause.","evidenceIds":["e4"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Article 86. The National Labour Council agreement on the derogation clause (12 February 1970, referred to in art. 65) was not read. Of little relevance to small construction companies.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Register entry, 10 December 2026: REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) was added because it concerns non-compete clauses in employment contracts of white-collar employees, part of the employment and payroll scope of that entry, as for the other propositions on this Act. The action now names the limits of art. 65 that may be departed from, quoted from art. 65 (geographic limit, twelve months) and art. 86 (the no-effect rule also covers dismissal by the employer without urgent reason after six months), and the employee condition is quoted.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e10","e11","e12"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 86, Art. 65. An earlier wording may have applied before this date. The words on the first six months (arts. 18 and 19 of the Act of 26 December 2013) apply only to contracts whose performance, as agreed, starts from 1 January 2014 (art. 112 of that Act)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-23bf0453-8653-4058-b393-280b2ea1fd70

- inputSha256: `74fdee6a014a5906ab1a9b68d209629844f898dd42de686bd2883a6922daaec2`
- dependencyDigests: `{"lk-82ec12e6-02c4-4fa3-9109-c4fef915a7e7": "399add338ae6687ca3c5bc469ef7d78d356a13a5b98186d6cebd545f7e0dd217", "lk-c9ff8169-3b29-4874-bd8d-1ceee0d67c42": "fef037ff367a2847d3f93a4974032f1604421b1d848725a0cf33793790ae74de", "lk-d6e95897-1f31-42c3-99bd-bbf5ae561dfe": "615db575b3fd19736af5cd6817a9a34cc35dc8ac4d532093fff6f5b99e86ff20", "lk-e0ee7ef8-7827-41a5-baa3-666cf6022180": "11b331af9e5b189050876cdeb7a2a9fe3ab80a61e996fda534535c859fbcc47e"}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-25e94b8840417e58ae3334f7 (cited), employment-contracts-act-1978-recopy-2026-12/p-3e9e65a1d5f3dc52f3c5ac84 (cited), employment-contracts-act-1978-recopy-2026-12/p-971537648acec870271398cf (cited), employment-contracts-act-1978-recopy-2026-12/p-e2afb4d9bf3a8d3fc3bc6b72 (context), employment-contracts-act-1978-recopy-2026-12/p-80661a834de5d1381d0c9210 (cited), employment-contracts-act-1978-recopy-2026-12/p-6518e7ffcbf5dd66faa275b1 (context), employment-contracts-act-1978-recopy-2026-12/p-b8186e39b9cebdb0b56a2cce (cited), employment-contracts-act-1978-recopy-2026-12/p-8c20bda94e5e192d46478809 (context), employment-contracts-act-1978-recopy-2026-12/p-3d86d545d956b35cea9d92d8 (context), employment-contracts-act-1978-recopy-2026-12/p-56356583f1d75137596b66b9 (cited), employment-contracts-act-1978-recopy-2026-12/p-dee04390cef311544ff6fd7f (context), employment-contracts-act-1978-recopy-2026-12/p-796512384cb6d4613548a38e (context), employment-contracts-act-1978-recopy-2026-12/p-d566ab74640364c4563b2dd7 (cited), employment-contracts-act-1978-recopy-2026-12/p-22401e8e653174c47d871eb1 (context), employment-contracts-act-1978-recopy-2026-12/p-5dc92cbe5924a21c544a3228 (cited), rva-communications-royal-decree-2011/p-8b3d3ff67afd7f8765687dd0 (context), rva-communications-royal-decree-2011/p-3f6f20f1d4d1cabc6038cdb5 (cited), rva-communications-royal-decree-2011/p-4898a6b9595ce88a1bdb7642 (cited), rva-communications-royal-decree-2011/p-0eddaaf67c2a9466f937f0ee (context)

```json
{"schemaVersion":"1.2.0","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"authorityType":"LEGISLATION","id":"lk-23bf0453-8653-4058-b393-280b2ea1fd70","kind":"obligation","title":"White-collar economic suspension or partial work (undertakings in difficulty; Act of 3 July 1978, art. 77/4, §§ 1 and 4): seven days' posted or individual notice and same-day electronic communication of the notice to the RVA, repeated whenever the suspension days are increased or partial work becomes full suspension","evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3e9e65a1d5f3dc52f3c5ac84","quote":"Bij gebrek aan werk, wegens economische oorzaken, mag de uitvoering van de overeenkomst geheel worden geschorst of kan een regeling van gedeeltelijke arbeid met ten minste twee arbeidsdagen per week worden ingevoerd."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3e9e65a1d5f3dc52f3c5ac84","quote":"mits kennisgeving wordt gedaan door aanplakking op een goed zichtbare plaats in de lokalen van de onderneming, ten minste zeven dagen vooraf, de dag van aanplakking niet inbegrepen."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3e9e65a1d5f3dc52f3c5ac84","quote":"2° het aantal schorsingsdagen en de data waarop de uitvoering van de overeenkomst voor elke bediende geschorst zal zijn;"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3e9e65a1d5f3dc52f3c5ac84","quote":"De aanplakking kan worden vervangen door een geschreven kennisgeving aan iedere bediende van wie de uitvoering van de overeenkomst wordt geschorst, ten minste zeven dagen vooraf, de dag van de kennisgeving niet inbegrepen."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3e9e65a1d5f3dc52f3c5ac84","quote":"Mededeling van de aanplakking of van de individuele kennisgeving wordt de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever aan de Rijksdienst voor Arbeidsvoorziening verzonden op elektronische wijze"},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3e9e65a1d5f3dc52f3c5ac84","quote":"Telkens als de werkgever het oorspronkelijk voorziene aantal schorsingsdagen verhoogt of van een regeling van gedeeltelijke arbeid overgaat naar een volledige schorsing van de uitvoering van de overeenkomst, is hij verplicht de bepalingen van § 1 van dit artikel na te leven."},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3e9e65a1d5f3dc52f3c5ac84","quote":"1° naam, voornamen en gemeente van de woonplaats van de bedienden van wie de uitvoering van de overeenkomst wordt geschorst;"},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3e9e65a1d5f3dc52f3c5ac84","quote":"3° de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan, en de datum waarop die schorsing of die regeling een einde zal nemen;"},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-80661a834de5d1381d0c9210","quote":"De werkgever waarvan de onderneming voldoet aan één van de voorwaarden bedoeld in artikel 77/1, § 4, en die gebonden is door een collectieve arbeidsovereenkomst of een ondernemingsplan bedoeld in afdeling 1 van dit hoofdstuk, kan gebruik maken van de bepalingen van deze afdeling."},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-b8186e39b9cebdb0b56a2cce","quote":"De toepassing van de regeling voorzien in dit hoofdstuk is evenwel beperkt tot de ondernemingen in moeilijkheden bedoeld in § 4 die gebonden zijn door :"},{"id":"e11","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-25e94b8840417e58ae3334f7","quote":"Ten minste veertien dagen voordat hij artikel 77/4 kan toepassen, moet de werkgever een formulier, overeenkomstig het model vastgelegd door de Minister bevoegd voor Werk, bij aangetekend schrijven ter kennis geven aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is, waarbij hij bewijst dat hij aan de voorwaarden voorzien in artikel 77/1 voldoet."},{"id":"e12","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3e9e65a1d5f3dc52f3c5ac84","quote":"De verbintenis van de werkgever om de bepalingen van artikel 30quinquies, tweede lid, na te leven."},{"id":"e13","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3e9e65a1d5f3dc52f3c5ac84","quote":"Die kennisgeving moet de in het derde lid, 2° [5 , 3° en 4°]5, bedoelde vermeldingen aangeven."},{"id":"e14","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-56356583f1d75137596b66b9","quote":"Het gebrek aan werk bedoeld in het eerste lid moet onafhankelijk zijn van de wil van de werkgever, wat niet het geval is wanneer hij het werk, dat normaal had moeten worden verricht door de werknemers tijdens de duur van de schorsing van de uitvoering van hun arbeidsovereenkomst, uitbesteedt aan derden."},{"id":"e15","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d566ab74640364c4563b2dd7","quote":"kunnen worden ingevoerd voor de periodes voorzien in de in afdeling 1 bedoelde collectieve arbeidsovereenkomsten of ondernemingsplan en dit voor maximaal respectievelijk zestien of zesentwintig kalenderweken per kalenderjaar."},{"id":"e16","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d566ab74640364c4563b2dd7","quote":"Elke kennisgeving moet betrekking hebben op één kalenderweek of meerdere kalenderweken in geval het gaat om een regeling van volledige schorsing van de uitvoering van de overeenkomst of om een regeling van gedeeltelijke arbeid met ten minste twee arbeidsdagen per week."},{"id":"e17","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5dc92cbe5924a21c544a3228","quote":"De uitvoering van de overeenkomst kan bij toepassing van artikel 77/4 maar worden geschorst, wanneer de bediende al zijn volledige dagen inhaalrust waarop hij recht heeft"},{"id":"e18","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-b8186e39b9cebdb0b56a2cce","quote":"Dit hoofdstuk is van toepassing op de bedienden en de werkgevers die onder het toepassingsgebied vallen van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités."},{"id":"e19","sourceId":"rva-communications-royal-decree-2011","passageId":"p-3f6f20f1d4d1cabc6038cdb5","quote":"77/4, § 1, vijfde lid, en § 1/1, eerste lid,]2 van de voornoemde wet van 3 juli 1978, wordt verricht gebruik makend van het daartoe door het beheerscomité van de Rijksdienst voor Arbeidsvoorziening vastgestelde elektronisch adres"},{"id":"e20","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4898a6b9595ce88a1bdb7642","quote":"De mededelingen op elektronische wijze bedoeld in artikel 2, eerste lid, mogen worden vervangen door een mededeling bij een ter post aangetekende brief die verzonden wordt aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is, in de hierna vermelde gevallen :"},{"id":"e21","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-971537648acec870271398cf","quote":"(1)<Ingevoegd bij W 2011-04-12/05, art. 21, 071; Inwerkingtreding : 01-01-2012>"},{"id":"e22","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-971537648acec870271398cf","quote":"(5)<W 2018-01-15/02, art. 10, 086; Inwerkingtreding : 15-02-2018>"},{"id":"e23","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-b8186e39b9cebdb0b56a2cce","quote":"voor de ondernemingen met een vakbondsafvaardiging, een collectieve arbeidsovereenkomst gesloten op het niveau van de onderneming."},{"id":"e24","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-b8186e39b9cebdb0b56a2cce","quote":"kan de werkgever de regeling bedoeld in dit hoofdstuk vooralsnog toepassen voor zover hij gebonden is door een ondernemingsplan bedoeld in dit artikel, dat is goedgekeurd overeenkomstig de procedure voorzien in"},{"id":"e25","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-b8186e39b9cebdb0b56a2cce","quote":"voor de ondernemingen zonder vakbondsafvaardiging, een collectieve arbeidsovereenkomst."},{"id":"e26","sourceId":"rva-communications-royal-decree-2011","passageId":"p-3f6f20f1d4d1cabc6038cdb5","quote":"(2)<KB 2016-07-12/03, art. 5, 004; Inwerkingtreding : 01-08-2016>"}],"actor":{"text":"Employer within the scope of the Act of 5 December 1968 whose undertaking is in difficulty (art. 77/1, § 4) and is bound by a collective agreement or approved company plan under art. 77/1, § 2, and that applies economic suspension or partial work to white-collar employees under art. 77/4.","evidenceIds":["e18","e10","e9","e1"]},"action":{"text":"Gives notice by posting in the premises, or by individual written notice to each employee concerned, and sends the notice to the RVA electronically on the same day; repeats the § 1 formalities whenever the number of suspension days is increased or partial work becomes full suspension.","evidenceIds":["e2","e4","e5","e6"]},"conditions":[{"text":"Lack of work for economic causes; full suspension or partial work with at least two working days a week.","evidenceIds":["e1"]},{"text":"Scope: the chapter of arts. 77/1 to 77/8 applies to white-collar employees and employers within the scope of the Act of 5 December 1968, and only to undertakings in difficulty (art. 77/1, § 4) bound by (1°) a sector collective agreement concluded in the joint committee and filed, or, failing one: (2°) where there is a union delegation, a company-level collective agreement, or, if two weeks of negotiation started by formal invitation of the union delegation bring no result, a company plan approved under art. 77/1, § 3; (3°) where there is no union delegation, a company plan approved under § 3; or (4°) where there is no union delegation, a collective agreement (art. 77/1, § 2; art. 77/2). An employer that does not meet these conditions cannot suspend white-collar contracts under art. 77/4 by giving this notice.","evidenceIds":["e18","e10","e23","e24","e25","e9"]},{"text":"Prior filing: at least fourteen days before art. 77/4 can be applied, the employer sends by registered letter to the RVA unemployment office the form proving the art. 77/1 conditions (art. 77/3). This is a separate prior filing, not the seven-day notice.","evidenceIds":["e11"]},{"text":"Posted notice states the employees concerned (name, first names, municipality of residence), number and dates of suspension days per employee, start and end dates, and the employer's commitment to comply with art. 30quinquies, second paragraph (the lack of work must be independent of the employer's will, which it is not where the employer outsources to third parties the work the suspended employees would normally do); an individual notice states items 2°, 3° and 4°, not the identification of item 1°.","evidenceIds":["e7","e3","e8","e12","e13","e14"]},{"text":"Each notice covers one or more whole calendar weeks (art. 77/7, second paragraph).","evidenceIds":["e16"]},{"text":"Channel of the RVA communication: the electronic address and RVA form under art. 2 of the royal decree of 14 November 2011, which names art. 77/4, § 1, fifth paragraph; a registered letter (or fax) may replace it in the cases of art. 3 of that decree.","evidenceIds":["e5","e19","e20"]},{"text":"Suspension under art. 77/4 is possible only once the employee has been granted all full catch-up rest days due (art. 77/5, § 1).","evidenceIds":["e17"]}],"timing":[{"text":"At least seven days in advance, the day of posting or notice not included.","evidenceIds":["e2","e4"]},{"text":"Electronic communication to the RVA on the day of posting or individual notice.","evidenceIds":["e5"]},{"text":"Art. 77/4 in force since 1 January 2012 (Act of 12 April 2011); the art. 30quinquies commitment (item 4°) since 15 February 2018 (Act of 15 January 2018).","evidenceIds":["e21","e22","e12"]}],"quantities":[{"text":"Full suspension and partial work only within the periods of the collective agreement or company plan, and at most sixteen and twenty-six calendar weeks per calendar year respectively (art. 77/7).","evidenceIds":["e15"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Article 77/4 §§ 1 and 4, read with arts. 77/1 to 77/3, 77/5 and 77/7 and art. 30quinquies in the archived consolidated Act. The posted notice contains personal data of employees; Flie should not publish it beyond what the law requires. The combination rule of art. 77/7 (two weeks of partial work equal one week of full suspension), art. 77/5, § 2 (postponement while average working time is exceeded) and the sanctions of art. 77/4, § 6 (record lk-e723b887) are in their own records.","The RVA form, its instructions and the content of the applicable collective agreement or company plan are not archived here (unknown). No executable rule; empty collections do not imply absence.","Consequence: an employer that does not comply with the § 1 notice formalities owes the white-collar employee normal wages for seven days from the first day of actual suspension (art. 77/4, § 6, first paragraph; held with the other wage sanctions in lk-e723b887-29ed-403b-a23e-b5db1349fd5f). The same-day communication of the economic causes to the works council or union delegation (§ 2) is held in lk-68e8d040-21b7-464c-b9c0-e6c40f7a9f58; the monthly report of the first actual day of suspension (§ 1/1) in lk-d3ce7f2e-784b-4c65-9126-5a303469df53. Amendments to the Act of 3 July 1978 after the archived Justel consolidation were not checked.","History: the LR5 improvements of 16 December 2026 recorded in lk-dddd6e0b-0229-4550-b9a4-4a9eab49c802 (scope and prerequisites added; DEPENDS_ON retargeted to lk-d6e95897-1f31-42c3-99bd-bbf5ae561dfe and the art. 77/1, § 2 cascade restated) are carried over unchanged.","LR5 improvement 2026-12-16: split from lk-dddd6e0b-0229-4550-b9a4-4a9eab49c802, which joined the art. 77/4, § 1 notice and RVA communication with the separate § 2 communication of the economic causes to the works council or union delegation (different paragraph, addressee and content; the normal-wage sanction of § 6, first paragraph attaches only to the § 1 notice formalities and § 4 repeats only § 1). This record holds only the § 1 notice and RVA communication and the § 4 repeat duty. Quotations re-checked against the archived Justel text of art. 77/4.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from rva-communications-royal-decree-2011 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."],"relationships":[{"type":"SPLIT_FROM","target":"lk-dddd6e0b-0229-4550-b9a4-4a9eab49c802","evidenceIds":["e2","e5"],"note":"Atomic successor: art. 77/4, § 1 notice and same-day RVA communication, with the § 4 repeat duty."},{"type":"DEPENDS_ON","target":"lk-d6e95897-1f31-42c3-99bd-bbf5ae561dfe","evidenceIds":["e9","e10"],"note":"Arts. 77/1, §§ 1-2 and 77/2: the regime is available only to undertakings in difficulty bound by one of the instruments of the art. 77/1, § 2 cascade (target record)."},{"type":"DEPENDS_ON","target":"lk-e0ee7ef8-7827-41a5-baa3-666cf6022180","evidenceIds":["e11"],"note":"Art. 77/3: registered notice to the RVA at least fourteen days before art. 77/4 can be applied (target record)."},{"type":"DEPENDS_ON","target":"lk-c9ff8169-3b29-4874-bd8d-1ceee0d67c42","evidenceIds":["e15","e16"],"note":"Art. 77/7: periods, caps and whole-calendar-week notices (target record)."},{"type":"DEPENDS_ON","target":"lk-82ec12e6-02c4-4fa3-9109-c4fef915a7e7","evidenceIds":["e17"],"note":"Art. 77/5: suspension only after full catch-up rest days are granted (target record)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-02-15","evidenceIds":["e22","e21","e26"],"note":"Art. 77/4, § 1, of the Act of 3 July 1978: the commitment in item 4 comes from art. 10 of the Act of 15 January 2018, in force 15 February 2018. That is the latest start among the parts stated. The rest of art. 77/4 applies from 1 January 2012 and the RVA channel names it from 1 August 2016. The criteria of art. 77/1, § 4, to which the record only refers, changed later (last on 3 December 2023)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3347dd9d-76b7-46d3-98c8-9c95c2d5478c

- inputSha256: `3261a642d486bb63cc4dc1eb0197f0ff0a02b103f8b335507d2daa6d82bff172`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-56356583f1d75137596b66b9 (context), employment-contracts-act-1978-recopy-2026-12/p-dee04390cef311544ff6fd7f (cited), employment-contracts-act-1978-recopy-2026-12/p-2cf9ecffb008376d058bd630 (cited), employment-contracts-act-1978-recopy-2026-12/p-fa9c5ab55e537e8e426b61a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3347dd9d-76b7-46d3-98c8-9c95c2d5478c","kind":"obligation","title":"Foster-parent leave for long-term placements: at most six weeks per foster parent plus extra weeks recorded separately, written notice one month ahead, start within twelve months and protection against dismissal (Employment Contracts Act, art. 30sexies, since 1 January 2019)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-dee04390cef311544ff6fd7f","quote":"eenmalig recht op pleegouderverlof gedurende een aaneengesloten periode van maximum zes weken."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-dee04390cef311544ff6fd7f","quote":"moet dit verlof een aanvang nemen binnen twaalf maanden volgend op de inschrijving van het kind"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-dee04390cef311544ff6fd7f","quote":"dient zijn werkgever ten minste één maand vóór de opname van het verlof hiervan schriftelijk op de hoogte te brengen."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-2cf9ecffb008376d058bd630","quote":"moet de werkgever aan de werknemer een forfaitaire vergoeding betalen gelijk aan het loon voor drie maanden"},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-2cf9ecffb008376d058bd630","quote":"pleegzorg waarvan bij aanvang duidelijk is dat het kind voor minstens zes maanden in hetzelfde pleeggezin bij dezelfde pleegouder of dezelfde pleegouders zal verblijven."},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-dee04390cef311544ff6fd7f","quote":"dient het verlof ten minste een week of een veelvoud van een week te bedragen."},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-dee04390cef311544ff6fd7f","quote":"De maximumduur van het pleegouderverlof wordt verdubbeld wanneer het kind getroffen is door een lichamelijke of geestelijke ongeschiktheid van ten minste 66 pct of een aandoening heeft die tot gevolg heeft dat ten minste 4 punten toegekend worden in pijler 1 van de medisch-sociale schaal"},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-dee04390cef311544ff6fd7f","quote":"tenminste 9 punten toegekend worden in de drie pijlers samen van de medisch-sociale schaal"},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-dee04390cef311544ff6fd7f","quote":"De maximumduur van het pleegouderverlof wordt met twee weken per pleegouder verlengd ingeval van gelijktijdig onthaal van meerdere minderjarige kinderen naar aanleiding van een plaatsing in het kader van langdurige pleegzorg."},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-dee04390cef311544ff6fd7f","quote":"Deze termijn kan in overeenstemming tussen de werkgever en de werknemer worden ingekort."},{"id":"e11","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-dee04390cef311544ff6fd7f","quote":"De kennisgeving gebeurt door middel van een aangetekend schrijven of door overhandiging van een geschrift, waarvan het duplicaat voor ontvangst wordt ondertekend door de werkgever. De kennisgeving dient de begin- en einddatum van het pleegouderverlof te vermelden."},{"id":"e12","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-dee04390cef311544ff6fd7f","quote":"aan de werkgever de documenten te verstrekken ter staving van de gebeurtenis die het recht op pleegouderverlof doet ontstaan."},{"id":"e13","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-dee04390cef311544ff6fd7f","quote":"De werkgever mag geen handeling stellen die ertoe strekt eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer die gebruik maakt van zijn recht op pleegouderverlof gedurende een periode die ingaat twee maanden vóór de opname van dit verlof en eindigt één"},{"id":"e14","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-dee04390cef311544ff6fd7f","quote":"één maand na het einde ervan, behalve om redenen die vreemd zijn aan de opname van het pleegouderverlof."},{"id":"e15","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-2cf9ecffb008376d058bd630","quote":"De werkgever dient te bewijzen dat zulke redenen voorhanden zijn."},{"id":"e16","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-2cf9ecffb008376d058bd630","quote":"Deze vergoeding mag evenwel niet worden samen genoten met andere vergoedingen die zijn bepaald in het kader van een bijzondere beschermingsprocedure tegen ontslag."},{"id":"e17","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-2cf9ecffb008376d058bd630","quote":"(1)<Ingevoegd bij W 2018-09-06/12, art. 3, 092; Inwerkingtreding : 01-01-2019>"}],"actor":{"text":"Employee appointed foster parent who takes in a minor child in long-term foster care.","evidenceIds":["e1","e5"]},"action":{"text":"Has a one-off right to continuous foster-parent leave, notifying the employer in writing at least one month ahead (shorter by agreement) by registered letter or a signed duplicate stating start and end dates, and handing over supporting documents by the start of the leave; the employer may not end the contract unilaterally from two months before until one month after the leave except for reasons unrelated to it.","evidenceIds":["e1","e3","e10","e11","e12","e13","e14"]},"conditions":[{"text":"Notice at least one month before the leave, in writing by registered letter or by a document whose duplicate the employer signs for receipt, stating the leave's start and end dates; the employer and employee may agree a shorter notice period.","evidenceIds":["e3","e10","e11"]},{"text":"The employee hands the employer the documents supporting the event that gives rise to the leave at the latest when the leave starts.","evidenceIds":["e12"]},{"text":"Dismissal protection: from two months before the leave is taken until one month after it ends, the employer may not act to end the contract unilaterally, except for reasons unrelated to taking the leave; the employer must prove such reasons.","evidenceIds":["e13","e14","e15"]}],"exceptions":[{"text":"Dismissal for reasons unrelated to taking the foster-parent leave is not barred; the employer bears the burden of proving those reasons.","evidenceIds":["e14","e15"]}],"timing":[{"text":"Start within twelve months after the child's registration.","evidenceIds":["e2"]}],"quantities":[{"text":"Base: at most six weeks per foster parent, one continuous period; a shorter leave is one week or a multiple of a week. The extra weeks for the foster parents together are recorded separately: four until 31 December 2026 (lk-7e37c98a-899f-4462-9bde-b587c569701d), five from 1 January 2027 (lk-4c06d796-0254-4961-ada3-8b56c0ed504f).","evidenceIds":["e1","e6"]},{"text":"The maximum duration is doubled for a child with a physical or mental incapacity of at least 66% or a condition scoring at least 4 points in pillar 1, or at least 9 points over the three pillars, of the child-benefit medical-social scale.","evidenceIds":["e7","e8"]},{"text":"The maximum duration is extended by two weeks per foster parent when several minor children are taken in at the same time under long-term foster placement.","evidenceIds":["e9"]},{"text":"Lump sum for a dismissal in breach of the protection: three months' pay, in addition to any notice indemnity, not combined with indemnities of another special dismissal-protection procedure.","evidenceIds":["e4","e16"]},{"text":"Long-term foster care means a placement where it is clear at the outset that the child will stay at least six months in the same foster family with the same foster parent or parents.","evidenceIds":["e5"]}],"limitations":["Read in the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts, updated to 15 June 2026; later amendments and implementing royal decrees were not checked.","During the leave the employee receives a health-insurance benefit set by royal decree, and the King may keep the right to wages at the employer's expense for a part (§ 3); this is not stated as a claim here. The King may also set another starting point for the twelve months (§ 2).","Split on 25 December 2026 from lk-ec9b74cb-750b-47e4-bab8-a5a86df4da33; this record states only the rules of the leave apart from the number of extra weeks.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e17"],"note":"Art. 30sexies was inserted by the Act of 6 September 2018, in force on 1 January 2019; the archived text shows no later amendment."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-ec9b74cb-750b-47e4-bab8-a5a86df4da33","evidenceIds":["e1"],"note":"Successor for the rules of the leave apart from the number of extra weeks."}]}
```

## lk-34226886-e6d5-4ec7-bbdb-fc7ab95d92ac

- inputSha256: `0c19c62dd27d2a9f1e34a183c797a83abea53278f25bb97765e1094fe6c96786`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-1f9b13dc7d9fba9deffcaef5 (context), employment-contracts-act-1978-recopy-2026-12/p-24cc75b0a494051994f30f12 (cited), employment-contracts-act-1978-recopy-2026-12/p-e882fa7a412059bcaf4a9a7e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-34226886-e6d5-4ec7-bbdb-fc7ab95d92ac","kind":"obligation","title":"Adoption leave: four extra weeks for requests and leave from 1 January 2025 to 31 December 2026, on top of the maximum of six weeks per adoptive parent (Employment Contracts Act, art. 30ter, § 1)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-24cc75b0a494051994f30f12","quote":"recht op een adoptieverlof gedurende een aaneengesloten periode van maximum zes weken"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-24cc75b0a494051994f30f12","quote":"met vijf weken vanaf 1 januari 2027."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-24cc75b0a494051994f30f12","quote":"Het adoptieverlof van zes weken per adoptieouder wordt als volgt opgetrokken voor de adoptieouder of voor beide adoptieouders samen :\n1° met één week vanaf 1 januari 2019;\n2° met twee weken vanaf 1 januari 2021;\n3° met drie weken vanaf 1 januari 2023;\n4° met vier weken vanaf 1 januari 2025;\n5° met vijf weken vanaf 1 januari 2027."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-24cc75b0a494051994f30f12","quote":"Het tweede lid is enkel van toepassing op aanvragen gebeurd overeenkomstig paragraaf 3 vanaf de inwerkingtreding van de betrokken optrekking en voor zover het adoptieverlof ten vroegste aanvangt vanaf diezelfde datum van inwerkingtreding."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-24cc75b0a494051994f30f12","quote":"De Koning kan een vroegere datum van inwerkingtreding vastleggen voor het recht op de bijkomende weken"},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-24cc75b0a494051994f30f12","quote":"rekening wordt gehouden met het recht op adoptieverlof van de andere adoptieouder bedoeld in artikel 18bis, § 2, van het koninklijk besluit nr. 38 van 27 juli 1967"},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-24cc75b0a494051994f30f12","quote":"met vier weken vanaf 1 januari 2025;"},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-24cc75b0a494051994f30f12","quote":"In geval van twee adoptieouders worden de bijkomende weken bedoeld in het tweede lid onderling tussen hen verdeeld"},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-24cc75b0a494051994f30f12","quote":"De Koning kan bepalen op welke wijze de werknemer hiervan het bewijs levert."}],"actor":{"text":"Employee welcoming a minor child through adoption.","evidenceIds":["e1"]},"action":{"text":"Has a right to four extra weeks of adoption leave on top of the maximum of six weeks per adoptive parent. The four weeks are for the adoptive parent or for both adoptive parents together.","evidenceIds":["e1","e7","e3"]},"conditions":[{"text":"The request to the employer (art. 30ter, § 3) is made on or after 1 January 2025 and the leave starts on or after that date.","evidenceIds":["e7","e3","e4"]},{"text":"With two adoptive parents the extra weeks are divided between them, taking into account, where applicable, the leave of a self-employed co-parent under art. 18bis of royal decree no. 38 of 27 July 1967. The King may set how this is proved.","evidenceIds":["e8","e6","e9"]}],"exceptions":[{"text":"The King may set an earlier starting date for the second to fifth extra week.","evidenceIds":["e5"]}],"timing":[{"text":"The four weeks apply until the fifth extra week starts on 1 January 2027 (lk-d8b37195-10c2-4f59-8811-711cb7d0f863). A leave requested or started before 1 January 2027 does not get the fifth week, so a leave requested in 2026 that starts in 2027 keeps four extra weeks.","evidenceIds":["e7","e3","e2","e4"]},{"text":"Earlier steps: one extra week from 1 January 2019, two from 1 January 2021 and three from 1 January 2023, each under the same condition on the request and the start of the leave.","evidenceIds":["e3","e4"]}],"quantities":[{"text":"Four extra weeks, once for both adoptive parents together.","evidenceIds":["e7","e3","e8","e6","e9"]}],"limitations":["Read in the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts, updated to 15 June 2026; later amendments and implementing royal decrees were not checked.","Whether a royal decree set an earlier starting date for one of the extra weeks was not checked.","The basic six weeks, doubling for a child with a disability, extra weeks for several children, notice, benefit and protection against dismissal are in lk-5b514011-09c9-4b8e-8e58-e2212c7bf322.","Split on 25 December 2026 from lk-2faf3176-51fd-49de-aea1-860f1411fcf1; this record states only the four extra weeks (1 January 2025 to 31 December 2026).","Research proposition, not validated; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e7","e3"],"note":"art. 30ter, § 1, second paragraph, 4°."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e2"],"note":"Exclusive: from 1 January 2027 the increase is five weeks."},"transitional":[{"text":"A leave requested or started before 1 January 2027 keeps four extra weeks, also for the part of the leave after that day.","evidenceIds":["e2","e4"]}],"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-2faf3176-51fd-49de-aea1-860f1411fcf1","evidenceIds":["e7"],"note":"Successor for the four extra weeks (1 January 2025 to 31 December 2026)."}]}
```

## lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb

- inputSha256: `ca7b91f6c67490510acbcb3026a96d904cff5a2081d8a8274768754c82b6c790`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-e0939b533a03a3e41ab1caf9 (context), employment-contracts-act-1978-recopy-2026-12/p-3f8f1312406a9590e3564e0a (cited), employment-contracts-act-1978-recopy-2026-12/p-6a6e3656004858526df9ce7c (context), employment-rate-outplacement-act-2001-09-05/p-26d8645c61a151589361c500 (context), employment-rate-outplacement-act-2001-09-05/p-fe8540e0ece8047cbe237769 (cited), employment-rate-outplacement-act-2001-09-05/p-ea64daa6cc8e1070b359d99f (context), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-3ded8916a024bcddd03c9fd6 (context), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-0b878b415bae24256ef2479b (cited), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-dd6d9f4f925924ef38ada47a (context), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-866bc7abacc2acd323f1d8af (context), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-41f78b25fbc12f2017e5e2d7 (cited), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-539e1c2df114f347df85d533 (context), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-1eb2a3c6dc9aa0f6ae1c7595 (context), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-06db199d5746754c256112d9 (cited), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-1c22162b047433d3c85d1c9f (cited), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-009f716ae960c5abc928a8c5 (context), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-cee405e355afe2724b130933 (cited), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-756ad077f3e3ea466692ed3e (context), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-a270bfe29fb49d05465928cd (cited), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-fe3f18ff4737f949c64ade3a (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-17033e0032462715d4293e1c (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b6ca515416c651065e621c86 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-0ebf6cebaec868fc0a59dfe9 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b9fb6dfb444d47445cce1e82 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-34f784e3a90d957b73674d61 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-0501b979864c994a65b40cda (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c7eab7fa81c14d1aa65787b9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb","kind":"obligation","title":"During notice the worker may be absent with pay to seek a new job: one day a week in the last 26 weeks, half a day before; outplacement hours count towards it","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3f8f1312406a9590e3564e0a","quote":"Tijdens de opzeggingstermijn mag de werknemer, binnen de grenzen bepaald in de paragrafen 2 tot 4, met behoud van loon van het werk wegblijven om een nieuwe dienstbetrekking te zoeken."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3f8f1312406a9590e3564e0a","quote":"Tijdens de laatste zesentwintig weken van de opzeggingstermijn mag de werknemer van dit recht om van het werk afwezig te zijn een- of tweemaal per week gebruik maken mits de duur van deze afwezigheid in totaal niet meer dan een arbeidsdag per week bedraagt."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3f8f1312406a9590e3564e0a","quote":"in verhouding tot de duur van zijn arbeidsprestaties."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3f8f1312406a9590e3564e0a","quote":"Tijdens de voorafgaande periode mag hij slechts één halve dag per week afwezig zijn."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3f8f1312406a9590e3564e0a","quote":"tijdens de volledige duur van de opzeggingstermijn een- of tweemaal per week van het werk afwezig zijn mits de duur van deze afwezigheid in totaal niet meer dan een arbeidsdag per week bedraagt."},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3f8f1312406a9590e3564e0a","quote":"<W 2013-12-26/08, art. 16, 080; Inwerkingtreding : 01-01-2014>"},{"id":"e7","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-fe8540e0ece8047cbe237769","quote":"van minstens 30 weken, heeft de werknemer recht op een ontslagpakket bestaande uit :"},{"id":"e8","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-fe8540e0ece8047cbe237769","quote":"De tijd die wordt besteed aan deze outplacementbegeleiding wordt aangerekend op de tijd gedurende dewelke de werknemer met behoud van loon van het werk mag wegblijven om een nieuwe dienstbetrekking te zoeken krachtens artikel 41 van voormelde wet van 3 juli 1978;"},{"id":"e9","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-fe8540e0ece8047cbe237769","quote":"een outplacementbegeleiding van 60 uren."},{"id":"e10","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-0b878b415bae24256ef2479b","quote":"waarop het ontslag is gegeven en die geniet van een opzegtermijn of"},{"id":"e11","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-0b878b415bae24256ef2479b","quote":"een compenserende opzegvergoeding van minder dan 30 weken, heeft"},{"id":"e12","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-0b878b415bae24256ef2479b","quote":"beëindigd en die de leeftijd van 45 jaar heeft bereikt op het moment"},{"id":"e13","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-0b878b415bae24256ef2479b","quote":"40 jaar heeft bereikt, die geniet van een opzegtermijn of een compen-"},{"id":"e14","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-0b878b415bae24256ef2479b","quote":"de categorie I en IA."},{"id":"e15","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-41f78b25fbc12f2017e5e2d7","quote":"Art. 15. Wanneer de begeleiding plaatsvindt tijdens de opzegging-"},{"id":"e16","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-41f78b25fbc12f2017e5e2d7","quote":"stermijn worden vanaf het begin van de begeleiding de afwezigheids-"},{"id":"e17","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-41f78b25fbc12f2017e5e2d7","quote":"arbeidsovereenkomsten, om een nieuwe betrekking te zoeken vermin-"},{"id":"e18","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-41f78b25fbc12f2017e5e2d7","quote":"derd met de uren van begeleiding ten belope van, naargelang het geval,"},{"id":"e19","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-41f78b25fbc12f2017e5e2d7","quote":"een halve arbeidsdag of een arbeidsdag per week."},{"id":"e20","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-06db199d5746754c256112d9","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e21","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-1c22162b047433d3c85d1c9f","quote":"Gegeven te Brussel, 1 september 2024."},{"id":"e22","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-cee405e355afe2724b130933","quote":"BELGISCH STAATSBLAD — 09.10.2024 — MONITEUR BELGE 118677"},{"id":"e23","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-a270bfe29fb49d05465928cd","quote":"die wordt besteed aan deze outplacementbegeleiding wordt aangere-"},{"id":"e24","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-a270bfe29fb49d05465928cd","quote":"kend op de tijd gedurende dewelke de arbeider met behoud van loon"},{"id":"e25","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-b6ca515416c651065e621c86","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2023 en verstrijkt op 31 december 2026."},{"id":"e26","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-34f784e3a90d957b73674d61","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 5 februari 2026"},{"id":"e27","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-b9fb6dfb444d47445cce1e82","quote":"27 AUGUSTUS 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard"}],"actor":{"text":"Employee serving a notice period.","evidenceIds":["e1"]},"action":{"text":"May be absent with pay to seek a new job within the limits; outplacement hours count towards that absence as stated in the exceptions.","evidenceIds":["e1","e2","e8"]},"conditions":[{"text":"Part-time workers pro rata.","evidenceIds":["e3"]}],"exceptions":[{"text":"Outplacement, notice of at least 30 weeks given by the employer: the 60 hours of guidance are not extra paid absence. The time spent on them is charged against the paid absence of art. 41 (art. 11/6, § 1, 1°, of the Act of 5 September 2001).","evidenceIds":["e7","e8","e9"]},{"text":"PC 124 manual workers with sectoral outplacement through Constructiv: the same charging applies with notice of at least 30 weeks (art. 17 of the PC 124 agreement of 14 September 2023, 183902/CO/124). It also applies with shorter notice, for the workers whom that agreement gives guidance (from age 45, or from age 40 in wage categories I and IA, among others): from the start of the guidance the art. 41 absence is reduced by the guidance hours, by up to half a working day or one working day a week as the case may be (art. 15). The agreement was made generally binding by the royal decree of 1 September 2024 (Belgian Official Gazette of 9 October 2024); the agreement of 5 February 2026, made generally binding by the royal decree of 27 August 2026, sets its end at 31 December 2026.","evidenceIds":["e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21","e22","e23","e24","e25","e26","e27"]}],"quantities":[{"text":"Last 26 weeks: once or twice a week, max one working day a week; before that, half a day a week; with outplacement guidance under chapter V of the Act of 5 September 2001, max one working day a week for the whole notice, and the time spent on the guidance is charged against that absence as stated in the exceptions.","evidenceIds":["e2","e4","e5","e8","e17","e18","e19"]}],"limitations":["Research package rq-c40633f1c74f5c00fb08d289bf0d25dd; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted.","Absence type for time records and payroll mapping; not a computed rule.","No executable rule; empty collections do not imply absence.","The quotations e4 and e5 support the half day before the last 26 weeks and the outplacement rule of art. 41, § 3.","For notice of less than 30 weeks outside the sectoral outplacement of PC 124, the worker's position during the guidance is set by an agreement of the National Labour Council (art. 14 of the Act of 5 September 2001; agreement no. 82), which is not archived; whether guidance hours are charged against the absence there must be checked in that agreement. No PC 124 rule after 31 December 2026 was found in the archive.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e6"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 41. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa

- inputSha256: `5a236640fce233cd47b24a79b308fae244cd47ba86fe5be226a3d7a5ef0b65b9`
- dependencyDigests: `{"lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06": "1aaffe0a738485c5614bdd9568462aa82e4dbd452a02013315b1e542136f4f5f"}`
- passages: fire-safety-royal-decree-1994/p-78eef66e950c559626319777 (context), fire-safety-royal-decree-1994/p-c9132d78cf8069fe6fb3f442 (cited), fire-safety-royal-decree-1994/p-8ae280be87ceb59a7c68ba7c (cited), fire-safety-royal-decree-1994/p-b9dca0cac0892553208bed84 (context), fire-safety-royal-decree-1994/p-3263ada213a4e01118f846d1 (cited), fire-safety-royal-decree-1994/p-2b875e301a928e0600cc0a97 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (cited), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context), wellbeing-at-work-code-2017/p-e14b90b72250d85a6888a348 (context), wellbeing-at-work-code-2017/p-9731886e2fcce40d31195b68 (cited), wellbeing-at-work-code-2017/p-116dacb7c4db61b2bed3cfbe (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa","kind":"obligation","title":"Building without workplaces: the building manager keeps the test and leak-tightness reports of liquid fuel storage rooms available to inspectors (annex 7 point 4.6.2)","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-c9132d78cf8069fe6fb3f442","quote":"Deze voorschriften gelden ook voor brandstofopslagruimtes in gebouwen waar geen arbeidsplaatsen zijn, mits volgende wijzigingen:"},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-c9132d78cf8069fe6fb3f442","quote":"- de beheerder van het gebouw houdt de verslagen van de beproevingen en dichtheidsonderzoeken ter beschikking van de met het toezicht belaste ambtenaren."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-c9132d78cf8069fe6fb3f442","quote":"Voor brandstofopslagruimtes gelden de voorschriften van titel 5 \"Opslagplaatsen voor ontvlambare vloeistoffen\" van boek III van de codex over het welzijn op het werk."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend vóór 1 juli 2022, gelden de volgende afwijkende bepalingen:"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"- Punten 4.5.2.2, 4.6.2, 4.6.3 en 4.7: Niet van toepassing.]5"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"(5)<KB 2022-05-20/16, art. 52, 010; Inwerkingtreding : 01-07-2022>"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9731886e2fcce40d31195b68","quote":"Deze titel is van toepassing op de opslagplaatsen van zeer licht ontvlambare, licht ontvlambare, ontvlambare en brandbare vloeistoffen."},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"<KB 2022-05-20/16, art. 53, 010; Inwerkingtreding : 01-07-2022>"},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The manager of the building (beheerder van het gebouw); the term is not defined in the archived text.","evidenceIds":["e2"]},"action":{"text":"Keeps the reports of the tests and leak-tightness examinations available to the officials charged with supervision.","evidenceIds":["e2"]},"conditions":[{"text":"A liquid fuel storage room in a building where there are no workplaces, to which title 5 of Book III of the Codex applies through point 4.6.2 with modifications; this retention duty is one of those modifications.","evidenceIds":["e1","e3"]},{"text":"Chapter 4 of annex 7 applies to the heating departments referred to in point 5.1.2.2 of annexes 2/1, 3/1 and 4/1 (point 4.2); those annexes are archived only as images, so which heating departments are covered stays unknown.","evidenceIds":["e4"]},{"text":"Royal decree art. 1: the basic standards do not apply to existing buildings; they apply to buildings to be erected and to extensions, limited to the extension.","evidenceIds":["e7"]},{"text":"Title 5 applies only to storage places of extremely flammable, highly flammable, flammable and combustible liquids, within its own scope and exclusions (Codex art. III.5-1; see the reference record).","evidenceIds":["e9"]}],"exceptions":[{"text":"Point 4.9: for buildings whose building application was submitted before 1 July 2022, point 4.6.2, and with it this duty, does not apply.","evidenceIds":["e5","e6"]}],"timing":[{"text":"Chapter 4 of annex 7 was inserted by the royal decree of 20 May 2022 (art. 52) with effect from 1 July 2022. The text sets no retention period.","evidenceIds":["e8"]}],"limitations":["Point 4.6.2, second sentence, second indent, and point 4.9 of annex 7 to the royal decree of 7 July 1994. Which tests and leak-tightness examinations title 5 requires, by whom and how often was not analysed; which officials supervise is not stated in this point.","LR5 improvement 2026-12-16 (Opus): split from the compound record lk-8c045b57-94f1-419e-8484-f4e25b2c3195, which two blind Opus initial reviews (run-lr5-opus-w11-763d-a and -b) found joined the reference to title 5 of Book III of the Codex with the separate retention duty of the building manager in buildings without workplaces; this record states the retention duty with the chapter 4 scope (point 4.2), art. 1, the point 4.9 derogation, the 1 July 2022 start and title 5's own scope (Codex art. III.5-1). The original keeps its text and history.","Archived text only. Verify authentic publication, applicable version, building and permit classification, referenced standards and other derogations. Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8c045b57-94f1-419e-8484-f4e25b2c3195","evidenceIds":["e1","e2"],"note":"Atomic successor of the compound original, from the same archived point 4.6.2."},{"type":"DEPENDS_ON","target":"lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06","evidenceIds":["e1"],"note":"The duty is a modification of the application of title 5 to fuel storage rooms in buildings without workplaces."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e10","e11","e12"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7, Art. 1, Art. III.5-1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### fire-safety-royal-decree-1994 p-78eef66e950c559626319777 (context by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
- bevindt de onderrand van de onderste verluchtingsopening zich op minder dan 30 cm van het laagste punt van het stooklokaal;
- mag het kanaal of het kanaalstelsel van de bovenste verluchtingsopening die het stooklokaal met de buitenlucht verbindt, geen neerwaartse helling hebben.
- als de brandstof zwaarder is dan lucht:
- bevindt de bovenrand van de bovenste verluchtingsopening zich op minder dan 30 cm van het hoogste punt van het stooklokaal;
- bevindt de onderrand van de onderste verluchtingsopening zich gelijk met de vloer van het stooklokaal;
- mag het kanaal of het kanaalstelsel van de onderste verluchtingsopening die het stooklokaal met de buitenlucht verbindt, geen opwaartse helling hebben;
- mogen de vloeren van de lokalen die aan het stooklokaal grenzen en daarmee in verbinding staan, zich niet op een lager peil dan dat van de vloer van het stooklokaal bevinden.
De verluchtingsopeningen mogen uitgerust worden met gemotoriseerde verluchtingskleppen.
4.5.2.3 De automatische uitschakeling van de energietoevoer en de opening van de eventuele gemotoriseerde verluchtingskleppen wordt als volgt bevolen:
- automatisch bij de detectie van een gaslek in het stooklokaal ;
- automatisch bij de detectie van een brand in het stooklokaal;
- automatisch bij een defect aan de energiebron, de voeding of de bediening (toestel met positieve veiligheid).
4.5.2.4 Bovendien, moet het mogelijk zijn om de energietoevoer (elektrisch en brandstof) manueel uit te schakelen via een bediening gelegen buiten het stooklokaal.
De manuele uitschakeling van de brandstoftoevoer wordt verzekerd door een handmatig bediende sectioneerkraan voorzien in de gastoevoer naar de stookafdeling, zodat de gastoevoer van buiten de stookafdeling, op een bereikbare plaats buiten het gebouw of een ruimte binnen het gebouw waartoe men toegang heeft zonder sleutel, op een afstand van maximum 20 van de stookafdeling, zonder hulpmiddelen kan worden bediend in geval van nood.
De kraan van de gasmeter of tussengasmeter kan de functie van deze sectioneerkraan vervullen indien aan bovenstaande voorwaarden voldaan is.
4.6 Brandstofopslagruimtes
4.6.1 Toegelaten uitrustingen
Alleen de volgende uitrustingen zijn toegelaten in de brandstofopslagruimtes:
- uitrustingen voor de opslag of het vervoer van brandstoffen;
- taakgerichte uitrustingen, zoals kunstlicht en gasmeter, en de veiligheidsuitrustingen, zoals de brandbestrijdingsmiddelen, die enkel de stookafdeling bedienen;
```

### fire-safety-royal-decree-1994 p-c9132d78cf8069fe6fb3f442 (cited by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
- ventilatie-uitrustingen die enkel de stookafdeling bedienen.
4.6.2 Opslagruimtes voor vloeibare brandstof
Voor brandstofopslagruimtes gelden de voorschriften van titel 5 "Opslagplaatsen voor ontvlambare vloeistoffen" van boek III van de codex over het welzijn op het werk.
Deze voorschriften gelden ook voor brandstofopslagruimtes in gebouwen waar geen arbeidsplaatsen zijn, mits volgende wijzigingen:
- artikel III.5-8 en punt 2.1 van bijlage III.5-1, die verwijzen naar de voorschriften van artikel 52 van het Algemeen reglement op de arbeidsbescherming (ARAB), zijn niet van toepassing;
- de beheerder van het gebouw houdt de verslagen van de beproevingen en dichtheidsonderzoeken ter beschikking van de met het toezicht belaste ambtenaren.
4.6.3 Opslagruimtes voor vaste brandstof
4.6.3.1 Bescherming tegen vlamterugslag
Het transportsysteem tussen het stooklokaal en de brandstofopslagruimte is uitgerust met een geschikte uitrusting die de terugslag van vlammen vermijdt om de brandverspreiding te voorkomen.
4.6.3.2 Opslagruimte voor een grote hoeveelheid brandstof
In brandstofopslagruimtes waarvan de capaciteit zodanig is dat de totale brandlast van de brandstofopslagruimte groter is dan 187,5 GJ :
- moeten de toestellen minstens van categorie 3 zijn (toestellen die ontworpen zijn om een normaal beschermingsniveau te bieden in een omgeving die weinig waarschijnlijk explosief is en waar een dergelijk gevaar van korte duur is) overeenkomstig de ATEX-reglementering;
- moeten de elektrische toestellen minstens IP 54 zijn.
Bovendien, moeten deze brandstofopslagruimtes toegankelijk zijn om de brandweer in staat te stellen tussen te komen en de brandstof af te voeren nadat de brand is geblust.
4.6.3.3 Bijzondere bepalingen voor pelletsilo's
De pellets worden opgeslagen in silo's. In het gebouw moeten deze silo's opgesteld worden in een brandstofopslagruimte. De brandstofopslagruimte kan ook meteen als silo (silo op maat) worden gebruikt.
4.6.3.3.1 Laden van de silo's
Bij pneumatisch vullen mag er geen sprake zijn van overdruk of onderdruk in een silo. Het is noodzakelijk om de silo uit te rusten met minstens één aansluiting voor het inblazen van de pellets en één aansluiting voor het aanzuigen.
De transportleidingen en hun ophangingen moeten uit staal zijn en zijn verbonden met de hoofdaardingsklem door een hoofdequipotentiale geleider overeenkomstig het Algemeen reglement op de elektrische installaties (A.R.E.I.).
4.6.3.3.2 Bescherming tegen giftige gassen
```

### fire-safety-royal-decree-1994 p-8ae280be87ceb59a7c68ba7c (cited by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
Door het ontgassen van pellets en storingen in het verbrandingstoestel kunnen giftige gassen, zoals koolstofmonoxide, in de silo vrijkomen. Eén van de volgende twee bepalingen is derhalve van toepassing:
- ofwel moet de silo luchtdicht zijn;
- ofwel moet de brandstofopslagruimte luchtdicht ten opzichte van de rest van het gebouw en naar buiten verlucht zijn, hetzij rechtstreeks, hetzij via een kanaalstelsel, om de opeenhoping van giftige gassen te voorkomen.
Bij de ingang van de brandstofopslagruimte wijst een specifieke signalisatie op de veiligheidsvoorschriften:
- de toegang tot de brandstofopslagruimte is voorbehouden voor bevoegde personen;
- alvorens de brandstofopslagruimte te betreden, moet deze zodanig worden verlucht zodat een gevaarlijke concentratie van giftige gassen wordt vermeden.
4.7 Leidingen en kanalen in de stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW en brandstofopslagruimtes
Leidingen voor gas, fluïda, vaste stoffen, elektriciteit of elektromagnetische golven en ventilatie-, rook- en verbrandingsluchttoevoerkanalen zijn alleen toegelaten als zij slechts dienen voor de werking van de uitrustingen die in deze stookafdelingen geïnstalleerd zijn.
Water- en waterafvoerleidingen zijn toegelaten in deze stookafdelingen.
Elke andere leiding is verboden in deze stookafdelingen.
4.8 Rook- en verbrandingsluchttoevoerkanalen
De rookkanalen:
1. Hetzij dezelfde brandweerstand hebben als vereist is voor de technische kokers;
2. Hetzij worden ze in een eigen technische koker geplaatst;
3. Hetzij worden ze in een technische koker die gedeeld wordt met andere leidingen en kanalen, maar daarvan gescheiden is door een wand EI 30.
In de gevallen 2 en 3 mogen de verbrandingsluchttoevoerkanalen in dezelfde koker of deel van koker worden geplaatst als de rookkanalen.
Het ontwerp, de installatie en de uitvoering van de rook- en verbrandingsluchttoevoerkanalen voldoen aan de regels van goed vakmanschap en aan de geldende normen terzake.
De doorvoeringen van brandwerende wanden door rook- en verbrandingsluchttoevoerkanalen die ontworpen en uitgevoerd zijn volgens de regels van goed vakmanschap en aan de geldende normen terzake, worden verondersteld te voldoen aan de voorschriften van punt 3.1 van de bijlagen 2/1, 3/1 en 4/1.
4.9 Afwijkende bepalingen
Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend vóór 1 juli 2022, gelden de volgende afwijkende bepalingen:
```

### fire-safety-royal-decree-1994 p-b9dca0cac0892553208bed84 (context by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
De specifieke eisen betreffende de interventiewegen hangen af van het beveiligingstype van de parkeerbouwlaag.
3.8.1.1 Beveiligingstype "RWA"
De interventie van de brandweer moet kunnen gebeuren:
- ofwel via een helling zonder parkeerzones voor voertuigen;
- ofwel rechtstreeks vanaf de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1).
Ter hoogte van het getroffen deelcompartiment moet de toegang tot dit deelcompartiment vanaf deze helling of de ingang van de parking bestemd voor de tussenkomst van de brandweer:
- ofwel rechtstreeks gebeuren;
- ofwel via ten hoogste één ander deelcompartiment.
3.8.1.2 Beveiligingstype "Sprinkler"
De interventie van de brandweer moet kunnen gebeuren:
- ofwel via een helling zonder parkeerzones voor voertuigen;
- ofwel via een uitgang van de parking (cf. punt 3.7.1);
- ofwel rechtstreeks vanaf de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1).
Ter hoogte van het getroffen deelcompartiment moet de toegang tot dit deelcompartiment vanaf deze helling, de uitgang van de parking of de ingang van de parking bestemd voor de tussenkomst van de brandweer rechtstreeks zijn.
3.8.1.3 Beveiligingstype "Ventilatieopening"
De interventie van de brandweer moet kunnen gebeuren:
- ofwel via een helling zonder parkeerzones voor voertuigen;
- ofwel rechtstreeks vanaf de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1).
Ter hoogte van het getroffen deelcompartiment moet de toegang tot dit deelcompartiment vanaf deze helling of de ingang van de parking bestemd voor de tussenkomst van de brandweer rechtstreeks zijn.
3.8.1.4 Beveiligingstype "RWA & Sprinkler" of "Open"
```

### fire-safety-royal-decree-1994 p-3263ada213a4e01118f846d1 (cited by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
De interventie van de brandweer moet kunnen gebeuren:
- ofwel via een helling zonder parkeerzones voor voertuigen;
- ofwel via een uitgang van de parking (cf. punt 3.7.1);
- ofwel rechtstreeks vanaf de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1).
De deelcompartimentering is niet van toepassing op de parkings van het beveiligingstype "RWA & Sprinkler" of "Open" (cf. punt 3.3.5).
3.8.2 Centrale controle- en bedieningspost
Bij elke ingang van de parking bestemd voor de tussenkomst van de brandweer geeft een signalisatie die duidelijk zichtbaar en herkenbaar is voor de brandweer, aan of de parking beschikt over een centrale controle- en bedieningspost en de plaats ervan in het gebouw.
3.8.3 Plannen van de parking
Een exemplaar van de plannen van de parking (inplanting, plannen, doorsnedes, ...) is ter beschikking van de brandweer in de centrale controle- en bedieningspost, of als het niet over een dergelijke post beschikt, bij elke ingang van de parking bestemd voor de tussenkomst van de brandweer.
De beschermingsmiddelen, blusmiddelen en interventiewegen zijn aangegeven op die plannen.]4
[5 4 DE STOOKAFDELINGEN
4.1 Voorwerp
Dit hoofdstuk bepaalt de voorwaarden waaraan het ontwerp, de bouw en de inrichting van de stookafdelingen moeten voldoen om:
a) het ontstaan, de ontwikkeling en de voortplanting van brand te voorkomen;
b) de veiligheid van de aanwezigen te waarborgen;
c) preventief het ingrijpen van de brandweer te vergemakkelijken.
4.2 Toepassingsgebied
De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit.
4.3 Algemeen
Verbrandingstoestellen mogen niet worden geïnstalleerd in trappenhuizen en evacuatiewegen.
```

### fire-safety-royal-decree-1994 p-2b875e301a928e0600cc0a97 (context by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
4.4 Installaties voor opslag en drukreductie van vloeibaar petroleumgas
De installaties voor opslag en drukreductie van vloeibaar petroleumgas, gebruikt voor de verwarming van het gebouw en de productie van warm water, liggen buiten het gebouw.
Dit voorschrift is niet van toepassing op de individuele tweedetrapsdrukregelaar(s) onmiddellijk vóór het verbrandingstoestel van een installatie met dubbele ontspanning die voldoet aan de voorschriften van de norm NBN D 51-006.
4.5 Stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW
4.5.1 Toegelaten uitrustingen
Alleen de volgende uitrustingen zijn toegelaten in de stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW :
- toestellen die rechtstreeks betrokken zijn bij de werking van de verbrandingstoestellen, zoals laders, inrichtingen voor het behandelen van de as en individuele tweedetrapsdrukregelaars bedoeld in de uitzondering opgenomen in punt 4.4;
- elektrische toestellen bestemd voor de centrale verwarming of voor de productie van warm water, zoals elektrische warmtepompen, elektrische ketels en elektrische warmwatertoestellen;
- toestellen die deel uitmaken van de centrale verwarmingsinstallatie of van de installatie voor het aanmaken van warm water, zoals pomp, circulatiepompen, hydrofoorgroep, warmtewisselaar, warmwateraccumulator, toestel voor de brandstofbehandeling (voorverwarmer, filter, pomp, ... ), watermeter en elektriciteitsbord dat enkel de stookafdeling bedient;
- taakgerichte uitrustingen, zoals kunstlicht en gasmeter, en de veiligheidsuitrustingen, zoals de brandbestrijdingsmiddelen, die enkel de stookafdeling bedienen;
- ventilatie-uitrustingen die enkel de stookafdeling bedienen;
- uitrustingen voor de behandeling van water, zoals filter en waterverzachter.
4.5.2 Stooklokalen die gevoed worden met gasvormige brandstof
4.5.2.1 De energietoevoer (elektrisch en brandstof) van het stooklokaal is uitgerust met een automatische uitschakeling.
De automatische uitschakeling van de brandstoftoevoer wordt verzekerd door een magneetafsluiter die zich bevindt:
- hetzij in het stooklokaal waar de gastoevoerleiding binnenkomt;
- hetzij in open lucht.
4.5.2.2 Het stooklokaal is voorzien van twee verluchtingsopeningen, één bovenaan, de andere onderaan, elk met een doorsnede van minstens 4 dm2. Deze verluchtingsopeningen verbinden het stooklokaal met de open lucht, hetzij rechtstreeks, hetzij via een kanaalstelsel. Bovendien:
- als de brandstof lichter is dan lucht:
- bevindt de bovenrand van de bovenste verluchtingsopening zich op minder dan 30 cm van het hoogste punt van het stooklokaal;
```

### fire-safety-royal-decree-1994 p-097bcd5d7ec882c4a7d2202b (cited by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
- Punt 4.3: Niet van toepassing op verbrandingstoestellen die vóór 1 juli 2022 zijn geïnstalleerd;
- Punten 4.5.1 en 4.6.1: Niet van toepassing op uitrustingen die vóór 1 juli 2022 zijn geïnstalleerd;
- Punten 4.5.2.1, 4.5.2.3 en 4.5.2.4: Enkel van toepassing op stooklokalen waarin één of meerdere verbrandingstoestellen geïnstalleerd of gemoderniseerd werden vanaf 1 juli 2022;
- Punten 4.5.2.2, 4.6.2, 4.6.3 en 4.7: Niet van toepassing.]5
[6 5 GROENDAKEN
5.1 Voorwerp
Dit hoofdstuk bepaalt de voorwaarden waaraan het ontwerp, de bouw en de inrichting van de groendaken moeten voldoen om:
a) het ontstaan, de ontwikkeling en de voortplanting van brand te voorkomen;
b) de veiligheid van de aanwezigen te waarborgen;
c) preventief het ingrijpen van de brandweer te vergemakkelijken.
5.2 Toepassingsgebied
De bepalingen van dit hoofdstuk zijn van toepassing op de groendaken bedoeld in het punt 8.1 van de bijlage 5/1 en het punt 6.6 van de bijlage 6 van dit besluit.
(Beeld niet opgenomen om technische redenen, zie B.St. van 23-06-2022, p. 52273)
5.3 Substraatlaag.
De substraatlaag is minimum 3 cm dik.
Indien de substraatlaag een dikte heeft van minder dan of gelijk aan 10 cm, bevat het substraat maximum 20% organische stoffen (in massapercentage).
Indien de substraatlaag niet voldoet aan de in de eerste twee leden vermelde vereisten, kan deze substraatlaag toch toegepast worden mits de laag behoort tot klasse BROOF (t1) volgens een test conform de norm CEN/TS 1187 onder een hoek van 15° in droge toestand en zonder plantenbegroeiing.
In industriegebouwen mag de dikte van de substraatlaag niet meer dan 10 cm bedragen.
5.4 Compartimentering van de groendaken.
De groendaken worden opgedeeld in compartimenten met een maximale lengte van 40 m.
```

### fire-safety-royal-decree-1994 p-3ef6aee48e5bf3bcc7717fc2 (cited by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
Aan weerskanten van de grens van het compartiment is de hoogte van de omliggende vegetatie lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de grens van het compartiment (zie bijlage 1 "Terminologie").
Indien er een wand E 30 is op de grens van het compartiment, dan is he gelijk aan de hoogte ervan.
5.5 Scheiding tussen de groendaken en de aangrenzende gebouwen.
Aan weerskanten van de middenas is de hoogte van de omliggende vegetatie lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de middenas (zie bijlage 1 "Terminologie").
Indien er een wand E 30 is op de middenas, dan is he gelijk aan de hoogte ervan.
5.6 Lichtkoepels, ventilators, rookafvoerbuizen of openingen in de groendaken.
De hoogte van de omliggende vegetatie is lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de rand van de opening (zie bijlage 1 "Terminologie").
Indien de opening verhoogd is door wanden E 30, dan is he gelijk aan hun hoogte.
5.7 Vensters, ventilators, rookafvoerbuizen of openingen die ingebouwd zijn in de gevels die uitgeven op de groendaken.
De hoogte van de omliggende vegetatie is lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de opening in de gevel (zie bijlage 1 "Terminologie"), zowel loodrecht als parallel met de gevel.
Indien de opening een steunmuur E 30 heeft, dan is he gelijk aan de hoogte ervan.
5.8 Niet-brandbare strook.
Indien er een strook is langs de grens van het compartiment, de middenas of de opening waarin geen vegetatie mag zijn omdat de grens van de omliggende vegetatie er negatief of te klein is, dan moet deze strook gerealiseerd worden in materialen van minimum klasse A2FL-s2.]6
----------
(1)<KB 2016-12-07/20, art. 93, 009; Inwerkingtreding : 01-04-2017>
(2)<KB 2022-05-20/16, art. 49, 010; Inwerkingtreding : 01-07-2022>
(3)<KB 2022-05-20/16, art. 50, 010; Inwerkingtreding : 01-07-2022>
(4)<KB 2022-05-20/16, art. 51, 010; Inwerkingtreding : 01-07-2022>
(5)<KB 2022-05-20/16, art. 52, 010; Inwerkingtreding : 01-07-2022>
(6)<KB 2022-05-20/16, art. 53, 010; Inwerkingtreding : 01-07-2022>
```

### fire-safety-royal-decree-1994 p-926f7104e483401b3cace260 (context by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
Tekst
```

### fire-safety-royal-decree-1994 p-cf0feb19503e93013f112731 (cited by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
Artikel 1. <KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003> De technische specificaties die opgenomen zijn in de bijlagen van dit besluit zijn van toepassing op :
- de op te richten gebouwen;
- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding.
De basisnormen zijn niet van toepassing op bestaande gebouwen.
Als " bestaande gebouwen " worden beschouwd :
- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;
- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998.
```

### fire-safety-royal-decree-1994 p-82402def7f88840bbc03af64 (context by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
Art. 2.Deze technische specificaties zijn van toepassing op alle [1 ...]1 gebouwen zoals gedefinieerd in de bijlagen bij dit besluit ongeacht hun bestemming.
[1 Ongeacht of een technische specificatie een versoepeling of een verzwaring van de eis inzake brandveiligheid inhoudt, geldt dat een gebouw wordt verondersteld eveneens aan bepaalde technische specificaties te voldoen indien dit gebouw aan de overeenstemmende technische specificaties voldoet die van toepassing zijn op een willekeurig gebouw van dezelfde categorie waarvoor de aanvraag voor de bouw later werd ingediend.]1
----------
(1)<KB 2016-12-07/20, art. 2, 009; Inwerkingtreding : 01-04-2017>
```

### fire-safety-royal-decree-1994 p-91b384087c9ead6fedf813f5 (context by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
Handtekening
Gegeven te Brussel, 7 juli 1994.
ALBERT
Van Koningswege :
De Minister van Binnenlandse Zaken,
L. TOBBACK
De Minister van Wetenschapsbeleid en van Infrastructuur,
J.-M. DEHOUSSE
De Minister van Tewerkstelling en Arbeid,
Mevr. M. SMET
```

### wellbeing-at-work-code-2017-recopy-2026-12 p-f7b77e2e9d11a511ac163ee0 (context by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06)

```text
Art. III.4-9. Arbeidsmiddelen bestemd voor gebruik op plaatsen waar een explosieve atmosfeer aanwezig kan zijn, die reeds in gebruik zijn, of die vóór 30 juni 2003 voor de eerste maal ter beschikking van de werknemers worden gesteld, moeten vanaf die datum voldoen aan de minimumvoorschriften van bijlage III.4-2, deel A, wanneer de risico's die inherent zijn aan explosieve atmosferen niet gedekt zijn door de voorschriften van een ander koninklijk besluit dat een communautaire richtlijn geheel of gedeeltelijk omzet.
Arbeidsmiddelen bestemd voor gebruik in ruimten waar een explosieve atmosfeer aanwezig kan zijn en die op 30 juni 2003 of later voor de eerste maal ter beschikking van de werknemers worden gesteld, moeten voldoen aan de voorschriften van bijlage III.4-2, deel A en deel B.
TITEL 5. - OPSLAGPLAATSEN VOOR ONTVLAMBARE VLOEISTOFFEN
HOOFDSTUK I. - Algemene bepalingen
```

### wellbeing-at-work-code-2017-recopy-2026-12 p-2d70678efa83d0571847bd42 (cited by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06)

```text
Art. III.5-1. Deze titel is van toepassing op de opslagplaatsen van zeer licht ontvlambare, licht ontvlambare, ontvlambare en brandbare vloeistoffen.
Deze titel is niet van toepassing:
1° op transportvoertuigen;
2° op fabricagetoestellen waarin de producten een bewerking moeten ondergaan en de pompen en buffervaten, gekoppeld aan de productie;
3° op hoeveelheden kleiner dan:
a) 50 liter zeer licht ontvlambare en licht ontvlambare vloeistoffen;
b) 500 liter ontvlambare vloeistoffen;
c) 3 000 liter brandbare vloeistoffen;
4° op voedingshouders van voertuigen en motoren met inwendige verbranding;
5° op vloeibaar gemaakte ontvlambare gassen;
6° op verdeeltoestellen, zoals benzine- en dieselpompen voor autobrandstof.
```

### wellbeing-at-work-code-2017-recopy-2026-12 p-65ea7773e3b468b5f96c5801 (context by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06)

```text
Art. III.5-2. § 1. Voor de toepassing van deze titel wordt verstaan onder:
1° opslag: het bewaren van vloeistoffen in recipiënten in een hoeveelheid die het dagverbruik (24 uur) overschrijdt;
2° opslagplaatsen: de ruimten of plaatsen in gebouwen of in open lucht bestemd om de in deze titel bedoelde vloeistoffen in vaste of verplaatsbare recipiënten op te slaan;
3° zeer licht ontvlambare vloeistoffen: vloeibare stoffen en mengsels waarvan het vlampunt lager is dan 0 ° C en het kookpunt gelijk aan of lager dan 35 ° C;
4° licht ontvlambare vloeistoffen: vloeibare stoffen en mengsels waarvan het vlampunt lager is dan 21 ° C;
5° ontvlambare vloeistoffen: vloeibare stoffen en mengsels waarvan het vlampunt lager is dan of gelijk is aan 55 ° C, maar minstens 21 ° C;
6° brandbare vloeistoffen: vloeibare stoffen en mengsels waarvan het vlampunt lager is dan of gelijk is aan 100 ° C en hoger is dan 55 ° C;
7° verplaatsbare recipiënten: alle niet vast opgestelde recipiënten (bussen, flessen, jerrycans, vaten, laadketel,...) die geen integraal deel uitmaken van het productieprocédé;
8° deskundige: hetzij een al dan niet tot de onderneming behorende natuurlijke persoon, hetzij, een rechtspersoon, die beschikt over de vereiste kennis en de nodige ervaring omtrent de bouw, de beveiliging, het onderhoud en de controle van reservoirs, tanks, leidingen en toebehoren;
9° gesloten opslagplaats: ruimte die voor meer dan drie vierden van de omtrek gesloten is en voorzien van een dak;
10° open opslagplaats: ruimte in open lucht, die voor maximum drie vierden van de omtrek is gesloten, eventueel voorzien van een dak;
11° veiligheidskast: kast in onbrandbaar materiaal bestemd voor de opslag van vloeistoffen bedoeld in 3° tot 6° ;
12° ondergrondse inkuiping: ondergrondse constructie die geen deel uitmaakt van een gebouw en die begrensd is door een vloer, wanden en eventueel een dakplaat in metselwerk of beton, waarin reservoirs zijn geplaatst;
13° vergunde reservoirs en vergunde tanks: reservoirs en tanks die op 25 mei 1998 vergund zijn in toepassing van de bepalingen betreffende de politie van de gevaarlijke, ongezonde en hinderlijke inrichtingen, bedoeld in artikel 6, § 1, II, 3° van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen;
14° tanks: vast opgestelde bovengrondse reservoirs.
§ 2. De vlampunten bedoeld in § 1, 3° tot 6°, worden bepaald volgens de normen NBN T52-900, NBN T52-110 en NBN T52-075.
```

### wellbeing-at-work-code-2017-recopy-2026-12 p-1d2956d50ab6bd55ffb2d8b4 (context by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06)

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

### wellbeing-at-work-code-2017-recopy-2026-12 p-67cfd423e5685fadb7f67109 (cited by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06)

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

### wellbeing-at-work-code-2017-recopy-2026-12 p-06778d112c2feeb177550316 (context by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06)

```text
Inhoudstafel
BOEK I. - ALGEMENE BEGINSELEN
TITEL 1. - INLEIDENDE BEPALINGEN
HOOFDSTUK I. - Oorsprong van de bepalingen
```

### employment-contracts-act-1978-recopy-2026-12 p-b8186e39b9cebdb0b56a2cce (cited by lk-1120c6a4-ad18-41d1-8c4e-78cfacd00fef, lk-23bf0453-8653-4058-b393-280b2ea1fd70)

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

### employment-contracts-act-1978-recopy-2026-12 p-8c20bda94e5e192d46478809 (cited by lk-1120c6a4-ad18-41d1-8c4e-78cfacd00fef, lk-23bf0453-8653-4058-b393-280b2ea1fd70)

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

### employment-contracts-act-1978-recopy-2026-12 p-e2afb4d9bf3a8d3fc3bc6b72 (cited by lk-1120c6a4-ad18-41d1-8c4e-78cfacd00fef, lk-23bf0453-8653-4058-b393-280b2ea1fd70)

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

### employment-contracts-act-1978-recopy-2026-12 p-80661a834de5d1381d0c9210 (cited by lk-1120c6a4-ad18-41d1-8c4e-78cfacd00fef, lk-23bf0453-8653-4058-b393-280b2ea1fd70)

```text
Art. 77/2. [1 De werkgever waarvan de onderneming voldoet aan één van de voorwaarden bedoeld in artikel 77/1, § 4, en die gebonden is door een collectieve arbeidsovereenkomst of een ondernemingsplan bedoeld in afdeling 1 van dit hoofdstuk, kan gebruik maken van de bepalingen van deze afdeling.]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 19, 071; Inwerkingtreding : 01-01-2012>
```

### employment-contracts-act-1978-recopy-2026-12 p-901b432773c3a52aa4f4bd95 (context by lk-1632c950-82b8-460c-a6ee-a6130e87be84)

```text
Art. 69.In afwijking van artikel 13 is het scheidsrechterlijk beding geldig voor de bediende waarvan het jaarloon hoger is dan ((32 200) EUR) en die met het dagelijks beheer van de onderneming is belast of in een afdeling of bedrijfseenheid van de onderneming beheersverantwoordelijkheid heeft die kan worden vergeleken met die voor de gehele onderneming. <KB 1984-12-14/33, art. 3, 008> <KB 2000-07-20/66, art. 1, 046; Inwerkingtreding : 01-01-2002>
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 50 554 EUR <VARIA 2001-10-30/30, art. M, 048; Inwerkingtreding : 01-01-2002>)
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 51 842 EUR <VARIA 2002-11-07/30, art. M, 055; Inwerkingtreding : 01-01-2003>)
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 52 836 EUR <VARIA 2003-11-28/30, art. M, 057; Inwerkingtreding : 01-01-2004>)
(NOTA : het bedrag 32.200 EUR worden bij indexering gebracht op 53.825 EUR <VARIA 2004-12-10/30, art. M, 059; Inwerkingtreding : 01-01-2005>)
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 55 193 EUR <VARIA 2005-12-02/30, art. M, 061; Inwerkingtreding : 01-01-2006>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 56.187 EUR <VARIA 2006-12-07/31, art. M, 063; Inwerkingtreding : 01-01-2007>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 57.162 EUR <VARIA 2007-11-30/31, art. M, Inwerkingtreding : 01-01-2008>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 59.460 EUR <VARIA 2008-11-12/30, art. M, Inwerkingtreding : 01-01-2009>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 60.654 EUR <VARIA 2009-10-27/01, art. M; Inwerkingtreding : 01-01-2010>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 61.071 EUR )<VARIA 2010-11-12/14, art. M; Inwerkingtreding : 01-01-2011>
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 62.934 EUR <VARIA 2011-11-22/01, art. M, 075; Inwerkingtreding : 01-01-2012>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 64.508 EUR<VARIA 2012-10-23/04, art. M, 079; Inwerkingtreding : 01-01-2013>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 65.771 EUR <VARIA 2013-10-25/01, art. M; Inwerkingtreding : 01-01-2014>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 66.406 EUR <VARIA 2014-12-09/01, art. M; Inwerkingtreding : 01-01-2015>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 66.441 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)
HOOFDSTUK II. _ Loonregeling bij schorsing van de uitvoering van de overeenkomst.
```

### employment-contracts-act-1978-recopy-2026-12 p-669c2d6be90903fcda456fca (cited by lk-1632c950-82b8-460c-a6ee-a6130e87be84)

```text
Art. 70.De bediende die is aangeworven voor onbepaalde tijd, voor een bepaalde tijd van ten minste drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van ten minste drie maanden vergt, behoudt het recht op zijn loon gedurende de eerste dertig dagen van arbeidsongeschiktheid wegens ziekte of ongeval.
[1 In geval de arbeidsongeschiktheid ten gevolge van ziekte andere dan een beroepsziekte, of ten gevolge van een ongeval, ander dan een arbeidsongeval of een ongeval van of naar het werk aansluit op de afwezigheid wegens het overlijden van de echtgenoot of echtgenote of samenwonende partner, van een kind van de werknemer of van zijn echtgeno(o)t(e) of samenwonende partner, worden deze dagen van afwezigheid die op grond van artikel 2, 5°, van het koninklijk besluit van 28 augustus 1963 betreffende het behoud van het normaal loon van werknemers voor afwezigheidsdagen ter gelegenheid van familiegebeurtenissen of voor de vervulling van staatsburgerlijke verplichtingen of van burgerlijke opdrachtenartikel worden toegekend, vanaf de vierde dag aangerekend op de periode van dertig dagen bedoeld in het eerste lid, op voorwaarde dat deze vierde dag aansluit op een derde dag afwezigheid toegestaan op grond van artikel 2, 5°, van het voormelde koninklijk besluit.]1 [3 Met betrekking tot de werknemers die niet onder het toepassingsgebied vallen van het voormelde koninklijk besluit, bepaalt de Koning de aanrekening op de periode van het gewaarborgd loon, alsook de nadere regelen van de betrokken aanrekening. De aanrekening mag niet minder voordelig zijn dan deze bedoeld in de eerste zin.]3
[2 In afwijking van de voorgaande leden heeft de bediende die wordt tewerkgesteld in toepassing van artikel 17, § 1, eerste lid, 1° en 3° tot 7°, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en met naleving van alle voorwaarden bepaald in artikel 17 van voormeld koninklijk besluit van 28 november 1969, geen recht op loon verschuldigd in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, of wegens een ongeval dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, tenzij dit loon wordt voorzien door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.]2
----------
(1)<W 2021-06-27/18, art. 7, 100; Inwerkingtreding : 25-07-2021>
(2)<W 2022-03-17/11, art. 6, 102; Inwerkingtreding : 01-01-2022>
(3)<W 2022-11-28/01, art. 2, 109; Inwerkingtreding : 01-03-2023>
```

### employment-contracts-act-1978-recopy-2026-12 p-4d64550fdfb3334a704e9c32 (context by lk-1632c950-82b8-460c-a6ee-a6130e87be84)

```text
Art. 71.De bediende die is aangeworven [1 ...]1 voor een bepaalde tijd van minder dan drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van minder dan drie maanden vergt, heeft recht, in geval van arbeidsongeschiktheid wegens ziekte ander dan een beroepsziekte of wegens ongeval ander dan een arbeidsongeval of een ongeval op de weg naar of van het werk, op (...) zijn loon voor een periode van zeven dagen (en op 60 pct. van het gedeelte van dat loon dat de loongrens die in aanmerking komt voor de berekening van de uitkeringen van de ziekte- en invaliditeitsverzekering niet overschrijdt, gedurende de zeven daaropvolgende dagen). <KB465 1986-10-01/30, art. 3, 013> <nota : de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
De bepalingen van de [3 artikelen 52, § § 1, 6, en 7,]3 en 53 gelden voor dat loon.
----------
(1)<W 2013-12-26/08, art. 42, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2021-06-27/18, art. 8, 100; Inwerkingtreding : 25-07-2021>
(3)<W 2022-03-17/11, art. 7, 102; Inwerkingtreding : 01-01-2022>
```

### employment-contracts-act-1978-recopy-2026-12 p-f9e7512ff939c03552af734f (context by lk-1632c950-82b8-460c-a6ee-a6130e87be84)

```text
Art. 72. De bediende als bedoeld in artikel 71 heeft, in geval van arbeidsongeschiktheid wegens beroepsziekte, arbeidsongeval of ongeval op de weg naar of van het werk, recht op zijn (...) loon voor een periode van zeven dagen die aanvangt met de eerste dag van de arbeidsongeschiktheid. <W 1985-07-17/41, art. 12, 010>
De arbeidsdag die onderbroken wordt wegens beroepsziekte, arbeidsongeval of ongeval op de weg naar of van het werk en die aan de bediende wordt uitbetaald krachtens de bepalingen van artikel 27, moet worden beschouwd als de eerste dag van die periode.
De bepalingen van artikel 54, § 2, eerste en tweede lid, gelden voor dat loon.
```

### employment-contracts-act-1978-recopy-2026-12 p-cf00da17e5ab15ff1222d893 (cited by lk-1632c950-82b8-460c-a6ee-a6130e87be84)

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

### employment-contracts-act-1978-recopy-2026-12 p-4929ab6f3cc6f96fe9876bd5 (cited by lk-1632c950-82b8-460c-a6ee-a6130e87be84)

```text
Art. 73/1.[1 In afwijking van de voorgaande bepalingen van dit hoofdstuk is [3 tijdens de periode van uitvoering]3 van een aangepast of ander werk met toepassing van artikel 100, § 2, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994, geen loon ten laste van de werkgever in geval van arbeidsongeschiktheid wegens een ziekte die geen beroepsziekte is, die is opgetreden tijdens deze periode, of wegens een ongeval dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, dat is opgetreden tijdens dezelfde periode.]1
----------
(1)<Ingevoegd bij W 2016-12-20/03, art. 5, 084; Inwerkingtreding : 09-01-2017>
(2)<W 2022-10-30/03, art. 5, 107; Inwerkingtreding : 28-11-2022>
(3)<W 2025-12-19/20, art. 41, 118; Inwerkingtreding : 01-01-2026>
```

### employment-contracts-act-1978-recopy-2026-12 p-5fb8367692d17969307336fd (context by lk-1632c950-82b8-460c-a6ee-a6130e87be84)

```text
Art. 74. In geval van arbeidsongeschiktheid wegens een arbeidsongeval, een ongeval op de weg naar of van het werk, of een beroepsziekte gelden de bepalingen van artikel 54, § 2, eerste en tweede lid, voor het loon waarop de bediende als bedoeld in artikel 70, recht heeft.
```

### employment-contracts-act-1978-recopy-2026-12 p-2cf9ecffb008376d058bd630 (cited by lk-1632c950-82b8-460c-a6ee-a6130e87be84, lk-3347dd9d-76b7-46d3-98c8-9c95c2d5478c)

```text
De werkgever dient te bewijzen dat zulke redenen voorhanden zijn.
indien de ingeroepen reden tot staving van het ontslag niet beantwoordt aan het bepaalde in het eerste lid of bij ontstentenis van reden, moet de werkgever aan de werknemer een forfaitaire vergoeding betalen gelijk aan het loon voor drie maanden, onverminderd de vergoedingen verschuldigd in geval van verbreking van de arbeidsovereenkomst.
Deze vergoeding mag evenwel niet worden samen genoten met andere vergoedingen die zijn bepaald in het kader van een bijzondere beschermingsprocedure tegen ontslag.
§ 6. Voor de toepassing van dit artikel wordt onder langdurige pleegzorg verstaan : pleegzorg waarvan bij aanvang duidelijk is dat het kind voor minstens zes maanden in hetzelfde pleeggezin bij dezelfde pleegouder of dezelfde pleegouders zal verblijven.
De Koning kan voor de toepassing van dit artikel de begrippen onthaal en langdurige pleegzorg verder verduidelijken.]1
----------
(1)<Ingevoegd bij W 2018-09-06/12, art. 3, 092; Inwerkingtreding : 01-01-2019>
```

### employment-contracts-act-1978-recopy-2026-12 p-fa9c5ab55e537e8e426b61a0 (cited by lk-1632c950-82b8-460c-a6ee-a6130e87be84, lk-3347dd9d-76b7-46d3-98c8-9c95c2d5478c; excerpt; retrieve the complete passage with source.passages)

```text
[... 1856 characters before]
rknemer niet weigeren een door de werkgever gemachtigd en betaald arts die voldoet aan de bepalingen van de wet van 13 juni 1999 betreffende de controlegeneeskunde, hierna controlearts genoemd, te ontvangen, noch zich door deze te laten onderzoeken. Behoudens wanneer diegene die het geneeskundig getuigschrift aan de werknemer heeft afgeleverd oordeelt dat zijn gezondheidstoestand hem niet toelaat zich naar een andere plaats te begeven, moet de werknemer zich desgevraagd bij de controlearts aanbieden. De reiskosten van de werknemer zijn ten laste van de werkgever.
[1 Een collectieve arbeidsovereenkomst gesloten hetzij in een paritair comité of subcomité, hetzij buiten een paritair orgaan, of het arbeidsreglement kan een dagdeel bepalen van maximum 4 aaneengesloten uren die zich tussen 7 uur en 20 uur bevinden, gedurende hetwelk de werknemer zich in zijn woonplaats of een aan de werkgever meegedeelde verblijfplaats ter beschikking houdt voor een bezoek van een controlearts.]1
De controlearts gaat na of de werknemer werkelijk arbeidsongeschikt is, verifieert de waarschijnlijke duur van de arbeidsongeschiktheid en, in voorkomend geval, de andere medische gegevens voorzover die noodzakelijk zijn voor de toepassing van de bepalingen van deze wet; alle andere vaststellingen blijven onder het beroepsgeheim.
De controlearts oefent zijn opdracht uit overeenkomstig de bepalingen van artikel 3 van de wet van 13 juni 1999 betreffende de controlegeneeskunde.
[1 § 3/1. De werknemer die :
- in strijd met paragraaf 2, eerste lid, behoudens overmacht, nalaat zijn werkgever onmiddellijk op de hoogte te brengen van zijn arbeidsongeschiktheid of;
- in strijd met paragraaf 2, derde lid, nalaat om het geneeskundig getuigschrift binnen de voorgeschreven termijn voor te leggen of;
- in strijd met paragraaf 3, behoudens wettige reden, zich aan de controle onttrekt,
kan het recht worden ontzegd op het in de artikelen 52, 70, 71 en 112 bedoelde loon voor de dagen van ongeschiktheid die de dag van deze verwittiging, voorlegging of controle voorafgaan.]1
§ 4. De controlearts overhandigt zo spoedig mogelijk, eventueel na raadpleging van diegene die het in § 2 bedoelde geneeskundig getuigschrift heeft afgeleverd, zijn bevindingen schriftelijk aan de werknemer. Indien de werknemer op dat ogenblik kenbaar maakt dat hij niet akkoord gaat met de bevindingen van de controlearts, wordt dit door deze laatste vermeld op voornoemd geschrift. Vanaf de datum van het eerste controleonderzoek waartoe de werknemer werd uitgenodigd of de datum van het eerste huisbezoek van de controlearts, kan aan de werknemer het recht worden ontzegd op het in de artikelen 52, 70, 71, 112, 119.10 en 119.12 bedoelde loon, met uitzondering van de periode van arbeidsongeschiktheid waarover er geen betwisting is.
§ 5. Onverminderd de bevoegdheid van de hoven en rechtbanken worden de geschillen van medische aard welke rijzen tussen de werknemer en de controlearts bij wijze van scheidsrechterlijke procedure beslecht. De beslissing die voortvloeit uit deze scheidsrechterlijke procedure is definitief en bindt de partijen.
Binnen twee werkdagen na de overhandiging van de in § 4 bedoelde bevindingen door de controlearts, kan de meest gerede partij met het oog op het beslechten van het medisch geschil een arts-scheidsrechter aanwijzen die voldoet aan de bepalingen van de wet van 13 juni 1999 betreffende de controlegeneeskunde en voorkomt op de lijst die in uitvoering van voornoemde wet werd vastgesteld, voorzover over de aanwijzing van de arts-scheidsrechter binnen voornoemde termijn geen akkoord kon worden bereikt. De werkgever kan de controlearts en de werknemer diegene die hem het geneeskundig getuigschrift overhandigd heeft, uitdrukkelijk machtiging geven om de arts-scheidsrechter aan te wijzen.
De arts-scheidsrechter voert het medisch onderzoek uit en beslist in het medisch geschil binnen drie werkdagen na zijn aanwijzing. Alle andere vaststellingen blijven onder het beroepsgeheim.
De kosten van deze procedure, alsmede de eventuele verplaatsingskosten van de werknemer, vallen ten laste van de verliezende partij. De Koning bepaalt de kosten van de procedure.
```

### employment-contracts-act-1978-recopy-2026-12 p-eb5296b83a2b69866f78ab65 (cited by lk-1632c950-82b8-460c-a6ee-a6130e87be84)

```text
De arts-scheidsrechter brengt diegene die het geneeskundig getuigschrift heeft afgeleverd en de controlearts op de hoogte van zijn beslissing. De werkgever en de werknemer worden schriftelijk bij een ter post aangetekende brief verwittigd.
§ 6. Onverminderd het bepaalde in § 4, is het recht op het in de artikelen 52, 70, 71, 112, 119.10 en 119.12 bedoelde loon verschuldigd voor de periode dat de werknemer als arbeidsongeschikt werd erkend naar aanleiding van de beslechting van het geschil.
§ 7. De Koning kan na advies van het bevoegd paritair orgaan een scheidsrechterlijke procedure instellen die afwijkt van het bepaalde in § 5.
§ 8. Voor de werkgevers en hun werknemers die niet vallen onder de bepalingen van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, kan de Koning een procedure instellen die afwijkt van het bepaalde in § 2.
----------
(1)<W 2013-12-26/08, art. 61, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2022-10-30/03, art. 2, 107; Inwerkingtreding : 28-11-2022>
(3)<W 2025-12-19/20, art. 33, 118; Inwerkingtreding : 01-01-2026>
```

### employment-contracts-act-1978-recopy-2026-12 p-766175df14c185591d15bd7b (context by lk-1632c950-82b8-460c-a6ee-a6130e87be84)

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

### employment-contracts-act-1978-recopy-2026-12 p-919e14292599ce4d64ae846b (context by lk-1a1f621d-3936-4d87-bfbd-9c18ed0e2049)

```text
Art. 51ter. [1 De Koning bepaalt de vorm en de inhoud van het opleidingsplan bedoeld in de artikelen 49, § 2, tweede lid, 50, vierde lid, en 51, § 3quater, tweede lid, evenals de nadere regelen van de bewaring of de verzending ervan aan de Rijksdienst voor Arbeidsvoorziening.
De Koning bepaalt het type van opleidingen die moeten verleend worden in uitvoering van het opleidingsplan.]1
----------
(1)<Ingevoegd bij W 2012-12-27/06, art. 48, 077; Inwerkingtreding : onbepaald >
```

### employment-contracts-act-1978-recopy-2026-12 p-47cdaeaaee240bbd957b2d1d (cited by lk-1a1f621d-3936-4d87-bfbd-9c18ed0e2049)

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

### employment-contracts-act-1978-recopy-2026-12 p-c36be5b4828df968126626c8 (cited by lk-1a1f621d-3936-4d87-bfbd-9c18ed0e2049)

```text
(2)<W 2016-12-20/03, art. 4, 084; Inwerkingtreding : 09-01-2017>
(3)<W 2021-06-27/18, art. 6, 100; Inwerkingtreding : 25-07-2021>
(4)<W 2022-03-17/11, art. 5, 102; Inwerkingtreding : 01-01-2022>
(5)<W 2022-10-30/03, art. 4, 107; Inwerkingtreding : 28-11-2022>
(6)<W 2022-11-28/01, art. 1, 109; Inwerkingtreding : 01-03-2023>
(7)<W 2025-12-19/20, art. 37, 118; Inwerkingtreding : 01-01-2026>
(8)<W 2025-12-19/20, art. 40, 118; Inwerkingtreding : 01-01-2026>
```

### employment-contracts-act-1978-recopy-2026-12 p-b64de2e2abb64cbfdcdd3d87 (context by lk-1a1f621d-3936-4d87-bfbd-9c18ed0e2049)

```text
Art. 53. De Koning kan, na advies van het bevoegde paritair comité en bij een in Ministerraad overlegd besluit :
1° de anciënniteit, bepaald bij artikel 52, § 1, laatste lid, wijzigen;
2° de voorwaarde van anciënniteit in de onderneming door andere voorwaarden vervangen;
3° bijkomende voorwaarden buiten die gesteld in de artikelen 31 en 52 opleggen.
Het paritair comité deelt zijn advies mede binnen twee maanden na verzoek daartoe; na het verstrijken van deze termijn mag een beslissing worden genomen.
```

### employment-contracts-act-1978-recopy-2026-12 p-738a85d05509270b4cd739b3 (context by lk-228eea22-b377-41e6-b6d4-39a5ade3e5bb)

```text
Art. 85.
<Opgeheven bij W 2013-12-26/08, art. 53, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-48ffa781d2b3d3fd16b56aaa (cited by lk-228eea22-b377-41e6-b6d4-39a5ade3e5bb)

```text
Art. 86.§ 1. De bepalingen van artikel 65 zijn toepasselijk op de arbeidsovereenkomst voor bedienden.
§ 2. Wat de hierna bedoelde ondernemingen en bedienden betreft, kan, in de vormen en onder de voorwaarden vastgesteld in een in de schoot van de Nationale Arbeidsraad afgesloten overeenkomst worden afgeweken van het bepaalde in artikel 65, § 2, vijfde lid, 2° en 3°, alsook van het bepaalde in § 2, negende lid, van hetzelfde artikel, in zoverre daarin voorzien wordt dat het beding geen uitwerking heeft wanneer aan de overeenkomst een einde wordt gemaakt, ofwel [1 gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst]1 ofwel na deze periode door de werkgever zonder dringende reden. Deze afwijkingen geven recht op het betalen van een vergoeding door de werkgever tenzij hij aan de effectieve toepassing van het concurrentiebeding verzaakt.
De ondernemingen waarop dit afwijkingsbeding kan worden toegepast zijn die welke beantwoorden aan een van de twee of aan de twee navolgende voorwaarden :
a) een internationaal activiteitsveld hebben of belangrijke economische, technische of financiële belangen hebben op de internationale markten;
b) over een eigen dienst voor onderzoek beschikken.
In deze ondernemingen kan het afwijkingsbeding worden toegepast op de bedienden die zijn tewerkgesteld aan werken die hen rechtstreeks of onrechtstreeks in staat stellen kennis te verkrijgen van praktijken die eigen zijn aan de onderneming en waarvan het benutten, buiten de onderneming, voor deze laatste nadelig kan zijn.
----------
(1)<W 2013-12-26/08, art. 19, 080; Inwerkingtreding : 01-01-2014>
Afdeling 2.
<Opgeheven bij W 2013-12-26/08, art. 54, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-467fcdd554cf299c343debc6 (context by lk-228eea22-b377-41e6-b6d4-39a5ade3e5bb)

```text
Art. 86/1.
<Opgeheven bij W 2013-12-26/08, art. 54, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-c306b6652645cb47a4c6b43f (context by lk-228eea22-b377-41e6-b6d4-39a5ade3e5bb)

```text
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 26.418 EUR en op 52.836 EUR <VARIA 2003-11-28/30, art. M, 057; Inwerkingtreding : 01-01-2004>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 26.912 EUR en 53.825 EUR <VARIA 2004-12-10/30, art. M, 059; Inwerkingtreding : 01-01-2005>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 27.597 EUR en 55.193 EUR <VARIA 2005-12-02/30, art. M, 061; Inwerkingtreding : 01-01-2006>)
(NOTA : de bedragen van 16.100 EUR en van 32.200 EUR worden bij indexering gebracht op 28.093 EUR en op 56.187 EUR <VARIA 2006-12-07/31, art. M, 063; Inwerkingtreding : 01-01-2007>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 28.580 EUR en 57.162 EUR <VARIA 2007-11-30/31, art. M, Inwerkingtreding : 01-01-2008>>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 29.729 EUR en 59.460 EUR <VARIA 2008-11-12/30, art. M, Inwerkingtreding : 01-01-2009>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 30.327 EUR en 60.654 EUR <VARIA 2009-10-27/01, art. M; Inwerkingtreding : 01-01-2010>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 30.535 EUR en 61.071 EUR)<VARIA 2010-11-12/14, art. M; Inwerkingtreding : 01-01-2011>
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 31.467 EUR en 62.934 EUR <VARIA 2011-11-22/01, art. M, 075; Inwerkingtreding : 01-01-2012>
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 32.254 EUR en 64.508 EUR <VARIA 2012-10-23/04, art. M; Inwerkingtreding : 01-01-2013>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 32.886 EUR en 65.771 EUR <VARIA 2013-10-25/01, art. M; Inwerkingtreding : 01-01-2014>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 33.203 EUR en 66.406 EUR <VARIA 2014-12-09/01, art. M; Inwerkingtreding : 01-01-2015>)
(NOTA : het bedrag van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 33.221 EUR en 66.441 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)
Bij blijvend meningsverschil tussen de werkgever en de representatieve werknemersorganisaties, kan de meest gerede partij het advies inwinnen van de commissie van goede diensten, opgericht bij de collectieve arbeidsovereenkomst van 12 februari 1970 betreffende het afwijkingsbeding van niet-mededinging.
Wanneer het jaarloon ((32 200) EUR) overschrijdt, kan het concurrentiebeding rechtsgeldig in de arbeidsovereenkomsten worden ingeschreven, behalve voor de categorieën van functies of voor de functies die bij een in paritair comité of paritair subcomité gesloten collectieve arbeidsovereenkomst zijn uitgesloten. Bij ontstentenis van bij vorengenoemde paritaire organen gesloten overeenkomst en na mislukking van de verzoeningsprocedure, kunnen deze categorieën van functies of deze functies worden vastgesteld op ondernemingsniveau volgens de in § 2, tweede en derde lid, van onderhavig artikel bepaalde procedure. <KB 1984-12-14/33, art. 1, 008> <KB 2000-07-20/66, art. 1, 046; Inwerkingtreding : 01-01-2002>
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 50.554 EUR <VARIA 2001-10-30/30, art. M, 048; Inwerkingtreding : 01-01-2002>)
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 51 842 EUR <VARIA 2002-11-07/30, art. M, 055; Inwerkingtreding : 01-01-2003>)
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 52.836 EUR <VARIA 2003-11-28/30, art. M, 057; Inwerkingtreding : 01-01-2004>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 53.825 EUR <VARIA 2004-12-10/30, art. M, 059; Inwerkingtreding : 01-01-2005>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 55.193 EUR <VARIA 2005-12-02/30, art. M, 061; Inwerkingtreding : 01-01-2006>)
```

### employment-contracts-act-1978-recopy-2026-12 p-f95308f099429ce76abbbfe9 (cited by lk-228eea22-b377-41e6-b6d4-39a5ade3e5bb)

```text
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 56.187 EUR <VARIA 2006-12-07/31, art. M, 063; Inwerkingtreding : 01-01-2007>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 57.162 EUR <VARIA 2007-11-30/31, art. M, Inwerkingtreding : 01-01-2008>
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 59.460 EUR <VARIA 2008-11-12/30, art. M, Inwerkingtreding : 01-01-2009>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 60.654 EUR <VARIA 2009-10-27/01, art. M; Inwerkingtreding : 01-01-2010>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 61.071 EUR )<VARIA 2010-11-12/14, art. M; Inwerkingtreding : 01-01-2011>
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 62.934 EUR <VARIA 2011-11-22/01, art. M, 075; Inwerkingtreding : 01-01-2012>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 64.508 EUR <VARIA 2012-10-23/04, art. M; Inwerkingtreding : 01-01-2013>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 65.771 EUR <VARIA 2013-10-25/01, art. M; Inwerkingtreding : 01-01-2014>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 66.406 EUR <VARIA 2014-12-09/01, art. M; Inwerkingtreding : 01-01-2015>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 66.441 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)
De geldigheid van elk concurrentiebeding is bovendien ondergeschikt aan de navolgende voorwaarden :
1° het moet betrekking hebben op soortgelijke activiteiten;
2° het moet geografisch worden beperkt tot de plaatsen waar de werkman de werkgever werkelijk concurrentie kan aandoen, gelet op de aard van de onderneming en haar actieradius. Het mag niet verder reiken dan 's lands grondgebied;
3° het mag niet langer lopen dan twaalf maanden vanaf de dag dat de dienstbetrekking een einde heeft genomen;
4° het moet voorzien in de betaling van een enige en forfaitaire compensatoire vergoeding door de werkgever, tenzij hij binnen een termijn van vijftien dagen te rekenen vanaf het ogenblik van de stopzetting van de overeenkomst afziet van de werkelijke toepassing van het concurrentiebeding.
Het minimumbedrag van die vergoeding is gelijk aan de helft van het brutoloon van de werkman dat overeenstemt met de toepassingsduur van het beding. De basis van dat bedrag wordt gevormd door het brutoloon dat de werkman heeft ontvangen gedurende de maand voorafgaand aan de dag waarop de dienstbetrekking een einde heeft genomen.
Voor de werklieden met een geheel of gedeeltelijk veranderlijk loon wordt dat bedrag voor het veranderlijke gedeelte berekend op het gemiddelde brutoloon van de twaalf maanden die de dag van de beëindiging van de overeenkomst voorafgaan.
Het beding moet, op straffe van nietigheid, worden vastgelegd in een geschrift dat de toepassingsmodaliteiten van de hierboven opgesomde voorwaarden bepaalt. De paritaire comités of de paritaire subcomités kunnen deze modaliteiten nader bepalen in het licht van de voorwaarden die eigen zijn aan hun bedrijfstak.
Het beding dat aan de bepalingen van onderhavig artikel voldoet, heeft geen uitwerking wanneer aan de overeenkomst een einde wordt gemaakt, ofwel [1 gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst]1, ofwel na deze periode door de werkgever zonder dringende reden of door de werkman om dringende reden.
Indien de werkman het concurrentiebeding overtreedt, is hij ertoe gehouden aan de werkgever het bedrag terug te storten dat deze laatste ter toepassing van het in § 2, vijfde lid, 4°, van onderhavig artikel neergelegde beginsel heeft uitgekeerd en hij zal hem daarenboven een gelijkwaardig bedrag moeten betalen. Op verzoek van de werkman kan de rechter evenwel het bedrag van de conventioneel vastgestelde vergoeding verminderen, inzonderheid rekening houdend met de veroorzaakte schade en met de werkelijke duur van de periode tijdens welke het beding werd nagekomen. De rechter kan eveneens, op verzoek van de werkgever een hogere schadeloosstelling toewijzen, onder de verplichting het bewijs te leveren van het bestaan en de omvang van de schade.
```

### employment-contracts-act-1978-recopy-2026-12 p-5c884887b5315d44bf1efc03 (context by lk-228eea22-b377-41e6-b6d4-39a5ade3e5bb)

```text
----------
(1)<W 2013-12-26/08, art. 18, 080; Inwerkingtreding : 01-01-2014>
Afdeling 2.
<Opgeheven bij W 2013-12-26/08, art. 40, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-afab4b4a0761b5a329647668 (context by lk-228eea22-b377-41e6-b6d4-39a5ade3e5bb)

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

### employment-contracts-act-1978-recopy-2026-12 p-de9fd65be2fb90befd11ddbb (cited by lk-228eea22-b377-41e6-b6d4-39a5ade3e5bb)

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

### employment-contracts-act-1978-recopy-2026-12 p-9206c05e2de15eb75ff2a5ee (context by lk-228eea22-b377-41e6-b6d4-39a5ade3e5bb)

```text
Inhoudstafel
TITEL I. _ DE ARBEIDSOVEREENKOMST IN HET ALGEMEEN.
HOOFDSTUK I. _ Algemene bepalingen.
```

### unified-status-act-2013-12-26 p-47141779587a13949be5ac3f (context by lk-228eea22-b377-41e6-b6d4-39a5ade3e5bb)

```text
Art. 111. De opzeggingen betekend vóór de inwerkingtreding van deze wet blijven al hun gevolgen behouden.
```

### unified-status-act-2013-12-26 p-410555a40393beaa1a6aa1c1 (cited by lk-228eea22-b377-41e6-b6d4-39a5ade3e5bb)

```text
Art. 112. De artikelen 13, 18 tot 20, 22 en 74 zijn van toepassing op de arbeidsovereenkomsten waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf 1 januari 2014.
```

### unified-status-act-2013-12-26 p-03bcdd9e4ff062efd4da28e8 (context by lk-228eea22-b377-41e6-b6d4-39a5ade3e5bb)

```text
Art. 113. De mogelijkheid van opzegging van een arbeidsovereenkomst voor een bepaalde tijd of voor een duidelijk omschreven werk, bepaald bij artikel 40, § 2, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, gewijzigd door artikel 15, is slechts van toepassing op dergelijke overeenkomsten gesloten vanaf 1 januari 2014.
```

### employment-contracts-act-1978-recopy-2026-12 p-25e94b8840417e58ae3334f7 (cited by lk-23bf0453-8653-4058-b393-280b2ea1fd70)

```text
Art. 77/3. [1 Ten minste veertien dagen voordat hij artikel 77/4 kan toepassen, moet de werkgever een formulier, overeenkomstig het model vastgelegd door de Minister bevoegd voor Werk, bij aangetekend schrijven ter kennis geven aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is, waarbij hij bewijst dat hij aan de voorwaarden voorzien in artikel 77/1 voldoet.
Indien hij zich beroept op de eerste voorwaarde van artikel 77/1, § 4, voegt hij bij dit formulier de btw-aangiften van de betrokken kwartalen.
De dag van de kennisgeving voorzien in lid 1, moet de werkgever aan de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, aan de vakbondsafvaardiging, een kopie van deze kennisgeving meedelen.]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 20, 071; Inwerkingtreding : 01-01-2012>
```

### employment-contracts-act-1978-recopy-2026-12 p-3e9e65a1d5f3dc52f3c5ac84 (cited by lk-23bf0453-8653-4058-b393-280b2ea1fd70)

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

### employment-contracts-act-1978-recopy-2026-12 p-971537648acec870271398cf (cited by lk-23bf0453-8653-4058-b393-280b2ea1fd70)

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

### employment-contracts-act-1978-recopy-2026-12 p-6518e7ffcbf5dd66faa275b1 (context by lk-23bf0453-8653-4058-b393-280b2ea1fd70)

```text
Art. 77. Het commissieloon waarop de bediende recht heeft, wordt berekend op grond van het maandgemiddelde der commissielonen die hem zijn toegekend gedurende de twaalf maanden vóór de in artikel 28, 2°, bedoelde arbeidsonderbreking en de in de artikelen 70, 71 en 72 bedoelde arbeidsongeschiktheid of in voorkomend geval gedurende het gedeelte van die twaalf maanden tijdens hetwelk hij in dienst was.
HOOFDSTUK II/1. - [1 Regeling van schorsing van de uitvoering van de overeenkomst en regeling van gedeeltelijke arbeid]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 15, 071; Inwerkingtreding : 01-01-2012>
Afdeling 1. - [1 Toepassingsgebied]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 16, 071; Inwerkingtreding : 01-01-2012>
```

### employment-contracts-act-1978-recopy-2026-12 p-3d86d545d956b35cea9d92d8 (context by lk-23bf0453-8653-4058-b393-280b2ea1fd70)

```text
Art. 30quater.<Ingevoegd bij W 2007-04-27/35, art. 57, Inwerkingtreding : 08-05-2007> § 1. De werknemer die is aangesteld als pleegouder door de rechtbank, door een door de gemeenschap erkende dienst voor pleegzorg, door de diensten van l'Aide à la Jeunesse of door het Comité Bijzondere Jeugdbijstand heeft het recht om van het werk afwezig te zijn voor de vervulling van verplichtingen en opdrachten of om het hoofd te bieden aan situaties die voortvloeien uit de plaatsing in zijn gezin van één of meerdere personen die in het kader van die pleegzorg aan hem zijn toevertrouwd. De duur van de afwezigheid mag 5 dagen per jaar niet overschrijden. Indien het pleeggezin bestaat uit twee werknemers, die beiden zijn aangesteld als pleegouder, dienen deze dagen onder hen te worden verdeeld.
§ 2. Onverminderd gunstiger regelingen kan de Koning, na advies van de Nationale Arbeidsraad, op algemene wijze, het aantal dagen, bedoeld in § 1, verhogen.
Vanaf 1 januari 2008 verhoogt de Koning, na advies van de Nationale Arbeidsraad, het aantal dagen, bedoeld in § 1, tot maximum 10 per kalenderjaar en per gezin.
De Koning bepaalt tevens, na advies van de Nationale Arbeidsraad, wat moet worden begrepen onder pleegouder en pleeggezin en stelt de nadere regelen vast voor de uitoefening van het recht op afwezigheid van het werk, inzonderheid de soort plaatsing, de soort verplichtingen, opdrachten en situaties die voortvloeien uit de plaatsing in zijn gezin en de wijze en het tijdstip waarop de werkgever moet verwittigd worden. De Koning kan eveneens het in § 1 bedoelde aantal dagen aanpassen ten aanzien van sommige categorieën van werknemers.
```

### employment-contracts-act-1978-recopy-2026-12 p-56356583f1d75137596b66b9 (cited by lk-23bf0453-8653-4058-b393-280b2ea1fd70, lk-3347dd9d-76b7-46d3-98c8-9c95c2d5478c)

```text
Art. 30quinquies. [1 De uitvoering van de arbeidsovereenkomst wordt geschorst in geval van gebrek aan werk wegens economische oorzaken zoals bepaald in de artikelen 51 en 77/1 tot 77/8 van deze wet.
Het gebrek aan werk bedoeld in het eerste lid moet onafhankelijk zijn van de wil van de werkgever, wat niet het geval is wanneer hij het werk, dat normaal had moeten worden verricht door de werknemers tijdens de duur van de schorsing van de uitvoering van hun arbeidsovereenkomst, uitbesteedt aan derden.
In geval van niet naleving van het tweede lid is de werkgever er toe gehouden om het normale loon te betalen aan zijn werknemer voor de dagen tijdens welke hij aan derden het werk heeft uitbesteed dat normaal wordt uitgevoerd door deze werknemer.]1
----------
(1)<Ingevoegd bij W 2018-01-15/02, art. 8, 086; Inwerkingtreding : 15-02-2018>
```

### employment-contracts-act-1978-recopy-2026-12 p-dee04390cef311544ff6fd7f (cited by lk-23bf0453-8653-4058-b393-280b2ea1fd70, lk-3347dd9d-76b7-46d3-98c8-9c95c2d5478c)

```text
Art. 30sexies. [1 § 1. Onverminderd artikel 30quater, heeft de werknemer die is aangesteld als pleegouder door de rechtbank, door een door de gemeenschap erkende dienst voor pleegzorg, door de diensten van l'Aide à la Jeunesse of door het Comité Bijzondere Jeugdbijstand en die naar aanleiding van een plaatsing in het kader van een langdurige pleegzorg een minderjarig kind in zijn gezin onthaalt, met het oog op de zorg voor dit kind, eenmalig recht op pleegouderverlof gedurende een aaneengesloten periode van maximum zes weken. Indien de werknemer ervoor kiest om niet het toegestane maximum aantal weken pleegouderverlof op te nemen, dient het verlof ten minste een week of een veelvoud van een week te bedragen.
Het pleegouderverlof van zes weken per ouder wordt als volgt opgetrokken voor de pleegouder of voor beide pleegouders samen :
1° met één week vanaf 1 januari 2019;
2° met twee weken vanaf 1 januari 2021;
3° met drie weken vanaf 1 januari 2023;
4° met vier weken vanaf 1 januari 2025;
5° met vijf weken vanaf 1 januari 2027.
De Koning kan een vroegere datum van inwerkingtreding vastleggen voor het recht op de bijkomende weken als bedoeld in het tweede lid, 2° tot en met 5°.
Het tweede lid is enkel van toepassing op aanvragen gebeurd overeenkomstig paragraaf 4 vanaf de inwerkingtreding van de betrokken optrekking en voor zover het pleegouderverlof ten vroegste aanvangt vanaf diezelfde datum van inwerkingtreding.
Indien het pleeggezin bestaat uit twee personen, die beiden zijn aangesteld als pleegouder van het kind, worden de bijkomende weken bedoeld in het tweede lid onderling tussen hen verdeeld, waarbij er, in voorkomend geval, rekening wordt gehouden met het recht op pleegouderverlof van de andere pleegouder als bedoeld in artikel 18bis, § 4, van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen. De Koning kan bepalen op welke wijze de werknemer hiervan het bewijs levert.
De maximumduur van het pleegouderverlof wordt verdubbeld wanneer het kind getroffen is door een lichamelijke of geestelijke ongeschiktheid van ten minste 66 pct of een aandoening heeft die tot gevolg heeft dat ten minste 4 punten toegekend worden in pijler 1 van de medisch-sociale schaal in de zin van de regelgeving betreffende de kinderbijslag of dat tenminste 9 punten toegekend worden in de drie pijlers samen van de medisch-sociale schaal in de zin van de regelgeving betreffende de kinderbijslag.
De maximumduur van het pleegouderverlof wordt met twee weken per pleegouder verlengd ingeval van gelijktijdig onthaal van meerdere minderjarige kinderen naar aanleiding van een plaatsing in het kader van langdurige pleegzorg.
§ 2. Om het recht op pleegouderverlof te kunnen uitoefenen, moet dit verlof een aanvang nemen binnen twaalf maanden volgend op de inschrijving van het kind als deel uitmakend van het gezin van de werknemer in het bevolkingsregister of in het vreemdelingenregister van de gemeente waar hij zijn verblijfplaats heeft.
De Koning kan een ander aanknopingspunt bepalen voor de aanvang van de termijn van twaalf maanden als bedoeld in het eerste lid.
§ 3. Tijdens het pleegouderverlof geniet de werknemer een uitkering, waarvan het bedrag wordt bepaald door de Koning, en die hem wordt uitbetaald in het raam van de verzekering voor geneeskundige verzorging en uitkeringen.
De Koning kan evenwel bepalen dat de werknemer voor een gedeelte van het pleegouderverlof zijn recht op loon blijft behouden ten laste van de werkgever.
§ 4. De werknemer die gebruik wenst te maken van het recht op pleegouderverlof dient zijn werkgever ten minste één maand vóór de opname van het verlof hiervan schriftelijk op de hoogte te brengen. Deze termijn kan in overeenstemming tussen de werkgever en de werknemer worden ingekort.
De kennisgeving gebeurt door middel van een aangetekend schrijven of door overhandiging van een geschrift, waarvan het duplicaat voor ontvangst wordt ondertekend door de werkgever. De kennisgeving dient de begin- en einddatum van het pleegouderverlof te vermelden.
De werknemer dient, uiterlijk op het ogenblik waarop het pleegouderverlof ingaat, aan de werkgever de documenten te verstrekken ter staving van de gebeurtenis die het recht op pleegouderverlof doet ontstaan.
§ 5. De werkgever mag geen handeling stellen die ertoe strekt eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer die gebruik maakt van zijn recht op pleegouderverlof gedurende een periode die ingaat twee maanden vóór de opname van dit verlof en eindigt één maand na het einde ervan, behalve om redenen die vreemd zijn aan de opname van het pleegouderverlof.
```

### employment-contracts-act-1978-recopy-2026-12 p-796512384cb6d4613548a38e (context by lk-23bf0453-8653-4058-b393-280b2ea1fd70)

```text
Art. 77/6.
<Opgeheven bij W 2013-12-26/08, art. 44, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-d566ab74640364c4563b2dd7 (cited by lk-23bf0453-8653-4058-b393-280b2ea1fd70)

```text
Art. 77/7. [1 De bij artikel 77/4 bedoelde regeling van volledige schorsing van de uitvoering van de overeenkomst en de regeling van gedeeltelijke arbeid, kunnen worden ingevoerd voor de periodes voorzien in de in afdeling 1 bedoelde collectieve arbeidsovereenkomsten of ondernemingsplan en dit voor maximaal respectievelijk zestien of zesentwintig kalenderweken per kalenderjaar.
Elke kennisgeving moet betrekking hebben op één kalenderweek of meerdere kalenderweken in geval het gaat om een regeling van volledige schorsing van de uitvoering van de overeenkomst of om een regeling van gedeeltelijke arbeid met ten minste twee arbeidsdagen per week.
Ingeval over eenzelfde jaar de regeling van volledige schorsing van de uitvoering van de overeenkomst en de regeling van gedeeltelijke arbeid met mekaar gecombineerd worden, vormen twee weken van de regelingen van gedeeltelijke arbeid het equivalent van een week volledige schorsing van de uitvoering van de overeenkomst.]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 24, 071; Inwerkingtreding : 01-01-2012>
```

### employment-contracts-act-1978-recopy-2026-12 p-22401e8e653174c47d871eb1 (context by lk-23bf0453-8653-4058-b393-280b2ea1fd70)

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

### employment-contracts-act-1978-recopy-2026-12 p-5dc92cbe5924a21c544a3228 (cited by lk-23bf0453-8653-4058-b393-280b2ea1fd70)

```text
Art. 77/5. [1 § 1. De uitvoering van de overeenkomst kan bij toepassing van artikel 77/4 maar worden geschorst, wanneer de bediende al zijn volledige dagen inhaalrust waarop hij recht heeft ingevolge de artikelen 16 en 26bis van de arbeidswet van 16 maart 1971, de artikelen 7, § 3, en 8, § 3, van de wet van 14 december 2000 tot vaststelling van sommige aspecten van de organisatie van de arbeidstijd in de openbare sector en de artikelen 11 en 12 van de wet van 4 januari 1974 betreffende de feestdagen, reeds heeft toegekend gekregen.
§ 2. De in § 1 bedoelde schorsing moet eveneens worden verdaagd zolang, bij toepassing van artikel 20bis van de arbeidswet van 16 maart 1971, de prestaties van de werknemer de gemiddelde wekelijkse arbeidsduur over de periode die de schorsing van de uitvoering van de overeenkomst voorafgaat, overschrijden.
De werkgever mag volledige rustdagen toekennen om deze gemiddelde wekelijkse arbeidsduur na te leven.]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 22, 071; Inwerkingtreding : 01-01-2012>
```

### rva-communications-royal-decree-2011 p-8b3d3ff67afd7f8765687dd0 (context by lk-23bf0453-8653-4058-b393-280b2ea1fd70)

```text
Art. 1ter.[1 [2 De mededeling aan de Rijksdienst voor Arbeidsvoorziening bedoeld in artikel 51, § 3quater, eerste lid, van de voornoemde wet van 3 juli 1978, moet verricht worden de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst bij gebrek aan werk wegens economische oorzaken in elke kalendermaand of de werkdag die daarop volgt of, indien de werkgever met zekerheid weet dat de uitvoering van de arbeidsovereenkomst werkelijk geschorst zal worden, op zijn vroegst op de vijfde werkdag die voorafgaat aan de voormelde eerste dag.]2
De mededeling vermeldt de volgende gegevens :
1° de naam, het adres en het ondernemingsnummer van de werkgever of de onderneming;
2° de naam, de voornaam, het identificatienummer van de sociale zekerheid van de werkloos gestelde werknemer;
3° de eerste dag waarop de arbeidsovereenkomst in de beschouwde maand geschorst wordt bij gebrek aan werk wegens economische oorzaken;
4° het volledig adres van de plaats waar de werkloos gestelde werknemer die dag normaal zou gewerkt hebben.]1
[2 De werkgever kan de mededeling bedoeld in het eerste lid in voorkomend geval annuleren binnen een termijn die zich situeert tussen de vijfde werkdag die voorafgaat aan de eerste dag van de werkelijke schorsing bedoeld in dit lid en de werkdag die op de voormelde eerste dag volgt.]2
----------
(1)<Ingevoegd bij KB 2012-09-20/23, art. 3, 002; Inwerkingtreding : 01-10-2012>
(2)<KB 2014-02-03/20, art. 3, 003; Inwerkingtreding : 23-03-2014>
```

### rva-communications-royal-decree-2011 p-3f6f20f1d4d1cabc6038cdb5 (cited by lk-23bf0453-8653-4058-b393-280b2ea1fd70)

```text
Art. 2.De mededeling op elektronische wijze, bedoeld in de artikelen 49, [1 § 1, vierde en vijfde lid, en § 2, eerste lid]1, 50, derde lid en 51, § 1, derde lid, en § 2, vijfde lid [2 , § 3quater, eerste lid, en 77/4, § 1, vijfde lid, en § 1/1, eerste lid,]2 van de voornoemde wet van 3 juli 1978, wordt verricht gebruik makend van het daartoe door het beheerscomité van de Rijksdienst voor Arbeidsvoorziening vastgestelde elektronisch adres en van de aldaar geldende identificatieprocedure, aanvaard door het beheerscomité van de Rijksdienst voor Arbeidsvoorziening, die moet toelaten dat de werkgever met zekerheid wordt geïdentificeerd en geauthentificeerd.
De mededeling op elektronische wijze gebeurt door het invullen van een elektronisch formulier. De inhoud van dit formulier wordt door het beheerscomité van de Rijksdienst voor Arbeidsvoorziening vastgesteld, rekening houdend met de gegevens die krachtens de artikelen 49, 50 [2 , 51 en 77/4,]2 van de voornoemde wet van 3 juli 1978 moeten worden meegedeeld. Het formulier wordt beschikbaar gesteld via het in het eerste lid bedoelde elektronisch adres.
[2 De inhoud van de mededeling bedoeld in artikelen 49, § 2, eerste lid, 50, derde lid, 51, § 3quater, eerste lid, en 77/4, § 1/1, eerste lid, van de voornoemde wet van 3 juli 1978 en, in voorkomend geval, de annulering van de mededeling bedoeld in artikel 3bis, wordt door de Rijksdienst voor Arbeidsvoorziening aan de in de mededeling opgenomen werknemers ter kennis gebracht via de beveiligde mailbox bedoeld in artikel 4/2 van de wet van 24 februari 2003 betreffende de modernisering van het beheer van de sociale zekerheid en betreffende de elektronische communicatie tussen ondernemingen en de federale overheid.]2
De werkgever ontvangt per elektronische mededeling een elektronisch ontvangstbewijs dat melding maakt van de datum waarop de mededeling werd verricht, de inhoud van de mededeling en een uniek mededelingsnummer dat gebruikt kan worden om ten aanzien van de instellingen bevoegd voor werkloosheidsverzekering aan te tonen dat de mededeling voor de betreffende werknemer werd verricht.
----------
(1)<KB 2012-09-20/23, art. 4, 002; Inwerkingtreding : 01-10-2012>
(2)<KB 2016-07-12/03, art. 5, 004; Inwerkingtreding : 01-08-2016>
```

### rva-communications-royal-decree-2011 p-4898a6b9595ce88a1bdb7642 (cited by lk-23bf0453-8653-4058-b393-280b2ea1fd70)

```text
Art. 3.§ 1. De mededelingen op elektronische wijze bedoeld in artikel 2, eerste lid, mogen worden vervangen door een mededeling bij een ter post aangetekende brief die verzonden wordt aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is, in de hierna vermelde gevallen :
1° het betreft de eerste mededeling ingevolge een schorsing van de uitvoering van de arbeidsovereenkomst. Voor de toepassing van deze voorwaarde wordt geen rekening gehouden met de mededelingen die werden verstuurd buiten de periode van 24 maanden, gerekend van datum tot datum, voorafgaand aan het tijdstip van de nieuwe mededeling, noch met de mededeling bedoeld in 2°;
2° de mededeling gebeurt in een periode van vrijstelling van mededeling op elektronische wijze, toegekend door de directeur van het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is. De directeur kent de vrijstelling toe voor een periode van 24 maanden indien de werkgever aantoont dat hij niet over de nodige geïnformatiseerde middelen beschikt om een mededeling op elektronische wijze te verzenden. Mits indiening van een nieuwe aanvraag kan het voordeel van deze bepaling opnieuw worden toegekend;
3° de mededeling kan ingevolge technische problemen, waarvan het bewijs wordt toegevoegd in het ter post aangetekend schrijven betreffende de mededeling, niet via elektronische weg worden verricht.
Onverminderd de gegevens die krachtens de artikelen 49, 50 en 51 van de voornoemde wet van 3 juli 1978 moeten meegedeeld worden, moet de mededeling bij een ter post aangetekende brief melding maken van de naam van de werkgever, zijn adres en zijn ondernemingsnummer.
§ 2. Voor de toepassing van § 1 [1 ...]1 wordt een faxbericht gelijkgesteld met een ter post aangetekende brief.
----------
(1)<KB 2012-09-20/23, art. 5, 002; Inwerkingtreding : 01-10-2012>
```

### rva-communications-royal-decree-2011 p-0eddaaf67c2a9466f937f0ee (context by lk-23bf0453-8653-4058-b393-280b2ea1fd70)

```text
Art. 3bis. [1 De annulering bedoeld in artikel 1ter, derde lid, wordt verricht volgens de nadere regelen bepaald in de artikelen 2 en 3.]1
----------
(1)<Ingevoegd bij KB 2014-02-03/20, art. 4, 003; Inwerkingtreding : 23-03-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-1f9b13dc7d9fba9deffcaef5 (context by lk-34226886-e6d5-4ec7-bbdb-fc7ab95d92ac)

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

### employment-contracts-act-1978-recopy-2026-12 p-24cc75b0a494051994f30f12 (cited by lk-34226886-e6d5-4ec7-bbdb-fc7ab95d92ac)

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

### employment-contracts-act-1978-recopy-2026-12 p-e882fa7a412059bcaf4a9a7e (context by lk-34226886-e6d5-4ec7-bbdb-fc7ab95d92ac)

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

### employment-contracts-act-1978-recopy-2026-12 p-e0939b533a03a3e41ab1caf9 (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 40.[1 § 1. Is de overeenkomst voor een bepaalde tijd of voor een duidelijk omschreven werk aangegaan, dan is de partij die de overeenkomst beëindigt zonder dringende reden vóór het verstrijken van de termijn gehouden de andere partij een vergoeding te betalen, die gelijk is aan het bedrag van het loon dat verschuldigd is tot het bereiken van die termijn, zonder echter het dubbel te mogen overtreffen van het loon dat overeenstemt met de duur van de opzeggingstermijn die in acht had moeten worden genomen indien de overeenkomst zonder tijdsbepaling was gesloten.
§ 2. In afwijking van paragraaf 1, kan elke partij de overeenkomst die voor een bepaalde tijd of voor een duidelijk omschreven werk is aangegaan vóór het verstrijken van de termijn zonder dringende reden beëindigen tijdens de eerste helft van de overeengekomen duurtijd en zonder dat de periode waarin opzegging mogelijk is zes maanden kan overschrijden, mits naleving van de opzeggingstermijnen bepaald in artikel 37/2.
De bepalingen van artikel 37, § 1, gelden voor de in het eerste lid bedoelde opzeggingstermijnen.
De opzeggingstermijnen bedoeld in het eerste lid nemen een aanvang overeenkomstig artikel 37/1.
De partij die de overeenkomst bedoeld in het eerste lid, vóór het verstrijken van de termijn, tijdens de eerste helft van de overeengekomen duurtijd van de overeenkomst en zonder dat de periode van zes maanden is overschreden, beëindigt zonder dringende reden en zonder inachtneming van de opzeggingstermijn vastgesteld in het eerste lid, is gehouden de andere partij een vergoeding te betalen die gelijk is aan het loon dat overeenstemt met hetzij de duur van de opzeggingstermijn bepaald in het eerste lid, hetzij het resterende gedeelte van die termijn.
§ 3. Wanneer de partijen verscheidene opeenvolgende arbeidsovereenkomsten voor een bepaalde tijd of voor een duidelijk omschreven werk hebben gesloten waarvan de opeenvolging gerechtvaardigd is overeenkomstig artikel 10 of 10bis, kan de mogelijkheid van opzegging bepaald bij paragraaf 2 slechts worden toegepast op de eerste overeenkomst die de partijen hebben gesloten.
§ 4. De opzeggingsvergoeding die verschuldigd is met toepassing van dit artikel, wordt berekend overeenkomstig artikel 39.
§ 5. Onverminderd het bepaalde in paragrafen 1 en 2, betaalt de werkgever die het bepaalde in artikel 40 van de arbeidswet van 16 maart 1971 niet in acht neemt, de in het derde lid van voormeld artikel 40 voorziene vergoeding.]1
----------
(1)<W 2013-12-26/08, art. 15, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-3f8f1312406a9590e3564e0a (cited by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 41.[1 § 1. Tijdens de opzeggingstermijn mag de werknemer, binnen de grenzen bepaald in de paragrafen 2 tot 4, met behoud van loon van het werk wegblijven om een nieuwe dienstbetrekking te zoeken.
§ 2. Tijdens de laatste zesentwintig weken van de opzeggingstermijn mag de werknemer van dit recht om van het werk afwezig te zijn een- of tweemaal per week gebruik maken mits de duur van deze afwezigheid in totaal niet meer dan een arbeidsdag per week bedraagt. Tijdens de voorafgaande periode mag hij slechts één halve dag per week afwezig zijn.
§ 3. In afwijking van paragraaf 2, mag de werknemer die geniet van een outplacementbegeleiding bedoeld in hoofdstuk V van de wet van 5 september 2001 tot verbetering van de werkgelegenheidsgraad van de werknemers, tijdens de volledige duur van de opzeggingstermijn een- of tweemaal per week van het werk afwezig zijn mits de duur van deze afwezigheid in totaal niet meer dan een arbeidsdag per week bedraagt.
§ 4. De bepalingen van de paragrafen 2 en 3 zijn van toepassing op de deeltijds tewerkgestelde werknemer, evenwel in verhouding tot de duur van zijn arbeidsprestaties.]1
----------
(1)<W 2013-12-26/08, art. 16, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-6a6e3656004858526df9ce7c (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 42. De kwijting voor saldo van rekening door de werknemer afgegeven op het ogenblik dat de overeenkomst een einde neemt, betekent voor de werknemer niet dat hij van zijn rechten afziet.
HOOFDSTUK V. _ Bijzondere bepalingen betreffende de minderjarige werknemers.
```

### employment-rate-outplacement-act-2001-09-05 p-26d8645c61a151589361c500 (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 11/5.[1 § 1. Wanneer de arbeidsovereenkomst door de werkgever wordt beëindigd met een vergoeding die berekend wordt op het lopend loon dat overeenstemt hetzij met de duur van een opzeggingstermijn van minstens 30 weken, hetzij met het resterende gedeelte van die termijn, heeft de werknemer recht op een ontslagpakket bestaande uit :
1° een outplacementbegeleiding van 60 uren ter waarde van één twaalfde van het jaarloon van het kalenderjaar die het ontslag voorafgaat, met een minimumwaarde van 1.800 euro en een maximumwaarde van 5.500 euro. Ingeval de arbeidsregeling van de werknemer deeltijds is, wordt deze minimum- en maximumvork herleid aan de hand van de tewerkstellingsbreuk. De outplacementbegeleiding wordt gewaardeerd op 4 weken loon;
2° een opzeggingsvergoeding die overeenstemt hetzij met de duur van een opzeggingstermijn van minstens 30 weken, hetzij met het resterende gedeelte van die termijn, waarop vier weken worden aangerekend voor de waarde van de outplacementbegeleiding.
§ 2. De bij § 1 bedoelde werknemer heeft recht op een outplacementbegeleiding gedurende een maximumperiode van twaalf maanden onder de navolgende voorwaarden en nadere regels :
1° gedurende een termijn van maximum twee maanden, te rekenen vanaf de aanvangsdatum van het outplacementprogramma, krijgt de werknemer, in totaal, twintig uren begeleiding behalve wanneer hij de werkgever verwittigd heeft dat hij een betrekking bij een nieuwe werkgever heeft of een beroepsbezigheid als zelfstandige en dat hij die begeleiding niet wenst aan te vatten;
2° de begeleiding wordt voortgezet gedurende een daaropvolgende termijn van maximum vier maanden ten belope van, in totaal, twintig uren behalve wanneer de werknemer de werkgever verwittigd heeft dat hij een betrekking bij een nieuwe werkgever heeft of een beroepsbezigheid als zelfstandige en dat hij de begeleiding niet wenst voort te zetten;
3° de begeleiding wordt nogmaals voortgezet gedurende een daaropvolgende termijn van maximum zes maanden ten belope van, in totaal, twintig uren behalve wanneer de werknemer de werkgever verwittigd heeft dat hij een betrekking bij een nieuwe werkgever of een beroepsbezigheid als zelfstandige heeft en dat hij de begeleiding niet wenst voort te zetten;
4° de bij het tweede en derde lid bedoelde verwittiging onderbreekt de outplacementbegeleiding.
§ 3. Wanneer de werknemer, die de werkgever verwittigd heeft dat hij een betrekking bij een nieuwe werkgever heeft, deze betrekking verliest binnen drie maanden na de indiensttreding, wordt op zijn verzoek de outplacementbegeleiding aangevat of hervat. In geval van hervatting, vangt deze aan in de fase waarin het outplacementprogramma werd onderbroken en voor de nog overblijvende uren. De begeleiding neemt in elk geval een einde bij het verstrijken van de periode van twaalf maanden nadat zij werd aangevat.]1
[2 § 4. In afwijking van paragraaf 1 heeft de werknemer die, aan de hand van geneeskundige getuigschriften van zijn behandelende arts, alsook, indien de werkgever daartoe het initiatief neemt, van een tweede arts die door de werkgever wordt aangesteld, binnen de zeven dagen vanaf de dag waarop hij kennis heeft genomen van zijn ontslag aantoont dat hij medisch ongeschikt is om een outplacementbegeleiding te volgen, geen recht op de in § 1, 1°, bedoelde outplacementbegeleiding. In dat geval mag de werkgever geen vier weken aanrekenen op de in § 1, 2°, bedoelde opzeggingsvergoeding.]2
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 81, 011; Inwerkingtreding : 01-01-2014>
(2)<W 2018-01-15/02, art. 52, 020; Inwerkingtreding : 15-02-2018>
```

### employment-rate-outplacement-act-2001-09-05 p-fe8540e0ece8047cbe237769 (cited by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 11/6. [1 § 1. Wanneer een arbeidsovereenkomst door de werkgever wordt beëindigd met inachtneming van een opzeggingstermijn, berekend overeenkomstig de bepalingen van voormelde wet van 3 juli 1978 en de artikelen 67 tot 69, van minstens 30 weken, heeft de werknemer recht op een ontslagpakket bestaande uit :
1° een outplacementbegeleiding van 60 uren. De tijd die wordt besteed aan deze outplacementbegeleiding wordt aangerekend op de tijd gedurende dewelke de werknemer met behoud van loon van het werk mag wegblijven om een nieuwe dienstbetrekking te zoeken krachtens artikel 41 van voormelde wet van 3 juli 1978;
2° een opzeggingstermijn, overeenkomstig de bepalingen van de wet van 3 juli 1978 en de artikelen 67 tot 69, van minstens 30 weken.
§ 2. Wanneer de werknemer, die de werkgever verwittigd heeft dat hij een betrekking bij een nieuwe werkgever heeft, deze betrekking verliest binnen drie maanden na de indiensttreding, wordt op zijn verzoek de outplacementbegeleiding aangevat of hervat. In geval van hervatting, vangt het outplacementprogramma aan voor de nog overblijvende uren. De begeleiding neemt in elk geval een einde bij het verstrijken van de periode van twaalf maanden nadat zij werd aangevat.
§ 3. De werknemer die, tijdens de opzeggingstermijn, aan de arbeidsovereenkomst een einde maakt met een verkorte opzeggingstermijn wanneer hij een andere betrekking heeft gevonden, behoudt het recht op een outplacementbegeleiding tot drie maanden nadat de arbeidsovereenkomst bij zijn vorige werkgever een einde heeft genomen. Indien de begeleiding reeds was aangevat, vangt de hervatting aan voor de nog overblijvende uren. De begeleiding neemt in elk geval een einde bij het verstrijken van de periode van twaalf maanden nadat zij werd aangevat.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 82, 011; Inwerkingtreding : 01-01-2014>
```

### employment-rate-outplacement-act-2001-09-05 p-ea64daa6cc8e1070b359d99f (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 11/7. [1 § 1. Wanneer de arbeidsovereenkomst door de werkgever wordt beëindigd met een vergoeding die overeenstemt hetzij met de duur van een opzeggingstermijn van minstens 30 weken, hetzij met het resterende gedeelte van die termijn, doet de werkgever binnen een termijn van vijftien dagen nadat de arbeidsovereenkomst een einde heeft genomen, schriftelijk een geldig outplacementaanbod aan de werknemer.
§ 2. Indien de werkgever binnen de voormelde termijn van vijftien dagen geen outplacementbegeleiding aan de werknemer aanbiedt, stelt deze laatste de werkgever binnen 39 weken na het verstrijken van die termijn schriftelijk in gebreke.
§ 3. De werkgever doet binnen een termijn van vier weken na het tijdstip van de ingebrekestelling aan de werknemer schriftelijk een geldig outplacementaanbod.
§ 4. De werknemer beschikt over een termijn van vier weken, te rekenen vanaf het tijdstip van het aanbod door de werkgever, om al dan niet zijn schriftelijke instemming met dit aanbod te geven.
§ 5. De werknemer mag ten vroegste op het ogenblik waarop de opzegging wordt gegeven zijn instemming geven om de outplacementbegeleiding aan te vatten.
Het geschrift, waarbij de werknemer zijn instemming geeft, mag enkel betrekking hebben op outplacement als zodanig.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 83, 011; Inwerkingtreding : 01-01-2014>
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-3ded8916a024bcddd03c9fd6 (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
om een einde te stellen aan de arbeidsovereenkomst (afdelingen 1 en 3 force majeure médicale pour mettre fin au contrat de travail (sections
van hoofdstuk V van de voormelde wet van 5 september 2001). 1ère et 3 du chapitre V de la loi du 5 septembre 2001) précitée.
HOOFDSTUK II. — Recht op outplacement CHAPITRE II. — Droit au reclassement professionnel
voor sommige oudere werknemers pour certains travailleurs âgés
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-0b878b415bae24256ef2479b (cited by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 3. De arbeider wiens werkgever de arbeidsovereenkomst heeft Art. 3. L’ouvrier dont l’employeur a mis fin au contrat de travail et
beëindigd en die de leeftijd van 45 jaar heeft bereikt op het moment qui a atteint l’âge de 45 ans au moment où le congé est donné et qui
waarop het ontslag is gegeven en die geniet van een opzegtermijn of bénéficie d’un préavis inférieur ou d’une indemnité compensatoire de
een compenserende opzegvergoeding van minder dan 30 weken, heeft préavis inférieure à 30 semaines, a droit à une procédure de reclasse-
recht op outplacement-begeleiding zoals bepaald door deze collectieve ment professionnel telle qu’elle est fixée par cette convention collective
arbeidsovereenkomst, zonder afbreuk te doen aan de bepalingen van de travail, sans préjudice des dispositions de la convention collective de
collectieve arbeidsovereenkomst nr. 82bis van 17 juli 2007 en van travail no 82bis du 17 juillet 2007 et de la section 2 du chapitre V de la
afdeling 2 van hoofdstuk V van de wet van 5 september 2001 tot de loi du 5 septembre 2001 visant à améliorer le taux d’emploi des
verbetering van de werkgelegenheidsgraad van de werknemers. travailleurs.
Heeft eveneens recht op een outplacementbegeleiding zoals bepaald A également droit à une procédure de reclassement professionnel
in deze collectieve arbeidsovereenkomst, de arbeider die de leeftijd van telle que fixée par cette convention collective de travail, l’ouvrier qui a
40 jaar heeft bereikt, die geniet van een opzegtermijn of een compen- atteint l’âge de 40 ans, qui bénéficie d’un préavis inférieur ou d’une
serende opzegvergoeding van minder dan 30 weken, en die behoort tot indemnité compensatoire de préavis inférieure à 30 semaines, et qui
de categorie I en IA. Deze maatregel wil voorkomen dat de arbeider appartient à la catégorie salariale I et IA. Cette mesure vise à éviter que
voortijdig de arbeidsmarkt verlaat. l’ouvrier quitte prématurément le marché du travail.
Commentaar bij artikel 3, lid 2 Commentaire sur l’article 3, alinéa 2
De sociale partners in de bouwsector vinden het passend en Les partenaires sociaux du secteur de la construction sont d’avis qu’il
noodzakelijk om de bedoelde 40-plussers van een outplacement te laten est approprié et nécessaire d’offrir le reclassement professionnel aux
genieten. Hierdoor wordt ervoor gezorgd dat ze de arbeidsmarkt niet ouvriers concernés âgés de 40 ans ou plus. De cette manière, il est
voortijdig verlaten, dit door de extra ondersteuning in verband met de assuré qu’ils ne quittent pas prématurément le marché du travail, grâce
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-dd6d9f4f925924ef38ada47a (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
re-integratie in de bouwarbeidsmarkt, die bovendien sterk gekenmerkt au soutien supplémentaire dans la réintégration dans le marché du
wordt door de knelpuntberoepen. travail construction, qui est en plus caractérisé par des fonctions
critiques.
Een lagere leeftijd dan deze vervat in de collectieve arbeidsovereen- Un âge plus bas que dans la convention collective de travail no 82bis
komst nr. 82bis is gerechtvaardigd omdat de loopbaan in de bouwsector est justifié car la carrière professionnelle est plus courte dans le secteur
korter is. De leeftijd van 40 jaar is gekozen als de gemiddelde leeftijd de la construction. L’âge de 40 ans a été choisi comme un âge moyen à
vanaf wanneer de bedoelde arbeiders moeilijkheden ondervinden om partir duquel les ouvriers concernés éprouvent des difficultés à
een nieuwe job te vinden. Deze situatie doet zich in de regel niet voor retrouver un nouvel emploi. Cette situation ne se présente en général
bij arbeiders onder de 40 jaar. pas pour les ouvriers de moins de 40 ans.
Het recht op outplacement wordt uitgebreid tot arbeiders jonger dan Le droit au reclassement professionnel est étendu à des ouvriers de
45 jaar, die genieten van een opzegtermijn of een compenserende moins de 45 ans, qui bénéficient d’un préavis inférieur ou d’une
opzegvergoeding van minder dan 30 weken, op voorwaarde dat indemnité compensatoire de préavis inférieure à 30 semaines, à la
dergelijke begeleiding (1) het voorwerp uitmaakt van een akkoord op condition (1) qu’un tel accompagnement fasse l’objet d’un accord
ondernemingsvlak in geval van herstructurering of (2) bij bedrijven conclu au niveau de l’entreprise dans le cas d’une restructuration, ou
erkend in moeilijkheden of (3) bij sluiting of faling van de onderne- (2) qu’il s’agisse d’une entreprise reconnue comme étant en difficultés
ming. ou (3) en cas de fermeture ou de faillite de l’entreprise.
Voor de herplaatsing van de arbeiders die werden ontslagen ten Pour le reclassement professionnel d’ouvriers licenciés suite à une
gevolge van een faillissement zal Constructiv een beroep doen op de faillite, Constructiv fera appel aux moyens publics mis à disposition
publieke middelen die daarvoor ter beschikking worden gesteld pour ce type de situation (par exemple le ″Sociaal Interventiefonds″ du
(bijvoorbeeld Sociaal Interventiefonds van de VDAB, de Waalse VDAB, les ″cellules de reconversion″ wallonnes,...).
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-866bc7abacc2acd323f1d8af (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 14. Wanneer de arbeider, die Constructiv verwittigd heeft dat Art. 14. Lorsque l’ouvrier qui a averti Constructiv qu’il a trouvé un
hij een betrekking bij een nieuwe werkgever heeft, deze betrekking emploi auprès d’un nouvel employeur, perd cet emploi dans les trois
verliest binnen drie maanden na de indiensttreding, wordt op zijn mois suivant son entrée en service, la procédure de reclassement
verzoek de outplacementbegeleiding hervat en opnieuw aangevangen professionnel reprend à sa demande. Elle débute alors à la phase
in de fase waarin het outplacementprogramma werd onderbroken en pendant laquelle le programme de reclassement avait été interrompu et
voor de nog overblijvende uren. De arbeider dient zijn verzoek hiertoe pour les heures restantes. L’ouvrier doit adresser à cet effet sa demande
schriftelijk in bij Constructiv binnen een termijn van één maand na het par écrit à Constructiv dans un délai d’un mois suivant la perte de ce
verlies van de nieuwe dienstbetrekking. nouvel emploi.
De arbeider die ontslagen werd en een nieuwe betrekking heeft L’ouvrier qui a été licencié et qui a trouvé un nouvel emploi sans faire
gevonden zonder een beroep te hebben gedaan op het sectorale appel à la procédure sectorielle de reclassement professionnel, conserve
outplacement, behoudt het recht op een volledige outplacementbege- néanmoins le droit au programme complet d’aide au reclassement dans
leiding wanneer hij bij de nieuwe werkgever binnen het jaar ontslagen le cas où il serait licencié dans l’année par son nouvel employeur.
wordt.
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-41f78b25fbc12f2017e5e2d7 (cited by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 15. Wanneer de begeleiding plaatsvindt tijdens de opzegging- Art. 15. Lorsque l’aide au reclassement s’effectue pendant la presta-
stermijn worden vanaf het begin van de begeleiding de afwezigheids- tion du préavis, les jours d’absence, pris conformément à l’article 41 de
dagen, bepaald door artikel 41 van de wet van 3 juli 1978 betreffende de la loi du 3 juillet 1978 relative aux contrats de travail, prévus pour
arbeidsovereenkomsten, om een nieuwe betrekking te zoeken vermin- rechercher un nouvel emploi, sont diminués, dès le début de l’aide au
derd met de uren van begeleiding ten belope van, naargelang het geval, reclassement, du nombre d’heures consacrées à l’aide au reclassement,
een halve arbeidsdag of een arbeidsdag per week. ce à concurrence, selon le cas, d’une demi-journée de travail ou d’une
journée de travail par semaine.
HOOFDSTUK V. — Specifieke bepalingen over het sectoraal outplacement in CHAPITRE V. — Dispositions spécifiques pour le reclassement professionnel
toepassing van de algemene regeling van outplacement sectoriel en application du régime général de reclassement professionnel
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-539e1c2df114f347df85d533 (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 16. Voor de arbeiders die in toepassing van afdeling 1 van Art. 16. Pour les ouvriers qui, en application de la section 1ère du
hoofdstuk V van de voormelde wet van 5 september 2001 recht hebben chapitre V de la loi du 5 septembre 2001 précitée, ont droit à une aide
op een outplacementbegeleiding en waarvan de uitvoering door de au reclassement professionnel et dont la mise en œuvre a été confiée par
werkgever wordt toevertrouwd aan Constructiv, organiseert deze l’employeur à Constructiv, ce dernier organise une aide au reclassement
laatste een outplacementbegeleiding. Tijdens de uitvoering van deze professionnel. Lors de l’exécution de cette mission, Constructiv prendra
opdracht houdt Constructiv rekening met de kwaliteitscriteria die en compte les critères de qualité fixés par ou en vertu de l’article 11/4,
bepaald zijn door of krachtens artikel 11/4, § 2 van bovenvermelde wet § 2 de la loi du 5 septembre 2001 précitée.
van 5 september 2001.
BELGISCH STAATSBLAD — 09.10.2024 — MONITEUR BELGE 118681
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-1eb2a3c6dc9aa0f6ae1c7595 (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition du Ministre du Travail,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-06db199d5746754c256112d9 (cited by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 14 september 2023, du 14 septembre 2023, reprise en annexe, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de Commission paritaire de la construction, relative à l’organisation d’un
organisatie van een sectoraal outplacement. reclassement professionnel sectoriel.
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-1c22162b047433d3c85d1c9f (cited by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a le Travail dans ses attributions est chargé de
van dit besluit. l’exécution du présent arrêté.
Gegeven te Brussel, 1 september 2024. Donné à Bruxelles, le 1er septembre 2024.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre du Travail,
P.-Y. DERMAGNE P.-Y. DERMAGNE
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 14 september 2023 Convention collective de travail du 14 septembre 2023
Organisatie van een sectoraal outplacement (Overeenkomst geregis- Organisation d’un reclassement professionnel sectoriel (Convention
treerd op 20 november 2023 onder het nummer 183902/CO/124) enregistrée le 20 novembre 2023 sous le numéro 183902/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-009f716ae960c5abc928a8c5 (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing Article 1er. Cette convention collective de travail s’applique aux
op de werkgevers en arbeiders van de ondernemingen die tot de employeurs et ouvriers des entreprises relevant de la compétence de la
bevoegdheid behoren van het Paritair Comité voor het bouwbedrijf. Commission paritaire de la construction.
118678 BELGISCH STAATSBLAD — 09.10.2024 — MONITEUR BELGE
In deze collectieve arbeidsovereenkomst verstaat men onder : Dans cette convention collective de travail, on entend par :
- ″arbeiders″ : de arbeiders en arbeidsters; - ″ouvriers″ : les ouvriers et les ouvrières;
- ″Constructiv″ : het fonds voor bestaanszekerheid opgericht voor de - ″Constructiv″ : le fonds de sécurité d’existence institué pour le
sector van het bouwbedrijf (PC 124). secteur de la construction (CP 124).
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-cee405e355afe2724b130933 (cited by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
BELGISCH STAATSBLAD — 09.10.2024 — MONITEUR BELGE 118677
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-756ad077f3e3ea466692ed3e (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 4. De aanvullende premie wordt betaald door de werkgever die Art. 4. La prime supplémentaire est payée par l’employeur qui peut
deze kan terugvorderen bij het sociaal fonds, inclusief de verschuldigde la récupérer auprès du fonds social, y compris la cotisation due par
werkgeversbijdrage. l’employeur.
De aanvragen tot terugbetaling kunnen ingediend worden tijdens de Les demandes de remboursement peuvent être introduites au cours
3 kalenderjaren die volgen op het kalenderjaar waarin de premies des 3 années calendriers suivant l’année calendrier au cours de laquelle
werden uitbetaald. les primes ont été payées.
Na afloop van deze periode vervalt het recht op terugbetaling. À l’issue de cette période le droit au remboursement s’éteint.
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-a270bfe29fb49d05465928cd (cited by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 17. Indien de arbeidsovereenkomst door de werkgever wordt Art. 17. Lorsque le contrat de travail est résilié par l’employeur
beëindigd met een opzegtermijn van minstens 30 weken, zijn de moyennant un préavis d’au moins 30 semaines, les dispositions
volgende bepalingen van toepassing : suivantes sont d’application :
- De outplacementbegeleiding heeft een duurtijd van 60 uren. De tijd - L’aide au reclassement professionnel a une durée de 60 heures. Le
die wordt besteed aan deze outplacementbegeleiding wordt aangere- temps qui est consacré à cette aide au reclassement professionnel est
kend op de tijd gedurende dewelke de arbeider met behoud van loon imputé sur la durée pendant laquelle le travailleur peut s’absenter du
van het werk mag wegblijven om een nieuwe dienstbetrekking te travail, avec maintien du salaire, afin de chercher un nouvel emploi en
zoeken krachtens artikel 41 van voormelde wet van 3 juli 1978. vertu de l’article 41 de la loi du 3 juillet 1978 précitée.
- Binnen de 4 weken na de aanvang van de opzeggingstermijn doet - Dans un délai de 4 semaines après le début du délai de préavis,
de werkgever een outplacementaanbod door schriftelijk de concrete l’employeur fait par écrit une offre de reclassement reprenant les
gegevens mede te delen over de outplacementbegeleiding bij Constructiv. données concrètes relatives à l’accompagnement proposé par Cons-
tructiv.
- De arbeider beschikt over een termijn van 4 weken, te rekenen vanaf - A compter du moment où l’offre lui a été faite par l’employeur,
het tijdstip van het aanbod door de werkgever, om al dan niet zijn l’ouvrier dispose d’un délai de 4 semaines pour donner ou non son
schriftelijke instemming met dit aanbod te geven. De outplacementbe- consentement par écrit à cette offre. Le programme d’aide au reclasse-
geleiding mag slechts aangevat worden nadat de betrokken arbeider ment ne peut débuter qu’après que l’ouvrier concerné ait donné son
zijn instemming heeft gegeven. accord.
- In geval van instemming stelt de werkgever Constructiv in kennis - En cas d’accord, l’employeur transmet toutes les informations utiles
van alle nuttige gegevens over de ontslagen arbeider. Desgevallend concernant l’ouvrier licencié à Constructiv. Le cas échéant, l’employeur
meldt de werkgever de concrete en nuttige gegevens van de ontslagen transmet les informations concrètes et utiles concernant l’ouvrier
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-fe3f18ff4737f949c64ade3a (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
arbeider aan de plaatselijke werkgeversorganisatie, vertegenwoordigd licencié à l’organisation patronale locale, représentée au sein de la
in het Paritair Comité voor het bouwbedrijf, welke op haar beurt Commission paritaire de la construction, qui à son tour les fait parvenir
Constructiv in kennis stelt. à Constructiv.
- Wanneer de arbeider, die Constructiv verwittigd heeft dat hij een - Lorsque l’ouvrier qui a averti Constructiv qu’il a trouvé un emploi
betrekking bij een nieuwe werkgever heeft, deze betrekking verliest auprès d’un nouvel employeur perd cet emploi dans les trois mois
binnen drie maanden na de indiensttreding, wordt op zijn verzoek de suivant son entrée en service, l’aide au reclassement professionnel
outplacementbegeleiding aangevat of hervat. De arbeider dient zijn débute ou reprend à sa demande. L’ouvrier doit adresser à cet effet sa
verzoek hiertoe schriftelijk in bij Constructiv binnen een termijn van demande par écrit à Constructiv dans un délai d’un mois suivant la
één maand na het verlies van de nieuwe dienstbetrekking. In geval van perte de ce nouvel emploi. En cas de reprise, celle-ci débute à la phase
hervatting, vangt het outplacementprogramma aan voor de nog pendant laquelle le programme de reclassement professionnel avait été
overblijvende uren. De begeleiding neemt in elk geval een einde bij het interrompu et pour les heures encore restantes. L’aide au reclassement
verstrijken van de periode van twaalf maanden nadat zij werd prend en tout cas fin à l’expiration de la période de douze mois après
aangevat. qu’elle a débuté.
- De arbeider die, tijdens de opzeggingstermijn, aan de arbeidsover- - L’ouvrier qui, pendant le délai de préavis, met fin au contrat de
eenkomst een einde maakt met een verkorte opzeggingstermijn travail moyennant un préavis réduit lorsqu’il a trouvé un autre emploi,
wanneer hij een andere betrekking heeft gevonden, behoudt het recht conserve le droit de bénéficier d’une aide au reclassement professionnel
op een outplacementbegeleiding tot drie maanden nadat de arbeids- jusqu’à trois mois après que le contrat de travail chez son employeur
overeenkomst bij zijn vorige werkgever een einde heeft genomen. De précédent a pris fin. L’ouvrier doit adresser par écrit sa demande à cet
arbeider dient zijn verzoek hiertoe schriftelijk in bij Constructiv binnen effet à Constructiv dans un délai d’un mois suivant la perte de ce
een termijn van één maand na het verlies van de nieuwe dienstbetrek- nouvel emploi. Si l’aide au reclassement avait déjà débuté, la reprise
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-17033e0032462715d4293e1c (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 8. In de collectieve arbeidsovereenkomst van 17 november 2022 betreffende de uitvoering van hoofdstuk 9 - Opleidingsplannen van de wet van 3 oktober 2022 houdende diverse arbeidsbepalingen (registratienummer : 176761/CO/124), zoals gewijzigd en verlengd bij de collectieve arbeidsovereenkomsten van 26 juni 2023, van 3 juli 2025 en 11 december 2025 (registratienummers : 181721/CO/124, 194542/CO/124 en 197114/CO/124), wordt artikel 8 vervangen door de volgende bepaling :
"Art. 8. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Zij treedt in werking op 1 november 2022 en verstrijkt op 31 december 2026.".
HOOFDSTUK III. - Verlenging van de collectieve arbeidsovereenkomst betreffende de organisatie van het sectoraal outplacement
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-b6ca515416c651065e621c86 (cited by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 9. In de collectieve arbeidsovereenkomst van 14 september 2023 betreffende de organisatie van een sectoraal outplacement (registratienummer : 183902/CO/124), waarvan de geldigheidsduur werd verlengd door de collectieve arbeidsovereenkomsten 3 juli 2025 en 11 december 2025 (registratienummers : 194542/CO/124 en 197114/CO/124), wordt artikel 24 vervangen door de volgende bepalingen :
"Art. 24. Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2023 en verstrijkt op 31 december 2026.
In afwijking op het vorige lid hebben de specifieke bepalingen over het sectoraal outplacement in toepassing van de bijzondere regeling wanneer de werkgever zich beroept op medische overmacht om een einde te stellen aan de arbeidsovereenkomst, alsook de terugbetaling van de kosten in het kader van deze regeling, een einde genomen op 31 maart 2024, gelet op de inwerkingtreding op 1 april 2024 van artikel 165 van de programmawet van 26 december 2022 (opheffing van afdeling 3 van hoofdstuk V van de wet van 5 september 2001 tot de verbetering van de werkgelegenheidsgraad van de werknemers).
Het paritair comité zal jaarlijks een evaluatie maken over de resultaten van de outplacementbegeleiding. Hiertoe zal Constructiv de nodige gegevens ter beschikking stellen.".
HOOFDSTUK IV. - Geldigheidsduur
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-0ebf6cebaec868fc0a59dfe9 (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 10. Deze collectieve arbeidsovereenkomst is gesloten voor een bepaalde duur. Ze treedt in werking op 1 april 2026 en houdt op van kracht te zijn op 31 december 2026.
Gezien om te worden gevoegd bij het koninklijk besluit van 27 augustus 2026.
De Minister van Werk,
D. CLARINVAL
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-b9fb6dfb444d47445cce1e82 (cited by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
27 AUGUSTUS 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 5 februari 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging en verlenging van de collectieve arbeidsovereenkomsten betreffende de tewerkstelling en opleiding en het sectoraal outplacement (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-34f784e3a90d957b73674d61 (cited by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 5 februari 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging en verlenging van de collectieve arbeidsovereenkomsten betreffende de tewerkstelling en opleiding en het sectoraal outplacement.
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-0501b979864c994a65b40cda (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 27 augustus 2026.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 5 februari 2026
Wijziging en verlenging van de collectieve arbeidsovereenkomsten betreffende de tewerkstelling en opleiding en het sectoraal outplacement (Overeenkomst geregistreerd op 12 maart 2026 onder het nummer 198497/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-c7eab7fa81c14d1aa65787b9 (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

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
Belgisch Staatsblad
Inhoudstafel van 21 september 2026
Numac : 2026201855
2026201855
```

### wellbeing-at-work-code-2017 p-e14b90b72250d85a6888a348 (context by lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
Art. III.4-9. Arbeidsmiddelen bestemd voor gebruik op plaatsen waar een explosieve atmosfeer aanwezig kan zijn, die reeds in gebruik zijn, of die v��r 30 juni 2003 voor de eerste maal ter beschikking van de werknemers worden gesteld, moeten vanaf die datum voldoen aan de minimumvoorschriften van bijlage III.4-2, deel A, wanneer de risico's die inherent zijn aan explosieve atmosferen niet gedekt zijn door de voorschriften van een ander koninklijk besluit dat een communautaire richtlijn geheel of gedeeltelijk omzet.
Arbeidsmiddelen bestemd voor gebruik in ruimten waar een explosieve atmosfeer aanwezig kan zijn en die op 30 juni 2003 of later voor de eerste maal ter beschikking van de werknemers worden gesteld, moeten voldoen aan de voorschriften van bijlage III.4-2, deel A en deel B.
TITEL 5. - OPSLAGPLAATSEN VOOR ONTVLAMBARE VLOEISTOFFEN
HOOFDSTUK I. - Algemene bepalingen
```

### wellbeing-at-work-code-2017 p-9731886e2fcce40d31195b68 (cited by lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
Art. III.5-1. Deze titel is van toepassing op de opslagplaatsen van zeer licht ontvlambare, licht ontvlambare, ontvlambare en brandbare vloeistoffen.
Deze titel is niet van toepassing:
1� op transportvoertuigen;
2� op fabricagetoestellen waarin de producten een bewerking moeten ondergaan en de pompen en buffervaten, gekoppeld aan de productie;
3� op hoeveelheden kleiner dan:
a) 50 liter zeer licht ontvlambare en licht ontvlambare vloeistoffen;
b) 500 liter ontvlambare vloeistoffen;
c) 3 000 liter brandbare vloeistoffen;
4� op voedingshouders van voertuigen en motoren met inwendige verbranding;
5� op vloeibaar gemaakte ontvlambare gassen;
6� op verdeeltoestellen, zoals benzine- en dieselpompen voor autobrandstof.
```

### wellbeing-at-work-code-2017 p-116dacb7c4db61b2bed3cfbe (context by lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
Art. III.5-2. � 1. Voor de toepassing van deze titel wordt verstaan onder:
1� opslag: het bewaren van vloeistoffen in recipi�nten in een hoeveelheid die het dagverbruik (24 uur) overschrijdt;
2� opslagplaatsen: de ruimten of plaatsen in gebouwen of in open lucht bestemd om de in deze titel bedoelde vloeistoffen in vaste of verplaatsbare recipi�nten op te slaan;
3� zeer licht ontvlambare vloeistoffen: vloeibare stoffen en mengsels waarvan het vlampunt lager is dan 0 � C en het kookpunt gelijk aan of lager dan 35 � C;
4� licht ontvlambare vloeistoffen: vloeibare stoffen en mengsels waarvan het vlampunt lager is dan 21 � C;
5� ontvlambare vloeistoffen: vloeibare stoffen en mengsels waarvan het vlampunt lager is dan of gelijk is aan 55 � C, maar minstens 21 � C;
6� brandbare vloeistoffen: vloeibare stoffen en mengsels waarvan het vlampunt lager is dan of gelijk is aan 100 � C en hoger is dan 55 � C;
7� verplaatsbare recipi�nten: alle niet vast opgestelde recipi�nten (bussen, flessen, jerrycans, vaten, laadketel,...) die geen integraal deel uitmaken van het productieproc�d�;
8� deskundige: hetzij een al dan niet tot de onderneming behorende natuurlijke persoon, hetzij, een rechtspersoon, die beschikt over de vereiste kennis en de nodige ervaring omtrent de bouw, de beveiliging, het onderhoud en de controle van reservoirs, tanks, leidingen en toebehoren;
9� gesloten opslagplaats: ruimte die voor meer dan drie vierden van de omtrek gesloten is en voorzien van een dak;
10� open opslagplaats: ruimte in open lucht, die voor maximum drie vierden van de omtrek is gesloten, eventueel voorzien van een dak;
11� veiligheidskast: kast in onbrandbaar materiaal bestemd voor de opslag van vloeistoffen bedoeld in 3� tot 6� ;
12� ondergrondse inkuiping: ondergrondse constructie die geen deel uitmaakt van een gebouw en die begrensd is door een vloer, wanden en eventueel een dakplaat in metselwerk of beton, waarin reservoirs zijn geplaatst;
13� vergunde reservoirs en vergunde tanks: reservoirs en tanks die op 25 mei 1998 vergund zijn in toepassing van de bepalingen betreffende de politie van de gevaarlijke, ongezonde en hinderlijke inrichtingen, bedoeld in artikel 6, � 1, II, 3� van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen;
14� tanks: vast opgestelde bovengrondse reservoirs.
� 2. De vlampunten bedoeld in � 1, 3� tot 6�, worden bepaald volgens de normen NBN T52-900, NBN T52-110 en NBN T52-075.
```

### wellbeing-at-work-code-2017 p-f708e3f8567fb96ca0372518 (context by lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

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

### wellbeing-at-work-code-2017 p-bb19f0c489db9f3087b57d4d (cited by lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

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

### wellbeing-at-work-code-2017 p-27b0bec4def42d8a7cd9b9e0 (context by lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
Inhoudstafel
BOEK I. - ALGEMENE BEGINSELEN
TITEL 1. - INLEIDENDE BEPALINGEN
HOOFDSTUK I. - Oorsprong van de bepalingen
```

