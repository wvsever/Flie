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
  "seconds": 9.3,
  "detail": "run by the remote factory executor at 4e610ab0d730311df95b43b4a14a86bf54081146"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.0,
  "detail": "run by the remote factory executor at 4e610ab0d730311df95b43b4a14a86bf54081146"
 }
]
```

## lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06

- inputSha256: `44a45c3615c014e8a02ff1f663c6c0f863a6dbe931796e291a96b99a6f90666a`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-78eef66e950c559626319777 (context), fire-safety-royal-decree-1994/p-c9132d78cf8069fe6fb3f442 (cited), fire-safety-royal-decree-1994/p-8ae280be87ceb59a7c68ba7c (cited), fire-safety-royal-decree-1994/p-b9dca0cac0892553208bed84 (context), fire-safety-royal-decree-1994/p-3263ada213a4e01118f846d1 (cited), fire-safety-royal-decree-1994/p-2b875e301a928e0600cc0a97 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (cited), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context), wellbeing-at-work-code-2017/p-e14b90b72250d85a6888a348 (context), wellbeing-at-work-code-2017/p-9731886e2fcce40d31195b68 (cited), wellbeing-at-work-code-2017/p-116dacb7c4db61b2bed3cfbe (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06","kind":"reference","title":"Liquid fuel storage rooms of heating departments: title 5 of Book III of the Codex on well-being at work applies, also in buildings without workplaces (annex 7 point 4.6.2)","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-c9132d78cf8069fe6fb3f442","quote":"Voor brandstofopslagruimtes gelden de voorschriften van titel 5 \"Opslagplaatsen voor ontvlambare vloeistoffen\" van boek III van de codex over het welzijn op het werk."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-c9132d78cf8069fe6fb3f442","quote":"Deze voorschriften gelden ook voor brandstofopslagruimtes in gebouwen waar geen arbeidsplaatsen zijn, mits volgende wijzigingen:"},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-c9132d78cf8069fe6fb3f442","quote":"- artikel III.5-8 en punt 2.1 van bijlage III.5-1, die verwijzen naar de voorschriften van artikel 52 van het Algemeen reglement op de arbeidsbescherming (ARAB), zijn niet van toepassing;"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend v��r 1 juli 2022, gelden de volgende afwijkende bepalingen:"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"- Punten 4.5.2.2, 4.6.2, 4.6.3 en 4.7: Niet van toepassing.]5"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"(5)<KB 2022-05-20/16, art. 52, 010; Inwerkingtreding : 01-07-2022>"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9731886e2fcce40d31195b68","quote":"Deze titel is van toepassing op de opslagplaatsen van zeer licht ontvlambare, licht ontvlambare, ontvlambare en brandbare vloeistoffen."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9731886e2fcce40d31195b68","quote":"Deze titel is niet van toepassing:"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9731886e2fcce40d31195b68","quote":"1� op transportvoertuigen;"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9731886e2fcce40d31195b68","quote":"2� op fabricagetoestellen waarin de producten een bewerking moeten ondergaan en de pompen en buffervaten, gekoppeld aan de productie;"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9731886e2fcce40d31195b68","quote":"3� op hoeveelheden kleiner dan:"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9731886e2fcce40d31195b68","quote":"a) 50 liter zeer licht ontvlambare en licht ontvlambare vloeistoffen;"},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9731886e2fcce40d31195b68","quote":"b) 500 liter ontvlambare vloeistoffen;"},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9731886e2fcce40d31195b68","quote":"c) 3 000 liter brandbare vloeistoffen;"},{"id":"e17","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9731886e2fcce40d31195b68","quote":"4� op voedingshouders van voertuigen en motoren met inwendige verbranding;"},{"id":"e18","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9731886e2fcce40d31195b68","quote":"5� op vloeibaar gemaakte ontvlambare gassen;"},{"id":"e19","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9731886e2fcce40d31195b68","quote":"6� op verdeeltoestellen, zoals benzine- en dieselpompen voor autobrandstof."},{"id":"e20","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"<KB 2022-05-20/16, art. 53, 010; Inwerkingtreding : 01-07-2022>"},{"id":"e21","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"},{"id":"e22","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The decree names no duty-holder for this reference; the duty-holders are those named in title 5 of Book III of the Codex, which were not analysed for this record.","evidenceIds":["e1"]},"action":{"text":"The requirements of title 5 \"Storage places for flammable liquids\" of Book III of the Codex on well-being at work apply to liquid fuel storage rooms, and also to liquid fuel storage rooms in buildings where there are no workplaces, with modifications (see the exception below and the separate retention record).","evidenceIds":["e1","e2"]},"conditions":[{"text":"Chapter 4 of annex 7 applies to the heating departments referred to in point 5.1.2.2 of annexes 2/1, 3/1 and 4/1 (point 4.2); those annexes are archived only as images, so which heating departments are covered stays unknown.","evidenceIds":["e4"]},{"text":"Royal decree art. 1: the basic standards do not apply to existing buildings; they apply to buildings to be erected and to extensions, limited to the extension.","evidenceIds":["e7"]},{"text":"Title 5 itself applies to storage places of extremely flammable, highly flammable, flammable and combustible liquids (Codex art. III.5-1, first paragraph).","evidenceIds":["e9"]}],"exceptions":[{"text":"Point 4.9: for buildings whose building application was submitted before 1 July 2022, point 4.6.2 does not apply. Whether title 5 then applies on its own terms (for example where there are workplaces) is outside this record.","evidenceIds":["e5","e6"]},{"text":"In buildings without workplaces, art. III.5-8 and point 2.1 of annex III.5-1, which refer to art. 52 of the General Regulation for Labour Protection (ARAB), do not apply.","evidenceIds":["e2","e3"]},{"text":"Title 5 does not apply (Codex art. III.5-1, second paragraph) to transport vehicles; manufacturing equipment in which products are processed and the pumps and buffer vessels linked to production; quantities below 50 litres of extremely and highly flammable liquids, 500 litres of flammable liquids or 3 000 litres of combustible liquids; fuel tanks of vehicles and internal combustion engines; liquefied flammable gases; and dispensers such as petrol and diesel pumps.","evidenceIds":["e10","e11","e12","e13","e14","e15","e16","e17","e18","e19"]}],"timing":[{"text":"Chapter 4 of annex 7, including points 4.6.2 and 4.9, was inserted by the royal decree of 20 May 2022 (art. 52) with effect from 1 July 2022.","evidenceIds":["e8"]}],"limitations":["Point 4.6.2 first and second sentences and point 4.9 of annex 7 to the royal decree of 7 July 1994. The content of title 5 of Book III of the Codex (wellbeing-at-work-code-2017), of art. III.5-8 and of point 2.1 of annex III.5-1 was not analysed beyond art. III.5-1; art. 52 ARAB was not read. Terms such as heating department and fuel storage room are defined in annex 1, archived only as an image.","LR5 improvement 2026-12-16 (Opus): split from the compound record lk-8c045b57-94f1-419e-8484-f4e25b2c3195, which two blind Opus initial reviews (run-lr5-opus-w11-763d-a and -b) found joined the reference to title 5 of Book III of the Codex with the separate retention duty of the building manager in buildings without workplaces; this record states one of them with the chapter 4 scope (point 4.2), art. 1, the point 4.9 derogation, the 1 July 2022 start and title 5's own scope (Codex art. III.5-1). The original keeps its text and history.","Archived text only. Verify authentic publication, applicable version, building and permit classification, referenced standards and other derogations. Latin-1 accents may appear as replacement characters in the indexed text. Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8c045b57-94f1-419e-8484-f4e25b2c3195","evidenceIds":["e1","e2"],"note":"Atomic successor of the compound original, from the same archived point 4.6.2."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e20","e21","e22"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7, Art. 1, Art. III.5-1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1120c6a4-ad18-41d1-8c4e-78cfacd00fef

- inputSha256: `3fcca6818003b41733f35d34baf89b1a1e6e9d9a5448b03d1122119eeab41470`
- dependencyDigests: `{"lk-5d00c73c-8c45-4903-be37-16048a905d2f": "dd5c241843ab55670f747fd6f10a46ae152be3ae07ce40207a05571b082e1db8"}`
- passages: employment-contracts-act-1978/p-54af684b8b726a4b28a82c59 (context), employment-contracts-act-1978/p-d2283e975524e2307e200a4a (cited), employment-contracts-act-1978/p-f63bd577f538984da202973d (cited), employment-contracts-act-1978/p-b626b711710a1c2f2d0d2670 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1120c6a4-ad18-41d1-8c4e-78cfacd00fef","kind":"exception","title":"Derogation from the white-collar economic-suspension supplement (Act of 3 July 1978, art. 77/1, § 6): the 'Company plans' Commission must grant a lower supplement than art. 77/4, § 7 requires for a company plan of an undertaking without union delegation (§ 2, 3°) that concluded an agreement with all its white-collar employees and shows effective consultation with all of them; it may grant one for plans under § 2, 2° and 3° if it considers it justified, by unanimous decision; the supplement may never be below EUR 2","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-d2283e975524e2307e200a4a","quote":"De Commissie bedoeld in � 3, staat voor de ondernemingsplannen bedoeld in � 2, eerste lid, 3�, een afwijking toe op het bedrag van het supplement bedoeld in artikel 77/4, � 7, indien aan volgende voorwaarden is voldaan :"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-f63bd577f538984da202973d","quote":"1� de onderneming heeft daartoe een akkoord gesloten met alle bedienden uit de onderneming;"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-f63bd577f538984da202973d","quote":"2� de onderneming toont aan dat er effectief overleg geweest is met alle bedienden uit de onderneming."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-f63bd577f538984da202973d","quote":"De Commissie bedoeld in � 3, kan voor de ondernemingsplannen bedoeld in � 2, eerste lid, 2� en 3�, een afwijking toestaan op het bedrag bedoeld in artikel 77/4, � 7, indien de Commissie dit verantwoord acht. Deze beslissing moet bij unanimiteit genomen worden."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-f63bd577f538984da202973d","quote":"Het bedrag van het supplement vastgesteld in toepassing van deze paragraaf mag niet minder dan 2 euro zijn."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-f63bd577f538984da202973d","quote":"(1)<Ingevoegd bij W 2011-04-12/05, art. 17, 071; Inwerkingtreding : 01-01-2012>"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-f63bd577f538984da202973d","quote":"<Ingevoegd bij W 2011-04-12/05, art. 18, 071; Inwerkingtreding : 01-01-2012>"}],"actor":{"text":"The 'Company plans' Commission of art. 77/1, § 3.","evidenceIds":["e1"]},"action":{"text":"Grants a derogation from the amount of the supplement of art. 77/4, § 7 for company plans under § 2, first paragraph, 3° (undertakings without union delegation) where both conditions are met (§ 6, first paragraph).","evidenceIds":["e1"]},"conditions":[{"text":"Condition 1°: the undertaking concluded an agreement to that end with all white-collar employees of the undertaking.","evidenceIds":["e2"]},{"text":"Condition 2°: the undertaking shows that there was effective consultation with all white-collar employees of the undertaking.","evidenceIds":["e3"]},{"text":"Separately, for company plans under § 2, first paragraph, 2° and 3°, the Commission may grant a derogation from the art. 77/4, § 7 amount if it considers it justified; this decision must be unanimous (§ 6, second paragraph).","evidenceIds":["e4"]}],"timing":[{"text":"Art. 77/1 inserted by art. 17 of the Act of 12 April 2011, in force 1 January 2012; § 6 carries no later amendment marker in the archived consolidated text.","evidenceIds":["e6"]}],"quantities":[{"text":"Floor: the supplement set under § 6 may not be less than EUR 2 (the art. 77/4, § 7 supplement is due per day not worked).","evidenceIds":["e5"]}],"limitations":["LR5 improvement 2026-12-16: split from lk-90154822-981e-45d2-9d0f-77e692284e3f, which joined the § 2 scope restriction, the § 3 company-plan procedure and the § 6 supplement derogation of art. 77/1; the blind Opus review run-lr5-opus-w14-f865-b (package lp-f865967f4651dfbbe0842294) asked for a split and an earlier GPT-6.2 review (gpt62-pr328-review-20261215) asked for the full § 2 cascade, the approval criteria and the mandatory § 6 derogation. This successor states the § 6 derogation only, with its mandatory first-paragraph case (wording 'staat ... toe'), its discretionary unanimous second-paragraph case and the EUR 2 floor; the eligibility cascade is in lk-d6e95897-1f31-42c3-99bd-bbf5ae561dfe and the § 3 procedure in lk-e8c907e8-8307-4523-9b11-335a2990ac17.","Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION), text updated to 15 June 2026. The extractor renders legacy-encoded characters (such as § and °) as U+FFFD; quotes keep the extracted characters.","The derogation applies only to company plans, not to collective agreements. How the Commission records or communicates a derogation, and its practice, were not read.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-90154822-981e-45d2-9d0f-77e692284e3f","evidenceIds":["e5"],"note":"Atomic successor: art. 77/1, § 6 (derogation from the art. 77/4, § 7 supplement)."},{"type":"EXCEPTION_TO","target":"lk-5d00c73c-8c45-4903-be37-16048a905d2f","evidenceIds":["e1","e4"],"note":"Derogates from the amount of the art. 77/4, § 7 supplement; art. 77/4, § 7, fifth paragraph, excepts such derogations from its EUR 5 minimum."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-01-01","evidenceIds":["e7"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 77/1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-156a515b-746e-4fd9-8be5-4cb2c589720b

- inputSha256: `ac43868b3fed372808b16459682d800aa8f1c2080aaa5e1609ddcbb419715ac8`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-d7075bb4c2744bd5b5d01845 (cited), economic-law-code-2013/p-5e31d9180c5f305c5825fb75 (cited), economic-law-code-2013/p-9794f1b7686cf48995297390 (cited), economic-law-code-2013/p-6b486450fa2c0652d6ea10fd (context), economic-law-code-2013/p-0b5f32578c84bcbf56762c5b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-156a515b-746e-4fd9-8be5-4cb2c589720b","kind":"obligation","title":"Before a consumer is bound by a distance contract, the enterprise gives the listed pre-contract information, including identity, address, telephone and e-mail, total price, withdrawal conditions with the model form or the absence of a withdrawal right; it bears the burden of proof (Code of Economic Law art. VI.45)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-5e31d9180c5f305c5825fb75","quote":"Voordat de consument door een overeenkomst op afstand daartoe gebonden is, verstrekt de onderneming de consument op duidelijke en begrijpelijke wijze de volgende informatie"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-5e31d9180c5f305c5825fb75","quote":"het geografisch adres waar de onderneming gevestigd is en het telefoonnummer en e-mailadres van de onderneming"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-5e31d9180c5f305c5825fb75","quote":"de totale prijs van de goederen of diensten, met inbegrip van alle belastingen"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-5e31d9180c5f305c5825fb75","quote":"wanneer een herroepingsrecht bestaat, de voorwaarden, de termijn en de modaliteiten voor de uitoefening van dat recht overeenkomstig artikel VI.49"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-5e31d9180c5f305c5825fb75","quote":"indien er niet voorzien is in een herroepingsrecht overeenkomstig artikel VI.53, de informatie dat de consument geen herroepingsrecht heeft"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-9794f1b7686cf48995297390","quote":"De in paragraaf 1 bedoelde informatie vormt een integraal onderdeel van de overeenkomst op afstand en wordt niet gewijzigd, tenzij de partijen bij de overeenkomst uitdrukkelijk anders overeenkomen."},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-9794f1b7686cf48995297390","quote":"draagt de consument deze lasten of kosten niet."},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-9794f1b7686cf48995297390","quote":"De bewijslast voor de naleving van de in dit artikel neergelegde informatievoorschriften ligt bij de onderneming."},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-9794f1b7686cf48995297390","quote":"kan worden verstrekt door middel van de modelinstructies voor herroeping vermeld in bijlage 1 bij dit boek"},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-9794f1b7686cf48995297390","quote":"(4)<W 2026-07-19/05, art. 9, 147; Inwerkingtreding : 14-08-2026>"},{"id":"e11","sourceId":"economic-law-code-2013","passageId":"p-5e31d9180c5f305c5825fb75","quote":"de identiteit van de onderneming, onder meer haar ondernemingsnummer, haar handelsnaam"},{"id":"e12","sourceId":"economic-law-code-2013","passageId":"p-5e31d9180c5f305c5825fb75","quote":"alsmede het modelformulier voor herroeping opgenomen als bijlage 2 bij dit boek"},{"id":"e13","sourceId":"economic-law-code-2013","passageId":"p-d7075bb4c2744bd5b5d01845","quote":"Deze afdeling is van toepassing op overeenkomsten die geen betrekking hebben op"},{"id":"e14","sourceId":"economic-law-code-2013","passageId":"p-9794f1b7686cf48995297390","quote":"<W 2026-07-19/05, art. 9, 147; Inwerkingtreding : 14-08-2026>"},{"id":"e15","sourceId":"economic-law-code-2013","passageId":"p-d7075bb4c2744bd5b5d01845","quote":"<Ingevoegd bij W 2026-07-19/05, art. 8, 147; Inwerkingtreding : 14-08-2026>"}],"actor":{"text":"An enterprise concluding a distance contract (not concerning financial services) with a consumer.","evidenceIds":["e1","e13"]},"action":{"text":"Gives the consumer, clearly and comprehensibly before the consumer is bound, the information listed in art. VI.45 § 1, including its identity and company number, geographic address, telephone number and e-mail address, the total price including all taxes, the conditions, deadline and procedure for withdrawal with the model withdrawal form, or the information that no withdrawal right exists.","evidenceIds":["e1","e11","e2","e3","e4","e5","e12"]},"conditions":[{"text":"The information forms an integral part of the contract and cannot be changed unless the parties expressly agree otherwise.","evidenceIds":["e6"]},{"text":"The withdrawal information may be given with the model instructions of annex 1 to Book VI.","evidenceIds":["e9"]},{"text":"The enterprise bears the burden of proving that it complied with the information requirements.","evidenceIds":["e8"]}],"exceptions":[{"text":"If the enterprise did not inform about additional charges or return costs, the consumer does not bear them.","evidenceIds":["e7"]}],"timing":[{"text":"Item 8 was amended with effect from 14 August 2026 (reference to the online withdrawal function of art. VI.61/2).","evidenceIds":["e10"]}],"limitations":["Research package rq-077921129c6531e832feb9dd8bb9659b. Since 14 August 2026 art. VI.44/4 limits this section to contracts not concerning financial services; financial services have their own regime (arts. VI.55 ff.). The definition of distance contract (art. I.8) was not read in full.","Items 12 and 22 to 25 changed with effect from 27 September 2026 (note 5, W 2026-07-22/06).","For Flie: a quotation accepted by e-mail or online without the parties meeting may be a distance contract; Flie could show the information and the withdrawal notice on such quotations and keep proof that they were sent, but whether a given contract is a distance contract is decided by the company.","Applies to contracts between an enterprise and a consumer; the definitions of consumer, enterprise and product (art. I.1) and the Book VI definitions (art. I.8) were not re-read in full for this batch, so whether a given customer (for example a private homeowner acting partly for a business) is a consumer is not established.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (copy updated to 4 August 2026, saved 4 December 2026). The passages have no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-14","evidenceIds":["e14","e15"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VI.45, Art. VI.44. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-17b9a2c6-4d85-4be0-a36d-75c30fd80001

- inputSha256: `4ec76b75d544bc87913abc108081a9862efd127a05751eb34f9c8274bd51e6bc`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-69606f0b265720f085b50f59 (context), fire-safety-royal-decree-1994/p-e9ccac870a2f02cfa3aa0b3b (cited), fire-safety-royal-decree-1994/p-0d947975155735b1b0def7a2 (context), fire-safety-royal-decree-1994/p-a1371e72711b3bb31589b2f5 (context), fire-safety-royal-decree-1994/p-6db266901b33ad7e4380dbc3 (cited), fire-safety-royal-decree-1994/p-89afcca1f93051bc633dba18 (context), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-17b9a2c6-4d85-4be0-a36d-75c30fd80001","kind":"exception","title":"Reaction-to-fire small surface exception","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-e9ccac870a2f02cfa3aa0b3b","quote":"Een maximum van 10 % van de zichtbare oppervlakte van elke verticale wand, elk plafond of elke vloer is niet onderworpen aan de vereisten van tabellen I, II, III en IV voor deze verticale wand, plafond en vloer."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-6db266901b33ad7e4380dbc3","quote":"zijn van toepassing op de gebouwen bedoeld in de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"<KB 2016-12-07/20, art. 93, 009; Inwerkingtreding : 01-04-2017>"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"}],"actor":{"text":"Building finish designer","evidenceIds":["e1"]},"action":{"text":"Under Annex 5/1 point 5, up to 10% of the visible area of each individual vertical wall, ceiling or floor is exempt from the applicable requirements of Tables I to IV for that surface.","evidenceIds":["e1"]},"conditions":[{"text":"The applicable building or extension falls within the Royal Decree's Annex 5/1 scope, including the relevant Annex 2/1, 3/1 or 4/1 and Article 1 scope. Establish the applicable permit regime.","evidenceIds":["e2","e3","e4"]}],"quantities":[{"text":"Maximum 10% of visible area, assessed separately per vertical wall, ceiling or floor.","evidenceIds":["e1"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing table images require authentic publication. Not a design certificate.","Candidate revision; verify exact applicable annex, permit-date rules including Article 2, any derogation and source version before project use. Independent reviews of the revised digest remain required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-04-01","evidenceIds":["e5","e6"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7, Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-451e4c8f-408d-4e62-bb30-b21ad337aef9

- inputSha256: `b2c8737c3c3792a71bf5c529ea71ee718daeed061f695e56f1a26c3a3f93b145`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-ff61b3eb2a97056e4bad30b5 (context), economic-law-code-2013/p-3483f830e4948e179052468c (cited), economic-law-code-2013/p-04689b33130c7635a24141f6 (cited), economic-law-code-2013/p-fbb5ee7747b6fd7a07614768 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-451e4c8f-408d-4e62-bb30-b21ad337aef9","kind":"prohibition","title":"In consumer contracts of indefinite duration, terms fixing the price at delivery or letting the enterprise unilaterally raise the price or change conditions to the consumer's detriment on grounds depending only on its will are unfair unless the consumer may terminate without cost, with a reasonable period, before the new price or conditions apply (Code of Economic Law art. VI.83, 2°)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-3483f830e4948e179052468c","quote":"In de overeenkomsten gesloten tussen een onderneming en een consument zijn in elk geval onrechtmatig"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-3483f830e4948e179052468c","quote":"in overeenkomsten van onbepaalde duur te bepalen dat de prijs van de producten wordt vastgelegd op het ogenblik van levering, dan wel de onderneming toe te laten eenzijdig de prijs te verhogen of de voorwaarden ten nadele van de consument te wijzigen op basis van elementen die enkel afhangen van haar wil, zonder dat de consument in al deze gevallen het recht heeft om vooraleer de nieuwe prijs of de nieuwe voorwaarden van kracht worden, de overeenkomst zonder kosten of schadevergoeding te be"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-3483f830e4948e179052468c","quote":"en hem daartoe een redelijke termijn wordt gelaten."},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-3483f830e4948e179052468c","quote":"de bedingen van prijsindexering, voor zover deze niet onwettig zijn en de wijze waarop de prijzen worden aangepast expliciet beschreven is in de overeenkomst;"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-3483f830e4948e179052468c","quote":"de bedingen waarbij de onderneming van financi"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-04689b33130c7635a24141f6","quote":"(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-04689b33130c7635a24141f6","quote":"<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>"}],"actor":{"text":"An enterprise drafting terms for a contract of indefinite duration with a consumer, for example a periodic maintenance contract.","evidenceIds":["e1"]},"action":{"text":"Does not use terms that fix the price of the products at the time of delivery, or allow the enterprise to raise the price unilaterally or change the conditions to the consumer's detriment on grounds depending only on its will, unless the consumer has the right to terminate the contract without costs or compensation before the new price or conditions take effect and is given a reasonable period to do so.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Applies to contracts of indefinite duration; fixed-term contracts fall under 3° (lk-bee4e823-269e-4c17-a3d6-8029d726e33c).","evidenceIds":["e2"]}],"exceptions":[{"text":"Lawful and valid: price indexation clauses, where they are not unlawful and the adjustment method is explicitly described in the contract (2°, second paragraph, a).","evidenceIds":["e4"]},{"text":"Lawful and valid: clauses by which a provider of financial services reserves the right to change the interest rate, on the conditions of 2°, second paragraph, b) (not relevant to construction).","evidenceIds":["e5"]}],"timing":[{"text":"In force since 31 May 2014 (inserted by W 2013-12-21/23); item 2° carries no later amendment marker in the archived text.","evidenceIds":["e6"]}],"limitations":["Split in LR5 from lk-cf77edfe-ac73-412e-beb4-0255c2b882e3; passages: p-3483f830e4948e179052468c, p-04689b33130c7635a24141f6.","Consequence: An unfair term is prohibited and void; the contract remains binding if it can continue without the unfair term, and the consumer cannot waive these rights (art. VI.84 § 1).","Price revision in construction contracts is also governed by other rules (for example the archived Breyne Act for qualifying housing contracts); whether a given indexation clause is 'not unlawful' was not examined in this record and is unknown.","Chapter 6 also applies to contracts with associations of co-owners with 75% or more non-professional lots (art. VI.81/1, lk-47096dfb-4378-4964-9d74-22a0592bdea5).","The listed terms are unfair 'in any case' (black list); other terms may still be unfair under the general test of art. I.8, 22° and art. VI.82, which is not stated here.","Applies to contracts between an enterprise and a consumer; whether a given customer (for example a private homeowner acting partly for a business) is a consumer under arts. I.1 and I.8 is not established here.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (economic-law-code-2013; copy updated to 4 August 2026, saved 4 December 2026). The passages have no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","The extraction replaces the section sign, the degree sign and some accented letters with a replacement character; quotes stop before those characters, so some end mid-word.","LR5 improvement 2026-12-16: split from the compound record lk-cf77edfe-ac73-412e-beb4-0255c2b882e3, which two blind Opus initial reviews (run-lr5-opus-w10-4dfc-a and -b, package lp-4dfc75d572da257e1bc43f7f) found bundled separately amendable rules; this record states the art. VI.83, 2° rule for contracts of indefinite duration. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-cf77edfe-ac73-412e-beb4-0255c2b882e3","evidenceIds":["e1"],"note":"Atomic successor: the art. VI.83, 2° rule for contracts of indefinite duration."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-05-31","evidenceIds":["e7"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VI.83. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-495c081d-b365-446a-a6dc-56202c62b98a

- inputSha256: `f6be54706b7aceb2e26089d4bc71028a73b65f17c268067b5f1f5cb288c0df46`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-048ca0d4969ab32f1fcc952e (context), economic-law-code-2013/p-c0466a7265e2ca8d1f77e705 (cited), economic-law-code-2013/p-cb8a661d11754190c25e82f2 (cited), economic-law-code-2013/p-f586e6a94b2489e48c57bbc6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-495c081d-b365-446a-a6dc-56202c62b98a","kind":"deadline","title":"A consumer may withdraw from a distance contract within 14 days without giving reasons; for service contracts the period runs from conclusion, and it is extended by 12 months if withdrawal information was not given (Code of Economic Law arts. VI.47-VI.48)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-c0466a7265e2ca8d1f77e705","quote":"beschikt de consument over een termijn van 14 dagen om de overeenkomst op afstand zonder opgave van redenen te herroepen"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-c0466a7265e2ca8d1f77e705","quote":"voor dienstenovereenkomsten, de dag waarop de overeenkomst wordt gesloten;"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-c0466a7265e2ca8d1f77e705","quote":"voor verkoopovereenkomsten, de dag waarop de consument of een door de consument aangewezen derde partij, die niet de vervoerder is, de goederen fysiek in bezit neemt"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-c0466a7265e2ca8d1f77e705","quote":"Onverminderd artikel VI.53"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-cb8a661d11754190c25e82f2","quote":"loopt de herroepingstermijn af twaalf maanden na het einde van de oorspronkelijke"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-cb8a661d11754190c25e82f2","quote":"verstrijkt de herroepingstermijn 14 dagen na de dag waarop de consument die informatie heeft ontvangen."},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-c0466a7265e2ca8d1f77e705","quote":"en zonder andere kosten te moeten dragen dan die welke in artikel VI.50,"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-c0466a7265e2ca8d1f77e705","quote":"het laatste goed fysiek in bezit neemt"},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-c0466a7265e2ca8d1f77e705","quote":"<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>"}],"actor":{"text":"A consumer who concluded a distance contract with an enterprise.","evidenceIds":["e1"]},"action":{"text":"May withdraw from the contract within 14 days without giving reasons and without costs other than those of arts. VI.50 § 2 and VI.51.","evidenceIds":["e1","e7"]},"exceptions":[{"text":"Not for the contracts excluded by art. VI.53.","evidenceIds":["e4"]}],"timing":[{"text":"The 14 days end 14 days after conclusion for service contracts and 14 days after physical possession of the (last) goods for sales contracts.","evidenceIds":["e2","e3","e8"]},{"text":"If the withdrawal information of art. VI.45 § 1 8° was not given, the period ends 12 months after the end of the original period; if it is given within those 12 months, the period ends 14 days after receipt.","evidenceIds":["e5","e6"]}],"quantities":[{"text":"14 days; extension of 12 months.","evidenceIds":["e1","e5"]}],"limitations":["Research package rq-a0702336f78a383a6fcf66dec7af46cf. Art. VI.48 (p-cb8a661d11754190c25e82f2) and art. VI.49 (how to exercise) are outside the package; VI.48 was read as context.","Whether a contract mixing goods and works (for example supply and installation) is a sales contract for this purpose follows the definitions in art. I.8 33°-34° (sales contract includes a contract covering both goods and services); computing the end date for a given project is left to the company.","For Flie: a distance-concluded private-customer contract could show its withdrawal deadline; Flie must not compute it as a legal certainty.","Applies to contracts between an enterprise and a consumer; the definitions of consumer, enterprise and product (art. I.1) and the Book VI definitions (art. I.8) were not re-read in full for this batch, so whether a given customer (for example a private homeowner acting partly for a business) is a consumer is not established.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (copy updated to 4 August 2026, saved 4 December 2026). The passages have no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-05-31","evidenceIds":["e9"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VI.47, Art. VI.48. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5180faa2-211f-47ae-bd05-2aec53ef85fe

- inputSha256: `fca71e2e067ff15a3b98ffd9f481d358730833c2ead43983e9d6d15cf290f5bb`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-b1876c51db2b1a6343d549a3 (context), economic-law-code-2013/p-f8fde98792cb28d44d224b67 (cited), economic-law-code-2013/p-3299c313776b34f9ddcdf3b9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5180faa2-211f-47ae-bd05-2aec53ef85fe","kind":"obligation","title":"Before a consumer is bound, the enterprise obtains express consent for any payment beyond the agreed main price; consent inferred from pre-selected options gives the consumer a right to repayment (Code of Economic Law art. VI.41)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-f8fde98792cb28d44d224b67","quote":"Voordat de consument gebonden is door een overeenkomst of een aanbod, vraagt de onderneming de uitdrukkelijke toestemming van de consument voor elke extra betaling boven de vergoeding die is overeengekomen voor de contractuele hoofdverbintenis van de onderneming."},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-f8fde98792cb28d44d224b67","quote":"door het gebruik van standaardopties die de consument moet afwijzen om extra betaling te vermijden, heeft de consument recht op terugbetaling van deze betaalde bedragen."},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-f8fde98792cb28d44d224b67","quote":"<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>"}],"actor":{"text":"An enterprise concluding a contract or making an offer to a consumer.","evidenceIds":["e1"]},"action":{"text":"Asks the consumer's express consent for every extra payment beyond the remuneration agreed for its main contractual obligation, before the consumer is bound.","evidenceIds":["e1"]},"conditions":[{"text":"If consent was inferred from default options the consumer had to reject, the consumer is entitled to repayment of the amounts paid.","evidenceIds":["e2"]}],"limitations":["Research package rq-077921129c6531e832feb9dd8bb9659b.","For Flie: optional extras on a private customer's quotation would need to be unselected by default and accepted explicitly. Additional works agreed during execution are a separate topic (Civil Code art. 1793 and the contract), not analysed here.","Applies to contracts between an enterprise and a consumer; the definitions of consumer, enterprise and product (art. I.1) and the Book VI definitions (art. I.8) were not re-read in full for this batch, so whether a given customer (for example a private homeowner acting partly for a business) is a consumer is not established.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (copy updated to 4 August 2026, saved 4 December 2026). The passages have no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-05-31","evidenceIds":["e3"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VI.41. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-63dd3214-d156-4105-bd4b-2c831e95ecfb

- inputSha256: `b4f2a1a4f88356214583e0fd5ecbafd9f8bfba8a959a108b4888a914fb1f61ba`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-3483f830e4948e179052468c (cited), economic-law-code-2013/p-04689b33130c7635a24141f6 (cited), economic-law-code-2013/p-fbb5ee7747b6fd7a07614768 (context), economic-law-code-2013/p-ff61b3eb2a97056e4bad30b5 (context), economic-law-code-2013/p-1ea7fd15eeb8bcc636c91285 (cited), economic-law-code-2013/p-df4ae6a57b52e31452bc441f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-63dd3214-d156-4105-bd4b-2c831e95ecfb","kind":"prohibition","title":"In consumer contracts, terms raising the announced price because the consumer refuses to pay by direct debit or refuses to receive invoices by e-mail are unfair and void (Code of Economic Law art. VI.83 32°-33° and VI.84)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-04689b33130c7635a24141f6","quote":"de voor een product aangekondigde prijs te verhogen omwille van de weigering van de consument om via bankdomicili"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-04689b33130c7635a24141f6","quote":"de voor een product aangekondigde prijs te verhogen omwille van de weigering van de consument om zijn facturen via elektronische post te ontvangen."},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-3483f830e4948e179052468c","quote":"In de overeenkomsten gesloten tussen een onderneming en een consument zijn in elk geval onrechtmatig"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-1ea7fd15eeb8bcc636c91285","quote":"Elk onrechtmatig beding is verboden en nietig."},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-04689b33130c7635a24141f6","quote":"<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>"}],"actor":{"text":"An enterprise drafting terms for a contract with a consumer.","evidenceIds":["e3"]},"action":{"text":"Does not raise the price announced for a product because the consumer refuses to pay by direct debit or refuses to receive invoices by e-mail.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Such a term is prohibited and void.","evidenceIds":["e4"]}],"limitations":["Research package rq-75b08a008cd9829f652b6e21b16aa0fc. Items 32° and 33° are in p-04689b33130c7635a24141f6 (continuation of art. VI.83, context passage outside the package; the article starts in the package passage p-3483f830e4948e179052468c). The archived text shows no amendment marker on these items; their commencement date was not verified.","For Flie: when sending invoices to private customers, Flie should let a paper (or other) invoice be chosen without a price difference; structured e-invoicing (Peppol) for B2B is a separate topic.","Applies to contracts between an enterprise and a consumer; the definitions of consumer, enterprise and product (art. I.1) and the Book VI definitions (art. I.8) were not re-read in full for this batch, so whether a given customer (for example a private homeowner acting partly for a business) is a consumer is not established.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (copy updated to 4 August 2026, saved 4 December 2026). The passages have no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-05-31","evidenceIds":["e5"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VI.83, Art. VI.84. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-66e737ce-dd61-432f-b032-524683e3a5c8

- inputSha256: `0bb60b5634063ecdb701ab6ee022f37eeddd5c4cb87dcece3b7e75e539794778`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-b5fe2a3d0f3f6b816aad008d (context), economic-law-code-2013/p-564b34bea26c0d4c84c1fc16 (cited), economic-law-code-2013/p-db9204165d91d0c43a6b4d22 (context), economic-law-code-2013/p-1d87a70dd73d1fadfedb1993 (context), economic-law-code-2013/p-313d245bffc3ef5887f2fc70 (cited), economic-law-code-2013/p-b22bcd3fec80b18d410e62d9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-66e737ce-dd61-432f-b032-524683e3a5c8","kind":"obligation","title":"A direct debit requires a mandate expressly agreed and signed by the payer, referring to the underlying contract, with a copy on a durable medium for the payer and prior notice of an undetermined amount or date; either party may cancel it at any time (Code of Economic Law art. VII.33)","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-564b34bea26c0d4c84c1fc16","quote":"een uitdrukkelijke instemming en ondertekening van de betaler"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-564b34bea26c0d4c84c1fc16","quote":"de te geven volmacht moet uitdrukkelijk verwijzen naar de onderliggende overeenkomst"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-564b34bea26c0d4c84c1fc16","quote":"Een exemplaar op duurzame drager dient overhandigd te worden aan de betaler."},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-564b34bea26c0d4c84c1fc16","quote":"geeft de begunstigde hiervan kennis aan de betaler op de overeengekomen datum binnen een redelijke termijn voorafgaand aan het"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-564b34bea26c0d4c84c1fc16","quote":"kunnen door elke partij te allen tijde rechtsgeldig worden opgezegd, door kennisgeving aan de medecontractant"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-564b34bea26c0d4c84c1fc16","quote":"kan slechts rechtsgeldig tot stand komen indien de betaler voorafgaand in kennis werd gesteld van de onderliggende overeenkomst"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-313d245bffc3ef5887f2fc70","quote":"VII.33, VII.42, VII.44, VII.46 en VII.47"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-313d245bffc3ef5887f2fc70","quote":"Wanneer de betalingsdienstgebruiker geen consument is, kunnen partijen overeenkomen dat de artikelen VII.30,"},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-313d245bffc3ef5887f2fc70","quote":"in het geheel of ten dele niet van toepassing zijn"},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-564b34bea26c0d4c84c1fc16","quote":"<W 2018-07-19/09, art. 10, 063; Inwerkingtreding : 09-08-2018>"}],"actor":{"text":"A payee (for example a company collecting customer invoices) that collects payments by direct debit, together with the payment service providers involved.","evidenceIds":["e4"]},"action":{"text":"Obtains a mandate with the payer's express consent and signature, referring expressly to the underlying contract that defines the nature, due dates and if possible the amount of the debited claims; ensures the payer receives a copy on a durable medium and was informed of the underlying contract beforehand; and, where the exact amount or date was not set, notifies the payer within a reasonable time before each collection.","evidenceIds":["e1","e2","e3","e6","e4"]},"conditions":[{"text":"The direct debit and mandate can be cancelled validly at any time by either party by notice to the other.","evidenceIds":["e5"]}],"exceptions":[{"text":"Where the payment service user is not a consumer, art. VII.29 lets the parties agree that art. VII.33 does not apply in whole or in part.","evidenceIds":["e7","e8","e9"]}],"limitations":["Research package rq-5959bebfdc92a274c50338b4f544cb8a. Art. VII.29 (p-313d245bffc3ef5887f2fc70) concerns agreements between a payment service provider and its user; how it affects a business payer's mandate given to a creditor was not analysed. SEPA scheme rules and Regulation (EU) 260/2012 were not read.","For Flie: Flie does not collect payments; if invoices for private customers mention a direct debit, the mandate and its notice are handled by the company and its bank.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (copy updated to 4 August 2026, saved 4 December 2026). The passages have no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-08-09","evidenceIds":["e10"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VII.33, Art. VII.29. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6f828473-b855-459e-934d-0da84b03b8eb

- inputSha256: `78a4bcc67fbba7b842f4f6598da03d8a783ecc9b31761ae378089051d2bf7a34`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-056ba9c16d13df368665ca9f (context), economic-law-code-2013/p-cd63fd415bee3db57bd56079 (cited), economic-law-code-2013/p-6a6a89d4ad927c73525cd897 (cited), economic-law-code-2013/p-ad9b191262b57aa1d0fecc9a (cited), economic-law-code-2013/p-b7fd5df0b9cd636eb89d76d0 (context), economic-law-code-2013/p-d30daf3e73697471a327459f (context), economic-law-code-2013/p-9e32052aad257e1c941c1a8e (cited), economic-law-code-2013/p-0d39f5014fc3ce00917f7769 (context), economic-law-code-2013/p-32a9b4fde55e8fc439d0ceef (context), economic-law-code-2013/p-a6bb4307c7c4ecf0a7782f2d (cited), economic-law-code-2013/p-b49010060ccb2e281a2222a5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6f828473-b855-459e-934d-0da84b03b8eb","kind":"obligation","title":"A qualified trust service provider established in Belgium offering qualified electronic archiving, and anyone operating such a service for its own account, must meet the annex I requirements a) to g) and i) to k) (eIDAS arts. 34 and 40, restricted use of data, readability, integrity, return of data, irreversible destruction, qualified timestamps, client information, impartiality, financial resources); a self-operator is exempt from e), i), j) and k) (Code of Economic Law annex I to title 2 of Book XII, with art. XII.28 § 1)","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd","REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-cd63fd415bee3db57bd56079","quote":"gevestigde gekwalificeerde vertrouwensdienstverlener die een gekwalificeerde elektronische archiveringsdienst aanbiedt"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-ad9b191262b57aa1d0fecc9a","quote":"voor eigen rekening een gekwalificeerde elektronische archiveringsdienst uitbaat, houdt zich aan de bepalingen van deze bijlage met uitzondering van e), i), j) en k)."},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-cd63fd415bee3db57bd56079","quote":"zich, in voorkomend geval, houden aan de artikelen 34 en 40 van verordening 910/2014;"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-cd63fd415bee3db57bd56079","quote":"zich ervan weerhouden om gegevens die hem zijn toevertrouwd voor andere gevallen te gebruiken dan deze opgesomd onder de punten b), c), d) en e) van artikel 5 van de wet van 8 december 1992"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-cd63fd415bee3db57bd56079","quote":"voor het leesbaar houden van de gegevens tenminste tijdens de wettelijk of reglementair opgelegde dan wel de contractueel overeengekomen duur;"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-cd63fd415bee3db57bd56079","quote":"om de integriteit en authenticiteit van de bewaarde elektronische gegevens te bewaren en om iedere verandering van de bewaarde elektronische gegevens tijdens de bewaring, het consulteren of het overbrengen te vermijden, onder voorbehoud van de veranderingen betreffende de drager of het elektronische formaat van de gegevens die nodig zijn voor de uitvoering van hun dienst;"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-cd63fd415bee3db57bd56079","quote":"op verzoek van de afnemer van de dienst binnen een redelijke termijn de hem door de gebruiker van de dienst opgegeven gegevens aan deze laatste terug te geven in een leesbare en bruikbare vorm, overeengekomen met de afnemer;"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-cd63fd415bee3db57bd56079","quote":"ervoor zorgen dat het proces van vrijwillige vernietiging van de bewaarde gegevens het niet mogelijk maakt om ze volledig of gedeeltelijk te herstellen;"},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-cd63fd415bee3db57bd56079","quote":"gebruik maken van een gekwalificeerde elektronische tijdstempel telkens wanneer de datum en/of het uur moet worden vastgesteld;"},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-6a6a89d4ad927c73525cd897","quote":"de gebruikers van hun dienst, alvorens het contract gesloten wordt en tijdens de ganse duur ervan, gemakkelijke en rechtstreekse toegang bieden tot de volgende informatie die duidelijk en begrijpelijk moet zijn geformuleerd"},{"id":"e11","sourceId":"economic-law-code-2013","passageId":"p-6a6a89d4ad927c73525cd897","quote":"blijk geven van onpartijdigheid ten aanzien van de gebruikers van zijn dienst en van derden;"},{"id":"e12","sourceId":"economic-law-code-2013","passageId":"p-ad9b191262b57aa1d0fecc9a","quote":"middelen beschikken om de dienst conform de eisen gesteld in verordening 910/2014, in titel 2 van boek XII en in deze bijlage te kunnen aanbieden, in het bijzonder om de schadeverantwoordelijkheid aan te kunnen door bijvoorbeeld een geschikte verzekering af te sluiten."},{"id":"e13","sourceId":"economic-law-code-2013","passageId":"p-ad9b191262b57aa1d0fecc9a","quote":"Ingevoegd bij W 2016-07-21/40, art. N1, 037; Inwerkingtreding : 28-09-2016"},{"id":"e14","sourceId":"economic-law-code-2013","passageId":"p-9e32052aad257e1c941c1a8e","quote":"die voor eigen rekening een gekwalificeerde elektronische archiveringsdienst uitbaat, voldoen aan de bepalingen van verordening 910/2014 die van toepassing zijn op de gekwalificeerde verleners van vertrouwensdiensten en aan de eisen bedoeld in deze titel en in zijn bijlage I."},{"id":"e15","sourceId":"economic-law-code-2013","passageId":"p-a6bb4307c7c4ecf0a7782f2d","quote":"Deze titel legt bepaalde regels vast ter aanvulling van verordening 910/2014 in verband met het juridisch kader voor diensten van elektronische handtekening, elektronisch zegel, elektronische archivering, elektronische aangetekende zending en elektronische tijdstempel, verleend door een vertrouwensdienstverlener die in Belgi"},{"id":"e16","sourceId":"economic-law-code-2013","passageId":"p-cd63fd415bee3db57bd56079","quote":"Onverminderd de bepalingen van verordening 910/2014 die van toepassing zijn op de gekwalificeerde vertrouwensdienstverlener"},{"id":"e17","sourceId":"economic-law-code-2013","passageId":"p-ad9b191262b57aa1d0fecc9a","quote":"<Ingevoegd bij W 2016-07-21/40, art. N1, 037; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>"},{"id":"e18","sourceId":"economic-law-code-2013","passageId":"p-9e32052aad257e1c941c1a8e","quote":"<Ingevoegd bij W 2016-07-21/40, art. 11, 037; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>"},{"id":"e19","sourceId":"economic-law-code-2013","passageId":"p-a6bb4307c7c4ecf0a7782f2d","quote":"<Ingevoegd bij W 2016-07-21/40, art. 6, 037; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>"}],"actor":{"text":"Qualified trust service provider established in Belgium that offers a qualified electronic archiving service, and a public body or natural or legal person operating a qualified electronic archiving service for its own account.","evidenceIds":["e1","e2","e14"]},"action":{"text":"Must: a) where applicable comply with arts. 34 and 40 of Regulation 910/2014; b) not use entrusted data for purposes other than those listed in art. 5, b) to e), of the privacy act of 8 December 1992; c) take the measures needed, given the state of the art, to keep the data readable at least for the statutory, regulatory or contractual retention period; d) use the means needed to preserve the integrity and authenticity of the stored data and avoid any change during storage, consultation or transfer, except changes of medium or format needed for the service; e) on request return the data in a readable and usable form within a reasonable time; f) ensure that voluntary destruction makes the data unrecoverable in whole or in part; g) use a qualified electronic timestamp whenever a date or time must be established; i) give users, before and during the contract, easy and direct access to clear information on the terms of use, operation, security measures, incident and complaint procedures, guarantees, liability limits, insurance, contract duration and termination, and the legal effects of the service; j) show impartiality towards users and third parties; k) have sufficient financial resources, in particular to bear liability, for example by insurance.","evidenceIds":["e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"]},"conditions":[{"text":"These requirements apply without prejudice to the provisions of Regulation 910/2014 that apply to the qualified trust service provider.","evidenceIds":["e16"]}],"exceptions":[{"text":"A public body or a natural or legal person operating a qualified electronic archiving service for its own account complies with the annex except points e), i), j) and k).","evidenceIds":["e2"]}],"timing":[{"text":"Annex I is in force from 28 September 2016.","evidenceIds":["e13"]}],"limitations":["Research package rq-11c4b835759d407027c87cf02a655f4b. The index labels the three annex passages as 'Art. XII.N1' (p-cd63fd415bee3db57bd56079, p-6a6a89d4ad927c73525cd897, p-ad9b191262b57aa1d0fecc9a).","Source: Code of Economic Law of 28 February 2013 (economic-law-code-2013), Justel consolidated Dutch text as archived; its title note gives text updates to 4 August 2026 and the archive carries amendments up to at least the law of 20 July 2026 (in force 20 November 2026). The passages have no version ID, so force on the review date (16 December 2026) and any later amendment were not verified against the Belgian Official Gazette.","The extracted text replaces accented characters, degree signs and the section sign with a replacement character; quotes are cut to avoid those characters, so some quotes stop mid-sentence or mid-word. Read the original article before relying on the wording.","Point h) (scanning of paper originals) is stated separately in lk-fbac7753-6292-4d50-9d43-d2570d878e98, and the presumption of conformity for services meeting the standards of the royal decree of 29 March 2019 in lk-ec314bec-c404-4ca2-a521-8c0776b3607a.","Art. XII.28 § 2 also exempts the self-operator from arts. 20(1), 21 and 24(2)(a), (d) and (i) of Regulation 910/2014 and requires prior notification to the supervisory body; that rule is stated in lk-da1c7f15-97b6-408d-a08e-3f3eb7b91607.","Scope: art. XII.24 § 2 states that title 2 of Book XII lays down rules supplementing Regulation (EU) 910/2014 for electronic signature, seal, archiving, registered delivery and timestamp services provided by a trust service provider established in Belgium, or for an archiving service operated for its own account by a public body or a person established in Belgium, and that it applies without prejudice to the Archives Act of 24 June 1955. How the annex applies to qualified services of providers established in other Member States, was not analysed and stays unknown.","Transitional rules: title 2 (arts. XII.24 ff.) was inserted by the Act of 21 July 2016 (not archived as such) from 28 September 2016; no other transitional article for annex I was found in the archived Code. A search is not proof.","Point b) still refers to art. 5 of the repealed privacy act of 8 December 1992; how that reference is read under the GDPR and the Act of 30 July 2018 was not checked and stays unknown.","Possible conflict, recorded here as documentation: since Regulation (EU) 2024/1183, art. 45 undecies of Regulation (EU) 910/2014 (archived consolidation of 20 May 2024, passage p-8b537aa1944dc6bd1a3b1ba9) sets EU requirements for qualified electronic archiving services and requires them to be provided by qualified trust service providers (point a; see also art. 3(49), p-bdf6fbf114d9c4903923cb55), while annex I and art. I.18, 18° of the archived Code (text updated to 4 August 2026) still provide for a self-operated qualified service. Reading 1: annex I keeps applying, including to self-operators. Reading 2: the EU requirements govern qualified archiving and the national self-operated variant can no longer be 'qualified'. Which reading applies was not settled and stays unknown; it changes no Flie behaviour. This session did not record it in the open-question register; the EU archiving rules are stated in lk-97e0f95e-dab7-45ba-9359-0bdf076a835d.","For Flie: the requirements are design references for document and photo retention (readability, integrity, irreversible deletion), but Flie is not a qualified archive and they do not bind it as such. This is an interpretation.","LR5 improvement 2026-12-16 (Opus, run-lr5-opus-w7-1b18-imp, after blind initial reviews run-lr5-opus-w7-1b18-a and -b, package lp-1b18d5372212e535e9a58d02): split from the compound record lk-8ea71f17-660b-49a7-a2eb-613aed6a00b9; this record states the annex I requirements other than point h), with the self-operator exemption only, with the title 2 scope article, its exclusion and the commencement rules. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"applicability":{"status":"PARTIAL","jurisdiction":"BE","evidenceIds":["e15"],"limits":"Title 2 and its annex concern trust service providers established in Belgium and archiving services operated for own account by persons established in Belgium (art. XII.24 § 2)."},"relationships":[{"type":"SPLIT_FROM","target":"lk-8ea71f17-660b-49a7-a2eb-613aed6a00b9","evidenceIds":["e1","e2"],"note":"Successor of the compound record for annex I points a) to g) and i) to k), from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-09-28","evidenceIds":["e17","e18","e19"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. XII.N1, Art. XII.28, Art. XII.24. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-73cbd1d3-1ce1-4410-849a-882886e87268

- inputSha256: `9c914a1f730ace0f333ffa8775d43841e9facc67bba7b15c77f860fd41d73e61`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-9633cc39458e5ac7a79f5922 (context), economic-law-code-2013/p-cd624a594323484348e4f2e8 (cited), economic-law-code-2013/p-973bc229c44a534bfe2858a2 (cited), economic-law-code-2013/p-6d8df4f7a057398820f3eded (context)

```json
{"schemaVersion":"1.2.0","id":"lk-73cbd1d3-1ce1-4410-849a-882886e87268","kind":"obligation","title":"An enterprise providing services to a consumer gives a free proof document on request, unless a quotation or invoice with the prescribed particulars was issued or the price was fixed as a lump sum in advance; the consumer need only pay on delivery of a mandatory proof document (Code of Economic Law arts. VI.89-VI.90)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-cd624a594323484348e4f2e8","quote":"Elke onderneming die diensten verleent aan de consument is verplicht aan de consument die erom verzoekt, gratis een bewijsstuk af te geven."},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-cd624a594323484348e4f2e8","quote":"of indien een bestek of factuur die de in paragraaf 2 genoemde vermeldingen bevat, wordt afgegeven"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-cd624a594323484348e4f2e8","quote":"Deze verplichting vervalt indien de prijs van de dienst werd medegedeeld overeenkomstig artikel VI.3"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-cd624a594323484348e4f2e8","quote":"die het verlenen van een dienst tot voorwerp hebben voor een vast totaalbedrag dat"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-cd624a594323484348e4f2e8","quote":"bepaalt, hetzij op algemene wijze, hetzij voor de diensten of categorie"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-973bc229c44a534bfe2858a2","quote":"De consument moet de geleverde diensten slechts betalen bij de afgifte van het gevraagde bewijsstuk, indien deze afgifte dwingend is voorgeschreven krachtens artikel VI.89."},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-cd624a594323484348e4f2e8","quote":"Onder de toepassing van dit artikel vallen niet de overeenkomsten die onder de benaming \"forfaitair bedrag\" of onder enige andere gelijkwaardige benaming zijn aangegaan"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-cd624a594323484348e4f2e8","quote":"en dat op deze dienst in zijn geheel betrekking heeft"},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-973bc229c44a534bfe2858a2","quote":"<Ingevoegd bij W 2024-02-09/19, art. 21, 129; Inwerkingtreding : 31-03-2024>"},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-cd624a594323484348e4f2e8","quote":"<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>"}],"actor":{"text":"An enterprise providing services to a consumer.","evidenceIds":["e1"]},"action":{"text":"Issues a proof document (bewijsstuk) free of charge to a consumer who asks for one.","evidenceIds":["e1"]},"conditions":[{"text":"The particulars of the proof document are set by royal decree; no royal decree was checked.","evidenceIds":["e5"]},{"text":"Where issuing the document is mandatory, the consumer only has to pay for the services when it is delivered.","evidenceIds":["e6"]}],"exceptions":[{"text":"The obligation lapses if the price of the service was indicated under art. VI.3 § 2 or a quotation or invoice with the prescribed particulars is issued.","evidenceIds":["e2","e3"]},{"text":"Contracts concluded as a lump sum ('forfaitair bedrag') for a fixed total price agreed before the service and covering it as a whole are excluded.","evidenceIds":["e4","e7","e8"]}],"limitations":["Research package rq-75b08a008cd9829f652b6e21b16aa0fc. The implementing royal decree on the proof document (particulars, categories of services) is not archived; its existence and content were not verified.","For Flie: an invoice or work-order summary for private customers could carry the particulars once known; until the royal decree is archived they are unknown and Flie must not claim an invoice satisfies art. VI.89.","Applies to contracts between an enterprise and a consumer; the definitions of consumer, enterprise and product (art. I.1) and the Book VI definitions (art. I.8) were not re-read in full for this batch, so whether a given customer (for example a private homeowner acting partly for a business) is a consumer is not established.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (copy updated to 4 August 2026, saved 4 December 2026). The passages have no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-03-31","evidenceIds":["e9","e10"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VI.90, Art. VI.89. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-77388d61-b5d9-4795-a027-cb7a1c99e457

- inputSha256: `cac09115eee7e1b15cbff5798ba755c4d41f87dc623c369bbce14b793e1ce4b7`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-ff61b3eb2a97056e4bad30b5 (context), economic-law-code-2013/p-3483f830e4948e179052468c (cited), economic-law-code-2013/p-04689b33130c7635a24141f6 (cited), economic-law-code-2013/p-fbb5ee7747b6fd7a07614768 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-77388d61-b5d9-4795-a027-cb7a1c99e457","kind":"prohibition","title":"In consumer contracts, terms letting the enterprise unilaterally set or change the delivery term of a product are unfair (Code of Economic Law art. VI.83, 5°)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-3483f830e4948e179052468c","quote":"In de overeenkomsten gesloten tussen een onderneming en een consument zijn in elk geval onrechtmatig"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-3483f830e4948e179052468c","quote":"de leveringstermijn van een product eenzijdig te bepalen of te wijzigen;"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-04689b33130c7635a24141f6","quote":"(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-04689b33130c7635a24141f6","quote":"<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>"}],"actor":{"text":"An enterprise drafting terms for a contract with a consumer.","evidenceIds":["e1"]},"action":{"text":"Does not use terms that allow the delivery term of a product to be set or changed unilaterally.","evidenceIds":["e1","e2"]},"timing":[{"text":"In force since 31 May 2014 (inserted by W 2013-12-21/23); item 5° carries no later amendment marker in the archived text.","evidenceIds":["e3"]}],"limitations":["Split in LR5 from lk-cf77edfe-ac73-412e-beb4-0255c2b882e3; passages: p-3483f830e4948e179052468c, p-04689b33130c7635a24141f6.","Consequence: An unfair term is prohibited and void; the contract remains binding if it can continue without the unfair term, and the consumer cannot waive these rights (art. VI.84 § 1).","Item 5° has no 'depending only on its will' qualifier and no indexation exception. Whether a planning tool that proposes dates, or an agreed mechanism for weather delays, amounts to a unilateral setting of the delivery term is not settled by the text.","For Flie: planning screens may show expected dates but must not present them as a contractually binding unilateral change of a consumer's delivery term.","Chapter 6 also applies to contracts with associations of co-owners with 75% or more non-professional lots (art. VI.81/1, lk-47096dfb-4378-4964-9d74-22a0592bdea5).","The listed terms are unfair 'in any case' (black list); other terms may still be unfair under the general test of art. I.8, 22° and art. VI.82, which is not stated here.","Applies to contracts between an enterprise and a consumer; whether a given customer (for example a private homeowner acting partly for a business) is a consumer under arts. I.1 and I.8 is not established here.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (economic-law-code-2013; copy updated to 4 August 2026, saved 4 December 2026). The passages have no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","The extraction replaces the section sign, the degree sign and some accented letters with a replacement character; quotes stop before those characters, so some end mid-word.","LR5 improvement 2026-12-16: split from the compound record lk-cf77edfe-ac73-412e-beb4-0255c2b882e3, which two blind Opus initial reviews (run-lr5-opus-w10-4dfc-a and -b, package lp-4dfc75d572da257e1bc43f7f) found bundled separately amendable rules; this record states the art. VI.83, 5° rule on unilateral setting or change of the delivery term. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-cf77edfe-ac73-412e-beb4-0255c2b882e3","evidenceIds":["e1"],"note":"Atomic successor: the art. VI.83, 5° rule on unilateral setting or change of the delivery term."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-05-31","evidenceIds":["e4"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VI.83. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7771eb8a-6098-425a-94b6-ecee823ee502

- inputSha256: `77f205ab097964b7fa416e05249e31a725c996a7e53d0b3e86ea78e86852d7fe`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-05bc11984b259793d642925f (context), economic-law-code-2013/p-726448d68da9af4d4b143b3c (cited), economic-law-code-2013/p-92adad804eed7cc165cff70c (cited), economic-law-code-2013/p-9705091efaebe8b9f3f9b9b6 (cited), economic-law-code-2013/p-8e598df035314ef254f43f61 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7771eb8a-6098-425a-94b6-ecee823ee502","kind":"obligation","title":"After withdrawal from an off-premises contract the enterprise refunds all payments within 14 days by the same payment method and collects bulky goods delivered at home at its own cost; a consumer who expressly asked for an early start pays a proportionate amount (Code of Economic Law arts. VI.70-VI.72)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-726448d68da9af4d4b143b3c","quote":"De onderneming vergoedt alle van de consument ontvangen betalingen, inclusief, desgevallend, de leveringskosten, onverwijld en in elk geval veertien dagen na de dag waarop ze wordt"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-726448d68da9af4d4b143b3c","quote":"onder gebruikmaking van hetzelfde betaalmiddel als hetgeen door de consument tijdens de oorspronkelijke transactie werd gebruikt"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-92adad804eed7cc165cff70c","quote":"haalt de onderneming, indien de goederen bij de consument thuis zijn geleverd bij het sluiten van de overeenkomst, deze op eigen kosten af indien de goederen door hun aard niet per gewone post kunnen worden teruggezonden"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-92adad804eed7cc165cff70c","quote":"betaalt de consument de onderneming een bedrag dat evenredig is aan hetgeen reeds is geleverd"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-92adad804eed7cc165cff70c","quote":"de onderneming heeft nagelaten de informatie overeenkomstig artikel VI.64"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-9705091efaebe8b9f3f9b9b6","quote":"automatisch een einde aan elke aanvullende overeenkomst, zonder kosten voor de consument"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-726448d68da9af4d4b143b3c","quote":"tenzij de consument uitdrukkelijk met een ander betaalmiddel heeft ingestemd"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-726448d68da9af4d4b143b3c","quote":"mag de onderneming, voor wat betreft verkoopovereenkomsten, wachten met de terugbetaling totdat hij alle goederen heeft teruggekregen, of totdat de consument heeft aangetoond dat hij de goederen heeft teruggezonden, naar gelang welk tijdstip eerst valt."},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-726448d68da9af4d4b143b3c","quote":"Behoudens wanneer de onderneming heeft aangeboden zelf de goederen af te halen"},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-92adad804eed7cc165cff70c","quote":"de consument er niet uitdrukkelijk om heeft verzocht met de uitvoering van de dienst te beginnen tijdens de herroepingstermijn overeenkomstig artikel VI.65"},{"id":"e11","sourceId":"economic-law-code-2013","passageId":"p-9705091efaebe8b9f3f9b9b6","quote":"<W 2018-07-30/47, art. 7, 065; Inwerkingtreding : 15-09-2018>"},{"id":"e12","sourceId":"economic-law-code-2013","passageId":"p-726448d68da9af4d4b143b3c","quote":"<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>"}],"actor":{"text":"An enterprise informed that a consumer withdraws from an off-premises contract.","evidenceIds":["e1"]},"action":{"text":"Refunds all payments received, including delivery costs where applicable, without delay and within 14 days, using the original payment method unless the consumer expressly agreed otherwise; collects at its own cost goods delivered to the consumer's home at conclusion that cannot be returned by ordinary post.","evidenceIds":["e1","e2","e3","e7"]},"conditions":[{"text":"A consumer who expressly asked for services to start during the withdrawal period pays an amount proportionate to what was supplied.","evidenceIds":["e4"]}],"exceptions":[{"text":"The consumer bears no cost for services performed during the withdrawal period if the enterprise failed to give the withdrawal information (or the information on proportionate costs) or no express request was made.","evidenceIds":["e5","e10"]},{"text":"Withdrawal automatically ends any ancillary contract without cost to the consumer.","evidenceIds":["e6"]},{"text":"For sales contracts the enterprise may wait with the refund until it has received all the goods back or the consumer has shown that the goods were sent back, whichever comes first, unless it offered to collect the goods itself (art. VI.70 § 3).","evidenceIds":["e8","e9"]}],"quantities":[{"text":"14 days for the refund.","evidenceIds":["e1"]}],"limitations":["Research packages rq-a0702336f78a383a6fcf66dec7af46cf (arts. VI.70-VI.71) and rq-75b08a008cd9829f652b6e21b16aa0fc (art. VI.72). The art. VI.70 quote stops before 'geïnformeerd', which the extraction renders with a replacement character.","For Flie: a refund or credit note after withdrawal and the proportionate amount for work already done are company decisions; Flie may record them but must not compute the amount as legally settled.","Applies to contracts between an enterprise and a consumer; the definitions of consumer, enterprise and product (art. I.1) and the Book VI definitions (art. I.8) were not re-read in full for this batch, so whether a given customer (for example a private homeowner acting partly for a business) is a consumer is not established.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (copy updated to 4 August 2026, saved 4 December 2026). The passages have no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-09-15","evidenceIds":["e11","e12"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VI.72, Art. VI.70, Art. VI.71. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-813c0e2a-3258-4e1b-b6e1-6910b74b1d90

- inputSha256: `ce32cf090cd2ba69eabd7233683e80849188722367afbcdead037c69087703ea`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-ff61b3eb2a97056e4bad30b5 (context), economic-law-code-2013/p-3483f830e4948e179052468c (cited), economic-law-code-2013/p-04689b33130c7635a24141f6 (cited), economic-law-code-2013/p-fbb5ee7747b6fd7a07614768 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-813c0e2a-3258-4e1b-b6e1-6910b74b1d90","kind":"prohibition","title":"In consumer contracts, terms giving the enterprise the right to change characteristics of the product to be delivered are unfair where those characteristics are essential for the consumer or for the use the consumer intends, if that use was communicated and accepted or was reasonably foreseeable (Code of Economic Law art. VI.83, 4°)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-3483f830e4948e179052468c","quote":"In de overeenkomsten gesloten tussen een onderneming en een consument zijn in elk geval onrechtmatig"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-3483f830e4948e179052468c","quote":"de onderneming het recht te verlenen om de kenmerken van het te leveren product te wijzigen, indien die kenmerken wezenlijk zijn voor de consument, of voor het gebruik waartoe hij het product bestemt, althans voor zover dit gebruik aan de onderneming was medegedeeld en door haar aanvaard of voor zover, bij gebrek aan een dergelijke specificatie, dit gebruik redelijkerwijze was te voorzien;"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-04689b33130c7635a24141f6","quote":"(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-04689b33130c7635a24141f6","quote":"<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>"}],"actor":{"text":"An enterprise drafting terms for a contract with a consumer.","evidenceIds":["e1"]},"action":{"text":"Does not use terms that give the enterprise the right to change the characteristics of the product to be delivered where those characteristics are essential for the consumer, or for the use to which the consumer puts the product, at least where that use was communicated to and accepted by the enterprise or, failing such specification, was reasonably foreseeable.","evidenceIds":["e1","e2"]},"timing":[{"text":"In force since 31 May 2014 (inserted by W 2013-12-21/23); item 4° carries no later amendment marker in the archived text.","evidenceIds":["e3"]}],"limitations":["Split in LR5 from lk-cf77edfe-ac73-412e-beb4-0255c2b882e3; passages: p-3483f830e4948e179052468c, p-04689b33130c7635a24141f6.","Consequence: An unfair term is prohibited and void; the contract remains binding if it can continue without the unfair term, and the consumer cannot waive these rights (art. VI.84 § 1).","Unlike 2° and 3°, item 4° has no 'depending only on its will' qualifier and no indexation exception. 'Product' covers goods and services (art. I.1); which material or design changes in a construction contract touch essential characteristics is not settled by the text and is decided by the company with its advisor.","Chapter 6 also applies to contracts with associations of co-owners with 75% or more non-professional lots (art. VI.81/1, lk-47096dfb-4378-4964-9d74-22a0592bdea5).","The listed terms are unfair 'in any case' (black list); other terms may still be unfair under the general test of art. I.8, 22° and art. VI.82, which is not stated here.","Applies to contracts between an enterprise and a consumer; whether a given customer (for example a private homeowner acting partly for a business) is a consumer under arts. I.1 and I.8 is not established here.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (economic-law-code-2013; copy updated to 4 August 2026, saved 4 December 2026). The passages have no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","The extraction replaces the section sign, the degree sign and some accented letters with a replacement character; quotes stop before those characters, so some end mid-word.","LR5 improvement 2026-12-16: split from the compound record lk-cf77edfe-ac73-412e-beb4-0255c2b882e3, which two blind Opus initial reviews (run-lr5-opus-w10-4dfc-a and -b, package lp-4dfc75d572da257e1bc43f7f) found bundled separately amendable rules; this record states the art. VI.83, 4° rule on changing essential characteristics. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-cf77edfe-ac73-412e-beb4-0255c2b882e3","evidenceIds":["e1"],"note":"Atomic successor: the art. VI.83, 4° rule on changing essential characteristics."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-05-31","evidenceIds":["e4"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VI.83. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8edcff18-e2e7-45dd-a8d8-8cb96daccce6

- inputSha256: `718eefd89e01f12af389f21c393324d19bec28210c54fd2481ee916e124a9240`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-f586e6a94b2489e48c57bbc6 (context), economic-law-code-2013/p-6463277a21fcc0992062256b (cited), economic-law-code-2013/p-35935908f5795cc7c1511353 (cited), economic-law-code-2013/p-04f1b9c25fbed2fedd643c08 (cited), economic-law-code-2013/p-53853f18702b433692b4f396 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8edcff18-e2e7-45dd-a8d8-8cb96daccce6","kind":"obligation","title":"After withdrawal from a distance contract, the enterprise refunds all payments within 14 days using the same payment method; a consumer who asked for services to start during the withdrawal period pays a proportionate amount, otherwise nothing (Code of Economic Law arts. VI.50-VI.52)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-6463277a21fcc0992062256b","quote":"De onderneming vergoedt alle van de consument ontvangen betalingen, inclusief, desgevallend, de leveringskosten, onverwijld en in elk geval binnen14 dagen"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-6463277a21fcc0992062256b","quote":"onder gebruikmaking van hetzelfde betaalmiddel als hetgeen door de consument tijdens de oorspronkelijke transactie werd gebruikt"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-35935908f5795cc7c1511353","quote":"betaalt de consument de onderneming een bedrag dat evenredig is aan hetgeen reeds is geleverd"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-35935908f5795cc7c1511353","quote":"Als de totale prijs excessief is, wordt het evenredige bedrag berekend op grondslag van de marktwaarde van het geleverde."},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-35935908f5795cc7c1511353","quote":"de consument er niet uitdrukkelijk om heeft verzocht met de uitvoering van de dienst te beginnen tijdens de herroepingstermijn overeenkomstig artikel VI.46"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-35935908f5795cc7c1511353","quote":"de onderneming heeft nagelaten de informatie overeenkomstig artikel VI.45"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-04f1b9c25fbed2fedd643c08","quote":"automatisch een einde aan elke aanvullende overeenkomst, zonder kosten voor de consument"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-6463277a21fcc0992062256b","quote":"tenzij de consument uitdrukkelijk met een ander betaalmiddel heeft ingestemd"},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-6463277a21fcc0992062256b","quote":"mag de onderneming, voor wat betreft verkoopovereenkomsten, wachten met de terugbetaling totdat zij alle goederen heeft teruggekregen, of totdat de consument heeft aangetoond dat hij de goederen heeft teruggezonden, naar gelang welk tijdstip eerst valt."},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-6463277a21fcc0992062256b","quote":"Behoudens wanneer de onderneming heeft aangeboden de goederen zelf af te halen"},{"id":"e11","sourceId":"economic-law-code-2013","passageId":"p-04f1b9c25fbed2fedd643c08","quote":"<W 2014-04-19/39, art. 22, 021; Inwerkingtreding : 01-04-2015>"},{"id":"e12","sourceId":"economic-law-code-2013","passageId":"p-6463277a21fcc0992062256b","quote":"<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>"}],"actor":{"text":"An enterprise informed that a consumer withdraws from a distance contract.","evidenceIds":["e1"]},"action":{"text":"Refunds all payments received, including delivery costs where applicable, without delay and at the latest within 14 days, using the consumer's original payment method unless the consumer expressly agreed otherwise.","evidenceIds":["e1","e2","e8"]},"conditions":[{"text":"If the consumer expressly requested that services start during the withdrawal period, the consumer pays an amount proportionate to what was supplied, based on the contract price or the market value if the price is excessive.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"The consumer bears no cost for services performed during the withdrawal period if the enterprise failed to give the withdrawal information or the consumer made no express request to start.","evidenceIds":["e5","e6"]},{"text":"Withdrawal automatically ends any ancillary contract without cost to the consumer.","evidenceIds":["e7"]},{"text":"For sales contracts the enterprise may wait with the refund until it has received all the goods back or the consumer has shown that the goods were sent back, whichever comes first, unless it offered to collect the goods itself (art. VI.50 § 3).","evidenceIds":["e9","e10"]}],"quantities":[{"text":"14 days for the refund.","evidenceIds":["e1"]}],"limitations":["Research package rq-a0702336f78a383a6fcf66dec7af46cf. The quote keeps the extraction's 'binnen14' without a space.","For Flie: a credit note or refund record after withdrawal, and a proportionate amount for work already done, are company decisions; Flie may record them but must not compute the proportionate amount as legally settled.","Applies to contracts between an enterprise and a consumer; the definitions of consumer, enterprise and product (art. I.1) and the Book VI definitions (art. I.8) were not re-read in full for this batch, so whether a given customer (for example a private homeowner acting partly for a business) is a consumer is not established.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (copy updated to 4 August 2026, saved 4 December 2026). The passages have no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-04-01","evidenceIds":["e11","e12"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VI.52, Art. VI.50, Art. VI.51. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9ec43d67-7a8b-4d21-a6b8-f1e29503c47d

- inputSha256: `bf91da9209f6def4dc44c4c4ec300504e435d22a1a7b911d2569d335b66a511c`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9ec43d67-7a8b-4d21-a6b8-f1e29503c47d","kind":"obligation","title":"Scope of the basic fire standards: new buildings and extensions","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998."},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"}],"actor":{"text":"No duty-holder is named; article 1 sets the material scope of the annexes (buildings to be constructed and extensions of existing buildings).","evidenceIds":["e1","e2"]},"action":{"text":"The technical specifications in the annexes apply to buildings to be constructed and to extensions of existing buildings, limited to the extension.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"The basic standards do not apply to existing buildings: high and medium-high buildings whose building application was submitted before 26 May 1995, and low buildings whose building application was submitted before 1 January 1998. An extension of such a building is covered for the extension part.","evidenceIds":["e2","e3","e4","e5"]}],"limitations":["Archived consolidated decree. Verify applicable annex, building classification, permit date, exclusions, amendments and competent authority interpretation before project use. Not a certification or executable safety rule.","LR5 improvement 2026-12-16: two blind Opus initial reviews (run-lr5-opus-w11-41e4-a and -b, package lp-41e47743ede97b41b0fdd216): the exception now states the two application-date cut-offs that art. 1 gives for existing buildings, and the actor says that the article names no duty-holder and sets the material scope. Which annex version applies to a project depends on its building application date: the annexes were replaced or amended by royal decrees of 2003, 2009, 2012, 2016 (in force 1 April 2017) and 20 May 2022 (in force 1 July 2022), whose own transitional rules are not archived; annexes 2/1, 3/1 and 4/1 are archived only as images and annex 1 is not reproduced. Annex 6 (industrial buildings) has its own scope for applications from 15 August 2009 with exclusions in its point 1.2.2. Art. 2 applies the specifications to all buildings defined in the annexes regardless of use and presumes compliance where a building meets the matching specifications for a later application of the same category. Regional rules may add requirements.","Unreviewed research; no effective period or final applicability decision asserted.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2003-04-04","evidenceIds":["e6"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a44e4890-285f-4c21-b672-bd07dcd46028

- inputSha256: `4390cf87799506122578bca4522f2789b503578eb26c5ae0f75461118e80995f`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-eb21379f0360e6394b80a747 (context), economic-law-code-2013/p-ef3e957016008f2336def534 (cited), economic-law-code-2013/p-b5d668bce55299532df0fab5 (cited), economic-law-code-2013/p-05bc11984b259793d642925f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a44e4890-285f-4c21-b672-bd07dcd46028","kind":"deadline","title":"A consumer may withdraw from an off-premises contract within 14 days without giving reasons; for service contracts the period runs from conclusion, and it is extended by 12 months if withdrawal information was not given (Code of Economic Law arts. VI.67-VI.68)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-ef3e957016008f2336def534","quote":"beschikt de consument over een termijn van 14 dagen om de buiten verkoopruimten gesloten overeenkomst zonder opgave van redenen te herroepen"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-ef3e957016008f2336def534","quote":"voor dienstenovereenkomsten, de dag waarop de overeenkomst wordt gesloten;"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-ef3e957016008f2336def534","quote":"Onverminderd artikel VI.73"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-b5d668bce55299532df0fab5","quote":"loopt de herroepingstermijn af twaalf maanden na het einde van de oorspronkelijke in artikel VI.67"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-b5d668bce55299532df0fab5","quote":"verstrijkt de herroepingstermijn veertien dagen na de dag waarop de consument die informatie heeft ontvangen."},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-ef3e957016008f2336def534","quote":"voor verkoopovereenkomsten, de dag waarop de consument of een door de consument aangewezen derde partij, die niet de vervoerder is, de goederen fysiek in bezit neemt"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-ef3e957016008f2336def534","quote":"en zonder andere kosten te moeten dragen dan die welke in artikel VI.70,"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-ef3e957016008f2336def534","quote":"het laatste goed fysiek in bezit neemt"},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-ef3e957016008f2336def534","quote":"<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>"}],"actor":{"text":"A consumer who concluded an off-premises contract with an enterprise.","evidenceIds":["e1"]},"action":{"text":"May withdraw from the contract within 14 days without giving reasons and without costs other than those of arts. VI.70 § 1 second paragraph and VI.71.","evidenceIds":["e1","e7"]},"exceptions":[{"text":"Not for the contracts excluded by art. VI.73, which include the construction of new buildings and substantial conversion of existing buildings (separate proposition).","evidenceIds":["e3"]}],"timing":[{"text":"The 14 days end 14 days after conclusion for service contracts and 14 days after physical possession of the (last) goods for sales contracts.","evidenceIds":["e2","e6","e8"]},{"text":"If the withdrawal information of art. VI.64 § 1 7° was not given, the period ends 12 months after the end of the original period; if it is given within those 12 months, the period ends 14 days after receipt.","evidenceIds":["e4","e5"]}],"quantities":[{"text":"14 days; extension of 12 months.","evidenceIds":["e1","e4"]}],"limitations":["Research package rq-a0702336f78a383a6fcf66dec7af46cf. Art. VI.68 (p-b5d668bce55299532df0fab5) and art. VI.69 (exercise of the right) are outside the package; VI.68 was read as context. The text of § 3 of art. VI.67 was repealed (W 2015-10-26/06).","Whether a contract combining goods and installation is a sales contract (art. I.8 33°) or a service contract for the start of the period was not analysed per contract type.","For Flie: a quotation signed at a private customer's home could show the withdrawal deadline and hold planned work until it has passed unless the customer expressly asked to start (art. VI.65); the company decides the qualification and Flie must not present a deadline as legally certain.","Applies to contracts between an enterprise and a consumer; the definitions of consumer, enterprise and product (art. I.1) and the Book VI definitions (art. I.8) were not re-read in full for this batch, so whether a given customer (for example a private homeowner acting partly for a business) is a consumer is not established.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (copy updated to 4 August 2026, saved 4 December 2026). The passages have no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-05-31","evidenceIds":["e9"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VI.67, Art. VI.68. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### fire-safety-royal-decree-1994 p-78eef66e950c559626319777 (context by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06)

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

### fire-safety-royal-decree-1994 p-c9132d78cf8069fe6fb3f442 (cited by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06)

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

### fire-safety-royal-decree-1994 p-8ae280be87ceb59a7c68ba7c (cited by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06)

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

### fire-safety-royal-decree-1994 p-b9dca0cac0892553208bed84 (context by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06)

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

### fire-safety-royal-decree-1994 p-3263ada213a4e01118f846d1 (cited by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06)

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

### fire-safety-royal-decree-1994 p-2b875e301a928e0600cc0a97 (context by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06)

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

### fire-safety-royal-decree-1994 p-097bcd5d7ec882c4a7d2202b (cited by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80001)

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

### fire-safety-royal-decree-1994 p-3ef6aee48e5bf3bcc7717fc2 (cited by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80001)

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

### fire-safety-royal-decree-1994 p-926f7104e483401b3cace260 (context by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80001, lk-9ec43d67-7a8b-4d21-a6b8-f1e29503c47d)

```text
Tekst
```

### fire-safety-royal-decree-1994 p-cf0feb19503e93013f112731 (cited by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80001, lk-9ec43d67-7a8b-4d21-a6b8-f1e29503c47d)

```text
Artikel 1. <KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003> De technische specificaties die opgenomen zijn in de bijlagen van dit besluit zijn van toepassing op :
- de op te richten gebouwen;
- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding.
De basisnormen zijn niet van toepassing op bestaande gebouwen.
Als " bestaande gebouwen " worden beschouwd :
- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;
- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998.
```

### fire-safety-royal-decree-1994 p-82402def7f88840bbc03af64 (context by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80001, lk-9ec43d67-7a8b-4d21-a6b8-f1e29503c47d)

```text
Art. 2.Deze technische specificaties zijn van toepassing op alle [1 ...]1 gebouwen zoals gedefinieerd in de bijlagen bij dit besluit ongeacht hun bestemming.
[1 Ongeacht of een technische specificatie een versoepeling of een verzwaring van de eis inzake brandveiligheid inhoudt, geldt dat een gebouw wordt verondersteld eveneens aan bepaalde technische specificaties te voldoen indien dit gebouw aan de overeenstemmende technische specificaties voldoet die van toepassing zijn op een willekeurig gebouw van dezelfde categorie waarvoor de aanvraag voor de bouw later werd ingediend.]1
----------
(1)<KB 2016-12-07/20, art. 2, 009; Inwerkingtreding : 01-04-2017>
```

### fire-safety-royal-decree-1994 p-91b384087c9ead6fedf813f5 (context by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80001)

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

### wellbeing-at-work-code-2017 p-e14b90b72250d85a6888a348 (context by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06)

```text
Art. III.4-9. Arbeidsmiddelen bestemd voor gebruik op plaatsen waar een explosieve atmosfeer aanwezig kan zijn, die reeds in gebruik zijn, of die v��r 30 juni 2003 voor de eerste maal ter beschikking van de werknemers worden gesteld, moeten vanaf die datum voldoen aan de minimumvoorschriften van bijlage III.4-2, deel A, wanneer de risico's die inherent zijn aan explosieve atmosferen niet gedekt zijn door de voorschriften van een ander koninklijk besluit dat een communautaire richtlijn geheel of gedeeltelijk omzet.
Arbeidsmiddelen bestemd voor gebruik in ruimten waar een explosieve atmosfeer aanwezig kan zijn en die op 30 juni 2003 of later voor de eerste maal ter beschikking van de werknemers worden gesteld, moeten voldoen aan de voorschriften van bijlage III.4-2, deel A en deel B.
TITEL 5. - OPSLAGPLAATSEN VOOR ONTVLAMBARE VLOEISTOFFEN
HOOFDSTUK I. - Algemene bepalingen
```

### wellbeing-at-work-code-2017 p-9731886e2fcce40d31195b68 (cited by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06)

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

### wellbeing-at-work-code-2017 p-116dacb7c4db61b2bed3cfbe (context by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06)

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

### wellbeing-at-work-code-2017 p-f708e3f8567fb96ca0372518 (context by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06)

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

### wellbeing-at-work-code-2017 p-bb19f0c489db9f3087b57d4d (cited by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06)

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

### wellbeing-at-work-code-2017 p-27b0bec4def42d8a7cd9b9e0 (context by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06)

```text
Inhoudstafel
BOEK I. - ALGEMENE BEGINSELEN
TITEL 1. - INLEIDENDE BEPALINGEN
HOOFDSTUK I. - Oorsprong van de bepalingen
```

### employment-contracts-act-1978 p-54af684b8b726a4b28a82c59 (context by lk-1120c6a4-ad18-41d1-8c4e-78cfacd00fef)

```text
Art. 77/1.[1 � 1. Dit hoofdstuk is van toepassing op de bedienden en de werkgevers die onder het toepassingsgebied vallen van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comit�s.
� 2. De toepassing van de regeling voorzien in dit hoofdstuk is evenwel beperkt tot de ondernemingen in moeilijkheden bedoeld in � 4 die gebonden zijn door :
1� een collectieve arbeidsovereenkomst, gesloten in het paritair comit� en neergelegd ter griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg;
2� bij ontstentenis van een collectieve arbeidsovereenkomst bedoeld in 1�, voor de ondernemingen met een vakbondsafvaardiging, een collectieve arbeidsovereenkomst gesloten op het niveau van de onderneming. Indien binnen de twee weken na het opstarten van de onderhandelingen, via de formele uitnodiging van de vakbondsafvaardiging, om te komen tot het sluiten van een collectieve arbeidsovereenkomst op het niveau van de onderneming, geen resultaten worden bereikt, kan de werkgever de regeling bedoeld in dit hoofdstuk vooralsnog toepassen voor zover hij gebonden is door een ondernemingsplan bedoeld in dit artikel, dat is goedgekeurd overeenkomstig de procedure voorzien in � 3;
3� bij ontstentenis van een collectieve arbeidsovereenkomst als bedoeld in 1�, voor de ondernemingen zonder vakbondsafvaardiging, een ondernemingsplan als bedoeld in dit artikel, dat is goedgekeurd overeenkomstig de procedure voorzien in � 3;
4� bij ontstentenis van een collectieve arbeidsovereenkomst bedoeld in 1�, voor de ondernemingen zonder vakbondsafvaardiging, een collectieve arbeidsovereenkomst.
Het bij 2� en 3� bepaalde ondernemingsplan heeft bindende kracht ten aanzien van de bedienden en de werkgever in de onderneming.
De collectieve arbeidsovereenkomsten en de ondernemingsplannen bepaald in de punten 1� tot 4� moeten :
- uitdrukkelijk vermelden dat ze gesloten zijn in het kader van dit hoofdstuk;
- worden neergelegd ter griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg;
- maatregelen bevatten tot maximaal behoud van de tewerkstelling;
- het bedrag van het supplement bedoeld in artikel 77/4, � 7 vermelden;
- de duurtijd van de volledige schorsing van de overeenkomst of van de regeling van de gedeeltelijke arbeid bepalen, zonder dat die duurtijd de maximale duurtijd bepaald in artikel 77/7 mag overschrijden.
� 3. Het ondernemingsplan bedoeld in � 2, eerste lid, 2� en 3�, moet door de onderneming samen met een gemotiveerde aanvraag bij aangetekend schrijven worden overgemaakt aan de Directeur-generaal van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
De Directeur-generaal legt het betrokken ondernemingsplan onmiddellijk ter beslissing voor aan de Commissie " Ondernemingsplannen " bedoeld in het hoofdstuk 3 van Titel 1 van de wet van 1 februari 2011 houdende verlenging van de crisismaatregelen en uitvoering van het interprofessioneel akkoord.
De Commissie neemt binnen de twee weken na ontvangst van het ondernemingsplan een gemotiveerde beslissing op basis van volgende criteria :
- de onderneming voldoet aan de voorwaarden tot erkenning als onderneming in moeilijkheden overeenkomstig de bepalingen van � 4;
- het ondernemingsplan voldoet aan de bepalingen van � 2;
- er wordt aangetoond dat de toepassing van de regeling voorzien in het ondernemingsplan leidt tot het vermijden van ontslagen.
De gemotiveerde beslissingen van deze Commissie worden door de Directeur-generaal van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg overgemaakt aan de betrokken ondernemingen [4 en aan de Rijksdienst voor Arbeidsvoorziening]4.
```

### employment-contracts-act-1978 p-d2283e975524e2307e200a4a (cited by lk-1120c6a4-ad18-41d1-8c4e-78cfacd00fef)

```text
� 4. Onder onderneming in moeilijkheden wordt begrepen :
1� de onderneming, in de zin van de juridische entiteit, met een substanti�le daling van minimum 10 % van de omzet of de productie in ��n van de vier kwartalen voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk, vergeleken met hetzelfde kwartaal [2 [3 [4 ...]4 van een van de twee kalenderjaren die de aanvraag voorafgaat]3 ]2; als deze daling niet voortvloeit uit het laatste kwartaal voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk, dan moet de dalende trend worden bevestigd in het of de daaropvolgende kwarta(a)l(en), voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk. Als bewijs van de daling in de omzetcijfers wordt de btw-aangifte van de betreffende kwartalen als bijlage toegevoegd.
De substanti�le daling van 10 % van de productie moet :
- betrekking hebben op de volledige productie van de onderneming;
- bekomen worden door een weging in functie van de belangrijkheid van de diverse producten in het productieproces en aanleiding geven tot een daaraan gerelateerde daling van de productieve arbeidsuren van de werknemers;
- bewezen worden door de indiening van een dossier dat, naast de btw-aangiften van alle betreffende kwartalen, ook documenten bevat die de vereiste daling inzake productie aantonen en die de gevolgde berekeningswijze toelichten, zoals boekhoudkundige stukken en verslagen overgemaakt aan de ondernemingsraad;
2� de onderneming, in de zin van de technische bedrijfseenheid bedoeld bij artikel 14 van de wet van 20 september 1948 houdende organisatie van het bedrijfsleven, of van de juridische entiteit of van de vestigingseenheid in de zin van de wet van 16 januari 2003 tot oprichting van een Kruispuntbank van Ondernemingen, die, tijdens het kwartaal voorafgaand aan het kwartaal tijdens het welke het formulier bedoeld bij artikel 77/3 wordt betekend, een aantal dagen tijdelijke werkloosheid wegens economische redenen voor werklieden kent van ten minste 10 % van het globaal aantal aan de Rijksdienst voor Sociale Zekerheid aangegeven dagen;
3� de onderneming, in de zin van de juridische entiteit, met een substanti�le daling van de bestellingen van minimum 10 % in ��n van de vier kwartalen voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk, vergeleken met hetzelfde kwartaal [2 [3 [4 ...]4 van een van de twee kalenderjaren die de aanvraag voorafgaat]3 ]2; als deze daling niet voortvloeit uit het laatste kwartaal voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk, dan moet de dalende trend worden bevestigd in het of de daaropvolgende kwarta(a)l(en) voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk.
[3 4� de onderneming die door de minister van Werk wordt erkend als onderneming in moeilijkheden op basis van onvoorziene omstandigheden die op korte termijn een substanti�le daling van de omzet, de productie of het aantal bestellingen tot gevolg hebben.]3
De substanti�le daling van 10 % van de bestellingen moet :
- betrekking hebben op alle bestellingen van de onderneming;
- bekomen worden door een weging in functie van de belangrijkheid van de diverse bestellingen en aanleiding geven tot een daaraan gerelateerde daling van de productieve arbeidsuren van de werknemers;
- bewezen worden door de indiening van een dossier dat, naast ten indicatieve titel de btw-aangiften van alle betreffende kwartalen, ook alle documenten bevat die de vereiste daling inzake bestellingen aantonen en die de gevolgde berekeningswijze toelichten, zoals boekhoudkundige stukken en verslagen overgemaakt aan de ondernemingsraad.
[5 In afwijking op het algemene principe voorzien in deze paragraaf, kan een onderneming die niet onderworpen is aan de btw het bewijs leveren dat haar omzet, productie of bestellingen zijn gedaald op basis van alle documenten of rechtvaardigingsstukken van boekhoudkundige aard, andere dan btw-aangiften.]5
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de criteria tot erkenning van onderneming in moeilijkheden bedoeld in deze paragraaf wijzigen.
De Koning kan eveneens, bij een besluit vastgesteld na overleg in de Ministerraad, het referentiejaar bedoeld in deze paragraaf wijzigen.
� 5. Wanneer de onderneming haar ondernemingsplan overmaakt bij aangetekend schrijven aan de Directeur-generaal van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg, moet zij het bewijs leveren dat zij voldoet aan ��n van de criteria van onderneming in moeilijkheden zoals bepaald in � 4, daarbij gebruik makend van het formulier en zijn bijlagen als bedoeld in artikel 77/3.
Wanneer de onderneming voor de periode bepaald in � 4, eerste lid, 2�, de toepassing van de regelingen voorzien in artikel 51 voor werklieden van ten minste 10 % van het globaal aantal aan de Rijksdienst voor Sociale Zekerheid aangegeven dagen inroept, moet zij het bewijs daarvan leveren door een verklaring op eer, daarbij gebruik makend van het formulier en zijn bijlagen, als bedoeld in artikel 77/3.
De bovenvermelde documenten en formulieren moeten gevoegd worden bij de aanvraag bepaald in � 3.
� 6. De Commissie bedoeld in � 3, staat voor de ondernemingsplannen bedoeld in � 2, eerste lid, 3�, een afwijking toe op het bedrag van het supplement bedoeld in artikel 77/4, � 7, indien aan volgende voorwaarden is voldaan :
```

### employment-contracts-act-1978 p-f63bd577f538984da202973d (cited by lk-1120c6a4-ad18-41d1-8c4e-78cfacd00fef)

```text
1� de onderneming heeft daartoe een akkoord gesloten met alle bedienden uit de onderneming;
2� de onderneming toont aan dat er effectief overleg geweest is met alle bedienden uit de onderneming.
De Commissie bedoeld in � 3, kan voor de ondernemingsplannen bedoeld in � 2, eerste lid, 2� en 3�, een afwijking toestaan op het bedrag bedoeld in artikel 77/4, � 7, indien de Commissie dit verantwoord acht. Deze beslissing moet bij unanimiteit genomen worden.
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

### employment-contracts-act-1978 p-b626b711710a1c2f2d0d2670 (context by lk-1120c6a4-ad18-41d1-8c4e-78cfacd00fef)

```text
Art. 77/2. [1 De werkgever waarvan de onderneming voldoet aan ��n van de voorwaarden bedoeld in artikel 77/1, � 4, en die gebonden is door een collectieve arbeidsovereenkomst of een ondernemingsplan bedoeld in afdeling 1 van dit hoofdstuk, kan gebruik maken van de bepalingen van deze afdeling.]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 19, 071; Inwerkingtreding : 01-01-2012>
```

### economic-law-code-2013 p-d7075bb4c2744bd5b5d01845 (cited by lk-156a515b-746e-4fd9-8be5-4cb2c589720b)

```text
Art. VI.44/3.[1 � 1. Onverminderd het verbod op oneerlijke handelspraktijken in de zin van de artikelen VI.93 en volgende, en voordat een consument door een overeenkomst op afstand, of een overeenstemmend aanbod, op een onlinemarktplaats is gebonden, verstrekt de aanbieder van de onlinemarktplaats op een duidelijke en begrijpelijke manier die passend is voor communicatie op afstand, aan de consument de volgende informatie:
1� algemene informatie die beschikbaar wordt gesteld in een specifieke afdeling van de online interface die rechtstreeks en gemakkelijk toegankelijk is vanaf de pagina waarop de aanbiedingen worden gepresenteerd, over de belangrijkste parameters ter bepaling van de rangschikking van de aanbiedingen die aan de consument worden gepresenteerd als gevolg van de zoekopdracht, en het relatieve belang van die parameters ten opzichte van andere parameters;
2� of de derde die de goederen, diensten of digitale inhoud aanbiedt, al dan niet een onderneming is, op basis van de verklaring van deze derde aan de aanbieder van de onlinemarktplaats;
3� wanneer de derde die de goederen, diensten of digitale inhoud aanbiedt, geen onderneming is, dat de uit het Unierecht voortvloeiende consumentenrechtenbescherming niet van toepassing is op de overeenkomst;
4� indien van toepassing, de manier waarop de met de overeenkomst verband houdende verplichtingen worden verdeeld tussen de derde die de goederen, diensten of digitale inhoud aanbiedt en de aanbieder van de onlinemarktplaats, waarbij dergelijke informatie geen afbreuk doet aan de verantwoordelijkheid die de aanbieder van de onlinemarktplaats of de derde-onderneming krachtens het Unierecht of Belgisch recht heeft met betrekking tot de overeenkomst.
� 2. Onverminderd paragraaf 1, kan de Koning aanvullende informatievereisten opleggen aan de aanbieders van onlinemarktplaatsen. Dergelijke bepalingen zijn evenredig, niet-discriminerend en gerechtvaardigd op grond van consumentenbescherming.]1
----------
(1)<Ingevoegd bij W 2026-07-19/05, art. 6, 147; Inwerkingtreding : 14-08-2026>
Afdeling 2. [1 Overeenkomsten op afstand die geen betrekking hebben op financi�le diensten]1
----------
(1)<Ingevoegd bij W 2026-07-19/05, art. 7, 147; Inwerkingtreding : 14-08-2026>
Art. VI.44/4.[1 Deze afdeling is van toepassing op overeenkomsten die geen betrekking hebben op financi�le diensten.]1
----------
(1)<Ingevoegd bij W 2026-07-19/05, art. 8, 147; Inwerkingtreding : 14-08-2026>
```

### economic-law-code-2013 p-5e31d9180c5f305c5825fb75 (cited by lk-156a515b-746e-4fd9-8be5-4cb2c589720b)

```text
Art. VI.45.[1 � 1. Voordat de consument door een overeenkomst op afstand daartoe gebonden is, verstrekt de onderneming de consument op duidelijke en begrijpelijke wijze de volgende informatie:
1� de voornaamste kenmerken van de goederen en de diensten voor zover aangepast is aan de gebruikte drager en de goederen of diensten;
2� de identiteit van de onderneming, onder meer haar ondernemingsnummer, haar handelsnaam;
3� [3 het geografisch adres waar de onderneming gevestigd is en het telefoonnummer en e-mailadres van de onderneming; daarnaast bevat de informatie, wanneer de onderneming andere vormen van online communicatie verstrekt waarmee de consument de schriftelijke correspondentie met de onderneming, waaronder de datum en het tijdstip van dergelijke correspondentie, op een duurzame gegevensdrager kan bewaren, gedetailleerde informatie over deze andere vormen; al deze door de onderneming aangeboden communicatiemethoden stellen de consument in staat snel contact met de onderneming op te nemen en effici�nt met haar te communiceren; indien van toepassing verstrekt de onderneming ook het geografische adres en de identiteit van de onderneming namens wie zij optreedt;]3
4� wanneer dat verschilt van het overeenkomstig punt 3� verstrekte adres, het geografische adres van de bedrijfsvestiging van de onderneming, en desgevallend dat van de onderneming voor wiens rekening ze optreedt, waaraan de consument eventuele klachten kan richten;
5� de totale prijs van de goederen of diensten, met inbegrip van alle belastingen, of, als door de aard van het goed of de dienst de prijs redelijkerwijs niet vooraf kan worden berekend, de manier waarop de prijs moet worden berekend, en, desgevallend, alle extra vracht-, leverings- of portokosten en eventuele andere kosten of, indien deze kosten redelijkerwijs niet vooraf kunnen worden berekend, het feit dat er eventueel dergelijke extra kosten verschuldigd kunnen zijn. In het geval van een overeenkomst van onbepaalde duur of een overeenkomst die een abonnement inhoudt, omvat de totale prijs de totale kosten per factureringsperiode. Indien voor dergelijke overeenkomsten een vast tarief van toepassing is, omvat de totale prijs ook de totale maandelijkse kosten. Indien de totale kosten niet redelijkerwijze vooraf kunnen worden berekend, wordt de manier waarop de prijs moet worden berekend, meegedeeld;
6� de kosten voor het gebruik van technieken voor communicatie op afstand voor het sluiten van de overeenkomst wanneer deze kosten op een andere grondslag dan het basistarief worden berekend;
7� de [5 regelingen voor de]5 betaling, levering [5 met inbegrip van, in voorkomend geval, milieuvriendelijke leveringsopties,]5, uitvoering, de termijn waarbinnen de onderneming zich verbindt het goed te leveren of de diensten te verlenen en, desgevallend, het beleid van de onderneming inzake klachtenbehandeling;
8� wanneer een herroepingsrecht bestaat, de voorwaarden, de termijn en de modaliteiten voor de uitoefening van dat recht overeenkomstig artikel VI.49, � 1, alsmede het modelformulier voor herroeping opgenomen als bijlage 2 bij dit boek [4 en, in voorkomend geval, informatie over de beschikbaarheid en de plaats van de herroepingsfunctie bedoeld in artikel VI.61/2]4;
9� desgevallend, het feit dat de consument de kosten van het terugzenden van de goederen zal moeten dragen in geval van herroeping en, indien de goederen door hun aard niet per gewone post kunnen worden teruggezonden, de kosten van het terugzenden van de goederen;
10� ingeval de consument het herroepingsrecht uitoefent nadat hij een verzoek overeenkomstig artikel VI.46, � 8, heeft gedaan, dat de consument gebonden is de onderneming zijn redelijke kosten te vergoeden overeenkomstig artikel VI.51, � 3;
11� indien er niet voorzien is in een herroepingsrecht overeenkomstig artikel VI.53, de informatie dat de consument geen herroepingsrecht heeft of, desgevallend, de omstandigheden waarin de consument zijn herroepingsrecht verliest;
12� een herinnering aan het bestaan van de wettelijke waarborg van conformiteit [2 van de goederen, digitale inhoud en digitale diensten, bepaald door de artikelen 1649bis tot 1649nonies en 1701/1 tot 1701/19 van het oud Burgerlijk Wetboek]2 [5 en, voor wat betreft goederen, de belangrijkste elementen ervan, met inbegrip van de duur van twee jaar, die op een in het oog springende manier wordt verstrekt met behulp van de in paragraaf 1/1 bedoelde geharmoniseerde kennisgeving]5;
13� desgevallend, het bestaan en de voorwaarden van bijstand aan de consument na verkoop, diensten na verkoop en commerci�le garanties;
14� desgevallend, het bestaan van relevante gedragscodes en hoe kopie�n daarvan verkrijgbaar zijn;
15� de duur van de overeenkomst, desgevallend, of, wanneer de overeenkomst van onbepaalde duur is of automatisch verlengd wordt, de voorwaarden voor het opzeggen van de overeenkomst;
16� desgevallend, de minimumduur van de verplichtingen van de consument uit hoofde van de overeenkomst;
17� desgevallend, het bestaan en de voorwaarden van waarborgsommen of andere financi�le garanties die de consument op verzoek van de onderneming moet betalen of bieden;
18� [3 desgevallend, de functionaliteit van goederen met digitale elementen, digitale inhoud en digitale diensten, met inbegrip van toepasselijke technische beveiligingsvoorzieningen;]3
19� [3 desgevallend, iedere relevante compatibiliteit en interoperabiliteit van goederen met digitale elementen, digitale inhoud en digitale diensten waarvan de onderneming op de hoogte is of redelijkerwijs kan worden geacht op de hoogte te zijn;]3
```

### economic-law-code-2013 p-9794f1b7686cf48995297390 (cited by lk-156a515b-746e-4fd9-8be5-4cb2c589720b)

```text
20� desgevallend, de mogelijkheid van toegang tot buitengerechtelijke klachten- en geschillenbeslechtingsprocedures waaraan de onderneming is onderworpen, en de wijze waarop daar toegang toe is;
[3 21� desgevallend, dat de prijs is gepersonaliseerd op basis van geautomatiseerde besluitvorming;]3
[5 22� indien de producent een commerci�le levensduurgarantie van meer dan twee jaar die het gehele goed dekt, zonder extra kosten aan de consument aanbiedt en deze informatie ter beschikking stelt van de onderneming, de informatie dat dat goed onder een dergelijke garantie valt, de duur daarvan en een herinnering aan het bestaan van de wettelijke conformiteitsgarantie, die op een in het oog springende manier worden verstrekt met behulp van het in paragraaf 1/1 bedoelde geharmoniseerde etiket;
23� voor goederen met digitale elementen, voor digitale inhoud en voor digitale diensten, wanneer de informatie door de producent of de aanbieder ter beschikking is gesteld van de onderneming, de minimumperiode, uitgedrukt als een tijdsduur of onder verwijzing naar een datum, waarin de producent of de aanbieder software-updates ter beschikking stelt;
24� desgevallend, de repareerbaarheidsscore voor de goederen;
25� indien de bepaling onder 24� niet van toepassing is en mits de producent de informatie ter beschikking stelt van de onderneming, informatie over de beschikbaarheid en de geraamde kostprijs van, en de procedure voor het bestellen van reserveonderdelen die noodzakelijk zijn om de goederen conform te houden, over de beschikbaarheid van reparatie- en onderhoudsinstructies en over reparatiebeperkingen.]5
[5 � 1/1. De vorm en de inhoud van de in paragraaf 1, 12�, bedoelde geharmoniseerde kennisgeving en van het in paragraaf 1, 22�, bedoelde geharmoniseerde etiket zijn identiek aan de vorm en de inhoud bepaald in de Uitvoeringsverordening (EU) 2025/1960 van de Commissie van 25 september 2025 betreffende het ontwerp en de inhoud van de geharmoniseerde kennisgeving over de wettelijke conformiteitsgarantie en van het geharmoniseerde etiket voor de commerci�le levensduurgarantie.]5
� 2. Bij een openbare veiling, kan de in paragraaf 1, onder 2�, 3� en 4�, bedoelde informatie vervangen worden door de overeenkomstige gegevens van de ministeri�le ambtenaar die belast is met de openbare verkoopverrichtingen.
� 3. De in paragraaf 1, 8�, 9� en 10�, bedoelde informatie kan worden verstrekt door middel van de modelinstructies voor herroeping vermeld in bijlage 1 bij dit boek. De onderneming die deze instructies correct ingevuld aan de consument heeft verstrekt, heeft voldaan aan de informatievoorschriften vastgelegd in paragraaf 1, 8�, 9� en 10�.
� 4. De in paragraaf 1 bedoelde informatie vormt een integraal onderdeel van de overeenkomst op afstand en wordt niet gewijzigd, tenzij de partijen bij de overeenkomst uitdrukkelijk anders overeenkomen.
� 5. Indien de onderneming niet voldaan heeft aan de informatievoorschriften betreffende extra lasten en andere kosten zoals bedoeld in paragraaf 1, 5�, of betreffende de kosten van het terugzenden van de goederen zoals bedoeld in paragraaf 1, 9�, draagt de consument deze lasten of kosten niet.
� 6. De bewijslast voor de naleving van de in dit artikel neergelegde informatievoorschriften ligt bij de onderneming.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2022-03-20/05, art. 14, 106; Inwerkingtreding : 01-06-2022>
(3)<W 2022-05-08/01, art. 16, 107; Inwerkingtreding : 28-05-2022>
(4)<W 2026-07-19/05, art. 9, 147; Inwerkingtreding : 14-08-2026>
(5)<W 2026-07-22/06, art. 8, 148; Inwerkingtreding : 27-09-2026>
Art. VI.45/1.
<Opgeheven bij W 2026-07-19/05, art. 10, 147; Inwerkingtreding : 14-08-2026>
```

### economic-law-code-2013 p-6b486450fa2c0652d6ea10fd (context by lk-156a515b-746e-4fd9-8be5-4cb2c589720b)

```text
Art. VI.45/2. [1 � 1. Onverminderd de overige verplichtingen die worden opgelegd door deze afdeling biedt de onderneming aan de consument, voordat de consument door een overeenkomst op afstand gebonden is, minstens twee verschillende leveringswijzen voor de goederen die hij te koop aanbiedt.
Deze bepaling is enkel van toepassing op overeenkomsten waarbij de levering van de bestelde goederen op Belgisch grondgebied plaatsvindt.
� 2. Paragraaf 1 is niet van toepassing indien er objectieve redenen eigen aan de aangekochte goederen of eigen aan de plaats waar de aangekochte goederen geleverd of gebruikt zijn om slechts ��n leveringswijze aan te bieden. In dat geval verstrekt de onderneming objectieve informatie over de reden waarom aan de consument geen tweede leveringswijze wordt aangeboden.
Paragraaf 1 is niet van toepassing indien de enige aangeboden leveringswijze bestaat in het ophalen van het bestelde goed in een vestigingseenheid van de onderneming.
Paragraaf 1 is niet van toepassing op ondernemingen die minder dan drie jaar geleden zijn opgericht.
De Koning kan na beraadslaging in Ministerraad de goederen of de categorie�n van goederen aanwijzen waarvoor paragraaf 1 niet van toepassing is.
� 3. Vier jaar na de datum van inwerkingtreding evalueert de Federale Overheidsdienst Economie, K.M.O., Middenstand en Energie de toepassing van deze bepaling. Het verslag van deze evaluatie wordt overgemaakt aan de minister, de minister bevoegd voor Middenstand, de minister bevoegd voor Consumenten, en de minister bevoegd voor Post.]1
----------
(1)<Ingevoegd bij W 2024-02-09/19, art. 18, 129; Inwerkingtreding : 31-03-2024>
```

### economic-law-code-2013 p-0b5f32578c84bcbf56762c5b (context by lk-156a515b-746e-4fd9-8be5-4cb2c589720b)

```text
Art. VI.44. [1 Voor overeenkomsten waarbij de onderneming de goederen opstuurt naar de consument, gaat het risico van verlies of beschadiging van de goederen over op de consument zodra hij of een door hem aangewezen derde partij, die niet de vervoerder is, de goederen fysiek in bezit heeft gekregen. Het risico gaat echter over op de consument bij levering aan de vervoerder, als deze van de consument de opdracht heeft gekregen de goederen te vervoeren en deze keuze niet door de onderneming was geboden, onverminderd de rechten van de consument ten aanzien van de vervoerder.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
Art. VI.44/1. [1 De artikelen VI.40 tot VI.44 zijn ook van toepassing wanneer de onderneming digitale inhoud die niet wordt geleverd op een materi�le drager of een digitale dienst levert of zich ertoe verbindt deze te leveren aan de consument en de consument persoonsgegevens aan de onderneming verstrekt of zich ertoe verbindt deze te verstrekken, behalve wanneer de door de consument verstrekte persoonsgegevens uitsluitend worden verwerkt door de onderneming voor het leveren van de digitale inhoud die niet op een materi�le drager wordt geleverd of de digitale dienst of om de onderneming in staat te stellen te voldoen aan de op haar van toepassing zijnde wettelijke vereisten, en de onderneming die gegevens voor geen enkel ander doel verwerkt.]1
----------
(1)<Ingevoegd bij W 2022-05-08/01, art. 14, 107; Inwerkingtreding : 28-05-2022>
HOOFDSTUK 2. - [1 Overeenkomsten op afstand]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
Afdeling 1. [1 Algemene bepalingen]1
----------
(1)<W 2026-07-19/05, art. 4, 147; Inwerkingtreding : 14-08-2026>
Art. VI.44/2.[2 VI.44/2]2 [1 � 1. [3 Dit hoofdstuk]3 is niet van toepassing op overeenkomsten opgesteld door een notaris of door een gerechtsdeurwaarder in hun hoedanigheid van openbaar ambtenaar.
[3 � 1/1. Deze afdeling is van toepassing op alle overeenkomsten op afstand.]3
� 2. [3 Dit hoofdstuk]3 is niet van toepassing op overeenkomsten met betrekking tot juridische bijstand geleverd door een advocaat met toepassing van deel II, boek IIIbis, van het Gerechtelijk Wetboek.]1
[2 � 3. [3 Dit hoofdstuk]3 is van toepassing wanneer de onderneming digitale inhoud die niet wordt geleverd op een materi�le drager of een digitale dienst levert of zich ertoe verbindt deze te leveren aan de consument en de consument persoonsgegevens aan de onderneming verstrekt of zich ertoe verbindt deze te verstrekken, behalve wanneer de door de consument verstrekte persoonsgegevens uitsluitend worden verwerkt door de onderneming voor het leveren van de digitale inhoud die niet op een materi�le drager wordt geleverd of de digitale dienst of om de onderneming in staat te stellen te voldoen aan de op haar van toepassing zijnde wettelijke vereisten, en de onderneming die gegevens voor geen enkel ander doel verwerkt.]2
----------
(1)<Ingevoegd bij W 2018-04-15/14, art. 94, 059; Inwerkingtreding : 01-11-2018>
(2)<W 2022-05-08/01, art. 15, 107; Inwerkingtreding : 28-05-2022>
(3)<W 2026-07-19/05, art. 5, 147; Inwerkingtreding : 14-08-2026>
```

### fire-safety-royal-decree-1994 p-69606f0b265720f085b50f59 (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80001)

```text
4. Evacuatiewegen en trappenhuizen
4.1. De vereisten inzake de reactie bij brand die van toepassing zijn op de bouwproducten die gebruikt worden voor de bekleding van verticale wanden, plafonds en vloeren van de evacuatiewegen en trappenhuizen, worden vermeld in tabel III.
TABEL III : EISEN VAN REACTIE BIJ BRAND IN EVACUATIEWEGEN EN TRAPPENHUIZEN
H.G./B.E. M.G./B.M. L.G./B.B.
type/type 1 2 en/et 3 2 3 2 3
Hor. Vert. Hor. Vert. Hor. Vert.
Verticale wanden
Parois verticales A2-s1, d1 B-s1, d2 B-s1, d2 C-s2, d2 B-s2, d2 C-s2, d2 B-s1, d2 D-s3, d2 C-s3, d2
Plafonds en verlaagde plafonds
Plafonds et faux plafonds A2-s1, d0 B-s1, d0 B-s1, d0 C-s2, d0 B-s2, d0 C-s2, d0 B-s1, d0 D-s3, d0 C-s3, d0
Vloeren/Sols A2Fl-s1 BFl-s1 BFl-s1 CFl-s1 BFl-s1 CFl-s1 BFl-s1 DFl-s2 CFl-s2
H.G. hoge gebouwen
M.G. middelhoge gebouwen
L.G. lage gebouwen
Hor. horizontale evacuatiewegen met uitzondering van die op het gelijkvloers
Vert. de traphuizen (met inbegrip van de sassen, de overlopen en de trappen zelf) en het horizontale deel van de evacuatieweg op het gelijkvloers vanaf de trapzalen tot buiten het gebouw B.E. bâtiments élevés B.M. bâtiments moyens B.B. bâtiments bas
Hor. les chemins d'évacuation qui ne sont pas au niveau d'évacuation
Vert. cages d'escalier, (y compris les sas, les paliers et les escaliers) et le chemin d'évacuation au niveau d'évacuation, à partir des cages d'escalier jusqu'à l'extérieurdu bâtiment.
4.2. Tabel IV vermeldt de vereisten inzake reactie bij brand die van toepassing zijn op de producten die gebruikt worden voor de bekleding van verticale wanden, plafonds en vloeren van de evacuatiewegen en trappenhuizen, wanneer het gebouw uitgerust is met een automatische branddetectie van het type totale bewaking die automatisch een aanduiding van de brandmelding en de plaats ervan geeft en waarvan de detectoren aangepast zijn aan de aanwezige risico's.
TABEL IV : EISEN VAN REACTIE BIJ BRAND IN EVACUATIEWEGEN EN TRAPPENHUIZEN, MET BRANDDETECTIE
```

### fire-safety-royal-decree-1994 p-e9ccac870a2f02cfa3aa0b3b (cited by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80001)

```text
H.G./B.E. M.G./B.M.
type/type 1 2 en/et 3 2 3 2
Hor. Vert. Hor. Vert. Hor. Vert.
Verticale wanden
Parois verticales B-s1, d2 B-s1, d2 C-s1, d2 C-s2, d2 C-s2, d2 D-s2, d2 C-s1, d2 D-s3, d2 D-s3, d2
Plafonds en verlaagde plafonds
Plafonds et faux plafonds B-s1, d0 B-s1, d0 C-s1, d0 C-s2, d0 C-s2, d0 D-s2, d0 C-s1, d0 D-s3, d0 D-s3, d0
Vloeren/Sols BFl-s1 BFl-s1 CFl-s1 CFl-s1 CFl-s1 DFl-s1 CFl-s1 DFl-s2 DFl-s2
H.G. hoge gebouwen
M.G. middelhoge gebouwen
L.G. lage gebouwen
Hor. horizontal vluchtwegen met uitzondering van die op het gelijkvloers
Vert. verticale vluchtwegen (d.w.z. : de trapzalen met inbegrip van de sassen, de overlopen en de trappen zelf) en het horizontale deel van de evacuatieweg op het gelijkvloers vanaf de trapzalen tot buiten het gebouw B.E. bâtiments élevés B.M. bâtiments moyens B.B. bâtiments bas
Hor. Les chemins d`évacuation qui ne sont pas situés au niveau d`évacuation
Vert. les cages d`escalier, (c à d : les sas, les paliers et les escaliers) et le chemin d`évacuation au niveau d`évacuation, à partir des cages d`escalier jusqu`à l`extérieur du bâtiment.
4.3 In de evacuatiewegen vertonen de blootgestelde oppervlakken boven de verlaagde plafonds klasse B-s1, d0. Deze vereiste is echter niet van toepassing wanneer deze ruimtes tussen het plafond en het verlaagd plafond onderbroken zijn door verticale scheidingen E30 zodanig dat ze volumes vormen waarvan de horizontale projectie kan ingeschreven worden in een vierkant van maximum 10 m zijde.
5. Vereisten met betrekking tot kleine oppervlakken
Een maximum van 10 % van de zichtbare oppervlakte van elke verticale wand, elk plafond of elke vloer is niet onderworpen aan de vereisten van tabellen I, II, III en IV voor deze verticale wand, plafond en vloer.
6. [2 GEVELS
6.1 Gevels van het gebouw
```

### fire-safety-royal-decree-1994 p-0d947975155735b1b0def7a2 (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80001)

```text
6.1.1 De vereisten inzake brandreactie die van toepassing zijn op de producten die worden gebruikt voor de bekleding van gevels worden vermeld in tabel V.
TABEL V: GEVELS
type H.G. M.G. L.G.
1 2 en 3
Type van onderdelen van de gevel (5) Condities
Buitenbekleding (6) in uiteindelijke toepassings-voorwaarden (1) A2-s3, d0 B-s3, d1 C-s3, d1 D-s3, d1
Wezenlijke onderdelen (3) Alle, met uitzondering van de buitenbekleding en de stijlen van de draag-structuur van de gevel Afzonderlijk beoordeeld (2)
Niet-volledig beschermd ten opzichte van de brand (4) A2-s3, d0 A2-s3, d0
OF
E indien type-oplossingen(7) E
Stijlen van de draagstructuur van de gevel Afzonderlijk beoordeeld (2)
Niet-volledig beschermd ten opzichte van de brand (4) A1 A1
OF
Hout /
Alle, met uitzondering van de buitenbekleding Afzonderlijk beoordeeld (2)
Volledig beschermd ten opzichte van de brand (4) E indien type-oplossing(8) E /
Niet-wezenlijke onderdelen (3) - / / /
H.G. hoge gebouwen
M.G. middelhoge gebouwen
L.G. lage gebouwen /geen eisen
```

### fire-safety-royal-decree-1994 p-a1371e72711b3bb31589b2f5 (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80001)

```text
<KB 1996-12-18/31, art. 6; Inwerkingtreding : 31-12-1996, zie B.St. 31-12-1996, Ed. 2, p. 32400>
<KB 1997-12-19/40, art. 1, 004; Inwerkingtreding : 31-12-1997, zie B.St. 30-12-1997, bijvoegsel, folio 65 - 101>
<KB 2003-04-04/58, art. 13, 14, 15 en 16, Inwerkingtreding : 04-04-2003; B.S. 05-05-2003, p. 24032-24035>
<KB 2003-04-04/58, art. 17, Inwerkingtreding : 04-04-2003; B.S. 05-05-2003, p. 24035>
<KB 2012-07-12/38, art. 21, 008; Inwerkingtreding : 01-12-2012; B.S. 21-09-2012, p. 58483>
<KB 2016-12-07/20, art. 64-65, 009; Inwerkingtreding : 01-04-2017>
Art. N4/1.[1 Bijlage 4/1. Hoge gebouwen.]1
(Beeld niet opgenomen om technische redenen, zie B.St. van 23-06-2022, p. 52275)
----------
(1)<KB 2022-05-20/16, art. 23, 010; Inwerkingtreding : 01-07-2022>
Art. N5.Bijlage 5. Reactie bij brand van de materialen. (Bijlage niet opgenomen wegens technische redenen, zie B.St. 26-04-1995, Bijvoegsel, folio 121 - 127).
Gewijzigd bij :
<KB 1997-12-19/40, art. 1, 004; Inwerkingtreding : 31-12-1997, zie B.St. 30-12-1997, bijvoegsel, folio 103 - 110>
<KB 2003-04-04/58, art. 18 en 19, Inwerkingtreding : 04-04-2003; B.S. 05-05-2003, p. 24036>
<KB 2016-12-07/20, art. 90, 009; Inwerkingtreding : 01-04-2017>
Art. N5/1. Bijlage 5/1. Reactie bij brand.
<Ingevoegd bij KB 2012-07-12/38, art. 23, 008; Inwerkingtreding : 01-12-2012>
GEDRAG BIJ EEN BRAND VANAF DE BUITENZIJDE
0. [1 0 PLATEN [De platen zijn opgenomen bij de betreffende tekst]
Plaat 5.1 - Typeoplossingen voor de middelhoge gebouwen - Typeoplossing voor gevel met doorlopende luchtspouw
```

### fire-safety-royal-decree-1994 p-6db266901b33ad7e4380dbc3 (cited by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80001)

```text
Plaat 5.2 - Typeoplossingen voor de middelhoge gebouwen - Typeoplossing 2 voor gevel zonder doorlopende luchtspouw
Plaat 5.3 - Typeoplossing voor de hoge gebouwen
Plaat 5.4 - Gebouwen met meerdere delen van verschillende hoogten]1
1. Voorwerp
De vereisten inzake de reactie bij brand en het gedrag bij een brand vanaf de buitenzijde die vermeld zijn in deze bijlage, zijn van toepassing op de gebouwen bedoeld in de bijlagen 2/1, 3/1 en 4/1 van dit besluit.
2. Indeling van de gebouwen in functie van het risico verbonden aan de bezetting
De gebouwen worden onderverdeeld in klassen, in functie van het afnemend risico verbonden met het type bezetting :
type 1 : niet zelfredzame bezetters;
type 2 : zelfredzame en slapende bezetters;
type 3 : zelfredzame en wakende bezetters.
Wanneer een gebouw bestaat uit verschillende compartimenten, kan de bezetting of het overeenstemmende type voor elk compartiment afzonderlijk bepaald worden; de desbetreffende voorschriften worden slechts toegepast op het betrokken compartiment.
Op de gemeenschappelijke trappenhuizen en evacuatiewegen worden de voorschriften horende bij het zwaarste risico verbonden met de bezetting toegepast.
De bouwheer of de uitbater bepaalt de typebezetting van het gebouw en/of compartiment en deelt dit mee aan de vergunningverlenende of de controlerende overheid respectievelijk op het moment van de vergunningsaanvraag of op het moment van de controle.
Bij gebrek aan deze informatie wordt het gebouw ingedeeld in de klasse " type 1 ".
3. Lokalen
De vereisten inzake de reactie bij brand die van toepassing zijn op de bouwproducten die gebruikt worden voor de bekleding van verticale wanden, plafonds en vloeren van lokalen met een verhoogd brandrisico omwille van hun gebruik, worden vermeld in tabel I.
TABEL I : RUIMTEN MET VERHOOGD BRANDRISICO INGEVOLGE GEBRUIK
H.G./B.E. M.G./B.M. L.G./B.B.
Technische ruimten, [1 parkings]1, machinekamers, technische schachten [1 , schachten van de liften of goederenliften]1 Locaux techniques, parkings, salles des machines, gaines techniques Verticale wanden
Parois verticales A2-s3, d2 A2-s3, d2 A2-s3, d2
```

### fire-safety-royal-decree-1994 p-89afcca1f93051bc633dba18 (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80001)

```text
Plafonds en verlaagde plafonds
Plafonds et faux-plafonds A2-s3, d0** A2-s3, d0** A2-s3, d0**
Vloeren
Sols A2Fl-s2 [1 BFL-s2* * **]1 A2Fl-s2[1 BFL-s2* * **]1 A2Fl-s2[1 BFL-s2* * **]1
Thermische isolatie van de leidingen*
Isolation thermique des conduits* CL-s3, d2
C-s3, d2* * * CL-s3, d2
C-s3, d2* * * CL-s3, d2
C-s3, d2* * *
Liftkooien
Cabines d'ascenseur Verticale wanden Parois verticales C-s2, d2 C-s2, d2 E-d2
Plafonds/Plafonds C-s2, d2 C-s2, d2 E-d2
Vloeren/Sols CFl-s2 CFl-s2 EFl
Keukens/Cuisines Verticale wanden Parois verticales
Plafonds/Plafonds
Vloeren/Sols A2-s3, d2
A2-s3, d0
BFl-s2 A2-s3, d2
A2-s3, d0
BFl-s2 A2-s3, d2
```

### economic-law-code-2013 p-ff61b3eb2a97056e4bad30b5 (context by lk-451e4c8f-408d-4e62-bb30-b21ad337aef9, lk-63dd3214-d156-4105-bd4b-2c831e95ecfb, lk-77388d61-b5d9-4795-a027-cb7a1c99e457, lk-813c0e2a-3258-4e1b-b6e1-6910b74b1d90)

```text
Art. VI.82. [1 Voor de beoordeling van het onrechtmatige karakter van een beding van een overeenkomst worden alle omstandigheden rond de sluiting van de overeenkomst, alsmede alle andere bedingen van de overeenkomst of van een andere overeenkomst waarvan deze afhankelijk is, op het ogenblik waarop de overeenkomst is gesloten in aanmerking genomen, rekening houdend met de aard van de producten waarop de overeenkomst betrekking heeft.
Voor de beoordeling van het onrechtmatige karakter wordt tevens rekening gehouden met het in artikel VI.37, � 1, bepaalde vereiste van duidelijkheid en begrijpelijkheid van het beding.
De beoordeling van het onrechtmatige karakter van bedingen heeft geen betrekking op de bepaling van het eigenlijke voorwerp van de overeenkomst, noch op de gelijkwaardigheid van, enerzijds, de prijs of vergoeding, en, anderzijds, de als tegenprestatie te leveren goederen of te verrichten diensten, voor zover die bedingen duidelijk en begrijpelijk zijn geformuleerd.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-3483f830e4948e179052468c (cited by lk-451e4c8f-408d-4e62-bb30-b21ad337aef9, lk-63dd3214-d156-4105-bd4b-2c831e95ecfb, lk-77388d61-b5d9-4795-a027-cb7a1c99e457, lk-813c0e2a-3258-4e1b-b6e1-6910b74b1d90)

```text
Art. VI.83.[1 In de overeenkomsten gesloten tussen een onderneming en een consument zijn in elk geval onrechtmatig, de bedingen en voorwaarden of de combinaties van bedingen en voorwaarden die ertoe strekken :
1� te voorzien in een onherroepelijke verbintenis van de consument terwijl de uitvoering van de prestaties van de onderneming onderworpen is aan een voorwaarde waarvan de verwezenlijking uitsluitend afhankelijk is van haar wil;
2� in overeenkomsten van onbepaalde duur te bepalen dat de prijs van de producten wordt vastgelegd op het ogenblik van levering, dan wel de onderneming toe te laten eenzijdig de prijs te verhogen of de voorwaarden ten nadele van de consument te wijzigen op basis van elementen die enkel afhangen van haar wil, zonder dat de consument in al deze gevallen het recht heeft om vooraleer de nieuwe prijs of de nieuwe voorwaarden van kracht worden, de overeenkomst zonder kosten of schadevergoeding te be�indigen en hem daartoe een redelijke termijn wordt gelaten.
Zijn echter geoorloofd en geldig :
a) de bedingen van prijsindexering, voor zover deze niet onwettig zijn en de wijze waarop de prijzen worden aangepast expliciet beschreven is in de overeenkomst;
b) de bedingen waarbij de onderneming van financi�le diensten zich het recht voorbehoudt de door of aan de consument te betalen rentevoet te wijzigen, zonder enige opzegtermijn in geval van geldige reden, mits de onderneming verplicht wordt dit ter kennis te brengen van de consument en deze vrij is de overeenkomst onmiddellijk op te zeggen;
3� in overeenkomsten van bepaalde duur te bepalen dat de prijs van de producten wordt vastgelegd op het ogenblik van levering, dan wel de onderneming toe te laten eenzijdig de prijs te verhogen of de voorwaarden ten nadele van de consument te wijzigen op basis van elementen die enkel afhangen van haar wil, zelfs indien op dat ogenblik de consument de mogelijkheid wordt geboden om de overeenkomst te be�indigen.
De in het 2�, tweede lid, bepaalde uitzonderingen zijn ook van toepassing met betrekking tot het in het eerste lid bedoelde geval;
4� de onderneming het recht te verlenen om de kenmerken van het te leveren product te wijzigen, indien die kenmerken wezenlijk zijn voor de consument, of voor het gebruik waartoe hij het product bestemt, althans voor zover dit gebruik aan de onderneming was medegedeeld en door haar aanvaard of voor zover, bij gebrek aan een dergelijke specificatie, dit gebruik redelijkerwijze was te voorzien;
5� de leveringstermijn van een product eenzijdig te bepalen of te wijzigen;
6� de onderneming het recht te geven eenzijdig te bepalen of het geleverde product aan de bepalingen van de overeenkomst beantwoorden of haar het exclusieve recht te geven om een of ander beding van de overeenkomst te interpreteren;
7� de consument te verbieden de ontbinding van de overeenkomst te vragen ingeval de onderneming haar verbintenis niet nakomt;
8� het recht van de consument te beperken om de overeenkomst op te zeggen, wanneer de onderneming, in het raam van een contractuele garantieverplichting, haar verbintenis om het goed te herstellen of te vervangen niet of niet binnen een redelijke termijn nakomt;
9� de consument ertoe te verplichten zijn verbintenissen na te komen, terwijl de onderneming de hare niet is nagekomen, of in gebreke zou zijn deze na te komen;
10� onverminderd [6 de artikelen 5.90 tot 5.96]6 van het Burgerlijk Wetboek, de onderneming toe te staan de overeenkomst voor bepaalde duur eenzijdig te bee�ndigen zonder schadeloosstelling voor de consument, behoudens overmacht;
11� onverminderd [6 de artikelen 5.90 tot 5.96]6 van het Burgerlijk Wetboek, de onderneming toe te staan een overeenkomst van onbepaalde duur op te zeggen zonder redelijke opzegtermijn, behoudens overmacht;
12� de consument niet toe te staan bij overmacht de overeenkomst te ontbinden, tenzij tegen betaling van een schadevergoeding;
13� de onderneming te ontslaan van haar aansprakelijkheid voor haar opzet, haar grove schuld of voor die van haar aangestelden of lasthebbers, of, behoudens overmacht, voor het niet-uitvoeren van een verbintenis die een van de voornaamste prestaties van de overeenkomst vormt;
14� de wettelijke waarborg voor verborgen gebreken, bepaald bij de artikelen 1641 tot 1649 van het Burgerlijk Wetboek, of de wettelijke verplichting tot levering [5 van een goed, digitale inhoud of digitale dienst dat met de overeenkomst in overeenstemming is, bepaald door de artikelen 1649bis tot 1649nonies en 1701/1 tot 1701/19 van het oud Burgerlijk Wetboek]5, op te heffen of te verminderen;
15� een onredelijk korte termijn te bepalen om gebreken in het geleverde product aan de onderneming te melden;
```

### economic-law-code-2013 p-04689b33130c7635a24141f6 (cited by lk-451e4c8f-408d-4e62-bb30-b21ad337aef9, lk-63dd3214-d156-4105-bd4b-2c831e95ecfb, lk-77388d61-b5d9-4795-a027-cb7a1c99e457, lk-813c0e2a-3258-4e1b-b6e1-6910b74b1d90)

```text
16� de consument te verbieden zijn schuld tegenover de onderneming te compenseren met een schuldvordering die hij op haar zou hebben;
17� het bedrag vast te leggen van de vergoeding verschuldigd door de consument die zijn verplichtingen niet nakomt, zonder in een gelijkwaardige vergoeding te voorzien ten laste van de onderneming die in gebreke blijft;
18� de consument voor een onbepaalde termijn te binden, zonder duidelijke vermelding van een redelijke opzeggingstermijn;
19� de overeenkomst van bepaalde duur voor de opeenvolgende levering van goederen voor een onredelijke termijn te verlengen indien de consument niet tijdig opzegt;
20� een overeenkomst van bepaalde duur automatisch te verlengen bij het ontbreken van een tegengestelde kennisgeving van de consument, terwijl een al te ver van het einde van de overeenkomst verwijderde datum is vastgesteld als uiterste datum voor de kennisgeving van de wil van de consument om de overeenkomst niet te verlengen;
21� de bewijsmiddelen waarop de consument een beroep kan doen op ongeoorloofde wijze te beperken of hem een bewijslast op te leggen die normaliter op een andere partij bij de overeenkomst rust;
22� in geval van betwisting, de consument te doen afzien van elk middel van verhaal tegen de onderneming;
23� [4 een andere rechter aan te wijzen dan deze die is aangewezen door artikel 624, 1�, 2� en 4�, van het Gerechtelijk Wetboek, onverminderd de toepassing van Verordening (EU) nr. 1215/2012 van het Europees Parlement en de Raad van 12 december 2012 betreffende de rechterlijke bevoegdheid, de erkenning en de tenuitvoerlegging van beslissingen in burgerlijke en handelszaken;]4
24� in geval van niet-uitvoering of vertraging in de uitvoering van de verbintenissen van de consument, schadevergoedingsbedragen vast te stellen die duidelijk niet evenredig zijn aan het nadeel dat door de onderneming kan worden geleden;
25� de wettelijke aansprakelijkheid van de onderneming uit te sluiten of te beperken bij overlijden of lichamelijk letsel van de consument ten gevolge van een doen of nalaten van deze onderneming;
26� op onweerlegbare wijze de instemming van de consument vast te stellen met bedingen waarvan deze niet daadwerkelijk kennis heeft kunnen nemen v��r het sluiten van de overeenkomst;
27� de onderneming toe te staan door de consument betaalde bedragen te behouden wanneer deze afziet van het sluiten of het uitvoeren van de overeenkomst, zonder erin te voorzien dat de consument een gelijkwaardig bedrag aan schadevergoeding mag ontvangen van de onderneming wanneer deze laatste zich terugtrekt;
28� de onderneming toe te staan de door de consument betaalde voorschotten te behouden ingeval de onderneming zelf de overeenkomst opzegt;
29� de verplichting van de onderneming te beperken om de verbintenissen na te komen die door haar gevolmachtigden zijn aangegaan, of haar verbintenissen te laten afhangen van het naleven van een bijzondere formaliteit;
30� op ongepaste wijze de wettelijke rechten van de consument ten aanzien van de onderneming of een andere partij uit te sluiten of te beperken in geval van volledige of gedeeltelijke wanprestatie of van gebrekkige uitvoering door de onderneming van een van haar contractuele verplichtingen;
31� te voorzien in de mogelijkheid van overdracht van de overeenkomst door de onderneming, wanneer hierdoor de garanties voor de consument zonder diens instemming geringer kunnen worden;
32� de voor een product aangekondigde prijs te verhogen omwille van de weigering van de consument om via bankdomicili�ring te betalen;
33� de voor een product aangekondigde prijs te verhogen omwille van de weigering van de consument om zijn facturen via elektronische post te ontvangen.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-fbb5ee7747b6fd7a07614768 (context by lk-451e4c8f-408d-4e62-bb30-b21ad337aef9, lk-63dd3214-d156-4105-bd4b-2c831e95ecfb, lk-77388d61-b5d9-4795-a027-cb7a1c99e457, lk-813c0e2a-3258-4e1b-b6e1-6910b74b1d90)

```text
(2)<W 2015-10-26/06, art. 11, 028; Inwerkingtreding : 09-11-2015>
(3)<W 2016-12-25/14, art. 161, 043; Inwerkingtreding : 09-01-2017>
(4)<W 2017-07-06/24, art. 320, 050; Inwerkingtreding : 03-08-2017>
(5)<W 2022-03-20/05, art. 15, 106; Inwerkingtreding : 01-06-2022>
(6)<W 2022-04-28/25, art. 16, 118; Inwerkingtreding : 01-01-2023>
```

### economic-law-code-2013 p-048ca0d4969ab32f1fcc952e (context by lk-495c081d-b365-446a-a6dc-56202c62b98a)

```text
(4)<W 2024-05-03/21, art. 5, 135; Inwerkingtreding : 10-06-2024>
(5)<W 2026-07-22/06, art. 9, 148; Inwerkingtreding : 27-09-2026>
```

### economic-law-code-2013 p-c0466a7265e2ca8d1f77e705 (cited by lk-495c081d-b365-446a-a6dc-56202c62b98a)

```text
Art. VI.47. [1 � 1. Onverminderd artikel VI.53 beschikt de consument over een termijn van 14 dagen om de overeenkomst op afstand zonder opgave van redenen te herroepen, en zonder andere kosten te moeten dragen dan die welke in artikel VI.50, � 2, en artikel VI.51 zijn vermeld.
� 2. Onverminderd artikel VI.48, verstrijkt de in paragraaf 1 bedoelde herroepingstermijn 14 dagen na:
1� voor dienstenovereenkomsten, de dag waarop de overeenkomst wordt gesloten;
2� voor verkoopovereenkomsten, de dag waarop de consument of een door de consument aangewezen derde partij, die niet de vervoerder is, de goederen fysiek in bezit neemt of:
a) indien de consument in dezelfde bestelling meerdere goederen heeft besteld die afzonderlijk worden geleverd, de dag waarop de consument of een door de consument aangewezen derde partij, die niet de vervoerder is, het laatste goed fysiek in bezit neemt;
b) indien de levering van een goed bestaat uit verschillende zendingen of onderdelen, de dag waarop de consument of een door de consument aangewezen derde partij, die niet de vervoerder is, de laatste zending of het laatste onderdeel fysiek in bezit neemt;
c) voor overeenkomsten betreffende regelmatige levering van goederen gedurende een bepaalde periode, de dag waarop de consument of een door de consument aangewezen derde partij, die niet de vervoerder is, het eerste goed fysiek in bezit neemt.
3� wat betreft overeenkomsten voor de levering van water, gas of elektriciteit, die niet gereed voor verkoop zijn gemaakt in een beperkt volume of in een bepaalde hoeveelheid, van stadsverwarming, de dag van de sluiting van de overeenkomst.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-cb8a661d11754190c25e82f2 (cited by lk-495c081d-b365-446a-a6dc-56202c62b98a)

```text
Art. VI.48. [1 Indien de onderneming de consument niet de ingevolge artikel VI.45, � 1, 8�, verplichte informatie over het herroepingsrecht heeft verstrekt, loopt de herroepingstermijn af twaalf maanden na het einde van de oorspronkelijke, overeenkomstig artikel VI.47, � 2, vastgestelde herroepingstermijn.
Indien de onderneming de in het eerste lid van dit artikel bedoelde informatie aan de consument heeft verstrekt binnen twaalf maanden na de in artikel VI.47, � 2, bedoelde dag, verstrijkt de herroepingstermijn 14 dagen na de dag waarop de consument die informatie heeft ontvangen.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-f586e6a94b2489e48c57bbc6 (context by lk-495c081d-b365-446a-a6dc-56202c62b98a, lk-8edcff18-e2e7-45dd-a8d8-8cb96daccce6)

```text
Art. VI.49. [1 � 1. Voor het verstrijken van de herroepingstermijn stelt de consument de onderneming op de hoogte van zijn beslissing de overeenkomst te herroepen. Daartoe kan de consument:
1� gebruikmaken van het modelformulier voor herroeping, opgenomen in bijlage 2 bij dit boek, of
2� een andere ondubbelzinnige verklaring afgeven waarin hij verklaart de overeenkomst te herroepen.
� 2. De consument heeft zijn herroepingsrecht binnen de in artikel VI.47, � 2 en artikel VI.48, bedoelde herroepingstermijn uitgeoefend indien de consument de mededeling betreffende de uitoefening van het herroepingsrecht verzendt voordat deze termijn is verstreken.
� 3. De onderneming kan, naast de in paragraaf 1 bedoelde mogelijkheden, de consument de mogelijkheid bieden het modelformulier voor herroeping opgenomen in bijlage 2 bij dit boek, of een andere ondubbelzinnige verklaring op de website van de onderneming elektronisch in te vullen en toe te zenden. In deze gevallen deelt de onderneming de consument onverwijld op een duurzame gegevensdrager de bevestiging van de ontvangst van de herroeping mee.
� 4. De bewijslast ten aanzien van de uitoefening van het herroepingsrecht overeenkomstig dit artikel ligt bij de consument.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-b1876c51db2b1a6343d549a3 (context by lk-5180faa2-211f-47ae-bd05-2aec53ef85fe)

```text
Art. VI.40. [1 Het is een onderneming verboden telefoonoproepen aan te rekenen waarbij de consument, naast de prijs voor de oproep, ook betaalt voor de inhoud, wanneer het oproepen betreft over de uitvoering van een reeds gesloten overeenkomst.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-f8fde98792cb28d44d224b67 (cited by lk-5180faa2-211f-47ae-bd05-2aec53ef85fe)

```text
Art. VI.41. [1 Voordat de consument gebonden is door een overeenkomst of een aanbod, vraagt de onderneming de uitdrukkelijke toestemming van de consument voor elke extra betaling boven de vergoeding die is overeengekomen voor de contractuele hoofdverbintenis van de onderneming. Wanneer de onderneming niet de uitdrukkelijke toestemming van de consument heeft verkregen, maar deze toestemming heeft afgeleid door het gebruik van standaardopties die de consument moet afwijzen om extra betaling te vermijden, heeft de consument recht op terugbetaling van deze betaalde bedragen.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-3299c313776b34f9ddcdf3b9 (context by lk-5180faa2-211f-47ae-bd05-2aec53ef85fe)

```text
Art. VI.42.[1 [2 Onverminderd de artikelen VII.3, � 1, 11�, en VII.30, � 3, is het]2 de onderneming verboden om consumenten voor het gebruik van een bepaald betaalmiddel vergoedingen aan te rekenen die de kosten voor de onderneming als gevolg van het gebruik van dit middel overschrijden.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2019-05-02/28, art. 6, 077; Inwerkingtreding : 01-06-2019>
Art.VI.43 . � 1. Tenzij de partijen een ander tijdstip voor de levering zijn overeengekomen, levert de onderneming de goederen door het fysieke bezit van of de controle over de goederen onverwijld, doch in ieder geval niet later dan 30 dagen na de sluiting van de overeenkomst over te dragen aan de consument.
� 2. Indien de onderneming niet voldaan heeft aan zijn verplichting om de goederen op het met de consument overeengekomen tijdstip of binnen de in paragraaf 1 bedoelde termijnen te leveren, verzoekt de consument hem de levering te verrichten binnen een aanvullende termijn die gezien de omstandigheden passend is. Indien de onderneming de goederen niet binnen de aanvullende termijn levert, heeft de consument het recht de overeenkomst te be�indigen.
Het eerste lid van deze paragraaf is niet van toepassing op verkoopovereenkomsten waarbij de onderneming heeft geweigerd de goederen te leveren, of waarbij de levering binnen de overeengekomen levertermijn essentieel is, alle omstandigheden rond de sluiting van de overeenkomst in aanmerking genomen, dan wel waarbij de consument de onderneming v��r de sluiting van de overeenkomst ervan in kennis stelt dat levering uiterlijk op of op een bepaalde datum essentieel is. In deze gevallen, als de onderneming de goederen niet op het met de consument overeengekomen tijdstip of binnen de in paragraaf 1 bepaalde termijn levert, heeft de consument het recht de overeenkomst onverwijld te be�indigen.
� 3. Bij be�indiging van de overeenkomst vergoedt de onderneming onverwijld alle uit hoofde van de overeenkomst betaalde bedragen.
� 4. Dit artikel is van toepassing onverminderd de gemeenrechtelijke sancties.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-1ea7fd15eeb8bcc636c91285 (cited by lk-63dd3214-d156-4105-bd4b-2c831e95ecfb)

```text
Art. VI.84. [1 � 1. Elk onrechtmatig beding is verboden en nietig.
De overeenkomst blijft bindend voor de partijen indien ze zonder de onrechtmatige bedingen kan voortbestaan.
De consument kan geen afstand doen van de rechten die hem bij deze afdeling worden toegekend.
� 2. Een beding dat de wet van een Staat die geen lid is van de Europese Unie op de overeenkomst toepasselijk verklaart, wordt wat de in deze afdeling geregelde aangelegenheden betreft voor niet geschreven gehouden wanneer, bij gebreke van dat beding, de wet van een lidstaat van de Europese Unie toepasselijk zou zijn en die wet de consument in de genoemde aangelegenheden een hogere bescherming zou bieden.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-df4ae6a57b52e31452bc441f (context by lk-63dd3214-d156-4105-bd4b-2c831e95ecfb)

```text
Art. VI.85. [1 Teneinde het evenwicht van de rechten en de plichten tussen partijen te verzekeren bij de verkoop van producten aan de consument of teneinde de eerlijkheid bij commerci�le transacties te verzekeren, kan de Koning, bij een in ministerraad overlegd besluit, voor de sectoren van de professionele activiteit of voor de categorie�n van producten die Hij aanwijst, het gebruik van bepaalde bedingen voorschrijven of verbieden in de overeenkomsten aangegaan tussen een onderneming en een consument. Hij kan ook het gebruik van typecontracten opleggen.
Alvorens een besluit ter uitvoering van het eerste lid voor te stellen, raadpleegt de minister de Commissie voor Onrechtmatige Bedingen en de Hoge Raad voor de Zelfstandigen en de KMO en bepaalt de redelijke termijn waarbinnen het advies moet worden gegeven. Eenmaal deze termijn is verstreken, is het advies niet meer vereist.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-b5fe2a3d0f3f6b816aad008d (context by lk-66e737ce-dd61-432f-b032-524683e3a5c8)

```text
Art. VII.32. [1 � 1. Een betalingstransactie wordt pas als toegestaan aangemerkt indien de betaler heeft ingestemd met de uitvoering van de betalingsopdracht.
Een betalingstransactie kan voorafgaand aan de uitvoering of, indien overeengekomen door de betaler en zijn betalingsdienstaanbieder, na de uitvoering door de betaler worden toegestaan.
� 2. De instemming om een betalingstransactie of een reeks betalingstransacties te doen uitvoeren wordt verleend in de tussen de betaler en de betalingsdienstaanbieder overeengekomen vorm en volgens de overeengekomen procedure.
De instemming met de uitvoering van een betalingstransactie kan ook worden verleend via de begunstigde of de betalingsinitiatiedienstaanbieder.
Zonder instemming wordt een betalingstransactie als niet-toegestaan aangemerkt.
� 3. De instemming kan te allen tijde door de betaler worden ingetrokken, doch uiterlijk op het tijdstip van het onherroepelijk worden, bedoeld in artikel VII.50.
Hetzelfde geldt voor een instemming met de uitvoering van een reeks betalingstransacties, die kan worden ingetrokken met als gevolg dat iedere toekomstige betalingstransactie als niet-toegestaan wordt aangemerkt.
� 4. De procedure voor het verlenen van de instemming wordt overeengekomen tussen de betaler en de betrokken betalingsdienstaanbieder(s).]1
----------
(1)<W 2018-07-19/09, art. 10, 063; Inwerkingtreding : 09-08-2018>
```

### economic-law-code-2013 p-564b34bea26c0d4c84c1fc16 (cited by lk-66e737ce-dd61-432f-b032-524683e3a5c8)

```text
Art. VII.33. [1 � 1. De totstandkoming van de domicili�ring vereist het verlenen van een lastgeving door de betaler aan, naargelang, ��n of meerdere van de hierna volgende personen:
1� de begunstigde;
2� de betalingsdienstaanbieder van de begunstigde;
3� de betalingsdienstaanbieder van de betaler.
Een exemplaar op duurzame drager dient overhandigd te worden aan de betaler.
� 2. Ongeacht of de lastgeving bedoeld in paragraaf 1, eerste lid, al dan niet is opgenomen in hetzelfde instrumentum van de hoofdverbintenis waarvan zij uitvoering waarborgt, beantwoordt de lastgeving minstens aan de volgende voorwaarden:
1� een uitdrukkelijke instemming en ondertekening van de betaler;
2� de te geven volmacht moet uitdrukkelijk verwijzen naar de onderliggende overeenkomst die op haar beurt de draagwijdte van de gedomicilieerde schuldvorderingen bepaalt met betrekking tot de aard, de vervaltermijn en zo mogelijk het juiste bedrag.
De domicili�ring kan slechts rechtsgeldig tot stand komen indien de betaler voorafgaand in kennis werd gesteld van de onderliggende overeenkomst.
� 3. Onverminderd de toepassing van artikel VII.46, � 3, indien het juiste bedrag of de datum van debitering niet bepaald is bij het sluiten van de domicili�ring, geeft de begunstigde hiervan kennis aan de betaler op de overeengekomen datum binnen een redelijke termijn voorafgaand aan het initi�ren van iedere betalingstransactie.
� 4. Een domicili�ring en de hiermee verbonden lastgeving kunnen door elke partij te allen tijde rechtsgeldig worden opgezegd, door kennisgeving aan de medecontractant.
De opzegging van de domicili�ring door de betaler is rechtsgeldig en tegenstelbaar aan al zijn lasthebbers, wanneer de betaler hiervan kennis geeft, hetzij aan zijn schuldeiser, hetzij aan zijn betalingsdienstaanbieder indien deze laatste mogelijkheid uitdrukkelijk werd overeengekomen.]1
----------
(1)<W 2018-07-19/09, art. 10, 063; Inwerkingtreding : 09-08-2018>
```

### economic-law-code-2013 p-db9204165d91d0c43a6b4d22 (context by lk-66e737ce-dd61-432f-b032-524683e3a5c8)

```text
Art. VII.34. [1 � 1. De betaler kan de rekeninghoudende betalingsdienstaanbieder verzoeken om hem de identificatie van de betalingsdienstaanbieder mee te delen die de bevestiging van de beschikbaarheid van de fondsen in overeenstemming met artikel 58, � 1, van de wet van 11 maart 2018, heeft gevraagd en het antwoord dat deze ontving.
� 2. Dit artikel is niet van toepassing op betalingstransacties die zijn ge�nitieerd met op kaarten gebaseerde betaalinstrumenten waarop elektronisch geld is opgeslagen.]1
----------
(1)<W 2018-07-19/09, art. 10, 063; Inwerkingtreding : 09-08-2018>
Onderafdeling 2. - [1 Regels voor de toegang tot betaalrekeningen en voor de toegang tot en het gebruik van informatie over betaalrekeningen]1
----------
(1)<W 2018-07-19/09, art. 10, 063; Inwerkingtreding : 09-08-2018>
```

### economic-law-code-2013 p-1d87a70dd73d1fadfedb1993 (context by lk-66e737ce-dd61-432f-b032-524683e3a5c8)

```text
Art. VII.28. [1 � 1. Na de uitvoering van een afzonderlijke betalingstransactie verstrekt de betalingsdienstaanbieder van de begunstigde op de wijze als bepaald in artikel VII.21, � 1, de begunstigde onverwijld de volgende informatie:
1� een referentie aan de hand waarvan de begunstigde kan uitmaken om welke betalingstransactie en betaler het gaat en alle bij de betalingstransactie overgemaakte informatie;
2� het bedrag van de betalingstransactie, in de valuta waarin de betaalrekening van de begunstigde wordt gecrediteerd;
3� het bedrag van alle voor de betalingstransactie verschuldigde kosten, en, voor zover van toepassing, de uitsplitsing van de bedragen van die kosten, ofwel de aan de begunstigde aan te rekenen interesten;
4� voor zover van toepassing, de door de betalingsdienstaanbieder van de begunstigde bij de betalingstransactie gehanteerde wisselkoers en het bedrag van de betalingstransactie voor die valutawissel;
5� de valutadatum van de creditering.
� 2. Het raamcontract kan een voorwaarde omvatten volgens dewelke de in paragraaf 1 bedoelde informatie op gezette tijden en ten minste eenmaal per maand wordt verstrekt of ter beschikking wordt gesteld op een overeengekomen wijze die de begunstigde de mogelijkheid biedt informatie ongewijzigd op te slaan en ze ongewijzigd te reproduceren, teneinde hem toe te laten zijn uitgaven op een redelijke manier bij te houden.
� 3. De Koning kan, in afwijking van paragraaf 2 en volgens de nadere regels die Hij bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de betalingsdienstaanbieder verplichten om de in paragraaf 1 bedoelde informatie eenmaal per maand kosteloos op een duurzame drager op vraag van de begunstigde te verstrekken.]1
----------
(1)<W 2018-07-19/09, art. 10, 063; Inwerkingtreding : 09-08-2018>
HOOFDSTUK 3. - [1 Rechten en plichten met betrekking tot het aanbieden en het gebruik van betalingsdiensten]1
----------
(1)<W 2018-07-19/09, art. 10, 063; Inwerkingtreding : 09-08-2018>
Afdeling 1. - [1 Algemene regels]1
----------
(1)<W 2018-07-19/09, art. 10, 063; Inwerkingtreding : 09-08-2018>
```

### economic-law-code-2013 p-313d245bffc3ef5887f2fc70 (cited by lk-66e737ce-dd61-432f-b032-524683e3a5c8)

```text
Art. VII.29. [1 Wanneer de betalingsdienstgebruiker geen consument is, kunnen partijen overeenkomen dat de artikelen VII.30, � 1, VII.32, � 3, VII.33, VII.42, VII.44, VII.46 en VII.47, VII.50, VII.55/3 tot VII.55/7, in het geheel of ten dele niet van toepassing zijn. Partijen kunnen ook een andere termijn overeenkomen dan die welke is bepaald in artikel VII.41.]1
----------
(1)<W 2018-07-19/09, art. 10, 063; Inwerkingtreding : 09-08-2018>
```

### economic-law-code-2013 p-b22bcd3fec80b18d410e62d9 (context by lk-66e737ce-dd61-432f-b032-524683e3a5c8)

```text
Art. VII.30. [1 � 1. De betalingsdienstaanbieder mag uit hoofde van de artikelen VII.32 tot VII.55/9 en VII.55/13 tot VII.56 en behoudens andersluidende bepaling, de betalingsdienstgebruiker geen kosten aanrekenen voor het vervullen van zijn verplichtingen.
In afwijking van het voorgaande lid, kan de betalingsdienstaanbieder kosten aanrekenen in de gevallen bedoeld in de artikelen VII.49, � 1, VII.50, vijfde lid, of VII.55/2, � 4, voor zover dit in het raamcontract werd overeengekomen tussen de betalingsdienstgebruiker en de betalingsdienstaanbieder en in de mate dat de aan te rekenen kosten passend zijn en in overeenstemming met de kosten die de betalingsdienstaanbieder feitelijk gedragen heeft.
� 2. Voor betalingstransacties die binnen de Europese Unie worden verricht, waarbij de betalingsdienstaanbieders van zowel de betaler als de begunstigde, of de enige bij de betalingstransactie betrokken betalingsdienstaanbieder, zich binnen de Unie bevinden, betalen de begunstigde en de betaler elk voor zich de kosten die hun respectieve betalingsdienstaanbieder in rekening brengt.
� 3. Het is de begunstigde verboden om aan de betaler een vergoeding te vragen voor het gebruik van een bepaald betaalinstrument en voor betalingsdiensten waarop verordening (EU) 260/2012 van toepassing is.
� 4. De Koning kan ook, bij een besluit vastgesteld na overleg in de Ministerraad, maxima bepalen voor de vergoedingen, ongeacht de benaming of de vorm, die door de betalingsdienstaanbieder aan de begunstigde worden aangerekend voor de terbeschikkingstelling van uitrusting die het verstrekken van betalingsdiensten verbonden met een betaalinstrument vergemakkelijken.]1
----------
(1)<W 2018-07-19/09, art. 10, 063; Inwerkingtreding : 09-08-2018>
```

### economic-law-code-2013 p-056ba9c16d13df368665ca9f (context by lk-6f828473-b855-459e-934d-0da84b03b8eb)

```text
Art. XII.38. [1 � 1. Bij de be�indiging van het contract betreffende de gekwalificeerde elektronische archiveringsdienst, om welke reden ook, kan de verlener van een gekwalificeerde elektronische archiveringsdienst tegenover de gebruiker van de dienst geen retentierecht op de gegevens aanvoeren.
� 2. Bij de be�indiging van het contract betreffende de gekwalificeerde elektronische archiveringsdienst, om welke reden ook, vraagt de verlener van een gekwalificeerde elektronische archiveringsdienst in een aangetekende zending, gericht aan de gebruiker van de dienst, wat er dient te gebeuren met de gegevens die hem werden toevertrouwd.
Bij gebreke van antwoord van de gebruiker van de dienst binnen de drie maanden na de in het eerste lid bedoelde vraag, kan de dienstverlener overgaan tot vernietiging van de gegevens, behoudens uitdrukkelijk verbod van een gerechtelijke overheid of een bevoegd bestuur en onder voorbehoud van de toepassing van de wettelijke en reglementaire bepalingen betreffende de bewaring en verwijdering van archieven van de openbare sector, in het bijzonder van artikel 5 van de archiefwet van 24 juni 1955.
Wanneer de gebruiker van de dienst vraagt om de gegevens terug te bezorgen of over te dragen naar een andere dienstverlener, bezorgt de dienstverlener de gegevens alsook de informatie bedoeld in artikel 24, paragraaf 2, punt h) van verordening 910/2014 desgevallend terug aan de gebruiker van de dienst of draagt ze over naar de andere aangewezen dienstverlener, binnen een redelijke termijn en in een leesbare en bruikbare vorm, overeengekomen met de gebruiker van de dienst of met de nieuwe dienstverlener, met instemming van de gebruiker van de dienst.]1
----------
(1)<Ingevoegd bij W 2016-07-21/40, art. 25, 037; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
```

### economic-law-code-2013 p-cd63fd415bee3db57bd56079 (cited by lk-6f828473-b855-459e-934d-0da84b03b8eb)

```text
Art. XII.N1. [1 BIJLAGE I
Eisen betreffende gekwalificeerde elektronische archiveringsdiensten
Onverminderd de bepalingen van verordening 910/2014 die van toepassing zijn op de gekwalificeerde vertrouwensdienstverlener, moet de in Belgi� gevestigde gekwalificeerde vertrouwensdienstverlener die een gekwalificeerde elektronische archiveringsdienst aanbiedt :
a) zich, in voorkomend geval, houden aan de artikelen 34 en 40 van verordening 910/2014;
b) zich ervan weerhouden om gegevens die hem zijn toevertrouwd voor andere gevallen te gebruiken dan deze opgesomd onder de punten b), c), d) en e) van artikel 5 van de wet van 8 december 1992 tot bescherming van de persoonlijke levenssfeer ten opzichte van de verwerking van persoonsgegevens;
c) de noodzakelijke maatregelen treffen, rekening houdend met de stand van de techniek, voor het leesbaar houden van de gegevens tenminste tijdens de wettelijk of reglementair opgelegde dan wel de contractueel overeengekomen duur;
d) de noodzakelijke middelen aanwenden, rekening houdend met de stand van de techniek om de integriteit en authenticiteit van de bewaarde elektronische gegevens te bewaren en om iedere verandering van de bewaarde elektronische gegevens tijdens de bewaring, het consulteren of het overbrengen te vermijden, onder voorbehoud van de veranderingen betreffende de drager of het elektronische formaat van de gegevens die nodig zijn voor de uitvoering van hun dienst;
e) op verzoek van de afnemer van de dienst binnen een redelijke termijn de hem door de gebruiker van de dienst opgegeven gegevens aan deze laatste terug te geven in een leesbare en bruikbare vorm, overeengekomen met de afnemer;
f) ervoor zorgen dat het proces van vrijwillige vernietiging van de bewaarde gegevens het niet mogelijk maakt om ze volledig of gedeeltelijk te herstellen;
g) gebruik maken van een gekwalificeerde elektronische tijdstempel telkens wanneer de datum en/of het uur moet worden vastgesteld;
h) bij het inscannen van papieren originelen :
1� gebruik maken van een systeem, materiaal en procedures die een getrouwe, duurzame en volledige reproductie van het papieren document garanderen,
2� tijdens de inscanningsprocedure de kwaliteit en de getrouwheid van de digitale kopie�n stipt en regelmatig toetsen aan het papieren origineel,
3� overgaan tot een systematische en volledige registratie en klassering van de gegevens,
4� een systeem van beschrijving van de gescande dossiers en documenten gebruiken waarbij minstens volgende inlichtingen zijn vermeld:
- de naam van het dossier of van het document,
- de identificatiecode,
- de auteur,
- de beschrijving,
- de datum,
```

### economic-law-code-2013 p-6a6a89d4ad927c73525cd897 (cited by lk-6f828473-b855-459e-934d-0da84b03b8eb)

```text
- de bewaartermijn,
- de definitieve bestemming, namelijk de permanente bewaring of de vernietiging,
- het formaat van het document.
5� de volgende gegevens betreffende de digitaliseringsprocedure zolang als de digitale kopie zelf en met dezelfde garanties bewaren :
- de identiteit van de verantwoordelijke van de digitalisering en van de uitvoerder ervan,
- de aard en het voorwerp van de gedigitaliseerde documenten,
- de datering van alle relevante verrichtingen,
- de verslagen van de eventuele storingen vastgesteld tijdens de digitalisering,
- de documenten met betrekking tot het digitaliseringsbeleid en de gebruikte systemen en materiaal;
i) de gebruikers van hun dienst, alvorens het contract gesloten wordt en tijdens de ganse duur ervan, gemakkelijke en rechtstreekse toegang bieden tot de volgende informatie die duidelijk en begrijpelijk moet zijn geformuleerd :
1� de precieze wijzen en voorwaarden voor het gebruik van zijn diensten,
2� de werking en toegankelijkheid van hun diensten,
3� de maatregelen die hij inzake beveiliging neemt,
4� de kennisgevingsprocedure inzake incidenten, klachten en geschillenregeling,
5� de garanties die hij biedt,
6� de draagwijdte van zijn aansprakelijkheid en de eventuele limieten,
7� in voorkomende geval, het bestaan van een verzekeringsdekking en de omvang ervan,
8� de duur van het contract en de wijzen om het te be�indigen,
9� de rechtsgevolgen die aan zijn dienst verbonden zijn;
j) blijk geven van onpartijdigheid ten aanzien van de gebruikers van zijn dienst en van derden;
```

### economic-law-code-2013 p-ad9b191262b57aa1d0fecc9a (cited by lk-6f828473-b855-459e-934d-0da84b03b8eb)

```text
k) over voldoende financi�le middelen beschikken om de dienst conform de eisen gesteld in verordening 910/2014, in titel 2 van boek XII en in deze bijlage te kunnen aanbieden, in het bijzonder om de schadeverantwoordelijkheid aan te kunnen door bijvoorbeeld een geschikte verzekering af te sluiten.
Een overheidsinstantie of een natuurlijke persoon of rechtspersoon die voor eigen rekening een gekwalificeerde elektronische archiveringsdienst uitbaat, houdt zich aan de bepalingen van deze bijlage met uitzondering van e), i), j) en k).]1
----------
(1)<Ingevoegd bij W 2016-07-21/40, art. N1, 037; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
```

### economic-law-code-2013 p-b7fd5df0b9cd636eb89d76d0 (context by lk-6f828473-b855-459e-934d-0da84b03b8eb)

```text
Art. XII.N2. [1 BIJLAGE II
Eisen betreffende de gekwalificeerde dienst van elektronische aangetekende zending.
De hybride aangetekende zending.
De gekwalificeerde verlener van een elektronische aangetekende zending kan op vraag van de afzender de aangetekende zending materialiseren in papiervorm en hem dan onder omslag steken.
In voorkomend geval overhandigt de dienstverlener de gematerialiseerde elektronische zending aan een postdienstverlener, ten laatste op de werkdag volgend op de deponering van de gekwalificeerde elektronische aangetekende zending. De postdienstverlener is in het bezit van een vergunning toegekend door het BIPT op grond van de toepasselijke reglementaire bepalingen.
De dienstverlener moet de afzender informeren over de datum waarop de verzending fysiek bij de postdienstverlener werd gedeponeerd.
De datum op het bericht van de elektronische aangetekende zending, wordt gelijkgesteld met de datum van de deponering van het aangetekend schrijven bij de postdienstverlener voor zover de verzending niet meer door de verzender kan gewijzigd of geannuleerd worden. De datum op het bericht van de elektronische aangetekende zending, moet eveneens op of in de gematerialiseerde verzending voorkomen.
De dienstverlener bewaart de bewijzen van de deponering van de verzendingen bij de postoperator gedurende vijf jaar.
De verzender moet in de dienstvoorwaarden duidelijk worden ingelicht over de aansprakelijkheidsverdeling tussen de gekwalificeerde verlener van een dienst van elektronische aangetekende zending en de postdienstverlener.]1
----------
(1)<Ingevoegd bij W 2016-07-21/40, art. N2, 037; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
Titel 3. [1 - Bepaalde regels in verband met het juridisch kader voor de data-economie]1
----------
(1)<Ingevoegd bij W 2024-05-15/13, art. 10, 137; Inwerkingtreding : 01-10-2024>
Hoofdstuk 1. [1 - Toepassingsgebied]1
----------
(1)<Ingevoegd bij W 2024-05-15/13, art. 11, 137; Inwerkingtreding : 01-10-2024>
```

### economic-law-code-2013 p-d30daf3e73697471a327459f (context by lk-6f828473-b855-459e-934d-0da84b03b8eb)

```text
Art. XII.27. [1 Een verlener van elektronische archiveringsdiensten voldoet aan de bepalingen van verordening 910/2014 die van toepassing zijn op de niet-gekwalificeerde verleners van vertrouwensdiensten.]1
----------
(1)<Ingevoegd bij W 2016-07-21/40, art. 10, 037; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
```

### economic-law-code-2013 p-9e32052aad257e1c941c1a8e (cited by lk-6f828473-b855-459e-934d-0da84b03b8eb)

```text
Art. XII.28. [1 � 1. Een gekwalificeerde verlener van elektronische archiveringsdiensten en een openbare instantie of een natuurlijke persoon of een rechtspersoon die voor eigen rekening een gekwalificeerde elektronische archiveringsdienst uitbaat, voldoen aan de bepalingen van verordening 910/2014 die van toepassing zijn op de gekwalificeerde verleners van vertrouwensdiensten en aan de eisen bedoeld in deze titel en in zijn bijlage I.
� 2. In afwijking van paragraaf 1, wordt een openbare instantie of een natuurlijke persoon of rechtspersoon die voor eigen rekening een gekwalificeerde elektronische archiveringsdienst uitbaat, vrijgesteld van de eisen bedoeld in de artikelen 20, paragraaf 1, 21 en 24, paragraaf 2, a), d) en i) van verordening 910/2014, evenals van de eisen bedoeld in de bepalingen onder e), i), j) en k) van bijlage I van deze titel. Wel moet aan het toezichthoudend orgaan, alvorens met de uitbating van de dienst begonnen wordt, volgende informatie worden verstrekt :
1� naam of firmanaam;
2� geografisch adres waar de dienst gevestigd of gedomicilieerd is;
3� contactgegevens waarmee hij snel kan worden gecontacteerd, met inbegrip van het elektronische postadres;
4� ondernemingsnummer;
5� een evaluatieverslag opgemaakt op eigen kosten door een conformiteitsbeoordelingsinstantie, waarin wordt bevestigd dat aan de eisen van verordening 910/2014, van deze titel en van bijlage I is voldaan.
Het toezichthoudend orgaan levert een ontvangstbewijs af binnen de vijf werkdagen nadat de informatie ontvangen werd. Als hij zulks nuttig acht, kan het toezichthoudend orgaan op basis van het evaluatieverslag overgaan tot een controle.
� 3. Onverminderd artikel 34, paragraaf 2, van verordening 910/2014, kan de Koning de referentienummers vaststellen voor normen inzake de gekwalificeerde elektronische archiveringsdienst. Indien de gekwalificeerde elektronische archiveringsdienst aan die normen voldoen, wordt aangenomen dat er overeenstemming is met alle of een deel van de in deze titel en in zijn bijlage I vastgestelde eisen. Desgevallend specifieert de Koning de eisen waarvan wordt aangenomen dat ze voldoen.]1
----------
(1)<Ingevoegd bij W 2016-07-21/40, art. 11, 037; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
```

### economic-law-code-2013 p-0d39f5014fc3ce00917f7769 (context by lk-6f828473-b855-459e-934d-0da84b03b8eb)

```text
Art. XII.29. [1 Artikel 13 van verordening 910/2014 is van toepassing op de verlener van gekwalificeerde en van niet gekwalificeerde elektronische archiveringsdiensten omwille van een tekortkoming aan de verplichtingen bepaald in verordening 910/2014, in deze titel en in zijn bijlage I.]1
----------
(1)<Ingevoegd bij W 2016-07-21/40, art. 12, 037; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
Hoofdstuk 4. - [1 Eisen betreffende de diensten van gekwalificeerde elektronische aangetekende zending]1
----------
(1)<Ingevoegd bij W 2016-07-21/40, art. 13, 037; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
```

### economic-law-code-2013 p-32a9b4fde55e8fc439d0ceef (context by lk-6f828473-b855-459e-934d-0da84b03b8eb)

```text
Art. XII.23. [1 Artikel XII.22 wordt toegepast onverminderd andere wettelijke bepalingen, meer bepaald elke wettelijke bepaling tot bescherming van merken, geografische aanduidingen en benamingen van oorsprong, handelsnamen, originele werken en alle andere voorwerpen van intellectuele eigendom, namen van vennootschappen en verenigingen, geslachtsnamen, namen van geografische entiteiten, alsook elke wettelijke bepaling inzake oneerlijke mededinging, marktpraktijken en voorlichting en bescherming van de consument.
De geschillen voortvloeiend uit het recht op vrije meningsuiting vallen niet onder de toepassing van dit hoofdstuk. ]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
Titel 2. - [1 Bepaalde regels in verband met het juridisch kader voor vertrouwensdiensten]1
----------
(1)<Ingevoegd bij W 2016-07-21/40, art. 3, 037; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
Hoofdstuk 1. - [1 Toepassingsgebied]1
----------
(1)<Ingevoegd bij W 2016-07-21/40, art. 4, 037; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
```

### economic-law-code-2013 p-a6bb4307c7c4ecf0a7782f2d (cited by lk-6f828473-b855-459e-934d-0da84b03b8eb)

```text
Art. XII.24. [1 Deze titel voert de verordening 910/2014 uit.
� 2. Deze titel legt bepaalde regels vast ter aanvulling van verordening 910/2014 in verband met het juridisch kader voor diensten van elektronische handtekening, elektronisch zegel, elektronische archivering, elektronische aangetekende zending en elektronische tijdstempel, verleend door een vertrouwensdienstverlener die in Belgi� gevestigd is, of voor een elektronische archiveringsdienst die voor eigen rekening door een openbare instantie of een natuurlijke persoon of rechtspersoon die in Belgi� gevestigd is, wordt uitgebaat.
De bepalingen van deze titel gelden onverminderd de bepalingen van de archiefwet van 24 juni 1955.
� 3. Bij toepassing van artikel 2, paragraaf 2, van verordening 910/2014 worden alle componenten die gebruikt worden voor elektronische handtekeningen, elektronische aangetekende zendingen, elektronische tijdstempel en elektronische archivering, die gratis of tegen betaling worden geleverd door een administratieve overheid in de zin van artikel 14 van de wetten op de Raad van State, geco�rdineerd op 12 januari 1973, in uitvoering van de opdrachten die hen zijn toevertrouwd door of krachtens een wet, uitgesloten van het toepassingsgebied van verordening 910/2014, van deze titel en van zijn bijlagen.
Echter, de artikelen 25, paragraaf 1, 41, paragraaf 1, en 43, paragraaf 1, van verordening 910/2014, zijn van toepassing op de componenten gebruikt voor elektronische handtekeningen, elektronische aangetekende zendingen en elektronische tijdstempel, als bedoeld in het eerste lid.]1
----------
(1)<Ingevoegd bij W 2016-07-21/40, art. 5, 037; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
Hoofdstuk 2. [1 Algemene principes]1
----------
(1)<Ingevoegd bij W 2016-07-21/40, art. 6, 037; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
```

### economic-law-code-2013 p-b49010060ccb2e281a2222a5 (context by lk-6f828473-b855-459e-934d-0da84b03b8eb)

```text
Art. XII.25.[1 � 1. Behoudens andersluidende wettelijke bepalingen kan niemand verplicht worden rechtshandelingen te stellen via elektronische weg.
� 2. De begrippen die in deze titel voorkomen en die niet in artikel I.18. worden vermeld, worden begrepen in de zin van de definities van artikel 3 van verordening 910/2014.
� 3. Onverminderd de artikelen [3 8.19]3 en volgende van het Burgerlijk Wetboek en de wettelijke en reglementaire bepalingen betreffende de vertegenwoordiging van rechtspersonen, wordt een gekwalificeerd elektronisch zegel, aangewend in het kader van juridische akten die enkel door of tussen fysieke en/of rechtspersonen plaatsvinden die in Belgi� zijn gedomicilieerd of gevestigd, gelijkgesteld met de handgeschreven handtekening van de natuurlijke persoon die de rechtspersoon die het zegel heeft aangemaakt, vertegenwoordigt.
� 4. Het rechtsgevolg van een elektronisch archief en de toelaatbaarheid ervan in juridische procedures als bewijsmiddel mag niet worden ontkend op grond van het enkele feit dat het archief elektronisch is of niet aan de eisen voor een gekwalificeerde elektronische archiveringsdienst voldoet.
� 5. Onder voorbehoud van de toepassing van bijzondere wettelijke of reglementaire eisen wordt, wanneer in een wettelijke of reglementaire tekst, uitdrukkelijk of stilzwijgend, een verplichting tot het bewaren van gegevens of documenten wordt opgelegd, aan deze verplichting geacht te zijn voldaan door gebruik te maken van een gekwalificeerde elektronische archiveringsdienst.
Onder voorbehoud van de toepassing van bijzondere wettelijke of reglementaire eisen worden de elektronische gegevens die door middel van een gekwalificeerde elektronische archiveringsdienst worden bewaard, geacht zo te zijn bewaard dat ze gevrijwaard worden tegen elke wijziging, behoudens wijzigingen betreffende de drager of het elektronische formaat ervan.
[2 Onder voorbehoud van de toepassing van bijzondere wettelijke of reglementaire eisen wordt, wanneer in een wettelijke of reglementaire tekst, uitdrukkelijk een verplichting tot het bewaren van gegevens of documenten wordt opgelegd, gebruik gemaakt van een gekwalificeerde elektronische archiveringsdienst, als de gebruiker van de dienst opteert voor de elektronische weg.]2
� 6. Onder voorbehoud van de toepassing van bijzondere wettelijke of reglementaire eisen wordt een digitaal afschrift, gemaakt van een document op papieren drager, geacht een getrouw en duurzaam afschrift te zijn wanneer het gerealiseerd en bewaard wordt door middel van een gekwalificeerde elektronische archiveringsdienst. In dat geval is de vernietiging van het papieren origineel toegelaten, onder voorbehoud van de toepassing van de wettelijke en reglementaire bepalingen betreffende de bewaring en verwijdering van archieven van de openbare sector, in het bijzonder van artikel 5 van de archiefwet van 24 juni 1955.
� 7. Onder voorbehoud van de toepassing van bijzondere wettelijke of reglementaire eisen wordt, wanneer in een wettelijke of reglementaire tekst, uitdrukkelijk of stilzwijgend, een aangetekende zending wordt opgelegd, geacht aan deze verplichting te zijn voldaan door gebruik te maken van een dienst van gekwalificeerde elektronische aangetekende zending.
[2 Onder voorbehoud van de toepassing van bijzondere wettelijke of reglementaire eisen wordt, wanneer in een wettelijke of reglementaire tekst, uitdrukkelijk een aangetekende zending wordt opgelegd, gebruik gemaakt van een gekwalificeerde dienst van elektronische aangetekende zending, als de gebruiker van de dienst opteert voor de elektronische weg.]2
� 8. Onder voorbehoud van de toepassing van bijzondere wettelijke of reglementaire eisen wordt, wanneer in een wettelijke of reglementaire tekst, uitdrukkelijk of stilzwijgend, een verplichting tot datering van gegevens of documenten wordt opgelegd, geacht aan deze verplichting te zijn voldaan door gebruik te maken van een gekwalificeerde dienst van elektronische tijdstempel.
[2 Onder voorbehoud van de toepassing van bijzondere wettelijke of reglementaire eisen wordt, wanneer in een wettelijke of reglementaire tekst, uitdrukkelijk een verplichting tot datering van gegevens of documenten wordt opgelegd, gebruik gemaakt van een gekwalificeerde dienst van elektronische tijdstempel, als de gebruiker van de dienst opteert voor de elektronische weg.]2
� 9. Een vertrouwensdienstverlener kan op geen enkel moment rechtstreeks of onrechtstreeks laten verstaan dat hij een gekwalificeerde vertrouwensdienst verleent als hij zich niet houdt aan de bepalingen van verordening 910/2014, de bepalingen van deze titel en deze van zijn bijlagen, met betrekking tot deze diensten.
� 10. Onder voorbehoud van de toepassing van artikel [3 8.22]3 van het Burgerlijk Wetboek mag een verlener van een dienst van gekwalificeerde of niet gekwalificeerde elektronische tijdstempel op geen enkel moment, rechtstreeks of onrechtstreeks, laten verstaan dat zijn dienst een vaste dagtekening verleent.
� 11. De elektronische handtekening van de certificaathouder kan worden gematerialiseerd in een equivalent dat voldoet aan de eisen van artikel 26 van verordening 910/2014.
� 12. Het elektronische zegel van de certificaathouder kan worden gematerialiseerd in een equivalent dat voldoet aan de eisen van artikel 36 van verordening 910/2014.]1
----------
(1)<Ingevoegd bij W 2016-07-21/40, art. 7, 037; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
(2)<W 2016-07-21/40, art. 7, 037; Inwerkingtreding : onbepaald (KB 2016-09-14/06, art. 1)>
(3)<W 2019-04-13/28, art. 38, 090; Inwerkingtreding : 01-11-2020>
```

### economic-law-code-2013 p-9633cc39458e5ac7a79f5922 (context by lk-73cbd1d3-1ce1-4410-849a-882886e87268)

```text
Art. VI.88. [1 Bij verkoop is elke onderneming verplicht een bestelbon af te geven wanneer de levering van het goed of de verlening van de dienst, of een deel daarvan, uitgesteld wordt en er door de consument een voorschot wordt betaald.
De gegevens van de bestelbon binden hem die de bon heeft opgemaakt, ongeacht algemene of bijzondere, andere of strijdige voorwaarden.
De Koning kan de vermeldingen vaststellen die op de bestelbon moeten voorkomen.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
HOOFDSTUK 8. - [1 Bewijsstukken]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-cd624a594323484348e4f2e8 (cited by lk-73cbd1d3-1ce1-4410-849a-882886e87268)

```text
Art. VI.89.[1 � 1. Elke onderneming die diensten verleent aan de consument is verplicht aan de consument die erom verzoekt, gratis een bewijsstuk af te geven. Deze verplichting vervalt indien de prijs van de dienst werd medegedeeld overeenkomstig artikel VI.3, � 2, of indien een bestek of factuur die de in paragraaf 2 genoemde vermeldingen bevat, wordt afgegeven.
Onder de toepassing van dit artikel vallen niet de overeenkomsten die onder de benaming "forfaitair bedrag" of onder enige andere gelijkwaardige benaming zijn aangegaan en die het verlenen van een dienst tot voorwerp hebben voor een vast totaalbedrag dat v��r de dienstverlening is overeengekomen en dat op deze dienst in zijn geheel betrekking heeft.
� 2. De Koning :
- bepaalt, hetzij op algemene wijze, hetzij voor de diensten of categorie�n van diensten die Hij aanwijst, de vermeldingen die op het bewijsstuk moeten voorkomen;
- kan de diensten of categorie�n van diensten die Hij aanwijst, ontheffen van de toepassing van deze afdeling;
- kan de goederen of categorie�n van goederen aanwijzen waarop deze afdeling van toepassing zal zijn;
- kan, in afwijking van paragraaf 1, voor de diensten of categorie�n van diensten die Hij bepaalt, de onderneming verplichten aan de consument gratis een bewijsstuk af te geven waarvan Hij de vermeldingen en de nadere regels bepaalt.
� 3. De besluiten uitgevaardigd met toepassing van paragraaf 2, vierde gedachtenstreep, worden door de minister onderworpen aan het advies van de [2 bijzondere raadgevende commissie Verbruik]2 en van de Hoge Raad voor de Zelfstandigen en de K.M.O. De minister bepaalt de redelijke termijn waarbinnen het advies moet verstrekt worden. Indien het advies niet verstrekt werd binnen de bepaalde termijn, is het niet meer vereist.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<KB 2017-12-13/14, art. 11,11�, 056; Inwerkingtreding : 01-01-2018>
```

### economic-law-code-2013 p-973bc229c44a534bfe2858a2 (cited by lk-73cbd1d3-1ce1-4410-849a-882886e87268)

```text
Art. VI.90. [1 De consument moet de geleverde diensten slechts betalen bij de afgifte van het gevraagde bewijsstuk, indien deze afgifte dwingend is voorgeschreven krachtens artikel VI.89.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
HOOFDSTUK 9. - [1 Verlenging van overeenkomsten]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
Art. VI.90/1. [1 Dit hoofdstuk is ook van toepassing op de overeenkomsten gesloten tussen een onderneming en een vereniging van mede-eigenaars bedoeld in artikel 3.86 van het Burgerlijk Wetboek van het gebouw of van een groep van gebouwen in gedwongen mede-eigendom waarvan vijfenzeventig procent of meer van haar aandelen in de gemeenschappelijke delen zijn toebedeeld aan kavels die geen professionele bestemming kunnen hebben overeenkomstig de statuten van de mede-eigendom.]1
----------
(1)<Ingevoegd bij W 2024-02-09/19, art. 21, 129; Inwerkingtreding : 31-03-2024>
```

### economic-law-code-2013 p-6d8df4f7a057398820f3eded (context by lk-73cbd1d3-1ce1-4410-849a-882886e87268)

```text
Art. VI.91.[1 � 1. Dit hoofdstuk is van toepassing op de dienstenovereenkomst en op de verkoopsovereenkomst die zowel goederen als diensten tot voorwerp heeft.
Wanneer een overeenkomst van bepaalde duur afgesloten tussen een onderneming en een consument een beding tot stilzwijgende verlenging bevat, wordt dit beding geplaatst in vetgedrukte letters en in een kader los van de tekst, op de voorzijde van de eerste bladzijde.
Dit beding vermeldt de gevolgen van de stilzwijgende verlenging waaronder de bepaling van paragraaf 2, evenals de uiterste datum waarop de consument zich kan verzetten tegen de stilzwijgende verlenging van de overeenkomst en de wijze waarop hij kennis geeft van dit verzet.
[3 � 1/1. Behoudens voor overeenkomsten afgesloten voor een duur gelijk aan of minder dan &#1097;&#1097;n maand, informeert de onderneming de consument op duidelijke, begrijpelijke en ondubbelzinnige wijze over de nakende stilzwijgende verlenging van de overeenkomst en de mogelijkheid om zich daartegen te verzetten. Deze informatie wordt verstrekt op een duurzame gegevensdrager, uiterlijk vijftien dagen v&#1107;&#1107;r de uiterste datum bedoeld in paragraaf 1, derde lid.]3
� 2. Onverminderd [2 de wet van 4 april 2014 betreffende de verzekeringen]2, kan de consument, na de stilzwijgende verlenging van een overeenkomst van bepaalde duur, op elk ogenblik zonder vergoeding de overeenkomst opzeggen met inachtneming van de opzeggingstermijn die in de overeenkomst is bepaald, zonder dat deze termijn meer dan twee maanden mag bedragen.
� 3. Voor zover een wet geen specifieke regels over de stilzwijgende verlenging van overeenkomsten vaststelt, kan de Koning voor de diensten of categorie�n van diensten die Hij aanwijst, bij een besluit vastgesteld na overleg in de ministerraad :
1. bijzondere regels stellen inzake de stilzwijgende verlenging van een overeenkomst;
2. vrijstellen van de verplichtingen bedoeld in de paragrafen 1 en 2.
� 4. Het toepassingsgebied van dit hoofdstuk kan door de Koning, bij een besluit vastgesteld na overleg in de ministerraad, worden uitgebreid tot bepaalde categorie�n van goederen die Hij aanwijst.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2018-07-30/47, art. 8, 065; Inwerkingtreding : 15-09-2018>
(3)<W 2026-04-20/10, art. 5, 145; Inwerkingtreding : 01-05-2027>
TITEL 3/1. [1 - Overeenkomsten gesloten tussen ondernemingen]1
----------
(1)<Ingevoegd bij W 2019-04-04/53, art. 13, 080; Inwerkingtreding : 01-12-2020>
Art. VI.91/1.[1 � 1. Deze titel is niet van toepassing op financi�le diensten.
De Koning kan, bij een in Ministerraad overlegd besluit, en op advies van de Nationale Bank van Belgi� en van de FSMA bepaalde bepalingen van deze titel van toepassing verklaren op financi�le diensten die Hij bepaalt.
� 2. Deze titel is niet van toepassing op overheidsopdrachten en op de overeenkomsten die eruit voortvloeien.
De Koning kan, bij een in Ministerraad overlegd besluit, bepaalde bepalingen van deze titel van toepassing verklaren op de overheidsopdrachten en de overeenkomsten die eruit voortvloeien die hij bepaalt.]1
```

### economic-law-code-2013 p-05bc11984b259793d642925f (context by lk-7771eb8a-6098-425a-94b6-ecee823ee502, lk-a44e4890-285f-4c21-b672-bd07dcd46028)

```text
Art. VI.69. [1 � 1. Voor het verstrijken van de herroepingstermijn stelt de consument de onderneming op de hoogte van zijn beslissing de overeenkomst te herroepen. Daartoe kan de consument :
1� gebruikmaken van het modelformulier voor herroeping opgenomen in bijlage 2 bij dit boek, of
2� een andere ondubbelzinnige verklaring afgeven waarin hij verklaart de overeenkomst te herroepen.
� 2. De consument heeft zijn herroepingsrecht binnen de in artikel VI.67, � 2, en artikel VI.68, bedoelde herroepingstermijn uitgeoefend indien de consument de mededeling betreffende de uitoefening van het herroepingsrecht verzendt voordat deze termijn is verstreken.
� 3. De onderneming kan, naast de in paragraaf 1 bedoelde mogelijkheden, de consument de mogelijkheid bieden om het modelformulier voor herroeping opgenomen in bijlage 2 bij dit boek, of een andere ondubbelzinnige verklaring op de website van de onderneming elektronisch in te vullen en toe te zenden. In deze gevallen deelt de onderneming de consument onverwijld en op een duurzame gegevensdrager de bevestiging van de ontvangst van de herroeping mee.
� 4. De bewijslast ten aanzien van de uitoefening van het herroepingsrecht overeenkomstig dit artikel ligt bij de consument.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-726448d68da9af4d4b143b3c (cited by lk-7771eb8a-6098-425a-94b6-ecee823ee502)

```text
Art. VI.70.[1 � 1. De onderneming vergoedt alle van de consument ontvangen betalingen, inclusief, desgevallend, de leveringskosten, onverwijld en in elk geval veertien dagen na de dag waarop ze wordt ge�nformeerd van de beslissing van de consument om de overeenkomst overeenkomstig artikel VI.69 te herroepen.
De onderneming verricht de terugbetaling als bedoeld in het eerste lid onder gebruikmaking van hetzelfde betaalmiddel als hetgeen door de consument tijdens de oorspronkelijke transactie werd gebruikt, tenzij de consument uitdrukkelijk met een ander betaalmiddel heeft ingestemd en met dien verstande dat de consument als gevolg van zulke terugbetaling geen kosten mag hebben.
� 2. Onverminderd paragraaf 1 wordt van de onderneming niet verlangd de bijkomende kosten terug te betalen, als de consument uitdrukkelijk voor een andere wijze van levering dan de door de onderneming geboden goedkoopste standaardlevering heeft gekozen.
� 3. Behoudens wanneer de onderneming heeft aangeboden zelf de goederen af te halen, mag de onderneming, voor wat betreft verkoopovereenkomsten, wachten met de terugbetaling totdat hij alle goederen heeft teruggekregen, of totdat de consument heeft aangetoond dat hij de goederen heeft teruggezonden, naar gelang welk tijdstip eerst valt.]1
[2 � 4. Met betrekking tot de persoonsgegevens van de consument voldoet de onderneming aan de verplichtingen uit hoofde van Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG.
� 5. De onderneming ziet af van het gebruik van andere inhoud dan persoonsgegevens die is verstrekt of gecre�erd door de consument bij het gebruik van de door de onderneming geleverde digitale inhoud of digitale dienst, behalve wanneer die inhoud:
1� geen nut heeft buiten de context van de door de onderneming geleverde digitale inhoud of digitale dienst;
2� enkel verband houdt met de activiteit van de consument bij het gebruik van de door de onderneming geleverde digitale inhoud of digitale dienst;
3� door de onderneming met andere gegevens is samengevoegd en niet of alleen met bovenmatige inspanningen kan worden ontvlochten; of
4� door de consument en anderen gezamenlijk is gegenereerd, en andere consumenten die inhoud kunnen blijven gebruiken.
� 6. Behalve in de in paragraaf 5, 1�, 2� of 3� bedoelde situaties maakt de onderneming op verzoek van de consument alle andere inhoud dan persoonsgegevens beschikbaar die was verstrekt of gecre�erd door de consument bij het gebruik van de door de onderneming geleverde digitale inhoud of digitale dienst.
� 7. De consument heeft het recht die digitale inhoud kosteloos, binnen een redelijke termijn, en in een gangbaar en machinaal leesbaar gegevensformaat op te vragen, zonder belemmeringen van de onderneming.
� 8. In geval van herroeping van de overeenkomst kan de onderneming elk verder gebruik van de digitale inhoud of de digitale dienst door de consument beletten, met name door de digitale inhoud of digitale dienst ontoegankelijk te maken voor de consument of door het gebruikersaccount van de consument onbruikbaar te maken, onverminderd paragraaf 6.]2
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2022-05-08/01, art. 26, 107; Inwerkingtreding : 28-05-2022>
```

### economic-law-code-2013 p-92adad804eed7cc165cff70c (cited by lk-7771eb8a-6098-425a-94b6-ecee823ee502)

```text
Art. VI.71.[1 � 1. Onverwijld en in elk geval binnen 14 dagen na de dag waarop hij zijn beslissing om de overeenkomst te herroepen overeenkomstig artikel VI.69 aan de onderneming heeft meegedeeld, zendt de consument de goederen terug of overhandigt die aan de onderneming of aan een persoon die door de onderneming gemachtigd is om de goederen in ontvangst te nemen, tenzij de onderneming aangeboden heeft de goederen zelf af te halen. De termijn is in acht genomen wanneer de consument de goederen terugstuurt voordat de termijn van 14 dagen is verstreken.
De consument draagt alleen de directe kosten van het terugzenden van de goederen, tenzij de onderneming ermee instemt deze kosten te dragen of de onderneming heeft nagelaten de consument mee te delen dat deze laatste de kosten moet dragen.
Wat buiten verkoopruimten gesloten overeenkomsten betreft, haalt de onderneming, indien de goederen bij de consument thuis zijn geleverd bij het sluiten van de overeenkomst, deze op eigen kosten af indien de goederen door hun aard niet per gewone post kunnen worden teruggezonden.
� 2. De consument is alleen aansprakelijk voor de waardevermindering van de goederen die het gevolg is van het behandelen van de goederen dat verder gaat dan nodig was om de aard, de kenmerken en de werking van de goederen vast te stellen. De consument is in geen geval aansprakelijk voor waardevermindering van de goederen wanneer de onderneming heeft nagelaten om overeenkomstig artikel VI.64, � 1, 7�, informatie over het herroepingsrecht te verstrekken.
� 3. Indien een consument het herroepingsrecht uitoefent nadat hij een uitdrukkelijk verzoek overeenkomstig artikel VI.65, � 2, tweede lid, heeft gedaan, betaalt de consument de onderneming een bedrag dat evenredig is aan hetgeen reeds is geleverd op het moment dat de consument de onderneming ervan in kennis heeft gesteld dat hij zijn herroepingsrecht uitoefent, vergeleken met de volledige uitoefening van de overeenkomst. Het evenredige bedrag dat de consument aan de onderneming moet betalen wordt berekend op grondslag van de totale prijs zoals vastgelegd in de overeenkomst. Als de totale prijs excessief is, wordt het evenredige bedrag berekend op grondslag van de marktwaarde van het geleverde.
� 4. De consument draagt geen kosten voor :
1� de uitvoering van diensten, of de levering van water, gas of elektriciteit, wanneer deze niet in beperkte volumes of in een bepaalde hoeveelheid gereed voor verkoop zijn gemaakt, of van stadsverwarming, die geheel of ten dele tijdens de herroepingstermijn zijn verleend, indien :
a) de onderneming heeft nagelaten de informatie overeenkomstig artikel VI.64, � 1, 7� en 9� te verstrekken, of
b) de consument er niet uitdrukkelijk om heeft verzocht met de uitvoering van de dienst te beginnen tijdens de herroepingstermijn overeenkomstig artikel VI.65, � 2, tweede lid, of
2� de volledige of gedeeltelijke levering van digitale inhoud die niet op een materi�le drager is geleverd, indien :
a) de consument er van te voren niet uitdrukkelijk mee heeft ingestemd dat de uitvoering kan beginnen v��r het einde van de in artikel VI.67 bedoelde periode van 14 dagen,
b) de consument niet heeft erkend zijn recht op herroeping te verliezen bij het verlenen van zijn toestemming, of
c) de onderneming heeft niet voldaan aan de verplichtingen van artikel VI.65, � 2.
� 5. Tenzij anders bepaald in artikel VI.70, � 2, en in dit artikel, kan de consument in geen enkel opzicht aansprakelijk worden gesteld ingevolge de uitoefening van zijn herroepingsrecht.]1
[2 � 6. In het geval van herroeping van de overeenkomst onthoudt de consument zich van het gebruik van de digitale inhoud of de digitale dienst, en van de terbeschikkingstelling daarvan aan derden.]2
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2022-05-08/01, art. 27, 107; Inwerkingtreding : 28-05-2022>
```

### economic-law-code-2013 p-9705091efaebe8b9f3f9b9b6 (cited by lk-7771eb8a-6098-425a-94b6-ecee823ee502)

```text
Art. VI.72.[1 � 1. De uitoefening van het herroepingsrecht be�indigt de verplichting voor de partijen om :
1� de buiten verkoopruimten gesloten overeenkomst uit te voeren, of
2� de buiten verkoopruimte overeenkomst te sluiten, in het geval de consument een aanbod heeft gedaan.
� 2. Onverminderd [2 artikel VII.92]2, stelt de uitoefening door de consument van zijn herroepingsrecht voor een buiten verkoopruimten gesloten overeenkomst overeenkomstig de artikelen VI.67 tot en met VI.71, automatisch een einde aan elke aanvullende overeenkomst, zonder kosten voor de consument, behoudens de kosten bedoeld in artikel VI.70, � 2 en artikel VI.71.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2018-07-30/47, art. 7, 065; Inwerkingtreding : 15-09-2018>
```

### economic-law-code-2013 p-8e598df035314ef254f43f61 (context by lk-7771eb8a-6098-425a-94b6-ecee823ee502)

```text
Art. VI.73.[1 De consument kan het herroepingsrecht waarin artikel VI.67 voorziet niet uitoefenen voor :
1� [3 dienstenovereenkomsten na volledige uitvoering van de dienst maar, als de overeenkomst voor de consument een betalingsverplichting inhoudt, enkel als de uitvoering is begonnen met de voorafgaande uitdrukkelijke toestemming van de consument, en mits de consument heeft erkend dat hij zijn herroepingsrecht verliest zodra de onderneming de overeenkomst volledig heeft uitgevoerd;]3
2� de levering of verstrekking van goederen of diensten waarvan de prijs gebonden is aan schommelingen op de financi�le markt waarop de onderneming geen invloed heeft en die zich binnen de herroepingstermijn kunnen voordoen;
3� de levering van volgens specificaties van de consument vervaardigde goederen, of die duidelijk voor een specifieke persoon bestemd zijn;
4� de levering van goederen die snel bederven of met een beperkte houdbaarheid;
5� de levering van verzegelde goederen die niet geschikt zijn om te worden teruggezonden om redenen van gezondheidsbescherming of hygi�ne en waarvan de verzegeling na de levering is verbroken;
6� de levering van goederen die na levering door hun aard onherroepelijk vermengd zijn met andere producten;
7� de levering van alcoholische dranken waarvan de prijs is overeengekomen bij de sluiting van de verkoopovereenkomst, maar waarvan de levering slechts kan plaatsvinden na 30 dagen, en waarvan de werkelijke waarde afhankelijk is van schommelingen van de markt waarop de onderneming geen invloed heeft;
8� overeenkomsten waarbij de consument de onderneming specifiek verzocht heeft hem te bezoeken om daar dringende herstellingen of onderhoud te verrichten; wanneer echter de onderneming bij een dergelijk bezoek aanvullende diensten verleent waar de consument niet expliciet om heeft gevraagd, of andere goederen levert dan vervangstukken die noodzakelijk gebruikt worden om het onderhoud of de herstellingen uit te voeren, is het herroepingsrecht op die aanvullende diensten of goederen van toepassing;
9� de levering van verzegelde audio- en verzegelde video-opnamen en verzegelde computerprogrammatuur waarvan de verzegeling na levering is verbroken;
10� de levering van kranten, tijdschriften of magazines, met uitzondering van overeenkomsten voor een abonnement op dergelijke publicaties;
11� overeenkomsten die zijn gesloten tijdens een openbare veiling;
12� de terbeschikkingstelling van accommodatie anders dan voor woondoeleinden, [2 vervoer]2, autoverhuurdiensten, catering en diensten met betrekking tot vrijetijdsbesteding, indien in de overeenkomsten een bepaalde datum of periode van uitvoering is voorzien;
13� [3 overeenkomsten voor de levering van digitale inhoud die niet op een materi�le drager is geleverd, als de uitvoering is begonnen en, ingeval de overeenkomst voor de consument een betalingsverplichting inhoudt, wanneer:
a) de consument vooraf uitdrukkelijk heeft ingestemd met de aanvang van de uitvoering tijdens de herroepingstermijn;
b) de consument heeft erkend dat hij daarmee zijn herroepingsrecht verliest; en
c) de onderneming bevestiging heeft verstrekt overeenkomstig artikel VI.65, � 2;]3
14� de overeenkomsten betreffende de constructie van nieuwe gebouwen en de ingrijpende verbouwing van bestaande gebouwen.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-6463277a21fcc0992062256b (cited by lk-8edcff18-e2e7-45dd-a8d8-8cb96daccce6)

```text
Art. VI.50.[1 � 1. De onderneming vergoedt alle van de consument ontvangen betalingen, inclusief, desgevallend, de leveringskosten, onverwijld en in elk geval binnen14 dagen na de dag waarop ze wordt ge�nformeerd van de beslissing van de consument om de overeenkomst overeenkomstig artikel VI.49 te herroepen.
De onderneming verricht de terugbetaling als bedoeld in het eerste lid onder gebruikmaking van hetzelfde betaalmiddel als hetgeen door de consument tijdens de oorspronkelijke transactie werd gebruikt, tenzij de consument uitdrukkelijk met een ander betaalmiddel heeft ingestemd en met dien verstande dat de consument als gevolg van zulke terugbetaling geen kosten mag hebben.
� 2. Onverminderd paragraaf 1 wordt van de onderneming niet verlangd de bijkomende kosten terug te betalen, als de consument uitdrukkelijk voor een andere wijze van levering dan de door de onderneming aangeboden goedkoopste standaardlevering heeft gekozen.
� 3. Behoudens wanneer de onderneming heeft aangeboden de goederen zelf af te halen, mag de onderneming, voor wat betreft verkoopovereenkomsten, wachten met de terugbetaling totdat zij alle goederen heeft teruggekregen, of totdat de consument heeft aangetoond dat hij de goederen heeft teruggezonden, naar gelang welk tijdstip eerst valt.]1
[2 � 4. Met betrekking tot de persoonsgegevens van de consument voldoet de onderneming aan de verplichtingen uit hoofde van Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG.
� 5. De onderneming ziet af van het gebruik van andere inhoud dan persoonsgegevens die is verstrekt of gecre�erd door de consument bij het gebruik van de door de onderneming geleverde digitale inhoud of digitale dienst, behalve wanneer die inhoud:
1� geen nut heeft buiten de context van de door de onderneming geleverde digitale inhoud of digitale dienst;
2� enkel verband houdt met de activiteit van de consument bij het gebruik van de door de onderneming geleverde digitale inhoud of digitale dienst;
3� door de onderneming met andere gegevens is samengevoegd en niet of alleen met bovenmatige inspanningen kan worden ontvlochten; of
4� door de consument en anderen gezamenlijk is gegenereerd, en andere consumenten die inhoud kunnen blijven gebruiken.
� 6. Behalve in de in paragaaf 5, 1�, 2� of 3� bedoelde situaties maakt de onderneming op verzoek van de consument alle andere inhoud dan persoonsgegevens beschikbaar die was verstrekt of gecre�erd door de consument bij het gebruik van de door de onderneming geleverde digitale inhoud of digitale dienst.
� 7. De consument heeft het recht die digitale inhoud kosteloos, binnen een redelijke termijn, en in een gangbaar en machinaal leesbaar gegevensformaat terug te krijgen, zonder belemmeringen van de onderneming.
� 8. In geval van herroeping van de overeenkomst kan de onderneming elk verder gebruik van de digitale inhoud of de digitale dienst door de consument beletten, met name door de digitale inhoud of digitale dienst ontoegankelijk te maken voor de consument of door het gebruikersaccount van de consument onbruikbaar te maken, onverminderd paragraaf 6.]2
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2022-05-08/01, art. 19, 107; Inwerkingtreding : 28-05-2022>
```

### economic-law-code-2013 p-35935908f5795cc7c1511353 (cited by lk-8edcff18-e2e7-45dd-a8d8-8cb96daccce6)

```text
Art. VI.51.[1 � 1. Onverwijld en in elk geval binnen 14 dagen na de dag waarop hij zijn beslissing om de overeenkomst te herroepen overeenkomstig artikel VI.49 aan de onderneming heeft meegedeeld, zendt de consument de goederen terug of overhandigt die aan de onderneming of aan een persoon die door de onderneming gemachtigd is om de goederen in ontvangst te nemen, tenzij de onderneming aangeboden heeft de goederen zelf af te halen. De termijn is in acht genomen wanneer de consument de goederen terugstuurt voordat de termijn van 14 dagen is verstreken.
De consument draagt alleen de directe kosten van het terugzenden van de goederen, tenzij de onderneming ermee instemt deze kosten te dragen of de onderneming heeft nagelaten de consument mee te delen dat deze laatste de kosten moet dragen.
� 2. De consument is alleen aansprakelijk voor de waardevermindering van de goederen die het gevolg is van het behandelen van de goederen dat verder gaat dan nodig was om de aard, de kenmerken en de werking van de goederen vast te stellen. De consument is in geen geval aansprakelijk voor waardevermindering van de goederen wanneer de onderneming heeft nagelaten om overeenkomstig artikel VI.45, � 1, 8�, informatie over het herroepingsrecht te verstrekken.
� 3. Indien een consument het herroepingsrecht uitoefent nadat hij een verzoek overeenkomstig artikel VI.46, � 8, heeft gedaan, betaalt de consument de onderneming een bedrag dat evenredig is aan hetgeen reeds is geleverd op het moment dat de consument de onderneming ervan in kennis heeft gesteld dat hij zijn herroepingsrecht uitoefent, vergeleken met de volledige uitoefening van de overeenkomst. Het evenredige bedrag dat de consument aan de onderneming moet betalen wordt berekend op grondslag van de totale prijs zoals vastgelegd in de overeenkomst. Als de totale prijs excessief is, wordt het evenredige bedrag berekend op grondslag van de marktwaarde van het geleverde.
� 4. De consument draagt geen enkele kost voor:
1� de uitvoering van diensten, of de levering van water, gas of elektriciteit, wanneer deze niet in beperkte volumes of in een bepaalde hoeveelheid gereed voor verkoop zijn gemaakt, of van stadsverwarming, die geheel of ten dele, tijdens de herroepingstermijn zijn verleend, indien
a) de onderneming heeft nagelaten de informatie overeenkomstig artikel VI.45, � 1, 8� of 10� te verstrekken, of
b) de consument er niet uitdrukkelijk om heeft verzocht met de uitvoering van de dienst te beginnen tijdens de herroepingstermijn overeenkomstig artikel VI.46, � 8; of
2� de volledige of gedeeltelijke levering van digitale inhoud die niet op een materi�le drager is geleverd, indien:
a) de consument er van te voren niet uitdrukkelijk mee heeft ingestemd dat de uitvoering kan beginnen v��r het einde van de in artikel VI.47 bedoelde periode van 14 dagen; of
b) de consument niet heeft erkend zijn recht op herroeping te verliezen bij het verlenen van zijn toestemming, of
c) de onderneming heeft nagelaten bevestiging te verstrekken overeenkomstig artikel VI.46, � 7.
� 5. Tenzij anders bepaald in artikel VI.50, � 2, en in dit artikel, kan de consument in geen enkel opzicht aansprakelijk worden gesteld ingevolge de uitoefening van zijn herroepingsrecht.]1
[2 � 6. In het geval van herroeping van de overeenkomst onthoudt de consument zich van het gebruik van de digitale inhoud of de digitale dienst, en van de terbeschikkingstelling daarvan aan derden.]2
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2022-05-08/01, art. 20, 107; Inwerkingtreding : 28-05-2022>
```

### economic-law-code-2013 p-04f1b9c25fbed2fedd643c08 (cited by lk-8edcff18-e2e7-45dd-a8d8-8cb96daccce6)

```text
Art. VI.52.[1 � 1. De uitoefening van het herroepingsrecht be�indigt de verplichting voor de partijen om:
1� de overeenkomst op afstand uit te voeren, of
2� een overeenkomst op afstand te sluiten, in het geval de consument een aanbod heeft gedaan.
� 2. [2 Onverminderd de toepassing van artikel VII. 92, eerste en tweede lid,]2 stelt de uitoefening door de consument van zijn herroepingsrecht voor een overeenkomst op afstand overeenkomstig de artikelen VI.47 tot en met VI.52, � 1, automatisch een einde aan elke aanvullende overeenkomst, zonder kosten voor de consument, behoudens de kosten bedoeld in artikel VI.50, � 2, en artikel VI.51.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2014-04-19/39, art. 22, 021; Inwerkingtreding : 01-04-2015>
```

### economic-law-code-2013 p-53853f18702b433692b4f396 (context by lk-8edcff18-e2e7-45dd-a8d8-8cb96daccce6)

```text
Art. VI.53.[1 De consument kan het herroepingsrecht waarin artikel VI.47 voorziet niet uitoefenen voor:
1� [3 dienstenovereenkomsten na volledige uitvoering van de dienst maar, als de overeenkomst voor de consument een betalingsverplichting inhoudt, enkel als de uitvoering is begonnen met de voorafgaande uitdrukkelijke toestemming van de consument, en mits de consument heeft erkend dat hij zijn herroepingsrecht verliest zodra de onderneming de overeenkomst volledig heeft uitgevoerd;]3
2� de levering of verstrekking van goederen of diensten waarvan de prijs gebonden is aan schommelingen op de financi�le markt waarop de onderneming geen invloed heeft en die zich binnen de herroepingstermijn kunnen voordoen;
3� de levering van volgens specificaties van de consument vervaardigde goederen, of die duidelijk voor een specifieke persoon bestemd zijn;
4� de levering van goederen die snel bederven of met een beperkte houdbaarheid;
5� de levering van verzegelde goederen die niet geschikt zijn om te worden teruggezonden om redenen van gezondheidsbescherming of hygi�ne en waarvan de verzegeling na de levering is verbroken;
6� de levering van goederen die na levering door hun aard onherroepelijk vermengd zijn met andere producten;
7� de levering van alcoholische dranken waarvan de prijs is overeengekomen bij de sluiting van de verkoopovereenkomst, maar waarvan de levering slechts kan plaatsvinden na 30 dagen, en waarvan de werkelijke waarde afhankelijk is van schommelingen van de markt waarop de onderneming geen invloed heeft;
8� overeenkomsten waarbij de consument de onderneming specifiek verzocht heeft hem te bezoeken om daar dringende herstellingen of onderhoud te verrichten; wanneer echter de onderneming bij een dergelijk bezoek aanvullende diensten verleent waar de consument niet expliciet om heeft gevraagd, of andere goederen levert dan vervangstukken die noodzakelijk gebruikt worden om het onderhoud of de herstellingen uit te voeren, is het herroepingsrecht op die aanvullende diensten of goederen van toepassing;
9� de levering van verzegelde audio- en verzegelde video-opnamen en verzegelde computerprogrammatuur waarvan de verzegeling na levering is verbroken;
10� de levering van kranten, tijdschriften of magazines, met uitzondering van overeenkomsten voor een abonnement op dergelijke publicaties;
11� overeenkomsten die zijn gesloten tijdens een openbare veiling;
12� de terbeschikkingstelling van accommodatie anders dan voor woondoeleinden, [2 vervoer]2, autoverhuurdiensten, catering en diensten met betrekking tot vrijetijdsbesteding, indien in de overeenkomsten een bepaalde datum of periode van uitvoering is voorzien;
13� [3 overeenkomsten voor de levering van digitale inhoud die niet op een materi�le drager is geleverd, als de uitvoering is begonnen en, ingeval de overeenkomst voor de consument een betalingsverplichting inhoudt, wanneer:
a) de consument vooraf uitdrukkelijk heeft ingestemd met de aanvang van de uitvoering tijdens de herroepingstermijn;
b) de consument heeft erkend dat hij daarmee zijn herroepingsrecht verliest, en
c) de onderneming bevestiging heeft verstrekt overeenkomstig artikel VI.46, � 7.]3
14� de overeenkomsten voor diensten voor weddenschappen en loterijen.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-eb21379f0360e6394b80a747 (context by lk-a44e4890-285f-4c21-b672-bd07dcd46028)

```text
Art. VI.66.[4 � 1.]4 [1 Vallen niet onder de toepassing van dit hoofdstuk:
1� de verkopen van voedingsmiddelen, dranken of andere goederen die bestemd zijn voor dagelijkse huishoudelijke consumptie en die fysiek door een onderneming op basis van frequente en regelmatige rondes bij de woon- of verblijfplaats, dan wel arbeidsplaats van de consument worden afgeleverd;
2� de verzekeringsovereenkomsten;
3� de verkopen georganiseerd in het raam van manifestaties zonder handelskarakter en met een uitsluitend menslievend doel, onder de voorwaarden bepaald in uitvoering van de wet van 25 juni 1993 betreffende de uitoefening van ambulante activiteiten en de organisatie van openbare markten, en voor zover de verkoopsom 50 euro niet overschrijdt. De Koning kan dit bedrag aanpassen voor zover het 50 euro niet overschrijdt;
4� [3 de kredietovereenkomsten, onderworpen aan boek VII van dit wetboek.]3]1
[4 � 2. In het kader van ongevraagde bezoeken door een onderneming bij de consument thuis of van excursies die worden georganiseerd door een onderneming met als doel of gevolg producten te promoten bij of te verkopen aan consumenten, teneinde de legitieme belangen van consumenten met betrekking tot agressieve of misleidende marketing- of verkooppraktijken te beschermen, kan de Koning, bij een in Ministerraad overlegd besluit, voor de sectoren die Hij aanwijst, maatregelen nemen teneinde de legitieme belangen van consumenten met betrekking tot agressieve of misleidende marketing- of verkooppraktijken te beschermen. Dergelijke bepalingen zijn evenredig, niet-discriminerend en gerechtvaardigd op grond van consumentenbescherming.
Alvorens een besluit ter uitvoering van het eerste lid voor te stellen, raadpleegt de minister de bijzondere raadgevende commissie Verbruik en de Hoge Raad voor de Zelfstandigen en de kmo.]4
[5 � 3. In het kader van de delegatie bepaald in paragraaf 2 kan de Koning de verplichting vastleggen voor de ondernemingen om een formulier te gebruiken waarmee de consumenten kunnen aangeven niet langer door de ondernemingen gecontacteerd te willen worden via huisbezoeken. Dit formulier bevat de volgende elementen:
1� de categorie�n van personen van wie de persoonsgegevens het voorwerp kunnen uitmaken van de verwerking, namelijk de consumenten getroffen door het ongevraagd huisbezoek;
2� de categorie�n van persoonsgegevens die worden verwerkt door de verwerkingsverantwoordelijken bedoeld in het tweede lid, namelijk de contactgegevens en identificatiegegevens van de consumenten;
3� de personen met toegang tot de gegevens die worden verwerkt via beveiligde communicatiemiddelen, namelijk hoogstens de onderneming die een overeenkomst wenst af te sluiten met de consument en alle natuurlijke en rechtspersonen die handelen voor rekening van die onderneming. De personen bedoeld in het eerste lid, 3�, zijn elk verantwoordelijk voor de verwerkingen die zij doen. De verwerking en de opslag van de persoonsgegevens mag niet langer duren dan drie jaar.]5
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2014-04-19/39, art. 24, 021; Inwerkingtreding : 01-04-2015>
(3)<W 2016-04-22/01, art. 36, 038; Inwerkingtreding : 01-12-2016>
(4)<W 2022-05-08/01, art. 25, 107; Inwerkingtreding : 28-05-2022>
(5)<W 2023-11-05/07, art. 12, 123; Inwerkingtreding : 21-12-2023>
```

### economic-law-code-2013 p-ef3e957016008f2336def534 (cited by lk-a44e4890-285f-4c21-b672-bd07dcd46028)

```text
Art. VI.67.[1 � 1. Onverminderd artikel VI.73 beschikt de consument over een termijn van 14 dagen om de buiten verkoopruimten gesloten overeenkomst zonder opgave van redenen te herroepen, en zonder andere kosten te moeten dragen dan die welke in artikel VI.70, � 1, tweede lid, en artikel VI.71 zijn vastgesteld.
� 2. Onverminderd artikel VI.68 verstrijkt de in paragraaf 1 bedoelde herroepingstermijn 14 dagen na:
1� voor dienstenovereenkomsten, de dag waarop de overeenkomst wordt gesloten;
2� voor verkoopovereenkomsten, de dag waarop de consument of een door de consument aangewezen derde partij, die niet de vervoerder is, de goederen fysiek in bezit neemt of :
a) indien de consument in dezelfde bestelling meerdere goederen heeft besteld die afzonderlijk worden geleverd, de dag waarop de consument of een door de consument aangewezen derde partij, die niet de vervoerder is, het laatste goed fysiek in bezit neemt;
b) indien de levering van een goed bestaat uit verschillende zendingen of onderdelen, de dag waarop de consument of een door de consument aangewezen derde partij, die niet de vervoerder is, de laatste zending of het laatste onderdeel fysiek in bezit neemt;
c) voor overeenkomsten betreffende regelmatige levering van goederen gedurende een bepaalde periode, de dag waarop de consument of een door de consument aangewezen derde partij, die niet de vervoerder is, het eerste goed fysiek in bezit neemt.
3� wat betreft overeenkomsten voor de levering van water, gas of elektriciteit, die niet gereed voor verkoop zijn gemaakt in een beperkt volume of in een bepaalde hoeveelheid, van stadsverwarming, de dag van de sluiting van de overeenkomst.
[2 ...]2.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2015-10-26/06, art. 10, 028; Inwerkingtreding : 09-11-2015>
```

### economic-law-code-2013 p-b5d668bce55299532df0fab5 (cited by lk-a44e4890-285f-4c21-b672-bd07dcd46028)

```text
Art. VI.68. [1 Indien de onderneming de consument niet de ingevolge artikel VI.64, � 1, 7�, verplichte informatie over het herroepingsrecht heeft verstrekt, loopt de herroepingstermijn af twaalf maanden na het einde van de oorspronkelijke in artikel VI.67, � 2, vastgestelde herroepingstermijn.
Indien de onderneming de in het eerste lid van dit artikel bedoelde informatie aan de consument heeft verstrekt binnen twaalf maanden na de in artikel VI.67, � 2, bedoelde dag, verstrijkt de herroepingstermijn veertien dagen na de dag waarop de consument die informatie heeft ontvangen.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

